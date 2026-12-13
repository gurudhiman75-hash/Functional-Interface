import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter.ts";
import { VEN_001_QUESTION_STUDIO_PACKAGE_ID } from "./question-studio-integration.ts";
import { VEN_001_EXAM_CP_IDS, VEN_001_EXAM_DIFFICULTIES } from "./exam-v2/index.ts";

// Question Studio integration for the exam-standard VEN-001 generator (exam-v2).

const packageDefinition = reasoningV1QuestionStudioAdapter
  .listPackages()
  .find((item) => item.packageId === VEN_001_QUESTION_STUDIO_PACKAGE_ID);
assert.ok(packageDefinition, "VEN-001 should be discoverable through the Question Studio package registry");
assert.equal(packageDefinition.engineId, "reasoning-v1");
assert.equal(packageDefinition.enabled, true);
assert.deepEqual(packageDefinition.supportedLanguages, ["en", "hi", "pa"]);
assert.equal(packageDefinition.questionBankWritable, false);
assert.equal(packageDefinition.difficultyFilterSupported, true);
assert.equal(packageDefinition.testEligible, false);
assert.equal(packageDefinition.mockTestEligible, false);
assert.equal(packageDefinition.publiclyPublishable, false);
assert.equal(packageDefinition.metadata.reviewStatus, "USER_SIGNED_OFF_TRILINGUAL_REVIEW");
assert.equal(packageDefinition.metadata.examStandard, "VEN_001_EXAM_V2");
for (const cp of VEN_001_EXAM_CP_IDS) {
  assert.ok(packageDefinition.cpIds!.includes(cp), `${cp} must be listed on the package`);
  assert.ok((packageDefinition.metadata.cpTitles as Record<string, string>)[cp], `${cp} needs a title`);
}

function checkCommon(item: any, language: "en" | "hi" | "pa") {
  assert.equal(item.language, language);
  assert.equal(item.options?.length, 4);
  assert.equal(new Set(item.options).size, 4, "options must be distinct");
  assert.equal(item.validation.exactlyOneCorrect, true);
  assert.equal(item.validation.distinctOptions, true);
  assert.equal(item.canonicalAnswer, item.options[item.correctIndex]);
  assert.equal(item.reviewOnly, true);
  assert.equal(item.reviewStatus, "USER_SIGNED_OFF_TRILINGUAL_REVIEW");
  assert.equal(item.questionBankWritable, false);
  assert.equal(item.testEligible, false);
  assert.equal(item.mockTestEligible, false);
  assert.equal(item.publiclyPublishable, false);
  assert.equal(item.productionReleaseAuthorized, false);
  assert.equal(item.semanticMetadata.examStandard, "VEN_001_EXAM_V2");
  assert.ok(/^VEN-QL-\d{3}$/.test(item.qlId));
  assert.ok(String(item.stem).length > 20);
  const lines = String(item.explanation).trim().split("\n");
  assert.ok(lines.length >= 2, "explanation must show working, not just the answer");
  assert.ok(lines.at(-1)!.includes(String(item.canonicalAnswer).split("\n")[0]!) || lines.at(-1)!.includes(String.fromCharCode(65 + item.correctIndex)),
    "the last explanation line must name the answer");
  if (language !== "en") {
    const latin = `${item.stem}\n${item.explanation}\n${item.options.join("\n")}`.replace(/\b[PQRABCD]\b/g, "");
    assert.doesNotMatch(latin, /[A-Za-z]{2,}/, `${language} text must not contain English words`);
  }
}

// Default request (no checkpoint): mixed CP003, deterministic, same structure in every language.
let signature: unknown;
for (const language of ["en", "hi", "pa"] as const) {
  const request = { packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, language, count: 6, seed: "ven001-integration-proof" };
  const result = await reasoningV1QuestionStudioAdapter.generate(request);
  const repeated = await reasoningV1QuestionStudioAdapter.generate(request);
  assert.equal(result.questions.length, 6);
  assert.deepEqual(result.questions.map((q) => q.questionId), repeated.questions.map((q) => q.questionId));
  const sig = result.questions.map((q: any) => [q.cpId, q.questionOperation, q.semanticMetadata.topologyId, q.correctIndex]);
  if (language === "en") signature = sig;
  else assert.deepEqual(sig, signature, `${language} must keep the same questions and answer positions`);
  for (const q of result.questions as any[]) {
    assert.equal(q.cpId, "VEN-CP003");
    checkCommon(q, language);
  }
}

// Every checkpoint at every difficulty it supports, in all three languages.
for (const cp of VEN_001_EXAM_CP_IDS) {
  for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
    for (const language of ["en", "hi", "pa"] as const) {
      const request = {
        packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, patternId: cp, difficulty, language, count: 5,
        seed: `ven001-integration:${cp}:${difficulty}`,
      };
      if (!VEN_001_EXAM_DIFFICULTIES[cp].includes(difficulty)) {
        await assert.rejects(() => reasoningV1QuestionStudioAdapter.generate(request), /no (supported )?(Easy|Medium|Hard)/);
        continue;
      }
      const batch = await reasoningV1QuestionStudioAdapter.generate(request);
      assert.equal(batch.questions.length, 5);
      assert.equal(new Set(batch.questions.map((q: any) => q.stem + q.options.join("|"))).size, 5, `${cp} ${difficulty} repeats a question`);
      for (const q of batch.questions as any[]) {
        assert.equal(q.cpId, cp);
        assert.equal(q.difficulty, difficulty);
        checkCommon(q, language);
      }
    }
  }
}

// CP003 direct: unlabelled diagram options. CP003 reverse: one diagram, options are class sets.
const direct = await reasoningV1QuestionStudioAdapter.generate({
  packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, patternId: "VEN-CP003-DIRECT", count: 4, language: "en", seed: "ven001-direct",
});
for (const q of direct.questions as any[]) {
  assert.equal(q.questionOperation, "CATEGORIES_TO_DIAGRAM");
  assert.equal(q.optionSvgs.length, 4);
  assert.equal(q.stimulusSvgs, undefined);
  assert.match(q.stem, /^Select the Venn diagram that best represents the relationship between the following classes\./);
}
const reverse = await reasoningV1QuestionStudioAdapter.generate({
  packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, patternId: "VEN-CP003-REVERSE", count: 4, language: "en", seed: "ven001-reverse",
});
for (const q of reverse.questions as any[]) {
  assert.equal(q.questionOperation, "DIAGRAM_TO_CATEGORIES");
  assert.equal(q.stimulusSvgs.length, 1);
  assert.equal(q.optionSvgs, undefined);
  assert.ok(q.explanation.trim().split("\n").at(-1).includes(q.canonicalAnswer));
}

// Old canonical-problem ids are accepted and simply ignored.
const legacyId = await reasoningV1QuestionStudioAdapter.generate({
  packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, patternId: "VEN-CP003-DIRECT",
  canonicalProblemId: "VEN-AUTH-001-SPARROW-BIRD-ANIMAL", count: 1, language: "hi", seed: "ven001-legacy-id",
});
assert.equal(legacyId.questions.length, 1);

await assert.rejects(
  () => reasoningV1QuestionStudioAdapter.generate({ packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, runtimeMode: "production" }),
  /review-only/,
);
await assert.rejects(
  () => reasoningV1QuestionStudioAdapter.generate({ packageId: VEN_001_QUESTION_STUDIO_PACKAGE_ID, count: 51 }),
  /between 1 and 50/,
);
console.log("PASS_VEN_001_QUESTION_STUDIO_EXAM_INTEGRATION");
