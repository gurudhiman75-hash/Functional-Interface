import correctionsJson from "./sci-001-editorial-corrections-v1.json";
import { applySciHindiWordingV1, applySciPunjabiVocabularyV1 } from "./sci-001-punjabi-vocabulary-v1";
import type { ScienceFinalLocalizedQuestionV1, ScienceLocaleV1 } from "./science-final-multilingual-corpus-v1";

/**
 * SCI-001 editorial corrections (28 Dec 2026).
 *
 * Holds the text that replaced repeated or weak Science questions, keyed by the English question
 * ID. Options are stored in the order they are served, so the answer position, ID, checkpoint
 * and difficulty never change. Every other question only gets the shared Hindi spelling and
 * Punjabi vocabulary rules. No Science question was in the question bank on this date.
 */
export type SciEditorialCorrectionV1 = Readonly<{
  stem: string;
  options: readonly string[];
  explanation: string;
}>;

export const SCI_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<ScienceLocaleV1, SciEditorialCorrectionV1>>>
>;

export const SCI_001_ADDED_TOPIC_SOURCE_ID_V1 = "SCI-EDITORIAL-ADDED-TOPIC-2026-12" as const;

const POLISH = {
  en: (text: string) => text,
  hi: applySciHindiWordingV1,
  pa: applySciPunjabiVocabularyV1,
} as const;

/** Apply the editorial text to one served question. */
export function applySciEditorialV1(question: ScienceFinalLocalizedQuestionV1): ScienceFinalLocalizedQuestionV1 {
  const correction = SCI_001_EDITORIAL_CORRECTIONS_V1[question.englishQuestionId]?.[question.locale];
  const polish = POLISH[question.locale];
  const options = Object.freeze((correction?.options ?? question.options).map(polish));
  return Object.freeze({
    ...question,
    stem: polish(correction?.stem ?? question.stem),
    options,
    canonicalAnswer: options[question.correctIndex]!,
    explanation: polish(correction?.explanation ?? question.explanation),
    ...(correction
      ? {
          sourceIds: Object.freeze([SCI_001_ADDED_TOPIC_SOURCE_ID_V1]),
          sourceFactIds: Object.freeze([`${question.englishQuestionId}-ADDED-TOPIC`]),
        }
      : {}),
  });
}
