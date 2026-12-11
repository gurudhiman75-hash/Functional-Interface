import assert from "node:assert/strict";
import test from "node:test";

import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";

test("ALG-CP-015 is listed as an on-request checkpoint next to CP-016, not a chapter CP", () => {
  const pkg: any = listQuestionStudioPackages().find((entry) => entry.packageId === "ALGEBRA");
  assert.ok(pkg);
  assert.ok(pkg.cpIds.includes("ALG-CP-015"));
  assert.ok(pkg.cpIds.includes("ALG-CP-016"));
  assert.equal(pkg.metadata.permanentQlCount, 43);
  assert.ok(!pkg.metadata.permanentQlIds.some((id: string) => /ALG-QL-0(?:4[4-9]|5\d|60)/.test(id)));
  const cp015 = pkg.metadata.examGapCheckpoints.find((entry: any) => entry.cpId === "ALG-CP-015");
  assert.deepEqual(cp015.qlIds, ["ALG-QL-056", "ALG-QL-057", "ALG-QL-058", "ALG-QL-059", "ALG-QL-060"]);
  assert.equal(cp015.servedOn, "explicit request only");
  assert.equal(pkg.metadata.examGapCheckpoint.cpId, "ALG-CP-016");
});

test("ALG-CP-015 types are served on explicit request in en/hi/pa with review-only locks", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const batch: any = await generateQuestionStudioQuestions({
      engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-015", language, count: 15, seed: `alg-cp015:${language}`,
    } as any);
    assert.equal(batch.questions.length, 15);
    assert.equal(new Set(batch.questions.map((question: any) => question.questionLanguageId)).size, 5);
    for (const question of batch.questions) {
      assert.equal(question.canonicalProblemId, "ALG-CP-015");
      assert.equal(question.lifecycleStage, "REVIEW_ONLY");
      assert.equal(question.questionBankWritable, false);
      assert.equal(question.testEligible, false);
      assert.equal(question.mockTestEligible, false);
      assert.equal(question.publiclyPublishable, false);
      assert.equal(question.options[question.correct], question.canonicalAnswer);
      assert.equal(new Set(question.options).size, question.options.length);
    }
  }
});

test("ALG-CP-015 single types, banking options and difficulty filter", async () => {
  const one: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", questionLanguageId: "ALG-QL-059", count: 3, seed: "alg-cp015:one" } as any);
  assert.ok(one.questions.every((question: any) => question.questionLanguageId === "ALG-QL-059" && question.options.length === 4));
  const banking: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", questionLanguageId: "ALG-QL-056", examProfile: "BANKING_PRELIMS", count: 2, seed: "alg-cp015:bank" } as any);
  assert.ok(banking.questions.every((question: any) => question.options.length === 5));
  const easy: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-015", difficulty: "Easy", count: 6, seed: "alg-cp015:easy" } as any);
  assert.ok(easy.questions.every((question: any) => question.difficulty === "Easy"));
});

test("ALG-CP-015 never enters the Algebra chapter mix and cannot be mixed with other selectors", async () => {
  const batch: any = await generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", language: "en", count: 50, seed: "alg-cp015:mix" } as any);
  assert.equal(batch.questions.length, 50);
  assert.ok(batch.questions.every((question: any) => question.canonicalProblemId !== "ALG-CP-015" && question.cpId !== "ALG-CP-015"));
  await assert.rejects(generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-015", questionLanguageId: "ALG-QL-001" } as any));
  await assert.rejects(generateQuestionStudioQuestions({ engineId: "quant-v4", packageId: "ALGEBRA", canonicalProblemId: "ALG-CP-015", questionLanguageId: "ALG-QL-050" } as any));
});
