import { deterministicShuffle } from "../../knowledge-v1/deterministic";
import {
  PGK_001_SYLLABUS_GAP_CONCEPTS_V1,
  PGK_001_SYLLABUS_GAP_TOPIC_IDS_V1,
  generatePgkSyllabusGapReviewV1,
  type PgkGapLocaleV1,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-syllabus-gap-extension-v1";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { PGK_001_FULL_RELEASE_LIFECYCLE_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-full-question-studio-release-v1";

export const PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1 = "PGK-001-GAP-V1" as const;
export const PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1 = "CANONICAL_REVIEW" as const;
export const PGK_001_SYLLABUS_GAP_REGISTRATION_AUTHORITY_V1 =
  "PGK-001-SYLLABUS-GAP-EXTENSION-V1-USER-ENABLED-2026-12-19" as const;
export const PGK_001_SYLLABUS_GAP_REVISION_POLICY_V1 =
  "APPROVED_EXTENSION_SOURCE_ONLY" as const;

const lifecycle = PGK_001_FULL_RELEASE_LIFECYCLE_V1;
const supportedLanguages: QuestionStudioLanguage[] = ["en", "hi", "pa"];
const supportedDifficulties = ["Easy", "Medium", "Hard"] as const;
const conceptIds = PGK_001_SYLLABUS_GAP_CONCEPTS_V1.map((concept) => concept.id);
const cpIds = Object.values(PGK_001_SYLLABUS_GAP_TOPIC_IDS_V1).sort();
const topicIdOf = (concept: (typeof PGK_001_SYLLABUS_GAP_CONCEPTS_V1)[number]) =>
  PGK_001_SYLLABUS_GAP_TOPIC_IDS_V1[concept.topic];

if (PGK_001_SYLLABUS_GAP_CONCEPTS_V1.length !== 23) {
  throw new Error(
    `PGK-001 gap Question Studio registration requires 23 approved concepts; found ${PGK_001_SYLLABUS_GAP_CONCEPTS_V1.length}`,
  );
}
if (cpIds.length !== 5) {
  throw new Error(
    `PGK-001 gap Question Studio registration requires 5 topic groups; found ${cpIds.length}`,
  );
}
if (new Set(conceptIds).size !== conceptIds.length) {
  throw new Error("PGK-001 syllabus gap extension contains duplicate concept IDs");
}

function normalizeLanguage(
  language: QuestionStudioGenerationRequest["language"],
): PgkGapLocaleV1 {
  if (!language || language === "en") return "en";
  if (language === "hi" || language === "pa") return language;
  throw new Error(`PGK-001 syllabus gap extension does not support language ${String(language)}`);
}

function localeFor(language: PgkGapLocaleV1) {
  if (language === "hi") return "hi-IN";
  if (language === "pa") return "pa-IN";
  return "en-IN";
}

function normalizeCount(count: number | undefined) {
  if (count == null) return 5;
  if (!Number.isInteger(count) || count < 1 || count > 23) {
    throw new Error("PGK-001 gap review batches require count between 1 and 23");
  }
  return count;
}

function normalizeDifficulty(difficulty: QuestionStudioGenerationRequest["difficulty"]) {
  if (!difficulty || difficulty === "Mixed") return "Mixed" as const;
  if (difficulty === "Easy" || difficulty === "Medium" || difficulty === "Hard") return difficulty;
  throw new Error("PGK-001 syllabus gap extension supports Easy, Medium, Hard, or Mixed difficulty");
}

function normalizeSelector(value: unknown) {
  const raw = String(value ?? "").trim().toUpperCase();
  return raw;
}

function selectorValues(request: QuestionStudioGenerationRequest) {
  return [request.patternId, request.canonicalProblemId, request.questionLanguageId]
    .map(normalizeSelector)
    .filter(Boolean);
}

function normalizeSelectors(request: QuestionStudioGenerationRequest) {
  const values = selectorValues(request);
  const conceptMatches = values.filter((value) => conceptIds.includes(value));
  const cpMatches = values.filter((value) => cpIds.includes(value));
  const questionLanguageMatches = values
    .map((value) => value.match(/^(PGK-001-GAP-\d{3})-(EN|HI|PA)$/)?.[1])
    .filter((value): value is string => Boolean(value));

  const allConceptMatches = [...conceptMatches, ...questionLanguageMatches];
  const unknown = values.filter(
    (value) =>
      value !== PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1 &&
      !conceptIds.includes(value) &&
      !cpIds.includes(value) &&
      !/^PGK-001-GAP-\d{3}-(EN|HI|PA)$/.test(value),
  );

  if (unknown.length) {
    throw new Error(`Unknown PGK-001 gap selector ${unknown[0]}`);
  }
  if (new Set(allConceptMatches).size > 1) {
    throw new Error(
      `Conflicting PGK-001 gap concept selectors ${allConceptMatches.join(", ")}`,
    );
  }
  if (new Set(cpMatches).size > 1) {
    throw new Error(`Conflicting PGK-001 gap CP selectors ${cpMatches.join(", ")}`);
  }

  const conceptId = allConceptMatches[0];
  const explicitCpId = cpMatches[0];
  const conceptCpId = conceptId
    ? PGK_001_SYLLABUS_GAP_CONCEPTS_V1.find((concept) => concept.id === conceptId)?.cpId
    : undefined;

  if (explicitCpId && conceptCpId && explicitCpId !== conceptCpId) {
    throw new Error(
      `Conflicting PGK-001 gap CP/concept selectors ${explicitCpId} and ${conceptId}`,
    );
  }

  return { conceptId, cpId: explicitCpId ?? conceptCpId };
}

export const PGK_001_SYLLABUS_GAP_PRODUCTION_PACKAGE_V1: QuestionStudioPackageDefinition = {
  engineId: "knowledge-v1",
  packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1,
  subject: "Static GK",
  topic: "Punjab GK",
  subtopic: "Syllabus Gaps",
  label: "Static GK · Punjab GK · Syllabus Gaps · V1",
  enabled: true,
  cpIds: [...cpIds],
  supportedLanguages,
  supportedDifficulties: [...supportedDifficulties],
  difficultyFilterSupported: true,
  runtimeMode: PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1,
  supportedRuntimeModes: [PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1],
  reviewSurfaceRequired: true,
  manualApprovalRequired: lifecycle.manualApprovalRequired,
  questionBankStatus: lifecycle.questionBankStatus,
  questionBankWritable: lifecycle.questionBankWritable,
  questionBankAcceptanceMode: lifecycle.questionBankAcceptanceMode,
  questionBankAcceptanceAuthority: lifecycle.questionBankAcceptanceAuthority,
  testEligibility: lifecycle.testEligibility,
  testEligible: lifecycle.testEligible,
  mockTestEligible: lifecycle.mockTestEligible,
  publiclyPublishable: lifecycle.publiclyPublishable,
  automaticStudentPublication: lifecycle.automaticStudentPublication,
  productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
  metadata: {
    ...lifecycle,
    registrationAuthorityId: PGK_001_SYLLABUS_GAP_REGISTRATION_AUTHORITY_V1,
    authoringReviewApproved: true,
    formatReviewApproved: true,
    reviewOnly: false,
    fullReleaseEnabled: true,
    additiveExtension: true,
    frozenCoreQuestionCount: 1092,
    frozenCoreModified: false,
    questionType: "Multiple Choice",
    gapConceptCount: conceptIds.length,
    reviewSurfaceCount: conceptIds.length * supportedLanguages.length,
    cpIds: [...cpIds],
    cpCount: cpIds.length,
    conceptIds: [...conceptIds],
    supportedLanguages: [...supportedLanguages],
    supportedDifficulties: [...supportedDifficulties],
    deterministicSelection: true,
    selectionWithoutReplacement: true,
    revisionPolicy: PGK_001_SYLLABUS_GAP_REVISION_POLICY_V1,
    productionDifficultyClaimsAuthorized: false,
  },
};

export const PGK_001_SYLLABUS_GAP_REVIEW_ONLY_PACKAGE_V1 = PGK_001_SYLLABUS_GAP_PRODUCTION_PACKAGE_V1;

export function isPgk001SyllabusGapQuestionStudioRequestV1(
  request: QuestionStudioGenerationRequest,
) {
  const packageId = String(request.packageId ?? "").trim().toUpperCase();
  if (packageId) return packageId === PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1;

  const values = selectorValues(request);
  return values.some(
    (value) =>
      conceptIds.includes(value) ||
      cpIds.includes(value) ||
      /^PGK-001-GAP-\d{3}-(EN|HI|PA)$/.test(value),
  );
}

export const knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1:
  QuestionStudioEngineAdapter = {
    engineId: "knowledge-v1",

    listPackages() {
      return [PGK_001_SYLLABUS_GAP_PRODUCTION_PACKAGE_V1];
    },

    async generate(
      request: QuestionStudioGenerationRequest,
    ): Promise<QuestionStudioGenerationResult> {
      const packageId = String(request.packageId ?? "").trim().toUpperCase();
      if (packageId && packageId !== PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1) {
        throw new Error(
          `PGK-001 gap adapter cannot generate package ${String(request.packageId)}`,
        );
      }
      if (
        request.runtimeMode &&
        request.runtimeMode !== PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1
      ) {
        throw new Error(
          `PGK-001 syllabus gap extension only supports ${PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1} runtime`,
        );
      }

      const language = normalizeLanguage(request.language);
      const count = normalizeCount(request.count);
      const difficulty = normalizeDifficulty(request.difficulty);
      const { conceptId, cpId } = normalizeSelectors(request);
      const seed = request.seed?.trim() || "pgk-001-match-following-question-studio-v1";

      const candidates = generatePgkSyllabusGapReviewV1(language).filter(
        (question) =>
          (!cpId || question.topicId === cpId) &&
          (!conceptId || question.questionId.startsWith(`${conceptId}-`)) &&
          (difficulty === "Mixed" || question.difficulty === difficulty),
      );

      if (!candidates.length) {
        throw new Error(
          `PGK-001 gap selectors produced no ${difficulty} approved questions`,
        );
      }
      if (count > candidates.length) {
        throw new Error(
          `PGK-001 syllabus gap extension cannot fill ${count} questions from a ${candidates.length}-question approved pool without repeats`,
        );
      }

      const selected = deterministicShuffle(
        candidates,
        `${seed}:en:${cpId ?? "ALL_CPS"}:${conceptId ?? "ALL_CONCEPTS"}:${difficulty}`,
      ).slice(0, count);

      const questions = selected.map((question) => {
        const canonicalProblemId = question.questionId.replace(/-(EN|HI|PA)$/, "");
        return {
          ...lifecycle,
          id: question.questionId,
          questionId: question.questionId,
          questionLanguageId: question.questionId,
          packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1,
          canonicalProblemId,
          patternId: canonicalProblemId,
          cpId: question.topicId,
          topicId: question.topicId,
          sourceQlIds: [] as string[],
          subject: "Static GK",
          topic: "Punjab GK",
          subtopic: "Syllabus Gaps",
          questionType: "Multiple Choice",
          language,
          locale: localeFor(language),
          stem: question.stem,
          text: question.stem,
          options: [...question.options],
          correctIndex: question.correctIndex,
          correct: question.correctIndex,
          canonicalAnswer: question.options[question.correctIndex],
          answer: question.options[question.correctIndex],
          explanation: question.explanation,
          difficulty: question.difficulty,
          difficultyLabel: question.difficulty,
          registrationStatus: "REGISTERED_PRODUCTION_READY",
          registrationAuthorityId: PGK_001_SYLLABUS_GAP_REGISTRATION_AUTHORITY_V1,
          authoringReviewApproved: true,
          formatReviewApproved: true,
          questionStudioDiscoverable: true,
          questionStudioGenerationEnabled: true,
          reviewOnly: false,
          runtimeRegistered: true,
          readOnly: false,
          additiveExtension: true,
          frozenCoreQuestionCount: 1092,
          frozenCoreModified: false,
          revisionPolicy: PGK_001_SYLLABUS_GAP_REVISION_POLICY_V1,
          productionReleased: true,
        };
      });

      return {
        questions,
        generationContext: {
          ...lifecycle,
          engineId: "knowledge-v1",
          packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1,
          runtimeMode: PGK_001_SYLLABUS_GAP_RUNTIME_MODE_V1,
          registrationStatus: "REGISTERED_PRODUCTION_READY",
          registrationAuthorityId: PGK_001_SYLLABUS_GAP_REGISTRATION_AUTHORITY_V1,
          authoringReviewApproved: true,
          formatReviewApproved: true,
          reviewOnly: false,
          fullReleaseEnabled: true,
          additiveExtension: true,
          frozenCoreQuestionCount: 1092,
          frozenCoreModified: false,
          questionType: "Multiple Choice",
          deterministicSelection: true,
          selectionWithoutReplacement: true,
          revisionPolicy: PGK_001_SYLLABUS_GAP_REVISION_POLICY_V1,
          language,
          difficulty,
          cpId: cpId ?? null,
          conceptId: conceptId ?? null,
          seed,
          requestedCount: count,
          candidateCount: candidates.length,
          gapConceptCount: conceptIds.length,
          cpCount: cpIds.length,
        },
      };
    },
  };
