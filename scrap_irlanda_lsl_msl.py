#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Futebol amador da Republica da Irlanda pelos sites oficiais das ligas:

1. Leinster Senior League (lsl.ie, Dublin e arredores)
   O site (Clubforce, Angular) le os dados do FAI Connect pela API publica
   "live" do COMET (api-fai.analyticom.de). A chave dessa API vem no proprio
   HTML da pagina (estado do servidor, "serverApp-state", em
   store.comet.api_key), entao cada execucao a le de novo da pagina:
       GET https://lsl.ie/results-fixtures                  -> api_key + organization_id
       GET .../api/live/competition/list/active?organizationIdFilter=<org>
       GET .../api/live/competition/<id>/matches/paginated/future/0?pageSize=..&page=..
       GET .../api/live/competition/<id>/matches/paginated/past/0  (jogos de hoje e passados)
   Cada jogo traz dateTimeUTC (ms, UTC - a pagina mostra no fuso do
   navegador; aqui vira Europe/Dublin) e o campo (facility) com nome,
   endereco, cidade e coordenadas.

2. Munster Senior League (munsterseniorleague.ie, Cork)
   WordPress + plugin SportLomo. A pagina /fixtures/ e HTML server-side;
   o formulario de datas (dd-mm-aaaa) e um POST com fdate/tdate. Cada jogo
   e um <ul class="table-body"> com data-date, data-time, data-hometeam,
   data-awayteam, data-venue, data-compname, data-comment e o id do jogo
   (data-fid). Horario ja e o local (Irlanda). So traz jogos de hoje em
   diante.

Os dois robots.txt permitem (lsl.ie: "Allow: /"; munsterseniorleague.ie so
bloqueia /wp-admin/).

Entram as competicoes masculinas adultas (ligas e copas). Nivel na
piramide (extra nivel_naoliga, que a pagina reino-unido.html usa direto
para a Irlanda): LSL Senior Sunday e MSL Senior Premier = 4, como o
NIVEL_SOFA da pagina ja fazia para as versoes do SofaScore.

Substitui os torneios 36951 (LSL Senior Division) e 22758 (Munster Senior
Premier Division) do SofaScore, que tinham cobertura parcial.

Uso:
    python scrap_irlanda_lsl_msl.py --dias 270 --dias-atras 15
    python scrap_irlanda_lsl_msl.py --dry-run           # so mostra
    python scrap_irlanda_lsl_msl.py --so lsl            # so uma liga
"""

from __future__ import annotations

import argparse
import json
import re
import time
from datetime import date, datetime, timedelta, timezone

import requests
from bs4 import BeautifulSoup

from reino_unido_comum import IRLANDA, OUT_DIR, Jogo, dedup_rows, salvar

try:
    from zoneinfo import ZoneInfo
    FUSO_IE = ZoneInfo("Europe/Dublin")
except Exception:  # noqa: BLE001 - sem tzdata: Dublin = UTC no inverno, +1 no verao
    FUSO_IE = None

RAW_JOGOS = OUT_DIR / "debug_irlanda_ligas_raw.json"
RAW_HISTORICO = OUT_DIR / "debug_irlanda_ligas_hist_raw.json"
DEBUG_PAGINAS = OUT_DIR / "debug_irlanda_ligas_pages.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36"
    ),
    "Accept-Language": "en-GB,en;q=0.9",
}

# Competicoes que nao sao de homens adultos (nenhuma hoje, mas os sites mudam).
NAO_MASC_ADULTO = re.compile(r"\b(women|ladies|girls|female|youth|schoolboy|boys|u-?\d{1,2}|under[ -]?\d{1,2})\b", re.I)


def clean(x) -> str:
    return re.sub(r"\s+", " ", ("" if x is None else str(x)).replace("\xa0", " ")).strip()


def para_dublin(ms: int) -> datetime:
    dt = datetime.fromtimestamp(ms / 1000, tz=timezone.utc)
    if FUSO_IE is not None:
        return dt.astimezone(FUSO_IE)
    # Horario de verao europeu: do ultimo domingo de marco ao ultimo de outubro, 01:00 UTC.
    def ultimo_domingo(ano: int, mes: int) -> datetime:
        d = datetime(ano, mes + 1, 1, 1, tzinfo=timezone.utc) - timedelta(days=1)
        return d - timedelta(days=(d.weekday() + 1) % 7)
    verao = ultimo_domingo(dt.year, 3) <= dt < ultimo_domingo(dt.year, 10)
    return dt + timedelta(hours=1 if verao else 0)


# ---------------------------------------------------------------- LSL (COMET)

LSL_PAGINA = "https://lsl.ie/results-fixtures"
COMET_API = "https://api-fai.analyticom.de/api/live/"
LSL_NOME = "Leinster Senior League"

# Nivel das divisoes da LSL. Domingo: Senior (intermediate) no topo, depois a
# secao Junior (Premier, Major, Division 3). Sabado: so secao Junior, em
# paralelo a do domingo. Numero e letra descem um nivel cada
# ("Senior 1A" = Senior + 2; na Division 3 o "3" faz parte do nome).
LSL_BASE = {
    "Sunday": {"Senior": 4, "Premier": 7, "Major": 9, "Division": 11},
    "Saturday": {"Premier": 7, "Major": 9, "Division": 12},
}
LSL_DIV_RE = re.compile(r"^LSL\s+(Senior|Premier|Major|Division)\s*(\d*)([A-Z]?)\s+(Saturday|Sunday)$", re.I)


def nivel_lsl(nome: str) -> int | None:
    m = LSL_DIV_RE.match(clean(nome))
    if not m:
        return None
    tier, num, letra, dia = m.group(1).title(), m.group(2), m.group(3), m.group(4).title()
    base = LSL_BASE.get(dia, {}).get(tier)
    if base is None:
        return None
    if tier != "Division" and num:
        base += 1
    return base + (1 if letra else 0)


def ler_estado_servidor(html: str) -> dict:
    m = re.search(r'<script id="serverApp-state" type="application/json">(.*?)</script>', html, re.S)
    if not m:
        return {}
    t = m.group(1)
    for a, b in (("&q;", '"'), ("&s;", "'"), ("&l;", "<"), ("&g;", ">"), ("&a;", "&")):
        t = t.replace(a, b)
    try:
        return json.loads(t)
    except Exception:  # noqa: BLE001
        return {}


def config_comet(session: requests.Session, timeout: int, debug: list[dict]) -> tuple[str, int]:
    r = session.get(LSL_PAGINA, headers=HEADERS, timeout=timeout)
    debug.append({"liga": "LSL", "url": LSL_PAGINA, "status": r.status_code, "bytes": len(r.content)})
    r.raise_for_status()
    estado = ler_estado_servidor(r.text)
    for k, v in estado.items():
        corpo = (v or {}).get("body") if isinstance(v, dict) else None
        if isinstance(corpo, dict) and isinstance(corpo.get("comet"), dict):
            c = corpo["comet"]
            if c.get("api_key") and c.get("organization_id"):
                return c["api_key"], int(c["organization_id"])
    raise RuntimeError("chave da API COMET nao encontrada no HTML da lsl.ie")


def comet_get(session: requests.Session, chave: str, caminho: str, params: dict, timeout: int):
    h = dict(HEADERS, API_KEY=chave, accept="application/json", Origin="https://lsl.ie", Referer="https://lsl.ie/")
    h["Accept-Language"] = "en"
    for tentativa in range(3):
        r = session.get(COMET_API + caminho, params=params, headers=h, timeout=timeout)
        if r.status_code == 200:
            return r.json()
        if r.status_code < 500 and r.status_code != 429:
            r.raise_for_status()
        time.sleep(2 * (tentativa + 1))
    r.raise_for_status()
    return None


def nome_time_lsl(t: dict) -> str:
    # O COMET poe " LSL" no fim do nome da equipe inscrita na liga ("Kilmore Celtic LSL").
    # Algumas equipes levam a temporada da inscricao ("St. John Vianney FC Seniors - 24/25").
    nome = clean(t.get("name") or (t.get("parent") or {}).get("name"))
    nome = re.sub(r"\s*-\s*\d{2}/\d{2}$", "", nome)
    return re.sub(r"\s+LSL$", "", nome)


def jogos_lsl(session: requests.Session, timeout: int, limite_tras: date, debug: list[dict]) -> list[dict]:
    chave, org = config_comet(session, timeout, debug)
    comps = comet_get(session, chave, "competition/list/active", {"organizationIdFilter": org}, timeout) or []
    debug.append({"liga": "LSL", "competicoes": len(comps)})
    jogos: list[dict] = []
    for c in comps:
        nome = clean(c.get("name"))
        if c.get("hasChildren") or "registration" in nome.lower() or NAO_MASC_ADULTO.search(nome):
            continue
        brutos: dict[int, dict] = {}
        for sentido in ("future", "past"):
            pagina = 1
            while True:
                try:
                    res = comet_get(session, chave, f"competition/{c['id']}/matches/paginated/{sentido}/0",
                                    {"organizationIdFilter": org, "pageSize": 100, "page": pagina}, timeout) or {}
                except Exception as e:  # noqa: BLE001
                    debug.append({"liga": "LSL", "competicao": nome, "sentido": sentido, "erro": f"{type(e).__name__}: {e}"})
                    break
                lote = res.get("result") or []
                for m in lote:
                    brutos[m["id"]] = m
                time.sleep(0.3)
                # "past" vem do mais recente para o mais antigo: basta ate passar do limite.
                if sentido == "past" and lote and min(m.get("dateTimeUTC") or 0 for m in lote) < \
                        datetime(limite_tras.year, limite_tras.month, limite_tras.day, tzinfo=timezone.utc).timestamp() * 1000:
                    break
                if len(lote) < 100 or pagina * 100 >= (res.get("size") or 0) or pagina >= 20:
                    break
                pagina += 1
        debug.append({"liga": "LSL", "competicao": nome, "id": c["id"], "jogos": len(brutos)})
        nivel = nivel_lsl(nome)
        for m in brutos.values():
            if not m.get("dateTimeUTC"):
                continue
            dt = para_dublin(m["dateTimeUTC"])
            f = m.get("facility") or {}
            hr, ar = m.get("homeTeamResult") or {}, m.get("awayTeamResult") or {}
            jogos.append({
                "liga": "LSL", "codigo": m["id"], "competicao": nome, "comp_id": c["id"], "nivel": nivel,
                "data": dt.date(), "hora": dt.strftime("%H:%M"),
                "mandante": nome_time_lsl(m.get("homeTeam") or {}),
                "visitante": nome_time_lsl(m.get("awayTeam") or {}),
                "estadio": clean(f.get("name")),
                "cidade": "" if clean(f.get("place")).upper() == "NA" else clean(f.get("place")),
                "lat": f.get("latitude"), "lng": f.get("longitude"),
                "rodada": clean(m.get("round")),
                "status": m.get("liveStatus") or "",
                "placar": (f"{hr['current']}-{ar['current']}"
                           if hr.get("current") is not None and ar.get("current") is not None else ""),
                "url": "https://lsl.ie/results-fixtures",
            })
    return jogos


# ---------------------------------------------------------------- MSL (SportLomo)

MSL_PAGINA = "https://www.munsterseniorleague.ie/fixtures/"
MSL_NOME = "Munster Senior League"
PATROCINIO_RE = re.compile(r"^(Beamish Stout|Beamish|Heineken|Murphy'?s)\s+", re.I)

# Piramide da MSL (Cork): Senior Premier, First, Second; depois Junior Premier, First...
MSL_NIVEL = {
    "senior premier division": 4, "senior first division": 5, "senior second division": 6,
    "senior third division": 7,
    "junior premier division": 7, "junior first division": 8, "junior second division": 9,
    "junior third division": 10, "junior fourth division": 11, "junior fifth division": 12,
}


def nome_comp_msl(nome: str) -> str:
    nome = PATROCINIO_RE.sub("", clean(nome))
    return clean(re.sub(r"\(.*?\)", " ", nome))


def jogos_msl(session: requests.Session, timeout: int, hoje: date, limite_frente: date, debug: list[dict]) -> list[dict]:
    dados = {"fdate": hoje.strftime("%d-%m-%Y"), "tdate": limite_frente.strftime("%d-%m-%Y"), "sort": "date"}
    r = session.post(MSL_PAGINA, data=dados, headers=HEADERS, timeout=timeout)
    debug.append({"liga": "MSL", "url": MSL_PAGINA, "post": dados, "status": r.status_code, "bytes": len(r.content)})
    r.raise_for_status()
    s = BeautifulSoup(r.text, "lxml")
    jogos: list[dict] = []
    comp_id = ""
    # O id da competicao vem no cabecalho (link /league/<id>) antes dos jogos dela.
    for el in s.select("div.compheader a[href*='/league/'], ul.table-body[data-date]"):
        if el.name == "a":
            m = re.search(r"/league/(\d+)", el.get("href", ""))
            comp_id = m.group(1) if m else ""
            continue
        try:
            d = datetime.strptime(clean(el.get("data-date")), "%d %b %Y").date()
        except ValueError:
            continue
        nome = nome_comp_msl(el.get("data-compname"))
        if NAO_MASC_ADULTO.search(nome):
            continue
        hora = clean(el.get("data-time"))
        if not re.fullmatch(r"\d{1,2}:\d{2}", hora) or hora == "00:00":
            hora = ""
        elif len(hora) == 4:
            hora = "0" + hora
        fid = ""
        mais = el.select_one("[data-fid]")
        if mais:
            fid = mais.get("data-fid", "")
        hs, as_ = clean(el.get("data-homescore")), clean(el.get("data-awayscore"))
        jogos.append({
            "liga": "MSL", "codigo": fid, "competicao": nome, "comp_id": comp_id,
            "nivel": MSL_NIVEL.get(nome.lower()),
            "data": d, "hora": hora,
            "mandante": clean(el.get("data-hometeam")), "visitante": clean(el.get("data-awayteam")),
            "estadio": clean(el.get("data-venue")), "cidade": "", "lat": None, "lng": None,
            "rodada": "", "status": clean(el.get("data-comment")),
            "placar": f"{hs}-{as_}" if hs and as_ else "",
            "url": f"https://www.munsterseniorleague.ie/league/{comp_id}" if comp_id else MSL_PAGINA,
        })
    debug.append({"liga": "MSL", "jogos": len(jogos)})
    return jogos


# ---------------------------------------------------------------- comum

def montar(j: dict) -> Jogo:
    liga_nome = LSL_NOME if j["liga"] == "LSL" else MSL_NOME
    sem_sigla = re.sub(r"^(LSL|MSL)\s+", "", j["competicao"])
    competicao = f"{IRLANDA} - {liga_nome} {sem_sigla}"
    chave = f"codigo_{j['liga'].lower()}"
    extra = [f"{chave}={j['codigo']}" if j["codigo"] else ""]
    st = (j["status"] or "").upper()
    if j["placar"] and (st in ("PLAYED", "FINISHED", "") or j["liga"] == "MSL"):
        extra += ["status=Realizado", f"placar={j['placar']}"]
    elif "POSTPON" in st:
        extra.append("status=Adiado")
    elif "CANCEL" in st or "ABANDON" in st:
        extra.append("status=Cancelado")
    elif st == "RUNNING":
        extra.append("status=Em andamento")
    elif j["data"] < date.today() and j["liga"] == "LSL":
        extra.append("status=Sem resultado")
    else:
        extra.append("status=Programado")
    if j["nivel"] is not None:
        extra.append(f"nivel_naoliga={j['nivel']}")
    if j["comp_id"]:
        extra.append(f"competicao_id={j['comp_id']}")
    if j["lat"] is not None and j["lng"] is not None:
        extra.append(f"campo_lat={round(float(j['lat']), 5)}")
        extra.append(f"campo_lng={round(float(j['lng']), 5)}")
    if j["liga"] == "MSL":
        extra.append("condado=Cork")
    if not j["hora"]:
        extra.append("sem_horario=1")
    rodada = j["rodada"]
    if rodada.isdigit():
        rodada = f"Rodada {rodada}"
    return Jogo(
        fonte=j["liga"],
        competicao=competicao,
        data=j["data"].isoformat(),
        hora=j["hora"],
        mandante=j["mandante"],
        visitante=j["visitante"],
        pais=IRLANDA,
        cidade=j["cidade"],
        estadio=j["estadio"],
        rodada=rodada,
        url=j["url"],
        extra="; ".join(x for x in extra if x),
    )


def main() -> None:
    ap = argparse.ArgumentParser(description="Leinster Senior League + Munster Senior League (Irlanda)")
    ap.add_argument("--dias", type=int, default=270)
    ap.add_argument("--dias-atras", type=int, default=15, dest="dias_atras")
    ap.add_argument("--timeout", type=int, default=60)
    ap.add_argument("--so", choices=["lsl", "msl"], help="coletar so uma das ligas")
    ap.add_argument("--dry-run", action="store_true", help="so mostra, nao grava em data/reino_unido/")
    args = ap.parse_args()

    hoje = date.today()
    limite_frente = hoje + timedelta(days=args.dias)
    limite_tras = hoje - timedelta(days=args.dias_atras)

    session = requests.Session()
    debug: list[dict] = []
    brutos: list[dict] = []
    falhas = 0
    for liga, f in (("lsl", lambda: jogos_lsl(session, args.timeout, limite_tras, debug)),
                    ("msl", lambda: jogos_msl(session, args.timeout, hoje, limite_frente, debug))):
        if args.so and args.so != liga:
            continue
        try:
            js = f()
        except Exception as e:  # noqa: BLE001
            falhas += 1
            debug.append({"liga": liga.upper(), "erro": f"{type(e).__name__}: {e}"})
            print(f"[ERRO] {liga.upper()}: {type(e).__name__}: {e}")
            continue
        futuros = sorted((j for j in js if j["data"] >= hoje), key=lambda j: (j["data"], j["hora"]))
        print(f"[INFO] {liga.upper()}: {len(js)} jogos ({len(futuros)} de hoje em diante"
              + (f", ate {futuros[-1]['data']}" if futuros else "") + ")")
        for j in futuros[:4]:
            print(f"        {j['data']} {j['hora'] or '--:--'} {j['mandante']} v {j['visitante']}"
                  f" ({j['estadio']}) [{j['competicao']}]")
        brutos += js

    prog: list[Jogo] = []
    hist: list[Jogo] = []
    for j in brutos:
        if not (limite_tras <= j["data"] <= limite_frente) or not (j["mandante"] and j["visitante"]):
            continue
        (prog if j["data"] >= hoje else hist).append(montar(j))

    rows_prog = dedup_rows(prog)
    rows_hist = dedup_rows(hist)
    RAW_JOGOS.write_text(json.dumps(rows_prog, ensure_ascii=False, indent=2), encoding="utf-8")
    RAW_HISTORICO.write_text(json.dumps(rows_hist, ensure_ascii=False, indent=2), encoding="utf-8")
    DEBUG_PAGINAS.write_text(json.dumps(debug, ensure_ascii=False, indent=2, default=str), encoding="utf-8")

    print(f"\nLSL + MSL: {len(rows_prog)} programados, {len(rows_hist)} passados")
    if args.dry_run:
        print("[dry-run] nada gravado em data/reino_unido/")
    else:
        n_prog, n_hist = salvar(rows_prog, rows_hist)
        print(f"data/reino_unido/jogos_programados.json: {n_prog} | historico_jogos.csv: {n_hist}")
    if falhas == 2 or (falhas and args.so):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
