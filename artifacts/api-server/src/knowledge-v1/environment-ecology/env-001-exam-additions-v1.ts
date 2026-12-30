import rawAdditions from "./env-001-exam-additions-v1.json";
import { applyEnvHindiWordingV1, applyEnvPunjabiVocabularyV1, finishEnvPunjabiV1 } from "./env-001-punjabi-vocabulary-v1";
import type { EnvLocaleV1, EnvLocalizedQuestionV1 } from "./localization-v1/env-localization-types-v1";

/**
 * ENV-001 exam additions (30 Dec 2026).
 *
 * The frozen bank is strong on definitions but thin on what 2026 papers ask: which State a park,
 * sanctuary or Ramsar Site is in, animals and their status, small calculations, "why" questions
 * and Assertion-Reason. These follow the frozen questions, so no earlier ID or text changes.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type EnvExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: string;
  qlId: string;
  qlName: string;
  difficulty: EnvLocalizedQuestionV1["difficulty"];
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const ENV_001_EXAM_ADDITION_SOURCE_ID_V1 = "ENV-EDITORIAL-EXAM-ADDITION-2026-12" as const;
export const ENV_001_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as EnvExamAdditionV1[]);

/** The same spelling and vocabulary rules that the frozen questions go through. */
const POLISH: Readonly<Record<EnvLocaleV1, (text: string) => string>> = {
  en: (text) => text,
  hi: applyEnvHindiWordingV1,
  pa: (text) => finishEnvPunjabiV1(applyEnvPunjabiVocabularyV1(text)),
};

export function localizeEnvExamAdditionsV1(locale: EnvLocaleV1): EnvLocalizedQuestionV1[] {
  const polish = POLISH[locale];
  return ENV_001_EXAM_ADDITIONS_V1.map((addition) => {
    const surface = addition[locale];
    const options = surface.options.map(polish);
    return {
      questionId: locale === "en" ? addition.questionId : `${addition.questionId}-${locale.toUpperCase()}`,
      chapterId: "ENV-001",
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlName,
      difficulty: addition.difficulty,
      stem: polish(surface.stem),
      options,
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation: polish(surface.explanation),
      sourceIds: [ENV_001_EXAM_ADDITION_SOURCE_ID_V1],
      sourceFactIds: [addition.questionId.toLowerCase()],
      reviewOnly: true,
      runtimeRegistered: false,
      locale,
      localizationV1: {
        version: "ENV-LOCALIZATION-V1",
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
