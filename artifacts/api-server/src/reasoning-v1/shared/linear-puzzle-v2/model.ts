// Linear and grid arrangement puzzles in exam form (floors, flats, boxes,
// days, months, dates, sessions and birth years).
//
// A puzzle places persons (or boxes) on ordered positions. Optional
// attributes (colour, city, subject ...) belong one-to-one to the persons
// and therefore sit on the same position as their owner.

export type Lang = "en" | "hi" | "pa";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type L3 = Readonly<{ en: string; hi: string; pa: string }>;

export const LANGS: readonly Lang[] = ["en", "hi", "pa"];

export type FrameKind =
  | "FLOOR" // floors 1..n from the bottom
  | "BOX" // boxes stacked from the bottom
  | "FLAT" // floors x flats grid (flats named west to east)
  | "DAY" // days of one week
  | "MONTH" // listed months of one year, one person each
  | "MONTH_DATE" // months x two dates
  | "DAY_SLOT" // days x morning/evening session
  | "YEAR"; // birth years (ages counted in the reference year)

export interface Frame {
  readonly kind: FrameKind;
  /** number of positions */
  readonly size: number;
  /** positions per group (flats per floor, dates per month, sessions per day); 1 when linear */
  readonly perGroup: number;
  /** group names (floor numbers are not named) */
  readonly groupNames?: readonly L3[];
  /** sub-position names (flat letters, dates, sessions) */
  readonly subNames?: readonly L3[];
  /** month numbers for MONTH / MONTH_DATE groups, years for YEAR positions */
  readonly values?: readonly number[];
  /** persons who take part */
  readonly persons: number;
  /** 2 only for the "one flat has two persons" variant */
  readonly capacity: 1 | 2;
  /** reference year for ages */
  readonly referenceYear?: number;
}

export type ItemClass = "P" | "A" | "B";
export type ItemId = string; // "P0", "A3", "B1"

export function itemClass(id: ItemId): ItemClass {
  return id[0] as ItemClass;
}
export function itemIndex(id: ItemId): number {
  return Number(id.slice(1));
}

export interface AttributeDef {
  readonly key: string; // COLOUR, CITY ...
  readonly values: readonly L3[];
}

export function isLinear(frame: Frame): boolean {
  return frame.kind !== "FLAT";
}
export function isVertical(frame: Frame): boolean {
  return frame.kind === "FLOOR" || frame.kind === "BOX" || frame.kind === "FLAT";
}
export function groupOf(frame: Frame, p: number): number {
  return Math.floor(p / frame.perGroup);
}
export function subOf(frame: Frame, p: number): number {
  return p % frame.perGroup;
}
export function groupCount(frame: Frame): number {
  return frame.size / frame.perGroup;
}
export function bijective(frame: Frame): boolean {
  return frame.persons === frame.size && frame.capacity === 1;
}

// ---------------------------------------------------------------------------
// Seeded randomness

export function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export class Rng {
  private state: number;
  constructor(seed: string) {
    this.state = hash(seed) || 0x9e3779b9;
  }
  next(): number {
    // mulberry32
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(n: number): number {
    return Math.floor(this.next() * n);
  }
  pick<T>(items: readonly T[]): T {
    return items[this.int(items.length)]!;
  }
  shuffle<T>(items: readonly T[]): T[] {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = this.int(i + 1);
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  }
  chance(p: number): boolean {
    return this.next() < p;
  }
}

// ---------------------------------------------------------------------------
// Pools. Hindi and Punjabi are written in their own script throughout.

export const PERSON_NAMES: readonly L3[] = Object.freeze([
  { en: "Aman", hi: "अमन", pa: "ਅਮਨ" },
  { en: "Bhavna", hi: "भावना", pa: "ਭਾਵਨਾ" },
  { en: "Chetan", hi: "चेतन", pa: "ਚੇਤਨ" },
  { en: "Divya", hi: "दिव्या", pa: "ਦਿਵਿਆ" },
  { en: "Farhan", hi: "फ़रहान", pa: "ਫ਼ਰਹਾਨ" },
  { en: "Gauri", hi: "गौरी", pa: "ਗੌਰੀ" },
  { en: "Harsh", hi: "हर्ष", pa: "ਹਰਸ਼" },
  { en: "Isha", hi: "ईशा", pa: "ਈਸ਼ਾ" },
  { en: "Jatin", hi: "जतिन", pa: "ਜਤਿਨ" },
  { en: "Kavya", hi: "काव्या", pa: "ਕਾਵਿਆ" },
  { en: "Lalit", hi: "ललित", pa: "ਲਲਿਤ" },
  { en: "Meera", hi: "मीरा", pa: "ਮੀਰਾ" },
  { en: "Naveen", hi: "नवीन", pa: "ਨਵੀਨ" },
  { en: "Pooja", hi: "पूजा", pa: "ਪੂਜਾ" },
  { en: "Rohit", hi: "रोहित", pa: "ਰੋਹਿਤ" },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ" },
  { en: "Tarun", hi: "तरुण", pa: "ਤਰੁਣ" },
  { en: "Uma", hi: "उमा", pa: "ਉਮਾ" },
  { en: "Vikas", hi: "विकास", pa: "ਵਿਕਾਸ" },
  { en: "Yamini", hi: "यामिनी", pa: "ਯਾਮਿਨੀ" },
  { en: "Zoya", hi: "ज़ोया", pa: "ਜ਼ੋਇਆ" },
  { en: "Gurpreet", hi: "गुरप्रीत", pa: "ਗੁਰਪ੍ਰੀਤ" },
  { en: "Nidhi", hi: "निधि", pa: "ਨਿਧੀ" },
  { en: "Sahil", hi: "साहिल", pa: "ਸਾਹਿਲ" },
]);

/** Box labels stay as capital letters in every language, as in bilingual papers. */
export const BOX_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "P", "Q", "R", "S", "T", "U", "V", "W"] as const;

export const COLOURS: AttributeDef = {
  key: "COLOUR",
  values: [
    { en: "Red", hi: "लाल", pa: "ਲਾਲ" },
    { en: "Blue", hi: "नीला", pa: "ਨੀਲਾ" },
    { en: "Green", hi: "हरा", pa: "ਹਰਾ" },
    { en: "Yellow", hi: "पीला", pa: "ਪੀਲਾ" },
    { en: "Pink", hi: "गुलाबी", pa: "ਗੁਲਾਬੀ" },
    { en: "White", hi: "सफ़ेद", pa: "ਚਿੱਟਾ" },
    { en: "Black", hi: "काला", pa: "ਕਾਲਾ" },
    { en: "Orange", hi: "नारंगी", pa: "ਸੰਤਰੀ" },
    { en: "Purple", hi: "बैंगनी", pa: "ਜਾਮਨੀ" },
    { en: "Brown", hi: "भूरा", pa: "ਭੂਰਾ" },
  ],
};

export const CITIES: AttributeDef = {
  key: "CITY",
  values: [
    { en: "Delhi", hi: "दिल्ली", pa: "ਦਿੱਲੀ" },
    { en: "Mumbai", hi: "मुंबई", pa: "ਮੁੰਬਈ" },
    { en: "Chennai", hi: "चेन्नई", pa: "ਚੇਨਈ" },
    { en: "Kolkata", hi: "कोलकाता", pa: "ਕੋਲਕਾਤਾ" },
    { en: "Jaipur", hi: "जयपुर", pa: "ਜੈਪੁਰ" },
    { en: "Lucknow", hi: "लखनऊ", pa: "ਲਖਨਊ" },
    { en: "Patna", hi: "पटना", pa: "ਪਟਨਾ" },
    { en: "Bhopal", hi: "भोपाल", pa: "ਭੋਪਾਲ" },
    { en: "Pune", hi: "पुणे", pa: "ਪੁਣੇ" },
    { en: "Amritsar", hi: "अमृतसर", pa: "ਅੰਮ੍ਰਿਤਸਰ" },
  ],
};

export const SUBJECTS: AttributeDef = {
  key: "SUBJECT",
  values: [
    { en: "History", hi: "इतिहास", pa: "ਇਤਿਹਾਸ" },
    { en: "Geography", hi: "भूगोल", pa: "ਭੂਗੋਲ" },
    { en: "Physics", hi: "भौतिकी", pa: "ਭੌਤਿਕ ਵਿਗਿਆਨ" },
    { en: "Chemistry", hi: "रसायन विज्ञान", pa: "ਰਸਾਇਣ ਵਿਗਿਆਨ" },
    { en: "Biology", hi: "जीव विज्ञान", pa: "ਜੀਵ ਵਿਗਿਆਨ" },
    { en: "Economics", hi: "अर्थशास्त्र", pa: "ਅਰਥ ਸ਼ਾਸਤਰ" },
    { en: "Mathematics", hi: "गणित", pa: "ਗਣਿਤ" },
    { en: "Music", hi: "संगीत", pa: "ਸੰਗੀਤ" },
    { en: "Painting", hi: "चित्रकला", pa: "ਚਿੱਤਰਕਾਰੀ" },
  ],
};

export const FRUITS: AttributeDef = {
  key: "FRUIT",
  values: [
    { en: "apples", hi: "सेब", pa: "ਸੇਬ" },
    { en: "mangoes", hi: "आम", pa: "ਅੰਬ" },
    { en: "bananas", hi: "केले", pa: "ਕੇਲੇ" },
    { en: "grapes", hi: "अंगूर", pa: "ਅੰਗੂਰ" },
    { en: "oranges", hi: "संतरे", pa: "ਸੰਤਰੇ" },
    { en: "guavas", hi: "अमरूद", pa: "ਅਮਰੂਦ" },
    { en: "pears", hi: "नाशपाती", pa: "ਨਾਸ਼ਪਾਤੀ" },
    { en: "plums", hi: "आलूबुखारे", pa: "ਆਲੂਬੁਖਾਰੇ" },
    { en: "litchis", hi: "लीची", pa: "ਲੀਚੀ" },
  ],
};

export const SPORTS: AttributeDef = {
  key: "SPORT",
  values: [
    { en: "Cricket", hi: "क्रिकेट", pa: "ਕ੍ਰਿਕਟ" },
    { en: "Hockey", hi: "हॉकी", pa: "ਹਾਕੀ" },
    { en: "Football", hi: "फ़ुटबॉल", pa: "ਫੁੱਟਬਾਲ" },
    { en: "Tennis", hi: "टेनिस", pa: "ਟੈਨਿਸ" },
    { en: "Kabaddi", hi: "कबड्डी", pa: "ਕਬੱਡੀ" },
    { en: "Badminton", hi: "बैडमिंटन", pa: "ਬੈਡਮਿੰਟਨ" },
    { en: "Chess", hi: "शतरंज", pa: "ਸ਼ਤਰੰਜ" },
    { en: "Wrestling", hi: "कुश्ती", pa: "ਕੁਸ਼ਤੀ" },
  ],
};

export const WEEKDAYS: readonly L3[] = Object.freeze([
  { en: "Monday", hi: "सोमवार", pa: "ਸੋਮਵਾਰ" },
  { en: "Tuesday", hi: "मंगलवार", pa: "ਮੰਗਲਵਾਰ" },
  { en: "Wednesday", hi: "बुधवार", pa: "ਬੁੱਧਵਾਰ" },
  { en: "Thursday", hi: "गुरुवार", pa: "ਵੀਰਵਾਰ" },
  { en: "Friday", hi: "शुक्रवार", pa: "ਸ਼ੁੱਕਰਵਾਰ" },
  { en: "Saturday", hi: "शनिवार", pa: "ਸ਼ਨਿੱਚਰਵਾਰ" },
  { en: "Sunday", hi: "रविवार", pa: "ਐਤਵਾਰ" },
]);

export const MONTHS: readonly L3[] = Object.freeze([
  { en: "January", hi: "जनवरी", pa: "ਜਨਵਰੀ" },
  { en: "February", hi: "फ़रवरी", pa: "ਫ਼ਰਵਰੀ" },
  { en: "March", hi: "मार्च", pa: "ਮਾਰਚ" },
  { en: "April", hi: "अप्रैल", pa: "ਅਪ੍ਰੈਲ" },
  { en: "May", hi: "मई", pa: "ਮਈ" },
  { en: "June", hi: "जून", pa: "ਜੂਨ" },
  { en: "July", hi: "जुलाई", pa: "ਜੁਲਾਈ" },
  { en: "August", hi: "अगस्त", pa: "ਅਗਸਤ" },
  { en: "September", hi: "सितंबर", pa: "ਸਤੰਬਰ" },
  { en: "October", hi: "अक्टूबर", pa: "ਅਕਤੂਬਰ" },
  { en: "November", hi: "नवंबर", pa: "ਨਵੰਬਰ" },
  { en: "December", hi: "दिसंबर", pa: "ਦਸੰਬਰ" },
]);

/** Days in each month of a non-leap year (February is never used in day-count clues). */
export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

export const SESSIONS: readonly L3[] = Object.freeze([
  { en: "morning", hi: "सुबह", pa: "ਸਵੇਰ" },
  { en: "evening", hi: "शाम", pa: "ਸ਼ਾਮ" },
]);

export const FLAT_LETTERS = ["P", "Q", "R"] as const;

// ---------------------------------------------------------------------------
// Small number words

const NUM_WORDS: Record<Lang, readonly string[]> = {
  en: ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven"],
  hi: ["कोई नहीं", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस", "ग्यारह"],
  pa: ["ਕੋਈ ਨਹੀਂ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ", "ਪੰਜ", "ਛੇ", "ਸੱਤ", "ਅੱਠ", "ਨੌਂ", "ਦਸ", "ਗਿਆਰਾਂ"],
};

export function numWord(n: number, lang: Lang): string {
  return NUM_WORDS[lang][n] ?? String(n);
}

/** Option text for a count answer: "None", "One", "Two" ... */
export function countOption(n: number, lang: Lang): string {
  if (lang === "en") {
    const w = n === 0 ? "None" : numWord(n, "en");
    return w[0]!.toUpperCase() + w.slice(1);
  }
  return numWord(n, lang);
}

/** Hindi / Punjabi feminine ordinals (for मंज़िल / ਮੰਜ਼ਿਲ). */
const ORD_FEM: Record<"hi" | "pa", readonly string[]> = {
  hi: ["", "पहली", "दूसरी", "तीसरी", "चौथी", "पाँचवीं", "छठी", "सातवीं", "आठवीं", "नौवीं", "दसवीं"],
  pa: ["", "ਪਹਿਲੀ", "ਦੂਜੀ", "ਤੀਜੀ", "ਚੌਥੀ", "ਪੰਜਵੀਂ", "ਛੇਵੀਂ", "ਸੱਤਵੀਂ", "ਅੱਠਵੀਂ", "ਨੌਵੀਂ", "ਦਸਵੀਂ"],
};
/** Hindi / Punjabi masculine ordinals (for स्थान / ਸਥਾਨ). */
const ORD_MASC: Record<"hi" | "pa", readonly string[]> = {
  hi: ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ", "दसवाँ"],
  pa: ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ", "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ", "ਦਸਵਾਂ"],
};
const ORD_EN = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"];

/** Oblique masculine ordinals (for "चौथे स्थान पर"). */
const ORD_MASC_OBL: Record<"hi" | "pa", readonly string[]> = {
  hi: ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें"],
  pa: ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ"],
};
export function ordMascObl(n: number, lang: "hi" | "pa"): string {
  return ORD_MASC_OBL[lang][n] ?? String(n);
}

/** English ordinal for any number: 1st, 2nd, 3rd, 11th, 22nd ... */
export function ordinalEn(n: number): string {
  const t = n % 100;
  if (t >= 11 && t <= 13) return `${n}th`;
  const d = n % 10;
  return `${n}${d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}`;
}

export function ordFem(n: number, lang: "hi" | "pa"): string {
  return ORD_FEM[lang][n] ?? String(n);
}
export function ordMasc(n: number, lang: "hi" | "pa"): string {
  return ORD_MASC[lang][n] ?? String(n);
}
export function ordEn(n: number): string {
  return ORD_EN[n] ?? `${n}th`;
}

export function pick3(lang: Lang, en: string, hi: string, pa: string): string {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

export function joinList(items: readonly string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  const and = pick3(lang, "and", "और", "ਅਤੇ");
  return items.slice(0, -1).join(", ") + " " + and + " " + items[items.length - 1];
}
