import { HUNDRED, L, ONE, absF, add, dec, div, eq, fr, inr, isInt, mul, pow, sub, tex, texFrac, type Fr, type Lang } from "./core";

/** Compounding frequencies per year that Interest questions use. */
export type Freq = 1 | 2 | 4 | 12;
export const FREQS: readonly Freq[] = [1, 2, 4, 12];

export const periodWord = (lang: Lang, n: Freq, plural = false): string => {
  const w = n === 1 ? L(lang, "year", "वर्ष", "ਸਾਲ")
    : n === 2 ? L(lang, "half-year", "छमाही", "ਛਿਮਾਹੀ")
      : n === 4 ? L(lang, "quarter", "तिमाही", "ਤਿਮਾਹੀ")
        : L(lang, "month", "महीना", "ਮਹੀਨਾ");
  return plural && lang === "en" ? `${w}s` : w;
};
export const freqAdverb = (lang: Lang, n: Freq): string =>
  n === 1 ? L(lang, "annually", "वार्षिक", "ਸਾਲਾਨਾ")
    : n === 2 ? L(lang, "half-yearly", "छमाही", "ਛਿਮਾਹੀ")
      : n === 4 ? L(lang, "quarterly", "तिमाही", "ਤਿਮਾਹੀ")
        : L(lang, "monthly", "मासिक", "ਮਹੀਨਾਵਾਰ");

/** Growth factor for one period: 1 + r/100, with r the rate for that period. */
export const factor = (ratePerPeriod: Fr): Fr => add(ONE, div(ratePerPeriod, HUNDRED));
const terminates = (a: Fr) => dec(a, 8) !== null;
/** Base shown in LaTeX: decimals when exact, else a bracketed fraction. */
export const baseTex = (f: Fr): string => (terminates(f) ? tex(f, 8) : `\\left(${texFrac(f)}\\right)`);
export const valueTex = (a: Fr): string => (terminates(a) ? tex(a, 8) : texFrac(a));
export const powTex = (f: Fr, k: number): string => (k === 1 ? baseTex(f) : `${baseTex(f)}^{${k}}`);
export const bracketTex = (ratePerPeriod: Fr, k: number): string => `\\left(1+\\frac{${tex(ratePerPeriod)}}{100}\\right)${k === 1 ? "" : `^{${k}}`}`;

/** Amount after k periods at ratePerPeriod. */
export function amountAfter(P: Fr, ratePerPeriod: Fr, k: number): Fr { return mul(P, pow(factor(ratePerPeriod), k)); }

/** Number of whole periods in t years at n per year, or null when t does not divide evenly. */
export function periodsIn(t: Fr, n: Freq): number | null {
  const k = mul(t, fr(n));
  if (!isInt(k) || k.n < 1n || k.n > 400n) return null;
  return Number(k.n);
}
export const money = (v: Fr) => inr(v);
export { absF, eq, sub };
