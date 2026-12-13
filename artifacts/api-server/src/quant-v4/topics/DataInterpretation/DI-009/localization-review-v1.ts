import { groupedContext } from "../grouped-data-v1";
import { INSTRUCTION_BY_LANGUAGE } from "./histogram-shapes";
import { generateDi009PermanentQuestion } from "./permanent-question-generator";
import type { Di009ExamProfile, Di009Stimulus, Di009TaskKind } from "./types";

export type Di009LocalizationLocale = "hi-IN" | "pa-IN";

export const DI009_LOCALIZATION_REVIEW_ID = "DI-009-HI-PA-REVIEW-V2" as const;
export const DI009_LOCALIZATION_RELEASE_ID = "DI-009-HI-PA-NATIVE-V2" as const;

function languageOf(locale: Di009LocalizationLocale) {
  return locale === "hi-IN" ? "hi" as const : "pa" as const;
}

/**
 * Hindi and Punjabi text comes from the same context, written natively in each
 * language; the histogram data stays exactly as it is.
 */
export function localizeDi009Stimulus(stimulus: Di009Stimulus, locale: Di009LocalizationLocale): Di009Stimulus {
  const language = languageOf(locale);
  const words = groupedContext(stimulus.contextId).words[language];
  return {
    ...stimulus,
    language,
    title: words.title,
    description: words.description,
    instruction: INSTRUCTION_BY_LANGUAGE[language],
    xAxisLabel: words.xAxisLabel,
    yAxisLabel: words.yAxisLabel,
    unit: words.unit,
  };
}

/**
 * Builds the native Hindi or Punjabi version of an English permanent question.
 * The same source seed fixes the data, the task, the options and their order;
 * only the words change. Any drift in those is a hard error.
 */
export function localizeDi009Question(
  source: ReturnType<typeof generateDi009PermanentQuestion>,
  locale: Di009LocalizationLocale,
) {
  const language = languageOf(locale);
  const native = generateDi009PermanentQuestion({
    seed: source.sourceSeed,
    examProfile: source.examProfile,
    taskKind: source.question.kind,
    language,
  });
  const same = native.generationAttempt === 0
    && JSON.stringify(native.stimulus.bins) === JSON.stringify(source.stimulus.bins)
    && native.question.answer === source.question.answer
    && native.question.correctIndex === source.question.correctIndex
    && JSON.stringify(native.question.options) === JSON.stringify(source.question.options)
    && JSON.stringify(native.question.evidence) === JSON.stringify(source.question.evidence);
  if (!same) throw new Error(`DI-009 ${locale} drifted from the English source for ${source.question.questionId}.`);

  return {
    packageId: "DI-009" as const,
    seed: source.seed,
    examProfile: source.examProfile,
    language,
    locale,
    localizationReviewId: DI009_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI009_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: native.stimulus,
    question: { ...source.question, stem: native.question.stem, explanation: native.question.explanation },
    traceability: {
      ...source.traceability,
      reviewStatus: "MULTILINGUAL_FROZEN" as const,
      localizationStatus: "HI_PA_FROZEN" as const,
      authoring: "NATIVE_PER_LANGUAGE" as const,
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

export function generateDi009LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di009ExamProfile;
  taskKind: Di009TaskKind;
  locale: Di009LocalizationLocale;
}) {
  return localizeDi009Question(
    generateDi009PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
