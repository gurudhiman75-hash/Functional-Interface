import { generateDi014RadarPieSet } from "./radar-pie-set";
import type { Di014Language, Di014Set } from "./types";

export type Di014Locale = "hi-IN" | "pa-IN";
export const DI014_LOCALIZATION_REVIEW_ID = "DI-014-HI-PA-NATIVE-V2" as const;

const LANGUAGE: Record<Di014Locale, Di014Language> = { "hi-IN": "hi", "pa-IN": "pa" };

/**
 * Hindi and Punjabi sets are written natively, not translated: the same seed is generated
 * again in the target language, so both charts, the questions and the option order match the
 * English set exactly while every sentence is authored in that language.
 */
export function localizeDi014Set(set: Di014Set, locale: Di014Locale): Di014Set {
  const native = generateDi014RadarPieSet({ seed: set.seed, language: LANGUAGE[locale] });
  const figures = (s: Di014Set) => JSON.stringify([s.radar.points.map((p) => p.applications), s.pie.totalValue, s.pie.slices.map((x) => x.percent), s.approvedCounts]);
  const numeric = (a: string) => /^\d+(%|:\d+)?$/u.test(a);
  const parity =
    native.radar.contextId === set.radar.contextId && figures(native) === figures(set) &&
    native.questions.every((q, i) => {
      const o = set.questions[i]!;
      return q.kind === o.kind && q.difficulty === o.difficulty && q.correctIndex === o.correctIndex &&
        JSON.stringify(q.evidence) === JSON.stringify(o.evidence) &&
        (numeric(o.answer) ? q.answer === o.answer && JSON.stringify(q.options) === JSON.stringify(o.options) : true);
    });
  if (!parity) throw new Error(`DI-014 ${locale} parity failed for seed ${set.seed}`);
  return native;
}
