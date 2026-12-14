/** CP-002 (discounts, successive discounts, offers, cashback, coupons) number-specific composers. */
import type { PnlExplainInput } from "./pnl-numeric-explain";

type Composer = (input: PnlExplainInput) => string | null;
type Lang = PnlExplainInput["language"];

const num = (v: unknown): number => Number(String(v ?? "").replace(/[₹,%\s,]/g, ""));
const has = (v: Readonly<Record<string, unknown>>, k: string) => v[k] !== undefined && v[k] !== "";
const m = (x: number) => String(Number(x.toFixed(6)));
const g = (x: number) => Number(x.toFixed(2)).toLocaleString("en-US", { maximumFractionDigits: 2, useGrouping: false });
const rs = (x: number) => `₹${g(x)}`;
const pc = (x: number) => `${g(x)}%`;
const math = (e: string) => `$$${e}$$`;
const close = (a: number, b: number) => Math.abs(a - b) < 1e-4 * Math.max(1, Math.abs(b));
const T = (l: Lang, en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);
const FINAL: Record<Lang, string> = { en: "Final answer", hi: "अंतिम उत्तर", pa: "ਅੰਤਿਮ ਉੱਤਰ" };
const fin = (lines: string[], i: PnlExplainInput) => `${lines.join("\n\n")}\n\n**${FINAL[i.language]}:** ${i.answer}`;

/** Does the delivered answer text contain this number (ignoring commas, trailing zeros)? */
function hasNum(answer: string, value: number): boolean {
  const a = answer.replace(/,/g, "");
  const v = Number(value.toFixed(2));
  const candidates = new Set([String(v), v.toFixed(2), v.toFixed(1)]);
  return [...candidates].some((c) => new RegExp(`(^|[^\\d.])${c.replace(".", "\\.")}(?![\\d])`).test(a));
}

const W = {
  mp: (l: Lang) => T(l, "marked price", "अंकित मूल्य", "ਅੰਕਿਤ ਮੁੱਲ"),
  sp: (l: Lang) => T(l, "selling price", "विक्रय मूल्य", "ਵਿਕਰੀ ਮੁੱਲ"),
  cp: (l: Lang) => T(l, "cost price", "क्रय मूल्य", "ਲਾਗਤ ਮੁੱਲ"),
  disc: (l: Lang) => T(l, "discount", "छूट", "ਛੂਟ"),
  eff: (l: Lang) => T(l, "effective price", "प्रभावी मूल्य", "ਪ੍ਰਭਾਵੀ ਮੁੱਲ"),
};

/** Step through successive percentage discounts from a starting amount. */
function successiveSteps(l: Lang, start: number, rates: number[], coupon = false): { lines: string[]; final: number } {
  const lines: string[] = [];
  let cur = start;
  rates.forEach((r, idx) => {
    const next = cur * (1 - r / 100);
    const ord = T(l, ["first", "second", "third", "fourth"][idx], ["पहली", "दूसरी", "तीसरी", "चौथी"][idx], ["ਪਹਿਲੀ", "ਦੂਜੀ", "ਤੀਜੀ", "ਚੌਥੀ"][idx]);
    lines.push(
      T(l, coupon
          ? `The ${ord} reduction of ${pc(r)} applies to ${rs(cur)}, leaving ${rs(next)}.`
          : rates.length > 2
            ? `Reduction ${idx+1} saves ${rs(cur-next)} on the current price of ${rs(cur)}.`
            : start === 100
              ? `On a base of ${m(cur)}, the ${ord} reduction saves ${m(cur-next)}.`
              : `The ${ord} discount takes ${pc(r)} off ${m(cur)}, leaving ${m(next)} for ${idx + 1 === rates.length ? "the buyer to pay" : "the next reduction"}.`,
        `${ord} छूट ${m(cur)} पर लगेगी। ${pc(r)} घटाने पर ${m(next)} बचेंगे।`,
        `${ord} ਛੂਟ ${m(cur)} ਉੱਤੇ ਲੱਗੇਗੀ। ${pc(r)} ਘਟਾਉਣ ਤੇ ${m(next)} ਬਚਣਗੇ।`),
      math(`${m(cur)}\\times\\frac{${m(100 - r)}}{100}=${m(next)}`),
    );
    cur = next;
  });
  return { lines, final: cur };
}

const rates = (v: Readonly<Record<string, unknown>>, keys: string[]) => keys.filter((k) => has(v, k)).map((k) => num(v[k]));
const SUCC_KEYS = ["firstDiscountPercent", "secondDiscountPercent", "thirdDiscountPercent", "fourthDiscountPercent"];

const mpDiscountToSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), r = num(v.discountPercent), d = (mp * r) / 100, sp = mp - d;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `The discount is ${pc(r)} of the marked price.`, `छूट अंकित मूल्य का ${pc(r)} है।`, `ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${pc(r)} ਹੈ।`),
    math(`${m(mp)}\\times\\frac{${m(r)}}{100}=${m(d)}`),
    T(l, `Subtract the discount from the marked price.`, `अंकित मूल्य में से छूट घटाएँ।`, `ਅੰਕਿਤ ਮੁੱਲ ਵਿੱਚੋਂ ਛੂਟ ਘਟਾਓ।`),
    math(`${m(mp)}-${m(d)}=${m(sp)}`),
    T(l, `So the customer pays ${rs(sp)}.`, `अतः ग्राहक ${rs(sp)} देगा।`, `ਇਸ ਲਈ ਗਾਹਕ ${rs(sp)} ਦੇਵੇਗਾ।`),
  ], i);
};

const mpSpToDiscount: Composer = (i) => {
  const { language: l, variables: v } = i;
  let mp: number, sp: number;
  if (has(v, "markedPriceExpression")) {
    mp = parseFloat(String(v.markedPriceExpression)); sp = parseFloat(String(v.sellingPriceExpression));
    if (!(mp > 0) || !(sp > 0)) return null;
    const r = ((mp - sp) / mp) * 100;
    if (!hasNum(i.answer, r)) return null;
    return fin([
      T(l, `Compare the two prices part by part: the marked price is ${m(mp)}x and the selling price is ${m(sp)}x.`, `दोनों मूल्यों की भाग-दर-भाग तुलना करें: अंकित मूल्य ${m(mp)}x और विक्रय मूल्य ${m(sp)}x है।`, `ਦੋਵੇਂ ਮੁੱਲਾਂ ਦੀ ਹਿੱਸੇ-ਹਿੱਸੇ ਤੁਲਨਾ ਕਰੋ: ਅੰਕਿਤ ਮੁੱਲ ${m(mp)}x ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ${m(sp)}x ਹੈ।`),
      math(`${m(mp)}x-${m(sp)}x=${m(mp - sp)}x`),
      T(l, `The discount is always taken on the marked price.`, `छूट हमेशा अंकित मूल्य पर निकाली जाती है।`, `ਛੂਟ ਹਮੇਸ਼ਾ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਕੱਢੀ ਜਾਂਦੀ ਹੈ।`),
      math(`\\frac{${m(mp - sp)}x}{${m(mp)}x}\\times100=${m(r)}\\%`),
    ], i);
  }
  mp = num(v.markedPrice); sp = num(v.sellingPrice);
  const d = mp - sp, r = (d / mp) * 100;
  if (!hasNum(i.answer, r)) return null;
  return fin([
    T(l, `Discount = marked price − selling price.`, `छूट = अंकित मूल्य − विक्रय मूल्य।`, `ਛੂਟ = ਅੰਕਿਤ ਮੁੱਲ − ਵਿਕਰੀ ਮੁੱਲ।`),
    math(`${m(mp)}-${m(sp)}=${m(d)}`),
    T(l, `The discount percentage is taken on the marked price.`, `छूट प्रतिशत अंकित मूल्य पर निकाला जाता है।`, `ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(d)}}{${m(mp)}}\\times100=${m(r)}\\%`),
    T(l, `So the discount is ${pc(r)}.`, `अतः छूट ${pc(r)} है।`, `ਇਸ ਲਈ ਛੂਟ ${pc(r)} ਹੈ।`),
  ], i);
};

const spDiscountToMp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const sp = num(v.sellingPrice), r = num(v.discountPercent), f = 100 - r, mp = (sp * 100) / f;
  if (!hasNum(i.answer, mp)) return null;
  return fin([
    T(l, `After a ${pc(r)} discount, the customer pays ${pc(f)} of the marked price.`, `${pc(r)} छूट के बाद ग्राहक अंकित मूल्य का ${pc(f)} देता है।`, `${pc(r)} ਛੂਟ ਤੋਂ ਬਾਅਦ ਗਾਹਕ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${pc(f)} ਦਿੰਦਾ ਹੈ।`),
    math(`${m(f)}\\%\\ =\\ ${m(sp)}`),
    T(l, `So the marked price is found by dividing by ${m(f)} and multiplying by 100.`, `इसलिए अंकित मूल्य = ${m(sp)} ÷ ${m(f)} × 100।`, `ਇਸ ਲਈ ਅੰਕਿਤ ਮੁੱਲ = ${m(sp)} ÷ ${m(f)} × 100।`),
    math(`\\frac{${m(sp)}}{${m(f)}}\\times100=${m(mp)}`),
    T(l, `So the marked price is ${rs(mp)}.`, `अतः अंकित मूल्य ${rs(mp)} है।`, `ਇਸ ਲਈ ਅੰਕਿਤ ਮੁੱਲ ${rs(mp)} ਹੈ।`),
  ], i);
};

const successiveToSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  let mp: number; let rs_: number[];
  if (has(v, "offerTable")) {
    const row = (v.offerTable as unknown[][]).find((r) => String(r[0]) === String(v.selectedOffer));
    if (!row) return null;
    mp = num(v.markedPrice); rs_ = row.slice(1).map(num);
  } else { mp = num(v.markedPrice); rs_ = rates(v, SUCC_KEYS); }
  if (rs_.length < 2 || !(mp > 0)) return null;
  const { lines, final } = successiveSteps(l, mp, rs_);
  if (!hasNum(i.answer, final)) return null;
  const qn = Number(i.qlId.replace(/\D/g, ""));
  const opening = qn === 40
    ? T(l, `Each discount is taken on the price left after the previous one, not on the original price.`, `हर छूट पिछली छूट के बाद बचे मूल्य पर लगती है, मूल मूल्य पर नहीं।`, `ਹਰ ਛੂਟ ਪਿਛਲੀ ਛੂਟ ਤੋਂ ਬਾਅਦ ਬਚੇ ਮੁੱਲ 'ਤੇ ਲੱਗਦੀ ਹੈ, ਅਸਲ ਮੁੱਲ 'ਤੇ ਨਹੀਂ।`)
    : qn === 57
      ? T(l, `With ${rs_.length} discounts in a row, apply them one at a time, each on the amount that remains.`, `लगातार ${rs_.length} छूट होने पर उन्हें एक-एक करके, हर बार बचे हुए मूल्य पर लगाएँ।`, `ਲਗਾਤਾਰ ${rs_.length} ਛੂਟਾਂ ਹੋਣ 'ਤੇ ਉਹਨਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ, ਹਰ ਵਾਰ ਬਚੇ ਮੁੱਲ 'ਤੇ ਲਗਾਓ।`)
      : T(l, `Use the offer you are asked about and apply its two reductions in order, each on what is left.`, `जिस ऑफ़र के बारे में पूछा है उसकी दोनों कटौतियाँ क्रम से लगाएँ, हर बार बचे मूल्य पर।`, `ਜਿਸ ਆਫ਼ਰ ਬਾਰੇ ਪੁੱਛਿਆ ਹੈ ਉਸਦੀਆਂ ਦੋਵੇਂ ਕਟੌਤੀਆਂ ਕ੍ਰਮ ਨਾਲ ਲਗਾਓ, ਹਰ ਵਾਰ ਬਚੇ ਮੁੱਲ 'ਤੇ।`);
  return fin([
    opening,
    ...lines,
    T(l, qn === 65 ? `The selected row therefore gives a price of ${rs(final)}.` : `${rs_.length} reductions bring the marked price of ${rs(mp)} down to ${rs(final)}.`, `अतः अंतिम विक्रय मूल्य ${rs(final)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਵਿਕਰੀ ਮੁੱਲ ${rs(final)} ਹੈ।`),
  ], i);
};

const successiveToEquivalent: Composer = (i) => {
  const { language: l, variables: v, answer } = i;
  const a = num(v.firstDiscountPercent), b = num(v.secondDiscountPercent);
  const { lines, final } = successiveSteps(l, 100, [a, b]);
  const eq = 100 - final;
  if (/\b1\b|1\./.test("") ) return null;
  if (!hasNum(answer, eq)) {
    // statement-style question (QL-067): only accept when it is the usual "Statement 2 only" shape
    if (!/2/.test(answer) || /1/.test(answer)) return null;
    return fin([
      T(l, `Take the price as 100 and apply the two discounts one after the other.`, `मूल्य 100 मानकर दोनों छूट एक के बाद एक लगाएँ।`, `ਮੁੱਲ 100 ਮੰਨ ਕੇ ਦੋਵੇਂ ਛੂਟਾਂ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਲਗਾਓ।`),
      ...lines,
      T(l, `The equivalent discount is 100 − ${m(final)} = ${pc(eq)}, not ${a} + ${b} = ${m(a + b)}%. So adding the rates (statement 1) is wrong.`, `समतुल्य छूट = 100 − ${m(final)} = ${pc(eq)} है, ${a} + ${b} = ${m(a + b)}% नहीं। इसलिए दरें जोड़ना (कथन 1) गलत है।`, `ਬਰਾਬਰ ਛੂਟ = 100 − ${m(final)} = ${pc(eq)} ਹੈ, ${a} + ${b} = ${m(a + b)}% ਨਹੀਂ। ਇਸ ਲਈ ਦਰਾਂ ਜੋੜਨਾ (ਕਥਨ 1) ਗਲਤ ਹੈ।`),
      T(l, `The second discount does work on the price left after the first, so statement 2 is correct.`, `दूसरी छूट पहली के बाद बचे मूल्य पर ही लगती है, इसलिए कथन 2 सही है।`, `ਦੂਜੀ ਛੂਟ ਪਹਿਲੀ ਤੋਂ ਬਾਅਦ ਬਚੇ ਮੁੱਲ 'ਤੇ ਹੀ ਲੱਗਦੀ ਹੈ, ਇਸ ਲਈ ਕਥਨ 2 ਸਹੀ ਹੈ।`),
    ], i);
  }
  return fin([
    T(l, `Take the price as 100 and apply the two discounts one after the other.`, `मूल्य 100 मानकर दोनों छूट एक के बाद एक लगाएँ।`, `ਮੁੱਲ 100 ਮੰਨ ਕੇ ਦੋਵੇਂ ਛੂਟਾਂ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਲਗਾਓ।`),
    ...lines,
    T(l, `The total reduction is the single equivalent discount.`, `कुल कमी ही समतुल्य एकल छूट है।`, `ਕੁੱਲ ਕਮੀ ਹੀ ਬਰਾਬਰ ਇਕਹਿਰੀ ਛੂਟ ਹੈ।`),
    math(`100-${m(final)}=${m(eq)}`),
    T(l, `So the equivalent discount is ${pc(eq)}.`, `अतः समतुल्य छूट ${pc(eq)} है।`, `ਇਸ ਲਈ ਬਰਾਬਰ ਛੂਟ ${pc(eq)} ਹੈ।`),
  ], i);
};

const mpDiscountToAmount: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), r = num(v.discountPercent), d = (mp * r) / 100;
  if (!hasNum(i.answer, d)) return null;
  return fin([
    T(l, `The discount is ${pc(r)} of the marked price.`, `छूट अंकित मूल्य का ${pc(r)} है।`, `ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${pc(r)} ਹੈ।`),
    math(`${m(mp)}\\times\\frac{${m(r)}}{100}=${m(d)}`),
    T(l, `So the discount is ${rs(d)}.`, `अतः छूट ${rs(d)} है।`, `ਇਸ ਲਈ ਛੂਟ ${rs(d)} ਹੈ।`),
  ], i);
};

const mpAmountToDiscount: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountAmount), r = (d / mp) * 100;
  if (!hasNum(i.answer, r)) return null;
  return fin([
    T(l, `The discount percentage is taken on the marked price.`, `छूट प्रतिशत अंकित मूल्य पर निकाला जाता है।`, `ਛੂਟ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(d)}}{${m(mp)}}\\times100=${m(r)}\\%`),
    T(l, `So the discount is ${pc(r)}.`, `अतः छूट ${pc(r)} है।`, `ਇਸ ਲਈ ਛੂਟ ${pc(r)} ਹੈ।`),
  ], i);
};

const mpAmountToSp: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountAmount), sp = mp - d;
  if (!hasNum(i.answer, sp)) return null;
  return fin([
    T(l, `Selling price = marked price − discount.`, `विक्रय मूल्य = अंकित मूल्य − छूट।`, `ਵਿਕਰੀ ਮੁੱਲ = ਅੰਕਿਤ ਮੁੱਲ − ਛੂਟ।`),
    math(`${m(mp)}-${m(d)}=${m(sp)}`),
    T(l, `So the selling price is ${rs(sp)}.`, `अतः विक्रय मूल्य ${rs(sp)} है।`, `ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp)} ਹੈ।`),
  ], i);
};

const knownEquivalentToMissing: Composer = (i) => {
  const { language: l, variables: v } = i;
  const k = num(v.knownDiscountPercent), e = num(v.equivalentDiscountPercent);
  const left = 100 - e, afterFirst = 100 - k, second = (1 - left / afterFirst) * 100;
  if (!hasNum(i.answer, second)) return null;
  return fin([
    T(l, `Take the price as 100. The equivalent discount ${pc(e)} leaves ${m(left)}.`, `मूल्य 100 मानें। समतुल्य छूट ${pc(e)} के बाद ${m(left)} बचता है।`, `ਮੁੱਲ 100 ਮੰਨੋ। ਬਰਾਬਰ ਛੂਟ ${pc(e)} ਤੋਂ ਬਾਅਦ ${m(left)} ਬਚਦਾ ਹੈ।`),
    T(l, `The first discount ${pc(k)} leaves ${m(afterFirst)}.`, `पहली छूट ${pc(k)} के बाद ${m(afterFirst)} बचता है।`, `ਪਹਿਲੀ ਛੂਟ ${pc(k)} ਤੋਂ ਬਾਅਦ ${m(afterFirst)} ਬਚਦਾ ਹੈ।`),
    T(l, `The second discount takes ${m(afterFirst)} down to ${m(left)}, so it is the fall measured against ${m(afterFirst)}.`, `दूसरी छूट ${m(afterFirst)} को ${m(left)} तक लाती है, इसलिए यह ${m(afterFirst)} के आधार पर कमी है।`, `ਦੂਜੀ ਛੂਟ ${m(afterFirst)} ਨੂੰ ${m(left)} ਤੱਕ ਲਿਆਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ${m(afterFirst)} ਦੇ ਆਧਾਰ 'ਤੇ ਕਮੀ ਹੈ।`),
    math(`\\frac{${m(afterFirst)}-${m(left)}}{${m(afterFirst)}}\\times100=${m(second)}\\%`),
  ], i);
};

const singleVsSuccessive: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), s = num(v.singleDiscountPercent);
  const single = mp * (1 - s / 100);
  const { lines, final } = successiveSteps(l, mp, rates(v, SUCC_KEYS));
  const diff = Math.abs(single - final);
  if (!(Math.abs(diff) < 1e-9 || hasNum(i.answer, diff))) return null;
  return fin([
    T(l, `Offer 1: a single ${pc(s)} discount.`, `ऑफ़र 1: एकल ${pc(s)} छूट।`, `ਆਫ਼ਰ 1: ਇਕਹਿਰੀ ${pc(s)} ਛੂਟ।`),
    math(`${m(mp)}\\times\\frac{${m(100 - s)}}{100}=${m(single)}`),
    T(l, `Offer 2: the successive discounts, one after the other.`, `ऑफ़र 2: क्रमिक छूट, एक के बाद एक।`, `ਆਫ਼ਰ 2: ਲਗਾਤਾਰ ਛੂਟਾਂ, ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ।`),
    ...lines,
    T(l, `The lower price is the better deal. The two prices are ${rs(single)} and ${rs(final)}, so they differ by ${rs(diff)}.`, `कम मूल्य वाला ऑफ़र बेहतर है। दोनों मूल्य ${rs(single)} और ${rs(final)} हैं, अतः अंतर ${rs(diff)} है।`, `ਘੱਟ ਮੁੱਲ ਵਾਲਾ ਆਫ਼ਰ ਬਿਹਤਰ ਹੈ। ਦੋਵੇਂ ਮੁੱਲ ${rs(single)} ਅਤੇ ${rs(final)} ਹਨ, ਇਸ ਲਈ ਅੰਤਰ ${rs(diff)} ਹੈ।`),
  ], i);
};

const cpMarkupDiscountToResult: Composer = (i) => {
  const { language: l, variables: v } = i;
  const cp = num(v.costPrice), mk = num(v.markupPercent), d = num(v.discountPercent);
  const mp = cp * (1 + mk / 100), sp = mp * (1 - d / 100), diff = sp - cp, rate = (Math.abs(diff) / cp) * 100;
  const wantsAmount = hasNum(i.answer, Math.abs(diff)) && !hasNum(i.answer, rate);
  if (!wantsAmount && !hasNum(i.answer, rate) && Math.abs(diff) > 1e-9) return null;
  const word = diff > 0 ? T(l, "profit", "लाभ", "ਮੁਨਾਫ਼ਾ") : T(l, "loss", "हानि", "ਘਾਟਾ");
  const qn = Number(i.qlId.replace(/\D/g, "")); const variant = qn === 66 ? 1 : qn === 48 ? 0 : 2;
  const lines = [
    variant === 0
      ? T(l, `Raising the price ${pc(mk)} above cost gives the marked price: ${pc(100 + mk)} of ${rs(cp)}.`, `लागत से ${pc(mk)} ऊपर रखने पर अंकित मूल्य ${rs(cp)} का ${pc(100 + mk)} होता है।`, `ਲਾਗਤ ਤੋਂ ${pc(mk)} ਉੱਪਰ ਰੱਖਣ 'ਤੇ ਅੰਕਿਤ ਮੁੱਲ ${rs(cp)} ਦਾ ${pc(100 + mk)} ਹੁੰਦਾ ਹੈ।`)
      : variant === 1
        ? T(l, `Start from the cost ${rs(cp)}. Adding ${pc(mk)} of it sets the marked price.`, `क्रय मूल्य ${rs(cp)} से शुरू करें। इसका ${pc(mk)} जोड़ने पर अंकित मूल्य बनता है।`, `ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਇਸਦਾ ${pc(mk)} ਜੋੜਨ 'ਤੇ ਅੰਕਿਤ ਮੁੱਲ ਬਣਦਾ ਹੈ।`)
        : T(l, `The markup is on the cost price, so the marked price is ${pc(100 + mk)} of ${rs(cp)}.`, `मार्कअप क्रय मूल्य पर है, इसलिए अंकित मूल्य ${rs(cp)} का ${pc(100 + mk)} है।`, `ਮਾਰਕਅੱਪ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਅੰਕਿਤ ਮੁੱਲ ${rs(cp)} ਦਾ ${pc(100 + mk)} ਹੈ।`),
    math(`${m(cp)}\\times\\frac{${m(100 + mk)}}{100}=${m(mp)}`),
    T(l, `The discount is on the marked price, so the selling price is ${pc(100 - d)} of ${rs(mp)}.`, `छूट अंकित मूल्य पर है, इसलिए विक्रय मूल्य ${rs(mp)} का ${pc(100 - d)} है।`, `ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${rs(mp)} ਦਾ ${pc(100 - d)} ਹੈ।`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}=${m(sp)}`),
  ];
  if (Math.abs(diff) < 1e-9) {
    return fin([...lines, T(l, `The selling price equals the cost price, so there is no profit and no loss.`, `विक्रय मूल्य क्रय मूल्य के बराबर है, इसलिए न लाभ है, न हानि।`, `ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਨਾ ਮੁਨਾਫ਼ਾ ਹੈ, ਨਾ ਘਾਟਾ।`)], i);
  }
  lines.push(
    T(l, `Compare with the cost price ${rs(cp)}.`, `क्रय मूल्य ${rs(cp)} से तुलना करें।`, `ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਨਾਲ ਤੁਲਨਾ ਕਰੋ।`),
    math(diff > 0 ? `${m(sp)}-${m(cp)}=${m(diff)}` : `${m(cp)}-${m(sp)}=${m(-diff)}`),
  );
  if (!wantsAmount) {
    lines.push(
      T(l, `The ${word} percentage is taken on the cost price.`, `${word} प्रतिशत क्रय मूल्य पर निकाला जाता है।`, `${word} ਪ੍ਰਤੀਸ਼ਤ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
      math(`\\frac{${m(Math.abs(diff))}}{${m(cp)}}\\times100=${m(rate)}\\%`),
    );
  }
  return fin(lines, i);
};

const mpCpTargetToDiscount: Composer = (i) => {
  const { language: l, variables: v } = i;
  const cp = num(v.costPrice), t = num(v.targetRatePercent), isLoss = String(v.targetDirection) === "loss";
  const target = cp * (1 + (isLoss ? -t : t) / 100);
  const hasMp = has(v, "markedPrice");
  if (!hasMp) return null;
  const mp = num(v.markedPrice), r = ((mp - target) / mp) * 100;
  if (has(v, "requiredDiscountPercent") ? Math.abs(r - num(v.requiredDiscountPercent)) > 0.01 : !hasNum(i.answer, r)) return null;
  const w = isLoss ? T(l, "loss", "हानि", "ਘਾਟਾ") : T(l, "profit", "लाभ", "ਮੁਨਾਫ਼ਾ");
  const ds = has(v, "statementOne")
    ? [T(l, `Statement 1 gives the cost price and the target, but not the marked price. Statement 2 gives only the marked price. Neither is enough alone, so use both.`, `कथन 1 क्रय मूल्य और लक्ष्य देता है, पर अंकित मूल्य नहीं। कथन 2 केवल अंकित मूल्य देता है। अकेला कोई भी पर्याप्त नहीं, इसलिए दोनों चाहिए।`, `ਕਥਨ 1 ਲਾਗਤ ਮੁੱਲ ਅਤੇ ਟੀਚਾ ਦਿੰਦਾ ਹੈ, ਪਰ ਅੰਕਿਤ ਮੁੱਲ ਨਹੀਂ। ਕਥਨ 2 ਸਿਰਫ਼ ਅੰਕਿਤ ਮੁੱਲ ਦਿੰਦਾ ਹੈ। ਇਕੱਲਾ ਕੋਈ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ, ਇਸ ਲਈ ਦੋਵੇਂ ਚਾਹੀਦੇ ਹਨ।`)]
    : [];
  return fin([
    ...ds,
    T(l, `To get a ${pc(t)} ${w} on ${rs(cp)}, the selling price must be:`, `${rs(cp)} पर ${pc(t)} ${w} के लिए विक्रय मूल्य होना चाहिए:`, `${rs(cp)} 'ਤੇ ${pc(t)} ${w} ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ:`),
    math(`${m(cp)}\\times\\frac{${m(isLoss ? 100 - t : 100 + t)}}{100}=${m(target)}`),
    T(l, `The marked price is ${rs(mp)}, so the discount needed is:`, `अंकित मूल्य ${rs(mp)} है, इसलिए आवश्यक छूट:`, `ਅੰਕਿਤ ਮੁੱਲ ${rs(mp)} ਹੈ, ਇਸ ਲਈ ਲੋੜੀਂਦੀ ਛੂਟ:`),
    math(`\\frac{${m(mp)}-${m(target)}}{${m(mp)}}\\times100=${m(r)}\\%`),
  ], i);
};

const cpDiscountTargetToMarkup: Composer = (i) => {
  const { language: l, variables: v } = i;
  const cp = num(v.costPrice), d = num(v.discountPercent), t = num(v.targetRatePercent), isLoss = String(v.targetDirection) === "loss";
  const target = cp * (1 + (isLoss ? -t : t) / 100), mp = (target * 100) / (100 - d), mk = ((mp - cp) / cp) * 100;
  if (!hasNum(i.answer, mk)) return null;
  return fin([
    T(l, `First find the selling price that gives a ${pc(t)} ${isLoss ? "loss" : "profit"} on ${rs(cp)}.`, `पहले वह विक्रय मूल्य निकालें जिस पर ${rs(cp)} पर ${pc(t)} ${isLoss ? "हानि" : "लाभ"} हो।`, `ਪਹਿਲਾਂ ਉਹ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢੋ ਜਿਸ 'ਤੇ ${rs(cp)} 'ਤੇ ${pc(t)} ${isLoss ? "ਘਾਟਾ" : "ਮੁਨਾਫ਼ਾ"} ਹੋਵੇ।`),
    math(`${m(cp)}\\times\\frac{${m(isLoss ? 100 - t : 100 + t)}}{100}=${m(target)}`),
    T(l, `This is ${pc(100 - d)} of the marked price, because a ${pc(d)} discount is allowed.`, `यह अंकित मूल्य का ${pc(100 - d)} है, क्योंकि ${pc(d)} छूट दी जाती है।`, `ਇਹ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${pc(100 - d)} ਹੈ, ਕਿਉਂਕਿ ${pc(d)} ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।`),
    math(`\\frac{${m(target)}}{${m(100 - d)}}\\times100=${m(mp)}`),
    T(l, `The markup is on the cost price.`, `मार्कअप क्रय मूल्य पर निकाला जाता है।`, `ਮਾਰਕਅੱਪ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(mp)}-${m(cp)}}{${m(cp)}}\\times100=${m(mk)}\\%`),
  ], i);
};

const buyXGetYEquivalent: Composer = (i) => {
  const { language: l, variables: v } = i;
  const x = num(v.paidUnits), y = num(v.freeUnits), r = (y / (x + y)) * 100;
  if (!hasNum(i.answer, r)) return null;
  return fin([
    T(l, `The customer takes ${m(x + y)} articles but pays for only ${m(x)}.`, `ग्राहक ${m(x + y)} वस्तुएँ लेता है पर केवल ${m(x)} का भुगतान करता है।`, `ਗਾਹਕ ${m(x + y)} ਵਸਤਾਂ ਲੈਂਦਾ ਹੈ ਪਰ ਸਿਰਫ਼ ${m(x)} ਦਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ।`),
    T(l, `So ${m(y)} out of ${m(x + y)} articles are free.`, `अतः ${m(x + y)} में से ${m(y)} वस्तुएँ मुफ़्त हैं।`, `ਇਸ ਲਈ ${m(x + y)} ਵਿੱਚੋਂ ${m(y)} ਵਸਤਾਂ ਮੁਫ਼ਤ ਹਨ।`),
    math(`\\frac{${m(y)}}{${m(x + y)}}\\times100=${m(r)}\\%`),
  ], i);
};

const buyXGetYUnitPrice: Composer = (i) => {
  const { language: l, variables: v } = i;
  const x = num(v.paidUnits), y = num(v.freeUnits), u = num(v.unitMarkedPrice), p = (u * x) / (x + y);
  if (!hasNum(i.answer, p)) return null;
  return fin([
    T(l, `The customer pays for ${m(x)} articles and gets ${m(x + y)}.`, `ग्राहक ${m(x)} वस्तुओं का भुगतान करता है और ${m(x + y)} पाता है।`, `ਗਾਹਕ ${m(x)} ਵਸਤਾਂ ਦਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ ਅਤੇ ${m(x + y)} ਪਾਉਂਦਾ ਹੈ।`),
    math(`${m(x)}\\times${m(u)}=${m(x * u)}`),
    T(l, `Share this payment over all ${m(x + y)} articles.`, `इस भुगतान को सभी ${m(x + y)} वस्तुओं में बाँटें।`, `ਇਸ ਭੁਗਤਾਨ ਨੂੰ ਸਾਰੀਆਂ ${m(x + y)} ਵਸਤਾਂ ਵਿੱਚ ਵੰਡੋ।`),
    math(`\\frac{${m(x * u)}}{${m(x + y)}}=${m(p)}`),
  ], i);
};

const cashbackToEffective: Composer = (i) => {
  const { language: l, variables: v } = i;
  const b = num(v.billedPrice), c = num(v.cashbackAmount), e = b - c;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    T(l, `Cashback comes back to the customer, so it reduces the cost.`, `कैशबैक ग्राहक को वापस मिलता है, इसलिए यह खर्च घटाता है।`, `ਕੈਸ਼ਬੈਕ ਗਾਹਕ ਨੂੰ ਵਾਪਸ ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਖ਼ਰਚ ਘਟਾਉਂਦਾ ਹੈ।`),
    math(`${m(b)}-${m(c)}=${m(e)}`),
    T(l, `So the effective cost is ${rs(e)}.`, `अतः प्रभावी लागत ${rs(e)} है।`, `ਇਸ ਲਈ ਪ੍ਰਭਾਵੀ ਲਾਗਤ ${rs(e)} ਹੈ।`),
  ], i);
};

const cashbackPercentToEffective: Composer = (i) => {
  const { language: l, variables: v } = i;
  const b = num(v.billedPrice), p = num(v.cashbackPercent), c = (b * p) / 100, e = b - c;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    T(l, `The cashback is ${pc(p)} of the amount paid.`, `कैशबैक भुगतान की गई राशि का ${pc(p)} है।`, `ਕੈਸ਼ਬੈਕ ਦਿੱਤੀ ਰਕਮ ਦਾ ${pc(p)} ਹੈ।`),
    math(`${m(b)}\\times\\frac{${m(p)}}{100}=${m(c)}`),
    math(`${m(b)}-${m(c)}=${m(e)}`),
    T(l, `So the net cost is ${rs(e)}.`, `अतः शुद्ध लागत ${rs(e)} है।`, `ਇਸ ਲਈ ਸ਼ੁੱਧ ਲਾਗਤ ${rs(e)} ਹੈ।`),
  ], i);
};

const discountThenFlatCoupon: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountPercent), c = num(v.couponAmount), after = mp * (1 - d / 100), e = after - c;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    T(l, `First apply the ${pc(d)} discount.`, `पहले ${pc(d)} छूट लगाएँ।`, `ਪਹਿਲਾਂ ${pc(d)} ਛੂਟ ਲਗਾਓ।`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}=${m(after)}`),
    T(l, `Then take off the coupon of ${rs(c)}.`, `फिर ${rs(c)} का कूपन घटाएँ।`, `ਫਿਰ ${rs(c)} ਦਾ ਕੂਪਨ ਘਟਾਓ।`),
    math(`${m(after)}-${m(c)}=${m(e)}`),
  ], i);
};

const discountVsCashback: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountPercent), c = num(v.cashbackAmount);
  const e1 = mp * (1 - d / 100), e2 = mp - c, diff = Math.abs(e1 - e2);
  if (!(Math.abs(diff) < 1e-9 || hasNum(i.answer, diff))) return null;
  return fin([
    T(l, `With the ${pc(d)} discount the customer pays:`, `${pc(d)} छूट पर ग्राहक देता है:`, `${pc(d)} ਛੂਟ 'ਤੇ ਗਾਹਕ ਦਿੰਦਾ ਹੈ:`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}=${m(e1)}`),
    T(l, `With the cashback of ${rs(c)} the net cost is:`, `${rs(c)} कैशबैक पर शुद्ध लागत:`, `${rs(c)} ਕੈਸ਼ਬੈਕ 'ਤੇ ਸ਼ੁੱਧ ਲਾਗਤ:`),
    math(`${m(mp)}-${m(c)}=${m(e2)}`),
    T(l, `Choosing the cheaper offer saves ${rs(diff)}.`, `सस्ता ऑफ़र बेहतर है। अंतर ${rs(diff)} है।`, `ਸਸਤਾ ਆਫ਼ਰ ਬਿਹਤਰ ਹੈ। ਅੰਤਰ ${rs(diff)} ਹੈ।`),
  ], i);
};

const couponMinimumSpend: Composer = (i) => {
  const { language: l, variables: v } = i;
  const b = num(v.billedPrice), mn = num(v.minimumSpend), c = num(v.couponAmount), ok = b >= mn, e = ok ? b - c : b;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    ok
      ? T(l, `The bill ${rs(b)} is at least ${rs(mn)}, so the coupon applies.`, `बिल ${rs(b)} कम से कम ${rs(mn)} है, इसलिए कूपन लागू होता है।`, `ਬਿੱਲ ${rs(b)} ਘੱਟੋ-ਘੱਟ ${rs(mn)} ਹੈ, ਇਸ ਲਈ ਕੂਪਨ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`)
      : T(l, `The bill ${rs(b)} is below ${rs(mn)}, so the coupon does not apply.`, `बिल ${rs(b)}, ${rs(mn)} से कम है, इसलिए कूपन लागू नहीं होता।`, `ਬਿੱਲ ${rs(b)}, ${rs(mn)} ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਕੂਪਨ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ।`),
    ...(ok
      ? [math(`${m(b)}-${m(c)}=${m(e)}`)]
      : [
          T(l, `Nothing is deducted, because the ${rs(c)} coupon cannot be used on this bill.`, `इस बिल पर ${rs(c)} का कूपन नहीं चल सकता, इसलिए कुछ नहीं घटाया जाता।`, `ਇਸ ਬਿੱਲ 'ਤੇ ${rs(c)} ਦਾ ਕੂਪਨ ਨਹੀਂ ਚੱਲ ਸਕਦਾ, ਇਸ ਲਈ ਕੁਝ ਨਹੀਂ ਘਟਾਇਆ ਜਾਂਦਾ।`),
          math(`${m(b)}-0=${m(e)}`),
        ]),
    T(l, ok ? `So the effective price is ${rs(e)}.` : `So the customer pays the full bill of ${rs(e)}.`, `अतः प्रभावी मूल्य ${rs(e)} है।`, `ਇਸ ਲਈ ਪ੍ਰਭਾਵੀ ਮੁੱਲ ${rs(e)} ਹੈ।`),
  ], i);
};

const discountThenPercentCoupon: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountPercent), c = num(v.couponPercent);
  const { lines, final } = successiveSteps(l, mp, [d, c], true);
  if (!hasNum(i.answer, final)) return null;
  return fin([
    T(l, `The coupon works on the discounted price, so it acts like a second discount.`, `कूपन छूट वाले मूल्य पर लगता है, इसलिए यह दूसरी छूट की तरह काम करता है।`, `ਕੂਪਨ ਛੂਟ ਵਾਲੇ ਮੁੱਲ 'ਤੇ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਦੂਜੀ ਛੂਟ ਵਾਂਗ ਕੰਮ ਕਰਦਾ ਹੈ।`),
    ...lines,
    T(l, `After both reductions the customer pays ${rs(final)}.`, `अतः अंतिम मूल्य ${rs(final)} है।`, `ਇਸ ਲਈ ਅੰਤਿਮ ਮੁੱਲ ${rs(final)} ਹੈ।`),
  ], i);
};

const percentCashbackCap: Composer = (i) => {
  const { language: l, variables: v } = i;
  const b = num(v.billedPrice), p = num(v.cashbackPercent), cap = num(v.cashbackCap), raw = (b * p) / 100, c = Math.min(raw, cap), e = b - c;
  if (!hasNum(i.answer, c) || !hasNum(i.answer, e)) return null;
  return fin([
    T(l, `${pc(p)} of ${rs(b)} is:`, `${rs(b)} का ${pc(p)}:`, `${rs(b)} ਦਾ ${pc(p)}:`),
    math(`${m(b)}\\times\\frac{${m(p)}}{100}=${m(raw)}`),
    raw > cap
      ? T(l, `This is more than the cap of ${rs(cap)}, so the cashback is only ${rs(cap)}.`, `यह सीमा ${rs(cap)} से अधिक है, इसलिए कैशबैक केवल ${rs(cap)} मिलेगा।`, `ਇਹ ਸੀਮਾ ${rs(cap)} ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਕੈਸ਼ਬੈਕ ਸਿਰਫ਼ ${rs(cap)} ਮਿਲੇਗਾ।`)
      : T(l, `This is within the cap of ${rs(cap)}, so the whole amount is received.`, `यह सीमा ${rs(cap)} के भीतर है, इसलिए पूरी राशि मिलेगी।`, `ਇਹ ਸੀਮਾ ${rs(cap)} ਦੇ ਅੰਦਰ ਹੈ, ਇਸ ਲਈ ਪੂਰੀ ਰਕਮ ਮਿਲੇਗੀ।`),
    math(`${m(b)}-${m(c)}=${m(e)}`),
    T(l, `So the net cost is ${rs(e)}.`, `अतः शुद्ध लागत ${rs(e)} है।`, `ਇਸ ਲਈ ਸ਼ੁੱਧ ਲਾਗਤ ${rs(e)} ਹੈ।`),
  ], i);
};

const cashbackOnOriginalAfterDiscount: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountPercent), p = num(v.cashbackPercent), cap = num(v.cashbackCap);
  const billed = mp * (1 - d / 100), raw = (mp * p) / 100, c = Math.min(raw, cap), e = billed - c;
  if (![billed, c, e].every((x) => hasNum(i.answer, x))) return null;
  return fin([
    T(l, `The customer is billed after the ${pc(d)} discount.`, `ग्राहक का बिल ${pc(d)} छूट के बाद बनता है।`, `ਗਾਹਕ ਦਾ ਬਿੱਲ ${pc(d)} ਛੂਟ ਤੋਂ ਬਾਅਦ ਬਣਦਾ ਹੈ।`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}=${m(billed)}`),
    T(l, `The cashback is ${pc(p)} of the original marked price ${rs(mp)}.`, `कैशबैक मूल अंकित मूल्य ${rs(mp)} का ${pc(p)} है।`, `ਕੈਸ਼ਬੈਕ ਅਸਲ ਅੰਕਿਤ ਮੁੱਲ ${rs(mp)} ਦਾ ${pc(p)} ਹੈ।`),
    math(`${m(mp)}\\times\\frac{${m(p)}}{100}=${m(raw)}`),
    raw > cap
      ? T(l, `The cap is ${rs(cap)}, so the cashback is ${rs(cap)}.`, `सीमा ${rs(cap)} है, इसलिए कैशबैक ${rs(cap)} मिलेगा।`, `ਸੀਮਾ ${rs(cap)} ਹੈ, ਇਸ ਲਈ ਕੈਸ਼ਬੈਕ ${rs(cap)} ਮਿਲੇਗਾ।`)
      : T(l, `This is within the cap, so the cashback is ${rs(c)}.`, `यह सीमा के भीतर है, इसलिए कैशबैक ${rs(c)} है।`, `ਇਹ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ, ਇਸ ਲਈ ਕੈਸ਼ਬੈਕ ${rs(c)} ਹੈ।`),
    math(`${m(billed)}-${m(c)}=${m(e)}`),
  ], i);
};

const discountFractionToPercent: Composer = (i) => {
  const { language: l, variables: v } = i;
  const n = num(v.fractionNumerator), d = num(v.fractionDenominator), r = (n / d) * 100;
  if (!hasNum(i.answer, r)) return null;
  return fin([
    T(l, `The discount is ${n}/${d} of the marked price, so multiply the fraction by 100.`, `छूट अंकित मूल्य का ${n}/${d} है, इसलिए भिन्न को 100 से गुणा करें।`, `ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${n}/${d} ਹੈ, ਇਸ ਲਈ ਭਿੰਨ ਨੂੰ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
    math(`\\frac{${n}}{${d}}\\times100=${m(r)}\\%`),
    T(l, `So the discount is ${pc(r)}.`, `अतः छूट ${pc(r)} है।`, `ਇਸ ਲਈ ਛੂਟ ${pc(r)} ਹੈ।`),
  ], i);
};

const paidToMarkedRatio: Composer = (i) => {
  const { language: l, variables: v } = i;
  const p = num(v.paidPart), mk = num(v.markedPart), r = ((mk - p) / mk) * 100;
  if (!hasNum(i.answer, r)) return null;
  return fin([
    T(l, `Take the marked price as ${m(mk)} units and the paid price as ${m(p)} units.`, `अंकित मूल्य ${m(mk)} इकाई और दिया गया मूल्य ${m(p)} इकाई मानें।`, `ਅੰਕਿਤ ਮੁੱਲ ${m(mk)} ਇਕਾਈ ਅਤੇ ਦਿੱਤਾ ਮੁੱਲ ${m(p)} ਇਕਾਈ ਮੰਨੋ।`),
    math(`${m(mk)}-${m(p)}=${m(mk - p)}`),
    T(l, `The discount is measured against the marked price.`, `छूट की गणना अंकित मूल्य के आधार पर होती है।`, `ਛੂਟ ਦੀ ਗਿਣਤੀ ਅੰਕਿਤ ਮੁੱਲ ਦੇ ਆਧਾਰ 'ਤੇ ਹੁੰਦੀ ਹੈ।`),
    math(`\\frac{${m(mk - p)}}{${m(mk)}}\\times100=${m(r)}\\%`),
  ], i);
};

const mixedOfferEligibility: Composer = (i) => {
  const { language: l, variables: v } = i;
  const b = num(v.billedPrice), d = num(v.discountPercent), mn = num(v.minimumSpend), c = num(v.couponAmount);
  const a = b * (1 - d / 100), ok = b >= mn, bb = ok ? b - c : b, diff = Math.abs(a - bb);
  if (!(Math.abs(diff) < 1e-9 || hasNum(i.answer, diff))) return null;
  return fin([
    T(l, `Shop A: ${pc(d)} off the bill.`, `दुकान A: बिल पर ${pc(d)} छूट।`, `ਦੁਕਾਨ A: ਬਿੱਲ 'ਤੇ ${pc(d)} ਛੂਟ।`),
    math(`${m(b)}\\times\\frac{${m(100 - d)}}{100}=${m(a)}`),
    ok
      ? T(l, `Shop B: the bill ${rs(b)} reaches ${rs(mn)}, so the coupon of ${rs(c)} is allowed.`, `दुकान B: बिल ${rs(b)}, ${rs(mn)} तक पहुँचता है, इसलिए ${rs(c)} का कूपन मान्य है।`, `ਦੁਕਾਨ B: ਬਿੱਲ ${rs(b)}, ${rs(mn)} ਤੱਕ ਪਹੁੰਚਦਾ ਹੈ, ਇਸ ਲਈ ${rs(c)} ਦਾ ਕੂਪਨ ਮਨਜ਼ੂਰ ਹੈ।`)
      : T(l, `Shop B: the bill ${rs(b)} is below ${rs(mn)}, so the coupon cannot be used.`, `दुकान B: बिल ${rs(b)}, ${rs(mn)} से कम है, इसलिए कूपन उपयोग नहीं हो सकता।`, `ਦੁਕਾਨ B: ਬਿੱਲ ${rs(b)}, ${rs(mn)} ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਕੂਪਨ ਵਰਤਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।`),
    math(ok ? `${m(b)}-${m(c)}=${m(bb)}` : `${m(b)}=${m(bb)}`),
    T(l, `The lower price wins. The difference is ${rs(diff)}.`, `कम मूल्य वाला ऑफ़र बेहतर है। अंतर ${rs(diff)} है।`, `ਘੱਟ ਮੁੱਲ ਵਾਲਾ ਆਫ਼ਰ ਬਿਹਤਰ ਹੈ। ਅੰਤਰ ${rs(diff)} ਹੈ।`),
  ], i);
};

const couponOrderCompare: Composer = (i) => {
  const { language: l, variables: v } = i;
  const mp = num(v.markedPrice), d = num(v.discountPercent), c = num(v.couponAmount);
  const x = mp * (1 - d / 100) - c, y = (mp - c) * (1 - d / 100), diff = Math.abs(x - y);
  if (!(Math.abs(diff) < 1e-9 || hasNum(i.answer, diff))) return null;
  return fin([
    T(l, `Discount first, then coupon:`, `पहले छूट, फिर कूपन:`, `ਪਹਿਲਾਂ ਛੂਟ, ਫਿਰ ਕੂਪਨ:`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}-${m(c)}=${m(x)}`),
    T(l, `Coupon first, then discount:`, `पहले कूपन, फिर छूट:`, `ਪਹਿਲਾਂ ਕੂਪਨ, ਫਿਰ ਛੂਟ:`),
    math(`(${m(mp)}-${m(c)})\\times\\frac{${m(100 - d)}}{100}=${m(y)}`),
    T(l, `The lower final price is the better order. The difference is ${rs(diff)}.`, `जिस क्रम में अंतिम मूल्य कम हो वही बेहतर है। अंतर ${rs(diff)} है।`, `ਜਿਸ ਕ੍ਰਮ ਵਿੱਚ ਅੰਤਿਮ ਮੁੱਲ ਘੱਟ ਹੋਵੇ ਉਹੀ ਬਿਹਤਰ ਹੈ। ਅੰਤਰ ${rs(diff)} ਹੈ।`),
  ], i);
};

export const CP002_COMPOSERS: Record<string, Composer> = {
  MP_DISCOUNT_TO_SP: mpDiscountToSp,
  MP_SP_TO_DISCOUNT: mpSpToDiscount,
  SP_DISCOUNT_TO_MP: spDiscountToMp,
  SUCCESSIVE_DISCOUNTS_TO_SP: successiveToSp,
  THREE_PLUS_SUCCESSIVE_DISCOUNTS_TO_SP: successiveToSp,
  SUCCESSIVE_DISCOUNTS_TO_EQUIVALENT: successiveToEquivalent,
  MP_DISCOUNT_TO_AMOUNT: mpDiscountToAmount,
  MP_AMOUNT_TO_DISCOUNT: mpAmountToDiscount,
  MP_AMOUNT_TO_SP: mpAmountToSp,
  KNOWN_AND_EQUIVALENT_TO_MISSING_DISCOUNT: knownEquivalentToMissing,
  SINGLE_VS_SUCCESSIVE_TO_SP_DIFFERENCE: singleVsSuccessive,
  CP_MARKUP_DISCOUNT_TO_RESULT: cpMarkupDiscountToResult,
  MP_CP_TARGET_RATE_TO_DISCOUNT: mpCpTargetToDiscount,
  CP_DISCOUNT_TARGET_RATE_TO_MARKUP: cpDiscountTargetToMarkup,
  BUY_X_GET_Y_TO_EQUIVALENT_DISCOUNT: buyXGetYEquivalent,
  BUY_X_GET_Y_TO_EFFECTIVE_UNIT_PRICE: buyXGetYUnitPrice,
  CASHBACK_TO_EFFECTIVE_PRICE: cashbackToEffective,
  CASHBACK_PERCENT_TO_EFFECTIVE_PRICE: cashbackPercentToEffective,
  DISCOUNT_THEN_FLAT_COUPON_TO_EFFECTIVE_PRICE: discountThenFlatCoupon,
  DISCOUNT_VS_CASHBACK_COMPARE: discountVsCashback,
  COUPON_MINIMUM_SPEND_TO_EFFECTIVE_PRICE: couponMinimumSpend,
  DISCOUNT_THEN_PERCENT_COUPON_TO_EFFECTIVE_PRICE: discountThenPercentCoupon,
  PERCENT_CASHBACK_ON_BILLED_AMOUNT: percentCashbackCap,
  PERCENT_CASHBACK_ON_ORIGINAL_PRICE_AFTER_DISCOUNT: cashbackOnOriginalAfterDiscount,
  DISCOUNT_FRACTION_TO_PERCENT: discountFractionToPercent,
  PAID_TO_MARKED_RATIO_TO_DISCOUNT: paidToMarkedRatio,
  MIXED_OFFER_ELIGIBILITY_COMPARE: mixedOfferEligibility,
  COUPON_ORDER_COMPARE: couponOrderCompare,
};
