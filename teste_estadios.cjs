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
function local(estadio, extra, cidade = "") {
  return ctx.enrichGames([{ pais: "Brasil", competicao: "Brasil - Teste",
    fonte: "PDF 2027 AM", mandante: "Manauara", visitante: "Fast",
    data: "2027-02-20", estadio, cidade, extra: "pais=Brasil; " + extra }])[0];
}
const arena = local("Arena", "uf=AM");
assert.equal(arena.cidade, "Manaus");
assert.equal(arena.estadio, "Arena da Amazônia");
assert.equal(arena.regiao, "Amazonas");
assert.ok(Math.abs(arena.lat + 3.083) < 0.002 && Math.abs(arena.lng + 60.028) < 0.002);
assert.equal(local("Arena", "").temMapa, false);
assert.equal(local("Arena", "uf=SP").temMapa, false);
assert.equal(local("F. Garcia", "uf=AM").cidade, "Rio Preto da Eva");
assert.equal(local("Geraldão", "uf=MT", "Cáceres").pontoMunicipal, true);
const sc = local("Estádio Prof. Luiz Augusto de Oliveira", "uf=SP", "São Carlos");
assert.equal(sc.regiao, "São Paulo");
assert.ok(Math.abs(sc.lat + 22.032) < 0.002);
assert.equal(local("Arena do Jacaré", "estado=Amazonas").temMapa, false);
assert.equal(local("", "uf=BA").temMapa, false);
console.log("OK");
