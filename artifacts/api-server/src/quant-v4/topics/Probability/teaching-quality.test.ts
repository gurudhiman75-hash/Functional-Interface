import assert from "node:assert/strict";
import { teachingIssues } from "./shared/teaching-quality";
import {
  auditProbabilityQuestions,
  assertAutomatedBlockersZero,
} from "./shared/coverage-auditor";
import { runPrb001Pipeline, listPrb001QuestionEntries } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";

const concise = [
  "Method — Each suit has one ace. Count the aces and divide by the number of cards.",
  "Step 1 — The four suits give 4 aces in the deck.",
  "Step 2 — Probability = 4/52 = 1/13.",
  "Answer — The probability is 1/13.",
];
assert.deepEqual(teachingIssues(concise, "1/13"), []);
const broken = (index: number, line: string, issue: string) => {
  const copy = concise.slice();
  copy[index] = line;
  assert(teachingIssues(copy, "1/13").includes(issue), issue);
};
broken(0, "Method — Count the cards.", "method");
broken(
  0,
  "Method — Use the formula. " + "Read carefully ".repeat(65) + ".",
  "terminology",
);
broken(1, "Step 3 — The deck contains 4 aces.", "steps");
broken(1, "Step 1 — We know what to do.", "grounding");
broken(1, "Step 1 — There are 99 aces.", "unexplained-result");
broken(1, "Step 1 — Aces = 2 + 2 = 5.", "arithmetic");
broken(2, "Step 2 — Probability = 3/52 = 1/13.", "arithmetic");
broken(2, "Step 2 — Probability = 4/52.", "calculation");
broken(3, "Answer — The probability is 1/130.", "answer");
assert(
  teachingIssues(
    concise.map((line) => line.replace("1/13", "4/52")),
    "4/52",
  ).includes("simplification"),
);
assert(
  teachingIssues([concise[0]!, concise[2]!, concise[3]!], "1/13").includes(
    "steps",
  ),
);

const entry = listPrb001QuestionEntries().find((x) => x.qlId === "PRB-QL-301")!;
const q = runPrb001Pipeline("PRB-CP-004", {
  questionLanguageId: entry.qlId,
  seed: "review",
});
const changed = {
  ...q,
  explanation: {
    ...q.explanation,
    lines: q.explanation.lines.slice(1),
    wordCount: 175,
  },
};
const counters = auditProbabilityQuestions([changed], [entry]);
assert.equal(counters.teachingQualityFailureCount, 1);
assert.throws(
  () => assertAutomatedBlockersZero(counters),
  /teachingQualityFailureCount/,
);
for (const language of ["hi", "pa"] as const) {
  const translated = renderProbabilityNativePreview(q, language).presentation
    .explanation.lines;
  assert.deepEqual(
    teachingIssues(translated, q.answer, language, q.explanation.lines),
    [],
  );
  const altered = translated.map((line, i) =>
    i === 1 ? line.replace("4", "8") : line,
  );
  assert(
    teachingIssues(altered, q.answer, language, q.explanation.lines).includes(
      "translation",
    ),
  );
}
