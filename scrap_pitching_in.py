#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Isthmian League (steps 3 e 4 do futebol nao-liga ingles) pelo site oficial,
com horario e campo de cada jogo - o NonLeagueHQ so tinha a data e demorava a
publicar jogos remarcados (ex.: Aveley x Enfield Town, adiado de 14/11 e
remarcado para 14/12 19:45).

A pagina https://www.isthmian.co.uk/fixtures le os jogos de uma API publica
(o robots.txt so bloqueia /fixtures com parametros):

    GET https://api.isthmian.co.uk/matches
        ?period=Custom&startDate=aaaa-mm-dd&endDate=aaaa-mm-dd&sort=asc
        &competition=<ids separados por virgula>&limit=100&page=<n>
    Header: X-TENANT-ID: isthmian

Cada jogo traz _id, date + time (horario local), homeTeamName,
awayTeamName, venue (campo), status (NotKickedOff, FullTime, Postponed...),
score e competition.

Os nomes das ligas sao os mesmos que o NonLeagueHQ usava, para nao trocar o
filtro do mapa; as paginas da Isthmian no NonLeagueHQ deixaram de ser lidas
(PULAR_INGLATERRA em scrap_nonleaguehq.py).

Uso:
    python scrap_isthmian.py --dias 270 --dias-atras 15
    python scrap_isthmian.py --dry-run
"""

from __future__ import annotations

import argparse
import json
import time
from datetime import date, timedelta

import requests

from reino_unido_comum import INGLATERRA, OUT_DIR, Jogo, dedup_rows, salvar

API = "https://api.isthmian.co.uk/matches"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36"
    ),
    "Accept": "application/json",
    "X-TENANT-ID": "isthmian",
    "Origin": "https://www.isthmian.co.uk",
    "Referer": "https://www.isthmian.co.uk/fixtures",
}

# id da competicao na API -> (nome no mapa, step). Ids do filtro da pagina
# /fixtures (temporada 2026/27). FA Cup/Trophy e copas de condado ficam de
# fora: as nacionais ja vem do SofaScore e do site da FA.
COMPETICOES = {
    "67d7d01f749090308acc101e": ("Isthmian League Premier", 3),
    "67d7d0c1749090308acc1021": ("Isthmian League 1 North", 4),
    "67d7d11a749090308acc1022": ("Isthmian League 1 SC", 4),
    "67d7d187749090308acc1023": ("Isthmian League 1 SE", 4),
    "680de437bda6e04641c6e0ae": ("Isthmian League Velocity Cup", None),
}

RAW_JOGOS = OUT_DIR / "debug_isthmian_raw.json"
RAW_HISTORICO = OUT_DIR / "debug_isthmian_hist_raw.json"
DEBUG_PAGINAS = OUT_DIR / "debug_isthmian_pages.json"


def baixar(session: requests.Session, de: date, ate: date, timeout: int, debug: list[dict]) -> list[dict]:
    jogos: list[dict] = []
    for pagina in range(1, 60):
        params = {
            "period": "Custom", "startDate": de.isoformat(), "endDate": ate.isoformat(), "sort": "asc",
            "competition": ",".join(COMPETICOES), "limit": 100, "page": pagina,
        }
        for tentativa in range(3):
            r = session.get(API, params=params, headers=HEADERS, timeout=timeout)
            if r.status_code == 200:
                break
            time.sleep(2 * (tentativa + 1))
        r.raise_for_status()
        d = r.json()
        lote = d.get("items") or []
        jogos += lote
        pag = d.get("pagination") or {}
        debug.append({"pagina": pagina, "lote": len(lote), "pagination": pag})
        if not pag.get("hasNextPage") or not lote:
            break
        time.sleep(0.3)
    return jogos


def montar(m: dict) -> Jogo | None:
    comp_id = (m.get("competition") or {}).get("id")
    if comp_id not in COMPETICOES or not m.get("date"):
        return None
    nome, step = COMPETICOES[comp_id]
    mandante, visitante = (m.get("homeTeamName") or "").strip(), (m.get("awayTeamName") or "").strip()
    if not (mandante and visitante):
        return None
    hora = (m.get("time") or "").strip()[:5]
    if hora in ("", "00:00"):
        hora = ""

    st = (m.get("status") or "").lower()
    placar = ((m.get("score") or {}).get("current") or {})
    extra = [f"codigo_isthmian={m.get('_id') or m.get('id')}"]
    if "postpon" in st:
        extra.append("status=Adiado")
    elif "abandon" in st or "cancel" in st or "void" in st:
        extra.append("status=Cancelado")
    elif st == "fulltime" and placar.get("home") is not None and placar.get("away") is not None:
        extra += ["status=Realizado", f"placar={placar['home']}-{placar['away']}"]
    elif st and st not in ("notkickedoff", "fulltime"):
        extra.append("status=Em andamento")
    else:
        extra.append("status=Programado")
    if step:
        extra.append(f"step={step}")
    if not hora:
        extra.append("sem_horario=1")

    rodada = ((m.get("round") or {}).get("name") or "").replace("Match ", "Rodada ")
    return Jogo(
        fonte="Isthmian",
        competicao=f"{INGLATERRA} - {nome}",
        data=m["date"][:10],
        hora=hora,
        mandante=mandante,
        visitante=visitante,
        pais=INGLATERRA,
        estadio=(m.get("venue") or m.get("stadium") or "").strip(),
        rodada=rodada if step else "",
        url="https://www.isthmian.co.uk/fixtures",
        extra="; ".join(extra),
    )


def main() -> None:
    ap = argparse.ArgumentParser(description="Isthmian League pelo site oficial")
    ap.add_argument("--dias", type=int, default=270)
    ap.add_argument("--dias-atras", type=int, default=15, dest="dias_atras")
    ap.add_argument("--timeout", type=int, default=60)
    ap.add_argument("--dry-run", action="store_true", help="so mostra, nao grava em data/reino_unido/")
    args = ap.parse_args()

    hoje = date.today()
    de, ate = hoje - timedelta(days=args.dias_atras), hoje + timedelta(days=args.dias)
    debug: list[dict] = []
    brutos = baixar(requests.Session(), de, ate, args.timeout, debug)
    jogos = [j for j in (montar(m) for m in brutos) if j]

    prog = [j for j in jogos if j.data >= hoje.isoformat() and "status=Realizado" not in j.extra]
    hist = [j for j in jogos if j not in prog]
    por_liga: dict[str, int] = {}
    for j in prog:
        por_liga[j.competicao] = por_liga.get(j.competicao, 0) + 1
    for k, v in sorted(por_liga.items()):
        print(f"[INFO] {k}: {v} jogos de hoje em diante")
    for j in sorted(prog, key=lambda j: (j.data, j.hora))[:3]:
        print(f"        {j.data} {j.hora or '--:--'} {j.mandante} v {j.visitante} ({j.estadio})")

    rows_prog = dedup_rows(prog)
    rows_hist = dedup_rows(hist)
    RAW_JOGOS.write_text(json.dumps(rows_prog, ensure_ascii=False, indent=2), encoding="utf-8")
    RAW_HISTORICO.write_text(json.dumps(rows_hist, ensure_ascii=False, indent=2), encoding="utf-8")
    DEBUG_PAGINAS.write_text(json.dumps(debug, ensure_ascii=False, indent=2, default=str), encoding="utf-8")

    print(f"\nIsthmian: {len(rows_prog)} programados, {len(rows_hist)} passados")
    if args.dry_run:
        print("[dry-run] nada gravado em data/reino_unido/")
        return
    n_prog, n_hist = salvar(rows_prog, rows_hist)
    print(f"data/reino_unido/jogos_programados.json: {n_prog} | historico_jogos.csv: {n_hist}")


if __name__ == "__main__":
    main()
