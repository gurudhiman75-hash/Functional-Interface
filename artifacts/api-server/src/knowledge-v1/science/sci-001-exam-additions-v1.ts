import rawAdditions from "./sci-001-exam-additions-v1.json";
import { applySciHindiWordingV1, applySciPunjabiVocabularyV1 } from "./sci-001-punjabi-vocabulary-v1";
import type { ScienceFinalLocalizedQuestionV1, ScienceLocaleV1 } from "./science-final-multilingual-corpus-v1";

/**
 * SCI-001 exam additions (30 Dec 2026).
 *
 * The bank held the facts that 2026 papers ask, but few calculations and "why does this happen"
 * questions, the two styles that fill the RRB Group D science section. These follow the served
 * frozen questions, so no earlier ID or text changes. Every calculation's answer comes from a
 * worked value; the rest are standard textbook facts written by the editor.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type SciExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: string;
  qlId: string;
  qlName: string;
  difficulty: ScienceFinalLocalizedQuestionV1["difficulty"];
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const SCI_001_EXAM_ADDITION_SOURCE_ID_V1 = "SCI-EDITORIAL-EXAM-ADDITION-2026-12" as const;
export const SCI_001_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as SciExamAdditionV1[]);

/** The same spelling and vocabulary rules that the frozen questions go through. */
const POLISH: Readonly<Record<ScienceLocaleV1, (text: string) => string>> = {
  en: (text) => text,
  hi: applySciHindiWordingV1,
  pa: applySciPunjabiVocabularyV1,
};

export function localizeSciExamAdditionsV1(locale: ScienceLocaleV1): ScienceFinalLocalizedQuestionV1[] {
  const polish = POLISH[locale];
  return SCI_001_EXAM_ADDITIONS_V1.map((addition) => {
    const surface = addition[locale];
    const options = surface.options.map(polish);
    return {
      questionId: locale === "en" ? addition.questionId : `${addition.questionId}-${locale.toUpperCase()}`,
      englishQuestionId: addition.questionId,
      chapterId: "SCI-001",
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlName,
      difficulty: addition.difficulty,
      stem: polish(surface.stem),
      options,
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation: polish(surface.explanation),
      sourceIds: [SCI_001_EXAM_ADDITION_SOURCE_ID_V1],
      sourceFactIds: [addition.questionId.toLowerCase()],
      reviewOnly: true,
      runtimeRegistered: false,
      locale,
    };
  });
}
