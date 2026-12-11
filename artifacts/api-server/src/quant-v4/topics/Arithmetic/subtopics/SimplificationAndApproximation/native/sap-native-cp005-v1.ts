/**
 * SAP-CP-005 (cancellation shortcuts, QL-072..091 and QL-184): worked steps
 * in en/hi/pa built from the stem's own numbers. Each builder recomputes the
 * value and returns undefined on any mismatch with the frozen answer.
 */
import { gcdBigInt, type Rational } from "../shared/exact-rational";
import {
  R,
  answerLine,
  emptyLines,
  eq,
  evaluateExpressionText,
  fmt,
  parseRationalText,
  productChain,
  pushTri,
  tri,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";

const LANGS = ["en", "hi", "pa"] as const;

function frac(n: bigint, d: bigint): Rational {
  return R(n, d);
}

function sameAnswer(value: Rational, answer: string): boolean {
  const target = parseRationalText(answer);
  return Boolean(target && eq(value, target));
}

function finish(lines: TriLines, value: Rational, answer: string): TriLines | undefined {
  if (!sameAnswer(value, answer)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/** "6, 10 and 9" / "6, 10 और 9" / "6, 10 ਅਤੇ 9" */
function list(items: readonly string[]): Tri {
  if (items.length === 1) return tri(items[0]!, items[0]!, items[0]!);
  const head = items.slice(0, -1).join(", ");
  const last = items[items.length - 1]!;
  return tri(`${head} and ${last}`, `${head} और ${last}`, `${head} ਅਤੇ ${last}`);
}

const product = (xs: readonly bigint[]) => xs.reduce((a, b) => a * b, 1n);
const chain = (xs: readonly bigint[]) => xs.map(String).join(" × ");

/* QL-072: (a/b) × (c/d) × (e/f) ------------------------------------- */
function ql072(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify: (.+?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const fracs = [...m[1]!.matchAll(/\((\d+)\/(\d+)\)/gu)].map((x) => ({ n: BigInt(x[1]!), d: BigInt(x[2]!), text: `${x[1]}/${x[2]}` }));
  if (fracs.length < 2) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "Treat the whole chain as one fraction and cancel common factors before multiplying.",
    "पूरी शृंखला को एक भिन्न मानिए और गुणा करने से पहले उभयनिष्ठ गुणनखंड काटिए।",
    "ਪੂਰੀ ਲੜੀ ਨੂੰ ਇੱਕ ਭਿੰਨ ਮੰਨੋ ਅਤੇ ਗੁਣਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਕੱਟੋ।",
  ));
  const kept = fracs.filter((f) => f.n !== f.d);
  for (const unit of fracs.filter((f) => f.n === f.d)) {
    pushTri(lines, tri(
      `${unit.text} = 1, so it does not change the product.`,
      `${unit.text} = 1, इसलिए यह गुणनफल नहीं बदलता।`,
      `${unit.text} = 1, ਇਸ ਲਈ ਇਹ ਗੁਣਨਫਲ ਨਹੀਂ ਬਦਲਦਾ।`,
    ));
  }
  if (kept.length === 0) return undefined;
  let value = frac(kept[0]!.n, kept[0]!.d);
  let shown = kept[0]!.text;
  for (const next of kept.slice(1)) {
    const step = productChain(value, frac(next.n, next.d), shown, next.text);
    pushTri(lines, tri(`Multiply: ${step.chain}.`, `गुणा कीजिए: ${step.chain}।`, `ਗੁਣਾ ਕਰੋ: ${step.chain}।`));
    value = step.result;
    shown = fmt(value);
  }
  return finish(lines, value, answer);
}

/* QL-073: A/B by the common factor ---------------------------------- */
function ql073(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify (\d+)\/(\d+) by extracting the common factor before dividing\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const a = BigInt(m[1]!);
  const b = BigInt(m[2]!);
  const g = gcdBigInt(a, b);
  if (g <= 1n) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `The HCF of ${a} and ${b} is ${g}: ${a} = ${g} × ${a / g} and ${b} = ${g} × ${b / g}.`,
    `${a} और ${b} का म.स.प. ${g} है: ${a} = ${g} × ${a / g} और ${b} = ${g} × ${b / g}।`,
    `${a} ਅਤੇ ${b} ਦਾ ਮ.ਸ.ਵ. ${g} ਹੈ: ${a} = ${g} × ${a / g} ਅਤੇ ${b} = ${g} × ${b / g}।`,
  ));
  const c = `${a}/${b} = (${g} × ${a / g})/(${g} × ${b / g}) = ${a / g}/${b / g}`;
  pushTri(lines, tri(`Cancel ${g}: ${c}.`, `${g} काटिए: ${c}।`, `${g} ਕੱਟੋ: ${c}।`));
  return finish(lines, frac(a, b), answer);
}

/* QL-074/075/087: ratio of two products ------------------------------ */
function factorsOf(text: string): bigint[] {
  return [...text.matchAll(/\d+/gu)].map((x) => BigInt(x[0]));
}

function productRatio(n: number, stem: string, answer: string): TriLines | undefined {
  let top: bigint[];
  let bottom: bigint[];
  let block: string | undefined;
  if (n === 87) {
    const m = /^Simplify \[(\(\d+ × \d+\)) × (\d+) × (\d+)\] \/ \[(\(\d+ × \d+\)) × (\d+) × (\d+)\]\.?$/u.exec(stem.trim());
    if (!m || m[1] !== m[4]) return undefined;
    block = m[1]!;
    top = [BigInt(m[2]!), BigInt(m[3]!)];
    bottom = [BigInt(m[5]!), BigInt(m[6]!)];
  } else {
    const m = /^(?:Find the value of|Simplify) \(([\d × ]+)\) ÷ \(([\d × ]+)\)\.?$/u.exec(stem.trim());
    if (!m) return undefined;
    top = factorsOf(m[1]!);
    bottom = factorsOf(m[2]!);
  }
  const lines = emptyLines();
  if (block) {
    const blockValue = product(factorsOf(block));
    pushTri(lines, tri(
      `The block ${block} = ${blockValue} is on both the top and the bottom, so it cancels.`,
      `खंड ${block} = ${blockValue} ऊपर और नीचे दोनों में है, इसलिए यह कट जाता है।`,
      `ਖੰਡ ${block} = ${blockValue} ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਦੋਵਾਂ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਇਹ ਕੱਟ ਜਾਂਦਾ ਹੈ।`,
    ));
  }
  const restTop = [...top];
  const restBottom: bigint[] = [];
  const common: bigint[] = [];
  for (const f of bottom) {
    const at = restTop.indexOf(f);
    if (at >= 0) { restTop.splice(at, 1); common.push(f); } else restBottom.push(f);
  }
  if (common.length > 0) {
    const names = list(common.map(String));
    pushTri(lines, block
      ? tri(
        `${names.en} also appear${common.length === 1 ? "s" : ""} on both sides, so cancel ${common.length === 1 ? "it" : "them"} too.`,
        `${names.hi} भी दोनों ओर है, इसलिए ${common.length === 1 ? "इसे" : "इन्हें"} भी काटिए।`,
        `${names.pa} ਵੀ ਦੋਵੇਂ ਪਾਸੇ ਹੈ, ਇਸ ਲਈ ${common.length === 1 ? "ਇਸ ਨੂੰ" : "ਇਨ੍ਹਾਂ ਨੂੰ"} ਵੀ ਕੱਟੋ।`,
      )
      : tri(
        `${names.en} appear on both the top and the bottom, so they cancel.`,
        `${names.hi} ऊपर और नीचे दोनों में हैं, इसलिए ये कट जाते हैं।`,
        `${names.pa} ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ ਦੋਵਾਂ ਵਿੱਚ ਹਨ, ਇਸ ਲਈ ਇਹ ਕੱਟ ਜਾਂਦੇ ਹਨ।`,
      ));
  }
  const p = product(restTop);
  const q = product(restBottom);
  const value = frac(p, q);
  const topText = restTop.length ? chain(restTop) : "1";
  const raw = restBottom.length ? `${topText}/${restBottom.length > 1 ? `(${chain(restBottom)})` : chain(restBottom)}` : topText;
  const parts = [raw];
  if (restTop.length > 1 || restBottom.length > 1) parts.push(restBottom.length ? `${p}/${q}` : String(p));
  if (fmt(value) !== parts[parts.length - 1]) parts.push(fmt(value));
  const left = parts.join(" = ");
  pushTri(lines, tri(`What is left: ${left}.`, `बचा हुआ भाग: ${left}।`, `ਬਾਕੀ ਬਚਿਆ: ${left}।`));
  return finish(lines, value, answer);
}

/* QL-076: n!/k! ------------------------------------------------------ */
function ql076(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify (\d+)! \/ (\d+)! without expanding both factorials completely\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const n = BigInt(m[1]!);
  const k = BigInt(m[2]!);
  if (k >= n) return undefined;
  const factors: bigint[] = [];
  for (let i = n; i > k; i -= 1n) factors.push(i);
  const value = product(factors);
  const lines = emptyLines();
  pushTri(lines, tri(
    `Write ${n}! only down to ${k}!: ${n}! = ${chain(factors)} × ${k}!.`,
    `${n}! को केवल ${k}! तक खोलिए: ${n}! = ${chain(factors)} × ${k}!।`,
    `${n}! ਨੂੰ ਸਿਰਫ਼ ${k}! ਤੱਕ ਖੋਲ੍ਹੋ: ${n}! = ${chain(factors)} × ${k}!।`,
  ));
  const c = `${n}!/${k}! = ${chain(factors)} = ${value}`;
  pushTri(lines, tri(`Cancel ${k}!: ${c}.`, `${k}! काटिए: ${c}।`, `${k}! ਕੱਟੋ: ${c}।`));
  return finish(lines, frac(value, 1n), answer);
}

/* QL-077 / QL-082: telescoping products ------------------------------ */
function telescopingProduct(n: number, stem: string, answer: string): TriLines | undefined {
  const body = n === 77
    ? /^Simplify the reciprocal product (.+?)\.?$/u.exec(stem.trim())?.[1]
    : /^Evaluate (.+?)\.?$/u.exec(stem.trim())?.[1];
  if (!body) return undefined;
  const fracs = [...body.matchAll(/(\d+)\/(\d+)/gu)].map((x) => ({ n: BigInt(x[1]!), d: BigInt(x[2]!) }));
  if (fracs.length < 3) return undefined;
  const lines = emptyLines();
  const first = fracs[0]!;
  const last = fracs[fracs.length - 1]!;
  let value: Rational;
  if (n === 77) {
    for (let i = 1; i < fracs.length; i += 1) if (fracs[i]!.n !== fracs[i - 1]!.d) return undefined;
    const a = fracs[1]!.n;
    const b = last.n;
    pushTri(lines, tri(
      `Each numerator cancels the denominator just before it: ${a} with ${a}, ${a + 1n} with ${a + 1n}, and so on up to ${b}.`,
      `हर अंश अपने ठीक पहले वाले हर से कट जाता है: ${a} से ${a}, ${a + 1n} से ${a + 1n}, और इसी तरह ${b} तक।`,
      `ਹਰ ਅੰਸ਼ ਆਪਣੇ ਠੀਕ ਪਹਿਲਾਂ ਵਾਲੇ ਹਰ ਨਾਲ ਕੱਟ ਜਾਂਦਾ ਹੈ: ${a} ਨਾਲ ${a}, ${a + 1n} ਨਾਲ ${a + 1n}, ਅਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ${b} ਤੱਕ।`,
    ));
    value = frac(first.n, last.d);
    const v = `${first.n}/${last.d}`;
    pushTri(lines, tri(
      `Only the first numerator ${first.n} and the last denominator ${last.d} are left: ${v}.`,
      `केवल पहला अंश ${first.n} और आखिरी हर ${last.d} बचते हैं: ${v}।`,
      `ਸਿਰਫ਼ ਪਹਿਲਾ ਅੰਸ਼ ${first.n} ਅਤੇ ਆਖਰੀ ਹਰ ${last.d} ਬਚਦੇ ਹਨ: ${v}।`,
    ));
  } else {
    for (let i = 1; i < fracs.length; i += 1) if (fracs[i]!.d !== fracs[i - 1]!.n) return undefined;
    const a = first.n;
    const b = fracs[fracs.length - 2]!.n;
    pushTri(lines, tri(
      `Each denominator cancels the numerator just before it: ${a} with ${a}, ${a + 1n} with ${a + 1n}, and so on up to ${b}.`,
      `हर हर अपने ठीक पहले वाले अंश से कट जाता है: ${a} से ${a}, ${a + 1n} से ${a + 1n}, और इसी तरह ${b} तक।`,
      `ਹਰ ਹਰ ਆਪਣੇ ਠੀਕ ਪਹਿਲਾਂ ਵਾਲੇ ਅੰਸ਼ ਨਾਲ ਕੱਟ ਜਾਂਦਾ ਹੈ: ${a} ਨਾਲ ${a}, ${a + 1n} ਨਾਲ ${a + 1n}, ਅਤੇ ਇਸੇ ਤਰ੍ਹਾਂ ${b} ਤੱਕ।`,
    ));
    value = frac(last.n, first.d);
    const raw = `${last.n}/${first.d}`;
    const v = fmt(value) === raw ? raw : `${raw} = ${fmt(value)}`;
    pushTri(lines, tri(
      `Only the last numerator ${last.n} and the first denominator ${first.d} are left: ${v}.`,
      `केवल आखिरी अंश ${last.n} और पहला हर ${first.d} बचते हैं: ${v}।`,
      `ਸਿਰਫ਼ ਆਖਰੀ ਅੰਸ਼ ${last.n} ਅਤੇ ਪਹਿਲਾ ਹਰ ${first.d} ਬਚਦੇ ਹਨ: ${v}।`,
    ));
  }
  return finish(lines, value, answer);
}

/* QL-078: (a² − b²)/c ------------------------------------------------ */
function ql078(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify \((\d+)² − (\d+)²\) \/ (\d+)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [a, b, c] = [BigInt(m[1]!), BigInt(m[2]!), BigInt(m[3]!)];
  const s = a + b;
  const d = a - b;
  const lines = emptyLines();
  const f = `${a}² − ${b}² = (${a} + ${b})(${a} − ${b}) = ${s} × ${d}`;
  pushTri(lines, tri(
    `Use x² − y² = (x + y)(x − y) instead of squaring: ${f}.`,
    `वर्ग निकालने की बजाय x² − y² = (x + y)(x − y) लगाइए: ${f}।`,
    `ਵਰਗ ਕੱਢਣ ਦੀ ਥਾਂ x² − y² = (x + y)(x − y) ਲਗਾਓ: ${f}।`,
  ));
  const value = frac(s * d, c);
  const v = fmt(value);
  if (s === c || d === c) {
    const f = `${s} × ${d} ÷ ${c} = ${v}`;
    pushTri(lines, tri(
      `The ${c} on the bottom cancels the factor ${c}: ${f}.`,
      `नीचे का ${c} गुणनखंड ${c} से कट जाता है: ${f}।`,
      `ਹੇਠਲਾ ${c} ਗੁਣਨਖੰਡ ${c} ਨਾਲ ਕੱਟ ਜਾਂਦਾ ਹੈ: ${f}।`,
    ));
  } else {
    let f: string;
    if (s % c === 0n) f = `${s} ÷ ${c} = ${s / c}, ${s / c} × ${d} = ${v}`;
    else if (d % c === 0n) f = `${d} ÷ ${c} = ${d / c}, ${s} × ${d / c} = ${v}`;
    else f = `${s} × ${d} ÷ ${c} = ${s * d} ÷ ${c} = ${v}`;
    pushTri(lines, tri(`Now divide by ${c}: ${f}.`, `अब ${c} से भाग दीजिए: ${f}।`, `ਹੁਣ ${c} ਨਾਲ ਭਾਗ ਕਰੋ: ${f}।`));
  }
  return finish(lines, value, answer);
}

/* QL-079: (a + b)(a − b) --------------------------------------------- */
function ql079(stem: string, answer: string): TriLines | undefined {
  const m = /^Evaluate \((\d+) \+ (\d+)\)\((\d+) − (\d+)\) using the structural shortcut\.?$/u.exec(stem.trim());
  if (!m || m[1] !== m[3] || m[2] !== m[4]) return undefined;
  const a = BigInt(m[1]!);
  const b = BigInt(m[2]!);
  const value = a * a - b * b;
  const lines = emptyLines();
  const f = `(${a} + ${b})(${a} − ${b}) = ${a}² − ${b}² = ${a * a} − ${b * b} = ${value}`;
  pushTri(lines, tri(
    `(x + y)(x − y) = x² − y², so square the two numbers and subtract: ${f}.`,
    `(x + y)(x − y) = x² − y², इसलिए दोनों संख्याओं के वर्ग घटाइए: ${f}।`,
    `(x + y)(x − y) = x² − y², ਇਸ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦੇ ਵਰਗ ਘਟਾਓ: ${f}।`,
  ));
  return finish(lines, frac(value, 1n), answer);
}

/* QL-080: a ÷ (b ÷ c) ------------------------------------------------ */
function ql080(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify (\d+ ÷ \(\d+ ÷ \d+\))\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const worked = evaluateExpressionText(m[1]!);
  if (!worked) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    "The bracket comes first. Do not divide left to right across it.",
    "पहले कोष्ठक हल कीजिए। कोष्ठक के पार बाएँ से दाएँ भाग मत दीजिए।",
    "ਪਹਿਲਾਂ ਬਰੈਕਟ ਹੱਲ ਕਰੋ। ਬਰੈਕਟ ਦੇ ਪਾਰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਭਾਗ ਨਾ ਕਰੋ।",
  ));
  for (const lang of LANGS) lines[lang].push(...worked.lines[lang]);
  return finish(lines, worked.value, answer);
}

/* QL-081: telescoping sum -------------------------------------------- */
function ql081(stem: string, answer: string): TriLines | undefined {
  const pairs = [...stem.matchAll(/\(1\/(\d+) − 1\/(\d+)\)/gu)].map((x) => [BigInt(x[1]!), BigInt(x[2]!)] as const);
  if (pairs.length < 2) return undefined;
  for (let i = 1; i < pairs.length; i += 1) if (pairs[i]![0] !== pairs[i - 1]![1]) return undefined;
  const p = pairs[0]![0];
  const q = pairs[pairs.length - 1]![1];
  const m = pairs[0]![1];
  const lines = emptyLines();
  pushTri(lines, tri(
    `Open the brackets: −1/${m} is cancelled by the +1/${m} in the next bracket, and the same happens all the way along.`,
    `कोष्ठक खोलिए: −1/${m} अगले कोष्ठक के +1/${m} से कट जाता है, और यही आगे तक होता है।`,
    `ਬਰੈਕਟ ਖੋਲ੍ਹੋ: −1/${m} ਅਗਲੀ ਬਰੈਕਟ ਦੇ +1/${m} ਨਾਲ ਕੱਟ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਇਹੀ ਅੱਗੇ ਤੱਕ ਹੁੰਦਾ ਹੈ।`,
  ));
  const value = frac(q - p, p * q);
  const raw = `${q - p}/${p * q}`;
  const f = `1/${p} − 1/${q} = (${q} − ${p})/(${p} × ${q}) = ${raw}${fmt(value) !== raw ? ` = ${fmt(value)}` : ""}`;
  pushTri(lines, tri(
    `Only the first and the last terms remain: ${f}.`,
    `केवल पहला और आखिरी पद बचते हैं: ${f}।`,
    `ਸਿਰਫ਼ ਪਹਿਲਾ ਅਤੇ ਆਖਰੀ ਪਦ ਬਚਦੇ ਹਨ: ${f}।`,
  ));
  return finish(lines, value, answer);
}

/* QL-083: product of (1 − 1/k)(1 + 1/k) ------------------------------ */
function ql083(stem: string, answer: string): TriLines | undefined {
  const ks = [...stem.matchAll(/\(1−1\/(\d+)\)\(1\+1\/(\d+)\)/gu)].map((x) => (x[1] === x[2] ? BigInt(x[1]!) : -1n));
  if (ks.length < 2 || ks.some((k) => k < 2n)) return undefined;
  for (let i = 1; i < ks.length; i += 1) if (ks[i] !== ks[i - 1]! + 1n) return undefined;
  const p = ks[0]!;
  const q = ks[ks.length - 1]!;
  const lines = emptyLines();
  const ex = `(1 − 1/${p})(1 + 1/${p}) = ${p - 1n}/${p} × ${p + 1n}/${p}`;
  pushTri(lines, tri(
    `Write each bracket as a fraction. For example, ${ex}.`,
    `हर कोष्ठक को भिन्न के रूप में लिखिए। जैसे ${ex}।`,
    `ਹਰ ਬਰੈਕਟ ਨੂੰ ਭਿੰਨ ਵਜੋਂ ਲਿਖੋ। ਜਿਵੇਂ ${ex}।`,
  ));
  const down = frac(p - 1n, q);
  const up = frac(q + 1n, p);
  const dRaw = `${p - 1n}/${q}`;
  const uRaw = `${q + 1n}/${p}`;
  const dText = `${p - 1n}/${p} × ${p}/${p + 1n} × … × ${q - 1n}/${q} = ${dRaw}`;
  const uText = `${p + 1n}/${p} × ${p + 2n}/${p + 1n} × … × ${q + 1n}/${q} = ${uRaw}`;
  pushTri(lines, tri(
    `The "minus" fractions telescope: ${dText}.`,
    `"घटाव" वाली भिन्नें आपस में कटती हैं: ${dText}।`,
    `"ਘਟਾਓ" ਵਾਲੀਆਂ ਭਿੰਨਾਂ ਆਪਸ ਵਿੱਚ ਕੱਟਦੀਆਂ ਹਨ: ${dText}।`,
  ));
  pushTri(lines, tri(
    `The "plus" fractions telescope too: ${uText}.`,
    `"जोड़" वाली भिन्नें भी कटती हैं: ${uText}।`,
    `"ਜੋੜ" ਵਾਲੀਆਂ ਭਿੰਨਾਂ ਵੀ ਕੱਟਦੀਆਂ ਹਨ: ${uText}।`,
  ));
  const step = productChain(down, up, dRaw, uRaw);
  pushTri(lines, tri(`Multiply: ${step.chain}.`, `गुणा कीजिए: ${step.chain}।`, `ਗੁਣਾ ਕਰੋ: ${step.chain}।`));
  return finish(lines, step.result, answer);
}

/* QL-084: (a/b) × (□/a) = c ------------------------------------------ */
function ql084(stem: string, answer: string): TriLines | undefined {
  const m = /^If \((\d+)\/(\d+)\) × \(□\/(\d+)\) = (\d+), find □\.?$/u.exec(stem.trim());
  if (!m || m[1] !== m[3]) return undefined;
  const a = m[1]!;
  const b = BigInt(m[2]!);
  const c = BigInt(m[4]!);
  const lines = emptyLines();
  pushTri(lines, tri(
    `${a} is on the top of the first fraction and the bottom of the second, so it cancels: (${a}/${b}) × (□/${a}) = □/${b}.`,
    `${a} पहली भिन्न के ऊपर और दूसरी के नीचे है, इसलिए कट जाता है: (${a}/${b}) × (□/${a}) = □/${b}।`,
    `${a} ਪਹਿਲੀ ਭਿੰਨ ਦੇ ਉੱਪਰ ਅਤੇ ਦੂਜੀ ਦੇ ਹੇਠਾਂ ਹੈ, ਇਸ ਲਈ ਕੱਟ ਜਾਂਦਾ ਹੈ: (${a}/${b}) × (□/${a}) = □/${b}।`,
  ));
  const v = c * b;
  pushTri(lines, tri(
    `□/${b} = ${c}, so □ = ${c} × ${b} = ${v}.`,
    `□/${b} = ${c}, इसलिए □ = ${c} × ${b} = ${v}।`,
    `□/${b} = ${c}, ਇਸ ਲਈ □ = ${c} × ${b} = ${v}।`,
  ));
  return finish(lines, frac(v, 1n), answer);
}

/* QL-085: cancelling across addition --------------------------------- */
function ql085(stem: string, answer: string): TriLines | undefined {
  const m = /^A student simplifies \((\d+) \+ (\d+)\)\/(\d+) as 1 \+ (\d+) by cancelling (\d+)/u.exec(stem.trim());
  if (!m || m[1] !== m[3] || m[2] !== m[4] || m[1] !== m[5]) return undefined;
  if (answer.trim() !== "Cancellation across addition is invalid") return undefined;
  const a = m[1]!;
  const b = m[2]!;
  const right = `${a}/${a} + ${b}/${a} = 1 + ${b}/${a}`;
  const lines = emptyLines();
  pushTri(lines, tri(
    `You can cancel only a factor of the whole top. Here the top is ${a} + ${b}, a sum, so ${a} cannot be cancelled from just one part.`,
    `केवल पूरे अंश का गुणनखंड ही काटा जा सकता है। यहाँ अंश ${a} + ${b} एक योग है, इसलिए केवल एक भाग से ${a} नहीं काटा जा सकता।`,
    `ਸਿਰਫ਼ ਪੂਰੇ ਅੰਸ਼ ਦਾ ਗੁਣਨਖੰਡ ਹੀ ਕੱਟਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇੱਥੇ ਅੰਸ਼ ${a} + ${b} ਇੱਕ ਜੋੜ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚੋਂ ${a} ਨਹੀਂ ਕੱਟਿਆ ਜਾ ਸਕਦਾ।`,
  ));
  pushTri(lines, tri(
    `The correct split is (${a} + ${b})/${a} = ${right}, not 1 + ${b}.`,
    `सही विभाजन (${a} + ${b})/${a} = ${right} है, 1 + ${b} नहीं।`,
    `ਸਹੀ ਵੰਡ (${a} + ${b})/${a} = ${right} ਹੈ, 1 + ${b} ਨਹੀਂ।`,
  ));
  pushTri(lines, tri(
    `Answer: ${answer.trim()}.`,
    "अतः उत्तर: जोड़ के आर-पार काट-छाँट करना अवैध है।",
    "ਇਸ ਲਈ ਉੱਤਰ: ਜੋੜ ਦੇ ਆਰ-ਪਾਰ ਕਟੌਤੀ ਕਰਨਾ ਅਵੈਧ ਹੈ।",
  ));
  return lines;
}

/* QL-086: (a/b) × c --------------------------------------------------- */
function ql086(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify \((\d+)\/(\d+)\) × (\d+) without multiplying large numbers first\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const a = BigInt(m[1]!);
  const b = BigInt(m[2]!);
  const c = BigInt(m[3]!);
  const g = gcdBigInt(a, b);
  const lines = emptyLines();
  const reduced = frac(a, b);
  if (g > 1n) {
    const r = `${a}/${b} = (${g} × ${a / g})/(${g} × ${b / g}) = ${fmt(reduced)}`;
    pushTri(lines, tri(
      `Reduce the fraction first by its HCF ${g}: ${r}.`,
      `पहले भिन्न को उसके म.स.प. ${g} से सरल कीजिए: ${r}।`,
      `ਪਹਿਲਾਂ ਭਿੰਨ ਨੂੰ ਉਸ ਦੇ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਸਰਲ ਕਰੋ: ${r}।`,
    ));
  }
  const step = productChain(reduced, frac(c, 1n), fmt(reduced), String(c));
  pushTri(lines, tri(`Then multiply: ${step.chain}.`, `फिर गुणा कीजिए: ${step.chain}।`, `ਫਿਰ ਗੁਣਾ ਕਰੋ: ${step.chain}।`));
  return finish(lines, step.result, answer);
}

/* QL-088: [(a/b) + (b/a)] ÷ [N/D] ------------------------------------ */
function ql088(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify \[\((\d+)\/(\d+)\) \+ \((\d+)\/(\d+)\)\] ÷ \[\((\d+)\)\/(\d+)\]\.?$/u.exec(stem.trim());
  if (!m || m[1] !== m[4] || m[2] !== m[3]) return undefined;
  const a = BigInt(m[1]!);
  const b = BigInt(m[2]!);
  const N = BigInt(m[5]!);
  const D = BigInt(m[6]!);
  const top = a * a + b * b;
  if (a * b !== D || top !== N) return undefined;
  const lines = emptyLines();
  const f = `${a}/${b} + ${b}/${a} = (${a}² + ${b}²)/(${a} × ${b}) = (${a * a} + ${b * b})/${D} = ${N}/${D}`;
  pushTri(lines, tri(`Bracket first: ${f}.`, `पहले कोष्ठक: ${f}।`, `ਪਹਿਲਾਂ ਬਰੈਕਟ: ${f}।`));
  pushTri(lines, tri(
    `The divisor is also ${N}/${D}, and any non-zero number divided by itself is 1: ${N}/${D} ÷ ${N}/${D} = 1.`,
    `भाजक भी ${N}/${D} है, और कोई भी शून्येतर संख्या स्वयं से भाग देने पर 1 देती है: ${N}/${D} ÷ ${N}/${D} = 1।`,
    `ਭਾਜਕ ਵੀ ${N}/${D} ਹੈ, ਅਤੇ ਕੋਈ ਵੀ ਗੈਰ-ਸਿਫ਼ਰ ਸੰਖਿਆ ਆਪਣੇ ਆਪ ਨਾਲ ਭਾਗ ਕਰਨ ਉੱਤੇ 1 ਦਿੰਦੀ ਹੈ: ${N}/${D} ÷ ${N}/${D} = 1।`,
  ));
  return finish(lines, frac(1n, 1n), answer);
}

/* QL-089: [(k × a) + (k × b)] / (k × c) ------------------------------ */
function ql089(stem: string, answer: string): TriLines | undefined {
  const m = /^Simplify \[\((\d+) × (\d+)\) \+ \((\d+) × (\d+)\)\] \/ \((\d+) × (\d+)\) by compressing the repeated block first\.?$/u.exec(stem.trim());
  if (!m || m[1] !== m[3] || m[1] !== m[5]) return undefined;
  const k = m[1]!;
  const a = BigInt(m[2]!);
  const b = BigInt(m[4]!);
  const c = BigInt(m[6]!);
  const lines = emptyLines();
  const t = `${k} × ${a} + ${k} × ${b} = ${k} × (${a} + ${b})`;
  pushTri(lines, tri(`Take ${k} common from the top: ${t}.`, `ऊपर से ${k} उभयनिष्ठ निकालिए: ${t}।`, `ਉੱਪਰੋਂ ${k} ਸਾਂਝਾ ਕੱਢੋ: ${t}।`));
  const value = frac(a + b, c);
  const raw = `${a + b}/${c}`;
  const f = `(${a} + ${b})/${c} = ${raw}${fmt(value) !== raw ? ` = ${fmt(value)}` : ""}`;
  pushTri(lines, tri(
    `Now ${k} is a factor of the whole top and of the bottom, so cancel it: ${f}.`,
    `अब ${k} पूरे अंश और हर दोनों का गुणनखंड है, इसलिए इसे काटिए: ${f}।`,
    `ਹੁਣ ${k} ਪੂਰੇ ਅੰਸ਼ ਅਤੇ ਹਰ ਦੋਵਾਂ ਦਾ ਗੁਣਨਖੰਡ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਕੱਟੋ: ${f}।`,
  ));
  return finish(lines, value, answer);
}

/* QL-090: best first step -------------------------------------------- */
function ql090(stem: string, answer: string): TriLines | undefined {
  const m = /^Before evaluating \((\d+)\/(\d+)\) × \((\d+)\/(\d+)\), which first step/u.exec(stem.trim());
  if (!m) return undefined;
  const [a, b, c, d] = [m[1]!, m[2]!, m[3]!, m[4]!].map(BigInt) as [bigint, bigint, bigint, bigint];
  const g = gcdBigInt(a, b);
  const key = /^Reduce (\d+)\/(\d+) by the common factor (\d+) first$/u.exec(answer.trim());
  if (!key || BigInt(key[1]!) !== a || BigInt(key[2]!) !== b || BigInt(key[3]!) !== g || g <= 1n) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `${a} and ${b} share the factor ${g}, so reduce first: ${a}/${b} = ${a / g}/${b / g}.`,
    `${a} और ${b} में ${g} उभयनिष्ठ गुणनखंड है, इसलिए पहले सरल कीजिए: ${a}/${b} = ${a / g}/${b / g}।`,
    `${a} ਅਤੇ ${b} ਵਿੱਚ ${g} ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਸਰਲ ਕਰੋ: ${a}/${b} = ${a / g}/${b / g}।`,
  ));
  pushTri(lines, tri(
    `Multiplying first would create the bigger numbers ${a} × ${c} = ${a * c} and ${b} × ${d} = ${b * d}.`,
    `पहले गुणा करने पर बड़ी संख्याएँ बनतीं: ${a} × ${c} = ${a * c} और ${b} × ${d} = ${b * d}।`,
    `ਪਹਿਲਾਂ ਗੁਣਾ ਕਰਨ ਨਾਲ ਵੱਡੀਆਂ ਸੰਖਿਆਵਾਂ ਬਣਦੀਆਂ: ${a} × ${c} = ${a * c} ਅਤੇ ${b} × ${d} = ${b * d}।`,
  ));
  pushTri(lines, tri(
    `Answer: ${answer.trim()}.`,
    `अतः उत्तर: पहले ${a}/${b} को साझा गुणनखंड ${g} से सरल करें।`,
    `ਇਸ ਲਈ ਉੱਤਰ: ਪਹਿਲਾਂ ${a}/${b} ਨੂੰ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ${g} ਨਾਲ ਸਰਲ ਕਰੋ।`,
  ));
  return lines;
}

/* QL-091: Route A vs Route B ----------------------------------------- */
function ql091(stem: string, answer: string): TriLines | undefined {
  const m = /^For \((\d+)\/(\d+)\) × \((\d+)\/(\d+)\), Route A multiplies first to get (\d+)\/(\d+)\. Route B first reduces (\d+)\/(\d+) to (\d+)\/(\d+) and then multiplies/u.exec(stem.trim());
  if (!m) return undefined;
  if (answer.trim() !== "Both routes are valid, but Route B is more efficient") return undefined;
  const [a, b, c, d, pa, pb, , , ra, rb] = m.slice(1, 11).map((x) => BigInt(x!));
  if (a! * c! !== pa || b! * d! !== pb) return undefined;
  const value = frac(pa!, pb!);
  const g = gcdBigInt(pa!, pb!);
  const routeA = `${pa}/${pb} = ${fmt(value)}`;
  const routeB = productChain(frac(ra!, rb!), frac(c!, d!), `${ra}/${rb}`, `${c}/${d}`);
  if (!eq(routeB.result, value)) return undefined;
  const lines = emptyLines();
  pushTri(lines, tri(
    `Route A: ${routeA} after dividing top and bottom by ${g}.`,
    `विधि A: ${pa}/${pb} के अंश और हर को ${g} से भाग देने पर ${fmt(value)}।`,
    `ਵਿਧੀ A: ${pa}/${pb} ਦੇ ਅੰਸ਼ ਅਤੇ ਹਰ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਕਰਨ ਉੱਤੇ ${fmt(value)}।`,
  ));
  pushTri(lines, tri(`Route B: ${routeB.chain}.`, `विधि B: ${routeB.chain}।`, `ਵਿਧੀ B: ${routeB.chain}।`));
  pushTri(lines, tri(
    `Both give ${fmt(value)}, because cancelling a common factor never changes the value. Route B works with smaller numbers.`,
    `दोनों से ${fmt(value)} मिलता है, क्योंकि उभयनिष्ठ गुणनखंड काटने से मान नहीं बदलता। विधि B में छोटी संख्याएँ आती हैं।`,
    `ਦੋਵਾਂ ਨਾਲ ${fmt(value)} ਮਿਲਦਾ ਹੈ, ਕਿਉਂਕਿ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਟਣ ਨਾਲ ਮੁੱਲ ਨਹੀਂ ਬਦਲਦਾ। ਵਿਧੀ B ਵਿੱਚ ਛੋਟੀਆਂ ਸੰਖਿਆਵਾਂ ਆਉਂਦੀਆਂ ਹਨ।`,
  ));
  pushTri(lines, tri(
    `Answer: ${answer.trim()}.`,
    "अतः उत्तर: दोनों विधियाँ वैध हैं, लेकिन विधि B अधिक कुशल है।",
    "ਇਸ ਲਈ ਉੱਤਰ: ਦੋਵੇਂ ਵਿਧੀਆਂ ਵੈਧ ਹਨ, ਪਰ ਵਿਧੀ B ਵੱਧ ਕੁਸ਼ਲ ਹੈ।",
  ));
  return lines;
}

/* QL-184: Σ 1/(k(k+1)) ------------------------------------------------ */
function ql184(stem: string, answer: string): TriLines | undefined {
  const terms = [...stem.matchAll(/\\frac\{1\}\{(\d+) \\times (\d+)\}/gu)].map((x) => [BigInt(x[1]!), BigInt(x[2]!)] as const);
  if (terms.length < 2) return undefined;
  for (const [x, y] of terms) if (y !== x + 1n) return undefined;
  for (let i = 1; i < terms.length; i += 1) if (terms[i]![0] !== terms[i - 1]![1]) return undefined;
  const [p, p1] = terms[0]!;
  const q = terms[terms.length - 1]![1];
  const lines = emptyLines();
  const ex = `1/(${p} × ${p1}) = 1/${p} − 1/${p1}`;
  pushTri(lines, tri(
    `Each term splits into a difference, because the two numbers in the bottom differ by 1. For example, ${ex}.`,
    `हर पद एक अंतर में टूटता है, क्योंकि नीचे की दोनों संख्याओं में 1 का अंतर है। जैसे ${ex}।`,
    `ਹਰ ਪਦ ਇੱਕ ਅੰਤਰ ਵਿੱਚ ਟੁੱਟਦਾ ਹੈ, ਕਿਉਂਕਿ ਹੇਠਲੀਆਂ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ 1 ਦਾ ਅੰਤਰ ਹੈ। ਜਿਵੇਂ ${ex}।`,
  ));
  pushTri(lines, tri(
    `All the middle fractions cancel, so only 1/${p} − 1/${q} is left.`,
    `बीच की सभी भिन्नें कट जाती हैं, इसलिए केवल 1/${p} − 1/${q} बचता है।`,
    `ਵਿਚਕਾਰਲੀਆਂ ਸਾਰੀਆਂ ਭਿੰਨਾਂ ਕੱਟ ਜਾਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ 1/${p} − 1/${q} ਬਚਦਾ ਹੈ।`,
  ));
  const value = frac(q - p, p * q);
  const raw = `${q - p}/${p * q}`;
  const f = `1/${p} − 1/${q} = (${q} − ${p})/(${p} × ${q}) = ${raw}${fmt(value) !== raw ? ` = ${fmt(value)}` : ""}`;
  pushTri(lines, tri(`${f}.`, `${f}।`, `${f}।`));
  return finish(lines, value, answer);
}

export function buildSapCp005NativeLines(qlId: string, stem: string, answer: string): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  try {
    switch (n) {
      case 72: return ql072(stem, answer);
      case 73: return ql073(stem, answer);
      case 74: case 75: case 87: return productRatio(n, stem, answer);
      case 76: return ql076(stem, answer);
      case 77: case 82: return telescopingProduct(n, stem, answer);
      case 78: return ql078(stem, answer);
      case 79: return ql079(stem, answer);
      case 80: return ql080(stem, answer);
      case 81: return ql081(stem, answer);
      case 83: return ql083(stem, answer);
      case 84: return ql084(stem, answer);
      case 85: return ql085(stem, answer);
      case 86: return ql086(stem, answer);
      case 88: return ql088(stem, answer);
      case 89: return ql089(stem, answer);
      case 90: return ql090(stem, answer);
      case 91: return ql091(stem, answer);
      case 184: return ql184(stem, answer);
      default: return undefined;
    }
  } catch {
    return undefined;
  }
}
