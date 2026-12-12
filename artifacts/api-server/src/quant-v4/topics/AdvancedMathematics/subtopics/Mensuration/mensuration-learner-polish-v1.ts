import {
  generateMensurationLocalizedBatchV1 as baseBatch,
  generateMensurationLocalizedQuestionV1 as baseQuestion,
  type MensurationLocalizedQuestionV1,
  type MensurationQuestionStudioExamProfile,
} from "./localization/mensuration-localization-runtime-v1";
import { buildNativeSteps } from "./native-steps/apply";
import { texifyStem } from "./native-steps/stem-tex";
import { localizeUnitWords } from "./native-steps/unit-words";

export const MENSURATION_LEARNER_POLISH_AUTHORITY = "MENSURATION-NATIVE-STEPS-V1-SELF-CHECKED" as const;

// Wrap, never edit: the localization runtime and the per-CP freezes stay untouched.
// Steps are replaced only when the native working reproduces the frozen answer.
export function polishMensurationQuestionV1(
  question: MensurationLocalizedQuestionV1,
  examProfile?: MensurationQuestionStudioExamProfile,
): MensurationLocalizedQuestionV1 {
  const english =
    question.language === "en"
      ? question
      : baseQuestion({ patternId: question.patternId, seed: question.seed, examProfile, language: "en" });
  const built = buildNativeSteps({
    solveMode: question.solveMode,
    patternId: question.patternId,
    language: question.language,
    stemEn: english.stem,
    answerEn: english.answer,
    answerShown: question.answer,
  });
  if (!built) return question;
  const lu = (t: string) => (question.language === "en" ? t : localizeUnitWords(t, question.language));
  return {
    ...question,
    stem: texifyStem(built.stem ?? question.stem),
    answer: lu(question.answer),
    options: question.options.map(lu),
    explanation: built.steps ? { ...question.explanation, steps: built.steps.map(lu) } : question.explanation,
  };
}

export function generateMensurationLocalizedQuestionV1(
  input: Parameters<typeof baseQuestion>[0],
): MensurationLocalizedQuestionV1 {
  return polishMensurationQuestionV1(baseQuestion(input), input.examProfile);
}

export function generateMensurationLocalizedBatchV1(input: Parameters<typeof baseBatch>[0]) {
  const batch = baseBatch(input);
  return { ...batch, questions: batch.questions.map((q) => polishMensurationQuestionV1(q, input.examProfile)) };
}

export * from "./localization/mensuration-localization-runtime-v1";
