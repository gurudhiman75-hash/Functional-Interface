import { generateDi003PermanentQuestion } from "./permanent-question-generator";
import { groupedDescription, groupedExplanation, groupedPack, groupedStems } from "./grouped-bar-language-v3";
import type { Di003V2ExamProfile, Di003V2Question, Di003V2Stimulus, Di003V2TaskKind } from "./grouped-bar-v2-types";

export type Di003LocalizationLocale = "hi-IN" | "pa-IN";

export const DI003_LOCALIZATION_REVIEW_ID = "DI-003-HI-PA-REVIEW-V1" as const;
export const DI003_LOCALIZATION_RELEASE_ID = "DI-003-HI-PA-FROZEN-V1" as const;

function language(locale: Di003LocalizationLocale): "hi" | "pa" {
  return locale === "hi-IN" ? "hi" : "pa";
}

function surfaceIndex(question: Di003V2Question) {
  const value = Number(question.stemSurfaceId.replace(/^S/u, ""));
  return Number.isInteger(value) && value >= 1 && value <= 3 ? value - 1 : 0;
}

function localizeCategoryValue(stimulus: Di003V2Stimulus, locale: Di003LocalizationLocale, value: string) {
  const index = stimulus.categories.indexOf(value);
  return index >= 0 ? groupedPack(stimulus.contextId, language(locale)).categories[index]! : value;
}

export function localizeDi003Stimulus(stimulus: Di003V2Stimulus, locale: Di003LocalizationLocale) {
  const pack = groupedPack(stimulus.contextId, language(locale));
  return {
    ...stimulus,
    title: pack.title,
    instruction: pack.instruction,
    categories: pack.categories,
    series: [
      { id: "SERIES_A" as const, label: pack.names[0] },
      { id: "SERIES_B" as const, label: pack.names[1] },
    ] as const,
    points: stimulus.points.map((point, index) => ({ ...point, category: pack.categories[index]! })),
    yAxisLabel: pack.yAxisLabel,
    unit: pack.unit,
    description: groupedDescription(stimulus.contextId, language(locale)),
  };
}

function localizeOptions(question: Di003V2Question, stimulus: Di003V2Stimulus, locale: Di003LocalizationLocale) {
  if (question.kind === "HIGHEST_CATEGORY_FOR_SERIES" || question.kind === "LOWEST_CATEGORY_FOR_SERIES") {
    return question.options.map((option) => localizeCategoryValue(stimulus, locale, option));
  }
  return [...question.options];
}

function localizedStem(question: Di003V2Question, stimulus: Di003V2Stimulus, locale: Di003LocalizationLocale) {
  return groupedStems(question.kind, language(locale), stimulus.contextId, stimulus.points, question.evidence)[surfaceIndex(question)]!;
}

function localizedExplanation(question: Di003V2Question, stimulus: Di003V2Stimulus, locale: Di003LocalizationLocale, answer: string) {
  return groupedExplanation(question.kind, language(locale), stimulus.contextId, stimulus.points, question.evidence, answer);
}

export function localizeDi003Question(source: ReturnType<typeof generateDi003PermanentQuestion>, locale: Di003LocalizationLocale) {
  const localizedOptions = localizeOptions(source.question, source.stimulus, locale);
  const answer = localizedOptions[source.question.correctIndex]!;
  return {
    packageId: "DI-003" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language: locale === "hi-IN" ? "hi" as const : "pa" as const,
    locale,
    localizationReviewId: DI003_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI003_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: localizeDi003Stimulus(source.stimulus, locale),
    question: {
      ...source.question,
      stem: localizedStem(source.question, source.stimulus, locale),
      options: localizedOptions,
      optionMetadata: source.question.optionMetadata.map((option, index) => ({ ...option, text: localizedOptions[index]! })),
      answer,
      explanation: localizedExplanation(source.question, source.stimulus, locale, answer),
    },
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

export function generateDi003LocalizedReviewQuestion(input: { seed: string; examProfile: Di003V2ExamProfile; taskKind: Di003V2TaskKind; locale: Di003LocalizationLocale }) {
  return localizeDi003Question(
    generateDi003PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
