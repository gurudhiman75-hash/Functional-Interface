/**
 * Ordering DS (height, marks, age) among five people.
 * Worlds: all 120 strict orders. Statements: one or two clues each.
 * Anti-giveaway rule: no single clue fixes the answer by itself.
 */

import {
  classFits,
  clauseList,
  evaluateSubsets,
  maskList,
  statementsAreDistinct,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
  type Tri,
} from "../core.ts";
import { listNames, pickGroup, type Person } from "../names.ts";

type Order = readonly number[]; // order[0] = highest (tallest / most marks / oldest)

export type OrderClue =
  | { kind: "more"; a: number; b: number; form: "more" | "less" }
  | { kind: "between"; a: number; low: number; high: number }
  | { kind: "rank"; a: number; above: number }
  | { kind: "notTop"; a: number }
  | { kind: "notBottom"; a: number };

export type OrderTarget =
  | { kind: "top" }
  | { kind: "bottom" }
  | { kind: "kth"; k: number }
  | { kind: "yes"; a: number; b: number }
  | { kind: "count"; a: number };

type AttrId = "height" | "marks" | "age";

interface Attr {
  id: AttrId;
  intro(group: string, lang: Lang): string;
  more(a: Person, b: Person, lang: Lang): string;
  less(a: Person, b: Person, lang: Lang): string;
  between(a: Person, low: Person, high: Person, lang: Lang): string;
  rank(a: Person, above: number, lang: Lang): string;
  notTop(a: Person, lang: Lang): string;
  notBottom(a: Person, lang: Lang): string;
  isTop(a: Person, lang: Lang): string;
  isBottom(a: Person, lang: Lang): string;
  isKth(a: Person, k: number, lang: Lang): string;
  countAbove(a: Person, n: number, lang: Lang): string;
  qTop(group: string, lang: Lang): string;
  qBottom(group: string, lang: Lang): string;
  qKth(group: string, k: number, lang: Lang): string;
  qYes(a: Person, b: Person, lang: Lang): string;
  qCount(a: Person, lang: Lang): string;
  orderLabel(lang: Lang): string;
}

const KTH_EN = ["", "", "second", "third", "fourth"];
const KTH_HI_M = ["", "", "दूसरा", "तीसरा", "चौथा"];
const KTH_HI_F = ["", "", "दूसरी", "तीसरी", "चौथी"];
const KTH_HI_OBL = ["", "", "दूसरे", "तीसरे", "चौथे"];
const KTH_PA_M = ["", "", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ"];
const KTH_PA_F = ["", "", "ਦੂਜੀ", "ਤੀਜੀ", "ਚੌਥੀ"];
const KTH_PA_OBL = ["", "", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ"];
const NUM_HI = ["", "एक", "दो", "तीन", "चार"];
const NUM_PA = ["", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ"];
const NUM_EN = ["no", "one", "two", "three", "four"];

/** Adjective-type attribute (taller / older). */
function adjectiveAttr(spec: {
  id: AttrId;
  en: { more: string; less: string; top: string; bottom: string; sameIntro: string; order: string; noun: string };
  hi: { more: [string, string]; less: [string, string]; topWord: [string, string]; bottomWord: [string, string]; prefix: string; sameIntro: string; order: string; morePl: string };
  pa: { more: [string, string]; less: [string, string]; topWord: [string, string]; bottomWord: [string, string]; prefix: string; sameIntro: string; order: string; morePl: string };
}): Attr {
  const g = (person: Person, pair: [string, string]) => (person.g === "f" ? pair[1] : pair[0]);
  const hiP = spec.hi.prefix ? `${spec.hi.prefix} ` : "";
  const paP = spec.pa.prefix ? `${spec.pa.prefix} ` : "";
  return {
    id: spec.id,
    intro: (group, lang) => (lang === "en"
      ? `${group} are five friends. ${spec.en.sameIntro}`
      : lang === "hi" ? `${group} पाँच मित्र हैं। ${spec.hi.sameIntro}` : `${group} ਪੰਜ ਦੋਸਤ ਹਨ। ${spec.pa.sameIntro}`),
    more: (a, b, lang) => (lang === "en" ? `${a.en} is ${spec.en.more} ${b.en}`
      : lang === "hi" ? `${a.hi}, ${hiP}${b.hi} से ${g(a, spec.hi.more)} है` : `${a.pa}, ${paP}${b.pa} ਤੋਂ ${g(a, spec.pa.more)} ਹੈ`),
    less: (a, b, lang) => (lang === "en" ? `${a.en} is ${spec.en.less} ${b.en}`
      : lang === "hi" ? `${a.hi}, ${hiP}${b.hi} से ${g(a, spec.hi.less)} है` : `${a.pa}, ${paP}${b.pa} ਤੋਂ ${g(a, spec.pa.less)} ਹੈ`),
    between: (a, low, high, lang) => (lang === "en" ? `${a.en} is ${spec.en.more} ${low.en} but ${spec.en.less} ${high.en}`
      : lang === "hi" ? `${a.hi}, ${hiP}${low.hi} से ${g(a, spec.hi.more)} है, लेकिन ${high.hi} से ${g(a, spec.hi.less)} है`
        : `${a.pa}, ${paP}${low.pa} ਤੋਂ ${g(a, spec.pa.more)} ਹੈ, ਪਰ ${high.pa} ਤੋਂ ${g(a, spec.pa.less)} ਹੈ`),
    rank: (a, above, lang) => {
      if (lang === "en") return above === 1 ? `only one person is ${spec.en.more} ${a.en}` : `only ${NUM_EN[above]} persons are ${spec.en.more} ${a.en}`;
      if (lang === "hi") return above === 1 ? `केवल एक व्यक्ति ${hiP}${a.hi} से ${spec.hi.more[0]} है` : `केवल ${NUM_HI[above]} व्यक्ति ${hiP}${a.hi} से ${spec.hi.morePl} हैं`;
      return above === 1 ? `ਸਿਰਫ਼ ਇੱਕ ਵਿਅਕਤੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.more[0]} ਹੈ` : `ਸਿਰਫ਼ ${NUM_PA[above]} ਵਿਅਕਤੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.morePl} ਹਨ`;
    },
    notTop: (a, lang) => (lang === "en" ? `${a.en} is not the ${spec.en.top}`
      : lang === "hi" ? `${a.hi} ${hiP}सबसे ${g(a, spec.hi.topWord)} नहीं है` : `${a.pa} ${paP}ਸਭ ਤੋਂ ${g(a, spec.pa.topWord)} ਨਹੀਂ ਹੈ`),
    notBottom: (a, lang) => (lang === "en" ? `${a.en} is not the ${spec.en.bottom}`
      : lang === "hi" ? `${a.hi} ${hiP}सबसे ${g(a, spec.hi.bottomWord)} नहीं है` : `${a.pa} ${paP}ਸਭ ਤੋਂ ${g(a, spec.pa.bottomWord)} ਨਹੀਂ ਹੈ`),
    isTop: (a, lang) => (lang === "en" ? `${a.en} is the ${spec.en.top}`
      : lang === "hi" ? `${a.hi} ${hiP}सबसे ${g(a, spec.hi.topWord)} है` : `${a.pa} ${paP}ਸਭ ਤੋਂ ${g(a, spec.pa.topWord)} ਹੈ`),
    isBottom: (a, lang) => (lang === "en" ? `${a.en} is the ${spec.en.bottom}`
      : lang === "hi" ? `${a.hi} ${hiP}सबसे ${g(a, spec.hi.bottomWord)} है` : `${a.pa} ${paP}ਸਭ ਤੋਂ ${g(a, spec.pa.bottomWord)} ਹੈ`),
    isKth: (a, k, lang) => (lang === "en" ? `${a.en} is the ${KTH_EN[k]} ${spec.en.top}`
      : lang === "hi" ? `${a.hi} ${hiP}${a.g === "f" ? KTH_HI_F[k] : KTH_HI_M[k]} सबसे ${g(a, spec.hi.topWord)} है`
        : `${a.pa} ${paP}${a.g === "f" ? KTH_PA_F[k] : KTH_PA_M[k]} ਸਭ ਤੋਂ ${g(a, spec.pa.topWord)} ਹੈ`),
    countAbove: (a, n, lang) => {
      if (lang === "en") return n === 0 ? `no one is ${spec.en.more} ${a.en}` : n === 1 ? `exactly one person is ${spec.en.more} ${a.en}` : `exactly ${NUM_EN[n]} persons are ${spec.en.more} ${a.en}`;
      if (lang === "hi") return n === 0 ? `कोई भी ${hiP}${a.hi} से ${spec.hi.more[0]} नहीं है` : n === 1 ? `ठीक एक व्यक्ति ${hiP}${a.hi} से ${spec.hi.more[0]} है` : `ठीक ${NUM_HI[n]} व्यक्ति ${hiP}${a.hi} से ${spec.hi.morePl} हैं`;
      return n === 0 ? `ਕੋਈ ਵੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.more[0]} ਨਹੀਂ ਹੈ` : n === 1 ? `ਠੀਕ ਇੱਕ ਵਿਅਕਤੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.more[0]} ਹੈ` : `ਠੀਕ ${NUM_PA[n]} ਵਿਅਕਤੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.morePl} ਹਨ`;
    },
    qTop: (group, lang) => (lang === "en" ? `Who is the ${spec.en.top} among ${group}?`
      : lang === "hi" ? `${group} में से ${hiP}सबसे ${spec.hi.topWord[0]} कौन है?` : `${group} ਵਿੱਚੋਂ ${paP}ਸਭ ਤੋਂ ${spec.pa.topWord[0]} ਕੌਣ ਹੈ?`),
    qBottom: (group, lang) => (lang === "en" ? `Who is the ${spec.en.bottom} among ${group}?`
      : lang === "hi" ? `${group} में से ${hiP}सबसे ${spec.hi.bottomWord[0]} कौन है?` : `${group} ਵਿੱਚੋਂ ${paP}ਸਭ ਤੋਂ ${spec.pa.bottomWord[0]} ਕੌਣ ਹੈ?`),
    qKth: (group, k, lang) => (lang === "en" ? `Who is the ${KTH_EN[k]} ${spec.en.top} among ${group}?`
      : lang === "hi" ? `${group} में से ${hiP}${KTH_HI_M[k]} सबसे ${spec.hi.topWord[0]} कौन है?` : `${group} ਵਿੱਚੋਂ ${paP}${KTH_PA_M[k]} ਸਭ ਤੋਂ ${spec.pa.topWord[0]} ਕੌਣ ਹੈ?`),
    qYes: (a, b, lang) => (lang === "en" ? `Is ${a.en} ${spec.en.more} ${b.en}?`
      : lang === "hi" ? `क्या ${a.hi}, ${hiP}${b.hi} से ${g(a, spec.hi.more)} है?` : `ਕੀ ${a.pa}, ${paP}${b.pa} ਤੋਂ ${g(a, spec.pa.more)} ਹੈ?`),
    qCount: (a, lang) => (lang === "en" ? `How many of them are ${spec.en.more} ${a.en}?`
      : lang === "hi" ? `इनमें से कितने व्यक्ति ${hiP}${a.hi} से ${spec.hi.morePl} हैं?` : `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ${paP}${a.pa} ਤੋਂ ${spec.pa.morePl} ਹਨ?`),
    orderLabel: (lang) => (lang === "en" ? spec.en.order : lang === "hi" ? spec.hi.order : spec.pa.order),
  };
}

const HEIGHT = adjectiveAttr({
  id: "height",
  en: { more: "taller than", less: "shorter than", top: "tallest", bottom: "shortest", sameIntro: "No two of them are of the same height.", order: "from tallest to shortest", noun: "height" },
  hi: { more: ["लंबा", "लंबी"], less: ["नाटा", "नाटी"], topWord: ["लंबा", "लंबी"], bottomWord: ["नाटा", "नाटी"], prefix: "", sameIntro: "इनमें से किन्हीं दो की लंबाई समान नहीं है।", order: "लंबाई के घटते क्रम में", morePl: "लंबे" },
  pa: { more: ["ਲੰਬਾ", "ਲੰਬੀ"], less: ["ਮਧਰਾ", "ਮਧਰੀ"], topWord: ["ਲੰਬਾ", "ਲੰਬੀ"], bottomWord: ["ਮਧਰਾ", "ਮਧਰੀ"], prefix: "", sameIntro: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਦੋ ਦਾ ਕੱਦ ਇੱਕੋ ਜਿਹਾ ਨਹੀਂ ਹੈ।", order: "ਕੱਦ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ", morePl: "ਲੰਬੇ" },
});

const AGE = adjectiveAttr({
  id: "age",
  en: { more: "older than", less: "younger than", top: "oldest", bottom: "youngest", sameIntro: "No two of them are of the same age.", order: "from oldest to youngest", noun: "age" },
  hi: { more: ["बड़ा", "बड़ी"], less: ["छोटा", "छोटी"], topWord: ["बड़ा", "बड़ी"], bottomWord: ["छोटा", "छोटी"], prefix: "उम्र में", sameIntro: "इनमें से किन्हीं दो की उम्र समान नहीं है।", order: "उम्र के घटते क्रम में", morePl: "बड़े" },
  pa: { more: ["ਵੱਡਾ", "ਵੱਡੀ"], less: ["ਛੋਟਾ", "ਛੋਟੀ"], topWord: ["ਵੱਡਾ", "ਵੱਡੀ"], bottomWord: ["ਛੋਟਾ", "ਛੋਟੀ"], prefix: "ਉਮਰ ਵਿੱਚ", sameIntro: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਦੋ ਦੀ ਉਮਰ ਇੱਕੋ ਜਿਹੀ ਨਹੀਂ ਹੈ।", order: "ਉਮਰ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ", morePl: "ਵੱਡੇ" },
});

const MARKS: Attr = {
  id: "marks",
  intro: (group, lang) => (lang === "en" ? `${group} are five students who took the same test. No two of them scored the same marks.`
    : lang === "hi" ? `${group} पाँच विद्यार्थी हैं, जिन्होंने एक ही परीक्षा दी। इनमें से किन्हीं दो के अंक समान नहीं हैं।`
      : `${group} ਪੰਜ ਵਿਦਿਆਰਥੀ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੇ ਇੱਕੋ ਪ੍ਰੀਖਿਆ ਦਿੱਤੀ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਦੋ ਦੇ ਅੰਕ ਇੱਕੋ ਜਿਹੇ ਨਹੀਂ ਹਨ।`),
  more: (a, b, lang) => (lang === "en" ? `${a.en} scored more marks than ${b.en}` : lang === "hi" ? `${a.hi} ने ${b.hi} से अधिक अंक प्राप्त किए` : `${a.pa} ਨੇ ${b.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  less: (a, b, lang) => (lang === "en" ? `${a.en} scored fewer marks than ${b.en}` : lang === "hi" ? `${a.hi} ने ${b.hi} से कम अंक प्राप्त किए` : `${a.pa} ਨੇ ${b.pa} ਤੋਂ ਘੱਟ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  between: (a, low, high, lang) => (lang === "en" ? `${a.en} scored more marks than ${low.en} but fewer than ${high.en}`
    : lang === "hi" ? `${a.hi} ने ${low.hi} से अधिक, लेकिन ${high.hi} से कम अंक प्राप्त किए` : `${a.pa} ਨੇ ${low.pa} ਤੋਂ ਵੱਧ, ਪਰ ${high.pa} ਤੋਂ ਘੱਟ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  rank: (a, above, lang) => {
    if (lang === "en") return above === 1 ? `only one student scored more marks than ${a.en}` : `only ${NUM_EN[above]} students scored more marks than ${a.en}`;
    if (lang === "hi") return above === 1 ? `केवल एक विद्यार्थी ने ${a.hi} से अधिक अंक प्राप्त किए` : `केवल ${NUM_HI[above]} विद्यार्थियों ने ${a.hi} से अधिक अंक प्राप्त किए`;
    return above === 1 ? `ਸਿਰਫ਼ ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ` : `ਸਿਰਫ਼ ${NUM_PA[above]} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`;
  },
  notTop: (a, lang) => (lang === "en" ? `${a.en} did not score the highest marks` : lang === "hi" ? `${a.hi} ने सबसे अधिक अंक प्राप्त नहीं किए` : `${a.pa} ਨੇ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ`),
  notBottom: (a, lang) => (lang === "en" ? `${a.en} did not score the lowest marks` : lang === "hi" ? `${a.hi} ने सबसे कम अंक प्राप्त नहीं किए` : `${a.pa} ਨੇ ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ`),
  isTop: (a, lang) => (lang === "en" ? `${a.en} scored the highest marks` : lang === "hi" ? `${a.hi} ने सबसे अधिक अंक प्राप्त किए` : `${a.pa} ਨੇ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  isBottom: (a, lang) => (lang === "en" ? `${a.en} scored the lowest marks` : lang === "hi" ? `${a.hi} ने सबसे कम अंक प्राप्त किए` : `${a.pa} ਨੇ ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  isKth: (a, k, lang) => (lang === "en" ? `${a.en} scored the ${KTH_EN[k]} highest marks`
    : lang === "hi" ? `${a.hi} ने ${KTH_HI_OBL[k]} सबसे अधिक अंक प्राप्त किए` : `${a.pa} ਨੇ ${KTH_PA_OBL[k]} ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`),
  countAbove: (a, n, lang) => {
    if (lang === "en") return n === 0 ? `no one scored more marks than ${a.en}` : n === 1 ? `exactly one student scored more marks than ${a.en}` : `exactly ${NUM_EN[n]} students scored more marks than ${a.en}`;
    if (lang === "hi") return n === 0 ? `किसी ने भी ${a.hi} से अधिक अंक प्राप्त नहीं किए` : n === 1 ? `ठीक एक विद्यार्थी ने ${a.hi} से अधिक अंक प्राप्त किए` : `ठीक ${NUM_HI[n]} विद्यार्थियों ने ${a.hi} से अधिक अंक प्राप्त किए`;
    return n === 0 ? `ਕਿਸੇ ਨੇ ਵੀ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ` : n === 1 ? `ਠੀਕ ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ` : `ਠੀਕ ${NUM_PA[n]} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ`;
  },
  qTop: (group, lang) => (lang === "en" ? `Who scored the highest marks among ${group}?` : lang === "hi" ? `${group} में से सबसे अधिक अंक किसने प्राप्त किए?` : `${group} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਕਿਸ ਨੇ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
  qBottom: (group, lang) => (lang === "en" ? `Who scored the lowest marks among ${group}?` : lang === "hi" ? `${group} में से सबसे कम अंक किसने प्राप्त किए?` : `${group} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਘੱਟ ਅੰਕ ਕਿਸ ਨੇ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
  qKth: (group, k, lang) => (lang === "en" ? `Who scored the ${KTH_EN[k]} highest marks among ${group}?`
    : lang === "hi" ? `${group} में से ${KTH_HI_OBL[k]} सबसे अधिक अंक किसने प्राप्त किए?` : `${group} ਵਿੱਚੋਂ ${KTH_PA_OBL[k]} ਸਭ ਤੋਂ ਵੱਧ ਅੰਕ ਕਿਸ ਨੇ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
  qYes: (a, b, lang) => (lang === "en" ? `Did ${a.en} score more marks than ${b.en}?` : lang === "hi" ? `क्या ${a.hi} ने ${b.hi} से अधिक अंक प्राप्त किए?` : `ਕੀ ${a.pa} ਨੇ ${b.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
  qCount: (a, lang) => (lang === "en" ? `How many students scored more marks than ${a.en}?` : lang === "hi" ? `कितने विद्यार्थियों ने ${a.hi} से अधिक अंक प्राप्त किए?` : `ਕਿੰਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ${a.pa} ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ?`),
  orderLabel: (lang) => (lang === "en" ? "from highest to lowest marks" : lang === "hi" ? "अंकों के घटते क्रम में" : "ਅੰਕਾਂ ਦੇ ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ"),
};

const ATTRS: readonly Attr[] = [HEIGHT, MARKS, AGE];

// ---------------------------------------------------------------- logic

const N = 5;

function permutations(n: number): number[][] {
  const out: number[][] = [];
  const walk = (prefix: number[], rest: number[]) => {
    if (!rest.length) { out.push(prefix); return; }
    rest.forEach((value, index) => walk([...prefix, value], [...rest.slice(0, index), ...rest.slice(index + 1)]));
  };
  walk([], Array.from({ length: n }, (_, i) => i));
  return out;
}
const WORLDS: readonly Order[] = permutations(N);

const pos = (order: Order, person: number) => order.indexOf(person);

export function clueHolds(clue: OrderClue, order: Order): boolean {
  switch (clue.kind) {
    case "more": return pos(order, clue.a) < pos(order, clue.b);
    case "between": return pos(order, clue.high) < pos(order, clue.a) && pos(order, clue.a) < pos(order, clue.low);
    case "rank": return pos(order, clue.a) === clue.above;
    case "notTop": return pos(order, clue.a) !== 0;
    case "notBottom": return pos(order, clue.a) !== N - 1;
  }
}

export function targetValue(target: OrderTarget, order: Order): string {
  switch (target.kind) {
    case "top": return String(order[0]);
    case "bottom": return String(order[N - 1]);
    case "kth": return String(order[target.k - 1]);
    case "yes": return pos(order, target.a) < pos(order, target.b) ? "yes" : "no";
    case "count": return String(pos(order, target.a));
  }
}

function clueText(clue: OrderClue, attr: Attr, people: readonly Person[], lang: Lang): string {
  switch (clue.kind) {
    case "more": return clue.form === "more" ? attr.more(people[clue.a]!, people[clue.b]!, lang) : attr.less(people[clue.b]!, people[clue.a]!, lang);
    case "between": return attr.between(people[clue.a]!, people[clue.low]!, people[clue.high]!, lang);
    case "rank": return clue.above === 0 ? attr.isTop(people[clue.a]!, lang) : attr.rank(people[clue.a]!, clue.above, lang);
    case "notTop": return attr.notTop(people[clue.a]!, lang);
    case "notBottom": return attr.notBottom(people[clue.a]!, lang);
  }
}

const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };

function sentence(clauses: string[], lang: Lang): string {
  const text = clauseList(clauses, lang);
  return text.charAt(0).toUpperCase() + text.slice(1) + STOP[lang];
}

function answerClause(target: OrderTarget, order: Order, attr: Attr, people: readonly Person[], lang: Lang): string {
  switch (target.kind) {
    case "top": return attr.isTop(people[order[0]!]!, lang);
    case "bottom": return attr.isBottom(people[order[N - 1]!]!, lang);
    case "kth": return attr.isKth(people[order[target.k - 1]!]!, target.k, lang);
    case "yes": return pos(order, target.a) < pos(order, target.b)
      ? attr.more(people[target.a]!, people[target.b]!, lang)
      : attr.less(people[target.a]!, people[target.b]!, lang);
    case "count": return attr.countAbove(people[target.a]!, pos(order, target.a), lang);
  }
}

function orderText(order: Order, people: readonly Person[], lang: Lang): string {
  return order.map((index) => people[index]![lang]).join(", ");
}

function distance(a: Order, b: Order): number {
  let d = 0;
  for (let i = 0; i < N; i += 1) for (let j = i + 1; j < N; j += 1) {
    if ((pos(a, i) < pos(a, j)) !== (pos(b, i) < pos(b, j))) d += 1;
  }
  return d;
}

function closest(base: Order, candidates: readonly Order[]): Order {
  let best = candidates[0]!;
  let bestDistance = distance(base, best);
  for (const candidate of candidates.slice(1)) {
    const d = distance(base, candidate);
    if (d < bestDistance || (d === bestDistance && candidate.join("").localeCompare(best.join("")) < 0)) { best = candidate; bestDistance = d; }
  }
  return best;
}

function reasonFor(
  worlds: readonly Order[],
  answers: ReadonlyMap<string, readonly Order[]>,
  truth: Order,
  target: OrderTarget,
  attr: Attr,
  people: readonly Person[],
): SubsetFinding {
  const build = (fn: (lang: Lang) => string) => tri(fn("en"), fn("hi"), fn("pa"));
  if (answers.size === 1) {
    if (worlds.length === 1) {
      return {
        sufficient: true,
        reason: build((lang) => {
          const label = attr.orderLabel(lang);
          const ans = answerClause(target, truth, attr, people, lang);
          if (lang === "en") return `The only possible order, ${label}, is ${orderText(truth, people, lang)}. So ${ans}.`;
          if (lang === "hi") return `${label} केवल एक ही क्रम बनता है: ${orderText(truth, people, lang)}। इसलिए ${ans}।`;
          return `${label} ਸਿਰਫ਼ ਇੱਕ ਹੀ ਕ੍ਰਮ ਬਣਦਾ ਹੈ: ${orderText(truth, people, lang)}। ਇਸ ਲਈ ${ans}।`;
        }),
      };
    }
    const other = closest(truth, worlds.filter((world) => world.join() !== truth.join()));
    return {
      sufficient: true,
      reason: build((lang) => {
        const label = attr.orderLabel(lang);
        const ans = answerClause(target, truth, attr, people, lang);
        if (lang === "en") return `The full order is not fixed (${label}, it could be ${orderText(truth, people, lang)} or ${orderText(other, people, lang)}), but in every possible order ${ans}.`;
        if (lang === "hi") return `पूरा क्रम तय नहीं होता (${label} यह ${orderText(truth, people, lang)} या ${orderText(other, people, lang)} हो सकता है), पर हर संभव क्रम में ${ans}।`;
        return `ਪੂਰਾ ਕ੍ਰਮ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ (${label} ਇਹ ${orderText(truth, people, lang)} ਜਾਂ ${orderText(other, people, lang)} ਹੋ ਸਕਦਾ ਹੈ), ਪਰ ਹਰ ਸੰਭਵ ਕ੍ਰਮ ਵਿੱਚ ${ans}।`;
      }),
    };
  }
  const truthKey = targetValue(target, truth);
  const other = closest(truth, worlds.filter((world) => targetValue(target, world) !== truthKey));
  return {
    sufficient: false,
    reason: build((lang) => {
      const label = attr.orderLabel(lang);
      const a1 = answerClause(target, truth, attr, people, lang);
      const a2 = answerClause(target, other, attr, people, lang);
      if (lang === "en") return `${label.charAt(0).toUpperCase() + label.slice(1)}, the order could be ${orderText(truth, people, lang)}, where ${a1}, or ${orderText(other, people, lang)}, where ${a2}.`;
      if (lang === "hi") return `${label} क्रम ${orderText(truth, people, lang)} हो सकता है, जिसमें ${a1}, या ${orderText(other, people, lang)}, जिसमें ${a2}।`;
      return `${label} ਕ੍ਰਮ ${orderText(truth, people, lang)} ਹੋ ਸਕਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ${a1}, ਜਾਂ ${orderText(other, people, lang)}, ਜਿਸ ਵਿੱਚ ${a2}।`;
    }),
  };
}

function allClues(truth: Order, target: OrderTarget, rng: Rng): OrderClue[] {
  const clues: OrderClue[] = [];
  for (let i = 0; i < N; i += 1) for (let j = i + 1; j < N; j += 1) {
    const hi = truth[i]!; const lo = truth[j]!;
    if (target.kind === "yes" && ((hi === target.a && lo === target.b) || (hi === target.b && lo === target.a))) continue;
    clues.push({ kind: "more", a: hi, b: lo, form: rng.chance(0.5) ? "more" : "less" });
  }
  for (let i = 1; i < N - 1; i += 1) {
    for (let up = 0; up < i; up += 1) for (let down = i + 1; down < N; down += 1) {
      if (rng.chance(0.35)) clues.push({ kind: "between", a: truth[i]!, low: truth[down]!, high: truth[up]! });
    }
  }
  for (let i = 0; i <= 3; i += 1) clues.push({ kind: "rank", a: truth[i]!, above: i });
  for (let i = 1; i < N; i += 1) clues.push({ kind: "notTop", a: truth[i]! });
  for (let i = 0; i < N - 1; i += 1) clues.push({ kind: "notBottom", a: truth[i]! });
  return clues;
}

function pickTarget(rng: Rng, truth: Order): OrderTarget {
  const roll = rng.int(0, 9);
  if (roll <= 2) return { kind: "top" };
  if (roll <= 3) return { kind: "bottom" };
  if (roll <= 5) return { kind: "kth", k: rng.int(2, 4) };
  if (roll <= 7) {
    const a = rng.int(0, N - 1);
    let b = rng.int(0, N - 2);
    if (b >= a) b += 1;
    return { kind: "yes", a, b };
  }
  return { kind: "count", a: truth[rng.int(1, 3)]! };
}

function questionText(target: OrderTarget, attr: Attr, people: readonly Person[], lang: Lang): string {
  const group = listNames(people, lang);
  switch (target.kind) {
    case "top": return attr.qTop(group, lang);
    case "bottom": return attr.qBottom(group, lang);
    case "kth": return attr.qKth(group, target.k, lang);
    case "yes": return attr.qYes(people[target.a]!, people[target.b]!, lang);
    case "count": return attr.qCount(people[target.a]!, lang);
  }
}

export interface OrderModel {
  readonly attr: AttrId;
  readonly people: readonly string[];
  readonly truth: Order;
  readonly target: OrderTarget;
  readonly statements: readonly (readonly OrderClue[])[];
}

function difficultyOf(statements: readonly (readonly OrderClue[])[], target: OrderTarget): "Easy" | "Medium" | "Hard" {
  const clues = statements.reduce((sum, s) => sum + s.length, 0);
  const rankish = statements.some((s) => s.some((c) => c.kind === "rank" || c.kind === "between"));
  const score = clues + (target.kind === "kth" || target.kind === "count" ? 1 : 0) + (rankish ? 1 : 0);
  if (score <= 3) return "Easy";
  if (score <= 5) return "Medium";
  return "Hard";
}

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const attr = rng.pick(ATTRS);
  const people = pickGroup(rng, N, 0.55);
  const truth = rng.shuffle([0, 1, 2, 3, 4]);
  const target = pickTarget(rng, truth);
  const truthAnswer = targetValue(target, truth);
  const pool = allClues(truth, target, rng).filter((clue) => {
    // Anti-giveaway: a single clue must not fix the answer by itself.
    const answers = new Set(WORLDS.filter((world) => clueHolds(clue, world)).map((world) => targetValue(target, world)));
    return answers.size > 1;
  });
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const statements: OrderClue[][] = [];
    for (let s = 0; s < count; s += 1) {
      const size = rng.chance(count === 3 ? 0.35 : 0.55) ? 2 : 1;
      statements.push(rng.shuffle(pool).slice(0, size));
    }
    // A statement never repeats itself: no clue may follow from the other clue in the same statement.
    const repeats = statements.some((clues) => clues.length > 1 && clues.some((clue, i) => {
      const others = clues.filter((_, j) => j !== i);
      return WORLDS.every((world) => !others.every((other) => clueHolds(other, world)) || clueHolds(clue, world));
    }));
    if (repeats) continue;
    const preds = statements.map((clues) => (world: Order) => clues.every((clue) => clueHolds(clue, world)));
    if (!statementsAreDistinct(WORLDS, preds)) continue;
    const subsets = evaluateSubsets(WORLDS, preds, (world) => targetValue(target, world));
    // Decide the class and difficulty first; the worked reasons are only written for a case that is kept.
    const quick: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) quick[mask] = { sufficient: subsets[mask]!.answers.size === 1, reason: tri("", "", "") };
    if (!classFits(quick, count, request)) continue;
    const difficulty = difficultyOf(statements, target);
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const subset = subsets[mask]!;
      findings[mask] = reasonFor(subset.worlds, subset.answers, truth, target, attr, people);
    }
    const lang3 = (fn: (lang: Lang) => string) => tri(fn("en"), fn("hi"), fn("pa"));
    const model: OrderModel = { attr: attr.id, people: people.map((person) => person.en), truth, target, statements };
    return {
      laneId: "DSF-QS-RANKING",
      familyId: `ORDER-${attr.id.toUpperCase()}-${target.kind.toUpperCase()}`,
      difficulty,
      intro: lang3((lang) => attr.intro(listNames(people, lang), lang)),
      question: lang3((lang) => questionText(target, attr, people, lang)),
      statements: statements.map((clues) => lang3((lang) => sentence(clues.map((clue) => clueText(clue, attr, people, lang)), lang))),
      findings,
      model,
      signature: `ORDER:${attr.id}:${people.map((x) => x.en).join("")}:${truth.join("")}:${JSON.stringify(target)}:${JSON.stringify(statements)}:${truthAnswer}`,
    };
  }
  return undefined;
}

export const ORDER_LANE: DsxLane = {
  laneId: "DSF-QS-RANKING",
  label: "Ordering and ranking",
  domainFamily: "REASONING",
  sourceChapter: "RNK-001",
  families: ["ORDER-HEIGHT", "ORDER-MARKS", "ORDER-AGE"],
  supportsThree: true,
  generate: build,
};
