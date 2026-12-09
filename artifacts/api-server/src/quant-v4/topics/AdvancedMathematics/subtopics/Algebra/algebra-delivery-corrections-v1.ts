// Delivery-time corrections for the frozen Algebra chapter (ALG-001/002).
//
// The frozen English V4 / multilingual V3 sources are not edited. This layer
// only fixes what a learner sees when a question is delivered:
//   * method lines that name the wrong quantities (QL-010, QL-042);
//   * QL-042 cubic Vieta explanations rebuilt from the question's own
//     coefficients and self-checked against the frozen answer;
//   * doubled conclusions ("k = 3, and k = 3") and lower-case sentence starts;
//   * Punjabi/Hindi sentence ends written with a Latin full stop.
// Every rebuilt explanation re-derives the answer and falls back to the
// source text when it does not reproduce the frozen answer.

import { buildNativeAlgebraExplanation } from "./algebra-native-explanations-v1";

export type AlgebraDeliveryLanguage = "en" | "hi" | "pa";

export const ALGEBRA_DELIVERY_CORRECTIONS_V1_AUTHORITY =
  "ALGEBRA-DELIVERY-CORRECTIONS-V1-SELF-CHECKED" as const;

type Fraction = { n: bigint; d: bigint };

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y) [x, y] = [y, x % y];
  return x || 1n;
}

function frac(n: bigint, d: bigint): Fraction {
  if (d === 0n) throw new Error("zero denominator");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

function fracText(value: Fraction): string {
  return value.d === 1n ? String(value.n) : `${value.n}/${value.d}`;
}

function canonicalFraction(answer: unknown): Fraction | null {
  if (!answer || typeof answer !== "object") return null;
  const record = answer as Record<string, any>;
  const source = record.numerator !== undefined ? record : record.value;
  if (!source || source.numerator === undefined || source.denominator === undefined) return null;
  try {
    return frac(BigInt(source.numerator), BigInt(source.denominator));
  } catch {
    return null;
  }
}

function pick(language: AlgebraDeliveryLanguage, en: string, hi: string, pa: string): string {
  return language === "hi" ? hi : language === "pa" ? pa : en;
}

// "3x³ + 9x² + 6x = 0" -> {3: 3, 2: 9, 1: 6, 0: 0}
export function parseCubicCoefficients(text: string): Record<0 | 1 | 2 | 3, bigint> | null {
  const match = text.match(/(-?\d*x³(?:\s*[+-]\s*\d*x²)?(?:\s*[+-]\s*\d*x(?![²³]))?(?:\s*[+-]\s*\d+)?)\s*=\s*0/);
  if (!match) return null;
  const expr = match[1]!.replace(/\s+/g, "");
  const coefficients: Record<0 | 1 | 2 | 3, bigint> = { 0: 0n, 1: 0n, 2: 0n, 3: 0n };
  const terms = expr.match(/[+-]?[^+-]+/g) ?? [];
  for (const term of terms) {
    const termMatch = term.match(/^([+-]?)(\d*)(x(³|²)?)?$/);
    if (!termMatch) return null;
    const sign = termMatch[1] === "-" ? -1n : 1n;
    const digits = termMatch[2] ?? "";
    const hasX = Boolean(termMatch[3]);
    const power = !hasX ? 0 : termMatch[4] === "³" ? 3 : termMatch[4] === "²" ? 2 : 1;
    if (!hasX && !digits) return null;
    coefficients[power as 0 | 1 | 2 | 3] += sign * (digits ? BigInt(digits) : 1n);
  }
  if (coefficients[3] === 0n) return null;
  return coefficients;
}

type CubicTarget = "SUM" | "PAIR" | "PRODUCT";

function cubicTarget(stem: string): CubicTarget | null {
  if (/αβ\s*\+\s*βγ\s*\+\s*γα/.test(stem)) return "PAIR";
  if (/αβγ/.test(stem)) return "PRODUCT";
  if (/α\s*\+\s*β\s*\+\s*γ/.test(stem)) return "SUM";
  return null;
}

function cubicVietaSteps(
  stem: string,
  sourceSteps: readonly string[],
  canonicalAnswer: unknown,
  language: AlgebraDeliveryLanguage,
): string[] | null {
  const coefficients = parseCubicCoefficients(stem);
  const target = cubicTarget(stem);
  const expected = canonicalFraction(canonicalAnswer);
  if (!coefficients || !target || !expected) return null;
  const A = coefficients[3];
  const B = coefficients[2];
  const C = coefficients[1];
  const D = coefficients[0];
  const value = target === "SUM" ? frac(-B, A) : target === "PAIR" ? frac(C, A) : frac(-D, A);
  if (value.n !== expected.n || value.d !== expected.d) return null;
  const symbol = target === "SUM" ? "α + β + γ" : target === "PAIR" ? "αβ + βγ + γα" : "αβγ";
  const rule = target === "SUM" ? "-B/A" : target === "PAIR" ? "C/A" : "-D/A";
  const working = target === "SUM"
    ? `-(${B})/${A}`
    : target === "PAIR"
      ? `(${C})/${A}`
      : `-(${D})/${A}`;
  const name = {
    SUM: ["the sum of the roots", "मूलों का योग", "ਮੂਲਾਂ ਦਾ ਜੋੜ"],
    PAIR: ["the sum of the products of the roots taken two at a time", "दो-दो मूलों के गुणनफलों का योग", "ਦੋ-ਦੋ ਮੂਲਾਂ ਦੇ ਗੁਣਨਫਲਾਂ ਦਾ ਜੋੜ"],
    PRODUCT: ["the product of the roots", "मूलों का गुणनफल", "ਮੂਲਾਂ ਦਾ ਗੁਣਨਫਲ"],
  }[target];
  const given = sourceSteps.slice(0, 2);
  if (given.length !== 2) return null;
  return [
    ...given,
    pick(
      language,
      `Why this method: ${symbol} is ${name[0]}, and Vieta gives it straight from the coefficients, so the roots are not needed.`,
      `यह विधि क्यों: ${symbol} ${name[1]} है, जो वीटा से सीधे गुणांकों से मिल जाता है; मूल निकालने की आवश्यकता नहीं है।`,
      `ਇਹ ਵਿਧੀ ਕਿਉਂ: ${symbol} ${name[2]} ਹੈ, ਜੋ ਵੀਏਟਾ ਤੋਂ ਸਿੱਧਾ ਗੁਣਾਂਕਾਂ ਤੋਂ ਮਿਲ ਜਾਂਦਾ ਹੈ; ਮੂਲ ਕੱਢਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।`,
    ),
    pick(
      language,
      `Compare with Ax³ + Bx² + Cx + D = 0: A = ${A}, B = ${B}, C = ${C}, D = ${D}.`,
      `Ax³ + Bx² + Cx + D = 0 से तुलना करें: A = ${A}, B = ${B}, C = ${C}, D = ${D}।`,
      `Ax³ + Bx² + Cx + D = 0 ਨਾਲ ਤੁਲਨਾ ਕਰੋ: A = ${A}, B = ${B}, C = ${C}, D = ${D}।`,
    ),
    pick(
      language,
      `For a cubic, Vieta gives ${symbol} = ${rule}.`,
      `घन समीकरण के लिए वीटा से ${symbol} = ${rule}।`,
      `ਘਣ ਸਮੀਕਰਨ ਲਈ ਵੀਏਟਾ ਤੋਂ ${symbol} = ${rule}।`,
    ),
    pick(
      language,
      `So ${symbol} = ${working} = ${fracText(value)}.`,
      `अतः ${symbol} = ${working} = ${fracText(value)}।`,
      `ਇਸ ਲਈ ${symbol} = ${working} = ${fracText(value)}।`,
    ),
  ];
}

// QL-010: "After naming 5x and 2/x as a and b" was fixed text; name the
// question's own terms from its "Let a = … and b = …" line.
function scaledReciprocalWhyLine(steps: readonly string[], language: AlgebraDeliveryLanguage): string[] {
  const letLine = steps.find((step) => /a = [^ ]+ (?:and|और|ਅਤੇ) b = [^ ।.]+/.test(step));
  const names = letLine?.match(/a = ([^ ]+) (?:and|और|ਅਤੇ) b = ([^ ।.]+)/);
  if (!names) return [...steps];
  const [, a, b] = names;
  return steps.map((step) => {
    if (!/5x|2\/x/.test(step)) return step;
    if (!/^(Why this method|यह विधि क्यों|ਇਹ ਵਿਧੀ ਕਿਉਂ):/.test(step)) return step;
    return pick(
      language,
      `Why this method: Call ${a} = a and ${b} = b. The given relation is a + b, the target is a² + b², and ab is a plain number, so the square-sum identity applies directly.`,
      `यह विधि क्यों: ${a} = a और ${b} = b मानें। दिया संबंध a + b है, ज्ञात करना a² + b² है, और ab एक संख्या है; इसलिए वर्ग-योग सर्वसमिका सीधे लागू होती है।`,
      `ਇਹ ਵਿਧੀ ਕਿਉਂ: ${a} = a ਅਤੇ ${b} = b ਮੰਨੋ। ਦਿੱਤਾ ਸੰਬੰਧ a + b ਹੈ, ਪਤਾ ਕਰਨਾ a² + b² ਹੈ, ਅਤੇ ab ਇੱਕ ਸੰਖਿਆ ਹੈ; ਇਸ ਲਈ ਵਰਗ-ਜੋੜ ਸਰਵਸਮਿਕਾ ਸਿੱਧੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ।`,
    );
  });
}

const INDIC = /[ऀ-ॿ਀-੿]/;

// Latin full stops that end a Hindi/Punjabi sentence become a danda. Only a
// full stop followed by a space or the end of the line is touched, so
// decimals and fractions are never altered.
export function indicSentenceStops(text: string, language: AlgebraDeliveryLanguage): string {
  if (language === "en" || !INDIC.test(text)) return text;
  return text
    .replace(/(\S)\.(?=\s|$)/g, (match, before: string, offset: number, whole: string) => {
      // Keep statement labels such as "I." and "II." at the start of a line.
      const lineStart = whole.lastIndexOf("\n", offset) + 1;
      if (/^[IVX]+$/.test(whole.slice(lineStart, offset + 1))) return match;
      return `${before}।`;
    })
    .replace(/।\s*।/g, "।");
}

function tidyEnglish(step: string): string {
  return step
    // "this gives …" after a full stop -> "This gives …" (words of 3+ letters only,
    // so a variable such as "x" is never capitalised).
    .replace(/([.]) ([a-z]{3,})/g, (_m, stop: string, word: string) => `${stop} ${word[0]!.toUpperCase()}${word.slice(1)}`)
    .replace(/^([a-z]{3,})/, (word) => `${word[0]!.toUpperCase()}${word.slice(1)}`);
}

function dedupeConclusion(step: string): string {
  // "Therefore k = 3, and k = 3." -> "Therefore k = 3."
  return step.replace(/([A-Za-zऀ-੿]+ )?([a-z] = -?[\d/]+), (?:and|और|ਅਤੇ) \2([.।])/u, (_m, lead: string | undefined, eq: string, stop: string) => `${lead ?? ""}${eq}${stop}`);
}

export function correctAlgebraDelivery(input: {
  prototypeId: string;
  language: AlgebraDeliveryLanguage;
  stem: string;
  steps: readonly string[];
  canonicalAnswer: unknown;
}): { stem: string; steps: string[]; rebuilt: boolean } {
  const { prototypeId, language } = input;
  let steps = [...input.steps];
  let rebuilt = false;
  let stemText = input.stem;
  const native = buildNativeAlgebraExplanation({
    prototypeId,
    language,
    stem: input.stem,
    canonicalAnswer: input.canonicalAnswer,
    renderedAnswer: String((input.canonicalAnswer as any)?.text ?? ""),
  });
  if (native) {
    steps = native.steps;
    if (native.stem) stemText = native.stem;
    rebuilt = true;
  }
  if (prototypeId === "ALG-CP010-CAND-012") {
    const native = cubicVietaSteps(input.stem, steps, input.canonicalAnswer, language);
    if (native) {
      steps = native;
      rebuilt = true;
    }
  }
  if (prototypeId === "ALG-CP002-CAND-009") steps = scaledReciprocalWhyLine(steps, language);
  steps = steps.map(dedupeConclusion);
  if (language === "en") steps = steps.map(tidyEnglish);
  else steps = steps.map((step) => indicSentenceStops(step, language));
  const stem = indicSentenceStops(stemText, language);
  return { stem, steps, rebuilt };
}
