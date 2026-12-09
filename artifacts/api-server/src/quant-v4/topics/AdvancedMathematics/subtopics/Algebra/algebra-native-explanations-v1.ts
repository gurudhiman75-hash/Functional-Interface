// Native en/hi/pa step explanations for the Algebra question types whose
// frozen Hindi/Punjabi text was a word-for-word swap of one English paragraph
// (ALG pack 2). Each builder reads the numbers from the question itself,
// re-derives the answer, and returns null unless it reproduces the frozen
// answer, so the caller keeps the source text on any mismatch. Where the
// Hindi/Punjabi stem itself was word-swapped, a native stem is rebuilt from
// the same mathematical text.

import { buildNativeAlgebraExplanationV2, ALGEBRA_NATIVE_EXPLANATION_V2_PROTOTYPES } from "./algebra-native-explanations-v2";

export type NativeLanguage = "en" | "hi" | "pa";

export const ALGEBRA_NATIVE_EXPLANATIONS_V1_AUTHORITY =
  "ALGEBRA-NATIVE-STEP-EXPLANATIONS-V1-SELF-CHECKED" as const;

type Built = { steps: string[]; stem?: string };

function t(language: NativeLanguage, en: string, hi: string, pa: string): string {
  return language === "hi" ? hi : language === "pa" ? pa : en;
}

// ---------- small exact-arithmetic helpers ----------
type Q = { n: number; d: number };
function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
function q(n: number, d = 1): Q {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
function qText(value: Q): string {
  return value.d === 1 ? String(value.n) : `${value.n}/${value.d}`;
}
function qEq(a: Q, b: Q): boolean {
  return a.n === b.n && a.d === b.d;
}
function par(value: number): string {
  return value < 0 ? `(${value})` : String(value);
}
function canonicalQ(answer: any): Q | null {
  const source = answer && answer.numerator !== undefined ? answer : answer?.value;
  if (!source || source.numerator === undefined) return null;
  const n = Number(source.numerator);
  const d = Number(source.denominator);
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) return null;
  return q(n, d);
}
function num(text: string | undefined): number | null {
  if (text === undefined) return null;
  const value = Number(text.replace(/\s+/g, ""));
  return Number.isFinite(value) ? value : null;
}

// "x - 12" -> {a: 1, b: -12}; "-6x + 1" -> {a: -6, b: 1}; "x" -> {a: 1, b: 0}
function parseLinear(text: string, variable = "x"): { a: number; b: number } | null {
  const compact = text.replace(/\s+/g, "");
  const match = compact.match(new RegExp(`^([+-]?\\d*)${variable}(?:([+-]\\d+))?$`));
  if (!match) return null;
  const coefficient = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number(match[1]);
  return { a: coefficient, b: match[2] ? Number(match[2]) : 0 };
}
function linearText(a: number, b: number, variable = "x"): string {
  const lead = a === 1 ? variable : a === -1 ? `-${variable}` : `${a}${variable}`;
  if (b === 0) return lead;
  return `${lead} ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
}

// "x² - 11x + 28 = 0", "1x² + -8x + 16 = 0", "3y² - 24y + 48 = 0", "y² + y - 2 = 0"
function parseQuadratic(text: string, variable: string): { a: number; b: number; c: number } | null {
  const compact = text.replace(/\s+/g, "").replace(/\+-/g, "-").replace(/-\+/g, "-");
  const match = compact.match(new RegExp(`^([+-]?\\d*)${variable}²(?:([+-]\\d*)${variable}(?!²))?(?:([+-]\\d+))?=0$`));
  if (!match) return null;
  const coefficient = (raw: string | undefined, fallback: number) =>
    raw === undefined ? fallback : raw === "" || raw === "+" ? 1 : raw === "-" ? -1 : Number(raw);
  return { a: coefficient(match[1], 1), b: match[2] === undefined ? 0 : coefficient(match[2], 0), c: match[3] ? Number(match[3]) : 0 };
}
function quadraticText(a: number, b: number, c: number, variable: string): string {
  const lead = a === 1 ? `${variable}²` : a === -1 ? `-${variable}²` : `${a}${variable}²`;
  const mid = b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}${variable}`;
  const tail = c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
  return `${lead}${mid}${tail} = 0`;
}
function factorOf(root: number, variable: string): string {
  return root === 0 ? variable : `(${variable} ${root < 0 ? "+" : "-"} ${Math.abs(root)})`;
}

// ---------- CP-001-006: is 1/(linear) defined at x = k? ----------
function undefinedSubstitution(stem: string, answer: any, language: NativeLanguage): Built | null {
  const x0 = num(stem.match(/x = (-?\d+)/)?.[1]);
  const denominatorText = stem.match(/1\/\(([^)]+)\)/)?.[1];
  const linear = denominatorText ? parseLinear(denominatorText) : null;
  if (x0 === null || !linear || answer?.kind !== "BOOLEAN") return null;
  const value = linear.a * x0 + linear.b;
  const defined = value !== 0;
  if (defined !== Boolean(answer.value)) return null;
  const substituted = `${linear.a === 1 ? "" : linear.a === -1 ? "-" : linear.a}${linear.a === 1 || linear.a === -1 ? par(x0) : `(${x0})`}${linear.b === 0 ? "" : ` ${linear.b < 0 ? "-" : "+"} ${Math.abs(linear.b)}`}`;
  const fraction = `1/(${denominatorText})`;
  return {
    stem: language === "en" ? undefined : t(language, "", `क्या x = ${x0} पर ${fraction} परिभाषित है?`, `ਕੀ x = ${x0} ਤੇ ${fraction} ਪਰਿਭਾਸ਼ਿਤ ਹੈ?`),
    steps: [
      t(language, "A fraction is defined only when its denominator is not 0.", "कोई भिन्न तभी परिभाषित होती है जब उसका हर 0 न हो।", "ਕੋਈ ਭਿੰਨ ਤਦੇ ਪਰਿਭਾਸ਼ਿਤ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਉਸ ਦਾ ਹਰ 0 ਨਾ ਹੋਵੇ।"),
      t(language, `Put x = ${x0} in the denominator: ${substituted} = ${value}.`, `हर में x = ${x0} रखें: ${substituted} = ${value}।`, `ਹਰ ਵਿੱਚ x = ${x0} ਰੱਖੋ: ${substituted} = ${value}।`),
      defined
        ? t(language, `The denominator is ${value}, not 0, so ${fraction} is defined at x = ${x0}. Answer: Yes.`, `हर ${value} है, 0 नहीं, इसलिए x = ${x0} पर ${fraction} परिभाषित है। उत्तर: हाँ।`, `ਹਰ ${value} ਹੈ, 0 ਨਹੀਂ, ਇਸ ਲਈ x = ${x0} ਤੇ ${fraction} ਪਰਿਭਾਸ਼ਿਤ ਹੈ। ਉੱਤਰ: ਹਾਂ।`)
        : t(language, `The denominator becomes 0, and division by 0 is not allowed, so ${fraction} is not defined at x = ${x0}. Answer: No.`, `हर 0 हो जाता है और 0 से भाग नहीं हो सकता, इसलिए x = ${x0} पर ${fraction} परिभाषित नहीं है। उत्तर: नहीं।`, `ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ ਅਤੇ 0 ਨਾਲ ਭਾਗ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ x = ${x0} ਤੇ ${fraction} ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਹੈ। ਉੱਤਰ: ਨਹੀਂ।`),
    ],
  };
}

// ---------- CP-002-003 / 006 / 007: x ± 1/x ----------
function reciprocalSquare(stem: string, answer: any, language: NativeLanguage, sign: "+" | "-"): Built | null {
  const k = num(stem.match(sign === "+" ? /x \+ 1\/x = (-?\d+)/ : /x - 1\/x = (-?\d+)/)?.[1]);
  const expected = canonicalQ(answer);
  if (k === null || !expected) return null;
  const square = k * k;
  const result = sign === "+" ? square - 2 : square + 2;
  if (!qEq(q(result), expected)) return null;
  const middle = sign === "+" ? "+ 2" : "- 2";
  return {
    steps: [
      t(language, `Given: x ${sign} 1/x = ${k}. Required: x² + 1/x².`, `दिया है: x ${sign} 1/x = ${k}। ज्ञात करना है: x² + 1/x²।`, `ਦਿੱਤਾ ਹੈ: x ${sign} 1/x = ${k}। ਪਤਾ ਕਰਨਾ ਹੈ: x² + 1/x²।`),
      t(language, `Square both sides: (x ${sign} 1/x)² = x² ${middle} + 1/x², because the middle term is 2 × x × 1/x = 2.`, `दोनों पक्षों का वर्ग करें: (x ${sign} 1/x)² = x² ${middle} + 1/x², क्योंकि बीच का पद 2 × x × 1/x = 2 है।`, `ਦੋਵੇਂ ਪਾਸਿਆਂ ਦਾ ਵਰਗ ਕਰੋ: (x ${sign} 1/x)² = x² ${middle} + 1/x², ਕਿਉਂਕਿ ਵਿਚਕਾਰਲਾ ਪਦ 2 × x × 1/x = 2 ਹੈ।`),
      t(language, `The left side is ${par(k)}² = ${square}, so x² + 1/x² ${middle} = ${square}.`, `बायाँ पक्ष ${par(k)}² = ${square} है, इसलिए x² + 1/x² ${middle} = ${square}।`, `ਖੱਬਾ ਪਾਸਾ ${par(k)}² = ${square} ਹੈ, ਇਸ ਲਈ x² + 1/x² ${middle} = ${square}।`),
      sign === "+"
        ? t(language, `Subtract 2: x² + 1/x² = ${square} - 2 = ${result}.`, `2 घटाएँ: x² + 1/x² = ${square} - 2 = ${result}।`, `2 ਘਟਾਓ: x² + 1/x² = ${square} - 2 = ${result}।`)
        : t(language, `Add 2: x² + 1/x² = ${square} + 2 = ${result}.`, `2 जोड़ें: x² + 1/x² = ${square} + 2 = ${result}।`, `2 ਜੋੜੋ: x² + 1/x² = ${square} + 2 = ${result}।`),
      t(
        language,
        `Shortcut: x² + 1/x² = (x ${sign} 1/x)² ${sign === "+" ? "- 2" : "+ 2"}. Watch out: with x ${sign} 1/x the 2 is ${sign === "+" ? "subtracted" : "added"}, not ${sign === "+" ? "added" : "subtracted"}.`,
        `शॉर्टकट: x² + 1/x² = (x ${sign} 1/x)² ${sign === "+" ? "- 2" : "+ 2"}। ध्यान दें: x ${sign} 1/x में 2 ${sign === "+" ? "घटता" : "जुड़ता"} है।`,
        `ਸ਼ਾਰਟਕੱਟ: x² + 1/x² = (x ${sign} 1/x)² ${sign === "+" ? "- 2" : "+ 2"}। ਧਿਆਨ ਦਿਓ: x ${sign} 1/x ਵਿੱਚ 2 ${sign === "+" ? "ਘਟਦਾ" : "ਜੁੜਦਾ"} ਹੈ।`,
      ),
    ],
  };
}

function reciprocalCubeMinus(stem: string, answer: any, language: NativeLanguage): Built | null {
  const k = num(stem.match(/x - 1\/x = (-?\d+)/)?.[1]);
  const expected = canonicalQ(answer);
  if (k === null || !expected) return null;
  const cube = k * k * k;
  const result = cube + 3 * k;
  if (!qEq(q(result), expected)) return null;
  return {
    steps: [
      t(language, `Given: x - 1/x = ${k}. Required: x³ - 1/x³.`, `दिया है: x - 1/x = ${k}। ज्ञात करना है: x³ - 1/x³।`, `ਦਿੱਤਾ ਹੈ: x - 1/x = ${k}। ਪਤਾ ਕਰਨਾ ਹੈ: x³ - 1/x³।`),
      t(language, "Use a³ - b³ = (a - b)³ + 3ab(a - b) with a = x and b = 1/x. Here ab = x × 1/x = 1.", "a³ - b³ = (a - b)³ + 3ab(a - b) लें, जहाँ a = x और b = 1/x। यहाँ ab = x × 1/x = 1।", "a³ - b³ = (a - b)³ + 3ab(a - b) ਲਓ, ਜਿੱਥੇ a = x ਅਤੇ b = 1/x। ਇੱਥੇ ab = x × 1/x = 1।"),
      t(language, "So x³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x).", "इसलिए x³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x)।", "ਇਸ ਲਈ x³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x)।"),
      t(language, `Put x - 1/x = ${k}: ${par(k)}³ + 3 × ${par(k)} = ${cube} ${3 * k < 0 ? "-" : "+"} ${Math.abs(3 * k)} = ${result}.`, `x - 1/x = ${k} रखें: ${par(k)}³ + 3 × ${par(k)} = ${cube} ${3 * k < 0 ? "-" : "+"} ${Math.abs(3 * k)} = ${result}।`, `x - 1/x = ${k} ਰੱਖੋ: ${par(k)}³ + 3 × ${par(k)} = ${cube} ${3 * k < 0 ? "-" : "+"} ${Math.abs(3 * k)} = ${result}।`),
      t(language, "Watch out: for x - 1/x the 3(x - 1/x) term is added; for x + 1/x it is subtracted.", "ध्यान दें: x - 1/x में 3(x - 1/x) जोड़ा जाता है; x + 1/x में 3(x + 1/x) घटाया जाता है।", "ਧਿਆਨ ਦਿਓ: x - 1/x ਵਿੱਚ 3(x - 1/x) ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ; x + 1/x ਵਿੱਚ 3(x + 1/x) ਘਟਾਇਆ ਜਾਂਦਾ ਹੈ।"),
    ],
  };
}

// ---------- CP-003-004: a + b + c = 0, find ab + bc + ca ----------
function pairwiseWhenSumZero(stem: string, answer: any, language: NativeLanguage): Built | null {
  const squares = num(stem.match(/a² \+ b² \+ c² = (-?\d+)/)?.[1]);
  const expected = canonicalQ(answer);
  if (squares === null || !expected || !/a \+ b \+ c = 0/.test(stem)) return null;
  const result = q(-squares, 2);
  if (!qEq(result, expected)) return null;
  return {
    steps: [
      t(language, `Given: a + b + c = 0 and a² + b² + c² = ${squares}. Required: ab + bc + ca.`, `दिया है: a + b + c = 0 और a² + b² + c² = ${squares}। ज्ञात करना है: ab + bc + ca।`, `ਦਿੱਤਾ ਹੈ: a + b + c = 0 ਅਤੇ a² + b² + c² = ${squares}। ਪਤਾ ਕਰਨਾ ਹੈ: ab + bc + ca।`),
      t(language, "Use (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).", "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca) का उपयोग करें।", "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca) ਵਰਤੋ।"),
      t(language, `The left side is 0² = 0, so 0 = ${squares} + 2(ab + bc + ca).`, `बायाँ पक्ष 0² = 0 है, इसलिए 0 = ${squares} + 2(ab + bc + ca)।`, `ਖੱਬਾ ਪਾਸਾ 0² = 0 ਹੈ, ਇਸ ਲਈ 0 = ${squares} + 2(ab + bc + ca)।`),
      t(language, `So 2(ab + bc + ca) = -${squares}, and ab + bc + ca = -${squares}/2 = ${qText(result)}.`, `इसलिए 2(ab + bc + ca) = -${squares}, और ab + bc + ca = -${squares}/2 = ${qText(result)}।`, `ਇਸ ਲਈ 2(ab + bc + ca) = -${squares}, ਅਤੇ ab + bc + ca = -${squares}/2 = ${qText(result)}।`),
      t(language, "Shortcut: when a + b + c = 0, ab + bc + ca is minus half of a² + b² + c².", "शॉर्टकट: जब a + b + c = 0 हो, तो ab + bc + ca, a² + b² + c² के आधे का ऋणात्मक होता है।", "ਸ਼ਾਰਟਕੱਟ: ਜਦੋਂ a + b + c = 0 ਹੋਵੇ, ਤਾਂ ab + bc + ca, a² + b² + c² ਦੇ ਅੱਧੇ ਦਾ ਰਿਣਾਤਮਕ ਹੁੰਦਾ ਹੈ।"),
    ],
  };
}

// ---------- CP-003-006: a + m²/b = m, b + m²/c = m -> c + m²/a = m ----------
function cyclicReciprocal(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/a \+ (\d+)\/b = (-?\d+)/);
  const second = stem.match(/b \+ (\d+)\/c = (-?\d+)/);
  const expected = canonicalQ(answer);
  if (!match || !second || !expected) return null;
  const N = Number(match[1]);
  const m = Number(match[2]);
  if (Number(second[1]) !== N || Number(second[2]) !== m || m * m !== N || !qEq(q(m), expected)) return null;
  return {
    steps: [
      t(language, `Notice that ${N} = ${m}², the square of the right side ${m}.`, `ध्यान दें कि ${N} = ${m}² है, यानी दाएँ पक्ष ${m} का वर्ग।`, `ਧਿਆਨ ਦਿਓ ਕਿ ${N} = ${m}² ਹੈ, ਯਾਨੀ ਸੱਜੇ ਪਾਸੇ ${m} ਦਾ ਵਰਗ।`),
      t(language, `From b + ${N}/c = ${m}: ${N}/c = ${m} - b, so c = ${N}/(${m} - b).`, `b + ${N}/c = ${m} से: ${N}/c = ${m} - b, इसलिए c = ${N}/(${m} - b)।`, `b + ${N}/c = ${m} ਤੋਂ: ${N}/c = ${m} - b, ਇਸ ਲਈ c = ${N}/(${m} - b)।`),
      t(language, `From a + ${N}/b = ${m}: a = (${m}b - ${N})/b = ${m}(b - ${m})/b, so ${N}/a = ${m}b/(b - ${m}).`, `a + ${N}/b = ${m} से: a = (${m}b - ${N})/b = ${m}(b - ${m})/b, इसलिए ${N}/a = ${m}b/(b - ${m})।`, `a + ${N}/b = ${m} ਤੋਂ: a = (${m}b - ${N})/b = ${m}(b - ${m})/b, ਇਸ ਲਈ ${N}/a = ${m}b/(b - ${m})।`),
      t(language, `Add: c + ${N}/a = ${N}/(${m} - b) - ${m}b/(${m} - b) = ${m}(${m} - b)/(${m} - b) = ${m}.`, `जोड़ें: c + ${N}/a = ${N}/(${m} - b) - ${m}b/(${m} - b) = ${m}(${m} - b)/(${m} - b) = ${m}।`, `ਜੋੜੋ: c + ${N}/a = ${N}/(${m} - b) - ${m}b/(${m} - b) = ${m}(${m} - b)/(${m} - b) = ${m}।`),
      t(language, `So the same pattern repeats: c + ${N}/a = ${m}.`, `इसलिए वही पैटर्न दोहराता है: c + ${N}/a = ${m}।`, `ਇਸ ਲਈ ਉਹੀ ਪੈਟਰਨ ਦੁਹਰਾਉਂਦਾ ਹੈ: c + ${N}/a = ${m}।`),
    ],
  };
}

// ---------- CP-004-002 / 003: special-product factorisation ----------
function intSqrt(value: number): number | null {
  if (value < 0) return null;
  const root = Math.round(Math.sqrt(value));
  return root * root === value ? root : null;
}
function termX(coefficient: number): string {
  return coefficient === 1 ? "x" : `${coefficient}x`;
}
function differenceOfSquares(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/(\d*)x² - (\d+)/);
  if (!match || typeof answer !== "string") return null;
  const A = match[1] ? Number(match[1]) : 1;
  const B = Number(match[2]);
  const p = intSqrt(A);
  const r = intSqrt(B);
  if (!p || !r) return null;
  const result = `(${termX(p)} - ${r})(${termX(p)} + ${r})`;
  if (result !== answer) return null;
  const expr = `${A === 1 ? "" : A}x² - ${B}`;
  return {
    steps: [
      t(language, `${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})² and ${B} = ${r}², so ${expr} is a difference of two squares.`, `${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})² और ${B} = ${r}², इसलिए ${expr} दो वर्गों का अंतर है।`, `${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})² ਅਤੇ ${B} = ${r}², ਇਸ ਲਈ ${expr} ਦੋ ਵਰਗਾਂ ਦਾ ਅੰਤਰ ਹੈ।`),
      t(language, `Use A² - B² = (A - B)(A + B) with A = ${termX(p)} and B = ${r}.`, `A² - B² = (A - B)(A + B) लें, जहाँ A = ${termX(p)} और B = ${r}।`, `A² - B² = (A - B)(A + B) ਲਓ, ਜਿੱਥੇ A = ${termX(p)} ਅਤੇ B = ${r}।`),
      t(language, `So ${expr} = ${result}.`, `इसलिए ${expr} = ${result}।`, `ਇਸ ਲਈ ${expr} = ${result}।`),
      t(language, `Check: multiplying gives (${termX(p)})² - ${r}² = ${expr}; the middle terms cancel.`, `जाँच: गुणा करने पर (${termX(p)})² - ${r}² = ${expr} मिलता है; बीच के पद कट जाते हैं।`, `ਜਾਂਚ: ਗੁਣਾ ਕਰਨ ਤੇ (${termX(p)})² - ${r}² = ${expr} ਮਿਲਦਾ ਹੈ; ਵਿਚਕਾਰਲੇ ਪਦ ਕੱਟ ਜਾਂਦੇ ਹਨ।`),
    ],
    stem: language === "en" ? undefined : t(language, "", `${expr} का पूर्ण गुणनखंड कीजिए।`, `${expr} ਦੇ ਪੂਰੇ ਗੁਣਨਖੰਡ ਕਰੋ।`),
  };
}
function perfectSquare(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/(\d*)x² ([+-]) (\d*)x \+ (\d+)/);
  if (!match || typeof answer !== "string") return null;
  const A = match[1] ? Number(match[1]) : 1;
  const sign = match[2] as "+" | "-";
  const M = match[3] ? Number(match[3]) : 1;
  const C = Number(match[4]);
  const p = intSqrt(A);
  const r = intSqrt(C);
  if (!p || !r || 2 * p * r !== M) return null;
  const result = `(${termX(p)} ${sign} ${r})²`;
  if (result !== answer) return null;
  const expr = `${A === 1 ? "" : A}x² ${sign} ${M === 1 ? "" : M}x + ${C}`;
  const identity = sign === "+" ? "A² + 2AB + B² = (A + B)²" : "A² - 2AB + B² = (A - B)²";
  return {
    stem: language === "en" ? undefined : t(language, "", `${expr} का गुणनखंड कीजिए।`, `${expr} ਦੇ ਗੁਣਨਖੰਡ ਕਰੋ।`),
    steps: [
      t(language, `First term: ${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})². Last term: ${C} = ${r}².`, `पहला पद: ${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})²। अंतिम पद: ${C} = ${r}²।`, `ਪਹਿਲਾ ਪਦ: ${A === 1 ? "x²" : `${A}x²`} = (${termX(p)})²। ਆਖਰੀ ਪਦ: ${C} = ${r}²।`),
      t(language, `Middle term check: 2 × ${termX(p)} × ${r} = ${termX(M)}, and its sign is ${sign}.`, `बीच के पद की जाँच: 2 × ${termX(p)} × ${r} = ${termX(M)}, और इसका चिह्न ${sign} है।`, `ਵਿਚਕਾਰਲੇ ਪਦ ਦੀ ਜਾਂਚ: 2 × ${termX(p)} × ${r} = ${termX(M)}, ਅਤੇ ਇਸ ਦਾ ਚਿੰਨ੍ਹ ${sign} ਹੈ।`),
      t(language, `So it matches ${identity} with A = ${termX(p)} and B = ${r}.`, `इसलिए यह ${identity} से मेल खाता है, जहाँ A = ${termX(p)} और B = ${r}।`, `ਇਸ ਲਈ ਇਹ ${identity} ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ, ਜਿੱਥੇ A = ${termX(p)} ਅਤੇ B = ${r}।`),
      t(language, `Therefore ${expr} = ${result}.`, `अतः ${expr} = ${result}।`, `ਇਸ ਲਈ ${expr} = ${result}।`),
    ],
  };
}

// ---------- CP-008-005: (x + k)²/(x + k) = x + m with m ≠ k ----------
function noValidRoot(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/\((x²(?: [+-] \d+x \+ \d+)?)\)\/\((x(?: [+-] \d+)?)\) = (x(?: [+-] \d+)?)(?![\d²])/);
  if (!match || answer?.kind !== "NO_SOLUTION") return null;
  // The source can draw k = 0, which prints as (x²)/(x).
  const numerator = match[1] === "x²" ? { a: 1, b: 0, c: 0 } : parseQuadratic(`${match[1]} = 0`, "x");
  const denominator = match[2] === "x" ? { a: 1, b: 0 } : parseLinear(match[2]!);
  const right = match[3] === "x" ? { a: 1, b: 0 } : parseLinear(match[3]!);
  if (!numerator || !denominator || !right || numerator.a !== 1 || denominator.a !== 1 || right.a !== 1) return null;
  const k = denominator.b;
  if (numerator.b !== 2 * k || numerator.c !== k * k || right.b === k) return null;
  const excluded = -k;
  const equation = `(${match[1]})/(${match[2]}) = ${match[3]}`;
  return {
    stem: language === "en" ? undefined : t(language, "", `${equation} का हल समुच्चय ज्ञात कीजिए।`, `${equation} ਦਾ ਹੱਲ ਸਮੂਹ ਪਤਾ ਕਰੋ।`),
    steps: [
      t(language, `The denominator ${match[2]} cannot be 0, so x ≠ ${excluded}.`, `हर ${match[2]} शून्य नहीं हो सकता, इसलिए x ≠ ${excluded}।`, `ਹਰ ${match[2]} ਸਿਫ਼ਰ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ x ≠ ${excluded}।`),
      t(language, `The numerator is a perfect square: ${match[1]} = (${match[2]})².`, `अंश एक पूर्ण वर्ग है: ${match[1]} = (${match[2]})²।`, `ਅੰਸ਼ ਇੱਕ ਪੂਰਨ ਵਰਗ ਹੈ: ${match[1]} = (${match[2]})²।`),
      t(language, `For x ≠ ${excluded}, the left side is (${match[2]})²/(${match[2]}) = ${match[2]}.`, `x ≠ ${excluded} के लिए बायाँ पक्ष (${match[2]})²/(${match[2]}) = ${match[2]} है।`, `x ≠ ${excluded} ਲਈ ਖੱਬਾ ਪਾਸਾ (${match[2]})²/(${match[2]}) = ${match[2]} ਹੈ।`),
      t(language, `So the equation becomes ${match[2]} = ${match[3]}, that is ${k} = ${right.b}, which is never true.`, `तब समीकरण ${match[2]} = ${match[3]} बनता है, यानी ${k} = ${right.b}, जो कभी सत्य नहीं है।`, `ਤਦ ਸਮੀਕਰਨ ${match[2]} = ${match[3]} ਬਣਦਾ ਹੈ, ਯਾਨੀ ${k} = ${right.b}, ਜੋ ਕਦੇ ਸੱਚ ਨਹੀਂ ਹੈ।`),
      t(language, `Watch out: cross-multiplying gives the candidate x = ${excluded}, but it makes the denominator 0, so it is rejected. Answer: No solution.`, `ध्यान दें: वज्र-गुणन से x = ${excluded} मिलता है, पर इससे हर 0 हो जाता है, इसलिए इसे अस्वीकार करें। उत्तर: कोई हल नहीं।`, `ਧਿਆਨ ਦਿਓ: ਵਜਰ-ਗੁਣਾ ਨਾਲ x = ${excluded} ਮਿਲਦਾ ਹੈ, ਪਰ ਇਸ ਨਾਲ ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਰੱਦ ਕਰੋ। ਉੱਤਰ: ਕੋਈ ਹੱਲ ਨਹੀਂ।`),
    ],
  };
}

// ---------- CP-008-007: (x + p)/(x + p) = (x + q)/(x + q) ----------
function infiniteOnDomain(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/\(([^()]+)\)\/\(\1\) = \(([^()]+)\)\/\(\2\)/);
  if (!match || answer?.kind !== "INFINITE_ON_DOMAIN") return null;
  const left = parseLinear(match[1]!);
  const right = parseLinear(match[2]!);
  if (!left || !right || left.a !== 1 || right.a !== 1) return null;
  const excluded = [-left.b, -right.b];
  const canonical = (answer.excludedValues ?? []).map((value: any) => Number(value.numerator) / Number(value.denominator));
  if (canonical.length !== 2 || [...canonical].sort().join(",") !== [...excluded].sort().join(",")) return null;
  const equation = `(${match[1]})/(${match[1]}) = (${match[2]})/(${match[2]})`;
  const listed = canonical.join(t(language, " and ", " और ", " ਅਤੇ "));
  return {
    stem: language === "en" ? undefined : t(language, "", `मूल मान्य क्षेत्र को ध्यान में रखते हुए, x के किन वास्तविक मानों के लिए ${equation} सत्य है?`, `ਮੂਲ ਮੰਨਯੋਗ ਖੇਤਰ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖਦੇ ਹੋਏ, x ਦੇ ਕਿਹੜੇ ਵਾਸਤਵਿਕ ਮਾਨਾਂ ਲਈ ${equation} ਸੱਚ ਹੈ?`),
    steps: [
      t(language, `Left side: (${match[1]})/(${match[1]}) = 1 whenever ${match[1]} ≠ 0, that is x ≠ ${excluded[0]}.`, `बायाँ पक्ष: (${match[1]})/(${match[1]}) = 1, जब तक ${match[1]} ≠ 0, यानी x ≠ ${excluded[0]}।`, `ਖੱਬਾ ਪਾਸਾ: (${match[1]})/(${match[1]}) = 1, ਜਦੋਂ ਤੱਕ ${match[1]} ≠ 0, ਯਾਨੀ x ≠ ${excluded[0]}।`),
      t(language, `Right side: (${match[2]})/(${match[2]}) = 1 whenever ${match[2]} ≠ 0, that is x ≠ ${excluded[1]}.`, `दायाँ पक्ष: (${match[2]})/(${match[2]}) = 1, जब तक ${match[2]} ≠ 0, यानी x ≠ ${excluded[1]}।`, `ਸੱਜਾ ਪਾਸਾ: (${match[2]})/(${match[2]}) = 1, ਜਦੋਂ ਤੱਕ ${match[2]} ≠ 0, ਯਾਨੀ x ≠ ${excluded[1]}।`),
      t(language, "So both sides equal 1 for every allowed x, and the equation holds there.", "इसलिए हर मान्य x के लिए दोनों पक्ष 1 हैं, और समीकरण सत्य है।", "ਇਸ ਲਈ ਹਰ ਮੰਨਯੋਗ x ਲਈ ਦੋਵੇਂ ਪਾਸੇ 1 ਹਨ, ਅਤੇ ਸਮੀਕਰਨ ਸੱਚ ਹੈ।"),
      t(language, `Only x = ${listed} are left out, because there a denominator is 0.`, `केवल x = ${listed} छोड़ने होंगे, क्योंकि वहाँ कोई हर 0 हो जाता है।`, `ਕੇਵਲ x = ${listed} ਛੱਡਣੇ ਪੈਣਗੇ, ਕਿਉਂਕਿ ਉੱਥੇ ਕੋਈ ਹਰ 0 ਹੋ ਜਾਂਦਾ ਹੈ।`),
    ],
  };
}

// ---------- CP-011: quadratic comparison (banking) ----------
type RootInfo = { values: number[]; texts: string[]; line: string; sign: string };
function surdText(p: Q, coefficient: number, radicand: number, sign: 1 | -1): string {
  const radical = `${coefficient === 1 ? "" : coefficient}√${radicand}`;
  if (p.n === 0) return sign < 0 ? `-${radical}` : radical;
  return `${qText(p)} ${sign < 0 ? "-" : "+"} ${radical}`;
}
function simplifyRoot(value: number): { outside: number; inside: number } {
  let outside = 1;
  let inside = value;
  for (let factor = 2; factor * factor <= inside; factor += 1) {
    while (inside % (factor * factor) === 0) { outside *= factor; inside /= factor * factor; }
  }
  return { outside, inside };
}
function solveForComparison(text: string, variable: string, language: NativeLanguage, label: string): RootInfo | null {
  const parsed = parseQuadratic(text, variable);
  if (!parsed || parsed.a === 0) return null;
  let { a, b, c } = parsed;
  const original = quadraticText(a, b, c, variable);
  const lines: string[] = [];
  if (a !== 1 && b % a === 0 && c % a === 0) {
    lines.push(t(language, `divide by ${a}: ${quadraticText(1, b / a, c / a, variable)}`, `${a} से भाग दें: ${quadraticText(1, b / a, c / a, variable)}`, `${a} ਨਾਲ ਭਾਗ ਦਿਓ: ${quadraticText(1, b / a, c / a, variable)}`));
    b /= a; c /= a; a = 1;
  }
  if (a !== 1) return null;
  const D = b * b - 4 * c;
  if (D < 0) return null;
  const rootD = intSqrt(D);
  let values: number[];
  let texts: string[];
  if (rootD !== null && (-b + rootD) % 2 === 0) {
    const r1 = (-b - rootD) / 2;
    const r2 = (-b + rootD) / 2;
    values = r1 === r2 ? [r1] : [r1, r2];
    texts = values.map(String);
    if (r1 === r2) {
      lines.push(t(language, `it is a perfect square: ${factorOf(r1, variable)}² = 0, so ${variable} = ${r1} (one value)`, `यह पूर्ण वर्ग है: ${factorOf(r1, variable)}² = 0, इसलिए ${variable} = ${r1} (एक ही मान)`, `ਇਹ ਪੂਰਨ ਵਰਗ ਹੈ: ${factorOf(r1, variable)}² = 0, ਇਸ ਲਈ ${variable} = ${r1} (ਇੱਕੋ ਮਾਨ)`));
    } else {
      lines.push(t(
        language,
        `two numbers with product ${c} and sum ${b} are ${-r1} and ${-r2}, so ${factorOf(r1, variable)}${factorOf(r2, variable)} = 0 and ${variable} = ${r1} or ${r2}`,
        `गुणनफल ${c} और योग ${b} वाली दो संख्याएँ ${-r1} और ${-r2} हैं, इसलिए ${factorOf(r1, variable)}${factorOf(r2, variable)} = 0 और ${variable} = ${r1} या ${r2}`,
        `ਗੁਣਨਫਲ ${c} ਅਤੇ ਜੋੜ ${b} ਵਾਲੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ${-r1} ਅਤੇ ${-r2} ਹਨ, ਇਸ ਲਈ ${factorOf(r1, variable)}${factorOf(r2, variable)} = 0 ਅਤੇ ${variable} = ${r1} ਜਾਂ ${r2}`,
      ));
    }
  } else {
    if (b % 2 !== 0) return null;
    const half = -b / 2;
    const inside = D / 4;
    const { outside, inside: radicand } = simplifyRoot(inside);
    values = [half - outside * Math.sqrt(radicand), half + outside * Math.sqrt(radicand)];
    texts = [surdText(q(half), outside, radicand, -1), surdText(q(half), outside, radicand, 1)];
    lines.push(t(
      language,
      `it does not factor, so use the formula: ${variable} = ${half} ± √(${half * half} - ${par(c)}) = ${texts[0]} or ${texts[1]}`,
      `गुणनखंड नहीं बनते, इसलिए सूत्र लगाएँ: ${variable} = ${half} ± √(${half * half} - ${par(c)}) = ${texts[0]} या ${texts[1]}`,
      `ਗੁਣਨਖੰਡ ਨਹੀਂ ਬਣਦੇ, ਇਸ ਲਈ ਸੂਤਰ ਲਗਾਓ: ${variable} = ${half} ± √(${half * half} - ${par(c)}) = ${texts[0]} ਜਾਂ ${texts[1]}`,
    ));
  }
  const sign = c > 0
    ? b > 0
      ? t(language, `in ${label} both signs are +, so both roots are negative`, `${label} में दोनों चिह्न + हैं, इसलिए दोनों मूल ऋणात्मक हैं`, `${label} ਵਿੱਚ ਦੋਵੇਂ ਚਿੰਨ੍ਹ + ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਮੂਲ ਰਿਣਾਤਮਕ ਹਨ`)
      : b < 0
        ? t(language, `in ${label} the signs are - then +, so both roots are positive`, `${label} में चिह्न - फिर + हैं, इसलिए दोनों मूल धनात्मक हैं`, `${label} ਵਿੱਚ ਚਿੰਨ੍ਹ - ਫਿਰ + ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਮੂਲ ਧਨਾਤਮਕ ਹਨ`)
        : ""
    : c < 0
      ? t(language, `in ${label} the constant is negative, so one root is positive and one is negative`, `${label} में अचर पद ऋणात्मक है, इसलिए एक मूल धनात्मक और एक ऋणात्मक है`, `${label} ਵਿੱਚ ਅਚਲ ਪਦ ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਮੂਲ ਧਨਾਤਮਕ ਅਤੇ ਇੱਕ ਰਿਣਾਤਮਕ ਹੈ`)
      : "";
  const line = `${label}: ${original}; ${lines.join("; ")}.`;
  return { values, texts, line: language === "en" ? line : line.replace(/\.$/, "।"), sign };
}
function comparisonRelation(xs: number[], ys: number[]): string {
  const eps = 1e-9;
  const minX = Math.min(...xs); const maxX = Math.max(...xs);
  const minY = Math.min(...ys); const maxY = Math.max(...ys);
  if (xs.length === 1 && ys.length === 1 && Math.abs(xs[0]! - ys[0]!) < eps) return "X_EQUAL_TO_Y";
  if (minX > maxY + eps) return "X_GREATER_THAN_Y";
  if (maxX < minY - eps) return "X_LESS_THAN_Y";
  if (Math.abs(minX - maxY) < eps) return "X_GREATER_THAN_OR_EQUAL_TO_Y";
  if (Math.abs(maxX - minY) < eps) return "X_LESS_THAN_OR_EQUAL_TO_Y";
  return "RELATION_CANNOT_BE_ESTABLISHED";
}
function quadraticComparison(stem: string, answer: any, language: NativeLanguage): Built | null {
  const lines = stem.split("\n");
  const xLine = lines.find((line) => /x²/.test(line))?.replace(/^.*?:\s*|^\s*I\.\s*/, "");
  const yLine = lines.find((line) => /y²/.test(line))?.replace(/^.*?:\s*|^\s*II\.\s*/, "");
  if (!xLine || !yLine || typeof answer !== "string") return null;
  const labelI = t(language, "Equation I", "समीकरण I", "ਸਮੀਕਰਨ I");
  const labelII = t(language, "Equation II", "समीकरण II", "ਸਮੀਕਰਨ II");
  const x = solveForComparison(xLine.trim(), "x", language, labelI);
  const y = solveForComparison(yLine.trim(), "y", language, labelII);
  if (!x || !y) return null;
  const relation = comparisonRelation(x.values, y.values);
  if (relation !== answer) return null;
  const xMinIdx = x.values.indexOf(Math.min(...x.values)); const xMaxIdx = x.values.indexOf(Math.max(...x.values));
  const yMinIdx = y.values.indexOf(Math.min(...y.values)); const yMaxIdx = y.values.indexOf(Math.max(...y.values));
  const sx = x.texts[xMinIdx]!; const lx = x.texts[xMaxIdx]!; const sy = y.texts[yMinIdx]!; const ly = y.texts[yMaxIdx]!;
  const compare = {
    X_GREATER_THAN_Y: t(language, `Compare the extremes: the smallest x is ${sx} and the largest y is ${ly}. ${sx} > ${ly}, so every x is bigger than every y. Answer: x > y.`, `सिरों की तुलना करें: सबसे छोटा x = ${sx} और सबसे बड़ा y = ${ly}। ${sx} > ${ly}, इसलिए हर x हर y से बड़ा है। उत्तर: x > y।`, `ਸਿਰਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਸਭ ਤੋਂ ਛੋਟਾ x = ${sx} ਅਤੇ ਸਭ ਤੋਂ ਵੱਡਾ y = ${ly}। ${sx} > ${ly}, ਇਸ ਲਈ ਹਰ x ਹਰ y ਤੋਂ ਵੱਡਾ ਹੈ। ਉੱਤਰ: x > y।`),
    X_LESS_THAN_Y: t(language, `Compare the extremes: the largest x is ${lx} and the smallest y is ${sy}. ${lx} < ${sy}, so every x is smaller than every y. Answer: x < y.`, `सिरों की तुलना करें: सबसे बड़ा x = ${lx} और सबसे छोटा y = ${sy}। ${lx} < ${sy}, इसलिए हर x हर y से छोटा है। उत्तर: x < y।`, `ਸਿਰਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਸਭ ਤੋਂ ਵੱਡਾ x = ${lx} ਅਤੇ ਸਭ ਤੋਂ ਛੋਟਾ y = ${sy}। ${lx} < ${sy}, ਇਸ ਲਈ ਹਰ x ਹਰ y ਤੋਂ ਛੋਟਾ ਹੈ। ਉੱਤਰ: x < y।`),
    X_GREATER_THAN_OR_EQUAL_TO_Y: t(language, `Compare the extremes: the smallest x is ${sx} and the largest y is ${ly}. They are equal, and every other pair has x bigger. Answer: x ≥ y.`, `सिरों की तुलना करें: सबसे छोटा x = ${sx} और सबसे बड़ा y = ${ly}। ये बराबर हैं, और बाकी हर जोड़े में x बड़ा है। उत्तर: x ≥ y।`, `ਸਿਰਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਸਭ ਤੋਂ ਛੋਟਾ x = ${sx} ਅਤੇ ਸਭ ਤੋਂ ਵੱਡਾ y = ${ly}। ਇਹ ਬਰਾਬਰ ਹਨ, ਅਤੇ ਬਾਕੀ ਹਰ ਜੋੜੇ ਵਿੱਚ x ਵੱਡਾ ਹੈ। ਉੱਤਰ: x ≥ y।`),
    X_LESS_THAN_OR_EQUAL_TO_Y: t(language, `Compare the extremes: the largest x is ${lx} and the smallest y is ${sy}. They are equal, and every other pair has x smaller. Answer: x ≤ y.`, `सिरों की तुलना करें: सबसे बड़ा x = ${lx} और सबसे छोटा y = ${sy}। ये बराबर हैं, और बाकी हर जोड़े में x छोटा है। उत्तर: x ≤ y।`, `ਸਿਰਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਸਭ ਤੋਂ ਵੱਡਾ x = ${lx} ਅਤੇ ਸਭ ਤੋਂ ਛੋਟਾ y = ${sy}। ਇਹ ਬਰਾਬਰ ਹਨ, ਅਤੇ ਬਾਕੀ ਹਰ ਜੋੜੇ ਵਿੱਚ x ਛੋਟਾ ਹੈ। ਉੱਤਰ: x ≤ y।`),
    X_EQUAL_TO_Y: t(language, `Each equation has only one value, and x = ${sx} = y. Answer: x = y.`, `हर समीकरण का एक ही मान है, और x = ${sx} = y। उत्तर: x = y।`, `ਹਰ ਸਮੀਕਰਨ ਦਾ ਇੱਕੋ ਮਾਨ ਹੈ, ਅਤੇ x = ${sx} = y। ਉੱਤਰ: x = y।`),
    RELATION_CANNOT_BE_ESTABLISHED: t(language, `The ranges overlap: x = ${sx} is smaller than y = ${ly}, but x = ${lx} is bigger than y = ${sy}. No single relation holds. Answer: cannot be determined.`, `मान आपस में मिलते हैं: x = ${sx}, y = ${ly} से छोटा है, पर x = ${lx}, y = ${sy} से बड़ा है। कोई एक संबंध हर बार सही नहीं है। उत्तर: निर्धारित नहीं किया जा सकता।`, `ਮਾਨ ਆਪਸ ਵਿੱਚ ਮਿਲਦੇ ਹਨ: x = ${sx}, y = ${ly} ਤੋਂ ਛੋਟਾ ਹੈ, ਪਰ x = ${lx}, y = ${sy} ਤੋਂ ਵੱਡਾ ਹੈ। ਕੋਈ ਇੱਕ ਸੰਬੰਧ ਹਰ ਵਾਰ ਸਹੀ ਨਹੀਂ ਹੈ। ਉੱਤਰ: ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`),
  }[relation]!;
  if (relation === "RELATION_CANNOT_BE_ESTABLISHED" && !(Math.min(...x.values) < Math.max(...y.values) && Math.max(...x.values) > Math.min(...y.values))) return null;
  const signs = [x.sign, y.sign].filter(Boolean);
  const steps = [x.line, y.line, compare];
  if (signs.length) {
    steps.push(t(language, `Quick sign check: ${signs.join("; ")}.`, `चिह्न से जल्दी जाँच: ${signs.join("; ")}।`, `ਚਿੰਨ੍ਹ ਨਾਲ ਛੇਤੀ ਜਾਂਚ: ${signs.join("; ")}।`));
  }
  // Display tidy for stems written as "1x² + -8x".
  const tidyStem = stem.replace(/(^|[^\d])1([xy]²)/g, "$1$2").replace(/\+ -(\d)/g, "- $1");
  return { steps, stem: tidyStem !== stem ? tidyStem : undefined };
}

// ---------- CP-012-011 / 012: minimum under a fixed positive sum ----------
function fixedSumMinimum(stem: string, answer: any, language: NativeLanguage, kind: "RECIPROCAL" | "SQUARE"): Built | null {
  const sum = num(stem.match(/x \+ y \+ z = (\d+)/)?.[1] ?? stem.match(/(?:sum|योग|ਜੋੜ)\s*(\d+)/)?.[1] ?? stem.match(/(\d+)/)?.[1]);
  const expected = canonicalQ(answer);
  if (sum === null || !expected) return null;
  const each = q(sum, 3);
  const result = kind === "RECIPROCAL" ? q(9, sum) : q(sum * sum, 3);
  if (!qEq(result, expected)) return null;
  const target = kind === "RECIPROCAL" ? "1/x + 1/y + 1/z" : "x² + y² + z²";
  const inequality = kind === "RECIPROCAL"
    ? `(x + y + z)(1/x + 1/y + 1/z) ≥ 9`
    : `3(x² + y² + z²) ≥ (x + y + z)²`;
  const value = kind === "RECIPROCAL"
    ? `3 × 3/${sum} = 9/${sum}${qText(result) !== `9/${sum}` ? ` = ${qText(result)}` : ""}`
    : `3 × (${sum}/3)² = ${sum}²/3 = ${qText(result)}`;
  return {
    steps: [
      t(language, `For a fixed sum x + y + z = ${sum}, ${target} is least when the three numbers are equal.`, `योग x + y + z = ${sum} स्थिर हो, तो ${target} तब न्यूनतम होता है जब तीनों संख्याएँ बराबर हों।`, `ਜੋੜ x + y + z = ${sum} ਸਥਿਰ ਹੋਵੇ, ਤਾਂ ${target} ਤਦੋਂ ਘੱਟੋ-ਘੱਟ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਤਿੰਨੇ ਸੰਖਿਆਵਾਂ ਬਰਾਬਰ ਹੋਣ।`),
      t(language, `So x = y = z = ${sum}/3${qText(each) !== `${sum}/3` ? ` = ${qText(each)}` : ""}.`, `इसलिए x = y = z = ${sum}/3${qText(each) !== `${sum}/3` ? ` = ${qText(each)}` : ""}।`, `ਇਸ ਲਈ x = y = z = ${sum}/3${qText(each) !== `${sum}/3` ? ` = ${qText(each)}` : ""}।`),
      t(language, `Then ${target} = ${value}.`, `तब ${target} = ${value}।`, `ਤਦ ${target} = ${value}।`),
      t(language, `Why it is the least: ${inequality}, so ${target} can never go below ${qText(result)}, and equal values reach it.`, `यह न्यूनतम क्यों है: ${inequality}, इसलिए ${target} कभी ${qText(result)} से कम नहीं हो सकता, और बराबर मानों पर यह मिल जाता है।`, `ਇਹ ਘੱਟੋ-ਘੱਟ ਕਿਉਂ ਹੈ: ${inequality}, ਇਸ ਲਈ ${target} ਕਦੇ ${qText(result)} ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਅਤੇ ਬਰਾਬਰ ਮਾਨਾਂ ਤੇ ਇਹ ਮਿਲ ਜਾਂਦਾ ਹੈ।`),
    ],
  };
}

// ---------- CP-013-004 / 007: absolute value against 0 or a negative ----------
function absoluteStem(language: NativeLanguage, math: string): string | undefined {
  return language === "en" ? undefined : t(language, "", `हल कीजिए: ${math}।`, `ਹੱਲ ਕਰੋ: ${math}।`);
}
function negativeAbsolute(stem: string, answer: any, language: NativeLanguage): Built | null {
  const match = stem.match(/\|([^|]+)\| = (-\d+)/);
  if (!match || answer?.value?.kind !== "NO_SOLUTION") return null;
  const inside = match[1]!;
  const right = Number(match[2]);
  if (right >= 0) return null;
  return {
    stem: absoluteStem(language, `|${inside}| = ${right}`),
    steps: [
      t(language, `An absolute value is a distance, so |${inside}| is never negative: it is always 0 or more.`, `निरपेक्ष मान एक दूरी है, इसलिए |${inside}| कभी ऋणात्मक नहीं होता: यह हमेशा 0 या उससे अधिक होता है।`, `ਨਿਰਪੇਖ ਮਾਨ ਇੱਕ ਦੂਰੀ ਹੈ, ਇਸ ਲਈ |${inside}| ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ: ਇਹ ਹਮੇਸ਼ਾ 0 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੁੰਦਾ ਹੈ।`),
      t(language, `The right side is ${right}, which is negative.`, `दायाँ पक्ष ${right} है, जो ऋणात्मक है।`, `ਸੱਜਾ ਪਾਸਾ ${right} ਹੈ, ਜੋ ਰਿਣਾਤਮਕ ਹੈ।`),
      t(language, "So no real x can satisfy the equation. Answer: No real solution.", "इसलिए कोई भी वास्तविक x समीकरण को संतुष्ट नहीं कर सकता। उत्तर: कोई वास्तविक हल नहीं।", "ਇਸ ਲਈ ਕੋਈ ਵੀ ਵਾਸਤਵਿਕ x ਸਮੀਕਰਨ ਨੂੰ ਸੰਤੁਸ਼ਟ ਨਹੀਂ ਕਰ ਸਕਦਾ। ਉੱਤਰ: ਕੋਈ ਵਾਸਤਵਿਕ ਹੱਲ ਨਹੀਂ।"),
      t(language, "Watch out: do not split into two cases here; the cases only apply when the right side is 0 or positive.", "ध्यान दें: यहाँ दो स्थितियों में न बाँटें; यह तभी करते हैं जब दायाँ पक्ष 0 या धनात्मक हो।", "ਧਿਆਨ ਦਿਓ: ਇੱਥੇ ਦੋ ਸਥਿਤੀਆਂ ਵਿੱਚ ਨਾ ਵੰਡੋ; ਇਹ ਤਦੇ ਕਰਦੇ ਹਾਂ ਜਦੋਂ ਸੱਜਾ ਪਾਸਾ 0 ਜਾਂ ਧਨਾਤਮਕ ਹੋਵੇ।"),
    ],
  };
}
function zeroBoundaryAbsolute(stem: string, answer: any, language: NativeLanguage, renderedAnswer: string): Built | null {
  const match = stem.match(/\|([^|]+)\| (≥|>) 0/);
  if (!match || answer?.kind !== "INTERVAL_SET") return null;
  const inside = match[1]!;
  const linear = parseLinear(inside);
  if (!linear || linear.a === 0) return null;
  const root = q(-linear.b, linear.a);
  const math = `|${inside}| ${match[2]} 0`;
  if (match[2] === "≥") {
    if (!/all real/i.test(String(answer.text ?? ""))) return null;
    return {
      stem: absoluteStem(language, math),
      steps: [
        t(language, `An absolute value is never negative, so |${inside}| ≥ 0 for every real x.`, `निरपेक्ष मान कभी ऋणात्मक नहीं होता, इसलिए हर वास्तविक x के लिए |${inside}| ≥ 0।`, `ਨਿਰਪੇਖ ਮਾਨ ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਹਰ ਵਾਸਤਵਿਕ x ਲਈ |${inside}| ≥ 0।`),
        t(language, `Even at x = ${qText(root)}, where ${inside} = 0, the value 0 satisfies "≥ 0".`, `x = ${qText(root)} पर भी, जहाँ ${inside} = 0 है, मान 0 शर्त "≥ 0" को पूरा करता है।`, `x = ${qText(root)} ਤੇ ਵੀ, ਜਿੱਥੇ ${inside} = 0 ਹੈ, ਮਾਨ 0 ਸ਼ਰਤ "≥ 0" ਨੂੰ ਪੂਰਾ ਕਰਦਾ ਹੈ।`),
        t(language, "Answer: all real numbers.", "उत्तर: सभी वास्तविक संख्याएँ।", "ਉੱਤਰ: ਸਾਰੀਆਂ ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ।"),
      ],
    };
  }
  const expectedText = `(-∞, ${qText(root)}) ∪ (${qText(root)}, ∞)`;
  const pieces = Array.isArray(answer.value) ? answer.value : [];
  const boundary = (value: any) => (value && value.numerator !== undefined ? q(Number(value.numerator), Number(value.denominator)) : null);
  const firstUpper = boundary(pieces[0]?.upper);
  const secondLower = boundary(pieces[1]?.lower);
  if (pieces.length !== 2 || pieces[0]?.lower !== null || pieces[1]?.upper !== null || !firstUpper || !secondLower || !qEq(firstUpper, root) || !qEq(secondLower, root)) {
    if (renderedAnswer !== expectedText) return null;
  }
  return {
    stem: absoluteStem(language, math),
    steps: [
      t(language, `|${inside}| > 0 means the absolute value must not be 0.`, `|${inside}| > 0 का अर्थ है कि निरपेक्ष मान 0 नहीं होना चाहिए।`, `|${inside}| > 0 ਦਾ ਅਰਥ ਹੈ ਕਿ ਨਿਰਪੇਖ ਮਾਨ 0 ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।`),
      t(language, `It is 0 only when ${inside} = 0, that is x = ${qText(root)}.`, `यह केवल तब 0 है जब ${inside} = 0, यानी x = ${qText(root)}।`, `ਇਹ ਕੇਵਲ ਤਦ 0 ਹੈ ਜਦੋਂ ${inside} = 0, ਯਾਨੀ x = ${qText(root)}।`),
      t(language, `Every other real x works, so the answer is ${expectedText}.`, `बाकी हर वास्तविक x सही है, इसलिए उत्तर ${expectedText} है।`, `ਬਾਕੀ ਹਰ ਵਾਸਤਵਿਕ x ਸਹੀ ਹੈ, ਇਸ ਲਈ ਉੱਤਰ ${expectedText} ਹੈ।`),
    ],
  };
}

// ---------- CP-014-002 / 003: quantities with two possible values ----------
function possibilitySets(stem: string, answer: any, language: NativeLanguage): Built | null {
  if (answer?.kind !== "QUANTITY_RELATION") return null;
  const numbers = (stem.match(/-?\d+/g) ?? []).map(Number);
  if (numbers.length !== 4) return null;
  const I = numbers.slice(0, 2);
  const II = numbers.slice(2, 4);
  const relations = new Set<string>();
  for (const a of I) for (const b of II) relations.add(a > b ? "QUANTITY_I_GREATER" : a < b ? "QUANTITY_II_GREATER" : "EQUAL");
  const computed = relations.size === 1 ? [...relations][0]! : "CANNOT_BE_DETERMINED";
  if (computed !== answer.value) return null;
  const qi = t(language, "Quantity I", "राशि I", "ਰਾਸ਼ੀ I");
  const qii = t(language, "Quantity II", "राशि II", "ਰਾਸ਼ੀ II");
  const or = t(language, "or", "या", "ਜਾਂ");
  const [minI, maxI, minII, maxII] = [Math.min(...I), Math.max(...I), Math.min(...II), Math.max(...II)];
  const steps = [
    t(language, `${qi} can be ${I[0]} or ${I[1]}; ${qii} can be ${II[0]} or ${II[1]}. The relation must hold for every pairing.`, `${qi} का मान ${I[0]} ${or} ${I[1]} है; ${qii} का मान ${II[0]} ${or} ${II[1]} है। संबंध हर जोड़े के लिए सही होना चाहिए।`, `${qi} ਦਾ ਮਾਨ ${I[0]} ${or} ${I[1]} ਹੈ; ${qii} ਦਾ ਮਾਨ ${II[0]} ${or} ${II[1]} ਹੈ। ਸੰਬੰਧ ਹਰ ਜੋੜੇ ਲਈ ਸਹੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
  ];
  if (computed === "QUANTITY_I_GREATER") {
    steps.push(t(language, `Check the closest case: the smallest ${qi} is ${minI} and the largest ${qii} is ${maxII}. ${minI} > ${maxII}.`, `सबसे नज़दीकी स्थिति जाँचें: सबसे छोटी ${qi} = ${minI} और सबसे बड़ी ${qii} = ${maxII}। ${minI} > ${maxII}।`, `ਸਭ ਤੋਂ ਨੇੜਲੀ ਸਥਿਤੀ ਜਾਂਚੋ: ਸਭ ਤੋਂ ਛੋਟੀ ${qi} = ${minI} ਅਤੇ ਸਭ ਤੋਂ ਵੱਡੀ ${qii} = ${maxII}। ${minI} > ${maxII}।`));
    steps.push(t(language, `So ${qi} is bigger in every case. Answer: Quantity I > Quantity II.`, `इसलिए हर स्थिति में ${qi} बड़ी है। उत्तर: राशि I > राशि II।`, `ਇਸ ਲਈ ਹਰ ਸਥਿਤੀ ਵਿੱਚ ${qi} ਵੱਡੀ ਹੈ। ਉੱਤਰ: ਰਾਸ਼ੀ I > ਰਾਸ਼ੀ II।`));
  } else if (computed === "QUANTITY_II_GREATER") {
    steps.push(t(language, `Check the closest case: the largest ${qi} is ${maxI} and the smallest ${qii} is ${minII}. ${maxI} < ${minII}.`, `सबसे नज़दीकी स्थिति जाँचें: सबसे बड़ी ${qi} = ${maxI} और सबसे छोटी ${qii} = ${minII}। ${maxI} < ${minII}।`, `ਸਭ ਤੋਂ ਨੇੜਲੀ ਸਥਿਤੀ ਜਾਂਚੋ: ਸਭ ਤੋਂ ਵੱਡੀ ${qi} = ${maxI} ਅਤੇ ਸਭ ਤੋਂ ਛੋਟੀ ${qii} = ${minII}। ${maxI} < ${minII}।`));
    steps.push(t(language, `So ${qi} is smaller in every case. Answer: Quantity I < Quantity II.`, `इसलिए हर स्थिति में ${qi} छोटी है। उत्तर: राशि I < राशि II।`, `ਇਸ ਲਈ ਹਰ ਸਥਿਤੀ ਵਿੱਚ ${qi} ਛੋਟੀ ਹੈ। ਉੱਤਰ: ਰਾਸ਼ੀ I < ਰਾਸ਼ੀ II।`));
  } else if (computed === "CANNOT_BE_DETERMINED") {
    const less = I.flatMap((a) => II.map((b) => [a, b] as const)).find(([a, b]) => a < b);
    const more = I.flatMap((a) => II.map((b) => [a, b] as const)).find(([a, b]) => a > b);
    if (!less || !more) return null;
    steps.push(t(language, `Pair ${less[0]} with ${less[1]}: ${qi} < ${qii}. Pair ${more[0]} with ${more[1]}: ${qi} > ${qii}.`, `${less[0]} और ${less[1]} लें: ${qi} < ${qii}। ${more[0]} और ${more[1]} लें: ${qi} > ${qii}।`, `${less[0]} ਅਤੇ ${less[1]} ਲਓ: ${qi} < ${qii}। ${more[0]} ਅਤੇ ${more[1]} ਲਓ: ${qi} > ${qii}।`));
    steps.push(t(language, "Different pairings give different relations. Answer: the relationship cannot be determined.", "अलग-अलग जोड़े अलग संबंध देते हैं। उत्तर: संबंध निर्धारित नहीं किया जा सकता।", "ਵੱਖ-ਵੱਖ ਜੋੜੇ ਵੱਖਰੇ ਸੰਬੰਧ ਦਿੰਦੇ ਹਨ। ਉੱਤਰ: ਸੰਬੰਧ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।"));
  } else {
    return null;
  }
  const stemOut = language === "en"
    ? undefined
    : t(
      language,
      "",
      `राशि I का मान ${I[0]} या ${I[1]} हो सकता है, और राशि II का मान ${II[0]} या ${II[1]} हो सकता है। सभी संभव स्थितियों में दोनों राशियों के बीच कौन-सा संबंध सही है?`,
      `ਰਾਸ਼ੀ I ਦਾ ਮਾਨ ${I[0]} ਜਾਂ ${I[1]} ਹੋ ਸਕਦਾ ਹੈ, ਅਤੇ ਰਾਸ਼ੀ II ਦਾ ਮਾਨ ${II[0]} ਜਾਂ ${II[1]} ਹੋ ਸਕਦਾ ਹੈ। ਸਾਰੀਆਂ ਸੰਭਵ ਸਥਿਤੀਆਂ ਵਿੱਚ ਦੋਵਾਂ ਰਾਸ਼ੀਆਂ ਵਿਚਕਾਰ ਕਿਹੜਾ ਸੰਬੰਧ ਸਹੀ ਹੈ?`,
    );
  return { steps, stem: stemOut };
}

// ---------- CP-014-004..008: data sufficiency ----------
type Statement =
  | { kind: "ONE_VAR"; text: string; a: number; b: number }
  | { kind: "INEQUALITY"; text: string }
  | { kind: "TWO_VAR"; text: string; a: number; b: number; c: number };
function parseStatement(text: string): Statement | null {
  const clean = text.trim();
  if (/[<>≤≥]/.test(clean)) return { kind: "INEQUALITY", text: clean };
  const one = clean.match(/^(-?\d*)x = (-?\d+)$/);
  if (one) {
    const a = one[1] === "" ? 1 : one[1] === "-" ? -1 : Number(one[1]);
    return { kind: "ONE_VAR", text: clean, a, b: Number(one[2]) };
  }
  const two = clean.replace(/\s+/g, "").match(/^([+-]?\d*)x([+-]\d*)y=(-?\d+)$/);
  if (two) {
    const coefficient = (raw: string) => (raw === "" || raw === "+" ? 1 : raw === "-" ? -1 : Number(raw));
    return { kind: "TWO_VAR", text: clean, a: coefficient(two[1]!), b: coefficient(two[2]!), c: Number(two[3]) };
  }
  return null;
}
function dataSufficiency(stem: string, answer: any, language: NativeLanguage): Built | null {
  if (answer?.kind !== "DATA_SUFFICIENCY") return null;
  const first = stem.match(/^I\.\s*(.+)$/m)?.[1];
  const second = stem.match(/^II\.\s*(.+)$/m)?.[1];
  if (!first || !second) return null;
  const I = parseStatement(first);
  const II = parseStatement(second);
  if (!I || !II) return null;
  const label = (index: 1 | 2) => t(language, `Statement ${index === 1 ? "I" : "II"}`, `कथन ${index === 1 ? "I" : "II"}`, `ਕਥਨ ${index === 1 ? "I" : "II"}`);
  const alone = (statement: Statement, index: 1 | 2): { line: string; sufficient: boolean } => {
    if (statement.kind === "ONE_VAR") {
      const value = q(statement.b, statement.a);
      return {
        sufficient: true,
        line: t(language, `${label(index)}: ${statement.text} gives x = ${statement.b}/${par(statement.a)} = ${qText(value)}, one value. Sufficient.`, `${label(index)}: ${statement.text} से x = ${statement.b}/${par(statement.a)} = ${qText(value)}, एक ही मान। पर्याप्त है।`, `${label(index)}: ${statement.text} ਤੋਂ x = ${statement.b}/${par(statement.a)} = ${qText(value)}, ਇੱਕੋ ਮਾਨ। ਕਾਫ਼ੀ ਹੈ।`),
      };
    }
    if (statement.kind === "INEQUALITY") {
      return {
        sufficient: false,
        line: t(language, `${label(index)}: ${statement.text} allows many values of x, not one. Not sufficient.`, `${label(index)}: ${statement.text} से x के बहुत से मान संभव हैं, एक नहीं। पर्याप्त नहीं है।`, `${label(index)}: ${statement.text} ਨਾਲ x ਦੇ ਬਹੁਤ ਸਾਰੇ ਮਾਨ ਸੰਭਵ ਹਨ, ਇੱਕ ਨਹੀਂ। ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।`),
      };
    }
    return {
      sufficient: false,
      line: t(language, `${label(index)}: ${statement.text} is one equation in two unknowns x and y, so x is not fixed. Not sufficient.`, `${label(index)}: ${statement.text} दो अज्ञात x और y में एक ही समीकरण है, इसलिए x तय नहीं होता। पर्याप्त नहीं है।`, `${label(index)}: ${statement.text} ਦੋ ਅਣਜਾਣ x ਅਤੇ y ਵਿੱਚ ਇੱਕੋ ਸਮੀਕਰਨ ਹੈ, ਇਸ ਲਈ x ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ। ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।`),
    };
  };
  const one = alone(I, 1);
  const two = alone(II, 2);
  const steps = [one.line, two.line];
  let verdict: string;
  if (one.sufficient && two.sufficient) verdict = "EITHER_ALONE";
  else if (one.sufficient) verdict = "STATEMENT_I_ALONE";
  else if (two.sufficient) verdict = "STATEMENT_II_ALONE";
  else if (I.kind === "TWO_VAR" && II.kind === "TWO_VAR") {
    const det = I.a * II.b - II.a * I.b;
    if (det !== 0) {
      const numerator = I.c * II.b - II.c * I.b;
      const x = q(numerator, det);
      const multiple = (factor: number, name: string) => (factor === 1 ? name : `${par(factor)} × ${name}`);
      const combo = `${multiple(II.b, "(I)")} - ${multiple(I.b, "(II)")}`;
      const lhs = det === 1 ? "x" : det === -1 ? "-x" : `${det}x`;
      const solved = det === 1 ? "" : `, so x = ${qText(x)}`;
      steps.push(t(
        language,
        `Together: eliminate y with ${combo}: ${lhs} = ${numerator}${solved}. One value.`,
        `दोनों मिलाकर: ${combo} से y हटाएँ: ${lhs} = ${numerator}${solved.replace(", so", ", इसलिए")}। एक ही मान।`,
        `ਦੋਵੇਂ ਮਿਲਾ ਕੇ: ${combo} ਨਾਲ y ਹਟਾਓ: ${lhs} = ${numerator}${solved.replace(", so", ", ਇਸ ਲਈ")}। ਇੱਕੋ ਮਾਨ।`,
      ));
      verdict = "BOTH_TOGETHER";
    } else {
      const factor = I.a !== 0 ? q(II.a, I.a) : q(II.b, I.b);
      const same = II.c * (factor.d) === I.c * factor.n;
      steps.push(same
        ? t(language, `Together: every term of II is ${qText(factor)} times I, so II is the same equation. x is still not fixed.`, `दोनों मिलाकर: II का हर पद I का ${qText(factor)} गुना है, इसलिए II वही समीकरण है। x अब भी तय नहीं होता।`, `ਦੋਵੇਂ ਮਿਲਾ ਕੇ: II ਦਾ ਹਰ ਪਦ I ਦਾ ${qText(factor)} ਗੁਣਾ ਹੈ, ਇਸ ਲਈ II ਉਹੀ ਸਮੀਕਰਨ ਹੈ। x ਅਜੇ ਵੀ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।`)
        : t(language, "Together: the two lines are parallel, so they never meet. x is not fixed.", "दोनों मिलाकर: दोनों रेखाएँ समांतर हैं, कभी नहीं मिलतीं। x तय नहीं होता।", "ਦੋਵੇਂ ਮਿਲਾ ਕੇ: ਦੋਵੇਂ ਰੇਖਾਵਾਂ ਸਮਾਂਤਰ ਹਨ, ਕਦੇ ਨਹੀਂ ਮਿਲਦੀਆਂ। x ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।"));
      verdict = "NOT_SUFFICIENT";
    }
  } else {
    return null;
  }
  if (verdict !== answer.value) return null;
  const answerLine = {
    STATEMENT_I_ALONE: t(language, "Answer: Statement I alone is sufficient.", "उत्तर: केवल कथन I पर्याप्त है।", "ਉੱਤਰ: ਕੇਵਲ ਕਥਨ I ਕਾਫ਼ੀ ਹੈ।"),
    STATEMENT_II_ALONE: t(language, "Answer: Statement II alone is sufficient.", "उत्तर: केवल कथन II पर्याप्त है।", "ਉੱਤਰ: ਕੇਵਲ ਕਥਨ II ਕਾਫ਼ੀ ਹੈ।"),
    EITHER_ALONE: t(language, "Answer: either statement alone is sufficient.", "उत्तर: कोई भी एक कथन अकेले पर्याप्त है।", "ਉੱਤਰ: ਕੋਈ ਵੀ ਇੱਕ ਕਥਨ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।"),
    BOTH_TOGETHER: t(language, "Answer: both statements together are sufficient, but neither alone is.", "उत्तर: दोनों कथन मिलकर पर्याप्त हैं, पर कोई भी अकेला पर्याप्त नहीं है।", "ਉੱਤਰ: ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ, ਪਰ ਕੋਈ ਵੀ ਇਕੱਲਾ ਕਾਫ਼ੀ ਨਹੀਂ ਹੈ।"),
    NOT_SUFFICIENT: t(language, "Answer: even both statements together are not sufficient.", "उत्तर: दोनों कथन मिलकर भी पर्याप्त नहीं हैं।", "ਉੱਤਰ: ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।"),
  }[verdict]!;
  steps.push(answerLine);
  return { steps };
}

export function buildNativeAlgebraExplanation(input: {
  prototypeId: string;
  language: NativeLanguage;
  stem: string;
  canonicalAnswer: unknown;
  renderedAnswer: string;
}): Built | null {
  const { prototypeId, language, stem, canonicalAnswer: answer } = input;
  try {
    switch (prototypeId) {
      case "ALG-CP001-CAND-006": return undefinedSubstitution(stem, answer, language);
      case "ALG-CP002-CAND-003": return reciprocalSquare(stem, answer, language, "+");
      case "ALG-CP002-CAND-006": return reciprocalSquare(stem, answer, language, "-");
      case "ALG-CP002-CAND-007": return reciprocalCubeMinus(stem, answer, language);
      case "ALG-CP003-CAND-004": return pairwiseWhenSumZero(stem, answer, language);
      case "ALG-CP003-CAND-006": return cyclicReciprocal(stem, answer, language);
      case "ALG-CP004-CAND-002": return differenceOfSquares(stem, answer, language);
      case "ALG-CP004-CAND-003": return perfectSquare(stem, answer, language);
      case "ALG-CP008-CAND-005": return noValidRoot(stem, answer, language);
      case "ALG-CP008-CAND-007": return infiniteOnDomain(stem, answer, language);
      case "ALG-CP011-CAND-001":
      case "ALG-CP011-CAND-002":
      case "ALG-CP011-CAND-003":
      case "ALG-CP011-CAND-004":
      case "ALG-CP011-CAND-005":
      case "ALG-CP011-CAND-006":
      case "ALG-CP011-CAND-007": return quadraticComparison(stem, answer, language);
      case "ALG-CP012-CAND-011": return fixedSumMinimum(stem, answer, language, "RECIPROCAL");
      case "ALG-CP012-CAND-012": return fixedSumMinimum(stem, answer, language, "SQUARE");
      case "ALG-CP013-CAND-004": return negativeAbsolute(stem, answer, language);
      case "ALG-CP013-CAND-007": return zeroBoundaryAbsolute(stem, answer, language, input.renderedAnswer);
      case "ALG-CP014-CAND-002":
      case "ALG-CP014-CAND-003": return possibilitySets(stem, answer, language);
      case "ALG-CP014-CAND-004":
      case "ALG-CP014-CAND-005":
      case "ALG-CP014-CAND-006":
      case "ALG-CP014-CAND-007":
      case "ALG-CP014-CAND-008": return dataSufficiency(stem, answer, language);
      default: return buildNativeAlgebraExplanationV2({ prototypeId, language, stem, canonicalAnswer: answer });
    }
  } catch {
    return null;
  }
}

export const ALGEBRA_NATIVE_EXPLANATION_PROTOTYPES = Object.freeze([
  "ALG-CP001-CAND-006", "ALG-CP002-CAND-003", "ALG-CP002-CAND-006", "ALG-CP002-CAND-007",
  "ALG-CP003-CAND-004", "ALG-CP003-CAND-006", "ALG-CP004-CAND-002", "ALG-CP004-CAND-003",
  "ALG-CP008-CAND-005", "ALG-CP008-CAND-007",
  "ALG-CP011-CAND-001", "ALG-CP011-CAND-002", "ALG-CP011-CAND-003", "ALG-CP011-CAND-004",
  "ALG-CP011-CAND-005", "ALG-CP011-CAND-006", "ALG-CP011-CAND-007",
  "ALG-CP012-CAND-011", "ALG-CP012-CAND-012", "ALG-CP013-CAND-004", "ALG-CP013-CAND-007",
  "ALG-CP014-CAND-002", "ALG-CP014-CAND-003", "ALG-CP014-CAND-004", "ALG-CP014-CAND-005",
  "ALG-CP014-CAND-006", "ALG-CP014-CAND-007", "ALG-CP014-CAND-008",
  // Pack 3: shown arithmetic (algebra-native-explanations-v2.ts)
  ...ALGEBRA_NATIVE_EXPLANATION_V2_PROTOTYPES,
] as const);
