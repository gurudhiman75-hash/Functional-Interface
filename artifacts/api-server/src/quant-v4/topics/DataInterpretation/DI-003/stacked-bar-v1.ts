import { hashSeed } from "../DI-001/exact";

/**
 * DI-003 stacked (segmented) bar chart.
 *
 * English, Hindi and Punjabi are written as separate templates. Contexts are real
 * situations a bank or SSC aspirant meets: accounts opened at bank branches,
 * two-wheelers sold by a dealer, and grain grown in Punjab districts.
 */
export type Di003StackedLanguage = "en" | "hi" | "pa";
export type Di003StackedTask =
  | "DIRECT_SEGMENT_VALUE" | "CATEGORY_TOTAL" | "HIGHEST_TOTAL_CATEGORY"
  | "WITHIN_CATEGORY_SEGMENT_DIFFERENCE" | "WITHIN_CATEGORY_SEGMENT_RATIO"
  | "TWO_CATEGORY_COMBINED_TOTAL" | "SEGMENT_TOTAL_ACROSS_CATEGORIES" | "CATEGORY_TOTAL_DIFFERENCE"
  | "TWO_CATEGORY_GROUP_RATIO" | "GRAND_TOTAL" | "SEGMENT_SHARE_IN_CATEGORY";

export type Di003StackedStimulus = Readonly<{
  kind: "STACKED_BAR"; title: string; instruction: string; unit: string;
  segmentLabels: readonly [string, string, string];
  points: readonly Readonly<{ category: string; a: number; b: number; c: number }>[];
}>;
export type Di003StackedSet = Readonly<{
  packageId: "DI-003"; mode: "STACKED_BAR_V1"; seed: string; examProfile: "BANKING_MAINS"; language: Di003StackedLanguage; contextId: string;
  stimulus: Di003StackedStimulus;
  questions: readonly Readonly<{ questionId: string; kind: Di003StackedTask; difficulty: "Easy" | "Medium" | "Hard"; stem: string; options: readonly string[]; correctIndex: number; answer: string; explanation: Readonly<{ keyIdea: string; steps: readonly string[] }> }>[];
}>;

const TASKS = {
  easy: ["DIRECT_SEGMENT_VALUE", "CATEGORY_TOTAL", "HIGHEST_TOTAL_CATEGORY"] as const,
  medium: ["WITHIN_CATEGORY_SEGMENT_DIFFERENCE", "WITHIN_CATEGORY_SEGMENT_RATIO", "TWO_CATEGORY_COMBINED_TOTAL", "SEGMENT_TOTAL_ACROSS_CATEGORIES", "CATEGORY_TOTAL_DIFFERENCE"] as const,
  hard: ["TWO_CATEGORY_GROUP_RATIO", "GRAND_TOTAL", "SEGMENT_SHARE_IN_CATEGORY"] as const,
};

type Lang = Di003StackedLanguage;
type Tri = readonly [string, string, string];
/** Every phrase a question needs, written separately for each language. */
type Phrases = Readonly<{
  title: string; unit: string; segments: Tri;
  label: (x: string) => string; at: (x: string) => string; atMany: (xs: string[]) => string; all: string;
  segQ: (s: number, where: string) => string; totQ: (where: string) => string; most: string;
  segM: (s: number) => string; segMObl: (s: number) => string; totM: string; more: string;
  shareQ: (s: number, where: string) => string; diffQ: (hi: string, lo: string) => string;
}>;
type Context = Readonly<{ id: string; ordered: boolean; names: readonly (readonly [string, string, string])[]; ranges: readonly (readonly [number, number, number])[]; en: Phrases; hi: Phrases; pa: Phrases }>;

const list = (xs: string[], and: string) => (xs.length === 1 ? xs[0]! : `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const CONTEXTS: readonly Context[] = [
  {
    id: "BRANCH_ACCOUNTS", ordered: false,
    names: [["Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"], ["Patiala", "पटियाला", "ਪਟਿਆਲਾ"], ["Mohali", "मोहाली", "ਮੋਹਾਲੀ"], ["Jalandhar", "जालंधर", "ਜਲੰਧਰ"], ["Amritsar", "अमृतसर", "ਅੰਮ੍ਰਿਤਸਰ"], ["Karnal", "करनाल", "ਕਰਨਾਲ"], ["Ambala", "अंबाला", "ਅੰਬਾਲਾ"], ["Bathinda", "बठिंडा", "ਬਠਿੰਡਾ"]],
    ranges: [[5, 16, 60], [5, 8, 36], [5, 6, 30]],
    en: {
      title: "Accounts opened at five branches of a bank in a quarter", unit: "Accounts", segments: ["Savings", "Current", "Fixed deposit"],
      label: (x) => `${x} branch`, at: (x) => `at the ${x} branch`, atMany: (xs) => `at the ${list(xs, "and")} branches`, all: "at all five branches",
      segQ: (s, w) => `How many ${["savings", "current", "fixed deposit"][s]} accounts were opened ${w}?`, totQ: (w) => `How many accounts in all were opened ${w}?`,
      most: "Which branch opened the most accounts in all?",
      segM: (s) => `${["savings", "current", "fixed deposit"][s]} accounts`, segMObl: (s) => `${["savings", "current", "fixed deposit"][s]} accounts`, totM: "the total number of accounts opened", more: "",
      shareQ: (s, w) => `What percentage of the accounts opened ${w} were ${["savings", "current", "fixed deposit"][s]} accounts?`,
      diffQ: (h, l) => `How many more accounts in all were opened at the ${h} branch than at the ${l} branch?`,
    },
    hi: {
      title: "एक तिमाही में एक बैंक की पाँच शाखाओं में खोले गए खाते", unit: "खाते", segments: ["बचत", "चालू", "सावधि जमा"],
      label: (x) => `${x} शाखा`, at: (x) => `${x} शाखा में`, atMany: (xs) => `${list(xs, "और")} शाखाओं में`, all: "पाँचों शाखाओं में",
      segQ: (s, w) => `${w} कितने ${["बचत", "चालू", "सावधि जमा"][s]} खाते खोले गए?`, totQ: (w) => `${w} कुल कितने खाते खोले गए?`,
      most: "किस शाखा में कुल मिलाकर सबसे अधिक खाते खोले गए?",
      segM: (s) => `${["बचत", "चालू", "सावधि जमा"][s]} खातों की संख्या`, segMObl: (s) => `${["बचत", "चालू", "सावधि जमा"][s]} खातों की संख्या`, totM: "खोले गए कुल खातों की संख्या", more: "कितनी अधिक थी",
      shareQ: (s, w) => `${w} खोले गए कुल खातों में ${["बचत", "चालू", "सावधि जमा"][s]} खातों का हिस्सा कितने प्रतिशत था?`,
      diffQ: (h, l) => `${l} शाखा की तुलना में ${h} शाखा में कुल कितने अधिक खाते खोले गए?`,
    },
    pa: {
      title: "ਇੱਕ ਤਿਮਾਹੀ ਵਿੱਚ ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਖਾਤੇ", unit: "ਖਾਤੇ", segments: ["ਬੱਚਤ", "ਚਾਲੂ", "ਮਿਆਦੀ ਜਮ੍ਹਾਂ"],
      label: (x) => `${x} ਸ਼ਾਖਾ`, at: (x) => `${x} ਸ਼ਾਖਾ ਵਿੱਚ`, atMany: (xs) => `${list(xs, "ਅਤੇ")} ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ`, all: "ਪੰਜਾਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ",
      segQ: (s, w) => `${w} ਕਿੰਨੇ ${["ਬੱਚਤ", "ਚਾਲੂ", "ਮਿਆਦੀ ਜਮ੍ਹਾਂ"][s]} ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ?`, totQ: (w) => `${w} ਕੁੱਲ ਕਿੰਨੇ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ?`,
      most: "ਕਿਸ ਸ਼ਾਖਾ ਵਿੱਚ ਕੁੱਲ ਮਿਲਾ ਕੇ ਸਭ ਤੋਂ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ?",
      segM: (s) => `${["ਬੱਚਤ", "ਚਾਲੂ", "ਮਿਆਦੀ ਜਮ੍ਹਾਂ"][s]} ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ`, segMObl: (s) => `${["ਬੱਚਤ", "ਚਾਲੂ", "ਮਿਆਦੀ ਜਮ੍ਹਾਂ"][s]} ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ`, totM: "ਖੋਲ੍ਹੇ ਗਏ ਕੁੱਲ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ", more: "ਕਿੰਨੀ ਵੱਧ ਸੀ",
      shareQ: (s, w) => `${w} ਖੋਲ੍ਹੇ ਗਏ ਕੁੱਲ ਖਾਤਿਆਂ ਵਿੱਚ ${["ਬੱਚਤ", "ਚਾਲੂ", "ਮਿਆਦੀ ਜਮ੍ਹਾਂ"][s]} ਖਾਤਿਆਂ ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
      diffQ: (h, l) => `${l} ਸ਼ਾਖਾ ਦੇ ਮੁਕਾਬਲੇ ${h} ਸ਼ਾਖਾ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵੱਧ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ?`,
    },
  },
  {
    id: "TWO_WHEELER_SALES", ordered: true,
    names: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"].map((y) => [y, y, y] as const),
    ranges: [[10, 12, 45], [10, 8, 36], [10, 3, 15]],
    en: {
      title: "Two-wheelers sold by a dealer over five years", unit: "Two-wheelers sold", segments: ["Scooters", "Motorcycles", "Mopeds"],
      label: (x) => x, at: (x) => `in ${x}`, atMany: (xs) => `in ${list(xs, "and")}`, all: "in the five years",
      segQ: (s, w) => `How many ${["scooters", "motorcycles", "mopeds"][s]} were sold ${w}?`, totQ: (w) => `How many two-wheelers in all were sold ${w}?`,
      most: "In which year were the most two-wheelers sold in all?",
      segM: (s) => `${["scooters", "motorcycles", "mopeds"][s]} sold`, segMObl: (s) => `${["scooters", "motorcycles", "mopeds"][s]} sold`, totM: "the total number of two-wheelers sold", more: "",
      shareQ: (s, w) => `What percentage of the two-wheelers sold ${w} were ${["scooters", "motorcycles", "mopeds"][s]}?`,
      diffQ: (h, l) => `How many more two-wheelers in all were sold in ${h} than in ${l}?`,
    },
    hi: {
      title: "पाँच वर्षों में एक डीलर द्वारा बेचे गए दोपहिया वाहन", unit: "बिके दोपहिया वाहन", segments: ["स्कूटर", "मोटरसाइकिल", "मोपेड"],
      label: (x) => x, at: (x) => `${x} में`, atMany: (xs) => `${list(xs, "और")} में`, all: "पाँचों वर्षों में",
      segQ: (s, w) => `${w} बिके ${["स्कूटरों", "मोटरसाइकिलों", "मोपेडों"][s]} की संख्या कितनी थी?`, totQ: (w) => `${w} कुल कितने दोपहिया वाहन बिके?`,
      most: "किस वर्ष कुल मिलाकर सबसे अधिक दोपहिया वाहन बिके?",
      segM: (s) => `बिके ${["स्कूटरों", "मोटरसाइकिलों", "मोपेडों"][s]} की संख्या`, segMObl: (s) => `बिके ${["स्कूटरों", "मोटरसाइकिलों", "मोपेडों"][s]} की संख्या`, totM: "बिके कुल दोपहिया वाहनों की संख्या", more: "कितनी अधिक थी",
      shareQ: (s, w) => `${w} बिके कुल दोपहिया वाहनों में ${["स्कूटरों", "मोटरसाइकिलों", "मोपेडों"][s]} का हिस्सा कितने प्रतिशत था?`,
      diffQ: (h, l) => `${l} की तुलना में ${h} में कुल कितने अधिक दोपहिया वाहन बिके?`,
    },
    pa: {
      title: "ਪੰਜ ਸਾਲਾਂ ਵਿੱਚ ਇੱਕ ਡੀਲਰ ਵੱਲੋਂ ਵੇਚੇ ਗਏ ਦੋਪਹੀਆ ਵਾਹਨ", unit: "ਵਿਕੇ ਦੋਪਹੀਆ ਵਾਹਨ", segments: ["ਸਕੂਟਰ", "ਮੋਟਰਸਾਈਕਲ", "ਮੋਪੇਡ"],
      label: (x) => x, at: (x) => `${x} ਵਿੱਚ`, atMany: (xs) => `${list(xs, "ਅਤੇ")} ਵਿੱਚ`, all: "ਪੰਜਾਂ ਸਾਲਾਂ ਵਿੱਚ",
      segQ: (s, w) => `${w} ਵਿਕੇ ${["ਸਕੂਟਰਾਂ", "ਮੋਟਰਸਾਈਕਲਾਂ", "ਮੋਪੇਡਾਂ"][s]} ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`, totQ: (w) => `${w} ਕੁੱਲ ਕਿੰਨੇ ਦੋਪਹੀਆ ਵਾਹਨ ਵਿਕੇ?`,
      most: "ਕਿਸ ਸਾਲ ਕੁੱਲ ਮਿਲਾ ਕੇ ਸਭ ਤੋਂ ਵੱਧ ਦੋਪਹੀਆ ਵਾਹਨ ਵਿਕੇ?",
      segM: (s) => `ਵਿਕੇ ${["ਸਕੂਟਰਾਂ", "ਮੋਟਰਸਾਈਕਲਾਂ", "ਮੋਪੇਡਾਂ"][s]} ਦੀ ਗਿਣਤੀ`, segMObl: (s) => `ਵਿਕੇ ${["ਸਕੂਟਰਾਂ", "ਮੋਟਰਸਾਈਕਲਾਂ", "ਮੋਪੇਡਾਂ"][s]} ਦੀ ਗਿਣਤੀ`, totM: "ਵਿਕੇ ਕੁੱਲ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਦੀ ਗਿਣਤੀ", more: "ਕਿੰਨੀ ਵੱਧ ਸੀ",
      shareQ: (s, w) => `${w} ਵਿਕੇ ਕੁੱਲ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਵਿੱਚ ${["ਸਕੂਟਰਾਂ", "ਮੋਟਰਸਾਈਕਲਾਂ", "ਮੋਪੇਡਾਂ"][s]} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
      diffQ: (h, l) => `${l} ਦੇ ਮੁਕਾਬਲੇ ${h} ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵੱਧ ਦੋਪਹੀਆ ਵਾਹਨ ਵਿਕੇ?`,
    },
  },
  {
    id: "DISTRICT_GRAIN", ordered: false,
    names: [["Sangrur", "संगरूर", "ਸੰਗਰੂਰ"], ["Ludhiana", "लुधियाना", "ਲੁਧਿਆਣਾ"], ["Bathinda", "बठिंडा", "ਬਠਿੰਡਾ"], ["Patiala", "पटियाला", "ਪਟਿਆਲਾ"], ["Moga", "मोगा", "ਮੋਗਾ"], ["Firozpur", "फ़िरोज़पुर", "ਫ਼ਿਰੋਜ਼ਪੁਰ"], ["Amritsar", "अमृतसर", "ਅੰਮ੍ਰਿਤਸਰ"], ["Hoshiarpur", "होशियारपुर", "ਹੁਸ਼ਿਆਰਪੁਰ"]],
    ranges: [[5, 60, 170], [5, 40, 130], [5, 16, 40]],
    en: {
      title: "Grain produced in five districts of Punjab (in thousand tonnes)", unit: "Thousand tonnes", segments: ["Wheat", "Rice", "Maize"],
      label: (x) => x, at: (x) => `in ${x}`, atMany: (xs) => `in ${list(xs, "and")}`, all: "in the five districts",
      segQ: (s, w) => `How much ${["wheat", "rice", "maize"][s]} was produced ${w}, in thousand tonnes?`, totQ: (w) => `What was the total grain production ${w}, in thousand tonnes?`,
      most: "Which district had the highest total grain production?",
      segM: (s) => `${["wheat", "rice", "maize"][s]} production`, segMObl: (s) => `${["wheat", "rice", "maize"][s]} production`, totM: "the total grain production", more: "",
      shareQ: (s, w) => `What percentage of the grain produced ${w} was ${["wheat", "rice", "maize"][s]}?`,
      diffQ: (h, l) => `By how many thousand tonnes was the total grain production of ${h} more than that of ${l}?`,
    },
    hi: {
      title: "पंजाब के पाँच ज़िलों में अनाज उत्पादन (हज़ार टन में)", unit: "हज़ार टन", segments: ["गेहूँ", "चावल", "मक्का"],
      label: (x) => x, at: (x) => `${x} में`, atMany: (xs) => `${list(xs, "और")} में`, all: "पाँचों ज़िलों में",
      segQ: (s, w) => `${w} ${["गेहूँ", "चावल", "मक्का"][s]} का उत्पादन कितने हज़ार टन था?`, totQ: (w) => `${w} कुल अनाज उत्पादन कितने हज़ार टन था?`,
      most: "किस ज़िले में कुल अनाज उत्पादन सबसे अधिक था?",
      segM: (s) => `${["गेहूँ", "चावल", "मक्का"][s]} का उत्पादन`, segMObl: (s) => `${["गेहूँ", "चावल", "मक्का"][s]} के उत्पादन`, totM: "कुल अनाज उत्पादन", more: "कितना अधिक था",
      shareQ: (s, w) => `${w} कुल अनाज उत्पादन में ${["गेहूँ", "चावल", "मक्का"][s]} का हिस्सा कितने प्रतिशत था?`,
      diffQ: (h, l) => `${l} की तुलना में ${h} में कुल अनाज उत्पादन कितने हज़ार टन अधिक था?`,
    },
    pa: {
      title: "ਪੰਜਾਬ ਦੇ ਪੰਜ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਅਨਾਜ ਉਤਪਾਦਨ (ਹਜ਼ਾਰ ਟਨ ਵਿੱਚ)", unit: "ਹਜ਼ਾਰ ਟਨ", segments: ["ਕਣਕ", "ਚੌਲ", "ਮੱਕੀ"],
      label: (x) => x, at: (x) => `${x} ਵਿੱਚ`, atMany: (xs) => `${list(xs, "ਅਤੇ")} ਵਿੱਚ`, all: "ਪੰਜਾਂ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ",
      segQ: (s, w) => `${w} ${["ਕਣਕ", "ਚੌਲਾਂ", "ਮੱਕੀ"][s]} ਦਾ ਉਤਪਾਦਨ ਕਿੰਨੇ ਹਜ਼ਾਰ ਟਨ ਸੀ?`, totQ: (w) => `${w} ਕੁੱਲ ਅਨਾਜ ਉਤਪਾਦਨ ਕਿੰਨੇ ਹਜ਼ਾਰ ਟਨ ਸੀ?`,
      most: "ਕਿਸ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਕੁੱਲ ਅਨਾਜ ਉਤਪਾਦਨ ਸਭ ਤੋਂ ਵੱਧ ਸੀ?",
      segM: (s) => `${["ਕਣਕ", "ਚੌਲਾਂ", "ਮੱਕੀ"][s]} ਦਾ ਉਤਪਾਦਨ`, segMObl: (s) => `${["ਕਣਕ", "ਚੌਲਾਂ", "ਮੱਕੀ"][s]} ਦੇ ਉਤਪਾਦਨ`, totM: "ਕੁੱਲ ਅਨਾਜ ਉਤਪਾਦਨ", more: "ਕਿੰਨਾ ਵੱਧ ਸੀ",
      shareQ: (s, w) => `${w} ਕੁੱਲ ਅਨਾਜ ਉਤਪਾਦਨ ਵਿੱਚ ${["ਕਣਕ", "ਚੌਲਾਂ", "ਮੱਕੀ"][s]} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
      diffQ: (h, l) => `${l} ਦੇ ਮੁਕਾਬਲੇ ${h} ਵਿੱਚ ਕੁੱਲ ਅਨਾਜ ਉਤਪਾਦਨ ਕਿੰਨੇ ਹਜ਼ਾਰ ਟਨ ਵੱਧ ਸੀ?`,
    },
  },
];

function pick<T>(a: readonly T[], seed: string): T { return a[hashSeed(seed) % a.length]!; }
function shuffle<T>(a: readonly T[], seed: string) { return [...a].sort((x, y) => hashSeed(`${seed}:${JSON.stringify(x)}`) - hashSeed(`${seed}:${JSON.stringify(y)}`)); }
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : Math.abs(a) || 1; }
function ratio(a: number, b: number) { const g = gcd(a, b); return `${a / g}:${b / g}`; }
const smallRatio = (a: number, b: number) => a !== b && Math.max(a, b) / gcd(a, b) <= 25;
const PAIRS: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
const QUADS = PAIRS.flatMap(([a, b]) => PAIRS.filter(([c, d]) => a < c && new Set([a, b, c, d]).size === 4).map(([c, d]) => [a, b, c, d] as const));
const SEG_PAIRS: [number, number][] = [[0, 1], [0, 2], [1, 2]];

type Data = Readonly<{ context: Context; names: readonly (readonly [string, string, string])[]; rows: readonly (readonly [number, number, number])[] }>;

function buildData(seed: string): Data {
  const context = pick(CONTEXTS, `${seed}:ctx`);
  const start = hashSeed(`${seed}:start`) % (context.names.length - 4);
  const names = context.ordered ? context.names.slice(start, start + 5) : shuffle(context.names, `${seed}:names`).slice(0, 5);
  for (let attempt = 0; attempt < 800; attempt++) {
    const rows = [0, 1, 2, 3, 4].map((r) => context.ranges.map(([step, lo, hi], s) => step * (lo + (hashSeed(`${seed}:v:${attempt}:${r}:${s}`) % (hi - lo + 1)))) as unknown as readonly [number, number, number]);
    const totals = rows.map((row) => row[0] + row[1] + row[2]);
    if (new Set(totals).size < 5) continue;
    if (rows.some((row) => new Set(row).size < 3)) continue;
    if (!rows.some((row) => SEG_PAIRS.some(([s, t]) => smallRatio(row[s]!, row[t]!)))) continue;
    if (!QUADS.some(([a, b, c, d]) => smallRatio(totals[a]! + totals[b]!, totals[c]! + totals[d]!))) continue;
    if (!rows.some((row, r) => row.some((x) => (x * 100) % totals[r]! === 0))) continue;
    return { context, names, rows };
  }
  throw new Error(`DI-003 stacked bar could not build exam data for ${seed}.`);
}

function numericOptions(answer: number, candidates: number[], step: number, seed: string, suffix = ""): string[] {
  const out: number[] = [answer];
  for (const value of candidates) if (Number.isInteger(value) && value > 0 && !out.includes(value) && out.length < 5) out.push(value);
  for (const k of shuffle([1, -1, 2, -2, 3, -3, 4], `${seed}:near`)) { if (out.length >= 5) break; const value = answer + k * step; if (value > 0 && !out.includes(value)) out.push(value); }
  for (let k = 5; out.length < 5; k++) if (!out.includes(answer + k * step)) out.push(answer + k * step);
  return shuffle(out.map((v) => `${v}${suffix}`), `${seed}:options`);
}
function ratioOptions(a: number, b: number, others: [number, number][], seed: string): string[] {
  const answer = ratio(a, b), out = [answer];
  for (const r of [ratio(b, a), ...others.map(([x, y]) => ratio(x, y)), ratio(a, a + b)]) if (!out.includes(r) && out.length < 5) out.push(r);
  const [p, q] = answer.split(":").map(Number) as [number, number];
  for (let d = 1; out.length < 5; d++) for (const r of [`${p + d}:${q}`, `${p}:${q + d}`]) if (!out.includes(r) && out.length < 5) out.push(r);
  return shuffle(out, `${seed}:options`);
}

function q(task: Di003StackedTask, difficulty: "Easy" | "Medium" | "Hard", data: Data, lang: Lang, seed: string, index: number) {
  const L = data.context[lang], rows = data.rows, step = data.context.ranges[0]![0];
  const name = (r: number) => data.names[r]![lang === "en" ? 0 : lang === "hi" ? 1 : 2];
  const total = (r: number) => rows[r]![0] + rows[r]![1] + rows[r]![2];
  const t = (e: string, h: string, p: string) => (lang === "en" ? e : lang === "hi" ? h : p);
  const end = t(".", "।", "।");
  const ids = shuffle([0, 1, 2, 3, 4], `${seed}:ids`), i = ids[0]!, j = ids[1]!;
  const segName = (s: number) => L.segments[s]!;
  let stem = "", answer = "", options: string[] = [], keyIdea = "", steps: string[] = [];

  if (task === "DIRECT_SEGMENT_VALUE") {
    const s = hashSeed(`${seed}:seg`) % 3, value = rows[i]![s]!;
    stem = L.segQ(s, L.at(name(i)));
    answer = String(value);
    options = numericOptions(value, [rows[i]![(s + 1) % 3]!, rows[j]![s]!, total(i)], step, seed);
    keyIdea = t(`Use only the ${segName(s)} part of the ${L.label(name(i))} bar.`, `${L.label(name(i))} वाले दंड का केवल ${segName(s)} वाला भाग पढ़िए।`, `${L.label(name(i))} ਵਾਲੇ ਬਾਰ ਦਾ ਸਿਰਫ਼ ${segName(s)} ਵਾਲਾ ਹਿੱਸਾ ਪੜ੍ਹੋ।`);
    steps = [`${L.label(name(i))}, ${segName(s)} = ${value}${end}`];
  } else if (task === "CATEGORY_TOTAL") {
    stem = L.totQ(L.at(name(i)));
    answer = String(total(i));
    options = numericOptions(total(i), [rows[i]![0] + rows[i]![1], total(j), rows[i]![0] + rows[i]![2]], step, seed);
    keyIdea = t("A stacked bar's full height is the sum of its three parts.", "पूरे दंड की ऊँचाई उसके तीनों भागों का योग होती है।", "ਪੂਰੇ ਬਾਰ ਦੀ ਉਚਾਈ ਉਸ ਦੇ ਤਿੰਨਾਂ ਹਿੱਸਿਆਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।");
    steps = [`${L.label(name(i))}: ${rows[i]!.join(" + ")} = ${total(i)}${end}`];
  } else if (task === "HIGHEST_TOTAL_CATEGORY") {
    const order = [0, 1, 2, 3, 4].sort((a, b) => total(b) - total(a));
    stem = L.most;
    answer = L.label(name(order[0]!));
    options = shuffle(order, `${seed}:options`).map((r) => L.label(name(r)));
    keyIdea = t("Add the three parts of each bar and compare the totals.", "हर दंड के तीनों भाग जोड़िए और योगों की तुलना कीजिए।", "ਹਰ ਬਾਰ ਦੇ ਤਿੰਨੇ ਹਿੱਸੇ ਜੋੜੋ ਅਤੇ ਜੋੜਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।");
    steps = [
      order.map((r) => `${L.label(name(r))} ${total(r)}`).join(", ") + end,
      t(`The largest total is ${total(order[0]!)}, so the answer is ${answer}.`, `सबसे बड़ा योग ${total(order[0]!)} है, इसलिए उत्तर ${answer} है।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਜੋੜ ${total(order[0]!)} ਹੈ, ਇਸ ਲਈ ਉੱਤਰ ${answer} ਹੈ।`),
    ];
  } else if (task === "WITHIN_CATEGORY_SEGMENT_DIFFERENCE") {
    const [s1, s2] = SEG_PAIRS[hashSeed(`${seed}:sp`) % 3]!;
    const hiS = rows[i]![s1]! > rows[i]![s2]! ? s1 : s2, loS = hiS === s1 ? s2 : s1, d = rows[i]![hiS]! - rows[i]![loS]!;
    stem = t(`${cap(L.at(name(i)))}, by how much did ${L.segM(hiS)} exceed ${L.segM(loS)}?`, `${L.at(name(i))} ${L.segM(hiS)}, ${L.segMObl(loS)} से ${L.more}?`, `${L.at(name(i))} ${L.segM(hiS)}, ${L.segMObl(loS)} ਨਾਲੋਂ ${L.more}?`);
    answer = String(d);
    options = numericOptions(d, [rows[i]![hiS]! + rows[i]![loS]!, Math.abs(rows[j]![hiS]! - rows[j]![loS]!), rows[i]![loS]!], step, seed);
    keyIdea = t("Both numbers come from the same bar; take the smaller part from the larger.", "दोनों संख्याएँ एक ही दंड से हैं; बड़े भाग में से छोटा भाग घटाइए।", "ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਇੱਕੋ ਬਾਰ ਤੋਂ ਹਨ; ਵੱਡੇ ਹਿੱਸੇ ਵਿੱਚੋਂ ਛੋਟਾ ਹਿੱਸਾ ਘਟਾਓ।");
    steps = [`${segName(hiS)} = ${rows[i]![hiS]}, ${segName(loS)} = ${rows[i]![loS]}${end}`, `${t("Difference", "अंतर", "ਫ਼ਰਕ")} = ${rows[i]![hiS]} − ${rows[i]![loS]} = ${d}${end}`];
  } else if (task === "WITHIN_CATEGORY_SEGMENT_RATIO") {
    const choices = [0, 1, 2, 3, 4].flatMap((r) => SEG_PAIRS.filter(([s, u]) => smallRatio(rows[r]![s]!, rows[r]![u]!)).map(([s, u]) => [r, s, u] as const));
    const [r, s, u] = shuffle(choices, `${seed}:ratio`)[0]!;
    const a = rows[r]![s]!, b = rows[r]![u]!;
    stem = t(`${cap(L.at(name(r)))}, what is the ratio of ${L.segM(s)} to ${L.segM(u)}?`, `${L.at(name(r))} ${L.segM(s)} और ${L.segM(u)} का अनुपात क्या है?`, `${L.at(name(r))} ${L.segM(s)} ਅਤੇ ${L.segM(u)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    answer = ratio(a, b);
    const o = [0, 1, 2].find((x) => x !== s && x !== u)!;
    options = ratioOptions(a, b, [[a, rows[r]![o]!], [rows[(r + 1) % 5]![s]!, rows[(r + 1) % 5]![u]!]], seed);
    keyIdea = t("A ratio keeps the order asked in the question and is written in its lowest terms.", "अनुपात प्रश्न के क्रम में लिखा जाता है और सबसे सरल रूप में रखा जाता है।", "ਅਨੁਪਾਤ ਪ੍ਰਸ਼ਨ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।");
    steps = [`${segName(s)} : ${segName(u)} = ${a} : ${b}${end}`, `${t("Dividing both by", "दोनों को", "ਦੋਹਾਂ ਨੂੰ")} ${gcd(a, b)}${t(" gives", " से भाग देने पर", " ਨਾਲ ਭਾਗ ਕਰਨ ਉੱਤੇ")} ${answer}${end}`];
  } else if (task === "TWO_CATEGORY_COMBINED_TOTAL") {
    const pair = [i, j].sort((x, y) => x - y), sum = total(pair[0]!) + total(pair[1]!);
    stem = L.totQ(L.atMany(pair.map(name)));
    answer = String(sum);
    options = numericOptions(sum, [total(pair[0]!), sum - rows[pair[1]!]![2]!, sum + total(ids[2]!)], step, seed);
    keyIdea = t("Find each bar's full total, then add the two totals.", "हर दंड का पूरा योग निकालिए, फिर दोनों योग जोड़िए।", "ਹਰ ਬਾਰ ਦਾ ਪੂਰਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਦੋਵੇਂ ਜੋੜ ਜੋੜੋ।");
    steps = [
      ...pair.map((r) => `${L.label(name(r))}: ${rows[r]!.join(" + ")} = ${total(r)}${end}`),
      `${t("Together", "कुल", "ਕੁੱਲ")} = ${total(pair[0]!)} + ${total(pair[1]!)} = ${sum}${end}`,
    ];
  } else if (task === "SEGMENT_TOTAL_ACROSS_CATEGORIES") {
    const s = hashSeed(`${seed}:seg`) % 3, values = rows.map((row) => row[s]!), sum = values.reduce((x, y) => x + y, 0);
    stem = L.segQ(s, L.all);
    answer = String(sum);
    options = numericOptions(sum, [sum - values[0]!, rows.reduce((x, row) => x + row[(s + 1) % 3]!, 0), sum + values[4]!], step, seed);
    keyIdea = t(`Add the ${segName(s)} part of every bar.`, `हर दंड का ${segName(s)} वाला भाग जोड़िए।`, `ਹਰ ਬਾਰ ਦਾ ${segName(s)} ਵਾਲਾ ਹਿੱਸਾ ਜੋੜੋ।`);
    steps = [`${segName(s)}: ${values.join(" + ")} = ${sum}${end}`];
  } else if (task === "CATEGORY_TOTAL_DIFFERENCE") {
    const hiR = total(i) > total(j) ? i : j, loR = hiR === i ? j : i, d = total(hiR) - total(loR);
    stem = L.diffQ(name(hiR), name(loR));
    answer = String(d);
    options = numericOptions(d, [total(hiR) + total(loR), Math.abs(rows[hiR]![0]! - rows[loR]![0]!), total(hiR)], step, seed);
    keyIdea = t("Find the full total of each bar first, then subtract.", "पहले हर दंड का पूरा योग निकालिए, फिर घटाइए।", "ਪਹਿਲਾਂ ਹਰ ਬਾਰ ਦਾ ਪੂਰਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਘਟਾਓ।");
    steps = [
      `${L.label(name(hiR))}: ${rows[hiR]!.join(" + ")} = ${total(hiR)}${end}`,
      `${L.label(name(loR))}: ${rows[loR]!.join(" + ")} = ${total(loR)}${end}`,
      `${t("Difference", "अंतर", "ਫ਼ਰਕ")} = ${total(hiR)} − ${total(loR)} = ${d}${end}`,
    ];
  } else if (task === "TWO_CATEGORY_GROUP_RATIO") {
    const [a, b, c, d] = shuffle(QUADS.filter(([w, x, y, z]) => smallRatio(total(w) + total(x), total(y) + total(z))), `${seed}:quad`)[0]!;
    const left = total(a) + total(b), right = total(c) + total(d);
    stem = t(
      `What is the ratio of ${L.totM} ${L.atMany([name(a), name(b)])} to that ${L.atMany([name(c), name(d)])}?`,
      `${L.atMany([name(a), name(b)])} ${L.totM} और ${L.atMany([name(c), name(d)])} ${L.totM} का अनुपात क्या है?`,
      `${L.atMany([name(a), name(b)])} ${L.totM} ਅਤੇ ${L.atMany([name(c), name(d)])} ${L.totM} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    );
    answer = ratio(left, right);
    options = ratioOptions(left, right, [[total(a), total(c)], [total(a) + total(c), total(b) + total(d)]], seed);
    keyIdea = t("Find the full total of each bar, add each pair, then simplify the ratio.", "हर दंड का पूरा योग निकालिए, हर जोड़ी को जोड़िए, फिर अनुपात सरल कीजिए।", "ਹਰ ਬਾਰ ਦਾ ਪੂਰਾ ਜੋੜ ਕੱਢੋ, ਹਰ ਜੋੜੀ ਨੂੰ ਜੋੜੋ, ਫਿਰ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।");
    steps = [
      `${L.label(name(a))} ${total(a)} + ${L.label(name(b))} ${total(b)} = ${left}${end}`,
      `${L.label(name(c))} ${total(c)} + ${L.label(name(d))} ${total(d)} = ${right}${end}`,
      `${left} : ${right} = ${answer}${end}`,
    ];
  } else if (task === "GRAND_TOTAL") {
    const totals = [0, 1, 2, 3, 4].map(total), sum = totals.reduce((x, y) => x + y, 0);
    stem = L.totQ(L.all);
    answer = String(sum);
    options = numericOptions(sum, [sum - totals[0]!, sum - rows.reduce((x, row) => x + row[2]!, 0), sum + totals[4]!], step, seed);
    keyIdea = t("Find each bar's total and add all five.", "हर दंड का योग निकालिए और पाँचों को जोड़िए।", "ਹਰ ਬਾਰ ਦਾ ਜੋੜ ਕੱਢੋ ਅਤੇ ਪੰਜਾਂ ਨੂੰ ਜੋੜੋ।");
    steps = [
      [0, 1, 2, 3, 4].map((r) => `${L.label(name(r))} ${total(r)}`).join(", ") + end,
      `${t("Total", "कुल", "ਕੁੱਲ")} = ${totals.join(" + ")} = ${sum}${end}`,
    ];
  } else {
    const choices = [0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2].filter((s) => (rows[r]![s]! * 100) % total(r) === 0).map((s) => [r, s] as const));
    const [r, s] = shuffle(choices, `${seed}:share`)[0]!;
    const pct = (rows[r]![s]! * 100) / total(r);
    stem = L.shareQ(s, L.at(name(r)));
    answer = `${pct}%`;
    const other = (s + 1) % 3;
    const cands = [Math.round((rows[r]![other]! * 100) / total(r)), Math.round((rows[r]![s]! * 100) / (total(r) - rows[r]![s]!)), pct + 5, pct - 5].filter((x) => x > 0 && x < 100 && Math.abs(x - pct) >= 3);
    options = numericOptions(pct, cands, 5, seed, "%");
    keyIdea = t("The whole is the full bar; the part is the one segment asked about.", "पूरा भाग पूरा दंड है; हिस्सा केवल पूछा गया भाग है।", "ਪੂਰਾ ਭਾਗ ਪੂਰਾ ਬਾਰ ਹੈ; ਹਿੱਸਾ ਸਿਰਫ਼ ਪੁੱਛਿਆ ਗਿਆ ਭਾਗ ਹੈ।");
    steps = [
      `${L.label(name(r))}: ${rows[r]!.join(" + ")} = ${total(r)}${end}`,
      `${segName(s)} = ${rows[r]![s]} ÷ ${total(r)} × 100 = ${pct}%${end}`,
    ];
  }
  const correctIndex = options.indexOf(answer);
  if (correctIndex < 0 || options.length !== 5 || new Set(options).size !== 5) throw new Error(`DI-003 stacked option failure for ${task} (${seed}).`);
  return { questionId: `DI-003-STACKED:${seed}:Q${index + 1}`, kind: task, difficulty, stem, options, correctIndex, answer, explanation: { keyIdea, steps } };
}

export function generateDi003StackedBarSet(input: { seed: string; language?: Lang }): Di003StackedSet {
  const language = input.language ?? "en", data = buildData(input.seed), L = data.context[language];
  const instruction = language === "en" ? "Study the stacked bar chart and answer the questions that follow." : language === "hi" ? "दिए गए खंडित दंड आलेख का अध्ययन कीजिए और नीचे दिए प्रश्नों के उत्तर दीजिए।" : "ਦਿੱਤੇ ਗਏ ਖੰਡਿਤ ਬਾਰ ਗ੍ਰਾਫ਼ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਲੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";
  const col = language === "en" ? 0 : language === "hi" ? 1 : 2;
  const stimulus: Di003StackedStimulus = {
    kind: "STACKED_BAR", title: L.title, instruction, unit: L.unit, segmentLabels: L.segments,
    points: data.rows.map((row, r) => ({ category: L.label(data.names[r]![col]!), a: row[0], b: row[1], c: row[2] })),
  };
  const m1 = pick(TASKS.medium, `${input.seed}:m1`), m2 = TASKS.medium[(TASKS.medium.indexOf(m1) + 1) % TASKS.medium.length]!;
  const h1 = pick(TASKS.hard, `${input.seed}:h1`), h2 = TASKS.hard[(TASKS.hard.indexOf(h1) + 1) % TASKS.hard.length]!;
  const tasks: [Di003StackedTask, "Easy" | "Medium" | "Hard"][] = [[pick(TASKS.easy, `${input.seed}:e`), "Easy"], [m1, "Medium"], [m2, "Medium"], [h1, "Hard"], [h2, "Hard"]];
  return { packageId: "DI-003", mode: "STACKED_BAR_V1", seed: input.seed, examProfile: "BANKING_MAINS", language, contextId: data.context.id, stimulus, questions: tasks.map(([task, d], idx) => q(task, d, data, language, `${input.seed}:${task}:${idx}`, idx)) };
}
export const DI003_STACKED_TASKS = Object.freeze([...TASKS.easy, ...TASKS.medium, ...TASKS.hard]);
