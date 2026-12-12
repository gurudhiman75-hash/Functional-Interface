import { L, ONE, add, dec, div, fr, m, mul, pow, roundTo, sub, tex, texFrac, type Fr, type Lang } from "./core";
import { factor, valueTex } from "./compound-kit";
import { sameAnswer, type Answer } from "./parse";

/* Shared pieces for the loan, instalment and dated-cash-flow chapters (CP-008, CP-009, CP-010). */

export const isHalfYear = (stem: string): boolean => /half-?\s?years?|छमाही|अर्धवार्षिक|अर्धवर्ष|ਛਿਮਾਹੀ|ਅੱਧ-?\s?ਸਾਲ/iu.test(stem);

/** "year" / "half-year" in the reader's language. */
export const per = (lang: Lang, half: boolean): string => (half ? L(lang, "half-year", "छमाही", "ਛਿਮਾਹੀ") : L(lang, "year", "वर्ष", "ਸਾਲ"));

/** A value shown exactly when it has at most 2 decimals, otherwise rounded to the paisa. */
export const isExact2 = (v: Fr): boolean => dec(v, 2) !== null;
export const T = (v: Fr): string => tex(isExact2(v) ? v : roundTo(v, 2), 2).replace(/\.(\d)(?!\d)/, ".$10");
export const approx = (v: Fr): string => (isExact2(v) ? "=" : "\\approx");
export const rup = (v: Fr): string => `₹${T(v).replace(/\{,\}/g, ",")}`;

/** Answer comparison for money answers, allowing the paisa rounding the stem asks for. */
export const moneyMatches = (v: Fr, frozen: Answer): boolean =>
  sameAnswer({ kind: "money", v: isExact2(v) ? v : roundTo(v, 2) }, frozen);

export const growth = (ratePct: Fr): Fr => factor(ratePct);
export const invGrowthTex = (g: Fr, k: number): string => texFrac(div(ONE, pow(g, k)));
export const gTex = (g: Fr): string => valueTex(g);

/** 1/g + 1/g² + … + 1/gⁿ  (end of period) or 1 + 1/g + … + 1/gⁿ⁻¹  (start of period). */
export function annuityFactor(g: Fr, n: number, start: boolean): { parts: Fr[]; sum: Fr } {
  const parts: Fr[] = [];
  for (let i = 0; i < n; i += 1) parts.push(div(ONE, pow(g, start ? i : i + 1)));
  return { parts, sum: parts.reduce((a, b) => add(a, b), fr(0)) };
}

export const partsTex = (parts: readonly Fr[]): string => parts.map((p) => texFrac(p)).join("+");

/** Balance after interest then payment, one {period} at a time. */
export function walk(opening: Fr, g: Fr, payments: readonly Fr[]): Fr[] {
  const out: Fr[] = [];
  let b = opening;
  for (const p of payments) { b = sub(mul(b, g), p); out.push(b); }
  return out;
}

export const ledgerLine = (lang: Lang, i: number, half: boolean, before: Fr, g: Fr, pay: Fr, after: Fr): string =>
  L(lang,
    `${per(lang, half)[0]!.toUpperCase()}${per(lang, half).slice(1)} ${i}: ${m(`${T(before)}\\times ${gTex(g)}-${T(pay)}=${T(after)}`)}.`,
    `${per(lang, half)} ${i}: ${m(`${T(before)}\\times ${gTex(g)}-${T(pay)}=${T(after)}`)}।`,
    `${per(lang, half)} ${i}: ${m(`${T(before)}\\times ${gTex(g)}-${T(pay)}=${T(after)}`)}।`);

/** Counts the stem states as plain numbers come first; every other count 1..hi follows, since ordinals ("1st") and durations are not plain numbers. The frozen answer picks the right one. */
export const intsIn = (nums: readonly Fr[], lo = 1, hi = 12): number[] => {
  const seen: number[] = [];
  for (const x of nums) if (x.d === 1n && x.n >= BigInt(lo) && x.n <= BigInt(hi) && !seen.includes(Number(x.n))) seen.push(Number(x.n));
  for (let i = lo; i <= hi; i += 1) if (!seen.includes(i)) seen.push(i);
  return seen;
};

export { sub };
