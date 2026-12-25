import corrections from "./geo-editorial-corrections-v1.json";
import { applyGeoNativeWordingV1 } from "./geo-native-wording-v1";

type Language = "en" | "hi" | "pa";
type Fields = Readonly<{ stem?: string; options?: readonly string[]; explanation?: string }>;
type Served = Readonly<{ stem: string; options: readonly string[]; canonicalAnswer: string; explanation: string }>;

/** `source` holds the frozen English options that corrected options were written against, in order. */
const CORRECTIONS = corrections as unknown as Readonly<
  Record<string, Partial<Record<Language, Fields>> & { source?: readonly string[] }>
>;

/** Chapters whose Hindi and Punjabi wording has been reviewed. Others are served unchanged. */
const REVIEWED_PACKAGES = ["GEO-RIV-001-", "GEO-LAK-001-", "GEO-MTP-001-", "GEO-WAT-001-", "GEO-PHY-001-", "GEO-LOC-001-", "GEO-CLI-001-", "GEO-SOI-001-", "GEO-VEG-001-", "GEO-AGR-001-", "GEO-MIN-001-", "GEO-IND-001-", "GEO-TRN-001-", "GEO-POP-001-", "GEO-HAZ-001-", "GEO-LND-001-", "GEO-PLN-001-"] as const;

/** Applies editorial corrections on top of the frozen text. Corrected options follow the order the caller passed. */
export function applyGeoEditorialOverlayV1<T extends Served>(
  served: T,
  question: Readonly<{ questionId: string; correctIndex: number; options: readonly string[] }>,
  language: Language,
): Served {
  const entry = CORRECTIONS[question.questionId];
  const fix = entry?.[language];
  const reviewed = language !== "en" && REVIEWED_PACKAGES.some((prefix) => question.questionId.startsWith(prefix));
  if (!fix && !reviewed) return served;
  const word = (corrected: string | undefined, frozen: string) =>
    corrected ?? (reviewed ? applyGeoNativeWordingV1(frozen, language as "hi" | "pa") : frozen);
  const correctedOption = (index: number) => {
    if (!fix?.options) return undefined;
    const position = entry?.source?.indexOf(question.options[index]!) ?? -1;
    if (position < 0) throw new Error(`${question.questionId}: options changed since the editorial correction; review required`);
    return fix.options[position];
  };
  const options = Object.freeze(served.options.map((option, index) => word(correctedOption(index), option)));
  return Object.freeze({
    stem: word(fix?.stem, served.stem),
    options,
    canonicalAnswer: options[question.correctIndex]!,
    explanation: word(fix?.explanation, served.explanation),
  });
}

export function geoEditorialCorrectionIdsV1(): readonly string[] {
  return Object.keys(CORRECTIONS);
}
