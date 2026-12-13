import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../question-studio/engines/reasoning-v1-adapter";

const cases = [
  { packageId: "ALP-001", difficulty: "Medium" as const },
  { packageId: "OPS-001", difficulty: "Hard" as const },
  { packageId: "DIR-001", difficulty: "Medium" as const },
  { packageId: "RNK-001", difficulty: "Medium" as const },
] as const;

// BLR-001 left the novelty lane when its chapter moved to the exam-v2 runtime:
// the old coded-count candidates gave names a gender that contradicts the
// statements ("Mohan is the daughter of Gita"), so the chapter serves only
// its own checked questions.
const blr = await reasoningV1QuestionStudioAdapter.generate({
  engineId: "reasoning-v1",
  packageId: "BLR-001",
  language: "en",
  difficulty: "Medium",
  count: 10,
  exam: "SSC CGL",
  seed: "live-adapter-proof-BLR-001",
});
assert.equal(blr.questions.length, 10);
assert.equal(blr.questions.some((question) => question.provenance === "CONTROLLED_NOVEL"), false);

// CAE-001 left the novelty lane for the same reason: its candidates listed the
// asked-about event among its own possible causes and printed whole sentences
// joined by arrows as options. The exam-v2 bank covers chains with
// immediate-cause, order and missing-link questions.
const cae = await reasoningV1QuestionStudioAdapter.generate({
  engineId: "reasoning-v1",
  packageId: "CAE-001",
  language: "en",
  difficulty: "Medium",
  count: 10,
  exam: "SSC CGL",
  seed: "live-adapter-proof-CAE-001",
});
assert.equal(cae.questions.length, 10);
assert.equal(cae.questions.some((question) => question.provenance === "CONTROLLED_NOVEL"), false);
assert.ok(cae.questions.every((question) => (question.options as unknown[]).length === 4), "CAE-001: SSC papers print four options");

// CLK-001 left the novelty lane when its chapter moved to the exam-v2 runtime:
// the old faulty-clock candidates spoke of a clock running "at 73/72 of the
// correct rate" and printed decimal degrees in their working, which is not how
// exam papers set the question. The exam-v2 forms cover faulty clocks directly.
const clk = await reasoningV1QuestionStudioAdapter.generate({
  engineId: "reasoning-v1",
  packageId: "CLK-001",
  language: "en",
  difficulty: "Hard",
  count: 10,
  exam: "SSC CGL",
  seed: "live-adapter-proof-CLK-001",
});
assert.equal(clk.questions.length, 10);
assert.equal(clk.questions.some((question) => question.provenance === "CONTROLLED_NOVEL"), false);
assert.ok(clk.questions.every((question) => (question.options as unknown[]).length === 4), "CLK-001: SSC papers print four options");

// CAL-001 left the novelty lane too: its candidates always printed four options,
// also for banking papers, and used far-off years such as 2086. The exam-v2
// bank covers counting a weekday over a range (CAL-QL-035) with checked answers.
for (const [exam, optionCount] of [["SSC CGL", 4], ["IBPS PO", 5]] as const) {
  const cal = await reasoningV1QuestionStudioAdapter.generate({
    engineId: "reasoning-v1",
    packageId: "CAL-001",
    language: "en",
    difficulty: "Medium",
    count: 10,
    exam,
    seed: "live-adapter-proof-CAL-001",
  });
  assert.equal(cal.questions.length, 10);
  assert.equal(cal.questions.some((question) => question.provenance === "CONTROLLED_NOVEL"), false);
  assert.ok(cal.questions.every((question) => (question.options as unknown[]).length === optionCount), `CAL-001: ${exam} prints ${optionCount} options`);
}

for (const item of cases) {
  const result = await reasoningV1QuestionStudioAdapter.generate({
    engineId: "reasoning-v1",
    packageId: item.packageId,
    language: "en",
    difficulty: item.difficulty,
    count: 10,
    exam: "SSC CGL",
    seed: item.packageId === "OPS-001"
      ? "ops-final-audit-integration-proof"
      : "live-adapter-proof-" + item.packageId,
  });

  assert.equal(result.questions.length, 10, item.packageId);
  const novel = result.questions.filter((question) => question.provenance === "CONTROLLED_NOVEL");
  assert.equal(novel.length, 2, item.packageId + ": adapter must surface the governed 20% novelty lane");
  assert.equal((result.generationContext?.noveltyMix as any)?.applied, true);
  assert.equal((result.generationContext?.noveltyMix as any)?.controlledNovelShare, 0.2);

  for (const question of novel) {
    assert.equal(question.questionStudioNoveltyMixActivated, true);
    assert.equal(question.humanReviewCompleted, true);
    assert.equal(question.reviewOnly, true);
    assert.equal(question.productionReleased, false);
    assert.equal(question.difficulty, item.difficulty);
    assert.equal(Array.isArray(question.parentQlIds), true);
    assert.ok(String(question.explanation ?? "").length > 40);
  }
}

const scoped = await reasoningV1QuestionStudioAdapter.generate({
  engineId: "reasoning-v1",
  packageId: "OPS-001",
  canonicalProblemId: "OPS-CP-005",
  language: "en",
  count: 10,
  exam: "SSC CGL",
  seed: "ops-cp005-proof",
});
assert.equal(scoped.questions.some((question) => question.provenance === "CONTROLLED_NOVEL"), false);
assert.equal(
  (scoped.generationContext?.noveltyMix as any)?.blockedReason,
  "EXPLICIT_QL_OR_CP_SCOPE_PRESERVED",
);

console.log(JSON.stringify({
  status: "PASS_REASONING_NOVELTY_QUESTION_STUDIO_LIVE_ADAPTER_20261002",
  packages: cases.map((item) => item.packageId),
  controlledNovelShare: 0.2,
  explicitScopeProtected: true,
}, null, 2));
