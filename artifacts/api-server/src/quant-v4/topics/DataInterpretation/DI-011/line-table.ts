/**
 * LINE_TABLE: the table gives each item's value in 2024; the line graph gives
 * the percentage change in 2025 over 2024 (it can be negative).
 * 2025 value = 2024 value × (100 + change) ÷ 100.
 */
import type { Di011Lang, Di011TaskKind } from "./types";
import { fmt, fmtSigned, int, isWhole, label, num, ratioOf, shuffle, simplify, type BuiltTask, type LangText, type PairData, type PairModule, type Rng, type StimulusText } from "./common";

type Lex = Readonly<{
  title: string; catHeader: string; tableTitle: string; tableHeader: string; lineTitle: string; lineHeader: string;
  labels: readonly string[];
  /** "the production of wheat" / "गेहूँ का उत्पादन" / "ਕਣਕ ਦਾ ਉਤਪਾਦਨ". */
  nom: (i: number) => string;
  /** Hindi/Punjabi oblique ("गेहूँ के उत्पादन"); English repeats nom. */
  obl: (i: number) => string;
  /** Hindi/Punjabi grammatical gender of the measure. */
  g: "m" | "f";
  unit: string;
  highest: string;
  average: string;
}>;
type Ctx = Readonly<{ id: string; lex: Readonly<Record<Di011Lang, Lex>> }>;

const cropEn = ["Wheat", "Rice", "Maize", "Cotton", "Sugarcane"];
const cropEnLower = ["wheat", "rice", "maize", "cotton", "sugarcane"];
const cropHi = ["गेहूँ", "चावल", "मक्का", "कपास", "गन्ना"];
const cropHiObl = ["गेहूँ", "चावल", "मक्के", "कपास", "गन्ने"];
const cropPa = ["ਕਣਕ", "ਚੌਲ", "ਮੱਕੀ", "ਕਪਾਹ", "ਗੰਨਾ"];
const cropPaObl = ["ਕਣਕ", "ਚੌਲਾਂ", "ਮੱਕੀ", "ਕਪਾਹ", "ਗੰਨੇ"];
const cityEn = ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"];
const cityHi = ["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"];
const cityPa = ["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"];

const CONTEXTS: readonly Ctx[] = [
  {
    id: "state-crop-production",
    lex: {
      en: { title: "Production of five crops in a state", catHeader: "Crop", tableTitle: "Production in 2024 (thousand tonnes)", tableHeader: "2024", lineTitle: "Change in production in 2025 over 2024 (%)", lineHeader: "Change %", labels: cropEn, nom: (i) => `the production of ${cropEnLower[i]}`, obl: (i) => `the production of ${cropEnLower[i]}`, g: "m", unit: "thousand tonnes", highest: "Which crop had the highest production in 2025", average: "What was the average production of the five crops in 2025" },
      hi: { title: "एक राज्य में पाँच फ़सलों का उत्पादन", catHeader: "फ़सल", tableTitle: "2024 में उत्पादन (हज़ार टन)", tableHeader: "2024", lineTitle: "2024 की तुलना में 2025 में उत्पादन में बदलाव (%)", lineHeader: "बदलाव %", labels: cropHi, nom: (i) => `${cropHiObl[i]} का उत्पादन`, obl: (i) => `${cropHiObl[i]} के उत्पादन`, g: "m", unit: "हज़ार टन", highest: "2025 में किस फ़सल का उत्पादन सबसे अधिक था", average: "2025 में पाँचों फ़सलों का औसत उत्पादन कितना था" },
      pa: { title: "ਇੱਕ ਰਾਜ ਵਿੱਚ ਪੰਜ ਫ਼ਸਲਾਂ ਦਾ ਉਤਪਾਦਨ", catHeader: "ਫ਼ਸਲ", tableTitle: "2024 ਵਿੱਚ ਉਤਪਾਦਨ (ਹਜ਼ਾਰ ਟਨ)", tableHeader: "2024", lineTitle: "2024 ਦੇ ਮੁਕਾਬਲੇ 2025 ਵਿੱਚ ਉਤਪਾਦਨ ਵਿੱਚ ਤਬਦੀਲੀ (%)", lineHeader: "ਤਬਦੀਲੀ %", labels: cropPa, nom: (i) => `${cropPaObl[i]} ਦਾ ਉਤਪਾਦਨ`, obl: (i) => `${cropPaObl[i]} ਦੇ ਉਤਪਾਦਨ`, g: "m", unit: "ਹਜ਼ਾਰ ਟਨ", highest: "2025 ਵਿੱਚ ਕਿਸ ਫ਼ਸਲ ਦਾ ਉਤਪਾਦਨ ਸਭ ਤੋਂ ਵੱਧ ਸੀ", average: "2025 ਵਿੱਚ ਪੰਜਾਂ ਫ਼ਸਲਾਂ ਦਾ ਔਸਤ ਉਤਪਾਦਨ ਕਿੰਨਾ ਸੀ" },
    },
  },
  {
    id: "railway-station-passengers",
    lex: {
      en: { title: "Daily passengers at five railway stations", catHeader: "Station", tableTitle: "Daily passengers in 2024 (in hundreds)", tableHeader: "2024", lineTitle: "Change in daily passengers in 2025 over 2024 (%)", lineHeader: "Change %", labels: cityEn, nom: (i) => `the number of daily passengers at ${cityEn[i]} station`, obl: (i) => `the number of daily passengers at ${cityEn[i]} station`, g: "f", unit: "hundreds", highest: "Which station had the most daily passengers in 2025", average: "What was the average number of daily passengers per station in 2025" },
      hi: { title: "पाँच रेलवे स्टेशनों पर दैनिक यात्री", catHeader: "स्टेशन", tableTitle: "2024 में दैनिक यात्री (सैकड़ों में)", tableHeader: "2024", lineTitle: "2024 की तुलना में 2025 में दैनिक यात्रियों में बदलाव (%)", lineHeader: "बदलाव %", labels: cityHi, nom: (i) => `${cityHi[i]} स्टेशन पर दैनिक यात्रियों की संख्या`, obl: (i) => `${cityHi[i]} स्टेशन पर दैनिक यात्रियों की संख्या`, g: "f", unit: "सैकड़ों में", highest: "2025 में किस स्टेशन पर दैनिक यात्रियों की संख्या सबसे अधिक थी", average: "2025 में प्रति स्टेशन दैनिक यात्रियों की औसत संख्या कितनी थी" },
      pa: { title: "ਪੰਜ ਰੇਲਵੇ ਸਟੇਸ਼ਨਾਂ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀ", catHeader: "ਸਟੇਸ਼ਨ", tableTitle: "2024 ਵਿੱਚ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀ (ਸੈਂਕੜਿਆਂ ਵਿੱਚ)", tableHeader: "2024", lineTitle: "2024 ਦੇ ਮੁਕਾਬਲੇ 2025 ਵਿੱਚ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਵਿੱਚ ਤਬਦੀਲੀ (%)", lineHeader: "ਤਬਦੀਲੀ %", labels: cityPa, nom: (i) => `${cityPa[i]} ਸਟੇਸ਼ਨ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ`, obl: (i) => `${cityPa[i]} ਸਟੇਸ਼ਨ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ`, g: "f", unit: "ਸੈਂਕੜਿਆਂ ਵਿੱਚ", highest: "2025 ਵਿੱਚ ਕਿਸ ਸਟੇਸ਼ਨ ਤੇ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ ਸਭ ਤੋਂ ਵੱਧ ਸੀ", average: "2025 ਵਿੱਚ ਪ੍ਰਤੀ ਸਟੇਸ਼ਨ ਰੋਜ਼ਾਨਾ ਯਾਤਰੀਆਂ ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ" },
    },
  },
];

const INSTRUCTION: Record<Di011Lang, string> = {
  en: "Study the table and the line graph carefully and answer the questions that follow.",
  hi: "नीचे दी गई तालिका और रेखा ग्राफ का ध्यानपूर्वक अध्ययन करें और प्रश्नों के उत्तर दें।",
  pa: "ਹੇਠਾਂ ਦਿੱਤੀ ਸਾਰਣੀ ਅਤੇ ਰੇਖਾ ਗ੍ਰਾਫ਼ ਦਾ ਧਿਆਨ ਨਾਲ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};
const KEY: Record<Di011Lang, string> = {
  en: "Value in 2025 = value in 2024 (table) × (100 + percentage change from the line graph) ÷ 100. A negative change means a fall.",
  hi: "2025 का मान = 2024 का मान (तालिका) × (100 + रेखा ग्राफ का प्रतिशत बदलाव) ÷ 100। ऋणात्मक बदलाव का अर्थ है कमी।",
  pa: "2025 ਦਾ ਮੁੱਲ = 2024 ਦਾ ਮੁੱਲ (ਸਾਰਣੀ) × (100 + ਰੇਖਾ ਗ੍ਰਾਫ਼ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਤਬਦੀਲੀ) ÷ 100। ਰਿਣਾਤਮਕ ਤਬਦੀਲੀ ਦਾ ਅਰਥ ਹੈ ਕਮੀ।",
};
const CHANGES = [-20, -15, -10, -5, 5, 10, 15, 20, 25, 30, 40, 50];

function makeData(rng: Rng, ctx: Ctx): PairData {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const rows = ctx.lex.en.labels.map((category) => ({ category, a: 200 + int(rng, 0, 35) * 20, b: CHANGES[int(rng, 0, CHANGES.length - 1)]! }));
    const negatives = rows.filter((r) => r.b < 0).length;
    if (new Set(rows.map((r) => r.a)).size === 5 && new Set(rows.map((r) => r.b)).size >= 4 && negatives >= 1 && negatives <= 2) return { rows };
  }
  throw new Error("DI-011 LINE_TABLE could not build data");
}

type Calc = Readonly<{ b: number[]; ch: number[]; n: number[] }>;
function calc(data: PairData): Calc {
  const b = data.rows.map((r) => r.a), ch = data.rows.map((r) => r.b);
  return { b, ch, n: b.map((v, i) => (v * (100 + ch[i]!)) / 100) };
}

function stimulusText(ctx: Ctx, _data: PairData, lang: Di011Lang): StimulusText {
  const L = ctx.lex[lang];
  return {
    title: L.title, instruction: INSTRUCTION[lang], categoryHeader: L.catHeader,
    left: { kind: "table", title: L.tableTitle, header: L.tableHeader },
    right: { kind: "line", title: L.lineTitle, header: L.lineHeader, suffix: "%" },
    labels: L.labels, keyIdea: KEY[lang],
  };
}

function newLine(lang: Di011Lang, L: Lex, c: Calc, i: number): string {
  const body = `${fmt(c.b[i]!)} × ${100 + c.ch[i]!}/100 = ${fmt(c.n[i]!)}`;
  if (lang === "en") return `${L.labels[i]}: 2025 value = ${body} (change ${fmtSigned(c.ch[i]!)}%).`;
  if (lang === "hi") return `${L.labels[i]}: 2025 का मान = ${body} (बदलाव ${fmtSigned(c.ch[i]!)}%)`;
  return `${L.labels[i]}: 2025 ਦਾ ਮੁੱਲ = ${body} (ਤਬਦੀਲੀ ${fmtSigned(c.ch[i]!)}%)`;
}
const kitna = (L: Lex) => (L.g === "m" ? "कितना" : "कितनी");
const tha = (L: Lex) => (L.g === "m" ? "था" : "थी");
const kinna = (L: Lex) => (L.g === "m" ? "ਕਿੰਨਾ" : "ਕਿੰਨੀ");
const enUnit = (L: Lex) => `(in ${L.unit})`;
const hiUnit = (L: Lex) => (L.unit.endsWith("में") ? `(${L.unit})` : `(${L.unit} में)`);
const paUnit = (L: Lex) => (L.unit.endsWith("ਵਿੱਚ") ? `(${L.unit})` : `(${L.unit} ਵਿੱਚ)`);

const POOLS = {
  Easy: ["LT_BASE_GAP", "LT_CHANGE_AMOUNT"],
  Medium: ["LT_NEW_VALUE", "LT_NEW_SUM", "LT_NEW_GAP", "LT_HIGHEST_NEW"],
  Hard: ["LT_NEW_RATIO", "LT_PAIR_PERCENT_CHANGE", "LT_NEW_AVERAGE"],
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
    case "LT_BASE_GAP": {
      const found = pairsWhere(idx, (a, b) => c.b[a]! > c.b[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.b[A]! - c.b[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(Math.abs(c.n[A]! - c.n[B]!)), num(c.b[A]! + c.b[B]!), num(ans + 20)],
        text: texts((lang, L) => ({
          en: { stem: `In 2024, by how much was ${L.nom(A)} more than ${L.nom(B)} ${enUnit(L)}?`, steps: [`From the table (2024): ${L.labels[A]} = ${fmt(c.b[A]!)}, ${L.labels[B]} = ${fmt(c.b[B]!)}.`, `Difference = ${fmt(c.b[A]!)} − ${fmt(c.b[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `2024 में ${L.nom(A)}, ${L.obl(B)} से ${kitna(L)} अधिक ${tha(L)} ${hiUnit(L)}?`, steps: [`तालिका से (2024): ${L.labels[A]} = ${fmt(c.b[A]!)}, ${L.labels[B]} = ${fmt(c.b[B]!)}`, `अंतर = ${fmt(c.b[A]!)} − ${fmt(c.b[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `2024 ਵਿੱਚ ${L.nom(A)}, ${L.obl(B)} ਨਾਲੋਂ ${kinna(L)} ਵੱਧ ਸੀ ${paUnit(L)}?`, steps: [`ਸਾਰਣੀ ਤੋਂ (2024): ${L.labels[A]} = ${fmt(c.b[A]!)}, ${L.labels[B]} = ${fmt(c.b[B]!)}`, `ਅੰਤਰ = ${fmt(c.b[A]!)} − ${fmt(c.b[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "LT_CHANGE_AMOUNT": {
      const A = idx[0]!;
      const rise = c.ch[A]! > 0;
      const ans = Math.abs(c.n[A]! - c.b[A]!);
      return {
        kind, refs: [A], answer: num(ans), traps: [num(c.n[A]!), num(Math.abs(c.ch[A]!)), num((c.b[A]! * Math.abs(c.ch[A]!)) / (100 + c.ch[A]!))],
        text: texts((lang, L) => ({
          en: { stem: `By how much did ${L.nom(A)} ${rise ? "rise" : "fall"} from 2024 to 2025 ${enUnit(L)}?`, steps: [`2024 value (table) = ${fmt(c.b[A]!)}; change (line graph) = ${fmtSigned(c.ch[A]!)}%.`, `${rise ? "Rise" : "Fall"} = ${fmt(c.b[A]!)} × ${Math.abs(c.ch[A]!)}/100 = ${fmt(ans)}.`] },
          hi: { stem: `2024 से 2025 के बीच ${L.obl(A)} में कितनी ${rise ? "वृद्धि" : "कमी"} हुई ${hiUnit(L)}?`, steps: [`2024 का मान (तालिका) = ${fmt(c.b[A]!)}; बदलाव (रेखा ग्राफ) = ${fmtSigned(c.ch[A]!)}%`, `${rise ? "वृद्धि" : "कमी"} = ${fmt(c.b[A]!)} × ${Math.abs(c.ch[A]!)}/100 = ${fmt(ans)}`] },
          pa: { stem: `2024 ਤੋਂ 2025 ਦੇ ਵਿਚਕਾਰ ${L.obl(A)} ਵਿੱਚ ${rise ? "ਕਿੰਨਾ ਵਾਧਾ ਹੋਇਆ" : "ਕਿੰਨੀ ਕਮੀ ਹੋਈ"} ${paUnit(L)}?`, steps: [`2024 ਦਾ ਮੁੱਲ (ਸਾਰਣੀ) = ${fmt(c.b[A]!)}; ਤਬਦੀਲੀ (ਰੇਖਾ ਗ੍ਰਾਫ਼) = ${fmtSigned(c.ch[A]!)}%`, `${rise ? "ਵਾਧਾ" : "ਕਮੀ"} = ${fmt(c.b[A]!)} × ${Math.abs(c.ch[A]!)}/100 = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "LT_NEW_VALUE": {
      const A = idx[0]!;
      const wrongSign = (c.b[A]! * (100 - c.ch[A]!)) / 100;
      return {
        kind, refs: [A], answer: num(c.n[A]!), traps: [num(wrongSign), num(c.b[A]!), num(Math.abs(c.n[A]! - c.b[A]!)), num(c.b[A]! + c.ch[A]!)],
        text: texts((lang, L) => ({
          en: { stem: `What was ${L.nom(A)} in 2025 ${enUnit(L)}?`, steps: [`2024 value (table) = ${fmt(c.b[A]!)}; change (line graph) = ${fmtSigned(c.ch[A]!)}%.`, newLine(lang, L, c, A)] },
          hi: { stem: `2025 में ${L.nom(A)} ${kitna(L)} ${tha(L)} ${hiUnit(L)}?`, steps: [`2024 का मान (तालिका) = ${fmt(c.b[A]!)}; बदलाव (रेखा ग्राफ) = ${fmtSigned(c.ch[A]!)}%`, newLine(lang, L, c, A)] },
          pa: { stem: `2025 ਵਿੱਚ ${L.nom(A)} ${kinna(L)} ਸੀ ${paUnit(L)}?`, steps: [`2024 ਦਾ ਮੁੱਲ (ਸਾਰਣੀ) = ${fmt(c.b[A]!)}; ਤਬਦੀਲੀ (ਰੇਖਾ ਗ੍ਰਾਫ਼) = ${fmtSigned(c.ch[A]!)}%`, newLine(lang, L, c, A)] },
        })[lang], ctx),
      };
    }
    case "LT_NEW_SUM": {
      const [A, B] = [idx[0]!, idx[1]!];
      const ans = c.n[A]! + c.n[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.b[A]! + c.b[B]!), num(((c.b[A]! + c.b[B]!) * (200 + c.ch[A]! + c.ch[B]!)) / 200), num(ans + 20)],
        text: texts((lang, L) => ({
          en: { stem: `What was the total of ${L.nom(A)} and ${L.nom(B)} in 2025 ${enUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `Total = ${fmt(c.n[A]!)} + ${fmt(c.n[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `2025 में ${L.obl(A)} और ${L.obl(B)} का योग कितना था ${hiUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `योग = ${fmt(c.n[A]!)} + ${fmt(c.n[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `2025 ਵਿੱਚ ${L.obl(A)} ਅਤੇ ${L.obl(B)} ਦਾ ਜੋੜ ਕਿੰਨਾ ਸੀ ${paUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `ਜੋੜ = ${fmt(c.n[A]!)} + ${fmt(c.n[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "LT_NEW_GAP": {
      const found = pairsWhere(idx, (a, b) => c.n[a]! > c.n[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.n[A]! - c.n[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(Math.abs(c.b[A]! - c.b[B]!)), num(Math.abs(c.ch[A]! - c.ch[B]!)), num(c.n[A]! + c.n[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `In 2025, by how much was ${L.nom(A)} more than ${L.nom(B)} ${enUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `Difference = ${fmt(c.n[A]!)} − ${fmt(c.n[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `2025 में ${L.nom(A)}, ${L.obl(B)} से ${kitna(L)} अधिक ${tha(L)} ${hiUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `अंतर = ${fmt(c.n[A]!)} − ${fmt(c.n[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `2025 ਵਿੱਚ ${L.nom(A)}, ${L.obl(B)} ਨਾਲੋਂ ${kinna(L)} ਵੱਧ ਸੀ ${paUnit(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `ਅੰਤਰ = ${fmt(c.n[A]!)} − ${fmt(c.n[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "LT_HIGHEST_NEW": {
      const max = Math.max(...c.n);
      if (c.n.filter((v) => v === max).length !== 1) return null;
      const A = c.n.indexOf(max);
      const byBase = c.b.indexOf(Math.max(...c.b)), byChange = c.ch.indexOf(Math.max(...c.ch));
      return {
        kind, refs: [A], answer: label(A), traps: [label(byBase), label(byChange)],
        text: texts((lang, L) => {
          const list = L.labels.map((n, i) => `${n} ${fmt(c.n[i]!)}`).join(", ");
          return ({
            en: { stem: `${L.highest}?`, steps: [`Work out every 2025 value: 2024 value × (100 + change) ÷ 100.`, `${list}.`, `The highest is ${fmt(max)}, for ${L.labels[A]}.`] },
            hi: { stem: `${L.highest}?`, steps: [`हर एक का 2025 का मान निकालें: 2024 का मान × (100 + बदलाव) ÷ 100`, list, `सबसे अधिक ${fmt(max)} है, ${L.labels[A]} का।`] },
            pa: { stem: `${L.highest}?`, steps: [`ਹਰ ਇੱਕ ਦਾ 2025 ਦਾ ਮੁੱਲ ਕੱਢੋ: 2024 ਦਾ ਮੁੱਲ × (100 + ਤਬਦੀਲੀ) ÷ 100`, list, `ਸਭ ਤੋਂ ਵੱਧ ${fmt(max)} ਹੈ, ${L.labels[A]} ਦਾ।`] },
          })[lang];
        }, ctx),
      };
    }
    case "LT_NEW_RATIO": {
      const found = pairsWhere(idx, (a, b) => c.n[a] !== c.n[b]);
      if (!found) return null;
      const [A, B] = found;
      const [ra, rb] = simplify(c.n[A]!, c.n[B]!);
      return {
        kind, refs: [A, B], answer: ratioOf(c.n[A]!, c.n[B]!), traps: [ratioOf(c.n[B]!, c.n[A]!), ratioOf(c.b[A]!, c.b[B]!), ratioOf(100 + c.ch[A]!, 100 + c.ch[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `In 2025, what was the ratio of ${L.nom(A)} to ${L.nom(B)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `Ratio = ${fmt(c.n[A]!)} : ${fmt(c.n[B]!)} = ${ra} : ${rb}.`] },
          hi: { stem: `2025 में ${L.obl(A)} और ${L.obl(B)} का अनुपात क्या था?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `अनुपात = ${fmt(c.n[A]!)} : ${fmt(c.n[B]!)} = ${ra} : ${rb}`] },
          pa: { stem: `2025 ਵਿੱਚ ${L.obl(A)} ਅਤੇ ${L.obl(B)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਸੀ?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `ਅਨੁਪਾਤ = ${fmt(c.n[A]!)} : ${fmt(c.n[B]!)} = ${ra} : ${rb}`] },
        })[lang], ctx),
      };
    }
    case "LT_PAIR_PERCENT_CHANGE": {
      const found = pairsWhere(idx, (a, b) => c.n[a]! > c.n[b]! && isWhole(((c.n[a]! - c.n[b]!) / c.n[b]!) * 100));
      if (!found) return null;
      const [A, B] = found;
      const d = c.n[A]! - c.n[B]!;
      const ans = (d / c.n[B]!) * 100;
      return {
        kind, refs: [A, B], answer: num(ans, "%"), traps: [num((d / c.n[A]!) * 100, "%"), num(Math.abs(c.ch[A]! - c.ch[B]!), "%"), num((c.n[A]! / c.n[B]!) * 100, "%")],
        text: texts((lang, L) => ({
          en: { stem: `In 2025, ${L.nom(A)} was what percent more than ${L.nom(B)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `Percent more = ${fmt(d)} ÷ ${fmt(c.n[B]!)} × 100 = ${fmt(ans)}%.`] },
          hi: { stem: `2025 में ${L.nom(A)}, ${L.obl(B)} से कितने प्रतिशत अधिक ${tha(L)}?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `प्रतिशत अधिक = ${fmt(d)} ÷ ${fmt(c.n[B]!)} × 100 = ${fmt(ans)}%`] },
          pa: { stem: `2025 ਵਿੱਚ ${L.nom(A)}, ${L.obl(B)} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`, steps: [newLine(lang, L, c, A), newLine(lang, L, c, B), `ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ = ${fmt(d)} ÷ ${fmt(c.n[B]!)} × 100 = ${fmt(ans)}%`] },
        })[lang], ctx),
      };
    }
    case "LT_NEW_AVERAGE": {
      const sum = c.n.reduce((a, b) => a + b, 0);
      const ans = sum / 5;
      return {
        kind, refs: [0, 1, 2, 3, 4], answer: num(ans), traps: [num(c.b.reduce((a, b) => a + b, 0) / 5), num(sum), num(ans + 10)],
        text: texts((lang, L) => {
          const list = c.n.map((v) => fmt(v)).join(" + ");
          const each = L.labels.map((n, i) => `${n} ${fmt(c.n[i]!)}`).join(", ");
          return ({
            en: { stem: `${L.average} ${enUnit(L)}?`, steps: [`2025 value = 2024 value × (100 + change) ÷ 100 for each one.`, `${each}.`, `Average = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}.`] },
            hi: { stem: `${L.average} ${hiUnit(L)}?`, steps: [`हर एक का 2025 का मान = 2024 का मान × (100 + बदलाव) ÷ 100`, each, `औसत = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}`] },
            pa: { stem: `${L.average} ${paUnit(L)}?`, steps: [`ਹਰ ਇੱਕ ਦਾ 2025 ਦਾ ਮੁੱਲ = 2024 ਦਾ ਮੁੱਲ × (100 + ਤਬਦੀਲੀ) ÷ 100`, each, `ਔਸਤ = (${list}) ÷ 5 = ${fmt(sum)} ÷ 5 = ${fmt(ans)}`] },
          })[lang];
        }, ctx),
      };
    }
    default:
      return null;
  }
}

export const LINE_TABLE_MODULE: PairModule<Ctx> = {
  pairKind: "LINE_TABLE",
  contexts: CONTEXTS,
  contextId: (ctx) => ctx.id,
  fields: { left: "a", right: "b" },
  makeData,
  stimulusText,
  pools: POOLS,
  build,
};
