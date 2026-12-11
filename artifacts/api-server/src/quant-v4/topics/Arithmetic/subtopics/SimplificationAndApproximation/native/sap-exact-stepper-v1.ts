/**
 * SAP native exact stepper (v1).
 *
 * Parses the arithmetic expression exactly as the student sees it in the stem
 * and produces worked steps in English, Hindi and Punjabi from those same
 * numbers. Every value is exact (bigint rationals); callers compare the final
 * value with the frozen answer and fall back to the old text on any mismatch.
 */
import {
  addRational,
  divideRational,
  gcdBigInt,
  multiplyRational,
  powRational,
  rational,
  subtractRational,
  type Rational,
} from "../shared/exact-rational";

export type SapLang = "en" | "hi" | "pa";
export const SAP_LANGS: readonly SapLang[] = ["en", "hi", "pa"];
export type Tri = Record<SapLang, string>;
export type TriLines = Record<SapLang, string[]>;

export function tri(en: string, hi: string, pa: string): Tri {
  return { en, hi, pa };
}

export function emptyLines(): TriLines {
  return { en: [], hi: [], pa: [] };
}

export function pushTri(lines: TriLines, line: Tri) {
  if (lines.en[lines.en.length - 1] === line.en) return; // identical consecutive step (e.g. 1 2/5 − 1 2/5)
  for (const lang of SAP_LANGS) lines[lang].push(line[lang]);
}

/* ------------------------------------------------------------------ */
/* Rational helpers                                                    */
/* ------------------------------------------------------------------ */

export const R = (n: bigint | number, d: bigint | number = 1n) => rational(BigInt(n), BigInt(d));

export function isInt(value: Rational) {
  return value.denominator === 1n;
}

export function eq(a: Rational, b: Rational) {
  return a.numerator === b.numerator && a.denominator === b.denominator;
}

function abs(value: bigint) {
  return value < 0n ? -value : value;
}

export function lcm(a: bigint, b: bigint) {
  return abs(a * b) / gcdBigInt(a, b);
}

/** Display a rational with a typographic minus. */
export function fmt(value: Rational, wrapNegative = false): string {
  const body = value.denominator === 1n
    ? abs(value.numerator).toString()
    : `${abs(value.numerator)}/${value.denominator}`;
  if (value.numerator >= 0n) return body;
  return wrapNegative ? `(−${body})` : `−${body}`;
}

/** Terminating decimal text for a rational ("1.375"), or undefined if it recurs. */
export function toDecimal(value: Rational, maxPlaces = 8): string | undefined {
  let d = value.denominator;
  let twos = 0;
  let fives = 0;
  while (d % 2n === 0n) { d /= 2n; twos += 1; }
  while (d % 5n === 0n) { d /= 5n; fives += 1; }
  if (d !== 1n) return undefined;
  const places = Math.max(twos, fives);
  if (places > maxPlaces) return undefined;
  const scale = 10n ** BigInt(places);
  const scaled = (abs(value.numerator) * scale) / value.denominator;
  const whole = scaled / scale;
  const frac = places ? (scaled % scale).toString().padStart(places, "0") : "";
  const body = places ? `${whole}.${frac}` : `${whole}`;
  return value.numerator < 0n ? `−${body}` : body;
}

/** Parse an answer/option string such as "-2/15", "−3", "1 2/5", "0.6". */
export function parseRationalText(raw: string): Rational | undefined {
  const text = raw.trim().replace(/[−–]/gu, "-");
  let m = /^(-?)(\d+) (\d+)\/(\d+)$/u.exec(text);
  if (m) {
    const whole = BigInt(m[2]!);
    const value = addRational(R(whole), R(BigInt(m[3]!), BigInt(m[4]!)));
    return m[1] ? rational(-value.numerator, value.denominator) : value;
  }
  m = /^(-?\d+)\/(\d+)$/u.exec(text);
  if (m) return R(BigInt(m[1]!), BigInt(m[2]!));
  m = /^(-?\d+(?:\.\d+)?)%$/u.exec(text);
  if (m) {
    const inner = parseRationalText(m[1]!);
    return inner ? R(inner.numerator, inner.denominator * 100n) : undefined;
  }
  m = /^(-?)(\d+)(?:\.(\d+))?$/u.exec(text);
  if (m) {
    const decimals = m[3] ?? "";
    const scale = 10n ** BigInt(decimals.length);
    const value = R(BigInt(m[2]! + decimals), scale);
    return m[1] ? rational(-value.numerator, value.denominator) : value;
  }
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Expression AST + parser                                             */
/* ------------------------------------------------------------------ */

export type BinOp = "+" | "-" | "×" | "÷" | "of";

export type ExprNode =
  | { k: "num"; v: Rational; text: string; mixed?: { whole: bigint; num: bigint; den: bigint } }
  | { k: "bin"; op: BinOp; l: ExprNode; r: ExprNode }
  | { k: "grp"; e: ExprNode }
  | { k: "bar"; n: ExprNode; d: ExprNode }
  | { k: "neg"; e: ExprNode }
  | { k: "pow"; b: ExprNode; e: bigint }
  | { k: "fact"; e: ExprNode };

type Token =
  | { t: "num"; v: Rational; text: string; mixed?: { whole: bigint; num: bigint; den: bigint } }
  | { t: "op"; v: BinOp }
  | { t: "open" }
  | { t: "close" }
  | { t: "barOpen" }
  | { t: "barClose" }
  | { t: "barDiv" }
  | { t: "pow" }
  | { t: "fact" }
  | { t: "neg" };

function tokenize(source: string): Token[] | undefined {
  const text = source.replace(/[−–]/gu, "-").trim();
  const tokens: Token[] = [];
  let i = 0;
  const prevIsValue = () => {
    const last = tokens[tokens.length - 1];
    return !!last && (last.t === "num" || last.t === "close" || last.t === "barClose" || last.t === "fact");
  };
  while (i < text.length) {
    const ch = text[i]!;
    if (/\s/u.test(ch)) { i += 1; continue; }
    const rest = text.slice(i);
    let m = /^(\d+) (\d+)\/(\d+)(?![\d/])/u.exec(rest);
    if (m && !prevIsValue()) {
      const whole = BigInt(m[1]!);
      const num = BigInt(m[2]!);
      const den = BigInt(m[3]!);
      tokens.push({ t: "num", v: addRational(R(whole), R(num, den)), text: m[0], mixed: { whole, num, den } });
      i += m[0].length;
      continue;
    }
    m = /^(\d+)\/(\d+)/u.exec(rest);
    if (m) {
      tokens.push({ t: "num", v: R(BigInt(m[1]!), BigInt(m[2]!)), text: m[0] });
      i += m[0].length;
      continue;
    }
    m = /^\d+(?:\.\d+)?%?/u.exec(rest);
    if (m) {
      const parsed = parseRationalText(m[0]);
      if (!parsed) return undefined;
      tokens.push({ t: "num", v: parsed, text: m[0] });
      i += m[0].length;
      continue;
    }
    if (rest.startsWith("of ") || rest === "of") { tokens.push({ t: "op", v: "of" }); i += 2; continue; }
    if (ch === "+") { tokens.push({ t: "op", v: "+" }); i += 1; continue; }
    if (ch === "-") {
      if (prevIsValue()) tokens.push({ t: "op", v: "-" });
      else tokens.push({ t: "neg" });
      i += 1;
      continue;
    }
    if (ch === "×" || ch === "*") { tokens.push({ t: "op", v: "×" }); i += 1; continue; }
    if (ch === "/" && prevIsValue()) { tokens.push({ t: "op", v: "÷" }); i += 1; continue; }
    if (ch === "÷") { tokens.push({ t: "op", v: "÷" }); i += 1; continue; }
    if (ch === "(" || ch === "[" || ch === "{") {
      if (prevIsValue()) tokens.push({ t: "op", v: "×" }); // implicit multiplication 2(3 + 4)
      tokens.push({ t: "open" });
      i += 1;
      continue;
    }
    if (ch === ")" || ch === "]" || ch === "}") { tokens.push({ t: "close" }); i += 1; continue; }
    if (ch === "⟦") { tokens.push({ t: "barOpen" }); i += 1; continue; }
    if (ch === "⟧") { tokens.push({ t: "barClose" }); i += 1; continue; }
    if (ch === "⁄") { tokens.push({ t: "barDiv" }); i += 1; continue; }
    if (ch === "^") { tokens.push({ t: "pow" }); i += 1; continue; }
    if (ch === "!") { tokens.push({ t: "fact" }); i += 1; continue; }
    return undefined;
  }
  return tokens;
}

export function parseExpression(source: string): ExprNode | undefined {
  const maybeTokens = tokenize(source);
  if (!maybeTokens || !maybeTokens.length) return undefined;
  const tokens: Token[] = maybeTokens;
  let pos = 0;
  const peek = () => tokens[pos];

  function parseAtom(): ExprNode {
    const token = tokens[pos];
    if (!token) throw new Error("unexpected end");
    if (token.t === "num") {
      pos += 1;
      return { k: "num", v: token.v, text: token.text, mixed: token.mixed };
    }
    if (token.t === "neg") {
      pos += 1;
      return { k: "neg", e: parsePostfix() };
    }
    if (token.t === "open") {
      pos += 1;
      const inner = parseSum();
      if (peek()?.t !== "close") throw new Error("missing close");
      pos += 1;
      return { k: "grp", e: inner };
    }
    if (token.t === "barOpen") {
      pos += 1;
      const top = parseSum();
      if (peek()?.t !== "barClose") throw new Error("bar top");
      pos += 1;
      if (peek()?.t !== "barDiv") throw new Error("bar div");
      pos += 1;
      if (peek()?.t !== "barOpen") throw new Error("bar bottom open");
      pos += 1;
      const bottom = parseSum();
      if (peek()?.t !== "barClose") throw new Error("bar bottom close");
      pos += 1;
      return { k: "bar", n: top, d: bottom };
    }
    throw new Error(`unexpected token ${token.t}`);
  }

  function parsePostfix(): ExprNode {
    let node = parseAtom();
    for (;;) {
      const token = peek();
      if (token?.t === "fact") { pos += 1; node = { k: "fact", e: node }; continue; }
      if (token?.t === "pow") {
        pos += 1;
        const exponent = tokens[pos];
        if (exponent?.t !== "num" || !isInt(exponent.v)) throw new Error("bad exponent");
        pos += 1;
        node = { k: "pow", b: node, e: exponent.v.numerator };
        continue;
      }
      return node;
    }
  }

  function parseOf(): ExprNode {
    let node = parsePostfix();
    while (peek()?.t === "op" && (peek() as { v: BinOp }).v === "of") {
      pos += 1;
      node = { k: "bin", op: "of", l: node, r: parsePostfix() };
    }
    return node;
  }

  function parseProduct(): ExprNode {
    let node = parseOf();
    for (;;) {
      const token = peek();
      if (token?.t === "op" && (token.v === "×" || token.v === "÷")) {
        pos += 1;
        node = { k: "bin", op: token.v, l: node, r: parseOf() };
        continue;
      }
      return node;
    }
  }

  function parseSum(): ExprNode {
    let node = parseProduct();
    for (;;) {
      const token = peek();
      if (token?.t === "op" && (token.v === "+" || token.v === "-")) {
        pos += 1;
        node = { k: "bin", op: token.v, l: node, r: parseProduct() };
        continue;
      }
      return node;
    }
  }

  try {
    const node = parseSum();
    return pos === tokens.length ? node : undefined;
  } catch {
    return undefined;
  }
}

/* ------------------------------------------------------------------ */
/* Stepper                                                             */
/* ------------------------------------------------------------------ */

export interface StepContext {
  lines: TriLines;
  /** Number of operations evaluated so far (for "Step n" numbering). */
  count: number;
}

const BRACKET_PREFIX = tri("In the bracket, ", "कोष्ठक में ", "ਬਰੈਕਟ ਵਿੱਚ ");

function prefixed(prefix: Tri | undefined, body: Tri): Tri {
  if (!prefix) return body;
  const en = /^[A-Z][a-z]/u.test(body.en) ? body.en[0]!.toLowerCase() + body.en.slice(1) : body.en;
  return tri(prefix.en + en, prefix.hi + body.hi, prefix.pa + body.pa);
}

export function unwrapGroup(node: ExprNode): ExprNode {
  let out = node;
  while (out.k === "grp") out = out.e;
  return out;
}

function literalText(node: ExprNode): string | undefined {
  const inner = unwrapGroup(node);
  return inner.k === "num" && !inner.mixed ? inner.text : undefined;
}

const SUPERSCRIPT_DIGITS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

export function superscript(n: bigint) {
  return String(n).split("").map((d) => SUPERSCRIPT_DIGITS[Number(d)] ?? d).join("");
}

export function factorial(n: bigint) {
  let out = 1n;
  for (let k = 2n; k <= n; k += 1n) out *= k;
  return out;
}

/** Unreduced numerator/denominator of a literal such as "2/6"; undefined for other text. */
function rawFraction(text: string | undefined): { n: bigint; d: bigint } | undefined {
  if (!text) return undefined;
  const m = /^(\d+)\/(\d+)$/u.exec(text.trim());
  return m ? { n: BigInt(m[1]!), d: BigInt(m[2]!) } : undefined;
}

function shownOperand(value: Rational, text: string | undefined, wrapNegative = false) {
  return rawFraction(text) ? text!.trim() : fmt(value, wrapNegative);
}

/** "a/b + c/d = x/L + y/L = s/L = reduced" with the LCM written out. */
export function additiveChain(a: Rational, b: Rational, op: "+" | "-", aText?: string, bText?: string) {
  const sym = op === "+" ? "+" : "−";
  const result = op === "+" ? addRational(a, b) : subtractRational(a, b);
  const left = `${shownOperand(a, aText)} ${sym} ${shownOperand(b, bText, true)}`;
  if (isInt(a) && isInt(b)) {
    return { chain: `${left} = ${fmt(result)}`, result, lcm: undefined as bigint | undefined };
  }
  const ra = rawFraction(aText) ?? { n: a.numerator, d: a.denominator };
  const rb = rawFraction(bText) ?? { n: b.numerator, d: b.denominator };
  const L = lcm(ra.d, rb.d);
  const an = ra.n * (L / ra.d);
  const bn = rb.n * (L / rb.d);
  const scaledA = `${an < 0n ? "−" : ""}${abs(an)}/${L}`;
  const scaledB = bn < 0n ? `(−${abs(bn)}/${L})` : `${bn}/${L}`;
  const sum = op === "+" ? an + bn : an - bn;
  const raw = `${sum < 0n ? "−" : ""}${abs(sum)}/${L}`;
  const parts = [left];
  const scaled = `${scaledA} ${sym} ${scaledB}`;
  if (scaled !== left) parts.push(scaled);
  if (raw !== parts[parts.length - 1]) parts.push(raw);
  if (fmt(result) !== raw) parts.push(fmt(result));
  return { chain: parts.join(" = "), result, lcm: L };
}

/** Cross-cancelled product of two rationals, e.g. 7/54 × 6/7 = (1 × 1)/(9 × 1) = 1/9. */
export function productChain(a: Rational, b: Rational, aText?: string, bText?: string) {
  const result = multiplyRational(a, b);
  const left = `${rawFraction(aText) ? aText!.trim() : fmt(a, true)} × ${rawFraction(bText) ? bText!.trim() : fmt(b, true)}`;
  if (isInt(a) && isInt(b)) return { chain: `${left} = ${fmt(result)}`, result, cancelled: false };
  const sign = (a.numerator < 0n) !== (b.numerator < 0n) && result.numerator !== 0n ? "−" : "";
  const ra = rawFraction(aText) ?? { n: abs(a.numerator), d: a.denominator };
  const rb = rawFraction(bText) ?? { n: abs(b.numerator), d: b.denominator };
  let an = ra.n;
  let ad = ra.d;
  let bn = rb.n;
  let bd = rb.d;
  // cancel inside each fraction and across
  const ga = gcdBigInt(an, ad); an /= ga; ad /= ga;
  const gb = gcdBigInt(bn, bd); bn /= gb; bd /= gb;
  const g1 = gcdBigInt(an, bd);
  const g2 = gcdBigInt(bn, ad);
  const cancelled = ga > 1n || gb > 1n || g1 > 1n || g2 > 1n;
  an /= g1; bd /= g1; bn /= g2; ad /= g2;
  const parts = [left];
  const rawN = an * bn;
  const rawD = ad * bd;
  if (rawD !== 1n) {
    const den = ad === 1n ? `${bd}` : bd === 1n ? `${ad}` : `(${ad} × ${bd})`;
    parts.push(`${sign}(${an} × ${bn})/${den}`);
  }
  const raw = rawD === 1n ? `${sign}${rawN}` : `${sign}${rawN}/${rawD}`;
  parts.push(raw);
  if (fmt(result) !== raw) parts.push(fmt(result));
  return { chain: parts.join(" = "), result, cancelled };
}

function stepLine(op: BinOp, a: Rational, b: Rational, prefix: Tri | undefined, aText?: string, bText?: string): { line: Tri; value: Rational } {
  if (op === "+" || op === "-") {
    const { chain, result, lcm: L } = additiveChain(a, b, op, aText, bText);
    if (L === undefined || isInt(a) && isInt(b)) {
      return {
        value: result,
        line: prefixed(prefix, op === "+"
          ? tri(`Add: ${chain}.`, `जोड़िए: ${chain}।`, `ਜੋੜੋ: ${chain}।`)
          : tri(`Subtract: ${chain}.`, `घटाइए: ${chain}।`, `ਘਟਾਓ: ${chain}।`)),
      };
    }
    return {
      value: result,
      line: prefixed(prefix, op === "+"
        ? tri(`Add using the LCM ${L}: ${chain}.`, `ल.स.प. ${L} लेकर जोड़िए: ${chain}।`, `ਲ.ਸ.ਵ. ${L} ਲੈ ਕੇ ਜੋੜੋ: ${chain}।`)
        : tri(`Subtract using the LCM ${L}: ${chain}.`, `ल.स.प. ${L} लेकर घटाइए: ${chain}।`, `ਲ.ਸ.ਵ. ${L} ਲੈ ਕੇ ਘਟਾਓ: ${chain}।`)),
    };
  }
  if (op === "×" || op === "of") {
    const { chain, result, cancelled } = productChain(a, b, aText, bText);
    const body = op === "of"
      ? tri(`"of" means ×: ${chain}.`, `"का" का अर्थ × है: ${chain}।`, `"ਦਾ" ਦਾ ਅਰਥ × ਹੈ: ${chain}।`)
      : cancelled
        ? tri(`Multiply, cancelling common factors first: ${chain}.`, `पहले उभयनिष्ठ गुणनखंड काटकर गुणा कीजिए: ${chain}।`, `ਪਹਿਲਾਂ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਕੱਟ ਕੇ ਗੁਣਾ ਕਰੋ: ${chain}।`)
        : tri(`Multiply: ${chain}.`, `गुणा कीजिए: ${chain}।`, `ਗੁਣਾ ਕਰੋ: ${chain}।`);
    return { value: result, line: prefixed(prefix, body) };
  }
  // division
  if (b.numerator === 0n) throw new Error("division by zero");
  const reciprocal = rational(b.denominator, b.numerator);
  const result = divideRational(a, b);
  if (isInt(a) && isInt(b) && isInt(result)) {
    const chain = `${fmt(a, true)} ÷ ${fmt(b, true)} = ${fmt(result)}`;
    return { value: result, line: prefixed(prefix, tri(`Divide: ${chain}.`, `भाग दीजिए: ${chain}।`, `ਭਾਗ ਕਰੋ: ${chain}।`)) };
  }
  if (isInt(a) && isInt(b)) {
    const chain = `${fmt(a, true)} ÷ ${fmt(b, true)} = ${fmt(result)}`;
    return { value: result, line: prefixed(prefix, tri(`Divide: ${chain}.`, `भाग दीजिए: ${chain}।`, `ਭਾਗ ਕਰੋ: ${chain}।`)) };
  }
  const { chain: productPart } = productChain(a, reciprocal, aText);
  const chain = `${rawFraction(aText) ? aText!.trim() : fmt(a, true)} ÷ ${rawFraction(bText) ? bText!.trim() : fmt(b, true)} = ${productPart}`;
  return {
    value: result,
    line: prefixed(prefix, tri(
      `Divide by turning ÷ into × with the reciprocal of ${fmt(b, true)}: ${chain}.`,
      `${fmt(b, true)} का व्युत्क्रम लेकर ÷ को × में बदलिए: ${chain}।`,
      `${fmt(b, true)} ਦਾ ਉਲਟ ਲੈ ਕੇ ÷ ਨੂੰ × ਵਿੱਚ ਬਦਲੋ: ${chain}।`,
    )),
  };
}

/**
 * Evaluate a node, pushing one line per operation. `inBracket` adds a short
 * "Bracket first" prefix to operations evaluated inside a bracket when the
 * bracket is part of a larger expression.
 */
export function evaluateWithSteps(node: ExprNode, ctx: StepContext, inBracket = false): Rational {
  switch (node.k) {
    case "num": {
      if (node.mixed) {
        const { whole, num, den } = node.mixed;
        const improper = `${whole * den + num}/${den}`;
        pushTri(ctx.lines, tri(
          `Mixed number to improper fraction: ${node.text} = (${whole} × ${den} + ${num})/${den} = ${improper}.`,
          `मिश्र भिन्न को विषम भिन्न में बदलिए: ${node.text} = (${whole} × ${den} + ${num})/${den} = ${improper}।`,
          `ਮਿਸ਼ਰਤ ਭਿੰਨ ਨੂੰ ਅਸ਼ੁੱਧ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ: ${node.text} = (${whole} × ${den} + ${num})/${den} = ${improper}।`,
        ));
      }
      return node.v;
    }
    case "grp": {
      return evaluateWithSteps(node.e, ctx, true);
    }
    case "neg": {
      const value = evaluateWithSteps(node.e, ctx, inBracket);
      return rational(-value.numerator, value.denominator);
    }
    case "pow": {
      const base = evaluateWithSteps(node.b, ctx, inBracket);
      const value = powRational(base, node.e);
      const chain = `${fmt(base, true)}${superscript(node.e)} = ${fmt(value)}`;
      pushTri(ctx.lines, tri(`Power first: ${chain}.`, `पहले घात: ${chain}।`, `ਪਹਿਲਾਂ ਘਾਤ: ${chain}।`));
      ctx.count += 1;
      return value;
    }
    case "fact": {
      const base = evaluateWithSteps(node.e, ctx, inBracket);
      if (!isInt(base) || base.numerator < 0n) throw new Error("bad factorial");
      const value = R(factorial(base.numerator));
      const chain = `${base.numerator}! = ${fmt(value)}`;
      pushTri(ctx.lines, tri(`Factorial first: ${chain}.`, `पहले क्रमगुणित: ${chain}।`, `ਪਹਿਲਾਂ ਕ੍ਰਮਗੁਣਿਤ: ${chain}।`));
      ctx.count += 1;
      return value;
    }
    case "bar": {
      const top = evaluateWithSteps(unwrapGroup(node.n), ctx, false);
      const bottom = evaluateWithSteps(unwrapGroup(node.d), ctx, false);
      if (bottom.numerator === 0n) throw new Error("zero denominator");
      const value = divideRational(top, bottom);
      if (eq(top, R(1))) {
        const chain = `1 ÷ ${fmt(bottom, true)} = ${fmt(value)}`;
        pushTri(ctx.lines, tri(
          `1 over a value is its reciprocal (flip it): ${chain}.`,
          `1 बटा किसी मान = उसका व्युत्क्रम (उलट दीजिए): ${chain}।`,
          `1 ਬਟਾ ਕਿਸੇ ਮੁੱਲ = ਉਸ ਦਾ ਉਲਟ (ਉਲਟਾ ਦਿਓ): ${chain}।`,
        ));
      } else if (isInt(top) && isInt(bottom) && isInt(value)) {
        const chain = `${fmt(top, true)} ÷ ${fmt(bottom, true)} = ${fmt(value)}`;
        pushTri(ctx.lines, tri(
          `Now divide the top by the bottom: ${chain}.`,
          `अब ऊपर वाले मान को नीचे वाले मान से भाग दीजिए: ${chain}।`,
          `ਹੁਣ ਉੱਪਰਲੇ ਮੁੱਲ ਨੂੰ ਹੇਠਲੇ ਮੁੱਲ ਨਾਲ ਭਾਗ ਕਰੋ: ${chain}।`,
        ));
      } else {
        const { chain: productPart } = productChain(top, rational(bottom.denominator, bottom.numerator));
        const chain = `${fmt(top, true)} ÷ ${fmt(bottom, true)} = ${productPart}`;
        pushTri(ctx.lines, tri(
          `Now divide the top by the bottom: ${chain}.`,
          `अब ऊपर वाले मान को नीचे वाले मान से भाग दीजिए: ${chain}।`,
          `ਹੁਣ ਉੱਪਰਲੇ ਮੁੱਲ ਨੂੰ ਹੇਠਲੇ ਮੁੱਲ ਨਾਲ ਭਾਗ ਕਰੋ: ${chain}।`,
        ));
      }
      ctx.count += 1;
      return value;
    }
    case "bin": {
      const left = evaluateWithSteps(node.l, ctx, inBracket);
      const right = evaluateWithSteps(node.r, ctx, inBracket);
      const { line, value } = stepLine(node.op, left, right, inBracket ? BRACKET_PREFIX : undefined, literalText(node.l), literalText(node.r));
      pushTri(ctx.lines, line);
      ctx.count += 1;
      return value;
    }
  }
}

export function evaluateExpressionText(source: string) {
  const node = parseExpression(source);
  if (!node) return undefined;
  const ctx: StepContext = { lines: emptyLines(), count: 0 };
  try {
    const value = evaluateWithSteps(unwrapGroup(node), ctx);
    return { node, value, lines: ctx.lines };
  } catch {
    return undefined;
  }
}

/** Exact value without steps. */
export function valueOf(node: ExprNode): Rational {
  const ctx: StepContext = { lines: emptyLines(), count: 0 };
  return evaluateWithSteps(node, ctx);
}

/** Render a node back to text (brackets kept as round brackets). */
export function renderNode(node: ExprNode): string {
  switch (node.k) {
    case "num": return node.text;
    case "grp": return `(${renderNode(node.e)})`;
    case "neg": return `−${renderNode(node.e)}`;
    case "pow": return `${renderNode(node.b)}^${node.e}`;
    case "fact": return `${renderNode(node.e)}!`;
    case "bar": return `(${renderNode(node.n)}) ÷ (${renderNode(node.d)})`;
    case "bin": {
      const sym = node.op === "-" ? "−" : node.op;
      return `${renderNode(node.l)} ${sym} ${renderNode(node.r)}`;
    }
  }
}

export function answerLine(answer: string): Tri {
  const shown = answer.trim().replace(/(?<!\.)\.$/u, "");
  return tri(`Answer: ${shown}.`, `अतः उत्तर ${shown} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${shown} ਹੈ।`);
}

/** One BODMAS reduction of the expression (innermost, highest priority, leftmost). */
export function reduceOnce(node: ExprNode): ExprNode | undefined {
  const priority = (x: ExprNode): number => {
    if (x.k === "fact" || x.k === "pow") return 4;
    if (x.k === "bin") return x.op === "of" ? 3 : x.op === "×" || x.op === "÷" ? 2 : 1;
    return 0;
  };
  const isLeaf = (x: ExprNode) => x.k === "num";
  const literal = (value: Rational): ExprNode => ({
    k: "num",
    v: value,
    text: value.denominator === 1n
      ? (value.numerator < 0n ? `−${-value.numerator}` : String(value.numerator))
      : `${value.numerator}/${value.denominator}`,
  });
  // find candidate operations whose operands are literals; pick the highest priority, leftmost.
  let best: { path: ExprNode; prio: number } | undefined;
  const visit = (x: ExprNode) => {
    if (x.k === "grp") return visit(x.e);
    if (x.k === "bin") {
      visit(x.l);
      visit(x.r);
      if (isLeaf(unwrap(x.l)) && isLeaf(unwrap(x.r))) {
        const prio = priority(x) + (inGroup.has(x) ? 10 : 0);
        if (!best || prio > best.prio) best = { path: x, prio };
      }
      return;
    }
    if (x.k === "fact" || x.k === "pow") {
      if (isLeaf(unwrap(x.k === "fact" ? x.e : x.b))) {
        const prio = 20;
        if (!best || prio > best.prio) best = { path: x, prio };
      } else visit(x.k === "fact" ? x.e : x.b);
    }
    if (x.k === "neg") visit(x.e);
  };
  const unwrap = (x: ExprNode): ExprNode => (x.k === "grp" ? unwrap(x.e) : x);
  const inGroup = new Set<ExprNode>();
  const mark = (x: ExprNode, inside: boolean) => {
    if (x.k === "grp") { mark(x.e, true); return; }
    if (inside) inGroup.add(x);
    if (x.k === "bin") { mark(x.l, inside); mark(x.r, inside); }
    if (x.k === "neg") mark(x.e, inside);
    if (x.k === "fact") mark(x.e, inside);
    if (x.k === "pow") mark(x.b, inside);
  };
  mark(node, false);
  visit(node);
  if (!best) return undefined;
  const target = best.path;
  const replace = (x: ExprNode): ExprNode => {
    if (x === target) return literal(valueOf(x));
    if (x.k === "grp") {
      const inner = replace(x.e);
      return inner.k === "num" ? inner : { k: "grp", e: inner };
    }
    if (x.k === "bin") return { ...x, l: replace(x.l), r: replace(x.r) };
    if (x.k === "neg") return { ...x, e: replace(x.e) };
    if (x.k === "fact") return { ...x, e: replace(x.e) };
    if (x.k === "pow") return { ...x, b: replace(x.b) };
    return x;
  };
  return replace(node);
}
