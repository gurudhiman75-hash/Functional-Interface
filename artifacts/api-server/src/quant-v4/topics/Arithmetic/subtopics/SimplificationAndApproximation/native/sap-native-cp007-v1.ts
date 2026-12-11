/**
 * SAP-CP-007 (rounding, QL-113..128 and QL-185): worked steps in en/hi/pa
 * built from the stem's own numbers. Each builder recomputes the result with
 * exact decimal arithmetic (half away from zero) and returns undefined on any
 * mismatch with the frozen answer.
 */
import { R, answerLine, emptyLines, eq, parseRationalText, pushTri, tri, type Tri, type TriLines } from "./sap-exact-stepper-v1";
import type { Rational } from "../shared/exact-rational";

/* ------------------------------------------------------------------ */
/* Exact decimals                                                      */
/* ------------------------------------------------------------------ */

export type Dec = { neg: boolean; int: bigint; k: number };

export const TEN = (n: number) => 10n ** BigInt(n);

export function dec(text: string): Dec | undefined {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/u.exec(text.trim().replace(/[−–]/gu, "-"));
  if (!m) return undefined;
  const frac = m[3] ?? "";
  return { neg: m[1] === "-", int: BigInt(m[2]! + frac), k: frac.length };
}

/** scaled integer q (value q × 10^-dp) as a decimal string with exactly max(dp,0) places */
export function show(q: bigint, dp: number, neg = false): string {
  const sign = neg && q !== 0n ? "-" : "";
  if (dp <= 0) return sign + (q * TEN(-dp)).toString();
  const s = q.toString().padStart(dp + 1, "0");
  return `${sign}${s.slice(0, -dp)}.${s.slice(-dp)}`;
}

/** shortest decimal string for value int × 10^-k */
export function showShort(int: bigint, k: number, neg = false): string {
  let q = int;
  let p = k;
  while (p > 0 && q % 10n === 0n) {
    q /= 10n;
    p -= 1;
  }
  return show(q, p, neg);
}

function rat(int: bigint, k: number, neg = false): Rational {
  return R(neg ? -int : int, TEN(k));
}

export function align(a: Dec, k: number): bigint {
  return a.int * TEN(k - a.k);
}

export type Rounded = { next: number; up: boolean; half: boolean; lower: string; upper: string; result: string; value: Rational; q: bigint };

/** Round |x| to dp places (dp < 0 for tens, hundreds, ...). */
export function roundAbs(x: Dec, dp: number): Rounded | undefined {
  if (dp >= x.k) return undefined;
  const factor = TEN(x.k - dp);
  const q = x.int / factor;
  const r = x.int % factor;
  const next = Number((r * 10n) / factor);
  const up = r * 2n >= factor;
  const half = r * 2n === factor;
  const res = up ? q + 1n : q;
  return {
    next,
    up,
    half,
    lower: show(q, dp),
    upper: show(q + 1n, dp),
    result: show(res, dp),
    value: dp >= 0 ? R(x.neg ? -res : res, TEN(dp)) : R((x.neg ? -res : res) * TEN(-dp)),
    q: res,
  };
}

/* ------------------------------------------------------------------ */
/* Place names                                                         */
/* ------------------------------------------------------------------ */

const ORD_EN = ["first", "second", "third", "fourth", "fifth", "sixth"];
const ORD_HI = ["पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा"];
const ORD_PA = ["ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ"];
const ORD_HI_OBL = ["पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे"];
const ORD_PA_OBL = ["ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ"];

export function placeDp(phrase: string): number | undefined {
  const p = phrase.trim().replace(/^the /u, "");
  const named: Record<string, number> = { "nearest integer": 0, "nearest ten": -1, "nearest hundred": -2, "nearest thousand": -3 };
  if (p in named) return named[p];
  const num = /^nearest (1(?:0+)?)$/u.exec(p);
  if (num) return -(num[1]!.length - 1);
  const d = /^(\d) decimal places?$/u.exec(p);
  if (d) return Number(d[1]);
  return undefined;
}

export function placeName(dp: number): Tri | undefined {
  if (dp === 0) return tri("the nearest integer", "निकटतम पूर्णांक", "ਸਭ ਤੋਂ ਨੇੜਲੇ ਪੂਰਨ ਅੰਕ");
  if (dp === -1) return tri("the nearest ten", "निकटतम दस", "ਸਭ ਤੋਂ ਨੇੜਲੇ ਦਸ");
  if (dp === -2) return tri("the nearest hundred", "निकटतम सौ", "ਸਭ ਤੋਂ ਨੇੜਲੇ ਸੌ");
  if (dp === -3) return tri("the nearest thousand", "निकटतम हज़ार", "ਸਭ ਤੋਂ ਨੇੜਲੇ ਹਜ਼ਾਰ");
  if (dp > 0 && dp <= 5) {
    return tri(`${dp} decimal place${dp === 1 ? "" : "s"}`, `${dp} दशमलव ${dp === 1 ? "स्थान" : "स्थानों"}`, `${dp} ਦਸ਼ਮਲਵ ${dp === 1 ? "ਥਾਂ" : "ਥਾਂਵਾਂ"}`);
  }
  return undefined;
}

export function decidingDigit(dp: number): Tri | undefined {
  if (dp === -3) return tri("hundreds digit", "सैकड़े का अंक", "ਸੈਂਕੜੇ ਦਾ ਅੰਕ");
  if (dp === -2) return tri("tens digit", "दहाई का अंक", "ਦਹਾਈ ਦਾ ਅੰਕ");
  if (dp === -1) return tri("units digit", "इकाई का अंक", "ਇਕਾਈ ਦਾ ਅੰਕ");
  if (dp >= 0 && dp < ORD_EN.length) {
    return tri(`${ORD_EN[dp]} decimal digit`, `दशमलव के बाद ${ORD_HI[dp]} अंक`, `ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${ORD_PA[dp]} ਅੰਕ`);
  }
  return undefined;
}

export function unitText(dp: number) {
  return dp > 0 ? show(1n, dp) : TEN(-dp).toString();
}

/** two standard lines: which digit decides, and which neighbour it goes to */
function roundingLines(absText: string, dp: number, r: Rounded, place: Tri, digit: Tri): Tri[] {
  const d = r.next;
  return [
    tri(
      `To round to ${place.en}, look at the ${digit.en} of ${absText}: it is ${d}.`,
      `${place.hi} तक पूर्णांकन के लिए ${absText} का ${digit.hi} देखिए: यह ${d} है।`,
      `${place.pa} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ਲਈ ${absText} ਦਾ ${digit.pa} ਵੇਖੋ: ਇਹ ${d} ਹੈ।`,
    ),
    r.lower === absText || r.result === absText
      ? tri(
          `${d} is less than 5, so nothing changes: ${absText} → ${r.result}.`,
          `${d}, 5 से कम है, इसलिए मान वही रहता है: ${absText} → ${r.result}।`,
          `${d}, 5 ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਮੁੱਲ ਉਹੀ ਰਹਿੰਦਾ ਹੈ: ${absText} → ${r.result}।`,
        )
      : r.up
        ? tri(
            `${absText} lies between ${r.lower} and ${r.upper}. ${d} is 5 or more, so round up: ${absText} → ${r.result}.`,
            `${absText}, ${r.lower} और ${r.upper} के बीच है। ${d}, 5 या उससे अधिक है, इसलिए ऊपर वाला मान लीजिए: ${absText} → ${r.result}।`,
            `${absText}, ${r.lower} ਅਤੇ ${r.upper} ਦੇ ਵਿਚਕਾਰ ਹੈ। ${d}, 5 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਉੱਪਰ ਵਾਲਾ ਮੁੱਲ ਲਵੋ: ${absText} → ${r.result}।`,
          )
        : tri(
            `${absText} lies between ${r.lower} and ${r.upper}. ${d} is less than 5, so round down: ${absText} → ${r.result}.`,
            `${absText}, ${r.lower} और ${r.upper} के बीच है। ${d}, 5 से कम है, इसलिए नीचे वाला मान लीजिए: ${absText} → ${r.result}।`,
            `${absText}, ${r.lower} ਅਤੇ ${r.upper} ਦੇ ਵਿਚਕਾਰ ਹੈ। ${d}, 5 ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਹੇਠਾਂ ਵਾਲਾ ਮੁੱਲ ਲਵੋ: ${absText} → ${r.result}।`,
          ),
  ];
}

function same(value: Rational, answer: string) {
  const t = parseRationalText(answer);
  return Boolean(t && eq(value, t));
}

function build(lines: Tri[], answer: string): TriLines {
  const out = emptyLines();
  for (const l of lines) pushTri(out, l);
  pushTri(out, answerLine(answer));
  return out;
}

/* ------------------------------------------------------------------ */
/* QL-113..116, 118: round a value                                     */
/* ------------------------------------------------------------------ */

function roundValue(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /Round (-?\d+(?:\.\d+)?) to (.+?)\.$/u.exec(stem.trim())
    ?? /^Which is the correct representation of (-?\d+(?:\.\d+)?) rounded to (.+?)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const x = dec(m[1]!);
  const dp = placeDp(m[2]!);
  if (!x || dp === undefined) return undefined;
  const r = roundAbs(x, dp);
  const place = placeName(dp);
  const digit = decidingDigit(dp);
  if (!r || !place || !digit || !same(r.value, answer)) return undefined;
  const absText = m[1]!.replace(/^-/u, "");
  const lines: Tri[] = [];
  if (x.neg) {
    lines.push(tri(
      `Round the size ${absText} first and keep the minus sign for the end.`,
      `पहले ऋण चिह्न अलग रखकर ${absText} को पूर्णांकित कीजिए, चिह्न अंत में लगाइए।`,
      `ਪਹਿਲਾਂ ਰਿਣ ਚਿੰਨ੍ਹ ਵੱਖ ਰੱਖ ਕੇ ${absText} ਨੂੰ ਰਾਊਂਡ ਕਰੋ, ਚਿੰਨ੍ਹ ਅੰਤ ਵਿੱਚ ਲਾਓ।`,
    ));
  }
  lines.push(...roundingLines(absText, dp, r, place, digit));
  if (r.half && x.neg) {
    lines.push(tri(
      `It is exactly halfway, so the rule moves it away from zero, to the larger size ${r.result}.`,
      `मान ठीक आधे पर है, इसलिए नियम के अनुसार शून्य से दूर, यानी ${r.result} की ओर जाइए।`,
      `ਮੁੱਲ ਬਿਲਕੁਲ ਅੱਧੇ ਤੇ ਹੈ, ਇਸ ਲਈ ਨਿਯਮ ਅਨੁਸਾਰ ਸਿਫ਼ਰ ਤੋਂ ਦੂਰ, ਯਾਨੀ ${r.result} ਵੱਲ ਜਾਓ।`,
    ));
  }
  if (x.neg) {
    const signed = show(r.q, dp, true);
    lines.push(tri(`Put the sign back: ${signed}.`, `चिह्न वापस लगाइए: ${signed}।`, `ਚਿੰਨ੍ਹ ਵਾਪਸ ਲਾਓ: ${signed}।`));
  }
  if (n === 118) {
    if (r.result !== answer.trim()) return undefined;
    if (r.result.endsWith("0") && dp > 0) {
      const short = showShort(r.q, dp);
      lines.push(tri(
        `${dp} decimal places means ${dp} digits after the point, so keep the final 0: ${r.result} (${short} has the same value but shows fewer places).`,
        `${dp} दशमलव स्थान का अर्थ है दशमलव के बाद ${dp} अंक, इसलिए अंत का 0 लिखिए: ${r.result} (${short} का मान वही है, पर उसमें कम स्थान दिखते हैं)।`,
        `${dp} ਦਸ਼ਮਲਵ ਥਾਂਵਾਂ ਦਾ ਅਰਥ ਹੈ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${dp} ਅੰਕ, ਇਸ ਲਈ ਅੰਤ ਵਾਲਾ 0 ਲਿਖੋ: ${r.result} (${short} ਦਾ ਮੁੱਲ ਉਹੀ ਹੈ, ਪਰ ਉਸ ਵਿੱਚ ਘੱਟ ਥਾਂਵਾਂ ਦਿਸਦੀਆਂ ਹਨ)।`,
      ));
    }
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-185: significant figures                                         */
/* ------------------------------------------------------------------ */

function sigFigs(stem: string, answer: string): TriLines | undefined {
  const m = /^Round (\d+\.\d+|\d+) to (\d) significant figures\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const x = dec(m[1]!);
  const sf = Number(m[2]);
  if (!x || x.neg) return undefined;
  const [intPart, frac = ""] = m[1]!.split(".");
  let dp: number;
  let counted: string[];
  if (/^0+$/u.test(intPart!)) {
    const z = /^0*/u.exec(frac)![0].length;
    dp = z + sf;
    counted = frac.slice(z, z + sf).split("");
  } else {
    const L = intPart!.replace(/^0+/u, "").length;
    dp = sf - L;
    counted = (intPart!.replace(/^0+/u, "") + frac).slice(0, sf).split("");
  }
  if (dp <= 0 || dp >= ORD_EN.length || counted.length !== sf) return undefined;
  const r = roundAbs(x, dp);
  const digit = decidingDigit(dp);
  if (!r || !digit || !same(r.value, answer)) return undefined;
  const list = counted.join(", ");
  const lines: Tri[] = [
    tri(
      `Count ${sf} significant figures from the first non-zero digit: ${list}. The last one is in the ${ORD_EN[dp - 1]} decimal place.`,
      `पहले शून्येतर अंक से ${sf} सार्थक अंक गिनिए: ${list}। आखिरी अंक दशमलव के बाद ${ORD_HI_OBL[dp - 1]} स्थान पर है।`,
      `ਪਹਿਲੇ ਗੈਰ-ਸਿਫ਼ਰ ਅੰਕ ਤੋਂ ${sf} ਮਹੱਤਵਪੂਰਨ ਅੰਕ ਗਿਣੋ: ${list}। ਆਖ਼ਰੀ ਅੰਕ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${ORD_PA_OBL[dp - 1]} ਥਾਂ ਤੇ ਹੈ।`,
    ),
  ];
  if (counted.slice(1).includes("0")) {
    lines.push(tri(
      "A zero between non-zero digits counts as a significant figure.",
      "दो शून्येतर अंकों के बीच का शून्य भी सार्थक अंक गिना जाता है।",
      "ਦੋ ਗੈਰ-ਸਿਫ਼ਰ ਅੰਕਾਂ ਵਿਚਕਾਰ ਸਿਫ਼ਰ ਵੀ ਮਹੱਤਵਪੂਰਨ ਅੰਕ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।",
    ));
  }
  const place = tri(`${sf} significant figures`, `${sf} सार्थक अंकों`, `${sf} ਮਹੱਤਵਪੂਰਨ ਅੰਕਾਂ`);
  lines.push(...roundingLines(m[1]!, dp, r, place, digit));
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-117: which digit decides                                         */
/* ------------------------------------------------------------------ */

function whichDigit(stem: string, answer: string): TriLines | undefined {
  const m = /^When (\d+) is rounded to (.+?), which digit decides/u.exec(stem.trim());
  if (!m) return undefined;
  const x = dec(m[1]!);
  const dp = placeDp(m[2]!);
  if (!x || dp === undefined || dp >= 0) return undefined;
  const r = roundAbs(x, dp);
  const place = placeName(dp);
  const digit = decidingDigit(dp);
  const kept: Tri | undefined = ({
    [-1]: tri("tens", "दहाई का स्थान", "ਦਹਾਈ ਦੀ ਥਾਂ"),
    [-2]: tri("hundreds", "सैकड़े का स्थान", "ਸੈਂਕੜੇ ਦੀ ਥਾਂ"),
    [-3]: tri("thousands", "हज़ार का स्थान", "ਹਜ਼ਾਰ ਦੀ ਥਾਂ"),
  } as Record<number, Tri>)[dp];
  if (!r || !place || !digit || !kept) return undefined;
  if (answer.trim() !== `${digit.en} (${r.next})`) return undefined;
  return build([
    tri(
      `Rounding to ${place.en} keeps the ${kept.en} place; the digit just to its right decides. That is the ${digit.en}.`,
      `${place.hi} तक पूर्णांकन में ${kept.hi} रखा जाता है; उसके ठीक दाएँ वाला अंक, यानी ${digit.hi}, निर्णय करता है।`,
      `${place.pa} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ਵਿੱਚ ${kept.pa} ਰੱਖੀ ਜਾਂਦੀ ਹੈ; ਉਸ ਦੇ ਠੀਕ ਸੱਜੇ ਵਾਲਾ ਅੰਕ, ਯਾਨੀ ${digit.pa}, ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ।`,
    ),
    tri(
      `In ${m[1]} the ${digit.en} is ${r.next}, which is ${r.up ? "5 or more" : "less than 5"}, so ${m[1]} → ${r.result}.`,
      `${m[1]} में ${digit.hi} ${r.next} है, जो ${r.up ? "5 या उससे अधिक" : "5 से कम"} है, इसलिए ${m[1]} → ${r.result}।`,
      `${m[1]} ਵਿੱਚ ${digit.pa} ${r.next} ਹੈ, ਜੋ ${r.up ? "5 ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ" : "5 ਤੋਂ ਘੱਟ"} ਹੈ, ਇਸ ਲਈ ${m[1]} → ${r.result}।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-119, 121, 122: which integers round to R                         */
/* ------------------------------------------------------------------ */

function integerRange(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /rounds to (\d+) when rounded to (.+?)\?$/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[2]!);
  if (dp === undefined || dp >= 0) return undefined;
  const Rv = BigInt(m[1]!);
  const unit = TEN(-dp);
  if (Rv % unit !== 0n) return undefined;
  const half = unit / 2n;
  const low = Rv - half;
  const high = Rv + half - 1n;
  const next = Rv + unit;
  const u = unit.toString();
  const h = half.toString();
  const lowLine = tri(
    `Half of ${u} is ${h}. ${m[1]} − ${h} = ${low} is exactly halfway, and halfway rounds up, so ${low} → ${m[1]}.`,
    `${u} का आधा ${h} है। ${m[1]} − ${h} = ${low} ठीक आधे पर है, और आधा ऊपर जाता है, इसलिए ${low} → ${m[1]}।`,
    `${u} ਦਾ ਅੱਧਾ ${h} ਹੈ। ${m[1]} − ${h} = ${low} ਬਿਲਕੁਲ ਅੱਧੇ ਤੇ ਹੈ, ਅਤੇ ਅੱਧਾ ਉੱਪਰ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ${low} → ${m[1]}।`,
  );
  const below = low - 1n;
  const belowLine = tri(
    `One less, ${below}, is below halfway and rounds down to ${Rv - unit}.`,
    `उससे एक कम, ${below}, आधे से नीचे है और ${Rv - unit} बनता है।`,
    `ਉਸ ਤੋਂ ਇੱਕ ਘੱਟ, ${below}, ਅੱਧੇ ਤੋਂ ਹੇਠਾਂ ਹੈ ਅਤੇ ${Rv - unit} ਬਣਦਾ ਹੈ।`,
  );
  const highLine = tri(
    `${m[1]} + ${h} = ${high + 1n} would be halfway to ${next} and round up to ${next}, so the last integer that stays is ${m[1]} + ${half - 1n} = ${high}.`,
    `${m[1]} + ${h} = ${high + 1n} आधे पर होगा और ऊपर ${next} बन जाएगा, इसलिए अंतिम पूर्णांक जो ${m[1]} रहता है, ${m[1]} + ${half - 1n} = ${high} है।`,
    `${m[1]} + ${h} = ${high + 1n} ਅੱਧੇ ਤੇ ਹੋਵੇਗਾ ਅਤੇ ਉੱਪਰ ${next} ਬਣ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਆਖ਼ਰੀ ਪੂਰਨ ਅੰਕ ਜੋ ${m[1]} ਰਹਿੰਦਾ ਹੈ, ${m[1]} + ${half - 1n} = ${high} ਹੈ।`,
  );
  if (n === 121) {
    if (answer.trim() !== low.toString()) return undefined;
    return build([lowLine, belowLine], answer);
  }
  if (n === 122) {
    if (answer.trim() !== high.toString()) return undefined;
    return build([tri(`Half of ${u} is ${h}.`, `${u} का आधा ${h} है।`, `${u} ਦਾ ਅੱਧਾ ${h} ਹੈ।`), highLine], answer);
  }
  if (answer.trim() !== `${low} to ${high} (inclusive)`) return undefined;
  return build([
    lowLine,
    highLine,
    tri(
      `So the integers are ${low} to ${high}, both included.`,
      `इसलिए पूर्णांक ${low} से ${high} तक हैं, दोनों सहित।`,
      `ਇਸ ਲਈ ਪੂਰਨ ਅੰਕ ${low} ਤੋਂ ${high} ਤੱਕ ਹਨ, ਦੋਵੇਂ ਸਮੇਤ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-120: interval of original values                                 */
/* ------------------------------------------------------------------ */

function interval(stem: string, answer: string): TriLines | undefined {
  const m = /^A positive number rounds to (\d+\.\d+) to (\d) decimal places?\./u.exec(stem.trim());
  if (!m) return undefined;
  const v = dec(m[1]!);
  const dp = Number(m[2]);
  if (!v || v.k !== dp) return undefined;
  const k = dp + 1;
  const base = align(v, k);
  const lo = show(base - 5n, k);
  const hi = show(base + 5n, k);
  const halfText = show(5n, k);
  const unit = unitText(dp);
  const up = show(v.int + 1n, dp);
  if (answer.trim() !== `${lo} ≤ x < ${hi}`) return undefined;
  return build([
    tri(
      `The last place is worth ${unit}, so the original value is within half of that, ${halfText}, of ${m[1]}.`,
      `अंतिम स्थान का मान ${unit} है, इसलिए मूल मान ${m[1]} से उसके आधे, यानी ${halfText}, के भीतर है।`,
      `ਆਖ਼ਰੀ ਥਾਂ ਦਾ ਮੁੱਲ ${unit} ਹੈ, ਇਸ ਲਈ ਮੂਲ ਮੁੱਲ ${m[1]} ਤੋਂ ਉਸ ਦੇ ਅੱਧੇ, ਯਾਨੀ ${halfText}, ਦੇ ਅੰਦਰ ਹੈ।`,
    ),
    tri(
      `Lower end: ${m[1]} − ${halfText} = ${lo}. It is halfway and rounds up to ${m[1]}, so it is included (≤).`,
      `निचला सिरा: ${m[1]} − ${halfText} = ${lo}। यह आधे पर है और ऊपर ${m[1]} बनता है, इसलिए यह शामिल है (≤)।`,
      `ਹੇਠਲਾ ਸਿਰਾ: ${m[1]} − ${halfText} = ${lo}। ਇਹ ਅੱਧੇ ਤੇ ਹੈ ਅਤੇ ਉੱਪਰ ${m[1]} ਬਣਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਸ਼ਾਮਲ ਹੈ (≤)।`,
    ),
    tri(
      `Upper end: ${m[1]} + ${halfText} = ${hi}. It would round up to ${up}, so it is left out (<).`,
      `ऊपरी सिरा: ${m[1]} + ${halfText} = ${hi}। यह ऊपर ${up} बन जाएगा, इसलिए यह शामिल नहीं है (<)।`,
      `ਉੱਪਰਲਾ ਸਿਰਾ: ${m[1]} + ${halfText} = ${hi}। ਇਹ ਉੱਪਰ ${up} ਬਣ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਇਹ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ (<)।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-123: missing digit                                               */
/* ------------------------------------------------------------------ */

function missingDigit(stem: string, answer: string, options: readonly string[]): TriLines | undefined {
  const m = /^The number (\d*)□(\d*) becomes (\d+) when rounded to (.+?)\. Which digit/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[4]!);
  if (dp === undefined || dp >= 0) return undefined;
  const target = BigInt(m[3]!);
  const fits: number[] = [];
  for (let d = 0; d <= 9; d += 1) {
    const x = dec(`${m[1]}${d}${m[2]}`)!;
    const r = roundAbs(x, dp);
    if (r && r.q * TEN(-dp) === target) fits.push(d);
  }
  const decidingPos = m[2]!.length === -dp - 1;
  const lowSet = fits.join(",") === "0,1,2,3,4";
  const highSet = fits.join(",") === "5,6,7,8,9";
  if (!decidingPos || (!lowSet && !highSet)) return undefined;
  const ok = options.filter((o) => /^\d$/u.test(o.trim()) && fits.includes(Number(o)));
  if (ok.length !== 1 || ok[0]!.trim() !== answer.trim()) return undefined;
  const place = placeName(dp)!;
  const digit = decidingDigit(dp)!;
  const shown = `${m[1]}□${m[2]}`;
  const lead = m[1]!;
  return build([
    tri(
      `Rounding to ${place.en}, the ${digit.en} decides, and here that digit is □.`,
      `${place.hi} तक पूर्णांकन में ${digit.hi} निर्णय करता है, और यहाँ वह अंक □ है।`,
      `${place.pa} ਤੱਕ ਰਾਊਂਡ ਕਰਨ ਵਿੱਚ ${digit.pa} ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ, ਅਤੇ ਇੱਥੇ ਉਹ ਅੰਕ □ ਹੈ।`,
    ),
    lowSet
      ? tri(
          `${shown} → ${m[3]} keeps the leading ${lead} unchanged, so it rounded down: □ must be 0, 1, 2, 3 or 4.`,
          `${shown} → ${m[3]} में आगे का ${lead} नहीं बदला, यानी नीचे पूर्णांकन हुआ: □ को 0, 1, 2, 3 या 4 होना चाहिए।`,
          `${shown} → ${m[3]} ਵਿੱਚ ਅੱਗੇ ਵਾਲਾ ${lead} ਨਹੀਂ ਬਦਲਿਆ, ਯਾਨੀ ਹੇਠਾਂ ਰਾਊਂਡ ਹੋਇਆ: □ ਨੂੰ 0, 1, 2, 3 ਜਾਂ 4 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
        )
      : tri(
          `${shown} → ${m[3]} raised the leading ${lead}, so it rounded up: □ must be 5, 6, 7, 8 or 9.`,
          `${shown} → ${m[3]} में आगे का ${lead} बढ़ गया, यानी ऊपर पूर्णांकन हुआ: □ को 5, 6, 7, 8 या 9 होना चाहिए।`,
          `${shown} → ${m[3]} ਵਿੱਚ ਅੱਗੇ ਵਾਲਾ ${lead} ਵਧ ਗਿਆ, ਯਾਨੀ ਉੱਪਰ ਰਾਊਂਡ ਹੋਇਆ: □ ਨੂੰ 5, 6, 7, 8 ਜਾਂ 9 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`,
        ),
    tri(
      `Only ${answer.trim()} among the options fits.`,
      `विकल्पों में केवल ${answer.trim()} इस शर्त पर खरा उतरता है।`,
      `ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ${answer.trim()} ਇਸ ਸ਼ਰਤ ਤੇ ਪੂਰਾ ਉਤਰਦਾ ਹੈ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-124, 126, 127: rounding errors                                   */
/* ------------------------------------------------------------------ */

function absoluteError(stem: string, answer: string): TriLines | undefined {
  const m = /^(\d+\.\d+) is rounded to (\d) decimal places? as (\d+(?:\.\d+)?)\./u.exec(stem.trim());
  if (!m) return undefined;
  const x = dec(m[1]!);
  const y = dec(m[3]!);
  if (!x || !y) return undefined;
  const k = Math.max(x.k, y.k);
  const a = align(x, k);
  const b = align(y, k);
  const diff = a > b ? a - b : b - a;
  if (!same(rat(diff, k), answer)) return undefined;
  const big = a > b ? show(a, k) : show(b, k);
  const small = a > b ? show(b, k) : show(a, k);
  const bigRaw = a > b ? m[1]! : m[3]!;
  const smallRaw = a > b ? m[3]! : m[1]!;
  const lines: Tri[] = [
    tri(
      `Rounding error = the size of the change = |${m[3]} − ${m[1]}|.`,
      `पूर्णांकन त्रुटि = मान में हुआ बदलाव = |${m[3]} − ${m[1]}|।`,
      `ਰਾਊਂਡਿੰਗ ਗਲਤੀ = ਮੁੱਲ ਵਿੱਚ ਹੋਇਆ ਬਦਲਾਅ = |${m[3]} − ${m[1]}|।`,
    ),
  ];
  if (big !== bigRaw || small !== smallRaw) {
    lines.push(tri(
      `Write both with ${k} decimal places: ${big} − ${small} = ${showShort(diff, k)}.`,
      `दोनों को ${k} दशमलव स्थानों में लिखिए: ${big} − ${small} = ${showShort(diff, k)}।`,
      `ਦੋਵਾਂ ਨੂੰ ${k} ਦਸ਼ਮਲਵ ਥਾਂਵਾਂ ਵਿੱਚ ਲਿਖੋ: ${big} − ${small} = ${showShort(diff, k)}।`,
    ));
  } else {
    lines.push(tri(`${big} − ${small} = ${showShort(diff, k)}.`, `${big} − ${small} = ${showShort(diff, k)}।`, `${big} − ${small} = ${showShort(diff, k)}।`));
  }
  return build(lines, answer);
}

function maxError(stem: string, answer: string): TriLines | undefined {
  const m = /^A value is reported as (\d+(?:\.\d+)?) after rounding to (.+?)\. What is the maximum/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[2]!);
  if (dp === undefined) return undefined;
  const halfQ = 5n;
  const halfK = dp + 1;
  const halfVal = halfK >= 0 ? R(halfQ, TEN(halfK)) : R(halfQ * TEN(-halfK));
  if (!same(halfVal, answer)) return undefined;
  const unit = unitText(dp);
  const halfText = halfK > 0 ? show(halfQ, halfK) : (halfQ * TEN(-halfK)).toString();
  return build([
    tri(
      `The last kept place is worth ${unit}. Rounding moves a value by at most half of that.`,
      `अंतिम रखे गए स्थान का मान ${unit} है। पूर्णांकन किसी मान को अधिकतम इसके आधे जितना बदलता है।`,
      `ਆਖ਼ਰੀ ਰੱਖੀ ਥਾਂ ਦਾ ਮੁੱਲ ${unit} ਹੈ। ਰਾਊਂਡ ਕਰਨਾ ਕਿਸੇ ਮੁੱਲ ਨੂੰ ਵੱਧ ਤੋਂ ਵੱਧ ਇਸ ਦੇ ਅੱਧੇ ਜਿੰਨਾ ਬਦਲਦਾ ਹੈ।`,
    ),
    tri(
      `Maximum error = ${unit} ÷ 2 = ${halfText}. The reported value ${m[1]} itself does not matter.`,
      `अधिकतम त्रुटि = ${unit} ÷ 2 = ${halfText}। बताए गए मान ${m[1]} से इस पर कोई फ़र्क नहीं पड़ता।`,
      `ਵੱਧ ਤੋਂ ਵੱਧ ਗਲਤੀ = ${unit} ÷ 2 = ${halfText}। ਦੱਸੇ ਗਏ ਮੁੱਲ ${m[1]} ਨਾਲ ਇਸ ਤੇ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪੈਂਦਾ।`,
    ),
  ], answer);
}

function gcd(a: bigint, b: bigint): bigint {
  while (b) [a, b] = [b, a % b];
  return a;
}

function relativeError(stem: string, answer: string): TriLines | undefined {
  const m = /^(\d+) is rounded to the nearest (\d+)\. The rounded value is (\d+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const x = BigInt(m[1]!);
  const y = BigInt(m[3]!);
  const err = x > y ? x - y : y - x;
  if (err === 0n) return undefined;
  const g = gcd(err, x);
  const reduced = `${err / g}/${x / g}`;
  if (answer.trim() !== reduced) return undefined;
  const big = x > y ? m[1]! : m[3]!;
  const small = x > y ? m[3]! : m[1]!;
  const lines: Tri[] = [
    tri(`Error = ${big} − ${small} = ${err}.`, `त्रुटि = ${big} − ${small} = ${err}।`, `ਗਲਤੀ = ${big} − ${small} = ${err}।`),
    tri(
      `Relative error = error ÷ original value = ${err}/${m[1]}.`,
      `सापेक्ष त्रुटि = त्रुटि ÷ मूल मान = ${err}/${m[1]}।`,
      `ਸਾਪੇਖ ਗਲਤੀ = ਗਲਤੀ ÷ ਮੂਲ ਮੁੱਲ = ${err}/${m[1]}।`,
    ),
  ];
  if (g > 1n) {
    lines.push(tri(
      `Divide top and bottom by ${g}: ${reduced}.`,
      `अंश और हर को ${g} से भाग दीजिए: ${reduced}।`,
      `ਅੰਸ਼ ਅਤੇ ਹਰ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਕਰੋ: ${reduced}।`,
    ));
  }
  return build(lines, answer);
}

/* ------------------------------------------------------------------ */
/* QL-125: compare roundings                                           */
/* ------------------------------------------------------------------ */

function compareRoundings(stem: string, answer: string): TriLines | undefined {
  const m = /^For (\d+\.\d+), let A be the value rounded to (\d) decimal places? and B the value rounded to (\d) decimal places?\./u.exec(stem.trim());
  if (!m) return undefined;
  const x = dec(m[1]!);
  const da = Number(m[2]);
  const db = Number(m[3]);
  if (!x || da >= db) return undefined;
  const ra = roundAbs(x, da);
  const rb = roundAbs(x, db);
  const dA = decidingDigit(da);
  const dB = decidingDigit(db);
  if (!ra || !rb || !dA || !dB) return undefined;
  const aw = ra.q * TEN(db - da);
  const rel = aw < rb.q ? "<" : aw > rb.q ? ">" : "=";
  if (answer.trim() !== `A ${rel} B`) return undefined;
  const aWide = show(aw, db);
  const row = (name: string, r: Rounded, d: Tri) => tri(
    `${name}: the ${d.en} is ${r.next}, so ${m[1]} → ${r.result}.`,
    `${name}: ${d.hi} ${r.next} है, इसलिए ${m[1]} → ${r.result}।`,
    `${name}: ${d.pa} ${r.next} ਹੈ, ਇਸ ਲਈ ${m[1]} → ${r.result}।`,
  );
  return build([
    row("A", ra, dA),
    row("B", rb, dB),
    tri(
      `Compare with the same number of places: A = ${aWide} and B = ${rb.result}, so A ${rel} B.`,
      `समान दशमलव स्थानों में तुलना कीजिए: A = ${aWide} और B = ${rb.result}, इसलिए A ${rel} B।`,
      `ਇੱਕੋ ਜਿੰਨੀਆਂ ਦਸ਼ਮਲਵ ਥਾਂਵਾਂ ਵਿੱਚ ਤੁਲਨਾ ਕਰੋ: A = ${aWide} ਅਤੇ B = ${rb.result}, ਇਸ ਲਈ A ${rel} B।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-128: premature rounding                                          */
/* ------------------------------------------------------------------ */

function prematureRounding(stem: string, answer: string): TriLines | undefined {
  const m = /^A student must add (\d+\.\d+) and (\d+\.\d+), then round the final sum to the nearest integer\. The student first rounds the two numbers to (\d+) and (\d+), adds them, and reports (\d+)\./u.exec(stem.trim());
  const a = /^Premature rounding changed the result; the correct final answer is (\d+)$/u.exec(answer.trim());
  if (!m || !a) return undefined;
  const x1 = dec(m[1]!)!;
  const x2 = dec(m[2]!)!;
  const k = Math.max(x1.k, x2.k);
  const sum = align(x1, k) + align(x2, k);
  const sumText = show(sum, k);
  const r = roundAbs(dec(sumText)!, 0);
  const s1 = BigInt(m[3]!);
  const s2 = BigInt(m[4]!);
  const reported = BigInt(m[5]!);
  if (!r || r.result !== a[1] || s1 + s2 !== reported || reported.toString() === r.result) return undefined;
  const d1 = s1 * TEN(k) - align(x1, k);
  const d2 = s2 * TEN(k) - align(x2, k);
  const sign = (d: bigint) => (d >= 0n ? `+${showShort(d, k)}` : `−${showShort(-d, k)}`);
  const total = sign(d1 + d2);
  const digit = decidingDigit(0)!;
  return build([
    tri(
      `Add first: ${m[1]} + ${m[2]} = ${sumText}.`,
      `पहले जोड़िए: ${m[1]} + ${m[2]} = ${sumText}।`,
      `ਪਹਿਲਾਂ ਜੋੜੋ: ${m[1]} + ${m[2]} = ${sumText}।`,
    ),
    tri(
      `Round once, at the end: the ${digit.en} of ${sumText} is ${r.next}, so the answer is ${r.result}.`,
      `अंत में एक ही बार पूर्णांकित कीजिए: ${sumText} का ${digit.hi} ${r.next} है, इसलिए उत्तर ${r.result} है।`,
      `ਅੰਤ ਵਿੱਚ ਇੱਕੋ ਵਾਰ ਰਾਊਂਡ ਕਰੋ: ${sumText} ਦਾ ${digit.pa} ${r.next} ਹੈ, ਇਸ ਲਈ ਉੱਤਰ ${r.result} ਹੈ।`,
    ),
    tri(
      `The student's early rounding changed the numbers by ${sign(d1)} and ${sign(d2)}, ${total} in all, which pushed the total to ${reported}.`,
      `विद्यार्थी के पहले पूर्णांकन ने संख्याओं को ${sign(d1)} और ${sign(d2)}, कुल ${total}, बदल दिया, जिससे योग ${reported} हो गया।`,
      `ਵਿਦਿਆਰਥੀ ਦੇ ਪਹਿਲਾਂ ਰਾਊਂਡ ਕਰਨ ਨੇ ਸੰਖਿਆਵਾਂ ਨੂੰ ${sign(d1)} ਅਤੇ ${sign(d2)}, ਕੁੱਲ ${total}, ਬਦਲ ਦਿੱਤਾ, ਜਿਸ ਨਾਲ ਜੋੜ ${reported} ਹੋ ਗਿਆ।`,
    ),
    tri(
      "So round only the final result, never the numbers in between.",
      "इसलिए केवल अंतिम परिणाम को पूर्णांकित कीजिए, बीच की संख्याओं को नहीं।",
      "ਇਸ ਲਈ ਸਿਰਫ਼ ਅੰਤਿਮ ਨਤੀਜੇ ਨੂੰ ਰਾਊਂਡ ਕਰੋ, ਵਿਚਕਾਰਲੀਆਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ਨਹੀਂ।",
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* Dispatch                                                            */
/* ------------------------------------------------------------------ */

export function buildSapCp007NativeLines(
  qlId: string,
  stem: string,
  answer: string,
  options: readonly string[],
): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  switch (n) {
    case 113: case 114: case 115: case 116: case 118:
      return roundValue(n, stem, answer);
    case 117: return whichDigit(stem, answer);
    case 119: case 121: case 122: return integerRange(n, stem, answer);
    case 120: return interval(stem, answer);
    case 123: return missingDigit(stem, answer, options);
    case 124: return absoluteError(stem, answer);
    case 125: return compareRoundings(stem, answer);
    case 126: return maxError(stem, answer);
    case 127: return relativeError(stem, answer);
    case 128: return prematureRounding(stem, answer);
    case 185: return sigFigs(stem, answer);
    default: return undefined;
  }
}
