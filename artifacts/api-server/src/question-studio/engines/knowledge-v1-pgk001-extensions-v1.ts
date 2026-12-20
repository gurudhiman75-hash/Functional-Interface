import {
  generatePgkSyllabusGapReviewV1,
  type PgkGapLocaleV1,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-syllabus-gap-extension-v1";
import {
  generatePgkMatchFollowingReviewV1,
  type PgkMatchingLocaleV1,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-match-following-extension-v1";
import { PGK_001_FULL_RELEASE_LIFECYCLE_V1 } from "../../knowledge-v1/punjab-gk/pgk-001-full-question-studio-release-v1";
import { pgk001MatchFollowingPayloadV1 } from "./knowledge-v1-pgk001-match-following-adapter-v1";

/**
 * Additive PGK-001 questions that are drawn together with the frozen core inside the single
 * PGK-001 package: 24 match-the-following concepts and 983 syllabus-gap concepts, each in en/hi/pa.
 * The frozen 1,092-question core is never modified.
 */
export type PgkExtensionLanguageV1 = "en" | "hi" | "pa";
export type PgkExtensionKindV1 = "MTF" | "GAP";

export type PgkExtensionCandidateV1 = Readonly<{
  kind: PgkExtensionKindV1;
  questionId: string;
  cpId: string;
  difficulty: string;
  stem: string;
  options: readonly string[];
}>;

// Same registration as the core package: extensions are part of PGK-001, not a separate package.
const PGK_001_REGISTRATION_AUTHORITY = "PGK-001-MULTILINGUAL-26CP-QUESTION-STUDIO-2026-09-26" as const;
export const PGK_001_EXTENSION_ENABLEMENT_AUTHORITY_V1 =
  "PGK-001-ADDITIVE-EXTENSIONS-V1-ENABLED-2026-12-19" as const;

const kindOf = (questionId: string): PgkExtensionKindV1 | null =>
  /^PGK-001-MTF-\d{3}-(EN|HI|PA)$/.test(questionId)
    ? "MTF"
    : /^PGK-001-GAP-\d{3}-(EN|HI|PA)$/.test(questionId)
      ? "GAP"
      : null;

export const isPgkExtensionQuestionId = (questionId: unknown): questionId is string =>
  typeof questionId === "string" && kindOf(questionId) !== null;

export function pgkExtensionCandidates(language: PgkExtensionLanguageV1): readonly PgkExtensionCandidateV1[] {
  return [
    ...generatePgkMatchFollowingReviewV1(language as PgkMatchingLocaleV1).map((q) => ({
      kind: "MTF" as const, questionId: q.questionId, cpId: q.cpId, difficulty: q.difficulty, stem: q.stem, options: q.options,
    })),
    ...generatePgkSyllabusGapReviewV1(language as PgkGapLocaleV1).map((q) => ({
      kind: "GAP" as const, questionId: q.questionId, cpId: q.cpId, difficulty: q.difficulty, stem: q.stem, options: q.options,
    })),
  ];
}

const localeFor = (language: PgkExtensionLanguageV1) =>
  language === "hi" ? "hi-IN" : language === "pa" ? "pa-IN" : "en-IN";

/** Full Question Studio payload for one extension question, labelled as part of package PGK-001. */
export function pgkExtensionPayload(questionId: string, language: PgkExtensionLanguageV1) {
  const kind = kindOf(questionId);
  if (!kind) throw new Error(`Not a PGK-001 extension question: ${questionId}`);
  const lifecycle = PGK_001_FULL_RELEASE_LIFECYCLE_V1;
  const common = {
    packageId: "PGK-001",
    subtopic: "Complete Chapter",
    registrationAuthorityId: PGK_001_REGISTRATION_AUTHORITY,
    extensionEnablementAuthorityId: PGK_001_EXTENSION_ENABLEMENT_AUTHORITY_V1,
    additiveExtension: true,
    multilingualLocalizationApproved: true,
    sourceIds: [] as string[],
    sourceFactIds: [] as string[],
    frozenCoreModified: false,
    extensionKind: kind,
  };
  if (kind === "MTF") {
    const q = generatePgkMatchFollowingReviewV1(language as PgkMatchingLocaleV1).find((x) => x.questionId === questionId);
    if (!q) throw new Error(`Unknown PGK-001 extension question ${questionId}`);
    return { ...pgk001MatchFollowingPayloadV1(q, language as PgkMatchingLocaleV1, "PGK-001"), ...common };
  }
  const q = generatePgkSyllabusGapReviewV1(language as PgkGapLocaleV1).find((x) => x.questionId === questionId);
  if (!q) throw new Error(`Unknown PGK-001 extension question ${questionId}`);
  const canonicalProblemId = q.questionId.replace(/-(EN|HI|PA)$/, "");
  const answer = q.options[q.correctIndex];
  return {
    ...lifecycle,
    id: q.questionId,
    questionId: q.questionId,
    questionLanguageId: q.questionId,
    canonicalProblemId,
    patternId: canonicalProblemId,
    cpId: q.cpId,
    sourceQlIds: [] as string[],
    subject: "Static GK",
    topic: "Punjab GK",
    questionType: "Multiple Choice",
    language,
    locale: localeFor(language),
    stem: q.stem,
    text: q.stem,
    options: [...q.options],
    correctIndex: q.correctIndex,
    correct: q.correctIndex,
    canonicalAnswer: answer,
    answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    difficultyLabel: q.difficulty,
    registrationStatus: "REGISTERED_PRODUCTION_READY",
    authoringReviewApproved: true,
    formatReviewApproved: true,
    questionStudioDiscoverable: true,
    questionStudioGenerationEnabled: true,
    reviewOnly: false,
    runtimeRegistered: true,
    readOnly: false,
    productionReleased: true,
    ...common,
  };
}

/** Replay for native-linked localization: an English extension payload maps to its hi/pa twin by ID. */
export function replayPgkExtensionQuestion(payload: Record<string, unknown>, language: PgkExtensionLanguageV1) {
  const id = String(payload.questionId ?? "");
  if (!isPgkExtensionQuestionId(id) || payload.packageId !== "PGK-001" || payload.language !== "en") {
    throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  }
  const target = id.replace(/-EN$/, `-${language.toUpperCase()}`);
  const row = pgkExtensionPayload(target, language) as Record<string, any>;
  if (row.cpId !== payload.cpId) throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  return { stem: row.stem, explanation: row.explanation, options: [...row.options], correctIndex: row.correctIndex };
}
