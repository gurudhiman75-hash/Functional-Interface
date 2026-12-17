import { IOP_001_ENGLISH_FREEZE_AUTHORITY } from "./english-freeze-authority.ts";
import { generateIopEnglishReviewCaselet } from "./english-review-generator.ts";
import { getIopEnglishSourceModes, IOP_ENGLISH_SOURCE_MODES } from "./english-production.ts";
import { IOP_001_LOCALIZATION_FREEZE_AUTHORITY } from "./localization-freeze-authority.ts";
import type { IopEnglishProductionCaselet } from "./english-production-types.ts";
import {
  getIopPermanentAuthority,
  IOP_001_PERMANENT_QL_AUTHORITIES,
  type IopPermanentQlId,
} from "./permanent-authorities.ts";
import {
  buildIopLearnerSet,
  IOP_LEARNER_KINDS,
  IOP_LEARNER_QUESTIONS_PER_SET,
  iopLearnerKindsFor,
  type IopLearnerKind,
  type IopLearnerQuestion,
  type IopLearnerSet,
} from "./learner-v2/build.ts";

export const IOP_001_QUESTION_STUDIO_PACKAGE_ID = "IOP-001" as const;
export const IOP_001_QUESTION_STUDIO_LANGUAGES = ["en", "hi", "pa"] as const;
export type Iop001QuestionStudioLanguage = (typeof IOP_001_QUESTION_STUDIO_LANGUAGES)[number];
export type Iop001QuestionStudioDifficulty = "Easy" | "Medium" | "Hard";

export type Iop001QuestionStudioRequest = Readonly<{
  packageId?: string;
  archetypeId?: string;
  patternId?: string;
  topic?: string;
  subtopic?: string;
  exam?: string;
  subject?: string;
  canonicalProblemId?: string;
  cpId?: string;
  qlId?: string;
  sourceModeId?: string;
  solveMode?: IopLearnerKind | string;
  difficulty?: Iop001QuestionStudioDifficulty | string | number;
  language?: Iop001QuestionStudioLanguage;
  questionLanguageId?: string;
  seed?: string;
  count?: number;
}>;

type SourceCaselet = IopEnglishProductionCaselet;

const QL_IDS = IOP_001_PERMANENT_QL_AUTHORITIES.map((authority) => authority.qlId) as readonly IopPermanentQlId[];
/** Exam question forms the learner layer can write. */
export const IOP_001_QUESTION_STUDIO_SOLVE_MODES: readonly IopLearnerKind[] = IOP_LEARNER_KINDS;
const SOLVE_MODES: readonly IopLearnerKind[] = IOP_LEARNER_KINDS;
export const IOP_001_LEARNER_LAYER = "IOP_001_LEARNER_V2" as const;

const QL001_MEDIUM_SOURCE_MODES = new Set([
  "QL001_WORD_LENGTH_ASC_LEFT",
  "QL001_NUMBER_DIGIT_SUM_ASC_LEFT",
  "QL001_WORD_LENGTH_DESC_RIGHT",
]);

export const IOP_001_QUESTION_STUDIO_BLOCKED_VOCABULARY = [
  "sphynx",
  "gypsy",
  "syzygy",
  "myrrh",
  "psych",
  "spryly",
  "tryst",
  "trysts",
  "slyly",
] as const;
const BLOCKED_EXAM_VOCABULARY = new Set<string>(IOP_001_QUESTION_STUDIO_BLOCKED_VOCABULARY);

export function getIop001SourceModeDifficulty(sourceModeId: string): Iop001QuestionStudioDifficulty {
  if (sourceModeId.startsWith("QL001_")) {
    return QL001_MEDIUM_SOURCE_MODES.has(sourceModeId) ? "Medium" : "Easy";
  }
  if (/^QL00[234]_/.test(sourceModeId)) return "Medium";
  return "Hard";
}

function supportedDifficultiesForQl(qlId: IopPermanentQlId): readonly Iop001QuestionStudioDifficulty[] {
  return [...new Set(getIopEnglishSourceModes(qlId).map((mode) => getIop001SourceModeDifficulty(mode.sourceModeId)))];
}

export const IOP_001_QUESTION_STUDIO_PACKAGE = Object.freeze({
  id: IOP_001_QUESTION_STUDIO_PACKAGE_ID,
  packageId: IOP_001_QUESTION_STUDIO_PACKAGE_ID,
  type: "reasoning-v1",
  section: "Reasoning",
  domain: "reasoning",
  topic: "Reasoning",
  subtopic: "Input Output",
  chapterId: "REAS-INP",
  examProfile: "BANKING",
  examProfileScope: "BANKING_INPUT_OUTPUT_GENERIC",
  name: "IOP-001 Machine Input–Output",
  label: "Input–Output — 8 Frozen Machine Families",
  generationDomain: "reasoning-v1",
  cpIds: [...QL_IDS],
  qlIds: [...QL_IDS],
  canonicalProblems: IOP_001_PERMANENT_QL_AUTHORITIES.map((authority) => ({
    id: authority.qlId,
    label: `${authority.qlId} — ${authority.title}`,
    supportedDifficulties: supportedDifficultiesForQl(authority.qlId),
  })),
  sourceModes: IOP_ENGLISH_SOURCE_MODES.map((mode) => ({
    id: mode.sourceModeId,
    qlId: mode.qlId,
    label: mode.title,
    difficulty: getIop001SourceModeDifficulty(mode.sourceModeId),
    solveModes: [...iopLearnerKindsFor(mode.sourceModeId)],
  })),
  supportedDifficulties: ["Easy", "Medium", "Hard"],
  supportedLanguages: [...IOP_001_QUESTION_STUDIO_LANGUAGES],
  enabled: true,
  runtimeMode: "STANDARD_QUESTION_STUDIO",
  supportedRuntimeModes: ["STANDARD_QUESTION_STUDIO"],
  freezeStatus: "ENGLISH_HINDI_PUNJABI_FROZEN",
  reviewStatus: "REVIEW_REQUIRED",
  questionBankStatus: "NOT_STORED",
  testEligibility: "INELIGIBLE",
  publiclyPublishable: false,
  mockTestEligible: false,
  manualApprovalRequired: true,
  automaticStudentPublication: false,
} as const);

function hashSeed(value: string): number {
  let hash = 2166136261 >>> 0;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash || 0x9e3779b9;
}

function normalizeSelector(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeDifficulty(value: unknown): Iop001QuestionStudioDifficulty | undefined {
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "easy") return "Easy";
    if (normalized === "medium" || normalized === "moderate") return "Medium";
    if (normalized === "hard") return "Hard";
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    if (value >= 6) return "Hard";
    if (value >= 3) return "Medium";
    return "Easy";
  }
  return undefined;
}

function normalizeSolveMode(value: unknown): IopLearnerKind | undefined {
  const normalized = String(value ?? "").trim().toUpperCase().replace(/[\s-]+/g, "_");
  return SOLVE_MODES.find((mode) => mode === normalized);
}

function assertBankingExamProfile(request: Iop001QuestionStudioRequest): void {
  const exam = String(request.exam ?? "").trim();
  if (!exam) return;
  const normalized = exam.toLowerCase();
  if (/\b(?:bank|banking|ibps|sbi|rbi|nabard)\b/.test(normalized)) return;
  throw new Error(
    `IOP-001 is currently validated for Banking exam profiles only; '${exam}' is not an approved IOP exam profile. `
    + "Do not tag these machine Input-Output questions to SSC, Railway or Punjab State exams without a separate source audit.",
  );
}

function requestedSourceMode(request: Iop001QuestionStudioRequest): string | undefined {
  const explicit = String(request.sourceModeId ?? "").trim();
  if (explicit) return explicit;
  const pattern = String(request.patternId ?? "").trim();
  return IOP_ENGLISH_SOURCE_MODES.some((mode) => mode.sourceModeId === pattern) ? pattern : undefined;
}

function requestedQl(request: Iop001QuestionStudioRequest): IopPermanentQlId | undefined {
  const ids = [request.qlId, request.canonicalProblemId, request.cpId,
    ...[request.questionLanguageId, request.patternId].filter(v=>String(v??"").trim().toUpperCase().startsWith("IOP-QL-"))]
    .map(v=>String(v??"").trim().toUpperCase()).filter(Boolean);
  if (new Set(ids).size>1) throw new Error("Conflicting IOP QL selectors");
  const explicit = ids[0];
  if (explicit) {
    if (!(QL_IDS as readonly string[]).includes(explicit)) throw new Error(`Unknown IOP Question Studio QL '${explicit}'.`);
    return explicit as IopPermanentQlId;
  }
  const sourceModeId = requestedSourceMode(request);
  if (!sourceModeId) return undefined;
  const mode = IOP_ENGLISH_SOURCE_MODES.find((candidate) => candidate.sourceModeId === sourceModeId);
  if (!mode) throw new Error(`Unknown IOP source mode '${sourceModeId}'.`);
  return mode.qlId;
}

function modeMatches(
  mode: (typeof IOP_ENGLISH_SOURCE_MODES)[number],
  difficulty?: Iop001QuestionStudioDifficulty,
  solveMode?: IopLearnerKind,
): boolean {
  if (difficulty && getIop001SourceModeDifficulty(mode.sourceModeId) !== difficulty) return false;
  if (solveMode && !iopLearnerKindsFor(mode.sourceModeId).includes(solveMode)) return false;
  return true;
}

function qlCandidates(request: Iop001QuestionStudioRequest): readonly IopPermanentQlId[] {
  const explicit = requestedQl(request);
  const difficulty = normalizeDifficulty(request.difficulty);
  const solveMode = normalizeSolveMode(request.solveMode);
  if (request.solveMode && !solveMode) throw new Error(`Unknown IOP solve mode '${String(request.solveMode)}'.`);

  let candidates = explicit ? [explicit] : [...QL_IDS];
  if (difficulty || solveMode) {
    candidates = candidates.filter((qlId) =>
      getIopEnglishSourceModes(qlId).some((mode) => modeMatches(mode, difficulty, solveMode)),
    );
  }
  if (candidates.length === 0) {
    throw new Error("No IOP Question Studio machine family matches the requested QL, difficulty and solve mode.");
  }
  return candidates;
}

function modeFor(
  qlId: IopPermanentQlId,
  seed: string,
  requested?: string,
  solveMode?: IopLearnerKind,
  difficulty?: Iop001QuestionStudioDifficulty,
) {
  const modes = getIopEnglishSourceModes(qlId).filter((mode) => modeMatches(mode, difficulty, solveMode));
  if (requested) {
    const exact = modes.find((mode) => mode.sourceModeId === requested);
    if (!exact) {
      const qualifiers = [difficulty, solveMode].filter(Boolean).join(" / ");
      throw new Error(`${requested} is not available for ${qlId}${qualifiers ? ` / ${qualifiers}` : ""}.`);
    }
    return exact;
  }
  if (modes.length === 0) throw new Error(`No source mode available for ${qlId}.`);
  return modes[hashSeed(`${seed}|MODE`) % modes.length]!;
}

function localeFor(language: Iop001QuestionStudioLanguage): "hi-IN" | "pa-IN" | "en-IN" {
  if (language === "hi") return "hi-IN";
  if (language === "pa") return "pa-IN";
  return "en-IN";
}

function caseletUsesBlockedExamVocabulary(caselet: SourceCaselet): boolean {
  const visibleInput = [...caselet.demonstration.input, ...caselet.target.input];
  return visibleInput.some((token) => BLOCKED_EXAM_VOCABULARY.has(String(token).trim().toLowerCase()));
}

function standardQuestion(
  caselet: SourceCaselet,
  set: IopLearnerSet,
  question: IopLearnerQuestion,
  language: Iop001QuestionStudioLanguage,
  sequence: number,
) {
  const authority = getIopPermanentAuthority(caselet.qlId);
  const prompt = set.sharedPrompt;
  const canonicalCaselet = caselet.caseletId;
  const questionId = `${canonicalCaselet}-Q${question.order}`;
  const correctOptions = question.options.filter((option) => option === question.answer).length;
  return {
    text: `${prompt}\n\n${question.stem}`,
    stem: question.stem,
    originalStem: question.stem,
    sharedPrompt: prompt,
    options: [...question.options],
    correct: question.answerIndex,
    correctIndex: question.answerIndex,
    answer: question.answer,
    canonicalAnswer: question.answer,
    explanation: question.explanation,
    richExplanation: {
      rule: question.rule,
      working: question.working,
      conclusion: question.answer,
    },
    difficulty: caselet.difficulty,
    difficultyLabel: caselet.difficulty,
    examProfile: "BANKING",
    patternId: caselet.sourceModeId,
    packageId: IOP_001_QUESTION_STUDIO_PACKAGE_ID,
    section: "Reasoning",
    topic: "Reasoning",
    subtopic: "Input Output",
    chapterId: "REAS-INP",
    checkpointId: authority.checkpoints[0],
    qlId: caselet.qlId,
    canonicalProblemId: caselet.qlId,
    solveMode: question.kind,
    questionFormat: set.format,
    learnerLayer: IOP_001_LEARNER_LAYER,
    language,
    locale: localeFor(language),
    generationBackend: "reasoning-v1",
    debugSource: "reasoning-v1-iop-001-standard-question-studio",
    questionId,
    localizedQuestionId: `${questionId}:${language}`,
    canonicalItemId: `${canonicalCaselet}:Q${question.order}`,
    questionLanguageId: `${canonicalCaselet}:Q${question.order}:${language}`,
    explanationId: `${canonicalCaselet}:Q${question.order}:EXPL:${language}`,
    seed: caselet.seed,
    sourceModeId: caselet.sourceModeId,
    sourceEvidenceIds: [...caselet.sourceEvidenceIds],
    machineTrace: {
      demonstration: caselet.demonstration,
      target: caselet.target,
    },
    printedTrace: set.rows,
    shownSteps: set.shownSteps,
    questionParams: question.params,
    runtimeMode: "STANDARD_QUESTION_STUDIO",
    reviewStatus: "REVIEW_REQUIRED",
    questionBankStatus: "NOT_STORED",
    questionBankWritable: false,
    questionBankEligible: false,
    testEligibility: "INELIGIBLE",
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
    publicReleaseStatus: "LOCKED",
    reviewOnly: true,
    manualApprovalRequired: true,
    releaseFreezeStatus: "MULTILINGUAL_FROZEN_QS_REVIEW_ONLY",
    integrationAuthority: "IOP_001_MULTILINGUAL_FROZEN_QUESTION_STUDIO_V1",
    sequence,
    traceability: {
      packageId: IOP_001_QUESTION_STUDIO_PACKAGE_ID,
      qlId: caselet.qlId,
      sourceModeId: caselet.sourceModeId,
      caseletId: caselet.caseletId,
      canonicalCaseletId: canonicalCaselet,
      solveMode: question.kind,
      questionFormat: set.format,
      learnerLayer: IOP_001_LEARNER_LAYER,
      sourceEvidenceIds: [...caselet.sourceEvidenceIds],
      englishFreezeSha256: IOP_001_ENGLISH_FREEZE_AUTHORITY.approvedLearnerContentSha256,
      localizationFreezeSha256: IOP_001_LOCALIZATION_FREEZE_AUTHORITY.canonicalLocalizedLearnerContentSha256,
    },
    validation: {
      sourceWhitelisted: caselet.safeguards.sourceWhitelisted,
      ruleIdentifiable: caselet.safeguards.ruleIdentifiable,
      oracleParity: caselet.safeguards.oracleParity,
      queryOracleParity: caselet.safeguards.queryOracleParity,
      independentSolverParity: true,
      englishFrozen: true,
      localizationFrozen: true,
      examVocabularySafe: !caseletUsesBlockedExamVocabulary(caselet),
      examProfileApproved: true,
      optionCount: question.options.length,
      distinctOptions: new Set(question.options).size === question.options.length,
      exactlyOneCorrectOption: correctOptions === 1 && question.options[question.answerIndex] === question.answer,
    },
  } as const;
}

export function isIop001StandardQuestionStudioRequest(request: Iop001QuestionStudioRequest): boolean {
  const explicitPackage = String(request.packageId ?? request.archetypeId ?? "").trim().toUpperCase();
  if (explicitPackage === IOP_001_QUESTION_STUDIO_PACKAGE_ID) return true;
  const ql = String(request.qlId ?? request.canonicalProblemId ?? request.cpId ?? "").trim().toUpperCase();
  if ((QL_IDS as readonly string[]).includes(ql)) return true;
  const mode = requestedSourceMode(request);
  if (mode && IOP_ENGLISH_SOURCE_MODES.some((candidate) => candidate.sourceModeId === mode)) return true;
  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  return [topic, subtopic].some((value) => value === "input output" || value === "machine input output" || value === "input output reasoning");
}

export function listIop001StandardQuestionStudioPackages() {
  return [IOP_001_QUESTION_STUDIO_PACKAGE];
}

export function generateIop001StandardQuestionStudioBatch(
  request: Iop001QuestionStudioRequest = {},
) {
  if (!isIop001StandardQuestionStudioRequest({ ...request, packageId: request.packageId ?? IOP_001_QUESTION_STUDIO_PACKAGE_ID })) {
    throw new Error("An IOP-001 Question Studio request is required.");
  }
  assertBankingExamProfile(request);
  const language = request.language ?? "en";
  if (!(IOP_001_QUESTION_STUDIO_LANGUAGES as readonly string[]).includes(language)) {
    throw new Error(`IOP-001 does not support Question Studio language '${String(language)}'.`);
  }
  const count = Math.max(1, Math.min(100, Math.floor(Number(request.count ?? 10) || 10)));
  const requestedMode = requestedSourceMode(request);
  const solveMode = normalizeSolveMode(request.solveMode);
  const difficulty = normalizeDifficulty(request.difficulty);
  const candidates = qlCandidates(request);
  const baseSeed = String(request.seed ?? "IOP-001:QUESTION-STUDIO");
  const questions: ReturnType<typeof standardQuestion>[] = [];
  const usedCaselets: Array<{ qlId: IopPermanentQlId; sourceModeId: string; seed: string }> = [];

  for (let attempt = 0; questions.length < count && attempt < count * 12 + 64; attempt += 1) {
    const qlId = candidates[hashSeed(`${baseSeed}|QL|${attempt}`) % candidates.length]!;
    // Semantic generation must be language-neutral. Localization is a projection
    // of the same frozen machine state, not a separately seeded question.
    const caseletSeed = `${baseSeed}|${qlId}|${attempt}`;
    const mode = modeFor(qlId, caseletSeed, requestedMode, solveMode, difficulty);
    const caselet = generateIopEnglishReviewCaselet(caseletSeed, qlId, mode.sourceModeId);
    if (caseletUsesBlockedExamVocabulary(caselet)) continue;
    const alternateCaselet = generateIopEnglishReviewCaselet(`${caseletSeed}|ALT`, qlId, mode.sourceModeId);
    const set = buildIopLearnerSet(
      {
        qlId,
        sourceModeId: mode.sourceModeId,
        seed: caseletSeed,
        demonstration: caselet.demonstration,
        target: caselet.target,
        alternate: caseletUsesBlockedExamVocabulary(alternateCaselet) ? undefined : alternateCaselet.target,
      },
      language,
      { onlyKind: solveMode, questionCount: Math.min(IOP_LEARNER_QUESTIONS_PER_SET, count - questions.length) },
    );
    if (!set) continue;
    usedCaselets.push({ qlId, sourceModeId: mode.sourceModeId, seed: caseletSeed });
    for (const question of set.questions) {
      questions.push(standardQuestion(caselet, set, question, language, questions.length + 1));
      if (questions.length >= count) break;
    }
  }

  if (questions.length !== count) {
    throw new Error(`IOP-001 could generate only ${questions.length} of ${count} requested Question Studio questions.`);
  }

  return {
    generationContext: {
      generationDomain: "reasoning-v1" as const,
      packageId: IOP_001_QUESTION_STUDIO_PACKAGE_ID,
      chapterId: "REAS-INP" as const,
      examProfile: "BANKING" as const,
      requestedExam: String(request.exam ?? "").trim() || undefined,
      qlId: requestedQl(request),
      sourceModeId: requestedMode,
      solveMode,
      difficulty,
      language,
      locale: localeFor(language),
      requestedCount: count,
      generatedCount: questions.length,
      runtimeMode: "STANDARD_QUESTION_STUDIO" as const,
      questionStudioRegistrationStatus: "REGISTERED_STANDARD" as const,
      questionStudioStagingStatus: "MULTILINGUAL_FROZEN_REVIEW_QUEUE" as const,
      questionStudioDiscoverable: true as const,
      questionStudioGeneratable: true as const,
      persistenceAllowed: false as const,
      reviewStatus: "REVIEW_REQUIRED" as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      manualApprovalRequired: true as const,
      blockedExamVocabulary: [...IOP_001_QUESTION_STUDIO_BLOCKED_VOCABULARY],
      englishFreezeSha256: IOP_001_ENGLISH_FREEZE_AUTHORITY.approvedLearnerContentSha256,
      localizationFreezeSha256: IOP_001_LOCALIZATION_FREEZE_AUTHORITY.canonicalLocalizedLearnerContentSha256,
      learnerLayer: IOP_001_LEARNER_LAYER,
      caselets: usedCaselets,
    },
    questionPackages: [],
    questions,
  };
}
