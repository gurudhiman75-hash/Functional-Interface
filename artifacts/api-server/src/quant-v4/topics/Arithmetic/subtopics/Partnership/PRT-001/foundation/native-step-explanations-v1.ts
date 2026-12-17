/**
 * Native step-by-step explanations for PRT-001 (all 112 frozen QLs) in English,
 * Hindi and Punjabi, built from each question's own numbers.
 *
 * Same policy as the TSD / TMW / SAP step explanations: every builder re-derives
 * the answer from the question's givens and returns null if it disagrees with the
 * frozen answer, so the existing explanation is then kept unchanged. Stems,
 * options, answers and the frozen parameter generation are not touched.
 *
 * Editorial bounds enforced by the E10/E11 auditors: 2-5 lines, line length
 * <= 430 (en) / 520 (hi, pa), no braces, and the answer text must appear.
 */
import {
  addRational as add,
  compareRational,
  divideRational as div,
  equalRational,
  gcd,
  multiplyRational as mul,
  normalizeRatio,
  rational,
  subtractRational as sub,
  sumRationals,
  ZERO,
  ONE,
} from "./math";
import type {
  AllocationExecution,
  Partner,
  Prt001Language,
  Prt001PilotParameters,
  Prt001Solution,
  Prt001TaskAnswer,
  Rational,
} from "./types";

type Lang = Prt001Language;
const R = (n: bigint | number, d: bigint | number = 1n): Rational => rational(n, d);
const H = R(100);

function fmtInt(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const digits = (value < 0n ? -value : value).toString();
  if (digits.length <= 3) return `${sign}${digits}`;
  const lastThree = digits.slice(-3);
  const leading = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}${leading},${lastThree}`;
}
const isInt = (q: Rational) => q.denominator === 1n;
/** 12,60,000 or 7/2 */
function num(q: Rational): string {
  return isInt(q) ? fmtInt(q.numerator) : `${q.numerator}/${q.denominator}`;
}
/** plain (ungrouped) number for small values such as months, percents and ratio parts */
function sm(q: Rational): string {
  return isInt(q) ? q.numerator.toString() : `${q.numerator}/${q.denominator}`;
}
const money = (q: Rational) => `₹${num(q)}`;
const abs = (q: Rational) => (q.numerator < 0n ? R(-q.numerator, q.denominator) : q);
const neg = (q: Rational) => compareRational(q, ZERO) < 0;
const frac = (n: bigint, d: bigint) => {
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
};

interface Ctx {
  readonly legacy?: boolean;
  readonly lang: Lang;
  readonly t: (en: string, hi: string, pa: string) => string;
  readonly p: Prt001PilotParameters;
  readonly sol: Prt001Solution;
  readonly ans: Prt001TaskAnswer;
  readonly rv: Readonly<Record<string, string | number>>;
  readonly P: readonly Partner[];
  readonly ids: readonly string[];
  readonly T: Rational;
  readonly G: Rational;
  /** effective capital × months per partner (entitlement multiplier applied) */
  readonly W: readonly Rational[];
  readonly ratio: readonly bigint[];
  readonly sum: bigint;
  readonly target: number;
  /** the rendered stem; every money value used as a given must appear in it */
  readonly stem: string;
  readonly needs: Rational[];
}

/** record a money value that the explanation takes from the question */
function need(c: Ctx, q: Rational): Rational {
  c.needs.push(abs(q));
  return q;
}

type Result = { lines: string[]; value: Rational | readonly bigint[] };
type Builder = (c: Ctx) => Result | null;

const dur = (seg: { start: Rational; end: Rational }) => sub(seg.end, seg.start);

function weightOf(partner: Partner): Rational {
  const base = sumRationals(partner.capitalSegments.map((seg) => mul(seg.capital, dur(seg))));
  return partner.profitShareMultiplier ? mul(base, partner.profitShareMultiplier) : base;
}

function fullYear(c: Ctx, i: number): boolean {
  const segs = c.P[i]!.capitalSegments;
  return segs.length === 1 && equalRational(segs[0]!.start, ZERO) && equalRational(segs[0]!.end, c.T);
}

function capOf(c: Ctx, i: number, seg = 0): Rational {
  return c.P[i]!.capitalSegments[seg]!.capital;
}

/** months expression for one capital segment */
function monthsExpr(c: Ctx, seg: { start: Rational; end: Rational }, timeline: boolean): string {
  if (!timeline || equalRational(seg.start, ZERO)) return sm(dur(seg));
  return `(${sm(seg.end)} − ${sm(seg.start)})`;
}

function partnerExpr(c: Ctx, i: number, timeline: boolean): string {
  const partner = c.P[i]!;
  const segs = partner.capitalSegments.map((seg) => `${money(seg.capital)} × ${monthsExpr(c, seg, timeline)}`);
  return `${c.ids[i]}: ${segs.join(" + ")} = ${num(weightOf({ ...partner, profitShareMultiplier: undefined }))}`;
}

function weightsLine(c: Ctx, timeline: boolean, only?: readonly number[]): string {
  const idx = only ?? c.P.map((_, i) => i);
  if (!c.legacy) return idx.map(i => partnerExpr(c, i, timeline)).join("\n");
  const body = idx.map((i) => partnerExpr(c, i, timeline)).join("; ");
  return c.t(`Capital × months for each partner = ${body}.`, `हर साझेदार की पूंजी × महीने = ${body}।`, `ਹਰ ਭਾਈਵਾਲ ਦੀ ਪੂੰਜੀ × ਮਹੀਨੇ = ${body}।`);
}

function ratioText(values: readonly Rational[]): { text: string; ratio: bigint[]; g: bigint | null } {
  const ratio = normalizeRatio(values);
  const ints = values.every(isInt);
  const g = ints ? values.map((v) => v.numerator).reduce((a, b) => gcd(a, b)) : null;
  return { text: `${values.map(num).join(" : ")} = ${ratio.join(":")}`, ratio, g: g && g > 1n ? g : null };
}

function ratioLine(c: Ctx, label: "profit" | "loss" = "profit"): string {
  const { text, g } = ratioText(c.W);
  const gEn = g && c.legacy ? ` (dividing by ${fmtInt(g)})` : "";
  const gHi = g && c.legacy ? ` (${fmtInt(g)} से भाग देने पर)` : "";
  const gPa = g && c.legacy ? ` (${fmtInt(g)} ਨਾਲ ਭਾਗ ਦੇਣ ਤੇ)` : "";
  if (label === "loss") {
    return c.t(`Loss-sharing ratio = ${text}${gEn}.`, `हानि अनुपात = ${text}${gHi}।`, `ਘਾਟਾ ਅਨੁਪਾਤ = ${text}${gPa}।`);
  }
  return c.t(`Profit ratio = ${text}${gEn}.`, `लाभ अनुपात = ${text}${gHi}।`, `ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ = ${text}${gPa}।`);
}

function sameTime(c: Ctx): boolean {
  if (c.P.some((partner) => partner.capitalSegments.length !== 1 || partner.profitShareMultiplier)) return false;
  const d0 = dur(c.P[0]!.capitalSegments[0]!);
  return c.P.every((partner) => equalRational(dur(partner.capitalSegments[0]!), d0));
}

/** "same time, so profit ratio = capital ratio" */
function sameTimeLine(c: Ctx, label: "profit" | "loss" = "profit"): string {
  const caps = c.P.map((_, i) => capOf(c, i));
  const { text } = ratioText(caps);
  const caps$ = caps.map(money).join(" : ");
  const ratio = normalizeRatio(caps).join(":");
  void text;
  const two = c.P.length === 2;
  if (label === "loss") {
    return c.t(
      `${two ? "Both" : "All"} invested for the same time, so the loss is shared in the capital ratio ${caps$} = ${ratio}.`,
      `${two ? "दोनों" : "सभी"} का समय बराबर है, इसलिए हानि पूंजी के अनुपात ${caps$} = ${ratio} में बँटेगी।`,
      `${two ? "ਦੋਹਾਂ" : "ਸਾਰਿਆਂ"} ਦਾ ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਘਾਟਾ ਪੂੰਜੀ ਦੇ ਅਨੁਪਾਤ ${caps$} = ${ratio} ਵਿੱਚ ਵੰਡਿਆ ਜਾਵੇਗਾ।`,
    );
  }
  return c.t(
    `Profit ratio = ${caps$} = ${ratio}.`,
    `मुनाफे का अनुपात = ${caps$} = ${ratio}।`,
    `ਮੁਨਾਫ਼ੇ ਦਾ ਅਨੁਪਾਤ = ${caps$} = ${ratio}।`,
  );
}

/** ratio lines: either the same-time shortcut or capital × months, then the reduced ratio */
function ratioBlock(c: Ctx, timeline: boolean, label: "profit" | "loss" = "profit"): string[] {
  if (sameTime(c)) return [sameTimeLine(c, label)];
  return [weightsLine(c, timeline), ratioLine(c, label)];
}

function shareOf(c: Ctx, i: number, pool: Rational): Rational {
  return mul(pool, R(c.ratio[i]!, c.sum));
}

function shareLine(c: Ctx, i: number, pool: Rational, label: "profit" | "loss" = "profit"): string {
  const s = shareOf(c, i, pool);
  const body = `${frac(c.ratio[i]!, c.sum)} × ${money(abs(pool))} = ${money(abs(s))}`;
  if (label === "loss") {
    return c.t(`${c.ids[i]}'s loss = ${body}.`, `${c.ids[i]} की हानि = ${body}।`, `${c.ids[i]} ਦਾ ਘਾਟਾ = ${body}।`);
  }
  if (!c.legacy) {
    const name = c.ids[i], parts = c.ratio[i]!;
    return c.t(
      `${name} gets ${parts} of the ${c.sum} equal parts.\n${name}'s share = ${body}.`,
      `कुल ${c.sum} बराबर भागों में से ${parts} भाग ${name} को मिलते हैं।\n${name} का हिस्सा = ${body}।`,
      `ਕੁੱਲ ${c.sum} ਬਰਾਬਰ ਭਾਗਾਂ ਵਿੱਚੋਂ ${parts} ਭਾਗ ${name} ਨੂੰ ਮਿਲਦੇ ਹਨ।\n${name} ਦਾ ਹਿੱਸਾ = ${body}।`,
    );
  }
  return c.t(`${c.ids[i]}'s share = ${body}.`, `${c.ids[i]} का हिस्सा = ${body}।`, `${c.ids[i]} ਦਾ ਹਿੱਸਾ = ${body}।`);
}

function answerLine(c: Ctx): string {
  return c.t(`So the answer is ${c.ans.display}.`, `अतः उत्तर ${c.ans.display} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${c.ans.display} ਹੈ।`);
}

const monthsWord = (c: Ctx, q: Rational) =>
  c.t(`${sm(q)} ${equalRational(q, ONE) ? "month" : "months"}`, `${sm(q)} ${equalRational(q, ONE) ? "महीना" : "महीने"}`, `${sm(q)} ${equalRational(q, ONE) ? "ਮਹੀਨਾ" : "ਮਹੀਨੇ"}`);

function capFirst(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------------------------------------------------------------------------------------- */
/* pre-distribution allocations                                                              */

function allocationClause(c: Ctx, e: AllocationExecution): string | null {
  const alloc = c.p.state.allocations.find((a) => a.sequence === e.sequence);
  if (!alloc) return null;
  const rec = e.recipientPartnerId ?? "";
  const a = money(e.amount);
  const v = sm(alloc.value);
  switch (alloc.kind) {
    case "SALARY":
      return c.t(`${rec} first gets salary ${a}`, `पहले ${rec} को ${a} वेतन मिलता है`, `ਪਹਿਲਾਂ ${rec} ਨੂੰ ${a} ਤਨਖਾਹ ਮਿਲਦੀ ਹੈ`);
    case "COMMISSION":
    case "BONUS": {
      if (alloc.basis === "FIXED_AMOUNT") {
        return c.t(`${rec} first gets an allowance of ${a}`, `पहले ${rec} को ${a} भत्ता मिलता है`, `ਪਹਿਲਾਂ ${rec} ਨੂੰ ${a} ਭੱਤਾ ਮਿਲਦਾ ਹੈ`);
      }
      const base = money(e.poolBefore);
      const ofWhat =
        alloc.basis === "PERCENT_OF_GROSS_PROFIT" ? money(c.G) : base;
      if (alloc.kind === "COMMISSION") {
        return c.t(
          `${rec}'s commission = ${v}% of ${ofWhat} = ${a}`,
          `${rec} का कमीशन = ${ofWhat} का ${v}% = ${a}`,
          `${rec} ਦਾ ਕਮਿਸ਼ਨ = ${ofWhat} ਦਾ ${v}% = ${a}`,
        );
      }
      return c.t(
        `${rec} first gets ${v}% of ${ofWhat} = ${a}`,
        `पहले ${rec} को ${ofWhat} का ${v}% = ${a} मिलता है`,
        `ਪਹਿਲਾਂ ${rec} ਨੂੰ ${ofWhat} ਦਾ ${v}% = ${a} ਮਿਲਦਾ ਹੈ`,
      );
    }
    case "RESERVE":
      if (alloc.basis === "PERCENT_OF_GROSS_PROFIT") {
        return c.t(
          `${v}% of ${money(c.G)} = ${a} is kept in the business`,
          `${money(c.G)} का ${v}% = ${a} व्यापार में रखा जाता है`,
          `${money(c.G)} ਦਾ ${v}% = ${a} ਕਾਰੋਬਾਰ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ`,
        );
      }
      return c.t(`${a} is first kept as reserve`, `पहले ${a} रिज़र्व में रखे जाते हैं`, `ਪਹਿਲਾਂ ${a} ਰਿਜ਼ਰਵ ਵਿੱਚ ਰੱਖੇ ਜਾਂਦੇ ਹਨ`);
    case "CHARITY":
      return c.t(`${a} is first given to charity`, `पहले ${a} दान में दिए जाते हैं`, `ਪਹਿਲਾਂ ${a} ਦਾਨ ਵਿੱਚ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ`);
    case "EXPENSE":
      return c.t(`${a} is deducted first`, `पहले ${a} घटाए जाते हैं`, `ਪਹਿਲਾਂ ${a} ਘਟਾਏ ਜਾਂਦੇ ਹਨ`);
    case "INTEREST_ON_CAPITAL": {
      const idx = c.ids.indexOf(rec);
      if (idx < 0) return null;
      const cap = money(capOf(c, idx));
      return c.t(
        `interest to ${rec} = ${v}% of ${cap} = ${a}`,
        `${rec} को ब्याज = ${cap} का ${v}% = ${a}`,
        `${rec} ਨੂੰ ਵਿਆਜ = ${cap} ਦਾ ${v}% = ${a}`,
      );
    }
    default:
      return null;
  }
}

/** one line: every allocation, then the profit left to share */
function poolLine(c: Ctx): string | null {
  const ex = [...c.sol.pool.executions].sort((a, b) => a.sequence - b.sequence);
  if (ex.length === 0) return null;
  const clauses = ex.map((e) => allocationClause(c, e));
  if (clauses.some((x) => x === null)) return null;
  const minus = ex.map((e) => money(e.amount)).join(" − ");
  const left = `${money(c.G)} − ${minus} = ${money(c.sol.pool.distributablePool)}`;
  const sep = c.lang === "en" ? "; " : "; ";
  const head = clauses.join(sep);
  return c.t(
    `${capFirst(head)}. Profit left to share = ${left}.`,
    `${head}। बाँटने के लिए बचा लाभ = ${left}।`,
    `${head}। ਵੰਡਣ ਲਈ ਬਾਕੀ ਮੁਨਾਫ਼ਾ = ${left}।`,
  );
}

function allocationsTo(c: Ctx, i: number): Rational[] {
  return c.sol.pool.executions.filter((e) => e.recipientPartnerId === c.ids[i]).map((e) => e.amount);
}

function finalLine(c: Ctx, i: number): { line: string; value: Rational } | null {
  const extra = allocationsTo(c, i);
  const share = c.sol.distributedShares[c.ids[i]!];
  if (!share) return null;
  const own = shareOf(c, i, c.sol.pool.distributablePool);
  if (!equalRational(own, share)) return null;
  const value = sumRationals([...extra, own]);
  if (extra.length === 0) return { line: "", value };
  const body = `${[...extra, own].map(money).join(" + ")} = ${money(value)}`;
  return {
    value,
    line: c.t(`${c.ids[i]}'s total receipt = ${body}.`, `${c.ids[i]} की कुल प्राप्ति = ${body}।`, `${c.ids[i]} ਦੀ ਕੁੱਲ ਪ੍ਰਾਪਤੀ = ${body}।`),
  };
}

/* ---------------------------------------------------------------------------------------- */
/* helpers for reverse questions                                                             */

/** given the reference partner's weight and the ratio parts, the other partner's required weight */
function requiredWeightLine(c: Ctx, ref: number, unk: number, rRef: Rational, rUnk: Rational, refW: Rational): { line: string; w: Rational } {
  const w = mul(refW, div(rUnk, rRef));
  const rr = `${sm(rRef)} : ${sm(rUnk)}`;
  const body = `${num(refW)} × ${sm(rUnk)}/${sm(rRef)} = ${num(w)}`;
  return {
    w,
    line: c.t(
      `${c.ids[ref]} : ${c.ids[unk]} = ${rr}, so ${c.ids[unk]}'s capital × months = ${body}.`,
      `${c.ids[ref]} : ${c.ids[unk]} = ${rr}, इसलिए ${c.ids[unk]} का पूंजी × महीने = ${body}।`,
      `${c.ids[ref]} : ${c.ids[unk]} = ${rr}, ਇਸ ਲਈ ${c.ids[unk]} ਦਾ ਪੂੰਜੀ × ਮਹੀਨੇ = ${body}।`,
    ),
  };
}

function refWeightLine(c: Ctx, i: number, timeline: boolean): string {
  return c.t(`${partnerExpr(c, i, timeline)}.`, `${partnerExpr(c, i, timeline)}।`, `${partnerExpr(c, i, timeline)}।`);
}

function equalProfitLine(c: Ctx, ref: number, unk: number, refW: Rational): string {
  return c.t(
    `Equal profit means equal capital × months, so ${c.ids[unk]}'s capital × months = ${num(refW)}.`,
    `बराबर लाभ का अर्थ है बराबर पूंजी × महीने, इसलिए ${c.ids[unk]} का पूंजी × महीने = ${num(refW)}।`,
    `ਬਰਾਬਰ ਮੁਨਾਫ਼ੇ ਦਾ ਅਰਥ ਹੈ ਬਰਾਬਰ ਪੂੰਜੀ × ਮਹੀਨੇ, ਇਸ ਲਈ ${c.ids[unk]} ਦਾ ਪੂੰਜੀ × ਮਹੀਨੇ = ${num(refW)}।`,
  );
}

function capitalFromWeight(c: Ctx, unk: number, w: Rational, months: Rational, monthsText?: string): { line: string; v: Rational } {
  const v = div(w, months);
  const m = monthsText ?? sm(months);
  return {
    v,
    line: c.t(
      `${c.ids[unk]}'s capital = ${num(w)} ÷ ${m} = ${money(v)}.`,
      `${c.ids[unk]} की पूंजी = ${num(w)} ÷ ${m} = ${money(v)}।`,
      `${c.ids[unk]} ਦੀ ਪੂੰਜੀ = ${num(w)} ÷ ${m} = ${money(v)}।`,
    ),
  };
}

function monthsFromWeight(c: Ctx, unk: number, w: Rational, cap: Rational): { line: string; v: Rational } {
  const v = div(w, cap);
  return {
    v,
    line: c.t(
      `${c.ids[unk]}'s months = ${num(w)} ÷ ${num(cap)} = ${sm(v)}.`,
      `${c.ids[unk]} के महीने = ${num(w)} ÷ ${num(cap)} = ${sm(v)}।`,
      `${c.ids[unk]} ਦੇ ਮਹੀਨੇ = ${num(w)} ÷ ${num(cap)} = ${sm(v)}।`,
    ),
  };
}

function joinFromActive(c: Ctx, active: Rational): { line: string; v: Rational } {
  const v = sub(c.T, active);
  return {
    v,
    line: c.t(
      `The money was in the business for ${sm(active)} months, so the joining time = ${sm(c.T)} − ${sm(active)} = ${monthsWord(c, v)} after the start.`,
      `पैसा ${sm(active)} महीने व्यापार में रहा, इसलिए शामिल होने का समय = ${sm(c.T)} − ${sm(active)} = शुरुआत से ${monthsWord(c, v)} बाद।`,
      `ਪੈਸਾ ${sm(active)} ਮਹੀਨੇ ਕਾਰੋਬਾਰ ਵਿੱਚ ਰਿਹਾ, ਇਸ ਲਈ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਸਮਾਂ = ${sm(c.T)} − ${sm(active)} = ਸ਼ੁਰੂ ਤੋਂ ${monthsWord(c, v)} ਬਾਅਦ।`,
    ),
  };
}

/** C1 × x + C2 × (T − x) = W  →  x */
function changeTimeLine(c: Ctx, i: number, w: Rational): { line: string; v: Rational } | null {
  const segs = c.P[i]!.capitalSegments;
  if (segs.length !== 2) return null;
  const c1 = segs[0]!.capital, c2 = segs[1]!.capital;
  const end = segs[1]!.end;
  if (equalRational(c1, c2)) return null;
  const up = compareRational(c2, c1) > 0;
  const v = up ? div(sub(mul(c2, end), w), sub(c2, c1)) : div(sub(w, mul(c2, end)), sub(c1, c2));
  const eq = `${money(c1)} × x + ${money(c2)} × (${sm(end)} − x) = ${num(w)}`;
  const solve = up
    ? `x = (${num(mul(c2, end))} − ${num(w)}) ÷ ${num(sub(c2, c1))} = ${sm(v)}`
    : `x = (${num(w)} − ${num(mul(c2, end))}) ÷ ${num(sub(c1, c2))} = ${sm(v)}`;
  return {
    v,
    line: c.t(
      `Let the change happen after x months: ${eq}, so ${solve}.`,
      `मान लें बदलाव x महीने बाद हुआ: ${eq}, इसलिए ${solve}।`,
      `ਮੰਨੋ ਬਦਲਾਅ x ਮਹੀਨੇ ਬਾਅਦ ਹੋਇਆ: ${eq}, ਇਸ ਲਈ ${solve}।`,
    ),
  };
}

/** known share of partner `k` (of the distributed pool) → value of one part */
function partsLine(c: Ctx, k: number, known: Rational, what: "share" | "diff" = "share", parts?: bigint, given = true): { line: string; one: Rational } {
  const p = parts ?? c.ratio[k]!;
  if (given) need(c, known);
  const one = div(known, R(p));
  const text =
    what === "share"
      ? c.t(
          `${c.ids[k]}'s ${p} parts = ${money(known)}, so 1 part = ${money(known)} ÷ ${p} = ${money(one)}.`,
          `${c.ids[k]} के ${p} भाग = ${money(known)}, इसलिए 1 भाग = ${money(known)} ÷ ${p} = ${money(one)}।`,
          `${c.ids[k]} ਦੇ ${p} ਭਾਗ = ${money(known)}, ਇਸ ਲਈ 1 ਭਾਗ = ${money(known)} ÷ ${p} = ${money(one)}।`,
        )
      : p === 1n
        ? c.t(
            `The difference is 1 part, so 1 part = ${money(known)}.`,
            `अंतर 1 भाग है, इसलिए 1 भाग = ${money(known)}।`,
            `ਫ਼ਰਕ 1 ਭਾਗ ਹੈ, ਇਸ ਲਈ 1 ਭਾਗ = ${money(known)}।`,
          )
        : c.t(
          `The difference is ${p} parts = ${money(known)}, so 1 part = ${money(known)} ÷ ${p} = ${money(one)}.`,
          `अंतर ${p} भाग = ${money(known)} है, इसलिए 1 भाग = ${money(known)} ÷ ${p} = ${money(one)}।`,
          `ਫ਼ਰਕ ${p} ਭਾਗ = ${money(known)} ਹੈ, ਇਸ ਲਈ 1 ਭਾਗ = ${money(known)} ÷ ${p} = ${money(one)}।`,
        );
  return { line: text, one };
}

function totalFromPartsLine(c: Ctx, one: Rational, label: "profit" | "pool" = "profit"): { line: string; v: Rational } {
  const v = mul(one, R(c.sum));
  const body = `${c.sum} × ${money(one)} = ${money(v)}`;
  return {
    v,
    line:
      label === "profit"
        ? c.t(`Total profit = ${c.sum} parts = ${body}.`, `कुल लाभ = ${c.sum} भाग = ${body}।`, `ਕੁੱਲ ਮੁਨਾਫ਼ਾ = ${c.sum} ਭਾਗ = ${body}।`)
        : c.t(`Profit shared = ${c.sum} parts = ${body}.`, `बाँटा गया लाभ = ${c.sum} भाग = ${body}।`, `ਵੰਡਿਆ ਮੁਨਾਫ਼ਾ = ${c.sum} ਭਾਗ = ${body}।`),
  };
}

function done(c: Ctx, lines: (string | null | undefined)[], v: Rational | readonly bigint[]): Result | null {
  if (c.needs.some((q) => !c.stem.includes(money(q)))) return null;
  if (Array.isArray(v)) {
    if (c.ans.kind !== "RATIO") return null;
    const a = c.ans.ratio;
    if (a.length !== v.length || a.some((x, i) => x !== v[i])) return null;
  } else {
    if (c.ans.kind !== "RATIONAL" || !equalRational(c.ans.exact, v as Rational)) return null;
  }
  const out = lines.filter((l): l is string => Boolean(l));
  // Keep a separate conclusion only when the last calculation needs one.
  if (out.length === 1 && out[0]!.replace(/[.।]$/, "").endsWith(c.ans.display)) {
    const cut = out[0]!.search(/[।.] /);
    if (cut > 0) out.splice(0, 1, out[0]!.slice(0, cut + 1), out[0]!.slice(cut + 2));
  }
  const last = out.at(-1) ?? "";
  if (out.length < 2 || !last.replace(/[.।]$/, "").endsWith(c.ans.display)) out.push(answerLine(c));
  return { lines: out, value: v };
}

/* ---------------------------------------------------------------------------------------- */
/* leads that explain the time line or the capital change                                    */

function activityLead(c: Ctx): string | null {
  const bits: string[] = [];
  c.P.forEach((partner, i) => {
    const segs = partner.capitalSegments;
    const first = segs[0]!, last = segs[segs.length - 1]!;
    const lateJoin = compareRational(first.start, ZERO) > 0;
    const early = compareRational(last.end, c.T) < 0;
    if (!lateJoin && !early) return;
    const active = sub(last.end, first.start);
    if (lateJoin && !early) {
      bits.push(c.t(`${c.ids[i]} joined after ${sm(first.start)} months, so the money worked for ${sm(c.T)} − ${sm(first.start)} = ${sm(active)} months`,
        `${c.ids[i]} का पैसा ${sm(first.start)} महीने बाद आया, इसलिए वह ${sm(c.T)} − ${sm(first.start)} = ${sm(active)} महीने लगा`,
        `${c.ids[i]} ਦਾ ਪੈਸਾ ${sm(first.start)} ਮਹੀਨੇ ਬਾਅਦ ਆਇਆ, ਇਸ ਲਈ ਉਹ ${sm(c.T)} − ${sm(first.start)} = ${sm(active)} ਮਹੀਨੇ ਲੱਗਾ`));
    } else if (!lateJoin && early) {
      bits.push(c.t(`${c.ids[i]} left after ${sm(last.end)} months, so only those ${sm(last.end)} months count`,
        `${c.ids[i]} का पैसा ${sm(last.end)} महीने बाद निकाल लिया गया, इसलिए केवल ${sm(last.end)} महीने गिने जाएँगे`,
        `${c.ids[i]} ਦਾ ਪੈਸਾ ${sm(last.end)} ਮਹੀਨੇ ਬਾਅਦ ਕੱਢ ਲਿਆ ਗਿਆ, ਇਸ ਲਈ ਸਿਰਫ਼ ${sm(last.end)} ਮਹੀਨੇ ਗਿਣੇ ਜਾਣਗੇ`));
    } else {
      bits.push(c.t(`${c.ids[i]} was in from month ${sm(first.start)} to month ${sm(last.end)}, that is ${sm(active)} months`,
        `${c.ids[i]} का पैसा महीना ${sm(first.start)} से महीना ${sm(last.end)} तक लगा, यानी ${sm(active)} महीने`,
        `${c.ids[i]} ਦਾ ਪੈਸਾ ਮਹੀਨਾ ${sm(first.start)} ਤੋਂ ਮਹੀਨਾ ${sm(last.end)} ਤੱਕ ਲੱਗਾ, ਯਾਨੀ ${sm(active)} ਮਹੀਨੇ`));
    }
  });
  if (bits.length === 0) return null;
  const body = bits.join("; ");
  return c.t(`${capFirst(body)}.`, `${body}।`, `${body}।`);
}

/** new capital after an addition / withdrawal / percentage or fractional change */
function changeLead(c: Ctx, kind: "add" | "withdraw" | "percent" | "fraction" | "auto"): string | null {
  const bits: string[] = [];
  c.P.forEach((partner, i) => {
    const segs = partner.capitalSegments;
    for (let s = 1; s < segs.length; s += 1) {
      const a = segs[s - 1]!.capital, b = segs[s]!.capital;
      if (!equalRational(segs[s - 1]!.end, segs[s]!.start)) return;
      const at = sm(segs[s]!.start);
      const diff = sub(b, a);
      const up = compareRational(diff, ZERO) > 0;
      let k = kind;
      if (k === "auto") k = up ? "add" : "withdraw";
      if (k === "percent") {
        const pct = mul(div(abs(diff), a), H);
        const factor = up ? add(H, pct) : sub(H, pct);
        bits.push(c.t(`after ${at} months ${c.ids[i]}'s capital = ${money(a)} × ${sm(factor)}/100 = ${money(b)}`,
          `${at} महीने बाद ${c.ids[i]} की पूंजी = ${money(a)} × ${sm(factor)}/100 = ${money(b)}`,
          `${at} ਮਹੀਨੇ ਬਾਅਦ ${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${money(a)} × ${sm(factor)}/100 = ${money(b)}`));
      } else if (k === "fraction") {
        const f = div(abs(diff), a);
        const op = up ? "+" : "−";
        bits.push(c.t(`after ${at} months ${c.ids[i]}'s capital = ${money(a)} ${op} ${sm(f)} × ${money(a)} = ${money(b)}`,
          `${at} महीने बाद ${c.ids[i]} की पूंजी = ${money(a)} ${op} ${sm(f)} × ${money(a)} = ${money(b)}`,
          `${at} ਮਹੀਨੇ ਬਾਅਦ ${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${money(a)} ${op} ${sm(f)} × ${money(a)} = ${money(b)}`));
      } else {
        const op = up ? "+" : "−";
        bits.push(c.t(`after ${at} months ${c.ids[i]}'s capital = ${money(a)} ${op} ${money(abs(diff))} = ${money(b)}`,
          `${at} महीने बाद ${c.ids[i]} की पूंजी = ${money(a)} ${op} ${money(abs(diff))} = ${money(b)}`,
          `${at} ਮਹੀਨੇ ਬਾਅਦ ${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${money(a)} ${op} ${money(abs(diff))} = ${money(b)}`));
      }
    }
  });
  if (bits.length === 0) return null;
  const body = bits.join("; ");
  return c.t(`${capFirst(body)}.`, `${body}।`, `${body}।`);
}

/* ---------------------------------------------------------------------------------------- */
/* builders                                                                                  */

const lossOrProfit = (c: Ctx): "profit" | "loss" => (neg(c.G) ? "loss" : "profit");

/** forward: ratio */
const ratioOnly = (timeline: boolean, lead?: (c: Ctx) => string | null): Builder => (c) =>
  done(c, [lead?.(c) ?? null, ...ratioBlock(c, timeline)], [...c.ratio]);

/** forward: one partner's distributed share or total receipt */
const forwardShare = (timeline: boolean, lead?: (c: Ctx) => string | null): Builder => (c) => {
  const i = c.target;
  if (i < 0) return null;
  const label = lossOrProfit(c);
  if (c.rv.relationStatement === undefined) need(c, c.G);
  const pool = poolLine(c);
  const fin = finalLine(c, i);
  if (!fin) return null;
  const lines = [lead?.(c) ?? null, pool, ...ratioBlock(c, timeline, label), shareLine(c, i, c.sol.pool.distributablePool, label)];
  if (lines.filter(Boolean).length > 4) return null;
  const wantsTotal = fin.line !== "" && c.ans.kind === "RATIONAL" && equalRational(c.ans.exact, fin.value) &&
    !equalRational(c.ans.exact, shareOf(c, i, c.sol.pool.distributablePool));
  if (wantsTotal) {
    if (lines.filter(Boolean).length > 3) {
      // fold the share into the total line to stay within five lines
      lines.pop();
    }
    return done(c, [...lines, fin.line], fin.value);
  }
  return done(c, lines, abs(shareOf(c, i, c.sol.pool.distributablePool)));
};

/** difference between the shares of partners a and b */
const difference = (timeline: boolean, receipts = false): Builder => (c) => {
  const [a, b] = [0, 1];
  need(c, c.G);
  const pool = poolLine(c);
  const lines = [pool, ...ratioBlock(c, timeline)];
  if (!receipts) {
    const d = c.ratio[a]! > c.ratio[b]! ? c.ratio[a]! - c.ratio[b]! : c.ratio[b]! - c.ratio[a]!;
    const v = mul(c.sol.pool.distributablePool, R(d, c.sum));
    lines.push(c.t(
      `Difference = (${c.ratio[a]} − ${c.ratio[b]}) parts = ${frac(d, c.sum)} × ${money(c.sol.pool.distributablePool)} = ${money(v)}.`.replace(`(${c.ratio[a]} − ${c.ratio[b]})`, c.ratio[a]! >= c.ratio[b]! ? `(${c.ratio[a]} − ${c.ratio[b]})` : `(${c.ratio[b]} − ${c.ratio[a]})`),
      `अंतर = (${c.ratio[a]! >= c.ratio[b]! ? `${c.ratio[a]} − ${c.ratio[b]}` : `${c.ratio[b]} − ${c.ratio[a]}`}) भाग = ${frac(d, c.sum)} × ${money(c.sol.pool.distributablePool)} = ${money(v)}।`,
      `ਫ਼ਰਕ = (${c.ratio[a]! >= c.ratio[b]! ? `${c.ratio[a]} − ${c.ratio[b]}` : `${c.ratio[b]} − ${c.ratio[a]}`}) ਭਾਗ = ${frac(d, c.sum)} × ${money(c.sol.pool.distributablePool)} = ${money(v)}।`,
    ));
    return done(c, lines, v);
  }
  const fa = finalLine(c, a), fb = finalLine(c, b);
  if (!fa || !fb) return null;
  const sa = shareOf(c, a, c.sol.pool.distributablePool), sb = shareOf(c, b, c.sol.pool.distributablePool);
  const ra = sumRationals([...allocationsTo(c, a), sa]), rb = sumRationals([...allocationsTo(c, b), sb]);
  const v = abs(sub(ra, rb));
  const recText = (i: number, s: Rational, r: Rational) => {
    const parts = [...allocationsTo(c, i), s];
    return parts.length === 1 ? `${c.ids[i]} = ${money(r)}` : `${c.ids[i]} = ${parts.map(money).join(" + ")} = ${money(r)}`;
  };
  const shares = `${recText(a, sa, ra)}, ${recText(b, sb, rb)}`;
  const hi = compareRational(ra, rb) >= 0 ? `${money(ra)} − ${money(rb)}` : `${money(rb)} − ${money(ra)}`;
  lines.push(c.t(`Final receipts: ${shares}. Difference = ${hi} = ${money(v)}.`,
    `अंतिम प्राप्तियाँ: ${shares}। अंतर = ${hi} = ${money(v)}।`,
    `ਅੰਤਿਮ ਪ੍ਰਾਪਤੀਆਂ: ${shares}। ਫ਼ਰਕ = ${hi} = ${money(v)}।`));
  return done(c, lines, v);
};

/** total profit from the target's known share */
const totalFromShare = (timeline: boolean): Builder => (c) => {
  const i = c.target;
  if (i < 0) return null;
  const known = c.sol.distributedShares[c.ids[i]!];
  if (!known) return null;
  const { line, one } = partsLine(c, i, known);
  const tot = totalFromPartsLine(c, one);
  return done(c, [...ratioBlock(c, timeline), line, tot.line], tot.v);
};

/** total profit from a stated share difference between partners 0 and 1 */
const totalFromDifference = (timeline: boolean): Builder => (c) => {
  const d = c.ratio[0]! > c.ratio[1]! ? c.ratio[0]! - c.ratio[1]! : c.ratio[1]! - c.ratio[0]!;
  if (d === 0n) return null;
  const known = abs(sub(c.sol.distributedShares[c.ids[0]!]!, c.sol.distributedShares[c.ids[1]!]!));
  const { line, one } = partsLine(c, 0, known, "diff", d);
  const tot = totalFromPartsLine(c, one);
  return done(c, [...ratioBlock(c, timeline), line, tot.line], tot.v);
};

/** reverse with a reference partner and the stated ratio parts */
function stateRatioWeights(c: Ctx, ref: number, unk: number) {
  const refW = weightOf(c.P[ref]!);
  return requiredWeightLine(c, ref, unk, R(c.ratio[ref]!), R(c.ratio[unk]!), refW);
}

/** shares → ratio of shares (for reverse questions that state shares instead of a ratio) */
function sharesRatioLine(c: Ctx, a: number, b: number, sa: Rational, sb: Rational, prefix?: string): { line: string; ra: Rational; rb: Rational } {
  const r = normalizeRatio([sa, sb]);
  const body = `${money(sa)} : ${money(sb)} = ${r.join(":")}`;
  const pre = prefix ?? "";
  return {
    ra: R(r[0]!),
    rb: R(r[1]!),
    line: c.t(`${pre}Shares ${c.ids[a]} : ${c.ids[b]} = ${body}.`, `${pre}हिस्से ${c.ids[a]} : ${c.ids[b]} = ${body}।`, `${pre}ਹਿੱਸੇ ${c.ids[a]} : ${c.ids[b]} = ${body}।`),
  };
}

function other(i: number): number {
  return i === 0 ? 1 : 0;
}

/** first index of a partner that matches */
function find(c: Ctx, pred: (partner: Partner, i: number) => boolean): number {
  return c.P.findIndex(pred);
}
const lateJoiner = (c: Ctx) => find(c, (p) => compareRational(p.capitalSegments[0]!.start, ZERO) > 0);
const earlyLeaver = (c: Ctx) => find(c, (p) => p.capitalSegments.length === 1 && compareRational(p.capitalSegments[0]!.end, c.T) < 0 && equalRational(p.capitalSegments[0]!.start, ZERO));
const changer = (c: Ctx) => find(c, (p) => p.capitalSegments.length > 1);

const B: Record<string, Builder> = {
  /* ---- CP-001: equal periods ---- */
  findProfitRatioFromCapitals: (c) => {
    if (!sameTime(c)) return null;
    const capitals = c.P.map((_, i) => capOf(c, i));
    const { g, ratio } = ratioText(capitals);
    if (!g) return ratioOnly(false)(c);
    const division = capitals.map(v => `(${money(v)} ÷ ${fmtInt(g)})`).join(" : ");
    return done(c, [
      c.t("Both partners invested for the same time, so they share the profit in the ratio of their investments.",
        "दोनों ने बराबर समय के लिए पैसे लगाए, इसलिए लाभ उनकी पूंजी के अनुपात में बँटेगा।",
        "ਦੋਵਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਪੈਸੇ ਲਾਏ, ਇਸ ਲਈ ਮੁਨਾਫ਼ਾ ਉਨ੍ਹਾਂ ਦੀ ਪੂੰਜੀ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਵੇਗਾ।"),
      c.t(`Divide both amounts by ${fmtInt(g)} to simplify the ratio.`,
        `अनुपात सरल करने के लिए दोनों रकमों को ${fmtInt(g)} से भाग दें।`,
        `ਅਨੁਪਾਤ ਸਰਲ ਕਰਨ ਲਈ ਦੋਵਾਂ ਰਕਮਾਂ ਨੂੰ ${fmtInt(g)} ਨਾਲ ਵੰਡੋ।`),
      `${division} = ${ratio.join(":")}`,
    ], ratio);
  },
  findPartnerShareFromTotalProfitAndCapitals: forwardShare(false),
  findTotalProfitFromPartnerShareAndCapitals: totalFromShare(false),
  findProfitDifferenceFromTotalProfitAndCapitals: difference(false),
  findTotalProfitFromShareDifferenceAndCapitals: (c) => {
    if (c.p.state.allocations.length === 0) return totalFromDifference(false)(c);
    // part shared equally, part by capital: only the capital part makes a difference
    const eq = Number(c.rv.equalSplitPercent), cp = Number(c.rv.capitalSplitPercent);
    if (!Number.isFinite(eq) || !Number.isFinite(cp)) return null;
    const d = c.ratio[0]! > c.ratio[1]! ? c.ratio[0]! - c.ratio[1]! : c.ratio[1]! - c.ratio[0]!;
    const fa = finalLine(c, 0), fb = finalLine(c, 1);
    if (!fa || !fb) return null;
    const diff = need(c, abs(sub(fa.value, fb.value)));
    const capPart = mul(diff, R(c.sum, d));
    const total = div(mul(capPart, H), R(cp));
    return done(c, [
      c.t(`The ${eq}% shared equally gives both the same amount, so the difference ${money(diff)} comes only from the ${cp}% shared by capital.`,
        `बराबर बाँटा गया ${eq}% दोनों को समान राशि देता है, इसलिए अंतर ${money(diff)} केवल पूंजी के अनुपात में बँटे ${cp}% से आता है।`,
        `ਬਰਾਬਰ ਵੰਡਿਆ ${eq}% ਦੋਹਾਂ ਨੂੰ ਇੱਕੋ ਰਕਮ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਕ ${money(diff)} ਸਿਰਫ਼ ਪੂੰਜੀ ਅਨੁਸਾਰ ਵੰਡੇ ${cp}% ਤੋਂ ਆਉਂਦਾ ਹੈ।`),
      sameTimeLine(c),
      c.t(`${d} ${d === 1n ? "part" : "parts"} of ${c.sum} = ${money(diff)}, so the capital part = ${money(diff)} × ${c.sum}/${d} = ${money(capPart)}.`,
        `${c.sum} में से ${d} भाग = ${money(diff)}, इसलिए पूंजी वाला भाग = ${money(diff)} × ${c.sum}/${d} = ${money(capPart)}।`,
        `${c.sum} ਵਿੱਚੋਂ ${d} ਭਾਗ = ${money(diff)}, ਇਸ ਲਈ ਪੂੰਜੀ ਵਾਲਾ ਹਿੱਸਾ = ${money(diff)} × ${c.sum}/${d} = ${money(capPart)}।`),
      c.t(`This is ${cp}% of the profit, so total profit = ${money(capPart)} × 100/${cp} = ${money(total)}.`,
        `यह लाभ का ${cp}% है, इसलिए कुल लाभ = ${money(capPart)} × 100/${cp} = ${money(total)}।`,
        `ਇਹ ਮੁਨਾਫ਼ੇ ਦਾ ${cp}% ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ਮੁਨਾਫ਼ਾ = ${money(capPart)} × 100/${cp} = ${money(total)}।`),
    ], total);
  },
  findUnknownCapitalFromProfitRatio: (c) => {
    const i = c.target, k = other(i);
    if (i < 0 || !sameTime(c)) return null;
    const ck = need(c, capOf(c, k));
    const v = mul(ck, R(c.ratio[i]!, c.ratio[k]!));
    return done(c, [
      c.t(`Both invested for the same period. Their investments are therefore in the same ratio as their profit shares: ${c.ids[i]} : ${c.ids[k]} = ${c.ratio[i]} : ${c.ratio[k]}.`,
        `समय बराबर होने पर पूंजी अनुपात = लाभ अनुपात, इसलिए ${c.ids[i]} : ${c.ids[k]} = ${c.ratio[i]} : ${c.ratio[k]}।`,
        `ਸਮਾਂ ਬਰਾਬਰ ਹੋਣ ਤੇ ਪੂੰਜੀ ਅਨੁਪਾਤ = ਮੁਨਾਫ਼ਾ ਅਨੁਪਾਤ, ਇਸ ਲਈ ${c.ids[i]} : ${c.ids[k]} = ${c.ratio[i]} : ${c.ratio[k]}।`),
      c.t(`${c.ids[i]}'s capital = ${money(ck)} × ${c.ratio[i]}/${c.ratio[k]} = ${money(v)}.`,
        `${c.ids[i]} की पूंजी = ${money(ck)} × ${c.ratio[i]}/${c.ratio[k]} = ${money(v)}।`,
        `${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${money(ck)} × ${c.ratio[i]}/${c.ratio[k]} = ${money(v)}।`),
    ], v);
  },
  findOtherPartnerShareFromKnownShareAndCapitals: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const known = c.sol.distributedShares[c.ids[k]!]!;
    const { line, one } = partsLine(c, k, known);
    const v = mul(one, R(c.ratio[i]!));
    return done(c, [...ratioBlock(c, false), line, c.t(`${c.ids[i]}'s share = ${c.ratio[i]} × ${money(one)} = ${money(v)}.`,
      `${c.ids[i]} का हिस्सा = ${c.ratio[i]} × ${money(one)} = ${money(v)}।`,
      `${c.ids[i]} ਦਾ ਹਿੱਸਾ = ${c.ratio[i]} × ${money(one)} = ${money(v)}।`)], v);
  },
  findCapitalRatioFromProfitShares: (c) => {
    if (!sameTime(c)) return null;
    const s = c.ids.map((id) => need(c, c.sol.distributedShares[id]!));
    const r = normalizeRatio(s);
    return done(c, [
      c.t("Both partners invested for the same period. Their investments are in the same ratio as their profits. Reduce the two amounts to their simplest ratio.",
        "दोनों ने बराबर समय के लिए पैसे लगाए। इसलिए दोनों के लाभ का अनुपात ही उनकी पूंजी का अनुपात है। इसे सरल करें।",
        "ਦੋਵਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਪੈਸੇ ਲਾਏ। ਇਸ ਲਈ ਦੋਵਾਂ ਦੇ ਮੁਨਾਫ਼ੇ ਦਾ ਅਨੁਪਾਤ ਹੀ ਉਨ੍ਹਾਂ ਦੀ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ਹੈ। ਇਸ ਨੂੰ ਸਰਲ ਕਰੋ।"),
      c.t(`Capital ratio = ${s.map(money).join(" : ")} = ${r.join(":")}.`, `पूंजी अनुपात = ${s.map(money).join(" : ")} = ${r.join(":")}।`, `ਪੂੰਜੀ ਅਨੁਪਾਤ = ${s.map(money).join(" : ")} = ${r.join(":")}।`),
    ], r);
  },
  findLossShareFromCapitals: forwardShare(false),
  findIndividualCapitalsFromTotalCapitalAndProfitRatio: (c) => {
    const i = c.target;
    if (i < 0 || !sameTime(c)) return null;
    const total = sumRationals(c.P.map((_, j) => capOf(c, j)));
    const v = mul(total, R(c.ratio[i]!, c.sum));
    return done(c, [
      c.t(`With equal investment periods, the capital ratio is the profit ratio, ${c.ratio.join(":")}. Divide the total capital into ${c.ratio.join(" + ")} = ${c.sum} parts.`,
        `समय बराबर है, इसलिए पूंजी का अनुपात भी ${c.ratio.join(":")} है। कुल पूंजी के ${c.ratio.join(" + ")} = ${c.sum} बराबर भाग करें।`,
        `ਸਮਾਂ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਪੂੰਜੀ ਦਾ ਅਨੁਪਾਤ ਵੀ ${c.ratio.join(":")} ਹੈ। ਕੁੱਲ ਪੂੰਜੀ ਦੇ ${c.ratio.join(" + ")} = ${c.sum} ਬਰਾਬਰ ਹਿੱਸੇ ਕਰੋ।`),
      c.t(`${c.ids[i]}'s capital = ${frac(c.ratio[i]!, c.sum)} × ${money(total)} = ${money(v)}.`,
        `${c.ids[i]} की पूंजी = ${frac(c.ratio[i]!, c.sum)} × ${money(total)} = ${money(v)}।`,
        `${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${frac(c.ratio[i]!, c.sum)} × ${money(total)} = ${money(v)}।`),
    ], v);
  },
  findUnknownCapitalFromPartnerShares: (c) => {
    const i = c.target, k = other(i);
    if (i < 0 || !sameTime(c)) return null;
    const si = need(c, c.sol.distributedShares[c.ids[i]!]!), sk = need(c, c.sol.distributedShares[c.ids[k]!]!);
    const r = sharesRatioLine(c, i, k, si, sk);
    const ck = capOf(c, k);
    const v = mul(ck, div(r.ra, r.rb));
    return done(c, [
      c.t(`For the same time, capital ratio = share ratio.`, `समय बराबर होने पर पूंजी अनुपात = हिस्सों का अनुपात।`, `ਸਮਾਂ ਬਰਾਬਰ ਹੋਣ ਤੇ ਪੂੰਜੀ ਅਨੁਪਾਤ = ਹਿੱਸਿਆਂ ਦਾ ਅਨੁਪਾਤ।`),
      r.line,
      c.t(`${c.ids[i]}'s capital = ${money(ck)} × ${sm(r.ra)}/${sm(r.rb)} = ${money(v)}.`,
        `${c.ids[i]} की पूंजी = ${money(ck)} × ${sm(r.ra)}/${sm(r.rb)} = ${money(v)}।`,
        `${c.ids[i]} ਦੀ ਪੂੰਜੀ = ${money(ck)} × ${sm(r.ra)}/${sm(r.rb)} = ${money(v)}।`),
    ], v);
  },

  /* ---- CP-002: capital × time ---- */
  findProfitRatioFromCapitalAndDuration: ratioOnly(false),
  findPartnerShareFromTotalProfitCapitalDuration: forwardShare(false),
  findUnknownCapitalFromShareRatioAndDurations: (c) => {
    const i = c.p.targetUnknown ? 0 : c.target, k = other(i);
    if (i < 0) return null;
    const req = stateRatioWeights(c, k, i);
    const cap = capitalFromWeight(c, i, req.w, dur(c.P[i]!.capitalSegments[0]!));
    return done(c, [refWeightLine(c, k, false), req.line, cap.line], cap.v);
  },
  findUnknownDurationFromShareRatioAndCapitals: (c) => {
    const i = c.p.targetUnknown ? 0 : c.target, k = other(i);
    if (i < 0) return null;
    const req = stateRatioWeights(c, k, i);
    const m = monthsFromWeight(c, i, req.w, capOf(c, i));
    return done(c, [refWeightLine(c, k, false), req.line, m.line], m.v);
  },
  findCapitalRatioFromProfitRatioAndTimeRatio: (c) => perUnitRatio(c, "capital"),
  findTimeRatioFromProfitRatioAndCapitalRatio: (c) => perUnitRatio(c, "time"),
  findCapitalRatioFromPartnerShareRelations: (c) => perUnitRatio(c, "capital"),
  findDurationRatioFromPartnerShareRelations: (c) => perUnitRatio(c, "time"),
  findTotalProfitFromShareDifferenceAndWeights: totalFromDifference(false),
  findTotalProfitFromPartnerShareCapitalDuration: totalFromShare(false),
  findCapitalForEqualProfitGivenDurations: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const refW = weightOf(c.P[k]!);
    const cap = capitalFromWeight(c, i, refW, dur(c.P[i]!.capitalSegments[0]!));
    return done(c, [refWeightLine(c, k, false), equalProfitLine(c, k, i, refW), cap.line], cap.v);
  },
  findDurationForEqualProfitGivenCapitals: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const refW = weightOf(c.P[k]!);
    const m = monthsFromWeight(c, i, refW, capOf(c, i));
    return done(c, [refWeightLine(c, k, false), equalProfitLine(c, k, i, refW), m.line], m.v);
  },
  findProfitDifferenceFromCapitalDurationWeights: difference(false),
  findMissingPartnerShareFromKnownShareAndWeights: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const known = c.sol.distributedShares[c.ids[k]!]!;
    const { line, one } = partsLine(c, k, known);
    const v = mul(one, R(c.ratio[i]!));
    return done(c, [...ratioBlock(c, false), line, c.t(`${c.ids[i]}'s share = ${c.ratio[i]} × ${money(one)} = ${money(v)}.`,
      `${c.ids[i]} का हिस्सा = ${c.ratio[i]} × ${money(one)} = ${money(v)}।`,
      `${c.ids[i]} ਦਾ ਹਿੱਸਾ = ${c.ratio[i]} × ${money(one)} = ${money(v)}।`)], v);
  },

  /* ---- CP-003: joining and leaving ---- */
  findProfitRatioWhenPartnerJoinsLater: ratioOnly(true, activityLead),
  findShareWhenPartnerLeavesEarly: forwardShare(true, activityLead),
  findUnknownJoinTimeFromProfitRatio: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const req = stateRatioWeights(c, k, j);
    const m = monthsFromWeight(c, j, req.w, capOf(c, j));
    const jt = joinFromActive(c, m.v);
    return done(c, [refWeightLine(c, k, true), req.line, m.line, jt.line], jt.v);
  },
  findProfitRatioWithMultipleStaggeredJoins: ratioOnly(true),
  findProfitRatioWithJoinAndLeaveEvents: ratioOnly(true, activityLead),
  findUnknownLeaveTimeFromProfitRatio: (c) => {
    const l = earlyLeaver(c), k = other(l);
    if (l < 0 || c.P.length !== 2) return null;
    const req = stateRatioWeights(c, k, l);
    const m = monthsFromWeight(c, l, req.w, capOf(c, l));
    return done(c, [refWeightLine(c, k, true), req.line, m.line, leftAfter(c, l, m.v)], m.v);
  },
  findUnknownCapitalOfLateJoiningPartner: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const req = stateRatioWeights(c, k, j);
    const seg = c.P[j]!.capitalSegments[0]!;
    const cap = capitalFromWeight(c, j, req.w, dur(seg), `(${sm(seg.end)} − ${sm(seg.start)})`);
    return done(c, [refWeightLine(c, k, true), req.line, cap.line], cap.v);
  },
  findProfitRatioWhenPartnerLeavesEarly: ratioOnly(true, activityLead),
  findShareWhenPartnerJoinsLater: forwardShare(true, activityLead),
  findUnknownCapitalOfEarlyLeavingPartner: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const req = stateRatioWeights(c, k, i);
    const cap = capitalFromWeight(c, i, req.w, dur(c.P[i]!.capitalSegments[0]!));
    return done(c, [refWeightLine(c, k, true), req.line, cap.line], cap.v);
  },
  findTotalProfitFromStaggeredPartnerShare: totalFromShare(true),
  findUnknownLeaveTimeFromPartnerShare: (c) => {
    const l = c.target, k = other(l);
    if (l < 0) return null;
    const sl = need(c, c.sol.distributedShares[c.ids[l]!]!); need(c, c.G);
    const sk = sub(c.G, sl);
    const r = sharesRatioLine(c, k, l, sk, sl, c.t(`${c.ids[k]} gets ${money(c.G)} − ${money(sl)} = ${money(sk)}. `, `${c.ids[k]} को ${money(c.G)} − ${money(sl)} = ${money(sk)} मिले। `, `${c.ids[k]} ਨੂੰ ${money(c.G)} − ${money(sl)} = ${money(sk)} ਮਿਲੇ। `));
    const req = requiredWeightLine(c, k, l, r.ra, r.rb, weightOf(c.P[k]!));
    const m = monthsFromWeight(c, l, req.w, capOf(c, l));
    return done(c, [r.line, refWeightLine(c, k, true), req.line, m.line], m.v);
  },
  findJoinTimeForEqualProfitShares: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const refW = weightOf(c.P[k]!);
    const m = monthsFromWeight(c, j, refW, capOf(c, j));
    const jt = joinFromActive(c, m.v);
    return done(c, [refWeightLine(c, k, true), equalProfitLine(c, k, j, refW), m.line, jt.line], jt.v);
  },
  findLeaveTimeForEqualProfitShares: (c) => {
    const l = earlyLeaver(c), k = other(l);
    if (l < 0 || c.P.length !== 2) return null;
    const refW = weightOf(c.P[k]!);
    const m = monthsFromWeight(c, l, refW, capOf(c, l));
    return done(c, [refWeightLine(c, k, true), equalProfitLine(c, k, l, refW), m.line, leftAfter(c, l, m.v)], m.v);
  },
  findShareDifferenceWithStaggeredParticipation: difference(true),

  /* ---- CP-004: capital changes ---- */
  findProfitRatioAfterCapitalAddition: ratioOnly(true, (c) => changeLead(c, "auto")),
  findShareAfterCapitalWithdrawal: forwardShare(true, (c) => changeLead(c, "auto")),
  findUnknownAddedCapitalFromProfitRatio: (c) => addedOrWithdrawn(c, "add"),
  findEventTimeForEqualProfitShares: (c) => {
    const i = changer(c), k = other(i);
    if (i < 0 || c.P.length !== 2) return null;
    const refW = weightOf(c.P[k]!);
    const x = changeTimeLine(c, i, refW);
    if (!x) return null;
    return done(c, [refWeightLine(c, k, true), equalProfitLine(c, k, i, refW), x.line], x.v);
  },
  findProfitRatioAfterPercentageCapitalIncrease: ratioOnly(true, (c) => changeLead(c, "percent")),
  findProfitRatioWithChangesForMultiplePartners: ratioOnly(true, (c) => changeLead(c, "percent")),
  findProfitRatioWithMultipleChangesForOnePartner: ratioOnly(true),
  findUnknownCapitalChangeTimeFromProfitRatio: (c) => {
    const i = changer(c), k = other(i);
    if (i < 0 || c.P.length !== 2) return null;
    const req = stateRatioWeights(c, k, i);
    const x = changeTimeLine(c, i, req.w);
    if (!x) return null;
    return done(c, [refWeightLine(c, k, true), req.line, x.line], x.v);
  },
  findUnknownPercentageCapitalChange: (c) => {
    const i = changer(c), k = other(i);
    if (i < 0 || c.P.length !== 2) return null;
    const segs = c.P[i]!.capitalSegments;
    if (segs.length !== 2) return null;
    const req = stateRatioWeights(c, k, i);
    const c1 = segs[0]!.capital, m1 = dur(segs[0]!), m2 = dur(segs[1]!);
    const c2 = div(sub(req.w, mul(c1, m1)), m2);
    const pct = mul(div(sub(c2, c1), c1), H);
    return done(c, [
      refWeightLine(c, k, true),
      req.line,
      c.t(`New capital = (${num(req.w)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(c2)}.`,
        `नई पूंजी = (${num(req.w)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(c2)}।`,
        `ਨਵੀਂ ਪੂੰਜੀ = (${num(req.w)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(c2)}।`),
      c.t(`Increase = (${money(c2)} − ${money(c1)}) ÷ ${money(c1)} × 100 = ${sm(pct)}%.`,
        `वृद्धि = (${money(c2)} − ${money(c1)}) ÷ ${money(c1)} × 100 = ${sm(pct)}%।`,
        `ਵਾਧਾ = (${money(c2)} − ${money(c1)}) ÷ ${money(c1)} × 100 = ${sm(pct)}%।`),
    ], pct);
  },
  findInitialCapitalFromFinalShareAndChangeHistory: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const segs = c.P[i]!.capitalSegments;
    if (segs.length !== 2) return null;
    const si = need(c, c.sol.distributedShares[c.ids[i]!]!); need(c, c.G);
    const sk = sub(c.G, si);
    const r = sharesRatioLine(c, i, k, si, sk, c.t(`${c.ids[k]} gets ${money(c.G)} − ${money(si)} = ${money(sk)}. `, `${c.ids[k]} को ${money(c.G)} − ${money(si)} = ${money(sk)} मिले। `, `${c.ids[k]} ਨੂੰ ${money(c.G)} − ${money(si)} = ${money(sk)} ਮਿਲੇ। `));
    const req = requiredWeightLine(c, k, i, r.rb, r.ra, weightOf(c.P[k]!));
    const added = sub(segs[1]!.capital, segs[0]!.capital);
    const m2 = dur(segs[1]!);
    const T = segs[1]!.end;
    const v = div(sub(req.w, mul(added, m2)), T);
    return done(c, [
      r.line,
      refWeightLine(c, k, true),
      req.line,
      c.t(`Let the starting capital be x: x × ${sm(T)} + ${money(added)} × ${sm(m2)} = ${num(req.w)}, so x = (${num(req.w)} − ${num(mul(added, m2))}) ÷ ${sm(T)} = ${money(v)}.`,
        `मान लें शुरुआती पूंजी x है: x × ${sm(T)} + ${money(added)} × ${sm(m2)} = ${num(req.w)}, इसलिए x = (${num(req.w)} − ${num(mul(added, m2))}) ÷ ${sm(T)} = ${money(v)}।`,
        `ਮੰਨੋ ਸ਼ੁਰੂਆਤੀ ਪੂੰਜੀ x ਹੈ: x × ${sm(T)} + ${money(added)} × ${sm(m2)} = ${num(req.w)}, ਇਸ ਲਈ x = (${num(req.w)} − ${num(mul(added, m2))}) ÷ ${sm(T)} = ${money(v)}।`),
    ], v);
  },
  findUnknownWithdrawnCapitalFromProfitRatio: (c) => addedOrWithdrawn(c, "withdraw"),
  findProfitRatioAfterPercentageCapitalDecrease: ratioOnly(true, (c) => changeLead(c, "percent")),
  findProfitRatioAfterFractionalCapitalChange: ratioOnly(true, (c) => changeLead(c, "fraction")),
  findUnknownCapitalChangeTimeFromPartnerShare: (c) => {
    const i = changer(c), k = other(i);
    if (i < 0 || c.P.length !== 2) return null;
    const si = need(c, c.sol.distributedShares[c.ids[i]!]!); need(c, c.G);
    const sk = sub(c.G, si);
    const r = sharesRatioLine(c, i, k, si, sk, c.t(`${c.ids[k]} gets ${money(c.G)} − ${money(si)} = ${money(sk)}. `, `${c.ids[k]} को ${money(c.G)} − ${money(si)} = ${money(sk)} मिले। `, `${c.ids[k]} ਨੂੰ ${money(c.G)} − ${money(si)} = ${money(sk)} ਮਿਲੇ। `));
    const req = requiredWeightLine(c, k, i, r.rb, r.ra, weightOf(c.P[k]!));
    const x = changeTimeLine(c, i, req.w);
    if (!x) return null;
    return done(c, [r.line, refWeightLine(c, k, true), req.line, x.line], x.v);
  },
  findProfitRatioAfterCapitalWithdrawal: ratioOnly(true, (c) => changeLead(c, "withdraw")),
  findShareAfterCapitalAddition: forwardShare(true, (c) => changeLead(c, "add")),
  findCapitalChangeForEqualProfitShares: (c) => {
    const i = changer(c), k = other(i);
    if (i < 0 || c.P.length !== 2) return null;
    const segs = c.P[i]!.capitalSegments;
    if (segs.length !== 2) return null;
    const refW = weightOf(c.P[k]!);
    const c1 = segs[0]!.capital, m1 = dur(segs[0]!), m2 = dur(segs[1]!);
    const v = div(sub(refW, mul(c1, m1)), m2);
    return done(c, [
      refWeightLine(c, k, true),
      equalProfitLine(c, k, i, refW),
      c.t(`New capital = (${num(refW)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(v)}.`,
        `नई पूंजी = (${num(refW)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(v)}।`,
        `ਨਵੀਂ ਪੂੰਜੀ = (${num(refW)} − ${money(c1)} × ${sm(m1)}) ÷ ${sm(m2)} = ${money(v)}।`),
    ], v);
  },
  compareEffectiveCapitalsAfterDifferentChanges: (c) =>
    done(c, [weightsLine(c, true), c.t(`Effective capital ratio = ${ratioText(c.W).text}.`, `प्रभावी पूंजी अनुपात = ${ratioText(c.W).text}।`, `ਪ੍ਰਭਾਵੀ ਪੂੰਜੀ ਅਨੁਪਾਤ = ${ratioText(c.W).text}।`)], [...c.ratio]),

  /* ---- CP-005: three or more partners ---- */
  findThreePartnerProfitRatio: ratioOnly(false),
  findMultiPartnerSharesFromTotalProfit: (c) => {
    if (c.rv.relationStatement !== undefined) return relationShare(c);
    if (c.rv.capitalFractionA !== undefined) return fractionShare(c);
    return forwardShare(false)(c);
  },
  findUnknownCapitalInThreePartnerSystem: (c) => {
    const u = c.P.length - 1;
    const req = stateRatioWeights(c, 0, u);
    const cap = capitalFromWeight(c, u, req.w, dur(c.P[u]!.capitalSegments[0]!));
    return done(c, [refWeightLine(c, 0, false), req.line, cap.line], cap.v);
  },
  findTotalProfitFromOnePartnerShareInMultiPartnerSystem: totalFromShare(false),
  findSharesFromCapitalMultiplesAndDurations: forwardShare(false, (c) => multiplesLead(c, "capital")),
  findFourPartnerProfitRatio: ratioOnly(false),
  findUnknownDurationInThreePartnerSystem: (c) => {
    const u = c.P.length - 1;
    const req = stateRatioWeights(c, 0, u);
    const m = monthsFromWeight(c, u, req.w, capOf(c, u));
    return done(c, [refWeightLine(c, 0, false), req.line, m.line], m.v);
  },
  findTotalProfitFromDifferenceBetweenTwoShares: totalFromDifference(false),
  findSharesFromTimeMultiplesAndCapitals: forwardShare(false, (c) => multiplesLead(c, "time")),
  findPartnerShareWhenOneWeightIsSumOfOthers: (c) => {
    const i = c.target;
    if (i !== 2 || c.P.length !== 3) return null;
    if (!equalRational(c.W[2]!, add(c.W[0]!, c.W[1]!))) return null;
    const v = div(c.G, R(2));
    return done(c, [
      weightsLine(c, false),
      c.t(`${c.ids[2]}'s ${num(c.W[2]!)} = ${num(c.W[0]!)} + ${num(c.W[1]!)}, so ${c.ids[2]} owns half of the total capital × months.`,
        `${c.ids[2]} का ${num(c.W[2]!)} = ${num(c.W[0]!)} + ${num(c.W[1]!)}, इसलिए ${c.ids[2]} के पास कुल पूंजी × महीने का आधा है।`,
        `${c.ids[2]} ਦਾ ${num(c.W[2]!)} = ${num(c.W[0]!)} + ${num(c.W[1]!)}, ਇਸ ਲਈ ${c.ids[2]} ਕੋਲ ਕੁੱਲ ਪੂੰਜੀ × ਮਹੀਨਿਆਂ ਦਾ ਅੱਧਾ ਹੈ।`),
      c.t(`${c.ids[2]}'s share = 1/2 × ${money(c.G)} = ${money(v)}.`, `${c.ids[2]} का हिस्सा = 1/2 × ${money(c.G)} = ${money(v)}।`, `${c.ids[2]} ਦਾ ਹਿੱਸਾ = 1/2 × ${money(c.G)} = ${money(v)}।`),
    ], v);
  },
  findUnknownCapitalFromEqualShareConditionInMultiPartnerSystem: (c) => {
    const u = c.P.length - 1;
    const refW = weightOf(c.P[0]!);
    const cap = capitalFromWeight(c, u, refW, dur(c.P[u]!.capitalSegments[0]!));
    return done(c, [weightsLine(c, false, c.P.slice(0, u).map((_, i) => i)), equalProfitLine(c, 0, u, refW), cap.line], cap.v);
  },
  findUnknownDurationFromEqualShareConditionInMultiPartnerSystem: (c) => {
    const u = c.P.length - 1;
    const refW = weightOf(c.P[0]!);
    const m = monthsFromWeight(c, u, refW, capOf(c, u));
    return done(c, [weightsLine(c, false, c.P.slice(0, u).map((_, i) => i)), equalProfitLine(c, 0, u, refW), m.line], m.v);
  },
  findProfitRatioAfterNewPartnerAcquiresShare: (c) => newPartner(c),

  /* ---- CP-006: salary, commission and deductions ---- */
  findActivePartnerTotalReceiptWithFixedSalary: forwardShare(false),
  findOtherPartnerShareWithPercentCommission: forwardShare(false),
  findSharesAfterCharityDeduction: forwardShare(false),
  findUnknownSalaryFromFinalPartnerReceipts: (c) => {
    const i = c.target;
    if (i < 0 || !sameTime(c)) return null;
    const fin = finalLine(c, i);
    if (!fin) return null;
    const F = need(c, fin.value); need(c, c.G);
    const f = R(c.ratio[i]!, c.sum);
    const part = mul(f, c.G);
    const rest = sub(ONE, f);
    const s = div(sub(F, part), rest);
    return done(c, [
      sameTimeLine(c),
      c.t(`Let the salary be s. ${c.ids[i]} gets s + ${sm(f)} × (${money(c.G)} − s) = ${money(F)}.`,
        `मान लें वेतन s है। ${c.ids[i]} को s + ${sm(f)} × (${money(c.G)} − s) = ${money(F)} मिलते हैं।`,
        `ਮੰਨੋ ਤਨਖਾਹ s ਹੈ। ${c.ids[i]} ਨੂੰ s + ${sm(f)} × (${money(c.G)} − s) = ${money(F)} ਮਿਲਦੇ ਹਨ।`),
      c.t(`So ${sm(rest)} × s = ${money(F)} − ${money(part)} = ${money(sub(F, part))}, and s = ${money(s)}.`,
        `इसलिए ${sm(rest)} × s = ${money(F)} − ${money(part)} = ${money(sub(F, part))}, और s = ${money(s)}।`,
        `ਇਸ ਲਈ ${sm(rest)} × s = ${money(F)} − ${money(part)} = ${money(sub(F, part))}, ਅਤੇ s = ${money(s)}।`),
    ], s);
  },
  findTotalProfitFromActivePartnerFinalReceipt: (c) => grossFromReceipt(c, c.target),
  findPartnerReceiptsWithMultipleOrderedAllocations: forwardShare(false),
  findTotalProfitFromSleepingPartnerReceipt: (c) => grossFromReceipt(c, c.target),
  findPartnerReceiptWithSalaryAndDeduction: forwardShare(false),
  findUnknownCommissionPercentFromFinalReceipt: (c) => {
    const i = c.target;
    if (i < 0 || !sameTime(c)) return null;
    const fin = finalLine(c, i);
    if (!fin) return null;
    const F = need(c, fin.value); need(c, c.G);
    const f = R(c.ratio[i]!, c.sum);
    const part = mul(f, c.G);
    const rest = sub(ONE, f);
    const com = div(sub(F, part), rest);
    const pct = mul(div(com, c.G), H);
    return done(c, [
      sameTimeLine(c),
      c.t(`Let the commission be k rupees. ${c.ids[i]} gets k + ${sm(f)} × (${money(c.G)} − k) = ${money(F)}, so ${sm(rest)} × k = ${money(F)} − ${money(part)} and k = ${money(com)}.`,
        `मान लें कमीशन k रुपये है। ${c.ids[i]} को k + ${sm(f)} × (${money(c.G)} − k) = ${money(F)} मिलते हैं, इसलिए ${sm(rest)} × k = ${money(F)} − ${money(part)} और k = ${money(com)}।`,
        `ਮੰਨੋ ਕਮਿਸ਼ਨ k ਰੁਪਏ ਹੈ। ${c.ids[i]} ਨੂੰ k + ${sm(f)} × (${money(c.G)} − k) = ${money(F)} ਮਿਲਦੇ ਹਨ, ਇਸ ਲਈ ${sm(rest)} × k = ${money(F)} − ${money(part)} ਅਤੇ k = ${money(com)}।`),
      c.t(`Commission rate = ${money(com)} ÷ ${money(c.G)} × 100 = ${sm(pct)}%.`,
        `कमीशन दर = ${money(com)} ÷ ${money(c.G)} × 100 = ${sm(pct)}%।`,
        `ਕਮਿਸ਼ਨ ਦਰ = ${money(com)} ÷ ${money(c.G)} × 100 = ${sm(pct)}%।`),
    ], pct);
  },
  findUnknownDeductionFromPartnerShare: (c) => {
    const i = c.target;
    if (i < 0 || !sameTime(c)) return null;
    const known = c.sol.distributedShares[c.ids[i]!]!;
    const { line, one } = partsLine(c, i, known);
    const pool = totalFromPartsLine(c, one, "pool");
    const d = sub(c.G, pool.v);
    return done(c, [sameTimeLine(c), line, pool.line,
      c.t(`Deduction = ${money(c.G)} − ${money(pool.v)} = ${money(d)}.`, `कटौती = ${money(c.G)} − ${money(pool.v)} = ${money(d)}।`, `ਕਟੌਤੀ = ${money(c.G)} − ${money(pool.v)} = ${money(d)}।`)], d);
  },
  findProfitRatioFromFinalReceiptsWhenOnePartnerGetsSalary: (c) => {
    const i = c.target, k = other(i);
    if (i < 0) return null;
    const fi = finalLine(c, i), fk = finalLine(c, k);
    if (!fi || !fk) return null;
    const sal = need(c, sumRationals(allocationsTo(c, i)));
    need(c, fi.value); need(c, fk.value);
    const si = sub(fi.value, sal);
    const r = normalizeRatio(i === 0 ? [si, fk.value] : [fk.value, si]);
    return done(c, [
      c.t("The salary was paid separately. Compare only the amounts left after subtracting it.",
        "वेतन अलग से मिला था। उसे घटाकर दोनों के लाभ की तुलना करें।",
        "ਤਨਖ਼ਾਹ ਵੱਖਰੀ ਮਿਲੀ ਸੀ। ਇਸ ਨੂੰ ਘਟਾ ਕੇ ਦੋਵਾਂ ਦੇ ਮੁਨਾਫ਼ੇ ਦੀ ਤੁਲਨਾ ਕਰੋ।"),
      c.t(`${c.ids[i]}'s profit share = ${money(fi.value)} − ${money(sal)} = ${money(si)}.`,
        `वेतन हटाएँ: ${c.ids[i]} का लाभ-हिस्सा = ${money(fi.value)} − ${money(sal)} = ${money(si)}।`,
        `ਤਨਖਾਹ ਹਟਾਓ: ${c.ids[i]} ਦਾ ਮੁਨਾਫ਼ਾ-ਹਿੱਸਾ = ${money(fi.value)} − ${money(sal)} = ${money(si)}।`),
      c.t(`Ratio = ${money(i === 0 ? si : fk.value)} : ${money(i === 0 ? fk.value : si)} = ${r.join(":")}.`,
        `अनुपात = ${money(i === 0 ? si : fk.value)} : ${money(i === 0 ? fk.value : si)} = ${r.join(":")}।`,
        `ਅਨੁਪਾਤ = ${money(i === 0 ? si : fk.value)} : ${money(i === 0 ? fk.value : si)} = ${r.join(":")}।`),
    ], r);
  },
  findSleepingPartnerShareWithActivePartnerSalary: forwardShare(false),
  findPartnerSharesAfterFixedManagementAllowance: forwardShare(false),
  findActivePartnerReceiptWithPercentOfGrossProfitCommission: forwardShare(false),
  findSharesAfterReserveDeduction: forwardShare(false),
  findSharesAfterExplicitBusinessExpenseDeduction: forwardShare(false),
  findSleepingPartnerAdjustedEntitlementShare: (c) => {
    const i = c.target;
    const s = find(c, (p) => Boolean(p.profitShareMultiplier));
    if (i < 0 || s < 0) return null;
    const m = c.P[s]!.profitShareMultiplier!;
    const caps = c.P.map((_, j) => capOf(c, j));
    const capR = normalizeRatio(caps);
    const adj = capR.map((x, j) => (j === s ? mul(R(x), m) : R(x)));
    const r = normalizeRatio(adj);
    const sum = r.reduce((a, b) => a + b, 0n);
    const pool = c.sol.pool.distributablePool;
    const v = mul(pool, R(r[i]!, sum));
    const pl = poolLine(c);
    return done(c, [
      c.t(`Capital ratio = ${caps.map(money).join(" : ")} = ${capR.join(":")}. ${c.ids[s]} counts for ${sm(m)} of the original number of parts: ${capR[s]} × ${sm(m)} = ${sm(adj[s]!)}.`,
        `पूंजी अनुपात = ${caps.map(money).join(" : ")} = ${capR.join(":")}। ${c.ids[s]} की पूंजी का केवल ${sm(m)} भाग गिनें: ${capR[s]} × ${sm(m)} = ${sm(adj[s]!)}।`,
        `ਪੂੰਜੀ ਅਨੁਪਾਤ = ${caps.map(money).join(" : ")} = ${capR.join(":")}। ${c.ids[s]} ਦੀ ਪੂੰਜੀ ਦਾ ਸਿਰਫ਼ ${sm(m)} ਹਿੱਸਾ ਗਿਣੋ: ${capR[s]} × ${sm(m)} = ${sm(adj[s]!)}।`),
      c.t(`New ratio = ${adj.map(sm).join(" : ")} = ${r.join(":")}.`, `नया अनुपात = ${adj.map(sm).join(" : ")} = ${r.join(":")}।`, `ਨਵਾਂ ਅਨੁਪਾਤ = ${adj.map(sm).join(" : ")} = ${r.join(":")}।`),
      pl,
      c.t(`${c.ids[i]}'s share = ${r[i]}/${sum} × ${money(pool)} = ${money(v)}.`, `${c.ids[i]} का हिस्सा = ${r[i]}/${sum} × ${money(pool)} = ${money(v)}।`, `${c.ids[i]} ਦਾ ਹਿੱਸਾ = ${r[i]}/${sum} × ${money(pool)} = ${money(v)}।`),
    ], v);
  },
  findEqualFinalReceiptsConditionWithRemuneration: (c) => {
    const i = c.target, k = other(i);
    if (i < 0 || !sameTime(c)) return null;
    const half = div(c.G, R(2));
    const fk = R(c.ratio[k]!, c.sum);
    const pool = div(half, fk);
    const s = sub(c.G, pool);
    return done(c, [
      sameTimeLine(c),
      c.t(`Equal final receipts means each gets ${money(c.G)} ÷ 2 = ${money(half)}. ${c.ids[k]} gets only a ratio share: ${sm(fk)} × (profit left) = ${money(half)}, so profit left = ${money(pool)}.`,
        `बराबर अंतिम प्राप्ति का अर्थ है हर एक को ${money(c.G)} ÷ 2 = ${money(half)}। ${c.ids[k]} को केवल अनुपात वाला हिस्सा मिलता है: ${sm(fk)} × (बचा लाभ) = ${money(half)}, इसलिए बचा लाभ = ${money(pool)}।`,
        `ਬਰਾਬਰ ਅੰਤਿਮ ਪ੍ਰਾਪਤੀ ਦਾ ਅਰਥ ਹੈ ਹਰ ਇੱਕ ਨੂੰ ${money(c.G)} ÷ 2 = ${money(half)}। ${c.ids[k]} ਨੂੰ ਸਿਰਫ਼ ਅਨੁਪਾਤ ਵਾਲਾ ਹਿੱਸਾ ਮਿਲਦਾ ਹੈ: ${sm(fk)} × (ਬਾਕੀ ਮੁਨਾਫ਼ਾ) = ${money(half)}, ਇਸ ਲਈ ਬਾਕੀ ਮੁਨਾਫ਼ਾ = ${money(pool)}।`),
      c.t(`Salary = ${money(c.G)} − ${money(pool)} = ${money(s)}.`, `वेतन = ${money(c.G)} − ${money(pool)} = ${money(s)}।`, `ਤਨਖਾਹ = ${money(c.G)} − ${money(pool)} = ${money(s)}।`),
    ], s);
  },

  /* ---- CP-007: mixed time lines ---- */
  findShareWithLateJoinAndCapitalChange: forwardShare(true),
  findShareWithDynamicCapitalAndWorkingPartnerSalary: forwardShare(true),
  findMultiPartnerSharesWithStaggeredEvents: forwardShare(true),
  findUnknownJoinTimeWithPreDistributionDeduction: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const pool = c.sol.pool.distributablePool;
    const sj = need(c, c.sol.distributedShares[c.ids[j]!]!); need(c, c.G);
    const sk = sub(pool, sj);
    const pl = poolLine(c);
    const r = sharesRatioLine(c, k, j, sk, sj, c.t(`${c.ids[k]} gets ${money(pool)} − ${money(sj)} = ${money(sk)}. `, `${c.ids[k]} को ${money(pool)} − ${money(sj)} = ${money(sk)} मिले। `, `${c.ids[k]} ਨੂੰ ${money(pool)} − ${money(sj)} = ${money(sk)} ਮਿਲੇ। `));
    const req = requiredWeightLine(c, k, j, r.ra, r.rb, weightOf(c.P[k]!));
    const m = div(req.w, capOf(c, j));
    const jt = joinFromActive(c, m);
    const mLine = c.t(`${partnerExpr(c, k, true)}; ${c.ids[j]}'s months = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}.`,
      `${partnerExpr(c, k, true)}; ${c.ids[j]} के महीने = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}।`,
      `${partnerExpr(c, k, true)}; ${c.ids[j]} ਦੇ ਮਹੀਨੇ = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}।`);
    const m2 = c.t(`${c.ids[j]}'s months = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}.`, `${c.ids[j]} के महीने = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}।`, `${c.ids[j]} ਦੇ ਮਹੀਨੇ = ${num(req.w)} ÷ ${num(capOf(c, j))} = ${sm(m)}।`);
    void mLine;
    return done(c, [pl, r.line, `${refWeightLine(c, k, true)} ${req.line}`, `${m2} ${jt.line}`], jt.v);
  },
  findProfitRatioWithJoinLeaveAndCapitalChange: ratioOnly(true, activityLead),
  findUnknownCapitalWithStaggeredParticipation: (c) => {
    const u = c.P.length - 1;
    const req = stateRatioWeights(c, 0, u);
    const seg = c.P[u]!.capitalSegments[0]!;
    const cap = capitalFromWeight(c, u, req.w, dur(seg), `(${sm(seg.end)} − ${sm(seg.start)})`);
    return done(c, [refWeightLine(c, 0, true), req.line, cap.line], cap.v);
  },
  findShareWithDynamicCapitalAndPercentCommission: forwardShare(true),
  findUnknownJoinTimeWithCapitalChangeHistory: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const req = stateRatioWeights(c, k, j);
    const m = monthsFromWeight(c, j, req.w, capOf(c, j));
    const jt = joinFromActive(c, m.v);
    return done(c, [refWeightLine(c, k, true), req.line, m.line, jt.line], jt.v);
  },
  findTotalProfitFromMixedTimelineFinalReceipt: (c) => grossFromReceipt(c, c.target, true),
  findDifferenceBetweenFinalReceiptsInMixedSystem: difference(true, true),
  findReverseContributionFromMixedPartnerRelations: (c) => {
    const u = lateJoiner(c), k = other(u);
    if (u < 0 || c.P.length !== 2) return null;
    const fk = finalLine(c, k), fu = finalLine(c, u);
    if (!fk || !fu) return null;
    const sal = need(c, sumRationals(allocationsTo(c, k)));
    need(c, fk.value); need(c, fu.value);
    const sk = sub(fk.value, sal);
    const r = sharesRatioLine(c, k, u, sk, fu.value,
      c.t(`Remove the salary: ${c.ids[k]}'s profit share = ${money(fk.value)} − ${money(sal)} = ${money(sk)}. `, `वेतन हटाएँ: ${c.ids[k]} का लाभ-हिस्सा = ${money(fk.value)} − ${money(sal)} = ${money(sk)}। `, `ਤਨਖਾਹ ਹਟਾਓ: ${c.ids[k]} ਦਾ ਮੁਨਾਫ਼ਾ-ਹਿੱਸਾ = ${money(fk.value)} − ${money(sal)} = ${money(sk)}। `));
    const req = requiredWeightLine(c, k, u, r.ra, r.rb, weightOf(c.P[k]!));
    const seg = c.P[u]!.capitalSegments[0]!;
    const cap = capitalFromWeight(c, u, req.w, dur(seg), `(${sm(seg.end)} − ${sm(seg.start)})`);
    return done(c, [r.line, refWeightLine(c, k, true), req.line, cap.line], cap.v);
  },
  findUnknownJoinTimeFromPartnerShare: (c) => {
    const j = lateJoiner(c), k = other(j);
    if (j < 0 || c.P.length !== 2) return null;
    const sj = need(c, c.sol.distributedShares[c.ids[j]!]!); need(c, c.G);
    const sk = sub(c.G, sj);
    const r = sharesRatioLine(c, k, j, sk, sj, c.t(`${c.ids[k]} gets ${money(c.G)} − ${money(sj)} = ${money(sk)}. `, `${c.ids[k]} को ${money(c.G)} − ${money(sj)} = ${money(sk)} मिले। `, `${c.ids[k]} ਨੂੰ ${money(c.G)} − ${money(sj)} = ${money(sk)} ਮਿਲੇ। `));
    const req = requiredWeightLine(c, k, j, r.ra, r.rb, weightOf(c.P[k]!));
    const m = monthsFromWeight(c, j, req.w, capOf(c, j));
    const jt = joinFromActive(c, m.v);
    return done(c, [r.line, `${refWeightLine(c, k, true)} ${req.line}`, m.line, jt.line], jt.v);
  },
  findNextPeriodProfitRatioAfterProfitShareReinvestment: (c) => reinvest(c),
};

function leftAfter(c: Ctx, i: number, m: Rational): string {
  return c.t(`The money stayed in from the start, so ${c.ids[i]} left after ${monthsWord(c, m)}.`, `पैसा शुरुआत से लगा था, इसलिए ${c.ids[i]} ने ${monthsWord(c, m)} बाद व्यापार छोड़ा।`, `ਪੈਸਾ ਸ਼ੁਰੂ ਤੋਂ ਲੱਗਾ ਸੀ, ਇਸ ਲਈ ${c.ids[i]} ਨੇ ${monthsWord(c, m)} ਬਾਅਦ ਕਾਰੋਬਾਰ ਛੱਡਿਆ।`);
}

/** profit ÷ time = capital ratio, or profit ÷ capital = time ratio */
function perUnitRatio(c: Ctx, want: "capital" | "time"): Result | null {
  if (c.P.some((p) => p.capitalSegments.length !== 1)) return null;
  const caps = c.P.map((_, i) => capOf(c, i));
  const times = c.P.map((p) => dur(p.capitalSegments[0]!));
  const two = c.P.length === 2;
  // what the stem states: a small ratio (two partners) or the actual values (three partners)
  let lead: string | null = null;
  let given: bigint[];
  if (want === "capital") {
    given = two && c.rv.timeRatioA !== undefined ? [BigInt(String(c.rv.timeRatioA)), BigInt(String(c.rv.timeRatioB))] : times.map((q) => q.numerator);
    if (given.some((g, i) => !equalRational(R(g), times[i]!)) && normalizeRatio(times).join(":") !== given.join(":")) return null;
  } else {
    if (two && c.rv.capitalRatioA !== undefined) {
      given = [BigInt(String(c.rv.capitalRatioA)), BigInt(String(c.rv.capitalRatioB))];
      if (normalizeRatio(caps).join(":") !== given.join(":")) return null;
    } else {
      given = normalizeRatio(caps);
      caps.forEach((q) => need(c, q));
      lead = c.t(`Capital ratio = ${caps.map(money).join(" : ")} = ${given.join(":")}.`, `पूंजी अनुपात = ${caps.map(money).join(" : ")} = ${given.join(":")}।`, `ਪੂੰਜੀ ਅਨੁਪਾਤ = ${caps.map(money).join(" : ")} = ${given.join(":")}।`);
    }
  }
  const per = c.ratio.map((r, i) => R(r, given[i]!));
  const out = normalizeRatio(per);
  const divs = c.ratio.map((r, i) => `${r}/${given[i]}`).join(" : ");
  const lcmDen = per.reduce((a, q) => (a * q.denominator) / gcd(a, q.denominator), 1n);
  const scaled = per.map((q) => q.numerator * (lcmDen / q.denominator));
  const reducedNeeded = normalizeRatio(scaled.map((x) => R(x))).join(":") !== scaled.join(":");
  const scaleText = lcmDen > 1n
    ? c.t(` = ${scaled.join(" : ")} (multiplying by ${lcmDen})`, ` = ${scaled.join(" : ")} (${lcmDen} से गुणा करने पर)`, ` = ${scaled.join(" : ")} (${lcmDen} ਨਾਲ ਗੁਣਾ ਕਰਨ ਤੇ)`)
    : "";
  const tail = lcmDen > 1n && !reducedNeeded ? "" : ` = ${out.join(":")}`;
  const body = `${divs}${scaleText}${tail}`;
  if (want === "capital") {
    return done(c, [
      c.t("Profit shares are proportional to investment times duration. Divide each profit share by its time to compare the investments.",
        "लाभ का हिस्सा पूंजी और समय के गुणनफल के अनुपात में होता है। पूंजी की तुलना के लिए हर हिस्से को उसके समय से भाग दें।",
        "ਮੁਨਾਫ਼ਾ ਪੂੰਜੀ ਤੇ ਸਮੇਂ ਦੇ ਗੁਣਨਫਲ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ। ਪੂੰਜੀ ਦੀ ਤੁਲਨਾ ਲਈ ਹਰ ਹਿੱਸੇ ਨੂੰ ਉਸ ਦੇ ਸਮੇਂ ਨਾਲ ਵੰਡੋ।"),
      c.t(`Capital ratio = ${body}.`, `पूंजी अनुपात = ${body}।`, `ਪੂੰਜੀ ਅਨੁਪਾਤ = ${body}।`),
    ], out);
  }
  return done(c, [
    c.t("A larger investment earns more in the same time. To compare how long each partner invested, divide each profit share by the corresponding capital.",
      "बराबर समय में अधिक पूंजी पर अधिक लाभ मिलता है। समय की तुलना के लिए हर साझेदार के लाभ को उसकी पूंजी से भाग दें।",
      "ਬਰਾਬਰ ਸਮੇਂ ਵਿੱਚ ਵੱਧ ਪੂੰਜੀ ਦਾ ਮੁਨਾਫ਼ਾ ਵੱਧ ਹੁੰਦਾ ਹੈ। ਸਮੇਂ ਦੀ ਤੁਲਨਾ ਲਈ ਹਰ ਸਾਂਝੀਦਾਰ ਦੇ ਮੁਨਾਫ਼ੇ ਨੂੰ ਉਸ ਦੀ ਪੂੰਜੀ ਨਾਲ ਵੰਡੋ।"),
    lead,
    c.t(`Time ratio = ${body}.`, `समय अनुपात = ${body}।`, `ਸਮਾਂ ਅਨੁਪਾਤ = ${body}।`),
  ], out);
}

/** C1 × m1 + (C1 ± x) × m2 = W */
function addedOrWithdrawn(c: Ctx, kind: "add" | "withdraw"): Result | null {
  const i = changer(c), k = other(i);
  if (i < 0 || c.P.length !== 2) return null;
  const segs = c.P[i]!.capitalSegments;
  if (segs.length !== 2) return null;
  const req = stateRatioWeights(c, k, i);
  const c1 = segs[0]!.capital, m1 = dur(segs[0]!), m2 = dur(segs[1]!);
  const c2 = div(sub(req.w, mul(c1, m1)), m2);
  const x = kind === "add" ? sub(c2, c1) : sub(c1, c2);
  const op = kind === "add" ? "+" : "−";
  return done(c, [
    refWeightLine(c, k, true),
    req.line,
    c.t(`${money(c1)} × ${sm(m1)} + (${money(c1)} ${op} x) × ${sm(m2)} = ${num(req.w)}, so the capital after the change = (${num(req.w)} − ${num(mul(c1, m1))}) ÷ ${sm(m2)} = ${money(c2)}.`,
      `${money(c1)} × ${sm(m1)} + (${money(c1)} ${op} x) × ${sm(m2)} = ${num(req.w)}, इसलिए बदलाव के बाद पूंजी = (${num(req.w)} − ${num(mul(c1, m1))}) ÷ ${sm(m2)} = ${money(c2)}।`,
      `${money(c1)} × ${sm(m1)} + (${money(c1)} ${op} x) × ${sm(m2)} = ${num(req.w)}, ਇਸ ਲਈ ਬਦਲਾਅ ਤੋਂ ਬਾਅਦ ਪੂੰਜੀ = (${num(req.w)} − ${num(mul(c1, m1))}) ÷ ${sm(m2)} = ${money(c2)}।`),
    kind === "add"
      ? c.t(`Amount added = ${money(c2)} − ${money(c1)} = ${money(x)}.`, `जोड़ी गई राशि = ${money(c2)} − ${money(c1)} = ${money(x)}।`, `ਜੋੜੀ ਗਈ ਰਕਮ = ${money(c2)} − ${money(c1)} = ${money(x)}।`)
      : c.t(`Amount withdrawn = ${money(c1)} − ${money(c2)} = ${money(x)}.`, `निकाली गई राशि = ${money(c1)} − ${money(c2)} = ${money(x)}।`, `ਕੱਢੀ ਗਈ ਰਕਮ = ${money(c1)} − ${money(c2)} = ${money(x)}।`),
  ], x);
}

/** gross profit from a final receipt (the salaried partner's or the other partner's) */
function grossFromReceipt(c: Ctx, i: number, timeline = false): Result | null {
  if (i < 0 || c.P.length !== 2) return null;
  const fin = finalLine(c, i);
  if (!fin) return null;
  const extra = allocationsTo(c, i);
  need(c, fin.value);
  extra.forEach((x) => need(c, x));
  const own = sub(fin.value, sumRationals(extra));
  const given = sumRationals(c.sol.pool.executions.map((e) => e.amount));
  const lines: string[] = [...ratioBlock(c, timeline)];
  if (extra.length > 0) {
    lines.push(c.t(`${c.ids[i]}'s profit share = ${money(fin.value)} − ${extra.map(money).join(" − ")} = ${money(own)}.`,
      `${c.ids[i]} का लाभ-हिस्सा = ${money(fin.value)} − ${extra.map(money).join(" − ")} = ${money(own)}।`,
      `${c.ids[i]} ਦਾ ਮੁਨਾਫ਼ਾ-ਹਿੱਸਾ = ${money(fin.value)} − ${extra.map(money).join(" − ")} = ${money(own)}।`));
  }
  const { line, one } = partsLine(c, i, own, "share", undefined, extra.length === 0);
  const pool = totalFromPartsLine(c, one, "pool");
  const v = add(pool.v, given);
  const gl = c.t(`Gross profit = ${money(pool.v)} + ${c.sol.pool.executions.map((e) => money(e.amount)).join(" + ")} = ${money(v)}.`,
    `कुल लाभ = ${money(pool.v)} + ${c.sol.pool.executions.map((e) => money(e.amount)).join(" + ")} = ${money(v)}।`,
    `ਕੁੱਲ ਮੁਨਾਫ਼ਾ = ${money(pool.v)} + ${c.sol.pool.executions.map((e) => money(e.amount)).join(" + ")} = ${money(v)}।`);
  return done(c, [...lines, `${line} ${pool.line}`, gl].slice(-4), v);
}

function multiplesLead(c: Ctx, kind: "capital" | "time"): string | null {
  if (c.P.length !== 3) return null;
  const base = kind === "capital" ? capOf(c, 0) : dur(c.P[0]!.capitalSegments[0]!);
  const vals = c.P.map((p) => (kind === "capital" ? p.capitalSegments[0]!.capital : dur(p.capitalSegments[0]!)));
  const f = vals.map((v) => div(v, base));
  const show = (q: Rational) => (kind === "capital" ? money(q) : sm(q));
  const parts = [1, 2].map((i) => `${c.ids[i]}: ${sm(f[i]!)} × ${show(base)} = ${show(vals[i]!)}`);
  return kind === "capital"
    ? c.t(`Capitals: ${parts.join("; ")}.`, `पूंजी: ${parts.join("; ")}।`, `ਪੂੰਜੀ: ${parts.join("; ")}।`)
    : c.t(`Months: ${parts.join("; ")}.`, `महीने: ${parts.join("; ")}।`, `ਮਹੀਨੇ: ${parts.join("; ")}।`);
}

/** E13: partners use fractions of the total capital for fractions of the term */
function fractionShare(c: Ctx): Result | null {
  const i = c.target;
  if (i < 0 || c.P.length !== 3) return null;
  const totalCap = sumRationals(c.P.map((_, j) => capOf(c, j)));
  const fc = c.P.map((_, j) => div(capOf(c, j), totalCap));
  const ft = c.P.map((p) => div(dur(p.capitalSegments[0]!), c.T));
  const w = fc.map((f, j) => mul(f, ft[j]!));
  const r = normalizeRatio(w);
  const sum = r.reduce((a, b) => a + b, 0n);
  const v = mul(c.G, R(r[i]!, sum));
  const restCap = sub(ONE, add(fc[0]!, fc[1]!));
  const parts = c.P.map((_, j) => `${c.ids[j]}: ${sm(fc[j]!)} × ${sm(ft[j]!)} = ${sm(w[j]!)}`).join("; ");
  return done(c, [
    c.t(`${c.ids[2]}'s capital = 1 − ${sm(fc[0]!)} − ${sm(fc[1]!)} = ${sm(restCap)} of the total, for the whole term (1).`,
      `${c.ids[2]} की पूंजी = 1 − ${sm(fc[0]!)} − ${sm(fc[1]!)} = कुल का ${sm(restCap)}, पूरी अवधि (1) के लिए।`,
      `${c.ids[2]} ਦੀ ਪੂੰਜੀ = 1 − ${sm(fc[0]!)} − ${sm(fc[1]!)} = ਕੁੱਲ ਦਾ ${sm(restCap)}, ਪੂਰੀ ਮਿਆਦ (1) ਲਈ।`),
    c.t(`Capital fraction × time fraction: ${parts}.`, `पूंजी का भाग × समय का भाग: ${parts}।`, `ਪੂੰਜੀ ਦਾ ਭਾਗ × ਸਮੇਂ ਦਾ ਭਾਗ: ${parts}।`),
    c.t(`Ratio = ${w.map(sm).join(" : ")} = ${r.join(":")}; ${c.ids[i]}'s share = ${r[i]}/${sum} × ${money(c.G)} = ${money(v)}.`,
      `अनुपात = ${w.map(sm).join(" : ")} = ${r.join(":")}; ${c.ids[i]} का हिस्सा = ${r[i]}/${sum} × ${money(c.G)} = ${money(v)}।`,
      `ਅਨੁਪਾਤ = ${w.map(sm).join(" : ")} = ${r.join(":")}; ${c.ids[i]} ਦਾ ਹਿੱਸਾ = ${r[i]}/${sum} × ${money(c.G)} = ${money(v)}।`),
  ], v);
}

/** E13: "B's capital = (kC − jA)/m" with equal time; only C's share is fixed when j = m */
function relationShare(c: Ctx): Result | null {
  const i = c.target;
  const st = String(c.rv.relationStatement);
  const m = /\((\d+)\S+ - (\d+)\S+\)\/(\d+)/u.exec(st);
  if (!m || c.P.length !== 3 || i !== 2) return null;
  const k = BigInt(m[1]!), j = BigInt(m[2]!), d = BigInt(m[3]!);
  if (j !== d) return null;
  const [a, b, p] = c.ids;
  const share = R(d, k + d);
  const v = mul(c.G, share);
  return done(c, [
    c.t(`If ${p} invested ${d} parts, ${a} and ${b} together invested ${k} parts.`,
      `यदि ${p} की पूंजी ${d} भाग है, तो ${a} और ${b} की कुल पूंजी ${k} भाग है।`,
      `ਜੇ ${p} ਦੀ ਪੂੰਜੀ ${d} ਹਿੱਸੇ ਹੈ, ਤਾਂ ${a} ਤੇ ${b} ਦੀ ਸਾਂਝੀ ਪੂੰਜੀ ${k} ਹਿੱਸੇ ਹੈ।`),
    c.t(`All three invested for the same time, so divide the profit into ${k} + ${d} = ${k+d} parts.`,
      `तीनों ने बराबर समय के लिए निवेश किया, इसलिए लाभ के ${k} + ${d} = ${k+d} बराबर भाग करें।`,
      `ਤਿੰਨਾਂ ਨੇ ਬਰਾਬਰ ਸਮੇਂ ਲਈ ਪੈਸੇ ਲਾਏ, ਇਸ ਲਈ ਮੁਨਾਫ਼ੇ ਦੇ ${k} + ${d} = ${k+d} ਬਰਾਬਰ ਹਿੱਸੇ ਕਰੋ।`),
    c.t(`${p}'s share = ${sm(share)} × ${money(c.G)} = ${money(v)}.`, `${p} का हिस्सा = ${sm(share)} × ${money(c.G)} = ${money(v)}।`, `${p} ਦਾ ਹਿੱਸਾ = ${sm(share)} × ${money(c.G)} = ${money(v)}।`),
  ], v);
}

/** E13: a new partner takes a fraction, given up by the old partners in a sacrifice ratio */
function newPartner(c: Ctx): Result | null {
  const o = [Number(c.rv.oldRatioANumeric), Number(c.rv.oldRatioBNumeric)];
  const s = [Number(c.rv.sacrificeANumeric), Number(c.rv.sacrificeBNumeric)];
  const fn = Number(c.rv.acquiredNumerator), fd = Number(c.rv.acquiredDenominator);
  if ([...o, ...s, fn, fd].some((x) => !Number.isInteger(x) || x <= 0) || c.P.length !== 3) return null;
  const f = R(fn, fd);
  const oldA = R(o[0]!, o[0]! + o[1]!), oldB = R(o[1]!, o[0]! + o[1]!);
  const gA = mul(f, R(s[0]!, s[0]! + s[1]!)), gB = mul(f, R(s[1]!, s[0]! + s[1]!));
  const nA = sub(oldA, gA), nB = sub(oldB, gB);
  if (neg(nA) || neg(nB)) return null;
  const r = normalizeRatio([nA, nB, f]);
  const [a, b, n] = c.ids;
  return done(c, [
    c.t(`Old shares: ${a} = ${sm(oldA)}, ${b} = ${sm(oldB)}. ${n} gets ${sm(f)}, given up in ${s[0]}:${s[1]}: ${a} gives up ${sm(f)} × ${s[0]}/${s[0]! + s[1]!} = ${sm(gA)}, ${b} gives up ${sm(f)} × ${s[1]}/${s[0]! + s[1]!} = ${sm(gB)}.`,
      `पुराने हिस्से: ${a} = ${sm(oldA)}, ${b} = ${sm(oldB)}। ${n} को ${sm(f)} मिलता है, जो ${s[0]}:${s[1]} में छोड़ा गया: ${a} का त्याग = ${sm(f)} × ${s[0]}/${s[0]! + s[1]!} = ${sm(gA)}, ${b} का त्याग = ${sm(f)} × ${s[1]}/${s[0]! + s[1]!} = ${sm(gB)}।`,
      `ਪੁਰਾਣੇ ਹਿੱਸੇ: ${a} = ${sm(oldA)}, ${b} = ${sm(oldB)}। ${n} ਨੂੰ ${sm(f)} ਮਿਲਦਾ ਹੈ, ਜੋ ${s[0]}:${s[1]} ਵਿੱਚ ਛੱਡਿਆ ਗਿਆ: ${a} ਦਾ ਤਿਆਗ = ${sm(f)} × ${s[0]}/${s[0]! + s[1]!} = ${sm(gA)}, ${b} ਦਾ ਤਿਆਗ = ${sm(f)} × ${s[1]}/${s[0]! + s[1]!} = ${sm(gB)}।`),
    c.t(`New shares: ${a} = ${sm(oldA)} − ${sm(gA)} = ${sm(nA)}, ${b} = ${sm(oldB)} − ${sm(gB)} = ${sm(nB)}, ${n} = ${sm(f)}.`,
      `नए हिस्से: ${a} = ${sm(oldA)} − ${sm(gA)} = ${sm(nA)}, ${b} = ${sm(oldB)} − ${sm(gB)} = ${sm(nB)}, ${n} = ${sm(f)}।`,
      `ਨਵੇਂ ਹਿੱਸੇ: ${a} = ${sm(oldA)} − ${sm(gA)} = ${sm(nA)}, ${b} = ${sm(oldB)} − ${sm(gB)} = ${sm(nB)}, ${n} = ${sm(f)}।`),
    c.t(`New ratio = ${sm(nA)} : ${sm(nB)} : ${sm(f)} = ${r.join(":")}.`, `नया अनुपात = ${sm(nA)} : ${sm(nB)} : ${sm(f)} = ${r.join(":")}।`, `ਨਵਾਂ ਅਨੁਪਾਤ = ${sm(nA)} : ${sm(nB)} : ${sm(f)} = ${r.join(":")}।`),
  ], r);
}

/** E13: one partner leaves the first-year share in the business */
function reinvest(c: Ctx): Result | null {
  const a0 = R(Number(c.rv.initialCapitalANumeric)), b0 = R(Number(c.rv.initialCapitalBNumeric));
  const p1 = R(Number(c.rv.firstYearProfitNumeric));
  const who = String(c.rv.reinvestPartner);
  const wi = c.ids.indexOf(who);
  if (wi < 0 || c.P.length !== 2) return null;
  const r1 = normalizeRatio([a0, b0]);
  const s1 = r1[0]! + r1[1]!;
  const share = mul(p1, R(r1[wi]!, s1));
  const a1 = wi === 0 ? add(a0, share) : a0;
  const b1 = wi === 1 ? add(b0, share) : b0;
  const r2 = normalizeRatio([a1, b1]);
  const [a, b] = c.ids;
  const newCap = wi === 0 ? `${money(a0)} + ${money(share)} = ${money(a1)}` : `${money(b0)} + ${money(share)} = ${money(b1)}`;
  return done(c, [
    c.t(`Year 1 ratio = ${money(a0)} : ${money(b0)} = ${r1.join(":")}, so ${who}'s year-1 share = ${r1[wi]}/${s1} × ${money(p1)} = ${money(share)}.`,
      `पहले वर्ष का अनुपात = ${money(a0)} : ${money(b0)} = ${r1.join(":")}, इसलिए ${who} का पहले वर्ष का हिस्सा = ${r1[wi]}/${s1} × ${money(p1)} = ${money(share)}।`,
      `ਪਹਿਲੇ ਸਾਲ ਦਾ ਅਨੁਪਾਤ = ${money(a0)} : ${money(b0)} = ${r1.join(":")}, ਇਸ ਲਈ ${who} ਦਾ ਪਹਿਲੇ ਸਾਲ ਦਾ ਹਿੱਸਾ = ${r1[wi]}/${s1} × ${money(p1)} = ${money(share)}।`),
    c.t(`This share is added to ${who}'s capital: ${newCap}.`, `यह हिस्सा ${who} की पूंजी में जुड़ता है: ${newCap}।`, `ਇਹ ਹਿੱਸਾ ${who} ਦੀ ਪੂੰਜੀ ਵਿੱਚ ਜੁੜਦਾ ਹੈ: ${newCap}।`),
    c.t(`Year 2 ratio = ${a} : ${b} = ${money(a1)} : ${money(b1)} = ${r2.join(":")}.`, `दूसरे वर्ष का अनुपात = ${a} : ${b} = ${money(a1)} : ${money(b1)} = ${r2.join(":")}।`, `ਦੂਜੇ ਸਾਲ ਦਾ ਅਨੁਪਾਤ = ${a} : ${b} = ${money(a1)} : ${money(b1)} = ${r2.join(":")}।`),
  ], r2);
}

/** QLs whose existing explanation is already specific enough to keep */
export const PRT_NATIVE_SKIP = new Set<string>([]);

export function renderPrt001NativeExplanation(input: {
  parameters: Prt001PilotParameters;
  solution: Prt001Solution;
  answer: Prt001TaskAnswer;
  stem: string;
  reason?: string;
  legacy?: boolean;
}): string[] | null {
  const { parameters: p, solution: sol, answer: ans } = input;
  if (PRT_NATIVE_SKIP.has(p.questionLanguageId)) return null;
  const builder = B[p.entry.solveMode];
  if (!builder) return null;
  const lang = p.language;
  const t = (en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
  const P = p.state.partners;
  const W = P.map(weightOf);
  if (W.some((w) => compareRational(w, ZERO) <= 0)) return null;
  const ratio = normalizeRatio(W);
  // the frozen solution must agree with our own capital × months ratio
  if (ratio.join(":") !== sol.normalizedRatio.join(":")) return null;
  const ids = P.map((x) => x.partnerId);
  const target = p.targetPartnerId ? ids.indexOf(p.targetPartnerId) : -1;
  const c: Ctx = {
    legacy: input.legacy, lang, t, p, sol, ans, rv: p.renderVariables, P, ids, T: p.state.totalDuration, G: p.state.grossProfitOrLoss,
    W, ratio, sum: ratio.reduce((a, b) => a + b, 0n), target, stem: input.stem, needs: [],
  };
  let result: Result | null;
  try {
    result = builder(c);
  } catch {
    return null;
  }
  if (!result) return null;
  const lines = result.lines.map((l) => l.replace(/\s{2,}/g, " ").trim()).filter(Boolean);
  // the stem counts time in years but every step counts months: say so once
  const years = /(\d+) (?:years?|वर्ष|ਸਾਲ)/u.exec(input.stem);
  if (years && isInt(c.T) && c.T.numerator > 12n && BigInt(years[1]!) * 12n === c.T.numerator && lines.length > 0) {
    const n = years[1]!, m = sm(c.T);
    lines[0] = t(`${n} years = ${m} months. `, `${n} वर्ष = ${m} महीने। `, `${n} ਸਾਲ = ${m} ਮਹੀਨੇ। `) + lines[0];
  }
  const max = lang === "en" ? 430 : 520;
  if (input.reason) {
    if (lines.at(-1) === answerLine(c) && lines.slice(0, -1).join(" ").includes(ans.display)) lines.pop();
    if (["001", "002", "044", "045", "050", "060", "063", "072"].includes(p.questionLanguageId.slice(-3))
        && lines.length > 1 && !/\d/.test(lines[0]!)) lines.shift();
    lines.unshift(input.reason);
    if (lines.length > 5) {
      const i = lines.findIndex((line, j) => j > 0 && line.length + lines[j - 1]!.length + 1 <= max);
      if (i > 0) lines.splice(i - 1, 2, lines[i - 1] + (input.legacy ? " " : "\n") + lines[i]);
    }
  }
  if (lines.length < 2 || lines.length > 5 || lines.some((l) => l.length > max || /[{}]/.test(l))) return null;
  if (!lines.join(" ").includes(ans.display)) return null;
  if (input.legacy) return lines;
  return lines.map(line => line
    .replace(/; /g, "\n")
    .replace(/([.।]) (?=[^\n]*?=)/gu, "$1\n")
    .replace("first gets salary", "receives a salary of")
    .replace("total receipt =", "total payment =")
    .replace("the money worked for", "the money was invested for")
    .replace("Equal profit means equal capital × months", "Equal shares require the same product of investment and time"));
}
