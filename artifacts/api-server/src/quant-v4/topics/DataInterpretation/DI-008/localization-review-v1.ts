import { generateDi008PermanentQuestion } from "./permanent-question-generator";
import { SALES_CONTEXTS } from "./arithmetic-language-v2";
import type { Di008V2ExamProfile, Di008V2Stimulus, Di008V2TaskKind } from "./arithmetic-v2-types";

/*
 * DI-008 Hindi and Punjabi.
 * Each language is written natively by the question engine. This wrapper regenerates the question from the same
 * seed in the requested language, checks that the table, options and answer are identical to English, and returns
 * the package shape the review surfaces expect.
 */

export type Di008LocalizationLocale = "hi-IN" | "pa-IN";

type LocalizedPair = Readonly<{ hi: string; pa: string }>;

export const DI008_LOCALIZATION_REVIEW_ID = "DI-008-HI-PA-REVIEW-V2" as const;
export const DI008_LOCALIZATION_RELEASE_ID = "DI-008-HI-PA-FROZEN-V2" as const;

/** Every English item name in the sales tables with its Hindi and Punjabi name. */
export const DI008_LOCALIZATION_LABELS: Readonly<Record<string, LocalizedPair>> = Object.freeze(
  Object.fromEntries(SALES_CONTEXTS.flatMap((context) => context.items.map((item) => [item.en, { hi: item.hi, pa: item.pa }]))),
);

function languageOf(locale: Di008LocalizationLocale) {
  return locale === "hi-IN" ? "hi" as const : "pa" as const;
}

function numericRows(stimulus: Di008V2Stimulus) {
  return JSON.stringify(stimulus.rows.map((row) => [row.unitsPrevious, row.unitsCurrent, row.costPerUnit, row.sellingPricePerUnit]));
}

export function localizeDi008Question(
  source: ReturnType<typeof generateDi008PermanentQuestion>,
  locale: Di008LocalizationLocale,
) {
  const language = languageOf(locale);
  const native = generateDi008PermanentQuestion({
    seed: source.requestedSeed,
    examProfile: source.examProfile,
    taskKind: source.question.kind,
    language,
  });
  if (
    native.sourceSeed !== source.sourceSeed
    || native.question.answer !== source.question.answer
    || native.question.correctIndex !== source.question.correctIndex
    || JSON.stringify(native.question.options) !== JSON.stringify(source.question.options)
    || numericRows(native.stimulus) !== numericRows(source.stimulus)
  ) {
    throw new Error(`DI-008 ${locale} question for ${source.requestedSeed} does not match its English source.`);
  }
  const stimulus = native.stimulus;
  return {
    packageId: "DI-008" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language,
    locale,
    localizationReviewId: DI008_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI008_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: { ...stimulus, columnLabels: stimulus.columnLabels! },
    question: native.question,
    validation: native.validation,
    traceability: {
      ...source.traceability,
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

export function localizeDi008Stimulus(stimulus: Di008V2Stimulus, locale: Di008LocalizationLocale) {
  const language = languageOf(locale);
  return {
    ...stimulus,
    rows: stimulus.rows.map((row) => ({ ...row, label: DI008_LOCALIZATION_LABELS[row.label]?.[language] ?? row.label })),
  };
}

export function generateDi008LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di008V2ExamProfile;
  taskKind: Di008V2TaskKind;
  locale: Di008LocalizationLocale;
}) {
  return localizeDi008Question(
    generateDi008PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
