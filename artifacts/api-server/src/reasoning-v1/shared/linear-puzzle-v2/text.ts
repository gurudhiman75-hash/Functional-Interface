import type { Clue } from "./clues.ts";
import {
  groupCount,
  groupOf,
  itemClass,
  joinList,
  numWord,
  ordFem,
  ordMasc,
  ordMascObl,
  ordinalEn,
  subOf,
  type AttributeDef,
  type Frame,
  type ItemId,
  type L3,
  type Lang,
} from "./model.ts";
import type { Puzzle } from "./puzzle.ts";

// Every sentence is written separately for English, Hindi and Punjabi.
// Hindi and Punjabi use honorific plural verbs for persons (रहते हैं,
// ਰਹਿੰਦੇ ਹਨ) and the singular for boxes. Box and flat letters stay as
// capital letters, as in bilingual exam papers.

export type Form = "subj" | "obl";

const L = (lang: Lang, en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);
export const cap = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s);
const end = (lang: Lang) => (lang === "en" ? "." : "।");

export type Cat = "VERT" | "FLAT" | "EVENT" | "YEAR";
export function catOf(frame: Frame): Cat {
  switch (frame.kind) {
    case "FLOOR":
    case "BOX":
      return "VERT";
    case "FLAT":
      return "FLAT";
    case "YEAR":
      return "YEAR";
    default:
      return "EVENT";
  }
}

const isBox = (puz: Puzzle) => puz.frame.kind === "BOX";

// ---------------------------------------------------------------------------
// Attribute families

interface FamilyText {
  noun: L3;
  /** "Aman likes Red." */
  link(subj: string, v: string, lang: Lang, neg: boolean): string;
  /** "the person who likes Red" */
  ref(v: string, lang: Lang, form: Form): string;
  intro(values: string, lang: Lang): string;
  askOf(subj: string, lang: Lang): string;
  askWho(v: string, lang: Lang): string;
  /** feminine noun in Punjabi (ਖੇਡ) */
  paFem?: boolean;
}

const PERSON_FAMILIES: Record<string, FamilyText> = {
  COLOUR: {
    noun: { en: "colour", hi: "रंग", pa: "ਰੰਗ" },
    link: (s, v, lang, neg) => L(lang, `${s} ${neg ? "does not like" : "likes"} ${v}`, `${s} को ${v} रंग पसंद ${neg ? "नहीं है" : "है"}`, `${s} ਨੂੰ ${v} ਰੰਗ ਪਸੰਦ ${neg ? "ਨਹੀਂ ਹੈ" : "ਹੈ"}`),
    ref: (v, lang) => L(lang, `the person who likes ${v}`, `${v} रंग पसंद करने वाले व्यक्ति`, `${v} ਰੰਗ ਪਸੰਦ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀ`),
    intro: (vs, lang) => L(lang, `Each of them likes a different colour: ${vs}.`, `हर व्यक्ति को एक अलग रंग पसंद है: ${vs}।`, `ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਇੱਕ ਵੱਖਰਾ ਰੰਗ ਪਸੰਦ ਹੈ: ${vs}।`),
    askOf: (s, lang) => L(lang, `Which colour does ${s} like?`, `${s} को कौन-सा रंग पसंद है?`, `${s} ਨੂੰ ਕਿਹੜਾ ਰੰਗ ਪਸੰਦ ਹੈ?`),
    askWho: (v, lang) => L(lang, `Who likes ${v}?`, `किसे ${v} रंग पसंद है?`, `ਕਿਸ ਨੂੰ ${v} ਰੰਗ ਪਸੰਦ ਹੈ?`),
  },
  CITY: {
    noun: { en: "city", hi: "शहर", pa: "ਸ਼ਹਿਰ" },
    link: (s, v, lang, neg) => L(lang, `${s} ${neg ? "does not go" : "goes"} to ${v}`, `${s} ${v} ${neg ? "नहीं जाते" : "जाते हैं"}`, `${s} ${v} ${neg ? "ਨਹੀਂ ਜਾਂਦੇ" : "ਜਾਂਦੇ ਹਨ"}`),
    ref: (v, lang) => L(lang, `the person who goes to ${v}`, `${v} जाने वाले व्यक्ति`, `${v} ਜਾਣ ਵਾਲੇ ਵਿਅਕਤੀ`),
    intro: (vs, lang) => L(lang, `Each of them goes to a different city: ${vs}.`, `हर व्यक्ति एक अलग शहर जाता है: ${vs}।`, `ਹਰ ਵਿਅਕਤੀ ਇੱਕ ਵੱਖਰੇ ਸ਼ਹਿਰ ਜਾਂਦਾ ਹੈ: ${vs}।`),
    askOf: (s, lang) => L(lang, `Which city does ${s} go to?`, `${s} किस शहर जाते हैं?`, `${s} ਕਿਹੜੇ ਸ਼ਹਿਰ ਜਾਂਦੇ ਹਨ?`),
    askWho: (v, lang) => L(lang, `Who goes to ${v}?`, `${v} कौन जाते हैं?`, `${v} ਕੌਣ ਜਾਂਦੇ ਹਨ?`),
  },
  SUBJECT: {
    noun: { en: "subject", hi: "विषय", pa: "ਵਿਸ਼ਾ" },
    link: (s, v, lang, neg) => L(lang, `${s} ${neg ? "does not study" : "studies"} ${v}`, `${s} ${v} ${neg ? "नहीं पढ़ते" : "पढ़ते हैं"}`, `${s} ${v} ${neg ? "ਨਹੀਂ ਪੜ੍ਹਦੇ" : "ਪੜ੍ਹਦੇ ਹਨ"}`),
    ref: (v, lang) => L(lang, `the person who studies ${v}`, `${v} पढ़ने वाले व्यक्ति`, `${v} ਪੜ੍ਹਨ ਵਾਲੇ ਵਿਅਕਤੀ`),
    intro: (vs, lang) => L(lang, `Each of them studies a different subject: ${vs}.`, `हर व्यक्ति एक अलग विषय पढ़ता है: ${vs}।`, `ਹਰ ਵਿਅਕਤੀ ਇੱਕ ਵੱਖਰਾ ਵਿਸ਼ਾ ਪੜ੍ਹਦਾ ਹੈ: ${vs}।`),
    askOf: (s, lang) => L(lang, `Which subject does ${s} study?`, `${s} कौन-सा विषय पढ़ते हैं?`, `${s} ਕਿਹੜਾ ਵਿਸ਼ਾ ਪੜ੍ਹਦੇ ਹਨ?`),
    askWho: (v, lang) => L(lang, `Who studies ${v}?`, `${v} कौन पढ़ते हैं?`, `${v} ਕੌਣ ਪੜ੍ਹਦੇ ਹਨ?`),
  },
  SPORT: {
    noun: { en: "sport", hi: "खेल", pa: "ਖੇਡ" },
    paFem: true,
    link: (s, v, lang, neg) => L(lang, `${s} ${neg ? "does not play" : "plays"} ${v}`, `${s} ${v} ${neg ? "नहीं खेलते" : "खेलते हैं"}`, `${s} ${v} ${neg ? "ਨਹੀਂ ਖੇਡਦੇ" : "ਖੇਡਦੇ ਹਨ"}`),
    ref: (v, lang) => L(lang, `the person who plays ${v}`, `${v} खेलने वाले व्यक्ति`, `${v} ਖੇਡਣ ਵਾਲੇ ਵਿਅਕਤੀ`),
    intro: (vs, lang) => L(lang, `Each of them plays a different sport: ${vs}.`, `हर व्यक्ति एक अलग खेल खेलता है: ${vs}।`, `ਹਰ ਵਿਅਕਤੀ ਇੱਕ ਵੱਖਰੀ ਖੇਡ ਖੇਡਦਾ ਹੈ: ${vs}।`),
    askOf: (s, lang) => L(lang, `Which sport does ${s} play?`, `${s} कौन-सा खेल खेलते हैं?`, `${s} ਕਿਹੜੀ ਖੇਡ ਖੇਡਦੇ ਹਨ?`),
    askWho: (v, lang) => L(lang, `Who plays ${v}?`, `${v} कौन खेलते हैं?`, `${v} ਕੌਣ ਖੇਡਦੇ ਹਨ?`),
  },
};

/** Colour adjective before रंग का / ਰੰਗ ਦਾ: पीला → पीले, ਨੀਲਾ → ਨੀਲੇ. */
function adjObl(v: string, lang: Lang): string {
  if (lang === "hi" && v.endsWith("ा")) return v.slice(0, -1) + "े";
  if (lang === "pa" && v.endsWith("ਾ")) return v.slice(0, -1) + "ੇ";
  return v;
}

const BOX_COLOUR: FamilyText = {
  noun: { en: "colour", hi: "रंग", pa: "ਰੰਗ" },
  link: (s, v, lang, neg) => L(lang, `${s} is ${neg ? "not " : ""}${v}`, `${s} ${adjObl(v, lang)} रंग का ${neg ? "नहीं है" : "है"}`, `${s} ${adjObl(v, lang)} ਰੰਗ ਦਾ ${neg ? "ਨਹੀਂ ਹੈ" : "ਹੈ"}`),
  ref: (v, lang, form) => L(lang, `the ${v} box`, form === "obl" ? `${adjObl(v, lang)} रंग के डिब्बे` : `${adjObl(v, lang)} रंग का डिब्बा`, form === "obl" ? `${adjObl(v, lang)} ਰੰਗ ਦੇ ਡੱਬੇ` : `${adjObl(v, lang)} ਰੰਗ ਦਾ ਡੱਬਾ`),
  intro: (vs, lang) => L(lang, `Each box is of a different colour: ${vs}.`, `हर डिब्बा अलग रंग का है: ${vs}।`, `ਹਰ ਡੱਬਾ ਵੱਖਰੇ ਰੰਗ ਦਾ ਹੈ: ${vs}।`),
  askOf: (s, lang) => L(lang, `What is the colour of ${s}?`, `${s} किस रंग का है?`, `${s} ਕਿਸ ਰੰਗ ਦਾ ਹੈ?`),
  askWho: (v, lang) => L(lang, `Which box is ${v}?`, `कौन-सा डिब्बा ${adjObl(v, lang)} रंग का है?`, `ਕਿਹੜਾ ਡੱਬਾ ${adjObl(v, lang)} ਰੰਗ ਦਾ ਹੈ?`),
};

export function familyText(puz: Puzzle, def: AttributeDef): FamilyText {
  if (isBox(puz)) return BOX_COLOUR;
  const f = PERSON_FAMILIES[def.key];
  if (!f) throw new Error("No text for attribute family " + def.key);
  return f;
}

// ---------------------------------------------------------------------------
// References to persons, boxes and attributes

export function label(puz: Puzzle, id: ItemId, lang: Lang): string {
  return puz.labels.get(id)![lang];
}

export function ref(puz: Puzzle, id: ItemId, lang: Lang, form: Form = "subj"): string {
  const c = itemClass(id);
  if (c === "P") {
    const name = label(puz, id, lang);
    if (!isBox(puz)) return name;
    return L(lang, `Box ${name}`, form === "obl" ? `डिब्बे ${name}` : `डिब्बा ${name}`, form === "obl" ? `ਡੱਬੇ ${name}` : `ਡੱਬਾ ${name}`);
  }
  const def = puz.family.get(id)!;
  return familyText(puz, def).ref(label(puz, id, lang), lang, form);
}

/** Bare option label: a person's name or a box letter. */
export function optionName(puz: Puzzle, id: ItemId, lang: Lang): string {
  return label(puz, id, lang);
}

// ---------------------------------------------------------------------------
// Positions

const SESSION_ADV: Record<Lang, readonly string[]> = {
  en: ["morning", "evening"],
  hi: ["सुबह", "शाम को"],
  pa: ["ਸਵੇਰੇ", "ਸ਼ਾਮ ਨੂੰ"],
};

/** Short position name used in tables and options: "Floor 4", "चौथी मंज़िल", "Wednesday morning", "8 March". */
export function posName(puz: Puzzle, p: number, lang: Lang): string {
  const f = puz.frame;
  switch (f.kind) {
    case "FLOOR":
      return L(lang, `Floor ${p + 1}`, `${ordFem(p + 1, "hi")} मंज़िल`, `${ordFem(p + 1, "pa")} ਮੰਜ਼ਿਲ`);
    case "BOX":
      return L(lang, `Position ${p + 1}`, `${ordMasc(p + 1, "hi")} स्थान`, `${ordMasc(p + 1, "pa")} ਸਥਾਨ`);
    case "FLAT": {
      const g = groupOf(f, p) + 1;
      const s = f.subNames![subOf(f, p)]![lang];
      return L(lang, `Floor ${g}, flat ${s}`, `${ordFem(g, "hi")} मंज़िल, घर ${s}`, `${ordFem(g, "pa")} ਮੰਜ਼ਿਲ, ਘਰ ${s}`);
    }
    case "DAY":
    case "MONTH":
      return f.groupNames![p]![lang];
    case "DAY_SLOT":
      return `${f.groupNames![groupOf(f, p)]![lang]} ${f.subNames![subOf(f, p)]![lang]}`;
    case "MONTH_DATE":
      return `${f.subNames![subOf(f, p)]![lang]} ${f.groupNames![groupOf(f, p)]![lang]}`;
    case "YEAR":
      return String(f.values![p]);
  }
}

/** Adverb of place or time: "on floor 4", "चौथी मंज़िल पर", "on Wednesday morning". */
export function posAdv(puz: Puzzle, p: number, lang: Lang): string {
  const f = puz.frame;
  switch (f.kind) {
    case "FLOOR":
      return floorAdv(p, lang);
    case "BOX":
      return L(lang, `at position ${p + 1} from the bottom`, `नीचे से ${ordMascObl(p + 1, "hi")} स्थान पर`, `ਹੇਠਾਂ ਤੋਂ ${ordMascObl(p + 1, "pa")} ਸਥਾਨ ਉੱਤੇ`);
    case "FLAT": {
      const g = groupOf(f, p) + 1;
      const s = f.subNames![subOf(f, p)]![lang];
      return L(lang, `in flat ${s} on floor ${g}`, `${ordFem(g, "hi")} मंज़िल के घर ${s} में`, `${ordFem(g, "pa")} ਮੰਜ਼ਿਲ ਦੇ ਘਰ ${s} ਵਿੱਚ`);
    }
    case "DAY":
      return dayAdv(puz, p, lang);
    case "DAY_SLOT": {
      const d = f.groupNames![groupOf(f, p)]![lang];
      const s = SESSION_ADV[lang][subOf(f, p)]!;
      return L(lang, `on ${d} ${s}`, `${d} ${s}`, `${d} ${s}`);
    }
    case "MONTH":
      return monthAdv(f.groupNames![p]!, lang);
    case "MONTH_DATE": {
      const m = f.groupNames![groupOf(f, p)]![lang];
      const d = f.subNames![subOf(f, p)]![lang];
      return L(lang, `on ${d} ${m}`, `${d} ${m} को`, `${d} ${m} ਨੂੰ`);
    }
    case "YEAR":
      return L(lang, `in ${f.values![p]}`, `${f.values![p]} में`, `${f.values![p]} ਵਿੱਚ`);
  }
}

function floorAdv(level: number, lang: Lang): string {
  return L(lang, `on floor ${level + 1}`, `${ordFem(level + 1, "hi")} मंज़िल पर`, `${ordFem(level + 1, "pa")} ਮੰਜ਼ਿਲ ਉੱਤੇ`);
}
function dayAdv(puz: Puzzle, p: number, lang: Lang): string {
  const d = puz.frame.groupNames![p]![lang];
  return L(lang, `on ${d}`, `${d} को`, `${d} ਨੂੰ`);
}
function monthAdv(m: L3, lang: Lang): string {
  return L(lang, `in ${m.en}`, `${m.hi} में`, `${m.pa} ਵਿੱਚ`);
}

/** Column header for positions. */
export function posHeader(puz: Puzzle, lang: Lang): string {
  switch (puz.frame.kind) {
    case "FLOOR":
    case "FLAT":
      return L(lang, "Floor", "मंज़िल", "ਮੰਜ਼ਿਲ");
    case "BOX":
      return L(lang, "Position", "स्थान", "ਸਥਾਨ");
    case "DAY":
      return L(lang, "Day", "दिन", "ਦਿਨ");
    case "DAY_SLOT":
      return L(lang, "Day and time", "दिन और समय", "ਦਿਨ ਅਤੇ ਸਮਾਂ");
    case "MONTH":
      return L(lang, "Month", "महीना", "ਮਹੀਨਾ");
    case "MONTH_DATE":
      return L(lang, "Date", "तारीख़", "ਤਾਰੀਖ਼");
    case "YEAR":
      return L(lang, "Year of birth", "जन्म वर्ष", "ਜਨਮ ਸਾਲ");
  }
}

export function personHeader(puz: Puzzle, lang: Lang): string {
  return isBox(puz) ? L(lang, "Box", "डिब्बा", "ਡੱਬਾ") : L(lang, "Person", "व्यक्ति", "ਵਿਅਕਤੀ");
}

export function vacantWord(lang: Lang): string {
  return L(lang, "vacant", "खाली", "ਖਾਲੀ");
}

export function caseWord(lang: Lang): string {
  return L(lang, "Case", "स्थिति", "ਸਥਿਤੀ");
}

// ---------------------------------------------------------------------------
// Event frames: "Aman's meeting", "अमन की बैठक", "ਅਮਨ ਦਾ ਜਨਮਦਿਨ"

function eventFem(puz: Puzzle): boolean {
  return puz.frame.kind === "DAY" || puz.frame.kind === "DAY_SLOT";
}
function eventNoun(puz: Puzzle, lang: Lang, plural = false): string {
  if (eventFem(puz)) return L(lang, plural ? "meetings" : "meeting", plural ? "बैठकें" : "बैठक", plural ? "ਬੈਠਕਾਂ" : "ਬੈਠਕ");
  return L(lang, plural ? "birthdays" : "birthday", "जन्मदिन", "ਜਨਮਦਿਨ");
}

export function eventNP(puz: Puzzle, id: ItemId, lang: Lang, form: Form = "subj"): string {
  const r = ref(puz, id, lang, "obl");
  const noun = eventNoun(puz, lang);
  if (lang === "en") return itemClass(id) === "P" ? `${r}'s ${noun}` : `the ${noun} of ${r}`;
  const fem = eventFem(puz);
  if (lang === "hi") return `${r} ${fem ? "की" : form === "obl" ? "के" : "का"} ${noun}`;
  return `${r} ${fem ? "ਦੀ" : form === "obl" ? "ਦੇ" : "ਦਾ"} ${noun}`;
}

// ---------------------------------------------------------------------------
// Verbs

function verb(puz: Puzzle, lang: Lang, neg: boolean): string {
  if (isBox(puz)) return L(lang, neg ? "is not kept" : "is kept", neg ? "नहीं रखा गया है" : "रखा गया है", neg ? "ਨਹੀਂ ਰੱਖਿਆ ਗਿਆ" : "ਰੱਖਿਆ ਗਿਆ ਹੈ");
  return L(lang, neg ? "does not live" : "lives", neg ? "नहीं रहते" : "रहते हैं", neg ? "ਨਹੀਂ ਰਹਿੰਦੇ" : "ਰਹਿੰਦੇ ਹਨ");
}

/** Subject + adverb + verb for floors, boxes and flats. */
function placeSentence(puz: Puzzle, x: ItemId, adv: string, lang: Lang, neg = false, comma = false): string {
  const s = ref(puz, x, lang, "subj");
  if (lang === "en") return `${cap(s)} ${verb(puz, lang, neg)} ${adv}.`;
  return `${s}${comma ? "," : ""} ${adv} ${verb(puz, lang, neg)}${end(lang)}`;
}

function eventSentence(puz: Puzzle, x: ItemId, adv: string, lang: Lang, neg = false, comma = false): string {
  const s = eventNP(puz, x, lang, "subj");
  if (lang === "en") return `${cap(s)} is ${neg ? "not " : ""}${adv}.`;
  return `${s}${comma ? "," : ""} ${adv} ${L(lang, "", neg ? "नहीं है" : "है", neg ? "ਨਹੀਂ ਹੈ" : "ਹੈ")}${end(lang)}`;
}

function yearAtSentence(puz: Puzzle, x: ItemId, p: number, lang: Lang, neg = false): string {
  const yr = puz.frame.values![p]!;
  if (lang === "en") return `${cap(ref(puz, x, lang))} was ${neg ? "not " : ""}born in ${yr}.`;
  const r = ref(puz, x, lang, "obl");
  return L(lang, "", `${r} का जन्म ${yr} में ${neg ? "नहीं हुआ था" : "हुआ था"}।`, `${r} ਦਾ ਜਨਮ ${yr} ਵਿੱਚ ${neg ? "ਨਹੀਂ ਹੋਇਆ ਸੀ" : "ਹੋਇਆ ਸੀ"}।`);
}

/** "X lives on floor 4." for any frame. */
export function atSentence(puz: Puzzle, x: ItemId, p: number, lang: Lang, neg = false): string {
  switch (catOf(puz.frame)) {
    case "VERT":
    case "FLAT":
      return placeSentence(puz, x, posAdv(puz, p, lang), lang, neg);
    case "EVENT":
      return eventSentence(puz, x, posAdv(puz, p, lang), lang, neg);
    case "YEAR":
      return yearAtSentence(puz, x, p, lang, neg);
  }
}

export function linkSentence(puz: Puzzle, person: ItemId, attr: ItemId, lang: Lang, neg = false): string {
  const def = puz.family.get(attr)!;
  const s = familyText(puz, def).link(ref(puz, person, lang, "subj"), label(puz, attr, lang), lang, neg);
  return `${cap(s)}${end(lang)}`;
}

export function vacantSentence(puz: Puzzle, positions: readonly number[], lang: Lang): string {
  const names = positions.map((p) => posName(puz, p, lang));
  if (lang === "en") {
    if (puz.frame.kind === "FLOOR") {
      const nums = positions.map((p) => String(p + 1));
      return positions.length === 1 ? `Floor ${nums[0]} is vacant.` : `Floors ${joinList(nums, "en")} are vacant.`;
    }
    return `${joinList(names, "en")} ${positions.length === 1 ? "is" : "are"} vacant.`;
  }
  if (puz.frame.kind === "FLOOR") {
    const ords = positions.map((p) => ordFem(p + 1, lang));
    const word = L(lang, "", "मंज़िल", "ਮੰਜ਼ਿਲ");
    const verb = positions.length === 1 ? L(lang, "", "है", "ਹੈ") : L(lang, "", "हैं", "ਹਨ");
    return `${joinList(ords, lang)} ${word} ${L(lang, "", "खाली", "ਖਾਲੀ")} ${verb}${end(lang)}`;
  }
  const verb = positions.length === 1 ? L(lang, "", "है", "ਹੈ") : L(lang, "", "हैं", "ਹਨ");
  return `${joinList(names, lang)} ${L(lang, "", "खाली", "ਖਾਲੀ")} ${verb}${end(lang)}`;
}

// ---------------------------------------------------------------------------
// Clue sentences

function unitWord(puz: Puzzle, n: number, lang: Lang): string {
  if (isBox(puz)) return L(lang, n === 1 ? "place" : "places", "स्थान", "ਸਥਾਨ");
  return L(lang, n === 1 ? "floor" : "floors", "मंज़िल", n === 1 ? "ਮੰਜ਼ਿਲ" : "ਮੰਜ਼ਿਲਾਂ");
}

function parityWord(even: boolean, lang: Lang): string {
  return L(lang, even ? "even-numbered" : "odd-numbered", even ? "सम संख्या वाली" : "विषम संख्या वाली", even ? "ਜਿਸਤ ਸੰਖਿਆ ਵਾਲੀ" : "ਟਾਂਕ ਸੰਖਿਆ ਵਾਲੀ");
}

/** Floor-level adverbs shared by floor and flat frames; `level` is the 0-based floor. */
function levelAdv(puz: Puzzle, c: Clue, lang: Lang): string | null {
  const box = isBox(puz);
  const ordM = (n: number) => (lang === "en" ? String(n) : ordMascObl(n, lang));
  const ordF = (n: number) => (lang === "en" ? String(n) : ordFem(n, lang));
  switch (c.t) {
    case "PARITY":
      if (box) return L(lang, `at an ${c.even ? "even" : "odd"}-numbered position`, `${c.even ? "सम" : "विषम"} संख्या वाले स्थान पर`, `${c.even ? "ਜਿਸਤ" : "ਟਾਂਕ"} ਸੰਖਿਆ ਵਾਲੇ ਸਥਾਨ ਉੱਤੇ`);
      return L(lang, `on an ${parityWord(c.even, "en")} floor`, `${parityWord(c.even, "hi")} मंज़िल पर`, `${parityWord(c.even, "pa")} ਮੰਜ਼ਿਲ ਉੱਤੇ`);
    case "RANGE": {
      const k = c.k + 1;
      const up = c.dir === 1;
      if (box) return L(lang, `${up ? "above" : "below"} position ${k}`, `${ordM(k)} स्थान से ${up ? "ऊपर" : "नीचे"}`, `${ordM(k)} ਸਥਾਨ ਤੋਂ ${up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"}`);
      return L(lang, `on a floor ${up ? "above" : "below"} floor ${k}`, `${ordF(k)} मंज़िल से ${up ? "ऊपर" : "नीचे"} किसी मंज़िल पर`, `${ordF(k)} ਮੰਜ਼ਿਲ ਤੋਂ ${up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ਕਿਸੇ ਮੰਜ਼ਿਲ ਉੱਤੇ`);
    }
    case "PARITY_RANGE": {
      const k = c.k + 1;
      const up = c.dir === 1;
      if (box) {
        const e = c.even ? "even" : "odd";
        return L(lang, `at an ${e}-numbered position ${up ? "above" : "below"} position ${k}`, `${ordM(k)} स्थान से ${up ? "ऊपर" : "नीचे"} किसी ${c.even ? "सम" : "विषम"} संख्या वाले स्थान पर`, `${ordM(k)} ਸਥਾਨ ਤੋਂ ${up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ਕਿਸੇ ${c.even ? "ਜਿਸਤ" : "ਟਾਂਕ"} ਸੰਖਿਆ ਵਾਲੇ ਸਥਾਨ ਉੱਤੇ`);
      }
      return L(lang, `on an ${parityWord(c.even, "en")} floor ${up ? "above" : "below"} floor ${k}`, `${ordF(k)} मंज़िल से ${up ? "ऊपर" : "नीचे"} किसी ${parityWord(c.even, "hi")} मंज़िल पर`, `${ordF(k)} ਮੰਜ਼ਿਲ ਤੋਂ ${up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ਕਿਸੇ ${parityWord(c.even, "pa")} ਮੰਜ਼ਿਲ ਉੱਤੇ`);
    }
    case "EXTREME":
      if (box) return L(lang, "either at the bottom or at the top of the stack", "या तो सबसे नीचे या सबसे ऊपर", "ਜਾਂ ਤਾਂ ਸਭ ਤੋਂ ਹੇਠਾਂ ਜਾਂ ਸਭ ਤੋਂ ਉੱਪਰ");
      return L(lang, "either on the bottom floor or on the top floor", "या तो सबसे नीचे की मंज़िल पर या सबसे ऊपर की मंज़िल पर", "ਜਾਂ ਤਾਂ ਸਭ ਤੋਂ ਹੇਠਲੀ ਮੰਜ਼ਿਲ ਉੱਤੇ ਜਾਂ ਸਭ ਤੋਂ ਉੱਪਰਲੀ ਮੰਜ਼ਿਲ ਉੱਤੇ");
    default:
      return null;
  }
}

function vertClue(puz: Puzzle, c: Clue, lang: Lang): string {
  const box = isBox(puz);
  const R = (id: ItemId, form: Form = "subj") => ref(puz, id, lang, form);
  const lv = levelAdv(puz, c, lang);
  if (lv) return placeSentence(puz, (c as { x: ItemId }).x, lv, lang);
  switch (c.t) {
    case "AT":
      return placeSentence(puz, c.x, posAdv(puz, c.p, lang), lang);
    case "NOT_AT":
      return placeSentence(puz, c.x, posAdv(puz, c.p, lang), lang, true);
    case "DIST": {
      const y = R(c.y, "obl");
      if (c.d === 1) return placeSentence(puz, c.x, L(lang, `immediately above ${y}`, `${y} के ठीक ऊपर`, `${y} ਦੇ ਠੀਕ ਉੱਪਰ`), lang, false, true);
      const n = numWord(c.d, lang);
      return placeSentence(puz, c.x, L(lang, `${n} ${unitWord(puz, c.d, "en")} above ${y}`, `${y} से ${n} ${unitWord(puz, c.d, "hi")} ऊपर`, `${y} ਤੋਂ ${n} ${unitWord(puz, c.d, "pa")} ਉੱਪਰ`), lang, false, true);
    }
    case "ORDER": {
      const y = R(c.y, "obl");
      if (box) return placeSentence(puz, c.x, L(lang, `somewhere above ${y}`, `${y} से ऊपर कहीं`, `${y} ਤੋਂ ਉੱਪਰ ਕਿਤੇ`), lang, false, true);
      return placeSentence(puz, c.x, L(lang, `on some floor above ${y}`, `${y} से ऊपर किसी मंज़िल पर`, `${y} ਤੋਂ ਉੱਪਰ ਕਿਸੇ ਮੰਜ਼ਿਲ ਉੱਤੇ`), lang, false, true);
    }
    case "NOT_ADJ": {
      const y = R(c.y, "obl");
      return placeSentence(puz, c.x, L(lang, `neither immediately above nor immediately below ${y}`, `${y} के न ठीक ऊपर, न ठीक नीचे`, `${y} ਦੇ ਨਾ ਠੀਕ ਉੱਪਰ, ਨਾ ਠੀਕ ਹੇਠਾਂ`), lang, false, true);
    }
    case "GAP": {
      const x = R(c.x, "obl"), y = R(c.y, "obl");
      const n = numWord(c.g, lang);
      if (box) {
        return L(
          lang,
          `${cap(n)} ${c.g === 1 ? "box is" : "boxes are"} kept between ${x} and ${y}.`,
          `${x} और ${y} के बीच ${n} ${c.g === 1 ? "डिब्बा रखा गया है" : "डिब्बे रखे गए हैं"}।`,
          `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ${n} ${c.g === 1 ? "ਡੱਬਾ ਰੱਖਿਆ ਗਿਆ ਹੈ" : "ਡੱਬੇ ਰੱਖੇ ਗਏ ਹਨ"}।`,
        );
      }
      if (puz.vacant.length === 0 && puz.frame.capacity === 1) {
        return L(
          lang,
          `${cap(n)} ${c.g === 1 ? "person lives" : "persons live"} between ${x} and ${y}.`,
          `${x} और ${y} के बीच ${n} ${c.g === 1 ? "व्यक्ति रहता है" : "व्यक्ति रहते हैं"}।`,
          `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ${n} ${c.g === 1 ? "ਵਿਅਕਤੀ ਰਹਿੰਦਾ ਹੈ" : "ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ"}।`,
        );
      }
      return L(
        lang,
        `There ${c.g === 1 ? "is one floor" : `are ${n} floors`} between the floors of ${x} and ${y}.`,
        `${x} और ${y} की मंज़िलों के बीच ${n} ${c.g === 1 ? "मंज़िल है" : "मंज़िलें हैं"}।`,
        `${x} ਅਤੇ ${y} ਦੀਆਂ ਮੰਜ਼ਿਲਾਂ ਵਿਚਕਾਰ ${n} ${c.g === 1 ? "ਮੰਜ਼ਿਲ ਹੈ" : "ਮੰਜ਼ਿਲਾਂ ਹਨ"}।`,
      );
    }
    case "COUNT_EQ": {
      const x = R(c.x, "obl"), y = R(c.y, "obl");
      if (box) {
        return L(
          lang,
          `As many boxes are kept above ${x} as are kept below ${y}.`,
          `${x} के ऊपर जितने डिब्बे रखे गए हैं, ${y} के नीचे उतने ही डिब्बे रखे गए हैं।`,
          `${x} ਦੇ ਉੱਪਰ ਜਿੰਨੇ ਡੱਬੇ ਰੱਖੇ ਗਏ ਹਨ, ${y} ਦੇ ਹੇਠਾਂ ਉੰਨੇ ਹੀ ਡੱਬੇ ਰੱਖੇ ਗਏ ਹਨ।`,
        );
      }
      return L(
        lang,
        `As many persons live above ${x} as live below ${y}.`,
        `${x} के ऊपर जितने व्यक्ति रहते हैं, ${y} के नीचे उतने ही व्यक्ति रहते हैं।`,
        `${x} ਦੇ ਉੱਪਰ ਜਿੰਨੇ ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ, ${y} ਦੇ ਹੇਠਾਂ ਉੰਨੇ ਹੀ ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ।`,
      );
    }
    case "SAME_GROUP": {
      const x = R(c.x), y = R(c.y);
      return L(lang, `${cap(x)} and ${y} live on the same floor.`, `${x} और ${y} एक ही मंज़िल पर रहते हैं।`, `${x} ਅਤੇ ${y} ਇੱਕੋ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ।`);
    }
    case "VACANT_NEXT": {
      const x = R(c.x, "obl");
      const up = c.dir === 1;
      return L(
        lang,
        `The floor immediately ${up ? "above" : "below"} ${x} is vacant.`,
        `${x} के ठीक ${up ? "ऊपर" : "नीचे"} वाली मंज़िल खाली है।`,
        `${x} ਦੇ ਠੀਕ ${up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ਵਾਲੀ ਮੰਜ਼ਿਲ ਖਾਲੀ ਹੈ।`,
      );
    }
    case "VACANT_AT":
      return vacantSentence(puz, [c.p], lang);
    case "LINK":
      return linkSentence(puz, c.x, c.y, lang);
    case "NOT_LINK":
      return linkSentence(puz, c.x, c.y, lang, true);
    default:
      throw new Error(`No ${puz.frame.kind} text for clue ${c.t}`);
  }
}

function flatClue(puz: Puzzle, c: Clue, lang: Lang): string {
  const f = puz.frame;
  const R = (id: ItemId, form: Form = "subj") => ref(puz, id, lang, form);
  const lv = levelAdv(puz, c, lang);
  if (lv) return placeSentence(puz, (c as { x: ItemId }).x, lv, lang);
  const flat = (s: number) => f.subNames![s]![lang];
  switch (c.t) {
    case "AT":
      return placeSentence(puz, c.x, posAdv(puz, c.p, lang), lang);
    case "GROUP":
      return placeSentence(puz, c.x, floorAdv(c.g, lang), lang);
    case "NOT_GROUP":
      return placeSentence(puz, c.x, floorAdv(c.g, lang), lang, true);
    case "SUB":
      return placeSentence(puz, c.x, L(lang, `in flat ${flat(c.s)}`, `घर ${flat(c.s)} में`, `ਘਰ ${flat(c.s)} ਵਿੱਚ`), lang);
    case "NOT_SUB":
      return placeSentence(puz, c.x, L(lang, `in flat ${flat(c.s)}`, `घर ${flat(c.s)} में`, `ਘਰ ${flat(c.s)} ਵਿੱਚ`), lang, true);
    case "DIST": {
      const y = R(c.y, "obl");
      const n = numWord(c.d, lang);
      if (c.d === 1) return placeSentence(puz, c.x, L(lang, `immediately above ${y}, in the same type of flat`, `${y} के ठीक ऊपर, उसी प्रकार के घर में`, `${y} ਦੇ ਠੀਕ ਉੱਪਰ, ਉਸੇ ਕਿਸਮ ਦੇ ਘਰ ਵਿੱਚ`), lang, false, true);
      return placeSentence(puz, c.x, L(lang, `${n} floors above ${y}, in the same type of flat`, `${y} से ${n} मंज़िल ऊपर, उसी प्रकार के घर में`, `${y} ਤੋਂ ${n} ਮੰਜ਼ਿਲਾਂ ਉੱਪਰ, ਉਸੇ ਕਿਸਮ ਦੇ ਘਰ ਵਿੱਚ`), lang, false, true);
    }
    case "FLOOR_DIST": {
      const y = R(c.y, "obl");
      const n = numWord(c.d, lang);
      return placeSentence(
        puz,
        c.x,
        L(
          lang,
          `${n} ${c.d === 1 ? "floor" : "floors"} above ${y}, but in a different type of flat`,
          `${y} से ${n} मंज़िल ऊपर, पर अलग प्रकार के घर में`,
          `${y} ਤੋਂ ${n} ${c.d === 1 ? "ਮੰਜ਼ਿਲ" : "ਮੰਜ਼ਿਲਾਂ"} ਉੱਪਰ, ਪਰ ਵੱਖਰੀ ਕਿਸਮ ਦੇ ਘਰ ਵਿੱਚ`,
        ),
        lang,
        false,
        true,
      );
    }
    case "EAST": {
      const y = R(c.y, "obl");
      return placeSentence(puz, c.x, L(lang, `immediately to the east of ${y}, on the same floor`, `उसी मंज़िल पर ${y} के ठीक पूर्व में`, `ਉਸੇ ਮੰਜ਼ਿਲ ਉੱਤੇ ${y} ਦੇ ਠੀਕ ਪੂਰਬ ਵਿੱਚ`), lang, false, true);
    }
    case "ORDER": {
      const y = R(c.y, "obl");
      return placeSentence(puz, c.x, L(lang, `on some floor above ${y}`, `${y} से ऊपर किसी मंज़िल पर`, `${y} ਤੋਂ ਉੱਪਰ ਕਿਸੇ ਮੰਜ਼ਿਲ ਉੱਤੇ`), lang, false, true);
    }
    case "SAME_GROUP": {
      const x = R(c.x), y = R(c.y);
      return L(lang, `${cap(x)} and ${y} live on the same floor.`, `${x} और ${y} एक ही मंज़िल पर रहते हैं।`, `${x} ਅਤੇ ${y} ਇੱਕੋ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ।`);
    }
    case "SAME_SUB": {
      const x = R(c.x), y = R(c.y);
      return L(lang, `${cap(x)} and ${y} live in the same type of flat.`, `${x} और ${y} एक ही प्रकार के घरों में रहते हैं।`, `${x} ਅਤੇ ${y} ਇੱਕੋ ਕਿਸਮ ਦੇ ਘਰਾਂ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।`);
    }
    case "LINK":
      return linkSentence(puz, c.x, c.y, lang);
    case "NOT_LINK":
      return linkSentence(puz, c.x, c.y, lang, true);
    default:
      throw new Error(`No FLAT text for clue ${c.t}`);
  }
}

function eventClue(puz: Puzzle, c: Clue, lang: Lang): string {
  const f = puz.frame;
  const E = (id: ItemId, form: Form = "subj") => eventNP(puz, id, lang, form);
  const day = f.kind === "DAY" || f.kind === "DAY_SLOT";
  const anyTime = L(lang, "", "किसी समय", "ਕਿਸੇ ਸਮੇਂ");
  switch (c.t) {
    case "AT":
      return eventSentence(puz, c.x, posAdv(puz, c.p, lang), lang);
    case "NOT_AT":
      return eventSentence(puz, c.x, posAdv(puz, c.p, lang), lang, true);
    case "GROUP":
    case "NOT_GROUP": {
      const g = f.groupNames![c.g]!;
      const adv = day ? L(lang, `on ${g.en}`, `${g.hi} को`, `${g.pa} ਨੂੰ`) : monthAdv(g, lang);
      return eventSentence(puz, c.x, adv, lang, c.t === "NOT_GROUP");
    }
    case "SUB":
    case "NOT_SUB": {
      let adv: string;
      if (day) {
        const m = c.s === 0;
        adv = L(lang, `in ${m ? "a morning" : "an evening"} slot`, `किसी दिन ${SESSION_ADV.hi[c.s]}`, `ਕਿਸੇ ਦਿਨ ${SESSION_ADV.pa[c.s]}`);
      } else {
        const d = f.subNames![c.s]!;
        adv = L(lang, `on the ${ordinalEn(Number(d.en))} of some month`, `किसी महीने की ${d.hi} तारीख़ को`, `ਕਿਸੇ ਮਹੀਨੇ ਦੀ ${d.pa} ਤਾਰੀਖ਼ ਨੂੰ`);
      }
      return eventSentence(puz, c.x, adv, lang, c.t === "NOT_SUB");
    }
    case "RANGE": {
      const k = posName(puz, c.k, lang);
      const after = c.dir === 1;
      const adv = day
        ? L(lang, `on some day ${after ? "after" : "before"} ${k}`, `${k} ${after ? "के बाद" : "से पहले"} किसी दिन`, `${k} ${after ? "ਤੋਂ ਬਾਅਦ" : "ਤੋਂ ਪਹਿਲਾਂ"} ਕਿਸੇ ਦਿਨ`)
        : L(lang, `in some month ${after ? "after" : "before"} ${k}`, `${k} ${after ? "के बाद" : "से पहले"} किसी महीने में`, `${k} ${after ? "ਤੋਂ ਬਾਅਦ" : "ਤੋਂ ਪਹਿਲਾਂ"} ਕਿਸੇ ਮਹੀਨੇ ਵਿੱਚ`);
      return eventSentence(puz, c.x, adv, lang);
    }
    case "EXTREME": {
      const a = f.groupNames![0]!, b = f.groupNames![groupCount(f) - 1]!;
      return eventSentence(puz, c.x, L(lang, `either on ${a.en} or on ${b.en}`, `या तो ${a.hi} को या ${b.hi} को`, `ਜਾਂ ਤਾਂ ${a.pa} ਨੂੰ ਜਾਂ ${b.pa} ਨੂੰ`), lang);
    }
    case "MONTH_DAYS":
      return eventSentence(puz, c.x, L(lang, `in a month that has ${c.days} days`, `${c.days} दिनों वाले महीने में`, `${c.days} ਦਿਨਾਂ ਵਾਲੇ ਮਹੀਨੇ ਵਿੱਚ`), lang);
    case "DIST": {
      const y = E(c.y, "obl");
      if (c.d === 1) return eventSentence(puz, c.x, L(lang, `immediately after ${y}`, `${y} के ठीक बाद`, `${y} ਤੋਂ ਠੀਕ ਬਾਅਦ`), lang, false, true);
      const n = numWord(c.d, lang);
      return eventSentence(puz, c.x, L(lang, `${n} days after ${y}`, `${y} से ${n} दिन बाद`, `${y} ਤੋਂ ${n} ਦਿਨ ਬਾਅਦ`), lang, false, true);
    }
    case "ORDER": {
      const y = E(c.y, "obl");
      return eventSentence(puz, c.x, L(lang, `sometime after ${y}`, `${y} के बाद ${anyTime}`, `${y} ਤੋਂ ਬਾਅਦ ${anyTime}`), lang, false, true);
    }
    case "NOT_ADJ": {
      const y = E(c.y, "obl");
      return eventSentence(puz, c.x, L(lang, `neither immediately before nor immediately after ${y}`, `${y} के न ठीक पहले, न ठीक बाद`, `${y} ਤੋਂ ਨਾ ਠੀਕ ਪਹਿਲਾਂ, ਨਾ ਠੀਕ ਬਾਅਦ`), lang, false, true);
    }
    case "GAP": {
      const x = E(c.x, "obl"), y = E(c.y, "obl");
      const n = numWord(c.g, lang);
      const one = c.g === 1;
      return L(
        lang,
        `There ${one ? "is one" : `are ${n}`} ${eventNoun(puz, "en", !one)} between ${x} and ${y}.`,
        `${x} और ${y} के बीच ${n} ${eventNoun(puz, "hi", !one)} ${one ? "है" : "हैं"}।`,
        `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ${n} ${eventNoun(puz, "pa", !one)} ${one ? "ਹੈ" : "ਹਨ"}।`,
      );
    }
    case "COUNT_EQ": {
      const x = E(c.x, "obl"), y = E(c.y, "obl");
      return L(
        lang,
        `There are as many ${eventNoun(puz, "en", true)} after ${x} as there are before ${y}.`,
        eventFem(puz) ? `${x} के बाद जितनी बैठकें हैं, ${y} से पहले उतनी ही बैठकें हैं।` : `${x} के बाद जितने जन्मदिन हैं, ${y} से पहले उतने ही जन्मदिन हैं।`,
        eventFem(puz) ? `${x} ਤੋਂ ਬਾਅਦ ਜਿੰਨੀਆਂ ਬੈਠਕਾਂ ਹਨ, ${y} ਤੋਂ ਪਹਿਲਾਂ ਉਨੀਆਂ ਹੀ ਬੈਠਕਾਂ ਹਨ।` : `${x} ਤੋਂ ਬਾਅਦ ਜਿੰਨੇ ਜਨਮਦਿਨ ਹਨ, ${y} ਤੋਂ ਪਹਿਲਾਂ ਉਨੇ ਹੀ ਜਨਮਦਿਨ ਹਨ।`,
      );
    }
    case "SAME_GROUP": {
      const x = E(c.x), y = E(c.y);
      if (day) return L(lang, `${cap(x)} and ${y} are on the same day.`, `${x} और ${y} एक ही दिन हैं।`, `${x} ਅਤੇ ${y} ਇੱਕੋ ਦਿਨ ਹਨ।`);
      return L(lang, `${cap(x)} and ${y} are in the same month.`, `${x} और ${y} एक ही महीने में हैं।`, `${x} ਅਤੇ ${y} ਇੱਕੋ ਮਹੀਨੇ ਵਿੱਚ ਹਨ।`);
    }
    case "LINK":
      return linkSentence(puz, c.x, c.y, lang);
    case "NOT_LINK":
      return linkSentence(puz, c.x, c.y, lang, true);
    default:
      throw new Error(`No ${f.kind} text for clue ${c.t}`);
  }
}

function yearClue(puz: Puzzle, c: Clue, lang: Lang): string {
  const R = (id: ItemId, form: Form = "subj") => ref(puz, id, lang, form);
  switch (c.t) {
    case "AT":
      return yearAtSentence(puz, c.x, c.p, lang);
    case "NOT_AT":
      return yearAtSentence(puz, c.x, c.p, lang, true);
    case "AGE_DIFF": {
      const older = R(c.x, "obl"), younger = R(c.y);
      return L(lang, `${cap(younger)} is ${c.d} ${c.d === 1 ? "year" : "years"} younger than ${older}.`, `${younger}, ${older} से ${c.d} वर्ष छोटे हैं।`, `${younger}, ${older} ਤੋਂ ${c.d} ਸਾਲ ਛੋਟੇ ਹਨ।`);
    }
    case "ORDER": {
      const x = R(c.x), y = R(c.y, "obl");
      return L(lang, `${cap(x)} is younger than ${y}.`, `${x}, ${y} से छोटे हैं।`, `${x}, ${y} ਤੋਂ ਛੋਟੇ ਹਨ।`);
    }
    case "AGE_SUM": {
      const x = R(c.x, "obl"), y = R(c.y, "obl");
      return L(lang, `The sum of the ages of ${x} and ${y} is ${c.s} years.`, `${x} और ${y} की आयु का योग ${c.s} वर्ष है।`, `${x} ਅਤੇ ${y} ਦੀ ਉਮਰ ਦਾ ਜੋੜ ${c.s} ਸਾਲ ਹੈ।`);
    }
    case "GAP": {
      const x = R(c.x, "obl"), y = R(c.y, "obl");
      const n = numWord(c.g, lang);
      const one = c.g === 1;
      return L(
        lang,
        `Exactly ${n} ${one ? "person was" : "persons were"} born between ${x} and ${y}.`,
        `${x} और ${y} के जन्म के बीच ${n} ${one ? "व्यक्ति" : "व्यक्तियों"} का जन्म हुआ।`,
        `${x} ਅਤੇ ${y} ਦੇ ਜਨਮ ਵਿਚਕਾਰ ${n} ${one ? "ਵਿਅਕਤੀ" : "ਵਿਅਕਤੀਆਂ"} ਦਾ ਜਨਮ ਹੋਇਆ।`,
      );
    }
    case "LINK":
      return linkSentence(puz, c.x, c.y, lang);
    case "NOT_LINK":
      return linkSentence(puz, c.x, c.y, lang, true);
    default:
      throw new Error(`No YEAR text for clue ${c.t}`);
  }
}

export function clueSentence(puz: Puzzle, c: Clue, lang: Lang): string {
  switch (catOf(puz.frame)) {
    case "VERT":
      return vertClue(puz, c, lang);
    case "FLAT":
      return flatClue(puz, c, lang);
    case "EVENT":
      return eventClue(puz, c, lang);
    case "YEAR":
      return yearClue(puz, c, lang);
  }
}

// ---------------------------------------------------------------------------
// Setup paragraph

export function setupText(puz: Puzzle, lang: Lang): string {
  const f = puz.frame;
  const n = puz.persons.length;
  const names = puz.persons.map((p) => label(puz, p, lang));
  const list = joinList(names, lang);
  const N = numWord(n, lang);
  const parts: string[] = [];
  switch (f.kind) {
    case "FLOOR": {
      const S = f.size;
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, live in a building that has ${numWord(S, "en")} floors. The bottom floor is floor 1 and the top floor is floor ${S}.`,
          `${N} व्यक्ति, ${list}, एक इमारत में रहते हैं जिसमें ${numWord(S, "hi")} मंज़िलें हैं। सबसे नीचे की मंज़िल पहली है और सबसे ऊपर की मंज़िल ${ordFem(S, "hi")} है।`,
          `${N} ਵਿਅਕਤੀ, ${list}, ਇੱਕ ਇਮਾਰਤ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ ਜਿਸ ਵਿੱਚ ${numWord(S, "pa")} ਮੰਜ਼ਿਲਾਂ ਹਨ। ਸਭ ਤੋਂ ਹੇਠਲੀ ਮੰਜ਼ਿਲ ਪਹਿਲੀ ਹੈ ਅਤੇ ਸਭ ਤੋਂ ਉੱਪਰਲੀ ਮੰਜ਼ਿਲ ${ordFem(S, "pa")} ਹੈ।`,
        ),
      );
      if (f.capacity === 2) {
        parts.push(L(lang, "Exactly one floor has two persons; every other floor has one person.", "केवल एक मंज़िल पर दो व्यक्ति रहते हैं; बाकी हर मंज़िल पर एक व्यक्ति रहता है।", "ਸਿਰਫ਼ ਇੱਕ ਮੰਜ਼ਿਲ ਉੱਤੇ ਦੋ ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ; ਬਾਕੀ ਹਰ ਮੰਜ਼ਿਲ ਉੱਤੇ ਇੱਕ ਵਿਅਕਤੀ ਰਹਿੰਦਾ ਹੈ।"));
      } else if (puz.vacant.length > 0) {
        const k = puz.vacant.length;
        parts.push(
          L(
            lang,
            `Each person lives on a different floor, and ${k === 1 ? "one floor is" : `${numWord(k, "en")} floors are`} vacant.`,
            `हर व्यक्ति अलग मंज़िल पर रहता है, और ${k === 1 ? "एक मंज़िल खाली है" : `${numWord(k, "hi")} मंज़िलें खाली हैं`}।`,
            `ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੀ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦਾ ਹੈ, ਅਤੇ ${k === 1 ? "ਇੱਕ ਮੰਜ਼ਿਲ ਖਾਲੀ ਹੈ" : `${numWord(k, "pa")} ਮੰਜ਼ਿਲਾਂ ਖਾਲੀ ਹਨ`}।`,
          ),
        );
      } else {
        parts.push(L(lang, "Each person lives on a different floor.", "हर व्यक्ति अलग मंज़िल पर रहता है।", "ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੀ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦਾ ਹੈ।"));
      }
      break;
    }
    case "BOX":
      parts.push(
        L(
          lang,
          `${cap(N)} boxes, ${list}, are kept one above another in a single stack. The bottom position is position 1 and the top position is position ${n}.`,
          `${N} डिब्बे, ${list}, एक के ऊपर एक रखे गए हैं। सबसे नीचे का स्थान पहला है और सबसे ऊपर का स्थान ${ordMasc(n, "hi")} है।`,
          `${N} ਡੱਬੇ, ${list}, ਇੱਕ ਦੇ ਉੱਪਰ ਇੱਕ ਰੱਖੇ ਗਏ ਹਨ। ਸਭ ਤੋਂ ਹੇਠਲਾ ਸਥਾਨ ਪਹਿਲਾ ਹੈ ਅਤੇ ਸਭ ਤੋਂ ਉੱਪਰਲਾ ਸਥਾਨ ${ordMasc(n, "pa")} ਹੈ।`,
        ),
      );
      break;
    case "FLAT": {
      const F = groupCount(f);
      const letters = f.subNames!.map((s) => s[lang]);
      const lettersList = joinList(letters, lang);
      const k = numWord(f.perGroup, lang);
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, live in a building with ${numWord(F, "en")} floors. The bottom floor is floor 1 and the top floor is floor ${F}. Each floor has ${k} flats, ${lettersList}, from west to east, so flat ${letters[0]} is the westernmost.`,
          `${N} व्यक्ति, ${list}, एक इमारत में रहते हैं जिसमें ${numWord(F, "hi")} मंज़िलें हैं। सबसे नीचे की मंज़िल पहली है और सबसे ऊपर की मंज़िल ${ordFem(F, "hi")} है। हर मंज़िल पर पश्चिम से पूर्व की ओर ${k} घर हैं, ${lettersList}; घर ${letters[0]} सबसे पश्चिम में है।`,
          `${N} ਵਿਅਕਤੀ, ${list}, ਇੱਕ ਇਮਾਰਤ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ ਜਿਸ ਵਿੱਚ ${numWord(F, "pa")} ਮੰਜ਼ਿਲਾਂ ਹਨ। ਸਭ ਤੋਂ ਹੇਠਲੀ ਮੰਜ਼ਿਲ ਪਹਿਲੀ ਹੈ ਅਤੇ ਸਭ ਤੋਂ ਉੱਪਰਲੀ ਮੰਜ਼ਿਲ ${ordFem(F, "pa")} ਹੈ। ਹਰ ਮੰਜ਼ਿਲ ਉੱਤੇ ਪੱਛਮ ਤੋਂ ਪੂਰਬ ਵੱਲ ${k} ਘਰ ਹਨ, ${lettersList}; ਘਰ ${letters[0]} ਸਭ ਤੋਂ ਪੱਛਮ ਵਿੱਚ ਹੈ।`,
        ),
      );
      const v = puz.vacant.length;
      parts.push(
        f.capacity === 2
          ? L(lang, "Exactly one flat has two persons; every other flat has one person.", "केवल एक घर में दो व्यक्ति रहते हैं; बाकी हर घर में एक व्यक्ति रहता है।", "ਸਿਰਫ਼ ਇੱਕ ਘਰ ਵਿੱਚ ਦੋ ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ; ਬਾਕੀ ਹਰ ਘਰ ਵਿੱਚ ਇੱਕ ਵਿਅਕਤੀ ਰਹਿੰਦਾ ਹੈ।")
          : v > 0
          ? L(
              lang,
              `Each person lives in a different flat, and ${v === 1 ? "one flat is" : `${numWord(v, "en")} flats are`} vacant.`,
              `हर व्यक्ति अलग घर में रहता है, और ${v === 1 ? "एक घर खाली है" : `${numWord(v, "hi")} घर खाली हैं`}।`,
              `ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ, ਅਤੇ ${v === 1 ? "ਇੱਕ ਘਰ ਖਾਲੀ ਹੈ" : `${numWord(v, "pa")} ਘਰ ਖਾਲੀ ਹਨ`}।`,
            )
          : L(lang, "Each person lives in a different flat, and no flat is vacant.", "हर व्यक्ति अलग घर में रहता है, और कोई घर खाली नहीं है।", "ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ, ਅਤੇ ਕੋਈ ਘਰ ਖਾਲੀ ਨਹੀਂ ਹੈ।"),
      );
      break;
    }
    case "DAY": {
      const a = f.groupNames![0]![lang], b = f.groupNames![f.size - 1]![lang];
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, each have one meeting in the same week, on different days from ${a} to ${b}. There is exactly one meeting on each of these days.`,
          `${list}, इन ${N} व्यक्तियों की एक ही सप्ताह में ${a} से ${b} तक अलग-अलग दिन एक-एक बैठक है। इनमें से हर दिन ठीक एक बैठक है।`,
          `${list}, ਇਨ੍ਹਾਂ ${N} ਵਿਅਕਤੀਆਂ ਦੀ ਇੱਕੋ ਹਫ਼ਤੇ ਵਿੱਚ ${a} ਤੋਂ ${b} ਤੱਕ ਵੱਖ-ਵੱਖ ਦਿਨ ਇੱਕ-ਇੱਕ ਬੈਠਕ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਦਿਨ ਠੀਕ ਇੱਕ ਬੈਠਕ ਹੈ।`,
        ),
      );
      break;
    }
    case "DAY_SLOT": {
      const a = f.groupNames![0]![lang], b = f.groupNames![groupCount(f) - 1]![lang];
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, each have one meeting in the same week, from ${a} to ${b}. Each of these days has two meetings, one in the morning and one in the evening, and no two persons share a meeting.`,
          `${list}, इन ${N} व्यक्तियों की एक ही सप्ताह में ${a} से ${b} तक एक-एक बैठक है। इनमें से हर दिन दो बैठकें होती हैं, एक सुबह और एक शाम को, और हर बैठक अलग व्यक्ति की है।`,
          `${list}, ਇਨ੍ਹਾਂ ${N} ਵਿਅਕਤੀਆਂ ਦੀ ਇੱਕੋ ਹਫ਼ਤੇ ਵਿੱਚ ${a} ਤੋਂ ${b} ਤੱਕ ਇੱਕ-ਇੱਕ ਬੈਠਕ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਹਰ ਦਿਨ ਦੋ ਬੈਠਕਾਂ ਹੁੰਦੀਆਂ ਹਨ, ਇੱਕ ਸਵੇਰੇ ਅਤੇ ਇੱਕ ਸ਼ਾਮ ਨੂੰ, ਅਤੇ ਹਰ ਬੈਠਕ ਵੱਖਰੇ ਵਿਅਕਤੀ ਦੀ ਹੈ।`,
        ),
      );
      break;
    }
    case "MONTH": {
      const a = f.groupNames![0]![lang], b = f.groupNames![f.size - 1]![lang];
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, have their birthdays in the same year, one in each month from ${a} to ${b}.`,
          `${list}, इन ${N} व्यक्तियों के जन्मदिन एक ही वर्ष में हैं, ${a} से ${b} तक हर महीने में एक।`,
          `${list}, ਇਨ੍ਹਾਂ ${N} ਵਿਅਕਤੀਆਂ ਦੇ ਜਨਮਦਿਨ ਇੱਕੋ ਸਾਲ ਵਿੱਚ ਹਨ, ${a} ਤੋਂ ${b} ਤੱਕ ਹਰ ਮਹੀਨੇ ਵਿੱਚ ਇੱਕ।`,
        ),
      );
      break;
    }
    case "MONTH_DATE": {
      const months = joinList(f.groupNames!.map((m) => m[lang]), lang);
      const d1 = f.subNames![0]!, d2 = f.subNames![1]!;
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, have their birthdays in the same year. Each birthday falls on either the ${ordinalEn(Number(d1.en))} or the ${ordinalEn(Number(d2.en))} of one of these months: ${months}. Every such date is the birthday of exactly one of them.`,
          `${list}, इन ${N} व्यक्तियों के जन्मदिन एक ही वर्ष में हैं। हर जन्मदिन इन महीनों में से किसी एक की ${d1.hi} या ${d2.hi} तारीख़ को है: ${months}। ऐसी हर तारीख़ को इनमें से ठीक एक व्यक्ति का जन्मदिन है।`,
          `${list}, ਇਨ੍ਹਾਂ ${N} ਵਿਅਕਤੀਆਂ ਦੇ ਜਨਮਦਿਨ ਇੱਕੋ ਸਾਲ ਵਿੱਚ ਹਨ। ਹਰ ਜਨਮਦਿਨ ਇਨ੍ਹਾਂ ਮਹੀਨਿਆਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਦੀ ${d1.pa} ਜਾਂ ${d2.pa} ਤਾਰੀਖ਼ ਨੂੰ ਹੈ: ${months}। ਅਜਿਹੀ ਹਰ ਤਾਰੀਖ਼ ਨੂੰ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ਵਿਅਕਤੀ ਦਾ ਜਨਮਦਿਨ ਹੈ।`,
        ),
      );
      break;
    }
    case "YEAR": {
      const years = joinList(f.values!.map(String), lang);
      const ry = f.referenceYear!;
      parts.push(
        L(
          lang,
          `${cap(N)} persons, ${list}, were born in different years: ${years}. Ages are counted in whole years as on 31 December ${ry}.`,
          `${list}, इन ${N} व्यक्तियों का जन्म अलग-अलग वर्षों में हुआ: ${years}। आयु 31 दिसंबर ${ry} के अनुसार पूरे वर्षों में गिनी गई है।`,
          `${list}, ਇਨ੍ਹਾਂ ${N} ਵਿਅਕਤੀਆਂ ਦਾ ਜਨਮ ਵੱਖ-ਵੱਖ ਸਾਲਾਂ ਵਿੱਚ ਹੋਇਆ: ${years}। ਉਮਰ 31 ਦਸੰਬਰ ${ry} ਅਨੁਸਾਰ ਪੂਰੇ ਸਾਲਾਂ ਵਿੱਚ ਗਿਣੀ ਗਈ ਹੈ।`,
        ),
      );
      break;
    }
  }
  for (const fam of puz.attrs) {
    const def = puz.family.get(fam[0]!)!;
    const values = joinList(fam.map((a) => label(puz, a, lang)), lang);
    parts.push(familyText(puz, def).intro(values, lang));
  }
  return parts.join(" ");
}

export function cluesHeading(lang: Lang): string {
  return L(lang, "Conditions:", "शर्तें:", "ਸ਼ਰਤਾਂ:");
}

export function soPrefix(lang: Lang): string {
  return L(lang, "So, ", "अतः ", "ਇਸ ਲਈ ");
}

export function L3of(lang: Lang, en: string, hi: string, pa: string): string {
  return L(lang, en, hi, pa);
}
