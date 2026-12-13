/**
 * PNL-002 — Profit & Loss supplement.
 * Families missing from PNL-001: article equality ("CP of x = SP of y"), GST, dozen and
 * "N for ₹R" rates. Every question is built answer-first so the result is a clean number,
 * then solved and explained with the question's own numbers.
 *
 * Editorial rules (same as the PNL-001 rewrite):
 * - Real, named goods with prices that fit the item (eggs per piece, fans and fridges in thousands).
 * - Hindi and Punjabi are written natively for each language, with gender agreement and no English words.
 * - Punjabi uses ਮੁਨਾਫ਼ਾ / ਘਾਟਾ; Hindi uses लाभ / हानि.
 * - Rupee amounts of 4+ digits use Indian grouping (₹1,50,000) in prose, options and answers;
 *   $$…$$ working keeps plain digits.
 * - GST rates follow the current slabs: 5% for everyday clothing, 18% for appliances.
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
  numericKind: "PERCENT_PROFIT" | "PERCENT_LOSS" | "PERCENT" | "MONEY" | "COUNT";
}>;

const qid = (n: number) => `PNL2-QL-${String(n).padStart(3, "0")}`;
export const PNL002_QL_IDS = Array.from({ length: 19 }, (_, i) => qid(i + 1));
export const PNL002_CP_QLS: Readonly<Record<Pnl002CpId, readonly string[]>> = {
  "PNL2-CP-001": [1, 2, 3, 4, 15, 16].map(qid),
  "PNL2-CP-002": [5, 6, 7, 8, 9, 10, 17].map(qid),
  "PNL2-CP-003": [11, 12, 13, 14, 18, 19].map(qid),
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
const isInt = (x: number) => Math.abs(x - Math.round(x)) < 1e-9;
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
/** Plain number, at most two decimals. Used inside $$…$$ working. */
const g = (x: number) => String(Number(x.toFixed(2)));
/** Indian digit grouping for prose: 1500 -> 1,500; 150000 -> 1,50,000. */
function inr(x: number): string {
  const [int, frac] = g(x).split(".");
  const d = int!;
  if (d.length <= 3) return frac ? `${d}.${frac}` : d;
  const last3 = d.slice(-3);
  const rest = d.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}${frac ? `.${frac}` : ""}`;
}
const rs = (x: number) => `₹${inr(x)}`;
const math = (e: string) => `$$${e}$$`;
const pct = (x: number) => `${g(x)}\\%`;
const T3 = (en: string, hi: string, pa: string): Tri => ({ en, hi, pa });
const perLang = <T>(f: (l: Lang) => T): Record<Lang, T> => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const by = (l: Lang, en: string, hi: string, pa: string) => (l === "en" ? en : l === "hi" ? hi : pa);

/** Retry a seeded draw until it gives clean numbers. Deterministic for a given rng. */
function draw<T>(rng: Rng, make: () => T | null): T {
  for (let i = 0; i < 400; i += 1) {
    const v = make();
    if (v) return v;
  }
  throw new Error("PNL-002: no clean draw found");
}

/* ---------------- words ---------------- */

const PROFIT: Tri = T3("profit", "लाभ", "ਮੁਨਾਫ਼ਾ");
const LOSS: Tri = T3("loss", "हानि", "ਘਾਟਾ");
const dirWord = (l: Lang, profit: boolean) => (profit ? PROFIT[l] : LOSS[l]);
/** "₹2 का लाभ" / "₹2 की हानि"; Punjabi ਮੁਨਾਫ਼ਾ and ਘਾਟਾ are both masculine. */
const amountOf = (l: Lang, amount: number, profit: boolean) =>
  by(
    l,
    `a ${profit ? "profit" : "loss"} of ${rs(amount)}`,
    `${rs(amount)} ${profit ? "का लाभ" : "की हानि"}`,
    `${rs(amount)} ਦਾ ${profit ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"}`,
  );
/** Verb ending for "there is a profit/loss": होता / होती, ਹੁੰਦਾ. */
const happens = (l: Lang, profit: boolean) => by(l, "", profit ? "होता है" : "होती है", "ਹੁੰਦਾ ਹੈ");
const RESULT_Q = T3("Find the profit or loss percentage.", "लाभ या हानि प्रतिशत ज्ञात कीजिए।", "ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।");

const pctAnswer = (p: number, profit: boolean): Tri => perLang((l) => `${g(p)}% ${dirWord(l, profit)}`);
const plainPctAnswer = (p: number): Tri => perLang(() => `${g(p)}%`);
const moneyAnswer = (x: number): Tri => perLang(() => rs(x));

type Gender = "m" | "f";
/** A countable good with the forms each language needs. */
type Noun = Readonly<{
  en: { sg: string; pl: string };
  hi: { sg: string; sgObl: string; pl: string; obl: string; g: Gender };
  pa: { sg: string; sgObl: string; pl: string; obl: string; g: Gender };
}>;
const noun = (
  en: [string, string],
  hi: [string, string, string, string, Gender],
  pa: [string, string, string, string, Gender],
): Noun => ({
  en: { sg: en[0], pl: en[1] },
  hi: { sg: hi[0], sgObl: hi[1], pl: hi[2], obl: hi[3], g: hi[4] },
  pa: { sg: pa[0], sgObl: pa[1], pl: pa[2], obl: pa[3], g: pa[4] },
});
/** "20 pens" / "20 पेन" (direct) or "20 पेनों" (before का/के/में). One item takes the singular. */
function cnt(n: number, w: Noun, l: Lang, oblique = false): string {
  if (l === "en") return `${n} ${n === 1 ? w.en.sg : w.en.pl}`;
  const f = w[l];
  return `${n} ${n === 1 ? (oblique ? f.sgObl : f.sg) : oblique ? f.obl : f.pl}`;
}
const one = (w: Noun, l: Lang) => by(l, `one ${w.en.sg}`, `एक ${w.hi.sgObl}`, `ਇੱਕ ${w.pa.sgObl}`);
const howMany = (w: Noun, l: Lang, oblique = false) =>
  by(
    l,
    `how many ${w.en.pl}`,
    `${w.hi.g === "m" ? "कितने" : "कितनी"} ${oblique ? w.hi.obl : w.hi.pl}`,
    `${w.pa.g === "m" ? "ਕਿੰਨੇ" : "ਕਿੰਨੀਆਂ"} ${oblique ? w.pa.obl : w.pa.pl}`,
  );

/* Goods for article-equality questions (CP-001). */
const EQ_GOODS: readonly Noun[] = [
  noun(["pen", "pens"], ["पेन", "पेन", "पेन", "पेनों", "m"], ["ਪੈੱਨ", "ਪੈੱਨ", "ਪੈੱਨ", "ਪੈੱਨਾਂ", "m"]),
  noun(["notebook", "notebooks"], ["कॉपी", "कॉपी", "कॉपियाँ", "कॉपियों", "f"], ["ਕਾਪੀ", "ਕਾਪੀ", "ਕਾਪੀਆਂ", "ਕਾਪੀਆਂ", "f"]),
  noun(["chair", "chairs"], ["कुर्सी", "कुर्सी", "कुर्सियाँ", "कुर्सियों", "f"], ["ਕੁਰਸੀ", "ਕੁਰਸੀ", "ਕੁਰਸੀਆਂ", "ਕੁਰਸੀਆਂ", "f"]),
  noun(["mango", "mangoes"], ["आम", "आम", "आम", "आमों", "m"], ["ਅੰਬ", "ਅੰਬ", "ਅੰਬ", "ਅੰਬਾਂ", "m"]),
  noun(["toy", "toys"], ["खिलौना", "खिलौने", "खिलौने", "खिलौनों", "m"], ["ਖਿਡੌਣਾ", "ਖਿਡੌਣੇ", "ਖਿਡੌਣੇ", "ਖਿਡੌਣਿਆਂ", "m"]),
  noun(["LED bulb", "LED bulbs"], ["एलईडी बल्ब", "एलईडी बल्ब", "एलईडी बल्ब", "एलईडी बल्बों", "m"], ["ਐੱਲਈਡੀ ਬੱਲਬ", "ਐੱਲਈਡੀ ਬੱਲਬ", "ਐੱਲਈਡੀ ਬੱਲਬ", "ਐੱਲਈਡੀ ਬੱਲਬਾਂ", "m"]),
];

/* Goods sold by the piece (CP-003), with realistic per-piece cost/selling pairs that give round rates. */
type PieceGood = Readonly<{ w: Noun; pairs: readonly (readonly [number, number])[]; perishable: boolean; breaks: boolean }>;
const EGG = noun(["egg", "eggs"], ["अंडा", "अंडे", "अंडे", "अंडों", "m"], ["ਆਂਡਾ", "ਆਂਡੇ", "ਆਂਡੇ", "ਆਂਡਿਆਂ", "m"]);
const BANANA = noun(["banana", "bananas"], ["केला", "केले", "केले", "केलों", "m"], ["ਕੇਲਾ", "ਕੇਲੇ", "ਕੇਲੇ", "ਕੇਲਿਆਂ", "m"]);
const ORANGE = noun(["orange", "oranges"], ["संतरा", "संतरे", "संतरे", "संतरों", "m"], ["ਸੰਤਰਾ", "ਸੰਤਰੇ", "ਸੰਤਰੇ", "ਸੰਤਰਿਆਂ", "m"]);
const PEN = EQ_GOODS[0]!;
const NOTEBOOK = EQ_GOODS[1]!;
const PIECE_GOODS: readonly PieceGood[] = [
  { w: EGG, pairs: [[5, 6], [8, 10], [10, 12], [6, 9], [8, 6], [10, 8]], perishable: true, breaks: true },
  { w: BANANA, pairs: [[4, 5], [5, 6], [4, 6], [5, 4], [8, 6], [8, 10]], perishable: true, breaks: false },
  { w: ORANGE, pairs: [[8, 10], [10, 12], [12, 15], [16, 20], [10, 8], [15, 12], [20, 16], [12, 9]], perishable: true, breaks: false },
  { w: PEN, pairs: [[10, 12], [12, 15], [20, 25], [16, 20], [20, 24], [25, 20], [15, 12], [20, 15]], perishable: false, breaks: false },
  { w: NOTEBOOK, pairs: [[40, 50], [30, 36], [50, 60], [48, 60], [60, 75], [50, 40], [60, 45], [40, 30]], perishable: false, breaks: false },
];
/** Goods whose Hindi and Punjabi nouns are masculine, for stems that ask "कितने … ?" with a plural verb. */
const MASC_PIECE_GOODS = PIECE_GOODS.filter((p) => p.w.hi.g === "m" && p.w.pa.g === "m");

/* Goods for GST questions (CP-002): item, GST slab and a pre-tax price band that fits the item. */
type TaxGood = Readonly<{ en: string; hi: string; pa: string; hiG: Gender; paG: Gender; gst: number; prices: readonly number[]; hiObl?: string; paObl?: string }>;
const TAX_GOODS: readonly TaxGood[] = [
  { en: "a shirt", hi: "कमीज़", pa: "ਕਮੀਜ਼", hiG: "f", paG: "f", gst: 5, prices: [600, 800, 1000, 1200, 1500] },
  { en: "a kurta", hi: "कुर्ता", pa: "ਕੁੜਤਾ", hiObl: "कुर्ते", paObl: "ਕੁੜਤੇ", hiG: "m", paG: "m", gst: 5, prices: [800, 1000, 1200, 1500, 1600] },
  { en: "a saree", hi: "साड़ी", pa: "ਸਾੜੀ", hiG: "f", paG: "f", gst: 5, prices: [1000, 1200, 1500, 1600, 2000] },
  { en: "a mixer grinder", hi: "मिक्सर ग्राइंडर", pa: "ਮਿਕਸਰ ਗ੍ਰਾਈਂਡਰ", hiG: "m", paG: "m", gst: 18, prices: [2000, 2500, 3000, 3500, 4000] },
  { en: "a ceiling fan", hi: "छत का पंखा", pa: "ਛੱਤ ਵਾਲਾ ਪੱਖਾ", hiObl: "छत के पंखे", paObl: "ਛੱਤ ਵਾਲੇ ਪੱਖੇ", hiG: "m", paG: "m", gst: 18, prices: [1500, 2000, 2500, 3000] },
  { en: "an LED television", hi: "एलईडी टीवी", pa: "ਐੱਲਈਡੀ ਟੀਵੀ", hiG: "m", paG: "m", gst: 18, prices: [15000, 20000, 25000, 30000] },
  { en: "a refrigerator", hi: "रेफ्रिजरेटर", pa: "ਫਰਿੱਜ", hiG: "m", paG: "m", gst: 18, prices: [18000, 20000, 25000, 30000] },
  { en: "a washing machine", hi: "वॉशिंग मशीन", pa: "ਵਾਸ਼ਿੰਗ ਮਸ਼ੀਨ", hiG: "f", paG: "f", gst: 18, prices: [15000, 18000, 20000, 25000] },
];
const GST: Tri = T3("GST", "जीएसटी", "ਜੀਐੱਸਟੀ");
const bare = (t: TaxGood) => t.en.replace(/^an? /, "");

/* ---------------- distractors ---------------- */

/** Three wrong "x% profit/loss" options: the opposite direction first, then the given traps, then nearby rates. */
function percentWrongs(correct: number, profit: boolean, traps: readonly number[]): Record<Lang, string[]> {
  return perLang((l) => {
    const out: string[] = [];
    const seen = new Set<string>([`${g(correct)}|${profit}`]);
    const add = (p: number, pr: boolean) => {
      if (!Number.isFinite(p) || p <= 0 || p >= 100 || out.length >= 3) return;
      const key = `${g(p)}|${pr}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push(`${g(p)}% ${dirWord(l, pr)}`);
    };
    add(correct, !profit);
    traps.forEach((p) => add(p, profit));
    [correct + 5, correct - 5, correct + 10, correct * 2].forEach((p) => add(p, profit));
    return out;
  });
}
function plainPercentWrongs(correct: number, traps: readonly number[]): Record<Lang, string[]> {
  const out: string[] = [];
  const seen = new Set<string>([g(correct)]);
  const add = (p: number) => {
    if (!Number.isFinite(p) || p <= 0 || p >= 100 || out.length >= 3) return;
    if (seen.has(g(p))) return;
    seen.add(g(p));
    out.push(`${g(p)}%`);
  };
  traps.forEach(add);
  [correct + 5, correct - 5, correct + 10, correct * 2].forEach(add);
  return perLang(() => [...out]);
}
/** Wrong rupee options: the given traps first, then amounts a little above and below the answer. */
function moneyWrongs(correct: number, traps: readonly number[]): Record<Lang, string[]> {
  const out: string[] = [];
  const seen = new Set<string>([g(correct)]);
  const add = (v: number) => {
    if (!Number.isFinite(v) || v <= 0 || out.length >= 3) return;
    if (seen.has(g(v))) return;
    seen.add(g(v));
    out.push(rs(v));
  };
  traps.forEach(add);
  const step = correct >= 10000 ? 1000 : correct >= 1000 ? 100 : correct >= 100 ? 10 : 5;
  [correct + step, correct - step, correct + 2 * step, correct - 2 * step].forEach(add);
  return perLang(() => [...out]);
}
function countWrongs(correct: number, w: Noun, traps: readonly number[]): Record<Lang, string[]> {
  const nums: number[] = [];
  const seen = new Set<number>([correct]);
  const add = (v: number) => {
    if (!isInt(v) || v <= 1 || seen.has(v) || nums.length >= 3) return;
    seen.add(v);
    nums.push(v);
  };
  traps.forEach(add);
  [correct + 1, correct - 1, correct + 2, correct - 2, correct * 2].forEach(add);
  return perLang((l) => nums.map((n) => cnt(n, w, l)));
}

/* ---------------- CP-001: article equality ---------------- */

/** Working for "cost of x items = selling price of y items". */
function equalityLines(x: number, y: number, w: Noun): Record<Lang, string[]> {
  const L = lcm(x, y), c = L / x, s = L / y, profit = s > c, d = Math.abs(s - c), p = (d / c) * 100;
  return perLang((l) => [
    by(
      l,
      `Take an amount that both ${x} and ${y} divide exactly, say ${rs(L)}. Then ${cnt(x, w, l)} cost ${rs(L)}, and ${cnt(y, w, l)} also sell for ${rs(L)}.`,
      `ऐसी राशि मान लें जो ${x} और ${y} दोनों से पूरी बँट जाए, जैसे ${rs(L)}। तब ${cnt(x, w, l, true)} का क्रय मूल्य ${rs(L)} है और ${cnt(y, w, l, true)} का विक्रय मूल्य भी ${rs(L)} है।`,
      `ਅਜਿਹੀ ਰਕਮ ਮੰਨ ਲਓ ਜੋ ${x} ਅਤੇ ${y} ਦੋਵਾਂ ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਵੇ, ਜਿਵੇਂ ${rs(L)}। ਤਾਂ ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ${rs(L)} ਹੈ ਅਤੇ ${cnt(y, w, l, true)} ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਵੀ ${rs(L)} ਹੈ।`,
    ),
    by(l, `So ${one(w, l)} costs and sells for`, `इसलिए ${one(w, l)} का क्रय मूल्य और विक्रय मूल्य है`, `ਇਸ ਲਈ ${one(w, l)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਹੈ`),
    math(`\\frac{${L}}{${x}}=${c},\\qquad \\frac{${L}}{${y}}=${s}`),
    by(
      l,
      `That is ${amountOf(l, d, profit)} on each ${w.en.sg} that costs ${rs(c)}.`,
      `यानी ${rs(c)} ${w.hi.g === "m" ? "वाले" : "वाली"} हर ${w.hi.sgObl} पर ${amountOf(l, d, profit)} ${happens(l, profit)}।`,
      `ਯਾਨੀ ${rs(c)} ${w.pa.g === "m" ? "ਵਾਲੇ" : "ਵਾਲੀ"} ਹਰ ${w.pa.sgObl} 'ਤੇ ${amountOf(l, d, profit)} ${happens(l, profit)}।`,
    ),
    math(`\\frac{${d}}{${c}}\\times100=${pct(p)}`),
  ]);
}

/** [cost count x, selling count y] with x > y and a round profit rate. */
const PROFIT_EQ_PAIRS = [[11, 10], [12, 10], [15, 12], [20, 16], [24, 20], [18, 15], [25, 20], [22, 20], [30, 25], [9, 8]] as const;
/** [cost count x, selling count y] with x < y and a round loss rate. */
const LOSS_EQ_PAIRS = [[16, 20], [15, 20], [18, 20], [12, 15], [20, 25], [24, 30], [9, 10], [30, 40], [18, 24], [8, 10]] as const;

function equalityCase(qlId: string, rng: Rng, pairs: readonly (readonly [number, number])[], profit: boolean): Pnl002Case {
  const w = pick(rng, EQ_GOODS);
  const [x, y] = pick(rng, pairs);
  const p = (Math.abs(x - y) / y) * 100;
  return {
    qlId, cpId: "PNL2-CP-001", taskKind: "EQUAL_COST_SP_ARTICLES_TO_RESULT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `The cost price of ${cnt(x, w, l)} is equal to the selling price of ${cnt(y, w, l)}. ${RESULT_Q.en}`,
        `${cnt(x, w, l, true)} का क्रय मूल्य ${cnt(y, w, l, true)} के विक्रय मूल्य के बराबर है। ${RESULT_Q.hi}`,
        `${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ${cnt(y, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ। ${RESULT_Q.pa}`,
      ),
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(Math.abs(x - y) / x) * 100]),
    explanation: equalityLines(x, y, w),
    variables: { costArticles: x, sellArticles: y },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}
const ql001 = (rng: Rng) => equalityCase("PNL2-QL-001", rng, PROFIT_EQ_PAIRS, true);
const ql002 = (rng: Rng) => equalityCase("PNL2-QL-002", rng, LOSS_EQ_PAIRS, false);

/** [items sold x, items whose selling price equals the gain n]: gain% = n / (x - n). */
const GAIN_SP_SETS = [[12, 2], [10, 2], [15, 3], [20, 4], [11, 1], [6, 1], [24, 4], [30, 5], [22, 2], [25, 5]] as const;
function ql003(rng: Rng): Pnl002Case {
  const w = pick(rng, EQ_GOODS);
  const [x, n] = pick(rng, GAIN_SP_SETS);
  const m = x - n, p = (n / m) * 100;
  const lead = perLang((l) =>
    by(
      l,
      `Selling price of ${cnt(x, w, l)} = cost price of ${cnt(x, w, l)} + profit. The profit is the selling price of ${cnt(n, w, l)}, so the cost price of ${cnt(x, w, l)} equals the selling price of the other ${x} − ${n} = ${cnt(m, w, l)}.`,
      `${cnt(x, w, l, true)} का विक्रय मूल्य = ${cnt(x, w, l, true)} का क्रय मूल्य + लाभ। लाभ ${cnt(n, w, l, true)} के विक्रय मूल्य के बराबर है, इसलिए ${cnt(x, w, l, true)} का क्रय मूल्य बाकी ${x} − ${n} = ${cnt(m, w, l, true)} के विक्रय मूल्य के बराबर है।`,
      `${cnt(x, w, l, true)} ਦਾ ਵਿਕਰੀ ਮੁੱਲ = ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ + ਮੁਨਾਫ਼ਾ। ਮੁਨਾਫ਼ਾ ${cnt(n, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਬਾਕੀ ${x} − ${n} = ${cnt(m, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ।`,
    ),
  );
  const body = equalityLines(x, m, w);
  return {
    qlId: "PNL2-QL-003", cpId: "PNL2-CP-001", taskKind: "ARTICLE_GAIN_EQUALS_SP_OF_ARTICLES_TO_RATE",
    stem: perLang((l) =>
      by(
        l,
        `By selling ${cnt(x, w, l)}, a shopkeeper makes a profit equal to the selling price of ${cnt(n, w, l)}. Find the profit percentage.`,
        `${cnt(x, w, l)} बेचने पर एक दुकानदार को ${cnt(n, w, l, true)} के विक्रय मूल्य के बराबर लाभ होता है। लाभ प्रतिशत ज्ञात कीजिए।`,
        `${cnt(x, w, l)} ਵੇਚਣ 'ਤੇ ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ${cnt(n, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
      ),
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [(n / x) * 100, (n / (x + n)) * 100]),
    explanation: perLang((l) => [lead[l], ...body[l]]),
    variables: { soldArticles: x, gainArticles: n },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

/** [items sold x, items whose selling price equals the loss n]: loss% = n / (x + n). */
const LOSS_SP_SETS = [[20, 5], [15, 5], [18, 2], [16, 4], [30, 10], [9, 1], [12, 3], [8, 2], [24, 6], [27, 3]] as const;
function ql004(rng: Rng): Pnl002Case {
  const w = pick(rng, EQ_GOODS);
  const [x, n] = pick(rng, LOSS_SP_SETS);
  const M = x + n, p = (n / M) * 100;
  const lead = perLang((l) =>
    by(
      l,
      `Cost price of ${cnt(x, w, l)} = selling price of ${cnt(x, w, l)} + loss. The loss is the selling price of ${cnt(n, w, l)}, so the cost price of ${cnt(x, w, l)} equals the selling price of ${x} + ${n} = ${cnt(M, w, l)}.`,
      `${cnt(x, w, l, true)} का क्रय मूल्य = ${cnt(x, w, l, true)} का विक्रय मूल्य + हानि। हानि ${cnt(n, w, l, true)} के विक्रय मूल्य के बराबर है, इसलिए ${cnt(x, w, l, true)} का क्रय मूल्य ${x} + ${n} = ${cnt(M, w, l, true)} के विक्रय मूल्य के बराबर है।`,
      `${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ = ${cnt(x, w, l, true)} ਦਾ ਵਿਕਰੀ ਮੁੱਲ + ਘਾਟਾ। ਘਾਟਾ ${cnt(n, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ${x} + ${n} = ${cnt(M, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ।`,
    ),
  );
  const body = equalityLines(x, M, w);
  return {
    qlId: "PNL2-QL-004", cpId: "PNL2-CP-001", taskKind: "ARTICLE_LOSS_EQUALS_SP_OF_ARTICLES_TO_RATE",
    stem: perLang((l) =>
      by(
        l,
        `By selling ${cnt(x, w, l)}, a trader suffers a loss equal to the selling price of ${cnt(n, w, l)}. Find the loss percentage.`,
        `${cnt(x, w, l)} बेचने पर एक व्यापारी को ${cnt(n, w, l, true)} के विक्रय मूल्य के बराबर हानि होती है। हानि प्रतिशत ज्ञात कीजिए।`,
        `${cnt(x, w, l)} ਵੇਚਣ 'ਤੇ ਇੱਕ ਵਪਾਰੀ ਨੂੰ ${cnt(n, w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਘਾਟਾ ਪੈਂਦਾ ਹੈ। ਘਾਟਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
      ),
    ),
    answer: pctAnswer(p, false),
    distractors: percentWrongs(p, false, [(n / x) * 100, (n / (x - n)) * 100]),
    explanation: perLang((l) => [lead[l], ...body[l]]),
    variables: { soldArticles: x, lossArticles: n },
    numeric: p, numericKind: "PERCENT_LOSS",
  };
}

/** [items sold x, items whose cost price equals the gain n]: gain% = n / x. */
const GAIN_CP_SETS = [[20, 4], [25, 5], [10, 2], [16, 4], [20, 5], [30, 3], [40, 10], [12, 3], [15, 3], [50, 10]] as const;
function ql015(rng: Rng): Pnl002Case {
  const w = pick(rng, EQ_GOODS);
  const [x, n] = pick(rng, GAIN_CP_SETS);
  const p = (n / x) * 100;
  return {
    qlId: "PNL2-QL-015", cpId: "PNL2-CP-001", taskKind: "ARTICLE_GAIN_EQUALS_CP_OF_ARTICLES_TO_RATE",
    stem: perLang((l) =>
      by(
        l,
        `By selling ${cnt(x, w, l)}, a shopkeeper makes a profit equal to the cost price of ${cnt(n, w, l)}. Find the profit percentage.`,
        `${cnt(x, w, l)} बेचने पर एक दुकानदार को ${cnt(n, w, l, true)} के क्रय मूल्य के बराबर लाभ होता है। लाभ प्रतिशत ज्ञात कीजिए।`,
        `${cnt(x, w, l)} ਵੇਚਣ 'ਤੇ ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੂੰ ${cnt(n, w, l, true)} ਦੇ ਖਰੀਦ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ। ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
      ),
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [(n / (x - n)) * 100, (n / (x + n)) * 100]),
    explanation: perLang((l) => [
      by(
        l,
        `Count everything in "cost of one ${w.en.sg}". The ${cnt(x, w, l)} cost ${x} of these, and the profit is worth ${n} of them.`,
        `हर चीज़ को "${one(w, l)} के क्रय मूल्य" में गिनें। ${cnt(x, w, l, true)} का क्रय मूल्य ऐसे ${x} हिस्से है, और लाभ ऐसे ${n} हिस्से है।`,
        `ਹਰ ਚੀਜ਼ ਨੂੰ "${one(w, l)} ਦੇ ਖਰੀਦ ਮੁੱਲ" ਵਿੱਚ ਗਿਣੋ। ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਅਜਿਹੇ ${x} ਹਿੱਸੇ ਹੈ, ਅਤੇ ਮੁਨਾਫ਼ਾ ਅਜਿਹੇ ${n} ਹਿੱਸੇ ਹੈ।`,
      ),
      by(l, `Profit as a percentage of the cost:`, `क्रय मूल्य पर लाभ प्रतिशत:`, `ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ:`),
      math(`\\frac{${n}}{${x}}\\times100=${pct(p)}`),
    ]),
    variables: { soldArticles: x, gainCostArticles: n },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

/** [cost count x, rate p, profit?]: the selling price of y items equals the cost of x, y = 100x / (100 ± p). */
const FIND_COUNT_SETS = [
  [24, 20, true], [25, 25, true], [33, 10, true], [30, 25, true], [36, 20, true], [22, 10, true], [15, 25, true], [18, 20, true],
  [16, 20, false], [12, 20, false], [18, 10, false], [21, 30, false], [24, 20, false], [15, 25, false],
] as const;
function ql016(rng: Rng): Pnl002Case {
  const w = pick(rng, EQ_GOODS);
  const [x, p, profit] = pick(rng, FIND_COUNT_SETS);
  const k = profit ? 100 + p : 100 - p, y = (x * 100) / k;
  return {
    qlId: "PNL2-QL-016", cpId: "PNL2-CP-001", taskKind: "EQUAL_COST_SP_RATE_TO_ARTICLE_COUNT",
    stem: perLang((l) =>
      by(
        l,
        `If a shopkeeper makes a ${profit ? "profit" : "loss"} of ${p}%, the cost price of ${cnt(x, w, l)} is equal to the selling price of how many ${w.en.pl}?`,
        `यदि दुकानदार को ${p}% ${dirWord(l, profit)} ${happens(l, profit)}, तो ${cnt(x, w, l, true)} का क्रय मूल्य ${howMany(w, l, true)} के विक्रय मूल्य के बराबर है?`,
        `ਜੇ ਦੁਕਾਨਦਾਰ ਨੂੰ ${p}% ${dirWord(l, profit)} ਹੁੰਦਾ ਹੈ, ਤਾਂ ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ${howMany(w, l, true)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ?`,
      ),
    ),
    answer: perLang((l) => cnt(y, w, l)),
    distractors: countWrongs(y, w, [(x * 100) / (profit ? 100 - p : 100 + p), (x * (profit ? 100 - p : 100 + p)) / 100, (x * k) / 100]),
    explanation: perLang((l) => [
      by(
        l,
        `Take the cost of ${one(w, l)} as ₹100. With a ${p}% ${profit ? "profit" : "loss"}, ${one(w, l)} sells for ${rs(k)}.`,
        `${one(w, l)} का क्रय मूल्य ₹100 मान लें। ${p}% ${dirWord(l, profit)} पर ${one(w, l)} का विक्रय मूल्य ${rs(k)} होगा।`,
        `${one(w, l)} ਦਾ ਖਰੀਦ ਮੁੱਲ ₹100 ਮੰਨ ਲਓ। ${p}% ${profit ? "ਮੁਨਾਫ਼ੇ" : "ਘਾਟੇ"} 'ਤੇ ${one(w, l)} ਦਾ ਵਿਕਰੀ ਮੁੱਲ ${rs(k)} ਹੋਵੇਗਾ।`,
      ),
      by(
        l,
        `Then ${cnt(x, w, l)} cost ${rs(x * 100)}. Divide this by the selling price of one ${w.en.sg} to see how many ${w.en.pl} sell for the same amount.`,
        `तब ${cnt(x, w, l, true)} का क्रय मूल्य ${rs(x * 100)} है। इसे ${one(w, l)} के विक्रय मूल्य से भाग दें, तो पता चलता है कि इतनी ही राशि में ${howMany(w, l)} ${w.hi.g === "m" ? "बिकते" : "बिकती"} हैं।`,
        `ਤਾਂ ${cnt(x, w, l, true)} ਦਾ ਖਰੀਦ ਮੁੱਲ ${rs(x * 100)} ਹੈ। ਇਸ ਨੂੰ ${one(w, l)} ਦੇ ਵਿਕਰੀ ਮੁੱਲ ਨਾਲ ਭਾਗ ਕਰੋ, ਤਾਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਇੰਨੀ ਹੀ ਰਕਮ ਵਿੱਚ ${howMany(w, l)} ${w.pa.g === "m" ? "ਵਿਕਦੇ" : "ਵਿਕਦੀਆਂ"} ਹਨ।`,
      ),
      math(`\\frac{${x}\\times100}{${k}}=${g(y)}`),
    ]),
    variables: { costArticles: x, ratePercent: p, direction: profit ? "profit" : "loss" },
    numeric: y, numericKind: "COUNT",
  };
}

/* ---------------- CP-002: GST ---------------- */

/** "कमीज़ खरीदी" / "कुर्ता खरीदा"; Punjabi "ਖਰੀਦੀ" / "ਖਰੀਦਿਆ". */
const bought = (t: TaxGood, l: Lang) => by(l, "bought", t.hiG === "m" ? "खरीदा" : "खरीदी", t.paG === "m" ? "ਖਰੀਦਿਆ" : "ਖਰੀਦੀ");
const anItem = (t: TaxGood, l: Lang) => by(l, t.en, `एक ${t.hi}`, `ਇੱਕ ${t.pa}`);
/** Before का/के/ਦਾ/ਲਈ: "एक कुर्ते का", "ਇੱਕ ਛੱਤ ਵਾਲੇ ਪੱਖੇ ਦਾ". */
const anItemObl = (t: TaxGood, l: Lang) => by(l, t.en, `एक ${t.hiObl ?? t.hi}`, `ਇੱਕ ${t.paObl ?? t.pa}`);

function ql005(rng: Rng): Pnl002Case {
  const t = pick(rng, TAX_GOODS), P = pick(rng, t.prices), gr = t.gst;
  const tax = (P * gr) / 100, B = P + tax;
  return {
    qlId: "PNL2-QL-005", cpId: "PNL2-CP-002", taskKind: "PRICE_AND_GST_TO_BILL",
    stem: perLang((l) =>
      by(
        l,
        `The price of ${t.en} before tax is ${rs(P)}. GST at ${gr}% is added to this price. What is the total bill?`,
        `${anItemObl(t, l)} का कर से पहले का मूल्य ${rs(P)} है। इस मूल्य पर ${gr}% ${GST.hi} जोड़ा जाता है। कुल बिल कितना होगा?`,
        `${anItemObl(t, l)} ਦਾ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ${rs(P)} ਹੈ। ਇਸ ਮੁੱਲ 'ਤੇ ${gr}% ${GST.pa} ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ। ਕੁੱਲ ਬਿੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
      ),
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [P - tax, tax, P + 2 * tax]),
    explanation: perLang((l) => [
      by(l, `The tax is ${gr}% of the price before tax.`, `कर, कर से पहले के मूल्य का ${gr}% है।`, `ਟੈਕਸ, ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੁੱਲ ਦਾ ${gr}% ਹੈ।`),
      math(`${P}\\times\\frac{${gr}}{100}=${g(tax)}`),
      by(l, `Add the tax to the price to get the bill.`, `बिल पाने के लिए कर को मूल्य में जोड़ें।`, `ਬਿੱਲ ਲਈ ਟੈਕਸ ਨੂੰ ਮੁੱਲ ਵਿੱਚ ਜੋੜੋ।`),
      math(`${P}+${g(tax)}=${g(B)}`),
    ]),
    variables: { priceBeforeTax: P, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

/** "The bill is 118% of the price before tax." */
const inclusiveLine = (l: Lang, gr: number) =>
  by(
    l,
    `The bill is the price before tax plus ${gr}% of it, so the bill is ${100 + gr}% of the price before tax.`,
    `बिल = कर से पहले का मूल्य + उसका ${gr}%, इसलिए बिल कर से पहले के मूल्य का ${100 + gr}% है।`,
    `ਬਿੱਲ = ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ + ਉਸ ਦਾ ${gr}%, ਇਸ ਲਈ ਬਿੱਲ ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੁੱਲ ਦਾ ${100 + gr}% ਹੈ।`,
  );

function ql006(rng: Rng): Pnl002Case {
  const t = pick(rng, TAX_GOODS), P = pick(rng, t.prices), gr = t.gst;
  const B = (P * (100 + gr)) / 100, tax = B - P;
  return {
    qlId: "PNL2-QL-006", cpId: "PNL2-CP-002", taskKind: "INCLUSIVE_BILL_TO_PRICE_BEFORE_TAX",
    stem: perLang((l) =>
      by(
        l,
        `The bill for ${t.en} is ${rs(B)}, including GST at ${gr}%. What was its price before tax?`,
        `${anItemObl(t, l)} का बिल ${rs(B)} है, जिसमें ${gr}% ${GST.hi} शामिल है। कर से पहले उसका मूल्य कितना था?`,
        `${anItemObl(t, l)} ਦਾ ਬਿੱਲ ${rs(B)} ਹੈ, ਜਿਸ ਵਿੱਚ ${gr}% ${GST.pa} ਸ਼ਾਮਲ ਹੈ। ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?`,
      ),
    ),
    answer: moneyAnswer(P),
    distractors: moneyWrongs(P, [(B * (100 - gr)) / 100, B - tax / 2, P - tax]),
    explanation: perLang((l) => [
      inclusiveLine(l, gr),
      by(l, `So divide the bill by ${100 + gr} and multiply by 100.`, `इसलिए बिल को ${100 + gr} से भाग देकर 100 से गुणा करें।`, `ਇਸ ਲਈ ਬਿੱਲ ਨੂੰ ${100 + gr} ਨਾਲ ਭਾਗ ਕਰਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
      math(`\\frac{${B}\\times100}{${100 + gr}}=${P}`),
      by(l, `Taking ${gr}% off the bill would be wrong, because the tax was worked out on the lower price.`, `बिल में से सीधे ${gr}% घटाना गलत होगा, क्योंकि कर कम मूल्य पर लगा था।`, `ਬਿੱਲ ਵਿੱਚੋਂ ਸਿੱਧਾ ${gr}% ਘਟਾਉਣਾ ਗਲਤ ਹੋਵੇਗਾ, ਕਿਉਂਕਿ ਟੈਕਸ ਘੱਟ ਮੁੱਲ 'ਤੇ ਲੱਗਿਆ ਸੀ।`),
    ]),
    variables: { billAmount: B, gstPercent: gr },
    numeric: P, numericKind: "MONEY",
  };
}

function ql007(rng: Rng): Pnl002Case {
  const t = pick(rng, TAX_GOODS), P = pick(rng, t.prices), gr = t.gst;
  const B = (P * (100 + gr)) / 100, tax = B - P;
  return {
    qlId: "PNL2-QL-007", cpId: "PNL2-CP-002", taskKind: "INCLUSIVE_BILL_TO_TAX_AMOUNT",
    stem: perLang((l) =>
      by(
        l,
        `A customer pays ${rs(B)} for ${t.en}. This amount includes GST at ${gr}%. How much of it is tax?`,
        `एक ग्राहक ${anItemObl(t, l)} के लिए ${rs(B)} देता है। इस राशि में ${gr}% ${GST.hi} शामिल है। इसमें कर कितना है?`,
        `ਇੱਕ ਗਾਹਕ ${anItemObl(t, l)} ਲਈ ${rs(B)} ਦਿੰਦਾ ਹੈ। ਇਸ ਰਕਮ ਵਿੱਚ ${gr}% ${GST.pa} ਸ਼ਾਮਲ ਹੈ। ਇਸ ਵਿੱਚ ਟੈਕਸ ਕਿੰਨਾ ਹੈ?`,
      ),
    ),
    answer: moneyAnswer(tax),
    distractors: moneyWrongs(tax, [(B * gr) / 100, tax * 2, (P * (gr - 1)) / 100]),
    explanation: perLang((l) => [
      inclusiveLine(l, gr),
      by(l, `The tax is the ${gr} parts out of these ${100 + gr} parts.`, `इन ${100 + gr} हिस्सों में से ${gr} हिस्से कर हैं।`, `ਇਨ੍ਹਾਂ ${100 + gr} ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ${gr} ਹਿੱਸੇ ਟੈਕਸ ਹਨ।`),
      math(`${B}\\times\\frac{${gr}}{${100 + gr}}=${g(tax)}`),
      by(l, `Check: the price before tax is ${rs(P)}, and ${rs(P)} + ${rs(tax)} = ${rs(B)}.`, `जाँच: कर से पहले का मूल्य ${rs(P)} है, और ${rs(P)} + ${rs(tax)} = ${rs(B)}।`, `ਜਾਂਚ: ਟੈਕਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਮੁੱਲ ${rs(P)} ਹੈ, ਅਤੇ ${rs(P)} + ${rs(tax)} = ${rs(B)}।`),
    ]),
    variables: { billAmount: B, gstPercent: gr },
    numeric: tax, numericKind: "MONEY",
  };
}

/** Dealer's cost, profit rate, selling price and GST-inclusive bill, all whole rupees. */
function dealerDraw(rng: Rng) {
  return draw(rng, () => {
    const t = pick(rng, TAX_GOODS), C = pick(rng, t.prices), p = pick(rng, [10, 20, 25]), gr = t.gst;
    const SP = (C * (100 + p)) / 100, B = (SP * (100 + gr)) / 100;
    return isInt(SP) && isInt(B) ? { t, C, p, gr, SP, B } : null;
  });
}

function ql008(rng: Rng): Pnl002Case {
  const { t, C, p, gr, SP, B } = dealerDraw(rng);
  return {
    qlId: "PNL2-QL-008", cpId: "PNL2-CP-002", taskKind: "COST_PROFIT_GST_TO_CUSTOMER_PAYMENT",
    stem: perLang((l) =>
      by(
        l,
        `A shopkeeper buys ${t.en} for ${rs(C)} and sells it at a profit of ${p}%. GST at ${gr}% is charged on the selling price. How much does the customer pay?`,
        `एक दुकानदार ${rs(C)} में ${anItem(t, l)} खरीदकर उसे ${p}% लाभ पर बेचता है। विक्रय मूल्य पर ${gr}% ${GST.hi} लगता है। ग्राहक कितना भुगतान करता है?`,
        `ਇੱਕ ਦੁਕਾਨਦਾਰ ${rs(C)} ਵਿੱਚ ${anItem(t, l)} ਖਰੀਦ ਕੇ ਉਸ ਨੂੰ ${p}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਵੇਚਦਾ ਹੈ। ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ${gr}% ${GST.pa} ਲੱਗਦਾ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ?`,
      ),
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [(C * (100 + p + gr)) / 100, SP, (C * (100 + gr)) / 100]),
    explanation: perLang((l) => [
      by(l, `First find the shopkeeper's selling price with a ${p}% profit.`, `पहले ${p}% लाभ पर दुकानदार का विक्रय मूल्य निकालें।`, `ਪਹਿਲਾਂ ${p}% ਮੁਨਾਫ਼ੇ 'ਤੇ ਦੁਕਾਨਦਾਰ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢੋ।`),
      math(`${C}\\times\\frac{${100 + p}}{100}=${g(SP)}`),
      by(l, `GST is then added on this selling price.`, `फिर इसी विक्रय मूल्य पर ${GST.hi} जोड़ा जाता है।`, `ਫਿਰ ਇਸੇ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ${GST.pa} ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।`),
      math(`${g(SP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`),
      by(l, `Adding ${p}% and ${gr}% together as ${p + gr}% would be wrong, because GST is worked out on the selling price, not on the cost.`, `${p}% और ${gr}% को जोड़कर ${p + gr}% लेना गलत होगा, क्योंकि ${GST.hi} क्रय मूल्य पर नहीं, विक्रय मूल्य पर लगता है।`, `${p}% ਅਤੇ ${gr}% ਨੂੰ ਜੋੜ ਕੇ ${p + gr}% ਲੈਣਾ ਗਲਤ ਹੋਵੇਗਾ, ਕਿਉਂਕਿ ${GST.pa} ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਨਹੀਂ, ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ।`),
    ]),
    variables: { costPrice: C, profitPercent: p, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

function ql009(rng: Rng): Pnl002Case {
  const { t, C, p, gr, SP, B } = dealerDraw(rng);
  return {
    qlId: "PNL2-QL-009", cpId: "PNL2-CP-002", taskKind: "COST_AND_GST_BILL_TO_PROFIT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `A shopkeeper bought ${t.en} for ${rs(C)}. A customer paid ${rs(B)} for it, which includes GST at ${gr}% on the selling price. Find the shopkeeper's profit percentage.`,
        `एक दुकानदार ने ${rs(C)} में ${anItem(t, l)} ${bought(t, l)}। एक ग्राहक ने इसके लिए ${rs(B)} दिए, जिसमें विक्रय मूल्य पर ${gr}% ${GST.hi} शामिल है। दुकानदार का लाभ प्रतिशत ज्ञात कीजिए।`,
        `ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੇ ${rs(C)} ਵਿੱਚ ${anItem(t, l)} ${bought(t, l)}। ਇੱਕ ਗਾਹਕ ਨੇ ਇਸ ਲਈ ${rs(B)} ਦਿੱਤੇ, ਜਿਸ ਵਿੱਚ ਵਿਕਰੀ ਮੁੱਲ 'ਤੇ ${gr}% ${GST.pa} ਸ਼ਾਮਲ ਹੈ। ਦੁਕਾਨਦਾਰ ਦਾ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਪਤਾ ਕਰੋ।`,
      ),
    ),
    answer: pctAnswer(p, true),
    distractors: percentWrongs(p, true, [((B - C) / C) * 100, p + gr]),
    explanation: perLang((l) => [
      by(l, `The tax is not the shopkeeper's money, so first take it out of the bill. The bill is ${100 + gr}% of the selling price.`, `कर दुकानदार की कमाई नहीं है, इसलिए पहले उसे बिल से हटाएँ। बिल, विक्रय मूल्य का ${100 + gr}% है।`, `ਟੈਕਸ ਦੁਕਾਨਦਾਰ ਦੀ ਕਮਾਈ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਉਸ ਨੂੰ ਬਿੱਲ ਵਿੱਚੋਂ ਕੱਢੋ। ਬਿੱਲ, ਵਿਕਰੀ ਮੁੱਲ ਦਾ ${100 + gr}% ਹੈ।`),
      math(`\\frac{${B}\\times100}{${100 + gr}}=${g(SP)}`),
      by(l, `So the profit is ${rs(SP)} − ${rs(C)} = ${rs(SP - C)} on a cost of ${rs(C)}.`, `इसलिए ${rs(C)} की लागत पर लाभ ${rs(SP)} − ${rs(C)} = ${rs(SP - C)} है।`, `ਇਸ ਲਈ ${rs(C)} ਦੀ ਲਾਗਤ 'ਤੇ ਮੁਨਾਫ਼ਾ ${rs(SP)} − ${rs(C)} = ${rs(SP - C)} ਹੈ।`),
      math(`\\frac{${g(SP - C)}}{${C}}\\times100=${pct(p)}`),
    ]),
    variables: { costPrice: C, billAmount: B, gstPercent: gr },
    numeric: p, numericKind: "PERCENT_PROFIT",
  };
}

/** Marked price, discount, discounted price and GST-inclusive bill, all whole rupees. */
function discountDraw(rng: Rng, discounts: readonly number[]) {
  return draw(rng, () => {
    const t = pick(rng, TAX_GOODS), M = pick(rng, t.prices), d = pick(rng, discounts), gr = t.gst;
    const DP = (M * (100 - d)) / 100, B = (DP * (100 + gr)) / 100;
    return isInt(DP) && isInt(B) ? { t, M, d, gr, DP, B } : null;
  });
}

function ql010(rng: Rng): Pnl002Case {
  const { t, M, d, gr, DP, B } = discountDraw(rng, [10, 15, 20, 25]);
  return {
    qlId: "PNL2-QL-010", cpId: "PNL2-CP-002", taskKind: "DISCOUNT_THEN_GST_TO_PAYABLE",
    stem: perLang((l) =>
      by(
        l,
        `The marked price of ${t.en} is ${rs(M)}. The shop gives a discount of ${d}%, and then charges GST at ${gr}% on the discounted price. How much does the customer pay?`,
        `${anItemObl(t, l)} का अंकित मूल्य ${rs(M)} है। दुकान ${d}% की छूट देती है और फिर छूट के बाद वाले मूल्य पर ${gr}% ${GST.hi} लेती है। ग्राहक कितना भुगतान करता है?`,
        `${anItemObl(t, l)} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ${rs(M)} ਹੈ। ਦੁਕਾਨ ${d}% ਛੂਟ ਦਿੰਦੀ ਹੈ ਅਤੇ ਫਿਰ ਛੂਟ ਤੋਂ ਬਾਅਦ ਵਾਲੇ ਮੁੱਲ 'ਤੇ ${gr}% ${GST.pa} ਲੈਂਦੀ ਹੈ। ਗਾਹਕ ਕਿੰਨਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ?`,
      ),
    ),
    answer: moneyAnswer(B),
    distractors: moneyWrongs(B, [(M * (100 + gr)) / 100, (M * (100 - d + gr)) / 100, DP]),
    explanation: perLang((l) => [
      by(l, `After the ${d}% discount, the price is`, `${d}% छूट के बाद मूल्य है`, `${d}% ਛੂਟ ਤੋਂ ਬਾਅਦ ਮੁੱਲ ਹੈ`),
      math(`${M}\\times\\frac{${100 - d}}{100}=${g(DP)}`),
      by(l, `GST is charged on this discounted price, not on the marked price.`, `${GST.hi} इसी छूट वाले मूल्य पर लगता है, अंकित मूल्य पर नहीं।`, `${GST.pa} ਇਸੇ ਛੂਟ ਵਾਲੇ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ, ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਨਹੀਂ।`),
      math(`${g(DP)}\\times\\frac{${100 + gr}}{100}=${g(B)}`),
    ]),
    variables: { markedPrice: M, discountPercent: d, gstPercent: gr },
    numeric: B, numericKind: "MONEY",
  };
}

function ql017(rng: Rng): Pnl002Case {
  const { t, M, d, gr, DP, B } = discountDraw(rng, [5, 10, 15, 20, 25]);
  const off = M - DP;
  return {
    qlId: "PNL2-QL-017", cpId: "PNL2-CP-002", taskKind: "MARKED_PRICE_AND_GST_BILL_TO_DISCOUNT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `The marked price of ${t.en} is ${rs(M)}. After a discount, GST at ${gr}% is charged on the reduced price, and the customer pays ${rs(B)} in all. What percentage discount was given?`,
        `${anItemObl(t, l)} का अंकित मूल्य ${rs(M)} है। छूट देने के बाद घटे हुए मूल्य पर ${gr}% ${GST.hi} लगता है, और ग्राहक कुल ${rs(B)} देता है। कितने प्रतिशत छूट दी गई?`,
        `${anItemObl(t, l)} ਦਾ ਅੰਕਿਤ ਮੁੱਲ ${rs(M)} ਹੈ। ਛੂਟ ਦੇਣ ਤੋਂ ਬਾਅਦ ਘਟੇ ਹੋਏ ਮੁੱਲ 'ਤੇ ${gr}% ${GST.pa} ਲੱਗਦਾ ਹੈ, ਅਤੇ ਗਾਹਕ ਕੁੱਲ ${rs(B)} ਦਿੰਦਾ ਹੈ। ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਛੂਟ ਦਿੱਤੀ ਗਈ?`,
      ),
    ),
    answer: plainPctAnswer(d),
    distractors: plainPercentWrongs(d, [((M - B) / M) * 100, (off / DP) * 100, d + gr]),
    explanation: perLang((l) => [
      by(l, `First remove the GST. The amount paid is ${100 + gr}% of the discounted price.`, `पहले ${GST.hi} हटाएँ। चुकाई गई राशि, छूट वाले मूल्य का ${100 + gr}% है।`, `ਪਹਿਲਾਂ ${GST.pa} ਹਟਾਓ। ਦਿੱਤੀ ਗਈ ਰਕਮ, ਛੂਟ ਵਾਲੇ ਮੁੱਲ ਦਾ ${100 + gr}% ਹੈ।`),
      math(`\\frac{${B}\\times100}{${100 + gr}}=${g(DP)}`),
      by(l, `So the discount is ${rs(M)} − ${rs(DP)} = ${rs(off)}, measured on the marked price.`, `इसलिए छूट ${rs(M)} − ${rs(DP)} = ${rs(off)} है, जो अंकित मूल्य पर गिनी जाती है।`, `ਇਸ ਲਈ ਛੂਟ ${rs(M)} − ${rs(DP)} = ${rs(off)} ਹੈ, ਜੋ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਗਿਣੀ ਜਾਂਦੀ ਹੈ।`),
      math(`\\frac{${g(off)}}{${M}}\\times100=${pct(d)}`),
    ]),
    variables: { markedPrice: M, billAmount: B, gstPercent: gr },
    numeric: d, numericKind: "PERCENT",
  };
}

/* ---------------- CP-003: dozen / per-piece / N-for-rupees ---------------- */

const pctOf = (c: number, s: number) => (Math.abs(s - c) / c) * 100;
/** "12 अंडे होते हैं" / "12 कॉपियाँ होती हैं". */
const areThere = (w: Noun, l: Lang) =>
  by(l, "", w.hi.g === "m" ? "होते हैं" : "होती हैं", w.pa.g === "m" ? "ਹੁੰਦੇ ਹਨ" : "ਹੁੰਦੀਆਂ ਹਨ");
const sellsFor = (w: Noun, l: Lang, price: number) =>
  by(l, `It sells for ${rs(price)}`, `यह ${rs(price)} में ${w.hi.g === "m" ? "बिकता" : "बिकती"} है`, `ਇਹ ${rs(price)} ਵਿੱਚ ${w.pa.g === "m" ? "ਵਿਕਦਾ" : "ਵਿਕਦੀ"} ਹੈ`);
const perPiece = (w: Noun, l: Lang, price: number) => by(l, `${rs(price)} each`, `${rs(price)} प्रति ${w.hi.sg}`, `${rs(price)} ਪ੍ਰਤੀ ${w.pa.sg}`);
/** "₹40 के 4 की दर से" / "₹40 ਦੇ 4 ਦੇ ਭਾਅ ਨਾਲ" / "at 4 for ₹40". */
const rateOf = (l: Lang, count: number, amount: number) =>
  by(l, `at ${count} for ${rs(amount)}`, `${rs(amount)} के ${count} की दर से`, `${rs(amount)} ਦੇ ${count} ਦੇ ਭਾਅ ਨਾਲ`);
const onEach = (w: Noun, l: Lang, amount: number, profit: boolean) =>
  by(
    l,
    `so there is ${amountOf(l, amount, profit)} on each ${w.en.sg}.`,
    `इसलिए हर ${w.hi.sgObl} पर ${amountOf(l, amount, profit)} ${happens(l, profit)}।`,
    `ਇਸ ਲਈ ਹਰ ${w.pa.sgObl} 'ਤੇ ${amountOf(l, amount, profit)} ${happens(l, profit)}।`,
  );

function ql011(rng: Rng): Pnl002Case {
  const it = pick(rng, PIECE_GOODS), w = it.w, [c, s] = pick(rng, it.pairs);
  const A = c * 12, profit = s > c, p = pctOf(c, s), diff = Math.abs(s - c);
  return {
    qlId: "PNL2-QL-011", cpId: "PNL2-CP-003", taskKind: "DOZEN_RATE_TO_PIECE_RESULT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `A trader buys ${w.en.pl} at ${rs(A)} a dozen and sells them at ${rs(s)} each. ${RESULT_Q.en}`,
        `एक व्यापारी ${rs(A)} प्रति दर्जन की दर से ${w.hi.pl} खरीदता है और उन्हें ${perPiece(w, l, s)} बेचता है। ${RESULT_Q.hi}`,
        `ਇੱਕ ਵਪਾਰੀ ${rs(A)} ਪ੍ਰਤੀ ਦਰਜਨ ਦੇ ਭਾਅ ਨਾਲ ${w.pa.pl} ਖਰੀਦਦਾ ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ${perPiece(w, l, s)} ਵੇਚਦਾ ਹੈ। ${RESULT_Q.pa}`,
      ),
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / s) * 100]),
    explanation: perLang((l) => [
      by(l, `A dozen is 12 ${w.en.pl}, so one ${w.en.sg} costs`, `एक दर्जन में 12 ${w.hi.pl} ${areThere(w, l)}, इसलिए ${one(w, l)} का क्रय मूल्य है`, `ਇੱਕ ਦਰਜਨ ਵਿੱਚ 12 ${w.pa.pl} ${areThere(w, l)}, ਇਸ ਲਈ ${one(w, l)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਹੈ`),
      math(`\\frac{${A}}{12}=${c}`),
      `${sellsFor(w, l, s)}, ${onEach(w, l, diff, profit)}`,
      math(`\\frac{${diff}}{${c}}\\times100=${pct(p)}`),
    ]),
    variables: { ratePerDozen: A, pieceSellingPrice: s },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

function ql012(rng: Rng): Pnl002Case {
  const { it, c, s, x, y } = draw(rng, () => {
    const it = pick(rng, PIECE_GOODS), [c, s] = pick(rng, it.pairs);
    const x = pick(rng, [4, 5, 6, 8, 10, 12]), y = pick(rng, [3, 4, 5, 6, 8, 10]);
    return x !== y ? { it, c, s, x, y } : null;
  });
  const w = it.w, R1 = c * x, R2 = s * y, profit = s > c, p = pctOf(c, s), diff = Math.abs(s - c);
  return {
    qlId: "PNL2-QL-012", cpId: "PNL2-CP-003", taskKind: "N_FOR_RUPEES_BUY_SELL_TO_RESULT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `A shopkeeper buys ${w.en.pl} ${rateOf(l, x, R1)} and sells them ${rateOf(l, y, R2)}. ${RESULT_Q.en}`,
        `एक दुकानदार ${rateOf(l, x, R1)} ${w.hi.pl} खरीदता है और ${rateOf(l, y, R2)} बेचता है। ${RESULT_Q.hi}`,
        `ਇੱਕ ਦੁਕਾਨਦਾਰ ${rateOf(l, x, R1)} ${w.pa.pl} ਖਰੀਦਦਾ ਹੈ ਅਤੇ ${rateOf(l, y, R2)} ਵੇਚਦਾ ਹੈ। ${RESULT_Q.pa}`,
      ),
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / s) * 100, (Math.abs(R2 - R1) / R1) * 100]),
    explanation: perLang((l) => [
      by(l, `Find the price of one ${w.en.sg} at each rate: buying first, then selling.`, `दोनों दरों से ${one(w, l)} का मूल्य निकालें: पहले खरीद, फिर बिक्री।`, `ਦੋਵਾਂ ਭਾਵਾਂ ਤੋਂ ${one(w, l)} ਦਾ ਮੁੱਲ ਕੱਢੋ: ਪਹਿਲਾਂ ਖਰੀਦ, ਫਿਰ ਵਿਕਰੀ।`),
      math(`\\frac{${R1}}{${x}}=${c},\\qquad \\frac{${R2}}{${y}}=${s}`),
      by(
        l,
        `The cost price is ${rs(c)} and the selling price is ${rs(s)}, ${onEach(w, l, diff, profit)}`,
        `क्रय मूल्य ${rs(c)} और विक्रय मूल्य ${rs(s)} है, ${onEach(w, l, diff, profit)}`,
        `ਖਰੀਦ ਮੁੱਲ ${rs(c)} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ${rs(s)} ਹੈ, ${onEach(w, l, diff, profit)}`,
      ),
      math(`\\frac{${diff}}{${c}}\\times100=${pct(p)}`),
    ]),
    variables: { boughtCount: x, boughtAmount: R1, soldCount: y, soldAmount: R2 },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

/** [bought x for ₹R, rate p, profit?, sell y for the same ₹R]: y·c·(100 ± p)/100 = x·c. */
const TARGET_SETS = [
  [6, 20, true, 5], [5, 25, true, 4], [10, 25, true, 8], [6, 50, true, 4], [12, 20, true, 10],
  [4, 20, false, 5], [8, 20, false, 10], [6, 25, false, 8], [9, 25, false, 12], [12, 25, false, 16],
] as const;

function ql013(rng: Rng): Pnl002Case {
  const it = pick(rng, MASC_PIECE_GOODS), w = it.w, [x, p, gain, y] = pick(rng, TARGET_SETS);
  const c = pick(rng, it.pairs)[0], R = x * c, k = gain ? 100 + p : 100 - p, costSold = (R * 100) / k;
  return {
    qlId: "PNL2-QL-013", cpId: "PNL2-CP-003", taskKind: "TARGET_RATE_TO_PIECES_PER_RUPEES",
    stem: perLang((l) =>
      gain
        ? by(
            l,
            `A vendor buys ${cnt(x, w, l)} for ${rs(R)}. How many ${w.en.pl} should be sold for ${rs(R)} to make a profit of ${p}%?`,
            `एक विक्रेता ${rs(R)} में ${cnt(x, w, l)} खरीदता है। ${p}% लाभ कमाने के लिए उसे ${rs(R)} में ${howMany(w, l)} बेचने चाहिए?`,
            `ਇੱਕ ਵਿਕਰੇਤਾ ${rs(R)} ਵਿੱਚ ${cnt(x, w, l)} ਖਰੀਦਦਾ ਹੈ। ${p}% ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਉਸ ਨੂੰ ${rs(R)} ਵਿੱਚ ${howMany(w, l)} ਵੇਚਣੇ ਚਾਹੀਦੇ ਹਨ?`,
          )
        : by(
            l,
            `A vendor buys ${cnt(x, w, l)} for ${rs(R)}. To clear the stock, the vendor accepts a loss of ${p}%. How many ${w.en.pl} will be sold for ${rs(R)}?`,
            `एक विक्रेता ${rs(R)} में ${cnt(x, w, l)} खरीदता है। माल जल्दी निकालने के लिए वह ${p}% हानि सह लेता है। अब वह ${rs(R)} में ${howMany(w, l)} बेचेगा?`,
            `ਇੱਕ ਵਿਕਰੇਤਾ ${rs(R)} ਵਿੱਚ ${cnt(x, w, l)} ਖਰੀਦਦਾ ਹੈ। ਮਾਲ ਛੇਤੀ ਕੱਢਣ ਲਈ ਉਹ ${p}% ਘਾਟਾ ਸਹਿ ਲੈਂਦਾ ਹੈ। ਹੁਣ ਉਹ ${rs(R)} ਵਿੱਚ ${howMany(w, l)} ਵੇਚੇਗਾ?`,
          ),
    ),
    answer: perLang((l) => cnt(y, w, l)),
    distractors: countWrongs(y, w, [x, (x * (gain ? 100 - p : 100 + p)) / 100, (x * k) / 100]),
    explanation: perLang((l) => [
      by(l, `One ${w.en.sg} costs`, `${one(w, l)} का क्रय मूल्य है`, `${one(w, l)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਹੈ`),
      math(`\\frac{${R}}{${x}}=${c}`),
      by(
        l,
        `For a ${p}% ${gain ? "profit" : "loss"}, the ${rs(R)} received must be ${k}% of the cost of the ${w.en.pl} sold. So those ${w.en.pl} cost`,
        `${p}% ${dirWord(l, gain)} के लिए मिलने वाले ${rs(R)}, बेचे गए ${w.hi.obl} के क्रय मूल्य का ${k}% होने चाहिए। इसलिए उन ${w.hi.obl} का क्रय मूल्य है`,
        `${p}% ${gain ? "ਮੁਨਾਫ਼ੇ" : "ਘਾਟੇ"} ਲਈ ਮਿਲਣ ਵਾਲੇ ${rs(R)}, ਵੇਚੇ ਗਏ ${w.pa.obl} ਦੇ ਖਰੀਦ ਮੁੱਲ ਦਾ ${k}% ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ। ਇਸ ਲਈ ਉਨ੍ਹਾਂ ${w.pa.obl} ਦਾ ਖਰੀਦ ਮੁੱਲ ਹੈ`,
      ),
      math(`\\frac{${R}\\times100}{${k}}=${g(costSold)}`),
      by(l, `At ${rs(c)} each, the number of ${w.en.pl} is`, `${rs(c)} प्रति ${w.hi.sg} के हिसाब से इतने ${w.hi.pl} हुए`, `${rs(c)} ਪ੍ਰਤੀ ${w.pa.sg} ਦੇ ਹਿਸਾਬ ਨਾਲ ਇੰਨੇ ${w.pa.pl} ਬਣਦੇ ਹਨ`),
      math(`\\frac{${g(costSold)}}{${c}}=${y}`),
    ]),
    variables: { boughtCount: x, amount: R, targetPercent: p, targetDirection: gain ? "profit" : "loss" },
    numeric: y, numericKind: "COUNT",
  };
}

type SpoilCombo = Readonly<{ it: PieceGood; c: number; d: number; w: number; s: number; profit: boolean; p: number }>;
/** Perishable lots where a few pieces are lost and the rest give a round result rate (5% to 40%). */
const SPOIL_COMBOS: readonly SpoilCombo[] = (() => {
  const out: SpoilCombo[] = [];
  for (const it of PIECE_GOODS.filter((p) => p.perishable)) {
    const costs = [...new Set(it.pairs.map(([c]) => c))];
    const sells = [...new Set(it.pairs.map(([, s]) => s))];
    for (const c of costs)
      for (const d of [2, 3, 4, 5])
        for (const w of [2, 3, 4, 5, 6, 8])
          for (const s of sells) {
            if (w * 5 > 12 * d) continue;
            const cost = 12 * c * d, rev = s * (12 * d - w), diff = rev - cost, p = (Math.abs(diff) * 100) / cost;
            if (diff !== 0 && isInt(p) && p >= 5 && p <= 40) out.push({ it, c, d, w, s, profit: diff > 0, p });
          }
  }
  return out;
})();

function ql014(rng: Rng): Pnl002Case {
  const { it, c, d, w: lost, s, profit, p } = pick(rng, SPOIL_COMBOS);
  const w = it.w, A = c * 12, cost = A * d, k = 12 * d - lost, rev = s * k, diff = Math.abs(rev - cost);
  const lostLine = (l: Lang) =>
    it.breaks
      ? by(l, `Of these, ${cnt(lost, w, l)} break`, `इनमें से ${cnt(lost, w, l)} टूट जाते हैं`, `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${cnt(lost, w, l)} ਟੁੱਟ ਜਾਂਦੇ ਹਨ`)
      : by(l, `Of these, ${cnt(lost, w, l)} go bad`, `इनमें से ${cnt(lost, w, l)} खराब हो जाते हैं`, `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${cnt(lost, w, l)} ਖ਼ਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ`);
  return {
    qlId: "PNL2-QL-014", cpId: "PNL2-CP-003", taskKind: "DOZENS_WITH_SPOILAGE_TO_RESULT_RATE",
    stem: perLang((l) =>
      by(
        l,
        `A seller buys ${d} dozen ${w.en.pl} at ${rs(A)} a dozen. ${lostLine(l)}, and the rest are sold at ${rs(s)} each. ${RESULT_Q.en}`,
        `एक विक्रेता ${rs(A)} प्रति दर्जन की दर से ${d} दर्जन ${w.hi.pl} खरीदता है। ${lostLine(l)} और बाकी ${w.hi.pl} ${perPiece(w, l, s)} बेचे जाते हैं। ${RESULT_Q.hi}`,
        `ਇੱਕ ਵਿਕਰੇਤਾ ${rs(A)} ਪ੍ਰਤੀ ਦਰਜਨ ਦੇ ਭਾਅ ਨਾਲ ${d} ਦਰਜਨ ${w.pa.pl} ਖਰੀਦਦਾ ਹੈ। ${lostLine(l)} ਅਤੇ ਬਾਕੀ ${w.pa.pl} ${perPiece(w, l, s)} ਵੇਚੇ ਜਾਂਦੇ ਹਨ। ${RESULT_Q.pa}`,
      ),
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [(diff / rev) * 100, pctOf(c, s)]),
    explanation: perLang((l) => [
      by(l, `${d} dozen is ${12 * d} ${w.en.pl}. The total cost is`, `${d} दर्जन में ${12 * d} ${w.hi.pl} ${areThere(w, l)}। कुल क्रय मूल्य है`, `${d} ਦਰਜਨ ਵਿੱਚ ${12 * d} ${w.pa.pl} ${areThere(w, l)}। ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ਹੈ`),
      math(`${d}\\times${A}=${cost}`),
      by(l, `Only ${12 * d} − ${lost} = ${k} ${w.en.pl} are left to sell. They bring in`, `बेचने के लिए केवल ${12 * d} − ${lost} = ${k} ${w.hi.pl} बचते हैं। इनसे मिलते हैं`, `ਵੇਚਣ ਲਈ ਸਿਰਫ਼ ${12 * d} − ${lost} = ${k} ${w.pa.pl} ਬਚਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਤੋਂ ਮਿਲਦੇ ਹਨ`),
      math(`${k}\\times${s}=${rev}`),
      by(
        l,
        `Against the cost of ${rs(cost)}, this is ${amountOf(l, diff, profit)}.`,
        `${rs(cost)} के क्रय मूल्य की तुलना में यह ${amountOf(l, diff, profit)} है।`,
        `${rs(cost)} ਦੇ ਖਰੀਦ ਮੁੱਲ ਦੇ ਮੁਕਾਬਲੇ ਇਹ ${amountOf(l, diff, profit)} ਹੈ।`,
      ),
      math(`\\frac{${diff}}{${cost}}\\times100=${pct(p)}`),
    ]),
    variables: { dozens: d, ratePerDozen: A, spoiledPieces: lost, pieceSellingPrice: s },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

type MixCombo = Readonly<{ it: PieceGood; c1: number; c2: number; s: number; profit: boolean; p: number }>;
/** Equal numbers bought at two per-piece costs, all sold at one price, with a round result rate. */
const MIX_COMBOS: readonly MixCombo[] = (() => {
  const out: MixCombo[] = [];
  for (const it of MASC_PIECE_GOODS) {
    const prices = [...new Set(it.pairs.flat())].sort((a, b) => a - b);
    for (const c1 of prices)
      for (const c2 of prices)
        for (const s of prices) {
          if (c1 >= c2 || c2 > 1.5 * c1) continue;
          const cost = c1 + c2, rev = 2 * s, p = (Math.abs(rev - cost) * 100) / cost;
          if (rev !== cost && isInt(p) && p >= 5 && p <= 40) out.push({ it, c1, c2, s, profit: rev > cost, p });
        }
  }
  return out;
})();

function ql018(rng: Rng): Pnl002Case {
  const { it, c1, c2, s, profit, p } = pick(rng, MIX_COMBOS);
  const [a1, a2, a3] = draw(rng, () => {
    const t = [pick(rng, [2, 3, 4, 5, 6]), pick(rng, [2, 3, 4, 5, 6]), pick(rng, [2, 3, 4, 5])];
    return new Set(t).size === 3 ? t : null;
  });
  const w = it.w, R1 = a1! * c1, R2 = a2! * c2, R3 = a3! * s, cost = c1 + c2, rev = 2 * s, diff = Math.abs(rev - cost);
  const pooled = (R1 + R2) / (a1! + a2!);
  return {
    qlId: "PNL2-QL-018", cpId: "PNL2-CP-003", taskKind: "EQUAL_QUANTITIES_TWO_RATES_SOLD_AT_ONE_RATE",
    stem: perLang((l) =>
      by(
        l,
        `A vendor buys some ${w.en.pl} ${rateOf(l, a1!, R1)} and an equal number ${rateOf(l, a2!, R2)}. All of them are sold ${rateOf(l, a3!, R3)}. ${RESULT_Q.en}`,
        `एक विक्रेता कुछ ${w.hi.pl} ${rateOf(l, a1!, R1)} और उतने ही ${w.hi.pl} ${rateOf(l, a2!, R2)} खरीदता है। वह सभी ${w.hi.pl} ${rateOf(l, a3!, R3)} बेच देता है। ${RESULT_Q.hi}`,
        `ਇੱਕ ਵਿਕਰੇਤਾ ਕੁਝ ${w.pa.pl} ${rateOf(l, a1!, R1)} ਅਤੇ ਓਨੇ ਹੀ ${w.pa.pl} ${rateOf(l, a2!, R2)} ਖਰੀਦਦਾ ਹੈ। ਉਹ ਸਾਰੇ ${w.pa.pl} ${rateOf(l, a3!, R3)} ਵੇਚ ਦਿੰਦਾ ਹੈ। ${RESULT_Q.pa}`,
      ),
    ),
    answer: pctAnswer(p, profit),
    distractors: percentWrongs(p, profit, [pctOf(pooled, s)]),
    explanation: perLang((l) => [
      by(l, `Price of one ${w.en.sg} at each rate:`, `हर दर पर ${one(w, l)} का मूल्य:`, `ਹਰ ਭਾਅ 'ਤੇ ${one(w, l)} ਦਾ ਮੁੱਲ:`),
      math(`\\frac{${R1}}{${a1}}=${c1},\\qquad \\frac{${R2}}{${a2}}=${c2},\\qquad \\frac{${R3}}{${a3}}=${s}`),
      by(
        l,
        `Equal numbers were bought, so think of one ${w.en.sg} from each lot. Those 2 ${w.en.pl} cost ${rs(c1)} + ${rs(c2)} = ${rs(cost)} and sell for 2 × ${rs(s)} = ${rs(rev)}.`,
        `दोनों दरों पर बराबर ${w.hi.pl} खरीदे गए, इसलिए हर ढेर से एक ${w.hi.sg} लें। इन 2 ${w.hi.obl} का क्रय मूल्य ${rs(c1)} + ${rs(c2)} = ${rs(cost)} और विक्रय मूल्य 2 × ${rs(s)} = ${rs(rev)} है।`,
        `ਦੋਵਾਂ ਭਾਵਾਂ 'ਤੇ ਬਰਾਬਰ ${w.pa.pl} ਖਰੀਦੇ ਗਏ, ਇਸ ਲਈ ਹਰ ਢੇਰ ਵਿੱਚੋਂ ਇੱਕ ${w.pa.sg} ਲਓ। ਇਨ੍ਹਾਂ 2 ${w.pa.obl} ਦਾ ਖਰੀਦ ਮੁੱਲ ${rs(c1)} + ${rs(c2)} = ${rs(cost)} ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ 2 × ${rs(s)} = ${rs(rev)} ਹੈ।`,
      ),
      by(l, `That is ${amountOf(l, diff, profit)} on a cost of ${rs(cost)}.`, `यानी ${rs(cost)} की लागत पर ${amountOf(l, diff, profit)}।`, `ਯਾਨੀ ${rs(cost)} ਦੀ ਲਾਗਤ 'ਤੇ ${amountOf(l, diff, profit)}।`),
      math(`\\frac{${diff}}{${cost}}\\times100=${pct(p)}`),
    ]),
    variables: { rate1Count: a1!, rate1Amount: R1, rate2Count: a2!, rate2Amount: R2, sellCount: a3!, sellAmount: R3 },
    numeric: p, numericKind: profit ? "PERCENT_PROFIT" : "PERCENT_LOSS",
  };
}

function ql019(rng: Rng): Pnl002Case {
  const { it, c, s, a, b, N } = draw(rng, () => {
    const it = pick(rng, MASC_PIECE_GOODS), [c, s] = pick(rng, it.pairs);
    const a = pick(rng, [3, 4, 5, 6, 10]), b = pick(rng, [3, 4, 5, 6, 10]), N = pick(rng, [24, 30, 36, 40, 48, 50, 60, 72, 80, 100, 120]);
    return s > c && a !== b ? { it, c, s, a, b, N } : null;
  });
  const w = it.w, A = a * c, B = b * s, d = s - c, P = d * N;
  return {
    qlId: "PNL2-QL-019", cpId: "PNL2-CP-003", taskKind: "N_FOR_RUPEES_RATES_TO_COUNT_FOR_PROFIT_AMOUNT",
    stem: perLang((l) =>
      by(
        l,
        `A vendor buys ${w.en.pl} ${rateOf(l, a, A)} and sells them ${rateOf(l, b, B)}. How many ${w.en.pl} must be sold to earn a profit of ${rs(P)}?`,
        `एक विक्रेता ${rateOf(l, a, A)} ${w.hi.pl} खरीदता है और ${rateOf(l, b, B)} बेचता है। ${rs(P)} का लाभ कमाने के लिए उसे ${howMany(w, l)} बेचने होंगे?`,
        `ਇੱਕ ਵਿਕਰੇਤਾ ${rateOf(l, a, A)} ${w.pa.pl} ਖਰੀਦਦਾ ਹੈ ਅਤੇ ${rateOf(l, b, B)} ਵੇਚਦਾ ਹੈ। ${rs(P)} ਦਾ ਮੁਨਾਫ਼ਾ ਕਮਾਉਣ ਲਈ ਉਸ ਨੂੰ ${howMany(w, l)} ਵੇਚਣੇ ਪੈਣਗੇ?`,
      ),
    ),
    answer: perLang((l) => cnt(N, w, l)),
    distractors: countWrongs(N, w, [P / c, P / s, N / 2, (P * a) / A + a]),
    explanation: perLang((l) => [
      by(l, `Price of one ${w.en.sg}, buying and selling:`, `${one(w, l)} का क्रय मूल्य और विक्रय मूल्य:`, `${one(w, l)} ਦਾ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ:`),
      math(`\\frac{${A}}{${a}}=${c},\\qquad \\frac{${B}}{${b}}=${s}`),
      `${by(l, `So the vendor earns ${rs(d)} on every ${w.en.sg}.`, `इसलिए हर ${w.hi.sgObl} पर ${rs(d)} का लाभ होता है।`, `ਇਸ ਲਈ ਹਰ ${w.pa.sgObl} 'ਤੇ ${rs(d)} ਦਾ ਮੁਨਾਫ਼ਾ ਹੁੰਦਾ ਹੈ।`)} ${by(l, `To earn ${rs(P)}, the number to sell is`, `${rs(P)} कमाने के लिए बेचे जाने वाले ${w.hi.obl} की संख्या है`, `${rs(P)} ਕਮਾਉਣ ਲਈ ਵੇਚੇ ਜਾਣ ਵਾਲੇ ${w.pa.obl} ਦੀ ਗਿਣਤੀ ਹੈ`)}`,
      math(`\\frac{${P}}{${d}}=${N}`),
    ]),
    variables: { boughtCount: a, boughtAmount: A, soldCount: b, soldAmount: B, targetProfit: P },
    numeric: N, numericKind: "COUNT",
  };
}

/* ---------------- public API ---------------- */

const BUILDERS: Readonly<Record<string, (rng: Rng) => Pnl002Case>> = {
  "PNL2-QL-001": ql001, "PNL2-QL-002": ql002, "PNL2-QL-003": ql003, "PNL2-QL-004": ql004,
  "PNL2-QL-005": ql005, "PNL2-QL-006": ql006, "PNL2-QL-007": ql007, "PNL2-QL-008": ql008,
  "PNL2-QL-009": ql009, "PNL2-QL-010": ql010, "PNL2-QL-011": ql011, "PNL2-QL-012": ql012,
  "PNL2-QL-013": ql013, "PNL2-QL-014": ql014, "PNL2-QL-015": ql015, "PNL2-QL-016": ql016,
  "PNL2-QL-017": ql017, "PNL2-QL-018": ql018, "PNL2-QL-019": ql019,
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
