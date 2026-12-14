/**
 * Number-specific, plain-language explanations for Profit & Loss (PNL-001) in en / hi / pa.
 *
 * The earlier explanations were generic ("Profit = |S - C|") and never used the numbers in the
 * question. Every composer here works from the generated variables of the question, recomputes
 * the answer on its own, and returns null when the recomputed answer disagrees with the delivered
 * one, so a mismatch falls back to the existing explanation rather than showing a wrong one.
 */

import { CP002_COMPOSERS } from "./pnl-numeric-explain-cp002";
import { CP003_COMPOSERS } from "./pnl-numeric-explain-cp003";
import { CP004_COMPOSERS } from "./pnl-numeric-explain-cp004";
import { CP005_COMPOSERS } from "./pnl-numeric-explain-cp005";
import { CP006_COMPOSERS } from "./pnl-numeric-explain-cp006";

export type PnlExplainLanguage = "en" | "hi" | "pa";

export type PnlExplainInput = Readonly<{
  qlId: string;
  language: PnlExplainLanguage;
  /** Variables of the generated question, exactly as formatted for display (e.g. "7,200"). */
  variables: Readonly<Record<string, unknown>>;
  /** Delivered answer text in the same language as the question. */
  answer: string;
}>;

const num = (value: unknown): number => Number(String(value ?? "").replace(/[₹,%\s,]/g, ""));
const has = (variables: Readonly<Record<string, unknown>>, key: string) => variables[key] !== undefined && variables[key] !== "";
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const close = (a: number, b: number) => Math.abs(a - b) < 1e-4 * Math.max(1, Math.abs(b));

/** Plain digits for use inside maths (no thousands separators). */
const m = (value: number): string => String(Number(value.toFixed(6)));
/** Readable amount for sentences, Indian grouping. */
const g = (value: number): string => Number(value.toFixed(2)).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const rs = (value: number): string => `₹${g(value)}`;
const pct = (value: number): string => `${g(value)}%`;

type Lines = string[];
const math = (expr: string) => `$$${expr}$$`;

type Words = {
  profit: string; loss: string; cp: string; sp: string; noChange: string;
};
const WORDS: Record<PnlExplainLanguage, Words> = {
  en: { profit: "profit", loss: "loss", cp: "cost price", sp: "selling price", noChange: "no profit, no loss" },
  hi: { profit: "लाभ", loss: "हानि", cp: "क्रय मूल्य", sp: "विक्रय मूल्य", noChange: "न लाभ, न हानि" },
  pa: { profit: "ਲਾਭ", loss: "ਹਾਨੀ", cp: "ਲਾਗਤ ਮੁੱਲ", sp: "ਵਿਕਰੀ ਮੁੱਲ", noChange: "ਨਾ ਲਾਭ, ਨਾ ਹਾਨੀ" },
};

const FINAL: Record<PnlExplainLanguage, string> = { en: "Final answer", hi: "अंतिम उत्तर", pa: "ਅੰਤਿਮ ਉੱਤਰ" };

function answerNumber(answer: string): number {
  const match = answer.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : Number.NaN;
}

function finish(lines: Lines, input: PnlExplainInput): string {
  return `${lines.join("\n\n")}\n\n**${FINAL[input.language]}:** ${input.answer}`;
}

/** Direction word from the signed difference SP - CP. */
function resultWord(language: PnlExplainLanguage, diff: number): string {
  const w = WORDS[language];
  return diff > 0 ? w.profit : diff < 0 ? w.loss : w.noChange;
}

type Composer = (input: PnlExplainInput) => string | null;

const P = (language: PnlExplainLanguage, en: string, hi: string, pa: string) => (language === "hi" ? hi : language === "pa" ? pa : en);

/* ---------- CP-001 composers ---------- */

const cpSpToAmount: Composer = (input) => {
  const { language, variables: v } = input;
  const cp = num(v.costPrice), sp = num(v.sellingPrice);
  const diff = sp - cp;
  if (!close(Math.abs(diff), answerNumber(input.answer))) return null;
  const word = resultWord(language, diff);
  const w = WORDS[language];
  return finish([
    P(language,
      `The selling price is ${diff >= 0 ? "more" : "less"} than the cost price, so the result is a ${word}.`,
      `विक्रय मूल्य क्रय मूल्य से ${diff >= 0 ? "अधिक" : "कम"} है, इसलिए ${word} हुआ।`,
      `ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਮੁੱਲ ਤੋਂ ${diff >= 0 ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ, ਇਸ ਲਈ ${word} ਹੋਇਆ।`),
    math(diff >= 0 ? `${m(sp)}-${m(cp)}=${m(Math.abs(diff))}` : `${m(cp)}-${m(sp)}=${m(Math.abs(diff))}`),
    P(language,
      `So the ${word} is ${rs(Math.abs(diff))}.`,
      `अतः ${word} ${rs(Math.abs(diff))} है।`,
      `ਇਸ ਲਈ ${word} ${rs(Math.abs(diff))} ਹੈ।`),
  ], input);
  void w;
};

const cpSpToRate: Composer = (input) => {
  const { language, variables: v } = input;
  const cp = num(v.costPrice), sp = num(v.sellingPrice);
  const diff = sp - cp;
  if (diff === 0) {
    return finish([
      P(language, `Selling price and cost price are both ${rs(cp)}, so there is neither profit nor loss.`,
        `विक्रय मूल्य और क्रय मूल्य दोनों ${rs(cp)} हैं, इसलिए न लाभ है, न हानि।`,
        `ਵਿਕਰੀ ਮੁੱਲ ਅਤੇ ਲਾਗਤ ਮੁੱਲ ਦੋਵੇਂ ${rs(cp)} ਹਨ, ਇਸ ਲਈ ਨਾ ਲਾਭ ਹੈ, ਨਾ ਹਾਨੀ।`),
      math(`${m(sp)}-${m(cp)}=0`),
      P(language, `The difference is zero, so the percentage is also zero.`, `अंतर शून्य है, इसलिए प्रतिशत भी शून्य है।`, `ਅੰਤਰ ਸਿਫ਼ਰ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਤੀਸ਼ਤ ਵੀ ਸਿਫ਼ਰ ਹੈ।`),
    ], input);
  }
  const rate = (Math.abs(diff) / cp) * 100;
  if (!close(rate, answerNumber(input.answer))) return null;
  const word = resultWord(language, diff);
  return finish([
    P(language, `${diff > 0 ? "Profit" : "Loss"} = ${diff > 0 ? "SP − CP" : "CP − SP"}.`,
      `${word} = ${diff > 0 ? "विक्रय मूल्य − क्रय मूल्य" : "क्रय मूल्य − विक्रय मूल्य"}।`,
      `${word} = ${diff > 0 ? "ਵਿਕਰੀ ਮੁੱਲ − ਲਾਗਤ ਮੁੱਲ" : "ਲਾਗਤ ਮੁੱਲ − ਵਿਕਰੀ ਮੁੱਲ"}।`),
    math(diff > 0 ? `${m(sp)}-${m(cp)}=${m(diff)}` : `${m(cp)}-${m(sp)}=${m(-diff)}`),
    P(language, `The percentage is always taken on the cost price.`,
      `प्रतिशत हमेशा क्रय मूल्य पर निकाला जाता है।`,
      `ਪ੍ਰਤੀਸ਼ਤ ਹਮੇਸ਼ਾ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(Math.abs(diff))}}{${m(cp)}}\\times100=${m(rate)}\\%`),
    P(language, `So the ${word} is ${pct(rate)}.`, `अतः ${word} ${pct(rate)} है।`, `ਇਸ ਲਈ ${word} ${pct(rate)} ਹੈ।`),
  ], input);
};

const cpRateToSp: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitPercent");
  const cp = num(v.costPrice), r = num(isProfit ? v.profitPercent : v.lossPercent);
  const amount = (cp * r) / 100; const sp = isProfit ? cp + amount : cp - amount;
  if (!close(sp, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  const word = isProfit ? w.profit : w.loss;
  return finish([
    P(language, `The ${word} is ${pct(r)} of the cost price.`, `${word} क्रय मूल्य का ${pct(r)} है।`, `${word} ਲਾਗਤ ਮੁੱਲ ਦਾ ${pct(r)} ਹੈ।`),
    math(`${m(cp)}\\times\\frac{${m(r)}}{100}=${m(amount)}`),
    P(language, isProfit ? `Add the profit to the cost price.` : `Subtract the loss from the cost price.`,
      isProfit ? `लाभ को क्रय मूल्य में जोड़ें।` : `हानि को क्रय मूल्य में से घटाएँ।`,
      isProfit ? `ਲਾਭ ਨੂੰ ਲਾਗਤ ਮੁੱਲ ਵਿੱਚ ਜੋੜੋ।` : `ਹਾਨੀ ਨੂੰ ਲਾਗਤ ਮੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ।`),
    math(`${m(cp)}${isProfit ? "+" : "-"}${m(amount)}=${m(sp)}`),
    P(language, `With the ${word} of ${rs(amount)} included, the buyer pays ${rs(sp)}.`, `अतः विक्रय मूल्य ${rs(sp)} है।`, `ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp)} ਹੈ।`),
  ], input);
};

const spRateToCp: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitPercent");
  const sp = num(v.sellingPrice), r = num(isProfit ? v.profitPercent : v.lossPercent);
  const factor = isProfit ? 100 + r : 100 - r;
  const cp = (sp * 100) / factor;
  if (!close(cp, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  return finish([
    P(language,
      `With a ${pct(r)} ${isProfit ? w.profit : w.loss}, the selling price is ${g(factor)}% of the cost price.`,
      `${pct(r)} ${isProfit ? w.profit : w.loss} पर विक्रय मूल्य, क्रय मूल्य का ${g(factor)}% होता है।`,
      `${pct(r)} ${isProfit ? w.profit : w.loss} 'ਤੇ ਵਿਕਰੀ ਮੁੱਲ, ਲਾਗਤ ਮੁੱਲ ਦਾ ${g(factor)}% ਹੁੰਦਾ ਹੈ।`),
    math(`${g(factor).replace(/,/g, "")}\\%\\ \\text{of CP}=${m(sp)}`.replace("\\text{of CP}", language === "en" ? "\\text{of CP}" : language === "hi" ? "\\text{(क्रय मूल्य)}" : "\\text{(ਲਾਗਤ ਮੁੱਲ)}")),
    P(language, `So the cost price is found by dividing by ${g(factor)} and multiplying by 100.`,
      `इसलिए क्रय मूल्य = विक्रय मूल्य ÷ ${g(factor)} × 100।`,
      `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ = ਵਿਕਰੀ ਮੁੱਲ ÷ ${g(factor)} × 100।`),
    math(`\\frac{${m(sp)}}{${m(factor)}}\\times100=${m(cp)}`),
    P(language, `The full 100% corresponds to ${rs(cp)}, the amount originally paid.`, `अतः क्रय मूल्य ${rs(cp)} है।`, `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਹੈ।`),
  ], input);
};

const amountRateToCp: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitAmount");
  const amount = num(isProfit ? v.profitAmount : v.lossAmount), r = num(isProfit ? v.profitPercent : v.lossPercent);
  const cp = (amount * 100) / r;
  if (!close(cp, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  const word = isProfit ? w.profit : w.loss;
  return finish([
    P(language, `The ${word} of ${rs(amount)} is ${pct(r)} of the cost price.`, `${rs(amount)} का ${word}, क्रय मूल्य का ${pct(r)} है।`, `${rs(amount)} ਦਾ ${word}, ਲਾਗਤ ਮੁੱਲ ਦਾ ${pct(r)} ਹੈ।`),
    math(`\\frac{${m(amount)}}{${m(r)}}\\times100=${m(cp)}`),
    P(language, `Check that ${pct(r)} of ${rs(cp)} gives the stated ${word} of ${rs(amount)}.`, `अतः क्रय मूल्य ${rs(cp)} है।`, `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਹੈ।`),
  ], input);
};

const amountCpToRate: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitAmount");
  const amount = num(isProfit ? v.profitAmount : v.lossAmount), cp = num(v.costPrice);
  const rate = (amount / cp) * 100;
  if (!close(rate, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  const word = isProfit ? w.profit : w.loss;
  return finish([
    P(language, `The percentage is taken on the cost price.`, `प्रतिशत क्रय मूल्य पर निकाला जाता है।`, `ਪ੍ਰਤੀਸ਼ਤ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ।`),
    math(`\\frac{${m(amount)}}{${m(cp)}}\\times100=${m(rate)}\\%`),
    P(language, `So the ${word} is ${pct(rate)}.`, `अतः ${word} ${pct(rate)} है।`, `ਇਸ ਲਈ ${word} ${pct(rate)} ਹੈ।`),
  ], input);
};

const cpSpRatioToRate: Composer = (input) => {
  const { language, variables: v } = input;
  const c = num(v.costPart), s = num(v.sellingPart);
  const diff = s - c; const rate = (Math.abs(diff) / c) * 100;
  if (diff !== 0 && !close(rate, answerNumber(input.answer))) return null;
  const word = resultWord(language, diff);
  return finish([
    P(language, `Take the cost price as ${m(c)} units and the selling price as ${m(s)} units.`, `क्रय मूल्य को ${m(c)} इकाई और विक्रय मूल्य को ${m(s)} इकाई मानें।`, `ਲਾਗਤ ਮੁੱਲ ਨੂੰ ${m(c)} ਇਕਾਈ ਅਤੇ ਵਿਕਰੀ ਮੁੱਲ ਨੂੰ ${m(s)} ਇਕਾਈ ਮੰਨੋ।`),
    math(`${m(s)}-${m(c)}=${m(diff)}`),
    P(language, `The difference is ${m(Math.abs(diff))} units.`, `अंतर ${m(Math.abs(diff))} इकाई है।`, `ਅੰਤਰ ${m(Math.abs(diff))} ਇਕਾਈ ਹੈ।`),
    P(language, `The ${word} is measured against the cost price.`, `${word} की गणना क्रय मूल्य पर होती है।`, `${word} ਦੀ ਗਿਣਤੀ ਲਾਗਤ ਮੁੱਲ 'ਤੇ ਹੁੰਦੀ ਹੈ।`),
    math(`\\frac{${m(Math.abs(diff))}}{${m(c)}}\\times100=${m(rate)}\\%`),
  ], input);
};

const rateToCpSpRatio: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitPercent");
  const r = num(isProfit ? v.profitPercent : v.lossPercent);
  const sp = isProfit ? 100 + r : 100 - r; const d = gcd(100, sp);
  const a = 100 / d, b = sp / d;
  const [x, y] = answerRatio(input.answer);
  if (x !== a || y !== b) return null;
  const w = WORDS[language];
  return finish([
    P(language, `Take the cost price as 100.`, `क्रय मूल्य 100 मान लें।`, `ਲਾਗਤ ਮੁੱਲ 100 ਮੰਨ ਲਓ।`),
    P(language, `A ${pct(r)} ${isProfit ? w.profit : w.loss} makes the selling price ${m(sp)}.`, `${pct(r)} ${isProfit ? w.profit : w.loss} पर विक्रय मूल्य ${m(sp)} होगा।`, `${pct(r)} ${isProfit ? w.profit : w.loss} 'ਤੇ ਵਿਕਰੀ ਮੁੱਲ ${m(sp)} ਹੋਵੇਗਾ।`),
    math(`CP:SP=100:${m(sp)}=${a}:${b}`),
  ], input);
};

function answerRatio(answer: string): [number, number] {
  const match = answer.match(/(\d+)\s*:\s*(\d+)/);
  return match ? [Number(match[1]), Number(match[2])] : [Number.NaN, Number.NaN];
}

/* QL-specific composers (the question wording fixes which base / direction is meant) */

const marginSpToProfitCp: Composer = (input) => {
  const { language, variables: v } = input;
  const mg = num(v.marginPercent);
  const rate = (mg / (100 - mg)) * 100;
  if (!close(rate, answerNumber(input.answer))) return null;
  return finish([
    P(language, `Take the selling price as 100. The profit is ${pct(mg)} of it, so the profit is ${m(mg)}.`, `विक्रय मूल्य 100 मान लें। लाभ इसका ${pct(mg)} है, यानी ${m(mg)}।`, `ਵਿਕਰੀ ਮੁੱਲ 100 ਮੰਨ ਲਓ। ਲਾਭ ਇਸਦਾ ${pct(mg)} ਹੈ, ਯਾਨੀ ${m(mg)}।`),
    P(language, `So the cost price is 100 − ${m(mg)} = ${m(100 - mg)}.`, `इसलिए क्रय मूल्य = 100 − ${m(mg)} = ${m(100 - mg)}।`, `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ = 100 − ${m(mg)} = ${m(100 - mg)}।`),
    math(`\\frac{${m(mg)}}{${m(100 - mg)}}\\times100=${m(rate)}\\%`),
  ], input);
};

const profitCpToMarginSp: Composer = (input) => {
  const { language, variables: v } = input;
  const r = num(v.profitPercent);
  const rate = (r / (100 + r)) * 100;
  if (!close(rate, answerNumber(input.answer))) return null;
  return finish([
    P(language, `To find the share of the selling price, start with a cost of 100. The profit is ${m(r)}, so the selling price is ${m(100 + r)}.`, `क्रय मूल्य 100 मान लें। लाभ ${m(r)} है, इसलिए विक्रय मूल्य ${m(100 + r)} होगा।`, `ਲਾਗਤ ਮੁੱਲ 100 ਮੰਨ ਲਓ। ਲਾਭ ${m(r)} ਹੈ, ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${m(100 + r)} ਹੋਵੇਗਾ।`),
    P(language, `Now measure the same profit against the selling price.`, `अब इसी लाभ को विक्रय मूल्य के आधार पर निकालें।`, `ਹੁਣ ਇਸੇ ਲਾਭ ਨੂੰ ਵਿਕਰੀ ਮੁੱਲ ਦੇ ਆਧਾਰ 'ਤੇ ਕੱਢੋ।`),
    math(`\\frac{${m(r)}}{${m(100 + r)}}\\times100=${m(rate)}\\%`),
  ], input);
};

const cpRateToAmount: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitPercent");
  const cp = num(v.costPrice), r = num(isProfit ? v.profitPercent : v.lossPercent);
  const amount = (cp * r) / 100;
  if (!close(amount, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  const word = isProfit ? w.profit : w.loss;
  return finish([
    P(language, `The ${word} is ${pct(r)} of the cost price.`, `${word} क्रय मूल्य का ${pct(r)} है।`, `${word} ਲਾਗਤ ਮੁੱਲ ਦਾ ${pct(r)} ਹੈ।`),
    math(`${m(cp)}\\times\\frac{${m(r)}}{100}=${m(amount)}`),
    P(language, `So the ${word} is ${rs(amount)}.`, `अतः ${word} ${rs(amount)} है।`, `ਇਸ ਲਈ ${word} ${rs(amount)} ਹੈ।`),
  ], input);
};

const cpAmountToSp: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitAmount");
  const cp = num(v.costPrice), a = num(isProfit ? v.profitAmount : v.lossAmount);
  const sp = isProfit ? cp + a : cp - a;
  if (!close(sp, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  return finish([
    P(language, isProfit ? `Selling price = cost price + profit.` : `Selling price = cost price − loss.`,
      isProfit ? `विक्रय मूल्य = क्रय मूल्य + लाभ।` : `विक्रय मूल्य = क्रय मूल्य − हानि।`,
      isProfit ? `ਵਿਕਰੀ ਮੁੱਲ = ਲਾਗਤ ਮੁੱਲ + ਲਾਭ।` : `ਵਿਕਰੀ ਮੁੱਲ = ਲਾਗਤ ਮੁੱਲ − ਹਾਨੀ।`),
    math(`${m(cp)}${isProfit ? "+" : "-"}${m(a)}=${m(sp)}`),
    P(language, `The sale brings in ${rs(sp)}, which is ${rs(a)} ${isProfit ? "above" : "below"} cost.`, `अतः विक्रय मूल्य ${rs(sp)} है।`, `ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp)} ਹੈ।`),
  ], input) + (w ? "" : "");
};

const spAmountToCp: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitAmount");
  const sp = num(v.sellingPrice), a = num(isProfit ? v.profitAmount : v.lossAmount);
  const cp = isProfit ? sp - a : sp + a;
  if (!close(cp, answerNumber(input.answer))) return null;
  return finish([
    P(language, isProfit ? `The selling price includes the profit, so remove it to get the cost price.` : `The selling price is ${rs(a)} below cost, so add the loss back to get the cost price.`,
      isProfit ? `विक्रय मूल्य में लाभ शामिल है, इसलिए उसे घटाने पर क्रय मूल्य मिलेगा।` : `विक्रय मूल्य लागत से ${rs(a)} कम है, इसलिए हानि जोड़ने पर क्रय मूल्य मिलेगा।`,
      isProfit ? `ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚ ਲਾਭ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਉਸਨੂੰ ਘਟਾਉਣ 'ਤੇ ਲਾਗਤ ਮੁੱਲ ਮਿਲੇਗਾ।` : `ਵਿਕਰੀ ਮੁੱਲ ਲਾਗਤ ਤੋਂ ${rs(a)} ਘੱਟ ਹੈ, ਇਸ ਲਈ ਹਾਨੀ ਜੋੜਨ 'ਤੇ ਲਾਗਤ ਮੁੱਲ ਮਿਲੇਗਾ।`),
    math(`${m(sp)}${isProfit ? "-" : "+"}${m(a)}=${m(cp)}`),
    P(language, `Reversing the ${isProfit ? "profit" : "loss"} of ${rs(a)} brings us back to ${rs(cp)}.`, `अतः क्रय मूल्य ${rs(cp)} है।`, `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਹੈ।`),
  ], input);
};

/** QL-024..027: the profit/loss is a fraction of the cost price (024, 025) or of the selling price (026, 027). */
const fractionToRate: Composer = (input) => {
  const { language, variables: v, qlId } = input;
  const n = num(v.fractionNumerator), d = num(v.fractionDenominator);
  const ql = Number(qlId.replace(/\D/g, ""));
  const ofSp = ql === 26 || ql === 27; const isLoss = ql === 25 || ql === 27;
  const w = WORDS[language]; const word = isLoss ? w.loss : w.profit;
  const rate = ofSp ? (isLoss ? (n / (d + n)) : (n / (d - n))) * 100 : (n / d) * 100;
  if (!close(rate, answerNumber(input.answer))) return null;
  if (!ofSp) {
    return finish([
      P(language, `The ${word} is ${n}/${d} of the cost price, so the percentage is that fraction × 100.`, `${word} क्रय मूल्य का ${n}/${d} है, इसलिए प्रतिशत = भिन्न × 100।`, `${word} ਲਾਗਤ ਮੁੱਲ ਦਾ ${n}/${d} ਹੈ, ਇਸ ਲਈ ਪ੍ਰਤੀਸ਼ਤ = ਭਿੰਨ × 100।`),
      math(`\\frac{${n}}{${d}}\\times100=${m(rate)}\\%`),
    ], input);
  }
  const cp = isLoss ? d + n : d - n;
  return finish([
    isLoss
      ? P(language, `Say the selling price is ${d} units; the loss is ${n} of those units.`, `मान लें विक्रय मूल्य ${d} इकाई है; हानि इनमें से ${n} इकाई है।`, `ਮੰਨ ਲਓ ਵਿਕਰੀ ਮੁੱਲ ${d} ਇਕਾਈ ਹੈ; ਹਾਨੀ ਇਹਨਾਂ ਵਿੱਚੋਂ ${n} ਇਕਾਈ ਹੈ।`)
      : P(language, `Take the selling price as ${d} units. The ${word} is ${n} units.`, `विक्रय मूल्य ${d} इकाई मानें। ${word} ${n} इकाई है।`, `ਵਿਕਰੀ ਮੁੱਲ ${d} ਇਕਾਈ ਮੰਨੋ। ${word} ${n} ਇਕਾਈ ਹੈ।`),
    P(language, isLoss ? `A loss means cost price is higher: ${d} + ${n} = ${cp} units.` : `A profit means cost price is lower: ${d} − ${n} = ${cp} units.`,
      isLoss ? `हानि में क्रय मूल्य अधिक होता है: ${d} + ${n} = ${cp} इकाई।` : `लाभ में क्रय मूल्य कम होता है: ${d} − ${n} = ${cp} इकाई।`,
      isLoss ? `ਹਾਨੀ ਵਿੱਚ ਲਾਗਤ ਮੁੱਲ ਵੱਧ ਹੁੰਦਾ ਹੈ: ${d} + ${n} = ${cp} ਇਕਾਈ।` : `ਲਾਭ ਵਿੱਚ ਲਾਗਤ ਮੁੱਲ ਘੱਟ ਹੁੰਦਾ ਹੈ: ${d} − ${n} = ${cp} ਇਕਾਈ।`),
    math(`\\frac{${n}}{${cp}}\\times100=${m(rate)}\\%`),
  ], input);
};

/** QL-028..029: profit/loss % on cost -> fraction of the selling price. */
const rateToFraction: Composer = (input) => {
  const { language, variables: v } = input;
  const isProfit = has(v, "profitPercent");
  const r = num(isProfit ? v.profitPercent : v.lossPercent);
  const sp = isProfit ? 100 + r : 100 - r; const d = gcd(r, sp);
  const frac = `${r / d}/${sp / d}`;
  if (input.answer.replace(/\s/g, "") !== frac) return null;
  const w = WORDS[language];
  const word = isProfit ? w.profit : w.loss;
  return finish([
    P(language, `For every 100 spent, the ${word} is ${m(r)}. The selling price is ${m(sp)}.`, `क्रय मूल्य 100 मान लें। विक्रय मूल्य ${m(sp)} होगा।`, `ਲਾਗਤ ਮੁੱਲ 100 ਮੰਨ ਲਓ। ਵਿਕਰੀ ਮੁੱਲ ${m(sp)} ਹੋਵੇਗਾ।`),
    P(language, `The ${word} is ${m(r)} out of this selling price.`, `${word} इस विक्रय मूल्य में से ${m(r)} है।`, `${word} ਇਸ ਵਿਕਰੀ ਮੁੱਲ ਵਿੱਚੋਂ ${m(r)} ਹੈ।`),
    math(`\\frac{${m(r)}}{${m(sp)}}=\\frac{${r / d}}{${sp / d}}`),
    void w as unknown as string,
  ].filter((x): x is string => typeof x === "string"), input);
};

/** QL-030, 031 */
const cpTwoRatesToSpDifference: Composer = (input) => {
  const { language, variables: v } = input;
  const cp = num(v.costPrice);
  const bothProfit = has(v, "firstRatePercent");
  const r1 = num(bothProfit ? v.firstRatePercent : v.profitPercent), r2 = num(bothProfit ? v.secondRatePercent : v.lossPercent);
  const sp1 = cp * (1 + r1 / 100), sp2 = bothProfit ? cp * (1 + r2 / 100) : cp * (1 - r2 / 100);
  const diff = Math.abs(sp2 - sp1);
  if (!close(diff, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  const second = bothProfit ? w.profit : w.loss;
  return finish([
    P(language, `Find each selling price on the cost price ${rs(cp)}.`, `क्रय मूल्य ${rs(cp)} पर दोनों विक्रय मूल्य निकालें।`, `ਲਾਗਤ ਮੁੱਲ ${rs(cp)} 'ਤੇ ਦੋਵੇਂ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢੋ।`),
    math(`${m(cp)}\\times\\frac{${m(100 + r1)}}{100}=${m(sp1)}`),
    math(`${m(cp)}\\times\\frac{${m(bothProfit ? 100 + r2 : 100 - r2)}}{100}=${m(sp2)}`),
    P(language, `At ${pct(r1)} ${w.profit} and ${pct(r2)} ${second}, the difference is:`, `${pct(r1)} ${w.profit} और ${pct(r2)} ${second} पर अंतर:`, `${pct(r1)} ${w.profit} ਅਤੇ ${pct(r2)} ${second} 'ਤੇ ਅੰਤਰ:`),
    math(`${m(Math.max(sp1, sp2))}-${m(Math.min(sp1, sp2))}=${m(diff)}`),
  ], input);
};

/** QL-032, 036 */
const spDifferenceTwoRatesToCp: Composer = (input) => {
  const { language, variables: v, qlId } = input;
  const d = num(v.sellingPriceDifference), r1 = num(v.firstRatePercent), r2 = num(v.secondRatePercent);
  const ql = Number(qlId.replace(/\D/g, ""));
  const mixed = ql === 36;
  const gap = mixed ? r1 + r2 : Math.abs(r2 - r1);
  const cp = (d * 100) / gap;
  if (!close(cp, answerNumber(input.answer))) return null;
  const w = WORDS[language];
  return finish([
    mixed
      ? P(language, `One price is ${pct(r1)} above cost and the other is ${pct(r2)} below cost, so they differ by ${pct(r1)} + ${pct(r2)} = ${pct(gap)} of the cost price.`, `एक मूल्य लागत से ${pct(r1)} ऊपर और दूसरा ${pct(r2)} नीचे है, इसलिए अंतर क्रय मूल्य का ${pct(r1)} + ${pct(r2)} = ${pct(gap)} है।`, `ਇੱਕ ਮੁੱਲ ਲਾਗਤ ਤੋਂ ${pct(r1)} ਉੱਪਰ ਅਤੇ ਦੂਜਾ ${pct(r2)} ਥੱਲੇ ਹੈ, ਇਸ ਲਈ ਅੰਤਰ ਲਾਗਤ ਮੁੱਲ ਦਾ ${pct(r1)} + ${pct(r2)} = ${pct(gap)} ਹੈ।`)
      : P(language, `Both prices are ${w.profit} prices, so they differ by ${pct(r2)} − ${pct(r1)} = ${pct(gap)} of the cost price.`, `दोनों मूल्य ${w.profit} वाले हैं, इसलिए अंतर क्रय मूल्य का ${pct(r2)} − ${pct(r1)} = ${pct(gap)} है।`, `ਦੋਵੇਂ ਮੁੱਲ ${w.profit} ਵਾਲੇ ਹਨ, ਇਸ ਲਈ ਅੰਤਰ ਲਾਗਤ ਮੁੱਲ ਦਾ ${pct(r2)} − ${pct(r1)} = ${pct(gap)} ਹੈ।`),
    math(`${m(gap)}\\%\\ \\text{${P(language, "of CP", "क्रय मूल्य का", "ਲਾਗਤ ਮੁੱਲ ਦਾ")}}=${m(d)}`),
    math(`CP=\\frac{${m(d)}\\times100}{${m(gap)}}=${m(cp)}`),
    P(language, `A gap of ${gap} percentage points accounts for ${rs(d)}, so the original cost was ${rs(cp)}.`, `अतः क्रय मूल्य ${rs(cp)} है।`, `ਇਸ ਲਈ ਲਾਗਤ ਮੁੱਲ ${rs(cp)} ਹੈ।`),
  ], input);
};

/** QL-033, 034 */
const twoSellingConditionsToSecondRate: Composer = (input) => {
  const { language, variables: v, qlId } = input;
  const sp1 = num(v.firstSellingPrice), r1 = num(v.firstRatePercent), sp2 = num(v.secondSellingPrice);
  const ql = Number(qlId.replace(/\D/g, ""));
  const firstIsLoss = ql === 34;
  const cp = (sp1 * 100) / (firstIsLoss ? 100 - r1 : 100 + r1);
  const diff = sp2 - cp; const rate = (Math.abs(diff) / cp) * 100;
  const w = WORDS[language];
  if (close(diff, 0)) {
    return finish([
      P(language, `First find the cost price from the first sale: ${rs(sp1)} is ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% of it.`, `पहले पहली बिक्री से क्रय मूल्य निकालें: ${rs(sp1)} इसका ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% है।`, `ਪਹਿਲਾਂ ਪਹਿਲੀ ਵਿਕਰੀ ਤੋਂ ਲਾਗਤ ਮੁੱਲ ਕੱਢੋ: ${rs(sp1)} ਇਸਦਾ ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% ਹੈ।`),
      math(`CP=\\frac{${m(sp1)}\\times100}{${m(firstIsLoss ? 100 - r1 : 100 + r1)}}=${m(cp)}`),
      P(language, `The new selling price ${rs(sp2)} is exactly equal to this cost price, so there is no profit and no loss.`, `नया विक्रय मूल्य ${rs(sp2)} ठीक इस क्रय मूल्य के बराबर है, इसलिए न लाभ है, न हानि।`, `ਨਵਾਂ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp2)} ਬਿਲਕੁਲ ਇਸ ਲਾਗਤ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਨਾ ਲਾਭ ਹੈ, ਨਾ ਹਾਨੀ।`),
    ], input);
  }
  if (!close(rate, answerNumber(input.answer))) return null;
  return finish([
    P(language, `First find the cost price from the first sale: ${rs(sp1)} is ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% of it.`, `पहले पहली बिक्री से क्रय मूल्य निकालें: ${rs(sp1)} इसका ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% है।`, `ਪਹਿਲਾਂ ਪਹਿਲੀ ਵਿਕਰੀ ਤੋਂ ਲਾਗਤ ਮੁੱਲ ਕੱਢੋ: ${rs(sp1)} ਇਸਦਾ ${g(firstIsLoss ? 100 - r1 : 100 + r1)}% ਹੈ।`),
    math(`CP=\\frac{${m(sp1)}\\times100}{${m(firstIsLoss ? 100 - r1 : 100 + r1)}}=${m(cp)}`),
    P(language, `Now compare the new selling price ${rs(sp2)} with this cost price.`, `अब नए विक्रय मूल्य ${rs(sp2)} की तुलना इस क्रय मूल्य से करें।`, `ਹੁਣ ਨਵੇਂ ਵਿਕਰੀ ਮੁੱਲ ${rs(sp2)} ਦੀ ਤੁਲਨਾ ਇਸ ਲਾਗਤ ਮੁੱਲ ਨਾਲ ਕਰੋ।`),
    math(`\\frac{${m(Math.abs(diff))}}{${m(cp)}}\\times100=${m(rate)}\\%`),
    P(language, `So under the new condition there is a ${diff > 0 ? w.profit : w.loss} of ${pct(rate)}.`, `अतः नई स्थिति में ${pct(rate)} ${diff > 0 ? w.profit : w.loss} है।`, `ਇਸ ਲਈ ਨਵੀਂ ਸਥਿਤੀ ਵਿੱਚ ${pct(rate)} ${diff > 0 ? w.profit : w.loss} ਹੈ।`),
  ], input);
};

const REGISTRY: Record<string, Composer> = {
  CP_SP_TO_AMOUNT: cpSpToAmount,
  CP_SP_TO_RATE: cpSpToRate,
  CP_RATE_TO_SP: cpRateToSp,
  SP_RATE_TO_CP: spRateToCp,
  AMOUNT_RATE_TO_CP: amountRateToCp,
  AMOUNT_CP_TO_RATE: amountCpToRate,
  CP_SP_RATIO_TO_RATE: cpSpRatioToRate,
  RATE_TO_CP_SP_RATIO: rateToCpSpRatio,
  MARGIN_SP_TO_PROFIT_CP: marginSpToProfitCp,
  PROFIT_CP_TO_MARGIN_SP: profitCpToMarginSp,
  CP_RATE_TO_AMOUNT: cpRateToAmount,
  CP_AMOUNT_TO_SP: cpAmountToSp,
  SP_AMOUNT_TO_CP: spAmountToCp,
  FRACTION_TO_RATE: fractionToRate,
  RATE_TO_FRACTION: rateToFraction,
  CP_TWO_RATES_TO_SP_DIFFERENCE: cpTwoRatesToSpDifference,
  SP_DIFFERENCE_TWO_RATES_TO_CP: spDifferenceTwoRatesToCp,
  TWO_SELLING_CONDITIONS_TO_SECOND_RATE: twoSellingConditionsToSecondRate,
};

// Explain the choice of base or operation alongside the worked figures.
const englishGuidance: Readonly<Record<string, string>> = {
  CP_SP_TO_AMOUNT: "Compare what the seller received with what the seller originally paid. The gap gives the amount gained or lost.",
  CP_SP_TO_RATE: "First find the change in rupees. Then express it as a share of the original cost.",
  CP_RATE_TO_SP: "Start from the amount paid for the article. A gain raises the selling price and a loss lowers it.",
  AMOUNT_RATE_TO_CP: "The given amount represents only part of the original cost. Divide by its percentage share to recover the whole.",
  AMOUNT_CP_TO_RATE: "Think of the cost as the whole and the amount gained or lost as the part to compare with it.",
  RATE_TO_CP_SP_RATIO: "A ratio stays the same when both prices are scaled together, so we can choose a convenient starting cost.",
  CP_RATE_TO_AMOUNT: "We need just the change in value. Multiplying the original cost by the rate as a fraction gives that change.",
  CP_AMOUNT_TO_SP: "The seller must receive more than the original cost to make a profit and less to make a loss.",
  SP_AMOUNT_TO_CP: "Work backwards from the money received. Undo the gain or loss to get back to the amount originally paid.",
  "PNL-QL-028": "Profit is part of the price the buyer pays. Use that entire payment as the denominator.",
  "PNL-QL-029": "After a loss the selling price is smaller than cost. Measure the lost amount against this smaller sum.",
  "PNL-QL-030": "Both offers start at the same cost, so only the extra profit separates the two prices.",
  "PNL-QL-031": "One price lies above cost and the other below it. The gap spans both the gain and the loss.",
  "PNL-QL-049": "First find the selling price that meets the target. The reduction from the marked price gives the discount.",
  "PNL-QL-063": "The missing parts represent the saving. Compare them with all the parts of the original marked price.",
  "PNL-QL-109": "The commission comes out of the quoted amount. The owner receives only the remaining percentage of that amount.",
  "PNL-QL-156": "The lost units still cost money to produce. The usable units must cover that expense as well.",
  "PNL-QL-160": "At break-even each unit must pay for itself and also cover an equal share of the fixed expense.",
  "PNL-QL-166": "Subtract the purchase and flat charges first. Only the unexplained expense represents overhead on the purchase.",
  "PNL-QL-172": "Each unit needs to cover its own variable cost and a share of both fixed expenses and target profit.",
  "PNL-QL-173": "Only the contribution from each rupee of sales goes towards fixed expenses. Divide by that share to recover total sales.",
  "PNL-QL-181": "The platform keeps part of the advertised price. Work backwards from the amount the seller needs to keep.",
  "PNL-QL-185": "All the amounts have the same positive factor. It cancels when we divide the overhead by the purchase price.",
  "PNL-QL-024": "The profit is already expressed as a share of cost, so we can convert the fraction directly to a percentage.",
  "PNL-QL-025": "Read the denominator as the original cost in equal parts. The numerator counts how many of those parts were lost.",
  "PNL-QL-026": "Take the denominator as the selling price in parts. Subtract the profit in parts to find the cost.",
  "PNL-QL-027": "Here the loss is measured against the selling price. Add the lost parts back to recover the cost.",
  MP_DISCOUNT_TO_SP: "The price on the tag is the starting point. The buyer pays only the part left after the reduction.",
  MP_SP_TO_DISCOUNT: "Compare the price on the tag with the price actually paid. The difference is the saving in rupees.",
  MP_DISCOUNT_TO_AMOUNT: "We need the saving alone. Take the stated share of the price on the tag and stop there.",
  MP_AMOUNT_TO_DISCOUNT: "To find what fraction of the original bill was saved, compare the saving with the price before the reduction.",
  MP_AMOUNT_TO_SP: "The amount saved is already given in rupees. Deduct it directly from the price printed on the tag.",
  BUY_X_GET_Y_TO_EQUIVALENT_DISCOUNT: "The saving is the value of the free articles. Compare it with the usual price of the whole bundle.",
  BUY_X_GET_Y_TO_EFFECTIVE_UNIT_PRICE: "Spread the bill equally over every article taken home, including those supplied free of charge.",
  CASHBACK_TO_EFFECTIVE_PRICE: "Track the money in both directions. The difference between what leaves the account and what returns is the actual cost.",
  CASHBACK_PERCENT_TO_EFFECTIVE_PRICE: "First convert the promised share of the payment into rupees. Only then can we deduct it from the bill.",
  DISCOUNT_THEN_FLAT_COUPON_TO_EFFECTIVE_PRICE: "The order matters because using the coupon first would reduce the amount on which the percentage discount is calculated.",
  COUPON_MINIMUM_SPEND_TO_EFFECTIVE_PRICE: "Check eligibility against the bill before applying the coupon. A bill exactly at the minimum also qualifies.",
  DISCOUNT_FRACTION_TO_PERCENT: "The fraction already describes the saving. Express the same share out of a hundred to get the discount rate.",
  GROSS_SP_AND_COMMISSION_TO_NET_RECEIPT: "The agent keeps a share of the sale proceeds. The seller receives only what remains after that deduction.",
  FALSE_QUANTITY_TO_EFFECTIVE_PRICE_PER_TRUE_QUANTITY: "Find the price per unit actually delivered, then scale it to the full quantity the customer expected.",
  PURCHASE_AND_OVERHEAD_RATE_TO_EFFECTIVE_COST: "The purchase price covers the item alone. Convert the additional charge to rupees before adding it to the purchase price.",
  EFFECTIVE_COST_AND_RATE_TO_SELLING_PRICE: "The seller must account for every expense before measuring the gain or loss on the transaction.",
  TOTAL_RECOVERY_AND_RATE_TO_EFFECTIVE_COST: "Work backwards by expressing the money recovered as a share of the original cost, then divide by that share.",
  MIXED_FLAT_PERCENT_OVERHEAD_TO_EFFECTIVE_COST: "Keep fixed charges separate from percentage charges until each expense is in rupees. Count each charge only once.",
  EFFECTIVE_COST_AND_PURCHASE_TO_TOTAL_EXPENSE: "The full cost includes both the purchase and the extra charges. Removing the purchase leaves just those charges.",
  BREAK_EVEN_QUANTITY_TO_FIXED_COST: "At break-even, the amount left after paying all variable costs exactly covers the fixed costs.",
  ACTUAL_AND_BREAK_EVEN_REVENUE_TO_MARGIN_OF_SAFETY: "We want the amount by which sales can fall before the business starts losing money.",
};

/** Returns a number-specific explanation, or null to keep the existing one. */
export function composePnlNumericExplanation(taskKind: string, input: PnlExplainInput): string | null {
  const composer = REGISTRY[taskKind] ?? CP002_COMPOSERS[taskKind] ?? CP003_COMPOSERS[taskKind] ?? CP004_COMPOSERS[taskKind] ?? CP005_COMPOSERS[taskKind] ?? CP006_COMPOSERS[taskKind];
  if (!composer) return null;
  try {
    const out = composer(input);
    if (!out || /NaN|undefined|Infinity/.test(out)) return null;
    const guidance = input.language === "en" && (englishGuidance[input.qlId] ?? englishGuidance[taskKind]);
    return guidance ? out.replace("\n\n", "\n\n" + guidance + "\n\n") : out;
  } catch {
    return null;
  }
}
