import rawAdditions from "./his-001-exam-additions-v1.json";
import {
  HIS_ENGLISH_FREEZE_V5,
  HIS_LOCALIZATION_V1,
  type HisLocaleV1,
  type HisLocalizedQuestionV1,
} from "./localization-v1/his-localization-types-v1";
import { applyHisHindiWordingV1 } from "./localization-v1/his-hindi-wording-v1";
import { applyHisPunjabiVocabularyV1 } from "./localization-v1/his-punjabi-vocabulary-v1";

/**
 * HIS-001 exam additions (29 Dec 2026).
 *
 * Questions added after comparing the chapter with 2026 SSC, railway and Punjab papers.
 * They follow the 1,434 frozen questions, so no earlier ID or text changes. The facts are
 * standard textbook facts written by the editor, not taken from a cited lesson.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type HisExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: string;
  qlId: string;
  difficulty: "Easy" | "Medium" | "Hard";
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const HIS_001_EXAM_ADDITION_SOURCE_ID_V1 = "HIS-EDITORIAL-EXAM-ADDITION-2026-12" as const;

export const HIS_001_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as HisExamAdditionV1[]);

/** The same spelling and vocabulary rules that the frozen questions go through. */
const POLISH: Readonly<Record<HisLocaleV1, (text: string) => string>> = {
  en: (text) => text,
  hi: applyHisHindiWordingV1,
  pa: applyHisPunjabiVocabularyV1,
};

export function localizeHisExamAdditionsV1(locale: HisLocaleV1): HisLocalizedQuestionV1[] {
  const polish = POLISH[locale];
  return HIS_001_EXAM_ADDITIONS_V1.map((addition) => {
    const surface = addition[locale];
    const options = surface.options.map(polish);
    return {
      questionId: locale === "en" ? addition.questionId : `${addition.questionId}-${locale.toUpperCase()}`,
      chapterId: "HIS-001",
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlId,
      difficulty: addition.difficulty,
      stem: polish(surface.stem),
      options,
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation: polish(surface.explanation),
      sourceIds: [HIS_001_EXAM_ADDITION_SOURCE_ID_V1],
      sourceFactIds: [addition.questionId.toLowerCase()],
      reviewOnly: true,
      runtimeRegistered: false,
      locale,
      localizationV1: {
        version: HIS_LOCALIZATION_V1,
        englishQuestionId: addition.questionId,
        englishFreeze: HIS_ENGLISH_FREEZE_V5,
        semanticInvariant: true,
        cpInvariant: true,
        qlInvariant: true,
        difficultyInvariant: true,
        sourceInvariant: true,
        optionOrderInvariant: true,
        correctIndexInvariant: true,
        reviewOnly: true,
      },
    };
  });
}
