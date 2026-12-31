const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = path => fs.readFileSync(path, "utf8");
const ctx = {
  localStorage: { getItem: () => null },
  document: { getElementById: () => ({}), querySelectorAll: () => [] },
  L: { divIcon: () => ({}) }, console
};
ctx.window = ctx;
vm.createContext(ctx);
for (const [, file] of read("index.html").matchAll(/src="(estadios[^"]*\.js)"/g)) vm.runInContext(read(file), ctx);
const source = read("script.js");
vm.runInContext(source.slice(0, source.indexOf("const map = L.map")) +
  source.slice(source.indexOf("function normalize("), source.lastIndexOf("setupEvents();"))
    .replace(/els.mapStatus.textContent = t\("loading_map"\);\s*$/, ""), ctx);
ctx.t = key => key === "locale" ? "pt-BR" : key;
vm.runInContext("applyLanguage = () => {};", ctx);
const tabela = JSON.parse(read("data/chile_2027.json"));
let extras = [];
ctx.fetch = async url => {
  const path = url.split("?")[0], dados = JSON.parse(read(path));
  return { ok: true, json: async () => path.endsWith("jogos_programados.json") ? dados.concat(extras) : dados };
};
const chilenos = () => vm.runInContext("jogosEnriquecidos", ctx).filter(j =>
  j.pais === "Chile" && /^(Liga de Primera|Supercopa)/.test(j.competicao) && (j.data || j.datasPossiveis[0]) >= "2027");
(async () => {
  await ctx.loadData();
  let jogos = chilenos();
  assert.equal(tabela.length, 243);
  assert.equal(jogos.length, 243);
  assert.equal(jogos.filter(j => !j.temMapa).length, 0);
  const cidades = {};
  for (const j of jogos) (cidades[j.mandante] ||= new Set()).add(j.estadio + " - " + j.cidade);
  console.log(Object.entries(cidades).map(([k, v]) => k + ": " + [...v]).join("\n"));
  // Jogo detalhado substitui a tabela e a remarcação substitui a coleta antiga.
  const real = (competicao, mandante, visitante, data, hora, atualizado_em) => ({ id: data + hora + mandante,
    fonte: "campeonatochileno.cl", competicao, mandante, visitante, data, hora, estadio: "", atualizado_em });
  extras = [
    real("Liga de Primera Mercado Libre", "Cobreloa", "Colo Colo", "2027-01-30", "18:00", "2027-01-05T00:00:00"),
    real("Liga de Primera Mercado Libre", "Cobreloa", "Colo Colo", "2027-01-31", "20:00", "2027-01-08T00:00:00"),
    real("Supercopa 2027", "Coquimbo Unido", "Colo Colo", "2027-01-24", "19:00", "2027-01-21T00:00:00")
  ];
  await ctx.loadData();
  jogos = chilenos();
  assert.equal(jogos.length, 243);
  const duelo = jogos.filter(j => j.mandante === "Cobreloa" && j.visitante === "Colo Colo");
  assert.equal(duelo.length, 1);
  assert.equal(duelo[0].hora, "20:00");
  assert.ok(!jogos.some(j => j.mandante === "Finalista 1"));
  console.log("OK");
})().catch(e => { console.error(e); process.exitCode = 1; });
