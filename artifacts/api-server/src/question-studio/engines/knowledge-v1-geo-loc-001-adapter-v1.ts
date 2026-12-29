import { geoExamAdditionsV1 } from "../../knowledge-v1/indian-geography/geo-exam-additions-v1";
import { resolveGeoSourceIdsV1 } from "../../knowledge-v1/indian-geography/editorial-v1/geo-added-topics-v1";
import { deterministicShuffle } from "../../knowledge-v1/deterministic";
import { GEO_LOC_001_CLOSURE_OWNING_CORPUS_V1, auditGeoLoc001ChapterClosureV1 } from "../../knowledge-v1/indian-geography/location-extent-neighbours/geo-loc-001-chapter-closure-v1";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1 } from "./geo-loc-001-internal-test-activation-v1";
import { localizeIndianGeoQuestionV1 } from "../../knowledge-v1/indian-geography/indian-geo-localization-v1";

export const GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1 = "GEO-LOC-001" as const;
export const GEO_LOC_001_QUESTION_STUDIO_RUNTIME_MODE_V1 = "review-only" as const;
export const GEO_LOC_001_CONTENT_AUTHORITY_VERSION_V1 = "GEO-LOC-001-CONTENT-CLOSED-V1" as const;
export const GEO_LOC_001_CHAPTER_CLOSE_AUTHORITY_ID_V1 = "GEO-LOC-001-CHAPTER-CLOSURE-V1" as const;
export const GEO_LOC_001_MASTERY_AUTHORITY_ID_V1 = "GEO-LOC-001-CP013-APPROVED-V1" as const;

const activation = GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1;
const supportedLanguages: QuestionStudioLanguage[] = ["en","hi","pa"];
const supportedDifficulties = ["Easy", "Medium", "Hard"] as const;

const closure = auditGeoLoc001ChapterClosureV1();
if (!closure.valid) throw new Error("GEO-LOC-001 Question Studio registration blocked: " + closure.issues.join(" | "));

function cpIdForQuestion(questionId: string) {
  const match = questionId.match(/^GEO\-LOC\-001-CP(\d{3})-/);
  if (!match) throw new Error("Cannot derive GEO-LOC-001 CP from " + questionId);
  return "GEO-LOC-001-CP" + match[1];
}

/** The fixed corpus before exam additions; the localization audits cover exactly these. */
export const GEO_LOC_001_FROZEN_CORPUS_V1 = Object.freeze(
  GEO_LOC_001_CLOSURE_OWNING_CORPUS_V1.map((question) => Object.freeze({ ...question, cpId: cpIdForQuestion(question.questionId) })),
);

export const GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1 = Object.freeze([
  ...GEO_LOC_001_FROZEN_CORPUS_V1,
  ...geoExamAdditionsV1("GEO-LOC-001"),
]);
if (GEO_LOC_001_FROZEN_CORPUS_V1.length !== 648) throw new Error("GEO-LOC-001 owning corpus must contain 648 questions");

const cpIds = Object.freeze([...new Set(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.map((q) => q.cpId))].sort());
const qlIds = Object.freeze([...new Set(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.map((q) => q.qlId))].sort());
if (cpIds.length !== 12) throw new Error("GEO-LOC-001 must expose 12 owning CPs");
if (qlIds.length !== 108) throw new Error("GEO-LOC-001 must expose 108 permanent QLs");

function normalizeLanguage(language: QuestionStudioGenerationRequest["language"]): QuestionStudioLanguage {
  if (!language) return "en";
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error("GEO-LOC-001 language is not supported");
}
function normalizeCount(count: number | undefined) {
  if (count == null) return 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) throw new Error("GEO-LOC-001 review batches require count between 1 and 50");
  return count;
}
function normalizeDifficulty(difficulty: QuestionStudioGenerationRequest["difficulty"]) {
  if (!difficulty || difficulty === "Mixed") return "Mixed" as const;
  if (difficulty === "Easy" || difficulty === "Medium" || difficulty === "Hard") return difficulty;
  throw new Error("GEO-LOC-001 difficulty must be Easy, Medium, Hard, or Mixed");
}
function selectorValues(request: QuestionStudioGenerationRequest) {
  return [request.patternId, request.canonicalProblemId, request.questionLanguageId]
    .map((v) => String(v ?? "").trim().toUpperCase()).filter(Boolean);
}
function normalizeSelectors(request: QuestionStudioGenerationRequest) {
  const values = selectorValues(request);
  const qlMatches = values.filter((v) => qlIds.includes(v));
  const cpMatches = values.filter((v) => cpIds.includes(v));
  const unknown = values.filter((v) => v !== GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1 && !qlIds.includes(v) && !cpIds.includes(v));
  if (unknown.length) throw new Error("Unknown GEO-LOC-001 selector " + unknown[0]);
  if (new Set(qlMatches).size > 1) throw new Error("Conflicting GEO-LOC-001 QL selectors");
  if (new Set(cpMatches).size > 1) throw new Error("Conflicting GEO-LOC-001 CP selectors");
  const qlId = qlMatches[0];
  const explicitCpId = cpMatches[0];
  const qlCpId = qlId ? GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.find((q) => q.qlId === qlId)?.cpId : undefined;
  if (explicitCpId && qlCpId && explicitCpId !== qlCpId) throw new Error("Conflicting GEO-LOC-001 CP/QL selectors");
  return { qlId, cpId: explicitCpId ?? qlCpId };
}

export const GEO_LOC_001_QUESTION_STUDIO_PACKAGE_V1: QuestionStudioPackageDefinition = {
  engineId: "knowledge-v1",
  packageId: GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1,
  subject: "Static GK",
  topic: "Indian Geography",
  subtopic: "Location, Extent & Neighbours of India",
  label: "Static GK · Indian Geography · Location, Extent & Neighbours",
  enabled: true,
  cpIds: [...cpIds],
  supportedLanguages,
  supportedDifficulties: [...supportedDifficulties],
  difficultyFilterSupported: true,
  runtimeMode: GEO_LOC_001_QUESTION_STUDIO_RUNTIME_MODE_V1,
  supportedRuntimeModes: [GEO_LOC_001_QUESTION_STUDIO_RUNTIME_MODE_V1],
  ...activation.authorization,
  metadata: {
    ...activation.authorization,
    activationAuthorityId: activation.authorityId,
    activationStatus: activation.status,
    registrationAuthorityId: GEO_LOC_001_CONTENT_AUTHORITY_VERSION_V1,
    chapterCloseAuthorityId: GEO_LOC_001_CHAPTER_CLOSE_AUTHORITY_ID_V1,
    masteryAuthorityId: GEO_LOC_001_MASTERY_AUTHORITY_ID_V1,
    masteryPermanentQlOwner: false,
    authoringReviewApproved: true,
    reviewOnly: false,
    immutableCorpus: true,
    deterministicSelection: true,
    selectionWithoutReplacement: true,
    examIndependent: true,
    qlCount: qlIds.length,
    cpCount: cpIds.length,
    englishQuestionCount: GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.length,
    localizedVersionCount: (GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.length) * 3,
    localizationLanguages: ["en","hi","pa"],
    localizationStatus: "QUALITY_AUDITED",
    exhaustiveMasterQuestionCount: 108,
  },
};

export function isGeoLoc001QuestionStudioRequestV1(request: QuestionStudioGenerationRequest) {
  const packageId = String(request.packageId ?? "").trim().toUpperCase();
  if (packageId) return packageId === GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1;
  const subject = String(request.subject ?? "").trim().toLowerCase();
  const topic = String(request.topic ?? "").trim().toLowerCase();
  const subtopic = String(request.subtopic ?? "").trim().toLowerCase();
  return selectorValues(request).some((v) => v.startsWith("GEO-LOC-001")) ||
    ((subject === "static gk" || !subject) && topic === "indian geography" && subtopic === "location, extent & neighbours of india");
}

export const knowledgeV1GeoLoc001QuestionStudioAdapterV1: QuestionStudioEngineAdapter = {
  engineId: "knowledge-v1",
  listPackages() { return [GEO_LOC_001_QUESTION_STUDIO_PACKAGE_V1]; },
  async generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
    const packageId = String(request.packageId ?? "").trim().toUpperCase();
    if (packageId && packageId !== GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1) throw new Error("GEO-LOC-001 adapter cannot generate package " + packageId);
    if (request.runtimeMode && request.runtimeMode !== GEO_LOC_001_QUESTION_STUDIO_RUNTIME_MODE_V1) throw new Error("GEO-LOC-001 only supports review-only runtime");
    const language = normalizeLanguage(request.language);
    const count = normalizeCount(request.count);
    const difficulty = normalizeDifficulty(request.difficulty);
    const { qlId, cpId } = normalizeSelectors(request);
    const seed = request.seed?.trim() || "geo-loc-001-question-studio-v1";
    const candidates = GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.filter((q) =>
      (!cpId || q.cpId === cpId) && (!qlId || q.qlId === qlId) && (difficulty === "Mixed" || q.difficulty === difficulty)
    );
    if (!candidates.length) throw new Error("GEO-LOC-001 selectors produced no questions");
    if (count > candidates.length) throw new Error("GEO-LOC-001 cannot fill requested count without repeats");
    const selected = deterministicShuffle(candidates, seed + ":" + (cpId ?? "ALL") + ":" + (qlId ?? "ALL") + ":" + difficulty).slice(0, count);
    const questions = selected.map((q) => ({
      ...activation.authorization,
      id: q.questionId,
      questionId: q.questionId,
      packageId: GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1,
      patternId: q.qlId,
      qlId: q.qlId,
      cpId: q.cpId,
      subject: "Static GK",
      topic: "Indian Geography",
      subtopic: "Location, Extent & Neighbours of India",
      language,
      locale: ({en:"en-IN",hi:"hi-IN",pa:"pa-IN"} as const)[language],
      stem: localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").stem,
      text: localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").stem,
      options: [...localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").options],
      correctIndex: q.correctIndex,
      correct: q.correctIndex,
      canonicalAnswer: localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").canonicalAnswer,
      answer: localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").canonicalAnswer,
      explanation: localizeIndianGeoQuestionV1(q, language, "GEO-LOC-001").explanation,
      difficulty: q.difficulty,
      difficultyLabel: q.difficulty,
      sourceIds: resolveGeoSourceIdsV1(q.questionId, q.sourceIds),
      sourceFactIds: resolveGeoSourceIdsV1(q.questionId, q.sourceFactIds),
      registrationStatus: "REGISTERED_INTERNAL_TEST_ELIGIBLE",
      registrationAuthorityId: activation.authorityId,
      contentRegistrationAuthorityId: GEO_LOC_001_CONTENT_AUTHORITY_VERSION_V1,
      authoringReviewApproved: true,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      testEligible: activation.authorization.testEligible,
      testBuilderEligible: activation.authorization.testBuilderEligible,
      mockTestEligible: activation.authorization.mockTestEligible,
      publiclyPublishable: activation.authorization.publiclyPublishable,
      automaticStudentPublication: false,
      readOnly: true,
      productionReleased: false,
    }));
    return { questions, generationContext: {
      ...activation.authorization,
      engineId: "knowledge-v1",
      packageId: GEO_LOC_001_QUESTION_STUDIO_PACKAGE_ID_V1,
      runtimeMode: "review-only",
      registrationStatus: "REGISTERED_INTERNAL_TEST_ELIGIBLE",
      registrationAuthorityId: activation.authorityId,
      contentRegistrationAuthorityId: GEO_LOC_001_CONTENT_AUTHORITY_VERSION_V1,
      chapterCloseAuthorityId: GEO_LOC_001_CHAPTER_CLOSE_AUTHORITY_ID_V1,
      masteryAuthorityId: GEO_LOC_001_MASTERY_AUTHORITY_ID_V1,
      language, requestedDifficulty: difficulty,
      qlSelection: qlId ?? "DETERMINISTIC_ACROSS_PERMANENT_QLS",
      cpSelection: cpId ?? "DETERMINISTIC_ACROSS_CLOSED_CPS",
      candidatePoolSize: candidates.length,
      seed, count,
    }};
  },
};
