"""Atualiza o calendário das Américas em 2027. Python 3.11+, requests e tzdata."""

import argparse
import json
import time
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

# País da competição, campeonato, fuso padrão, escopo, categoria
LIGAS = {
    "usa.1": ("Estados Unidos", "MLS - Sprint Season", "New_York"),
    "usa.nwsl": ("Estados Unidos", "NWSL", "New_York", "Nacional", "Femenino"),
    "mex.1": ("México", "Liga MX - Clausura", "Mexico_City"),
    "crc.1": ("Costa Rica", "Primera División - Clausura", "Costa_Rica"),
    "gua.1": ("Guatemala", "Liga Nacional - Clausura", "Guatemala"),
    "hon.1": ("Honduras", "Liga Nacional - Clausura", "Tegucigalpa"),
    "par.1": ("Paraguay", "Copa de Primera", "Asuncion"),
    "uru.1": ("Uruguay", "Torneo Inicial", "Montevideo"),
    "bra.camp.paulista": ("Brasil", "Campeonato Paulista", "Sao_Paulo", "Regional"),
    "bra.camp.gaucho": ("Brasil", "Campeonato Gaúcho", "Sao_Paulo", "Regional"),
    "bra.camp.carioca": ("Brasil", "Campeonato Carioca", "Sao_Paulo", "Regional"),
    "fifa.wwc": (
        "Brasil",
        "Copa do Mundo Feminina FIFA",
        "Sao_Paulo",
        "Internacional",
        "Femenino",
    ),
}
# Monitora também federações que ainda não tinham calendário estruturado.
MONITOR = {
    "arg.1": ("Argentina", "Liga Profesional", "Argentina/Buenos_Aires"),
    "arg.2": ("Argentina", "Primera Nacional", "Argentina/Buenos_Aires"),
    "col.1": ("Colombia", "Primera A", "Bogota"),
    "col.2": ("Colombia", "Primera B", "Bogota"),
    "chi.1": ("Chile", "Primera División", "Santiago"),
    "ecu.1": ("Ecuador", "LigaPro", "Guayaquil"),
    "per.1": ("Peru", "Liga 1", "Lima"),
    "bol.1": ("Bolivia", "División Profesional", "La_Paz"),
    "ven.1": ("Venezuela", "Liga FUTVE", "Caracas"),
    "usa.usl.1": ("Estados Unidos", "USL Championship", "New_York"),
    "usa.usl.l1": ("Estados Unidos", "USL League One", "New_York"),
    "can.1": ("Canadá", "Canadian Premier League", "Toronto"),
    "slv.1": ("El Salvador", "Primera División", "El_Salvador"),
    "pan.1": ("Panamá", "LPF", "Panama"),
}
STAGES = {
    "group-stage": "Fase de grupos",
    "round-of-16": "Oitavas de final",
    "quarterfinals": "Quartas de final",
    "semifinals": "Semifinal",
    "bronze-final": "Terceiro lugar",
    "final": "Final",
}
# Localidade de referência do mandante quando a tabela ainda omite o estádio.
CIDADES = dict(
    zip(
        "Atlanta United FC|Austin FC|CF Montréal|Charlotte FC|Chicago Fire FC|Colorado Rapids|Columbus Crew|D.C. United|FC Cincinnati|FC Dallas|Houston Dynamo FC|Inter Miami CF|LA Galaxy|LAFC|Minnesota United FC|Nashville SC|New England Revolution|New York City FC|Orlando City SC|Philadelphia Union|Portland Timbers|Real Salt Lake|Red Bull New York|San Diego FC|San Jose Earthquakes|Seattle Sounders FC|Sporting Kansas City|St. Louis CITY SC|Toronto FC|Vancouver Whitecaps".split(
            "|"
        ),
        "Atlanta GA|Austin TX|Montréal QC|Charlotte NC|Chicago IL|Commerce City CO|Columbus OH|Washington DC|Cincinnati OH|Frisco TX|Houston TX|Miami FL|Carson CA|Los Angeles CA|Saint Paul MN|Nashville TN|Foxborough MA|New York City NY|Orlando FL|Chester PA|Portland OR|Sandy UT|Harrison NJ|San Diego CA|San Jose CA|Seattle WA|Kansas City KS|St. Louis MO|Toronto ON|Vancouver BC".split(
            "|"
        ),
        strict=True,
    )
)
CIDADES.update(
    {
        "Denver Summit FC": "Denver CO",
        "Gotham FC": "Harrison NJ",
        "Racing Louisville FC": "Louisville KY",
    }
)
for nomes, municipios in [
    (
        "Antigua GFC|Aurora FC|CD Guastatoya|CD Malacateco|Cobán Imperial|Comunicaciones|Deportivo Mixco|Deportivo San Pedro|Marquense|Municipal|Suchitepequez|Xelajú MC",
        "Antigua Guatemala|Guatemala City|Guastatoya|Malacatán|Cobán|Guatemala City|Mixco|San Pedro Sacatepéquez|San Marcos|Guatemala City|Mazatenango|Quetzaltenango",
    ),
    (
        "Botafogo-SP|CA Juventus|Capivariano|Corinthians|EC Noroeste|Ferroviária|Guarani|Mirassol|Novorizontino|Palmeiras|Portuguesa|Primavera SP|Red Bull Bragantino|Santos|São Bernardo|São Paulo",
        "Ribeirão Preto|São Paulo|Capivari|São Paulo|Bauru|Araraquara|Campinas|Mirassol|Novo Horizonte|São Paulo|São Paulo|Indaiatuba|Bragança Paulista|Santos|São Bernardo do Campo|São Paulo",
    ),
    (
        "Americano Campos|Bangu|Boavista|Botafogo|Flamengo|Fluminense|Madureira|Nova Iguaçu|Portuguesa-RJ|Sampaio Correa RJ|Vasco da Gama|Volta Redonda",
        "Campos dos Goytacazes|Rio de Janeiro|Saquarema|Rio de Janeiro|Rio de Janeiro|Rio de Janeiro|Rio de Janeiro|Nova Iguaçu|Rio de Janeiro|Saquarema|Rio de Janeiro|Volta Redonda",
    ),
    (
        "2 de Mayo|Cerro Porteño|Club Olimpia|Deportivo Recoleta|General Caballero JLM|Guaraní|Libertad|Sportivo Luqueño",
        "Pedro Juan Caballero|Asunción|Asunción|Asunción|Juan León Mallorquín|Asunción|Asunción|Luque",
    ),
    (
        "Boston River|Deportivo Maldonado|Liverpool|Montevideo City Torque|Nacional|Peñarol|Plaza Colonia|Racing (Montevideo)",
        "Montevideo|Maldonado|Montevideo|Montevideo|Montevideo|Montevideo|Colonia del Sacramento|Montevideo",
    ),
]:
    CIDADES.update(zip(nomes.split("|"), municipios.split("|"), strict=True))
VENUES = {
    "Ljuí": "Ijuí",
    "Bage": "Bagé",
    "Sao Paulo": "São Paulo",
    "Espírito Santo": "Cariacica",
    "Ilha do Governador": "Rio de Janeiro",
    "Rio Grande do Sul": "Erechim",
    "Mexico City": "Ciudad de México",
    "Estadio Nacional de Costa Rica": "San José",
    "Estadio Nacional Chelato Uclés": "Tegucigalpa",
}
BY_STADIUM = {
    "Estádio Claúdio Moacyr de Azevedo": "Macaé",
    "Estádio Lourival Gomes de Almeida": "Saquarema",
    "Arena de Pernambuco": "São Lourenço da Mata",
    "Estadio Akron": "Zapopan",
    "Estadio Rafael Bolaños": "Alajuela",
}
AMERICAN = {
    "Los Angeles": "CA",
    "Cary": "NC",
    "Centennial": "CO",
    "Evanston": "IL",
    "Harrison": "NJ",
    "Houston": "TX",
    "Kansas City": "MO",
    "Louisville": "KY",
    "Orlando": "FL",
    "Pawtucket": "RI",
    "Portland": "OR",
    "San Diego": "CA",
    "San Jose": "CA",
    "Sandy": "UT",
    "Seattle": "WA",
    "Washington": "DC",
    "Austin": "TX",
}
API = "https://site.api.espn.com/apis/site/v2/sports/soccer/{}/scoreboard?dates={}"
OUT = Path("data/americas_2027.json")
ASSETS = Path("data/sedes_americas_2027.json")
FIELDS = "id pais competicao data hora mandante visitante estadio cidade regiao rodada escopo categoria extra url lat lng".split()


def jogo(liga, evento, locais):
    pais, nome, zona, *tipo = (LIGAS | MONITOR)[liga]
    c = evento["competitions"][0]
    times = {t["homeAway"]: t["team"]["displayName"] for t in c["competitors"]}
    home, away = times["home"], times["away"]
    if liga == "fifa.wwc":
        selecoes = dict(
            zip(
                "Algeria|Australia|Brazil|Cameroon|Canada|Colombia|Denmark|England|France|Germany|Iceland|Italy|Japan|Mexico|Morocco|Netherlands|New Zealand|North Korea|Norway|Philippines|Republic of Ireland|South Korea|Spain|Sweden|United States".split(
                    "|"
                ),
                "Argélia|Austrália|Brasil|Camarões|Canadá|Colômbia|Dinamarca|Inglaterra|França|Alemanha|Islândia|Itália|Japão|México|Marrocos|Países Baixos|Nova Zelândia|Coreia do Norte|Noruega|Filipinas|Irlanda|Coreia do Sul|Espanha|Suécia|Estados Unidos".split(
                    "|"
                ),
                strict=True,
            )
        )
        home, away = selecoes.get(home, home), selecoes.get(away, away)
    slug = evento["season"].get("slug", "")
    if liga == "usa.1" and slug != "sprint-season":
        return
    if liga in ("mex.1", "gua.1", "crc.1", "hon.1") and "clausura" not in slug:
        return
    if liga == "uru.1" and slug != "torneo-inicial":
        return
    if liga in ("gua.1", "hon.1"):
        nome = pais + " - " + nome
    if liga == "par.1":
        nome += " - " + ("Apertura" if "apertura" in slug else "Clausura")
    if c["status"]["type"]["name"] in ("STATUS_CANCELED", "STATUS_POSTPONED"):
        return
    venue = c.get("venue") or {}
    estadio = venue.get("fullName", "")
    city = (venue.get("address") or {}).get("city", "").split(",")[0]
    city = BY_STADIUM.get(estadio, VENUES.get(city, city))
    if liga == "usa.nwsl" and city in AMERICAN:
        city += " " + AMERICAN[city]
    estimated = not city and liga in LIGAS
    if estimated:
        city = CIDADES.get(home, "")
    if liga == "usa.1" and city.endswith((" QC", " ON", " BC")):
        pais = "Canadá"
    if liga == "mex.1":
        zona = {"Ciudad Juárez": "Ciudad_Juarez", "Tijuana": "Tijuana"}.get(city, zona)
    if city == "Manaus":
        zona = "Manaus"
    local = locais.get(pais + "|" + city)
    if local:
        city, regiao, lat, lng, tz = local
    else:
        regiao, lat, lng, tz = "", None, None, ""
    timezone = tz or "America/" + zona
    inicio = datetime.fromisoformat(c["date"].replace("Z", "+00:00")).astimezone(
        ZoneInfo(timezone)
    )
    if inicio.year != 2027:
        return
    hora = inicio.strftime("%H:%M") if c.get("timeValid") else ""
    notas = [] if hora else ["Data-base provisória"]
    if estimated and city:
        notas.append("Cidade de referência do mandante")
    if hora and not tz and liga.startswith("usa."):
        notas.append("Fuso de Nova York")
    if "TBD" in home:
        home = "A definir 1"
    if "TBD" in away:
        away = "A definir 2" if home == "A definir 1" else "A definir"
    if home == "A definir 1" and away != "A definir 2":
        home = "A definir"
    if liga == "bra.camp.paulista":
        regiao = "São Paulo"
    if liga == "bra.camp.gaucho":
        regiao = "Rio Grande do Sul"
    if liga == "bra.camp.carioca":
        regiao = {
            "Belém": "Pará",
            "Manaus": "Amazonas",
            "Cariacica": "Espírito Santo",
        }.get(city, "Rio de Janeiro")
    if not estadio and not city:
        lat = lng = None
    return [
        "espn-" + evento["id"],
        pais,
        nome + " 2027",
        inicio.date().isoformat(),
        hora,
        home,
        away,
        estadio,
        city,
        regiao,
        STAGES.get(slug, ""),
        tipo[0] if tipo else "Nacional",
        tipo[1] if len(tipo) > 1 else "Masculino",
        " · ".join(notas),
        "https://www.espn.com/soccer/match/_/gameId/" + evento["id"],
        lat,
        lng,
    ]


def coletar(cache=None):
    """Usa somente dias publicados. Confrontos sem data nova permanecem no histórico."""
    locais = json.loads(ASSETS.read_text(encoding="utf8"))
    anterior = (
        json.loads(OUT.read_text(encoding="utf8")) if OUT.exists() else {"rows": []}
    )
    games = {r[0]: r for r in anterior["rows"]}
    session = requests.Session()

    def obter(liga, d):
        if cache:
            f = cache / f"{liga}_{d}.json"
            return json.loads(f.read_bytes()) if f.exists() else {}
        time.sleep(0.4)
        try:
            resp = session.get(API.format(liga, d), timeout=15)
            if resp.status_code in (400, 404):
                return {}
            resp.raise_for_status()
            return resp.json()
        except (requests.RequestException, ValueError) as error:
            print(liga, d, error)
            return {}

    ok = 0
    for liga in LIGAS | MONITOR:
        dates = set()
        for seed in ("20270101", "20270701"):
            data = obter(liga, seed)
            for item in data.get("leagues", []):
                dates.update(
                    d[:10].replace("-", "")
                    for d in item.get("calendar", [])
                    if isinstance(d, str) and d.startswith("2027-")
                )
        if liga == "fifa.wwc":
            dates = {f"202706{i:02}" for i in range(24, 31)} | {
                f"202707{i:02}" for i in range(1, 26)
            }
        seen = set()
        for d in sorted(dates):
            for event in obter(liga, d).get("events", []):
                try:
                    row = jogo(liga, event, locais)
                    if row:
                        games[row[0]] = row
                        seen.add(row[0])
                    elif event["competitions"][0]["status"]["type"]["name"] in (
                        "STATUS_POSTPONED",
                        "STATUS_CANCELED",
                    ):
                        games.pop("espn-" + event["id"], None)
                except (KeyError, ValueError, IndexError, TypeError) as error:
                    print(liga, d, "registro incompleto", error)
        print(liga, len(seen))
        ok += len(seen)
    if not ok:
        raise RuntimeError("Nenhuma partida obtida. Calendário anterior preservado.")
    for manual in json.loads(
        Path("data/concacaf_2027.json").read_text(encoding="utf8")
    ):
        games[manual["id"]] = [manual[k] for k in FIELDS]
    rows = sorted(games.values(), key=lambda r: (r[3], r[4], r[0]))
    for row in rows:
        assert len(row) == len(FIELDS) and date.fromisoformat(row[3]).year == 2027
        assert row[5] and row[6] and row[5] != row[6]
        assert not row[15] or (-57 < row[15] < 84 and -170 < row[16] < -32)
    # Um registro por linha para facilitar a revisão de alterações no Git.
    payload = (
        '{"fields":'
        + json.dumps(FIELDS)
        + ',"rows":[\n'
        + ",\n".join(
            json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in rows
        )
        + "\n]}\n"
    )
    OUT.write_text(payload, encoding="utf8", newline="\n")
    print("Total", len(rows))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--cache", type=Path, help="Diretório de respostas salvas para testes offline"
    )
    coletar(parser.parse_args().cache)
