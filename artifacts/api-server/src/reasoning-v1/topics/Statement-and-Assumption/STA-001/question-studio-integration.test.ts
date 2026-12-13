import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const reasoningRegistry = await import("../../../question-studio-review-registry.ts");
const sharedGenerationEngine = await import("../../../../question-studio/shared-generation-engine.ts");
const {
  listReasoningV1QuestionStudioReviewPackages,
  persistReasoningV1QuestionStudioReview,
  previewReasoningV1QuestionStudioReview,
} = reasoningRegistry;
const {
  generateQuestion: generateSharedQuestionStudioQuestion,
  isSta001QuestionStudioRequest,
  listQuestionStudioPackages,
} = sharedGenerationEngine;

import { buildSta001QuestionStudioPayload } from "./question-studio-payload.ts";
import {
  STA_001_HISTORICAL_PERMANENT_QL_IDS,
  STA_001_QUESTION_STUDIO_RELEASE_FREEZE,
  STA_001_QUESTION_STUDIO_REVIEW_AUTHORITY,
  STA_001_QUESTION_STUDIO_REVIEW_PACKAGE,
  previewSta001QuestionStudioReview,
} from "./question-studio-review.ts";

function source(...relativePaths: readonly string[]): string {
  for (const relativePath of relativePaths) {
    const candidate = resolve(process.cwd(), relativePath);
    if (existsSync(candidate)) return readFileSync(candidate, "utf8");
  }
  throw new Error(`Unable to locate required source file from cwd ${process.cwd()}: ${relativePaths.join(", ")}`);
}

function assertReviewOnly(payload: Record<string, any>) {
  assert.equal(payload.packageId, "STA-001");
  assert.equal(payload.questionStudioRegistrationStatus, "REGISTERED_REVIEW_ONLY");
  assert.equal(payload.questionStudioStagingStatus, "REVIEW_QUEUE_ENABLED");
  assert.equal(payload.questionBankStatus, "NOT_STORED");
  assert.equal(payload.questionBankWritable, false);
  assert.equal(payload.testEligibility, "INELIGIBLE");
  assert.equal(payload.testEligible, false);
  assert.equal(payload.mockTestEligible, false);
  assert.equal(payload.publiclyPublishable, false);
  assert.equal(payload.automaticStudentPublication, false);
  assert.equal(payload.manualApprovalRequired, true);
  assert.equal(payload.generationContext.persistenceAllowed, false);
}

assert.ok(listReasoningV1QuestionStudioReviewPackages().some((entry: any) => entry.packageId === "STA-001"));
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.questionStudioVisible, true);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.reviewOnly, true);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.permanentQlCount, 6);
assert.deepEqual(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.permanentQlIds, [
  "STA-QL-001", "STA-QL-002", "STA-QL-003", "STA-QL-004", "STA-QL-005", "STA-QL-006",
]);
assert.deepEqual(STA_001_HISTORICAL_PERMANENT_QL_IDS, [
  "STA-QL-001", "STA-QL-002", "STA-QL-003", "STA-QL-004",
]);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.candidateQlCount, 6);
assert.deepEqual(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.candidateQlIds, [
  "STA-QL-001", "STA-QL-002", "STA-QL-003", "STA-QL-004", "STA-QL-005", "STA-QL-006",
]);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.checkpointCount, 4);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.presentationProfiles.length, 9);
assert.deepEqual(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.supportedLanguages, ["en", "hi", "pa"]);
assert.deepEqual(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.supportedDifficulties, ["Easy", "Medium", "Hard"]);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.multilingualChapterFrozen, true);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.questionBankWritable, false);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.testEligible, false);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.mockTestEligible, false);
assert.equal(STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.publiclyPublishable, false);

assert.equal(isSta001QuestionStudioRequest({ packageId: "STA-001" }), true);
assert.equal(isSta001QuestionStudioRequest({ canonicalProblemId: "STA-QL-006" }), true);
assert.equal(isSta001QuestionStudioRequest({ cpId: "STA-CP-004" }), true);
assert.equal(isSta001QuestionStudioRequest({ packageId: "WOR-001" }), false);

for (const qlId of STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.candidateQlIds) {
  const seed = `sta-v4-1-integration:${qlId}`;
  const byLanguage = Object.fromEntries((["en", "hi", "pa"] as const).map((language) => [language, previewSta001QuestionStudioReview({
    language,
    qlId,
    profileId: "BANK_3X5",
    count: 4,
    seed,
  }).questions]));
  for (let index = 0; index < 4; index += 1) {
    const en = byLanguage.en![index]!;
    assert.equal(en.candidateQlId, qlId);
    assert.equal(en.permanentQlId, qlId);
    assert.equal(en.validation.valid, true);
    assert.equal(en.validation.crossLanguageSemanticParity, true);
    assert.equal(en.validation.antiCueV4, true);
    assert.equal(en.validation.multilingualFrozen, true);
    assertReviewOnly(buildSta001QuestionStudioPayload(en) as Record<string, any>);
    for (const language of ["hi", "pa"] as const) {
      const translated = byLanguage[language]![index]!;
      assert.equal(translated.canonicalItemId, en.canonicalItemId);
      assert.equal(translated.contentFingerprint, en.contentFingerprint);
      assert.deepEqual(translated.candidates.map((candidate) => candidate.candidateId), en.candidates.map((candidate) => candidate.candidateId));
      assert.deepEqual(translated.answerSet, en.answerSet);
      assert.equal(translated.source.freezeId, STA_001_QUESTION_STUDIO_RELEASE_FREEZE);
      assert.equal(translated.integrationAuthority, STA_001_QUESTION_STUDIO_REVIEW_AUTHORITY);
      if (language === "hi") assert.match(`${translated.instruction} ${translated.statement}`, /[\u0900-\u097F]/u);
      if (language === "pa") assert.match(`${translated.instruction} ${translated.statement}`, /[\u0A00-\u0A7F]/u);
    }
  }
}

const registryPreview = previewReasoningV1QuestionStudioReview({
  packageId: "STA-001",
  language: "pa",
  qlId: "STA-QL-005",
  profileId: "SSC_2X4",
  count: 1,
  seed: "sta-v4-1-registry-preview",
});
assert.equal(registryPreview.questions[0]?.candidateQlId, "STA-QL-005");
assert.equal(registryPreview.questions[0]?.permanentQlId, "STA-QL-005");
assert.equal(registryPreview.questions[0]?.validation.multilingualFrozen, true);
assert.throws(
  () => persistReasoningV1QuestionStudioReview({ packageId: "STA-001", language: "en", qlId: "STA-QL-001" }),
  /review only.*delivery remains locked|Question Bank\/test\/mock\/public delivery remains locked/u,
);

for (const profile of STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.presentationProfiles) {
  const preview = previewSta001QuestionStudioReview({ language: "en", profileId: profile.profileId, count: 1, seed: `sta-v4-1-profile:${profile.profileId}` });
  assert.equal(preview.questions[0]?.presentationProfile, profile.profileId);
}

// Question Studio now lists and serves the exam-v2 package; the frozen v4.1
// review package above stays checked for its own proofs.
const cockpit = listQuestionStudioPackages().find((entry: any) => entry.packageId === "STA-001") as any;
assert.ok(cockpit);
assert.equal(cockpit.examV2Authority, "STA_001_EXAM_V2");
assert.equal(cockpit.reviewStatus, "EXAM_V2_REVIEW_REQUIRED");
assert.equal(cockpit.permanentQlCount, 9);
assert.deepEqual(cockpit.permanentQlIds, [
  "STA-QL-001", "STA-QL-002", "STA-QL-003", "STA-QL-004", "STA-QL-005", "STA-QL-006", "STA-QL-007", "STA-QL-008", "STA-QL-009",
]);
assert.deepEqual(cockpit.cpIds, ["STA-CP-001", "STA-CP-002", "STA-CP-003", "STA-CP-004", "STA-CP-005", "STA-CP-006"]);
assert.equal(cockpit.presentationProfiles.length, 10);
assert.deepEqual(cockpit.supportedLanguages, ["en", "hi", "pa"]);
assert.equal(cockpit.questionBankWritable, false);
assert.equal(cockpit.testEligible, false);
assert.equal(cockpit.mockTestEligible, false);
assert.equal(cockpit.publiclyPublishable, false);
for (const legacyProfile of STA_001_QUESTION_STUDIO_REVIEW_PACKAGE.presentationProfiles) {
  assert.ok(cockpit.metadata.legacyProfileSelectors.includes(legacyProfile.profileId));
}

function assertExamV2ReviewOnly(raw: Record<string, any>) {
  assert.equal(raw.packageId, "STA-001");
  assert.equal(raw.integrationAuthority, "STA_001_EXAM_V2");
  assert.equal(raw.questionBankStatus, "NOT_STORED");
  assert.equal(raw.questionBankWritable, false);
  assert.equal(raw.testEligible, false);
  assert.equal(raw.mockTestEligible, false);
  assert.equal(raw.publiclyPublishable, false);
  assert.equal(raw.automaticStudentPublication, false);
  assert.equal(raw.manualApprovalRequired, true);
  assert.ok(raw.correctIndex >= 0 && raw.correctIndex < raw.options.length);
}

for (const qlId of ["STA-QL-001", "STA-QL-005", "STA-QL-006", "STA-QL-009"] as const) {
  const generated = await generateSharedQuestionStudioQuestion({
    packageId: "STA-001",
    canonicalProblemId: qlId,
    language: "en",
    count: 3,
    seed: `sta-v4-1-shared:${qlId}`,
  }) as any;
  assert.equal(generated.questions.length, 3);
  for (const raw of generated.questions as Array<Record<string, any>>) {
    assert.equal(raw.qlId, qlId);
    assertExamV2ReviewOnly(raw);
  }
}

for (const legacyProfile of ["SSC_2X4", "BANK_3X5", "BANK_5X5"] as const) {
  const generated = await generateSharedQuestionStudioQuestion({ packageId: "STA-001", patternId: legacyProfile, language: "pa", count: 2, seed: `sta-v4-1-legacy-profile:${legacyProfile}` }) as any;
  for (const raw of generated.questions as Array<Record<string, any>>) {
    assert.equal(raw.options.length, legacyProfile.startsWith("SSC") ? 4 : 5);
    assert.match(raw.stem, /[\u0A00-\u0A7F]/u);
  }
}

for (const cpId of ["STA-CP-001", "STA-CP-002", "STA-CP-003", "STA-CP-004"] as const) {
  const generated = await generateSharedQuestionStudioQuestion({ packageId: "STA-001", cpId, language: "en", count: 3, seed: `sta-v4-1-${cpId}` }) as any;
  assert.equal(generated.questions.length, 3);
  assert.ok(generated.questions.every((entry: any) => entry.legacyCheckpointId === cpId));
}

const routeSource = source(
  "src/routes/admin-question-studio-average.ts",
  "artifacts/api-server/src/routes/admin-question-studio-average.ts",
);
assert.ok(routeSource.includes("isSta001QuestionStudioRequest"));
assert.ok(routeSource.includes("reasoning-v1-sta-001"));
const panelSource = source(
  "../admin-app/src/pages/content/QuestionStudioStatementAssumptionReviewPanel.tsx",
  "artifacts/admin-app/src/pages/content/QuestionStudioStatementAssumptionReviewPanel.tsx",
);
for (const marker of ["STA-QL-005", "STA-QL-006", "BANK_5X5", "PUNJAB_3X4", "canonicalProblemId: qlId", "patternId: selectedProfile"]) {
  assert.ok(panelSource.includes(marker), `STA V4.1 admin panel missing marker: ${marker}`);
}

console.log("PASS_STA_001_QUESTION_STUDIO_INTEGRATION_V4_1");
console.log(`authority ${STA_001_QUESTION_STUDIO_REVIEW_AUTHORITY}`);
console.log(`release state ${STA_001_QUESTION_STUDIO_RELEASE_FREEZE}`);
console.log("4 historical permanent QLs / 6 V4.1 candidate QLs / 4 checkpoints / 9 profiles / EN-HI-PA semantic identity / delivery locked");
