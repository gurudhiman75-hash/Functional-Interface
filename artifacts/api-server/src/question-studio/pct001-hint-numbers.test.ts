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
  const priorFormula = formula;
  const priorRemaining = remaining;
  for (const seed of ["h1", "h2", "h3", "h4"]) {
    const { questions } = await generateQuestionStudioQuestions({
      packageId: "PCT-001", language, count: 40, difficulty: "Mixed", seed,
    });
    for (const q of questions) {
      const explanation = (q.explanation ?? "").replaceAll("{,}", "");
      const answer = Number(String(q.options?.[q.correctIndex ?? 0] ?? "").replace(/[^\d.]/g, ""));
      // Worked steps are LaTeX now: a complete step line "\Rightarrow a\times\frac{b}{c}" is the final value.
      for (const m of explanation.matchAll(/^\$\$\\Rightarrow\s*(\d+(?:\.\d+)?)\\times\\frac\{(\d+(?:\.\d+)?)\}\{(\d+(?:\.\d+)?)\}\$\$$/gm)) {
        const value = (Number(m[1]) * Number(m[2])) / Number(m[3]);
        if (Number.isFinite(answer) && answer > 0) {
          assert.ok(Math.abs(value - answer) <= 0.02 * Math.max(1, value), `${language}: ${m[0]} = ${value.toFixed(2)} but answer ${answer}`);
          formula += 1;
        }
      }
      if (q.questionLanguageId === "PCT-QL-037") {
        // Undo the two successive expenses using the remaining shares shown in the first step.
        const shares = explanation.match(/\\frac\{(\d+)\}\{100\}\\times\\frac\{(\d+)\}\{100\}/);
        const step = explanation.match(/^\$\$\\Rightarrow\s*\\frac\{(\d+)\\times10000\}\{(\d+)\\times(\d+)\}\$\$$/m);
        assert.ok(shares && step, language + ": missing remaining shares or salary calculation " + explanation);
        assert.deepEqual(step.slice(2), shares.slice(1));
        assert.ok(shares.slice(1).every(n => Number(n) > 0 && Number(n) < 100));
        const salary = Number(step[1]) * 10000 / (Number(step[2]) * Number(step[3]));
        assert.ok(Math.abs(salary - answer) < 0.01, language + ": incorrect salary " + explanation);
        remaining += 1;
      }
    }
  }
  assert.ok(formula > priorFormula && remaining > priorRemaining, language + ": both hint forms required");
}
assert.ok(formula > 20, "sweep must exercise the formula across multiple seeds");
console.log(`PCT-001 hint numbers consistent (${formula} formula lines, ${remaining} remaining-fraction lines)`);
