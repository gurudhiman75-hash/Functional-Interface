import type { Di012Cell, Di012Stimulus } from "./types";

function esc(value: unknown) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
function cell(stimulus: Di012Stimulus, value: Di012Cell) {
  return value === "x" || value === "y" ? stimulus.unknownSymbols[value] : value;
}
export function renderDi012TableHtml(stimulus: Di012Stimulus) {
  const rows = stimulus.rows.map((row) =>
    `<tr><td>${esc(row.label)}</td><td>${esc(cell(stimulus, row.a))}</td><td>${esc(cell(stimulus, row.b))}</td></tr>`
  ).join("");
  return `<div class="di012-stimulus" data-model-kind="${esc(stimulus.modelKind)}"><h3>${esc(stimulus.title)}</h3><p>${esc(stimulus.instruction)}</p><table><thead><tr><th>${esc(stimulus.categoryHeader)}</th><th>${esc(stimulus.columnA)}</th><th>${esc(stimulus.columnB)}</th></tr></thead><tbody>${rows}</tbody></table><p><strong>${esc(stimulus.conditionHeader)}:</strong> ${esc(stimulus.condition)}</p></div>`;
}
