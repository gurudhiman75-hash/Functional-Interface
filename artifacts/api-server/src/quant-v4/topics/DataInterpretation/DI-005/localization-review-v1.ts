/**
 * DI-005 Hindi and Punjabi pie questions.
 *
 * The pie questions are written natively in each language (pie-language-v1.ts and
 * pie-native-v1.ts), so "localizing" a question means generating it again in Hindi
 * or Punjabi from the same seed. The pie, the numbers and the answer position stay
 * exactly the same as in English; only the words change.
 */
import { generateDi005PermanentQuestion } from "./permanent-question-generator";
import { PIE_CONTEXTS, pieWords } from "./pie-language-v1";
import type { Di005V2ExamProfile, Di005V2TaskKind } from "./pie-v2-types";

export type Di005LocalizationLocale = "hi-IN" | "pa-IN";

export const DI005_LOCALIZATION_REVIEW_ID = "DI-005-HI-PA-REVIEW-V1" as const;
export const DI005_LOCALIZATION_RELEASE_ID = "DI-005-HI-PA-FROZEN-V1" as const;

type LocalizedContext = Readonly<{
  hi: Readonly<{ title: string; totalLabel: string; unit: string; description: string; categories: readonly string[] }>;
  pa: Readonly<{ title: string; totalLabel: string; unit: string; description: string; categories: readonly string[] }>;
}>;

function contextCopy(lang: "hi" | "pa", ctx: (typeof PIE_CONTEXTS)[number]) {
  const W = pieWords(lang, ctx);
  return { title: W.title(ctx.yearly ? 2024 : undefined), totalLabel: W.totalLabel, unit: W.unit, description: W.description, categories: W.categories };
}

/** The Hindi and Punjabi words for every pie context, keyed by context id. */
export const DI005_LOCALIZATION_CONTEXTS: Readonly<Record<string, LocalizedContext>> = Object.freeze(
  Object.fromEntries(PIE_CONTEXTS.map((ctx) => [ctx.id, { hi: contextCopy("hi", ctx), pa: contextCopy("pa", ctx) }])),
);

const languageOf = (locale: Di005LocalizationLocale) => (locale === "hi-IN" ? "hi" as const : "pa" as const);

export function localizeDi005Question(
  source: ReturnType<typeof generateDi005PermanentQuestion>,
  locale: Di005LocalizationLocale,
) {
  const native = generateDi005PermanentQuestion({
    seed: source.requestedSeed,
    examProfile: source.examProfile,
    taskKind: source.question.kind,
    language: languageOf(locale),
  });
  if (native.sourceSeed !== source.sourceSeed || native.question.correctIndex !== source.question.correctIndex) {
    throw new Error(`DI-005 ${locale} question drifted from the English question for ${source.requestedSeed}.`);
  }
  return {
    packageId: "DI-005" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language: languageOf(locale),
    locale,
    localizationReviewId: DI005_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI005_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: native.stimulus,
    question: native.question,
    validation: native.validation,
    traceability: {
      ...native.traceability,
      reviewStatus: "MULTILINGUAL_FROZEN" as const,
      localizationStatus: "HI_PA_FROZEN" as const,
      questionStudioDiscoverable: true as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
    },
  };
}

export function generateDi005LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di005V2ExamProfile;
  taskKind: Di005V2TaskKind;
  locale: Di005LocalizationLocale;
}) {
  return localizeDi005Question(
    generateDi005PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
