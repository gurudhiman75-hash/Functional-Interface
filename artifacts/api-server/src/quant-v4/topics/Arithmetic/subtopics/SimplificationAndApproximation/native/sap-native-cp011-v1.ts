/**
 * SAP-CP-011 / CP-012 (nearest option, errors, tolerance bands and
 * approximate "?" values; the QLs among 186..211 whose hi/pa explanations
 * were still generic): worked steps in en/hi/pa from the stem's own numbers.
 * Every builder recomputes the result exactly and returns undefined on any
 * mismatch with the frozen answer. The other QLs in these checkpoints
 * (192, 194, 195, 198, 199..206, 209) keep their existing, already-specific
 * explanations.
 */
import { addRational, divideRational, multiplyRational, subtractRational, type Rational } from "../shared/exact-rational";
import { R, answerLine, emptyLines, eq, fmt, parseRationalText, pushTri, tri, type Tri, type TriLines } from "./sap-exact-stepper-v1";
import { evaluateMixed, showDecimal } from "./sap-mixed-stepper-v1";
import { dec, roundAbs } from "./sap-native-cp007-v1";

function build(parts: Array<Tri | TriLines>, answer: string): TriLines {
  const out = emptyLines();
  for (const p of parts) {
    if (Array.isArray((p as TriLines).en)) {
      const t = p as TriLines;
      t.en.forEach((_, i) => pushTri(out, tri(t.en[i]!, t.hi[i]!, t.pa[i]!)));
    } else pushTri(out, p as Tri);
  }
  pushTri(out, answerLine(answer));
  return out;
}

const num = (s: string) => parseRationalText(s);
const absR = (v: Rational) => (v.numerator < 0n ? R(-v.numerator, v.denominator) : v);
const less = (a: Rational, b: Rational) => a.numerator * b.denominator < b.numerator * a.denominator;
const dist = (a: Rational, b: Rational) => absR(subtractRational(a, b));

function approx(v: Rational, places = 2): string {
  const scale = 10n ** BigInt(places);
  const sign = v.numerator < 0n ? -1n : 1n;
  const n = sign * v.numerator * scale * 2n + v.denominator;
  const q = n / (2n * v.denominator);
  return showDecimal(R(sign * q, scale));
}

function latexToPlain(s: string) {
  return s.replace(/\\times/gu, "×").replace(/\\div/gu, "÷").replace(/(?<=\s)-(?=\s)/gu, "−").replace(/\s+/gu, " ").trim();
}

/** single nearest option, with the runner-up distance; undefined on ties */
function nearestOption(value: Rational, options: readonly string[]) {
  const vals = options.map((o) => num(o));
  if (vals.some((v) => !v)) return undefined;
  const d = vals.map((v) => dist(v!, value));
  const order = d.map((x, i) => i).sort((i, j) => (less(d[i]!, d[j]!) ? -1 : less(d[j]!, d[i]!) ? 1 : 0));
  if (eq(d[order[0]!]!, d[order[1]!]!)) return undefined;
  return { best: options[order[0]!]!.trim(), bestD: d[order[0]!]!, second: options[order[1]!]!.trim(), secondD: d[order[1]!]! };
}

function nearestLine(valueText: string, n: NonNullable<ReturnType<typeof nearestOption>>): Tri {
  if (eq(n.bestD, R(0n))) {
    return tri(`${n.best} is itself one of the options.`, `${n.best} स्वयं एक विकल्प है।`, `${n.best} ਆਪ ਇੱਕ ਵਿਕਲਪ ਹੈ।`);
  }
  return tri(
    `${valueText} is ${showDecimal(n.bestD)} from ${n.best}; the next closest option, ${n.second}, is ${showDecimal(n.secondD)} away.`,
    `${valueText}, ${n.best} से ${showDecimal(n.bestD)} दूर है; अगला निकटतम विकल्प ${n.second}, ${showDecimal(n.secondD)} दूर है।`,
    `${valueText}, ${n.best} ਤੋਂ ${showDecimal(n.bestD)} ਦੂਰ ਹੈ; ਅਗਲਾ ਸਭ ਤੋਂ ਨੇੜਲਾ ਵਿਕਲਪ ${n.second}, ${showDecimal(n.secondD)} ਦੂਰ ਹੈ।`,
  );
}

/* ------------------------------------------------------------------ */
/* QL-186: scale a supplied square root                                */
/* ------------------------------------------------------------------ */

function ratSqrt(v: Rational): Rational | undefined {
  const s = (n: bigint) => {
    if (n < 0n) return undefined;
    let r = BigInt(Math.floor(Math.sqrt(Number(n))));
    while (r * r > n) r -= 1n;
    while ((r + 1n) * (r + 1n) <= n) r += 1n;
    return r * r === n ? r : undefined;
  };
  const a = s(v.numerator);
  const b = s(v.denominator);
  return a !== undefined && b !== undefined ? R(a, b) : undefined;
}

function scaledRoot(stem: string, answer: string): TriLines | undefined {
  const m = /^Given \\\( \\sqrt\{(\d+)\} \\approx (\d+\.\d+) \\\), estimate \\\( \\sqrt\{(\d+(?:\.\d+)?)\} \\\) to (\d) decimal places\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const p = R(BigInt(m[1]!));
  const v = num(m[2]!)!;
  const N = num(m[3]!)!;
  const r = ratSqrt(divideRational(N, p));
  if (!r) return undefined;
  const rText = showDecimal(r);
  if (!/^\d+(?:\.\d+)?$/u.test(rText)) return undefined;
  const places = Number(m[4]);
  const prod = multiplyRational(r, v);
  const prodText = showDecimal(prod);
  const pd = dec(prodText)!;
  const rounded = pd.k > places ? roundAbs(pd, places) : undefined;
  const padded = pd.k >= places ? prodText : `${prodText}${pd.k === 0 ? "." : ""}${"0".repeat(places - pd.k)}`;
  const shown = rounded ? rounded.result : padded;
  if (shown !== answer.trim()) return undefined;
  const r2 = showDecimal(multiplyRational(r, r));
  const lines: Tri[] = [];
  if (eq(r, R(1n))) {
    lines.push(tri(`${m[3]} = ${m[1]}, so √${m[3]} = √${m[1]} ≈ ${m[2]}.`, `${m[3]} = ${m[1]}, इसलिए √${m[3]} = √${m[1]} ≈ ${m[2]}।`, `${m[3]} = ${m[1]}, ਇਸ ਲਈ √${m[3]} = √${m[1]} ≈ ${m[2]}।`));
  } else {
    lines.push(
      tri(
        `Write ${m[3]} as ${m[1]} × ${r2} = ${m[1]} × ${rText}², so √${m[3]} = ${rText} × √${m[1]}.`,
        `${m[3]} को ${m[1]} × ${r2} = ${m[1]} × ${rText}² लिखिए, इसलिए √${m[3]} = ${rText} × √${m[1]}।`,
        `${m[3]} ਨੂੰ ${m[1]} × ${r2} = ${m[1]} × ${rText}² ਲਿਖੋ, ਇਸ ਲਈ √${m[3]} = ${rText} × √${m[1]}।`,
      ),
      tri(`${rText} × ${m[2]} = ${prodText}.`, `${rText} × ${m[2]} = ${prodText}।`, `${rText} × ${m[2]} = ${prodText}।`),
    );
  }
  if (rounded) {
    lines.push(tri(`To ${places} decimal places: ${prodText} → ${shown}.`, `${places} दशमलव स्थानों तक: ${prodText} → ${shown}।`, `${places} ਦਸ਼ਮਲਵ ਥਾਂਵਾਂ ਤੱਕ: ${prodText} → ${shown}।`));
  }
  if (!rounded && shown !== prodText) {
    lines.push(tri(`Written with ${places} decimal places: ${shown}.`, `${places} दशमलव स्थानों में लिखने पर: ${shown}।`, `${places} ਦਸ਼ਮਲਵ ਥਾਂਵਾਂ ਵਿੱਚ ਲਿਖਣ ਤੇ: ${shown}।`));
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-187, 189: decimal expression, nearest option / multiple of 10    */
/* ------------------------------------------------------------------ */

function decimalNearest(n: number, stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = n === 187
    ? /^Which option is closest to the value of \\\( (.+) \\\)\?$/u.exec(stem.trim())
    : /^The value of \\\( (.+) \\\) is nearest to which multiple of (\d+)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const expr = latexToPlain(m[1]!);
  const worked = evaluateMixed(expr);
  if (!worked) return undefined;
  const v = worked.value.v;
  const parts: Array<Tri | TriLines> = [worked.lines];
  if (n === 187) {
    const near = nearestOption(v, options);
    if (!near || near.best !== answer.trim()) return undefined;
    parts.push(nearestLine(worked.value.text, near));
  } else {
    const k = BigInt(m[2]!);
    const lo = (v.numerator / v.denominator / k) * k;
    const hi = lo + k;
    const target = less(dist(v, R(lo)), dist(v, R(hi))) ? lo : hi;
    if (target.toString() !== answer.trim() || eq(dist(v, R(lo)), dist(v, R(hi)))) return undefined;
    parts.push(tri(
      `${worked.value.text} lies between ${lo} and ${hi}, and is closer to ${target}.`,
      `${worked.value.text}, ${lo} और ${hi} के बीच है और ${target} के अधिक निकट है।`,
      `${worked.value.text}, ${lo} ਅਤੇ ${hi} ਦੇ ਵਿਚਕਾਰ ਹੈ ਅਤੇ ${target} ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ।`,
    ));
  }
  return build(parts, answer);
}

/* ------------------------------------------------------------------ */
/* QL-188: cancel, then nearest option                                 */
/* ------------------------------------------------------------------ */

function cancelNearest(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^Which option is closest to \\\( (\d+) \\times \\frac\{(\d+)\}\{(\d+)\} \\times \\frac\{(\d+)\}\{(\d+)\} \\\)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const [a, p, q, r, s] = m.slice(1, 6).map((x) => BigInt(x!));
  const v = multiplyRational(multiplyRational(R(a!), R(p!, q!)), R(r!, s!));
  const near = nearestOption(v, options);
  if (!near || near.best !== answer.trim()) return undefined;
  const lines: Tri[] = [];
  let top: bigint;
  let bottom: bigint;
  if (p === s) {
    lines.push(tri(`The ${p}s cancel: ${a} × ${p}/${q} × ${r}/${s} = ${a} × ${r}/${q}.`, `${p} कट जाते हैं: ${a} × ${p}/${q} × ${r}/${s} = ${a} × ${r}/${q}।`, `${p} ਕੱਟੇ ਜਾਂਦੇ ਹਨ: ${a} × ${p}/${q} × ${r}/${s} = ${a} × ${r}/${q}।`));
    top = a! * r!;
    bottom = q!;
  } else return undefined;
  const whole = top / bottom;
  const rem = top % bottom;
  if (rem === 0n) {
    lines.push(tri(`${a} × ${r} = ${top}, and ${top} ÷ ${bottom} = ${whole} exactly.`, `${a} × ${r} = ${top}, और ${top} ÷ ${bottom} = ${whole} (पूरा-पूरा)।`, `${a} × ${r} = ${top}, ਅਤੇ ${top} ÷ ${bottom} = ${whole} (ਪੂਰਾ-ਪੂਰਾ)।`));
  } else lines.push(tri(
    `${a} × ${r} = ${top}, and ${top} ÷ ${bottom} = ${whole} remainder ${rem}, so the value is about ${approx(v)}.`,
    `${a} × ${r} = ${top}, और ${top} ÷ ${bottom} = ${whole}, शेष ${rem}; इसलिए मान लगभग ${approx(v)} है।`,
    `${a} × ${r} = ${top}, ਅਤੇ ${top} ÷ ${bottom} = ${whole}, ਬਾਕੀ ${rem}; ਇਸ ਲਈ ਮੁੱਲ ਲਗਭਗ ${approx(v)} ਹੈ।`,
  ));
  lines.push(nearestLine(approx(v), near));
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-190: root near a perfect square, then nearest option             */
/* ------------------------------------------------------------------ */

function rootNearest(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^Which option is closest to \\\( \\sqrt\{(\d+\.\d+)\} \\times (\d+(?:\.\d+)?) \+ (\d+(?:\.\d+)?) \\\)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const x = Number(m[1]);
  const k = Math.round(Math.sqrt(x));
  if (Math.abs(k * k - x) > 1) return undefined;
  const est = evaluateMixed(`${k} × ${m[2]} + ${m[3]}`);
  if (!est) return undefined;
  const near = nearestOption(est.value.v, options);
  const exactF = Math.sqrt(x) * Number(m[2]) + Number(m[3]);
  const nearExact = options.map((o) => Math.abs(Number(o) - exactF));
  const bestExact = options[nearExact.indexOf(Math.min(...nearExact))]!.trim();
  if (!near || near.best !== answer.trim() || bestExact !== answer.trim()) return undefined;
  const side = k * k > x ? tri("just under", "थोड़ा कम", "ਥੋੜ੍ਹਾ ਘੱਟ") : tri("just over", "थोड़ा अधिक", "ਥੋੜ੍ਹਾ ਵੱਧ");
  return build([
    tri(
      `${m[1]} is ${side.en} ${k * k} = ${k}², so √${m[1]} ≈ ${k}.`,
      `${m[1]}, ${k * k} = ${k}² से ${side.hi} है, इसलिए √${m[1]} ≈ ${k}।`,
      `${m[1]}, ${k * k} = ${k}² ਤੋਂ ${side.pa} ਹੈ, ਇਸ ਲਈ √${m[1]} ≈ ${k}।`,
    ),
    est.lines,
    nearestLine(est.value.text, near),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-191: absolute error                                              */
/* ------------------------------------------------------------------ */

function absoluteError(stem: string, answer: string): TriLines | undefined {
  const m = /exact value of an arithmetic expression is (\d+(?:\.\d+)?), while a quick estimate gives (\d+(?:\.\d+)?)\./u.exec(stem);
  if (!m) return undefined;
  const a = num(m[1]!)!;
  const b = num(m[2]!)!;
  const d = dist(a, b);
  if (!eq(d, num(answer)!)) return undefined;
  const [big, small] = less(a, b) ? [m[2]!, m[1]!] : [m[1]!, m[2]!];
  return build([
    tri(
      `Absolute error = |exact − estimate| = |${m[1]} − ${m[2]}|, the size of the gap (never negative).`,
      `निरपेक्ष त्रुटि = |सटीक मान − अनुमान| = |${m[1]} − ${m[2]}|, यानी अंतर का आकार (कभी ऋणात्मक नहीं)।`,
      `ਨਿਰਪੇਖ ਗਲਤੀ = |ਸਟੀਕ ਮੁੱਲ − ਅੰਦਾਜ਼ਾ| = |${m[1]} − ${m[2]}|, ਯਾਨੀ ਅੰਤਰ ਦਾ ਆਕਾਰ (ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ)।`,
    ),
    tri(`${big} − ${small} = ${showDecimal(d)}.`, `${big} − ${small} = ${showDecimal(d)}।`, `${big} − ${small} = ${showDecimal(d)}।`),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-193: over or under for a product                                 */
/* ------------------------------------------------------------------ */

function productEstimateKind(stem: string, answer: string): TriLines | undefined {
  const m = /^For \\\( (\d+(?:\.\d+)?) \\times (\d+(?:\.\d+)?) \\\), replacing the two factors by (\d+(?:\.\d+)?) and (\d+(?:\.\d+)?) gives (\d+(?:\.\d+)?)\./u.exec(stem.trim());
  if (!m) return undefined;
  const [x, y, a, b, g] = m.slice(1, 6).map((t) => num(t!)!);
  if (!eq(multiplyRational(a!, b!), g!)) return undefined;
  const exact = multiplyRational(x!, y!);
  const kind = less(g!, exact) ? "Underestimate" : less(exact, g!) ? "Overestimate" : "Exact";
  if (answer.trim() !== kind) return undefined;
  const downA = less(a!, x!);
  const downB = less(b!, y!);
  const upA = less(x!, a!);
  const upB = less(y!, b!);
  const lines: Tri[] = [
    tri(`${m[1]} → ${m[3]} and ${m[2]} → ${m[4]}, giving ${m[3]} × ${m[4]} = ${m[5]}.`, `${m[1]} → ${m[3]} और ${m[2]} → ${m[4]}, जिससे ${m[3]} × ${m[4]} = ${m[5]}।`, `${m[1]} → ${m[3]} ਅਤੇ ${m[2]} → ${m[4]}, ਜਿਸ ਨਾਲ ${m[3]} × ${m[4]} = ${m[5]}।`),
  ];
  if ((downA || eq(a!, x!)) && (downB || eq(b!, y!)) && kind === "Underestimate") {
    lines.push(tri(
      "Both positive factors were made smaller (or kept), so the product can only fall: underestimate.",
      "दोनों धनात्मक गुणनखंड छोटे किए गए (या वैसे ही रहे), इसलिए गुणनफल घटेगा: कम अनुमान।",
      "ਦੋਵੇਂ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਛੋਟੇ ਕੀਤੇ ਗਏ (ਜਾਂ ਉਵੇਂ ਰਹੇ), ਇਸ ਲਈ ਗੁਣਨਫਲ ਘਟੇਗਾ: ਘੱਟ ਅੰਦਾਜ਼ਾ।",
    ));
  } else if ((upA || eq(a!, x!)) && (upB || eq(b!, y!)) && kind === "Overestimate") {
    lines.push(tri(
      "Both positive factors were made bigger (or kept), so the product can only rise: overestimate.",
      "दोनों धनात्मक गुणनखंड बड़े किए गए (या वैसे ही रहे), इसलिए गुणनफल बढ़ेगा: अधिक अनुमान।",
      "ਦੋਵੇਂ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਵੱਡੇ ਕੀਤੇ ਗਏ (ਜਾਂ ਉਵੇਂ ਰਹੇ), ਇਸ ਲਈ ਗੁਣਨਫਲ ਵਧੇਗਾ: ਵੱਧ ਅੰਦਾਜ਼ਾ।",
    ));
  } else {
    const word = kind === "Underestimate" ? tri("below", "कम", "ਘੱਟ") : tri("above", "अधिक", "ਵੱਧ");
    lines.push(tri(
      `One factor went up and one went down, so compare: exact ${m[1]} × ${m[2]} = ${showDecimal(exact)}, and ${m[5]} is ${word.en} it.`,
      `एक गुणनखंड बढ़ा और एक घटा, इसलिए तुलना कीजिए: सटीक ${m[1]} × ${m[2]} = ${showDecimal(exact)}, और ${m[5]} इससे ${word.hi} है।`,
      `ਇੱਕ ਗੁਣਨਖੰਡ ਵਧਿਆ ਅਤੇ ਇੱਕ ਘਟਿਆ, ਇਸ ਲਈ ਤੁਲਨਾ ਕਰੋ: ਸਟੀਕ ${m[1]} × ${m[2]} = ${showDecimal(exact)}, ਅਤੇ ${m[5]} ਇਸ ਤੋਂ ${word.pa} ਹੈ।`,
    ));
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-196: tolerance band                                              */
/* ------------------------------------------------------------------ */

function toleranceBand(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^The exact value of an expression is (\d+(?:\.\d+)?)\. Which option is within ±(\d+(?:\.\d+)?) of the exact value\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const c = num(m[1]!)!;
  const t = num(m[2]!)!;
  const lo = subtractRational(c, t);
  const hi = addRational(c, t);
  const inside = options.filter((o) => {
    const v = num(o);
    return v && !less(v, lo) && !less(hi, v);
  });
  if (inside.length !== 1 || inside[0]!.trim() !== answer.trim()) return undefined;
  const loT = showDecimal(lo);
  const hiT = showDecimal(hi);
  const out = options.filter((o) => o.trim() !== answer.trim()).map((o) => o.trim()).join(", ");
  return build([
    tri(
      `Allowed values: ${m[1]} − ${m[2]} = ${loT} up to ${m[1]} + ${m[2]} = ${hiT}.`,
      `स्वीकार्य मान: ${m[1]} − ${m[2]} = ${loT} से ${m[1]} + ${m[2]} = ${hiT} तक।`,
      `ਮਨਜ਼ੂਰ ਮੁੱਲ: ${m[1]} − ${m[2]} = ${loT} ਤੋਂ ${m[1]} + ${m[2]} = ${hiT} ਤੱਕ।`,
    ),
    tri(
      `${answer.trim()} is inside this band; ${out} fall outside it.`,
      `${answer.trim()} इस सीमा के अंदर है; ${out} इसके बाहर हैं।`,
      `${answer.trim()} ਇਸ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ; ${out} ਇਸ ਤੋਂ ਬਾਹਰ ਹਨ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-197: guaranteed nearest option over an interval                  */
/* ------------------------------------------------------------------ */

function guaranteedNearest(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^An expression is known to lie between (\d+) and (\d+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const L = BigInt(m[1]!);
  const U = BigInt(m[2]!);
  const c = BigInt(answer.trim());
  const worst = (c - L > U - c ? c - L : U - c);
  const others = options.map((o) => BigInt(o.trim())).filter((o) => o !== c);
  const best = (o: bigint) => (o < L ? L - o : o > U ? o - U : 0n);
  const closestOther = others.reduce((acc, o) => (best(o) < acc ? best(o) : acc), best(others[0]!));
  if (!(worst < closestOther) || c < L || c > U) return undefined;
  const near = others.filter((o) => best(o) === closestOther).map((o) => `${o} (${o < L ? `${o} to ${L}` : `${U} to ${o}`})`);
  const nearHi = others.filter((o) => best(o) === closestOther).map((o) => `${o} (${o < L ? `${o} से ${L}` : `${U} से ${o}`})`);
  const nearPa = others.filter((o) => best(o) === closestOther).map((o) => `${o} (${o < L ? `${o} ਤੋਂ ${L}` : `${U} ਤੋਂ ${o}`})`);
  return build([
    tri(
      `Every value from ${L} to ${U} is at most ${worst} away from ${c}.`,
      `${L} से ${U} तक का हर मान ${c} से अधिकतम ${worst} दूर है।`,
      `${L} ਤੋਂ ${U} ਤੱਕ ਦਾ ਹਰ ਮੁੱਲ ${c} ਤੋਂ ਵੱਧ ਤੋਂ ਵੱਧ ${worst} ਦੂਰ ਹੈ।`,
    ),
    tri(
      `The closest any other option can get is ${closestOther}: ${near.join(", ")}. Since ${worst} < ${closestOther}, ${c} is always nearest.`,
      `कोई दूसरा विकल्प कम से कम ${closestOther} दूर रहता है: ${nearHi.join(", ")}। चूँकि ${worst} < ${closestOther}, ${c} हमेशा सबसे निकट है।`,
      `ਕੋਈ ਹੋਰ ਵਿਕਲਪ ਘੱਟੋ-ਘੱਟ ${closestOther} ਦੂਰ ਰਹਿੰਦਾ ਹੈ: ${nearPa.join(", ")}। ਕਿਉਂਕਿ ${worst} < ${closestOther}, ${c} ਹਮੇਸ਼ਾ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-207, 208: integer ? inside a band                                */
/* ------------------------------------------------------------------ */

function ceilR(v: Rational) {
  const q = v.numerator / v.denominator;
  return v.numerator % v.denominator === 0n || v.numerator < 0n ? q : q + 1n;
}
function floorR(v: Rational) {
  const q = v.numerator / v.denominator;
  return v.numerator % v.denominator === 0n || v.numerator >= 0n ? q : q - 1n;
}

function integerInBand(stem: string, answer: string): TriLines | undefined {
  const m = /^For integer \?, which option makes \\\( (\d+(?:\.\d+)?) \+ \? \\\) lie within ±(\d+(?:\.\d+)?) of (\d+(?:\.\d+)?)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const a = num(m[1]!)!;
  const t = num(m[2]!)!;
  const b = num(m[3]!)!;
  const lo = subtractRational(b, t);
  const hi = addRational(b, t);
  const qlo = subtractRational(lo, a);
  const qhi = subtractRational(hi, a);
  const first = ceilR(qlo);
  const last = floorR(qhi);
  if (first !== last || first.toString() !== answer.trim()) return undefined;
  return build([
    tri(
      `${m[1]} + ? must be from ${m[3]} − ${m[2]} = ${showDecimal(lo)} to ${m[3]} + ${m[2]} = ${showDecimal(hi)}.`,
      `${m[1]} + ? का मान ${m[3]} − ${m[2]} = ${showDecimal(lo)} से ${m[3]} + ${m[2]} = ${showDecimal(hi)} तक होना चाहिए।`,
      `${m[1]} + ? ਦਾ ਮੁੱਲ ${m[3]} − ${m[2]} = ${showDecimal(lo)} ਤੋਂ ${m[3]} + ${m[2]} = ${showDecimal(hi)} ਤੱਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
    ),
    tri(
      `Subtract ${m[1]}: ? is from ${showDecimal(qlo)} to ${showDecimal(qhi)}. The only integer there is ${first}.`,
      `${m[1]} घटाइए: ? का मान ${showDecimal(qlo)} से ${showDecimal(qhi)} तक है। इसमें केवल एक पूर्णांक ${first} है।`,
      `${m[1]} ਘਟਾਓ: ? ਦਾ ਮੁੱਲ ${showDecimal(qlo)} ਤੋਂ ${showDecimal(qhi)} ਤੱਕ ਹੈ। ਇਸ ਵਿੱਚ ਸਿਰਫ਼ ਇੱਕ ਪੂਰਨ ਅੰਕ ${first} ਹੈ।`,
    ),
  ], answer);
}

function countInBand(stem: string, answer: string): TriLines | undefined {
  const m = /satisfy \\\( (\d+(?:\.\d+)?) \\le \? \\le (\d+(?:\.\d+)?) \\\)\./u.exec(stem);
  if (!m) return undefined;
  const lo = num(m[1]!)!;
  const hi = num(m[2]!)!;
  const first = ceilR(lo);
  const last = floorR(hi);
  const count = last - first + 1n;
  if (count.toString() !== answer.trim() || count < 1n) return undefined;
  const list = count <= 6n ? Array.from({ length: Number(count) }, (_, i) => (first + BigInt(i)).toString()).join(", ") : `${first}, …, ${last}`;
  return build([
    tri(
      `The smallest integer that is at least ${m[1]} is ${first}; the largest that is at most ${m[2]} is ${last}.`,
      `${m[1]} या उससे बड़ा सबसे छोटा पूर्णांक ${first} है; ${m[2]} या उससे छोटा सबसे बड़ा पूर्णांक ${last} है।`,
      `${m[1]} ਜਾਂ ਉਸ ਤੋਂ ਵੱਡਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੂਰਨ ਅੰਕ ${first} ਹੈ; ${m[2]} ਜਾਂ ਉਸ ਤੋਂ ਛੋਟਾ ਸਭ ਤੋਂ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ${last} ਹੈ।`,
    ),
    tri(
      `Integers ${list}: ${last} − ${first} + 1 = ${count}.`,
      `पूर्णांक ${list}: ${last} − ${first} + 1 = ${count}।`,
      `ਪੂਰਨ ਅੰਕ ${list}: ${last} − ${first} + 1 = ${count}।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-210: back from a rounded input                                   */
/* ------------------------------------------------------------------ */

function roundedInput(stem: string, answer: string): TriLines | undefined {
  const m = /evaluating \\\( (\d+)x \+ (\d+) \\\)\. The approximate result is (\d+)\./u.exec(stem);
  if (!m) return undefined;
  const k = BigInt(m[1]!);
  const c = BigInt(m[2]!);
  const res = BigInt(m[3]!);
  if ((res - c) % k !== 0n) return undefined;
  const r = (res - c) / k;
  const want = `${r - 1n}.5 ≤ x < ${r}.5`;
  if (answer.trim() !== want) return undefined;
  return build([
    tri(
      `${k} × (rounded x) + ${c} = ${res}, so rounded x = (${res} − ${c}) ÷ ${k} = ${r}.`,
      `${k} × (पूर्णांकित x) + ${c} = ${res}, इसलिए पूर्णांकित x = (${res} − ${c}) ÷ ${k} = ${r}।`,
      `${k} × (ਰਾਊਂਡ ਕੀਤਾ x) + ${c} = ${res}, ਇਸ ਲਈ ਰਾਊਂਡ ਕੀਤਾ x = (${res} − ${c}) ÷ ${k} = ${r}।`,
    ),
    tri(
      `x rounds to ${r} from ${r - 1n}.5 (it rounds up to ${r}) up to, but not including, ${r}.5 (that rounds to ${r + 1n}).`,
      `x पूर्णांकित होकर ${r} तब बनता है जब x, ${r - 1n}.5 (जो ऊपर ${r} बनता है) से ${r}.5 तक हो, ${r}.5 को छोड़कर (वह ${r + 1n} बनता है)।`,
      `x ਰਾਊਂਡ ਹੋ ਕੇ ${r} ਤਦ ਬਣਦਾ ਹੈ ਜਦੋਂ x, ${r - 1n}.5 (ਜੋ ਉੱਪਰ ${r} ਬਣਦਾ ਹੈ) ਤੋਂ ${r}.5 ਤੱਕ ਹੋਵੇ, ${r}.5 ਨੂੰ ਛੱਡ ਕੇ (ਉਹ ${r + 1n} ਬਣਦਾ ਹੈ)।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-211: root-and-fraction "?" value                                 */
/* ------------------------------------------------------------------ */

function rootFraction(stem: string, answer: string): TriLines | undefined {
  const m = /\\frac\{\\sqrt\[3\]\{(\S+) \\times (\S+)\} \\times \\sqrt\{\\frac\{(\S+) \\times (\S+)\}\{(\S+)\}\}\}\{(\S+) \\times (\S+) \+ (\S+) - (\S+)\} = \\frac\{\?\}\{(\d+)\}/u.exec(stem);
  if (!m) return undefined;
  const raw = m.slice(1, 10) as string[];
  const r = raw.map((t) => (/^\d+$/u.test(t) ? t : roundAbs(dec(t)!, 0)?.result));
  if (r.some((x) => !x)) return undefined;
  const [a, b, c, d, e, f, g, h, i] = r.map((x) => BigInt(x!));
  const cube = a! * b!;
  const cr = BigInt(Math.round(Math.cbrt(Number(cube))));
  if (cr ** 3n !== cube) return undefined;
  if ((c! * d!) % e! !== 0n) return undefined;
  const inside = (c! * d!) / e!;
  const sr = BigInt(Math.round(Math.sqrt(Number(inside))));
  if (sr * sr !== inside) return undefined;
  const den = f! * g! + h! - i!;
  if (den === 0n) return undefined;
  const K = BigInt(m[10]!);
  const lhs = R(cr * sr, den);
  const q = multiplyRational(lhs, R(K));
  if (!eq(q, num(answer)!)) return undefined;
  const pairs = raw.filter((t, idx) => t !== r[idx]).map((t) => `${t} ≈ ${r[raw.indexOf(t)]}`).join(", ");
  return build([
    tri(`Take each decimal to the nearest whole number: ${pairs}.`, `हर दशमलव को निकटतम पूर्ण संख्या लीजिए: ${pairs}।`, `ਹਰ ਦਸ਼ਮਲਵ ਨੂੰ ਸਭ ਤੋਂ ਨੇੜਲੀ ਪੂਰਨ ਸੰਖਿਆ ਲਵੋ: ${pairs}।`),
    tri(`Cube root: ∛(${a} × ${b}) = ∛${cube} = ${cr}.`, `घनमूल: ∛(${a} × ${b}) = ∛${cube} = ${cr}।`, `ਘਣਮੂਲ: ∛(${a} × ${b}) = ∛${cube} = ${cr}।`),
    tri(`Square root: √(${c} × ${d} ÷ ${e}) = √${inside} = ${sr}.`, `वर्गमूल: √(${c} × ${d} ÷ ${e}) = √${inside} = ${sr}।`, `ਵਰਗਮੂਲ: √(${c} × ${d} ÷ ${e}) = √${inside} = ${sr}।`),
    tri(`Bottom: ${f} × ${g} + ${h} − ${i} = ${den}.`, `हर: ${f} × ${g} + ${h} − ${i} = ${den}।`, `ਹਰ: ${f} × ${g} + ${h} − ${i} = ${den}।`),
    tri(
      `Left side ≈ (${cr} × ${sr}) ÷ ${den} = ${fmt(lhs)}, so ?/${K} = ${fmt(lhs)} and ? = ${fmt(lhs)} × ${K} = ${fmt(q)}.`,
      `बायाँ पक्ष ≈ (${cr} × ${sr}) ÷ ${den} = ${fmt(lhs)}, इसलिए ?/${K} = ${fmt(lhs)} और ? = ${fmt(lhs)} × ${K} = ${fmt(q)}।`,
      `ਖੱਬਾ ਪਾਸਾ ≈ (${cr} × ${sr}) ÷ ${den} = ${fmt(lhs)}, ਇਸ ਲਈ ?/${K} = ${fmt(lhs)} ਅਤੇ ? = ${fmt(lhs)} × ${K} = ${fmt(q)}।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* Dispatch                                                            */
/* ------------------------------------------------------------------ */

export const SAP_CP011_012_NATIVE_QLS = [186, 187, 188, 189, 190, 191, 193, 196, 197, 207, 208, 210, 211] as const;

export function buildSapCp011NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  switch (n) {
    case 186: return scaledRoot(stem, answer);
    case 187: case 189: return decimalNearest(n, stem, answer, options);
    case 188: return cancelNearest(stem, answer, options);
    case 190: return rootNearest(stem, answer, options);
    case 191: return absoluteError(stem, answer);
    case 193: return productEstimateKind(stem, answer);
    case 196: return toleranceBand(stem, answer, options);
    case 197: return guaranteedNearest(stem, answer, options);
    case 207: return integerInBand(stem, answer);
    case 208: return countInBand(stem, answer);
    case 210: return roundedInput(stem, answer);
    case 211: return rootFraction(stem, answer);
    default: return undefined;
  }
}
