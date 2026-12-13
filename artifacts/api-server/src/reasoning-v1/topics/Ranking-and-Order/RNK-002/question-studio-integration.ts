import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../question-studio/standard-lifecycle";
import {
  RNK_002_CHECKPOINT_OF,
  RNK_002_CHECKPOINTS,
  RNK_002_CP_TITLES,
  RNK_002_PACKAGE_ID,
  RNK_002_QL_IDS,
  generateRnk002Question,
  type Rnk002QlId,
} from "./runtime";

export const RNK_002_RUNTIME_MODE = "review-only" as const;
export const RNK_002_AUTHORITY = "RNK-002-EXAM-GAP-CHECKPOINTS-2026-12-13" as const;

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const qlSet = new Set<string>(RNK_002_QL_IDS);
const cpSet = new Set<string>(RNK_002_CHECKPOINTS);
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export const RNK_002_QUESTION_STUDIO_PACKAGE: QuestionStudioPackageDefinition = {
  engineId: "reasoning-v1",
  packageId: RNK_002_PACKAGE_ID,
  subject: "Reasoning",
  topic: "Ranking and Order",
  subtopic: "Ranking and Order",
  label: "Reasoning · Ranking and Order · RNK-002 (class strength with failed or absent students, midway position, interchange of places; on request)",
  enabled: true,
  cpIds: [...RNK_002_CHECKPOINTS],
  supportedLanguages: ["en", "hi", "pa"],
  supportedDifficulties: ["Easy", "Medium", "Hard"],
  difficultyFilterSupported: true,
  runtimeMode: RNK_002_RUNTIME_MODE,
  supportedRuntimeModes: [RNK_002_RUNTIME_MODE],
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
    authority: RNK_002_AUTHORITY,
    checkpointCount: 3,
    permanentQlRange: "RNK-QL-043..045",
    cpTitles: { ...RNK_002_CP_TITLES },
    onRequestOnly: true,
    deterministicGeneration: true,
    multilingualRuntime: true,
    reviewOnly: true,
  },
};

/** Only an explicit RNK-002 / RNK-CP-009..011 / RNK-QL-043..045 request, never a bare topic match. */
export function isRnk002QuestionStudioRequest(request: QuestionStudioGenerationRequest): boolean {
  const packageId = text(request.packageId).toUpperCase();
  if (packageId) return packageId === RNK_002_PACKAGE_ID;
  return [request.canonicalProblemId, request.questionLanguageId, request.patternId, (request as { cpId?: unknown }).cpId]
    .map((v) => text(v).toUpperCase())
    .some((v) => qlSet.has(v) || cpSet.has(v));
}

export async function generateRnk002QuestionStudioBatch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult> {
  if (request.runtimeMode && request.runtimeMode !== RNK_002_RUNTIME_MODE) {
    throw new Error("RNK-002 only supports review-only runtime");
  }
  const count = request.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("RNK-002 review batches require count between 1 and 50");
  }
  const language = (request.language ?? "en") as "en" | "hi" | "pa";
  if (!["en", "hi", "pa"].includes(language)) throw new Error("RNK-002 supports English, Hindi and Punjabi");
  const diffText = text(request.difficulty).toLowerCase();
  const wanted = !diffText || diffText === "mixed" ? undefined
    : diffText === "easy" ? "EASY" : diffText === "hard" ? "HARD"
    : diffText === "medium" || diffText === "moderate" ? "MEDIUM"
    : (() => { throw new Error("RNK-002 difficulty must be Easy, Medium, Hard or Mixed"); })();

  const selectors = [request.canonicalProblemId, request.questionLanguageId, request.patternId, (request as { cpId?: unknown }).cpId]
    .map((v) => text(v).toUpperCase()).filter(Boolean);
  const unknown = selectors.find((v) => (v.startsWith("RNK-QL-") || v.startsWith("RNK-CP-")) && !qlSet.has(v) && !cpSet.has(v));
  if (unknown) throw new Error("Unknown RNK-002 selector " + unknown);
  const ql = selectors.find((v) => qlSet.has(v)) as Rnk002QlId | undefined;
  const cp = selectors.find((v) => cpSet.has(v));
  if (ql && cp && RNK_002_CHECKPOINT_OF[ql] !== cp) throw new Error(ql + " is not owned by " + cp);
  const pool = ql ? [ql] : RNK_002_QL_IDS.filter((x) => !cp || RNK_002_CHECKPOINT_OF[x] === cp);

  const baseSeed = text(request.seed) || "rnk002-exam-gap-v1";
  const questions: Record<string, unknown>[] = [];
  const budget = wanted ? Math.max(200, count * 40) : count;
  for (let i = 0; questions.length < count && i < budget; i += 1) {
    const qlId = pool[i % pool.length]!;
    const itemSeed = baseSeed + ":" + qlId + ":" + i;
    const numericSeed = hash(itemSeed) & 0x7fffffff;
    const g = generateRnk002Question(qlId, language, numericSeed);
    if (wanted && g.difficulty !== wanted) continue;
    const questionId = "RNK-002:" + qlId + ":" + language + ":" + numericSeed;
    const difficulty = g.difficulty === "EASY" ? "Easy" : g.difficulty === "HARD" ? "Hard" : "Medium";
    questions.push({
      ...lifecycle,
      id: questionId,
      questionId,
      packageId: RNK_002_PACKAGE_ID,
      patternId: qlId,
      qlId,
      permanentQlId: qlId,
      cpId: g.checkpointId,
      checkpointId: g.checkpointId,
      subject: "Reasoning",
      topic: "Ranking and Order",
      subtopic: "Ranking and Order",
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
      explanationSteps: g.explanationSteps,
      difficulty,
      difficultyLabel: difficulty,
      renderer: "TEXT",
      generationSeed: itemSeed,
      numericSeed,
      runtimeMode: RNK_002_RUNTIME_MODE,
      reviewOnly: true,
      readOnly: true,
      productionReleased: false,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      registrationAuthorityId: RNK_002_AUTHORITY,
      traceability: { chapterId: "RNK-002", qlId, checkpointId: g.checkpointId },
      validation: {
        optionCount: g.options.length,
        uniqueOptions: new Set(g.options).size === g.options.length,
        correctIndexInRange: true,
        multilingualRuntime: language !== "en",
      },
    });
  }
  if (questions.length !== count) throw new Error("Unable to generate " + count + " RNK-002 questions");
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: RNK_002_PACKAGE_ID,
      runtimeMode: RNK_002_RUNTIME_MODE,
      standardAdapterAuthority: RNK_002_AUTHORITY,
      permanentQlIds: [...RNK_002_QL_IDS],
      checkpointCount: 3,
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
