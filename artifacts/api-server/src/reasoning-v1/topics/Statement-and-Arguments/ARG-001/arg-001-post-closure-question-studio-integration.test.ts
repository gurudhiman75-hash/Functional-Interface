import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter.ts";
import { ARG_001_EXAM_V2_AUTHORITY } from "./exam-v2/arg-v2-question-studio.ts";
import { ARG_V2_QL_IDS } from "./exam-v2/arg-v2-render.ts";
import {
  ARG_001_STANDARD_ADAPTER_AUTHORITY,
  ARG_001_STANDARD_PACKAGE_ID,
  ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE,
} from "./question-studio-integration.ts";

// Question Studio serves ARG-001 from the exam-v2 bank (exam-v2/arg-v2-render.ts).
// Every question stays review-only until it has been reviewed.
const packages = reasoningV1QuestionStudioAdapter.listPackages();
const argPackages = packages.filter((pkg) => pkg.packageId === ARG_001_STANDARD_PACKAGE_ID);
assert.equal(argPackages.length, 1, "ARG-001 must be exposed exactly once by the standard reasoning adapter");
const listed = argPackages[0]!;
assert.equal(listed.engineId, "reasoning-v1");
assert.deepEqual(listed.cpIds, [...ARG_V2_QL_IDS]);
assert.deepEqual(listed.supportedLanguages, ["en", "hi", "pa"]);
assert.equal(listed.lifecycleStage, "REVIEW_ONLY");
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.questionBankWritable, false);
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.testEligible, false);
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.mockTestEligible, false);
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.publiclyPublishable, false);
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.metadata?.examV2Authority, ARG_001_EXAM_V2_AUTHORITY);
assert.equal(ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE.metadata?.registrationAuthorityId, ARG_001_STANDARD_ADAPTER_AUTHORITY);

async function proveBatch(request: Parameters<typeof reasoningV1QuestionStudioAdapter.generate>[0], expected: {
  count: number;
  qlId?: string;
  language: string;
  formId?: string;
  optionCount?: 4 | 5;
}) {
  const result = await reasoningV1QuestionStudioAdapter.generate(request);
  assert.equal(result.questions.length, expected.count);
  assert.equal(result.generationContext?.engineId, "reasoning-v1");
  assert.equal(result.generationContext?.packageId, "ARG-001");
  assert.equal(result.generationContext?.questionBankWritable, false);
  assert.equal(result.generationContext?.testEligible, false);
  assert.equal(result.generationContext?.publiclyPublishable, false);
  assert.equal(new Set(result.questions.map((question) => question.sourceAuthorityId)).size, expected.count);

  for (const raw of result.questions) {
    const question = raw as Readonly<Record<string, any>>;
    if (expected.qlId) assert.equal(question.qlId, expected.qlId);
    assert.ok((ARG_V2_QL_IDS as readonly string[]).includes(question.qlId));
    assert.equal(question.cpId, question.qlId);
    assert.equal(question.language, expected.language);
    assert.equal(question.lifecycleStage, "REVIEW_ONLY");
    assert.equal(question.reviewOnly, true);
    assert.equal(question.questionBankWritable, false);
    assert.equal(question.testEligible, false);
    assert.equal(question.mockTestEligible, false);
    assert.equal(question.publiclyPublishable, false);
    if (expected.formId) assert.equal(question.format, expected.formId);
    const optionCount = question.options.length;
    if (expected.optionCount) assert.equal(optionCount, expected.optionCount);
    else assert.ok(optionCount === 4 || optionCount === 5);
    assert.ok(Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < optionCount);
    assert.ok(String(question.explanation).trim().length > 0);
  }
  return result;
}

await proveBatch({
  packageId: "ARG-001",
  canonicalProblemId: "ARG-QL-001",
  language: "en",
  count: 3,
  seed: "arg-standard-core",
}, { count: 3, qlId: "ARG-QL-001", language: "en" });

await proveBatch({
  packageId: "ARG-001",
  canonicalProblemId: "ARG-QL-006",
  examProfile: "BANKING_COMBO_3X5",
  language: "pa",
  count: 3,
  seed: "arg-standard-banking-combo",
}, { count: 3, qlId: "ARG-QL-006", language: "pa", formId: "ARG_THREE_BANK", optionCount: 5 });

// SSC and state papers print four options; banking papers print five.
await proveBatch({
  packageId: "ARG-001",
  exam: "Punjab PSSSB",
  language: "hi",
  count: 6,
  seed: "arg-standard-punjab",
}, { count: 6, language: "hi", optionCount: 4 });

await proveBatch({
  packageId: "ARG-001",
  exam: "IBPS PO",
  language: "en",
  count: 6,
  seed: "arg-standard-ibps",
}, { count: 6, language: "en", optionCount: 5 });

await assert.rejects(
  () => reasoningV1QuestionStudioAdapter.generate({
    packageId: "ARG-001",
    canonicalProblemId: "ARG-QL-999",
    language: "en",
    count: 1,
  }),
  /Unknown ARG-001 selector/i,
);

console.log(JSON.stringify({
  status: "PASS_ARG_001_STANDARD_QUESTION_STUDIO_EXAM_V2",
  packageId: ARG_001_STANDARD_PACKAGE_ID,
  examV2Authority: ARG_001_EXAM_V2_AUTHORITY,
  packageCountInReasoningAdapter: argPackages.length,
  qlIds: ARG_V2_QL_IDS,
  lifecycle: "REVIEW_ONLY",
}, null, 2));
