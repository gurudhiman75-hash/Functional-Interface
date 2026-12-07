/**
 * PNL-002 — Profit & Loss supplement.
 * Families missing from PNL-001: article-equality ("CP of x = SP of y"), GST/tax, dozen and per-piece rates.
 * Every question is built answer-first so the result is a clean number, then solved and
 * explained with the question's own numbers in English, Hindi and Punjabi.
 */

export type Pnl002Language = "en" | "hi" | "pa";
export const PNL002_LANGUAGES: readonly Pnl002Language[] = ["en", "hi", "pa"];
export const PNL002_CP_IDS = ["PNL2-CP-001", "PNL2-CP-002", "PNL2-CP-003"] as const;
export type Pnl002CpId = (typeof PNL002_CP_IDS)[number];

type Lang = Pnl002Language;
type Tri = Readonly<Record<Lang, string>>;
type Rng = () => number;

export type Pnl002Case = Readonly<{
  qlId: string;
  cpId: Pnl002CpId;
  taskKind: string;
  stem: Tri;
  answer: Tri;
  /** Wrong options per language, already formatted like the answer. */
  distractors: Readonly<Record<Lang, readonly string[]>>;
  explanation: Readonly<Record<Lang, readonly string[]>>;
  variables: Readonly<Record<string, number | string>>;
  /** Plain numeric result used by the independent verifier. */
  numeric: number;
  numericKind: "PERCENT_PROFIT" | "PERCENT_LOSS" | "MONEY" | "COUNT";
}>;

export const PNL002_QL_IDS = Array.from({ length: 14 }, (_, i) => `PNL2-QL-${String(i + 1).padStart(3, "0")}`);
export const PNL002_CP_QLS: Readonly<Record<Pnl002CpId, readonly string[]>> = {
  "PNL2-CP-001": PNL002_QL_IDS.slice(0, 4),
  "PNL2-CP-002": PNL002_QL_IDS.slice(4, 10),
  "PNL2-CP-003": PNL002_QL_IDS.slice(10, 14),
};

/* ---------------- helpers ---------------- */

function hashSeed(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function makeRng(seed: string): Rng {
  let s = hashSeed(seed) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const pick = <T>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)]!;
const g = (x: number) => String(Number(x.toFixed(2)));
const rs = (x: number) => `₹${g(x)}`;
const math = (e: string) => `$$${e}$$`;
const T3 = (en: string, hi: string, pa: string): Tri => ({ en, hi, pa });

const PROFIT: Tri = T3("profit", "लाभ", "ਲਾਭ");
const LOSS: Tri = T3("loss", "हानि", "ਹਾਨੀ");
const dirWord = (l: Lang, profit: boolean) => (profit ? PROFIT[l] : LOSS[l]);
const pctAnswer = (p: number, profit: boolean): Tri => ({
  en: `${g(p)}% ${profit ? PROFIT.en : LOSS.en}`,
  hi: `${g(p)}% ${profit ? PROFIT.hi : LOSS.hi}`,
  pa: `${g(p)}% ${profit ? PROFIT.pa : LOSS.pa}`,
});
const moneyAnswer = (x: number): Tri => ({ en: rs(x), hi: rs(x), pa: rs(x) });
const perLang = <T>(f: (l: Lang) => T): Record<Lang, T> => ({ en: f("en"), hi: f("hi"), pa: f("pa") });

const ARTICLES = T3("articles", "वस्तुओं", "ਵਸਤੂਆਂ");
/** "1 वस्तु" / "1 ਵਸਤੂ" for a count of one, plural otherwise. */
const artN = (n: number, l: "hi" | "pa"): string =>
  n === 1 ? (l === "hi" ? "1 वस्तु" : "1 ਵਸਤੂ") : `${n} ${ARTICLES[l]}`;
const ARTICLES_NOM = T3("articles", "वस्तुएँ", "ਵਸਤੂਆਂ");
const GOODS = [
  T3("shirt", "कमीज़", "ਕਮੀਜ਼"),
  T3("television", "टेलीविज़न", "ਟੈਲੀਵਿਜ਼ਨ"),
  T3("refrigerator", "रेफ्रिजरेटर", "ਫਰਿੱਜ"),
  T3("mixer", "मिक्सर", "ਮਿਕਸਰ"),
];
const PIECES = [
  T3("pens", "पेन", "ਪੈੱਨ"),
  T3("notebooks", "कॉपियाँ", "ਕਾਪੀਆਂ"),
  T3("bananas", "केले", "ਕੇਲੇ"),
  T3("eggs", "अंडे", "ਆਂਡੇ"),
  T3("oranges", "संतरे", "ਸੰਤਰੇ"),
];
const PIECE_WORD = T3("pieces", "नग", "ਨਗ");

/* percent distractor helper: unique, distinct from the answer, 3 needed */
function percentWrongs(correct: number, profit: boolean, extras: readonly number[]): Record<Lang, string[]> {
  const out: Record<Lang, string[]> = { en: [], hi: [], pa: [] };
  for (const l of PNL002_LANGUAGES) {
    const seen = new Set<string>([`${g(correct)}|${profit}`]);
    const add = (p: number, pr: boolean) => {
      if (!Number.isFinite(p) || p <= 0) return;
      const key = `${g(p)}|${pr}`;
      if (seen.has(key) || out[l].length >= 3) return;
      seen.add(key);
      out[l].push(`${g(p)}% ${dirWord(l, pr)}`);
    };
    add(correct, !profit);
    extras.forEach((p) => add(p, profit));
    [correct + 5, correct + 10, correct - 5, correct * 2, correct / 2].forEach((p) => add(p, profit));
  }
  return out;
}
function moneyWrongs(correct: number, extras: readonly number[]): Record<Lang, string[]> {
  const list: string[] = [];
  const seen = new Set<string>([g(correct)]);
  const add = (v: number) => {
    if (!Number.isFinite(v) || v <= 0) return;
    const k = g(v);
    if (seen.has(k) || list.length >= 3) return;
    seen.add(k);
    list.push(rs(v));
  };
  extras.forEach(add);
  [correct + 100, correct - 100, correct * 1.1, correct * 0.9, correct + 50].forEach(add);
  return { en: list, hi: list, pa: list };
}
function countWrongs(correct: number, extras: readonly number[]): Record<Lang, string[]> {
  const out: Record<Lang, string[]> = { en: [], hi: [], pa: [] };
  for (const l of PNL002_LANGUAGES) {
    const seen = new Set<number>([correct]);
    const add = (v: number) => {
      if (!Number.isInteger(v) || v <= 0 || seen.has(v) || out[l].length >= 3) return;
      seen.add(v);
      out[l].push(`${v} ${PIECE_WORD[l]}`);
    };
    extras.forEach(add);
    [correct + 1, correct - 1, correct + 2, correct - 2, correct * 2].forEach(add);
  }
  return out;
}

/* ---------------- CP-001: article equality ---------------- */

/** One article costs y and sells for x when the cost of x articles equals the selling price of y. */
function equalityLines(x: number, y: number): Record<Lang, string[]> {
  const L = x * y;
  const profit = x > y;
  const diff = Math.abs(x - y);
  const p = (diff / y) * 100;
  return {
    en: [
      `Both groups are worth the same, so take that common value as ${rs(L)}.`,
      math(`\\frac{${L}}{${x}}=${y},\\qquad \\frac{${L}}{${y}}=${x}`),
      `So one article costs ${rs(y)} and is sold for ${rs(x)}.`,
      profit
        ? `The selling price is higher, so there is a profit of ${rs(diff)} on a cost of ${rs(y)}.`
        : `The selling price is lower, so there is a loss of ${rs(diff)} on a cost of ${rs(y)}.`,
      math(`\\frac{${diff}}{${y}}\\times100=${g(p)}\\%`),
    ],
    hi: [
      `दोनों समूहों का मूल्य बराबर है, इसलिए उस साझा मूल्य को ${rs(L)} मान लें।`,
      math(`\\frac{${L}}{${x}}=${y},\\qquad \\frac{${L}}{${y}}=${x}`),
      `अतः एक वस्तु का क्रय मूल्य ${rs(y)} और विक्रय मूल्य ${rs(x)} है।`,
      profit
        ? `विक्रय मूल्य अधिक है, इसलिए ${rs(y)} की लागत पर ${rs(diff)} का लाभ है।`
        : `विक्रय मूल्य कम है, इसलिए ${rs(y)} की लागत पर ${rs(diff)} की हानि है।`,
      math(`\\frac{${diff}}{${y}}\\times100=${g(p)}\\%`),
    ],
    pa: [
      `ਦੋਵਾਂ ਸਮੂਹਾਂ ਦਾ ਮੁੱਲ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਉਸ ਸਾਂਝੇ ਮੁੱਲ ਨੂੰ ${rs(L)} ਮੰਨ ਲਓ।`,
      math(`\\frac{${L}}{${x}}=${y},\\qquad \\frac{${L}}{${y}}=${x}`),
      `ਇਸ ਲਈ ਇੱਕ ਵਸਤੂ ਦਾ ਖਰੀਦ ਮੁੱਲ ${rs(y)} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ${rs(x)} ਹੈ।`,
      profit
        ? `ਵਿਕਰੀ ਮੁੱਲ ਵੱਧ ਹੈ, ਇਸ ਲਈ ${rs(y)} ਦੀ ਲਾਗਤ 'ਤੇ ${rs(diff)} ਦਾ ਲਾਭ ਹੈ।`
        : `ਵਿਕਰੀ ਮੁੱਲ ਘੱਟ ਹੈ, ਇਸ ਲਈ ${rs(y)} ਦੀ ਲਾਗਤ 'ਤੇ ${rs(diff)} ਦੀ ਹਾਨੀ ਹੈ।`,
      math(`\\frac{${diff}}{${y}}\\times100=${g(p)}\\%`),
    ],
  };
}

const RATE_BASES = [4, 5, 10, 20, 25] as const;

function ql001(rng: Rng): Pnl002Case {
  const y = pick(rng, RATE_BASES);
  const k = pick(rng, [1, 2, 3]);
  const x = y + k;
  const p = (k / y) * 100;
  return {
    qlId: "PNL2-QL-001", cpId: "PNL2-CP-001", taskKind: "EQUAL_COST_SP_ARTICLES_TO_RESULT_RATE",
    stem: T3(
      `The cost price of ${x} articles is equal to the selling price of ${y} articles. Find the profit or loss percentage.`,
      `${x} ${ARTICLES.hi} का क्रय मूल्य ${y} ${ARTICLES.hi} के विक्रय मूल्य के बराबर है। लाभ या हानि प्रतिशत ज्ञात कीजिए।`,
      `${x} ${ARTICLES.pa} ਦਾ ਖਰੀਦ ਮੁੱਲ ${y} ${ARTICLES.pa} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [(k / x) * 100, k]),
    explanation: equalityLines(x, y),
    variables: { costArticles: x, sellArticles: y },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

function ql002(rng: Rng): Pnl002Case {
  const y = pick(rng, [5, 10, 20, 25]);
  const k = pick(rng, [1, 2, 3]);
  const x = y - k;
  const p = (k / y) * 100;
  return {
    qlId: "PNL2-QL-002", cpId: "PNL2-CP-001", taskKind: "EQUAL_COST_SP_ARTICLES_TO_RESULT_RATE",
    stem: T3(
      `The cost price of ${x} articles is equal to the selling price of ${y} articles. Find the profit or loss percentage.`,
      `${x} ${ARTICLES.hi} का क्रय मूल्य ${y} ${ARTICLES.hi} के विक्रय मूल्य के बराबर है। लाभ या हानि प्रतिशत ज्ञात कीजिए।`,
      `${x} ${ARTICLES.pa} ਦਾ ਖਰੀਦ ਮੁੱਲ ${y} ${ARTICLES.pa} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, false),
    distractors: percentWrongs(p, false, [(k / x) * 100, k]),
    explanation: equalityLines(x, y),
    variables: { costArticles: x, sellArticles: y },
    numeric: p, numericKind: "PERCENT_LOSS",
  };
}

function ql003(rng: Rng): Pnl002Case {
  const m = pick(rng, RATE_BASES);
  const n = pick(rng, [1, 2, 3]);
  const x = m + n;
  const p = (n / m) * 100;
  const lead: Record<Lang, string> = {
    en: `The gain on ${x} articles equals the selling price of ${n} articles. So the cost of ${x} articles equals the selling price of the other ${m} articles.`,
    hi: `${x} ${ARTICLES.hi} पर लाभ ${artN(n, "hi")} के विक्रय मूल्य के बराबर है। इसलिए ${x} ${ARTICLES.hi} का क्रय मूल्य शेष ${m} ${ARTICLES.hi} के विक्रय मूल्य के बराबर है।`,
    pa: `${x} ${ARTICLES.pa} 'ਤੇ ਲਾਭ ${artN(n, "pa")} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ${x} ${ARTICLES.pa} ਦਾ ਖਰੀਦ ਮੁੱਲ ਬਾਕੀ ${m} ${ARTICLES.pa} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ।`,
  };
  const body = equalityLines(x, m);
  return {
    qlId: "PNL2-QL-003", cpId: "PNL2-CP-001", taskKind: "ARTICLE_GAIN_EQUALS_SP_OF_ARTICLES_TO_RATE",
    stem: T3(
      `By selling ${x} articles, a shopkeeper gains an amount equal to the selling price of ${n} articles. Find the gain percentage.`,
      `${x} ${ARTICLES_NOM.hi} बेचने पर एक दुकानदार को ${artN(n, "hi")} के विक्रय मूल्य के बराबर लाभ होता है। लाभ प्रतिशत ज्ञात कीजिए।`,
      `${x} ${ARTICLES_NOM.pa} ਵੇਚਣ 'ਤੇ ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ${artN(n, "pa")} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਲਾਭ ਹੁੰਦਾ ਹੈ। ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [(n / x) * 100, n]),
    explanation: perLang((l) => [lead[l], ...body[l]]),
    variables: { soldArticles: x, gainArticles: n },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

function ql004(rng: Rng): Pnl002Case {
  const M = pick(rng, RATE_BASES.filter((v) => v >= 10));
  const n = pick(rng, [1, 2, 3, 5].filter((v) => v < M - 2));
  const x = M - n;
  const p = (n / M) * 100;
  const lead: Record<Lang, string> = {
    en: `The loss on ${x} articles equals the selling price of ${n} articles. So the cost of ${x} articles equals the selling price of ${x} + ${n} = ${M} articles.`,
    hi: `${x} ${ARTICLES.hi} पर हानि ${artN(n, "hi")} के विक्रय मूल्य के बराबर है। इसलिए ${x} ${ARTICLES.hi} का क्रय मूल्य ${x} + ${n} = ${M} ${ARTICLES.hi} के विक्रय मूल्य के बराबर है।`,
    pa: `${x} ${ARTICLES.pa} 'ਤੇ ਹਾਨੀ ${artN(n, "pa")} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਲਈ ${x} ${ARTICLES.pa} ਦਾ ਖਰੀਦ ਮੁੱਲ ${x} + ${n} = ${M} ${ARTICLES.pa} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ।`,
  };
  const body = equalityLines(x, M);
  return {
    qlId: "PNL2-QL-004", cpId: "PNL2-CP-001", taskKind: "ARTICLE_LOSS_EQUALS_SP_OF_ARTICLES_TO_RATE",
    stem: T3(
      `By selling ${x} articles, a trader suffers a loss equal to the selling price of ${n} articles. Find the loss percentage.`,
      `${x} ${ARTICLES_NOM.hi} बेचने पर एक व्यापारी को ${artN(n, "hi")} के विक्रय मूल्य के बराबर हानि होती है। हानि प्रतिशत ज्ञात कीजिए।`,
      `${x} ${ARTICLES_NOM.pa} ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਨੂੰ ${artN(n, "pa")} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹਾਨੀ ਹੁੰਦੀ ਹੈ। ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, false),
    distractors: percentWrongs(p, false, [(n / x) * 100, n]),
    explanation: perLang((l) => [lead[l], ...body[l]]),
    variables: { soldArticles: x, lossArticles: n },
    numeric: p, numericKind: "PERCENT_LOSS",
  };
}

/* ---------------- CP-002: GST ---------------- */

const GST_RATES = [5, 12, 18, 28] as const;
const PRICES = [200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 4000] as const;
const GST_COSTS = [2000, 4000, 8000] as const;

function ql005(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), P = pick(rng, PRICES), gr = pick(rng, GST_RATES);
  const tax = (P * gr) / 100, B = P + tax;
  return {
    qlId: "PNL2-QL-005", cpId: "PNL2-CP-002", taskKind: "PRICE_AND_GST_TO_BILL",
    stem: T3(
      `A ${item.en} is priced at ${rs(P)} before tax. GST of ${gr}% is added to the price. What is the total bill?`,
      `एक ${item.hi} का कर से पहले का मूल्य ${rs(P)} है। इस पर ${gr}% GST जोड़ा जाता है। कुल बिल कितना होगा?`,
      `ਇੱਕ ${item.pa} ਦਾ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ${rs(P)} ਹੈ। ਇਸ 'ਤੇ ${gr}% GST ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ। ਕੁੱਲ ਬਿੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [tax, P - tax, P + gr]),
    explanation: {
      en: [`GST is charged on the price before tax, so the tax is ${gr}% of ${rs(P)}.`, math(`${P}\\times\\frac{${gr}}{100}=${g(tax)}`), `Add the tax to the price.`, math(`${P}+${g(tax)}=${g(B)}`)],
      hi: [`GST कर से पहले के मूल्य पर लगता है, इसलिए कर ${rs(P)} का ${gr}% है।`, math(`${P}\\times\\frac{${gr}}{100}=${g(tax)}`), `कर को मूल्य में जोड़ें।`, math(`${P}+${g(tax)}=${g(B)}`)],
      pa: [`GST ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਟੈਕਸ ${rs(P)} ਦਾ ${gr}% ਹੈ।`, math(`${P}\\times\\frac{${gr}}{100}=${g(tax)}`), `ਟੈਕਸ ਨੂੰ ਮੁੱਲ ਵਿੱਚ ਜੋੜੋ।`, math(`${P}+${g(tax)}=${g(B)}`)],
    },
    variables: { priceBeforeTax: P, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

function inclusiveLines(B: number, gr: number, P: number): Record<Lang, string[]> {
  return {
    en: [`The bill is the pre-tax price plus ${gr}% of it, so the bill is ${100 + gr}% of the pre-tax price.`, math(`\\frac{${B}\\times100}{${100 + gr}}=${P}`)],
    hi: [`बिल कर से पहले का मूल्य और उसका ${gr}% है, इसलिए बिल कर से पहले के मूल्य का ${100 + gr}% है।`, math(`\\frac{${B}\\times100}{${100 + gr}}=${P}`)],
    pa: [`ਬਿੱਲ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ਅਤੇ ਉਸਦਾ ${gr}% ਹੈ, ਇਸ ਲਈ ਬਿੱਲ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੁੱਲ ਦਾ ${100 + gr}% ਹੈ।`, math(`\\frac{${B}\\times100}{${100 + gr}}=${P}`)],
  };
}

function ql006(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), P = pick(rng, PRICES), gr = pick(rng, GST_RATES);
  const B = P + (P * gr) / 100;
  const tax = B - P;
  const inc = inclusiveLines(B, gr, P);
  return {
    qlId: "PNL2-QL-006", cpId: "PNL2-CP-002", taskKind: "INCLUSIVE_BILL_TO_PRICE_BEFORE_TAX",
    stem: T3(
      `The bill for a ${item.en} is ${rs(B)}, which includes GST of ${gr}%. What was the price before tax?`,
      `एक ${item.hi} का बिल ${rs(B)} है, जिसमें ${gr}% GST शामिल है। कर से पहले का मूल्य कितना था?`,
      `ਇੱਕ ${item.pa} ਦਾ ਬਿੱਲ ${rs(B)} ਹੈ, ਜਿਸ ਵਿੱਚ ${gr}% GST ਸ਼ਾਮਲ ਹੈ। ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?`,
    ),
    answer: moneyAnswer(P),
    distractors: moneyWrongs(P, [B - (B * gr) / 100, tax, B]),
    explanation: {
      en: [...inc.en, `So the price before tax was ${rs(P)}.`],
      hi: [...inc.hi, `अतः कर से पहले का मूल्य ${rs(P)} था।`],
      pa: [...inc.pa, `ਇਸ ਲਈ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ${rs(P)} ਸੀ।`],
    },
    variables: { billAmount: B, gstPercent: gr },
    numeric: P, numericKind: "MONEY",
  };
}

function ql007(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), P = pick(rng, PRICES), gr = pick(rng, GST_RATES);
  const B = P + (P * gr) / 100, tax = B - P;
  const inc = inclusiveLines(B, gr, P);
  return {
    qlId: "PNL2-QL-007", cpId: "PNL2-CP-002", taskKind: "INCLUSIVE_BILL_TO_TAX_AMOUNT",
    stem: T3(
      `A bill of ${rs(B)} for a ${item.en} includes GST at ${gr}%. How much of the bill is tax?`,
      `एक ${item.hi} के ${rs(B)} के बिल में ${gr}% GST शामिल है। बिल में कर कितना है?`,
      `ਇੱਕ ${item.pa} ਦੇ ${rs(B)} ਦੇ ਬਿੱਲ ਵਿੱਚ ${gr}% GST ਸ਼ਾਮਲ ਹੈ। ਬਿੱਲ ਵਿੱਚ ਟੈਕਸ ਕਿੰਨਾ ਹੈ?`,
    ),
    answer: moneyAnswer(tax),
    distractors: moneyWrongs(tax, [(B * gr) / 100, P, B - tax * 2]),
    explanation: {
      en: [...inc.en, `The tax is the bill minus the pre-tax price.`, math(`${B}-${P}=${g(tax)}`)],
      hi: [...inc.hi, `कर, बिल में से कर से पहले का मूल्य घटाने पर मिलता है।`, math(`${B}-${P}=${g(tax)}`)],
      pa: [...inc.pa, `ਟੈਕਸ, ਬਿੱਲ ਵਿੱਚੋਂ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ਘਟਾਉਣ 'ਤੇ ਮਿਲਦਾ ਹੈ।`, math(`${B}-${P}=${g(tax)}`)],
    },
    variables: { billAmount: B, gstPercent: gr },
    numeric: tax, numericKind: "MONEY",
  };
}

function ql008(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), C = pick(rng, GST_COSTS), p = pick(rng, [10, 20, 25]), gr = pick(rng, [5, 12, 18]);
  const SP = (C * (100 + p)) / 100, B = (SP * (100 + gr)) / 100;
  return {
    qlId: "PNL2-QL-008", cpId: "PNL2-CP-002", taskKind: "COST_PROFIT_GST_TO_CUSTOMER_PAYMENT",
    stem: T3(
      `A dealer buys a ${item.en} for ${rs(C)} and sells it at ${p}% profit. GST of ${gr}% is charged on the selling price. How much does the customer pay?`,
      `एक विक्रेता ${item.hi} ${rs(C)} में खरीदकर ${p}% लाभ पर बेचता है। विक्रय मूल्य पर ${gr}% GST लगता है। ग्राहक कितना भुगतान करेगा?`,
      `ਇੱਕ ਵਪਾਰੀ ${item.pa} ${rs(C)} ਵਿੱਚ ਖਰੀਦ ਕੇ ${p}% ਲਾਭ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ${gr}% GST ਲੱਗਦਾ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰੇਗਾ?`,
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [(C * (100 + p + gr)) / 100, SP, (SP * gr) / 100 + C]),
    explanation: {
      en: [`First find the dealer's selling price with ${p}% profit.`, math(`${C}\\times\\frac{${100 + p}}{100}=${g(SP)}`), `GST is charged on this selling price.`, math(`${g(SP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
      hi: [`पहले ${p}% लाभ पर विक्रेता का विक्रय मूल्य निकालें।`, math(`${C}\\times\\frac{${100 + p}}{100}=${g(SP)}`), `GST इसी विक्रय मूल्य पर लगता है।`, math(`${g(SP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
      pa: [`ਪਹਿਲਾਂ ${p}% ਲਾਭ 'ਤੇ ਵਪਾਰੀ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢੋ।`, math(`${C}\\times\\frac{${100 + p}}{100}=${g(SP)}`), `GST ਇਸੇ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ।`, math(`${g(SP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
    },
    variables: { costPrice: C, profitPercent: p, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

function ql009(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), C = pick(rng, GST_COSTS), p = pick(rng, [10, 20, 25]), gr = pick(rng, [5, 12, 18]);
  const SP = (C * (100 + p)) / 100, B = (SP * (100 + gr)) / 100;
  return {
    qlId: "PNL2-QL-009", cpId: "PNL2-CP-002", taskKind: "COST_AND_GST_BILL_TO_PROFIT_RATE",
    stem: T3(
      `A dealer bought a ${item.en} for ${rs(C)}. The customer paid ${rs(B)}, which includes ${gr}% GST on the selling price. Find the dealer's profit percentage.`,
      `एक विक्रेता ने ${item.hi} ${rs(C)} में खरीदा। ग्राहक ने ${rs(B)} दिए, जिसमें विक्रय मूल्य पर ${gr}% GST शामिल है। विक्रेता का लाभ प्रतिशत ज्ञात कीजिए।`,
      `ਇੱਕ ਵਪਾਰੀ ਨੇ ${item.pa} ${rs(C)} ਵਿੱਚ ਖਰੀਦਿਆ। ਗਾਹਕ ਨੇ ${rs(B)} ਦਿੱਤੇ, ਜਿਸ ਵਿੱਚ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ${gr}% GST ਸ਼ਾਮਲ ਹੈ। ਵਪਾਰੀ ਦਾ ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [((B - C) / C) * 100, p + gr]),
    explanation: {
      en: [`The bill includes GST, so first remove it to get the dealer's selling price.`, math(`\\frac{${B}\\times100}{${100 + gr}}=${g(SP)}`), `Profit on the cost price:`, math(`${g(SP)}-${C}=${g(SP - C)}`), math(`\\frac{${g(SP - C)}}{${C}}\\times100=${p}\\%`)],
      hi: [`बिल में GST शामिल है, इसलिए पहले उसे हटाकर विक्रेता का विक्रय मूल्य निकालें।`, math(`\\frac{${B}\\times100}{${100 + gr}}=${g(SP)}`), `क्रय मूल्य पर लाभ:`, math(`${g(SP)}-${C}=${g(SP - C)}`), math(`\\frac{${g(SP - C)}}{${C}}\\times100=${p}\\%`)],
      pa: [`ਬਿੱਲ ਵਿੱਚ GST ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਉਸਨੂੰ ਹਟਾ ਕੇ ਵਪਾਰੀ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢੋ।`, math(`\\frac{${B}\\times100}{${100 + gr}}=${g(SP)}`), `ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਲਾਭ:`, math(`${g(SP)}-${C}=${g(SP - C)}`), math(`\\frac{${g(SP - C)}}{${C}}\\times100=${p}\\%`)],
    },
    variables: { costPrice: C, billAmount: B, gstPercent: gr },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

function ql010(rng: Rng): Pnl002Case {
  const item = pick(rng, GOODS), M = pick(rng, GST_COSTS), d = pick(rng, [10, 20, 25]), gr = pick(rng, [5, 12, 18]);
  const DP = (M * (100 - d)) / 100, B = (DP * (100 + gr)) / 100;
  return {
    qlId: "PNL2-QL-010", cpId: "PNL2-CP-002", taskKind: "DISCOUNT_THEN_GST_TO_PAYABLE",
    stem: T3(
      `A ${item.en} has a marked price of ${rs(M)}. A discount of ${d}% is given and then GST of ${gr}% is charged on the discounted price. What does the customer pay?`,
      `एक ${item.hi} का अंकित मूल्य ${rs(M)} है। ${d}% की छूट दी जाती है और फिर छूट के बाद के मूल्य पर ${gr}% GST लगता है। ग्राहक कितना देगा?`,
      `ਇੱਕ ${item.pa} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ${rs(M)} ਹੈ। ${d}% ਛੋਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਫਿਰ ਛੋਟ ਤੋਂ ਬਾਅਦ ਦੇ ਮੁੱਲ 'ਤੇ ${gr}% GST ਲੱਗਦਾ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਦੇਵੇਗਾ?`,
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [(M * (100 + gr)) / 100, (M * (100 - d + gr)) / 100, DP]),
    explanation: {
      en: [`After the ${d}% discount the price is`, math(`${M}\\times\\frac{${100 - d}}{100}=${g(DP)}`), `GST is charged on this discounted price, not on the marked price.`, math(`${g(DP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
      hi: [`${d}% छूट के बाद मूल्य होता है`, math(`${M}\\times\\frac{${100 - d}}{100}=${g(DP)}`), `GST इसी छूट वाले मूल्य पर लगता है, अंकित मूल्य पर नहीं।`, math(`${g(DP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
      pa: [`${d}% ਛੋਟ ਤੋਂ ਬਾਅਦ ਮੁੱਲ ਹੁੰਦਾ ਹੈ`, math(`${M}\\times\\frac{${100 - d}}{100}=${g(DP)}`), `GST ਇਸੇ ਛੋਟ ਵਾਲੇ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ, ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਨਹੀਂ।`, math(`${g(DP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`)],
    },
    variables: { markedPrice: M, discountPercent: d, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

/* ---------------- CP-003: dozen / per-piece / N-for-rupees ---------------- */

const CS_PAIRS: readonly (readonly [number, number])[] = [
  [20, 24], [20, 25], [20, 30], [25, 30], [30, 36], [40, 50], [50, 55], [50, 60], [60, 75],
  [25, 20], [40, 30], [50, 40], [60, 45], [20, 15], [30, 24],
];
const pctOf = (c: number, s: number) => (Math.abs(s - c) / c) * 100;

function ql011(rng: Rng): Pnl002Case {
  const it = pick(rng, PIECES), [c, s] = pick(rng, CS_PAIRS);
  const A = c * 12, profit = s > c, p = pctOf(c, s), diff = Math.abs(s - c);
  return {
    qlId: "PNL2-QL-011", cpId: "PNL2-CP-003", taskKind: "DOZEN_RATE_TO_PIECE_RESULT_RATE",
    stem: T3(
      `A trader buys ${it.en} at ${rs(A)} per dozen and sells them at ${rs(s)} each. Find the profit or loss percentage.`,
      `एक व्यापारी ${it.hi} ${rs(A)} प्रति दर्जन खरीदकर ${rs(s)} प्रति नग बेचता है। लाभ या हानि प्रतिशत ज्ञात कीजिए।`,
      `ਇੱਕ ਵਪਾਰੀ ${it.pa} ${rs(A)} ਪ੍ਰਤੀ ਦਰਜਨ ਖਰੀਦ ਕੇ ${rs(s)} ਪ੍ਰਤੀ ਨਗ ਵੇਚਦਾ ਹੈ। ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / s) * 100, diff]),
    explanation: perLang((l) => [
      l === "en" ? `One dozen is 12 pieces, so the cost of one piece is` : l === "hi" ? `एक दर्जन में 12 नग होते हैं, इसलिए एक नग का क्रय मूल्य` : `ਇੱਕ ਦਰਜਨ ਵਿੱਚ 12 ਨਗ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਇੱਕ ਨਗ ਦਾ ਖਰੀਦ ਮੁੱਲ`,
      math(`\\frac{${A}}{12}=${c}`),
      l === "en" ? `It is sold for ${rs(s)}, so the ${dirWord(l, profit)} on one piece is ${rs(diff)}.` : l === "hi" ? `यह ${rs(s)} में बिकता है, इसलिए एक नग पर ${dirWord(l, profit)} ${rs(diff)} है।` : `ਇਹ ${rs(s)} ਵਿੱਚ ਵਿਕਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਨਗ 'ਤੇ ${dirWord(l, profit)} ${rs(diff)} ਹੈ।`,
      math(`\\frac{${diff}}{${c}}\\times100=${g(p)}\\%`),
    ]),
    variables: { ratePerDozen: A, pieceSellingPrice: s },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

function ql012(rng: Rng): Pnl002Case {
  const it = pick(rng, PIECES), [c, s] = pick(rng, CS_PAIRS);
  const x = pick(rng, [6, 8, 10, 12, 15]), y = pick(rng, [4, 5, 6, 8, 10]);
  const R1 = c * x, R2 = s * y, profit = s > c, p = pctOf(c, s), diff = Math.abs(s - c);
  return {
    qlId: "PNL2-QL-012", cpId: "PNL2-CP-003", taskKind: "N_FOR_RUPEES_BUY_SELL_TO_RESULT_RATE",
    stem: T3(
      `A shopkeeper buys ${x} ${it.en} for ${rs(R1)} and sells ${y} ${it.en} for ${rs(R2)}. Find the profit or loss percentage.`,
      `एक दुकानदार ${x} ${it.hi} ${rs(R1)} में खरीदता है और ${y} ${it.hi} ${rs(R2)} में बेचता है। लाभ या हानि प्रतिशत ज्ञात कीजिए।`,
      `ਇੱਕ ਦੁਕਾਨਦਾਰ ${x} ${it.pa} ${rs(R1)} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ ਅਤੇ ${y} ${it.pa} ${rs(R2)} ਵਿੱਚ ਵੇਚਦਾ ਹੈ। ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / s) * 100, diff]),
    explanation: perLang((l) => [
      l === "en" ? `Find the price of one piece on each side.` : l === "hi" ? `दोनों ओर एक नग का मूल्य निकालें।` : `ਦੋਵੇਂ ਪਾਸੇ ਇੱਕ ਨਗ ਦਾ ਮੁੱਲ ਕੱਢੋ।`,
      math(`\\frac{${R1}}{${x}}=${c}\\ (${l === "en" ? "cost" : l === "hi" ? "क्रय" : "ਖਰੀਦ"}),\\qquad \\frac{${R2}}{${y}}=${s}\\ (${l === "en" ? "selling" : l === "hi" ? "विक्रय" : "ਵਿਕਰੀ"})`),
      l === "en" ? `So the ${dirWord(l, profit)} on one piece is ${rs(diff)} on a cost of ${rs(c)}.` : l === "hi" ? `अतः एक नग पर ${rs(c)} की लागत पर ${rs(diff)} का ${dirWord(l, profit)} है।` : `ਇਸ ਲਈ ਇੱਕ ਨਗ 'ਤੇ ${rs(c)} ਦੀ ਲਾਗਤ 'ਤੇ ${rs(diff)} ਦਾ ${dirWord(l, profit)} ਹੈ।`,
      math(`\\frac{${diff}}{${c}}\\times100=${g(p)}\\%`),
    ]),
    variables: { boughtCount: x, boughtAmount: R1, soldCount: y, soldAmount: R2 },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

const TARGET_SETS: readonly (readonly [number, number, boolean, number])[] = [
  // [bought x for R, rate p, gain?, sell y for R]
  [6, 20, true, 5], [5, 25, true, 4], [10, 25, true, 8], [6, 50, true, 4], [12, 20, true, 10],
  [4, 20, false, 5], [8, 20, false, 10], [6, 25, false, 8], [5, 50, false, 10], [9, 25, false, 12],
];

function ql013(rng: Rng): Pnl002Case {
  const it = pick(rng, PIECES), [x, p, gain, y] = pick(rng, TARGET_SETS);
  const c = pick(rng, [4, 5, 6, 10]);
  const R = x * c, sp = R / y;
  const w = dirWord;
  return {
    qlId: "PNL2-QL-013", cpId: "PNL2-CP-003", taskKind: "TARGET_RATE_TO_PIECES_PER_RUPEES",
    stem: T3(
      `A vendor buys ${x} ${it.en} for ${rs(R)}. How many must he sell for ${rs(R)} to ${gain ? "gain" : "lose"} ${p}%?`,
      `एक विक्रेता ${x} ${it.hi} ${rs(R)} में खरीदता है। ${p}% ${w("hi", gain)} के लिए उसे ${rs(R)} में कितने नग बेचने होंगे?`,
      `ਇੱਕ ਵਿਕਰੇਤਾ ${x} ${it.pa} ${rs(R)} ਵਿੱਚ ਖਰੀਦਦਾ ਹੈ। ${p}% ${w("pa", gain)} ਲਈ ਉਸਨੂੰ ${rs(R)} ਵਿੱਚ ਕਿੰਨੇ ਨਗ ਵੇਚਣੇ ਪੈਣਗੇ?`,
    ),
    answer: perLang((l) => `${y} ${PIECE_WORD[l]}`),
    distractors: countWrongs(y, [x, Math.round((x * (100 + (gain ? -p : p))) / 100), Math.round((x * (100 + (gain ? p : -p))) / 100)]),
    explanation: perLang((l) => [
      l === "en" ? `The cost of one piece is` : l === "hi" ? `एक नग का क्रय मूल्य` : `ਇੱਕ ਨਗ ਦਾ ਖਰੀਦ ਮੁੱਲ`,
      math(`\\frac{${R}}{${x}}=${g(R / x)}`),
      l === "en" ? `For a ${p}% ${w(l, gain)}, one piece must be sold for` : l === "hi" ? `${p}% ${w(l, gain)} के लिए एक नग इतने में बेचना होगा` : `${p}% ${w(l, gain)} ਲਈ ਇੱਕ ਨਗ ਇੰਨੇ ਵਿੱਚ ਵੇਚਣਾ ਹੋਵੇਗਾ`,
      math(`${g(R / x)}\\times\\frac{${gain ? 100 + p : 100 - p}}{100}=${g(sp)}`),
      l === "en" ? `The number of pieces that bring in ${rs(R)} at this price is` : l === "hi" ? `इस मूल्य पर ${rs(R)} देने वाले नग की संख्या` : `ਇਸ ਮੁੱਲ 'ਤੇ ${rs(R)} ਦੇਣ ਵਾਲੇ ਨਗਾਂ ਦੀ ਗਿਣਤੀ`,
      math(`\\frac{${R}}{${g(sp)}}=${y}`),
    ]),
    variables: { boughtCount: x, amount: R, targetPercent: p, targetDirection: gain ? "profit" : "loss" },
    numeric: y, numericKind: "COUNT",
  };
}

type SpoilCombo = Readonly<{ c: number; d: number; w: number; s: number; profit: boolean; p: number }>;
const SPOIL_COMBOS: readonly SpoilCombo[] = (() => {
  const out: SpoilCombo[] = [];
  for (const c of [20, 25, 30, 40, 50, 60])
    for (const d of [2, 3, 5])
      for (const w of [3, 6, 9, 12])
        for (let s = Math.ceil(c * 0.8); s <= c * 2; s += 1) {
          const cost = 12 * c * d, rev = s * (12 * d - w), diff = rev - cost;
          if (diff !== 0 && (Math.abs(diff) * 100) % cost === 0 && (Math.abs(diff) * 100) / cost <= 60)
            out.push({ c, d, w, s, profit: diff > 0, p: (Math.abs(diff) * 100) / cost });
        }
  return out;
})();

function ql014(rng: Rng): Pnl002Case {
  const it = pick(rng, PIECES), cb = pick(rng, SPOIL_COMBOS);
  const { c, d, w, s, profit, p } = cb;
  const A = c * 12, cost = A * d, k = 12 * d - w, rev = s * k, diff = Math.abs(rev - cost);
  return {
    qlId: "PNL2-QL-014", cpId: "PNL2-CP-003", taskKind: "DOZENS_WITH_SPOILAGE_TO_RESULT_RATE",
    stem: T3(
      `A seller buys ${d} dozen ${it.en} at ${rs(A)} per dozen. ${w} of them are spoiled and the rest are sold at ${rs(s)} each. Find the profit or loss percentage.`,
      `एक विक्रेता ${d} दर्जन ${it.hi} ${rs(A)} प्रति दर्जन खरीदता है। उनमें से ${w} खराब हो जाते हैं और शेष ${rs(s)} प्रति नग बेच दिए जाते हैं। लाभ या हानि प्रतिशत ज्ञात कीजिए।`,
      `ਇੱਕ ਵਿਕਰੇਤਾ ${d} ਦਰਜਨ ${it.pa} ${rs(A)} ਪ੍ਰਤੀ ਦਰਜਨ ਖਰੀਦਦਾ ਹੈ। ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ${w} ਖਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ ਅਤੇ ਬਾਕੀ ${rs(s)} ਪ੍ਰਤੀ ਨਗ ਵੇਚ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ। ਲਾਭ ਜਾਂ ਹਾਨੀ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / rev) * 100, ((s * 12 * d - cost) / cost) * 100]),
    explanation: perLang((l) => [
      l === "en" ? `${d} dozen is ${12 * d} pieces. The total cost is` : l === "hi" ? `${d} दर्जन यानी ${12 * d} नग। कुल क्रय मूल्य` : `${d} ਦਰਜਨ ਯਾਨੀ ${12 * d} ਨਗ। ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ`,
      math(`${d}\\times${A}=${cost}`),
      l === "en" ? `After ${w} are spoiled, the pieces left to sell are` : l === "hi" ? `${w} खराब होने के बाद बेचने के लिए बचे नग` : `${w} ਖਰਾਬ ਹੋਣ ਤੋਂ ਬਾਅਦ ਵੇਚਣ ਲਈ ਬਚੇ ਨਗ`,
      math(`${12 * d}-${w}=${k}`),
      l === "en" ? `Their selling price in total is` : l === "hi" ? `इनका कुल विक्रय मूल्य` : `ਇਨ੍ਹਾਂ ਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ`,
      math(`${k}\\times${s}=${rev}`),
      l === "en" ? `Compared with the cost, this gives a ${dirWord(l, profit)} of ${rs(diff)}.` : l === "hi" ? `क्रय मूल्य से तुलना करने पर ${rs(diff)} का ${dirWord(l, profit)} होता है।` : `ਖਰੀਦ ਮੁੱਲ ਨਾਲ ਤੁਲਨਾ ਕਰਨ 'ਤੇ ${rs(diff)} ਦਾ ${dirWord(l, profit)} ਹੁੰਦਾ ਹੈ।`,
      math(`\\frac{${diff}}{${cost}}\\times100=${g(p)}\\%`),
    ]),
    variables: { dozens: d, ratePerDozen: A, spoiledPieces: w, pieceSellingPrice: s },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

/* ---------------- public API ---------------- */

const BUILDERS: Readonly<Record<string, (rng: Rng) => Pnl002Case>> = {
  "PNL2-QL-001": ql001, "PNL2-QL-002": ql002, "PNL2-QL-003": ql003, "PNL2-QL-004": ql004,
  "PNL2-QL-005": ql005, "PNL2-QL-006": ql006, "PNL2-QL-007": ql007, "PNL2-QL-008": ql008,
  "PNL2-QL-009": ql009, "PNL2-QL-010": ql010, "PNL2-QL-011": ql011, "PNL2-QL-012": ql012,
  "PNL2-QL-013": ql013, "PNL2-QL-014": ql014,
};

export function generatePnl002Case(qlId: string, seed: string): Pnl002Case {
  const build = BUILDERS[qlId];
  if (!build) throw new Error(`Unknown PNL-002 question language '${qlId}'.`);
  return build(makeRng(`${qlId}:${seed}`));
}

export function pnl002QlForCp(cpId: string, seed: string): string {
  const list = PNL002_CP_QLS[cpId as Pnl002CpId];
  if (!list) throw new Error(`Unknown PNL-002 canonical problem '${cpId}'.`);
  return list[Math.floor(makeRng(`${cpId}:${seed}:ql`)() * list.length)]!;
}

export function shuffleOptions(options: readonly string[], seed: string): string[] {
  const out = [...options];
  const rng = makeRng(seed);
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
