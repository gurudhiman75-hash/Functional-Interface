/** CP-005 (false weights / short delivery / dishonest dealers) number-specific composers. */
import type { PnlExplainInput } from "./pnl-numeric-explain";

type Composer = (input: PnlExplainInput) => string | null;
type Lang = PnlExplainInput["language"];
type Vars = Readonly<Record<string, unknown>>;

const num = (v: unknown): number => Number(String(v ?? "").replace(/[₹,%\s,]/g, ""));
const m = (x: number) => String(Number(x.toFixed(4)));
const g = (x: number) => (Math.round(x * 100 + 1e-8) / 100).toLocaleString("en-US", { maximumFractionDigits: 2, useGrouping: false });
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

function hasNum(answer: string, value: number): boolean {
  const a = answer.replace(/,/g, "");
  // Stabilize half-paise and half-percent ties after floating-point division.
  const v = Math.round(value * 100 + 1e-8) / 100;
  return [String(v), v.toFixed(2), v.toFixed(1)].some((c) => new RegExp(`(^|[^\\d.])${c.replace(".", "\\.")}(?![\\d])`).test(a));
}
/** Snap to the delivered answer when the stored target was rounded (within 2%); flag approximate. */
function snap(answer: string, value: number): [number, boolean] {
  const mt = answer.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  const a = mt ? Number(mt[0]) : Number.NaN, v = Math.abs(value);
  if (!Number.isNaN(a) && v > 0 && Math.abs(v - a) <= 0.02 * Math.max(1, a) && Math.abs(v - a) > 1e-9) return [a * Math.sign(value || 1), true];
  return [value, false];
}
const eqs = (approx: boolean) => (approx ? "\\approx" : "=");

function groupFor(id: string): number {
  const n = Number(id.slice(-3));
  if ([123, 124].includes(n)) return 1;
  if ([129, 132, 133, 146].includes(n)) return 2;
  if ([126, 130, 131].includes(n)) return 3;
  return 0;
}

const costOfDelivered = (id: string, l: Lang, C: number, Q: number, D: number) => [
  T(l, id.endsWith("126") ? `Start with the cost of ${m(D)} fasteners, since only those go into the packet.` : [
      `The customer gets ${m(D)} of the billed ${m(Q)}. That fraction of ${rs(C)} is the cost to the seller.`,
      `Only ${m(D)} units leave the shop. Multiply the full cost of ${rs(C)} by ${m(D)}/${m(Q)}.`,
      id.endsWith("129") || id.endsWith("146") ? `The discount sets the bill, but the cost depends on the ${m(D)} grams supplied.` : `The price change affects the bill. The quantity change determines how much of the ${rs(C)} cost to count.`,
      `Before setting a price, work out what the ${m(D)} units actually supplied cost.`,
    ][groupFor(id)], `पूरी मात्रा की लागत ${rs(C)} है। ग्राहक को ${m(Q)} में से केवल ${m(D)} मिले, इसलिए लागत का ${m(D)}/${m(Q)} हिस्सा लें।`, `ਪੂਰੀ ਮਾਤਰਾ ਦੀ ਲਾਗਤ ${rs(C)} ਹੈ। ਗਾਹਕ ਨੂੰ ${m(Q)} ਵਿੱਚੋਂ ਸਿਰਫ਼ ${m(D)} ਮਿਲੇ, ਇਸ ਲਈ ਲਾਗਤ ਦਾ ${m(D)}/${m(Q)} ਹਿੱਸਾ ਲਓ।`),
  math(`${m(C)}\\times\\frac{${m(D)}}{${m(Q)}}=${m(C * D / Q)}`),
];

function resultLines(id: string, l: Lang, S: number, cost: number): string[] {
  const diff = S - cost, rate = (Math.abs(diff) / cost) * 100, word = diff >= 0 ? PROFIT(l) : LOSS(l);
  if (Math.abs(diff) < 1e-6) {
    return [
      T(l, `He collects ${rs(S)}, exactly what the delivered goods cost him.`, `उसे ${rs(S)} मिलते हैं, जो दिए गए माल की लागत के ठीक बराबर है।`, `ਉਸਨੂੰ ${rs(S)} ਮਿਲਦੇ ਹਨ, ਜੋ ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ ਦੇ ਬਿਲਕੁਲ ਬਰਾਬਰ ਹੈ।`),
      math(`${m(S)}-${m(cost)}=0`),
      T(l, `So there is no profit and no loss.`, `अतः न लाभ है, न हानि।`, `ਇਸ ਲਈ ਨਾ ਮੁਨਾਫ਼ਾ ਹੈ, ਨਾ ਘਾਟਾ।`),
    ];
  }
  return [
    T(l, [
      `Compare the bill of ${rs(S)} with the ${rs(cost)} spent on those goods.`,
      `The seller takes ${rs(S)} for goods worth ${rs(cost)} at cost.`,
      `After the price adjustment, the seller collects ${rs(S)}. The goods supplied cost ${rs(cost)}.`,
    ][groupFor(id)], `उसे इस लागत के मुकाबले ${rs(S)} मिलते हैं।`, `ਉਸਨੂੰ ਇਸ ਲਾਗਤ ਦੇ ਮੁਕਾਬਲੇ ${rs(S)} ਮਿਲਦੇ ਹਨ।`),
    math(diff >= 0 ? `${m(S)}-${m(cost)}=${m(diff)}` : `${m(cost)}-${m(S)}=${m(-diff)}`),
    T(l, [
      `Divide the ${word} by ${rs(cost)}, the amount invested in the goods supplied.`,
      `The advertised rate uses a full measure. For the actual rate, use the smaller cost of ${rs(cost)}.`,
      `The ${word} of ${rs(Math.abs(diff))} came from spending ${rs(cost)}, so use that as the base.`,
    ][groupFor(id)], `${rs(cost)} खर्च करने पर ${rs(Math.abs(diff))} का ${word} हुआ। प्रतिशत निकालने के लिए इस अंतर को ${rs(cost)} से भाग दें।`, `${rs(cost)} ਖ਼ਰਚ ਕਰਨ ਉੱਤੇ ${rs(Math.abs(diff))} ਦਾ ${word} ਹੋਇਆ। ਪ੍ਰਤੀਸ਼ਤ ਕੱਢਣ ਲਈ ਇਸ ਫ਼ਰਕ ਨੂੰ ${rs(cost)} ਨਾਲ ਭਾਗ ਦਿਓ।`),
    math(`\\frac{${m(Math.abs(diff))}}{${m(cost)}}\\times100=${m(rate)}\\%`),
    T(l, id.endsWith("143") ? `Supplying fewer items gives a ${pc(rate)} ${word} on the carton.` : [
      `The seller makes a ${word} of ${rs(Math.abs(diff))}, or ${pc(rate)} of cost.`,
      `The actual ${word} on this short measure is ${pc(rate)}.`,
      id.endsWith("129") || id.endsWith("146") ? `Even after discount, the actual ${word} amounts to ${pc(rate)}.` : `Combining the new price with the smaller quantity gives a ${pc(rate)} ${word}.`,
    ][groupFor(id)], `अतः वास्तविक ${word} ${pc(rate)} है।`, `ਇਸ ਲਈ ਅਸਲ ${word} ${pc(rate)} ਹੈ।`),
  ];
}

/** QL-121, 122, 143: price quoted equals cost (or is given). */
const falseQuantityResult: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity);
  const S = has(v, "quotedSellingPricePerNominalQuantity") ? num(v.quotedSellingPricePerNominalQuantity) : C;
  const cost = (C * D) / Q, diff = S - cost, rate = (Math.abs(diff) / cost) * 100;
  if (!(Math.abs(diff) < 1e-6 || hasNum(i.answer, rate) || hasNum(i.answer, Math.abs(diff)))) return null;
  const lead = i.qlId === "PNL-QL-122"
    ? [T(l, `The price charged is ${rs(S)}, which is not the same as the cost ${rs(C)} of the full quantity.`, `लिया गया मूल्य ${rs(S)} है, जो पूरी मात्रा की लागत ${rs(C)} के बराबर नहीं है।`, `ਲਿਆ ਮੁੱਲ ${rs(S)} ਹੈ, ਜੋ ਪੂਰੀ ਮਾਤਰਾ ਦੀ ਲਾਗਤ ${rs(C)} ਦੇ ਬਰਾਬਰ ਨਹੀਂ ਹੈ।`)]
    : i.qlId === "PNL-QL-143"
      ? [T(l, `The customer pays the cost of ${m(Q)} items but receives fewer.`, `ग्राहक ${m(Q)} वस्तुओं की लागत देता है पर कम वस्तुएँ पाता है।`, `ਗਾਹਕ ${m(Q)} ਵਸਤਾਂ ਦੀ ਲਾਗਤ ਦਿੰਦਾ ਹੈ ਪਰ ਘੱਟ ਵਸਤਾਂ ਪਾਉਂਦਾ ਹੈ।`)]
      : [];
  return fin([...lead, ...costOfDelivered(i.qlId, l, C, Q, D), ...resultLines(i.qlId, l, S, cost)], i);
};

/** QL-123, 124: declared rate on cost, but short delivery. */
const declaredFalse: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), d = sgn(v.declaredDirection, v.declaredRatePercent);
  const S = (C * (100 + d)) / 100, cost = (C * D) / Q, rate = ((S - cost) / cost) * 100;
  if (Math.abs(rate) > 1e-6 && !hasNum(i.answer, Math.abs(rate))) return null;
  return fin([
    T(l, `The declared ${pc(Math.abs(d))} ${d >= 0 ? "profit" : "loss"} is on the cost of the full ${m(Q)}, so the price charged is:`, `घोषित ${pc(Math.abs(d))} ${d >= 0 ? "लाभ" : "हानि"} पूरे ${m(Q)} की लागत पर है, इसलिए लिया गया मूल्य:`, `ਐਲਾਨਿਆ ${pc(Math.abs(d))} ${d >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਪੂਰੇ ${m(Q)} ਦੀ ਲਾਗਤ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਲਿਆ ਮੁੱਲ:`),
    math(`${m(C)}\\times\\frac{${m(100 + d)}}{100}=${m(S)}`),
    ...costOfDelivered(i.qlId, l, C, Q, D), ...resultLines(i.qlId, l, S, cost)], i);
};

/** QL-125: required delivered quantity for a target, quoted price given. */
const targetToDelivered: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), S = num(v.quotedSellingPricePerNominalQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  const need = (S * 100) / (100 + t), D0 = (need * Q) / C, [D, ap] = snap(i.answer, D0);
  if (!hasNum(i.answer, D)) return null;
  return fin([
    T(l, `The price charged is ${rs(S)}. For a ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"}, the goods delivered must cost:`, `लिया गया मूल्य ${rs(S)} है। ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए दिए गए माल की लागत होनी चाहिए:`, `ਲਿਆ ਮੁੱਲ ${rs(S)} ਹੈ। ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`\\frac{${m(S)}\\times100}{${m(100 + t)}}=${m(need)}`),
    T(l, `Since ${m(Q)} kg cost ${rs(C)}, the same fraction of ${m(Q)} kg will cost ${rs(need)}. This gives the weight in each bag.`, `${m(Q)} किलो की लागत ${rs(C)} है। इसलिए ${rs(need)} में जितना माल आएगा, उतना ही वजन हर बोरी में होना चाहिए।`, `${m(Q)} ਕਿਲੋ ਦੀ ਲਾਗਤ ${rs(C)} ਹੈ। ਇਸ ਲਈ ${rs(need)} ਵਿੱਚ ਜਿੰਨਾ ਮਾਲ ਆਵੇਗਾ, ਓਨਾ ਹੀ ਭਾਰ ਹਰ ਬੋਰੀ ਵਿੱਚ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
    math(`\\frac{${m(need)}}{${m(C)}}\\times${m(Q)}${eqs(ap)}${m(D)}`),
  ], i);
};

/** QL-126: required quoted price for target, short delivery. */
const targetToQuoted: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  const cost = (C * D) / Q, S = (cost * (100 + t)) / 100;
  if (!hasNum(i.answer, S)) return null;
  return fin([...costOfDelivered(i.qlId, l, C, Q, D),
    T(l, `Add the ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"} on this real cost to get the price to charge.`, `इस वास्तविक लागत पर ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} जोड़कर लेने योग्य मूल्य मिलता है।`, `ਇਸ ਅਸਲ ਲਾਗਤ 'ਤੇ ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਜੋੜ ਕੇ ਲੈਣ ਯੋਗ ਮੁੱਲ ਮਿਲਦਾ ਹੈ।`),
    math(`${m(cost)}\\times\\frac{${m(100 + t)}}{100}=${m(S)}`)], i);
};

/** QL-127, 128: buy heavy, sell light. */
const buyHeavySellLight: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePricePerNominalQuantity), S = num(v.sellingPricePerNominalQuantity), R = num(v.receivedQuantity), D = num(v.deliveredQuantity);
  const cpu = P / R, spu = S / D, rate = (spu / cpu - 1) * 100;
  if (Math.abs(rate) > 1e-6 && !hasNum(i.answer, Math.abs(rate))) return null;
  const word = rate >= 0 ? PROFIT(l) : LOSS(l);
  return fin([
    T(l, `He pays ${rs(P)} but really receives ${m(R)}, so each unit costs him:`, `वह ${rs(P)} देता है पर वास्तव में ${m(R)} पाता है, इसलिए हर इकाई उसे पड़ती है:`, `ਉਹ ${rs(P)} ਦਿੰਦਾ ਹੈ ਪਰ ਅਸਲ ਵਿੱਚ ${m(R)} ਪਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਇਕਾਈ ਉਸਨੂੰ ਪੈਂਦੀ ਹੈ:`),
    math(`\\frac{${m(P)}}{${m(R)}}=${m(cpu)}`),
    T(l, `He charges ${rs(S)} but really gives ${m(D)}, so each unit brings him:`, `वह ${rs(S)} लेता है पर वास्तव में ${m(D)} देता है, इसलिए हर इकाई से उसे मिलता है:`, `ਉਹ ${rs(S)} ਲੈਂਦਾ ਹੈ ਪਰ ਅਸਲ ਵਿੱਚ ${m(D)} ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਇਕਾਈ ਤੋਂ ਉਸਨੂੰ ਮਿਲਦਾ ਹੈ:`),
    math(`\\frac{${m(S)}}{${m(D)}}=${m(spu)}`),
    math(`\\frac{${m(spu)}}{${m(cpu)}}=${m(spu / cpu)}\\ \\Rightarrow\\ ${m(Math.abs(rate))}\\%`),
    T(l, `So the real ${word} is ${pc(Math.abs(rate))}.`, `अतः वास्तविक ${word} ${pc(Math.abs(rate))} है।`, `ਇਸ ਲਈ ਅਸਲ ${word} ${pc(Math.abs(rate))} ਹੈ।`),
  ], i);
};

/** QL-129, 146: markup, discount, short delivery. */
const markupDiscountFalse: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), mk = num(v.markupPercent), d = num(v.discountPercent);
  const mp = (C * (100 + mk)) / 100, sp = (mp * (100 - d)) / 100, cost = (C * D) / Q, rate = ((sp - cost) / cost) * 100;
  if (Math.abs(rate) > 1e-6 && !hasNum(i.answer, Math.abs(rate))) return null;
  return fin([
    T(l, `The marked price is ${pc(100 + mk)} of the cost ${rs(C)}.`, `अंकित मूल्य लागत ${rs(C)} का ${pc(100 + mk)} है।`, `ਅੰਕਿਤ ਮੁੱਲ ਲਾਗਤ ${rs(C)} ਦਾ ${pc(100 + mk)} ਹੈ।`),
    math(`${m(C)}\\times\\frac{${m(100 + mk)}}{100}=${m(mp)}`),
    T(l, `After the ${pc(d)} discount, the customer pays:`, `${pc(d)} छूट के बाद ग्राहक देता है:`, `${pc(d)} ਛੂਟ ਤੋਂ ਬਾਅਦ ਗਾਹਕ ਦਿੰਦਾ ਹੈ:`),
    math(`${m(mp)}\\times\\frac{${m(100 - d)}}{100}=${m(sp)}`),
    ...costOfDelivered(i.qlId, l, C, Q, D), ...resultLines(i.qlId, l, sp, cost)], i);
};

/** QL-130: required markup. */
const targetToMarkup: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), d = num(v.discountPercent), t = sgn(v.targetDirection, v.targetRatePercent);
  const cost = (C * D) / Q, sp = (cost * (100 + t)) / 100, mp = (sp * 100) / (100 - d), mk0 = ((mp - C) / C) * 100, [mk, ap] = snap(i.answer, mk0);
  if (!hasNum(i.answer, mk)) return null;
  return fin([...costOfDelivered(i.qlId, l, C, Q, D),
    T(l, `For a ${pc(t)} actual profit, the selling price must be:`, `${pc(t)} वास्तविक लाभ के लिए विक्रय मूल्य होना चाहिए:`, `${pc(t)} ਅਸਲ ਮੁਨਾਫ਼ੇ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ:`),
    math(`${m(cost)}\\times\\frac{${m(100 + t)}}{100}=${m(sp)}`),
    T(l, `This is ${pc(100 - d)} of the marked price, because a ${pc(d)} discount is allowed.`, `यह अंकित मूल्य का ${pc(100 - d)} है, क्योंकि ${pc(d)} छूट दी जाती है।`, `ਇਹ ਅੰਕਿਤ ਮੁੱਲ ਦਾ ${pc(100 - d)} ਹੈ, ਕਿਉਂਕਿ ${pc(d)} ਛੂਟ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।`),
    math(`\\frac{${m(sp)}\\times100}{${m(100 - d)}}=${m(mp)}`),
    T(l, `The marked price is above the full cost ${rs(C)} by:`, `अंकित मूल्य पूरी लागत ${rs(C)} से इतना अधिक है:`, `ਅੰਕਿਤ ਮੁੱਲ ਪੂਰੀ ਲਾਗਤ ${rs(C)} ਤੋਂ ਇੰਨਾ ਵੱਧ ਹੈ:`),
    math(`\\frac{${m(mp)}-${m(C)}}{${m(C)}}\\times100${eqs(ap)}${m(mk)}\\%`)], i);
};

/** QL-131: required discount. */
const targetToDiscount: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), mk = num(v.markupPercent), t = sgn(v.targetDirection, v.targetRatePercent);
  const cost = (C * D) / Q, sp = (cost * (100 + t)) / 100, mp = (C * (100 + mk)) / 100, d0 = ((mp - sp) / mp) * 100, [d, ap] = snap(i.answer, d0);
  if (!hasNum(i.answer, d)) return null;
  return fin([...costOfDelivered(i.qlId, l, C, Q, D),
    T(l, `For a ${pc(t)} actual profit, the selling price must be:`, `${pc(t)} वास्तविक लाभ के लिए विक्रय मूल्य होना चाहिए:`, `${pc(t)} ਅਸਲ ਮੁਨਾਫ਼ੇ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ:`),
    math(`${m(cost)}\\times\\frac{${m(100 + t)}}{100}${ap ? "\\approx" : "="}${m(sp)}`),
    T(l, `The marked price is ${pc(100 + mk)} of ${rs(C)}.`, `अंकित मूल्य ${rs(C)} का ${pc(100 + mk)} है।`, `ਅੰਕਿਤ ਮੁੱਲ ${rs(C)} ਦਾ ${pc(100 + mk)} ਹੈ।`),
    math(`${m(C)}\\times\\frac{${m(100 + mk)}}{100}=${m(mp)}`),
    T(l, `The discount needed is the fall from the marked price to this selling price.`, `आवश्यक छूट अंकित मूल्य से इस विक्रय मूल्य तक की कमी है।`, `ਲੋੜੀਂਦੀ ਛੂਟ ਅੰਕਿਤ ਮੁੱਲ ਤੋਂ ਇਸ ਵਿਕਰੀ ਮੁੱਲ ਤੱਕ ਦੀ ਕਮੀ ਹੈ।`),
    math(`\\frac{${m(mp)}-${m(sp)}}{${m(mp)}}\\times100${eqs(ap)}${m(d)}\\%`)], i);
};

/** QL-132, 133: price change plus short quantity. */
const priceChangeShort: Composer = (i) => {
  const { language: l, variables: v } = i;
  const C = num(v.costPricePerTrueQuantity), Q = num(v.trueQuantity), p = num(v.priceChangePercent), sh = num(v.shortQuantityPercent);
  const up = String(v.priceDirection) === "increase", S = (C * (up ? 100 + p : 100 - p)) / 100, D = (Q * (100 - sh)) / 100, cost = (C * D) / Q, rate = ((S - cost) / cost) * 100;
  if (Math.abs(rate) > 1e-6 && !hasNum(i.answer, Math.abs(rate))) return null;
  return fin([
    T(l, `The quoted price is ${pc(up ? 100 + p : 100 - p)} of the cost ${rs(C)}.`, `उद्धृत मूल्य लागत ${rs(C)} का ${pc(up ? 100 + p : 100 - p)} है।`, `ਦੱਸਿਆ ਮੁੱਲ ਲਾਗਤ ${rs(C)} ਦਾ ${pc(up ? 100 + p : 100 - p)} ਹੈ।`),
    math(`${m(C)}\\times\\frac{${m(up ? 100 + p : 100 - p)}}{100}=${m(S)}`),
    T(l, `A ${pc(sh)} shortage means only ${m(D)} out of ${m(Q)} is delivered.`, `${pc(sh)} कमी का अर्थ है ${m(Q)} में से केवल ${m(D)} दिया जाता है।`, `${pc(sh)} ਕਮੀ ਦਾ ਮਤਲਬ ਹੈ ${m(Q)} ਵਿੱਚੋਂ ਸਿਰਫ਼ ${m(D)} ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।`),
    ...costOfDelivered(i.qlId, l, C, Q, D), ...resultLines(i.qlId, l, S, cost)], i);
};

/** QL-134, 144, 147. */
const customerOvercharge: Composer = (i) => {
  const { language: l, variables: v, answer } = i;
  const Q = num(v.trueQuantity), D = num(v.deliveredQuantity), r = ((Q - D) / D) * 100;
  const stmt = /Statement|कथन|ਕਥਨ/.test(answer);
  if (!stmt && !hasNum(answer, r)) return null;
  if (stmt && (!/2/.test(answer) || /[13]/.test(answer))) return null;
  return fin([
    T(l, stmt ? `Check the claims by comparing the price of ${m(Q)} grams with the fair price of ${m(D)} grams.` : `The customer pays for ${m(Q)} but gets ${m(D)}, so each real unit costs ${m(Q)}/${m(D)} times the fair price.`, `ग्राहक ${m(Q)} का भुगतान करता है पर ${m(D)} पाता है, इसलिए हर वास्तविक इकाई उचित मूल्य की ${m(Q)}/${m(D)} गुनी पड़ती है।`, `ਗਾਹਕ ${m(Q)} ਦਾ ਭੁਗਤਾਨ ਕਰਦਾ ਹੈ ਪਰ ${m(D)} ਪਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਅਸਲ ਇਕਾਈ ਉਚਿਤ ਮੁੱਲ ਦੀ ${m(Q)}/${m(D)} ਗੁਣਾ ਪੈਂਦੀ ਹੈ।`),
    math(`\\frac{${m(Q)}}{${m(D)}}=${m(Q / D)}`),
    T(l, `The customer paid for ${m(Q-D)} extra units. Compare that excess with the ${m(D)} units actually received.`, `ग्राहक ने ${m(Q-D)} इकाइयों के पैसे अधिक दिए। इस अंतर की तुलना मिली हुई ${m(D)} इकाइयों से करें।`, `ਗਾਹਕ ਨੇ ${m(Q-D)} ਇਕਾਈਆਂ ਦੇ ਵੱਧ ਪੈਸੇ ਦਿੱਤੇ। ਇਸ ਫ਼ਰਕ ਦੀ ਤੁਲਨਾ ਮਿਲੀਆਂ ${m(D)} ਇਕਾਈਆਂ ਨਾਲ ਕਰੋ।`),
    math(`\\frac{${m(Q)}-${m(D)}}{${m(D)}}\\times100=${m(r)}\\%`),
    ...(stmt ? [T(l, `The shortage is ${pc(((Q-D)/Q)*100)} of the billed weight. The overcharge is ${pc(r)} because we divide by the weight received.`, `बिल के वजन से ${pc(((Q-D)/Q)*100)} कम मिला। अधिक वसूली ${pc(r)} है क्योंकि इसका आधार मिला हुआ वजन है।`, `ਬਿੱਲ ਦੇ ਭਾਰ ਤੋਂ ${pc(((Q-D)/Q)*100)} ਘੱਟ ਮਿਲਿਆ। ਵੱਧ ਵਸੂਲੀ ${pc(r)} ਹੈ ਕਿਉਂਕਿ ਇਸ ਦਾ ਆਧਾਰ ਮਿਲਿਆ ਹੋਇਆ ਭਾਰ ਹੈ।`)] : []),
  ], i);
};

/** QL-135: delivered quantity from declared and actual rates. */
const falseQuantityFromRates: Composer = (i) => {
  const { language: l, variables: v } = i;
  const Q = num(v.trueQuantity), d = sgn(v.declaredDirection, v.declaredRatePercent), a = sgn(v.actualDirection, v.actualRatePercent);
  const x = (100 * (100 + d)) / (100 + a), [D, ap] = snap(i.answer, (x * Q) / 100);
  if (!hasNum(i.answer, D)) return null;
  return fin([
    T(l, `Take the cost of the full ${m(Q)} as 100. The price charged is the declared ${pc(Math.abs(d))} ${d >= 0 ? "profit" : "loss"} on it.`, `पूरे ${m(Q)} की लागत 100 मानें। लिया गया मूल्य उस पर घोषित ${pc(Math.abs(d))} ${d >= 0 ? "लाभ" : "हानि"} है।`, `ਪੂਰੇ ${m(Q)} ਦੀ ਲਾਗਤ 100 ਮੰਨੋ। ਲਿਆ ਮੁੱਲ ਉਸ 'ਤੇ ਐਲਾਨਿਆ ${pc(Math.abs(d))} ${d >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਹੈ।`),
    math(`100\\times\\frac{${m(100 + d)}}{100}=${m(100 + d)}`),
    T(l, `For the actual ${pc(Math.abs(a))} ${a >= 0 ? "profit" : "loss"}, the goods really delivered must cost:`, `वास्तविक ${pc(Math.abs(a))} ${a >= 0 ? "लाभ" : "हानि"} के लिए दिए गए माल की लागत होनी चाहिए:`, `ਅਸਲ ${pc(Math.abs(a))} ${a >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`\\frac{${m(100 + d)}\\times100}{${m(100 + a)}}${eqs(ap)}${m(x)}`),
    T(l, `So the share of the full quantity that must be delivered is ${m(x)}%.`, `अतः पूरी मात्रा का ${m(x)}% देना होगा।`, `ਇਸ ਲਈ ਪੂਰੀ ਮਾਤਰਾ ਦਾ ${m(x)}% ਦੇਣਾ ਹੋਵੇਗਾ।`),
    math(`${m(Q)}\\times\\frac{${m(x)}}{100}=${m(D)}`),
  ], i);
};

/** QL-136, 149: declared rate from actual rate and short quantity. */
const declaredFromActual: Composer = (i) => {
  const { language: l, variables: v } = i;
  const Q = num(v.trueQuantity), D = num(v.deliveredQuantity), a = sgn(v.actualDirection, v.actualRatePercent);
  const delivCost = (100 * D) / Q, S = (delivCost * (100 + a)) / 100, d0 = S - 100, [d, ap] = snap(i.answer, d0);
  if (!hasNum(i.answer, Math.abs(d))) return null;
  const word = d >= 0 ? PROFIT(l) : LOSS(l);
  return fin([
    T(l, `Set the cost of a complete measure to 100 so we can recover the declared rate. Only ${m(D)} is delivered, so the goods given cost:`, `पूरे ${m(Q)} की लागत 100 मानें। केवल ${m(D)} दिया गया, इसलिए दिए गए माल की लागत:`, `ਪੂਰੇ ${m(Q)} ਦੀ ਲਾਗਤ 100 ਮੰਨੋ। ਸਿਰਫ਼ ${m(D)} ਦਿੱਤਾ ਗਿਆ, ਇਸ ਲਈ ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ:`),
    math(`100\\times\\frac{${m(D)}}{${m(Q)}}=${m(delivCost)}`),
    T(l, `The actual ${pc(Math.abs(a))} ${a >= 0 ? "profit" : "loss"} on this cost gives the price charged:`, `इस लागत पर वास्तविक ${pc(Math.abs(a))} ${a >= 0 ? "लाभ" : "हानि"} से लिया गया मूल्य:`, `ਇਸ ਲਾਗਤ 'ਤੇ ਅਸਲ ${pc(Math.abs(a))} ${a >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਤੋਂ ਲਿਆ ਮੁੱਲ:`),
    math(`${m(delivCost)}\\times\\frac{${m(100 + a)}}{100}${eqs(ap || Math.abs(S - 100 - d) > 1e-9)}${m(100 + d)}`),
    T(l, `Compared with the cost 100 of the full quantity, the declared figure is:`, `पूरी मात्रा की लागत 100 की तुलना में घोषित आँकड़ा:`, `ਪੂਰੀ ਮਾਤਰਾ ਦੀ ਲਾਗਤ 100 ਦੀ ਤੁਲਨਾ ਵਿੱਚ ਐਲਾਨਿਆ ਅੰਕੜਾ:`),
    math(`${m(100 + d)}-100=${m(d)}`),
    T(l, `So the declared ${word} is ${pc(Math.abs(d))}.`, `अतः घोषित ${word} ${pc(Math.abs(d))} है।`, `ਇਸ ਲਈ ਐਲਾਨਿਆ ${word} ${pc(Math.abs(d))} ਹੈ।`),
  ], i);
};

/** QL-137, 138: true cost from quoted price, delivered quantity and actual result. */
const trueCostFromResult: Composer = (i) => {
  const { language: l, variables: v } = i;
  const S = num(v.quotedSellingPricePerNominalQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity);
  const dir = String(v.actualDirection);
  let delivCost: number, line: string[];
  // QL-138 has a stated rupee amount; QL-137 a stated rate. Distinguish via the delivered answer's source variables.
  const useAmount = i.qlId === "PNL-QL-138";
  if (useAmount) {
    const amt = num(v.actualAmount);
    delivCost = dir === "loss" ? S + amt : S - amt;
    line = [
      T(l, `The ${dir === "loss" ? "loss" : "profit"} of ${rs(amt)} is the difference between the price collected and the real cost of what was delivered.`, `${rs(amt)} का ${dir === "loss" ? "हानि" : "लाभ"} वसूली गई राशि और दिए गए माल की वास्तविक लागत का अंतर है।`, `${rs(amt)} ਦਾ ${dir === "loss" ? "ਘਾਟਾ" : "ਮੁਨਾਫ਼ਾ"} ਵਸੂਲੀ ਰਕਮ ਅਤੇ ਦਿੱਤੇ ਮਾਲ ਦੀ ਅਸਲ ਲਾਗਤ ਦਾ ਅੰਤਰ ਹੈ।`),
      math(`${m(S)}${dir === "loss" ? "+" : "-"}${m(amt)}=${m(delivCost)}`),
    ];
  } else {
    const a = sgn(dir, v.actualRatePercent);
    delivCost = (S * 100) / (100 + a);
    line = [
      T(l, `The price collected ${rs(S)} is ${pc(100 + a)} of the real cost of what was delivered.`, `वसूली गई राशि ${rs(S)} दिए गए माल की वास्तविक लागत का ${pc(100 + a)} है।`, `ਵਸੂਲੀ ਰਕਮ ${rs(S)} ਦਿੱਤੇ ਮਾਲ ਦੀ ਅਸਲ ਲਾਗਤ ਦਾ ${pc(100 + a)} ਹੈ।`),
      math(`\\frac{${m(S)}\\times100}{${m(100 + a)}}=${m(delivCost)}`),
    ];
  }
  const [C, ap] = snap(i.answer, (delivCost * Q) / D);
  if (!hasNum(i.answer, C)) return null;
  return fin([...line,
    T(l, `That cost is for ${m(D)} units; the cost of ${m(Q)} units is larger in the ratio ${m(Q)}:${m(D)}.`, `यह लागत ${m(D)} इकाइयों की है; ${m(Q)} इकाइयों की लागत ${m(Q)}:${m(D)} के अनुपात में अधिक है।`, `ਇਹ ਲਾਗਤ ${m(D)} ਇਕਾਈਆਂ ਦੀ ਹੈ; ${m(Q)} ਇਕਾਈਆਂ ਦੀ ਲਾਗਤ ${m(Q)}:${m(D)} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੱਧ ਹੈ।`),
    math(`${m(delivCost)}\\times\\frac{${m(Q)}}{${m(D)}}${eqs(ap)}${m(C)}`)], i);
};

/** QL-139: delivered quantity for target (buy heavy, sell light). */
const heavyLightTargetDelivered: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePricePerNominalQuantity), S = num(v.sellingPricePerNominalQuantity), R = num(v.receivedQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  const cpu = P / R, spuNeeded = (cpu * (100 + t)) / 100, [D, ap] = snap(i.answer, S / spuNeeded);
  if (!hasNum(i.answer, D)) return null;
  return fin([
    T(l, `Each unit costs him ${rs(P)} ÷ ${m(R)}:`, `हर इकाई उसे ${rs(P)} ÷ ${m(R)} पड़ती है:`, `ਹਰ ਇਕਾਈ ਉਸਨੂੰ ${rs(P)} ÷ ${m(R)} ਪੈਂਦੀ ਹੈ:`),
    math(`\\frac{${m(P)}}{${m(R)}}=${m(cpu)}`),
    T(l, `For a ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"}, each unit must be sold for:`, `${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए हर इकाई बेचनी होगी:`, `${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਹਰ ਇਕਾਈ ਵੇਚਣੀ ਹੋਵੇਗੀ:`),
    math(`${m(cpu)}\\times\\frac{${m(100 + t)}}{100}=${m(spuNeeded)}`),
    T(l, `He charges ${rs(S)}, so the quantity he can deliver for that is:`, `वह ${rs(S)} लेता है, इसलिए उतने में वह यह मात्रा दे सकता है:`, `ਉਹ ${rs(S)} ਲੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਉੱਨੇ ਵਿੱਚ ਉਹ ਇਹ ਮਾਤਰਾ ਦੇ ਸਕਦਾ ਹੈ:`),
    math(`\\frac{${m(S)}}{${m(spuNeeded)}}${eqs(ap)}${m(D)}`),
  ], i);
};

/** QL-140: received quantity for target. */
const heavyLightTargetReceived: Composer = (i) => {
  const { language: l, variables: v } = i;
  const P = num(v.purchasePricePerNominalQuantity), S = num(v.sellingPricePerNominalQuantity), D = num(v.deliveredQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  const spu = S / D, cpuNeeded = (spu * 100) / (100 + t), [R, ap] = snap(i.answer, P / cpuNeeded);
  if (!hasNum(i.answer, R)) return null;
  return fin([
    T(l, `Each unit sold brings him ${rs(S)} ÷ ${m(D)}:`, `हर बेची इकाई से उसे ${rs(S)} ÷ ${m(D)} मिलता है:`, `ਹਰ ਵੇਚੀ ਇਕਾਈ ਤੋਂ ਉਸਨੂੰ ${rs(S)} ÷ ${m(D)} ਮਿਲਦਾ ਹੈ:`),
    math(`\\frac{${m(S)}}{${m(D)}}=${m(spu)}`),
    T(l, `For a ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"}, each unit may cost at most:`, `${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए हर इकाई की अधिकतम लागत:`, `${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਹਰ ਇਕਾਈ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਲਾਗਤ:`),
    math(`\\frac{${m(spu)}\\times100}{${m(100 + t)}}=${m(cpuNeeded)}`),
    T(l, `He pays ${rs(P)} for the lot, so the quantity he must receive is:`, `वह पूरे लॉट के ${rs(P)} देता है, इसलिए उसे यह मात्रा मिलनी चाहिए:`, `ਉਹ ਪੂਰੇ ਲਾਟ ਦੇ ${rs(P)} ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਉਸਨੂੰ ਇਹ ਮਾਤਰਾ ਮਿਲਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`\\frac{${m(P)}}{${m(cpuNeeded)}}${eqs(ap)}${m(R)}`),
  ], i);
};

/** QL-141. */
const effectivePrice: Composer = (i) => {
  const { language: l, variables: v } = i;
  const S = num(v.quotedSellingPricePerNominalQuantity), Q = num(v.trueQuantity), D = num(v.deliveredQuantity), e = (S * Q) / D;
  if (!hasNum(i.answer, e)) return null;
  return fin([
    T(l, `The customer pays ${rs(S)} but gets only ${m(D)} instead of ${m(Q)}.`, `ग्राहक ${rs(S)} देता है पर ${m(Q)} की जगह केवल ${m(D)} पाता है।`, `ਗਾਹਕ ${rs(S)} ਦਿੰਦਾ ਹੈ ਪਰ ${m(Q)} ਦੀ ਥਾਂ ਸਿਰਫ਼ ${m(D)} ਪਾਉਂਦਾ ਹੈ।`),
    T(l, `So the price for the full ${m(Q)} works out to:`, `इसलिए पूरे ${m(Q)} का मूल्य बनता है:`, `ਇਸ ਲਈ ਪੂਰੇ ${m(Q)} ਦਾ ਮੁੱਲ ਬਣਦਾ ਹੈ:`),
    math(`${m(S)}\\times\\frac{${m(Q)}}{${m(D)}}=${m(e)}`),
  ], i);
};

/** QL-142, 145: compare two dishonest schemes. */
function scheme(text: unknown): { C: number; Q: number; S: number; D: number } | null {
  const mt = String(text).match(/cost\s*₹\s*(\d+(?:\.\d+)?)\s*per\s*(\d+(?:\.\d+)?)\s*\w+,\s*charge\s*₹\s*(\d+(?:\.\d+)?),\s*deliver\s*(\d+(?:\.\d+)?)/i);
  return mt ? { C: Number(mt[1]), Q: Number(mt[2]), S: Number(mt[3]), D: Number(mt[4]) } : null;
}
const compareSchemes: Composer = (i) => {
  const { language: l, variables: v } = i;
  const a = scheme(v.firstScheme), b = scheme(v.secondScheme);
  if (!a || !b) return null;
  const ra = ((a.S - (a.C * a.D) / a.Q) / ((a.C * a.D) / a.Q)) * 100, rb = ((b.S - (b.C * b.D) / b.Q) / ((b.C * b.D) / b.Q)) * 100, diff = Math.abs(ra - rb);
  if (!hasNum(i.answer, diff)) return null;
  const one = (name: string, x: typeof a, r: number) => [
    T(l, `Scheme ${name}: the goods delivered cost ${m(x.C)} × ${m(x.D)}/${m(x.Q)}, and ${rs(x.S)} is collected.`, `योजना ${name}: दिए गए माल की लागत ${m(x.C)} × ${m(x.D)}/${m(x.Q)} है, और ${rs(x.S)} वसूले जाते हैं।`, `ਯੋਜਨਾ ${name}: ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ ${m(x.C)} × ${m(x.D)}/${m(x.Q)} ਹੈ, ਅਤੇ ${rs(x.S)} ਵਸੂਲੇ ਜਾਂਦੇ ਹਨ।`),
    math(`\\frac{${m(x.S)}-${m((x.C * x.D) / x.Q)}}{${m((x.C * x.D) / x.Q)}}\\times100=${m(r)}\\%`),
  ];
  return fin([...one("A", a, ra), ...one("B", b, rb),
    T(l, `The scheme with the higher profit percentage wins; the gap is ${m(Math.max(ra, rb))} − ${m(Math.min(ra, rb))} = ${pc(diff)} points.`, `जिस योजना में लाभ प्रतिशत अधिक है वही आगे है; अंतर ${m(Math.max(ra, rb))} − ${m(Math.min(ra, rb))} = ${pc(diff)} अंक है।`, `ਜਿਸ ਯੋਜਨਾ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ ਉਹੀ ਅੱਗੇ ਹੈ; ਅੰਤਰ ${m(Math.max(ra, rb))} − ${m(Math.min(ra, rb))} = ${pc(diff)} ਅੰਕ ਹੈ।`)], i);
};

/** QL-148: data sufficiency for the required delivered quantity. */
const targetDelivered: Composer = (i) => {
  const { language: l, variables: v } = i;
  if (!has(v, "statementOne")) return targetToDelivered(i);
  const text = `${v.statementOne} ${v.statementTwo}`;
  const C = num(text.match(/cost is ₹\s*([\d,]+)/i)?.[1]), S = num(text.match(/selling amount is ₹\s*([\d,]+)/i)?.[1]);
  const Q = num(v.trueQuantity), t = sgn(v.targetDirection, v.targetRatePercent);
  if (!(C > 0 && S > 0)) return null;
  const need = (S * 100) / (100 + t), D = (need * Q) / C;
  return fin([
    T(l, `Statement 1 gives only the cost and statement 2 gives only the selling amount. The delivered quantity needs both, so neither alone is enough.`, `कथन 1 केवल लागत देता है और कथन 2 केवल विक्रय राशि। दी जाने वाली मात्रा के लिए दोनों चाहिए, इसलिए अकेला कोई पर्याप्त नहीं।`, `ਕਥਨ 1 ਸਿਰਫ਼ ਲਾਗਤ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਥਨ 2 ਸਿਰਫ਼ ਵਿਕਰੀ ਰਕਮ। ਦਿੱਤੀ ਜਾਣ ਵਾਲੀ ਮਾਤਰਾ ਲਈ ਦੋਵੇਂ ਚਾਹੀਦੇ ਹਨ, ਇਸ ਲਈ ਇਕੱਲਾ ਕੋਈ ਕਾਫ਼ੀ ਨਹੀਂ।`),
    T(l, `Together: for a ${pc(Math.abs(t))} ${t >= 0 ? "profit" : "loss"}, the goods delivered must cost:`, `साथ में: ${pc(Math.abs(t))} ${t >= 0 ? "लाभ" : "हानि"} के लिए दिए गए माल की लागत होनी चाहिए:`, `ਇਕੱਠੇ: ${pc(Math.abs(t))} ${t >= 0 ? "ਮੁਨਾਫ਼ਾ" : "ਘਾਟਾ"} ਲਈ ਦਿੱਤੇ ਮਾਲ ਦੀ ਲਾਗਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:`),
    math(`\\frac{${m(S)}\\times100}{${m(100 + t)}}=${m(need)}`),
    math(`\\frac{${m(need)}}{${m(C)}}\\times${m(Q)}=${m(D)}`),
  ], i);
};

export const CP005_COMPOSERS: Record<string, Composer> = {
  FALSE_QUANTITY_AT_QUOTED_PRICE_TO_RESULT: falseQuantityResult,
  DECLARED_RATE_FALSE_QUANTITY_TO_ACTUAL_RATE: declaredFalse,
  TARGET_RATE_TO_DELIVERED_QUANTITY: targetDelivered,
  TARGET_RATE_AND_FALSE_QUANTITY_TO_QUOTED_SP: targetToQuoted,
  BUY_HEAVY_SELL_LIGHT_TO_ACTUAL_RATE: buyHeavySellLight,
  MARKUP_DISCOUNT_FALSE_QUANTITY_TO_ACTUAL_RATE: markupDiscountFalse,
  TARGET_RATE_FALSE_QUANTITY_DISCOUNT_TO_MARKUP: targetToMarkup,
  TARGET_RATE_FALSE_QUANTITY_MARKUP_TO_DISCOUNT: targetToDiscount,
  PRICE_CHANGE_AND_SHORT_QUANTITY_TO_ACTUAL_RATE: priceChangeShort,
  SHORT_QUANTITY_TO_CUSTOMER_OVERCHARGE_RATE: customerOvercharge,
  ACTUAL_AND_DECLARED_RATE_TO_FALSE_QUANTITY: falseQuantityFromRates,
  ACTUAL_RATE_AND_FALSE_QUANTITY_TO_DECLARED_RATE: declaredFromActual,
  ACTUAL_RATE_FALSE_QUANTITY_AND_QUOTED_SP_TO_COST_PRICE: trueCostFromResult,
  ACTUAL_AMOUNT_FALSE_QUANTITY_AND_QUOTED_SP_TO_COST_PRICE: trueCostFromResult,
  BUY_HEAVY_SELL_LIGHT_TARGET_TO_DELIVERED_QUANTITY: heavyLightTargetDelivered,
  BUY_HEAVY_SELL_LIGHT_TARGET_TO_RECEIVED_QUANTITY: heavyLightTargetReceived,
  FALSE_QUANTITY_TO_EFFECTIVE_PRICE_PER_TRUE_QUANTITY: effectivePrice,
  COMPARE_TWO_DISHONEST_SCHEMES: compareSchemes,
};
