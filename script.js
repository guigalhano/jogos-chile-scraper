const DATA_URL = "data/jogos_programados.json";

const I18N = {
  pt: {
    locale: "pt-BR",
    htmlLang: "pt-BR",
    titleDoc: "Mapa de Jogos · Futebol nas Américas",
    eyebrow: "Futebol nas Américas · agenda automática",
    title: "Mapa de jogos nas Américas",
    subtitle: "Encontre seu próximo jogo nas Américas. Explore partidas em um mapa interativo e filtre por país, campeonato, time, cidade, região, estádio ou data. A agenda é atualizada automaticamente com dados de sites oficiais de federações, competições e organizadores.",
    stat_games: "jogos filtrados",
    stat_map: "no mapa",
    stat_cities: "cidades",
    stat_updated: "última atualização",
    filters: "Filtros",
    clear: "Limpar",
    country: "País",
    scope: "Tipo de competição",
    scope_international: "Internacional",
    scope_national: "Nacional",
    scope_regional: "Regional",
    category: "Categoria",
    category_male: "Masculino",
    category_female: "Femenino",
    category_youth: "Sub 23 e menor",
    championship: "Campeonato",
    team: "Time",
    region: "Região",
    city: "Cidade",
    date: "Data",
    search: "Buscar",
    search_placeholder: "Equipe, estádio, cidade, região...",
    today: "Hoje",
    next3: "Próximos 3 dias",
    next7: "Próximos 7 dias",
    next15: "Próximos 15 dias",
    next30: "Próximos 30 dias",
    next60: "Próximos 60 dias",
    next180: "Próximos 180 dias",
    radius_suffix: "km ao redor da cidade",
    no_coords: "Jogos sem coordenadas",
    show_all: "Mostrar todos",
    show_all_team: "Mostrar todos do time",
    choose_team_first: "Escolha um time primeiro",
    all_team_active: team => `Mostrando todos os jogos disponíveis de ${team}`,
    all_m: "Todos",
    all_f: "Todas",
    calendar: "Calendário",
    hint: "Para melhorar o mapa, edite estadios.js adicionando novos estádios com cidade, região, latitude e longitude.",
    footer_text: "Dados gerados pelo scraper do repositório",
    games: "jogos",
    game: "jogo",
    no_games_json: "Ainda não há jogos em data/jogos_programados.json. Rode o workflow ou verifique se o scraper encontrou partidas futuras.",
    no_results: "Nenhum jogo encontrado com esses filtros.",
    loading_map: "Carregando mapa...",
    no_json: "Não consegui carregar data/jogos_programados.json. Verifique se o arquivo existe e se o GitHub Pages está ativo.",
    map_json_error: "Erro ao carregar o JSON.",
    no_json_map: "Sem jogos no JSON. Rode o workflow para atualizar.",
    no_coords_filtered: "Nenhum jogo filtrado tem coordenadas de estádio. Complete o arquivo estadios.js.",
    map_count: (mapped, total) => `${mapped} de ${total} jogos filtrados aparecem no mapa.`,
    period3: "Filtro ativo: próximos 3 dias",
    period7: "Filtro ativo: próximos 7 dias",
    period15: "Filtro ativo: próximos 15 dias",
    period30: "Filtro ativo: próximos 30 dias",
    period60: "Filtro ativo: próximos 60 dias",
    period180: "Filtro ativo: próximos 180 dias",
    futureDefault: "Mostrando jogos de hoje em diante",
    date_confirm: "Data a confirmar",
    provisional: "Data provisória",
    time_confirm: "Hora a confirmar",
    stadium_confirm: "Estádio a confirmar",
    city_confirm: "Cidade a confirmar",
    round_confirm: "Rodada a confirmar",
    source: "Fonte",
    home_city: "Cidade do mandante · sede a confirmar",
    city_point: "Localização aproximada da cidade",
    on_map: "No mapa",
    without_coords: "Sem coordenadas",
    championship_fallback: "Competição",
    home_fallback: "Mandante",
    away_fallback: "Visitante",
    see_source: "Ver fonte",
    estimated_venue: "estádio estimado",
  },
  es: {
    locale: "es-CL",
    htmlLang: "es-CL",
    titleDoc: "Mapa de Partidos · Fútbol en las Américas",
    eyebrow: "Fútbol en las Américas · agenda automática",
    title: "Mapa de partidos en las Américas",
    subtitle: "Encuentra tu próximo partido en las Américas. Explora los encuentros en un mapa interactivo y filtra por país, campeonato, equipo, ciudad, región, estadio o fecha. La agenda se actualiza automáticamente con datos de sitios oficiales de federaciones, competiciones y organizadores.",
    stat_games: "partidos filtrados",
    stat_map: "en el mapa",
    stat_cities: "ciudades",
    stat_updated: "última actualización",
    filters: "Filtros",
    clear: "Limpiar",
    country: "País",
    scope: "Tipo de competición",
    scope_international: "Internacional",
    scope_national: "Nacional",
    scope_regional: "Regional",
    category: "Categoría",
    category_male: "Masculino",
    category_female: "Femenino",
    category_youth: "Sub 23 y menores",
    championship: "Campeonato",
    team: "Equipo",
    region: "Región",
    city: "Ciudad",
    date: "Fecha",
    search: "Buscar",
    search_placeholder: "Equipo, estadio, ciudad, región...",
    today: "Hoy",
    next3: "Próximos 3 días",
    next7: "Próximos 7 días",
    next15: "Próximos 15 días",
    next30: "Próximos 30 días",
    next60: "Próximos 60 días",
    next180: "Próximos 180 días",
    radius_suffix: "km alrededor de la ciudad",
    no_coords: "Partidos sin coordenadas",
    show_all: "Mostrar todos",
    show_all_team: "Mostrar todos del equipo",
    choose_team_first: "Elige un equipo primero",
    all_team_active: team => `Mostrando todos los partidos disponibles de ${team}`,
    all_m: "Todos",
    all_f: "Todas",
    calendar: "Calendario",
    hint: "Para mejorar el mapa, edita estadios.js agregando nuevos estadios con ciudad, región, latitud y longitud.",
    footer_text: "Datos generados por el scraper del repositorio",
    games: "partidos",
    game: "partido",
    no_games_json: "Todavía no hay partidos en data/jogos_programados.json. Ejecuta el workflow o revisa si el scraper encontró partidos futuros.",
    no_results: "No se encontraron partidos con esos filtros.",
    loading_map: "Cargando mapa...",
    no_json: "No pude cargar data/jogos_programados.json. Revisa si el archivo existe y si GitHub Pages está activo.",
    map_json_error: "Error al cargar el JSON.",
    no_json_map: "Sin partidos en el JSON. Ejecuta el workflow para actualizar.",
    no_coords_filtered: "Ningún partido filtrado tiene coordenadas de estadio. Completa el archivo estadios.js.",
    map_count: (mapped, total) => `${mapped} de ${total} partidos filtrados aparecen en el mapa.`,
    period3: "Filtro activo: próximos 3 días",
    period7: "Filtro activo: próximos 7 días",
    period15: "Filtro activo: próximos 15 días",
    period30: "Filtro activo: próximos 30 días",
    period60: "Filtro activo: próximos 60 días",
    period180: "Filtro activo: próximos 180 días",
    futureDefault: "Mostrando partidos desde hoy en adelante",
    date_confirm: "Fecha por confirmar",
    provisional: "Fecha provisional",
    time_confirm: "Hora por confirmar",
    stadium_confirm: "Estadio por confirmar",
    city_confirm: "Ciudad por confirmar",
    round_confirm: "Fecha/rueda por confirmar",
    source: "Fuente",
    home_city: "Ciudad del local · sede por confirmar",
    city_point: "Ubicación aproximada de la ciudad",
    on_map: "En el mapa",
    without_coords: "Sin coordenadas",
    championship_fallback: "Competición",
    home_fallback: "Local",
    away_fallback: "Visitante",
    see_source: "Ver fuente",
    estimated_venue: "estadio estimado",
  },
};

let currentLang = localStorage.getItem("jogosChileLang") || "pt";
let activePeriodDays = 3; // "Próximos 3 dias" selecionado por padrão ao carregar
let showAllTeamMode = false;

const els = {
  totalJogos: document.getElementById("totalJogos"),
  totalNoMapa: document.getElementById("totalNoMapa"),
  totalCidades: document.getElementById("totalCidades"),
  ultimaAtualizacao: document.getElementById("ultimaAtualizacao"),
  filtroPais: document.getElementById("filtroPais"),
  scopeBtns: document.querySelectorAll(".scopeBtn[data-escopo]"),
  categoriaBtns: document.querySelectorAll(".categoriaBtn[data-categoria]"),
  filtroCompeticao: document.getElementById("filtroCompeticao"),
  filtroTime: document.getElementById("filtroTime"),
  filtroRegiao: document.getElementById("filtroRegiao"),
  filtroCidade: document.getElementById("filtroCidade"),
  raioWrap: document.getElementById("raioWrap"),
  raioLabelTexto: document.getElementById("raioLabelTexto"),
  filtroRaio: document.getElementById("filtroRaio"),
  raioValorTexto: document.getElementById("raioValorTexto"),
  filtroData: document.getElementById("filtroData"),
  busca: document.getElementById("busca"),
  hojeBtn: document.getElementById("hojeBtn"),
  proximos3Btn: document.getElementById("proximos3Btn"),
  proximos7Btn: document.getElementById("proximos7Btn"),
  proximos15Btn: document.getElementById("proximos15Btn"),
  proximos30Btn: document.getElementById("proximos30Btn"),
  proximos60Btn: document.getElementById("proximos60Btn"),
  ano2027Btn: document.getElementById("ano2027Btn"),
  proximos180Btn: document.getElementById("proximos180Btn"),
  todosDoTimeBtn: document.getElementById("todosDoTimeBtn"),
  limparBtn: document.getElementById("limparBtn"),
  semMapaBtn: document.getElementById("semMapaBtn"),
  calendario: document.getElementById("calendario"),
  contadorLista: document.getElementById("contadorLista"),
  mapStatus: document.getElementById("mapStatus"),
  periodoAtivo: document.getElementById("periodoAtivo"),
  timeModoAtivo: document.getElementById("timeModoAtivo"),
  ptBtn: document.getElementById("ptBtn"),
  esBtn: document.getElementById("esBtn"),
};

let jogosOriginais = [];
let jogosEnriquecidos = [];
let markersLayer;
let semMapaAtivo = false;

// Tipo de competição: Internacional (Conmebol), Nacional (ligas/copas de
// cada país) ou Regional (federações estaduais, ex.: FMF, FFERJ, FPF...).
// Por padrão vem com Internacional e Nacional ativos.
let escoposAtivos = new Set(["Internacional", "Nacional"]);

// Categoria: Masculino, Femenino ou Sub 23 e menor (qualquer campeonato de
// categoria de base/juvenil, sub-23 pra baixo). Por padrão só Masculino vem ativo.
let categoriasAtivas = new Set(["Masculino"]);

const chileBounds = [
  [-56.0, -76.5],
  [-17.0, -66.0],
];

const map = L.map("map", {
  scrollWheelZoom: true,
  zoomControl: true,
}).fitBounds(chileBounds);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap",
}).addTo(map);

markersLayer = L.layerGroup().addTo(map);

// O ponto do estádio cresce conforme o usuário dá zoom no mapa, para ficar
// proporcional (em zoom de continente um ponto grande polui o mapa; em
// zoom de rua um ponto pequeno fica difícil de clicar/ver).
const DOT_MIN_ZOOM = 3;
const DOT_MAX_ZOOM = 14;
const DOT_MIN_SIZE = 11;
const DOT_MAX_SIZE = 28;

function dotSizeForZoom(zoom) {
  const z = Math.max(DOT_MIN_ZOOM, Math.min(DOT_MAX_ZOOM, zoom));
  const progresso = (z - DOT_MIN_ZOOM) / (DOT_MAX_ZOOM - DOT_MIN_ZOOM);
  return Math.round(DOT_MIN_SIZE + progresso * (DOT_MAX_SIZE - DOT_MIN_SIZE));
}

function updateDotSize() {
  const size = dotSizeForZoom(map.getZoom());
  document.getElementById("map").style.setProperty("--dot-size", `${size}px`);
}

map.on("zoom", updateDotSize);
map.on("zoomend", updateDotSize);
updateDotSize();

function t(key, ...args) {
  const value = I18N[currentLang][key] ?? I18N.pt[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("jogosChileLang", lang);
  document.documentElement.lang = t("htmlLang");
  document.title = t("titleDoc");

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  updateRaioLabel();

  els.ptBtn.classList.toggle("active", lang === "pt");
  els.esBtn.classList.toggle("active", lang === "es");

  setupFilters();
  renderAll();
}

function normalize(value) {
  return String(value || "")
    .replace(/[’´`]/g, "'")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function formatDate(dataISO) {
  if (!dataISO) return t("date_confirm");
  const d = new Date(`${dataISO}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dataISO;
  return new Intl.DateTimeFormat(t("locale"), {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

function formatShortDate(dataISO) {
  if (!dataISO) return "";
  const d = new Date(`${dataISO}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dataISO;
  return new Intl.DateTimeFormat(t("locale"), {
    day: "2-digit",
    month: "2-digit",
  }).format(d);
}

function formatUpdated(value) {
  if (!value) return "—";
  // Os timestamps são gerados nos runners do GitHub Actions com
  // datetime.now() (sem timezone explícito), cujo relógio é UTC.
  // Se não vier com "Z" ou offset explícito, tratamos como UTC.
  let iso = value;
  if (!/Z$|[+-]\d{2}:\d{2}$/.test(iso)) {
    iso = `${iso}Z`;
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return value.split("T")[0] || "—";
  const formatted = new Intl.DateTimeFormat(t("locale"), {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(d);
  return `${formatted} (Brasília)`;
}

// A tabela básica informa opções de datas. Uma partida detalhada da
// mesma edição substitui o confronto, mesmo se a CBF alterar o dia.
function incluirBrasileirao2027(agenda, tabela) {
  const clube = nome => normalize(nome).replace(/\s*\([a-z]{2}\)$/, "")
    .replace(/^red bull /, "").replace(/^vasco da gama$/, "vasco");
  const chave = (a, b) => clube(a) + "|" + clube(b);
  const publicados = new Set(agenda.filter(j =>
    /^2027-/.test(j.data || "") &&
    /^brasil - (?:campeonato brasileiro |brasileirao )?serie a(?: 2027)?$/.test(normalize(j.competicao))
  ).map(j => chave(j.mandante, j.visitante)));
  const novos = [];
  tabela.rodadas.forEach(({datas, jogos}, r) => {
    jogos.forEach(([mandante, visitante, pagina], i) => {
      if (publicados.has(chave(mandante, visitante))) return;
      novos.push({
        id: "cbf-a-2027-" + (10*r + i + 1), fonte: "CBF", pais: "Brasil",
        competicao: "Brasil - Brasileirão Série A 2027", rodada: "Rodada " + (r+1),
        mandante, visitante, data: "", datasPossiveis: datas, hora: "", estadio: "",
        uf: mandante.slice(-3, -1), url: tabela.url + "#page=" + pagina
      });
    });
  });
  agenda.push(...novos);
}

// Supercopa e Liga de Primera 2027. O jogo detalhado pelo campeonatochileno.cl
// substitui o da tabela básica; se a hora mudar, vale a coleta mais recente.
function incluirChile2027(agenda, tabela) {
  const doChile = j => j.fonte === "campeonatochileno.cl" && /^2027-/.test(j.data || "") &&
    /^(liga de primera|supercopa 2027)/.test(normalize(j.competicao));
  const chave = j => [j.competicao, j.mandante, j.visitante].map(normalize).join("|");
  const recentes = new Map();
  for (const j of agenda.filter(doChile)) {
    const anterior = recentes.get(chave(j));
    if (!anterior || (j.atualizado_em || "") > (anterior.atualizado_em || "")) recentes.set(chave(j), j);
  }
  const temFinal = [...recentes.values()].some(j => /^supercopa/.test(normalize(j.competicao)) &&
    j.data >= "2027-01-21" && !/^finalista/i.test(j.mandante));
  return agenda.filter(j => !doChile(j) || recentes.get(chave(j)) === j)
    .concat(tabela.filter(j => !recentes.has(chave(j)) && !(temFinal && j.rodada === "Final")));
}

function tituloData(chave) {
  if (!chave || chave === "sem-data") return t("date_confirm");
  if (!chave.includes("|")) return formatDate(chave);
  const [inicio, fim] = chave.split("|");
  const periodo = inicio === fim ? formatDate(inicio) : formatShortDate(inicio) + " – " + formatDate(fim);
  return t("provisional") + " · " + periodo;
}

function chaveData(j) {
  return j.datasPossiveis ? j.datasPossiveis[0] + "|" + j.datasPossiveis.at(-1) : j.data;
}

function parseDateTime(jogo) {
  return new Date(`${jogo.datasPossiveis?.[0] || jogo.data || "2999-12-31"}T${jogo.hora || "00:00"}:00`);
}

function uniqueSorted(items) {
  return [...new Set(items.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function optionHtml(value) {
  return `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`;
}

const BANDEIRA_PAIS = {
  "Estados Unidos": "🇺🇸", "Canadá": "🇨🇦", "Costa Rica": "🇨🇷",
  "Guatemala": "🇬🇹", "Honduras": "🇭🇳", "Panamá": "🇵🇦",
  "El Salvador": "🇸🇻", "Nicarágua": "🇳🇮", "República Dominicana": "🇩🇴",
  "Chile": "🇨🇱",
  "Brasil": "🇧🇷",
  "Argentina": "🇦🇷",
  "Uruguay": "🇺🇾",
  "Paraguay": "🇵🇾",
  "Peru": "🇵🇪",
  "Colombia": "🇨🇴",
  "Bolivia": "🇧🇴",
  "México": "🇲🇽",
  "Ecuador": "🇪🇨",
  "FIFA": "🌍",
  "Conmebol": "🏆",
};

function optionHtmlComBandeira(value) {
  const bandeira = BANDEIRA_PAIS[value] || "";
  const label = bandeira ? `${bandeira} ${value}` : value;
  return `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`;
}

function populateSelectComBandeiras(select, values, allLabel) {
  const current = select.value;
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map(optionHtmlComBandeira).join("");
  if (values.includes(current)) select.value = current;
}

function updateRaioLabel() {
  els.raioLabelTexto.innerHTML = `<span id="raioValorTexto">${els.filtroRaio.value}</span> ${t("radius_suffix")}`;
  els.raioValorTexto = document.getElementById("raioValorTexto");
}

function distanciaKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function coordenadasDaCidade(cidade) {
  const chave = normalize(cidade);
  const alvo = jogosEnriquecidos.find(j => normalize(j.cidade) === chave && j.lat && j.lng);
  return alvo ? { lat: alvo.lat, lng: alvo.lng } : null;
}

// Extraído de findStadiumInfo pra poder buscar numa lista específica (ex.:
// uma base estadual só, como ESTADIOS_CEARA/ESTADIOS_PERNAMBUCO) sem
// precisar passar pelo país inteiro - usado pelas fontes estaduais que têm
// base própria pra evitar colisão de nomes genéricos com outros estados
// (mesmo motivo já documentado pra FMF-MG mais abaixo).
function matchStadiumInList(estadioTexto, stadiums) {
  const txt = normalize(estadioTexto);
  if (!txt || !stadiums || !stadiums.length) return null;

  const PALAVRAS_GENERICAS_LOCAL = new Set([
    "estadio", "municipal", "arena", "parque", "complexo", "campo",
    "centro", "cidade", "governador", "presidente", "doutor", "professor",
  ]);

  // Match exato primeiro (nome/alias genérico isolado ainda pode ganhar aqui,
  // se o texto pesquisado também for só esse termo genérico).
  for (const s of stadiums) {
    const names = [s.nome, ...(s.aliases || [])];
    if (names.some(n => normalize(n) === txt)) {
      return s;
    }
  }

  // Match por substring: nome/alias que seja só uma palavra genérica
  // (ex.: "Arena") não decide sozinho - evita que um estádio cadastrado
  // apenas como "Arena" numa cidade capture por acidente qualquer estádio
  // real com "Arena" no nome (ex.: "Arena Sicredi") de outra cidade/estado.
  for (const s of stadiums) {
    const names = [s.nome, ...(s.aliases || [])];
    if (names.some(n => {
      const nn = normalize(n);
      if (!nn || PALAVRAS_GENERICAS_LOCAL.has(nn)) return false;
      return txt.includes(nn) || nn.includes(txt);
    })) {
      return s;
    }
  }

  const txtTokens = txt.split(/\s+/).filter(token => token.length >= 5 && !PALAVRAS_GENERICAS_LOCAL.has(token));
  for (const s of stadiums) {
    const names = [s.nome, ...(s.aliases || [])].map(normalize).join(" ");
    const hits = txtTokens.filter(token => names.includes(token)).length;
    if (hits >= 2) return s;
  }

  return null;
}

function findStadiumInfo(estadioTexto, pais, mandante) {
  const txt = normalize(estadioTexto);
  if (!txt) return null;

  const stadiums = pais === "Brasil" ? (window.ESTADIOS_BRASIL || [])
    : pais === "Argentina" ? (window.ESTADIOS_ARGENTINA || [])
    : pais === "Uruguay" ? (window.ESTADIOS_URUGUAY || [])
    : pais === "Paraguay" ? (window.ESTADIOS_PARAGUAY || [])
    : pais === "Peru" ? (window.ESTADIOS_PERU || [])
    : pais === "Colombia" ? (window.ESTADIOS_COLOMBIA || [])
    : pais === "Bolivia" ? (window.ESTADIOS_BOLIVIA || [])
    : pais === "Ecuador" ? (window.ESTADIOS_ECUADOR || [])
    // Conmebol (Libertadores/Sudamericana) usa estádios de clubes de vários
    // países. A base própria ESTADIOS_CONMEBOL cobre só as finais; por isso
    // cruzamos também com todas as bases nacionais já cadastradas.
    : pais === "Conmebol" ? [
        ...(window.ESTADIOS_CONMEBOL || []),
        ...(window.ESTADIOS_BRASIL || []),
        ...(window.ESTADIOS_ARGENTINA || []),
        ...(window.ESTADIOS_URUGUAY || []),
        ...(window.ESTADIOS_CHILE || []),
        ...(window.ESTADIOS_COLOMBIA || []),
        ...(window.ESTADIOS_PARAGUAY || []),
        ...(window.ESTADIOS_PERU || []),
        ...(window.ESTADIOS_BOLIVIA || []),
        ...(window.ESTADIOS_ECUADOR || []),
      ]
    : (window.ESTADIOS_CHILE || []);

  // Nomes/aliases que são só uma palavra genérica (ex.: "Arena", "Estadio
  // Municipal") não podem decidir um match por substring sozinhos: qualquer
  // nome de estádio real que contenha essa palavra (ex.: "Arena Sicredi",
  // "Arena Fonte Nova") bateria por acidente. Isso já causou um bug real:
  // um estádio cadastrado só como "Arena" em Santa Bárbara do Pará estava
  // "roubando" o match de "Arena Sicredi" (Athletic-MG, em São João Del
  // Rei/MG), fazendo o jogo aparecer plotado no Pará. Um nome/alias
  // genérico ainda pode ganhar por match EXATO (texto pesquisado também é
  // só "arena"), só não decide mais o critério de substring.
  const PALAVRAS_GENERICAS = new Set([
    "estadio", "municipal", "arena", "parque", "complexo", "campo",
    "centro", "cidade", "governador", "presidente", "doutor", "professor",
  ]);

  // Faz duas passadas em vez de retornar no primeiro achado:
  // 1) match exato (nome normalizado == texto normalizado) tem prioridade total;
  // 2) se não houver exato, entre os matches por substring fica o de nome mais
  //    longo/específico. Isso evita que "Estadio Nacional" (Chile) capture
  //    "Estadio Nacional de Lima" (Peru) só por vir antes na lista concatenada
  //    do Conmebol.
  const exatos = [];
  let melhorSubstring = null;
  let melhorSubstringLen = -1;
  for (const s of stadiums) {
    const names = [s.nome, ...(s.aliases || [])];
    for (const n of names) {
      const nn = normalize(n);
      if (!nn) continue;
      if (nn === txt) {
        if (!exatos.includes(s)) exatos.push(s);
      } else if (
        !PALAVRAS_GENERICAS.has(nn) &&
        (txt.includes(nn) || nn.includes(txt)) &&
        nn.length > melhorSubstringLen
      ) {
        melhorSubstringLen = nn.length;
        melhorSubstring = s;
      }
    }
  }
  if (exatos.length === 1) return exatos[0];
  if (exatos.length > 1) {
    // Nomes genéricos (ex.: "Estadio Monumental", "Estadio Centenario") que
    // existem de verdade em mais de um país. Desempata pelo time mandante:
    // se o mandante tiver um estádio-padrão conhecido que bate com um dos
    // candidatos, esse vence; senão mantém o primeiro (comportamento antigo).
    const desempate = desempatarPorMandante(exatos, mandante);
    if (desempate) return desempate;
    return exatos[0];
  }
  if (melhorSubstring) return melhorSubstring;

  const txtTokens = txt.split(/\s+/).filter(token => token.length >= 5 && !PALAVRAS_GENERICAS.has(token));
  for (const s of stadiums) {
    const names = [s.nome, ...(s.aliases || [])].map(normalize).join(" ");
    const hits = txtTokens.filter(token => names.includes(token)).length;
    if (hits >= 2) return s;
  }

  return null;
}

// Usada só quando findStadiumInfo encontra mais de um estádio com o MESMO
// nome exato em países diferentes (ex.: "Estadio Monumental" é tanto o do
// Colo-Colo no Chile quanto o do River Plate na Argentina). Olha o estádio-
// padrão conhecido do mandante (mesmos mapas usados por findDefaultHomeStadium)
// pra ver em qual país esse time realmente joga, e prefere o candidato desse
// país. Se o mandante não for reconhecido em nenhum mapa, ou bater em mais de
// um, retorna null (quem chamou mantém o comportamento antigo: primeiro da lista).
function desempatarPorMandante(candidatos, mandante) {
  if (!mandante) return null;
  const chave = normalize(mandante);
  const PAIS_MAPA_LISTA = [
    [ESTADIO_MANDANTE_PADRAO_CHILE, window.ESTADIOS_CHILE],
    [ESTADIO_MANDANTE_PADRAO_ARGENTINA, window.ESTADIOS_ARGENTINA],
    [ESTADIO_MANDANTE_PADRAO_PERU, window.ESTADIOS_PERU],
    [ESTADIO_MANDANTE_PADRAO_ECUADOR, window.ESTADIOS_ECUADOR],
    [ESTADIO_MANDANTE_PADRAO_COLOMBIA, window.ESTADIOS_COLOMBIA],
    [ESTADIO_MANDANTE_PADRAO_PARAGUAY, window.ESTADIOS_PARAGUAY],
  ];
  let achado = null;
  for (const [mapa, lista] of PAIS_MAPA_LISTA) {
    if (!mapa || !mapa[chave] || !lista) continue;
    // Não compara nomes (dois países podem usar o mesmo apelido curto, ex.:
    // "monumental" existe tanto pro River quanto pro Colo-Colo) - em vez
    // disso confere se o candidato É (mesma referência de objeto) um dos
    // estádios da lista nacional desse país.
    const candidato = candidatos.find(c => lista.includes(c));
    if (candidato) {
      if (achado && achado !== candidato) return null; // ambíguo, não arrisca
      achado = candidato;
    }
  }
  return achado;
}

// O scraper do Brasil às vezes só grava a cidade dentro do texto livre
// "extra" (ex.: "pais=Brasil; cidade=Rio de Janeiro"), em vez de um campo
// próprio. Extrai isso como último recurso, quando a base de estádios não
// tiver a cidade.
function extractCidadeFromExtra(extra) {
  const m = String(extra || "").match(/cidade\s*=\s*([^;]+)/i);
  return m ? m[1].trim() : "";
}

const ESTADOS_BR = {
  AC:"Acre", AL:"Alagoas", AP:"Amapá", AM:"Amazonas", BA:"Bahia", CE:"Ceará",
  DF:"Distrito Federal", ES:"Espírito Santo", GO:"Goiás", MA:"Maranhão",
  MT:"Mato Grosso", MS:"Mato Grosso do Sul", MG:"Minas Gerais", PA:"Pará",
  PB:"Paraíba", PR:"Paraná", PE:"Pernambuco", PI:"Piauí", RJ:"Rio de Janeiro",
  RN:"Rio Grande do Norte", RS:"Rio Grande do Sul", RO:"Rondônia", RR:"Roraima",
  SC:"Santa Catarina", SP:"São Paulo", SE:"Sergipe", TO:"Tocantins"
};

function estadoBrasil(valor) {
  return ESTADOS_BR[String(valor || "").trim().toUpperCase()] || valor || "";
}

function extractEstadoFromExtra(extra) {
  const m = String(extra || "").match(/(?:^|;)\s*(?:estado|uf)\s*=\s*([^;]+)/i);
  return estadoBrasil(m?.[1].trim());
}

function localRevisado(j, estado, nome) {
  if (!estado || !nome) return null;
  const cidade = j.cidade || extractCidadeFromExtra(j.extra);
  const candidatos = (window.LOCAIS_BRASIL || []).filter(s =>
    normalize(ESTADOS_BR[s.uf]) === normalize(estado) &&
    [s.alias, s.nome].some(n => normalize(n) === normalize(nome)) &&
    (!cidade || normalize(s.cidade) === normalize(cidade) ||
      (j.fonte === "FBF" && s.uf === "BA" && normalize(cidade) === "recife")));
  if (candidatos.length !== 1) return null;
  return {...candidatos[0], regiao: ESTADOS_BR[candidatos[0].uf]};
}

// Fallback: quando o scraper não informa o estádio (comum em jogos em casa
// de alguns times, ex.: San Marcos de Arica), usamos o estádio mandante conhecido.
const ESTADIO_MANDANTE_PADRAO_CHILE = {
  "colo colo": "monumental david arellano",
  "universidad de chile": "estadio nacional",
  "universidad catolica": "claro arena",
  "union espanola": "santa laura",
  "palestino": "la cisterna",
  "audax italiano": "bicentenario de la florida",
  "magallanes": "luis navarro avilés",
  "everton": "sausalito",
  "santiago wanderers": "elías figueroa brander",
  "union la calera": "nicolás chahuán",
  "deportes la serena": "la portada",
  "coquimbo unido": "francisco sánchez rumoroso",
  "o'higgins": "el teniente",
  "rangers de talca": "fiscal de talca",
  "nublense": "bicentenario nelson oyarzún",
  "huachipato": "estadio huachipato",
  "universidad de concepcion": "ester roa rebolledo",
  "deportes concepcion": "ester roa rebolledo",
  "universidad de concepcion": "ester roa rebolledo",
  "u de concepcion": "ester roa rebolledo",
  "recreativo puerto varas": "municipal de puerto varas",
  "union araucania": "pueblo nuevo",
  "rangers": "fiscal de talca",
  "santiago morning": "la cisterna",
  "union san felipe": "municipal de san felipe",
  "deportes santa cruz": "municipal santa ana",
  "san luis": "lucio fariña",
  "deportes melipilla": "municipal de melipilla",
  "deportes limache": "gustavo ocaranza",
  "atletico colina": "manuel rojas del rio",
  "deportes temuco": "germán becker",
  "provincial osorno": "rubén marcos peralta",
  "deportes puerto montt": "chinquihue",
  "cobresal": "el cobre",
  "deportes copiapo": "luis valenzuela hermosilla",
  "deportes antofagasta": "regional calvo y bascuñán",
  "cobreloa": "zorros del desierto",
  "deportes iquique": "tierra de campeones",
  "san marcos de arica": "carlos dittborn",
  "curico unido": "la granja",
  "deportes recoleta": "leonel sanchez",
  "club deportes santa cruz": "joaquín muñoz garcía",
  "trasandino": "regional de los andes",

  // Tercera División A 2026 (14 equipes)
  "aguara": "municipal de san joaquin",
  "cdsc aguara": "municipal de san joaquin",
  "atletico oriente": "municipal de lo barnechea",
  "chimbarongo": "municipal de chimbarongo",
  "chimbarongo fc": "municipal de chimbarongo",
  "comunal cabrero": "luis figueroa",
  "constitucion unido": "enrique donn",
  "deportes rancagua": "municipal patricio mekis",
  "dep. rancagua": "municipal patricio mekis",
  "futuro": "municipal de penalolen",
  "futuro fc": "municipal de penalolen",
  "imperial unido": "el alto",
  "lautaro de buin": "lautaro de buin",
  "lautaro": "lautaro de buin",
  "malleco unido": "municipal alberto larraguibel",
  "municipal puente alto": "municipal de puente alto",
  "mun. puente alto": "municipal de puente alto",
  "naval": "el morro",
  "naval de talcahuano": "el morro",
  "quintero unido": "raul vargas",
  "rodelindo roman": "san gregorio",

  // Tercera División B 2026 — Zona Norte (14 equipes)
  "jardin del eden": "bicentenario de la florida",
  "union glorias navales": "olimpico gomez carreno",
  "glorias navales": "olimpico gomez carreno",
  "union companias": "la portada",
  "cultural maipu": "santiago bueras",
  "provincial talagante": "lucas pacheco",
  "prov. talagante": "lucas pacheco",
  "deportes vallenar": "nelson rojas",
  "dep. vallenar": "nelson rojas",
  "audax italiano de paipote": "luis valenzuela",
  "deportes ovalle": "diaguita",
  "municipal mejillones": "rolando cortes",
  "mun. mejillones": "rolando cortes",
  "julio covarrubias": "los jardines",
  "municipal ovalle": "diaguita",
  "mun. ovalle": "diaguita",
  "tricolor municipal": "municipal de paine",
  "tricolor de paine": "municipal de paine",
  "curacavi fc": "olimpico cuyuncavi",
  "ceff copiapo": "luis valenzuela",

  // Tercera División B 2026 — Zona Sur (14 equipes)
  "deportivo pumanque": "municipal de pumanque",
  "pumanque": "municipal de pumanque",
  "buenos aires": "nelson valenzuela",
  "deportes laja historico": "facela",
  "laja historico": "facela",
  "fernandez vial": "ester roa rebolledo",
  "vicente perez rosales": "chinquihue",
  "inter concepcion": "municipal de florida",
  "iberia": "municipal de los angeles",
  "cdsc iberia": "municipal de los angeles",
  "municipal paillaco": "municipal de paillaco",
  "mun. paillaco": "municipal de paillaco",
  "republica independiente": "municipal de hualqui",
  "rep. ind. de hualqui": "municipal de hualqui",
  "gasparin fc": "lo blanco",
  "efc conchali": "municipal de conchali",
  "nacimiento": "municipal de nacimiento",
  "nacimiento cdsc": "municipal de nacimiento",
  "deportes hualpen": "las golondrinas",
  "dep. hualpen": "las golondrinas",
};

const ESTADIO_MANDANTE_PADRAO_ARGENTINA = {
  "river": "monumental",
  "river plate": "monumental",
  "boca": "la bombonera",
  "boca jrs": "la bombonera",
  "boca juniors": "la bombonera",
  "racing": "cilindro",
  "racing club": "cilindro",
  "independiente": "libertadores de america",
  "san lorenzo": "nuevo gasometro",
  "san lorenzo de a": "nuevo gasometro",
  "huracan": "tomas duco",
  "velez": "jose amalfitani",
  "estudiantes": "estadio uno",
  "gimnasia": "estadio bosque",
  "gimnasia la plata": "estadio bosque",
  "all boys": "islas malvinas",
  "dep morón": "francisco urbano",
  "dep moron": "francisco urbano",
  "los andes": "eduardo gallardon",
  "san miguel": "cesar luis menotti",
  "g y tiro s": "gigante del norte",
  "g y esgrima j": "23 de agosto",
  "san martín t": "la ciudadela",
  "san martin t": "la ciudadela",
  "atlanta": "leon kolbowski",
  "racing cba": "presidente peron",
  "agropecuario arg": "ofelia rosenzuaig",
  "at de rafaela": "alfredo terrera",
  "godoy cruz": "malvinas argentinas",
  "godoy cruz mza": "malvinas argentinas",
  "san telmo": "osvaldo baletto",
  "t suarez": "20 de octubre",
  "colon": "brigadier general estanislao lopez",
  "fc midland": "ciudad de libertad",
  "guemes se": "arturo miranda",
  "talleres": "mario kempes",
  "belgrano": "gigante de alberdi",
  "rosario central": "gigante de arroyito",
  "newell's": "coloso del parque",
  "newells": "coloso del parque",
  "union": "15 de abril",
  "atletico tucuman": "jose fierro",
  "central cordoba": "madre de ciudades",
  "banfield": "florencio sola",
  "lanus": "ciudad de lanus",
  "platense": "ciudad de vicente lopez",
  "tigre": "la candela",
  "argentinos": "estadio maradona",
  "argentinos juniors": "estadio maradona",
  "sarmiento": "eva peron",
  "defensa y justicia": "norberto tomaghello",
  "aldosivi": "jose maria minella",
  "deportivo riestra": "guillermo laza",
  "independiente rivadavia": "bautista gargantini",
  "ind rivadavia mza": "bautista gargantini",
  "gimnasia mza": "victor legrotaglie",
  "gimnasia (mza)": "victor legrotaglie",
  "estudiantes rio cuarto": "antonio candini",
  "instituto": "estadio instituto atletico central cordoba",
  "barracas central": "claudio tapia",
  "real pilar": "estadio municipal carlos barraza",
  "atl pilar": "estadio municipal carlos barraza",
  "atletico pilar": "estadio municipal carlos barraza",
  "camioneros": "estadio hugo moyano",
  "villa san carlos": "estadio genacio salice",
  "san martin b": "estadio francisco boga",
  "san martin burzaco": "estadio francisco boga",
  "estrella del sur": "estadio francisco boga",
  "arsenal fc": "estadio julio humberto grondona",
  "arsenal": "estadio julio humberto grondona",
  "arsenal de sarandi": "estadio julio humberto grondona",
  "def unidos": "estadio gigante de villa fox",
  "defensores unidos": "estadio gigante de villa fox",
  "dep laferrere": "estadio ciudad de laferrere garrafa sanchez",
  "deportivo laferrere": "estadio ciudad de laferrere garrafa sanchez",
  "dep armenio": "estadio armenia",
  "deportivo armenio": "estadio armenia",
  "arg de merlo": "estadio juan carlos brieva merlo norte",
  "argentino de merlo": "estadio juan carlos brieva merlo norte",
  "arg de quilmes": "estadio barraca quilmena",
  "argentino de quilmes": "estadio barraca quilmena",
  "brown adrogue": "estadio lorenzo arandilla",
  "brown adrogué": "estadio lorenzo arandilla",
  "ituzaingo": "estadio carlos alberto sacaan",
  "excursionistas": "estadio pampa y manones excursionistas",
  "buenos aires city": "estadio pampa y manones excursionistas",
  "comunicaciones": "estadio alfredo ramos",
  "liniers": "estadio juan antonio arias",
  "sp italiano": "estadio republica de italia sportivo italiano",
  "sportivo italiano": "estadio republica de italia sportivo italiano",
  "talleres re": "estadio pablo comelli",
  "talleres remedios": "estadio pablo comelli",
  "flandria": "estadio carlos v",
  "uai urquiza": "estadio monumental de villa lynch uai urquiza",
  "dep merlo": "estadio jose manuel moreno",
  "deportivo merlo": "estadio jose manuel moreno",
  "villa dalmine": "estadio coliseo de mitre y puccini villa dalmine",
  "sp dock sud": "estadio de los inmigrantes sportivo dock sud",
  "sportivo dock sud": "estadio de los inmigrantes sportivo dock sud",
  "dock sud": "estadio de los inmigrantes sportivo dock sud",
  "dep espanol": "estadio nueva espana dep espanol",
  "deportivo espanol": "estadio nueva espana dep espanol",
  "canuelas": "estadio jorge alfredo arin canuelas",
  "canuelas fc": "estadio jorge alfredo arin canuelas",
  "dep paraguayo": "estadio jose maria moranos",
  "deportivo paraguayo": "estadio jose maria moranos",
  "lugano": "estadio jose maria moranos",
  "atl lugano": "estadio jose maria moranos",
  "berazategui": "estadio norman lee",
  "def de cambaceres": "estadio 12 de octubre def de cambaceres",
  "defensores de cambaceres": "estadio 12 de octubre def de cambaceres",
  "el porvenir": "estadio francisco ghersinich el porvenir",
  "ctral cordoba r": "estadio gabino sosa",
  "central cordoba rosario": "estadio gabino sosa",
  "atlas": "estadio ricardo puga",
  "muniz": "estadio ricardo puga",
  "yupanqui": "estadio ciudad evita",
  "jj de urquiza": "estadio ramon roque martin",
  "argentino r": "estadio jose martin olaeta",
  "argentino de rosario": "estadio jose martin olaeta",
  "ctral ballester": "estadio predio cacique central ballester",
  "central ballester": "estadio predio cacique central ballester",
  "claypole": "estadio rodolfo vicente capocasa claypole",
  "gral lamadrid": "estadio enrique vi general lamadrid",
  "general lamadrid": "estadio enrique vi general lamadrid",
  "j unida": "estadio ciudad de san miguel juventud unida",
  "juventud unida": "estadio ciudad de san miguel juventud unida",
  "puerto nuevo": "estadio ruben carlos vallejos puerto nuevo",
  "v arenas": "estadio saturnino moure victoriano arenas",
  "victoriano arenas": "estadio saturnino moure victoriano arenas",
  "mercedes": "estadio municipal de mercedes liga mercedina",
  "sacachispas fc": "estadio beto larrosa sacachispas",
  "sacachispas": "estadio beto larrosa sacachispas",
  "lujan": "estadio municipal de lujan",
  "club lujan": "estadio municipal de lujan",
  "ln alem": "estadio general rodriguez l n alem",
  "l n alem": "estadio general rodriguez l n alem",
  "fenix": "estadio juan pasquale",
  "sp barracas": "estadio nuevo francisco urbano sp barracas",
  "sportivo barracas": "estadio nuevo francisco urbano sp barracas",
  // Adicionados na auditoria de estádios "por confirmar" (jul/2026).
  "almagro": "tres de febrero",
  "madryn": "abel sastre",
  "dep madryn": "abel sastre",
  "deportivo madryn": "abel sastre",
};

const ESTADIO_MANDANTE_PADRAO_PERU = {
  "alianza lima": "alejandro villanueva",
  "universitario": "estadio monumental u",
  "universitario de deportes": "estadio monumental u",
  "sporting cristal": "alberto gallardo",
  "carlos a mannucci": "mansiche",
  "carlos a. mannucci": "mansiche",
  "carlos mannucci": "mansiche",
  "mannucci": "mansiche",
  "cienciano": "inca garcilaso de la vega",
  "melgar": "monumental de la unsa",
  "fbc melgar": "monumental de la unsa",
  "grau": "campeones del 36",
  "atletico grau": "campeones del 36",
  "atlético grau": "campeones del 36",
  // Adicionados para cobrir mais times de Liga 1/Liga 2 que ainda ficavam
  // sem estádio/coordenada (abreviações como aparecem nas fontes).
  "boys": "miguel grau callao",
  "sport boys": "miguel grau callao",
  "cantolao": "miguel grau callao",
  "a cantolao": "miguel grau callao",
  // Adicionados numa segunda rodada de auditoria (jogos do Peru sem
  // estadio/coordenada porque a fonte nao traz o campo "estadio" e o
  // nome do mandante vinha abreviado/incompleto).
  "atletico andahuaylas": "los chankas",
  "s huancayo": "huancayo",
  "s. huancayo": "huancayo",
  "sport huancayo": "huancayo",
  "cristal": "alberto gallardo",
  "d moquegua": "25 de noviembre",
  "d. moquegua": "25 de noviembre",
  "deportivo moquegua": "25 de noviembre",
  "utc": "heroes de san ramon",
  "d lute": "cesar flores marigorda",
  "d. lute": "cesar flores marigorda",
  "deportivo lute": "cesar flores marigorda",
  "fc cajamarca": "heroes de san ramon",
  "ucv": "mansiche",
  "universidad cesar vallejo": "mansiche",
  "adt": "union tarma",
  "s cristal": "alberto gallardo",
  "s huancayo": "ipd huancayo",
  "sport huancayo": "ipd huancayo",
  "a atletico": "ipd sullana",
  "a. atletico": "ipd sullana",
  "alianza atletico": "ipd sullana",
  "alianza atlético": "ipd sullana",
  "ucayali fc": "max agurto sanchez",
  "alianza udh": "heraclio tapia",
  "coopsol": "huaral",
  "deportivo coopsol": "huaral",
  "valle sagrado": "calca valle sagrado",
  // Adicionados na auditoria de estádios "por confirmar" (jul/2026):
  // clubes de Liga 1/2/3 que ainda ficavam sem estádio/coordenada.
  "cusco fc": "inca garcilaso de la vega",
  "los chankas": "los chankas",
  "bentin tacna": "jorge basadre",
  "bentín tacna": "jorge basadre",
  "bentin tacna heroica": "jorge basadre",
  "carlos stein": "cesar flores marigorda",
  "pirata fc": "chongoyape",
  "s cristobal": "kimbiri",
  "s. cristobal": "kimbiri",
  "san cristobal": "kimbiri",
  "nuevo san cristobal": "kimbiri",
  "municipal pangoa": "mazamari",
  "santos fc": "municipal de nasca",
  "s domingo": "kuelap",
  "s. domingo": "kuelap",
  "santo domingo": "kuelap",
  "union santo domingo": "kuelap",
};

const SUFIXOS_REGIAO_CHILE = [
  "arica y parinacota", "tarapaca", "antofagasta", "atacama", "coquimbo",
  "valparaiso", "metropolitana", "o'higgins", "ohiggins", "maule", "nuble",
  "biobio", "la araucania", "araucania", "los rios", "los lagos", "aysen",
  "magallanes",
];

function stripSufixoRegiaoChile(nomeNormalizado) {
  for (const reg of SUFIXOS_REGIAO_CHILE) {
    if (nomeNormalizado.endsWith(" " + reg)) {
      return nomeNormalizado.slice(0, -(reg.length + 1)).trim();
    }
  }
  return nomeNormalizado;
}

// Categorias/divisões que o Chile as vezes anexa ao nome do time principal
// (ex.: "Universidad de Chile Juvenil Fem", "Ñublense Femenino"). O time
// base costuma jogar no mesmo estádio do time profissional, então vale a
// pena tentar de novo sem esse sufixo antes de desistir.
const SUFIXOS_CATEGORIA_CHILE = ["juvenil fem", "femenino"];

function stripSufixoCategoriaChile(nomeNormalizado) {
  for (const suf of SUFIXOS_CATEGORIA_CHILE) {
    if (nomeNormalizado.endsWith(" " + suf)) {
      return nomeNormalizado.slice(0, -(suf.length + 1)).trim();
    }
  }
  return nomeNormalizado;
}

// Estádio-mandante padrão da LigaPro Serie A (16 clubes 2026). Times de
// Ambato (Técnico Universitario) e Quito (Universidad Católica) marcados
// como incerteza — compartilham estádio com outro clube da mesma cidade
// e não há confirmação 100% de qual é a sede oficial de cada um.
const ESTADIO_MANDANTE_PADRAO_ECUADOR = {
  "liga de quito": "rodrigo paz delgado",
  "independiente del valle": "banco guayaquil",
  "barcelona sc": "banco pichincha",
  "emelec": "george capwell",
  "aucas": "gonzalo pozo ripalda",
  "guayaquil city fc": "christian benitez betancourt",
  "deportivo cuenca": "alejandro serrano aguilar",
  "orense": "9 de mayo",
  "macara": "bellavista",
  "mushuc runa": "coac mushuc runa",
  "libertad (ecuador)": "federativo reina del cisne",
  "delfin": "jocay",
  "manta f.c.": "jocay",
  "leones": "olimpico de ibarra",
  // incerteza — melhor palpite, sem confirmação
  "tecnico universitario": "bellavista",
  "universidad catolica (quito)": "gonzalo pozo ripalda",
};

// Torneo BetPlay (ascenso/reservas) — só os times que consegui confirmar
// com uma fonte real (não é a lista completa das 16 equipes: os que faltam
// ficaram de fora por falta de confirmação, em vez de arriscar um palpite
// errado).
const ESTADIO_MANDANTE_PADRAO_COLOMBIA = {
  "real cartagena": "jaime moron leon",
  "orsomarso sc": "raul miranda",
  "union magdalena": "sierra nevada",
  "inter palmira": "francisco rivera escobar",
  "deportes quindio": "centenario de armenia",
  "barranquilla fc": "romelio martinez",
  "patriotas": "la independencia",
  "envigado fc": "polideportivo sur",
  "itagui leones": "metropolitano ciudad de itagui",
  "bogota fc": "metropolitano de techo",
  "tigres fc": "metropolitano de techo",
  "boca juniors de cali": "pascual guerrero",
  "real cundinamarca": "municipal de mosquera",
  "real santander": "villa concha",
  "independiente santa fe": "el campin",
  "atletico nacional": "atanasio girardot",
  // Adicionados: Atlético FC manda no mesmo estádio do Deportivo Cali/América
  // (Pascual Guerrero); Independiente Yumbo mudou de sede para Palmira em
  // jul/2026 (rebatizado Independiente Valle del Cauca), usando o mesmo
  // estádio do Inter Palmira.
  "atletico fc": "pascual guerrero",
  "independiente yumbo": "francisco rivera escobar",
  "independiente valle del cauca": "francisco rivera escobar",
};

const ESTADIO_MANDANTE_PADRAO_PARAGUAY = {
  "paraguari atletico club": "estadio general bruguez",
  "12 de junio": "estadio facundo de leon fossatti",
  "encarnacion fc": "sede do encarnacion fc aproximado por cidade",
  "gral caballero cg": "estadio 26 de febrero",
  "general caballero cg": "estadio 26 de febrero",
  "12 de octubre sd": "estadio rafael gimenez",
  "atlantida": "estadio flaviano diaz",
  "sport colonial": "estadio celestino mongelos",
  "valois rivarola": "estadio gregorio sarubbi ortiz",
  "sportivo valois rivarola": "estadio gregorio sarubbi ortiz",
  "gral caballero sf": "estadio bernardino caballero",
  "general caballero sf": "estadio bernardino caballero",
  "gral caballero san felipe": "estadio bernardino caballero",
  "dep pinoza": "estadio pinoza",
  "deportivo pinoza": "estadio pinoza",
  "club deportivo pinoza": "estadio pinoza",
  "3 de febrero ch": "estadio 3 de febrero ricardo brugada",
  "3 de febrero chacarita": "estadio 3 de febrero ricardo brugada",
  "silvio pettirossi": "estadio bernabe pedrozo",
  "general diaz": "estadio general adrian jara",
  "gral diaz": "estadio general adrian jara",
  "sportivo luqueno": "estadio feliciano caceres",
  "luqueno": "estadio feliciano caceres",
  "olimpia": "estadio manuel ferreira el bosque",
  "club olimpia": "estadio manuel ferreira el bosque",
  "tacuary": "estadio roberto bettega",
  "tacuary fc": "estadio roberto bettega",
  "libertad": "estadio nicolas leoz",
  "club libertad": "estadio nicolas leoz",
  "sol de america": "estadio luis alfonso giagni",
  "12 de octubre": "estadio juan canuto pettengill",
  "12 de octubre itaugua": "estadio juan canuto pettengill",
  "guarani": "estadio rogelio livieres",
  "club guarani": "estadio rogelio livieres",
  "29 de setiembre": "sede do 29 de setiembre aproximado por cidade",
  "pilcomayo": "estadio agustin baez pilcomayo",
  "independiente fbc": "estadio ricardo gregor",
  "independiente": "estadio ricardo gregor",
  "humaita": "estadio pioneros de corumba cue",
  "dep humaita": "estadio pioneros de corumba cue",
  "deportivo humaita": "estadio pioneros de corumba cue",
  "cerro cora": "estadio andres rodriguez",
  "cerro cora cg": "estadio andres rodriguez",
  "dep recoleta": "estadio roque f batelhana",
  "deportivo recoleta": "estadio roque f batelhana",
  "martin ledesma": "estadio enrique soler",
  "caaguazu": "estadio federico llamosas",
  "dep caaguazu": "estadio federico llamosas",
  "deportivo caaguazu": "estadio federico llamosas",
  "atl tembetary": "estadio ypane",
  "atletico tembetary": "estadio ypane",
  "dep santani": "estadio juan jose vazquez",
  "deportivo santani": "estadio juan jose vazquez",
  "sportivo carapegua": "estadio municipal de carapegua",
  "3 de febrero cde": "estadio antonio oddone sarubbi",
  "3 de febrero ciudad del este": "estadio antonio oddone sarubbi",
  "liga ovetense": "estadio ovetenses unidos",
  "sportivo trinidense": "estadio hugo stroessner encarnacion",
  "rubio nu": "sede do rubio nu aproximado por cidade",
  "fernando de la mora": "sede do fernando de la mora aproximado por cidade",
  "sport colombia": "sede do sport colombia aproximado por cidade",
  "24 de setiembre": "sede do 24 de setiembre aproximado por cidade",
  "cristobal colon jas": "sede do cristobal colon jas aproximado por cidade",
  "cristobal colon de nemby": "sede do cristobal colon de nemby aproximado por cidade",
  "atletico colegiales": "sede do atletico colegiales aproximado por cidade",
  "capitan figari": "sede do capitan figari aproximado por cidade",
  "sportivo iteno": "sede do sportivo iteno aproximado por cidade",
  "sportivo limpeno": "sede do sportivo limpeno aproximado por cidade",
  "presidente hayes": "sede do presidente hayes aproximado por cidade",
  "benjamin aceval": "sede do benjamin aceval aproximado por cidade",
  "atyra": "sede do atyra aproximado por cidade",
  "oriental": "sede do oriental aproximado por cidade",
  "1 de marzo": "sede do 1 de marzo aproximado por cidade",
  "3 de noviembre": "sede do 3 de noviembre aproximado por cidade",
};

function findDefaultHomeStadium(mandante, pais) {
  const mapa = pais === "Argentina" ? ESTADIO_MANDANTE_PADRAO_ARGENTINA
    : pais === "Peru" ? ESTADIO_MANDANTE_PADRAO_PERU
    : pais === "Ecuador" ? ESTADIO_MANDANTE_PADRAO_ECUADOR
    : pais === "Colombia" ? ESTADIO_MANDANTE_PADRAO_COLOMBIA
    : pais === "Paraguay" ? ESTADIO_MANDANTE_PADRAO_PARAGUAY
    : ESTADIO_MANDANTE_PADRAO_CHILE;
  const key = normalize(mandante);
  if (mapa[key]) return findStadiumInfo(mapa[key], pais);

  // Nomes argentinos às vezes vêm com pontuação/parênteses irregulares
  // (ex.: "San Lorenzo de A.", "Gimnasia (Mza.)"); tenta de novo sem elas.
  const keySemPontuacao = key.replace(/[().,]/g, "").replace(/\s+/g, " ").trim();
  if (mapa[keySemPontuacao]) return findStadiumInfo(mapa[keySemPontuacao], pais);

  if (pais === "Chile") {
    // anfaterceradivision.cl (Tercera A/B) grava o nome do time seguido da
    // região (ex.: "Quintero Unido Valparaíso", "Comunal Cabrero Biobío").
    const keySemRegiao = stripSufixoRegiaoChile(key);
    if (keySemRegiao !== key && mapa[keySemRegiao]) return findStadiumInfo(mapa[keySemRegiao], pais);

    // campeonatochileno.cl grava categorias femininas/juvenis anexadas ao
    // nome do time principal (ex.: "Universidad de Chile Juvenil Fem").
    // Usa keySemPontuacao como base (não key) porque nomes como "U. de
    // Concepción" têm ponto, que impediria o match mesmo após tirar o
    // sufixo de categoria.
    const keySemCategoria = stripSufixoCategoriaChile(key);
    if (keySemCategoria !== key && mapa[keySemCategoria]) return findStadiumInfo(mapa[keySemCategoria], pais);
    const keySemPontuacaoECategoria = stripSufixoCategoriaChile(keySemPontuacao);
    if (keySemPontuacaoECategoria !== keySemPontuacao && mapa[keySemPontuacaoECategoria]) {
      return findStadiumInfo(mapa[keySemPontuacaoECategoria], pais);
    }
  }

  if (pais === "Paraguay") {
    // A fonte da APF costuma gravar o nome oficial completo do clube,
    // com prefixos que não aparecem nas listas/artigos usados pra montar
    // o mapa acima (ex.: "Club Fernando de la Mora", "Club Deportivo
    // Santani", "Club Sportivo Carapeguá"). Tenta de novo removendo esses
    // prefixos comuns.
    const keySemPrefixo = key.replace(/^(club|c\s*\.?\s*d\s*\.?|c\s*\.?\s*s\s*\.?)\s+/, "").trim();
    if (keySemPrefixo !== key && mapa[keySemPrefixo]) return findStadiumInfo(mapa[keySemPrefixo], pais);
  }

  return null;
}

function derivePais(j) {
  if (j.pais) return j.pais;
  const extra = String(j.extra || "");
  if (/pais\s*=\s*brasil/i.test(extra)) return "Brasil";
  if (/pais\s*=\s*argentina/i.test(extra)) return "Argentina";
  if (/^brasil\s*-/i.test(j.competicao || "")) return "Brasil";
  if (/^argentina\s*-/i.test(j.competicao || "")) return "Argentina";
  return "Chile";
}

// Federações estaduais/regionais conhecidas (Brasil). Quando aparecem no
// nome da competição, o jogo é classificado como "Regional" mesmo estando
// dentro do prefixo "Brasil - ...".
const REGEX_FEDERACAO_REGIONAL = /\b(FMF|FES|FFERJ|FPF(?:-PA|-PE)?|FCF|FBF|FGF|FFMS)\b/i;

// Fontes cujo nome de competição não carrega sigla de federação nenhuma (ex.:
// "Terceirona 2026" do Paraná), então o regex de texto acima nunca bateria -
// precisa checar a fonte diretamente. Adicione aqui qualquer scraper estadual
// novo cujo campo "competicao" não siga o padrão "Brasil - SIGLA - ...".
const FONTES_REGIONAIS_SEM_SIGLA_NO_TEXTO = new Set(["federacaopr.com.br"]);

function deriveEscopo(j) {
  if (j.escopo) return j.escopo;
  if (j.fonte === "FPF via ge") return "Regional";
  const comp = String(j.competicao || "");
  if (/^PDF 2027 /.test(j.fonte) && /^Brasil - Campeonato /.test(comp)) return "Regional";
  if (/^conmebol\b/i.test(comp)) return "Internacional";
  if (REGEX_FEDERACAO_REGIONAL.test(comp)) return "Regional";
  if (FONTES_REGIONAIS_SEM_SIGLA_NO_TEXTO.has(j.fonte)) return "Regional";
  return "Nacional";
}

// Categoria: qualquer competição com indicação de idade (sub-11 a sub-23,
// "juvenil", "infantil"...) conta como "Sub23", mesmo que também seja
// feminina (prioridade sobre o gênero, já que a faixa etária é o recorte
// mais específico). Depois disso, competições com "feminino/femenino" no
// nome caem em "Femenino"; o resto é "Masculino".
const REGEX_CATEGORIA_SUB = /sub[\s-]?(\d{1,2})\b/i;
const REGEX_CATEGORIA_JUVENIL = /juvenil|infantil|\bmenores?\b/i;
const REGEX_CATEGORIA_FEMININO = /femin|femen/i;

function deriveCategoria(j) {
  if (j.categoria) return j.categoria;
  const comp = String(j.competicao || "");
  const mSub = comp.match(REGEX_CATEGORIA_SUB);
  if (mSub && Number(mSub[1]) <= 23) return "Sub23";
  if (REGEX_CATEGORIA_JUVENIL.test(comp)) return "Sub23";
  if (REGEX_CATEGORIA_FEMININO.test(comp)) return "Femenino";
  return "Masculino";
}

// Alguns mapas de estádio-mandante (FFERJ, FPF, FES...) têm chaves escritas
// sem pontuação (ex.: "sao goncalo e c"), mas normalize() preserva pontos e
// apóstrofos do nome original (ex.: "São Gonçalo E.C" -> "sao goncalo e.c").
// Essa função tenta a chave normalizada tal qual e, se não achar, tenta de
// novo removendo pontuação, para não perder matches por essa diferença.
function buscaMandantePadrao(mapa, mandante) {
  if (!mapa) return null;
  const chave = normalize(mandante);
  if (mapa[chave]) return mapa[chave];
  const chaveSemPontuacao = chave.replace(/[.,'’´`-]/g, " ").replace(/\s+/g, " ").trim();
  if (chaveSemPontuacao !== chave && mapa[chaveSemPontuacao]) return mapa[chaveSemPontuacao];
  return null;
}

// --- Normalização de nomes de time entre fontes diferentes -----------------
// Fontes diferentes gravam o mesmo clube de jeitos diferentes:
//   - federações estaduais (FMF, FPF, FGF, FCF, FPF-PE, FBF, FES, FFERJ,
//     FFMS) costumam gravar só o nome "pelado" do clube - às vezes com
//     sufixo "SAF"/"S.A.F" (razão social pós-2021), às vezes tudo em CAIXA
//     ALTA - já que dentro do estadual não há ambiguidade (só existe um
//     time com aquele nome disputando aquele campeonato);
//   - a CBF grava com sufixo "(UF)" pra desambiguar entre estados (ex.:
//     "Atlético (MG)" x "Atlético (GO)", "Botafogo (RJ)" x "Botafogo (SP)"
//     x "Botafogo (PB)");
//   - clubes que disputam competições continentais (CONMEBOL) às vezes
//     aparecem sem UF nenhuma.
// Sem normalizar, o mesmo clube vira várias entradas diferentes no filtro
// de Time - ex.: Cruzeiro aparecia como "Cruzeiro (MG)" (CBF), "CRUZEIRO -
// SAF" (FMF) e "Cruzeiro" (CONMEBOL).
//
// IMPORTANTE: a UF só é inferida a partir da federação estadual de origem
// do jogo (fonte) ou de uma lista curada de clubes CONMEBOL sem ambiguidade
// - nunca "adivinhada" só pelo nome. Isso evita juntar clubes DIFERENTES
// que coincidem no nome (ex.: não dá pra juntar "Atlético (MG)" com
// "Atlético (GO)" só porque os dois se chamam "Atlético"; ou juntar um
// pequeno clube paulista também chamado "Juventude" com o Juventude (RS)
// da Série B só porque bateu o nome).
const UF_DA_FEDERACAO_ESTADUAL = {
  FMF: "MG", FGF: "GO", FPF: "SP", "FPF API": "SP", FCF: "CE",
  "FPF-PE": "PE", FBF: "BA", FES: "ES", FFERJ: "RJ", FFMS: "MS",
};

// Clubes brasileiros que disputam competições continentais (CONMEBOL) sem
// UF no nome de origem, mas cuja identidade não é ambígua (nenhum outro
// clube de ponta disputa essas competições com o mesmo nome). Lista curada
// manualmente, só com clubes já observados nos dados nessa situação -
// evita generalizar demais pra nomes que a gente nunca viu vindo assim.
const UF_CLUBE_CONMEBOL_BR = {
  flamengo: "RJ", fluminense: "RJ", gremio: "RS", corinthians: "SP",
  palmeiras: "SP", santos: "SP", "sao paulo": "SP",
  "red bull bragantino": "SP", mirassol: "SP", cruzeiro: "MG",
};

function stripSufixoSAF(nomeOriginal) {
  return nomeOriginal
    .replace(/\s*-\s*s\.?\s*a\.?\s*f\.?\s*$/i, "")
    .replace(/\s+s\.?\s*a\.?\s*f\.?\s*$/i, "")
    .trim();
}

// Deriva a "chave" de agrupamento (clube + UF, quando dá pra saber a UF)
// pra decidir depois qual variante de nome vira o rótulo canônico exibido.
function chaveTimeParaAgrupamento(nomeOriginal, fonte) {
  const semSAF = stripSufixoSAF(nomeOriginal);
  const semSAFNorm = normalize(semSAF);
  const matchUF = semSAFNorm.match(/^(.*)\s+\(([a-z]{2})\)$/);
  const nomeBase = matchUF ? matchUF[1].trim() : semSAFNorm;
  const ufExplicita = matchUF ? matchUF[2].toUpperCase() : null;
  const ufInferida = ufExplicita
    || UF_DA_FEDERACAO_ESTADUAL[fonte]
    || UF_CLUBE_CONMEBOL_BR[nomeBase]
    || null;
  return {
    chave: ufInferida ? `${nomeBase} (${ufInferida.toLowerCase()})` : nomeBase,
    semSAF,
    ufInferida,
    tinhaUFExplicita: Boolean(ufExplicita),
  };
}

// Olha TODOS os jogos de uma vez (não dá pra decidir por jogo isolado: é
// preciso ver as variantes de todas as fontes pra escolher a melhor
// grafia) e monta um mapa "nome bruto exato -> nome canônico".
function construirMapaCanonicoDeTimes(rawGames) {
  const candidatosPorChave = new Map(); // chave -> Map(candidato -> contagem)
  for (const j of rawGames) {
    for (const nomeOriginal of [j.mandante, j.visitante]) {
      if (!nomeOriginal) continue;
      const { chave, semSAF, ufInferida, tinhaUFExplicita } = chaveTimeParaAgrupamento(nomeOriginal, j.fonte);
      // Rótulo candidato: sempre sem sufixo SAF; se a UF foi inferida (não
      // vinha explícita no nome original) e o nome não tem UF nenhuma,
      // sugere já com "(UF)" pra ficar no padrão CBF.
      const candidato = (ufInferida && !tinhaUFExplicita) ? `${semSAF} (${ufInferida})` : semSAF;
      if (!candidatosPorChave.has(chave)) candidatosPorChave.set(chave, new Map());
      const contagens = candidatosPorChave.get(chave);
      contagens.set(candidato, (contagens.get(candidato) || 0) + 1);
    }
  }

  // Escolhe o rótulo canônico de cada chave: prefere grafia com acento e
  // capitalização normal (não TUDO MAIÚSCULO) sobre variantes sem acento
  // ou em caixa alta; em empate, a mais frequente nos dados.
  const canonicoPorChave = new Map();
  for (const [chave, contagens] of candidatosPorChave) {
    let melhor = null;
    let melhorScore = -Infinity;
    for (const [candidato, contagem] of contagens) {
      // temAcento checa só a presença de diacríticos (á, ç, ã...) - usar
      // normalize() aqui seria errado, porque normalize() também baixa a
      // caixa, e isso faria QUALQUER nome em CAIXA ALTA (mesmo sem nenhum
      // acento, ex.: "CRUZEIRO") pontuar como "com acento" por engano.
      const semDiacriticos = candidato.normalize("NFD").replace(/\p{Diacritic}/gu, "");
      const temAcento = semDiacriticos !== candidato ? 1 : 0;
      const naoTudoMaiusculo = candidato !== candidato.toUpperCase() ? 1 : 0;
      const score = naoTudoMaiusculo * 100 + temAcento * 10 + contagem;
      if (score > melhorScore) {
        melhorScore = score;
        melhor = candidato;
      }
    }
    canonicoPorChave.set(chave, melhor);
  }

  const mapa = new Map();
  for (const j of rawGames) {
    for (const nomeOriginal of [j.mandante, j.visitante]) {
      if (!nomeOriginal || mapa.has(nomeOriginal)) continue;
      const { chave } = chaveTimeParaAgrupamento(nomeOriginal, j.fonte);
      mapa.set(nomeOriginal, canonicoPorChave.get(chave) || nomeOriginal);
    }
  }
  return mapa;
}

// Chave composta para não confundir estádios homônimos. Coordenadas de estádios via Mapcarta/OSM.
const locaisRevisados = new Map([
  ["Brasil - Copa do Brasil|Modelão|Castanhal", ["Modelão","Castanhal","Pará",-1.2862,-47.92707,false]], // https://mapcarta.com/pt/W244471728
  ["Brasil - Copa do Brasil|Hercílio Luz *|Itajaí", ["Hercílio Luz","Itajaí","Santa Catarina",-26.9083,-48.65991,false]], // https://mapcarta.com/pt/38658690
  ["Brasil - Copa do Brasil||Mirandão Araguaina", ["Mirandão","Araguaína","Tocantins",-7.22564,-48.25455,false]], // https://mapcarta.com/pt/W133500160
  ["Brasil - Copa do Brasil|Carlos Colnaghi|* Capivari", ["Carlos Colnaghi","Capivari","São Paulo",-22.99391,-47.51438,false]], // https://mapcarta.com/pt/W614764694
  ["Brasil - Copa do Brasil|Luiz Benedito|* Ouvidor", ["Luiz Benedito","Ouvidor","Goiás",-18.2277,-47.8355,true]], // Município
  ["Brasil - Copa do Brasil|Juca Sampaio * Palmeira|dos Indios", ["Juca Sampaio","Palmeira dos Índios","Alagoas",-9.41325,-36.63541,false]], // https://mapcarta.com/pt/W485689402
  ["Brasil - Copa do Brasil|Mauro Sampaio Juazeiro|do Norte", ["Mauro Sampaio","Juazeiro do Norte","Ceará",-7.22416,-39.31792,false]], // https://mapcarta.com/pt/W235239174
  ["Brasil - Copa do Brasil|Waldomiro Borges|* Jequié", ["Waldomiro Borges","Jequié","Bahia",-13.87627,-40.08383,false]], // https://mapcarta.com/pt/W265345095
  ["Brasil - Copa do Brasil||Virotão Navirai", ["Virotão","Naviraí","Mato Grosso do Sul",-23.05702,-54.19013,false]], // https://mapcarta.com/pt/W110352021
  ["Brasil - Copa do Brasil|Vila Capanema|Curitiba", ["Vila Capanema","Curitiba","Paraná",-25.43946,-49.25585,false]], // https://mapcarta.com/pt/W634198717
  ["Brasil - Copa do Brasil|Cassolão * Rolim|de Moura", ["Cassolão","Rolim de Moura","Rondônia",-11.7271,-61.7714,true]], // Município
  ["Brasil - Copa do Brasil|Parque do Bacurau|* Cametá", ["Parque do Bacurau","Cametá","Pará",-2.24432,-49.49973,false]], // https://mapcarta.com/pt/W312700384
  ["Brasil - Copa do Brasil|Augustinho Lima|* Sobradinho", ["Augustinho Lima","Sobradinho","Distrito Federal",-15.65269,-47.78526,false]], // https://mapcarta.com/pt/W242250854
  ["Brasil - Copa do Brasil|Arena DB Patos|de Minas", ["Arena DB","Patos de Minas","Minas Gerais",-18.5967,-46.52152,false]], // https://mapcarta.com/W225759025
  ["Brasil - Copa do Brasil|Biancão|Ji-Paraná", ["Biancão","Ji-Paraná","Rondônia",-10.8777,-61.9322,true]], // Município
  ["Brasil - FMF - COPA ITATIAIA - 2026|Estadio Mun. Ailton de Oliveira|Ribeirao das Neves", ["Estádio Municipal Aílton de Oliveira","Ribeirão das Neves","Minas Gerais",-19.7643,-44.08834,false]], // https://mapcarta.com/pt/W28662539
  ["Venezuela - Liga FUTVE (Primera División)|Estadio Misael Delgado|Valencia", ["Estadio Misael Delgado","Valencia","Carabobo",10.2235,-68.01117,false]], // https://mapcarta.com/es/W419599932
]);
const clubesComodoro = new Set([
  "Argentinos Diadema Reserve",
  "Comisión de Actividades Infantiles Reserve",
  "Deportivo Portugués Reserve",
  "Petroquimica Reserve",
  "Saavedra Reserve",
  "Florentino Ameghino Reserve",
  "Prospero Palazzo Reserve",
  "Huracán de Comodoro Rivadavia Reserve",
  "Jorge Newbery de Comodoro Rivadavia Reserva",
  "USMA Reserve",
  "Laprida Reserve"
]);
const pasco = ["Estadio Monumental Atahualpa","Tinyahuarco","Pasco",-10.79072,-76.28982];
const sedesPeru = new Map([
  ["ade69eef8988b25f", ["Estadio Universidad San Martín de Porres","Santa Anita","Lima",-12.04445,-76.96751,true]],
  ["145cae21c8950424", pasco],
  ["b78e1a2e4f23b978", pasco],
  ["a0cff302a22c8062", ["Estadio Víctor Montoya Segura","Jaén","Cajamarca",-5.70107,-78.80743]]
]);

function completarLocal(j, bruto) {
  if (j.temMapa) return j;
  let local = locaisRevisados.get([j.competicao,j.estadio,j.cidade].join("|"));
  let referencia = false;
  if (!j.estadio && !j.cidade) {
    if (j.fonte === "FUTBOLPERUANO") local = sedesPeru.get(j.id);
    const time = bruto.mandante;
    // GeoNames. A cidade do clube é apenas uma referência até a divulgação da sede.
    if (j.competicao === "Argentina - Liga de Fútbol de Comodoro Rivadavia - Reserve") {
      if (clubesComodoro.has(time)) local = ["","Comodoro Rivadavia","Chubut",-45.86256,-67.494,true];
      if (time === "Sarmiento Comodoro Rivadavia Reserve") local = ["","Sarmiento","Chubut",-45.58687,-69.06894,true];
      if (time === "Rada Tilly Reserve") local = ["","Rada Tilly","Chubut",-45.92462,-67.55424,true];
      referencia = !!local;
    }
    if (j.competicao === "Conmebol - Sudamericana") {
      if (time === "Deportes Limache") local = ["","Limache","Valparaíso",-33.01327,-71.26084,true];
      if (time === "Deportes La Serena") local = ["","La Serena","Coquimbo",-29.90591,-71.25014,true];
      referencia = !!local;
    }
  }
  if (!local) return j;
  const [estadio,cidade,regiao,lat,lng,pontoMunicipal=false] = local;
  return {...j, estadio,cidade,regiao,lat,lng,pontoMunicipal,referencia,temMapa:true,
    extra: (j.extra || "").replace(/cidade=[^;]*/i, "cidade=" + cidade)};
}



function enrichGames(rawGames) {
  const mapaNomesTimes = construirMapaCanonicoDeTimes(rawGames.filter(j => !j.agendaAmericas));
  return rawGames.map((j, index) => {
    const paisSede = derivePais(j);
    if (j.estadual2027) return {...j, paisSede, _idx:index, escopo:"Regional",
      categoria:"Masculino", pontoMunicipal:true, temMapa:Boolean(j.lat && j.lng)};
    if (["PDF 2027 SP", "FPF via ge"].includes(j.fonte) && j.competicao.startsWith("Brasil - Campeonato Paulista")) {
      const ponto = window.CIDADES_SP?.[normalize(j.cidade).replace(/'/g, ' ')];
      if (ponto) return {...j, ...ponto, paisSede, _idx:index, escopo:"Regional",
        categoria:"Masculino", regiao:"São Paulo", pontoMunicipal:true, referencia:true, temMapa:true};
    }
    const pais = j.competicao === "Copa do Mundo Feminina FIFA 2027" ? "FIFA" : paisSede;
    const escopo = deriveEscopo(j);
    const categoria = deriveCategoria(j);
    const estadioBruto = /^(estadio\s*)?por confirmar$|^a confirmar$/i.test(normalize(j.estadio || ""))
      ? ""
      : (j.estadio || "");
    // FIX: jogos da FMF (fonte === "FMF") são de estádios pequenos/locais de
    // Minas Gerais que não estão na base nacional (ESTADIOS_BRASIL só cobre
    // clubes de Série A/B/C/D + Copa do Brasil). Buscar nessa base para um
    // nome genérico tipo "Estádio Municipal Bezerrão" pode colidir por
    // engano com um estádio de OUTRO estado com nome parecido (ex.: bateu
    // com o "Bezerrão" de Gama/DF, ou "Arena Santa Cruz" bateu com o
    // "Estádio Santa Cruz" de Ribeirão Preto/SP). Para fonte FMF, pula essa
    // busca nacional e vai direto para o fallback por cidade de MG.
    const ehFMF = j.fonte === "FMF";
    // FCF (Ceará) e FPF-PE (Pernambuco) têm base de estádios própria,
    // curada pros clubes dessas competições específicas - tenta ela
    // primeiro (evita colisão com nomes genéricos de outros estados,
    // mesmo motivo do ehFMF acima) e só cai pra busca nacional
    // (ESTADIOS_BRASIL) se não achar nada ali.
    const ehFCF = j.fonte === "FCF";
    const ehFPFPE = j.fonte === "FPF-PE";
    // FGF (Goiás): a API oficial traz o nome do estádio/CT, mas muitos são
    // CTs de clubes de base sem cidade no próprio nome (ex.: "CT Vila do
    // Tigre") - a busca nacional não teria como resolver a cidade sozinha,
    // por isso tenta a base curada ESTADIOS_GOIAS primeiro.
    const ehFGF = j.fonte === "FGF";
    const estadoExtra = extractEstadoFromExtra(j.extra);
    const estado = pais === "Brasil" ? estadoBrasil(j.uf || estadoExtra || j.regiao) : estadoExtra;
    const revisado = !j.agendaAmericas && pais === "Brasil" && localRevisado(j, estado, estadioBruto);
    const generico = /^(arena|campo|parque|estadio|municipal|estadio municipal)$/.test(normalize(estadioBruto));
    let stadium = j.agendaAmericas ? null : revisado || (pais === "México" || ehFMF || (pais === "Brasil" && generico) ? null
      : ehFCF ? (matchStadiumInList(estadioBruto, window.ESTADIOS_CEARA || []) || findStadiumInfo(estadioBruto, pais, j.mandante))
      : ehFPFPE ? (matchStadiumInList(estadioBruto, window.ESTADIOS_PERNAMBUCO || []) || findStadiumInfo(estadioBruto, pais, j.mandante))
      : ehFGF ? (matchStadiumInList(estadioBruto, window.ESTADIOS_GOIAS || []) || findStadiumInfo(estadioBruto, pais, j.mandante))
      : findStadiumInfo(estadioBruto, pais, j.mandante));
    let estadioFallback = false;
    if (!stadium && !estadioBruto && pais !== "Brasil") {
      stadium = findDefaultHomeStadium(j.mandante, pais);
      estadioFallback = Boolean(stadium);
    }
    // Fallback por mandante quando o jogo da FCF/FPF-PE não veio com nome
    // de estádio (exceção rara - a maioria já traz o texto do estádio,
    // então o match acima é o caminho principal).
    if (!stadium && !estadioBruto && ehFCF && window.ESTADIO_MANDANTE_PADRAO_FCF) {
      const chaveEstadio = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FCF, j.mandante);
      if (chaveEstadio) {
        stadium = matchStadiumInList(chaveEstadio, window.ESTADIOS_CEARA || []);
        estadioFallback = Boolean(stadium);
      }
    }
    if (!stadium && !estadioBruto && ehFPFPE && window.ESTADIO_MANDANTE_PADRAO_FPFPE) {
      const chaveEstadio = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FPFPE, j.mandante);
      if (chaveEstadio) {
        stadium = matchStadiumInList(chaveEstadio, window.ESTADIOS_PERNAMBUCO || []);
        estadioFallback = Boolean(stadium);
      }
    }
    // Jogos da FFERJ (Rio de Janeiro) frequentemente nao trazem o nome do
    // estadio no card (comum em categorias de base/amadoras). Quando isso
    // acontece, usamos o estadio (ou sede, como aproximacao) do time
    // mandante, obtido via scrap_fferj_estadios.py a partir do cadastro de
    // clubes da propria FERJ - mais preciso que o fallback generico por
    // cidade (que so tem o centro do Rio de Janeiro).
    if (!stadium && !estadioBruto && j.fonte === "FFERJ" && window.ESTADIO_MANDANTE_PADRAO_FFERJ) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FFERJ, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos da FES (Espírito Santo) vindos do widget de próximos jogos não
    // trazem o nome do estádio. Usa o estádio-mandante conhecido do clube.
    if (!stadium && !estadioBruto && j.fonte === "FES" && window.ESTADIO_MANDANTE_PADRAO_FES) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FES, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos da FBF (Bahia) vindos do widget "PRÓXIMOS JOGOS" da home não
    // trazem o nome do estádio (só a página de cada competição traz).
    // Usa a cidade onde o time mandante costuma jogar como aproximação.
    if (!stadium && !estadioBruto && j.fonte === "FBF" && window.ESTADIO_MANDANTE_PADRAO_FBF) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FBF, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos da FPF (Copa Paulista, código 233/238) sem estádio/cidade
    // retornados pela API ou pelo widget do site. Usa o estádio-mandante
    // conhecido de cada clube. Cobre tanto a fonte "FPF API" quanto "FPF".
    if (!stadium && !estadioBruto && (j.fonte === "FPF API" || j.fonte === "FPF") && window.ESTADIO_MANDANTE_PADRAO_FPF) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FPF, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos da APF (Paraguay) sem estádio publicado ainda (status=PreMatch).
    if (!stadium && !estadioBruto && j.fonte === "APF" && window.ESTADIO_MANDANTE_PADRAO_APF) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_APF, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos do Sul-Mato-Grossense Série B (fonte="FFMS") vêm do SofaScore, que
    // não publica nome de estádio nem cidade - usa a cidade-sede conhecida
    // de cada clube como aproximação.
    if (!stadium && !estadioBruto && j.fonte === "FFMS" && window.ESTADIO_MANDANTE_PADRAO_FFMS) {
      const encontrado = buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_FFMS, j.mandante);
      if (encontrado) {
        stadium = encontrado;
        estadioFallback = true;
      }
    }
    // Jogos do Brasileirão (fonte="CBF") ainda sem estádio confirmado -
    // principalmente os provisórios da Tabela Básica (só têm um range de
    // datas possíveis, nunca o estádio). Usa o estádio-sede conhecido do
    // clube mandante.
    if (!stadium && !estadioBruto && j.fonte === "CBF" && window.ESTADIO_MANDANTE_PADRAO_CBF) {
      const sedes = {
        "fortaleza (ce)": "Arena Castelão", "juventude (rs)": "Alfredo Jaconi",
        "novorizontino (sp)": "Jorge Ismael de Biasi", "vila nova (go)": "Onésio Brasileiro Alvarenga"
      };
      const chaveEstadio = sedes[normalize(j.mandante)] ||
        buscaMandantePadrao(window.ESTADIO_MANDANTE_PADRAO_CBF, j.mandante);
      if (chaveEstadio) {
        stadium = matchStadiumInList(chaveEstadio, window.ESTADIOS_BRASIL || []);
        estadioFallback = Boolean(stadium);
      }
    }
    // Jogos da FFERJ sempre vem com cidade="Rio de Janeiro" no scraper (valor
    // generico/padrao, nao a cidade real do jogo). Quando achamos um estadio
    // ou clube com cidade especifica (Barra Mansa, Saquarema, Petropolis...),
    // essa e mais confiavel e deve ter prioridade sobre o valor generico.
    const cidadeFonte = j.cidade || extractCidadeFromExtra(j.extra);
    if (stadium && !revisado && (
      (estado && stadium.regiao && normalize(estado) !== normalize(estadoBrasil(stadium.regiao))) ||
      (pais === "Brasil" && cidadeFonte && stadium.cidade && j.fonte !== "FFERJ" &&
       normalize(cidadeFonte) !== normalize(stadium.cidade)))) {
      stadium = null;
      estadioFallback = false;
    }
    const ehFFERJ = j.fonte === "FFERJ";
    const cidadeResolvida = revisado || (ehFFERJ && stadium?.cidade)
      ? stadium.cidade
      : (j.cidade || stadium?.cidade || extractCidadeFromExtra(j.extra) || "");
    let cidadeCoords = null;
    let regiaoPorCidade = "";
    if (pais === "Brasil" && !stadium?.lat && !j.lat && cidadeResolvida) {
      const chave = normalize(cidadeResolvida);
      if ((!estado || normalize(estado) === normalize(ESTADOS_BR.MG)) && window.CIDADES_MG && window.CIDADES_MG[chave]) {
        cidadeCoords = window.CIDADES_MG[chave];
        regiaoPorCidade = "Minas Gerais";
      } else if ((!estado || normalize(estado) === normalize(ESTADOS_BR.SP)) && window.CIDADES_SP && window.CIDADES_SP[chave]) {
        cidadeCoords = window.CIDADES_SP[chave];
        regiaoPorCidade = "São Paulo";
      } else if ((!estado || normalize(estado) === normalize(ESTADOS_BR.RJ)) && window.CIDADES_RJ && window.CIDADES_RJ[chave]) {
        cidadeCoords = window.CIDADES_RJ[chave];
        regiaoPorCidade = "Rio de Janeiro";
      } else if ((!estado || normalize(estado) === normalize(ESTADOS_BR.ES)) && window.CIDADES_ES && window.CIDADES_ES[chave]) {
        cidadeCoords = window.CIDADES_ES[chave];
        regiaoPorCidade = "Espírito Santo";
      }
    }
    return completarLocal({
      ...j,
      paisSede,
      _idx: index,
      _stadiumInfo: stadium,
      _estadioFallback: estadioFallback,
      pais,
      escopo,
      categoria,
      pontoMunicipal: Boolean(j.agendaAmericas || cidadeCoords || stadium?.municipal || /aproximado.*cidade/i.test(stadium?.fonte || "")),
      estadio: revisado?.nome || estadioBruto || (estadioFallback ? stadium.nome : ""),
      cidade: cidadeResolvida,
      // Nome canônico do clube (junta variantes como "Cruzeiro (MG)" /
      // "CRUZEIRO - SAF" / "Cruzeiro" num único rótulo) - ver
      // construirMapaCanonicoDeTimes. j.mandante/j.visitante (brutos) ainda
      // são usados acima, antes deste ponto, pra bater com os mapas de
      // estádio-mandante por federação.
      mandante: j.agendaAmericas ? j.mandante : mapaNomesTimes.get(j.mandante) || j.mandante,
      visitante: j.agendaAmericas ? j.visitante : mapaNomesTimes.get(j.visitante) || j.visitante,
      // extractEstadoFromExtra vem antes de stadium?.regiao: o "estado=" do
      // extra é escrito pelo próprio scraper da federação (fonte confiável
      // e específica daquele jogo), enquanto stadium?.regiao pode vir do
      // fallback fuzzy de findStadiumInfo (match por 2+ palavras em comum),
      // que já colidiu incorretamente (ex.: "Estádio Municipal Manoel
      // Francisco Ferreira" em Bálsamo/SP casando com "Estádio Municipal
      // Manoel Ferreira Brito" em Terra Alta/PA por compartilhar "manoel" e
      // "ferreira"). Mantém stadium?.regiao como fallback para fontes que
      // não gravam "estado=" no extra.
      regiao: estado || j.regiao || stadium?.regiao || regiaoPorCidade,
      lat: j.lat || stadium?.lat || cidadeCoords?.lat || null,
      lng: j.lng || stadium?.lng || cidadeCoords?.lng || null,
      temMapa: Boolean(j.lat && j.lng) || Boolean(stadium?.lat && stadium?.lng) || Boolean(cidadeCoords),
    }, j);
  });
}

function populateSelect(select, values, allLabel) {
  const current = select.value;
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map(optionHtml).join("");
  if (values.includes(current)) select.value = current;
}

function updateScopeButtonsUI() {
  els.scopeBtns.forEach(btn => {
    btn.classList.toggle("isActive", escoposAtivos.has(btn.dataset.escopo));
  });
}

function updateCategoriaButtonsUI() {
  els.categoriaBtns.forEach(btn => {
    btn.classList.toggle("isActive", categoriasAtivas.has(btn.dataset.categoria));
  });
}

function jogosNoEscopoAtivo(lista) {
  return lista.filter(j => escoposAtivos.has(j.escopo) && categoriasAtivas.has(j.categoria));
}

function setupFilters() {
  updateScopeButtonsUI();
  updateCategoriaButtonsUI();
  const base = jogosNoEscopoAtivo(jogosEnriquecidos);

  const paises = uniqueSorted(base.map(j => j.pais));
  // "Conmebol" fica sempre em primeiro no filtro (competições continentais
  // em destaque), o resto segue em ordem alfabética normal.
  const idxConmebol = paises.indexOf("Conmebol");
  if (idxConmebol > 0) {
    paises.splice(idxConmebol, 1);
    paises.unshift("Conmebol");
  }
  populateSelectComBandeiras(els.filtroPais, paises, t("all_m"));

  const pais = els.filtroPais.value;
  const escopoPais = pais ? base.filter(j => j.pais === pais) : base;

  const regioes = uniqueSorted(escopoPais.map(j => j.regiao));
  populateSelect(els.filtroRegiao, regioes, t("all_f"));

  updateDependentCompTimeOptions();
  updateDependentCityOptions();
}

// Campeonato e Time dependem do País, da Região e do Tipo de competição selecionados.
function updateDependentCompTimeOptions() {
  const pais = els.filtroPais.value;
  const regiao = els.filtroRegiao.value;
  const escopo = jogosNoEscopoAtivo(jogosEnriquecidos).filter(j =>
    (!pais || j.pais === pais) && (!regiao || j.regiao === regiao)
  );

  const comps = uniqueSorted(escopo.map(j => j.competicao));
  const times = uniqueSorted(escopo.flatMap(j => [j.mandante, j.visitante]));

  populateSelect(els.filtroCompeticao, comps, t("all_m"));
  populateSelect(els.filtroTime, times, t("all_m"));
  updateTeamButtonState();
}

function updateTeamButtonState() {
  const hasTeam = Boolean(els.filtroTime.value);
  els.todosDoTimeBtn.disabled = !hasTeam;
  els.todosDoTimeBtn.title = hasTeam ? "" : t("choose_team_first");
  els.todosDoTimeBtn.classList.toggle("isActive", showAllTeamMode && hasTeam);
}

function getFilteredGames() {
  const pais = els.filtroPais.value;
  const comp = els.filtroCompeticao.value;
  const time = els.filtroTime.value;
  const regiao = els.filtroRegiao.value;
  const cidade = els.filtroCidade.value;
  const raioKm = Number(els.filtroRaio.value) || 0;
  const cidadeCoords = cidade ? coordenadasDaCidade(cidade) : null;
  const data = els.filtroData.value;
  const q = normalize(els.busca.value);
  const start = activePeriodDays === "2027" ? "2027-01-01" : todayISO();
  const end = activePeriodDays === "2027" ? "2027-12-31" : activePeriodDays ? addDaysISO(activePeriodDays - 1) : "";

  let out = jogosEnriquecidos.filter(j => {
    const matchEscopo = escoposAtivos.has(j.escopo);
    const matchCategoria = categoriasAtivas.has(j.categoria);
    const matchPais = !pais || j.pais === pais;
    const matchComp = !comp || j.competicao === comp;
    const matchTime = !time || j.mandante === time || j.visitante === time;
    const matchRegiao = showAllTeamMode ? true : (!regiao || j.regiao === regiao);
    // Comparação normalizada (sem acento/maiúsculas): fontes diferentes
    // gravam a mesma cidade de formas diferentes (ex.: "São João Del Rei"
    // vindo do CBF vs "Sao Joao Del Rei" vindo da FMF) - comparar os textos
    // exatos fazia sumir metade dos jogos de uma cidade dependendo de qual
    // variante o usuário escolhia no filtro.
    const matchCidade = showAllTeamMode ? true : (!cidade || normalize(j.cidade) === normalize(cidade) ||
      (cidadeCoords && j.lat && j.lng && distanciaKm(cidadeCoords.lat, cidadeCoords.lng, j.lat, j.lng) <= raioKm));
    const matchData = showAllTeamMode ? true : (!data || j.data === data || j.datasPossiveis?.includes(data));
    const matchPeriod = (j.temporada === 2027 && activePeriodDays === "2027") || showAllTeamMode ? true : (!activePeriodDays || (j.datasPossiveis || [j.data]).some(d => d >= start && d <= end));

    // Por padrão, a página mostra somente jogos de hoje em diante.
    // Jogos passados continuam no JSON/histórico, mas não aparecem na tela inicial.
    // Eles só aparecem quando:
    // - o usuário escolhe uma data específica;
    // - usa "Mostrar todos do time";
    // - ou algum filtro de período explícito está ativo.
    const defaultFutureOnly = !showAllTeamMode && !data && !activePeriodDays;
    const matchFutureDefault = defaultFutureOnly ? (j.datasPossiveis ? j.datasPossiveis.at(-1) >= start : !j.data || j.data >= start) : true;

    const matchMapa = !semMapaAtivo || !j.temMapa;

    const text = normalize([
      j.mandante,
      j.visitante,
      j.estadio,
      j.competicao,
      j.rodada,
      j.fonte,
      j.cidade,
      j.regiao,
      j.pais,
    ].join(" "));

    return matchEscopo && matchCategoria && matchPais && matchComp && matchTime && matchRegiao && matchCidade && matchData && matchPeriod && matchFutureDefault && matchMapa && (!q || text.includes(q));
  });

  out.sort((a, b) => parseDateTime(a) - parseDateTime(b));
  return out;
}

// Junta variantes da mesma cidade escritas de formas diferentes por fontes
// diferentes (ex.: "São João Del Rei" x "Sao Joao Del Rei") num único item
// do filtro. Prefere a grafia com acento como rótulo (mais correta/legível)
// quando houver mais de uma variante para a mesma cidade normalizada.
function uniqueCidades(items) {
  const porChave = new Map();
  for (const valor of items) {
    if (!valor) continue;
    const chave = normalize(valor);
    const atual = porChave.get(chave);
    if (!atual) {
      porChave.set(chave, valor);
      continue;
    }
    const atualTemAcento = atual !== normalize(atual);
    const valorTemAcento = valor !== normalize(valor);
    if (valorTemAcento && !atualTemAcento) {
      porChave.set(chave, valor);
    }
  }
  return [...porChave.values()].sort((a, b) => a.localeCompare(b));
}

function updateDependentCityOptions() {
  const pais = els.filtroPais.value;
  const regiao = els.filtroRegiao.value;
  const cidades = uniqueCidades(
    jogosNoEscopoAtivo(jogosEnriquecidos)
      .filter(j => (!pais || j.pais === pais) && (!regiao || j.regiao === regiao))
      .map(j => j.cidade)
  );
  populateSelect(els.filtroCidade, cidades, t("all_f"));
  els.raioWrap.hidden = !els.filtroCidade.value;
}

function groupedByDate(games) {
  return games.reduce((acc, j) => {
    const key = chaveData(j) || "sem-data";
    if (!acc[key]) acc[key] = [];
    acc[key].push(j);
    return acc;
  }, {});
}

function renderModeInfo() {
  els.proximos3Btn.classList.toggle("isActive", activePeriodDays === 3);
  els.proximos7Btn.classList.toggle("isActive", activePeriodDays === 7);
  els.proximos15Btn.classList.toggle("isActive", activePeriodDays === 15);
  els.proximos30Btn.classList.toggle("isActive", activePeriodDays === 30);
  els.proximos60Btn.classList.toggle("isActive", activePeriodDays === 60);
  els.proximos180Btn.classList.toggle("isActive", activePeriodDays === 180);

  els.ano2027Btn?.classList.toggle("isActive", activePeriodDays === "2027");
  if (activePeriodDays === "2027") {
    els.periodoAtivo.hidden = false;
    els.periodoAtivo.textContent = "01/01/2027 – 31/12/2027";
  } else if (!activePeriodDays) {
    els.periodoAtivo.hidden = true;
    els.periodoAtivo.textContent = "";
  } else {
    const PERIOD_LABEL_KEYS = { 3: "period3", 7: "period7", 15: "period15", 30: "period30", 60: "period60", 180: "period180" };
    const label = t(PERIOD_LABEL_KEYS[activePeriodDays] || "period7");
    const range = `${formatShortDate(todayISO())} – ${formatShortDate(addDaysISO(activePeriodDays - 1))}`;
    els.periodoAtivo.hidden = false;
    els.periodoAtivo.textContent = `${label}: ${range}`;
  }

  const team = els.filtroTime.value;
  if (showAllTeamMode && team) {
    els.timeModoAtivo.hidden = false;
    els.timeModoAtivo.textContent = t("all_team_active", team);
  } else {
    els.timeModoAtivo.hidden = true;
    els.timeModoAtivo.textContent = "";
  }

  updateTeamButtonState();
}

function renderCalendar(games) {
  els.contadorLista.textContent = `${games.length} ${games.length === 1 ? t("game") : t("games")}`;

  if (!jogosEnriquecidos.length) {
    els.calendario.innerHTML = `<div class="empty">${t("no_games_json")}</div>`;
    return;
  }

  if (!games.length) {
    els.calendario.innerHTML = `<div class="empty">${t("no_results")}</div>`;
    return;
  }

  const groups = groupedByDate(games);
  const dates = Object.keys(groups).sort();

  els.calendario.innerHTML = dates.map(dateKey => `
    <div class="dayGroup">
      <h3 class="dayTitle">${escapeHtml(tituloData(dateKey))}</h3>
      ${groups[dateKey].map(j => renderMatchCard(j)).join("")}
    </div>
  `).join("");
}

function renderMatchCard(j) {
  return `
    <article class="matchCard" data-idx="${j._idx}">
      <div class="matchTop">
        <div class="competition">${escapeHtml(j.competicao || t("championship_fallback"))}</div>
        <div class="time">${escapeHtml(j.hora || t("time_confirm"))}</div>
      </div>

      <h4 class="teams">${escapeHtml(j.mandante || t("home_fallback"))} × ${escapeHtml(j.visitante || t("away_fallback"))}</h4>

      <div class="meta">
        <span>🏟️ ${escapeHtml(j.estadio || t("stadium_confirm"))}${j._estadioFallback ? ` <em class="estimated">(${t("estimated_venue")})</em>` : ""}</span>
        <span>📍 ${escapeHtml(j.cidade || t("city_confirm"))} ${j.regiao ? "· " + escapeHtml(j.regiao) : ""}</span>
        <span>🏆 ${escapeHtml(j.rodada || t("round_confirm"))}</span>
        ${j.extra ? `<span>ℹ️ ${escapeHtml(j.extra)}</span>` : ""}
      </div>

      <div class="badges">
        <span class="badge badge--pais">${BANDEIRA_PAIS[j.pais] || "🏳️"} ${escapeHtml(j.pais)}</span>
        ${j.temMapa ? `<span class="badge">${t(j.referencia ? "home_city" : j.pontoMunicipal ? "city_point" : "on_map")}</span>` : `<span class="badge noMap">${t("without_coords")}</span>`}
        ${j.url ? `<span class="badge"><a href="${escapeHtml(j.url)}" target="_blank" rel="noopener">${t("source")}</a></span>` : ""}
      </div>
    </article>
  `;
}

function markerPopup(j) {
  return `
    <div class="popupTitle">${escapeHtml(j.mandante || t("home_fallback"))} × ${escapeHtml(j.visitante || t("away_fallback"))}</div>
    <div class="popupMeta">
      <b>${escapeHtml(j.competicao || t("championship_fallback"))}</b><br>
      ${escapeHtml(tituloData(chaveData(j) || ""))} · ${escapeHtml(j.hora || t("time_confirm"))}<br>
      🏟️ ${escapeHtml(j.estadio || t("stadium_confirm"))}${j._estadioFallback ? ` <em class="estimated">(${t("estimated_venue")})</em>` : ""}<br>
      📍 ${escapeHtml(j.cidade || "")}${j.regiao ? " · " + escapeHtml(j.regiao) : ""}<br>
      ${j.pontoMunicipal ? `<em>${t(j.referencia ? "home_city" : "city_point")}</em><br>` : ""}
      ${j.extra ? `ℹ️ ${escapeHtml(j.extra)}<br>` : ""}
      ${j.url ? `<a href="${escapeHtml(j.url)}" target="_blank" rel="noopener">${t("see_source")}</a>` : ""}
    </div>
  `;
}

const DOT_ICON = L.divIcon({
  className: "jogoDotIcon",
  html: '<span class="jogoDot"></span>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -14],
});

function updateMap(games) {
  markersLayer.clearLayers();

  const withMap = games.filter(j => j.temMapa && j.lat && j.lng);

  for (const j of withMap) {
    L.marker([Number(j.lat), Number(j.lng)], { icon: DOT_ICON })
      .bindPopup(markerPopup(j))
      .addTo(markersLayer);
  }

  els.totalJogos.textContent = games.length;
  els.totalNoMapa.textContent = withMap.length;
  els.totalCidades.textContent = uniqueSorted(games.map(j => j.cidade)).length;

  if (!jogosEnriquecidos.length) {
    els.mapStatus.textContent = t("no_json_map");
    map.fitBounds(chileBounds);
    return;
  }

  if (!withMap.length) {
    els.mapStatus.textContent = t("no_coords_filtered");
    map.fitBounds(chileBounds);
    return;
  }

  const bounds = L.latLngBounds(withMap.map(j => [Number(j.lat), Number(j.lng)]));
  map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
  els.mapStatus.textContent = t("map_count", withMap.length, games.length);
}

function renderAll() {
  renderModeInfo();
  const filtered = getFilteredGames();
  renderCalendar(filtered);
  updateMap(filtered);
}

function setPeriod(days) {
  activePeriodDays = activePeriodDays === days ? null : days;
  showAllTeamMode = false;
  els.filtroData.value = "";
  renderAll();
}

function abrirAgenda2027(agenda) {
  if (!["argentina", "paulistao"].includes(agenda)) return;
  const sp = agenda === "paulistao";
  els.limparBtn.click();
  activePeriodDays = "2027";
  escoposAtivos = new Set([sp ? "Regional" : "Nacional"]);
  setupFilters();
  els.filtroPais.value = sp ? "Brasil" : "Argentina";
  els.busca.value = sp ? "Campeonato Paulista 2027" : "Liga Profesional";
  setupFilters();
  renderAll();
}

function setupEvents() {
  [
    els.filtroCompeticao,
    els.filtroTime,
    els.filtroCidade,
    els.filtroData,
    els.busca,
  ].forEach(el => {
    el.addEventListener("input", () => {
      if (el === els.filtroData && els.filtroData.value) {
        activePeriodDays = null;
        showAllTeamMode = false;
      }
      if (el === els.filtroTime && !els.filtroTime.value) showAllTeamMode = false;
      renderAll();
    });
    el.addEventListener("change", () => {
      if (el === els.filtroData && els.filtroData.value) {
        activePeriodDays = null;
        showAllTeamMode = false;
      }
      if (el === els.filtroTime && !els.filtroTime.value) showAllTeamMode = false;
      renderAll();
    });
  });

  els.filtroRegiao.addEventListener("change", () => {
    showAllTeamMode = false;
    els.filtroCompeticao.value = "";
    els.filtroTime.value = "";
    els.filtroCidade.value = "";
    els.raioWrap.hidden = true;
    updateDependentCompTimeOptions();
    updateDependentCityOptions();
    renderAll();
  });

  els.filtroCidade.addEventListener("change", () => {
    els.raioWrap.hidden = !els.filtroCidade.value;
    renderAll();
  });

  els.filtroRaio.addEventListener("input", () => {
    updateRaioLabel();
    renderAll();
  });

  els.filtroPais.addEventListener("change", () => {
    showAllTeamMode = false;
    els.filtroCompeticao.value = "";
    els.filtroTime.value = "";
    els.filtroRegiao.value = "";
    els.filtroCidade.value = "";
    els.raioWrap.hidden = true;
    setupFilters();
    renderAll();
  });

  els.scopeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const escopo = btn.dataset.escopo;
      if (escoposAtivos.has(escopo)) {
        // Não deixa desmarcar o último tipo ativo, para nunca ficar sem
        // nenhuma competição visível.
        if (escoposAtivos.size > 1) escoposAtivos.delete(escopo);
      } else {
        escoposAtivos.add(escopo);
      }
      showAllTeamMode = false;
      els.filtroCompeticao.value = "";
      els.filtroTime.value = "";
      setupFilters();
      renderAll();
    });
  });

  els.categoriaBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const categoria = btn.dataset.categoria;
      if (categoriasAtivas.has(categoria)) {
        // Não deixa desmarcar a última categoria ativa, para nunca ficar
        // sem nenhum jogo visível.
        if (categoriasAtivas.size > 1) categoriasAtivas.delete(categoria);
      } else {
        categoriasAtivas.add(categoria);
      }
      showAllTeamMode = false;
      els.filtroCompeticao.value = "";
      els.filtroTime.value = "";
      setupFilters();
      renderAll();
    });
  });

  els.hojeBtn.addEventListener("click", () => {
    activePeriodDays = null;
    showAllTeamMode = false;
    els.filtroData.value = todayISO();
    renderAll();
  });

  els.proximos3Btn.addEventListener("click", () => setPeriod(3));
  els.proximos7Btn.addEventListener("click", () => setPeriod(7));
  els.proximos15Btn.addEventListener("click", () => setPeriod(15));
  els.proximos30Btn.addEventListener("click", () => setPeriod(30));
  els.proximos60Btn.addEventListener("click", () => setPeriod(60));
  els.ano2027Btn?.addEventListener("click", () => setPeriod("2027"));
  els.proximos180Btn.addEventListener("click", () => setPeriod(180));

  els.todosDoTimeBtn.addEventListener("click", () => {
    if (!els.filtroTime.value) {
      alert(t("choose_team_first"));
      return;
    }

    showAllTeamMode = !showAllTeamMode;

    if (showAllTeamMode) {
      activePeriodDays = null;
      els.filtroData.value = "";
      // Mantém campeonato se o usuário quiser ver só daquele campeonato.
      // Ignora cidade/região/data/período para listar todos os jogos disponíveis do time.
      els.filtroRegiao.value = "";
      els.filtroCidade.value = "";
      updateDependentCityOptions();
    }

    renderAll();
  });

  els.limparBtn.addEventListener("click", () => {
    escoposAtivos = new Set(["Internacional", "Nacional"]);
    categoriasAtivas = new Set(["Masculino"]);
    els.filtroPais.value = "";
    els.filtroCompeticao.value = "";
    els.filtroTime.value = "";
    els.filtroRegiao.value = "";
    els.filtroCidade.value = "";
    els.filtroRaio.value = "50";
    updateRaioLabel();
    els.raioWrap.hidden = true;
    els.filtroData.value = "";
    els.busca.value = "";
    activePeriodDays = null;
    showAllTeamMode = false;
    semMapaAtivo = false;
    els.semMapaBtn.textContent = t("no_coords");
    setupFilters();
    renderAll();
  });

  els.semMapaBtn.addEventListener("click", () => {
    semMapaAtivo = !semMapaAtivo;
    els.semMapaBtn.textContent = semMapaAtivo ? t("show_all") : t("no_coords");
    renderAll();
  });

  els.ptBtn.addEventListener("click", () => applyLanguage("pt"));
  els.esBtn.addEventListener("click", () => applyLanguage("es"));

  els.calendario.addEventListener("click", event => {
    const card = event.target.closest(".matchCard");
    if (!card) return;
    const jogo = jogosEnriquecidos.find(j => String(j._idx) === card.dataset.idx);
    if (!jogo || !jogo.temMapa) return;
    map.setView([Number(jogo.lat), Number(jogo.lng)], 12);
  });
}

// Complemento das tabelas estaduais. Mantém a agenda principal em caso de falha de rede.
function incluirEstaduais2027(agenda, estaduais) {
  const clube = nome => normalize(nome).replace(/[^a-z0-9]/g, "");
  const chave = j => [normalize(j.competicao).replace(/^brasil - /, ""),clube(j.mandante),clube(j.visitante)].join("|");
  const atuais = agenda.filter(j => {
    // A tabela detalhada substitui as transcrições parciais das tabelas básicas.
    if (j.data?.startsWith("2027") && /^PDF 2027 (GO|MT|RN|BA)$/.test(j.fonte) &&
        /^Brasil - Campeonato (Goiano|Mato-grossense|Potiguar|Baiano)$/.test(j.competicao)) return false;
    // Registro do carrossel 2026 atribuído ao Baianão de 2027.
    return j.id !== "4ec60d827d910a96";
  });
  const existentes = new Set(atuais.filter(j => j.data?.startsWith("2027") || j.estadual2027).map(chave));
  for (const j of estaduais) {
    if (existentes.has(chave(j))) continue;
    atuais.push({...j, fonte:"Estaduais 2027", estadual2027:true});
    existentes.add(chave(j));
  }
  return atuais;
}

// A CBF publica os mesmos jogos das transcrições em PDF: fica a linha da CBF.
function semRepetidosCBF(agenda) {
  const clube = nome => normalize(nome).replace(/[^a-z0-9]/g, "");
  const chave = j => [j.data, clube(j.mandante), clube(j.visitante)].join("|");
  const cbf = new Map(agenda.filter(j => j.fonte === "CBF").map(j => [chave(j), j]));
  const completar = new Map();
  const ficam = agenda.filter(j => {
    const oficial = String(j.fonte).startsWith("PDF 2027") && cbf.get(chave(j));
    if (oficial && !oficial.estadio) completar.set(oficial, {estadio: j.estadio, cidade: oficial.cidade || j.cidade});
    return !oficial;
  });
  return ficam.map(j => completar.has(j) ? {...j, ...completar.get(j)} : j);
}

// Quando o coletor da FERJ ou da FPF publica um jogo, sai a linha transcrita da tabela em PDF.
function semRepetidosFederacao(agenda) {
  const siglas = new Set("a aa ac ad ae c ca cr e ec f fc ltda r rj s saf sc se ua de do da clube esporte futebol".split(" "));
  const palavras = nome => normalize(nome).split(/[^a-z0-9]+/).filter(p => p && !siglas.has(p));
  const contem = (a, b) => a.length > 0 && a.every(p => b.includes(p));
  const mesmoClube = (a, b) => contem(palavras(a), palavras(b)) || contem(palavras(b), palavras(a));
  // Copinha: o horário muda durante o torneio; vale a coleta mais recente da FPF.
  const copinha = j => j.fonte === "FPF" && /^2027-/.test(j.data || "") && /copinha sil/i.test(j.competicao);
  const confronto = j => [j.rodada, j.mandante, j.visitante].join("|");
  const recentes = new Map();
  for (const j of agenda.filter(copinha)) {
    const anterior = recentes.get(confronto(j));
    if (!anterior || (j.atualizado_em || "") > (anterior.atualizado_em || "")) recentes.set(confronto(j), j);
  }
  const nomeCopinha = "Brasil - Copa São Paulo de Futebol Júnior";
  agenda = agenda.filter(j => copinha(j) ? recentes.get(confronto(j)) === j
      : !(recentes.size && j.fonte === "PDF 2027 SP" && j.competicao === nomeCopinha))
    .map(j => copinha(j) ? {...j, competicao: nomeCopinha} : j);
  const oficiais = agenda.filter(j => ["FPF", "FFERJ"].includes(j.fonte) &&
    !/sub[\s-]?\d|femin|amador/i.test(j.competicao));
  return agenda.filter(j => !/^PDF 2027 (SP|RJ)$/.test(j.fonte) ||
    !/^Brasil - Campeonato /.test(j.competicao) ||
    !oficiais.some(o => Math.abs(Date.parse(o.data) - Date.parse(j.data)) <= 3 * 864e5 &&
      mesmoClube(j.mandante, o.mandante) && mesmoClube(j.visitante, o.visitante)));
}

let ultimaAgenda;
async function loadData(atualizar = false) {
  try {
    const res = await fetch(`${DATA_URL}?v=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Agenda inválida");
    let estaduais = [];
    try {
      const resBR = await fetch("data/estaduais_2027.json?v=" + Date.now());
      if (!resBR.ok) throw new Error("HTTP " + resBR.status);
      const jogos = await resBR.json();
      if (!Array.isArray(jogos) || !jogos.length) throw new Error("Tabela estadual vazia");
      estaduais = jogos;
    } catch (erro) {
      console.warn("Tabelas estaduais indisponíveis", erro);
      if (atualizar && ultimaAgenda) return;
    }
    const assinatura = JSON.stringify([data, estaduais]);
    if (atualizar && (assinatura === ultimaAgenda || !data.length)) return;
    jogosOriginais = semRepetidosCBF(semRepetidosFederacao(
      estaduais.length ? incluirEstaduais2027(data, estaduais) : data));
    // Calendário fixo da liga, preservado quando os coletores regravam a agenda.
    try {
      const response = await fetch("data/mexico_clausura_2027.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const mexico = await response.json();
      const ids = new Set(jogosOriginais.map(j => j.id));
      jogosOriginais.push(...mexico.filter(j => !ids.has(j.id)));
    } catch (error) {
      console.warn("Calendário da Liga de Expansión MX indisponível", error);
    }
    try {
      const response = await fetch("data/brasileirao_2027.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      incluirBrasileirao2027(jogosOriginais, await response.json());
    } catch (error) {
      console.warn("Tabela básica da Série A indisponível", error);
    }
    try {
      const response = await fetch("data/chile_2027.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      jogosOriginais = incluirChile2027(jogosOriginais, await response.json());
    } catch (error) {
      console.warn("Tabela do Chile indisponível", error);
    }
    try {
      const response = await fetch("data/americas_2027.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const {fields, rows} = await response.json();
      const equipe = nome => normalize(nome).replace(/\s*\([a-z]{2}\)$/, "");
      const chave = j => [j.data, j.pais, equipe(j.mandante), equipe(j.visitante)].join("|");
      const existentes = new Set(jogosOriginais.map(chave));
      // A data-base da ESPN pode divergir do dia detalhado pela FPF.
      const paulista = new Set(jogosOriginais.filter(j => j.fonte === "FPF via ge" &&
        j.competicao === "Brasil - Campeonato Paulista 2027")
        .map(j => [equipe(j.mandante), equipe(j.visitante)].join("|")));
      // A tabela da FERJ substitui o Carioca da ESPN, que abrevia os nomes de outro jeito.
      const clubeRJ = nome => equipe(nome).replace(/[\s-]+(rj|campos)$/, "");
      const confrontoRJ = j => [clubeRJ(j.mandante), clubeRJ(j.visitante)].join("|");
      const carioca = new Set(jogosOriginais.filter(j => j.fonte === "PDF 2027 RJ" &&
        j.competicao === "Brasil - Campeonato Carioca 2027").map(confrontoRJ));
      // A tabela detalhada da FGF substitui as datas-base da ESPN na primeira fase.
      const gaucho = jogosOriginais.some(j => j.estadual2027 && j.uf === "RS");
      const ids = new Set(jogosOriginais.map(j => j.id));
      for (const row of rows) {
        const jogo = Object.fromEntries(fields.map((field, i) => [field, row[i]]));
        if (jogo.competicao === "Campeonato Paulista 2027" && jogo.data <= "2027-02-14" &&
            paulista.has([equipe(jogo.mandante), equipe(jogo.visitante)].join("|"))) continue;
        if (gaucho && jogo.competicao === "Campeonato Gaúcho 2027" && jogo.data <= "2027-01-31") continue;
        if (jogo.competicao === "Campeonato Carioca 2027" && carioca.has(confrontoRJ(jogo))) continue;
        if (ids.has(jogo.id) || existentes.has(chave(jogo))) continue;
        jogosOriginais.push({...jogo, agendaAmericas: true});
        ids.add(jogo.id);
      }
    } catch (error) {
      console.warn("Agenda das Américas indisponível", error);
    }
    jogosEnriquecidos = enrichGames(jogosOriginais);

    const latest = jogosEnriquecidos.map(j => j.atualizado_em).filter(Boolean).sort().at(-1);
    els.ultimaAtualizacao.textContent = formatUpdated(latest);

    applyLanguage(currentLang);
    if (!ultimaAgenda && window.location) {
      abrirAgenda2027(new URLSearchParams(window.location.search).get("agenda"));
    }
    ultimaAgenda = assinatura;
  } catch (err) {
    if (atualizar && ultimaAgenda) return console.warn("Falha ao atualizar agenda", err);
    console.error(err);
    els.calendario.innerHTML = `<div class="empty">${t("no_json")}</div>`;
    els.mapStatus.textContent = t("map_json_error");
    els.totalJogos.textContent = "0";
    els.totalNoMapa.textContent = "0";
    els.totalCidades.textContent = "0";
  }
}

els.mapStatus.textContent = t("loading_map");
setupEvents();
loadData();


// Reaplica as correções quando o coletor publica uma nova agenda.
if (typeof window.setInterval === "function") {
  window.setInterval(() => {
    if (!document.hidden) loadData(true);
  }, 15 * 60 * 1000);
}
