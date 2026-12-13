/**
 * INT-001 wave 08 — common exam question types the chapter still lacked.
 *
 *  INT-QL-141 (CP-001)  Simple interest: "becomes m times in t years; when does it become k times?"
 *  INT-QL-142 (CP-001)  Simple interest: rate and time are numerically equal; find the rate
 *  INT-QL-143 (CP-006)  Simple interest: equal annual instalment that clears a debt due in n years
 *  INT-QL-144 (CP-003)  Compound interest: divide a sum between two people of different ages
 *                       so that both receive equal amounts at the same age
 *  INT-QL-145 (CP-003)  Compound interest: amounts after 2 and 4 years given; find the rate
 *  INT-QL-146 (CP-001)  Simple interest: divide a sum into three parts whose amounts after
 *                       consecutive numbers of years are equal; find the first part
 *
 * Every answer is a whole number of rupees, years or an exact rate. English,
 * Hindi and Punjabi are written separately. Fractions and powers in the
 * explanations are LaTeX inside $...$. A second, independent check
 * (`verifyInt001Wave08`) recomputes each answer without the builder's formula.
 */
import { createHash } from "node:crypto";

export const INT_001_WAVE08_VERSION = "INT-001-WAVE08-EXAM-GAPS-v1" as const;
export const INT_001_WAVE08_QL_IDS = Object.freeze([
  "INT-QL-141", "INT-QL-142", "INT-QL-143", "INT-QL-144", "INT-QL-145", "INT-QL-146",
] as const);
export const INT_001_WAVE08_QL_OWNER = Object.freeze({
  "INT-QL-141": "INT-CP-001",
  "INT-QL-142": "INT-CP-001",
  "INT-QL-143": "INT-CP-006",
  "INT-QL-144": "INT-CP-003",
  "INT-QL-145": "INT-CP-003",
  "INT-QL-146": "INT-CP-001",
} as const);
export const INT_001_WAVE08_LANGUAGES = Object.freeze(["en", "hi", "pa"] as const);
export type Int001Wave08QlId = (typeof INT_001_WAVE08_QL_IDS)[number];
export type Int001Wave08Language = (typeof INT_001_WAVE08_LANGUAGES)[number];

type L3 = Readonly<Record<Int001Wave08Language, string>>;
type Built = Readonly<{ stem: L3; options: L3[]; correct: number; steps: Readonly<Record<Int001Wave08Language, readonly string[]>>; state: Record<string, unknown> }>;

/* ------------------------------------------------------------------ helpers */
function stableSeed(text: string): number { return createHash("sha256").update(text).digest().readUInt32BE(0); }
function rng(seedText: string) {
  let a = stableSeed(seedText) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T,>(r: () => number, list: readonly T[]): T => list[Math.floor(r() * list.length)]!;
const between = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
function gcd(x: number, y: number): number { return y === 0 ? Math.abs(x) : gcd(y, x % y); }

function groupIndian(digits: string): string {
  if (digits.length <= 3) return digits;
  const tail = digits.slice(-3);
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/gu, ",");
  return `${head},${tail}`;
}
const inr = (n: number) => `₹${groupIndian(String(n))}`;
/** A whole number written for LaTeX, with Indian grouping that does not add math spacing. */
const tn = (n: number) => groupIndian(String(n)).replace(/,/gu, "{,}");
/** Exact decimal text of n / d when d has only the prime factors 2 and 5. */
function exactDecimal(n: number, d: number): string {
  const sign = n < 0 ? "-" : "";
  let num = BigInt(Math.abs(n));
  const den = BigInt(d);
  const whole = num / den;
  num %= den;
  let frac = "";
  for (let i = 0; i < 12 && num !== 0n; i += 1) { num *= 10n; frac += String(num / den); num %= den; }
  if (num !== 0n) throw new Error("INT wave08: value is not a terminating decimal.");
  return `${sign}${whole}${frac ? `.${frac}` : ""}`;
}

/** Put the right answer at a seeded position and keep four unique options. */
function arrange(r: () => number, correct: L3, wrong: L3[]): { options: L3[]; correct: number } {
  const seen = new Set([correct.en]);
  const distractors = wrong.filter((w) => !seen.has(w.en) && (seen.add(w.en), true)).slice(0, 3);
  if (distractors.length !== 3) throw new Error("INT wave08: could not build three unique distractors.");
  const at = Math.floor(r() * 4);
  const options = [...distractors];
  options.splice(at, 0, correct);
  return { options, correct: at };
}
const same = (t: string): L3 => ({ en: t, hi: t, pa: t });
const years = (n: number): L3 => ({ en: `${n} years`, hi: `${n} वर्ष`, pa: `${n} ਸਾਲ` });
const rupees = (n: number): L3 => same(inr(n));
const rate = (t: string): L3 => same(`${t}%`);
const positiveWholes = (values: number[], not: number) => values.filter((v) => Number.isInteger(v) && v > 0 && v !== not);
/** "3, 2, 1 and 0" in each language. */
function listOf(values: number[]): L3 {
  const head = values.slice(0, -1).join(", ");
  const last = values[values.length - 1]!;
  return { en: `${head} and ${last}`, hi: `${head} और ${last}`, pa: `${head} ਅਤੇ ${last}` };
}

/* ------------------------------------------------------------------ QL-141 */
function build141(r: () => number): Built {
  const m = pick(r, [2, 2, 2, 3, 3, 4]);
  const u = pick(r, [2, 3, 4, 5, 6, 8, 10]);
  const t = (m - 1) * u;
  const k = between(r, m + 1, Math.min(m + 4, 8));
  const answer = u * (k - 1);
  const pool = positiveWholes([u * k, (t * k) / m, t * (k - 1), t * (k - m), u * (k + 1), answer + t, u * (k - 2)], answer);
  const { options, correct } = arrange(r, years(answer), pool.map(years));
  const coef = (c: number) => (c === 1 ? "P" : `${c}P`);
  const grownEn = m === 2 ? "doubles itself" : `becomes ${m} times itself`;
  const grownHi = m === 2 ? "दुगुनी" : `${m} गुना`;
  const grownPa = m === 2 ? "ਦੁੱਗਣੀ" : `${m} ਗੁਣਾ`;
  const perUnit = m === 2
    ? {
      en: `So it takes ${t} years to earn interest equal to $P$.`,
      hi: `यानी $P$ के बराबर ब्याज बनने में ${t} वर्ष लगते हैं।`,
      pa: `ਯਾਨੀ $P$ ਦੇ ਬਰਾਬਰ ਵਿਆਜ ਬਣਨ ਵਿੱਚ ${t} ਸਾਲ ਲੱਗਦੇ ਹਨ।`,
    }
    : {
      en: `Interest of $${coef(m - 1)}$ takes ${t} years, so interest equal to $P$ takes $\\frac{${t}}{${m - 1}} = ${u}$ years.`,
      hi: `$${coef(m - 1)}$ ब्याज ${t} वर्ष में बनता है, इसलिए $P$ के बराबर ब्याज $\\frac{${t}}{${m - 1}} = ${u}$ वर्ष में बनता है।`,
      pa: `$${coef(m - 1)}$ ਵਿਆਜ ${t} ਸਾਲ ਵਿੱਚ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ $P$ ਦੇ ਬਰਾਬਰ ਵਿਆਜ $\\frac{${t}}{${m - 1}} = ${u}$ ਸਾਲ ਵਿੱਚ ਬਣਦਾ ਹੈ।`,
    };
  return {
    stem: {
      en: `At simple interest, a sum of money ${grownEn} in ${t} years. In how many years will it become ${k} times itself?`,
      hi: `साधारण ब्याज पर कोई राशि ${t} वर्ष में स्वयं की ${grownHi} हो जाती है। वह कितने वर्ष में स्वयं की ${k} गुना हो जाएगी?`,
      pa: `ਸਧਾਰਣ ਵਿਆਜ ਉੱਤੇ ਕੋਈ ਰਕਮ ${t} ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${grownPa} ਹੋ ਜਾਂਦੀ ਹੈ। ਉਹ ਕਿੰਨੇ ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${k} ਗੁਣਾ ਹੋ ਜਾਵੇਗੀ?`,
    },
    options, correct,
    steps: {
      en: [
        `Let the sum be $P$. In ${t} years it becomes $${m}P$, so the interest is $${m}P - P = ${coef(m - 1)}$.`,
        perUnit.en,
        `To become ${k} times, the interest needed is $${k}P - P = ${k - 1}P$. Time $= ${k - 1} \\times ${u} = ${answer}$ years.`,
        `So the sum becomes ${k} times itself in ${answer} years.`,
      ],
      hi: [
        `मान लीजिए राशि $P$ है। ${t} वर्ष में यह $${m}P$ हो जाती है, इसलिए ब्याज $= ${m}P - P = ${coef(m - 1)}$।`,
        perUnit.hi,
        `${k} गुना होने के लिए ब्याज $${k}P - P = ${k - 1}P$ चाहिए। समय $= ${k - 1} \\times ${u} = ${answer}$ वर्ष।`,
        `अतः राशि ${answer} वर्ष में स्वयं की ${k} गुना हो जाएगी।`,
      ],
      pa: [
        `ਮੰਨ ਲਓ ਰਕਮ $P$ ਹੈ। ${t} ਸਾਲ ਵਿੱਚ ਇਹ $${m}P$ ਹੋ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਵਿਆਜ $= ${m}P - P = ${coef(m - 1)}$।`,
        perUnit.pa,
        `${k} ਗੁਣਾ ਹੋਣ ਲਈ $${k}P - P = ${k - 1}P$ ਵਿਆਜ ਚਾਹੀਦਾ ਹੈ। ਸਮਾਂ $= ${k - 1} \\times ${u} = ${answer}$ ਸਾਲ।`,
        `ਇਸ ਲਈ ਰਕਮ ${answer} ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${k} ਗੁਣਾ ਹੋ ਜਾਵੇਗੀ।`,
      ],
    },
    state: { m, t, k, answer },
  };
}

/* ------------------------------------------------------------------ QL-142 */
const SUM_POOL_142 = Object.freeze([500, 800, 1000, 1200, 1500, 1600, 2000, 2400, 2500, 3000, 3600, 4000, 5000, 6000, 7500, 8000, 10000, 12000]);
function build142(r: () => number): Built {
  const P = pick(r, SUM_POOL_142);
  const rt = pick(r, [3, 4, 5, 6, 7, 8, 9, 10, 12]);
  const I = (P * rt * rt) / 100;
  const pool = positiveWholes([rt + 1, rt - 1, rt + 2, rt - 2, 2 * rt], rt).filter((v) => v >= 2);
  const { options, correct } = arrange(r, rate(String(rt)), pool.map((v) => rate(String(v))));
  const square = rt * rt;
  return {
    stem: {
      en: `A sum of ${inr(P)} is lent at simple interest. The rate of interest (in % per annum) and the time (in years) are numerically equal. If the interest is ${inr(I)}, find the rate of interest.`,
      hi: `${inr(P)} की राशि साधारण ब्याज पर उधार दी गई। वार्षिक ब्याज दर (प्रतिशत में) और समय (वर्षों में) संख्या में बराबर हैं। यदि ब्याज ${inr(I)} है, तो ब्याज दर ज्ञात कीजिए।`,
      pa: `${inr(P)} ਦੀ ਰਕਮ ਸਧਾਰਣ ਵਿਆਜ ਉੱਤੇ ਉਧਾਰ ਦਿੱਤੀ ਗਈ। ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ (ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ) ਅਤੇ ਸਮਾਂ (ਸਾਲਾਂ ਵਿੱਚ) ਅੰਕਾਂ ਵਿੱਚ ਬਰਾਬਰ ਹਨ। ਜੇ ਵਿਆਜ ${inr(I)} ਹੈ, ਤਾਂ ਵਿਆਜ ਦਰ ਕੱਢੋ।`,
    },
    options, correct,
    steps: {
      en: [
        `Let the rate be $r\\%$ per annum. Then the time is also $r$ years.`,
        `Simple interest $= \\frac{\\text{sum} \\times \\text{rate} \\times \\text{time}}{100}$, so $${tn(I)} = \\frac{${tn(P)} \\times r \\times r}{100}$.`,
        `$r^2 = \\frac{${tn(I)} \\times 100}{${tn(P)}} = ${square}$, so $r = \\sqrt{${square}} = ${rt}$.`,
        `So the rate is ${rt}% per annum (and the time is ${rt} years).`,
      ],
      hi: [
        `मान लीजिए दर $r\\%$ वार्षिक है। तब समय भी $r$ वर्ष है।`,
        `साधारण ब्याज = मूलधन × दर × समय ÷ 100, इसलिए $${tn(I)} = \\frac{${tn(P)} \\times r \\times r}{100}$।`,
        `$r^2 = \\frac{${tn(I)} \\times 100}{${tn(P)}} = ${square}$, इसलिए $r = \\sqrt{${square}} = ${rt}$।`,
        `अतः ब्याज दर ${rt}% वार्षिक है (और समय ${rt} वर्ष है)।`,
      ],
      pa: [
        `ਮੰਨ ਲਓ ਦਰ $r\\%$ ਸਾਲਾਨਾ ਹੈ। ਤਾਂ ਸਮਾਂ ਵੀ $r$ ਸਾਲ ਹੈ।`,
        `ਸਧਾਰਣ ਵਿਆਜ = ਮੂਲਧਨ × ਦਰ × ਸਮਾਂ ÷ 100, ਇਸ ਲਈ $${tn(I)} = \\frac{${tn(P)} \\times r \\times r}{100}$।`,
        `$r^2 = \\frac{${tn(I)} \\times 100}{${tn(P)}} = ${square}$, ਇਸ ਲਈ $r = \\sqrt{${square}} = ${rt}$।`,
        `ਇਸ ਲਈ ਵਿਆਜ ਦਰ ${rt}% ਸਾਲਾਨਾ ਹੈ (ਅਤੇ ਸਮਾਂ ${rt} ਸਾਲ ਹੈ)।`,
      ],
    },
    state: { principal: P, rate: rt, time: rt, interest: I },
  };
}

/* ------------------------------------------------------------------ QL-143 */
function build143(r: () => number): Built {
  const n = pick(r, [2, 3, 3, 4, 4, 5]);
  const rt = pick(r, [4, 5, 6, 8, 10, 12, 15]);
  const x = 100 * between(r, 5, 60);
  const S = (n * (n - 1)) / 2;
  const A = n * x + (x * rt * S) / 100;
  if (!Number.isInteger(A)) throw new Error("INT wave08: debt must be whole rupees.");
  const coef = exactDecimal(100 * n + rt * S, 100);
  const extra = exactDecimal(rt * S, 100);
  const naive = A / n;
  const wrongFormula = (A * 100) / (100 * n + (rt * n * (n + 1)) / 2);
  const pool = positiveWholes([naive, Math.round(wrongFormula), x + 100, x - 100, x + 200, x + 50], x);
  const { options, correct } = arrange(r, rupees(x), pool.map(rupees));
  const yearsLeft = Array.from({ length: n }, (_, i) => n - 1 - i);
  const list = listOf(yearsLeft);
  const sumText = yearsLeft.join(" + ");
  return {
    stem: {
      en: `What equal annual instalment will discharge a debt of ${inr(A)} due in ${n} years at ${rt}% per annum simple interest?`,
      hi: `${rt}% वार्षिक साधारण ब्याज पर ${n} वर्ष बाद देय ${inr(A)} का ऋण किस बराबर वार्षिक किस्त से चुकाया जाएगा?`,
      pa: `${rt}% ਸਾਲਾਨਾ ਸਧਾਰਣ ਵਿਆਜ ਉੱਤੇ ${n} ਸਾਲ ਬਾਅਦ ਦੇਣਯੋਗ ${inr(A)} ਦਾ ਕਰਜ਼ਾ ਕਿਸ ਬਰਾਬਰ ਸਾਲਾਨਾ ਕਿਸ਼ਤ ਨਾਲ ਚੁਕਾਇਆ ਜਾਵੇਗਾ?`,
    },
    options, correct,
    steps: {
      en: [
        `Let each instalment be $x$, paid at the end of every year. Each one earns simple interest from the day it is paid until the end of year ${n}, that is, for ${list.en} years.`,
        `Total value at the end of year ${n} $= ${n}x + \\frac{x \\times ${rt} \\times (${sumText})}{100} = ${n}x + ${extra}x = ${coef}x$.`,
        `This must equal the debt: $${coef}x = ${tn(A)}$, so $x = \\frac{${tn(A)}}{${coef}} = ${tn(x)}$.`,
        `So each annual instalment is ${inr(x)}.`,
      ],
      hi: [
        `मान लीजिए हर किस्त $x$ है, जो हर वर्ष के अंत में दी जाती है। हर किस्त पर देने के दिन से ${n}वें वर्ष के अंत तक साधारण ब्याज लगता है, यानी क्रमशः ${list.hi} वर्ष।`,
        `${n}वें वर्ष के अंत में कुल मूल्य $= ${n}x + \\frac{x \\times ${rt} \\times (${sumText})}{100} = ${n}x + ${extra}x = ${coef}x$।`,
        `यह ऋण के बराबर है: $${coef}x = ${tn(A)}$, इसलिए $x = \\frac{${tn(A)}}{${coef}} = ${tn(x)}$।`,
        `अतः हर वार्षिक किस्त ${inr(x)} है।`,
      ],
      pa: [
        `ਮੰਨ ਲਓ ਹਰ ਕਿਸ਼ਤ $x$ ਹੈ, ਜੋ ਹਰ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਹਰ ਕਿਸ਼ਤ ਉੱਤੇ ਦੇਣ ਵਾਲੇ ਦਿਨ ਤੋਂ ${n}ਵੇਂ ਸਾਲ ਦੇ ਅੰਤ ਤੱਕ ਸਧਾਰਣ ਵਿਆਜ ਲੱਗਦਾ ਹੈ, ਯਾਨੀ ਕ੍ਰਮਵਾਰ ${list.pa} ਸਾਲ।`,
        `${n}ਵੇਂ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਕੁੱਲ ਮੁੱਲ $= ${n}x + \\frac{x \\times ${rt} \\times (${sumText})}{100} = ${n}x + ${extra}x = ${coef}x$।`,
        `ਇਹ ਕਰਜ਼ੇ ਦੇ ਬਰਾਬਰ ਹੈ: $${coef}x = ${tn(A)}$, ਇਸ ਲਈ $x = \\frac{${tn(A)}}{${coef}} = ${tn(x)}$।`,
        `ਇਸ ਲਈ ਹਰ ਸਾਲਾਨਾ ਕਿਸ਼ਤ ${inr(x)} ਹੈ।`,
      ],
    },
    state: { debt: A, years: n, rate: rt, instalment: x },
  };
}

/* ------------------------------------------------------------------ QL-144 */
const NAMES = Object.freeze([
  { en: "Aman", hi: "अमन", pa: "ਅਮਨ" },
  { en: "Riya", hi: "रिया", pa: "ਰੀਆ" },
  { en: "Kabir", hi: "कबीर", pa: "ਕਬੀਰ" },
  { en: "Meera", hi: "मीरा", pa: "ਮੀਰਾ" },
  { en: "Arjun", hi: "अर्जुन", pa: "ਅਰਜੁਨ" },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ" },
  { en: "Ishaan", hi: "ईशान", pa: "ਈਸ਼ਾਨ" },
  { en: "Tara", hi: "तारा", pa: "ਤਾਰਾ" },
]);
/** Annual rate and 1 + rate/100 as a reduced fraction. */
const CI_RATES = Object.freeze([
  { rt: "4", num: 26, den: 25 }, { rt: "5", num: 21, den: 20 }, { rt: "10", num: 11, den: 10 },
  { rt: "20", num: 6, den: 5 }, { rt: "25", num: 5, den: 4 }, { rt: "12.5", num: 9, den: 8 },
]);
function build144(r: () => number): Built {
  const { rt, num, den } = pick(r, CI_RATES);
  const d = pick(r, [1, 2, 2]);
  const youngAge = between(r, 11, 15);
  const oldAge = youngAge + d;
  const target = pick(r, [18, 20, 21]);
  const dOld = target - oldAge;
  const dYoung = target - youngAge;
  const a = num ** d;
  const b = den ** d;
  const unit = a + b;
  const k = between(r, Math.max(1, Math.ceil(1000 / unit)), Math.max(1, Math.floor(60000 / unit)));
  const T = unit * k;
  const share = a * k;
  const other = b * k;
  const i = Math.floor(r() * NAMES.length);
  const older = NAMES[i]!;
  const younger = NAMES[(i + 1 + Math.floor(r() * (NAMES.length - 1))) % NAMES.length]!;
  const altD = d === 1 ? 2 : 1;
  const altShare = Math.round((T * num ** altD) / (num ** altD + den ** altD));
  const pool = positiveWholes([other, Math.round(T / 2), altShare, share + k, share - k], share);
  const { options, correct } = arrange(r, rupees(share), pool.map(rupees));
  const g = `\\left(1 + \\frac{${rt}}{100}\\right)`;
  const ratioTex = d === 1 ? `\\frac{${num}}{${den}} : 1` : `\\left(\\frac{${num}}{${den}}\\right)^{${d}} : 1`;
  const yrsEn = (n: number) => (n === 1 ? "1 year" : `${n} years`);
  const powOf = (n: number) => (n === 1 ? g : `${g}^{${n}}`);
  const moreEn = d === 1 ? "1 more year" : `${d} more years`;
  return {
    stem: {
      en: `${inr(T)} is to be divided between ${older.en}, aged ${oldAge} years, and ${younger.en}, aged ${youngAge} years, so that their shares, invested at ${rt}% per annum compound interest (compounded annually), give both of them equal amounts when each turns ${target}. Find ${older.en}'s share.`,
      hi: `${inr(T)} को ${older.hi} (आयु ${oldAge} वर्ष) और ${younger.hi} (आयु ${youngAge} वर्ष) में इस प्रकार बाँटिए कि उनके हिस्से ${rt}% वार्षिक चक्रवृद्धि ब्याज पर लगाने से ${target} वर्ष की आयु होने पर दोनों को बराबर राशि मिले। ${older.hi} का हिस्सा ज्ञात कीजिए।`,
      pa: `${inr(T)} ਨੂੰ ${older.pa} (ਉਮਰ ${oldAge} ਸਾਲ) ਅਤੇ ${younger.pa} (ਉਮਰ ${youngAge} ਸਾਲ) ਵਿੱਚ ਇਸ ਤਰ੍ਹਾਂ ਵੰਡੋ ਕਿ ਉਹਨਾਂ ਦੇ ਹਿੱਸੇ ${rt}% ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਵਿਆਜ (ਸਾਲਾਨਾ ਜੋੜ) ਉੱਤੇ ਲਾਉਣ ਨਾਲ ${target} ਸਾਲ ਦੀ ਉਮਰ ਹੋਣ ਤੇ ਦੋਵਾਂ ਨੂੰ ਬਰਾਬਰ ਰਕਮ ਮਿਲੇ। ${older.pa} ਦਾ ਹਿੱਸਾ ਕੱਢੋ।`,
    },
    options, correct,
    steps: {
      en: [
        `${older.en} turns ${target} after ${yrsEn(dOld)} and ${younger.en} after ${yrsEn(dYoung)}, so ${younger.en}'s share grows for ${moreEn}.`,
        `For equal amounts: ${older.en}'s share $\\times ${powOf(dOld)}$ = ${younger.en}'s share $\\times ${powOf(dYoung)}$.`,
        `Here $1 + \\frac{${rt}}{100} = \\frac{${num}}{${den}}$, so ${older.en}'s share : ${younger.en}'s share $= ${ratioTex} = ${a} : ${b}$.`,
        `${older.en}'s share $= \\frac{${a}}{${a} + ${b}} \\times ${tn(T)} = ${tn(share)}$.`,
        `So ${older.en}'s share is ${inr(share)}.`,
      ],
      hi: [
        `${older.hi} की आयु ${dOld} वर्ष बाद और ${younger.hi} की आयु ${dYoung} वर्ष बाद ${target} वर्ष होगी, इसलिए ${younger.hi} का हिस्सा ${d} वर्ष अधिक बढ़ता है।`,
        `बराबर राशि के लिए: ${older.hi} का हिस्सा $\\times ${powOf(dOld)}$ = ${younger.hi} का हिस्सा $\\times ${powOf(dYoung)}$।`,
        `यहाँ $1 + \\frac{${rt}}{100} = \\frac{${num}}{${den}}$, इसलिए ${older.hi} का हिस्सा : ${younger.hi} का हिस्सा $= ${ratioTex} = ${a} : ${b}$।`,
        `${older.hi} का हिस्सा $= \\frac{${a}}{${a} + ${b}} \\times ${tn(T)} = ${tn(share)}$।`,
        `अतः ${older.hi} का हिस्सा ${inr(share)} है।`,
      ],
      pa: [
        `${older.pa} ਦੀ ਉਮਰ ${dOld} ਸਾਲ ਬਾਅਦ ਅਤੇ ${younger.pa} ਦੀ ਉਮਰ ${dYoung} ਸਾਲ ਬਾਅਦ ${target} ਸਾਲ ਹੋਵੇਗੀ, ਇਸ ਲਈ ${younger.pa} ਦਾ ਹਿੱਸਾ ${d} ਸਾਲ ਵੱਧ ਵਧਦਾ ਹੈ।`,
        `ਬਰਾਬਰ ਰਕਮ ਲਈ: ${older.pa} ਦਾ ਹਿੱਸਾ $\\times ${powOf(dOld)}$ = ${younger.pa} ਦਾ ਹਿੱਸਾ $\\times ${powOf(dYoung)}$।`,
        `ਇੱਥੇ $1 + \\frac{${rt}}{100} = \\frac{${num}}{${den}}$, ਇਸ ਲਈ ${older.pa} ਦਾ ਹਿੱਸਾ : ${younger.pa} ਦਾ ਹਿੱਸਾ $= ${ratioTex} = ${a} : ${b}$।`,
        `${older.pa} ਦਾ ਹਿੱਸਾ $= \\frac{${a}}{${a} + ${b}} \\times ${tn(T)} = ${tn(share)}$।`,
        `ਇਸ ਲਈ ${older.pa} ਦਾ ਹਿੱਸਾ ${inr(share)} ਹੈ।`,
      ],
    },
    state: { total: T, rate: Number(rt), oldAge, youngAge, target, share, other },
  };
}

/* ------------------------------------------------------------------ QL-145 */
const CI_RATES_145 = Object.freeze([
  { rt: "5", num: 21, den: 20 }, { rt: "10", num: 11, den: 10 }, { rt: "12.5", num: 9, den: 8 },
  { rt: "20", num: 6, den: 5 }, { rt: "25", num: 5, den: 4 },
]);
function build145(r: () => number): Built {
  const choice = pick(r, CI_RATES_145);
  const { rt, num, den } = choice;
  const unit = den ** 4;
  const k = between(r, Math.max(1, Math.ceil(5000 / unit)), Math.max(1, Math.floor(400000 / unit)));
  const P = unit * k;
  const A2 = (P / den ** 2) * num ** 2;
  const A4 = (P / den ** 4) * num ** 4;
  const twoYearRise = exactDecimal((num * num - den * den) * 100, den * den);
  const others = CI_RATES_145.filter((c) => c.rt !== rt).map((c) => c.rt);
  const { options, correct } = arrange(r, rate(rt), [rate(twoYearRise), ...others.map(rate)]);
  const g = gcd(A4, A2);
  return {
    stem: {
      en: `A sum of money at compound interest (compounded annually) amounts to ${inr(A2)} in 2 years and to ${inr(A4)} in 4 years. Find the rate of interest per annum.`,
      hi: `वार्षिक चक्रवृद्धि ब्याज पर कोई राशि 2 वर्ष में ${inr(A2)} और 4 वर्ष में ${inr(A4)} हो जाती है। वार्षिक ब्याज दर ज्ञात कीजिए।`,
      pa: `ਮਿਸ਼ਰਤ ਵਿਆਜ (ਸਾਲਾਨਾ ਜੋੜ) ਉੱਤੇ ਕੋਈ ਰਕਮ 2 ਸਾਲ ਵਿੱਚ ${inr(A2)} ਅਤੇ 4 ਸਾਲ ਵਿੱਚ ${inr(A4)} ਹੋ ਜਾਂਦੀ ਹੈ। ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕੱਢੋ।`,
    },
    options, correct,
    steps: {
      en: [
        `From the end of year 2 to the end of year 4, the amount grows for 2 more years, so $${tn(A4)} = ${tn(A2)} \\times \\left(1 + \\frac{r}{100}\\right)^2$.`,
        `$\\left(1 + \\frac{r}{100}\\right)^2 = \\frac{${tn(A4)}}{${tn(A2)}} = \\frac{${A4 / g}}{${A2 / g}}$.`,
        `Taking the square root, $1 + \\frac{r}{100} = \\frac{${num}}{${den}}$, so $\\frac{r}{100} = \\frac{${num - den}}{${den}}$ and $r = ${rt}$.`,
        `So the rate is ${rt}% per annum.`,
      ],
      hi: [
        `दूसरे वर्ष के अंत से चौथे वर्ष के अंत तक राशि 2 वर्ष और बढ़ती है, इसलिए $${tn(A4)} = ${tn(A2)} \\times \\left(1 + \\frac{r}{100}\\right)^2$।`,
        `$\\left(1 + \\frac{r}{100}\\right)^2 = \\frac{${tn(A4)}}{${tn(A2)}} = \\frac{${A4 / g}}{${A2 / g}}$।`,
        `वर्गमूल लेने पर $1 + \\frac{r}{100} = \\frac{${num}}{${den}}$, इसलिए $\\frac{r}{100} = \\frac{${num - den}}{${den}}$ और $r = ${rt}$।`,
        `अतः वार्षिक ब्याज दर ${rt}% है।`,
      ],
      pa: [
        `ਦੂਜੇ ਸਾਲ ਦੇ ਅੰਤ ਤੋਂ ਚੌਥੇ ਸਾਲ ਦੇ ਅੰਤ ਤੱਕ ਰਕਮ 2 ਸਾਲ ਹੋਰ ਵਧਦੀ ਹੈ, ਇਸ ਲਈ $${tn(A4)} = ${tn(A2)} \\times \\left(1 + \\frac{r}{100}\\right)^2$।`,
        `$\\left(1 + \\frac{r}{100}\\right)^2 = \\frac{${tn(A4)}}{${tn(A2)}} = \\frac{${A4 / g}}{${A2 / g}}$।`,
        `ਵਰਗਮੂਲ ਲੈਣ ਤੇ $1 + \\frac{r}{100} = \\frac{${num}}{${den}}$, ਇਸ ਲਈ $\\frac{r}{100} = \\frac{${num - den}}{${den}}$ ਅਤੇ $r = ${rt}$।`,
        `ਇਸ ਲਈ ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ${rt}% ਹੈ।`,
      ],
    },
    state: { rate: Number(rt), principal: P, A2, A4 },
  };
}

/* ------------------------------------------------------------------ QL-146 */
function build146(r: () => number): Built {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const rt = pick(r, [4, 5, 6, 8, 10]);
    const t1 = pick(r, [1, 2, 3]);
    const ts = [t1, t1 + 1, t1 + 2] as const;
    const [a1, a2, a3] = ts.map((t) => 100 + rt * t) as [number, number, number];
    const raw = [a2 * a3, a1 * a3, a1 * a2] as const;
    const g = gcd(gcd(raw[0], raw[1]), raw[2]);
    const [p1, p2, p3] = raw.map((v) => v / g) as [number, number, number];
    const S = p1 + p2 + p3;
    const kMax = Math.floor(100000 / S);
    if (kMax < 1) continue;
    const k = between(r, Math.max(1, Math.ceil(1000 / S)), kMax);
    const T = S * k;
    const answer = p1 * k;
    const pool = positiveWholes([p2 * k, p3 * k, Math.round(T / 3), Math.round((T * a3) / (a1 + a2 + a3))], answer);
    if (new Set(pool).size < 3) continue;
    const { options, correct } = arrange(r, rupees(answer), pool.map(rupees));
    const ratioRaw = `${tn(raw[0])} : ${tn(raw[1])} : ${tn(raw[2])}`;
    const simplify = g === 1 ? `$${ratioRaw}$` : `$${ratioRaw} = ${p1} : ${p2} : ${p3}$`;
    return {
      stem: {
        en: `Divide ${inr(T)} into three parts such that, at ${rt}% per annum simple interest, the amounts of the parts after ${ts[0]}, ${ts[1]} and ${ts[2]} years respectively are equal. Find the first part.`,
        hi: `${inr(T)} को तीन भागों में इस प्रकार बाँटिए कि ${rt}% वार्षिक साधारण ब्याज पर क्रमशः ${ts[0]}, ${ts[1]} और ${ts[2]} वर्ष बाद तीनों भागों की कुल राशि (मूलधन + ब्याज) बराबर हो। पहला भाग ज्ञात कीजिए।`,
        pa: `${inr(T)} ਨੂੰ ਤਿੰਨ ਹਿੱਸਿਆਂ ਵਿੱਚ ਇਸ ਤਰ੍ਹਾਂ ਵੰਡੋ ਕਿ ${rt}% ਸਾਲਾਨਾ ਸਧਾਰਣ ਵਿਆਜ ਉੱਤੇ ਕ੍ਰਮਵਾਰ ${ts[0]}, ${ts[1]} ਅਤੇ ${ts[2]} ਸਾਲ ਬਾਅਦ ਤਿੰਨਾਂ ਹਿੱਸਿਆਂ ਦੀ ਕੁੱਲ ਰਕਮ (ਮੂਲਧਨ + ਵਿਆਜ) ਬਰਾਬਰ ਹੋਵੇ। ਪਹਿਲਾ ਹਿੱਸਾ ਕੱਢੋ।`,
      },
      options, correct,
      steps: {
        en: [
          `At ${rt}% simple interest, ₹100 becomes ₹${a1} in ${ts[0]} years, ₹${a2} in ${ts[1]} years and ₹${a3} in ${ts[2]} years.`,
          `For the three amounts to be equal, the parts must be in the ratio $\\frac{1}{${a1}} : \\frac{1}{${a2}} : \\frac{1}{${a3}}$.`,
          `Multiplying each term by $${a1} \\times ${a2} \\times ${a3}$ gives ${simplify}.`,
          `First part $= \\frac{${p1}}{${p1} + ${p2} + ${p3}} \\times ${tn(T)} = \\frac{${p1}}{${S}} \\times ${tn(T)} = ${tn(answer)}$.`,
          `So the first part is ${inr(answer)}.`,
        ],
        hi: [
          `${rt}% साधारण ब्याज पर ₹100, ${ts[0]} वर्ष में ₹${a1}, ${ts[1]} वर्ष में ₹${a2} और ${ts[2]} वर्ष में ₹${a3} हो जाते हैं।`,
          `तीनों कुल राशियाँ बराबर हों, इसके लिए भागों का अनुपात $\\frac{1}{${a1}} : \\frac{1}{${a2}} : \\frac{1}{${a3}}$ होना चाहिए।`,
          `हर पद को $${a1} \\times ${a2} \\times ${a3}$ से गुणा करने पर ${simplify} मिलता है।`,
          `पहला भाग $= \\frac{${p1}}{${p1} + ${p2} + ${p3}} \\times ${tn(T)} = \\frac{${p1}}{${S}} \\times ${tn(T)} = ${tn(answer)}$।`,
          `अतः पहला भाग ${inr(answer)} है।`,
        ],
        pa: [
          `${rt}% ਸਧਾਰਣ ਵਿਆਜ ਉੱਤੇ ₹100, ${ts[0]} ਸਾਲ ਵਿੱਚ ₹${a1}, ${ts[1]} ਸਾਲ ਵਿੱਚ ₹${a2} ਅਤੇ ${ts[2]} ਸਾਲ ਵਿੱਚ ₹${a3} ਹੋ ਜਾਂਦੇ ਹਨ।`,
          `ਤਿੰਨੇ ਕੁੱਲ ਰਕਮਾਂ ਬਰਾਬਰ ਹੋਣ, ਇਸ ਲਈ ਹਿੱਸਿਆਂ ਦਾ ਅਨੁਪਾਤ $\\frac{1}{${a1}} : \\frac{1}{${a2}} : \\frac{1}{${a3}}$ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
          `ਹਰ ਪਦ ਨੂੰ $${a1} \\times ${a2} \\times ${a3}$ ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ ${simplify} ਮਿਲਦਾ ਹੈ।`,
          `ਪਹਿਲਾ ਹਿੱਸਾ $= \\frac{${p1}}{${p1} + ${p2} + ${p3}} \\times ${tn(T)} = \\frac{${p1}}{${S}} \\times ${tn(T)} = ${tn(answer)}$।`,
          `ਇਸ ਲਈ ਪਹਿਲਾ ਹਿੱਸਾ ${inr(answer)} ਹੈ।`,
        ],
      },
      state: { total: T, rate: rt, times: ts, parts: [p1 * k, p2 * k, p3 * k], answer },
    };
  }
  throw new Error("INT wave08: could not build a three-part division.");
}

const BUILDERS: Readonly<Record<Int001Wave08QlId, (r: () => number) => Built>> = Object.freeze({
  "INT-QL-141": build141, "INT-QL-142": build142, "INT-QL-143": build143,
  "INT-QL-144": build144, "INT-QL-145": build145, "INT-QL-146": build146,
});

export function isInt001Wave08Ql(value: string): value is Int001Wave08QlId {
  return (INT_001_WAVE08_QL_IDS as readonly string[]).includes(value);
}

export function generateInt001Wave08FrozenQuestion(qlId: Int001Wave08QlId, itemSeed: string, language: Int001Wave08Language) {
  const built = BUILDERS[qlId](rng(`${INT_001_WAVE08_VERSION}:${qlId}:${itemSeed}`));
  const fingerprint = createHash("sha256").update(JSON.stringify({ qlId, state: built.state })).digest("hex").slice(0, 16);
  return Object.freeze({
    qlId,
    language,
    stem: built.stem[language],
    options: Object.freeze(built.options.map((option) => option[language])),
    correctIndex: built.correct,
    explanation: Object.freeze({ steps: Object.freeze([...built.steps[language]]) }),
    mathematicalState: built.state,
    sourcePrototypeId: `${INT_001_WAVE08_VERSION}:${qlId}`,
    mathematicalFingerprint: fingerprint,
    lifecycle: Object.freeze({
      learnerContentFrozen: true,
      questionStudioDiscoverable: true,
      questionBankWritable: false,
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
    }),
  });
}

/** Independent check: rebuild each answer by simulation or search, never by the builder's own formula. */
export function verifyInt001Wave08(qlId: Int001Wave08QlId, itemSeed: string): void {
  const q: any = generateInt001Wave08FrozenQuestion(qlId, itemSeed, "en");
  const s: any = q.mathematicalState;
  const picked = q.options[q.correctIndex] as string;
  const fail = (why: string) => { throw new Error(`${qlId}/${itemSeed}: ${why}`); };
  const close = (x: number, y: number) => Math.abs(x - y) < 1e-6;
  if (new Set(q.options).size !== 4) fail("options are not unique");
  if (qlId === "INT-QL-141") {
    // Sum 1: find the yearly rate from the given doubling, then step year by year.
    const yearly = (s.m - 1) / s.t;
    let value = 1;
    let years = 0;
    while (value < s.k - 1e-9 && years < 500) { value += yearly; years += 1; }
    if (!close(value, s.k) || picked !== `${years} years`) fail("time to k times mismatch");
  } else if (qlId === "INT-QL-142") {
    const found: number[] = [];
    for (let rt = 1; rt <= 40; rt += 1) if (close((s.principal * rt * rt) / 100, s.interest)) found.push(rt);
    if (found.length !== 1 || picked !== `${found[0]}%`) fail("rate equal to time mismatch");
  } else if (qlId === "INT-QL-143") {
    // Search the instalment that clears the debt by simulating each payment's interest to the due date.
    let found = -1;
    for (let x = 1; x <= s.debt; x += 1) {
      let total = 0;
      for (let paidAt = 1; paidAt <= s.years; paidAt += 1) total += x + (x * s.rate * (s.years - paidAt)) / 100;
      if (close(total, s.debt)) { found = x; break; }
    }
    if (found < 0 || picked !== inr(found)) fail("instalment mismatch");
  } else if (qlId === "INT-QL-144") {
    const grow = (p: number, n: number) => { let v = p; for (let i = 0; i < n; i += 1) v *= 1 + s.rate / 100; return v; };
    if (s.share + s.other !== s.total) fail("shares do not add up");
    if (!close(grow(s.share, s.target - s.oldAge) / grow(s.other, s.target - s.youngAge), 1)) fail("amounts not equal");
    if (picked !== inr(s.share)) fail("share answer mismatch");
  } else if (qlId === "INT-QL-145") {
    const found: number[] = [];
    for (let tenth = 1; tenth <= 1000; tenth += 1) {
      const rt = tenth / 10;
      const f = 1 + rt / 100;
      if (Math.abs((s.A2 * f * f) / s.A4 - 1) < 1e-9) found.push(rt);
    }
    if (found.length !== 1 || picked !== `${found[0]}%`) fail("rate from 2 and 4 year amounts mismatch");
    const f = 1 + found[0]! / 100;
    if (!close(s.principal * f * f, s.A2)) fail("principal does not give the 2-year amount");
  } else if (qlId === "INT-QL-146") {
    const parts = s.parts as number[];
    if (parts.reduce((a, b) => a + b, 0) !== s.total) fail("parts do not add up");
    const amounts = parts.map((p, i) => p + (p * s.rate * (s.times as number[])[i]!) / 100);
    if (!amounts.every((v) => close(v, amounts[0]!))) fail("amounts not equal");
    if (picked !== inr(parts[0]!)) fail("first part mismatch");
  }
}

/* ------------------------------------------------------------------ Question Studio batch */
export function listInt001Wave08QuestionStudioPackages() {
  return [Object.freeze({
    id: "INT-001", packageId: "INT-001", type: "quant-v4", section: "Quant", domain: "quant",
    subject: "Quantitative Aptitude", topic: "Arithmetic", subtopic: "Interest",
    name: "INT-001 Interest — Exam gaps: multiples, rate equals time, instalments, divisions",
    generationDomain: "quant-v4", cpIds: Object.freeze(["INT-CP-001", "INT-CP-003", "INT-CP-006"] as const),
    permanentQlCount: INT_001_WAVE08_QL_IDS.length, permanentQlIds: INT_001_WAVE08_QL_IDS,
    supportedLanguages: INT_001_WAVE08_LANGUAGES, enabled: true, runtimeMode: "QUESTION_STUDIO_ACTIVE",
    questionStudioDiscoverable: true, questionBankWritable: false, testEligible: false,
    mockTestEligible: false, publiclyPublishable: false, automaticStudentPublication: false,
    integrationVersion: INT_001_WAVE08_VERSION,
  })];
}

export async function generateInt001Wave08QuestionStudioBatch(request: Readonly<{ qlId?: string; questionLanguageId?: string; language?: string; seed?: string; count?: number }> = {}) {
  const language = String(request.language ?? "en") as Int001Wave08Language;
  if (!(INT_001_WAVE08_LANGUAGES as readonly string[]).includes(language)) throw new Error(`Unsupported language ${language}`);
  const explicit = String(request.qlId ?? request.questionLanguageId ?? "");
  if (explicit && !isInt001Wave08Ql(explicit)) throw new Error(`Unsupported Wave08 Interest QL ${explicit}`);
  const pool: Int001Wave08QlId[] = explicit ? [explicit as Int001Wave08QlId] : [...INT_001_WAVE08_QL_IDS];
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const batchSeed = request.seed?.trim() || `question-studio:INT-001:WAVE08:${language}`;
  const offset = stableSeed(`${batchSeed}:offset`) % pool.length;
  const questions: any[] = [];
  for (let index = 0; index < count; index += 1) {
    const qlId = pool[(offset + index) % pool.length]!;
    const itemSeed = `${batchSeed}:${qlId}:${index}`;
    verifyInt001Wave08(qlId, itemSeed);
    const source: any = generateInt001Wave08FrozenQuestion(qlId, itemSeed, language);
    const options = (source.options as readonly unknown[]).map((option) => String(option ?? ""));
    const correctIndex = Number(source.correctIndex);
    const answer = options[correctIndex]!;
    const owner = INT_001_WAVE08_QL_OWNER[qlId];
    questions.push(Object.freeze({
      text: String(source.stem), stem: String(source.stem),
      options: Object.freeze(options), correct: correctIndex, correctIndex, answer,
      canonicalAnswer: Object.freeze({ kind: "symbolic", value: answer, display: answer, rendered: answer, rounding: "exact" }),
      explanation: (source.explanation.steps as readonly string[]).join("\n\n"),
      packageExplanation: Object.freeze({ lines: Object.freeze([...(source.explanation.steps as readonly string[])]) }),
      difficulty: "Medium", difficultyLabel: "Medium", patternId: "INT-001",
      section: "Quant", topic: "Arithmetic", subtopic: "Interest", generationBackend: "quant-v4", packageId: "INT-001",
      canonicalProblemId: owner, questionLanguageId: qlId, qlId,
      questionId: `INT-W08-${qlId.slice(-3)}-${language.toUpperCase()}-${stableSeed(itemSeed).toString(16)}`,
      seed: itemSeed, language,
      locale: language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN",
      runtimeMode: "QUESTION_STUDIO_ACTIVE", reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      questionStudioDiscoverable: true, questionBankStatus: "NOT_STORED", questionBankWritable: false,
      testEligibility: "INELIGIBLE", testEligible: false, mockTestEligible: false,
      publiclyPublishable: false, automaticStudentPublication: false,
      integrationAuthority: INT_001_WAVE08_VERSION,
      validation: Object.freeze({ ok: true, valid: true, errors: Object.freeze([] as string[]) }),
      proceduralLogic: source.mathematicalState, logic: source.mathematicalState,
      traceability: Object.freeze({ permanentQlId: qlId, sourcePrototypeId: source.sourcePrototypeId, mathematicalFingerprint: source.mathematicalFingerprint }),
    }));
  }
  const result = Object.freeze({ ok: true, packageId: "INT-001", language, count, integrationVersion: INT_001_WAVE08_VERSION, questions: Object.freeze(questions) });
  JSON.stringify(result);
  return result;
}
