import { strict as assert } from "node:assert";
import { getGeneratedItemApprovalDisposition } from "../../lib/admin-question-studio-approval-policy";
import { getGeneratedQuestionBankEligibilityIssue, normalizeGeneratedQuestionPayload } from "../../lib/admin-question-conversion";
import { GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1 } from "./geo-loc-001-internal-test-activation-v1";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import {
  GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1,
  GEO_LOC_001_QUESTION_STUDIO_PACKAGE_V1,
  isGeoLoc001QuestionStudioRequestV1,
  knowledgeV1GeoLoc001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-loc-001-adapter-v1";

assert.equal(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.length, 648);
assert.equal(new Set(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.map(q => q.qlId)).size, 108);
assert.equal(new Set(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.map(q => q.cpId)).size, 12);
const pkg = GEO_LOC_001_QUESTION_STUDIO_PACKAGE_V1;
assert.equal(pkg.questionBankWritable, true);
assert.equal(pkg.questionBankAcceptanceMode, "FULL_RELEASE");
assert.equal(pkg.questionBankAcceptanceAuthority, GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1.authorityId);
assert.equal(pkg.manualApprovalRequired, true);
assert.equal(pkg.testEligibility, "ELIGIBLE");
assert.equal(pkg.testEligible, true);
assert.equal(pkg.mockTestEligible, true);
assert.equal(pkg.publiclyPublishable, true);
assert.equal(pkg.automaticStudentPublication, false);
assert.equal(pkg.productionReleaseAuthorized, false);
assert.equal(GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1.authorization.contentMutationAuthorized, false);
assert.equal(isGeoLoc001QuestionStudioRequestV1({packageId:"GEO-LOC-001"}), true);

const req = { packageId: "GEO-LOC-001", language: "en" as const, count: 8, seed: "geo-loc-001-test" };
const a = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate(req);
const b = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate(req);
assert.deepEqual(a, b);
assert.equal(a.questions.length, 8);
assert.equal(new Set(a.questions.map(q => q.questionId)).size, 8);
assert.equal(a.questions.every(q => q.registrationStatus === "REGISTERED_INTERNAL_TEST_ELIGIBLE"), true);
assert.equal(a.questions.every(q => q.runtimeRegistered === true), true);
assert.equal(a.questions.every(q => q.readOnly === true), true);
const question = a.questions[0]!;
assert.equal(getGeneratedItemApprovalDisposition(question).mode, "question_bank");
assert.equal(getGeneratedQuestionBankEligibilityIssue(question), null);
const normalized = normalizeGeneratedQuestionPayload(question as Record<string, unknown>, {
  itemId: "geo-loc-internal-test-contract",
  generationRunCode: "GEO-LOC-INTERNAL-TEST-CONTRACT",
});
const generation = normalized.answerModel.generation as Record<string, unknown>;
assert.equal(generation.packageId, "GEO-LOC-001");
assert.equal(generation.questionBankAcceptanceMode, "FULL_RELEASE");
assert.equal(generation.questionBankAcceptanceAuthority, GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1.authorityId);
assert.equal(generation.testEligibility, "ELIGIBLE");
assert.equal(generation.testEligible, true);
assert.equal(generation.publiclyPublishable, true);
assert.equal(generation.automaticStudentPublication, false);
assert.equal(generation.productionReleaseAuthorized, false);

const composite = await knowledgeV1QuestionStudioAdapter.generate({...req, count: 4});
assert.equal(composite.questions.every(q => q.packageId === "GEO-LOC-001"), true);

const first = GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1[0]!;
const ql = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate({...req, patternId:first.qlId, count:2});
assert.equal(ql.questions.every(q => q.qlId === first.qlId), true);
const cp = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate({...req, canonicalProblemId:first.cpId, count:2});
assert.equal(cp.questions.every(q => q.cpId === first.cpId), true);
const hard = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate({...req, difficulty:"Hard", count:4});
assert.equal(hard.questions.every(q => q.difficulty === "Hard"), true);
for (const language of ["hi", "pa"] as const) {
  const localized = await knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate({...req, language});
  assert.equal(localized.questions.length, req.count);
  assert.equal(localized.questions.every(q => q.language === language), true);
}
