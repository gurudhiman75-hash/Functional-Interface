import { hashSeed, seededRandom } from "../DI-001/exact";
import { LINE_MONTHS, LINE_YEARS, type Names } from "./line-language-v3";

/**
 * DI-004 three-line graph (Banking Mains). Three named showrooms, branches,
 * plants or hill towns over five real years or months. English, Hindi and
 * Punjabi are written separately; numbers, options and answer position match.
 */
export type Di004MultiLanguage = "en" | "hi" | "pa";
export type Di004MultiTask =
  | "DIRECT_SERIES_VALUE" | "PERIOD_TOTAL"
  | "SAME_PERIOD_DIFFERENCE" | "WITHIN_SERIES_DIFFERENCE" | "WITHIN_SERIES_RATIO" | "SERIES_TOTAL" | "SERIES_AVERAGE"
  | "THREE_PERIOD_SERIES_TOTAL" | "TWO_SERIES_GROUP_RATIO" | "GRAND_TOTAL" | "CROSS_SERIES_FOUR_VALUE_TOTAL" | "WITHIN_SERIES_PERCENT_CHANGE";
export type Di004MultiStimulus = Readonly<{ kind: "MULTI_LINE"; title: string; instruction: string; unit: string; seriesLabels: readonly [string, string, string]; points: readonly Readonly<{ period: string; a: number; b: number; c: number }>[] }>;
export type Di004MultiSet = Readonly<{ packageId: "DI-004"; mode: "MULTI_LINE_V1"; seed: string; examProfile: "BANKING_MAINS"; language?: Di004MultiLanguage; contextId?: string; stimulus: Di004MultiStimulus; questions: readonly Readonly<{ questionId: string; kind: Di004MultiTask; difficulty: "Easy" | "Medium" | "Hard"; stem: string; options: readonly string[]; correctIndex: number; answer: string; explanation: Readonly<{ keyIdea: string; steps: readonly string[] }> }>[] }>;

const n = (en: string, hi: string, pa: string): Names => ({ en, hi, pa });

type EnPack = Readonly<{ title: string; unit: string; many: string; pred: (x: string) => string; than: (x: string) => string; np: (x: string) => string; all: string; qty: string; label: (x: string) => string }>;
type NativePack = Readonly<{ title: string; unit: string; np: (x: string) => string; all: string; qty: string; label: (x: string) => string }>;
type Context = Readonly<{ id: string; periodKind: "YEAR" | "MONTH"; base: readonly number[]; names: readonly Names[]; en: EnPack; hi: NativePack; pa: NativePack }>;

const CONTEXTS: readonly Context[] = [
  {
    id: "CAR_SHOWROOMS", periodKind: "YEAR", base: [200, 260, 320],
    names: [n("Sharma Motors", "शर्मा मोटर्स", "ਸ਼ਰਮਾ ਮੋਟਰਜ਼"), n("Gill Motors", "गिल मोटर्स", "ਗਿੱਲ ਮੋਟਰਜ਼"), n("Bajwa Motors", "बाजवा मोटर्स", "ਬਾਜਵਾ ਮੋਟਰਜ਼")],
    en: { title: "Cars sold by three showrooms", unit: "cars", many: "cars", pred: (x) => `were sold by ${x}`, than: (x) => `by ${x}`, np: (x) => `cars sold by ${x}`, all: "cars sold by the three showrooms together", qty: "number", label: (x) => x },
    hi: { title: "तीन शोरूम द्वारा बेची गई कारें", unit: "कारें", np: (x) => `${x} द्वारा बेची गई कारों`, all: "तीनों शोरूम द्वारा मिलाकर बेची गई कारों", qty: "संख्या", label: (x) => x },
    pa: { title: "ਤਿੰਨ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ", unit: "ਕਾਰਾਂ", np: (x) => `${x} ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ`, all: "ਤਿੰਨਾਂ ਸ਼ੋਅਰੂਮਾਂ ਵੱਲੋਂ ਮਿਲਾ ਕੇ ਵੇਚੀਆਂ ਗਈਆਂ ਕਾਰਾਂ", qty: "ਗਿਣਤੀ", label: (x) => x },
  },
  {
    id: "BANK_ACCOUNTS", periodKind: "MONTH", base: [240, 300, 360],
    names: [n("Model Town", "मॉडल टाउन", "ਮਾਡਲ ਟਾਊਨ"), n("Sadar Bazar", "सदर बाज़ार", "ਸਦਰ ਬਾਜ਼ਾਰ"), n("Civil Lines", "सिविल लाइंस", "ਸਿਵਲ ਲਾਈਨਜ਼")],
    en: { title: "Savings accounts opened at three bank branches", unit: "accounts", many: "savings accounts", pred: (x) => `were opened at the ${x} branch`, than: (x) => `at the ${x} branch`, np: (x) => `savings accounts opened at the ${x} branch`, all: "savings accounts opened at the three branches together", qty: "number", label: (x) => `${x} branch` },
    hi: { title: "तीन बैंक शाखाओं में खोले गए बचत खाते", unit: "खाते", np: (x) => `${x} शाखा में खोले गए बचत खातों`, all: "तीनों शाखाओं में मिलाकर खोले गए बचत खातों", qty: "संख्या", label: (x) => `${x} शाखा` },
    pa: { title: "ਤਿੰਨ ਬੈਂਕ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਬੱਚਤ ਖਾਤੇ", unit: "ਖਾਤੇ", np: (x) => `${x} ਸ਼ਾਖਾ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਬੱਚਤ ਖਾਤਿਆਂ`, all: "ਤਿੰਨਾਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਮਿਲਾ ਕੇ ਖੋਲ੍ਹੇ ਗਏ ਬੱਚਤ ਖਾਤਿਆਂ", qty: "ਗਿਣਤੀ", label: (x) => `${x} ਸ਼ਾਖਾ` },
  },
  {
    id: "THRESHER_PLANTS", periodKind: "YEAR", base: [280, 340, 400],
    names: [n("Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"), n("Batala", "बटाला", "ਬਟਾਲਾ"), n("Jalandhar", "जालंधर", "ਜਲੰਧਰ")],
    en: { title: "Threshers made at three plants", unit: "threshers", many: "threshers", pred: (x) => `were made at the ${x} plant`, than: (x) => `at the ${x} plant`, np: (x) => `threshers made at the ${x} plant`, all: "threshers made at the three plants together", qty: "number", label: (x) => `${x} plant` },
    hi: { title: "तीन संयंत्रों में बने थ्रेशर", unit: "थ्रेशर", np: (x) => `${x} संयंत्र में बने थ्रेशरों`, all: "तीनों संयंत्रों में मिलाकर बने थ्रेशरों", qty: "संख्या", label: (x) => `${x} संयंत्र` },
    pa: { title: "ਤਿੰਨ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣੇ ਥਰੈਸ਼ਰ", unit: "ਥਰੈਸ਼ਰ", np: (x) => `${x} ਪਲਾਂਟ ਵਿੱਚ ਬਣੇ ਥਰੈਸ਼ਰਾਂ`, all: "ਤਿੰਨਾਂ ਪਲਾਂਟਾਂ ਵਿੱਚ ਮਿਲਾ ਕੇ ਬਣੇ ਥਰੈਸ਼ਰਾਂ", qty: "ਗਿਣਤੀ", label: (x) => `${x} ਪਲਾਂਟ` },
  },
  {
    id: "HILL_TOUR_BUSES", periodKind: "MONTH", base: [300, 380, 460],
    names: [n("Shimla", "शिमला", "ਸ਼ਿਮਲਾ"), n("Manali", "मनाली", "ਮਨਾਲੀ"), n("Dalhousie", "डलहौज़ी", "ਡਲਹੌਜ਼ੀ")],
    en: { title: "Tour buses reaching three hill towns", unit: "buses", many: "tour buses", pred: (x) => `reached ${x}`, than: (x) => x, np: (x) => `tour buses that reached ${x}`, all: "tour buses that reached the three towns together", qty: "number", label: (x) => x },
    hi: { title: "तीन पहाड़ी शहरों में पहुँचने वाली पर्यटक बसें", unit: "बसें", np: (x) => `${x} पहुँचने वाली पर्यटक बसों`, all: "तीनों शहरों में मिलाकर पहुँचने वाली पर्यटक बसों", qty: "संख्या", label: (x) => x },
    pa: { title: "ਤਿੰਨ ਪਹਾੜੀ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਪਹੁੰਚਣ ਵਾਲੀਆਂ ਸੈਲਾਨੀ ਬੱਸਾਂ", unit: "ਬੱਸਾਂ", np: (x) => `${x} ਪਹੁੰਚਣ ਵਾਲੀਆਂ ਸੈਲਾਨੀ ਬੱਸਾਂ`, all: "ਤਿੰਨਾਂ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਮਿਲਾ ਕੇ ਪਹੁੰਚਣ ਵਾਲੀਆਂ ਸੈਲਾਨੀ ਬੱਸਾਂ", qty: "ਗਿਣਤੀ", label: (x) => x },
  },
];

const TASKS = {
  easy: ["DIRECT_SERIES_VALUE", "PERIOD_TOTAL"] as const,
  medium: ["SAME_PERIOD_DIFFERENCE", "WITHIN_SERIES_DIFFERENCE", "WITHIN_SERIES_RATIO", "SERIES_TOTAL", "SERIES_AVERAGE"] as const,
  hard: ["THREE_PERIOD_SERIES_TOTAL", "TWO_SERIES_GROUP_RATIO", "GRAND_TOTAL", "CROSS_SERIES_FOUR_VALUE_TOTAL", "WITHIN_SERIES_PERCENT_CHANGE"] as const,
};
const STEPS = [-60, -40, -20, 20, 40, 60, 80] as const;

function pick<T>(a: readonly T[], seed: string): T { return a[hashSeed(seed) % a.length]!; }
function order<T>(a: readonly T[], seed: string): T[] { return [...a].sort((x, y) => hashSeed(`${seed}:${String(x)}`) - hashSeed(`${seed}:${String(y)}`)); }
function gcd(a: number, b: number) { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
function ratio(a: number, b: number) { const g = gcd(a, b); return `${a / g}:${b / g}`; }
function ratioSize(a: number, b: number) { const g = gcd(a, b); return Math.max(a / g, b / g); }
const exactPercent = (num: number, den: number) => (num * 100) % den === 0;
function tiers<T>(items: readonly T[], tests: readonly ((x: T) => boolean)[]): T { for (const t of tests) { const hit = items.find(t); if (hit !== undefined) return hit; } return items[0]!; }

type Data = Readonly<{ context: Context; periods: readonly Names[]; series: readonly [number[], number[], number[]] }>;

function buildData(seed: string): Data {
  const random = seededRandom(`${seed}:multi-line-data-v3`);
  const context = CONTEXTS[Math.floor(random() * CONTEXTS.length)]!;
  const start = Math.floor(random() * (context.periodKind === "YEAR" ? 6 : 8));
  const periods = (context.periodKind === "YEAR" ? LINE_YEARS : LINE_MONTHS).slice(start, start + 5);
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const r = seededRandom(`${seed}:multi-line-values:${attempt}`);
    const bases = order(context.base, `${seed}:bases:${attempt}`);
    const series = bases.map((b) => {
      const s = [b + 20 * Math.floor(r() * 3)];
      for (let i = 1; i < 5; i += 1) s.push(s[i - 1]! + STEPS[Math.floor(r() * STEPS.length)]!);
      return s;
    }) as [number[], number[], number[]];
    if (series.some((s) => s.some((v) => v < 100) || new Set(s).size !== 5)) continue;
    if ([0, 1, 2, 3, 4].some((i) => new Set(series.map((s) => s[i])).size !== 3)) continue;
    // Each line should cross another at least once, so the graph has to be read carefully.
    const crossings = [[0, 1], [0, 2], [1, 2]].filter(([x, y]) => [1, 2, 3, 4].some((i) => Math.sign(series[x!]![i]! - series[y!]![i]!) !== Math.sign(series[x!]![i - 1]! - series[y!]![i - 1]!))).length;
    if (crossings < 1) continue;
    return { context, periods, series };
  }
  throw new Error(`DI-004 multi line could not build data for ${seed}.`);
}

function numOptions(answer: number, traps: readonly number[], seed: string, step = 20): string[] {
  const out = [answer];
  for (const t of traps) if (t > 0 && !out.includes(t) && out.length < 5) out.push(t);
  for (let k = 1; out.length < 5 && k < 40; k += 1) for (const d of [k * step, -k * step]) { const c = answer + d; if (c > 0 && !out.includes(c) && out.length < 5) out.push(c); }
  return order(out.map(String), `${seed}:opts`);
}

function ratioNeighbours(answer: string): string[] {
  const m = /^(\d+):(\d+)$/u.exec(answer);
  if (!m) return [];
  const a = Number(m[1]), b = Number(m[2]);
  return [[a + 1, b], [a, b + 1], [a - 1, b], [a, b - 1], [a + 2, b], [a, b + 2], [a + 1, b + 2], [a + 2, b + 1]]
    .filter(([x, y]) => x! > 0 && y! > 0 && gcd(x!, y!) === 1).map(([x, y]) => `${x}:${y}`);
}

function textOptions(answer: string, others: readonly string[], seed: string): string[] {
  const out = [answer];
  for (const o of [...others, ...ratioNeighbours(answer)]) if (!out.includes(o) && out.length < 5) out.push(o);
  if (out.length < 5) throw new Error(`DI-004 multi line could not build options for ${answer}.`);
  return order(out, `${seed}:opts`);
}

export function generateDi004MultiLineSet(input: { seed: string; language?: Di004MultiLanguage }): Di004MultiSet {
  const lang = input.language ?? "en";
  const data = buildData(input.seed);
  const pk = data.context[lang];
  const labels = data.context.names.map((x) => pk.label(x[lang])) as unknown as readonly [string, string, string];
  const stimulus: Di004MultiStimulus = {
    kind: "MULTI_LINE",
    title: pk.title,
    instruction: lang === "en" ? "Study the line graph and answer the questions that follow." : lang === "hi" ? "दिए गए रेखा-ग्राफ़ का अध्ययन कीजिए और नीचे दिए प्रश्नों के उत्तर दीजिए।" : "ਦਿੱਤੇ ਗਏ ਰੇਖਾ-ਗ੍ਰਾਫ਼ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਲੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
    unit: pk.unit,
    seriesLabels: labels,
    points: data.periods.map((p, i) => ({ period: p[lang], a: data.series[0][i]!, b: data.series[1][i]!, c: data.series[2][i]! })),
  };
  const m1 = pick(TASKS.medium, `${input.seed}:m1`);
  const m2 = TASKS.medium[(TASKS.medium.indexOf(m1) + 1 + (hashSeed(`${input.seed}:m2`) % 3)) % TASKS.medium.length]!;
  const h1 = pick(TASKS.hard, `${input.seed}:h1`);
  const h2 = TASKS.hard[(TASKS.hard.indexOf(h1) + 1 + (hashSeed(`${input.seed}:h2`) % 3)) % TASKS.hard.length]!;
  const tasks: [Di004MultiTask, "Easy" | "Medium" | "Hard"][] = [[pick(TASKS.easy, `${input.seed}:e`), "Easy"], [m1, "Medium"], [m2, "Medium"], [h1, "Hard"], [h2, "Hard"]];
  return {
    packageId: "DI-004", mode: "MULTI_LINE_V1", seed: input.seed, examProfile: "BANKING_MAINS", language: lang, contextId: data.context.id, stimulus,
    questions: tasks.map(([t, d], idx) => question(t, d, data, lang, `${input.seed}:${t}:${idx}`, idx)),
  };
}

function question(task: Di004MultiTask, difficulty: "Easy" | "Medium" | "Hard", data: Data, lang: Di004MultiLanguage, seed: string, index: number) {
  const ctx = data.context;
  const pk = ctx[lang];
  const en = ctx.en;
  const S = data.series;
  const year = ctx.periodKind === "YEAR";
  const nm = (s: number) => ctx.names[s]![lang];
  const nmE = (s: number) => ctx.names[s]!.en;
  const np = (s: number) => pk.np(nm(s));
  const npE = (s: number) => en.np(nmE(s));
  const q = pk.qty;
  const p = (i: number) => data.periods[i]![lang];
  const end = lang === "en" ? "." : "।";
  const and = lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ";
  const list = (ix: readonly number[]) => { const it = ix.map(p); return `${it.slice(0, -1).join(", ")} ${and} ${it[it.length - 1]}`; };
  const pw = lang === "en" ? (year ? "year" : "month") : lang === "hi" ? (year ? "वर्ष" : "महीने") : (year ? "ਸਾਲ" : "ਮਹੀਨੇ");
  const pws = lang === "en" ? (year ? "years" : "months") : lang === "hi" ? (year ? "वर्षों" : "महीनों") : (year ? "ਸਾਲਾਂ" : "ਮਹੀਨਿਆਂ");
  const surface = hashSeed(`${seed}:frame`) % 2;
  const L = (e: readonly string[], h: readonly string[], pa: readonly string[]) => { const a = lang === "en" ? e : lang === "hi" ? h : pa; return a[surface % a.length]!; };
  const T = (e: string, h: string, pa: string) => (lang === "en" ? e : lang === "hi" ? h : pa);
  const rnd = seededRandom(`${seed}:pick`);
  const seg = Math.floor(rnd() * 3);
  const ids = order([0, 1, 2, 3, 4], `${seed}:ids`);
  const [i, j, k, l] = ids as [number, number, number, number];
  let stem = "", answer = "", options: string[] = [], keyIdea = "", steps: string[] = [];

  switch (task) {
    case "DIRECT_SERIES_VALUE": {
      const v = S[seg][i]!;
      answer = String(v);
      stem = L(
        [`How many ${en.many} ${en.pred(nmE(seg))} in ${p(i)}?`, `In ${p(i)}, what was the number of ${npE(seg)}?`],
        [`${p(i)} में ${np(seg)} की ${q} कितनी थी?`, `${np(seg)} की ${q} ${p(i)} में कितनी थी?`],
        [`${p(i)} ਵਿੱਚ ${np(seg)} ਦੀ ${q} ਕਿੰਨੀ ਸੀ?`, `${np(seg)} ਦੀ ${q} ${p(i)} ਵਿੱਚ ਕਿੰਨੀ ਸੀ?`],
      );
      options = numOptions(v, [S[(seg + 1) % 3][i]!, S[(seg + 2) % 3][i]!, S[seg][(i + 1) % 5]!], seed);
      keyIdea = T(`Pick the line for ${nm(seg)} and read its point above ${p(i)}.`, `${nm(seg)} की रेखा चुनिए और ${p(i)} के ऊपर उसका बिंदु पढ़िए।`, `${nm(seg)} ਦੀ ਰੇਖਾ ਚੁਣੋ ਅਤੇ ${p(i)} ਦੇ ਉੱਪਰ ਉਸ ਦਾ ਬਿੰਦੂ ਪੜ੍ਹੋ।`);
      steps = [T(`${nm(seg)}, ${p(i)}: ${v}. So the answer is ${v}.`, `${nm(seg)}, ${p(i)}: ${v}। इसलिए उत्तर ${v} है।`, `${nm(seg)}, ${p(i)}: ${v}। ਇਸ ਲਈ ਉੱਤਰ ${v} ਹੈ।`)];
      break;
    }
    case "PERIOD_TOTAL": {
      const v = S[0][i]! + S[1][i]! + S[2][i]!;
      answer = String(v);
      stem = L(
        [`What was the total number of ${en.all} in ${p(i)}?`, `In ${p(i)}, what was the combined number of ${en.all.replace(/ together$/u, "")}?`],
        [`${p(i)} में ${pk.all} की कुल ${q} कितनी थी?`, `${pk.all} की कुल ${q} ${p(i)} में कितनी थी?`],
        [`${p(i)} ਵਿੱਚ ${pk.all} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`, `${pk.all} ਦੀ ਕੁੱਲ ${q} ${p(i)} ਵਿੱਚ ਕਿੰਨੀ ਸੀ?`],
      );
      options = numOptions(v, [v - S[2][i]!, v + 20, v - 20], seed);
      keyIdea = T(`Add the three points above ${p(i)}, one from each line.`, `${p(i)} के ऊपर तीनों रेखाओं के बिंदु पढ़िए और जोड़िए।`, `${p(i)} ਦੇ ਉੱਪਰ ਤਿੰਨਾਂ ਰੇਖਾਵਾਂ ਦੇ ਬਿੰਦੂ ਪੜ੍ਹੋ ਅਤੇ ਜੋੜੋ।`);
      steps = [`${S[0][i]} + ${S[1][i]} + ${S[2][i]} = ${v}${end}`];
      break;
    }
    case "SAME_PERIOD_DIFFERENCE": {
      const [x, y] = S[0][i]! >= S[1][i]! ? [0, 1] : [1, 0];
      const v = S[x][i]! - S[y][i]!;
      answer = String(v);
      stem = L(
        [`In ${p(i)}, how many more ${en.many} ${en.pred(nmE(x))} than ${en.than(nmE(y))}?`, `In ${p(i)}, what was the difference between the number of ${npE(x)} and ${npE(y)}?`],
        [`${p(i)} में ${np(x)} की ${q}, ${np(y)} की ${q} से कितनी अधिक थी?`, `${p(i)} में ${np(x)} और ${np(y)} की ${q} में कितना अंतर था?`],
        [`${p(i)} ਵਿੱਚ ${np(x)} ਦੀ ${q}, ${np(y)} ਦੀ ${q} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਸੀ?`, `${p(i)} ਵਿੱਚ ${np(x)} ਅਤੇ ${np(y)} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਸੀ?`],
      );
      options = numOptions(v, [S[x][i]! + S[y][i]!, Math.abs(S[x][(i + 1) % 5]! - S[y][(i + 1) % 5]!)], seed);
      keyIdea = T(`Take the two points above ${p(i)} and subtract the smaller from the larger.`, `${p(i)} के ऊपर दोनों रेखाओं के बिंदु पढ़िए और बड़े में से छोटा घटाइए।`, `${p(i)} ਦੇ ਉੱਪਰ ਦੋਵਾਂ ਰੇਖਾਵਾਂ ਦੇ ਬਿੰਦੂ ਪੜ੍ਹੋ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।`);
      steps = [`${nm(x)}: ${S[x][i]}, ${nm(y)}: ${S[y][i]}${end}`, `${S[x][i]} - ${S[y][i]} = ${v}${end}`];
      break;
    }
    case "WITHIN_SERIES_DIFFERENCE": {
      const [big, small] = S[seg][i]! >= S[seg][j]! ? [i, j] : [j, i];
      const v = S[seg][big]! - S[seg][small]!;
      answer = String(v);
      stem = L(
        [`How many more ${en.many} ${en.pred(nmE(seg))} in ${p(big)} than in ${p(small)}?`, `What was the difference between the number of ${npE(seg)} in ${p(i)} and in ${p(j)}?`],
        [`${p(big)} में ${np(seg)} की ${q}, ${p(small)} की तुलना में कितनी अधिक थी?`, `${p(i)} और ${p(j)} में ${np(seg)} की ${q} में कितना अंतर था?`],
        [`${p(big)} ਵਿੱਚ ${np(seg)} ਦੀ ${q}, ${p(small)} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੀ ਵੱਧ ਸੀ?`, `${p(i)} ਅਤੇ ${p(j)} ਵਿੱਚ ${np(seg)} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਸੀ?`],
      );
      options = numOptions(v, [S[seg][i]! + S[seg][j]!, Math.abs(S[(seg + 1) % 3][i]! - S[(seg + 1) % 3][j]!)], seed);
      keyIdea = T(`Stay on the ${nm(seg)} line, read the two points and subtract.`, `केवल ${nm(seg)} की रेखा पर दोनों बिंदु पढ़िए और घटाइए।`, `ਸਿਰਫ਼ ${nm(seg)} ਦੀ ਰੇਖਾ ਉੱਤੇ ਦੋਵੇਂ ਬਿੰਦੂ ਪੜ੍ਹੋ ਅਤੇ ਘਟਾਓ।`);
      steps = [`${p(i)}: ${S[seg][i]}, ${p(j)}: ${S[seg][j]}${end}`, `${S[seg][big]} - ${S[seg][small]} = ${v}${end}`];
      break;
    }
    case "WITHIN_SERIES_RATIO": {
      const pairs: [number, number][] = [];
      for (let a = 0; a < 5; a += 1) for (let b = 0; b < 5; b += 1) if (a !== b) pairs.push([a, b]);
      const [x, y] = tiers(order(pairs, `${seed}:rp`), [([a, b]) => ratioSize(S[seg][a]!, S[seg][b]!) <= 12, ([a, b]) => ratioSize(S[seg][a]!, S[seg][b]!) <= 25]);
      const a = S[seg][x]!, b = S[seg][y]!;
      answer = ratio(a, b);
      stem = L(
        [`What is the ratio of the number of ${npE(seg)} in ${p(x)} to that in ${p(y)}?`, `For ${en.label(nmE(seg))}, what is the ratio of the figure for ${p(x)} to the figure for ${p(y)}?`],
        [`${p(x)} में ${np(seg)} की ${q} का ${p(y)} में ${q} से अनुपात क्या है?`, `${np(seg)} की ${q} ${p(x)} और ${p(y)} में किस अनुपात में थी?`],
        [`${p(x)} ਵਿੱਚ ${np(seg)} ਦੀ ${q} ਦਾ ${p(y)} ਵਿੱਚ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${np(seg)} ਦੀ ${q} ${p(x)} ਅਤੇ ${p(y)} ਵਿੱਚ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`],
      );
      options = textOptions(answer, [ratio(b, a), ratio(a + 20, b), ratio(a, b + 20)], seed);
      const g = gcd(a, b);
      keyIdea = T(`Write the two figures as a ratio and divide both by their HCF.`, `दोनों आँकड़ों को अनुपात के रूप में लिखिए और दोनों को उनके म.स.प. से भाग दीजिए।`, `ਦੋਵਾਂ ਅੰਕੜਿਆਂ ਨੂੰ ਅਨੁਪਾਤ ਵਜੋਂ ਲਿਖੋ ਅਤੇ ਦੋਵਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`);
      steps = [`${p(x)}: ${a}, ${p(y)}: ${b}${end}`, T(`${a} : ${b}; dividing both by ${g} gives ${answer}.`, `${a} : ${b}; दोनों को ${g} से भाग देने पर ${answer} मिलता है।`, `${a} : ${b}; ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${answer} ਮਿਲਦਾ ਹੈ।`)];
      break;
    }
    case "SERIES_TOTAL":
    case "SERIES_AVERAGE": {
      const total = S[seg].reduce((s, v) => s + v, 0);
      const avg = total / 5;
      const isAvg = task === "SERIES_AVERAGE";
      answer = String(isAvg ? avg : total);
      stem = isAvg
        ? L(
          [`On average, how many ${en.many} ${en.pred(nmE(seg))} per ${pw} over the five ${pws} shown?`, `What was the average number of ${npE(seg)} per ${pw} from ${p(0)} to ${p(4)}?`],
          [`दिखाए गए पाँच ${pws} में ${np(seg)} की औसत ${q} प्रति ${pw} कितनी थी?`, `${p(0)} से ${p(4)} तक ${np(seg)} की औसत ${q} प्रति ${pw} कितनी रही?`],
          [`ਦਿਖਾਏ ਗਏ ਪੰਜ ${pws} ਵਿੱਚ ${np(seg)} ਦੀ ਔਸਤ ${q} ਪ੍ਰਤੀ ${pw} ਕਿੰਨੀ ਸੀ?`, `${p(0)} ਤੋਂ ${p(4)} ਤੱਕ ${np(seg)} ਦੀ ਔਸਤ ${q} ਪ੍ਰਤੀ ${pw} ਕਿੰਨੀ ਰਹੀ?`],
        )
        : L(
          [`How many ${en.many} ${en.pred(nmE(seg))} in all five ${pws} together?`, `What was the total number of ${npE(seg)} from ${p(0)} to ${p(4)}?`],
          [`पाँचों ${pws} में ${np(seg)} की कुल ${q} कितनी थी?`, `${p(0)} से ${p(4)} तक ${np(seg)} की कुल ${q} कितनी रही?`],
          [`ਪੰਜਾਂ ${pws} ਵਿੱਚ ${np(seg)} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`, `${p(0)} ਤੋਂ ${p(4)} ਤੱਕ ${np(seg)} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਰਹੀ?`],
        );
      options = isAvg
        ? numOptions(avg, [total / 4, S[seg][2]!, avg + 10], seed, 10)
        : numOptions(total, [total - S[seg][4]!, S[(seg + 1) % 3].reduce((s, v) => s + v, 0)], seed);
      keyIdea = isAvg
        ? T(`Add the five figures on the ${nm(seg)} line and divide by 5.`, `${nm(seg)} की रेखा के पाँचों आँकड़े जोड़िए और योग को 5 से भाग दीजिए।`, `${nm(seg)} ਦੀ ਰੇਖਾ ਦੇ ਪੰਜੇ ਅੰਕੜੇ ਜੋੜੋ ਅਤੇ ਜੋੜ ਨੂੰ 5 ਨਾਲ ਭਾਗ ਦਿਓ।`)
        : T(`Add the five figures on the ${nm(seg)} line.`, `${nm(seg)} की रेखा के पाँचों आँकड़े जोड़िए।`, `${nm(seg)} ਦੀ ਰੇਖਾ ਦੇ ਪੰਜੇ ਅੰਕੜੇ ਜੋੜੋ।`);
      steps = [`${S[seg].join(" + ")} = ${total}${end}`];
      if (isAvg) steps.push(`${total} ÷ 5 = ${avg}${end}`);
      break;
    }
    case "THREE_PERIOD_SERIES_TOTAL": {
      const ix = [i, j, k].sort((a, b) => a - b);
      const v = ix.reduce((s, t) => s + S[seg][t]!, 0);
      answer = String(v);
      stem = L(
        [`How many ${en.many} ${en.pred(nmE(seg))} in ${list(ix)} together?`, `What was the total number of ${npE(seg)} in ${list(ix)}?`],
        [`${list(ix)} में ${np(seg)} की कुल ${q} कितनी थी?`, `${list(ix)} को मिलाकर ${np(seg)} की ${q} कितनी थी?`],
        [`${list(ix)} ਵਿੱਚ ${np(seg)} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`, `${list(ix)} ਨੂੰ ਮਿਲਾ ਕੇ ${np(seg)} ਦੀ ${q} ਕਿੰਨੀ ਸੀ?`],
      );
      options = numOptions(v, [v - S[seg][ix[2]!]!, ix.reduce((s, t) => s + S[(seg + 1) % 3][t]!, 0)], seed);
      keyIdea = T(`Stay on the ${nm(seg)} line and add its figures for the three ${pws}.`, `केवल ${nm(seg)} की रेखा पर तीनों ${pws} के आँकड़े जोड़िए।`, `ਸਿਰਫ਼ ${nm(seg)} ਦੀ ਰੇਖਾ ਉੱਤੇ ਤਿੰਨਾਂ ${pws} ਦੇ ਅੰਕੜੇ ਜੋੜੋ।`);
      steps = [`${ix.map((t) => S[seg][t]).join(" + ")} = ${v}${end}`];
      break;
    }
    case "TWO_SERIES_GROUP_RATIO": {
      const cands: [number, number, number, number][] = [];
      for (let a = 0; a < 5; a += 1) for (let b = a + 1; b < 5; b += 1) for (let c = 0; c < 5; c += 1) for (let d = c + 1; d < 5; d += 1) cands.push([a, b, c, d]);
      const sz = (t: [number, number, number, number]) => ratioSize(S[0][t[0]]! + S[0][t[1]]!, S[1][t[2]]! + S[1][t[3]]!);
      const [a, b, c, d] = tiers(order(cands, `${seed}:gr`), [(t) => sz(t) <= 12 && S[0][t[0]]! + S[0][t[1]]! !== S[1][t[2]]! + S[1][t[3]]!, (t) => sz(t) <= 25]);
      const left = S[0][a]! + S[0][b]!, right = S[1][c]! + S[1][d]!;
      answer = ratio(left, right);
      const g = gcd(left, right);
      stem = L(
        [`What is the ratio of the total number of ${npE(0)} in ${p(a)} and ${p(b)} to the total number of ${npE(1)} in ${p(c)} and ${p(d)}?`, `Taking ${p(a)} and ${p(b)} for ${en.label(nmE(0))} and ${p(c)} and ${p(d)} for ${en.label(nmE(1))}, what is the ratio of the two totals?`],
        [`${p(a)} और ${p(b)} में ${np(0)} की कुल ${q} का ${p(c)} और ${p(d)} में ${np(1)} की कुल ${q} से अनुपात क्या है?`, `${np(0)} की ${p(a)} व ${p(b)} की कुल ${q} और ${np(1)} की ${p(c)} व ${p(d)} की कुल ${q} किस अनुपात में है?`],
        [`${p(a)} ਅਤੇ ${p(b)} ਵਿੱਚ ${np(0)} ਦੀ ਕੁੱਲ ${q} ਦਾ ${p(c)} ਅਤੇ ${p(d)} ਵਿੱਚ ${np(1)} ਦੀ ਕੁੱਲ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${np(0)} ਦੀ ${p(a)} ਤੇ ${p(b)} ਦੀ ਕੁੱਲ ${q} ਅਤੇ ${np(1)} ਦੀ ${p(c)} ਤੇ ${p(d)} ਦੀ ਕੁੱਲ ${q} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ?`],
      );
      options = textOptions(answer, [ratio(right, left), ratio(S[0][a]!, S[1][c]!), ratio(left + 20, right), ratio(left, right + 20)], seed);
      keyIdea = T(`Add each pair first, then divide both totals by their HCF.`, `पहले दोनों जोड़ियों के योग निकालिए, फिर दोनों योगों को उनके म.स.प. से भाग दीजिए।`, `ਪਹਿਲਾਂ ਦੋਵਾਂ ਜੋੜੀਆਂ ਦੇ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`);
      steps = [
        `${nm(0)}: ${S[0][a]} + ${S[0][b]} = ${left}${end}`,
        `${nm(1)}: ${S[1][c]} + ${S[1][d]} = ${right}${end}`,
        T(`${left} : ${right}; dividing both by ${g} gives ${answer}.`, `${left} : ${right}; दोनों को ${g} से भाग देने पर ${answer} मिलता है।`, `${left} : ${right}; ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${answer} ਮਿਲਦਾ ਹੈ।`),
      ];
      break;
    }
    case "GRAND_TOTAL": {
      const rows = [0, 1, 2].map((s) => S[s].reduce((t, v) => t + v, 0));
      const v = rows[0]! + rows[1]! + rows[2]!;
      answer = String(v);
      stem = L(
        [`What was the total number of ${en.all} over all five ${pws}?`, `From ${p(0)} to ${p(4)}, what was the combined number of ${en.all.replace(/ together$/u, "")}?`],
        [`पाँचों ${pws} में ${pk.all} की कुल ${q} कितनी थी?`, `${p(0)} से ${p(4)} तक ${pk.all} की कुल ${q} कितनी रही?`],
        [`ਪੰਜਾਂ ${pws} ਵਿੱਚ ${pk.all} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`, `${p(0)} ਤੋਂ ${p(4)} ਤੱਕ ${pk.all} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਰਹੀ?`],
      );
      options = numOptions(v, [v - rows[2]!, v + 100, v - 100], seed);
      keyIdea = T(`Total each line, then add the three totals.`, `हर रेखा का योग निकालिए, फिर तीनों योग जोड़िए।`, `ਹਰ ਰੇਖਾ ਦਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਤਿੰਨੇ ਜੋੜ ਜੋੜੋ।`);
      steps = [...[0, 1, 2].map((s) => `${nm(s)}: ${S[s].join(" + ")} = ${rows[s]}${end}`), `${rows.join(" + ")} = ${v}${end}`];
      break;
    }
    case "CROSS_SERIES_FOUR_VALUE_TOTAL": {
      const x = seg, y = (seg + 1) % 3;
      const [a, b] = [i, j].sort((s, t) => s - t) as [number, number];
      const [c, d] = [k, l].sort((s, t) => s - t) as [number, number];
      const left = S[x][a]! + S[x][b]!, right = S[y][c]! + S[y][d]!;
      const v = left + right;
      answer = String(v);
      stem = L(
        [`What was the total number of ${npE(x)} in ${p(a)} and ${p(b)} and ${npE(y)} in ${p(c)} and ${p(d)}?`, `If the ${en.label(nmE(x))} figures for ${p(a)} and ${p(b)} are added to the ${en.label(nmE(y))} figures for ${p(c)} and ${p(d)}, what is the total?`],
        [`${p(a)} और ${p(b)} में ${np(x)} की ${q} तथा ${p(c)} और ${p(d)} में ${np(y)} की ${q} मिलाकर कितनी है?`, `${np(x)} (${p(a)}, ${p(b)}) और ${np(y)} (${p(c)}, ${p(d)}) की ${q} मिलाकर कितनी होती है?`],
        [`${p(a)} ਅਤੇ ${p(b)} ਵਿੱਚ ${np(x)} ਦੀ ${q} ਅਤੇ ${p(c)} ਅਤੇ ${p(d)} ਵਿੱਚ ${np(y)} ਦੀ ${q} ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਹੈ?`, `${np(x)} (${p(a)}, ${p(b)}) ਅਤੇ ${np(y)} (${p(c)}, ${p(d)}) ਦੀ ${q} ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਬਣਦੀ ਹੈ?`],
      );
      options = numOptions(v, [S[x][a]! + S[x][b]! + S[x][c]! + S[x][d]!, S[y][a]! + S[y][b]! + S[y][c]! + S[y][d]!, v - S[y][d]!], seed);
      keyIdea = T(`Take each point from its own line, then add the four figures.`, `चारों बिंदु सही रेखा से पढ़िए, फिर जोड़िए।`, `ਚਾਰੇ ਬਿੰਦੂ ਸਹੀ ਰੇਖਾ ਤੋਂ ਪੜ੍ਹੋ, ਫਿਰ ਜੋੜੋ।`);
      steps = [`${nm(x)}: ${S[x][a]} + ${S[x][b]} = ${left}${end}`, `${nm(y)}: ${S[y][c]} + ${S[y][d]} = ${right}${end}`, `${left} + ${right} = ${v}${end}`];
      break;
    }
    case "WITHIN_SERIES_PERCENT_CHANGE": {
      const opts: [number, number, number][] = [];
      for (let s = 0; s < 3; s += 1) for (let a = 0; a < 5; a += 1) for (let b = a + 1; b < 5; b += 1) if (S[s][b]! > S[s][a]!) opts.push([s, a, b]);
      const pc = ([s, a, b]: [number, number, number]) => ((S[s][b]! - S[s][a]!) * 100) / S[s][a]!;
      const ex = ([s, a, b]: [number, number, number]) => exactPercent(S[s][b]! - S[s][a]!, S[s][a]!);
      const [s, a, b] = tiers(order(opts, `${seed}:pc`), [(t) => ex(t) && pc(t) >= 10, (t) => ex(t) && pc(t) >= 5, (t) => pc(t) >= 10]);
      const d = S[s][b]! - S[s][a]!;
      const exact = exactPercent(d, S[s][a]!);
      const pct = Math.round((d * 100) / S[s][a]!);
      answer = `${pct}%`;
      const what = exact ? T("what", "", "") : T("approximately what", "लगभग ", "ਲਗਭਗ ");
      stem = L(
        [`By ${what} percent did the number of ${npE(s)} increase from ${p(a)} to ${p(b)}?`, `The number of ${npE(s)} went up from ${p(a)} to ${p(b)}. By ${what} percent did it go up?`],
        [`${p(a)} से ${p(b)} तक ${np(s)} की ${q} में ${what}कितने प्रतिशत की वृद्धि हुई?`, `${p(b)} में ${np(s)} की ${q}, ${p(a)} की तुलना में ${what}कितने प्रतिशत अधिक थी?`],
        [`${p(a)} ਤੋਂ ${p(b)} ਤੱਕ ${np(s)} ਦੀ ${q} ਵਿੱਚ ${what}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਹੋਇਆ?`, `${p(b)} ਵਿੱਚ ${np(s)} ਦੀ ${q}, ${p(a)} ਦੇ ਮੁਕਾਬਲੇ ${what}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`],
      );
      const traps = [Math.round((d * 100) / S[s][b]!), Math.round((S[s][b]! * 100) / S[s][a]!), pct + 5, pct - 5, pct + 10, pct * 2, pct + 15].filter((t, m, all) => t > 0 && t !== pct && all.indexOf(t) === m);
      options = textOptions(answer, traps.map((t) => `${t}%`), seed);
      keyIdea = T(`Percent increase = increase ÷ earlier figure × 100.`, `प्रतिशत वृद्धि = वृद्धि ÷ पहले का आँकड़ा × 100।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ਵਾਧਾ ÷ ਪਹਿਲਾਂ ਵਾਲਾ ਅੰਕੜਾ × 100।`);
      steps = [
        `${nm(s)}, ${p(a)}: ${S[s][a]}, ${p(b)}: ${S[s][b]}${end}`,
        T(`Increase = ${S[s][b]} - ${S[s][a]} = ${d}.`, `वृद्धि = ${S[s][b]} - ${S[s][a]} = ${d}।`, `ਵਾਧਾ = ${S[s][b]} - ${S[s][a]} = ${d}।`),
        exact ? `${d} ÷ ${S[s][a]} × 100 = ${answer}${end}` : `${d} ÷ ${S[s][a]} × 100 = ${Math.round((d * 10000) / S[s][a]!) / 100} ≈ ${answer}${end}`,
      ];
      break;
    }
  }
  const correctIndex = options.indexOf(answer);
  if (correctIndex < 0) throw new Error("DI-004 multi-line answer drift");
  return { questionId: `DI-004-MULTI:${seed}:Q${index + 1}`, kind: task, difficulty, stem, options, correctIndex, answer, explanation: { keyIdea, steps } };
}

export const DI004_MULTI_TASKS = Object.freeze([...TASKS.easy, ...TASKS.medium, ...TASKS.hard]);
export const DI004_MULTI_CONTEXT_COUNT = CONTEXTS.length;
