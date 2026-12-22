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
  const missing=all.filter(x=>!x.temMapa||!Number(x.lat)||!Number(x.lng)||Math.abs(x.lat)>90||Math.abs(x.lng)>180);

  console.log(all.length, "registros,", missing.length, "sem coordenadas");
  for (const j of missing) console.log(j.data, j.competicao, j.mandante, j.visitante);
  const jogo = {competicao:"Brasil - Copa do Brasil", estadio:"Arena DB Patos", cidade:"de Minas"};
  assert.equal(ctx.completarLocal(jogo,jogo).cidade,"Patos de Minas");
  assert.equal(ctx.completarLocal({...jogo,cidade:"Outra"},jogo).lat,undefined);
  const oficial = {...jogo,temMapa:true,lat:-20,lng:-40};
  assert.equal(ctx.completarLocal(oficial,oficial),oficial);
  const indefinido = {competicao:"Conmebol - Libertadores",mandante:"Ganador E1"};
  assert.equal(ctx.completarLocal(indefinido,indefinido),indefinido);
  assert.ok(all.length);
}
test();
