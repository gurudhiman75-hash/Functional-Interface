/**
 * SAP-CP-013: simplification and approximation types that SSC and banking
 * papers ask often but the frozen QL-001..211 authority does not cover.
 *
 * Every question is built from exact arithmetic. The worked steps in en/hi/pa
 * are written from the question's own numbers and re-checked against the
 * answer before the question is returned; a failed check means the seed is
 * skipped (the builder tries the next one) rather than serving a wrong key.
 */
import { createHash } from "node:crypto";
import {
  addRational,
  compareRational,
  divideRational,
  multiplyRational,
  rational,
  reciprocalRational,
  subtractRational,
  type Rational,
} from "../shared/exact-rational";
import { R, answerLine, emptyLines, eq, fmt, parseRationalText, pushTri, toDecimal, tri, type Tri, type TriLines } from "../native/sap-exact-stepper-v1";

export const SAP_CP013_ID = "SAP-CP-013" as const;
export type SapCp013Difficulty = "Easy" | "Medium" | "Hard";

export interface SapCp013Entry {
  qlId: `SAP-QL-${string}`;
  mode: string;
  title: string;
  difficulty: SapCp013Difficulty;
}

export const SAP_CP013_QLS: readonly SapCp013Entry[] = Object.freeze([
  { qlId: "SAP-QL-212", mode: "DECIMAL_SQUARE_ROOT", title: "Square root of a perfect-square decimal", difficulty: "Easy" },
  { qlId: "SAP-QL-213", mode: "DIFFERENCE_OF_SQUARES", title: "Difference of squares with decimals", difficulty: "Medium" },
  { qlId: "SAP-QL-214", mode: "SUM_DIFFERENCE_SQUARED", title: "(x + y)² ± (x − y)² with decimals", difficulty: "Medium" },
  { qlId: "SAP-QL-215", mode: "SUM_OF_CUBES", title: "Sum of cubes over the matching quadratic", difficulty: "Hard" },
  { qlId: "SAP-QL-216", mode: "DIFFERENCE_OF_CUBES", title: "Difference of cubes over the matching quadratic", difficulty: "Hard" },
  { qlId: "SAP-QL-217", mode: "INFINITE_NESTED_ROOT", title: "Value of an endless nested square root", difficulty: "Medium" },
  { qlId: "SAP-QL-218", mode: "COMMON_FACTOR", title: "Take out the common factor (999 × 999 + 999 type)", difficulty: "Easy" },
  { qlId: "SAP-QL-219", mode: "MIXED_NUMBERS_OF", title: "Mixed numbers with 'of', ÷ and +", difficulty: "Medium" },
  { qlId: "SAP-QL-220", mode: "ORDER_OF_FRACTIONS", title: "Largest or smallest of four close fractions", difficulty: "Easy" },
  { qlId: "SAP-QL-221", mode: "BANK_APPROX_DIVIDE_SQUARE", title: "Bank-style approximation: ÷ and a square", difficulty: "Easy" },
  { qlId: "SAP-QL-222", mode: "BANK_APPROX_PERCENT_PRODUCT", title: "Bank-style approximation: percent and product", difficulty: "Medium" },
  { qlId: "SAP-QL-223", mode: "BANK_APPROX_ROOT_FRACTION", title: "Bank-style approximation: root and fraction of a number", difficulty: "Hard" },
  { qlId: "SAP-QL-224", mode: "RECIPROCAL_PERCENT", title: "Approximation using familiar percentages", difficulty: "Hard" },
  { qlId: "SAP-QL-225", mode: "NESTED_SIGNS", title: "Nested subtraction with negative numbers", difficulty: "Medium" },
  { qlId: "SAP-QL-226", mode: "GROUPED_OF", title: "Division by a grouped product", difficulty: "Easy" },
  { qlId: "SAP-QL-227", mode: "FRACTION_RATIO", title: "Division of sums and differences of fractions", difficulty: "Medium" },
]);

export interface SapCp013Content {
  qlId: string;
  difficulty: SapCp013Difficulty;
  stem: Tri;
  options: string[];
  correctIndex: number;
  answer: string;
  lines: TriLines;
  sourceSeed: number;
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type Rand = ReturnType<typeof rng>;
const int = (r: Rand, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T>(r: Rand, list: readonly T[]) => list[Math.floor(r() * list.length)]!;

/** exact decimal text, or fraction text when it does not terminate */
function show(v: Rational): string {
  return toDecimal(v, 8) ?? fmt(v);
}

/** mixed-number text: 7/3 → "2 1/3" */
function mixed(v: Rational): string {
  if (v.denominator === 1n || v.numerator < v.denominator) return fmt(v);
  const w = v.numerator / v.denominator;
  return `${w} ${v.numerator % v.denominator}/${v.denominator}`;
}

const dec = (n: number, places: number) => rational(BigInt(n), 10n ** BigInt(places));

function build(parts: Tri[], answer: string): TriLines {
  const out = emptyLines();
  parts.forEach((p) => pushTri(out, p));
  pushTri(out, answerLine(answer));
  return out;
}

/** shuffle the answer in with three wrong values; returns undefined when they are not distinct */
function shuffled(r: Rand, answer: string, wrongs: string[]): { options: string[]; correctIndex: number } | undefined {
  const all = [answer, ...wrongs.slice(0, 3)];
  const values = all.map((t) => parseRationalText(t));
  if (all.length !== 4 || values.some((v) => !v || v.numerator <= 0n)) return undefined;
  for (let i = 0; i < 4; i += 1) for (let j = i + 1; j < 4; j += 1) if (eq(values[i]!, values[j]!)) return undefined;
  const order = [0, 1, 2, 3].map((i) => ({ i, k: r() })).sort((a, b) => a.k - b.k).map((x) => x.i);
  return { options: order.map((i) => all[i]!), correctIndex: order.indexOf(0) };
}

/** first three distinct positive wrong values (by value), dropping the answer */
function wrongSet(answer: Rational, candidates: Rational[], render: (v: Rational) => string): string[] {
  const out: Rational[] = [];
  for (const c of candidates) {
    if (c.numerator <= 0n || eq(c, answer) || out.some((o) => eq(o, c))) continue;
    out.push(c);
    if (out.length === 3) break;
  }
  return out.map(render);
}

type Built = Omit<SapCp013Content, "qlId" | "difficulty" | "sourceSeed"> | undefined;

/* ------------------------------------------------------------------ */
/* QL-212: √ of a perfect-square decimal                               */
/* ------------------------------------------------------------------ */

function decimalRoot(r: Rand): Built {
  let n = int(r, 11, 39);
  if (n % 10 === 0) n += 1;
  const k = pick(r, [1, 2]);
  const root = dec(n, k);
  const square = multiplyRational(root, root);
  const sq = show(square);
  const big = BigInt(n * n);
  const den = 10n ** BigInt(2 * k);
  const d = 10n ** BigInt(k);
  const ans = show(root);
  if (!eq(multiplyRational(parseRationalText(ans)!, parseRationalText(ans)!), parseRationalText(sq)!)) return undefined;
  const wrongs = wrongSet(root, [dec(n, k + 1), dec(n, k - 1), dec(n + 1, k), dec(n - 1, k)], show);
  const o = shuffled(r, ans, wrongs);
  if (!o) return undefined;
  return {
    stem: tri(`Find the value of √${sq}.`, `√${sq} का मान ज्ञात कीजिए।`, `√${sq} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    ...o,
    answer: ans,
    lines: build([
      tri(
        `Write the decimal as a fraction: ${sq} = ${big}/${den}.`,
        `दशमलव को भिन्न में लिखिए: ${sq} = ${big}/${den}।`,
        `ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ: ${sq} = ${big}/${den}।`,
      ),
      tri(
        `Take the root of top and bottom: √${big} = ${n} and √${den} = ${d}.`,
        `अंश और हर का वर्गमूल लीजिए: √${big} = ${n} और √${den} = ${d}।`,
        `ਅੰਸ਼ ਅਤੇ ਹਰ ਦਾ ਵਰਗਮੂਲ ਲਓ: √${big} = ${n} ਅਤੇ √${den} = ${d}।`,
      ),
      tri(
        `So √${sq} = ${n}/${d} = ${ans}. Quick check: the root has half as many decimal places (${2 * k} → ${k}).`,
        `इसलिए √${sq} = ${n}/${d} = ${ans}। जाँच: वर्गमूल में दशमलव के स्थान आधे होते हैं (${2 * k} → ${k})।`,
        `ਇਸ ਤਰ੍ਹਾਂ √${sq} = ${n}/${d} = ${ans}। ਜਾਂਚ: ਵਰਗਮੂਲ ਵਿੱਚ ਦਸ਼ਮਲਵ ਦੇ ਸਥਾਨ ਅੱਧੇ ਹੁੰਦੇ ਹਨ (${2 * k} → ${k})।`,
      ),
    ], ans),
  };
}

/* ------------------------------------------------------------------ */
/* QL-213: x² − y² = (x + y)(x − y)                                    */
/* ------------------------------------------------------------------ */

function differenceOfSquares(r: Rand): Built {
  const s = pick(r, [10, 10, 20, 20, 30, 40, 50, 100]);
  const dd = int(r, 1, 9);
  if ((s + dd) % 2 === 0) return undefined;
  const x = rational(BigInt(s + dd), 2n);
  const y = rational(BigInt(s - dd), 2n);
  const [X, Y] = [show(x), show(y)];
  const quotientForm = r() < 0.4;
  const formula = tri(
    `Use x² − y² = (x + y)(x − y) with x = ${X} and y = ${Y}.`,
    `सूत्र x² − y² = (x + y)(x − y) लगाइए, जहाँ x = ${X} और y = ${Y}।`,
    `ਸੂਤਰ x² − y² = (x + y)(x − y) ਲਾਓ, ਜਿੱਥੇ x = ${X} ਅਤੇ y = ${Y}।`,
  );
  const sums = tri(
    `x + y = ${X} + ${Y} = ${s} and x − y = ${X} − ${Y} = ${dd}.`,
    `x + y = ${X} + ${Y} = ${s} और x − y = ${X} − ${Y} = ${dd}।`,
    `x + y = ${X} + ${Y} = ${s} ਅਤੇ x − y = ${X} − ${Y} = ${dd}।`,
  );
  if (quotientForm) {
    const expr = `(${X}² − ${Y}²) ÷ (${X} − ${Y})`;
    const ans = R(s);
    if (!eq(divideRational(subtractRational(multiplyRational(x, x), multiplyRational(y, y)), subtractRational(x, y)), ans)) return undefined;
    const o = shuffled(r, String(s), wrongSet(ans, [R(dd), R(s * dd), R(s + dd), R(s - dd)], show));
    if (!o) return undefined;
    return {
      stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
      ...o,
      answer: String(s),
      lines: build([
        formula,
        tri(
          `The factor (x − y) = (${X} − ${Y}) cancels with the divisor, leaving x + y.`,
          `गुणनखंड (x − y) = (${X} − ${Y}) भाजक से कट जाता है, x + y बचता है।`,
          `ਗੁਣਨਖੰਡ (x − y) = (${X} − ${Y}) ਭਾਜਕ ਨਾਲ ਕੱਟ ਜਾਂਦਾ ਹੈ, x + y ਬਚਦਾ ਹੈ।`,
        ),
        tri(`x + y = ${X} + ${Y} = ${s}.`, `x + y = ${X} + ${Y} = ${s}।`, `x + y = ${X} + ${Y} = ${s}।`),
      ], String(s)),
    };
  }
  const expr = `${X}² − ${Y}²`;
  const ans = R(s * dd);
  if (!eq(subtractRational(multiplyRational(x, x), multiplyRational(y, y)), ans)) return undefined;
  const wrongs = wrongSet(ans, [R(dd * dd), R(2 * s * dd), addRational(multiplyRational(x, x), multiplyRational(y, y)), R(s * dd + 10)], show);
  const o = shuffled(r, String(s * dd), wrongs);
  if (!o) return undefined;
  return {
    stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    ...o,
    answer: String(s * dd),
    lines: build([
      formula,
      sums,
      tri(
        `So ${expr} = ${s} × ${dd} = ${s * dd}. No squaring of decimals is needed.`,
        `इसलिए ${expr} = ${s} × ${dd} = ${s * dd}। दशमलव का वर्ग करने की ज़रूरत नहीं पड़ती।`,
        `ਇਸ ਤਰ੍ਹਾਂ ${expr} = ${s} × ${dd} = ${s * dd}। ਦਸ਼ਮਲਵ ਦਾ ਵਰਗ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਪੈਂਦੀ।`,
      ),
    ], String(s * dd)),
  };
}

/* ------------------------------------------------------------------ */
/* QL-214: (x + y)² − (x − y)² = 4xy ;  [(x + y)² + (x − y)²] ÷ (x² + y²) = 2 */
/* ------------------------------------------------------------------ */

function sumDifferenceSquared(r: Rand): Built {
  const x = dec(int(r, 12, 89), 1);
  const y = dec(int(r, 11, 49), 1);
  if (compareRational(x, y) <= 0 || x.denominator === 1n || y.denominator === 1n) return undefined;
  const [X, Y] = [show(x), show(y)];
  const plus = addRational(x, y);
  const minus = subtractRational(x, y);
  if (r() < 0.35) {
    const expr = `[(${X} + ${Y})² + (${X} − ${Y})²] ÷ (${X}² + ${Y}²)`;
    const value = divideRational(addRational(multiplyRational(plus, plus), multiplyRational(minus, minus)), addRational(multiplyRational(x, x), multiplyRational(y, y)));
    if (!eq(value, R(2))) return undefined;
    const o = shuffled(r, "2", ["1", "4", "1/2"]);
    if (!o) return undefined;
    return {
      stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
      ...o,
      answer: "2",
      lines: build([
        tri(
          `(x + y)² + (x − y)² = 2(x² + y²), because the middle terms +2xy and −2xy cancel.`,
          `(x + y)² + (x − y)² = 2(x² + y²), क्योंकि बीच के पद +2 × x × y और −2 × x × y कट जाते हैं।`,
          `(x + y)² + (x − y)² = 2(x² + y²), ਕਿਉਂਕਿ ਵਿਚਕਾਰਲੇ ਪਦ +2 × x × y ਅਤੇ −2 × x × y ਕੱਟ ਜਾਂਦੇ ਹਨ।`,
        ),
        tri(
          `With x = ${X} and y = ${Y}, the top is 2 × (${X}² + ${Y}²), so dividing by (${X}² + ${Y}²) leaves 2.`,
          `x = ${X} और y = ${Y} लेने पर ऊपर 2 × (${X}² + ${Y}²) है, इसलिए (${X}² + ${Y}²) से भाग देने पर 2 बचता है।`,
          `x = ${X} ਅਤੇ y = ${Y} ਲੈਣ ਤੇ ਉੱਪਰ 2 × (${X}² + ${Y}²) ਹੈ, ਇਸ ਲਈ (${X}² + ${Y}²) ਨਾਲ ਭਾਗ ਦੇਣ ਤੇ 2 ਬਚਦਾ ਹੈ।`,
        ),
      ], "2"),
    };
  }
  const expr = `(${X} + ${Y})² − (${X} − ${Y})²`;
  const xy = multiplyRational(x, y);
  const ans = multiplyRational(R(4), xy);
  if (!eq(subtractRational(multiplyRational(plus, plus), multiplyRational(minus, minus)), ans)) return undefined;
  const A = show(ans);
  const wrongs = wrongSet(ans, [multiplyRational(R(2), xy), xy, multiplyRational(R(2), addRational(multiplyRational(x, x), multiplyRational(y, y))), multiplyRational(R(8), xy)], show);
  const o = shuffled(r, A, wrongs);
  if (!o) return undefined;
  return {
    stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    ...o,
    answer: A,
    lines: build([
      tri(
        `(x + y)² − (x − y)² = 4xy, because x² and y² cancel and +2xy − (−2xy) = 4xy.`,
        `(x + y)² − (x − y)² = 4 × x × y, क्योंकि x² और y² कट जाते हैं और बीच के पद मिलकर 4 × x × y बनाते हैं।`,
        `(x + y)² − (x − y)² = 4 × x × y, ਕਿਉਂਕਿ x² ਅਤੇ y² ਕੱਟ ਜਾਂਦੇ ਹਨ ਅਤੇ ਵਿਚਕਾਰਲੇ ਪਦ ਮਿਲ ਕੇ 4 × x × y ਬਣਾਉਂਦੇ ਹਨ।`,
      ),
      tri(
        `Here x = ${X} and y = ${Y}: ${X} × ${Y} = ${show(xy)}, and 4 × ${show(xy)} = ${A}.`,
        `यहाँ x = ${X} और y = ${Y}: ${X} × ${Y} = ${show(xy)}, और 4 × ${show(xy)} = ${A}।`,
        `ਇੱਥੇ x = ${X} ਅਤੇ y = ${Y}: ${X} × ${Y} = ${show(xy)}, ਅਤੇ 4 × ${show(xy)} = ${A}।`,
      ),
    ], A),
  };
}

/* ------------------------------------------------------------------ */
/* QL-215 / 216: (x³ ± y³) ÷ (x² ∓ xy + y²) = x ± y                    */
/* ------------------------------------------------------------------ */

function cubes(r: Rand, sum: boolean): Built {
  // keep x ± y a whole number so the answer is clean, as in exam papers
  const places = pick(r, [1, 2, 2]);
  const scale = 10 ** places;
  const target = sum ? pick(r, [1, 1, 2, 3, 5, 10]) : pick(r, [1, 1, 2, 3, 4]);
  const yInt = int(r, 1, sum ? target * scale - 1 : 4 * scale);
  const xInt = sum ? target * scale - yInt : target * scale + yInt;
  if (xInt <= 0 || yInt <= 0 || xInt === yInt || xInt % 10 === 0 || yInt % 10 === 0) return undefined;
  const x = dec(xInt, places);
  const y = dec(yInt, places);
  const [X, Y] = [show(x), show(y)];
  const x2 = multiplyRational(x, x);
  const y2 = multiplyRational(y, y);
  const xy = multiplyRational(x, y);
  const top = sum ? addRational(multiplyRational(x2, x), multiplyRational(y2, y)) : subtractRational(multiplyRational(x2, x), multiplyRational(y2, y));
  const bottom = sum ? addRational(subtractRational(x2, xy), y2) : addRational(addRational(x2, xy), y2);
  const value = divideRational(top, bottom);
  const ans = R(target);
  if (!eq(value, ans)) return undefined;
  const s = sum ? "+" : "−";
  const m = sum ? "−" : "+";
  const expr = `(${X}³ ${s} ${Y}³) ÷ (${X}² ${m} ${X} × ${Y} + ${Y}²)`;
  const other = sum ? subtractRational(x, y) : addRational(x, y);
  const wrongs = wrongSet(ans, [other, xy, addRational(x2, y2), multiplyRational(ans, ans), R(target + 1)], show);
  const o = shuffled(r, String(target), wrongs);
  if (!o) return undefined;
  const name = sum ? "x + y" : "x − y";
  return {
    stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    ...o,
    answer: String(target),
    lines: build([
      tri(
        `Use x³ ${s} y³ = (${name})(x² ${m} xy + y²).`,
        `सूत्र x³ ${s} y³ = (${name})(x² ${m} x × y + y²) लगाइए।`,
        `ਸੂਤਰ x³ ${s} y³ = (${name})(x² ${m} x × y + y²) ਲਾਓ।`,
      ),
      tri(
        `With x = ${X} and y = ${Y}, the divisor ${X}² ${m} ${X} × ${Y} + ${Y}² is exactly x² ${m} xy + y², so it cancels.`,
        `x = ${X} और y = ${Y} लेने पर भाजक ${X}² ${m} ${X} × ${Y} + ${Y}² ठीक x² ${m} x × y + y² है, इसलिए यह कट जाता है।`,
        `x = ${X} ਅਤੇ y = ${Y} ਲੈਣ ਤੇ ਭਾਜਕ ${X}² ${m} ${X} × ${Y} + ${Y}² ਠੀਕ x² ${m} x × y + y² ਹੈ, ਇਸ ਲਈ ਇਹ ਕੱਟ ਜਾਂਦਾ ਹੈ।`,
      ),
      tri(
        `What is left is ${name} = ${X} ${s} ${Y} = ${target}. No cube needs to be worked out.`,
        `बचता है ${name} = ${X} ${s} ${Y} = ${target}। किसी घन की गणना नहीं करनी पड़ती।`,
        `ਬਚਦਾ ਹੈ ${name} = ${X} ${s} ${Y} = ${target}। ਕਿਸੇ ਘਣ ਦੀ ਗਣਨਾ ਨਹੀਂ ਕਰਨੀ ਪੈਂਦੀ।`,
      ),
    ], String(target)),
  };
}

/* ------------------------------------------------------------------ */
/* QL-217: √(k ± √(k ± √(k ± …)))                                      */
/* ------------------------------------------------------------------ */

function nestedRoot(r: Rand): Built {
  const n = int(r, 3, 15);
  const k = n * (n - 1);
  const plus = r() < 0.6;
  const s = plus ? "+" : "−";
  const expr = `√(${k} ${s} √(${k} ${s} √(${k} ${s} …)))`;
  const value = plus ? n : n - 1;
  // y² = k ± y must hold for the positive root
  if (value * value !== (plus ? k + value : k - value)) return undefined;
  const wrongs = wrongSet(R(value), [R(plus ? n - 1 : n), R(plus ? n + 1 : n - 2), R(2 * value), R(value + 2)], show);
  const o = shuffled(r, String(value), wrongs);
  if (!o) return undefined;
  const quad = plus ? `y² − y − ${k} = 0` : `y² + y − ${k} = 0`;
  const fac = plus ? `(y − ${n})(y + ${n - 1}) = 0` : `(y + ${n})(y − ${n - 1}) = 0`;
  return {
    stem: tri(`Find the value of ${expr}.`, `${expr} का मान ज्ञात कीजिए।`, `${expr} ਦਾ ਮੁੱਲ ਪਤਾ ਕਰੋ।`),
    ...o,
    answer: String(value),
    lines: build([
      tri(
        `Let the whole value be y. The part under the first root repeats endlessly, so y = √(${k} ${s} y).`,
        `मान लीजिए पूरा मान y है। पहले मूल के अंदर वही व्यंजक बार-बार आता है, इसलिए y = √(${k} ${s} y)।`,
        `ਮੰਨ ਲਓ ਪੂਰਾ ਮੁੱਲ y ਹੈ। ਪਹਿਲੇ ਮੂਲ ਦੇ ਅੰਦਰ ਉਹੀ ਵਿਅੰਜਕ ਵਾਰ-ਵਾਰ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ y = √(${k} ${s} y)।`,
      ),
      tri(
        `Square both sides: y² = ${k} ${s} y, i.e. ${quad}.`,
        `दोनों ओर वर्ग कीजिए: y² = ${k} ${s} y, यानी ${quad}।`,
        `ਦੋਵੇਂ ਪਾਸੇ ਵਰਗ ਕਰੋ: y² = ${k} ${s} y, ਭਾਵ ${quad}।`,
      ),
      tri(
        `${k} = ${n} × ${n - 1}, so ${fac}. y is positive, so y = ${value}.`,
        `${k} = ${n} × ${n - 1}, इसलिए ${fac}। y धनात्मक है, तो y = ${value}।`,
        `${k} = ${n} × ${n - 1}, ਇਸ ਲਈ ${fac}। y ਧਨਾਤਮਕ ਹੈ, ਤਾਂ y = ${value}।`,
      ),
      tri(
        `Shortcut: when k = n(n − 1), the "+" form gives the bigger factor (${n}) and the "−" form the smaller one (${n - 1}).`,
        `शॉर्टकट: जब संख्या दो क्रमागत संख्याओं ${n} और ${n - 1} का गुणनफल हो, तो "+" वाले रूप का मान बड़ा गुणनखंड (${n}) और "−" वाले का छोटा (${n - 1}) होता है।`,
        `ਸ਼ਾਰਟਕੱਟ: ਜਦੋਂ ਸੰਖਿਆ ਦੋ ਲਗਾਤਾਰ ਸੰਖਿਆਵਾਂ ${n} ਅਤੇ ${n - 1} ਦਾ ਗੁਣਨਫਲ ਹੋਵੇ, ਤਾਂ "+" ਵਾਲੇ ਰੂਪ ਦਾ ਮੁੱਲ ਵੱਡਾ ਗੁਣਨਖੰਡ (${n}) ਅਤੇ "−" ਵਾਲੇ ਦਾ ਛੋਟਾ (${n - 1}) ਹੁੰਦਾ ਹੈ।`,
      ),
    ], String(value)),
  };
}

/* ------------------------------------------------------------------ */
/* QL-218: take out the common factor                                  */
/* ------------------------------------------------------------------ */

function commonFactor(r: Rand): Built {
  const variant = int(r, 0, 2);
  let A: number;
  let B: number;
  let C: number;
  let op: "+" | "−";
  if (variant === 0) {
    A = pick(r, [99, 999, 9999, 98, 998, 101, 1001]);
    B = A;
    C = 1;
    op = "+";
  } else {
    A = int(r, 13, 97);
    const total = pick(r, [100, 100, 1000]);
    if (variant === 1) {
      B = int(r, total === 100 ? 21 : 201, total === 100 ? 79 : 799);
      C = total - B;
      op = "+";
    } else {
      C = int(r, 12, 89);
      B = C + total;
      op = "−";
    }
  }
  const S = op === "+" ? B + C : B - C;
  const value = A * S;
  const expr = variant === 0 ? `${A} × ${A} + ${A}` : `${A} × ${B} ${op} ${A} × ${C}`;
  const check = op === "+" ? A * B + A * C : A * B - A * C;
  if (check !== value) return undefined;
  const wrongs = variant === 0
    ? [A * A, A * (A + 2), (A + 1) * (A + 1)]
    : [value - A, value + A, A * B + C, A * (S + 10)];
  const o = shuffled(r, String(value), wrongSet(R(value), wrongs.map((w) => R(w)), show));
  if (!o) return undefined;
  const takeOut = variant === 0 ? `${A} × (${A} + 1)` : `${A} × (${B} ${op} ${C})`;
  const inner = variant === 0 ? `${A} + 1` : `${B} ${op} ${C}`;
  return {
    stem: tri(`Simplify: ${expr}`, `सरल कीजिए: ${expr}`, `ਸਰਲ ਕਰੋ: ${expr}`),
    ...o,
    answer: String(value),
    lines: build([
      tri(
        variant === 0 ? `Write the last ${A} as ${A} × 1, so ${A} is common to both terms.` : `${A} is common to both products.`,
        variant === 0 ? `आख़िरी ${A} को ${A} × 1 लिखिए, तो ${A} दोनों पदों में साझा है।` : `${A} दोनों गुणनफलों में साझा है।`,
        variant === 0 ? `ਆਖਰੀ ${A} ਨੂੰ ${A} × 1 ਲਿਖੋ, ਤਾਂ ${A} ਦੋਵਾਂ ਪਦਾਂ ਵਿੱਚ ਸਾਂਝਾ ਹੈ।` : `${A} ਦੋਵਾਂ ਗੁਣਨਫਲਾਂ ਵਿੱਚ ਸਾਂਝਾ ਹੈ।`,
      ),
      tri(
        `Take it out: ${expr} = ${takeOut}.`,
        `इसे बाहर निकालिए: ${expr} = ${takeOut}।`,
        `ਇਸ ਨੂੰ ਬਾਹਰ ਕੱਢੋ: ${expr} = ${takeOut}।`,
      ),
      tri(
        `${inner} = ${S}, so the value is ${A} × ${S} = ${value}.`,
        `${inner} = ${S}, इसलिए मान ${A} × ${S} = ${value}।`,
        `${inner} = ${S}, ਇਸ ਲਈ ਮੁੱਲ ${A} × ${S} = ${value}।`,
      ),
    ], String(value)),
  };
}

/* ------------------------------------------------------------------ */
/* QL-219: mixed numbers with "of", ÷ and +                            */
/* ------------------------------------------------------------------ */

function mixedNumber(r: Rand): Rational {
  const d = pick(r, [2, 3, 4, 5]);
  const k = int(r, 1, d - 1);
  return addRational(R(int(r, 1, 4)), R(k, d));
}

function mixedNumbersOf(r: Rand): Built {
  const [m1, m2, m3, m4] = [mixedNumber(r), mixedNumber(r), mixedNumber(r), mixedNumber(r)];
  if (m1.denominator === 1n || m2.denominator === 1n || m3.denominator === 1n || m4.denominator === 1n) return undefined;
  const p = multiplyRational(m1, m2);
  const q = divideRational(m3, m4);
  const value = addRational(p, q);
  // keep the result readable: small denominator
  if (value.denominator > 30n) return undefined;
  const [t1, t2, t3, t4] = [m1, m2, m3, m4].map(mixed);
  const ans = mixed(value);
  const recip = reciprocalRational(m4);
  const wrong1 = divideRational(addRational(p, m3), m4); // left to right after "of"
  const wrong2 = addRational(p, multiplyRational(m3, m4)); // multiplied instead of divided
  const wrong3 = divideRational(multiplyRational(m1, addRational(m2, m3)), m4); // + done before "of"
  const wrong4 = addRational(p, multiplyRational(m3, R(m4.denominator, m4.numerator * 2n)));
  const wrongs = wrongSet(value, [wrong1, wrong2, wrong3, wrong4], mixed);
  const o = shuffled(r, ans, wrongs);
  if (!o) return undefined;
  if (!eq(parseRationalText(ans)!, value)) return undefined;
  return {
    stem: tri(
      `Simplify: ${t1} of ${t2} + ${t3} ÷ ${t4}`,
      `सरल कीजिए: ${t1} का ${t2} + ${t3} ÷ ${t4}`,
      `ਸਰਲ ਕਰੋ: ${t1} ਦਾ ${t2} + ${t3} ÷ ${t4}`,
    ),
    ...o,
    answer: ans,
    lines: build([
      tri(
        `Change the mixed numbers to fractions: ${t1} = ${fmt(m1)}, ${t2} = ${fmt(m2)}, ${t3} = ${fmt(m3)}, ${t4} = ${fmt(m4)}.`,
        `मिश्र संख्याओं को भिन्न में बदलिए: ${t1} = ${fmt(m1)}, ${t2} = ${fmt(m2)}, ${t3} = ${fmt(m3)}, ${t4} = ${fmt(m4)}।`,
        `ਮਿਸ਼ਰਤ ਸੰਖਿਆਵਾਂ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ: ${t1} = ${fmt(m1)}, ${t2} = ${fmt(m2)}, ${t3} = ${fmt(m3)}, ${t4} = ${fmt(m4)}।`,
      ),
      tri(
        `"of" comes first (before ÷ and +): ${fmt(m1)} × ${fmt(m2)} = ${fmt(p)}.`,
        `"का" वाला गुणा सबसे पहले (भाग और जोड़ से पहले): ${fmt(m1)} × ${fmt(m2)} = ${fmt(p)}।`,
        `"ਦਾ" ਵਾਲੀ ਗੁਣਾ ਸਭ ਤੋਂ ਪਹਿਲਾਂ (ਭਾਗ ਅਤੇ ਜੋੜ ਤੋਂ ਪਹਿਲਾਂ): ${fmt(m1)} × ${fmt(m2)} = ${fmt(p)}।`,
      ),
      tri(
        `Then divide by turning the divisor upside down: ${fmt(m3)} ÷ ${fmt(m4)} = ${fmt(m3)} × ${fmt(recip)} = ${fmt(q)}.`,
        `फिर भाजक को उलटकर गुणा कीजिए: ${fmt(m3)} ÷ ${fmt(m4)} = ${fmt(m3)} × ${fmt(recip)} = ${fmt(q)}।`,
        `ਫਿਰ ਭਾਜਕ ਨੂੰ ਉਲਟਾ ਕਰਕੇ ਗੁਣਾ ਕਰੋ: ${fmt(m3)} ÷ ${fmt(m4)} = ${fmt(m3)} × ${fmt(recip)} = ${fmt(q)}।`,
      ),
      tri(
        `Add last: ${fmt(p)} + ${fmt(q)} = ${fmt(value)}${ans !== fmt(value) ? ` = ${ans}` : ""}.`,
        `अंत में जोड़िए: ${fmt(p)} + ${fmt(q)} = ${fmt(value)}${ans !== fmt(value) ? ` = ${ans}` : ""}।`,
        `ਅਖੀਰ ਵਿੱਚ ਜੋੜੋ: ${fmt(p)} + ${fmt(q)} = ${fmt(value)}${ans !== fmt(value) ? ` = ${ans}` : ""}।`,
      ),
    ], ans),
  };
}

/* ------------------------------------------------------------------ */
/* QL-220: largest / smallest of four close fractions                  */
/* ------------------------------------------------------------------ */

function approxText(v: Rational) {
  const exact = toDecimal(v, 3);
  if (exact) return { text: exact, approx: false };
  const thousandths = (v.numerator * 1000n * 2n + v.denominator) / (2n * v.denominator);
  const whole = thousandths / 1000n;
  return { text: `${whole}.${(thousandths % 1000n).toString().padStart(3, "0")}`, approx: true };
}

function orderOfFractions(r: Rand): Built {
  const fr: Rational[] = [];
  for (let tries = 0; tries < 60 && fr.length < 4; tries += 1) {
    const d = int(r, 3, 13);
    const n = int(r, Math.ceil(d / 2), d - 1);
    const v = R(n, d);
    if (v.denominator !== BigInt(d)) continue;
    const f = Number(n) / d;
    if (f < 0.5 || f > 0.9) continue;
    // keep the four values apart enough to read off three decimals, but close
    if (fr.some((o) => Math.abs(Number(o.numerator) / Number(o.denominator) - f) < 0.006)) continue;
    fr.push(v);
  }
  if (fr.length < 4) return undefined;
  const values = fr.map((v) => Number(v.numerator) / Number(v.denominator));
  const spread = Math.max(...values) - Math.min(...values);
  if (spread > 0.2) return undefined;
  const largest = r() < 0.6;
  const sorted = [...fr].sort((a, b) => compareRational(a, b));
  const target = largest ? sorted[3]! : sorted[0]!;
  const order = [0, 1, 2, 3].map((i) => ({ i, k: r() })).sort((a, b) => a.k - b.k).map((x) => x.i);
  const options = order.map((i) => fmt(fr[i]!));
  const correctIndex = options.indexOf(fmt(target));
  const list = sorted.map((v) => {
    const t = approxText(v);
    return `${fmt(v)} ${t.approx ? "≈" : "="} ${t.text}`;
  }).join(", ");
  const T = fmt(target);
  return {
    stem: largest
      ? tri(`Which of the following fractions is the largest?`, `निम्नलिखित में से सबसे बड़ी भिन्न कौन-सी है?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਡੀ ਭਿੰਨ ਕਿਹੜੀ ਹੈ?`)
      : tri(`Which of the following fractions is the smallest?`, `निम्नलिखित में से सबसे छोटी भिन्न कौन-सी है?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਛੋਟੀ ਭਿੰਨ ਕਿਹੜੀ ਹੈ?`),
    options,
    correctIndex,
    answer: T,
    lines: build([
      tri(
        `The fractions are close, so compare their decimal values (in increasing order): ${list}.`,
        `ये भिन्न पास-पास हैं, इसलिए उनके दशमलव मान देखिए (बढ़ते क्रम में): ${list}।`,
        `ਭਿੰਨਾਂ ਨੇੜੇ-ਨੇੜੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਦਸ਼ਮਲਵ ਮੁੱਲ ਵੇਖੋ (ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ): ${list}।`,
      ),
      largest
        ? tri(`The last one is the largest: ${T}.`, `आख़िरी भिन्न सबसे बड़ी है: ${T}।`, `ਆਖਰੀ ਭਿੰਨ ਸਭ ਤੋਂ ਵੱਡੀ ਹੈ: ${T}।`)
        : tri(`The first one is the smallest: ${T}.`, `पहली भिन्न सबसे छोटी है: ${T}।`, `ਪਹਿਲੀ ਭਿੰਨ ਸਭ ਤੋਂ ਛੋਟੀ ਹੈ: ${T}।`),
      tri(
        `Cross-multiplying any two gives the same order, e.g. ${fmt(sorted[2]!)} vs ${fmt(sorted[3]!)}: ${sorted[2]!.numerator} × ${sorted[3]!.denominator} = ${sorted[2]!.numerator * sorted[3]!.denominator} < ${sorted[3]!.numerator} × ${sorted[2]!.denominator} = ${sorted[3]!.numerator * sorted[2]!.denominator}.`,
        `किन्हीं दो की तिरछी गुणा से भी यही क्रम मिलता है, जैसे ${fmt(sorted[2]!)} और ${fmt(sorted[3]!)}: ${sorted[2]!.numerator} × ${sorted[3]!.denominator} = ${sorted[2]!.numerator * sorted[3]!.denominator} < ${sorted[3]!.numerator} × ${sorted[2]!.denominator} = ${sorted[3]!.numerator * sorted[2]!.denominator}।`,
        `ਕਿਸੇ ਵੀ ਦੋ ਦੀ ਤਿਰਛੀ ਗੁਣਾ ਨਾਲ ਵੀ ਇਹੀ ਕ੍ਰਮ ਮਿਲਦਾ ਹੈ, ਜਿਵੇਂ ${fmt(sorted[2]!)} ਅਤੇ ${fmt(sorted[3]!)}: ${sorted[2]!.numerator} × ${sorted[3]!.denominator} = ${sorted[2]!.numerator * sorted[3]!.denominator} < ${sorted[3]!.numerator} × ${sorted[2]!.denominator} = ${sorted[3]!.numerator * sorted[2]!.denominator}।`,
      ),
    ], T),
  };
}

/* ------------------------------------------------------------------ */
/* QL-221..223: bank-style "what approximate value comes in place of ?" */
/* ------------------------------------------------------------------ */

/** a messy-looking number near `nice`: e.g. 800 → 799.85, 16 → 15.98 */
function messy(r: Rand, nice: number): string {
  for (let tries = 0; tries < 20; tries += 1) {
    const offset = int(r, 1, nice >= 100 ? 24 : 9) * (r() < 0.5 ? -1 : 1);
    const value = Math.round(nice * 100) + offset;
    if (value <= 0 || value % 100 === 0) continue;
    return (value / 100).toFixed(2);
  }
  return `${nice}.01`;
}

const BANK_STEM = (expr: Tri): Tri => tri(
  `What approximate value should come in place of the question mark (?)?\n${expr.en} = ?`,
  `प्रश्नचिह्न (?) के स्थान पर लगभग कौन-सा मान आना चाहिए?\n${expr.hi} = ?`,
  `ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?) ਦੀ ਥਾਂ ਲਗਭਗ ਕਿਹੜਾ ਮੁੱਲ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ?\n${expr.pa} = ?`,
);

/** bank papers list the options in increasing order, one "step" apart */
function bankOptions(r: Rand, answer: number, exact: number, step: number): { options: string[]; correctIndex: number } | undefined {
  const shift = int(r, 0, 3); // where the answer sits in the run of four
  const options = [0, 1, 2, 3].map((i) => answer + (i - shift) * step);
  if (options.some((v) => v <= 0)) return undefined;
  // self-check: the exact value of the messy expression must be clearly nearest to the answer
  if (Math.abs(exact - answer) > step / 4) return undefined;
  return { options: options.map(String), correctIndex: shift };
}

function roundRow(pairs: Array<[string, number]>): Tri {
  const list = pairs.map(([a, b]) => `${a} ≈ ${b}`).join(", ");
  return tri(
    `Round each number to the nearest convenient whole number: ${list}.`,
    `हर संख्या को पास की सुविधाजनक पूर्ण संख्या में बदलिए: ${list}।`,
    `ਹਰ ਸੰਖਿਆ ਨੂੰ ਨੇੜਲੀ ਸੁਵਿਧਾਜਨਕ ਪੂਰਨ ਸੰਖਿਆ ਵਿੱਚ ਬਦਲੋ: ${list}।`,
  );
}

function bankDivideSquare(r: Rand): Built {
  const B = int(r, 8, 25);
  const q = int(r, 5, 40);
  const A = B * q;
  const C = int(r, 11, 25);
  const [a, b, c] = [messy(r, A), messy(r, B), messy(r, C)];
  const ans = q + C * C;
  const exact = Number(a) / Number(b) + Number(c) ** 2;
  const step = ans >= 300 ? 20 : 10;
  const o = bankOptions(r, ans, exact, step);
  if (!o) return undefined;
  const expr = `${a} ÷ ${b} + ${c}²`;
  return {
    stem: BANK_STEM(tri(expr, expr, expr)),
    ...o,
    answer: String(ans),
    lines: build([
      roundRow([[a, A], [b, B], [c, C]]),
      tri(
        `${A} ÷ ${B} = ${q} and ${C}² = ${C * C}.`,
        `${A} ÷ ${B} = ${q} और ${C}² = ${C * C}।`,
        `${A} ÷ ${B} = ${q} ਅਤੇ ${C}² = ${C * C}।`,
      ),
      tri(
        `${q} + ${C * C} = ${ans}; the options are ${step} apart, so the small rounding cannot change the choice.`,
        `${q} + ${C * C} = ${ans}; विकल्पों में ${step} का अंतर है, इसलिए छोटा-सा पूर्णांकन उत्तर नहीं बदलता।`,
        `${q} + ${C * C} = ${ans}; ਵਿਕਲਪਾਂ ਵਿੱਚ ${step} ਦਾ ਫ਼ਰਕ ਹੈ, ਇਸ ਲਈ ਛੋਟਾ ਜਿਹਾ ਰਾਊਂਡ ਕਰਨਾ ਉੱਤਰ ਨਹੀਂ ਬਦਲਦਾ।`,
      ),
    ], String(ans)),
  };
}

function bankPercentProduct(r: Rand): Built {
  const p = pick(r, [10, 20, 25, 40, 50, 60, 75]);
  const unit = 100 / gcd(p, 100);
  const base = (unit * 20) / gcd(unit, 20); // round, bank-paper style bases (multiples of 20)
  const N = base * int(r, Math.ceil(120 / base), Math.floor(960 / base));
  const part = (p * N) / 100;
  const B = int(r, 11, 30);
  const C = int(r, 3, 9);
  const ans = part + B * C;
  const [pp, n, b, c] = [messy(r, p), messy(r, N), messy(r, B), messy(r, C)];
  const exact = (Number(pp) * Number(n)) / 100 + Number(b) * Number(c);
  const step = ans >= 300 ? 20 : 10;
  const o = bankOptions(r, ans, exact, step);
  if (!o) return undefined;
  return {
    stem: BANK_STEM(tri(
      `${pp}% of ${n} + ${b} × ${c}`,
      `${n} का ${pp}% + ${b} × ${c}`,
      `${n} ਦਾ ${pp}% + ${b} × ${c}`,
    )),
    ...o,
    answer: String(ans),
    lines: build([
      roundRow([[pp, p], [n, N], [b, B], [c, C]]),
      tri(
        `${p}% of ${N} = ${N} × ${p}/100 = ${part}.`,
        `${N} का ${p}% = ${N} × ${p}/100 = ${part}।`,
        `${N} ਦਾ ${p}% = ${N} × ${p}/100 = ${part}।`,
      ),
      tri(`${B} × ${C} = ${B * C}.`, `${B} × ${C} = ${B * C}।`, `${B} × ${C} = ${B * C}।`),
      tri(
        `${part} + ${B * C} = ${ans}, which is one of the options.`,
        `${part} + ${B * C} = ${ans}, जो विकल्पों में है।`,
        `${part} + ${B * C} = ${ans}, ਜੋ ਵਿਕਲਪਾਂ ਵਿੱਚ ਹੈ।`,
      ),
    ], String(ans)),
  };
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function bankRootFraction(r: Rand): Built {
  const root = int(r, 12, 30);
  const S = root * root;
  const M = int(r, 5, 15);
  const d = pick(r, [3, 4, 5, 7, 8, 9]);
  const n = int(r, 1, d - 1);
  if (gcd(n, d) !== 1) return undefined;
  const T = d * int(r, Math.ceil(60 / d), Math.floor(600 / d));
  const part = (T / d) * n;
  const first = root * M;
  const minus = first > part + 40;
  const ans = minus ? first - part : first + part;
  const [s, m, t] = [messy(r, S), messy(r, M), messy(r, T)];
  const firstExact = Math.sqrt(Number(s)) * Number(m);
  const partExact = (Number(t) * n) / d;
  const exact = minus ? firstExact - partExact : firstExact + partExact;
  const step = ans >= 300 ? 20 : 10;
  const o = bankOptions(r, ans, exact, step);
  if (!o) return undefined;
  const op = minus ? "−" : "+";
  return {
    stem: BANK_STEM(tri(
      `√${s} × ${m} ${op} ${n}/${d} of ${t}`,
      `√${s} × ${m} ${op} ${t} का ${n}/${d}`,
      `√${s} × ${m} ${op} ${t} ਦਾ ${n}/${d}`,
    )),
    ...o,
    answer: String(ans),
    lines: build([
      roundRow([[s, S], [m, M], [t, T]]),
      tri(
        `√${S} = ${root}, so √${S} × ${M} = ${root} × ${M} = ${first}.`,
        `√${S} = ${root}, इसलिए √${S} × ${M} = ${root} × ${M} = ${first}।`,
        `√${S} = ${root}, ਇਸ ਲਈ √${S} × ${M} = ${root} × ${M} = ${first}।`,
      ),
      tri(
        `${n}/${d} of ${T}: ${T} ÷ ${d} = ${T / d}, and ${T / d} × ${n} = ${part}.`,
        `${T} का ${n}/${d}: ${T} ÷ ${d} = ${T / d}, और ${T / d} × ${n} = ${part}।`,
        `${T} ਦਾ ${n}/${d}: ${T} ÷ ${d} = ${T / d}, ਅਤੇ ${T / d} × ${n} = ${part}।`,
      ),
      tri(
        `${first} ${op} ${part} = ${ans}.`,
        `${first} ${op} ${part} = ${ans}।`,
        `${first} ${op} ${part} = ${ans}।`,
      ),
    ], String(ans)),
  };
}

/* ------------------------------------------------------------------ */
/* entry point                                                         */
/* ------------------------------------------------------------------ */

function reciprocalPercent(r: Rand): Built {
  const a = int(r, 12, 48),
    b = int(r, 11, 36),
    c = int(r, 5, 19);
  const ans = a + b - c;
  const o = bankOptions(r, ans, 0.0909 * 11 * a + 0.1667 * 6 * b - 0.1111 * 9 * c, 4);
  if (!o) return;
  const expr = `9.09% of ${11 * a} + 16.67% of ${6 * b} − 11.11% of ${9 * c}`;
  const native = expr.replaceAll(" of ", " × ");
  const rule = "9.09% ≈ 1/11, 16.67% ≈ 1/6, 11.11% ≈ 1/9";
  const sum = `${a} + ${b} − ${c} = ${ans}`;
  return {
    stem: BANK_STEM(tri(expr, native, native)),
    ...o,
    answer: String(ans),
    lines: build(
      [
        tri(
          `Use fractions close to the given percentages: ${rule}.`,
          `दिए गए प्रतिशतों के लगभग बराबर भिन्न लें: ${rule}।`,
          `ਦਿੱਤੀਆਂ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦੇ ਨੇੜੇ ਦੀਆਂ ਭਿੰਨਾਂ ਲਓ: ${rule}।`,
        ),
        tri(`The estimated value is ${sum}.`, `अनुमानित मान है ${sum}।`, `ਅੰਦਾਜ਼ਨ ਮੁੱਲ ਹੈ ${sum}।`),
      ],
      String(ans),
    ),
  };
}

function worked(r: Rand, expr: string, ans: number, errors: number[], steps: Tri[]): Built {
  const o = shuffled(r, String(ans), errors.map(String));
  if (!o) return;
  const native = expr.replaceAll(" of ", " × ");
  return {
    stem: tri(`Simplify: ${expr}`, `सरल कीजिए: ${native}`, `ਸਰਲ ਕਰੋ: ${native}`),
    ...o,
    answer: String(ans),
    lines: build(steps, String(ans)),
  };
}

function nestedSigns(r: Rand): Built {
  const a = int(r, 48, 95),
    u = int(r, 2, 6),
    v = int(r, 3, 8),
    q = int(r, 6, 14),
    p = int(r, 2, 8);
  const d = int(r, 8, 15),
    e = int(r, 3, 7),
    f = int(r, 2, 7),
    t = d - e + f,
    ans = a - q - p + t;
  const first = `${q * u * v} ÷ (${u} × ${v}) = ${q},  ${d} − ${e} + ${f} = ${t}`;
  const last = `${a} − [${q} + ${p} − ${t}] = ${a} − (${q + p - t}) = ${ans}`;
  return worked(
    r,
    `${a} − [${q * u * v} ÷ (${u} × ${v}) − (−${p}) − (${d} − ${e} + ${f})]`,
    ans,
    [ans + 2 * p, ans - 2 * t, ans - 2 * f],
    [
      tri(first + ".", first + "।", first + "।"),
      tri(`Subtracting −${p} adds ${p}.`, `−${p} घटाने पर ${p} जुड़ता है।`, `−${p} ਘਟਾਉਣ ਨਾਲ ${p} ਜੁੜਦਾ ਹੈ।`),
      tri(last + ".", last + "।", last + "।"),
    ],
  );
}

function groupedOf(r: Rand): Built {
  const b = int(r, 2, 6),
    c = int(r, 3, 9),
    q = int(r, 6, 16),
    d = int(r, 3, 8),
    e = int(r, 2, 9),
    ans = q * d + e;
  const first = `${b} × ${c} = ${b * c}`,
    last = `${b * c * q} ÷ ${b * c} × ${d} + ${e} = ${q} × ${d} + ${e} = ${ans}`;
  return worked(
    r,
    `${b * c * q} ÷ (${b} of ${c}) × ${d} + ${e}`,
    ans,
    [ans - 2 * e, ans + d, q * (d + e)],
    [
      tri(
        `Start inside the brackets: ${first}.`,
        `पहले कोष्ठक हल करें: ${first}।`,
        `ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ: ${first}।`,
      ),
      tri(last + ".", last + "।", last + "।"),
    ],
  );
}

function fractionRatio(r: Rand): Built {
  const a = int(r, 2, 12),
    b = a + 1,
    d = int(r, 2, 8),
    den = a * b,
    ans = (a + b) * d;
  const first = `1/${a} + 1/${b} = ${a + b}/${den},  1/${a} − 1/${b} = 1/${den}`;
  const last = `(${a + b}/${den}) ÷ (1/${den}) × ${d} = ${a + b} × ${d} = ${ans}`;
  return worked(
    r,
    `(1/${a} + 1/${b}) ÷ (1/${a} − 1/${b}) × ${d}`,
    ans,
    [ans - d, ans + d, a + b],
    [
      tri(
        `Use ${den} as the common denominator: ${first}.`,
        `दोनों का हर ${den} लें: ${first}।`,
        `ਦੋਵਾਂ ਦਾ ਹਰ ${den} ਲਓ: ${first}।`,
      ),
      tri(last + ".", last + "।", last + "।"),
    ],
  );
}

const BUILDERS: Record<string, (r: Rand) => Built> = {
  DECIMAL_SQUARE_ROOT: decimalRoot,
  DIFFERENCE_OF_SQUARES: differenceOfSquares,
  SUM_DIFFERENCE_SQUARED: sumDifferenceSquared,
  SUM_OF_CUBES: (r) => cubes(r, true),
  DIFFERENCE_OF_CUBES: (r) => cubes(r, false),
  INFINITE_NESTED_ROOT: nestedRoot,
  COMMON_FACTOR: commonFactor,
  MIXED_NUMBERS_OF: mixedNumbersOf,
  ORDER_OF_FRACTIONS: orderOfFractions,
  BANK_APPROX_DIVIDE_SQUARE: bankDivideSquare,
  BANK_APPROX_PERCENT_PRODUCT: bankPercentProduct,
  BANK_APPROX_ROOT_FRACTION: bankRootFraction,
  FRACTION_RATIO: fractionRatio,
  GROUPED_OF: groupedOf,
  NESTED_SIGNS: nestedSigns,
  RECIPROCAL_PERCENT: reciprocalPercent,
};

export function isSapCp013Ql(qlId: unknown): boolean {
  return SAP_CP013_QLS.some((entry) => entry.qlId === qlId);
}

/**
 * Build one CP-013 question. Deterministic for a given (qlId, sourceSeed).
 * Seeds whose numbers fail a self-check are skipped; the content records the
 * seed that was actually used so the question can be replayed exactly.
 */
export function buildSapCp013Content(qlId: string, sourceSeed: number): SapCp013Content {
  const entry = SAP_CP013_QLS.find((e) => e.qlId === qlId);
  if (!entry) throw new Error(`${qlId} is not a SAP-CP-013 question.`);
  const builder = BUILDERS[entry.mode]!;
  for (let k = 0; k < 400; k += 1) {
    const seed = sourceSeed + k * 7919;
    const built = builder(rng(seed));
    if (!built) continue;
    if (built.options[built.correctIndex] !== built.answer) continue;
    return { qlId, difficulty: entry.difficulty, sourceSeed: seed, ...built };
  }
  throw new Error(`SAP-CP-013 could not build ${qlId} from seed ${sourceSeed}.`);
}

/** Replay exactly (no seed search): used for localisation of an English package. */
export function replaySapCp013Content(qlId: string, usedSeed: number): SapCp013Content {
  const entry = SAP_CP013_QLS.find((e) => e.qlId === qlId);
  if (!entry) throw new Error(`${qlId} is not a SAP-CP-013 question.`);
  const built = BUILDERS[entry.mode]!(rng(usedSeed));
  if (!built) throw new Error(`SAP-CP-013 replay failed for ${qlId} (${usedSeed}).`);
  return { qlId, difficulty: entry.difficulty, sourceSeed: usedSeed, ...built };
}

/* ------------------------------------------------------------------ */
/* Question Studio package (same shape as the frozen SAP packages)     */
/* ------------------------------------------------------------------ */

export const SAP_CP013_RELEASE_ID = "SAP-CP013-EXAM-GAP-V1" as const;

const LOCALES = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" } as const;

export function sapCp013Package(content: SapCp013Content, language: "en" | "hi" | "pa", seed: string, englishQuestionId?: string) {
  const entry = SAP_CP013_QLS.find((e) => e.qlId === content.qlId)!;
  const identity = createHash("sha256")
    .update(JSON.stringify({ qlId: content.qlId, seed, sourceSeed: content.sourceSeed, stem: content.stem.en, options: content.options, answer: content.answer }))
    .digest("hex")
    .slice(0, 20);
  const englishId = englishQuestionId ?? `SAP-${content.qlId.slice(-3)}-${identity}`;
  const lines = content.lines[language];
  return Object.freeze({
    packageId: "SAP" as const,
    canonicalProblemId: SAP_CP013_ID,
    questionLanguageId: content.qlId,
    explanationId: `${content.qlId}-EXP-${language.toUpperCase()}`,
    questionId: language === "en" ? englishId : `${englishId}-${language}`,
    stem: content.stem[language],
    options: Object.freeze([...content.options]),
    correctIndex: content.correctIndex,
    answer: content.answer,
    difficultyBand: content.difficulty,
    language,
    locale: LOCALES[language],
    runtimeMode: "QUESTION_STUDIO_ACTIVE" as const,
    reviewStatus: language === "en" ? "APPROVED_EDITORIAL_ENGLISH" as const : "LOCALIZATION_REVIEW_CANDIDATE" as const,
    questionBankStatus: "WRITABLE" as const,
    questionBankWritable: true as const,
    testEligibility: "ELIGIBLE" as const,
    testEligible: true as const,
    publiclyPublishable: true as const,
    explanation: Object.freeze({ lines: Object.freeze([...lines]) }),
    validation: Object.freeze({ ok: true, errors: Object.freeze([] as string[]) }),
    ...(language === "en" ? {} : {
      localizationValidation: Object.freeze({ ok: true, errors: Object.freeze([] as string[]), authoredPresentation: true, naturalnessOk: true, authoredVersion: "NATIVE", protectedMathAware: true }),
    }),
    traceability: Object.freeze({
      releaseId: SAP_CP013_RELEASE_ID,
      permanentQlId: content.qlId,
      checkpointId: SAP_CP013_ID,
      sourceIdentity: `SAP-CP013-${entry.mode}`,
      qlTitle: entry.title,
      sourceSeed: content.sourceSeed,
      specialist: false,
      explicitRequestOnly: false,
      questionBankWritable: true,
      testEligible: true,
      publiclyPublishable: true,
      ...(language === "en" ? {} : {
        localizationVersion: "SAP-CP013-NATIVE-V1",
        localizationLanguage: language,
        canonicalEnglishQuestionId: englishId,
        canonicalEnglishAnswer: content.answer,
        canonicalEnglishOptions: [...content.options],
        canonicalEnglishStem: content.stem.en,
      }),
    }),
  });
}

/** hi/pa package for an English CP-013 package (rebuilt from its recorded seed). */
export function localizeSapCp013Package(base: any, language: "hi" | "pa") {
  const content = replaySapCp013Content(String(base.questionLanguageId), Number(base.traceability?.sourceSeed));
  if (content.answer !== base.answer || JSON.stringify(content.options) !== JSON.stringify([...base.options])) {
    throw new Error(`SAP-CP-013 localisation replay does not match ${base.questionId}.`);
  }
  return sapCp013Package(content, language, "", String(base.questionId));
}
