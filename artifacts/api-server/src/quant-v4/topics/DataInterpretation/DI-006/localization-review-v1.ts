import { generateDi006V2Set } from "./caselet-set-v2";
import { CASELET_CONTEXTS } from "./caselet-language-v2";
import { generateDi006PermanentQuestion } from "./permanent-question-generator";
import type { Di006V2ExamProfile, Di006V2TaskKind } from "./caselet-v2-types";

// Hindi and Punjabi DI-006 caselets are written on their own in
// caselet-language-v2.ts and built by the same engine as English. This file
// regenerates the question from the English source seed in the requested
// language, so the data, the answer and the option order always match.

export type Di006LocalizationLocale = "hi-IN" | "pa-IN";

export const DI006_LOCALIZATION_REVIEW_ID = "DI-006-HI-PA-REVIEW-V1" as const;
export const DI006_LOCALIZATION_RELEASE_ID = "DI-006-HI-PA-FROZEN-V1" as const;

export const DI006_LOCALIZATION_CONTEXTS = Object.freeze(
  Object.fromEntries(
    CASELET_CONTEXTS.map((context) => [
      context.id,
      {
        hi: { title: context.hi.title, totalLabel: context.hi.totalLabel, unit: context.hi.unit },
        pa: { title: context.pa.title, totalLabel: context.pa.totalLabel, unit: context.pa.unit },
      },
    ]),
  ),
);

export function localizeDi006Question(
  source: ReturnType<typeof generateDi006PermanentQuestion>,
  locale: Di006LocalizationLocale,
) {
  const language = locale === "hi-IN" ? "hi" as const : "pa" as const;
  const set = generateDi006V2Set({ seed: source.sourceSeed, examProfile: source.examProfile, language });
  const question = set.questions.find((item) => item.kind === source.question.kind);
  if (!question) throw new Error(`DI-006 ${language} regeneration lost ${source.question.kind}.`);
  if (
    question.answer !== source.question.answer ||
    question.correctIndex !== source.question.correctIndex ||
    question.options.join("|") !== source.question.options.join("|")
  ) {
    throw new Error(`DI-006 ${language} regeneration does not match the English question for ${source.sourceSeed}.`);
  }
  return {
    packageId: "DI-006" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language,
    locale,
    localizationReviewId: DI006_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI006_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: set.stimulus,
    question,
    validation: set.validation,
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

export function generateDi006LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di006V2ExamProfile;
  taskKind: Di006V2TaskKind;
  locale: Di006LocalizationLocale;
}) {
  return localizeDi006Question(
    generateDi006PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
