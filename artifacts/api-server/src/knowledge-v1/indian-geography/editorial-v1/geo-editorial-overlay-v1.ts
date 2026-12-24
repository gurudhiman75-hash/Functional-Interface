import corrections from "./geo-editorial-corrections-v1.json";
import { applyGeoNativeWordingV1 } from "./geo-native-wording-v1";

type Language = "en" | "hi" | "pa";
type Fields = Readonly<{ stem?: string; options?: readonly string[]; explanation?: string }>;
type Served = Readonly<{ stem: string; options: readonly string[]; canonicalAnswer: string; explanation: string }>;

const CORRECTIONS = corrections as Readonly<Record<string, Partial<Record<Language, Fields>>>>;

/** Chapters whose Hindi and Punjabi wording has been reviewed. Others are served unchanged. */
const REVIEWED_PACKAGES = ["GEO-RIV-001-", "GEO-LAK-001-", "GEO-MTP-001-", "GEO-WAT-001-"] as const;

/** Applies editorial corrections on top of the frozen text. Option positions and the correct index never change. */
export function applyGeoEditorialOverlayV1<T extends Served>(
  served: T,
  question: Readonly<{ questionId: string; correctIndex: number }>,
  language: Language,
): Served {
  const fix = CORRECTIONS[question.questionId]?.[language];
  const reviewed = language !== "en" && REVIEWED_PACKAGES.some((prefix) => question.questionId.startsWith(prefix));
  if (!fix && !reviewed) return served;
  const word = (corrected: string | undefined, frozen: string) =>
    corrected ?? (reviewed ? applyGeoNativeWordingV1(frozen, language as "hi" | "pa") : frozen);
  const options = Object.freeze(served.options.map((option, index) => word(fix?.options?.[index], option)));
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
