import assert from "node:assert/strict";
import test from "node:test";

import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";

test("ALG-CP-016 is listed as an on-request checkpoint, not a chapter CP", () => {
  const pkg: any = listQuestionStudioPackages().find((entry) => entry.packageId === "ALGEBRA");
  assert.ok(pkg);
  assert.ok(pkg.cpIds.includes("ALG-CP-016"));
  assert.equal(pkg.metadata.permanentQlCount, 43);
  assert.equal(pkg.metadata.examGapCheckpoint.cpId, "ALG-CP-016");
  assert.equal(pkg.metadata.examGapCheckpoint.qlIds.length, 12);
});

test("ALG-CP-016 exam-gap types are served on explicit request in en/hi/pa", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const batch: any = await generateQuestionStudioQuestions({
      engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-016", language, count: 24, seed: `alg-cp016:${language}`,
    } as any);
    assert.equal(batch.questions.length, 24);
    assert.equal(new Set(batch.questions.map((question: any) => question.questionLanguageId)).size, 12);
    for (const question of batch.questions) {
      assert.equal(question.canonicalProblemId, "ALG-CP-016");
      assert.equal(question.lifecycleStage, "REVIEW_ONLY");
      assert.equal(question.questionBankWritable, false);
      assert.equal(question.testEligible, false);
      assert.equal(question.options[question.correct], question.canonicalAnswer);
      assert.equal(new Set(question.options).size, question.options.length);
    }
  }
});

test("ALG-CP-016 single types, banking options and difficulty filter", async () => {
  const one: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", questionLanguageId: "ALG-QL-052", count: 3, seed: "alg-cp016:one" } as any);
  assert.ok(one.questions.every((question: any) => question.questionLanguageId === "ALG-QL-052" && question.options.length === 4));
  const banking: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", questionLanguageId: "ALG-QL-044", examProfile: "BANKING_PRELIMS", count: 2, seed: "alg-cp016:bank" } as any);
  assert.ok(banking.questions.every((question: any) => question.options.length === 5));
  const easy: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-016", difficulty: "Easy", count: 8, seed: "alg-cp016:easy" } as any);
  assert.ok(easy.questions.every((question: any) => question.difficulty === "Easy"));
});

test("ALG-CP-016 never enters the Algebra chapter mix and cannot be mixed with CP-015", async () => {
  const batch: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", language: "en", count: 50, seed: "alg-cp016:mix" } as any);
  assert.equal(batch.questions.length, 50);
  assert.ok(batch.questions.every((question: any) => question.canonicalProblemId !== "ALG-CP-016" && question.cpId !== "ALG-CP-016"));
  await assert.rejects(generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-016", questionLanguageId: "ALG-QL-056" } as any));
  await assert.rejects(generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-016", questionLanguageId: "ALG-QL-001" } as any));
});
