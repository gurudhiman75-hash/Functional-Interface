/**
 * SAP-CP-004 (powers, roots, factorials, QL-053..071 and QL-183): worked
 * steps in en/hi/pa built from the stem's own numbers. Roots are written as
 * √, ∛ or ⁴√ with the power that proves them; factorial ratios cancel the
 * smaller factorial. Each builder returns undefined on any mismatch.
 */
import { addRational, powRational, subtractRational, type Rational } from "../shared/exact-rational";
import {
  R,
  answerLine,
  emptyLines,
  eq,
  evaluateExpressionText,
  factorial,
  fmt,
  isInt,
  parseExpression,
  parseRationalText,
  pushTri,
  superscript,
  tri,
  valueOf,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";
import { evaluateMixed, showDecimal } from "./sap-mixed-stepper-v1";

const LANGS = ["en", "hi", "pa"] as const;

function sameAnswer(value: Rational, answer: string): boolean {
  const target = parseRationalText(answer);
  return Boolean(target && eq(value, target));
}

function addAll(lines: TriLines, more: TriLines) {
  for (const lang of LANGS) lines[lang].push(...more[lang]);
}

function prettyPowers(text: string): string {
  return text
    .replace(/\^\{(\d+)\}/gu, (_, n: string) => superscript(BigInt(n)))
    .replace(/\^(\d+)/gu, (_, n: string) => superscript(BigInt(n)))
    .replace(/(?<=\S) - /gu, " − ")
    .replace(/\(-(\d)/gu, "(−$1");
}

export function rootSymbol(n: number): string {
  return n === 2 ? "√" : n === 3 ? "∛" : `${superscript(BigInt(n))}√`;
}

function exactIntRoot(x: bigint, n: number): bigint | undefined {
  if (x < 0n) return undefined;
  if (x === 0n || x === 1n) return x;
  const guess = BigInt(Math.round(Number(x) ** (1 / n)));
  for (const candidate of [guess - 1n, guess, guess + 1n]) {
    if (candidate >= 0n && candidate ** BigInt(n) === x) return candidate;
  }
  return undefined;
}

export function exactRoot(value: Rational, n: number): Rational | undefined {
  const a = exactIntRoot(value.numerator, n);
  const b = exactIntRoot(value.denominator, n);
  return a !== undefined && b !== undefined ? R(a, b) : undefined;
}

const CUBE_LAST_DIGIT: Record<string, string> = { "0": "0", "1": "1", "2": "8", "3": "7", "4": "4", "5": "5", "6": "6", "7": "3", "8": "2", "9": "9" };

/** Unit-digit trick for the cube root of a perfect cube with 4 to 6 digits. */
function cubeRootTrick(x: bigint, root: bigint): Tri | undefined {
  const s = x.toString();
  if (s.length < 4 || s.length > 6 || root < 10n || root > 99n) return undefined;
  const last = s[s.length - 1]!;
  const unit = CUBE_LAST_DIGIT[last]!;
  const head = BigInt(s.slice(0, -3));
  const tens = root / 10n;
  if (String(root % 10n) !== unit || !(tens ** 3n <= head && head < (tens + 1n) ** 3n)) return undefined;
  const range = `${tens}³ = ${tens ** 3n} ≤ ${head} < ${(tens + 1n) ** 3n} = ${tens + 1n}³`;
  return tri(
    `Shortcut: ${x} ends in ${last}, so its cube root ends in ${unit}. Drop the last three digits to get ${head}; ${range}, so the tens digit is ${tens}. The cube root is ${root}.`,
    `शॉर्टकट: ${x} का अंतिम अंक ${last} है, इसलिए घनमूल का अंतिम अंक ${unit} होगा। आखिरी तीन अंक हटाने पर ${head} बचता है; ${range}, इसलिए दहाई का अंक ${tens} है। घनमूल ${root} है।`,
    `ਸ਼ਾਰਟਕੱਟ: ${x} ਦਾ ਆਖਰੀ ਅੰਕ ${last} ਹੈ, ਇਸ ਲਈ ਘਣਮੂਲ ਦਾ ਆਖਰੀ ਅੰਕ ${unit} ਹੋਵੇਗਾ। ਆਖਰੀ ਤਿੰਨ ਅੰਕ ਹਟਾਉਣ ਉੱਤੇ ${head} ਬਚਦਾ ਹੈ; ${range}, ਇਸ ਲਈ ਦਹਾਈ ਦਾ ਅੰਕ ${tens} ਹੈ। ਘਣਮੂਲ ${root} ਹੈ।`,
  );
}

function powerProof(root: Rational, n: number, radicand: string, decimal = false): string {
  const base = isInt(root) ? fmt(root) : decimal ? showDecimal(root) : `(${fmt(root)})`;
  return `${base}${superscript(BigInt(n))} = ${radicand}`;
}

/** One root line: "√144 = 12, because 12² = 144." */
function rootLine(n: number, insideText: string, inside: Rational, root: Rational): Tri[] {
  const sym = rootSymbol(n);
  const shownInside = /[ +×−/]/u.test(insideText) ? `(${insideText})` : insideText;
  const radicand = showDecimal(inside);
  const out: Tri[] = [];
  if (n === 3 && isInt(root) && isInt(inside)) {
    const trick = cubeRootTrick(inside.numerator, root.numerator);
    if (trick) out.push(trick);
  }
  if (!isInt(inside) && /\//u.test(insideText) && !isInt(root)) {
    const rawTop = parseRationalText(insideText.split("/")[0]!.trim());
    const rawBottom = parseRationalText(insideText.split("/")[1]!.trim());
    const tRoot = rawTop ? exactRoot(rawTop, n) : undefined;
    const bRoot = rawBottom ? exactRoot(rawBottom, n) : undefined;
    if (rawTop && rawBottom && tRoot && bRoot) {
      const ratio = `${fmt(tRoot)}/${fmt(bRoot)}`;
      const chain = `${sym}(${insideText}) = ${sym}${fmt(rawTop)}/${sym}${fmt(rawBottom)} = ${ratio}${fmt(root) !== ratio ? ` = ${fmt(root)}` : ""}`;
      out.push(tri(
        `Take the root of the top and the bottom separately: ${chain}.`,
        `अंश और हर का मूल अलग-अलग लीजिए: ${chain}।`,
        `ਅੰਸ਼ ਅਤੇ ਹਰ ਦਾ ਮੂਲ ਵੱਖ-ਵੱਖ ਲਵੋ: ${chain}।`,
      ));
      return out;
    }
  }
  const proof = powerProof(root, n, radicand, /\./u.test(insideText));
  const head = `${sym}${shownInside} = ${showDecimal(root)}`;
  out.push(tri(`${head}, because ${proof}.`, `${head}, क्योंकि ${proof}।`, `${head}, ਕਿਉਂਕਿ ${proof}।`));
  return out;
}

/** Replace every \sqrt in a LaTeX-wrapped expression by its exact value, pushing lines. */
function resolveRoots(source: string, lines: TriLines): string | undefined {
  let text = source.replace(/\\\(\s*/gu, "").replace(/\s*\\\)/gu, "").replace(/\^\{(\d+)\}/gu, "^$1").trim();
  for (let guard = 0; guard < 8 && text.includes("\\sqrt"); guard += 1) {
    const m = /\\sqrt(?:\[(\d+)\])?\{([^{}]*)\}/u.exec(text);
    if (!m) return undefined;
    const n = m[1] ? Number(m[1]) : 2;
    const insideText = m[2]!.trim();
    const sameFactor = /^(\d+) × (\d+)$/u.exec(insideText);
    const powerForm = /^(\d+)\^(\d+)$/u.exec(insideText);
    let inside: Rational | undefined;
    if (/^\d+\/\d+$/u.test(insideText)) {
      inside = parseRationalText(insideText);
    } else if (/^[\d.]+$/u.test(insideText)) {
      inside = parseRationalText(insideText);
    } else {
      const worked = evaluateExpressionText(insideText);
      if (!worked) return undefined;
      inside = worked.value;
      if (!sameFactor && !powerForm) {
        const sum = `${prettyPowers(insideText)} = ${fmt(inside)}`;
        pushTri(lines, tri(`Inside the root: ${sum}.`, `मूल के अंदर: ${sum}।`, `ਮੂਲ ਦੇ ਅੰਦਰ: ${sum}।`));
      }
    }
    if (!inside) return undefined;
    const root = exactRoot(inside, n);
    if (!root) return undefined;
    const sym = rootSymbol(n);
    if (sameFactor && sameFactor[1] === sameFactor[2] && n === 2) {
      const f = `√(${insideText}) = ${sameFactor[1]}`;
      pushTri(lines, tri(
        `No need to multiply: ${f}, because the square root of a number times itself is that number.`,
        `गुणा करने की ज़रूरत नहीं: ${f}, क्योंकि किसी संख्या के स्वयं से गुणनफल का वर्गमूल वही संख्या होती है।`,
        `ਗੁਣਾ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ: ${f}, ਕਿਉਂਕਿ ਕਿਸੇ ਸੰਖਿਆ ਦੇ ਆਪਣੇ ਆਪ ਨਾਲ ਗੁਣਨਫਲ ਦਾ ਵਰਗਮੂਲ ਉਹੀ ਸੰਖਿਆ ਹੁੰਦੀ ਹੈ।`,
      ));
    } else if (powerForm && Number(powerForm[2]) === n) {
      const f = `${sym}(${powerForm[1]}${superscript(BigInt(n))}) = ${powerForm[1]}`;
      pushTri(lines, tri(
        `No need to expand: ${f}, because the root and the power undo each other.`,
        `घात खोलने की ज़रूरत नहीं: ${f}, क्योंकि मूल और घात एक-दूसरे को रद्द कर देते हैं।`,
        `ਘਾਤ ਖੋਲ੍ਹਣ ਦੀ ਲੋੜ ਨਹੀਂ: ${f}, ਕਿਉਂਕਿ ਮੂਲ ਅਤੇ ਘਾਤ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਰੱਦ ਕਰ ਦਿੰਦੇ ਹਨ।`,
      ));
    } else {
      const shownText = /^[\d./]+$/u.test(insideText) ? insideText : fmt(inside);
      for (const line of rootLine(n, shownText, inside, root)) pushTri(lines, line);
    }
    const rootText = /\./u.test(insideText) ? showDecimal(root) : fmt(root);
    text = text.slice(0, m.index) + rootText + text.slice(m.index + m[0].length);
  }
  return text;
}

/** Replace "a!/b!" by its value, pushing the cancelling line. */
function resolveFactorialRatios(source: string, lines: TriLines): string {
  return source.replace(/(\d+)!\/(\d+)!/gu, (whole, a: string, b: string) => {
    const big = BigInt(a);
    const small = BigInt(b);
    if (small >= big) return whole;
    const factors: bigint[] = [];
    for (let i = big; i > small; i -= 1n) factors.push(i);
    const value = factors.reduce((x, y) => x * y, 1n);
    const chain = factors.map(String).join(" × ");
    const shown = factors.length > 1 ? `${chain} = ${value}` : `${value}`;
    pushTri(lines, tri(
      `${a}! = ${chain} × ${b}!, so ${b}! cancels: ${a}!/${b}! = ${shown}.`,
      `${a}! = ${chain} × ${b}!, इसलिए ${b}! कट जाता है: ${a}!/${b}! = ${shown}।`,
      `${a}! = ${chain} × ${b}!, ਇਸ ਲਈ ${b}! ਕੱਟ ਜਾਂਦਾ ਹੈ: ${a}!/${b}! = ${shown}।`,
    ));
    return String(value);
  });
}

/* ------------------------------------------------------------------ */
/* Evaluate types                                                      */
/* ------------------------------------------------------------------ */

const EVALUATE = /^(?:Evaluate|Find the exact value of|Simplify|What is the value of|What is) (.+?)(?:\.|\?)(?: Give the answer as a reduced fraction\.)?$/u;

function evaluateOpener(n: number, expression: string): Tri | undefined {
  if (n === 53) {
    return tri(
      "Work out the power first, then the rest in order.",
      "पहले घात निकालिए, फिर बाकी गणना क्रम से कीजिए।",
      "ਪਹਿਲਾਂ ਘਾਤ ਕੱਢੋ, ਫਿਰ ਬਾਕੀ ਗਣਨਾ ਕ੍ਰਮ ਨਾਲ ਕਰੋ।",
    );
  }
  if (n === 54) {
    return tri(
      "Any non-zero number to the power 0 is 1, and to the power 1 it stays the same.",
      "किसी भी शून्येतर संख्या की घात 0 हो तो मान 1 होता है, और घात 1 हो तो संख्या वही रहती है।",
      "ਕਿਸੇ ਵੀ ਗੈਰ-ਸਿਫ਼ਰ ਸੰਖਿਆ ਦੀ ਘਾਤ 0 ਹੋਵੇ ਤਾਂ ਮੁੱਲ 1 ਹੁੰਦਾ ਹੈ, ਅਤੇ ਘਾਤ 1 ਹੋਵੇ ਤਾਂ ਸੰਖਿਆ ਉਹੀ ਰਹਿੰਦੀ ਹੈ।",
    );
  }
  if (n === 55) {
    const m = /\(-(\d+)\)\^(\d+)/u.exec(expression);
    if (!m) return undefined;
    const even = Number(m[2]) % 2 === 0;
    const p = `(−${m[1]})${superscript(BigInt(m[2]!))}`;
    return even
      ? tri(
        `In ${p} the bracket makes −${m[1]} the base. The power ${m[2]} is even, so the result is positive.`,
        `${p} में कोष्ठक के कारण −${m[1]} आधार है। घात ${m[2]} सम है, इसलिए परिणाम धनात्मक होगा।`,
        `${p} ਵਿੱਚ ਬਰੈਕਟ ਕਾਰਨ −${m[1]} ਆਧਾਰ ਹੈ। ਘਾਤ ${m[2]} ਜਿਸਤ ਹੈ, ਇਸ ਲਈ ਨਤੀਜਾ ਧਨਾਤਮਕ ਹੋਵੇਗਾ।`,
      )
      : tri(
        `In ${p} the bracket makes −${m[1]} the base. The power ${m[2]} is odd, so the result stays negative.`,
        `${p} में कोष्ठक के कारण −${m[1]} आधार है। घात ${m[2]} विषम है, इसलिए परिणाम ऋणात्मक रहेगा।`,
        `${p} ਵਿੱਚ ਬਰੈਕਟ ਕਾਰਨ −${m[1]} ਆਧਾਰ ਹੈ। ਘਾਤ ${m[2]} ਟਾਂਕ ਹੈ, ਇਸ ਲਈ ਨਤੀਜਾ ਰਿਣਾਤਮਕ ਰਹੇਗਾ।`,
      );
  }
  if (n === 61 || n === 66) {
    return tri(
      "Replace each root and factorial part by its exact value, then finish in the usual order.",
      "हर मूल और क्रमगुणित वाले भाग को उसके सटीक मान से बदलिए, फिर सामान्य क्रम से हल कीजिए।",
      "ਹਰ ਮੂਲ ਅਤੇ ਕ੍ਰਮਗੁਣਿਤ ਵਾਲੇ ਹਿੱਸੇ ਨੂੰ ਉਸ ਦੇ ਸਟੀਕ ਮੁੱਲ ਨਾਲ ਬਦਲੋ, ਫਿਰ ਆਮ ਕ੍ਰਮ ਨਾਲ ਹੱਲ ਕਰੋ।",
    );
  }
  if (n === 63 || n === 183) {
    return tri(
      "Start with the innermost root and work outwards.",
      "सबसे भीतरी मूल से शुरू करके बाहर की ओर चलिए।",
      "ਸਭ ਤੋਂ ਅੰਦਰਲੇ ਮੂਲ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਬਾਹਰ ਵੱਲ ਚੱਲੋ।",
    );
  }
  return undefined;
}

function evaluateLines(n: number, stem: string, answer: string): TriLines | undefined {
  const m = EVALUATE.exec(stem.trim());
  if (!m) return undefined;
  const expression = m[1]!.trim();
  const lines = emptyLines();
  const opener = evaluateOpener(n, expression);
  if (opener) pushTri(lines, opener);
  if (n === 56) return fractionPower(expression, answer, lines);
  let rest = resolveRoots(expression, lines);
  if (rest === undefined) return undefined;
  rest = resolveFactorialRatios(rest, lines);
  const node = parseExpression(rest);
  if (!node) return undefined;
  if (node.k === "num") {
    if (!sameAnswer(node.v, answer)) return undefined;
    pushTri(lines, answerLine(answer));
    return lines;
  }
  const clean = rest.replace(/(?<=\S) - /gu, " − ");
  if (/\d\.\d/u.test(clean)) {
    const mixed = evaluateMixed(clean);
    if (!mixed || !sameAnswer(mixed.value.v, answer)) return undefined;
    addAll(lines, mixed.lines);
    pushTri(lines, answerLine(answer));
    return lines;
  }
  const worked = evaluateExpressionText(clean);
  if (!worked || !sameAnswer(worked.value, answer)) return undefined;
  addAll(lines, worked.lines);
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-056: (a/b)^n ---------------------------------------------------- */
function fractionPower(expression: string, answer: string, lines: TriLines): TriLines | undefined {
  const m = /^\((\d+)\/(\d+)\)\^(\d+)$/u.exec(expression);
  if (!m) return undefined;
  const base = R(BigInt(m[1]!), BigInt(m[2]!));
  const n = Number(m[3]);
  const p = superscript(BigInt(n));
  const raw = `${m[1]}/${m[2]}`;
  if (fmt(base) !== raw) {
    pushTri(lines, tri(
      `Reduce the fraction first: ${raw} = ${fmt(base)}. This keeps the numbers small.`,
      `पहले भिन्न को सरल कीजिए: ${raw} = ${fmt(base)}। इससे संख्याएँ छोटी रहती हैं।`,
      `ਪਹਿਲਾਂ ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ: ${raw} = ${fmt(base)}। ਇਸ ਨਾਲ ਸੰਖਿਆਵਾਂ ਛੋਟੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।`,
    ));
  }
  const value = powRational(base, BigInt(n));
  const f = `(${fmt(base)})${p} = ${base.numerator}${p}/${base.denominator}${p} = ${fmt(value)}`;
  pushTri(lines, tri(
    `Raise the top and the bottom to the power ${n}: ${f}.`,
    `अंश और हर दोनों पर घात ${n} लगाइए: ${f}।`,
    `ਅੰਸ਼ ਅਤੇ ਹਰ ਦੋਵਾਂ ਉੱਤੇ ਘਾਤ ${n} ਲਗਾਓ: ${f}।`,
  ));
  if (!sameAnswer(value, answer)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-059: n-th root in words ----------------------------------------- */
const ORDINAL: Record<string, number> = { fourth: 4, fifth: 5, sixth: 6, cube: 3, square: 2 };

function ql059(stem: string, answer: string): TriLines | undefined {
  let m = /(fourth|fifth|sixth) root of (\d+)\??\.?$/u.exec(stem.trim());
  let n: number;
  let x: bigint;
  if (m) {
    n = ORDINAL[m[1]!]!;
    x = BigInt(m[2]!);
  } else {
    m = /^Which positive number raised to the power (\d+) equals (\d+)\?$/u.exec(stem.trim());
    if (!m) return undefined;
    n = Number(m[1]);
    x = BigInt(m[2]!);
  }
  const root = exactIntRoot(x, n);
  if (root === undefined || !sameAnswer(R(root), answer)) return undefined;
  const lines = emptyLines();
  const chain = Array.from({ length: n }, () => String(root)).join(" × ");
  pushTri(lines, tri(
    `Look for the positive number that, used ${n} times in a product, gives ${x}: ${chain} = ${x}.`,
    `वह धनात्मक संख्या खोजिए जिसे ${n} बार आपस में गुणा करने पर ${x} मिले: ${chain} = ${x}।`,
    `ਉਹ ਧਨਾਤਮਕ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਨੂੰ ${n} ਵਾਰ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰਨ ਉੱਤੇ ${x} ਮਿਲੇ: ${chain} = ${x}।`,
  ));
  const f = `${rootSymbol(n)}${x} = ${root}`;
  pushTri(lines, tri(`So ${f}.`, `इसलिए ${f}।`, `ਇਸ ਲਈ ${f}।`));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-064: n! ------------------------------------------------------------ */
function ql064(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+)(?:!| factorial)/u.exec(stem);
  if (!m) return undefined;
  const k = BigInt(m[1]!);
  if (k < 1n || k > 12n) return undefined;
  const value = factorial(k);
  if (!sameAnswer(R(value), answer)) return undefined;
  const chain = Array.from({ length: Number(k) }, (_, i) => String(Number(k) - i)).join(" × ");
  const lines = emptyLines();
  pushTri(lines, tri(
    `${k}! means multiply every whole number from ${k} down to 1: ${k}! = ${chain} = ${value}.`,
    `${k}! का अर्थ है ${k} से 1 तक की सभी पूर्ण संख्याओं का गुणा: ${k}! = ${chain} = ${value}।`,
    `${k}! ਦਾ ਅਰਥ ਹੈ ${k} ਤੋਂ 1 ਤੱਕ ਦੀਆਂ ਸਾਰੀਆਂ ਪੂਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਾ: ${k}! = ${chain} = ${value}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-065: a!/b! --------------------------------------------------------- */
function ql065(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+!\/\d+!)/u.exec(stem);
  if (!m) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Do not work out both factorials. Expand the bigger one only until the smaller one appears, then cancel.",
    "दोनों क्रमगुणित पूरे मत निकालिए। बड़े वाले को तब तक खोलिए जब तक छोटा वाला न आ जाए, फिर काटिए।",
    "ਦੋਵੇਂ ਕ੍ਰਮਗੁਣਿਤ ਪੂਰੇ ਨਾ ਕੱਢੋ। ਵੱਡੇ ਨੂੰ ਤਦ ਤੱਕ ਖੋਲ੍ਹੋ ਜਦ ਤੱਕ ਛੋਟਾ ਨਾ ਆ ਜਾਵੇ, ਫਿਰ ਕੱਟੋ।",
  ));
  const rest = resolveFactorialRatios(m[1]!, lines);
  const value = parseRationalText(rest);
  if (!value || !sameAnswer(value, answer)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-067: a^x = N ------------------------------------------------------- */
function ql067(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+)\^x (?:= |equal )(\d+)/u.exec(stem);
  if (!m) return undefined;
  const a = BigInt(m[1]!);
  const target = BigInt(m[2]!);
  let x = 0n;
  let p = 1n;
  while (p < target && x < 40n) { p *= a; x += 1n; }
  if (p !== target || !sameAnswer(R(x), answer)) return undefined;
  const lines = emptyLines();
  if (x === 0n) {
    pushTri(lines, tri(
      `Any non-zero number to the power 0 is 1, so ${a}⁰ = 1 and x = 0.`,
      `किसी भी शून्येतर संख्या की घात 0 पर मान 1 होता है, इसलिए ${a}⁰ = 1 और x = 0।`,
      `ਕਿਸੇ ਵੀ ਗੈਰ-ਸਿਫ਼ਰ ਸੰਖਿਆ ਦੀ ਘਾਤ 0 ਉੱਤੇ ਮੁੱਲ 1 ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${a}⁰ = 1 ਅਤੇ x = 0।`,
    ));
  } else if (x === 1n) {
    pushTri(lines, tri(
      `${a}¹ = ${a}, so x = 1.`,
      `${a}¹ = ${a}, इसलिए x = 1।`,
      `${a}¹ = ${a}, ਇਸ ਲਈ x = 1।`,
    ));
  } else {
    const chain = Array.from({ length: Number(x) }, () => String(a)).join(" × ");
    pushTri(lines, tri(
      `Write ${target} as a product of ${a}s: ${target} = ${chain} = ${a}${superscript(x)}.`,
      `${target} को ${a} के गुणनफल के रूप में लिखिए: ${target} = ${chain} = ${a}${superscript(x)}।`,
      `${target} ਨੂੰ ${a} ਦੇ ਗੁਣਨਫਲ ਵਜੋਂ ਲਿਖੋ: ${target} = ${chain} = ${a}${superscript(x)}।`,
    ));
    pushTri(lines, tri(
      `There are ${x} factors of ${a}, so x = ${x}.`,
      `${a} के ${x} गुणनखंड हैं, इसलिए x = ${x}।`,
      `${a} ਦੇ ${x} ਗੁਣਨਖੰਡ ਹਨ, ਇਸ ਲਈ x = ${x}।`,
    ));
  }
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-068: missing radicand ------------------------------------------- */
function ql068(stem: string, answer: string): TriLines | undefined {
  const m = /(square|cube|fourth|fifth) root(?: of □)? (?:is |= )?(\d+)|(\d+) as its exact (square|cube|fourth|fifth) root|exact (square|cube|fourth|fifth) root (\d+)/u.exec(stem);
  if (!m) return undefined;
  const word = m[1] ?? m[4] ?? m[5]!;
  const r = BigInt(m[2] ?? m[3] ?? m[6]!);
  const n = ORDINAL[word]!;
  const value = r ** BigInt(n);
  if (!sameAnswer(R(value), answer)) return undefined;
  const chain = Array.from({ length: n }, () => String(r)).join(" × ");
  const lines = emptyLines();
  pushTri(lines, tri(
    `Undo the root by raising ${r} to the power ${n}: ${r}${superscript(BigInt(n))} = ${chain} = ${value}.`,
    `मूल को उलटने के लिए ${r} पर घात ${n} लगाइए: ${r}${superscript(BigInt(n))} = ${chain} = ${value}।`,
    `ਮੂਲ ਨੂੰ ਉਲਟਾਉਣ ਲਈ ${r} ਉੱਤੇ ਘਾਤ ${n} ਲਗਾਓ: ${r}${superscript(BigInt(n))} = ${chain} = ${value}।`,
  ));
  const check = `${rootSymbol(n)}${value} = ${r}`;
  pushTri(lines, tri(`Check: ${check}.`, `जाँच: ${check}।`, `ਜਾਂਚ: ${check}।`));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-069: compare A and B --------------------------------------------- */
function sideValue(text: string, label: string, lines: TriLines): Rational | undefined {
  const local = emptyLines();
  const rest = resolveRoots(text, local);
  if (rest === undefined) return undefined;
  const node = parseExpression(rest);
  if (!node) return undefined;
  const value = valueOf(node);
  if (local.en.length) {
    for (const lang of LANGS) lines[lang].push(...local[lang].map((line) => `${label}: ${line}`));
  } else {
    const f = `${label} = ${prettyPowers(text)} = ${fmt(value)}`;
    pushTri(lines, tri(`${f}.`, `${f}।`, `${f}।`));
  }
  return value;
}

function ql069(stem: string, answer: string): TriLines | undefined {
  const m = /A = (.+?),? (?:and )?B = (.+?)(?:\.|\?)?$/u.exec(stem.trim())
    ?? /comparison between (.+) and (.+?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Work out both values exactly, then compare the numbers, not the way they are written.",
    "दोनों मान सटीक निकालिए, फिर संख्याओं की तुलना कीजिए, उनके लिखने के ढंग की नहीं।",
    "ਦੋਵੇਂ ਮੁੱਲ ਸਟੀਕ ਕੱਢੋ, ਫਿਰ ਸੰਖਿਆਵਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ, ਉਨ੍ਹਾਂ ਦੇ ਲਿਖਣ ਦੇ ਢੰਗ ਦੀ ਨਹੀਂ।",
  ));
  const a = sideValue(m[1]!.trim(), "A", lines);
  const b = sideValue(m[2]!.trim(), "B", lines);
  if (!a || !b) return undefined;
  const d = subtractRational(a, b).numerator;
  const rel = d > 0n ? "A > B" : d < 0n ? "A < B" : "A = B";
  if (rel !== answer.trim()) return undefined;
  const sym = rel.slice(2, 3);
  pushTri(lines, tri(
    `${fmt(a)} ${sym} ${fmt(b)}, so ${rel}.`,
    `${fmt(a)} ${sym} ${fmt(b)}, इसलिए ${rel}।`,
    `${fmt(a)} ${sym} ${fmt(b)}, ਇਸ ਲਈ ${rel}।`,
  ));
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-070 / QL-071: first wrong step ---------------------------------- */
function stepCheck(stem: string, answer: string): TriLines | undefined {
  const head = /evaluates (.+?):\s*$/mu.exec(stem)?.[1];
  if (!head) return undefined;
  const steps = [...stem.matchAll(/^Step (\d+): (.+)$/gmu)].map((s) => ({ k: Number(s[1]), text: s[2]!.trim() }));
  if (steps.length !== 3) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Check each step against the true value. The first step that does not match is the error.",
    "हर चरण को सही मान से मिलाइए। जो पहला चरण मेल नहीं खाता, वही गलती है।",
    "ਹਰ ਕਦਮ ਨੂੰ ਸਹੀ ਮੁੱਲ ਨਾਲ ਮਿਲਾਓ। ਜੋ ਪਹਿਲਾ ਕਦਮ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ, ਉਹੀ ਗਲਤੀ ਹੈ।",
  ));
  const truths: Rational[] = [];
  let wrong: number | undefined;
  for (const step of steps) {
    let left: string;
    let shown: Rational | undefined;
    let truth: Rational | undefined;
    const final = /^The value is (.+)$/u.exec(step.text);
    if (final) {
      left = truths.map((x) => fmt(x)).join(" + ");
      shown = parseRationalText(final[1]!);
      truth = truths.reduce((x, y) => addRational(x, y), R(0n));
    } else {
      const eqm = /^(.+) = (.+)$/u.exec(step.text);
      if (!eqm) return undefined;
      const scratch = emptyLines();
      let rest = resolveRoots(eqm[1]!, scratch);
      if (rest === undefined) return undefined;
      rest = resolveFactorialRatios(rest, scratch);
      const node = parseExpression(rest);
      if (!node) return undefined;
      truth = valueOf(node);
      shown = parseRationalText(eqm[2]!);
      left = prettyPowers(eqm[1]!.replace(/\\\(\s*\\sqrt\{(\d+)\}\s*\\\)/gu, "√$1"));
      truths.push(truth);
    }
    if (!shown || !truth) return undefined;
    if (!eq(shown, truth)) {
      wrong = step.k;
      pushTri(lines, tri(
        `Step ${step.k}: ${left} = ${fmt(truth)}, not ${fmt(shown)}. This is the first wrong step.`,
        `चरण ${step.k}: ${left} = ${fmt(truth)}, ${fmt(shown)} नहीं। यही पहला गलत चरण है।`,
        `ਕਦਮ ${step.k}: ${left} = ${fmt(truth)}, ${fmt(shown)} ਨਹੀਂ। ਇਹੀ ਪਹਿਲਾ ਗਲਤ ਕਦਮ ਹੈ।`,
      ));
      break;
    }
    pushTri(lines, tri(
      `Step ${step.k}: ${left} = ${fmt(truth)}, correct.`,
      `चरण ${step.k}: ${left} = ${fmt(truth)}, सही।`,
      `ਕਦਮ ${step.k}: ${left} = ${fmt(truth)}, ਸਹੀ।`,
    ));
  }
  if (wrong === undefined) {
    if (answer.trim() !== "No error") return undefined;
    pushTri(lines, tri("Answer: No error.", "अतः उत्तर: कोई त्रुटि नहीं।", "ਇਸ ਲਈ ਉੱਤਰ: ਕੋਈ ਗਲਤੀ ਨਹੀਂ।"));
    return lines;
  }
  if (`Step ${wrong}` !== answer.trim()) return undefined;
  pushTri(lines, tri(`Answer: Step ${wrong}.`, `अतः उत्तर चरण ${wrong} है।`, `ਇਸ ਲਈ ਉੱਤਰ ਕਦਮ ${wrong} ਹੈ।`));
  return lines;
}

export function buildSapCp004NativeLines(qlId: string, stem: string, answer: string): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  try {
    if (n === 59) return ql059(stem, answer);
    if (n === 64) return ql064(stem, answer);
    if (n === 65) return ql065(stem, answer);
    if (n === 67) return ql067(stem, answer);
    if (n === 68) return ql068(stem, answer);
    if (n === 69) return ql069(stem, answer);
    if (n === 70 || n === 71) return stepCheck(stem, answer);
    if ((n >= 53 && n <= 66) || n === 183) return evaluateLines(n, stem, answer);
  } catch {
    return undefined;
  }
  return undefined;
}
