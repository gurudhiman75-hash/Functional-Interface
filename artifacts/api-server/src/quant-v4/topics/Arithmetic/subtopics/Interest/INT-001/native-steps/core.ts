/**
 * Native, self-checked explanation steps for Interest (INT-001).
 *
 * A mode reads the numbers out of the question's own stem, solves it with exact
 * fractions and writes the steps from those numbers. The result is used only when
 * it equals the frozen correct option; otherwise the caller keeps the old lines.
 */
export type Lang = "en" | "hi" | "pa";

/* ------------------------------------------------------------------ exact fractions */
export type Fr = Readonly<{ n: bigint; d: bigint }>;
const abs = (a: bigint) => (a < 0n ? -a : a);
function gcd(a: bigint, b: bigint): bigint { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a || 1n; }
export function fr(n: bigint | number, d: bigint | number = 1): Fr {
  let N = BigInt(n), D = BigInt(d);
  if (D === 0n) throw new Error("zero denominator");
  if (D < 0n) { N = -N; D = -D; }
  const g = gcd(N, D);
  return { n: N / g, d: D / g };
}
export const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
export const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
export const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
export const lt = (a: Fr, b: Fr) => a.n * b.d < b.n * a.d;
export const isInt = (a: Fr) => a.d === 1n;
export const isZero = (a: Fr) => a.n === 0n;
export const neg = (a: Fr) => fr(-a.n, a.d);
export const absF = (a: Fr) => (a.n < 0n ? neg(a) : a);
export const num = (a: Fr) => Number(a.n) / Number(a.d);
export function pow(a: Fr, k: number): Fr { let r = fr(1); for (let i = 0; i < k; i += 1) r = mul(r, a); return r; }
export const ONE = fr(1);
export const HUNDRED = fr(100);

/** "12.5" -> 25/2 */
export function parseDecimal(text: string): Fr {
  const t = text.replace(/,/g, "").trim();
  const m = /^(-?)(\d*)(?:\.(\d+))?$/.exec(t);
  if (!m) throw new Error(`not a decimal: ${text}`);
  const frac = m[3] ?? "";
  const n = BigInt(`${m[2] || "0"}${frac}`) * (m[1] ? -1n : 1n);
  return fr(n, 10n ** BigInt(frac.length));
}
export const F = (n: number | string): Fr => parseDecimal(String(n));

/** Exact decimal text when the fraction terminates within `max` places, else null. */
export function dec(a: Fr, max = 6): string | null {
  let d = a.d, twos = 0, fives = 0;
  while (d % 2n === 0n) { d /= 2n; twos += 1; }
  while (d % 5n === 0n) { d /= 5n; fives += 1; }
  if (d !== 1n) return null;
  const places = Math.max(twos, fives);
  if (places > max) return null;
  const scaled = (abs(a.n) * 10n ** BigInt(places)) / a.d;
  let s = scaled.toString().padStart(places + 1, "0");
  if (places) s = `${s.slice(0, -places)}.${s.slice(-places)}`;
  return `${a.n < 0n ? "-" : ""}${s}`;
}

/* ------------------------------------------------------------------ number formatting */
export function groupIndian(digits: string): string {
  if (digits.length <= 3) return digits;
  const tail = digits.slice(-3);
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${head},${tail}`;
}
/** Plain number text for prose: grouped integer part, exact decimals. null when it does not terminate. */
export function plain(a: Fr, group = true): string | null {
  const t = dec(a);
  if (t === null) return null;
  const isNeg = t.startsWith("-");
  const [i, f] = t.replace("-", "").split(".");
  return `${isNeg ? "-" : ""}${group ? groupIndian(i!) : i}${f ? `.${f}` : ""}`;
}
export const inr = (a: Fr): string => { const p = plain(a); if (p === null) throw new Error("non-terminating rupee amount"); return `₹${p}`; };
/** Number inside LaTeX: big integers grouped with {,}; decimals when exact (<= 4 places), else \frac. */
export function tex(a: Fr, maxPlaces = 4): string {
  if (a.n < 0n) return `-${tex(neg(a), maxPlaces)}`;
  const t = dec(a, maxPlaces);
  if (t !== null) {
    const [i, f] = t.split(".");
    const g = i!.length >= 4 ? groupIndian(i!).replace(/,/g, "{,}") : i!;
    return f ? `${g}.${f}` : g;
  }
  return `\\frac{${a.n}}{${a.d}}`;
}
/** A fraction whenever the value is not a whole number (for 9/8-style multiples). */
export function texFrac(a: Fr): string {
  if (a.n < 0n) return `-${texFrac(neg(a))}`;
  return isInt(a) ? tex(a) : `\\frac{${a.n}}{${a.d}}`;
}
export const m = (s: string) => `$${s}$`;
export const pct = (a: Fr): string => { const p = plain(a, false); if (p === null) throw new Error("non-terminating percentage"); return `${p}%`; };

/* ------------------------------------------------------------------ language helpers */
export function L<T>(lang: Lang, en: T, hi: T, pa: T): T { return lang === "en" ? en : lang === "hi" ? hi : pa; }

export type Unit = "y" | "m" | "d";
function unitWord(lang: Lang, u: Unit, n: Fr): string {
  const one = eq(n, ONE);
  const w = u === "y" ? L(lang, one ? "year" : "years", "वर्ष", "ਸਾਲ")
    : u === "m" ? L(lang, one ? "month" : "months", one ? "महीना" : "महीने", one ? "ਮਹੀਨਾ" : "ਮਹੀਨੇ")
      : L(lang, one ? "day" : "days", "दिन", "ਦਿਨ");
  return `${plain(n, false)} ${w}`;
}
/** "3 years 6 months" in the question's language; `years` may be whole or fractional. */
export function durationWords(years: Fr, lang: Lang, as: Unit = "y"): string {
  if (as === "d") return unitWord(lang, "d", mul(years, fr(365)));
  const months = mul(years, fr(12));
  if (isInt(years)) return unitWord(lang, "y", years);
  if (isInt(months) && months.n >= 12n) {
    const y = fr(months.n / 12n), mm = fr(months.n % 12n);
    return isZero(mm) ? unitWord(lang, "y", y) : `${unitWord(lang, "y", y)} ${unitWord(lang, "m", mm)}`;
  }
  if (dec(months, 3) !== null) return unitWord(lang, "m", months);
  return `${plain(years, false) ?? tex(years)} ${L(lang, "years", "वर्ष", "ਸਾਲ")}`;
}

/* ------------------------------------------------------------------ exact roots */
function iroot(n: bigint, k: number): bigint | null {
  if (n < 0n) return null;
  if (n < 2n) return n;
  let lo = 0n, hi = 1n;
  while (hi ** BigInt(k) <= n) hi *= 2n;
  while (lo < hi) {
    const mid = (lo + hi + 1n) / 2n;
    if (mid ** BigInt(k) <= n) lo = mid; else hi = mid - 1n;
  }
  return lo ** BigInt(k) === n ? lo : null;
}
/** The exact k-th root of a non-negative fraction, or null when it is not rational. */
export function rootFr(a: Fr, k: number): Fr | null {
  const n = iroot(a.n, k), d = iroot(a.d, k);
  return n === null || d === null ? null : fr(n, d);
}
/** Round to a number of decimal places (half up). */
export function roundTo(a: Fr, places: number): Fr {
  const scale = 10n ** BigInt(places);
  const scaled = a.n * scale;
  let q = scaled / a.d;
  const rem = scaled - q * a.d;
  if (rem * 2n >= a.d) q += 1n;
  return fr(q, scale);
}
