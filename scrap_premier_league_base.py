#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Futebol de base inglês (sub-21 e sub-18) pelo site oficial da Premier League,
com o campo de cada jogo.

O site (premierleague.com/en/matches/u21, /u18) le os jogos de uma API
publica (o robots.txt so bloqueia parametros de rastreamento):

    GET https://sdp-prem-prod.premier-league-prod.pulselive.com/api/v2/matches
        ?competition=<id>&season=<ano>&kickoff>=<aaaa-mm-dd>&_limit=100[&_next=<cursor>]

Cada jogo traz matchId, kickoff (horario local de Londres, "aaaa-mm-dd hh:mm:ss"),
times, placar, period (PreMatch, FirstHalf, ..., FullTime), resultType e
ground ("Campo, Cidade") - o SofaScore so tinha o estadio do time, que nos
sub-21 costuma ser o do time principal.

Substitui os torneios 1129 (Premier League 2) e 1592 (Premier League Cup)
do scrap_reino_unido_sofascore.py.

Uso:
    python scrap_premier_league_base.py --dias 270 --dias-atras 15
    python scrap_premier_league_base.py --dry-run
"""

from __future__ import annotations

import argparse
import json
import time
from datetime import date, datetime, timedelta

import requests

from reino_unido_comum import GALES, INGLATERRA, OUT_DIR, Jogo, dedup_rows, salvar

API = "https://sdp-prem-prod.premier-league-prod.pulselive.com/api/v2/matches"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36"
    ),
    "Accept": "application/json",
    "Origin": "https://www.premierleague.com",
    "Referer": "https://www.premierleague.com/",
}

# (id da competicao na API, nome no mapa, pagina do site). Tudo entra como
# categoria "reservas" (reservas e base); o nivel de cada liga fica no
# NIVEL_SOFA do reino-unido.html, as copas ficam sem nivel.
COMPETICOES = [
    (898, "Premier League 2", "u21/premier-league-2"),
    (665, "Professional Development League", "u21"),
    (678, "Premier League Cup", "u21"),
    (742, "Premier League International Cup", "u21"),
    (568, "U18 Premier League", "u18"),
    (666, "U18 Professional Development League", "u18"),
    (893, "U18 Premier League Cup", "u18"),
    (1148, "U18 Professional Development League Cup", "u18"),
]

# Clubes galeses que jogam no sistema ingles (o mandante define o pais do jogo).
CLUBES_GALESES = ("Swansea", "Cardiff", "Newport County", "Wrexham")

RAW_JOGOS = OUT_DIR / "debug_pl_base_raw.json"
RAW_HISTORICO = OUT_DIR / "debug_pl_base_hist_raw.json"
DEBUG_PAGINAS = OUT_DIR / "debug_pl_base_pages.json"


def temporada(d: date) -> int:
    return d.year if d.month >= 7 else d.year - 1


def baixar(session: requests.Session, comp: int, season: int, desde: date, timeout: int, debug: list[dict]) -> list[dict]:
    jogos: list[dict] = []
    cursor = None
    for _ in range(30):
        params = {"competition": comp, "season": season, "kickoff>": desde.isoformat(), "_limit": 100}
        if cursor:
            params["_next"] = cursor
        for tentativa in range(3):
            r = session.get(API, params=params, headers=HEADERS, timeout=timeout)
            if r.status_code == 200:
                break
            time.sleep(2 * (tentativa + 1))
        r.raise_for_status()
        d = r.json()
        lote = d.get("data") or []
        jogos += lote
        cursor = (d.get("pagination") or {}).get("_next")
        debug.append({"competicao": comp, "season": season, "lote": len(lote), "proximo": bool(cursor)})
        if not cursor or not lote:
            break
        time.sleep(0.3)
    return jogos


def montar(m: dict, nome: str, pagina: str) -> Jogo | None:
    try:
        ko = datetime.strptime(m["kickoff"][:16], "%Y-%m-%d %H:%M")
    except (KeyError, ValueError):
        return None
    casa, fora = m.get("homeTeam") or {}, m.get("awayTeam") or {}
    if not (casa.get("name") and fora.get("name")):
        return None
    partes = [p.strip() for p in (m.get("ground") or "").split(",") if p.strip()]
    estadio = partes[0] if partes else ""
    cidade = partes[1] if len(partes) > 1 else ""

    periodo = (m.get("period") or "").lower()
    resultado = (m.get("resultType") or "").lower()
    extra = [f"codigo_pl={m.get('matchId')}", f"time_pl={casa.get('id')}"]
    if "postpon" in resultado:
        extra.append("status=Adiado")
    elif "abandon" in resultado or "cancel" in resultado or "void" in resultado:
        extra.append("status=Cancelado")
    elif periodo == "fulltime" and casa.get("score") is not None and fora.get("score") is not None:
        extra += ["status=Realizado", f"placar={casa['score']}-{fora['score']}"]
    elif periodo and periodo not in ("prematch", "fulltime"):
        extra.append("status=Em andamento")
    else:
        extra.append("status=Programado")
    extra.append("categoria=reservas")
    if ko.hour == 0 and ko.minute == 0:
        extra.append("sem_horario=1")

    pais = GALES if casa["name"].strip().startswith(CLUBES_GALESES) else INGLATERRA
    return Jogo(
        fonte="Premier League",
        competicao=f"{pais} - {nome}",
        data=ko.date().isoformat(),
        hora="" if (ko.hour == 0 and ko.minute == 0) else ko.strftime("%H:%M"),
        mandante=casa["name"].strip(),
        visitante=fora["name"].strip(),
        pais=pais,
        cidade=cidade,
        estadio=estadio,
        rodada=f"Rodada {m['matchWeek']}" if m.get("matchWeek") and "Cup" not in nome else "",
        url=f"https://www.premierleague.com/en/match/{m.get('matchId')}",
        extra="; ".join(extra),
    )


def main() -> None:
    ap = argparse.ArgumentParser(description="Sub-21 e sub-18 ingleses pelo site da Premier League")
    ap.add_argument("--dias", type=int, default=270)
    ap.add_argument("--dias-atras", type=int, default=15, dest="dias_atras")
    ap.add_argument("--timeout", type=int, default=60)
    ap.add_argument("--dry-run", action="store_true", help="so mostra, nao grava em data/reino_unido/")
    args = ap.parse_args()

    hoje = date.today()
    limite_frente = hoje + timedelta(days=args.dias)
    limite_tras = hoje - timedelta(days=args.dias_atras)
    temporadas = sorted({temporada(limite_tras), temporada(hoje)})

    session = requests.Session()
    debug: list[dict] = []
    prog: list[Jogo] = []
    hist: list[Jogo] = []
    falhas = 0
    for comp, nome, pagina in COMPETICOES:
        brutos: list[dict] = []
        try:
            for season in temporadas:
                brutos += baixar(session, comp, season, limite_tras, args.timeout, debug)
        except Exception as e:  # noqa: BLE001
            falhas += 1
            debug.append({"competicao": comp, "erro": f"{type(e).__name__}: {e}"})
            print(f"[ERRO] {nome}: {type(e).__name__}: {e}")
            continue
        jogos = [j for j in (montar(m, nome, pagina) for m in brutos) if j]
        futuros = sorted((j for j in jogos if j.data >= hoje.isoformat()), key=lambda j: (j.data, j.hora))
        print(f"[INFO] {nome}: {len(jogos)} jogos ({len(futuros)} de hoje em diante)")
        for j in futuros[:2]:
            print(f"        {j.data} {j.hora or '--:--'} {j.mandante} v {j.visitante} ({j.estadio}, {j.cidade})")
        for j in jogos:
            d = date.fromisoformat(j.data)
            if not (limite_tras <= d <= limite_frente):
                continue
            (prog if d >= hoje and "status=Realizado" not in j.extra else hist).append(j)

    rows_prog = dedup_rows(prog)
    rows_hist = dedup_rows(hist)
    RAW_JOGOS.write_text(json.dumps(rows_prog, ensure_ascii=False, indent=2), encoding="utf-8")
    RAW_HISTORICO.write_text(json.dumps(rows_hist, ensure_ascii=False, indent=2), encoding="utf-8")
    DEBUG_PAGINAS.write_text(json.dumps(debug, ensure_ascii=False, indent=2, default=str), encoding="utf-8")

    print(f"\nPremier League (base): {len(rows_prog)} programados, {len(rows_hist)} passados")
    if args.dry_run:
        print("[dry-run] nada gravado em data/reino_unido/")
    else:
        n_prog, n_hist = salvar(rows_prog, rows_hist)
        print(f"data/reino_unido/jogos_programados.json: {n_prog} | historico_jogos.csv: {n_hist}")
    if falhas == len(COMPETICOES):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
