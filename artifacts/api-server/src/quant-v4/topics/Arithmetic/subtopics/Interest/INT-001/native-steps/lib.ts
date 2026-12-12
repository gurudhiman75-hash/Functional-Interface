import { HUNDRED, L, ONE, dec, div, durationWords, eq, fr, inr, isInt, m, mul, plain, tex, type Fr, type Lang } from "./core";
import type { Tok } from "./parse";

type Dur = Extract<Tok, { kind: "dur" }>;

export const yearsWord = (lang: Lang, t: Fr) => L(lang, eq(t, ONE) ? "year" : "years", "वर्ष", "ਸਾਲ");
/** "1.5 years", "1 year", "\frac{2}{5} year" as prose with math where it is not a plain number. */
export function yrs(lang: Lang, t: Fr): string {
  const p = plain(t, false);
  const numText = p !== null && (dec(t, 3) !== null) ? p : m(tex(t));
  return `${numText} ${yearsWord(lang, t)}`;
}

/** The "change the time into years" line, or null when the stem already gives whole years. */
export function convLine(lang: Lang, d: Dur): string | null {
  const only = d.parts.length === 1 ? d.parts[0]! : null;
  if (only && only.unit === "y") return null;
  const T = d.v;
  const head = L(lang, "Change the time into years: ", "समय को वर्षों में बदलें: ", "ਸਮੇਂ ਨੂੰ ਸਾਲਾਂ ਵਿੱਚ ਬਦਲੋ: ");
  const n = (x: Fr) => tex(x);
  if (only && only.unit === "m") {
    const w = L(lang, "months", "महीने", "ਮਹੀਨੇ");
    return `${head}${n(only.n)} ${w} = ${m(`\\frac{${n(only.n)}}{12}`)} = ${isInt(T) || dec(T, 3) !== null ? m(tex(T)) : m(tex(T))} ${yearsWord(lang, T)}.`;
  }
  if (only && only.unit === "d") {
    const w = L(lang, "days", "दिन", "ਦਿਨ");
    return `${head}${n(only.n)} ${w} = ${m(`\\frac{${n(only.n)}}{365}`)} = ${m(tex(T))} ${yearsWord(lang, T)}.`;
  }
  // years and months, e.g. 2 years 6 months
  const y = d.parts.find((p) => p.unit === "y")?.n ?? fr(0);
  const mo = d.parts.find((p) => p.unit === "m")?.n ?? fr(0);
  const ww = L(lang, "months", "महीने", "ਮਹੀਨੇ");
  const yw = L(lang, eq(y, ONE) ? "year" : "years", "वर्ष", "ਸਾਲ");
  return `${head}${n(y)} ${yw} ${n(mo)} ${ww} = ${m(`${n(y)}+\\frac{${n(mo)}}{12}`)} = ${m(tex(T))} ${yearsWord(lang, T)}.`;
}

export const lineIf = (s: string | null): string[] => (s ? [s] : []);
export { HUNDRED, ONE, div, durationWords, fr, inr, mul };
