import type { Avg001AnswerType, Avg001Language, Avg001QuestionPackage, Rational } from "./types";
import { toNumber } from "./math";

/**
 * One place that decides how an Average answer is shown to a learner.
 *
 * Earlier passes attached units by searching for words such as "age" (which also
 * matches "average") or "रन" (which also matches "करने"), and copied English unit
 * words into Hindi and Punjabi options. Units are now chosen from the question's own
 * stem with whole-word matching, are written in the learner's language, and are
 * omitted when the stem names no measurement unit, as in printed SSC papers.
 */
export type Avg001UnitKind = "rupee" | "speed" | "runs" | "kg" | "km" | "years" | "marks" | "none";

const WORD = "(?:^|[^\\p{L}\\p{M}])";
const END = "(?=$|[^\\p{L}\\p{M}])";
const word = (alternatives: string) => new RegExp(`${WORD}(?:${alternatives})${END}`, "iu");

const DETECTORS: Record<Avg001Language, Array<[Exclude<Avg001UnitKind, "none">, RegExp]>> = {
  en: [
    ["rupee", /₹/u],
    ["speed", /km\/h|km per hour/iu],
    ["runs", word("runs?|innings|batter|batsman|batting")],
    ["kg", word("kg|kilograms?")],
    ["years", word("age|ages|aged|years old")],
    ["marks", word("marks?")],
    ["km", word("km|kilometres?|kilometers?")],
    ["years", word("years?")],
  ],
  hi: [
    ["rupee", /₹/u],
    ["speed", /किमी\/घंटा|किलोमीटर प्रति घंटा/u],
    ["runs", word("रन|पारी|पारियों|पारियाँ|बल्लेबाज|बल्लेबाजी")],
    ["kg", word("किग्रा|किलोग्राम")],
    ["years", word("आयु|उम्र")],
    ["marks", word("अंक|अंकों")],
    ["km", /कि\.मी\.|(?:^|[^\p{L}\p{M}])(?:किमी|किलोमीटर)(?=$|[^\p{L}\p{M}])/u],
    ["years", word("वर्ष|वर्षों|साल")],
  ],
  pa: [
    ["rupee", /₹/u],
    ["speed", /ਕਿਮੀ\/ਘੰਟਾ|ਕਿਲੋਮੀਟਰ ਪ੍ਰਤੀ ਘੰਟਾ/u],
    ["runs", word("ਦੌੜਾਂ|ਰਨ|ਪਾਰੀ|ਪਾਰੀਆਂ|ਬੱਲੇਬਾਜ਼|ਬੱਲੇਬਾਜ਼ੀ")],
    ["kg", word("ਕਿਲੋਗ੍ਰਾਮ|ਕਿਗ੍ਰਾ")],
    ["years", word("ਉਮਰ")],
    // "ਪੂਰਨ ਅੰਕ" (integer) is rewritten before detection, so this means marks.
    ["marks", word("ਅੰਕ|ਅੰਕਾਂ")],
    ["km", /ਕਿ\.ਮੀ\.|(?:^|[^\p{L}\p{M}])(?:ਕਿਮੀ|ਕਿਲੋਮੀਟਰ)(?=$|[^\p{L}\p{M}])/u],
    ["years", word("ਸਾਲ|ਸਾਲਾਂ")],
  ],
};

export function detectAvg001UnitKind(stem: string, language: Avg001Language, answerType: Avg001AnswerType): Avg001UnitKind {
  if (answerType === "COUNT" || answerType === "RATIO") return "none";
  // "ਪੂਰਨ ਅੰਕ" / "पूर्णांक" questions are about plain integers.
  const text = language === "pa" ? stem.replace(/ਪੂਰਨ ਅੰਕ/gu, "ਪੂਰਨ-ਸੰਖਿਆ") : stem;
  for (const [kind, pattern] of DETECTORS[language]) if (pattern.test(text)) return kind;
  return "none";
}

const UNIT_WORDS: Record<Exclude<Avg001UnitKind, "none" | "rupee">, Record<Avg001Language, [string, string]>> = {
  speed: { en: ["km/h", "km/h"], hi: ["किमी/घंटा", "किमी/घंटा"], pa: ["ਕਿਮੀ/ਘੰਟਾ", "ਕਿਮੀ/ਘੰਟਾ"] },
  runs: { en: ["run", "runs"], hi: ["रन", "रन"], pa: ["ਦੌੜ", "ਦੌੜਾਂ"] },
  kg: { en: ["kg", "kg"], hi: ["किग्रा", "किग्रा"], pa: ["ਕਿਲੋਗ੍ਰਾਮ", "ਕਿਲੋਗ੍ਰਾਮ"] },
  km: { en: ["km", "km"], hi: ["किमी", "किमी"], pa: ["ਕਿਮੀ", "ਕਿਮੀ"] },
  years: { en: ["year", "years"], hi: ["वर्ष", "वर्ष"], pa: ["ਸਾਲ", "ਸਾਲ"] },
  marks: { en: ["mark", "marks"], hi: ["अंक", "अंक"], pa: ["ਅੰਕ", "ਅੰਕ"] },
};

/** Indian digit grouping (1,23,456) for the integer part; decimals are kept exactly. */
export function groupIndian(text: string): string {
  const negative = text.startsWith("-");
  const body = negative ? text.slice(1) : text;
  const [integer, decimal] = body.split(".");
  let grouped = integer!;
  if (integer!.length > 3) {
    const last = integer!.slice(-3);
    const rest = integer!.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    grouped = `${rest},${last}`;
  }
  return `${negative ? "-" : ""}${grouped}${decimal ? `.${decimal}` : ""}`;
}

/** A terminating decimal without trailing zeros: 58.0 → 58, 12.50 → 12.5. */
export function plainNumber(value: number): string {
  const rounded = Math.round(value * 1e6) / 1e6;
  return String(rounded);
}

export function formatAvg001Value(value: number | Rational, kind: Avg001UnitKind, language: Avg001Language): string {
  const numeric = typeof value === "number" ? value : toNumber(value);
  const text = groupIndian(plainNumber(numeric));
  if (kind === "rupee") return numeric < 0 ? `-₹${text.slice(1)}` : `₹${text}`;
  if (kind === "none") return text;
  const [singular, plural] = UNIT_WORDS[kind][language];
  return `${text} ${Math.abs(numeric) === 1 ? singular : plural}`;
}

/** Parse an option such as "₹1,35,000", "12.6 years", "-5 units", "3:2" or "48". */
export function parseAvg001Option(option: string): { value: number } | { ratio: [number, number] } | undefined {
  const text = option.trim();
  const ratio = /^(\d+)\s*:\s*(\d+)$/.exec(text);
  if (ratio) return { ratio: [Number(ratio[1]), Number(ratio[2])] };
  const match = /^(-)?\s*₹?\s*(-)?(\d[\d,]*(?:\.\d+)?)(?:\s+\D.*)?$/u.exec(text);
  if (!match) return undefined;
  const value = Number(match[3]!.replaceAll(",", ""));
  return { value: match[1] || match[2] ? -value : value };
}

export function avg001AnswerNumber(pkg: Avg001QuestionPackage): number {
  return toNumber(pkg.solver.exactAnswer);
}
