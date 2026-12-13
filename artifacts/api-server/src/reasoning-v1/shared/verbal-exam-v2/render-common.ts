/**
 * Verbal reasoning exam-v2: shared rendering helpers.
 *
 * A renderer turns one hand-authored bank entry into one exam question. The
 * answer is always derived from the entry's flags, and the explanation ends
 * with a line built from that derived answer, so the key and the explanation
 * can never disagree.
 */

import type { VxDifficulty, VxLang, VxText } from "./types.ts";

export const VX_LANGS = ["en", "hi", "pa"] as const satisfies readonly VxLang[];

export const t = (en: string, hi: string, pa: string): VxText => ({ en, hi, pa });

/** Apply the same function to each language. */
export function mapText(value: VxText, fn: (text: string, lang: VxLang) => string): VxText {
  return { en: fn(value.en, "en"), hi: fn(value.hi, "hi"), pa: fn(value.pa, "pa") };
}

/** Join several texts language by language. */
export function joinText(parts: readonly VxText[], separator = " "): VxText {
  return {
    en: parts.map((p) => p.en).join(separator),
    hi: parts.map((p) => p.hi).join(separator),
    pa: parts.map((p) => p.pa).join(separator),
  };
}

/** Fill {0}, {1} ... in each language from the matching language of each value. */
export function fill(template: VxText, ...values: readonly VxText[]): VxText {
  return mapText(template, (text, lang) =>
    text.replace(/\{(\d+)\}/g, (_, index: string) => values[Number(index)]?.[lang] ?? ""),
  );
}

export const plain = (value: string): VxText => ({ en: value, hi: value, pa: value });

/** Add the sentence-final mark if the text does not already end with one. */
export function sentence(value: VxText): VxText {
  return mapText(value, (text, lang) => {
    const trimmed = text.trim();
    if (/[.?!।]$/.test(trimmed)) return trimmed;
    return trimmed + (lang === "en" ? "." : "।");
  });
}

export const ROMAN = ["I", "II", "III", "IV", "V"] as const;

/* ------------------------------------------------------------ random */

export function hash32(value: string): number {
  let hash = 2166136261 >>> 0;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

/** Small deterministic generator (mulberry32) seeded from text. */
export class VxRng {
  private state: number;
  constructor(seed: string) {
    this.state = hash32(seed) || 0x9e3779b9;
  }
  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let value = this.state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }
  int(max: number): number {
    return Math.floor(this.next() * max);
  }
  pick<T>(items: readonly T[]): T {
    if (!items.length) throw new Error("pick from an empty list");
    return items[this.int(items.length)]!;
  }
  shuffle<T>(items: readonly T[]): T[] {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const other = this.int(index + 1);
      [copy[index], copy[other]] = [copy[other]!, copy[index]!];
    }
    return copy;
  }
}

/* ------------------------------------------------------------ result */

export interface VxBuilt {
  /** Id of the bank entry the question was made from. */
  readonly sourceId: string;
  readonly cp: string;
  readonly difficulty: VxDifficulty;
  /** Machine name of the exam form, e.g. SIF_TWO_SSC. */
  readonly form: string;
  /** Plain-English name of the exam form for reviewers. */
  readonly formTitle: string;
  readonly stem: VxText;
  readonly options: readonly VxText[];
  readonly correct: number;
  /** Reasoning lines; the last line states the answer. */
  readonly explanation: readonly VxText[];
}

/** Thrown when an entry cannot be shown in the requested form; the caller tries another. */
export class VxSkip extends Error {}

/** Shuffle options with a seeded generator and return the new index of the correct one. */
export function shuffleOptions(rng: VxRng, options: readonly VxText[], correct: number): { options: VxText[]; correct: number } {
  const order = rng.shuffle(options.map((_, index) => index));
  return { options: order.map((index) => options[index]!), correct: order.indexOf(correct) };
}

/* ------------------------------------------------- combination answers */

/** Bitmask of candidate indices (bit 0 = I). */
export type VxMask = number;

const ALL_OF: Record<number, VxText> = {
  3: t("All of I, II and III", "I, II और III सभी", "I, II ਅਤੇ III ਸਾਰੇ"),
  4: t("All of I, II, III and IV", "I, II, III और IV सभी", "I, II, III ਅਤੇ IV ਸਾਰੇ"),
};
const NONE_OF = t("None of them", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ");

export function maskMembers(mask: VxMask, size: number): number[] {
  return Array.from({ length: size }, (_, index) => index).filter((index) => mask & (1 << index));
}

/** "Only I", "Only I and III", "Only I, II and IV", "All of ...", "None of them". */
export function comboLabel(mask: VxMask, size: number): VxText {
  const members = maskMembers(mask, size).map((index) => ROMAN[index]!);
  if (!members.length) return NONE_OF;
  if (members.length === size) return ALL_OF[size]!;
  if (members.length === 1) return t(`Only ${members[0]}`, `केवल ${members[0]}`, `ਸਿਰਫ਼ ${members[0]}`);
  const head = members.slice(0, -1).join(", ");
  const last = members[members.length - 1]!;
  return t(`Only ${head} and ${last}`, `केवल ${head} और ${last}`, `ਸਿਰਫ਼ ${head} ਅਤੇ ${last}`);
}

function popcount(mask: number): number {
  let count = 0;
  for (let value = mask; value; value &= value - 1) count += 1;
  return count;
}

/**
 * Options for a "which of them ..." combination question: the correct mask
 * and distractor masks, mostly one step away from the answer, in the usual
 * printed order (fewest members first, "All" and "None" last).
 */
export function comboOptions(rng: VxRng, correctMask: VxMask, size: number, optionCount: 4 | 5): { options: VxText[]; correct: number } {
  const full = (1 << size) - 1;
  const near: number[] = [];
  const far: number[] = [];
  for (let mask = 0; mask <= full; mask += 1) {
    if (mask === correctMask) continue;
    (popcount(mask ^ correctMask) === 1 ? near : far).push(mask);
  }
  const chosen = [correctMask];
  for (const mask of [...rng.shuffle(near), ...rng.shuffle(far)]) {
    if (chosen.length >= optionCount) break;
    chosen.push(mask);
  }
  const rank = (mask: number) => (mask === 0 ? 1000 : mask === full ? 999 : popcount(mask) * 32 + mask);
  chosen.sort((left, right) => rank(left) - rank(right));
  return { options: chosen.map((mask) => comboLabel(mask, size)), correct: chosen.indexOf(correctMask) };
}

/* -------------------------------------------------------------- checks */

const MARKUP = /[$\\%`*_#<>{}]/;
const LATIN = /[A-Za-z]+/g;
const ALLOWED_LATIN = new Set(["I", "II", "III", "IV", "V"]);

/** Problems that would make a question unfit to print; empty when it is fine. */
export function vxProblems(built: VxBuilt): string[] {
  const problems: string[] = [];
  if (built.options.length < 4 || built.options.length > 5) problems.push("needs four or five options");
  if (!(built.correct >= 0 && built.correct < built.options.length)) problems.push("correct index out of range");
  if (built.explanation.length < 2) problems.push("explanation too short");
  for (const lang of VX_LANGS) {
    const options = built.options.map((option) => option[lang].trim());
    if (options.some((option) => !option)) problems.push(`${lang}: empty option`);
    if (new Set(options).size !== options.length) problems.push(`${lang}: repeated option`);
    const all = [built.stem[lang], ...options, ...built.explanation.map((line) => line[lang])];
    if (all.some((value) => MARKUP.test(value))) problems.push(`${lang}: markup symbol`);
    if (all.some((value) => / {2}/.test(value.replace(/\n/g, "")))) problems.push(`${lang}: double space`);
    if (lang !== "en") {
      for (const value of all) {
        for (const word of value.match(LATIN) ?? []) {
          if (!ALLOWED_LATIN.has(word)) problems.push(`${lang}: English letters '${word}'`);
        }
      }
      if (lang === "hi" && all.some((value) => /[\u0A00-\u0A7F]/u.test(value))) problems.push("hi: Gurmukhi letters");
      if (lang === "pa" && all.some((value) => /[\u0900-\u0963\u0966-\u097F]/u.test(value))) problems.push("pa: Devanagari letters");
    } else if (all.some((value) => /[ऀ-੿]/.test(value))) {
      problems.push("en: Indic letters");
    }
    const last = built.explanation[built.explanation.length - 1]?.[lang] ?? "";
    if (!last.includes(options[built.correct] ?? "\u0000")) problems.push(`${lang}: last explanation line does not state the answer`);
  }
  return [...new Set(problems)];
}

/** The answer line that closes every explanation. */
export function answerLine(answer: VxText): VxText {
  return sentence(fill(t("So the answer is: {0}", "अतः उत्तर है: {0}", "ਇਸ ਲਈ ਉੱਤਰ ਹੈ: {0}"), answer));
}

/** Lines "I. ...", "II. ..." for a list of texts. */
export function numbered(items: readonly VxText[], labels: readonly string[] = ROMAN): VxText[] {
  return items.map((item, index) => mapText(item, (text) => `${labels[index]}. ${text}`));
}

/** Stem made of paragraphs (separated by blank lines). */
export function stemOf(paragraphs: readonly (VxText | readonly VxText[])[]): VxText {
  const blocks = paragraphs.map((block) => (Array.isArray(block) ? joinText(block as VxText[], "\n") : (block as VxText)));
  return joinText(blocks, "\n\n");
}
