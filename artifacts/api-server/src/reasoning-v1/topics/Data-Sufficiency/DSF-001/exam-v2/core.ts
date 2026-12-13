/**
 * DSF-001 exam-v2 core.
 *
 * A lane builds a DsCase: the asked question, two or three statements and, for every
 * non-empty subset of statements, whether that subset fixes the answer plus a short
 * human reason. This module turns a case into an exam item: the SSC four-option form,
 * the banking five-option form, or the banking three-statement form, with a plain
 * explanation in English, Hindi and Punjabi.
 */

export type Lang = "en" | "hi" | "pa";
export const DSX_LANGS = ["en", "hi", "pa"] as const;
export type Tri = Readonly<{ en: string; hi: string; pa: string }>;
export type Difficulty = "Easy" | "Medium" | "Hard";
export type DsxProfile = "SSC" | "BANKING";
export type DsxQlId = "DSF-QL-001" | "DSF-QL-002";
export type TwoClass =
  | "STATEMENT_I_ONLY"
  | "STATEMENT_II_ONLY"
  | "EACH_STATEMENT_ALONE"
  | "INSUFFICIENT_EVEN_TOGETHER"
  | "BOTH_TOGETHER_ONLY";

export const TWO_CLASSES: readonly TwoClass[] = [
  "STATEMENT_I_ONLY",
  "STATEMENT_II_ONLY",
  "EACH_STATEMENT_ALONE",
  "INSUFFICIENT_EVEN_TOGETHER",
  "BOTH_TOGETHER_ONLY",
];
export const SSC_CLASSES: readonly TwoClass[] = [
  "STATEMENT_I_ONLY",
  "STATEMENT_II_ONLY",
  "BOTH_TOGETHER_ONLY",
  "INSUFFICIENT_EVEN_TOGETHER",
];

/** Joins clauses: "a, and b" / "a, b, and c" in English; "a और b और c" in Hindi; Punjabi likewise. */
export function clauseList(parts: readonly string[], lang: Lang): string {
  if (parts.length <= 1) return parts[0] ?? "";
  if (lang === "en") return parts.length === 2 ? `${parts[0]}, and ${parts[1]}` : `${parts.slice(0, -1).join(", ")}, and ${parts.at(-1)}`;
  return parts.join(lang === "hi" ? " और " : " ਅਤੇ ");
}

/** "a or b" / "a, b or c" (and the Hindi and Punjabi forms). */
export function orList(parts: readonly string[], lang: Lang): string {
  if (parts.length <= 1) return parts[0] ?? "";
  const or = lang === "en" ? " or " : lang === "hi" ? " या " : " ਜਾਂ ";
  return `${parts.slice(0, -1).join(", ")}${or}${parts.at(-1)}`;
}

/** "a and b" / "a, b and c". */
export function andList(parts: readonly string[], lang: Lang): string {
  if (parts.length <= 1) return parts[0] ?? "";
  const and = lang === "en" ? " and " : lang === "hi" ? " और " : " ਅਤੇ ";
  return `${parts.slice(0, -1).join(", ")}${and}${parts.at(-1)}`;
}

export function tri(en: string, hi: string, pa: string): Tri {
  return Object.freeze({ en, hi, pa });
}

export function mapTri(value: Tri, fn: (text: string, lang: Lang) => string): Tri {
  return tri(fn(value.en, "en"), fn(value.hi, "hi"), fn(value.pa, "pa"));
}

export function joinTri(parts: readonly Tri[], sep = " "): Tri {
  return tri(
    parts.map((p) => p.en).filter(Boolean).join(sep),
    parts.map((p) => p.hi).filter(Boolean).join(sep),
    parts.map((p) => p.pa).filter(Boolean).join(sep),
  );
}

// ---------------------------------------------------------------- random

export interface Rng {
  next(): number;
  int(min: number, max: number): number;
  pick<T>(items: readonly T[]): T;
  shuffle<T>(items: readonly T[]): T[];
  chance(p: number): boolean;
}

export function hashText(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

export function makeRng(seed: string | number): Rng {
  let state = (typeof seed === "number" ? seed >>> 0 : hashText(seed)) || 0x9e3779b9;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  return {
    next,
    int,
    pick: (items) => items[Math.floor(next() * items.length)]!,
    shuffle: (items) => {
      const copy = [...items];
      for (let index = copy.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(next() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap]!, copy[index]!];
      }
      return copy;
    },
    chance: (p) => next() < p,
  };
}

// ---------------------------------------------------------------- cases

/** What one subset of statements gives. `reason` says what the subset tells us and why the answer is or is not fixed. */
export interface SubsetFinding {
  readonly sufficient: boolean;
  readonly reason: Tri;
}

export interface DsCase {
  readonly laneId: string;
  readonly familyId: string;
  readonly difficulty: Difficulty;
  /** Optional facts shared by the question (who is in the group, the units, ...). */
  readonly intro?: Tri;
  readonly question: Tri;
  readonly statements: readonly Tri[];
  /** Optional first line of the explanation, such as "Let the length of the train be L m." */
  readonly explanationLead?: Tri;
  /** Keyed by bitmask: 1 = I, 2 = II, 4 = III. Every non-empty subset must be present. */
  readonly findings: Readonly<Record<number, SubsetFinding>>;
  /** Structured data for the independent re-solve test. */
  readonly model: unknown;
  readonly signature: string;
}

export interface LaneRequest {
  readonly statementCount: 2 | 3;
  readonly targetClass?: TwoClass;
  /** Three statements: the wanted minimal-sufficient family, as familyKey() writes it ("I+II", "NONE", ...). */
  readonly targetFamily?: string;
  readonly difficulty?: Difficulty;
}

export interface DsxLane {
  readonly laneId: string;
  readonly label: string;
  readonly domainFamily: "REASONING" | "QUANT";
  readonly sourceChapter: string;
  /** Families this lane can build, for the package card and coverage tests. */
  readonly families: readonly string[];
  readonly supportsThree: boolean;
  generate(rng: Rng, request: LaneRequest): DsCase | undefined;
}

export function maskList(count: 2 | 3): number[] {
  return count === 2 ? [1, 2, 3] : [1, 2, 3, 4, 5, 6, 7];
}

export function twoClassOf(findings: Readonly<Record<number, SubsetFinding>>): TwoClass {
  const one = findings[1]!.sufficient;
  const two = findings[2]!.sufficient;
  const both = findings[3]!.sufficient;
  if (one && two) return "EACH_STATEMENT_ALONE";
  if (one) return "STATEMENT_I_ONLY";
  if (two) return "STATEMENT_II_ONLY";
  if (both) return "BOTH_TOGETHER_ONLY";
  return "INSUFFICIENT_EVEN_TOGETHER";
}

/** Minimal sufficient subsets (as masks), sorted. */
export function minimalFamily(findings: Readonly<Record<number, SubsetFinding>>, count: 2 | 3): number[] {
  const sufficient = maskList(count).filter((mask) => findings[mask]?.sufficient);
  return sufficient
    .filter((mask) => !sufficient.some((other) => other !== mask && (other & mask) === other))
    .sort((a, b) => popcount(a) - popcount(b) || a - b);
}

export function popcount(mask: number): number {
  let count = 0;
  for (let m = mask; m; m &= m - 1) count += 1;
  return count;
}

/** Throws if the findings are not monotone (a superset of a sufficient set must be sufficient). */
export function assertMonotone(findings: Readonly<Record<number, SubsetFinding>>, count: 2 | 3): void {
  for (const mask of maskList(count)) {
    const finding = findings[mask];
    if (!finding) throw new Error(`Missing finding for subset ${mask}.`);
    if (!finding.sufficient) continue;
    for (const other of maskList(count)) {
      if ((other & mask) === mask && !findings[other]!.sufficient) {
        throw new Error(`Subset ${mask} is sufficient but its superset ${other} is not.`);
      }
    }
  }
}

// ---------------------------------------------------------------- wording

const ROMAN = ["I", "II", "III"] as const;

export function maskNames(mask: number): string[] {
  return ROMAN.filter((_, index) => mask & (1 << index));
}

export const TWO_OPTIONS_BANKING: Readonly<Record<TwoClass, Tri>> = Object.freeze({
  STATEMENT_I_ONLY: tri(
    "The data in statement I alone are sufficient to answer the question, while the data in statement II alone are not sufficient.",
    "केवल कथन I के आँकड़े प्रश्न का उत्तर देने के लिए पर्याप्त हैं, जबकि केवल कथन II के आँकड़े पर्याप्त नहीं हैं।",
    "ਸਿਰਫ਼ ਕਥਨ I ਦੇ ਅੰਕੜੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ, ਜਦਕਿ ਸਿਰਫ਼ ਕਥਨ II ਦੇ ਅੰਕੜੇ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
  ),
  STATEMENT_II_ONLY: tri(
    "The data in statement II alone are sufficient to answer the question, while the data in statement I alone are not sufficient.",
    "केवल कथन II के आँकड़े प्रश्न का उत्तर देने के लिए पर्याप्त हैं, जबकि केवल कथन I के आँकड़े पर्याप्त नहीं हैं।",
    "ਸਿਰਫ਼ ਕਥਨ II ਦੇ ਅੰਕੜੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ, ਜਦਕਿ ਸਿਰਫ਼ ਕਥਨ I ਦੇ ਅੰਕੜੇ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
  ),
  EACH_STATEMENT_ALONE: tri(
    "The data either in statement I alone or in statement II alone are sufficient to answer the question.",
    "या तो केवल कथन I के आँकड़े या केवल कथन II के आँकड़े प्रश्न का उत्तर देने के लिए पर्याप्त हैं।",
    "ਜਾਂ ਤਾਂ ਸਿਰਫ਼ ਕਥਨ I ਦੇ ਅੰਕੜੇ ਜਾਂ ਸਿਰਫ਼ ਕਥਨ II ਦੇ ਅੰਕੜੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ।",
  ),
  INSUFFICIENT_EVEN_TOGETHER: tri(
    "The data in both statements I and II together are not sufficient to answer the question.",
    "कथन I और II दोनों के आँकड़े मिलाकर भी प्रश्न का उत्तर देने के लिए पर्याप्त नहीं हैं।",
    "ਕਥਨ I ਅਤੇ II ਦੋਵਾਂ ਦੇ ਅੰਕੜੇ ਮਿਲਾ ਕੇ ਵੀ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
  ),
  BOTH_TOGETHER_ONLY: tri(
    "The data in both statements I and II together are necessary to answer the question.",
    "प्रश्न का उत्तर देने के लिए कथन I और II दोनों के आँकड़े आवश्यक हैं।",
    "ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਥਨ I ਅਤੇ II ਦੋਵਾਂ ਦੇ ਅੰਕੜੇ ਲੋੜੀਂਦੇ ਹਨ।",
  ),
});

/** Banking order used in IBPS, SBI and RRB papers. */
export const BANKING_ORDER: readonly TwoClass[] = [
  "STATEMENT_I_ONLY",
  "STATEMENT_II_ONLY",
  "EACH_STATEMENT_ALONE",
  "INSUFFICIENT_EVEN_TOGETHER",
  "BOTH_TOGETHER_ONLY",
];

export const TWO_OPTIONS_SSC: Readonly<Partial<Record<TwoClass, Tri>>> = Object.freeze({
  STATEMENT_I_ONLY: tri(
    "Only statement I is sufficient.",
    "केवल कथन I पर्याप्त है।",
    "ਸਿਰਫ਼ ਕਥਨ I ਕਾਫ਼ੀ ਹੈ।",
  ),
  STATEMENT_II_ONLY: tri(
    "Only statement II is sufficient.",
    "केवल कथन II पर्याप्त है।",
    "ਸਿਰਫ਼ ਕਥਨ II ਕਾਫ਼ੀ ਹੈ।",
  ),
  BOTH_TOGETHER_ONLY: tri(
    "Both statements I and II together are needed.",
    "कथन I और II दोनों मिलकर आवश्यक हैं।",
    "ਕਥਨ I ਅਤੇ II ਦੋਵੇਂ ਮਿਲ ਕੇ ਲੋੜੀਂਦੇ ਹਨ।",
  ),
  INSUFFICIENT_EVEN_TOGETHER: tri(
    "Even both statements I and II together are not sufficient.",
    "कथन I और II दोनों मिलकर भी पर्याप्त नहीं हैं।",
    "ਕਥਨ I ਅਤੇ II ਦੋਵੇਂ ਮਿਲ ਕੇ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
  ),
});

export const SSC_ORDER: readonly TwoClass[] = [
  "STATEMENT_I_ONLY",
  "STATEMENT_II_ONLY",
  "BOTH_TOGETHER_ONLY",
  "INSUFFICIENT_EVEN_TOGETHER",
];

const NAME_LIST = {
  en: (names: string[]) => (names.length === 1 ? names[0]! : names.length === 2 ? `${names[0]} and ${names[1]}` : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`),
  hi: (names: string[]) => (names.length === 1 ? names[0]! : names.length === 2 ? `${names[0]} और ${names[1]}` : `${names.slice(0, -1).join(", ")} और ${names.at(-1)}`),
  pa: (names: string[]) => (names.length === 1 ? names[0]! : names.length === 2 ? `${names[0]} ਅਤੇ ${names[1]}` : `${names.slice(0, -1).join(", ")} ਅਤੇ ${names.at(-1)}`),
};

/** Text of one item of a minimal family, e.g. "statement I alone", "statements II and III together". */
function familyPart(mask: number): Tri {
  const names = maskNames(mask);
  if (names.length === 1) {
    return tri(`statement ${names[0]} alone`, `केवल कथन ${names[0]}`, `ਸਿਰਫ਼ ਕਥਨ ${names[0]}`);
  }
  return tri(
    `statements ${NAME_LIST.en(names)} together`,
    `कथन ${NAME_LIST.hi(names)} मिलकर`,
    `ਕਥਨ ${NAME_LIST.pa(names)} ਮਿਲ ਕੇ`,
  );
}

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Option text that says exactly which statements are sufficient (the minimal family). */
export function threeOptionText(family: readonly number[]): Tri {
  const key = family.join(",");
  if (!family.length) {
    return tri(
      "Even all three statements together are not sufficient to answer the question.",
      "तीनों कथन मिलकर भी प्रश्न का उत्तर देने के लिए पर्याप्त नहीं हैं।",
      "ਤਿੰਨੇ ਕਥਨ ਮਿਲ ਕੇ ਵੀ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।",
    );
  }
  if (key === "7") {
    return tri(
      "All three statements I, II and III together are necessary to answer the question.",
      "प्रश्न का उत्तर देने के लिए तीनों कथन I, II और III आवश्यक हैं।",
      "ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਤਿੰਨੇ ਕਥਨ I, II ਅਤੇ III ਲੋੜੀਂਦੇ ਹਨ।",
    );
  }
  if (key === "1,2,4") {
    return tri(
      "Any one of the three statements alone is sufficient to answer the question.",
      "तीनों में से कोई भी एक कथन अकेले प्रश्न का उत्तर देने के लिए पर्याप्त है।",
      "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹੈ।",
    );
  }
  if (key === "3,5,6") {
    return tri(
      "Any two of the three statements together are sufficient to answer the question.",
      "तीनों में से कोई भी दो कथन मिलकर प्रश्न का उत्तर देने के लिए पर्याप्त हैं।",
      "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਦੋ ਕਥਨ ਮਿਲ ਕੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ਹਨ।",
    );
  }
  const parts = family.map(familyPart);
  if (parts.length === 1) {
    const only = parts[0]!;
    const single = popcount(family[0]!) === 1;
    return tri(
      `${capital(only.en)} ${single ? "is" : "are"} sufficient to answer the question.`,
      `${only.hi} प्रश्न का उत्तर देने के लिए पर्याप्त ${single ? "है" : "हैं"}।`,
      `${only.pa} ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ${single ? "ਹੈ" : "ਹਨ"}।`,
    );
  }
  // The verb agrees with the nearer (last) part, as in exam papers.
  const lastSingle = popcount(family.at(-1)!) === 1;
  return tri(
    `Either ${parts.map((p) => p.en).join(" or ")} ${lastSingle ? "is" : "are"} sufficient to answer the question.`,
    `या तो ${parts.map((p) => p.hi).join(" या ")} प्रश्न का उत्तर देने के लिए पर्याप्त ${lastSingle ? "है" : "हैं"}।`,
    `ਜਾਂ ਤਾਂ ${parts.map((p) => p.pa).join(" ਜਾਂ ")} ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦੇਣ ਲਈ ਕਾਫ਼ੀ ${lastSingle ? "ਹੈ" : "ਹਨ"}।`,
  );
}

/** Families used as distractors for three-statement items. */
export const THREE_FAMILY_POOL: readonly (readonly number[])[] = [
  [1], [2], [4], [3], [5], [6], [7], [],
  [1, 2], [1, 4], [2, 4], [1, 2, 4], [3, 5, 6],
  [1, 6], [2, 5], [4, 3], [3, 5], [3, 6], [5, 6],
];

/** A distractor family is unsafe when every subset it names is in fact sufficient: the option would read as partly true. */
export function familyIsPartlyTrue(family: readonly number[], findings: Readonly<Record<number, SubsetFinding>>): boolean {
  if (!family.length) return false;
  return family.every((mask) => findings[mask]?.sufficient);
}

// ---------------------------------------------------------------- explanation

const LEAD = {
  en: (names: string[]) => (names.length === 1 ? `From statement ${names[0]}:` : `From statements ${NAME_LIST.en(names)} together:`),
  hi: (names: string[]) => (names.length === 1 ? `कथन ${names[0]} से:` : `कथन ${NAME_LIST.hi(names)} को मिलाकर:`),
  pa: (names: string[]) => (names.length === 1 ? `ਕਥਨ ${names[0]} ਤੋਂ:` : `ਕਥਨ ${NAME_LIST.pa(names)} ਨੂੰ ਮਿਲਾ ਕੇ:`),
};

function closing(mask: number, sufficient: boolean, count: 2 | 3, lang: Lang): string {
  const names = maskNames(mask);
  if (names.length === 1) {
    const n = names[0]!;
    if (lang === "en") return sufficient ? `Hence, statement ${n} alone is sufficient.` : `Hence, statement ${n} alone is not sufficient.`;
    if (lang === "hi") return sufficient ? `अतः केवल कथन ${n} पर्याप्त है।` : `अतः केवल कथन ${n} पर्याप्त नहीं है।`;
    return sufficient ? `ਇਸ ਕਰਕੇ ਸਿਰਫ਼ ਕਥਨ ${n} ਕਾਫ਼ੀ ਹੈ।` : `ਇਸ ਕਰਕੇ ਸਿਰਫ਼ ਕਥਨ ${n} ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।`;
  }
  const all = names.length === count;
  if (lang === "en") {
    const who = all && count === 2 ? "both statements together" : all ? "all three statements together" : `statements ${NAME_LIST.en(names)} together`;
    return sufficient ? `Hence, ${who} are sufficient.` : `Hence, even ${who} are not sufficient.`;
  }
  if (lang === "hi") {
    const who = all && count === 2 ? "दोनों कथन मिलकर" : all ? "तीनों कथन मिलकर" : `कथन ${NAME_LIST.hi(names)} मिलकर`;
    return sufficient ? `अतः ${who} पर्याप्त हैं।` : `अतः ${who} भी पर्याप्त नहीं हैं।`;
  }
  const who = all && count === 2 ? "ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ" : all ? "ਤਿੰਨੇ ਕਥਨ ਮਿਲ ਕੇ" : `ਕਥਨ ${NAME_LIST.pa(names)} ਮਿਲ ਕੇ`;
  return sufficient ? `ਇਸ ਕਰਕੇ ${who} ਕਾਫ਼ੀ ਹਨ।` : `ਇਸ ਕਰਕੇ ${who} ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।`;
}

/** Which subsets the explanation walks through. */
export function explainedMasks(findings: Readonly<Record<number, SubsetFinding>>, count: 2 | 3): number[] {
  if (count === 2) {
    const one = findings[1]!.sufficient;
    const two = findings[2]!.sufficient;
    return one || two ? [1, 2] : [1, 2, 3];
  }
  const masks = [1, 2, 4];
  // When even all three fail, the pairs fail too: show the singles and the whole set only.
  if (!findings[7]!.sufficient) return [1, 2, 4, 7];
  const sufficientSingles = masks.filter((mask) => findings[mask]!.sufficient);
  const pairs = [3, 5, 6].filter((pair) => !sufficientSingles.some((single) => (pair & single) === single));
  masks.push(...pairs);
  const anyPair = [3, 5, 6].some((pair) => findings[pair]!.sufficient);
  if (!sufficientSingles.length && !anyPair) masks.push(7);
  return masks;
}

export function buildExplanation(dsCase: DsCase, count: 2 | 3, answerLine: Tri): Tri {
  const lines: Record<Lang, string[]> = { en: [], hi: [], pa: [] };
  if (dsCase.explanationLead) for (const lang of DSX_LANGS) lines[lang].push(dsCase.explanationLead[lang]);
  for (const mask of explainedMasks(dsCase.findings, count)) {
    const finding = dsCase.findings[mask]!;
    for (const lang of DSX_LANGS) {
      lines[lang].push(`${LEAD[lang](maskNames(mask))} ${finding.reason[lang].trim()} ${closing(mask, finding.sufficient, count, lang)}`);
    }
  }
  const lead = { en: "Answer: ", hi: "उत्तर: ", pa: "ਉੱਤਰ: " } as const;
  for (const lang of DSX_LANGS) lines[lang].push(`${lead[lang]}${answerLine[lang]}`);
  return tri(lines.en.join("\n"), lines.hi.join("\n"), lines.pa.join("\n"));
}

// ---------------------------------------------------------------- item

export interface DsxOption {
  readonly key: string;
  readonly text: Tri;
  readonly semanticClass: string;
  readonly isCorrect: boolean;
}

export interface DsxItem {
  readonly dsCase: DsCase;
  readonly qlId: DsxQlId;
  readonly profile: DsxProfile;
  readonly formId: "DS_TWO_SSC_4" | "DS_TWO_BANK_5" | "DS_THREE_BANK_5";
  readonly statementCount: 2 | 3;
  readonly options: readonly DsxOption[];
  readonly correctIndex: number;
  readonly canonicalAnswer: string;
  readonly explanation: Tri;
}

export function familyKey(family: readonly number[]): string {
  return family.length ? family.map((mask) => maskNames(mask).join("+")).join("|") : "NONE";
}

export function buildItem(dsCase: DsCase, profile: DsxProfile, rng: Rng): DsxItem {
  const count = dsCase.statements.length as 2 | 3;
  assertMonotone(dsCase.findings, count);
  if (count === 2) {
    const cls = twoClassOf(dsCase.findings);
    const order = profile === "SSC" ? SSC_ORDER : BANKING_ORDER;
    const texts = profile === "SSC" ? TWO_OPTIONS_SSC : TWO_OPTIONS_BANKING;
    if (!order.includes(cls)) throw new Error(`Class ${cls} has no option in the ${profile} form.`);
    const options = order.map((entry, index) => Object.freeze({
      key: String.fromCharCode(65 + index),
      text: texts[entry]!,
      semanticClass: entry,
      isCorrect: entry === cls,
    }));
    const correctIndex = options.findIndex((option) => option.isCorrect);
    return Object.freeze({
      dsCase,
      qlId: "DSF-QL-001",
      profile,
      formId: profile === "SSC" ? "DS_TWO_SSC_4" : "DS_TWO_BANK_5",
      statementCount: 2,
      options: Object.freeze(options),
      correctIndex,
      canonicalAnswer: cls,
      explanation: buildExplanation(dsCase, 2, options[correctIndex]!.text),
    });
  }

  const family = minimalFamily(dsCase.findings, 3);
  const truthKey = familyKey(family);
  const pool = rng.shuffle(THREE_FAMILY_POOL.filter((candidate) => {
    if (familyKey(candidate) === truthKey) return false;
    return !familyIsPartlyTrue(candidate, dsCase.findings);
  }));
  const chosen = [family, ...pool.slice(0, 4)];
  if (chosen.length !== 5) throw new Error("Not enough safe distractors for a three-statement item.");
  const ordered = rng.shuffle(chosen);
  const options = ordered.map((entry, index) => Object.freeze({
    key: String.fromCharCode(65 + index),
    text: threeOptionText(entry),
    semanticClass: familyKey(entry),
    isCorrect: familyKey(entry) === truthKey,
  }));
  const correctIndex = options.findIndex((option) => option.isCorrect);
  return Object.freeze({
    dsCase,
    qlId: "DSF-QL-002",
    profile: "BANKING",
    formId: "DS_THREE_BANK_5",
    statementCount: 3,
    options: Object.freeze(options),
    correctIndex,
    canonicalAnswer: truthKey,
    explanation: buildExplanation(dsCase, 3, options[correctIndex]!.text),
  });
}

// ---------------------------------------------------------------- shared text helpers

export const ORDINAL_EN = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];

export function ordinalEn(n: number): string {
  const mod100 = n % 100;
  const suffix = mod100 >= 11 && mod100 <= 13 ? "th" : n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th";
  return `${n}${suffix}`;
}

/** Hindi ordinal for ranks and positions: पहला/दूसरा/तीसरा/चौथा/छठा, then n-वाँ. */
export function ordinalHi(n: number, gender: "m" | "f" = "m"): string {
  const masc: Record<number, string> = { 1: "पहला", 2: "दूसरा", 3: "तीसरा", 4: "चौथा", 6: "छठा" };
  const fem: Record<number, string> = { 1: "पहली", 2: "दूसरी", 3: "तीसरी", 4: "चौथी", 6: "छठी" };
  const table = gender === "f" ? fem : masc;
  return table[n] ?? `${n}${gender === "f" ? "वीं" : "वाँ"}`;
}

/** Punjabi ordinal: ਪਹਿਲਾ/ਦੂਜਾ/ਤੀਜਾ/ਚੌਥਾ/ਪੰਜਵਾਂ..., then n-ਵਾਂ. */
export function ordinalPa(n: number, gender: "m" | "f" = "m"): string {
  const masc: Record<number, string> = { 1: "ਪਹਿਲਾ", 2: "ਦੂਜਾ", 3: "ਤੀਜਾ", 4: "ਚੌਥਾ", 5: "ਪੰਜਵਾਂ", 6: "ਛੇਵਾਂ", 7: "ਸੱਤਵਾਂ", 8: "ਅੱਠਵਾਂ", 9: "ਨੌਵਾਂ", 10: "ਦਸਵਾਂ" };
  const fem: Record<number, string> = { 1: "ਪਹਿਲੀ", 2: "ਦੂਜੀ", 3: "ਤੀਜੀ", 4: "ਚੌਥੀ", 5: "ਪੰਜਵੀਂ", 6: "ਛੇਵੀਂ", 7: "ਸੱਤਵੀਂ", 8: "ਅੱਠਵੀਂ", 9: "ਨੌਵੀਂ", 10: "ਦਸਵੀਂ" };
  const table = gender === "f" ? fem : masc;
  return table[n] ?? `${n}${gender === "f" ? "ਵੀਂ" : "ਵਾਂ"}`;
}

/** Indian digit grouping for rupee amounts of 4+ digits (12,500; 1,25,000). */
export function inr(value: number): string {
  const negative = value < 0;
  const [whole, fraction] = Math.abs(value).toString().split(".");
  let text = whole!;
  if (text.length > 3) {
    const last = text.slice(-3);
    let rest = text.slice(0, -3);
    const groups: string[] = [];
    while (rest.length > 2) {
      groups.unshift(rest.slice(-2));
      rest = rest.slice(0, -2);
    }
    if (rest) groups.unshift(rest);
    text = `${groups.join(",")},${last}`;
  }
  return `${negative ? "-" : ""}${text}${fraction ? `.${fraction}` : ""}`;
}

// ---------------------------------------------------------------- finite worlds

export interface SubsetWorlds<W> {
  readonly worlds: readonly W[];
  readonly answers: ReadonlyMap<string, readonly W[]>;
}

/** Filter worlds by every statement in each subset and group them by the asked answer. */
export function evaluateSubsets<W>(
  worlds: readonly W[],
  statements: readonly ((world: W) => boolean)[],
  target: (world: W) => string,
): Record<number, SubsetWorlds<W>> {
  const count = statements.length as 2 | 3;
  const truthTable = worlds.map((world) => statements.map((statement) => statement(world)));
  const result: Record<number, SubsetWorlds<W>> = {};
  for (const mask of maskList(count)) {
    const kept = worlds.filter((_, index) => statements.every((__, s) => !(mask & (1 << s)) || truthTable[index]![s]));
    const answers = new Map<string, W[]>();
    for (const world of kept) {
      const key = target(world);
      const bucket = answers.get(key) ?? [];
      bucket.push(world);
      answers.set(key, bucket);
    }
    result[mask] = { worlds: kept, answers };
  }
  return result;
}

/** Statement count guard: no statement may be empty of information or repeat another one exactly. */
export function statementsAreDistinct<W>(worlds: readonly W[], statements: readonly ((world: W) => boolean)[]): boolean {
  const signatures = statements.map((statement) => worlds.map((world) => (statement(world) ? "1" : "0")).join(""));
  if (signatures.some((signature) => !signature.includes("0"))) return false;
  return new Set(signatures).size === signatures.length;
}

export function classFits(findings: Readonly<Record<number, SubsetFinding>>, count: 2 | 3, request: LaneRequest): boolean {
  if (count === 2) {
    return !request.targetClass || twoClassOf(findings) === request.targetClass;
  }
  const key = familyKey(minimalFamily(findings, 3));
  // "Each statement alone" cannot get four safe distractors; skip it.
  if (key === "I|II|III") return false;
  return !request.targetFamily || key === request.targetFamily;
}
