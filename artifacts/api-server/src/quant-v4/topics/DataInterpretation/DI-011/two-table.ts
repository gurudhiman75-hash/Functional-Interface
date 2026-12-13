/**
 * TWO_TABLE_JOIN: table 1 gives how many people each group has; table 2 gives
 * the average per person. Group total = number × average, and a combined
 * average must be weighted by the numbers, not a plain mean of averages.
 */
import type { Di011Lang, Di011TaskKind } from "./types";
import { choose, fmt, isWhole, label, num, ratioOf, shuffle, simplify, type BuiltTask, type LangText, type PairData, type PairModule, type Rng, type StimulusText } from "./common";

type Lex = Readonly<{
  title: string; catHeader: string; t1Title: string; t1Header: string; t2Title: string; t2Header: string;
  labels: readonly string[];
  countGap: (a: number, b: number) => string;
  groupTotal: (a: number) => string;
  totalSum: (a: number, b: number) => string;
  totalGap: (a: number, b: number) => string;
  highest: string;
  totalRatio: (a: number, b: number) => string;
  combined: (refs: readonly number[]) => string;
  keyIdea: string;
  /** Word for a group's total in steps: "total marks", "कुल अंक". */
  totalWord: string;
  combinedWord: string;
}>;
type Ctx = Readonly<{ id: string; counts: readonly number[]; averages: readonly number[]; lex: Readonly<Record<Di011Lang, Lex>> }>;

const join: Record<Di011Lang, (items: readonly string[]) => string> = {
  en: (x) => (x.length === 2 ? `${x[0]} and ${x[1]}` : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}`),
  hi: (x) => (x.length === 2 ? `${x[0]} और ${x[1]}` : `${x.slice(0, -1).join(", ")} और ${x[x.length - 1]}`),
  pa: (x) => (x.length === 2 ? `${x[0]} ਅਤੇ ${x[1]}` : `${x.slice(0, -1).join(", ")} ਅਤੇ ${x[x.length - 1]}`),
};

const secEn = ["Section A", "Section B", "Section C", "Section D", "Section E"];
const secHi = ["अनुभाग अ", "अनुभाग ब", "अनुभाग स", "अनुभाग द", "अनुभाग य"];
const secPa = ["ਭਾਗ ੳ", "ਭਾਗ ਅ", "ਭਾਗ ੲ", "ਭਾਗ ਸ", "ਭਾਗ ਹ"];
const unitEn = ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"];
const unitHi = ["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"];
const unitPa = ["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"];
const uEn = (i: number) => `the ${unitEn[i]} unit`;
const uHi = (i: number) => `${unitHi[i]} इकाई`;
const uPa = (i: number) => `${unitPa[i]} ਇਕਾਈ`;

const CONTEXTS: readonly Ctx[] = [
  {
    id: "class-sections-marks",
    counts: [24, 25, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50],
    averages: [45, 48, 50, 52, 55, 56, 58, 60, 62, 64, 65, 68, 70, 72, 75, 78, 80],
    lex: {
      en: {
        title: "Class 10 Mathematics result of a school", catHeader: "Section", t1Title: "Number of students", t1Header: "Students", t2Title: "Average marks (out of 100)", t2Header: "Average marks", labels: secEn,
        countGap: (a, b) => `How many more students are there in ${secEn[a]} than in ${secEn[b]}?`,
        groupTotal: (a) => `What are the total marks scored by all the students of ${secEn[a]}?`,
        totalSum: (a, b) => `What are the total marks scored by all the students of ${secEn[a]} and ${secEn[b]} together?`,
        totalGap: (a, b) => `By how much are the total marks of ${secEn[a]} more than the total marks of ${secEn[b]}?`,
        highest: "Which section has the highest total marks?",
        totalRatio: (a, b) => `What is the ratio of the total marks of ${secEn[a]} to the total marks of ${secEn[b]}?`,
        combined: (r) => `What are the average marks of all the students of ${join.en(r.map((i) => secEn[i]!))} taken together?`,
        keyIdea: "Total marks of a section = number of students × average marks. To combine sections, add their totals and divide by the total number of students.",
        totalWord: "total marks", combinedWord: "Combined average",
      },
      hi: {
        title: "एक विद्यालय की कक्षा 10 का गणित परिणाम", catHeader: "अनुभाग", t1Title: "विद्यार्थियों की संख्या", t1Header: "विद्यार्थी", t2Title: "औसत अंक (100 में से)", t2Header: "औसत अंक", labels: secHi,
        countGap: (a, b) => `${secHi[a]} में विद्यार्थियों की संख्या ${secHi[b]} से कितनी अधिक है?`,
        groupTotal: (a) => `${secHi[a]} के सभी विद्यार्थियों के कुल अंक कितने हैं?`,
        totalSum: (a, b) => `${secHi[a]} और ${secHi[b]} के सभी विद्यार्थियों के कुल अंक मिलाकर कितने हैं?`,
        totalGap: (a, b) => `${secHi[a]} के कुल अंक, ${secHi[b]} के कुल अंकों से कितने अधिक हैं?`,
        highest: "किस अनुभाग के कुल अंक सबसे अधिक हैं?",
        totalRatio: (a, b) => `${secHi[a]} और ${secHi[b]} के कुल अंकों का अनुपात क्या है?`,
        combined: (r) => `${join.hi(r.map((i) => secHi[i]!))} के सभी विद्यार्थियों को मिलाकर औसत अंक कितने हैं?`,
        keyIdea: "किसी अनुभाग के कुल अंक = विद्यार्थियों की संख्या × औसत अंक। अनुभागों को मिलाने के लिए उनके कुल अंक जोड़ें और कुल विद्यार्थियों की संख्या से भाग दें।",
        totalWord: "कुल अंक", combinedWord: "मिलाकर औसत",
      },
      pa: {
        title: "ਇੱਕ ਸਕੂਲ ਦੀ ਦਸਵੀਂ ਜਮਾਤ ਦਾ ਗਣਿਤ ਨਤੀਜਾ", catHeader: "ਭਾਗ", t1Title: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ", t1Header: "ਵਿਦਿਆਰਥੀ", t2Title: "ਔਸਤ ਅੰਕ (100 ਵਿੱਚੋਂ)", t2Header: "ਔਸਤ ਅੰਕ", labels: secPa,
        countGap: (a, b) => `${secPa[a]} ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ${secPa[b]} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`,
        groupTotal: (a) => `${secPa[a]} ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਕੁੱਲ ਅੰਕ ਕਿੰਨੇ ਹਨ?`,
        totalSum: (a, b) => `${secPa[a]} ਅਤੇ ${secPa[b]} ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਕੁੱਲ ਅੰਕ ਮਿਲਾ ਕੇ ਕਿੰਨੇ ਹਨ?`,
        totalGap: (a, b) => `${secPa[a]} ਦੇ ਕੁੱਲ ਅੰਕ, ${secPa[b]} ਦੇ ਕੁੱਲ ਅੰਕਾਂ ਨਾਲੋਂ ਕਿੰਨੇ ਵੱਧ ਹਨ?`,
        highest: "ਕਿਸ ਭਾਗ ਦੇ ਕੁੱਲ ਅੰਕ ਸਭ ਤੋਂ ਵੱਧ ਹਨ?",
        totalRatio: (a, b) => `${secPa[a]} ਅਤੇ ${secPa[b]} ਦੇ ਕੁੱਲ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        combined: (r) => `${join.pa(r.map((i) => secPa[i]!))} ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਮਿਲਾ ਕੇ ਔਸਤ ਅੰਕ ਕਿੰਨੇ ਹਨ?`,
        keyIdea: "ਕਿਸੇ ਭਾਗ ਦੇ ਕੁੱਲ ਅੰਕ = ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ × ਔਸਤ ਅੰਕ। ਭਾਗਾਂ ਨੂੰ ਮਿਲਾਉਣ ਲਈ ਉਹਨਾਂ ਦੇ ਕੁੱਲ ਅੰਕ ਜੋੜੋ ਅਤੇ ਕੁੱਲ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਕਰੋ।",
        totalWord: "ਕੁੱਲ ਅੰਕ", combinedWord: "ਮਿਲਾ ਕੇ ਔਸਤ",
      },
    },
  },
  {
    id: "factory-units-wages",
    counts: [40, 45, 50, 55, 60, 64, 70, 75, 80, 90, 96, 100, 120],
    averages: [450, 480, 500, 520, 540, 550, 560, 600, 620, 640, 650, 700, 720, 750, 800],
    lex: {
      en: {
        title: "Workers and daily wages in five units of a textile company", catHeader: "Unit", t1Title: "Number of workers", t1Header: "Workers", t2Title: "Average daily wage (₹)", t2Header: "Average wage", labels: unitEn,
        countGap: (a, b) => `How many more workers are there in ${uEn(a)} than in ${uEn(b)}?`,
        groupTotal: (a) => `What is the total daily wage bill of ${uEn(a)} (in ₹)?`,
        totalSum: (a, b) => `What is the total daily wage bill of ${uEn(a)} and ${uEn(b)} together (in ₹)?`,
        totalGap: (a, b) => `By how much is the daily wage bill of ${uEn(a)} more than that of ${uEn(b)} (in ₹)?`,
        highest: "Which unit has the highest daily wage bill?",
        totalRatio: (a, b) => `What is the ratio of the daily wage bill of ${uEn(a)} to that of ${uEn(b)}?`,
        combined: (r) => `What is the average daily wage of all the workers of ${join.en(r.map((i) => `the ${unitEn[i]}`))} units taken together (in ₹)?`,
        keyIdea: "Daily wage bill of a unit = number of workers × average daily wage. To combine units, add their wage bills and divide by the total number of workers.",
        totalWord: "wage bill", combinedWord: "Combined average",
      },
      hi: {
        title: "एक कपड़ा कंपनी की पाँच इकाइयों में मज़दूर और दैनिक मज़दूरी", catHeader: "इकाई", t1Title: "मज़दूरों की संख्या", t1Header: "मज़दूर", t2Title: "औसत दैनिक मज़दूरी (₹)", t2Header: "औसत मज़दूरी", labels: unitHi,
        countGap: (a, b) => `${uHi(a)} में मज़दूरों की संख्या ${uHi(b)} से कितनी अधिक है?`,
        groupTotal: (a) => `${uHi(a)} का कुल दैनिक मज़दूरी बिल (₹ में) कितना है?`,
        totalSum: (a, b) => `${uHi(a)} और ${uHi(b)} का कुल दैनिक मज़दूरी बिल मिलाकर (₹ में) कितना है?`,
        totalGap: (a, b) => `${uHi(a)} का दैनिक मज़दूरी बिल, ${uHi(b)} के बिल से कितना अधिक है (₹ में)?`,
        highest: "किस इकाई का दैनिक मज़दूरी बिल सबसे अधिक है?",
        totalRatio: (a, b) => `${uHi(a)} और ${uHi(b)} के दैनिक मज़दूरी बिल का अनुपात क्या है?`,
        combined: (r) => `${join.hi(r.map((i) => unitHi[i]!))} इकाइयों के सभी मज़दूरों की मिलाकर औसत दैनिक मज़दूरी (₹ में) कितनी है?`,
        keyIdea: "किसी इकाई का दैनिक मज़दूरी बिल = मज़दूरों की संख्या × औसत दैनिक मज़दूरी। इकाइयों को मिलाने के लिए उनके बिल जोड़ें और कुल मज़दूरों की संख्या से भाग दें।",
        totalWord: "मज़दूरी बिल", combinedWord: "मिलाकर औसत",
      },
      pa: {
        title: "ਇੱਕ ਕੱਪੜਾ ਕੰਪਨੀ ਦੀਆਂ ਪੰਜ ਇਕਾਈਆਂ ਵਿੱਚ ਮਜ਼ਦੂਰ ਅਤੇ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ", catHeader: "ਇਕਾਈ", t1Title: "ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ", t1Header: "ਮਜ਼ਦੂਰ", t2Title: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ (₹)", t2Header: "ਔਸਤ ਮਜ਼ਦੂਰੀ", labels: unitPa,
        countGap: (a, b) => `${uPa(a)} ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ${uPa(b)} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`,
        groupTotal: (a) => `${uPa(a)} ਦਾ ਕੁੱਲ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ (₹ ਵਿੱਚ) ਕਿੰਨਾ ਹੈ?`,
        totalSum: (a, b) => `${uPa(a)} ਅਤੇ ${uPa(b)} ਦਾ ਕੁੱਲ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ ਮਿਲਾ ਕੇ (₹ ਵਿੱਚ) ਕਿੰਨਾ ਹੈ?`,
        totalGap: (a, b) => `${uPa(a)} ਦਾ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ, ${uPa(b)} ਦੇ ਬਿੱਲ ਨਾਲੋਂ ਕਿੰਨਾ ਵੱਧ ਹੈ (₹ ਵਿੱਚ)?`,
        highest: "ਕਿਸ ਇਕਾਈ ਦਾ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?",
        totalRatio: (a, b) => `${uPa(a)} ਅਤੇ ${uPa(b)} ਦੇ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        combined: (r) => `${join.pa(r.map((i) => unitPa[i]!))} ਇਕਾਈਆਂ ਦੇ ਸਾਰੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਮਿਲਾ ਕੇ ਔਸਤ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ (₹ ਵਿੱਚ) ਕਿੰਨੀ ਹੈ?`,
        keyIdea: "ਕਿਸੇ ਇਕਾਈ ਦਾ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ ਬਿੱਲ = ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ × ਔਸਤ ਰੋਜ਼ਾਨਾ ਮਜ਼ਦੂਰੀ। ਇਕਾਈਆਂ ਨੂੰ ਮਿਲਾਉਣ ਲਈ ਉਹਨਾਂ ਦੇ ਬਿੱਲ ਜੋੜੋ ਅਤੇ ਕੁੱਲ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਕਰੋ।",
        totalWord: "ਮਜ਼ਦੂਰੀ ਬਿੱਲ", combinedWord: "ਮਿਲਾ ਕੇ ਔਸਤ",
      },
    },
  },
];

const INSTRUCTION: Record<Di011Lang, string> = {
  en: "Study the two tables carefully and answer the questions that follow.",
  hi: "नीचे दी गई दोनों तालिकाओं का ध्यानपूर्वक अध्ययन करें और प्रश्नों के उत्तर दें।",
  pa: "ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਦੋਵੇਂ ਸਾਰਣੀਆਂ ਦਾ ਧਿਆਨ ਨਾਲ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

function makeData(rng: Rng, ctx: Ctx): PairData {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const rows = ctx.lex.en.labels.map((category) => ({ category, a: choose(rng, ctx.counts), b: choose(rng, ctx.averages) }));
    if (new Set(rows.map((r) => r.a)).size >= 4 && new Set(rows.map((r) => r.b)).size >= 4) return { rows };
  }
  throw new Error("DI-011 TWO_TABLE_JOIN could not build data");
}

type Calc = Readonly<{ n: number[]; m: number[]; t: number[] }>;
function calc(data: PairData): Calc {
  const n = data.rows.map((r) => r.a), m = data.rows.map((r) => r.b);
  return { n, m, t: n.map((v, i) => v * m[i]!) };
}

function stimulusText(ctx: Ctx, _data: PairData, lang: Di011Lang): StimulusText {
  const L = ctx.lex[lang];
  return {
    title: L.title, instruction: INSTRUCTION[lang], categoryHeader: L.catHeader,
    left: { kind: "table", title: L.t1Title, header: L.t1Header },
    right: { kind: "table", title: L.t2Title, header: L.t2Header },
    labels: L.labels, keyIdea: L.keyIdea,
  };
}

const totalLine = (L: Lex, c: Calc, i: number, lang: Di011Lang) => `${L.labels[i]}: ${c.n[i]} × ${fmt(c.m[i]!)} = ${fmt(c.t[i]!)}${lang === "en" ? "." : ""}`;

const POOLS = {
  Easy: ["TT_COUNT_GAP", "TT_GROUP_TOTAL"],
  Medium: ["TT_TOTAL_SUM", "TT_TOTAL_GAP", "TT_HIGHEST_TOTAL"],
  Hard: ["TT_TOTAL_RATIO", "TT_COMBINED_AVERAGE", "TT_OVERALL_AVERAGE"],
} as const satisfies Record<string, readonly Di011TaskKind[]>;

function texts(fn: (lang: Di011Lang, L: Lex) => LangText, ctx: Ctx): Record<Di011Lang, LangText> {
  return { en: fn("en", ctx.lex.en), hi: fn("hi", ctx.lex.hi), pa: fn("pa", ctx.lex.pa) };
}
function pairsWhere(idx: number[], test: (a: number, b: number) => boolean): [number, number] | undefined {
  for (const a of idx) for (const b of idx) if (a !== b && test(a, b)) return [a, b];
  return undefined;
}
const WORDS: Record<Di011Lang, { diff: string; total: string; ratio: string; avg: string; read: string; plain: string }> = {
  en: { diff: "Difference", total: "Total", ratio: "Ratio", avg: "Average", read: "From the first table", plain: "The groups are of different sizes, so a plain average of the two averages would be wrong. Use the totals instead." },
  hi: { diff: "अंतर", total: "कुल", ratio: "अनुपात", avg: "औसत", read: "पहली तालिका से", plain: "समूहों का आकार अलग है, इसलिए दोनों औसतों का सीधा औसत लेना गलत होगा। कुल योग से हल कीजिए।" },
  pa: { diff: "ਅੰਤਰ", total: "ਕੁੱਲ", ratio: "ਅਨੁਪਾਤ", avg: "ਔਸਤ", read: "ਪਹਿਲੀ ਸਾਰਣੀ ਤੋਂ", plain: "ਸਮੂਹਾਂ ਦਾ ਆਕਾਰ ਵੱਖਰਾ ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਔਸਤਾਂ ਦੀ ਸਿੱਧੀ ਔਸਤ ਲੈਣਾ ਗ਼ਲਤ ਹੋਵੇਗਾ। ਕੁੱਲ ਜੋੜ ਨਾਲ ਹੱਲ ਕਰੋ।" },
};
const dot = (lang: Di011Lang) => (lang === "en" ? "." : "");

function build(kind: Di011TaskKind, rng: Rng, ctx: Ctx, data: PairData): BuiltTask | null {
  const c = calc(data);
  const idx = shuffle(rng, [0, 1, 2, 3, 4]);
  switch (kind) {
    case "TT_COUNT_GAP": {
      const found = pairsWhere(idx, (a, b) => c.n[a]! > c.n[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.n[A]! - c.n[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(c.n[A]! + c.n[B]!), num(Math.abs(c.m[A]! - c.m[B]!)), num(ans + 2)],
        text: texts((lang, L) => ({ stem: L.countGap(A, B), steps: [`${WORDS[lang].read}: ${L.labels[A]} = ${c.n[A]}, ${L.labels[B]} = ${c.n[B]}${dot(lang)}`, `${WORDS[lang].diff} = ${c.n[A]} − ${c.n[B]} = ${fmt(ans)}${dot(lang)}`] }), ctx),
      };
    }
    case "TT_GROUP_TOTAL": {
      const A = idx[0]!;
      return {
        kind, refs: [A], answer: num(c.t[A]!), traps: [num(c.n[A]! + c.m[A]!), num(c.n[A]! * c.m[idx[1]!]!), num(c.n[idx[1]!]! * c.m[A]!)],
        text: texts((lang, L) => ({ stem: L.groupTotal(A), steps: [L.keyIdea.split(/(?<=[.।])\s/)[0]!, totalLine(L, c, A, lang)] }), ctx),
      };
    }
    case "TT_TOTAL_SUM": {
      const [A, B] = [idx[0]!, idx[1]!];
      const ans = c.t[A]! + c.t[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num((c.n[A]! + c.n[B]!) * ((c.m[A]! + c.m[B]!) / 2)), num(c.n[A]! * c.m[B]! + c.n[B]! * c.m[A]!), num(ans + 100)],
        text: texts((lang, L) => ({ stem: L.totalSum(A, B), steps: [totalLine(L, c, A, lang), totalLine(L, c, B, lang), `${WORDS[lang].total} = ${fmt(c.t[A]!)} + ${fmt(c.t[B]!)} = ${fmt(ans)}${dot(lang)}`] }), ctx),
      };
    }
    case "TT_TOTAL_GAP": {
      const found = pairsWhere(idx, (a, b) => c.t[a]! > c.t[b]!);
      if (!found) return null;
      const [A, B] = found;
      const ans = c.t[A]! - c.t[B]!;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(Math.abs(c.n[A]! - c.n[B]!) * Math.abs(c.m[A]! - c.m[B]!)), num(Math.abs(c.m[A]! - c.m[B]!) * c.n[A]!), num(c.t[A]! + c.t[B]!)],
        text: texts((lang, L) => ({ stem: L.totalGap(A, B), steps: [totalLine(L, c, A, lang), totalLine(L, c, B, lang), `${WORDS[lang].diff} = ${fmt(c.t[A]!)} − ${fmt(c.t[B]!)} = ${fmt(ans)}${dot(lang)}`] }), ctx),
      };
    }
    case "TT_HIGHEST_TOTAL": {
      const max = Math.max(...c.t);
      if (c.t.filter((v) => v === max).length !== 1) return null;
      const A = c.t.indexOf(max);
      const byN = c.n.indexOf(Math.max(...c.n)), byM = c.m.indexOf(Math.max(...c.m));
      return {
        kind, refs: [A], answer: label(A), traps: [label(byN), label(byM)],
        text: texts((lang, L) => {
          const list = L.labels.map((n, i) => `${n} ${fmt(c.t[i]!)}`).join(", ");
          const tail = { en: `The highest ${L.totalWord} is ${fmt(max)}, for ${L.labels[A]}.`, hi: `सबसे अधिक ${L.totalWord} ${fmt(max)} है, ${L.labels[A]} का।`, pa: `ਸਭ ਤੋਂ ਵੱਧ ${L.totalWord} ${fmt(max)} ਹੈ, ${L.labels[A]} ਦਾ।` }[lang];
          return { stem: L.highest, steps: [L.keyIdea.split(/(?<=[.।])\s/)[0]!, `${list}${dot(lang)}`, tail] };
        }, ctx),
      };
    }
    case "TT_TOTAL_RATIO": {
      const found = pairsWhere(idx, (a, b) => c.t[a] !== c.t[b]);
      if (!found) return null;
      const [A, B] = found;
      const [ra, rb] = simplify(c.t[A]!, c.t[B]!);
      return {
        kind, refs: [A, B], answer: ratioOf(c.t[A]!, c.t[B]!), traps: [ratioOf(c.t[B]!, c.t[A]!), ratioOf(c.n[A]!, c.n[B]!), ratioOf(c.m[A]!, c.m[B]!)],
        text: texts((lang, L) => ({ stem: L.totalRatio(A, B), steps: [totalLine(L, c, A, lang), totalLine(L, c, B, lang), `${WORDS[lang].ratio} = ${fmt(c.t[A]!)} : ${fmt(c.t[B]!)} = ${ra} : ${rb}${dot(lang)}`] }), ctx),
      };
    }
    case "TT_COMBINED_AVERAGE": {
      const pairFound = pairsWhere(idx, (a, b) => a < b && c.m[a] !== c.m[b] && c.n[a] !== c.n[b] && isWhole((c.t[a]! + c.t[b]!) / (c.n[a]! + c.n[b]!)) && (c.m[a]! + c.m[b]!) / 2 !== (c.t[a]! + c.t[b]!) / (c.n[a]! + c.n[b]!));
      if (!pairFound) return null;
      const [A, B] = pairFound;
      const sumT = c.t[A]! + c.t[B]!, sumN = c.n[A]! + c.n[B]!;
      const ans = sumT / sumN;
      const plain = (c.m[A]! + c.m[B]!) / 2;
      return {
        kind, refs: [A, B], answer: num(ans), traps: [num(plain), num(Math.max(c.m[A]!, c.m[B]!) - (ans - Math.min(c.m[A]!, c.m[B]!)))],
        text: texts((lang, L) => ({ stem: L.combined([A, B]), steps: [WORDS[lang].plain, totalLine(L, c, A, lang), totalLine(L, c, B, lang), `${L.combinedWord} = (${fmt(c.t[A]!)} + ${fmt(c.t[B]!)}) ÷ (${c.n[A]} + ${c.n[B]}) = ${fmt(sumT)} ÷ ${sumN} = ${fmt(ans)}${dot(lang)}`] }), ctx),
      };
    }
    case "TT_OVERALL_AVERAGE": {
      let triple: [number, number, number] | undefined;
      for (const i of idx) for (const j of idx) for (const k of idx) {
        if (triple || !(i < j && j < k)) continue;
        if (isWhole((c.t[i]! + c.t[j]! + c.t[k]!) / (c.n[i]! + c.n[j]! + c.n[k]!))) triple = [i, j, k];
      }
      if (!triple) return null;
      const [A, B, C] = triple;
      const sumT = c.t[A]! + c.t[B]! + c.t[C]!, sumN = c.n[A]! + c.n[B]! + c.n[C]!;
      const ans = sumT / sumN;
      const plain = (c.m[A]! + c.m[B]! + c.m[C]!) / 3;
      return {
        kind, refs: [A, B, C], answer: num(ans), traps: [...(plain !== ans ? [num(plain)] : []), ...(isWhole((c.t[A]! + c.t[B]!) / (c.n[A]! + c.n[B]!)) ? [num((c.t[A]! + c.t[B]!) / (c.n[A]! + c.n[B]!))] : [])],
        text: texts((lang, L) => ({ stem: L.combined([A, B, C]), steps: [totalLine(L, c, A, lang), totalLine(L, c, B, lang), totalLine(L, c, C, lang), `${L.combinedWord} = ${fmt(sumT)} ÷ (${c.n[A]} + ${c.n[B]} + ${c.n[C]}) = ${fmt(sumT)} ÷ ${sumN} = ${fmt(ans)}${dot(lang)}`] }), ctx),
      };
    }
    default:
      return null;
  }
}

export const TWO_TABLE_MODULE: PairModule<Ctx> = {
  pairKind: "TWO_TABLE_JOIN",
  contexts: CONTEXTS,
  contextId: (ctx) => ctx.id,
  fields: { left: "a", right: "b" },
  makeData,
  stimulusText,
  pools: POOLS,
  build,
};
