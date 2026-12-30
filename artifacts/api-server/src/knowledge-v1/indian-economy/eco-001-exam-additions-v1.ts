import rawAdditions from "./eco-001-exam-additions-v1.json";
import { applyEcoHindiWordingV1 } from "./localization-v1/eco-hindi-wording-v1";
import {
  ECO_LOCALIZATION_V1,
  type EcoLocaleV1,
  type EcoLocalizedQuestionV1,
} from "./localization-v1/eco-localization-types-v1";
import { applyEcoPunjabiVocabularyV1 } from "./localization-v1/eco-punjabi-vocabulary-v1";

/**
 * ECO-001 exam additions (30 Dec 2026).
 *
 * Gaps found by comparing the chapter with 2026 SSC CGL, RRB NTPC and RRB Officer papers. They
 * follow the 1,132 frozen questions, so no earlier ID or text changes. Plan growth targets were
 * checked against Parliament and MoSPI records and the PM-VBRY amount against PIB; the rest are
 * standard textbook facts written by the editor.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type EcoExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: EcoLocalizedQuestionV1["cpId"];
  qlId: string;
  difficulty: "Easy" | "Medium" | "Hard";
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const ECO_001_EXAM_ADDITION_SOURCE_ID_V1 = "ECO-EDITORIAL-EXAM-ADDITION-2026-12" as const;
export const ECO_001_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as EcoExamAdditionV1[]);

/** The same spelling and vocabulary rules that the frozen questions go through. */
const POLISH: Readonly<Record<EcoLocaleV1, (text: string) => string>> = {
  en: (text) => text,
  hi: applyEcoHindiWordingV1,
  pa: applyEcoPunjabiVocabularyV1,
};

export function localizeEcoExamAdditionsV1(locale: EcoLocaleV1): EcoLocalizedQuestionV1[] {
  const polish = POLISH[locale];
  return ECO_001_EXAM_ADDITIONS_V1.map((addition) => {
    const surface = addition[locale];
    const options = surface.options.map(polish);
    return {
      questionId: locale === "en" ? addition.questionId : `${addition.questionId}-${locale.toUpperCase()}`,
      chapterId: "ECO-001",
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlId,
      difficulty: addition.difficulty,
      stem: polish(surface.stem),
      options,
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation: polish(surface.explanation),
      sourceIds: [ECO_001_EXAM_ADDITION_SOURCE_ID_V1],
      sourceFactIds: [addition.questionId.toLowerCase()],
      reviewOnly: true,
      runtimeRegistered: false,
      locale,
      localizationV1: {
        version: ECO_LOCALIZATION_V1,
        englishQuestionId: addition.questionId,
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
