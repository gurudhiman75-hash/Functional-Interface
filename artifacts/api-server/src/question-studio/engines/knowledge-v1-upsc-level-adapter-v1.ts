import { deterministicShuffle } from "../../knowledge-v1/deterministic";
import {
  UPSC_EXAM_LEVEL_V1,
  UPSC_LEVEL_SUBTOPIC_V1,
  UPSC_PACKS_V1,
  type UpscLocaleV1,
  type UpscPackV1,
} from "../../knowledge-v1/upsc-level/upsc-level-v1";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../standard-lifecycle";

const RUNTIME_MODE = "review-only" as const;
const AUTHORITY = "UPSC-LEVEL-REVIEW-CORPUS-V1" as const;
const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const locales: Readonly<Record<UpscLocaleV1, string>> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };
const packs = new Map(UPSC_PACKS_V1.map((pack) => [pack.packageId, pack]));

for (const pack of UPSC_PACKS_V1) {
  if (new Set(pack.questions.map((q) => q.questionId)).size !== pack.questions.length) {
    throw new Error(`${pack.packageId} has duplicate question IDs`);
  }
  for (const question of pack.questions) {
    if (!pack.cpTitles[question.cpId]) throw new Error(`${question.questionId}: unknown checkpoint ${question.cpId}`);
    for (const locale of ["en", "hi", "pa"] as const) {
      const { options } = question[locale];
      if (options.length !== 4 || new Set(options).size !== 4 || !options[question.correctIndex]) {
        throw new Error(`${question.questionId} ${locale}: needs four unique options and a valid answer`);
      }
    }
  }
}

function definition(pack: UpscPackV1): QuestionStudioPackageDefinition {
  return {
    engineId: "knowledge-v1",
    packageId: pack.packageId,
    subject: "Static GK",
    topic: pack.topic,
    subtopic: UPSC_LEVEL_SUBTOPIC_V1,
    label: `Static GK · ${pack.topic} · ${UPSC_LEVEL_SUBTOPIC_V1}`,
    enabled: true,
    cpIds: Object.keys(pack.cpTitles),
    supportedLanguages: ["en", "hi", "pa"],
    supportedDifficulties: ["Hard"],
    difficultyFilterSupported: true,
    runtimeMode: RUNTIME_MODE,
    supportedRuntimeModes: [RUNTIME_MODE],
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
      ...lifecycle,
      registrationAuthorityId: AUTHORITY,
      examLevel: UPSC_EXAM_LEVEL_V1,
      cpTitles: { ...pack.cpTitles },
      cpCount: Object.keys(pack.cpTitles).length,
      questionsPerLanguage: pack.questions.length,
      reviewOnly: true,
      immutableCorpus: true,
      supportedDifficulties: ["Hard"],
    },
  };
}

/** Served only when the pack is named, so no ordinary topic request can reach these questions. */
export function isUpscLevelQuestionStudioRequestV1(request: QuestionStudioGenerationRequest): boolean {
  return packs.has(String(request.packageId ?? "").trim().toUpperCase());
}

export const knowledgeV1UpscLevelQuestionStudioAdapterV1: QuestionStudioEngineAdapter = {
  engineId: "knowledge-v1",

  listPackages() {
    return UPSC_PACKS_V1.map(definition);
  },

  async generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
    const packageId = String(request.packageId ?? "").trim().toUpperCase();
    const pack = packs.get(packageId);
    if (!pack) throw new Error(`Unknown UPSC-level package ${packageId}`);
    if (request.runtimeMode && request.runtimeMode !== RUNTIME_MODE) {
      throw new Error(`${packageId} only supports ${RUNTIME_MODE} runtime`);
    }
    const language = request.language ?? "en";
    if (!(language in locales)) throw new Error(`${packageId} does not support language ${String(language)}`);
    const difficulty = request.difficulty || "Mixed";
    if (difficulty !== "Mixed" && difficulty !== "Hard") throw new Error(`${packageId} has only Hard questions`);
    const count = request.count ?? 5;
    if (!Number.isInteger(count) || count < 1 || count > 50) {
      throw new Error(`${packageId} review batches require count between 1 and 50`);
    }
    const selectors = [request.patternId, request.canonicalProblemId, request.questionLanguageId]
      .map((value) => String(value ?? "").trim().toUpperCase())
      .filter((value) => value && value !== packageId);
    for (const value of selectors) {
      if (!pack.cpTitles[value] && !pack.questions.some((q) => q.questionId === value)) {
        throw new Error(`Unknown ${packageId} selector ${value}`);
      }
    }
    if (new Set(selectors).size > 1) throw new Error(`Conflicting ${packageId} selectors ${selectors.join(", ")}`);
    const selector = selectors[0] ?? null;
    const seed = request.seed?.trim() || `${packageId}:review-v1`;

    const candidates = pack.questions.filter((q) => !selector || q.cpId === selector || q.questionId === selector);
    if (count > candidates.length) {
      throw new Error(`${packageId} cannot fill ${count} questions from ${candidates.length} candidates without repeats`);
    }
    const questions = deterministicShuffle([...candidates], `${seed}:${selector ?? "ALL"}`).slice(0, count).map((q) => {
      const surface = q[language];
      const answer = surface.options[q.correctIndex]!;
      const questionId = language === "en" ? q.questionId : `${q.questionId}-${language.toUpperCase()}`;
      return {
        ...lifecycle,
        id: questionId,
        questionId,
        sourceQuestionId: q.questionId,
        packageId,
        patternId: q.cpId,
        cpId: q.cpId,
        questionFamily: q.format,
        examLevel: UPSC_EXAM_LEVEL_V1,
        subject: "Static GK",
        topic: pack.topic,
        subtopic: UPSC_LEVEL_SUBTOPIC_V1,
        language,
        locale: locales[language],
        stem: surface.stem,
        text: surface.stem,
        options: [...surface.options],
        correctIndex: q.correctIndex,
        correct: q.correctIndex,
        canonicalAnswer: answer,
        answer,
        explanation: surface.explanation,
        difficulty: q.difficulty,
        difficultyLabel: q.difficulty,
        sourceIds: [pack.sourceId],
        sourceFactIds: [q.questionId.toLowerCase()],
        registrationStatus: "REGISTERED_REVIEW_ONLY",
        registrationAuthorityId: AUTHORITY,
        reviewOnly: true,
        runtimeRegistered: true,
        readOnly: true,
        productionReleased: false,
      };
    });
    return {
      questions,
      generationContext: {
        ...lifecycle,
        engineId: "knowledge-v1",
        packageId,
        examLevel: UPSC_EXAM_LEVEL_V1,
        runtimeMode: RUNTIME_MODE,
        registrationStatus: "REGISTERED_REVIEW_ONLY",
        registrationAuthorityId: AUTHORITY,
        reviewOnly: true,
        language,
        locale: locales[language],
        difficulty,
        cpId: selector && pack.cpTitles[selector] ? selector : null,
        seed,
        requestedCount: count,
        candidateCount: candidates.length,
        corpusQuestionCount: pack.questions.length,
      },
    };
  },
};
