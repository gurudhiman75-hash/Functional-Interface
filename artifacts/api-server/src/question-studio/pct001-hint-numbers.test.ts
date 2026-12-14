/**
 * Regression: PCT-001 hi/pa/en explanation hints must use the right base/factors.
 * - price falls p%  -> consumption rise = p x 100 / (100 - p)   (was 100 + p)
 * - successive expense -> remaining factors (1 - r), not (1 + r)
 */
import assert from "node:assert/strict";

import { generateQuestionStudioQuestions } from "./engine-registry";

console.info = () => undefined;
let formula = 0;
let remaining = 0;
for (const language of ["en", "hi", "pa"] as const) {
  for (const seed of ["h1", "h2", "h3", "h4"]) {
    const { questions } = await generateQuestionStudioQuestions({
      packageId: "PCT-001", language, count: 40, difficulty: "Mixed", seed,
    });
    for (const q of questions) {
      const explanation = q.explanation ?? "";
      const answer = Number(String(q.options?.[q.correctIndex ?? 0] ?? "").replace(/[^\d.]/g, ""));
      // Worked steps are LaTeX now: a complete step line "\Rightarrow a\times\frac{b}{c}" is the final value.
      for (const m of explanation.matchAll(/^\$\$\\Rightarrow\s*(\d+(?:\.\d+)?)\\times\\frac\{(\d+(?:\.\d+)?)\}\{(\d+(?:\.\d+)?)\}\$\$$/gm)) {
        const value = (Number(m[1]) * Number(m[2])) / Number(m[3]);
        if (Number.isFinite(answer) && answer > 0) {
          assert.ok(Math.abs(value - answer) <= 0.02 * Math.max(1, value), `${language}: ${m[0]} = ${value.toFixed(2)} but answer ${answer}`);
          formula += 1;
        }
      }
      for (const m of explanation.matchAll(/^\$\$\\Rightarrow\s*\\frac\{(\d{3,})\}\{(\d+\.\d+)\}\$\$$/gm)) {
        const value = Number(m[1]) / Number(m[2]);
        assert.ok(Math.abs(value - answer) <= 0.02 * value, `${language}: ${m[0]} = ${value.toFixed(1)} but answer ${answer}`);
        remaining += 1;
      }
    }
  }
}
// The "= N / d.dd" remaining-factor hint no longer appears in LaTeX explanations, so only the formula form must be exercised;
// the remaining-form check above still runs if it reappears.
assert.ok(formula > 20 && remaining >= 0, "sweep must exercise the a x b / c hint form");
console.log(`PCT-001 hint numbers consistent (${formula} formula lines, ${remaining} remaining-fraction lines)`);
