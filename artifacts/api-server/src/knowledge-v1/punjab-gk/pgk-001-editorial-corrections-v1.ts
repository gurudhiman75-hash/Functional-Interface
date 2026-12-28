import correctionsJson from "./pgk-001-editorial-corrections-v1.json";
import { PGK_001_BANKED_QUESTION_IDS_V1 } from "./pgk-001-banked-questions-v1";
import { applyPgkHindiWordingV1, applyPgkPunjabiVocabularyV1 } from "./localization-v1/pgk-punjabi-vocabulary-v1";

/**
 * PGK-001 editorial corrections (28 Dec 2026).
 *
 * Holds the text that replaced repeated, obscure or overlong Punjab GK questions, keyed by the
 * English question ID. Options are stored in the order they are served, so the answer position,
 * ID, checkpoint and difficulty never change. Every other question that is not yet saved in the
 * question bank only gets the shared Hindi spelling and Punjabi vocabulary rules.
 */
type PgkEditorialLocaleV1 = "en" | "hi" | "pa";
export type PgkEditorialCorrectionV1 = Readonly<{
  stem?: string;
  options?: readonly string[];
  explanation?: string;
}>;

export const PGK_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<PgkEditorialLocaleV1, PgkEditorialCorrectionV1>>>
>;

export const PGK_001_ADDED_TOPIC_SOURCE_ID_V1 = "PGK-EDITORIAL-ADDED-TOPIC-2026-12" as const;

const POLISH = {
  en: (text: string) => text,
  hi: applyPgkHindiWordingV1,
  pa: applyPgkPunjabiVocabularyV1,
} as const;

/** Apply the editorial text to one served question. `id` is the English question ID. */
export function applyPgkEditorialV1<
  T extends Readonly<{ stem: string; options: readonly string[]; explanation: string }>,
>(id: string, locale: PgkEditorialLocaleV1, question: T): T {
  if (PGK_001_BANKED_QUESTION_IDS_V1.has(id)) return question;
  const correction = PGK_001_EDITORIAL_CORRECTIONS_V1[id]?.[locale];
  const polish = POLISH[locale];
  return Object.freeze({
    ...question,
    stem: polish(correction?.stem ?? question.stem),
    options: Object.freeze((correction?.options ?? question.options).map(polish)),
    explanation: polish(correction?.explanation ?? question.explanation),
  });
}
