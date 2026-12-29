import corpusJson from "../../knowledge-v1/computer-awareness/computer-curated-corpus-v1.json";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import { QUESTION_STUDIO_STANDARD_BANK_ONLY_LIFECYCLE_V1 } from "../standard-lifecycle";

/**
 * Curated Computer Awareness corpus (29 Dec 2026).
 *
 * The older Computer packages drew from seed generators and template corpora that repeated the same
 * fact in several wordings. This layer keeps every package, CP and QL ID and each package's own lifecycle
 * (except the two tab packages, see below),
 * but serves one fixed, trilingual, exam-standard question per item. The owning adapter still
 * validates each request. Its frozen corpora are left untouched as history.
 */
export const COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1 = "COMPUTER-CURATED-CORPUS-V1" as const;
export const COMPUTER_CURATED_SOURCE_ID_V1 = "COMPUTER-EDITORIAL-2026-12" as const;

type CuratedText = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;
export type ComputerCuratedQuestionV1 = Readonly<{
  id: string;
  packageId: string;
  cpId: string;
  qlId: string;
  difficulty: "Easy" | "Medium";
  correctIndex: number;
}> & Readonly<Record<QuestionStudioLanguage, CuratedText>>;

export const COMPUTER_CURATED_CORPUS_V1 = corpusJson as unknown as readonly ComputerCuratedQuestionV1[];

const DIFFICULTIES = ["Easy", "Medium"] as const;
/** Claims that describe the older frozen corpora and do not hold for the curated text. */
const LEGACY_LINEAGE = /corpusAuthorityId|localizationAuthorityId|sourceEnglishAuthorityId|fingerprint|freeze|frozen|immutable|classifier|generatorVersion|localizationVersion|gapExtension|hardwareGap|questionCount/iu;

function withoutLegacyLineage(value: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(value).filter(([key]) => !LEGACY_LINEAGE.test(key)));
}

function hash(seed: string): number {
  let value = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    value ^= seed.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function shuffled<T>(items: readonly T[], seed: string): T[] {
  const result = [...items];
  let state = hash(seed) || 1;
  for (let index = result.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const other = state % (index + 1);
    [result[index], result[other]] = [result[other]!, result[index]!];
  }
  return result;
}

function curatedFor(packageId: string) {
  return COMPUTER_CURATED_CORPUS_V1.filter((question) => question.packageId === packageId);
}

function toRecord(
  question: ComputerCuratedQuestionV1,
  language: QuestionStudioLanguage,
  pkg: QuestionStudioPackageDefinition,
  lifecycle: Record<string, unknown>,
) {
  const text = question[language];
  const options = [...text.options];
  const answer = options[question.correctIndex]!;
  const registrationStatus = lifecycle.stage === "BANK_ONLY"
    ? "REGISTERED_BANK_ONLY_INTERNAL"
    : "REGISTERED_REVIEW_ONLY_INTERNAL";
  return {
    ...lifecycle,
    id: `${question.id}-${language.toUpperCase()}`,
    questionId: `${question.id}-${language.toUpperCase()}`,
    sourceQuestionId: question.id,
    packageId: question.packageId,
    patternId: question.qlId,
    qlId: question.qlId,
    cpId: question.cpId,
    subject: pkg.subject ?? "Computer Awareness",
    topic: pkg.topic,
    subtopic: pkg.subtopic,
    language,
    locale: `${language}-IN`,
    stem: text.stem,
    text: text.stem,
    options,
    correctIndex: question.correctIndex,
    correct: question.correctIndex,
    answer,
    canonicalAnswer: answer,
    explanation: text.explanation,
    difficulty: question.difficulty,
    difficultyLabel: question.difficulty,
    sourceIds: [COMPUTER_CURATED_SOURCE_ID_V1],
    sourceFactIds: [question.id],
    contentAuthorityVersion: COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1,
    revisionPolicy: "SOURCE_GENERATOR_ONLY",
    registrationStatus,
    questionStudioDiscoverable: true,
    questionStudioGenerationEnabled: true,
    readOnly: true,
    productionReleased: false,
    questionStudioReview: {
      ...lifecycle,
      runtimeMode: "review-only",
      registrationStatus,
      contentAuthorityVersion: COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1,
      // Each question still needs its own manual approval before it is stored.
      humanReviewApproved: false,
      revisionPolicy: "SOURCE_GENERATOR_ONLY",
      hardDifficultyAuthorized: false,
      productionDifficultyClaimAuthorized: false,
    },
  };
}

const LIFECYCLE_KEYS = [
  "lifecycleId", "stage", "reviewSurfaceRequired", "reviewRunPersistenceAllowed",
  "canonicalQuestionPersistenceAllowed", "manualApprovalRequired", "questionBankStatus",
  "questionBankWritable", "questionBankAcceptanceMode", "questionBankAcceptanceAuthority",
  "testEligibility", "testEligible", "mockTestEligible", "publiclyPublishable",
  "automaticStudentPublication", "productionReleaseAuthorized",
] as const;

/**
 * The Word and Office tab packages were review-only. On 29 Dec 2026 the owner asked for their curated text to be
 * opened to the Question Bank, like the rest of the chapter. Per-question manual approval still applies, and test,
 * mock-test and public release stay closed.
 */
export const COMPUTER_CURATED_BANK_ONLY_PACKAGE_IDS_V1 = ["COM-003-WORD-TABS", "COM-003-OFFICE-TABS"] as const;
const BANK_ONLY_FLAGS = {
  ...QUESTION_STUDIO_STANDARD_BANK_ONLY_LIFECYCLE_V1,
  reviewOnly: false,
  questionBankWritesAuthorized: true,
  registrationStatus: "REGISTERED_BANK_ONLY_INTERNAL",
};

function opensToBank(packageId: string): boolean {
  return (COMPUTER_CURATED_BANK_ONLY_PACKAGE_IDS_V1 as readonly string[]).includes(packageId);
}

function withBankOnlyLifecycle(pkg: QuestionStudioPackageDefinition): QuestionStudioPackageDefinition {
  if (!opensToBank(pkg.packageId)) return pkg;
  const { stage, ...lifecycle } = QUESTION_STUDIO_STANDARD_BANK_ONLY_LIFECYCLE_V1;
  const { reviewRunPersistenceAllowed: _run, canonicalQuestionPersistenceAllowed: _bank, ...fields } = lifecycle;
  return { ...pkg, ...fields, lifecycleStage: stage, metadata: { ...pkg.metadata, ...BANK_ONLY_FLAGS } };
}

/** Serve the curated corpus through an existing Computer adapter. Packages without curated text are unchanged. */
export function withComputerCuratedCorpusV1(base: QuestionStudioEngineAdapter): QuestionStudioEngineAdapter {
  return {
    engineId: base.engineId,

    listPackages() {
      return base.listPackages().map((source) => {
        const pool = curatedFor(source.packageId);
        if (!pool.length) return source;
        const pkg = withBankOnlyLifecycle(source);
        return {
          ...pkg,
          metadata: {
            ...withoutLegacyLineage(pkg.metadata ?? {}),
            contentAuthorityVersion: COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1,
            humanReviewApproved: false,
            curatedQuestionCountPerLanguage: pool.length,
          },
        };
      });
    },

    async generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
      const pkg = base.listPackages()[0]!;
      const corpus = curatedFor(pkg.packageId);
      if (!corpus.length) return base.generate(request);

      const difficulty = request.difficulty && request.difficulty !== "Mixed" ? request.difficulty : null;
      const count = request.count ?? 5;
      const validShape = Number.isInteger(count) && count >= 1 && count <= 50
        && (!difficulty || (DIFFICULTIES as readonly string[]).includes(difficulty));
      // The owning adapter reports unsupported counts, difficulties, languages, runtimes and selectors.
      const checked = await base.generate(validShape ? { ...request, count: 1, difficulty: undefined } : request);
      if (!validShape) throw new Error(`${pkg.packageId} does not support this request`);

      const language = request.language ?? "en";
      const selectors = [request.patternId, request.canonicalProblemId, request.questionLanguageId]
        .map((value) => String(value ?? "").trim().toUpperCase())
        .filter(Boolean);
      const qlId = selectors.find((value) => corpus.some((question) => question.qlId === value));
      const cpId = qlId ? undefined : selectors.find((value) => corpus.some((question) => question.cpId === value));
      const candidates = corpus.filter((question) =>
        (!qlId || question.qlId === qlId)
        && (!cpId || question.cpId === cpId)
        && (!difficulty || question.difficulty === difficulty));
      if (count > candidates.length) {
        throw new Error(
          `${pkg.packageId} cannot fill ${count} ${difficulty ?? "Mixed"} questions from a ${candidates.length}-question curated pool without repeats`,
        );
      }

      const context: Record<string, unknown> = {
        ...withoutLegacyLineage(checked.generationContext ?? {}),
        ...(opensToBank(pkg.packageId) ? BANK_ONLY_FLAGS : {}),
      };
      const lifecycle = Object.fromEntries(LIFECYCLE_KEYS.map((key) => [key, context[key]]));
      const seed = request.seed?.trim() || "computer-curated-v1";
      const selected = shuffled(candidates, `${seed}:${pkg.packageId}:${qlId ?? cpId ?? "ALL"}:${difficulty ?? "Mixed"}`)
        .slice(0, count);
      return {
        questions: selected.map((question) => toRecord(question, language, pkg, lifecycle)),
        generationContext: {
          ...context,
          contentAuthorityVersion: COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1,
          humanReviewApproved: false,
          language,
          requestedDifficulty: difficulty ?? "Mixed",
          difficultyFilterApplied: difficulty !== null,
          candidatePoolSize: candidates.length,
          deterministicSelection: true,
          selectionWithoutReplacement: true,
          selectionMode: "CURATED_DETERMINISTIC_WITHOUT_REPLACEMENT",
          seed,
          count,
        },
      };
    },
  };
}
