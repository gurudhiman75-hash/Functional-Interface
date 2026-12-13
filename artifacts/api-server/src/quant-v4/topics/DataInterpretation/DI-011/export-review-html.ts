import { writeFileSync } from "node:fs";
import { DI011_PAIR_KINDS, generateDi011MixedSet } from "./mixed-set";
import { renderDi011MixedSvg } from "./mixed-svg";
import type { Di011Lang, Di011Question, Di011QuestionSet } from "./types";

function esc(value: unknown) {
  return String(value).replace(/[&<>"]/g, (ch) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[ch]!));
}
const LANG_NAME: Record<Di011Lang, string> = { en: "English", hi: "हिन्दी", pa: "ਪੰਜਾਬੀ" };
function text(q: Di011Question, lang: Di011Lang) {
  return lang === "en" ? { stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation } : q.localized[lang];
}
function block(set: Di011QuestionSet, lang: Di011Lang) {
  return `<div class="lang"><h3>${LANG_NAME[lang]}</h3><div class="stimulus">${renderDi011MixedSvg(set.stimuli[lang])}</div>${set.questions.map((q, i) => {
    const t = text(q, lang);
    return `<article><h4>Q${i + 1} · ${esc(q.difficulty)} · ${esc(q.kind)}</h4><p>${esc(t.stem)}</p><ol type="A">${t.options.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><p><b>✓</b> ${esc(t.answer)}</p><p><i>${esc(t.explanation.keyIdea)}</i></p><ul>${t.explanation.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></article>`;
  }).join("")}</div>`;
}
// Two sets per linked layout, one Prelims and one Mains, in all three languages.
const sets = DI011_PAIR_KINDS.flatMap((pairKind, k) => (["BANKING_PRELIMS", "BANKING_MAINS"] as const).map((examProfile, j) =>
  generateDi011MixedSet({ seed: `DI-011-REVIEW-${String(k * 2 + j + 1).padStart(2, "0")}`, examProfile, pairKind })));
const blocks = sets.map((set) => `<section><h2>${esc(set.stimulus.pairKind)} · ${esc(set.stimulus.contextId)} · ${esc(set.examProfile)} · ${esc(set.seed)}</h2>${(["en", "hi", "pa"] as const).map((l) => block(set, l)).join("")}</section>`).join("");
const html = `<!doctype html><html><head><meta charset="utf-8"><title>DI-011 Mixed Multi-Chart Review V2</title><style>body{font-family:'Noto Sans','Noto Sans Devanagari','Noto Sans Gurmukhi',Arial,sans-serif;max-width:1100px;margin:30px auto;line-height:1.5}section{border-bottom:2px solid #ddd;padding:20px 0}.lang{margin:16px 0;padding-left:12px;border-left:4px solid #eee}article{margin:14px 0;padding:12px;border:1px solid #ddd;border-radius:8px}.stimulus{overflow:auto}svg{max-width:100%;height:auto}</style></head><body><h1>DI-011 Mixed / Multi-Chart DI — Review V2</h1><p>Five linked layouts (pie + table, bar + line, bar + table, line + table, two tables). Every question needs both displays. Hindi and Punjabi are written separately, not translated word for word.</p>${blocks}</body></html>`;
const output = process.argv[2] || "/tmp/DI-011-REVIEW-V1.html";
writeFileSync(output, html);
console.log(output);
