/**
 * INT-001 wave 07 — question types that real exams ask but the chapter lacked.
 *
 *  INT-QL-135 (CP-003)  Compound interest: "becomes m times in n years; when does it become m^k times?"
 *  INT-QL-136 (CP-003)  Compound interest: "becomes M times in n years; find the rate"
 *  INT-QL-137 (CP-003)  Compound interest: amounts at the end of year 2 and year 3 given; find the rate
 *  INT-QL-138 (CP-003)  Compound interest: amounts at the end of year 2 and year 3 given; find the sum
 *  INT-QL-139 (CP-001)  Simple interest chain: P gives Q, Q gives R; which relation holds?
 *  INT-QL-140 (CP-001)  Simple interest chain: P gives Q, Q gives R; find R
 *
 * Every number is exact (integers only). English, Hindi and Punjabi are written
 * independently, not translated word for word. A second, independent check
 * (`verifyInt001Wave07`) recomputes each answer by brute force.
 */
import { createHash } from "node:crypto";

export const INT_001_WAVE07_VERSION = "INT-001-WAVE07-GROWTH-MULTIPLES-v1" as const;
export const INT_001_WAVE07_QL_IDS = Object.freeze([
  "INT-QL-135", "INT-QL-136", "INT-QL-137", "INT-QL-138", "INT-QL-139", "INT-QL-140",
] as const);
export const INT_001_WAVE07_QL_OWNER = Object.freeze({
  "INT-QL-135": "INT-CP-003",
  "INT-QL-136": "INT-CP-003",
  "INT-QL-137": "INT-CP-003",
  "INT-QL-138": "INT-CP-003",
  "INT-QL-139": "INT-CP-001",
  "INT-QL-140": "INT-CP-001",
} as const);
export const INT_001_WAVE07_LANGUAGES = Object.freeze(["en", "hi", "pa"] as const);
export type Int001Wave07QlId = (typeof INT_001_WAVE07_QL_IDS)[number];
export type Int001Wave07Language = (typeof INT_001_WAVE07_LANGUAGES)[number];

type L3 = Readonly<Record<Int001Wave07Language, string>>;
type Built = Readonly<{ stem: L3; options: L3[]; correct: number; steps: Readonly<Record<Int001Wave07Language, readonly string[]>>; state: Record<string, unknown> }>;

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

function groupIndian(digits: string): string {
  if (digits.length <= 3) return digits;
  const tail = digits.slice(-3);
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/gu, ",");
  return `${head},${tail}`;
}
const inr = (n: number) => `₹${groupIndian(String(n))}`;

/** Exact decimal text of num / 10^places with trailing zeros removed. */
function decimalOf(num: bigint, places: number): string {
  const s = num.toString().padStart(places + 1, "0");
  const whole = s.slice(0, s.length - places);
  const frac = s.slice(s.length - places).replace(/0+$/u, "");
  return frac ? `${whole}.${frac}` : whole;
}
const pow = (b: number, e: number) => BigInt(b) ** BigInt(e);
const pct = (text: string) => `${text}%`;

/** Put the right answer at a seeded position and keep four unique options. */
function arrange(r: () => number, correct: L3, wrong: L3[]): { options: L3[]; correct: number } {
  const seen = new Set([correct.en]);
  const distractors = wrong.filter((w) => !seen.has(w.en) && (seen.add(w.en), true)).slice(0, 3);
  if (distractors.length !== 3) throw new Error("INT wave07: could not build three unique distractors.");
  const at = Math.floor(r() * 4);
  const options = [...distractors];
  options.splice(at, 0, correct);
  return { options, correct: at };
}
const same = (t: string): L3 => ({ en: t, hi: t, pa: t });
const years = (n: number): L3 => ({ en: `${n} years`, hi: `${n} वर्ष`, pa: `${n} ਸਾਲ` });
const rupees = (n: number): L3 => same(inr(n));
const rate = (t: string): L3 => same(pct(t));

/* ------------------------------------------------------------------ QL-135 */
function build135(r: () => number): Built {
  const m = pick(r, [2, 2, 3, 3, 4]);
  const k = m === 4 ? pick(r, [2, 3]) : pick(r, [2, 3, 4]);
  const n = pick(r, [3, 4, 5, 6, 8, 10, 12, 15]);
  const target = m ** k;
  const answer = n * k;
  const pool = [n * m ** (k - 1), n * target, n * (k + 1), n * (k - 1), n * (target - 1), n * (k + 2), n * m * k]
    .filter((v) => v > 0 && v !== answer);
  const { options, correct } = arrange(r, years(answer), pool.map(years));
  const product = Array.from({ length: k }, () => String(m)).join(" × ");
  return {
    stem: {
      en: `At compound interest, a sum of money becomes ${m} times itself in ${n} years. In how many years will it become ${target} times itself?`,
      hi: `चक्रवृद्धि ब्याज पर कोई राशि ${n} वर्ष में स्वयं की ${m} गुना हो जाती है। वह कितने वर्ष में स्वयं की ${target} गुना हो जाएगी?`,
      pa: `ਮਿਸ਼ਰਤ ਵਿਆਜ ਉੱਤੇ ਕੋਈ ਰਕਮ ${n} ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${m} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ। ਉਹ ਕਿੰਨੇ ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${target} ਗੁਣਾ ਹੋ ਜਾਵੇਗੀ?`,
    },
    options, correct,
    steps: {
      en: [
        `In compound interest, the sum grows by the same multiple in every equal stretch of time. Here it becomes ${m} times in every ${n} years.`,
        `${target} = ${product}, so the sum has to become ${m} times, ${k} times in a row.`,
        `Each time takes ${n} years, so the time is ${k} × ${n} = ${answer} years.`,
        `So the sum becomes ${target} times itself in ${answer} years.`,
      ],
      hi: [
        `चक्रवृद्धि ब्याज में हर बराबर समय में राशि उतने ही गुना बढ़ती है। यहाँ हर ${n} वर्ष में राशि ${m} गुना हो जाती है।`,
        `${target} = ${product} है, इसलिए राशि को लगातार ${k} बार ${m} गुना होना है।`,
        `हर बार ${n} वर्ष लगते हैं, इसलिए कुल समय = ${k} × ${n} = ${answer} वर्ष।`,
        `अतः राशि ${answer} वर्ष में स्वयं की ${target} गुना हो जाएगी।`,
      ],
      pa: [
        `ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਹਰ ਬਰਾਬਰ ਸਮੇਂ ਵਿੱਚ ਰਕਮ ਓਨੇ ਹੀ ਗੁਣਾ ਵਧਦੀ ਹੈ। ਇੱਥੇ ਹਰ ${n} ਸਾਲ ਵਿੱਚ ਰਕਮ ${m} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ।`,
        `${target} = ${product} ਹੈ, ਇਸ ਲਈ ਰਕਮ ਨੇ ਲਗਾਤਾਰ ${k} ਵਾਰ ${m} ਗੁਣਾ ਹੋਣਾ ਹੈ।`,
        `ਹਰ ਵਾਰ ${n} ਸਾਲ ਲੱਗਦੇ ਹਨ, ਇਸ ਲਈ ਕੁੱਲ ਸਮਾਂ = ${k} × ${n} = ${answer} ਸਾਲ।`,
        `ਇਸ ਲਈ ਰਕਮ ${answer} ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${target} ਗੁਣਾ ਹੋ ਜਾਵੇਗੀ।`,
      ],
    },
    state: { m, k, n, target, answer },
  };
}

/* ------------------------------------------------------------------ QL-136 */
const RATE_GRID = Object.freeze([4, 5, 8, 10, 12, 15, 20, 25]);
function build136(r: () => number): Built {
  const rt = pick(r, RATE_GRID);
  const n = pick(r, [2, 2, 3]);
  const num = pow(100 + rt, n);
  const places = 2 * n;
  const multiple = decimalOf(num, places);
  const x = decimalOf(BigInt(100 + rt), 2);
  const increase = decimalOf(BigInt(rt), 2);
  const totalIncrease = decimalOf((num - pow(100, n)) * 100n, places);
  const near = [...RATE_GRID].filter((g) => g !== rt).sort((a, b) => Math.abs(a - rt) - Math.abs(b - rt) || a - b);
  const { options, correct } = arrange(r, rate(String(rt)), [rate(totalIncrease), ...near.map((g) => rate(String(g)))]);
  const product = Array.from({ length: n }, () => x).join(" × ");
  return {
    stem: {
      en: `At compound interest (added every year), a sum of money becomes ${multiple} times itself in ${n} years. What is the annual rate of interest?`,
      hi: `चक्रवृद्धि ब्याज पर (ब्याज हर वर्ष जुड़ता है) कोई राशि ${n} वर्ष में स्वयं की ${multiple} गुना हो जाती है। वार्षिक ब्याज दर कितनी है?`,
      pa: `ਮਿਸ਼ਰਤ ਵਿਆਜ ਉੱਤੇ (ਵਿਆਜ ਹਰ ਸਾਲ ਜੁੜਦਾ ਹੈ) ਕੋਈ ਰਕਮ ${n} ਸਾਲ ਵਿੱਚ ਆਪਣੇ ਤੋਂ ${multiple} ਗੁਣਾ ਹੋ ਜਾਂਦੀ ਹੈ। ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕਿੰਨੀ ਹੈ?`,
    },
    options, correct,
    steps: {
      en: [
        `Compound interest multiplies the sum by the same number every year. Used ${n} times, that number gives ${multiple}.`,
        `We need a number that gives ${multiple} when multiplied ${n === 2 ? "by itself" : "by itself three times"}: ${product} = ${multiple}.`,
        `So every year the sum is multiplied by ${x}. The increase is ${x} − 1 = ${increase}, that is ${rt}%.`,
        `Therefore, the rate is ${rt}% per annum.`,
      ],
      hi: [
        `चक्रवृद्धि ब्याज में राशि हर वर्ष एक ही संख्या से गुणा होती है। वह संख्या ${n} बार लगने पर ${multiple} देती है।`,
        `हमें ऐसी संख्या चाहिए जिसे ${n === 2 ? "स्वयं से" : "तीन बार स्वयं से"} गुणा करने पर ${multiple} मिले: ${product} = ${multiple}।`,
        `अतः हर वर्ष राशि ${x} से गुणा होती है। वृद्धि ${x} − 1 = ${increase}, यानी ${rt}% है।`,
        `अतः वार्षिक दर ${rt}% है।`,
      ],
      pa: [
        `ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਰਕਮ ਹਰ ਸਾਲ ਇੱਕੋ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ। ਇਹ ਸੰਖਿਆ ${n} ਵਾਰ ਲਾਉਣ ਤੇ ${multiple} ਦਿੰਦੀ ਹੈ।`,
        `ਸਾਨੂੰ ਅਜਿਹੀ ਸੰਖਿਆ ਚਾਹੀਦੀ ਹੈ ਜਿਸਨੂੰ ${n === 2 ? "ਆਪਣੇ ਆਪ ਨਾਲ" : "ਤਿੰਨ ਵਾਰ ਆਪਣੇ ਆਪ ਨਾਲ"} ਗੁਣਾ ਕਰਨ ਤੇ ${multiple} ਮਿਲੇ: ${product} = ${multiple}।`,
        `ਇਸ ਲਈ ਹਰ ਸਾਲ ਰਕਮ ${x} ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ। ਵਾਧਾ ${x} − 1 = ${increase}, ਯਾਨੀ ${rt}% ਹੈ।`,
        `ਇਸ ਲਈ ਸਾਲਾਨਾ ਦਰ ${rt}% ਹੈ।`,
      ],
    },
    state: { rate: rt, n, multiple, x },
  };
}

/* ------------------------------------------------------------------ QL-137 / 138 */
function amounts(r: () => number) {
  const rt = pick(r, RATE_GRID);
  const g = gcd(100 + rt, 100);
  const a = (100 + rt) / g;
  const b = 100 / g;
  const unit = b ** 3;
  const maxMultiple = Math.max(1, Math.floor(400000 / unit));
  const minMultiple = Math.max(1, Math.ceil(5000 / unit));
  const lo = Math.min(minMultiple, maxMultiple);
  const mult = lo + Math.floor(r() * (Math.max(lo, Math.min(maxMultiple, lo + 20)) - lo + 1));
  const P = unit * mult;
  const A2 = (P / b ** 2) * a ** 2;
  const A3 = (P / b ** 3) * a ** 3;
  if (![A2, A3].every(Number.isInteger)) throw new Error("INT wave07: amounts must be whole rupees.");
  return { rt, P, A2, A3, a, b };
}
function gcd(x: number, y: number): number { return y === 0 ? x : gcd(y, x % y); }

function build137(r: () => number): Built {
  const { rt, A2, A3 } = amounts(r);
  const I = A3 - A2;
  const near = [...RATE_GRID].filter((g) => g !== rt).sort((a, b) => Math.abs(a - rt) - Math.abs(b - rt) || a - b);
  const { options, correct } = arrange(r, rate(String(rt)), near.map((g) => rate(String(g))));
  return {
    stem: {
      en: `At compound interest, a sum amounts to ${inr(A2)} at the end of the 2nd year and ${inr(A3)} at the end of the 3rd year. Find the annual rate of interest.`,
      hi: `चक्रवृद्धि ब्याज पर कोई राशि दूसरे वर्ष के अंत में ${inr(A2)} और तीसरे वर्ष के अंत में ${inr(A3)} हो जाती है। वार्षिक ब्याज दर ज्ञात कीजिए।`,
      pa: `ਮਿਸ਼ਰਤ ਵਿਆਜ ਉੱਤੇ ਕੋਈ ਰਕਮ ਦੂਜੇ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ${inr(A2)} ਅਤੇ ਤੀਜੇ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ${inr(A3)} ਹੋ ਜਾਂਦੀ ਹੈ। ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕੱਢੋ।`,
    },
    options, correct,
    steps: {
      en: [
        `From the end of the 2nd year to the end of the 3rd year, the amount grows by exactly one year's interest.`,
        `Interest in the 3rd year = ${inr(A3)} − ${inr(A2)} = ${inr(I)}.`,
        `This interest is earned on the amount at the end of the 2nd year, ${inr(A2)}. Rate = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%.`,
        `Therefore, the rate is ${rt}% per annum.`,
      ],
      hi: [
        `दूसरे वर्ष के अंत से तीसरे वर्ष के अंत तक राशि ठीक एक वर्ष के ब्याज जितनी बढ़ती है।`,
        `तीसरे वर्ष का ब्याज = ${inr(A3)} − ${inr(A2)} = ${inr(I)}।`,
        `यह ब्याज दूसरे वर्ष के अंत की राशि ${inr(A2)} पर लगा है। दर = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%।`,
        `अतः वार्षिक दर ${rt}% है।`,
      ],
      pa: [
        `ਦੂਜੇ ਸਾਲ ਦੇ ਅੰਤ ਤੋਂ ਤੀਜੇ ਸਾਲ ਦੇ ਅੰਤ ਤੱਕ ਰਕਮ ਠੀਕ ਇੱਕ ਸਾਲ ਦੇ ਵਿਆਜ ਜਿੰਨੀ ਵਧਦੀ ਹੈ।`,
        `ਤੀਜੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${inr(A3)} − ${inr(A2)} = ${inr(I)}।`,
        `ਇਹ ਵਿਆਜ ਦੂਜੇ ਸਾਲ ਦੇ ਅੰਤ ਦੀ ਰਕਮ ${inr(A2)} ਉੱਤੇ ਲੱਗਿਆ ਹੈ। ਦਰ = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%।`,
        `ਇਸ ਲਈ ਸਾਲਾਨਾ ਦਰ ${rt}% ਹੈ।`,
      ],
    },
    state: { rate: rt, A2, A3 },
  };
}

function build138(r: () => number): Built {
  const { rt, P, A2, A3, a, b } = amounts(r);
  const I = A3 - A2;
  const x = decimalOf(BigInt(100 + rt), 2);
  const x2 = decimalOf(pow(100 + rt, 2), 4);
  const afterOneYear = (P / b) * a;
  const pool = [afterOneYear, A2 - 2 * I, A2 - I, A2 - 3 * I, Math.round((A2 * 2) / 3)].filter((v) => v > 0 && v !== P);
  const { options, correct } = arrange(r, rupees(P), pool.map(rupees));
  return {
    stem: {
      en: `At compound interest, a sum amounts to ${inr(A2)} at the end of the 2nd year and ${inr(A3)} at the end of the 3rd year. Find the sum invested.`,
      hi: `चक्रवृद्धि ब्याज पर कोई राशि दूसरे वर्ष के अंत में ${inr(A2)} और तीसरे वर्ष के अंत में ${inr(A3)} हो जाती है। निवेश की गई मूल राशि ज्ञात कीजिए।`,
      pa: `ਮਿਸ਼ਰਤ ਵਿਆਜ ਉੱਤੇ ਕੋਈ ਰਕਮ ਦੂਜੇ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ${inr(A2)} ਅਤੇ ਤੀਜੇ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ${inr(A3)} ਹੋ ਜਾਂਦੀ ਹੈ। ਲਾਈ ਗਈ ਮੂਲ ਰਕਮ ਕੱਢੋ।`,
    },
    options, correct,
    steps: {
      en: [
        `Interest in the 3rd year = ${inr(A3)} − ${inr(A2)} = ${inr(I)}. It is earned on ${inr(A2)}, so the rate = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%.`,
        `Each year the sum is multiplied by ${x}. After 2 years: sum × ${x} × ${x} = ${inr(A2)}, that is, sum × ${x2} = ${inr(A2)}.`,
        `Sum = ${inr(A2)} ÷ ${x2} = ${inr(P)}.`,
        `Therefore, the sum invested is ${inr(P)}.`,
      ],
      hi: [
        `तीसरे वर्ष का ब्याज = ${inr(A3)} − ${inr(A2)} = ${inr(I)}। यह ${inr(A2)} पर लगा है, इसलिए दर = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%।`,
        `हर वर्ष राशि ${x} से गुणा होती है। 2 वर्ष बाद: मूलधन × ${x} × ${x} = ${inr(A2)}, यानी मूलधन × ${x2} = ${inr(A2)}।`,
        `मूलधन = ${inr(A2)} ÷ ${x2} = ${inr(P)}।`,
        `अतः निवेश की गई मूल राशि ${inr(P)} है।`,
      ],
      pa: [
        `ਤੀਜੇ ਸਾਲ ਦਾ ਵਿਆਜ = ${inr(A3)} − ${inr(A2)} = ${inr(I)}। ਇਹ ${inr(A2)} ਉੱਤੇ ਲੱਗਿਆ ਹੈ, ਇਸ ਲਈ ਦਰ = ${inr(I)} ÷ ${inr(A2)} × 100 = ${rt}%।`,
        `ਹਰ ਸਾਲ ਰਕਮ ${x} ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ। 2 ਸਾਲ ਬਾਅਦ: ਮੂਲਧਨ × ${x} × ${x} = ${inr(A2)}, ਯਾਨੀ ਮੂਲਧਨ × ${x2} = ${inr(A2)}।`,
        `ਮੂਲਧਨ = ${inr(A2)} ÷ ${x2} = ${inr(P)}।`,
        `ਇਸ ਲਈ ਲਾਈ ਗਈ ਮੂਲ ਰਕਮ ${inr(P)} ਹੈ।`,
      ],
    },
    state: { rate: rt, P, A2, A3 },
  };
}

/* ------------------------------------------------------------------ QL-139 / 140 */
const LABELS = Object.freeze([["P", "Q", "R"], ["A", "B", "C"], ["X", "Y", "Z"]] as const);
function chainParams(r: () => number) {
  const rt = pick(r, [4, 5, 6, 8, 10, 12, 15]);
  const t = pick(r, [2, 3, 4, 5]);
  return { rt, t, rate_time: rt * t };
}

function build139(r: () => number): Built {
  const { rt, t, rate_time } = chainParams(r);
  const [p, q, s] = pick(r, LABELS);
  const correctText = `${q}² = ${p} × ${s}`;
  const { options, correct } = arrange(r, same(correctText), [
    same(`${s}² = ${p} × ${q}`), same(`${q} = ${p} + ${s}`), same(`${p} = ${q} + ${s}`),
  ]);
  return {
    stem: {
      en: `A sum of ₹${p} is invested for ${t} years at ${rt}% per annum simple interest and earns ₹${q} as interest. Then ₹${q} is invested for ${t} years at the same rate of simple interest and earns ₹${s}. Which of the following relations is true?`,
      hi: `₹${p} की राशि ${rt}% वार्षिक साधारण ब्याज की दर से ${t} वर्ष के लिए निवेश करने पर ₹${q} ब्याज मिलता है। फिर ₹${q} को उसी दर पर साधारण ब्याज से ${t} वर्ष के लिए निवेश करने पर ₹${s} ब्याज मिलता है। निम्नलिखित में से कौन-सा संबंध सही है?`,
      pa: `₹${p} ਦੀ ਰਕਮ ${rt}% ਸਾਲਾਨਾ ਸਧਾਰਣ ਵਿਆਜ ਦੀ ਦਰ ਨਾਲ ${t} ਸਾਲ ਲਈ ਲਾਉਣ ਤੇ ₹${q} ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਫਿਰ ₹${q} ਨੂੰ ਉਸੇ ਦਰ ਤੇ ਸਧਾਰਣ ਵਿਆਜ ਨਾਲ ${t} ਸਾਲ ਲਈ ਲਾਉਣ ਤੇ ₹${s} ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੰਬੰਧ ਸਹੀ ਹੈ?`,
    },
    options, correct,
    steps: {
      en: [
        `At simple interest, for the same rate and time, the interest is always the same percentage of the sum invested.`,
        `Here that percentage is ${rt} × ${t} = ${rate_time}%. So ${q} = ${rate_time}% of ${p}, and ${s} = ${rate_time}% of ${q}.`,
        `That means ${q} ÷ ${p} = ${s} ÷ ${q}, so ${q} × ${q} = ${p} × ${s}.`,
        `So the correct relation is ${correctText}.`,
      ],
      hi: [
        `साधारण ब्याज में समान दर और समान समय के लिए ब्याज निवेश की राशि का हमेशा एक ही प्रतिशत होता है।`,
        `यहाँ वह प्रतिशत ${rt} × ${t} = ${rate_time}% है। इसलिए ${q} = ${p} का ${rate_time}% और ${s} = ${q} का ${rate_time}% है।`,
        `इसका अर्थ है ${q} ÷ ${p} = ${s} ÷ ${q}, अतः ${q} × ${q} = ${p} × ${s}।`,
        `अतः सही संबंध ${correctText} है।`,
      ],
      pa: [
        `ਸਧਾਰਣ ਵਿਆਜ ਵਿੱਚ ਇੱਕੋ ਦਰ ਅਤੇ ਇੱਕੋ ਸਮੇਂ ਲਈ ਵਿਆਜ ਲਾਈ ਗਈ ਰਕਮ ਦਾ ਹਮੇਸ਼ਾ ਇੱਕੋ ਪ੍ਰਤੀਸ਼ਤ ਹੁੰਦਾ ਹੈ।`,
        `ਇੱਥੇ ਉਹ ਪ੍ਰਤੀਸ਼ਤ ${rt} × ${t} = ${rate_time}% ਹੈ। ਇਸ ਲਈ ${q} = ${p} ਦਾ ${rate_time}% ਅਤੇ ${s} = ${q} ਦਾ ${rate_time}% ਹੈ।`,
        `ਇਸਦਾ ਮਤਲਬ ਹੈ ${q} ÷ ${p} = ${s} ÷ ${q}, ਇਸ ਲਈ ${q} × ${q} = ${p} × ${s}।`,
        `ਇਸ ਲਈ ਸਹੀ ਸੰਬੰਧ ${correctText} ਹੈ।`,
      ],
    },
    state: { rate: rt, time: t, labels: [p, q, s] },
  };
}

function build140(r: () => number): Built {
  const { rt, t, rate_time } = chainParams(r);
  // Smallest sum for which both interests are whole rupees, then a seeded multiple of it.
  const unit0 = 10000 / gcd(10000, rate_time * rate_time);
  const unit = (unit0 * 100) / gcd(unit0, 100);
  const lowest = Math.max(1, Math.ceil(2000 / unit));
  const P = unit * (lowest + Math.floor(r() * 40));
  const Q = (P * rate_time) / 100;
  const R = (Q * rate_time) / 100;
  if (!Number.isInteger(Q) || !Number.isInteger(R)) throw new Error("INT wave07: chain interest must be whole rupees.");
  const { options, correct } = arrange(r, rupees(R), [rupees(Q), rupees(Q + R), rupees(2 * Q), rupees(Q * t), rupees(R * 2)]);
  return {
    stem: {
      en: `${inr(P)} is invested for ${t} years at ${rt}% per annum simple interest. The interest earned is then invested for another ${t} years at the same rate of simple interest. How much interest does it earn?`,
      hi: `${inr(P)} को ${rt}% वार्षिक साधारण ब्याज की दर से ${t} वर्ष के लिए निवेश किया गया। मिले ब्याज को उसी दर पर साधारण ब्याज से अगले ${t} वर्ष के लिए निवेश किया गया। उस पर कितना ब्याज मिलेगा?`,
      pa: `${inr(P)} ਨੂੰ ${rt}% ਸਾਲਾਨਾ ਸਧਾਰਣ ਵਿਆਜ ਦੀ ਦਰ ਨਾਲ ${t} ਸਾਲ ਲਈ ਲਾਇਆ ਗਿਆ। ਮਿਲੇ ਵਿਆਜ ਨੂੰ ਉਸੇ ਦਰ ਤੇ ਸਧਾਰਣ ਵਿਆਜ ਨਾਲ ਅਗਲੇ ${t} ਸਾਲ ਲਈ ਲਾਇਆ ਗਿਆ। ਉਸ ਉੱਤੇ ਕਿੰਨਾ ਵਿਆਜ ਮਿਲੇਗਾ?`,
    },
    options, correct,
    steps: {
      en: [
        `At simple interest, for ${t} years at ${rt}%, the interest is ${rt} × ${t} = ${rate_time}% of the sum.`,
        `First interest = ${rate_time}% of ${inr(P)} = ${inr(Q)}.`,
        `This ${inr(Q)} is invested again for the same time at the same rate, so the second interest = ${rate_time}% of ${inr(Q)} = ${inr(R)}.`,
        `Therefore, the second interest is ${inr(R)}.`,
      ],
      hi: [
        `साधारण ब्याज में ${rt}% पर ${t} वर्ष का ब्याज राशि का ${rt} × ${t} = ${rate_time}% होता है।`,
        `पहला ब्याज = ${inr(P)} का ${rate_time}% = ${inr(Q)}।`,
        `यह ${inr(Q)} उसी दर पर उतने ही समय के लिए फिर निवेश किया गया है, इसलिए दूसरा ब्याज = ${inr(Q)} का ${rate_time}% = ${inr(R)}।`,
        `अतः दूसरा ब्याज ${inr(R)} है।`,
      ],
      pa: [
        `ਸਧਾਰਣ ਵਿਆਜ ਵਿੱਚ ${rt}% ਤੇ ${t} ਸਾਲ ਦਾ ਵਿਆਜ ਰਕਮ ਦਾ ${rt} × ${t} = ${rate_time}% ਹੁੰਦਾ ਹੈ।`,
        `ਪਹਿਲਾ ਵਿਆਜ = ${inr(P)} ਦਾ ${rate_time}% = ${inr(Q)}।`,
        `ਇਹ ${inr(Q)} ਉਸੇ ਦਰ ਤੇ ਓਨੇ ਹੀ ਸਮੇਂ ਲਈ ਫਿਰ ਲਾਇਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਦੂਜਾ ਵਿਆਜ = ${inr(Q)} ਦਾ ${rate_time}% = ${inr(R)}।`,
        `ਇਸ ਲਈ ਦੂਜਾ ਵਿਆਜ ${inr(R)} ਹੈ।`,
      ],
    },
    state: { principal: P, rate: rt, time: t, firstInterest: Q, secondInterest: R },
  };
}

const BUILDERS: Readonly<Record<Int001Wave07QlId, (r: () => number) => Built>> = Object.freeze({
  "INT-QL-135": build135, "INT-QL-136": build136, "INT-QL-137": build137,
  "INT-QL-138": build138, "INT-QL-139": build139, "INT-QL-140": build140,
});

export function isInt001Wave07Ql(value: string): value is Int001Wave07QlId {
  return (INT_001_WAVE07_QL_IDS as readonly string[]).includes(value);
}

export function generateInt001Wave07FrozenQuestion(qlId: Int001Wave07QlId, itemSeed: string, language: Int001Wave07Language) {
  const built = BUILDERS[qlId](rng(`${INT_001_WAVE07_VERSION}:${qlId}:${itemSeed}`));
  const fingerprint = createHash("sha256").update(JSON.stringify({ qlId, state: built.state })).digest("hex").slice(0, 16);
  return Object.freeze({
    qlId,
    language,
    stem: built.stem[language],
    options: Object.freeze(built.options.map((option) => option[language])),
    correctIndex: built.correct,
    explanation: Object.freeze({ steps: Object.freeze([...built.steps[language]]) }),
    mathematicalState: built.state,
    sourcePrototypeId: `${INT_001_WAVE07_VERSION}:${qlId}`,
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

/** Independent check: recompute the answer by brute force, never by the builder's own formula. */
export function verifyInt001Wave07(qlId: Int001Wave07QlId, itemSeed: string): void {
  const q: any = generateInt001Wave07FrozenQuestion(qlId, itemSeed, "en");
  const s: any = q.mathematicalState;
  const picked = q.options[q.correctIndex] as string;
  const fail = (why: string) => { throw new Error(`${qlId}/${itemSeed}: ${why}`); };
  const grow = (rate: number, periods: number) => Number((1 + rate / 100) ** periods);
  if (qlId === "INT-QL-135") {
    let years = 0;
    let value = 1;
    const step = s.m;
    while (value < s.target - 1e-9) { value *= step; years += s.n; }
    if (Math.abs(value - s.target) > 1e-9 || picked !== `${years} years`) fail("doubling time mismatch");
  } else if (qlId === "INT-QL-136") {
    const found = RATE_GRID.filter((rt) => Math.abs(grow(rt, s.n) - Number(s.multiple)) < 1e-9);
    if (found.length !== 1 || picked !== `${found[0]}%`) fail("rate from multiple mismatch");
  } else if (qlId === "INT-QL-137" || qlId === "INT-QL-138") {
    const found = RATE_GRID.filter((rt) => Math.abs(s.A3 / s.A2 - grow(rt, 1)) < 1e-9);
    if (found.length !== 1 || found[0] !== s.rate) fail("rate from amounts mismatch");
    if (qlId === "INT-QL-137" && picked !== `${s.rate}%`) fail("rate answer mismatch");
    if (qlId === "INT-QL-138") {
      const sum = Math.round(s.A2 / grow(s.rate, 2));
      if (Math.abs(sum * grow(s.rate, 2) - s.A2) > 1e-6 || Math.abs(sum * grow(s.rate, 3) - s.A3) > 1e-6) fail("principal does not reproduce both amounts");
      if (picked !== inr(sum)) fail("principal answer mismatch");
    }
  } else if (qlId === "INT-QL-139") {
    // Any P, rate and time: Q = P*x, R = Q*x  =>  Q^2 = P*R.
    const P = 1000;
    const x = (s.rate * s.time) / 100;
    const Q = P * x;
    const R = Q * x;
    if (Math.abs(Q * Q - P * R) > 1e-9) fail("chain identity");
    const [p, qq, ss] = s.labels as string[];
    if (picked !== `${qq}² = ${p} × ${ss}`) fail("relation mismatch");
  } else if (qlId === "INT-QL-140") {
    const first = (s.principal * s.rate * s.time) / 100;
    const second = (first * s.rate * s.time) / 100;
    if (first !== s.firstInterest || second !== s.secondInterest || picked !== inr(second)) fail("chain interest mismatch");
  }
}

/* ------------------------------------------------------------------ Question Studio batch */
function optionText(option: unknown): string { return String(option ?? ""); }

export function listInt001Wave07QuestionStudioPackages() {
  return [Object.freeze({
    id: "INT-001", packageId: "INT-001", type: "quant-v4", section: "Quant", domain: "quant",
    subject: "Quantitative Aptitude", topic: "Arithmetic", subtopic: "Interest",
    name: "INT-001 Interest — Growth multiples, year-2/3 amounts and interest chains",
    generationDomain: "quant-v4", cpIds: Object.freeze(["INT-CP-001", "INT-CP-003"] as const),
    permanentQlCount: INT_001_WAVE07_QL_IDS.length, permanentQlIds: INT_001_WAVE07_QL_IDS,
    supportedLanguages: INT_001_WAVE07_LANGUAGES, enabled: true, runtimeMode: "QUESTION_STUDIO_ACTIVE",
    questionStudioDiscoverable: true, questionBankWritable: false, testEligible: false,
    mockTestEligible: false, publiclyPublishable: false, automaticStudentPublication: false,
    integrationVersion: INT_001_WAVE07_VERSION,
  })];
}

export async function generateInt001Wave07QuestionStudioBatch(request: Readonly<{ qlId?: string; questionLanguageId?: string; language?: string; seed?: string; count?: number }> = {}) {
  const language = String(request.language ?? "en") as Int001Wave07Language;
  if (!(INT_001_WAVE07_LANGUAGES as readonly string[]).includes(language)) throw new Error(`Unsupported language ${language}`);
  const explicit = String(request.qlId ?? request.questionLanguageId ?? "");
  if (explicit && !isInt001Wave07Ql(explicit)) throw new Error(`Unsupported Wave07 Interest QL ${explicit}`);
  const pool: Int001Wave07QlId[] = explicit ? [explicit as Int001Wave07QlId] : [...INT_001_WAVE07_QL_IDS];
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const batchSeed = request.seed?.trim() || `question-studio:INT-001:WAVE07:${language}`;
  const offset = stableSeed(`${batchSeed}:offset`) % pool.length;
  const questions: any[] = [];
  for (let index = 0; index < count; index += 1) {
    const qlId = pool[(offset + index) % pool.length]!;
    const itemSeed = `${batchSeed}:${qlId}:${index}`;
    verifyInt001Wave07(qlId, itemSeed);
    const source: any = generateInt001Wave07FrozenQuestion(qlId, itemSeed, language);
    const options = source.options.map(optionText);
    const correctIndex = Number(source.correctIndex);
    const answer = options[correctIndex]!;
    const owner = INT_001_WAVE07_QL_OWNER[qlId];
    questions.push(Object.freeze({
      text: String(source.stem), stem: String(source.stem),
      options: Object.freeze(options), correct: correctIndex, correctIndex, answer,
      canonicalAnswer: Object.freeze({ kind: "symbolic", value: answer, display: answer, rendered: answer, rounding: "exact" }),
      explanation: (source.explanation.steps as readonly string[]).join("\n\n"),
      packageExplanation: Object.freeze({ lines: Object.freeze([...(source.explanation.steps as readonly string[])]) }),
      difficulty: "Medium", difficultyLabel: "Medium", patternId: "INT-001",
      section: "Quant", topic: "Arithmetic", subtopic: "Interest", generationBackend: "quant-v4", packageId: "INT-001",
      canonicalProblemId: owner, questionLanguageId: qlId, qlId,
      questionId: `INT-W07-${qlId.slice(-3)}-${language.toUpperCase()}-${stableSeed(itemSeed).toString(16)}`,
      seed: itemSeed, language,
      locale: language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN",
      runtimeMode: "QUESTION_STUDIO_ACTIVE", reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      questionStudioDiscoverable: true, questionBankStatus: "NOT_STORED", questionBankWritable: false,
      testEligibility: "INELIGIBLE", testEligible: false, mockTestEligible: false,
      publiclyPublishable: false, automaticStudentPublication: false,
      integrationAuthority: INT_001_WAVE07_VERSION,
      validation: Object.freeze({ ok: true, valid: true, errors: Object.freeze([] as string[]) }),
      proceduralLogic: source.mathematicalState, logic: source.mathematicalState,
      traceability: Object.freeze({ permanentQlId: qlId, sourcePrototypeId: source.sourcePrototypeId, mathematicalFingerprint: source.mathematicalFingerprint }),
    }));
  }
  const result = Object.freeze({ ok: true, packageId: "INT-001", language, count, integrationVersion: INT_001_WAVE07_VERSION, questions: Object.freeze(questions) });
  JSON.stringify(result);
  return result;
}
