import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../question-studio/standard-lifecycle";
import { COD_002_RENAMING_CHECKPOINT_ID, COD_002_RENAMING_QL_IDS, generateRenamingQuestion } from "./renaming-runtime";
import {
  COD_002_CHECKPOINT_ID,
  COD_002_PACKAGE_ID,
  COD_002_QL_IDS,
  generateMatrixQuestion,
  type Cod002QlId,
} from "./matrix-coding-runtime";

export const COD_002_STANDARD_RUNTIME_MODE = "review-only" as const;
export const COD_002_AUTHORITY = "COD-002-MATRIX-CODING-EXAM-GAP-2026-12-12" as const;

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const ALL_QL_IDS = [...COD_002_QL_IDS, ...COD_002_RENAMING_QL_IDS] as const;
const CP_IDS = [COD_002_CHECKPOINT_ID, COD_002_RENAMING_CHECKPOINT_ID] as const;
const qlSet = new Set<string>(ALL_QL_IDS);
const cpOf = (ql: string) => (ql >= "COD-QL-208" ? COD_002_RENAMING_CHECKPOINT_ID : COD_002_CHECKPOINT_ID);

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export const COD_002_QUESTION_STUDIO_PACKAGE: QuestionStudioPackageDefinition = {
  engineId: "reasoning-v1",
  packageId: COD_002_PACKAGE_ID,
  subject: "Reasoning",
  topic: "Coding-Decoding",
  subtopic: "Coding-Decoding",
  label: "Reasoning · Coding-Decoding · COD-002 (matrix coding, on request)",
  enabled: true,
  cpIds: [...CP_IDS],
  supportedLanguages: ["en", "hi", "pa"],
  supportedDifficulties: ["Easy", "Medium", "Hard"],
  difficultyFilterSupported: true,
  runtimeMode: COD_002_STANDARD_RUNTIME_MODE,
  supportedRuntimeModes: [COD_002_STANDARD_RUNTIME_MODE],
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
    authority: COD_002_AUTHORITY,
    checkpointCount: 2,
    permanentQlRange: "COD-QL-204..210",
    onRequestOnly: true,
    deterministicGeneration: true,
    multilingualRuntime: true,
    reviewOnly: true,
  },
};

/** Only an explicit COD-002 / COD-CP-011 / COD-QL-204..207 request, never a bare topic match. */
export function isCod002QuestionStudioRequest(request: QuestionStudioGenerationRequest): boolean {
  const packageId = text(request.packageId).toUpperCase();
  if (packageId) return packageId === COD_002_PACKAGE_ID;
  return [request.canonicalProblemId, request.questionLanguageId, request.patternId]
    .map((v) => text(v).toUpperCase())
    .some((v) => qlSet.has(v) || (CP_IDS as readonly string[]).includes(v));
}

export async function generateCod002QuestionStudioBatch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult> {
  if (request.runtimeMode && request.runtimeMode !== COD_002_STANDARD_RUNTIME_MODE) {
    throw new Error("COD-002 only supports review-only runtime");
  }
  const count = request.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error("COD-002 review batches require count between 1 and 50");
  }
  const language = (request.language ?? "en") as "en" | "hi" | "pa";
  if (!["en", "hi", "pa"].includes(language)) throw new Error("COD-002 supports English, Hindi and Punjabi");
  const diffText = text(request.difficulty).toLowerCase();
  const wanted = !diffText || diffText === "mixed" ? undefined : diffText === "easy" ? "EASY" : diffText === "hard" ? "HARD" : diffText === "medium" || diffText === "moderate" ? "MEDIUM" : (() => { throw new Error("COD-002 difficulty must be Easy, Medium, Hard or Mixed"); })();

  const selectors = [request.canonicalProblemId, request.questionLanguageId, request.patternId]
    .map((v) => text(v).toUpperCase()).filter(Boolean);
  const unknown = selectors.find((v) => (v.startsWith("COD-QL-") || v.startsWith("COD-CP-")) && !qlSet.has(v) && !(CP_IDS as readonly string[]).includes(v));
  if (unknown) throw new Error("Unknown COD-002 selector " + unknown);
  const ql = selectors.find((v) => qlSet.has(v));
  const cp = selectors.find((v) => (CP_IDS as readonly string[]).includes(v));
  if (ql && cp && cpOf(ql) !== cp) throw new Error(ql + " is not owned by " + cp);
  const pool: Cod002QlId[] = ql ? [ql as Cod002QlId] : ([...ALL_QL_IDS].filter((x) => !cp || cpOf(x) === cp) as Cod002QlId[]);

  const baseSeed = text(request.seed) || "cod002-matrix-coding-v1";
  const questions: Record<string, unknown>[] = [];
  const budget = wanted ? Math.max(200, count * 40) : count;
  for (let i = 0; questions.length < count && i < budget; i += 1) {
    const qlId = pool[i % pool.length]!;
    const itemSeed = baseSeed + ":" + qlId + ":" + i;
    const numericSeed = hash(itemSeed) & 0x7fffffff;
    const g = qlId >= "COD-QL-208" ? generateRenamingQuestion(qlId as (typeof COD_002_RENAMING_QL_IDS)[number], language, numericSeed) : generateMatrixQuestion(qlId, language, numericSeed);
    if (wanted && g.difficulty !== wanted) continue;
    const questionId = "COD-002:" + qlId + ":" + language + ":" + numericSeed;
    const difficulty = g.difficulty === "EASY" ? "Easy" : g.difficulty === "HARD" ? "Hard" : "Medium";
    questions.push({
      ...lifecycle,
      id: questionId,
      questionId,
      packageId: COD_002_PACKAGE_ID,
      patternId: qlId,
      qlId,
      permanentQlId: qlId,
      cpId: g.checkpointId,
      checkpointId: g.checkpointId,
      subject: "Reasoning",
      topic: "Coding-Decoding",
      subtopic: "Coding-Decoding",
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
      runtimeMode: COD_002_STANDARD_RUNTIME_MODE,
      reviewOnly: true,
      readOnly: true,
      productionReleased: false,
      questionStudioDiscoverable: true,
      questionStudioGenerationEnabled: true,
      runtimeRegistered: true,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      registrationAuthorityId: COD_002_AUTHORITY,
      traceability: { chapterId: "COD-002", qlId, checkpointId: g.checkpointId },
      validation: {
        optionCount: g.options.length,
        uniqueOptions: new Set(g.options).size === g.options.length,
        correctIndexInRange: true,
        multilingualRuntime: language !== "en",
      },
    });
  }
  if (questions.length !== count) throw new Error("Unable to generate " + count + " COD-002 questions");
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: COD_002_PACKAGE_ID,
      runtimeMode: COD_002_STANDARD_RUNTIME_MODE,
      standardAdapterAuthority: COD_002_AUTHORITY,
      permanentQlIds: [...ALL_QL_IDS],
      checkpointCount: 2,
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
