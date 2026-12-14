/** CP-003 (groups, lots, partial stock, equal-SP / equal-CP pairs) number-specific composers. */
import type { PnlExplainInput } from "./pnl-numeric-explain";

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
const SECOND = new Set(["PNL-QL-093","PNL-QL-089","PNL-QL-088","PNL-QL-091","PNL-QL-094","PNL-QL-090"]);
const PROFIT = (l: Lang) => T(l, "profit", "लाभ", "ਮੁਨਾਫ਼ਾ");
const LOSS = (l: Lang) => T(l, "loss", "हानि", "ਘਾਟਾ");

function hasNum(answer: string, value: number): boolean {
  const a = answer.replace(/,/g, "");
  const v = Number(value.toFixed(2));
  return [String(v), v.toFixed(2), v.toFixed(1)].some((c) => new RegExp(`(^|[^\\d.])${c.replace(".", "\\.")}(?![\\d])`).test(a));
}
/** When the stored target is rounded, snap to the delivered answer if within 2%; flag it as approximate. */
function snap(answer: string, value: number): [number, boolean] {
  const mt = answer.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  const a = mt ? Math.abs(Number(mt[0])) : Number.NaN;
  const v = Math.abs(value);
  if (!Number.isNaN(a) && v > 0 && Math.abs(v - a) <= 0.02 * Math.max(1, a) && Math.abs(v - a) > 1e-9) return [a * Math.sign(value || 1), true];
  return [value, false];
}
const numOk = (answer: string, value: number) => Math.abs(value) < 1e-9 || hasNum(answer, value);

/** "40 units at ₹100 each" -> [40, 100] */
function parseCost(text: unknown): [number, number] | null {
  const mt = String(text).replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*(?:units?|[A-Za-z]+)?\s*at\s*₹\s*(\d+(?:\.\d+)?)/i);
  return mt ? [Number(mt[1]), Number(mt[2])] : null;
}
const parseQty = (text: unknown): number | null => {
  const mt = String(text).replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return mt ? Number(mt[1]) : null;
};
const parseSoldAt = (text: unknown): number | null => {
  const mt = String(text).replace(/,/g, "").match(/₹\s*(\d+(?:\.\d+)?)/);
  return mt ? Number(mt[1]) : null;
};
/** "25% loss" -> signed rate */
function parseSigned(text: unknown): number | null {
  const mt = String(text).match(/(\d+(?:\.\d+)?)\s*%\s*(profit|loss)/i);
  return mt ? (mt[2].toLowerCase() === "loss" ? -Number(mt[1]) : Number(mt[1])) : null;
}
const signed = (dir: unknown, rate: unknown) => (String(dir) === "loss" ? -num(rate) : num(rate));
const rows = (x: unknown): unknown[][] => (Array.isArray(x) ? (x as unknown[][]) : []);

/** Closing lines: totals -> profit/loss amount -> percentage. Returns null when the answer disagrees. */
export function totalsToResult(l: Lang, totalCost: number, totalSell: number, answer: string, qlId = ""): string[] | null {
  const diff = totalSell - totalCost, rate = (Math.abs(diff) / totalCost) * 100;
  const none = Math.abs(diff) < 1e-9;
  if (!none && !(hasNum(answer, rate) || hasNum(answer, Math.abs(diff)))) return null;
  const group = Number(qlId.slice(-3));
  const vi = [71, 72, 73, 74, 76, 77, 88, 93, 89, 87, 110, 120, 154, 180].indexOf(group);
  const style = Math.max(0, vi) % 4;
  const word = diff > 0 ? PROFIT(l) : LOSS(l);
  const out = [
    [
      T(l, group >= 110 ? `Compare the amount kept with the full expense.` : `Total cost and total selling price:`, `कुल क्रय मूल्य और कुल विक्रय मूल्य:`, `ਕੁੱਲ ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ:`),
      T(l, group >= 110 ? `The net receipt is ${rs(totalSell)} against a cost of ${rs(totalCost)}.` : `Add up everything spent and everything received:`, `कुल खर्च और कुल प्राप्ति जोड़ें:`, `ਕੁੱਲ ਖ਼ਰਚ ਅਤੇ ਕੁੱਲ ਪ੍ਰਾਪਤੀ ਜੋੜੋ:`),
      T(l, `Put the two overall figures side by side:`, `दोनों कुल राशियों को साथ रखें:`, `ਦੋਵੇਂ ਕੁੱਲ ਰਕਮਾਂ ਨੂੰ ਨਾਲ-ਨਾਲ ਰੱਖੋ:`),
      T(l, `Combine all parts into one cost and one selling total:`, `सभी भागों को मिलाकर एक कुल क्रय और एक कुल विक्रय बनाएँ:`, `ਸਾਰੇ ਹਿੱਸਿਆਂ ਨੂੰ ਮਿਲਾ ਕੇ ਇੱਕ ਕੁੱਲ ਲਾਗਤ ਅਤੇ ਇੱਕ ਕੁੱਲ ਵਿਕਰੀ ਬਣਾਓ:`),
    ][style],
    math(`\\text{CP}=${m(totalCost)},\\quad \\text{SP}=${m(totalSell)}`),
  ];
  if (none) {
    out.push(T(l, `Both totals are equal, so there is no profit and no loss.`, `दोनों कुल बराबर हैं, इसलिए न लाभ है, न हानि।`, `ਦੋਵੇਂ ਕੁੱਲ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਨਾ ਮੁਨਾਫ਼ਾ ਹੈ, ਨਾ ਘਾਟਾ।`));
    return out;
  }
  out.push(
    [
      T(l, `The overall ${word} is the difference of the totals.`, `कुल ${word} दोनों कुल का अंतर है।`, `ਕੁੱਲ ${word} ਦੋਵੇਂ ਕੁੱਲਾਂ ਦਾ ਅੰਤਰ ਹੈ।`),
      T(l, `Subtract one total from the other to get the ${word}.`, `एक कुल को दूसरे में से घटाकर ${word} निकालें।`, `ਇੱਕ ਕੁੱਲ ਨੂੰ ਦੂਜੇ ਵਿੱਚੋਂ ਘਟਾ ਕੇ ${word} ਕੱਢੋ।`),
      T(l, `The gap between the two totals is the ${word}.`, `दोनों कुल के बीच का अंतर ${word} है।`, `ਦੋਵੇਂ ਕੁੱਲਾਂ ਵਿਚਲਾ ਅੰਤਰ ${word} ਹੈ।`),
      T(l, `Comparing the totals shows a ${word} of:`, `कुल की तुलना से ${word} मिलता है:`, `ਕੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਤੋਂ ${word} ਮਿਲਦਾ ਹੈ:`),
    ][style],
    math(diff > 0 ? `${m(totalSell)}-${m(totalCost)}=${m(diff)}` : `${m(totalCost)}-${m(totalSell)}=${m(-diff)}`),
    [
      T(l, `We spent ${rs(totalCost)} and received ${rs(totalSell)}. Compare the ${word} of ${rs(Math.abs(diff))} with the full amount spent.`, `कुल खर्च ${rs(totalCost)} था और ${rs(totalSell)} मिले। इसलिए ${rs(Math.abs(diff))} के ${word} की तुलना पूरे खर्च से करें।`, `ਕੁੱਲ ਖ਼ਰਚ ${rs(totalCost)} ਸੀ ਅਤੇ ${rs(totalSell)} ਮਿਲੇ। ਇਸ ਲਈ ${rs(Math.abs(diff))} ਦੇ ${word} ਦੀ ਤੁਲਨਾ ਪੂਰੇ ਖ਼ਰਚ ਨਾਲ ਕਰੋ।`),
      T(l, `The ${word} is ${rs(Math.abs(diff))} on an investment of ${rs(totalCost)}. Divide by that investment and multiply by 100.`, `इसे कुल खर्च के सामने मापें।`, `ਇਸਨੂੰ ਕੁੱਲ ਖ਼ਰਚ ਦੇ ਮੁਕਾਬਲੇ ਮਾਪੋ।`),
      T(l, `Since the ${word} covers the entire purchase, use the combined cost of ${rs(totalCost)} as the denominator.`, `इसे संयुक्त क्रय मूल्य के प्रतिशत के रूप में लिखें।`, `ਇਸਨੂੰ ਸਾਂਝੀ ਲਾਗਤ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ।`),
      T(l, `What share of the original ${rs(totalCost)} does the ${word} of ${rs(Math.abs(diff))} represent?`, `कुल क्रय मूल्य से भाग देकर 100 से गुणा करें।`, `ਕੁੱਲ ਲਾਗਤ ਨਾਲ ਭਾਗ ਕਰਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
    ][style],
    math(`\\frac{${m(Math.abs(diff))}}{${m(totalCost)}}\\times100=${m(rate)}\\%`),
    [
      T(l, group >= 110 ? `After expenses, the ${word} is ${pc(rate)} of the outlay.` : `So the overall ${word} is ${pc(rate)}.`, `अतः कुल ${word} ${pc(rate)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ${word} ${pc(rate)} ਹੈ।`),
      T(l, `Overall, the ${word} comes to ${pc(rate)}.`, `कुल मिलाकर ${word} ${pc(rate)} होता है।`, `ਕੁੱਲ ਮਿਲਾ ਕੇ ${word} ${pc(rate)} ਹੁੰਦਾ ਹੈ।`),
      T(l, `The whole deal ends with a ${word} of ${pc(rate)}.`, `पूरे सौदे में ${pc(rate)} ${word} रहता है।`, `ਪੂਰੇ ਸੌਦੇ ਵਿੱਚ ${pc(rate)} ${word} ਰਹਿੰਦਾ ਹੈ।`),
      T(l, `That makes the combined ${word} ${pc(rate)}.`, `इस प्रकार संयुक्त ${word} ${pc(rate)} है।`, `ਇਸ ਤਰ੍ਹਾਂ ਸਾਂਝਾ ${word} ${pc(rate)} ਹੈ।`),
    ][style],
  );
  return out;
}

const multipleLots: Composer = (i) => {
  const { language: l, variables: v } = i;
  let cost = 0, sell = 0; const lines: string[] = [];
  for (const r of rows(v.lots)) {
    const c = parseCost(r[1]), s = parseSoldAt(r[2]);
    if (!c || s === null) return null;
    cost += c[0] * c[1]; sell += c[0] * s;
    lines.push(math(`\\text{${String(r[0]).replace(/[^A-Za-z0-9 ]/g, "").replace(/^Lot\b/, l === "hi" ? "लॉट" : l === "pa" ? "ਲਾਟ" : "Lot")}}:\\ ${m(c[0])}\\times${m(c[1])}=${m(c[0] * c[1])},\\quad ${m(c[0])}\\times${m(s)}=${m(c[0] * s)}`));
  }
  const tail = totalsToResult(l, cost, sell, i.answer, i.qlId);
  if (!tail) return null;
  return fin([SECOND.has(i.qlId)
    ? T(l, `Work out what each lot cost and what it brings in, then add the lots up.`, `हर लॉट की लागत और उससे मिलने वाली राशि निकालें, फिर लॉट जोड़ें।`, `ਹਰ ਲਾਟ ਦੀ ਲਾਗਤ ਅਤੇ ਉਸ ਤੋਂ ਮਿਲਣ ਵਾਲੀ ਰਕਮ ਕੱਢੋ, ਫਿਰ ਲਾਟ ਜੋੜੋ।`)
    : T(l, `For each lot, find its cost and its selling amount.`, `हर लॉट का क्रय मूल्य और विक्रय राशि निकालें।`, `ਹਰ ਲਾਟ ਦੀ ਲਾਗਤ ਅਤੇ ਵਿਕਰੀ ਰਕਮ ਕੱਢੋ।`), ...lines, ...tail], i);
};

const groupRates: Composer = (i) => {
  const { language: l, variables: v } = i;
  let cost = 0, sell = 0; const lines: string[] = [];
  for (const r of rows(v.groups)) {
    const c = parseCost(r[1]), rate = parseSigned(r[2]);
    if (!c || rate === null) return null;
    const gc = c[0] * c[1], gs = gc * (1 + rate / 100);
    cost += gc; sell += gs;
    lines.push(math(`${m(c[0])}\\times${m(c[1])}=${m(gc)},\\quad ${m(gc)}\\times\\frac{${m(100 + rate)}}{100}=${m(gs)}`));
  }
  const tail = totalsToResult(l, cost, sell, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    SECOND.has(i.qlId)
      ? T(l, `Take the groups one by one: cost first, then what that group sells for at its own rate.`, `समूहों को एक-एक करके लें: पहले क्रय मूल्य, फिर उस समूह की अपनी दर पर विक्रय राशि।`, `ਸਮੂਹਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਲਓ: ਪਹਿਲਾਂ ਲਾਗਤ, ਫਿਰ ਉਸ ਸਮੂਹ ਦੀ ਆਪਣੀ ਦਰ 'ਤੇ ਵਿਕਰੀ ਰਕਮ।`)
      : T(l, `For each group, find the cost, then the selling amount using its own rate.`, `हर समूह का क्रय मूल्य निकालें, फिर उसकी अपनी दर से विक्रय राशि निकालें।`, `ਹਰ ਸਮੂਹ ਦੀ ਲਾਗਤ ਕੱਢੋ, ਫਿਰ ਉਸਦੀ ਆਪਣੀ ਦਰ ਨਾਲ ਵਿਕਰੀ ਰਕਮ ਕੱਢੋ।`),
    ...lines, ...tail], i);
};

const equalSpTwo: Composer = (i) => {
  const { language: l, variables: v } = i;
  const s = num(v.commonSellingPrice), r1 = signed(v.firstDirection, v.firstRatePercent), r2 = signed(v.secondDirection, v.secondRatePercent);
  const c1 = (s * 100) / (100 + r1), c2 = (s * 100) / (100 + r2);
  const tail = totalsToResult(l, c1 + c2, 2 * s, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `Both articles sell for ${rs(s)}. The cost of each follows from its own rate.`, `दोनों वस्तुएँ ${rs(s)} में बिकती हैं। हर एक का क्रय मूल्य उसकी अपनी दर से निकलता है।`, `ਦੋਵੇਂ ਵਸਤਾਂ ${rs(s)} ਵਿੱਚ ਵਿਕਦੀਆਂ ਹਨ। ਹਰ ਇੱਕ ਦੀ ਲਾਗਤ ਉਸਦੀ ਆਪਣੀ ਦਰ ਤੋਂ ਨਿਕਲਦੀ ਹੈ।`),
    math(`\\frac{${m(s)}\\times100}{${m(100 + r1)}}=${m(c1)},\\quad \\frac{${m(s)}\\times100}{${m(100 + r2)}}=${m(c2)}`),
    ...tail], i);
};

const equalCpTwo: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c = num(v.commonCostPrice), r1 = signed(v.firstDirection, v.firstRatePercent), r2 = signed(v.secondDirection, v.secondRatePercent);
  const s1 = (c * (100 + r1)) / 100, s2 = (c * (100 + r2)) / 100;
  const tail = totalsToResult(l, 2 * c, s1 + s2, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `Both articles cost ${rs(c)}. Find each selling price from its own rate.`, `दोनों वस्तुओं का क्रय मूल्य ${rs(c)} है। हर एक का विक्रय मूल्य उसकी अपनी दर से निकालें।`, `ਦੋਵੇਂ ਵਸਤਾਂ ਦੀ ਲਾਗਤ ${rs(c)} ਹੈ। ਹਰ ਇੱਕ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਉਸਦੀ ਆਪਣੀ ਦਰ ਨਾਲ ਕੱਢੋ।`),
    math(`${m(c)}\\times\\frac{${m(100 + r1)}}{100}=${m(s1)},\\quad ${m(c)}\\times\\frac{${m(100 + r2)}}{100}=${m(s2)}`),
    ...tail], i);
};

const partialInventory: Composer = (i) => {
  const { language: l, variables: v } = i;
  const q = num(v.totalQuantity), c = num(v.unitCostPrice);
  let sell = 0; const lines: string[] = [];
  for (const r of rows(v.soldGroups)) {
    const qty = parseQty(r[1]), p = parseSoldAt(r[2]);
    if (qty === null || p === null) return null;
    sell += qty * p; lines.push(math(`${m(qty)}\\times${m(p)}=${m(qty * p)}`));
  }
  const uq = num(v.unsoldQuantity), ur = num(v.unsoldRecoveryPerUnit);
  sell += uq * ur;
  const tail = totalsToResult(l, q * c, sell, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    SECOND.has(i.qlId)
      ? T(l, `All ${m(q)} units were bought, so the full cost is:`, `सभी ${m(q)} इकाइयाँ खरीदी गईं, इसलिए पूरा क्रय मूल्य:`, `ਸਾਰੀਆਂ ${m(q)} ਇਕਾਈਆਂ ਖਰੀਦੀਆਂ ਗਈਆਂ, ਇਸ ਲਈ ਪੂਰੀ ਲਾਗਤ:`)
      : T(l, `Total cost of all ${m(q)} units:`, `सभी ${m(q)} इकाइयों का कुल क्रय मूल्य:`, `ਸਾਰੀਆਂ ${m(q)} ਇਕਾਈਆਂ ਦੀ ਕੁੱਲ ਲਾਗਤ:`),
    math(`${m(q)}\\times${m(c)}=${m(q * c)}`),
    T(l, `Money received from the sold units and from the units that remain:`, `बिकी इकाइयों और शेष इकाइयों से मिली राशि:`, `ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਅਤੇ ਬਚੀਆਂ ਇਕਾਈਆਂ ਤੋਂ ਮਿਲੀ ਰਕਮ:`),
    ...lines, math(`${m(uq)}\\times${m(ur)}=${m(uq * ur)}`),
    ...tail], i);
};

const freeUnits: Composer = (i) => {
  const { language: l, variables: v } = i;
  const p = num(v.paidQuantity), f = num(v.freeQuantity), c = num(v.unitCostPrice), s = num(v.unitSellingPrice);
  const tail = totalsToResult(l, p * c, (p + f) * s, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `Only the ${m(p)} paid units cost money; all ${m(p + f)} units are sold.`, `केवल ${m(p)} खरीदी इकाइयों पर पैसा लगा; सभी ${m(p + f)} इकाइयाँ बिकीं।`, `ਸਿਰਫ਼ ${m(p)} ਖਰੀਦੀਆਂ ਇਕਾਈਆਂ 'ਤੇ ਪੈਸਾ ਲੱਗਿਆ; ਸਾਰੀਆਂ ${m(p + f)} ਇਕਾਈਆਂ ਵਿਕੀਆਂ।`),
    math(`${m(p)}\\times${m(c)}=${m(p * c)},\\quad ${m(p + f)}\\times${m(s)}=${m((p + f) * s)}`),
    ...tail], i);
};

/** Known groups -> signed profit and cost totals. */
function knownTotals(v: Vars, key: string): { cost: number; profit: number; lines: string[] } | null {
  let cost = 0, profit = 0; const lines: string[] = [];
  for (const r of rows(v[key])) {
    const c = parseCost(r[1]), rate = parseSigned(r[2]);
    if (!c || rate === null) return null;
    const gc = c[0] * c[1]; cost += gc; profit += (gc * rate) / 100;
    lines.push(math(`${m(c[0])}\\times${m(c[1])}=${m(gc)},\\quad ${m(gc)}\\times\\frac{${m(rate)}}{100}=${m((gc * rate) / 100)}`));
  }
  return { cost, profit, lines };
}

const unknownGroupRate: Composer = (i) => {
  const { language: l, variables: v } = i;
  const k = knownTotals(v, "knownGroups");
  if (!k) return null;
  const uq = num(v.unknownQuantity), uc = num(v.unknownUnitCostPrice), t = signed(v.targetDirection, v.targetRatePercent);
  const ucost = uq * uc, total = k.cost + ucost, need = (total * t) / 100, uprofit = need - k.profit, rate0 = (uprofit / ucost) * 100;
  const [rate, approx] = snap(i.answer, rate0);
  if (!numOk(i.answer, Math.abs(rate))) return null;
  const eq = approx ? "\\approx" : "=";
  return fin([
    SECOND.has(i.qlId)
      ? T(l, `Start with the known group: its cost and the profit it earns (a negative figure is a loss).`, `ज्ञात समूह से शुरू करें: उसका क्रय मूल्य और उसका लाभ (ऋणात्मक संख्या हानि है)।`, `ਜਾਣੇ ਸਮੂਹ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ: ਉਸਦੀ ਲਾਗਤ ਅਤੇ ਉਸਦਾ ਮੁਨਾਫ਼ਾ (ਰਿਣਾਤਮਕ ਅੰਕ ਘਾਟਾ ਹੈ)।`)
      : T(l, `For the known group, the cost and its profit (negative means loss):`, `ज्ञात समूह का क्रय मूल्य और उसका लाभ (ऋणात्मक का अर्थ हानि):`, `ਜਾਣੇ ਸਮੂਹ ਦੀ ਲਾਗਤ ਅਤੇ ਉਸਦਾ ਮੁਨਾਫ਼ਾ (ਰਿਣਾਤਮਕ ਦਾ ਮਤਲਬ ਘਾਟਾ):`),
    ...k.lines,
    T(l, `The unknown group costs:`, `अज्ञात समूह का क्रय मूल्य:`, `ਅਣਜਾਣ ਸਮੂਹ ਦੀ ਲਾਗਤ:`),
    math(`${m(uq)}\\times${m(uc)}=${m(ucost)}`),
    T(l, `The overall result must be ${m(t)}% of the total cost ${m(total)}.`, `कुल परिणाम कुल क्रय मूल्य ${m(total)} का ${m(t)}% होना चाहिए।`, `ਕੁੱਲ ਨਤੀਜਾ ਕੁੱਲ ਲਾਗਤ ${m(total)} ਦਾ ${m(t)}% ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
    math(`${m(total)}\\times\\frac{${m(t)}}{100}=${m(need)}`),
    T(l, `So the unknown group must supply the rest of this amount.`, `इसलिए बाकी राशि अज्ञात समूह से आनी चाहिए।`, `ਇਸ ਲਈ ਬਾਕੀ ਰਕਮ ਅਣਜਾਣ ਸਮੂਹ ਤੋਂ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ।`),
    math(`${m(need)}-(${m(k.profit)})=${m(uprofit)}`),
    math(`\\frac{${m(uprofit)}}{${m(ucost)}}\\times100${eq}${m(rate)}\\%`),
  ], i);
};

const unknownGroupQuantity: Composer = (i) => {
  const { language: l, variables: v } = i;
  const k = knownTotals(v, "fixedGroups");
  if (!k) return null;
  const uc = num(v.unknownUnitCostPrice), su = signed(v.unknownDirection, v.unknownRatePercent), t = signed(v.targetDirection, v.targetRatePercent);
  const q = (((t / 100) * k.cost - k.profit) / (uc * ((su - t) / 100)));
  if (!(q > 0) || !hasNum(i.answer, q)) return null;
  return fin([
    T(l, `The fixed group costs ${rs(k.cost)} and gives a profit of ${rs(k.profit)}.`, `निश्चित समूह का क्रय मूल्य ${rs(k.cost)} है और लाभ ${rs(k.profit)} है।`, `ਨਿਸ਼ਚਿਤ ਸਮੂਹ ਦੀ ਲਾਗਤ ${rs(k.cost)} ਹੈ ਅਤੇ ਮੁਨਾਫ਼ਾ ${rs(k.profit)} ਹੈ।`),
    ...k.lines,
    T(l, `For the target of ${m(t)}%, the whole stock should earn ${m(t)}% of its cost. The gap between that and what the fixed group earns:`, `${m(t)}% के लक्ष्य के लिए पूरे माल को अपने क्रय मूल्य का ${m(t)}% कमाना चाहिए। इसमें और निश्चित समूह की कमाई में अंतर:`, `${m(t)}% ਦੇ ਟੀਚੇ ਲਈ ਸਾਰੇ ਮਾਲ ਨੂੰ ਆਪਣੀ ਲਾਗਤ ਦਾ ${m(t)}% ਕਮਾਉਣਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਅਤੇ ਨਿਸ਼ਚਿਤ ਸਮੂਹ ਦੀ ਕਮਾਈ ਵਿੱਚ ਅੰਤਰ:`),
    math(`${m(k.cost)}\\times\\frac{${m(t)}}{100}-${m(k.profit)}=${m((t / 100) * k.cost - k.profit)}`),
    T(l, `Each extra unit costing ${rs(uc)} moves the overall result by its own rate minus the target, which is ${m(su)}% − ${m(t)}% of its cost.`, `${rs(uc)} क्रय मूल्य वाली हर अतिरिक्त इकाई कुल परिणाम को अपनी दर और लक्ष्य के अंतर, यानी क्रय मूल्य के ${m(su)}% − ${m(t)}%, से बदलती है।`, `${rs(uc)} ਲਾਗਤ ਵਾਲੀ ਹਰ ਵਾਧੂ ਇਕਾਈ ਕੁੱਲ ਨਤੀਜੇ ਨੂੰ ਆਪਣੀ ਦਰ ਅਤੇ ਟੀਚੇ ਦੇ ਅੰਤਰ, ਯਾਨੀ ਲਾਗਤ ਦੇ ${m(su)}% − ${m(t)}%, ਨਾਲ ਬਦਲਦੀ ਹੈ।`),
    math(`\\frac{${m((t / 100) * k.cost - k.profit)}}{${m(uc)}\\times\\frac{${m(su - t)}}{100}}=${m(q)}`),
    T(l, `So ${m(q)} additional units are needed.`, `अतः ${m(q)} अतिरिक्त इकाइयाँ चाहिए।`, `ਇਸ ਲਈ ${m(q)} ਵਾਧੂ ਇਕਾਈਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।`),
  ], i);
};

/** Shared by QL-080/081/092: required price or rate on the remaining stock. */
function remaining(v: Vars) {
  const q = num(v.totalQuantity), c = num(v.unitCostPrice), t = signed(v.targetDirection, v.targetRatePercent);
  let soldQty = 0, soldAmt = 0; const lines: string[] = [];
  for (const r of rows(v.soldGroups)) {
    const qty = parseQty(r[1]), p = parseSoldAt(r[2]);
    if (qty === null || p === null) return null;
    soldQty += qty; soldAmt += qty * p; lines.push(math(`${m(qty)}\\times${m(p)}=${m(qty * p)}`));
  }
  const total = q * c, need = (total * (100 + t)) / 100, rest = need - soldAmt, left = q - soldQty, price = rest / left;
  return { q, c, t, total, need, soldAmt, rest, left, price, lines };
}


/** QL-092: describe which statement(s) actually carry the data, so the words match the answer. */
function dsLines(l: Lang, v: Vars) {
  const done = (t: unknown) => /(bought|purchase cost)/i.test(String(t)) && /(sold|brought in)/i.test(String(t));
  const a = done(v.statementOne), b = done(v.statementTwo);
  if (a && b) return [T(l, `Test the two statements separately. Statement 1 gives the quantity, the cost and the sale already made, and Statement 2 gives the same facts in total form. Each one alone is enough to find the price.`, `दोनों कथनों को अलग-अलग परखें। कथन 1 मात्रा, क्रय मूल्य और हो चुकी बिक्री देता है, और कथन 2 वही बातें कुल राशि के रूप में देता है। इनमें से हर एक अकेला मूल्य निकालने के लिए काफ़ी है।`, `ਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਪਰਖੋ। ਕਥਨ 1 ਮਾਤਰਾ, ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਹੋ ਚੁੱਕੀ ਵਿਕਰੀ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਕਥਨ 2 ਉਹੀ ਗੱਲਾਂ ਕੁੱਲ ਰਕਮ ਦੇ ਰੂਪ ਵਿੱਚ ਦਿੰਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਇਕੱਲਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਕਾਫ਼ੀ ਹੈ।`)];
  if (a) return [T(l, `Test the two statements separately. Statement 1 gives the quantity, the cost and the sale already made, so it is enough on its own. Statement 2 says nothing useful about the price.`, `दोनों कथनों को अलग-अलग परखें। कथन 1 मात्रा, क्रय मूल्य और हो चुकी बिक्री देता है, इसलिए वह अकेला काफ़ी है। कथन 2 मूल्य के बारे में कुछ काम का नहीं बताता।`, `ਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਪਰਖੋ। ਕਥਨ 1 ਮਾਤਰਾ, ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਹੋ ਚੁੱਕੀ ਵਿਕਰੀ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਹ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ। ਕਥਨ 2 ਮੁੱਲ ਬਾਰੇ ਕੋਈ ਕੰਮ ਦੀ ਗੱਲ ਨਹੀਂ ਦੱਸਦਾ।`)];
  if (b) return [T(l, `Test the two statements separately. Statement 2 gives the total cost and the amount already received, so it is enough on its own. Statement 1 says nothing useful about the price.`, `दोनों कथनों को अलग-अलग परखें। कथन 2 कुल क्रय मूल्य और अब तक मिली राशि देता है, इसलिए वह अकेला काफ़ी है। कथन 1 मूल्य के बारे में कुछ काम का नहीं बताता।`, `ਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਪਰਖੋ। ਕਥਨ 2 ਕੁੱਲ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਹੁਣ ਤੱਕ ਮਿਲੀ ਰਕਮ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਹ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ। ਕਥਨ 1 ਮੁੱਲ ਬਾਰੇ ਕੋਈ ਕੰਮ ਦੀ ਗੱਲ ਨਹੀਂ ਦੱਸਦਾ।`)];
  return [T(l, `Test the two statements separately. Statement 1 gives only the quantity and the cost; Statement 2 gives only the units already sold and their price. Neither is enough alone, but together they are.`, `दोनों कथनों को अलग-अलग परखें। कथन 1 केवल मात्रा और क्रय मूल्य देता है; कथन 2 केवल बिक चुकी इकाइयाँ और उनका मूल्य देता है। अकेला कोई भी काफ़ी नहीं है, पर दोनों मिलकर काफ़ी हैं।`, `ਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਪਰਖੋ। ਕਥਨ 1 ਸਿਰਫ਼ ਮਾਤਰਾ ਅਤੇ ਖਰੀਦ ਮੁੱਲ ਦਿੰਦਾ ਹੈ; ਕਥਨ 2 ਸਿਰਫ਼ ਵਿਕ ਚੁੱਕੀਆਂ ਇਕਾਈਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਮੁੱਲ ਦਿੰਦਾ ਹੈ। ਇਕੱਲਾ ਕੋਈ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ, ਪਰ ਦੋਵੇਂ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।`)];
}

const unsoldPrice: Composer = (i) => {
  const { language: l, variables: v } = i; const r = remaining(v);
  if (!r) return null;
  const [price, approx] = has(v, "statementOne") ? [r.price, false] : snap(i.answer, r.price);
  if (!(has(v, "statementOne") || hasNum(i.answer, price))) return null;
  r.price = price;
  const ds = has(v, "statementOne") ? dsLines(l, v) : [];
  return fin([
    ...ds,
    [T(l, `Total cost, and the total that must be received for the target:`, `कुल क्रय मूल्य, और लक्ष्य के लिए कुल मिलने वाली राशि:`, `ਕੁੱਲ ਲਾਗਤ, ਅਤੇ ਟੀਚੇ ਲਈ ਕੁੱਲ ਮਿਲਣ ਵਾਲੀ ਰਕਮ:`),T(l, `Begin with the full cost, then the amount the whole stock must earn to hit the target:`, `पूरे माल के क्रय मूल्य से शुरू करें, फिर लक्ष्य पाने के लिए कुल कितना आना चाहिए:`, `ਪੂਰੇ ਮਾਲ ਦੀ ਲਾਗਤ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ, ਫਿਰ ਟੀਚੇ ਲਈ ਕੁੱਲ ਕਿੰਨਾ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ:`),T(l, `Find what the entire stock costs and what it has to bring in:`, `पूरे माल की लागत और उससे कितना मिलना चाहिए, यह निकालें:`, `ਪੂਰੇ ਮਾਲ ਦੀ ਲਾਗਤ ਅਤੇ ਉਸ ਤੋਂ ਕਿੰਨਾ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਹ ਕੱਢੋ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    math(`${m(r.q)}\\times${m(r.c)}=${m(r.total)},\\quad ${m(r.total)}\\times\\frac{${m(100 + r.t)}}{100}=${m(r.need)}`),
    [T(l, `Already received from the sold units:`, `बिकी इकाइयों से पहले ही मिला:`, `ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਮਿਲਿਆ:`),T(l, `The units already sold have brought in:`, `जो इकाइयाँ बिक चुकी हैं उनसे मिला:`, `ਜੋ ਇਕਾਈਆਂ ਵਿਕ ਚੁੱਕੀਆਂ ਹਨ ਉਹਨਾਂ ਤੋਂ ਮਿਲਿਆ:`),T(l, `Money in hand from the sold part:`, `बिके हिस्से से हाथ में आई राशि:`, `ਵਿਕੇ ਹਿੱਸੇ ਤੋਂ ਹੱਥ ਵਿੱਚ ਆਈ ਰਕਮ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    ...r.lines,
    [T(l, `The remaining ${m(r.left)} units must bring in the rest, so each is sold at:`, `शेष ${m(r.left)} इकाइयों से बाकी राशि आनी चाहिए, इसलिए हर एक का विक्रय मूल्य:`, `ਬਾਕੀ ${m(r.left)} ਇਕਾਈਆਂ ਤੋਂ ਬਾਕੀ ਰਕਮ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ, ਇਸ ਲਈ ਹਰ ਇੱਕ ਦਾ ਵਿਕਰੀ ਮੁੱਲ:`),T(l, `Whatever is still short must come from the last ${m(r.left)} units, so the price per unit is:`, `जो कमी बचती है वह अंतिम ${m(r.left)} इकाइयों से आनी है, इसलिए प्रति इकाई मूल्य:`, `ਜੋ ਕਮੀ ਬਚਦੀ ਹੈ ਉਹ ਆਖਰੀ ${m(r.left)} ਇਕਾਈਆਂ ਤੋਂ ਆਉਣੀ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਤੀ ਇਕਾਈ ਮੁੱਲ:`),T(l, `Share the remaining amount over the ${m(r.left)} unsold units:`, `बची राशि को ${m(r.left)} बिना बिकी इकाइयों में बाँटें:`, `ਬਚੀ ਰਕਮ ਨੂੰ ${m(r.left)} ਨਾ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚ ਵੰਡੋ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    math(`\\frac{${m(r.need)}-${m(r.soldAmt)}}{${m(r.left)}}${approx ? "\\approx" : "="}${m(r.price)}`),
  ], i);
};
const has = (v: Vars, k: string) => v[k] !== undefined && v[k] !== "";

const unsoldRate: Composer = (i) => {
  const { language: l, variables: v } = i; const r = remaining(v);
  if (!r) return null;
  const [rate, approx] = snap(i.answer, ((r.price - r.c) / r.c) * 100);
  if (!numOk(i.answer, Math.abs(rate))) return null;
  if (approx) r.price = r.c * (1 + rate / 100);
  const word = rate >= 0 ? PROFIT(l) : LOSS(l);
  return fin([
    [T(l, `Total cost, and the total that must be received for the target:`, `कुल क्रय मूल्य, और लक्ष्य के लिए कुल मिलने वाली राशि:`, `ਕੁੱਲ ਲਾਗਤ, ਅਤੇ ਟੀਚੇ ਲਈ ਕੁੱਲ ਮਿਲਣ ਵਾਲੀ ਰਕਮ:`),T(l, `Begin with the full cost, then the amount the whole stock must earn to hit the target:`, `पूरे माल के क्रय मूल्य से शुरू करें, फिर लक्ष्य पाने के लिए कुल कितना आना चाहिए:`, `ਪੂਰੇ ਮਾਲ ਦੀ ਲਾਗਤ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ, ਫਿਰ ਟੀਚੇ ਲਈ ਕੁੱਲ ਕਿੰਨਾ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ:`),T(l, `Find what the entire stock costs and what it has to bring in:`, `पूरे माल की लागत और उससे कितना मिलना चाहिए, यह निकालें:`, `ਪੂਰੇ ਮਾਲ ਦੀ ਲਾਗਤ ਅਤੇ ਉਸ ਤੋਂ ਕਿੰਨਾ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਹ ਕੱਢੋ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    math(`${m(r.q)}\\times${m(r.c)}=${m(r.total)},\\quad ${m(r.total)}\\times\\frac{${m(100 + r.t)}}{100}=${m(r.need)}`),
    [T(l, `Already received from the sold units:`, `बिकी इकाइयों से पहले ही मिला:`, `ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਮਿਲਿਆ:`),T(l, `The units already sold have brought in:`, `जो इकाइयाँ बिक चुकी हैं उनसे मिला:`, `ਜੋ ਇਕਾਈਆਂ ਵਿਕ ਚੁੱਕੀਆਂ ਹਨ ਉਹਨਾਂ ਤੋਂ ਮਿਲਿਆ:`),T(l, `Money in hand from the sold part:`, `बिके हिस्से से हाथ में आई राशि:`, `ਵਿਕੇ ਹਿੱਸੇ ਤੋਂ ਹੱਥ ਵਿੱਚ ਆਈ ਰਕਮ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    ...r.lines,
    [T(l, `The remaining ${m(r.left)} units must bring in the rest, so each is sold at:`, `शेष ${m(r.left)} इकाइयों से बाकी राशि आनी चाहिए, इसलिए हर एक का विक्रय मूल्य:`, `ਬਾਕੀ ${m(r.left)} ਇਕਾਈਆਂ ਤੋਂ ਬਾਕੀ ਰਕਮ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ, ਇਸ ਲਈ ਹਰ ਇੱਕ ਦਾ ਵਿਕਰੀ ਮੁੱਲ:`),T(l, `Whatever is still short must come from the last ${m(r.left)} units, so the price per unit is:`, `जो कमी बचती है वह अंतिम ${m(r.left)} इकाइयों से आनी है, इसलिए प्रति इकाई मूल्य:`, `ਜੋ ਕਮੀ ਬਚਦੀ ਹੈ ਉਹ ਆਖਰੀ ${m(r.left)} ਇਕਾਈਆਂ ਤੋਂ ਆਉਣੀ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਤੀ ਇਕਾਈ ਮੁੱਲ:`),T(l, `Share the remaining amount over the ${m(r.left)} unsold units:`, `बची राशि को ${m(r.left)} बिना बिकी इकाइयों में बाँटें:`, `ਬਚੀ ਰਕਮ ਨੂੰ ${m(r.left)} ਨਾ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚ ਵੰਡੋ:`)][Math.max(0, ["PNL-QL-080", "PNL-QL-081", "PNL-QL-092"].indexOf(i.qlId)) % 3],
    math(`\\frac{${m(r.need)}-${m(r.soldAmt)}}{${m(r.left)}}${approx ? "\\approx" : "="}${m(r.price)}`),
    T(l, `Compare this with the cost ${rs(r.c)} per unit.`, `इसकी तुलना प्रति इकाई क्रय मूल्य ${rs(r.c)} से करें।`, `ਇਸਦੀ ਤੁਲਨਾ ਪ੍ਰਤੀ ਇਕਾਈ ਲਾਗਤ ${rs(r.c)} ਨਾਲ ਕਰੋ।`),
    math(`\\frac{${m(Math.abs(r.price - r.c))}}{${m(r.c)}}\\times100=${m(Math.abs(rate))}\\%`),
    T(l, `So the remaining stock is sold at a ${pc(Math.abs(rate))} ${word}.`, `अतः शेष माल ${pc(Math.abs(rate))} ${word} पर बेचना होगा।`, `ਇਸ ਲਈ ਬਾਕੀ ਮਾਲ ${pc(Math.abs(rate))} ${word} 'ਤੇ ਵੇਚਣਾ ਹੋਵੇਗਾ।`),
  ], i);
};

/** QL-075, 082, 094: damaged / spoiled stock. */
const damagedOrSpoiled: Composer = (i) => {
  const { language: l, variables: v } = i;
  const q = num(v.totalQuantity), c = num(v.unitCostPrice), t = signed(v.targetDirection, v.targetRatePercent);
  const total = q * c, need = (total * (100 + t)) / 100;
  if (has(v, "damagedQuantity")) {
    const d = num(v.damagedQuantity), dr = num(v.damagedRecoveryPerUnit), good = q - d;
    const price = (need - d * dr) / good;
    if (!hasNum(i.answer, price)) return null;
    return fin([
      T(l, `Total cost, and the total needed for a ${m(Math.abs(t))}% ${t >= 0 ? "profit" : "loss"}:`, `कुल क्रय मूल्य, और ${m(Math.abs(t))}% ${t >= 0 ? "लाभ" : "हानि"} के लिए आवश्यक कुल राशि:`, `ਕੁੱਲ ਲਾਗਤ, ਅਤੇ ${m(Math.abs(t))}% ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਲੋੜੀਂਦੀ ਕੁੱਲ ਰਕਮ:`),
      math(`${m(q)}\\times${m(c)}=${m(total)},\\quad ${m(total)}\\times\\frac{${m(100 + t)}}{100}=${m(need)}`),
      T(l, `The ${m(d)} damaged units bring in only:`, `${m(d)} खराब इकाइयाँ केवल इतना देती हैं:`, `${m(d)} ਖ਼ਰਾਬ ਇਕਾਈਆਂ ਸਿਰਫ਼ ਇੰਨਾ ਦਿੰਦੀਆਂ ਹਨ:`),
      math(`${m(d)}\\times${m(dr)}=${m(d * dr)}`),
      T(l, `The ${m(good)} good units must bring in the rest:`, `${m(good)} ठीक इकाइयों को बाकी राशि लानी है:`, `${m(good)} ਠੀਕ ਇਕਾਈਆਂ ਨੂੰ ਬਾਕੀ ਰਕਮ ਲਿਆਉਣੀ ਹੈ:`),
      math(`\\frac{${m(need)}-${m(d * dr)}}{${m(good)}}=${m(price)}`),
    ], i);
  }
  const gq = num(v.goodQuantity), gs = num(v.goodUnitSellingPrice), sq = num(v.spoiledQuantity);
  const rec = (need - gq * gs) / sq;
  if (!hasNum(i.answer, rec)) return null;
  return fin([
    SECOND.has(i.qlId)
      ? T(l, `First fix the total the whole stock must bring in to meet the target.`, `पहले तय करें कि लक्ष्य के लिए पूरे माल से कुल कितना मिलना चाहिए।`, `ਪਹਿਲਾਂ ਤੈਅ ਕਰੋ ਕਿ ਟੀਚੇ ਲਈ ਸਾਰੇ ਮਾਲ ਤੋਂ ਕੁੱਲ ਕਿੰਨਾ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ।`)
      : T(l, `Total cost, and the total needed to reach the target:`, `कुल क्रय मूल्य, और लक्ष्य तक पहुँचने के लिए आवश्यक कुल राशि:`, `ਕੁੱਲ ਲਾਗਤ, ਅਤੇ ਟੀਚੇ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਲੋੜੀਂਦੀ ਕੁੱਲ ਰਕਮ:`),
    math(`${m(q)}\\times${m(c)}=${m(total)},\\quad ${m(total)}\\times\\frac{${m(100 + t)}}{100}=${m(need)}`),
    T(l, `The ${m(gq)} good units already bring in:`, `${m(gq)} ठीक इकाइयाँ पहले ही देती हैं:`, `${m(gq)} ਠੀਕ ਇਕਾਈਆਂ ਪਹਿਲਾਂ ਹੀ ਦਿੰਦੀਆਂ ਹਨ:`),
    math(`${m(gq)}\\times${m(gs)}=${m(gq * gs)}`),
    T(l, `The ${m(sq)} spoiled units must make up the rest, so each must recover:`, `${m(sq)} खराब इकाइयों को बाकी पूरा करना है, इसलिए हर एक से इतना मिलना चाहिए:`, `${m(sq)} ਖ਼ਰਾਬ ਇਕਾਈਆਂ ਨੂੰ ਬਾਕੀ ਪੂਰਾ ਕਰਨਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਇੱਕ ਤੋਂ ਇੰਨਾ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ:`),
    math(`\\frac{${m(need)}-${m(gq * gs)}}{${m(sq)}}=${m(rec)}`),
  ], i);
};

const equalSpEqualRates: Composer = (i) => {
  const { language: l, variables: v } = i;
  const r = num(v.ratePercent), loss = (r * r) / 100;
  const sp = (100 + r) * (100 - r), c1 = 100 * (100 - r), c2 = 100 * (100 + r);
  const statements = /2/.test(i.answer) && !/1/.test(i.answer) && !hasNum(i.answer, loss);
  if (!statements && !hasNum(i.answer, loss)) return null;
  const lines = [
    SECOND.has(i.qlId)
      ? T(l, `Give both articles the same selling price, ${m(sp)}, and find what each cost:`, `दोनों वस्तुओं का विक्रय मूल्य समान, ${m(sp)}, मानकर उनके क्रय मूल्य निकालें:`, `ਦੋਵੇਂ ਵਸਤਾਂ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ਇੱਕੋ, ${m(sp)}, ਮੰਨ ਕੇ ਉਹਨਾਂ ਦੀ ਲਾਗਤ ਕੱਢੋ:`)
      : T(l, `Let each article sell for ${m(sp)}. The cost of the one sold at ${pc(r)} profit and of the one sold at ${pc(r)} loss:`, `हर वस्तु का विक्रय मूल्य ${m(sp)} मानें। ${pc(r)} लाभ और ${pc(r)} हानि वाली वस्तुओं के क्रय मूल्य:`, `ਹਰ ਵਸਤ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ${m(sp)} ਮੰਨੋ। ${pc(r)} ਮੁਨਾਫ਼ਾ ਅਤੇ ${pc(r)} ਘਾਟਾ ਵਾਲੀਆਂ ਵਸਤਾਂ ਦੀ ਲਾਗਤ:`),
    math(`\\frac{${m(sp)}\\times100}{${m(100 + r)}}=${m(c1)},\\quad \\frac{${m(sp)}\\times100}{${m(100 - r)}}=${m(c2)}`),
    T(l, `Total cost against total selling price:`, `कुल क्रय मूल्य और कुल विक्रय मूल्य:`, `ਕੁੱਲ ਲਾਗਤ ਅਤੇ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ:`),
    math(`${m(c1)}+${m(c2)}=${m(c1 + c2)},\\quad 2\\times${m(sp)}=${m(2 * sp)}`),
    math(`\\frac{${m(c1 + c2 - 2 * sp)}}{${m(c1 + c2)}}\\times100=${m(loss)}\\%`),
    T(l, `The cost bases differ, so the equal rates do not cancel; there is a ${pc(loss)} loss.`, `क्रय मूल्य आधार अलग हैं, इसलिए बराबर दरें कटती नहीं; ${pc(loss)} हानि होती है।`, `ਲਾਗਤ ਆਧਾਰ ਵੱਖ ਹਨ, ਇਸ ਲਈ ਬਰਾਬਰ ਦਰਾਂ ਕੱਟਦੀਆਂ ਨਹੀਂ; ${pc(loss)} ਘਾਟਾ ਹੁੰਦਾ ਹੈ।`),
  ];
  return fin(lines, i);
};

const equalSpOneRate: Composer = (i) => {
  const { language: l, variables: v } = i;
  const k = signed(v.knownDirection, v.knownRatePercent), t = signed(v.targetDirection, v.targetRatePercent);
  const gcdn = (a: number, b: number): number => (b === 0 ? a : gcdn(b, a % b));
  const A = Math.round((100 + k) * 100), B = Math.round((100 + t) * 100);
  const sa = A / gcdn(A, 10000), sb = B / gcdn(B, 20000);
  const s = (sa * sb) / gcdn(sa, sb);
  const c1 = (s * 100) / (100 + k), total = (2 * s * 100) / (100 + t), c2 = total - c1, r2 = ((s / c2) - 1) * 100;
  if (!hasNum(i.answer, Math.abs(r2))) return null;
  const word = r2 >= 0 ? PROFIT(l) : LOSS(l);
  return fin([
    T(l, `Let each article sell for ${m(s)}. The first article's cost:`, `हर वस्तु का विक्रय मूल्य ${m(s)} मानें। पहली वस्तु का क्रय मूल्य:`, `ਹਰ ਵਸਤ ਦਾ ਵਿਕਰੀ ਮੁੱਲ ${m(s)} ਮੰਨੋ। ਪਹਿਲੀ ਵਸਤ ਦੀ ਲਾਗਤ:`),
    math(`\\frac{${m(s)}\\times100}{${m(100 + k)}}=${m(c1)}`),
    T(l, `The overall result of ${m(Math.abs(t))}% ${t >= 0 ? "profit" : "loss"} on total selling price ${m(2 * s)} gives the total cost:`, `कुल विक्रय मूल्य ${m(2 * s)} पर ${m(Math.abs(t))}% ${t >= 0 ? "लाभ" : "हानि"} से कुल क्रय मूल्य:`, `ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ${m(2 * s)} 'ਤੇ ${m(Math.abs(t))}% ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਤੋਂ ਕੁੱਲ ਲਾਗਤ:`),
    math(`\\frac{${m(2 * s)}\\times100}{${m(100 + t)}}=${m(total)}`),
    T(l, `So the second article's cost is the rest:`, `इसलिए दूसरी वस्तु का क्रय मूल्य बाकी है:`, `ਇਸ ਲਈ ਦੂਜੀ ਵਸਤ ਦੀ ਲਾਗਤ ਬਾਕੀ ਹੈ:`),
    math(`${m(total)}-${m(c1)}=${m(c2)}`),
    math(`\\frac{${m(Math.abs(s - c2))}}{${m(c2)}}\\times100=${m(Math.abs(r2))}\\%`),
    T(l, `So the second article is sold at a ${pc(Math.abs(r2))} ${word}.`, `अतः दूसरी वस्तु ${pc(Math.abs(r2))} ${word} पर बिकती है।`, `ਇਸ ਲਈ ਦੂਜੀ ਵਸਤ ${pc(Math.abs(r2))} ${word} 'ਤੇ ਵਿਕਦੀ ਹੈ।`),
  ], i);
};

const totalCpToSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c = num(v.totalCostPrice), r = signed(v.direction, v.ratePercent), sp = (c * (100 + r)) / 100;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `A ${m(Math.abs(r))}% ${r >= 0 ? "profit" : "loss"} means the selling price is ${m(100 + r)}% of the cost.`, `${m(Math.abs(r))}% ${r >= 0 ? "लाभ" : "हानि"} का अर्थ है कि विक्रय मूल्य क्रय मूल्य का ${m(100 + r)}% है।`, `${m(Math.abs(r))}% ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਦਾ ${m(100 + r)}% ਹੈ।`),
    math(`${m(c)}\\times\\frac{${m(100 + r)}}{100}=${m(sp)}`),
    T(l, `So the total selling price is ${rs(sp)}.`, `अतः कुल विक्रय मूल्य ${rs(sp)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp)} ਹੈ।`),
    T(l, `The ${rs(sp - c)} difference is the ${r >= 0 ? "profit" : "loss"} on ${rs(c)}.`, `${rs(Math.abs(sp - c))} का अंतर ${rs(c)} पर ${r >= 0 ? "लाभ" : "हानि"} है।`, `${rs(Math.abs(sp - c))} ਦਾ ਅੰਤਰ ${rs(c)} 'ਤੇ ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਹੈ।`),
  ], i);
};

const totalSpToCp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const s = num(v.totalSellingPrice), r = signed(v.direction, v.ratePercent), c = (s * 100) / (100 + r);
  if (!hasNum(i.answer, c)) return null;
  return fin([
    T(l, `The selling price is ${m(100 + r)}% of the cost, so divide by ${m(100 + r)} and multiply by 100.`, `विक्रय मूल्य क्रय मूल्य का ${m(100 + r)}% है, इसलिए ${m(100 + r)} से भाग देकर 100 से गुणा करें।`, `ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਦਾ ${m(100 + r)}% ਹੈ, ਇਸ ਲਈ ${m(100 + r)} ਨਾਲ ਭਾਗ ਕਰਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
    math(`\\frac{${m(s)}}{${m(100 + r)}}\\times100=${m(c)}`),
    T(l, `So the total cost price is ${rs(c)}.`, `अतः कुल क्रय मूल्य ${rs(c)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਲਾਗਤ ਮੁੱਲ ${rs(c)} ਹੈ।`),
    T(l, `Check: ${rs(c)} plus the ${m(Math.abs(r))}% ${r >= 0 ? "profit" : "loss adjustment"} gives back ${rs(s)}.`, `जाँच: ${rs(c)} पर ${m(Math.abs(r))}% ${r >= 0 ? "लाभ" : "हानि"} लगाने पर ${rs(s)} वापस मिलता है।`, `ਜਾਂਚ: ${rs(c)} 'ਤੇ ${m(Math.abs(r))}% ${r >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਾਉਣ 'ਤੇ ${rs(s)} ਵਾਪਸ ਮਿਲਦਾ ਹੈ।`),
  ], i);
};

const recoveryFraction: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c = num(v.totalCostPrice), [a, b] = String(v.recoveredFraction).split("/").map(Number);
  if (!(a > 0 && b > 0)) return null;
  const rec = (c * a) / b;
  const tail = totalsToResult(l, c, rec, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `The amount recovered is ${a}/${b} of the cost.`, `वसूली गई राशि क्रय मूल्य का ${a}/${b} है।`, `ਵਸੂਲੀ ਗਈ ਰਕਮ ਲਾਗਤ ਦਾ ${a}/${b} ਹੈ।`),
    math(`${m(c)}\\times\\frac{${a}}{${b}}=${m(rec)}`),
    ...tail], i);
};

export const CP003_COMPOSERS: Record<string, Composer> = {
  MULTIPLE_LOTS_TO_OVERALL_RESULT: multipleLots,
  EQUAL_SP_TWO_ARTICLES_TO_OVERALL_RATE: equalSpTwo,
  EQUAL_CP_TWO_ARTICLES_TO_OVERALL_RATE: equalCpTwo,
  PARTIAL_INVENTORY_TO_OVERALL_RESULT: partialInventory,
  DAMAGED_STOCK_REQUIRED_RATE_ON_REMAINDER: damagedOrSpoiled,
  FREE_UNITS_AND_SOLD_UNITS_TO_RESULT: freeUnits,
  GROUP_RATES_TO_OVERALL_RESULT: groupRates,
  UNKNOWN_GROUP_RATE_FOR_TARGET: unknownGroupRate,
  UNKNOWN_GROUP_QUANTITY_FOR_TARGET: unknownGroupQuantity,
  UNSOLD_STOCK_REQUIRED_UNIT_PRICE: unsoldPrice,
  UNSOLD_STOCK_REQUIRED_RATE: unsoldRate,
  SPOILED_STOCK_REQUIRED_RECOVERY: damagedOrSpoiled,
  EQUAL_SP_EQUAL_RATES_SPECIAL: equalSpEqualRates,
  EQUAL_SP_ONE_RATE_FROM_OVERALL: equalSpOneRate,
  TOTAL_CP_AND_OVERALL_RATE_TO_TOTAL_SP: totalCpToSp,
  TOTAL_SP_AND_OVERALL_RATE_TO_TOTAL_CP: totalSpToCp,
  RECOVERY_FRACTION_TO_OVERALL_RESULT: recoveryFraction,
};
