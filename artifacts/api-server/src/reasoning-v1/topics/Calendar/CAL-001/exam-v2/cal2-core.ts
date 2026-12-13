// CAL-001 exam-v2 core: exact Gregorian arithmetic, names in three languages,
// seeded randomness and option helpers. Every value is an integer; nothing is
// approximated.

export type L = "en" | "hi" | "pa";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type Text = Record<L, string>;
export const tx = (en: string, hi: string, pa: string): Text => ({ en, hi, pa });
export const t = (l: L, en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);
export const LOCALE: Record<L, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };
export const MINUS = "−";

// ---------- weekdays (0 = Sunday) ----------
export const WEEKDAY: Record<L, readonly string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  hi: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
  pa: ["ਐਤਵਾਰ", "ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ"],
};
export const wd = (l: L, w: number) => WEEKDAY[l][mod7(w)]!;
/** Plural weekday for English counting ("Sundays"); Hindi and Punjabi use the singular. */
export const wdPlural = (l: L, w: number) => (l === "en" ? `${wd(l, w)}s` : wd(l, w));

export const MONTH: Record<L, readonly string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  pa: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"],
};
export const mon = (l: L, m: number) => MONTH[l][m - 1]!;

export const mod7 = (n: number) => ((n % 7) + 7) % 7;

// ---------- Gregorian ----------
export const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export const yearLength = (y: number) => (isLeap(y) ? 366 : 365);
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const monthLength = (y: number, m: number) => (m === 2 && isLeap(y) ? 29 : MONTH_DAYS[m - 1]!);

export type D = { y: number; m: number; d: number };
export const date = (y: number, m: number, d: number): D => ({ y, m, d });

/** Leap years from year 1 up to and including year y. */
export const leapsUpTo = (y: number) => Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);

/** Day number in the year (1 January = 1). */
export function dayOfYear(x: D): number {
  let n = x.d;
  for (let m = 1; m < x.m; m++) n += monthLength(x.y, m);
  return n;
}

/** Days since 1 January of year 1 (that day = 1). */
export function serial(x: D): number {
  const y = x.y - 1;
  return y * 365 + leapsUpTo(y) + dayOfYear(x);
}

export function fromSerial(n: number): D {
  // year 1 starts at serial 1; 400 years = 146097 days
  let y = 1 + 400 * Math.floor((n - 1) / 146097);
  let rest = n - serial(date(y, 1, 1));
  while (rest >= yearLength(y)) {
    rest -= yearLength(y);
    y++;
  }
  let m = 1;
  while (rest >= monthLength(y, m)) {
    rest -= monthLength(y, m);
    m++;
  }
  return date(y, m, rest + 1);
}

/** 1 January of year 1 was a Monday, so serial 1 is weekday 1. */
export const weekday = (x: D) => mod7(serial(x));
export const addDays = (x: D, k: number) => fromSerial(serial(x) + k);
export const diffDays = (a: D, b: D) => serial(b) - serial(a);
export const sameDate = (a: D, b: D) => a.y === b.y && a.m === b.m && a.d === b.d;

/** Odd days in years 1..y (complete years). */
export const oddDaysYears = (y: number) => mod7(y + leapsUpTo(y));

export function fmtDate(l: L, x: D, withYear = true): string {
  return withYear ? `${x.d} ${mon(l, x.m)} ${x.y}` : `${x.d} ${mon(l, x.m)}`;
}

// ---------- numbers ----------
export function ordinal(l: L, n: number): string {
  if (l === "hi") return `${n}वाँ`;
  if (l === "pa") return `${n}ਵਾਂ`;
  const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th";
  return `${n}${s}`;
}
/** Feminine ordinal used for "the 3rd Monday" in Hindi (तीसरा is masc; for वार we use masc). */
export function nth(l: L, n: number): string {
  const en = ["", "first", "second", "third", "fourth", "fifth"][n]!;
  const hi = ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ"][n]!;
  const pa = ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ"][n]!;
  return t(l, en, hi, pa);
}

export function joinList(items: readonly string[], l: L): string {
  const and = t(l, "and", "और", "ਅਤੇ");
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} ${and} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

export const stop = (l: L) => (l === "en" ? "." : "।");

// ---------- randomness ----------
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: string) {
  let a = hash(seed) || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));
  const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)]!;
  const shuffle = <T,>(xs: readonly T[]): T[] => {
    const out = [...xs];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  const chance = (p: number) => next() < p;
  return { next, int, pick, shuffle, chance };
}
export type R = ReturnType<typeof rng>;

/** A date in year y, chosen uniformly. */
export function randomDate(R: R, y: number, months?: readonly number[]): D {
  const m = months ? R.pick(months) : R.int(1, 12);
  return date(y, m, R.int(1, monthLength(y, m)));
}
