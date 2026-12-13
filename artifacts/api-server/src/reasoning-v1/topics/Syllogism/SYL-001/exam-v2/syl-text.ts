// Words and sentences for the exam-standard Syllogism generator (exam-v2):
// the everyday nouns used in papers, and statement, conclusion and option
// wording in English, Hindi and Punjabi.
import type { Fact, Kind, Stmt } from "./syl-logic";

export type Lang = "en" | "hi" | "pa";
export const t = (l: Lang, en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);
export const stop = (l: Lang) => (l === "en" ? "." : "।");

export interface Noun {
  id: string;
  en: readonly [string, string]; // singular, plural
  hi: readonly [string, string];
  pa: readonly [string, string, "m" | "f"];
}

const n = (
  id: string,
  en: [string, string],
  hi: [string, string],
  pa: [string, string, "m" | "f"],
): Noun => ({ id, en, hi, pa });

/** Everyday nouns of the kind SSC and banking papers use. */
export const NOUNS: readonly Noun[] = [
  n("pen", ["pen", "pens"], ["पेन", "पेन"], ["ਪੈੱਨ", "ਪੈੱਨ", "m"]),
  n("pencil", ["pencil", "pencils"], ["पेंसिल", "पेंसिलें"], ["ਪੈਂਸਿਲ", "ਪੈਂਸਿਲਾਂ", "f"]),
  n("book", ["book", "books"], ["किताब", "किताबें"], ["ਕਿਤਾਬ", "ਕਿਤਾਬਾਂ", "f"]),
  n("notebook", ["notebook", "notebooks"], ["कॉपी", "कॉपियाँ"], ["ਕਾਪੀ", "ਕਾਪੀਆਂ", "f"]),
  n("chair", ["chair", "chairs"], ["कुर्सी", "कुर्सियाँ"], ["ਕੁਰਸੀ", "ਕੁਰਸੀਆਂ", "f"]),
  n("table", ["table", "tables"], ["मेज़", "मेज़ें"], ["ਮੇਜ਼", "ਮੇਜ਼", "m"]),
  n("box", ["box", "boxes"], ["डिब्बा", "डिब्बे"], ["ਡੱਬਾ", "ਡੱਬੇ", "m"]),
  n("bag", ["bag", "bags"], ["थैला", "थैले"], ["ਥੈਲਾ", "ਥੈਲੇ", "m"]),
  n("cup", ["cup", "cups"], ["कप", "कप"], ["ਕੱਪ", "ਕੱਪ", "m"]),
  n("plate", ["plate", "plates"], ["थाली", "थालियाँ"], ["ਥਾਲੀ", "ਥਾਲੀਆਂ", "f"]),
  n("bottle", ["bottle", "bottles"], ["बोतल", "बोतलें"], ["ਬੋਤਲ", "ਬੋਤਲਾਂ", "f"]),
  n("car", ["car", "cars"], ["कार", "कारें"], ["ਕਾਰ", "ਕਾਰਾਂ", "f"]),
  n("bus", ["bus", "buses"], ["बस", "बसें"], ["ਬੱਸ", "ਬੱਸਾਂ", "f"]),
  n("truck", ["truck", "trucks"], ["ट्रक", "ट्रक"], ["ਟਰੱਕ", "ਟਰੱਕ", "m"]),
  n("train", ["train", "trains"], ["रेलगाड़ी", "रेलगाड़ियाँ"], ["ਰੇਲਗੱਡੀ", "ਰੇਲਗੱਡੀਆਂ", "f"]),
  n("bird", ["bird", "birds"], ["पक्षी", "पक्षी"], ["ਪੰਛੀ", "ਪੰਛੀ", "m"]),
  n("parrot", ["parrot", "parrots"], ["तोता", "तोते"], ["ਤੋਤਾ", "ਤੋਤੇ", "m"]),
  n("flower", ["flower", "flowers"], ["फूल", "फूल"], ["ਫੁੱਲ", "ਫੁੱਲ", "m"]),
  n("tree", ["tree", "trees"], ["पेड़", "पेड़"], ["ਰੁੱਖ", "ਰੁੱਖ", "m"]),
  n("fruit", ["fruit", "fruits"], ["फल", "फल"], ["ਫਲ", "ਫਲ", "m"]),
  n("apple", ["apple", "apples"], ["सेब", "सेब"], ["ਸੇਬ", "ਸੇਬ", "m"]),
  n("mango", ["mango", "mangoes"], ["आम", "आम"], ["ਅੰਬ", "ਅੰਬ", "m"]),
  n("teacher", ["teacher", "teachers"], ["शिक्षक", "शिक्षक"], ["ਅਧਿਆਪਕ", "ਅਧਿਆਪਕ", "m"]),
  n("doctor", ["doctor", "doctors"], ["डॉक्टर", "डॉक्टर"], ["ਡਾਕਟਰ", "ਡਾਕਟਰ", "m"]),
  n("singer", ["singer", "singers"], ["गायक", "गायक"], ["ਗਾਇਕ", "ਗਾਇਕ", "m"]),
  n("player", ["player", "players"], ["खिलाड़ी", "खिलाड़ी"], ["ਖਿਡਾਰੀ", "ਖਿਡਾਰੀ", "m"]),
  n("river", ["river", "rivers"], ["नदी", "नदियाँ"], ["ਨਦੀ", "ਨਦੀਆਂ", "f"]),
  n("stone", ["stone", "stones"], ["पत्थर", "पत्थर"], ["ਪੱਥਰ", "ਪੱਥਰ", "m"]),
  n("ring", ["ring", "rings"], ["अंगूठी", "अंगूठियाँ"], ["ਅੰਗੂਠੀ", "ਅੰਗੂਠੀਆਂ", "f"]),
  n("coin", ["coin", "coins"], ["सिक्का", "सिक्के"], ["ਸਿੱਕਾ", "ਸਿੱਕੇ", "m"]),
  n("phone", ["phone", "phones"], ["फ़ोन", "फ़ोन"], ["ਫ਼ੋਨ", "ਫ਼ੋਨ", "m"]),
  n("watch", ["watch", "watches"], ["घड़ी", "घड़ियाँ"], ["ਘੜੀ", "ਘੜੀਆਂ", "f"]),
  n("house", ["house", "houses"], ["घर", "घर"], ["ਘਰ", "ਘਰ", "m"]),
  n("window", ["window", "windows"], ["खिड़की", "खिड़कियाँ"], ["ਖਿੜਕੀ", "ਖਿੜਕੀਆਂ", "f"]),
  n("door", ["door", "doors"], ["दरवाज़ा", "दरवाज़े"], ["ਦਰਵਾਜ਼ਾ", "ਦਰਵਾਜ਼ੇ", "m"]),
  n("shirt", ["shirt", "shirts"], ["कमीज़", "कमीज़ें"], ["ਕਮੀਜ਼", "ਕਮੀਜ਼ਾਂ", "f"]),
  n("kite", ["kite", "kites"], ["पतंग", "पतंगें"], ["ਪਤੰਗ", "ਪਤੰਗਾਂ", "f"]),
  n("student", ["student", "students"], ["छात्र", "छात्र"], ["ਵਿਦਿਆਰਥੀ", "ਵਿਦਿਆਰਥੀ", "m"]),
  n("city", ["city", "cities"], ["शहर", "शहर"], ["ਸ਼ਹਿਰ", "ਸ਼ਹਿਰ", "m"]),
  n("road", ["road", "roads"], ["सड़क", "सड़कें"], ["ਸੜਕ", "ਸੜਕਾਂ", "f"]),
];

const pl = (w: Noun, l: Lang) => w[l][1];
const sg = (w: Noun, l: Lang) => w[l][0];
/** Punjabi "all" agrees with the subject: ਸਾਰੇ (m), ਸਾਰੀਆਂ (f). */
const paAll = (w: Noun) => (w.pa[2] === "f" ? "ਸਾਰੀਆਂ" : "ਸਾਰੇ");

/** A statement or plain conclusion, without the closing full stop. */
export function sentence(s: Stmt | Fact, terms: readonly Noun[], l: Lang): string {
  const x = terms[s.x]!;
  const y = terms[s.y]!;
  switch (s.k) {
    case "A":
      return t(l, `All ${pl(x, l)} are ${pl(y, l)}`, `सभी ${pl(x, l)} ${pl(y, l)} हैं`, `${paAll(x)} ${pl(x, l)} ${pl(y, l)} ਹਨ`);
    case "E":
      return t(l, `No ${pl(x, l)} are ${pl(y, l)}`, `कोई भी ${sg(x, l)} ${sg(y, l)} नहीं है`, `ਕੋਈ ਵੀ ${sg(x, l)} ${sg(y, l)} ਨਹੀਂ ਹੈ`);
    case "I":
      return t(l, `Some ${pl(x, l)} are ${pl(y, l)}`, `कुछ ${pl(x, l)} ${pl(y, l)} हैं`, `ਕੁਝ ${pl(x, l)} ${pl(y, l)} ਹਨ`);
    case "O":
      return t(l, `Some ${pl(x, l)} are not ${pl(y, l)}`, `कुछ ${pl(x, l)} ${pl(y, l)} नहीं हैं`, `ਕੁਝ ${pl(x, l)} ${pl(y, l)} ਨਹੀਂ ਹਨ`);
    case "ONLY":
      return t(l, `Only ${pl(x, l)} are ${pl(y, l)}`, `केवल ${pl(x, l)} ही ${pl(y, l)} हैं`, `ਸਿਰਫ਼ ${pl(x, l)} ਹੀ ${pl(y, l)} ਹਨ`);
    case "FEW":
      return t(l, `Only a few ${pl(x, l)} are ${pl(y, l)}`, `केवल कुछ ${pl(x, l)} ${pl(y, l)} हैं`, `ਸਿਰਫ਼ ਕੁਝ ${pl(x, l)} ${pl(y, l)} ਹਨ`);
    case "NOTALL":
      return t(l, `Not all ${pl(x, l)} are ${pl(y, l)}`, `सभी ${pl(x, l)} ${pl(y, l)} नहीं हैं`, `${paAll(x)} ${pl(x, l)} ${pl(y, l)} ਨਹੀਂ ਹਨ`);
  }
}

/** A banking possibility conclusion ("All pens being books is a possibility"), without the full stop. */
export function possibility(f: Fact, terms: readonly Noun[], l: Lang): string {
  const x = terms[f.x]!;
  const y = terms[f.y]!;
  const X = pl(x, l);
  const Y = pl(y, l);
  if (f.k === "A") return t(l, `All ${X} being ${Y} is a possibility`, `यह संभव है कि सभी ${X} ${Y} हों`, `ਇਹ ਸੰਭਵ ਹੈ ਕਿ ${paAll(x)} ${X} ${Y} ਹੋਣ`);
  if (f.k === "I") return t(l, `Some ${X} being ${Y} is a possibility`, `यह संभव है कि कुछ ${X} ${Y} हों`, `ਇਹ ਸੰਭਵ ਹੈ ਕਿ ਕੁਝ ${X} ${Y} ਹੋਣ`);
  if (f.k === "O") return t(l, `Some ${X} not being ${Y} is a possibility`, `यह संभव है कि कुछ ${X} ${Y} न हों`, `ਇਹ ਸੰਭਵ ਹੈ ਕਿ ਕੁਝ ${X} ${Y} ਨਾ ਹੋਣ`);
  throw new Error("No possibility wording for " + f.k);
}

/** One conclusion as printed: a plain fact, or a possibility. */
export interface Conc {
  fact: Fact;
  poss: boolean;
}
export const concText = (c: Conc, terms: readonly Noun[], l: Lang) =>
  (c.poss ? possibility(c.fact, terms, l) : sentence(c.fact, terms, l)) + stop(l);

export const ROMAN = ["I", "II", "III", "IV"] as const;

// ---------------------------------------------------------------------------
// Instructions printed above the statements.

export function intro(l: Lang, profile: "SSC" | "BANKING"): string {
  if (profile === "SSC")
    return t(
      l,
      "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements.",
      "दिए गए कथनों और निष्कर्षों को ध्यानपूर्वक पढ़िए। यह मानते हुए कि कथनों में दी गई जानकारी सत्य है, भले ही वह सामान्य रूप से ज्ञात तथ्यों से भिन्न प्रतीत होती हो, निर्णय लीजिए कि दिए गए निष्कर्षों में से कौन-सा/से निष्कर्ष कथनों का तार्किक रूप से अनुसरण करता है/करते हैं।",
      "ਦਿੱਤੇ ਗਏ ਕਥਨਾਂ ਅਤੇ ਸਿੱਟਿਆਂ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ। ਕਥਨਾਂ ਵਿੱਚ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਸੱਚ ਮੰਨਦੇ ਹੋਏ, ਭਾਵੇਂ ਉਹ ਆਮ ਤੌਰ 'ਤੇ ਜਾਣੇ ਜਾਂਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰੀ ਜਾਪੇ, ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਦਿੱਤੇ ਗਏ ਸਿੱਟਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ/ਕਿਹੜੇ ਸਿੱਟਾ/ਸਿੱਟੇ ਕਥਨਾਂ ਤੋਂ ਤਰਕਸੰਗਤ ਤੌਰ 'ਤੇ ਨਿਕਲਦਾ/ਨਿਕਲਦੇ ਹੈ/ਹਨ।",
    );
  return t(
    l,
    "In the question below, some statements are given followed by some conclusions. Take the statements to be true even if they seem to be at variance with commonly known facts, and decide which of the given conclusions logically follow(s) from the statements.",
    "नीचे दिए गए प्रश्न में कुछ कथन और उनके बाद कुछ निष्कर्ष दिए गए हैं। कथनों को सत्य मानिए, भले ही वे सामान्य रूप से ज्ञात तथ्यों से भिन्न प्रतीत होते हों, और निर्णय लीजिए कि दिए गए निष्कर्षों में से कौन-सा/से निष्कर्ष कथनों का तार्किक रूप से अनुसरण करता है/करते हैं।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਕੁਝ ਕਥਨ ਅਤੇ ਉਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ ਕੁਝ ਸਿੱਟੇ ਦਿੱਤੇ ਗਏ ਹਨ। ਕਥਨਾਂ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਤੌਰ 'ਤੇ ਜਾਣੇ ਜਾਂਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰੇ ਜਾਪਣ, ਅਤੇ ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਦਿੱਤੇ ਗਏ ਸਿੱਟਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ/ਕਿਹੜੇ ਸਿੱਟਾ/ਸਿੱਟੇ ਕਥਨਾਂ ਤੋਂ ਤਰਕਸੰਗਤ ਤੌਰ 'ਤੇ ਨਿਕਲਦਾ/ਨਿਕਲਦੇ ਹੈ/ਹਨ।",
  );
}

export const singleIntro = (l: Lang) =>
  t(
    l,
    "Read the given statements carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the following conclusions logically follows from the statements.",
    "दिए गए कथनों को ध्यानपूर्वक पढ़िए। यह मानते हुए कि कथनों में दी गई जानकारी सत्य है, भले ही वह सामान्य रूप से ज्ञात तथ्यों से भिन्न प्रतीत होती हो, निर्णय लीजिए कि निम्नलिखित में से कौन-सा निष्कर्ष कथनों का तार्किक रूप से अनुसरण करता है।",
    "ਦਿੱਤੇ ਗਏ ਕਥਨਾਂ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ। ਕਥਨਾਂ ਵਿੱਚ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਸੱਚ ਮੰਨਦੇ ਹੋਏ, ਭਾਵੇਂ ਉਹ ਆਮ ਤੌਰ 'ਤੇ ਜਾਣੇ ਜਾਂਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰੀ ਜਾਪੇ, ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸਿੱਟਾ ਕਥਨਾਂ ਤੋਂ ਤਰਕਸੰਗਤ ਤੌਰ 'ਤੇ ਨਿਕਲਦਾ ਹੈ।",
  );

export const reverseIntro = (l: Lang) =>
  t(
    l,
    "In the question below, two conclusions are given followed by sets of statements. Take the statements to be true even if they seem to be at variance with commonly known facts, and choose the set of statements from which both conclusions logically follow.",
    "नीचे दिए गए प्रश्न में दो निष्कर्ष दिए गए हैं और उनके बाद कथनों के कुछ समूह दिए गए हैं। कथनों को सत्य मानिए, भले ही वे सामान्य रूप से ज्ञात तथ्यों से भिन्न प्रतीत होते हों, और वह समूह चुनिए जिसके कथनों से दोनों निष्कर्ष तार्किक रूप से निकलते हैं।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਦੋ ਸਿੱਟੇ ਦਿੱਤੇ ਗਏ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ ਕਥਨਾਂ ਦੇ ਕੁਝ ਸਮੂਹ ਦਿੱਤੇ ਗਏ ਹਨ। ਕਥਨਾਂ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਤੌਰ 'ਤੇ ਜਾਣੇ ਜਾਂਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰੇ ਜਾਪਣ, ਅਤੇ ਉਹ ਸਮੂਹ ਚੁਣੋ ਜਿਸਦੇ ਕਥਨਾਂ ਤੋਂ ਦੋਵੇਂ ਸਿੱਟੇ ਤਰਕਸੰਗਤ ਤੌਰ 'ਤੇ ਨਿਕਲਦੇ ਹਨ।",
  );

export const missingIntro = (l: Lang) =>
  t(
    l,
    "In the question below, one of the statements is missing. Take the statements to be true even if they seem to be at variance with commonly known facts, and choose the statement that should be placed in the blank so that both conclusions logically follow.",
    "नीचे दिए गए प्रश्न में एक कथन रिक्त छोड़ा गया है। कथनों को सत्य मानिए, भले ही वे सामान्य रूप से ज्ञात तथ्यों से भिन्न प्रतीत होते हों, और वह कथन चुनिए जिसे रिक्त स्थान में रखने पर दोनों निष्कर्ष तार्किक रूप से निकलते हैं।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਖਾਲੀ ਛੱਡਿਆ ਗਿਆ ਹੈ। ਕਥਨਾਂ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਤੌਰ 'ਤੇ ਜਾਣੇ ਜਾਂਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰੇ ਜਾਪਣ, ਅਤੇ ਉਹ ਕਥਨ ਚੁਣੋ ਜਿਸਨੂੰ ਖਾਲੀ ਥਾਂ ਵਿੱਚ ਰੱਖਣ ਨਾਲ ਦੋਵੇਂ ਸਿੱਟੇ ਤਰਕਸੰਗਤ ਤੌਰ 'ਤੇ ਨਿਕਲਦੇ ਹਨ।",
  );

export const STATEMENTS = (l: Lang) => t(l, "Statements:", "कथन:", "ਕਥਨ:");
export const CONCLUSIONS = (l: Lang) => t(l, "Conclusions:", "निष्कर्ष:", "ਸਿੱਟੇ:");

// ---------------------------------------------------------------------------
// Answer wordings for conclusion combinations.

/**
 * What follows among the printed conclusions: the indexes that definitely
 * follow, and an either-or pair when two opposite conclusions are both open.
 */
export interface Outcome {
  follow: readonly number[];
  either?: readonly [number, number];
}

export const outcomeKey = (o: Outcome) =>
  `${[...o.follow].sort().join("")}|${o.either ? [...o.either].sort().join("") : ""}`;

export function outcomeLabel(o: Outcome, total: number, l: Lang): string {
  const f = [...o.follow].sort((a, b) => a - b).map((i) => ROMAN[i]!);
  if (o.either) {
    const [a, b] = [...o.either].sort((p, q) => p - q).map((i) => ROMAN[i]!);
    if (f.length === 0)
      return t(l, `Either conclusion ${a} or ${b} follows`, `या तो निष्कर्ष ${a} या ${b} अनुसरण करता है`, `ਜਾਂ ਤਾਂ ਸਿੱਟਾ ${a} ਜਾਂ ${b} ਨਿਕਲਦਾ ਹੈ`);
    const one = f[0]!;
    return t(
      l,
      `Only conclusion ${one} and either ${a} or ${b} follow`,
      `केवल निष्कर्ष ${one} और या तो ${a} या ${b} अनुसरण करते हैं`,
      `ਸਿਰਫ਼ ਸਿੱਟਾ ${one} ਅਤੇ ਜਾਂ ਤਾਂ ${a} ਜਾਂ ${b} ਨਿਕਲਦੇ ਹਨ`,
    );
  }
  if (total === 2) {
    if (f.length === 2) return t(l, "Both conclusions I and II follow", "निष्कर्ष I और II दोनों अनुसरण करते हैं", "ਸਿੱਟੇ I ਅਤੇ II ਦੋਵੇਂ ਨਿਕਲਦੇ ਹਨ");
    if (f.length === 0) return t(l, "Neither conclusion I nor II follows", "न तो निष्कर्ष I और न ही II अनुसरण करता है", "ਨਾ ਸਿੱਟਾ I ਅਤੇ ਨਾ ਹੀ II ਨਿਕਲਦਾ ਹੈ");
  } else {
    if (f.length === total) return t(l, "All the conclusions follow", "सभी निष्कर्ष अनुसरण करते हैं", "ਸਾਰੇ ਸਿੱਟੇ ਨਿਕਲਦੇ ਹਨ");
    if (f.length === 0) return t(l, "None of the conclusions follows", "कोई भी निष्कर्ष अनुसरण नहीं करता", "ਕੋਈ ਵੀ ਸਿੱਟਾ ਨਹੀਂ ਨਿਕਲਦਾ");
  }
  if (f.length === 1)
    return t(l, `Only conclusion ${f[0]} follows`, `केवल निष्कर्ष ${f[0]} अनुसरण करता है`, `ਸਿਰਫ਼ ਸਿੱਟਾ ${f[0]} ਨਿਕਲਦਾ ਹੈ`);
  const list = f.slice(0, -1).join(", ") + t(l, " and ", " और ", " ਅਤੇ ") + f[f.length - 1];
  return t(l, `Only conclusions ${list} follow`, `केवल निष्कर्ष ${list} अनुसरण करते हैं`, `ਸਿਰਫ਼ ਸਿੱਟੇ ${list} ਨਿਕਲਦੇ ਹਨ`);
}

export const noneOfThese = (l: Lang) =>
  t(l, "None of the given conclusions follows", "दिए गए निष्कर्षों में से कोई भी अनुसरण नहीं करता", "ਦਿੱਤੇ ਗਏ ਸਿੱਟਿਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਨਹੀਂ ਨਿਕਲਦਾ");

export const noSetWorks = (l: Lang) =>
  t(l, "None of the given sets", "दिए गए समूहों में से कोई नहीं", "ਦਿੱਤੇ ਗਏ ਸਮੂਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ");
