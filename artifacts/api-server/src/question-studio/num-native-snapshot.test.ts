import test from "node:test";
import assert from "node:assert/strict";
import { prepareNativeReviewSnapshot } from "./persisted-native-review";
import { generateNumberSystemEngineBatch as generate } from "./quant-number-system";
import { nativeLocalizedQuestion } from "./native-linked-localization";

test("Number System saves both native previews for chapter mix, including nonzero indices", async () => {
  for (const [packageId, count] of [
    ["NUM-001", 6],
    ["NUM-002", 9],
  ] as const) {
    const batch = await generate({
      packageId,
      count,
      seed: "exam:Medium:slot:2",
      language: "en",
      examProfile: "SSC_CGL_TIER_I",
    });
    assert.equal(
      new Set(batch!.questions.map((q) => q.canonicalProblemId)).size,
      count,
    );
    for (const q of batch!.questions) {
      const snapshot = await prepareNativeReviewSnapshot(q);
      assert.deepEqual(
        snapshot?.variants.map((v) => [v.language, v.status]),
        [
          ["hi", "verified"],
          ["pa", "verified"],
        ],
        String(q.questionLanguageId),
      );
    }
  }
});

test("Number System fails closed for a revised answer, mismatched checkpoint or stale English", async () => {
  const q = (await generate({
    questionLanguageId: "NUM-QL-004",
    count: 1,
    seed: "digit:9",
    language: "en",
  }))!.questions[0]!;
  assert.equal(
    await prepareNativeReviewSnapshot({ ...q, explanation: "superseded" }),
    null,
  );
  assert.equal(
    await prepareNativeReviewSnapshot({
      ...q,
      correctIndex: (Number(q.correctIndex) + 1) % 4,
    }),
    null,
  );
  await assert.rejects(
    nativeLocalizedQuestion({ ...q, canonicalProblemId: "NUM-CP-004" }, "en"),
  );
  assert.deepEqual(
    (await prepareNativeReviewSnapshot(q))?.variants.map((v) => v.status),
    ["verified", "verified"],
  );
});

test("The universal worker delivers verified Hindi and Punjabi alongside English in Chapter Mix", async () => {
  const { executeUniversalStudioCompute } =
    await import("./universal-executor");
  const { readPersistedNativeSnapshot } =
    await import("./persisted-native-review-format");
  for (const [packageId, count] of [
    ["NUM-001", 6],
    ["NUM-002", 9],
  ] as const) {
    const result = await executeUniversalStudioCompute({
      request: {
        engineId: "quant-v4",
        packageId,
        language: "en",
        seed: "review:2026",
        count,
      },
      count,
      selectedCpIds: [],
      examProfileId: "SSC_CGL_TIER_I",
      difficultyPreset: "Mixed",
    });
    assert.equal(
      new Set(result.questions.map((q) => q.canonicalProblemId)).size,
      count,
    );
    for (const item of result.questions) {
      assert.deepEqual(
        readPersistedNativeSnapshot(item)?.variants.map((v) => [
          v.language,
          v.status,
        ]),
        [
          ["hi", "verified"],
          ["pa", "verified"],
        ],
        String(item.questionLanguageId),
      );
    }
  }
});

test("Every mixed exam application saves both native previews with the English key", async () => {
  for (let n = 260; n <= 268; n++) {
    const questionLanguageId = "NUM-QL-" + n;
    const q = (await generate({
      questionLanguageId,
      count: 1,
      seed: "e",
      language: "en",
      examProfile: "SSC_CGL_TIER_I",
    }))!.questions[0]!;
    const snapshot = await prepareNativeReviewSnapshot(q);
    assert.deepEqual(
      snapshot?.variants.map((v) => [v.language, v.status, v.status === "verified" ? v.correctIndex : null]),
      [
        ["hi", "verified", q.correctIndex],
        ["pa", "verified", q.correctIndex],
      ],
      questionLanguageId,
    );
  }
});
