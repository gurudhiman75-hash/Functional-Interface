import punjabiReviewedJson from "./sci-001-punjabi-reviewed-text-v1.json";
import correctionsJson from "./sci-001-editorial-corrections-v1.json";
import keptPairsJson from "./sci-001-kept-physics-pairs-v1.json";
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

/**
 * Punjabi sentences whose grammar had to change with the wording (cell: ਕੋਸ਼ਿਕਾ, feminine, to ਸੈੱਲ,
 * masculine; respiration: ਸ਼ਵਾਸ to ਸਾਹ ਕਿਰਿਆ). Keys: s = stem, 0-3 = option as served, e = explanation.
 */
type ReviewedPunjabiV1 = Readonly<Partial<Record<"s" | "0" | "1" | "2" | "3" | "e", string>>>;
const REVIEWED_PUNJABI = punjabiReviewedJson as Readonly<Record<string, ReviewedPunjabiV1>>;

const POLISH = {
  en: (text: string) => text,
  hi: applySciHindiWordingV1,
  pa: applySciPunjabiVocabularyV1,
} as const;

/** Apply the editorial text to one served question. */
export function applySciEditorialV1(question: ScienceFinalLocalizedQuestionV1): ScienceFinalLocalizedQuestionV1 {
  const correction = SCI_001_EDITORIAL_CORRECTIONS_V1[question.englishQuestionId]?.[question.locale];
  const polish = POLISH[question.locale];
  const reviewed: ReviewedPunjabiV1 | undefined =
    question.locale === "pa" && !correction ? REVIEWED_PUNJABI[question.englishQuestionId] : undefined;
  const options = Object.freeze(
    (correction?.options ?? question.options).map((option, index) =>
      polish(reviewed?.[String(index) as "0" | "1" | "2" | "3"] ?? option),
    ),
  );
  return Object.freeze({
    ...question,
    stem: polish(correction?.stem ?? reviewed?.s ?? question.stem),
    options,
    canonicalAnswer: options[question.correctIndex]!,
    explanation: polish(correction?.explanation ?? reviewed?.e ?? question.explanation),
    ...(correction
      ? {
          sourceIds: Object.freeze([SCI_001_ADDED_TOPIC_SOURCE_ID_V1]),
          sourceFactIds: Object.freeze([`${question.englishQuestionId}-ADDED-TOPIC`]),
        }
      : {}),
  });
}

/**
 * Physics "two statements" questions still served. The rest paired unrelated or already used
 * facts, so they were retired on 28 Dec 2026. In each section a fact is used at most twice.
 */
export const SCI_001_KEPT_PHYSICS_PAIR_IDS_V1: ReadonlySet<string> = new Set(keptPairsJson);

/** True for a physics two-statement question that was neither rewritten nor kept. */
export function isRetiredSciPhysicsPairV1(englishQuestionId: string): boolean {
  return (
    englishQuestionId.startsWith("SCI-PHYS-V2-") &&
    !(englishQuestionId in SCI_001_EDITORIAL_CORRECTIONS_V1) &&
    !SCI_001_KEPT_PHYSICS_PAIR_IDS_V1.has(englishQuestionId)
  );
}
