import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../question-studio/standard-lifecycle";
import {
  CHECKPOINT_OF,
  SEA_004_CHECKPOINTS,
  SEA_004_PACKAGE_ID,
  SEA_004_QL_IDS,
  generateSea004Question,
  type Sea004QlId,
} from "./runtime";

export const SEA_004_RUNTIME_MODE = "review-only" as const;
export const SEA_004_AUTHORITY = "SEA-004-EXAM-GAP-CHECKPOINTS-2026-12-12" as const;

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const qlSet = new Set<string>(SEA_004_QL_IDS);
const cpSet = new Set<string>(SEA_004_CHECKPOINTS);
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export const SEA_004_QUESTION_STUDIO_PACKAGE: QuestionStudioPackageDefinition = {
  engineId: "reasoning-v1",
  packageId: SEA_004_PACKAGE_ID,
  subject: "Reasoning",
  topic: "Seating Arrangement",
  subtopic: "Seating Arrangement",
  label: "Reasoning · Seating Arrangement · SEA-004 (rearrangement, counts, gender/couple rules, two attributes; on request)",
  enabled: true,
  cpIds: [...SEA_004_CHECKPOINTS],
  supportedLanguages: ["en", "hi", "pa"],
  supportedDifficulties: ["Easy", "Medium", "Hard"],
  difficultyFilterSupported: true,
  runtimeMode: SEA_004_RUNTIME_MODE,
  supportedRuntimeModes: [SEA_004_RUNTIME_MODE],
  lifecycleId: lifecycle.lifecycleId,
  lifecycleStage: lifecycle.stage,
  reviewSurfaceRequired: lifecycle.reviewSurfaceRequired,
  manualApprovalRequired: lifecycle.manualApprovalRequired,
  questionBankStatus: lifecycle.questionBankStatus,
  questionBankWritable: lifecycle.questionBankWritable,
  testEligibility: lifecycle.testEligibility,
  testEligible: lifecycle.testEligible,
  mockTestEligible: lifecycle.mockTestEligible,
  publiclyPublishable: lifecycle.publiclyPublishable,
  automaticStudentPublication: lifecycle.automaticStudentPublication,
  productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
  metadata: {
    authority: SEA_004_AUTHORITY,
    checkpointCount: 4,
    permanentQlRange: "SEA-QL-052..060",
    onRequestOnly: true,
    deterministicGeneration: true,
    multilingualRuntime: true,
    reviewOnly: true,
  },
};

/** Only an explicit SEA-004 / SEA-CP-016..019 / SEA-QL-052..060 request, never a bare topic match. */
export function isSea004QuestionStudioRequest(request: QuestionStudioGenerationRequest): boolean {
  const packageId = text(request.packageId).toUpperCase();
  if (packageId) return packageId === SEA_004_PACKAGE_ID;
  return [request.canonicalProblemId, request.questionLanguageId, request.patternId, request.cpId]
    .map((v) => text(v).toUpperCase())
    .some((v) => qlSet.has(v) || cpSet.has(v));
}

export async function generateSea004QuestionStudioBatch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult> {
  if (request.runtimeMode && request.runtimeMode !== SEA_004_RUNTIME_MODE) {
    throw new Error("SEA-004 only supports review-only runtime");
  }
  const count = request.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("SEA-004 review batches require count between 1 and 50");
  }
  const language = (request.language ?? "en") as "en" | "hi" | "pa";
  if (!["en", "hi", "pa"].includes(language)) throw new Error("SEA-004 supports English, Hindi and Punjabi");
  const diffText = text(request.difficulty).toLowerCase();
  const wanted = !diffText || diffText === "mixed" ? undefined
    : diffText === "easy" ? "EASY" : diffText === "hard" ? "HARD"
    : diffText === "medium" || diffText === "moderate" ? "MEDIUM"
    : (() => { throw new Error("SEA-004 difficulty must be Easy, Medium, Hard or Mixed"); })();

  const selectors = [request.canonicalProblemId, request.questionLanguageId, request.patternId, request.cpId]
    .map((v) => text(v).toUpperCase()).filter(Boolean);
  const unknown = selectors.find((v) => (v.startsWith("SEA-QL-") || v.startsWith("SEA-CP-")) && !qlSet.has(v) && !cpSet.has(v));
  if (unknown) throw new Error("Unknown SEA-004 selector " + unknown);
  const ql = selectors.find((v) => qlSet.has(v)) as Sea004QlId | undefined;
  const cp = selectors.find((v) => cpSet.has(v));
  if (ql && cp && CHECKPOINT_OF[ql] !== cp) throw new Error(ql + " is not owned by " + cp);
  const pool = ql ? [ql] : SEA_004_QL_IDS.filter((x) => !cp || CHECKPOINT_OF[x] === cp);

  const baseSeed = text(request.seed) || "sea004-exam-gap-v1";
  const questions: Record<string, unknown>[] = [];
  const budget = wanted ? Math.max(200, count * 40) : count;
  for (let i = 0; questions.length < count && i < budget; i += 1) {
    const qlId = pool[i % pool.length]!;
    const itemSeed = baseSeed + ":" + qlId + ":" + i;
    const numericSeed = hash(itemSeed) & 0x7fffffff;
    const g = generateSea004Question(qlId, language, numericSeed);
    if (wanted && g.difficulty !== wanted) continue;
    const questionId = "SEA-004:" + qlId + ":" + language + ":" + numericSeed;
    const difficulty = g.difficulty === "EASY" ? "Easy" : g.difficulty === "HARD" ? "Hard" : "Medium";
    questions.push({
      ...lifecycle,
      id: questionId,
      questionId,
      packageId: SEA_004_PACKAGE_ID,
      patternId: qlId,
      qlId,
      permanentQlId: qlId,
      cpId: g.checkpointId,
      checkpointId: g.checkpointId,
      subject: "Reasoning",
      topic: "Seating Arrangement",
      subtopic: "Seating Arrangement",
      language,
      locale: language === "hi" ? "hi-IN" : language === "pa" ? "pa-IN" : "en-IN",
      stem: g.stem,
      text: g.stem,
      structuredPrompt: g.structuredPrompt,
      options: g.options,
      correct: g.correctIndex,
      correctIndex: g.correctIndex,
      answer: g.options[g.correctIndex],
      canonicalAnswer: g.options[g.correctIndex],
      explanation: g.explanation,
      difficulty,
      difficultyLabel: difficulty,
      renderer: "TEXT",
      generationSeed: itemSeed,
      numericSeed,
      runtimeMode: SEA_004_RUNTIME_MODE,
      reviewOnly: true,
      readOnly: true,
      productionReleased: false,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      registrationAuthorityId: SEA_004_AUTHORITY,
      traceability: { chapterId: "SEA-004", qlId, checkpointId: g.checkpointId },
      validation: {
        optionCount: g.options.length,
        uniqueOptions: new Set(g.options).size === g.options.length,
        correctIndexInRange: true,
        multilingualRuntime: language !== "en",
      },
    });
  }
  if (questions.length !== count) throw new Error("Unable to generate " + count + " SEA-004 questions");
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: SEA_004_PACKAGE_ID,
      runtimeMode: SEA_004_RUNTIME_MODE,
      standardAdapterAuthority: SEA_004_AUTHORITY,
      permanentQlIds: [...SEA_004_QL_IDS],
      checkpointCount: 4,
      language,
      seed: baseSeed,
      count,
      questionBankWritable: false,
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
    },
  };
}
