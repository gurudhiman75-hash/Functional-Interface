import type { PolLocaleV1 } from "./localization-v1/pol-localization-types-v1";
import correctionsJson from "./pol-001-editorial-corrections-v1.json";

/**
 * POL-001 editorial corrections (22-23 Dec 2026).
 *
 * Fixes option sets, wording and explanations, and holds the text of the questions that
 * replaced near-repeats (see pol-001-added-topics-v1.ts). A missing field keeps the frozen
 * text. IDs, the correct index and difficulty never change.
 */
export type PolEditorialCorrectionV1 = Readonly<{
  options?: readonly string[];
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
  const options = correction.options ?? question.options;

  return {
    ...question,
    stem: correction.stem ?? question.stem,
    options: [...options],
    canonicalAnswer: options[question.correctIndex]!,
    explanation: correction.explanation ?? question.explanation,
  };
}
