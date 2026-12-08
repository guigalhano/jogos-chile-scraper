#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Partes comuns dos scrapers do Reino Unido + Irlanda
(scrap_reino_unido_sofascore.py e scrap_nonleaguehq.py).

Os jogos do Reino Unido NAO vao para data/jogos_programados.json (o arquivo
do site sul-americano): so o NonLeagueHQ traz dezenas de milhares de jogos
amadores por temporada, o que afogaria os ~1.300 jogos de la. Ficam em:

  data/reino_unido/jogos_programados.json / .csv
  data/reino_unido/historico_jogos.csv

Mesmo formato de linha (FIELDS) e mesma regra de merge do
merge_apos_reset.py. Nos workflows, depois do "git reset --hard", rodar
este arquivo direto faz o papel do merge_apos_reset.py:

  python reino_unido_comum.py --raw data/debug_x_raw.json --raw-historico data/debug_x_hist_raw.json
"""

from __future__ import annotations

import csv
import hashlib
import json
from dataclasses import dataclass, asdict
from datetime import date, datetime, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo
    FUSO_UK = ZoneInfo("Europe/London")  # Irlanda (Europe/Dublin) tem o mesmo offset o ano todo
except Exception:  # noqa: BLE001 - Windows sem o pacote tzdata
    FUSO_UK = None

OUT_DIR = Path("data")
UK_DIR = OUT_DIR / "reino_unido"

FIELDS = [
    "id", "fonte", "competicao", "data", "hora",
    "pais", "cidade", "mandante", "visitante", "estadio", "rodada",
    "url", "extra", "atualizado_em",
]

INGLATERRA = "Inglaterra"
ESCOCIA = "Escócia"
GALES = "País de Gales"
IRLANDA = "Irlanda"
IRLANDA_NORTE = "Irlanda do Norte"


@dataclass
class Jogo:
    fonte: str
    competicao: str
    data: str
    hora: str
    mandante: str
    visitante: str
    pais: str
    cidade: str = ""
    estadio: str = ""
    rodada: str = ""
    url: str = ""
    extra: str = ""

    @property
    def id(self) -> str:
        raw = "|".join([
            self.fonte, self.competicao, self.data, self.hora,
            self.mandante, self.visitante,
        ])
        return hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]

    def to_row(self) -> dict:
        d = asdict(self)
        d["id"] = self.id
        d["atualizado_em"] = datetime.now(timezone.utc).isoformat(timespec="seconds")  # com fuso: a pagina converte
        return d


def dedup_rows(jogos: list[Jogo]) -> list[dict]:
    vistos: set[str] = set()
    rows: list[dict] = []
    for g in jogos:
        if not (g.data and g.mandante and g.visitante):
            continue
        r = g.to_row()
        k = merge_key(r)
        if k in vistos:
            continue
        vistos.add(k)
        rows.append(r)
    return rows


def load_json_rows(path: Path) -> list[dict]:
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def load_csv_rows(path: Path) -> list[dict]:
    if not path.exists():
        return []
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def merge_key(row: dict) -> str:
    # Mesma regra do merge_apos_reset.py: codigo estavel da fonte no extra
    # (codigo_sofascore=..., codigo_nlhq=...), senao o hash da linha.
    from merge_apos_reset import merge_key as _mk
    return _mk(row)


def merge_rows(existing: list[dict], new_rows: list[dict]) -> list[dict]:
    from merge_apos_reset import merge_rows as _mr
    return _mr(existing, new_rows)


def write_csv(path: Path, rows: list[dict]) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        for r in rows:
            w.writerow({k: r.get(k, "") for k in FIELDS})


def _codigo_sofascore(row: dict) -> int:
    for parte in (row.get("extra") or "").split(";"):
        k, _, v = parte.strip().partition("=")
        if k == "codigo_sofascore" and v.isdigit():
            return int(v)
    return 0


def sem_duplicatas_sofascore(rows: list[dict]) -> list[dict]:
    """O SofaScore as vezes recria o evento de um jogo remarcado e o antigo
    continua "programado" no mesmo dia. Mesmo dia + mandante + visitante:
    fica so o evento mais novo (maior codigo_sofascore)."""
    melhor: dict[tuple, int] = {}
    for r in rows:
        if r.get("fonte") == "SofaScore":
            k = (r.get("pais"), r.get("data"), r.get("mandante"), r.get("visitante"))
            melhor[k] = max(melhor.get(k, 0), _codigo_sofascore(r))
    return [
        r for r in rows
        if r.get("fonte") != "SofaScore"
        or _codigo_sofascore(r) == melhor[(r.get("pais"), r.get("data"), r.get("mandante"), r.get("visitante"))]
    ]


def _opcoes(time_: str) -> list[str]:
    """Times possiveis de um lado: "Barnet / AFC Sudbury" -> 2, "Undecided" -> 0 (qualquer um)."""
    t = (time_ or "").strip()
    if t.lower() in ("", "undecided", "tbc", "tbd"):
        return []
    return [x.strip().lower() for x in t.split(" / ") if x.strip()]


def _mesmo_time(a: str, b: str) -> bool:
    """Tolera as abreviacoes do site da FA ("Oxford U" = "Oxford United",
    "Bristol Rov" = "Bristol Rovers")."""
    if a == b:
        return True
    ta, tb = a.replace(".", "").split(), b.replace(".", "").split()
    if not ta or len(ta) != len(tb):
        return False

    def abrev(x: str, y: str) -> bool:
        # "u" = "united", "man" = "manchester", "nth" = "north" (letras em ordem).
        if x.startswith(y) or y.startswith(x):
            return True
        curto, longo = sorted((x, y), key=len)
        if curto[0] != longo[0]:
            return False
        it = iter(longo)
        return all(ch in it for ch in curto)

    return all(abrev(x, y) for x, y in zip(ta, tb))


def _cabe(aberto: list[str], fechado: list[str]) -> bool:
    """O lado 'fechado' e uma versao mais definida do 'aberto'?"""
    if not aberto:
        return True
    return bool(fechado) and all(any(_mesmo_time(f, a) for a in aberto) for f in fechado)


def sem_placeholders_fa(rows: list[dict]) -> list[dict]:
    """Nas copas do site da FA o jogo de uma fase e publicado antes de os
    times estarem definidos ("Undecided", "Barnet / AFC Sudbury") e o
    codigo_fa muda quando eles saem. Mesma copa + fase + data: uma linha e
    descartada se outra tem os dois lados iguais ou mais definidos."""
    grupos: dict[tuple, list[dict]] = {}
    for r in rows:
        if r.get("fonte") == "FA":
            grupos.setdefault((r.get("competicao"), r.get("rodada"), r.get("data")), []).append(r)

    def indefinicao(r: dict) -> int:
        return sum(len(o) if o else 99 for o in (_opcoes(r.get("mandante")), _opcoes(r.get("visitante"))))

    fora: set[int] = set()
    for g in grupos.values():
        for x in g:
            ox = (_opcoes(x.get("mandante")), _opcoes(x.get("visitante")))
            if indefinicao(x) <= 2:  # os dois lados ja definidos
                continue
            for y in g:
                if y is x or id(y) in fora or indefinicao(y) >= indefinicao(x):
                    continue
                oy = (_opcoes(y.get("mandante")), _opcoes(y.get("visitante")))
                if _cabe(ox[0], oy[0]) and _cabe(ox[1], oy[1]):
                    fora.add(id(x))
                    break
    return [r for r in rows if id(r) not in fora]


def salvar(rows_prog: list[dict], rows_hist: list[dict]) -> tuple[int, int]:
    """Mescla os jogos novos em data/reino_unido/. rows_prog entra nos
    programados E no historico; rows_hist so no historico."""
    UK_DIR.mkdir(parents=True, exist_ok=True)
    jogos_json = UK_DIR / "jogos_programados.json"
    jogos_csv = UK_DIR / "jogos_programados.csv"
    hist_csv = UK_DIR / "historico_jogos.csv"

    # Programados = so de hoje em diante; o que ja passou fica so no historico.
    hoje = date.today().isoformat()
    merged = [r for r in merge_rows(load_json_rows(jogos_json), rows_prog) if r.get("data", "") >= hoje]
    merged = sem_placeholders_fa(sem_duplicatas_sofascore(merged))
    # Compacto (uma linha por jogo): com a temporada inteira sao ~20 mil jogos e
    # o reino-unido.html baixa este arquivo inteiro.
    jogos_json.write_text(
        "[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in merged) + "\n]\n",
        encoding="utf-8",
    )
    write_csv(jogos_csv, merged)

    merged_hist = sem_placeholders_fa(sem_duplicatas_sofascore(merge_rows(load_csv_rows(hist_csv), rows_prog + rows_hist)))
    write_csv(hist_csv, merged_hist)
    return len(merged), len(merged_hist)


def main() -> None:
    import argparse
    parser = argparse.ArgumentParser(description="Merge pos-reset dos jogos do Reino Unido em data/reino_unido/")
    parser.add_argument("--raw", action="append", default=[], help="jogos programados (entram tambem no historico)")
    parser.add_argument("--raw-historico", action="append", default=[], dest="raw_historico", help="jogos so para o historico")
    args = parser.parse_args()
    if not args.raw and not args.raw_historico:
        parser.error("informe ao menos um --raw ou --raw-historico")

    rows_prog = [r for p in args.raw for r in load_json_rows(Path(p))]
    rows_hist = [r for p in args.raw_historico for r in load_json_rows(Path(p))]
    n_prog, n_hist = salvar(rows_prog, rows_hist)
    print(f"[reino_unido] {len(rows_prog)} programados + {len(rows_hist)} so historico lidos")
    print(f"[reino_unido] jogos_programados.json: {n_prog} | historico_jogos.csv: {n_hist}")


if __name__ == "__main__":
    main()
