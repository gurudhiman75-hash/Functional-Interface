/** CP-006 (effective cost, wastage, break-even, manufacturing, margin of safety) composers. */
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
const sgn = (dir: unknown, rate: unknown) => (String(dir) === "loss" ? -num(rate) : num(rate));
const rupees = (text: unknown): number[] => [...String(text).replace(/,/g, "").matchAll(/₹\s*(\d+(?:\.\d+)?)/g)].map((x) => Number(x[1]));

function hasNum(answer: string, value: number): boolean {
  const a = answer.replace(/,/g, "");
  const v = Number(value.toFixed(2));
  return [String(v), v.toFixed(2), v.toFixed(1)].some((c) => new RegExp(`(^|[^\\d.])${c.replace(".", "\\.")}(?![\\d])`).test(a));
}
function snap(answer: string, value: number): [number, boolean] {
  const mt = answer.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  const a = mt ? Number(mt[0]) : Number.NaN, v = Math.abs(value);
  if (!Number.isNaN(a) && v > 0 && Math.abs(v - a) <= 0.02 * Math.max(1, a) && Math.abs(v - a) > 1e-9) return [a * Math.sign(value || 1), true];
  return [value, false];
}
const word = (l: Lang, p: boolean) => (p ? PROFIT(l) : LOSS(l));

/* ---------- effective cost ---------- */

const flatComponents: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice);
  const extras = Object.keys(v).filter((k) => /Expense$/.test(k) && k !== "totalExpense").map((k) => num(v[k]));
  const total = extras.reduce((a, b) => a + b, 0), eff = P + total;
  if (!hasNum(i.answer, eff)) return null;
  return fin([
    T(l, `Every expense needed to get the item ready is part of its cost, so add them all to the purchase price.`, `वस्तु को तैयार करने का हर खर्च उसकी लागत का हिस्सा है, इसलिए सभी को क्रय मूल्य में जोड़ें।`, `ਵਸਤ ਨੂੰ ਤਿਆਰ ਕਰਨ ਦਾ ਹਰ ਖ਼ਰਚ ਉਸਦੀ ਲਾਗਤ ਦਾ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਸਾਰਿਆਂ ਨੂੰ ਖਰੀਦ ਮੁੱਲ ਵਿੱਚ ਜੋੜੋ।`),
    math(`${m(extras.reduce((a, b) => a + b, 0))}=${extras.map(m).join("+")}`),
    math(`${m(P)}+${m(total)}=${m(eff)}`),
    T(l, `So the effective cost is ${rs(eff)}.`, `अतः प्रभावी लागत ${rs(eff)} है।`, `ਇਸ ਲਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ${rs(eff)} ਹੈ।`),
  ], i);
};

const purchaseOverhead: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), r = num(v.overheadPercent), oh = (P * r) / 100, eff = P + oh;
  if (!hasNum(i.answer, eff)) return null;
  return fin([
    T(l, `The setup expense is ${pc(r)} of the purchase price.`, `सेटअप खर्च क्रय मूल्य का ${pc(r)} है।`, `ਸੈੱਟਅੱਪ ਖ਼ਰਚ ਖਰੀਦ ਮੁੱਲ ਦਾ ${pc(r)} ਹੈ।`),
    math(`${m(P)}\\times\\frac{${m(r)}}{100}=${m(oh)}`),
    T(l, `Add it to the purchase price.`, `इसे क्रय मूल्य में जोड़ें।`, `ਇਸਨੂੰ ਖਰੀਦ ਮੁੱਲ ਵਿੱਚ ਜੋੜੋ।`),
    math(`${m(P)}+${m(oh)}=${m(eff)}`),
  ], i);
};

const effectiveToSelling: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), e = num(v.expenses), eff = P + e, isProfit = has(v, "profitPercent"), r = num(isProfit ? v.profitPercent : v.lossPercent);
  const sp = (eff * (isProfit ? 100 + r : 100 - r)) / 100;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `Add the purchase price and the extra expense to find the total cost.`, `खरीद मूल्य में अतिरिक्त खर्च जोड़कर कुल लागत निकालें।`, `ਖਰੀਦ ਮੁੱਲ ਵਿੱਚ ਵਾਧੂ ਖ਼ਰਚ ਜੋੜ ਕੇ ਕੁੱਲ ਲਾਗਤ ਕੱਢੋ।`),
    math(`${m(P)}+${m(e)}=${m(eff)}`),
    T(l, `With a ${pc(r)} ${word(l, isProfit)}, the selling price is ${pc(isProfit ? 100 + r : 100 - r)} of the total cost.`, `${pc(r)} ${word(l, isProfit)} पर विक्रय मूल्य कुल लागत का ${pc(isProfit ? 100 + r : 100 - r)} होता है।`, `ਵਿਕਰੀ ਵੇਲੇ ${pc(r)} ${word(l, isProfit)} ਹੋਣ ’ਤੇ ਕੁੱਲ ਲਾਗਤ ਦਾ ${pc(isProfit ? 100 + r : 100 - r)} ਮਿਲਦਾ ਹੈ।`),
    math(`${m(eff)}\\times\\frac{${m(isProfit ? 100 + r : 100 - r)}}{100}=${m(sp)}`),
  ], i);
};

const expensesAndSpToResult: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), e = num(v.expenses), sp = num(v.sellingPrice), eff = P + e;
  const tail = totalsToResult(l, eff, sp, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `The effective cost includes the restoration expense.`, `प्रभावी लागत में मरम्मत का खर्च शामिल है।`, `ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਵਿੱਚ ਮੁਰੰਮਤ ਦਾ ਖ਼ਰਚ ਸ਼ਾਮਲ ਹੈ।`),
    math(`${m(P)}+${m(e)}=${m(eff)}`),
    ...tail], i);
};

const maxExpense: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), sp = num(v.sellingPrice), t = sgn(v.targetDirection, v.targetRatePercent);
  const eff = (sp * 100) / (100 + t), e = eff - P;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    T(l, `The ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} is on effective cost, so ${rs(sp)} is ${pc(100 + t)} of it.`, `${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} प्रभावी लागत पर है, इसलिए ${rs(sp)} उसका ${pc(100 + t)} है।`, `${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਪ੍ਰਭਾਵੀ ਲਾਗਤ 'ਤੇ ਹੈ, ਇਸ ਲਈ ${rs(sp)} ਉਸਦਾ ${pc(100 + t)} ਹੈ।`),
    math(`\\frac{${m(sp)}\\times100}{${m(100 + t)}}=${m(eff)}`),
    T(l, `Whatever is above the purchase price can be spent as extra expense.`, `क्रय मूल्य से ऊपर जो राशि है वही अतिरिक्त खर्च हो सकती है।`, `ਖਰੀਦ ਮੁੱਲ ਤੋਂ ਉੱਪਰ ਜੋ ਰਕਮ ਹੈ ਉਹੀ ਵਾਧੂ ਖ਼ਰਚ ਹੋ ਸਕਦੀ ਹੈ।`),
    math(`${m(eff)}-${m(P)}=${m(e)}`),
  ], i);
};

/* ---------- wastage ---------- */

const wastageUnitCost: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c = num(v.totalInputCost), q = num(v.inputQuantity), w = num(v.wastedQuantity), s = has(v, "scrapRecovery") ? num(v.scrapRecovery) : 0;
  const usable = q - w, unit = (c - s) / usable;
  if (!hasNum(i.answer, unit)) return null;
  return fin([
    T(l, `Out of ${m(q)} units, ${m(w)} are lost, so the usable units are:`, `${m(q)} इकाइयों में से ${m(w)} नष्ट होती हैं, इसलिए उपयोगी इकाइयाँ:`, `${m(q)} ਇਕਾਈਆਂ ਵਿੱਚੋਂ ${m(w)} ਗੁਆਚਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਵਰਤੋਂਯੋਗ ਇਕਾਈਆਂ:`),
    math(`${m(q)}-${m(w)}=${m(usable)}`),
    ...(s > 0 ? [T(l, `The scrap brings back ${rs(s)}, which reduces the net cost.`, `कबाड़ से ${rs(s)} वापस मिलते हैं, जिससे शुद्ध लागत घटती है।`, `ਕਬਾੜ ਤੋਂ ${rs(s)} ਵਾਪਸ ਮਿਲਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਸ਼ੁੱਧ ਲਾਗਤ ਘਟਦੀ ਹੈ।`), math(`${m(c)}-${m(s)}=${m(c - s)}`)] : []),
    T(l, `The whole cost is carried by the usable units only.`, `पूरी लागत केवल उपयोगी इकाइयों को वहन करनी है।`, `ਪੂਰੀ ਲਾਗਤ ਸਿਰਫ਼ ਵਰਤੋਂਯੋਗ ਇਕਾਈਆਂ ਨੂੰ ਚੁੱਕਣੀ ਹੈ।`),
    math(`\\frac{${m(c - s)}}{${m(usable)}}=${m(unit)}`),
  ], i);
};

const wastageUnitSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c = num(v.totalInputCost), q = num(v.inputQuantity), w = num(v.wastedQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  const usable = q - w, unit = c / usable, sp = (unit * (100 + t)) / 100;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `Only ${m(usable)} of the ${m(q)} units are usable, so the cost per usable unit is:`, `${m(q)} में से केवल ${m(usable)} इकाइयाँ उपयोगी हैं, इसलिए प्रति उपयोगी इकाई लागत:`, `${m(q)} ਵਿੱਚੋਂ ਸਿਰਫ਼ ${m(usable)} ਇਕਾਈਆਂ ਵਰਤੋਂਯੋਗ ਹਨ, ਇਸ ਲਈ ਪ੍ਰਤੀ ਵਰਤੋਂਯੋਗ ਇਕਾਈ ਲਾਗਤ:`),
    math(`\\frac{${m(c)}}{${m(usable)}}=${m(unit)}`),
    T(l, `A ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} on this cost gives the selling price per unit.`, `इस लागत पर ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} से प्रति इकाई विक्रय मूल्य मिलता है।`, `ਇਸ ਲਾਗਤ 'ਤੇ ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਤੋਂ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਮਿਲਦਾ ਹੈ।`),
    math(`${m(unit)}\\times\\frac{${m(100 + t)}}{100}=${m(sp)}`),
  ], i);
};

/* ---------- break-even ---------- */

const ceilNote = (l: Lang, x: number) => (Number.isInteger(Number(x.toFixed(6))) ? [] : [T(l, `Whole units are needed, so round up.`, `पूरी इकाइयाँ चाहिए, इसलिए ऊपर की ओर पूर्णांक करें।`, `ਪੂਰੀਆਂ ਇਕਾਈਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਉੱਪਰ ਵੱਲ ਪੂਰਨ ਅੰਕ ਕਰੋ।`)]);

const breakEvenQuantity: Composer = (i) => {
  const { language: l, variables: v } = i;
  let F: number, vc: number, sp: number;
  if (has(v, "statementOne")) {
    const text = `${v.statementOne} ${v.statementTwo}`;
    F = num(text.match(/Fixed cost is ₹\s*([\d,]+)/i)?.[1]); vc = num(text.match(/variable cost is ₹\s*([\d,]+)/i)?.[1]); sp = num(text.match(/selling price is ₹\s*([\d,]+)/i)?.[1]);
  } else { F = num(v.fixedCost); vc = num(v.variableCostPerUnit); sp = num(v.sellingPricePerUnit); }
  if (![F, vc, sp].every((x) => x > 0) || sp <= vc) return null;
  const cm = sp - vc, q = F / cm, qc = Math.ceil(q - 1e-9);
  if (!has(v, "statementOne") && !hasNum(i.answer, qc)) return null;
  const one = String(v.statementOne ?? ""), two = String(v.statementTwo ?? "");
  const full = (t: string) => /Fixed/i.test(t) && /variable/i.test(t) && /selling/i.test(t);
  const ds = has(v, "statementOne")
    ? [full(one) && full(two)
        ? T(l, `Each statement gives the fixed cost, the variable cost and the selling price, so either one alone is enough.`, `हर कथन स्थिर लागत, परिवर्ती लागत और विक्रय मूल्य देता है, इसलिए कोई भी एक अकेला पर्याप्त है।`, `ਹਰ ਕਥਨ ਸਥਿਰ ਲਾਗਤ, ਪਰਿਵਰਤੀ ਲਾਗਤ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਵੀ ਇੱਕ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
        : full(one)
          ? T(l, `Statement 1 gives all three figures, so it is enough alone.`, `कथन 1 तीनों आँकड़े देता है, इसलिए अकेला पर्याप्त है।`, `ਕਥਨ 1 ਤਿੰਨੋਂ ਅੰਕੜੇ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
          : full(two)
            ? T(l, `Statement 2 gives all three figures, so it is enough alone.`, `कथन 2 तीनों आँकड़े देता है, इसलिए अकेला पर्याप्त है।`, `ਕਥਨ 2 ਤਿੰਨੋਂ ਅੰਕੜੇ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।`)
            : T(l, `Neither statement gives all three figures alone, so both are needed together.`, `कोई भी कथन अकेले तीनों आँकड़े नहीं देता, इसलिए दोनों साथ चाहिए।`, `ਕੋਈ ਵੀ ਕਥਨ ਇਕੱਲਾ ਤਿੰਨੋਂ ਅੰਕੜੇ ਨਹੀਂ ਦਿੰਦਾ, ਇਸ ਲਈ ਦੋਵੇਂ ਇਕੱਠੇ ਚਾਹੀਦੇ ਹਨ।`)]
    : [];
  return fin([...ds,
    T(l, `Each unit adds its selling price minus its variable cost towards the fixed cost.`, `हर इकाई अपने विक्रय मूल्य में से परिवर्ती लागत घटाकर स्थिर लागत में योगदान देती है।`, `ਹਰ ਇਕਾਈ ਆਪਣੇ ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚੋਂ ਪਰਿਵਰਤੀ ਲਾਗਤ ਘਟਾ ਕੇ ਸਥਿਰ ਲਾਗਤ ਵਿੱਚ ਯੋਗਦਾਨ ਦਿੰਦੀ ਹੈ।`),
    math(`${m(sp)}-${m(vc)}=${m(cm)}`),
    T(l, `Break-even is reached when these contributions cover the fixed cost.`, `जब ये योगदान स्थिर लागत को पूरा कर दें तब ब्रेक-ईवन होता है।`, `ਜਦੋਂ ਇਹ ਯੋਗਦਾਨ ਸਥਿਰ ਲਾਗਤ ਨੂੰ ਪੂਰਾ ਕਰ ਦੇਣ ਤਦ ਬ੍ਰੇਕ-ਈਵਨ ਹੁੰਦਾ ਹੈ।`),
    math(`\\frac{${m(F)}}{${m(cm)}}=${m(q)}`),
    ...ceilNote(l, q),
    T(l, `So the break-even quantity is ${m(qc)} units.`, `अतः ब्रेक-ईवन मात्रा ${m(qc)} इकाइयाँ हैं।`, `ਇਸ ਲਈ ਬ੍ਰੇਕ-ਈਵਨ ਮਾਤਰਾ ${m(qc)} ਇਕਾਈਆਂ ਹੈ।`),
  ], i);
};

const targetProfitQuantity: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), tp = num(v.targetProfit), vc = num(v.variableCostPerUnit), sp = num(v.sellingPricePerUnit);
  const cm = sp - vc, q = (F + tp) / cm, qc = Math.ceil(q - 1e-9);
  if (!hasNum(i.answer, qc)) return null;
  return fin([
    T(l, `The contribution of each unit is its selling price minus its variable cost.`, `हर इकाई का योगदान उसके विक्रय मूल्य में से परिवर्ती लागत घटाने पर मिलता है।`, `ਹਰ ਇਕਾਈ ਦਾ ਯੋਗਦਾਨ ਉਸਦੇ ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚੋਂ ਪਰਿਵਰਤੀ ਲਾਗਤ ਘਟਾਉਣ 'ਤੇ ਮਿਲਦਾ ਹੈ।`),
    math(`${m(sp)}-${m(vc)}=${m(cm)}`),
    T(l, `The contributions must cover the fixed cost and also leave the target profit.`, `योगदानों से स्थिर लागत भी पूरी होनी चाहिए और लक्ष्य लाभ भी बचना चाहिए।`, `ਯੋਗਦਾਨਾਂ ਨਾਲ ਸਥਿਰ ਲਾਗਤ ਵੀ ਪੂਰੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਟੀਚਾ ਮੁਨਾਫ਼ਾ ਵੀ ਬਚਣਾ ਚਾਹੀਦਾ ਹੈ।`),
    math(`\\frac{${m(F)}+${m(tp)}}{${m(cm)}}=${m(q)}`),
    ...ceilNote(l, q),
    T(l, `So at least ${m(qc)} units must be sold.`, `अतः कम से कम ${m(qc)} इकाइयाँ बेचनी होंगी।`, `ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ${m(qc)} ਇਕਾਈਆਂ ਵੇਚਣੀਆਂ ਹੋਣਗੀਆਂ।`),
  ], i);
};

const breakEvenSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), vc = num(v.variableCostPerUnit), q = num(v.quantity), per = F / q, sp = per + vc;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `Spread the fixed cost over the ${m(q)} units.`, `स्थिर लागत को ${m(q)} इकाइयों में बाँटें।`, `ਸਥਿਰ ਲਾਗਤ ਨੂੰ ${m(q)} ਇਕਾਈਆਂ ਵਿੱਚ ਵੰਡੋ।`),
    math(`\\frac{${m(F)}}{${m(q)}}=${m(per)}`),
    T(l, `At break-even, the selling price per unit covers this share plus the variable cost.`, `ब्रेक-ईवन पर प्रति इकाई विक्रय मूल्य इस हिस्से और परिवर्ती लागत दोनों को पूरा करता है।`, `ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਪ੍ਰਤੀ ਇਕਾਈ ਵਿਕਰੀ ਮੁੱਲ ਇਸ ਹਿੱਸੇ ਅਤੇ ਪਰਿਵਰਤੀ ਲਾਗਤ ਦੋਵਾਂ ਨੂੰ ਪੂਰਾ ਕਰਦਾ ਹੈ।`),
    math(`${m(per)}+${m(vc)}=${m(sp)}`),
  ], i);
};

const sellingForTargetProfit: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), vc = num(v.variableCostPerUnit), q = num(v.quantity), tp = num(v.targetProfit), per = (F + tp) / q, sp = per + vc;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `The units must cover the fixed cost and the target profit.`, `इकाइयों से स्थिर लागत और लक्ष्य लाभ दोनों पूरे होने चाहिए।`, `ਇਕਾਈਆਂ ਤੋਂ ਸਥਿਰ ਲਾਗਤ ਅਤੇ ਟੀਚਾ ਮੁਨਾਫ਼ਾ ਦੋਵੇਂ ਪੂਰੇ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।`),
    math(`\\frac{${m(F)}+${m(tp)}}{${m(q)}}=${m(per)}`),
    T(l, `Add the variable cost per unit to get the selling price.`, `विक्रय मूल्य पाने के लिए प्रति इकाई परिवर्ती लागत जोड़ें।`, `ਵਿਕਰੀ ਮੁੱਲ ਪਾਉਣ ਲਈ ਪ੍ਰਤੀ ਇਕਾਈ ਪਰਿਵਰਤੀ ਲਾਗਤ ਜੋੜੋ।`),
    math(`${m(per)}+${m(vc)}=${m(sp)}`),
  ], i);
};

const beToFixed: Composer = (i) => {
  const { language: l, variables: v } = i;
  const q = num(v.breakEvenQuantity), vc = num(v.variableCostPerUnit), sp = num(v.sellingPricePerUnit), F = q * (sp - vc);
  if (!hasNum(i.answer, F)) return null;
  return fin([
    T(l, `Each batch contributes its selling price minus its variable cost.`, `हर बैच अपने विक्रय मूल्य में से परिवर्ती लागत घटाकर योगदान देता है।`, `ਹਰ ਬੈਚ ਆਪਣੇ ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚੋਂ ਪਰਿਵਰਤੀ ਲਾਗਤ ਘਟਾ ਕੇ ਯੋਗਦਾਨ ਦਿੰਦਾ ਹੈ।`),
    math(`${m(sp)}-${m(vc)}=${m(sp - vc)}`),
    T(l, `At break-even, all these contributions together equal the fixed cost.`, `ब्रेक-ईवन पर इन सभी योगदानों का योग स्थिर लागत के बराबर होता है।`, `ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਇਨ੍ਹਾਂ ਸਾਰੇ ਯੋਗਦਾਨਾਂ ਦਾ ਜੋੜ ਸਥਿਰ ਲਾਗਤ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।`),
    math(`${m(q)}\\times${m(sp - vc)}=${m(F)}`),
  ], i);
};

const beToVariable: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), q = num(v.breakEvenQuantity), sp = num(v.sellingPricePerUnit), per = F / q, vc = sp - per;
  if (!hasNum(i.answer, vc)) return null;
  return fin([
    T(l, `At break-even, each unit's contribution is its share of the fixed cost.`, `ब्रेक-ईवन पर हर इकाई का योगदान स्थिर लागत में उसका हिस्सा होता है।`, `ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਹਰ ਇਕਾਈ ਦਾ ਯੋਗਦਾਨ ਸਥਿਰ ਲਾਗਤ ਵਿੱਚ ਉਸਦਾ ਹਿੱਸਾ ਹੁੰਦਾ ਹੈ।`),
    math(`\\frac{${m(F)}}{${m(q)}}=${m(per)}`),
    T(l, `The variable cost is what remains of the selling price after this contribution.`, `इस योगदान के बाद विक्रय मूल्य में जो बचता है वही परिवर्ती लागत है।`, `ਇਸ ਯੋਗਦਾਨ ਤੋਂ ਬਾਅਦ ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚ ਜੋ ਬਚਦਾ ਹੈ ਉਹੀ ਪਰਿਵਰਤੀ ਲਾਗਤ ਹੈ।`),
    math(`${m(sp)}-${m(per)}=${m(vc)}`),
  ], i);
};

const beRevenue: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), cm = num(v.contributionMarginPercent), rev = (F * 100) / cm;
  if (!hasNum(i.answer, rev)) return null;
  return fin([
    T(l, `Every ₹100 of sales leaves ${m(cm)} after variable cost, to cover the fixed cost.`, `हर ₹100 की बिक्री में परिवर्ती लागत के बाद ${m(cm)} बचते हैं, जो स्थिर लागत को पूरा करते हैं।`, `ਹਰ ₹100 ਦੀ ਵਿਕਰੀ ਵਿੱਚ ਪਰਿਵਰਤੀ ਲਾਗਤ ਤੋਂ ਬਾਅਦ ${m(cm)} ਬਚਦੇ ਹਨ, ਜੋ ਸਥਿਰ ਲਾਗਤ ਨੂੰ ਪੂਰਾ ਕਰਦੇ ਹਨ।`),
    math(`${m(cm)}\\%\\ \\text{of revenue}=${m(F)}`.replace("\\text{of revenue}", "\\times R")),
    math(`R=\\frac{${m(F)}\\times100}{${m(cm)}}=${m(rev)}`),
    T(l, `So the break-even revenue is ${rs(rev)}.`, `अतः ब्रेक-ईवन राजस्व ${rs(rev)} है।`, `ਇਸ ਲਈ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ${rs(rev)} ਹੈ।`),
  ], i);
};

const beToCm: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost), rev = num(v.breakEvenRevenue), cm = (F / rev) * 100;
  if (!hasNum(i.answer, cm)) return null;
  return fin([
    T(l, `At break-even, the whole contribution from sales just equals the fixed cost.`, `ब्रेक-ईवन पर बिक्री का पूरा योगदान स्थिर लागत के ठीक बराबर होता है।`, `ਬ੍ਰੇਕ-ਈਵਨ 'ਤੇ ਵਿਕਰੀ ਦਾ ਪੂਰਾ ਯੋਗਦਾਨ ਸਥਿਰ ਲਾਗਤ ਦੇ ਬਿਲਕੁਲ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।`),
    T(l, `So the contribution-margin percentage is the fixed cost as a share of the break-even revenue.`, `इसलिए योगदान-मार्जिन प्रतिशत स्थिर लागत का ब्रेक-ईवन राजस्व में हिस्सा है।`, `ਇਸ ਲਈ ਯੋਗਦਾਨ-ਮਾਰਜਿਨ ਪ੍ਰਤੀਸ਼ਤ ਸਥਿਰ ਲਾਗਤ ਦਾ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ਵਿੱਚ ਹਿੱਸਾ ਹੈ।`),
    math(`\\frac{${m(F)}}{${m(rev)}}\\times100=${m(cm)}\\%`),
  ], i);
};

const productMix: Composer = (i) => {
  const { language: l, variables: v } = i;
  const F = num(v.fixedCost);
  const rows = Array.isArray(v.productMixTable) ? (v.productMixTable as unknown[][]) : [];
  if (!rows.length) return null;
  let contrib = 0; const parts: string[] = [];
  for (const r of rows) {
    const q = num(r[1]), sp = num(r[2]), vc = num(r[3]), c = q * (sp - vc);
    contrib += c; parts.push(`${m(q)}\\times(${m(sp)}-${m(vc)})=${m(c)}`);
  }
  const b = F / contrib, bc = Math.ceil(b - 1e-9);
  if (!hasNum(i.answer, bc)) return null;
  return fin([
    T(l, `In one bundle, each product contributes its quantity times (selling price − variable cost).`, `एक बंडल में हर उत्पाद का योगदान = मात्रा × (विक्रय मूल्य − परिवर्ती लागत) है।`, `ਇੱਕ ਬੰਡਲ ਵਿੱਚ ਹਰ ਉਤਪਾਦ ਦਾ ਯੋਗਦਾਨ = ਮਾਤਰਾ × (ਵਿਕਰੀ ਮੁੱਲ − ਪਰਿਵਰਤੀ ਲਾਗਤ) ਹੈ।`),
    ...parts.map(math),
    T(l, `One bundle contributes ${rs(contrib)} in all.`, `एक बंडल कुल ${rs(contrib)} का योगदान देता है।`, `ਇੱਕ ਬੰਡਲ ਕੁੱਲ ${rs(contrib)} ਦਾ ਯੋਗਦਾਨ ਦਿੰਦਾ ਹੈ।`),
    math(`\\frac{${m(F)}}{${m(contrib)}}=${m(b)}`),
    ...ceilNote(l, b),
    T(l, `So ${m(bc)} complete bundles are needed.`, `अतः ${m(bc)} पूरे बंडल चाहिए।`, `ਇਸ ਲਈ ${m(bc)} ਪੂਰੇ ਬੰਡਲ ਚਾਹੀਦੇ ਹਨ।`),
  ], i);
};

const marginOfSafety: Composer = (i) => {
  const { language: l, variables: v } = i;
  const a = num(v.actualRevenue), b = num(v.breakEvenRevenue), d = a - b, p = (d / a) * 100;
  const pctAsked = hasNum(i.answer, p) && !hasNum(i.answer, d);
  if (!hasNum(i.answer, d) && !hasNum(i.answer, p)) return null;
  return fin([
    T(l, `The margin of safety is the revenue earned above the break-even revenue.`, `सुरक्षा-सीमा ब्रेक-ईवन राजस्व से ऊपर कमाया गया राजस्व है।`, `ਸੁਰੱਖਿਆ-ਸੀਮਾ ਬ੍ਰੇਕ-ਈਵਨ ਆਮਦਨ ਤੋਂ ਉੱਪਰ ਕਮਾਈ ਆਮਦਨ ਹੈ।`),
    math(`${m(a)}-${m(b)}=${m(d)}`),
    ...(pctAsked
      ? [T(l, `As a percentage it is measured on the actual revenue.`, `प्रतिशत में यह वास्तविक राजस्व पर नापी जाती है।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਇਹ ਅਸਲ ਆਮਦਨ 'ਤੇ ਮਾਪੀ ਜਾਂਦੀ ਹੈ।`), math(`\\frac{${m(d)}}{${m(a)}}\\times100=${m(p)}\\%`)]
      : [T(l, `So the margin of safety is ${rs(d)}.`, `अतः सुरक्षा-सीमा ${rs(d)} है।`, `ਇਸ ਲਈ ਸੁਰੱਖਿਆ-ਸੀਮਾ ${rs(d)} ਹੈ।`)]),
  ], i);
};

/* ---------- multi-stage recovery ---------- */

const earlierLoss: Composer = (i) => {
  const { language: l, variables: v } = i;
  const c1 = num(v.firstCostPrice), s1 = num(v.firstSellingPrice), c2 = num(v.secondCostPrice), t = sgn(v.targetDirection, v.targetRatePercent);
  const totalCost = c1 + c2, need = (totalCost * (100 + t)) / 100, s2 = need - s1;
  if (!hasNum(i.answer, s2)) return null;
  return fin([
    T(l, `Total cost of both items:`, `दोनों वस्तुओं का कुल क्रय मूल्य:`, `ਦੋਵੇਂ ਵਸਤਾਂ ਦੀ ਕੁੱਲ ਲਾਗਤ:`),
    math(`${m(c1)}+${m(c2)}=${m(totalCost)}`),
    t === 0
      ? T(l, `To break even, the total received must equal the total cost.`, `ब्रेक-ईवन के लिए कुल प्राप्ति कुल क्रय मूल्य के बराबर होनी चाहिए।`, `ਬ੍ਰੇਕ-ਈਵਨ ਲਈ ਕੁੱਲ ਪ੍ਰਾਪਤੀ ਕੁੱਲ ਲਾਗਤ ਦੇ ਬਰਾਬਰ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।`)
      : T(l, `For an overall ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"}, the total received must be:`, `कुल ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए कुल प्राप्ति होनी चाहिए:`, `ਕੁੱਲ ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਕੁੱਲ ਪ੍ਰਾਪਤੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`${m(totalCost)}\\times\\frac{${m(100 + t)}}{100}=${m(need)}`),
    T(l, `The first sale already brought in ${rs(s1)}, so the second sale must bring the rest.`, `पहली बिक्री से ${rs(s1)} मिल चुके हैं, इसलिए बाकी दूसरी बिक्री से आना चाहिए।`, `ਪਹਿਲੀ ਵਿਕਰੀ ਤੋਂ ${rs(s1)} ਮਿਲ ਚੁੱਕੇ ਹਨ, ਇਸ ਲਈ ਬਾਕੀ ਦੂਜੀ ਵਿਕਰੀ ਤੋਂ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ।`),
    math(`${m(need)}-${m(s1)}=${m(s2)}`),
  ], i);
};

const recoveryToCost: Composer = (i) => {
  const { language: l, variables: v } = i;
  const R = num(v.totalRecovery), t = sgn(v.direction, v.ratePercent), c = (R * 100) / (100 + t);
  if (!hasNum(i.answer, c)) return null;
  return fin([
    T(l, `A ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} means the recovery is ${pc(100 + t)} of the effective cost.`, `${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} का अर्थ है कि वसूली प्रभावी लागत का ${pc(100 + t)} है।`, `${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਵਸੂਲੀ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਦਾ ${pc(100 + t)} ਹੈ।`),
    math(`${m(100 + t)}\\%\\ \\times\\ C=${m(R)}`),
    math(`C=\\frac{${m(R)}\\times100}{${m(100 + t)}}=${m(c)}`),
    T(l, `The amount recovered, ${rs(R)}, therefore came from an outlay of ${rs(c)}.`, `अतः प्रभावी लागत ${rs(c)} है।`, `ਇਸ ਲਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ${rs(c)} ਹੈ।`),
  ], i);
};

const mixedOverhead: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), flats = rupees(v.flatExpenses), r = num(v.overheadPercent), F = flats.reduce((a, b) => a + b, 0);
  const target = has(v, "effectiveCost") ? num(v.effectiveCost) : NaN;
  const bases: [number, string][] = [[P, "purchase"], [P + F, "plus"]];
  const withPlus = /plus|and|\+/i.test(String(v.overheadBase)) && !/^purchase price$/i.test(String(v.overheadBase).trim());
  const pick = (withPlus ? bases.reverse() : bases).find(([b]) => close(P + F + (b * r) / 100, target)) ?? bases[0];
  const base = pick[0], oh = (base * r) / 100, eff = P + F + oh;
  if (!hasNum(i.answer, eff)) return null;
  return fin([
    T(l, `Add the flat expenses first.`, `पहले निश्चित खर्चों को जोड़ें।`, `ਪਹਿਲਾਂ ਨਿਸ਼ਚਿਤ ਖ਼ਰਚ ਜੋੜੋ।`),
    math(`${flats.map(m).join("+")}=${m(F)}`),
    T(l, `The overhead is ${pc(r)} of the ${base === P ? "purchase price" : "purchase price plus flat expenses"}.`, `ओवरहेड ${base === P ? "क्रय मूल्य" : "क्रय मूल्य और निश्चित खर्चों के योग"} का ${pc(r)} है।`, `ਓਵਰਹੈੱਡ ${base === P ? "ਖਰੀਦ ਮੁੱਲ" : "ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਨਿਸ਼ਚਿਤ ਖ਼ਰਚਾਂ ਦੇ ਜੋੜ"} ਦਾ ${pc(r)} ਹੈ।`),
    math(`${m(base)}\\times\\frac{${m(r)}}{100}=${m(oh)}`),
    math(`${m(P)}+${m(F)}+${m(oh)}=${m(eff)}`),
  ], i);
};
function close(a: number, b: number) { return Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)); }

const totalExpense: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), e = num(v.effectiveCost), x = e - P;
  if (!hasNum(i.answer, x)) return null;
  return fin([
    T(l, `The effective cost is the purchase price plus all the extra expenses.`, `प्रभावी लागत क्रय मूल्य और सभी अतिरिक्त खर्चों का योग है।`, `ਪ੍ਰਭਾਵੀ ਲਾਗਤ ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਸਾਰੇ ਵਾਧੂ ਖ਼ਰਚਾਂ ਦਾ ਜੋੜ ਹੈ।`),
    T(l, `So the extra expense is the difference.`, `इसलिए अतिरिक्त खर्च दोनों का अंतर है।`, `ਇਸ ਲਈ ਵਾਧੂ ਖ਼ਰਚ ਦੋਵਾਂ ਦਾ ਅੰਤਰ ਹੈ।`),
    math(`${m(e)}-${m(P)}=${m(x)}`),
  ], i);
};

const overheadRate: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePrice), flats = rupees(v.flatExpenses), F = flats.reduce((a, b) => a + b, 0), E = num(v.effectiveCost), oh = E - P - F;
  const withPlus = /plus|and|\+/i.test(String(v.overheadBase)) && !/^purchase price$/i.test(String(v.overheadBase).trim());
  const base = withPlus ? P + F : P, r = (oh / base) * 100;
  if (!hasNum(i.answer, r)) return null;
  const xs = has(v, "purchasePriceExpression") ? "" : "";
  return fin([
    T(l, `Everything above the purchase price and flat expenses must be the overhead.`, `क्रय मूल्य और निश्चित खर्चों से ऊपर जो भी है वही ओवरहेड है।`, `ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਨਿਸ਼ਚਿਤ ਖ਼ਰਚਾਂ ਤੋਂ ਉੱਪਰ ਜੋ ਵੀ ਹੈ ਉਹੀ ਓਵਰਹੈੱਡ ਹੈ।`),
    math(`${m(E)}-${m(P)}-(${flats.map(m).join("+")})=${m(oh)}${xs}`),
    T(l, `The overhead rate is taken on the ${withPlus ? "purchase price plus flat expenses" : "purchase price"}.`, `ओवरहेड दर ${withPlus ? "क्रय मूल्य और निश्चित खर्चों" : "क्रय मूल्य"} पर निकाली जाती है।`, `ਓਵਰਹੈੱਡ ਦਰ ${withPlus ? "ਖਰੀਦ ਮੁੱਲ ਅਤੇ ਨਿਸ਼ਚਿਤ ਖ਼ਰਚਾਂ" : "ਖਰੀਦ ਮੁੱਲ"} 'ਤੇ ਕੱਢੀ ਜਾਂਦੀ ਹੈ।`),
    math(`\\frac{${m(oh)}}{${m(base)}}\\times100=${m(r)}\\%`),
  ], i);
};

const manufacturing: Composer = (i) => {
  const { language: l, variables: v } = i;
  const rm = num(v.rawMaterialCost), lb = num(v.labourCost), oh = num(v.factoryOverheadPercent), pk = num(v.packagingCost), sc = num(v.scrapRecovery), q = num(v.outputQuantity);
  const prime = rm + lb, over = (prime * oh) / 100, total = prime + over + pk - sc, unit = total / q;
  const perUnit = hasNum(i.answer, unit) && !hasNum(i.answer, total);
  if (!hasNum(i.answer, perUnit ? unit : total)) return null;
  return fin([
    T(l, perUnit ? `Before dividing by ${m(q)} units, combine material and labour costs for the whole batch.` : `The factory spends ${rs(rm)} on materials and ${rs(lb)} on labour. Together they form the base for overheads.`, `प्राइम लागत सामग्री और श्रम का योग है।`, `ਪ੍ਰਾਈਮ ਲਾਗਤ ਸਮੱਗਰੀ ਅਤੇ ਮਜ਼ਦੂਰੀ ਦਾ ਜੋੜ ਹੈ।`),
    math(`${m(rm)}+${m(lb)}=${m(prime)}`),
    T(l, `The factory overhead is ${pc(oh)} of the prime cost.`, `फैक्ट्री ओवरहेड प्राइम लागत का ${pc(oh)} है।`, `ਫੈਕਟਰੀ ਓਵਰਹੈੱਡ ਪ੍ਰਾਈਮ ਲਾਗਤ ਦਾ ${pc(oh)} ਹੈ।`),
    math(`${m(prime)}\\times\\frac{${m(oh)}}{100}=${m(over)}`),
    T(l, `Add packaging and subtract the scrap recovery to get the net production cost.`, `पैकेजिंग जोड़ें और कबाड़ की वसूली घटाएँ, इससे शुद्ध उत्पादन लागत मिलती है।`, `ਪੈਕੇਜਿੰਗ ਜੋੜੋ ਅਤੇ ਕਬਾੜ ਦੀ ਵਸੂਲੀ ਘਟਾਓ, ਇਸ ਨਾਲ ਸ਼ੁੱਧ ਉਤਪਾਦਨ ਲਾਗਤ ਮਿਲਦੀ ਹੈ।`),
    math(`${m(prime)}+${m(over)}+${m(pk)}-${m(sc)}=${m(total)}`),
    ...(perUnit ? [T(l, `Share it over the ${m(q)} usable units.`, `इसे ${m(q)} उपयोगी इकाइयों में बाँटें।`, `ਇਸਨੂੰ ${m(q)} ਵਰਤੋਂਯੋਗ ਇਕਾਈਆਂ ਵਿੱਚ ਵੰਡੋ।`), math(`\\frac{${m(total)}}{${m(q)}}=${m(unit)}`)] : []),
  ], i);
};

const scrapUnitCost = wastageUnitCost;

const requiredFinalRecovery: Composer = (i) => {
  const { language: l, variables: v } = i;
  const total = num(v.totalCost), prior = rupees(v.priorRecoveries), t = sgn(v.targetDirection, v.targetRatePercent);
  const need = (total * (100 + t)) / 100, ps = prior.reduce((a, b) => a + b, 0), last = need - ps;
  if (!hasNum(i.answer, last)) return null;
  return fin([
    T(l, `For an overall ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} on ${rs(total)}, the total recovery must be:`, `${rs(total)} पर कुल ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए कुल वसूली होनी चाहिए:`, `${rs(total)} 'ਤੇ ਕੁੱਲ ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਕੁੱਲ ਵਸੂਲੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`${m(total)}\\times\\frac{${m(100 + t)}}{100}=${m(need)}`),
    T(l, `The earlier recoveries already add up to:`, `पहले की वसूलियाँ मिलकर पहले ही हैं:`, `ਪਹਿਲਾਂ ਦੀਆਂ ਵਸੂਲੀਆਂ ਮਿਲ ਕੇ ਪਹਿਲਾਂ ਹੀ ਹਨ:`),
    math(`${prior.map(m).join("+")}=${m(ps)}`),
    T(l, `The final recovery must make up the rest.`, `अंतिम वसूली को बाकी पूरा करना है।`, `ਅੰਤਿਮ ਵਸੂਲੀ ਨੂੰ ਬਾਕੀ ਪੂਰਾ ਕਰਨਾ ਹੈ।`),
    math(`${m(need)}-${m(ps)}=${m(last)}`),
  ], i);
};

const recoveryRate: Composer = (i) => {
  const { language: l, variables: v, answer } = i;
  const x = num(v.lossPercent), rem = 100 - x, r = (x / rem) * 100;
  const stmt = /Statement|कथन|ਕਥਨ/.test(answer);
  if (stmt ? !(/2/.test(answer) && !/[13]/.test(answer)) : !hasNum(answer, r)) return null;
  return fin([
    T(l, `Take the original capital as 100. After a ${pc(x)} loss, what remains is:`, `मूल पूँजी 100 मानें। ${pc(x)} हानि के बाद बचता है:`, `ਅਸਲ ਪੂੰਜੀ 100 ਮੰਨੋ। ${pc(x)} ਘਾਟਾ ਤੋਂ ਬਾਅਦ ਬਚਦਾ ਹੈ:`),
    math(`100-${m(x)}=${m(rem)}`),
    T(l, `To get back to 100, the remaining ${m(rem)} must grow by ${m(x)}, and this gain is measured on the smaller remaining capital.`, `100 तक लौटने के लिए बचे ${m(rem)} को ${m(x)} बढ़ना होगा, और यह वृद्धि छोटी बची पूँजी पर नापी जाती है।`, `100 ਤੱਕ ਵਾਪਸ ਪਹੁੰਚਣ ਲਈ ਬਚੇ ${m(rem)} ਨੂੰ ${m(x)} ਵਧਣਾ ਹੋਵੇਗਾ, ਅਤੇ ਇਹ ਵਾਧਾ ਛੋਟੀ ਬਚੀ ਪੂੰਜੀ 'ਤੇ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(x)}}{${m(rem)}}\\times100=${m(r)}\\%`),
    ...(stmt ? [T(l, `The needed ${pc(r)} is more than the ${pc(x)} lost, so the same percentage can never restore the capital; only the statement saying it is measured on the remaining capital holds.`, `आवश्यक ${pc(r)}, खोए हुए ${pc(x)} से अधिक है, इसलिए वही प्रतिशत पूँजी कभी वापस नहीं ला सकता; केवल वही कथन सही है जो कहता है कि यह बची पूँजी पर नापा जाता है।`, `ਲੋੜੀਂਦਾ ${pc(r)}, ਗੁਆਏ ${pc(x)} ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਉਹੀ ਪ੍ਰਤੀਸ਼ਤ ਪੂੰਜੀ ਕਦੇ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਸਕਦਾ; ਸਿਰਫ਼ ਉਹੀ ਕਥਨ ਸਹੀ ਹੈ ਜੋ ਕਹਿੰਦਾ ਹੈ ਕਿ ਇਹ ਬਚੀ ਪੂੰਜੀ 'ਤੇ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ।`)] : []),
  ], i);
};

const commissionResult: Composer = (i) => {
  const { language: l, variables: v } = i;
  const E = num(v.effectiveCost), gp = num(v.grossSellingPrice), c = num(v.commissionPercent), com = (gp * c) / 100, net = gp - com;
  const tail = totalsToResult(l, E, net, i.answer, i.qlId);
  if (!tail) return null;
  return fin([
    T(l, `The marketplace keeps ${pc(c)} of the gross price.`, `मार्केटप्लेस सकल मूल्य का ${pc(c)} रखता है।`, `ਮਾਰਕੀਟਪਲੇਸ ਕੁੱਲ ਮੁੱਲ ਦਾ ${pc(c)} ਰੱਖਦਾ ਹੈ।`),
    math(`${m(gp)}\\times\\frac{${m(c)}}{100}=${m(com)},\\quad ${m(gp)}-${m(com)}=${m(net)}`),
    ...tail], i);
};

const targetGross: Composer = (i) => {
  const { language: l, variables: v } = i;
  const E = num(v.effectiveCost), t = sgn(v.targetDirection, v.targetRatePercent), c = num(v.commissionPercent), net = (E * (100 + t)) / 100, gp = (net * 100) / (100 - c);
  if (!hasNum(i.answer, gp)) return null;
  return fin([
    T(l, `For a ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} on ${rs(E)}, the seller must actually receive:`, `${rs(E)} पर ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए विक्रेता को वास्तव में मिलना चाहिए:`, `${rs(E)} 'ਤੇ ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਵਿਕਰੇਤਾ ਨੂੰ ਅਸਲ ਵਿੱਚ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ:`),
    math(`${m(E)}\\times\\frac{${m(100 + t)}}{100}=${m(net)}`),
    T(l, `After the ${pc(c)} commission only ${pc(100 - c)} of the gross price reaches the seller.`, `${pc(c)} कमीशन के बाद सकल मूल्य का केवल ${pc(100 - c)} विक्रेता तक पहुँचता है।`, `${pc(c)} ਕਮੀਸ਼ਨ ਤੋਂ ਬਾਅਦ ਕੁੱਲ ਮੁੱਲ ਦਾ ਸਿਰਫ਼ ${pc(100 - c)} ਵਿਕਰੇਤਾ ਤੱਕ ਪਹੁੰਚਦਾ ਹੈ।`),
    math(`\\frac{${m(net)}\\times100}{${m(100 - c)}}=${m(gp)}`),
  ], i);
};

export const CP006_COMPOSERS: Record<string, Composer> = {
  FLAT_COMPONENTS_TO_EFFECTIVE_COST: flatComponents,
  PURCHASE_AND_OVERHEAD_RATE_TO_EFFECTIVE_COST: purchaseOverhead,
  EFFECTIVE_COST_AND_RATE_TO_SELLING_PRICE: effectiveToSelling,
  PURCHASE_EXPENSES_AND_SP_TO_RESULT: expensesAndSpToResult,
  SP_TARGET_RATE_TO_MAX_EXPENSE: maxExpense,
  WASTAGE_TO_EFFECTIVE_UNIT_COST: wastageUnitCost,
  WASTAGE_AND_TARGET_RATE_TO_UNIT_SP: wastageUnitSp,
  FIXED_VARIABLE_COST_TO_BREAK_EVEN_QUANTITY: breakEvenQuantity,
  FIXED_VARIABLE_COST_AND_TARGET_PROFIT_TO_QUANTITY: targetProfitQuantity,
  FIXED_COST_QUANTITY_TO_BREAK_EVEN_SP: breakEvenSp,
  EARLIER_LOSS_TO_REQUIRED_NEXT_SP: earlierLoss,
  TOTAL_RECOVERY_AND_RATE_TO_EFFECTIVE_COST: recoveryToCost,
  MIXED_FLAT_PERCENT_OVERHEAD_TO_EFFECTIVE_COST: mixedOverhead,
  EFFECTIVE_COST_AND_PURCHASE_TO_TOTAL_EXPENSE: totalExpense,
  PURCHASE_FLAT_AND_EFFECTIVE_COST_TO_OVERHEAD_RATE: overheadRate,
  MANUFACTURING_COMPONENTS_TO_UNIT_COST: manufacturing,
  WASTAGE_SCRAP_TO_EFFECTIVE_UNIT_COST: scrapUnitCost,
  BREAK_EVEN_QUANTITY_TO_FIXED_COST: beToFixed,
  BREAK_EVEN_QUANTITY_TO_VARIABLE_COST: beToVariable,
  FIXED_VARIABLE_QUANTITY_TARGET_PROFIT_TO_SP: sellingForTargetProfit,
  FIXED_COST_AND_CM_RATIO_TO_BREAK_EVEN_REVENUE: beRevenue,
  FIXED_COST_AND_BREAK_EVEN_REVENUE_TO_CM_RATIO: beToCm,
  MULTI_PRODUCT_MIX_TO_BREAK_EVEN_BUNDLES: productMix,
  ACTUAL_AND_BREAK_EVEN_REVENUE_TO_MARGIN_OF_SAFETY: marginOfSafety,
  TOTAL_COST_PRIOR_RECOVERIES_TARGET_TO_FINAL_RECOVERY: requiredFinalRecovery,
  LOSS_RATE_TO_REQUIRED_RECOVERY_RATE_ON_REMAINING_CAPITAL: recoveryRate,
  EFFECTIVE_COST_GROSS_SP_COMMISSION_TO_RESULT: commissionResult,
  EFFECTIVE_COST_TARGET_RATE_COMMISSION_TO_GROSS_SP: targetGross,
};
