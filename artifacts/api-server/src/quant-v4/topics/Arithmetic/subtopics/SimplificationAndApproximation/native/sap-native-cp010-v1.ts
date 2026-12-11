/**
 * SAP-CP-010 (estimating roots and powers, QL-165..182): worked steps in
 * en/hi/pa from the stem's own numbers. Roots are bracketed between
 * consecutive perfect powers; "nearest integer" uses the half-way power
 * ((n + 0.5)^k), which is how it is done by hand. Each builder returns
 * undefined on any mismatch with the frozen answer. QL-173 and QL-181 keep
 * their existing explanations, which already show the specific working.
 */
import { divideRational, multiplyRational, type Rational } from "../shared/exact-rational";
import { R, answerLine, emptyLines, eq, fmt, parseRationalText, pushTri, superscript, tri, type Tri, type TriLines } from "./sap-exact-stepper-v1";
import { showDecimal } from "./sap-mixed-stepper-v1";
import { dec, roundAbs } from "./sap-native-cp007-v1";

function build(parts: Tri[], answer: string): TriLines {
  const out = emptyLines();
  for (const p of parts) pushTri(out, p);
  pushTri(out, answerLine(answer));
  return out;
}

const same = (v: Rational, answer: string) => {
  const t = parseRationalText(answer);
  return Boolean(t && eq(v, t));
};

const pow = (n: bigint, k: number) => n ** BigInt(k);
const sup = (k: number) => superscript(BigInt(k));
const rootSym = (k: number, x: string | bigint) => (k === 2 ? `√${x}` : k === 3 ? `∛${x}` : `${sup(k)}√${x}`);

function powRat(v: Rational, k: number): Rational {
  let out = R(1n);
  for (let i = 0; i < k; i += 1) out = multiplyRational(out, v);
  return out;
}

const ROOT = /\\sqrt(?:\[(\d)\])?\{(\d+)\}/u;

function parseRoot(text: string): { k: number; x: bigint } | undefined {
  const m = ROOT.exec(text);
  return m ? { k: m[1] ? Number(m[1]) : 2, x: BigInt(m[2]!) } : undefined;
}

/** n with n^k ≤ x < (n+1)^k */
function floorRoot(x: bigint, k: number): bigint {
  let n = BigInt(Math.floor(Number(x) ** (1 / k)));
  while (pow(n, k) > x) n -= 1n;
  while (pow(n + 1n, k) <= x) n += 1n;
  return n;
}

function bracketLine(x: bigint, k: number, n: bigint): Tri {
  const a = `${n}${sup(k)} = ${pow(n, k)}`;
  const b = `${n + 1n}${sup(k)} = ${pow(n + 1n, k)}`;
  const s = rootSym(k, x);
  return tri(
    `${a} and ${b}. Since ${pow(n, k)} < ${x} < ${pow(n + 1n, k)}, ${n} < ${s} < ${n + 1n}.`,
    `${a} और ${b}। चूँकि ${pow(n, k)} < ${x} < ${pow(n + 1n, k)}, इसलिए ${n} < ${s} < ${n + 1n}।`,
    `${a} ਅਤੇ ${b}। ਕਿਉਂਕਿ ${pow(n, k)} < ${x} < ${pow(n + 1n, k)}, ਇਸ ਲਈ ${n} < ${s} < ${n + 1n}।`,
  );
}

/** nearest integer to the k-th root, with the half-way check */
function nearestRoot(x: bigint, k: number): { n: bigint; lines: Tri[] } | undefined {
  const f = floorRoot(x, k);
  if (pow(f, k) === x) {
    return { n: f, lines: [tri(`${f}${sup(k)} = ${x}, so ${rootSym(k, x)} = ${f} exactly.`, `${f}${sup(k)} = ${x}, इसलिए ${rootSym(k, x)} = ${f}।`, `${f}${sup(k)} = ${x}, ਇਸ ਲਈ ${rootSym(k, x)} = ${f}।`)] };
  }
  const mid = powRat(R(2n * f + 1n, 2n), k);
  const midText = showDecimal(mid);
  const half = `${f}.5`;
  const xr = R(x);
  const above = mid.numerator < xr.numerator * mid.denominator;
  if (eq(mid, xr)) return undefined;
  const n = above ? f + 1n : f;
  const s = rootSym(k, x);
  return {
    n,
    lines: [
      bracketLine(x, k, f),
      above
        ? tri(
            `Half-way check: ${half}${sup(k)} = ${midText}. ${x} is above it, so ${s} is nearer to ${n}.`,
            `आधे का परीक्षण: ${half}${sup(k)} = ${midText}। ${x} इससे बड़ा है, इसलिए ${s}, ${n} के अधिक निकट है।`,
            `ਅੱਧੇ ਦੀ ਜਾਂਚ: ${half}${sup(k)} = ${midText}। ${x} ਇਸ ਤੋਂ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ${s}, ${n} ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ।`,
          )
        : tri(
            `Half-way check: ${half}${sup(k)} = ${midText}. ${x} is below it, so ${s} is nearer to ${n}.`,
            `आधे का परीक्षण: ${half}${sup(k)} = ${midText}। ${x} इससे छोटा है, इसलिए ${s}, ${n} के अधिक निकट है।`,
            `ਅੱਧੇ ਦੀ ਜਾਂਚ: ${half}${sup(k)} = ${midText}। ${x} ਇਸ ਤੋਂ ਛੋਟਾ ਹੈ, ਇਸ ਲਈ ${s}, ${n} ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ।`,
          ),
    ],
  };
}

/** compact one-line nearest-integer root for use inside a bigger sum */
function nearestRootShort(x: bigint): { n: bigint; line: Tri } | undefined {
  const f = floorRoot(x, 2);
  const lo = R(4n * f * f - 4n * f + 1n, 4n); // (f − 0.5)²
  const hi = R(4n * f * f + 4n * f + 1n, 4n); // (f + 0.5)²
  const xr = R(x);
  const inF = lo.numerator <= xr.numerator * lo.denominator && xr.numerator * hi.denominator < hi.numerator;
  const n = inF ? f : f + 1n;
  const loN = R(4n * n * n - 4n * n + 1n, 4n);
  const hiN = R(4n * n * n + 4n * n + 1n, 4n);
  const a = `${n - 1n}.5${sup(2)} = ${showDecimal(loN)}`;
  const b = `${n}.5${sup(2)} = ${showDecimal(hiN)}`;
  return {
    n,
    line: tri(
      `√${x} ≈ ${n}, because ${x} lies between ${a} and ${b}.`,
      `√${x} ≈ ${n}, क्योंकि ${x}, ${a} और ${b} के बीच है।`,
      `√${x} ≈ ${n}, ਕਿਉਂਕਿ ${x}, ${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਹੈ।`,
    ),
  };
}

function roundWhole(text: string): string | undefined {
  const x = dec(text);
  if (!x) return undefined;
  if (x.k === 0) return text;
  return roundAbs(x, 0)?.result;
}

/* ------------------------------------------------------------------ */
/* QL-165: over or under without multiplying                           */
/* ------------------------------------------------------------------ */

function productDirection(stem: string, answer: string): TriLines | undefined {
  const m = /^Round (\d+) and (\d+) to the nearest ten\./u.exec(stem.trim());
  if (!m) return undefined;
  const a = roundAbs(dec(m[1]!)!, -1);
  const b = roundAbs(dec(m[2]!)!, -1);
  if (!a || !b) return undefined;
  const upA = BigInt(a.result) > BigInt(m[1]!);
  const upB = BigInt(b.result) > BigInt(m[2]!);
  if (upA !== upB) return undefined;
  const kind = upA ? "Overestimate" : "Underestimate";
  if (answer.trim() !== kind) return undefined;
  const dir = (up: boolean) => (up ? tri("up", "ऊपर", "ਉੱਪਰ") : tri("down", "नीचे", "ਹੇਠਾਂ"));
  const d = dir(upA);
  return build([
    tri(
      `${m[1]} → ${a.result} and ${m[2]} → ${b.result}: both are rounded ${d.en}.`,
      `${m[1]} → ${a.result} और ${m[2]} → ${b.result}: दोनों ${d.hi} की ओर पूर्णांकित हुए।`,
      `${m[1]} → ${a.result} ਅਤੇ ${m[2]} → ${b.result}: ਦੋਵੇਂ ${d.pa} ਵੱਲ ਰਾਊਂਡ ਹੋਏ।`,
    ),
    upA
      ? tri(
          "Making both positive factors bigger makes the product bigger, so the estimate is an overestimate.",
          "दोनों धनात्मक गुणनखंड बड़े करने से गुणनफल बड़ा होता है, इसलिए यह अधिक अनुमान है।",
          "ਦੋਵੇਂ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਵੱਡੇ ਕਰਨ ਨਾਲ ਗੁਣਨਫਲ ਵੱਡਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਵੱਧ ਅੰਦਾਜ਼ਾ ਹੈ।",
        )
      : tri(
          "Making both positive factors smaller makes the product smaller, so the estimate is an underestimate.",
          "दोनों धनात्मक गुणनखंड छोटे करने से गुणनफल छोटा होता है, इसलिए यह कम अनुमान है।",
          "ਦੋਵੇਂ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਛੋਟੇ ਕਰਨ ਨਾਲ ਗੁਣਨਫਲ ਛੋਟਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਘੱਟ ਅੰਦਾਜ਼ਾ ਹੈ।",
        ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-166..171, 182: bracket and nearest integer                       */
/* ------------------------------------------------------------------ */

function between(stem: string, answer: string): TriLines | undefined {
  const r = parseRoot(stem);
  if (!r || !/consecutive integers/u.test(stem)) return undefined;
  const n = floorRoot(r.x, r.k);
  if (pow(n, r.k) === r.x) return undefined;
  const ans = answer.replace(/\s+/gu, " ").trim();
  const want = new RegExp(`^\\\\\\( ${n} < \\\\sqrt(?:\\[${r.k}\\])?\\{${r.x}\\} < ${n + 1n} \\\\\\)$`, "u");
  if (!want.test(ans)) return undefined;
  const word = r.k === 2 ? tri("squares", "वर्ग", "ਵਰਗ") : r.k === 3 ? tri("cubes", "घन", "ਘਣ") : tri("fourth powers", "चौथी घातें", "ਚੌਥੀਆਂ ਘਾਤਾਂ");
  return build([
    tri(
      `Find the perfect ${word.en} on either side of ${r.x}.`,
      `${r.x} के दोनों ओर के पूर्ण ${word.hi} ढूँढिए।`,
      `${r.x} ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਦੇ ਪੂਰਨ ${word.pa} ਲੱਭੋ।`,
    ),
    bracketLine(r.x, r.k, n),
  ], answer);
}

function nearest(stem: string, answer: string): TriLines | undefined {
  const r = parseRoot(stem);
  if (!r) return undefined;
  const near = nearestRoot(r.x, r.k);
  if (!near || near.n.toString() !== answer.trim()) return undefined;
  return build(near.lines, answer);
}

function integerBound(stem: string, answer: string): TriLines | undefined {
  const r = parseRoot(stem);
  const greatest = /greatest integer less than/u.test(stem);
  const least = /least integer greater than/u.test(stem);
  if (!r || (!greatest && !least)) return undefined;
  const n = floorRoot(r.x, r.k);
  if (pow(n, r.k) === r.x) return undefined;
  const want = greatest ? n : n + 1n;
  if (want.toString() !== answer.trim()) return undefined;
  const s = rootSym(r.k, r.x);
  return build([
    bracketLine(r.x, r.k, n),
    greatest
      ? tri(`The greatest integer below ${s} is ${n}.`, `${s} से छोटा सबसे बड़ा पूर्णांक ${n} है।`, `${s} ਤੋਂ ਛੋਟਾ ਸਭ ਤੋਂ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ${n} ਹੈ।`)
      : tri(`The least integer above ${s} is ${n + 1n}.`, `${s} से बड़ा सबसे छोटा पूर्णांक ${n + 1n} है।`, `${s} ਤੋਂ ਵੱਡਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ ${n + 1n} ਹੈ।`),
  ], answer);
}

function rootCorrection(stem: string, answer: string): TriLines | undefined {
  const m = /^For estimating \\\( \\sqrt\{(\d+)\} \\\) to the nearest integer, a student uses (\d+)\./u.exec(stem.trim());
  const a = /^Use (\d+);/u.exec(answer.trim());
  if (!m || !a) return undefined;
  const near = nearestRoot(BigInt(m[1]!), 2);
  if (!near || near.n.toString() !== a[1] || near.n.toString() === m[2]) return undefined;
  return build([
    ...near.lines,
    tri(`So ${m[2]} is the farther integer; use ${near.n}.`, `इसलिए ${m[2]} दूर वाला पूर्णांक है; ${near.n} लीजिए।`, `ਇਸ ਲਈ ${m[2]} ਦੂਰ ਵਾਲਾ ਪੂਰਨ ਅੰਕ ਹੈ; ${near.n} ਲਵੋ।`),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-172, 180: round the base, then the power                         */
/* ------------------------------------------------------------------ */

function roundedPower(n: number, stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^Round (\d+\.\d+) to the nearest whole number(?: and estimate|\. Which option is nearest to) \(\1\)([²³])[.?]$/u.exec(stem.trim());
  if (!m) return undefined;
  const b = roundWhole(m[1]!);
  if (!b) return undefined;
  const k = m[2] === "²" ? 2 : 3;
  const v = pow(BigInt(b), k);
  if (v.toString() !== answer.trim()) return undefined;
  if (n === 180 && !options.some((o) => o.trim() === answer.trim())) return undefined;
  return build([
    tri(`Round the base: ${m[1]} → ${b}.`, `आधार को पूर्णांकित कीजिए: ${m[1]} → ${b}।`, `ਆਧਾਰ ਨੂੰ ਰਾਊਂਡ ਕਰੋ: ${m[1]} → ${b}।`),
    tri(`Then ${b}${m[2]} = ${v}.`, `फिर ${b}${m[2]} = ${v}।`, `ਫਿਰ ${b}${m[2]} = ${v}।`),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-174: reciprocal of a rounded denominator                         */
/* ------------------------------------------------------------------ */

function reciprocalEstimate(stem: string, answer: string): TriLines | undefined {
  const m = /^Round (\d+\.\d+) to the nearest whole number\. Which fraction best estimates 1\/\1\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const b = roundWhole(m[1]!);
  if (!b || answer.trim() !== `1/${b}`) return undefined;
  const bigger = parseRationalText(m[1]!)!;
  const isBigger = bigger.numerator > BigInt(b) * bigger.denominator;
  return build([
    tri(`Round the denominator: ${m[1]} → ${b}, so 1/${m[1]} ≈ 1/${b}.`, `हर को पूर्णांकित कीजिए: ${m[1]} → ${b}, इसलिए 1/${m[1]} ≈ 1/${b}।`, `ਹਰ ਨੂੰ ਰਾਊਂਡ ਕਰੋ: ${m[1]} → ${b}, ਇਸ ਲਈ 1/${m[1]} ≈ 1/${b}।`),
    isBigger
      ? tri(`(${m[1]} is a little more than ${b}, so 1/${m[1]} is a little less than 1/${b}.)`, `(${m[1]}, ${b} से थोड़ा बड़ा है, इसलिए 1/${m[1]}, 1/${b} से थोड़ा छोटा है।)`, `(${m[1]}, ${b} ਤੋਂ ਥੋੜ੍ਹਾ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ 1/${m[1]}, 1/${b} ਤੋਂ ਥੋੜ੍ਹਾ ਛੋਟਾ ਹੈ।)`)
      : tri(`(${m[1]} is a little less than ${b}, so 1/${m[1]} is a little more than 1/${b}.)`, `(${m[1]}, ${b} से थोड़ा छोटा है, इसलिए 1/${m[1]}, 1/${b} से थोड़ा बड़ा है।)`, `(${m[1]}, ${b} ਤੋਂ ਥੋੜ੍ਹਾ ਛੋਟਾ ਹੈ, ਇਸ ਲਈ 1/${m[1]}, 1/${b} ਤੋਂ ਥੋੜ੍ਹਾ ਵੱਡਾ ਹੈ।)`),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-175..177: combine root estimates                                 */
/* ------------------------------------------------------------------ */

function rootCombo(n: number, stem: string, answer: string): TriLines | undefined {
  const roots = [...stem.matchAll(/\\sqrt\{(\d+)\}/gu)].map((m) => BigInt(m[1]!));
  if (n === 175 || n === 176) {
    if (roots.length < 2) return undefined;
    const a = nearestRootShort(roots[0]!);
    const b = nearestRootShort(roots[1]!);
    if (!a || !b) return undefined;
    const op = n === 175 ? "×" : "÷";
    if (n === 176 && (b.n === 0n || a.n % b.n !== 0n)) return undefined;
    const v = n === 175 ? a.n * b.n : a.n / b.n;
    if (v.toString() !== answer.trim()) return undefined;
    return build([a.line, b.line, tri(`${a.n} ${op} ${b.n} = ${v}.`, `${a.n} ${op} ${b.n} = ${v}।`, `${a.n} ${op} ${b.n} = ${v}।`)], answer);
  }
  const m = /and (\d+\.\d+) to the nearest whole number\. Estimate .+ \+ \(\1\)²\.$/u.exec(stem.trim());
  if (!m || roots.length < 1) return undefined;
  const a = nearestRootShort(roots[0]!);
  const b = roundWhole(m[1]!);
  if (!a || !b) return undefined;
  const sq = BigInt(b) * BigInt(b);
  const v = a.n + sq;
  if (v.toString() !== answer.trim()) return undefined;
  return build([
    a.line,
    tri(`${m[1]} → ${b}, so (${m[1]})² ≈ ${b}² = ${sq}.`, `${m[1]} → ${b}, इसलिए (${m[1]})² ≈ ${b}² = ${sq}।`, `${m[1]} → ${b}, ਇਸ ਲਈ (${m[1]})² ≈ ${b}² = ${sq}।`),
    tri(`${a.n} + ${sq} = ${v}.`, `${a.n} + ${sq} = ${v}।`, `${a.n} + ${sq} = ${v}।`),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-178: value whose square root is nearest to n                     */
/* ------------------------------------------------------------------ */

function rootRange(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^Which value (above|below) (\d+) has a square root nearest to (\d+)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const S = BigInt(m[2]!);
  const n = BigInt(m[3]!);
  if (n * n !== S) return undefined;
  const lo = R(4n * n * n - 4n * n + 1n, 4n);
  const hi = R(4n * n * n + 4n * n + 1n, 4n);
  const inside = (x: bigint) => lo.numerator <= x * lo.denominator && x * hi.denominator < hi.numerator;
  const side = (x: bigint) => (m[1] === "above" ? x > S : x < S);
  const fits = options.filter((o) => /^\d+$/u.test(o.trim()) && side(BigInt(o)) && inside(BigInt(o)));
  if (fits.length !== 1 || fits[0]!.trim() !== answer.trim()) return undefined;
  const loT = showDecimal(lo);
  const hiT = showDecimal(hi);
  const edge = m[1] === "above" ? hiT : loT;
  return build([
    tri(
      `√x is nearest to ${n} when x is from ${n - 1n}.5² = ${loT} up to ${n}.5² = ${hiT}.`,
      `√x, ${n} के सबसे निकट तब होता है जब x, ${n - 1n}.5² = ${loT} से ${n}.5² = ${hiT} तक हो।`,
      `√x, ${n} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਤਦ ਹੁੰਦਾ ਹੈ ਜਦੋਂ x, ${n - 1n}.5² = ${loT} ਤੋਂ ${n}.5² = ${hiT} ਤੱਕ ਹੋਵੇ।`,
    ),
    tri(
      `${m[1] === "above" ? `Above ${S}` : `Below ${S}`}, the value must stay ${m[1] === "above" ? "under" : "at or over"} ${edge}. Only ${answer.trim()} among the options does.`,
      `${S} से ${m[1] === "above" ? "ऊपर" : "नीचे"}, मान ${edge} ${m[1] === "above" ? "से कम" : "या उससे अधिक"} होना चाहिए। विकल्पों में केवल ${answer.trim()} ऐसा है।`,
      `${S} ਤੋਂ ${m[1] === "above" ? "ਉੱਪਰ" : "ਹੇਠਾਂ"}, ਮੁੱਲ ${edge} ${m[1] === "above" ? "ਤੋਂ ਘੱਟ" : "ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ"} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ${answer.trim()} ਅਜਿਹਾ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-179: back from a power to the original number                    */
/* ------------------------------------------------------------------ */

function backFromPower(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^A number is (\d+\.\d+) (greater|less) than an integer\. It is rounded to the nearest whole number\. After (squaring|cubing) the rounded value, the result is (\d+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const k = m[3] === "squaring" ? 2 : 3;
  const P = BigInt(m[4]!);
  const r = floorRoot(P, k);
  if (pow(r, k) !== P) return undefined;
  const fits = options.filter((o) => roundWhole(o.trim()) === r.toString());
  if (fits.length !== 1 || fits[0]!.trim() !== answer.trim()) return undefined;
  return build([
    tri(`${r}${sup(k)} = ${P}, so the rounded value is ${r}.`, `${r}${sup(k)} = ${P}, इसलिए पूर्णांकित मान ${r} है।`, `${r}${sup(k)} = ${P}, ਇਸ ਲਈ ਰਾਊਂਡ ਕੀਤਾ ਮੁੱਲ ${r} ਹੈ।`),
    tri(
      `The original number must round to ${r}: ${answer.trim()} → ${r}. Each other option rounds to a different whole number.`,
      `मूल संख्या पूर्णांकित होकर ${r} बननी चाहिए: ${answer.trim()} → ${r}। बाकी हर विकल्प किसी दूसरी पूर्ण संख्या पर जाता है।`,
      `ਮੂਲ ਸੰਖਿਆ ਰਾਊਂਡ ਹੋ ਕੇ ${r} ਬਣਨੀ ਚਾਹੀਦੀ ਹੈ: ${answer.trim()} → ${r}। ਬਾਕੀ ਹਰ ਵਿਕਲਪ ਕਿਸੇ ਹੋਰ ਪੂਰਨ ਸੰਖਿਆ ਤੇ ਜਾਂਦਾ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* Dispatch                                                            */
/* ------------------------------------------------------------------ */

export const SAP_CP010_NATIVE_QLS = [165, 166, 167, 168, 169, 170, 171, 172, 174, 175, 176, 177, 178, 179, 180, 182] as const;

export function buildSapCp010NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  switch (n) {
    case 165: return productDirection(stem, answer);
    case 166: case 167: case 168: return between(stem, answer);
    case 169: case 170: return nearest(stem, answer);
    case 171: return integerBound(stem, answer);
    case 172: case 180: return roundedPower(n, stem, answer, options);
    case 174: return reciprocalEstimate(stem, answer);
    case 175: case 176: case 177: return rootCombo(n, stem, answer);
    case 178: return rootRange(stem, answer, options);
    case 179: return backFromPower(stem, answer, options);
    case 182: return rootCorrection(stem, answer);
    default: return undefined;
  }
}

void divideRational;
void fmt;
void same;
