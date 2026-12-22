"""Atualizar fontes com python tabelas_2027.py antes de importar_brasil_2027.py."""
import csv
import html
import re
from collections import Counter
from datetime import datetime
from urllib.request import Request, urlopen

AFA = "https://www.afa.com.ar/es/posts/sorteo-de-la-liga-profesional-2027"
GE = "https://ge.globo.com/sp/futebol/campeonato-paulista/noticia/2026/12/22/paulistao-2027-veja-datas-horarios-e-onde-assistir-aos-jogos-da-primeira-fase.ghtml"
SP = "Paulista 2027"
ALIAS = {"Furia Novorizontino":"Novorizontino", "Juventus":"CA Juventus",
         "Noroeste":"EC Noroeste", "Botafogo":"Botafogo-SP", "Primavera":"Primavera SP"}


def linhas(url):
    with urlopen(Request(url, headers={"User-Agent":"Mozilla/5.0"}), timeout=45) as response:
        page = response.read().decode("utf8")
    for part in re.findall(r'<(?:p|li|h[23])\b[^>]*>(.*?)</(?:p|li|h[23])>', page, re.S):
        yield " ".join(html.unescape(re.sub('<[^>]+>', ' ', part)).split())


def argentina(lines):
    jogos = []
    torneio = None
    for line in lines:
        if line in ("TORNEO APERTURA 2027", "TORNEO CLAUSURA 2027"):
            torneio = line.split()[1].title()
            continue
        if not torneio:
            continue
        match = re.fullmatch(r"FECHA (\d+) – (\d+/\d+/2027)", line)
        if match:
            rodada, dia = match.groups()
            data = datetime.strptime(dia, "%d/%m/%Y").date().isoformat()
        elif " – " in line:
            a,b = line.removeprefix("CLÁSICO / PAREJA: ").replace("’","'").split(" – ")
            jogos.append((torneio, rodada, data, a, b))
            if len(jogos) == 450:
                break
    clubes = Counter(x for j in jogos for x in j[3:])
    if len(clubes) != 30 or set(clubes.values()) != {30}:
        raise ValueError(clubes)
    for t in ("Apertura","Clausura"):
        for n in range(1,16):
            r = [j for j in jogos if j[:2] == (t,str(n))]
            if len(r)!=15 or {x for j in r for x in j[3:]} != set(clubes):
                raise ValueError((t,n))
    return jogos


def paulista(lines, rows):
    tabela = {}
    for line in lines:
        if re.fullmatch(r"RODADA [1-8]", line):
            n = line[-1]
        m = re.match(r"(\d\d)/(\d\d) - (A definir|\d+h\d*) - (.*?) x (.*?) \(", line)
        if m:
            d,mes,h,a,b = m.groups()
            hora = ""
            if h != "A definir":
                hh, mm = h.split("h")
                hora = datetime.strptime(f"{hh}:{mm or '00'}", "%H:%M").strftime("%H:%M")
            tabela[n,ALIAS.get(a,a),ALIAS.get(b,b)] = (f"2027-{mes}-{d}",hora)
    for row in rows:
        if row["campeonato"] == SP:
            dia,hora = tabela.pop((row["rodada"],row["mandante"],row["visitante"]))
            row.update(inicio=dia, fim=dia, hora=hora or row["hora"], url=GE)
    if tabela or sum(r["campeonato"]==SP for r in rows)!=64:
        raise ValueError(tabela)


if __name__ == "__main__":
    ar = argentina(linhas(AFA))
    with open("brasil_2027.csv",encoding="utf8") as f:
        rows = list(csv.DictReader(f))
    paulista(linhas(GE),rows)
    with open("argentina_2027.csv","w",encoding="utf8",newline="") as f:
        writer = csv.writer(f,lineterminator="\n")
        writer.writerow(["torneio","rodada","data","mandante","visitante"])
        writer.writerows(ar)
    with open("brasil_2027.csv","w",encoding="utf8",newline="") as f:
        writer = csv.DictWriter(f,fieldnames=rows[0],lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
