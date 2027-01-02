import { PUN_001_ITEM_REVISION_POLICY } from "../../lib/question-studio-quality";
import {withReviewExercises,reviewLimits,reviewCapacity} from "../../punjabi-v1/packages/PUN-001/checkpoints/expansion/review";
import { originBatch, compoundBatch, voiceBatch, meaningBatch, speechBatch, partsBatch, clauseBatch, phraseBatch } from "../pun-origin-selection";
import { CP020_AUTHORITY_COUNT, CP020_CAPACITY, CP020_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP020";
import { cpTitles, supplements, capacities, addedCapacity, addedSources } from "../../punjabi-v1/packages/PUN-001/checkpoints/supplement";
import { punDirectKey, punKey } from "../pun-selection";
import { directStem, EXAM_STYLE } from "../pun-direct-style";
import {addedFamilies, extraCapacity, extraLimits} from "../../punjabi-v1/packages/PUN-001/checkpoints/expansion";
import type {
  PunjabiDifficulty,
  PunjabiGeneratedQuestion,
} from "../../punjabi-v1/core/types";
import { CP001_FAMILIES, CP001_ADDED_CAPACITY, CP001_ADDED_WORDS, getCP001BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP001";
import { CP002_FAMILIES, CP002_LIMITS, getCP002BreadthReport, balancedDiagnosisSeed } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP002";
import { CP003_FAMILIES, cp003RetryStride, getCP003BreadthReport, contextCount, contextCapacity } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP003";
import { CP004_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP004";
import { CP005_FAMILIES, getCP005BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP005";
import { CP006_FAMILIES, getCP006BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP006";
import { CP007_FAMILIES, cp007PairRanks, getCP007BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP007";
import { CP008_FAMILIES, getCP008BreadthReport, affixRank } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP008";
import { CP009_FAMILIES, getCP009BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP009";
import { CP010_FAMILIES, getCP010BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP010";
import { CP011_FAMILIES, getCP011BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP011";
import { CP012_FAMILIES, getCP012BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP012";
import { CP013_FAMILIES, getCP013BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP013";
import { CP014_BATCH_LIMITS, CP014_FAMILIES, getCP014BreadthReport } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP014";
import { CP015_AUTHORITY_COUNT, CP015_BATCH_LIMITS, CP015_CAPACITY, CP015_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP015";
import { CP016_AUTHORITY_COUNT, CP016_BATCH_LIMITS, CP016_CAPACITY, CP016_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP016";
import { CP017_AUTHORITY_COUNT, CP017_BATCH_LIMITS, CP017_CAPACITY, CP017_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP017";
import { CP018_AUTHORITY_COUNT, CP018_BATCH_LIMITS, CP018_CAPACITY, CP018_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP018";
import { CP019_AUTHORITY_COUNT, CP019_BATCH_LIMITS, CP019_CAPACITY, CP019_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP019";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../engine-types";

export const PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1 = "PUN-001" as const;
export const PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1 = "review-only" as const;
export const PUN_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1 =
  "PUN-001-OWNER-APPROVED-CHAPTER-INTEGRATION-2026-09-20" as const;
export const PUN_001_REVISION_POLICY_V1 = PUN_001_ITEM_REVISION_POLICY;

type PunjabiFamily = Readonly<{
  familyId: string;
  subtype: string;
  targetDifficulties: readonly PunjabiDifficulty[];
  generate: (seed: number, difficulty: PunjabiDifficulty) => PunjabiGeneratedQuestion;
}>;

type CpDefinition = Readonly<{
  cpId: string;
  families: readonly PunjabiFamily[];
}>;

const baseDefinitions: readonly CpDefinition[] = [
  { cpId: "PUN-001-CP001", families: CP001_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP002", families: CP002_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP003", families: CP003_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP004", families: CP004_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP005", families: CP005_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP006", families: CP006_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP007", families: CP007_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP008", families: CP008_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP009", families: CP009_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP010", families: CP010_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP011", families: CP011_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP012", families: CP012_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP013", families: CP013_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP014", families: CP014_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP015", families: CP015_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP016", families: CP016_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP017", families: CP017_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP018", families: CP018_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP019", families: CP019_FAMILIES as readonly PunjabiFamily[] },
  { cpId: "PUN-001-CP020", families: CP020_FAMILIES as readonly PunjabiFamily[] },
];

const cpDefinitions: readonly CpDefinition[] = baseDefinitions.map(cp=>({
  ...cp, families:[...cp.families,...addedFamilies(cp.cpId.slice(-5)),
    ...supplements.filter(set=>set.cpId===cp.cpId).flatMap(set=>set.families)].map(f=>withReviewExercises(cp.cpId,f)),
})).concat(supplements.filter(set=>!baseDefinitions.some(cp=>cp.cpId===set.cpId))
  .map(set=>({...set,families:[...set.families,...addedFamilies(set.cpId.slice(-5))]}))).sort((a,b)=>a.cpId.localeCompare(b.cpId));

export const PUN_001_QUESTION_STUDIO_CP_IDS_V1 = Object.freeze(
  cpDefinitions.map((definition) => definition.cpId),
);

const idioms = getCP011BreadthReport();
const syntax = getCP013BreadthReport();
const proverbs = getCP012BreadthReport();
const reading = getCP014BreadthReport();
// Frozen totals for the checkpoints whose corpora have not changed since closure.
// F08 is registered separately through expansion, including its 123 contexts.
const spelling = getCP002BreadthReport();
const modifiers = getCP005BreadthReport();
const verbs = getCP006BreadthReport();
const relations = getCP007BreadthReport();
const phrases = getCP010BreadthReport();
const vocabulary = getCP009BreadthReport();
const affixes = getCP008BreadthReport();
const finitePools = new Map<string,{capacities: Record<string,number>}>([
  ["PUN-001-CP008", affixes], ["PUN-001-CP009", vocabulary],
  ["PUN-001-CP010", phrases], ["PUN-001-CP011", idioms],
  ["PUN-001-CP012", proverbs], ["PUN-001-CP013", syntax],
  ["PUN-001-CP014", reading],
  ["PUN-001-CP015", {capacities:Object.fromEntries(CP015_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]))}],
  ["PUN-001-CP016", {capacities:Object.fromEntries(CP016_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]))}],
  ["PUN-001-CP017", {capacities:Object.fromEntries(CP017_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]))}],
]);
const FIXED_AUTHORITIES = syntax.totalAtomicAuthorities - 223 + phrases.totalAtomicAuthorities - 177 + vocabulary.totalAtomicAuthorities - 268 + affixes.totalAtomicAuthorities - 503 + relations.totalAtomicAuthorities - 197 + 3024 - 331 + verbs.totalAtomicAuthorities - 375 - 261 + modifiers.totalAtomicAuthorities + contextCount;
const FIXED_CAPACITY = syntax.totalSemanticCapacity - 33696 + phrases.totalSemanticCapacity - 25293 + vocabulary.totalSemanticCapacity - 66463 + affixes.totalSemanticCapacity - 38927 + relations.totalSemanticCapacity - 6459 + 9755410965 - 1462 + verbs.totalSemanticCapacity - 9731687658 - 100333 + modifiers.totalSemanticCapacity + contextCapacity;
const finiteSelectors = new Set<string>([
  ...CP015_BATCH_LIMITS.keys(), ...CP016_BATCH_LIMITS.keys(), ...CP017_BATCH_LIMITS.keys(), ...CP018_BATCH_LIMITS.keys(), ...CP019_BATCH_LIMITS.keys(), ...capacities.keys(),
  "PUN-001-CP019-F16",
]);
// Small sets that run out instead of repeating when they are picked by name.
const selectedOnceOnly = new Set(["CP001-F42", "CP004-F11", "CP004-F12", "CP004-F13", "CP004-F14", "CP004-F15", "CP005-F22", "CP005-F91", "CP005-F92"].map(id=>"PUN-001-"+id));
const batchLimits = new Map<string, number>([...extraLimits, ...CP014_BATCH_LIMITS, ...CP015_BATCH_LIMITS, ...CP016_BATCH_LIMITS, ...CP017_BATCH_LIMITS, ...CP018_BATCH_LIMITS, ...CP019_BATCH_LIMITS, ...capacities, ...reviewLimits]);
const verbLimits = new Map<string, number>(Object.entries(verbs.capacities));
for (const family of addedFamilies("CP006")) {
  verbLimits.set(family.familyId, extraLimits.get(`PUN-001-CP006-${family.familyId}`)!);
}
const cp003Capacity: Record<string, number> = getCP003BreadthReport().capacities;
const relationLimits = new Map<string, number>(
  CP007_FAMILIES.map(f => [f.familyId, f.semanticCapacity] as const),
);
for (const f of addedFamilies("CP007")) {
  relationLimits.set(f.familyId, extraLimits.get(`PUN-001-CP007-${f.familyId}`)!);
}
const cp001Capacity: Record<string, number> = getCP001BreadthReport().capacities;
// The chapter runtime generates review candidates. Only an approved version
// receives the release permissions in admin-question-conversion.
const lifecycle = Object.freeze({
  reviewSurfaceRequired: true,
  reviewRunPersistenceAllowed: true,
  canonicalQuestionPersistenceAllowed: true,
  manualApprovalRequired: true,
  questionBankStatus: "READY_FOR_STORAGE",
  questionBankWritable: true,
  questionBankAcceptanceMode: "FULL_RELEASE",
  questionBankAcceptanceAuthority: "PUN_001_MANUAL_APPROVAL_V1",
  testEligibility: "PENDING_APPROVAL",
  testEligible: false,
  mockTestEligible: false,
  publiclyPublishable: false,
  automaticStudentPublication: false,
  productionReleaseAuthorized: false,
} as const);
const difficulties: readonly PunjabiDifficulty[] = ["Easy", "Medium", "Hard"];

function normalizedText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function stableSeed(value: string) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0) + 1;
}

function at<T>(items: readonly T[], index: number): T {
  if (!items.length) throw new Error("PUN-001 deterministic selection received an empty pool");
  return items[((index % items.length) + items.length) % items.length]!;
}

function normalizeCount(count: number | undefined) {
  if (count == null) return 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("PUN-001 review generation requires count between 1 and 50");
  }
  return count;
}

function normalizeLanguage(language: QuestionStudioGenerationRequest["language"]) {
  if (!language || language === "pa") return "pa" as const;
  throw new Error("PUN-001 Question Studio supports approved Punjabi (pa) learner text only");
}

function normalizeDifficulty(
  difficulty: QuestionStudioGenerationRequest["difficulty"],
): PunjabiDifficulty | "Mixed" {
  if (!difficulty || difficulty === "Mixed") return "Mixed";
  if (difficulty === "Easy" || difficulty === "Medium" || difficulty === "Hard") {
    return difficulty;
  }
  throw new Error("PUN-001 difficulty must be Easy, Medium, Hard, or Mixed");
}

function selectorValues(request: QuestionStudioGenerationRequest) {
  return [request.patternId, request.canonicalProblemId, request.questionLanguageId]
    .map((value) => normalizedText(value).toUpperCase())
    .filter(Boolean);
}

type Selection = Readonly<{
  cpId?: string;
  familyId?: string;
}>;

function parseSelector(value: string): Selection | null {
  if (value === PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1) return {};
  const match = value.match(/^PUN-001-CP(00[1-9]|01[0-9]|02[0-7])(?:-(F\d{2}))?$/);
  if (!match) return null;
  return {
    cpId: `PUN-001-CP${match[1]}`,
    familyId: match[2],
  };
}

function normalizeSelection(request: QuestionStudioGenerationRequest): Selection {
  const values = selectorValues(request);
  const parsed = values.map((value) => ({ value, parsed: parseSelector(value) }));
  const unknown = parsed.find((entry) => !entry.parsed);
  if (unknown) throw new Error(`Unknown PUN-001 selector ${unknown.value}`);

  const cpIds = parsed.flatMap((entry) => entry.parsed?.cpId ? [entry.parsed.cpId] : []);
  const familySelections = parsed.flatMap((entry) =>
    entry.parsed?.familyId && entry.parsed.cpId
      ? [`${entry.parsed.cpId}-${entry.parsed.familyId}`]
      : [],
  );
  if (new Set(cpIds).size > 1) {
    throw new Error(`Conflicting PUN-001 CP selectors ${cpIds.join(", ")}`);
  }
  if (new Set(familySelections).size > 1) {
    throw new Error(`Conflicting PUN-001 family selectors ${familySelections.join(", ")}`);
  }

  const familySelection = familySelections[0];
  return {
    cpId: cpIds[0],
    familyId: familySelection?.split("-").at(-1),
  };
}

function findCp(cpId: string) {
  const cp = cpDefinitions.find((definition) => definition.cpId === cpId);
  if (!cp) throw new Error(`Unknown PUN-001 checkpoint ${cpId}`);
  return cp;
}

function chooseDifficulty(
  requested: PunjabiDifficulty | "Mixed",
  family: PunjabiFamily | undefined,
  seed: number,
): PunjabiDifficulty {
  if (family) {
    if (requested !== "Mixed") {
      if (!family.targetDifficulties.includes(requested)) {
        throw new Error(
          `PUN-001 family ${family.familyId} does not support ${requested}`,
        );
      }
      return requested;
    }
    return at(family.targetDifficulties, seed - 1);
  }
  return requested === "Mixed" ? at(difficulties, seed - 1) : requested;
}

const examStyleDefinitions = cpDefinitions.map(cp => ({
  ...cp, families: cp.families.filter(f => EXAM_STYLE.has(cp.cpId + "-" + f.familyId)),
}));
// Some chapters have no exam-style question at every level. A whole-subject run skips them.
function examStyleCp(
  definitions: readonly CpDefinition[], cpId: string | undefined,
  difficulty: PunjabiDifficulty | "Mixed", ordinal: number,
) {
  const suits = (cp: CpDefinition) => difficulty === "Mixed" || cp.families.some(f => f.targetDifficulties.includes(difficulty));
  if (!cpId) return at(definitions.filter(suits), ordinal);
  const cp = definitions.find(candidate => candidate.cpId === cpId) ?? findCp(cpId);
  if (!suits(cp)) throw Object.assign(new Error(
    `${cpId.slice(-5)} has no exam-style ${difficulty} questions. Choose another difficulty or pick a question type by name.`),
    { statusCode: 409 });
  return cp;
}

function chooseFamily(
  cp: CpDefinition,
  difficulty: PunjabiDifficulty,
  explicitFamilyId: string | undefined,
  seed: number,
) {
  if (explicitFamilyId) {
    const family = cp.families.find((candidate) => candidate.familyId === explicitFamilyId);
    if (!family) {
      throw new Error(`${cp.cpId} has no family ${explicitFamilyId}`);
    }
    if (!family.targetDifficulties.includes(difficulty)) {
      throw new Error(`${cp.cpId} ${family.familyId} does not support ${difficulty}`);
    }
    return family;
  }

  const eligible = cp.families.filter((family) =>
    family.targetDifficulties.includes(difficulty),
  );
  if (!eligible.length) {
    throw new Error(`${cp.cpId} has no ${difficulty} family`);
  }
  return at(eligible, seed - 1);
}

export const PUN_001_PACKAGE_V1: QuestionStudioPackageDefinition = {
  engineId: "language-v1",
  packageId: PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1,
  subject: "Punjabi",
  topic: "Punjabi Grammar",
  subtopic: "Complete Chapter",
  label: "Punjabi · Grammar · PUN-001 · CP001–CP027",
  enabled: true,
  cpIds: [...PUN_001_QUESTION_STUDIO_CP_IDS_V1],
  supportedLanguages: ["pa"],
  supportedDifficulties: [...difficulties],
  difficultyFilterSupported: true,
  runtimeMode: PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1,
  supportedRuntimeModes: [PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1],
  reviewSurfaceRequired: lifecycle.reviewSurfaceRequired,
  manualApprovalRequired: lifecycle.manualApprovalRequired,
  questionBankStatus: lifecycle.questionBankStatus,
  questionBankWritable: lifecycle.questionBankWritable,
  questionBankAcceptanceMode: lifecycle.questionBankAcceptanceMode,
  questionBankAcceptanceAuthority: lifecycle.questionBankAcceptanceAuthority,
  testEligibility: lifecycle.testEligibility,
  testEligible: false,
  mockTestEligible: false,
  publiclyPublishable: false,
  automaticStudentPublication: false,
  productionReleaseAuthorized: false,
  metadata: {
    ...lifecycle,
    registrationAuthorityId: PUN_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
    approvedChapterIntegrationCommit: "a0b29d6f44269e052c28193c49fb97c0c9e11066",
    approvedCombinedContentTip: "b1c416e0463dd16c4e388864ba75877e0c727934",
    finalGapClosureMergeCommit: "b1c416e0463dd16c4e388864ba75877e0c727934",
    finalClosureDate: "2026-09-24",
    chapterFreezeStatus: "CP001_027_EDITORIAL_REVIEW_PENDING",
    cpTitles,
    pendingEditorialCheckpoints: [...PUN_001_QUESTION_STUDIO_CP_IDS_V1],
    atomicAuthorityCount: FIXED_AUTHORITIES + spelling.authorityCount + CP001_ADDED_WORDS + idioms.totalAtomicAuthorities + proverbs.totalAtomicAuthorities
      + reading.totalAtomicAuthorities
      + CP015_AUTHORITY_COUNT + CP016_AUTHORITY_COUNT + CP017_AUTHORITY_COUNT + CP018_AUTHORITY_COUNT + CP019_AUTHORITY_COUNT + CP020_AUTHORITY_COUNT + extraCapacity + reviewCapacity + addedSources,
    questionFamilyCount: cpDefinitions.reduce((n, cp) => n + cp.families.length, 0),
    aggregateSemanticCapacity: FIXED_CAPACITY + spelling.totalSemanticCapacity + idioms.totalSemanticCapacity + proverbs.totalSemanticCapacity
      + reading.totalSemanticCapacity
      + CP015_CAPACITY + CP016_CAPACITY + CP017_CAPACITY + CP018_CAPACITY + CP019_CAPACITY + CP001_ADDED_CAPACITY + CP020_CAPACITY + extraCapacity + reviewCapacity + addedCapacity,
    humanReviewApproved: false,
    chapterContentComplete: true,
    reviewOnly: false,
    deterministicGeneration: true,
    sourceGeneratorOnly: true,
    revisionPolicy: PUN_001_REVISION_POLICY_V1,
    questionStudioGenerationEnabled: true,
    permanentQlAllocation: "NOT_ALLOCATED",
    cpCount: PUN_001_QUESTION_STUDIO_CP_IDS_V1.length,
    productionDifficultyClaimsAuthorized: false,
  },
};

export function isPun001QuestionStudioRequestV1(
  request: QuestionStudioGenerationRequest,
) {
  const packageId = normalizedText(request.packageId).toUpperCase();
  if (packageId) return packageId === PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1;

  if (selectorValues(request).some((value) => value.startsWith("PUN-001"))) {
    return true;
  }

  const subject = normalizedText(request.subject).toLowerCase();
  const topic = normalizedText(request.topic).toLowerCase();
  const subtopic = normalizedText(request.subtopic).toLowerCase();
  return (
    subject === "punjabi" &&
    (topic === "punjabi grammar" || topic === "grammar") &&
    (!subtopic || subtopic === "complete chapter")
  );
}

export const languageV1Pun001QuestionStudioAdapterV1: QuestionStudioEngineAdapter = {
  engineId: "language-v1",

  listPackages() {
    return [PUN_001_PACKAGE_V1];
  },

  async generate(
    request: QuestionStudioGenerationRequest,
  ): Promise<QuestionStudioGenerationResult> {
    if (!isPun001QuestionStudioRequestV1(request)) {
      throw new Error("language-v1 PUN-001 adapter requires a PUN-001 request");
    }
    if (
      request.runtimeMode &&
      request.runtimeMode !== PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1
    ) {
      throw new Error(
        `PUN-001 only supports ${PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1} runtime`,
      );
    }

    const language = normalizeLanguage(request.language);
    const count = normalizeCount(request.count);
    const requestedDifficulty = normalizeDifficulty(request.difficulty);
    const selection = normalizeSelection(request);
    const baseSeed = normalizedText(request.seed) || "pun001-question-studio-review-v1";
    const cpOffset = stableSeed(`${baseSeed}:cp`) - 1;
    const questions: Record<string, unknown>[] = [];
    const used = request.punExcludedKeys || request.punAllowPartial ? new Set(request.punExcludedKeys) : undefined;
    const examStyle = request.punExamStyle === true;
    const keyOf = examStyle ? punDirectKey : punKey;
    const wording = (stem: string) => examStyle ? directStem(stem) : stem;
    const definitions = examStyle ? examStyleDefinitions : cpDefinitions;
    const verbHistory = used ?? new Set<string>();
    const verbContexts = new Set<string>();
    // The same finite rank can be probed repeatedly as history fills up.
    // Keep the cache request-local and store only ranks that were visited.
    const verbDraws = new Map<string, {question: PunjabiGeneratedQuestion; key: string} | null>();
    const selectOrigin = originBatch(used, examStyle);
    const selectCompound = compoundBatch(used, examStyle);
    const selectVoice = voiceBatch(used, examStyle);
    const selectMeaning = meaningBatch(used, examStyle);
    const selectSpeech = speechBatch(used, examStyle);
    const selectParts = partsBatch(used, examStyle);
    const selectPhrase = phraseBatch(used, examStyle);
    const selectClause = clauseBatch(used, examStyle);
    const familyCounts = new Map<string, number>();
    const batchKeys = new Set<string>();
    // One cursor per family. Walk finite ranks at most once per request.
    const relationCursors = new Map<string,{rank:number; remaining:number; ranks?:number[]}>();
    const relationHistory = used ?? new Set<string>();
    const rankCursors = new Map<string,number>();
    let spellingIndex = 0;
    const seenByFamily = new Map<string, Set<string>>();

    // Seeded rotation gives each family a turn on fresh mixed requests.
    // With exclusions the existing selectors must be free to skip depleted pools.
    const rotate = selection.cpId && !selection.familyId && requestedDifficulty === "Mixed"
      && !used?.size && /^PUN-001-CP(004|005|018|019|021|022)$/.test(selection.cpId);
    try {
    for (let index = 0; index < count; index += 1) {
      const cp = examStyle && !selection.familyId
        ? examStyleCp(definitions, selection.cpId, requestedDifficulty, cpOffset + index)
        : selection.cpId ? findCp(selection.cpId) : at(cpDefinitions, cpOffset + index);
      const preliminarySeed = stableSeed(
        `${baseSeed}:${index}:${cp.cpId}:${selection.familyId ?? "AUTO"}`,
      );

      const preferred = rotate && index < cp.families.length
        ? at(cp.families, cpOffset + index) : undefined;
      const explicitFamily = selection.familyId
        ? cp.families.find((family) => family.familyId === selection.familyId)
        : preferred;
      if (selection.familyId && !explicitFamily) {
        throw new Error(`${cp.cpId} has no family ${selection.familyId}`);
      }

      const anyLevel = examStyle && !selection.familyId && requestedDifficulty === "Mixed";
      const levels = difficulties.filter(level => cp.families.some(f => f.targetDifficulties.includes(level)));
      let difficulty = examStyle && !explicitFamily && requestedDifficulty === "Mixed" ? at(levels, index) : chooseDifficulty(
        requestedDifficulty,
        explicitFamily,
        requestedDifficulty === "Mixed" && !explicitFamily ? index + 1 : preliminarySeed,
      );
      let family = preferred ?? chooseFamily(
        cp,
        difficulty,
        selection.familyId,
        preliminarySeed,
      );
      let generationSeed = stableSeed(
        `${baseSeed}:${index}:${cp.cpId}:${family.familyId}:${difficulty}`,
      );
      let question = family.generate(generationSeed, difficulty);
      const selector = cp.cpId + "-" + family.familyId;
      const limit = batchLimits.get(selector);
      const poolReport = finitePools.get(cp.cpId);
      if (poolReport) {
        const mixed=requestedDifficulty==="Mixed" && !!selection.cpId && !selection.familyId;
        const pool=selection.familyId?[family]:cp.families.filter(f=>mixed||f.targetDifficulties.includes(difficulty));
        const order=pool.map((_,i)=>at(pool,pool.indexOf(family)+i));
        order.sort((a,b)=>(familyCounts.get(a.familyId)??0)-(familyCounts.get(b.familyId)??0));
        let found=false;
        for(const candidate of order){
          const id=candidate.familyId;
          const slot=cp.cpId+"-"+id;
          const size = reviewLimits.get(slot) ?? poolReport.capacities[id] ?? batchLimits.get(slot);
          if (!size) throw new Error("Missing family capacity for " + slot);
          const start=stableSeed(baseSeed+":"+cp.cpId+":"+id)-1;
          const level=candidate.targetDifficulties[0]!;
          let offset=rankCursors.get(slot)??0;
          while(offset<size){
            // 1009 is prime and coprime to each CP009–CP017 capacity, including F09.
            const rank=poolReport!==affixes ? 1+(start+offset++*1009)%size : affixRank(id,size,start,offset++);
            rankCursors.set(slot,offset);
            const draw=candidate.generate(rank,level);
            const key=keyOf(draw.stem,draw.options,draw.id,draw.correctIndex);
            if(batchKeys.has(key)||used?.has(key)||used?.has(keyOf(draw.stem,draw.options)))continue;
            batchKeys.add(key);
            familyCounts.set(id,(familyCounts.get(id)??0)+1);
            family=candidate;
            question=draw;
            generationSeed=rank;
            difficulty=level;
            found=true;
            break;
          }
          if(found)break;
        }
        if(!found)throw Object.assign(new Error("No unused "+cp.cpId.slice(-5)+" questions remain for this selection."),{statusCode:409});
      } else if (cp.cpId === "PUN-001-CP006") {
        const mixed = requestedDifficulty === "Mixed" && !!selection.cpId && !selection.familyId;
        const pool = selection.familyId ? [family] : cp.families.filter(f =>
          mixed || f.targetDifficulties.includes(difficulty));
        const offset = mixed ? preliminarySeed - 1 : pool.indexOf(family);
        const order = pool.map((_, i) => at(pool, offset + i));
        order.sort((a,b) => (familyCounts.get(a.familyId) ?? 0) - (familyCounts.get(b.familyId) ?? 0));
        // A complete scan distinguishes an exhausted family from an unlucky seed.
        // Prefer unseen sentences before reusing them for another skill.
        let found = false;
        for (const candidate of order) {
          const size = reviewLimits.get(cp.cpId+"-"+candidate.familyId) ?? verbLimits.get(candidate.familyId)!;
          const level = candidate.targetDifficulties[0]!;
          // Both strides are coprime to their family sizes.
          const stride = candidate.familyId === "F08" ? 353 : candidate.familyId === "F06" ? 97 : 1;
          let best: PunjabiGeneratedQuestion | undefined;
          let bestScore = -1;
          for (let step = 0; step < size; step++) {
            const rank = 1 + (generationSeed - 1 + step * stride) % size;
            const slot = candidate.familyId + ":" + rank;
            let cached = verbDraws.get(slot);
            if (cached === undefined) {
              const draw = candidate.generate(rank, level);
              const key = keyOf(draw.stem, draw.options, draw.id, draw.correctIndex);
              cached = verbHistory.has(key) || used?.has(keyOf(draw.stem, draw.options))
                ? null : {question: draw, key};
              verbDraws.set(slot, cached);
            }
            if (!cached || verbHistory.has(cached.key)) continue;
            const draw = cached.question;
            const sources = draw.metadata.authorityIds;
            const score = sources.filter(id => !verbContexts.has(id)).length;
            if (score > bestScore) { best = draw; bestScore = score; }
            if (score === sources.length) break;
          }
          if (!best) continue;
          family = candidate;
          difficulty = level;
          generationSeed = best.metadata.seed;
          question = best;
          verbHistory.add(keyOf(best.stem, best.options, best.id, best.correctIndex));
          best.metadata.authorityIds.forEach(id => verbContexts.add(id));
          familyCounts.set(candidate.familyId, (familyCounts.get(candidate.familyId) ?? 0) + 1);
          found = true;
          break;
        }
        if (!found) throw Object.assign(new Error("No unused CP006 questions remain for this selection."), { statusCode: 409 });
      } else if (cp.cpId === "PUN-001-CP002") {
        const mixed = requestedDifficulty === "Mixed" && !!selection.cpId && !selection.familyId;
        const eligible = selection.familyId ? [family] : cp.families.filter(f =>
          mixed || f.targetDifficulties.includes(difficulty));
        const order = eligible.map((_,i)=>at(eligible,eligible.indexOf(family)+i));
        order.sort((a,b)=>(familyCounts.get(a.familyId)??0)-(familyCounts.get(b.familyId)??0));
        let found=false;
        for(const candidate of order) {
          const id=candidate.familyId;
          const size=CP002_LIMITS[id]!;
          const seedLabel=`${baseSeed}:${index}:${cp.cpId}:${id}`;
          // Use two independent seed parts to reach the entire F06 pool.
          const low=stableSeed(seedLabel)-1;
          const high=(stableSeed("upper:"+seedLabel)-1)%1048576;
          const initial=1+(high*4294967296+low)%size;
          const start=id==="F07" ? balancedDiagnosisSeed(initial,baseSeed,spellingIndex) : initial;
          const level=candidate.targetDifficulties[0]!;
          const attempts=Math.min(size,(used?.size??0)+batchKeys.size+1);
          for(let step=0;step<attempts;step++){
            const seed=1+(start-1+step)%size;
            const q=candidate.generate(seed,level);
            const key=keyOf(q.stem,q.options,q.id,q.correctIndex);
            if(batchKeys.has(key)||used?.has(key))continue;
            batchKeys.add(key);
            used?.add(key);
            familyCounts.set(id,(familyCounts.get(id)??0)+1);
            family=candidate;
            question=q;
            generationSeed=seed;
            difficulty=level;
            if(id==="F07")spellingIndex++;
            found=true;
            break;
          }
          if(found)break;
        }
        if(!found)throw Object.assign(new Error("No unused CP002 questions remain for this selection."),{statusCode:409});
      } else if (cp.cpId === "PUN-001-CP020" || cp.cpId === "PUN-001-CP021" || cp.cpId === "PUN-001-CP022" || cp.cpId === "PUN-001-CP023" || cp.cpId === "PUN-001-CP024" || cp.cpId === "PUN-001-CP025" || cp.cpId === "PUN-001-CP026" || cp.cpId === "PUN-001-CP027") {
        const selectVocabulary = cp.cpId === "PUN-001-CP020" ? selectOrigin : cp.cpId === "PUN-001-CP021" ? selectCompound : cp.cpId === "PUN-001-CP022" ? selectVoice : cp.cpId === "PUN-001-CP023" ? selectMeaning : cp.cpId === "PUN-001-CP024" ? selectSpeech : cp.cpId === "PUN-001-CP025" ? selectParts : cp.cpId === "PUN-001-CP026" ? selectClause : selectPhrase;
        const mixed = requestedDifficulty === "Mixed" && !!selection.cpId && !selection.familyId;
        ({ family, difficulty, generationSeed, question } = selectVocabulary(
          difficulty, mixed && !preferred, preferred?.familyId ?? selection.familyId, generationSeed, preliminarySeed - 1,
        ));
      } else if (cp.cpId === "PUN-001-CP001" || cp.cpId === "PUN-001-CP003") {
        // A different set of choices does not make a repeated prompt fresh.
        const mixed = requestedDifficulty === "Mixed" && !selection.familyId && !!selection.cpId && !!used;
        const eligible = selection.familyId ? [family] : cp.families.filter(f =>
          mixed || f.targetDifficulties.includes(difficulty));
        const offset = mixed ? (preliminarySeed - 1) % eligible.length : eligible.indexOf(family);
        const ordered = eligible.map((_, i) => at(eligible, offset + i));
        // Fresh draws cover eligible families before revisiting them. Keep
        // seeded replay order and the whole-chapter difficulty cycle intact.
        if (used) ordered.sort((a,b) =>
          (familyCounts.get(a.familyId) ?? 0) - (familyCounts.get(b.familyId) ?? 0));
        const firstSeed = generationSeed;
        let found = false;
        for (const candidate of ordered) {
          if (found) break;
          family = candidate;
          if (mixed) difficulty = candidate.targetDifficulties[0]!;
          const isCP3 = cp.cpId === "PUN-001-CP003";
          const capacity = isCP3
            ? cp003Capacity[family.familyId] ?? batchLimits.get(cp.cpId + "-" + family.familyId)!
            : reviewLimits.get(cp.cpId+"-"+family.familyId) ?? cp001Capacity[family.familyId] ?? batchLimits.get(cp.cpId + "-" + family.familyId)!;
          const stride = isCP3 ? cp003RetryStride(capacity) : 1;
          const attempts = Math.min(capacity, batchKeys.size + (used?.size ?? 0) + 1);
          for (let step = 0; step < attempts; step++) {
            generationSeed = firstSeed + (step * stride) % capacity;
            question = family.generate(generationSeed, difficulty);
            const stem = question.stem.normalize("NFC").trim();
            if (!isCP3 && batchKeys.has(stem)) continue;
            const key = keyOf(stem, question.options, question.id, question.correctIndex);
            if (used?.has(key) || (isCP3 && batchKeys.has(key))) continue;
            familyCounts.set(family.familyId, (familyCounts.get(family.familyId) ?? 0) + 1);
            batchKeys.add(isCP3 ? key : stem);
            used?.add(key);
            found = true;
            break;
          }
        }
        if (!found) throw Object.assign(new Error(
          `No unused ${difficulty} questions remain for ${selection.familyId ?? cp.cpId}. Reduce the count or change the selection.`),
          { statusCode: 409 });
      } else if (cp.cpId === "PUN-001-CP007") {
        const mixed = requestedDifficulty === "Mixed" && !!selection.cpId && !selection.familyId;
        const pool = selection.familyId ? [family] : cp.families.filter(f =>
          mixed || f.targetDifficulties.includes(difficulty));
        const offset = mixed ? preliminarySeed - 1 : pool.indexOf(family);
        const order = pool.map((_, i) => at(pool, offset + i));
        order.sort((a, b) => (familyCounts.get(a.familyId) ?? 0) - (familyCounts.get(b.familyId) ?? 0));
        let found = false;
        for (const candidate of order) {
          const id = candidate.familyId;
          const size = relationLimits.get(id)!;
          let cursor = relationCursors.get(id);
          if (!cursor) {
            const start = stableSeed(baseSeed + ":" + cp.cpId + ":" + id) - 1;
            cursor = id === "F08" || id === "F09"
              ? { rank:0, remaining:size, ranks:cp007PairRanks(id,start) }
              : { rank:start % size, remaining:size };
            relationCursors.set(id, cursor);
          }
          const level = candidate.targetDifficulties[0]!;
          while (cursor.remaining > 0) {
            const rank = cursor.ranks?.[cursor.rank] ?? cursor.rank + 1;
            cursor.rank = (cursor.rank + 1) % size;
            cursor.remaining--;
            const draw = candidate.generate(rank, level);
            const key = keyOf(draw.stem, draw.options, draw.id, draw.correctIndex);
            if (relationHistory.has(key) || used?.has(keyOf(draw.stem, draw.options))) continue;
            relationHistory.add(key);
            familyCounts.set(id, (familyCounts.get(id) ?? 0) + 1);
            family = candidate;
            difficulty = level;
            question = draw;
            generationSeed = rank;
            found = true;
            break;
          }
          if (found) break;
        }
        if (!found) throw Object.assign(new Error("No unused CP007 questions remain for this selection."), {statusCode:409});
      } else if (finiteSelectors.has(selector) || (selection.familyId && (selectedOnceOnly.has(selector) || (cp.cpId==="PUN-001-CP005" && !!limit && !!used)))) {
        // Scan every permitted question before reporting exhaustion. Keep CP and difficulty fixed.
        const eligible = selection.familyId ? [family] : cp.families.filter(f =>
          f.targetDifficulties.includes(difficulty));
        // A mixed website run moves on to another level when one is used up.
        if (anyLevel) eligible.push(...cp.families.filter(f => !eligible.includes(f)));
        const offset = eligible.indexOf(family);
        const start = generationSeed;
        let found = false;
        for(let k=0; k<eligible.length && !found; k++){
          family = at(eligible,offset+k);
          if (anyLevel) difficulty = family.targetDifficulties[0]!;
          const length = batchLimits.get(cp.cpId+"-"+family.familyId)!;
          for (let step=0; step<length; step++) {
            generationSeed = start+step;
            question = family.generate(generationSeed,difficulty);
            const key = keyOf(question.stem,question.options);
            if (used?.has(key) || batchKeys.has(key)) continue;
            batchKeys.add(key);
            used?.add(key);
            found = true;
            break;
          }
        }
        if (!found) throw Object.assign(new Error(
          `No unused ${difficulty} questions remain for ${cp.cpId}. Reduce the count or change the selection.`),
          { statusCode: 409 });
      } else if (used) {
        // Stay in the selected checkpoint and difficulty. Rotate eligible families
        // when a small family runs out, without widening an explicit selector.
        let key = keyOf(question.stem, question.options);
        for (let retry = 1; used.has(key) && retry <= 256; retry++) {
          if (anyLevel && retry > 64) difficulty = at(levels, index + retry);
          family = chooseFamily(cp, difficulty, selection.familyId, preliminarySeed + retry);
          generationSeed = stableSeed(`${baseSeed}:${index}:${cp.cpId}:${family.familyId}:${difficulty}:retry:${retry}`);
          question = family.generate(generationSeed, difficulty);
          key = keyOf(question.stem, question.options);
        }
        if (used.has(key)) throw Object.assign(
          new Error(`Could not find enough unused Punjabi Grammar questions for ${cp.cpId} (${difficulty}). Try a smaller batch or another selection.`),
          { statusCode: 409 },
        );
        used.add(key);
      } else if (limit) {
        // Only apply this to families with one distinct prompt and answer per ordinal.
        const promptKey = () => `${question.stem}\n${question.options[question.correctIndex]}`;
        const seen = seenByFamily.get(selector) ?? new Set<string>();
        if (seen.size >= limit) seen.clear();
        for (let i = 0; i < seen.size && seen.has(promptKey()); i++) {
          generationSeed++;
          question = family.generate(generationSeed, difficulty);
        }
        seen.add(promptKey());
        seenByFamily.set(selector, seen);
      }

      if (question.metadata.cpId !== cp.cpId) {
        throw new Error(
          `PUN-001 generator returned ${question.metadata.cpId} for selected ${cp.cpId}`,
        );
      }
      if (question.metadata.familyId !== family.familyId) {
        throw new Error(
          `PUN-001 generator returned family ${question.metadata.familyId} for selected ${family.familyId}`,
        );
      }

      questions.push({
        ...lifecycle,
        id: question.id,
        questionId: question.id,
        packageId: PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1,
        patternId: `${cp.cpId}-${family.familyId}`,
        cpId: cp.cpId,
        familyId: family.familyId,
        subtype: question.metadata.subtype,
        subject: "Punjabi",
        topic: "Punjabi Grammar",
        subtopic: cp.cpId,
        language,
        locale: "pa-IN",
        script: "Guru",
        stem: wording(question.stem),
        text: wording(question.stem),
        options: [...question.options],
        correctIndex: question.correctIndex,
        correct: question.correctIndex,
        explanation: question.explanation,
        difficulty: question.difficulty,
        difficultyLabel: question.difficulty,
        authorityIds: [...question.metadata.authorityIds],
        generatorRevision: question.metadata.generatorRevision,
        fingerprint: question.metadata.fingerprint,
        sourceLifecycle: question.metadata.lifecycle,
        generationSeed,
        registrationStatus: "REGISTERED_MANUAL_APPROVAL",
        registrationAuthorityId: PUN_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
        humanReviewApproved: false,
        reviewOnly: false,
        questionStudioDiscoverable: true,
        questionStudioGenerationEnabled: true,
        runtimeRegistered: true,
        readOnly: false,
        revisionPolicy: PUN_001_REVISION_POLICY_V1,
        permanentQlAllocation: "NOT_ALLOCATED",
        questionBankWritable: lifecycle.questionBankWritable,
        testEligible: false,
        mockTestEligible: false,
        publiclyPublishable: false,
        productionReleased: false,
      });
    }

    } catch (error) {
      if (!request.punAllowPartial || (error as {statusCode?: number})?.statusCode !== 409) throw error;
    }
    return {
      questions,
      generationContext: {
        ...lifecycle,
        engineId: "language-v1",
        packageId: PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1,
        runtimeMode: PUN_001_QUESTION_STUDIO_RUNTIME_MODE_V1,
        registrationStatus: "REGISTERED_MANUAL_APPROVAL",
        registrationAuthorityId: PUN_001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
        humanReviewApproved: questions.every(q => q.humanReviewApproved === true),
        reviewOnly: false,
        revisionPolicy: PUN_001_REVISION_POLICY_V1,
        permanentQlAllocation: "NOT_ALLOCATED",
        language,
        requestedDifficulty,
        selectedCpId: selection.cpId ?? "DETERMINISTIC_CHAPTER_ROTATION",
        selectedFamilyId: selection.familyId ?? "DETERMINISTIC_ELIGIBLE_FAMILY",
        seed: baseSeed,
        count: questions.length,
        ...(request.punAllowPartial ? { requestedCount: count, shortfall: count - questions.length } : {}),
      },
    };
  },
};

// Preview is read-only. A full batch means at least 50, never an exact lifetime total.
export async function previewPunFamilyV1(request: QuestionStudioGenerationRequest) {
  if (!normalizeSelection(request).familyId) throw new Error("Select a Punjabi question family");
  const result = await languageV1Pun001QuestionStudioAdapterV1.generate({
    ...request, count: 50, punAllowPartial: true,
  });
  return { availableThisBatch: result.questions.length, reachedBatchLimit: result.questions.length === 50 };
}

export function punFamilyCatalogV1() {
  return cpDefinitions.flatMap(cp => cp.families.map(f => ({
    id: cp.cpId + "-" + f.familyId,
    name: String(("name" in f && f.name) || f.subtype),
    difficulties: [...f.targetDifficulties],
  })));
}
