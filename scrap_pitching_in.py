#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Ligas "Pitching In" (steps 3 e 4 do futebol nao-liga ingles) pelos sites
oficiais, com horario e campo de cada jogo:

    Isthmian League          https://www.isthmian.co.uk/fixtures
    Northern Premier League  https://www.thenpl.co.uk/fixtures
    Southern League          https://www.southern-football-league.co.uk/fixtures

As tres usam a mesma plataforma. O NonLeagueHQ so tinha a data e demorava a
publicar jogos remarcados (ex.: Aveley x Enfield Town, adiado de 14/11 e
remarcado para 14/12 19:45).

Cada pagina /fixtures traz no HTML (window.__REACT_QUERY_STATE__) os filtros
de competicao ("match-filters": rotulo -> ids) e le os jogos de uma API
publica (o robots.txt so bloqueia /fixtures com parametros):

    GET https://api.<dominio>/matches
        ?period=Custom&startDate=aaaa-mm-dd&endDate=aaaa-mm-dd&sort=asc
        &competition=<ids separados por virgula>&limit=100&page=<n>
    Header: X-TENANT-ID: <tenant>

Cada jogo traz _id, date + time (horario local), homeTeamName,
awayTeamName, venue (campo), status (NotKickedOff, FullTime, Postponed...),
score e competition.

Os ids das competicoes mudam a cada temporada: sao lidos da pagina em cada
execucao e casados pelo rotulo do filtro (DIVISOES). Os nomes das ligas sao
os mesmos que o NonLeagueHQ usava, para nao trocar o filtro do mapa; as
paginas dessas ligas no NonLeagueHQ deixaram de ser lidas (PULAR_INGLATERRA
em scrap_nonleaguehq.py). FA Cup/Trophy, copas de condado e amistosos ficam
de fora (as copas nacionais vem do SofaScore e do site da FA).

Uso:
    python scrap_pitching_in.py --dias 270 --dias-atras 15
    python scrap_pitching_in.py --dry-run --so npl
"""

from __future__ import annotations

import argparse
import json
import re
import time
from datetime import date, timedelta

import requests

from reino_unido_comum import INGLATERRA, OUT_DIR, Jogo, dedup_rows, salvar

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36"
)

# chave -> (site, api, tenant, fonte no mapa, {rotulo do filtro: (nome da liga, step)})
# step None = copa da liga.
LIGAS = {
    "isthmian": ("https://www.isthmian.co.uk", "https://api.isthmian.co.uk", "isthmian", "Isthmian", {
        "Premier": ("Isthmian League Premier", 3),
        "North": ("Isthmian League 1 North", 4),
        "South Central": ("Isthmian League 1 SC", 4),
        "South East": ("Isthmian League 1 SE", 4),
    }),
    "npl": ("https://www.thenpl.co.uk", "https://api.thenpl.co.uk", "npl", "NPL", {
        "Premier Division": ("Northern Premier League", 3),
        "East Division": ("Northern Premier Div 1 East", 4),
        "Midlands Division": ("Northern Premier Div 1 Midlands", 4),
        "West Division": ("Northern Premier Div 1 West", 4),
    }),
    "sfl": ("https://www.southern-football-league.co.uk", "https://api.southern-football-league.co.uk", "sfl",
            "Southern League", {
        "Premier Central": ("Southern Premier Central", 3),
        "Premier South": ("Southern Premier South", 3),
        "Division One Central": ("Southern League Div 1 Central", 4),
        "Division One South": ("Southern League Div 1 South", 4),
    }),
}
NOME_LIGA = {"isthmian": "Isthmian League", "npl": "Northern Premier League", "sfl": "Southern League"}
# Filtros que nao entram (rotulo, sem diferenciar maiusculas).
FORA = re.compile(r"^(all|fa cup|fa trophy|county cups?|friendlies)$", re.I)

RAW_JOGOS = OUT_DIR / "debug_pitching_in_raw.json"
RAW_HISTORICO = OUT_DIR / "debug_pitching_in_hist_raw.json"
DEBUG_PAGINAS = OUT_DIR / "debug_pitching_in_pages.json"


def filtros(session: requests.Session, site: str, timeout: int) -> list[dict]:
    r = session.get(site + "/fixtures", headers={"User-Agent": UA}, timeout=timeout)
    r.raise_for_status()
    m = re.search(r"window\.__REACT_QUERY_STATE__\s*=\s*(\{.*?\})\s*;?\s*</script>", r.text, re.S)
    if not m:
        raise RuntimeError("estado da pagina /fixtures nao encontrado")
    estado = json.loads(m.group(1))
    for q in estado.get("queries", []):
        if (q.get("queryKey") or [None])[0] == "match-filters":
            return q["state"]["data"]
    raise RuntimeError("filtros de competicao nao encontrados na pagina /fixtures")


def competicoes(chave: str, fs: list[dict]) -> dict[str, tuple[str, int | None]]:
    """id da competicao -> (nome da liga, step)."""
    _, _, _, _, divisoes = LIGAS[chave]
    out: dict[str, tuple[str, int | None]] = {}
    for f in fs:
        rotulo = (f.get("label") or "").strip()
        if not rotulo or FORA.match(rotulo):
            continue
        nome, step = divisoes.get(rotulo, (f"{NOME_LIGA[chave]} {rotulo}", None))
        for cid in (f.get("competitions") or "").split(","):
            if cid.strip():
                out[cid.strip()] = (nome, step)
    return out


def baixar(session: requests.Session, api: str, tenant: str, site: str, comps: dict, de: date, ate: date,
           timeout: int, debug: list[dict]) -> list[dict]:
    headers = {"User-Agent": UA, "Accept": "application/json", "X-TENANT-ID": tenant,
               "Origin": site, "Referer": site + "/fixtures"}
    jogos: list[dict] = []
    for pagina in range(1, 60):
        params = {
            "period": "Custom", "startDate": de.isoformat(), "endDate": ate.isoformat(), "sort": "asc",
            "competition": ",".join(comps), "limit": 100, "page": pagina,
        }
        for tentativa in range(3):
            r = session.get(api + "/matches", params=params, headers=headers, timeout=timeout)
            if r.status_code == 200:
                break
            time.sleep(2 * (tentativa + 1))
        r.raise_for_status()
        d = r.json()
        lote = d.get("items") or []
        jogos += lote
        pag = d.get("pagination") or {}
        debug.append({"tenant": tenant, "pagina": pagina, "lote": len(lote), "pagination": pag})
        if not pag.get("hasNextPage") or not lote:
            break
        time.sleep(0.3)
    return jogos


def montar(m: dict, chave: str, comps: dict) -> Jogo | None:
    site, _, tenant, fonte, _ = LIGAS[chave]
    comp_id = (m.get("competition") or {}).get("id")
    if comp_id not in comps or not m.get("date"):
        return None
    nome, step = comps[comp_id]
    mandante, visitante = (m.get("homeTeamName") or "").strip(), (m.get("awayTeamName") or "").strip()
    if not (mandante and visitante):
        return None
    hora = (m.get("time") or "").strip()[:5]
    if hora in ("", "00:00"):
        hora = ""

    st = (m.get("status") or "").lower()
    placar = ((m.get("score") or {}).get("current") or {})
    extra = [f"codigo_{tenant}={m.get('_id') or m.get('id')}"]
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
        fonte=fonte,
        competicao=f"{INGLATERRA} - {nome}",
        data=m["date"][:10],
        hora=hora,
        mandante=mandante,
        visitante=visitante,
        pais=INGLATERRA,
        estadio=(m.get("venue") or m.get("stadium") or "").strip(),
        rodada=rodada if step else "",
        url=site + "/fixtures",
        extra="; ".join(extra),
    )


def main() -> None:
    ap = argparse.ArgumentParser(description="Isthmian, Northern Premier e Southern League pelos sites oficiais")
    ap.add_argument("--dias", type=int, default=270)
    ap.add_argument("--dias-atras", type=int, default=15, dest="dias_atras")
    ap.add_argument("--timeout", type=int, default=60)
    ap.add_argument("--so", choices=sorted(LIGAS), help="coletar so uma liga")
    ap.add_argument("--dry-run", action="store_true", help="so mostra, nao grava em data/reino_unido/")
    args = ap.parse_args()

    hoje = date.today()
    de, ate = hoje - timedelta(days=args.dias_atras), hoje + timedelta(days=args.dias)
    session = requests.Session()
    debug: list[dict] = []
    prog: list[Jogo] = []
    hist: list[Jogo] = []
    falhas = 0
    for chave, (site, api, tenant, fonte, _) in LIGAS.items():
        if args.so and args.so != chave:
            continue
        try:
            comps = competicoes(chave, filtros(session, site, args.timeout))
            debug.append({"tenant": tenant, "competicoes": comps})
            brutos = baixar(session, api, tenant, site, comps, de, ate, args.timeout, debug)
        except Exception as e:  # noqa: BLE001
            falhas += 1
            debug.append({"tenant": tenant, "erro": f"{type(e).__name__}: {e}"})
            print(f"[ERRO] {NOME_LIGA[chave]}: {type(e).__name__}: {e}")
            continue
        jogos = [j for j in (montar(m, chave, comps) for m in brutos) if j]
        futuros = [j for j in jogos if j.data >= hoje.isoformat() and "status=Realizado" not in j.extra]
        prog += futuros
        hist += [j for j in jogos if j not in futuros]
        por_liga: dict[str, int] = {}
        for j in futuros:
            por_liga[j.competicao] = por_liga.get(j.competicao, 0) + 1
        print(f"[INFO] {NOME_LIGA[chave]}: {len(futuros)} jogos de hoje em diante "
              + ", ".join(f"{k.split(' - ', 1)[1]} {v}" for k, v in sorted(por_liga.items())))
        for j in sorted(futuros, key=lambda j: (j.data, j.hora))[:2]:
            print(f"        {j.data} {j.hora or '--:--'} {j.mandante} v {j.visitante} ({j.estadio})")

    rows_prog = dedup_rows(prog)
    rows_hist = dedup_rows(hist)
    RAW_JOGOS.write_text(json.dumps(rows_prog, ensure_ascii=False, indent=2), encoding="utf-8")
    RAW_HISTORICO.write_text(json.dumps(rows_hist, ensure_ascii=False, indent=2), encoding="utf-8")
    DEBUG_PAGINAS.write_text(json.dumps(debug, ensure_ascii=False, indent=2, default=str), encoding="utf-8")

    print(f"\nPitching In: {len(rows_prog)} programados, {len(rows_hist)} passados")
    if args.dry_run:
        print("[dry-run] nada gravado em data/reino_unido/")
    else:
        n_prog, n_hist = salvar(rows_prog, rows_hist)
        print(f"data/reino_unido/jogos_programados.json: {n_prog} | historico_jogos.csv: {n_hist}")
    if falhas == (1 if args.so else len(LIGAS)):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
