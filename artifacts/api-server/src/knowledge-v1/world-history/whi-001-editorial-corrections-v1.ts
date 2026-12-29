import correctionsJson from "./whi-001-editorial-corrections-v1.json";
import { applyWhiHindiWordingV1, applyWhiPunjabiWordingV1, cleanWhiTextV1 } from "./whi-001-localized-wording-v1";

/**
 * WHI-001 editorial corrections (28 Dec 2026).
 *
 * Holds the text that replaced weak, repeated or wrongly keyed World History questions, keyed by
 * the English question ID. Options are stored in the order they are served, so the ID, answer
 * position, checkpoint and difficulty never change. Every other question only gets the shared
 * Hindi and Punjabi wording rules. No World History question was in the question bank.
 */
export type WhiLocaleV1 = "en" | "hi" | "pa";
export type WhiEditorialCorrectionV1 = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export const WHI_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<WhiLocaleV1, WhiEditorialCorrectionV1>>>
>;
export const WHI_001_EDITORIAL_SOURCE_ID_V1 = "WHI-EDITORIAL-2026-12" as const;

type WhiRow = {
  questionId: string;
  englishQuestionId?: string;
  stem: string;
  options: Array<{ key: string; text: string }>;
  explanation: string;
  sourceIds: string[];
};

/** Apply the editorial text to one source row before an adapter normalizes it. */
export function applyWhiEditorialV1<T extends WhiRow>(row: T, language: WhiLocaleV1): T {
  const correction = WHI_001_EDITORIAL_CORRECTIONS_V1[row.englishQuestionId ?? row.questionId]?.[language];
  const fix = (text: string) => {
    const clean = cleanWhiTextV1(text);
    return language === "hi" ? applyWhiHindiWordingV1(clean) : language === "pa" ? applyWhiPunjabiWordingV1(clean) : clean;
  };
  return {
    ...row,
    stem: fix(correction?.stem ?? row.stem),
    options: row.options.map((option, index) => ({ ...option, text: fix(correction?.options[index] ?? option.text) })),
    explanation: fix(correction?.explanation ?? row.explanation),
    ...(correction ? { sourceIds: [WHI_001_EDITORIAL_SOURCE_ID_V1] } : {}),
  };
}
