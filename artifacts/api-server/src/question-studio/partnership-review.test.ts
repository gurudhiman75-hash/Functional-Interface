import test from "node:test";
import assert from "node:assert/strict";
import { generateQuestion } from "../quant-v4/generation-engine";
import { getPrt001TaskEntries } from "../quant-v4/topics/Arithmetic/subtopics/Partnership/PRT-001/foundation/library";
import { PRT_CP008_QLS } from "../quant-v4/topics/Arithmetic/subtopics/Partnership/PRT-001/exam-gap/prt-cp008-exam-gap-v1";
import { prepareNativeReviewSnapshot } from "./persisted-native-review";
import { quantV4QuestionStudioAdapter as quant } from "./engines/quant-v4-adapter";
import { generateProfiledQuantBatch } from "./quant-exam-profile";

const packageId = "PRT-001";
const inventory = [
  ...getPrt001TaskEntries().map(
    ({ questionLanguageId, entry }) =>
      [questionLanguageId, entry.cpId] as const,
  ),
  ...PRT_CP008_QLS.map((t) => [t.qlId, "PRT-CP-008"] as const),
];

async function check(q: Record<string, unknown>) {
  const snapshot = await prepareNativeReviewSnapshot(q);
  assert.deepEqual(
    snapshot?.variants.map((v) => [
      v.language,
      v.status,
      v.status === "verified" ? v.correctIndex : null,
    ]),
    [
      ["hi", "verified", q.correctIndex],
      ["pa", "verified", q.correctIndex],
    ],
    String(q.questionLanguageId),
  );
}

test("Partnership replays every template in both languages from its saved draw", async () => {
  assert.equal(new Set(inventory.map(([ql]) => ql)).size, 124);
  for (const [questionLanguageId, canonicalProblemId] of inventory) {
    const { questions } = await generateQuestion({
      packageId,
      questionLanguageId,
      canonicalProblemId,
      language: "en",
      count: 1,
      seed: "review:4",
    });
    const q = questions[0]!;
    assert.equal(q.questionLanguageId, questionLanguageId);
    assert.doesNotMatch(String(q.explanation), /Profit = capital × time/);
    await check(q);
  }
});

test("Partnership covers all eight checkpoints directly and through the profiled planner", async () => {
  const pkg = quant.listPackages().find((p) => p.packageId === packageId)!;
  const expected = [...new Set(inventory.map(([, cp]) => cp))].sort();
  assert.equal(expected.length, 8);
  assert.deepEqual([...pkg.cpIds].sort(), expected);
  const request = {
    engineId: "quant-v4" as const,
    packageId,
    topic: pkg.topic,
    subtopic: pkg.subtopic,
    exam: "SSC CGL Tier 1",
    subject: "Quantitative Aptitude",
    count: 8,
    seed: "partner:mix:4",
    language: "en" as const,
  };
  const direct = await generateQuestion(request);
  const profile = (difficulty?: "Medium" | "Mixed") =>
    generateProfiledQuantBatch({
      request: { ...request, difficulty },
      count: 8,
      selectedCpIds: [],
      availableCpIds: pkg.cpIds,
      forwardLegacyExamProfile: false,
      difficultyFilterSupported: pkg.difficultyFilterSupported,
      generateCandidateBatch: (r) => quant.generate(r),
    });
  const medium = await profile("Medium");
  assert.deepEqual(
    [...new Set(medium.questions.map((q) => q.canonicalProblemId))].sort(),
    expected.filter((cp) => cp !== "PRT-CP-007"),
  );
  for (const batch of [direct, await profile(), await profile("Mixed")]) {
    assert.deepEqual(
      batch.questions.map((q) => q.canonicalProblemId).sort(),
      expected,
    );
    for (const q of batch.questions) await check(q);
  }
  assert.equal(
    await prepareNativeReviewSnapshot({
      ...direct.questions[1]!,
      explanation: "changed",
    }),
    null,
  );
});
