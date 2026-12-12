/**
 * Regression: PCT-001 hi/pa/en explanation hints must use the right base/factors.
 * - price falls p%  -> consumption rise = p x 100 / (100 - p)   (was 100 + p)
 * - successive expense -> remaining factors (1 - r), not (1 + r)
 */
import assert from "node:assert/strict";

import { generateQuestionStudioQuestions } from "./engine-registry";

function normalizeHintMath(explanation: string): string {
  return explanation
    .replace(/(?<=\d)\{,\}(?=\d)/gu, "")
    .replace(/(?<=\d),(?=\d)/gu, "")
    .replace(/\\times\b|×/gu, " x ")
    .replace(/\\frac\s*\{(\d+(?:\.\d+)?\s*x\s*\d+(?:\.\d+)?)\}\s*\{(\d+(?:\.\d+)?)\}/gu, "$1 / $2")
    .replace(/\\frac\s*\{(\d+(?:\.\d+)?)\}\s*\{(\d+(?:\.\d+)?)\}/gu, "$1 / $2");
}

assert.equal(normalizeHintMath(String.raw`= \frac{20\times100}{80}`), "= 20 x 100 / 80");
assert.equal(normalizeHintMath(String.raw`= \frac{1{,}20{,}000}{0.42}`), "= 120000 / 0.42");
assert.equal(normalizeHintMath("= 1,20,000 / 0.42"), "= 120000 / 0.42");

console.info = () => undefined;
let formula = 0;
let remaining = 0;
for (const language of ["en", "hi", "pa"] as const) {
  const formulaBefore = formula;
  const remainingBefore = remaining;
  for (const seed of ["h1", "h2", "h3", "h4"]) {
    const { questions } = await generateQuestionStudioQuestions({
      packageId: "PCT-001", language, count: 40, difficulty: "Mixed", seed,
    });
    for (const q of questions) {
      const explanation = normalizeHintMath(q.explanation ?? "");
      const answer = Number(String(q.options?.[q.correctIndex ?? 0] ?? "").replace(/[^\d.]/g, ""));
      for (const m of explanation.matchAll(/=\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g)) {
        const value = (Number(m[1]) * Number(m[2])) / Number(m[3]);
        if (Number.isFinite(answer) && answer > 0) {
          assert.ok(Math.abs(value - answer) <= 0.02 * Math.max(1, value), `${language}: ${m[0]} = ${value.toFixed(2)} but answer ${answer}`);
          formula += 1;
        }
      }
      for (const m of explanation.matchAll(/=\s*(\d{3,})\s*\/\s*(\d+\.\d+)(?!\d)/g)) {
        const value = Number(m[1]) / Number(m[2]);
        assert.ok(Math.abs(value - answer) <= 0.02 * value, `${language}: ${m[0]} = ${value.toFixed(1)} but answer ${answer}`);
        remaining += 1;
      }
    }
  }
  assert.ok(formula > formulaBefore && remaining > remainingBefore, `${language}: sweep must exercise both hint forms`);
}
assert.ok(formula > 20 && remaining > 0, "sweep must exercise both hint forms");
console.log(`PCT-001 hint numbers consistent (${formula} formula lines, ${remaining} remaining-fraction lines)`);
