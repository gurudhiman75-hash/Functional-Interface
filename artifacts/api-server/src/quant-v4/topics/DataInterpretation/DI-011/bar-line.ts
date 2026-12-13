/**
 * BAR_LINE: the bar chart gives a yearly total; the line graph gives the
 * percentage of that total with some property (passed, defective, approved).
 * The derived count = bar × line ÷ 100 needs both displays.
 */
import type { Di011Lang, Di011TaskKind } from "./types";
import { fmt, int, isWhole, label, num, ratioOf, shuffle, simplify, type BuiltTask, type LangText, type PairData, type PairModule, type Rng, type StimulusText } from "./common";

type Lex = Readonly<{
  title: string; barTitle: string; barHeader: string; lineTitle: string; lineHeader: string; catHeader: string;
  /** English: plural phrases; Hindi/Punjabi: oblique plural. */
  base: string; derived: string; comp: string;
  /** Hindi/Punjabi nominative plural; English repeats. */
  baseNom: string; derivedNom: string; compNom: string;
  pct: string;
}>;
type Ctx = Readonly<{ id: string; barStep: number; barMin: number; barMax: number; pcts: readonly number[]; lex: Readonly<Record<Di011Lang, Lex>> }>;

const YEARS = ["2021", "2022", "2023", "2024", "2025"];
const inYear: Record<Di011Lang, (y: string) => string> = { en: (y) => `in ${y}`, hi: (y) => `${y} में`, pa: (y) => `${y} ਵਿੱਚ` };

const INSTRUCTION: Record<Di011Lang, string> = {
  en: "Study the bar chart and the line graph carefully and answer the questions that follow.",
  hi: "नीचे दिए गए बार ग्राफ और रेखा ग्राफ का ध्यानपूर्वक अध्ययन करें और प्रश्नों के उत्तर दें।",
  pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਬਾਰ ਗ੍ਰਾਫ਼ ਅਤੇ ਰੇਖਾ ਗ੍ਰਾਫ਼ ਦਾ ਧਿਆਨ ਨਾਲ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

const CONTEXTS: readonly Ctx[] = [
  {
    id: "exam-pass-percentage", barStep: 200, barMin: 1200, barMax: 4000, pcts: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90],
    lex: {
      en: { title: "Students who appeared in a state-level exam and the pass percentage", barTitle: "Number of students who appeared", barHeader: "Students", lineTitle: "Pass percentage", lineHeader: "Pass %", catHeader: "Year", base: "students who appeared", derived: "students who passed", comp: "students who failed", baseNom: "students who appeared", derivedNom: "students who passed", compNom: "students who failed", pct: "pass percentage" },
      hi: { title: "राज्य स्तरीय परीक्षा में बैठे विद्यार्थी और उत्तीर्ण प्रतिशत", barTitle: "परीक्षा में बैठे विद्यार्थियों की संख्या", barHeader: "विद्यार्थी", lineTitle: "उत्तीर्ण प्रतिशत", lineHeader: "उत्तीर्ण %", catHeader: "वर्ष", base: "परीक्षा में बैठे विद्यार्थियों", derived: "उत्तीर्ण विद्यार्थियों", comp: "अनुत्तीर्ण विद्यार्थियों", baseNom: "परीक्षा में बैठे विद्यार्थी", derivedNom: "उत्तीर्ण विद्यार्थी", compNom: "अनुत्तीर्ण विद्यार्थी", pct: "उत्तीर्ण प्रतिशत" },
      pa: { title: "ਰਾਜ ਪੱਧਰੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਵਿਦਿਆਰਥੀ ਅਤੇ ਪਾਸ ਪ੍ਰਤੀਸ਼ਤ", barTitle: "ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ", barHeader: "ਵਿਦਿਆਰਥੀ", lineTitle: "ਪਾਸ ਪ੍ਰਤੀਸ਼ਤ", lineHeader: "ਪਾਸ %", catHeader: "ਸਾਲ", base: "ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਵਿਦਿਆਰਥੀਆਂ", derived: "ਪਾਸ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ", comp: "ਫ਼ੇਲ੍ਹ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ", baseNom: "ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਵਿਦਿਆਰਥੀ", derivedNom: "ਪਾਸ ਹੋਏ ਵਿਦਿਆਰਥੀ", compNom: "ਫ਼ੇਲ੍ਹ ਹੋਏ ਵਿਦਿਆਰਥੀ", pct: "ਪਾਸ ਪ੍ਰਤੀਸ਼ਤ" },
    },
  },
  {
    id: "factory-defective-units", barStep: 500, barMin: 3000, barMax: 9000, pcts: [2, 4, 5, 6, 8, 10, 12],
    lex: {
      en: { title: "Units produced by a factory and the share of defective units", barTitle: "Number of units produced", barHeader: "Units", lineTitle: "Defective units (% of units produced)", lineHeader: "Defective %", catHeader: "Year", base: "units produced", derived: "defective units", comp: "non-defective units", baseNom: "units produced", derivedNom: "defective units", compNom: "non-defective units", pct: "percentage of defective units" },
      hi: { title: "एक कारखाने में उत्पादित इकाइयाँ और दोषपूर्ण इकाइयों का प्रतिशत", barTitle: "उत्पादित इकाइयों की संख्या", barHeader: "इकाइयाँ", lineTitle: "दोषपूर्ण इकाइयाँ (उत्पादन का %)", lineHeader: "दोषपूर्ण %", catHeader: "वर्ष", base: "उत्पादित इकाइयों", derived: "दोषपूर्ण इकाइयों", comp: "सही इकाइयों", baseNom: "उत्पादित इकाइयाँ", derivedNom: "दोषपूर्ण इकाइयाँ", compNom: "सही इकाइयाँ", pct: "दोषपूर्ण इकाइयों का प्रतिशत" },
      pa: { title: "ਇੱਕ ਕਾਰਖਾਨੇ ਵਿੱਚ ਬਣੀਆਂ ਇਕਾਈਆਂ ਅਤੇ ਨੁਕਸਦਾਰ ਇਕਾਈਆਂ ਦਾ ਪ੍ਰਤੀਸ਼ਤ", barTitle: "ਬਣੀਆਂ ਇਕਾਈਆਂ ਦੀ ਗਿਣਤੀ", barHeader: "ਇਕਾਈਆਂ", lineTitle: "ਨੁਕਸਦਾਰ ਇਕਾਈਆਂ (ਉਤਪਾਦਨ ਦਾ %)", lineHeader: "ਨੁਕਸਦਾਰ %", catHeader: "ਸਾਲ", base: "ਬਣੀਆਂ ਇਕਾਈਆਂ", derived: "ਨੁਕਸਦਾਰ ਇਕਾਈਆਂ", comp: "ਠੀਕ ਇਕਾਈਆਂ", baseNom: "ਬਣੀਆਂ ਇਕਾਈਆਂ", derivedNom: "ਨੁਕਸਦਾਰ ਇਕਾਈਆਂ", compNom: "ਠੀਕ ਇਕਾਈਆਂ", pct: "ਨੁਕਸਦਾਰ ਇਕਾਈਆਂ ਦਾ ਪ੍ਰਤੀਸ਼ਤ" },
    },
  },
  {
    id: "bank-approval-rate", barStep: 200, barMin: 1000, barMax: 3600, pcts: [50, 55, 60, 65, 70, 75, 80, 85, 90],
    lex: {
      en: { title: "Loan applications received by a bank and the approval rate", barTitle: "Number of applications received", barHeader: "Applications", lineTitle: "Applications approved (%)", lineHeader: "Approved %", catHeader: "Year", base: "applications received", derived: "applications approved", comp: "applications rejected", baseNom: "applications received", derivedNom: "applications approved", compNom: "applications rejected", pct: "approval percentage" },
      hi: { title: "एक बैंक को मिले ऋण आवेदन और स्वीकृति दर", barTitle: "प्राप्त आवेदनों की संख्या", barHeader: "आवेदन", lineTitle: "स्वीकृत आवेदन (%)", lineHeader: "स्वीकृत %", catHeader: "वर्ष", base: "प्राप्त आवेदनों", derived: "स्वीकृत आवेदनों", comp: "अस्वीकृत आवेदनों", baseNom: "प्राप्त आवेदन", derivedNom: "स्वीकृत आवेदन", compNom: "अस्वीकृत आवेदन", pct: "स्वीकृति प्रतिशत" },
      pa: { title: "ਇੱਕ ਬੈਂਕ ਨੂੰ ਮਿਲੀਆਂ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰੀ ਦਰ", barTitle: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਦੀ ਗਿਣਤੀ", barHeader: "ਅਰਜ਼ੀਆਂ", lineTitle: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ (%)", lineHeader: "ਮਨਜ਼ੂਰ %", catHeader: "ਸਾਲ", base: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", derived: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", comp: "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", baseNom: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", derivedNom: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", compNom: "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", pct: "ਮਨਜ਼ੂਰੀ ਪ੍ਰਤੀਸ਼ਤ" },
    },
  },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function makeData(rng: Rng, ctx: Ctx): PairData {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const steps = (ctx.barMax - ctx.barMin) / ctx.barStep;
    const rows = YEARS.map((year) => ({ category: year, a: ctx.barMin + int(rng, 0, steps) * ctx.barStep, b: ctx.pcts[int(rng, 0, ctx.pcts.length - 1)]! }));
    const bars = new Set(rows.map((r) => r.a)).size, pcts = new Set(rows.map((r) => r.b)).size;
    if (bars >= 4 && pcts >= 4) return { rows };
  }
  throw new Error("DI-011 BAR_LINE could not build data");
}

type Calc = Readonly<{ a: number[]; p: number[]; d: number[]; f: number[] }>;
function calc(data: PairData): Calc {
  const a = data.rows.map((r) => r.a), p = data.rows.map((r) => r.b);
  const d = a.map((v, i) => (v * p[i]!) / 100);
  return { a, p, d, f: a.map((v, i) => v - d[i]!) };
}

function stimulusText(ctx: Ctx, _data: PairData, lang: Di011Lang): StimulusText {
  const L = ctx.lex[lang];
  const keyIdea = {
    en: `${cap(L.derivedNom)} in a year = ${L.baseNom} (bar chart) × ${L.pct} (line graph) ÷ 100.`,
    hi: `किसी वर्ष में ${L.derivedNom} = ${L.baseNom} (बार ग्राफ) × ${L.pct} (रेखा ग्राफ) ÷ 100।`,
    pa: `ਕਿਸੇ ਸਾਲ ਵਿੱਚ ${L.derivedNom} = ${L.baseNom} (ਬਾਰ ਗ੍ਰਾਫ਼) × ${L.pct} (ਰੇਖਾ ਗ੍ਰਾਫ਼) ÷ 100।`,
  }[lang];
  return {
    title: L.title, instruction: INSTRUCTION[lang], categoryHeader: L.catHeader,
    left: { kind: "bar", title: L.barTitle, header: L.barHeader },
    right: { kind: "line", title: L.lineTitle, header: L.lineHeader, suffix: "%" },
    labels: YEARS, keyIdea,
  };
}

function derivedLine(lang: Di011Lang, L: Lex, c: Calc, i: number, which: "d" | "f" = "d"): string {
  const y = YEARS[i]!;
  const pct = which === "d" ? c.p[i]! : 100 - c.p[i]!;
  const value = which === "d" ? c.d[i]! : c.f[i]!;
  const body = `${fmt(c.a[i]!)} × ${pct}/100 = ${fmt(value)}`;
  const name = which === "d" ? L.derivedNom : L.compNom;
  if (lang === "en") return `${cap(name)} in ${y} = ${body}.`;
  if (lang === "hi") return `${y} में ${name} = ${body}`;
  return `${y} ਵਿੱਚ ${name} = ${body}`;
}
function readLine(lang: Di011Lang, L: Lex, c: Calc, i: number): string {
  const y = YEARS[i]!;
  if (lang === "en") return `In ${y}: ${L.baseNom} = ${fmt(c.a[i]!)} (bar chart), ${L.pct} = ${c.p[i]}% (line graph).`;
  if (lang === "hi") return `${y} में: ${L.baseNom} = ${fmt(c.a[i]!)} (बार ग्राफ), ${L.pct} = ${c.p[i]}% (रेखा ग्राफ)`;
  return `${y} ਵਿੱਚ: ${L.baseNom} = ${fmt(c.a[i]!)} (ਬਾਰ ਗ੍ਰਾਫ਼), ${L.pct} = ${c.p[i]}% (ਰੇਖਾ ਗ੍ਰਾਫ਼)`;
}

const POOLS = {
  Easy: ["BL_TOTAL_GAP", "BL_PERCENT_POINT_GAP"],
  Medium: ["BL_DERIVED_COUNT", "BL_COMPLEMENT_COUNT", "BL_DERIVED_SUM", "BL_HIGHEST_DERIVED"],
  Hard: ["BL_DERIVED_RATIO", "BL_DERIVED_PERCENT_CHANGE", "BL_DERIVED_AVERAGE"],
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
  const Y = YEARS;
  switch (kind) {
    case "BL_TOTAL_GAP": {
      const found = pairsWhere(idx, (a, b) => c.a[a]! > c.a[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.a[A]! - c.a[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.a[A]! + c.a[B]!), num(Math.abs(c.d[A]! - c.d[B]!)), num(ans + ctx.barStep)],
        text: texts((lang, L) => ({
          en: { stem: `By how much did the number of ${L.base} in ${Y[A]} exceed the number in ${Y[B]}?`, steps: [`From the bar chart: ${Y[A]} = ${fmt(c.a[A]!)}, ${Y[B]} = ${fmt(c.a[B]!)}.`, `Difference = ${fmt(c.a[A]!)} − ${fmt(c.a[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `${Y[A]} में ${L.base} की संख्या ${Y[B]} की तुलना में कितनी अधिक थी?`, steps: [`बार ग्राफ से: ${Y[A]} = ${fmt(c.a[A]!)}, ${Y[B]} = ${fmt(c.a[B]!)}`, `अंतर = ${fmt(c.a[A]!)} − ${fmt(c.a[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `${Y[A]} ਵਿੱਚ ${L.base} ਦੀ ਗਿਣਤੀ ${Y[B]} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਸੀ?`, steps: [`ਬਾਰ ਗ੍ਰਾਫ਼ ਤੋਂ: ${Y[A]} = ${fmt(c.a[A]!)}, ${Y[B]} = ${fmt(c.a[B]!)}`, `ਅੰਤਰ = ${fmt(c.a[A]!)} − ${fmt(c.a[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "BL_PERCENT_POINT_GAP": {
      const found = pairsWhere(idx, (a, b) => c.p[a]! > c.p[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.p[A]! - c.p[B]!;
      const relative = (ans / c.p[B]!) * 100;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.p[A]! + c.p[B]!), ...(isWhole(relative) ? [num(relative)] : []), num(ans + 5), num(Math.max(1, ans - 5))],
        text: texts((lang, L) => ({
          en: { stem: `By how many percentage points was the ${L.pct} in ${Y[A]} higher than in ${Y[B]}?`, steps: [`From the line graph: ${Y[A]} = ${c.p[A]}%, ${Y[B]} = ${c.p[B]}%.`, `Gap = ${c.p[A]} − ${c.p[B]} = ${fmt(ans)} percentage points.`] },
          hi: { stem: `${Y[A]} में ${L.pct}, ${Y[B]} की तुलना में कितने प्रतिशत अंक अधिक था?`, steps: [`रेखा ग्राफ से: ${Y[A]} = ${c.p[A]}%, ${Y[B]} = ${c.p[B]}%`, `अंतर = ${c.p[A]} − ${c.p[B]} = ${fmt(ans)} प्रतिशत अंक`] },
          pa: { stem: `${Y[A]} ਵਿੱਚ ${L.pct}, ${Y[B]} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਵੱਧ ਸੀ?`, steps: [`ਰੇਖਾ ਗ੍ਰਾਫ਼ ਤੋਂ: ${Y[A]} = ${c.p[A]}%, ${Y[B]} = ${c.p[B]}%`, `ਅੰਤਰ = ${c.p[A]} − ${c.p[B]} = ${fmt(ans)} ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ`] },
        })[lang], ctx),
      };
    }
    case "BL_DERIVED_COUNT": {
      const A = idx[0]!;
      return {
        kind, refs: [A], answer: num(c.d[A]!), traps: [num(c.f[A]!), num(c.a[A]!), num((c.a[A]! * (c.p[A]! + 5)) / 100)],
        text: texts((lang, L) => ({
          en: { stem: `What was the number of ${L.derived} in ${Y[A]}?`, steps: [readLine(lang, L, c, A), derivedLine(lang, L, c, A)] },
          hi: { stem: `${Y[A]} में ${L.derived} की संख्या कितनी थी?`, steps: [readLine(lang, L, c, A), derivedLine(lang, L, c, A)] },
          pa: { stem: `${Y[A]} ਵਿੱਚ ${L.derived} ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`, steps: [readLine(lang, L, c, A), derivedLine(lang, L, c, A)] },
        })[lang], ctx),
      };
    }
    case "BL_COMPLEMENT_COUNT": {
      const A = idx[0]!;
      const rest: Record<Di011Lang, string> = {
        en: `The rest are ${L_rest(ctx, "en")}: 100 − ${c.p[A]} = ${100 - c.p[A]!}%.`,
        hi: `बाकी ${ctx.lex.hi.compNom} हैं: 100 − ${c.p[A]} = ${100 - c.p[A]!}%`,
        pa: `ਬਾਕੀ ${ctx.lex.pa.compNom} ਹਨ: 100 − ${c.p[A]} = ${100 - c.p[A]!}%`,
      };
      return {
        kind, refs: [A], answer: num(c.f[A]!), traps: [num(c.d[A]!), num(c.a[A]!), num(c.a[A]! - c.p[A]!)],
        text: texts((lang, L) => ({
          en: { stem: `What was the number of ${L.comp} in ${Y[A]}?`, steps: [readLine(lang, L, c, A), rest.en, derivedLine(lang, L, c, A, "f")] },
          hi: { stem: `${Y[A]} में ${L.comp} की संख्या कितनी थी?`, steps: [readLine(lang, L, c, A), rest.hi, derivedLine(lang, L, c, A, "f")] },
          pa: { stem: `${Y[A]} ਵਿੱਚ ${L.comp} ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`, steps: [readLine(lang, L, c, A), rest.pa, derivedLine(lang, L, c, A, "f")] },
        })[lang], ctx),
      };
    }
    case "BL_DERIVED_SUM": {
      const [A, B] = [idx[0]!, idx[1]!];
      const ans = c.d[A]! + c.d[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.f[A]! + c.f[B]!), num(c.a[A]! + c.a[B]!), num(((c.a[A]! + c.a[B]!) * (c.p[A]! + c.p[B]!)) / 200)],
        text: texts((lang, L) => ({
          en: { stem: `What was the total number of ${L.derived} in ${Y[A]} and ${Y[B]} together?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `Total = ${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `${Y[A]} और ${Y[B]} को मिलाकर ${L.derived} की कुल संख्या कितनी थी?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `कुल = ${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `${Y[A]} ਅਤੇ ${Y[B]} ਨੂੰ ਮਿਲਾ ਕੇ ${L.derived} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `ਕੁੱਲ = ${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "BL_HIGHEST_DERIVED": {
      const max = Math.max(...c.d);
      if (c.d.filter((v) => v === max).length !== 1) return null;
      const A = c.d.indexOf(max);
      const byBar = c.a.indexOf(Math.max(...c.a)), byPct = c.p.indexOf(Math.max(...c.p));
      const list = c.d.map((v, i) => `${Y[i]} ${fmt(v)}`).join(", ");
      return {
        kind, refs: [A], answer: label(A), traps: [label(byBar), label(byPct)],
        text: texts((lang, L) => ({
          en: { stem: `In which year was the number of ${L.derived} the highest?`, steps: [`${cap(L.derivedNom)} each year = bar value × line value ÷ 100.`, `${list}.`, `The highest is ${fmt(max)}, in ${Y[A]}.`] },
          hi: { stem: `किस वर्ष ${L.derived} की संख्या सबसे अधिक थी?`, steps: [`हर वर्ष ${L.derivedNom} = बार ग्राफ का मान × रेखा ग्राफ का मान ÷ 100`, list, `सबसे अधिक ${fmt(max)}, वर्ष ${Y[A]} में।`] },
          pa: { stem: `ਕਿਸ ਸਾਲ ${L.derived} ਦੀ ਗਿਣਤੀ ਸਭ ਤੋਂ ਵੱਧ ਸੀ?`, steps: [`ਹਰ ਸਾਲ ${L.derivedNom} = ਬਾਰ ਗ੍ਰਾਫ਼ ਦਾ ਮੁੱਲ × ਰੇਖਾ ਗ੍ਰਾਫ਼ ਦਾ ਮੁੱਲ ÷ 100`, list, `ਸਭ ਤੋਂ ਵੱਧ ${fmt(max)}, ਸਾਲ ${Y[A]} ਵਿੱਚ।`] },
        })[lang], ctx),
      };
    }
    case "BL_DERIVED_RATIO": {
      const found = pairsWhere(idx, (a, b) => c.d[a] !== c.d[b]);
      if (!found) return null;
      const [A, B] = found;
      const [ra, rb] = simplify(c.d[A]!, c.d[B]!);
      return {
        kind, refs: [A, B], answer: ratioOf(c.d[A]!, c.d[B]!), traps: [ratioOf(c.d[B]!, c.d[A]!), ratioOf(c.a[A]!, c.a[B]!), ratioOf(c.p[A]!, c.p[B]!), ratioOf(c.f[A]!, c.f[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `What is the ratio of the number of ${L.derived} in ${Y[A]} to that in ${Y[B]}?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `Ratio = ${fmt(c.d[A]!)} : ${fmt(c.d[B]!)} = ${ra} : ${rb}.`] },
          hi: { stem: `${Y[A]} और ${Y[B]} में ${L.derived} की संख्या का अनुपात क्या है?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `अनुपात = ${fmt(c.d[A]!)} : ${fmt(c.d[B]!)} = ${ra} : ${rb}`] },
          pa: { stem: `${Y[A]} ਅਤੇ ${Y[B]} ਵਿੱਚ ${L.derived} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `ਅਨੁਪਾਤ = ${fmt(c.d[A]!)} : ${fmt(c.d[B]!)} = ${ra} : ${rb}`] },
        })[lang], ctx),
      };
    }
    case "BL_DERIVED_PERCENT_CHANGE": {
      const found = pairsWhere(idx, (a, b) => a < b && c.d[a] !== c.d[b] && isWhole((Math.abs(c.d[b]! - c.d[a]!) / c.d[a]!) * 100));
      if (!found) return null;
      const [A, B] = found;
      const rise = c.d[B]! > c.d[A]!;
      const diff = Math.abs(c.d[B]! - c.d[A]!);
      const ans = (diff / c.d[A]!) * 100;
      return {
        kind, refs: [A, B], answer: num(ans, "%"), traps: [num((diff / c.d[B]!) * 100, "%"), num(Math.abs(c.p[B]! - c.p[A]!), "%"), num((Math.abs(c.a[B]! - c.a[A]!) / c.a[A]!) * 100, "%")],
        text: texts((lang, L) => ({
          en: { stem: `By what percent did the number of ${L.derived} ${rise ? "increase" : "decrease"} from ${Y[A]} to ${Y[B]}?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `Change = ${fmt(diff)}, measured against ${Y[A]}: ${fmt(diff)} ÷ ${fmt(c.d[A]!)} × 100 = ${fmt(ans)}%.`] },
          hi: { stem: `${Y[A]} से ${Y[B]} तक ${L.derived} की संख्या में कितने प्रतिशत की ${rise ? "वृद्धि" : "कमी"} हुई?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `बदलाव = ${fmt(diff)}, जिसे ${Y[A]} के आधार पर मापते हैं: ${fmt(diff)} ÷ ${fmt(c.d[A]!)} × 100 = ${fmt(ans)}%`] },
          pa: { stem: `${Y[A]} ਤੋਂ ${Y[B]} ਤੱਕ ${L.derived} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${rise ? "ਵਾਧਾ ਹੋਇਆ" : "ਕਮੀ ਹੋਈ"}?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), `ਤਬਦੀਲੀ = ${fmt(diff)}, ਜਿਸ ਨੂੰ ${Y[A]} ਦੇ ਆਧਾਰ ਤੇ ਮਾਪਦੇ ਹਾਂ: ${fmt(diff)} ÷ ${fmt(c.d[A]!)} × 100 = ${fmt(ans)}%`] },
        })[lang], ctx),
      };
    }
    case "BL_DERIVED_AVERAGE": {
      let triple: number[] | undefined;
      for (let i = 0; i < 5 && !triple; i += 1) for (let j = i + 1; j < 5 && !triple; j += 1) for (let k = j + 1; k < 5 && !triple; k += 1) {
        const t = shuffle(rng, [i, j, k]).sort((x, y) => x - y);
        if (isWhole((c.d[t[0]!]! + c.d[t[1]!]! + c.d[t[2]!]!) / 3) && rng() < 0.6) triple = t;
      }
      if (!triple) for (let i = 0; i < 5 && !triple; i += 1) for (let j = i + 1; j < 5 && !triple; j += 1) for (let k = j + 1; k < 5 && !triple; k += 1) if (isWhole((c.d[i]! + c.d[j]! + c.d[k]!) / 3)) triple = [i, j, k];
      if (!triple) return null;
      const [A, B, C] = triple as [number, number, number];
      const sum = c.d[A]! + c.d[B]! + c.d[C]!;
      const ans = sum / 3;
      const barAvg = ((c.a[A]! + c.a[B]! + c.a[C]!) / 3) * ((c.p[A]! + c.p[B]! + c.p[C]!) / 300);
      return {
        kind, refs: [A, B, C], answer: num(ans), traps: [num(sum), num((c.f[A]! + c.f[B]! + c.f[C]!) / 3), ...(isWhole(barAvg) && barAvg !== ans ? [num(barAvg)] : [])],
        text: texts((lang, L) => ({
          en: { stem: `What was the average number of ${L.derived} per year in ${Y[A]}, ${Y[B]} and ${Y[C]}?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), derivedLine(lang, L, c, C), `Average = (${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} + ${fmt(c.d[C]!)}) ÷ 3 = ${fmt(sum)} ÷ 3 = ${fmt(ans)}.`] },
          hi: { stem: `${Y[A]}, ${Y[B]} और ${Y[C]} में प्रति वर्ष ${L.derived} की औसत संख्या कितनी थी?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), derivedLine(lang, L, c, C), `औसत = (${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} + ${fmt(c.d[C]!)}) ÷ 3 = ${fmt(sum)} ÷ 3 = ${fmt(ans)}`] },
          pa: { stem: `${Y[A]}, ${Y[B]} ਅਤੇ ${Y[C]} ਵਿੱਚ ਪ੍ਰਤੀ ਸਾਲ ${L.derived} ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`, steps: [derivedLine(lang, L, c, A), derivedLine(lang, L, c, B), derivedLine(lang, L, c, C), `ਔਸਤ = (${fmt(c.d[A]!)} + ${fmt(c.d[B]!)} + ${fmt(c.d[C]!)}) ÷ 3 = ${fmt(sum)} ÷ 3 = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    default:
      return null;
  }
}
function L_rest(ctx: Ctx, lang: "en"): string { return ctx.lex[lang].compNom; }

export const BAR_LINE_MODULE: PairModule<Ctx> = {
  pairKind: "BAR_LINE",
  contexts: CONTEXTS,
  contextId: (ctx) => ctx.id,
  fields: { left: "a", right: "b" },
  makeData,
  stimulusText,
  pools: POOLS,
  build,
};
