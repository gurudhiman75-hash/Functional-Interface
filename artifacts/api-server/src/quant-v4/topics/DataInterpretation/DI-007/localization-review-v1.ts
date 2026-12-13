import { MISSING_CONTEXTS, numOf } from "./missing-language-v2";
import { generateDi007PermanentQuestion } from "./permanent-question-generator";
import type { Di007V2ExamProfile, Di007V2TaskKind } from "./missing-v2-types";

export type Di007LocalizationLocale = "hi-IN" | "pa-IN";

export const DI007_LOCALIZATION_REVIEW_ID = "DI-007-HI-PA-REVIEW-V1" as const;
export const DI007_LOCALIZATION_RELEASE_ID = "DI-007-HI-PA-FROZEN-V1" as const;

/** Hindi and Punjabi wording now lives with the engine; this view keeps the older shape for reviewers. */
export const DI007_LOCALIZATION_CONTEXTS = Object.freeze(Object.fromEntries(MISSING_CONTEXTS.map((context) => [
  context.id,
  Object.fromEntries((["hi", "pa"] as const).map((lang) => {
    const w = context.words[lang];
    return [lang, { title: w.title, rowLabel: w.rowHeader, rows: w.rows.map((row) => row.table), seriesALabel: w.colA, seriesBLabel: w.colB, seriesAMeasure: numOf(lang, w.aPl), seriesBMeasure: numOf(lang, w.bPl), unit: w.unit }];
  })),
])));

/**
 * Hindi and Punjabi questions are written natively by the engine from the same seed as the English question,
 * so the table, the picks and the option order match English exactly.
 */
export function localizeDi007Question(
  source: ReturnType<typeof generateDi007PermanentQuestion>,
  locale: Di007LocalizationLocale,
) {
  const language = locale === "hi-IN" ? "hi" as const : "pa" as const;
  const native = generateDi007PermanentQuestion({
    seed: source.requestedSeed,
    examProfile: source.examProfile,
    taskKind: source.question.kind,
    language,
  });
  if (native.sourceSeed !== source.sourceSeed
    || native.question.answer !== source.question.answer
    || native.question.correctIndex !== source.question.correctIndex
    || JSON.stringify(native.question.options) !== JSON.stringify(source.question.options)) {
    throw new Error(`DI-007 ${language} question drifted from English for ${source.sourceSeed}.`);
  }
  return {
    packageId: "DI-007" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language,
    locale,
    localizationReviewId: DI007_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI007_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: native.stimulus,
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

export function generateDi007LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di007V2ExamProfile;
  taskKind: Di007V2TaskKind;
  locale: Di007LocalizationLocale;
}) {
  return localizeDi007Question(
    generateDi007PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
