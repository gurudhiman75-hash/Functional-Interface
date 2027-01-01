/**
 * Question Studio batches for frozen chapters whose runtimes draw one question
 * per (QL, seed). Every choice is made on the English question, so the same
 * request gives the same questions, in the same order, in all three languages.
 */
import type {
  QuestionStudioDifficulty,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../question-studio/standard-lifecycle";

export type SeededDraw = {
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: QuestionStudioDifficulty;
  /** Set when this language has its own wording pool, so it is never linked to the English question. */
  ownContent?: boolean;
};

export type SeededChapter = {
  packageId: string;
  subtopic: string;
  label: string;
  authority: string;
  checkpoints: ReadonlyArray<{ id: string; title: string; qlIds: readonly string[] }>;
  draw(qlId: string, seed: number, language: QuestionStudioLanguage): SeededDraw;
};

const MAX_DIFFICULTY_MISSES = 30;
const LOCALE: Record<QuestionStudioLanguage, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export function seededChapterPackage(chapter: SeededChapter): QuestionStudioPackageDefinition {
  const qlIds = chapter.checkpoints.flatMap((checkpoint) => [...checkpoint.qlIds]);
  return {
    engineId: "reasoning-v1",
    packageId: chapter.packageId,
    subject: "Reasoning Ability",
    topic: chapter.subtopic,
    subtopic: chapter.subtopic,
    label: chapter.label,
    enabled: true,
    cpIds: chapter.checkpoints.map((checkpoint) => checkpoint.id),
    supportedLanguages: ["en", "hi", "pa"],
    supportedDifficulties: ["Easy", "Medium", "Hard"],
    difficultyFilterSupported: true,
    mixedDifficultySupported: true,
    runtimeMode: "review-only",
    supportedRuntimeModes: ["review-only"],
    ...reviewOnlyPackageFields,
    metadata: {
      integrationAuthority: chapter.authority,
      permanentQlIds: qlIds,
      permanentQlCount: qlIds.length,
      cpTitles: Object.fromEntries(chapter.checkpoints.map((checkpoint) => [checkpoint.id, checkpoint.title])),
    },
  };
}

/** Package gates shared by every review-only reasoning chapter. */
export const reviewOnlyPackageFields = {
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
} as const;

function valid(draw: SeededDraw): boolean {
  return Boolean(draw.stem && draw.explanation)
    && draw.options.length >= 4
    && draw.options.every(Boolean)
    && new Set(draw.options).size === draw.options.length
    && Number.isInteger(draw.correctIndex)
    && draw.correctIndex >= 0
    && draw.correctIndex < draw.options.length;
}

const contentKey = (draw: SeededDraw) => `${draw.stem}\u0000${[...draw.options].sort().join("\u0000")}`;

export function generateSeededChapterBatch(
  chapter: SeededChapter,
  request: QuestionStudioGenerationRequest,
): QuestionStudioGenerationResult {
  const language = request.language ?? "en";
  if (!LOCALE[language]) throw new Error(`${chapter.packageId} does not support language ${String(language)}`);
  const count = request.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    throw new Error(`${chapter.packageId} batches require count between 1 and 50`);
  }
  const level = text(request.difficulty).toLowerCase();
  const difficulty = ({ easy: "Easy", medium: "Medium", moderate: "Medium", hard: "Hard" } as const)[level as "easy"];
  if (level && level !== "mixed" && !difficulty) throw new Error(`${chapter.packageId} difficulty must be Easy, Medium, Hard or Mixed`);

  const owner = new Map(chapter.checkpoints.flatMap((checkpoint) => checkpoint.qlIds.map((qlId) => [qlId, checkpoint.id] as const)));
  let pool = [...owner.keys()];
  for (const raw of [request.canonicalProblemId, request.questionLanguageId, request.patternId]) {
    const selector = text(raw).split(":")[0]!.toUpperCase();
    if (!selector || selector === chapter.packageId) continue;
    const selected = owner.has(selector)
      ? [selector]
      : chapter.checkpoints.find((checkpoint) => checkpoint.id === selector)?.qlIds;
    if (!selected) throw new Error(`Unknown ${chapter.packageId} selector ${String(raw)}`);
    pool = pool.filter((qlId) => selected.includes(qlId));
    if (!pool.length) throw new Error(`The selected ${chapter.packageId} checkpoint and question type do not match`);
  }

  const seed = text(request.seed) || `question-studio:${chapter.packageId}:${Date.now()}:${Math.random()}`;
  const order = [...pool].sort((left, right) => hash(`${seed}:${left}`) - hash(`${seed}:${right}`) || left.localeCompare(right));
  const seenEnglish = new Set<string>();
  const seenShown = new Set<string>();
  const questions: Record<string, unknown>[] = [];
  const attempts = Math.max(400, order.length * 12, count * 30);
  const misses = new Map<string, number>();
  let active = order;

  for (let attempt = 0; attempt < attempts && questions.length < count; attempt += 1) {
    // A question type that never shows the requested difficulty is dropped early.
    if (attempt % order.length === 0) active = order.filter((id) => (misses.get(id) ?? 0) < MAX_DIFFICULTY_MISSES);
    if (!active.length) break;
    const qlId = active[attempt % active.length]!;
    const numericSeed = hash(`${seed}:${qlId}:${attempt}`) % 1_000_000;
    let english: SeededDraw;
    let shown: SeededDraw;
    try {
      english = chapter.draw(qlId, numericSeed, "en");
      if (difficulty && english.difficulty !== difficulty) {
        misses.set(qlId, (misses.get(qlId) ?? 0) + 1);
        continue;
      }
      misses.set(qlId, Number.NEGATIVE_INFINITY);
      if (!valid(english) || seenEnglish.has(contentKey(english))) continue;
      shown = language === "en" ? english : chapter.draw(qlId, numericSeed, language);
      if (!valid(shown) || seenShown.has(contentKey(shown))) continue;
    } catch {
      continue; // This seed has no clean instance; the next one is tried.
    }
    seenEnglish.add(contentKey(english));
    seenShown.add(contentKey(shown));
    const cpId = owner.get(qlId)!;
    const pool = shown.ownContent ? `OWN-${LOCALE[language].replace("-IN", "").toUpperCase()}X` : "SHARED";
    const questionLanguageId = `${qlId}:${pool}:${numericSeed}`;
    questions.push({
      ...lifecycle,
      id: `${chapter.packageId}:${questionLanguageId}:${language}`,
      questionId: `${chapter.packageId}:${questionLanguageId}:${language}`,
      questionLanguageId,
      canonicalItemId: questionLanguageId,
      packageId: chapter.packageId,
      patternId: qlId,
      qlId,
      permanentQlId: qlId,
      cpId,
      checkpointId: cpId,
      canonicalProblemId: cpId,
      subject: "Reasoning Ability",
      topic: chapter.subtopic,
      subtopic: chapter.subtopic,
      language,
      locale: LOCALE[language],
      stem: shown.stem,
      text: shown.stem,
      options: shown.options,
      correctIndex: shown.correctIndex,
      correct: shown.correctIndex,
      answer: shown.options[shown.correctIndex],
      canonicalAnswer: shown.options[shown.correctIndex],
      explanation: shown.explanation,
      difficulty: english.difficulty,
      difficultyLabel: english.difficulty,
      generationSeed: `${seed}:${attempt}`,
      runtimeMode: "review-only",
      reviewOnly: true,
      integrationAuthority: chapter.authority,
      traceability: { packageId: chapter.packageId, qlId, checkpointId: cpId, numericSeed },
    });
  }
  if (questions.length < count) {
    throw Object.assign(
      new Error(`${chapter.packageId} has only ${questions.length} different questions for this selection; requested ${count}`),
      { statusCode: 422, code: "NOT_ENOUGH_DISTINCT_QUESTIONS", details: { requested: count, available: questions.length } },
    );
  }
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: chapter.packageId,
      integrationAuthority: chapter.authority,
      runtimeMode: "review-only",
      language,
      seed,
      requestedDifficulty: difficulty ?? "Mixed",
    },
  };
}
