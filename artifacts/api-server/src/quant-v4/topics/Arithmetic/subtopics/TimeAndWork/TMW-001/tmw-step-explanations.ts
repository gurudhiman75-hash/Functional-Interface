/**
 * Step-by-step explanations for TMW-CP-001 (basic rate × time = work) and
 * TMW-CP-002 (combined work, LCM total-units method) and TMW-CP-003
 * (efficiency) in English, Hindi and Punjabi, built from each question's own numbers.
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

/* ------------------------------------------------------------------------ */
/* TMW-CP-002: combined work, solved with the LCM (total units) method       */
/* ------------------------------------------------------------------------ */

const lcmInt = (a: number, b: number) => (a / gcd(a, b)) * b;
/** smallest total work that every given time divides into a whole number of units */
function lcmFr(list: Fr[]): Fr {
  let n = list[0]!.n, d = list[0]!.d;
  for (const x of list.slice(1)) { n = lcmInt(n, x.n); d = gcd(d, x.d); }
  return fr(n, d);
}
const LETTERS = ["A", "B", "C", "D", "E"];
const list = (xs: string[]) => xs.join(", ");
const plus = (xs: Fr[]) => xs.map(F).join(" + ");
const sum = (xs: Fr[]) => xs.reduce((a, b) => add(a, b), fr(0));
const frList = (v: unknown): Fr[] => (Array.isArray(v) ? v.map(parse) : []);

/** "Let the total work = LCM(15, 20) = 60 units." in three languages */
function totalLine(t: Pick, times: Fr[], L: Fr): string {
  const ts = list(times.map(F));
  return t(`Let the total work = LCM of ${ts} = ${F(L)} units.`,
    `कुल काम = ${ts} का ल.स.प. = ${F(L)} इकाई मान लें।`,
    `ਕੁੱਲ ਕੰਮ = ${ts} ਦਾ ਲ.ਸ.ਵ. = ${F(L)} ਇਕਾਈਆਂ ਮੰਨ ਲਓ।`);
}
/** "One day's work: A = 60 ÷ 15 = 4, B = 60 ÷ 20 = 3 units." */
function perLine(t: Pick, u1: string, names: string[], times: Fr[], L: Fr): string {
  const parts = names.map((name, i) => `${name} = ${F(L)} ÷ ${F(times[i]!)} = ${F(div(L, times[i]!))}`);
  return t(`One ${u1}'s work: ${list(parts)} units.`,
    `एक ${u1} का काम: ${list(parts)} इकाई।`,
    `ਇੱਕ ${u1} ਦਾ ਕੰਮ: ${list(parts)} ਇਕਾਈਆਂ।`);
}

const CP002_BUILDERS: Record<string, Builder> = {
  findCombinedTimeFromIndividualTimes: (p, { t, dur, u1 }) => {
    const times = frList(p.individualTimes);
    if (times.length < 2) return null;
    const L = lcmFr(times), per = times.map((x) => div(L, x)), all = sum(per), T = div(L, all);
    const names = LETTERS.slice(0, times.length);
    return {
      answer: dur(T),
      lines: [
        totalLine(t, times, L),
        perLine(t, u1, names, times, L),
        t(`Working together they do ${plus(per)} = ${F(all)} units per ${u1}.`,
          `सब मिलकर प्रति ${u1} ${plus(per)} = ${F(all)} इकाई काम करते हैं।`,
          `ਸਾਰੇ ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ${plus(per)} = ${F(all)} ਇਕਾਈਆਂ ਕੰਮ ਕਰਦੇ ਹਨ।`),
        t(`Time = ${F(L)} ÷ ${F(all)} = ${dur(T)}.`,
          `समय = ${F(L)} ÷ ${F(all)} = ${dur(T)}।`,
          `ਸਮਾਂ = ${F(L)} ÷ ${F(all)} = ${dur(T)}।`),
      ],
    };
  },

  findCombinedWorkInGivenTime: (p, { t, dur, durO, u1 }) => {
    const times = frList(p.individualTimes), days = parse(p.duration);
    if (times.length < 2) return null;
    const L = lcmFr(times), per = times.map((x) => div(L, x)), all = sum(per);
    const done = mul(all, days), frac = div(done, L);
    const names = LETTERS.slice(0, times.length);
    return {
      answer: F(frac),
      lines: [
        totalLine(t, times, L),
        perLine(t, u1, names, times, L),
        t(`Together: ${plus(per)} = ${F(all)} units per ${u1}, so in ${dur(days)} they do ${F(all)} × ${F(days)} = ${F(done)} units.`,
          `मिलकर: ${plus(per)} = ${F(all)} इकाई प्रति ${u1}, इसलिए ${durO(days)} में ${F(all)} × ${F(days)} = ${F(done)} इकाई काम होगा।`,
          `ਮਿਲ ਕੇ: ${plus(per)} = ${F(all)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${u1}, ਇਸ ਲਈ ${durO(days)} ਵਿੱਚ ${F(all)} × ${F(days)} = ${F(done)} ਇਕਾਈਆਂ ਕੰਮ ਹੋਵੇਗਾ।`),
        t(`Fraction completed = ${F(done)} ÷ ${F(L)} = ${F(frac)} of the work.`,
          `पूरा हुआ भाग = ${F(done)} ÷ ${F(L)} = काम का ${F(frac)} भाग।`,
          `ਪੂਰਾ ਹੋਇਆ ਹਿੱਸਾ = ${F(done)} ÷ ${F(L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ।`),
      ],
    };
  },

  findMissingIndividualTimeFromCombinedAndKnownTimes: (p, { t, dur, durO, u1 }) => {
    const times = frList(p.individualTimes), target = Number(p.targetAgentIndex), T = parse(p.combinedTime);
    if (!(target >= 0 && target < times.length)) return null;
    const names = LETTERS.slice(0, times.length);
    const knownIdx = times.map((_, i) => i).filter((i) => i !== target);
    const known = knownIdx.map((i) => times[i]!), kNames = knownIdx.map((i) => names[i]!);
    const L = lcmFr([...known, T]), all = div(L, T), kPer = known.map((x) => div(L, x));
    const miss = sub(all, sum(kPer));
    if (miss.n <= 0) return null;
    const res = div(L, miss), who = names[target]!;
    return {
      answer: dur(res),
      lines: [
        totalLine(t, [...known, T], L),
        t(`All together do ${F(L)} ÷ ${F(T)} = ${F(all)} units per ${u1}. ${perLine(t, u1, kNames, known, L)}`,
          `सब मिलकर प्रति ${u1} ${F(L)} ÷ ${F(T)} = ${F(all)} इकाई करते हैं। ${perLine(t, u1, kNames, known, L)}`,
          `ਸਾਰੇ ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ${F(L)} ÷ ${F(T)} = ${F(all)} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ। ${perLine(t, u1, kNames, known, L)}`),
        t(`${who}'s work per ${u1} = ${F(all)} − (${plus(kPer)}) = ${F(miss)} units.`,
          `${who} का प्रति ${u1} काम = ${F(all)} − (${plus(kPer)}) = ${F(miss)} इकाई।`,
          `${who} ਦਾ ਪ੍ਰਤੀ ${u1} ਕੰਮ = ${F(all)} − (${plus(kPer)}) = ${F(miss)} ਇਕਾਈਆਂ।`),
        t(`${who} alone takes ${F(L)} ÷ ${F(miss)} = ${dur(res)}.`,
          `${who} अकेले ${F(L)} ÷ ${F(miss)} = ${durO(res)} में काम पूरा करेगा।`,
          `${who} ਇਕੱਲਾ ${F(L)} ÷ ${F(miss)} = ${durO(res)} ਵਿੱਚ ਕੰਮ ਪੂਰਾ ਕਰੇਗਾ।`),
      ],
    };
  },

  findAllTogetherTimeFromPairwiseTimes: (p, c) => pairwise(p, c, null),
  findIndividualTimeFromPairwiseTimes: (p, c) => pairwise(p, c, Number(p.targetAgentIndex)),

  findPairTimeFromAllTogetherAndThirdTime: (p, { t, dur, u1 }) => {
    const T = parse(p.combinedTime), third = parse(p.thirdTime);
    const L = lcmFr([T, third]), all = div(L, T), cPer = div(L, third), ab = sub(all, cPer);
    if (ab.n <= 0) return null;
    const res = div(L, ab);
    return {
      answer: dur(res),
      lines: [
        totalLine(t, [T, third], L),
        t(`A, B and C together do ${F(L)} ÷ ${F(T)} = ${F(all)} units per ${u1}; C alone does ${F(L)} ÷ ${F(third)} = ${F(cPer)}.`,
          `A, B और C मिलकर प्रति ${u1} ${F(L)} ÷ ${F(T)} = ${F(all)} इकाई करते हैं; C अकेले ${F(L)} ÷ ${F(third)} = ${F(cPer)} इकाई करता है।`,
          `A, B ਅਤੇ C ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ${F(L)} ÷ ${F(T)} = ${F(all)} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ; C ਇਕੱਲਾ ${F(L)} ÷ ${F(third)} = ${F(cPer)} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ।`),
        t(`A and B together do ${F(all)} − ${F(cPer)} = ${F(ab)} units per ${u1}, so they take ${F(L)} ÷ ${F(ab)} = ${dur(res)}.`,
          `A और B मिलकर प्रति ${u1} ${F(all)} − ${F(cPer)} = ${F(ab)} इकाई करते हैं, इसलिए समय = ${F(L)} ÷ ${F(ab)} = ${dur(res)}।`,
          `A ਅਤੇ B ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ${F(all)} − ${F(cPer)} = ${F(ab)} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਸਮਾਂ = ${F(L)} ÷ ${F(ab)} = ${dur(res)}।`),
      ],
    };
  },

  findNetTimeWithDestructiveAgent: (p, { t, dur, u1 }) => {
    const times = frList(p.individualTimes), D = parse(p.destructiveTime);
    const L = lcmFr([...times, D]), per = times.map((x) => div(L, x)), undo = div(L, D);
    const net = sub(sum(per), undo);
    if (net.n <= 0) return null;
    const res = div(L, net), names = LETTERS.slice(0, times.length);
    return {
      answer: dur(res),
      lines: [
        totalLine(t, [...times, D], L),
        t(`${perLine(t, u1, names, times, L)} The rework undoes ${F(L)} ÷ ${F(D)} = ${F(undo)} units per ${u1}.`,
          `${perLine(t, u1, names, times, L)} दोबारा करने वाला काम प्रति ${u1} ${F(L)} ÷ ${F(D)} = ${F(undo)} इकाई घटाता है।`,
          `${perLine(t, u1, names, times, L)} ਦੁਬਾਰਾ ਕਰਨ ਵਾਲਾ ਕੰਮ ਪ੍ਰਤੀ ${u1} ${F(L)} ÷ ${F(D)} = ${F(undo)} ਇਕਾਈਆਂ ਘਟਾਉਂਦਾ ਹੈ।`),
        t(`Net work per ${u1} = ${plus(per)} − ${F(undo)} = ${F(net)} units, so time = ${F(L)} ÷ ${F(net)} = ${dur(res)}.`,
          `प्रति ${u1} शुद्ध काम = ${plus(per)} − ${F(undo)} = ${F(net)} इकाई, इसलिए समय = ${F(L)} ÷ ${F(net)} = ${dur(res)}।`,
          `ਪ੍ਰਤੀ ${u1} ਸ਼ੁੱਧ ਕੰਮ = ${plus(per)} − ${F(undo)} = ${F(net)} ਇਕਾਈਆਂ, ਇਸ ਲਈ ਸਮਾਂ = ${F(L)} ÷ ${F(net)} = ${dur(res)}।`),
      ],
    };
  },

  findDestructiveTimeFromPositiveAndNetTimes: (p, { t, dur, u1 }) => {
    const times = frList(p.individualTimes), N = parse(p.netTime);
    const L = lcmFr([...times, N]), per = times.map((x) => div(L, x)), net = div(L, N);
    const undo = sub(sum(per), net);
    if (undo.n <= 0) return null;
    const res = div(L, undo), names = LETTERS.slice(0, times.length);
    return {
      answer: dur(res),
      lines: [
        totalLine(t, [...times, N], L),
        t(`${perLine(t, u1, names, times, L)} With the rework, the net work is ${F(L)} ÷ ${F(N)} = ${F(net)} units per ${u1}.`,
          `${perLine(t, u1, names, times, L)} दोबारा काम के साथ शुद्ध काम प्रति ${u1} ${F(L)} ÷ ${F(N)} = ${F(net)} इकाई है।`,
          `${perLine(t, u1, names, times, L)} ਦੁਬਾਰਾ ਕੰਮ ਸਮੇਤ ਸ਼ੁੱਧ ਕੰਮ ਪ੍ਰਤੀ ${u1} ${F(L)} ÷ ${F(N)} = ${F(net)} ਇਕਾਈਆਂ ਹੈ।`),
        t(`The rework undoes (${plus(per)}) − ${F(net)} = ${F(undo)} units per ${u1}, so it would undo the whole work in ${F(L)} ÷ ${F(undo)} = ${dur(res)}.`,
          `दोबारा काम प्रति ${u1} (${plus(per)}) − ${F(net)} = ${F(undo)} इकाई घटाता है, इसलिए पूरा काम मिटाने का समय = ${F(L)} ÷ ${F(undo)} = ${dur(res)}।`,
          `ਦੁਬਾਰਾ ਕੰਮ ਪ੍ਰਤੀ ${u1} (${plus(per)}) − ${F(net)} = ${F(undo)} ਇਕਾਈਆਂ ਘਟਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਪੂਰਾ ਕੰਮ ਮਿਟਾਉਣ ਦਾ ਸਮਾਂ = ${F(L)} ÷ ${F(undo)} = ${dur(res)}।`),
      ],
    };
  },

  findConstructiveTimeFromNetKnownPositiveAndDestructiveTimes: (p, { t, dur, u1 }) => {
    const known = frList(p.knownPositiveTimes), D = parse(p.destructiveTime), N = parse(p.netTime);
    const all = frList(p.individualTimes), target = Number(p.targetAgentIndex);
    if (!(target >= 0 && target < all.length) || known.length !== all.length - 1) return null;
    const names = LETTERS.slice(0, all.length), who = names[target]!;
    const kNames = names.filter((_, i) => i !== target);
    const L = lcmFr([...known, D, N]), kPer = known.map((x) => div(L, x)), undo = div(L, D), net = div(L, N);
    const miss = add(sub(net, sum(kPer)), undo);
    if (miss.n <= 0) return null;
    const res = div(L, miss);
    return {
      answer: dur(res),
      lines: [
        totalLine(t, [...known, D, N], L),
        t(`${perLine(t, u1, kNames, known, L)} Rework undoes ${F(L)} ÷ ${F(D)} = ${F(undo)}; net work = ${F(L)} ÷ ${F(N)} = ${F(net)} units per ${u1}.`,
          `${perLine(t, u1, kNames, known, L)} दोबारा काम ${F(L)} ÷ ${F(D)} = ${F(undo)} इकाई घटाता है; शुद्ध काम = ${F(L)} ÷ ${F(N)} = ${F(net)} इकाई प्रति ${u1}।`,
          `${perLine(t, u1, kNames, known, L)} ਦੁਬਾਰਾ ਕੰਮ ${F(L)} ÷ ${F(D)} = ${F(undo)} ਇਕਾਈਆਂ ਘਟਾਉਂਦਾ ਹੈ; ਸ਼ੁੱਧ ਕੰਮ = ${F(L)} ÷ ${F(N)} = ${F(net)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${u1}।`),
        t(`${who}'s work per ${u1} = ${F(net)} − ${plus(kPer)} + ${F(undo)} = ${F(miss)} units (it must also cover the rework).`,
          `${who} का प्रति ${u1} काम = ${F(net)} − ${plus(kPer)} + ${F(undo)} = ${F(miss)} इकाई (दोबारा काम की भरपाई भी इसी से होती है)।`,
          `${who} ਦਾ ਪ੍ਰਤੀ ${u1} ਕੰਮ = ${F(net)} − ${plus(kPer)} + ${F(undo)} = ${F(miss)} ਇਕਾਈਆਂ (ਦੁਬਾਰਾ ਕੰਮ ਦੀ ਭਰਪਾਈ ਵੀ ਇਸੇ ਨਾਲ ਹੁੰਦੀ ਹੈ)।`),
        t(`${who} alone takes ${F(L)} ÷ ${F(miss)} = ${dur(res)}.`,
          `${who} को अकेले ${F(L)} ÷ ${F(miss)} = ${dur(res)} लगेंगे।`,
          `${who} ਨੂੰ ਇਕੱਲੇ ${F(L)} ÷ ${F(miss)} = ${dur(res)} ਲੱਗਣਗੇ।`),
      ],
    };
  },

  findIdenticalAgentCountFromSingleAndCombinedTime: (p, { t, dur }) => {
    const one = frList(p.individualTimes)[0], T = parse(p.combinedTime);
    if (!one) return null;
    const n = div(one, T);
    return {
      answer: F(n),
      lines: [
        t(`One of them needs ${dur(one)}. With n identical ones the time becomes ${F(one)} ÷ n.`,
          `एक को ${dur(one)} लगते हैं। n एक जैसों को ${F(one)} ÷ n समय लगेगा।`,
          `ਇੱਕ ਨੂੰ ${dur(one)} ਲੱਗਦੇ ਹਨ। n ਇੱਕੋ ਜਿਹਿਆਂ ਨੂੰ ${F(one)} ÷ n ਸਮਾਂ ਲੱਗੇਗਾ।`),
        t(`${F(one)} ÷ n = ${F(T)}, so n = ${F(one)} ÷ ${F(T)} = ${F(n)}.`,
          `${F(one)} ÷ n = ${F(T)}, इसलिए n = ${F(one)} ÷ ${F(T)} = ${F(n)}।`,
          `${F(one)} ÷ n = ${F(T)}, ਇਸ ਲਈ n = ${F(one)} ÷ ${F(T)} = ${F(n)}।`),
      ],
    };
  },

  findCombinedTimeFromIdenticalAgentCount: (p, { t, dur, u1 }) => {
    const one = frList(p.individualTimes)[0], n = parse(p.identicalAgentCount);
    if (!one) return null;
    const T = div(one, n);
    return {
      answer: dur(T),
      lines: [
        t(`One of them needs ${dur(one)}; ${F(n)} identical ones do ${F(n)} times as much work each ${u1}.`,
          `एक को ${dur(one)} लगते हैं; ${F(n)} एक जैसे हर ${u1} ${F(n)} गुना काम करते हैं।`,
          `ਇੱਕ ਨੂੰ ${dur(one)} ਲੱਗਦੇ ਹਨ; ${F(n)} ਇੱਕੋ ਜਿਹੇ ਹਰ ${u1} ${F(n)} ਗੁਣਾ ਕੰਮ ਕਰਦੇ ਹਨ।`),
        t(`Time = ${F(one)} ÷ ${F(n)} = ${dur(T)}.`,
          `समय = ${F(one)} ÷ ${F(n)} = ${dur(T)}।`,
          `ਸਮਾਂ = ${F(one)} ÷ ${F(n)} = ${dur(T)}।`),
      ],
    };
  },

  findCombinedOutputFromExplicitRates: (p, { t, dur, durO, u1 }) => {
    const rates = frList(p.explicitRates), h = parse(p.duration);
    if (rates.length < 2) return null;
    const all = sum(rates), out = mul(all, h);
    return {
      answer: F(out),
      lines: [
        t(`Working together, the output per ${u1} = ${plus(rates)} = ${F(all)}.`,
          `मिलकर प्रति ${u1} उत्पादन = ${plus(rates)} = ${F(all)}।`,
          `ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ਉਤਪਾਦਨ = ${plus(rates)} = ${F(all)}।`),
        t(`In ${dur(h)}: ${F(all)} × ${F(h)} = ${F(out)}.`,
          `${durO(h)} में: ${F(all)} × ${F(h)} = ${F(out)}।`,
          `${durO(h)} ਵਿੱਚ: ${F(all)} × ${F(h)} = ${F(out)}।`),
      ],
    };
  },

  findMissingRateFromSignedNetRate: (p, { t, u1 }) => {
    const signed = Array.isArray(p.signedKnownRates) ? p.signedKnownRates as { sign: number; rate: unknown }[] : [];
    if (!signed.length) return null;
    const terms = signed.map((s) => ({ sign: Number(s.sign) < 0 ? -1 : 1, r: parse(s.rate) }));
    const known = terms.reduce((a, x) => (x.sign > 0 ? add(a, x.r) : sub(a, x.r)), fr(0));
    const net = parse(p.netRate), negative = Number(p.missingRateSign) < 0;
    const miss = negative ? sub(known, net) : sub(net, known);
    if (miss.n <= 0) return null;
    const expr = terms.map((x, i) => (i === 0 ? (x.sign > 0 ? F(x.r) : `−${F(x.r)}`) : `${x.sign > 0 ? "+" : "−"} ${F(x.r)}`)).join(" ");
    return {
      answer: F(miss),
      lines: [
        t(`Known units together give ${expr} = ${F(known)} per ${u1}.`,
          `ज्ञात इकाइयाँ मिलकर प्रति ${u1} ${expr} = ${F(known)} देती हैं।`,
          `ਜਾਣੀਆਂ ਇਕਾਈਆਂ ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${u1} ${expr} = ${F(known)} ਦਿੰਦੀਆਂ ਹਨ।`),
        negative
          ? t(`The extra unit pulls this down to ${F(net)}, so its rate = ${F(known)} − ${F(net)} = ${F(miss)} per ${u1}.`,
            `अतिरिक्त इकाई इसे घटाकर ${F(net)} कर देती है, इसलिए उसकी दर = ${F(known)} − ${F(net)} = ${F(miss)} प्रति ${u1}।`,
            `ਵਾਧੂ ਇਕਾਈ ਇਸ ਨੂੰ ਘਟਾ ਕੇ ${F(net)} ਕਰ ਦਿੰਦੀ ਹੈ, ਇਸ ਲਈ ਉਸਦੀ ਦਰ = ${F(known)} − ${F(net)} = ${F(miss)} ਪ੍ਰਤੀ ${u1}।`)
          : t(`The extra unit raises this to ${F(net)}, so its rate = ${F(net)} − ${F(known)} = ${F(miss)} per ${u1}.`,
            `अतिरिक्त इकाई इसे बढ़ाकर ${F(net)} कर देती है, इसलिए उसकी दर = ${F(net)} − ${F(known)} = ${F(miss)} प्रति ${u1}।`,
            `ਵਾਧੂ ਇਕਾਈ ਇਸ ਨੂੰ ਵਧਾ ਕੇ ${F(net)} ਕਰ ਦਿੰਦੀ ਹੈ, ਇਸ ਲਈ ਉਸਦੀ ਦਰ = ${F(net)} − ${F(known)} = ${F(miss)} ਪ੍ਰਤੀ ${u1}।`),
      ],
    };
  },

  findCompletionTimeDifferenceBetweenTeams: (p, { t, dur, u1 }) => {
    const a = frList(p.teamATimes), b = frList(p.teamBTimes);
    if (a.length !== 2 || b.length !== 2) return null;
    const team = (xs: Fr[]) => {
      const L = lcmFr(xs), per = xs.map((x) => div(L, x)), all = sum(per);
      return { L, per, all, T: div(L, all) };
    };
    const A = team(a), B = team(b);
    const gap = A.T.n * B.T.d >= B.T.n * A.T.d ? sub(A.T, B.T) : sub(B.T, A.T);
    const [big, small] = A.T.n * B.T.d >= B.T.n * A.T.d ? [A.T, B.T] : [B.T, A.T];
    const line = (x: ReturnType<typeof team>, xs: Fr[], en: string, hi: string, pa: string) =>
      t(`${en}: total work = LCM of ${list(xs.map(F))} = ${F(x.L)} units; per ${u1} ${plus(x.per)} = ${F(x.all)}; time = ${F(x.L)} ÷ ${F(x.all)} = ${dur(x.T)}.`,
        `${hi}: कुल काम = ${list(xs.map(F))} का ल.स.प. = ${F(x.L)} इकाई; प्रति ${u1} ${plus(x.per)} = ${F(x.all)}; समय = ${F(x.L)} ÷ ${F(x.all)} = ${dur(x.T)}।`,
        `${pa}: ਕੁੱਲ ਕੰਮ = ${list(xs.map(F))} ਦਾ ਲ.ਸ.ਵ. = ${F(x.L)} ਇਕਾਈਆਂ; ਪ੍ਰਤੀ ${u1} ${plus(x.per)} = ${F(x.all)}; ਸਮਾਂ = ${F(x.L)} ÷ ${F(x.all)} = ${dur(x.T)}।`);
    return {
      answer: dur(gap),
      lines: [
        line(A, a, "First team", "पहली टीम", "ਪਹਿਲੀ ਟੀਮ"),
        line(B, b, "Second team", "दूसरी टीम", "ਦੂਜੀ ਟੀਮ"),
        t(`Difference = ${F(big)} − ${F(small)} = ${dur(gap)}.`,
          `अंतर = ${F(big)} − ${F(small)} = ${dur(gap)}।`,
          `ਅੰਤਰ = ${F(big)} − ${F(small)} = ${dur(gap)}।`),
      ],
    };
  },
};

/** pairwise times (A+B, B+C, C+A) → all three together, or one person alone */
function pairwise(p: Record<string, unknown>, { t, dur, u1 }: Ctx, target: number | null): TmwStepResult | null {
  const pw = p.pairwiseTimes as { ab?: unknown; bc?: unknown; ca?: unknown } | undefined;
  if (!pw) return null;
  const ab = parse(pw.ab), bc = parse(pw.bc), ca = parse(pw.ca);
  const L = lcmFr([ab, bc, ca]);
  const rAB = div(L, ab), rBC = div(L, bc), rCA = div(L, ca);
  const twice = add(add(rAB, rBC), rCA), all = div(twice, fr(2));
  const lines = [
    totalLine(t, [ab, bc, ca], L),
    t(`Per ${u1}: A + B = ${F(L)} ÷ ${F(ab)} = ${F(rAB)}, B + C = ${F(L)} ÷ ${F(bc)} = ${F(rBC)}, C + A = ${F(L)} ÷ ${F(ca)} = ${F(rCA)} units.`,
      `प्रति ${u1}: A + B = ${F(L)} ÷ ${F(ab)} = ${F(rAB)}, B + C = ${F(L)} ÷ ${F(bc)} = ${F(rBC)}, C + A = ${F(L)} ÷ ${F(ca)} = ${F(rCA)} इकाई।`,
      `ਪ੍ਰਤੀ ${u1}: A + B = ${F(L)} ÷ ${F(ab)} = ${F(rAB)}, B + C = ${F(L)} ÷ ${F(bc)} = ${F(rBC)}, C + A = ${F(L)} ÷ ${F(ca)} = ${F(rCA)} ਇਕਾਈਆਂ।`),
    t(`Adding the three pairs counts everyone twice: 2(A + B + C) = ${F(rAB)} + ${F(rBC)} + ${F(rCA)} = ${F(twice)}, so A + B + C = ${F(all)} units per ${u1}.`,
      `तीनों जोड़ों को जोड़ने पर हर व्यक्ति दो बार गिना जाता है: 2(A + B + C) = ${F(rAB)} + ${F(rBC)} + ${F(rCA)} = ${F(twice)}, इसलिए A + B + C = ${F(all)} इकाई प्रति ${u1}।`,
      `ਤਿੰਨਾਂ ਜੋੜਿਆਂ ਨੂੰ ਜੋੜਨ ਨਾਲ ਹਰ ਵਿਅਕਤੀ ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ: 2(A + B + C) = ${F(rAB)} + ${F(rBC)} + ${F(rCA)} = ${F(twice)}, ਇਸ ਲਈ A + B + C = ${F(all)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${u1}।`),
  ];
  if (target === null) {
    const T = div(L, all);
    lines.push(t(`All three together take ${F(L)} ÷ ${F(all)} = ${dur(T)}.`,
      `तीनों मिलकर ${F(L)} ÷ ${F(all)} = ${dur(T)} लेंगे।`,
      `ਤਿੰਨੇ ਮਿਲ ਕੇ ${F(L)} ÷ ${F(all)} = ${dur(T)} ਲੈਣਗੇ।`));
    return { answer: dur(T), lines };
  }
  const other = [rBC, rCA, rAB][target], pair = ["B + C", "C + A", "A + B"][target], who = LETTERS[target];
  if (!other || !pair || !who) return null;
  const one = sub(all, other);
  if (one.n <= 0) return null;
  const T = div(L, one);
  lines.push(t(`${who} = (A + B + C) − (${pair}) = ${F(all)} − ${F(other)} = ${F(one)} units per ${u1}, so ${who} alone takes ${F(L)} ÷ ${F(one)} = ${dur(T)}.`,
    `${who} = (A + B + C) − (${pair}) = ${F(all)} − ${F(other)} = ${F(one)} इकाई प्रति ${u1}, इसलिए ${who} को अकेले ${F(L)} ÷ ${F(one)} = ${dur(T)} लगेंगे।`,
    `${who} = (A + B + C) − (${pair}) = ${F(all)} − ${F(other)} = ${F(one)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${u1}, ਇਸ ਲਈ ${who} ਨੂੰ ਇਕੱਲੇ ${F(L)} ÷ ${F(one)} = ${dur(T)} ਲੱਗਣਗੇ।`));
  return { answer: dur(T), lines };
}

/* ------------------------------------------------------------------------ */
/* TMW-CP-003: efficiency. Same work → time is inversely proportional to     */
/* efficiency; same time → work is proportional to efficiency.               */
/* ------------------------------------------------------------------------ */

/** a/b as a reduced whole-number ratio "p:q" */
function R(a: Fr, b: Fr): string {
  const r = div(a, b);
  return `${r.n}:${r.d}`;
}
const pctOf = (x: Fr) => P(x); // x is a fraction of 1, shown as a percent
const INV = {
  en: "For the same work, time is inversely proportional to efficiency",
  hi: "समान काम के लिए समय, कार्यक्षमता के उल्टे अनुपात में होता है",
  pa: "ਇੱਕੋ ਕੰਮ ਲਈ ਸਮਾਂ, ਕਾਰਜਕੁਸ਼ਲਤਾ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ",
};

const CP003_BUILDERS: Record<string, Builder> = {
  findEfficiencyRatioFromEqualWorkTimes: (p, { t }) => {
    const tA = parse(p.timeA), tB = parse(p.timeB);
    return {
      answer: R(tB, tA),
      lines: [
        t(`${INV.en}, so A's efficiency : B's efficiency = B's time : A's time.`,
          `${INV.hi}, इसलिए A की कार्यक्षमता : B की कार्यक्षमता = B का समय : A का समय।`,
          `${INV.pa}, ਇਸ ਲਈ A ਦੀ ਕਾਰਜਕੁਸ਼ਲਤਾ : B ਦੀ ਕਾਰਜਕੁਸ਼ਲਤਾ = B ਦਾ ਸਮਾਂ : A ਦਾ ਸਮਾਂ।`),
        t(`Efficiency ratio = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}.`,
          `कार्यक्षमता अनुपात = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`),
      ],
    };
  },

  findTimeRatioFromEfficiencyRatio: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB);
    return {
      answer: R(eB, eA),
      lines: [
        t(`${INV.en}: the more efficient worker needs less time.`,
          `${INV.hi}: अधिक कुशल व्यक्ति को कम समय लगता है।`,
          `${INV.pa}: ਵੱਧ ਕੁਸ਼ਲ ਵਿਅਕਤੀ ਨੂੰ ਘੱਟ ਸਮਾਂ ਲੱਗਦਾ ਹੈ।`),
        t(`Efficiency ratio ${R(eA, eB)} → time ratio = ${R(eB, eA)} (turn the ratio around).`,
          `कार्यक्षमता अनुपात ${R(eA, eB)} → समय अनुपात = ${R(eB, eA)} (अनुपात उलट दें)।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ ${R(eA, eB)} → ਸਮਾਂ ਅਨੁਪਾਤ = ${R(eB, eA)} (ਅਨੁਪਾਤ ਉਲਟਾ ਦਿਓ)।`),
      ],
    };
  },

  findEfficiencyPercentMoreFromCompletionTimes: (p, { t }) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), r = div(tB, tA), more = sub(r, ONE);
    if (more.n <= 0) return null;
    return {
      answer: pctOf(more),
      lines: [
        t(`${INV.en}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}.`,
          `${INV.hi}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`,
          `${INV.pa}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`),
        t(`A does ${r.n - r.d} more for every ${r.d} that B does, so A is ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)} more efficient.`,
          `B के हर ${r.d} पर A ${r.n - r.d} अधिक करता है, इसलिए A ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)} अधिक कुशल है।`,
          `B ਦੇ ਹਰ ${r.d} ਉੱਤੇ A ${r.n - r.d} ਵੱਧ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ A ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)} ਵੱਧ ਕੁਸ਼ਲ ਹੈ।`),
      ],
    };
  },

  findEfficiencyPercentLessFromCompletionTimes: (p, { t }) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), r = div(tB, tA), less = sub(ONE, r);
    if (less.n <= 0) return null;
    return {
      answer: pctOf(less),
      lines: [
        t(`${INV.en}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}.`,
          `${INV.hi}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`,
          `${INV.pa}: A : B = ${F(tB)} : ${F(tA)} = ${R(tB, tA)}।`),
        t(`A does ${r.d - r.n} less for every ${r.d} that B does, so A is ${r.d - r.n}/${r.d} × 100 = ${pctOf(less)} less efficient (compare with B, the base).`,
          `B के हर ${r.d} पर A ${r.d - r.n} कम करता है, इसलिए A ${r.d - r.n}/${r.d} × 100 = ${pctOf(less)} कम कुशल है (तुलना B से, जो आधार है)।`,
          `B ਦੇ ਹਰ ${r.d} ਉੱਤੇ A ${r.d - r.n} ਘੱਟ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ A ${r.d - r.n}/${r.d} × 100 = ${pctOf(less)} ਘੱਟ ਕੁਸ਼ਲ ਹੈ (ਤੁਲਨਾ B ਨਾਲ, ਜੋ ਆਧਾਰ ਹੈ)।`),
      ],
    };
  },

  findFasterTimeFromSlowerTimeAndPercentMoreEfficient: (p, { t, dur }) => {
    const pc = parse(p.percentAOverB), tB = parse(p.timeB), k = add(ONE, div(pc, HUNDRED)), tA = div(tB, k);
    return {
      answer: dur(tA),
      lines: [
        t(`A is ${F(pc)}% more efficient, so A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}.`,
          `A ${F(pc)}% अधिक कुशल है, इसलिए A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}।`,
          `A ${F(pc)}% ਵੱਧ ਕੁਸ਼ਲ ਹੈ, ਇਸ ਲਈ A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}।`),
        t(`${INV.en}: A's time : B's time = ${R(ONE, k)}, so A's time = ${F(tB)} × ${Fi(div(ONE, k))} = ${dur(tA)}.`,
          `${INV.hi}: A का समय : B का समय = ${R(ONE, k)}, इसलिए A का समय = ${F(tB)} × ${Fi(div(ONE, k))} = ${dur(tA)}।`,
          `${INV.pa}: A ਦਾ ਸਮਾਂ : B ਦਾ ਸਮਾਂ = ${R(ONE, k)}, ਇਸ ਲਈ A ਦਾ ਸਮਾਂ = ${F(tB)} × ${Fi(div(ONE, k))} = ${dur(tA)}।`),
      ],
    };
  },

  findSlowerTimeFromFasterTimeAndPercentMoreEfficient: (p, { t, dur }) => {
    const pc = parse(p.percentAOverB), tA = parse(p.timeA), k = add(ONE, div(pc, HUNDRED)), tB = mul(tA, k);
    return {
      answer: dur(tB),
      lines: [
        t(`A is ${F(pc)}% more efficient, so A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}.`,
          `A ${F(pc)}% अधिक कुशल है, इसलिए A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}।`,
          `A ${F(pc)}% ਵੱਧ ਕੁਸ਼ਲ ਹੈ, ਇਸ ਲਈ A : B = (100 + ${F(pc)}) : 100 = ${R(k, ONE)}।`),
        t(`${INV.en}: B's time : A's time = ${R(k, ONE)}, so B's time = ${F(tA)} × ${Fi(k)} = ${dur(tB)}.`,
          `${INV.hi}: B का समय : A का समय = ${R(k, ONE)}, इसलिए B का समय = ${F(tA)} × ${Fi(k)} = ${dur(tB)}।`,
          `${INV.pa}: B ਦਾ ਸਮਾਂ : A ਦਾ ਸਮਾਂ = ${R(k, ONE)}, ਇਸ ਲਈ B ਦਾ ਸਮਾਂ = ${F(tA)} × ${Fi(k)} = ${dur(tB)}।`),
      ],
    };
  },

  findTimePercentLessFromEfficiencyPercentMore: (p, { t }) => {
    const pc = parse(p.percentAOverB), base = add(HUNDRED, pc), less = div(pc, base);
    return {
      answer: pctOf(less),
      lines: [
        t(`Efficiency A : B = ${F(base)} : 100, so time A : B = 100 : ${F(base)}.`,
          `कार्यक्षमता A : B = ${F(base)} : 100, इसलिए समय A : B = 100 : ${F(base)}।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ A : B = ${F(base)} : 100, ਇਸ ਲਈ ਸਮਾਂ A : B = 100 : ${F(base)}।`),
        t(`A saves ${F(pc)} out of B's ${F(base)}: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(less)} less time.`,
          `B के ${F(base)} में से A ${F(pc)} बचाता है: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(less)} कम समय।`,
          `B ਦੇ ${F(base)} ਵਿੱਚੋਂ A ${F(pc)} ਬਚਾਉਂਦਾ ਹੈ: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(less)} ਘੱਟ ਸਮਾਂ।`),
      ],
    };
  },

  findTimePercentMoreFromEfficiencyPercentLess: (p, { t }) => {
    const pc = parse(p.percentAOverB), base = sub(HUNDRED, pc);
    if (base.n <= 0) return null;
    const more = div(pc, base);
    return {
      answer: pctOf(more),
      lines: [
        t(`Efficiency A : B = ${F(base)} : 100, so time A : B = 100 : ${F(base)}.`,
          `कार्यक्षमता A : B = ${F(base)} : 100, इसलिए समय A : B = 100 : ${F(base)}।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ A : B = ${F(base)} : 100, ਇਸ ਲਈ ਸਮਾਂ A : B = 100 : ${F(base)}।`),
        t(`A takes ${F(pc)} more on B's base of ${F(base)}: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(more)} more time.`,
          `B के आधार ${F(base)} पर A को ${F(pc)} अधिक लगता है: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(more)} अधिक समय।`,
          `B ਦੇ ਆਧਾਰ ${F(base)} ਉੱਤੇ A ਨੂੰ ${F(pc)} ਵੱਧ ਲੱਗਦਾ ਹੈ: ${F(pc)} ÷ ${F(base)} × 100 = ${pctOf(more)} ਵੱਧ ਸਮਾਂ।`),
      ],
    };
  },

  findWorkRatioAtEqualTimeFromEfficiencyRatio: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB);
    return {
      answer: R(eA, eB),
      lines: [
        t(`In the same time, work done is proportional to efficiency.`,
          `समान समय में किया गया काम कार्यक्षमता के अनुपात में होता है।`,
          `ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਕੀਤਾ ਕੰਮ ਕਾਰਜਕੁਸ਼ਲਤਾ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ।`),
        t(`Work ratio = efficiency ratio = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}.`,
          `काम का अनुपात = कार्यक्षमता अनुपात = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}।`,
          `ਕੰਮ ਦਾ ਅਨੁਪਾਤ = ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}।`),
      ],
    };
  },

  findWorkRatioFromEfficiencyRatioAndUnequalTimes: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), dA = parse(p.durationA), dB = parse(p.durationB);
    const wA = mul(eA, dA), wB = mul(eB, dB);
    return {
      answer: R(wA, wB),
      lines: [
        t(`Work = efficiency × time.`, `काम = कार्यक्षमता × समय।`, `ਕੰਮ = ਕਾਰਜਕੁਸ਼ਲਤਾ × ਸਮਾਂ।`),
        t(`A : B = (${F(eA)} × ${F(dA)}) : (${F(eB)} × ${F(dB)}) = ${F(wA)} : ${F(wB)} = ${R(wA, wB)}.`,
          `A : B = (${F(eA)} × ${F(dA)}) : (${F(eB)} × ${F(dB)}) = ${F(wA)} : ${F(wB)} = ${R(wA, wB)}।`,
          `A : B = (${F(eA)} × ${F(dA)}) : (${F(eB)} × ${F(dB)}) = ${F(wA)} : ${F(wB)} = ${R(wA, wB)}।`),
      ],
    };
  },

  findTimeRatioForUnequalWorkAndEfficiencyRatio: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), wA = parse(p.workA), wB = parse(p.workB);
    const tA = div(wA, eA), tB = div(wB, eB);
    return {
      answer: R(tA, tB),
      lines: [
        t(`Time = work ÷ efficiency.`, `समय = काम ÷ कार्यक्षमता।`, `ਸਮਾਂ = ਕੰਮ ÷ ਕਾਰਜਕੁਸ਼ਲਤਾ।`),
        t(`A : B = (${F(wA)} ÷ ${F(eA)}) : (${F(wB)} ÷ ${F(eB)}) = (${F(wA)} × ${F(eB)}) : (${F(wB)} × ${F(eA)}) = ${R(tA, tB)}.`,
          `A : B = (${F(wA)} ÷ ${F(eA)}) : (${F(wB)} ÷ ${F(eB)}) = (${F(wA)} × ${F(eB)}) : (${F(wB)} × ${F(eA)}) = ${R(tA, tB)}।`,
          `A : B = (${F(wA)} ÷ ${F(eA)}) : (${F(wB)} ÷ ${F(eB)}) = (${F(wA)} × ${F(eB)}) : (${F(wB)} × ${F(eA)}) = ${R(tA, tB)}।`),
      ],
    };
  },

  findEfficiencyRatioFromUnequalWorkAndTimes: (p, { t }) => {
    const wA = parse(p.workA), wB = parse(p.workB), tA = parse(p.timeA), tB = parse(p.timeB);
    const eA = div(wA, tA), eB = div(wB, tB);
    return {
      answer: R(eA, eB),
      lines: [
        t(`Efficiency = work ÷ time.`, `कार्यक्षमता = काम ÷ समय।`, `ਕਾਰਜਕੁਸ਼ਲਤਾ = ਕੰਮ ÷ ਸਮਾਂ।`),
        t(`A : B = (${F(wA)} ÷ ${F(tA)}) : (${F(wB)} ÷ ${F(tB)}) = (${F(wA)} × ${F(tB)}) : (${F(wB)} × ${F(tA)}) = ${R(eA, eB)}.`,
          `A : B = (${F(wA)} ÷ ${F(tA)}) : (${F(wB)} ÷ ${F(tB)}) = (${F(wA)} × ${F(tB)}) : (${F(wB)} × ${F(tA)}) = ${R(eA, eB)}।`,
          `A : B = (${F(wA)} ÷ ${F(tA)}) : (${F(wB)} ÷ ${F(tB)}) = (${F(wA)} × ${F(tB)}) : (${F(wB)} × ${F(tA)}) = ${R(eA, eB)}।`),
      ],
    };
  },

  findOutputFromEfficiencyRatioAndReferenceOutput: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), qB = parse(p.outputB), qA = div(mul(qB, eA), eB);
    return {
      answer: F(qA),
      lines: [
        t(`In equal time, output is proportional to efficiency: A : B = ${R(eA, eB)}.`,
          `समान समय में उत्पादन कार्यक्षमता के अनुपात में होता है: A : B = ${R(eA, eB)}।`,
          `ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਉਤਪਾਦਨ ਕਾਰਜਕੁਸ਼ਲਤਾ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ: A : B = ${R(eA, eB)}।`),
        t(`A's output = ${F(qB)} × ${Fi(div(eA, eB))} = ${F(qA)}.`,
          `A का उत्पादन = ${F(qB)} × ${Fi(div(eA, eB))} = ${F(qA)}।`,
          `A ਦਾ ਉਤਪਾਦਨ = ${F(qB)} × ${Fi(div(eA, eB))} = ${F(qA)}।`),
      ],
    };
  },

  findReferenceOutputFromEfficiencyRatioAndOtherOutput: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), qA = parse(p.outputA), qB = div(mul(qA, eB), eA);
    return {
      answer: F(qB),
      lines: [
        t(`In equal time, output is proportional to efficiency: A : B = ${R(eA, eB)}.`,
          `समान समय में उत्पादन कार्यक्षमता के अनुपात में होता है: A : B = ${R(eA, eB)}।`,
          `ਇੱਕੋ ਸਮੇਂ ਵਿੱਚ ਉਤਪਾਦਨ ਕਾਰਜਕੁਸ਼ਲਤਾ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ: A : B = ${R(eA, eB)}।`),
        t(`B's output = ${F(qA)} × ${Fi(div(eB, eA))} = ${F(qB)}.`,
          `B का उत्पादन = ${F(qA)} × ${Fi(div(eB, eA))} = ${F(qB)}।`,
          `B ਦਾ ਉਤਪਾਦਨ = ${F(qA)} × ${Fi(div(eB, eA))} = ${F(qB)}।`),
      ],
    };
  },

  findIndividualTimeFromEfficiencyRatioAndCombinedTime: (p, { t, dur, u1 }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), T = parse(p.combinedTime);
    const target = Number(p.targetAgentIndex);
    const r = div(eA, eB), a = fr(r.n), b = fr(r.d);
    const total = mul(add(a, b), T), mine = target === 0 ? a : b, res = div(total, mine), who = target === 0 ? "A" : "B";
    return {
      answer: dur(res),
      lines: [
        t(`Take A's work as ${F(a)} units and B's as ${F(b)} units per ${u1} (the efficiency ratio).`,
          `कार्यक्षमता अनुपात से A का प्रति ${u1} काम ${F(a)} इकाई और B का ${F(b)} इकाई मानें।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ ਤੋਂ A ਦਾ ਪ੍ਰਤੀ ${u1} ਕੰਮ ${F(a)} ਇਕਾਈਆਂ ਅਤੇ B ਦਾ ${F(b)} ਇਕਾਈਆਂ ਮੰਨੋ।`),
        t(`Together they do ${F(a)} + ${F(b)} = ${F(add(a, b))} units per ${u1} for ${dur(T)}, so total work = ${F(add(a, b))} × ${F(T)} = ${F(total)} units.`,
          `मिलकर वे प्रति ${u1} ${F(a)} + ${F(b)} = ${F(add(a, b))} इकाई करते हैं, इसलिए कुल काम = ${F(add(a, b))} × ${F(T)} = ${F(total)} इकाई।`,
          `ਮਿਲ ਕੇ ਉਹ ਪ੍ਰਤੀ ${u1} ${F(a)} + ${F(b)} = ${F(add(a, b))} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਕੁੱਲ ਕੰਮ = ${F(add(a, b))} × ${F(T)} = ${F(total)} ਇਕਾਈਆਂ।`),
        t(`${who} alone takes ${F(total)} ÷ ${F(mine)} = ${dur(res)}.`,
          `${who} को अकेले ${F(total)} ÷ ${F(mine)} = ${dur(res)} लगेंगे।`,
          `${who} ਨੂੰ ਇਕੱਲੇ ${F(total)} ÷ ${F(mine)} = ${dur(res)} ਲੱਗਣਗੇ।`),
      ],
    };
  },

  findIndividualTimeFromEfficiencyRatioAndTimeDifference: (p, c) => timesFromRatio(p, c, "difference"),
  findIndividualTimeFromEfficiencyRatioAndTimeSum: (p, c) => timesFromRatio(p, c, "sum"),

  findEfficiencyRatioFromOutputAndTimeComparison: (p, { t }) => {
    const qA = parse(p.outputA), qB = parse(p.outputB), dA = parse(p.durationA), dB = parse(p.durationB);
    const eA = div(qA, dA), eB = div(qB, dB);
    return {
      answer: R(eA, eB),
      lines: [
        t(`Efficiency = output ÷ time: A = ${F(qA)} ÷ ${F(dA)} = ${F(eA)}, B = ${F(qB)} ÷ ${F(dB)} = ${F(eB)}.`,
          `कार्यक्षमता = उत्पादन ÷ समय: A = ${F(qA)} ÷ ${F(dA)} = ${F(eA)}, B = ${F(qB)} ÷ ${F(dB)} = ${F(eB)}।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ = ਉਤਪਾਦਨ ÷ ਸਮਾਂ: A = ${F(qA)} ÷ ${F(dA)} = ${F(eA)}, B = ${F(qB)} ÷ ${F(dB)} = ${F(eB)}।`),
        t(`Efficiency ratio = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}.`,
          `कार्यक्षमता अनुपात = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}।`,
          `ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ = ${F(eA)} : ${F(eB)} = ${R(eA, eB)}।`),
      ],
    };
  },

  findComparativeOutputFromDifferentEfficienciesAndDurations: (p, { t, durO, u1 }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), dA = parse(p.durationA), dB = parse(p.durationB), qB = parse(p.outputB);
    const perB = div(qB, dB), perA = div(mul(perB, eA), eB), qA = mul(perA, dA);
    return {
      answer: F(qA),
      lines: [
        t(`B's output per ${u1} = ${F(qB)} ÷ ${F(dB)} = ${F(perB)}.`,
          `B का प्रति ${u1} उत्पादन = ${F(qB)} ÷ ${F(dB)} = ${F(perB)}।`,
          `B ਦਾ ਪ੍ਰਤੀ ${u1} ਉਤਪਾਦਨ = ${F(qB)} ÷ ${F(dB)} = ${F(perB)}।`),
        t(`A : B = ${R(eA, eB)}, so A's output per ${u1} = ${F(perB)} × ${Fi(div(eA, eB))} = ${F(perA)}.`,
          `A : B = ${R(eA, eB)}, इसलिए A का प्रति ${u1} उत्पादन = ${F(perB)} × ${Fi(div(eA, eB))} = ${F(perA)}।`,
          `A : B = ${R(eA, eB)}, ਇਸ ਲਈ A ਦਾ ਪ੍ਰਤੀ ${u1} ਉਤਪਾਦਨ = ${F(perB)} × ${Fi(div(eA, eB))} = ${F(perA)}।`),
        t(`In ${durO(dA)} A produces ${F(perA)} × ${F(dA)} = ${F(qA)}.`,
          `${durO(dA)} में A का उत्पादन = ${F(perA)} × ${F(dA)} = ${F(qA)}।`,
          `${durO(dA)} ਵਿੱਚ A ਦਾ ਉਤਪਾਦਨ = ${F(perA)} × ${F(dA)} = ${F(qA)}।`),
      ],
    };
  },

  findComparativeDurationFromDifferentWorkAndEfficiencies: (p, { t, dur }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), wA = parse(p.workA), wB = parse(p.workB), tB = parse(p.timeB);
    const k = mul(div(wA, wB), div(eB, eA)), tA = mul(tB, k);
    return {
      answer: dur(tA),
      lines: [
        t(`Time is proportional to work and inversely proportional to efficiency.`,
          `समय काम के अनुपात में और कार्यक्षमता के उल्टे अनुपात में होता है।`,
          `ਸਮਾਂ ਕੰਮ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਅਤੇ ਕਾਰਜਕੁਸ਼ਲਤਾ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ।`),
        t(`A's time = ${F(tB)} × (${F(wA)}/${F(wB)}) × (${F(eB)}/${F(eA)}) = ${F(tB)} × ${Fi(k)} = ${dur(tA)}.`,
          `A का समय = ${F(tB)} × (${F(wA)}/${F(wB)}) × (${F(eB)}/${F(eA)}) = ${F(tB)} × ${Fi(k)} = ${dur(tA)}।`,
          `A ਦਾ ਸਮਾਂ = ${F(tB)} × (${F(wA)}/${F(wB)}) × (${F(eB)}/${F(eA)}) = ${F(tB)} × ${Fi(k)} = ${dur(tA)}।`),
      ],
    };
  },

  findSuccessiveEfficiencyRatioAcrossThreeAgents: (p, { t }) => {
    const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), eC = parse(p.efficiencyC);
    const ab = div(eA, eB), bc = div(eB, eC);
    const L = lcmInt(ab.d, bc.n), a = ab.n * (L / ab.d), c = bc.d * (L / bc.n);
    return {
      answer: R(eA, eC),
      lines: [
        t(`A : B = ${ab.n}:${ab.d} and B : C = ${bc.n}:${bc.d}. Make B's share equal: LCM of ${ab.d} and ${bc.n} = ${L}.`,
          `A : B = ${ab.n}:${ab.d} और B : C = ${bc.n}:${bc.d}। B का भाग बराबर करें: ${ab.d} और ${bc.n} का ल.स.प. = ${L}।`,
          `A : B = ${ab.n}:${ab.d} ਅਤੇ B : C = ${bc.n}:${bc.d}। B ਦਾ ਹਿੱਸਾ ਬਰਾਬਰ ਕਰੋ: ${ab.d} ਅਤੇ ${bc.n} ਦਾ ਲ.ਸ.ਵ. = ${L}।`),
        t(`A : B : C = ${a} : ${L} : ${c}, so A : C = ${a}:${c} = ${R(eA, eC)}.`,
          `A : B : C = ${a} : ${L} : ${c}, इसलिए A : C = ${a}:${c} = ${R(eA, eC)}।`,
          `A : B : C = ${a} : ${L} : ${c}, ਇਸ ਲਈ A : C = ${a}:${c} = ${R(eA, eC)}।`),
      ],
    };
  },

  findSuccessiveEfficiencyPercentComparison: (p, { t }) => {
    const p1 = parse(p.percentAOverB), p2 = parse(p.percentBOverC);
    const k1 = add(ONE, div(p1, HUNDRED)), k2 = add(ONE, div(p2, HUNDRED)), k = mul(k1, k2), more = sub(k, ONE);
    return {
      answer: pctOf(more),
      lines: [
        t(`Take C = 100. B is ${F(p2)}% more: B = ${F(mul(HUNDRED, k2))}. A is ${F(p1)}% more than B: A = ${F(mul(HUNDRED, k2))} × ${Fi(k1)} = ${F(mul(HUNDRED, k))}.`,
          `C = 100 मानें। B, ${F(p2)}% अधिक: B = ${F(mul(HUNDRED, k2))}। A, B से ${F(p1)}% अधिक: A = ${F(mul(HUNDRED, k2))} × ${Fi(k1)} = ${F(mul(HUNDRED, k))}।`,
          `C = 100 ਮੰਨੋ। B, ${F(p2)}% ਵੱਧ: B = ${F(mul(HUNDRED, k2))}। A, B ਤੋਂ ${F(p1)}% ਵੱਧ: A = ${F(mul(HUNDRED, k2))} × ${Fi(k1)} = ${F(mul(HUNDRED, k))}।`),
        t(`A is ${F(mul(HUNDRED, k))} − 100 = ${pctOf(more)} more efficient than C (not ${F(add(p1, p2))}%: the percentages multiply, they don't add).`,
          `A, C से ${F(mul(HUNDRED, k))} − 100 = ${pctOf(more)} अधिक कुशल है (${F(add(p1, p2))}% नहीं: प्रतिशत गुणा होते हैं, जुड़ते नहीं)।`,
          `A, C ਤੋਂ ${F(mul(HUNDRED, k))} − 100 = ${pctOf(more)} ਵੱਧ ਕੁਸ਼ਲ ਹੈ (${F(add(p1, p2))}% ਨਹੀਂ: ਪ੍ਰਤੀਸ਼ਤ ਗੁਣਾ ਹੁੰਦੇ ਹਨ, ਜੁੜਦੇ ਨਹੀਂ)।`),
      ],
    };
  },

  findEfficiencyChangePercentFromCompletionTimeChange: (p, { t }) => {
    const t0 = parse(p.originalTime), t1 = parse(p.changedTime), r = div(t0, t1), more = sub(r, ONE);
    if (more.n <= 0) return null;
    return {
      answer: pctOf(more),
      lines: [
        t(`${INV.en}: new efficiency : old efficiency = ${F(t0)} : ${F(t1)} = ${R(t0, t1)}.`,
          `${INV.hi}: नई कार्यक्षमता : पुरानी कार्यक्षमता = ${F(t0)} : ${F(t1)} = ${R(t0, t1)}।`,
          `${INV.pa}: ਨਵੀਂ ਕਾਰਜਕੁਸ਼ਲਤਾ : ਪੁਰਾਣੀ ਕਾਰਜਕੁਸ਼ਲਤਾ = ${F(t0)} : ${F(t1)} = ${R(t0, t1)}।`),
        t(`Increase = ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)}.`,
          `वृद्धि = ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)}।`,
          `ਵਾਧਾ = ${r.n - r.d}/${r.d} × 100 = ${pctOf(more)}।`),
      ],
    };
  },
};

/** efficiency ratio + time difference (or sum) → one worker's time */
function timesFromRatio(p: Record<string, unknown>, { t, dur }: Ctx, kind: "difference" | "sum"): TmwStepResult | null {
  const eA = parse(p.efficiencyA), eB = parse(p.efficiencyB), target = Number(p.targetAgentIndex);
  const r = div(eA, eB), tr = { a: r.d, b: r.n }; // times are the ratio turned round
  const given = parse(kind === "sum" ? p.timeSum : p.timeDifference);
  const parts = kind === "sum" ? tr.a + tr.b : Math.abs(tr.a - tr.b);
  if (parts === 0) return null;
  const k = div(given, fr(parts)), mine = target === 0 ? tr.a : tr.b, res = mul(k, fr(mine)), who = target === 0 ? "A" : "B";
  return {
    answer: dur(res),
    lines: [
      t(`${INV.en}: efficiency ${r.n}:${r.d} → time A : B = ${tr.a}:${tr.b}. Let the times be ${tr.a}k and ${tr.b}k.`,
        `${INV.hi}: कार्यक्षमता ${r.n}:${r.d} → समय A : B = ${tr.a}:${tr.b}। समय ${tr.a}k और ${tr.b}k मानें।`,
        `${INV.pa}: ਕਾਰਜਕੁਸ਼ਲਤਾ ${r.n}:${r.d} → ਸਮਾਂ A : B = ${tr.a}:${tr.b}। ਸਮੇਂ ${tr.a}k ਅਤੇ ${tr.b}k ਮੰਨੋ।`),
      kind === "sum"
        ? t(`${tr.a}k + ${tr.b}k = ${F(given)}, so ${parts}k = ${F(given)} and k = ${F(k)}.`,
          `${tr.a}k + ${tr.b}k = ${F(given)}, इसलिए ${parts}k = ${F(given)} और k = ${F(k)}।`,
          `${tr.a}k + ${tr.b}k = ${F(given)}, ਇਸ ਲਈ ${parts}k = ${F(given)} ਅਤੇ k = ${F(k)}।`)
        : t(`The times differ by ${parts}k = ${F(given)}, so k = ${F(given)} ÷ ${parts} = ${F(k)}.`,
          `समयों का अंतर ${parts}k = ${F(given)}, इसलिए k = ${F(given)} ÷ ${parts} = ${F(k)}।`,
          `ਸਮਿਆਂ ਦਾ ਅੰਤਰ ${parts}k = ${F(given)}, ਇਸ ਲਈ k = ${F(given)} ÷ ${parts} = ${F(k)}।`),
      t(`${who}'s time = ${mine} × ${F(k)} = ${dur(res)}.`,
        `${who} का समय = ${mine} × ${F(k)} = ${dur(res)}।`,
        `${who} ਦਾ ਸਮਾਂ = ${mine} × ${F(k)} = ${dur(res)}।`),
    ],
  };
}

const ALL_BUILDERS: Record<string, Builder> = { ...BUILDERS, ...CP002_BUILDERS, ...CP003_BUILDERS };

export const TMW_STEP_EXPLANATION_SOLVE_MODES: readonly string[] = Object.freeze(Object.keys(ALL_BUILDERS));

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
  const builder = ALL_BUILDERS[solveMode];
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
    // "1 units" → "1 unit", "1 ਇਕਾਈਆਂ" → "1 ਇਕਾਈ" (only a bare whole 1, never 11 or 1/2)
    const lines = result.lines.map((line) => line
      .replace(/(?<![\d}])1 units\b/gu, "1 unit")
      .replace(/(?<![\d}])1 ਇਕਾਈਆਂ/gu, "1 ਇਕਾਈ"));
    return [...lines, close];
  } catch {
    return null;
  }
}
