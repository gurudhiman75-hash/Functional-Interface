import { strict as assert } from "node:assert";

import {
  assertGeneratedQuestionBankEligible,
  getGeneratedQuestionBankEligibilityIssue,
  normalizeGeneratedQuestionPayload,
} from "../../lib/admin-question-conversion";
import { PGK_001_FULL_RELEASE_AUTHORITY_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-full-question-studio-release-v1";
import { applyPgkEditorialV1, PGK_001_EDITORIAL_CORRECTIONS_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-editorial-corrections-v1";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import {
  PGK_001_ENGLISH_FREEZE_AUTHORITY_V1,
  PGK_001_QUESTION_STUDIO_CORPUS_V1,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1,
  PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1,
  PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1,
  PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
  PGK_001_PRODUCTION_PACKAGE_V1,
  isPgk001QuestionStudioRequestV1,
  knowledgeV1Pgk001QuestionStudioAdapterV1,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  PGK_001_MATCH_FOLLOWING_REGISTRATION_AUTHORITY_V1,
  PGK_001_MATCH_FOLLOWING_PRODUCTION_PACKAGE_V1,
  isPgk001MatchFollowingQuestionStudioRequestV1,
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1,
} from "./knowledge-v1-pgk001-match-following-adapter-v1";

const pkg = PGK_001_PRODUCTION_PACKAGE_V1;

assert.equal(pkg.packageId, "PGK-001");
assert.equal(pkg.engineId, "knowledge-v1");
assert.equal(pkg.subject, "Static GK");
assert.equal(pkg.topic, "Punjab GK");
assert.equal(pkg.subtopic, "Complete Chapter");
assert.equal(pkg.enabled, true);
// Full-release authority predates the staged lifecycle; permissions below remain authoritative.
assert.equal(pkg.lifecycleStage, undefined);
assert.equal(pkg.lifecycleId, undefined);
assert.equal(pkg.questionBankWritable, true);
assert.equal(pkg.testEligible, true);
assert.equal(pkg.mockTestEligible, true);
assert.equal(pkg.publiclyPublishable, true);
assert.equal(pkg.automaticStudentPublication, false);
assert.equal(pkg.questionBankAcceptanceMode, "FULL_RELEASE");
assert.equal(pkg.questionBankAcceptanceAuthority, PGK_001_FULL_RELEASE_AUTHORITY_V1);
assert.equal(pkg.testEligibility, "ELIGIBLE");
assert.equal(pkg.metadata?.runtimeMode, "CANONICAL_REVIEW");
assert.equal(pkg.metadata?.reviewStatus, "APPROVED_EDITORIAL_CANONICAL");
assert.equal(pkg.metadata?.manualQuestionPublicationRequired, true);
assert.equal(pkg.metadata?.publicReleaseAuthorized, true);
assert.equal(pkg.metadata?.studentDeliveryAuthorized, true);
assert.equal(pkg.metadata?.currentScopeClosed, true);
assert.equal(pkg.metadata?.futureCodeCheckpointRequiredForCurrentScope, false);
assert.equal(pkg.productionReleaseAuthorized, true);
assert.deepEqual(pkg.supportedLanguages, ["en", "hi", "pa"]);
assert.deepEqual(pkg.supportedDifficulties, ["Easy", "Medium", "Hard"]);
assert.equal(pkg.cpIds?.length, 26);
assert.equal(new Set(pkg.cpIds).size, 26);
assert.equal(pkg.metadata?.cpCount, 26);
assert.equal(pkg.metadata?.qlCount, 182);
assert.equal(pkg.metadata?.englishQuestionCount, 2988);
assert.equal(pkg.metadata?.hindiQuestionCount, 2988);
assert.equal(pkg.metadata?.punjabiQuestionCount, 2988);
assert.equal(pkg.metadata?.multilingualReviewSurfaceCount, 8964);
assert.equal(pkg.metadata?.districtsQuestionCount, 129);
assert.equal(pkg.metadata?.sportsQuestionCount, 103);
assert.equal(pkg.metadata?.festivalsQuestionCount, 142);
assert.equal(pkg.metadata?.cultureQuestionCount, 279);
assert.equal(pkg.metadata?.languageQuestionCount, 86);
assert.equal(pkg.metadata?.literatureQuestionCount, 164);
assert.equal(pkg.metadata?.polityQuestionCount, 102);
assert.equal(pkg.metadata?.censusQuestionCount, 79);
assert.equal(pkg.metadata?.partitionQuestionCount, 136);
assert.equal(pkg.metadata?.reformQuestionCount, 227);
assert.equal(pkg.metadata?.warsQuestionCount, 103);
assert.equal(pkg.metadata?.ranjitQuestionCount, 118);
assert.equal(pkg.metadata?.mislQuestionCount, 105);
assert.equal(pkg.metadata?.bandaQuestionCount, 95);
assert.equal(pkg.metadata?.guruQuestionCount, 405);
assert.equal(pkg.metadata?.medievalQuestionCount, 259);
assert.equal(pkg.metadata?.englishFreezeAuthorityId, PGK_001_ENGLISH_FREEZE_AUTHORITY_V1);
assert.equal(pkg.metadata?.multilingualLocalizationComplete, true);
assert.equal(pkg.metadata?.frozenPayloadsPerPermanentQl, 6);
assert.equal(pkg.metadata?.registrationAuthorityId, PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1);

assert.equal(PGK_001_QUESTION_STUDIO_CORPUS_V1.length, 1092);
assert.equal(new Set(PGK_001_QUESTION_STUDIO_CORPUS_V1.map((q) => q.questionId)).size, 1092);
assert.equal(PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1.length, 1092);
assert.equal(PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1.length, 1092);
assert.equal(new Set(PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1.map((q) => q.questionId)).size, 1092);
assert.equal(new Set(PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1.map((q) => q.questionId)).size, 1092);

const englishById = new Map(PGK_001_QUESTION_STUDIO_CORPUS_V1.map((q) => [q.questionId, q]));
for (const [locale, corpus] of [
  ["hi", PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1],
  ["pa", PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1],
] as const) {
  const localizedQlCounts = new Map<string, number>();
  for (const q of corpus) {
    const english = englishById.get(q.englishQuestionId);
    assert.ok(english, `${q.questionId}: English identity missing`);
    assert.equal(q.questionId, `${english.questionId}-${locale.toUpperCase()}`);
    assert.equal(q.cpId, english.cpId);
    assert.equal(q.qlId, english.qlId);
    assert.equal(q.difficulty, english.difficulty);
    assert.equal(q.correctIndex, english.correctIndex);
    assert.deepEqual(q.sourceIds, english.sourceIds);
    assert.deepEqual(q.sourceFactIds, english.sourceFactIds);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
    assert.ok(q.stem.trim().length > 0);
    assert.ok(q.explanation.trim().length > 0);
    localizedQlCounts.set(q.qlId, (localizedQlCounts.get(q.qlId) ?? 0) + 1);
  }
  assert.equal(localizedQlCounts.size, 182);
  for (const [qlId, count] of localizedQlCounts) {
    assert.equal(count, 6, `${qlId}: expected six ${locale} questions`);
  }
}

function assertFullReleasePayload(payload: any, itemId: string) {
  assert.equal(payload.runtimeMode, "CANONICAL_REVIEW");
  assert.equal(payload.reviewStatus, "APPROVED_EDITORIAL_CANONICAL");
  assert.equal(payload.questionBankStatus, "READY_FOR_STORAGE");
  assert.equal(payload.questionBankWritable, true);
  assert.equal(payload.questionBankAcceptanceMode, "FULL_RELEASE");
  assert.equal(payload.questionBankAcceptanceAuthority, PGK_001_FULL_RELEASE_AUTHORITY_V1);
  assert.equal(payload.testEligibility, "ELIGIBLE");
  assert.equal(payload.testEligible, true);
  assert.equal(payload.mockTestEligible, true);
  assert.equal(payload.publiclyPublishable, true);
  assert.equal(payload.productionReleaseAuthorized, true);
  assert.equal(payload.manualApprovalRequired, true);
  assert.equal(payload.automaticStudentPublication, false);
  assert.equal(getGeneratedQuestionBankEligibilityIssue(payload), null);
  assertGeneratedQuestionBankEligible(payload);
  const normalized = normalizeGeneratedQuestionPayload(payload, {
    itemId,
    generationRunCode: "PGK-001-FULL-RELEASE-PROOF",
  });
  assert.equal(normalized.options.length, 4);
  assert.equal(normalized.correctIndex, payload.correctIndex);
}

const cpCounts = new Map<string, number>();
const qlCounts = new Map<string, number>();
const bannedLearnerWording = /associated with|linked with|known for|best described|the correct answer is|the correct option|the other options|this question tests|with reference to punjab|identify it|review batch|runtimeRegistered|generator|sourceFactIds/i;
const semanticFingerprints = new Map<string, string>();
const exhaustiveAuditErrors: string[] = [];
const genericSourcePlaceholder = /(?:^|[-_])(?:reference|standard-history|generic)(?:$|[-_])/i;
const rejectedFactualOverstatements = /most famous ruler of the Kushan|one of Punjab's oldest secondary-steel|invented the Gurmukhi/i;

function normalizeLearnerText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKC")
    .replace(/\\n/g, " ")
    .replace(/[^a-z0-9%]+/g, " ")
    .replace(/\\s+/g, " ")
    .trim();
}

function countLearnerSentences(value: string) {
  const normalized = value
    .replace(/(\d)\.(\d)/g, "$1__DECIMAL__$2")
    .replace(/\b(?:[A-Z]\.){2,}[A-Z]?\.?/g, (match) => match.replace(/\./g, ""));
  return normalized
    .split(/[.!?]+/)
    .map((part) => part.replace(/__DECIMAL__/g, ".").trim())
    .filter(Boolean)
    .length;
}

for (const q of PGK_001_QUESTION_STUDIO_CORPUS_V1) {
  cpCounts.set(q.cpId, (cpCounts.get(q.cpId) ?? 0) + 1);
  qlCounts.set(q.qlId, (qlCounts.get(q.qlId) ?? 0) + 1);

  assert.equal(q.options.length, 4, `${q.questionId}: four options required`);
  assert.equal(new Set(q.options).size, 4, `${q.questionId}: unique options required`);
  assert.equal(q.options[q.correctIndex], q.canonicalAnswer, `${q.questionId}: answer mismatch`);
  assert.ok(q.stem.trim().length > 0, `${q.questionId}: missing stem`);
  assert.ok(q.explanation.trim().length > 0, `${q.questionId}: missing explanation`);

  if (q.sourceIds.length === 0) exhaustiveAuditErrors.push(`${q.questionId}: missing source provenance`);
  if (q.sourceFactIds.length === 0) exhaustiveAuditErrors.push(`${q.questionId}: missing fact provenance`);
  for (const sourceId of q.sourceIds) {
    if (genericSourcePlaceholder.test(sourceId)) {
      exhaustiveAuditErrors.push(`${q.questionId}: generic source placeholder :: ${sourceId}`);
    }
  }
  if (bannedLearnerWording.test(`${q.stem}\n${q.explanation}`)) {
    exhaustiveAuditErrors.push(`${q.questionId}: banned learner wording :: ${q.stem}`);
  }
  if (rejectedFactualOverstatements.test(`${q.stem}\n${q.explanation}`)) {
    exhaustiveAuditErrors.push(`${q.questionId}: rejected factual overstatement :: ${q.stem}`);
  }
  if (q.stem.length > 420) exhaustiveAuditErrors.push(`${q.questionId}: stem is too long (${q.stem.length})`);
  if (q.explanation.length > 520) exhaustiveAuditErrors.push(`${q.questionId}: explanation is too long (${q.explanation.length})`);

  const explanationSentenceCount = countLearnerSentences(q.explanation);
  if (explanationSentenceCount < 1 || explanationSentenceCount > 3) {
    exhaustiveAuditErrors.push(`${q.questionId}: explanation has ${explanationSentenceCount} sentences`);
  }

  const semanticKey = `${normalizeLearnerText(q.stem)}|${normalizeLearnerText(q.canonicalAnswer)}`;
  const previous = semanticFingerprints.get(semanticKey);
  if (previous) exhaustiveAuditErrors.push(`${q.questionId}: semantic duplicate of ${previous}`);
  else semanticFingerprints.set(semanticKey, q.questionId);

  if (
    /population|literacy|sex ratio|population density|scheduled caste/i.test(q.stem) &&
    q.cpId === "PGK-001-CP-020" &&
    !/2011/i.test(`${q.stem} ${q.explanation}`)
  ) {
    exhaustiveAuditErrors.push(`${q.questionId}: demographic fact is not explicitly Census-2011 versioned`);
  }
}

assert.deepEqual(exhaustiveAuditErrors, [], `Exhaustive PGK audit failures:\n${exhaustiveAuditErrors.join("\n")}`);

assert.equal(cpCounts.size, 26);
assert.equal(qlCounts.size, 182);
for (let cp = 1; cp <= 26; cp += 1) {
  const cpId = `PGK-001-CP-${String(cp).padStart(3, "0")}`;
  const expected = cp === 1 ? 36 : cp === 26 ? 48 : 42;
  assert.equal(cpCounts.get(cpId), expected, `${cpId} question count mismatch`);
}
for (let ql = 1; ql <= 182; ql += 1) {
  const qlId = `PGK-001-QL-${String(ql).padStart(3, "0")}`;
  assert.equal(qlCounts.get(qlId), 6, `${qlId} should expose six frozen questions`);
}

assert.equal(isPgk001QuestionStudioRequestV1({ packageId: "PGK-001" }), true);
assert.equal(
  isPgk001QuestionStudioRequestV1({
    subject: "Static GK",
    topic: "Punjab GK",
    subtopic: "Complete Chapter",
  }),
  true,
);
assert.equal(isPgk001QuestionStudioRequestV1({ packageId: "ECO-001" }), false);

const compositePackages = knowledgeV1QuestionStudioAdapter.listPackages();
assert.equal(compositePackages.some((p) => p.packageId === "PGK-001"), true);
assert.equal(new Set(compositePackages.map((p) => p.packageId)).size, compositePackages.length);

const request = {
  packageId: "PGK-001",
  language: "en" as const,
  difficulty: "Mixed" as const,
  count: 30,
  seed: "pgk001-integration-contract",
};
const first = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate(request);
const replay = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate(request);
assert.equal(first.questions.length, 30);
assert.deepEqual(first, replay);
assert.equal(new Set(first.questions.map((q) => q.questionId)).size, 30);
assert.equal(first.generationContext?.questionBankWritable, true);
assert.equal(first.generationContext?.testEligible, true);
assert.equal(first.generationContext?.mockTestEligible, true);
assert.equal(first.generationContext?.publiclyPublishable, true);
assert.equal(first.generationContext?.productionReleaseAuthorized, true);
assert.equal(first.generationContext?.automaticStudentPublication, false);


for (const q of first.questions as any[]) {
  assert.equal(q.packageId, "PGK-001");
  assert.equal(q.language, "en");
  assert.equal(q.registrationStatus, "REGISTERED_PRODUCTION_READY");
  assert.equal(q.registrationAuthorityId, PGK_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1);
  assert.equal(q.authoringReviewApproved, true);
  assert.equal(q.runtimeRegistered, true);
  assert.equal(q.readOnly, false);
  assert.equal(q.productionReleased, true);
  assert.equal(q.questionBankWritable, true);
  assert.equal(q.testEligible, true);
  assert.equal(q.mockTestEligible, true);
  assert.equal(q.publiclyPublishable, true);
  assertFullReleasePayload(q, `pgk-main-${q.questionId}`);
}

const composite = await knowledgeV1QuestionStudioAdapter.generate({
  ...request,
  count: 12,
  seed: "pgk001-composite-route",
});
assert.equal(composite.questions.length, 12);
assert.equal(composite.questions.every((q) => q.packageId === "PGK-001"), true);

const cp004 = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  canonicalProblemId: "PGK-001-CP-004",
  count: 6,
  seed: "cp004-filter",
});
assert.equal(cp004.questions.length, 6);
assert.equal(cp004.questions.every((q) => q.cpId === "PGK-001-CP-004"), true);

const compactCp004 = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  canonicalProblemId: "PGK-001-CP004",
  count: 6,
  seed: "cp004-compact-filter",
});
assert.equal(compactCp004.questions.every((q) => q.cpId === "PGK-001-CP-004"), true);

const ql175 = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  patternId: "PGK-001-QL-175",
  count: 6,
  seed: "ql175-filter",
});
assert.equal(ql175.questions.length, 6);
assert.equal(ql175.questions.every((q) => q.qlId === "PGK-001-QL-175"), true);
assert.equal(ql175.questions.every((q) => q.cpId === "PGK-001-CP-026"), true);

const hard = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  difficulty: "Hard",
  count: 25,
  seed: "hard-filter",
});
assert.equal(hard.questions.every((q) => q.difficulty === "Hard"), true);

await assert.rejects(
  knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    packageId: "PGK-001",
    canonicalProblemId: "PGK-001-CP-001",
    patternId: "PGK-001-QL-021",
  }),
  /Conflicting PGK-001 CP\/QL selectors/i,
);
await assert.rejects(
  knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    packageId: "PGK-001",
    canonicalProblemId: "PGK-001-CP-027",
  }),
  /Unknown PGK-001 selector/i,
);
await assert.rejects(
  knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    packageId: "PGK-001",
    patternId: "PGK-001-QL-183",
  }),
  /Unknown PGK-001 selector/i,
);
const multilingualSeed = "pgk001-multilingual-parity";
const englishParallel = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  language: "en",
  difficulty: "Mixed",
  count: 30,
  seed: multilingualSeed,
});
const hindiParallel = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  language: "hi",
  difficulty: "Mixed",
  count: 30,
  seed: multilingualSeed,
});
const punjabiParallel = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  language: "pa",
  difficulty: "Mixed",
  count: 30,
  seed: multilingualSeed,
});
assert.deepEqual(
  englishParallel.questions.map((q) => q.canonicalProblemId),
  hindiParallel.questions.map((q) => q.canonicalProblemId),
);
assert.deepEqual(
  englishParallel.questions.map((q) => q.canonicalProblemId),
  punjabiParallel.questions.map((q) => q.canonicalProblemId),
);

for (const [language, locale, result] of [
  ["hi", "hi-IN", hindiParallel],
  ["pa", "pa-IN", punjabiParallel],
] as const) {
  assert.equal(result.questions.length, 30);
  for (const q of result.questions as any[]) {
    assert.equal(q.language, language);
    assert.equal(q.locale, locale);
    assert.equal(q.questionLanguageId, q.questionId);
    assert.equal(q.questionId, `${q.canonicalProblemId}-${language.toUpperCase()}`);
    assert.equal(q.multilingualLocalizationApproved, true);
    assert.equal(q.registrationStatus, "REGISTERED_PRODUCTION_READY");
    assert.equal(q.questionBankWritable, true);
    assert.equal(q.testEligible, true);
    assert.equal(q.mockTestEligible, true);
    assert.equal(q.publiclyPublishable, true);
    assertFullReleasePayload(q, `pgk-${language}-${q.questionId}`);
  }
}

const hindiQl175 = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  language: "hi",
  patternId: "PGK-001-QL-175",
  count: 6,
  seed: "ql175-hi-filter",
});
assert.equal(hindiQl175.questions.length, 6);
assert.equal(hindiQl175.questions.every((q) => q.qlId === "PGK-001-QL-175"), true);
assert.equal(hindiQl175.questions.every((q) => q.language === "hi"), true);

const punjabiCp014 = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  packageId: "PGK-001",
  language: "pa",
  canonicalProblemId: "PGK-001-CP-014",
  count: 12,
  seed: "cp014-pa-filter",
});
assert.equal(punjabiCp014.questions.length, 12);
assert.equal(punjabiCp014.questions.every((q) => q.cpId === "PGK-001-CP-014"), true);
assert.equal(punjabiCp014.questions.every((q) => q.language === "pa"), true);

await assert.rejects(
  knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    packageId: "PGK-001",
    language: "bn",
  }),
  /supports English, Hindi and Punjabi/i,
);
await assert.rejects(
  knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    packageId: "PGK-001",
    runtimeMode: "review-only",
  }),
  /only supports CANONICAL_REVIEW runtime/i,
);

const mtfPkg = PGK_001_MATCH_FOLLOWING_PRODUCTION_PACKAGE_V1;
assert.equal(mtfPkg.packageId, "PGK-001-MTF-V1");
assert.equal(mtfPkg.engineId, "knowledge-v1");
assert.equal(mtfPkg.subject, "Static GK");
assert.equal(mtfPkg.topic, "Punjab GK");
assert.equal(mtfPkg.subtopic, "Match the Following");
assert.equal(mtfPkg.enabled, true);
assert.equal(mtfPkg.lifecycleStage, undefined);
assert.equal(mtfPkg.lifecycleId, undefined);
assert.equal(mtfPkg.questionBankWritable, true);
assert.equal(mtfPkg.testEligible, true);
assert.equal(mtfPkg.mockTestEligible, true);
assert.equal(mtfPkg.publiclyPublishable, true);
assert.equal(mtfPkg.automaticStudentPublication, false);
assert.equal(mtfPkg.questionBankAcceptanceMode, "FULL_RELEASE");
assert.equal(mtfPkg.questionBankAcceptanceAuthority, PGK_001_FULL_RELEASE_AUTHORITY_V1);
assert.equal(mtfPkg.testEligibility, "ELIGIBLE");
assert.equal(mtfPkg.metadata?.runtimeMode, "CANONICAL_REVIEW");
assert.equal(mtfPkg.metadata?.reviewStatus, "APPROVED_EDITORIAL_CANONICAL");
assert.equal(mtfPkg.metadata?.manualQuestionPublicationRequired, true);
assert.equal(mtfPkg.metadata?.publicReleaseAuthorized, true);
assert.equal(mtfPkg.metadata?.studentDeliveryAuthorized, true);
assert.equal(mtfPkg.productionReleaseAuthorized, true);
assert.deepEqual(mtfPkg.supportedLanguages, ["en", "hi", "pa"]);
assert.deepEqual(mtfPkg.supportedDifficulties, ["Medium", "Hard"]);
assert.equal(mtfPkg.cpIds.length, 12);
assert.equal(new Set(mtfPkg.cpIds).size, 12);
assert.equal(mtfPkg.metadata?.matchingConceptCount, 24);
assert.equal(mtfPkg.metadata?.reviewSurfaceCount, 72);
assert.equal(mtfPkg.metadata?.frozenCoreQuestionCount, 1092);
assert.equal(mtfPkg.metadata?.frozenCoreModified, false);
assert.equal(
  mtfPkg.metadata?.registrationAuthorityId,
  PGK_001_MATCH_FOLLOWING_REGISTRATION_AUTHORITY_V1,
);

assert.equal(
  isPgk001MatchFollowingQuestionStudioRequestV1({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  }),
  true,
);
assert.equal(
  isPgk001MatchFollowingQuestionStudioRequestV1({
    canonicalProblemId: "PGK-001-MTF-017",
  }),
  true,
);
assert.equal(
  isPgk001MatchFollowingQuestionStudioRequestV1({ packageId: "PGK-001" }),
  false,
);

const packagesWithMatching = knowledgeV1QuestionStudioAdapter.listPackages();
// PGK-001 is a single package: the match-the-following questions are drawn from it, and the
// legacy PGK-001-MTF-V1 id is accepted for generation but no longer listed.
assert.equal(
  packagesWithMatching.some((p) => p.packageId === PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1),
  false,
);
assert.equal(
  new Set(packagesWithMatching.map((p) => p.packageId)).size,
  packagesWithMatching.length,
);

const mtfRequest = {
  packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  language: "en" as const,
  difficulty: "Mixed" as const,
  count: 24,
  seed: "pgk001-mtf-integration-contract",
};
const mtfFirst = await knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate(mtfRequest);
const mtfReplay = await knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate(mtfRequest);
assert.equal(mtfFirst.questions.length, 24);
assert.deepEqual(mtfFirst, mtfReplay);
assert.equal(new Set(mtfFirst.questions.map((q) => q.questionId)).size, 24);
assert.equal(PGK_001_QUESTION_STUDIO_CORPUS_V1.length, 1092);

for (const q of mtfFirst.questions as any[]) {
  assert.equal(q.packageId, PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1);
  assert.equal(q.questionType, "Match the Following");
  assert.equal(q.language, "en");
  assert.equal(q.listI.length, 4);
  assert.equal(q.listII.length, 4);
  assert.equal(q.options.length, 4);
  assert.equal(new Set(q.options).size, 4);
  assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
  assert.equal(q.renderer.kind, "MATCH_LISTS");
  assert.equal(q.registrationStatus, "REGISTERED_PRODUCTION_READY");
  assert.equal(
    q.registrationAuthorityId,
    PGK_001_MATCH_FOLLOWING_REGISTRATION_AUTHORITY_V1,
  );
  assert.equal(q.authoringReviewApproved, true);
  assert.equal(q.formatReviewApproved, true);
  assert.equal(q.runtimeRegistered, true);
  assert.equal(q.readOnly, false);
  assert.equal(q.additiveExtension, true);
  assert.equal(q.frozenCoreQuestionCount, 1092);
  assert.equal(q.frozenCoreModified, false);
  assert.equal(q.productionReleased, true);
  assert.equal(q.questionBankWritable, true);
  assert.equal(q.testEligible, true);
  assert.equal(q.mockTestEligible, true);
  assert.equal(q.publiclyPublishable, true);
  assertFullReleasePayload(q, `pgk-mtf-${q.questionId}`);
}

const mtfComposite = await knowledgeV1QuestionStudioAdapter.generate({
  ...mtfRequest,
  language: "pa",
  count: 6,
  seed: "pgk001-mtf-composite-pa",
});
assert.equal(mtfComposite.questions.length, 6);
assert.equal(
  mtfComposite.questions.every(
    (q) =>
      q.packageId === PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1 &&
      q.language === "pa" &&
      q.questionType === "Match the Following",
  ),
  true,
);

const mtfHindi = await knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
  packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  language: "hi",
  canonicalProblemId: "PGK-001-MTF-017",
  count: 1,
  seed: "pgk001-mtf-hindi-specific",
});
assert.equal(mtfHindi.questions.length, 1);
assert.equal(mtfHindi.questions[0]?.canonicalProblemId, "PGK-001-MTF-017");
assert.equal(mtfHindi.questions[0]?.language, "hi");
assert.equal(mtfHindi.questions[0]?.cpId, "PGK-001-CP-022");

const mtfCp020 = await knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
  packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  canonicalProblemId: "PGK-001-CP-020",
  count: 2,
  seed: "pgk001-mtf-cp020",
});
assert.equal(mtfCp020.questions.length, 2);
assert.equal(mtfCp020.questions.every((q) => q.cpId === "PGK-001-CP-020"), true);

const mtfHard = await knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
  packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
  difficulty: "Hard",
  count: 12,
  seed: "pgk001-mtf-hard",
});
assert.equal(mtfHard.questions.every((q) => q.difficulty === "Hard"), true);

await assert.rejects(
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
    difficulty: "Easy",
  }),
  /supports Medium, Hard, or Mixed/i,
);
await assert.rejects(
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
    canonicalProblemId: "PGK-001-CP-020",
    count: 3,
  }),
  /without repeats/i,
);
await assert.rejects(
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
    canonicalProblemId: "PGK-001-CP-004",
    patternId: "PGK-001-MTF-017",
  }),
  /Conflicting PGK-001 matching CP\/concept selectors/i,
);
await assert.rejects(
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
    canonicalProblemId: "PGK-001-MTF-999",
  }),
  /Unknown PGK-001 matching selector/i,
);
await assert.rejects(
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate({
    packageId: PGK_001_MATCH_FOLLOWING_PACKAGE_ID_V1,
    runtimeMode: "review-only",
  }),
  /only supports CANONICAL_REVIEW runtime/i,
);
// Authored options stay in source order. Studio presents the same permutation
// across locales, including when only one language is requested.
const studio = PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1;
const allRows = studio.en;
assert.equal(allRows.length, 1092);
for (const field of ["cpId", "qlId"] as const) {
  for (const id of new Set(allRows.map((q) => q[field]))) {
    const rows = allRows.filter((q) => q[field] === id);
    const counts = [0, 1, 2, 3].map((i) => rows.filter((q) => q.correctIndex === i).length);
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, id);
  }
}
for (const [lang, source] of [
  ["en", PGK_001_QUESTION_STUDIO_CORPUS_V1],
  ["hi", PGK_001_QUESTION_STUDIO_HINDI_CORPUS_V1],
  ["pa", PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1],
] as const) {
  const byId = new Map(source.map((row) => [row.questionId, row] as const));
  const localized = new Map(studio[lang].map((q) => [q.englishQuestionId, q] as const));
  for (const en of allRows) {
    const row = localized.get(en.questionId)!;
    const original = byId.get(row.questionId)!;
    const english = englishById.get(en.questionId)!;
    // Replaced questions keep their options in served order; the rest follow the shared order.
    const served = applyPgkEditorialV1(en.questionId, lang, original);
    const expected = PGK_001_EDITORIAL_CORRECTIONS_V1[en.questionId]?.[lang].options
      ? served.options
      : en.options.map((option) => served.options[english.options.indexOf(option)]);
    assert.deepEqual(row.options, expected, row.questionId);
    assert.equal(row.correctIndex, en.correctIndex);
    assert.equal(row.options[row.correctIndex], row.canonicalAnswer);
    assert.doesNotMatch([row.stem, ...row.options, row.explanation].join(" "), /CP0\d\d|first (set|sequence)|पहले समूह|ਪਹਿਲੇ ਸਮੂਹ/i);
  }
  assert.equal(localized.get("PGK-001-CP010-Q003")!.canonicalAnswer,
    { en: "Malerkotla", hi: "मलेरकोटला", pa: "ਮਾਲੇਰਕੋਟਲਾ" }[lang]);
}

// Frequency alone must not give away any matching code.
for (const question of mtfFirst.questions) {
  for (const letter of "ABCD") {
    const counts = new Map<string, number>();
    for (const option of question.options ?? []) {
      const pair = String(option).split(", ").find((part) => part.startsWith(letter + "-"));
      assert.ok(pair);
      counts.set(pair, (counts.get(pair) ?? 0) + 1);
    }
    assert.deepEqual([...counts.values()], [2, 2], question.questionId);
  }
}

const numberedItems = allRows.filter((q) => q.stem.includes("\nI."));
assert.ok(numberedItems.some((q) => q.canonicalAnswer.endsWith(" only")));
assert.ok(numberedItems.some((q) => !q.canonicalAnswer.endsWith(" only")));

// House spelling for "law" in Punjabi is ਕਾਨੂੰਨ in every chapter.
assert.ok(PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1.length > 0);
for (const q of PGK_001_QUESTION_STUDIO_PUNJABI_CORPUS_V1) {
  assert.doesNotMatch(JSON.stringify(q), /ਕਨੂੰਨ/u, q.questionId);
}

// Verify published QL sizes against actual draws, including QLs larger than one batch.
const counts = pkg.metadata?.activePayloadsByQl as Record<string, number>;
const patterns = [...new Set(PGK_001_QUESTION_STUDIO_CORPUS_V1.map(q => q.qlId))].sort();

assert.deepEqual(Object.keys(counts).sort(), patterns);
for (const language of ["en", "hi", "pa"] as const) {
  for (const patternId of patterns) {
    const total = counts[patternId]!;
    assert.ok(Number.isInteger(total) && total > 0, patternId);
    const history = new Set<string>();
    const request = { packageId: pkg.packageId, patternId, language, pgkExcludedQuestionIds: history };
    for (let remaining = total; remaining > 0; remaining -= 50) {
      const count = Math.min(50, remaining);
      const result = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({ ...request, count, seed: patternId + "-" + remaining });
      assert.equal(result.generationContext?.candidateCount, remaining, patternId);
      assert.equal(result.questions.length, count, patternId);
      for (const q of result.questions) {
        assert.equal(q.qlId, patternId);
        history.add(String(q.questionId));
      }
    }
    assert.equal(history.size, total, patternId);
    await assert.rejects(knowledgeV1Pgk001QuestionStudioAdapterV1.generate({ ...request, count: 1 }), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  }
}
