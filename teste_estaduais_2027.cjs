const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = path => fs.readFileSync(path, "utf8");
const ctx = {
  localStorage: { getItem: () => null },
  document: { getElementById: () => ({}), querySelectorAll: () => [] },
  L: { divIcon: () => ({}) }
};
ctx.window = ctx;
vm.createContext(ctx);
for (const [, file] of read("index.html").matchAll(/src="(estadios[^"]+\.js)"/g)) {
  vm.runInContext(read(file), ctx);
}
// Executa o enriquecimento real sem iniciar Leaflet ou buscar a agenda pela rede.
const source = read("script.js");
vm.runInContext(source.slice(0, source.indexOf("const map = L.map")) +
  source.slice(source.indexOf("function normalize("), source.lastIndexOf("setupEvents();"))
    .replace(/els.mapStatus.textContent = t\("loading_map"\);\s*$/, ""), ctx);
ctx.fetch = async url => ({ok:true,json: async () => JSON.parse(read(url.split("?")[0]))});
ctx.console = console; ctx.t = key => key === "locale" ? "pt-BR" : key;
vm.runInContext("applyLanguage = () => {};",ctx);
async function test() {
  await ctx.loadData();
  const all = vm.runInContext("jogosEnriquecidos",ctx);

  const feed = JSON.parse(read("data/estaduais_2027.json"));
  assert.equal(new Set(feed.map(j=>j.id)).size,feed.length);
  assert.equal(new Set(feed.map(j=>j.uf)).size,24);
  for (const j of feed) {
    assert.ok(j.lat && j.lng && j.cidade && j.mandante !== j.visitante, j.id);
    assert.ok(j.data || j.datasPossiveis?.length || j.temporada === 2027);
    assert.ok(!j.hora || /^([01]\d|2[0-3]):[0-5]\d$/.test(j.hora), j.id);
  }
  const duplo = ctx.incluirEstaduais2027(ctx.incluirEstaduais2027([],feed),feed);
  assert.equal(duplo.length,feed.length);
  vm.runInContext('activePeriodDays="2027";escoposAtivos.add("Regional");for (const el of Object.values(els)) if(el)el.value=""',ctx);
  const visiveis = ctx.getFilteredGames().filter(j=>j.estadual2027);
  assert.equal(visiveis.length,all.filter(j=>j.estadual2027).length);
  assert.ok(visiveis.every(j=>j.temMapa));
  assert.equal(ctx.tituloData("sem-data"),ctx.t("date_confirm"));
  console.log("Estaduais no mapa",visiveis.length);
}
test().catch(error=>{console.error(error);process.exitCode=1;});
