/**
 * CLK-001 exam-v2 core: exact fractions, seeded choices and the English, Hindi and Punjabi
 * wording shared by every Clock question form.
 *
 * All clock arithmetic is exact. Nothing is rounded or written as a decimal.
 */

export type Lang = "en" | "hi" | "pa";
export const LANGS: readonly Lang[] = ["en", "hi", "pa"];
export type Diff = "Easy" | "Medium" | "Hard";
export type Tri = Record<Lang, string>;

/* ------------------------------------------------------------------ */
/* Exact fractions                                                      */
/* ------------------------------------------------------------------ */

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

export class Frac {
  readonly n: number;
  readonly d: number;
  constructor(n: number, d = 1) {
    if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`Bad fraction ${n}/${d}`);
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) throw new Error("Fraction overflow");
    const g = gcd(n, d);
    const s = d < 0 ? -1 : 1;
    this.n = (s * n) / g;
    this.d = (s * d) / g;
  }
  static of(v: number | Frac): Frac {
    return v instanceof Frac ? v : new Frac(v, 1);
  }
  add(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.d + b.n * this.d, this.d * b.d);
  }
  sub(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.d - b.n * this.d, this.d * b.d);
  }
  mul(o: number | Frac): Frac {
    const b = Frac.of(o);
    return new Frac(this.n * b.n, this.d * b.d);
  }
  div(o: number | Frac): Frac {
    const b = Frac.of(o);
    if (b.n === 0) throw new Error("Division by zero");
    return new Frac(this.n * b.d, this.d * b.n);
  }
  abs(): Frac {
    return new Frac(Math.abs(this.n), this.d);
  }
  cmp(o: number | Frac): number {
    const b = Frac.of(o);
    return Math.sign(this.n * b.d - b.n * this.d);
  }
  eq(o: number | Frac): boolean {
    return this.cmp(o) === 0;
  }
  isInt(): boolean {
    return this.d === 1;
  }
  floor(): number {
    return Math.floor(this.n / this.d);
  }
  /** Mixed number such as "21 9/11", "7/11" or "35". */
  mixed(): string {
    if (this.n < 0) return "-" + this.abs().mixed();
    const whole = Math.floor(this.n / this.d);
    const rest = this.n - whole * this.d;
    if (rest === 0) return String(whole);
    return whole === 0 ? `${rest}/${this.d}` : `${whole} ${rest}/${this.d}`;
  }
  key(): string {
    return `${this.n}/${this.d}`;
  }
}

export const F = (n: number, d = 1) => new Frac(n, d);

/* ------------------------------------------------------------------ */
/* Seeded choices                                                       */
/* ------------------------------------------------------------------ */

export function hash32(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export class Rng {
  private s: number;
  constructor(seed: string) {
    this.s = hash32(seed) || 0x9e3779b9;
  }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(lo: number, hi: number): number {
    return lo + Math.floor(this.next() * (hi - lo + 1));
  }
  pick<T>(values: readonly T[]): T {
    if (!values.length) throw new Error("pick from empty list");
    return values[Math.floor(this.next() * values.length)]!;
  }
  shuffle<T>(values: readonly T[]): T[] {
    const out = [...values];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(this.next() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  }
}

/* ------------------------------------------------------------------ */
/* Answer values                                                        */
/* ------------------------------------------------------------------ */

/** One option value: a key for equality and its text in each language. */
export interface Val {
  key: string;
  t: Tri;
}

export const tri = (en: string, hi: string, pa: string): Tri => ({ en, hi, pa });
export const same = (text: string): Tri => ({ en: text, hi: text, pa: text });
export const val = (key: string, t: Tri): Val => ({ key, t });

export function deg(v: Frac): Val {
  return val("deg:" + v.key(), same(v.mixed() + "°"));
}

export function count(v: number, unit?: Tri): Val {
  if (!unit) return val("n:" + v, same(String(v)));
  return val("n:" + v, tri(`${v} ${unit.en}`, `${v} ${unit.hi}`, `${v} ${unit.pa}`));
}

export function plain(v: Frac): Val {
  return val("q:" + v.key(), same(v.mixed()));
}

/** "32 8/11 minutes" / "32 8/11 मिनट" / "32 8/11 ਮਿੰਟ". */
export function minutes(v: Frac): Val {
  const m = v.mixed();
  return val("min:" + v.key(), tri(`${m} ${v.eq(1) ? "minute" : "minutes"}`, `${m} मिनट`, `${m} ਮਿੰਟ`));
}

export function seconds(v: Frac): Val {
  const m = v.mixed();
  return val("sec:" + v.key(), tri(`${m} ${v.eq(1) ? "second" : "seconds"}`, `${m} सेकंड`, `${m} ਸਕਿੰਟ`));
}

/** Minutes written as "2 minutes 30 seconds" when the seconds are whole, otherwise "2 6/11 minutes". */
export function minSec(v: Frac): Val {
  const secs = v.mul(60);
  if (!secs.isInt()) return minutes(v);
  const total = secs.n;
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (s === 0) return minutes(F(m));
  if (m === 0) return val("min:" + v.key(), seconds(F(s)).t);
  return val(
    "min:" + v.key(),
    tri(
      `${m} ${m === 1 ? "minute" : "minutes"} ${s} ${s === 1 ? "second" : "seconds"}`,
      `${m} मिनट ${s} सेकंड`,
      `${m} ਮਿੰਟ ${s} ਸਕਿੰਟ`,
    ),
  );
}

/** Whole hours and minutes, e.g. "2 hours 30 minutes". */
export function hoursMinutes(totalMinutes: Frac): Val {
  if (!totalMinutes.isInt()) return minutes(totalMinutes);
  const h = Math.floor(totalMinutes.n / 60);
  const m = totalMinutes.n % 60;
  const en = [h ? `${h} ${h === 1 ? "hour" : "hours"}` : "", m ? `${m} ${m === 1 ? "minute" : "minutes"}` : ""].filter(Boolean).join(" ");
  const hi = [h ? `${h} ${h === 1 ? "घंटा" : "घंटे"}` : "", m ? `${m} मिनट` : ""].filter(Boolean).join(" ");
  const pa = [h ? `${h} ${h === 1 ? "ਘੰਟਾ" : "ਘੰਟੇ"}` : "", m ? `${m} ਮਿੰਟ` : ""].filter(Boolean).join(" ");
  return val("min:" + totalMinutes.key(), tri(en || "0 minutes", hi || "0 मिनट", pa || "0 ਮਿੰਟ"));
}

export function daysVal(n: number): Val {
  return val("days:" + n, tri(`${n} ${n === 1 ? "day" : "days"}`, `${n} दिन`, `${n} ${n === 1 ? "ਦਿਨ" : "ਦਿਨਾਂ"}`));
}

export function hoursVal(n: Frac): Val {
  const m = n.mixed();
  return val("hr:" + n.key(), tri(`${m} ${n.eq(1) ? "hour" : "hours"}`, `${m} ${n.eq(1) ? "घंटा" : "घंटे"}`, `${m} ${n.eq(1) ? "ਘੰਟਾ" : "ਘੰਟੇ"}`));
}

/* ------------------------------------------------------------------ */
/* Dial times (no a.m./p.m.)                                            */
/* ------------------------------------------------------------------ */

export const dialHour = (h: number) => (((h % 12) + 12) % 12) || 12;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A time on the dial between H and H+1: "7:25" for whole minutes,
 * "21 9/11 minutes past 7" / "7 बजकर 21 9/11 मिनट" / "7 ਵੱਜ ਕੇ 21 9/11 ਮਿੰਟ" otherwise.
 */
export function dialTime(hour: number, minute: Frac, words = false): Val {
  const h = dialHour(hour);
  const key = `dial:${h}:${minute.key()}`;
  if (minute.isInt() && !words) return val(key, same(`${h}:${pad(minute.n)}`));
  const m = minute.mixed();
  if (minute.eq(0)) return val(key, tri(`${h} o'clock`, `${h} बजे`, `${h} ਵਜੇ`));
  return val(key, tri(`${m} ${minute.eq(1) ? "minute" : "minutes"} past ${h}`, `${h} बजकर ${m} मिनट`, `${h} ਵੱਜ ਕੇ ${m} ਮਿੰਟ`));
}

/** Dial time with seconds, e.g. "2:15:40". */
export function dialTimeSec(totalSeconds: number): Val {
  const t = ((totalSeconds % 43200) + 43200) % 43200;
  const h = dialHour(Math.floor(t / 3600));
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return val(`dials:${t}`, same(`${h}:${pad(m)}:${pad(s)}`));
}

/** "4 o'clock" style hour names used in "between 4 and 5 o'clock". */
export function hourWord(h: number): Tri {
  const x = dialHour(h);
  return tri(`${x}`, `${x}`, `${x}`);
}

/* ------------------------------------------------------------------ */
/* Wall-clock times with a.m./p.m. and weekday                          */
/* ------------------------------------------------------------------ */

export const WEEKDAYS: Record<Lang, readonly string[]> = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  hi: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
  pa: ["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ", "ਐਤਵਾਰ"],
};

function periodWord(hour24: number, lang: "hi" | "pa"): string {
  if (lang === "hi") {
    if (hour24 >= 4 && hour24 < 12) return "सुबह";
    if (hour24 >= 12 && hour24 < 16) return "दोपहर";
    if (hour24 >= 16 && hour24 < 20) return "शाम";
    return "रात";
  }
  if (hour24 >= 4 && hour24 < 12) return "ਸਵੇਰੇ";
  if (hour24 >= 12 && hour24 < 16) return "ਦੁਪਹਿਰ";
  if (hour24 >= 16 && hour24 < 20) return "ਸ਼ਾਮ";
  return "ਰਾਤ";
}

export interface WallOpts {
  /** Weekday index of day 0 (0 = Monday). When set, the weekday is named. */
  weekday0?: number;
  /** Show seconds even when they are zero. */
  showSeconds?: boolean;
}

/**
 * A moment counted in seconds from midnight at the start of day 0.
 * en "2:06 p.m.", "12 noon", "8:00 a.m. on Thursday"; hi "दोपहर 2:06 बजे", "गुरुवार को सुबह 8:00 बजे";
 * pa "ਦੁਪਹਿਰ 2:06 ਵਜੇ", "ਵੀਰਵਾਰ ਨੂੰ ਸਵੇਰੇ 8:00 ਵਜੇ".
 */
export function wall(totalSeconds: number, opts: WallOpts = {}): Val {
  if (!Number.isInteger(totalSeconds)) throw new Error("wall time must be whole seconds");
  const day = Math.floor(totalSeconds / 86400);
  const t = totalSeconds - day * 86400;
  const h24 = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const h12 = dialHour(h24);
  const clock = s || opts.showSeconds ? `${h12}:${pad(m)}:${pad(s)}` : `${h12}:${pad(m)}`;
  let en: string;
  let hi: string;
  let pa: string;
  if (t === 12 * 3600 && !opts.showSeconds) {
    en = "12 noon";
    hi = "दोपहर 12 बजे";
    pa = "ਦੁਪਹਿਰ 12 ਵਜੇ";
  } else if (t === 0 && !opts.showSeconds) {
    en = "12 midnight";
    hi = "रात 12 बजे";
    pa = "ਰਾਤ 12 ਵਜੇ";
  } else {
    en = `${clock} ${h24 < 12 ? "a.m." : "p.m."}`;
    hi = `${periodWord(h24, "hi")} ${clock} बजे`;
    pa = `${periodWord(h24, "pa")} ${clock} ਵਜੇ`;
  }
  if (opts.weekday0 !== undefined) {
    const wd = (((opts.weekday0 + day) % 7) + 7) % 7;
    en = `${en} on ${WEEKDAYS.en[wd]}`;
    hi = `${WEEKDAYS.hi[wd]} को ${hi}`;
    pa = `${WEEKDAYS.pa[wd]} ਨੂੰ ${pa}`;
  }
  return val(`wall:${totalSeconds}:${opts.weekday0 ?? "x"}`, tri(en, hi, pa));
}

/* ------------------------------------------------------------------ */
/* Ordinals                                                             */
/* ------------------------------------------------------------------ */

export function ordinalEn(n: number): string {
  const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th";
  return n + s;
}

const HI_ORD_F = ["", "पहली", "दूसरी", "तीसरी", "चौथी", "पाँचवीं", "छठी", "सातवीं", "आठवीं", "नौवीं", "दसवीं"];
const PA_ORD_F = ["", "ਪਹਿਲੀ", "ਦੂਜੀ", "ਤੀਜੀ", "ਚੌਥੀ", "ਪੰਜਵੀਂ", "ਛੇਵੀਂ", "ਸੱਤਵੀਂ", "ਅੱਠਵੀਂ", "ਨੌਵੀਂ", "ਦਸਵੀਂ"];
const HI_ORD_M = ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें"];
const PA_ORD_M = ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ"];

/** Feminine ordinal for "बार/ਵਾਰ" (time, occasion). */
export function ordTimes(n: number): Tri {
  return tri(ordinalEn(n), HI_ORD_F[n] ?? `${n}वीं`, PA_ORD_F[n] ?? `${n}ਵੀਂ`);
}

/** Oblique masculine ordinal for "दिन/ਦਿਨ" (day). */
export function ordDay(n: number): Tri {
  return tri(ordinalEn(n), HI_ORD_M[n] ?? `${n}वें`, PA_ORD_M[n] ?? `${n}ਵੇਂ`);
}

/* ------------------------------------------------------------------ */
/* Hand-angle arithmetic (the exam formula)                             */
/* ------------------------------------------------------------------ */

/** Raw |30H − 11M/2| for H:M (H on the dial, M may be fractional). */
export function rawTheta(hour: number, minute: Frac): Frac {
  return F(30 * (dialHour(hour) % 12)).sub(minute.mul(F(11, 2))).abs();
}

/** Smaller angle between the hands at H:M. */
export function smallerAngle(hour: number, minute: Frac): Frac {
  const raw = rawTheta(hour, minute);
  const r = F(raw.n % (360 * raw.d), raw.d);
  return r.cmp(180) > 0 ? F(360).sub(r) : r;
}
