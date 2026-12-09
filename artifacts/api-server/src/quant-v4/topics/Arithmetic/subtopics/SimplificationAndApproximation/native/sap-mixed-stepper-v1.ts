/**
 * Step-by-step evaluation for expressions that mix decimals, percentages and
 * fractions (SAP-CP-003 and SAP-CP-006). Decimals stay decimals when only
 * decimals meet; a percentage is written as its fraction (37.5% = 3/8), which
 * is the usual exam shortcut; a decimal meeting a fraction is turned into a
 * fraction. Every line is computed exactly with rationals.
 */
import { addRational, divideRational, multiplyRational, rational, subtractRational, type Rational } from "../shared/exact-rational";
import {
  additiveChain,
  emptyLines,
  fmt,
  isInt,
  parseExpression,
  productChain,
  pushTri,
  toDecimal,
  tri,
  type ExprNode,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";

type Kind = "dec" | "frac" | "pct";
export interface MixedValue {
  v: Rational;
  /** Text as it should be shown when this value is used next. */
  text: string;
  kind: Kind;
}

const BRACKET = tri("In the bracket, ", "कोष्ठक में ", "ਬਰੈਕਟ ਵਿੱਚ ");

function prefixed(prefix: Tri | undefined, body: Tri): Tri {
  if (!prefix) return body;
  const en = /^[A-Z][a-z]/u.test(body.en) ? body.en[0]!.toLowerCase() + body.en.slice(1) : body.en;
  return tri(prefix.en + en, prefix.hi + body.hi, prefix.pa + body.pa);
}

function decimalPlaces(text: string): number {
  const m = /\.(\d+)/u.exec(text);
  return m ? m[1]!.length : 0;
}

/** Show a value as a decimal when it terminates, else as a fraction. */
export function showDecimal(value: Rational): string {
  return toDecimal(value) ?? fmt(value);
}

function fracText(x: MixedValue): string {
  return x.kind === "frac" ? x.text : fmt(x.v);
}

function wrap(text: string): string {
  return text.startsWith("−") ? `(${text})` : text;
}

let PREFER_FRACTION = false;

function resultValue(v: Rational, inputs: readonly MixedValue[]): MixedValue {
  if (isInt(v)) return { v, text: fmt(v), kind: "dec" };
  const onlyDecimalish = PREFER_FRACTION
    ? inputs.every((x) => x.kind === "dec")
    : inputs.every((x) => x.kind !== "frac");
  const dec = toDecimal(v);
  if (onlyDecimalish && dec) return { v, text: dec, kind: "dec" };
  return { v, text: fmt(v), kind: "frac" };
}

export interface MixedContext {
  lines: TriLines;
}

function addLine(ctx: MixedContext, prefix: Tri | undefined, body: Tri) {
  pushTri(ctx.lines, prefixed(prefix, body));
}

function evalNode(node: ExprNode, ctx: MixedContext, prefix: Tri | undefined): MixedValue {
  switch (node.k) {
    case "num": {
      const kind: Kind = node.text.endsWith("%") ? "pct" : node.text.includes("/") ? "frac" : "dec";
      return { v: node.v, text: node.text, kind };
    }
    case "grp": {
      const inner = node.e;
      if (inner.k === "num") return evalNode(inner, ctx, prefix);
      return evalNode(inner, ctx, BRACKET);
    }
    case "neg": {
      const inner = evalNode(node.e, ctx, prefix);
      const v = rational(-inner.v.numerator, inner.v.denominator);
      return { v, text: inner.kind === "dec" ? showDecimal(v) : fmt(v), kind: inner.kind === "pct" ? "frac" : inner.kind };
    }
    case "bin": {
      const a = evalNode(node.l, ctx, prefix);
      const b = evalNode(node.r, ctx, prefix);
      return binary(node.op, a, b, ctx, prefix);
    }
    default:
      throw new Error(`unsupported node ${node.k}`);
  }
}

function binary(op: string, a: MixedValue, b: MixedValue, ctx: MixedContext, prefix: Tri | undefined): MixedValue {
  if (op === "+" || op === "-") {
    const sym = op === "+" ? "+" : "−";
    const v = op === "+" ? addRational(a.v, b.v) : subtractRational(a.v, b.v);
    const out = resultValue(v, [a, b]);
    let chain: string;
    if (a.kind === "dec" && b.kind === "dec") {
      chain = `${a.text} ${sym} ${wrap(b.text)} = ${out.text}`;
    } else {
      const ac = additiveChain(a.v, b.v, op, fracText(a), fracText(b)).chain;
      const original = `${a.text} ${sym} ${wrap(b.text)}`;
      chain = ac.startsWith(original) ? ac : `${original} = ${ac}`;
      if (!chain.endsWith(` ${out.text}`) && !chain.endsWith(`= ${out.text}`)) chain = `${chain} = ${out.text}`;
    }
    addLine(ctx, prefix, op === "+"
      ? tri(`Add: ${chain}.`, `जोड़िए: ${chain}।`, `ਜੋੜੋ: ${chain}।`)
      : tri(`Subtract: ${chain}.`, `घटाइए: ${chain}।`, `ਘਟਾਓ: ${chain}।`));
    return out;
  }
  if (op === "×" || op === "of") {
    const v = multiplyRational(a.v, b.v);
    const out = resultValue(v, [a, b]);
    const word = op === "of" ? "of" : "×";
    if (a.kind === "dec" && b.kind === "dec") {
      const pa = decimalPlaces(a.text);
      const pb = decimalPlaces(b.text);
      if (pa > 0 && pb > 0 && a.v.numerator > 0n && b.v.numerator > 0n) {
        const A = a.text.replace(".", "").replace(/^0+(?=\d)/u, "");
        const B = b.text.replace(".", "").replace(/^0+(?=\d)/u, "");
        const P = BigInt(A) * BigInt(B);
        const k = pa + pb;
        const whole = `${A} × ${B} = ${P}`;
        const res = `${a.text} × ${b.text} = ${out.text}`;
        addLine(ctx, prefix, tri(
          `Multiply as whole numbers, then place the point: ${whole}, and ${pa} + ${pb} = ${k} decimal places give ${res}.`,
          `पूर्ण संख्याओं की तरह गुणा करके दशमलव लगाइए: ${whole}, और ${pa} + ${pb} = ${k} दशमलव स्थानों से ${res}।`,
          `ਪੂਰੀਆਂ ਸੰਖਿਆਵਾਂ ਵਾਂਗ ਗੁਣਾ ਕਰਕੇ ਦਸ਼ਮਲਵ ਲਗਾਓ: ${whole}, ਅਤੇ ${pa} + ${pb} = ${k} ਦਸ਼ਮਲਵ ਸਥਾਨਾਂ ਨਾਲ ${res}।`,
        ));
        return out;
      }
      const chain = `${a.text} ${word} ${wrap(b.text)} = ${out.text}`;
      const neutral = `${a.text} × ${wrap(b.text)} = ${out.text}`;
      addLine(ctx, prefix, tri(`Multiply: ${chain}.`, `गुणा कीजिए: ${neutral}।`, `ਗੁਣਾ ਕਰੋ: ${neutral}।`));
      return out;
    }
    const pc = productChain(a.v, b.v, fracText(a), fracText(b)).chain;
    const tail = pc.endsWith(out.text) ? pc : `${pc} = ${out.text}`;
    const converted = a.kind === "pct" || b.kind === "pct" || (a.kind === "dec" && !isInt(a.v)) || (b.kind === "dec" && !isInt(b.v));
    const enHead = `${a.text} ${word} ${wrap(b.text)}`;
    const neutralHead = `${a.text} × ${wrap(b.text)}`;
    const en = converted ? `${enHead} = ${tail}` : tail.replace(" × ", ` ${word} `);
    const neutral = converted ? `${neutralHead} = ${tail}` : tail;
    if (a.kind === "pct" || b.kind === "pct") {
      addLine(ctx, prefix, tri(
        `Write the percentage as a fraction: ${en}.`,
        `प्रतिशत को भिन्न में लिखिए: ${neutral}।`,
        `ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ: ${neutral}।`,
      ));
    } else if (op === "of") {
      addLine(ctx, prefix, tri(`"of" means ×: ${en}.`, `"का" का अर्थ × है: ${neutral}।`, `"ਦਾ" ਦਾ ਅਰਥ × ਹੈ: ${neutral}।`));
    } else {
      addLine(ctx, prefix, tri(`Multiply: ${en}.`, `गुणा कीजिए: ${neutral}।`, `ਗੁਣਾ ਕਰੋ: ${neutral}।`));
    }
    return out;
  }
  if (op === "÷") {
    if (b.v.numerator === 0n) throw new Error("division by zero");
    const v = divideRational(a.v, b.v);
    const out = resultValue(v, [a, b]);
    if (a.kind === "dec" && b.kind === "dec") {
      const k = Math.max(decimalPlaces(a.text), decimalPlaces(b.text));
      if (k > 0 && !isInt(b.v)) {
        const scale = 10n ** BigInt(k);
        const A = multiplyRational(a.v, rational(scale, 1n));
        const B = multiplyRational(b.v, rational(scale, 1n));
        const chain = `${a.text} ÷ ${b.text} = ${showDecimal(A)} ÷ ${showDecimal(B)} = ${out.text}`;
        addLine(ctx, prefix, tri(
          `Multiply both numbers by ${scale} to clear the decimals: ${chain}.`,
          `दशमलव हटाने के लिए दोनों संख्याओं को ${scale} से गुणा कीजिए: ${chain}।`,
          `ਦਸ਼ਮਲਵ ਹਟਾਉਣ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${scale} ਨਾਲ ਗੁਣਾ ਕਰੋ: ${chain}।`,
        ));
        return out;
      }
      const chain = `${a.text} ÷ ${b.text} = ${out.text}`;
      addLine(ctx, prefix, tri(`Divide: ${chain}.`, `भाग दीजिए: ${chain}।`, `ਭਾਗ ਕਰੋ: ${chain}।`));
      return out;
    }
    const recip = rational(b.v.denominator, b.v.numerator);
    const pc = productChain(a.v, recip, fracText(a), fmt(recip)).chain;
    const tail = pc.endsWith(out.text) ? pc : `${pc} = ${out.text}`;
    const chain = `${a.text} ÷ ${wrap(b.text)} = ${tail}`;
    addLine(ctx, prefix, tri(
      `Divide by multiplying with the reciprocal: ${chain}.`,
      `व्युत्क्रम से गुणा करके भाग दीजिए: ${chain}।`,
      `ਉਲਟ ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਭਾਗ ਕਰੋ: ${chain}।`,
    ));
    return out;
  }
  throw new Error(`unsupported op ${op}`);
}

export function evaluateMixed(
  source: string,
  options: { preferFraction?: boolean } = {},
): { value: MixedValue; lines: TriLines; node: ExprNode } | undefined {
  const node = parseExpression(source);
  if (!node) return undefined;
  const ctx: MixedContext = { lines: emptyLines() };
  PREFER_FRACTION = Boolean(options.preferFraction);
  try {
    const root = node.k === "grp" ? node.e : node;
    const value = evalNode(root, ctx, undefined);
    return { value, lines: ctx.lines, node };
  } catch {
    return undefined;
  }
}

/** Final form line when the answer is asked as a decimal or as a fraction. */
export function convertToAnswerForm(value: MixedValue, answer: string): Tri | undefined {
  const wantsDecimal = /\.\d/u.test(answer);
  const wantsFraction = /\//u.test(answer);
  if (wantsDecimal && value.kind === "frac") {
    const dec = toDecimal(value.v);
    if (!dec) return undefined;
    return tri(`As a decimal, ${value.text} = ${dec}.`, `दशमलव में ${value.text} = ${dec}।`, `ਦਸ਼ਮਲਵ ਵਿੱਚ ${value.text} = ${dec}।`);
  }
  if (wantsFraction && value.kind !== "frac") {
    return tri(`As a fraction, ${value.text} = ${fmt(value.v)}.`, `भिन्न में ${value.text} = ${fmt(value.v)}।`, `ਭਿੰਨ ਵਿੱਚ ${value.text} = ${fmt(value.v)}।`);
  }
  return undefined;
}

