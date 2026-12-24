import { resolveHisAddedTopicSourcesV1 } from "../his-001-added-topics-v1";
import { HIS_001_EDITORIAL_CORRECTIONS_V1 } from "../his-001-editorial-corrections-v1";
import { applyHisHindiWordingV1 } from "./his-hindi-wording-v1";
import type { HisLocalizedQuestionV1 } from "./his-localization-types-v1";
import { applyHisPunjabiVocabularyV1 } from "./his-punjabi-vocabulary-v1";

const POLISH: Readonly<Record<HisLocalizedQuestionV1["locale"], (text: string) => string>> = {
  en: (text) => text,
  hi: applyHisHindiWordingV1,
  pa: applyHisPunjabiVocabularyV1,
};

/** Frozen question -> editorial correction -> wording pass -> source of the served fact. */
export function applyHis001EditorialOverlayV1(question: HisLocalizedQuestionV1): HisLocalizedQuestionV1 {
  const id = question.localizationV1.englishQuestionId;
  const correction = HIS_001_EDITORIAL_CORRECTIONS_V1[id]?.[question.locale] ?? {};
  const polish = POLISH[question.locale];
  const options = (correction.options ?? question.options).map(polish);

  return {
    ...question,
    stem: polish(correction.stem ?? question.stem),
    options,
    canonicalAnswer: options[question.correctIndex]!,
    explanation: polish(correction.explanation ?? question.explanation),
    ...resolveHisAddedTopicSourcesV1(id, question.sourceIds, question.sourceFactIds),
  };
}
