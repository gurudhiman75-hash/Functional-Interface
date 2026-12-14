/** CP-004 (successive transactions, stage ledgers, commission, buyer expenses) composers. */
import type { PnlExplainInput } from "./pnl-numeric-explain";
import { totalsToResult } from "./pnl-numeric-explain-cp003";

type Composer = (input: PnlExplainInput) => string | null;
type Lang = PnlExplainInput["language"];
type Vars = Readonly<Record<string, unknown>>;

const num = (v: unknown): number => Number(String(v ?? "").replace(/[₹,%\s,]/g, ""));
const m = (x: number) => String(Number(x.toFixed(4)));
const g = (x: number) => Number(x.toFixed(2)).toLocaleString("en-US", { maximumFractionDigits: 2, useGrouping: false });
const rs = (x: number) => `₹${g(x)}`;
const pc = (x: number) => `${g(x)}%`;
const math = (e: string) => `$$${e}$$`;
const T = (l: Lang, en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);
const FINAL: Record<Lang, string> = { en: "Final answer", hi: "अंतिम उत्तर", pa: "ਅੰਤਿਮ ਉੱਤਰ" };
const fin = (lines: string[], i: PnlExplainInput) => `${lines.join("\n\n")}\n\n**${FINAL[i.language]}:** ${i.answer}`;
const PROFIT = (l: Lang) => T(l, "profit", "लाभ", "ਮੁਨਾਫ਼ਾ");
const LOSS = (l: Lang) => T(l, "loss", "हानि", "ਘਾਟਾ");
const has = (v: Vars, k: string) => v[k] !== undefined && v[k] !== "";

function answerNumbers(answer: string): number[] {
  return [...answer.replace(/,/g, "").replace(/(?:Transaction|लेन-देन|ਲੈਣ-ਦੇਣ)\s*\d+/gi, "").matchAll(/\d+(?:\.\d+)?/g)].map((x) => Number(x[0]));
}
function hasNum(answer: string, value: number): boolean {
  const a = answer.replace(/,/g, "");
  const v = Number(value.toFixed(2));
  return [String(v), v.toFixed(2), v.toFixed(1)].some((c) => new RegExp(`(^|[^\\d.])${c.replace(".", "\\.")}(?![\\d])`).test(a));
}
const numOk = (answer: string, value: number) => Math.abs(value) < 1e-9 || hasNum(answer, value);

/** Signed stage rates from the "stages" text or first/second/third fields. */
function stagesOf(v: Vars): number[] | null {
  const out: number[] = [];
  if (has(v, "stageCount") && has(v, "ratePercent")) {
    const r = String(v.direction) === "loss" ? -num(v.ratePercent) : num(v.ratePercent);
    return Array.from({ length: num(v.stageCount) }, () => r);
  }
  const text = String(v.stages ?? (has(v, "statementOne") ? [String(v.statementOne), String(v.statementTwo)].find((t) => /%/.test(t)) ?? "" : ""));
  for (const mt of text.matchAll(/(\d+(?:\.\d+)?)\s*%\s*(profit|loss)/gi)) out.push(mt[2].toLowerCase() === "loss" ? -Number(mt[1]) : Number(mt[1]));
  if (out.length) return out;
  for (const k of ["first", "second", "third", "fourth"]) {
    if (has(v, `${k}RatePercent`)) out.push(String(v[`${k}Direction`]) === "loss" ? -num(v[`${k}RatePercent`]) : num(v[`${k}RatePercent`]));
  }
  return out.length ? out : null;
}

const ORD = (l: Lang, idx: number) => T(l, `stage ${idx + 1}`, `चरण ${idx + 1}`, `ਪੜਾਅ ${idx + 1}`);

/** Walk a price through the stages; lines explain each step. */
function walk(l: Lang, start: number, rates: number[], upTo = rates.length, ledger = false) {
  const lines: string[] = []; const prices = [start]; let cur = start;
  rates.slice(0, upTo).forEach((r, idx) => {
    const f = 100 + r, next = (cur * f) / 100;
    lines.push(
      T(l, ledger
        ? idx === 0 ? `The first ledger entry starts at ${rs(cur)}. Its selling price becomes the next cost.` : `For entry ${idx+1}, apply ${m(f)}% to ${rs(cur)} to find the next purchase price.`
        : idx === 0
        ? (start === 100 ? `A ${pc(Math.abs(r))} ${r >= 0 ? "gain" : "loss"} on the first 100 leaves ${m(next)}.`
          : upTo < rates.length ? `We only need the price up to stage ${upTo}. Start with ${rs(cur)} and apply the first ${pc(Math.abs(r))} ${r>=0 ? "gain" : "loss"}.` : `The first trader ${r >= 0 ? "earns" : "loses"} ${rs(Math.abs(next-cur))} on a purchase of ${rs(cur)}.`)
        : idx === upTo - 1
        ? (start === 100 ? `The last ${pc(Math.abs(r))} ${r >= 0 ? "gain" : "loss"} applies to ${m(cur)}, bringing the index to ${m(next)}.`
          : `The trader at this point pays ${rs(cur)} and ${r >= 0 ? "adds" : "deducts"} ${rs(Math.abs(cur-next))}.`)
        : `At ${ORD(l, idx)}, a ${pc(Math.abs(r))} ${r >= 0 ? "profit" : "loss"} ${r >= 0 ? "raises" : "lowers"} the price from ${m(cur)} to ${m(next)}.`,
        `${ORD(l, idx)} में ${pc(Math.abs(r))} ${r >= 0 ? "लाभ" : "हानि"} इस चरण के अपने क्रय मूल्य पर है, इसलिए यह ${m(cur)} का ${m(f)}% हो जाता है।`,
        `${ORD(l, idx)} ਵਿੱਚ ${pc(Math.abs(r))} ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਇਸ ਪੜਾਅ ਦੇ ਆਪਣੇ ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਇਹ ${m(cur)} ਦਾ ${m(f)}% ਬਣ ਜਾਂਦਾ ਹੈ।`),
      math(`${m(cur)}\\times\\frac{${m(f)}}{100}=${m(next)}`),
    );
    cur = next; prices.push(cur);
  });
  return { lines, final: cur, prices };
}

const chainToFinalSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const rates = stagesOf(v), c = num(v.initialCostPrice);
  if (!rates || !(c > 0)) return null;
  const { lines, final } = walk(l, c, rates);
  if (!hasNum(i.answer, final)) return null;
  const qn = Number(i.qlId.replace(/\D/g, ""));
  const closing = qn === 96
    ? T(l, `After the last transfer the buyer pays ${rs(final)}.`, `अंतिम हस्तांतरण के बाद खरीदार ${rs(final)} देता है।`, `ਆਖਰੀ ਤਬਾਦਲੇ ਤੋਂ ਬਾਅਦ ਖਰੀਦਦਾਰ ${rs(final)} ਦਿੰਦਾ ਹੈ।`)
    : qn === 115
      ? T(l, `Following the table to the end gives a final selling price of ${rs(final)}.`, `तालिका को अंत तक देखने पर अंतिम विक्रय मूल्य ${rs(final)} मिलता है।`, `ਸਾਰਣੀ ਨੂੰ ਅੰਤ ਤੱਕ ਵੇਖਣ 'ਤੇ ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ${rs(final)} ਮਿਲਦਾ ਹੈ।`)
      : T(l, `The final buyer pays ${rs(final)} after ${rates.length} transfers.`, `अतः अंतिम मूल्य ${rs(final)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਮੁੱਲ ${rs(final)} ਹੈ।`);
  return fin([...lines, closing], i);
};

const finalToInitial: Composer = (i) => {
  const { language: l, variables: v } = i;
  const rates = stagesOf(v);
  const fp = has(v, "finalSellingPrice") ? num(v.finalSellingPrice) : has(v, "statementOne") ? num(`${v.statementOne} ${v.statementTwo}`.match(/₹\s*([\d,]+)/)?.[1]) : NaN;
  if (!rates || !(fp > 0)) return null;
  const factor = rates.reduce((a, r) => a * (100 + r) / 100, 1), init = fp / factor;
  if (!hasNum(i.answer, init) && !has(v, "statementOne")) return null;
  const parts = rates.map((r) => `\\frac{${m(100 + r)}}{100}`).join("\\times");
  const one = String(v.statementOne ?? ""), two = String(v.statementTwo ?? "");
  const full = (t: string) => /₹/.test(t) && /%/.test(t);
  const ds = has(v, "statementOne")
    ? [full(one) && full(two)
        ? T(l, `Each statement gives both the final price and the stages, which is all that is needed, so either one alone is enough.`, `हर कथन अंतिम मूल्य और चरण दोनों देता है, और यही चाहिए, इसलिए कोई भी एक अकेला पर्याप्त है।`, `ਹਰ ਕਥਨ ਅੰਤਿਮ ਮੁੱਲ ਅਤੇ ਪੜਾਅ ਦੋਵੇਂ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਇਹੀ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਵੀ ਇੱਕ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
      : full(one)
        ? T(l, `Statement 1 gives both the final price and the stages, which is all that is needed. Statement 2 adds nothing, so statement 1 alone is enough.`, `कथन 1 अंतिम मूल्य और चरण दोनों देता है, और यही चाहिए। कथन 2 कुछ नहीं जोड़ता, इसलिए कथन 1 अकेला पर्याप्त है।`, `ਕਥਨ 1 ਅੰਤਿਮ ਮੁੱਲ ਅਤੇ ਪੜਾਅ ਦੋਵੇਂ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਇਹੀ ਚਾਹੀਦਾ ਹੈ। ਕਥਨ 2 ਕੁਝ ਨਹੀਂ ਜੋੜਦਾ, ਇਸ ਲਈ ਕਥਨ 1 ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
        : full(two)
          ? T(l, `Statement 2 gives both the final price and the stages, which is all that is needed. Statement 1 adds nothing, so statement 2 alone is enough.`, `कथन 2 अंतिम मूल्य और चरण दोनों देता है, और यही चाहिए। कथन 1 कुछ नहीं जोड़ता, इसलिए कथन 2 अकेला पर्याप्त है।`, `ਕਥਨ 2 ਅੰਤਿਮ ਮੁੱਲ ਅਤੇ ਪੜਾਅ ਦੋਵੇਂ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਇਹੀ ਚਾਹੀਦਾ ਹੈ। ਕਥਨ 1 ਕੁਝ ਨਹੀਂ ਜੋੜਦਾ, ਇਸ ਲਈ ਕਥਨ 2 ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
          : T(l, `Statement 1 gives only the final price and statement 2 gives only the stages. Neither alone fixes the original cost, so both are needed.`, `कथन 1 केवल अंतिम मूल्य देता है और कथन 2 केवल चरण। अकेला कोई भी मूल क्रय मूल्य तय नहीं करता, इसलिए दोनों चाहिए।`, `ਕਥਨ 1 ਸਿਰਫ਼ ਅੰਤਿਮ ਮੁੱਲ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਥਨ 2 ਸਿਰਫ਼ ਪੜਾਅ। ਇਕੱਲਾ ਕੋਈ ਵੀ ਅਸਲ ਲਾਗਤ ਤੈਅ ਨਹੀਂ ਕਰਦਾ, ਇਸ ਲਈ ਦੋਵੇਂ ਚਾਹੀਦੇ ਹਨ।`)]
    : [];
  if (has(v, "statementOne") && !close(init, num(v.initialCostPrice))) return null;
  return fin([
    ...ds,
    T(l, i.qlId.endsWith("113") ? `Work back from ${rs(fp)} through the listed transactions.` : has(v, "statementOne") ? `Use the given stages to recover the starting price.` : `Each seller hands the next trader a new cost. Multiply the ${rates.length} price factors to link the first purchase to the last sale.`, `हर चरण मूल्य को गुणा करता है, इसलिए पूरी श्रृंखला मूल क्रय मूल्य को इससे गुणा करती है:`, `ਹਰ ਪੜਾਅ ਮੁੱਲ ਨੂੰ ਗੁਣਾ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਪੂਰੀ ਲੜੀ ਅਸਲ ਲਾਗਤ ਨੂੰ ਇਸ ਨਾਲ ਗੁਣਾ ਕਰਦੀ ਹੈ:`),
    math(`${parts}=${m(factor)}`),
    T(l, has(v, "statementOne") ? `Divide the stated final amount of ${rs(fp)} by ${m(factor)}.` : `The final ${rs(fp)} represents ${m(factor)} times the initial outlay. Undo that change by division.`, `अंतिम मूल्य ${rs(fp)} मूल क्रय मूल्य का यही गुणज है, इसलिए पीछे जाने के लिए भाग दें।`, `ਅੰਤਿਮ ਮੁੱਲ ${rs(fp)} ਅਸਲ ਲਾਗਤ ਦਾ ਇਹੀ ਗੁਣਜ ਹੈ, ਇਸ ਲਈ ਪਿੱਛੇ ਜਾਣ ਲਈ ਭਾਗ ਕਰੋ।`),
    math(`\\frac{${m(fp)}}{${m(factor)}}=${m(init)}`),
    T(l, i.qlId.endsWith("113") ? `The first buyer therefore spent ${rs(init)}.` : has(v, "statementOne") ? `The two pieces of information fix the starting price at ${rs(init)}.` : `Starting at ${rs(init)} and multiplying by ${m(factor)} takes us back to ${rs(fp)}.`, `अतः मूल क्रय मूल्य ${rs(init)} है।`, `ਇਸ ਲਈ ਅਸਲ ਲਾਗਤ ਮੁੱਲ ${rs(init)} ਹੈ।`),
  ], i);
};
function close(a: number, b: number) { return Math.abs(a - b) < 1e-4 * Math.max(1, Math.abs(b)); }

const chainToIntermediate: Composer = (i) => {
  const { language: l, variables: v } = i;
  const rates = stagesOf(v), c = num(v.initialCostPrice), k = num(v.afterStage);
  if (!rates || !(k >= 1)) return null;
  const { lines, final } = walk(l, c, rates, k);
  if (!hasNum(i.answer, final)) return null;
  return fin([...lines, T(l, `Stop here because the question asks for the price immediately after stage ${k}. Later sales cannot change this amount of ${rs(final)}.`, `अतः चरण ${k} के ठीक बाद मूल्य ${rs(final)} है।`, `ਇਸ ਲਈ ਪੜਾਅ ${k} ਤੋਂ ਠੀਕ ਬਾਅਦ ਮੁੱਲ ${rs(final)} ਹੈ।`)], i);
};

const stagesToOverall: Composer = (i) => {
  const { language: l, variables: v, answer } = i;
  const rates = stagesOf(v);
  if (!rates) return null;
  const { lines, final } = walk(l, 100, rates);
  const rate = final - 100, word = rate > 0 ? PROFIT(l) : LOSS(l);
  const statementStyle = /\d/.test(answer) && !hasNum(answer, Math.abs(rate)) && Math.abs(rate) > 1e-9 || (/Statement|कथन|ਕਥਨ/.test(answer));
  const lead = T(l, rates.length > 2 ? `Start with 100 so that the final change directly gives the percentage across ${rates.length} trades.` : /Statement/.test(answer) ? `Test the claims with a starting cost of 100.` : `Take the first buying price as 100 and pass it through every stage.`, `पहला क्रय मूल्य 100 मानकर उसे हर चरण से गुजारें।`, `ਪਹਿਲਾ ਖਰੀਦ ਮੁੱਲ 100 ਮੰਨ ਕੇ ਉਸਨੂੰ ਹਰ ਪੜਾਅ ਵਿੱਚੋਂ ਲੰਘਾਓ।`);
  if (/Statement|कथन|ਕਥਨ/.test(answer)) {
    if (!/2/.test(answer) || /[13]/.test(answer)) return null;
    const sum = rates.reduce((a, b) => a + b, 0);
    return fin([lead, ...lines,
      T(l, `The chain ends at ${m(final)}, so the true overall change is ${m(rate)}%. Adding the signed rates gives ${m(sum)}%, which does not match, so any claim built on adding the rates is wrong, and so is any claim that the last trader's rate alone decides the result.`, `श्रृंखला ${m(final)} पर समाप्त होती है, इसलिए वास्तविक कुल परिवर्तन ${m(rate)}% है। चिह्न सहित दरें जोड़ने पर ${m(sum)}% मिलता है, जो मेल नहीं खाता; इसलिए दरें जोड़ने पर आधारित हर दावा गलत है, और यह दावा भी कि केवल अंतिम व्यापारी की दर परिणाम तय करती है।`, `ਲੜੀ ${m(final)} 'ਤੇ ਖ਼ਤਮ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਅਸਲ ਕੁੱਲ ਬਦਲਾਅ ${m(rate)}% ਹੈ। ਚਿੰਨ੍ਹ ਸਮੇਤ ਦਰਾਂ ਜੋੜਨ 'ਤੇ ${m(sum)}% ਮਿਲਦਾ ਹੈ, ਜੋ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ; ਇਸ ਲਈ ਦਰਾਂ ਜੋੜਨ 'ਤੇ ਆਧਾਰਿਤ ਹਰ ਦਾਅਵਾ ਗਲਤ ਹੈ, ਅਤੇ ਇਹ ਦਾਅਵਾ ਵੀ ਕਿ ਸਿਰਫ਼ ਆਖਰੀ ਵਪਾਰੀ ਦੀ ਦਰ ਨਤੀਜਾ ਤੈਅ ਕਰਦੀ ਹੈ।`),
      T(l, `Comparing the combined multiplier with 1 is the correct method, so the statement saying this is the one that holds.`, `संयुक्त गुणक की 1 से तुलना सही विधि है, इसलिए यही कहने वाला कथन सही है।`, `ਸੰਯੁਕਤ ਗੁਣਕ ਦੀ 1 ਨਾਲ ਤੁਲਨਾ ਸਹੀ ਢੰਗ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਕਹਿਣ ਵਾਲਾ ਕਥਨ ਸਹੀ ਹੈ।`),
    ], i);
  }
  void statementStyle;
  if (Math.abs(rate) > 1e-9 && !hasNum(answer, Math.abs(rate))) return null;
  return fin([lead, ...lines,
    Math.abs(rate) < 1e-9
      ? T(l, `The chain ends at 100, the same as it began, so there is no profit and no loss.`, `श्रृंखला 100 पर ही समाप्त होती है, जहाँ से शुरू हुई थी, इसलिए न लाभ है, न हानि।`, `ਲੜੀ 100 'ਤੇ ਹੀ ਖ਼ਤਮ ਹੁੰਦੀ ਹੈ, ਜਿੱਥੋਂ ਸ਼ੁਰੂ ਹੋਈ ਸੀ, ਇਸ ਲਈ ਨਾ ਮੁਨਾਫ਼ਾ ਹੈ, ਨਾ ਘਾਟਾ।`)
      : T(l, `It started at 100 and ends at ${m(final)}, so the overall ${word} is ${pc(Math.abs(rate))}.`, `यह 100 से शुरू होकर ${m(final)} पर समाप्त होती है, इसलिए कुल ${word} ${pc(Math.abs(rate))} है।`, `ਇਹ 100 ਤੋਂ ਸ਼ੁਰੂ ਹੋ ਕੇ ${m(final)} 'ਤੇ ਖ਼ਤਮ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ${word} ${pc(Math.abs(rate))} ਹੈ।`),
  ], i);
};

const missingRate: Composer = (i) => {
  const { language: l, variables: v } = i;
  let init: number, fp: number;
  if (has(v, "initialPriceExpression")) { init = parseFloat(String(v.initialPriceExpression)); fp = parseFloat(String(v.finalPriceExpression)); }
  else { init = num(v.initialCostPrice); fp = num(v.finalSellingPrice); }
  const known = parseFloat(String(has(v, "knownStages") ? v.knownStages : v.knownStageExpression).match(/\d+(?:\.\d+)?/)?.[0] ?? "NaN");
  const kLoss = /loss/i.test(String(has(v, "knownStages") ? v.knownStages : v.knownStageExpression));
  const kf = kLoss ? 100 - known : 100 + known;
  if (![init, fp, kf].every((x) => x > 0)) return null;
  const mf = ((fp / init) * 10000) / kf, rate = mf - 100;
  if (!hasNum(i.answer, Math.abs(rate))) return null;
  const word = rate >= 0 ? PROFIT(l) : LOSS(l);
  const xs = has(v, "initialPriceExpression") ? "x" : "";
  return fin([
    T(l, `The whole chain changes ${m(init)}${xs} into ${m(fp)}${xs}, so its multiplier is:`, `पूरी श्रृंखला ${m(init)}${xs} को ${m(fp)}${xs} में बदलती है, इसलिए उसका गुणक:`, `ਪੂਰੀ ਲੜੀ ${m(init)}${xs} ਨੂੰ ${m(fp)}${xs} ਵਿੱਚ ਬਦਲਦੀ ਹੈ, ਇਸ ਲਈ ਉਸਦਾ ਗੁਣਕ:`),
    math(`\\frac{${m(fp)}${xs}}{${m(init)}${xs}}=${m(fp / init)}`),
    T(l, `The known stage (${pc(known)} ${kLoss ? "loss" : "profit"}) already multiplies by ${m(kf / 100)}. The missing stage must supply the rest:`, `ज्ञात चरण (${pc(known)} ${kLoss ? "हानि" : "लाभ"}) पहले ही ${m(kf / 100)} से गुणा करता है। बाकी गुणक छूटा हुआ चरण देगा:`, `ਜਾਣਿਆ ਪੜਾਅ (${pc(known)} ${kLoss ? "ਘਾਟਾ" : "ਮੁਨਾਫ਼ਾ"}) ਪਹਿਲਾਂ ਹੀ ${m(kf / 100)} ਨਾਲ ਗੁਣਾ ਕਰਦਾ ਹੈ। ਬਾਕੀ ਗੁਣਕ ਛੁੱਟਿਆ ਪੜਾਅ ਦੇਵੇਗਾ:`),
    math(`\\frac{${m(fp / init)}}{${m(kf / 100)}}=${m(mf / 100)}`),
    T(l, `A multiplier of ${m(mf / 100)} means a ${pc(Math.abs(rate))} ${word}.`, `${m(mf / 100)} के गुणक का अर्थ ${pc(Math.abs(rate))} ${word} है।`, `${m(mf / 100)} ਦੇ ਗੁਣਕ ਦਾ ਮਤਲਬ ${pc(Math.abs(rate))} ${word} ਹੈ।`),
  ], i);
};

const equalRateStages: Composer = chainToFinalSp;

/** Ledger kinds: every stage's price in, amount, price out; the asked result is read from it. */
const ledger: Composer = (i) => {
  const { language: l, variables: v } = i;
  const rates = stagesOf(v), c = num(v.initialCostPrice);
  if (!rates || !(c > 0)) return null;
  const { prices } = walk(l, c, rates);
  const amounts = rates.map((r, idx) => prices[idx + 1] - prices[idx]);
  const known = new Set<number>();
  amounts.forEach((a) => known.add(Number(Math.abs(a).toFixed(2))));
  prices.forEach((p) => known.add(Number(p.toFixed(2))));
  if (prices.length > 2) known.add(Number(Math.abs(prices[2] - prices[1]).toFixed(2)));
  for (let a = 0; a < prices.length; a++) for (let b = a + 1; b < prices.length; b++) known.add(Number(Math.abs(prices[b] - prices[a]).toFixed(2)));
  const nums = answerNumbers(i.answer);
  if (!nums.length || !nums.every((n) => known.has(Number(n.toFixed(2))))) return null;
  const intro = T(l, `Each trader's profit or loss is worked on that trader's own buying price.`, `हर व्यापारी का लाभ या हानि उसके अपने क्रय मूल्य पर निकलती है।`, `ਹਰ ਵਪਾਰੀ ਦਾ ਮੁਨਾਫ਼ਾ ਜਾਂ ਘਾਟਾ ਉਸਦੇ ਆਪਣੇ ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਨਿਕਲਦੀ ਹੈ।`);
  const stageLine = (idx: number) => {
    const r = rates[idx];
    return [
      T(l, `${ORD(l, idx)[0].toUpperCase()}${ORD(l, idx).slice(1)}: ${pc(Math.abs(r))} ${r >= 0 ? "profit" : "loss"} on ${rs(prices[idx])}.`, `${ORD(l, idx)}: ${rs(prices[idx])} पर ${pc(Math.abs(r))} ${r >= 0 ? "लाभ" : "हानि"}।`, `${ORD(l, idx)}: ${rs(prices[idx])} 'ਤੇ ${pc(Math.abs(r))} ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"}।`),
      math(`${m(prices[idx])}\\times\\frac{${m(Math.abs(r))}}{100}=${m(Math.abs(amounts[idx]))},\\quad ${m(prices[idx])}${r >= 0 ? "+" : "-"}${m(Math.abs(amounts[idx]))}=${m(prices[idx + 1])}`),
    ];
  };
  const all = rates.flatMap((_, idx) => stageLine(idx));
  const ans = i.answer;
  const stageNo = num(v.selectedStage);
  const multi = (ans.match(/;/g) ?? []).length >= 1 && /(Transaction|लेन-देन|ਲੈਣ-ਦੇਣ)/i.test(ans);
  const named = /(?:Transaction|लेन-देन|ਲੈਣ-ਦੇਣ)\s*(\d+)/i.exec(ans);
  if (multi) {
    return fin([intro, ...all, T(l, `These are the amounts made by each trader, in order.`, `ये हर व्यापारी द्वारा क्रम से कमाई गई राशियाँ हैं।`, `ਇਹ ਹਰ ਵਪਾਰੀ ਵੱਲੋਂ ਕ੍ਰਮ ਨਾਲ ਕਮਾਈਆਂ ਰਕਮਾਂ ਹਨ।`)], i);
  }
  if (!named) {
    const a = num(v.firstStageNumber), b = num(v.secondStageNumber);
    const pa = prices[a], pb = prices[b];
    return fin([
      T(l, `Work out the price after each stage, one stage at a time.`, `हर चरण के बाद का मूल्य एक-एक करके निकालें।`, `ਹਰ ਪੜਾਅ ਤੋਂ ਬਾਅਦ ਦਾ ਮੁੱਲ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਕੱਢੋ।`),
      ...walk(l, c, rates, Math.max(a, b), true).lines,
      T(l, `Take the difference between the prices after stages ${a} and ${b}.`, `चरण ${a} और ${b} के बाद के मूल्यों का अंतर लें।`, `ਪੜਾਅ ${a} ਅਤੇ ${b} ਤੋਂ ਬਾਅਦ ਦੇ ਮੁੱਲਾਂ ਦਾ ਅੰਤਰ ਲਓ।`),
      math(`${m(Math.max(pa, pb))}-${m(Math.min(pa, pb))}=${m(Math.abs(pb - pa))}`),
    ], i);
  }
  const k = Number(named[1]);
  if (k === stageNo && i.qlId !== "PNL-QL-106") {
    const intro2 = i.qlId === "PNL-QL-116"
      ? T(l, `Only transaction ${k} is asked about, but its buying price depends on the stages before it, so start from the beginning.`, `केवल लेन-देन ${k} पूछा गया है, पर उसका क्रय मूल्य पहले के चरणों पर निर्भर है, इसलिए शुरू से चलें।`, `ਸਿਰਫ਼ ਲੈਣ-ਦੇਣ ${k} ਪੁੱਛਿਆ ਗਿਆ ਹੈ, ਪਰ ਉਸਦਾ ਖਰੀਦ ਮੁੱਲ ਪਹਿਲਾਂ ਦੇ ਪੜਾਵਾਂ 'ਤੇ ਨਿਰਭਰ ਹੈ, ਇਸ ਲਈ ਸ਼ੁਰੂ ਤੋਂ ਚੱਲੋ।`)
      : intro;
    return fin([intro2, ...walk(l, c, rates, k - 1, true).lines, ...stageLine(k - 1),
      T(l, `So transaction ${k} gives a ${rates[k - 1] >= 0 ? "profit" : "loss"} of ${rs(Math.abs(amounts[k - 1]))}.`, `अतः लेन-देन ${k} में ${rs(Math.abs(amounts[k - 1]))} ${rates[k - 1] >= 0 ? "लाभ" : "हानि"} होती है।`, `ਇਸ ਲਈ ਲੈਣ-ਦੇਣ ${k} ਵਿੱਚ ${rs(Math.abs(amounts[k - 1]))} ${rates[k - 1] >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਹੁੰਦੀ ਹੈ।`)], i);
  }
  return fin([
    T(l, `To compare the stages, find the money amount in each one, on that stage's own buying price.`, `चरणों की तुलना के लिए हर चरण की धनराशि उसके अपने क्रय मूल्य पर निकालें।`, `ਪੜਾਵਾਂ ਦੀ ਤੁਲਨਾ ਲਈ ਹਰ ਪੜਾਅ ਦੀ ਰਕਮ ਉਸਦੇ ਆਪਣੇ ਖਰੀਦ ਮੁੱਲ 'ਤੇ ਕੱਢੋ।`),
    math(amounts.map((a, idx) => `${m(prices[idx])}\\times\\frac{${m(Math.abs(rates[idx]))}}{100}=${m(Math.abs(a))}`).join(",\\quad ")),
    T(l, `The largest amount, whether profit or loss, is in transaction ${k}.`, `सबसे बड़ी राशि, चाहे लाभ हो या हानि, लेन-देन ${k} में है।`, `ਸਭ ਤੋਂ ਵੱਡੀ ਰਕਮ, ਭਾਵੇਂ ਮੁਨਾਫ਼ਾ ਹੋਵੇ ਜਾਂ ਘਾਟਾ, ਲੈਣ-ਦੇਣ ${k} ਵਿੱਚ ਹੈ।`),
  ], i);
};

const buyerExpense: Composer = (i) => {
  const { language: l, variables: v } = i;
  const p = num(v.purchasePrice), e = num(v.buyerExpense), r = String(v.direction) === "loss" ? -num(v.ratePercent) : num(v.ratePercent);
  const eff = p + e, sp = (eff * (100 + r)) / 100;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `The repair or other expense is part of the cost, so the effective cost is the sum.`, `मरम्मत या अन्य खर्च लागत का हिस्सा है, इसलिए प्रभावी लागत दोनों का योग है।`, `ਮੁਰੰਮਤ ਜਾਂ ਹੋਰ ਖ਼ਰਚ ਲਾਗਤ ਦਾ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਦੋਵਾਂ ਦਾ ਜੋੜ ਹੈ।`),
    math(`${m(p)}+${m(e)}=${m(eff)}`),
    T(l, `The ${pc(Math.abs(r))} ${r >= 0 ? "profit" : "loss"} is on this effective cost.`, `${pc(Math.abs(r))} ${r >= 0 ? "लाभ" : "हानि"} इसी प्रभावी लागत पर है।`, `${pc(Math.abs(r))} ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਇਸੇ ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਹੈ।`),
    math(`${m(eff)}\\times\\frac{${m(100 + r)}}{100}=${m(sp)}`),
    T(l, `So the selling price is ${rs(sp)}.`, `अतः विक्रय मूल्य ${rs(sp)} है।`, `ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp)} ਹੈ।`),
  ], i);
};

const grossToNet: Composer = (i) => {
  const { language: l, variables: v } = i;
  const gp = num(v.grossSellingPrice), c = num(v.commissionPercent), com = (gp * c) / 100, net = gp - com;
  if (!hasNum(i.answer, net)) return null;
  return fin([
    T(l, `The commission is ${pc(c)} of the gross price.`, `कमीशन सकल मूल्य का ${pc(c)} है।`, `ਕਮੀਸ਼ਨ ਕੁੱਲ ਮੁੱਲ ਦਾ ${pc(c)} ਹੈ।`),
    math(`${m(gp)}\\times\\frac{${m(c)}}{100}=${m(com)}`),
    T(l, `The dealer keeps what is left after the commission.`, `कमीशन के बाद जो बचता है वह विक्रेता को मिलता है।`, `ਕਮੀਸ਼ਨ ਤੋਂ ਬਾਅਦ ਜੋ ਬਚਦਾ ਹੈ ਉਹ ਵਿਕਰੇਤਾ ਨੂੰ ਮਿਲਦਾ ਹੈ।`),
    math(`${m(gp)}-${m(com)}=${m(net)}`),
  ], i);
};

const netToGross: Composer = (i) => {
  const { language: l, variables: v } = i;
  const net = num(v.requiredNetReceipt), c = num(v.commissionPercent), gp = (net * 100) / (100 - c);
  if (!hasNum(i.answer, gp)) return null;
  return fin([
    T(l, `After the ${pc(c)} commission, the owner keeps ${pc(100 - c)} of the gross price.`, `${pc(c)} कमीशन के बाद मालिक के पास सकल मूल्य का ${pc(100 - c)} बचता है।`, `${pc(c)} ਕਮੀਸ਼ਨ ਤੋਂ ਬਾਅਦ ਮਾਲਕ ਕੋਲ ਕੁੱਲ ਮੁੱਲ ਦਾ ${pc(100 - c)} ਬਚਦਾ ਹੈ।`),
    math(`${m(100 - c)}\\%\\ =\\ ${m(net)}`),
    math(`\\frac{${m(net)}}{${m(100 - c)}}\\times100=${m(gp)}`),
    T(l, `So the gross sale price must be ${rs(gp)}.`, `अतः सकल विक्रय मूल्य ${rs(gp)} होना चाहिए।`, `ਇਸ ਲਈ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ${rs(gp)} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
  ], i);
};

const middleTrader: Composer = (i) => {
  const { language: l, variables: v } = i;
  const p = num(v.purchasePrice), e = num(v.buyerExpense), gp = num(v.grossSellingPrice), c = num(v.commissionPercent);
  const cost = p + e, com = (gp * c) / 100, net = gp - com;
  const tail = totalsToResult(l, cost, net, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `The trader's cost includes the extra expense.`, `व्यापारी की लागत में अतिरिक्त खर्च भी शामिल है।`, `ਵਪਾਰੀ ਦੀ ਲਾਗਤ ਵਿੱਚ ਵਾਧੂ ਖ਼ਰਚ ਵੀ ਸ਼ਾਮਲ ਹੈ।`),
    math(`${m(p)}+${m(e)}=${m(cost)}`),
    T(l, `The commission is ${pc(c)} of the gross price and is taken off what the trader receives.`, `कमीशन सकल मूल्य का ${pc(c)} है और व्यापारी को मिलने वाली राशि से कटता है।`, `ਕਮੀਸ਼ਨ ਕੁੱਲ ਮੁੱਲ ਦਾ ${pc(c)} ਹੈ ਅਤੇ ਵਪਾਰੀ ਨੂੰ ਮਿਲਣ ਵਾਲੀ ਰਕਮ ਵਿੱਚੋਂ ਕੱਟਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`${m(gp)}-${m(gp)}\\times\\frac{${m(c)}}{100}=${m(net)}`),
    ...tail], i);
};

export const CP004_COMPOSERS: Record<string, Composer> = {
  INITIAL_CP_AND_STAGES_TO_FINAL_SP: chainToFinalSp,
  FINAL_SP_AND_STAGES_TO_INITIAL_CP: finalToInitial,
  INITIAL_CP_AND_STAGES_TO_INTERMEDIATE_PRICE: chainToIntermediate,
  STAGES_TO_OVERALL_RATE: stagesToOverall,
  INITIAL_FINAL_KNOWN_STAGES_TO_MISSING_RATE: missingRate,
  EQUAL_RATE_N_STAGE_TO_FINAL_SP: equalRateStages,
  CHAIN_TO_STAGE_LEDGER: ledger,
  BUYER_EXPENSE_THEN_RATE_TO_SP: buyerExpense,
  GROSS_SP_AND_COMMISSION_TO_NET_RECEIPT: grossToNet,
  NET_TARGET_AND_COMMISSION_TO_GROSS_SP: netToGross,
  MIDDLE_TRADER_NET_RESULT: middleTrader,
};
