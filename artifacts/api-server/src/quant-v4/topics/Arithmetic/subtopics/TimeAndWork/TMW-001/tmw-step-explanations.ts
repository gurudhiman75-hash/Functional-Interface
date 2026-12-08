/**
 * Step-by-step explanations for TMW-CP-001 (basic rate × time = work) in
 * English, Hindi and Punjabi, built from each question's own numbers.
 *
 * Same policy as the TSD step explanations: every builder re-derives the
 * answer from the frozen parameters and returns null if it disagrees with the
 * frozen answer text, so the existing explanation is then kept unchanged.
 */
export type TmwLang = "en" | "hi" | "pa";

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("bad rational");
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const ONE = fr(1);
const HUNDRED = fr(100);

function parse(v: unknown): Fr {
  if (typeof v === "number") return fr(v);
  if (v && typeof v === "object") {
    const o = v as { numerator?: unknown; denominator?: unknown };
    return fr(Number(o.numerator), Number(o.denominator ?? 1));
  }
  throw new Error("bad rational");
}

/** Whole numbers stay plain; fractions use the same \(\frac{}{}\) style as the questions' answers. */
function F(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  const r = Math.abs(a.n) - Math.abs(w) * a.d;
  return w === 0 ? `\\(\\frac{${a.n}}{${a.d}}\\)` : `\\(${w}\\frac{${r}}{${a.d}}\\)`;
}
/** improper fraction, for multipliers such as 5/4 */
function Fi(a: Fr): string {
  return a.d === 1 ? String(a.n) : `\\(\\frac{${a.n}}{${a.d}}\\)`;
}
/** fraction of the work → percent, e.g. 1/3 → \(33\frac{1}{3}\%\) */
function P(a: Fr): string {
  const p = mul(a, HUNDRED);
  if (p.d === 1) return `${p.n}%`;
  const w = Math.trunc(p.n / p.d);
  const r = p.n - w * p.d;
  return w === 0 ? `\\(\\frac{${p.n}}{${p.d}}\\%\\)` : `\\(${w}\\frac{${r}}{${p.d}}\\%\\)`;
}

const UNITS = {
  day: { en: ["day", "days"], hi: ["दिन", "दिन"], pa: ["ਦਿਨ", "ਦਿਨ"] },
  hour: { en: ["hour", "hours"], hi: ["घंटा", "घंटे"], pa: ["ਘੰਟਾ", "ਘੰਟੇ"] },
} as const;
/** forms before a postposition (में / ਵਿੱਚ): "1 घंटे में", "20 दिनों में", "8 ਘੰਟਿਆਂ ਵਿੱਚ" */
const OBLIQUE = {
  day: { en: ["day", "days"], hi: ["दिन", "दिनों"], pa: ["ਦਿਨ", "ਦਿਨਾਂ"] },
  hour: { en: ["hour", "hours"], hi: ["घंटे", "घंटों"], pa: ["ਘੰਟੇ", "ਘੰਟਿਆਂ"] },
} as const;
type UnitKey = keyof typeof UNITS;

const tokens = (s: string) => (s.match(/\d+/gu) ?? []).join(",");

type Pick = (en: string, hi: string, pa: string) => string;
export interface TmwStepResult { lines: string[]; answer: string }
interface Ctx {
  t: Pick;
  /** "10 days" / "10 दिन" */
  dur: (a: Fr) => string;
  /** same, in the oblique case used before में / ਵਿੱਚ */
  durO: (a: Fr) => string;
  /** "day" / "दिन" (singular, for "per day", "one day") */
  u1: string;
}
type Builder = (p: Record<string, unknown>, c: Ctx) => TmwStepResult | null;

/** Work done when the whole job takes T (rate = 1/T) and the worker works for t. */
function fractionDone(p: Record<string, unknown>, c: Ctx) {
  const rate = parse(p.rate), time = parse(p.time);
  const T = div(ONE, rate);
  const done = mul(rate, time);
  if (done.n > done.d) return null;
  const { t, dur, durO, u1 } = c;
  return {
    T, time, rate, done,
    lines: [
      t(`Take the whole work as 1. It is finished in ${dur(T)}, so one ${u1}'s work = 1 ÷ ${F(T)} = ${F(rate)}.`,
        `पूरे काम को 1 मानें। यह ${durO(T)} में पूरा होता है, इसलिए एक ${u1} का काम = 1 ÷ ${F(T)} = ${F(rate)}।`,
        `ਪੂਰੇ ਕੰਮ ਨੂੰ 1 ਮੰਨੋ। ਇਹ ${durO(T)} ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕ ${u1} ਦਾ ਕੰਮ = 1 ÷ ${F(T)} = ${F(rate)}।`),
      t(`Work done in ${dur(time)} = ${F(rate)} × ${F(time)} = ${F(done)} of the work.`,
        `${durO(time)} में किया गया काम = ${F(rate)} × ${F(time)} = काम का ${F(done)} भाग।`,
        `${durO(time)} ਵਿੱਚ ਕੀਤਾ ਕੰਮ = ${F(rate)} × ${F(time)} = ਕੰਮ ਦਾ ${F(done)} ਹਿੱਸਾ।`),
    ],
  };
}

function rateChange(p: Record<string, unknown>, c: Ctx, sign: 1 | -1): TmwStepResult | null {
  const T = parse(p.originalTime), pct = parse(p.changePercent);
  const factor = sign === 1 ? add(ONE, div(pct, HUNDRED)) : sub(ONE, div(pct, HUNDRED));
  if (factor.n <= 0) return null;
  const newT = div(T, factor);
  const gap = sign === 1 ? sub(T, newT) : sub(newT, T);
  const { t, dur } = c;
  const op = sign === 1 ? "+" : "−";
  return {
    answer: dur(gap),
    lines: [
      t(`New rate = (1 ${op} ${F(pct)}/100) × old rate = ${Fi(factor)} × old rate.`,
        `नई दर = (1 ${op} ${F(pct)}/100) × पुरानी दर = ${Fi(factor)} × पुरानी दर।`,
        `ਨਵੀਂ ਦਰ = (1 ${op} ${F(pct)}/100) × ਪੁਰਾਣੀ ਦਰ = ${Fi(factor)} × ਪੁਰਾਣੀ ਦਰ।`),
      t(`For the same work, time is inversely proportional to rate: new time = ${F(T)} ÷ ${Fi(factor)} = ${dur(newT)}.`,
        `काम वही है, इसलिए समय दर के उल्टे अनुपात में बदलता है: नया समय = ${F(T)} ÷ ${Fi(factor)} = ${dur(newT)}।`,
        `ਕੰਮ ਉਹੀ ਹੈ, ਇਸ ਲਈ ਸਮਾਂ ਦਰ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ: ਨਵਾਂ ਸਮਾਂ = ${F(T)} ÷ ${Fi(factor)} = ${dur(newT)}।`),
      sign === 1
        ? t(`Time saved = ${F(T)} − ${F(newT)} = ${dur(gap)}.`,
          `बचा हुआ समय = ${F(T)} − ${F(newT)} = ${dur(gap)}।`,
          `ਬਚਿਆ ਸਮਾਂ = ${F(T)} − ${F(newT)} = ${dur(gap)}।`)
        : t(`Delay = ${F(newT)} − ${F(T)} = ${dur(gap)}.`,
          `देरी = ${F(newT)} − ${F(T)} = ${dur(gap)}।`,
          `ਦੇਰੀ = ${F(newT)} − ${F(T)} = ${dur(gap)}।`),
    ],
  };
}

const workFromRateAndTime: Builder = (p, { t, dur, durO, u1 }) => {
  const r = parse(p.rate), time = parse(p.time), w = mul(r, time);
  return {
    answer: F(w),
    lines: [
      t(`Work = rate × time. The rate is ${F(r)} per ${u1} and the time is ${dur(time)}.`,
        `काम = दर × समय। दर ${F(r)} प्रति ${u1} है और समय ${dur(time)} है।`,
        `ਕੰਮ = ਦਰ × ਸਮਾਂ। ਦਰ ${F(r)} ਪ੍ਰਤੀ ${u1} ਹੈ ਅਤੇ ਸਮਾਂ ${dur(time)} ਹੈ।`),
      t(`Total output = ${F(r)} × ${F(time)} = ${F(w)}.`,
        `कुल उत्पादन = ${F(r)} × ${F(time)} = ${F(w)}।`,
        `ਕੁੱਲ ਉਤਪਾਦਨ = ${F(r)} × ${F(time)} = ${F(w)}।`),
    ],
  };
};

const BUILDERS: Record<string, Builder> = {
  findWorkFromRateAndTime: workFromRateAndTime,
  findOutputFromUnitRateAndTime: workFromRateAndTime,

  findRateFromWorkAndTime: (p, { t, dur, durO, u1 }) => {
    const w = parse(p.totalWork), time = parse(p.time), r = div(w, time);
    return {
      answer: F(r),
      lines: [
        t(`Rate = work ÷ time. The work is ${F(w)} and it takes ${dur(time)}.`,
          `दर = काम ÷ समय। काम ${F(w)} है और इसमें ${dur(time)} लगते हैं।`,
          `ਦਰ = ਕੰਮ ÷ ਸਮਾਂ। ਕੰਮ ${F(w)} ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ${dur(time)} ਲੱਗਦੇ ਹਨ।`),
        t(`Output per ${u1} = ${F(w)} ÷ ${F(time)} = ${F(r)}.`,
          `प्रति ${u1} उत्पादन = ${F(w)} ÷ ${F(time)} = ${F(r)}।`,
          `ਪ੍ਰਤੀ ${u1} ਉਤਪਾਦਨ = ${F(w)} ÷ ${F(time)} = ${F(r)}।`),
      ],
    };
  },

  findRequiredRateForTargetCompletion: (p, { t, dur, durO, u1 }) => {
    const w = parse(p.totalWork), time = parse(p.time), r = div(w, time);
    return {
      answer: F(r),
      lines: [
        t(`To finish ${F(w)} in ${dur(time)}, the same amount must be done every ${u1}.`,
          `${F(w)} का काम ${durO(time)} में पूरा करने के लिए हर ${u1} बराबर काम करना होगा।`,
          `${F(w)} ਦਾ ਕੰਮ ${durO(time)} ਵਿੱਚ ਪੂਰਾ ਕਰਨ ਲਈ ਹਰ ${u1} ਬਰਾਬਰ ਕੰਮ ਕਰਨਾ ਪਵੇਗਾ।`),
        t(`Required rate = ${F(w)} ÷ ${F(time)} = ${F(r)} per ${u1}.`,
          `आवश्यक दर = ${F(w)} ÷ ${F(time)} = ${F(r)} प्रति ${u1}।`,
          `ਲੋੜੀਂਦੀ ਦਰ = ${F(w)} ÷ ${F(time)} = ${F(r)} ਪ੍ਰਤੀ ${u1}।`),
      ],
    };
  },

  findTimeFromWorkAndRate: (p, { t, dur, durO, u1 }) => {
    const w = parse(p.totalWork), r = parse(p.rate), time = div(w, r);
    return {
      answer: dur(time),
      lines: [
        t(`Time = work ÷ rate. The work is ${F(w)} and the rate is ${F(r)} per ${u1}.`,
          `समय = काम ÷ दर। काम ${F(w)} है और दर ${F(r)} प्रति ${u1} है।`,
          `ਸਮਾਂ = ਕੰਮ ÷ ਦਰ। ਕੰਮ ${F(w)} ਹੈ ਅਤੇ ਦਰ ${F(r)} ਪ੍ਰਤੀ ${u1} ਹੈ।`),
        t(`Time needed = ${F(w)} ÷ ${F(r)} = ${dur(time)}.`,
          `लगने वाला समय = ${F(w)} ÷ ${F(r)} = ${dur(time)}।`,
          `ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ = ${F(w)} ÷ ${F(r)} = ${dur(time)}।`),
      ],
    };
  },

  findOneUnitWorkFromCompletionTime: (p, { t, dur, durO, u1 }) => {
    const r = parse(p.rate), T = div(ONE, r);
    return {
      answer: F(r),
      lines: [
        t(`Take the whole work as 1. It is finished in ${dur(T)}.`,
          `पूरे काम को 1 मानें। यह ${durO(T)} में पूरा होता है।`,
          `ਪੂਰੇ ਕੰਮ ਨੂੰ 1 ਮੰਨੋ। ਇਹ ${durO(T)} ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ।`),
        t(`One ${u1}'s work = 1 ÷ ${F(T)} = ${F(r)} of the work.`,
          `एक ${u1} का काम = 1 ÷ ${F(T)} = काम का ${F(r)} भाग।`,
          `ਇੱਕ ${u1} ਦਾ ਕੰਮ = 1 ÷ ${F(T)} = ਕੰਮ ਦਾ ${F(r)} ਹਿੱਸਾ।`),
      ],
    };
  },

  findCompletionTimeFromOneUnitWork: (p, { t, dur, durO, u1 }) => {
    const r = parse(p.rate), T = div(ONE, r);
    return {
      answer: dur(T),
      lines: [
        t(`${F(r)} of the work is done in one ${u1}, and the whole work is 1.`,
          `एक ${u1} में काम का ${F(r)} भाग होता है, और पूरा काम 1 है।`,
          `ਇੱਕ ${u1} ਵਿੱਚ ਕੰਮ ਦਾ ${F(r)} ਹਿੱਸਾ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਪੂਰਾ ਕੰਮ 1 ਹੈ।`),
        t(`Time for the whole work = 1 ÷ ${F(r)} = ${dur(T)}.`,
          `पूरे काम का समय = 1 ÷ ${F(r)} = ${dur(T)}।`,
          `ਪੂਰੇ ਕੰਮ ਦਾ ਸਮਾਂ = 1 ÷ ${F(r)} = ${dur(T)}।`),
      ],
    };
  },

  findFractionCompletedInGivenTime: (p, c) => {
    const x = fractionDone(p, c);
    return x && { answer: F(x.done), lines: x.lines };
  },

  findPercentCompletedInGivenTime: (p, c) => {
    const x = fractionDone(p, c);
    if (!x) return null;
    const { t } = c;
    return {
      answer: P(x.done),
      lines: [...x.lines,
        t(`As a percentage: ${F(x.done)} × 100 = ${P(x.done)}.`,
          `प्रतिशत में: ${F(x.done)} × 100 = ${P(x.done)}।`,
          `ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ: ${F(x.done)} × 100 = ${P(x.done)}।`)],
    };
  },

  findRemainingFractionAfterTime: (p, c) => {
    const x = fractionDone(p, c);
    if (!x) return null;
    const left = sub(ONE, x.done);
    const { t } = c;
    return {
      answer: F(left),
      lines: [...x.lines,
        t(`Work left = 1 − ${F(x.done)} = ${F(left)} of the work.`,
          `बचा हुआ काम = 1 − ${F(x.done)} = काम का ${F(left)} भाग।`,
          `ਬਾਕੀ ਕੰਮ = 1 − ${F(x.done)} = ਕੰਮ ਦਾ ${F(left)} ਹਿੱਸਾ।`)],
    };
  },

  findRemainingPercentAfterTime: (p, c) => {
    const x = fractionDone(p, c);
    if (!x) return null;
    const left = sub(ONE, x.done);
    const { t } = c;
    return {
      answer: P(left),
      lines: [...x.lines,
        t(`Work left = 1 − ${F(x.done)} = ${F(left)}, which is ${F(left)} × 100 = ${P(left)}.`,
          `बचा हुआ काम = 1 − ${F(x.done)} = ${F(left)}, यानी ${F(left)} × 100 = ${P(left)}।`,
          `ਬਾਕੀ ਕੰਮ = 1 − ${F(x.done)} = ${F(left)}, ਭਾਵ ${F(left)} × 100 = ${P(left)}।`)],
    };
  },

  findTimeForGivenFraction: (p, { t, dur, durO, u1 }) => {
    const r = parse(p.rate), f = parse(p.requestedFraction), T = div(ONE, r), time = div(f, r);
    return {
      answer: dur(time),
      lines: [
        t(`Take the whole work as 1. It is finished in ${dur(T)}, so one ${u1}'s work = ${F(r)}.`,
          `पूरे काम को 1 मानें। यह ${durO(T)} में पूरा होता है, इसलिए एक ${u1} का काम = ${F(r)}।`,
          `ਪੂਰੇ ਕੰਮ ਨੂੰ 1 ਮੰਨੋ। ਇਹ ${durO(T)} ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕ ${u1} ਦਾ ਕੰਮ = ${F(r)}।`),
        t(`Time for ${F(f)} of the work = ${F(f)} ÷ ${F(r)} = ${F(f)} × ${F(T)} = ${dur(time)}.`,
          `काम के ${F(f)} भाग का समय = ${F(f)} ÷ ${F(r)} = ${F(f)} × ${F(T)} = ${dur(time)}।`,
          `ਕੰਮ ਦੇ ${F(f)} ਹਿੱਸੇ ਦਾ ਸਮਾਂ = ${F(f)} ÷ ${F(r)} = ${F(f)} × ${F(T)} = ${dur(time)}।`),
      ],
    };
  },

  findTimeForGivenPercent: (p, { t, dur, durO }) => {
    const r = parse(p.rate), f = parse(p.requestedFraction), T = div(ONE, r), time = div(f, r);
    return {
      answer: dur(time),
      lines: [
        t(`${P(f)} of the work = ${F(mul(f, HUNDRED))} ÷ 100 = ${F(f)} of the work.`,
          `काम का ${P(f)} = ${F(mul(f, HUNDRED))} ÷ 100 = काम का ${F(f)} भाग।`,
          `ਕੰਮ ਦਾ ${P(f)} = ${F(mul(f, HUNDRED))} ÷ 100 = ਕੰਮ ਦਾ ${F(f)} ਹਿੱਸਾ।`),
        t(`The whole work takes ${dur(T)}, so ${F(f)} of it takes ${F(f)} × ${F(T)} = ${dur(time)}.`,
          `पूरे काम में ${dur(T)} लगते हैं, इसलिए उसके ${F(f)} भाग में ${F(f)} × ${F(T)} = ${dur(time)} लगेंगे।`,
          `ਪੂਰੇ ਕੰਮ ਵਿੱਚ ${dur(T)} ਲੱਗਦੇ ਹਨ, ਇਸ ਲਈ ਉਸਦੇ ${F(f)} ਹਿੱਸੇ ਵਿੱਚ ${F(f)} × ${F(T)} = ${dur(time)} ਲੱਗਣਗੇ।`),
      ],
    };
  },

  recoverWholeWorkFromPartAndFraction: (p, { t }) => {
    const part = parse(p.partWork), f = parse(p.requestedFraction), whole = div(part, f);
    return {
      answer: F(whole),
      lines: [
        t(`${F(part)} is ${F(f)} of the whole work, so whole work × ${F(f)} = ${F(part)}.`,
          `${F(part)} पूरे काम का ${F(f)} भाग है, इसलिए पूरा काम × ${F(f)} = ${F(part)}।`,
          `${F(part)} ਪੂਰੇ ਕੰਮ ਦਾ ${F(f)} ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਪੂਰਾ ਕੰਮ × ${F(f)} = ${F(part)}।`),
        t(`Whole work = ${F(part)} ÷ ${F(f)} = ${F(whole)}.`,
          `पूरा काम = ${F(part)} ÷ ${F(f)} = ${F(whole)}।`,
          `ਪੂਰਾ ਕੰਮ = ${F(part)} ÷ ${F(f)} = ${F(whole)}।`),
      ],
    };
  },

  recoverWholeTimeFromPartCompletion: (p, { t, dur, durO }) => {
    const part = parse(p.partTime), f = parse(p.requestedFraction), whole = div(part, f);
    return {
      answer: dur(whole),
      lines: [
        t(`${F(f)} of the work takes ${dur(part)}. At the same rate, time grows in the same proportion as the work.`,
          `काम का ${F(f)} भाग ${durO(part)} में होता है। दर वही रहे तो समय काम के अनुपात में बढ़ता है।`,
          `ਕੰਮ ਦਾ ${F(f)} ਹਿੱਸਾ ${durO(part)} ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ਦਰ ਉਹੀ ਰਹੇ ਤਾਂ ਸਮਾਂ ਕੰਮ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵਧਦਾ ਹੈ।`),
        t(`Time for the whole work = ${F(part)} ÷ ${F(f)} = ${dur(whole)}.`,
          `पूरे काम का समय = ${F(part)} ÷ ${F(f)} = ${dur(whole)}।`,
          `ਪੂਰੇ ਕੰਮ ਦਾ ਸਮਾਂ = ${F(part)} ÷ ${F(f)} = ${dur(whole)}।`),
      ],
    };
  },

  convertRateAcrossTimeUnits: (p, { t, dur, durO, u1 }) => {
    const w = parse(p.totalWork), from = parse(p.sourceDuration), to = parse(p.targetDuration);
    const r = div(w, from), out = mul(r, to);
    return {
      answer: F(out),
      lines: [
        t(`Rate = ${F(w)} ÷ ${F(from)} = ${F(r)} per ${u1}.`,
          `दर = ${F(w)} ÷ ${F(from)} = ${F(r)} प्रति ${u1}।`,
          `ਦਰ = ${F(w)} ÷ ${F(from)} = ${F(r)} ਪ੍ਰਤੀ ${u1}।`),
        t(`Output in ${dur(to)} = ${F(r)} × ${F(to)} = ${F(out)}.`,
          `${durO(to)} में उत्पादन = ${F(r)} × ${F(to)} = ${F(out)}।`,
          `${durO(to)} ਵਿੱਚ ਉਤਪਾਦਨ = ${F(r)} × ${F(to)} = ${F(out)}।`),
      ],
    };
  },

  compareWorkCompletedAtEqualTime: (p, { t, dur, durO, u1 }) => {
    const r1 = parse(p.rate), r2 = parse(p.secondaryRate), time = parse(p.time);
    const w1 = mul(r1, time), w2 = mul(r2, time), gap = sub(w1, w2);
    return {
      answer: F(gap),
      lines: [
        t(`In ${dur(time)} the first completes ${F(r1)} × ${F(time)} = ${F(w1)}, and the second completes ${F(r2)} × ${F(time)} = ${F(w2)}.`,
          `${durO(time)} में पहला ${F(r1)} × ${F(time)} = ${F(w1)} और दूसरा ${F(r2)} × ${F(time)} = ${F(w2)} पूरा करता है।`,
          `${durO(time)} ਵਿੱਚ ਪਹਿਲਾ ${F(r1)} × ${F(time)} = ${F(w1)} ਅਤੇ ਦੂਜਾ ${F(r2)} × ${F(time)} = ${F(w2)} ਪੂਰਾ ਕਰਦਾ ਹੈ।`),
        t(`Difference = ${F(w1)} − ${F(w2)} = ${F(gap)}. (Shortcut: (${F(r1)} − ${F(r2)}) × ${F(time)} = ${F(gap)}, since the first does ${F(sub(r1, r2))} more every ${u1}.)`,
          `अंतर = ${F(w1)} − ${F(w2)} = ${F(gap)}। (छोटा तरीका: (${F(r1)} − ${F(r2)}) × ${F(time)} = ${F(gap)}, क्योंकि पहला हर ${u1} ${F(sub(r1, r2))} अधिक करता है।)`,
          `ਅੰਤਰ = ${F(w1)} − ${F(w2)} = ${F(gap)}। (ਛੋਟਾ ਤਰੀਕਾ: (${F(r1)} − ${F(r2)}) × ${F(time)} = ${F(gap)}, ਕਿਉਂਕਿ ਪਹਿਲਾ ਹਰ ${u1} ${F(sub(r1, r2))} ਵੱਧ ਕਰਦਾ ਹੈ।)`),
      ],
    };
  },

  compareTimeForDifferentWorkAtSameRate: (p, { t, dur, durO, u1 }) => {
    const r = parse(p.rate), w1 = parse(p.totalWork), w2 = parse(p.secondaryWork);
    const t1 = div(w1, r), t2 = div(w2, r), gap = sub(t1, t2);
    return {
      answer: dur(gap),
      lines: [
        t(`At ${F(r)} per ${u1}: ${F(w1)} takes ${F(w1)} ÷ ${F(r)} = ${dur(t1)}, and ${F(w2)} takes ${F(w2)} ÷ ${F(r)} = ${dur(t2)}.`,
          `${F(r)} प्रति ${u1} की दर से: ${F(w1)} में ${F(w1)} ÷ ${F(r)} = ${dur(t1)} और ${F(w2)} में ${F(w2)} ÷ ${F(r)} = ${dur(t2)} लगते हैं।`,
          `${F(r)} ਪ੍ਰਤੀ ${u1} ਦੀ ਦਰ ਨਾਲ: ${F(w1)} ਵਿੱਚ ${F(w1)} ÷ ${F(r)} = ${dur(t1)} ਅਤੇ ${F(w2)} ਵਿੱਚ ${F(w2)} ÷ ${F(r)} = ${dur(t2)} ਲੱਗਦੇ ਹਨ।`),
        t(`Extra time = ${F(t1)} − ${F(t2)} = ${dur(gap)}.`,
          `अतिरिक्त समय = ${F(t1)} − ${F(t2)} = ${dur(gap)}।`,
          `ਵਾਧੂ ਸਮਾਂ = ${F(t1)} − ${F(t2)} = ${dur(gap)}।`),
      ],
    };
  },

  findDelayFromReducedUniformRate: (p, c) => rateChange(p, c, -1),
  findTimeSavedFromIncreasedUniformRate: (p, c) => rateChange(p, c, 1),
};

export const TMW_STEP_EXPLANATION_SOLVE_MODES: readonly string[] = Object.freeze(Object.keys(BUILDERS));

/**
 * Returns the step lines (ending with the answer line), or null when there is
 * no builder for this solve mode or the rebuilt answer disagrees with the
 * frozen answer text.
 */
export function buildTmwStepExplanation(
  solveMode: string,
  parameters: unknown,
  language: TmwLang,
  answerText: string,
): string[] | null {
  const builder = BUILDERS[solveMode];
  if (!builder || !parameters || typeof parameters !== "object") return null;
  const params = parameters as Record<string, unknown>;
  const unitKey = String(params.timeUnit ?? "") as UnitKey;
  const unit = UNITS[unitKey];
  if (!unit) return null;
  const t: Pick = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
  const words = unit[language];
  const dur = (a: Fr) => `${F(a)} ${a.n === a.d ? words[0] : words[1]}`;
  const durO = (a: Fr) => `${F(a)} ${OBLIQUE[unitKey][language][a.n === a.d ? 0 : 1]}`;
  try {
    const result = builder(params, { t, dur, durO, u1: words[0] });
    if (!result) return null;
    if (tokens(result.answer) !== tokens(answerText)) return null;
    const close = t(`Answer: ${answerText}.`, `उत्तर: ${answerText}।`, `ਉੱਤਰ: ${answerText}।`);
    return [...result.lines, close];
  } catch {
    return null;
  }
}
