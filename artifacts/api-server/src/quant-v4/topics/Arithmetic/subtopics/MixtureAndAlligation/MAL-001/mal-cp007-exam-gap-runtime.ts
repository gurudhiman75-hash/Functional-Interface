/**
 * MAL-CP-007: Mixture & Alligation question types that SSC/banking papers ask often but
 * the frozen 67-QL MAL-001 authority (CP-001..006) does not cover:
 *
 * - mixing two mixtures (equal amounts, given amounts, or in a given ratio)
 * - the ratio in which two mixtures must be mixed for a target strength
 * - alligation on profit percentages (including a part sold at a loss)
 * - alligation on simple-interest rates
 * - the fraction of a mixture drawn off and replaced
 * - how much of a second alloy gives a target alloy
 *
 * A standalone checkpoint served only when requested by id (MAL-QL-068..085), so the
 * frozen authority and the chapter mix stay unchanged (same pattern as AVG-CP-007,
 * NUM-CP-015 and RAP-004).
 *
 * Every question is built from constrained random data with exact fractions, solved by
 * alligation, and re-checked by a second method (mixing the parts back, or recomputing
 * profit/interest). en/hi/pa stems and step explanations are written natively from the
 * same numbers, and the wrong options are misconception answers.
 */

export const MAL_001_CP007_ID = "MAL-CP-007" as const;
export const MAL_001_CP007_RELEASE = "MAL-001-CP007-exam-gap-v1";

export type MalCp007Lang = "en" | "hi" | "pa";
export type MalCp007Difficulty = "Easy" | "Medium" | "Hard";
export type MalCp007Mode =
  | "MIX_TWO_MIXTURES"
  | "RATIO_FOR_TARGET_STRENGTH"
  | "PROFIT_PERCENT_ALLIGATION"
  | "INTEREST_RATE_ALLIGATION"
  | "FRACTION_DRAWN_OFF_AND_REPLACED"
  | "SECOND_ALLOY_QUANTITY";

export interface MalCp007Entry {
  readonly cpId: typeof MAL_001_CP007_ID;
  readonly qlId: string;
  readonly mode: MalCp007Mode;
  readonly difficulty: MalCp007Difficulty;
}

const MODES: readonly MalCp007Mode[] = [
  "MIX_TWO_MIXTURES",
  "RATIO_FOR_TARGET_STRENGTH",
  "PROFIT_PERCENT_ALLIGATION",
  "INTEREST_RATE_ALLIGATION",
  "FRACTION_DRAWN_OFF_AND_REPLACED",
  "SECOND_ALLOY_QUANTITY",
];
const LEVELS: readonly MalCp007Difficulty[] = ["Easy", "Medium", "Hard"];

export const MAL_001_CP007_ENTRIES: readonly MalCp007Entry[] = MODES.flatMap((mode, m) =>
  LEVELS.map((difficulty, v) => ({
    cpId: MAL_001_CP007_ID,
    qlId: `MAL-QL-${String(68 + m * 3 + v).padStart(3, "0")}`,
    mode,
    difficulty,
  })),
);

export function getMalCp007Entry(qlId: string): MalCp007Entry {
  const entry = MAL_001_CP007_ENTRIES.find((e) => e.qlId === qlId);
  if (!entry) throw new Error(`${qlId} is not a MAL-CP-007 question`);
  return entry;
}

export function isMalCp007QlId(value: unknown): boolean {
  return MAL_001_CP007_ENTRIES.some((e) => e.qlId === String(value ?? ""));
}

// ---------- exact arithmetic ----------

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const fr = (n: number, d = 1): Fr => {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("bad rational");
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
const isInt = (a: Fr) => a.d === 1;
const I = (n: number) => fr(n);
const reduceRatio = (p: number, q: number): [number, number] => {
  const g = gcd(p, q) || 1;
  return [p / g, q / g];
};
const ratioOf = (a: Fr, b: Fr): [number, number] => {
  const r = div(a, b);
  return [r.n, r.d];
};

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function prng(seed: string) {
  let state = hash(seed) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
const int = (rnd: () => number, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = <T>(rnd: () => number, items: readonly T[]): T => items[Math.floor(rnd() * items.length)]!;
function search<T>(rnd: () => number, make: () => T | undefined, label: string): T {
  for (let attempt = 0; attempt < 20000; attempt += 1) {
    const value = make();
    if (value !== undefined) return value;
  }
  throw new Error(`MAL-CP-007 could not build ${label}`);
}

// ---------- language helpers ----------

type L3 = { readonly en: string; readonly hi: string; readonly pa: string };
const T = (en: string, hi: string, pa: string): L3 => ({ en, hi, pa });
const fx = (x: Fr) => (x.d === 1 ? String(x.n) : `\\(\\frac{${x.n}}{${x.d}}\\)`);
const plainFrac = (x: Fr) => (x.d === 1 ? String(x.n) : `${x.n}/${x.d}`);
const groupIndian = (value: number) => {
  const s = String(value);
  if (s.length <= 3) return s;
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last}`;
};
const rs = (v: number) => `₹${groupIndian(v)}`;
const UNIT = {
  litre: T("litres", "लीटर", "ਲੀਟਰ"),
  kg: T("kg", "किग्रा", "ਕਿਲੋਗ੍ਰਾਮ"),
};
const qty = (v: number | Fr, unit: keyof typeof UNIT, lang: MalCp007Lang) =>
  `${typeof v === "number" ? v : plainFrac(v)} ${unit === "litre" && lang === "en" && v === 1 ? "litre" : UNIT[unit][lang]}`;

interface Liquid { readonly strong: L3; readonly weak: L3 }
const LIQUIDS: readonly Liquid[] = [
  { strong: T("milk", "दूध", "ਦੁੱਧ"), weak: T("water", "पानी", "ਪਾਣੀ") },
  { strong: T("spirit", "स्पिरिट", "ਸਪਿਰਿਟ"), weak: T("water", "पानी", "ਪਾਣੀ") },
  { strong: T("acid", "अम्ल", "ਤੇਜ਼ਾਬ"), weak: T("water", "पानी", "ਪਾਣੀ") },
];
const ALLOYS: readonly Liquid[] = [
  { strong: T("copper", "तांबा", "ਤਾਂਬਾ"), weak: T("zinc", "जस्ता", "ਜਿਸਤ") },
  { strong: T("gold", "सोना", "ਸੋਨਾ"), weak: T("copper", "तांबा", "ਤਾਂਬਾ") },
];
interface Good { readonly name: L3; readonly hiFem: boolean; readonly paFem: boolean }
const GOODS: readonly Good[] = [
  { name: T("sugar", "चीनी", "ਖੰਡ"), hiFem: true, paFem: true },
  { name: T("rice", "चावल", "ਚੌਲ"), hiFem: false, paFem: false },
  { name: T("tea", "चाय", "ਚਾਹ"), hiFem: true, paFem: true },
];

type Answer =
  | { kind: "ratio"; value: [number, number] }
  | { kind: "qty"; value: number; unit: keyof typeof UNIT }
  | { kind: "money"; value: number }
  | { kind: "fraction"; value: Fr };

interface Built {
  readonly stem: L3;
  readonly steps: readonly L3[];
  readonly watch: L3;
  readonly answer: Answer;
  /** Second-method result; must equal the answer exactly. */
  readonly check: Answer;
  readonly distractors: readonly Answer[];
  readonly misconceptions: readonly string[];
  readonly values: Record<string, number | string>;
}

const ratioText = ([p, q]: [number, number]) => `${p} : ${q}`;
/** "p : q", plus " = r : s" only when it reduces further. */
const ratioSteps = (p: number, q: number) => {
  const r = reduceRatio(p, q);
  return r[0] === p && r[1] === q ? `${p} : ${q}` : `${p} : ${q} = ${ratioText(r)}`;
};
const pct = (v: number) => (v < 0 ? `−${-v}` : String(v));
const parts = (n: number) => `${n} part${n === 1 ? "" : "s"}`;

function formatAnswer(a: Answer, lang: MalCp007Lang): string {
  switch (a.kind) {
    case "ratio":
      return ratioText(a.value);
    case "qty":
      return qty(a.value, a.unit, lang);
    case "money":
      return rs(a.value);
    case "fraction":
      return plainFrac(a.value);
  }
}
const sameAnswer = (a: Answer, b: Answer) => formatAnswer(a, "en") === formatAnswer(b, "en");

// ---------- builders ----------

function mixTwoMixtures(d: MalCp007Difficulty, rnd: () => number): Built {
  const liquid = pick(rnd, LIQUIDS);
  const s = search(rnd, () => {
    const a = int(rnd, 1, 9), b = int(rnd, 1, 9), c = int(rnd, 1, 9), e = int(rnd, 1, 9);
    if (gcd(a, b) !== 1 || gcd(c, e) !== 1 || a * e === b * c) return undefined;
    const t1 = a + b, t2 = c + e;
    if (t1 === t2) return undefined; // adding the ratios term by term must be a real slip
    let x: number, y: number, m = 1, n = 1, unitPart = 0;
    if (d === "Easy") {
      x = y = lcm(t1, t2) * int(rnd, 1, 3);
      if (x > 60) return undefined;
    } else if (d === "Medium") {
      x = t1 * int(rnd, 2, 8);
      y = t2 * int(rnd, 2, 8);
      if (x === y || x > 60 || y > 60) return undefined;
    } else {
      m = int(rnd, 1, 4);
      n = int(rnd, 1, 4);
      if (m === n || gcd(m, n) !== 1) return undefined;
      unitPart = lcm(t1, t2);
      if (unitPart > 30) return undefined;
      x = m * unitPart;
      y = n * unitPart;
    }
    const s1 = fr(x * a, t1), s2 = fr(y * c, t2);
    if (!isInt(s1) || !isInt(s2)) return undefined;
    const strong = add(s1, s2);
    const weak = sub(I(x + y), strong);
    if (weak.n <= 0) return undefined;
    return { a, b, c, e, t1, t2, x, y, m, n, unitPart, s1: s1.n, s2: s2.n, strong: strong.n, weak: weak.n };
  }, "MIX_TWO_MIXTURES");
  const { a, b, c, e, t1, t2, x, y, m, n, unitPart } = s;
  const S = liquid.strong, W = liquid.weak;
  const answer = reduceRatio(s.strong, s.weak);
  const w1 = x - s.s1, w2 = y - s.s2;
  const check = reduceRatio(s.strong, w1 + w2); // weak part counted vessel by vessel
  const u = (v: number, lang: MalCp007Lang) => qty(v, "litre", lang);

  const stem =
    d === "Hard"
      ? T(
          `Vessel 1 contains ${S.en} and ${W.en} in the ratio ${a} : ${b}, and vessel 2 contains them in the ratio ${c} : ${e}. The contents of the two vessels are mixed in the ratio ${m} : ${n}. What is the ratio of ${S.en} to ${W.en} in the new mixture?`,
          `पहले बर्तन में ${S.hi} : ${W.hi} = ${a} : ${b} और दूसरे बर्तन में ${S.hi} : ${W.hi} = ${c} : ${e} है। दोनों बर्तनों का मिश्रण ${m} : ${n} के अनुपात में मिलाया जाता है। नए मिश्रण में ${S.hi} : ${W.hi} कितना होगा?`,
          `ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${a} : ${b} ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${c} : ${e} ਹੈ। ਦੋਵਾਂ ਭਾਂਡਿਆਂ ਦਾ ਮਿਸ਼ਰਣ ${m} : ${n} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਨਵੇਂ ਮਿਸ਼ਰਣ ਵਿੱਚ ${S.pa} : ${W.pa} ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
        )
      : d === "Easy"
        ? T(
            `Vessel 1 contains ${S.en} and ${W.en} in the ratio ${a} : ${b}, and vessel 2 contains them in the ratio ${c} : ${e}. If ${x} litres from each vessel are poured into an empty vessel, what is the ratio of ${S.en} to ${W.en} in it?`,
            `पहले बर्तन में ${S.hi} : ${W.hi} = ${a} : ${b} और दूसरे बर्तन में ${S.hi} : ${W.hi} = ${c} : ${e} है। दोनों बर्तनों से ${x}-${x} लीटर मिश्रण लेकर एक खाली बर्तन में डाला जाता है। उसमें ${S.hi} : ${W.hi} कितना होगा?`,
            `ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${a} : ${b} ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${c} : ${e} ਹੈ। ਦੋਵਾਂ ਭਾਂਡਿਆਂ ਵਿੱਚੋਂ ${x}-${x} ਲੀਟਰ ਮਿਸ਼ਰਣ ਲੈ ਕੇ ਇੱਕ ਖਾਲੀ ਭਾਂਡੇ ਵਿੱਚ ਪਾਇਆ ਜਾਂਦਾ ਹੈ। ਉਸ ਵਿੱਚ ${S.pa} : ${W.pa} ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
          )
        : T(
            `Vessel 1 contains ${S.en} and ${W.en} in the ratio ${a} : ${b}, and vessel 2 contains them in the ratio ${c} : ${e}. If ${x} litres from vessel 1 and ${y} litres from vessel 2 are mixed, what is the ratio of ${S.en} to ${W.en} in the mixture?`,
            `पहले बर्तन में ${S.hi} : ${W.hi} = ${a} : ${b} और दूसरे बर्तन में ${S.hi} : ${W.hi} = ${c} : ${e} है। पहले बर्तन से ${x} लीटर और दूसरे बर्तन से ${y} लीटर मिश्रण मिलाया जाता है। इस मिश्रण में ${S.hi} : ${W.hi} कितना होगा?`,
            `ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${a} : ${b} ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${c} : ${e} ਹੈ। ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚੋਂ ${x} ਲੀਟਰ ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚੋਂ ${y} ਲੀਟਰ ਮਿਸ਼ਰਣ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਮਿਸ਼ਰਣ ਵਿੱਚ ${S.pa} : ${W.pa} ਕਿੰਨਾ ਹੋਵੇਗਾ?`,
          );

  const steps: L3[] = [];
  if (d === "Hard") {
    steps.push(
      T(
        `Pick an easy amount: the parts of the two vessels add to ${t1} and ${t2}, whose LCM is ${unitPart}. So take ${m} × ${unitPart} = ${x} litres of vessel 1 and ${n} × ${unitPart} = ${y} litres of vessel 2.`,
        `आसान मात्रा चुनें: दोनों बर्तनों के भागों का योग ${t1} और ${t2} है, जिनका ल.स.प. ${unitPart} है। इसलिए पहले बर्तन से ${m} × ${unitPart} = ${x} लीटर और दूसरे बर्तन से ${n} × ${unitPart} = ${y} लीटर लें।`,
        `ਸੌਖੀ ਮਾਤਰਾ ਚੁਣੋ: ਦੋਵਾਂ ਭਾਂਡਿਆਂ ਦੇ ਹਿੱਸਿਆਂ ਦਾ ਜੋੜ ${t1} ਅਤੇ ${t2} ਹੈ, ਜਿਨ੍ਹਾਂ ਦਾ ਲ.ਸ.ਵ. ${unitPart} ਹੈ। ਇਸ ਲਈ ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚੋਂ ${m} × ${unitPart} = ${x} ਲੀਟਰ ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚੋਂ ${n} × ${unitPart} = ${y} ਲੀਟਰ ਲਓ।`,
      ),
    );
  }
  steps.push(
    T(
      `From vessel 1: ${S.en} = \\(${x}\\times\\frac{${a}}{${t1}}=${s.s1}\\) litres and ${W.en} = ${x} − ${s.s1} = ${w1} litres.`,
      `पहले बर्तन से: ${S.hi} = \\(${x}\\times\\frac{${a}}{${t1}}=${s.s1}\\) लीटर और ${W.hi} = ${x} − ${s.s1} = ${w1} लीटर।`,
      `ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚੋਂ: ${S.pa} = \\(${x}\\times\\frac{${a}}{${t1}}=${s.s1}\\) ਲੀਟਰ ਅਤੇ ${W.pa} = ${x} − ${s.s1} = ${w1} ਲੀਟਰ।`,
    ),
    T(
      `From vessel 2: ${S.en} = \\(${y}\\times\\frac{${c}}{${t2}}=${s.s2}\\) litres and ${W.en} = ${y} − ${s.s2} = ${w2} litres.`,
      `दूसरे बर्तन से: ${S.hi} = \\(${y}\\times\\frac{${c}}{${t2}}=${s.s2}\\) लीटर और ${W.hi} = ${y} − ${s.s2} = ${w2} लीटर।`,
      `ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚੋਂ: ${S.pa} = \\(${y}\\times\\frac{${c}}{${t2}}=${s.s2}\\) ਲੀਟਰ ਅਤੇ ${W.pa} = ${y} − ${s.s2} = ${w2} ਲੀਟਰ।`,
    ),
    T(
      `Together: ${S.en} = ${s.s1} + ${s.s2} = ${u(s.strong, "en")} and ${W.en} = ${w1} + ${w2} = ${u(w1 + w2, "en")}. So ${S.en} : ${W.en} = ${ratioSteps(s.strong, w1 + w2)}.`,
      `कुल ${S.hi} = ${s.s1} + ${s.s2} = ${u(s.strong, "hi")} और कुल ${W.hi} = ${w1} + ${w2} = ${u(w1 + w2, "hi")}। इसलिए ${S.hi} : ${W.hi} = ${ratioSteps(s.strong, w1 + w2)}।`,
      `ਕੁੱਲ ${S.pa} = ${s.s1} + ${s.s2} = ${u(s.strong, "pa")} ਅਤੇ ਕੁੱਲ ${W.pa} = ${w1} + ${w2} = ${u(w1 + w2, "pa")}। ਇਸ ਲਈ ${S.pa} : ${W.pa} = ${ratioSteps(s.strong, w1 + w2)}।`,
    ),
  );
  const added = reduceRatio(a + c, b + e);
  const equalMix = reduceRatio(a * t2 + c * t1, b * t2 + e * t1);
  return {
    stem,
    steps,
    watch: T(
      `adding the ratios term by term, (${a} + ${c}) : (${b} + ${e}), is wrong: the two vessels have ${t1} and ${t2} parts, so their parts are not the same size.`,
      `अनुपातों को सीधे जोड़ना, (${a} + ${c}) : (${b} + ${e}), गलत है: दोनों बर्तनों में ${t1} और ${t2} भाग हैं, इसलिए उनके भाग बराबर मात्रा के नहीं हैं।`,
      `ਅਨੁਪਾਤਾਂ ਨੂੰ ਸਿੱਧਾ ਜੋੜਨਾ, (${a} + ${c}) : (${b} + ${e}), ਗਲਤ ਹੈ: ਦੋਵਾਂ ਭਾਂਡਿਆਂ ਵਿੱਚ ${t1} ਅਤੇ ${t2} ਹਿੱਸੇ ਹਨ, ਇਸ ਲਈ ਉਹਨਾਂ ਦੇ ਹਿੱਸੇ ਬਰਾਬਰ ਮਾਤਰਾ ਦੇ ਨਹੀਂ ਹਨ।`,
    ),
    answer: { kind: "ratio", value: answer },
    check: { kind: "ratio", value: check },
    distractors: [
      { kind: "ratio", value: added },
      { kind: "ratio", value: [answer[1], answer[0]] },
      { kind: "ratio", value: equalMix },
      { kind: "ratio", value: reduceRatio(s.strong + 1, s.weak) },
      { kind: "ratio", value: reduceRatio(s.strong, s.weak + 1) },
    ],
    misconceptions: ["RATIOS_ADDED_TERM_BY_TERM", "RATIO_REVERSED", "EQUAL_AMOUNTS_ASSUMED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { firstRatio: `${a}:${b}`, secondRatio: `${c}:${e}`, first: x, second: y, mixRatio: `${m}:${n}` },
  };
}

function ratioForTarget(d: MalCp007Difficulty, rnd: () => number): Built {
  const liquid = pick(rnd, LIQUIDS);
  const s = search(rnd, () => {
    const a = int(rnd, 1, 9), b = int(rnd, 1, 9), c = int(rnd, 1, 9), e = int(rnd, 1, 9);
    const g = int(rnd, 1, 9), h = int(rnd, 1, 9);
    if (gcd(a, b) !== 1 || gcd(c, e) !== 1 || gcd(g, h) !== 1) return undefined;
    const p = fr(a, a + b), q = fr(c, c + e), t = fr(g, g + h);
    // first is the stronger mixture; the target lies strictly between
    if (!(p.n * t.d > t.n * p.d && t.n * q.d > q.n * t.d)) return undefined;
    const L = lcm(lcm(a + b, c + e), g + h);
    if (d === "Easy" ? L > 20 : d === "Medium" ? L > 40 || L <= 12 : L > 90 || L <= 24) return undefined;
    const P = (p.n * L) / p.d, Q = (q.n * L) / q.d, Tg = (t.n * L) / t.d;
    const ans = reduceRatio(Tg - Q, P - Tg);
    if (ans[0] === ans[1] || ans[0] > 9 || ans[1] > 9) return undefined;
    return { a, b, c, e, g, h, L, P, Q, Tg, ans, p, q, t };
  }, "RATIO_FOR_TARGET_STRENGTH");
  const { a, b, c, e, g, h, L, P, Q, Tg, ans } = s;
  const S = liquid.strong, W = liquid.weak;
  // Second method: mix ans[0] parts of the first with ans[1] parts of the second.
  const mixed = div(add(mul(I(ans[0]), s.p), mul(I(ans[1]), s.q)), I(ans[0] + ans[1]));
  const check: [number, number] = eq(mixed, s.t) ? ans : [0, 0];
  const f = (v: number) => `\\(\\frac{${v}}{${L}}\\)`;
  const steps: L3[] = [
    T(
      `Compare the share of ${S.en} in each: vessel 1 ${fx(s.p)}, vessel 2 ${fx(s.q)}, required ${fx(s.t)}. With a common denominator of ${L}, the shares are ${f(P)}, ${f(Q)} and ${f(Tg)}.`,
      `हर मिश्रण में ${S.hi} का हिस्सा देखें: पहला बर्तन ${fx(s.p)}, दूसरा बर्तन ${fx(s.q)}, चाहिए ${fx(s.t)}। हर ${L} रखने पर ये ${f(P)}, ${f(Q)} और ${f(Tg)} हैं।`,
      `ਹਰ ਮਿਸ਼ਰਣ ਵਿੱਚ ${S.pa} ਦਾ ਹਿੱਸਾ ਵੇਖੋ: ਪਹਿਲਾ ਭਾਂਡਾ ${fx(s.p)}, ਦੂਜਾ ਭਾਂਡਾ ${fx(s.q)}, ਲੋੜੀਂਦਾ ${fx(s.t)}। ਹਰ ${L} ਰੱਖਣ ਨਾਲ ਇਹ ${f(P)}, ${f(Q)} ਅਤੇ ${f(Tg)} ਹਨ।`,
    ),
    T(
      `The extra amount in the first mixture must balance the shortfall in the second. So vessel 1 : vessel 2 = (${Tg} − ${Q}) : (${P} − ${Tg}) = ${ratioSteps(Tg - Q, P - Tg)}.`,
      `पहले मिश्रण की अधिकता से दूसरे की कमी पूरी होगी। इसलिए पहला बर्तन : दूसरा बर्तन = (${Tg} − ${Q}) : (${P} − ${Tg}) = ${ratioSteps(Tg - Q, P - Tg)}।`,
      `ਪਹਿਲੇ ਮਿਸ਼ਰਣ ਦੀ ਵਾਧੂ ਮਾਤਰਾ ਨਾਲ ਦੂਜੇ ਦੀ ਘਾਟ ਪੂਰੀ ਹੋਵੇਗੀ। ਇਸ ਲਈ ਪਹਿਲਾ ਭਾਂਡਾ : ਦੂਜਾ ਭਾਂਡਾ = (${Tg} − ${Q}) : (${P} − ${Tg}) = ${ratioSteps(Tg - Q, P - Tg)}।`,
    ),
    T(
      `Check: ${parts(ans[0])} of vessel 1 and ${parts(ans[1])} of vessel 2 give ${S.en} = \\(\\frac{${ans[0]}\\times${P}+${ans[1]}\\times${Q}}{${ans[0] + ans[1]}}=${ans[0] * P + ans[1] * Q}\\div${ans[0] + ans[1]}=${Tg}\\) out of ${L}, as required.`,
      `जाँच: पहले बर्तन के ${ans[0]} भाग और दूसरे के ${ans[1]} भाग से ${S.hi} = \\(\\frac{${ans[0]}\\times${P}+${ans[1]}\\times${Q}}{${ans[0] + ans[1]}}=${ans[0] * P + ans[1] * Q}\\div${ans[0] + ans[1]}=${Tg}\\) (${L} में से), जैसा चाहिए।`,
      `ਜਾਂਚ: ਪਹਿਲੇ ਭਾਂਡੇ ਦੇ ${ans[0]} ਹਿੱਸੇ ਅਤੇ ਦੂਜੇ ਦੇ ${ans[1]} ਹਿੱਸੇ ਨਾਲ ${S.pa} = \\(\\frac{${ans[0]}\\times${P}+${ans[1]}\\times${Q}}{${ans[0] + ans[1]}}=${ans[0] * P + ans[1] * Q}\\div${ans[0] + ans[1]}=${Tg}\\) (${L} ਵਿੱਚੋਂ), ਜਿਵੇਂ ਲੋੜੀਂਦਾ ਹੈ।`,
    ),
  ];
  const rawNumbers = a - g > 0 && g - c > 0 ? reduceRatio(g - c, a - g) : reduceRatio(Math.abs(g - c) + 1, Math.abs(a - g) + 2);
  return {
    stem: T(
      `Vessel 1 contains ${S.en} and ${W.en} in the ratio ${a} : ${b}, and vessel 2 contains them in the ratio ${c} : ${e}. In what ratio should the two be mixed to get a mixture with ${S.en} and ${W.en} in the ratio ${g} : ${h}?`,
      `पहले बर्तन में ${S.hi} : ${W.hi} = ${a} : ${b} और दूसरे बर्तन में ${S.hi} : ${W.hi} = ${c} : ${e} है। दोनों को किस अनुपात में मिलाया जाए कि नए मिश्रण में ${S.hi} : ${W.hi} = ${g} : ${h} हो?`,
      `ਪਹਿਲੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${a} : ${b} ਅਤੇ ਦੂਜੇ ਭਾਂਡੇ ਵਿੱਚ ${S.pa} : ${W.pa} = ${c} : ${e} ਹੈ। ਦੋਵਾਂ ਨੂੰ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਮਿਲਾਇਆ ਜਾਵੇ ਕਿ ਨਵੇਂ ਮਿਸ਼ਰਣ ਵਿੱਚ ${S.pa} : ${W.pa} = ${g} : ${h} ਹੋਵੇ?`,
    ),
    steps,
    watch: T(
      `put the shares (fractions) in the cross, not the ratio numbers ${a}, ${c} and ${g}. The cross answer is vessel 1 : vessel 2, so do not reverse it.`,
      `क्रॉस में हिस्से (भिन्न) रखें, अनुपात की संख्याएँ ${a}, ${c} और ${g} नहीं। क्रॉस का उत्तर पहला बर्तन : दूसरा बर्तन है, इसे उल्टा न करें।`,
      `ਕ੍ਰਾਸ ਵਿੱਚ ਹਿੱਸੇ (ਭਿੰਨਾਂ) ਰੱਖੋ, ਅਨੁਪਾਤ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ${a}, ${c} ਅਤੇ ${g} ਨਹੀਂ। ਕ੍ਰਾਸ ਦਾ ਉੱਤਰ ਪਹਿਲਾ ਭਾਂਡਾ : ਦੂਜਾ ਭਾਂਡਾ ਹੈ, ਇਸ ਨੂੰ ਉਲਟਾ ਨਾ ਕਰੋ।`,
    ),
    answer: { kind: "ratio", value: ans },
    check: { kind: "ratio", value: check },
    distractors: [
      { kind: "ratio", value: [ans[1], ans[0]] },
      { kind: "ratio", value: rawNumbers },
      { kind: "ratio", value: reduceRatio(a + b, c + e) },
      { kind: "ratio", value: reduceRatio(ans[0] + 1, ans[1]) },
      { kind: "ratio", value: reduceRatio(ans[0], ans[1] + 1) },
    ],
    misconceptions: ["RATIO_REVERSED", "RATIO_NUMBERS_USED_AS_SHARES", "TOTAL_PARTS_COMPARED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { firstRatio: `${a}:${b}`, secondRatio: `${c}:${e}`, targetRatio: `${g}:${h}` },
  };
}

function profitAlligation(d: MalCp007Difficulty, rnd: () => number): Built {
  const good = pick(rnd, GOODS);
  const s = search(rnd, () => {
    const N = pick(rnd, [20, 25, 30, 40, 50, 60, 75, 80, 90, 100]);
    const loss = d === "Hard";
    const p1 = loss ? -int(rnd, 2, 12) : int(rnd, 4, 15);
    const p2 = loss ? int(rnd, 10, 30) : int(rnd, p1 + 4, 30);
    const p = int(rnd, Math.max(p1 + 1, 1), p2 - 1);
    const hi = fr(N * (p - p1), p2 - p1);
    if (!isInt(hi) || hi.n <= 0 || hi.n >= N) return undefined;
    const lo = N - hi.n;
    if (lo === hi.n) return undefined;
    if (d === "Easy" && (p1 % 2 || p2 % 2 || p % 2)) return undefined;
    return { N, p1, p2, p, hi: hi.n, lo };
  }, "PROFIT_PERCENT_ALLIGATION");
  const { N, p1, p2, p, hi, lo } = s;
  const G = good.name;
  const askLow = d !== "Easy"; // Medium asks the lower-rate part, Hard the part sold at a loss
  const ans = askLow ? lo : hi;
  // Second method: total profit (per unit cost) must equal p% of all.
  const ok = lo * p1 + hi * p2 === N * p;
  const r = reduceRatio(p2 - p, p - p1);
  const r1 = (v: number) => (v < 0 ? `(−${-v})` : String(v));
  const rate = (v: number, lang: MalCp007Lang) =>
    v < 0
      ? lang === "en" ? `${-v}% loss` : lang === "hi" ? `${-v}% हानि` : `${-v}% ਘਾਟੇ`
      : lang === "en" ? `${v}% profit` : lang === "hi" ? `${v}% लाभ` : `${v}% ਲਾਭ`;
  const hiSold = good.hiFem ? "बेची गई" : "बेचा गया";
  const hiHow = good.hiFem ? "कितनी" : "कितना";
  const paSold = good.paFem ? "ਵੇਚੀ ਗਈ" : "ਵੇਚੇ ਗਏ";
  const paHow = good.paFem ? "ਕਿੰਨੀ" : "ਕਿੰਨੇ";
  const askRate = askLow ? p1 : p2;
  const qEn = p1 < 0 && askLow ? "at a loss" : `at ${askRate}% profit`;
  const qHi = p1 < 0 && askLow ? "हानि पर" : `${askRate}% लाभ पर`;
  const qPa = p1 < 0 && askLow ? "ਘਾਟੇ ਤੇ" : `${askRate}% ਲਾਭ ਤੇ`;
  const stem = T(
    `A trader has ${N} kg of ${G.en}. Part of it is sold at ${rate(p1, "en")} and the rest at ${rate(p2, "en")}, and the overall profit is ${p}%. How much ${G.en} was sold ${qEn}?`,
    `एक व्यापारी के पास ${N} किग्रा ${G.hi} है। इसका कुछ भाग ${rate(p1, "hi")} पर और शेष ${rate(p2, "hi")} पर बेचा जाता है, जिससे कुल लाभ ${p}% होता है। ${qHi} ${hiHow} ${G.hi} ${hiSold}?`,
    `ਇੱਕ ਵਪਾਰੀ ਕੋਲ ${N} ਕਿਲੋਗ੍ਰਾਮ ${G.pa} ਹੈ। ਇਸ ਦਾ ਕੁਝ ਹਿੱਸਾ ${rate(p1, "pa")} ਤੇ ਅਤੇ ਬਾਕੀ ${rate(p2, "pa")} ਤੇ ਵੇਚਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਕੁੱਲ ਲਾਭ ${p}% ਹੁੰਦਾ ਹੈ। ${qPa} ${paHow} ${G.pa} ${paSold}?`,
  );
  const lossNote = p1 < 0
    ? T(` A loss counts as a negative profit, so ${-p1}% loss is −${-p1}%.`, ` हानि को ऋणात्मक लाभ मानें, यानी ${-p1}% हानि = −${-p1}%।`, ` ਘਾਟੇ ਨੂੰ ਰਿਣਾਤਮਕ ਲਾਭ ਮੰਨੋ, ਭਾਵ ${-p1}% ਘਾਟਾ = −${-p1}%।`)
    : T("", "", "");
  const part = askLow ? r[0] : r[1];
  const steps: L3[] = [
    T(
      `Treat the profit percentages like prices: ${pct(p1)}%, ${p2}% and the overall ${p}%.${lossNote.en}`,
      `लाभ प्रतिशतों को मूल्य की तरह लें: ${pct(p1)}%, ${p2}% और कुल ${p}%।${lossNote.hi}`,
      `ਲਾਭ ਪ੍ਰਤੀਸ਼ਤਾਂ ਨੂੰ ਮੁੱਲ ਵਾਂਗ ਲਓ: ${pct(p1)}%, ${p2}% ਅਤੇ ਕੁੱਲ ${p}%।${lossNote.pa}`,
    ),
    T(
      `Alligation cross: part at ${pct(p1)}% : part at ${p2}% = (${p2} − ${p}) : (${p} − ${r1(p1)}) = ${ratioSteps(p2 - p, p - p1)}.`,
      `क्रॉस नियम: ${pct(p1)}% वाला भाग : ${p2}% वाला भाग = (${p2} − ${p}) : (${p} − ${r1(p1)}) = ${ratioSteps(p2 - p, p - p1)}।`,
      `ਕ੍ਰਾਸ ਨਿਯਮ: ${pct(p1)}% ਵਾਲਾ ਹਿੱਸਾ : ${p2}% ਵਾਲਾ ਹਿੱਸਾ = (${p2} − ${p}) : (${p} − ${r1(p1)}) = ${ratioSteps(p2 - p, p - p1)}।`,
    ),
    T(
      `Part sold at ${pct(askRate)}% = \\(${N}\\times\\frac{${part}}{${r[0] + r[1]}}=${ans}\\) kg.`,
      `${pct(askRate)}% पर बेचा गया भाग = \\(${N}\\times\\frac{${part}}{${r[0] + r[1]}}=${ans}\\) किग्रा।`,
      `${pct(askRate)}% ਤੇ ਵੇਚਿਆ ਹਿੱਸਾ = \\(${N}\\times\\frac{${part}}{${r[0] + r[1]}}=${ans}\\) ਕਿਲੋਗ੍ਰਾਮ।`,
    ),
    T(
      `Check (taking cost ₹1 per kg): ${lo} × ${r1(p1)} + ${hi} × ${p2} = ${lo * p1 + hi * p2} = ${N} × ${p}.`,
      `जाँच (लागत ₹1 प्रति किग्रा मानकर): ${lo} × ${r1(p1)} + ${hi} × ${p2} = ${lo * p1 + hi * p2} = ${N} × ${p}।`,
      `ਜਾਂਚ (ਲਾਗਤ ₹1 ਪ੍ਰਤੀ ਕਿਲੋਗ੍ਰਾਮ ਮੰਨ ਕੇ): ${lo} × ${r1(p1)} + ${hi} × ${p2} = ${lo * p1 + hi * p2} = ${N} × ${p}।`,
    ),
  ];
  const plainShare = fr(N * Math.abs(p), Math.abs(p2));
  return {
    stem,
    steps,
    watch: T(
      `the cross gives the part at ${pct(p1)}% opposite (${p2} − ${p}), not next to it. Swapping them gives the other part, ${askLow ? hi : lo} kg.`,
      `क्रॉस में ${pct(p1)}% वाले भाग के सामने (${p2} − ${p}) आता है। इन्हें बदलने पर दूसरा भाग, ${askLow ? hi : lo} किग्रा, मिल जाता है।`,
      `ਕ੍ਰਾਸ ਵਿੱਚ ${pct(p1)}% ਵਾਲੇ ਹਿੱਸੇ ਦੇ ਸਾਹਮਣੇ (${p2} − ${p}) ਆਉਂਦਾ ਹੈ। ਇਹਨਾਂ ਨੂੰ ਬਦਲਣ ਤੇ ਦੂਜਾ ਹਿੱਸਾ, ${askLow ? hi : lo} ਕਿਲੋਗ੍ਰਾਮ, ਮਿਲ ਜਾਂਦਾ ਹੈ।`,
    ),
    answer: { kind: "qty", value: ans, unit: "kg" },
    check: { kind: "qty", value: ok ? ans : -1, unit: "kg" },
    distractors: [
      { kind: "qty", value: askLow ? hi : lo, unit: "kg" },
      { kind: "qty", value: isInt(plainShare) ? plainShare.n : -1, unit: "kg" },
      { kind: "qty", value: N / 2 === Math.floor(N / 2) ? N / 2 : ans + 5, unit: "kg" },
      { kind: "qty", value: ans + 5, unit: "kg" },
      { kind: "qty", value: ans - 5, unit: "kg" },
    ],
    misconceptions: ["DIFFERENCES_SWAPPED", "PROFIT_RATIO_OF_RATES", "EQUAL_SPLIT_ASSUMED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { total: N, lowerRate: p1, higherRate: p2, overallRate: p },
  };
}

function interestAlligation(d: MalCp007Difficulty, rnd: () => number): Built {
  const s = search(rnd, () => {
    const S = int(rnd, 6, 60) * 1000;
    const r1 = int(rnd, 3, 10), r2 = int(rnd, r1 + 2, 16);
    const years = d === "Easy" ? 1 : d === "Medium" ? 2 : int(rnd, 3, 4);
    const A1 = int(rnd, 1, S / 1000 - 1) * 1000;
    const A2 = S - A1;
    if (A1 === A2) return undefined;
    const interest = ((A1 * r1 + A2 * r2) * years) / 100;
    if (!Number.isInteger(interest)) return undefined;
    const R = fr(interest * 100, S * years);
    if (!isInt(R) && R.d > 4) return undefined;
    return { S, r1, r2, years, A1, A2, interest, R };
  }, "INTEREST_RATE_ALLIGATION");
  const { S, r1, r2, years, A1, A2, interest, R } = s;
  const askFirst = d !== "Medium";
  const ans = askFirst ? A1 : A2;
  // alligation result
  const part1 = div(mul(I(S), sub(I(r2), R)), I(r2 - r1));
  const ok = eq(part1, I(A1)) && (A1 * r1 + A2 * r2) * years === interest * 100;
  const ratio = ratioOf(sub(I(r2), R), sub(R, I(r1)));
  const Rt = fx(R);
  const total = S + interest;
  const yearsEn = years === 1 ? "1 year" : `${years} years`;
  const stem =
    d === "Hard"
      ? T(
          `A sum of ${rs(S)} is lent in two parts, one at ${r1}% and the other at ${r2}% simple interest per annum. After ${yearsEn} the total amount (principal + interest) is ${rs(total)}. How much was lent at ${r1}%?`,
          `${rs(S)} की राशि दो भागों में उधार दी जाती है, एक भाग ${r1}% और दूसरा ${r2}% वार्षिक साधारण ब्याज पर। ${years} वर्ष बाद कुल राशि (मूलधन + ब्याज) ${rs(total)} होती है। ${r1}% पर कितनी राशि उधार दी गई?`,
          `${rs(S)} ਦੀ ਰਕਮ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਉਧਾਰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ, ਇੱਕ ਹਿੱਸਾ ${r1}% ਅਤੇ ਦੂਜਾ ${r2}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਤੇ। ${years} ਸਾਲ ਬਾਅਦ ਕੁੱਲ ਰਕਮ (ਮੂਲ + ਵਿਆਜ) ${rs(total)} ਹੁੰਦੀ ਹੈ। ${r1}% ਤੇ ਕਿੰਨੀ ਰਕਮ ਉਧਾਰ ਦਿੱਤੀ ਗਈ?`,
        )
      : T(
          `A sum of ${rs(S)} is lent in two parts, one at ${r1}% and the other at ${r2}% simple interest per annum. The total interest after ${yearsEn} is ${rs(interest)}. How much was lent at ${askFirst ? r1 : r2}%?`,
          `${rs(S)} की राशि दो भागों में उधार दी जाती है, एक भाग ${r1}% और दूसरा ${r2}% वार्षिक साधारण ब्याज पर। ${years} वर्ष बाद कुल ब्याज ${rs(interest)} मिलता है। ${askFirst ? r1 : r2}% पर कितनी राशि उधार दी गई?`,
          `${rs(S)} ਦੀ ਰਕਮ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਉਧਾਰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ, ਇੱਕ ਹਿੱਸਾ ${r1}% ਅਤੇ ਦੂਜਾ ${r2}% ਸਾਲਾਨਾ ਸਧਾਰਨ ਵਿਆਜ ਤੇ। ${years} ਸਾਲ ਬਾਅਦ ਕੁੱਲ ਵਿਆਜ ${rs(interest)} ਮਿਲਦਾ ਹੈ। ${askFirst ? r1 : r2}% ਤੇ ਕਿੰਨੀ ਰਕਮ ਉਧਾਰ ਦਿੱਤੀ ਗਈ?`,
        );
  const steps: L3[] = [];
  if (d === "Hard") {
    steps.push(T(
      `Interest = ${rs(total)} − ${rs(S)} = ${rs(interest)}.`,
      `ब्याज = ${rs(total)} − ${rs(S)} = ${rs(interest)}।`,
      `ਵਿਆਜ = ${rs(total)} − ${rs(S)} = ${rs(interest)}।`,
    ));
  }
  const share = askFirst ? ratio[0] : ratio[1];
  steps.push(
    T(
      `Average rate on the whole sum = \\(\\frac{${interest}\\times100}{${S}\\times${years}}\\) = ${Rt}%.`,
      `पूरी राशि पर औसत दर = \\(\\frac{${interest}\\times100}{${S}\\times${years}}\\) = ${Rt}%।`,
      `ਪੂਰੀ ਰਕਮ ਤੇ ਔਸਤ ਦਰ = \\(\\frac{${interest}\\times100}{${S}\\times${years}}\\) = ${Rt}%।`,
    ),
    T(
      `Alligation cross: part at ${r1}% : part at ${r2}% = (${r2} − ${Rt}) : (${Rt} − ${r1}) = ${ratioText(ratio)}.`,
      `क्रॉस नियम: ${r1}% वाला भाग : ${r2}% वाला भाग = (${r2} − ${Rt}) : (${Rt} − ${r1}) = ${ratioText(ratio)}।`,
      `ਕ੍ਰਾਸ ਨਿਯਮ: ${r1}% ਵਾਲਾ ਹਿੱਸਾ : ${r2}% ਵਾਲਾ ਹਿੱਸਾ = (${r2} − ${Rt}) : (${Rt} − ${r1}) = ${ratioText(ratio)}।`,
    ),
    T(
      `Amount at ${askFirst ? r1 : r2}% = \\(${S}\\times\\frac{${share}}{${ratio[0] + ratio[1]}}\\) = ${rs(ans)}.`,
      `${askFirst ? r1 : r2}% पर राशि = \\(${S}\\times\\frac{${share}}{${ratio[0] + ratio[1]}}\\) = ${rs(ans)}।`,
      `${askFirst ? r1 : r2}% ਤੇ ਰਕਮ = \\(${S}\\times\\frac{${share}}{${ratio[0] + ratio[1]}}\\) = ${rs(ans)}।`,
    ),
    T(
      `Check: ${rs(A1)} × ${r1}% × ${years} + ${rs(A2)} × ${r2}% × ${years} = ${rs((A1 * r1 * years) / 100)} + ${rs((A2 * r2 * years) / 100)} = ${rs(interest)}.`,
      `जाँच: ${rs(A1)} × ${r1}% × ${years} + ${rs(A2)} × ${r2}% × ${years} = ${rs((A1 * r1 * years) / 100)} + ${rs((A2 * r2 * years) / 100)} = ${rs(interest)}।`,
      `ਜਾਂਚ: ${rs(A1)} × ${r1}% × ${years} + ${rs(A2)} × ${r2}% × ${years} = ${rs((A1 * r1 * years) / 100)} + ${rs((A2 * r2 * years) / 100)} = ${rs(interest)}।`,
    ),
  );
  // Forgetting the years: average rate taken as interest/S.
  const noYears = fr(interest * 100, S);
  const noYearsPart = noYears.n * r2 > 0 && r1 * noYears.d < noYears.n && noYears.n < r2 * noYears.d
    ? div(mul(I(S), sub(I(askFirst ? r2 : r1), noYears)), I(askFirst ? r2 - r1 : r1 - r2))
    : I(-1);
  return {
    stem,
    steps,
    watch: T(
      `divide by the ${years === 1 ? "1 year" : `${years} years`} as well when finding the average rate, and remember the part at ${r1}% sits opposite (${r2} − ${Rt}) in the cross.`,
      `औसत दर निकालते समय ${years} वर्ष से भी भाग दें, और याद रखें कि क्रॉस में ${r1}% वाले भाग के सामने (${r2} − ${Rt}) आता है।`,
      `ਔਸਤ ਦਰ ਕੱਢਦੇ ਸਮੇਂ ${years} ਸਾਲ ਨਾਲ ਵੀ ਭਾਗ ਦਿਓ, ਅਤੇ ਯਾਦ ਰੱਖੋ ਕਿ ਕ੍ਰਾਸ ਵਿੱਚ ${r1}% ਵਾਲੇ ਹਿੱਸੇ ਦੇ ਸਾਹਮਣੇ (${r2} − ${Rt}) ਆਉਂਦਾ ਹੈ।`,
    ),
    answer: { kind: "money", value: ans },
    check: { kind: "money", value: ok ? (askFirst ? A1 : A2) : -1 },
    distractors: [
      { kind: "money", value: askFirst ? A2 : A1 },
      { kind: "money", value: isInt(noYearsPart) && noYearsPart.n < S ? noYearsPart.n : -1 },
      { kind: "money", value: S / 2 },
      { kind: "money", value: ans + 1000 },
      { kind: "money", value: ans - 1000 },
    ],
    misconceptions: ["DIFFERENCES_SWAPPED", "YEARS_IGNORED", "EQUAL_SPLIT_ASSUMED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { sum: S, lowerRate: r1, higherRate: r2, years, interest },
  };
}

function fractionDrawnOff(d: MalCp007Difficulty, rnd: () => number): Built {
  const liquid = d === "Hard" ? LIQUIDS[1]! : pick(rnd, LIQUIDS);
  const s = search(rnd, () => {
    const a = int(rnd, 1, 9), b = int(rnd, 1, 9);
    if (gcd(a, b) !== 1) return undefined;
    const sh = fr(a, a + b);
    let g: number, h: number;
    if (d === "Easy") {
      g = 1; h = 1;
    } else {
      g = int(rnd, 1, 9); h = int(rnd, 1, 9);
      if (gcd(g, h) !== 1 || g === h) return undefined;
    }
    const t = fr(g, g + h);
    // Water poured in: strength falls (t < s). Strong liquid poured in (Hard): t > s.
    const f = d === "Hard" ? div(sub(t, sh), sub(I(1), sh)) : sub(I(1), div(t, sh));
    if (f.n <= 0 || f.n >= f.d || f.d > 12 || (f.n === 1 && f.d === 2)) return undefined;
    if (d === "Easy" && a <= b) return undefined;
    return { a, b, g, h, sh, t, f };
  }, "FRACTION_DRAWN_OFF_AND_REPLACED");
  const { a, b, g, h, sh, t, f } = s;
  const S = liquid.strong, W = liquid.weak;
  const hard = d === "Hard";
  // Second method: take V = (a+b) * f.d litres, apply the operation, compare ratio.
  const V = (a + b) * f.d;
  const strong0 = a * f.d;
  const drawn = mul(I(V), f);
  const strongAfter = hard ? add(mul(I(strong0), sub(I(1), f)), drawn) : mul(I(strong0), sub(I(1), f));
  const ok = eq(div(strongAfter, I(V)), t);
  const kept = sub(I(1), f);
  const target = d === "Easy"
    ? T(`the vessel has equal amounts of ${S.en} and ${W.en}`, `बर्तन में ${S.hi} और ${W.hi} बराबर हो जाएँ`, `ਭਾਂਡੇ ਵਿੱਚ ${S.pa} ਅਤੇ ${W.pa} ਬਰਾਬਰ ਹੋ ਜਾਣ`)
    : T(`${S.en} : ${W.en} becomes ${g} : ${h}`, `${S.hi} : ${W.hi} = ${g} : ${h} हो जाए`, `${S.pa} : ${W.pa} = ${g} : ${h} ਹੋ ਜਾਵੇ`);
  const poured = hard
    ? T(`pure ${S.en}`, `शुद्ध ${S.hi} डाला जाए`, `ਸ਼ੁੱਧ ${S.pa} ਪਾਇਆ ਜਾਵੇ`)
    : T(W.en, `${W.hi} डाला जाए`, `${W.pa} ਪਾਇਆ ਜਾਵੇ`);
  const stem = T(
    `A vessel is full of ${S.en} and ${W.en} in the ratio ${a} : ${b}. What fraction of the mixture must be drawn off and replaced with ${poured.en} so that ${target.en}?`,
    `एक बर्तन ${S.hi} और ${W.hi} के मिश्रण से भरा है, जिसमें ${S.hi} : ${W.hi} = ${a} : ${b} है। मिश्रण का कितना भाग निकालकर उसकी जगह ${poured.hi} कि ${target.hi}?`,
    `ਇੱਕ ਭਾਂਡਾ ${S.pa} ਅਤੇ ${W.pa} ਦੇ ਮਿਸ਼ਰਣ ਨਾਲ ਭਰਿਆ ਹੈ, ਜਿਸ ਵਿੱਚ ${S.pa} : ${W.pa} = ${a} : ${b} ਹੈ। ਮਿਸ਼ਰਣ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਕੱਢ ਕੇ ਉਸ ਦੀ ਥਾਂ ${poured.pa} ਕਿ ${target.pa}?`,
  );
  const steps: L3[] = hard
    ? [
        T(
          `Share of ${S.en}: now ${fx(sh)}, in the pure ${S.en} poured in 1, needed ${fx(t)}.`,
          `${S.hi} का हिस्सा: अभी ${fx(sh)}, डाले जाने वाले शुद्ध ${S.hi} में 1, चाहिए ${fx(t)}।`,
          `${S.pa} ਦਾ ਹਿੱਸਾ: ਹੁਣ ${fx(sh)}, ਪਾਏ ਜਾਣ ਵਾਲੇ ਸ਼ੁੱਧ ${S.pa} ਵਿੱਚ 1, ਲੋੜੀਂਦਾ ${fx(t)}।`,
        ),
        T(
          `Alligation cross: mixture kept : ${S.en} poured in = (1 − ${fx(t)}) : (${fx(t)} − ${fx(sh)}) = ${ratioText(ratioOf(sub(I(1), t), sub(t, sh)))}.`,
          `क्रॉस नियम: बचा मिश्रण : डाला गया ${S.hi} = (1 − ${fx(t)}) : (${fx(t)} − ${fx(sh)}) = ${ratioText(ratioOf(sub(I(1), t), sub(t, sh)))}।`,
          `ਕ੍ਰਾਸ ਨਿਯਮ: ਬਚਿਆ ਮਿਸ਼ਰਣ : ਪਾਇਆ ਗਿਆ ${S.pa} = (1 − ${fx(t)}) : (${fx(t)} − ${fx(sh)}) = ${ratioText(ratioOf(sub(I(1), t), sub(t, sh)))}।`,
        ),
        T(
          `The part replaced is the second share of the whole: ${fx(f)} of the vessel.`,
          `बदला गया भाग पूरे का दूसरा हिस्सा है: बर्तन का ${fx(f)}।`,
          `ਬਦਲਿਆ ਹਿੱਸਾ ਪੂਰੇ ਦਾ ਦੂਜਾ ਹਿੱਸਾ ਹੈ: ਭਾਂਡੇ ਦਾ ${fx(f)}।`,
        ),
      ]
    : [
        T(
          `${W.en.charAt(0).toUpperCase() + W.en.slice(1)} adds no ${S.en}, so ${S.en} is lost only with the part drawn off. Share of ${S.en} now = ${fx(sh)}; needed = ${fx(t)}.`,
          `${W.hi} में ${S.hi} नहीं होता, इसलिए ${S.hi} केवल निकाले गए भाग के साथ घटता है। अभी ${S.hi} का हिस्सा = ${fx(sh)}; चाहिए = ${fx(t)}।`,
          `${W.pa} ਵਿੱਚ ${S.pa} ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ${S.pa} ਸਿਰਫ਼ ਕੱਢੇ ਹਿੱਸੇ ਨਾਲ ਘਟਦਾ ਹੈ। ਹੁਣ ${S.pa} ਦਾ ਹਿੱਸਾ = ${fx(sh)}; ਲੋੜੀਂਦਾ = ${fx(t)}।`,
        ),
        T(
          `Part of the mixture that stays = ${fx(t)} ÷ ${fx(sh)} = ${fx(kept)}.`,
          `मिश्रण का बचा भाग = ${fx(t)} ÷ ${fx(sh)} = ${fx(kept)}।`,
          `ਮਿਸ਼ਰਣ ਦਾ ਬਚਿਆ ਹਿੱਸਾ = ${fx(t)} ÷ ${fx(sh)} = ${fx(kept)}।`,
        ),
        T(
          `Part drawn off = 1 − ${fx(kept)} = ${fx(f)}.`,
          `निकाला गया भाग = 1 − ${fx(kept)} = ${fx(f)}।`,
          `ਕੱਢਿਆ ਹਿੱਸਾ = 1 − ${fx(kept)} = ${fx(f)}।`,
        ),
      ];
  const strongN = strongAfter.n / strongAfter.d;
  steps.push(T(
    `Check with ${V} litres: ${S.en} ${strong0} litres; draw off ${drawn.n} litres and refill, ${S.en} becomes ${strongN} litres and ${W.en} ${V - strongN} litres, i.e. ${ratioText(reduceRatio(strongN, V - strongN))}.`,
    `${V} लीटर लेकर जाँच: ${S.hi} ${strong0} लीटर; ${drawn.n} लीटर निकालकर भरने पर ${S.hi} ${strongN} लीटर और ${W.hi} ${V - strongN} लीटर, यानी ${ratioText(reduceRatio(strongN, V - strongN))}।`,
    `${V} ਲੀਟਰ ਲੈ ਕੇ ਜਾਂਚ: ${S.pa} ${strong0} ਲੀਟਰ; ${drawn.n} ਲੀਟਰ ਕੱਢ ਕੇ ਭਰਨ ਤੇ ${S.pa} ${strongN} ਲੀਟਰ ਅਤੇ ${W.pa} ${V - strongN} ਲੀਟਰ, ਭਾਵ ${ratioText(reduceRatio(strongN, V - strongN))}।`,
  ));
  const cands: Fr[] = [kept, absFr(sub(sh, t)), hard ? sub(t, sh) : fr(b, a + b), fr(f.n, f.d + 1), fr(f.n + 1, f.d + 1)];
  return {
    stem,
    steps,
    watch: hard
      ? T(
          `the poured-in ${S.en} is pure, so its share is 1, not 0. The cross gives kept : replaced; the answer is the replaced share of the whole.`,
          `डाला गया ${S.hi} शुद्ध है, इसलिए उसका हिस्सा 1 है, 0 नहीं। क्रॉस बचा : बदला देता है; उत्तर पूरे में बदले भाग का हिस्सा है।`,
          `ਪਾਇਆ ਗਿਆ ${S.pa} ਸ਼ੁੱਧ ਹੈ, ਇਸ ਲਈ ਉਸ ਦਾ ਹਿੱਸਾ 1 ਹੈ, 0 ਨਹੀਂ। ਕ੍ਰਾਸ ਬਚਿਆ : ਬਦਲਿਆ ਦਿੰਦਾ ਹੈ; ਉੱਤਰ ਪੂਰੇ ਵਿੱਚ ਬਦਲੇ ਹਿੱਸੇ ਦਾ ਹਿੱਸਾ ਹੈ।`,
        )
      : T(
          `${fx(kept)} is the part that stays. The question asks for the part drawn off, 1 − ${fx(kept)}.`,
          `${fx(kept)} बचा हुआ भाग है। प्रश्न निकाले गए भाग का है, यानी 1 − ${fx(kept)}।`,
          `${fx(kept)} ਬਚਿਆ ਹੋਇਆ ਹਿੱਸਾ ਹੈ। ਪ੍ਰਸ਼ਨ ਕੱਢੇ ਗਏ ਹਿੱਸੇ ਦਾ ਹੈ, ਭਾਵ 1 − ${fx(kept)}।`,
        ),
    answer: { kind: "fraction", value: f },
    check: { kind: "fraction", value: ok ? f : I(0) },
    distractors: cands.map((value) => ({ kind: "fraction" as const, value })),
    misconceptions: ["KEPT_PART_REPORTED", "SHARE_DIFFERENCE_REPORTED", hard ? "SHARE_DIFFERENCE_REPORTED" : "WEAK_SHARE_REPORTED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { ratio: `${a}:${b}`, target: `${g}:${h}`, pouredIn: hard ? "strong" : "water" },
  };
}
const absFr = (x: Fr) => fr(Math.abs(x.n), x.d);

function secondAlloyQuantity(d: MalCp007Difficulty, rnd: () => number): Built {
  const alloy = pick(rnd, ALLOYS);
  const s = search(rnd, () => {
    const a = int(rnd, 1, 9), b = int(rnd, 1, 9), c = int(rnd, 1, 9), e = int(rnd, 1, 9);
    const g = int(rnd, 1, 9), h = int(rnd, 1, 9);
    if (gcd(a, b) !== 1 || gcd(c, e) !== 1 || gcd(g, h) !== 1) return undefined;
    const p = fr(a, a + b), q = fr(c, c + e), t = fr(g, g + h);
    const between = (p.n * t.d - t.n * p.d) * (t.n * q.d - q.n * t.d) > 0;
    if (!between) return undefined;
    const L = lcm(lcm(a + b, c + e), g + h);
    if (d === "Easy" ? L > 20 : L > 60) return undefined;
    const x = (a + b) * int(rnd, 2, 8);
    if (x > 80) return undefined;
    const y = div(mul(I(x), sub(p, t)), sub(t, q));
    if (!isInt(y) || y.n <= 0 || y.n > 120 || y.n === x) return undefined;
    return { a, b, c, e, g, h, p, q, t, L, x, y: y.n };
  }, "SECOND_ALLOY_QUANTITY");
  const { a, b, c, e, g, h, p, q, t, L, x, y } = s;
  const A = alloy.strong, B = alloy.weak;
  const P = (p.n * L) / p.d, Q = (q.n * L) / q.d, Tg = (t.n * L) / t.d;
  const ratio = reduceRatio(Math.abs(Tg - Q), Math.abs(P - Tg));
  const askTotal = d === "Hard";
  const ans = askTotal ? x + y : y;
  const strongTotal = add(mul(I(x), p), mul(I(y), q));
  const ok = eq(div(strongTotal, I(x + y)), t);
  const f = (v: number) => `\\(\\frac{${v}}{${L}}\\)`;
  const gap = (u: number, v: number) => `(${Math.max(u, v)} − ${Math.min(u, v)})`;
  const gapA = gap(Q, Tg), gapB = gap(P, Tg);
  const stem = askTotal
    ? T(
        `${x} kg of an alloy with ${A.en} : ${B.en} = ${a} : ${b} is melted with some of another alloy with ${A.en} : ${B.en} = ${c} : ${e}. The new alloy has ${A.en} : ${B.en} = ${g} : ${h}. What is the weight of the new alloy?`,
        `${A.hi} : ${B.hi} = ${a} : ${b} वाली ${x} किग्रा मिश्र धातु को ${A.hi} : ${B.hi} = ${c} : ${e} वाली कुछ मिश्र धातु के साथ पिघलाया जाता है। नई मिश्र धातु में ${A.hi} : ${B.hi} = ${g} : ${h} है। नई मिश्र धातु का भार ज्ञात कीजिए।`,
        `${A.pa} : ${B.pa} = ${a} : ${b} ਵਾਲੀ ${x} ਕਿਲੋਗ੍ਰਾਮ ਮਿਸ਼ਰਤ ਧਾਤ ਨੂੰ ${A.pa} : ${B.pa} = ${c} : ${e} ਵਾਲੀ ਕੁਝ ਮਿਸ਼ਰਤ ਧਾਤ ਨਾਲ ਪਿਘਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਨਵੀਂ ਮਿਸ਼ਰਤ ਧਾਤ ਵਿੱਚ ${A.pa} : ${B.pa} = ${g} : ${h} ਹੈ। ਨਵੀਂ ਮਿਸ਼ਰਤ ਧਾਤ ਦਾ ਭਾਰ ਪਤਾ ਕਰੋ।`,
      )
    : T(
        `How many kg of an alloy with ${A.en} : ${B.en} = ${c} : ${e} must be melted with ${x} kg of an alloy with ${A.en} : ${B.en} = ${a} : ${b} so that the new alloy has ${A.en} : ${B.en} = ${g} : ${h}?`,
        `${A.hi} : ${B.hi} = ${a} : ${b} वाली ${x} किग्रा मिश्र धातु के साथ ${A.hi} : ${B.hi} = ${c} : ${e} वाली कितने किग्रा मिश्र धातु पिघलाकर मिलाई जाए कि नई मिश्र धातु में ${A.hi} : ${B.hi} = ${g} : ${h} हो जाए?`,
        `${A.pa} : ${B.pa} = ${a} : ${b} ਵਾਲੀ ${x} ਕਿਲੋਗ੍ਰਾਮ ਮਿਸ਼ਰਤ ਧਾਤ ਨਾਲ ${A.pa} : ${B.pa} = ${c} : ${e} ਵਾਲੀ ਕਿੰਨੇ ਕਿਲੋਗ੍ਰਾਮ ਮਿਸ਼ਰਤ ਧਾਤ ਪਿਘਲਾ ਕੇ ਮਿਲਾਈ ਜਾਵੇ ਕਿ ਨਵੀਂ ਮਿਸ਼ਰਤ ਧਾਤ ਵਿੱਚ ${A.pa} : ${B.pa} = ${g} : ${h} ਹੋ ਜਾਵੇ?`,
      );
  const steps: L3[] = [
    T(
      `Share of ${A.en}: first alloy ${fx(p)}, second alloy ${fx(q)}, new alloy ${fx(t)}. Write all three fractions with denominator ${L} to compare them: ${f(P)}, ${f(Q)} and ${f(Tg)}.`,
      `${A.hi.replace(/ा$/u,"े")} का हिस्सा: पहली मिश्र धातु ${fx(p)}, दूसरी ${fx(q)}, नई ${fx(t)}। हर ${L} रखने पर: ${f(P)}, ${f(Q)} और ${f(Tg)}।`,
      `${A.pa.replace(/ਾ$/u,"ੇ")} ਦਾ ਹਿੱਸਾ: ਪਹਿਲੀ ਮਿਸ਼ਰਤ ਧਾਤ ${fx(p)}, ਦੂਜੀ ${fx(q)}, ਨਵੀਂ ${fx(t)}। ਹਰ ${L} ਰੱਖਣ ਨਾਲ: ${f(P)}, ${f(Q)} ਅਤੇ ${f(Tg)}।`,
    ),
    T(
      `Alligation cross: first : second = ${gapA} : ${gapB} = ${ratioSteps(Math.abs(Tg - Q), Math.abs(P - Tg))}.`,
      `क्रॉस नियम: पहली : दूसरी = ${gapA} : ${gapB} = ${ratioSteps(Math.abs(Tg - Q), Math.abs(P - Tg))}।`,
      `ਕ੍ਰਾਸ ਨਿਯਮ: ਪਹਿਲੀ : ਦੂਜੀ = ${gapA} : ${gapB} = ${ratioSteps(Math.abs(Tg - Q), Math.abs(P - Tg))}।`,
    ),
    T(
      `Second alloy = \\(${x}\\times\\frac{${ratio[1]}}{${ratio[0]}}=${y}\\) kg.`,
      `दूसरी मिश्र धातु = \\(${x}\\times\\frac{${ratio[1]}}{${ratio[0]}}=${y}\\) किग्रा।`,
      `ਦੂਜੀ ਮਿਸ਼ਰਤ ਧਾਤ = \\(${x}\\times\\frac{${ratio[1]}}{${ratio[0]}}=${y}\\) ਕਿਲੋਗ੍ਰਾਮ।`,
    ),
  ];
  if (askTotal) {
    steps.push(T(
      `New alloy = ${x} + ${y} = ${x + y} kg.`,
      `नई मिश्र धातु = ${x} + ${y} = ${x + y} किग्रा।`,
      `ਨਵੀਂ ਮਿਸ਼ਰਤ ਧਾਤ = ${x} + ${y} = ${x + y} ਕਿਲੋਗ੍ਰਾਮ।`,
    ));
  }
  const sT = fx(strongTotal), s1 = fx(mul(I(x), p)), s2 = fx(mul(I(y), q));
  steps.push(T(
    `Check: ${A.en} = ${s1} + ${s2} = ${sT} kg out of ${x + y} kg = ${fx(t)}.`,
    `जाँच: ${A.hi} = ${s1} + ${s2} = ${sT} किग्रा, कुल ${x + y} किग्रा में = ${fx(t)}।`,
    `ਜਾਂਚ: ${A.pa} = ${s1} + ${s2} = ${sT} ਕਿਲੋਗ੍ਰਾਮ, ਕੁੱਲ ${x + y} ਕਿਲੋਗ੍ਰਾਮ ਵਿੱਚੋਂ = ${fx(t)}।`,
  ));
  const reversed = div(mul(I(x), I(ratio[0])), I(ratio[1]));
  return {
    stem,
    steps,
    watch: T(
      `the cross gives first : second = ${ratioText(ratio)}, so the second alloy is ${x} × ${ratio[1]}/${ratio[0]}, not ${x} × ${ratio[0]}/${ratio[1]}.`,
      `क्रॉस पहली : दूसरी = ${ratioText(ratio)} देता है, इसलिए दूसरी मिश्र धातु ${x} × ${ratio[1]}/${ratio[0]} है, ${x} × ${ratio[0]}/${ratio[1]} नहीं।`,
      `ਕ੍ਰਾਸ ਪਹਿਲੀ : ਦੂਜੀ = ${ratioText(ratio)} ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਦੂਜੀ ਮਿਸ਼ਰਤ ਧਾਤ ${x} × ${ratio[1]}/${ratio[0]} ਹੈ, ${x} × ${ratio[0]}/${ratio[1]} ਨਹੀਂ।`,
    ),
    answer: { kind: "qty", value: ans, unit: "kg" },
    check: { kind: "qty", value: ok ? ans : -1, unit: "kg" },
    distractors: [
      { kind: "qty", value: isInt(reversed) ? (askTotal ? x + reversed.n : reversed.n) : -1, unit: "kg" },
      { kind: "qty", value: askTotal ? y : x + y, unit: "kg" },
      { kind: "qty", value: askTotal ? 2 * x : x, unit: "kg" },
      { kind: "qty", value: ans + 4, unit: "kg" },
      { kind: "qty", value: ans - 4, unit: "kg" },
    ],
    misconceptions: ["CROSS_RATIO_REVERSED", askTotal ? "SECOND_ALLOY_REPORTED" : "NEW_ALLOY_REPORTED", "EQUAL_AMOUNTS_ASSUMED", "ARITHMETIC_SLIP", "ARITHMETIC_SLIP"],
    values: { firstRatio: `${a}:${b}`, secondRatio: `${c}:${e}`, targetRatio: `${g}:${h}`, first: x },
  };
}

const BUILDERS: Record<MalCp007Mode, (d: MalCp007Difficulty, rnd: () => number) => Built> = {
  MIX_TWO_MIXTURES: mixTwoMixtures,
  RATIO_FOR_TARGET_STRENGTH: ratioForTarget,
  PROFIT_PERCENT_ALLIGATION: profitAlligation,
  INTEREST_RATE_ALLIGATION: interestAlligation,
  FRACTION_DRAWN_OFF_AND_REPLACED: fractionDrawnOff,
  SECOND_ALLOY_QUANTITY: secondAlloyQuantity,
};

const TITLE = T("Simple Method", "सरल विधि", "ਸੌਖਾ ਤਰੀਕਾ");
const WATCH = T("Watch out", "ध्यान दें", "ਧਿਆਨ ਦਿਓ");
const ANSWER = T("Answer", "उत्तर", "ਉੱਤਰ");

function valid(a: Answer): boolean {
  switch (a.kind) {
    case "ratio":
      return a.value[0] > 0 && a.value[1] > 0 && Number.isInteger(a.value[0]) && Number.isInteger(a.value[1]);
    case "qty":
    case "money":
      return Number.isInteger(a.value) && a.value > 0;
    case "fraction":
      return a.value.n > 0 && a.value.n < a.value.d;
  }
}

export function runMalCp007Pipeline(input: {
  questionLanguageId?: string;
  seed?: string;
  language?: MalCp007Lang;
  difficulty?: MalCp007Difficulty;
}) {
  const language = input.language ?? "en";
  const seed = input.seed ?? "mal-cp007";
  const pool = MAL_001_CP007_ENTRIES.filter((e) => !input.difficulty || e.difficulty === input.difficulty);
  const entry = input.questionLanguageId
    ? getMalCp007Entry(input.questionLanguageId)
    : pool[hash(`${seed}:mal-cp007-ql`) % pool.length]!;
  // Data depend on the seed and QL only, so en/hi/pa of one seed are the same question.
  const b = BUILDERS[entry.mode](entry.difficulty, prng(`${seed}:${entry.qlId}:mal-cp007`));
  if (!sameAnswer(b.answer, b.check)) {
    throw new Error(`${entry.qlId}: MAL-CP-007 second-method check failed (${formatAnswer(b.answer, "en")} vs ${formatAnswer(b.check, "en")})`);
  }

  const wrong: { a: Answer; id: string }[] = [];
  b.distractors.forEach((a, i) => {
    if (wrong.length < 3 && valid(a) && !sameAnswer(a, b.answer) && !wrong.some((w) => sameAnswer(w.a, a))) {
      wrong.push({ a, id: b.misconceptions[i] ?? "ARITHMETIC_SLIP" });
    }
  });
  for (let k = 1; wrong.length < 3 && k < 50; k += 1) {
    const extra: Answer =
      b.answer.kind === "ratio"
        ? { kind: "ratio", value: reduceRatio(b.answer.value[0] + k, b.answer.value[1] + 1) }
        : b.answer.kind === "fraction"
          ? { kind: "fraction", value: fr(b.answer.value.n, b.answer.value.d + k) }
          : { ...b.answer, value: b.answer.value + k * (b.answer.kind === "money" ? 500 : 1) };
    if (valid(extra) && !sameAnswer(extra, b.answer) && !wrong.some((w) => sameAnswer(w.a, extra))) {
      wrong.push({ a: extra, id: "ARITHMETIC_SLIP" });
    }
  }
  if (wrong.length < 3) throw new Error(`${entry.qlId}: not enough wrong options`);

  const correctIndex = hash(`${seed}:${entry.qlId}:mal-cp007-options`) % 4;
  const ordered = [...wrong];
  ordered.splice(correctIndex, 0, { a: b.answer, id: "CORRECT" });
  const options = ordered.map((o) => formatAnswer(o.a, language));
  const answer = options[correctIndex]!;
  const lines = [
    TITLE[language],
    ...b.steps.map((s) => s[language]),
    `${WATCH[language]}: ${b.watch[language]}`,
    `${ANSWER[language]}: ${answer}`,
  ];

  const checks = [
    { name: "cp007-second-method", passed: true, message: "A second method reproduces the answer exactly." },
    { name: "four-unique-options", passed: new Set(options).size === 4, message: "Four unique options." },
    { name: "answer-once", passed: options.filter((o) => o === answer).length === 1, message: "The answer appears once." },
  ];
  const traceability = {
    packageId: "MAL-001",
    canonicalProblemId: MAL_001_CP007_ID,
    questionLanguageId: entry.qlId,
    solveModeId: entry.mode,
    taskDirection: entry.mode,
    releaseId: MAL_001_CP007_RELEASE,
    questionStudioRelease: true,
    explicitRequestOnly: true,
  };
  return {
    packageId: "MAL-001",
    archetypeId: "MAL-001",
    canonicalProblemId: MAL_001_CP007_ID,
    prototypeId: `MAL-CP007-${entry.mode}`,
    permanentQlId: entry.qlId,
    questionLanguageId: entry.qlId,
    questionId: `MAL-001:${entry.qlId}:${seed}`,
    language,
    seed,
    difficulty: entry.difficulty,
    difficultyBand: entry.difficulty,
    taskDirection: entry.mode,
    answerSemantic: b.answer.kind.toUpperCase(),
    stem: b.stem[language],
    parameters: { mode: entry.mode, difficulty: entry.difficulty, values: b.values },
    options,
    optionAudit: ordered.map((o, i) => ({ text: options[i]!, misconceptionId: o.id, isCorrect: i === correctIndex })),
    correctIndex,
    answer,
    explanationId: `${entry.qlId}-${language.toUpperCase()}-CP007-V1`,
    explanation: { lines, visibleLines: lines },
    mathematicalFingerprint: JSON.stringify({ cpId: MAL_001_CP007_ID, mode: entry.mode, values: b.values }),
    validation: { ok: checks.every((c) => c.passed), valid: checks.every((c) => c.passed), errors: [], checks },
    reviewStatus: "MANUAL_REVIEW",
    maturity: "MANUAL_REVIEW",
    publiclyPublishable: false,
    questionStudioDiscoverable: true,
    traceability,
  };
}

export type MalCp007Question = ReturnType<typeof runMalCp007Pipeline>;
