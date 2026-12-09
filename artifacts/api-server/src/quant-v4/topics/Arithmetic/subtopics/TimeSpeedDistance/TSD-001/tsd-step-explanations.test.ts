import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../question-studio/quant-time-speed-distance";
import { buildTsdStepExplanation, TSD_STEP_EXPLANATION_TASK_KINDS } from "./tsd-step-explanations";

const ALLOWED = /\b(?:km\/h|m\/min|km|PQ|AB|AC|BC|[A-CPQkuLm])\b/gu;
const seenKinds = new Set<string>();
const sampled = new Map<string, string>();

for (const language of ["en", "hi", "pa"] as const) {
  for (const cp of ["TSD-CP-004", "TSD-CP-005", "TSD-CP-006"]) {
    for (let i = 0; i < 40; i += 1) {
      const result: any = await generateTsdEngineBatch({
        packageId: "TSD-001", canonicalProblemId: cp, language, seed: `step:${i}`, count: 6,
      } as never);
      for (const q of result.questions) {
        if (!TSD_STEP_EXPLANATION_TASK_KINDS.includes(q.taskKind)) continue;
        const lines = buildTsdStepExplanation(q.taskKind, q.proceduralLogic, language, String(q.answer));
        assert.ok(lines, `${language}/${q.taskKind}: builder disagreed with the frozen answer`);
        seenKinds.add(q.taskKind);
        assert.ok(lines.length >= 3, `${q.taskKind}: expected at least three lines`);
        assert.equal(new Set(lines).size, lines.length, `${q.taskKind}: repeated line`);
        assert.ok(lines.at(-1)!.includes(String(q.answer)), `${q.taskKind}: last line lacks the answer`);
        assert.ok(lines.some((line) => /\d\s*[÷×−+]\s*\(?\d|√|\d\s*:\s*\d+\s*=/u.test(line)), `${q.taskKind}: no arithmetic shown`);
        if (language !== "en") {
          const prose = lines.join(" ").replace(ALLOWED, "");
          assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${language}/${q.taskKind}: English word in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
        }
        sampled.set(`${language}:${q.taskKind}`, lines.join(" | "));
      }
    }
  }
}
assert.equal(seenKinds.size, TSD_STEP_EXPLANATION_TASK_KINDS.length, "every step-explanation task kind was exercised");
console.log("tsd-step-explanations ok", seenKinds.size, "task kinds x 3 languages");
