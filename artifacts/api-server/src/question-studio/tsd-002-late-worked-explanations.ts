import { TSD_CP010_ADVANCED_RACE_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp010/advanced-race-worked-review-v1";
import { TSD_CP010_FINISH_TIME_EVIDENCE_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp010/finish-time-evidence-review-v1";
import { TSD_CP010_HANDICAP_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp010/handicap-worked-review-v1";
import { TSD_CP010_RACE_EVIDENCE_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp010/race-evidence-worked-review-v1";
import { TSD_CP011_ESCALATOR_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp011/escalator-worked-review-v1";
import { TSD_CP011_WHEEL_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp011/wheel-worked-review-v1";
import { TSD_CP012_JOURNEY_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp012/journey-worked-review-v1";
import { TSD_CP012_MOVING_SURFACE_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp012/moving-surface-worked-review-v1";
import { TSD_CP012_TWO_ENGINE_WORKED_REVIEW_V1 } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp012/two-engine-worked-review-v1";

type Lang = "en" | "hi" | "pa";
interface Row { locale: string; input: unknown; explanation: { steps: readonly string[]; conclusion?: string } }
const key = (locale: string, input: unknown) =>
  locale + "|" + JSON.stringify(input, (_k, v) => (typeof v === "bigint" ? String(v) : v));
const LOCALE = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" } as const;
const LATIN_OK = /\b(?:km\/h|m\/s|km|[smhA-CPQ])\b/gu;

let index: Map<string, Row> | undefined;
function rows(): Map<string, Row> {
  if (!index) {
    index = new Map();
    for (const list of [
      TSD_CP010_ADVANCED_RACE_WORKED_REVIEW_V1, TSD_CP010_FINISH_TIME_EVIDENCE_REVIEW_V1, TSD_CP010_HANDICAP_WORKED_REVIEW_V1, TSD_CP010_RACE_EVIDENCE_WORKED_REVIEW_V1,
      TSD_CP011_ESCALATOR_WORKED_REVIEW_V1, TSD_CP011_WHEEL_WORKED_REVIEW_V1,
      TSD_CP012_JOURNEY_WORKED_REVIEW_V1, TSD_CP012_MOVING_SURFACE_WORKED_REVIEW_V1, TSD_CP012_TWO_ENGINE_WORKED_REVIEW_V1,
    ] as readonly Row[][]) for (const row of list) index.set(key(row.locale, row.input), row);
  }
  return index;
}

/** Worked lines (specific numbers, one step per line) for CP-010..012, or null to keep the existing text. */
export function tsd002LateWorkedExplanation(args: {
  language: Lang; input: unknown; answer: string; flatExplanation: string;
}): string[] | null {
  const row = rows().get(key(LOCALE[args.language], args.input));
  if (!row || !row.explanation.steps.length) return null;
  const clean = (text: string) => text.replace(/\((\d+(?: \d+\/\d+|\.\d+|\/\d+)?)\)/gu, "$1");
  const steps = row.explanation.steps.map(clean);
  if (args.language !== "en" && steps.some((s) => /[A-Za-z]{2,}/u.test(s.replace(LATIN_OK, "")))) return null;
  const guide = args.flatExplanation.split(/\n\n/u).filter((p) => p.trim()).slice(0, -1)
    .filter((p) => args.language === "en" || !/[A-Za-z]{2,}/u.test(p.replace(LATIN_OK, "")));
  const last = args.flatExplanation.split(/\n\n/u).filter((p) => p.trim()).slice(-1);
  return [...guide.slice(0, 1), ...steps, ...last];
}
