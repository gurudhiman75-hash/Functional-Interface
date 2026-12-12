import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../question-studio/standard-lifecycle";
import {
  WFM_002_CHECKPOINT_OF,
  WFM_002_CHECKPOINTS,
  WFM_002_PACKAGE_ID,
  WFM_002_QL_IDS,
  generateWfm002Question,
  type Wfm002QlId,
} from "./runtime";

export const WFM_002_RUNTIME_MODE = "review-only" as const;
export const WFM_002_AUTHORITY = "WFM-002-EXAM-GAP-CHECKPOINTS-2026-12-12" as const;

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const qlSet = new Set<string>(WFM_002_QL_IDS);
const cpSet = new Set<string>(WFM_002_CHECKPOINTS);
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export const WFM_002_QUESTION_STUDIO_PACKAGE: QuestionStudioPackageDefinition = {
  engineId: "reasoning-v1",
  packageId: WFM_002_PACKAGE_ID,
  subject: "Reasoning",
  topic: "Word Formation",
  subtopic: "Word Formation",
  label: "Reasoning · Word Formation · WFM-002 (alphabetical arrangement, leftover letters, swaps, alphabet-gap pairs; on request)",
  enabled: true,
  cpIds: [...WFM_002_CHECKPOINTS],
  supportedLanguages: ["en", "hi", "pa"],
  supportedDifficulties: ["Easy", "Medium", "Hard"],
  difficultyFilterSupported: true,
  runtimeMode: WFM_002_RUNTIME_MODE,
  supportedRuntimeModes: [WFM_002_RUNTIME_MODE],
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
    authority: WFM_002_AUTHORITY,
    checkpointCount: 4,
    permanentQlRange: "WFM-QL-007..010",
    onRequestOnly: true,
    deterministicGeneration: true,
    multilingualRuntime: true,
    reviewOnly: true,
  },
};

/** Only an explicit WFM-002 / WFM-CP-016..019 / WFM-QL-007..010 request, never a bare topic match. */
export function isWfm002QuestionStudioRequest(request: QuestionStudioGenerationRequest): boolean {
  const packageId = text(request.packageId).toUpperCase();
  if (packageId) return packageId === WFM_002_PACKAGE_ID;
  return [request.canonicalProblemId, request.questionLanguageId, request.patternId, request.cpId]
    .map((v) => text(v).toUpperCase())
    .some((v) => qlSet.has(v) || cpSet.has(v));
}

export async function generateWfm002QuestionStudioBatch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult> {
  if (request.runtimeMode && request.runtimeMode !== WFM_002_RUNTIME_MODE) {
    throw new Error("WFM-002 only supports review-only runtime");
  }
  const count = request.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("WFM-002 review batches require count between 1 and 50");
  }
  const language = (request.language ?? "en") as "en" | "hi" | "pa";
  if (!["en", "hi", "pa"].includes(language)) throw new Error("WFM-002 supports English, Hindi and Punjabi");
  const diffText = text(request.difficulty).toLowerCase();
  const wanted = !diffText || diffText === "mixed" ? undefined
    : diffText === "easy" ? "EASY" : diffText === "hard" ? "HARD"
    : diffText === "medium" || diffText === "moderate" ? "MEDIUM"
    : (() => { throw new Error("WFM-002 difficulty must be Easy, Medium, Hard or Mixed"); })();

  const selectors = [request.canonicalProblemId, request.questionLanguageId, request.patternId, request.cpId]
    .map((v) => text(v).toUpperCase()).filter(Boolean);
  const unknown = selectors.find((v) => (v.startsWith("WFM-QL-") || v.startsWith("WFM-CP-")) && !qlSet.has(v) && !cpSet.has(v));
  if (unknown) throw new Error("Unknown WFM-002 selector " + unknown);
  const ql = selectors.find((v) => qlSet.has(v)) as Wfm002QlId | undefined;
  const cp = selectors.find((v) => cpSet.has(v));
  if (ql && cp && WFM_002_CHECKPOINT_OF[ql] !== cp) throw new Error(ql + " is not owned by " + cp);
  const pool = ql ? [ql] : WFM_002_QL_IDS.filter((x) => !cp || WFM_002_CHECKPOINT_OF[x] === cp);

  const baseSeed = text(request.seed) || "wfm002-exam-gap-v1";
  const questions: Record<string, unknown>[] = [];
  const budget = wanted ? Math.max(200, count * 40) : count;
  for (let i = 0; questions.length < count && i < budget; i += 1) {
    const qlId = pool[i % pool.length]!;
    const itemSeed = baseSeed + ":" + qlId + ":" + i;
    const numericSeed = hash(itemSeed) & 0x7fffffff;
    const g = generateWfm002Question(qlId, language, numericSeed);
    if (wanted && g.difficulty !== wanted) continue;
    const questionId = "WFM-002:" + qlId + ":" + language + ":" + numericSeed;
    const difficulty = g.difficulty === "EASY" ? "Easy" : g.difficulty === "HARD" ? "Hard" : "Medium";
    questions.push({
      ...lifecycle,
      id: questionId,
      questionId,
      packageId: WFM_002_PACKAGE_ID,
      patternId: qlId,
      qlId,
      permanentQlId: qlId,
      cpId: g.checkpointId,
      checkpointId: g.checkpointId,
      subject: "Reasoning",
      topic: "Word Formation",
      subtopic: "Word Formation",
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
      runtimeMode: WFM_002_RUNTIME_MODE,
      reviewOnly: true,
      readOnly: true,
      productionReleased: false,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      registrationAuthorityId: WFM_002_AUTHORITY,
      traceability: { chapterId: "WFM-002", qlId, checkpointId: g.checkpointId },
      validation: {
        optionCount: g.options.length,
        uniqueOptions: new Set(g.options).size === g.options.length,
        correctIndexInRange: true,
        multilingualRuntime: language !== "en",
      },
    });
  }
  if (questions.length !== count) throw new Error("Unable to generate " + count + " WFM-002 questions");
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: WFM_002_PACKAGE_ID,
      runtimeMode: WFM_002_RUNTIME_MODE,
      standardAdapterAuthority: WFM_002_AUTHORITY,
      permanentQlIds: [...WFM_002_QL_IDS],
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
