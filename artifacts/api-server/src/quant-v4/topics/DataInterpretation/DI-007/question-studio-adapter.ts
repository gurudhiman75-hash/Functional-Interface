import { hashSeed } from "../DI-001/exact";
import {
  DI007_PERMANENT_OWNERSHIP,
  DI007_PERMANENT_QLS,
  DI007_PERMANENT_RELEASE_ID,
  getDi007PermanentQl,
  type Di007PermanentQlDescriptor,
} from "./permanent-ql-registry";
import { generateDi007PermanentQuestion } from "./permanent-question-generator";
import { DI007_LOCALIZATION_RELEASE_ID, localizeDi007Question } from "./localization-review-v1";
import type { Di007V2Difficulty, Di007V2ExamProfile } from "./missing-v2-types";

export const DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID = "DI-CP-007" as const;
export const DI007_QUESTION_STUDIO_RUNTIME_MODE = "DI007_PERMANENT_MULTILINGUAL_REVIEW_V1" as const;

export type Di007QuestionStudioRequest = Readonly<{
  packageId?: string;
  archetypeId?: string;
  patternId?: string;
  topic?: string;
  subtopic?: string;
  canonicalProblemId?: string;
  cpId?: string;
  difficulty?: unknown;
  language?: string;
  questionLanguageId?: string;
  seed?: string;
  count?: number;
  examProfile?: string;
}>;

function normalizeSelector(value: unknown) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function isDi007QuestionStudioRequest(request: Di007QuestionStudioRequest) {
  const packageId = normalizeSelector(request.packageId ?? request.archetypeId);
  const patternId = normalizeSelector(request.patternId);
  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  const qlId = String(request.questionLanguageId ?? "").trim().toUpperCase();
  const cpId = String(request.canonicalProblemId ?? request.cpId ?? "").trim().toUpperCase();
  return packageId === "di 007"
    || patternId === "di 007"
    || Boolean(getDi007PermanentQl(qlId))
    || cpId === DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID
    || (topic === "data interpretation" && ["missing data", "missing di", "missing table", "missing data interpretation"].includes(subtopic));
}

function normalizeDifficulty(value: unknown): Di007V2Difficulty | undefined {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (normalized === "easy") return "Easy";
  if (normalized === "medium" || normalized === "moderate") return "Medium";
  if (normalized === "hard") return "Hard";
  return undefined;
}

function normalizeProfile(value: unknown): Di007V2ExamProfile {
  const normalized = normalizeSelector(value);
  if (!normalized) return "BANKING_PRELIMS";
  if (normalized.includes("mains")) return "BANKING_MAINS";
  if (normalized.includes("bank") || normalized.includes("ibps") || normalized.includes("sbi") || normalized.includes("rrb")) return "BANKING_PRELIMS";
  // SSC Tier I and Tier II missing-value tables sit at the Prelims level: whole numbers and a single recovery step.
  if (normalized.includes("ssc") || normalized.includes("cgl") || normalized.includes("chsl") || normalized.includes("mts") || normalized.includes("cpo") || normalized.includes("punjab")) return "BANKING_PRELIMS";
  throw new Error(`DI-007 does not support exam profile '${String(value ?? "")}'.`);
}

function stableOrder(items: readonly Di007PermanentQlDescriptor[], seed: string) {
  return [...items]
    .map((descriptor) => ({ descriptor, rank: hashSeed(`${seed}:${descriptor.qlId}`) }))
    .sort((left, right) => left.rank - right.rank || left.descriptor.qlId.localeCompare(right.descriptor.qlId))
    .map(({ descriptor }) => descriptor);
}

function eligibleDescriptors(profile: Di007V2ExamProfile, difficulty?: Di007V2Difficulty) {
  const filtered = DI007_PERMANENT_QLS.filter(
    (descriptor) => descriptor.supportedProfiles.includes(profile) && (!difficulty || descriptor.difficulty === difficulty),
  );
  if (!filtered.length) throw new Error(`DI-007 has no permanent English review QL for ${profile}${difficulty ? ` at ${difficulty} difficulty` : ""}.`);
  return filtered;
}

function resolveExplicitQl(request: Di007QuestionStudioRequest, profile: Di007V2ExamProfile, difficulty?: Di007V2Difficulty) {
  const qlId = String(request.questionLanguageId ?? "").trim().toUpperCase();
  if (!qlId) return undefined;
  const descriptor = getDi007PermanentQl(qlId);
  if (!descriptor) throw new Error(`Unknown DI-007 permanent QL '${qlId}'.`);
  if (!descriptor.supportedProfiles.includes(profile)) throw new Error(`${descriptor.qlId} is not supported for ${profile}.`);
  if (difficulty && descriptor.difficulty !== difficulty) throw new Error(`${descriptor.qlId} is ${descriptor.difficulty}, not requested ${difficulty}.`);
  return descriptor;
}

function explanationText(explanation: { keyIdea: string; steps: readonly string[] }) {
  return [explanation.keyIdea, ...explanation.steps].join("\n\n");
}

function toQuestionStudioPreview(
  source: ReturnType<typeof generateDi007PermanentQuestion>,
  descriptor: Di007PermanentQlDescriptor,
  context: { seed: string; index: number; count: number },
  language: "en" | "hi" | "pa",
) {
  const localized = language === "en" ? undefined : localizeDi007Question(source, language === "hi" ? "hi-IN" : "pa-IN");
  const question = localized?.question ?? source.question;
  const stimulus = localized?.stimulus ?? source.stimulus;
  const reviewStatus = language === "en" ? "ENGLISH_REVIEW_APPROVED" as const : "MULTILINGUAL_FROZEN" as const;
  const releaseId = language === "en" ? DI007_PERMANENT_RELEASE_ID : DI007_LOCALIZATION_RELEASE_ID;
  return {
    text: question.stem,
    stem: question.stem,
    stimulus,
    options: [...question.options],
    optionMetadata: question.optionMetadata.map((option) => ({ ...option })),
    correct: question.correctIndex,
    correctIndex: question.correctIndex,
    answer: question.answer,
    canonicalAnswer: { kind: "symbolic" as const, value: question.answer, display: question.answer, rendered: question.answer, rounding: "exact" as const },
    explanation: explanationText(question.explanation),
    richExplanation: question.explanation,
    difficulty: question.difficulty,
    difficultyLabel: question.difficulty,
    patternId: "DI-007",
    section: "Quant",
    topic: "Data Interpretation",
    subtopic: "Missing Data",
    generationBackend: "quant-v4",
    debugSource: language === "en" ? "quant-v4-di007-permanent-english-review" : "quant-v4-di007-multilingual-frozen-review",
    questionId: `${question.questionId}:${descriptor.qlId}`,
    sourceQuestionId: question.questionId,
    seed: context.seed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    packageId: "DI-007" as const,
    canonicalProblemId: DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,
    questionLanguageId: descriptor.qlId,
    permanentQlId: descriptor.qlId,
    qlId: descriptor.qlId,
    semanticContract: descriptor.semanticContract,
    taskKind: descriptor.taskKind,
    runtimeMode: DI007_QUESTION_STUDIO_RUNTIME_MODE,
    reviewStatus,
    releaseId,
    questionBankStatus: "NOT_STORED" as const,
    questionBankWritable: false as const,
    questionBankEligible: false as const,
    testEligibility: "INELIGIBLE" as const,
    testEligible: false as const,
    mockTestEligible: false as const,
    publiclyPublishable: false as const,
    automaticStudentPublication: false as const,
    productionReleaseAuthorized: false as const,
    reviewOnly: true as const,
    manualApprovalRequired: true as const,
    releaseFreezeStatus: language === "en" ? "PERMANENT_ENGLISH_CONTROLLED_REVIEW" as const : "MULTILINGUAL_FROZEN_CONTROLLED_REVIEW" as const,
    language,
    validation: source.validation,
    traceability: {
      ...(localized?.traceability ?? source.traceability),
      contractStatus: "PERMANENT_REVIEW_QL" as const,
      permanentQlId: descriptor.qlId,
      releaseId,
      questionStudioDiscoverable: true as const,
      questionStudioMode: "CONTROLLED_REVIEW" as const,
      localizationStatus: language === "en" ? "ENGLISH_AUTHORITY" as const : "HI_PA_FROZEN" as const,
    },
    metadata: {
      packageId: "DI-007",
      canonicalProblemId: DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,
      questionLanguageId: descriptor.qlId,
      permanentQlId: descriptor.qlId,
      releaseId,
      taskKind: descriptor.taskKind,
      examProfile: source.examProfile,
      runtimeMode: DI007_QUESTION_STUDIO_RUNTIME_MODE,
      reviewStatus,
      questionBankStatus: "NOT_STORED",
      testEligibility: "INELIGIBLE",
      publiclyPublishable: false,
      automaticStudentPublication: false,
    },
    questionIndex: context.index + 1,
    questionCount: context.count,
  };
}

export async function generateDi007QuestionStudioBatch(request: Di007QuestionStudioRequest = {}) {
  const cpId = String(request.canonicalProblemId ?? request.cpId ?? "").trim().toUpperCase();
  if (cpId && cpId !== DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID) throw new Error(`Unknown canonical problem '${cpId}' for package DI-007.`);
  const languageValue = String(request.language ?? "en").trim().toLowerCase();
  if (!["en", "hi", "pa"].includes(languageValue)) throw new Error(`DI-007 controlled review supports en, hi and pa; received '${String(request.language ?? "")}'.`);
  const language = languageValue as "en" | "hi" | "pa";

  const profile = normalizeProfile(request.examProfile);
  const difficulty = normalizeDifficulty(request.difficulty);
  const explicit = resolveExplicitQl(request, profile, difficulty);
  const count = Math.min(1000, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const batchSeed = String(request.seed ?? "").trim() || `quant-v4:DI-007:${profile}:${difficulty ?? "mixed"}:${Date.now()}`;
  const pool = explicit ? [explicit] : stableOrder(eligibleDescriptors(profile, difficulty), `${batchSeed}:ql-order`);
  const questionPackages: ReturnType<typeof generateDi007PermanentQuestion>[] = [];
  const questions: any[] = [];

  for (let index = 0; index < count; index += 1) {
    if (index > 0 && index % 100 === 0) await new Promise((resolve) => setImmediate(resolve));
    const descriptor = pool[index % pool.length]!;
    const seed = `${batchSeed}:${descriptor.qlId}:${index}`;
    const source = generateDi007PermanentQuestion({ seed, examProfile: profile, taskKind: descriptor.taskKind });
    if (source.question.kind !== descriptor.taskKind || source.question.difficulty !== descriptor.difficulty) {
      throw new Error(`${descriptor.qlId} semantic ownership drifted from its approved DI-007 V2 contract.`);
    }
    questionPackages.push(source);
    questions.push(toQuestionStudioPreview(source, descriptor, { seed, index, count }, language));
  }

  return {
    generationContext: {
      generationDomain: "quant-v4" as const,
      chapterId: "DataInterpretation" as const,
      packageId: "DI-007" as const,
      canonicalProblemId: DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,
      seed: batchSeed,
      timestamp: Date.now(),
      language,
      examProfile: profile,
      runtimeMode: DI007_QUESTION_STUDIO_RUNTIME_MODE,
      reviewStatus: language === "en" ? "ENGLISH_REVIEW_APPROVED" as const : "MULTILINGUAL_FROZEN" as const,
      releaseId: language === "en" ? DI007_PERMANENT_RELEASE_ID : DI007_LOCALIZATION_RELEASE_ID,
      permanentQlCount: DI007_PERMANENT_QLS.length,
      questionStudioDiscoverable: true as const,
      questionStudioMode: "CONTROLLED_REVIEW" as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
      manualApprovalRequired: true as const,
    },
    questionPackages,
    questions,
  };
}

export function di007QuestionStudioPackageCard() {
  return {
    id: "DI-007",
    packageId: "DI-007",
    type: "quant-v4",
    section: "Quant",
    domain: "quant",
    topic: "Data Interpretation",
    subtopic: "Missing Data",
    name: "DI-007 Missing Data Interpretation",
    label: "Missing Data Interpretation",
    generationDomain: "quant-v4",
    cpIds: [DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID],
    canonicalProblems: [{ id: DI007_QUESTION_STUDIO_CANONICAL_PROBLEM_ID, label: "Missing Data Interpretation" }],
    permanentQlIds: DI007_PERMANENT_QLS.map((descriptor) => descriptor.qlId),
    permanentQlCount: DI007_PERMANENT_QLS.length,
    qls: DI007_PERMANENT_QLS.map((descriptor) => ({ id: descriptor.qlId, label: descriptor.label, difficulty: descriptor.difficulty, taskKind: descriptor.taskKind })),
    supportedDifficulties: ["easy", "medium", "hard"],
    supportedLanguages: ["en", "hi", "pa"],
    supportedExamProfiles: ["BANKING_PRELIMS", "BANKING_MAINS"],
    enabled: true,
    runtimeMode: DI007_QUESTION_STUDIO_RUNTIME_MODE,
    supportedRuntimeModes: [DI007_QUESTION_STUDIO_RUNTIME_MODE],
    reviewStatus: "MULTILINGUAL_FROZEN",
    releaseId: DI007_LOCALIZATION_RELEASE_ID,
    questionStudioDiscoverable: DI007_PERMANENT_OWNERSHIP.lifecycle.questionStudioDiscoverable,
    questionStudioMode: DI007_PERMANENT_OWNERSHIP.lifecycle.questionStudioMode,
    questionBankStatus: "NOT_STORED",
    questionBankWritable: false,
    testEligibility: "INELIGIBLE",
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
    productionReleaseAuthorized: false,
    reviewSurfaceRequired: true,
    manualApprovalRequired: true,
    localizationStatus: "HI_PA_FROZEN",
  };
}
