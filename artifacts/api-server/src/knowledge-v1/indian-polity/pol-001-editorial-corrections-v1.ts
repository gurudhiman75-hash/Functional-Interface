import type { PolLocaleV1 } from "./localization-v1/pol-localization-types-v1";
import correctionsJson from "./pol-001-editorial-corrections-v1.json";

/**
 * POL-001 editorial corrections (22 Dec 2026).
 *
 * Replaces option sets that had more than one correct option, or distractors that did not
 * belong to the question. English, Hindi and Punjabi are corrected together. IDs, the
 * correct index, difficulty and sources never change.
 */
export type PolEditorialCorrectionV1 = Readonly<{
  options: readonly string[];
  stem?: string;
  explanation?: string;
}>;

export const POL_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<PolLocaleV1, PolEditorialCorrectionV1>>>
>;

type CorrectableQuestion = {
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
};

export function applyPolEditorialCorrectionV1<T extends CorrectableQuestion>(
  question: T,
  englishQuestionId: string,
  locale: PolLocaleV1,
): T {
  const correction = POL_001_EDITORIAL_CORRECTIONS_V1[englishQuestionId]?.[locale];
  if (!correction) return question;

  return {
    ...question,
    stem: correction.stem ?? question.stem,
    options: [...correction.options],
    canonicalAnswer: correction.options[question.correctIndex]!,
    explanation: correction.explanation ?? question.explanation,
  };
}
