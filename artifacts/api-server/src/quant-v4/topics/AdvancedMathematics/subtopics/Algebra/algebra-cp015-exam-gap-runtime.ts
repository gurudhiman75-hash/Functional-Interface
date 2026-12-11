// ALG-CP-015: two-step Algebra questions that SSC and banking papers ask,
// built on the CP-015 mixed-synthesis drafts (ALG-SOURCE-PYQ-AUDIT-WAVE03).
// The wave-3 audit keeps CP-015 composition-only with zero permanent QLs, so
// this is a standalone checkpoint served only when it is asked for by id
// (canonicalProblemId ALG-CP-015 or a QL-056..060 id). The frozen 43-QL
// authority, its counts and its bank activation stay untouched (same pattern
// as ALG-CP-016, NUM-CP-015, RAP-004 and AVG-CP-007).
//
// Each question is built from constrained random data, solved by its own
// method, and re-checked by a second method (direct roots, substitution or
// P(t)/(t - r)). Stems, steps, a topper shortcut and a "watch out" line are
// native in en/hi/pa. Lifecycle: review-only, never stored or test-eligible.

export const ALGEBRA_CP015_ID = "ALG-CP-015" as const;
export const ALGEBRA_CP015_RELEASE = "ALG-CP015-exam-gap-v1" as const;

export type Cp015Language = "en" | "hi" | "pa";
export type Cp015Difficulty = "Easy" | "Medium" | "Hard";
export type Cp015Mode =
  | "equationToReciprocalCube"
  | "quadraticRootDifference"
  | "rationalEquationThenAbsoluteValue"
  | "factorThenQuotientValue"
  | "linearSystemComparison";

export interface Cp015Entry {
  readonly cpId: typeof ALGEBRA_CP015_ID;
  readonly qlId: string;
  readonly mode: Cp015Mode;
  readonly difficulty: Cp015Difficulty;
  readonly exam: "SSC" | "BANKING";
  // The CP-015 discovery draft this type comes from.
  readonly draftSolveMode: string;
}

const MODES: ReadonlyArray<[Cp015Mode, Cp015Difficulty, "SSC" | "BANKING", string]> = [
  ["equationToReciprocalCube", "Medium", "SSC", "linearThenReciprocalTarget"],
  ["quadraticRootDifference", "Medium", "SSC", "quadraticThenAbsoluteRootGap"],
  ["rationalEquationThenAbsoluteValue", "Easy", "SSC", "rationalEquationThenAbsoluteTarget"],
  ["factorThenQuotientValue", "Hard", "SSC", "factorDivisionThenEvaluateQuotient"],
  ["linearSystemComparison", "Easy", "BANKING", "systemThenQuantityComparison"],
];

export const ALGEBRA_CP015_ENTRIES: readonly Cp015Entry[] = Object.freeze(MODES.map(([mode, difficulty, exam, draftSolveMode], index) => Object.freeze({
  cpId: ALGEBRA_CP015_ID,
  qlId: `ALG-QL-${String(56 + index).padStart(3, "0")}`,
  mode,
  difficulty,
  exam,
  draftSolveMode,
})));

export function isAlgebraCp015Selector(value: string | undefined | null): boolean {
  if (!value) return false;
  return value.toUpperCase() === ALGEBRA_CP015_ID || ALGEBRA_CP015_ENTRIES.some((entry) => entry.qlId === value.toUpperCase());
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
function parText(v: string): string { return v.startsWith("-") || v.includes("/") ? `(${v})` : v; }
function signed(v: number): string { return v < 0 ? `- ${-v}` : `+ ${v}`; }
function coef(c: number, variable: string): string { return c === 1 ? variable : c === -1 ? `-${variable}` : `${c}${variable}`; }
// "x + 3", "x - 2", "x"
function shift(variable: string, k: number): string { return k === 0 ? variable : `${variable} ${signed(k)}`; }
function poly(coefficients: readonly number[], variables: readonly string[]): string {
  const pieces: string[] = [];
  coefficients.forEach((c, i) => {
    if (c === 0) return;
    const v = variables[i]!;
    const mag = v && Math.abs(c) === 1 ? v : `${Math.abs(c)}${v}`;
    pieces.push(pieces.length === 0 ? (c < 0 ? `-${mag}` : mag) : `${c < 0 ? "-" : "+"} ${mag}`);
  });
  return pieces.join(" ") || "0";
}
type L3 = { en: string; hi: string; pa: string };
const L = (en: string, hi: string, pa: string): L3 => ({ en, hi, pa });
const ANSWER = (value: string) => L(`Answer: ${value}.`, `उत्तर: ${value}।`, `ਉੱਤਰ: ${value}।`);

interface Built {
  stem: L3;
  steps: L3[];
  quick: L3;
  watch: L3;
  answer: string;
  distractors: string[];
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

// ---------- 1. x² + 1 = kx → x³ + 1/x³ ; x² - 1 = kx → x³ - 1/x³ ----------
function equationToReciprocalCube(rnd: () => number): Built {
  const minus = rnd() < 0.5;
  const k = minus ? pick(rnd, [1, 2, 3, 4, 5]) : pick(rnd, [3, 4, 5, 6]);
  const fractionForm = rnd() < 0.4;
  const op = minus ? "-" : "+";
  const eq = fractionForm ? `(x² ${op} 1)/x = ${k}` : `x² ${op} 1 = ${coef(k, "x")}`;
  const base = `x ${op} 1/x`;
  const target = `x³ ${op} 1/x³`;
  const k3 = k ** 3;
  const answer = minus ? k3 + 3 * k : k3 - 3 * k;
  const wrong = minus ? k3 - 3 * k : k3 + 3 * k;
  // second method: a real root of the equation, cubed directly
  const root = minus ? (k + Math.sqrt(k * k + 4)) / 2 : (k + Math.sqrt(k * k - 4)) / 2;
  if (Math.abs((minus ? root ** 3 - root ** -3 : root ** 3 + root ** -3) - answer) > 1e-6) throw new Error("check failed");
  if (Math.abs((minus ? root - 1 / root : root + 1 / root) - k) > 1e-9) throw new Error("check failed");
  const first = fractionForm
    ? L(`Split the fraction: (x² ${op} 1)/x = x²/x ${op} 1/x = ${base}. So ${base} = ${k}.`,
      `भिन्न को तोड़ें: (x² ${op} 1)/x = x²/x ${op} 1/x = ${base}। इसलिए ${base} = ${k}।`,
      `ਭਿੰਨ ਨੂੰ ਤੋੜੋ: (x² ${op} 1)/x = x²/x ${op} 1/x = ${base}। ਇਸ ਲਈ ${base} = ${k}।`)
    : L(`x = 0 does not satisfy the equation, so divide both sides by x: x ${op} 1/x = ${k}.`,
      `x = 0 समीकरण को संतुष्ट नहीं करता, इसलिए दोनों पक्षों को x से भाग दें: x ${op} 1/x = ${k}।`,
      `x = 0 ਸਮੀਕਰਨ ਨੂੰ ਸੰਤੁਸ਼ਟ ਨਹੀਂ ਕਰਦਾ, ਇਸ ਲਈ ਦੋਵਾਂ ਪਾਸਿਆਂ ਨੂੰ x ਨਾਲ ਭਾਗ ਦਿਓ: x ${op} 1/x = ${k}।`);
  const identity = minus
    ? L(`Cube rule for the difference: ${target} = (${base})³ + 3(${base}).`, `अंतर का घन नियम: ${target} = (${base})³ + 3(${base})।`, `ਅੰਤਰ ਦਾ ਘਣ ਨਿਯਮ: ${target} = (${base})³ + 3(${base})।`)
    : L(`Cube rule for the sum: ${target} = (${base})³ - 3(${base}).`, `योग का घन नियम: ${target} = (${base})³ - 3(${base})।`, `ਜੋੜ ਦਾ ਘਣ ਨਿਯਮ: ${target} = (${base})³ - 3(${base})।`);
  const cubeOp = minus ? "+" : "-";
  const calc = `${k}³ ${cubeOp} 3 × ${k} = ${k3} ${cubeOp} ${3 * k} = ${answer}`;
  return {
    stem: L(`If ${eq}, find ${target}.`, `यदि ${eq} है, तो ${target} का मान ज्ञात कीजिए।`, `ਜੇ ${eq} ਹੈ, ਤਾਂ ${target} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      first,
      identity,
      L(`${target} = ${calc}.`, `${target} = ${calc}।`, `${target} = ${calc}।`),
      ANSWER(String(answer)),
    ],
    quick: minus
      ? L(`Quick: x² - 1 = kx always means x - 1/x = k, and then x³ - 1/x³ = k³ + 3k.`, `शॉर्टकट: x² - 1 = kx का अर्थ सदा x - 1/x = k है, फिर x³ - 1/x³ = k³ + 3k।`, `ਸ਼ਾਰਟਕੱਟ: x² - 1 = kx ਦਾ ਅਰਥ ਸਦਾ x - 1/x = k ਹੈ, ਫਿਰ x³ - 1/x³ = k³ + 3k।`)
      : L(`Quick: x² + 1 = kx always means x + 1/x = k, and then x³ + 1/x³ = k³ - 3k.`, `शॉर्टकट: x² + 1 = kx का अर्थ सदा x + 1/x = k है, फिर x³ + 1/x³ = k³ - 3k।`, `ਸ਼ਾਰਟਕੱਟ: x² + 1 = kx ਦਾ ਅਰਥ ਸਦਾ x + 1/x = k ਹੈ, ਫਿਰ x³ + 1/x³ = k³ - 3k।`),
    watch: L(`Watch out: the 3k term takes the opposite sign to the one in ${base}; using ${minus ? "-" : "+"}3k gives ${wrong}.`,
      `ध्यान दें: 3k का चिह्न ${base} के चिह्न से उल्टा होता है; ${minus ? "-" : "+"}3k लेने पर ${wrong} मिलता है।`,
      `ਧਿਆਨ ਦਿਓ: 3k ਦਾ ਚਿੰਨ੍ਹ ${base} ਦੇ ਚਿੰਨ੍ਹ ਤੋਂ ਉਲਟਾ ਹੁੰਦਾ ਹੈ; ${minus ? "-" : "+"}3k ਲੈਣ ਤੇ ${wrong} ਮਿਲਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(wrong), String(k3), String(minus ? k * k + 2 : k * k - 2), String(minus ? k3 + 3 : k3 - 3)],
  };
}

// ---------- 2. roots of ax² + bx + c = 0 → |α - β| ----------
function quadraticRootDifference(rnd: () => number): Built {
  let a = 1; let r1 = 0; let m = 0; let b = 0; let c = 0;
  do {
    a = pick(rnd, [1, 1, 1, 2, 3]);
    r1 = int(rnd, -6, 7);
    m = a === 1 ? int(rnd, -6, 8) : pick(rnd, [-5, -4, -2, -1, 1, 2, 4, 5, 7]);
    // equation (x - r1)(a x - m) = 0, roots r1 and m/a
    b = -(m + a * r1);
    c = m * r1;
  } while (r1 * a === m || r1 === 0 || m === 0 || b === 0 || (a > 1 && m % a === 0) || Math.abs(r1 * a - m) < 2 * a);
  const D = b * b - 4 * a * c;
  const sq = Math.round(Math.sqrt(D));
  if (sq * sq !== D || D <= 0) throw new Error("check failed");
  const answer = frac(sq, a);
  const direct = Math.abs(r1 - m / a);
  if (Math.abs(direct - sq / a) > 1e-9) throw new Error("check failed");
  const S = frac(-b, a); const P = frac(c, a);
  const sq2 = frac(D, a * a);
  const overA = a === 1 ? "" : `/${a}`;
  const equation = `${poly([a, b, c], ["x²", "x", ""])} = 0`;
  const sumRaw = a === 1 ? (b < 0 ? `-(${b})` : S) : `-${par(b)}/${a}`;
  const sumLine = sumRaw === S ? S : `${sumRaw} = ${S}`;
  const prodLine = a === 1 || `${c}/${a}` === P ? P : `${c}/${a} = ${P}`;
  // (α - β)² = S² - 4P = D/a², shown exactly.
  const fourP = frac(Math.abs(4 * c), a);
  const squareLine = `${parText(S)}² - 4 × ${parText(P)} = ${frac(b * b, a * a)} ${c < 0 ? "+" : "-"} ${fourP} = ${sq2}`;
  return {
    stem: L(`If α and β are the roots of ${equation}, find |α - β|.`, `यदि α और β समीकरण ${equation} के मूल हैं, तो |α - β| का मान ज्ञात कीजिए।`, `ਜੇ α ਅਤੇ β ਸਮੀਕਰਨ ${equation} ਦੇ ਮੂਲ ਹਨ, ਤਾਂ |α - β| ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`Sum of roots: α + β = -b/a = ${sumLine}. Product of roots: αβ = c/a = ${prodLine}.`,
        `मूलों का योग: α + β = -b/a = ${sumLine}। मूलों का गुणनफल: αβ = c/a = ${prodLine}।`,
        `ਮੂਲਾਂ ਦਾ ਜੋੜ: α + β = -b/a = ${sumLine}। ਮੂਲਾਂ ਦਾ ਗੁਣਨਫਲ: αβ = c/a = ${prodLine}।`),
      L(`(α - β)² = (α + β)² - 4αβ = ${squareLine}.`, `(α - β)² = (α + β)² - 4αβ = ${squareLine}।`, `(α - β)² = (α + β)² - 4αβ = ${squareLine}।`),
      L(`|α - β| is the positive square root: √(${sq2}) = ${answer}.`, `|α - β| धनात्मक वर्गमूल है: √(${sq2}) = ${answer}।`, `|α - β| ਧਨਾਤਮਕ ਵਰਗਮੂਲ ਹੈ: √(${sq2}) = ${answer}।`),
      ANSWER(answer),
    ],
    quick: L(`Quick: |α - β| = √(b² - 4ac)${a === 1 ? "" : "/a"} = √(${par(b)}² - 4 × ${a} × ${par(c)})${overA} = √${D}${overA} = ${answer}.`,
      `शॉर्टकट: |α - β| = √(b² - 4ac)${a === 1 ? "" : "/a"} = √(${par(b)}² - 4 × ${a} × ${par(c)})${overA} = √${D}${overA} = ${answer}।`,
      `ਸ਼ਾਰਟਕੱਟ: |α - β| = √(b² - 4ac)${a === 1 ? "" : "/a"} = √(${par(b)}² - 4 × ${a} × ${par(c)})${overA} = √${D}${overA} = ${answer}।`),
    watch: a > 1
      ? L(`Watch out: divide √${D} by a = ${a}; stopping at √${D} = ${sq} is the common slip.`, `ध्यान दें: √${D} को a = ${a} से भाग दें; √${D} = ${sq} पर रुक जाना आम गलती है।`, `ਧਿਆਨ ਦਿਓ: √${D} ਨੂੰ a = ${a} ਨਾਲ ਭਾਗ ਦਿਓ; √${D} = ${sq} ਤੇ ਰੁਕ ਜਾਣਾ ਆਮ ਗਲਤੀ ਹੈ।`)
      : L(`Watch out: (α - β)² = ${sq2} is not the answer; take its square root.`, `ध्यान दें: (α - β)² = ${sq2} उत्तर नहीं है; इसका वर्गमूल लें।`, `ਧਿਆਨ ਦਿਓ: (α - β)² = ${sq2} ਉੱਤਰ ਨਹੀਂ ਹੈ; ਇਸ ਦਾ ਵਰਗਮੂਲ ਲਓ।`),
    answer,
    distractors: [
      a > 1 ? String(sq) : sq2,
      frac(Math.abs(b), a),
      a > 1 ? sq2 : frac(sq + 2, 1),
      frac(sq + a, a),
    ],
  };
}

// ---------- 3. (x + p)/(x - d) = q → |x - m| ----------
function rationalEquationThenAbsoluteValue(rnd: () => number): Built {
  let X = 0; let d = 0; let q = 0; let p = 0; let m = 0;
  do {
    X = int(rnd, -6, 9); d = int(rnd, -5, 6); q = pick(rnd, [2, 3, 4, 5]); m = int(rnd, -6, 8);
    p = (q - 1) * X - q * d;
  } while (X === d || X === 0 || d === 0 || p === 0 || p === -d || m === 0 || m === X || Math.abs(p) > 25);
  const v = X - m;
  const answer = Math.abs(v);
  // second method: substitute X back into the fraction
  if ((X + p) !== q * (X - d)) throw new Error("check failed");
  const qd = q * d;
  const rhs = p + qd;
  const num = shift("x", p); const den = shift("x", -d);
  const lhsMove = q - 1 === 1 ? "x" : `${q - 1}x`;
  const absExpr = `|${shift("x", -m)}|`;
  const absCalc = `|${X} ${signed(-m)}| = |${v}| = ${answer}`;
  return {
    stem: L(`If (${num})/(${den}) = ${q}, find the value of ${absExpr}.`, `यदि (${num})/(${den}) = ${q} है, तो ${absExpr} का मान ज्ञात कीजिए।`, `ਜੇ (${num})/(${den}) = ${q} ਹੈ, ਤਾਂ ${absExpr} ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`The bottom cannot be 0, so x ≠ ${d}.`, `हर 0 नहीं हो सकता, इसलिए x ≠ ${d}।`, `ਹਰ 0 ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ x ≠ ${d}।`),
      L(`Cross-multiply: ${num} = ${q}(${den}) = ${q}x ${signed(-qd)}.`, `वज्रगुणन करें: ${num} = ${q}(${den}) = ${q}x ${signed(-qd)}।`, `ਤਿਰਛੀ ਗੁਣਾ ਕਰੋ: ${num} = ${q}(${den}) = ${q}x ${signed(-qd)}।`),
      L(`Collect x on one side: ${q}x - x = ${p} ${signed(qd)}, so ${lhsMove} = ${rhs} and x = ${X}. Since ${X} ≠ ${d}, it is allowed.`,
        `x को एक ओर लाएँ: ${q}x - x = ${p} ${signed(qd)}, इसलिए ${lhsMove} = ${rhs} और x = ${X}। ${X} ≠ ${d}, इसलिए यह मान्य है।`,
        `x ਨੂੰ ਇੱਕ ਪਾਸੇ ਲਿਆਓ: ${q}x - x = ${p} ${signed(qd)}, ਇਸ ਲਈ ${lhsMove} = ${rhs} ਅਤੇ x = ${X}। ${X} ≠ ${d}, ਇਸ ਲਈ ਇਹ ਮੰਨਣਯੋਗ ਹੈ।`),
      L(`${absExpr} = ${absCalc}.`, `${absExpr} = ${absCalc}।`, `${absExpr} = ${absCalc}।`),
      ANSWER(String(answer)),
    ],
    quick: L(`Quick check: put x = ${X} back: (${X} ${signed(p)})/(${X} ${signed(-d)}) = ${X + p}/${X - d} = ${q}.`,
      `शॉर्टकट जाँच: x = ${X} वापस रखें: (${X} ${signed(p)})/(${X} ${signed(-d)}) = ${X + p}/${X - d} = ${q}।`,
      `ਸ਼ਾਰਟਕੱਟ ਜਾਂਚ: x = ${X} ਵਾਪਸ ਰੱਖੋ: (${X} ${signed(p)})/(${X} ${signed(-d)}) = ${X + p}/${X - d} = ${q}।`),
    watch: v < 0
      ? L(`Watch out: an absolute value is never negative; ${X} ${signed(-m)} = ${v}, so the answer is ${answer}, not ${v}.`,
        `ध्यान दें: निरपेक्ष मान कभी ऋणात्मक नहीं होता; ${X} ${signed(-m)} = ${v}, इसलिए उत्तर ${answer} है, ${v} नहीं।`,
        `ਧਿਆਨ ਦਿਓ: ਨਿਰਪੇਖ ਮਾਨ ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ; ${X} ${signed(-m)} = ${v}, ਇਸ ਲਈ ਉੱਤਰ ${answer} ਹੈ, ${v} ਨਹੀਂ।`)
      : L(`Watch out: multiply the whole bracket by ${q}; writing ${q}x ${signed(-d)} instead of ${q}x ${signed(-qd)} gives a wrong x.`,
        `ध्यान दें: पूरे कोष्ठक को ${q} से गुणा करें; ${q}x ${signed(-qd)} की जगह ${q}x ${signed(-d)} लिखने से x गलत आता है।`,
        `ਧਿਆਨ ਦਿਓ: ਪੂਰੇ ਬਰੈਕਟ ਨੂੰ ${q} ਨਾਲ ਗੁਣਾ ਕਰੋ; ${q}x ${signed(-qd)} ਦੀ ਥਾਂ ${q}x ${signed(-d)} ਲਿਖਣ ਨਾਲ x ਗਲਤ ਆਉਂਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(Math.abs(X + m)), String(Math.abs(d - m)), String(Math.abs(X)), String(answer + q)],
  };
}

// ---------- 4. (x - r) is a factor of P(x); P(x) = (x - r)Q(x) → Q(t) ----------
function factorThenQuotientValue(rnd: () => number): Built {
  let r = 0; let a = 1; let b = 0; let c = 0; let t = 0; let coeffs: number[] = [];
  do {
    r = pick(rnd, [-3, -2, -1, 1, 2, 3, 4]);
    a = pick(rnd, [1, 1, 2]);
    b = int(rnd, -5, 5); c = pick(rnd, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
    t = pick(rnd, [-3, -2, -1, 1, 2, 3, 4]);
    coeffs = [a, b - a * r, c - b * r, -c * r];
  } while (t === r || coeffs.some((v) => Math.abs(v) > 30) || coeffs[1] === 0 || coeffs[2] === 0);
  const [p3, p2, p1, p0] = coeffs as [number, number, number, number];
  // synthetic division by r
  const s1 = p3; const s2 = s1 * r + p2; const s3 = s2 * r + p1; const rem = s3 * r + p0;
  if (s1 !== a || s2 !== b || s3 !== c || rem !== 0) throw new Error("check failed");
  const answer = a * t * t + b * t + c;
  const Pt = p3 * t ** 3 + p2 * t * t + p1 * t + p0;
  // second method: Q(t) = P(t)/(t - r)
  if (Pt !== answer * (t - r)) throw new Error("check failed");
  const P = poly([p3, p2, p1, p0], ["x³", "x²", "x", ""]);
  const Q = poly([a, b, c], ["x²", "x", ""]);
  const factor = shift("x", -r);
  // wrong-sign division (using -r): quotient value at t
  const w1 = p3; const w2 = w1 * -r + p2; const w3 = w2 * -r + p1;
  const wrongQ = w1 * t * t + w2 * t + w3;
  const syn = `${p3}; ${p3} × ${par(r)} ${signed(p2)} = ${s2}; ${s2} × ${par(r)} ${signed(p1)} = ${s3}; ${s3} × ${par(r)} ${signed(p0)} = 0`;
  const qCalc = `${a === 1 ? "" : `${a} × `}${par(t)}² ${b === 0 ? "" : `${signed(b)} × ${par(t)} `}${signed(c)} = ${answer}`;
  return {
    stem: L(`(${factor}) is a factor of P(x) = ${P}. If P(x) = (${factor}) × Q(x), find Q(${t}).`,
      `(${factor}), P(x) = ${P} का एक गुणनखंड है। यदि P(x) = (${factor}) × Q(x) है, तो Q(${t}) का मान ज्ञात कीजिए।`,
      `(${factor}), P(x) = ${P} ਦਾ ਇੱਕ ਗੁਣਨਖੰਡ ਹੈ। ਜੇ P(x) = (${factor}) × Q(x) ਹੈ, ਤਾਂ Q(${t}) ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।`),
    steps: [
      L(`Divide P(x) by (${factor}) using synthetic division with ${r} and the coefficients ${p3}, ${p2}, ${p1}, ${p0}.`,
        `P(x) को (${factor}) से संश्लेषित विभाजन द्वारा भाग दें: संख्या ${r} और गुणांक ${p3}, ${p2}, ${p1}, ${p0}।`,
        `P(x) ਨੂੰ (${factor}) ਨਾਲ ਸੰਸ਼ਲੇਸ਼ਿਤ ਵੰਡ ਰਾਹੀਂ ਭਾਗ ਦਿਓ: ਸੰਖਿਆ ${r} ਅਤੇ ਗੁਣਾਂਕ ${p3}, ${p2}, ${p1}, ${p0}।`),
      L(`Bring down ${syn}. The last value is the remainder 0, as expected for a factor.`,
        `क्रम से: ${syn}। अंतिम मान शेषफल 0 है, जैसा गुणनखंड के लिए होना चाहिए।`,
        `ਕ੍ਰਮ ਨਾਲ: ${syn}। ਆਖਰੀ ਮਾਨ ਬਾਕੀ 0 ਹੈ, ਜਿਵੇਂ ਗੁਣਨਖੰਡ ਲਈ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
      L(`So Q(x) = ${Q}.`, `इसलिए Q(x) = ${Q}।`, `ਇਸ ਲਈ Q(x) = ${Q}।`),
      L(`Q(${t}) = ${qCalc}.`, `Q(${t}) = ${qCalc}।`, `Q(${t}) = ${qCalc}।`),
      ANSWER(String(answer)),
    ],
    quick: L(`Quick: no division needed. Q(${t}) = P(${t})/(${t} ${signed(-r)}) = ${par(Pt)}/${par(t - r)} = ${answer}.`,
      `शॉर्टकट: भाग की ज़रूरत नहीं। Q(${t}) = P(${t})/(${t} ${signed(-r)}) = ${par(Pt)}/${par(t - r)} = ${answer}।`,
      `ਸ਼ਾਰਟਕੱਟ: ਭਾਗ ਦੀ ਲੋੜ ਨਹੀਂ। Q(${t}) = P(${t})/(${t} ${signed(-r)}) = ${par(Pt)}/${par(t - r)} = ${answer}।`),
    watch: L(`Watch out: Q(${t}) is not P(${t}) = ${Pt}; and dividing with ${-r} instead of ${r} gives ${wrongQ}.`,
      `ध्यान दें: Q(${t}) और P(${t}) = ${Pt} अलग हैं; और ${r} की जगह ${-r} से भाग देने पर ${wrongQ} मिलता है।`,
      `ਧਿਆਨ ਦਿਓ: Q(${t}) ਅਤੇ P(${t}) = ${Pt} ਵੱਖਰੇ ਹਨ; ਅਤੇ ${r} ਦੀ ਥਾਂ ${-r} ਨਾਲ ਭਾਗ ਦੇਣ ਤੇ ${wrongQ} ਮਿਲਦਾ ਹੈ।`),
    answer: String(answer),
    distractors: [String(Pt), String(wrongQ), String(a * t * t - b * t + c), String(-answer)],
  };
}

// ---------- 5. I. a1x + b1y = c1  II. a2x + b2y = c2 → compare x, y ----------
function linearSystemComparison(rnd: () => number): Built {
  let a1 = 0; let b1 = 0; let a2 = 0; let b2 = 0; let X = 0; let Y = 0; let det = 0;
  do {
    a1 = int(rnd, 1, 6); b1 = int(rnd, 1, 6); a2 = int(rnd, 1, 6); b2 = int(rnd, 1, 6);
    X = int(rnd, 1, 9); Y = rnd() < 0.1 ? X : int(rnd, 1, 9);
    det = a1 * b2 - a2 * b1;
  } while (det === 0 || a1 === a2 || (a1 === b1 && a2 === b2));
  const c1 = a1 * X + b1 * Y; const c2 = a2 * X + b2 * Y;
  // second method: Cramer's rule
  const xs = (c1 * b2 - c2 * b1) / det; const ys = (a1 * c2 - a2 * c1) / det;
  if (xs !== X || ys !== Y) throw new Error("check failed");
  const relation: Relation = X > Y ? "GT" : X < Y ? "LT" : "EQ_OR_NONE";
  const eq = (a: number, b: number, c: number) => `${coef(a, "x")} + ${coef(b, "y")} = ${c}`;
  const I = eq(a1, b1, c1); const II = eq(a2, b2, c2);
  const yCoef = b1 * a2 - a1 * b2; const yRhs = c1 * a2 - c2 * a1;
  const rel = RELATION_TEXT[relation];
  const comparison = relation === "EQ_OR_NONE"
    ? L(`x = ${X} and y = ${Y}, so x = y. Answer: ${rel.en}.`, `x = ${X} और y = ${Y}, इसलिए x = y। उत्तर: ${rel.hi}।`, `x = ${X} ਅਤੇ y = ${Y}, ਇਸ ਲਈ x = y। ਉੱਤਰ: ${rel.pa}।`)
    : L(`x = ${X} and y = ${Y}, so ${rel.en}. Answer: ${rel.en}.`, `x = ${X} और y = ${Y}, इसलिए ${rel.hi}। उत्तर: ${rel.hi}।`, `x = ${X} ਅਤੇ y = ${Y}, ਇਸ ਲਈ ${rel.pa}। ਉੱਤਰ: ${rel.pa}।`);
  const scaled1 = `${a1 * a2}x + ${coef(b1 * a2, "y")} = ${c1 * a2}`;
  const scaled2 = `${a1 * a2}x + ${coef(a1 * b2, "y")} = ${c2 * a1}`;
  return {
    stem: L(`Solve both equations and compare x and y. I. ${I}  II. ${II}`, `दोनों समीकरण हल करके x और y की तुलना कीजिए। I. ${I}  II. ${II}`, `ਦੋਵੇਂ ਸਮੀਕਰਨ ਹੱਲ ਕਰਕੇ x ਅਤੇ y ਦੀ ਤੁਲਨਾ ਕਰੋ। I. ${I}  II. ${II}`),
    steps: [
      L(`Make the x terms equal: ${a2 === 1 ? `keep I as ${scaled1}` : `I × ${a2} gives ${scaled1}`}; ${a1 === 1 ? `keep II as ${scaled2}` : `II × ${a1} gives ${scaled2}`}.`,
        `x वाले पद बराबर करें: ${a2 === 1 ? `I को ${scaled1} ही रहने दें` : `I × ${a2} से ${scaled1}`}; ${a1 === 1 ? `II को ${scaled2} ही रहने दें` : `II × ${a1} से ${scaled2}`}।`,
        `x ਵਾਲੇ ਪਦ ਬਰਾਬਰ ਕਰੋ: ${a2 === 1 ? `I ਨੂੰ ${scaled1} ਹੀ ਰਹਿਣ ਦਿਓ` : `I × ${a2} ਨਾਲ ${scaled1}`}; ${a1 === 1 ? `II ਨੂੰ ${scaled2} ਹੀ ਰਹਿਣ ਦਿਓ` : `II × ${a1} ਨਾਲ ${scaled2}`}।`),
      L(`Subtract: ${coef(yCoef, "y")} = ${yRhs}, so y = ${Y}.`, `घटाएँ: ${coef(yCoef, "y")} = ${yRhs}, इसलिए y = ${Y}।`, `ਘਟਾਓ: ${coef(yCoef, "y")} = ${yRhs}, ਇਸ ਲਈ y = ${Y}।`),
      L(`Put y = ${Y} in I: ${coef(a1, "x")} + ${b1 === 1 ? Y : `${b1} × ${Y}`} = ${c1}, so ${a1 === 1 ? `x = ${X}` : `${a1}x = ${c1 - b1 * Y} and x = ${X}`}.`,
        `y = ${Y} को I में रखें: ${coef(a1, "x")} + ${b1 === 1 ? Y : `${b1} × ${Y}`} = ${c1}, इसलिए ${a1 === 1 ? `x = ${X}` : `${a1}x = ${c1 - b1 * Y} और x = ${X}`}।`,
        `y = ${Y} ਨੂੰ I ਵਿੱਚ ਰੱਖੋ: ${coef(a1, "x")} + ${b1 === 1 ? Y : `${b1} × ${Y}`} = ${c1}, ਇਸ ਲਈ ${a1 === 1 ? `x = ${X}` : `${a1}x = ${c1 - b1 * Y} ਅਤੇ x = ${X}`}।`),
      comparison,
    ],
    quick: L(`Quick check in II: ${a2 === 1 ? X : `${a2} × ${X}`} + ${b2 === 1 ? Y : `${b2} × ${Y}`} = ${c2}. Both equations give one exact pair, so the relation is exact.`,
      `शॉर्टकट जाँच II में: ${a2 === 1 ? X : `${a2} × ${X}`} + ${b2 === 1 ? Y : `${b2} × ${Y}`} = ${c2}। दोनों समीकरण एक ही निश्चित जोड़ी देते हैं, इसलिए संबंध निश्चित है।`,
      `ਸ਼ਾਰਟਕੱਟ ਜਾਂਚ II ਵਿੱਚ: ${a2 === 1 ? X : `${a2} × ${X}`} + ${b2 === 1 ? Y : `${b2} × ${Y}`} = ${c2}। ਦੋਵੇਂ ਸਮੀਕਰਨ ਇੱਕੋ ਨਿਸ਼ਚਿਤ ਜੋੜੀ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਸੰਬੰਧ ਨਿਸ਼ਚਿਤ ਹੈ।`),
    watch: L("Watch out: compare the solved values of x and y, not their coefficients; ≥ or ≤ is never the answer when there is one exact pair.",
      "ध्यान दें: x और y के हल किए गए मानों की तुलना करें, गुणांकों की नहीं; एक ही निश्चित जोड़ी होने पर ≥ या ≤ कभी उत्तर नहीं होता।",
      "ਧਿਆਨ ਦਿਓ: x ਅਤੇ y ਦੇ ਹੱਲ ਕੀਤੇ ਮਾਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ, ਗੁਣਾਂਕਾਂ ਦੀ ਨਹੀਂ; ਇੱਕੋ ਨਿਸ਼ਚਿਤ ਜੋੜੀ ਹੋਣ ਤੇ ≥ ਜਾਂ ≤ ਕਦੇ ਉੱਤਰ ਨਹੀਂ ਹੁੰਦਾ।"),
    answer: relation,
    distractors: [],
    relation,
  };
}

const BUILDERS: Record<Cp015Mode, (rnd: () => number) => Built> = {
  equationToReciprocalCube,
  quadraticRootDifference,
  rationalEquationThenAbsoluteValue,
  factorThenQuotientValue,
  linearSystemComparison,
};

export interface AlgebraCp015Question {
  readonly questionId: string;
  readonly packageId: "ALGEBRA";
  readonly canonicalProblemId: typeof ALGEBRA_CP015_ID;
  readonly cpId: typeof ALGEBRA_CP015_ID;
  readonly qlId: string;
  readonly mode: Cp015Mode;
  readonly language: Cp015Language;
  readonly difficultyBand: Cp015Difficulty;
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly answer: string;
  readonly steps: readonly string[];
  readonly release: typeof ALGEBRA_CP015_RELEASE;
}

function shuffle<T>(rnd: () => number, items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  return out;
}

export function generateAlgebraCp015Question(input: { qlId: string; language?: Cp015Language; seed: string; optionCount?: 4 | 5 }): AlgebraCp015Question {
  const entry = ALGEBRA_CP015_ENTRIES.find((item) => item.qlId === input.qlId.toUpperCase());
  if (!entry) throw new Error(`${input.qlId} is not an ALG-CP-015 question`);
  const language = input.language ?? "en";
  // Data are drawn once per seed so all three languages show the same question.
  const built = BUILDERS[entry.mode](prng(`${ALGEBRA_CP015_RELEASE}|${entry.qlId}|${input.seed}`));
  const rnd = prng(`${ALGEBRA_CP015_RELEASE}|options|${entry.qlId}|${input.seed}`);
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
    const den = built.answer.includes("/") ? Number(built.answer.split("/")[1]) : 1;
    const base = Number(built.answer.split("/")[0]);
    for (let step = 1; wrong.length < count; step += 1) {
      for (const delta of [step, -step]) {
        const candidate = frac(base + delta * den, den);
        if (wrong.length < count && !seen.has(candidate)) { seen.add(candidate); wrong.push(candidate); }
      }
    }
    options = shuffle(rnd, [built.answer, ...wrong]);
    answerText = built.answer;
  }
  const steps = [...built.steps.map((step) => step[language]), built.quick[language], built.watch[language]];
  const correctIndex = options.indexOf(answerText);
  if (correctIndex < 0 || new Set(options).size !== options.length) throw new Error(`${entry.qlId}: option build failed`);
  return Object.freeze({
    questionId: `ALG-CP015-${hash(`${entry.qlId}|${input.seed}|${language}`).toString(16).padStart(8, "0")}`,
    packageId: "ALGEBRA",
    canonicalProblemId: ALGEBRA_CP015_ID,
    cpId: ALGEBRA_CP015_ID,
    qlId: entry.qlId,
    mode: entry.mode,
    language,
    difficultyBand: entry.difficulty,
    stem: built.stem[language],
    options: Object.freeze(options),
    correctIndex,
    answer: answerText,
    steps: Object.freeze(steps),
    release: ALGEBRA_CP015_RELEASE,
  });
}

export function generateAlgebraCp015Batch(input: { qlId?: string; language?: Cp015Language; seed: string; count: number; optionCount?: 4 | 5; difficulty?: Cp015Difficulty }) {
  const entries = ALGEBRA_CP015_ENTRIES.filter((entry) =>
    (!input.qlId || entry.qlId === input.qlId.toUpperCase()) && (!input.difficulty || entry.difficulty === input.difficulty));
  if (!entries.length) throw new Error(`No ALG-CP-015 question matched ${[input.qlId, input.difficulty].filter(Boolean).join(" ")}`);
  const count = Math.max(1, Math.min(Math.floor(input.count), 50));
  return Array.from({ length: count }, (_unused, index) => generateAlgebraCp015Question({
    qlId: entries[index % entries.length]!.qlId,
    language: input.language,
    seed: `${input.seed}:${index}`,
    optionCount: input.optionCount,
  }));
}
