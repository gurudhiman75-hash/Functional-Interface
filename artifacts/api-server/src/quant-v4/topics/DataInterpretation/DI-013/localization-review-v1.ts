import { generateDi013RadarSet } from "./radar-set";
import type { Di013Language, Di013Set } from "./types";

export type Di013Locale = "hi-IN" | "pa-IN";
export const DI013_LOCALIZATION_REVIEW_ID = "DI-013-HI-PA-NATIVE-V2" as const;

const LANGUAGE: Record<Di013Locale, Di013Language> = { "hi-IN": "hi", "pa-IN": "pa" };

/**
 * Hindi and Punjabi sets are written natively, not translated: the same seed is generated
 * again in the target language, so the chart, the questions and the option order match the
 * English set exactly while every sentence is authored in that language.
 */
export function localizeDi013Set(set: Di013Set, locale: Di013Locale): Di013Set {
  const native = generateDi013RadarSet({ seed: set.seed, examProfile: set.examProfile, language: LANGUAGE[locale] });
  const values = (s: Di013Set) => JSON.stringify(s.stimulus.points.map((p) => [p.seriesA, p.seriesB]));
  const parity =
    native.stimulus.contextId === set.stimulus.contextId && values(native) === values(set) &&
    native.questions.every((q, i) => {
      const o = set.questions[i]!;
      return q.kind === o.kind && q.difficulty === o.difficulty && q.correctIndex === o.correctIndex &&
        JSON.stringify(q.evidence) === JSON.stringify(o.evidence) &&
        (/^\d/u.test(o.answer) ? q.answer === o.answer && JSON.stringify(q.options) === JSON.stringify(o.options) : true);
    });
  if (!parity) throw new Error(`DI-013 ${locale} parity failed for seed ${set.seed}`);
  return native;
}
