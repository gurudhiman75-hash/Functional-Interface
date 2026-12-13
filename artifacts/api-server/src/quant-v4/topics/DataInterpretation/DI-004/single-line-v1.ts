import { hashSeed, seededRandom } from "../DI-001/exact";
import { LINE_MONTHS, LINE_YEARS, type Names } from "./line-language-v3";

/**
 * DI-004 single-line graph. One named business or place, six real years or
 * months, and exam-style questions written separately in English, Hindi and
 * Punjabi. The numbers, options and answer position are the same in every
 * language; only the words change.
 */
export type Di004SingleExamProfile = "SSC_CGL_TIER_I" | "BANKING_PRELIMS";
export type Di004SingleDifficulty = "Easy" | "Medium" | "Hard";
export type Di004SingleLanguage = "en" | "hi" | "pa";
export type Di004SingleTask =
  | "DIRECT_PERIOD_VALUE" | "HIGHEST_PERIOD_VALUE" | "LOWEST_PERIOD_VALUE"
  | "TWO_PERIOD_DIFFERENCE" | "TWO_PERIOD_RATIO" | "THREE_PERIOD_TOTAL" | "THREE_PERIOD_AVERAGE"
  | "SERIES_TOTAL" | "FIRST_TO_LAST_DIFFERENCE" | "LARGEST_RISE_PERIOD"
  | "FOUR_PERIOD_TOTAL" | "TWO_PAIR_RATIO" | "PERCENT_CHANGE" | "ABOVE_AVERAGE_COUNT";

export type Di004SingleStimulus = Readonly<{ kind: "SINGLE_LINE"; title: string; instruction: string; seriesLabel: string; unit: string; points: readonly Readonly<{ period: string; value: number }>[] }>;
export type Di004SingleQuestion = Readonly<{ questionId: string; kind: Di004SingleTask; difficulty: Di004SingleDifficulty; stem: string; options: readonly string[]; correctIndex: number; answer: string; explanation: Readonly<{ keyIdea: string; steps: readonly string[] }> }>;
export type Di004SingleSet = Readonly<{ packageId: "DI-004"; mode: "SINGLE_SERIES_LINE_V1"; seed: string; examProfile: Di004SingleExamProfile; language?: Di004SingleLanguage; contextId?: string; stimulus: Di004SingleStimulus; questions: readonly Di004SingleQuestion[] }>;

const n = (en: string, hi: string, pa: string): Names => ({ en, hi, pa });

type Pack = Readonly<{
  title: (x: string) => string;
  unit: string;
  /** English: "How many ___" */
  many?: string;
  /** English: clause after "How many ___", e.g. "were sold by Kapoor Motors" */
  pred?: (x: string) => string;
  /** noun phrase after "the number of"; Hindi and Punjabi: oblique form before की/ਦੀ */
  np: (x: string) => string;
  qty: string;
}>;

type Context = Readonly<{ id: string; periodKind: "YEAR" | "MONTH"; base: readonly number[]; names: readonly Names[]; en: Pack; hi: Pack; pa: Pack }>;

const CONTEXTS: readonly Context[] = [
  {
    id: "TWO_WHEELERS", periodKind: "YEAR", base: [240, 280, 320, 360],
    names: [n("Kapoor Motors", "कपूर मोटर्स", "ਕਪੂਰ ਮੋਟਰਜ਼"), n("Sethi Motors", "सेठी मोटर्स", "ਸੇਠੀ ਮੋਟਰਜ਼"), n("Grewal Autos", "ग्रेवाल ऑटोज़", "ਗਰੇਵਾਲ ਆਟੋਜ਼"), n("Bedi Motors", "बेदी मोटर्स", "ਬੇਦੀ ਮੋਟਰਜ਼")],
    en: { title: (x) => `Two-wheelers sold by ${x}`, unit: "two-wheelers", many: "two-wheelers", pred: (x) => `were sold by ${x}`, np: (x) => `two-wheelers sold by ${x}`, qty: "number" },
    hi: { title: (x) => `${x} द्वारा बेचे गए दोपहिया वाहन`, unit: "दोपहिया वाहन", np: (x) => `${x} द्वारा बेचे गए दोपहिया वाहनों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨ`, unit: "ਦੋਪਹੀਆ ਵਾਹਨ", np: (x) => `${x} ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨਾਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "GARDEN_VISITORS", periodKind: "MONTH", base: [300, 340, 380, 420],
    names: [n("Rock Garden", "रॉक गार्डन", "ਰੌਕ ਗਾਰਡਨ"), n("Rose Garden", "रोज़ गार्डन", "ਰੋਜ਼ ਗਾਰਡਨ"), n("Pinjore Garden", "पिंजौर गार्डन", "ਪਿੰਜੌਰ ਗਾਰਡਨ"), n("Ram Bagh", "राम बाग", "ਰਾਮ ਬਾਗ਼")],
    en: { title: (x) => `School groups visiting the ${x}`, unit: "school groups", many: "school groups", pred: (x) => `visited the ${x}`, np: (x) => `school groups that visited the ${x}`, qty: "number" },
    hi: { title: (x) => `${x} घूमने आए स्कूली समूह`, unit: "समूह", np: (x) => `${x} घूमने आए स्कूली समूहों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵੇਖਣ ਆਏ ਸਕੂਲੀ ਸਮੂਹ`, unit: "ਸਮੂਹ", np: (x) => `${x} ਵੇਖਣ ਆਏ ਸਕੂਲੀ ਸਮੂਹਾਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "ADMISSIONS", periodKind: "YEAR", base: [260, 300, 340, 380],
    names: [n("Khalsa College", "खालसा कॉलेज", "ਖ਼ਾਲਸਾ ਕਾਲਜ"), n("Arya College", "आर्य कॉलेज", "ਆਰੀਆ ਕਾਲਜ"), n("Doaba College", "दोआबा कॉलेज", "ਦੋਆਬਾ ਕਾਲਜ"), n("Malwa College", "मालवा कॉलेज", "ਮਾਲਵਾ ਕਾਲਜ")],
    en: { title: (x) => `Students admitted to ${x}`, unit: "students", many: "students", pred: (x) => `were admitted to ${x}`, np: (x) => `students admitted to ${x}`, qty: "number" },
    hi: { title: (x) => `${x} में प्रवेश पाने वाले छात्र`, unit: "छात्र", np: (x) => `${x} में प्रवेश पाने वाले छात्रों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀ`, unit: "ਵਿਦਿਆਰਥੀ", np: (x) => `${x} ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "CARS_SERVICED", periodKind: "MONTH", base: [200, 240, 280, 320],
    names: [n("Gill Service Centre", "गिल सर्विस सेंटर", "ਗਿੱਲ ਸਰਵਿਸ ਸੈਂਟਰ"), n("Bhatia Service Centre", "भाटिया सर्विस सेंटर", "ਭਾਟੀਆ ਸਰਵਿਸ ਸੈਂਟਰ"), n("Dhillon Service Centre", "ढिल्लों सर्विस सेंटर", "ਢਿੱਲੋਂ ਸਰਵਿਸ ਸੈਂਟਰ"), n("Arora Service Centre", "अरोड़ा सर्विस सेंटर", "ਅਰੋੜਾ ਸਰਵਿਸ ਸੈਂਟਰ")],
    en: { title: (x) => `Cars serviced at ${x}`, unit: "cars", many: "cars", pred: (x) => `were serviced at ${x}`, np: (x) => `cars serviced at ${x}`, qty: "number" },
    hi: { title: (x) => `${x} में सर्विस की गई कारें`, unit: "कारें", np: (x) => `${x} में सर्विस की गई कारों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵਿੱਚ ਸਰਵਿਸ ਕੀਤੀਆਂ ਕਾਰਾਂ`, unit: "ਕਾਰਾਂ", np: (x) => `${x} ਵਿੱਚ ਸਰਵਿਸ ਕੀਤੀਆਂ ਕਾਰਾਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "WHEAT", periodKind: "YEAR", base: [320, 360, 400, 440],
    names: [n("Sandhu", "संधू", "ਸੰਧੂ"), n("Brar", "बराड़", "ਬਰਾੜ"), n("Mann", "मान", "ਮਾਨ"), n("Virk", "विर्क", "ਵਿਰਕ")],
    en: { title: (x) => `Wheat grown on the ${x} farm (in quintals)`, unit: "quintals", many: "quintals of wheat", pred: (x) => `were grown on the ${x} farm`, np: (x) => `wheat grown on the ${x} farm`, qty: "quantity" },
    hi: { title: (x) => `${x} फ़ार्म पर उगाया गया गेहूँ (क्विंटल में)`, unit: "क्विंटल", np: (x) => `${x} फ़ार्म पर उगाए गए गेहूँ`, qty: "मात्रा" },
    pa: { title: (x) => `${x} ਫ਼ਾਰਮ ਉੱਤੇ ਉਗਾਈ ਗਈ ਕਣਕ (ਕੁਇੰਟਲਾਂ ਵਿੱਚ)`, unit: "ਕੁਇੰਟਲ", np: (x) => `${x} ਫ਼ਾਰਮ ਉੱਤੇ ਉਗਾਈ ਗਈ ਕਣਕ`, qty: "ਮਾਤਰਾ" },
  },
  {
    id: "BOOKS", periodKind: "MONTH", base: [220, 260, 300, 340],
    names: [n("Sharma Book Depot", "शर्मा बुक डिपो", "ਸ਼ਰਮਾ ਬੁੱਕ ਡਿਪੋ"), n("Gupta Book House", "गुप्ता बुक हाउस", "ਗੁਪਤਾ ਬੁੱਕ ਹਾਊਸ"), n("Jain Book Centre", "जैन बुक सेंटर", "ਜੈਨ ਬੁੱਕ ਸੈਂਟਰ"), n("Malhotra Book Store", "मल्होत्रा बुक स्टोर", "ਮਲਹੋਤਰਾ ਬੁੱਕ ਸਟੋਰ")],
    en: { title: (x) => `Books sold by ${x}`, unit: "books", many: "books", pred: (x) => `were sold by ${x}`, np: (x) => `books sold by ${x}`, qty: "number" },
    hi: { title: (x) => `${x} द्वारा बेची गई किताबें`, unit: "किताबें", np: (x) => `${x} द्वारा बेची गई किताबों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਿਤਾਬਾਂ`, unit: "ਕਿਤਾਬਾਂ", np: (x) => `${x} ਵੱਲੋਂ ਵੇਚੀਆਂ ਗਈਆਂ ਕਿਤਾਬਾਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "TICKETS", periodKind: "MONTH", base: [380, 420, 460, 500],
    names: [n("Neelam Cinema", "नीलम सिनेमा", "ਨੀਲਮ ਸਿਨੇਮਾ"), n("Kiran Cinema", "किरण सिनेमा", "ਕਿਰਨ ਸਿਨੇਮਾ"), n("Jagat Cinema", "जगत सिनेमा", "ਜਗਤ ਸਿਨੇਮਾ"), n("Regal Cinema", "रीगल सिनेमा", "ਰੀਗਲ ਸਿਨੇਮਾ")],
    en: { title: (x) => `Tickets sold at ${x}`, unit: "tickets", many: "tickets", pred: (x) => `were sold at ${x}`, np: (x) => `tickets sold at ${x}`, qty: "number" },
    hi: { title: (x) => `${x} में बिके टिकट`, unit: "टिकट", np: (x) => `${x} में बिके टिकटों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਵਿੱਚ ਵਿਕੀਆਂ ਟਿਕਟਾਂ`, unit: "ਟਿਕਟਾਂ", np: (x) => `${x} ਵਿੱਚ ਵਿਕੀਆਂ ਟਿਕਟਾਂ`, qty: "ਗਿਣਤੀ" },
  },
  {
    id: "TRACTORS", periodKind: "YEAR", base: [340, 380, 420, 460],
    names: [n("Mohali", "मोहाली", "ਮੋਹਾਲੀ"), n("Rajpura", "राजपुरा", "ਰਾਜਪੁਰਾ"), n("Faridabad", "फ़रीदाबाद", "ਫ਼ਰੀਦਾਬਾਦ"), n("Pithampur", "पीथमपुर", "ਪੀਥਮਪੁਰ")],
    en: { title: (x) => `Tractors assembled at the ${x} plant`, unit: "tractors", many: "tractors", pred: (x) => `were assembled at the ${x} plant`, np: (x) => `tractors assembled at the ${x} plant`, qty: "number" },
    hi: { title: (x) => `${x} संयंत्र में तैयार हुए ट्रैक्टर`, unit: "ट्रैक्टर", np: (x) => `${x} संयंत्र में तैयार हुए ट्रैक्टरों`, qty: "संख्या" },
    pa: { title: (x) => `${x} ਪਲਾਂਟ ਵਿੱਚ ਤਿਆਰ ਹੋਏ ਟਰੈਕਟਰ`, unit: "ਟਰੈਕਟਰ", np: (x) => `${x} ਪਲਾਂਟ ਵਿੱਚ ਤਿਆਰ ਹੋਏ ਟਰੈਕਟਰਾਂ`, qty: "ਗਿਣਤੀ" },
  },
];

const EASY: readonly Di004SingleTask[] = ["DIRECT_PERIOD_VALUE", "HIGHEST_PERIOD_VALUE", "LOWEST_PERIOD_VALUE"];
const MEDIUM: readonly Di004SingleTask[] = ["TWO_PERIOD_DIFFERENCE", "TWO_PERIOD_RATIO", "THREE_PERIOD_TOTAL", "THREE_PERIOD_AVERAGE", "SERIES_TOTAL", "FIRST_TO_LAST_DIFFERENCE", "LARGEST_RISE_PERIOD"];
const HARD: readonly Di004SingleTask[] = ["FOUR_PERIOD_TOTAL", "TWO_PAIR_RATIO", "PERCENT_CHANGE", "ABOVE_AVERAGE_COUNT"];
const STEPS = [-60, -40, -30, -20, 30, 40, 50, 60, 70, 80] as const;

function pick<T>(items: readonly T[], seed: string): T { return items[hashSeed(seed) % items.length]!; }
function order<T>(items: readonly T[], seed: string): T[] { return [...items].sort((x, y) => hashSeed(`${seed}:${String(x)}`) - hashSeed(`${seed}:${String(y)}`)); }
function gcd(a: number, b: number): number { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
function ratio(a: number, b: number) { const g = gcd(a, b); return `${a / g}:${b / g}`; }
function ratioSize(a: number, b: number) { const g = gcd(a, b); return Math.max(a / g, b / g); }
const exactPercent = (num: number, den: number) => (num * 100) % den === 0;

type Data = Readonly<{ context: Context; name: Names; periods: readonly Names[]; values: readonly number[] }>;

/** Six readings with a believable up-and-down trend, a whole-number average and one clear biggest rise. */
function buildData(seed: string): Data {
  const random = seededRandom(`${seed}:single-line-data-v3`);
  const context = CONTEXTS[Math.floor(random() * CONTEXTS.length)]!;
  const name = context.names[Math.floor(random() * context.names.length)]!;
  const start = Math.floor(random() * (context.periodKind === "YEAR" ? 5 : 7));
  const periods = (context.periodKind === "YEAR" ? LINE_YEARS : LINE_MONTHS).slice(start, start + 6);
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const r = seededRandom(`${seed}:single-line-values:${attempt}`);
    const values = [context.base[Math.floor(r() * context.base.length)]!];
    for (let i = 1; i < 6; i += 1) values.push(values[i - 1]! + STEPS[Math.floor(r() * STEPS.length)]!);
    if (values.some((v) => v < 120)) continue;
    if (new Set(values).size !== 6) continue;
    const sum = values.reduce((s, v) => s + v, 0);
    if (sum % 6 !== 0 || values.includes(sum / 6)) continue;
    const above = values.filter((v) => v > sum / 6).length;
    if (above < 2 || above > 4) continue;
    const rises = values.slice(1).map((v, i) => v - values[i]!);
    const best = Math.max(...rises);
    if (best <= 0 || rises.filter((x) => x === best).length !== 1) continue;
    if (rises.filter((x) => x < 0).length === 0) continue;
    return { context, name, periods, values };
  }
  throw new Error(`DI-004 single line could not build data for ${seed}.`);
}

type Words = Readonly<{
  lang: Di004SingleLanguage; p: (i: number) => string; list: (ix: readonly number[]) => string;
  pw: string; pws: string; pwsD: string; end: string;
}>;

function words(data: Data, lang: Di004SingleLanguage): Words {
  const year = data.context.periodKind === "YEAR";
  const and = lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ";
  const p = (i: number) => data.periods[i]![lang];
  const list = (ix: readonly number[]) => { const items = ix.map(p); return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`; };
  const pw = lang === "en" ? (year ? "year" : "month") : lang === "hi" ? (year ? "वर्ष" : "महीने") : (year ? "ਸਾਲ" : "ਮਹੀਨੇ");
  const pws = lang === "en" ? (year ? "years" : "months") : lang === "hi" ? (year ? "वर्षों" : "महीनों") : (year ? "ਸਾਲਾਂ" : "ਮਹੀਨਿਆਂ");
  const pwsD = lang === "en" ? pws : lang === "hi" ? (year ? "वर्ष" : "महीने") : (year ? "ਸਾਲ" : "ਮਹੀਨੇ");
  return { lang, p, list, pw, pws, pwsD, end: lang === "en" ? "." : "।" };
}

type Picked = Readonly<{ ix: readonly number[] }>;

function choose(task: Di004SingleTask, data: Data, seed: string): Picked {
  const v = data.values;
  const all = [0, 1, 2, 3, 4, 5];
  const pairs: [number, number][] = [];
  for (let a = 0; a < 6; a += 1) for (let b = a + 1; b < 6; b += 1) pairs.push([a, b]);
  const tiers = <T,>(items: readonly T[], tests: readonly ((x: T) => boolean)[]) => { for (const t of tests) { const hit = items.find(t); if (hit !== undefined) return hit; } return items[0]!; };
  switch (task) {
    case "DIRECT_PERIOD_VALUE": return { ix: [pick(all, `${seed}:i`)] };
    case "TWO_PERIOD_DIFFERENCE": return { ix: order(pairs, `${seed}:pair`)[0]! };
    case "TWO_PERIOD_RATIO": {
      const ordered = order(pairs, `${seed}:pair`).map(([a, b]) => (hashSeed(`${seed}:flip:${a}${b}`) % 2 ? [a, b] : [b, a]) as [number, number]);
      return { ix: tiers(ordered, [([a, b]) => ratioSize(v[a]!, v[b]!) <= 12, ([a, b]) => ratioSize(v[a]!, v[b]!) <= 25]) };
    }
    case "THREE_PERIOD_TOTAL": return { ix: order(all, `${seed}:three`).slice(0, 3).sort((a, b) => a - b) };
    case "THREE_PERIOD_AVERAGE": {
      const triples: number[][] = [];
      for (let a = 0; a < 6; a += 1) for (let b = a + 1; b < 6; b += 1) for (let c = b + 1; c < 6; c += 1) triples.push([a, b, c]);
      return { ix: tiers(order(triples, `${seed}:avg`), [(t) => (v[t[0]!]! + v[t[1]!]! + v[t[2]!]!) % 3 === 0]) };
    }
    case "FOUR_PERIOD_TOTAL": return { ix: order(all, `${seed}:four`).slice(0, 4).sort((a, b) => a - b) };
    case "TWO_PAIR_RATIO": {
      const splits: number[][] = [];
      for (const [a, b] of pairs) for (const [c, d] of pairs) if (new Set([a, b, c, d]).size === 4) splits.push([a, b, c, d]);
      return { ix: tiers(order(splits, `${seed}:split`), [(s) => ratioSize(v[s[0]!]! + v[s[1]!]!, v[s[2]!]! + v[s[3]!]!) <= 15, (s) => ratioSize(v[s[0]!]! + v[s[1]!]!, v[s[2]!]! + v[s[3]!]!) <= 30]) };
    }
    case "PERCENT_CHANGE": {
      const rising = order(pairs, `${seed}:pct`).filter(([a, b]) => v[b]! > v[a]!);
      const pc = ([a, b]: [number, number]) => ((v[b]! - v[a]!) * 100) / v[a]!;
      return { ix: tiers(rising, [(x) => exactPercent(v[x[1]]! - v[x[0]]!, v[x[0]]!) && pc(x) >= 10, (x) => exactPercent(v[x[1]]! - v[x[0]]!, v[x[0]]!) && pc(x) >= 5, (x) => pc(x) >= 10]) };
    }
    default: return { ix: [] };
  }
}

function numberOptions(answer: number, traps: readonly number[], count: 4 | 5, seed: string, step = 10): string[] {
  const out: number[] = [answer];
  for (const t of traps) if (t > 0 && !out.includes(t) && out.length < count) out.push(t);
  for (let k = 1; out.length < count && k < 40; k += 1) for (const d of [k * step, -k * step]) { const c = answer + d; if (c > 0 && !out.includes(c) && out.length < count) out.push(c); }
  return order(out.map(String), `${seed}:opts`);
}

function ratioNeighbours(answer: string): string[] {
  const m = /^(\d+):(\d+)$/u.exec(answer);
  if (!m) return [];
  const a = Number(m[1]), b = Number(m[2]);
  return [[a + 1, b], [a, b + 1], [a - 1, b], [a, b - 1], [a + 2, b], [a, b + 2], [a + 1, b + 2], [a + 2, b + 1]]
    .filter(([x, y]) => x! > 0 && y! > 0 && gcd(x!, y!) === 1).map(([x, y]) => `${x}:${y}`);
}

function textOptions(answer: string, others: readonly string[], count: 4 | 5, seed: string): string[] {
  const out = [answer];
  others = [...others, ...ratioNeighbours(answer)];
  for (const o of others) if (!out.includes(o) && out.length < count) out.push(o);
  if (out.length < count) throw new Error(`DI-004 single line could not build ${count} options for ${answer}.`);
  return order(out, `${seed}:opts`);
}

function ratioOptions(a: number, b: number, count: 4 | 5, seed: string): string[] {
  const answer = ratio(a, b);
  const others = [ratio(b, a), ratio(a + 10, b), ratio(a, b + 10), ratio(a + 20, b), ratio(a, b + 20), ratio(a - 10, b), ratio(a, b - 10)];
  return textOptions(answer, others.filter((x) => !/^0:|:0$/u.test(x)), count, seed);
}

export function generateDi004SingleLineSet(input: { seed: string; examProfile?: Di004SingleExamProfile; language?: Di004SingleLanguage }): Di004SingleSet {
  const examProfile = input.examProfile ?? "SSC_CGL_TIER_I";
  const lang = input.language ?? "en";
  const count: 4 | 5 = examProfile === "SSC_CGL_TIER_I" ? 4 : 5;
  const data = buildData(input.seed);
  const pack = data.context[lang];
  const nameText = data.name[lang];
  const instruction = lang === "en"
    ? "Study the line graph and answer the questions that follow."
    : lang === "hi"
      ? "दिए गए रेखा-ग्राफ़ का अध्ययन कीजिए और नीचे दिए प्रश्नों के उत्तर दीजिए।"
      : "ਦਿੱਤੇ ਗਏ ਰੇਖਾ-ਗ੍ਰਾਫ਼ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਲੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  const stimulus: Di004SingleStimulus = {
    kind: "SINGLE_LINE",
    title: pack.title(nameText),
    instruction,
    seriesLabel: nameText,
    unit: pack.unit,
    points: data.values.map((value, i) => ({ period: data.periods[i]![lang], value })),
  };
  const m1 = pick(MEDIUM, `${input.seed}:m1`);
  let m2 = pick(MEDIUM, `${input.seed}:m2`);
  if (m1 === m2) m2 = MEDIUM[(MEDIUM.indexOf(m1) + 1) % MEDIUM.length]!;
  const h1 = pick(HARD, `${input.seed}:h1`);
  let h2 = pick(HARD, `${input.seed}:h2`);
  if (h1 === h2) h2 = HARD[(HARD.indexOf(h1) + 1) % HARD.length]!;
  const tasks: [Di004SingleTask, Di004SingleDifficulty][] = [[pick(EASY, `${input.seed}:e`), "Easy"], [m1, "Medium"], [m2, "Medium"], [h1, "Hard"], [h2, "Hard"]];
  return {
    packageId: "DI-004", mode: "SINGLE_SERIES_LINE_V1", seed: input.seed, examProfile, language: lang, contextId: data.context.id, stimulus,
    questions: tasks.map(([task, difficulty], index) => question(task, difficulty, data, lang, `${input.seed}:${task}:${index}`, index, count)),
  };
}

function question(task: Di004SingleTask, difficulty: Di004SingleDifficulty, data: Data, lang: Di004SingleLanguage, seed: string, index: number, count: 4 | 5): Di004SingleQuestion {
  const v = data.values;
  const w = words(data, lang);
  const { p, list, pw, pws, pwsD, end } = w;
  const pk = data.context[lang];
  const x = data.name[lang];
  const np = pk.np(x);
  const q = pk.qty;
  const many = data.context.en.many!;
  const pred = data.context.en.pred!(data.name.en);
  const qtyEn = data.context.en.qty;
  const surface = hashSeed(`${seed}:frame`) % 3;
  const L = (en: readonly string[], hi: readonly string[], pa: readonly string[]) => (lang === "en" ? en : lang === "hi" ? hi : pa)[surface % (lang === "en" ? en : lang === "hi" ? hi : pa).length]!;
  const T = (en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);
  const { ix } = choose(task, data, seed);
  const sum = v.reduce((s, y) => s + y, 0);
  let stem = "";
  let answer = "";
  let options: string[] = [];
  let keyIdea = "";
  let steps: string[] = [];

  switch (task) {
    case "DIRECT_PERIOD_VALUE": {
      const i = ix[0]!;
      answer = String(v[i]);
      stem = L(
        [`How many ${many} ${pred} in ${p(i)}?`, `What was the ${qtyEn} of ${data.context.en.np(data.name.en)} in ${p(i)}?`, `In ${p(i)}, how many ${many} ${pred}?`],
        [`${p(i)} में ${np} की ${q} कितनी थी?`, `${np} की ${q} ${p(i)} में कितनी थी?`, `${p(i)} में ${np} की ${q} कितनी रही?`],
        [`${p(i)} ਵਿੱਚ ${np} ਦੀ ${q} ਕਿੰਨੀ ਸੀ?`, `${np} ਦੀ ${q} ${p(i)} ਵਿੱਚ ਕਿੰਨੀ ਸੀ?`, `${p(i)} ਵਿੱਚ ${np} ਦੀ ${q} ਕਿੰਨੀ ਰਹੀ?`],
      );
      options = numberOptions(v[i]!, [v[(i + 1) % 6]!, v[(i + 5) % 6]!], count, seed);
      keyIdea = T(`The point on the line just above ${p(i)} gives the figure for that ${pw}.`, `रेखा पर ${p(i)} के ठीक ऊपर का बिंदु उस ${pw} का आँकड़ा बताता है।`, `ਰੇਖਾ ਉੱਤੇ ${p(i)} ਦੇ ਠੀਕ ਉੱਪਰ ਵਾਲਾ ਬਿੰਦੂ ਉਸ ${pw} ਦਾ ਅੰਕੜਾ ਦੱਸਦਾ ਹੈ।`);
      steps = [T(`The point for ${p(i)} is at ${v[i]}, so the answer is ${v[i]}.`, `${p(i)} का बिंदु ${v[i]} पर है, इसलिए उत्तर ${v[i]} है।`, `${p(i)} ਦਾ ਬਿੰਦੂ ${v[i]} ਉੱਤੇ ਹੈ, ਇਸ ਲਈ ਉੱਤਰ ${v[i]} ਹੈ।`)];
      break;
    }
    case "HIGHEST_PERIOD_VALUE":
    case "LOWEST_PERIOD_VALUE": {
      const hi = task === "HIGHEST_PERIOD_VALUE";
      const val = hi ? Math.max(...v) : Math.min(...v);
      const at = v.indexOf(val);
      answer = String(val);
      stem = hi
        ? L(
          [`What was the highest ${qtyEn} of ${data.context.en.np(data.name.en)} in any one ${pw} shown?`, `In its best ${pw} shown on the graph, how many ${many} ${pred}?`, `What was the largest ${qtyEn} of ${data.context.en.np(data.name.en)} in a single ${pw}?`],
          [`दिखाए गए ${pws} में से किसी एक ${pw} में ${np} की सबसे अधिक ${q} कितनी थी?`, `ग्राफ़ के अनुसार किसी एक ${pw} में ${np} की अधिकतम ${q} कितनी रही?`, `${np} की ${q} किसी एक ${pw} में अधिक से अधिक कितनी पहुँची?`],
          [`ਦਿਖਾਏ ਗਏ ${pws} ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ${np} ਦੀ ਸਭ ਤੋਂ ਵੱਧ ${q} ਕਿੰਨੀ ਸੀ?`, `ਗ੍ਰਾਫ਼ ਅਨੁਸਾਰ ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ${np} ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ${q} ਕਿੰਨੀ ਰਹੀ?`, `${np} ਦੀ ${q} ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੀ ਪਹੁੰਚੀ?`],
        )
        : L(
          [`What was the lowest ${qtyEn} of ${data.context.en.np(data.name.en)} in any one ${pw} shown?`, `In its weakest ${pw} shown on the graph, how many ${many} ${pred}?`, `What was the smallest ${qtyEn} of ${data.context.en.np(data.name.en)} in a single ${pw}?`],
          [`दिखाए गए ${pws} में से किसी एक ${pw} में ${np} की सबसे कम ${q} कितनी थी?`, `ग्राफ़ के अनुसार किसी एक ${pw} में ${np} की न्यूनतम ${q} कितनी रही?`, `${np} की ${q} किसी एक ${pw} में कम से कम कितनी रही?`],
          [`ਦਿਖਾਏ ਗਏ ${pws} ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ${np} ਦੀ ਸਭ ਤੋਂ ਘੱਟ ${q} ਕਿੰਨੀ ਸੀ?`, `ਗ੍ਰਾਫ਼ ਅਨੁਸਾਰ ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ${np} ਦੀ ਘੱਟੋ-ਘੱਟ ${q} ਕਿੰਨੀ ਰਹੀ?`, `${np} ਦੀ ${q} ਕਿਸੇ ਇੱਕ ${pw} ਵਿੱਚ ਘੱਟ ਤੋਂ ਘੱਟ ਕਿੰਨੀ ਰਹੀ?`],
        );
      const sorted = [...v].sort((a, b) => (hi ? b - a : a - b));
      options = numberOptions(val, [sorted[1]!, hi ? Math.min(...v) : Math.max(...v)], count, seed);
      keyIdea = hi
        ? T(`The highest point on the line is the largest figure.`, `रेखा का सबसे ऊँचा बिंदु ही सबसे बड़ा आँकड़ा है।`, `ਰੇਖਾ ਦਾ ਸਭ ਤੋਂ ਉੱਚਾ ਬਿੰਦੂ ਹੀ ਸਭ ਤੋਂ ਵੱਡਾ ਅੰਕੜਾ ਹੈ।`)
        : T(`The lowest point on the line is the smallest figure.`, `रेखा का सबसे नीचा बिंदु ही सबसे छोटा आँकड़ा है।`, `ਰੇਖਾ ਦਾ ਸਭ ਤੋਂ ਨੀਵਾਂ ਬਿੰਦੂ ਹੀ ਸਭ ਤੋਂ ਛੋਟਾ ਅੰਕੜਾ ਹੈ।`);
      steps = [
        `${v.map((y, i) => `${p(i)}: ${y}`).join(", ")}${end}`,
        hi
          ? T(`The highest point is ${val}, in ${p(at)}.`, `सबसे ऊँचा बिंदु ${val} है, जो ${p(at)} में है।`, `ਸਭ ਤੋਂ ਉੱਚਾ ਬਿੰਦੂ ${val} ਹੈ, ਜੋ ${p(at)} ਵਿੱਚ ਹੈ।`)
          : T(`The lowest point is ${val}, in ${p(at)}.`, `सबसे नीचा बिंदु ${val} है, जो ${p(at)} में है।`, `ਸਭ ਤੋਂ ਨੀਵਾਂ ਬਿੰਦੂ ${val} ਹੈ, ਜੋ ${p(at)} ਵਿੱਚ ਹੈ।`),
      ];
      break;
    }
    case "TWO_PERIOD_DIFFERENCE":
    case "FIRST_TO_LAST_DIFFERENCE": {
      const [i, j] = task === "FIRST_TO_LAST_DIFFERENCE" ? [0, 5] : [ix[0]!, ix[1]!];
      const big = v[i]! >= v[j]! ? i : j;
      const small = big === i ? j : i;
      const d = v[big]! - v[small]!;
      answer = String(d);
      stem = task === "FIRST_TO_LAST_DIFFERENCE"
        ? L(
          [`How many more ${many} ${pred} in ${p(big)} than in ${p(small)}?`, `What is the difference between the ${qtyEn} of ${data.context.en.np(data.name.en)} in the first ${pw} shown and in the last?`, `By how much did the ${qtyEn} of ${data.context.en.np(data.name.en)} change from ${p(0)} to ${p(5)}?`],
          [`ग्राफ़ के आरंभिक ${pw} (${p(0)}) और अंतिम ${pw} (${p(5)}) में ${np} की ${q} में कितना अंतर था?`, `${p(0)} से ${p(5)} तक ${np} की ${q} में कितना बदलाव आया?`, `${p(0)} और ${p(5)} में ${np} की ${q} का अंतर कितना था?`],
          [`ਗ੍ਰਾਫ਼ ਦੇ ਸ਼ੁਰੂਆਤੀ ${pw} (${p(0)}) ਅਤੇ ਆਖ਼ਰੀ ${pw} (${p(5)}) ਵਿੱਚ ${np} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਸੀ?`, `${p(0)} ਤੋਂ ${p(5)} ਤੱਕ ${np} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਬਦਲਾਅ ਆਇਆ?`, `${p(0)} ਅਤੇ ${p(5)} ਵਿੱਚ ${np} ਦੀ ${q} ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਸੀ?`],
        )
        : L(
          [`How many more ${many} ${pred} in ${p(big)} than in ${p(small)}?`, `What is the difference between the ${qtyEn} of ${data.context.en.np(data.name.en)} in ${p(i)} and in ${p(j)}?`, `By how many did the ${qtyEn} of ${data.context.en.np(data.name.en)} in ${p(big)} exceed that in ${p(small)}?`],
          [`${p(big)} में ${np} की ${q}, ${p(small)} की तुलना में कितनी अधिक थी?`, `${p(i)} और ${p(j)} में ${np} की ${q} में कितना अंतर था?`, `${np} की ${q} ${p(small)} की तुलना में ${p(big)} में कितनी अधिक रही?`],
          [`${p(big)} ਵਿੱਚ ${np} ਦੀ ${q}, ${p(small)} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੀ ਵੱਧ ਸੀ?`, `${p(i)} ਅਤੇ ${p(j)} ਵਿੱਚ ${np} ਦੀ ${q} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਸੀ?`, `${np} ਦੀ ${q} ${p(small)} ਦੇ ਮੁਕਾਬਲੇ ${p(big)} ਵਿੱਚ ਕਿੰਨੀ ਵੱਧ ਰਹੀ?`],
        );
      options = numberOptions(d, [v[i]! + v[j]!, Math.abs(v[(i + 1) % 6]! - v[j]!)], count, seed);
      keyIdea = T(`The difference is the larger of the two figures minus the smaller one.`, `दोनों ${pws} के आँकड़े लीजिए और बड़े में से छोटा घटाइए।`, `ਦੋਵਾਂ ${pws} ਦੇ ਅੰਕੜੇ ਲਓ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।`);
      steps = [`${p(i)}: ${v[i]}, ${p(j)}: ${v[j]}${end}`, `${v[big]} − ${v[small]} = ${d}${end}`];
      break;
    }
    case "TWO_PERIOD_RATIO": {
      const [i, j] = [ix[0]!, ix[1]!];
      answer = ratio(v[i]!, v[j]!);
      stem = L(
        [`What is the ratio of the ${qtyEn} of ${data.context.en.np(data.name.en)} in ${p(i)} to that in ${p(j)}?`, `In what ratio were ${many} ${pred.replace(/^were /u, "")} in ${p(i)} and ${p(j)}?`, `What is the ratio of the figures for ${p(i)} and ${p(j)}, in that order, for ${data.context.en.np(data.name.en)}?`],
        [`${p(i)} में ${np} की ${q} का ${p(j)} में ${q} से अनुपात क्या है?`, `${np} की ${q} ${p(i)} और ${p(j)} में किस अनुपात में थी?`, `${p(i)} और ${p(j)} में ${np} की ${q} का अनुपात क्या है?`],
        [`${p(i)} ਵਿੱਚ ${np} ਦੀ ${q} ਦਾ ${p(j)} ਵਿੱਚ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${np} ਦੀ ${q} ${p(i)} ਅਤੇ ${p(j)} ਵਿੱਚ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`, `${p(i)} ਅਤੇ ${p(j)} ਵਿੱਚ ${np} ਦੀ ${q} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`],
      );
      options = ratioOptions(v[i]!, v[j]!, count, seed);
      const g = gcd(v[i]!, v[j]!);
      keyIdea = T(`Write the two figures as a ratio and divide both by their HCF.`, `दोनों आँकड़ों को अनुपात के रूप में लिखिए और दोनों को उनके म.स.प. से भाग दीजिए।`, `ਦੋਵਾਂ ਅੰਕੜਿਆਂ ਨੂੰ ਅਨੁਪਾਤ ਵਜੋਂ ਲਿਖੋ ਅਤੇ ਦੋਵਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`);
      steps = [`${p(i)}: ${v[i]}, ${p(j)}: ${v[j]}${end}`, T(`${v[i]} : ${v[j]}; dividing both by ${g} gives ${answer}.`, `${v[i]} : ${v[j]}; दोनों को ${g} से भाग देने पर ${answer} मिलता है।`, `${v[i]} : ${v[j]}; ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${answer} ਮਿਲਦਾ ਹੈ।`)];
      break;
    }
    case "THREE_PERIOD_TOTAL":
    case "FOUR_PERIOD_TOTAL":
    case "SERIES_TOTAL": {
      const idx = task === "SERIES_TOTAL" ? [0, 1, 2, 3, 4, 5] : ix;
      const total = idx.reduce((s, i) => s + v[i]!, 0);
      answer = String(total);
      const span = task === "SERIES_TOTAL" ? T(`all six ${pws}`, `छहों ${pws}`, `ਸਾਰੇ ਛੇ ${pws}`) : list(idx);
      stem = L(
        [`How many ${many} ${pred} in ${span} together?`, `What was the total ${qtyEn} of ${data.context.en.np(data.name.en)} in ${span}?`, `Taking ${span} together, what was the ${qtyEn} of ${data.context.en.np(data.name.en)}?`],
        [`${span} में ${np} की कुल ${q} कितनी थी?`, `${span} को मिलाकर ${np} की ${q} कितनी थी?`, `${np} की ${q} ${span} में मिलाकर कितनी रही?`],
        [`${span} ਵਿੱਚ ${np} ਦੀ ਕੁੱਲ ${q} ਕਿੰਨੀ ਸੀ?`, `${span} ਨੂੰ ਮਿਲਾ ਕੇ ${np} ਦੀ ${q} ਕਿੰਨੀ ਸੀ?`, `${np} ਦੀ ${q} ${span} ਵਿੱਚ ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਰਹੀ?`],
      );
      const missOne = total - v[idx[idx.length - 1]!]!;
      options = numberOptions(total, [missOne, total + 100, total - 100], count, seed);
      keyIdea = T(`Add the figures for the ${pws} asked about.`, `पूछे गए ${pws} के आँकड़े जोड़िए।`, `ਪੁੱਛੇ ਗਏ ${pws} ਦੇ ਅੰਕੜੇ ਜੋੜੋ।`);
      steps = [`${idx.map((i) => v[i]).join(" + ")} = ${total}${end}`];
      if (task === "SERIES_TOTAL") steps = [`${idx.map((i) => `${p(i)}: ${v[i]}`).join(", ")}${end}`, ...steps];
      break;
    }
    case "THREE_PERIOD_AVERAGE": {
      const total = ix.reduce((s, i) => s + v[i]!, 0);
      const exact = total % 3 === 0;
      const avg = Math.round(total / 3);
      answer = String(avg);
      const ap = exact ? "" : T("approximate ", "लगभग ", "ਲਗਭਗ ");
      stem = L(
        [`What was the ${ap}average ${qtyEn} of ${data.context.en.np(data.name.en)} per ${pw} in ${list(ix)}?`, `${exact ? "On" : "Approximately, on"} average, how many ${many} ${pred} per ${pw} in ${list(ix)}?`, `Taking ${list(ix)} together, what was the ${ap}average ${qtyEn} of ${data.context.en.np(data.name.en)} per ${pw}?`],
        [`${list(ix)} में ${np} की ${ap}औसत ${q} कितनी थी?`, `${list(ix)} को मिलाकर ${np} की ${ap}औसत ${q} प्रति ${pw} कितनी रही?`, `इन तीन ${pws} (${list(ix)}) में ${np} की ${ap}औसत ${q} कितनी थी?`],
        [`${list(ix)} ਵਿੱਚ ${np} ਦੀ ${ap}ਔਸਤ ${q} ਕਿੰਨੀ ਸੀ?`, `${list(ix)} ਨੂੰ ਮਿਲਾ ਕੇ ${np} ਦੀ ${ap}ਔਸਤ ${q} ਪ੍ਰਤੀ ${pw} ਕਿੰਨੀ ਰਹੀ?`, `ਇਨ੍ਹਾਂ ਤਿੰਨ ${pws} (${list(ix)}) ਵਿੱਚ ${np} ਦੀ ${ap}ਔਸਤ ${q} ਕਿੰਨੀ ਸੀ?`],
      );
      options = numberOptions(avg, [Math.round(total / 2), Math.round(sum / 6)], count, seed);
      keyIdea = T(`Add the three figures and divide by 3.`, `तीनों आँकड़े जोड़िए और योग को 3 से भाग दीजिए।`, `ਤਿੰਨੇ ਅੰਕੜੇ ਜੋੜੋ ਅਤੇ ਜੋੜ ਨੂੰ 3 ਨਾਲ ਭਾਗ ਦਿਓ।`);
      steps = [`${ix.map((i) => v[i]).join(" + ")} = ${total}${end}`, exact ? `${total} ÷ 3 = ${avg}${end}` : `${total} ÷ 3 = ${(Math.round((total / 3) * 100) / 100)} ≈ ${avg}${end}`];
      break;
    }
    case "LARGEST_RISE_PERIOD": {
      const rises = v.slice(1).map((y, i) => y - v[i]!);
      const best = rises.indexOf(Math.max(...rises)) + 1;
      answer = p(best);
      stem = L(
        [`In which ${pw} did the ${qtyEn} of ${data.context.en.np(data.name.en)} rise the most over the previous ${pw}?`, `Compared with the ${pw} before it, which ${pw} saw the biggest increase in ${data.context.en.np(data.name.en)}?`, `In which ${pw} was the increase over the previous ${pw} the largest for ${data.context.en.np(data.name.en)}?`],
        [`किस ${pw} में ${np} की ${q} में पिछले ${pw} की तुलना में सबसे अधिक वृद्धि हुई?`, `पिछले ${pw} की तुलना में किस ${pw} में ${np} की ${q} सबसे ज़्यादा बढ़ी?`, `${np} की ${q} में पिछले ${pw} से सबसे बड़ी बढ़ोतरी किस ${pw} में हुई?`],
        [`ਕਿਹੜੇ ${pw} ਵਿੱਚ ${np} ਦੀ ${q} ਵਿੱਚ ਪਿਛਲੇ ${pw} ਦੇ ਮੁਕਾਬਲੇ ਸਭ ਤੋਂ ਵੱਧ ਵਾਧਾ ਹੋਇਆ?`, `ਪਿਛਲੇ ${pw} ਦੇ ਮੁਕਾਬਲੇ ਕਿਹੜੇ ${pw} ਵਿੱਚ ${np} ਦੀ ${q} ਸਭ ਤੋਂ ਵੱਧ ਵਧੀ?`, `${np} ਦੀ ${q} ਵਿੱਚ ਪਿਛਲੇ ${pw} ਤੋਂ ਸਭ ਤੋਂ ਵੱਡਾ ਵਾਧਾ ਕਿਹੜੇ ${pw} ਵਿੱਚ ਹੋਇਆ?`],
      );
      const highest = v.indexOf(Math.max(...v));
      // Options are ordered by period position so every language puts the answer in the same place.
      const picked = [best, ...[highest, ...order([1, 2, 3, 4, 5], `${seed}:rise`)].filter((i, at, all) => i !== best && all.indexOf(i) === at)].slice(0, count);
      options = order(picked, `${seed}:opts`).map(p);
      keyIdea = T(`Find the rise from each ${pw} to the next. The ${pw} with the biggest rise is the answer.`, `हर ${pw} से अगले ${pw} तक की वृद्धि निकालिए। जिस ${pw} में वृद्धि सबसे अधिक है, वही उत्तर है।`, `ਹਰ ${pw} ਤੋਂ ਅਗਲੇ ${pw} ਤੱਕ ਦਾ ਵਾਧਾ ਕੱਢੋ। ਜਿਸ ${pw} ਵਿੱਚ ਵਾਧਾ ਸਭ ਤੋਂ ਵੱਧ ਹੈ, ਉਹੀ ਉੱਤਰ ਹੈ।`);
      steps = [
        `${rises.map((r, i) => `${p(i + 1)}: ${r > 0 ? "+" : ""}${r}`).join(", ")}${end}`,
        T(`The biggest rise is ${rises[best - 1]}, in ${answer}.`, `सबसे बड़ी वृद्धि ${rises[best - 1]} है, जो ${answer} में हुई।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਵਾਧਾ ${rises[best - 1]} ਹੈ, ਜੋ ${answer} ਵਿੱਚ ਹੋਇਆ।`),
      ];
      break;
    }
    case "TWO_PAIR_RATIO": {
      const [a, b, c, d] = ix as [number, number, number, number];
      const left = v[a]! + v[b]!;
      const right = v[c]! + v[d]!;
      answer = ratio(left, right);
      const g = gcd(left, right);
      stem = L(
        [`What is the ratio of the total ${qtyEn} of ${data.context.en.np(data.name.en)} in ${p(a)} and ${p(b)} to that in ${p(c)} and ${p(d)}?`, `Taking ${p(a)} and ${p(b)} together and ${p(c)} and ${p(d)} together, in what ratio were ${many} ${pred.replace(/^were /u, "")}?`, `What is the ratio of the combined figure for ${p(a)} and ${p(b)} to the combined figure for ${p(c)} and ${p(d)}, for ${data.context.en.np(data.name.en)}?`],
        [`${p(a)} और ${p(b)} में ${np} की कुल ${q} का ${p(c)} और ${p(d)} में कुल ${q} से अनुपात क्या है?`, `${p(a)} व ${p(b)} को मिलाकर और ${p(c)} व ${p(d)} को मिलाकर ${np} की ${q} किस अनुपात में थी?`, `${np} की ${p(a)} और ${p(b)} की कुल ${q} तथा ${p(c)} और ${p(d)} की कुल ${q} का अनुपात क्या है?`],
        [`${p(a)} ਅਤੇ ${p(b)} ਵਿੱਚ ${np} ਦੀ ਕੁੱਲ ${q} ਦਾ ${p(c)} ਅਤੇ ${p(d)} ਵਿੱਚ ਕੁੱਲ ${q} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${p(a)} ਤੇ ${p(b)} ਨੂੰ ਮਿਲਾ ਕੇ ਅਤੇ ${p(c)} ਤੇ ${p(d)} ਨੂੰ ਮਿਲਾ ਕੇ ${np} ਦੀ ${q} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`, `${np} ਦੀ ${p(a)} ਅਤੇ ${p(b)} ਦੀ ਕੁੱਲ ${q} ਅਤੇ ${p(c)} ਅਤੇ ${p(d)} ਦੀ ਕੁੱਲ ${q} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`],
      );
      options = textOptions(answer, [ratio(right, left), ratio(v[a]!, v[c]!), ratio(v[b]!, v[d]!), ratio(left + 20, right), ratio(left, right + 20)].filter((r) => r !== answer), count, seed);
      keyIdea = T(`Add each pair of ${pws}, then divide both totals by their HCF.`, `दोनों जोड़ियों के आँकड़े अलग-अलग जोड़िए, फिर दोनों योगों को उनके म.स.प. से भाग दीजिए।`, `ਦੋਵਾਂ ਜੋੜੀਆਂ ਦੇ ਅੰਕੜੇ ਵੱਖ-ਵੱਖ ਜੋੜੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`);
      steps = [
        `${p(a)} + ${p(b)}: ${v[a]} + ${v[b]} = ${left}${end}`,
        `${p(c)} + ${p(d)}: ${v[c]} + ${v[d]} = ${right}${end}`,
        T(`${left} : ${right}; dividing both by ${g} gives ${answer}.`, `${left} : ${right}; दोनों को ${g} से भाग देने पर ${answer} मिलता है।`, `${left} : ${right}; ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${answer} ਮਿਲਦਾ ਹੈ।`),
      ];
      break;
    }
    case "PERCENT_CHANGE": {
      const [i, j] = [ix[0]!, ix[1]!];
      const d = v[j]! - v[i]!;
      const exact = exactPercent(d, v[i]!);
      const pct = Math.round((d * 100) / v[i]!);
      answer = `${pct}%`;
      const what = exact ? T("what", "", "") : T("approximately what", "लगभग ", "ਲਗਭਗ ");
      stem = L(
        [`By ${what} percent did the ${qtyEn} of ${data.context.en.np(data.name.en)} increase from ${p(i)} to ${p(j)}?`, `The ${qtyEn} of ${data.context.en.np(data.name.en)} rose from ${p(i)} to ${p(j)}. By ${what} percent did it rise?`, `Taking ${p(i)} as the base, by ${what} percent was the figure for ${p(j)} higher?`],
        [`${p(i)} से ${p(j)} तक ${np} की ${q} में ${what}कितने प्रतिशत की वृद्धि हुई?`, `${p(j)} में ${np} की ${q}, ${p(i)} की तुलना में ${what}कितने प्रतिशत अधिक थी?`, `${p(i)} को आधार मानें तो ${p(j)} में ${np} की ${q} ${what}कितने प्रतिशत बढ़ी?`],
        [`${p(i)} ਤੋਂ ${p(j)} ਤੱਕ ${np} ਦੀ ${q} ਵਿੱਚ ${what}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਹੋਇਆ?`, `${p(j)} ਵਿੱਚ ${np} ਦੀ ${q}, ${p(i)} ਦੇ ਮੁਕਾਬਲੇ ${what}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`, `${p(i)} ਨੂੰ ਆਧਾਰ ਮੰਨੀਏ ਤਾਂ ${p(j)} ਵਿੱਚ ${np} ਦੀ ${q} ${what}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ?`],
      );
      const traps = [Math.round((d * 100) / v[j]!), Math.round((v[j]! * 100) / v[i]!), pct + 5, pct - 5, pct + 10, pct * 2, pct + 15, pct + 20].filter((t, k, all) => t > 0 && t !== pct && all.indexOf(t) === k);
      options = textOptions(answer, traps.map((t) => `${t}%`), count, seed);
      keyIdea = T(`Percent increase = increase ÷ earlier figure × 100.`, `प्रतिशत वृद्धि = वृद्धि ÷ पहले का आँकड़ा × 100।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ਵਾਧਾ ÷ ਪਹਿਲਾਂ ਵਾਲਾ ਅੰਕੜਾ × 100।`);
      steps = [
        `${p(i)}: ${v[i]}, ${p(j)}: ${v[j]}${end}`,
        T(`Increase = ${v[j]} − ${v[i]} = ${d}.`, `वृद्धि = ${v[j]} − ${v[i]} = ${d}।`, `ਵਾਧਾ = ${v[j]} − ${v[i]} = ${d}।`),
        exact ? `${d} ÷ ${v[i]} × 100 = ${answer}${end}` : `${d} ÷ ${v[i]} × 100 = ${Math.round((d * 10000) / v[i]!) / 100} ≈ ${answer}${end}`,
      ];
      break;
    }
    case "ABOVE_AVERAGE_COUNT": {
      const avg = sum / 6;
      const above = v.filter((y) => y > avg).length;
      answer = String(above);
      stem = L(
        [`In how many of the six ${pws} was the ${qtyEn} of ${data.context.en.np(data.name.en)} more than its six-${pw} average?`, `For how many ${pws} was the ${qtyEn} of ${data.context.en.np(data.name.en)} above the average of all six ${pws}?`, `The six-${pw} average is worked out for ${data.context.en.np(data.name.en)}. In how many ${pws} was the figure above this average?`],
        [`छह में से कितने ${pws} में ${np} की ${q} छह ${pws} की औसत से अधिक थी?`, `कितने ${pws} में ${np} की ${q} सभी छह ${pws} के औसत से ऊपर रही?`, `${np} की छह ${pws} की औसत ${q} निकालें, तो कितने ${pws} में ${q} इस औसत से अधिक थी?`],
        [`ਛੇ ਵਿੱਚੋਂ ਕਿੰਨੇ ${pws} ਵਿੱਚ ${np} ਦੀ ${q} ਛੇ ${pws} ਦੀ ਔਸਤ ਨਾਲੋਂ ਵੱਧ ਸੀ?`, `ਕਿੰਨੇ ${pws} ਵਿੱਚ ${np} ਦੀ ${q} ਸਾਰੇ ਛੇ ${pws} ਦੀ ਔਸਤ ਤੋਂ ਉੱਪਰ ਰਹੀ?`, `${np} ਦੀ ਛੇ ${pws} ਦੀ ਔਸਤ ${q} ਕੱਢੀਏ, ਤਾਂ ਕਿੰਨੇ ${pws} ਵਿੱਚ ${q} ਇਸ ਔਸਤ ਨਾਲੋਂ ਵੱਧ ਸੀ?`],
      );
      const counts = [1, 2, 3, 4, 5].filter((c) => c !== above);
      options = textOptions(answer, order(counts.map(String), `${seed}:cnt`), count, seed);
      keyIdea = T(`Find the average of all six figures, then count the ${pws} above it.`, `छहों आँकड़ों का औसत निकालिए, फिर उससे अधिक वाले ${pwsD} गिनिए।`, `ਛੇ ਅੰਕੜਿਆਂ ਦੀ ਔਸਤ ਕੱਢੋ, ਫਿਰ ਉਸ ਤੋਂ ਵੱਧ ਵਾਲੇ ${pwsD} ਗਿਣੋ।`);
      steps = [
        `${v.join(" + ")} = ${sum}; ${sum} ÷ 6 = ${avg}${end}`,
        T(`Above ${avg}: ${v.map((y, i) => (y > avg ? `${p(i)} (${y})` : "")).filter(Boolean).join(", ")}. That is ${above} ${above === 1 ? pw : pws}.`, `${avg} से अधिक: ${v.map((y, i) => (y > avg ? `${p(i)} (${y})` : "")).filter(Boolean).join(", ")}। यानी ${above} ${pwsD}।`, `${avg} ਤੋਂ ਵੱਧ: ${v.map((y, i) => (y > avg ? `${p(i)} (${y})` : "")).filter(Boolean).join(", ")}। ਭਾਵ ${above} ${pwsD}।`),
      ];
      break;
    }
  }

  const correctIndex = options.indexOf(answer);
  if (correctIndex < 0) throw new Error(`DI-004 single line lost the answer for ${task}.`);
  return { questionId: `DI-004-SINGLE:${seed}:Q${index + 1}`, kind: task, difficulty, stem, options, correctIndex, answer, explanation: { keyIdea, steps } };
}

export const DI004_SINGLE_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
export const DI004_SINGLE_CONTEXT_COUNT = CONTEXTS.length;
