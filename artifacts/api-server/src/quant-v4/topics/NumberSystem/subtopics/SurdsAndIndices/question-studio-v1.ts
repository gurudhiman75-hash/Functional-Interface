import { examVariant } from "./exam-variants";
import { examPaper } from "./exam-paper";
import { createHash, randomUUID } from "node:crypto";

import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../../question-studio/standard-lifecycle";

import {
  SRI_PERMANENT_ALLOCATION_V1,
  getSriPermanentAllocationByQlId,
  type SriPermanentAllocationEntryV1,
  type SriPermanentPackageId,
  type SriPermanentQlId,
} from "./permanent-allocation-v1";
import { generateSriPermanentEnglishQuestionV1 } from "./permanent-runtime-v1";
import {
  generateSriPermanentMultilingualFrozenQuestionV1,
  SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1,
} from "./permanent-multilingual-freeze-v1";
import { SRI_CHAPTER_MANIFEST, assertSriReleaseLocks } from "./chapter-manifest";
import type { SriCheckpointId, SriDiscoveryQuestion } from "./discovery-types";

export const SRI_QUESTION_STUDIO_RELEASE_ID_V1 = "SRI-QS-MULTILINGUAL-FROZEN-V1" as const;
export const SRI_QUESTION_STUDIO_LANGUAGES_V1 = ["en", "hi", "pa"] as const;
export const SRI_QUESTION_STUDIO_DIFFICULTIES_V1 = ["Easy", "Medium", "Hard"] as const;
export const SRI_QUESTION_STUDIO_DIFFICULTY_POLICY_V1 = "SRI-QS-PERMANENT-CONTRACT-DIFFICULTY-V2" as const;
export const SRI_QUESTION_STUDIO_OPTION_POLICY_V1 = "SRI-QS-SEEDED-BALANCED-ROTATION-V1" as const;

export type SriQuestionStudioLanguageV1 = typeof SRI_QUESTION_STUDIO_LANGUAGES_V1[number];
export type SriQuestionStudioDifficultyV1 = typeof SRI_QUESTION_STUDIO_DIFFICULTIES_V1[number];

export type SriQuestionStudioRequestV1 = Readonly<{
  packageId?: string;
  archetypeId?: string;
  patternId?: string;
  topic?: string;
  subtopic?: string;
  canonicalProblemId?: string;
  cpId?: string;
  questionLanguageId?: string;
  difficulty?: unknown;
  language?: string;
  seed?: string;
  count?: number;
}>;

const PACKAGE_LABELS: Readonly<Record<SriPermanentPackageId, string>> = Object.freeze({
  "SRI-001": "Indices, Exponents & Power Structure",
  "SRI-002": "Surds, Radicals & Rationalisation",
});

const PACKAGE_CHECKPOINTS: Readonly<Record<SriPermanentPackageId, readonly SriCheckpointId[]>> = Object.freeze({
  "SRI-001": Object.freeze(["SRI-CP-001", "SRI-CP-002", "SRI-CP-003", "SRI-CP-004", "SRI-CP-005", "SRI-CP-006"] as const),
  "SRI-002": Object.freeze(["SRI-CP-007", "SRI-CP-008", "SRI-CP-009", "SRI-CP-010", "SRI-CP-011", "SRI-CP-012"] as const),
});

/**
 * Difficulty is a Question Studio routing policy only; it never mutates the
 * frozen learner content. V2 routes by permanent learner contract rather than
 * by checkpoint, because a single checkpoint may contain materially different
 * burdens (for example direct-law evaluation and domain-proof tasks).
 */
const DIFFICULTY_BY_RETAINED_GROUP: Readonly<Record<string, SriQuestionStudioDifficultyV1>> = Object.freeze({
  "SRI-RG-001": "Easy", "SRI-RG-002": "Easy", "SRI-RG-003": "Medium", "SRI-RG-004": "Easy", "SRI-RG-005": "Easy", "SRI-RG-006": "Medium",
  "SRI-RG-007": "Easy", "SRI-RG-008": "Medium", "SRI-RG-009": "Medium", "SRI-RG-010": "Medium", "SRI-RG-011": "Medium", "SRI-RG-012": "Hard",
  "SRI-RG-013": "Medium", "SRI-RG-014": "Medium", "SRI-RG-015": "Medium",
  "SRI-RG-016": "Medium", "SRI-RG-017": "Medium", "SRI-RG-018": "Medium", "SRI-RG-019": "Hard",
  "SRI-RG-020": "Medium", "SRI-RG-021": "Medium", "SRI-RG-022": "Hard", "SRI-RG-023": "Hard", "SRI-RG-024": "Hard", "SRI-RG-025": "Hard",
  "SRI-RG-026": "Medium", "SRI-RG-027": "Hard", "SRI-RG-028": "Easy", "SRI-RG-029": "Medium",
  "SRI-RG-030": "Easy", "SRI-RG-031": "Easy", "SRI-RG-032": "Medium", "SRI-RG-033": "Easy",
  "SRI-RG-034": "Easy", "SRI-RG-035": "Medium", "SRI-RG-036": "Medium", "SRI-RG-037": "Easy", "SRI-RG-038": "Medium",
  "SRI-RG-040": "Medium", "SRI-RG-041": "Medium", "SRI-RG-042": "Hard", "SRI-RG-043": "Hard",
  "SRI-RG-044": "Hard", "SRI-RG-045": "Medium", "SRI-RG-046": "Hard", "SRI-RG-047": "Hard",
  "SRI-RG-048": "Medium", "SRI-RG-049": "Hard", "SRI-RG-050": "Medium", "SRI-RG-051": "Hard", "SRI-RG-052": "Hard", "SRI-RG-053": "Hard", "SRI-RG-054": "Hard", "SRI-RG-055": "Hard",
  "SRI-RG-056": "Medium", "SRI-RG-057": "Medium", "SRI-RG-058": "Hard", "SRI-RG-059": "Hard",
});

function difficultyForAllocation(allocation: SriPermanentAllocationEntryV1): SriQuestionStudioDifficultyV1 {
  const difficulty = DIFFICULTY_BY_RETAINED_GROUP[allocation.retainedGroupId];
  if (!difficulty) throw new Error(`Missing SRI difficulty policy for ${allocation.retainedGroupId} / ${allocation.qlId}.`);
  return difficulty;
}

function normalizeSelector(value: unknown) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isSriPackageId(value: unknown): value is SriPermanentPackageId {
  return value === "SRI-001" || value === "SRI-002";
}

function isSriQlId(value: unknown): value is SriPermanentQlId {
  const text = String(value ?? "");
  return /^SRI-(001|002)-QL-\d{3}$/.test(text)
    && SRI_PERMANENT_ALLOCATION_V1.some((entry) => entry.qlId === text);
}

function isSriCheckpointId(value: unknown): value is SriCheckpointId {
  const text = String(value ?? "");
  return /^SRI-CP-0(0[1-9]|1[0-2])$/.test(text);
}

export function isSriQuestionStudioRequestV1(request: SriQuestionStudioRequestV1) {
  if (isSriPackageId(request.packageId)) return true;
  if (isSriQlId(request.questionLanguageId)) return true;
  if (isSriCheckpointId(request.canonicalProblemId ?? request.cpId)) return true;

  const pattern = normalizeSelector(request.patternId ?? request.archetypeId);
  if (pattern === "sri" || pattern.startsWith("sri ") || pattern.includes("surds") || pattern.includes("indices")) return true;

  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  return (topic.includes("number system") || topic.includes("quant"))
    && (subtopic.includes("surd") || subtopic.includes("indice") || subtopic.includes("index") || subtopic.includes("radical"));
}

function normalizeLanguage(value: unknown): SriQuestionStudioLanguageV1 {
  const language = String(value ?? "en").trim().toLowerCase();
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error(`SRI Question Studio does not support language ${language}.`);
}

function normalizeDifficulty(value: unknown): SriQuestionStudioDifficultyV1 | null {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text || text === "mixed" || text === "all") return null;
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  throw new Error(`Unsupported SRI Question Studio difficulty ${text}.`);
}

function stableOffset(value: string, modulo: number) {
  const digest = createHash("sha256").update(value).digest();
  return digest.readUInt32BE(0) % modulo;
}

/** Balance within a batch and across numbered seed families without changing frozen authorities. */
function optionOffset(batchSeed: string): number {
  const numbered = /^(.*):(\d+)$/.exec(batchSeed);
  return numbered
    ? (stableOffset(`${numbered[1]}:option-order`, 4) + Number(BigInt(numbered[2]!) % 4n)) % 4
    : stableOffset(`${batchSeed}:option-order`, 4);
}

function localeForLanguage(language: SriQuestionStudioLanguageV1) {
  return language === "en" ? "en-IN" as const : language === "hi" ? "hi-IN" as const : "pa-IN" as const;
}

function assertFrozenAuthorityAvailable() {
  assertSriReleaseLocks();
  if (!SRI_CHAPTER_MANIFEST.lifecycle.englishFrozen || !SRI_CHAPTER_MANIFEST.lifecycle.multilingualFrozen) {
    throw new Error("SRI Question Studio requires the approved English and multilingual frozen authorities.");
  }
  if (!SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1.multilingualFrozen) {
    throw new Error("SRI Question Studio requires explicit multilingual freeze approval.");
  }
  if (
    SRI_CHAPTER_MANIFEST.lifecycle.questionBankWritesEnabled
    || SRI_CHAPTER_MANIFEST.lifecycle.testEligibilityEnabled
    || SRI_CHAPTER_MANIFEST.lifecycle.publicPublicationEnabled
  ) {
    throw new Error("SRI downstream release locks opened unexpectedly before Question Studio activation.");
  }
}

function generateFrozenAuthority(
  qlId: SriPermanentQlId,
  externalSeed: string,
  language: SriQuestionStudioLanguageV1,
) {
  if (language === "en") return generateSriPermanentEnglishQuestionV1(qlId, externalSeed);
  return generateSriPermanentMultilingualFrozenQuestionV1(qlId, externalSeed, language === "hi" ? "hi-IN" : "pa-IN");
}

function normalizeFrozenQuestion(
  authority: ReturnType<typeof generateFrozenAuthority>,
  allocation: SriPermanentAllocationEntryV1,
  language: SriQuestionStudioLanguageV1,
  requestSeed: string,
  difficulty: SriQuestionStudioDifficultyV1,
  presentationCorrectIndex: 0 | 1 | 2 | 3,
) {
  const question = examVariant(authority.question as SriDiscoveryQuestion);
  if (
    authority.lifecycle.questionStudioDiscoverable
    || authority.lifecycle.questionStudioGenerationEnabled
    || authority.lifecycle.questionBankWritable
    || authority.lifecycle.testEligible
    || authority.lifecycle.publiclyPublishable
  ) {
    throw new Error(`${allocation.qlId}: frozen authority crossed its pre-Question-Studio lifecycle boundary.`);
  }
  if (!question.verification.solverVerifierAgree || !question.verification.exactlyOneCorrectOption || !question.verification.domainValid) {
    throw new Error(`${allocation.qlId}: frozen SRI source failed answer/domain verification.`);
  }
  if (question.options[question.correctIndex]?.canonicalKey !== question.answer.canonicalKey) {
    throw new Error(`${allocation.qlId}: frozen SRI correct-option binding drift.`);
  }

  const paper = examPaper(question, language);
  if (new Set(paper.options).size !== 4 || paper.options[question.correctIndex] !== paper.answer) {
    throw new Error(`${allocation.qlId}: rendered choices must be unique and include the verified answer.`);
  }
  const answerLabel = language === "hi" ? "उत्तर" : language === "pa" ? "ਉੱਤਰ" : "Answer";
  const explanation = Object.freeze({
    standard: "SRI-HUMAN-WORKED-SOLUTION-V1" as const,
    given: [...paper.stem.matchAll(/\\\((.*?)\\\)/g)].map(([expression]) => expression).join(", "),
    asked: paper.stem,
    method: paper.method,
    working: Object.freeze(paper.working),
    answer: paper.answer,
    lines: Object.freeze([paper.method, ...paper.working, answerLabel + " — " + paper.answer]),
  });
  const rotation = (question.correctIndex - presentationCorrectIndex + 4) % 4;
  const presentationOptions = [...question.options.slice(rotation), ...question.options.slice(0, rotation)];
  const identity = createHash("sha256").update(JSON.stringify({
    qlId: allocation.qlId,
    locale: localeForLanguage(language),
    seed: authority.sourceSeed,
    stem: paper.stem,
    answer: question.answer.canonicalKey,
    optionPresentationPolicy: SRI_QUESTION_STUDIO_OPTION_POLICY_V1,
    choices: paper.options,
    presentationCorrectIndex,
  })).digest("hex").slice(0, 20);

  return Object.freeze({
    packageId: allocation.packageId,
    canonicalProblemId: allocation.checkpointId,
    questionLanguageId: allocation.qlId,
    qlId: allocation.qlId,
    qlTitle: allocation.title,
    permanentSolveModeId: authority.permanentSolveModeId,
    retainedGroupId: allocation.retainedGroupId,
    questionId: `SRI-${allocation.qlId.slice(4)}-${language.toUpperCase()}-${identity}`,
    stem: paper.stem,
    options: Object.freeze(presentationOptions.map((_, i) => paper.options[(i + rotation) % 4]!)),
    optionMetadata: Object.freeze(presentationOptions.map((option) => Object.freeze({
      canonicalKey: option.canonicalKey,
      misconceptionId: option.misconceptionId,
      isCorrect: option.canonicalKey === question.answer.canonicalKey,
    }))),
    correctIndex: presentationCorrectIndex,
    optionPresentationPolicy: SRI_QUESTION_STUDIO_OPTION_POLICY_V1,
    answer: paper.answer,
    canonicalAnswerKey: question.answer.canonicalKey,
    difficultyBand: difficulty,
    difficultyPolicy: SRI_QUESTION_STUDIO_DIFFICULTY_POLICY_V1,
    language,
    locale: localeForLanguage(language),
    runtimeMode: "QUESTION_STUDIO_ACTIVE" as const,
    reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY" as const,
    questionStudioDiscoverable: true as const,
    questionStudioGenerationEnabled: true as const,
    questionBankStatus: "NOT_STORED" as const,
    questionBankWritable: false as const,
    testEligibility: "INELIGIBLE" as const,
    testEligible: false as const,
    mockTestEligible: false as const,
    publiclyPublishable: false as const,
    automaticStudentPublication: false as const,
    explanation,
    explanationStandard: explanation.standard,
    proofEvents: question.proofEvents,
    verification: question.verification,
    state: question.state,
    sourceCandidateId: authority.sourceCandidateId,
    sourceCheckpointId: authority.sourceCheckpointId,
    permanentCheckpointId: authority.checkpointId,
    sourceSeed: authority.sourceSeed,
    requestSeed,
    englishFingerprint: authority.englishFingerprint,
    validation: Object.freeze({ ok: true as const, valid: true as const, errors: Object.freeze([] as string[]) }),
    traceability: Object.freeze({
      releaseId: SRI_QUESTION_STUDIO_RELEASE_ID_V1,
      editorialVersion: "SRI-EXAM-V2",
      localizationFreezeId: language === "en" ? null : "SRI-ML-V1-FROZEN",
      approvedLocalizationArtifactId: SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1.approvedArtifactId,
      approvedLocalizationArtifactDigest: SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1.approvedArtifactDigest,
      packageId: allocation.packageId,
      checkpointId: allocation.checkpointId,
      permanentQlId: allocation.qlId,
      permanentSolveModeId: authority.permanentSolveModeId,
      retainedGroupId: allocation.retainedGroupId,
      sourceCandidateId: authority.sourceCandidateId,
      sourceCheckpointId: authority.sourceCheckpointId,
      sourceSeed: authority.sourceSeed,
      englishFingerprint: authority.englishFingerprint,
      difficultyPolicy: SRI_QUESTION_STUDIO_DIFFICULTY_POLICY_V1,
      optionPresentationPolicy: SRI_QUESTION_STUDIO_OPTION_POLICY_V1,
      examVariant: question.state.variant ?? null,
      sourceCorrectIndex: authority.question.correctIndex,
      questionStudioDiscoverable: true as const,
      questionStudioGenerationEnabled: true as const,
      questionBankWritable: false as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
    }),
  });
}

function toPreview(pkg: ReturnType<typeof normalizeFrozenQuestion>, index: number, count: number) {
  const { stem, options, answer, explanation: packageExplanation } = pkg;
  const explanationLines = packageExplanation.lines;
  const canonicalAnswer = Object.freeze({
    kind: "symbolic",
    value: pkg.answer,
    display: answer,
    rendered: answer,
    key: pkg.canonicalAnswerKey,
    rounding: "exact",
  });
  return Object.freeze({
    text: stem,
    stem,
    options,
    correct: pkg.correctIndex,
    correctIndex: pkg.correctIndex,
    answer,
    canonicalAnswer,
    explanation: explanationLines.join("\n\n"),
    packageExplanation,
    explanationStandard: pkg.explanationStandard,
    difficulty: pkg.difficultyBand,
    difficultyLabel: pkg.difficultyBand,
    difficultyPolicy: pkg.difficultyPolicy,
    optionPresentationPolicy: pkg.optionPresentationPolicy,
    patternId: pkg.packageId,
    section: "Quant",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    subtopic: "Surds & Indices",
    generationBackend: "quant-v4",
    debugSource: "quant-v4-sri-frozen-multilingual-runtime",
    packageSource: "quant-v4-sri-frozen-multilingual-runtime",
    packageId: pkg.packageId,
    canonicalProblemId: pkg.canonicalProblemId,
    questionLanguageId: pkg.questionLanguageId,
    qlId: pkg.qlId,
    qlTitle: pkg.qlTitle,
    questionId: pkg.questionId,
    seed: pkg.requestSeed,
    sourceSeed: pkg.sourceSeed,
    language: pkg.language,
    locale: pkg.locale,
    runtimeMode: pkg.runtimeMode,
    reviewStatus: pkg.reviewStatus,
    questionStudioDiscoverable: true,
    questionStudioGenerationEnabled: true,
    questionBankStatus: pkg.questionBankStatus,
    questionBankWritable: false,
    testEligibility: pkg.testEligibility,
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
    optionMetadata: pkg.optionMetadata,
    validation: pkg.validation,
    semanticMetadata: pkg.traceability,
    traceability: pkg.traceability,
    proceduralLogic: pkg.state,
    logic: pkg.state,
    proofEvents: pkg.proofEvents,
    verification: pkg.verification,
    englishFingerprint: pkg.englishFingerprint,
    questionIndex: index + 1,
    questionCount: count,
  });
}

function canonicalProblemsForPackage(packageId: SriPermanentPackageId) {
  return PACKAGE_CHECKPOINTS[packageId].map((checkpointId) => {
    const difficulties = [...new Set(
      SRI_PERMANENT_ALLOCATION_V1
        .filter((entry) => entry.packageId === packageId && entry.checkpointId === checkpointId)
        .map(difficultyForAllocation),
    )];
    return Object.freeze({
      id: checkpointId,
      label: checkpointId,
      difficulties: Object.freeze(difficulties),
    });
  });
}

export function listSriQuestionStudioPackagesV1() {
  assertFrozenAuthorityAvailable();
  return (["SRI-001", "SRI-002"] as const).map((packageId) => {
    const permanentQlIds = SRI_PERMANENT_ALLOCATION_V1.filter((entry) => entry.packageId === packageId).map((entry) => entry.qlId);
    return Object.freeze({
      id: packageId,
      packageId,
      type: "quant-v4",
      section: "Quant",
      domain: "quant",
      subject: "Quantitative Aptitude",
      topic: "Number System",
      subtopic: "Surds & Indices",
      name: `${packageId} ${PACKAGE_LABELS[packageId]}`,
      label: PACKAGE_LABELS[packageId],
      generationDomain: "quant-v4",
      cpIds: PACKAGE_CHECKPOINTS[packageId],
      canonicalProblems: Object.freeze(canonicalProblemsForPackage(packageId)),
      permanentQlCount: permanentQlIds.length,
      permanentQlIds: Object.freeze(permanentQlIds),
      supportedDifficulties: SRI_QUESTION_STUDIO_DIFFICULTIES_V1,
      supportedLanguages: SRI_QUESTION_STUDIO_LANGUAGES_V1,
      enabled: true,
      runtimeMode: "QUESTION_STUDIO_ACTIVE",
      supportedRuntimeModes: Object.freeze(["QUESTION_STUDIO_ACTIVE"]),
      reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      lifecycleId: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.lifecycleId,
      lifecycleStage: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.stage,
      reviewSurfaceRequired: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.reviewSurfaceRequired,
      manualApprovalRequired: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.manualApprovalRequired,
      explanationStandard: "SRI-HUMAN-WORKED-SOLUTION-V1",
      difficultyPolicy: SRI_QUESTION_STUDIO_DIFFICULTY_POLICY_V1,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      questionBankStatus: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankStatus,
      questionBankWritable: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankWritable,
      questionBankAcceptanceMode: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankAcceptanceMode,
      questionBankAcceptanceAuthority: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankAcceptanceAuthority,
      testEligibility: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.testEligibility,
      testEligible: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.testEligible,
      mockTestEligible: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.mockTestEligible,
      publiclyPublishable: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.publiclyPublishable,
      automaticStudentPublication: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.automaticStudentPublication,
      productionReleaseAuthorized: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.productionReleaseAuthorized,
      releaseId: SRI_QUESTION_STUDIO_RELEASE_ID_V1,
      editorialVersion: "SRI-EXAM-V2",
      localizationFreezeId: "SRI-ML-V1-FROZEN",
      approvedLocalizationArtifactId: SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1.approvedArtifactId,
    });
  });
}

function eligibleAllocations(request: SriQuestionStudioRequestV1, difficulty: SriQuestionStudioDifficultyV1 | null) {
  const packageId = String(request.packageId ?? "").trim();
  const checkpointId = String(request.canonicalProblemId ?? request.cpId ?? "").trim();
  const explicitQl = String(request.questionLanguageId ?? "").trim();

  if (packageId && !isSriPackageId(packageId)) throw new Error(`${packageId} is not an SRI Question Studio package.`);
  if (checkpointId && !isSriCheckpointId(checkpointId)) throw new Error(`${checkpointId} is not an SRI checkpoint.`);
  if (explicitQl && !isSriQlId(explicitQl)) throw new Error(`${explicitQl} is not a permanent SRI QL.`);

  if (explicitQl) {
    if (!isSriQlId(explicitQl)) throw new Error(`${explicitQl} is not a permanent SRI QL.`);
    const allocation = getSriPermanentAllocationByQlId(explicitQl);
    if (packageId && allocation.packageId !== packageId) throw new Error(`${explicitQl} is not owned by ${packageId}.`);
    if (checkpointId && allocation.checkpointId !== checkpointId) throw new Error(`${explicitQl} is not owned by ${checkpointId}.`);
    const qlDifficulty = difficultyForAllocation(allocation);
    if (difficulty && qlDifficulty !== difficulty) throw new Error(`${explicitQl} is routed as ${qlDifficulty}, not ${difficulty}.`);
    return [allocation];
  }

  const matches = SRI_PERMANENT_ALLOCATION_V1.filter((entry) =>
    (!packageId || entry.packageId === packageId)
    && (!checkpointId || entry.checkpointId === checkpointId)
    && (!difficulty || difficultyForAllocation(entry) === difficulty));
  if (matches.length === 0) throw new Error("No permanent SRI QLs match the requested Question Studio filters.");
  return matches;
}

export async function generateSriQuestionStudioBatchV1(request: SriQuestionStudioRequestV1 = {}) {
  assertFrozenAuthorityAvailable();
  const language = normalizeLanguage(request.language);
  const requestedDifficulty = normalizeDifficulty(request.difficulty);
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const allocations = eligibleAllocations(request, requestedDifficulty);
  const batchSeed = request.seed?.trim() || `question-studio:SRI:${language}:${randomUUID()}`;
  // Rotate each eligible CP independently. Exhaust the available QLs before repeating.
  const groups = new Map<string, SriPermanentAllocationEntryV1[]>();
  for (const entry of allocations) {
    const group = groups.get(entry.checkpointId) ?? [];
    group.push(entry);
    groups.set(entry.checkpointId, group);
  }
  const order = [...groups.keys()].sort((a, b) =>
    stableOffset(batchSeed + a, 0x7fffffff) - stableOffset(batchSeed + b, 0x7fffffff));
  const schedule: SriPermanentAllocationEntryV1[] = [];
  for (let round = 0; schedule.length < allocations.length; round++) {
    for (const cp of order) {
      const pool = groups.get(cp)!;
      if (round < pool.length) schedule.push(pool[(stableOffset(batchSeed + ":ql:" + cp, pool.length) + round) % pool.length]!);
    }
  }
  const optionStart = optionOffset(batchSeed);
  const questionPackages = [];
  const questions = [];

  for (let index = 0; index < count; index += 1) {
    const allocation = schedule[index % schedule.length]!;
    const itemSeed = `${batchSeed}:${allocation.qlId}:${index}`;
    const difficulty = difficultyForAllocation(allocation);
    const authority = generateFrozenAuthority(allocation.qlId, itemSeed, language);
    const normalized = normalizeFrozenQuestion(authority, allocation, language, itemSeed, difficulty, ((optionStart + index) % 4) as 0 | 1 | 2 | 3);
    questionPackages.push(normalized);
    questions.push(toPreview(normalized, index, count));
  }

  const packagesUsed = [...new Set(questionPackages.map((item) => item.packageId))];
  const checkpointsUsed = [...new Set(questionPackages.map((item) => item.canonicalProblemId))];
  return Object.freeze({
    generationContext: Object.freeze({
      generationDomain: "quant-v4",
      packageId: packagesUsed.length === 1 ? packagesUsed[0] : "SRI",
      chapterId: "SRI",
      canonicalProblemId: checkpointsUsed.length === 1 ? checkpointsUsed[0] : null,
      seed: batchSeed,
      timestamp: Date.now(),
      runtimeMode: "QUESTION_STUDIO_ACTIVE",
      reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      lifecycleStatus: "QUESTION_STUDIO_ACTIVE_SOURCE_ONLY",
      permanentQlCount: SRI_PERMANENT_ALLOCATION_V1.length,
      explanationStandard: "SRI-HUMAN-WORKED-SOLUTION-V1",
      difficultyPolicy: SRI_QUESTION_STUDIO_DIFFICULTY_POLICY_V1,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      questionBankStatus: "NOT_STORED",
      questionBankWritable: false,
      testEligibility: "INELIGIBLE",
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
      releaseId: SRI_QUESTION_STUDIO_RELEASE_ID_V1,
      editorialVersion: "SRI-EXAM-V2",
      localizationFreezeId: "SRI-ML-V1-FROZEN",
      approvedLocalizationArtifactId: SRI_PERMANENT_MULTILINGUAL_FREEZE_APPROVAL_V1.approvedArtifactId,
      language,
      locale: localeForLanguage(language),
      requestedDifficulty,
      eligibleCheckpoints: order,
      coveredCheckpoints: checkpointsUsed,
      missingCheckpoints: order.filter(cp => !checkpointsUsed.some(used => cp === used)),
      packageFilter: request.packageId ?? null,
      checkpointFilter: request.canonicalProblemId ?? request.cpId ?? null,
      explicitQl: request.questionLanguageId ?? null,
    }),
    questionPackages: Object.freeze(questionPackages),
    questions: Object.freeze(questions),
  });
}
