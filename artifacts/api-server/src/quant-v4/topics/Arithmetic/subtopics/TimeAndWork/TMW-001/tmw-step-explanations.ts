/**
 * Step-by-step explanations for TMW-CP-001 (basic rate × time = work) and
 * TMW-CP-002 (combined work, LCM total-units method), TMW-CP-003
 * (efficiency), TMW-CP-004 (staged join/leave work) and TMW-CP-005
 * (alternate days and repeating cycles), TMW-CP-006 (workforce and chain rule) and TMW-CP-007 (mixed
 * categories such as men, women and machines) in English, Hindi and Punjabi, built from each question's own numbers.
 *
 * Same policy as the TSD step explanations: every builder re-derives the
 * answer from the frozen parameters and returns null if it disagrees with the
 * frozen answer text, so the existing explanation is then kept unchanged.
 */
import { displayCategory } from "./foundation/cp007-exam-language";
import { cp007Copy } from "./foundation/localization-cp007-language";
import { cp008Copy, cp008Name } from "./foundation/localization-cp008-language";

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

/* ------------------------------------------------------------------------ */
/* TMW-CP-004: staged work (join / leave / replace), total-units method      */
/* ------------------------------------------------------------------------ */

interface Phase { who: string; rate: Fr; days: Fr }
const DAY_WORDS = {
  en: (n: Fr, u: string) => `${F(n)} ${n.n === n.d ? u : `${u}s`}`,
};
/** "A + B work for 3 days: 5 × 3 = 15 units." */
function phaseLine(t: Pick, c: Ctx, ph: Phase): string {
  const done = mul(ph.rate, ph.days);
  return t(`${ph.who} work${ph.who.length === 1 ? "s" : ""} for ${c.dur(ph.days)}: ${F(ph.rate)} × ${F(ph.days)} = ${F(done)} units.`,
    `${ph.who} ${c.durO(ph.days).replace(/ (दिनों|घंटों|दिन|घंटे)$/u, " $1")} तक काम करते हैं: ${F(ph.rate)} × ${F(ph.days)} = ${F(done)} इकाई।`,
    `${ph.who} ${c.dur(ph.days)} ਕੰਮ ਕਰਦੇ ਹਨ: ${F(ph.rate)} × ${F(ph.days)} = ${F(done)} ਇਕਾਈਆਂ।`);
}
function leftLine(t: Pick, L: Fr, doneParts: Fr[], left: Fr): string {
  const expr = doneParts.length ? `${F(L)} − ${doneParts.length > 1 ? `(${plus(doneParts)})` : F(doneParts[0]!)}` : F(L);
  return t(`Work left = ${expr} = ${F(left)} units.`, `बचा काम = ${expr} = ${F(left)} इकाई।`, `ਬਾਕੀ ਕੰਮ = ${expr} = ${F(left)} ਇਕਾਈਆਂ।`);
}
function finishLine(t: Pick, c: Ctx, who: string, left: Fr, rate: Fr): string {
  const d = div(left, rate);
  return t(`${who} finish${who.length === 1 ? "es" : ""} it at ${F(rate)} units per ${c.u1}: ${F(left)} ÷ ${F(rate)} = ${c.dur(d)}.`,
    `${who} इसे ${F(rate)} इकाई प्रति ${c.u1} से पूरा करते हैं: ${F(left)} ÷ ${F(rate)} = ${c.dur(d)}।`,
    `${who} ਇਸਨੂੰ ${F(rate)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1} ਨਾਲ ਪੂਰਾ ਕਰਦੇ ਹਨ: ${F(left)} ÷ ${F(rate)} = ${c.dur(d)}।`);
}
function totalTimeLine(t: Pick, c: Ctx, parts: Fr[]): string {
  const total = sum(parts);
  return t(`Total time = ${plus(parts)} = ${c.dur(total)}.`, `कुल समय = ${plus(parts)} = ${c.dur(total)}।`, `ਕੁੱਲ ਸਮਾਂ = ${plus(parts)} = ${c.dur(total)}।`);
}

/** generic staged schedule: fixed phases, then `finisher` completes the rest */
function staged(p: Record<string, unknown>, c: Ctx, phases: (r: Record<string, Fr>) => Phase[], finisher: (r: Record<string, Fr>) => { who: string; rate: Fr }, extraDays: Fr = fr(0)): TmwStepResult | null {
  const keys = ["timeA", "timeB", "timeC"].filter((k) => p[k] !== undefined);
  const times = keys.map((k) => parse(p[k]));
  const L = lcmFr(times);
  const r: Record<string, Fr> = {};
  ["A", "B", "C"].slice(0, times.length).forEach((name, i) => { r[name] = div(L, times[i]!); });
  const ph = phases(r), fin = finisher(r);
  const doneParts = ph.map((x) => mul(x.rate, x.days));
  const left = sub(L, sum(doneParts));
  if (left.n <= 0 || fin.rate.n <= 0) return null;
  const last = div(left, fin.rate);
  const parts = [...ph.map((x) => x.days), ...(extraDays.n ? [extraDays] : []), last];
  return {
    answer: c.dur(sum(parts)),
    lines: [
      totalLine(c.t, times, L),
      perLine(c.t, c.u1, ["A", "B", "C"].slice(0, times.length), times, L),
      ...ph.map((x) => phaseLine(c.t, c, x)),
      leftLine(c.t, L, doneParts, left),
      finishLine(c.t, c, fin.who, left, fin.rate),
      totalTimeLine(c.t, c, parts),
    ],
  };
}

const CP004_BUILDERS: Record<string, Builder> = {
  findRemainingWorkAfterInitialPhase: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), L = tA, ra = fr(1), done = mul(ra, d), left = sub(L, done), frac = div(left, L);
    return {
      answer: F(frac),
      lines: [
        c.t(`Let the total work = ${F(L)} units, so A does 1 unit per ${c.u1}.`, `कुल काम = ${F(L)} इकाई मानें, तो A प्रति ${c.u1} 1 इकाई करता है।`, `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ, ਤਾਂ A ਪ੍ਰਤੀ ${c.u1} 1 ਇਕਾਈ ਕਰਦਾ ਹੈ।`),
        phaseLine(c.t, c, { who: "A", rate: ra, days: d }),
        c.t(`Work left = ${F(L)} − ${F(done)} = ${F(left)} units = ${F(left)}/${F(L)} = ${F(frac)} of the work.`,
          `बचा काम = ${F(L)} − ${F(done)} = ${F(left)} इकाई = ${F(left)}/${F(L)} = काम का ${F(frac)} भाग।`,
          `ਬਾਕੀ ਕੰਮ = ${F(L)} − ${F(done)} = ${F(left)} ਇਕਾਈਆਂ = ${F(left)}/${F(L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ।`),
      ],
    };
  },

  findWorkCompletedBeforeEvent: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), d = parse(p.durationA);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), done = mul(add(ra, rb), d), frac = div(done, L);
    return {
      answer: F(frac),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        phaseLine(c.t, c, { who: "A + B", rate: add(ra, rb), days: d }),
        c.t(`Fraction completed = ${F(done)} ÷ ${F(L)} = ${F(frac)} of the work.`, `पूरा हुआ भाग = ${F(done)} ÷ ${F(L)} = काम का ${F(frac)} भाग।`, `ਪੂਰਾ ਹੋਇਆ ਹਿੱਸਾ = ${F(done)} ÷ ${F(L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ।`),
      ],
    };
  },

  findTotalTimeWhenFirstAgentStartsThenSecondFinishes: (p, c) =>
    staged(p, c, (r) => [{ who: "A", rate: r.A!, days: parse(p.durationA) }], (r) => ({ who: "B", rate: r.B! })),
  findTotalTimeWhenTeamStartsThenOneLeaves: (p, c) =>
    staged(p, c, (r) => [{ who: "A + B", rate: add(r.A!, r.B!), days: parse(p.durationA) }], (r) => ({ who: "A", rate: r.A! })),
  findTotalTimeWhenOneStartsThenAnotherJoins: (p, c) =>
    staged(p, c, (r) => [{ who: "A", rate: r.A!, days: parse(p.durationA) }], (r) => ({ who: "A + B", rate: add(r.A!, r.B!) })),
  findTotalTimeWithStaggeredJoins: (p, c) =>
    staged(p, c, (r) => [
      { who: "A", rate: r.A!, days: parse(p.durationA) },
      { who: "A + B", rate: add(r.A!, r.B!), days: parse(p.durationB) },
    ], (r) => ({ who: "A + B + C", rate: add(add(r.A!, r.B!), r.C!) })),
  findTotalTimeWithStaggeredExits: (p, c) =>
    staged(p, c, (r) => [
      { who: "A + B + C", rate: add(add(r.A!, r.B!), r.C!), days: parse(p.durationA) },
      { who: "A + B", rate: add(r.A!, r.B!), days: parse(p.durationB) },
    ], (r) => ({ who: "A", rate: r.A! })),
  findTotalTimeWithJoinAndLeaveEvents: (p, c) =>
    staged(p, c, (r) => [
      { who: "A", rate: r.A!, days: parse(p.durationA) },
      { who: "A + B", rate: add(r.A!, r.B!), days: parse(p.durationB) },
    ], (r) => ({ who: "B", rate: r.B! })),

  findJoinTimeFromFinalCompletion: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), T = parse(p.totalCompletionTime);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), aDone = mul(ra, T), bDone = sub(L, aDone);
    if (bDone.n <= 0) return null;
    const bDays = div(bDone, rb), x = sub(T, bDays);
    return {
      answer: c.dur(x),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        c.t(`A works all ${c.dur(T)}: ${F(ra)} × ${F(T)} = ${F(aDone)} units. B does the rest: ${F(L)} − ${F(aDone)} = ${F(bDone)} units.`,
          `A पूरे ${c.dur(T)} काम करता है: ${F(ra)} × ${F(T)} = ${F(aDone)} इकाई। बाकी B करता है: ${F(L)} − ${F(aDone)} = ${F(bDone)} इकाई।`,
          `A ਪੂਰੇ ${c.dur(T)} ਕੰਮ ਕਰਦਾ ਹੈ: ${F(ra)} × ${F(T)} = ${F(aDone)} ਇਕਾਈਆਂ। ਬਾਕੀ B ਕਰਦਾ ਹੈ: ${F(L)} − ${F(aDone)} = ${F(bDone)} ਇਕਾਈਆਂ।`),
        c.t(`B worked ${F(bDone)} ÷ ${F(rb)} = ${c.dur(bDays)}, so B joined after ${F(T)} − ${F(bDays)} = ${c.dur(x)}.`,
          `B ने ${F(bDone)} ÷ ${F(rb)} = ${c.dur(bDays)} काम किया, इसलिए B ${F(T)} − ${F(bDays)} = ${c.dur(x)} बाद जुड़ा।`,
          `B ਨੇ ${F(bDone)} ÷ ${F(rb)} = ${c.dur(bDays)} ਕੰਮ ਕੀਤਾ, ਇਸ ਲਈ B ${F(T)} − ${F(bDays)} = ${c.dur(x)} ਬਾਅਦ ਜੁੜਿਆ।`),
      ],
    };
  },

  findLeaveTimeFromFinalCompletion: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), T = parse(p.totalCompletionTime);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), bDone = mul(rb, T), aDone = sub(L, bDone);
    if (aDone.n <= 0) return null;
    const x = div(aDone, ra);
    return {
      answer: c.dur(x),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        c.t(`B works all ${c.dur(T)}: ${F(rb)} × ${F(T)} = ${F(bDone)} units. A did the rest: ${F(L)} − ${F(bDone)} = ${F(aDone)} units.`,
          `B पूरे ${c.dur(T)} काम करता है: ${F(rb)} × ${F(T)} = ${F(bDone)} इकाई। बाकी A ने किया: ${F(L)} − ${F(bDone)} = ${F(aDone)} इकाई।`,
          `B ਪੂਰੇ ${c.dur(T)} ਕੰਮ ਕਰਦਾ ਹੈ: ${F(rb)} × ${F(T)} = ${F(bDone)} ਇਕਾਈਆਂ। ਬਾਕੀ A ਨੇ ਕੀਤਾ: ${F(L)} − ${F(bDone)} = ${F(aDone)} ਇਕਾਈਆਂ।`),
        c.t(`A worked ${F(aDone)} ÷ ${F(ra)} = ${c.dur(x)}, so A left after ${c.dur(x)}.`,
          `A ने ${F(aDone)} ÷ ${F(ra)} = ${c.dur(x)} काम किया, यानी A ${c.dur(x)} बाद गया।`,
          `A ਨੇ ${F(aDone)} ÷ ${F(ra)} = ${c.dur(x)} ਕੰਮ ਕੀਤਾ, ਭਾਵ A ${c.dur(x)} ਬਾਅਦ ਗਿਆ।`),
      ],
    };
  },

  findUnknownInitialPhaseDuration: (p, c) => {
    const rA = parse(p.rateA), rB = parse(p.rateB), y = parse(p.durationB);
    const L = fr(lcmInt(rA.d, rB.d)), ra = mul(rA, L), rb = mul(rB, L), second = mul(rb, y), first = sub(L, second);
    if (first.n <= 0) return null;
    const x = div(first, ra);
    return {
      answer: c.dur(x),
      lines: [
        c.t(`Let the total work = ${F(L)} units. Then ${F(rA)} of the work = ${F(ra)} units and ${F(rB)} = ${F(rb)} units per ${c.u1}.`,
          `कुल काम = ${F(L)} इकाई मानें। तब काम का ${F(rA)} भाग = ${F(ra)} इकाई और ${F(rB)} भाग = ${F(rb)} इकाई प्रति ${c.u1}।`,
          `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ। ਤਦ ਕੰਮ ਦਾ ${F(rA)} ਹਿੱਸਾ = ${F(ra)} ਇਕਾਈਆਂ ਅਤੇ ${F(rB)} ਹਿੱਸਾ = ${F(rb)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`),
        c.t(`The second phase does ${F(rb)} × ${F(y)} = ${F(second)} units, so the first phase did ${F(L)} − ${F(second)} = ${F(first)} units.`,
          `दूसरे चरण में ${F(rb)} × ${F(y)} = ${F(second)} इकाई काम हुआ, इसलिए पहले चरण में ${F(L)} − ${F(second)} = ${F(first)} इकाई।`,
          `ਦੂਜੇ ਪੜਾਅ ਵਿੱਚ ${F(rb)} × ${F(y)} = ${F(second)} ਇਕਾਈਆਂ ਕੰਮ ਹੋਇਆ, ਇਸ ਲਈ ਪਹਿਲੇ ਪੜਾਅ ਵਿੱਚ ${F(L)} − ${F(second)} = ${F(first)} ਇਕਾਈਆਂ।`),
        c.t(`First phase length = ${F(first)} ÷ ${F(ra)} = ${c.dur(x)}.`, `पहले चरण की अवधि = ${F(first)} ÷ ${F(ra)} = ${c.dur(x)}।`, `ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਮਿਆਦ = ${F(first)} ÷ ${F(ra)} = ${c.dur(x)}।`),
      ],
    };
  },

  findUnknownFinalPhaseDuration: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), d = parse(p.durationA);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), done = mul(ra, d), left = sub(L, done);
    if (left.n <= 0) return null;
    return {
      answer: c.dur(div(left, rb)),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        phaseLine(c.t, c, { who: "A", rate: ra, days: d }),
        leftLine(c.t, L, [done], left),
        finishLine(c.t, c, "B", left, rb),
      ],
    };
  },

  findReplacementWorkerRate: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), dB = parse(p.durationB);
    const L = tA, done = d, left = sub(L, done), perDay = div(left, dB), frac = div(perDay, L);
    return {
      answer: F(frac),
      lines: [
        c.t(`Let the total work = ${F(L)} units, so A does 1 unit per ${c.u1}. In ${c.dur(d)} A does ${F(done)} units, leaving ${F(L)} − ${F(done)} = ${F(left)}.`,
          `कुल काम = ${F(L)} इकाई मानें, तो A प्रति ${c.u1} 1 इकाई करता है। ${c.durO(d)} में A ${F(done)} इकाई करता है, बचा ${F(L)} − ${F(done)} = ${F(left)}।`,
          `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ, ਤਾਂ A ਪ੍ਰਤੀ ${c.u1} 1 ਇਕਾਈ ਕਰਦਾ ਹੈ। ${c.durO(d)} ਵਿੱਚ A ${F(done)} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਬਾਕੀ ${F(L)} − ${F(done)} = ${F(left)}।`),
        c.t(`The replacement must do ${F(left)} ÷ ${F(dB)} = ${F(perDay)} units per ${c.u1} = ${F(perDay)}/${F(L)} = ${F(frac)} of the work per ${c.u1}.`,
          `नए व्यक्ति को प्रति ${c.u1} ${F(left)} ÷ ${F(dB)} = ${F(perDay)} इकाई करनी होंगी = ${F(perDay)}/${F(L)} = काम का ${F(frac)} भाग प्रति ${c.u1}।`,
          `ਨਵੇਂ ਵਿਅਕਤੀ ਨੂੰ ਪ੍ਰਤੀ ${c.u1} ${F(left)} ÷ ${F(dB)} = ${F(perDay)} ਇਕਾਈਆਂ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ = ${F(perDay)}/${F(L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ ਪ੍ਰਤੀ ${c.u1}।`),
      ],
    };
  },

  findReplacementWorkerTime: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), dB = parse(p.durationB);
    const L = tA, left = sub(L, d), perDay = div(left, dB), T = div(L, perDay);
    return {
      answer: c.dur(T),
      lines: [
        c.t(`Let the total work = ${F(L)} units, so A does 1 unit per ${c.u1}. In ${c.dur(d)} A does ${F(d)} units, leaving ${F(L)} − ${F(d)} = ${F(left)}.`,
          `कुल काम = ${F(L)} इकाई मानें, तो A प्रति ${c.u1} 1 इकाई करता है। ${c.durO(d)} में A ${F(d)} इकाई करता है, बचा ${F(L)} − ${F(d)} = ${F(left)}।`,
          `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ, ਤਾਂ A ਪ੍ਰਤੀ ${c.u1} 1 ਇਕਾਈ ਕਰਦਾ ਹੈ। ${c.durO(d)} ਵਿੱਚ A ${F(d)} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਬਾਕੀ ${F(L)} − ${F(d)} = ${F(left)}।`),
        c.t(`The replacement does ${F(left)} ÷ ${F(dB)} = ${F(perDay)} units per ${c.u1}, so the whole work alone takes ${F(L)} ÷ ${F(perDay)} = ${c.dur(T)}.`,
          `नया व्यक्ति प्रति ${c.u1} ${F(left)} ÷ ${F(dB)} = ${F(perDay)} इकाई करता है, इसलिए अकेले पूरा काम = ${F(L)} ÷ ${F(perDay)} = ${c.dur(T)}।`,
          `ਨਵਾਂ ਵਿਅਕਤੀ ਪ੍ਰਤੀ ${c.u1} ${F(left)} ÷ ${F(dB)} = ${F(perDay)} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਇਕੱਲਿਆਂ ਪੂਰਾ ਕੰਮ = ${F(L)} ÷ ${F(perDay)} = ${c.dur(T)}।`),
      ],
    };
  },

  findCompletionWithIdleInterval: (p, c) => {
    const idle = parse(p.idleDuration);
    const res = staged(p, c, (r) => [{ who: "A", rate: r.A!, days: parse(p.durationA) }], (r) => ({ who: "B", rate: r.B! }), idle);
    if (!res) return null;
    res.lines.splice(res.lines.length - 1, 0, c.t(`Add the ${c.dur(idle)} when nobody worked.`, `जिन ${c.durO(idle)} में किसी ने काम नहीं किया, उन्हें भी जोड़ें।`, `ਜਿਨ੍ਹਾਂ ${c.durO(idle)} ਵਿੱਚ ਕਿਸੇ ਨੇ ਕੰਮ ਨਹੀਂ ਕੀਤਾ, ਉਨ੍ਹਾਂ ਨੂੰ ਵੀ ਜੋੜੋ।`));
    return res;
  },

  findCompletionWithChangedDailyHours: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), h0 = parse(p.originalDailyHours), h1 = parse(p.changedDailyHours);
    const L = mul(tA, h0), done = mul(d, h0), left = sub(L, done), more = div(left, h1), total = add(d, more);
    return {
      answer: c.dur(total),
      lines: [
        c.t(`Measure the work in working hours: ${F(tA)} × ${F(h0)} = ${F(L)} hours in all.`, `काम को कार्य-घंटों में मापें: कुल ${F(tA)} × ${F(h0)} = ${F(L)} घंटे।`, `ਕੰਮ ਨੂੰ ਕੰਮ-ਘੰਟਿਆਂ ਵਿੱਚ ਮਾਪੋ: ਕੁੱਲ ${F(tA)} × ${F(h0)} = ${F(L)} ਘੰਟੇ।`),
        c.t(`First ${F(d)} days at ${F(h0)} hours: ${F(d)} × ${F(h0)} = ${F(done)} hours; left = ${F(L)} − ${F(done)} = ${F(left)} hours.`,
          `पहले ${F(d)} दिन ${F(h0)} घंटे रोज़: ${F(d)} × ${F(h0)} = ${F(done)} घंटे; बचे = ${F(L)} − ${F(done)} = ${F(left)} घंटे।`,
          `ਪਹਿਲੇ ${F(d)} ਦਿਨ ${F(h0)} ਘੰਟੇ ਰੋਜ਼: ${F(d)} × ${F(h0)} = ${F(done)} ਘੰਟੇ; ਬਾਕੀ = ${F(L)} − ${F(done)} = ${F(left)} ਘੰਟੇ।`),
        c.t(`At ${F(h1)} hours a day: ${F(left)} ÷ ${F(h1)} = ${F(more)} days. Total = ${F(d)} + ${F(more)} = ${c.dur(total)}.`,
          `${F(h1)} घंटे रोज़ से: ${F(left)} ÷ ${F(h1)} = ${F(more)} दिन। कुल = ${F(d)} + ${F(more)} = ${c.dur(total)}।`,
          `${F(h1)} ਘੰਟੇ ਰੋਜ਼ ਨਾਲ: ${F(left)} ÷ ${F(h1)} = ${F(more)} ਦਿਨ। ਕੁੱਲ = ${F(d)} + ${F(more)} = ${c.dur(total)}।`),
      ],
    };
  },

  findCompletionWithMidProjectEfficiencyChange: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), m = parse(p.efficiencyMultiplier);
    const L = mul(tA, fr(m.d)), ra = fr(m.d), nr = mul(ra, m), done = mul(ra, d), left = sub(L, done);
    if (left.n <= 0) return null;
    const more = div(left, nr), total = add(d, more);
    return {
      answer: c.dur(total),
      lines: [
        c.t(`Let the total work = ${F(L)} units, so A first does ${F(ra)} units per ${c.u1}.`, `कुल काम = ${F(L)} इकाई मानें, तो A शुरू में प्रति ${c.u1} ${F(ra)} इकाई करता है।`, `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ, ਤਾਂ A ਸ਼ੁਰੂ ਵਿੱਚ ਪ੍ਰਤੀ ${c.u1} ${F(ra)} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ।`),
        phaseLine(c.t, c, { who: "A", rate: ra, days: d }),
        c.t(`Work left = ${F(L)} − ${F(done)} = ${F(left)} units. New rate = ${F(ra)} × ${Fi(m)} = ${F(nr)} units per ${c.u1}.`,
          `बचा काम = ${F(L)} − ${F(done)} = ${F(left)} इकाई। नई दर = ${F(ra)} × ${Fi(m)} = ${F(nr)} इकाई प्रति ${c.u1}।`,
          `ਬਾਕੀ ਕੰਮ = ${F(L)} − ${F(done)} = ${F(left)} ਇਕਾਈਆਂ। ਨਵੀਂ ਦਰ = ${F(ra)} × ${Fi(m)} = ${F(nr)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`),
        c.t(`Remaining time = ${F(left)} ÷ ${F(nr)} = ${F(more)}. Total = ${F(d)} + ${F(more)} = ${c.dur(total)}.`,
          `बाकी समय = ${F(left)} ÷ ${F(nr)} = ${F(more)}। कुल = ${F(d)} + ${F(more)} = ${c.dur(total)}।`,
          `ਬਾਕੀ ਸਮਾਂ = ${F(left)} ÷ ${F(nr)} = ${F(more)}। ਕੁੱਲ = ${F(d)} + ${F(more)} = ${c.dur(total)}।`),
      ],
    };
  },

  findCompletionWithNegativeWorkerActivatedLater: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), tC = parse(p.timeC), d = parse(p.durationA);
    const L = lcmFr([tA, tB, tC]), ra = div(L, tA), rb = div(L, tB), rc = div(L, tC);
    const done = mul(add(ra, rb), d), left = sub(L, done), net = sub(add(ra, rb), rc);
    if (left.n <= 0 || net.n <= 0) return null;
    const more = div(left, net);
    return {
      answer: c.dur(add(d, more)),
      lines: [
        totalLine(c.t, [tA, tB, tC], L),
        c.t(`Per ${c.u1}: A = ${F(ra)}, B = ${F(rb)} units; the rework undoes ${F(rc)} units.`, `प्रति ${c.u1}: A = ${F(ra)}, B = ${F(rb)} इकाई; दोबारा काम ${F(rc)} इकाई घटाता है।`, `ਪ੍ਰਤੀ ${c.u1}: A = ${F(ra)}, B = ${F(rb)} ਇਕਾਈਆਂ; ਦੁਬਾਰਾ ਕੰਮ ${F(rc)} ਇਕਾਈਆਂ ਘਟਾਉਂਦਾ ਹੈ।`),
        phaseLine(c.t, c, { who: "A + B", rate: add(ra, rb), days: d }),
        c.t(`Work left = ${F(L)} − ${F(done)} = ${F(left)} units; net rate now = ${F(ra)} + ${F(rb)} − ${F(rc)} = ${F(net)} units per ${c.u1}.`,
          `बचा काम = ${F(L)} − ${F(done)} = ${F(left)} इकाई; अब शुद्ध दर = ${F(ra)} + ${F(rb)} − ${F(rc)} = ${F(net)} इकाई प्रति ${c.u1}।`,
          `ਬਾਕੀ ਕੰਮ = ${F(L)} − ${F(done)} = ${F(left)} ਇਕਾਈਆਂ; ਹੁਣ ਸ਼ੁੱਧ ਦਰ = ${F(ra)} + ${F(rb)} − ${F(rc)} = ${F(net)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`),
        c.t(`Remaining time = ${F(left)} ÷ ${F(net)} = ${F(more)}. Total = ${F(d)} + ${F(more)} = ${c.dur(add(d, more))}.`,
          `बाकी समय = ${F(left)} ÷ ${F(net)} = ${F(more)}। कुल = ${F(d)} + ${F(more)} = ${c.dur(add(d, more))}।`,
          `ਬਾਕੀ ਸਮਾਂ = ${F(left)} ÷ ${F(net)} = ${F(more)}। ਕੁੱਲ = ${F(d)} + ${F(more)} = ${c.dur(add(d, more))}।`),
      ],
    };
  },

  findEventTimeAtSpecifiedCompletionFraction: (p, c) => {
    const tA = parse(p.timeA), f = parse(p.targetFraction), T = mul(f, tA);
    return {
      answer: c.dur(T),
      lines: [
        c.t(`A finishes the whole work in ${c.dur(tA)}, so ${F(f)} of it takes ${F(f)} of that time.`, `A पूरा काम ${c.durO(tA)} में करता है, इसलिए उसका ${F(f)} भाग उस समय का ${F(f)} भाग लेगा।`, `A ਪੂਰਾ ਕੰਮ ${c.durO(tA)} ਵਿੱਚ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਉਸਦਾ ${F(f)} ਹਿੱਸਾ ਉਸ ਸਮੇਂ ਦਾ ${F(f)} ਹਿੱਸਾ ਲਵੇਗਾ।`),
        c.t(`Time = ${F(f)} × ${F(tA)} = ${c.dur(T)}.`, `समय = ${F(f)} × ${F(tA)} = ${c.dur(T)}।`, `ਸਮਾਂ = ${F(f)} × ${F(tA)} = ${c.dur(T)}।`),
      ],
    };
  },

  findRequiredRemainingRateForDeadline: (p, c) => {
    const tA = parse(p.timeA), d = parse(p.durationA), D = parse(p.deadline);
    const L = tA, left = sub(L, d), avail = sub(D, d);
    if (avail.n <= 0) return null;
    const perDay = div(left, avail), frac = div(perDay, L);
    return {
      answer: F(frac),
      lines: [
        c.t(`Let the total work = ${F(L)} units, so A does 1 unit per ${c.u1}. After ${c.dur(d)}, ${F(L)} − ${F(d)} = ${F(left)} units are left.`,
          `कुल काम = ${F(L)} इकाई मानें, तो A प्रति ${c.u1} 1 इकाई करता है। ${c.dur(d)} बाद ${F(L)} − ${F(d)} = ${F(left)} इकाई बचती हैं।`,
          `ਕੁੱਲ ਕੰਮ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ, ਤਾਂ A ਪ੍ਰਤੀ ${c.u1} 1 ਇਕਾਈ ਕਰਦਾ ਹੈ। ${c.dur(d)} ਬਾਅਦ ${F(L)} − ${F(d)} = ${F(left)} ਇਕਾਈਆਂ ਬਚਦੀਆਂ ਹਨ।`),
        c.t(`Time available = ${F(D)} − ${F(d)} = ${c.dur(avail)}, so ${F(left)} ÷ ${F(avail)} = ${F(perDay)} units per ${c.u1} = ${F(perDay)}/${F(L)} = ${F(frac)} of the work per ${c.u1}.`,
          `उपलब्ध समय = ${F(D)} − ${F(d)} = ${c.dur(avail)}, इसलिए ${F(left)} ÷ ${F(avail)} = ${F(perDay)} इकाई प्रति ${c.u1} = ${F(perDay)}/${F(L)} = काम का ${F(frac)} भाग प्रति ${c.u1}।`,
          `ਉਪਲਬਧ ਸਮਾਂ = ${F(D)} − ${F(d)} = ${c.dur(avail)}, ਇਸ ਲਈ ${F(left)} ÷ ${F(avail)} = ${F(perDay)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1} = ${F(perDay)}/${F(L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ ਪ੍ਰਤੀ ${c.u1}।`),
      ],
    };
  },

  findWorkerCountAddedAfterPartialProgress: (p, c) => workerChange(p, c, "added"),
  findWorkerCountRemovedAfterPartialProgress: (p, c) => workerChange(p, c, "removed"),

  findDelayAfterWorkerLeaves: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), d = parse(p.durationA);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), both = div(L, add(ra, rb));
    const left = sub(L, mul(add(ra, rb), d));
    if (left.n <= 0) return null;
    const staged2 = add(d, div(left, ra)), gap = sub(staged2, both);
    return {
      answer: c.dur(gap),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        c.t(`Together throughout: ${F(L)} ÷ ${F(add(ra, rb))} = ${c.dur(both)}.`, `पूरे समय साथ: ${F(L)} ÷ ${F(add(ra, rb))} = ${c.dur(both)}।`, `ਪੂਰਾ ਸਮਾਂ ਇਕੱਠੇ: ${F(L)} ÷ ${F(add(ra, rb))} = ${c.dur(both)}।`),
        c.t(`Actual: ${F(d)} together does ${F(add(ra, rb))} × ${F(d)} = ${F(mul(add(ra, rb), d))} units; A does the remaining ${F(left)} in ${F(left)} ÷ ${F(ra)} = ${F(div(left, ra))}; total ${c.dur(staged2)}.`,
          `वास्तव में: ${F(d)} साथ में ${F(add(ra, rb))} × ${F(d)} = ${F(mul(add(ra, rb), d))} इकाई; बाकी ${F(left)} इकाई A ${F(left)} ÷ ${F(ra)} = ${F(div(left, ra))} में करता है; कुल ${c.dur(staged2)}।`,
          `ਅਸਲ ਵਿੱਚ: ${F(d)} ਇਕੱਠੇ ${F(add(ra, rb))} × ${F(d)} = ${F(mul(add(ra, rb), d))} ਇਕਾਈਆਂ; ਬਾਕੀ ${F(left)} ਇਕਾਈਆਂ A ${F(left)} ÷ ${F(ra)} = ${F(div(left, ra))} ਵਿੱਚ ਕਰਦਾ ਹੈ; ਕੁੱਲ ${c.dur(staged2)}।`),
        c.t(`Delay = ${F(staged2)} − ${F(both)} = ${c.dur(gap)}.`, `देरी = ${F(staged2)} − ${F(both)} = ${c.dur(gap)}।`, `ਦੇਰੀ = ${F(staged2)} − ${F(both)} = ${c.dur(gap)}।`),
      ],
    };
  },

  findEarlyCompletionAfterWorkerJoins: (p, c) => {
    const tA = parse(p.timeA), tB = parse(p.timeB), d = parse(p.durationA);
    const L = lcmFr([tA, tB]), ra = div(L, tA), rb = div(L, tB), left = sub(L, mul(ra, d));
    if (left.n <= 0) return null;
    const actual = add(d, div(left, add(ra, rb))), saved = sub(tA, actual);
    return {
      answer: c.dur(saved),
      lines: [
        totalLine(c.t, [tA, tB], L),
        perLine(c.t, c.u1, ["A", "B"], [tA, tB], L),
        c.t(`A alone throughout would take ${c.dur(tA)}.`, `A अकेले पूरे समय में ${c.dur(tA)} लेता।`, `A ਇਕੱਲਾ ਪੂਰੇ ਸਮੇਂ ਵਿੱਚ ${c.dur(tA)} ਲੈਂਦਾ।`),
        c.t(`Actual: A does ${F(ra)} × ${F(d)} = ${F(mul(ra, d))} units, then A + B do the remaining ${F(left)} in ${F(left)} ÷ ${F(add(ra, rb))} = ${F(div(left, add(ra, rb)))}; total ${c.dur(actual)}.`,
          `वास्तव में: A ${F(ra)} × ${F(d)} = ${F(mul(ra, d))} इकाई करता है, फिर A + B बाकी ${F(left)} इकाई ${F(left)} ÷ ${F(add(ra, rb))} = ${F(div(left, add(ra, rb)))} में करते हैं; कुल ${c.dur(actual)}।`,
          `ਅਸਲ ਵਿੱਚ: A ${F(ra)} × ${F(d)} = ${F(mul(ra, d))} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਫਿਰ A + B ਬਾਕੀ ${F(left)} ਇਕਾਈਆਂ ${F(left)} ÷ ${F(add(ra, rb))} = ${F(div(left, add(ra, rb)))} ਵਿੱਚ ਕਰਦੇ ਹਨ; ਕੁੱਲ ${c.dur(actual)}।`),
        c.t(`Time saved = ${F(tA)} − ${F(actual)} = ${c.dur(saved)}.`, `बचा समय = ${F(tA)} − ${F(actual)} = ${c.dur(saved)}।`, `ਬਚਿਆ ਸਮਾਂ = ${F(tA)} − ${F(actual)} = ${c.dur(saved)}।`),
      ],
    };
  },
};

/** n identical workers, each finishing alone in P days: workers added / removed to meet a deadline */
function workerChange(p: Record<string, unknown>, c: Ctx, kind: "added" | "removed"): TmwStepResult | null {
  const P = parse(p.perWorkerTime), n0 = parse(p.initialWorkerCount), d = parse(p.durationA), D = parse(p.deadline);
  const done = mul(n0, d), left = sub(P, done), avail = sub(D, d);
  if (left.n <= 0 || avail.n <= 0) return null;
  const need = div(left, avail), change = kind === "added" ? sub(need, n0) : sub(n0, need);
  if (change.n <= 0) return null;
  return {
    answer: F(change),
    lines: [
      c.t(`Let one worker's work per ${c.u1} = 1 unit. The whole work = ${F(P)} units.`, `एक व्यक्ति का प्रति ${c.u1} काम = 1 इकाई मानें। पूरा काम = ${F(P)} इकाई।`, `ਇੱਕ ਵਿਅਕਤੀ ਦਾ ਪ੍ਰਤੀ ${c.u1} ਕੰਮ = 1 ਇਕਾਈ ਮੰਨੋ। ਪੂਰਾ ਕੰਮ = ${F(P)} ਇਕਾਈਆਂ।`),
      c.t(`${F(n0)} workers in ${c.dur(d)}: ${F(n0)} × ${F(d)} = ${F(done)} units; left = ${F(P)} − ${F(done)} = ${F(left)} units.`,
        `${F(n0)} व्यक्ति ${c.durO(d)} में: ${F(n0)} × ${F(d)} = ${F(done)} इकाई; बचा = ${F(P)} − ${F(done)} = ${F(left)} इकाई।`,
        `${F(n0)} ਵਿਅਕਤੀ ${c.durO(d)} ਵਿੱਚ: ${F(n0)} × ${F(d)} = ${F(done)} ਇਕਾਈਆਂ; ਬਾਕੀ = ${F(P)} − ${F(done)} = ${F(left)} ਇਕਾਈਆਂ।`),
      c.t(`Time left = ${F(D)} − ${F(d)} = ${F(avail)}, so workers needed = ${F(left)} ÷ ${F(avail)} = ${F(need)}.`,
        `बचा समय = ${F(D)} − ${F(d)} = ${F(avail)}, इसलिए आवश्यक व्यक्ति = ${F(left)} ÷ ${F(avail)} = ${F(need)}।`,
        `ਬਾਕੀ ਸਮਾਂ = ${F(D)} − ${F(d)} = ${F(avail)}, ਇਸ ਲਈ ਲੋੜੀਂਦੇ ਵਿਅਕਤੀ = ${F(left)} ÷ ${F(avail)} = ${F(need)}।`),
      kind === "added"
        ? c.t(`Workers to add = ${F(need)} − ${F(n0)} = ${F(change)}.`, `जोड़ने होंगे = ${F(need)} − ${F(n0)} = ${F(change)}।`, `ਜੋੜਨੇ ਪੈਣਗੇ = ${F(need)} − ${F(n0)} = ${F(change)}।`)
        : c.t(`Workers who left = ${F(n0)} − ${F(need)} = ${F(change)}.`, `गए व्यक्ति = ${F(n0)} − ${F(need)} = ${F(change)}।`, `ਗਏ ਵਿਅਕਤੀ = ${F(n0)} − ${F(need)} = ${F(change)}।`),
    ],
  };
}

/* ------------------------------------------------------------------------ */
/* TMW-CP-005: alternate days, repeating cycles, rest days, negative work   */

interface Seg { who: string; rate: Fr; dur: Fr }
/** "Machine A + Machine B" → "A + B"; rest/holiday segments → "" */
const whoOf = (label: unknown) => (String(label ?? "").match(/\b[A-E]\b/gu) ?? []).join(" + ");

function rawSegs(v: unknown, offset = 0): Seg[] | null {
  if (!Array.isArray(v) || v.length === 0) return null;
  const segs = v.map((s: any) => ({ who: whoOf(s?.label), rate: parse(s?.rate), dur: parse(s?.duration) }));
  const k = ((offset % segs.length) + segs.length) % segs.length;
  return [...segs.slice(k), ...segs.slice(0, k)];
}
/** joins neighbouring blocks done by the same worker at the same rate (A, A, A → A for 3 days) */
function mergeSegs(segs: Seg[]): Seg[] {
  const out: Seg[] = [];
  for (const s of segs) {
    const last = out.at(-1);
    const rest = s.rate.n === 0;
    if (last && (rest ? last.rate.n === 0 : last.who === s.who && last.rate.n * s.rate.d === s.rate.n * last.rate.d)) {
      out[out.length - 1] = { ...last, dur: add(last.dur, s.dur) };
    } else out.push(rest ? { ...s, who: "" } : s);
  }
  return out;
}

interface CycleRun {
  L: Fr; times: Fr[]; names: string[]; segs: Seg[]; units: Fr[]; Wc: Fr; Tc: Fr;
  n: number; before: Seg[]; final: Seg; tFinal: Fr; T: Fr; negative: boolean;
}

/** Walks the schedule block by block until the work (1) is complete. */
function runCycle(p: Record<string, unknown>, segsIn: Seg[]): CycleRun | null {
  const segs = mergeSegs(segsIn);
  const keys = ["timeA", "timeB", "timeC"].filter((k) => p[k] !== undefined);
  const times = keys.map((k) => parse(p[k]));
  const names = LETTERS.slice(0, times.length);
  const dens = segs.filter((s) => s.rate.n !== 0).map((s) => fr(s.rate.d));
  let L = times.length ? lcmFr(times) : lcmFr(dens);
  if (segs.some((s) => mul(s.rate, L).d !== 1)) L = lcmFr([L, ...dens]);
  const units = segs.map((s) => mul(s.rate, L));
  const Wc = sum(segs.map((s, i) => mul(units[i]!, s.dur)));
  const Tc = sum(segs.map((s) => s.dur));
  if (Wc.n <= 0) return null;
  for (let k = 0; k < 500; k++) {
    let cum = mul(fr(k), Wc);
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i]!, u = units[i]!, w = mul(u, s.dur);
      if (u.n > 0 && sub(add(cum, w), L).n >= 0) {
        const tFinal = div(sub(L, cum), u);
        const before = segs.slice(0, i);
        const T = add(add(mul(fr(k), Tc), sum(before.map((b) => b.dur))), tFinal);
        return { L, times, names, segs, units, Wc, Tc, n: k, before, final: s, tFinal, T, negative: units.some((x) => x.n < 0) };
      }
      cum = add(cum, w);
    }
  }
  return null;
}

/** "A 3 days" / "rest 1 day" for the cycle description */
function segName(c: Ctx, s: Seg): string {
  return s.who ? `${s.who} ${c.dur(s.dur)}` : c.t(`rest ${c.dur(s.dur)}`, `आराम ${c.dur(s.dur)}`, `ਆਰਾਮ ${c.dur(s.dur)}`);
}
function cycleLines(c: Ctx, r: CycleRun): string[] {
  const { t } = c;
  const lines = [r.times.length > 1 ? totalLine(t, r.times, r.L)
    : t(`Let the total work = ${F(r.L)} units.`, `कुल काम = ${F(r.L)} इकाई मान लें।`, `ਕੁੱਲ ਕੰਮ = ${F(r.L)} ਇਕਾਈਆਂ ਮੰਨ ਲਓ।`)];
  if (r.times.length) lines.push(perLine(t, c.u1, r.names, r.times, r.L));
  const combos = r.segs.filter((s, i) => s.who.includes("+") && r.units[i]!.n > 0);
  for (const s of combos) {
    const u = r.units[r.segs.indexOf(s)]!;
    const parts = s.who.split(" + ").map((w) => F(div(r.L, r.times[LETTERS.indexOf(w)]!)));
    lines.push(t(`${s.who} together: ${parts.join(" + ")} = ${F(u)} units per ${c.u1}.`,
      `${s.who} साथ में: ${parts.join(" + ")} = ${F(u)} इकाई प्रति ${c.u1}।`,
      `${s.who} ਇਕੱਠੇ: ${parts.join(" + ")} = ${F(u)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`));
  }
  const terms = r.segs.map((s, i) => ({ u: r.units[i]!, d: s.dur })).filter((x) => x.u.n !== 0);
  const expr = terms.map((x, i) => `${x.u.n < 0 ? (i ? "− " : "−") : i ? "+ " : ""}${F(fr(Math.abs(x.u.n), x.u.d))} × ${F(x.d)}`).join(" ");
  const desc = list(r.segs.map((s) => segName(c, s)));
  lines.push(t(`One cycle (${desc}) = ${expr} = ${F(r.Wc)} units in ${c.dur(r.Tc)}.`,
    `एक चक्र (${desc}) = ${expr} = ${F(r.Wc)} इकाई, ${c.durO(r.Tc)} में।`,
    `ਇੱਕ ਚੱਕਰ (${desc}) = ${expr} = ${F(r.Wc)} ਇਕਾਈਆਂ, ${c.durO(r.Tc)} ਵਿੱਚ।`));
  return lines;
}
/** full cycles, then each block of the last cycle, then the finishing block */
function finishLines(c: Ctx, r: CycleRun): string[] {
  const { t } = c;
  const lines: string[] = [];
  const doneFull = mul(fr(r.n), r.Wc);
  let left = sub(r.L, doneFull);
  if (r.negative) {
    lines.push(t(`Careful: the work can finish during the productive ${c.u1}s, before the undoing turn, so check after each productive block, not only at cycle ends.`,
      `ध्यान दें: काम उल्टा करने वाली बारी से पहले, काम वाले ${UNITS_PL(c)} में ही पूरा हो सकता है, इसलिए केवल चक्र के अंत में नहीं, हर काम वाले हिस्से के बाद जाँचें।`,
      `ਧਿਆਨ ਦਿਓ: ਕੰਮ ਉਲਟਾਉਣ ਵਾਲੀ ਵਾਰੀ ਤੋਂ ਪਹਿਲਾਂ, ਕੰਮ ਵਾਲੇ ${UNITS_PL(c)} ਵਿੱਚ ਹੀ ਪੂਰਾ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਚੱਕਰ ਦੇ ਅੰਤ ਤੇ ਨਹੀਂ, ਹਰ ਕੰਮ ਵਾਲੇ ਹਿੱਸੇ ਤੋਂ ਬਾਅਦ ਜਾਂਚੋ।`));
  }
  if (r.n > 0) {
    lines.push(t(`${r.n} full ${r.n === 1 ? "cycle takes" : "cycles take"} ${r.n} × ${F(r.Tc)} = ${c.dur(mul(fr(r.n), r.Tc))} and ${r.n === 1 ? "does" : "do"} ${r.n} × ${F(r.Wc)} = ${F(doneFull)} units; left = ${F(r.L)} − ${F(doneFull)} = ${F(left)} units.`,
      `${r.n} पूरे चक्र: समय ${r.n} × ${F(r.Tc)} = ${c.dur(mul(fr(r.n), r.Tc))}, काम ${r.n} × ${F(r.Wc)} = ${F(doneFull)} इकाई; बचा = ${F(r.L)} − ${F(doneFull)} = ${F(left)} इकाई।`,
      `${r.n} ਪੂਰੇ ਚੱਕਰ: ਸਮਾਂ ${r.n} × ${F(r.Tc)} = ${c.dur(mul(fr(r.n), r.Tc))}, ਕੰਮ ${r.n} × ${F(r.Wc)} = ${F(doneFull)} ਇਕਾਈਆਂ; ਬਾਕੀ = ${F(r.L)} − ${F(doneFull)} = ${F(left)} ਇਕਾਈਆਂ।`));
  }
  for (const s of r.before) {
    const u = r.units[r.segs.indexOf(s)]!, w = mul(u, s.dur), next = sub(left, w);
    if (!s.who) {
      lines.push(t(`Then ${c.dur(s.dur)} of rest: no work, ${F(left)} units still left.`,
        `फिर ${c.dur(s.dur)} आराम: कोई काम नहीं, अब भी ${F(left)} इकाई बाकी।`,
        `ਫਿਰ ${c.dur(s.dur)} ਆਰਾਮ: ਕੋਈ ਕੰਮ ਨਹੀਂ, ਹਾਲੇ ਵੀ ${F(left)} ਇਕਾਈਆਂ ਬਾਕੀ।`));
    } else if (u.n < 0) {
      lines.push(t(`Then ${s.who} undoes ${F(fr(-u.n, u.d))} × ${F(s.dur)} = ${F(fr(-w.n, w.d))} units; left = ${F(next)} units.`,
        `फिर ${s.who} ${F(fr(-u.n, u.d))} × ${F(s.dur)} = ${F(fr(-w.n, w.d))} इकाई काम उल्टा करते हैं; बचा = ${F(next)} इकाई।`,
        `ਫਿਰ ${s.who} ${F(fr(-u.n, u.d))} × ${F(s.dur)} = ${F(fr(-w.n, w.d))} ਇਕਾਈਆਂ ਕੰਮ ਉਲਟਾਉਂਦੇ ਹਨ; ਬਾਕੀ = ${F(next)} ਇਕਾਈਆਂ।`));
    } else {
      lines.push(t(`Next, ${s.who} works ${c.dur(s.dur)}: ${F(u)} × ${F(s.dur)} = ${F(w)} units; left = ${F(left)} − ${F(w)} = ${F(next)} units.`,
        `फिर ${s.who} ${c.dur(s.dur)} काम करते हैं: ${F(u)} × ${F(s.dur)} = ${F(w)} इकाई; बचा = ${F(left)} − ${F(w)} = ${F(next)} इकाई।`,
        `ਫਿਰ ${s.who} ${c.dur(s.dur)} ਕੰਮ ਕਰਦੇ ਹਨ: ${F(u)} × ${F(s.dur)} = ${F(w)} ਇਕਾਈਆਂ; ਬਾਕੀ = ${F(left)} − ${F(w)} = ${F(next)} ਇਕਾਈਆਂ।`));
    }
    left = next;
  }
  const u = r.units[r.segs.indexOf(r.final)]!;
  lines.push(t(`${r.final.who} ${r.final.who.includes("+") ? "finish" : "finishes"} the last ${F(left)} units at ${F(u)} per ${c.u1}: ${F(left)} ÷ ${F(u)} = ${c.dur(r.tFinal)}.`,
    `${r.final.who} बाकी ${F(left)} इकाई ${F(u)} प्रति ${c.u1} से पूरी करते हैं: ${F(left)} ÷ ${F(u)} = ${c.dur(r.tFinal)}।`,
    `${r.final.who} ਬਾਕੀ ${F(left)} ਇਕਾਈਆਂ ${F(u)} ਪ੍ਰਤੀ ${c.u1} ਨਾਲ ਪੂਰੀਆਂ ਕਰਦੇ ਹਨ: ${F(left)} ÷ ${F(u)} = ${c.dur(r.tFinal)}।`));
  return lines;
}
const UNITS_PL = (c: Ctx) => c.t("", c.u1 === "दिन" ? "दिनों" : "घंटों", c.u1 === "ਦਿਨ" ? "ਦਿਨਾਂ" : "ਘੰਟਿਆਂ");
function totalOf(c: Ctx, r: CycleRun): string {
  const parts = [...(r.n ? [mul(fr(r.n), r.Tc)] : []), ...r.before.map((b) => b.dur), r.tFinal];
  return parts.length > 1 ? totalTimeLine(c.t, c, parts)
    : c.t(`Total time = ${c.dur(r.T)}.`, `कुल समय = ${c.dur(r.T)}।`, `ਕੁੱਲ ਸਮਾਂ = ${c.dur(r.T)}।`);
}

const cycleTime: Builder = (p, c) => {
  const segs = rawSegs(p.cycle, Number(p.startOffset ?? 0));
  const r = segs && runCycle(p, segs);
  if (!r) return null;
  return { answer: c.dur(r.T), lines: [...cycleLines(c, r), ...finishLines(c, r), totalOf(c, r)] };
};

/** work by an unknown second worker, from the known finishing time */
function unknownFromCompletion(p: Record<string, unknown>, c: Ctx, T: Fr) {
  const segs = rawSegs(p.cycle);
  const idx = Number(p.unknownSegmentIndex ?? 1);
  if (!segs || !segs[idx]) return null;
  const spent = segs.map(() => fr(0));
  let clock = fr(0);
  for (let guard = 0; sub(T, clock).n > 0 && guard < 2000; guard++) {
    const i = guard % segs.length, s = segs[i]!;
    const take = sub(sub(T, clock), s.dur).n >= 0 ? s.dur : sub(T, clock);
    spent[i] = add(spent[i]!, take);
    clock = add(clock, take);
  }
  const knownW = sum(segs.map((s, i) => (i === idx ? fr(0) : mul(s.rate, spent[i]!))));
  const tx = spent[idx]!, left = sub(ONE, knownW);
  if (tx.n <= 0 || left.n <= 0) return null;
  const rx = div(left, tx);
  const known = segs.map((s, i) => ({ s, t: spent[i]! })).filter((x, i) => i !== idx && x.t.n > 0);
  const unknownWho = segs[idx]!.who;
  const { t } = c;
  const knownExpr = known.map((x) => `${F(x.s.rate)} × ${F(x.t)}`).join(" + ");
  const knownWho = known.map((x) => `${x.s.who} ${c.dur(x.t)}`).join(", ");
  return {
    rx, unknownWho,
    lines: [
      t(`In ${c.dur(T)}, turns go one by one: ${knownWho}, and ${unknownWho} ${c.dur(tx)}.`,
        `${c.durO(T)} में बारी-बारी से: ${knownWho}, और ${unknownWho} ${c.dur(tx)}।`,
        `${c.durO(T)} ਵਿੱਚ ਵਾਰੀ-ਵਾਰੀ: ${knownWho}, ਅਤੇ ${unknownWho} ${c.dur(tx)}।`),
      t(`Known work = ${knownExpr} = ${F(knownW)} of the work.`,
        `ज्ञात काम = ${knownExpr} = काम का ${F(knownW)} भाग।`,
        `ਜਾਣਿਆ ਕੰਮ = ${knownExpr} = ਕੰਮ ਦਾ ${F(knownW)} ਹਿੱਸਾ।`),
      t(`${unknownWho} does the rest: 1 − ${F(knownW)} = ${F(left)} in ${c.dur(tx)}, so ${unknownWho}'s rate = ${F(left)} ÷ ${F(tx)} = ${F(rx)} of the work per ${c.u1}.`,
        `बाकी काम ${unknownWho} करते हैं: 1 − ${F(knownW)} = ${F(left)}, ${c.durO(tx)} में; इसलिए ${unknownWho} की दर = ${F(left)} ÷ ${F(tx)} = ${F(rx)} प्रति ${c.u1}।`,
        `ਬਾਕੀ ਕੰਮ ${unknownWho} ਕਰਦੇ ਹਨ: 1 − ${F(knownW)} = ${F(left)}, ${c.durO(tx)} ਵਿੱਚ; ਇਸ ਲਈ ${unknownWho} ਦੀ ਦਰ = ${F(left)} ÷ ${F(tx)} = ${F(rx)} ਪ੍ਰਤੀ ${c.u1}।`),
    ],
  };
}

const CP005_BUILDERS: Record<string, Builder> = {
  findCompletionTimeForTwoAgentAlternationStartingA: cycleTime,
  findCompletionTimeForTwoAgentAlternationStartingB: cycleTime,
  findCompletionTimeForMultiDayCycle: cycleTime,
  findCompletionTimeForThreeAgentCycle: cycleTime,
  findCompletionDayAndTerminalFraction: cycleTime,
  findCompletionWhenHelperWorksEveryNthDay: cycleTime,
  findCompletionWhenAgentRestsEveryNthDay: cycleTime,
  findCompletionWithWeekendOrHolidayPattern: cycleTime,
  findCompletionWithUnequalShiftDurations: cycleTime,
  findCompletionWithTwoDaysOnOneDayOffPattern: cycleTime,
  findCompletionWithPeriodicNegativeWork: cycleTime,
  findCompletionWithRepeatedJoinLeaveCycle: cycleTime,
  findTimeFromArbitraryCyclePhase: cycleTime,

  findCompletionWithinCycleSegment: (p, c) => {
    const segs = rawSegs(p.cycle);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    const share = div(r.tFinal, r.final.dur);
    return {
      answer: c.dur(r.T),
      lines: [...cycleLines(c, r), ...finishLines(c, r),
        c.t(`That is ${F(r.tFinal)} ÷ ${F(r.final.dur)} = ${F(share)} of ${r.final.who}'s ${F(r.final.dur)}-${c.u1} block.`,
          `यह ${r.final.who} के ${c.dur(r.final.dur)} वाले हिस्से का ${F(r.tFinal)} ÷ ${F(r.final.dur)} = ${F(share)} भाग है।`,
          `ਇਹ ${r.final.who} ਦੇ ${c.dur(r.final.dur)} ਵਾਲੇ ਹਿੱਸੇ ਦਾ ${F(r.tFinal)} ÷ ${F(r.final.dur)} = ${F(share)} ਹਿੱਸਾ ਹੈ।`),
        totalOf(c, r)],
    };
  },

  findExactBoundaryCompletion: (p, c) => {
    const segs = rawSegs(p.cycle);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    const cycles = div(r.L, r.Wc);
    if (cycles.d !== 1) return null;
    const T = mul(cycles, r.Tc);
    return {
      answer: c.dur(T),
      lines: [...cycleLines(c, r),
        c.t(`${F(r.L)} ÷ ${F(r.Wc)} = ${F(cycles)} exactly, so the work ends at the end of cycle ${F(cycles)}.`,
          `${F(r.L)} ÷ ${F(r.Wc)} = ठीक ${F(cycles)}, इसलिए काम ${F(cycles)}वें चक्र के अंत में पूरा होता है।`,
          `${F(r.L)} ÷ ${F(r.Wc)} = ਠੀਕ ${F(cycles)}, ਇਸ ਲਈ ਕੰਮ ${F(cycles)}ਵੇਂ ਚੱਕਰ ਦੇ ਅੰਤ ਤੇ ਪੂਰਾ ਹੁੰਦਾ ਹੈ।`),
        c.t(`Total time = ${F(cycles)} × ${F(r.Tc)} = ${c.dur(T)}.`, `कुल समय = ${F(cycles)} × ${F(r.Tc)} = ${c.dur(T)}।`, `ਕੁੱਲ ਸਮਾਂ = ${F(cycles)} × ${F(r.Tc)} = ${c.dur(T)}।`)],
    };
  },

  findTerminalAgent: (p, c) => {
    const segs = rawSegs(p.cycle);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    return {
      answer: "",
      lines: [...cycleLines(c, r), ...finishLines(c, r),
        c.t(`${c.dur(r.tFinal)} fits inside ${r.final.who}'s turn (${c.dur(r.final.dur)}), so ${r.final.who} is working when the work is completed.`,
          `${c.dur(r.tFinal)}, ${r.final.who} की बारी (${c.dur(r.final.dur)}) के अंदर आता है, इसलिए काम पूरा होते समय ${r.final.who} काम कर रहे होते हैं।`,
          `${c.dur(r.tFinal)}, ${r.final.who} ਦੀ ਵਾਰੀ (${c.dur(r.final.dur)}) ਦੇ ਅੰਦਰ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਕੰਮ ਪੂਰਾ ਹੋਣ ਵੇਲੇ ${r.final.who} ਕੰਮ ਕਰ ਰਹੇ ਹੁੰਦੇ ਹਨ।`)],
    };
  },

  findStartingAgentFromCompletionCondition: (p, c) => {
    const a = rawSegs(p.cycle), b = rawSegs(p.alternateCycle);
    const ra = a && runCycle(p, a), rb = b && runCycle(p, b);
    if (!ra || !rb) return null;
    const T = parse(p.knownCompletionTime), last = whoOf(p.knownTerminalLabel);
    const match = [ra, rb].filter((r) => r.final.who === last && sub(r.T, T).n === 0);
    if (match.length !== 1) return null;
    const starter = match[0]!.segs[0]!.who;
    const tryLine = (r: CycleRun) => c.t(
      `If ${r.segs[0]!.who} starts: ${r.n} full cycles leave ${F(sub(r.L, mul(fr(r.n), r.Wc)))} units, and the work ends at ${c.dur(r.T)} during ${r.final.who}'s turn.`,
      `यदि ${r.segs[0]!.who} शुरू करें: ${r.n} पूरे चक्रों के बाद ${F(sub(r.L, mul(fr(r.n), r.Wc)))} इकाई बचती हैं, और काम ${r.final.who} की बारी में ${c.dur(r.T)} पर पूरा होता है।`,
      `ਜੇ ${r.segs[0]!.who} ਸ਼ੁਰੂ ਕਰੇ: ${r.n} ਪੂਰੇ ਚੱਕਰਾਂ ਤੋਂ ਬਾਅਦ ${F(sub(r.L, mul(fr(r.n), r.Wc)))} ਇਕਾਈਆਂ ਬਚਦੀਆਂ ਹਨ, ਅਤੇ ਕੰਮ ${r.final.who} ਦੀ ਵਾਰੀ ਵਿੱਚ ${c.dur(r.T)} ਤੇ ਪੂਰਾ ਹੁੰਦਾ ਹੈ।`);
    return {
      answer: "",
      lines: [...cycleLines(c, ra), tryLine(ra), tryLine(rb),
        c.t(`The work ends with ${last} working, so ${starter} started.`,
          `काम ${last} की बारी में खत्म होता है, इसलिए शुरुआत ${starter} ने की।`,
          `ਕੰਮ ${last} ਦੀ ਵਾਰੀ ਵਿੱਚ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਸ਼ੁਰੂਆਤ ${starter} ਨੇ ਕੀਤੀ।`)],
    };
  },

  findWorkAfterGivenNumberOfCycles: (p, c) => {
    const segs = rawSegs(p.cycle), n = parse(p.givenCycles);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    const done = mul(n, r.Wc), frac = div(done, r.L);
    if (frac.n > frac.d) return null;
    return {
      answer: F(frac),
      lines: [...cycleLines(c, r),
        c.t(`${F(n)} cycles: ${F(n)} × ${F(r.Wc)} = ${F(done)} units = ${F(done)}/${F(r.L)} = ${F(frac)} of the work.`,
          `${F(n)} चक्र: ${F(n)} × ${F(r.Wc)} = ${F(done)} इकाई = ${F(done)}/${F(r.L)} = काम का ${F(frac)} भाग।`,
          `${F(n)} ਚੱਕਰ: ${F(n)} × ${F(r.Wc)} = ${F(done)} ਇਕਾਈਆਂ = ${F(done)}/${F(r.L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ।`)],
    };
  },

  findRemainingWorkAfterFullCycles: (p, c) => {
    const segs = rawSegs(p.cycle), n = parse(p.givenCycles);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    const done = mul(n, r.Wc), left = sub(r.L, done), frac = div(left, r.L);
    if (left.n < 0) return null;
    return {
      answer: F(frac),
      lines: [...cycleLines(c, r),
        c.t(`${F(n)} cycles do ${F(n)} × ${F(r.Wc)} = ${F(done)} units.`, `${F(n)} चक्रों में ${F(n)} × ${F(r.Wc)} = ${F(done)} इकाई काम होता है।`, `${F(n)} ਚੱਕਰਾਂ ਵਿੱਚ ${F(n)} × ${F(r.Wc)} = ${F(done)} ਇਕਾਈਆਂ ਕੰਮ ਹੁੰਦਾ ਹੈ।`),
        c.t(`Left = ${F(r.L)} − ${F(done)} = ${F(left)} units = ${F(left)}/${F(r.L)} = ${F(frac)} of the work.`,
          `बचा = ${F(r.L)} − ${F(done)} = ${F(left)} इकाई = ${F(left)}/${F(r.L)} = काम का ${F(frac)} भाग।`,
          `ਬਾਕੀ = ${F(r.L)} − ${F(done)} = ${F(left)} ਇਕਾਈਆਂ = ${F(left)}/${F(r.L)} = ਕੰਮ ਦਾ ${F(frac)} ਹਿੱਸਾ।`)],
    };
  },

  findCycleCountToReachSpecifiedFraction: (p, c) => {
    const segs = rawSegs(p.cycle), target = parse(p.targetWork);
    const r = segs && runCycle(p, segs);
    if (!r) return null;
    const need = mul(target, r.L), n = div(need, r.Wc);
    if (n.d !== 1) return null;
    return {
      answer: F(n),
      lines: [...cycleLines(c, r),
        c.t(`${F(target)} of the work = ${F(target)} × ${F(r.L)} = ${F(need)} units.`, `काम का ${F(target)} = ${F(target)} × ${F(r.L)} = ${F(need)} इकाई।`, `ਕੰਮ ਦਾ ${F(target)} = ${F(target)} × ${F(r.L)} = ${F(need)} ਇਕਾਈਆਂ।`),
        c.t(`Cycles needed = ${F(need)} ÷ ${F(r.Wc)} = ${F(n)}.`, `आवश्यक चक्र = ${F(need)} ÷ ${F(r.Wc)} = ${F(n)}।`, `ਲੋੜੀਂਦੇ ਚੱਕਰ = ${F(need)} ÷ ${F(r.Wc)} = ${F(n)}।`)],
    };
  },

  findOutputUnderPeriodicMachineSchedule: (p, c) => {
    const segs = rawSegs(p.cycle), n = parse(p.givenCycles);
    if (!segs) return null;
    const outs = segs.map((s) => mul(s.rate, s.dur)), per = sum(outs), total = mul(n, per);
    return {
      answer: F(total),
      lines: [
        ...segs.map((s, i) => c.t(`${s.who}: ${F(s.rate)} per ${c.u1} × ${F(s.dur)} = ${F(outs[i]!)}.`,
          `${s.who}: ${F(s.rate)} प्रति ${c.u1} × ${F(s.dur)} = ${F(outs[i]!)}।`,
          `${s.who}: ${F(s.rate)} ਪ੍ਰਤੀ ${c.u1} × ${F(s.dur)} = ${F(outs[i]!)}।`)),
        c.t(`One cycle = ${plus(outs)} = ${F(per)}.`, `एक चक्र = ${plus(outs)} = ${F(per)}।`, `ਇੱਕ ਚੱਕਰ = ${plus(outs)} = ${F(per)}।`),
        c.t(`${F(n)} cycles = ${F(n)} × ${F(per)} = ${F(total)}.`, `${F(n)} चक्र = ${F(n)} × ${F(per)} = ${F(total)}।`, `${F(n)} ਚੱਕਰ = ${F(n)} × ${F(per)} = ${F(total)}।`),
      ],
    };
  },

  findUnknownRateFromAlternatingCompletion: (p, c) => {
    const u = unknownFromCompletion(p, c, parse(p.knownCompletionTime));
    return u && { answer: F(u.rx), lines: u.lines };
  },
  findRequiredCycleRateForDeadline: (p, c) => {
    const u = unknownFromCompletion(p, c, parse(p.deadline));
    return u && { answer: F(u.rx), lines: u.lines };
  },
  findUnknownTimeFromAlternatingCompletion: (p, c) => {
    const u = unknownFromCompletion(p, c, parse(p.knownCompletionTime));
    if (!u) return null;
    const Tx = div(ONE, u.rx);
    return {
      answer: c.dur(Tx),
      lines: [...u.lines,
        c.t(`${u.unknownWho} alone takes 1 ÷ ${F(u.rx)} = ${c.dur(Tx)}.`, `${u.unknownWho} अकेले 1 ÷ ${F(u.rx)} = ${c.dur(Tx)} लेते हैं।`, `${u.unknownWho} ਇਕੱਲੇ 1 ÷ ${F(u.rx)} = ${c.dur(Tx)} ਲੈਂਦੇ ਹਨ।`)],
    };
  },
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-006: workforce, man-days and chain rule (M1D1H1E1/W1 = M2D2H2E2/W2) */

type K = "N" | "D" | "H" | "E";
interface St { N: Fr; D: Fr; H: Fr; E: Fr; W: Fr }
function st(v: unknown): St | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  return { N: parse(o.resources), D: parse(o.days), H: parse(o.hoursPerDay), E: parse(o.efficiency), W: parse(o.work) };
}
const isOne = (a: Fr) => a.n === a.d;
const same = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
/** factors that matter: N and D always; hours when they differ; efficiency when not 1 */
function keysFor(a: St, b: St, unknown?: K): K[] {
  const ks: K[] = ["N", "D"];
  if (!same(a.H, b.H) || unknown === "H") ks.push("H");
  if (!isOne(a.E) || !isOne(b.E) || unknown === "E") ks.push("E");
  return ks;
}
const prodOf = (s: St, ks: K[]) => ks.reduce((acc, k) => mul(acc, s[k]), ONE);
const exprOf = (s: St, ks: K[]) => ks.map((k) => (k === "E" ? Fi(s[k]) : F(s[k]))).join(" × ");
function ruleLine(c: Ctx, ks: K[]): string {
  const en = { N: "number", D: "days", H: "hours a day", E: "efficiency" };
  const hi = { N: "संख्या", D: "दिन", H: "प्रतिदिन घंटे", E: "दक्षता" };
  const pa = { N: "ਗਿਣਤੀ", D: "ਦਿਨ", H: "ਰੋਜ਼ਾਨਾ ਘੰਟੇ", E: "ਕੁਸ਼ਲਤਾ" };
  return c.t(`Total effort = ${ks.map((k) => en[k]).join(" × ")}. The same job needs the same total effort.`,
    `कुल श्रम = ${ks.map((k) => hi[k]).join(" × ")}। एक ही काम के लिए कुल श्रम बराबर रहता है।`,
    `ਕੁੱਲ ਮਿਹਨਤ = ${ks.map((k) => pa[k]).join(" × ")}। ਇੱਕੋ ਕੰਮ ਲਈ ਕੁੱਲ ਮਿਹਨਤ ਬਰਾਬਰ ਰਹਿੰਦੀ ਹੈ।`);
}
function effortLine(c: Ctx, label: [string, string, string], s: St, ks: K[]): string {
  const v = prodOf(s, ks);
  return c.t(`${label[0]}: ${exprOf(s, ks)} = ${F(v)} units of effort.`,
    `${label[1]}: ${exprOf(s, ks)} = ${F(v)} श्रम-इकाई।`,
    `${label[2]}: ${exprOf(s, ks)} = ${F(v)} ਮਿਹਨਤ-ਇਕਾਈਆਂ।`);
}
const OLD: [string, string, string] = ["Given plan", "दी गई योजना", "ਦਿੱਤੀ ਯੋਜਨਾ"];
const NEW: [string, string, string] = ["New plan", "नई योजना", "ਨਵੀਂ ਯੋਜਨਾ"];
const UNK = {
  N: ["number needed", "आवश्यक संख्या", "ਲੋੜੀਂਦੀ ਗਿਣਤੀ"],
  D: ["days needed", "आवश्यक दिन", "ਲੋੜੀਂਦੇ ਦਿਨ"],
  H: ["hours a day needed", "प्रतिदिन आवश्यक घंटे", "ਰੋਜ਼ਾਨਾ ਲੋੜੀਂਦੇ ਘੰਟੇ"],
  E: ["efficiency needed", "आवश्यक दक्षता", "ਲੋੜੀਂਦੀ ਕੁਸ਼ਲਤਾ"],
} as const;

/** solve the new plan's unknown factor from equal (or scaled) total effort */
function solveFor(c: Ctx, a: St, b: St, k: K, scale: Fr | null, noun = ""): { value: Fr; lines: string[] } {
  if (!scale) { const w = div(b.W, a.W); if (!isOne(w)) scale = w; }
  const ks = keysFor(a, b, k);
  const e1 = prodOf(a, ks);
  const need = scale ? mul(e1, scale) : e1;
  const rest = ks.filter((x) => x !== k);
  const known = prodOf(b, rest);
  const value = div(need, known);
  const lines = [ruleLine(c, ks), effortLine(c, OLD, a, ks)];
  if (scale) lines.push(c.t(`The new job is ${Fi(scale)} times the work, so it needs ${F(e1)} × ${Fi(scale)} = ${F(need)} units of effort.`,
    `नया काम ${Fi(scale)} गुना है, इसलिए श्रम = ${F(e1)} × ${Fi(scale)} = ${F(need)} इकाई चाहिए।`,
    `ਨਵਾਂ ਕੰਮ ${Fi(scale)} ਗੁਣਾ ਹੈ, ਇਸ ਲਈ ਮਿਹਨਤ = ${F(e1)} × ${Fi(scale)} = ${F(need)} ਇਕਾਈਆਂ ਚਾਹੀਦੀ ਹੈ।`));
  if (rest.length > 1) lines.push(c.t(`Known part of the new plan: ${exprOf(b, rest)} = ${F(known)}.`,
    `नई योजना का ज्ञात भाग: ${exprOf(b, rest)} = ${F(known)}।`,
    `ਨਵੀਂ ਯੋਜਨਾ ਦਾ ਜਾਣਿਆ ਹਿੱਸਾ: ${exprOf(b, rest)} = ${F(known)}।`));
  const u = UNK[k];
  const enName = k === "N" && noun ? `${noun} needed` : u[0];
  const dv = rest.length === 1 && rest[0] === "D" ? c.dur(known) : F(known);
  lines.push(c.t(`So the ${enName} = ${F(need)} ÷ ${dv} = ${F(value)}.`, `इसलिए ${u[1]} = ${F(need)} ÷ ${dv} = ${F(value)}।`, `ਇਸ ਲਈ ${u[2]} = ${F(need)} ÷ ${dv} = ${F(value)}।`));
  return { value, lines };
}
const nounOf = (p: Record<string, unknown>) => String((p.context as { resourcePlural?: unknown } | undefined)?.resourcePlural ?? "").replace(/[^a-z -]/giu, "");
const ratioText = (r: Fr) => `${r.n}:${r.d}`;
function dimsWork(p: Record<string, unknown>) {
  const a = frList(p.dimensionsA), b = frList(p.dimensionsB);
  if (!a.length || a.length !== b.length) return null;
  const wa = a.reduce((x, y) => mul(x, y), ONE), wb = b.reduce((x, y) => mul(x, y), ONE);
  return { a, b, wa, wb, ratio: div(wb, wa) };
}
function dimsLine(c: Ctx, d: NonNullable<ReturnType<typeof dimsWork>>): string {
  const ea = d.a.map(F).join(" × "), eb = d.b.map(F).join(" × ");
  return c.t(`Work is proportional to size: first job ${ea} = ${F(d.wa)}, second job ${eb} = ${F(d.wb)}; ratio = ${F(d.wb)} ÷ ${F(d.wa)} = ${Fi(d.ratio)}.`,
    `काम आकार के अनुपात में है: पहला काम ${ea} = ${F(d.wa)}, दूसरा काम ${eb} = ${F(d.wb)}; अनुपात = ${F(d.wb)} ÷ ${F(d.wa)} = ${Fi(d.ratio)}।`,
    `ਕੰਮ ਆਕਾਰ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ: ਪਹਿਲਾ ਕੰਮ ${ea} = ${F(d.wa)}, ਦੂਜਾ ਕੰਮ ${eb} = ${F(d.wb)}; ਅਨੁਪਾਤ = ${F(d.wb)} ÷ ${F(d.wa)} = ${Fi(d.ratio)}।`);
}
const withStates = (fn: (a: St, b: St, p: Record<string, unknown>, c: Ctx) => TmwStepResult | null): Builder => (p, c) => {
  const a = st(p.stateA), b = st(p.stateB);
  return a && b ? fn(a, b, p, c) : null;
};

const CP006_BUILDERS: Record<string, Builder> = {
  findRequiredResourceCount: withStates((a, b, _p, c) => { const r = solveFor(c, a, b, "N", null, nounOf(_p)); return { answer: F(r.value), lines: r.lines }; }),
  findRequiredDays: withStates((a, b, _p, c) => { const r = solveFor(c, a, b, "D", null); return { answer: F(r.value), lines: r.lines }; }),
  findRequiredDailyHours: withStates((a, b, _p, c) => { const r = solveFor(c, a, b, "H", null); return { answer: F(r.value), lines: r.lines }; }),
  findRelativeEfficiency: withStates((a, b, _p, c) => { const r = solveFor(c, a, b, "E", null); return { answer: F(r.value), lines: r.lines }; }),
  findOriginalWorkforceFromChangedSchedule: withStates((a, b, _p, c) => {
    const ks = keysFor(a, b), rest = ks.filter((k) => k !== "N");
    const e2 = prodOf(b, ks), known = prodOf(a, rest), n1 = div(e2, known);
    return {
      answer: F(n1),
      lines: [ruleLine(c, ks),
        c.t(`Actual: ${exprOf(b, ks)} = ${F(e2)} units of effort.`, `वास्तविक: ${exprOf(b, ks)} = ${F(e2)} श्रम-इकाई।`, `ਅਸਲ: ${exprOf(b, ks)} = ${F(e2)} ਮਿਹਨਤ-ਇਕਾਈਆਂ।`),
        c.t(`Planned: original number × ${exprOf(a, rest)} = ${F(e2)}, so original number = ${F(e2)} ÷ ${F(known)} = ${F(n1)}.`,
          `योजना: मूल संख्या × ${exprOf(a, rest)} = ${F(e2)}, इसलिए मूल संख्या = ${F(e2)} ÷ ${F(known)} = ${F(n1)}।`,
          `ਯੋਜਨਾ: ਮੂਲ ਗਿਣਤੀ × ${exprOf(a, rest)} = ${F(e2)}, ਇਸ ਲਈ ਮੂਲ ਗਿਣਤੀ = ${F(e2)} ÷ ${F(known)} = ${F(n1)}।`)],
    };
  }),
  findAdditionalWorkersForDeadline: withStates((a, b, _p, c) => {
    const r = solveFor(c, a, b, "N", null, nounOf(_p)), extra = sub(r.value, a.N);
    if (extra.n <= 0) return null;
    return { answer: F(extra), lines: [...r.lines, c.t(`Extra to hire = ${F(r.value)} − ${F(a.N)} = ${F(extra)}.`, `अतिरिक्त = ${F(r.value)} − ${F(a.N)} = ${F(extra)}।`, `ਵਾਧੂ = ${F(r.value)} − ${F(a.N)} = ${F(extra)}।`)] };
  }),
  findWorkersRemovedForDelay: withStates((a, b, _p, c) => {
    const r = solveFor(c, a, b, "N", null, nounOf(_p)), gone = sub(a.N, r.value);
    if (gone.n <= 0) return null;
    return { answer: F(gone), lines: [...r.lines, c.t(`Can be withdrawn = ${F(a.N)} − ${F(r.value)} = ${F(gone)}.`, `हटाए जा सकते हैं = ${F(a.N)} − ${F(r.value)} = ${F(gone)}।`, `ਹਟਾਏ ਜਾ ਸਕਦੇ ਹਨ = ${F(a.N)} − ${F(r.value)} = ${F(gone)}।`)] };
  }),
  findOvertimeHoursForDeadline: withStates((a, b, _p, c) => {
    const r = solveFor(c, a, b, "H", null), ot = sub(r.value, a.H);
    if (ot.n <= 0) return null;
    return { answer: F(ot), lines: [...r.lines, c.t(`Overtime = ${F(r.value)} − ${F(a.H)} = ${F(ot)} hours a day.`, `अतिरिक्त समय = ${F(r.value)} − ${F(a.H)} = प्रतिदिन ${F(ot)} घंटे।`, `ਵਾਧੂ ਸਮਾਂ = ${F(r.value)} − ${F(a.H)} = ਰੋਜ਼ਾਨਾ ${F(ot)} ਘੰਟੇ।`)] };
  }),
  findPercentScheduleDelay: withStates((a, b, _p, c) => {
    const r = solveFor(c, a, b, "D", null), inc = div(sub(r.value, a.D), a.D);
    if (inc.n <= 0) return null;
    return { answer: P(inc), lines: [...r.lines, c.t(`Increase = (${F(r.value)} − ${F(a.D)}) ÷ ${F(a.D)} × 100 = ${P(inc)}.`, `वृद्धि = (${F(r.value)} − ${F(a.D)}) ÷ ${F(a.D)} × 100 = ${P(inc)}।`, `ਵਾਧਾ = (${F(r.value)} − ${F(a.D)}) ÷ ${F(a.D)} × 100 = ${P(inc)}।`)] };
  }),
  findCompletionTimeAfterAbsenteeism: withStates((a, b, p, c) => {
    const pct = parse(p.absentPercent), active = mul(a.N, sub(ONE, div(pct, HUNDRED)));
    const ks = keysFor(a, b).filter((k) => k !== "N" && k !== "D"), e1 = mul(a.N, a.D), d = div(e1, active);
    if (ks.length) return null;
    return {
      answer: F(d),
      lines: [
        c.t(`Present = ${F(a.N)} × (1 − ${F(pct)}/100) = ${F(active)}.`, `उपस्थित = ${F(a.N)} × (1 − ${F(pct)}/100) = ${F(active)}।`, `ਹਾਜ਼ਰ = ${F(a.N)} × (1 − ${F(pct)}/100) = ${F(active)}।`),
        c.t(`Total effort = ${F(a.N)} × ${F(a.D)} = ${F(e1)} units, the same for any team size.`, `कुल श्रम = ${F(a.N)} × ${F(a.D)} = ${F(e1)} इकाई, टीम छोटी हो या बड़ी।`, `ਕੁੱਲ ਮਿਹਨਤ = ${F(a.N)} × ${F(a.D)} = ${F(e1)} ਇਕਾਈਆਂ, ਟੀਮ ਛੋਟੀ ਹੋਵੇ ਜਾਂ ਵੱਡੀ।`),
        c.t(`Days = ${F(e1)} ÷ ${F(active)} = ${c.dur(d)}.`, `दिन = ${F(e1)} ÷ ${F(active)} = ${c.dur(d)}।`, `ਦਿਨ = ${F(e1)} ÷ ${F(active)} = ${c.dur(d)}।`),
      ],
    };
  }),
  findWorkQuantity: withStates((a, b, _p, c) => {
    const ks = keysFor(a, b).filter((k) => k !== "E");
    const e1 = prodOf(a, ks), per = div(a.W, e1), e2 = prodOf(b, ks), w2 = mul(per, e2);
    return {
      answer: F(w2),
      lines: [
        c.t(`Output per unit of effort = ${F(a.W)} ÷ (${exprOf(a, ks)}) = ${F(a.W)} ÷ ${F(e1)} = ${F(per)}.`, `प्रति श्रम-इकाई उत्पादन = ${F(a.W)} ÷ (${exprOf(a, ks)}) = ${F(a.W)} ÷ ${F(e1)} = ${F(per)}।`, `ਪ੍ਰਤੀ ਮਿਹਨਤ-ਇਕਾਈ ਉਤਪਾਦਨ = ${F(a.W)} ÷ (${exprOf(a, ks)}) = ${F(a.W)} ÷ ${F(e1)} = ${F(per)}।`),
        c.t(`New effort = ${exprOf(b, ks)} = ${F(e2)}.`, `नया श्रम = ${exprOf(b, ks)} = ${F(e2)}।`, `ਨਵੀਂ ਮਿਹਨਤ = ${exprOf(b, ks)} = ${F(e2)}।`),
        c.t(`Output = ${F(e2)} × ${F(per)} = ${F(w2)}.`, `उत्पादन = ${F(e2)} × ${F(per)} = ${F(w2)}।`, `ਉਤਪਾਦਨ = ${F(e2)} × ${F(per)} = ${F(w2)}।`),
      ],
    };
  }),
  findWorkQuantityRatio: withStates((a, b, _p, c) => {
    const ks = keysFor(a, b), e1 = prodOf(a, ks), e2 = prodOf(b, ks), r = div(e2, e1);
    return {
      answer: ratioText(r),
      lines: [ruleLine(c, ks), effortLine(c, ["Plan I", "पहली योजना", "ਪਹਿਲੀ ਯੋਜਨਾ"], a, ks), effortLine(c, ["Plan II", "दूसरी योजना", "ਦੂਜੀ ਯੋਜਨਾ"], b, ks),
        c.t(`Plan II : Plan I = ${F(e2)} : ${F(e1)} = ${ratioText(r)}.`, `दूसरी योजना : पहली योजना = ${F(e2)} : ${F(e1)} = ${ratioText(r)}।`, `ਦੂਜੀ ਯੋਜਨਾ : ਪਹਿਲੀ ਯੋਜਨਾ = ${F(e2)} : ${F(e1)} = ${ratioText(r)}।`)],
    };
  }),
  findPercentWorkCompletedFromResourceHours: withStates((a, b, _p, c) => {
    const ks = keysFor(a, b), e1 = prodOf(a, ks), e2 = prodOf(b, ks), f = div(e2, e1);
    if (f.n > f.d) return null;
    return {
      answer: P(f),
      lines: [ruleLine(c, ks), c.t(`Whole job: ${exprOf(a, ks)} = ${F(e1)} units.`, `पूरा काम: ${exprOf(a, ks)} = ${F(e1)} इकाई।`, `ਪੂਰਾ ਕੰਮ: ${exprOf(a, ks)} = ${F(e1)} ਇਕਾਈਆਂ।`),
        c.t(`Done: ${exprOf(b, ks)} = ${F(e2)} units.`, `किया गया: ${exprOf(b, ks)} = ${F(e2)} इकाई।`, `ਕੀਤਾ: ${exprOf(b, ks)} = ${F(e2)} ਇਕਾਈਆਂ।`),
        c.t(`Share done = ${F(e2)} ÷ ${F(e1)} × 100 = ${P(f)}.`, `पूरा हुआ भाग = ${F(e2)} ÷ ${F(e1)} × 100 = ${P(f)}।`, `ਪੂਰਾ ਹੋਇਆ ਹਿੱਸਾ = ${F(e2)} ÷ ${F(e1)} × 100 = ${P(f)}।`)],
    };
  }),
  findRemainingDaysFromActualProgress: (p, c) => {
    const d = parse(p.elapsedDays), f = parse(p.completedFraction), per = div(f, d), left = sub(ONE, f), days = div(left, per);
    if (left.n <= 0) return null;
    return {
      answer: F(days),
      lines: [
        c.t(`Work per day = ${F(f)} ÷ ${F(d)} = ${F(per)}.`, `प्रति दिन काम = ${F(f)} ÷ ${F(d)} = ${F(per)}।`, `ਪ੍ਰਤੀ ਦਿਨ ਕੰਮ = ${F(f)} ÷ ${F(d)} = ${F(per)}।`),
        c.t(`Work left = 1 − ${F(f)} = ${F(left)}.`, `बचा काम = 1 − ${F(f)} = ${F(left)}।`, `ਬਾਕੀ ਕੰਮ = 1 − ${F(f)} = ${F(left)}।`),
        c.t(`More days = ${F(left)} ÷ ${F(per)} = ${c.dur(days)}.`, `और दिन = ${F(left)} ÷ ${F(per)} = ${c.dur(days)}।`, `ਹੋਰ ਦਿਨ = ${F(left)} ÷ ${F(per)} = ${c.dur(days)}।`),
      ],
    };
  },
  findExtraWorkersFromPlannedVsActualProgress: withStates((a, _b, p, c) => {
    const d = parse(p.elapsedDays), f = parse(p.completedFraction), md = mul(a.N, d);
    const left = sub(ONE, f), dLeft = sub(a.D, d), mdLeft = div(mul(left, md), f), need = div(mdLeft, dLeft), extra = sub(need, a.N);
    if (dLeft.n <= 0 || extra.n <= 0) return null;
    return {
      answer: F(extra),
      lines: [
        c.t(`In ${c.dur(d)}, ${F(a.N)} × ${F(d)} = ${F(md)} units of effort did ${F(f)} of the work.`, `${c.durO(d)} में ${F(a.N)} × ${F(d)} = ${F(md)} श्रम-इकाई से काम का ${F(f)} भाग हुआ।`, `${c.durO(d)} ਵਿੱਚ ${F(a.N)} × ${F(d)} = ${F(md)} ਮਿਹਨਤ-ਇਕਾਈਆਂ ਨਾਲ ਕੰਮ ਦਾ ${F(f)} ਹਿੱਸਾ ਹੋਇਆ।`),
        c.t(`Work left = 1 − ${F(f)} = ${F(left)}, which needs ${F(md)} × ${F(left)} ÷ ${F(f)} = ${F(mdLeft)} units.`, `बचा काम = 1 − ${F(f)} = ${F(left)}, इसके लिए ${F(md)} × ${F(left)} ÷ ${F(f)} = ${F(mdLeft)} इकाई चाहिए।`, `ਬਾਕੀ ਕੰਮ = 1 − ${F(f)} = ${F(left)}, ਇਸ ਲਈ ${F(md)} × ${F(left)} ÷ ${F(f)} = ${F(mdLeft)} ਇਕਾਈਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।`),
        c.t(`Days left = ${F(a.D)} − ${F(d)} = ${F(dLeft)}, so number needed = ${F(mdLeft)} ÷ ${F(dLeft)} = ${F(need)}.`, `बचे दिन = ${F(a.D)} − ${F(d)} = ${F(dLeft)}, इसलिए आवश्यक संख्या = ${F(mdLeft)} ÷ ${F(dLeft)} = ${F(need)}।`, `ਬਾਕੀ ਦਿਨ = ${F(a.D)} − ${F(d)} = ${F(dLeft)}, ਇਸ ਲਈ ਲੋੜੀਂਦੀ ਗਿਣਤੀ = ${F(mdLeft)} ÷ ${F(dLeft)} = ${F(need)}।`),
        c.t(`Extra to hire = ${F(need)} − ${F(a.N)} = ${F(extra)}.`, `अतिरिक्त = ${F(need)} − ${F(a.N)} = ${F(extra)}।`, `ਵਾਧੂ = ${F(need)} − ${F(a.N)} = ${F(extra)}।`),
      ],
    };
  }),
  findShiftCountForProductionTarget: withStates((a, b, _p, c) => {
    const per = mul(b.N, a.E), s = div(b.W, per);
    return {
      answer: F(s),
      lines: [
        c.t(`Output per shift = ${F(b.N)} × ${F(a.E)} = ${F(per)}.`, `प्रति पाली उत्पादन = ${F(b.N)} × ${F(a.E)} = ${F(per)}।`, `ਪ੍ਰਤੀ ਸ਼ਿਫ਼ਟ ਉਤਪਾਦਨ = ${F(b.N)} × ${F(a.E)} = ${F(per)}।`),
        c.t(`Shifts = ${F(b.W)} ÷ ${F(per)} = ${F(s)}.`, `पालियाँ = ${F(b.W)} ÷ ${F(per)} = ${F(s)}।`, `ਸ਼ਿਫ਼ਟਾਂ = ${F(b.W)} ÷ ${F(per)} = ${F(s)}।`),
      ],
    };
  }),
  findDimensionalWorkRatio: (p, c) => {
    const d = dimsWork(p);
    return d && { answer: ratioText(d.ratio), lines: [dimsLine(c, d), c.t(`Second : first = ${ratioText(d.ratio)}.`, `दूसरा : पहला = ${ratioText(d.ratio)}।`, `ਦੂਜਾ : ਪਹਿਲਾ = ${ratioText(d.ratio)}।`)] };
  },
  findWorkersForChangedDimensions: withStates((a, b, p, c) => {
    const d = dimsWork(p);
    if (!d) return null;
    const r = solveFor(c, a, b, "N", d.ratio, nounOf(p));
    return { answer: F(r.value), lines: [dimsLine(c, d), ...r.lines] };
  }),
  findDaysForChangedDimensions: withStates((a, b, p, c) => {
    const d = dimsWork(p);
    if (!d) return null;
    const r = solveFor(c, a, b, "D", d.ratio);
    return { answer: F(r.value), lines: [dimsLine(c, d), ...r.lines] };
  }),
  findResourceDurationAfterPopulationChange: (p, c) => {
    const n1 = parse(p.initialPopulation), n2 = parse(p.changedPopulation), e = parse(p.elapsedBeforePopulationChange);
    const a = st(p.stateA);
    if (!a) return null;
    const leftDays = sub(a.D, e), stock = mul(n1, leftDays), d = div(stock, n2);
    if (leftDays.n <= 0) return null;
    return {
      answer: F(d),
      lines: [
        c.t(`After ${c.dur(e)}, the food left would feed ${F(n1)} people for ${F(a.D)} − ${F(e)} = ${c.dur(leftDays)}.`, `${c.dur(e)} बाद बचा भोजन ${F(n1)} लोगों के लिए ${F(a.D)} − ${F(e)} = ${c.dur(leftDays)} चलता।`, `${c.dur(e)} ਬਾਅਦ ਬਚਿਆ ਭੋਜਨ ${F(n1)} ਲੋਕਾਂ ਲਈ ${F(a.D)} − ${F(e)} = ${c.dur(leftDays)} ਚੱਲਦਾ।`),
        c.t(`Food left = ${F(n1)} × ${F(leftDays)} = ${F(stock)} person-days.`, `बचा भोजन = ${F(n1)} × ${F(leftDays)} = ${F(stock)} व्यक्ति-दिन।`, `ਬਚਿਆ ਭੋਜਨ = ${F(n1)} × ${F(leftDays)} = ${F(stock)} ਵਿਅਕਤੀ-ਦਿਨ।`),
        c.t(`For ${F(n2)} people it lasts ${F(stock)} ÷ ${F(n2)} = ${c.dur(d)}.`, `${F(n2)} लोगों के लिए यह ${F(stock)} ÷ ${F(n2)} = ${c.dur(d)} चलेगा।`, `${F(n2)} ਲੋਕਾਂ ਲਈ ਇਹ ${F(stock)} ÷ ${F(n2)} = ${c.dur(d)} ਚੱਲੇਗਾ।`),
      ],
    };
  },
  findCompletionWithBatchWorkerAdditions: withStates((a, _b, p, c) => {
    const total = mul(a.N, a.D), n0 = parse(p.initialBatchResources), step = parse(p.batchAddition);
    let done = fr(0), day = 0, crew = n0;
    const crews: Fr[] = [];
    while (sub(total, done).n > 0 && day < 60) { crews.push(crew); done = add(done, crew); crew = add(crew, step); day++; }
    if (day >= 60) return null;
    const over = sub(done, total), last = crews.at(-1)!;
    const T = over.n === 0 ? fr(day) : add(fr(day - 1), div(sub(last, over), last));
    return {
      answer: F(T),
      lines: [
        c.t(`Total work = ${F(a.N)} × ${F(a.D)} = ${F(total)} units (one unit = one person for one day).`, `कुल काम = ${F(a.N)} × ${F(a.D)} = ${F(total)} इकाई (एक इकाई = एक व्यक्ति का एक दिन)।`, `ਕੁੱਲ ਕੰਮ = ${F(a.N)} × ${F(a.D)} = ${F(total)} ਇਕਾਈਆਂ (ਇੱਕ ਇਕਾਈ = ਇੱਕ ਵਿਅਕਤੀ ਦਾ ਇੱਕ ਦਿਨ)।`),
        c.t(`Day by day the team is ${crews.map(F).join(", ")}; running total ${plus(crews)} = ${F(done)}.`, `हर दिन टीम: ${crews.map(F).join(", ")}; कुल ${plus(crews)} = ${F(done)}।`, `ਹਰ ਦਿਨ ਟੀਮ: ${crews.map(F).join(", ")}; ਕੁੱਲ ${plus(crews)} = ${F(done)}।`),
        over.n === 0
          ? c.t(`This reaches ${F(total)} exactly at the end of day ${day}, so it takes ${c.dur(T)}.`, `यह ठीक ${day}वें दिन के अंत में ${F(total)} होता है, इसलिए ${c.dur(T)} लगते हैं।`, `ਇਹ ਠੀਕ ${day}ਵੇਂ ਦਿਨ ਦੇ ਅੰਤ ਤੇ ${F(total)} ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${c.dur(T)} ਲੱਗਦੇ ਹਨ।`)
          : c.t(`On the last day only ${F(sub(last, over))} of ${F(last)} units are needed, so time = ${day - 1} + ${F(sub(last, over))}/${F(last)} = ${c.dur(T)}.`, `आखिरी दिन ${F(last)} में से केवल ${F(sub(last, over))} इकाई चाहिए, इसलिए समय = ${day - 1} + ${F(sub(last, over))}/${F(last)} = ${c.dur(T)}।`, `ਆਖ਼ਰੀ ਦਿਨ ${F(last)} ਵਿੱਚੋਂ ਸਿਰਫ਼ ${F(sub(last, over))} ਇਕਾਈਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਸਮਾਂ = ${day - 1} + ${F(sub(last, over))}/${F(last)} = ${c.dur(T)}।`),
      ],
    };
  }),
  findEquivalentResourceTime: withStates((a, _b, _p, c) => {
    const v = mul(a.N, a.D);
    return { answer: F(v), lines: [
      c.t(`Equivalent effort = number × time.`, `समतुल्य श्रम = संख्या × समय।`, `ਬਰਾਬਰ ਮਿਹਨਤ = ਗਿਣਤੀ × ਸਮਾਂ।`),
      c.t(`= ${F(a.N)} × ${F(a.D)} = ${F(v)}.`, `= ${F(a.N)} × ${F(a.D)} = ${F(v)}।`, `= ${F(a.N)} × ${F(a.D)} = ${F(v)}।`)] };
  }),
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-007: mixed crews of different categories (men, women, machines…)  */

interface Cat { singular: string; plural: string; efficiency: Fr }
function cats(p: Record<string, unknown>): Cat[] | null {
  const raw = (p.context as { categories?: unknown } | undefined)?.categories;
  if (!Array.isArray(raw) || raw.length < 2) return null;
  return raw.map((x: any) => ({ singular: String(x?.singular ?? ""), plural: String(x?.plural ?? ""), efficiency: parse(x?.efficiency) }));
}
/** "3 heavy-duty machines" in the question's own wording, localized */
function catName(c: Ctx, cs: Cat[], i: number, count: Fr | null): string {
  const raw = count && isOne(count) ? cs[i]!.singular : count ? cs[i]!.plural : cs[i]!.singular;
  const name = c.t(displayCategory(raw), cp007Copy(raw, "hi"), cp007Copy(raw, "pa"));
  return count ? `${F(count)} ${name}` : name;
}
function crewName(c: Ctx, cs: Cat[], crew: Fr[]): string {
  const parts = crew.map((n, i) => (n.n === 0 ? null : catName(c, cs, i, n))).filter((x): x is string => !!x);
  const and = c.t(" and ", " और ", " ਅਤੇ ");
  return parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join(", ")}${and}${parts.at(-1)}`;
}
const crewRate = (cs: Cat[], crew: Fr[]) => sum(crew.map((n, i) => mul(n, cs[i]!.efficiency)));
const crewExpr = (cs: Cat[], crew: Fr[]) => crew.map((n, i) => ({ n, e: cs[i]!.efficiency })).filter((x) => x.n.n !== 0).map((x) => `${F(x.n)} × ${F(x.e)}`).join(" + ");
function rateLine(c: Ctx, cs: Cat[], crew: Fr[], label?: [string, string, string]): string {
  const r = crewRate(cs, crew), who = crewName(c, cs, crew);
  return c.t(`${label ? `${label[0]}: ` : ""}${who} together do ${crewExpr(cs, crew)} = ${F(r)} per ${c.u1}.`,
    `${label ? `${label[1]}: ` : ""}${who} मिलकर प्रति ${c.u1} ${crewExpr(cs, crew)} = ${F(r)} करते हैं।`,
    `${label ? `${label[2]}: ` : ""}${who} ਮਿਲ ਕੇ ਪ੍ਰਤੀ ${c.u1} ${crewExpr(cs, crew)} = ${F(r)} ਕਰਦੇ ਹਨ।`);
}
const ratioOf = (xs: Fr[]) => {
  const L = xs.reduce((a, x) => lcmInt(a, x.d), 1), ints = xs.map((x) => (x.n * L) / x.d), g = ints.reduce((a, b) => gcd(a, b), 0) || 1;
  return ints.map((v) => v / g).join(":");
};
const crewOf = (v: unknown) => frList(v);
const withCats = (fn: (cs: Cat[], p: Record<string, unknown>, c: Ctx) => TmwStepResult | null): Builder => (p, c) => {
  const cs = cats(p);
  return cs ? fn(cs, p, c) : null;
};
const tIdx = (p: Record<string, unknown>) => Number(p.targetCategoryIndex ?? p.replacementCategoryIndex ?? 0);

const CP007_BUILDERS: Record<string, Builder> = {
  findTwoCategoryEfficiencyRatio: withCats((cs, p, c) => {
    const s = Number(p.sourceCategoryIndex ?? 0), r = Number(p.replacementCategoryIndex ?? 1);
    const a = crewOf(p.crewA)[s]!, b = crewOf(p.crewB)[r]!;
    if (a.n === 0 || b.n === 0) return null;
    const ratio = ratioOf([b, a]);
    return { answer: ratio, lines: [
      c.t(`${catName(c, cs, s, a)} do the same work in the same time as ${catName(c, cs, r, b)}, so ${F(a)} × (one ${catName(c, cs, s, null)}) = ${F(b)} × (one ${catName(c, cs, r, null)}).`,
        `${catName(c, cs, s, a)} उतने ही समय में उतना काम करते हैं जितना ${catName(c, cs, r, b)}, इसलिए ${F(a)} × (एक ${catName(c, cs, s, null)}) = ${F(b)} × (एक ${catName(c, cs, r, null)})।`,
        `${catName(c, cs, s, a)} ਉਨੇ ਹੀ ਸਮੇਂ ਵਿੱਚ ਓਨਾ ਕੰਮ ਕਰਦੇ ਹਨ ਜਿੰਨਾ ${catName(c, cs, r, b)}, ਇਸ ਲਈ ${F(a)} × (ਇੱਕ ${catName(c, cs, s, null)}) = ${F(b)} × (ਇੱਕ ${catName(c, cs, r, null)})।`),
      c.t(`Fewer members doing the same work means each is stronger: efficiency ratio = ${F(b)} : ${F(a)} = ${ratio}.`,
        `कम सदस्य उतना ही काम करें तो हर एक अधिक कुशल है: दक्षता अनुपात = ${F(b)} : ${F(a)} = ${ratio}।`,
        `ਘੱਟ ਮੈਂਬਰ ਓਨਾ ਹੀ ਕੰਮ ਕਰਨ ਤਾਂ ਹਰ ਇੱਕ ਵੱਧ ਕੁਸ਼ਲ ਹੈ: ਕੁਸ਼ਲਤਾ ਅਨੁਪਾਤ = ${F(b)} : ${F(a)} = ${ratio}।`)] };
  }),
  findThreeCategoryEfficiencyRatio: withCats((cs, _p, c) => {
    if (cs.length < 3) return null;
    const [e0, e1, e2] = cs.map((x) => x.efficiency) as [Fr, Fr, Fr];
    // stem: e1 of cat0 ≡ e0 of cat1; e2 of cat1 ≡ e1 of cat2
    const r1 = ratioOf([e0, e1]).split(":").map(Number), r2 = ratioOf([e1, e2]).split(":").map(Number);
    const mid = lcmInt(r1[1]!, r2[0]!), x = (r1[0]! * mid) / r1[1]!, z = (r2[1]! * mid) / r2[0]!;
    const g = gcd(gcd(x, mid), z), ans = [x / g, mid / g, z / g].join(":");
    const n = (i: number) => catName(c, cs, i, null);
    return { answer: ans, lines: [
      c.t(`First fact: ${catName(c, cs, 0, e1)} = ${catName(c, cs, 1, e0)}, so ${n(0)} : ${n(1)} = ${F(e0)} : ${F(e1)} = ${r1.join(":")}.`,
        `पहली बात: ${catName(c, cs, 0, e1)} = ${catName(c, cs, 1, e0)}, इसलिए ${n(0)} : ${n(1)} = ${F(e0)} : ${F(e1)} = ${r1.join(":")}।`,
        `ਪਹਿਲੀ ਗੱਲ: ${catName(c, cs, 0, e1)} = ${catName(c, cs, 1, e0)}, ਇਸ ਲਈ ${n(0)} : ${n(1)} = ${F(e0)} : ${F(e1)} = ${r1.join(":")}।`),
      c.t(`Second fact: ${catName(c, cs, 1, e2)} = ${catName(c, cs, 2, e1)}, so ${n(1)} : ${n(2)} = ${F(e1)} : ${F(e2)} = ${r2.join(":")}.`,
        `दूसरी बात: ${catName(c, cs, 1, e2)} = ${catName(c, cs, 2, e1)}, इसलिए ${n(1)} : ${n(2)} = ${F(e1)} : ${F(e2)} = ${r2.join(":")}।`,
        `ਦੂਜੀ ਗੱਲ: ${catName(c, cs, 1, e2)} = ${catName(c, cs, 2, e1)}, ਇਸ ਲਈ ${n(1)} : ${n(2)} = ${F(e1)} : ${F(e2)} = ${r2.join(":")}।`),
      c.t(`Make the middle term equal (${mid}): ${x} : ${mid} : ${z}, which simplifies to ${ans}.`,
        `बीच वाला पद बराबर करें (${mid}): ${x} : ${mid} : ${z}, सरल रूप ${ans}।`,
        `ਵਿਚਕਾਰਲਾ ਪਦ ਬਰਾਬਰ ਕਰੋ (${mid}): ${x} : ${mid} : ${z}, ਸਰਲ ਰੂਪ ${ans}।`)] };
  }),
  findMixedCrewCompletionTime: withCats((cs, p, c) => {
    const crew = crewOf(p.crewA), W = parse(p.workA), r = crewRate(cs, crew), T = div(W, r);
    return { answer: c.dur(T), lines: [rateLine(c, cs, crew),
      c.t(`Time = ${F(W)} ÷ ${F(r)} = ${c.dur(T)}.`, `समय = ${F(W)} ÷ ${F(r)} = ${c.dur(T)}।`, `ਸਮਾਂ = ${F(W)} ÷ ${F(r)} = ${c.dur(T)}।`)] };
  }),
  findMixedCrewOutput: withCats((cs, p, c) => {
    const crew = crewOf(p.crewA), D = parse(p.daysA), r = crewRate(cs, crew), W = mul(r, D);
    return { answer: F(W), lines: [rateLine(c, cs, crew),
      c.t(`In ${c.dur(D)}: ${F(r)} × ${F(D)} = ${F(W)}.`, `${c.durO(D)} में: ${F(r)} × ${F(D)} = ${F(W)}।`, `${c.durO(D)} ਵਿੱਚ: ${F(r)} × ${F(D)} = ${F(W)}।`)] };
  }),
  findHeterogeneousGroupRate: withCats((cs, p, c) => {
    const crew = crewOf(p.crewA);
    return { answer: F(crewRate(cs, crew)), lines: [
      c.t(`Add each type's output: number × output of one.`, `हर प्रकार का उत्पादन जोड़ें: संख्या × एक का उत्पादन।`, `ਹਰ ਕਿਸਮ ਦਾ ਉਤਪਾਦਨ ਜੋੜੋ: ਗਿਣਤੀ × ਇੱਕ ਦਾ ਉਤਪਾਦਨ।`),
      rateLine(c, cs, crew)] };
  }),
  findEquivalentCategoryCount: withCats((cs, p, c) => {
    const s = Number(p.sourceCategoryIndex ?? 0), t = Number(p.targetCategoryIndex ?? p.replacementCategoryIndex ?? 1);
    const a = crewOf(p.crewA)[s]!, es = cs[s]!.efficiency, et = cs[t]!.efficiency, out = mul(a, es), n = div(out, et);
    return { answer: F(n), lines: [
      c.t(`Efficiencies: one ${catName(c, cs, s, null)} = ${F(es)}, one ${catName(c, cs, t, null)} = ${F(et)}.`,
        `दक्षता: एक ${catName(c, cs, s, null)} = ${F(es)}, एक ${catName(c, cs, t, null)} = ${F(et)}।`,
        `ਕੁਸ਼ਲਤਾ: ਇੱਕ ${catName(c, cs, s, null)} = ${F(es)}, ਇੱਕ ${catName(c, cs, t, null)} = ${F(et)}।`),
      c.t(`${catName(c, cs, s, a)} give ${F(a)} × ${F(es)} = ${F(out)}.`, `${catName(c, cs, s, a)} का काम = ${F(a)} × ${F(es)} = ${F(out)}।`, `${catName(c, cs, s, a)} ਦਾ ਕੰਮ = ${F(a)} × ${F(es)} = ${F(out)}।`),
      c.t(`Number needed = ${F(out)} ÷ ${F(et)} = ${F(n)}.`, `आवश्यक संख्या = ${F(out)} ÷ ${F(et)} = ${F(n)}।`, `ਲੋੜੀਂਦੀ ਗਿਣਤੀ = ${F(out)} ÷ ${F(et)} = ${F(n)}।`)] };
  }),
  findUnknownCategoryCountForTargetTime: withCats((cs, p, c) => {
    const t = tIdx(p), crew = crewOf(p.crewA), W = parse(p.workA), D = parse(p.daysA);
    const need = div(W, D), have = crewRate(cs, crew), gap = sub(need, have), n = div(gap, cs[t]!.efficiency);
    if (gap.n <= 0) return null;
    return { answer: F(n), lines: [
      c.t(`Needed rate = ${F(W)} ÷ ${F(D)} = ${F(need)} per ${c.u1}.`, `आवश्यक दर = ${F(W)} ÷ ${F(D)} = ${F(need)} प्रति ${c.u1}।`, `ਲੋੜੀਂਦੀ ਦਰ = ${F(W)} ÷ ${F(D)} = ${F(need)} ਪ੍ਰਤੀ ${c.u1}।`),
      rateLine(c, cs, crew),
      c.t(`Shortfall = ${F(need)} − ${F(have)} = ${F(gap)}; one ${catName(c, cs, t, null)} gives ${F(cs[t]!.efficiency)}, so add ${F(gap)} ÷ ${F(cs[t]!.efficiency)} = ${F(n)}.`,
        `कमी = ${F(need)} − ${F(have)} = ${F(gap)}; एक ${catName(c, cs, t, null)} ${F(cs[t]!.efficiency)} देता है, इसलिए ${F(gap)} ÷ ${F(cs[t]!.efficiency)} = ${F(n)} जोड़ें।`,
        `ਘਾਟ = ${F(need)} − ${F(have)} = ${F(gap)}; ਇੱਕ ${catName(c, cs, t, null)} ${F(cs[t]!.efficiency)} ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ${F(gap)} ÷ ${F(cs[t]!.efficiency)} = ${F(n)} ਜੋੜੋ।`)] };
  }),
  findCrewCompositionFromTwoOutputFacts: withCats((cs, p, c) => {
    const WA = parse(p.workA), DA = parse(p.daysA), WB = parse(p.workB), DB = parse(p.daysB);
    const r1 = div(WA, DA), r2 = div(WB, DB), extra = sub(r2, r1), m = div(extra, cs[0]!.efficiency);
    const w = div(sub(r1, mul(m, cs[0]!.efficiency)), cs[1]!.efficiency);
    if (m.n <= 0 || w.n < 0) return null;
    const n0 = catName(c, cs, 0, null), n1 = catName(c, cs, 1, null);
    return { answer: `${F(m)} ${F(w)}`, lines: [
      c.t(`First team per ${c.u1}: ${F(WA)} ÷ ${F(DA)} = ${F(r1)}. Second team per ${c.u1}: ${F(WB)} ÷ ${F(DB)} = ${F(r2)}.`,
        `पहली टीम प्रति ${c.u1}: ${F(WA)} ÷ ${F(DA)} = ${F(r1)}। दूसरी टीम प्रति ${c.u1}: ${F(WB)} ÷ ${F(DB)} = ${F(r2)}।`,
        `ਪਹਿਲੀ ਟੀਮ ਪ੍ਰਤੀ ${c.u1}: ${F(WA)} ÷ ${F(DA)} = ${F(r1)}। ਦੂਜੀ ਟੀਮ ਪ੍ਰਤੀ ${c.u1}: ${F(WB)} ÷ ${F(DB)} = ${F(r2)}।`),
      c.t(`The only change is the extra ${n0}s (as many again), so they add ${F(r2)} − ${F(r1)} = ${F(extra)}; number of ${n0}s = ${F(extra)} ÷ ${F(cs[0]!.efficiency)} = ${F(m)}.`,
        `फर्क केवल उतने ही अतिरिक्त ${n0} का है, जो ${F(r2)} − ${F(r1)} = ${F(extra)} जोड़ते हैं; ${n0} की संख्या = ${F(extra)} ÷ ${F(cs[0]!.efficiency)} = ${F(m)}।`,
        `ਫ਼ਰਕ ਸਿਰਫ਼ ਓਨੇ ਹੀ ਵਾਧੂ ${n0} ਦਾ ਹੈ, ਜੋ ${F(r2)} − ${F(r1)} = ${F(extra)} ਜੋੜਦੇ ਹਨ; ${n0} ਦੀ ਗਿਣਤੀ = ${F(extra)} ÷ ${F(cs[0]!.efficiency)} = ${F(m)}।`),
      c.t(`${n1.charAt(0).toUpperCase()}${n1.slice(1)}s: (${F(r1)} − ${F(m)} × ${F(cs[0]!.efficiency)}) ÷ ${F(cs[1]!.efficiency)} = ${F(w)}.`,
        `${n1}: (${F(r1)} − ${F(m)} × ${F(cs[0]!.efficiency)}) ÷ ${F(cs[1]!.efficiency)} = ${F(w)}।`,
        `${n1}: (${F(r1)} − ${F(m)} × ${F(cs[0]!.efficiency)}) ÷ ${F(cs[1]!.efficiency)} = ${F(w)}।`)] };
  }),
  findCategoryRateFromWeightedCrewFacts: withCats((cs, p, c) => {
    const crews = (Array.isArray(p.pairwiseCrews) ? p.pairwiseCrews : []).map((x) => frList(x));
    const rates = frList(p.pairwiseRates), t = tIdx(p);
    if (crews.length !== 3 || rates.length !== 3 || cs.length < 3) return null;
    // Cramer's rule
    const det = (m: Fr[][]) => sub(add(add(mul(m[0]![0]!, sub(mul(m[1]![1]!, m[2]![2]!), mul(m[1]![2]!, m[2]![1]!))),
      mul(m[0]![2]!, sub(mul(m[1]![0]!, m[2]![1]!), mul(m[1]![1]!, m[2]![0]!)))), fr(0)),
      mul(m[0]![1]!, sub(mul(m[1]![0]!, m[2]![2]!), mul(m[1]![2]!, m[2]![0]!))));
    const D = det(crews);
    if (D.n === 0) return null;
    const vals = [0, 1, 2].map((j) => div(det(crews.map((row, i) => row.map((v, k) => (k === j ? rates[i]! : v)))), D));
    const sym = ["x", "y", "z"];
    const eq = (row: Fr[], r: Fr, show?: Fr[]) => `\\(${row.map((v, k) => (v.n === 0 ? null : `${v.n === v.d ? "" : F(v)}${show ? `(${F(show[k]!)})` : sym[k]}`)).filter(Boolean).join(" + ")} = ${F(r)}\\)`;
    return { answer: F(vals[t]!), lines: [
      c.t(`Let one ${catName(c, cs, 0, null)}, ${catName(c, cs, 1, null)}, ${catName(c, cs, 2, null)} do \\(x, y, z\\) per ${c.u1}: ${crews.map((r, i) => eq(r, rates[i]!)).join(", ")}.`,
        `मान लें एक ${catName(c, cs, 0, null)}, ${catName(c, cs, 1, null)}, ${catName(c, cs, 2, null)} प्रति ${c.u1} \\(x, y, z\\) करते हैं: ${crews.map((r, i) => eq(r, rates[i]!)).join(", ")}।`,
        `ਮੰਨ ਲਓ ਇੱਕ ${catName(c, cs, 0, null)}, ${catName(c, cs, 1, null)}, ${catName(c, cs, 2, null)} ਪ੍ਰਤੀ ${c.u1} \\(x, y, z\\) ਕਰਦੇ ਹਨ: ${crews.map((r, i) => eq(r, rates[i]!)).join(", ")}।`),
      c.t(`Solving the three equations together gives \\(x = ${F(vals[0]!)}, y = ${F(vals[1]!)}, z = ${F(vals[2]!)}\\).`,
        `तीनों समीकरण हल करने पर \\(x = ${F(vals[0]!)}, y = ${F(vals[1]!)}, z = ${F(vals[2]!)}\\)।`,
        `ਤਿੰਨੇ ਸਮੀਕਰਨ ਹੱਲ ਕਰਨ ਤੇ \\(x = ${F(vals[0]!)}, y = ${F(vals[1]!)}, z = ${F(vals[2]!)}\\)।`),
      c.t(`Check: ${crews.map((r, i) => eq(r, rates[i]!, vals)).join(", ")}. One ${catName(c, cs, t, null)} = ${F(vals[t]!)} per ${c.u1}.`,
        `जाँच: ${crews.map((r, i) => eq(r, rates[i]!, vals)).join(", ")}। एक ${catName(c, cs, t, null)} = प्रति ${c.u1} ${F(vals[t]!)}।`,
        `ਜਾਂਚ: ${crews.map((r, i) => eq(r, rates[i]!, vals)).join(", ")}। ਇੱਕ ${catName(c, cs, t, null)} = ਪ੍ਰਤੀ ${c.u1} ${F(vals[t]!)}।`)] };
  }),
  findCompletionAfterCategoryReplacement: withCats((cs, p, c) => {
    const a = crewOf(p.crewA), b = crewOf(p.crewB), D = parse(p.daysA), ra = crewRate(cs, a), rb = crewRate(cs, b), W = mul(ra, D), T = div(W, rb);
    return { answer: c.dur(T), lines: [
      c.t(`Take one ${catName(c, cs, cs.length - 1, null)}'s work as the unit, so efficiencies are ${cs.map((x) => F(x.efficiency)).join(" : ")}.`,
        `दक्षताएँ ${cs.map((x) => F(x.efficiency)).join(" : ")} लें (सबसे कम वाले का काम = 1 इकाई)।`,
        `ਕੁਸ਼ਲਤਾਵਾਂ ${cs.map((x) => F(x.efficiency)).join(" : ")} ਲਓ (ਸਭ ਤੋਂ ਘੱਟ ਵਾਲੇ ਦਾ ਕੰਮ = 1 ਇਕਾਈ)।`),
      rateLine(c, cs, a, ["Original group", "मूल समूह", "ਮੂਲ ਸਮੂਹ"]),
      c.t(`Total work = ${F(ra)} × ${F(D)} = ${F(W)} units.`, `कुल काम = ${F(ra)} × ${F(D)} = ${F(W)} इकाई।`, `ਕੁੱਲ ਕੰਮ = ${F(ra)} × ${F(D)} = ${F(W)} ਇਕਾਈਆਂ।`),
      rateLine(c, cs, b, ["New group", "नया समूह", "ਨਵਾਂ ਸਮੂਹ"]),
      c.t(`Time = ${F(W)} ÷ ${F(rb)} = ${c.dur(T)}.`, `समय = ${F(W)} ÷ ${F(rb)} = ${c.dur(T)}।`, `ਸਮਾਂ = ${F(W)} ÷ ${F(rb)} = ${c.dur(T)}।`)] };
  }),
  findEquivalentStandardResourceTime: withCats((cs, p, c) => {
    const t = tIdx(p), crew = crewOf(p.crewA), D = parse(p.daysA), r = crewRate(cs, crew), eq = div(r, cs[t]!.efficiency), tot = mul(eq, D);
    return { answer: F(tot), lines: [rateLine(c, cs, crew),
      c.t(`One ${catName(c, cs, t, null)} does ${F(cs[t]!.efficiency)}, so the group equals ${F(r)} ÷ ${F(cs[t]!.efficiency)} = ${F(eq)} ${catName(c, cs, t, null)}s.`,
        `एक ${catName(c, cs, t, null)} ${F(cs[t]!.efficiency)} करता है, इसलिए समूह = ${F(r)} ÷ ${F(cs[t]!.efficiency)} = ${F(eq)} ${catName(c, cs, t, null)} के बराबर।`,
        `ਇੱਕ ${catName(c, cs, t, null)} ${F(cs[t]!.efficiency)} ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਸਮੂਹ = ${F(r)} ÷ ${F(cs[t]!.efficiency)} = ${F(eq)} ${catName(c, cs, t, null)} ਦੇ ਬਰਾਬਰ।`),
      c.t(`Over ${c.dur(D)}: ${F(eq)} × ${F(D)} = ${F(tot)}.`, `${c.durO(D)} में: ${F(eq)} × ${F(D)} = ${F(tot)}।`, `${c.durO(D)} ਵਿੱਚ: ${F(eq)} × ${F(D)} = ${F(tot)}।`)] };
  }),
  findMinimumIntegerCrewComposition: withCats((cs, p, c) => {
    const i = tIdx(p), j = Number(p.replacementCategoryIndex ?? 1), R = parse(p.targetCrewRate), ei = cs[i]!.efficiency, ej = cs[j]!.efficiency;
    if (i === j || R.d !== 1 || ei.d !== 1 || ej.d !== 1) return null;
    const opts: [number, number][] = [];
    for (let a = 1; a * ei.n < R.n; a++) { const rem = R.n - a * ei.n; if (rem % ej.n === 0 && rem / ej.n >= 1) opts.push([a, rem / ej.n]); }
    if (!opts.length) return null;
    const best = opts.reduce((m, o) => (o[0] + o[1] < m[0] + m[1] ? o : m));
    const list2 = opts.map(([a, b]) => `(${a}, ${b}) → ${a + b}`).join(", ");
    return { answer: `${best[0]} ${best[1]}`, lines: [
      c.t(`Need ${F(ei)} × (${catName(c, cs, i, null)}s) + ${F(ej)} × (${catName(c, cs, j, null)}s) = ${F(R)}, with at least one of each.`,
        `चाहिए: ${F(ei)} × (${catName(c, cs, i, null)}) + ${F(ej)} × (${catName(c, cs, j, null)}) = ${F(R)}, हर प्रकार कम से कम एक।`,
        `ਚਾਹੀਦਾ: ${F(ei)} × (${catName(c, cs, i, null)}) + ${F(ej)} × (${catName(c, cs, j, null)}) = ${F(R)}, ਹਰ ਕਿਸਮ ਘੱਟੋ-ਘੱਟ ਇੱਕ।`),
      c.t(`Whole-number options (first, second) → total: ${list2}.`, `पूर्ण संख्या वाले विकल्प (पहला, दूसरा) → कुल: ${list2}।`, `ਪੂਰਨ ਸੰਖਿਆ ਵਾਲੇ ਵਿਕਲਪ (ਪਹਿਲਾ, ਦੂਜਾ) → ਕੁੱਲ: ${list2}।`),
      c.t(`Smallest total: ${best[0]} × ${F(ei)} + ${best[1]} × ${F(ej)} = ${F(R)}.`, `सबसे छोटा कुल: ${best[0]} × ${F(ei)} + ${best[1]} × ${F(ej)} = ${F(R)}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਕੁੱਲ: ${best[0]} × ${F(ei)} + ${best[1]} × ${F(ej)} = ${F(R)}।`)] };
  }),
  findUnknownCategorySoloTime: withCats((cs, p, c) => {
    const t = tIdx(p), crew = crewOf(p.crewA), D = parse(p.daysA);
    const known = crew.map((n, i) => ({ n, i })).filter((x) => x.i !== t && x.n.n !== 0);
    const knownTimes = known.map((x) => div(ONE, cs[x.i]!.efficiency));
    const L = lcmFr([D, ...knownTimes]), all = div(L, D);
    const kPer = known.map((x, k) => mul(x.n, div(L, knownTimes[k]!))), rest = sub(all, sum(kPer)), one = div(rest, crew[t]!), T = div(L, one);
    if (rest.n <= 0) return null;
    return { answer: c.dur(T), lines: [
      totalLine(c.t, [D, ...knownTimes], L),
      c.t(`Whole group per ${c.u1}: ${F(L)} ÷ ${F(D)} = ${F(all)} units. ${known.map((x, k) => `${catName(c, cs, x.i, x.n)}: ${F(x.n)} × (${F(L)} ÷ ${F(knownTimes[k]!)}) = ${F(kPer[k]!)}`).join("; ")}.`,
        `पूरा समूह प्रति ${c.u1}: ${F(L)} ÷ ${F(D)} = ${F(all)} इकाई। ${known.map((x, k) => `${catName(c, cs, x.i, x.n)}: ${F(x.n)} × (${F(L)} ÷ ${F(knownTimes[k]!)}) = ${F(kPer[k]!)}`).join("; ")}।`,
        `ਪੂਰਾ ਸਮੂਹ ਪ੍ਰਤੀ ${c.u1}: ${F(L)} ÷ ${F(D)} = ${F(all)} ਇਕਾਈਆਂ। ${known.map((x, k) => `${catName(c, cs, x.i, x.n)}: ${F(x.n)} × (${F(L)} ÷ ${F(knownTimes[k]!)}) = ${F(kPer[k]!)}`).join("; ")}।`),
      c.t(`${catName(c, cs, t, crew[t]!)} do ${F(all)} − ${F(sum(kPer))} = ${F(rest)}, so one does ${F(rest)} ÷ ${F(crew[t]!)} = ${F(one)} units per ${c.u1}.`,
        `${catName(c, cs, t, crew[t]!)} ${F(all)} − ${F(sum(kPer))} = ${F(rest)} करते हैं, इसलिए एक = ${F(rest)} ÷ ${F(crew[t]!)} = ${F(one)} इकाई प्रति ${c.u1}।`,
        `${catName(c, cs, t, crew[t]!)} ${F(all)} − ${F(sum(kPer))} = ${F(rest)} ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਇੱਕ = ${F(rest)} ÷ ${F(crew[t]!)} = ${F(one)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`),
      c.t(`Alone: ${F(L)} ÷ ${F(one)} = ${c.dur(T)}.`, `अकेले: ${F(L)} ÷ ${F(one)} = ${c.dur(T)}।`, `ਇਕੱਲੇ: ${F(L)} ÷ ${F(one)} = ${c.dur(T)}।`)] };
  }),
  findCategoryContributionFraction: withCats((cs, p, c) => {
    const t = tIdx(p), crew = crewOf(p.crewA), r = crewRate(cs, crew), part = mul(crew[t]!, cs[t]!.efficiency), f = div(part, r);
    return { answer: F(f), lines: [rateLine(c, cs, crew),
      c.t(`${catName(c, cs, t, crew[t]!)} give ${F(crew[t]!)} × ${F(cs[t]!.efficiency)} = ${F(part)} of it, so their share = ${F(part)}/${F(r)} = ${F(f)}.`,
        `${catName(c, cs, t, crew[t]!)} का हिस्सा ${F(crew[t]!)} × ${F(cs[t]!.efficiency)} = ${F(part)}, इसलिए भाग = ${F(part)}/${F(r)} = ${F(f)}।`,
        `${catName(c, cs, t, crew[t]!)} ਦਾ ਹਿੱਸਾ ${F(crew[t]!)} × ${F(cs[t]!.efficiency)} = ${F(part)}, ਇਸ ਲਈ ਭਾਗ = ${F(part)}/${F(r)} = ${F(f)}।`)] };
  }),
  compareTwoHeterogeneousCrews: withCats((cs, p, c) => {
    const a = crewOf(p.crewA), b = crewOf(p.crewB), ra = crewRate(cs, a), rb = crewRate(cs, b), ratio = ratioOf([ra, rb]);
    return { answer: ratio, lines: [rateLine(c, cs, a, ["Group A", "समूह A", "ਸਮੂਹ A"]), rateLine(c, cs, b, ["Group B", "समूह B", "ਸਮੂਹ B"]),
      c.t(`A : B = ${F(ra)} : ${F(rb)} = ${ratio}.`, `A : B = ${F(ra)} : ${F(rb)} = ${ratio}।`, `A : B = ${F(ra)} : ${F(rb)} = ${ratio}।`)] };
  }),
  findIntegerCrewCompositionUnderConstraints: withCats((cs, p, c) => {
    const N = parse(p.totalCrewCount), R = parse(p.targetCrewRate), e0 = cs[0]!.efficiency, e1 = cs[1]!.efficiency;
    const base = mul(N, e1), gap = sub(R, base), step = sub(e0, e1), m = div(gap, step), w = sub(N, m);
    if (step.n <= 0 || m.n < 0 || m.d !== 1 || w.n < 0) return null;
    const n0 = catName(c, cs, 0, null), n1 = catName(c, cs, 1, null);
    return { answer: `${F(m)} ${F(w)}`, lines: [
      c.t(`If all ${F(N)} were ${n1}s: ${F(N)} × ${F(e1)} = ${F(base)}, short by ${F(R)} − ${F(base)} = ${F(gap)}.`,
        `यदि सभी ${F(N)} ${n1} होते: ${F(N)} × ${F(e1)} = ${F(base)}, कमी ${F(R)} − ${F(base)} = ${F(gap)}।`,
        `ਜੇ ਸਾਰੇ ${F(N)} ${n1} ਹੁੰਦੇ: ${F(N)} × ${F(e1)} = ${F(base)}, ਘਾਟ ${F(R)} − ${F(base)} = ${F(gap)}।`),
      c.t(`Each ${n1} swapped for a ${n0} adds ${F(e0)} − ${F(e1)} = ${F(step)}, so ${n0}s = ${F(gap)} ÷ ${F(step)} = ${F(m)}.`,
        `हर ${n1} की जगह एक ${n0} रखने से ${F(e0)} − ${F(e1)} = ${F(step)} बढ़ता है, इसलिए ${n0} = ${F(gap)} ÷ ${F(step)} = ${F(m)}।`,
        `ਹਰ ${n1} ਦੀ ਥਾਂ ਇੱਕ ${n0} ਰੱਖਣ ਨਾਲ ${F(e0)} − ${F(e1)} = ${F(step)} ਵਧਦਾ ਹੈ, ਇਸ ਲਈ ${n0} = ${F(gap)} ÷ ${F(step)} = ${F(m)}।`),
      c.t(`${n1.charAt(0).toUpperCase()}${n1.slice(1)}s = ${F(N)} − ${F(m)} = ${F(w)}.`, `${n1} = ${F(N)} − ${F(m)} = ${F(w)}।`, `${n1} = ${F(N)} − ${F(m)} = ${F(w)}।`)] };
  }),
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-009: pipes and cisterns (inlets fill, outlets/leaks empty)        */

interface Pipe { who: string; sign: 1 | -1; time: Fr; kind: string }
function pipesOf(v: unknown): Pipe[] {
  if (!Array.isArray(v)) return [];
  return v.map((x: any) => ({ who: whoOf(x?.label), sign: String(x?.kind) === "INLET" ? 1 : -1, time: parse(x?.soloTime), kind: String(x?.kind) }));
}
const grp = (a: Fr) => (a.d === 1 && Math.abs(a.n) >= 1000 ? a.n.toLocaleString("en-IN") : F(a));
/** per-hour units for each pipe, with fill/empty words */
function pipeRateLine(c: Ctx, pipes: Pipe[], L: Fr): string {
  const part = (p: Pipe, w: [string, string, string]) => `${p.who} ${w[0]} ${F(L)} ÷ ${F(p.time)} = ${F(div(L, p.time))}`;
  const en = pipes.map((p) => `${p.who} ${p.sign > 0 ? "fills" : "empties"} ${F(L)} ÷ ${F(p.time)} = ${F(div(L, p.time))}`).join(", ");
  const hi = pipes.map((p) => `${p.who} ${p.sign > 0 ? "भरता" : "खाली करता"} ${F(L)} ÷ ${F(p.time)} = ${F(div(L, p.time))}`).join(", ");
  const pa = pipes.map((p) => `${p.who} ${p.sign > 0 ? "ਭਰਦਾ" : "ਖ਼ਾਲੀ ਕਰਦਾ"} ${F(L)} ÷ ${F(p.time)} = ${F(div(L, p.time))}`).join(", ");
  void part;
  return c.t(`In 1 ${c.u1}: ${en} units.`, `1 ${c.durO(ONE).replace(/^1 /u, "")} में: ${hi} इकाई।`, `1 ${c.durO(ONE).replace(/^1 /u, "")} ਵਿੱਚ: ${pa} ਇਕਾਈਆਂ।`);
}
const netOf = (pipes: Pipe[], L: Fr) => sum(pipes.map((p) => mul(fr(p.sign), div(L, p.time))));
function netLine(c: Ctx, pipes: Pipe[], L: Fr): string {
  const net = netOf(pipes, L);
  const expr = pipes.map((p, i) => `${p.sign < 0 ? (i ? "− " : "−") : i ? "+ " : ""}${F(div(L, p.time))}`).join(" ");
  const abs = fr(Math.abs(net.n), net.d);
  return net.n === 0
    ? c.t(`Net change = ${expr} = 0 units per ${c.u1}.`, `कुल बदलाव = ${expr} = 0 इकाई प्रति ${c.u1}।`, `ਕੁੱਲ ਬਦਲਾਅ = ${expr} = 0 ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`)
    : c.t(`Net = ${expr} = ${net.n < 0 ? "−" : "+"}${F(abs)} units per ${c.u1} (the tank ${net.n > 0 ? "fills" : "empties"}).`,
      `कुल = ${expr} = ${net.n < 0 ? "−" : "+"}${F(abs)} इकाई प्रति ${c.u1} (टंकी ${net.n > 0 ? "भरती" : "खाली होती"} है)।`,
      `ਕੁੱਲ = ${expr} = ${net.n < 0 ? "−" : "+"}${F(abs)} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1} (ਟੈਂਕੀ ${net.n > 0 ? "ਭਰਦੀ" : "ਖ਼ਾਲੀ ਹੁੰਦੀ"} ਹੈ)।`);
}
function tankSetup(c: Ctx, pipes: Pipe[], extra: Fr[] = []) {
  const ts = uniqFr([...pipes.map((p) => p.time), ...extra]), L = lcmFr(ts), tl = list(ts.map(F));
  const lines = [ts.length > 1
    ? c.t(`Let the tank = LCM of ${tl} = ${F(L)} units.`, `टंकी = ${tl} का ल.स.प. = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${tl} ਦਾ ਲ.ਸ.ਵ. = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`)
    : c.t(`Let the tank = ${F(L)} units.`, `टंकी = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`)];
  if (pipes.length) lines.push(pipeRateLine(c, pipes, L), netLine(c, pipes, L));
  return { L, net: netOf(pipes, L), lines };
}
const absFr = (a: Fr) => fr(Math.abs(a.n), a.d);
const Fs = (a: Fr) => (a.n < 0 ? `−${F(absFr(a))}` : F(a));
const uniqFr = (xs: Fr[]) => xs.filter((x, i) => xs.findIndex((y) => y.n === x.n && y.d === x.d) === i);
const FLOW = {
  LITRES_PER_HOUR: ["litres per hour", "लीटर प्रति घंटा", "ਲੀਟਰ ਪ੍ਰਤੀ ਘੰਟਾ"],
  LITRES_PER_MINUTE: ["litres per minute", "लीटर प्रति मिनट", "ਲੀਟਰ ਪ੍ਰਤੀ ਮਿੰਟ"],
} as const;
const flowWord = (c: Ctx, u: unknown) => { const w = FLOW[String(u) as keyof typeof FLOW] ?? FLOW.LITRES_PER_HOUR; return c.t(w[0], w[1], w[2]); };
const perHour = (flow: Fr, u: unknown) => (String(u) === "LITRES_PER_MINUTE" ? mul(flow, fr(60)) : flow);
const LITRES = (c: Ctx) => c.t("litres", "लीटर", "ਲੀਟਰ");

function fillOrEmpty(p: Record<string, unknown>, c: Ctx, want: 1 | -1): TmwStepResult | null {
  const pipes = pipesOf(p.pipes), s = tankSetup(c, pipes);
  if (Math.sign(s.net.n) !== want) return null;
  const T = div(s.L, absFr(s.net));
  return { answer: c.dur(T), lines: [...s.lines,
    c.t(`Time to ${want > 0 ? "fill" : "empty"} = ${F(s.L)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}.`,
      `${want > 0 ? "भरने" : "खाली होने"} का समय = ${F(s.L)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}।`,
      `${want > 0 ? "ਭਰਨ" : "ਖ਼ਾਲੀ ਹੋਣ"} ਦਾ ਸਮਾਂ = ${F(s.L)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}।`)] };
}
function missingPipe(p: Record<string, unknown>, c: Ctx): TmwStepResult | null {
  const all = pipesOf(p.pipes), k = Number(p.unknownPipeIndex), T = parse(p.targetCompletionTime), dir = String(p.targetBoundary) === "EMPTY" ? -1 : 1;
  const un = all[k];
  if (!un) return null;
  const known = all.filter((_, i) => i !== k);
  const ts = uniqFr([...known.map((x) => x.time), T]), L = lcmFr(ts), tl = list(ts.map(F));
  const net = mul(fr(dir), div(L, T)), kn = netOf(known, L), rate = sub(net, kn);
  if (Math.sign(rate.n) !== un.sign) return null;
  const solo = div(L, absFr(rate));
  return { answer: c.dur(solo), lines: [
    ts.length > 1 ? c.t(`Let the tank = LCM of ${tl} = ${F(L)} units.`, `टंकी = ${tl} का ल.स.प. = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${tl} ਦਾ ਲ.ਸ.ਵ. = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`)
      : c.t(`Let the tank = ${F(L)} units.`, `टंकी = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`),
    c.t(`All pipes together ${dir > 0 ? "fill" : "empty"} it in ${c.dur(T)}: net = ${dir > 0 ? "+" : "−"}${F(L)} ÷ ${F(T)} = ${dir > 0 ? "+" : "−"}${F(div(L, T))} per ${c.u1}.`,
      `सभी पाइप मिलकर इसे ${c.durO(T)} में ${dir > 0 ? "भरते" : "खाली करते"} हैं: कुल = ${dir > 0 ? "+" : "−"}${F(L)} ÷ ${F(T)} = ${dir > 0 ? "+" : "−"}${F(div(L, T))} प्रति ${c.u1}।`,
      `ਸਾਰੇ ਪਾਈਪ ਮਿਲ ਕੇ ਇਸਨੂੰ ${c.durO(T)} ਵਿੱਚ ${dir > 0 ? "ਭਰਦੇ" : "ਖ਼ਾਲੀ ਕਰਦੇ"} ਹਨ: ਕੁੱਲ = ${dir > 0 ? "+" : "−"}${F(L)} ÷ ${F(T)} = ${dir > 0 ? "+" : "−"}${F(div(L, T))} ਪ੍ਰਤੀ ${c.u1}।`),
    pipeRateLine(c, known, L),
    c.t(`${un.who} = ${Fs(net)} − (${Fs(kn)}) = ${Fs(rate)} per ${c.u1}, so alone it takes ${F(L)} ÷ ${F(absFr(rate))} = ${c.dur(solo)}.`,
      `${un.who} = ${Fs(net)} − (${Fs(kn)}) = ${Fs(rate)} प्रति ${c.u1}, इसलिए अकेले ${F(L)} ÷ ${F(absFr(rate))} = ${c.dur(solo)}।`,
      `${un.who} = ${Fs(net)} − (${Fs(kn)}) = ${Fs(rate)} ਪ੍ਰਤੀ ${c.u1}, ਇਸ ਲਈ ਇਕੱਲਾ ${F(L)} ÷ ${F(absFr(rate))} = ${c.dur(solo)}।`)] };
}
const lvl = (v: unknown) => (v === undefined || v === null ? fr(0) : typeof v === "string" ? (() => { const [a, b] = v.split("/").map(Number); return fr(a!, b ?? 1); })() : parse(v));

const CP009_BUILDERS: Record<string, Builder> = {
  findFillTimeFromPositiveInlets: (p, c) => fillOrEmpty(p, c, 1),
  findFillTimeFromMixedPipes: (p, c) => fillOrEmpty(p, c, 1),
  findEmptyTimeFromMixedPipes: (p, c) => fillOrEmpty(p, c, -1),
  findNetFractionChangedInGivenTime: (p, c) => {
    const s = tankSetup(c, pipesOf(p.pipes)), d = parse(p.duration), ch = mul(s.net, d), f = div(absFr(ch), s.L);
    return { answer: F(f), lines: [...s.lines,
      c.t(`In ${c.dur(d)}: ${F(absFr(s.net))} × ${F(d)} = ${F(absFr(ch))} units = ${F(absFr(ch))}/${F(s.L)} = ${F(f)} of the tank ${s.net.n > 0 ? "filled" : "emptied"}.`,
        `${c.durO(d)} में: ${F(absFr(s.net))} × ${F(d)} = ${F(absFr(ch))} इकाई = ${F(absFr(ch))}/${F(s.L)} = टंकी का ${F(f)} भाग ${s.net.n > 0 ? "भरा" : "खाली हुआ"}।`,
        `${c.durO(d)} ਵਿੱਚ: ${F(absFr(s.net))} × ${F(d)} = ${F(absFr(ch))} ਇਕਾਈਆਂ = ${F(absFr(ch))}/${F(s.L)} = ਟੈਂਕੀ ਦਾ ${F(f)} ਹਿੱਸਾ ${s.net.n > 0 ? "ਭਰਿਆ" : "ਖ਼ਾਲੀ ਹੋਇਆ"}।`)] };
  },
  findMissingInletTime: missingPipe,
  findMissingOutletOrLeakTime: missingPipe,
  findIdenticalPipeCountForTargetTime: (p, c) => {
    const t = parse(p.identicalPipeSoloTime), T = parse(p.targetCompletionTime), n = div(t, T);
    return { answer: F(n), lines: [
      c.t(`One pipe fills \\(\\frac{1}{${F(t)}}\\) of the tank per ${c.u1}; the target needs \\(\\frac{1}{${F(T)}}\\) per ${c.u1}.`,
        `एक पाइप प्रति ${c.u1} टंकी का \\(\\frac{1}{${F(t)}}\\) भरता है; लक्ष्य के लिए प्रति ${c.u1} \\(\\frac{1}{${F(T)}}\\) चाहिए।`,
        `ਇੱਕ ਪਾਈਪ ਪ੍ਰਤੀ ${c.u1} ਟੈਂਕੀ ਦਾ \\(\\frac{1}{${F(t)}}\\) ਭਰਦਾ ਹੈ; ਟੀਚੇ ਲਈ ਪ੍ਰਤੀ ${c.u1} \\(\\frac{1}{${F(T)}}\\) ਚਾਹੀਦਾ ਹੈ।`),
      c.t(`Pipes needed = ${F(t)} ÷ ${F(T)} = ${F(n)}.`, `आवश्यक पाइप = ${F(t)} ÷ ${F(T)} = ${F(n)}।`, `ਲੋੜੀਂਦੇ ਪਾਈਪ = ${F(t)} ÷ ${F(T)} = ${F(n)}।`)] };
  },
  findTankCapacityFromFlowAndTime: (p, c) => {
    const f = parse(p.physicalFlow), T = parse(p.physicalTime), cap = mul(perHour(f, p.sourceFlowUnit), T);
    return { answer: grp(cap), lines: [
      c.t(`Capacity = flow × time.`, `क्षमता = प्रवाह × समय।`, `ਸਮਰੱਥਾ = ਵਹਾਅ × ਸਮਾਂ।`),
      c.t(`= ${F(f)} ${flowWord(c, p.sourceFlowUnit)} × ${c.dur(T)} = ${grp(cap)} ${LITRES(c)}.`, `= ${F(f)} ${flowWord(c, p.sourceFlowUnit)} × ${c.dur(T)} = ${grp(cap)} ${LITRES(c)}।`, `= ${F(f)} ${flowWord(c, p.sourceFlowUnit)} × ${c.dur(T)} = ${grp(cap)} ${LITRES(c)}।`)] };
  },
  findFlowRateFromCapacityAndTime: (p, c) => {
    const cap = parse(p.capacity), T = parse(p.physicalTime), f = div(cap, T);
    const out = String(p.targetFlowUnit) === "LITRES_PER_MINUTE" ? div(f, fr(60)) : f;
    return { answer: grp(out), lines: [
      c.t(`Flow = capacity ÷ time.`, `प्रवाह = क्षमता ÷ समय।`, `ਵਹਾਅ = ਸਮਰੱਥਾ ÷ ਸਮਾਂ।`),
      c.t(`Flow = ${grp(cap)} ÷ ${F(T)} = ${grp(f)} ${flowWord(c, "LITRES_PER_HOUR")}.`, `प्रवाह = ${grp(cap)} ÷ ${F(T)} = ${grp(f)} ${flowWord(c, "LITRES_PER_HOUR")}।`, `ਵਹਾਅ = ${grp(cap)} ÷ ${F(T)} = ${grp(f)} ${flowWord(c, "LITRES_PER_HOUR")}।`),
      ...(out === f ? [] : [c.t(`Per minute: ${grp(f)} ÷ 60 = ${grp(out)}.`, `प्रति मिनट: ${grp(f)} ÷ 60 = ${grp(out)}।`, `ਪ੍ਰਤੀ ਮਿੰਟ: ${grp(f)} ÷ 60 = ${grp(out)}।`)])] };
  },
  findTimeFromCapacityAndNetFlow: (p, c) => {
    const cap = parse(p.capacity), f = perHour(parse(p.physicalFlow), p.sourceFlowUnit), T = div(cap, f);
    return { answer: c.dur(T), lines: [
      c.t(`Time = capacity ÷ flow.`, `समय = क्षमता ÷ प्रवाह।`, `ਸਮਾਂ = ਸਮਰੱਥਾ ÷ ਵਹਾਅ।`),
      c.t(`= ${grp(cap)} ÷ ${grp(f)} = ${c.dur(T)}.`, `= ${grp(cap)} ÷ ${grp(f)} = ${c.dur(T)}।`, `= ${grp(cap)} ÷ ${grp(f)} = ${c.dur(T)}।`)] };
  },
  convertFlowUnits: (p, c) => {
    const f = parse(p.physicalFlow), from = String(p.sourceFlowUnit), to = String(p.targetFlowUnit);
    const toHour = from === "LITRES_PER_MINUTE" && to === "LITRES_PER_HOUR";
    const out = toHour ? mul(f, fr(60)) : div(f, fr(60));
    return { answer: grp(out), lines: [
      c.t(`1 hour = 60 minutes, so ${toHour ? "multiply" : "divide"} by 60.`, `1 घंटा = 60 मिनट, इसलिए 60 से ${toHour ? "गुणा" : "भाग"} करें।`, `1 ਘੰਟਾ = 60 ਮਿੰਟ, ਇਸ ਲਈ 60 ਨਾਲ ${toHour ? "ਗੁਣਾ" : "ਭਾਗ"} ਕਰੋ।`),
      c.t(`${grp(f)} ${toHour ? "×" : "÷"} 60 = ${grp(out)} ${flowWord(c, to)}.`, `${grp(f)} ${toHour ? "×" : "÷"} 60 = ${grp(out)} ${flowWord(c, to)}।`, `${grp(f)} ${toHour ? "×" : "÷"} 60 = ${grp(out)} ${flowWord(c, to)}।`)] };
  },
  findTimeFromInitialLevelToBoundary: (p, c) => {
    const s = tankSetup(c, pipesOf(p.pipes)), l0 = lvl(p.initialLevel), full = String(p.targetBoundary) !== "EMPTY";
    const now = mul(l0, s.L), need = full ? sub(s.L, now) : now, T = div(need, absFr(s.net));
    if (Math.sign(s.net.n) !== (full ? 1 : -1)) return null;
    return { answer: c.dur(T), lines: [...s.lines,
      c.t(`It starts at ${F(l0)} × ${F(s.L)} = ${F(now)} units, so ${F(need)} units must ${full ? "come in" : "go out"}.`,
        `शुरुआत ${F(l0)} × ${F(s.L)} = ${F(now)} इकाई पर है, इसलिए ${F(need)} इकाई ${full ? "भरनी" : "निकलनी"} है।`,
        `ਸ਼ੁਰੂਆਤ ${F(l0)} × ${F(s.L)} = ${F(now)} ਇਕਾਈਆਂ ਤੇ ਹੈ, ਇਸ ਲਈ ${F(need)} ਇਕਾਈਆਂ ${full ? "ਭਰਨੀਆਂ" : "ਕੱਢਣੀਆਂ"} ਹਨ।`),
      c.t(`Time = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}.`, `समय = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}।`, `ਸਮਾਂ = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}।`)] };
  },
  findFinalLevelAfterGivenTime: (p, c) => {
    const s = tankSetup(c, pipesOf(p.pipes)), l0 = lvl(p.initialLevel), d = parse(p.duration);
    const now = mul(l0, s.L), end = add(now, mul(s.net, d)), f = div(end, s.L);
    if (end.n < 0 || sub(end, s.L).n > 0) return null;
    return { answer: F(f), lines: [...s.lines,
      c.t(`Start: ${F(l0)} × ${F(s.L)} = ${F(now)} units. After ${c.dur(d)}: ${F(now)} ${s.net.n < 0 ? "−" : "+"} ${F(absFr(s.net))} × ${F(d)} = ${F(end)} units.`,
        `शुरुआत: ${F(l0)} × ${F(s.L)} = ${F(now)} इकाई। ${c.dur(d)} बाद: ${F(now)} ${s.net.n < 0 ? "−" : "+"} ${F(absFr(s.net))} × ${F(d)} = ${F(end)} इकाई।`,
        `ਸ਼ੁਰੂਆਤ: ${F(l0)} × ${F(s.L)} = ${F(now)} ਇਕਾਈਆਂ। ${c.dur(d)} ਬਾਅਦ: ${F(now)} ${s.net.n < 0 ? "−" : "+"} ${F(absFr(s.net))} × ${F(d)} = ${F(end)} ਇਕਾਈਆਂ।`),
      c.t(`Level = ${F(end)}/${F(s.L)} = ${F(f)} of the tank.`, `स्तर = ${F(end)}/${F(s.L)} = टंकी का ${F(f)}।`, `ਪੱਧਰ = ${F(end)}/${F(s.L)} = ਟੈਂਕੀ ਦਾ ${F(f)}।`)] };
  },
  compareTankCapacities: (p, c) => {
    const k = (p.comparison ?? {}) as Record<string, unknown>;
    const a = mul(parse(k.flowA), parse(k.timeA)), b = mul(parse(k.flowB), parse(k.timeB)), r = ratioOf([a, b]);
    return { answer: r, lines: [
      c.t(`Tank 1 = ${F(parse(k.flowA))} × ${F(parse(k.timeA))} = ${grp(a)} ${LITRES(c)}; tank 2 = ${F(parse(k.flowB))} × ${F(parse(k.timeB))} = ${grp(b)} ${LITRES(c)}.`,
        `पहली टंकी = ${F(parse(k.flowA))} × ${F(parse(k.timeA))} = ${grp(a)} ${LITRES(c)}; दूसरी टंकी = ${F(parse(k.flowB))} × ${F(parse(k.timeB))} = ${grp(b)} ${LITRES(c)}।`,
        `ਪਹਿਲੀ ਟੈਂਕੀ = ${F(parse(k.flowA))} × ${F(parse(k.timeA))} = ${grp(a)} ${LITRES(c)}; ਦੂਜੀ ਟੈਂਕੀ = ${F(parse(k.flowB))} × ${F(parse(k.timeB))} = ${grp(b)} ${LITRES(c)}।`),
      c.t(`Ratio = ${grp(a)} : ${grp(b)} = ${r}.`, `अनुपात = ${grp(a)} : ${grp(b)} = ${r}।`, `ਅਨੁਪਾਤ = ${grp(a)} : ${grp(b)} = ${r}।`)] };
  },
  findReducedPipeEfficiencyFromChangedTime: (p, c) => {
    const t0 = parse(p.originalTime), t1 = parse(p.changedTime), r = ratioOf([t0, t1]);
    return { answer: r, lines: [
      c.t(`For the same tank, rate is inversely proportional to time.`, `एक ही टंकी के लिए दर समय के उल्टे अनुपात में होती है।`, `ਇੱਕੋ ਟੈਂਕੀ ਲਈ ਦਰ ਸਮੇਂ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੀ ਹੈ।`),
      c.t(`New rate : old rate = ${F(t0)} : ${F(t1)} = ${r}.`, `नई दर : पुरानी दर = ${F(t0)} : ${F(t1)} = ${r}।`, `ਨਵੀਂ ਦਰ : ਪੁਰਾਣੀ ਦਰ = ${F(t0)} : ${F(t1)} = ${r}।`)] };
  },
  findBlockagePercentFromChangedTime: (p, c) => {
    const t0 = parse(p.originalTime), t1 = parse(p.changedTime), left = div(t0, t1), lost = sub(ONE, left);
    return { answer: P(lost), lines: [
      c.t(`Rate now = ${F(t0)}/${F(t1)} = ${F(left)} of the old rate (time and rate are inverse).`, `अब दर = ${F(t0)}/${F(t1)} = पुरानी दर का ${F(left)} (समय और दर उल्टे अनुपात में)।`, `ਹੁਣ ਦਰ = ${F(t0)}/${F(t1)} = ਪੁਰਾਣੀ ਦਰ ਦਾ ${F(left)} (ਸਮਾਂ ਅਤੇ ਦਰ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ)।`),
      c.t(`Blocked = 1 − ${F(left)} = ${F(lost)} = ${P(lost)}.`, `रुकावट = 1 − ${F(left)} = ${F(lost)} = ${P(lost)}।`, `ਰੁਕਾਵਟ = 1 − ${F(left)} = ${F(lost)} = ${P(lost)}।`)] };
  },
  findNetRateDirection: (p, c) => {
    const s = tankSetup(c, pipesOf(p.pipes));
    return { answer: "", lines: [...s.lines,
      s.net.n === 0
        ? c.t(`Inflow equals outflow, so the level does not change.`, `भरना और खाली होना बराबर है, इसलिए स्तर नहीं बदलता।`, `ਭਰਨਾ ਅਤੇ ਖ਼ਾਲੀ ਹੋਣਾ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਪੱਧਰ ਨਹੀਂ ਬਦਲਦਾ।`)
        : c.t(`The net is ${s.net.n > 0 ? "positive, so the tank fills" : "negative, so the tank empties"}.`, `कुल ${s.net.n > 0 ? "धनात्मक है, इसलिए टंकी भरती है" : "ऋणात्मक है, इसलिए टंकी खाली होती है"}।`, `ਕੁੱਲ ${s.net.n > 0 ? "ਧਨਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਟੈਂਕੀ ਭਰਦੀ ਹੈ" : "ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਟੈਂਕੀ ਖ਼ਾਲੀ ਹੁੰਦੀ ਹੈ"}।`)] };
  },
  findBoundaryEventFeasibility: (p, c) => {
    const s = tankSetup(c, pipesOf(p.pipes)), l0 = lvl(p.initialLevel), full = String(p.targetBoundary) !== "EMPTY", W = parse(p.decisionWindow);
    const now = mul(l0, s.L), need = full ? sub(s.L, now) : now;
    const right = Math.sign(s.net.n) === (full ? 1 : -1);
    const T = right ? div(need, absFr(s.net)) : null;
    const ok = !!T && sub(W, T).n >= 0;
    return { answer: ok ? F(T!) : F(W), lines: [...s.lines,
      c.t(`It starts at ${F(l0)} × ${F(s.L)} = ${F(now)} units; ${F(need)} units must ${full ? "come in" : "go out"}.`, `शुरुआत ${F(l0)} × ${F(s.L)} = ${F(now)} इकाई; ${F(need)} इकाई ${full ? "भरनी" : "निकलनी"} है।`, `ਸ਼ੁਰੂਆਤ ${F(l0)} × ${F(s.L)} = ${F(now)} ਇਕਾਈਆਂ; ${F(need)} ਇਕਾਈਆਂ ${full ? "ਭਰਨੀਆਂ" : "ਕੱਢਣੀਆਂ"} ਹਨ।`),
      T ? c.t(`Time needed = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}, which is ${ok ? "within" : "more than"} ${c.dur(W)}.`, `आवश्यक समय = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}, जो ${c.dur(W)} ${ok ? "के भीतर है" : "से अधिक है"}।`, `ਲੋੜੀਂਦਾ ਸਮਾਂ = ${F(need)} ÷ ${F(absFr(s.net))} = ${c.dur(T)}, ਜੋ ${c.dur(W)} ${ok ? "ਦੇ ਅੰਦਰ ਹੈ" : "ਤੋਂ ਵੱਧ ਹੈ"}।`)
        : c.t(`The net flow goes the other way, so it never ${full ? "fills" : "empties"} within ${c.dur(W)}.`, `कुल प्रवाह उल्टी दिशा में है, इसलिए ${c.durO(W)} में ऐसा नहीं होगा।`, `ਕੁੱਲ ਵਹਾਅ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ${c.durO(W)} ਵਿੱਚ ਅਜਿਹਾ ਨਹੀਂ ਹੋਵੇਗਾ।`)] };
  },
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-010: pipes switched on/off in stages, cycles and level control    */

interface PStage { pipes: Pipe[]; dur: Fr | null; idle: boolean }
const stagesOf = (v: unknown): PStage[] => (Array.isArray(v) ? v.map((s: any) => ({ pipes: pipesOf(s?.pipes), dur: s?.duration === undefined || s?.duration === null ? null : parse(s.duration), idle: !!s?.idle })) : []);
const allTimes = (st: PStage[]) => uniqFr(st.flatMap((s) => s.pipes.map((p) => p.time)));
/** "A + C − B: 3 + 2 − 1 = 4" (signed units per hour) */
function stageRate(st: PStage, L: Fr): { who: string; expr: string; net: Fr } {
  const net = netOf(st.pipes, L);
  const who = st.pipes.map((p, i) => `${i ? (p.sign < 0 ? " − " : " + ") : ""}${p.who}`).join("");
  const parts = st.pipes.map((p, i) => `${p.sign < 0 ? (i ? " − " : "−") : i ? " + " : ""}${F(div(L, p.time))}`).join("");
  return { who, expr: st.pipes.length > 1 ? `${parts} = ${Fs(net)}` : Fs(net), net };
}
function tankLine(c: Ctx, ts: Fr[], L: Fr): string {
  const tl = list(ts.map(F));
  return ts.length > 1
    ? c.t(`Let the tank = LCM of ${tl} = ${F(L)} units.`, `टंकी = ${tl} का ल.स.प. = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${tl} ਦਾ ਲ.ਸ.ਵ. = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`)
    : c.t(`Let the tank = ${F(L)} units.`, `टंकी = ${F(L)} इकाई मानें।`, `ਟੈਂਕੀ = ${F(L)} ਇਕਾਈਆਂ ਮੰਨੋ।`);
}
function startLine(c: Ctx, l0: Fr, L: Fr): string | null {
  if (l0.n === 0) return null;
  const u = mul(l0, L);
  return c.t(`It starts ${F(l0)} full: ${F(l0)} × ${F(L)} = ${F(u)} units.`, `शुरुआत में ${F(l0)} भरी: ${F(l0)} × ${F(L)} = ${F(u)} इकाई।`, `ਸ਼ੁਰੂ ਵਿੱਚ ${F(l0)} ਭਰੀ: ${F(l0)} × ${F(L)} = ${F(u)} ਇਕਾਈਆਂ।`);
}
/** one fixed-length stage; returns the new level */
function stageLine(c: Ctx, st: PStage, L: Fr, level: Fr, dur: Fr): { line: string; level: Fr } {
  if (st.idle || st.pipes.length === 0) {
    return { level, line: c.t(`Next ${c.dur(dur)}: no flow, level stays ${F(level)} units.`, `अगले ${c.dur(dur)}: कोई प्रवाह नहीं, स्तर ${F(level)} इकाई ही रहता है।`, `ਅਗਲੇ ${c.dur(dur)}: ਕੋਈ ਵਹਾਅ ਨਹੀਂ, ਪੱਧਰ ${F(level)} ਇਕਾਈਆਂ ਹੀ ਰਹਿੰਦਾ ਹੈ।`) };
  }
  const r = stageRate(st, L), ch = mul(r.net, dur), next = add(level, ch);
  return { level: next, line: c.t(`${c.dur(dur)} with ${r.who} (${r.expr} per ${c.u1}): ${F(level)} ${ch.n < 0 ? "−" : "+"} ${F(absFr(r.net))} × ${F(dur)} = ${F(next)} units.`,
    `${c.durO(dur)} तक ${r.who} (${r.expr} प्रति ${c.u1}): ${F(level)} ${ch.n < 0 ? "−" : "+"} ${F(absFr(r.net))} × ${F(dur)} = ${F(next)} इकाई।`,
    `${c.dur(dur)} ਤੱਕ ${r.who} (${r.expr} ਪ੍ਰਤੀ ${c.u1}): ${F(level)} ${ch.n < 0 ? "−" : "+"} ${F(absFr(r.net))} × ${F(dur)} = ${F(next)} ਇਕਾਈਆਂ।`) };
}
function finishStageLine(c: Ctx, st: PStage, L: Fr, left: Fr): { line: string; t: Fr } | null {
  const r = stageRate(st, L);
  if (r.net.n === 0) return null;
  const t = div(absFr(left), absFr(r.net));
  return { t, line: c.t(`Then with ${r.who} (${r.expr} per ${c.u1}), the last ${F(absFr(left))} units take ${F(absFr(left))} ÷ ${F(absFr(r.net))} = ${c.dur(t)}.`,
    `फिर ${r.who} (${r.expr} प्रति ${c.u1}) बाकी ${F(absFr(left))} इकाई: ${F(absFr(left))} ÷ ${F(absFr(r.net))} = ${c.dur(t)}।`,
    `ਫਿਰ ${r.who} (${r.expr} ਪ੍ਰਤੀ ${c.u1}) ਬਾਕੀ ${F(absFr(left))} ਇਕਾਈਆਂ: ${F(absFr(left))} ÷ ${F(absFr(r.net))} = ${c.dur(t)}।`) };
}
/** fixed stages, then the last stage runs until full/empty */
function stagedTank(p: Record<string, unknown>, c: Ctx): { lines: string[]; T: Fr; level: Fr; L: Fr } | null {
  const st = stagesOf(p.stages), ts = allTimes(st), L = lcmFr(ts), l0 = lvl(p.initialLevel);
  const target = String(p.targetBoundary) === "EMPTY" ? fr(0) : L;
  const lines = [tankLine(c, ts, L)];
  const sl = startLine(c, l0, L); if (sl) lines.push(sl);
  let level = mul(l0, L), T = fr(0);
  for (let i = 0; i < st.length; i++) {
    const s = st[i]!, last = i === st.length - 1;
    if (!last || (s.dur && p.targetBoundary === undefined)) {
      if (!s.dur) return null;
      const r = s.pipes.length ? netOf(s.pipes, L) : fr(0), end = add(level, mul(r, s.dur));
      const crosses = p.targetBoundary !== undefined && (target.n === 0 ? end.n <= 0 : sub(end, L).n >= 0);
      if (crosses && !last) return null;
      const o = stageLine(c, s, L, level, s.dur); lines.push(o.line); level = o.level; T = add(T, s.dur);
      continue;
    }
    const left = sub(target, level), f = finishStageLine(c, s, L, left);
    if (!f || Math.sign(left.n) !== Math.sign(netOf(s.pipes, L).n)) return null;
    lines.push(f.line); T = add(T, f.t); level = target;
  }
  return { lines, T, level, L };
}
function stagedTime(p: Record<string, unknown>, c: Ctx): TmwStepResult | null {
  const r = stagedTank(p, c);
  if (!r) return null;
  const st = stagesOf(p.stages);
  const parts = [...st.slice(0, -1).map((s) => s.dur!), sub(r.T, sum(st.slice(0, -1).map((s) => s.dur!)))];
  return { answer: c.dur(r.T), lines: [...r.lines, totalTimeLine(c.t, c, parts)] };
}

/** repeating pipe cycle until full/empty (like alternate-day work, but with a level) */
function tankCycle(p: Record<string, unknown>, c: Ctx) {
  const raw = stagesOf(p.cycle), k0 = Number(p.startingCycleIndex ?? 0);
  if (!raw.length) return null;
  const cyc = [...raw.slice(k0), ...raw.slice(0, k0)];
  const ts = allTimes(cyc), L = lcmFr(ts), l0 = lvl(p.initialLevel), empty = String(p.targetBoundary) === "EMPTY", target = empty ? fr(0) : L;
  const nets = cyc.map((s) => netOf(s.pipes, L)), Wc = sum(cyc.map((s, i) => mul(nets[i]!, s.dur!))), Tc = sum(cyc.map((s) => s.dur!));
  const start = mul(l0, L);
  for (let k = 0; k < 500; k++) {
    let level = add(start, mul(fr(k), Wc));
    for (let i = 0; i < cyc.length; i++) {
      const s = cyc[i]!, n = nets[i]!, end = add(level, mul(n, s.dur!));
      const hit = empty ? n.n < 0 && end.n <= 0 : n.n > 0 && sub(end, L).n >= 0;
      if (hit) {
        const t = div(absFr(sub(target, level)), absFr(n));
        const T = add(add(mul(fr(k), Tc), sum(cyc.slice(0, i).map((x) => x.dur!))), t);
        return { cyc, L, ts, l0, start, nets, Wc, Tc, n: k, i, t, T, empty, target };
      }
      level = end;
    }
  }
  return null;
}
function tankCycleLines(c: Ctx, r: NonNullable<ReturnType<typeof tankCycle>>): string[] {
  const lines = [tankLine(c, r.ts, r.L)];
  const sl = startLine(c, r.l0, r.L); if (sl) lines.push(sl);
  const desc = r.cyc.map((s, i) => `${stageRate(s, r.L).who} ${c.dur(s.dur!)}: ${Fs(r.nets[i]!)} × ${F(s.dur!)}`).join(", ");
  lines.push(c.t(`One cycle (${desc}) = ${Fs(r.Wc)} units in ${c.dur(r.Tc)}.`, `एक चक्र (${desc}) = ${Fs(r.Wc)} इकाई, ${c.durO(r.Tc)} में।`, `ਇੱਕ ਚੱਕਰ (${desc}) = ${Fs(r.Wc)} ਇਕਾਈਆਂ, ${c.durO(r.Tc)} ਵਿੱਚ।`));
  lines.push(c.t(`Careful: the tank can ${r.empty ? "empty" : "fill"} in the middle of a cycle, so check after each ${r.empty ? "draining" : "filling"} turn, not only at cycle ends.`,
    `ध्यान दें: टंकी चक्र के बीच में ही ${r.empty ? "खाली" : "भर"} सकती है, इसलिए केवल चक्र के अंत में नहीं, हर ${r.empty ? "खाली करने" : "भरने"} वाली बारी के बाद जाँचें।`,
    `ਧਿਆਨ ਦਿਓ: ਟੈਂਕੀ ਚੱਕਰ ਦੇ ਵਿਚਕਾਰ ਹੀ ${r.empty ? "ਖ਼ਾਲੀ" : "ਭਰ"} ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਚੱਕਰ ਦੇ ਅੰਤ ਤੇ ਨਹੀਂ, ਹਰ ${r.empty ? "ਖ਼ਾਲੀ ਕਰਨ" : "ਭਰਨ"} ਵਾਲੀ ਵਾਰੀ ਤੋਂ ਬਾਅਦ ਜਾਂਚੋ।`));
  let level = add(r.start, mul(fr(r.n), r.Wc));
  if (r.n > 0) lines.push(c.t(`${r.n} full ${r.n === 1 ? "cycle" : "cycles"} (${c.dur(mul(fr(r.n), r.Tc))}): ${F(r.start)} ${r.Wc.n < 0 ? "−" : "+"} ${r.n} × ${F(absFr(r.Wc))} = ${F(level)} units.`,
    `${r.n} पूरे चक्र (${c.dur(mul(fr(r.n), r.Tc))}): ${F(r.start)} ${r.Wc.n < 0 ? "−" : "+"} ${r.n} × ${F(absFr(r.Wc))} = ${F(level)} इकाई।`,
    `${r.n} ਪੂਰੇ ਚੱਕਰ (${c.dur(mul(fr(r.n), r.Tc))}): ${F(r.start)} ${r.Wc.n < 0 ? "−" : "+"} ${r.n} × ${F(absFr(r.Wc))} = ${F(level)} ਇਕਾਈਆਂ।`));
  for (let i = 0; i < r.i; i++) { const o = stageLine(c, r.cyc[i]!, r.L, level, r.cyc[i]!.dur!); lines.push(o.line); level = o.level; }
  const f = finishStageLine(c, r.cyc[r.i]!, r.L, sub(r.target, level));
  if (f) lines.push(f.line);
  return lines;
}
function cycleTotal(c: Ctx, r: NonNullable<ReturnType<typeof tankCycle>>): string {
  const parts = [...(r.n ? [mul(fr(r.n), r.Tc)] : []), ...r.cyc.slice(0, r.i).map((s) => s.dur!), r.t];
  return parts.length > 1 ? totalTimeLine(c.t, c, parts) : c.t(`Total time = ${c.dur(r.T)}.`, `कुल समय = ${c.dur(r.T)}।`, `ਕੁੱਲ ਸਮਾਂ = ${c.dur(r.T)}।`);
}
const cycleTank: Builder = (p, c) => { const r = tankCycle(p, c); return r && { answer: c.dur(r.T), lines: [...tankCycleLines(c, r), cycleTotal(c, r)] }; };

/** solve the length s of stage 0 so that stage0·s + stage1·(T − s) = boundary */
function splitTime(p: Record<string, unknown>, c: Ctx, T: Fr) {
  const st = stagesOf(p.stages);
  if (st.length !== 2) return null;
  const ts = allTimes(st), L = lcmFr(ts), l0 = mul(lvl(p.initialLevel), L), r0 = netOf(st[0]!.pipes, L), r1 = netOf(st[1]!.pipes, L);
  const need = sub(L, l0), dr = sub(r0, r1);
  if (dr.n === 0) return null;
  const s = div(sub(need, mul(r1, T)), dr);
  const lines = [tankLine(c, ts, L),
    c.t(`Rates: before the change ${stageRate(st[0]!, L).expr}, after it ${stageRate(st[1]!, L).expr} units per ${c.u1}.`, `दरें: बदलाव से पहले ${stageRate(st[0]!, L).expr}, बाद में ${stageRate(st[1]!, L).expr} इकाई प्रति ${c.u1}।`, `ਦਰਾਂ: ਬਦਲਾਅ ਤੋਂ ਪਹਿਲਾਂ ${stageRate(st[0]!, L).expr}, ਬਾਅਦ ਵਿੱਚ ${stageRate(st[1]!, L).expr} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ${c.u1}।`),
    c.t(`If the change comes after \\(s\\) ${c.u1}s: \\(${isOne(r0) ? "" : Fs(r0)}s + ${isOne(r1) ? "" : Fs(r1)}(${F(T)} - s) = ${F(need)}\\), so \\(s = ${F(s)}\\).`.replace(/\+ −/gu, "− "),
      `यदि बदलाव \\(s\\) बाद हो: \\(${isOne(r0) ? "" : Fs(r0)}s + ${isOne(r1) ? "" : Fs(r1)}(${F(T)} - s) = ${F(need)}\\), इसलिए \\(s = ${F(s)}\\)।`.replace(/\+ −/gu, "− "),
      `ਜੇ ਬਦਲਾਅ \\(s\\) ਬਾਅਦ ਹੋਵੇ: \\(${isOne(r0) ? "" : Fs(r0)}s + ${isOne(r1) ? "" : Fs(r1)}(${F(T)} - s) = ${F(need)}\\), ਇਸ ਲਈ \\(s = ${F(s)}\\)।`.replace(/\+ −/gu, "− "))];
  return { s, lines };
}

const CP010_BUILDERS: Record<string, Builder> = {
  findCompletionAfterDelayedActivation: stagedTime,
  findCompletionAfterDelayedDeactivation: stagedTime,
  findCompletionWithMultipleStaggeredEvents: stagedTime,
  findCompletionWithInterruptedFlow: stagedTime,
  findCompletionFromPartialLevelAndStages: stagedTime,
  findCompletionAfterThresholdSwitch: stagedTime,
  findFinalLevelAfterStagedSchedule: (p, c) => {
    const r = stagedTank({ ...p, targetBoundary: undefined }, c);
    if (!r) return null;
    const f = div(r.level, r.L);
    if (f.n < 0 || f.n > f.d) return null;
    return { answer: F(f), lines: [...r.lines, c.t(`Level = ${F(r.level)}/${F(r.L)} = ${F(f)} of the tank.`, `स्तर = ${F(r.level)}/${F(r.L)} = टंकी का ${F(f)}।`, `ਪੱਧਰ = ${F(r.level)}/${F(r.L)} = ਟੈਂਕੀ ਦਾ ${F(f)}।`)] };
  },
  findEventTimeFromKnownCompletion: (p, c) => {
    const r = splitTime(p, c, parse(p.knownCompletionTime));
    return r && r.s.n > 0 ? { answer: F(r.s), lines: r.lines } : null;
  },
  findScheduleAdjustmentForDeadline: (p, c) => {
    const r = splitTime(p, c, parse(p.requiredDeadline ?? p.knownCompletionTime)), base = parse(p.adjustmentBaseDuration);
    if (!r) return null;
    const diff = absFr(sub(base, r.s)), earlier = sub(base, r.s).n > 0;
    return { answer: F(diff), lines: [...r.lines,
      c.t(`Planned change at ${c.dur(base)}, so move it ${F(base)} − ${F(r.s)} = ${c.dur(diff)} ${earlier ? "earlier" : "later"}.`.replace(`${F(base)} − ${F(r.s)}`, earlier ? `${F(base)} − ${F(r.s)}` : `${F(r.s)} − ${F(base)}`),
        `योजना में बदलाव ${c.dur(base)} पर था, इसलिए इसे ${earlier ? `${F(base)} − ${F(r.s)}` : `${F(r.s)} − ${F(base)}`} = ${c.dur(diff)} ${earlier ? "पहले" : "बाद में"} करें।`,
        `ਯੋਜਨਾ ਵਿੱਚ ਬਦਲਾਅ ${c.dur(base)} ਤੇ ਸੀ, ਇਸ ਲਈ ਇਸਨੂੰ ${earlier ? `${F(base)} − ${F(r.s)}` : `${F(r.s)} − ${F(base)}`} = ${c.dur(diff)} ${earlier ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ ਵਿੱਚ"} ਕਰੋ।`)] };
  },
  findRequiredFinalStageRate: (p, c) => {
    const st = stagesOf(p.stages), T = parse(p.knownCompletionTime);
    if (st.length !== 2 || !st[0]!.dur) return null;
    const d0 = st[0]!.dur, done = sum(st[0]!.pipes.map((x) => mul(fr(x.sign), div(d0, x.time)))), l0 = lvl(p.initialLevel);
    const left = sub(sub(ONE, l0), done), d1 = sub(T, d0), rate = div(left, d1);
    if (left.n <= 0 || d1.n <= 0) return null;
    return { answer: F(rate), lines: [
      c.t(`First ${c.dur(d0)}: ${st[0]!.pipes.map((x) => `${F(d0)} ÷ ${F(x.time)}`).join(" + ")} = ${F(done)} of the tank.`, `पहले ${c.dur(d0)}: ${st[0]!.pipes.map((x) => `${F(d0)} ÷ ${F(x.time)}`).join(" + ")} = टंकी का ${F(done)}।`, `ਪਹਿਲੇ ${c.dur(d0)}: ${st[0]!.pipes.map((x) => `${F(d0)} ÷ ${F(x.time)}`).join(" + ")} = ਟੈਂਕੀ ਦਾ ${F(done)}।`),
      c.t(`Left = 1${l0.n ? ` − ${F(l0)}` : ""} − ${F(done)} = ${F(left)}, in ${F(T)} − ${F(d0)} = ${c.dur(d1)}.`, `बाकी = 1${l0.n ? ` − ${F(l0)}` : ""} − ${F(done)} = ${F(left)}, ${F(T)} − ${F(d0)} = ${c.durO(d1)} में।`, `ਬਾਕੀ = 1${l0.n ? ` − ${F(l0)}` : ""} − ${F(done)} = ${F(left)}, ${F(T)} − ${F(d0)} = ${c.durO(d1)} ਵਿੱਚ।`),
      c.t(`Required rate = ${F(left)} ÷ ${F(d1)} = ${F(rate)} of the tank per ${c.u1}.`, `आवश्यक दर = ${F(left)} ÷ ${F(d1)} = प्रति ${c.u1} टंकी का ${F(rate)}।`, `ਲੋੜੀਂਦੀ ਦਰ = ${F(left)} ÷ ${F(d1)} = ਪ੍ਰਤੀ ${c.u1} ਟੈਂਕੀ ਦਾ ${F(rate)}।`)] };
  },
  findCapacityFromStagedPhysicalFlows: (p, c) => {
    const st = Array.isArray(p.physicalStages) ? p.physicalStages as any[] : [];
    if (!st.length) return null;
    const parts = st.map((s) => ({ f: parse(s.netFlowLitresPerHour), d: parse(s.duration) })), tot = sum(parts.map((x) => mul(x.f, x.d)));
    const frac = parse(p.capacityFraction ?? 1), cap = div(tot, frac);
    const expr = parts.map((x) => `${F(x.f)} × ${F(x.d)}`).join(" + ");
    return { answer: grp(cap), lines: [
      c.t(`Water in each stage = flow × time.`, `हर चरण में पानी = प्रवाह × समय।`, `ਹਰ ਪੜਾਅ ਵਿੱਚ ਪਾਣੀ = ਵਹਾਅ × ਸਮਾਂ।`),
      c.t(`Total = ${expr} = ${grp(tot)} ${LITRES(c)}${isOne(frac) ? "" : `, which is ${F(frac)} of the tank`}.`, `कुल = ${expr} = ${grp(tot)} ${LITRES(c)}${isOne(frac) ? "" : `, जो टंकी का ${F(frac)} है`}।`, `ਕੁੱਲ = ${expr} = ${grp(tot)} ${LITRES(c)}${isOne(frac) ? "" : `, ਜੋ ਟੈਂਕੀ ਦਾ ${F(frac)} ਹੈ`}।`),
      ...(isOne(frac) ? [] : [c.t(`Capacity = ${grp(tot)} ÷ ${F(frac)} = ${grp(cap)}.`, `क्षमता = ${grp(tot)} ÷ ${F(frac)} = ${grp(cap)}।`, `ਸਮਰੱਥਾ = ${grp(tot)} ÷ ${F(frac)} = ${grp(cap)}।`)])] };
  },
  findCompletionWithAlternatingPipes: cycleTank,
  findCompletionWithPeriodicSchedule: cycleTank,
  findCompletionFromArbitraryCyclePhase: cycleTank,
  findBoundaryEventTimeUnderSchedule: cycleTank,
  findFullCycleCountToBoundary: (p, c) => {
    const r = tankCycle(p, c);
    return r && { answer: String(r.n), lines: [...tankCycleLines(c, r),
      c.t(`So ${r.n} complete cycles pass before the tank ${r.empty ? "empties" : "fills"} in the next one.`, `इसलिए ${r.n} पूरे चक्रों के बाद अगले चक्र में टंकी ${r.empty ? "खाली" : "भर"} जाती है।`, `ਇਸ ਲਈ ${r.n} ਪੂਰੇ ਚੱਕਰਾਂ ਤੋਂ ਬਾਅਦ ਅਗਲੇ ਚੱਕਰ ਵਿੱਚ ਟੈਂਕੀ ${r.empty ? "ਖ਼ਾਲੀ" : "ਭਰ"} ਜਾਂਦੀ ਹੈ।`)] };
  },
  findTerminalActiveSegment: (p, c) => {
    const r = tankCycle(p, c);
    if (!r) return null;
    const who = stageRate(r.cyc[r.i]!, r.L).who;
    return { answer: "", lines: [...tankCycleLines(c, r),
      c.t(`${c.dur(r.t)} fits inside ${who}'s turn, so the tank ${r.empty ? "empties" : "fills"} during ${who}'s interval.`, `${c.dur(r.t)}, ${who} की बारी के अंदर है, इसलिए टंकी ${who} वाले समय में ${r.empty ? "खाली होती" : "भरती"} है।`, `${c.dur(r.t)}, ${who} ਦੀ ਵਾਰੀ ਦੇ ਅੰਦਰ ਹੈ, ਇਸ ਲਈ ਟੈਂਕੀ ${who} ਵਾਲੇ ਸਮੇਂ ਵਿੱਚ ${r.empty ? "ਖ਼ਾਲੀ ਹੁੰਦੀ" : "ਭਰਦੀ"} ਹੈ।`)] };
  },
  findAutomaticLevelControlCompletion: (p, c) => {
    const lc = (p.levelControl ?? {}) as Record<string, unknown>;
    const off = pipesOf(lc.offPipes), on = pipesOf(lc.onPipes), lo = lvl(lc.lower), hi = lvl(lc.upper), hits = Number(lc.targetUpperHits ?? 1), l0 = lvl(p.initialLevel);
    if (!isOne(div(l0, hi))) return null;
    const ts = uniqFr([...off, ...on].map((x) => x.time)), L = lcmFr(ts), dn = netOf(off, L), up = netOf(on, L);
    if (dn.n >= 0 || up.n <= 0) return null;
    const band = mul(sub(hi, lo), L), tDown = div(band, absFr(dn)), tUp = div(band, up), cyc = add(tDown, tUp), T = mul(fr(hits), cyc);
    return { answer: c.dur(T), lines: [tankLine(c, ts, L),
      c.t(`Between ${F(hi)} and ${F(lo)} full lies ${F(sub(hi, lo))} × ${F(L)} = ${F(band)} units.`, `${F(hi)} और ${F(lo)} भराव के बीच ${F(sub(hi, lo))} × ${F(L)} = ${F(band)} इकाई है।`, `${F(hi)} ਅਤੇ ${F(lo)} ਭਰਾਅ ਵਿਚਕਾਰ ${F(sub(hi, lo))} × ${F(L)} = ${F(band)} ਇਕਾਈਆਂ ਹਨ।`),
      c.t(`Draining (${stageRate({ pipes: off, dur: null, idle: false }, L).expr} per ${c.u1}): ${F(band)} ÷ ${F(absFr(dn))} = ${c.dur(tDown)}. Refilling (${stageRate({ pipes: on, dur: null, idle: false }, L).expr} per ${c.u1}): ${F(band)} ÷ ${F(up)} = ${c.dur(tUp)}.`,
        `खाली होना (${stageRate({ pipes: off, dur: null, idle: false }, L).expr} प्रति ${c.u1}): ${F(band)} ÷ ${F(absFr(dn))} = ${c.dur(tDown)}। फिर भरना (${stageRate({ pipes: on, dur: null, idle: false }, L).expr} प्रति ${c.u1}): ${F(band)} ÷ ${F(up)} = ${c.dur(tUp)}।`,
        `ਖ਼ਾਲੀ ਹੋਣਾ (${stageRate({ pipes: off, dur: null, idle: false }, L).expr} ਪ੍ਰਤੀ ${c.u1}): ${F(band)} ÷ ${F(absFr(dn))} = ${c.dur(tDown)}। ਫਿਰ ਭਰਨਾ (${stageRate({ pipes: on, dur: null, idle: false }, L).expr} ਪ੍ਰਤੀ ${c.u1}): ${F(band)} ÷ ${F(up)} = ${c.dur(tUp)}।`),
      c.t(`One round = ${F(tDown)} + ${F(tUp)} = ${c.dur(cyc)}; ${hits} rounds = ${hits} × ${F(cyc)} = ${c.dur(T)}.`, `एक चक्कर = ${F(tDown)} + ${F(tUp)} = ${c.dur(cyc)}; ${hits} चक्कर = ${hits} × ${F(cyc)} = ${c.dur(T)}।`, `ਇੱਕ ਗੇੜ = ${F(tDown)} + ${F(tUp)} = ${c.dur(cyc)}; ${hits} ਗੇੜ = ${hits} × ${F(cyc)} = ${c.dur(T)}।`)] };
  },
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-008: sharing wages by contribution                                */

interface Role { name: string; plural: string; count: Fr; eff: Fr; days: Fr; hours: Fr; output: Fr; base: Fr; bad: Fr }
function rolesOf(p: Record<string, unknown>): Role[] | null {
  const raw = (p.context as { roles?: unknown } | undefined)?.roles;
  if (!Array.isArray(raw) || !raw.length) return null;
  return raw.map((r: any) => ({ name: String(r?.name ?? ""), plural: String(r?.pluralRole ?? ""), count: parse(r?.count ?? 1), eff: parse(r?.efficiency ?? 1), days: parse(r?.days ?? 1), hours: parse(r?.hoursPerDay ?? 1), output: parse(r?.output ?? 0), base: parse(r?.baselineOutput ?? 0), bad: parse(r?.defectiveOutput ?? 0) }));
}
const nm8 = (c: Ctx, r: Role) => c.t(r.name, cp008Name(r.name, "hi"), cp008Name(r.name, "pa"));
const rs = (a: Fr) => `₹${grp(a)}`;
/** contribution = number × rate × days × hours (factors equal to 1 are left out) */
function contrib(r: Role): { v: Fr; expr: string } {
  const fs = [...(isOne(r.count) ? [] : [r.count]), r.eff, r.days, ...(isOne(r.hours) ? [] : [r.hours])];
  const v = mul(mul(r.count, r.eff), mul(r.days, r.hours));
  return { v, expr: fs.length ? (fs.length > 1 ? `${fs.map(F).join(" × ")} = ${F(v)}` : F(v)) : "1" };
}
function contribLine(c: Ctx, rs0: Role[], label: (r: Role) => string = (r) => nm8(c, r)): string {
  const parts = rs0.map((r) => `${label(r)} ${contrib(r).expr}`).join("; ");
  return c.t(`Contribution = rate × days × hours: ${parts}.`, `योगदान = दर × दिन × घंटे: ${parts}।`, `ਯੋਗਦਾਨ = ਦਰ × ਦਿਨ × ਘੰਟੇ: ${parts}।`);
}
function shareLine(c: Ctx, who: string, total: Fr, part: Fr, whole: Fr): string {
  const v = div(mul(total, part), whole);
  return c.t(`${who}'s share = ${rs(total)} × ${F(part)}/${F(whole)} = ${rs(v)}.`, `${who} का हिस्सा = ${rs(total)} × ${F(part)}/${F(whole)} = ${rs(v)}।`, `${who} ਦਾ ਹਿੱਸਾ = ${rs(total)} × ${F(part)}/${F(whole)} = ${rs(v)}।`);
}
const active = (rs0: Role[]) => rs0.filter((r) => r.count.n > 0);
const withRoles = (fn: (r: Role[], p: Record<string, unknown>, c: Ctx) => TmwStepResult | null): Builder => (p, c) => { const r = rolesOf(p); return r ? fn(r, p, c) : null; };
function paidPairK(c: Ctx, roles: Role[], p: Record<string, unknown>) {
  const pays = frList(p.reportedPayments), t = Number(p.targetIndex ?? 0);
  const o = roles.findIndex((r, i) => i !== t && r.count.n > 0 && (pays[i]?.n ?? 0) > 0);
  if (o < 0) return null;
  const R = roles[o]!, k = div(pays[o]!, mul(R.eff, R.days));
  const line = c.t(`Pay ∝ rate × days. For ${nm8(c, R)}: ${rs(pays[o]!)} ÷ (${F(R.eff)} × ${F(R.days)}) = ₹${F(k)} per unit of work.`,
    `भुगतान ∝ दर × दिन। ${nm8(c, R)} के लिए: ${rs(pays[o]!)} ÷ (${F(R.eff)} × ${F(R.days)}) = ₹${F(k)} प्रति इकाई काम।`,
    `ਭੁਗਤਾਨ ∝ ਦਰ × ਦਿਨ। ${nm8(c, R)} ਲਈ: ${rs(pays[o]!)} ÷ (${F(R.eff)} × ${F(R.days)}) = ₹${F(k)} ਪ੍ਰਤੀ ਇਕਾਈ ਕੰਮ।`);
  return { k, line, T: roles[t]!, pay: pays[t]! };
}

const CP008_BUILDERS: Record<string, Builder> = {
  findPaymentRatioFromContributionFactors: withRoles((roles, p, c) => {
    const sel = (Array.isArray(p.selectedIndices) ? p.selectedIndices : [0, 1]).map(Number).map((i) => roles[i]!).filter(Boolean);
    const vs = sel.map((r) => contrib(r).v), ratio = ratioOf(vs);
    return { answer: ratio, lines: [contribLine(c, sel),
      c.t(`Pay is split in the same ratio: ${vs.map(F).join(" : ")} = ${ratio}.`, `भुगतान इसी अनुपात में बँटेगा: ${vs.map(F).join(" : ")} = ${ratio}।`, `ਭੁਗਤਾਨ ਇਸੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਵੇਗਾ: ${vs.map(F).join(" : ")} = ${ratio}।`)] };
  }),
  findSelectedPartyPayment: withRoles((roles, p, c) => {
    const act = active(roles), total = parse(p.totalPayment), whole = sum(act.map((r) => contrib(r).v));
    const sel = (Array.isArray(p.selectedIndices) ? p.selectedIndices : [p.targetIndex ?? 0]).map(Number).map((i) => roles[i]!).filter(Boolean);
    const mine = sum(sel.map((r) => contrib(r).v));
    const who = sel.map((r) => nm8(c, r)).join(c.t(" and ", " और ", " ਅਤੇ "));
    const selLine = sel.length > 1 ? [c.t(`${who} together: ${sel.map((r) => F(contrib(r).v)).join(" + ")} = ${F(mine)}.`, `${who} मिलकर: ${sel.map((r) => F(contrib(r).v)).join(" + ")} = ${F(mine)}।`, `${who} ਮਿਲ ਕੇ: ${sel.map((r) => F(contrib(r).v)).join(" + ")} = ${F(mine)}।`)] : [];
    return { answer: rs(div(mul(total, mine), whole)), lines: [contribLine(c, act),
      c.t(`Total = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}.`, `कुल = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}।`, `ਕੁੱਲ = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}।`),
      ...selLine, shareLine(c, who, total, mine, whole)] };
  }),
  findPaymentAfterStagedParticipation: withRoles((roles, p, c) => {
    const act = active(roles), t = roles[Number(p.targetIndex ?? 0)]!, total = parse(p.totalPayment), whole = sum(act.map((r) => contrib(r).v));
    return { answer: rs(div(mul(total, contrib(t).v), whole)), lines: [contribLine(c, act),
      c.t(`Whoever leaves early simply has fewer days in the product. Total = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}.`, `जो जल्दी जाता है उसके दिन कम गिने जाते हैं। कुल = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}।`, `ਜੋ ਜਲਦੀ ਜਾਂਦਾ ਹੈ ਉਸਦੇ ਦਿਨ ਘੱਟ ਗਿਣੇ ਜਾਂਦੇ ਹਨ। ਕੁੱਲ = ${act.map((r) => F(contrib(r).v)).join(" + ")} = ${F(whole)}।`),
      shareLine(c, nm8(c, t), total, contrib(t).v, whole)] };
  }),
  findTotalPaymentPoolFromKnownShare: withRoles((roles, p, c) => {
    const act = active(roles), t = roles[Number(p.targetIndex ?? 0)]!, pay = frList(p.reportedPayments)[Number(p.targetIndex ?? 0)]!;
    const ratio = ratioOf(act.map((r) => contrib(r).v)).split(":").map(Number), parts = ratio.reduce((a, b) => a + b, 0), mine = ratio[act.indexOf(t)]!;
    const per = div(pay, fr(mine)), total = mul(per, fr(parts));
    return { answer: rs(total), lines: [
      c.t(`Ratio ${ratio.join(":")} has ${ratio.join(" + ")} = ${parts} parts; ${nm8(c, t)} has ${mine} ${mine === 1 ? "part" : "parts"}.`, `अनुपात ${ratio.join(":")} में ${ratio.join(" + ")} = ${parts} भाग हैं; ${nm8(c, t)} के ${mine} भाग।`, `ਅਨੁਪਾਤ ${ratio.join(":")} ਵਿੱਚ ${ratio.join(" + ")} = ${parts} ਹਿੱਸੇ ਹਨ; ${nm8(c, t)} ਦੇ ${mine} ਹਿੱਸੇ।`),
      c.t(`One part = ${rs(pay)} ÷ ${mine} = ${rs(per)}.`, `एक भाग = ${rs(pay)} ÷ ${mine} = ${rs(per)}।`, `ਇੱਕ ਹਿੱਸਾ = ${rs(pay)} ÷ ${mine} = ${rs(per)}।`),
      c.t(`Total = ${rs(per)} × ${parts} = ${rs(total)}.`, `कुल = ${rs(per)} × ${parts} = ${rs(total)}।`, `ਕੁੱਲ = ${rs(per)} × ${parts} = ${rs(total)}।`)] };
  }),
  findResidualPayment: withRoles((roles, p, c) => {
    const pays = frList(p.reportedPayments), known = (Array.isArray(p.knownPaymentIndices) ? p.knownPaymentIndices : []).map(Number), total = parse(p.totalPayment), t = roles[Number(p.targetIndex ?? 0)]!;
    const got = sum(known.map((i) => pays[i]!)), left = sub(total, got);
    return { answer: rs(left), lines: [
      c.t(`Already paid = ${known.map((i) => rs(pays[i]!)).join(" + ")} = ${rs(got)}.`, `पहले से दिया गया = ${known.map((i) => rs(pays[i]!)).join(" + ")} = ${rs(got)}।`, `ਪਹਿਲਾਂ ਦਿੱਤਾ = ${known.map((i) => rs(pays[i]!)).join(" + ")} = ${rs(got)}।`),
      c.t(`${nm8(c, t)} gets ${rs(total)} − ${rs(got)} = ${rs(left)}.`, `${nm8(c, t)} को ${rs(total)} − ${rs(got)} = ${rs(left)}।`, `${nm8(c, t)} ਨੂੰ ${rs(total)} − ${rs(got)} = ${rs(left)}।`)] };
  }),
  findPaymentFromCompletedFractions: withRoles((roles, p, c) => {
    const w = (Array.isArray(p.contributionWeights) ? p.contributionWeights : []).map(lvl), ti = Number(p.targetIndex ?? 0), total = parse(p.totalPayment), v = mul(total, w[ti]!);
    return { answer: rs(v), lines: [
      c.t(`Check the shares add to 1: ${w.map(F).join(" + ")} = ${F(sum(w))}.`, `जाँचें कि हिस्से जोड़कर 1 हैं: ${w.map(F).join(" + ")} = ${F(sum(w))}।`, `ਜਾਂਚੋ ਕਿ ਹਿੱਸੇ ਜੋੜ ਕੇ 1 ਹਨ: ${w.map(F).join(" + ")} = ${F(sum(w))}।`),
      c.t(`${nm8(c, roles[ti]!)} gets ${rs(total)} × ${F(w[ti]!)} = ${rs(v)}.`, `${nm8(c, roles[ti]!)} को ${rs(total)} × ${F(w[ti]!)} = ${rs(v)}।`, `${nm8(c, roles[ti]!)} ਨੂੰ ${rs(total)} × ${F(w[ti]!)} = ${rs(v)}।`)] };
  }),
  findContributionFactorRatioFromPayments: withRoles((roles, p, c) => {
    const pays = frList(p.reportedPayments), act = active(roles).slice(0, 2), idx = act.map((r) => roles.indexOf(r));
    const time = String(p.factorTarget) === "TIME_RATIO";
    const by = (i: number) => (time ? roles[i]!.eff : roles[i]!.days);
    const per = idx.map((i) => div(pays[i]!, by(i))), ratio = ratioOf(per);
    return { answer: ratio, lines: [
      time ? c.t(`Pay ∝ rate × days, so days ∝ pay ÷ rate.`, `भुगतान ∝ दर × दिन, इसलिए दिन ∝ भुगतान ÷ दर।`, `ਭੁਗਤਾਨ ∝ ਦਰ × ਦਿਨ, ਇਸ ਲਈ ਦਿਨ ∝ ਭੁਗਤਾਨ ÷ ਦਰ।`)
        : c.t(`Pay ∝ rate × days, so rate ∝ pay ÷ days.`, `भुगतान ∝ दर × दिन, इसलिए दर ∝ भुगतान ÷ दिन।`, `ਭੁਗਤਾਨ ∝ ਦਰ × ਦਿਨ, ਇਸ ਲਈ ਦਰ ∝ ਭੁਗਤਾਨ ÷ ਦਿਨ।`),
      c.t(`${idx.map((i, k) => `${nm8(c, roles[i]!)}: ${F(pays[i]!)} ÷ ${F(by(i))} = ${F(per[k]!)}`).join("; ")}.`, `${idx.map((i, k) => `${nm8(c, roles[i]!)}: ${F(pays[i]!)} ÷ ${F(by(i))} = ${F(per[k]!)}`).join("; ")}।`, `${idx.map((i, k) => `${nm8(c, roles[i]!)}: ${F(pays[i]!)} ÷ ${F(by(i))} = ${F(per[k]!)}`).join("; ")}।`),
      c.t(`Ratio = ${per.map(F).join(" : ")} = ${ratio}.`, `अनुपात = ${per.map(F).join(" : ")} = ${ratio}।`, `ਅਨੁਪਾਤ = ${per.map(F).join(" : ")} = ${ratio}।`)] };
  }),
  findMissingTimeFromPayment: withRoles((roles, p, c) => {
    const k = paidPairK(c, roles, p);
    if (!k) return null;
    const d = div(k.pay, mul(k.k, k.T.eff));
    return { answer: F(d), lines: [k.line,
      c.t(`${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × ${F(k.T.eff)} × days, so days = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.eff))} = ${c.dur(d)}.`, `${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × ${F(k.T.eff)} × दिन, इसलिए दिन = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.eff))} = ${c.dur(d)}।`, `${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × ${F(k.T.eff)} × ਦਿਨ, ਇਸ ਲਈ ਦਿਨ = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.eff))} = ${c.dur(d)}।`)] };
  }),
  findMissingEfficiencyFromPayment: withRoles((roles, p, c) => {
    const k = paidPairK(c, roles, p);
    if (!k) return null;
    const e = div(k.pay, mul(k.k, k.T.days));
    return { answer: F(e), lines: [k.line,
      c.t(`${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × rate × ${F(k.T.days)}, so rate = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.days))} = ${F(e)}.`, `${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × दर × ${F(k.T.days)}, इसलिए दर = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.days))} = ${F(e)}।`, `${nm8(c, k.T)}: ${rs(k.pay)} = ₹${F(k.k)} × ਦਰ × ${F(k.T.days)}, ਇਸ ਲਈ ਦਰ = ${F(k.pay)} ÷ ${F(mul(k.k, k.T.days))} = ${F(e)}।`)] };
  }),
  findMixedCategoryPaymentDistribution: withRoles((roles, p, c) => {
    const act = active(roles), total = parse(p.totalPayment), vs = act.map((r) => mul(r.count, r.eff)), whole = sum(vs), pays = vs.map((v) => div(mul(total, v), whole));
    const lab = (r: Role) => c.t(r.plural, cp008Copy(r.plural, "hi"), cp008Copy(r.plural, "pa"));
    return { answer: pays.map(rs).join(", "), lines: [
      c.t(`Same schedule, so contribution = number × rate: ${act.map((r, i) => `${lab(r)} ${F(r.count)} × ${F(r.eff)} = ${F(vs[i]!)}`).join("; ")}.`, `समय बराबर है, इसलिए योगदान = संख्या × दर: ${act.map((r, i) => `${lab(r)} ${F(r.count)} × ${F(r.eff)} = ${F(vs[i]!)}`).join("; ")}।`, `ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਯੋਗਦਾਨ = ਗਿਣਤੀ × ਦਰ: ${act.map((r, i) => `${lab(r)} ${F(r.count)} × ${F(r.eff)} = ${F(vs[i]!)}`).join("; ")}।`),
      c.t(`Total = ${vs.map(F).join(" + ")} = ${F(whole)}; one unit = ${rs(total)} ÷ ${F(whole)} = ${rs(div(total, whole))}.`, `कुल = ${vs.map(F).join(" + ")} = ${F(whole)}; एक इकाई = ${rs(total)} ÷ ${F(whole)} = ${rs(div(total, whole))}।`, `ਕੁੱਲ = ${vs.map(F).join(" + ")} = ${F(whole)}; ਇੱਕ ਇਕਾਈ = ${rs(total)} ÷ ${F(whole)} = ${rs(div(total, whole))}।`),
      c.t(`Shares: ${vs.map((v, i) => `${F(v)} × ${rs(div(total, whole))} = ${rs(pays[i]!)}`).join(", ")}.`, `हिस्से: ${vs.map((v, i) => `${F(v)} × ${rs(div(total, whole))} = ${rs(pays[i]!)}`).join(", ")}।`, `ਹਿੱਸੇ: ${vs.map((v, i) => `${F(v)} × ${rs(div(total, whole))} = ${rs(pays[i]!)}`).join(", ")}।`)] };
  }),
  findPieceRatePaymentFromOutput: withRoles((roles, p, c) => {
    const t = roles[Number(p.targetIndex ?? 0)]!, rate = parse(p.pieceRate), v = mul(t.output, rate);
    return { answer: rs(v), lines: [
      c.t(`Piece-rate pay = accepted output × rate per piece.`, `प्रति नग भुगतान = स्वीकृत उत्पादन × प्रति नग दर।`, `ਪ੍ਰਤੀ ਨਗ ਭੁਗਤਾਨ = ਮਨਜ਼ੂਰ ਉਤਪਾਦਨ × ਪ੍ਰਤੀ ਨਗ ਦਰ।`),
      c.t(`${nm8(c, t)}: ${F(t.output)} × ₹${F(rate)} = ${rs(v)}.`, `${nm8(c, t)}: ${F(t.output)} × ₹${F(rate)} = ${rs(v)}।`, `${nm8(c, t)}: ${F(t.output)} × ₹${F(rate)} = ${rs(v)}।`)] };
  }),
  findBonusShareFromExtraContribution: withRoles((roles, p, c) => {
    const ti = Number(p.targetIndex ?? 0), pool = parse(p.bonusPool ?? p.totalPayment), ex = roles.map((r) => sub(r.output, r.base)), whole = sum(ex);
    return { answer: rs(div(mul(pool, ex[ti]!), whole)), lines: [
      c.t(`Only output above target counts: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.base)} = ${F(ex[i]!)}`).join("; ")}.`, `केवल लक्ष्य से ऊपर का उत्पादन गिना जाता है: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.base)} = ${F(ex[i]!)}`).join("; ")}।`, `ਸਿਰਫ਼ ਟੀਚੇ ਤੋਂ ਉੱਪਰ ਦਾ ਉਤਪਾਦਨ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.base)} = ${F(ex[i]!)}`).join("; ")}।`),
      c.t(`Total extra = ${ex.map(F).join(" + ")} = ${F(whole)}.`, `कुल अतिरिक्त = ${ex.map(F).join(" + ")} = ${F(whole)}।`, `ਕੁੱਲ ਵਾਧੂ = ${ex.map(F).join(" + ")} = ${F(whole)}।`),
      shareLine(c, nm8(c, roles[ti]!), pool, ex[ti]!, whole)] };
  }),
  findPaymentAfterSignedContribution: withRoles((roles, p, c) => {
    const ti = Number(p.targetIndex ?? 0), total = parse(p.totalPayment), net = roles.map((r) => sub(r.output, r.bad)), whole = sum(net);
    return { answer: rs(div(mul(total, net[ti]!), whole)), lines: [
      c.t(`Count only accepted output: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.bad)} = ${F(net[i]!)}`).join("; ")}.`, `केवल स्वीकृत उत्पादन गिनें: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.bad)} = ${F(net[i]!)}`).join("; ")}।`, `ਸਿਰਫ਼ ਮਨਜ਼ੂਰ ਉਤਪਾਦਨ ਗਿਣੋ: ${roles.map((r, i) => `${nm8(c, r)} ${F(r.output)} − ${F(r.bad)} = ${F(net[i]!)}`).join("; ")}।`),
      c.t(`Total accepted = ${net.map(F).join(" + ")} = ${F(whole)}.`, `कुल स्वीकृत = ${net.map(F).join(" + ")} = ${F(whole)}।`, `ਕੁੱਲ ਮਨਜ਼ੂਰ = ${net.map(F).join(" + ")} = ${F(whole)}।`),
      shareLine(c, nm8(c, roles[ti]!), total, net[ti]!, whole)] };
  }),
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-011: daily output that changes day by day (AP, GP, switches)      */

const apList = (a: Fr, d: Fr, n: number) => Array.from({ length: n }, (_, i) => add(a, mul(d, fr(i))));
const gpList = (a: Fr, r: Fr, n: number) => Array.from({ length: n }, (_, i) => mul(a, fr(r.n ** i, r.d ** i)));
const showList = (xs: Fr[]) => (xs.length <= 10 ? xs.map(F).join(", ") : `${xs.slice(0, 3).map(F).join(", ")}, …, ${F(xs.at(-1)!)}`);
function dailyLine(c: Ctx, xs: Fr[], note: [string, string, string]): string {
  return c.t(`Daily output (${note[0]}): ${showList(xs)}.`, `हर दिन का उत्पादन (${note[1]}): ${showList(xs)}।`, `ਹਰ ਦਿਨ ਦਾ ਉਤਪਾਦਨ (${note[2]}): ${showList(xs)}।`);
}
function apSumLine(c: Ctx, a: Fr, d: Fr, n: number): string {
  const last = add(a, mul(d, fr(n - 1))), S = mul(fr(n, 2), add(a, last));
  return c.t(`Sum = days ÷ 2 × (first + last) = ${n}/2 × (${F(a)} + ${F(last)}) = ${F(S)}.`, `योग = दिन ÷ 2 × (पहला + अंतिम) = ${n}/2 × (${F(a)} + ${F(last)}) = ${F(S)}।`, `ਜੋੜ = ਦਿਨ ÷ 2 × (ਪਹਿਲਾ + ਆਖ਼ਰੀ) = ${n}/2 × (${F(a)} + ${F(last)}) = ${F(S)}।`);
}
const plusSum = (xs: Fr[]) => `${xs.map(F).join(" + ")} = ${F(sum(xs))}`;
const NOTE_AP = (d: Fr): [string, string, string] => d.n >= 0 ? [`+${F(d)} each day`, `हर दिन +${F(d)}`, `ਹਰ ਦਿਨ +${F(d)}`] : [`−${F(absFr(d))} each day`, `हर दिन −${F(absFr(d))}`, `ਹਰ ਦਿਨ −${F(absFr(d))}`];
const NOTE_GP = (r: Fr): [string, string, string] => [`× ${Fi(r)} each day`, `हर दिन × ${Fi(r)}`, `ਹਰ ਦਿਨ × ${Fi(r)}`];
/** running total until the target; last day is partial */
function finishFromList(c: Ctx, xs: Fr[], target: Fr): { T: Fr; lines: string[] } | null {
  let cum = fr(0);
  for (let i = 0; i < xs.length; i++) {
    const next = add(cum, xs[i]!);
    if (sub(next, target).n >= 0) {
      const part = div(sub(target, cum), xs[i]!), T = add(fr(i), part);
      const run = xs.slice(0, i);
      return { T, lines: [
        ...(i ? [c.t(`After ${i} full ${i === 1 ? "day" : "days"}: ${plusSum(run)}; left = ${F(target)} − ${F(cum)} = ${F(sub(target, cum))}.`, `${i} पूरे दिनों बाद: ${plusSum(run)}; बाकी = ${F(target)} − ${F(cum)} = ${F(sub(target, cum))}।`, `${i} ਪੂਰੇ ਦਿਨਾਂ ਬਾਅਦ: ${plusSum(run)}; ਬਾਕੀ = ${F(target)} − ${F(cum)} = ${F(sub(target, cum))}।`)] : []),
        c.t(`Day ${i + 1} gives ${F(xs[i]!)}, so it needs ${F(sub(target, cum))} ÷ ${F(xs[i]!)} = ${F(part)} of that day.`, `दिन ${i + 1} में ${F(xs[i]!)} होता है, इसलिए उस दिन का ${F(sub(target, cum))} ÷ ${F(xs[i]!)} = ${F(part)} भाग चाहिए।`, `ਦਿਨ ${i + 1} ਵਿੱਚ ${F(xs[i]!)} ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਿਨ ਦਾ ${F(sub(target, cum))} ÷ ${F(xs[i]!)} = ${F(part)} ਹਿੱਸਾ ਚਾਹੀਦਾ ਹੈ।`),
        c.t(`Time = ${i} + ${F(part)} = ${c.dur(T)}.`, `समय = ${i} + ${F(part)} = ${c.dur(T)}।`, `ਸਮਾਂ = ${i} + ${F(part)} = ${c.dur(T)}।`)] };
    }
    cum = next;
  }
  return null;
}
const thrList = (a: Fr, b: Fr, k: number, n: number) => Array.from({ length: n }, (_, i) => (i < k ? a : b));
const numP = (p: Record<string, unknown>, k: string) => parse(typeof p[k] === "string" ? lvl(p[k]) : p[k]);
function seqFinish(xs: Fr[], note: [string, string, string]): Builder {
  return (p, c) => { const f = finishFromList(c, xs, parse(p.targetOutput)); return f && { answer: c.dur(f.T), lines: [dailyLine(c, xs, note), ...f.lines] }; };
}

const CP011_BUILDERS: Record<string, Builder> = {
  findOutputFromArithmeticDailyRates: (p, c) => {
    const a = parse(p.initialRate), d = parse(p.dailyChange), n = Number(p.days), xs = apList(a, d, n);
    return { answer: F(sum(xs)), lines: [dailyLine(c, xs, NOTE_AP(d)), apSumLine(c, a, d, n)] };
  },
  findCompletionTimeFromArithmeticDailyRates: (p, c) => { const a = parse(p.initialRate), d = parse(p.dailyChange); return seqFinish(apList(a, d, Number(p.days) + 2), NOTE_AP(d))(p, c); },
  findInitialRateFromArithmeticTotal: (p, c) => {
    const S = parse(p.totalOutput), d = parse(p.dailyChange), n = Number(p.days), avg = div(S, fr(n)), a = div(sub(mul(avg, fr(2)), mul(d, fr(n - 1))), fr(2));
    return { answer: F(a), lines: [
      c.t(`Average per day = ${F(S)} ÷ ${n} = ${F(avg)}, and in a steady rise the average = (first + last) ÷ 2.`, `प्रति दिन औसत = ${F(S)} ÷ ${n} = ${F(avg)}, और समान बढ़त में औसत = (पहला + अंतिम) ÷ 2।`, `ਪ੍ਰਤੀ ਦਿਨ ਔਸਤ = ${F(S)} ÷ ${n} = ${F(avg)}, ਅਤੇ ਬਰਾਬਰ ਵਾਧੇ ਵਿੱਚ ਔਸਤ = (ਪਹਿਲਾ + ਆਖ਼ਰੀ) ÷ 2।`),
      c.t(`First + last = 2 × ${F(avg)} = ${F(mul(avg, fr(2)))}, and last = first + ${n - 1} × ${F(d)}.`, `पहला + अंतिम = 2 × ${F(avg)} = ${F(mul(avg, fr(2)))}, और अंतिम = पहला + ${n - 1} × ${F(d)}।`, `ਪਹਿਲਾ + ਆਖ਼ਰੀ = 2 × ${F(avg)} = ${F(mul(avg, fr(2)))}, ਅਤੇ ਆਖ਼ਰੀ = ਪਹਿਲਾ + ${n - 1} × ${F(d)}।`),
      c.t(`First day = (${F(mul(avg, fr(2)))} − ${F(mul(d, fr(n - 1)))}) ÷ 2 = ${F(a)}.`, `पहला दिन = (${F(mul(avg, fr(2)))} − ${F(mul(d, fr(n - 1)))}) ÷ 2 = ${F(a)}।`, `ਪਹਿਲਾ ਦਿਨ = (${F(mul(avg, fr(2)))} − ${F(mul(d, fr(n - 1)))}) ÷ 2 = ${F(a)}।`)] };
  },
  findDailyChangeFromArithmeticTotal: (p, c) => {
    const S = parse(p.totalOutput), a = parse(p.initialRate), n = Number(p.days), avg = div(S, fr(n)), last = sub(mul(avg, fr(2)), a), d = div(sub(last, a), fr(n - 1));
    return { answer: F(absFr(d)), lines: [
      c.t(`Average per day = ${F(S)} ÷ ${n} = ${F(avg)} = (first + last) ÷ 2.`, `प्रति दिन औसत = ${F(S)} ÷ ${n} = ${F(avg)} = (पहला + अंतिम) ÷ 2।`, `ਪ੍ਰਤੀ ਦਿਨ ਔਸਤ = ${F(S)} ÷ ${n} = ${F(avg)} = (ਪਹਿਲਾ + ਆਖ਼ਰੀ) ÷ 2।`),
      c.t(`Last day = 2 × ${F(avg)} − ${F(a)} = ${F(last)}.`, `अंतिम दिन = 2 × ${F(avg)} − ${F(a)} = ${F(last)}।`, `ਆਖ਼ਰੀ ਦਿਨ = 2 × ${F(avg)} − ${F(a)} = ${F(last)}।`),
      c.t(`Daily change = (${F(last)} − ${F(a)}) ÷ ${n - 1} = ${Fs(d)}.`, `दैनिक बदलाव = (${F(last)} − ${F(a)}) ÷ ${n - 1} = ${Fs(d)}।`, `ਰੋਜ਼ਾਨਾ ਬਦਲਾਅ = (${F(last)} − ${F(a)}) ÷ ${n - 1} = ${Fs(d)}।`)] };
  },
  findOutputFromGeometricDailyRates: (p, c) => {
    const a = parse(p.initialRate), r = numP(p, "multiplier"), xs = gpList(a, r, Number(p.days));
    const ws = gpList(ONE, r, Number(p.days)), W = sum(ws);
    return { answer: F(sum(xs)), lines: [dailyLine(c, xs, NOTE_GP(r)),
      c.t(`Total = ${F(a)} × (${ws.map(F).join(" + ")}) = ${F(a)} × ${F(W)} = ${F(sum(xs))}.`, `कुल = ${F(a)} × (${ws.map(F).join(" + ")}) = ${F(a)} × ${F(W)} = ${F(sum(xs))}।`, `ਕੁੱਲ = ${F(a)} × (${ws.map(F).join(" + ")}) = ${F(a)} × ${F(W)} = ${F(sum(xs))}।`)] };
  },
  findCompletionTimeFromGeometricDailyRates: (p, c) => { const a = parse(p.initialRate), r = numP(p, "multiplier"); return seqFinish(gpList(a, r, Number(p.days) + 2), NOTE_GP(r))(p, c); },
  findInitialRateFromGeometricTotal: (p, c) => {
    const S = parse(p.totalOutput), r = numP(p, "multiplier"), n = Number(p.days), ws = gpList(ONE, r, n), W = sum(ws), a = div(S, W);
    return { answer: F(a), lines: [
      c.t(`If day 1 = 1 part, the days are ${ws.map(F).join(", ")} parts; total = ${F(W)} parts.`, `यदि दिन 1 = 1 भाग, तो दिन ${ws.map(F).join(", ")} भाग हैं; कुल = ${F(W)} भाग।`, `ਜੇ ਦਿਨ 1 = 1 ਹਿੱਸਾ, ਤਾਂ ਦਿਨ ${ws.map(F).join(", ")} ਹਿੱਸੇ ਹਨ; ਕੁੱਲ = ${F(W)} ਹਿੱਸੇ।`),
      c.t(`Day 1 = ${F(S)} ÷ ${F(W)} = ${F(a)}.`, `दिन 1 = ${F(S)} ÷ ${F(W)} = ${F(a)}।`, `ਦਿਨ 1 = ${F(S)} ÷ ${F(W)} = ${F(a)}।`)] };
  },
  findMultiplierFromGeometricTotal: (p, c) => {
    const S = parse(p.totalOutput), a = parse(p.initialRate), r = numP(p, "multiplier"), n = Number(p.days), xs = gpList(a, r, n);
    if (sub(sum(xs), S).n !== 0) return null;
    return { answer: Fi(r), lines: [
      c.t(`Try a multiplier and check the ${n}-day total equals ${F(S)}.`, `एक गुणक मानकर जाँचें कि ${n} दिनों का कुल ${F(S)} आता है।`, `ਇੱਕ ਗੁਣਕ ਮੰਨ ਕੇ ਜਾਂਚੋ ਕਿ ${n} ਦਿਨਾਂ ਦਾ ਕੁੱਲ ${F(S)} ਆਉਂਦਾ ਹੈ।`),
      c.t(`With × ${Fi(r)}: ${plusSum(xs)} ✓.`, `× ${Fi(r)} से: ${plusSum(xs)} ✓।`, `× ${Fi(r)} ਨਾਲ: ${plusSum(xs)} ✓।`)] };
  },
  findOutputAfterThresholdRateSwitch: (p, c) => {
    const a = parse(p.initialRate), b = parse(p.postThresholdRate), k = Number(p.thresholdDay), n = Number(p.days), v = add(mul(a, fr(k)), mul(b, fr(n - k)));
    return { answer: F(v), lines: [
      c.t(`First ${k} days at ${F(a)}: ${F(a)} × ${k} = ${F(mul(a, fr(k)))}.`, `पहले ${k} दिन ${F(a)} पर: ${F(a)} × ${k} = ${F(mul(a, fr(k)))}।`, `ਪਹਿਲੇ ${k} ਦਿਨ ${F(a)} ਤੇ: ${F(a)} × ${k} = ${F(mul(a, fr(k)))}।`),
      c.t(`Remaining ${n - k} days at ${F(b)}: ${F(b)} × ${n - k} = ${F(mul(b, fr(n - k)))}; total = ${F(v)}.`, `बाकी ${n - k} दिन ${F(b)} पर: ${F(b)} × ${n - k} = ${F(mul(b, fr(n - k)))}; कुल = ${F(v)}।`, `ਬਾਕੀ ${n - k} ਦਿਨ ${F(b)} ਤੇ: ${F(b)} × ${n - k} = ${F(mul(b, fr(n - k)))}; ਕੁੱਲ = ${F(v)}।`)] };
  },
  findCompletionTimeAfterThresholdRateSwitch: (p, c) => {
    const a = parse(p.initialRate), b = parse(p.postThresholdRate), k = Number(p.thresholdDay), xs = thrList(a, b, k, Number(p.days) + 2);
    return seqFinish(xs, [`${F(a)} for ${k} days, then ${F(b)}`, `${k} दिन ${F(a)}, फिर ${F(b)}`, `${k} ਦਿਨ ${F(a)}, ਫਿਰ ${F(b)}`])(p, c);
  },
  findUnknownThresholdDay: (p, c) => {
    const a = parse(p.initialRate), b = parse(p.postThresholdRate), n = Number(p.days), S = parse(p.totalOutput), base = mul(b, fr(n)), k = div(sub(S, base), sub(a, b));
    return { answer: F(k), lines: [
      c.t(`If all ${n} days were at ${F(b)}: ${F(b)} × ${n} = ${F(base)}; the difference ${F(S)} − ${F(base)} = ${Fs(sub(S, base))}.`, `यदि सभी ${n} दिन ${F(b)} पर होते: ${F(b)} × ${n} = ${F(base)}; अंतर ${F(S)} − ${F(base)} = ${Fs(sub(S, base))}।`, `ਜੇ ਸਾਰੇ ${n} ਦਿਨ ${F(b)} ਤੇ ਹੁੰਦੇ: ${F(b)} × ${n} = ${F(base)}; ਫ਼ਰਕ ${F(S)} − ${F(base)} = ${Fs(sub(S, base))}।`),
      c.t(`Each early day adds ${F(a)} − ${F(b)} = ${Fs(sub(a, b))}, so early days = ${Fs(sub(S, base))} ÷ ${Fs(sub(a, b))} = ${F(k)}.`, `हर शुरुआती दिन ${F(a)} − ${F(b)} = ${Fs(sub(a, b))} जोड़ता है, इसलिए शुरुआती दिन = ${Fs(sub(S, base))} ÷ ${Fs(sub(a, b))} = ${F(k)}।`, `ਹਰ ਸ਼ੁਰੂਆਤੀ ਦਿਨ ${F(a)} − ${F(b)} = ${Fs(sub(a, b))} ਜੋੜਦਾ ਹੈ, ਇਸ ਲਈ ਸ਼ੁਰੂਆਤੀ ਦਿਨ = ${Fs(sub(S, base))} ÷ ${Fs(sub(a, b))} = ${F(k)}।`)] };
  },
  findUnknownPostThresholdRate: (p, c) => {
    const a = parse(p.initialRate), k = Number(p.thresholdDay), n = Number(p.days), S = parse(p.totalOutput), first = mul(a, fr(k)), b = div(sub(S, first), fr(n - k));
    return { answer: F(b), lines: [
      c.t(`First ${k} days: ${F(a)} × ${k} = ${F(first)}.`, `पहले ${k} दिन: ${F(a)} × ${k} = ${F(first)}।`, `ਪਹਿਲੇ ${k} ਦਿਨ: ${F(a)} × ${k} = ${F(first)}।`),
      c.t(`New rate = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}.`, `नई दर = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}।`, `ਨਵੀਂ ਦਰ = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}।`)] };
  },
  findPostThresholdRateChange: (p, c) => {
    const a = parse(p.initialRate), k = Number(p.thresholdDay), n = Number(p.days), S = parse(p.totalOutput), first = mul(a, fr(k)), b = div(sub(S, first), fr(n - k)), ch = sub(b, a);
    return { answer: F(absFr(ch)), lines: [
      c.t(`First ${k} days: ${F(a)} × ${k} = ${F(first)}.`, `पहले ${k} दिन: ${F(a)} × ${k} = ${F(first)}।`, `ਪਹਿਲੇ ${k} ਦਿਨ: ${F(a)} × ${k} = ${F(first)}।`),
      c.t(`New rate = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}.`, `नई दर = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}।`, `ਨਵੀਂ ਦਰ = (${F(S)} − ${F(first)}) ÷ ${n - k} = ${F(b)}।`),
      c.t(`Change = ${F(b)} − ${F(a)} = ${Fs(ch)} (${ch.n < 0 ? "a decrease" : "an increase"}).`, `बदलाव = ${F(b)} − ${F(a)} = ${Fs(ch)} (${ch.n < 0 ? "कमी" : "वृद्धि"})।`, `ਬਦਲਾਅ = ${F(b)} − ${F(a)} = ${Fs(ch)} (${ch.n < 0 ? "ਘਾਟਾ" : "ਵਾਧਾ"})।`)] };
  },
  findOutputWithVaryingCrewByDay: (p, c) => {
    const cr = frList(p.crewCounts), r = parse(p.perWorkerRate), xs = cr.map((x) => mul(x, r));
    return { answer: F(sum(xs)), lines: [
      c.t(`Workers present: ${cr.map(F).join(" + ")} = ${F(sum(cr))} worker-days.`, `उपस्थित कर्मचारी: ${cr.map(F).join(" + ")} = ${F(sum(cr))} कर्मचारी-दिन।`, `ਹਾਜ਼ਰ ਕਰਮਚਾਰੀ: ${cr.map(F).join(" + ")} = ${F(sum(cr))} ਕਰਮਚਾਰੀ-ਦਿਨ।`),
      c.t(`Output = ${F(sum(cr))} × ${F(r)} = ${F(sum(xs))}.`, `उत्पादन = ${F(sum(cr))} × ${F(r)} = ${F(sum(xs))}।`, `ਉਤਪਾਦਨ = ${F(sum(cr))} × ${F(r)} = ${F(sum(xs))}।`)] };
  },
  findCompletionTimeWithVaryingCrewByDay: (p, c) => {
    const cr = frList(p.crewCounts), r = parse(p.perWorkerRate), xs = cr.map((x) => mul(x, r));
    return seqFinish(xs, [`workers × ${F(r)}`, `कर्मचारी × ${F(r)}`, `ਕਰਮਚਾਰੀ × ${F(r)}`])(p, c);
  },
  findCompletionTimeFromExplicitRateTable: (p, c) => seqFinish(frList(p.explicitRates), ["from the table", "तालिका से", "ਸਾਰਣੀ ਤੋਂ"])(p, c),
  findCombinedVariableAgentOutput: (p, c) => {
    const n = Number(p.days), a = parse(p.initialRate), d = parse(p.dailyChange), b = parse(p.peerInitialRate), e = parse(p.peerDailyChange);
    const s1 = sum(apList(a, d, n)), s2 = sum(apList(b, e, n));
    return { answer: F(add(s1, s2)), lines: [apSumLine(c, a, d, n), apSumLine(c, b, e, n),
      c.t(`Together = ${F(s1)} + ${F(s2)} = ${F(add(s1, s2))}.`, `दोनों मिलकर = ${F(s1)} + ${F(s2)} = ${F(add(s1, s2))}।`, `ਦੋਵੇਂ ਮਿਲ ਕੇ = ${F(s1)} + ${F(s2)} = ${F(add(s1, s2))}।`)] };
  },
  findSignedNetVariableOutput: (p, c) => {
    const n = Number(p.days), a = sub(parse(p.initialRate), parse(p.negativeInitialRate)), d = sub(parse(p.dailyChange), parse(p.negativeDailyChange));
    return { answer: F(sum(apList(a, d, n))), lines: [
      c.t(`Net day 1 = ${F(parse(p.initialRate))} − ${F(parse(p.negativeInitialRate))} = ${F(a)}; net daily change = ${F(parse(p.dailyChange))} − ${F(parse(p.negativeDailyChange))} = ${Fs(d)}.`, `पहले दिन शुद्ध = ${F(parse(p.initialRate))} − ${F(parse(p.negativeInitialRate))} = ${F(a)}; शुद्ध दैनिक बदलाव = ${F(parse(p.dailyChange))} − ${F(parse(p.negativeDailyChange))} = ${Fs(d)}।`, `ਪਹਿਲੇ ਦਿਨ ਸ਼ੁੱਧ = ${F(parse(p.initialRate))} − ${F(parse(p.negativeInitialRate))} = ${F(a)}; ਸ਼ੁੱਧ ਰੋਜ਼ਾਨਾ ਬਦਲਾਅ = ${F(parse(p.dailyChange))} − ${F(parse(p.negativeDailyChange))} = ${Fs(d)}।`),
      apSumLine(c, a, d, n)] };
  },
  findRequiredDailyAdjustmentForDeadline: (p, c) => {
    const a = parse(p.initialRate), d = parse(p.dailyChange), n = Number(p.requiredDeadlineDays ?? p.days), T = parse(p.targetOutput), plan = sum(apList(a, d, n)), gap = sub(T, plan), x = div(gap, fr(n));
    return { answer: F(x), lines: [apSumLine(c, a, d, n),
      c.t(`Shortfall = ${F(T)} − ${F(plan)} = ${F(gap)}; spread over ${n} days: ${F(gap)} ÷ ${n} = ${F(x)} extra per day.`, `कमी = ${F(T)} − ${F(plan)} = ${F(gap)}; ${n} दिनों में बाँटें: ${F(gap)} ÷ ${n} = प्रति दिन ${F(x)} अतिरिक्त।`, `ਘਾਟ = ${F(T)} − ${F(plan)} = ${F(gap)}; ${n} ਦਿਨਾਂ ਵਿੱਚ ਵੰਡੋ: ${F(gap)} ÷ ${n} = ਪ੍ਰਤੀ ਦਿਨ ${F(x)} ਵਾਧੂ।`)] };
  },
};

/* ------------------------------------------------------------------------ */
/* TMW-CP-012: subgroup vs everyone, and one member's efficiency changing   */

function memberChange(p: Record<string, unknown>, c: Ctx) {
  const a = parse(p.efficiencyA), b = parse(p.efficiencyB), T = parse(p.originalCombinedTime), pct = parse(p.changePercent);
  const up = String(p.changeDirection) !== "DECREASE", f = up ? add(ONE, div(pct, HUNDRED)) : sub(ONE, div(pct, HUNDRED));
  const W = mul(add(a, b), T), a2 = mul(a, f), r2 = add(a2, b), T2 = div(W, r2);
  return { T, T2, lines: [
    c.t(`Work = (${F(a)} + ${F(b)}) × ${F(T)} = ${F(W)} units.`, `काम = (${F(a)} + ${F(b)}) × ${F(T)} = ${F(W)} इकाई।`, `ਕੰਮ = (${F(a)} + ${F(b)}) × ${F(T)} = ${F(W)} ਇਕਾਈਆਂ।`),
    c.t(`A's new efficiency = ${F(a)} × (1 ${up ? "+" : "−"} ${F(pct)}/100) = ${F(a2)}; together ${F(a2)} + ${F(b)} = ${F(r2)} per ${c.u1}.`, `A की नई दक्षता = ${F(a)} × (1 ${up ? "+" : "−"} ${F(pct)}/100) = ${F(a2)}; साथ में ${F(a2)} + ${F(b)} = ${F(r2)} प्रति ${c.u1}।`, `A ਦੀ ਨਵੀਂ ਕੁਸ਼ਲਤਾ = ${F(a)} × (1 ${up ? "+" : "−"} ${F(pct)}/100) = ${F(a2)}; ਇਕੱਠੇ ${F(a2)} + ${F(b)} = ${F(r2)} ਪ੍ਰਤੀ ${c.u1}।`),
    c.t(`New time = ${F(W)} ÷ ${F(r2)} = ${c.dur(T2)}.`, `नया समय = ${F(W)} ÷ ${F(r2)} = ${c.dur(T2)}।`, `ਨਵਾਂ ਸਮਾਂ = ${F(W)} ÷ ${F(r2)} = ${c.dur(T2)}।`)] };
}
const CP012_BUILDERS: Record<string, Builder> = {
  findExcludedIndividualTimeFromAllTogetherAndSubgroup: (p, c) => {
    const s = parse(p.subgroupTime), all = parse(p.allTogetherTime), L = lcmFr([s, all]), ra = div(L, all), rs0 = div(L, s), x = sub(ra, rs0);
    if (x.n <= 0) return null;
    const T = div(L, x);
    return { answer: c.dur(T), lines: [totalLine(c.t, [s, all], L),
      c.t(`Everyone together: ${F(L)} ÷ ${F(all)} = ${F(ra)} per ${c.u1}; the group without the last member: ${F(L)} ÷ ${F(s)} = ${F(rs0)} per ${c.u1}.`, `सभी मिलकर: ${F(L)} ÷ ${F(all)} = ${F(ra)} प्रति ${c.u1}; आखिरी सदस्य के बिना समूह: ${F(L)} ÷ ${F(s)} = ${F(rs0)} प्रति ${c.u1}।`, `ਸਾਰੇ ਮਿਲ ਕੇ: ${F(L)} ÷ ${F(all)} = ${F(ra)} ਪ੍ਰਤੀ ${c.u1}; ਆਖ਼ਰੀ ਮੈਂਬਰ ਤੋਂ ਬਿਨਾਂ ਸਮੂਹ: ${F(L)} ÷ ${F(s)} = ${F(rs0)} ਪ੍ਰਤੀ ${c.u1}।`),
      c.t(`The missing member does ${F(ra)} − ${F(rs0)} = ${F(x)} per ${c.u1}, so alone ${F(L)} ÷ ${F(x)} = ${c.dur(T)}.`, `बाकी सदस्य प्रति ${c.u1} ${F(ra)} − ${F(rs0)} = ${F(x)} करता है, इसलिए अकेले ${F(L)} ÷ ${F(x)} = ${c.dur(T)}।`, `ਬਾਕੀ ਮੈਂਬਰ ਪ੍ਰਤੀ ${c.u1} ${F(ra)} − ${F(rs0)} = ${F(x)} ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਇਕੱਲਾ ${F(L)} ÷ ${F(x)} = ${c.dur(T)}।`)] };
  },
  findNewCombinedTimeAfterMemberEfficiencyIncrease: (p, c) => { const m = memberChange(p, c); return { answer: c.dur(m.T2), lines: m.lines }; },
  findTimeSavedAfterMemberEfficiencyIncrease: (p, c) => {
    const m = memberChange(p, c), d = sub(m.T, m.T2);
    if (d.n <= 0) return null;
    return { answer: c.dur(d), lines: [...m.lines, c.t(`Time saved = ${F(m.T)} − ${F(m.T2)} = ${c.dur(d)}.`, `बचा समय = ${F(m.T)} − ${F(m.T2)} = ${c.dur(d)}।`, `ਬਚਿਆ ਸਮਾਂ = ${F(m.T)} − ${F(m.T2)} = ${c.dur(d)}।`)] };
  },
  findDelayAfterMemberEfficiencyDecrease: (p, c) => {
    const m = memberChange(p, c), d = sub(m.T2, m.T);
    if (d.n <= 0) return null;
    return { answer: c.dur(d), lines: [...m.lines, c.t(`Delay = ${F(m.T2)} − ${F(m.T)} = ${c.dur(d)}.`, `देरी = ${F(m.T2)} − ${F(m.T)} = ${c.dur(d)}।`, `ਦੇਰੀ = ${F(m.T2)} − ${F(m.T)} = ${c.dur(d)}।`)] };
  },
};

const ALL_BUILDERS: Record<string, Builder> = { ...BUILDERS, ...CP002_BUILDERS, ...CP003_BUILDERS, ...CP004_BUILDERS, ...CP005_BUILDERS, ...CP006_BUILDERS, ...CP007_BUILDERS, ...CP009_BUILDERS, ...CP010_BUILDERS, ...CP008_BUILDERS, ...CP011_BUILDERS, ...CP012_BUILDERS };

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
  const hourly = Array.isArray((params.context as { categories?: unknown } | undefined)?.categories)
    && ((params.context as { categories: { resourceTimeUnit?: string }[] }).categories).every((x) => String(x?.resourceTimeUnit ?? "").endsWith("hours"));
  const unitKey = String(params.timeUnit ?? (params.context as { timeUnit?: unknown } | undefined)?.timeUnit ?? (hourly ? "hour" : "day")) as UnitKey;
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
