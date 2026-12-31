import guruExtensions from "../../knowledge-v1/punjab-gk/pgk-cp012-extensions-v2.json";
import { hasPgkExtensionSeed, pgkExtensionKind as kindOf } from "../pgk-extension-identity";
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
 * PGK-001 package: 24 match-the-following concepts and 1,337 syllabus-gap concepts, each in en/hi/pa.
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

export const isPgkExtensionQuestionId = (questionId: unknown): questionId is string =>
  typeof questionId === "string" && kindOf(questionId) !== null;

// Banked CP004 gaps keep their extension IDs and native replay format.
const riverGaps = new Map<string, [string, string]>([
  ["PGK-001-GAP-012", ["PGK-001-QL-022", "wb"]],
  ["PGK-001-GAP-014", ["PGK-001-QL-024", "syl"]],
  ["PGK-001-GAP-1064", ["PGK-001-QL-021", "tn"]],
  ["PGK-001-GAP-1065", ["PGK-001-QL-021", "ba"]],
  ["PGK-001-GAP-1275", ["PGK-001-QL-024", "c2"]],
]);

export function pgkRiverGapQl(id: string) {
  return riverGaps.get(id.replace(/-(EN|HI|PA)$/, ""))?.[0];
}

// Preserve banked extension IDs and native replay for the two CP007 wetlands.
const wildlifeGaps = new Map<string, [string, string]>([
  ["PGK-001-GAP-047", ["PGK-001-QL-044", "list"]],
  ["PGK-001-GAP-050", ["PGK-001-QL-045", "rop"]],
]);

export function pgkWildlifeGapQl(id: string) {
  return wildlifeGaps.get(id.replace(/-(EN|HI|PA)$/, ""))?.[0];
}

// The banked basmati item retains its native extension identity.
export function pgkAgricultureGapQl(id: string) {
  return id.replace(/-(EN|HI|PA)$/, "") === "PGK-001-GAP-039" ? "PGK-001-QL-050" : undefined;
}

// Banked CP010 items keep their native payload and replay IDs.
const ancientGaps = new Map<string, [string, string]>([
  ["PGK-001-GAP-728", ["PGK-001-QL-063", "soan"]],
  ["PGK-001-GAP-749", ["PGK-001-QL-064", "river"]],
  ["PGK-001-GAP-768", ["PGK-001-QL-069", "sil"]],
]);
export function pgkAncientGapQl(id: string) {
  return ancientGaps.get(id.replace(/-(EN|HI|PA)$/, ""))?.[0];
}

// Keep saved CP011 extension identities intact when selecting a single lane.
const medievalGaps = new Map<string, [string, string]>([
  ["PGK-001-GAP-234", ["PGK-001-QL-076", "bhat2"]],
  ["PGK-001-GAP-802", ["PGK-001-QL-071", "lodi"]],
  ["PGK-001-GAP-845", ["PGK-001-QL-075", "bhakti"]],
  ["PGK-001-GAP-895", ["PGK-001-QL-071", "chis2"]],
  ["PGK-001-GAP-930", ["PGK-001-QL-076", "chis2"]],
  ["PGK-001-GAP-1306", ["PGK-001-QL-072", "sher"]],
]);
export function pgkMedievalGapQl(id: string) {
  return medievalGaps.get(id.replace(/-(EN|HI|PA)$/, ""))?.[0];
}

// Only the saved Lohgarh question remains in the gap collection for fresh CP013 draws.
export function pgkBandaExtensionQl(id: string) {
  return id.replace(/-(EN|HI|PA)$/, "") === "PGK-001-GAP-318" ? "PGK-001-QL-087" : undefined;
}

// Keep the two banked CP014 extensions available in individual QL draws.
export function pgkMislExtensionQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-523": return "PGK-001-QL-091";
    case "PGK-001-GAP-534": return "PGK-001-QL-095";
    default: return undefined;
  }
}

// Keep the three banked CP015 extensions available in individual QL draws.
export function pgkRanjitExtensionQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-573": return "PGK-001-QL-099";
    case "PGK-001-GAP-575":
    case "PGK-001-GAP-576": return "PGK-001-QL-104";
    default: return undefined;
  }
}

// Preserve the banked CP017 extension IDs in both checkpoint and QL draws.
export function pgkReformExtensionQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-607": return "PGK-001-QL-112";
    case "PGK-001-GAP-022": return "PGK-001-QL-113";
    case "PGK-001-GAP-609": return "PGK-001-QL-114";
    case "PGK-001-GAP-027": return "PGK-001-QL-115";
    case "PGK-001-GAP-613": return "PGK-001-QL-115";
    case "PGK-001-GAP-619": return "PGK-001-QL-116";
    case "PGK-001-GAP-024": return "PGK-001-QL-117";
    case "PGK-001-GAP-041": return "PGK-001-QL-118";
    case "PGK-001-GAP-058": return "PGK-001-QL-118";
    case "PGK-001-GAP-628": return "PGK-001-QL-118";
    default: return undefined;
  }
}

// Preserve the banked CP018 extension IDs in both checkpoint and QL draws.
export function pgkPartitionExtensionQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-654": return "PGK-001-QL-120";
    case "PGK-001-GAP-661": return "PGK-001-QL-123";
    case "PGK-001-GAP-677": return "PGK-001-QL-125";
    case "PGK-001-GAP-700": return "PGK-001-QL-125";
    default: return undefined;
  }
}

// Banked language and literature items retain their original GAP IDs.
export function pgkLanguageLiteratureQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-016": return "PGK-001-QL-145";
    case "PGK-001-GAP-009": return "PGK-001-QL-147";
    case "PGK-001-GAP-875": return "PGK-001-QL-147";
    case "PGK-001-GAP-881": return "PGK-001-QL-147";
    case "PGK-001-GAP-1017": return "PGK-001-QL-148";
    case "PGK-001-GAP-029": return "PGK-001-QL-149";
    case "PGK-001-GAP-1158": return "PGK-001-QL-150";
    default: return undefined;
  }
}

// Banked folk culture items keep their original IDs on replay.
export function pgkCultureQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-153": return "PGK-001-QL-154";
    case "PGK-001-GAP-162": return "PGK-001-QL-154";
    case "PGK-001-GAP-075": return "PGK-001-QL-155";
    case "PGK-001-GAP-076": return "PGK-001-QL-155";
    case "PGK-001-GAP-077": return "PGK-001-QL-155";
    case "PGK-001-GAP-078": return "PGK-001-QL-155";
    case "PGK-001-GAP-083": return "PGK-001-QL-155";
    case "PGK-001-GAP-086": return "PGK-001-QL-155";
    case "PGK-001-GAP-096": return "PGK-001-QL-155";
    case "PGK-001-GAP-101": return "PGK-001-QL-155";
    case "PGK-001-GAP-1124": return "PGK-001-QL-155";
    case "PGK-001-GAP-1155": return "PGK-001-QL-156";
    case "PGK-001-GAP-1288": return "PGK-001-QL-158";
    case "PGK-001-GAP-944": return "PGK-001-QL-159";
    case "PGK-001-GAP-947": return "PGK-001-QL-159";
    case "PGK-001-GAP-958": return "PGK-001-QL-159";
    case "PGK-001-GAP-950": return "PGK-001-QL-160";
    case "PGK-001-GAP-954": return "PGK-001-QL-160";
    case "PGK-001-GAP-1090": return "PGK-001-QL-160";
    case "PGK-001-GAP-1210": return "PGK-001-QL-160";
    default: return undefined;
  }
}

// Keep the banked Attari land port question available in Majha draws.
export function pgkDistrictsQl(id: string) {
  return id.replace(/-(EN|HI|PA)$/, "") === "PGK-001-GAP-1335" ? "PGK-001-QL-175" : undefined;
}

// Banked festival items keep their original IDs on replay.
export function pgkFestivalsQl(id: string) {
  switch (id.replace(/-(EN|HI|PA)$/, "")) {
    case "PGK-001-GAP-128": return "PGK-001-QL-161";
    case "PGK-001-GAP-104": return "PGK-001-QL-162";
    case "PGK-001-GAP-118": return "PGK-001-QL-162";
    case "PGK-001-GAP-131": return "PGK-001-QL-162";
    case "PGK-001-GAP-1110": return "PGK-001-QL-162";
    case "PGK-001-GAP-136": return "PGK-001-QL-163";
    case "PGK-001-GAP-108": return "PGK-001-QL-164";
    case "PGK-001-GAP-112": return "PGK-001-QL-164";
    case "PGK-001-GAP-120": return "PGK-001-QL-164";
    case "PGK-001-GAP-122": return "PGK-001-QL-164";
    case "PGK-001-GAP-143": return "PGK-001-QL-164";
    default: return undefined;
  }
}

const guruLanes: Readonly<Record<string, number>> = guruExtensions;
export function pgkGuruExtensionQl(id: string) {
  const lane = guruLanes[id.replace(/-(EN|HI|PA)$/, "")];
  return lane ? "PGK-001-QL-" + String(lane).padStart(3, "0") : undefined;
}

const gapIndex = new Map<PgkGapLocaleV1, Map<string, ReturnType<typeof generatePgkSyllabusGapReviewV1>[number]>>();
function gapRows(language: PgkGapLocaleV1) {
  let index = gapIndex.get(language);
  if (!index) {
    index = new Map(generatePgkSyllabusGapReviewV1(language).map(q => [q.questionId, q] as const));
    gapIndex.set(language, index);
  }
  return index;
}

export function pgkExtensionCandidates(language: PgkExtensionLanguageV1): readonly PgkExtensionCandidateV1[] {
  return [
    ...generatePgkMatchFollowingReviewV1(language as PgkMatchingLocaleV1).map((q) => ({
      kind: "MTF" as const, questionId: q.questionId, cpId: q.cpId, difficulty: q.difficulty, stem: q.stem, options: q.options,
    })),
    ...Array.from(gapRows(language as PgkGapLocaleV1).values()).map((q) => ({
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
  const bandaQl = pgkBandaExtensionQl(questionId);
  const mislQl = pgkMislExtensionQl(questionId);
  const ranjitQl = pgkRanjitExtensionQl(questionId);
  const reformQl = pgkReformExtensionQl(questionId);
  const partitionQl = pgkPartitionExtensionQl(questionId);
  const literaryQl = pgkLanguageLiteratureQl(questionId);
  const cultureQl = pgkCultureQl(questionId);
  const festivalsQl = pgkFestivalsQl(questionId);
  const districtsQl = pgkDistrictsQl(questionId);
  const mappedQl = districtsQl ?? festivalsQl ?? cultureQl ?? literaryQl ?? partitionQl ?? reformQl ?? ranjitQl ?? mislQl ?? bandaQl ?? pgkGuruExtensionQl(questionId);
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
    ...(mappedQl ? {
      qlId: mappedQl, sourceQlIds: [mappedQl],
      sourceIds: [(districtsQl ? "PGK-DISTRICTS-" : festivalsQl ? "PGK-FESTIVALS-" : cultureQl ? "PGK-CULTURE-" : literaryQl ? (literaryQl < "PGK-001-QL-147" ? "PGK-LANGUAGE-" : "PGK-LITERATURE-") : partitionQl ? "PGK-PARTITION-" : reformQl ? "PGK-REFORM-" : ranjitQl ? "PGK-RANJIT-" : mislQl ? "PGK-MISLS-" : bandaQl ? "PGK-BANDA-" : "PGK-GURUS-") + kind],
      sourceFactIds: [questionId.replace(/-(EN|HI|PA)$/, "")],
    } : {}),
  };
  if (kind === "MTF") {
    const q = generatePgkMatchFollowingReviewV1(language as PgkMatchingLocaleV1).find((x) => x.questionId === questionId);
    if (!q) throw new Error(`Unknown PGK-001 extension question ${questionId}`);
    return {
      ...pgk001MatchFollowingPayloadV1(q, language as PgkMatchingLocaleV1, "PGK-001"), ...common,
      sourceQlIds: [...q.sourceQlIds],
    };
  }
  const q = gapRows(language as PgkGapLocaleV1).get(questionId);
  if (!q) throw new Error(`Unknown PGK-001 extension question ${questionId}`);
  const canonicalProblemId = q.questionId.replace(/-(EN|HI|PA)$/, "");
  const river = riverGaps.get(canonicalProblemId);
  const agricultureQl = pgkAgricultureGapQl(canonicalProblemId);
  const ancient = ancientGaps.get(canonicalProblemId);
  const medieval = medievalGaps.get(canonicalProblemId);
  const gap = medieval ?? river ?? ancient ?? wildlifeGaps.get(canonicalProblemId) ?? (agricultureQl ? [agricultureQl, "bass"] as const : undefined);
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
    ...(gap ? {
      qlId: gap[0], sourceQlIds: [gap[0]],
      sourceIds: [(medieval ? "PGK-MEDIEVAL-" : river ? "PGK-RIVER-" : ancient ? "PGK-ANCIENT-" : agricultureQl ? "PGK-AGRICULTURE-" : "PGK-WILDLIFE-") + gap[1]], sourceFactIds: [canonicalProblemId],
    } : {}),
  };
}

/** Replay for native-linked localization: an English extension payload maps to its hi/pa twin by ID. */
export function replayPgkExtensionQuestion(payload: Record<string, unknown>, language: PgkExtensionLanguageV1) {
  const id = String(payload.questionId ?? "");
  if (!hasPgkExtensionSeed(payload)) {
    throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  }
  const target = id.replace(/-EN$/, `-${language.toUpperCase()}`);
  const row = pgkExtensionPayload(target, language) as Record<string, any>;
  if (row.cpId !== payload.cpId) throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  return { stem: row.stem, explanation: row.explanation, options: [...row.options], correctIndex: row.correctIndex };
}
