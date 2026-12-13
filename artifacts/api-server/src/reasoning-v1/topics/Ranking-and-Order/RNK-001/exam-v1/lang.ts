// RNK-001 exam layer v1: shared language helpers (English, Hindi, Punjabi).
// Hindi and Punjabi text is written on its own, not translated word by word from English.
import { RNK_PERSON_POOL_V2, type RnkPersonGender } from "../foundation/rnk-object-pool-v2";

export type Lang = "en" | "hi" | "pa";
export type Side = "START" | "END";
export type R = Record<string, any>;

export function t(lang: Lang, en: string, hi: string, pa: string): string {
  return lang === "hi" ? hi : lang === "pa" ? pa : en;
}

const POOL = new Map(RNK_PERSON_POOL_V2.map((p) => [p.names.en, p]));
const POOL_NAMES = [...POOL.keys()].sort((a, b) => b.length - a.length);

export function knownName(name: string): boolean {
  return POOL.has(name);
}

/** Names from the person pool, in the order they first appear in an English text. */
export function namesIn(text: string): string[] {
  const hits: { name: string; at: number }[] = [];
  for (const name of POOL_NAMES) {
    const m = new RegExp(`\\b${name}\\b`).exec(text);
    if (m && !hits.some((h) => h.at <= m.index && m.index < h.at + h.name.length)) hits.push({ name, at: m.index });
  }
  return hits.sort((a, b) => a.at - b.at).map((h) => h.name);
}

export function nm(lang: Lang, name: string): string {
  const p = POOL.get(name);
  if (!p) throw new Error(`RNK exam layer: name ${name} is not in the person pool`);
  return p.names[lang];
}

export function gender(name: string): RnkPersonGender {
  const p = POOL.get(name);
  if (!p) throw new Error(`RNK exam layer: name ${name} is not in the person pool`);
  return p.gender;
}

/** Masculine / feminine verb ending picked by the person's gender. */
export function g(name: string, m: string, f: string): string {
  return gender(name) === "F" ? f : m;
}

export function enOrd(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th"}`;
}

const HI_DIRECT: Record<number, string> = { 1: "पहला", 2: "दूसरा", 3: "तीसरा", 4: "चौथा", 6: "छठा" };
const HI_OBLIQUE: Record<number, string> = { 1: "पहले", 2: "दूसरे", 3: "तीसरे", 4: "चौथे", 6: "छठे" };
const PA_DIRECT: Record<number, string> = { 1: "ਪਹਿਲਾ", 2: "ਦੂਜਾ", 3: "ਤੀਜਾ", 4: "ਚੌਥਾ" };
const PA_OBLIQUE: Record<number, string> = { 1: "ਪਹਿਲੇ", 2: "ਦੂਜੇ", 3: "ਤੀਜੇ", 4: "ਚੌਥੇ" };

/** Ordinal as a standalone word: "8th" / "8वाँ" / "8ਵਾਂ". */
export function ord(lang: Lang, n: number): string {
  if (lang === "hi") return HI_DIRECT[n] ?? `${n}वाँ`;
  if (lang === "pa") return PA_DIRECT[n] ?? `${n}ਵਾਂ`;
  return enOrd(n);
}

/** Ordinal before a postposition: "8th" / "8वें" / "8ਵੇਂ". */
export function ordObl(lang: Lang, n: number): string {
  if (lang === "hi") return HI_OBLIQUE[n] ?? `${n}वें`;
  if (lang === "pa") return PA_OBLIQUE[n] ?? `${n}ਵੇਂ`;
  return enOrd(n);
}

export function joinList(lang: Lang, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")}${t(lang, " and ", " और ", " ਅਤੇ ")}${items[items.length - 1]}`;
}

/** "1, 2 or 3" in each language. */
export function joinOr(lang: Lang, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")}${t(lang, " or ", " या ", " ਜਾਂ ")}${items[items.length - 1]}`;
}

export function places(lang: Lang, n: number): string {
  return t(lang, n === 1 ? "1 place" : `${n} places`, `${n} स्थान`, `${n} ਸਥਾਨ`);
}

/** "Answer: X" line in each language; always the last explanation step. */
export function answerLine(lang: Lang, label: string): string {
  return t(lang, `Answer: ${label}`, `उत्तर: ${label}`, `ਉੱਤਰ: ${label}`);
}

export function cannotBeDetermined(lang: Lang): string {
  return t(lang, "Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ");
}

export function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
