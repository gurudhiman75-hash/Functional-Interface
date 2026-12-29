import correctionsJson from "./env-001-editorial-corrections-v1.json";
import {
  applyEnvHindiWordingV1,
  applyEnvPunjabiAtmosphereV1,
  applyEnvPunjabiVocabularyV1,
  finishEnvPunjabiV1,
} from "./env-001-punjabi-vocabulary-v1";
import type { EnvLocaleV1, EnvLocalizedQuestionV1 } from "./localization-v1/env-localization-types-v1";

/**
 * ENV-001 editorial corrections (28 Dec 2026).
 *
 * Holds the text that replaced repeated or weak Environment questions, keyed by the English
 * question ID. Options are stored in the order they are served, so the answer position, ID,
 * checkpoint and difficulty never change. Every other question only gets the shared Hindi
 * spelling and Punjabi vocabulary rules. No Environment question was in the question bank.
 */
export type EnvEditorialCorrectionV1 = Readonly<{
  stem: string;
  options: readonly string[];
  explanation: string;
}>;

export const ENV_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<EnvLocaleV1, EnvEditorialCorrectionV1>>>
>;

export const ENV_001_ADDED_TOPIC_SOURCE_ID_V1 = "ENV-EDITORIAL-ADDED-TOPIC-2026-12" as const;

const ATMOSPHERE_CPS: ReadonlySet<string> = new Set(["ENV-CP-004", "ENV-CP-012", "ENV-CP-013", "ENV-CP-014"]);

function polish(locale: EnvLocaleV1, cpId: string, text: string): string {
  if (locale === "hi") return applyEnvHindiWordingV1(text);
  if (locale !== "pa") return text;
  const wording = applyEnvPunjabiVocabularyV1(text);
  return finishEnvPunjabiV1(ATMOSPHERE_CPS.has(cpId) ? applyEnvPunjabiAtmosphereV1(wording) : wording);
}

/** Apply the editorial text to one served question. */
export function applyEnvEditorialV1(question: EnvLocalizedQuestionV1): EnvLocalizedQuestionV1 {
  const englishId = question.localizationV1.englishQuestionId;
  const correction = ENV_001_EDITORIAL_CORRECTIONS_V1[englishId]?.[question.locale];
  const fix = (text: string) => polish(question.locale, question.cpId, text);
  const options = (correction?.options ?? question.options).map(fix);
  return {
    ...question,
    stem: fix(correction?.stem ?? question.stem),
    options,
    canonicalAnswer: options[question.correctIndex]!,
    explanation: fix(correction?.explanation ?? question.explanation),
    ...(correction
      ? { sourceIds: [ENV_001_ADDED_TOPIC_SOURCE_ID_V1], sourceFactIds: [`${englishId}-ADDED-TOPIC`] }
      : {}),
  };
}
