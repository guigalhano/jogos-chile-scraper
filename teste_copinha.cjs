const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = path => fs.readFileSync(path, "utf8");
const ctx = {
  localStorage: { getItem: () => null }, console,
  document: { getElementById: () => ({}), querySelectorAll: () => [] },
  L: { divIcon: () => ({}) }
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
// Dados mínimos: o teste não depende do dia da coleta.
const nome = "Brasil - Copa São Paulo de Futebol Júnior";
const fpf = (hora, atualizado_em) => ({ id: hora, fonte: "FPF", pais: "Brasil", competicao: "Brasil - FPF - Copinha Sil (Junior)",
  data: "2027-01-02", hora, mandante: "América", visitante: "Athletic Club SAF (MG)", rodada: "Rodada 1", atualizado_em });
const antigo = { id: "pdf", fonte: "PDF 2027 SP", pais: "Brasil", competicao: nome, data: "2027-01-02", hora: "12:45",
  mandante: "AMÉRICA FC SP", visitante: "ATHLETIC CLUB SAF MG", rodada: "Rodada 1 - Grupo 03" };
const unico = ctx.semRepetidosFederacao([antigo, fpf("15:00", "2027-01-01"), fpf("08:45", "2027-01-02")]);
assert.equal(unico.length, 1);
assert.equal(unico[0].hora, "08:45");
assert.equal(unico[0].competicao, nome);
assert.equal(ctx.semRepetidosFederacao([antigo]).length, 1);
ctx.fetch = async url => ({ ok: true, json: async () => JSON.parse(read(url.split("?")[0])) });
(async () => {
  await ctx.loadData();
  const jogos = vm.runInContext("jogosEnriquecidos", ctx);
  const cop = jogos.filter(j => j.competicao === nome);
  const confrontos = new Set(cop.map(j => j.rodada + j.mandante + j.visitante));
  assert.equal(confrontos.size, cop.length);
  console.log("OK Copinha", cop.length, "no mapa", cop.filter(j => j.temMapa).length,
    cop.filter(j => !j.temMapa).slice(0, 5).map(j => j.estadio + "/" + j.cidade));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(cop));
})().catch(e => { console.error(e); process.exitCode = 1; });
