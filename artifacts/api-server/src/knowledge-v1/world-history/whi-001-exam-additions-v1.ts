import rawAdditions from "./whi-001-exam-additions-v1.json";
import type { WhiLocaleV1 } from "./whi-001-editorial-corrections-v1";
import { applyWhiHindiWordingV1, applyWhiPunjabiWordingV1, cleanWhiTextV1 } from "./whi-001-localized-wording-v1";

/**
 * World History exam additions (30 Dec 2026).
 *
 * The frozen 960 questions already hold the facts that past papers ask. These add the styles the
 * bank was thin on: causes and results, matching pairs and Assertion-Reason. Each CP's additions
 * follow its 60 frozen questions, so no earlier ID, text or position changes.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type WhiExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: string;
  questionFamily: string;
  difficulty: "Easy" | "Medium" | "Hard";
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const WHI_001_EXAM_ADDITION_SOURCE_ID_V1 = "WHI-EDITORIAL-EXAM-ADDITION-2026-12" as const;
export const WHI_001_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as WhiExamAdditionV1[]);

/** The same spelling and wording rules that the frozen questions go through. */
const POLISH: Readonly<Record<WhiLocaleV1, (text: string) => string>> = {
  en: cleanWhiTextV1,
  hi: (text) => applyWhiHindiWordingV1(cleanWhiTextV1(text)),
  pa: (text) => applyWhiPunjabiWordingV1(cleanWhiTextV1(text)),
};

/** The additions of one CP ("001" to "016"), in the row shape that every World History adapter serves. */
export function whiExamAdditionsV1(cp: string, language: WhiLocaleV1) {
  const polish = POLISH[language];
  return WHI_001_EXAM_ADDITIONS_V1.filter((addition) => addition.cpId === `WHI-001-CP${cp}`).map((addition) => {
    const surface = addition[language];
    const options = surface.options.map(polish);
    const factId = addition.questionId.replace("-Q", "-F");
    return Object.freeze({
      questionId: language === "en" ? addition.questionId : `${addition.questionId}-${language.toUpperCase()}`,
      englishQuestionId: addition.questionId,
      cpId: addition.cpId,
      language,
      difficulty: addition.difficulty,
      questionFamily: addition.questionFamily,
      stem: polish(surface.stem),
      options,
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation: polish(surface.explanation),
      sourceIds: [WHI_001_EXAM_ADDITION_SOURCE_ID_V1] as string[],
      factId,
      originCheckpointId: addition.cpId,
      originQuestionId: addition.questionId,
      originFactId: factId,
      originSourceIds: [WHI_001_EXAM_ADDITION_SOURCE_ID_V1] as string[],
    });
  });
}
