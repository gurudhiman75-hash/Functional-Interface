import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { listPrb002QuestionEntries, runPrb002Pipeline } from "./PRB-002";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
const entries = [
  ...listPrb001QuestionEntries(),
  ...listPrb002QuestionEntries(),
];
let views = 0;
for (const { qlId, cpId } of entries) {
  for (const seed of [
    "review",
    "method:1",
    "method:2",
    "method:3",
    "method:4",
    "method:5",
  ]) {
    const input = { seed, questionLanguageId: qlId };
    const q =
      Number(cpId.slice(-3)) <= 5
        ? runPrb001Pipeline(
            cpId as Parameters<typeof runPrb001Pipeline>[0],
            input,
          )
        : runPrb002Pipeline(
            cpId as Parameters<typeof runPrb002Pipeline>[0],
            input,
          );
    assert(
      q.validation.valid,
      qlId + JSON.stringify(q.validation.checks.filter((c) => !c.passed)),
    );
    for (const v of [
      q,
      ...(["hi", "pa"] as const).map(
        (l) => renderProbabilityNativePreview(q, l).presentation,
      ),
    ]) {
      const method = v.explanation.lines[0]!;
      assert.equal(
        method.split(/[.।]\s+/).length,
        2,
        qlId + " " + seed + " " + method,
      );
      assert.doesNotMatch(
        method,
        /संदर्भ को|ਸੰਦਰਭ ਬਣਾਈ|उसी समूह को आधार|ਉਸੇ ਸਮੂਹ ਨੂੰ ਆਧਾਰ/,
      );
      assert(v.explanation.lines.at(-1)!.includes(q.answer));
      views++;
    }
  }
}
console.log({ templates: entries.length, views });
