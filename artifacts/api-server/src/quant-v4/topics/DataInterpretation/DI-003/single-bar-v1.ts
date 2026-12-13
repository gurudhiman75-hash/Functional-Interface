import { hashSeed } from "../DI-001/exact";

/**
 * DI-003 single-series bar chart.
 *
 * Every language is written on its own: the English, Hindi and Punjabi stems and
 * explanations below are separate templates, not translations of one another.
 * Data comes from real-looking situations (bank branches, years, months, library
 * subjects, factory towns) with exam-style numbers that are not all multiples of 20.
 */
export type Di003SingleExamProfile = "SSC_CGL_TIER_I" | "BANKING_PRELIMS";
export type Di003SingleDifficulty = "Easy" | "Medium" | "Hard";
export type Di003SingleLanguage = "en" | "hi" | "pa";
export type Di003SingleTask =
  | "DIRECT_VALUE" | "HIGHEST_VALUE" | "LOWEST_VALUE"
  | "CATEGORY_DIFFERENCE" | "CATEGORY_RATIO" | "THREE_CATEGORY_TOTAL" | "THREE_CATEGORY_AVERAGE" | "SHARE_OF_TOTAL"
  | "SERIES_TOTAL" | "TWO_GROUP_RATIO" | "FOUR_CATEGORY_TOTAL" | "REMAINDER_AFTER_TWO" | "PERCENT_MORE";

export type Di003SingleStimulus = Readonly<{
  kind: "SINGLE_BAR"; title: string; instruction: string; seriesLabel: string; unit: string;
  points: readonly Readonly<{ category: string; value: number }>[];
}>;
export type Di003SingleQuestion = Readonly<{
  questionId: string; kind: Di003SingleTask; difficulty: Di003SingleDifficulty; stem: string; options: readonly string[];
  correctIndex: number; answer: string; explanation: Readonly<{ keyIdea: string; steps: readonly string[] }>;
}>;
export type Di003SingleSet = Readonly<{
  packageId: "DI-003"; mode: "SINGLE_SERIES_BAR_V1"; seed: string; examProfile: Di003SingleExamProfile; language: Di003SingleLanguage;
  contextId: string; stimulus: Di003SingleStimulus; questions: readonly Di003SingleQuestion[];
}>;

type Names = Readonly<{ en: string; hi: string; pa: string }>;
type EnPhrases = Readonly<{
  title: string; series: string; unit: string; verb: string; which: string; pre: string; one: string; many: string; all: string; others: string;
}>;
type IndicPhrases = Readonly<{
  title: string; series: string; unit: string; kitne: string; verb: string; which: string; at: string; listTail: string; all: string; rest: string; counted: string; adjective: string;
}>;
type Context = Readonly<{ id: string; step: number; kMin: number; kMax: number; ordered: boolean; names: readonly Names[]; en: EnPhrases; hi: IndicPhrases; pa: IndicPhrases }>;

const n = (en: string, hi: string, pa: string): Names => ({ en, hi, pa });
const CONTEXTS: readonly Context[] = [
  {
    id: "BRANCH_HOME_LOANS", step: 5, kMin: 24, kMax: 96, ordered: false,
    names: [n("Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"), n("Jalandhar", "जालंधर", "ਜਲੰਧਰ"), n("Patiala", "पटियाला", "ਪਟਿਆਲਾ"), n("Amritsar", "अमृतसर", "ਅੰਮ੍ਰਿਤਸਰ"), n("Bathinda", "बठिंडा", "ਬਠਿੰਡਾ"), n("Mohali", "मोहाली", "ਮੋਹਾਲੀ"), n("Karnal", "करनाल", "ਕਰਨਾਲ"), n("Ambala", "अंबाला", "ਅੰਬਾਲਾ"), n("Hisar", "हिसार", "ਹਿਸਾਰ"), n("Panipat", "पानीपत", "ਪਾਨੀਪਤ")],
    en: { title: "Home loans sanctioned by five branches of a bank", series: "Home loans", unit: "loans", verb: "sanctioned", which: "At which branch", pre: "at the", one: " branch", many: " branches", all: "at all five branches", others: "at the branches other than" },
    hi: { title: "एक बैंक की पाँच शाखाओं द्वारा स्वीकृत गृह ऋण", series: "गृह ऋण", unit: "ऋण", kitne: "कितने", verb: "स्वीकृत हुए", which: "किस शाखा में", at: " में", listTail: " शाखाओं", all: "पाँचों शाखाओं", rest: "शेष शाखाओं", counted: "स्वीकृत ऋणों की संख्या", adjective: "स्वीकृत ऋणों" },
    pa: { title: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵੱਲੋਂ ਮਨਜ਼ੂਰ ਘਰ ਕਰਜ਼ੇ", series: "ਘਰ ਕਰਜ਼ੇ", unit: "ਕਰਜ਼ੇ", kitne: "ਕਿੰਨੇ", verb: "ਮਨਜ਼ੂਰ ਹੋਏ", which: "ਕਿਸ ਸ਼ਾਖਾ ਵਿੱਚ", at: " ਵਿੱਚ", listTail: " ਸ਼ਾਖਾਵਾਂ", all: "ਪੰਜਾਂ ਸ਼ਾਖਾਵਾਂ", rest: "ਬਾਕੀ ਸ਼ਾਖਾਵਾਂ", counted: "ਮਨਜ਼ੂਰ ਕਰਜ਼ਿਆਂ ਦੀ ਗਿਣਤੀ", adjective: "ਮਨਜ਼ੂਰ ਕਰਜ਼ਿਆਂ" },
  },
  {
    id: "DEALER_CAR_SALES", step: 10, kMin: 30, kMax: 120, ordered: true,
    names: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"].map((y) => n(y, y, y)),
    en: { title: "Cars sold by a dealer over five years", series: "Cars sold", unit: "cars", verb: "sold", which: "In which year", pre: "in", one: "", many: "", all: "in the five years", others: "in the years other than" },
    hi: { title: "पाँच वर्षों में एक डीलर द्वारा बेची गई कारें", series: "बिकी कारें", unit: "कारें", kitne: "कितनी", verb: "बिकीं", which: "किस वर्ष", at: " में", listTail: "", all: "पाँचों वर्षों", rest: "शेष वर्षों", counted: "बिकी कारों की संख्या", adjective: "बिकी कारों" },
    pa: { title: "ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਇੱਕ ਡੀਲਰ ਵੱਲੋਂ ਵੇਚੀਆਂ ਕਾਰਾਂ", series: "ਵਿਕੀਆਂ ਕਾਰਾਂ", unit: "ਕਾਰਾਂ", kitne: "ਕਿੰਨੀਆਂ", verb: "ਵਿਕੀਆਂ", which: "ਕਿਸ ਸਾਲ", at: " ਵਿੱਚ", listTail: "", all: "ਪੰਜਾਂ ਸਾਲਾਂ", rest: "ਬਾਕੀ ਸਾਲਾਂ", counted: "ਵਿਕੀਆਂ ਕਾਰਾਂ ਦੀ ਗਿਣਤੀ", adjective: "ਵਿਕੀਆਂ ਕਾਰਾਂ" },
  },
  {
    id: "MUSEUM_VISITORS", step: 50, kMin: 20, kMax: 96, ordered: true,
    names: [n("January", "जनवरी", "ਜਨਵਰੀ"), n("February", "फ़रवरी", "ਫ਼ਰਵਰੀ"), n("March", "मार्च", "ਮਾਰਚ"), n("April", "अप्रैल", "ਅਪ੍ਰੈਲ"), n("May", "मई", "ਮਈ"), n("June", "जून", "ਜੂਨ"), n("July", "जुलाई", "ਜੁਲਾਈ"), n("August", "अगस्त", "ਅਗਸਤ"), n("September", "सितंबर", "ਸਤੰਬਰ"), n("October", "अक्टूबर", "ਅਕਤੂਬਰ"), n("November", "नवंबर", "ਨਵੰਬਰ"), n("December", "दिसंबर", "ਦਸੰਬਰ")],
    en: { title: "Visitors to a science museum in five months", series: "Visitors", unit: "visitors", verb: "recorded", which: "In which month", pre: "in", one: "", many: "", all: "in the five months", others: "in the months other than" },
    hi: { title: "पाँच महीनों में एक विज्ञान संग्रहालय में आए दर्शक", series: "दर्शक", unit: "दर्शक", kitne: "कितने", verb: "आए", which: "किस महीने में", at: " में", listTail: "", all: "पाँचों महीनों", rest: "शेष महीनों", counted: "आए दर्शकों की संख्या", adjective: "आए दर्शकों" },
    pa: { title: "ਪੰਜ ਮਹੀਨਿਆਂ ਵਿੱਚ ਇੱਕ ਵਿਗਿਆਨ ਅਜਾਇਬਘਰ ਵਿੱਚ ਆਏ ਦਰਸ਼ਕ", series: "ਦਰਸ਼ਕ", unit: "ਦਰਸ਼ਕ", kitne: "ਕਿੰਨੇ", verb: "ਆਏ", which: "ਕਿਸ ਮਹੀਨੇ", at: " ਵਿੱਚ", listTail: "", all: "ਪੰਜਾਂ ਮਹੀਨਿਆਂ", rest: "ਬਾਕੀ ਮਹੀਨਿਆਂ", counted: "ਆਏ ਦਰਸ਼ਕਾਂ ਦੀ ਗਿਣਤੀ", adjective: "ਆਏ ਦਰਸ਼ਕਾਂ" },
  },
  {
    id: "LIBRARY_BOOKS", step: 5, kMin: 30, kMax: 110, ordered: false,
    names: [n("History", "इतिहास", "ਇਤਿਹਾਸ"), n("Physics", "भौतिकी", "ਭੌਤਿਕ ਵਿਗਿਆਨ"), n("Mathematics", "गणित", "ਗਣਿਤ"), n("Economics", "अर्थशास्त्र", "ਅਰਥ ਸ਼ਾਸਤਰ"), n("Geography", "भूगोल", "ਭੂਗੋਲ"), n("Chemistry", "रसायन विज्ञान", "ਰਸਾਇਣ ਵਿਗਿਆਨ"), n("Biology", "जीव विज्ञान", "ਜੀਵ ਵਿਗਿਆਨ"), n("Political Science", "राजनीति विज्ञान", "ਰਾਜਨੀਤੀ ਸ਼ਾਸਤਰ")],
    en: { title: "Books issued by a college library in five subjects", series: "Books issued", unit: "books", verb: "issued", which: "In which subject", pre: "in", one: "", many: "", all: "in the five subjects", others: "in the subjects other than" },
    hi: { title: "एक कॉलेज पुस्तकालय से पाँच विषयों में जारी पुस्तकें", series: "जारी पुस्तकें", unit: "पुस्तकें", kitne: "कितनी", verb: "जारी हुईं", which: "किस विषय की", at: " की", listTail: "", all: "पाँचों विषयों", rest: "शेष विषयों", counted: "जारी पुस्तकों की संख्या", adjective: "जारी पुस्तकों" },
    pa: { title: "ਇੱਕ ਕਾਲਜ ਲਾਇਬ੍ਰੇਰੀ ਤੋਂ ਪੰਜ ਵਿਸ਼ਿਆਂ ਦੀਆਂ ਜਾਰੀ ਕਿਤਾਬਾਂ", series: "ਜਾਰੀ ਕਿਤਾਬਾਂ", unit: "ਕਿਤਾਬਾਂ", kitne: "ਕਿੰਨੀਆਂ", verb: "ਜਾਰੀ ਹੋਈਆਂ", which: "ਕਿਸ ਵਿਸ਼ੇ ਦੀਆਂ", at: " ਦੀਆਂ", listTail: "", all: "ਪੰਜਾਂ ਵਿਸ਼ਿਆਂ", rest: "ਬਾਕੀ ਵਿਸ਼ਿਆਂ", counted: "ਜਾਰੀ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ", adjective: "ਜਾਰੀ ਕਿਤਾਬਾਂ" },
  },
  {
    id: "BICYCLE_PLANTS", step: 25, kMin: 20, kMax: 96, ordered: false,
    names: [n("Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"), n("Sonipat", "सोनीपत", "ਸੋਨੀਪਤ"), n("Noida", "नोएडा", "ਨੋਇਡਾ"), n("Pune", "पुणे", "ਪੁਣੇ"), n("Chennai", "चेन्नई", "ਚੇਨਈ"), n("Rajpura", "राजपुरा", "ਰਾਜਪੁਰਾ"), n("Indore", "इंदौर", "ਇੰਦੌਰ"), n("Nashik", "नासिक", "ਨਾਸਿਕ")],
    en: { title: "Bicycles made at five plants of a company in a week", series: "Bicycles made", unit: "bicycles", verb: "made", which: "At which plant", pre: "at the", one: " plant", many: " plants", all: "at all five plants", others: "at the plants other than" },
    hi: { title: "एक सप्ताह में एक कंपनी के पाँच संयंत्रों में बनी साइकिलें", series: "बनी साइकिलें", unit: "साइकिलें", kitne: "कितनी", verb: "बनीं", which: "किस संयंत्र में", at: " में", listTail: " संयंत्रों", all: "पाँचों संयंत्रों", rest: "शेष संयंत्रों", counted: "बनी साइकिलों की संख्या", adjective: "बनी साइकिलों" },
    pa: { title: "ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਕੰਪਨੀ ਦੇ ਪੰਜ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣੇ ਸਾਈਕਲ", series: "ਬਣੇ ਸਾਈਕਲ", unit: "ਸਾਈਕਲ", kitne: "ਕਿੰਨੇ", verb: "ਬਣੇ", which: "ਕਿਸ ਪਲਾਂਟ ਵਿੱਚ", at: " ਵਿੱਚ", listTail: " ਪਲਾਂਟਾਂ", all: "ਪੰਜਾਂ ਪਲਾਂਟਾਂ", rest: "ਬਾਕੀ ਪਲਾਂਟਾਂ", counted: "ਬਣੇ ਸਾਈਕਲਾਂ ਦੀ ਗਿਣਤੀ", adjective: "ਬਣੇ ਸਾਈਕਲਾਂ" },
  },
];
// Branch names in Hindi/Punjabi need the word for branch after the town.
const HI_ONE: Record<string, string> = { BRANCH_HOME_LOANS: " शाखा", BICYCLE_PLANTS: " संयंत्र" };
const PA_ONE: Record<string, string> = { BRANCH_HOME_LOANS: " ਸ਼ਾਖਾ", BICYCLE_PLANTS: " ਪਲਾਂਟ" };

const EASY: readonly Di003SingleTask[] = ["DIRECT_VALUE", "HIGHEST_VALUE", "LOWEST_VALUE"];
const MEDIUM: readonly Di003SingleTask[] = ["CATEGORY_DIFFERENCE", "CATEGORY_RATIO", "THREE_CATEGORY_TOTAL", "THREE_CATEGORY_AVERAGE", "SHARE_OF_TOTAL"];
const HARD: readonly Di003SingleTask[] = ["SERIES_TOTAL", "TWO_GROUP_RATIO", "FOUR_CATEGORY_TOTAL", "REMAINDER_AFTER_TWO", "PERCENT_MORE"];

function pick<T>(a: readonly T[], seed: string): T { return a[hashSeed(seed) % a.length]!; }
function shuffle<T>(a: readonly T[], seed: string) { return [...a].sort((x, y) => hashSeed(`${seed}:${JSON.stringify(x)}`) - hashSeed(`${seed}:${JSON.stringify(y)}`)); }
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : Math.abs(a) || 1; }
function ratio(a: number, b: number) { const g = gcd(a, b); return `${a / g}:${b / g}`; }
const smallRatio = (a: number, b: number) => a !== b && Math.max(a, b) / gcd(a, b) <= 25;
const exactPercentMore = (hi: number, lo: number) => hi > lo && ((hi - lo) * 100) % lo === 0 && (hi - lo) * 100 / lo >= 10;
const exactShare = (part: number, whole: number) => (part * 100) % whole === 0;

type Data = Readonly<{ context: Context; picked: readonly Names[]; values: readonly number[] }>;

function pairs(): [number, number][] { const out: [number, number][] = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) out.push([a, b]); return out; }
function quads(): [number, number, number, number][] { const out: [number, number, number, number][] = []; for (const [a, b] of pairs()) for (const [c, d] of pairs()) if (new Set([a, b, c, d]).size === 4 && a < c) out.push([a, b, c, d]); return out; }
function triples(): [number, number, number][] { const out: [number, number, number][] = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) out.push([a, b, c]); return out; }

function buildData(seed: string): Data {
  const context = pick(CONTEXTS, `${seed}:ctx`);
  const start = hashSeed(`${seed}:start`) % (context.names.length - 4);
  const picked = context.ordered ? context.names.slice(start, start + 5) : shuffle(context.names, `${seed}:names`).slice(0, 5);
  for (let attempt = 0; attempt < 500; attempt++) {
    const r = (i: number) => context.kMin + (hashSeed(`${seed}:v:${attempt}:${i}`) % (context.kMax - context.kMin + 1));
    const values = [0, 1, 2, 3, 4].map((i) => r(i) * context.step);
    if (new Set(values).size < 5) continue;
    if (!triples().some((t) => t.reduce((s, i) => s + values[i]!, 0) % 3 === 0)) continue;
    if (!pairs().some(([a, b]) => smallRatio(values[a]!, values[b]!))) continue;
    if (!quads().some(([a, b, c, d]) => smallRatio(values[a]! + values[b]!, values[c]! + values[d]!))) continue;
    if (!pairs().some(([a, b]) => exactPercentMore(Math.max(values[a]!, values[b]!), Math.min(values[a]!, values[b]!)))) continue;
    const total = values.reduce((s, v) => s + v, 0);
    if (!values.some((v) => exactShare(v, total))) continue;
    return { context, picked, values };
  }
  throw new Error(`DI-003 single bar could not build exam data for ${seed}.`);
}

function stimulusFor(data: Data, lang: Di003SingleLanguage): Di003SingleStimulus {
  const c = data.context, p = c[lang];
  const instruction = lang === "en" ? "Study the bar chart and answer the questions that follow." : lang === "hi" ? "दिए गए दंड आलेख का अध्ययन कीजिए और नीचे दिए प्रश्नों के उत्तर दीजिए।" : "ਦਿੱਤੇ ਗਏ ਬਾਰ ਗ੍ਰਾਫ਼ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਲੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  return { kind: "SINGLE_BAR", title: p.title, instruction, seriesLabel: p.series, unit: p.unit, points: data.picked.map((names, i) => ({ category: names[lang], value: data.values[i]! })) };
}

/** Language-specific phrase helpers. */
function phrases(data: Data, lang: Di003SingleLanguage) {
  const c = data.context;
  const name = (i: number) => data.picked[i]![lang];
  const joinList = (items: string[], and: string) => items.length === 1 ? items[0]! : `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
  if (lang === "en") {
    const e = c.en;
    const at = (i: number) => `${e.pre} ${name(i)}${e.one}`;
    const atMany = (ids: number[]) => `${e.pre} ${joinList(ids.map(name), "and")}${e.many}`;
    const label = (i: number) => (e.one ? `${name(i)}${e.one}` : name(i));
    const list = (ids: number[]) => joinList(ids.map(name), "and");
    return { name, label, at, atMany, joinList, list };
  }
  const p = c[lang];
  const one = (lang === "hi" ? HI_ONE : PA_ONE)[c.id] ?? "";
  const label = (i: number) => `${name(i)}${one}`;
  const at = (i: number) => `${label(i)}${p.at}`;
  const and = lang === "hi" ? "और" : "ਅਤੇ";
  const list = (ids: number[]) => `${joinList(ids.map(name), and)}${p.listTail}`;
  const atMany = (ids: number[]) => `${list(ids)}${p.at}`;
  return { name, label, at, atMany, joinList, list };
}

type Built = { stem: string; answer: string; candidates: string[]; keyIdea: string; steps: string[]; numeric?: number; percent?: boolean };

function numericOptions(answer: number, candidates: number[], count: number, step: number, seed: string, suffix = ""): string[] {
  const out: number[] = [answer];
  for (const value of candidates) if (Number.isInteger(value) && value > 0 && !out.includes(value) && out.length < count) out.push(value);
  for (const k of shuffle([1, -1, 2, -2, 3, 4, -3], `${seed}:near`)) {
    if (out.length >= count) break;
    const value = answer + k * step;
    if (value > 0 && !out.includes(value)) out.push(value);
  }
  for (let k = 5; out.length < count; k++) if (!out.includes(answer + k * step)) out.push(answer + k * step);
  return shuffle(out.map((v) => `${v}${suffix}`), `${seed}:options`);
}
function ratioOptions(a: number, b: number, others: [number, number][], count: number, seed: string): string[] {
  const answer = ratio(a, b);
  const pool = [ratio(b, a), ...others.map(([x, y]) => ratio(x, y)), ratio(a, a + b), ratio(a + b, b)];
  const out = [answer];
  for (const r of pool) if (!out.includes(r) && out.length < count) out.push(r);
  const [p, q] = answer.split(":").map(Number) as [number, number];
  for (let d = 1; out.length < count; d++) for (const r of [`${p + d}:${q}`, `${p}:${q + d}`]) if (!out.includes(r) && out.length < count && gcd(p + d, q) === 1) out.push(r);
  return shuffle(out, `${seed}:options`);
}

function question(task: Di003SingleTask, difficulty: Di003SingleDifficulty, data: Data, lang: Di003SingleLanguage, seed: string, index: number, count: 4 | 5): Di003SingleQuestion {
  const v = data.values, step = data.context.step, P = phrases(data, lang);
  const ids = shuffle([0, 1, 2, 3, 4], `${seed}:ids`);
  const total = v.reduce((s, x) => s + x, 0);
  const en = data.context.en, ind = lang === "en" ? undefined : data.context[lang];
  const t = (e: string, h: string, p: string) => (lang === "en" ? e : lang === "hi" ? h : p);
  let stem = "", answer = "", options: string[] = [], keyIdea = "", steps: string[] = [];

  if (task === "DIRECT_VALUE") {
    const i = ids[0]!;
    stem = t(`How many ${en.unit} were ${en.verb} ${P.at(i)}?`, `${P.at(i)} ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`, `${P.at(i)} ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`);
    answer = String(v[i]);
    options = numericOptions(v[i]!, ids.slice(1).map((j) => v[j]!), count, step, seed);
    keyIdea = t(`Find the bar for ${P.label(i)} and read the number written on top of it.`, `${P.label(i)} वाले दंड के ऊपर लिखी संख्या ही उत्तर है।`, `${P.label(i)} ਵਾਲੇ ਬਾਰ ਦੇ ਉੱਪਰ ਲਿਖੀ ਗਿਣਤੀ ਹੀ ਉੱਤਰ ਹੈ।`);
    steps = [t(`The bar for ${P.label(i)} shows ${v[i]}.`, `${P.label(i)} का दंड ${v[i]} दिखाता है।`, `${P.label(i)} ਦਾ ਬਾਰ ${v[i]} ਦਿਖਾਉਂਦਾ ਹੈ।`)];
  } else if (task === "HIGHEST_VALUE" || task === "LOWEST_VALUE") {
    const high = task === "HIGHEST_VALUE";
    const order = [0, 1, 2, 3, 4].sort((a, b) => (high ? v[b]! - v[a]! : v[a]! - v[b]!));
    const best = order[0]!;
    stem = t(
      `${en.which} were the ${high ? "most" : "fewest"} ${en.unit} ${en.verb}?`,
      `${ind?.which} सबसे ${high ? "अधिक" : "कम"} ${ind?.unit} ${ind?.verb}?`,
      `${ind?.which} ਸਭ ਤੋਂ ${high ? "ਵੱਧ" : "ਘੱਟ"} ${ind?.unit} ${ind?.verb}?`,
    );
    answer = P.label(best);
    options = shuffle(order.slice(0, count), `${seed}:options`).map(P.label);
    keyIdea = t(`Compare the heights of the bars; the ${high ? "tallest" : "shortest"} bar gives the answer.`, `सभी दंडों की ऊँचाई की तुलना कीजिए; सबसे ${high ? "ऊँचा" : "छोटा"} दंड उत्तर देता है।`, `ਸਾਰੇ ਬਾਰਾਂ ਦੀ ਉਚਾਈ ਦੀ ਤੁਲਨਾ ਕਰੋ; ਸਭ ਤੋਂ ${high ? "ਉੱਚਾ" : "ਛੋਟਾ"} ਬਾਰ ਉੱਤਰ ਦਿੰਦਾ ਹੈ।`);
    const listing = order.map((i) => `${P.label(i)} (${v[i]})`).join(", ");
    steps = [
      t(`From ${high ? "highest" : "lowest"}: ${listing}.`, `${high ? "सबसे अधिक" : "सबसे कम"} से क्रम: ${listing}।`, `${high ? "ਸਭ ਤੋਂ ਵੱਧ" : "ਸਭ ਤੋਂ ਘੱਟ"} ਤੋਂ ਕ੍ਰਮ: ${listing}।`),
      t(`${high ? "Highest" : "Lowest"}: ${answer}, with ${v[best]}.`, `सबसे ${high ? "अधिक" : "कम"}: ${answer}, संख्या ${v[best]}।`, `ਸਭ ਤੋਂ ${high ? "ਵੱਧ" : "ਘੱਟ"}: ${answer}, ਗਿਣਤੀ ${v[best]}।`),
    ];
  } else if (task === "CATEGORY_DIFFERENCE") {
    const [a, b] = [ids[0]!, ids[1]!], hi = v[a]! > v[b]! ? a : b, lo = hi === a ? b : a, d = v[hi]! - v[lo]!;
    stem = t(
      `How many more ${en.unit} were ${en.verb} ${P.at(hi)} than ${P.at(lo)}?`,
      `${P.label(lo)} की तुलना में ${P.at(hi)} ${ind?.kitne} अधिक ${ind?.unit} ${ind?.verb}?`,
      `${P.label(lo)} ਦੇ ਮੁਕਾਬਲੇ ${P.at(hi)} ${ind?.kitne} ਵੱਧ ${ind?.unit} ${ind?.verb}?`,
    );
    answer = String(d);
    options = numericOptions(d, [v[hi]! + v[lo]!, Math.abs(v[ids[2]!]! - v[lo]!), Math.abs(v[hi]! - v[ids[2]!]!)], count, step, seed);
    keyIdea = t("The difference between two bars is the larger value minus the smaller value.", "दो दंडों का अंतर = बड़ा मान − छोटा मान।", "ਦੋ ਬਾਰਾਂ ਦਾ ਫ਼ਰਕ = ਵੱਡਾ ਮੁੱਲ − ਛੋਟਾ ਮੁੱਲ।");
    steps = [
      `${P.label(hi)} = ${v[hi]}, ${P.label(lo)} = ${v[lo]}${t(".", "।", "।")}`,
      `${t("Difference", "अंतर", "ਫ਼ਰਕ")} = ${v[hi]} − ${v[lo]} = ${d}${t(".", "।", "।")}`,
    ];
  } else if (task === "CATEGORY_RATIO" || task === "TWO_GROUP_RATIO") {
    const single = task === "CATEGORY_RATIO";
    if (single) {
      const choice = shuffle(pairs().filter(([a, b]) => smallRatio(v[a]!, v[b]!)), `${seed}:pair`)[0]!;
      const [a, b] = hashSeed(`${seed}:flip`) % 2 ? [choice[1], choice[0]] : choice;
      stem = t(
        `What is the ratio of the ${en.unit} ${en.verb} ${P.at(a)} to those ${en.verb} ${P.at(b)}?`,
        `${P.label(a)} और ${P.label(b)} में ${ind?.counted} का अनुपात क्या है?`,
        `${P.label(a)} ਅਤੇ ${P.label(b)} ਵਿੱਚ ${ind?.counted} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
      answer = ratio(v[a]!, v[b]!);
      const others = pairs().filter(([x, y]) => !(x === a && y === b) && !(x === b && y === a)).slice(0, 3).map(([x, y]) => [v[x]!, v[y]!] as [number, number]);
      options = ratioOptions(v[a]!, v[b]!, others, count, seed);
      keyIdea = t("Write the two numbers in the order asked, then divide both by their highest common factor.", "दोनों संख्याएँ पूछे गए क्रम में लिखिए, फिर दोनों को उनके महत्तम समापवर्तक से भाग दीजिए।", "ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਭਾਗ ਕਰੋ।");
      steps = [`${P.label(a)} : ${P.label(b)} = ${v[a]} : ${v[b]}${t(".", "।", "।")}`, `${t("Dividing both by", "दोनों को", "ਦੋਹਾਂ ਨੂੰ")} ${gcd(v[a]!, v[b]!)}${t(" gives", " से भाग देने पर", " ਨਾਲ ਭਾਗ ਕਰਨ ਉੱਤੇ")} ${answer}${t(".", "।", "।")}`];
    } else {
      const [a, b, c, d] = shuffle(quads().filter(([w, x, y, z]) => smallRatio(v[w]! + v[x]!, v[y]! + v[z]!)), `${seed}:quad`)[0]!;
      const left = v[a]! + v[b]!, right = v[c]! + v[d]!;
      stem = t(
        `What is the ratio of the ${en.unit} ${en.verb} ${P.atMany([a, b])} together to those ${en.verb} ${P.atMany([c, d])} together?`,
        `${P.list([a, b])} में कुल ${ind?.counted} का ${P.list([c, d])} में कुल संख्या से अनुपात क्या है?`,
        `${P.list([a, b])} ਵਿੱਚ ਕੁੱਲ ${ind?.counted} ਦਾ ${P.list([c, d])} ਵਿੱਚ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
      answer = ratio(left, right);
      options = ratioOptions(left, right, [[v[a]!, v[c]!], [v[a]! + v[c]!, v[b]! + v[d]!], [v[b]!, v[d]!]], count, seed);
      keyIdea = t("Add each pair first, then compare the two totals and simplify.", "पहले हर जोड़ी का योग निकालिए, फिर दोनों योगों का अनुपात सरल कीजिए।", "ਪਹਿਲਾਂ ਹਰ ਜੋੜੀ ਦਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਦੋਹਾਂ ਜੋੜਾਂ ਦਾ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।");
      steps = [
        `${t("First pair", "पहली जोड़ी", "ਪਹਿਲੀ ਜੋੜੀ")} = ${v[a]} + ${v[b]} = ${left}${t(".", "।", "।")}`,
        `${t("Second pair", "दूसरी जोड़ी", "ਦੂਜੀ ਜੋੜੀ")} = ${v[c]} + ${v[d]} = ${right}${t(".", "।", "।")}`,
        `${left} : ${right} = ${answer}${t(".", "।", "।")}`,
      ];
    }
  } else if (task === "THREE_CATEGORY_TOTAL" || task === "FOUR_CATEGORY_TOTAL") {
    const chosen = ids.slice(0, task === "THREE_CATEGORY_TOTAL" ? 3 : 4).sort((x, y) => x - y);
    const sum = chosen.reduce((s, i) => s + v[i]!, 0), left = ids.find((i) => !chosen.includes(i))!;
    stem = t(
      `How many ${en.unit} were ${en.verb} ${P.atMany(chosen)} altogether?`,
      `${P.atMany(chosen)} कुल मिलाकर ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
      `${P.atMany(chosen)} ਕੁੱਲ ਮਿਲਾ ਕੇ ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
    );
    answer = String(sum);
    options = numericOptions(sum, [sum - v[chosen[0]!]!, sum + v[left]!, sum - v[chosen[chosen.length - 1]!]! + v[left]!], count, step, seed);
    keyIdea = t("A total uses only the bars named in the question.", "कुल में केवल प्रश्न में बताए गए दंडों के मान जुड़ते हैं।", "ਕੁੱਲ ਵਿੱਚ ਸਿਰਫ਼ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਦੱਸੇ ਬਾਰਾਂ ਦੇ ਮੁੱਲ ਜੁੜਦੇ ਹਨ।");
    steps = [`${t("Total", "कुल", "ਕੁੱਲ")} = ${chosen.map((i) => v[i]).join(" + ")} = ${sum}${t(".", "।", "।")}`];
  } else if (task === "THREE_CATEGORY_AVERAGE") {
    const triple = shuffle(triples().filter((tr) => tr.reduce((s, i) => s + v[i]!, 0) % 3 === 0), `${seed}:avg`)[0]!;
    const sum = triple.reduce((s, i) => s + v[i]!, 0), avg = sum / 3;
    stem = t(
      `What is the average number of ${en.unit} ${en.verb} ${P.atMany(triple)}?`,
      `${P.atMany(triple)} ${ind?.counted} का औसत क्या है?`,
      `${P.atMany(triple)} ${ind?.counted} ਦੀ ਔਸਤ ਕੀ ਹੈ?`,
    );
    answer = String(avg);
    const two = (v[triple[0]!]! + v[triple[1]!]!) / 2;
    options = numericOptions(avg, [sum, two, total / 5], count, step, seed);
    keyIdea = t("Average = total of the three ÷ 3.", "औसत = तीनों का योग ÷ 3।", "ਔਸਤ = ਤਿੰਨਾਂ ਦਾ ਜੋੜ ÷ 3।");
    steps = [
      `${t("Total", "कुल", "ਕੁੱਲ")} = ${triple.map((i) => v[i]).join(" + ")} = ${sum}${t(".", "।", "।")}`,
      `${t("Average", "औसत", "ਔਸਤ")} = ${sum} ÷ 3 = ${avg}${t(".", "।", "।")}`,
    ];
  } else if (task === "SERIES_TOTAL") {
    stem = t(
      `How many ${en.unit} were ${en.verb} ${en.all} together?`,
      `${ind?.all}${lang === "hi" && data.context.id === "LIBRARY_BOOKS" ? " की" : " में"} कुल ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
      `${ind?.all}${lang === "pa" && data.context.id === "LIBRARY_BOOKS" ? " ਦੀਆਂ" : " ਵਿੱਚ"} ਕੁੱਲ ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
    );
    answer = String(total);
    const sorted = [...v].sort((x, y) => x - y);
    options = numericOptions(total, [total - sorted[0]!, total - sorted[4]!, total + sorted[0]!], count, step, seed);
    keyIdea = t("Add the numbers on all five bars.", "पाँचों दंडों की संख्याएँ जोड़िए।", "ਪੰਜਾਂ ਬਾਰਾਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਜੋੜੋ।");
    steps = [`${t("Total", "कुल", "ਕੁੱਲ")} = ${v.join(" + ")} = ${total}${t(".", "।", "।")}`];
  } else if (task === "REMAINDER_AFTER_TWO") {
    const out = [ids[0]!, ids[1]!].sort((x, y) => x - y), rest = [0, 1, 2, 3, 4].filter((i) => !out.includes(i));
    const removed = v[out[0]!]! + v[out[1]!]!, remain = total - removed;
    const postposition = (h: string, p: string) => (data.context.id === "LIBRARY_BOOKS" ? (lang === "hi" ? " की" : " ਦੀਆਂ") : lang === "hi" ? h : p);
    stem = t(
      `How many ${en.unit} were ${en.verb} ${en.others} ${P.joinList(out.map(P.name), "and")}?`,
      `${P.list(out)} को छोड़कर ${ind?.rest}${postposition(" में", "")} कुल ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
      `${P.list(out)} ਨੂੰ ਛੱਡ ਕੇ ${ind?.rest}${postposition("", " ਵਿੱਚ")} ਕੁੱਲ ${ind?.kitne} ${ind?.unit} ${ind?.verb}?`,
    );
    answer = String(remain);
    options = numericOptions(remain, [removed, total, remain - v[rest[0]!]!], count, step, seed);
    keyIdea = t("Add only the bars that are left, or take the two named bars away from the total.", "केवल बचे हुए दंड जोड़िए, या कुल में से बताए गए दो दंड घटाइए।", "ਸਿਰਫ਼ ਬਾਕੀ ਬਾਰ ਜੋੜੋ, ਜਾਂ ਕੁੱਲ ਵਿੱਚੋਂ ਦੱਸੇ ਦੋ ਬਾਰ ਘਟਾਓ।");
    steps = [
      `${t("The remaining three", "बचे हुए तीन", "ਬਾਕੀ ਤਿੰਨ")}: ${rest.map((i) => `${P.label(i)} (${v[i]})`).join(", ")}${t(".", "।", "।")}`,
      `${t("Total", "कुल", "ਕੁੱਲ")} = ${rest.map((i) => v[i]).join(" + ")} = ${remain}${t(".", "।", "।")}`,
    ];
  } else if (task === "SHARE_OF_TOTAL") {
    const i = shuffle([0, 1, 2, 3, 4].filter((j) => exactShare(v[j]!, total)), `${seed}:share`)[0]!;
    const pct = (v[i]! * 100) / total;
    stem = t(
      `What percentage of all the ${en.unit} ${en.verb} ${en.all} were ${en.verb} ${P.at(i)}?`,
      `${ind?.all} में ${ind?.adjective} की कुल संख्या में ${P.label(i)} का हिस्सा कितने प्रतिशत है?`,
      `${ind?.all} ਵਿੱਚ ${ind?.adjective} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਵਿੱਚੋਂ ${P.label(i)} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
    );
    answer = `${pct}%`;
    const other = ids.find((j) => j !== i)!;
    const cands = [Math.round((v[other]! * 100) / total), Math.round((v[i]! * 100) / (total - v[i]!)), Math.round(pct + 5), Math.round(pct - 5)].filter((x) => x > 0 && x < 100 && Math.abs(x - pct) >= 3);
    options = numericOptions(pct, cands, count, 5, seed, "%");
    keyIdea = t("The whole is the total of all five bars; the part is the one bar asked about.", "पूरा भाग पाँचों दंडों का योग है; हिस्सा केवल पूछे गए दंड का है।", "ਪੂਰਾ ਭਾਗ ਪੰਜਾਂ ਬਾਰਾਂ ਦਾ ਜੋੜ ਹੈ; ਹਿੱਸਾ ਸਿਰਫ਼ ਪੁੱਛੇ ਗਏ ਬਾਰ ਦਾ ਹੈ।");
    steps = [
      `${t("Total", "कुल", "ਕੁੱਲ")} = ${v.join(" + ")} = ${total}${t(".", "।", "।")}`,
      `${t("Share", "हिस्सा", "ਹਿੱਸਾ")} = ${v[i]} ÷ ${total} × 100 = ${pct}%${t(".", "।", "।")}`,
    ];
  } else {
    const [a, b] = shuffle(pairs().filter(([x, y]) => exactPercentMore(Math.max(v[x]!, v[y]!), Math.min(v[x]!, v[y]!))), `${seed}:more`)[0]!;
    const hi = v[a]! > v[b]! ? a : b, lo = hi === a ? b : a, diff = v[hi]! - v[lo]!, pct = (diff * 100) / v[lo]!;
    stem = t(
      `By what percentage were the ${en.unit} ${en.verb} ${P.at(hi)} more than those ${en.verb} ${P.at(lo)}?`,
      `${P.label(lo)} की तुलना में ${P.at(hi)} ${ind?.counted} कितने प्रतिशत अधिक है?`,
      `${P.label(lo)} ਦੇ ਮੁਕਾਬਲੇ ${P.at(hi)} ${ind?.counted} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
    );
    answer = `${pct}%`;
    const onLarger = Math.round((diff * 100) / v[hi]!);
    const cands = [onLarger, Math.round(pct + 10), Math.round(pct - 10), Math.round(pct + 20)].filter((x) => x > 0 && Math.abs(x - pct) >= 3);
    options = numericOptions(pct, cands, count, 5, seed, "%");
    keyIdea = t(`"More than ${P.label(lo)}" means ${P.label(lo)} is the base, so divide the difference by ${v[lo]}.`, `"${P.label(lo)} की तुलना में" का अर्थ है कि आधार ${P.label(lo)} है, इसलिए अंतर को ${v[lo]} से भाग दीजिए।`, `"${P.label(lo)} ਦੇ ਮੁਕਾਬਲੇ" ਦਾ ਅਰਥ ਹੈ ਕਿ ਆਧਾਰ ${P.label(lo)} ਹੈ, ਇਸ ਲਈ ਫ਼ਰਕ ਨੂੰ ${v[lo]} ਨਾਲ ਭਾਗ ਕਰੋ।`);
    steps = [
      `${t("Difference", "अंतर", "ਫ਼ਰਕ")} = ${v[hi]} − ${v[lo]} = ${diff}${t(".", "।", "।")}`,
      `${t("Percentage more", "प्रतिशत अधिकता", "ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ")} = ${diff} ÷ ${v[lo]} × 100 = ${pct}%${t(".", "।", "।")}`,
    ];
  }

  const correctIndex = options.indexOf(answer);
  if (correctIndex < 0 || options.length !== count || new Set(options).size !== count) throw new Error(`DI-003 single bar option failure for ${task} (${seed}).`);
  return { questionId: `DI-003-SINGLE:${seed}:Q${index + 1}`, kind: task, difficulty, stem, options, correctIndex, answer, explanation: { keyIdea, steps } };
}

export function generateDi003SingleBarSet(input: { seed: string; examProfile?: Di003SingleExamProfile; language?: Di003SingleLanguage }): Di003SingleSet {
  const examProfile = input.examProfile ?? "SSC_CGL_TIER_I", language = input.language ?? "en", count: 4 | 5 = examProfile === "SSC_CGL_TIER_I" ? 4 : 5;
  const data = buildData(input.seed), stimulus = stimulusFor(data, language);
  const two = (pool: readonly Di003SingleTask[], key: string): [Di003SingleTask, Di003SingleTask] => {
    const first = pick(pool, `${input.seed}:${key}1`);
    let second = pick(pool, `${input.seed}:${key}2`);
    if (second === first) second = pool[(pool.indexOf(first) + 1) % pool.length]!;
    return [first, second];
  };
  const [m1, m2] = two(MEDIUM, "m"), [h1, h2] = two(HARD, "h");
  const tasks: [Di003SingleTask, Di003SingleDifficulty][] = [[pick(EASY, `${input.seed}:e`), "Easy"], [m1, "Medium"], [m2, "Medium"], [h1, "Hard"], [h2, "Hard"]];
  return {
    packageId: "DI-003", mode: "SINGLE_SERIES_BAR_V1", seed: input.seed, examProfile, language, contextId: data.context.id, stimulus,
    questions: tasks.map(([task, difficulty], i) => question(task, difficulty, data, language, `${input.seed}:${task}:${i}`, i, count)),
  };
}
export const DI003_SINGLE_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
