/**
 * SAP-CP-009 (estimating products, quotients, ratios and percentages,
 * QL-147..164): worked steps in en/hi/pa from the stem's own numbers. Each
 * builder recomputes the estimate exactly and returns undefined on any
 * mismatch with the frozen answer. QL-150, 151, 157, 158 and 160 keep their
 * existing explanations, which already show the specific working.
 */
import { addRational, divideRational, multiplyRational, type Rational } from "../shared/exact-rational";
import { R, answerLine, emptyLines, eq, fmt, parseRationalText, pushTri, tri, type Tri, type TriLines } from "./sap-exact-stepper-v1";
import { evaluateMixed, showDecimal } from "./sap-mixed-stepper-v1";
import { TEN, dec, decidingDigit, placeDp, roundAbs } from "./sap-native-cp007-v1";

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

const same = (v: Rational, answer: string) => {
  const t = parseRationalText(answer);
  return Boolean(t && eq(v, t));
};

function roundText(text: string, dp: number): string | undefined {
  const x = dec(text);
  if (!x) return undefined;
  if (dp >= x.k && dp >= 0) return text;
  return roundAbs(x, dp)?.result;
}

function roundRow(pairs: Array<[string, string]>): Tri {
  const list = pairs.map(([a, b]) => `${a} → ${b}`).join(", ");
  return tri(`Round first: ${list}.`, `पहले पूर्णांकित कीजिए: ${list}।`, `ਪਹਿਲਾਂ ਰਾਊਂਡ ਕਰੋ: ${list}।`);
}

function trailingZeros(n: bigint) {
  let z = 0;
  while (n !== 0n && n % 10n === 0n) {
    n /= 10n;
    z += 1;
  }
  return { core: n, z };
}

/** a × b for whole numbers, with the "set the end zeros aside" shortcut when it helps */
function multiplyWhole(a: bigint, b: bigint): Tri[] {
  const p = a * b;
  const A = trailingZeros(a);
  const B = trailingZeros(b);
  const z = A.z + B.z;
  if (z === 0) return [tri(`Multiply: ${a} × ${b} = ${p}.`, `गुणा कीजिए: ${a} × ${b} = ${p}।`, `ਗੁਣਾ ਕਰੋ: ${a} × ${b} = ${p}।`)];
  const core = A.core * B.core;
  if (A.core === 1n || B.core === 1n) {
    const power = A.core === 1n ? a : b;
    const other = A.core === 1n ? b : a;
    const k = A.core === 1n ? A.z : B.z;
    return [tri(
      `Multiplying by ${power} just adds ${k} zero${k === 1 ? "" : "s"}: ${other} × ${power} = ${p}.`,
      `${power} से गुणा करने पर बस ${k} शून्य जुड़ते हैं: ${other} × ${power} = ${p}।`,
      `${power} ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ ਬੱਸ ${k} ਸਿਫ਼ਰ ਜੁੜਦੇ ਹਨ: ${other} × ${power} = ${p}।`,
    )];
  }
  return [tri(
    `Set the ${z} end zero${z === 1 ? "" : "s"} aside: ${A.core} × ${B.core} = ${core}, then put ${z === 1 ? "it" : "them"} back: ${a} × ${b} = ${p}.`,
    `अंत के ${z} शून्य अलग रखिए: ${A.core} × ${B.core} = ${core}, फिर ${z === 1 ? "उसे" : "उन्हें"} वापस लगाइए: ${a} × ${b} = ${p}।`,
    `ਅੰਤ ਦੇ ${z} ਸਿਫ਼ਰ ਵੱਖ ਰੱਖੋ: ${A.core} × ${B.core} = ${core}, ਫਿਰ ${z === 1 ? "ਉਸ ਨੂੰ" : "ਉਨ੍ਹਾਂ ਨੂੰ"} ਵਾਪਸ ਲਾਓ: ${a} × ${b} = ${p}।`,
  )];
}

function divideWhole(a: bigint, b: bigint): Tri[] | undefined {
  if (b === 0n || a % b !== 0n) return undefined;
  const q = a / b;
  const A = trailingZeros(a);
  const B = trailingZeros(b);
  const z = Math.min(A.z, B.z);
  const lines: Tri[] = [];
  if (z > 0) {
    const a2 = a / TEN(z);
    const b2 = b / TEN(z);
    lines.push(tri(
      `Cancel ${z} zero${z === 1 ? "" : "s"} from both: ${a2} ÷ ${b2} = ${q}.`,
      `दोनों से ${z} शून्य काटिए: ${a2} ÷ ${b2} = ${q}।`,
      `ਦੋਵਾਂ ਵਿੱਚੋਂ ${z} ਸਿਫ਼ਰ ਕੱਟੋ: ${a2} ÷ ${b2} = ${q}।`,
    ));
  } else {
    lines.push(tri(`Divide: ${a} ÷ ${b} = ${q}.`, `भाग दीजिए: ${a} ÷ ${b} = ${q}।`, `ਭਾਗ ਕਰੋ: ${a} ÷ ${b} = ${q}।`));
  }
  lines.push(tri(`Check: ${b} × ${q} = ${a}.`, `जाँच: ${b} × ${q} = ${a}।`, `ਜਾਂਚ: ${b} × ${q} = ${a}।`));
  return lines;
}

function nearestOf(stem: string) {
  const m = /nearest[ -](ten|hundred|thousand|whole number|integer)/u.exec(stem);
  if (!m) return undefined;
  return placeDp(`nearest ${m[1] === "whole number" ? "integer" : m[1]}`);
}

/* ------------------------------------------------------------------ */
/* QL-147, 148: product of two rounded factors                         */
/* ------------------------------------------------------------------ */

function product(stem: string, answer: string): TriLines | undefined {
  const m = /(\d+(?:\.\d+)?) × (\d+(?:\.\d+)?)\.$/u.exec(stem.trim());
  const dp = nearestOf(stem);
  if (!m || dp === undefined) return undefined;
  const a = roundText(m[1]!, dp);
  const b = roundText(m[2]!, dp);
  if (!a || !b) return undefined;
  const p = BigInt(a) * BigInt(b);
  if (p.toString() !== answer.trim()) return undefined;
  return build([roundRow([[m[1]!, a], [m[2]!, b]]), ...multiplyWhole(BigInt(a), BigInt(b))], answer);
}

/* ------------------------------------------------------------------ */
/* QL-149: quotient of two rounded numbers                             */
/* ------------------------------------------------------------------ */

function quotient(stem: string, answer: string): TriLines | undefined {
  const m = /^Round (\d+) and (\d+) to the nearest (\w+)\. Using the rounded values, estimate \1 ÷ \2\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[3]}`);
  if (dp === undefined) return undefined;
  const a = roundText(m[1]!, dp);
  const b = roundText(m[2]!, dp);
  if (!a || !b) return undefined;
  const div = divideWhole(BigInt(a), BigInt(b));
  if (!div || (BigInt(a) / BigInt(b)).toString() !== answer.trim()) return undefined;
  return build([roundRow([[m[1]!, a], [m[2]!, b]]), ...div], answer);
}

/* ------------------------------------------------------------------ */
/* QL-152: percentage of a rounded quantity                            */
/* ------------------------------------------------------------------ */

function percentOf(stem: string, answer: string): TriLines | undefined {
  const m = /^Round (\d+\.\d+) to the nearest whole number and estimate (\d+)% of it\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const q = roundText(m[1]!, 0);
  if (!q) return undefined;
  const pct = R(BigInt(m[2]!), 100n);
  const v = multiplyRational(pct, R(BigInt(q)));
  if (!same(v, answer)) return undefined;
  const frac = fmt(pct);
  return build([
    tri(`Round first: ${m[1]} → ${q}.`, `पहले पूर्णांकित कीजिए: ${m[1]} → ${q}।`, `ਪਹਿਲਾਂ ਰਾਊਂਡ ਕਰੋ: ${m[1]} → ${q}।`),
    tri(
      `${m[2]}% = ${frac}, so ${m[2]}% of ${q} = ${frac} × ${q} = ${fmt(v)}.`,
      `${m[2]}% = ${frac}, इसलिए ${q} का ${m[2]}% = ${frac} × ${q} = ${fmt(v)}।`,
      `${m[2]}% = ${frac}, ਇਸ ਲਈ ${q} ਦਾ ${m[2]}% = ${frac} × ${q} = ${fmt(v)}।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-153: (a × b) ÷ c after rounding                                  */
/* ------------------------------------------------------------------ */

function chain(stem: string, answer: string): TriLines | undefined {
  const m = /^Round each number to the nearest (\w+) and estimate (\((\d+) × (\d+)\) ÷ (\d+))\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[1]}`);
  if (dp === undefined) return undefined;
  const r = [m[3]!, m[4]!, m[5]!].map((t) => roundText(t, dp));
  if (r.some((x) => !x)) return undefined;
  const expr = `(${r[0]} × ${r[1]}) ÷ ${r[2]}`;
  const worked = evaluateMixed(expr);
  if (!worked || !same(worked.value.v, answer)) return undefined;
  return build([roundRow([[m[3]!, r[0]!], [m[4]!, r[1]!], [m[5]!, r[2]!]]), worked.lines], answer);
}

/* ------------------------------------------------------------------ */
/* QL-154: ratio in simplest form                                      */
/* ------------------------------------------------------------------ */

function gcd(a: bigint, b: bigint): bigint {
  while (b) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

function ratio(stem: string, answer: string): TriLines | undefined {
  const m = /nearest (\w+) and estimate the ratio (\d+):(\d+) in simplest form\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[1]}`);
  if (dp === undefined) return undefined;
  const a = roundText(m[2]!, dp);
  const b = roundText(m[3]!, dp);
  if (!a || !b) return undefined;
  const A = BigInt(a);
  const B = BigInt(b);
  const g = gcd(A, B);
  const red = `${A / g}:${B / g}`;
  if (red !== answer.trim()) return undefined;
  const lines: Tri[] = [roundRow([[m[2]!, a], [m[3]!, b]])];
  if (A === B) {
    lines.push(tri(`Both terms are now equal, so the ratio is 1:1.`, `दोनों पद अब बराबर हैं, इसलिए अनुपात 1:1 है।`, `ਦੋਵੇਂ ਪਦ ਹੁਣ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਅਨੁਪਾਤ 1:1 ਹੈ।`));
  } else {
    lines.push(tri(
      `Divide both terms by their HCF ${g}: ${a}:${b} = ${red}.`,
      `दोनों पदों को उनके म.स. ${g} से भाग दीजिए: ${a}:${b} = ${red}।`,
      `ਦੋਵੇਂ ਪਦਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਭਾਗ ਕਰੋ: ${a}:${b} = ${red}।`,
    ));
    lines.push(tri(
      `Check: ${A / g} × ${g} = ${a} and ${B / g} × ${g} = ${b}.`,
      `जाँच: ${A / g} × ${g} = ${a} और ${B / g} × ${g} = ${b}।`,
      `ਜਾਂਚ: ${A / g} × ${g} = ${a} ਅਤੇ ${B / g} × ${g} = ${b}।`,
    ));
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-155: cancel exact factors, then approximate                      */
/* ------------------------------------------------------------------ */

function roundToPlaces(v: Rational, places: number): string {
  const scale = TEN(places);
  const n = v.numerator * scale * 2n + v.denominator;
  const q = n / (2n * v.denominator);
  return showDecimal(R(q, scale));
}

function cancelThenApprox(stem: string, answer: string): TriLines | undefined {
  const m = /^Using cancellation and nearest-(\w+) values, estimate \((\d+) × (\d+)\) ÷ \((\d+) × (\d+)\)\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[1]}`);
  if (dp === undefined) return undefined;
  const k1 = BigInt(m[3]!);
  const k2 = BigInt(m[5]!);
  if (k1 % k2 !== 0n) return undefined;
  const c = k1 / k2;
  const a = roundText(m[2]!, dp);
  const b = roundText(m[4]!, dp);
  if (!a || !b) return undefined;
  const places = (answer.trim().split(".")[1] ?? "").length;
  const top = BigInt(a) * c;
  const v = divideRational(R(top), R(BigInt(b)));
  const finer = roundToPlaces(v, places + 1);
  const shown = roundToPlaces(v, places);
  if (shown !== answer.trim() && !same(parseRationalText(shown)!, answer)) return undefined;
  const pairs: Array<[string, string]> = [[m[2]!, a], [m[4]!, b]];
  const changed = pairs.filter(([x, y]) => x !== y);
  const lines: Tri[] = [
    tri(
      `Cancel the exact small factors first: ${m[3]} ÷ ${m[5]} = ${c}, so the value is ${c} × ${m[2]} ÷ ${m[4]}.`,
      `पहले छोटे सटीक गुणनखंड काटिए: ${m[3]} ÷ ${m[5]} = ${c}, इसलिए मान = ${c} × ${m[2]} ÷ ${m[4]}।`,
      `ਪਹਿਲਾਂ ਛੋਟੇ ਸਟੀਕ ਗੁਣਨਖੰਡ ਕੱਟੋ: ${m[3]} ÷ ${m[5]} = ${c}, ਇਸ ਲਈ ਮੁੱਲ = ${c} × ${m[2]} ÷ ${m[4]}।`,
    ),
  ];
  if (changed.length) lines.push(roundRow(changed));
  lines.push(
    tri(`${c} × ${a} = ${top}.`, `${c} × ${a} = ${top}।`, `${c} × ${a} = ${top}।`),
    tri(
      `${top} ÷ ${b} ≈ ${finer} ≈ ${shown} (to ${places} decimal place${places === 1 ? "" : "s"}).`,
      `${top} ÷ ${b} ≈ ${finer} ≈ ${shown} (${places} दशमलव स्थान तक)।`,
      `${top} ÷ ${b} ≈ ${finer} ≈ ${shown} (${places} ਦਸ਼ਮਲਵ ਥਾਂ ਤੱਕ)।`,
    ),
  );
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-156: multiply by a reciprocal                                    */
/* ------------------------------------------------------------------ */

function reciprocal(stem: string, answer: string): TriLines | undefined {
  const m = /^Using (\d+) for (\d+) and (\d+) for (\d+), estimate \2 × 1\/\4\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const div = divideWhole(BigInt(m[1]!), BigInt(m[3]!));
  if (!div || (BigInt(m[1]!) / BigInt(m[3]!)).toString() !== answer.trim()) return undefined;
  return build([
    tri(
      `Multiplying by 1/${m[4]} is the same as dividing by ${m[4]}.`,
      `1/${m[4]} से गुणा करना ${m[4]} से भाग देने के बराबर है।`,
      `1/${m[4]} ਨਾਲ ਗੁਣਾ ਕਰਨਾ ${m[4]} ਨਾਲ ਭਾਗ ਕਰਨ ਦੇ ਬਰਾਬਰ ਹੈ।`,
    ),
    tri(
      `Use the given values: ${m[2]} ÷ ${m[4]} ≈ ${m[1]} ÷ ${m[3]}.`,
      `दिए गए मान लीजिए: ${m[2]} ÷ ${m[4]} ≈ ${m[1]} ÷ ${m[3]}।`,
      `ਦਿੱਤੇ ਮੁੱਲ ਲਵੋ: ${m[2]} ÷ ${m[4]} ≈ ${m[1]} ÷ ${m[3]}।`,
    ),
    ...div,
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-159: nearest option                                              */
/* ------------------------------------------------------------------ */

function nearestOption(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  let est: Rational | undefined;
  const lines: Tri[] = [];
  const p = /^Round (\d+) and (\d+) to the nearest (\w+)\. Which option is nearest to \1 × \2\?$/u.exec(stem.trim());
  const q = /^Use (\d+) for (\d+) and (\d+) for (\d+)\. Which option is nearest to \2 ÷ \4\?$/u.exec(stem.trim());
  if (p) {
    const dp = placeDp(`nearest ${p[3]}`);
    if (dp === undefined) return undefined;
    const a = roundText(p[1]!, dp);
    const b = roundText(p[2]!, dp);
    if (!a || !b) return undefined;
    lines.push(roundRow([[p[1]!, a], [p[2]!, b]]), ...multiplyWhole(BigInt(a), BigInt(b)));
    est = R(BigInt(a) * BigInt(b));
  } else if (q) {
    const div = divideWhole(BigInt(q[1]!), BigInt(q[3]!));
    if (!div) return undefined;
    lines.push(
      tri(`Use the given values: ${q[2]} ÷ ${q[4]} ≈ ${q[1]} ÷ ${q[3]}.`, `दिए गए मान लीजिए: ${q[2]} ÷ ${q[4]} ≈ ${q[1]} ÷ ${q[3]}।`, `ਦਿੱਤੇ ਮੁੱਲ ਲਵੋ: ${q[2]} ÷ ${q[4]} ≈ ${q[1]} ÷ ${q[3]}।`),
      ...div.slice(0, 1),
    );
    est = R(BigInt(q[1]!) / BigInt(q[3]!));
  } else return undefined;
  const vals = options.map((o) => parseRationalText(o));
  if (vals.some((v) => !v)) return undefined;
  const dist = vals.map((v) => {
    const d = addRational(v!, R(-est!.numerator, est!.denominator));
    return d.numerator < 0n ? R(-d.numerator, d.denominator) : d;
  });
  const less = (x: Rational, y: Rational) => x.numerator * y.denominator < y.numerator * x.denominator;
  const best = dist.reduce((bi, d, i) => (less(d, dist[bi]!) ? i : bi), 0);
  if (options[best]!.trim() !== answer.trim()) return undefined;
  const ties = dist.filter((d) => eq(d, dist[best]!)).length;
  if (ties !== 1) return undefined;
  if (!eq(dist[best]!, R(0n))) {
    lines.push(tri(`The closest option to ${fmt(est)} is ${answer.trim()}.`, `${fmt(est)} के सबसे निकट विकल्प ${answer.trim()} है।`, `${fmt(est)} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਵਿਕਲਪ ${answer.trim()} ਹੈ।`));
  } else {
    lines.push(tri(`${answer.trim()} is in the options.`, `${answer.trim()} विकल्पों में है।`, `${answer.trim()} ਵਿਕਲਪਾਂ ਵਿੱਚ ਹੈ।`));
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-161, 162: intervals for products and quotients                   */
/* ------------------------------------------------------------------ */

function productInterval(stem: string, answer: string): TriLines | undefined {
  const m = /^Two positive numbers round to (\d+) and (\d+) to the nearest (\w+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[3]}`);
  if (dp === undefined || dp >= 0) return undefined;
  const h = TEN(-dp) / 2n;
  const p = BigInt(m[1]!);
  const q = BigInt(m[2]!);
  const lo = (p - h) * (q - h);
  const hi = (p + h) * (q + h);
  if (answer.trim() !== `${lo} ≤ exact product < ${hi}`) return undefined;
  return build([
    tri(
      `${p} comes from ${p - h} up to ${p + h} (not included); ${q} comes from ${q - h} up to ${q + h} (not included).`,
      `${p} मूल रूप से ${p - h} से ${p + h} तक (${p + h} शामिल नहीं); ${q} मूल रूप से ${q - h} से ${q + h} तक (${q + h} शामिल नहीं)।`,
      `${p} ਮੂਲ ਰੂਪ ਵਿੱਚ ${p - h} ਤੋਂ ${p + h} ਤੱਕ (${p + h} ਸ਼ਾਮਲ ਨਹੀਂ); ${q} ਮੂਲ ਰੂਪ ਵਿੱਚ ${q - h} ਤੋਂ ${q + h} ਤੱਕ (${q + h} ਸ਼ਾਮਲ ਨਹੀਂ)।`,
    ),
    tri(
      `Smallest product: ${p - h} × ${q - h} = ${lo}, which can happen (≤).`,
      `सबसे छोटा गुणनफल: ${p - h} × ${q - h} = ${lo}, जो संभव है (≤)।`,
      `ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਨਫਲ: ${p - h} × ${q - h} = ${lo}, ਜੋ ਸੰਭਵ ਹੈ (≤)।`,
    ),
    tri(
      `Upper limit: ${p + h} × ${q + h} = ${hi}, never reached (<).`,
      `ऊपरी सीमा: ${p + h} × ${q + h} = ${hi}, जो कभी नहीं पहुँचती (<)।`,
      `ਉੱਪਰਲੀ ਸੀਮਾ: ${p + h} × ${q + h} = ${hi}, ਜੋ ਕਦੇ ਨਹੀਂ ਪਹੁੰਚਦੀ (<)।`,
    ),
  ], answer);
}

function quotientInterval(stem: string, answer: string): TriLines | undefined {
  const m = /^A positive numerator rounds to (\d+) and a positive denominator to (\d+), both to the nearest (\w+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(`nearest ${m[3]}`);
  if (dp === undefined || dp >= 0) return undefined;
  const h = TEN(-dp) / 2n;
  const p = BigInt(m[1]!);
  const q = BigInt(m[2]!);
  if (q - h <= 0n) return undefined;
  const lo = R(p - h, q + h);
  const hi = R(p + h, q - h);
  if (answer.trim() !== `${fmt(lo)} < exact quotient < ${fmt(hi)}`) return undefined;
  const simp = (n: bigint, d: bigint, v: Rational) => (`${n}/${d}` === fmt(v) ? fmt(v) : `${n}/${d} = ${fmt(v)}`);
  return build([
    tri(
      `Numerator: ${p - h} up to ${p + h}; denominator: ${q - h} up to ${q + h}. The upper ends are not included.`,
      `अंश: ${p - h} से ${p + h} तक; हर: ${q - h} से ${q + h} तक। ऊपरी सिरे शामिल नहीं हैं।`,
      `ਅੰਸ਼: ${p - h} ਤੋਂ ${p + h} ਤੱਕ; ਹਰ: ${q - h} ਤੋਂ ${q + h} ਤੱਕ। ਉੱਪਰਲੇ ਸਿਰੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।`,
    ),
    tri(
      `Smallest quotient: smallest top ÷ largest bottom = ${simp(p - h, q + h, lo)}. ${q + h} cannot occur, so the quotient stays above this.`,
      `सबसे छोटा भागफल: सबसे छोटा अंश ÷ सबसे बड़ा हर = ${simp(p - h, q + h, lo)}। ${q + h} संभव नहीं, इसलिए भागफल इससे बड़ा रहता है।`,
      `ਸਭ ਤੋਂ ਛੋਟਾ ਭਾਗਫਲ: ਸਭ ਤੋਂ ਛੋਟਾ ਅੰਸ਼ ÷ ਸਭ ਤੋਂ ਵੱਡਾ ਹਰ = ${simp(p - h, q + h, lo)}। ${q + h} ਸੰਭਵ ਨਹੀਂ, ਇਸ ਲਈ ਭਾਗਫਲ ਇਸ ਤੋਂ ਵੱਡਾ ਰਹਿੰਦਾ ਹੈ।`,
    ),
    tri(
      `Largest quotient: largest top ÷ smallest bottom = ${simp(p + h, q - h, hi)}. ${p + h} cannot occur, so the quotient stays below this.`,
      `सबसे बड़ा भागफल: सबसे बड़ा अंश ÷ सबसे छोटा हर = ${simp(p + h, q - h, hi)}। ${p + h} संभव नहीं, इसलिए भागफल इससे छोटा रहता है।`,
      `ਸਭ ਤੋਂ ਵੱਡਾ ਭਾਗਫਲ: ਸਭ ਤੋਂ ਵੱਡਾ ਅੰਸ਼ ÷ ਸਭ ਤੋਂ ਛੋਟਾ ਹਰ = ${simp(p + h, q - h, hi)}। ${p + h} ਸੰਭਵ ਨਹੀਂ, ਇਸ ਲਈ ਭਾਗਫਲ ਇਸ ਤੋਂ ਛੋਟਾ ਰਹਿੰਦਾ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-163: decimal point slip                                          */
/* ------------------------------------------------------------------ */

function decimalSlip(stem: string, answer: string): TriLines | undefined {
  const m = /^A student rounds (\S+) to (\S+) and (\S+) to (\S+), but writes the product as (\S+)\. What is the error\?$/u.exec(stem.trim());
  const a = /^Decimal place shifted; estimate should be (\S+)$/u.exec(answer.trim());
  if (!m || !a) return undefined;
  const x = parseRationalText(m[2]!);
  const y = parseRationalText(m[4]!);
  const w = parseRationalText(m[5]!);
  if (!x || !y || !w) return undefined;
  const p = multiplyRational(x, y);
  const pText = showDecimal(p);
  if (pText !== a[1]) return undefined;
  const ratioWP = divideRational(w, p);
  if (!(ratioWP.denominator === 1n && trailingZeros(ratioWP.numerator).core === 1n)) return undefined;
  const places = (m[4]!.split(".")[1] ?? "").length + (m[2]!.split(".")[1] ?? "").length;
  const whole = `${m[2]!.replace(".", "")} × ${m[4]!.replace(/^0\./u, "").replace(".", "").replace(/^0+/u, "")}`;
  const wholeVal = multiplyRational(R(BigInt(m[2]!.replace(".", ""))), R(BigInt(m[4]!.replace(".", ""))));
  return build([
    tri(
      `Multiply without the point: ${whole} = ${fmt(wholeVal)}.`,
      `दशमलव हटाकर गुणा कीजिए: ${whole} = ${fmt(wholeVal)}।`,
      `ਦਸ਼ਮਲਵ ਹਟਾ ਕੇ ਗੁਣਾ ਕਰੋ: ${whole} = ${fmt(wholeVal)}।`,
    ),
    tri(
      `The factors have ${places} decimal place${places === 1 ? "" : "s"} in all, so ${m[2]} × ${m[4]} = ${pText}.`,
      `गुणनखंडों में कुल ${places} दशमलव स्थान हैं, इसलिए ${m[2]} × ${m[4]} = ${pText}।`,
      `ਗੁਣਨਖੰਡਾਂ ਵਿੱਚ ਕੁੱਲ ${places} ਦਸ਼ਮਲਵ ਥਾਂ ਹਨ, ਇਸ ਲਈ ${m[2]} × ${m[4]} = ${pText}।`,
    ),
    tri(
      `${m[5]} is ${fmt(ratioWP)} times too big: the decimal point slipped. Sense check: multiplying by ${m[4]} (less than 1) must give less than ${m[2]}.`,
      `${m[5]} सही मान का ${fmt(ratioWP)} गुना है: दशमलव बिंदु खिसक गया। जाँच: ${m[4]} (1 से कम) से गुणा करने पर ${m[2]} से कम आना चाहिए।`,
      `${m[5]} ਸਹੀ ਮੁੱਲ ਦਾ ${fmt(ratioWP)} ਗੁਣਾ ਹੈ: ਦਸ਼ਮਲਵ ਬਿੰਦੂ ਖਿਸਕ ਗਿਆ। ਜਾਂਚ: ${m[4]} (1 ਤੋਂ ਘੱਟ) ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ ${m[2]} ਤੋਂ ਘੱਟ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-164: safer ratio estimate                                        */
/* ------------------------------------------------------------------ */

function saferRatio(stem: string, answer: string): TriLines | undefined {
  const m = /^For (\d+):(\d+), a student uses (\d+):(\d+) to make the calculation easier\. Which is the safer estimate using nearest hundreds\?$/u.exec(stem.trim());
  const a = /^Use the nearest-hundred values: (\d+):(\d+)$/u.exec(answer.trim());
  if (!m || !a) return undefined;
  const digit = decidingDigit(-2)!;
  const r1 = roundAbs(dec(m[1]!)!, -2);
  const r2 = roundAbs(dec(m[2]!)!, -2);
  if (!r1 || !r2 || r1.result !== a[1] || r2.result !== a[2]) return undefined;
  const wrong: Array<[string, string, typeof r1]> = [];
  if (m[3] !== r1.result) wrong.push([m[1]!, m[3]!, r1]);
  if (m[4] !== r2.result) wrong.push([m[2]!, m[4]!, r2]);
  if (wrong.length !== 1) return undefined;
  const [orig, used, r] = wrong[0]!;
  const off = (BigInt(used) - BigInt(orig));
  const offAbs = off < 0n ? -off : off;
  const nearAbs = BigInt(r.result) - BigInt(orig) < 0n ? BigInt(orig) - BigInt(r.result) : BigInt(r.result) - BigInt(orig);
  return build([
    tri(
      `Round each term to the nearest hundred: ${m[1]} → ${r1.result}, ${m[2]} → ${r2.result}.`,
      `हर पद को निकटतम सौ तक पूर्णांकित कीजिए: ${m[1]} → ${r1.result}, ${m[2]} → ${r2.result}।`,
      `ਹਰ ਪਦ ਨੂੰ ਸਭ ਤੋਂ ਨੇੜਲੇ ਸੌ ਤੱਕ ਰਾਊਂਡ ਕਰੋ: ${m[1]} → ${r1.result}, ${m[2]} → ${r2.result}।`,
    ),
    tri(
      `In ${orig} the ${digit.en} is ${r.next}, so it goes to ${r.result} (${nearAbs} away), not ${used} (${offAbs} away).`,
      `${orig} में ${digit.hi} ${r.next} है, इसलिए यह ${r.result} (${nearAbs} दूर) बनता है, ${used} (${offAbs} दूर) नहीं।`,
      `${orig} ਵਿੱਚ ${digit.pa} ${r.next} ਹੈ, ਇਸ ਲਈ ਇਹ ${r.result} (${nearAbs} ਦੂਰ) ਬਣਦਾ ਹੈ, ${used} (${offAbs} ਦੂਰ) ਨਹੀਂ।`,
    ),
    tri(
      `Moving a term farther than needed distorts the ratio, so use ${r1.result}:${r2.result}.`,
      `किसी पद को ज़रूरत से ज़्यादा दूर ले जाने से अनुपात बिगड़ता है, इसलिए ${r1.result}:${r2.result} लीजिए।`,
      `ਕਿਸੇ ਪਦ ਨੂੰ ਲੋੜ ਤੋਂ ਵੱਧ ਦੂਰ ਲਿਜਾਣ ਨਾਲ ਅਨੁਪਾਤ ਵਿਗੜਦਾ ਹੈ, ਇਸ ਲਈ ${r1.result}:${r2.result} ਲਵੋ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* Dispatch                                                            */
/* ------------------------------------------------------------------ */

export const SAP_CP009_NATIVE_QLS = [147, 148, 149, 152, 153, 154, 155, 156, 159, 161, 162, 163, 164] as const;

export function buildSapCp009NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  switch (n) {
    case 147: case 148: return product(stem, answer);
    case 149: return quotient(stem, answer);
    case 152: return percentOf(stem, answer);
    case 153: return chain(stem, answer);
    case 154: return ratio(stem, answer);
    case 155: return cancelThenApprox(stem, answer);
    case 156: return reciprocal(stem, answer);
    case 159: return nearestOption(stem, answer, options);
    case 161: return productInterval(stem, answer);
    case 162: return quotientInterval(stem, answer);
    case 163: return decimalSlip(stem, answer);
    case 164: return saferRatio(stem, answer);
    default: return undefined;
  }
}

/**
 * Distractor support for QL-147/148: what a student gets by cutting digits
 * off instead of rounding, rounding to the next coarser place, or rounding
 * only one factor. Whole-number texts only; callers drop the answer.
 */
export function sapCp009SlipValues(qlId: string, stem: string): string[] {
  const n = Number(qlId.slice(-3));
  if (n !== 147 && n !== 148) return [];
  const m = /(\d+(?:\.\d+)?) × (\d+(?:\.\d+)?)\.$/u.exec(stem.trim());
  const dp = nearestOf(stem);
  if (!m || dp === undefined) return [];
  const [x, y] = [m[1]!, m[2]!];
  const trunc = (t: string) => {
    const whole = t.split(".")[0]!;
    if (dp === 0) return whole;
    return whole.length > -dp ? whole.slice(0, whole.length + dp) + "0".repeat(-dp) : undefined;
  };
  const out: string[] = [];
  const mul = (a?: string, b?: string) => {
    if (a && b && /^\d+$/u.test(a) && /^\d+$/u.test(b)) out.push((BigInt(a) * BigInt(b)).toString());
  };
  mul(trunc(x), trunc(y));
  mul(roundText(x, dp - 1), roundText(y, dp - 1));
  mul(roundText(x, dp), y);
  mul(x, roundText(y, dp));
  return out;
}
