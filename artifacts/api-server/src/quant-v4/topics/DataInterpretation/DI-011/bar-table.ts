/**
 * BAR_TABLE: the bar chart gives expenditure; the table gives profit percentage.
 * Profit = expenditure × profit % ÷ 100 and income = expenditure + profit,
 * so most questions need both displays.
 */
import type { Di011Lang, Di011TaskKind } from "./types";
import { fmt, int, isWhole, label, num, ratioOf, shuffle, simplify, type BuiltTask, type LangText, type PairData, type PairModule, type Rng, type StimulusText } from "./common";

type Lex = Readonly<{
  title: string; catHeader: string; labels: readonly string[];
  /** English: "of Kaur Bakery" / "of the company in 2023". Hindi/Punjabi: possessor before का/ਦਾ ("कौर बेकरी", "2023 में कंपनी"). */
  of: (i: number) => string;
  /** "Which shop" / "In which year did the company" style question opener for the highest-profit question. */
  highest: string;
  catNoun: string;
}>;
type Ctx = Readonly<{ id: string; lex: Readonly<Record<Di011Lang, Lex>> }>;

const shopEn = ["Gill Traders", "Sharma Sweets", "Bansal Cloth House", "Kaur Bakery", "Verma Book Depot"];
const shopHi = ["गिल ट्रेडर्स", "शर्मा मिष्ठान्न भंडार", "बंसल वस्त्रालय", "कौर बेकरी", "वर्मा पुस्तक भंडार"];
const shopPa = ["ਗਿੱਲ ਟ੍ਰੇਡਰਜ਼", "ਸ਼ਰਮਾ ਮਠਿਆਈ ਭੰਡਾਰ", "ਬਾਂਸਲ ਕੱਪੜਾ ਘਰ", "ਕੌਰ ਬੇਕਰੀ", "ਵਰਮਾ ਕਿਤਾਬ ਘਰ"];
const YEARS = ["2021", "2022", "2023", "2024", "2025"];

const CONTEXTS: readonly Ctx[] = [
  {
    id: "five-shops",
    lex: {
      en: { title: "Expenditure and profit percentage of five shops in a year", catHeader: "Shop", labels: shopEn, of: (i) => `of ${shopEn[i]}`, highest: "Which shop earned the highest profit", catNoun: "shop" },
      hi: { title: "एक वर्ष में पाँच दुकानों का व्यय और लाभ प्रतिशत", catHeader: "दुकान", labels: shopHi, of: (i) => shopHi[i]!, highest: "किस दुकान का लाभ सबसे अधिक था", catNoun: "दुकान" },
      pa: { title: "ਇੱਕ ਸਾਲ ਵਿੱਚ ਪੰਜ ਦੁਕਾਨਾਂ ਦਾ ਖ਼ਰਚ ਅਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ", catHeader: "ਦੁਕਾਨ", labels: shopPa, of: (i) => shopPa[i]!, highest: "ਕਿਸ ਦੁਕਾਨ ਦਾ ਮੁਨਾਫ਼ਾ ਸਭ ਤੋਂ ਵੱਧ ਸੀ", catNoun: "ਦੁਕਾਨ" },
    },
  },
  {
    id: "company-five-years",
    lex: {
      en: { title: "Expenditure and profit percentage of a company over five years", catHeader: "Year", labels: YEARS, of: (i) => `of the company in ${YEARS[i]}`, highest: "In which year did the company earn the highest profit", catNoun: "year" },
      hi: { title: "पाँच वर्षों में एक कंपनी का व्यय और लाभ प्रतिशत", catHeader: "वर्ष", labels: YEARS, of: (i) => `${YEARS[i]} में कंपनी`, highest: "किस वर्ष कंपनी का लाभ सबसे अधिक था", catNoun: "वर्ष" },
      pa: { title: "ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਇੱਕ ਕੰਪਨੀ ਦਾ ਖ਼ਰਚ ਅਤੇ ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ", catHeader: "ਸਾਲ", labels: YEARS, of: (i) => `${YEARS[i]} ਵਿੱਚ ਕੰਪਨੀ`, highest: "ਕਿਸ ਸਾਲ ਕੰਪਨੀ ਦਾ ਮੁਨਾਫ਼ਾ ਸਭ ਤੋਂ ਵੱਧ ਸੀ", catNoun: "ਸਾਲ" },
    },
  },
];

const INSTRUCTION: Record<Di011Lang, string> = {
  en: "Study the bar chart and the table carefully and answer the questions that follow.",
  hi: "नीचे दिए गए बार ग्राफ और तालिका का ध्यानपूर्वक अध्ययन करें और प्रश्नों के उत्तर दें।",
  pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਬਾਰ ਗ੍ਰਾਫ਼ ਅਤੇ ਸਾਰਣੀ ਦਾ ਧਿਆਨ ਨਾਲ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};
const NOTE: Record<Di011Lang, string> = {
  en: "Profit % = (Income − Expenditure) ÷ Expenditure × 100",
  hi: "लाभ % = (आय − व्यय) ÷ व्यय × 100",
  pa: "ਮੁਨਾਫ਼ਾ % = (ਆਮਦਨ − ਖ਼ਰਚ) ÷ ਖ਼ਰਚ × 100",
};
const DISPLAY: Record<Di011Lang, { barTitle: string; barHeader: string; tableTitle: string; tableHeader: string; keyIdea: string }> = {
  en: { barTitle: "Expenditure (₹ lakh)", barHeader: "Expenditure", tableTitle: "Profit percentage", tableHeader: "Profit %", keyIdea: "Profit = expenditure × profit % ÷ 100, and income = expenditure + profit." },
  hi: { barTitle: "व्यय (₹ लाख में)", barHeader: "व्यय", tableTitle: "लाभ प्रतिशत", tableHeader: "लाभ %", keyIdea: "लाभ = व्यय × लाभ % ÷ 100, और आय = व्यय + लाभ।" },
  pa: { barTitle: "ਖ਼ਰਚ (₹ ਲੱਖ ਵਿੱਚ)", barHeader: "ਖ਼ਰਚ", tableTitle: "ਮੁਨਾਫ਼ਾ ਪ੍ਰਤੀਸ਼ਤ", tableHeader: "ਮੁਨਾਫ਼ਾ %", keyIdea: "ਮੁਨਾਫ਼ਾ = ਖ਼ਰਚ × ਮੁਨਾਫ਼ਾ % ÷ 100, ਅਤੇ ਆਮਦਨ = ਖ਼ਰਚ + ਮੁਨਾਫ਼ਾ।" },
};
const PROFITS = [10, 15, 20, 25, 30, 40, 50];

function makeData(rng: Rng, ctx: Ctx): PairData {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const rows = ctx.lex.en.labels.map((category) => ({ category, a: 80 + int(rng, 0, 11) * 20, b: PROFITS[int(rng, 0, PROFITS.length - 1)]! }));
    if (new Set(rows.map((r) => r.a)).size >= 4 && new Set(rows.map((r) => r.b)).size >= 3) return { rows };
  }
  throw new Error("DI-011 BAR_TABLE could not build data");
}

type Calc = Readonly<{ e: number[]; p: number[]; pr: number[]; inc: number[] }>;
function calc(data: PairData): Calc {
  const e = data.rows.map((r) => r.a), p = data.rows.map((r) => r.b);
  const pr = e.map((v, i) => (v * p[i]!) / 100);
  return { e, p, pr, inc: e.map((v, i) => v + pr[i]!) };
}

function stimulusText(ctx: Ctx, _data: PairData, lang: Di011Lang): StimulusText {
  const L = ctx.lex[lang], D = DISPLAY[lang];
  return {
    title: L.title, instruction: INSTRUCTION[lang], note: NOTE[lang], categoryHeader: L.catHeader,
    left: { kind: "bar", title: D.barTitle, header: D.barHeader },
    right: { kind: "table", title: D.tableTitle, header: D.tableHeader, suffix: "%" },
    labels: L.labels, keyIdea: D.keyIdea,
  };
}

function incomeLine(lang: Di011Lang, L: Lex, c: Calc, i: number): string {
  const n = L.labels[i]!, body = `${fmt(c.e[i]!)} × ${100 + c.p[i]!}/100 = ${fmt(c.inc[i]!)}`;
  if (lang === "en") return `${n}: expenditure ${fmt(c.e[i]!)}, profit ${c.p[i]}%, so income = ${body}.`;
  if (lang === "hi") return `${n}: व्यय ${fmt(c.e[i]!)}, लाभ ${c.p[i]}%, इसलिए आय = ${body}`;
  return `${n}: ਖ਼ਰਚ ${fmt(c.e[i]!)}, ਮੁਨਾਫ਼ਾ ${c.p[i]}%, ਇਸ ਲਈ ਆਮਦਨ = ${body}`;
}
function profitLine(lang: Di011Lang, L: Lex, c: Calc, i: number): string {
  const n = L.labels[i]!, body = `${fmt(c.e[i]!)} × ${c.p[i]}/100 = ${fmt(c.pr[i]!)}`;
  if (lang === "en") return `${n}: profit = ${body}.`;
  if (lang === "hi") return `${n}: लाभ = ${body}`;
  return `${n}: ਮੁਨਾਫ਼ਾ = ${body}`;
}

const POOLS = {
  Easy: ["BT_EXPENDITURE_GAP", "BT_PROFIT_AMOUNT"],
  Medium: ["BT_INCOME", "BT_INCOME_SUM", "BT_PROFIT_GAP", "BT_HIGHEST_PROFIT"],
  Hard: ["BT_INCOME_RATIO", "BT_INCOME_PERCENT_MORE", "BT_INCOME_AVERAGE"],
} as const satisfies Record<string, readonly Di011TaskKind[]>;

function texts(fn: (lang: Di011Lang, L: Lex) => LangText, ctx: Ctx): Record<Di011Lang, LangText> {
  return { en: fn("en", ctx.lex.en), hi: fn("hi", ctx.lex.hi), pa: fn("pa", ctx.lex.pa) };
}
function pairsWhere(idx: number[], test: (a: number, b: number) => boolean): [number, number] | undefined {
  for (const a of idx) for (const b of idx) if (a !== b && test(a, b)) return [a, b];
  return undefined;
}

function build(kind: Di011TaskKind, rng: Rng, ctx: Ctx, data: PairData): BuiltTask | null {
  const c = calc(data);
  const idx = shuffle(rng, [0, 1, 2, 3, 4]);
  switch (kind) {
    case "BT_EXPENDITURE_GAP": {
      const found = pairsWhere(idx, (a, b) => c.e[a]! > c.e[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.e[A]! - c.e[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.e[A]! + c.e[B]!), num(Math.abs(c.inc[A]! - c.inc[B]!)), num(ans + 20)],
        text: texts((lang, L) => ({
          en: { stem: `By how much (in ₹ lakh) was the expenditure ${L.of(A)} more than the expenditure ${L.of(B)}?`, steps: [`From the bar chart: ${L.labels[A]} = ${fmt(c.e[A]!)}, ${L.labels[B]} = ${fmt(c.e[B]!)}.`, `Difference = ${fmt(c.e[A]!)} − ${fmt(c.e[B]!)} = ₹ ${fmt(ans)} lakh.`] },
          hi: { stem: `${L.of(A)} का व्यय ${L.of(B)} के व्यय से कितना अधिक था (₹ लाख में)?`, steps: [`बार ग्राफ से: ${L.labels[A]} = ${fmt(c.e[A]!)}, ${L.labels[B]} = ${fmt(c.e[B]!)}`, `अंतर = ${fmt(c.e[A]!)} − ${fmt(c.e[B]!)} = ₹ ${fmt(ans)} लाख`] },
          pa: { stem: `${L.of(A)} ਦਾ ਖ਼ਰਚ ${L.of(B)} ਦੇ ਖ਼ਰਚ ਨਾਲੋਂ ਕਿੰਨਾ ਵੱਧ ਸੀ (₹ ਲੱਖ ਵਿੱਚ)?`, steps: [`ਬਾਰ ਗ੍ਰਾਫ਼ ਤੋਂ: ${L.labels[A]} = ${fmt(c.e[A]!)}, ${L.labels[B]} = ${fmt(c.e[B]!)}`, `ਅੰਤਰ = ${fmt(c.e[A]!)} − ${fmt(c.e[B]!)} = ₹ ${fmt(ans)} ਲੱਖ`] },
        })[lang], ctx),
      };
    }
    case "BT_PROFIT_AMOUNT": {
      const A = idx[0]!;
      return {
        kind, refs: [A], answer: num(c.pr[A]!), traps: [num(c.inc[A]!), num(c.p[A]!), num((c.e[A]! * c.p[A]!) / (100 + c.p[A]!))],
        text: texts((lang, L) => ({
          en: { stem: `What was the profit ${L.of(A)} (in ₹ lakh)?`, steps: [`Expenditure (bar chart) = ${fmt(c.e[A]!)}; profit % (table) = ${c.p[A]}%.`, profitLine(lang, L, c, A)] },
          hi: { stem: `${L.of(A)} का लाभ (₹ लाख में) कितना था?`, steps: [`व्यय (बार ग्राफ) = ${fmt(c.e[A]!)}; लाभ % (तालिका) = ${c.p[A]}%`, profitLine(lang, L, c, A)] },
          pa: { stem: `${L.of(A)} ਦਾ ਮੁਨਾਫ਼ਾ (₹ ਲੱਖ ਵਿੱਚ) ਕਿੰਨਾ ਸੀ?`, steps: [`ਖ਼ਰਚ (ਬਾਰ ਗ੍ਰਾਫ਼) = ${fmt(c.e[A]!)}; ਮੁਨਾਫ਼ਾ % (ਸਾਰਣੀ) = ${c.p[A]}%`, profitLine(lang, L, c, A)] },
        })[lang], ctx),
      };
    }
    case "BT_INCOME": {
      const A = idx[0]!;
      return {
        kind, refs: [A], answer: num(c.inc[A]!), traps: [num(c.pr[A]!), num(c.e[A]! - c.pr[A]!), num(c.e[A]! + c.p[A]!)],
        text: texts((lang, L) => ({
          en: { stem: `What was the income ${L.of(A)} (in ₹ lakh)?`, steps: [`Income = expenditure × (100 + profit %) ÷ 100.`, incomeLine(lang, L, c, A)] },
          hi: { stem: `${L.of(A)} की आय (₹ लाख में) कितनी थी?`, steps: [`आय = व्यय × (100 + लाभ %) ÷ 100`, incomeLine(lang, L, c, A)] },
          pa: { stem: `${L.of(A)} ਦੀ ਆਮਦਨ (₹ ਲੱਖ ਵਿੱਚ) ਕਿੰਨੀ ਸੀ?`, steps: [`ਆਮਦਨ = ਖ਼ਰਚ × (100 + ਮੁਨਾਫ਼ਾ %) ÷ 100`, incomeLine(lang, L, c, A)] },
        })[lang], ctx),
      };
    }
    case "BT_INCOME_SUM": {
      const [A, B] = [idx[0]!, idx[1]!];
      const ans = c.inc[A]! + c.inc[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.e[A]! + c.e[B]!), num(c.pr[A]! + c.pr[B]!), num(((c.e[A]! + c.e[B]!) * (200 + c.p[A]! + c.p[B]!)) / 200)],
        text: texts((lang, L) => ({
          en: { stem: `What was the total income ${L.of(A)} and ${L.of(B).replace(/^of /, "")} taken together (in ₹ lakh)?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `Total = ${fmt(c.inc[A]!)} + ${fmt(c.inc[B]!)} = ₹ ${fmt(ans)} lakh.`] },
          hi: { stem: `${L.of(A)} और ${L.of(B)} की कुल आय (₹ लाख में) कितनी थी?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `कुल = ${fmt(c.inc[A]!)} + ${fmt(c.inc[B]!)} = ₹ ${fmt(ans)} लाख`] },
          pa: { stem: `${L.of(A)} ਅਤੇ ${L.of(B)} ਦੀ ਕੁੱਲ ਆਮਦਨ (₹ ਲੱਖ ਵਿੱਚ) ਕਿੰਨੀ ਸੀ?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `ਕੁੱਲ = ${fmt(c.inc[A]!)} + ${fmt(c.inc[B]!)} = ₹ ${fmt(ans)} ਲੱਖ`] },
        })[lang], ctx),
      };
    }
    case "BT_PROFIT_GAP": {
      const found = pairsWhere(idx, (a, b) => c.pr[a]! > c.pr[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.pr[A]! - c.pr[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(Math.abs(c.e[A]! - c.e[B]!)), num(Math.abs(c.inc[A]! - c.inc[B]!)), num(Math.abs(c.p[A]! - c.p[B]!))],
        text: texts((lang, L) => ({
          en: { stem: `By how much (in ₹ lakh) was the profit ${L.of(A)} more than the profit ${L.of(B)}?`, steps: [profitLine(lang, L, c, A), profitLine(lang, L, c, B), `Difference = ${fmt(c.pr[A]!)} − ${fmt(c.pr[B]!)} = ₹ ${fmt(ans)} lakh.`] },
          hi: { stem: `${L.of(A)} का लाभ ${L.of(B)} के लाभ से कितना अधिक था (₹ लाख में)?`, steps: [profitLine(lang, L, c, A), profitLine(lang, L, c, B), `अंतर = ${fmt(c.pr[A]!)} − ${fmt(c.pr[B]!)} = ₹ ${fmt(ans)} लाख`] },
          pa: { stem: `${L.of(A)} ਦਾ ਮੁਨਾਫ਼ਾ ${L.of(B)} ਦੇ ਮੁਨਾਫ਼ੇ ਨਾਲੋਂ ਕਿੰਨਾ ਵੱਧ ਸੀ (₹ ਲੱਖ ਵਿੱਚ)?`, steps: [profitLine(lang, L, c, A), profitLine(lang, L, c, B), `ਅੰਤਰ = ${fmt(c.pr[A]!)} − ${fmt(c.pr[B]!)} = ₹ ${fmt(ans)} ਲੱਖ`] },
        })[lang], ctx),
      };
    }
    case "BT_HIGHEST_PROFIT": {
      const max = Math.max(...c.pr);
      if (c.pr.filter((v) => v === max).length !== 1) return null;
      const A = c.pr.indexOf(max);
      const byPct = c.p.indexOf(Math.max(...c.p)), byExp = c.e.indexOf(Math.max(...c.e));
      return {
        kind, refs: [A], answer: label(A), traps: [label(byPct), label(byExp)],
        text: texts((lang, L) => {
          const list = L.labels.map((n, i) => `${n} ${fmt(c.pr[i]!)}`).join(", ");
          return ({
            en: { stem: `${L.highest}?`, steps: [`A higher profit % does not mean a higher profit; work out each profit = expenditure × profit % ÷ 100.`, `Profits (₹ lakh): ${list}.`, `The highest is ₹ ${fmt(max)} lakh, for ${L.labels[A]}.`] },
            hi: { stem: `${L.highest}?`, steps: [`अधिक लाभ % का मतलब अधिक लाभ नहीं होता; हर ${L.catNoun} का लाभ = व्यय × लाभ % ÷ 100 निकालें।`, `लाभ (₹ लाख): ${list}`, `सबसे अधिक ₹ ${fmt(max)} लाख है, ${L.labels[A]} का।`] },
            pa: { stem: `${L.highest}?`, steps: [`ਵੱਧ ਮੁਨਾਫ਼ਾ % ਦਾ ਮਤਲਬ ਵੱਧ ਮੁਨਾਫ਼ਾ ਨਹੀਂ ਹੁੰਦਾ; ਹਰ ${L.catNoun} ਦਾ ਮੁਨਾਫ਼ਾ = ਖ਼ਰਚ × ਮੁਨਾਫ਼ਾ % ÷ 100 ਕੱਢੋ।`, `ਮੁਨਾਫ਼ਾ (₹ ਲੱਖ): ${list}`, `ਸਭ ਤੋਂ ਵੱਧ ₹ ${fmt(max)} ਲੱਖ ਹੈ, ${L.labels[A]} ਦਾ।`] },
          })[lang];
        }, ctx),
      };
    }
    case "BT_INCOME_RATIO": {
      const found = pairsWhere(idx, (a, b) => c.inc[a] !== c.inc[b]);
      if (!found) return null;
      const [A, B] = found;
      const [ra, rb] = simplify(c.inc[A]!, c.inc[B]!);
      return {
        kind, refs: [A, B], answer: ratioOf(c.inc[A]!, c.inc[B]!), traps: [ratioOf(c.inc[B]!, c.inc[A]!), ratioOf(c.e[A]!, c.e[B]!), ratioOf(c.pr[A]!, c.pr[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `What is the ratio of the income ${L.of(A)} to the income ${L.of(B)}?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `Ratio = ${fmt(c.inc[A]!)} : ${fmt(c.inc[B]!)} = ${ra} : ${rb}.`] },
          hi: { stem: `${L.of(A)} की आय और ${L.of(B)} की आय का अनुपात क्या है?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `अनुपात = ${fmt(c.inc[A]!)} : ${fmt(c.inc[B]!)} = ${ra} : ${rb}`] },
          pa: { stem: `${L.of(A)} ਦੀ ਆਮਦਨ ਅਤੇ ${L.of(B)} ਦੀ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `ਅਨੁਪਾਤ = ${fmt(c.inc[A]!)} : ${fmt(c.inc[B]!)} = ${ra} : ${rb}`] },
        })[lang], ctx),
      };
    }
    case "BT_INCOME_PERCENT_MORE": {
      const found = pairsWhere(idx, (a, b) => c.inc[a]! > c.inc[b]! && isWhole(((c.inc[a]! - c.inc[b]!) / c.inc[b]!) * 100));
      if (!found) return null;
      const [A, B] = found;
      const d = c.inc[A]! - c.inc[B]!;
      const ans = (d / c.inc[B]!) * 100;
      return {
        kind, refs: [A, B], answer: num(ans, "%"), traps: [num((d / c.inc[A]!) * 100, "%"), num((c.inc[A]! / c.inc[B]!) * 100, "%"), num(Math.abs(c.p[A]! - c.p[B]!), "%")],
        text: texts((lang, L) => ({
          en: { stem: `The income ${L.of(A)} was what percent more than the income ${L.of(B)}?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `Percent more = ${fmt(d)} ÷ ${fmt(c.inc[B]!)} × 100 = ${fmt(ans)}%.`] },
          hi: { stem: `${L.of(A)} की आय, ${L.of(B)} की आय से कितने प्रतिशत अधिक थी?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `प्रतिशत अधिक = ${fmt(d)} ÷ ${fmt(c.inc[B]!)} × 100 = ${fmt(ans)}%`] },
          pa: { stem: `${L.of(A)} ਦੀ ਆਮਦਨ, ${L.of(B)} ਦੀ ਆਮਦਨ ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`, steps: [incomeLine(lang, L, c, A), incomeLine(lang, L, c, B), `ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ = ${fmt(d)} ÷ ${fmt(c.inc[B]!)} × 100 = ${fmt(ans)}%`] },
        })[lang], ctx),
      };
    }
    case "BT_INCOME_AVERAGE": {
      const sum = c.inc.reduce((a, b) => a + b, 0);
      const ans = sum / 5;
      const sumE = c.e.reduce((a, b) => a + b, 0);
      return {
        kind, refs: [0, 1, 2, 3, 4], answer: num(ans), traps: [num(sumE / 5), num(sum), num(c.pr.reduce((a, b) => a + b, 0) / 5)],
        text: texts((lang, L) => {
          const list = c.inc.map((v) => fmt(v)).join(" + ");
          const each = L.labels.map((n, i) => `${n} ${fmt(c.inc[i]!)}`).join(", ");
          return ({
            en: { stem: `What was the average income per ${L.catNoun} over all five ${L.catNoun === "year" ? "years" : "shops"} (in ₹ lakh)?`, steps: [`Income = expenditure × (100 + profit %) ÷ 100 for each ${L.catNoun}.`, `Incomes (₹ lakh): ${each}.`, `Average = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}.`] },
            hi: { stem: `पाँचों ${L.catNoun === "वर्ष" ? "वर्षों" : "दुकानों"} की औसत आय (₹ लाख में) कितनी थी?`, steps: [`हर ${L.catNoun} की आय = व्यय × (100 + लाभ %) ÷ 100`, `आय (₹ लाख): ${each}`, `औसत = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}`] },
            pa: { stem: `ਪੰਜਾਂ ${L.catNoun === "ਸਾਲ" ? "ਸਾਲਾਂ" : "ਦੁਕਾਨਾਂ"} ਦੀ ਔਸਤ ਆਮਦਨ (₹ ਲੱਖ ਵਿੱਚ) ਕਿੰਨੀ ਸੀ?`, steps: [`ਹਰ ${L.catNoun} ਦੀ ਆਮਦਨ = ਖ਼ਰਚ × (100 + ਮੁਨਾਫ਼ਾ %) ÷ 100`, `ਆਮਦਨ (₹ ਲੱਖ): ${each}`, `ਔਸਤ = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}`] },
          })[lang];
        }, ctx),
      };
    }
    default:
      return null;
  }
}

export const BAR_TABLE_MODULE: PairModule<Ctx> = {
  pairKind: "BAR_TABLE",
  contexts: CONTEXTS,
  contextId: (ctx) => ctx.id,
  fields: { left: "a", right: "b" },
  makeData,
  stimulusText,
  pools: POOLS,
  build,
};
