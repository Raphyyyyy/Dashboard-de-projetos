import { test as testar } from "node:test";
import verificar from "node:assert/strict";
import { projetosDashboard, filtrarProjetos, calcularResumo } from "../src/data/dashboardProjetos.ts";

testar("Preserva projetos, progressos, tecnologias e responsáveis", () => {
  verificar.deepEqual(projetosDashboard.map(({id, progresso, tecnologias, responsaveis, responsavelIncerto}) =>
    [id, progresso, tecnologias, responsaveis, responsavelIncerto ?? null]), [
    ["crm", 70, ["Lovable"], ["Angelica"], null],
    ["ecommerce", 60, ["WordPress", "WooCommerce", "PHP", "MySQL / MariaDB", "HTML", "CSS", "JavaScript", "REST API"], ["Rafael"], null],
    ["pdv", 20, ["React", "JavaScript / TypeScript", "HTML", "CSS"], ["Rafael"], null],
    ["tutorial", 55, ["HTML", "CSS", "JavaScript"], ["Rafael"], "Angelica"],
  ]);
});
testar("Todos os filtros e indicadores", () => {
  for (const [filtro, quantidade, media, quantidadePendencias] of [
    ["Todos", 4, 51.25, 9], ["Rafael", 3, 45, 7], ["Angelica", 2, 62.5, 6],
    ["Inexistente", 0, 0, 0],
  ]) verificar.deepEqual(calcularResumo(filtrarProjetos(filtro)), {quantidade, media, quantidadePendencias});
});
