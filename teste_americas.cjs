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
  const added = all.filter(j=>j.agendaAmericas);
  const {rows} = JSON.parse(read("data/americas_2027.json"));
  assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);
  assert(added.length >= 1000);
  assert(added.every(j=>j.data.startsWith("2027-") && j.mandante !== j.visitante));
  assert(added.every(j=>!j.temMapa || j.pontoMunicipal));
  assert.equal(added.filter(j=>j.competicao.startsWith("Copa do Mundo Feminina")).length,64);
  assert.equal(added.filter(j=>j.competicao.startsWith("Concacaf")).length,104);
  vm.runInContext('activePeriodDays="2027";escoposAtivos.add("Regional");categoriasAtivas.add("Sub23");categoriasAtivas.add("Femenino");for (const el of Object.values(els)) if(el)el.value=""',ctx);
  const listed = ctx.getFilteredGames().filter(j=>j.agendaAmericas);
  assert.equal(listed.length,added.length);
  console.log({rows:rows.length,added:added.length,map:added.filter(x=>x.temMapa).length,
    countries:new Set(added.map(x=>x.pais)).size, competitions:new Set(added.map(x=>x.competicao)).size});
}
test().catch(error=>{console.error(error);process.exitCode=1;});

