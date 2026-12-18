"""Importa para o mapa os jogos da Libertadores/Sudamericana 2027 transcritos das artes
oficiais da CONMEBOL (conmebol_2027.csv). Execute na raiz do projeto.

Por que existe: o scraper oficial (scrap_conmebol.py) so enxerga os jogos que a pagina
gol.conmebol.com ja publica; as fases iniciais de 2027 saem em arte antes disso.

- Horario do CSV ja esta em UTC-3 (referencia do scraper oficial); o horario local da arte
  fica em extra (hora_local=...).
- Idempotente: apaga e recria as linhas manuais (extra com codigo_manual=cmb2027-...) a cada
  execucao, so de hoje em diante.
- Auto-limpeza: se o scraper oficial ja trouxe o mesmo jogo (mesma competicao, mesmos dois
  clubes, data a ate 3 dias), a linha manual correspondente e descartada.
- Cidade "a confirmar" na arte = linha sem lat/lng (cidade vazia).
"""
import csv
import hashlib
import json
import re
import unicodedata
from datetime import date, datetime, timedelta
from pathlib import Path

URL = {"Conmebol - Libertadores": "https://gol.conmebol.com/libertadores/es",
       "Conmebol - Sudamericana": "https://gol.conmebol.com/sudamericana/es"}
PREFIXO = "codigo_manual=cmb2027-"
EXPANDE = {"univ": "universidad", "dep": "deportivo", "atl": "atletico", "mont": "montevideo"}
RE_SOBRENOME = re.compile(r"\s*\(.*?\)")


def normaliza(nome):
    nome = RE_SOBRENOME.sub("", nome)
    nome = unicodedata.normalize("NFD", nome.lower())
    palavras = re.sub(r"[^a-z0-9 ]", " ", "".join(c for c in nome if unicodedata.category(c) != "Mn")).split()
    return "".join(EXPANDE.get(p, p) for p in palavras)


def mesmo_time(a, b):
    a, b = normaliza(a), normaliza(b)
    return bool(a and b) and (a == b or (min(len(a), len(b)) >= 4 and (a in b or b in a)))


def mesmo_jogo(manual, oficial):
    if manual["competicao"] != oficial.get("competicao"):
        return False
    try:
        if abs((date.fromisoformat(manual["data"]) - date.fromisoformat(oficial["data"])).days) > 3:
            return False
    except ValueError:
        return False
    for m, v in ((oficial["mandante"], oficial["visitante"]), (oficial["visitante"], oficial["mandante"])):
        if mesmo_time(manual["mandante"], m) and mesmo_time(manual["visitante"], v):
            return True
    return False


def jogos_manuais():
    hoje = date.today().isoformat()
    with open("conmebol_2027.csv", encoding="utf-8") as fonte:
        for i, j in enumerate(csv.DictReader(fonte), 1):
            if j["data"] < hoje:
                continue
            sigla = "lib" if "Libertadores" in j["competicao"] else "sud"
            extra = (f"{PREFIXO}{sigla}-{i:02d}; status=Programado; fonte_dados=arte_oficial_conmebol; "
                     f"hora_local={j['hora_local']}; pais=Conmebol")
            row = dict(fonte="CONMEBOL", competicao=j["competicao"], data=j["data"], hora=j["hora"],
                       pais="Conmebol", cidade=j["cidade"], mandante=j["mandante"], visitante=j["visitante"],
                       estadio="", rodada=f"{j['fase']} ({j['perna']})", url=URL[j["competicao"]], extra=extra)
            if j["lat"] and j["lng"]:
                row["lat"], row["lng"] = float(j["lat"]), float(j["lng"])
            raw = "|".join(row[k] for k in ("fonte", "competicao", "data", "hora", "mandante", "visitante"))
            row["id"] = hashlib.sha1(raw.encode()).hexdigest()[:16]
            row["atualizado_em"] = datetime.now().isoformat(timespec="seconds")
            yield row


def ordem(r):
    return (r.get("data", ""), r.get("hora", ""), r.get("pais", ""), r.get("competicao", ""), r.get("mandante", ""))


def main():
    manuais = list(jogos_manuais())
    for ext in ("json", "csv"):
        path = Path("data/jogos_programados." + ext)
        with path.open(encoding="utf-8-sig", newline="") as src:
            if ext == "json":
                rows = json.load(src)
            else:
                reader = csv.DictReader(src)
                campos = reader.fieldnames
                rows = list(reader)
        outras = [r for r in rows if PREFIXO not in (r.get("extra") or "")]
        oficiais = [r for r in outras if r.get("fonte") == "CONMEBOL"]
        novos = [m for m in manuais if not any(mesmo_jogo(m, o) for o in oficiais)]
        final = sorted(outras + novos, key=ordem)
        print(f"{path}: {len(novos)} jogos manuais ({len(manuais) - len(novos)} ja oficiais)")
        if final == rows:
            continue
        tmp = path.with_suffix("." + ext + ".tmp")
        with tmp.open("w", encoding="utf-8-sig" if ext == "csv" else "utf8", newline="") as out:
            if ext == "json":
                json.dump(final, out, indent=2, ensure_ascii=False)
            else:
                w = csv.DictWriter(out, fieldnames=campos, extrasaction="ignore")
                w.writeheader()
                w.writerows(final)
        tmp.replace(path)


if __name__ == "__main__":
    main()
