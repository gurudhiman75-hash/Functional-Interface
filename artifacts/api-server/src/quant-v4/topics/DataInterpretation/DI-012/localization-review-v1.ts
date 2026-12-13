import { generateDi012Set } from "./advanced-missing-set";
import type { Di012Language, Di012Set } from "./types";

export type Di012Locale = "hi-IN" | "pa-IN";
export const DI012_LOCALIZATION_REVIEW_ID = "DI-012-HI-PA-NATIVE-V2" as const;

const LANGUAGE: Record<Di012Locale, Di012Language> = { "hi-IN": "hi", "pa-IN": "pa" };

/**
 * Hindi and Punjabi sets are written natively, not translated: the same seed is generated
 * again in the target language, so the table, the unknowns, the questions and the option
 * order match the English set exactly while every sentence is authored in that language.
 */
export function localizeDi012Set(set: Di012Set, locale: Di012Locale): Di012Set {
  const native = generateDi012Set({ seed: set.seed, examProfile: set.examProfile, language: LANGUAGE[locale] });
  const parity =
    native.stimulus.modelKind === set.stimulus.modelKind &&
    JSON.stringify(native.fullTable) === JSON.stringify(set.fullTable) &&
    native.questions.every((q, i) => {
      const o = set.questions[i]!;
      return q.kind === o.kind && q.answer === o.answer && q.correctIndex === o.correctIndex &&
        JSON.stringify(q.options) === JSON.stringify(o.options) && JSON.stringify(q.evidence) === JSON.stringify(o.evidence);
    });
  if (!parity) throw new Error(`DI-012 ${locale} parity failed for seed ${set.seed}`);
  return native;
}
