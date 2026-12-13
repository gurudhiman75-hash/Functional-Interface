/**
 * BLR-001 exam-v2 wording in English, Hindi and Punjabi.
 *
 * Hindi and Punjabi use their own kinship words (dada/nana, chacha/mama,
 * bua/mausi, bhatija/bhanja, ...), so a fine relation key maps to the exact
 * native word, while English uses the usual exam word (Grandfather, Uncle).
 */

import type { BasicRel, Gender, RelKey } from "./blr2-core";

export type Lang = "en" | "hi" | "pa";
type G = "m" | "f";

interface Label {
  en: string;
  enP?: string; // precise English (paternal / maternal) for lineage questions
  hi: string;
  hiG: G;
  pa: string;
  paG: G;
}

export const LABELS: Record<RelKey, Label> = {
  FATHER: { en: "Father", hi: "पिता", hiG: "m", pa: "ਪਿਤਾ", paG: "m" },
  MOTHER: { en: "Mother", hi: "माता", hiG: "f", pa: "ਮਾਤਾ", paG: "f" },
  SON: { en: "Son", hi: "पुत्र", hiG: "m", pa: "ਪੁੱਤਰ", paG: "m" },
  DAUGHTER: { en: "Daughter", hi: "पुत्री", hiG: "f", pa: "ਧੀ", paG: "f" },
  BROTHER: { en: "Brother", hi: "भाई", hiG: "m", pa: "ਭਰਾ", paG: "m" },
  SISTER: { en: "Sister", hi: "बहन", hiG: "f", pa: "ਭੈਣ", paG: "f" },
  HUSBAND: { en: "Husband", hi: "पति", hiG: "m", pa: "ਪਤੀ", paG: "m" },
  WIFE: { en: "Wife", hi: "पत्नी", hiG: "f", pa: "ਪਤਨੀ", paG: "f" },
  GF_P: { en: "Grandfather", enP: "Paternal grandfather", hi: "दादा", hiG: "m", pa: "ਦਾਦਾ", paG: "m" },
  GM_P: { en: "Grandmother", enP: "Paternal grandmother", hi: "दादी", hiG: "f", pa: "ਦਾਦੀ", paG: "f" },
  GF_M: { en: "Grandfather", enP: "Maternal grandfather", hi: "नाना", hiG: "m", pa: "ਨਾਨਾ", paG: "m" },
  GM_M: { en: "Grandmother", enP: "Maternal grandmother", hi: "नानी", hiG: "f", pa: "ਨਾਨੀ", paG: "f" },
  GS_S: { en: "Grandson", enP: "Son's son", hi: "पोता", hiG: "m", pa: "ਪੋਤਾ", paG: "m" },
  GD_S: { en: "Granddaughter", enP: "Son's daughter", hi: "पोती", hiG: "f", pa: "ਪੋਤੀ", paG: "f" },
  GS_D: { en: "Grandson", enP: "Daughter's son", hi: "नाती", hiG: "m", pa: "ਦੋਹਤਾ", paG: "m" },
  GD_D: { en: "Granddaughter", enP: "Daughter's daughter", hi: "नातिन", hiG: "f", pa: "ਦੋਹਤੀ", paG: "f" },
  GGF_P: { en: "Great-grandfather", hi: "परदादा", hiG: "m", pa: "ਪੜਦਾਦਾ", paG: "m" },
  GGM_P: { en: "Great-grandmother", hi: "परदादी", hiG: "f", pa: "ਪੜਦਾਦੀ", paG: "f" },
  GGS_S: { en: "Great-grandson", hi: "परपोता", hiG: "m", pa: "ਪੜਪੋਤਾ", paG: "m" },
  GGD_S: { en: "Great-granddaughter", hi: "परपोती", hiG: "f", pa: "ਪੜਪੋਤੀ", paG: "f" },
  UNCLE_FB: { en: "Uncle", enP: "Paternal uncle", hi: "चाचा", hiG: "m", pa: "ਚਾਚਾ", paG: "m" },
  AUNT_FBW: { en: "Aunt", enP: "Paternal aunt", hi: "चाची", hiG: "f", pa: "ਚਾਚੀ", paG: "f" },
  AUNT_FS: { en: "Aunt", enP: "Paternal aunt", hi: "बुआ", hiG: "f", pa: "ਭੂਆ", paG: "f" },
  UNCLE_FSH: { en: "Uncle", enP: "Paternal uncle", hi: "फूफा", hiG: "m", pa: "ਫੁੱਫੜ", paG: "m" },
  UNCLE_MB: { en: "Uncle", enP: "Maternal uncle", hi: "मामा", hiG: "m", pa: "ਮਾਮਾ", paG: "m" },
  AUNT_MBW: { en: "Aunt", enP: "Maternal aunt", hi: "मामी", hiG: "f", pa: "ਮਾਮੀ", paG: "f" },
  AUNT_MS: { en: "Aunt", enP: "Maternal aunt", hi: "मौसी", hiG: "f", pa: "ਮਾਸੀ", paG: "f" },
  UNCLE_MSH: { en: "Uncle", enP: "Maternal uncle", hi: "मौसा", hiG: "m", pa: "ਮਾਸੜ", paG: "m" },
  NEPHEW_B: { en: "Nephew", hi: "भतीजा", hiG: "m", pa: "ਭਤੀਜਾ", paG: "m" },
  NIECE_B: { en: "Niece", hi: "भतीजी", hiG: "f", pa: "ਭਤੀਜੀ", paG: "f" },
  NEPHEW_S: { en: "Nephew", hi: "भांजा", hiG: "m", pa: "ਭਾਣਜਾ", paG: "m" },
  NIECE_S: { en: "Niece", hi: "भांजी", hiG: "f", pa: "ਭਾਣਜੀ", paG: "f" },
  COUSIN_FB_M: { en: "Cousin", enP: "Paternal cousin", hi: "चचेरा भाई", hiG: "m", pa: "ਚਚੇਰਾ ਭਰਾ", paG: "m" },
  COUSIN_FB_F: { en: "Cousin", enP: "Paternal cousin", hi: "चचेरी बहन", hiG: "f", pa: "ਚਚੇਰੀ ਭੈਣ", paG: "f" },
  COUSIN_FS_M: { en: "Cousin", enP: "Paternal cousin", hi: "फुफेरा भाई", hiG: "m", pa: "ਫੁਫੇਰਾ ਭਰਾ", paG: "m" },
  COUSIN_FS_F: { en: "Cousin", enP: "Paternal cousin", hi: "फुफेरी बहन", hiG: "f", pa: "ਫੁਫੇਰੀ ਭੈਣ", paG: "f" },
  COUSIN_MB_M: { en: "Cousin", enP: "Maternal cousin", hi: "ममेरा भाई", hiG: "m", pa: "ਮਮੇਰਾ ਭਰਾ", paG: "m" },
  COUSIN_MB_F: { en: "Cousin", enP: "Maternal cousin", hi: "ममेरी बहन", hiG: "f", pa: "ਮਮੇਰੀ ਭੈਣ", paG: "f" },
  COUSIN_MS_M: { en: "Cousin", enP: "Maternal cousin", hi: "मौसेरा भाई", hiG: "m", pa: "ਮਸੇਰਾ ਭਰਾ", paG: "m" },
  COUSIN_MS_F: { en: "Cousin", enP: "Maternal cousin", hi: "मौसेरी बहन", hiG: "f", pa: "ਮਸੇਰੀ ਭੈਣ", paG: "f" },
  FIL: { en: "Father-in-law", hi: "ससुर", hiG: "m", pa: "ਸਹੁਰਾ", paG: "m" },
  MIL: { en: "Mother-in-law", hi: "सास", hiG: "f", pa: "ਸੱਸ", paG: "f" },
  SIL_SON: { en: "Son-in-law", hi: "दामाद", hiG: "m", pa: "ਜਵਾਈ", paG: "m" },
  DIL: { en: "Daughter-in-law", hi: "बहू", hiG: "f", pa: "ਨੂੰਹ", paG: "f" },
  BIL_WB: { en: "Brother-in-law", hi: "साला", hiG: "m", pa: "ਸਾਲਾ", paG: "m" },
  BIL_SH: { en: "Brother-in-law", hi: "बहनोई", hiG: "m", pa: "ਜੀਜਾ", paG: "m" },
  SIL_WS: { en: "Sister-in-law", hi: "साली", hiG: "f", pa: "ਸਾਲੀ", paG: "f" },
  SIL_HS: { en: "Sister-in-law", hi: "ननद", hiG: "f", pa: "ਨਣਦ", paG: "f" },
  SIL_BW: { en: "Sister-in-law", hi: "भाभी", hiG: "f", pa: "ਭਰਜਾਈ", paG: "f" },
};

/** The option text of a relation (capitalised in English). */
export function relLabel(key: RelKey, lang: Lang, precise = false): string {
  const l = LABELS[key];
  if (lang === "en") return precise ? (l.enP ?? l.en) : l.en;
  return lang === "hi" ? l.hi : l.pa;
}

/** Relation word for use inside a sentence ("the uncle of"). */
export function relWord(key: RelKey, lang: Lang, precise = false): string {
  const label = relLabel(key, lang, precise);
  return lang === "en" ? label.toLowerCase() : label;
}

/** Hindi का/की, Punjabi ਦਾ/ਦੀ before the relation word; English "of". */
export function poss(key: RelKey, lang: Lang): string {
  if (lang === "hi") return LABELS[key].hiG === "m" ? "का" : "की";
  if (lang === "pa") return LABELS[key].paG === "m" ? "ਦਾ" : "ਦੀ";
  return "of";
}

/** "X is the father of Y." in each language. */
export function sentence(x: string, key: RelKey, y: string, lang: Lang, precise = false): string {
  const w = relWord(key, lang, precise);
  if (lang === "hi") return `${x}, ${y} ${poss(key, lang)} ${w} है।`;
  if (lang === "pa") return `${x}, ${y} ${poss(key, lang)} ${w} ਹੈ।`;
  return `${x} is the ${w} of ${y}.`;
}

/** "Y's father" (English) / "Y का पिता" / "Y ਦਾ ਪਿਤਾ". */
export function possessive(y: string, key: RelKey, lang: Lang): string {
  if (lang === "en") return `${y}'s ${relWord(key, lang)}`;
  return `${y} ${poss(key, lang)} ${relWord(key, lang)}`;
}

/** Basic fact sentence. */
export function factSentence(x: string, rel: BasicRel, y: string, lang: Lang): string {
  return sentence(x, rel, y, lang);
}

/* -------------------------------------------------------------- names */

export interface Name {
  en: string;
  hi: string;
  pa: string;
}

export const MALE_NAMES: readonly Name[] = [
  { en: "Aman", hi: "अमन", pa: "ਅਮਨ" },
  { en: "Rohit", hi: "रोहित", pa: "ਰੋਹਿਤ" },
  { en: "Karan", hi: "करण", pa: "ਕਰਨ" },
  { en: "Vikas", hi: "विकास", pa: "ਵਿਕਾਸ" },
  { en: "Deepak", hi: "दीपक", pa: "ਦੀਪਕ" },
  { en: "Harjit", hi: "हरजीत", pa: "ਹਰਜੀਤ" },
  { en: "Gagan", hi: "गगन", pa: "ਗਗਨ" },
  { en: "Manav", hi: "मानव", pa: "ਮਾਨਵ" },
  { en: "Nitin", hi: "नितिन", pa: "ਨਿਤਿਨ" },
  { en: "Sahil", hi: "साहिल", pa: "ਸਾਹਿਲ" },
  { en: "Arjun", hi: "अर्जुन", pa: "ਅਰਜੁਨ" },
  { en: "Mohan", hi: "मोहन", pa: "ਮੋਹਨ" },
  { en: "Ravi", hi: "रवि", pa: "ਰਵੀ" },
  { en: "Suresh", hi: "सुरेश", pa: "ਸੁਰੇਸ਼" },
  { en: "Ankit", hi: "अंकित", pa: "ਅੰਕਿਤ" },
  { en: "Tarun", hi: "तरुण", pa: "ਤਰੁਣ" },
  { en: "Vivek", hi: "विवेक", pa: "ਵਿਵੇਕ" },
  { en: "Rajesh", hi: "राजेश", pa: "ਰਾਜੇਸ਼" },
  { en: "Ajay", hi: "अजय", pa: "ਅਜੇ" },
  { en: "Inder", hi: "इंदर", pa: "ਇੰਦਰ" },
];

export const FEMALE_NAMES: readonly Name[] = [
  { en: "Meena", hi: "मीना", pa: "ਮੀਨਾ" },
  { en: "Ritu", hi: "रितु", pa: "ਰਿਤੂ" },
  { en: "Pooja", hi: "पूजा", pa: "ਪੂਜਾ" },
  { en: "Neha", hi: "नेहा", pa: "ਨੇਹਾ" },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ" },
  { en: "Kavita", hi: "कविता", pa: "ਕਵਿਤਾ" },
  { en: "Asha", hi: "आशा", pa: "ਆਸ਼ਾ" },
  { en: "Isha", hi: "ईशा", pa: "ਈਸ਼ਾ" },
  { en: "Tanya", hi: "तान्या", pa: "ਤਾਨੀਆ" },
  { en: "Divya", hi: "दिव्या", pa: "ਦਿਵਿਆ" },
  { en: "Anita", hi: "अनीता", pa: "ਅਨੀਤਾ" },
  { en: "Sunita", hi: "सुनीता", pa: "ਸੁਨੀਤਾ" },
  { en: "Rekha", hi: "रेखा", pa: "ਰੇਖਾ" },
  { en: "Geeta", hi: "गीता", pa: "ਗੀਤਾ" },
  { en: "Komal", hi: "कोमल", pa: "ਕੋਮਲ" },
  { en: "Nisha", hi: "निशा", pa: "ਨਿਸ਼ਾ" },
  { en: "Priya", hi: "प्रिया", pa: "ਪ੍ਰਿਆ" },
  { en: "Harleen", hi: "हरलीन", pa: "ਹਰਲੀਨ" },
  { en: "Mansi", hi: "मानसी", pa: "ਮਾਨਸੀ" },
  { en: "Sapna", hi: "सपना", pa: "ਸਪਨਾ" },
];

export function genderWord(g: Gender, lang: Lang): string {
  if (lang === "hi") return g === "M" ? "पुरुष" : "महिला";
  if (lang === "pa") return g === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ";
  return g === "M" ? "Male" : "Female";
}

export function cannotDetermine(lang: Lang): string {
  if (lang === "hi") return "निर्धारित नहीं किया जा सकता";
  if (lang === "pa") return "ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ";
  return "Cannot be determined";
}

/** "A, B and C" / "A, B और C" / "A, B ਅਤੇ C". */
export function listJoin(items: readonly string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  const and = lang === "hi" ? "और" : lang === "pa" ? "ਅਤੇ" : "and";
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}
