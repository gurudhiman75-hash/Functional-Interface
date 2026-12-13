/**
 * Question Studio bridge for the verbal exam-v2 chapters (SIF-001, ARG-001,
 * CAE-001): reads a Question Studio request, picks questions from the
 * chapter's exam-v2 runtime and maps them to Question Studio items.
 *
 * Every item can be rebuilt from its id: pass canonicalItemId or
 * questionLanguageId back as questionLanguageId (or patternId) and the same
 * question comes back, in any language.
 */

import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
} from "../../../question-studio/engine-types.ts";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../../question-studio/standard-lifecycle.ts";
import type { VxBuilt } from "./render-common.ts";
import { vxGenerateBatch, vxProfileOf, vxRebuild, type VxChapter, type VxGenerated, type VxProfile } from "./runtime.ts";
import type { VxDifficulty } from "./types.ts";

export const VX_REVIEW_STATUS = "EXAM_V2_REVIEW_REQUIRED" as const;

export interface VxStudioChapter {
  chapter: VxChapter;
  packageId: string;
  subject: string;
  topic: string;
  subtopic: string;
  integrationAuthority: string;
  /** Titles of the chapter's checkpoints (or question types for ARG-001). */
  cpTitles: Readonly<Record<string, string>>;
  /**
   * Maps an upper-case request selector to a checkpoint id of the chapter,
   * a group of checkpoint ids (an older checkpoint that spans several
   * question types), "ALL" for a selector that names the whole chapter, or
   * undefined when the selector is not this chapter's.
   */
  resolveSelector(selector: string): string | readonly string[] | "ALL" | undefined;
  /** Maps an upper-case selector to a form (and profile), if it names one. */
  resolveForm?(selector: string): { formId: string; profile?: VxProfile } | undefined;
  /** Extra fields for each item, such as the legacy QL id. */
  itemFields?(built: VxBuilt): Record<string, unknown>;
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const LOCALE: Record<QuestionStudioLanguage, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };

function languageOf(spec: VxStudioChapter, value: QuestionStudioGenerationRequest["language"]): QuestionStudioLanguage {
  const language = value ?? "en";
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error(`${spec.chapter.chapterId} does not support language ${String(value)}`);
}

function countOf(spec: VxStudioChapter, value: number | undefined): number {
  if (value == null) return 5;
  if (!Number.isInteger(value) || value < 1 || value > 50) {
    throw new Error(`${spec.chapter.chapterId} batches require count between 1 and 50`);
  }
  return value;
}

function difficultyOf(spec: VxStudioChapter, value: unknown): VxDifficulty | undefined {
  const normalized = text(value).toUpperCase();
  if (!normalized || normalized === "MIXED") return undefined;
  if (normalized === "EASY") return "EASY";
  if (normalized === "MEDIUM" || normalized === "MODERATE") return "MEDIUM";
  if (normalized === "HARD") return "HARD";
  throw new Error(`${spec.chapter.chapterId} difficulty must be Easy, Medium, Hard or Mixed; received ${String(value)}`);
}

const LABEL: Record<VxDifficulty, string> = { EASY: "Easy", MEDIUM: "Medium", HARD: "Hard" };

const selectorsOf = (request: QuestionStudioGenerationRequest) =>
  [request.patternId, request.canonicalProblemId, request.questionLanguageId].map((value) => text(value)).filter(Boolean);

/** A question id of this chapter among the selectors, if any. */
function itemIdOf(spec: VxStudioChapter, request: QuestionStudioGenerationRequest): string | undefined {
  return selectorsOf(request).find((value) => value.startsWith(`${spec.chapter.chapterId}~`));
}

/**
 * The printed question in one language: the same stem, options, answer and
 * explanation text that a Question Studio item carries. Hindi and Punjabi
 * review copies are rebuilt from the item id with this, so all three
 * languages always show the same question.
 */
export function vxPrintedQuestion(built: VxBuilt, language: QuestionStudioLanguage) {
  const pick = (value: { en: string; hi: string; pa: string }) => value[language];
  const steps = built.explanation.map(pick);
  return {
    stem: pick(built.stem),
    options: built.options.map(pick),
    correctIndex: built.correct,
    explanation: steps.join("\n"),
    explanationSteps: steps,
  };
}

export function vxStudioItem(spec: VxStudioChapter, generated: VxGenerated, language: QuestionStudioLanguage): Record<string, unknown> {
  const { built, itemId } = generated;
  const printed = vxPrintedQuestion(built, language);
  const options = printed.options;
  const steps = printed.explanationSteps;
  const answer = options[built.correct]!;
  const difficulty = LABEL[built.difficulty];
  const questionLanguageId = `${itemId}-${language}`;
  return {
    ...lifecycle,
    lifecycleStage: lifecycle.stage,
    id: questionLanguageId,
    questionId: questionLanguageId,
    canonicalItemId: itemId,
    questionLanguageId,
    packageId: spec.packageId,
    patternId: built.cp,
    cpId: built.cp,
    checkpointId: built.cp,
    checkpointTitle: spec.cpTitles[built.cp] ?? built.cp,
    canonicalProblemId: built.cp,
    subject: spec.subject,
    topic: spec.topic,
    subtopic: spec.subtopic,
    language,
    locale: LOCALE[language],
    stem: printed.stem,
    text: printed.stem,
    options,
    correctIndex: built.correct,
    correct: built.correct,
    answer,
    canonicalAnswer: answer,
    explanation: printed.explanation,
    explanationSteps: steps,
    difficulty,
    difficultyLabel: difficulty,
    difficultyAuthority: built.difficulty,
    format: built.form,
    formTitle: built.formTitle,
    sourceAuthorityId: built.sourceId,
    generationSeed: generated.token,
    integrationAuthority: spec.integrationAuthority,
    registrationStatus: "REGISTERED_REVIEW_ONLY",
    reviewStatus: VX_REVIEW_STATUS,
    questionStudioDiscoverable: true,
    questionStudioGenerationEnabled: true,
    runtimeRegistered: true,
    reviewOnly: true,
    readOnly: true,
    productionReleased: false,
    sameQuestionInEveryLanguage: true,
    ...(spec.itemFields?.(built) ?? {}),
    generationContext: {
      engineId: "reasoning-v1",
      packageId: spec.packageId,
      chapterId: spec.chapter.chapterId,
      cpId: built.cp,
      formId: built.form,
      sourceId: built.sourceId,
      itemId,
      locale: LOCALE[language],
      integrationAuthority: spec.integrationAuthority,
      lifecycleId: lifecycle.lifecycleId,
      stage: lifecycle.stage,
      questionBankStatus: lifecycle.questionBankStatus,
      questionBankWritable: false,
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
      productionReleaseAuthorized: false,
    },
  };
}

/** Reads the request and builds the batch from the chapter's exam-v2 runtime. */
export function vxStudioBatch(spec: VxStudioChapter, request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  if (request.runtimeMode && request.runtimeMode !== "review-only") {
    throw new Error(`${spec.chapter.chapterId} only supports the review-only Question Studio runtime`);
  }
  const language = languageOf(spec, request.language);
  const chapterId = spec.chapter.chapterId;

  const itemId = itemIdOf(spec, request);
  if (itemId) {
    const rebuilt = vxRebuild(spec.chapter, itemId);
    if (!rebuilt) throw Object.assign(new Error(`Unknown ${chapterId} question id ${itemId}`), { statusCode: 422 });
    return {
      questions: [vxStudioItem(spec, rebuilt, language)],
      generationContext: { ...context(spec, language), rebuiltFrom: itemId, count: 1 },
    };
  }

  const count = countOf(spec, request.count);
  const difficulty = difficultyOf(spec, request.difficulty);
  let cpId: string | undefined;
  let cpIds: readonly string[] | undefined;
  let formId: string | undefined;
  let profile = vxProfileOf(request.examProfile, request.exam);
  // An older exam-profile name (such as BANKING_COMBO_3X5) sent as the exam
  // profile still picks its form.
  const profileForm = spec.resolveForm?.(text(request.examProfile).toUpperCase());
  if (profileForm) {
    formId = profileForm.formId;
    profile = profileForm.profile ?? profile;
  }
  for (const selector of selectorsOf(request).map((value) => value.toUpperCase())) {
    const form = spec.resolveForm?.(selector);
    if (form) {
      formId = form.formId;
      profile = form.profile ?? profile;
      continue;
    }
    const resolved = spec.resolveSelector(selector);
    if (resolved === undefined) {
      if (selector.startsWith(`${chapterId.slice(0, 3)}-`)) throw new Error(`Unknown ${chapterId} selector ${selector}`);
      continue;
    }
    if (resolved === "ALL") continue;
    if (typeof resolved !== "string") {
      if (cpIds && cpIds.join() !== resolved.join()) throw new Error(`Conflicting ${chapterId} selectors ${cpIds.join(", ")} and ${resolved.join(", ")}`);
      cpIds = resolved;
      continue;
    }
    if (cpId && cpId !== resolved) throw new Error(`Conflicting ${chapterId} selectors ${cpId} and ${resolved}`);
    cpId = resolved;
  }
  profile ??= vxProfileOf(request.patternId);
  const seed = text(request.seed) || `${chapterId}-exam-v2`;
  // A single checkpoint inside a selected group narrows the group to it.
  if (cpId && cpIds && !cpIds.includes(cpId)) throw new Error(`Conflicting ${chapterId} selectors ${cpId} and ${cpIds.join(", ")}`);
  if (cpId) cpIds = undefined;
  const batch = vxGenerateBatch(spec.chapter, { cpId, cpIds, formId, difficulty, profile, seed, count });
  return {
    questions: batch.map((generated) => vxStudioItem(spec, generated, language)),
    generationContext: {
      ...context(spec, language),
      selectedCpId: cpId ?? (cpIds ? cpIds.join(",") : "ALL"),
      selectedFormId: formId ?? "ALL",
      examProfile: profile ?? "MIXED",
      requestedDifficulty: difficulty ? LABEL[difficulty] : "Mixed",
      difficultyFilterApplied: difficulty !== undefined,
      seed,
      count,
    },
  };
}

function context(spec: VxStudioChapter, language: QuestionStudioLanguage) {
  return {
    ...lifecycle,
    engineId: "reasoning-v1",
    packageId: spec.packageId,
    chapterId: spec.chapter.chapterId,
    integrationAuthority: spec.integrationAuthority,
    reviewStatus: VX_REVIEW_STATUS,
    language,
    locale: LOCALE[language],
    runtimeMode: "review-only",
    reviewOnly: true,
    questionBankWritable: false,
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
  };
}

/** Package-level fields shared by the three chapters' Question Studio packages. */
export function vxStudioPackageFields() {
  return {
    supportedLanguages: ["en", "hi", "pa"] as QuestionStudioLanguage[],
    supportedDifficulties: ["Easy", "Medium", "Hard"] as ("Easy" | "Medium" | "Hard")[],
    difficultyFilterSupported: true,
    mixedDifficultySupported: true,
    runtimeMode: "review-only",
    supportedRuntimeModes: ["review-only"],
    lifecycleId: lifecycle.lifecycleId,
    lifecycleStage: lifecycle.stage,
    reviewSurfaceRequired: lifecycle.reviewSurfaceRequired,
    manualApprovalRequired: lifecycle.manualApprovalRequired,
    questionBankStatus: lifecycle.questionBankStatus,
    questionBankWritable: lifecycle.questionBankWritable,
    questionBankAcceptanceAuthority: lifecycle.questionBankAcceptanceAuthority,
    testEligibility: lifecycle.testEligibility,
    testEligible: lifecycle.testEligible,
    mockTestEligible: lifecycle.mockTestEligible,
    publiclyPublishable: lifecycle.publiclyPublishable,
    automaticStudentPublication: lifecycle.automaticStudentPublication,
    productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
  };
}

/** Package metadata describing the exam-v2 source. */
export function vxStudioPackageMetadata(spec: Pick<VxStudioChapter, "chapter" | "cpTitles" | "integrationAuthority">): Record<string, unknown> {
  return {
    chapterId: spec.chapter.chapterId,
    sourceAuthority: spec.integrationAuthority,
    reviewStatus: VX_REVIEW_STATUS,
    reviewOnly: true,
    deterministicGeneration: true,
    sameQuestionInEveryLanguage: true,
    cpTitles: { ...spec.cpTitles },
    forms: spec.chapter.forms.map((form) => ({ id: form.id, title: form.title, examFamily: form.profiles[0], optionCount: form.optionCount })),
    authoredEntries: spec.chapter.units.length,
  };
}
