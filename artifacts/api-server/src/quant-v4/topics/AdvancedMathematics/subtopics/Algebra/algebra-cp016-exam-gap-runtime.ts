// ALG-CP-016: Algebra question types that SSC and banking papers ask often
// but the frozen 43-QL Algebra authority (CP-001..014) does not cover
// (audit 2026-12-09). A standalone checkpoint, served only when it is asked
// for by id (canonicalProblemId ALG-CP-016 or a QL-044..055 id), so the
// frozen authority, its counts and its bank activation stay untouched (same
// pattern as NUM-CP-015, RAP-004 and AVG-CP-007).
//
// Each question is built from constrained random data, solved by its own
// formula, and re-checked by a second method (direct roots, substitution or
// brute force). Stems, steps, a topper shortcut and a "watch out" line are
// native in en/hi/pa. Lifecycle: review-only, never stored or test-eligible.

export const ALGEBRA_CP016_ID = "ALG-CP-016" as const;
export const ALGEBRA_CP016_RELEASE = "ALG-CP016-exam-gap-v1" as const;

export type Cp016Language = "en" | "hi" | "pa";
export type Cp016Difficulty = "Easy" | "Medium" | "Hard";
export type Cp016Mode =
  | "quadraticToReciprocalSquare"
  | "surdReciprocal"
  | "fourthPowerFromDifference"
  | "higherReciprocalPower"
  | "cubeIdentityNonZeroSum"
  | "cyclicCubesFromDifferences"
  | "sumOfSquaresZero"
  | "ratioSubstitution"
  | "triangleWithAxes"
  | "minimumOfSumWithReciprocal"
  | "nonMonicQuadraticComparison"
  | "squareVersusRootComparison";

export interface Cp016Entry {
  readonly cpId: typeof ALGEBRA_CP016_ID;
  readonly qlId: string;
  readonly mode: Cp016Mode;
  readonly difficulty: Cp016Difficulty;
  readonly exam: "SSC" | "BANKING";
}

const MODES: ReadonlyArray<[Cp016Mode, Cp016Difficulty, "SSC" | "BANKING"]> = [
  ["quadraticToReciprocalSquare", "Easy", "SSC"],
  ["surdReciprocal", "Medium", "SSC"],
  ["fourthPowerFromDifference", "Medium", "SSC"],
  ["higherReciprocalPower", "Hard", "SSC"],
  ["cubeIdentityNonZeroSum", "Hard", "SSC"],
  ["cyclicCubesFromDifferences", "Medium", "SSC"],
  ["sumOfSquaresZero", "Easy", "SSC"],
  ["ratioSubstitution", "Easy", "SSC"],
  ["triangleWithAxes", "Medium", "SSC"],
  ["minimumOfSumWithReciprocal", "Medium", "SSC"],
  ["nonMonicQuadraticComparison", "Medium", "BANKING"],
  ["squareVersusRootComparison", "Easy", "BANKING"],
];

export const ALGEBRA_CP016_ENTRIES: readonly Cp016Entry[] = Object.freeze(MODES.map(([mode, difficulty, exam], index) => Object.freeze({
  cpId: ALGEBRA_CP016_ID,
  qlId: `ALG-QL-${String(44 + index).padStart(3, "0")}`,
  mode,
  difficulty,
  exam,
})));

export function isAlgebraCp016Selector(value: string | undefined | null): boolean {
  if (!value) return false;
  return value.toUpperCase() === ALGEBRA_CP016_ID || ALGEBRA_CP016_ENTRIES.some((entry) => entry.qlId === value.toUpperCase());
}

// ---------- helpers ----------
function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function prng(seed: string): () => number {
  let state = hash(seed) || 1;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}
function pick<T>(rnd: () => number, items: readonly T[]): T { return items[Math.floor(rnd() * items.length)]!; }
function int(rnd: () => number, lo: number, hi: number): number { return lo + Math.floor(rnd() * (hi - lo + 1)); }
function gcd(a: number, b: number): number { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
function frac(n: number, d: number): string {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
}
function par(v: number): string { return v < 0 ? `(${v})` : String(v); }
function signed(v: number): string { return v < 0 ? `- ${-v}` : `+ ${v}`; }
type L3 = { en: string; hi: string; pa: string };
const L = (en: string, hi: string, pa: string): L3 => ({ en, hi, pa });

interface Built {
  stem: L3;
  steps: L3[];
  quick: L3;
  watch: L3;
  answer: string;
  distractors: string[];
  // For relation questions, options are the fixed five relations.
  relation?: Relation;
}

type Relation = "GT" | "LT" | "GE" | "LE" | "EQ_OR_NONE";
const RELATION_TEXT: Record<Relation, L3> = {
  GT: L("x > y", "x > y", "x > y"),
  LT: L("x < y", "x < y", "x < y"),
  GE: L("x ≥ y", "x ≥ y", "x ≥ y"),
  LE: L("x ≤ y", "x ≤ y", "x ≤ y"),
  EQ_OR_NONE: L("x = y or the relation cannot be established", "x = y या संबंध स्थापित नहीं किया जा सकता", "x = y ਜਾਂ ਸੰਬੰਧ ਸਥਾਪਿਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"),
};
function relationOf(xs: readonly number[], ys: readonly number[]): Relation {
  let gt = 0; let lt = 0; let eq = 0;
  for (const x of xs) for (const y of ys) { if (x > y + 1e-9) gt += 1; else if (x < y - 1e-9) lt += 1; else eq += 1; }
  if (gt && !lt && !eq) return "GT";
  if (lt && !gt && !eq) return "LT";
  if (!lt && eq) return gt ? "GE" : "EQ_OR_NONE";
  if (!gt && eq) return "LE";
  return "EQ_OR_NONE";
}

// ---------- 1. x² - kx + 1 = 0 → x² + 1/x² ----------
function quadraticToReciprocalSquare(rnd: () => number): Built {
  const k = pick(rnd, [3, 4, 5, 6, 7, 8]);
  const sign = pick(rnd, [1, -1]);
  const s = sign * k; // x + 1/x
  const answer = s * s - 2;
  // second method: a real root of x² - s x + 1 = 0
  const root = (s + Math.sqrt(s * s - 4)) / 2;
  if (Math.abs(root * root + 1 / (root * root) - answer) > 1e-6) throw new Error("check failed");
  const eq = `x² ${s > 0 ? "-" : "+"} ${k}x + 1 = 0`;
  return {
    stem: L(`If ${eq}, find x² + 1/x².`, `यदि ${eq} है, तो x² + 1/x² का मान ज्ञात कीजिए।`, `ਜੇ ${eq} ਹੈ, ਤਾਂ x² + 1/x² ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`x cannot be 0 here, so divide every term by x: x ${s > 0 ? "-" : "+"} ${k} + 1/x = 0.`, `यहाँ x शून्य नहीं हो सकता, इसलिए हर पद को x से भाग दें: x ${s > 0 ? "-" : "+"} ${k} + 1/x = 0।`, `ਇੱਥੇ x ਸਿਫ਼ਰ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ ਹਰ ਪਦ ਨੂੰ x ਨਾਲ ਭਾਗ ਦਿਓ: x ${s > 0 ? "-" : "+"} ${k} + 1/x = 0।`),
      L(`So x + 1/x = ${s}.`, `इसलिए x + 1/x = ${s}।`, `ਇਸ ਲਈ x + 1/x = ${s}।`),
      L(`Square both sides: x² + 2 + 1/x² = ${par(s)}² = ${s * s}.`, `दोनों पक्षों का वर्ग करें: x² + 2 + 1/x² = ${par(s)}² = ${s * s}।`, `ਦੋਵਾਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰੋ: x² + 2 + 1/x² = ${par(s)}² = ${s * s}।`),
      L(`x² + 1/x² = ${s * s} - 2 = ${answer}. Answer: ${answer}.`, `x² + 1/x² = ${s * s} - 2 = ${answer}। उत्तर: ${answer}।`, `x² + 1/x² = ${s * s} - 2 = ${answer}। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: when the x² and constant coefficients are equal, x + 1/x = -(middle coefficient) = ${s}, then square and subtract 2.`, `शॉर्टकट: जब x² और अचर पद के गुणांक बराबर हों, तो x + 1/x = -(बीच का गुणांक) = ${s}; फिर वर्ग करके 2 घटाएँ।`, `ਸ਼ਾਰਟਕੱਟ: ਜਦੋਂ x² ਅਤੇ ਅਚਲ ਪਦ ਦੇ ਗੁਣਾਂਕ ਬਰਾਬਰ ਹੋਣ, ਤਾਂ x + 1/x = -(ਵਿਚਕਾਰਲਾ ਗੁਣਾਂਕ) = ${s}; ਫਿਰ ਵਰਗ ਕਰਕੇ 2 ਘਟਾਓ।`),
    watch: L(`Watch out: adding 2 instead of subtracting gives ${s * s + 2}.`, `ध्यान दें: 2 घटाने की जगह जोड़ने पर ${s * s + 2} मिलता है।`, `ਧਿਆਨ ਦਿਓ: 2 ਘਟਾਉਣ ਦੀ ਥਾਂ ਜੋੜਨ ਤੇ ${s * s + 2} ਮਿਲਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(s * s + 2), String(s * s), String(k * k - 4 === answer ? k * k + 4 : k * k - 4)],
  };
}

// ---------- 2. x = a + √b with a² - b = 1 ----------
const SURDS: ReadonlyArray<[number, number, string]> = [
  [3, 8, "3 + 2√2"], [2, 3, "2 + √3"], [5, 24, "5 + 2√6"], [4, 15, "4 + √15"], [7, 48, "7 + 4√3"], [9, 80, "9 + 4√5"],
];
function surdReciprocal(rnd: () => number): Built {
  const [a, b, text] = pick(rnd, SURDS);
  const conjugate = text.replace("+", "-");
  const askSquare = rnd() < 0.5;
  const s = 2 * a;
  const answer = askSquare ? s * s - 2 : s;
  const x = a + Math.sqrt(b);
  const direct = askSquare ? x * x + 1 / (x * x) : x + 1 / x;
  if (Math.abs(direct - answer) > 1e-6) throw new Error("check failed");
  const target = askSquare ? "x² + 1/x²" : "x + 1/x";
  const steps = [
    L(`1/x = 1/(${text}). Multiply top and bottom by ${conjugate}: the bottom becomes ${a}² - ${b} = ${a * a - b}.`, `1/x = 1/(${text})। अंश और हर को ${conjugate} से गुणा करें: हर ${a}² - ${b} = ${a * a - b} हो जाता है।`, `1/x = 1/(${text})। ਅੰਸ਼ ਅਤੇ ਹਰ ਨੂੰ ${conjugate} ਨਾਲ ਗੁਣਾ ਕਰੋ: ਹਰ ${a}² - ${b} = ${a * a - b} ਹੋ ਜਾਂਦਾ ਹੈ।`),
    L(`So 1/x = ${conjugate}.`, `इसलिए 1/x = ${conjugate}।`, `ਇਸ ਲਈ 1/x = ${conjugate}।`),
    L(`x + 1/x = (${text}) + (${conjugate}) = ${s}; the root terms cancel.`, `x + 1/x = (${text}) + (${conjugate}) = ${s}; मूल वाले पद कट जाते हैं।`, `x + 1/x = (${text}) + (${conjugate}) = ${s}; ਮੂਲ ਵਾਲੇ ਪਦ ਕੱਟ ਜਾਂਦੇ ਹਨ।`),
  ];
  if (askSquare) steps.push(L(`x² + 1/x² = ${s}² - 2 = ${answer}.`, `x² + 1/x² = ${s}² - 2 = ${answer}।`, `x² + 1/x² = ${s}² - 2 = ${answer}।`));
  steps.push(L(`Answer: ${answer}.`, `उत्तर: ${answer}।`, `ਉੱਤਰ: ${answer}।`));
  return {
    stem: L(`If x = ${text}, find ${target}.`, `यदि x = ${text} है, तो ${target} का मान ज्ञात कीजिए।`, `ਜੇ x = ${text} ਹੈ, ਤਾਂ ${target} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps,
    quick: L(`Quick: when a² - b = 1, 1/x is just the conjugate, so x + 1/x = 2a = ${s}.`, `शॉर्टकट: जब a² - b = 1 हो, तो 1/x सीधे संयुग्मी होता है, इसलिए x + 1/x = 2a = ${s}।`, `ਸ਼ਾਰਟਕੱਟ: ਜਦੋਂ a² - b = 1 ਹੋਵੇ, ਤਾਂ 1/x ਸਿੱਧਾ ਸੰਯੁਗਮੀ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ x + 1/x = 2a = ${s}।`),
    watch: L(`Watch out: x - 1/x is the root part, not ${s}; read which one is asked.`, `ध्यान दें: x - 1/x मूल वाला भाग है, ${s} नहीं; देखें कि क्या पूछा गया है।`, `ਧਿਆਨ ਦਿਓ: x - 1/x ਮੂਲ ਵਾਲਾ ਹਿੱਸਾ ਹੈ, ${s} ਨਹੀਂ; ਵੇਖੋ ਕਿ ਕੀ ਪੁੱਛਿਆ ਗਿਆ ਹੈ।`),
    answer: String(answer),
    distractors: askSquare ? [String(s * s + 2), String(s * s), String(answer - 2)] : [String(a), String(2 * b), String(s + 2)],
  };
}

// ---------- 3. x - 1/x = k → x⁴ + 1/x⁴ ----------
function fourthPowerFromDifference(rnd: () => number): Built {
  const k = pick(rnd, [1, 2, 3, 4, -2, -3]);
  const sq = k * k + 2;
  const answer = sq * sq - 2;
  const root = (k + Math.sqrt(k * k + 4)) / 2;
  if (Math.abs(root ** 4 + root ** -4 - answer) > 1e-6) throw new Error("check failed");
  return {
    stem: L(`If x - 1/x = ${k}, find x⁴ + 1/x⁴.`, `यदि x - 1/x = ${k} है, तो x⁴ + 1/x⁴ का मान ज्ञात कीजिए।`, `ਜੇ x - 1/x = ${k} ਹੈ, ਤਾਂ x⁴ + 1/x⁴ ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`Square once: x² - 2 + 1/x² = ${par(k)}² = ${k * k}, so x² + 1/x² = ${k * k} + 2 = ${sq}.`, `एक बार वर्ग करें: x² - 2 + 1/x² = ${par(k)}² = ${k * k}, इसलिए x² + 1/x² = ${k * k} + 2 = ${sq}।`, `ਇੱਕ ਵਾਰ ਵਰਗ ਕਰੋ: x² - 2 + 1/x² = ${par(k)}² = ${k * k}, ਇਸ ਲਈ x² + 1/x² = ${k * k} + 2 = ${sq}।`),
      L(`Square again: x⁴ + 2 + 1/x⁴ = ${sq}² = ${sq * sq}.`, `फिर से वर्ग करें: x⁴ + 2 + 1/x⁴ = ${sq}² = ${sq * sq}।`, `ਫਿਰ ਵਰਗ ਕਰੋ: x⁴ + 2 + 1/x⁴ = ${sq}² = ${sq * sq}।`),
      L(`x⁴ + 1/x⁴ = ${sq * sq} - 2 = ${answer}. Answer: ${answer}.`, `x⁴ + 1/x⁴ = ${sq * sq} - 2 = ${answer}। उत्तर: ${answer}।`, `x⁴ + 1/x⁴ = ${sq * sq} - 2 = ${answer}। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: with x - 1/x the first square adds 2, the second subtracts 2: (${k * k} + 2)² - 2.`, `शॉर्टकट: x - 1/x में पहले वर्ग पर 2 जुड़ता है, दूसरे पर 2 घटता है: (${k * k} + 2)² - 2।`, `ਸ਼ਾਰਟਕੱਟ: x - 1/x ਵਿੱਚ ਪਹਿਲੇ ਵਰਗ ਤੇ 2 ਜੁੜਦਾ ਹੈ, ਦੂਜੇ ਤੇ 2 ਘਟਦਾ ਹੈ: (${k * k} + 2)² - 2।`),
    watch: L(`Watch out: subtracting 2 at the first square gives (${k * k} - 2)² - 2 = ${(k * k - 2) ** 2 - 2}.`, `ध्यान दें: पहले वर्ग पर 2 घटाने से (${k * k} - 2)² - 2 = ${(k * k - 2) ** 2 - 2} मिलता है।`, `ਧਿਆਨ ਦਿਓ: ਪਹਿਲੇ ਵਰਗ ਤੇ 2 ਘਟਾਉਣ ਨਾਲ (${k * k} - 2)² - 2 = ${(k * k - 2) ** 2 - 2} ਮਿਲਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String((k * k - 2) ** 2 - 2), String(sq * sq + 2), String(sq * sq)],
  };
}

// ---------- 4. x + 1/x = k → x⁵ + 1/x⁵ or x⁶ + 1/x⁶ ----------
function higherReciprocalPower(rnd: () => number): Built {
  const sixth = rnd() < 0.5;
  const k = sixth ? pick(rnd, [3, -3]) : pick(rnd, [3, 4, -3, -4]);
  const s2 = k * k - 2;
  const s3 = k ** 3 - 3 * k;
  const answer = sixth ? s3 * s3 - 2 : s2 * s3 - k;
  const root = (k + Math.sqrt(k * k - 4)) / 2;
  const n = sixth ? 6 : 5;
  if (Math.abs(root ** n + root ** -n - answer) > 1e-4 * Math.abs(answer)) throw new Error("check failed");
  const target = `x${sixth ? "⁶" : "⁵"} + 1/x${sixth ? "⁶" : "⁵"}`;
  const steps = [
    L(`x² + 1/x² = ${par(k)}² - 2 = ${s2}.`, `x² + 1/x² = ${par(k)}² - 2 = ${s2}।`, `x² + 1/x² = ${par(k)}² - 2 = ${s2}।`),
    L(`x³ + 1/x³ = ${par(k)}³ - 3 × ${par(k)} = ${k ** 3} ${signed(-3 * k)} = ${s3}.`, `x³ + 1/x³ = ${par(k)}³ - 3 × ${par(k)} = ${k ** 3} ${signed(-3 * k)} = ${s3}।`, `x³ + 1/x³ = ${par(k)}³ - 3 × ${par(k)} = ${k ** 3} ${signed(-3 * k)} = ${s3}।`),
    sixth
      ? L(`${target} = (x³ + 1/x³)² - 2 = ${par(s3)}² - 2 = ${answer}.`, `${target} = (x³ + 1/x³)² - 2 = ${par(s3)}² - 2 = ${answer}।`, `${target} = (x³ + 1/x³)² - 2 = ${par(s3)}² - 2 = ${answer}।`)
      : L(`${target} = (x² + 1/x²)(x³ + 1/x³) - (x + 1/x) = ${s2} × ${par(s3)} - ${par(k)} = ${answer}.`, `${target} = (x² + 1/x²)(x³ + 1/x³) - (x + 1/x) = ${s2} × ${par(s3)} - ${par(k)} = ${answer}।`, `${target} = (x² + 1/x²)(x³ + 1/x³) - (x + 1/x) = ${s2} × ${par(s3)} - ${par(k)} = ${answer}।`),
    L(`Answer: ${answer}.`, `उत्तर: ${answer}।`, `ਉੱਤਰ: ${answer}।`),
  ];
  return {
    stem: L(`If x + 1/x = ${k}, find ${target}.`, `यदि x + 1/x = ${k} है, तो ${target} का मान ज्ञात कीजिए।`, `ਜੇ x + 1/x = ${k} ਹੈ, ਤਾਂ ${target} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps,
    quick: sixth
      ? L("Quick: the 6th power is the square of the cube value minus 2.", "शॉर्टकट: छठी घात = (घन वाला मान)² - 2।", "ਸ਼ਾਰਟਕੱਟ: ਛੇਵੀਂ ਘਾਤ = (ਘਣ ਵਾਲਾ ਮਾਨ)² - 2।")
      : L("Quick: the 5th power is (square value) × (cube value) minus (x + 1/x).", "शॉर्टकट: पाँचवीं घात = (वर्ग वाला मान) × (घन वाला मान) - (x + 1/x)।", "ਸ਼ਾਰਟਕੱਟ: ਪੰਜਵੀਂ ਘਾਤ = (ਵਰਗ ਵਾਲਾ ਮਾਨ) × (ਘਣ ਵਾਲਾ ਮਾਨ) - (x + 1/x)।"),
    watch: L(`Watch out: x³ + 1/x³ is k³ - 3k, not k³ = ${k ** 3}.`, `ध्यान दें: x³ + 1/x³ = k³ - 3k है, केवल k³ = ${k ** 3} नहीं।`, `ਧਿਆਨ ਦਿਓ: x³ + 1/x³ = k³ - 3k ਹੈ, ਸਿਰਫ਼ k³ = ${k ** 3} ਨਹੀਂ।`),
    answer: String(answer),
    distractors: sixth ? [String(s3 * s3), String(s3 * s3 + 2), String(k ** 6 - 2)] : [String(s2 * s3), String(s2 * s3 + k), String(k ** 5 - 5 * k)],
  };
}

// ---------- 5. a³ + b³ + c³ - 3abc from sum, squares ----------
function cubeIdentityNonZeroSum(rnd: () => number): Built {
  let a = 0; let b = 0; let c = 0; let S = 0;
  do { a = int(rnd, 1, 6); b = int(rnd, 1, 6); c = int(rnd, 1, 6); S = a + b + c; } while (a === b && b === c);
  const Q = a * a + b * b + c * c;
  const P = (S * S - Q) / 2;
  const answer = S * (Q - P);
  if (answer !== a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c) throw new Error("check failed");
  return {
    stem: L(`If a + b + c = ${S} and a² + b² + c² = ${Q}, find a³ + b³ + c³ - 3abc.`, `यदि a + b + c = ${S} और a² + b² + c² = ${Q} है, तो a³ + b³ + c³ - 3abc का मान ज्ञात कीजिए।`, `ਜੇ a + b + c = ${S} ਅਤੇ a² + b² + c² = ${Q} ਹੈ, ਤਾਂ a³ + b³ + c³ - 3abc ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`(a + b + c)² = a² + b² + c² + 2(ab + bc + ca), so ${S}² = ${Q} + 2(ab + bc + ca).`, `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca), इसलिए ${S}² = ${Q} + 2(ab + bc + ca)।`, `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca), ਇਸ ਲਈ ${S}² = ${Q} + 2(ab + bc + ca)।`),
      L(`2(ab + bc + ca) = ${S * S} - ${Q} = ${S * S - Q}, so ab + bc + ca = ${P}.`, `2(ab + bc + ca) = ${S * S} - ${Q} = ${S * S - Q}, इसलिए ab + bc + ca = ${P}।`, `2(ab + bc + ca) = ${S * S} - ${Q} = ${S * S - Q}, ਇਸ ਲਈ ab + bc + ca = ${P}।`),
      L(`a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca) = ${S} × (${Q} - ${P}) = ${S} × ${Q - P} = ${answer}.`, `a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca) = ${S} × (${Q} - ${P}) = ${S} × ${Q - P} = ${answer}।`, `a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca) = ${S} × (${Q} - ${P}) = ${S} × ${Q - P} = ${answer}।`),
      L(`Answer: ${answer}.`, `उत्तर: ${answer}।`, `ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: the identity needs only the sum and ab + bc + ca; abc is never needed.`, `शॉर्टकट: इस सर्वसमिका में केवल योग और ab + bc + ca चाहिए; abc की ज़रूरत नहीं।`, `ਸ਼ਾਰਟਕੱਟ: ਇਸ ਸਰਬਸਮਿਕਾ ਵਿੱਚ ਸਿਰਫ਼ ਜੋੜ ਅਤੇ ab + bc + ca ਚਾਹੀਦੇ ਹਨ; abc ਦੀ ਲੋੜ ਨਹੀਂ।`),
    watch: L(`Watch out: using S² - Q = ${S * S - Q} as ab + bc + ca (forgetting to halve) gives ${S * (Q - (S * S - Q))}.`, `ध्यान दें: S² - Q = ${S * S - Q} को सीधे ab + bc + ca मान लेने (आधा न करने) पर ${S * (Q - (S * S - Q))} मिलता है।`, `ਧਿਆਨ ਦਿਓ: S² - Q = ${S * S - Q} ਨੂੰ ਸਿੱਧਾ ab + bc + ca ਮੰਨ ਲੈਣ (ਅੱਧਾ ਨਾ ਕਰਨ) ਤੇ ${S * (Q - (S * S - Q))} ਮਿਲਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(S * (Q - (S * S - Q))), String(S * (Q + P)), String(S * Q)],
  };
}

// ---------- 6. (a - b)³ + (b - c)³ + (c - a)³ ----------
function cyclicCubesFromDifferences(rnd: () => number): Built {
  let p = 0; let q = 0;
  do { p = int(rnd, -5, 5); q = int(rnd, -5, 5); } while (p === 0 || q === 0 || p + q === 0);
  const r = -(p + q);
  const answer = 3 * p * q * r;
  if (answer !== p ** 3 + q ** 3 + r ** 3) throw new Error("check failed");
  return {
    stem: L(`If a - b = ${p} and b - c = ${q}, find (a - b)³ + (b - c)³ + (c - a)³.`, `यदि a - b = ${p} और b - c = ${q} है, तो (a - b)³ + (b - c)³ + (c - a)³ का मान ज्ञात कीजिए।`, `ਜੇ a - b = ${p} ਅਤੇ b - c = ${q} ਹੈ, ਤਾਂ (a - b)³ + (b - c)³ + (c - a)³ ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`The three brackets add to zero: (a - b) + (b - c) + (c - a) = 0, so c - a = -(${p} ${signed(q)}) = ${r}.`, `तीनों कोष्ठकों का योग शून्य है: (a - b) + (b - c) + (c - a) = 0, इसलिए c - a = -(${p} ${signed(q)}) = ${r}।`, `ਤਿੰਨਾਂ ਬਰੈਕਟਾਂ ਦਾ ਜੋੜ ਸਿਫ਼ਰ ਹੈ: (a - b) + (b - c) + (c - a) = 0, ਇਸ ਲਈ c - a = -(${p} ${signed(q)}) = ${r}।`),
      L(`When x + y + z = 0, x³ + y³ + z³ = 3xyz.`, `जब x + y + z = 0 हो, तो x³ + y³ + z³ = 3xyz।`, `ਜਦੋਂ x + y + z = 0 ਹੋਵੇ, ਤਾਂ x³ + y³ + z³ = 3xyz।`),
      L(`So the value is 3 × ${par(p)} × ${par(q)} × ${par(r)} = ${answer}. Answer: ${answer}.`, `इसलिए मान 3 × ${par(p)} × ${par(q)} × ${par(r)} = ${answer} है। उत्तर: ${answer}।`, `ਇਸ ਲਈ ਮਾਨ 3 × ${par(p)} × ${par(q)} × ${par(r)} = ${answer} ਹੈ। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: check by cubing: ${par(p)}³ + ${par(q)}³ + ${par(r)}³ = ${p ** 3} ${signed(q ** 3)} ${signed(r ** 3)} = ${answer}.`, `शॉर्टकट जाँच: ${par(p)}³ + ${par(q)}³ + ${par(r)}³ = ${p ** 3} ${signed(q ** 3)} ${signed(r ** 3)} = ${answer}।`, `ਸ਼ਾਰਟਕੱਟ ਜਾਂਚ: ${par(p)}³ + ${par(q)}³ + ${par(r)}³ = ${p ** 3} ${signed(q ** 3)} ${signed(r ** 3)} = ${answer}।`),
    watch: L(`Watch out: c - a is ${r}, not ${p + q}; the third bracket has the opposite sign.`, `ध्यान दें: c - a = ${r} है, ${p + q} नहीं; तीसरे कोष्ठक का चिह्न उल्टा है।`, `ਧਿਆਨ ਦਿਓ: c - a = ${r} ਹੈ, ${p + q} ਨਹੀਂ; ਤੀਜੇ ਬਰੈਕਟ ਦਾ ਚਿੰਨ੍ਹ ਉਲਟਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(-answer), String(p * q * r), String(p ** 3 + q ** 3 + (p + q) ** 3)],
  };
}

// ---------- 7. (a - p)² + (b - q)² + (c - r)² = 0 ----------
function sumOfSquaresZero(rnd: () => number): Built {
  const p = int(rnd, 1, 9); const q = pick(rnd, [-6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 7]); const r = int(rnd, 1, 9);
  const askSum = rnd() < 0.5;
  const answer = askSum ? p + q + r : p * q * r;
  const target = askSum ? "a + b + c" : "abc";
  const bracket = (name: string, v: number) => `(${name} ${v < 0 ? "+" : "-"} ${Math.abs(v)})²`;
  const eq = `${bracket("a", p)} + ${bracket("b", q)} + ${bracket("c", r)} = 0`;
  return {
    stem: L(`If ${eq}, find ${target}.`, `यदि ${eq} है, तो ${target} का मान ज्ञात कीजिए।`, `ਜੇ ${eq} ਹੈ, ਤਾਂ ${target} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L("A square is never negative, so three squares add to 0 only when each square is 0.", "कोई वर्ग ऋणात्मक नहीं होता, इसलिए तीन वर्गों का योग 0 तभी है जब हर वर्ग 0 हो।", "ਕੋਈ ਵਰਗ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਤਿੰਨ ਵਰਗਾਂ ਦਾ ਜੋੜ 0 ਤਦੇ ਹੈ ਜਦੋਂ ਹਰ ਵਰਗ 0 ਹੋਵੇ।"),
      L(`So a = ${p}, b = ${q}, c = ${r}.`, `इसलिए a = ${p}, b = ${q}, c = ${r}।`, `ਇਸ ਲਈ a = ${p}, b = ${q}, c = ${r}।`),
      askSum
        ? L(`a + b + c = ${p} ${signed(q)} ${signed(r)} = ${answer}. Answer: ${answer}.`, `a + b + c = ${p} ${signed(q)} ${signed(r)} = ${answer}। उत्तर: ${answer}।`, `a + b + c = ${p} ${signed(q)} ${signed(r)} = ${answer}। ਉੱਤਰ: ${answer}।`)
        : L(`abc = ${p} × ${par(q)} × ${r} = ${answer}. Answer: ${answer}.`, `abc = ${p} × ${par(q)} × ${r} = ${answer}। उत्तर: ${answer}।`, `abc = ${p} × ${par(q)} × ${r} = ${answer}। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L("Quick: read each value straight from its bracket; no expansion is needed.", "शॉर्टकट: हर मान सीधे उसके कोष्ठक से पढ़ें; विस्तार की ज़रूरत नहीं।", "ਸ਼ਾਰਟਕੱਟ: ਹਰ ਮਾਨ ਸਿੱਧਾ ਉਸ ਦੇ ਬਰੈਕਟ ਵਿੱਚੋਂ ਪੜ੍ਹੋ; ਫੈਲਾਉਣ ਦੀ ਲੋੜ ਨਹੀਂ।"),
    watch: L(`Watch out: the sign inside the bracket flips; (b ${q < 0 ? "+" : "-"} ${Math.abs(q)})² = 0 means b = ${q}.`, `ध्यान दें: कोष्ठक के अंदर का चिह्न उलटता है; (b ${q < 0 ? "+" : "-"} ${Math.abs(q)})² = 0 का अर्थ b = ${q} है।`, `ਧਿਆਨ ਦਿਓ: ਬਰੈਕਟ ਅੰਦਰ ਦਾ ਚਿੰਨ੍ਹ ਉਲਟਦਾ ਹੈ; (b ${q < 0 ? "+" : "-"} ${Math.abs(q)})² = 0 ਦਾ ਅਰਥ b = ${q} ਹੈ।`),
    answer: String(answer),
    // the sign slip (b = -q) is the main trap
    distractors: askSum ? [String(p - q + r), String(-(p + q + r)), String(p + q + r + 2)] : [String(-answer), String(p * q + r), String(p + q + r)],
  };
}

// ---------- 8. x : y = p : q, value of (αx + βy)/(γx - δy) ----------
function ratioSubstitution(rnd: () => number): Built {
  let p = 0; let q = 0; let al = 0; let be = 0; let ga = 0; let de = 0; let den = 0;
  do {
    p = int(rnd, 2, 7); q = int(rnd, 2, 7); al = int(rnd, 1, 5); be = int(rnd, 1, 5); ga = int(rnd, 1, 5); de = int(rnd, 1, 4);
    den = ga * p - de * q;
  } while (p === q || gcd(p, q) !== 1 || den <= 0);
  const num = al * p + be * q;
  const answer = frac(num, den);
  // second method: any multiple t gives the same value
  if (frac(al * 3 * p + be * 3 * q, ga * 3 * p - de * 3 * q) !== answer) throw new Error("check failed");
  const term = (c: number, v: string) => `${c === 1 ? "" : c}${v}`;
  const expr = `(${term(al, "x")} + ${term(be, "y")})/(${term(ga, "x")} - ${term(de, "y")})`;
  return {
    stem: L(`If x : y = ${p} : ${q}, find the value of ${expr}.`, `यदि x : y = ${p} : ${q} है, तो ${expr} का मान ज्ञात कीजिए।`, `ਜੇ x : y = ${p} : ${q} ਹੈ, ਤਾਂ ${expr} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`Take x = ${p}k and y = ${q}k; k cancels from the top and bottom, so put x = ${p}, y = ${q}.`, `x = ${p}k और y = ${q}k लें; k अंश और हर से कट जाता है, इसलिए x = ${p}, y = ${q} रखें।`, `x = ${p}k ਅਤੇ y = ${q}k ਲਓ; k ਅੰਸ਼ ਅਤੇ ਹਰ ਤੋਂ ਕੱਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ x = ${p}, y = ${q} ਰੱਖੋ।`),
      L(`Top: ${al} × ${p} + ${be} × ${q} = ${num}. Bottom: ${ga} × ${p} - ${de} × ${q} = ${den}.`, `अंश: ${al} × ${p} + ${be} × ${q} = ${num}। हर: ${ga} × ${p} - ${de} × ${q} = ${den}।`, `ਅੰਸ਼: ${al} × ${p} + ${be} × ${q} = ${num}। ਹਰ: ${ga} × ${p} - ${de} × ${q} = ${den}।`),
      (() => { const same = `${num}/${den}` === answer; return L(`Value = ${same ? answer : `${num}/${den} = ${answer}`}. Answer: ${answer}.`, `मान = ${same ? answer : `${num}/${den} = ${answer}`}। उत्तर: ${answer}।`, `ਮਾਨ = ${same ? answer : `${num}/${den} = ${answer}`}। ਉੱਤਰ: ${answer}।`); })(),
    ],
    quick: L("Quick: in a ratio question, put the ratio numbers in directly; the common factor always cancels.", "शॉर्टकट: अनुपात वाले प्रश्न में अनुपात की संख्याएँ सीधे रखें; उभयनिष्ठ गुणनखंड हमेशा कट जाता है।", "ਸ਼ਾਰਟਕੱਟ: ਅਨੁਪਾਤ ਵਾਲੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਅਨੁਪਾਤ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਸਿੱਧੀਆਂ ਰੱਖੋ; ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਹਮੇਸ਼ਾ ਕੱਟ ਜਾਂਦਾ ਹੈ।"),
    watch: L(`Watch out: swapping x and y (x = ${q}, y = ${p}) gives a different value.`, `ध्यान दें: x और y की अदला-बदली (x = ${q}, y = ${p}) से अलग मान मिलता है।`, `ਧਿਆਨ ਦਿਓ: x ਅਤੇ y ਦੀ ਅਦਲਾ-ਬਦਲੀ (x = ${q}, y = ${p}) ਨਾਲ ਵੱਖਰਾ ਮਾਨ ਮਿਲਦਾ ਹੈ।`),
    answer,
    distractors: [
      ga * q - de * p !== 0 ? frac(al * q + be * p, ga * q - de * p) : frac(num + 1, den),
      frac(num, ga * p + de * q),
      frac(den, num),
      frac(num + den, den),
    ],
  };
}

// ---------- 9. Triangle made by ax + by = c with the axes ----------
function triangleWithAxes(rnd: () => number): Built {
  let a = 0; let b = 0; let c = 0;
  do { a = int(rnd, 2, 6); b = int(rnd, 2, 6); } while (a === b);
  const l = (a * b) / gcd(a, b);
  c = l * pick(rnd, [1, 2]);
  const xi = c / a; const yi = c / b;
  const area2 = xi * yi;
  const answer = frac(area2, 2);
  if (frac(c * c, 2 * a * b) !== answer) throw new Error("check failed");
  return {
    stem: L(`Find the area of the triangle formed by the line ${a}x + ${b}y = ${c} with the coordinate axes.`, `रेखा ${a}x + ${b}y = ${c} और निर्देशांक अक्षों से बने त्रिभुज का क्षेत्रफल ज्ञात कीजिए।`, `ਰੇਖਾ ${a}x + ${b}y = ${c} ਅਤੇ ਨਿਰਦੇਸ਼ਾਂਕ ਧੁਰਿਆਂ ਨਾਲ ਬਣੇ ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`Put y = 0: ${a}x = ${c}, so the line meets the x-axis at x = ${xi}.`, `y = 0 रखें: ${a}x = ${c}, इसलिए रेखा x-अक्ष को x = ${xi} पर काटती है।`, `y = 0 ਰੱਖੋ: ${a}x = ${c}, ਇਸ ਲਈ ਰੇਖਾ x-ਧੁਰੇ ਨੂੰ x = ${xi} ਤੇ ਕੱਟਦੀ ਹੈ।`),
      L(`Put x = 0: ${b}y = ${c}, so it meets the y-axis at y = ${yi}.`, `x = 0 रखें: ${b}y = ${c}, इसलिए यह y-अक्ष को y = ${yi} पर काटती है।`, `x = 0 ਰੱਖੋ: ${b}y = ${c}, ਇਸ ਲਈ ਇਹ y-ਧੁਰੇ ਨੂੰ y = ${yi} ਤੇ ਕੱਟਦੀ ਹੈ।`),
      L(`The triangle is right-angled at the origin: area = ½ × ${xi} × ${yi} = ${answer} square units. Answer: ${answer}.`, `त्रिभुज मूल बिंदु पर समकोण है: क्षेत्रफल = ½ × ${xi} × ${yi} = ${answer} वर्ग इकाई। उत्तर: ${answer}।`, `ਤਿਕੋਣ ਮੂਲ ਬਿੰਦੂ ਤੇ ਸਮਕੋਣ ਹੈ: ਖੇਤਰਫਲ = ½ × ${xi} × ${yi} = ${answer} ਵਰਗ ਇਕਾਈ। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: area = c²/(2ab) = ${c}²/(2 × ${a} × ${b}) = ${answer}.`, `शॉर्टकट: क्षेत्रफल = c²/(2ab) = ${c}²/(2 × ${a} × ${b}) = ${answer}।`, `ਸ਼ਾਰਟਕੱਟ: ਖੇਤਰਫਲ = c²/(2ab) = ${c}²/(2 × ${a} × ${b}) = ${answer}।`),
    watch: L(`Watch out: forgetting the ½ gives ${area2}.`, `ध्यान दें: ½ भूलने पर ${area2} मिलता है।`, `ਧਿਆਨ ਦਿਓ: ½ ਭੁੱਲਣ ਤੇ ${area2} ਮਿਲਦਾ ਹੈ।`),
    answer,
    distractors: [String(area2), frac(xi + yi, 1), frac(a * b, 2), frac(area2, 4)],
  };
}

// ---------- 10. Least value of ax + b/x for x > 0 ----------
function minimumOfSumWithReciprocal(rnd: () => number): Built {
  let a = 0; let b = 0; let root = 0;
  do { a = int(rnd, 1, 9); b = int(rnd, 1, 36); root = Math.sqrt(a * b); } while (!Number.isInteger(root) || a === b);
  const answer = 2 * root;
  const xStar = Math.sqrt(b / a);
  // brute-force check on a fine grid
  let best = Infinity;
  for (let i = 1; i <= 20000; i += 1) { const x = i / 1000; best = Math.min(best, a * x + b / x); }
  if (Math.abs(best - answer) > 1e-3) throw new Error("check failed");
  const xText = Number.isInteger(xStar) ? String(xStar) : frac(root, a);
  const ax = a === 1 ? "x" : `${a}x`;
  return {
    stem: L(`For x > 0, find the least value of ${ax} + ${b}/x.`, `x > 0 के लिए ${ax} + ${b}/x का न्यूनतम मान ज्ञात कीजिए।`, `x > 0 ਲਈ ${ax} + ${b}/x ਦਾ ਘੱਟੋ-ਘੱਟ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`For positive numbers, the sum is least when the two terms are equal: ${ax} = ${b}/x.`, `धनात्मक संख्याओं के लिए योग तब न्यूनतम होता है जब दोनों पद बराबर हों: ${ax} = ${b}/x।`, `ਧਨਾਤਮਕ ਸੰਖਿਆਵਾਂ ਲਈ ਜੋੜ ਤਦ ਘੱਟੋ-ਘੱਟ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਦੋਵੇਂ ਪਦ ਬਰਾਬਰ ਹੋਣ: ${ax} = ${b}/x।`),
      L(`Then x² = ${b}/${a}, so x = ${xText}, and each term is ${root}.`, `तब x² = ${b}/${a}, इसलिए x = ${xText}, और हर पद ${root} है।`, `ਤਦ x² = ${b}/${a}, ਇਸ ਲਈ x = ${xText}, ਅਤੇ ਹਰ ਪਦ ${root} ਹੈ।`),
      L(`Least value = ${root} + ${root} = ${answer}. Answer: ${answer}.`, `न्यूनतम मान = ${root} + ${root} = ${answer}। उत्तर: ${answer}।`, `ਘੱਟੋ-ਘੱਟ ਮਾਨ = ${root} + ${root} = ${answer}। ਉੱਤਰ: ${answer}।`),
    ],
    quick: L(`Quick: least value of ax + b/x is 2√(ab) = 2√${a * b} = ${answer}.`, `शॉर्टकट: ax + b/x का न्यूनतम मान 2√(ab) = 2√${a * b} = ${answer}।`, `ਸ਼ਾਰਟਕੱਟ: ax + b/x ਦਾ ਘੱਟੋ-ਘੱਟ ਮਾਨ 2√(ab) = 2√${a * b} = ${answer}।`),
    watch: L(`Watch out: √(ab) = ${root} is only one term; the least value is twice it.`, `ध्यान दें: √(ab) = ${root} केवल एक पद है; न्यूनतम मान इसका दोगुना है।`, `ਧਿਆਨ ਦਿਓ: √(ab) = ${root} ਸਿਰਫ਼ ਇੱਕ ਪਦ ਹੈ; ਘੱਟੋ-ਘੱਟ ਮਾਨ ਇਸ ਦਾ ਦੁੱਗਣਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(root), String(a + b), String(2 * (a + b) === answer ? a * b : 2 * (a + b)), String(answer + 2)],
  };
}

// ---------- 11. Non-monic quadratic comparison (banking) ----------
// (m x - n)(p x - q) = 0 with integer m, p and roots n/m, q/p.
function quadraticFromRoots(m: number, n: number, p: number, q: number, v: string): string {
  const A = m * p; const B = -(m * q + n * p); const C = n * q;
  const mid = B === 0 ? "" : ` ${B < 0 ? "-" : "+"} ${Math.abs(B) === 1 ? "" : Math.abs(B)}${v}`;
  return `${A}${v}²${mid} ${C < 0 ? "-" : "+"} ${Math.abs(C)} = 0`;
}
function nonMonicQuadraticComparison(rnd: () => number): Built {
  // Real papers mostly have a decidable relation; allow "cannot be established" about one time in four.
  const allowUndecided = rnd() < 0.25;
  for (;;) {
    const m1 = int(rnd, 2, 4); const n1 = pick(rnd, [-5, -3, -2, -1, 1, 2, 3, 5]);
    const p1 = 1; const q1 = pick(rnd, [-4, -3, -2, -1, 1, 2, 3, 4]);
    const m2 = int(rnd, 2, 3); const n2 = pick(rnd, [-5, -3, -1, 1, 3, 5]);
    const p2 = 1; const q2 = pick(rnd, [-4, -3, -2, -1, 1, 2, 3, 4]);
    if (gcd(m1, n1) !== 1 || gcd(m2, n2) !== 1) continue;
    const xs = [n1 / m1, q1 / p1]; const ys = [n2 / m2, q2 / p2];
    const relation = relationOf(xs, ys);
    if ((relation === "EQ_OR_NONE") !== allowUndecided) continue;
    const I = quadraticFromRoots(m1, n1, p1, q1, "x");
    const II = quadraticFromRoots(m2, n2, p2, q2, "y");
    // second method: the printed coefficients give the same roots
    const parse = (text: string) => text.replace(/\s/g, "").match(/^(\d+)[xy]²(?:([+-]\d*)[xy])?([+-]\d+)=0$/);
    const c1 = parse(I); const c2 = parse(II);
    if (!c1 || !c2) continue;
    const roots = (match: RegExpMatchArray) => {
      const A = Number(match[1]); const B = match[2] === undefined ? 0 : match[2] === "+" ? 1 : match[2] === "-" ? -1 : Number(match[2]); const C = Number(match[3]);
      const D = Math.sqrt(B * B - 4 * A * C);
      return [(-B - D) / (2 * A), (-B + D) / (2 * A)];
    };
    if (relationOf(roots(c1), roots(c2)) !== relation) continue;
    const xText = [frac(n1, m1), String(q1)];
    const yText = [frac(n2, m2), String(q2)];
    const sign = (v: number) => v > 0 ? "+" : "-";
    return {
      stem: L(`Solve and compare. I. ${I}  II. ${II}`, `हल करके तुलना कीजिए। I. ${I}  II. ${II}`, `ਹੱਲ ਕਰਕੇ ਤੁਲਨਾ ਕਰੋ। I. ${I}  II. ${II}`),
      steps: [
        L(`I factorises as (${m1}x ${n1 < 0 ? "+" : "-"} ${Math.abs(n1)})(x ${q1 < 0 ? "+" : "-"} ${Math.abs(q1)}) = 0, so x = ${xText[0]} or ${xText[1]}.`, `I के गुणनखंड (${m1}x ${n1 < 0 ? "+" : "-"} ${Math.abs(n1)})(x ${q1 < 0 ? "+" : "-"} ${Math.abs(q1)}) = 0 हैं, इसलिए x = ${xText[0]} या ${xText[1]}।`, `I ਦੇ ਗੁਣਨਖੰਡ (${m1}x ${n1 < 0 ? "+" : "-"} ${Math.abs(n1)})(x ${q1 < 0 ? "+" : "-"} ${Math.abs(q1)}) = 0 ਹਨ, ਇਸ ਲਈ x = ${xText[0]} ਜਾਂ ${xText[1]}।`),
        L(`II factorises as (${m2}y ${n2 < 0 ? "+" : "-"} ${Math.abs(n2)})(y ${q2 < 0 ? "+" : "-"} ${Math.abs(q2)}) = 0, so y = ${yText[0]} or ${yText[1]}.`, `II के गुणनखंड (${m2}y ${n2 < 0 ? "+" : "-"} ${Math.abs(n2)})(y ${q2 < 0 ? "+" : "-"} ${Math.abs(q2)}) = 0 हैं, इसलिए y = ${yText[0]} या ${yText[1]}।`, `II ਦੇ ਗੁਣਨਖੰਡ (${m2}y ${n2 < 0 ? "+" : "-"} ${Math.abs(n2)})(y ${q2 < 0 ? "+" : "-"} ${Math.abs(q2)}) = 0 ਹਨ, ਇਸ ਲਈ y = ${yText[0]} ਜਾਂ ${yText[1]}।`),
        relation === "EQ_OR_NONE"
          ? L("Compare every x with every y: some pairs give x > y and others x < y, so no single relation holds.", "हर x की हर y से तुलना करें: कुछ जोड़ों में x > y और कुछ में x < y है, इसलिए कोई एक संबंध नहीं बनता।", "ਹਰ x ਦੀ ਹਰ y ਨਾਲ ਤੁਲਨਾ ਕਰੋ: ਕੁਝ ਜੋੜਿਆਂ ਵਿੱਚ x > y ਅਤੇ ਕੁਝ ਵਿੱਚ x < y ਹੈ, ਇਸ ਲਈ ਕੋਈ ਇੱਕ ਸੰਬੰਧ ਨਹੀਂ ਬਣਦਾ।")
          : L(`Compare every x with every y: all four pairs give ${RELATION_TEXT[relation].en}.`, `हर x की हर y से तुलना करें: चारों जोड़ों में ${RELATION_TEXT[relation].hi} है।`, `ਹਰ x ਦੀ ਹਰ y ਨਾਲ ਤੁਲਨਾ ਕਰੋ: ਚਾਰਾਂ ਜੋੜਿਆਂ ਵਿੱਚ ${RELATION_TEXT[relation].pa} ਹੈ।`),
        L(`Answer: ${RELATION_TEXT[relation].en}.`, `उत्तर: ${RELATION_TEXT[relation].hi}।`, `ਉੱਤਰ: ${RELATION_TEXT[relation].pa}।`),
      ],
      quick: L(`Quick: the signs of the roots are the opposite of the signs in the brackets; here x is ${sign(xs[0]!)}/${sign(xs[1]!)} and y is ${sign(ys[0]!)}/${sign(ys[1]!)}.`, `शॉर्टकट: मूलों के चिह्न कोष्ठकों के चिह्नों के उलटे होते हैं; यहाँ x के ${sign(xs[0]!)}/${sign(xs[1]!)} और y के ${sign(ys[0]!)}/${sign(ys[1]!)} हैं।`, `ਸ਼ਾਰਟਕੱਟ: ਮੂਲਾਂ ਦੇ ਚਿੰਨ੍ਹ ਬਰੈਕਟਾਂ ਦੇ ਚਿੰਨ੍ਹਾਂ ਦੇ ਉਲਟ ਹੁੰਦੇ ਹਨ; ਇੱਥੇ x ਦੇ ${sign(xs[0]!)}/${sign(xs[1]!)} ਅਤੇ y ਦੇ ${sign(ys[0]!)}/${sign(ys[1]!)} ਹਨ।`),
      watch: L("Watch out: comparing only the larger roots can miss a pair that breaks the relation.", "ध्यान दें: केवल बड़े मूलों की तुलना करने से वह जोड़ा छूट सकता है जो संबंध तोड़ता है।", "ਧਿਆਨ ਦਿਓ: ਸਿਰਫ਼ ਵੱਡੇ ਮੂਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਨਾਲ ਉਹ ਜੋੜਾ ਛੁੱਟ ਸਕਦਾ ਹੈ ਜੋ ਸੰਬੰਧ ਤੋੜਦਾ ਹੈ।"),
      answer: relation,
      distractors: [],
      relation,
    };
  }
}

// ---------- 12. x² = k² versus y = √(k²) ----------
function squareVersusRootComparison(rnd: () => number): Built {
  const k = int(rnd, 4, 19);
  const k2 = k * k;
  const flipped = rnd() < 0.5;
  const xs = flipped ? [k] : [k, -k];
  const ys = flipped ? [k, -k] : [k];
  const relation = relationOf(xs, ys);
  if (relation !== (flipped ? "GE" : "LE")) throw new Error("check failed");
  const I = flipped ? `x = √${k2}` : `x² = ${k2}`;
  const II = flipped ? `y² = ${k2}` : `y = √${k2}`;
  return {
    stem: L(`Solve and compare. I. ${I}  II. ${II}`, `हल करके तुलना कीजिए। I. ${I}  II. ${II}`, `ਹੱਲ ਕਰਕੇ ਤੁਲਨਾ ਕਰੋ। I. ${I}  II. ${II}`),
    steps: [
      flipped
        ? L(`√${k2} means the positive root only, so x = ${k}.`, `√${k2} का अर्थ केवल धनात्मक मूल है, इसलिए x = ${k}।`, `√${k2} ਦਾ ਅਰਥ ਸਿਰਫ਼ ਧਨਾਤਮਕ ਮੂਲ ਹੈ, ਇਸ ਲਈ x = ${k}।`)
        : L(`x² = ${k2} has two roots: x = ${k} or x = -${k}.`, `x² = ${k2} के दो मूल हैं: x = ${k} या x = -${k}।`, `x² = ${k2} ਦੇ ਦੋ ਮੂਲ ਹਨ: x = ${k} ਜਾਂ x = -${k}।`),
      flipped
        ? L(`y² = ${k2} has two roots: y = ${k} or y = -${k}.`, `y² = ${k2} के दो मूल हैं: y = ${k} या y = -${k}।`, `y² = ${k2} ਦੇ ਦੋ ਮੂਲ ਹਨ: y = ${k} ਜਾਂ y = -${k}।`)
        : L(`√${k2} means the positive root only, so y = ${k}.`, `√${k2} का अर्थ केवल धनात्मक मूल है, इसलिए y = ${k}।`, `√${k2} ਦਾ ਅਰਥ ਸਿਰਫ਼ ਧਨਾਤਮਕ ਮੂਲ ਹੈ, ਇਸ ਲਈ y = ${k}।`),
      flipped
        ? L(`With y = ${k}, x = y; with y = -${k}, x > y. So x ≥ y. Answer: x ≥ y.`, `y = ${k} पर x = y; y = -${k} पर x > y। इसलिए x ≥ y। उत्तर: x ≥ y।`, `y = ${k} ਤੇ x = y; y = -${k} ਤੇ x > y। ਇਸ ਲਈ x ≥ y। ਉੱਤਰ: x ≥ y।`)
        : L(`With x = ${k}, x = y; with x = -${k}, x < y. So x ≤ y. Answer: x ≤ y.`, `x = ${k} पर x = y; x = -${k} पर x < y। इसलिए x ≤ y। उत्तर: x ≤ y।`, `x = ${k} ਤੇ x = y; x = -${k} ਤੇ x < y। ਇਸ ਲਈ x ≤ y। ਉੱਤਰ: x ≤ y।`),
    ],
    quick: L("Quick: a square gives ± two roots; a square-root sign gives only the positive one.", "शॉर्टकट: वर्ग से ± दो मूल मिलते हैं; वर्गमूल चिह्न केवल धनात्मक मूल देता है।", "ਸ਼ਾਰਟਕੱਟ: ਵਰਗ ਤੋਂ ± ਦੋ ਮੂਲ ਮਿਲਦੇ ਹਨ; ਵਰਗਮੂਲ ਚਿੰਨ੍ਹ ਸਿਰਫ਼ ਧਨਾਤਮਕ ਮੂਲ ਦਿੰਦਾ ਹੈ।"),
    watch: L(`Watch out: taking √${k2} as ±${k} makes the relation look undecidable.`, `ध्यान दें: √${k2} को ±${k} मान लेने पर संबंध अनिर्णीत लगता है।`, `ਧਿਆਨ ਦਿਓ: √${k2} ਨੂੰ ±${k} ਮੰਨ ਲੈਣ ਤੇ ਸੰਬੰਧ ਅਨਿਰਣੀਤ ਲੱਗਦਾ ਹੈ।`),
    answer: relation,
    distractors: [],
    relation,
  };
}

const BUILDERS: Record<Cp016Mode, (rnd: () => number) => Built> = {
  quadraticToReciprocalSquare,
  surdReciprocal,
  fourthPowerFromDifference,
  higherReciprocalPower,
  cubeIdentityNonZeroSum,
  cyclicCubesFromDifferences,
  sumOfSquaresZero,
  ratioSubstitution,
  triangleWithAxes,
  minimumOfSumWithReciprocal,
  nonMonicQuadraticComparison,
  squareVersusRootComparison,
};

export interface AlgebraCp016Question {
  readonly questionId: string;
  readonly packageId: "ALGEBRA";
  readonly canonicalProblemId: typeof ALGEBRA_CP016_ID;
  readonly cpId: typeof ALGEBRA_CP016_ID;
  readonly qlId: string;
  readonly mode: Cp016Mode;
  readonly language: Cp016Language;
  readonly difficultyBand: Cp016Difficulty;
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly answer: string;
  readonly steps: readonly string[];
  readonly release: typeof ALGEBRA_CP016_RELEASE;
}

function shuffle<T>(rnd: () => number, items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  return out;
}

export function generateAlgebraCp016Question(input: { qlId: string; language?: Cp016Language; seed: string; optionCount?: 4 | 5 }): AlgebraCp016Question {
  const entry = ALGEBRA_CP016_ENTRIES.find((item) => item.qlId === input.qlId.toUpperCase());
  if (!entry) throw new Error(`${input.qlId} is not an ALG-CP-016 question`);
  const language = input.language ?? "en";
  // Data are drawn once per seed so all three languages show the same question.
  const built = BUILDERS[entry.mode](prng(`${ALGEBRA_CP016_RELEASE}|${entry.qlId}|${input.seed}`));
  const rnd = prng(`${ALGEBRA_CP016_RELEASE}|options|${entry.qlId}|${input.seed}`);
  let options: string[];
  let answerText: string;
  if (built.relation) {
    const all: Relation[] = ["GT", "LT", "GE", "LE", "EQ_OR_NONE"];
    options = all.map((relation) => RELATION_TEXT[relation][language]);
    answerText = RELATION_TEXT[built.relation][language];
  } else {
    const count = (input.optionCount ?? 4) - 1;
    const seen = new Set<string>([built.answer]);
    const wrong: string[] = [];
    for (const candidate of built.distractors) {
      if (wrong.length >= count) break;
      if (!candidate || seen.has(candidate) || !/^-?\d+(?:\/\d+)?$/.test(candidate)) continue;
      seen.add(candidate); wrong.push(candidate);
    }
    // top up with near misses if a distractor collided
    for (let step = 1; wrong.length < count; step += 1) {
      const base = Number(built.answer.split("/")[0]);
      const den = built.answer.includes("/") ? `/${built.answer.split("/")[1]}` : "";
      for (const delta of [step, -step]) {
        const candidate = `${base + delta}${den}`;
        if (wrong.length < count && !seen.has(candidate) && frac(base + delta, den ? Number(den.slice(1)) : 1) === candidate) { seen.add(candidate); wrong.push(candidate); }
      }
    }
    options = shuffle(rnd, [built.answer, ...wrong]);
    answerText = built.answer;
  }
  const steps = [...built.steps.map((step) => step[language]), built.quick[language], built.watch[language]];
  const correctIndex = options.indexOf(answerText);
  if (correctIndex < 0 || new Set(options).size !== options.length) throw new Error(`${entry.qlId}: option build failed`);
  return Object.freeze({
    questionId: `ALG-CP016-${hash(`${entry.qlId}|${input.seed}|${language}`).toString(16).padStart(8, "0")}`,
    packageId: "ALGEBRA",
    canonicalProblemId: ALGEBRA_CP016_ID,
    cpId: ALGEBRA_CP016_ID,
    qlId: entry.qlId,
    mode: entry.mode,
    language,
    difficultyBand: entry.difficulty,
    stem: built.stem[language],
    options: Object.freeze(options),
    correctIndex,
    answer: answerText,
    steps: Object.freeze(steps),
    release: ALGEBRA_CP016_RELEASE,
  });
}

export function generateAlgebraCp016Batch(input: { qlId?: string; language?: Cp016Language; seed: string; count: number; optionCount?: 4 | 5; difficulty?: Cp016Difficulty }) {
  const entries = ALGEBRA_CP016_ENTRIES.filter((entry) =>
    (!input.qlId || entry.qlId === input.qlId.toUpperCase()) && (!input.difficulty || entry.difficulty === input.difficulty));
  if (!entries.length) throw new Error(`No ALG-CP-016 question matched ${[input.qlId, input.difficulty].filter(Boolean).join(" ")}`);
  const count = Math.max(1, Math.min(Math.floor(input.count), 50));
  return Array.from({ length: count }, (_unused, index) => generateAlgebraCp016Question({
    qlId: entries[index % entries.length]!.qlId,
    language: input.language,
    seed: `${input.seed}:${index}`,
    optionCount: input.optionCount,
  }));
}
