import type { EcoLocaleV1 } from "./localization-v1/eco-localization-types-v1";
import correctionsJson from "./eco-001-editorial-corrections-v1.json";

/**
 * ECO-001 editorial corrections (23 Dec 2026).
 *
 * Fixes option sets, wording and explanations, and holds the text of the questions that
 * replaced near-repeats (see eco-001-added-topics-v1.ts). A missing field keeps the frozen
 * text. IDs, the correct index and difficulty never change.
 */
export type EcoEditorialCorrectionV1 = Readonly<{
  options?: readonly string[];
  stem?: string;
  explanation?: string;
}>;

export const ECO_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<EcoLocaleV1, EcoEditorialCorrectionV1>>>
>;

type CorrectableQuestion = {
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
};

export function applyEcoEditorialCorrectionV1<T extends CorrectableQuestion>(
  question: T,
  englishQuestionId: string,
  locale: EcoLocaleV1,
): T {
  const correction = ECO_001_EDITORIAL_CORRECTIONS_V1[englishQuestionId]?.[locale];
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
