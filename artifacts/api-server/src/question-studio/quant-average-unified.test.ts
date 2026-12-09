import assert from "node:assert/strict";
import test from "node:test";

import {
  generateQuestionStudioQuestions,
  listQuestionStudioPackages,
} from "./engine-registry";
import {
  generateProfiledQuantBatch,
  resolveLegacyQuantExamProfile,
} from "./quant-exam-profile";

test("AVG-001 is exposed through shared engine capabilities", () => {
  const pkg = listQuestionStudioPackages().find((entry) => entry.packageId === "AVG-001");
  assert.ok(pkg);
  assert.equal(pkg!.engineId, "quant-v4");
  assert.deepEqual(pkg!.cpIds, [
    "AVG-CP-001",
    "AVG-CP-002",
    "AVG-CP-003",
    "AVG-CP-004",
    "AVG-CP-005",
    "AVG-CP-006",
    "AVG-CP-007",
  ]);
  assert.deepEqual(pkg!.supportedLanguages, ["en", "hi", "pa"]);
});

test("AVG-CP-007 exam-gap types are served on explicit request in en/hi/pa", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const batch: any = await generateQuestionStudioQuestions({
      engineId: "quant-v4",
      packageId: "AVG-001",
      canonicalProblemId: "AVG-CP-007",
      language,
      count: 10,
      seed: `avg-cp007:${language}`,
    } as any);
    assert.equal(batch.questions.length, 10);
    for (const question of batch.questions) {
      assert.equal(question.canonicalProblemId, "AVG-CP-007");
      assert.equal(new Set(question.options).size, (question.options as unknown[]).length);
      if (language !== "en") assert.ok((question.options as string[]).every((option) => !/[A-Za-z]/.test(option)));
    }
  }
});

test("AVG-CP-007 never enters the Average chapter mix", async () => {
  const batch: any = await generateQuestionStudioQuestions({
    engineId: "quant-v4",
    packageId: "AVG-001",
    language: "en",
    count: 60,
    seed: "avg-cp007:mix",
  } as any);
  assert.equal(batch.questions.length, 60);
  assert.ok(batch.questions.every((question: any) => question.canonicalProblemId !== "AVG-CP-007"));
});

test("legacy Quant profile mapping preserves the former Average route semantics", () => {
  assert.equal(resolveLegacyQuantExamProfile("IBPS PO Prelims", undefined), "BANKING_PRELIMS");
  assert.equal(resolveLegacyQuantExamProfile("BANKING_MAINS", undefined), "BANKING_MAINS");
  assert.equal(resolveLegacyQuantExamProfile(undefined, "PSSSB Clerk"), "PUNJAB_STATE");
  assert.equal(resolveLegacyQuantExamProfile(undefined, "SSC CHSL Tier 1"), "SSC_CGL_CHSL");
  assert.equal(resolveLegacyQuantExamProfile(undefined, "SSC CGL Tier 1"), "SSC_CGL_TIER_I");
  assert.equal(resolveLegacyQuantExamProfile(undefined, "SSC CGL"), undefined);
});

async function generateAverage(input: {
  exam: string;
  examProfileId?: string;
  seed: string;
}) {
  return generateProfiledQuantBatch({
    request: {
      engineId: "quant-v4",
      packageId: "AVG-001",
      exam: input.exam,
      subject: "Quantitative Aptitude",
      difficulty: "Medium",
      language: "en",
      count: 2,
      seed: input.seed,
    },
    count: 2,
    selectedCpIds: ["AVG-CP-001"],
    examProfileId: input.examProfileId,
    forwardLegacyExamProfile: true,
    generateCandidateBatch: (request) =>
      generateQuestionStudioQuestions({
        ...request,
        engineId: "quant-v4",
      }),
  });
}

test("unified AVG-001 keeps Banking five-option delivery", async () => {
  const batch = await generateAverage({
    exam: "IBPS PO Prelims",
    seed: "avg-unified:banking",
  });

  assert.equal(batch.plan.legacyExamProfile, "BANKING_PRELIMS");
  assert.equal(batch.questions.length, 2);
  for (const question of batch.questions) {
    assert.equal(question.packageId, "AVG-001");
    assert.equal(question.canonicalProblemId, "AVG-CP-001");
    assert.equal((question.options as unknown[]).length, 5);
    assert.equal(question.requestedExamProfile, "BANKING_PRELIMS");
    assert.equal(
      question.examProfileTransportStatus,
      "DELIVERY_CONTRACT_APPLIED_SELECTION_PENDING",
    );
    assert.equal(question.profileSelectionCalibrated, false);
  }
});

test("unified AVG-001 keeps Punjab four-option delivery", async () => {
  const batch = await generateAverage({
    exam: "Punjab PSSSB Clerk",
    examProfileId: "PUNJAB_STATE",
    seed: "avg-unified:punjab",
  });

  assert.equal(batch.plan.legacyExamProfile, "PUNJAB_STATE");
  assert.equal(batch.questions.length, 2);
  for (const question of batch.questions) {
    assert.equal((question.options as unknown[]).length, 4);
    assert.equal(question.requestedExamProfile, "PUNJAB_STATE");
    assert.equal(
      question.examProfileTransportStatus,
      "DELIVERY_CONTRACT_APPLIED_SELECTION_PENDING",
    );
    assert.equal(question.profileSelectionCalibrated, false);
  }
});
