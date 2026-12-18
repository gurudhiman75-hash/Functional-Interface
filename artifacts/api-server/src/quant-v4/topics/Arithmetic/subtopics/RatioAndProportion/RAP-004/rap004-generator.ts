/**
 * RAP-004 — Ratio & Proportion supplement.
 * Families that real exams ask but RAP-001/002/003 do not cover: duplicate / triplicate / sub-duplicate /
 * compounded ratio, HCF-LCM with a ratio, sum-of-squares / product problems, expression value from a ratio,
 * proportion "find x", fractional ratios, and comparing ratios.
 * Every question is built answer-first from small coprime ratios so all numbers stay clean, then solved and
 * explained with the question's own numbers in English, Hindi and Punjabi.
 */

export type Rap004Language = "en" | "hi" | "pa";
export const RAP004_LANGUAGES: readonly Rap004Language[] = ["en", "hi", "pa"];
export const RAP004_CP_IDS = [
  "RAP4-CP-001",
  "RAP4-CP-002",
  "RAP4-CP-003",
  "RAP4-CP-004",
  "RAP4-CP-005",
  "RAP4-CP-006",
] as const;
export type Rap004CpId = (typeof RAP004_CP_IDS)[number];

type Lang = Rap004Language;
type Tri = Readonly<Record<Lang, string>>;
type Rng = () => number;

export type Rap004Case = Readonly<{
  qlId: string;
  cpId: Rap004CpId;
  taskKind: string;
  stem: Tri;
  answer: Tri;
  distractors: Readonly<Record<Lang, readonly string[]>>;
  explanation: Readonly<Record<Lang, readonly string[]>>;
  variables: Readonly<Record<string, number | string>>;
  /** Plain value used by the independent verifier (a number, or a canonical string for ratios and fractions). */
  numeric: number | string;
  numericKind: "RATIO" | "COUNT" | "FRACTION" | "MONEY" | "CHOICE";
}>;

export const RAP004_QL_IDS = Array.from({ length: 26 }, (_, i) => `RAP4-QL-${String(i + 1).padStart(3, "0")}`);
export const RAP004_CP_QLS: Readonly<Record<Rap004CpId, readonly string[]>> = {
  "RAP4-CP-001": [...RAP004_QL_IDS.slice(0, 4), RAP004_QL_IDS[21]!, RAP004_QL_IDS[24]!],
  "RAP4-CP-002": RAP004_QL_IDS.slice(4, 7),
  "RAP4-CP-003": [...RAP004_QL_IDS.slice(7, 10), RAP004_QL_IDS[19]!],
  "RAP4-CP-004": [...RAP004_QL_IDS.slice(10, 13), RAP004_QL_IDS[18]!, RAP004_QL_IDS[23]!],
  "RAP4-CP-005": [...RAP004_QL_IDS.slice(13, 16), RAP004_QL_IDS[20]!, RAP004_QL_IDS[22]!, RAP004_QL_IDS[25]!],
  "RAP4-CP-006": RAP004_QL_IDS.slice(16, 18),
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
const int = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const math = (e: string) => `$$${e}$$`;
const T3 = (en: string, hi: string, pa: string): Tri => ({ en, hi, pa });
const perLang = <T>(f: (l: Lang) => T): Record<Lang, T> => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const L3 = (l: Lang, en: string, hi: string, pa: string) => (l === "en" ? en : l === "hi" ? hi : pa);
const rs = (x: number) => `₹${x}`;
/** Coefficient times a letter, hiding a coefficient of one: 1k -> k. */
const cf = (c: number, v: string) => (c === 1 ? v : `${c}${v}`);

/** Reduce a list of integers by their common gcd. */
function reduce(parts: readonly number[]): number[] {
  const d = parts.reduce((acc, v) => gcd(acc, v), 0) || 1;
  return parts.map((p) => p / d);
}
const colon = (parts: readonly number[]) => parts.join(":");
const ratioText = (parts: readonly number[]) => parts.join(" : ");

/** Coprime pairs a<b used as clean base ratios. */
const PAIRS: readonly (readonly [number, number])[] = (() => {
  const out: [number, number][] = [];
  for (let a = 1; a <= 9; a += 1) for (let b = a + 1; b <= 9; b += 1) if (gcd(a, b) === 1 && !(a === 1 && b === 2 && false)) out.push([a, b]);
  return out;
})();

function textWrongs(correct: string, candidates: readonly string[]): Record<Lang, string[]> {
  const key = (text: string) => {
    const compact = text.replace(/\s/g, "");
    if (!/^\d+(:\d+)+$|^\d+\/\d+$/.test(compact)) return text.trim();
    return colon(reduce(compact.split(/[:/]/).map(Number)));
  };
  const seen = new Set<string>([key(correct)]);
  const list: string[] = [];
  const add = (c: string) => {
    if (!c || seen.has(key(c)) || list.length >= 3) return;
    seen.add(key(c));
    list.push(c);
  };
  candidates.forEach(add);
  if (list.length < 3) {
    // Fallback: nudge one term of the correct answer, keeping its format, so three distinct wrong options always exist.
    const nums = [...correct.matchAll(/\d+/g)].map((m) => Number(m[0]));
    for (const delta of [1, 2, 3, -1, 4]) {
      for (let i = 0; i < nums.length && list.length < 3; i += 1) {
        const next = nums.map((v, j) => (j === i ? v + delta : v));
        if (next.some((v) => v <= 0)) continue;
        let k = 0;
        add(correct.replace(/\d+/g, () => String(next[k++]!)));
      }
    }
  }
  return { en: list, hi: list, pa: list };
}
function numberWrongs(correct: number, extras: readonly number[], unit?: (n: number) => string): Record<Lang, string[]> {
  const fmt = unit ?? ((n: number) => String(n));
  const seen = new Set<number>([correct]);
  const list: string[] = [];
  const add = (v: number) => {
    if (!Number.isInteger(v) || v <= 0 || seen.has(v) || list.length >= 3) return;
    seen.add(v);
    list.push(fmt(v));
  };
  extras.forEach(add);
  [correct + 2, correct - 2, correct + 4, correct * 2, correct + 10, correct - 4].forEach(add);
  return { en: list, hi: list, pa: list };
}

/* ---------------- CP-001: special ratios ---------------- */

function ql001(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x <= 7 && y <= 9));
  const A = a * a, B = b * b;
  return {
    qlId: "RAP4-QL-001", cpId: "RAP4-CP-001", taskKind: "DUPLICATE_RATIO",
    stem: T3(
      `Find the duplicate ratio of ${a} : ${b}.`,
      `${a} : ${b} का द्विगुणित अनुपात ज्ञात कीजिए।`,
      `${a} : ${b} ਦਾ ਦੁਗੁਣਿਤ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: `${A} : ${B}`, hi: `${A} : ${B}`, pa: `${A} : ${B}` },
    distractors: textWrongs(`${A} : ${B}`, [`${a * a} : ${b}`, `${a} : ${b * b}`, `${a * a * a} : ${b * b * b}`, `${a * 2} : ${b + a}`]),
    explanation: {
      en: [`Square each number and keep them in the same order.`, math(`(${a}\\times ${a}):(${b}\\times ${b})=${A}:${B}`)],
      hi: [`दोनों संख्याओं का वर्ग करें और उन्हें उसी क्रम में लिखें।`, math(`(${a}\\times ${a}):(${b}\\times ${b})=${A}:${B}`)],
      pa: [`ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਵਰਗ ਕਰੋ ਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`, math(`(${a}\\times ${a}):(${b}\\times ${b})=${A}:${B}`)],
    },
    variables: { a, b },
    numeric: `${A}:${B}`, numericKind: "RATIO",
  };
}

function ql002(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x <= 5 && y <= 6));
  const A = a ** 3, B = b ** 3;
  return {
    qlId: "RAP4-QL-002", cpId: "RAP4-CP-001", taskKind: "TRIPLICATE_RATIO",
    stem: T3(
      `Find the triplicate ratio of ${a} : ${b}.`,
      `${a} : ${b} का त्रिगुणित अनुपात ज्ञात कीजिए।`,
      `${a} : ${b} ਦਾ ਤਿਗੁਣਿਤ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: `${A} : ${B}`, hi: `${A} : ${B}`, pa: `${A} : ${B}` },
    distractors: textWrongs(`${A} : ${B}`, [`${a * a} : ${b * b}`, `${a * 3} : ${b * 3 + 1}`, `${a ** 3} : ${b * b}`, `${a * a} : ${b ** 3}`]),
    explanation: {
      en: [`Cube each number and keep them in the same order.`, math(`(${a}\\times ${a}\\times ${a}):(${b}\\times ${b}\\times ${b})=${A}:${B}`)],
      hi: [`दोनों संख्याओं का घन करें और उन्हें उसी क्रम में लिखें।`, math(`(${a}\\times ${a}\\times ${a}):(${b}\\times ${b}\\times ${b})=${A}:${B}`)],
      pa: [`ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਘਣ ਕਰੋ ਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`, math(`(${a}\\times ${a}\\times ${a}):(${b}\\times ${b}\\times ${b})=${A}:${B}`)],
    },
    variables: { a, b },
    numeric: `${A}:${B}`, numericKind: "RATIO",
  };
}

function ql003(rng: Rng): Rap004Case {
  const [p, q] = pick(rng, PAIRS.filter(([x, y]) => x >= 2 && y <= 9));
  const A = p * p, B = q * q;
  return {
    qlId: "RAP4-QL-003", cpId: "RAP4-CP-001", taskKind: "SUB_DUPLICATE_RATIO",
    stem: T3(
      `Find the sub-duplicate ratio of ${A} : ${B}.`,
      `${A} : ${B} का उपद्विगुणित अनुपात ज्ञात कीजिए।`,
      `${A} : ${B} ਦਾ ਉਪ-ਦੁਗੁਣਿਤ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: `${p} : ${q}`, hi: `${p} : ${q}`, pa: `${p} : ${q}` },
    distractors: textWrongs(`${p} : ${q}`, [`${A} : ${q}`, `${p} : ${B}`, `${p + 1} : ${q}`, `${p} : ${q + 1}`]),
    explanation: {
      en: [`${p} × ${p} = ${A} and ${q} × ${q} = ${B}. Take one square root from each side of the ratio.`, math(`\\sqrt{${A}} : \\sqrt{${B}} = ${p} : ${q}`)],
      hi: [`${p} × ${p} = ${A} और ${q} × ${q} = ${B}। दोनों संख्याओं के वर्गमूल उसी क्रम में लिखें।`, math(`\\sqrt{${A}} : \\sqrt{${B}} = ${p} : ${q}`)],
      pa: [`${p} × ${p} = ${A} ਅਤੇ ${q} × ${q} = ${B}। ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦੇ ਵਰਗਮੂਲ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`, math(`\\sqrt{${A}} : \\sqrt{${B}} = ${p} : ${q}`)],
    },
    variables: { first: A, second: B },
    numeric: `${p}:${q}`, numericKind: "RATIO",
  };
}

function ql004(rng: Rng): Rap004Case {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const count = rng() < 0.5 ? 2 : 3;
    const rs_: [number, number][] = [];
    for (let i = 0; i < count; i += 1) rs_.push(pick(rng, PAIRS.filter(([x, y]) => y <= 7)) as [number, number]);
    const num = rs_.reduce((m, r) => m * r[0], 1);
    const den = rs_.reduce((m, r) => m * r[1], 1);
    const [A, B] = reduce([num, den]) as [number, number];
    // Need a real reduction to teach cancelling, and a non-trivial, modest answer.
    if (gcd(num, den) === 1 || A > 200 || B > 200 || A === B) continue;
    const listEn = rs_.map((r) => `${r[0]} : ${r[1]}`);
    const join = (items: string[], and: string) => (items.length === 2 ? `${items[0]} ${and} ${items[1]}` : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`);
    const sumN = rs_.reduce((m, r) => m + r[0], 0), sumD = rs_.reduce((m, r) => m + r[1], 0);
    const wrong = [
      colon(reduce([sumN, sumD])),
      colon([B, A]),
      colon(reduce([num, den + 1])),
      colon(reduce([num + 1, den])),
    ];
    const numLine = rs_.map((r) => r[0]).join("\\times");
    const denLine = rs_.map((r) => r[1]).join("\\times");
    return {
      qlId: "RAP4-QL-004", cpId: "RAP4-CP-001", taskKind: "COMPOUNDED_RATIO",
      stem: T3(
        `Find the ratio compounded of ${join(listEn, "and")}.`,
        `${join(listEn, "और")} का संयुक्त अनुपात ज्ञात कीजिए।`,
        `${join(listEn, "ਅਤੇ")} ਦਾ ਸੰਯੁਕਤ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।`,
      ),
      answer: { en: `${A} : ${B}`, hi: `${A} : ${B}`, pa: `${A} : ${B}` },
      distractors: textWrongs(`${A} : ${B}`, wrong.map((w) => w.replace(":", " : "))),
      explanation: {
        en: [`A compounded ratio is found by multiplying all the first terms together and all the second terms together.`, math(`\\frac{${numLine}}{${denLine}}=\\frac{${num}}{${den}}`), `Cancel the common factor ${gcd(num, den)}.`, math(`\\frac{${num}}{${den}}=\\frac{${A}}{${B}}`)],
        hi: [`संयुक्त अनुपात निकालने के लिए सभी पहले पदों को आपस में और सभी दूसरे पदों को आपस में गुणा करते हैं।`, math(`\\frac{${numLine}}{${denLine}}=\\frac{${num}}{${den}}`), `उभयनिष्ठ गुणनखंड ${gcd(num, den)} से भाग दें।`, math(`\\frac{${num}}{${den}}=\\frac{${A}}{${B}}`)],
        pa: [`ਸੰਯੁਕਤ ਅਨੁਪਾਤ ਕੱਢਣ ਲਈ ਸਾਰੇ ਪਹਿਲੇ ਪਦਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਅਤੇ ਸਾਰੇ ਦੂਜੇ ਪਦਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰਦੇ ਹਾਂ।`, math(`\\frac{${numLine}}{${denLine}}=\\frac{${num}}{${den}}`), `ਸਾਂਝੇ ਗੁਣਨਖੰਡ ${gcd(num, den)} ਨਾਲ ਭਾਗ ਕਰੋ।`, math(`\\frac{${num}}{${den}}=\\frac{${A}}{${B}}`)],
      },
      variables: { ratios: listEn.join(" | ") },
      numeric: `${A}:${B}`, numericKind: "RATIO",
    };
  }
  throw new Error("RAP4-QL-004: could not build a case.");
}

/* ---------------- CP-002: HCF / LCM with a ratio ---------------- */

const HCF_EN = "HCF", LCM_EN = "LCM";
const HCF_HI = "महत्तम समापवर्तक (HCF)", LCM_HI = "लघुत्तम समापवर्त्य (LCM)";
const HCF_PA = "ਸਭ ਤੋਂ ਵੱਡਾ ਸਾਂਝਾ ਭਾਜਕ (HCF)", LCM_PA = "ਸਭ ਤੋਂ ਛੋਟਾ ਸਾਂਝਾ ਗੁਣਜ (LCM)";

function ql005(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 2 && y <= 7));
  const h = int(rng, 2, 12);
  const L = a * b * h;
  return {
    qlId: "RAP4-QL-005", cpId: "RAP4-CP-002", taskKind: "RATIO_HCF_TO_LCM",
    stem: T3(
      `Two numbers are in the ratio ${a} : ${b} and their ${HCF_EN} is ${h}. Find their ${LCM_EN}.`,
      `दो संख्याओं का अनुपात ${a} : ${b} है और उनका ${HCF_HI} ${h} है। उनका ${LCM_HI} ज्ञात कीजिए।`,
      `ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ${HCF_PA} ${h} ਹੈ। ਉਨ੍ਹਾਂ ਦਾ ${LCM_PA} ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(L), hi: String(L), pa: String(L) },
    distractors: numberWrongs(L, [a * b, (a + b) * h, L * h, a * b + h]),
    explanation: {
      en: [`The numbers are ${a} and ${b} times their HCF, so they are ${a}×${h} and ${b}×${h}.`, math(`${a * h},\\ ${b * h}`), `Since ${a} and ${b} have no common factor greater than 1, the LCM is the HCF multiplied by ${a} and ${b}.`, math(`${h}\\times${a}\\times${b}=${L}`)],
      hi: [`संख्याएँ अपने ${HCF_EN} की ${a} और ${b} गुना हैं, इसलिए वे ${a}×${h} और ${b}×${h} हैं।`, math(`${a * h},\\ ${b * h}`), `${a} और ${b} में 1 से बड़ा कोई उभयनिष्ठ गुणनखंड नहीं है, इसलिए ${LCM_EN} = ${HCF_EN} × ${a} × ${b}।`, math(`${h}\\times${a}\\times${b}=${L}`)],
      pa: [`ਸੰਖਿਆਵਾਂ ਆਪਣੇ ${HCF_EN} ਦੀਆਂ ${a} ਅਤੇ ${b} ਗੁਣਾ ਹਨ, ਇਸ ਲਈ ਉਹ ${a}×${h} ਅਤੇ ${b}×${h} ਹਨ।`, math(`${a * h},\\ ${b * h}`), `${a} ਅਤੇ ${b} ਵਿੱਚ 1 ਤੋਂ ਵੱਡਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${LCM_EN} = ${HCF_EN} × ${a} × ${b}।`, math(`${h}\\times${a}\\times${b}=${L}`)],
    },
    variables: { a, b, hcf: h },
    numeric: L, numericKind: "COUNT",
  };
}

function ql006(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 2 && y <= 7));
  const h = int(rng, 2, 15);
  const L = a * b * h;
  const big = b * h;
  return {
    qlId: "RAP4-QL-006", cpId: "RAP4-CP-002", taskKind: "RATIO_LCM_TO_LARGER_NUMBER",
    stem: T3(
      `Two numbers are in the ratio ${a} : ${b} and their ${LCM_EN} is ${L}. Find the larger number.`,
      `दो संख्याओं का अनुपात ${a} : ${b} है और उनका ${LCM_HI} ${L} है। बड़ी संख्या ज्ञात कीजिए।`,
      `ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ${LCM_PA} ${L} ਹੈ। ਵੱਡੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(big), hi: String(big), pa: String(big) },
    distractors: numberWrongs(big, [a * h, h, L / b, L / a === big ? 0 : L / a]),
    explanation: {
      en: [`Let the numbers be ${cf(a, "h")} and ${cf(b, "h")}, where h is their HCF. Because ${a} and ${b} have no common factor greater than 1, their LCM is ${a}×${b}×h.`, math(`${a}\\times${b}\\times h=${L}\\ \\Rightarrow\\ h=${h}`), `The larger number is ${b} times h.`, math(`${b}\\times${h}=${big}`)],
      hi: [`मान लें संख्याएँ ${cf(a, "h")} और ${cf(b, "h")} हैं, जहाँ h उनका ${HCF_EN} है। ${a} और ${b} में 1 से बड़ा कोई उभयनिष्ठ गुणनखंड नहीं है, इसलिए ${LCM_EN} = ${a}×${b}×h।`, math(`${a}\\times${b}\\times h=${L}\\ \\Rightarrow\\ h=${h}`), `बड़ी संख्या h की ${b} गुना है।`, math(`${b}\\times${h}=${big}`)],
      pa: [`ਮੰਨ ਲਓ ਸੰਖਿਆਵਾਂ ${cf(a, "h")} ਅਤੇ ${cf(b, "h")} ਹਨ, ਜਿੱਥੇ h ਉਨ੍ਹਾਂ ਦਾ ${HCF_EN} ਹੈ। ${a} ਅਤੇ ${b} ਵਿੱਚ 1 ਤੋਂ ਵੱਡਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${LCM_EN} = ${a}×${b}×h।`, math(`${a}\\times${b}\\times h=${L}\\ \\Rightarrow\\ h=${h}`), `ਵੱਡੀ ਸੰਖਿਆ h ਦੀ ${b} ਗੁਣਾ ਹੈ।`, math(`${b}\\times${h}=${big}`)],
    },
    variables: { a, b, lcm: L },
    numeric: big, numericKind: "COUNT",
  };
}

function ql007(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 1 && y <= 6));
  const h = int(rng, 2, 15);
  const P = a * b * h * h;
  return {
    qlId: "RAP4-QL-007", cpId: "RAP4-CP-002", taskKind: "RATIO_PRODUCT_TO_HCF",
    stem: T3(
      `The product of two positive integers is ${P} and their ratio is ${a} : ${b}. Find their ${HCF_EN}.`,
      `दो धनात्मक पूर्णांकों का गुणनफल ${P} है और उनका अनुपात ${a} : ${b} है। उनका ${HCF_HI} ज्ञात कीजिए।`,
      `ਦੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਗੁਣਨਫਲ ${P} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ। ਉਨ੍ਹਾਂ ਦਾ ${HCF_PA} ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(h), hi: String(h), pa: String(h) },
    distractors: numberWrongs(h, [h * h, a * b * h, P / (a * b) === h ? 0 : P / (a * b), h + a]),
    explanation: {
      en: [`Because ${a} and ${b} have no common factor greater than 1, the numbers are ${cf(a, "h")} and ${cf(b, "h")}, where h is the HCF.`, math(`${cf(a, "h")}\\times${cf(b, "h")}=${P}\\ \\Rightarrow\\ h^2=\\frac{${P}}{${a * b}}=${h * h}`), `So the HCF is the square root.`, math(`h=\\sqrt{${h*h}}=${h}`)],
      hi: [`${a} और ${b} में 1 से बड़ा कोई उभयनिष्ठ गुणनखंड नहीं है, इसलिए संख्याएँ ${cf(a, "h")} और ${cf(b, "h")} हैं, जहाँ h उनका ${HCF_EN} है।`, math(`${cf(a, "h")}\\times${cf(b, "h")}=${P}\\ \\Rightarrow\\ h^2=\\frac{${P}}{${a * b}}=${h * h}`), `अतः ${HCF_EN} इसका वर्गमूल है।`, math(`h=\\sqrt{${h*h}}=${h}`)],
      pa: [`${a} ਅਤੇ ${b} ਵਿੱਚ 1 ਤੋਂ ਵੱਡਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸੰਖਿਆਵਾਂ ${cf(a, "h")} ਅਤੇ ${cf(b, "h")} ਹਨ, ਜਿੱਥੇ h ਉਨ੍ਹਾਂ ਦਾ ${HCF_EN} ਹੈ।`, math(`${cf(a, "h")}\\times${cf(b, "h")}=${P}\\ \\Rightarrow\\ h^2=\\frac{${P}}{${a * b}}=${h * h}`), `ਇਸ ਲਈ ${HCF_EN} ਇਸਦਾ ਵਰਗਮੂਲ ਹੈ।`, math(`h=\\sqrt{${h*h}}=${h}`)],
    },
    variables: { a, b, product: P },
    numeric: h, numericKind: "COUNT",
  };
}

/* ---------------- CP-003: squares / product ---------------- */

function ql008(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 1 && y <= 7));
  const k = int(rng, 2, 9);
  const S = (a * a + b * b) * k * k;
  const big = b * k;
  return {
    qlId: "RAP4-QL-008", cpId: "RAP4-CP-003", taskKind: "RATIO_SUM_OF_SQUARES_TO_LARGER",
    stem: T3(
      `The ratio of two positive numbers is ${a} : ${b} and the sum of their squares is ${S}. Find the larger number.`,
      `दो धनात्मक संख्याओं का अनुपात ${a} : ${b} है और उनके वर्गों का योग ${S} है। बड़ी संख्या ज्ञात कीजिए।`,
      `ਦੋ ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਜੋੜ ${S} ਹੈ। ਵੱਡੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(big), hi: String(big), pa: String(big) },
    distractors: numberWrongs(big, [a * k, (a + b) * k, k * k, Math.round(Math.sqrt(S))]),
    explanation: {
      en: [`Let the numbers be ${cf(a, "k")} and ${cf(b, "k")}.`, math(`(${cf(a, "k")})^2+(${cf(b, "k")})^2=${S}\\ \\Rightarrow\\ ${a * a + b * b}k^2=${S}`), math(`k^2=\\frac{${S}}{${a*a+b*b}}=${k*k}\\ \\Rightarrow\\ k=\\sqrt{${k*k}}=${k}`), `The larger number is ${cf(b, "k")}.`, math(`${b}\\times${k}=${big}`)],
      hi: [`मान लें संख्याएँ ${cf(a, "k")} और ${cf(b, "k")} हैं।`, math(`(${cf(a, "k")})^2+(${cf(b, "k")})^2=${S}\\ \\Rightarrow\\ ${a * a + b * b}k^2=${S}`), math(`k^2=\\frac{${S}}{${a*a+b*b}}=${k*k}\\ \\Rightarrow\\ k=\\sqrt{${k*k}}=${k}`), `बड़ी संख्या ${cf(b, "k")} है।`, math(`${b}\\times${k}=${big}`)],
      pa: [`ਮੰਨ ਲਓ ਸੰਖਿਆਵਾਂ ${cf(a, "k")} ਅਤੇ ${cf(b, "k")} ਹਨ।`, math(`(${cf(a, "k")})^2+(${cf(b, "k")})^2=${S}\\ \\Rightarrow\\ ${a * a + b * b}k^2=${S}`), math(`k^2=\\frac{${S}}{${a*a+b*b}}=${k*k}\\ \\Rightarrow\\ k=\\sqrt{${k*k}}=${k}`), `ਵੱਡੀ ਸੰਖਿਆ ${cf(b, "k")} ਹੈ।`, math(`${b}\\times${k}=${big}`)],
    },
    variables: { a, b, sumOfSquares: S },
    numeric: big, numericKind: "COUNT",
  };
}

function ql009(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 1 && y <= 7));
  const k = int(rng, 2, 12);
  const P = a * b * k * k;
  const small = a * k;
  return {
    qlId: "RAP4-QL-009", cpId: "RAP4-CP-003", taskKind: "RATIO_PRODUCT_TO_SMALLER",
    stem: T3(
      `The ratio of two numbers is ${a} : ${b} and their product is ${P}. Find the smaller number.`,
      `दो संख्याओं का अनुपात ${a} : ${b} है और उनका गुणनफल ${P} है। छोटी संख्या ज्ञात कीजिए।`,
      `ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ${P} ਹੈ। ਛੋਟੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(small), hi: String(small), pa: String(small) },
    distractors: numberWrongs(small, [b * k, k, (a + b) * k, a * b * k]),
    explanation: {
      en: [`Let the numbers be ${cf(a, "k")} and ${cf(b, "k")}.`, math(`${cf(a, "k")}\\times${cf(b, "k")}=${P}\\ \\Rightarrow\\ ${a * b}k^2=${P}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `The smaller number is ${cf(a, "k")}.`, math(`${a}\\times${k}=${small}`)],
      hi: [`मान लें संख्याएँ ${cf(a, "k")} और ${cf(b, "k")} हैं।`, math(`${cf(a, "k")}\\times${cf(b, "k")}=${P}\\ \\Rightarrow\\ ${a * b}k^2=${P}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `छोटी संख्या ${cf(a, "k")} है।`, math(`${a}\\times${k}=${small}`)],
      pa: [`ਮੰਨ ਲਓ ਸੰਖਿਆਵਾਂ ${cf(a, "k")} ਅਤੇ ${cf(b, "k")} ਹਨ।`, math(`${cf(a, "k")}\\times${cf(b, "k")}=${P}\\ \\Rightarrow\\ ${a * b}k^2=${P}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `ਛੋਟੀ ਸੰਖਿਆ ${cf(a, "k")} ਹੈ।`, math(`${a}\\times${k}=${small}`)],
    },
    variables: { a, b, product: P },
    numeric: small, numericKind: "COUNT",
  };
}

function ql010(rng: Rng): Rap004Case {
  const [a, b] = pick(rng, PAIRS.filter(([x, y]) => x >= 2 && y <= 8));
  const k = int(rng, 2, 9);
  const D = (b * b - a * a) * k * k;
  const total = (a + b) * k;
  return {
    qlId: "RAP4-QL-010", cpId: "RAP4-CP-003", taskKind: "RATIO_DIFF_OF_SQUARES_TO_SUM",
    stem: T3(
      `The ratio of two positive numbers is ${a} : ${b} and the difference of their squares is ${D}. Find the sum of the numbers.`,
      `दो धनात्मक संख्याओं का अनुपात ${a} : ${b} है और उनके वर्गों का अंतर ${D} है। संख्याओं का योग ज्ञात कीजिए।`,
      `ਦੋ ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a} : ${b} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਵਰਗਾਂ ਦਾ ਅੰਤਰ ${D} ਹੈ। ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(total), hi: String(total), pa: String(total) },
    distractors: numberWrongs(total, [b * k, (b - a) * k, k * (a + b + 1), a * k]),
    explanation: {
      en: [`Let the numbers be ${cf(a, "k")} and ${cf(b, "k")}.`, math(`(${cf(b, "k")})^2-(${cf(a, "k")})^2=${D}\\ \\Rightarrow\\ ${b * b - a * a}k^2=${D}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `The numbers are ${a * k} and ${b * k}, so their sum is`, math(`${a * k}+${b * k}=${total}`)],
      hi: [`मान लें संख्याएँ ${cf(a, "k")} और ${cf(b, "k")} हैं।`, math(`(${cf(b, "k")})^2-(${cf(a, "k")})^2=${D}\\ \\Rightarrow\\ ${b * b - a * a}k^2=${D}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `संख्याएँ ${a * k} और ${b * k} हैं, इसलिए उनका योग`, math(`${a * k}+${b * k}=${total}`)],
      pa: [`ਮੰਨ ਲਓ ਸੰਖਿਆਵਾਂ ${cf(a, "k")} ਅਤੇ ${cf(b, "k")} ਹਨ।`, math(`(${cf(b, "k")})^2-(${cf(a, "k")})^2=${D}\\ \\Rightarrow\\ ${b * b - a * a}k^2=${D}`), math(`k^2=${k * k}\\ \\Rightarrow\\ k=${k}`), `ਸੰਖਿਆਵਾਂ ${a * k} ਅਤੇ ${b * k} ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ`, math(`${a * k}+${b * k}=${total}`)],
    },
    variables: { a, b, differenceOfSquares: D },
    numeric: total, numericKind: "COUNT",
  };
}

/* ---------------- CP-004: expressions and linked equalities ---------------- */

function fracText(n: number, d: number): string {
  const g = gcd(n, d);
  const nn = n / g, dd = d / g;
  return dd === 1 ? String(nn) : `${nn}/${dd}`;
}
const term = (c: number, v: string) => (c === 1 ? v : `${c}${v}`);

function ql011(rng: Rng): Rap004Case {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const [a, b] = pick(rng, PAIRS.filter(([, y]) => y <= 7));
    const p = int(rng, 1, 5), q = int(rng, 1, 5), r = int(rng, 1, 5), s = int(rng, 1, 5);
    const sgn = rng() < 0.5 ? 1 : -1;
    const num = p * a + q * b;
    const den = r * a + sgn * s * b;
    if (den <= 0) continue;
    if (p === r && q === s) continue;
    const answer = fracText(num, den);
    if (num === den) continue;
    const swapNum = p * b + q * a, swapDen = r * b + sgn * s * a;
    const wrong = [
      fracText(den, num),
      swapDen > 0 ? fracText(swapNum, swapDen) : "",
      fracText(num + 1, den),
      fracText(num, den + 1),
    ];
    const expr = `(${term(p, "x")} + ${term(q, "y")})/(${term(r, "x")} ${sgn === 1 ? "+" : "−"} ${term(s, "y")})`;
    const numTex = `${p}\\times${a}+${q}\\times${b}=${num}`;
    const denTex = `${r}\\times${a}${sgn === 1 ? "+" : "-"}${s}\\times${b}=${den}`;
    return {
      qlId: "RAP4-QL-011", cpId: "RAP4-CP-004", taskKind: "RATIO_TO_EXPRESSION_VALUE",
      stem: T3(
        `If x : y = ${a} : ${b}, find the value of ${expr}.`,
        `यदि x : y = ${a} : ${b} है, तो ${expr} का मान ज्ञात कीजिए।`,
        `ਜੇ x : y = ${a} : ${b} ਹੈ, ਤਾਂ ${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
      ),
      answer: { en: answer, hi: answer, pa: answer },
      distractors: textWrongs(answer, wrong),
      explanation: {
        en: [`Take x = ${cf(a, "k")} and y = ${cf(b, "k")}.`, `The numerator, in terms of k, is ${num}k:`, math(numTex), `The denominator, in terms of k, is ${den}k:`, math(denTex), `The k cancels, so the value is`, math(`\\frac{${num}}{${den}}=${answer.includes("/") ? `\\frac{${answer.split("/")[0]}}{${answer.split("/")[1]}}` : answer}`)],
        hi: [`मान लें x = ${cf(a, "k")} और y = ${cf(b, "k")}।`, `अंश k के रूप में ${num}k है:`, math(numTex), `हर k के रूप में ${den}k है:`, math(denTex), `k कट जाता है, इसलिए मान`, math(`\\frac{${num}}{${den}}=${answer.includes("/") ? `\\frac{${answer.split("/")[0]}}{${answer.split("/")[1]}}` : answer}`)],
        pa: [`ਮੰਨ ਲਓ x = ${cf(a, "k")} ਅਤੇ y = ${cf(b, "k")}।`, `ਅੰਸ਼ k ਦੇ ਰੂਪ ਵਿੱਚ ${num}k ਹੈ:`, math(numTex), `ਹਰ k ਦੇ ਰੂਪ ਵਿੱਚ ${den}k ਹੈ:`, math(denTex), `k ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਮੁੱਲ`, math(`\\frac{${num}}{${den}}=${answer.includes("/") ? `\\frac{${answer.split("/")[0]}}{${answer.split("/")[1]}}` : answer}`)],
      },
      variables: { a, b, p, q, r, s, denominatorSign: sgn },
      numeric: answer, numericKind: "FRACTION",
    };
  }
  throw new Error("RAP4-QL-011: could not build a case.");
}

function ql012(rng: Rng): Rap004Case {
  const [b, a] = pick(rng, PAIRS.filter(([x, y]) => y <= 9 && x >= 1)); // a > b
  const X = a + b, Y = a - b;
  const [rx, ry] = reduce([X, Y]) as [number, number];
  const wrong = [`${a} : ${b}`, colon([ry, rx]).replace(":", " : "), `${a + b} : ${b}`, `${a} : ${a - b + 1}`];
  const ans = `${rx} : ${ry}`;
  return {
    qlId: "RAP4-QL-012", cpId: "RAP4-CP-004", taskKind: "SUM_DIFF_RATIO_TO_RATIO",
    stem: T3(
      `If (x + y) : (x − y) = ${a} : ${b}, find x : y.`,
      `यदि (x + y) : (x − y) = ${a} : ${b} है, तो x : y ज्ञात कीजिए।`,
      `ਜੇ (x + y) : (x − y) = ${a} : ${b} ਹੈ, ਤਾਂ x : y ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: ans, hi: ans, pa: ans },
    distractors: textWrongs(ans, wrong),
    explanation: {
      en: [`Write the ratio as a fraction and cross-multiply.`, math(`${b}(x+y)=${a}(x-y)`), math(`${b}x+${b}y=${a}x-${a}y`), `Collect x on one side and y on the other.`, math(`${a + b}y=${a - b}x\\ \\Rightarrow\\ \\frac{x}{y}=\\frac{${a + b}}{${a - b}}${(a + b) / gcd(a + b, a - b) === a + b ? "" : `=\\frac{${rx}}{${ry}}`}`)],
      hi: [`अनुपात को भिन्न के रूप में लिखकर तिरछा गुणा करें।`, math(`${b}(x+y)=${a}(x-y)`), math(`${b}x+${b}y=${a}x-${a}y`), `एक ओर x और दूसरी ओर y इकट्ठा करें।`, math(`${a + b}y=${a - b}x\\ \\Rightarrow\\ \\frac{x}{y}=\\frac{${a + b}}{${a - b}}${(a + b) / gcd(a + b, a - b) === a + b ? "" : `=\\frac{${rx}}{${ry}}`}`)],
      pa: [`ਅਨੁਪਾਤ ਨੂੰ ਭਿੰਨ ਵਜੋਂ ਲਿਖ ਕੇ ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ।`, math(`${b}(x+y)=${a}(x-y)`), math(`${b}x+${b}y=${a}x-${a}y`), `ਇੱਕ ਪਾਸੇ x ਅਤੇ ਦੂਜੇ ਪਾਸੇ y ਇਕੱਠੇ ਕਰੋ।`, math(`${a + b}y=${a - b}x\\ \\Rightarrow\\ \\frac{x}{y}=\\frac{${a + b}}{${a - b}}${(a + b) / gcd(a + b, a - b) === a + b ? "" : `=\\frac{${rx}}{${ry}}`}`)],
    },
    variables: { a, b },
    numeric: `${rx}:${ry}`, numericKind: "RATIO",
  };
}

function ql013(rng: Rng): Rap004Case {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const p = int(rng, 2, 8), q = int(rng, 2, 8), r = int(rng, 2, 8);
    if (new Set([p, q, r]).size < 3) continue;
    const L = lcm(lcm(p, q), r);
    const parts = reduce([L / p, L / q, L / r]);
    if (Math.max(...parts) > 60) continue;
    const ans = ratioText(parts);
    const wrong = [ratioText(reduce([p, q, r])), ratioText([...parts].reverse()), ratioText([parts[1]!, parts[0]!, parts[2]!]), ratioText([parts[0]!, parts[2]!, parts[1]!])];
    const wp = L / p, wq = L / q, wr = L / r;
    return {
      qlId: "RAP4-QL-013", cpId: "RAP4-CP-004", taskKind: "EQUAL_PRODUCTS_TO_RATIO",
      stem: T3(
        `For positive x, y and z, if ${p}x = ${q}y = ${r}z, find x : y : z.`,
        `यदि x, y और z धनात्मक हैं और ${p}x = ${q}y = ${r}z है, तो x : y : z ज्ञात कीजिए।`,
        `ਜੇ x, y ਅਤੇ z ਧਨਾਤਮਕ ਹਨ ਅਤੇ ${p}x = ${q}y = ${r}z ਹੈ, ਤਾਂ x : y : z ਪਤਾ ਕਰੋ।`,
      ),
      answer: { en: ans, hi: ans, pa: ans },
      distractors: textWrongs(ans, wrong),
      explanation: {
        en: [`Let ${p}x = ${q}y = ${r}z equal the LCM of ${p}, ${q} and ${r}, which is ${L}.`, math(`x=\\frac{${L}}{${p}}=${wp},\\quad y=\\frac{${L}}{${q}}=${wq},\\quad z=\\frac{${L}}{${r}}=${wr}`), `So x : y : z is`, math(`${wp} : ${wq} : ${wr}${gcd(gcd(wp, wq), wr) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
        hi: [`मान लें ${p}x = ${q}y = ${r}z = ${p}, ${q} और ${r} का LCM = ${L}।`, math(`x=\\frac{${L}}{${p}}=${wp},\\quad y=\\frac{${L}}{${q}}=${wq},\\quad z=\\frac{${L}}{${r}}=${wr}`), `इसलिए x : y : z`, math(`${wp} : ${wq} : ${wr}${gcd(gcd(wp, wq), wr) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
        pa: [`ਮੰਨ ਲਓ ${p}x = ${q}y = ${r}z = ${p}, ${q} ਅਤੇ ${r} ਦਾ LCM = ${L}।`, math(`x=\\frac{${L}}{${p}}=${wp},\\quad y=\\frac{${L}}{${q}}=${wq},\\quad z=\\frac{${L}}{${r}}=${wr}`), `ਇਸ ਲਈ x : y : z`, math(`${wp} : ${wq} : ${wr}${gcd(gcd(wp, wq), wr) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
      },
      variables: { p, q, r },
      numeric: parts.join(":"), numericKind: "RATIO",
    };
  }
  throw new Error("RAP4-QL-013: could not build a case.");
}

/* ---------------- CP-005: proportion notation and fractional ratios ---------------- */

function ql014(rng: Rng): Rap004Case {
  const [c, d] = pick(rng, PAIRS.filter(([x, y]) => x >= 2 && y <= 9));
  const t = int(rng, 2, 4); // right-hand side is scaled so it is not already reduced
  const m = int(rng, 2, 9);
  const xFirst = rng() < 0.5;
  // Left side a : x (or x : a) equals the right side (c*t) : (d*t).
  const ans = xFirst ? c * m : d * m;
  const known = xFirst ? d * m : c * m;
  const left = xFirst ? `x : ${known}` : `${known} : x`;
  const right = `${c * t} : ${d * t}`;
  const eq = xFirst ? `x \\times ${d * t} = ${known} \\times ${c * t}` : `${known} \\times ${d * t} = x \\times ${c * t}`;
  const solve = xFirst ? `x=\\frac{${known}\\times${c * t}}{${d * t}}=${ans}` : `x=\\frac{${known}\\times${d * t}}{${c * t}}=${ans}`;
  return {
    qlId: "RAP4-QL-014", cpId: "RAP4-CP-005", taskKind: "PROPORTION_FIND_X",
    stem: T3(
      `Find the value of x in the proportion ${left} = ${right}.`,
      `अनुपात ${left} = ${right} में x का मान ज्ञात कीजिए।`,
      `ਅਨੁਪਾਤ ${left} = ${right} ਵਿੱਚ x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`,
    ),
    answer: { en: String(ans), hi: String(ans), pa: String(ans) },
    distractors: numberWrongs(ans, [known, c * t + d * t, xFirst ? d * m + 1 : c * m + 1, known + c]),
    explanation: {
      en: [`The two ratios are equal. Multiply the first term by the fourth and the second by the third.`, math(eq), `Divide both sides by ${xFirst ? d*t : c*t} to find x.`, math(solve)],
      hi: [`दोनों अनुपात बराबर हैं। पहले पद को चौथे से और दूसरे को तीसरे से गुणा करें।`, math(eq), `फिर दोनों ओर ${xFirst ? d*t : c*t} से भाग दें।`, math(solve)],
      pa: [`ਦੋਵੇਂ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹਨ। ਪਹਿਲੇ ਪਦ ਨੂੰ ਚੌਥੇ ਨਾਲ ਅਤੇ ਦੂਜੇ ਨੂੰ ਤੀਜੇ ਨਾਲ ਗੁਣਾ ਕਰੋ।`, math(eq), `ਫਿਰ ਦੋਵੇਂ ਪਾਸੇ ${xFirst ? d*t : c*t} ਨਾਲ ਭਾਗ ਦਿਓ।`, math(solve)],
    },
    variables: { known, ratioFirst: c * t, ratioSecond: d * t, xFirst: xFirst ? 1 : 0 },
    numeric: ans, numericKind: "COUNT",
  };
}

function distinctDenominators(rng: Rng, n: number): number[] {
  const out: number[] = [];
  while (out.length < n) {
    const d = int(rng, 2, 9);
    if (!out.includes(d)) out.push(d);
  }
  return out.sort((x, y) => x - y);
}

function ql015(rng: Rng): Rap004Case {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const ds = distinctDenominators(rng, 3);
    const L = ds.reduce((m, d) => lcm(m, d), 1);
    const parts = reduce(ds.map((d) => L / d));
    if (Math.max(...parts) > 50) continue;
    const ans = ratioText(parts);
    const wrong = [ratioText(ds), ratioText([...parts].reverse()), ratioText(reduce(ds.map((d) => L / d + 1))), ratioText([parts[1]!, parts[0]!, parts[2]!])];
    const fr = ds.map((d) => `1/${d}`).join(" : ");
    const frTex = ds.map((d) => `\\frac{1}{${d}}`).join(" : ");
    const mulTex = ds.map((d) => `\\frac{1}{${d}}\\times${L}=${L / d}`).join(",\\ ");
    return {
      qlId: "RAP4-QL-015", cpId: "RAP4-CP-005", taskKind: "FRACTION_RATIO_TO_WHOLE",
      stem: T3(
        `Express the ratio ${fr} in whole numbers in its simplest form.`,
        `अनुपात ${fr} को सरलतम पूर्ण संख्याओं के रूप में व्यक्त कीजिए।`,
        `ਅਨੁਪਾਤ ${fr} ਨੂੰ ਸਰਲਤਮ ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਲਿਖੋ।`,
      ),
      answer: { en: ans, hi: ans, pa: ans },
      distractors: textWrongs(ans, wrong),
      explanation: {
        en: [`Multiply every term by the LCM of the denominators, which is ${L}. This clears the fractions.`, math(frTex), math(mulTex), `So the ratio is`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
        hi: [`हर के LCM ${L} से सभी पदों को गुणा करें। इससे भिन्न हट जाती है।`, math(frTex), math(mulTex), `इसलिए अनुपात`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
        pa: [`ਹਰਾਂ ਦੇ LCM ${L} ਨਾਲ ਸਾਰੇ ਪਦਾਂ ਨੂੰ ਗੁਣਾ ਕਰੋ। ਇਸ ਨਾਲ ਭਿੰਨ ਹਟ ਜਾਂਦੀ ਹੈ।`, math(frTex), math(mulTex), `ਇਸ ਲਈ ਅਨੁਪਾਤ`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`)],
      },
      variables: { denominators: ds.join(",") },
      numeric: parts.join(":"), numericKind: "RATIO",
    };
  }
  throw new Error("RAP4-QL-015: could not build a case.");
}

function ql016(rng: Rng): Rap004Case {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const ds = distinctDenominators(rng, 3);
    const L = ds.reduce((m, d) => lcm(m, d), 1);
    const parts = reduce(ds.map((d) => L / d));
    const sum = parts.reduce((s, v) => s + v, 0);
    if (Math.max(...parts) > 30 || sum > 40) continue;
    const k = pick(rng, [10, 20, 25, 30, 40, 50, 60, 100]);
    const total = k * sum;
    const shares = parts.map((p) => p * k);
    const big = Math.max(...shares);
    if (new Set(shares).size < 3) continue;
    const fr = ds.map((d) => `1/${d}`).join(" : ");
    const wrong = shares.filter((s) => s !== big);
    const names = ["A", "B", "C"];
    const order = [...shares.keys()].sort((i, j) => shares[j]! - shares[i]!);
    const bigName = names[order[0]!]!;
    return {
      qlId: "RAP4-QL-016", cpId: "RAP4-CP-005", taskKind: "FRACTION_RATIO_SHARE",
      stem: T3(
        `${rs(total)} is divided among A, B and C in the ratio ${fr}. Find the largest share.`,
        `${rs(total)} को A, B और C में ${fr} के अनुपात में बाँटा जाता है। सबसे बड़ा हिस्सा ज्ञात कीजिए।`,
        `${rs(total)} ਨੂੰ A, B ਅਤੇ C ਵਿੱਚ ${fr} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ। ਸਭ ਤੋਂ ਵੱਡਾ ਹਿੱਸਾ ਪਤਾ ਕਰੋ।`,
      ),
      answer: { en: rs(big), hi: rs(big), pa: rs(big) },
      distractors: textWrongs(rs(big), [...wrong.map(rs), rs(Math.round(total / 3)), rs(big + k), rs(big - k)]),
      explanation: {
        en: [`First change the fractional ratio into whole numbers by multiplying by the LCM ${L}.`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`), `The parts add up to ${sum}, so one part is`, math(`\\frac{${total}}{${sum}}=${k}`), `${bigName} has the biggest part, ${Math.max(...parts)}.`, math(`${Math.max(...parts)}\\times${k}=${big}`)],
        hi: [`पहले LCM ${L} से गुणा करके भिन्नात्मक अनुपात को पूर्ण संख्याओं में बदलें।`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`), `भागों का योग ${sum} है, इसलिए एक भाग`, math(`\\frac{${total}}{${sum}}=${k}`), `${bigName} का भाग सबसे बड़ा, ${Math.max(...parts)}, है।`, math(`${Math.max(...parts)}\\times${k}=${big}`)],
        pa: [`ਪਹਿਲਾਂ LCM ${L} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਭਿੰਨ ਵਾਲੇ ਅਨੁਪਾਤ ਨੂੰ ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਬਦਲੋ।`, math(`${ds.map((d) => L / d).join(" : ")}${gcd(gcd(L / ds[0]!, L / ds[1]!), L / ds[2]!) > 1 ? ` = ${parts.join(" : ")}` : ""}`), `ਭਾਗਾਂ ਦਾ ਜੋੜ ${sum} ਹੈ, ਇਸ ਲਈ ਇੱਕ ਭਾਗ`, math(`\\frac{${total}}{${sum}}=${k}`), `${bigName} ਦਾ ਭਾਗ ਸਭ ਤੋਂ ਵੱਡਾ, ${Math.max(...parts)}, ਹੈ।`, math(`${Math.max(...parts)}\\times${k}=${big}`)],
      },
      variables: { total, denominators: ds.join(",") },
      numeric: big, numericKind: "MONEY",
    };
  }
  throw new Error("RAP4-QL-016: could not build a case.");
}

/* ---------------- CP-006: comparing ratios ---------------- */

function compareCase(rng: Rng, qlId: string, greatest: boolean): Rap004Case {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const pool = PAIRS.filter(([x, y]) => y <= 12);
    const picks: [number, number][] = [];
    while (picks.length < 4) {
      const c = pick(rng, [...PAIRS, [5, 12], [7, 11], [7, 12], [5, 11], [8, 11], [9, 11], [10, 11]] as [number, number][]);
      if (!picks.some((p) => p[0] === c[0] && p[1] === c[1])) picks.push(c);
    }
    void pool;
    const vals = picks.map(([x, y]) => x / y);
    const sorted = [...vals].sort((x, y) => x - y);
    if (sorted.some((v, i) => i > 0 && v - sorted[i - 1]! < 0.03)) continue;
    const target = greatest ? Math.max(...vals) : Math.min(...vals);
    const idx = vals.indexOf(target);
    const ans = `${picks[idx]![0]} : ${picks[idx]![1]}`;
    const texts = picks.map(([x, y]) => `${x} : ${y}`);
    const list = texts.join(", ");
    const listHi = `${texts.slice(0, -1).join(", ")} और ${texts.at(-1)}`;
    const listPa = `${texts.slice(0, -1).join(", ")} ਅਤੇ ${texts.at(-1)}`;
    const listEn = `${texts.slice(0, -1).join(", ")} and ${texts.at(-1)}`;
    void list;
    const common = picks.reduce((den, [,y]) => lcm(den,y), 1);
    const tops = picks.map(([x,y]) => x * (common/y));
    const fractions = picks.map(([x,y],i) => `\\frac{${x}}{${y}}=\\frac{${x}\\times ${common/y}}{${y}\\times ${common/y}}=\\frac{${tops[i]}}{${common}}`);
    return {
      qlId, cpId: "RAP4-CP-006", taskKind: greatest ? "GREATEST_RATIO" : "SMALLEST_RATIO",
      stem: greatest
        ? T3(`Which of the ratios ${listEn} is the greatest?`, `अनुपातों ${listHi} में सबसे बड़ा अनुपात कौन-सा है?`, `ਅਨੁਪਾਤਾਂ ${listPa} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਡਾ ਅਨੁਪਾਤ ਕਿਹੜਾ ਹੈ?`)
        : T3(`Which of the ratios ${listEn} is the smallest?`, `अनुपातों ${listHi} में सबसे छोटा अनुपात कौन-सा है?`, `ਅਨੁਪਾਤਾਂ ${listPa} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਛੋਟਾ ਅਨੁਪਾਤ ਕਿਹੜਾ ਹੈ?`),
      answer: { en: ans, hi: ans, pa: ans },
      distractors: textWrongs(ans, texts.filter((t) => t !== ans)),
      explanation: {
        ...perLang(l=>[
          L3(l,`Write the ratios as fractions. Use ${common} as the common denominator so that we can compare the numerators.`,
            `हर अनुपात को भिन्न के रूप में लिखें। सभी के हर ${common} कर लें ताकि केवल अंशों की तुलना करनी पड़े।`,
            `ਹਰ ਅਨੁਪਾਤ ਨੂੰ ਭਿੰਨ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ। ਸਾਰੇ ਹਰ ${common} ਕਰ ਲਓ ਤਾਂ ਜੋ ਸਿਰਫ਼ ਅੰਸ਼ਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਪਵੇ।`),
          math(fractions.slice(0,2).join(",\\quad ")), math(fractions.slice(2).join(",\\quad ")),
          L3(l,`The ${greatest?"largest":"smallest"} numerator is ${tops[idx]}, so ${ans} is the ${greatest?"greatest":"smallest"} ratio.`,
            `सबसे ${greatest?"बड़ा":"छोटा"} अंश ${tops[idx]} है। इसलिए सबसे ${greatest?"बड़ा":"छोटा"} अनुपात ${ans} है।`,
            `ਸਭ ਤੋਂ ${greatest?"ਵੱਡਾ":"ਛੋਟਾ"} ਅੰਸ਼ ${tops[idx]} ਹੈ। ਇਸ ਲਈ ਸਭ ਤੋਂ ${greatest?"ਵੱਡਾ":"ਛੋਟਾ"} ਅਨੁਪਾਤ ${ans} ਹੈ।`),
        ]),
      },
      variables: { ratios: texts.join(" | ") },
      numeric: ans.replace(/ /g, ""), numericKind: "CHOICE",
    };
  }
  throw new Error(`${qlId}: could not build a case.`);
}
const ql017 = (rng: Rng) => compareCase(rng, "RAP4-QL-017", true);
const ql018 = (rng: Rng) => compareCase(rng, "RAP4-QL-018", false);

// Work from two actual numbers. The difference is unchanged by the addition.
function ql019(rng: Rng): Rap004Case {
  const a = int(rng, 2, 8), b = a + 1, k = int(rng, 3, 11), extra = int(rng, 2, 6);
  const c = a + extra, d = b + extra, sum = (c + d) * k, x = extra * k;
  const answer = String(x);
  const lines = perLang(l => [
    L3(l, `The new numbers make up ${c+d} equal parts. Divide their sum by ${c+d} to find one part.`,
      `नई संख्याओं में कुल ${c+d} बराबर हिस्से हैं। एक हिस्से का मान निकालने के लिए योग को ${c+d} से भाग दें।`,
      `ਨਵੀਆਂ ਸੰਖਿਆਵਾਂ ਦੇ ਕੁੱਲ ${c+d} ਬਰਾਬਰ ਹਿੱਸੇ ਹਨ। ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਜੋੜ ਨੂੰ ${c+d} ਨਾਲ ਭਾਗ ਦਿਓ।`),
    math(`${sum}\\div(${c}+${d})=${k}`),
    L3(l, `Adding the same amount to both numbers keeps their difference unchanged. The difference is one part in each ratio, so one part is worth ${k} in both.`,
      `दोनों में एक ही संख्या जोड़ने से अंतर नहीं बदलता। दोनों अनुपातों में अंतर एक हिस्से का है, इसलिए दोनों में एक हिस्सा ${k} के बराबर है।`,
      `ਦੋਵਾਂ ਵਿੱਚ ਇੱਕੋ ਸੰਖਿਆ ਜੋੜਨ ਨਾਲ ਫ਼ਰਕ ਨਹੀਂ ਬਦਲਦਾ। ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਫ਼ਰਕ ਇੱਕ ਹਿੱਸੇ ਦਾ ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਵਿੱਚ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ${k} ਹੈ।`),
    L3(l, `The smaller number grew from ${a} parts to ${c} parts. Find the value of the extra parts.`,
      `छोटी संख्या ${a} हिस्सों से बढ़कर ${c} हिस्से हो गई। बढ़े हुए हिस्सों का मान निकालें।`,
      `ਛੋਟੀ ਸੰਖਿਆ ${a} ਹਿੱਸਿਆਂ ਤੋਂ ਵਧ ਕੇ ${c} ਹਿੱਸੇ ਹੋ ਗਈ। ਵਧੇ ਹੋਏ ਹਿੱਸਿਆਂ ਦਾ ਮੁੱਲ ਕੱਢੋ।`),
    math(`(${c}-${a})\\times ${k}=${x}`),
  ]);
  return { qlId:"RAP4-QL-019", cpId:"RAP4-CP-004", taskKind:"EQUAL_ADDITION_FROM_SUM",
    stem:T3(`Two numbers are in the ratio ${a}:${b}. After the same number is added to both, their ratio is ${c}:${d} and their sum is ${sum}. What number was added to each?`,
      `दो संख्याओं का अनुपात ${a}:${b} है। दोनों में एक ही संख्या जोड़ने पर उनका अनुपात ${c}:${d} और योग ${sum} हो जाता है। प्रत्येक में कौन-सी संख्या जोड़ी गई?`,
      `ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਹੈ। ਦੋਵਾਂ ਵਿੱਚ ਇੱਕੋ ਸੰਖਿਆ ਜੋੜਨ ਨਾਲ ਉਨ੍ਹਾਂ ਦਾ ਅਨੁਪਾਤ ${c}:${d} ਅਤੇ ਜੋੜ ${sum} ਹੋ ਜਾਂਦਾ ਹੈ। ਹਰੇਕ ਵਿੱਚ ਕਿਹੜੀ ਸੰਖਿਆ ਜੋੜੀ ਗਈ?`),
    answer:T3(answer,answer,answer), numeric:x, numericKind:"COUNT",
    distractors:numberWrongs(x,[2*x,k,c*k,a*k,d*k]), explanation:lines, variables:{a,b,c,d,sum} };
}

function ql020(rng: Rng): Rap004Case {
  const a = int(rng,2,5), b = a+int(rng,1,3), c = b+int(rng,1,4);
  const u = a*a+b*b, v = b*b+c*c, w = c*c+a*a, total = a*a+b*b+c*c;
  const answer = colon(reduce([a+b,b+c,c+a]));
  return { qlId:"RAP4-QL-020", cpId:"RAP4-CP-003", taskKind:"PAIR_SQUARES_TO_PAIR_SUMS",
    stem:T3(`For positive numbers a, b and c, (a² + b²):(b² + c²):(c² + a²) = ${u}:${v}:${w}. Find (a + b):(b + c):(c + a).`,
      `धनात्मक संख्याओं a, b और c के लिए (a² + b²):(b² + c²):(c² + a²) = ${u}:${v}:${w} है। (a + b):(b + c):(c + a) ज्ञात कीजिए।`,
      `ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ a, b ਅਤੇ c ਲਈ (a² + b²):(b² + c²):(c² + a²) = ${u}:${v}:${w} ਹੈ। (a + b):(b + c):(c + a) ਪਤਾ ਕਰੋ।`),
    answer:T3(answer,answer,answer), numeric:answer, numericKind:"RATIO", variables:{u,v,w},
    distractors:textWrongs(answer,[[a,b,c],[u,v,w],[a+b,a+c,b+c],[a*a,b*b,c*c]].map(r=>colon(reduce(r)))),
    explanation:perLang(l=>[
      L3(l,"Each square appears twice. Add the three parts and divide by two to get the total parts for the three squares.",
        "हर वर्ग दो बार आता है। तीनों पद जोड़कर दो से भाग दें। इससे तीनों वर्गों के कुल हिस्से मिलेंगे।",
        "ਹਰੇਕ ਵਰਗ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ। ਤਿੰਨੇ ਪਦ ਜੋੜ ਕੇ ਦੋ ਨਾਲ ਭਾਗ ਦਿਓ। ਇਸ ਨਾਲ ਤਿੰਨਾਂ ਵਰਗਾਂ ਦੇ ਕੁੱਲ ਹਿੱਸੇ ਮਿਲਣਗੇ।"),
      math(`(${u}+${v}+${w})\\div 2=${total}`),
      L3(l,"To get the parts for a², subtract the parts for b² + c². Repeat for b² and c².",
        "a² के हिस्से निकालने के लिए कुल में से b² + c² के हिस्से घटाएँ। इसी तरह b² और c² के हिस्से निकालें।",
        "a² ਦੇ ਹਿੱਸੇ ਕੱਢਣ ਲਈ ਕੁੱਲ ਵਿੱਚੋਂ b² + c² ਦੇ ਹਿੱਸੇ ਘਟਾਓ। ਇਸੇ ਤਰ੍ਹਾਂ b² ਅਤੇ c² ਦੇ ਹਿੱਸੇ ਕੱਢੋ।"),
      math(`a^2:b^2:c^2=(${total}-${v}):(${total}-${w}):(${total}-${u})=${a*a}:${b*b}:${c*c}`),
      L3(l,"Take the positive square roots, then add each pair in the order asked.",
        "धनात्मक वर्गमूल लें। फिर दिए गए क्रम में हर जोड़ी को जोड़ें।","ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਲਓ। ਫਿਰ ਦਿੱਤੇ ਕ੍ਰਮ ਵਿੱਚ ਹਰੇਕ ਜੋੜੀ ਨੂੰ ਜੋੜੋ।"),
      math(`a:b:c=${a}:${b}:${c}`),
      math(`(${a}+${b}):(${b}+${c}):(${c}+${a})=${answer}`),
    ]) };
}

function ql021(rng: Rng): Rap004Case {
  const m=int(rng,2,6), n=m+int(rng,1,4), k=int(rng,2,5), j=k+int(rng,1,4), x=int(rng,2,12);
  const a=m*k+x, b=n*k+x, c=m*j+x, d=n*j+x;
  const coef=b+c-a-d, diff=b*c-a*d;
  const answer=String(x);
  const sign=coef<0 ? -1 : 1;
  return { qlId:"RAP4-QL-021", cpId:"RAP4-CP-005", taskKind:"COMMON_SUBTRACTION_PROPORTION",
    stem:T3(`Subtracting the same number x from ${a}, ${b}, ${c} and ${d} gives two equal ratios, (${a} − x):(${b} − x) = (${c} − x):(${d} − x). Find x.`,
      `${a}, ${b}, ${c} और ${d} में से एक ही संख्या x घटाने पर (${a} − x):(${b} − x) = (${c} − x):(${d} − x) मिलता है। x का मान ज्ञात कीजिए।`,
      `${a}, ${b}, ${c} ਅਤੇ ${d} ਵਿੱਚੋਂ ਇੱਕੋ ਸੰਖਿਆ x ਘਟਾਉਣ ਨਾਲ (${a} − x):(${b} − x) = (${c} − x):(${d} − x) ਮਿਲਦਾ ਹੈ। x ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    answer:T3(answer,answer,answer), numeric:x, numericKind:"COUNT", variables:{a,b,c,d},
    distractors:numberWrongs(x,[Math.abs(diff),Math.abs(coef),b-a,c-a,d-a,a-x,b-x]),
    explanation:perLang(l=>[
      L3(l,"The ratios are equal. Multiply the first term by the fourth and the second by the third. The two products are equal.",
        "दोनों अनुपात बराबर हैं। पहले पद को चौथे से और दूसरे को तीसरे से गुणा करें। दोनों गुणनफल बराबर होंगे।",
        "ਦੋਵੇਂ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹਨ। ਪਹਿਲੇ ਪਦ ਨੂੰ ਚੌਥੇ ਨਾਲ ਅਤੇ ਦੂਜੇ ਨੂੰ ਤੀਜੇ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਦੋਵੇਂ ਗੁਣਨਫਲ ਬਰਾਬਰ ਹੋਣਗੇ।"),
      math(`(${a}-x)(${d}-x)=(${b}-x)(${c}-x)`),
      L3(l,"Expand both products. The same x² appears on both sides, so subtract it from each side.",
        "कोष्ठक खोलें। दोनों ओर x² है, इसलिए दोनों ओर से x² घटाएँ।","ਬਰੈਕਟਾਂ ਖੋਲ੍ਹੋ। ਦੋਵੇਂ ਪਾਸੇ x² ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਪਾਸਿਆਂ ਤੋਂ x² ਘਟਾਓ।"),
      math(`${a*d}-${a+d}x=${b*c}-${b+c}x`),
      L3(l,"Collect the terms with x on one side and the numbers on the other. Then divide to find x.",
        "x वाले पद एक ओर और संख्याएँ दूसरी ओर रखें। फिर भाग देकर x निकालें।","x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਅਤੇ ਸੰਖਿਆਵਾਂ ਦੂਜੇ ਪਾਸੇ ਰੱਖੋ। ਫਿਰ ਭਾਗ ਦੇ ਕੇ x ਕੱਢੋ।"),
      math(`${cf(sign*coef,"x")}=${sign*diff}\\quad\\Rightarrow\\quad x=${sign*diff}\\div ${sign*coef}=${x}`),
    ]) };
}


// Exam applications. Each draw is solved using the givens shared by all languages.
function examCase(
  id: number,
  cpId: Rap004CpId,
  taskKind: string,
  variables: Rap004Case["variables"],
  stem: Tri,
  numeric: number | string,
  wrong: string[],
  steps: (Tri | string)[],
): Rap004Case {
  const answer = String(numeric);
  return {
    qlId: `RAP4-QL-0${id}`,
    cpId,
    taskKind,
    variables,
    stem,
    numericKind: typeof numeric === "number" ? "COUNT" : "RATIO",
    numeric,
    answer: T3(answer, answer, answer),
    distractors: textWrongs(answer, wrong),
    explanation: perLang((l) =>
      steps.map((step) => (typeof step === "string" ? math(step) : step[l])),
    ),
  };
}
const simplified = (...terms: number[]) => colon(reduce(terms));

function ql022(rng: Rng) {
  const a = int(rng, 2, 5),
    b = a + 1,
    c = b + int(rng, 1, 3);
  const p = 5 * int(rng, 4, 7),
    q = 5 * int(rng, 2, 3),
    r = 5 * int(rng, 1, 2);
  const x = a * (100 + p),
    y = b * (100 + q),
    z = c * (100 + r);
  const answer = simplified(x, y, z);
  return examCase(
    22,
    "RAP4-CP-001",
    "SALARY_REVISIONS",
    { a, b, c, p, q, r },
    T3(
      `The monthly salaries of A, B and C are in the ratio ${a}:${b}:${c}. Their salaries rise by ${p}%, ${q}% and ${r}%, respectively. What is the new ratio of their salaries?`,
      `A, B और C के मासिक वेतन का अनुपात ${a}:${b}:${c} है। उनके वेतन में क्रमशः ${p}%, ${q}% और ${r}% की वृद्धि होती है। अब उनके वेतन का अनुपात क्या है?`,
      `A, B ਅਤੇ C ਦੀਆਂ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹਾਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b}:${c} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਤਨਖ਼ਾਹਾਂ ਕ੍ਰਮਵਾਰ ${p}%, ${q}% ਅਤੇ ${r}% ਵਧਦੀਆਂ ਹਨ। ਹੁਣ ਤਨਖ਼ਾਹਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    ),
    answer,
    [
      simplified(a, b, c),
      simplified(a * p, b * q, c * r),
      simplified(z, y, x),
      simplified(x, z, y),
    ],
    [
      T3(
        "Take each part as 100 so that the percentage increases are easy to calculate.",
        "प्रतिशत आसानी से निकालने के लिए एक हिस्सा 100 मान लें।",
        "ਫ਼ੀਸਦੀ ਵਾਧਾ ਸੌਖਾ ਕੱਢਣ ਲਈ ਇੱਕ ਹਿੱਸਾ 100 ਮੰਨ ਲਓ।",
      ),
      `A=${a}\\times(100+${p})=${x},\\quad B=${b}\\times(100+${q})=${y},\\quad C=${c}\\times(100+${r})=${z}`,
      T3(
        "Divide the three new amounts by their common factor.",
        "तीनों नए वेतनों को उनके महत्तम समापवर्तक से भाग दें।",
        "ਤਿੰਨਾਂ ਨਵੀਆਂ ਰਕਮਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਸਾਂਝੇ ਭਾਜਕ ਨਾਲ ਵੰਡੋ।",
      ),
      `${x}:${y}:${z}=${answer}`,
    ],
  );
}

function ql023(rng: Rng) {
  // Choose an equivalent second ratio small enough for hand calculation.
  const [a,b] = pick(rng, [[5,2],[7,3],[8,3],[9,4],[11,3],[7,2],[5,3]] as const);
  const k = int(rng, 6, 24);
  const changes: [number,number,number,number][]=[];
  for(let m=3;m<=18;m++)for(let f=2;f<=9;f++){
    const [p,q]=reduce([a*k+m+f,b*k-f]);
    if(p!<=25&&q!>=2)changes.push([m,f,p!,q!]);
  }
  const [more,fewer,c,d]=pick(rng,changes);
  const total = (a + b) * k,
    extra = more + fewer;
  return examCase(
    23,
    "RAP4-CP-005",
    "PASS_FAIL_RECONSTRUCTION",
    { a, b, c, d, more, fewer },
    T3(
      `The ratio of students who passed an exam to those who failed was ${a}:${b}. Had ${more} more students taken the exam and ${fewer} fewer failed, the ratio would have been ${c}:${d}. How many students actually took the exam?`,
      `एक परीक्षा में पास और फेल होने वाले विद्यार्थियों का अनुपात ${a}:${b} था। यदि ${more} विद्यार्थी और परीक्षा देते और फेल होने वालों की संख्या ${fewer} कम होती, तो यह अनुपात ${c}:${d} होता। वास्तव में कितने विद्यार्थियों ने परीक्षा दी थी?`,
      `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਪਾਸ ਅਤੇ ਫੇਲ੍ਹ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਸੀ। ਜੇ ${more} ਹੋਰ ਵਿਦਿਆਰਥੀ ਪ੍ਰੀਖਿਆ ਦਿੰਦੇ ਅਤੇ ਫੇਲ੍ਹ ਹੋਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ${fewer} ਘੱਟ ਹੁੰਦੀ ਤਾਂ ਇਹ ਅਨੁਪਾਤ ${c}:${d} ਹੁੰਦਾ। ਅਸਲ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ ਸੀ?`,
    ),
    total,
    [total + more, total - fewer, a * k, total + extra].map(String),
    [
      T3(
        `Let one part be x. Originally ${a}x passed and ${b}x failed. The extra students and the fall in failures both increase the pass count.`,
        `एक हिस्सा x मानें। पहले ${a}x पास और ${b}x फेल हुए। अधिक विद्यार्थियों के परीक्षा देने और कम विद्यार्थियों के फेल होने से पास होने वालों की संख्या दोनों तरह से बढ़ेगी।`,
        `ਇੱਕ ਹਿੱਸਾ x ਮੰਨੋ। ਪਹਿਲਾਂ ${a}x ਪਾਸ ਅਤੇ ${b}x ਫੇਲ੍ਹ ਹੋਏ। ਵੱਧ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਪ੍ਰੀਖਿਆ ਦੇਣ ਅਤੇ ਘੱਟ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਫੇਲ੍ਹ ਹੋਣ ਨਾਲ ਪਾਸ ਹੋਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਦੋਵਾਂ ਕਾਰਨਾਂ ਕਰਕੇ ਵਧੇਗੀ।`,
      ),
      `${more}+${fewer}=${extra},\\quad \\frac{${a}x+${extra}}{${b}x-${fewer}}=\\frac{${c}}{${d}}`,
      `${d}(${a}x+${extra})=${c}(${b}x-${fewer})`,
      `${c * b - d * a}x=${d * extra}+${c * fewer}=${(c * b - d * a) * k}\\quad\\Rightarrow x=${k}`,
      T3(
        "Use the original ratio to count everyone who took the exam.",
        "कुल संख्या के लिए मूल अनुपात के दोनों हिस्से जोड़ें।",
        "ਕੁੱਲ ਗਿਣਤੀ ਲਈ ਮੁੱਢਲੇ ਅਨੁਪਾਤ ਦੇ ਦੋਵੇਂ ਹਿੱਸੇ ਜੋੜੋ।",
      ),
      `(${a}+${b})\\times ${k}=${total}`,
    ],
  );
}

function ql024(rng: Rng) {
  const b = 10,
    a = int(rng, 6, 9),
    c = int(rng, 11, 15),
    q = 10 * int(rng, 2, 4);
  const e = (100 - q) / 10,
    d = int(rng, 2, a - 1),
    f = int(rng, 6, c - 1);
  const answer = simplified(a - d, b - e, c - f);
  return examCase(
    24,
    "RAP4-CP-004",
    "THREE_SAVINGS",
    { a, b, c, d, e, f, q },
    T3(
      `A, B and C earn monthly incomes in the ratio ${a}:${b}:${c}. Their monthly expenses are in the ratio ${d}:${e}:${f}, in that order. B saves ${q}% of their own income. What is the ratio of their monthly savings?`,
      `A, B और C की मासिक आय का अनुपात ${a}:${b}:${c} है और उनके मासिक खर्च का अनुपात इसी क्रम में ${d}:${e}:${f} है। B अपनी आय का ${q}% बचाता है। तीनों की मासिक बचत का अनुपात क्या है?`,
      `A, B ਅਤੇ C ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ${a}:${b}:${c} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ${d}:${e}:${f} ਹੈ। B ਆਪਣੀ ਆਮਦਨ ਦਾ ${q}% ਬਚਾਉਂਦਾ ਹੈ। ਤਿੰਨਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    ),
    answer,
    [
      colon([a, b, c]),
      simplified(d, e, f),
      simplified(c - f, b - e, a - d),
      simplified(a + d, b + e, c + f),
    ],
    [
      T3(
        "Take B’s income as 10. Subtract the savings to find B’s expenses.",
        "B की आय 10 मानें। बचत घटाकर B का खर्च निकालें।",
        "B ਦੀ ਆਮਦਨ 10 ਮੰਨੋ। ਬੱਚਤ ਘਟਾ ਕੇ B ਦਾ ਖ਼ਰਚ ਕੱਢੋ।",
      ),
      `10-10\\times\\frac{${q}}{100}=${e}`,
      T3(
        `B spends ${e}, matching the middle term of the expense ratio. Each part is therefore worth 1 in both ratios. Subtract each person's expenses from their income.`,
        `B का खर्च ${e} है और खर्च के अनुपात में भी B के ${e} हिस्से हैं। इसलिए दोनों अनुपातों में एक हिस्से का मान 1 है। हर व्यक्ति की आय से उसका खर्च घटाएँ।`,
        `B ਦਾ ਖ਼ਰਚ ${e} ਹੈ ਅਤੇ ਖ਼ਰਚ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੀ B ਦੇ ${e} ਹਿੱਸੇ ਹਨ। ਇਸ ਲਈ ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ 1 ਹੈ। ਹਰੇਕ ਦੀ ਆਮਦਨ ਵਿੱਚੋਂ ਉਸ ਦਾ ਖ਼ਰਚ ਘਟਾਓ।`,
      ),
      `(${a}-${d}):(${b}-${e}):(${c}-${f})=${answer}`,
    ],
  );
}

function ql025(rng: Rng) {
  const p = 5 * int(rng, 2, 8),
    q = 5 * int(rng, 1, 6),
    after = (100 + p) * (100 - q);
  const answer = simplified(10000, after);
  return examCase(
    25,
    "RAP4-CP-001",
    "PRICE_AND_USAGE",
    { p, q },
    T3(
      `The price of cooking oil rises by ${p}%. A family reduces its monthly oil consumption by ${q}%. What is the ratio of its earlier monthly expenditure on oil to its new expenditure?`,
      `खाने के तेल का दाम ${p}% बढ़ गया। एक परिवार ने तेल की मासिक खपत ${q}% घटा दी। तेल पर परिवार के पहले और अब के मासिक खर्च का अनुपात क्या है?`,
      `ਖਾਣ ਵਾਲੇ ਤੇਲ ਦਾ ਭਾਅ ${p}% ਵਧ ਗਿਆ। ਇੱਕ ਪਰਿਵਾਰ ਨੇ ਤੇਲ ਦੀ ਮਹੀਨਾਵਾਰ ਖਪਤ ${q}% ਘਟਾ ਦਿੱਤੀ। ਤੇਲ ਉੱਤੇ ਪਰਿਵਾਰ ਦੇ ਪਹਿਲਾਂ ਅਤੇ ਹੁਣ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    ),
    answer,
    [
      simplified(100, 100 + p),
      simplified(100, 100 - q),
      simplified(100, 100 + p - q),
      simplified(after, 10000),
    ],
    [
      T3(
        "Compare the old and new prices first, then the quantities. A rise increases the second term and a cut reduces it.",
        "पहले पुराने और नए दाम की तुलना करें, फिर खपत की। दाम बढ़ा है और खपत घटी है।",
        "ਪਹਿਲਾਂ ਪੁਰਾਣੇ ਅਤੇ ਨਵੇਂ ਭਾਅ ਦੀ ਤੁਲਨਾ ਕਰੋ, ਫਿਰ ਖਪਤ ਦੀ। ਭਾਅ ਵਧਿਆ ਹੈ ਅਤੇ ਖਪਤ ਘਟੀ ਹੈ।",
      ),
      `100:(100+${p})=100:${100 + p},\\quad 100:(100-${q})=100:${100 - q}`,
      T3(
        "Monthly spending is price per litre times litres bought. Multiply the corresponding terms.",
        "एक लीटर के दाम को खरीदे गए लीटर से गुणा करने पर खर्च मिलता है। दोनों अनुपातों के पहले पद आपस में और दूसरे पद आपस में गुणा करें।",
        "ਇੱਕ ਲੀਟਰ ਦੇ ਭਾਅ ਨੂੰ ਖ਼ਰੀਦੇ ਲੀਟਰਾਂ ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਖ਼ਰਚ ਮਿਲਦਾ ਹੈ। ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਦੇ ਪਹਿਲੇ ਅੰਕ ਆਪਸ ਵਿੱਚ ਤੇ ਦੂਜੇ ਅੰਕ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰੋ।",
      ),
      `(100\\times100):(${100 + p}\\times${100 - q})=10000:${after}=${answer}`,
    ],
  );
}

function ql026(rng: Rng) {
  const a = int(rng, 2, 4),
    b = a + 1,
    c = b + int(rng, 1, 3);
  const [x, y, z] = reduce([b * c, a * c, a * b]) as [number, number, number];
  const whole = x + y + z,
    sum = a + b + c,
    total = lcm(whole, sum) * int(rng, 4, 14) * 10;
  const due = (total * x) / whole,
    paid = (total * a) / sum;
  return examCase(
    26,
    "RAP4-CP-005",
    "WRONG_DISTRIBUTION",
    { a, b, c, total },
    T3(
      `A prize of ₹${total} was to be divided among A, B and C in the ratio 1/${a} : 1/${b} : 1/${c}. By mistake it was divided in the ratio ${a}:${b}:${c}. How many rupees less than the correct share did A receive?`,
      `₹${total} का इनाम A, B और C में 1/${a} : 1/${b} : 1/${c} के अनुपात में बाँटना था। गलती से रकम ${a}:${b}:${c} के अनुपात में बाँट दी गई। A को अपने सही हिस्से से कितने रुपये कम मिले?`,
      `₹${total} ਦਾ ਇਨਾਮ A, B ਅਤੇ C ਵਿੱਚ 1/${a} : 1/${b} : 1/${c} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਣਾ ਸੀ। ਗ਼ਲਤੀ ਨਾਲ ਰਕਮ ${a}:${b}:${c} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡ ਦਿੱਤੀ ਗਈ। A ਨੂੰ ਆਪਣੇ ਸਹੀ ਹਿੱਸੇ ਨਾਲੋਂ ਕਿੰਨੇ ਰੁਪਏ ਘੱਟ ਮਿਲੇ?`,
    ),
    due - paid,
    [
      due,
      paid,
      (total * c) / sum - (total * z) / whole,
      total / whole,
      total / sum,
    ].map(String),
    [
      T3(
        `Multiply all three fractions by ${lcm(lcm(a, b), c)} to get the intended shares in whole parts.`,
        `तीनों भिन्नों को ${lcm(lcm(a, b), c)} से गुणा करके सही अनुपात पूर्ण संख्याओं में लिखें।`,
        `ਤਿੰਨਾਂ ਭਿੰਨਾਂ ਨੂੰ ${lcm(lcm(a, b), c)} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਸਹੀ ਅਨੁਪਾਤ ਪੂਰੇ ਅੰਕਾਂ ਵਿੱਚ ਲਿਖੋ।`,
      ),
      `\\frac{1}{${a}}:\\frac{1}{${b}}:\\frac{1}{${c}}=${x}:${y}:${z}`,
      T3(
        "Calculate A’s correct share and the amount actually paid, in that order.",
        "पहले A का सही हिस्सा और फिर मिली हुई रकम निकालें।",
        "ਪਹਿਲਾਂ A ਦਾ ਸਹੀ ਹਿੱਸਾ ਤੇ ਫਿਰ ਮਿਲੀ ਰਕਮ ਕੱਢੋ।",
      ),
      `${total}\\times\\frac{${x}}{${whole}}=${due},\\quad ${total}\\times\\frac{${a}}{${sum}}=${paid}`,
      T3(
        "Subtract what A received from what A was owed.",
        "सही हिस्से में से मिली रकम घटाएँ।",
        "ਸਹੀ ਹਿੱਸੇ ਵਿੱਚੋਂ ਮਿਲੀ ਰਕਮ ਘਟਾਓ।",
      ),
      `${due}-${paid}=${due - paid}`,
    ],
  );
}

/* ---------------- public API ---------------- */

const BUILDERS: Readonly<Record<string, (rng: Rng) => Rap004Case>> = {
  "RAP4-QL-001": ql001, "RAP4-QL-002": ql002, "RAP4-QL-003": ql003, "RAP4-QL-004": ql004,
  "RAP4-QL-005": ql005, "RAP4-QL-006": ql006, "RAP4-QL-007": ql007, "RAP4-QL-008": ql008,
  "RAP4-QL-009": ql009, "RAP4-QL-010": ql010, "RAP4-QL-011": ql011, "RAP4-QL-012": ql012,
  "RAP4-QL-013": ql013, "RAP4-QL-014": ql014, "RAP4-QL-015": ql015, "RAP4-QL-016": ql016,
  "RAP4-QL-017": ql017, "RAP4-QL-018": ql018,
  "RAP4-QL-022": ql022, "RAP4-QL-023": ql023, "RAP4-QL-024": ql024,
  "RAP4-QL-025": ql025, "RAP4-QL-026": ql026,
  "RAP4-QL-019": ql019, "RAP4-QL-020": ql020, "RAP4-QL-021": ql021,
};

export function generateRap004Case(qlId: string, seed: string): Rap004Case {
  const build = BUILDERS[qlId];
  if (!build) throw new Error(`Unknown RAP-004 question language '${qlId}'.`);
  return tightenRatios(build(makeRng(`${qlId}:${seed}`)));
}

/** House style across RAP: ratios are written 3:4, not 3 : 4. */
function tightenRatios(c: Rap004Case): Rap004Case {
  const t = (x: string) => x.replace(/ : /g, ":");
  const tri = (x: Tri): Tri => ({ en: t(x.en), hi: t(x.hi), pa: t(x.pa) });
  const arr = (x: Readonly<Record<Lang, readonly string[]>>) => ({ en: x.en.map(t), hi: x.hi.map(t), pa: x.pa.map(t) });
  return { ...c, stem: tri(c.stem), answer: tri(c.answer), distractors: arr(c.distractors), explanation: arr(c.explanation) };
}

export function rap004QlForCp(cpId: string, seed: string): string {
  const list = RAP004_CP_QLS[cpId as Rap004CpId];
  if (!list) throw new Error(`Unknown RAP-004 canonical problem '${cpId}'.`);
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
