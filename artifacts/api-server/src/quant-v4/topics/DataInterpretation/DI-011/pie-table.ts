/**
 * PIE_TABLE: the pie gives each category's percentage share of a printed total;
 * the table splits each category's number in a ratio (male : female, approved : rejected ...).
 * Every medium and hard question needs both displays.
 */
import type { Di011Lang, Di011TaskKind } from "./types";
import { choose, fmt, int, isWhole, label, num, ratioOf, shuffle, simplify, type BuiltTask, type LangText, type PairData, type PairModule, type Rng, type StimulusText } from "./common";

type Lex = Readonly<{
  title: string; note: (t: number) => string; catHeader: string;
  pieTitle: string; pieHeader: string; tableTitle: string; tableHeader: string;
  labels: readonly string[];
  /** Noun phrase for one category: "the Finance department", "वित्त विभाग". */
  of: (i: number) => string;
  /** English only: "in the Finance department". */
  place: (i: number) => string;
  catNoun: string; catPl: string;
  /** English: plural phrases. Hindi/Punjabi: oblique plural ("कर्मचारियों"). */
  whole: string; xs: string; ys: string;
  /** Hindi/Punjabi nominative plural ("कर्मचारी"); English repeats the plural. */
  wholeNom: string; xsNom: string; ysNom: string;
  X: string; Y: string;
  /** English "are"/"were"; Hindi/Punjabi "है"/"थी", "ਹੈ"/"ਸੀ". */
  pl: string; sg: string;
}>;
type Ctx = Readonly<{ id: string; totals: readonly number[]; ratios: readonly (readonly [number, number])[]; lex: Readonly<Record<Di011Lang, Lex>> }>;

const deptEn = ["HR", "Finance", "Marketing", "Production", "IT"];
const deptHi = ["मानव संसाधन", "वित्त", "विपणन", "उत्पादन", "सूचना प्रौद्योगिकी"];
const deptPa = ["ਮਨੁੱਖੀ ਸਰੋਤ", "ਵਿੱਤ", "ਮੰਡੀਕਰਨ", "ਉਤਪਾਦਨ", "ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ"];
const schoolEn = ["Adarsh", "Gyan Jyoti", "Saraswati", "Vivekanand", "Navyug"];
const schoolHi = ["आदर्श", "ज्ञान ज्योति", "सरस्वती", "विवेकानंद", "नवयुग"];
const schoolPa = ["ਆਦਰਸ਼", "ਗਿਆਨ ਜੋਤੀ", "ਸਰਸਵਤੀ", "ਵਿਵੇਕਾਨੰਦ", "ਨਵਯੁੱਗ"];
const cityEn = ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"];
const cityHi = ["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"];
const cityPa = ["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"];

const INSTRUCTION: Record<Di011Lang, string> = {
  en: "Study the pie chart and the table carefully and answer the questions that follow.",
  hi: "नीचे दिए गए पाई चार्ट और तालिका का ध्यानपूर्वक अध्ययन करें और प्रश्नों के उत्तर दें।",
  pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਪਾਈ ਚਾਰਟ ਅਤੇ ਸਾਰਣੀ ਦਾ ਧਿਆਨ ਨਾਲ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

const CONTEXTS: readonly Ctx[] = [
  {
    id: "company-employees",
    totals: [2400, 3600, 4800, 6000],
    ratios: [[3, 2], [2, 3], [5, 3], [3, 5], [7, 5], [5, 7], [4, 3], [3, 4], [1, 1], [5, 4], [4, 5], [2, 1], [1, 2]],
    lex: {
      en: { title: "Employees of a company, by department", note: (t) => `Total number of employees = ${fmt(t)}`, catHeader: "Department", pieTitle: "Percentage distribution of employees", pieHeader: "Share", tableTitle: "Ratio of male to female employees", tableHeader: "Male : Female", labels: deptEn, of: (i) => `the ${deptEn[i]} department`, place: (i) => `in the ${deptEn[i]} department`, catNoun: "department", catPl: "departments", whole: "employees", xs: "male employees", ys: "female employees", wholeNom: "employees", xsNom: "male employees", ysNom: "female employees", X: "Male", Y: "Female", pl: "are", sg: "is" },
      hi: { title: "एक कंपनी के कर्मचारी: विभाग के अनुसार", note: (t) => `कर्मचारियों की कुल संख्या = ${fmt(t)}`, catHeader: "विभाग", pieTitle: "कर्मचारियों का प्रतिशत वितरण", pieHeader: "हिस्सा", tableTitle: "पुरुष और महिला कर्मचारियों का अनुपात", tableHeader: "पुरुष : महिला", labels: deptHi, of: (i) => `${deptHi[i]} विभाग`, place: (i) => `${deptHi[i]} विभाग में`, catNoun: "विभाग", catPl: "विभागों", whole: "कर्मचारियों", xs: "पुरुष कर्मचारियों", ys: "महिला कर्मचारियों", wholeNom: "कर्मचारी", xsNom: "पुरुष कर्मचारी", ysNom: "महिला कर्मचारी", X: "पुरुष", Y: "महिला", pl: "है", sg: "है" },
      pa: { title: "ਇੱਕ ਕੰਪਨੀ ਦੇ ਕਰਮਚਾਰੀ: ਵਿਭਾਗ ਅਨੁਸਾਰ", note: (t) => `ਕਰਮਚਾਰੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ = ${fmt(t)}`, catHeader: "ਵਿਭਾਗ", pieTitle: "ਕਰਮਚਾਰੀਆਂ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਵੰਡ", pieHeader: "ਹਿੱਸਾ", tableTitle: "ਮਰਦ ਅਤੇ ਔਰਤ ਕਰਮਚਾਰੀਆਂ ਦਾ ਅਨੁਪਾਤ", tableHeader: "ਮਰਦ : ਔਰਤ", labels: deptPa, of: (i) => `${deptPa[i]} ਵਿਭਾਗ`, place: (i) => `${deptPa[i]} ਵਿਭਾਗ ਵਿੱਚ`, catNoun: "ਵਿਭਾਗ", catPl: "ਵਿਭਾਗਾਂ", whole: "ਕਰਮਚਾਰੀਆਂ", xs: "ਮਰਦ ਕਰਮਚਾਰੀਆਂ", ys: "ਔਰਤ ਕਰਮਚਾਰੀਆਂ", wholeNom: "ਕਰਮਚਾਰੀ", xsNom: "ਮਰਦ ਕਰਮਚਾਰੀ", ysNom: "ਔਰਤ ਕਰਮਚਾਰੀ", X: "ਮਰਦ", Y: "ਔਰਤ", pl: "ਹੈ", sg: "ਹੈ" },
    },
  },
  {
    id: "town-schools",
    totals: [2400, 3600, 4800],
    ratios: [[3, 2], [2, 3], [5, 4], [4, 5], [7, 5], [5, 7], [4, 3], [3, 4], [1, 1], [5, 3], [3, 5], [7, 8], [8, 7]],
    lex: {
      en: { title: "Students in five schools of a town", note: (t) => `Total number of students = ${fmt(t)}`, catHeader: "School", pieTitle: "Percentage distribution of students", pieHeader: "Share", tableTitle: "Ratio of boys to girls", tableHeader: "Boys : Girls", labels: schoolEn, of: (i) => `${schoolEn[i]} School`, place: (i) => `in ${schoolEn[i]} School`, catNoun: "school", catPl: "schools", whole: "students", xs: "boys", ys: "girls", wholeNom: "students", xsNom: "boys", ysNom: "girls", X: "Boys", Y: "Girls", pl: "are", sg: "is" },
      hi: { title: "एक नगर के पाँच विद्यालयों में विद्यार्थी", note: (t) => `विद्यार्थियों की कुल संख्या = ${fmt(t)}`, catHeader: "विद्यालय", pieTitle: "विद्यार्थियों का प्रतिशत वितरण", pieHeader: "हिस्सा", tableTitle: "लड़कों और लड़कियों का अनुपात", tableHeader: "लड़के : लड़कियाँ", labels: schoolHi, of: (i) => `${schoolHi[i]} विद्यालय`, place: (i) => `${schoolHi[i]} विद्यालय में`, catNoun: "विद्यालय", catPl: "विद्यालयों", whole: "विद्यार्थियों", xs: "लड़कों", ys: "लड़कियों", wholeNom: "विद्यार्थी", xsNom: "लड़के", ysNom: "लड़कियाँ", X: "लड़के", Y: "लड़कियाँ", pl: "है", sg: "है" },
      pa: { title: "ਇੱਕ ਕਸਬੇ ਦੇ ਪੰਜ ਸਕੂਲਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀ", note: (t) => `ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ = ${fmt(t)}`, catHeader: "ਸਕੂਲ", pieTitle: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਵੰਡ", pieHeader: "ਹਿੱਸਾ", tableTitle: "ਮੁੰਡਿਆਂ ਅਤੇ ਕੁੜੀਆਂ ਦਾ ਅਨੁਪਾਤ", tableHeader: "ਮੁੰਡੇ : ਕੁੜੀਆਂ", labels: schoolPa, of: (i) => `${schoolPa[i]} ਸਕੂਲ`, place: (i) => `${schoolPa[i]} ਸਕੂਲ ਵਿੱਚ`, catNoun: "ਸਕੂਲ", catPl: "ਸਕੂਲਾਂ", whole: "ਵਿਦਿਆਰਥੀਆਂ", xs: "ਮੁੰਡਿਆਂ", ys: "ਕੁੜੀਆਂ", wholeNom: "ਵਿਦਿਆਰਥੀ", xsNom: "ਮੁੰਡੇ", ysNom: "ਕੁੜੀਆਂ", X: "ਮੁੰਡੇ", Y: "ਕੁੜੀਆਂ", pl: "ਹੈ", sg: "ਹੈ" },
    },
  },
  {
    id: "bank-loan-applications",
    totals: [3600, 4800, 6000, 7200, 9600],
    ratios: [[3, 1], [4, 1], [5, 3], [7, 3], [3, 2], [5, 2], [7, 5], [2, 1], [9, 1], [4, 3], [7, 2], [5, 1]],
    lex: {
      en: { title: "Loan applications received by five branches of a bank", note: (t) => `Total number of applications = ${fmt(t)}`, catHeader: "Branch", pieTitle: "Percentage distribution of applications", pieHeader: "Share", tableTitle: "Ratio of approved to rejected applications", tableHeader: "Approved : Rejected", labels: cityEn, of: (i) => `the ${cityEn[i]} branch`, place: (i) => `at the ${cityEn[i]} branch`, catNoun: "branch", catPl: "branches", whole: "applications", xs: "approved applications", ys: "rejected applications", wholeNom: "applications", xsNom: "approved applications", ysNom: "rejected applications", X: "Approved", Y: "Rejected", pl: "were", sg: "was" },
      hi: { title: "एक बैंक की पाँच शाखाओं को मिले ऋण आवेदन", note: (t) => `आवेदनों की कुल संख्या = ${fmt(t)}`, catHeader: "शाखा", pieTitle: "आवेदनों का प्रतिशत वितरण", pieHeader: "हिस्सा", tableTitle: "स्वीकृत और अस्वीकृत आवेदनों का अनुपात", tableHeader: "स्वीकृत : अस्वीकृत", labels: cityHi, of: (i) => `${cityHi[i]} शाखा`, place: (i) => `${cityHi[i]} शाखा में`, catNoun: "शाखा", catPl: "शाखाओं", whole: "आवेदनों", xs: "स्वीकृत आवेदनों", ys: "अस्वीकृत आवेदनों", wholeNom: "आवेदन", xsNom: "स्वीकृत आवेदन", ysNom: "अस्वीकृत आवेदन", X: "स्वीकृत", Y: "अस्वीकृत", pl: "थी", sg: "थी" },
      pa: { title: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਨੂੰ ਮਿਲੀਆਂ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ", note: (t) => `ਅਰਜ਼ੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ = ${fmt(t)}`, catHeader: "ਸ਼ਾਖਾ", pieTitle: "ਅਰਜ਼ੀਆਂ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਵੰਡ", pieHeader: "ਹਿੱਸਾ", tableTitle: "ਮਨਜ਼ੂਰ ਅਤੇ ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ", tableHeader: "ਮਨਜ਼ੂਰ : ਨਾਮਨਜ਼ੂਰ", labels: cityPa, of: (i) => `${cityPa[i]} ਸ਼ਾਖਾ`, place: (i) => `${cityPa[i]} ਸ਼ਾਖਾ ਵਿੱਚ`, catNoun: "ਸ਼ਾਖਾ", catPl: "ਸ਼ਾਖਾਵਾਂ", whole: "ਅਰਜ਼ੀਆਂ", xs: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", ys: "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", wholeNom: "ਅਰਜ਼ੀਆਂ", xsNom: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", ysNom: "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", X: "ਮਨਜ਼ੂਰ", Y: "ਨਾਮਨਜ਼ੂਰ", pl: "ਸੀ", sg: "ਸੀ" },
    },
  },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function shares(rng: Rng): number[] {
  // 20 units of 5% each; every category gets between 10% and 40%.
  const units = [2, 2, 2, 2, 2];
  let left = 10;
  while (left > 0) { const i = int(rng, 0, 4); if (units[i]! < 8) { units[i]! += 1; left -= 1; } }
  return units.map((u) => u * 5);
}

function makeData(rng: Rng, ctx: Ctx): PairData {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const total = choose(rng, ctx.totals);
    const s = shares(rng);
    const rows = s.map((share, i) => {
      const n = (total * share) / 100;
      const fits = ctx.ratios.filter(([p, q]) => n % (p + q) === 0);
      const [p, q] = choose(rng, fits);
      return { category: ctx.lex.en.labels[i]!, a: share, b: p, c: q };
    });
    const distinctRatios = new Set(rows.map((r) => `${r.b}:${r.c}`)).size;
    const equalSplits = rows.filter((r) => r.b === r.c).length;
    if (distinctRatios >= 4 && equalSplits <= 1) return { rows, total };
  }
  throw new Error("DI-011 PIE_TABLE could not build data");
}

type Calc = Readonly<{ T: number; s: number[]; p: number[]; q: number[]; n: number[]; x: number[]; y: number[] }>;
function calc(data: PairData): Calc {
  const T = data.total!;
  const s = data.rows.map((r) => r.a), p = data.rows.map((r) => r.b), q = data.rows.map((r) => r.c!);
  const n = s.map((v) => (T * v) / 100);
  return { T, s, p, q, n, x: n.map((v, i) => (v * p[i]!) / (p[i]! + q[i]!)), y: n.map((v, i) => (v * q[i]!) / (p[i]! + q[i]!)) };
}

function stimulusText(ctx: Ctx, data: PairData, lang: Di011Lang): StimulusText {
  const L = ctx.lex[lang];
  const T = fmt(data.total!);
  const keyIdea = {
    en: `${cap(L.wholeNom)} in any ${L.catNoun} = its pie share × ${T} ÷ 100. The table then splits that number in the ratio ${L.X} : ${L.Y}.`,
    hi: `किसी भी ${L.catNoun} के ${L.wholeNom} = पाई में उसका हिस्सा × ${T} ÷ 100। फिर तालिका का अनुपात ${L.X} : ${L.Y} इस संख्या को दो भागों में बाँटता है।`,
    pa: `ਕਿਸੇ ਵੀ ${L.catNoun} ਦੇ ${L.wholeNom} = ਪਾਈ ਵਿੱਚ ਉਸ ਦਾ ਹਿੱਸਾ × ${T} ÷ 100। ਫਿਰ ਸਾਰਣੀ ਦਾ ਅਨੁਪਾਤ ${L.X} : ${L.Y} ਇਸ ਗਿਣਤੀ ਨੂੰ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ।`,
  }[lang];
  return {
    title: L.title, instruction: INSTRUCTION[lang], note: L.note(data.total!), categoryHeader: L.catHeader,
    left: { kind: "pie", title: L.pieTitle, header: L.pieHeader, suffix: "%" },
    right: { kind: "table", title: L.tableTitle, header: L.tableHeader },
    labels: L.labels, keyIdea,
  };
}

/** "Finance: 4,800 × 20/100 = 960" in each language. */
function countLine(lang: Di011Lang, L: Lex, c: Calc, i: number): string {
  const body = `${fmt(c.T)} × ${c.s[i]}/100 = ${fmt(c.n[i]!)}`;
  if (lang === "en") return `${cap(L.of(i))} has ${body} ${L.whole}.`;
  if (lang === "hi") return `${L.of(i)} में ${L.wholeNom} = ${body}`;
  return `${L.of(i)} ਵਿੱਚ ${L.wholeNom} = ${body}`;
}
function splitLine(lang: Di011Lang, L: Lex, c: Calc, i: number, which: "x" | "y"): string {
  const part = which === "x" ? c.p[i]! : c.q[i]!;
  const total = c.p[i]! + c.q[i]!;
  const value = which === "x" ? c.x[i]! : c.y[i]!;
  const body = `${fmt(c.n[i]!)} × ${part}/${total} = ${fmt(value)}`;
  if (lang === "en") return `${cap(which === "x" ? L.xs : L.ys)} ${L.place(i)} = ${body}.`;
  if (lang === "hi") return `${L.of(i)} में ${which === "x" ? L.xsNom : L.ysNom} = ${body}`;
  return `${L.of(i)} ਵਿੱਚ ${which === "x" ? L.xsNom : L.ysNom} = ${body}`;
}

const POOLS = {
  Easy: ["PT_CATEGORY_COUNT", "PT_TWO_CATEGORY_GAP"],
  Medium: ["PT_SPLIT_COUNT", "PT_SPLIT_GAP", "PT_CROSS_SPLIT_SUM", "PT_HIGHEST_SECOND"],
  Hard: ["PT_CROSS_SPLIT_RATIO", "PT_ALL_SECOND_TOTAL", "PT_SPLIT_PERCENT_MORE"],
} as const satisfies Record<string, readonly Di011TaskKind[]>;

function texts(fn: (lang: Di011Lang, L: Lex) => LangText, ctx: Ctx): Record<Di011Lang, LangText> {
  return { en: fn("en", ctx.lex.en), hi: fn("hi", ctx.lex.hi), pa: fn("pa", ctx.lex.pa) };
}

function build(kind: Di011TaskKind, rng: Rng, ctx: Ctx, data: PairData): BuiltTask | null {
  const c = calc(data);
  const idx = shuffle(rng, [0, 1, 2, 3, 4]);
  switch (kind) {
    case "PT_CATEGORY_COUNT": {
      const A = idx[0]!, B = idx[1]!;
      return {
        kind, refs: [A], answer: num(c.n[A]!), traps: [num(c.x[A]!), num(c.y[A]!), num(c.n[B]!), num((c.T * (c.s[A]! + 5)) / 100)],
        text: texts((lang, L) => ({
          en: { stem: `How many ${L.whole} ${L.pl} there ${L.place(A)}?`, steps: [`The pie gives ${L.of(A)} a share of ${c.s[A]}% of the ${fmt(c.T)} ${L.whole}.`, `${fmt(c.T)} × ${c.s[A]}/100 = ${fmt(c.n[A]!)}.`] },
          hi: { stem: `${L.of(A)} में ${L.whole} की कुल संख्या कितनी ${L.sg}?`, steps: [`पाई चार्ट में ${L.of(A)} का हिस्सा ${c.s[A]}% है, और कुल ${L.wholeNom} ${fmt(c.T)} हैं।`, `${fmt(c.T)} × ${c.s[A]}/100 = ${fmt(c.n[A]!)}`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.whole} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ${L.sg}?`, steps: [`ਪਾਈ ਚਾਰਟ ਵਿੱਚ ${L.of(A)} ਦਾ ਹਿੱਸਾ ${c.s[A]}% ਹੈ, ਅਤੇ ਕੁੱਲ ${L.wholeNom} ${fmt(c.T)} ਹਨ।`, `${fmt(c.T)} × ${c.s[A]}/100 = ${fmt(c.n[A]!)}`] },
        })[lang], ctx),
      };
    }
    case "PT_TWO_CATEGORY_GAP": {
      const options = idx.flatMap((a) => idx.map((b) => [a, b] as const)).filter(([a, b]) => c.s[a]! > c.s[b]!);
      if (!options.length) return null;
      const [A, B] = options[0]!;
      const d = c.s[A]! - c.s[B]!;
      const ans = (c.T * d) / 100;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.n[A]! + c.n[B]!), num(d), num(Math.abs(c.x[A]! - c.x[B]!)), num(c.n[A]!)],
        text: texts((lang, L) => ({
          en: { stem: `How many more ${L.whole} ${L.pl} there ${L.place(A)} than ${L.place(B)}?`, steps: [`The two pie shares differ by ${c.s[A]} − ${c.s[B]} = ${d} percentage points.`, `${d}% of ${fmt(c.T)} = ${fmt(c.T)} × ${d}/100 = ${fmt(ans)}.`] },
          hi: { stem: `${L.of(A)} में ${L.whole} की संख्या ${L.of(B)} से कितनी अधिक ${L.sg}?`, steps: [`पाई चार्ट में दोनों हिस्सों का अंतर = ${c.s[A]} − ${c.s[B]} = ${d} प्रतिशत अंक।`, `${fmt(c.T)} का ${d}% = ${fmt(c.T)} × ${d}/100 = ${fmt(ans)}`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.whole} ਦੀ ਗਿਣਤੀ ${L.of(B)} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ${L.sg}?`, steps: [`ਪਾਈ ਚਾਰਟ ਵਿੱਚ ਦੋਵਾਂ ਹਿੱਸਿਆਂ ਦਾ ਅੰਤਰ = ${c.s[A]} − ${c.s[B]} = ${d} ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ।`, `${fmt(c.T)} ਦਾ ${d}% = ${fmt(c.T)} × ${d}/100 = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "PT_SPLIT_COUNT": {
      const A = idx[0]!;
      const sum = c.p[A]! + c.q[A]!;
      const wrongBase = (c.n[A]! * c.q[A]!) / c.p[A]!;
      return {
        kind, refs: [A], answer: num(c.y[A]!), traps: [num(c.x[A]!), num(c.n[A]!), ...(isWhole(wrongBase) ? [num(wrongBase)] : []), num(c.n[A]! / sum)],
        text: texts((lang, L) => ({
          en: { stem: `How many ${L.ys} ${L.pl} there ${L.place(A)}?`, steps: [countLine(lang, L, c, A), `${L.X} : ${L.Y} = ${c.p[A]} : ${c.q[A]}, so ${L.ys} are ${c.q[A]} out of every ${sum}.`, splitLine(lang, L, c, A, "y")] },
          hi: { stem: `${L.of(A)} में ${L.ys} की संख्या कितनी ${L.sg}?`, steps: [countLine(lang, L, c, A), `${L.X} : ${L.Y} = ${c.p[A]} : ${c.q[A]}, यानी हर ${sum} में से ${c.q[A]} ${L.ysNom}।`, splitLine(lang, L, c, A, "y")] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.ys} ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ${L.sg}?`, steps: [countLine(lang, L, c, A), `${L.X} : ${L.Y} = ${c.p[A]} : ${c.q[A]}, ਭਾਵ ਹਰ ${sum} ਵਿੱਚੋਂ ${c.q[A]} ${L.ysNom}।`, splitLine(lang, L, c, A, "y")] },
        })[lang], ctx),
      };
    }
    case "PT_SPLIT_GAP": {
      const A = idx.find((i) => c.p[i] !== c.q[i]);
      if (A === undefined) return null;
      const sum = c.p[A]! + c.q[A]!, d = Math.abs(c.p[A]! - c.q[A]!);
      const ans = Math.abs(c.x[A]! - c.y[A]!);
      return {
        kind, refs: [A], answer: num(ans), traps: [num(c.x[A]!), num(c.y[A]!), num(c.n[A]! / sum), num((c.n[A]! * d) / Math.max(c.p[A]!, c.q[A]!))],
        text: texts((lang, L) => ({
          en: { stem: `What is the difference between the number of ${L.xs} and the number of ${L.ys} ${L.place(A)}?`, steps: [countLine(lang, L, c, A), `The ratio ${c.p[A]} : ${c.q[A]} has ${sum} parts, and the two groups differ by ${d} ${d === 1 ? "part" : "parts"}.`, `Difference = ${fmt(c.n[A]!)} × ${d}/${sum} = ${fmt(ans)}.`] },
          hi: { stem: `${L.of(A)} में ${L.xs} और ${L.ys} की संख्या में कितना अंतर ${L.sg}?`, steps: [countLine(lang, L, c, A), `अनुपात ${c.p[A]} : ${c.q[A]} में कुल ${sum} भाग हैं, और दोनों समूहों में ${d} भाग का अंतर है।`, `अंतर = ${fmt(c.n[A]!)} × ${d}/${sum} = ${fmt(ans)}`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.xs} ਅਤੇ ${L.ys} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ${L.sg}?`, steps: [countLine(lang, L, c, A), `ਅਨੁਪਾਤ ${c.p[A]} : ${c.q[A]} ਵਿੱਚ ਕੁੱਲ ${sum} ਹਿੱਸੇ ਹਨ, ਅਤੇ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿੱਚ ${d} ਹਿੱਸੇ ਦਾ ਅੰਤਰ ਹੈ।`, `ਅੰਤਰ = ${fmt(c.n[A]!)} × ${d}/${sum} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "PT_CROSS_SPLIT_SUM": {
      const [A, B] = [idx[0]!, idx[1]!];
      const ans = c.x[A]! + c.y[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.x[A]! + c.x[B]!), num(c.y[A]! + c.y[B]!), num(c.y[A]! + c.x[B]!), num(c.n[A]! + c.n[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `What is the total of the ${L.xs} ${L.place(A)} and the ${L.ys} ${L.place(B)}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `Total = ${fmt(c.x[A]!)} + ${fmt(c.y[B]!)} = ${fmt(ans)}.`] },
          hi: { stem: `${L.of(A)} में ${L.xs} और ${L.of(B)} में ${L.ys} की कुल संख्या कितनी ${L.sg}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `कुल = ${fmt(c.x[A]!)} + ${fmt(c.y[B]!)} = ${fmt(ans)}`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.xs} ਅਤੇ ${L.of(B)} ਵਿੱਚ ${L.ys} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ${L.sg}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `ਕੁੱਲ = ${fmt(c.x[A]!)} + ${fmt(c.y[B]!)} = ${fmt(ans)}`] },
        })[lang], ctx),
      };
    }
    case "PT_HIGHEST_SECOND": {
      const max = Math.max(...c.y);
      if (c.y.filter((v) => v === max).length !== 1) return null;
      const A = c.y.indexOf(max);
      const byShare = c.s.indexOf(Math.max(...c.s));
      const byX = c.x.indexOf(Math.max(...c.x));
      return {
        kind, refs: [A], answer: label(A), traps: [label(byShare), label(byX)],
        text: texts((lang, L) => {
          const list = L.labels.map((name, i) => `${name} ${fmt(c.y[i]!)}`).join(", ");
          return ({
            en: { stem: `In which ${L.catNoun} ${L.sg} the number of ${L.ys} the highest?`, steps: [`For each ${L.catNoun}: ${L.ys} = (pie share × ${fmt(c.T)} ÷ 100) × ${L.Y} part ÷ total parts.`, `${cap(L.ys)}: ${list}.`, `The highest is ${fmt(max)}, ${L.place(A)}.`] },
            hi: { stem: `किस ${L.catNoun} में ${L.ys} की संख्या सबसे अधिक ${L.sg}?`, steps: [`हर ${L.catNoun} में ${L.ysNom} = (पाई का हिस्सा × ${fmt(c.T)} ÷ 100) × ${L.ys} का भाग ÷ कुल भाग`, `${L.ysNom}: ${list}`, `सबसे अधिक ${fmt(max)} है, ${L.place(A)}।`] },
            pa: { stem: `ਕਿਸ ${L.catNoun} ਵਿੱਚ ${L.ys} ਦੀ ਗਿਣਤੀ ਸਭ ਤੋਂ ਵੱਧ ${L.sg}?`, steps: [`ਹਰ ${L.catNoun} ਵਿੱਚ ${L.ysNom} = (ਪਾਈ ਦਾ ਹਿੱਸਾ × ${fmt(c.T)} ÷ 100) × ${L.ys} ਦਾ ਹਿੱਸਾ ÷ ਕੁੱਲ ਹਿੱਸੇ`, `${L.ysNom}: ${list}`, `ਸਭ ਤੋਂ ਵੱਧ ${fmt(max)} ਹੈ, ${L.place(A)}।`] },
          })[lang];
        }, ctx),
      };
    }
    case "PT_CROSS_SPLIT_RATIO": {
      const found = idx.flatMap((a) => idx.map((b) => [a, b] as const)).find(([a, b]) => a !== b && c.x[a] !== c.y[b]);
      if (!found) return null;
      const [A, B] = found;
      const [ra, rb] = simplify(c.x[A]!, c.y[B]!);
      return {
        kind, refs: [A, B], answer: ratioOf(c.x[A]!, c.y[B]!), traps: [ratioOf(c.y[B]!, c.x[A]!), ratioOf(c.x[A]!, c.x[B]!), ratioOf(c.y[A]!, c.y[B]!), ratioOf(c.n[A]!, c.n[B]!)],
        text: texts((lang, L) => ({
          en: { stem: `What is the ratio of the number of ${L.xs} ${L.place(A)} to the number of ${L.ys} ${L.place(B)}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `Ratio = ${fmt(c.x[A]!)} : ${fmt(c.y[B]!)} = ${ra} : ${rb}.`] },
          hi: { stem: `${L.of(A)} में ${L.xs} की संख्या और ${L.of(B)} में ${L.ys} की संख्या का अनुपात क्या है?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `अनुपात = ${fmt(c.x[A]!)} : ${fmt(c.y[B]!)} = ${ra} : ${rb}`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.xs} ਦੀ ਗਿਣਤੀ ਅਤੇ ${L.of(B)} ਵਿੱਚ ${L.ys} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "x"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `ਅਨੁਪਾਤ = ${fmt(c.x[A]!)} : ${fmt(c.y[B]!)} = ${ra} : ${rb}`] },
        })[lang], ctx),
      };
    }
    case "PT_ALL_SECOND_TOTAL": {
      const ans = c.y.reduce((a, b) => a + b, 0);
      const sumX = c.x.reduce((a, b) => a + b, 0);
      return {
        kind, refs: [0, 1, 2, 3, 4], answer: num(ans), traps: [num(sumX), num(c.T / 2), num(ans - c.y[idx[0]!]! + c.x[idx[0]!]!)],
        text: texts((lang, L) => {
          const list = c.y.map((v) => fmt(v)).join(" + ");
          const each = L.labels.map((name, i) => `${name} ${fmt(c.y[i]!)}`).join(", ");
          return ({
            en: { stem: `What is the total number of ${L.ys} in all five ${L.catPl} taken together?`, steps: [`For each ${L.catNoun}: ${L.ys} = (pie share × ${fmt(c.T)} ÷ 100) × ${L.Y} part ÷ total parts.`, `${cap(L.ys)}: ${each}.`, `Total = ${list} = ${fmt(ans)}.`] },
            hi: { stem: `पाँचों ${L.catPl} को मिलाकर ${L.ys} की कुल संख्या कितनी ${L.sg}?`, steps: [`हर ${L.catNoun} में ${L.ysNom} = (पाई का हिस्सा × ${fmt(c.T)} ÷ 100) × ${L.ys} का भाग ÷ कुल भाग`, `${L.ysNom}: ${each}`, `कुल = ${list} = ${fmt(ans)}`] },
            pa: { stem: `ਪੰਜਾਂ ${L.catPl} ਨੂੰ ਮਿਲਾ ਕੇ ${L.ys} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ${L.sg}?`, steps: [`ਹਰ ${L.catNoun} ਵਿੱਚ ${L.ysNom} = (ਪਾਈ ਦਾ ਹਿੱਸਾ × ${fmt(c.T)} ÷ 100) × ${L.ys} ਦਾ ਹਿੱਸਾ ÷ ਕੁੱਲ ਹਿੱਸੇ`, `${L.ysNom}: ${each}`, `ਕੁੱਲ = ${list} = ${fmt(ans)}`] },
          })[lang];
        }, ctx),
      };
    }
    case "PT_SPLIT_PERCENT_MORE": {
      const found = idx.flatMap((a) => idx.map((b) => [a, b] as const)).find(([a, b]) => a !== b && c.y[a] !== c.y[b] && isWhole((Math.abs(c.y[a]! - c.y[b]!) / c.y[b]!) * 100));
      if (!found) return null;
      const [A, B] = found;
      const more = c.y[A]! > c.y[B]!;
      const d = Math.abs(c.y[A]! - c.y[B]!);
      const ans = (d / c.y[B]!) * 100;
      return {
        kind, refs: [A, B], answer: num(ans, "%"), traps: [num((d / c.y[A]!) * 100, "%"), num((c.y[A]! / c.y[B]!) * 100, "%"), num(Math.abs(c.s[A]! - c.s[B]!), "%")],
        text: texts((lang, L) => ({
          en: { stem: `The number of ${L.ys} ${L.place(A)} ${L.sg} what percent ${more ? "more" : "less"} than the number of ${L.ys} ${L.place(B)}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "y"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `Percent ${more ? "more" : "less"} = ${fmt(d)} ÷ ${fmt(c.y[B]!)} × 100 = ${fmt(ans)}%.`] },
          hi: { stem: `${L.of(A)} में ${L.ys} की संख्या, ${L.of(B)} में ${L.ys} की संख्या से कितने प्रतिशत ${more ? "अधिक" : "कम"} ${L.sg}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "y"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `प्रतिशत ${more ? "अधिक" : "कम"} = ${fmt(d)} ÷ ${fmt(c.y[B]!)} × 100 = ${fmt(ans)}%`] },
          pa: { stem: `${L.of(A)} ਵਿੱਚ ${L.ys} ਦੀ ਗਿਣਤੀ, ${L.of(B)} ਵਿੱਚ ${L.ys} ਦੀ ਗਿਣਤੀ ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${more ? "ਵੱਧ" : "ਘੱਟ"} ${L.sg}?`, steps: [countLine(lang, L, c, A), splitLine(lang, L, c, A, "y"), countLine(lang, L, c, B), splitLine(lang, L, c, B, "y"), `ਪ੍ਰਤੀਸ਼ਤ ${more ? "ਵੱਧ" : "ਘੱਟ"} = ${fmt(d)} ÷ ${fmt(c.y[B]!)} × 100 = ${fmt(ans)}%`] },
        })[lang], ctx),
      };
    }
    default:
      return null;
  }
}

export const PIE_TABLE_MODULE: PairModule<Ctx> = {
  pairKind: "PIE_TABLE",
  contexts: CONTEXTS,
  contextId: (ctx) => ctx.id,
  fields: { left: "a", right: "split" },
  makeData,
  stimulusText,
  pools: POOLS,
  build,
};
