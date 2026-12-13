import { groupedContext } from "../grouped-data-v1";
import { DI010_INSTRUCTION_BY_LANGUAGE, di010Description } from "./frequency-polygon-state";
import { generateDi010PermanentQuestion } from "./permanent-question-generator";
import type { Di010ExamProfile, Di010Stimulus, Di010TaskKind } from "./types";

export type Di010LocalizationLocale = "hi-IN" | "pa-IN";

export const DI010_LOCALIZATION_REVIEW_ID = "DI-010-HI-PA-REVIEW-V2" as const;
export const DI010_LOCALIZATION_RELEASE_ID = "DI-010-HI-PA-NATIVE-V2" as const;

function languageOf(locale: Di010LocalizationLocale) {
  return locale === "hi-IN" ? "hi" as const : "pa" as const;
}

/**
 * Hindi and Punjabi text comes from the same context, written natively in each
 * language; the plotted classes stay exactly as they are.
 */
export function localizeDi010Stimulus(stimulus: Di010Stimulus, locale: Di010LocalizationLocale): Di010Stimulus {
  const language = languageOf(locale);
  const words = groupedContext(stimulus.contextId).words[language];
  return {
    ...stimulus,
    language,
    title: words.title,
    description: di010Description(words.measure, language),
    instruction: DI010_INSTRUCTION_BY_LANGUAGE[language],
    xAxisLabel: words.xAxisLabel,
    yAxisLabel: words.yAxisLabel,
    unit: words.unit,
  };
}

/**
 * Builds the native Hindi or Punjabi version of an English permanent question.
 * The same source seed fixes the data, the task, the answer position and the
 * distractor roles; only the words change. Any drift in those is a hard error.
 * Two kinds have worded options (the construction rule and the closing
 * points), so options are compared by their roles, not their text.
 */
export function localizeDi010Question(
  source: ReturnType<typeof generateDi010PermanentQuestion>,
  locale: Di010LocalizationLocale,
) {
  const language = languageOf(locale);
  const native = generateDi010PermanentQuestion({
    seed: source.sourceSeed,
    examProfile: source.examProfile,
    taskKind: source.question.kind,
    language,
  });
  const roles = (options: readonly { misconceptionId: string }[]) => options.map((option) => option.misconceptionId).join("|");
  const same = native.generationAttempt === 0
    && JSON.stringify(native.stimulus.classes) === JSON.stringify(source.stimulus.classes)
    && native.question.correctIndex === source.question.correctIndex
    && roles(native.question.optionMetadata) === roles(source.question.optionMetadata)
    && JSON.stringify(native.question.evidence) === JSON.stringify(source.question.evidence);
  if (!same) throw new Error(`DI-010 ${locale} drifted from the English source for ${source.question.questionId}.`);

  return {
    packageId: "DI-010" as const,
    seed: source.seed,
    examProfile: source.examProfile,
    language,
    locale,
    localizationReviewId: DI010_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI010_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: native.stimulus,
    question: {
      ...source.question,
      stem: native.question.stem,
      options: native.question.options,
      optionMetadata: native.question.optionMetadata,
      answer: native.question.answer,
      explanation: native.question.explanation,
    },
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

export function generateDi010LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di010ExamProfile;
  taskKind: Di010TaskKind;
  locale: Di010LocalizationLocale;
}) {
  return localizeDi010Question(
    generateDi010PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
