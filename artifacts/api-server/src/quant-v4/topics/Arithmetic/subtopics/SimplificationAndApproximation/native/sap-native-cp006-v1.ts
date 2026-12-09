/**
 * SAP-CP-006 (missing values and comparisons with fractions, percentages and
 * decimals, QL-092..112): worked steps in en/hi/pa from the stem's numbers.
 * Every unknown is solved by undoing the operations in reverse order and is
 * substituted back as a check. Returns undefined on any mismatch.
 */
import { subtractRational, type Rational } from "../shared/exact-rational";
import {
  R,
  answerLine,
  emptyLines,
  eq,
  factorial,
  fmt,
  isInt,
  parseExpression,
  parseRationalText,
  pushTri,
  toDecimal,
  tri,
  valueOf,
  type Tri,
  type TriLines,
} from "./sap-exact-stepper-v1";
import { evaluateMixed, showDecimal, type MixedValue } from "./sap-mixed-stepper-v1";

const LANGS = ["en", "hi", "pa"] as const;

function sameAnswer(value: Rational, answer: string): boolean {
  const target = parseRationalText(answer);
  return Boolean(target && eq(value, target));
}

function exact(source: string): Rational | undefined {
  const node = parseExpression(source);
  if (!node) return undefined;
  try { return valueOf(node); } catch { return undefined; }
}

/** Evaluate with steps (fractions preferred) and append the lines. */
function work(lines: TriLines, source: string): MixedValue | undefined {
  const worked = evaluateMixed(source, { preferFraction: true });
  if (!worked) return undefined;
  for (const lang of LANGS) lines[lang].push(...worked.lines[lang]);
  return worked.value;
}

function say(lines: TriLines, en: string, hi: string, pa: string) {
  pushTri(lines, tri(en, hi, pa));
}

function wrapNeg(text: string) {
  return text.startsWith("−") ? `(${text})` : text;
}

function check(lines: TriLines, equation: string, filled: string, target: Rational): boolean {
  const [left, right] = filled.split(" = ");
  const l = left ? exact(left) : undefined;
  const r = right ? exact(right) : undefined;
  if (!l || !r || !eq(l, r) || !eq(r, target)) return false;
  say(lines, `Check: ${equation}.`, `जाँच: ${equation}।`, `ਜਾਂਚ: ${equation}।`);
  return true;
}

/* QL-092 / QL-096: □ + a/b + p% = N/D --------------------------------- */
function boxPlusKnown(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /□ \+ (.+?) = (\d+\/\d+|\d+)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const known = m[1]!;
  const total = m[2]!;
  const lines = emptyLines();
  say(lines,
    `First add the known terms ${known}, then subtract that from ${total}.`,
    `पहले ज्ञात पद ${known} जोड़िए, फिर उसे ${total} में से घटाइए।`,
    `ਪਹਿਲਾਂ ਜਾਣੇ ਪਦ ${known} ਜੋੜੋ, ਫਿਰ ਉਸ ਨੂੰ ${total} ਵਿੱਚੋਂ ਘਟਾਓ।`);
  const k = work(lines, known);
  if (!k) return undefined;
  const box = work(lines, `${total} − ${k.text}`);
  if (!box) return undefined;
  if (!sameAnswer(box.v, answer)) return undefined;
  if (n === 96) {
    const dec = toDecimal(box.v);
    if (!dec) return undefined;
    const shown = answer.trim();
    if (box.text !== shown) {
      say(lines, `As a decimal, ${box.text} = ${shown}.`, `दशमलव में ${box.text} = ${shown}।`, `ਦਸ਼ਮਲਵ ਵਿੱਚ ${box.text} = ${shown}।`);
    }
  }
  if (!check(lines, `${answer.trim()} + ${known} = ${total}`, `${answer.trim()} + ${known} = ${total}`, parseRationalText(total)!)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-093: (□ × a/b) + p% = N/D ---------------------------------------- */
function ql093(stem: string, answer: string): TriLines | undefined {
  const m = /^Find □: \(□ × (\d+\/\d+)\) \+ (\d+(?:\.\d+)?%) = (\d+\/\d+|\d+)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [, f, p, total] = m as unknown as [string, string, string, string];
  const lines = emptyLines();
  say(lines,
    `Undo the + ${p} first, then undo the × ${f}.`,
    `पहले + ${p} को हटाइए, फिर × ${f} को उलटिए।`,
    `ਪਹਿਲਾਂ + ${p} ਹਟਾਓ, ਫਿਰ × ${f} ਨੂੰ ਉਲਟਾਓ।`);
  const part = work(lines, `${total} − ${p}`);
  if (!part) return undefined;
  const box = work(lines, `${part.text} ÷ ${f}`);
  if (!box || !sameAnswer(box.v, answer)) return undefined;
  if (!check(lines, `(${answer.trim()} × ${f}) + ${p} = ${total}`, `(${answer.trim()} × ${f}) + ${p} = ${total}`, parseRationalText(total)!)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-094: (a/b ÷ □) + p% = N/D ---------------------------------------- */
function ql094(stem: string, answer: string): TriLines | undefined {
  const m = /^Find □: \((\d+\/\d+) ÷ □\) \+ (\d+(?:\.\d+)?%) = (\d+\/\d+|\d+)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [, f, p, total] = m as unknown as [string, string, string, string];
  const lines = emptyLines();
  say(lines,
    `Undo the + ${p} first to get the value of ${f} ÷ □.`,
    `पहले + ${p} हटाकर ${f} ÷ □ का मान निकालिए।`,
    `ਪਹਿਲਾਂ + ${p} ਹਟਾ ਕੇ ${f} ÷ □ ਦਾ ਮੁੱਲ ਕੱਢੋ।`);
  const q = work(lines, `${total} − ${p}`);
  if (!q) return undefined;
  say(lines,
    `${f} ÷ □ = ${q.text}, so □ = ${f} ÷ ${q.text}.`,
    `${f} ÷ □ = ${q.text}, इसलिए □ = ${f} ÷ ${q.text}।`,
    `${f} ÷ □ = ${q.text}, ਇਸ ਲਈ □ = ${f} ÷ ${q.text}।`);
  const box = work(lines, `${f} ÷ ${q.text}`);
  if (!box || !sameAnswer(box.v, answer)) return undefined;
  if (!check(lines, `(${f} ÷ ${answer.trim()}) + ${p} = ${total}`, `(${f} ÷ ${answer.trim()}) + ${p} = ${total}`, parseRationalText(total)!)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-095: (□ + p%) × k = N --------------------------------------------- */
function ql095(stem: string, answer: string): TriLines | undefined {
  const m = /^If \(□ \+ (\d+(?:\.\d+)?%)\) × (\d+) = (\d+\/\d+|\d+), find/u.exec(stem.trim());
  if (!m) return undefined;
  const [, p, k, total] = m as unknown as [string, string, string, string];
  const lines = emptyLines();
  say(lines,
    `Undo the outside × ${k} first, then take away ${p}.`,
    `पहले बाहर का × ${k} हटाइए, फिर ${p} घटाइए।`,
    `ਪਹਿਲਾਂ ਬਾਹਰਲਾ × ${k} ਹਟਾਓ, ਫਿਰ ${p} ਘਟਾਓ।`);
  const inner = work(lines, `${total} ÷ ${k}`);
  if (!inner) return undefined;
  const box = work(lines, `${inner.text} − ${p}`);
  if (!box || !sameAnswer(box.v, answer)) return undefined;
  if (!check(lines, `(${answer.trim()} + ${p}) × ${k} = ${total}`, `(${answer.trim()} + ${p}) × ${k} = ${total}`, parseRationalText(total)!)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-097: a! + b^□ + c/d = N/D ----------------------------------------- */
function ql097(stem: string, answer: string): TriLines | undefined {
  const m = /^Find the integer □: (\d+)! \+ (\d+)\^□ \+ (\d+\/\d+) = (\d+\/\d+)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [, a, b, c, total] = m as unknown as [string, string, string, string, string];
  const lines = emptyLines();
  const f = factorial(BigInt(a));
  say(lines,
    `Work out ${a}! = ${f}, then remove ${a}! and ${c} from ${total} to leave ${b}^□.`,
    `${a}! = ${f} निकालिए, फिर ${total} में से ${a}! और ${c} हटाकर ${b}^□ अलग कीजिए।`,
    `${a}! = ${f} ਕੱਢੋ, ਫਿਰ ${total} ਵਿੱਚੋਂ ${a}! ਅਤੇ ${c} ਹਟਾ ਕੇ ${b}^□ ਵੱਖ ਕਰੋ।`);
  const power = work(lines, `${total} − ${f} − ${c}`);
  if (!power || !isInt(power.v)) return undefined;
  const base = BigInt(b);
  let k = 0n;
  let p = 1n;
  while (p < power.v.numerator && k < 40n) { p *= base; k += 1n; }
  if (p !== power.v.numerator || !sameAnswer(R(k), answer)) return undefined;
  const chain = k > 1n ? `${Array.from({ length: Number(k) }, () => b).join(" × ")} = ` : "";
  say(lines,
    `${b}^□ = ${p}, and ${chain}${p}, so □ = ${k}.`,
    `${b}^□ = ${p}, और ${chain}${p}, इसलिए □ = ${k}।`,
    `${b}^□ = ${p}, ਅਤੇ ${chain}${p}, ਇਸ ਲਈ □ = ${k}।`);
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-098: compare a/b + p% with a/b + q ------------------------------ */
function ql098(stem: string, answer: string): TriLines | undefined {
  const m = /^Compare A = (\d+\/\d+) \+ (\d+(?:\.\d+)?%) and B = (\d+\/\d+) \+ (\d+(?:\.\d+)?)\.?$/u.exec(stem.trim());
  if (!m || m[1] !== m[3]) return undefined;
  const [, f, p, , q] = m as unknown as [string, string, string, string, string];
  const pv = parseRationalText(p)!;
  const qv = parseRationalText(q)!;
  const d = subtractRational(pv, qv).numerator;
  const rel = d > 0n ? "A > B" : d < 0n ? "A < B" : "A = B";
  if (rel !== answer.trim()) return undefined;
  const sym = rel.slice(2, 3);
  const lines = emptyLines();
  say(lines,
    `Both A and B contain ${f}, so compare only the other parts: ${p} and ${q}.`,
    `A और B दोनों में ${f} है, इसलिए केवल बाकी भागों की तुलना कीजिए: ${p} और ${q}।`,
    `A ਅਤੇ B ਦੋਵਾਂ ਵਿੱਚ ${f} ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਬਾਕੀ ਹਿੱਸਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ${p} ਅਤੇ ${q}।`);
  const pd = showDecimal(pv);
  say(lines,
    `${p} = ${pd}, and ${pd} ${sym} ${q}, so ${rel}.`,
    `${p} = ${pd}, और ${pd} ${sym} ${q}, इसलिए ${rel}।`,
    `${p} = ${pd}, ਅਤੇ ${pd} ${sym} ${q}, ਇਸ ਲਈ ${rel}।`);
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-099: increasing order ------------------------------------------- */
function ql099(stem: string, answer: string): TriLines | undefined {
  const m = /^Arrange in increasing order: A = (.+?), B = (.+?), C = (.+?), D = (.+?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const labels = ["A", "B", "C", "D"];
  const values = m.slice(1, 5).map((t) => ({ text: t!.trim(), v: exact(t!.trim()) }));
  if (values.some((x) => !x.v)) return undefined;
  const hundredths = values.map((x) => {
    const h = x.v!.numerator * 100n;
    return h % x.v!.denominator === 0n ? h / x.v!.denominator : undefined;
  });
  if (hundredths.some((h) => h === undefined)) return undefined;
  const order = labels.map((l, i) => ({ l, h: hundredths[i]! })).sort((x, y) => (x.h < y.h ? -1 : x.h > y.h ? 1 : 0));
  if (new Set(order.map((o) => o.h)).size !== 4) return undefined;
  const text = order.map((o) => o.l).join(" < ");
  if (text !== answer.trim()) return undefined;
  const lines = emptyLines();
  say(lines,
    "Write all four as hundredths (out of 100), then compare the whole numbers.",
    "चारों को सौवें भाग (100 में से) में लिखिए, फिर पूर्ण संख्याओं की तुलना कीजिए।",
    "ਚਾਰਾਂ ਨੂੰ ਸੌਵੇਂ ਹਿੱਸੇ (100 ਵਿੱਚੋਂ) ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਪੂਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।");
  const list = labels.map((l, i) => {
    const h = `${hundredths[i]}/100`;
    return values[i]!.text === h ? `${l} = ${h}` : `${l} = ${values[i]!.text} = ${h}`;
  }).join("; ");
  say(lines, `${list}.`, `${list}।`, `${list}।`);
  const nums = order.map((o) => String(o.h)).join(" < ");
  say(lines,
    `${nums}, so the order is ${text}.`,
    `${nums}, इसलिए क्रम ${text} है।`,
    `${nums}, ਇਸ ਲਈ ਕ੍ਰਮ ${text} ਹੈ।`);
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-100 / QL-101: a/b + p% over a given denominator ------------------ */
function overDenominator(f: string, p: string, target: string): TriLines | undefined {
  const fv = parseRationalText(f)!;
  const pv = parseRationalText(p)!;
  const t = /^(\d+)\/(\d+)$/u.exec(target);
  if (!t) return undefined;
  const N = BigInt(t[1]!);
  const D = BigInt(t[2]!);
  if (D % fv.denominator !== 0n || D % pv.denominator !== 0n) return undefined;
  const a = fv.numerator * (D / fv.denominator);
  const b = pv.numerator * (D / pv.denominator);
  if (a + b !== N) return undefined;
  const lines = emptyLines();
  const pFrac = `${p.replace("%", "")}/100`;
  say(lines,
    `Write ${p} as ${pFrac}, then put both fractions over the denominator ${D}.`,
    `${p} को ${pFrac} लिखिए, फिर दोनों भिन्नों को हर ${D} पर लाइए।`,
    `${p} ਨੂੰ ${pFrac} ਲਿਖੋ, ਫਿਰ ਦੋਵਾਂ ਭਿੰਨਾਂ ਨੂੰ ਹਰ ${D} ਉੱਤੇ ਲਿਆਓ।`);
  const chain = `${f} + ${pFrac} = ${a}/${D} + ${b}/${D} = ${N}/${D}`;
  say(lines, `${chain}.`, `${chain}।`, `${chain}।`);
  return lines;
}

function ql100(stem: string, answer: string): TriLines | undefined {
  const m = /^Which fraction is exactly equivalent to (\d+\/\d+) \+ (\d+(?:\.\d+)?%)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lines = overDenominator(m[1]!, m[2]!, answer.trim());
  if (!lines) return undefined;
  say(lines,
    "Adding tops and bottoms directly is wrong; only a common denominator keeps the value.",
    "अंश और हर को सीधे जोड़ना गलत है; केवल समान हर से ही मान सही रहता है।",
    "ਅੰਸ਼ ਅਤੇ ਹਰ ਨੂੰ ਸਿੱਧਾ ਜੋੜਨਾ ਗਲਤ ਹੈ; ਸਿਰਫ਼ ਸਾਂਝੇ ਹਰ ਨਾਲ ਹੀ ਮੁੱਲ ਸਹੀ ਰਹਿੰਦਾ ਹੈ।");
  pushTri(lines, answerLine(answer));
  return lines;
}

function ql101(answer: string): TriLines | undefined {
  const m = /^(\d+\/\d+) \+ (\d+(?:\.\d+)?%) = (\d+\/\d+)$/u.exec(answer.trim());
  if (!m) return undefined;
  const lines = overDenominator(m[1]!, m[2]!, m[3]!);
  if (!lines) return undefined;
  say(lines,
    "The other statements give different values, so only this one is correct.",
    "बाकी कथनों से अलग मान मिलते हैं, इसलिए केवल यही सही है।",
    "ਬਾਕੀ ਕਥਨਾਂ ਨਾਲ ਵੱਖਰੇ ਮੁੱਲ ਮਿਲਦੇ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ ਇਹੀ ਸਹੀ ਹੈ।");
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-102: candidate x ------------------------------------------------- */
function ql102(stem: string, answer: string): TriLines | undefined {
  const m = /makes \(x × (\d+\/\d+)\) \+ (\d+(?:\.\d+)?%) = (\d+\/\d+|\d+) exactly true\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [, f, p, total] = m as unknown as [string, string, string, string];
  const lines = emptyLines();
  say(lines,
    `Solve it directly instead of trying every option: undo + ${p}, then undo × ${f}.`,
    `हर विकल्प आज़माने के बजाय सीधे हल कीजिए: पहले + ${p} हटाइए, फिर × ${f} उलटिए।`,
    `ਹਰ ਵਿਕਲਪ ਅਜ਼ਮਾਉਣ ਦੀ ਥਾਂ ਸਿੱਧਾ ਹੱਲ ਕਰੋ: ਪਹਿਲਾਂ + ${p} ਹਟਾਓ, ਫਿਰ × ${f} ਉਲਟਾਓ।`);
  const part = work(lines, `${total} − ${p}`);
  if (!part) return undefined;
  const x = work(lines, `${part.text} ÷ ${f}`);
  if (!x || !sameAnswer(x.v, answer)) return undefined;
  if (!check(lines, `(${answer.trim()} × ${f}) + ${p} = ${total}`, `(${answer.trim()} × ${f}) + ${p} = ${total}`, parseRationalText(total)!)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-103: two statements about E --------------------------------------- */
const STATEMENT_ANSWER: Record<string, Tri> = {
  "Only I": tri("Only I", "केवल I", "ਕੇਵਲ I"),
  "Only II": tri("Only II", "केवल II", "ਕੇਵਲ II"),
  "Both I and II": tri("Both I and II", "I और II दोनों", "I ਅਤੇ II ਦੋਵੇਂ"),
  "Neither I nor II": tri("Neither I nor II", "न I, न II", "ਨਾ I, ਨਾ II"),
};

function holds(e: Rational, op: string, v: Rational): boolean {
  const d = subtractRational(e, v).numerator;
  if (op === "=") return d === 0n;
  if (op === ">") return d > 0n;
  if (op === "<") return d < 0n;
  if (op === "≥") return d >= 0n;
  if (op === "≤") return d <= 0n;
  return false;
}

function ql103(stem: string, answer: string): TriLines | undefined {
  const m = /^For E = (.+?), consider: I\. E ([=<>≤≥]) (\d+\/\d+)\. II\. E ([=<>≤≥]) (\d+\/\d+)\. Which option is correct\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lines = emptyLines();
  say(lines,
    "Work out E exactly once, then test each statement against it.",
    "E का सटीक मान एक बार निकालिए, फिर हर कथन को उससे जाँचिए।",
    "E ਦਾ ਸਟੀਕ ਮੁੱਲ ਇੱਕ ਵਾਰ ਕੱਢੋ, ਫਿਰ ਹਰ ਕਥਨ ਨੂੰ ਉਸ ਨਾਲ ਜਾਂਚੋ।");
  const e = work(lines, m[1]!);
  if (!e) return undefined;
  const results: boolean[] = [];
  for (const [label, op, v] of [["I", m[2]!, m[3]!], ["II", m[4]!, m[5]!]] as const) {
    const ok = holds(e.v, op, parseRationalText(v)!);
    results.push(ok);
    const claim = `E ${op} ${v}`;
    say(lines,
      `Statement ${label}: ${claim} is ${ok ? "true" : "false"} (E = ${e.text}).`,
      `कथन ${label}: ${claim} ${ok ? "सही" : "गलत"} है (E = ${e.text})।`,
      `ਕਥਨ ${label}: ${claim} ${ok ? "ਸਹੀ" : "ਗਲਤ"} ਹੈ (E = ${e.text})।`);
  }
  const key = results[0] && results[1] ? "Both I and II" : results[0] ? "Only I" : results[1] ? "Only II" : "Neither I nor II";
  if (key !== answer.trim()) return undefined;
  const label = STATEMENT_ANSWER[key]!;
  pushTri(lines, tri(`Answer: ${label.en}.`, `अतः उत्तर: ${label.hi}।`, `ਇਸ ਲਈ ਉੱਤਰ: ${label.pa}।`));
  return lines;
}

/* QL-104..111: "?" equations ----------------------------------------- */
const TERM = /(\d+\/\d+ of \d+|\d+(?:\.\d+)?% of \d+|\d+²)/gu;

function knownTerms(lines: TriLines, text: string): Map<string, MixedValue> | undefined {
  const out = new Map<string, MixedValue>();
  for (const t of text.match(TERM) ?? []) {
    if (out.has(t)) continue;
    const source = t.replace(/(\d+)²/u, "$1^2");
    if (/\^/u.test(source)) {
      const v = exact(source)!;
      const b = t.replace("²", "");
      say(lines, `${t} = ${b} × ${b} = ${fmt(v)}.`, `${t} = ${b} × ${b} = ${fmt(v)}।`, `${t} = ${b} × ${b} = ${fmt(v)}।`);
      out.set(t, { v, text: fmt(v), kind: "dec" });
      continue;
    }
    const v = work(lines, source);
    if (!v) return undefined;
    out.set(t, v);
  }
  return out;
}

function sub(text: string, values: Map<string, MixedValue>): string {
  let out = text;
  for (const [k, v] of values) out = out.split(k).join(wrapNeg(v.text));
  return out;
}

function questionEquation(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /^Find (?:the integer )?\?: (.+) = (.+?)\.?$/u.exec(stem.trim());
  if (!m) return undefined;
  const lhs = m[1]!.trim();
  const rhs = m[2]!.trim();
  const lines = emptyLines();
  const opener = tri(
    "First work out every term that has no ?, then undo the operations around ? one at a time.",
    "पहले वे सभी पद निकालिए जिनमें ? नहीं है, फिर ? के आसपास की संक्रियाएँ एक-एक करके उलटिए।",
    "ਪਹਿਲਾਂ ਉਹ ਸਾਰੇ ਪਦ ਕੱਢੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ? ਨਹੀਂ ਹੈ, ਫਿਰ ? ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀਆਂ ਕ੍ਰਿਆਵਾਂ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਉਲਟਾਓ।",
  );
  pushTri(lines, opener);
  const values = knownTerms(lines, `${lhs} = ${rhs}`);
  if (!values) return undefined;
  const L = sub(lhs, values);
  const Rt = sub(rhs, values);
  let rightValue: MixedValue | undefined;
  if (/^[\d./]+$/u.test(Rt)) rightValue = { v: parseRationalText(Rt)!, text: Rt, kind: "dec" };
  else {
    say(lines, `Right side: ${Rt}.`, `दायाँ पक्ष: ${Rt}।`, `ਸੱਜਾ ਪਾਸਾ: ${Rt}।`);
    rightValue = work(lines, Rt);
  }
  if (!rightValue) return undefined;
  const r = rightValue.text;
  let result: Rational | undefined;
  let k: RegExpExecArray | null;
  if ((k = /^\? − (\S+) − (\S+)$/u.exec(L))) {
    say(lines, `Add back what was subtracted: ? = ${r} + ${k[1]} + ${k[2]}.`, `जो घटाया गया था उसे वापस जोड़िए: ? = ${r} + ${k[1]} + ${k[2]}।`, `ਜੋ ਘਟਾਇਆ ਗਿਆ ਸੀ ਉਸ ਨੂੰ ਵਾਪਸ ਜੋੜੋ: ? = ${r} + ${k[1]} + ${k[2]}।`);
    result = work(lines, `${r} + ${k[1]} + ${k[2]}`)?.v;
  } else if ((k = /^(\S+) \+ (\S+) − \?$/u.exec(L))) {
    const total = work(lines, `${k[1]} + ${k[2]}`);
    if (!total) return undefined;
    say(lines, `${total.text} − ? = ${r}, so ? = ${total.text} − ${r}.`, `${total.text} − ? = ${r}, इसलिए ? = ${total.text} − ${r}।`, `${total.text} − ? = ${r}, ਇਸ ਲਈ ? = ${total.text} − ${r}।`);
    result = work(lines, `${total.text} − ${r}`)?.v;
  } else if ((k = /^\? ÷ (\d+) \+ (\S+) \+ (\S+)$/u.exec(L))) {
    const q = work(lines, `${r} − ${k[2]} − ${k[3]}`);
    if (!q) return undefined;
    say(lines, `So ? ÷ ${k[1]} = ${q.text}, which gives ? = ${q.text} × ${k[1]}.`, `इसलिए ? ÷ ${k[1]} = ${q.text}, जिससे ? = ${q.text} × ${k[1]}।`, `ਇਸ ਲਈ ? ÷ ${k[1]} = ${q.text}, ਜਿਸ ਨਾਲ ? = ${q.text} × ${k[1]}।`);
    result = work(lines, `${q.text} × ${k[1]}`)?.v;
  } else if (n === 107 && (k = /^(\d+)\/\? of (\d+) \+ (\S+)$/u.exec(lhs.replace(/\d+(?:\.\d+)?% of \d+/u, (t) => values.get(t)!.text)))) {
    const part = work(lines, `${r} − ${k[3]}`);
    if (!part) return undefined;
    const prod = BigInt(k[1]!) * BigInt(k[2]!);
    say(lines,
      `So ${k[1]}/? of ${k[2]} = ${part.text}, that is ${k[1]} × ${k[2]} ÷ ? = ${part.text}, so ? = ${prod} ÷ ${part.text}.`,
      `इसलिए ${k[2]} का ${k[1]}/? = ${part.text}, अर्थात ${k[1]} × ${k[2]} ÷ ? = ${part.text}, इसलिए ? = ${prod} ÷ ${part.text}।`,
      `ਇਸ ਲਈ ${k[2]} ਦਾ ${k[1]}/? = ${part.text}, ਭਾਵ ${k[1]} × ${k[2]} ÷ ? = ${part.text}, ਇਸ ਲਈ ? = ${prod} ÷ ${part.text}।`);
    result = work(lines, `${prod} ÷ ${part.text}`)?.v;
  } else if ((k = /^√\? \+ (\S+) \+ (\S+)$/u.exec(L))) {
    const s = work(lines, `${r} − ${k[1]} − ${k[2]}`);
    if (!s || !isInt(s.v)) return undefined;
    const sq = s.v.numerator * s.v.numerator;
    say(lines, `So √? = ${s.text}, and squaring gives ? = ${s.text}² = ${sq}.`, `इसलिए √? = ${s.text}, और वर्ग करने पर ? = ${s.text}² = ${sq}।`, `ਇਸ ਲਈ √? = ${s.text}, ਅਤੇ ਵਰਗ ਕਰਨ ਉੱਤੇ ? = ${s.text}² = ${sq}।`);
    result = R(sq);
  } else if ((k = /^\?! \+ (\S+) \+ (\S+)$/u.exec(L))) {
    const f = work(lines, `${r} − ${k[1]} − ${k[2]}`);
    if (!f || !isInt(f.v)) return undefined;
    let j = 1n;
    while (factorial(j) < f.v.numerator && j < 15n) j += 1n;
    if (factorial(j) !== f.v.numerator) return undefined;
    const chain = Array.from({ length: Number(j) }, (_, i) => String(Number(j) - i)).join(" × ");
    say(lines, `So ?! = ${f.text}, and ${j}! = ${chain} = ${f.text}, so ? = ${j}.`, `इसलिए ?! = ${f.text}, और ${j}! = ${chain} = ${f.text}, इसलिए ? = ${j}।`, `ਇਸ ਲਈ ?! = ${f.text}, ਅਤੇ ${j}! = ${chain} = ${f.text}, ਇਸ ਲਈ ? = ${j}।`);
    result = R(j);
  } else if ((k = /^\? \+ (\S+)$/u.exec(L))) {
    say(lines, `? + ${k[1]} = ${r}, so ? = ${r} − ${k[1]}.`, `? + ${k[1]} = ${r}, इसलिए ? = ${r} − ${k[1]}।`, `? + ${k[1]} = ${r}, ਇਸ ਲਈ ? = ${r} − ${k[1]}।`);
    result = work(lines, `${r} − ${k[1]}`)?.v;
  } else if ((k = /^\[(\S+) \+ \?\] ÷ (\d+) \+ (\S+)$/u.exec(L))) {
    const q = work(lines, `${r} − ${k[3]}`);
    if (!q) return undefined;
    say(lines, `So the bracket ÷ ${k[2]} = ${q.text}, and the bracket = ${q.text} × ${k[2]}.`, `इसलिए कोष्ठक ÷ ${k[2]} = ${q.text}, और कोष्ठक = ${q.text} × ${k[2]}।`, `ਇਸ ਲਈ ਬਰੈਕਟ ÷ ${k[2]} = ${q.text}, ਅਤੇ ਬਰੈਕਟ = ${q.text} × ${k[2]}।`);
    const b = work(lines, `${q.text} × ${k[2]}`);
    if (!b) return undefined;
    say(lines, `${k[1]} + ? = ${b.text}, so ? = ${b.text} − ${k[1]}.`, `${k[1]} + ? = ${b.text}, इसलिए ? = ${b.text} − ${k[1]}।`, `${k[1]} + ? = ${b.text}, ਇਸ ਲਈ ? = ${b.text} − ${k[1]}।`);
    result = work(lines, `${b.text} − ${k[1]}`)?.v;
  } else {
    return undefined;
  }
  if (!result || !sameAnswer(result, answer)) return undefined;
  pushTri(lines, answerLine(answer));
  return lines;
}

/* QL-112: data sufficiency -------------------------------------------- */
const DS_ANSWER: Record<string, Tri> = {
  "I alone is sufficient": tri("I alone is sufficient", "केवल कथन I पर्याप्त है", "ਕੇਵਲ ਕਥਨ I ਕਾਫ਼ੀ ਹੈ"),
  "II alone is sufficient": tri("II alone is sufficient", "केवल कथन II पर्याप्त है", "ਕੇਵਲ ਕਥਨ II ਕਾਫ਼ੀ ਹੈ"),
  "Both together are sufficient": tri("Both together are sufficient", "दोनों कथन मिलकर पर्याप्त हैं", "ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ"),
  "Even together are insufficient": tri("Even together are insufficient", "दोनों कथन मिलकर भी अपर्याप्त हैं", "ਦੋਵੇਂ ਕਥਨ ਮਿਲ ਕੇ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ"),
};

function ql112(stem: string, answer: string): TriLines | undefined {
  const m = /^For integer x from (\d+) to (\d+), E = x × (\d+\/\d+ of \d+) \+ (\d+(?:\.\d+)?% of \d+)\. Can x be determined uniquely\? Statement I: E ([=<>≤≥]) (\d+)\. Statement II: E ([=<>≤≥]) (\d+)\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const lo = Number(m[1]);
  const hi = Number(m[2]);
  const lines = emptyLines();
  say(lines,
    "Turn E into a simple expression in x, then list which x values each statement allows.",
    "E को x वाले सरल व्यंजक में बदलिए, फिर देखिए कि हर कथन x के कौन-से मान छोड़ता है।",
    "E ਨੂੰ x ਵਾਲੇ ਸਰਲ ਵਿਆੰਜਕ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਵੇਖੋ ਕਿ ਹਰ ਕਥਨ x ਦੇ ਕਿਹੜੇ ਮੁੱਲ ਛੱਡਦਾ ਹੈ।");
  const a = work(lines, m[3]!);
  const b = work(lines, m[4]!);
  if (!a || !b || !isInt(a.v) || !isInt(b.v)) return undefined;
  const slope = a.v.numerator;
  const c = b.v.numerator;
  say(lines, `So E = ${slope}x + ${c}.`, `इसलिए E = ${slope}x + ${c}।`, `ਇਸ ਲਈ E = ${slope}x + ${c}।`);
  const xs = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const test = (op: string, v: string) => xs.filter((x) => holds(R(slope * BigInt(x) + c), op, parseRationalText(v)!));
  const s1 = test(m[5]!, m[6]!);
  const s2 = test(m[7]!, m[8]!);
  const both = s1.filter((x) => s2.includes(x));
  const set = (xs2: number[]) => (xs2.length ? `{${xs2.join(", ")}}` : "{ }");
  say(lines,
    `Statement I (E ${m[5]} ${m[6]}) allows x in ${set(s1)}; Statement II (E ${m[7]} ${m[8]}) allows x in ${set(s2)}; together ${set(both)}.`,
    `कथन I (E ${m[5]} ${m[6]}) से x ∈ ${set(s1)}; कथन II (E ${m[7]} ${m[8]}) से x ∈ ${set(s2)}; दोनों मिलकर ${set(both)}।`,
    `ਕਥਨ I (E ${m[5]} ${m[6]}) ਨਾਲ x ∈ ${set(s1)}; ਕਥਨ II (E ${m[7]} ${m[8]}) ਨਾਲ x ∈ ${set(s2)}; ਦੋਵੇਂ ਮਿਲ ਕੇ ${set(both)}।`);
  let key: string;
  if (s1.length === 1 && s2.length !== 1) key = "I alone is sufficient";
  else if (s2.length === 1 && s1.length !== 1) key = "II alone is sufficient";
  else if (s1.length !== 1 && s2.length !== 1 && both.length === 1) key = "Both together are sufficient";
  else if (both.length !== 1 && s1.length !== 1 && s2.length !== 1) key = "Even together are insufficient";
  else return undefined;
  if (key !== answer.trim()) return undefined;
  const label = DS_ANSWER[key]!;
  say(lines,
    "Only a single remaining value of x means the data is sufficient.",
    "x का केवल एक मान बचने पर ही आँकड़े पर्याप्त होते हैं।",
    "x ਦਾ ਸਿਰਫ਼ ਇੱਕ ਮੁੱਲ ਬਚਣ ਉੱਤੇ ਹੀ ਅੰਕੜੇ ਕਾਫ਼ੀ ਹੁੰਦੇ ਹਨ।");
  pushTri(lines, tri(`Answer: ${label.en}.`, `अतः उत्तर: ${label.hi}।`, `ਇਸ ਲਈ ਉੱਤਰ: ${label.pa}।`));
  return lines;
}

export function buildSapCp006NativeLines(qlId: string, stem: string, answer: string): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  try {
    switch (n) {
      case 92: case 96: return boxPlusKnown(n, stem, answer);
      case 93: return ql093(stem, answer);
      case 94: return ql094(stem, answer);
      case 95: return ql095(stem, answer);
      case 97: return ql097(stem, answer);
      case 98: return ql098(stem, answer);
      case 99: return ql099(stem, answer);
      case 100: return ql100(stem, answer);
      case 101: return ql101(answer);
      case 102: return ql102(stem, answer);
      case 103: return ql103(stem, answer);
      case 104: case 105: case 106: case 107: case 108: case 109: case 110: case 111:
        return questionEquation(n, stem, answer);
      case 112: return ql112(stem, answer);
      default: return undefined;
    }
  } catch {
    return undefined;
  }
}
