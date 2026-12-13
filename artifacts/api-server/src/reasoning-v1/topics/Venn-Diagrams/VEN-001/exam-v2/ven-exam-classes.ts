// Class names and class groups for the diagram questions (VEN-CP001 to VEN-CP003).
// Each group is stored in the circle order of its diagram, so the true relations come from the drawing itself.
import type { VennTopologyId } from "../logical-venn-renderer.ts";
import type { L } from "./ven-exam-common.ts";

/** A class: plural name, and the oblique plural used before a postposition. paF marks a feminine Punjabi plural. */
export type Noun = { en: string; hi: string; hiObl: string; pa: string; paObl: string; paF?: true };
const n = (en: string, hi: string, hiObl: string, pa: string, paObl: string, paF?: true): Noun => ({ en, hi, hiObl, pa, paObl, ...(paF ? { paF } : {}) });
const mult = (k: number) => n(`multiples of ${k}`, `${k} के गुणज`, `${k} के गुणजों`, `${k} ਦੇ ਗੁਣਜ`, `${k} ਦੇ ਗੁਣਜਾਂ`);

export const NOUNS = {
  mangoes: n("mangoes", "आम", "आमों", "ਅੰਬ", "ਅੰਬਾਂ"),
  bananas: n("bananas", "केले", "केलों", "ਕੇਲੇ", "ਕੇਲਿਆਂ"),
  fruits: n("fruits", "फल", "फलों", "ਫਲ", "ਫਲਾਂ"),
  roses: n("roses", "गुलाब", "गुलाबों", "ਗੁਲਾਬ", "ਗੁਲਾਬਾਂ"),
  flowers: n("flowers", "फूल", "फूलों", "ਫੁੱਲ", "ਫੁੱਲਾਂ"),
  plants: n("plants", "पौधे", "पौधों", "ਪੌਦੇ", "ਪੌਦਿਆਂ"),
  sparrows: n("sparrows", "गौरैयाँ", "गौरैयों", "ਚਿੜੀਆਂ", "ਚਿੜੀਆਂ", true),
  birds: n("birds", "पक्षी", "पक्षियों", "ਪੰਛੀ", "ਪੰਛੀਆਂ"),
  animals: n("animals", "जानवर", "जानवरों", "ਜਾਨਵਰ", "ਜਾਨਵਰਾਂ"),
  novels: n("novels", "उपन्यास", "उपन्यासों", "ਨਾਵਲ", "ਨਾਵਲਾਂ"),
  books: n("books", "पुस्तकें", "पुस्तकों", "ਕਿਤਾਬਾਂ", "ਕਿਤਾਬਾਂ", true),
  carrots: n("carrots", "गाजरें", "गाजरों", "ਗਾਜਰਾਂ", "ਗਾਜਰਾਂ", true),
  vegetables: n("vegetables", "सब्ज़ियाँ", "सब्ज़ियों", "ਸਬਜ਼ੀਆਂ", "ਸਬਜ਼ੀਆਂ", true),
  tigers: n("tigers", "बाघ", "बाघों", "ਬਾਘ", "ਬਾਘਾਂ"),
  cats: n("cats", "बिल्लियाँ", "बिल्लियों", "ਬਿੱਲੀਆਂ", "ਬਿੱਲੀਆਂ", true),
  dogs: n("dogs", "कुत्ते", "कुत्तों", "ਕੁੱਤੇ", "ਕੁੱਤਿਆਂ"),
  cows: n("cows", "गायें", "गायों", "ਗਾਵਾਂ", "ਗਾਵਾਂ", true),
  rivers: n("rivers", "नदियाँ", "नदियों", "ਨਦੀਆਂ", "ਨਦੀਆਂ", true),
  mountains: n("mountains", "पहाड़", "पहाड़ों", "ਪਹਾੜ", "ਪਹਾੜਾਂ"),
  pens: n("pens", "कलमें", "कलमों", "ਕਲਮਾਂ", "ਕਲਮਾਂ", true),
  chairs: n("chairs", "कुर्सियाँ", "कुर्सियों", "ਕੁਰਸੀਆਂ", "ਕੁਰਸੀਆਂ", true),
  vehicles: n("vehicles", "वाहन", "वाहनों", "ਵਾਹਨ", "ਵਾਹਨਾਂ"),
  cars: n("cars", "कारें", "कारों", "ਕਾਰਾਂ", "ਕਾਰਾਂ", true),
  buses: n("buses", "बसें", "बसों", "ਬੱਸਾਂ", "ਬੱਸਾਂ", true),
  humans: n("human beings", "मनुष्य", "मनुष्यों", "ਮਨੁੱਖ", "ਮਨੁੱਖਾਂ"),
  men: n("men", "पुरुष", "पुरुषों", "ਆਦਮੀ", "ਆਦਮੀਆਂ"),
  women: n("women", "महिलाएँ", "महिलाओं", "ਔਰਤਾਂ", "ਔਰਤਾਂ", true),
  children: n("children", "बच्चे", "बच्चों", "ਬੱਚੇ", "ਬੱਚਿਆਂ"),
  mothers: n("mothers", "माताएँ", "माताओं", "ਮਾਵਾਂ", "ਮਾਵਾਂ", true),
  boys: n("boys", "लड़के", "लड़कों", "ਮੁੰਡੇ", "ਮੁੰਡਿਆਂ"),
  girls: n("girls", "लड़कियाँ", "लड़कियों", "ਕੁੜੀਆਂ", "ਕੁੜੀਆਂ", true),
  doctors: n("doctors", "डॉक्टर", "डॉक्टरों", "ਡਾਕਟਰ", "ਡਾਕਟਰਾਂ"),
  singers: n("singers", "गायक", "गायकों", "ਗਾਇਕ", "ਗਾਇਕਾਂ"),
  students: n("students", "छात्र", "छात्रों", "ਵਿਦਿਆਰਥੀ", "ਵਿਦਿਆਰਥੀਆਂ"),
  swimmers: n("swimmers", "तैराक", "तैराकों", "ਤੈਰਾਕ", "ਤੈਰਾਕਾਂ"),
  teachers: n("teachers", "शिक्षक", "शिक्षकों", "ਅਧਿਆਪਕ", "ਅਧਿਆਪਕਾਂ"),
  writers: n("writers", "लेखक", "लेखकों", "ਲੇਖਕ", "ਲੇਖਕਾਂ"),
  farmers: n("farmers", "किसान", "किसानों", "ਕਿਸਾਨ", "ਕਿਸਾਨਾਂ"),
  voters: n("voters", "मतदाता", "मतदाताओं", "ਵੋਟਰ", "ਵੋਟਰਾਂ"),
  graduates: n("graduates", "स्नातक", "स्नातकों", "ਗ੍ਰੈਜੂਏਟ", "ਗ੍ਰੈਜੂਏਟਾਂ"),
  postgraduates: n("postgraduates", "परास्नातक", "परास्नातकों", "ਪੋਸਟ-ਗ੍ਰੈਜੂਏਟ", "ਪੋਸਟ-ਗ੍ਰੈਜੂਏਟਾਂ"),
  evens: n("even numbers", "सम संख्याएँ", "सम संख्याओं", "ਜਿਸਤ ਸੰਖਿਆਵਾਂ", "ਜਿਸਤ ਸੰਖਿਆਵਾਂ", true),
  odds: n("odd numbers", "विषम संख्याएँ", "विषम संख्याओं", "ਟਾਂਕ ਸੰਖਿਆਵਾਂ", "ਟਾਂਕ ਸੰਖਿਆਵਾਂ", true),
  naturals: n("natural numbers", "प्राकृत संख्याएँ", "प्राकृत संख्याओं", "ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ", "ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ", true),
  m2: mult(2),
  m3: mult(3),
  m4: mult(4),
  m5: mult(5),
  m6: mult(6),
  m8: mult(8),
  m10: mult(10),
  m12: mult(12),
} as const;
type K = keyof typeof NOUNS;

export const nounText = (x: Noun, l: L) => (l === "hi" ? x.hi : l === "pa" ? x.pa : x.en);
export const nounObl = (x: Noun, l: L) => (l === "hi" ? x.hiObl : l === "pa" ? x.paObl : x.en);

/** A group of classes drawn as one diagram: classes[i] is drawn as circle i of the topology. */
export type ClassGroup = { id: string; topology: VennTopologyId; classes: readonly Noun[] };
const g = (topology: VennTopologyId, ...keys: K[]): ClassGroup => ({ id: keys.join("-").toUpperCase(), topology, classes: keys.map((k) => NOUNS[k]) });

export const PAIR_GROUPS: readonly ClassGroup[] = [
  // TWO_CONTAINMENT draws circle 0 outside and circle 1 inside.
  g("TWO_CONTAINMENT", "fruits", "mangoes"),
  g("TWO_CONTAINMENT", "flowers", "roses"),
  g("TWO_CONTAINMENT", "birds", "sparrows"),
  g("TWO_CONTAINMENT", "books", "novels"),
  g("TWO_CONTAINMENT", "vegetables", "carrots"),
  g("TWO_CONTAINMENT", "animals", "tigers"),
  g("TWO_DISJOINT", "cats", "dogs"),
  g("TWO_DISJOINT", "rivers", "mountains"),
  g("TWO_DISJOINT", "evens", "odds"),
  g("TWO_DISJOINT", "pens", "chairs"),
  g("TWO_DISJOINT", "men", "women"),
  g("TWO_PARTIAL_OVERLAP", "doctors", "women"),
  g("TWO_PARTIAL_OVERLAP", "students", "singers"),
  g("TWO_PARTIAL_OVERLAP", "evens", "m3"),
  g("TWO_PARTIAL_OVERLAP", "teachers", "writers"),
  g("TWO_PARTIAL_OVERLAP", "farmers", "voters"),
];

export const TRIPLE_GROUPS: readonly ClassGroup[] = [
  g("THREE_NESTED", "animals", "birds", "sparrows"),
  g("THREE_NESTED", "plants", "flowers", "roses"),
  g("THREE_NESTED", "m2", "m4", "m8"),
  g("THREE_TWO_DISJOINT_SUBSETS", "fruits", "mangoes", "bananas"),
  g("THREE_TWO_DISJOINT_SUBSETS", "animals", "cats", "dogs"),
  g("THREE_TWO_DISJOINT_SUBSETS", "vehicles", "cars", "buses"),
  g("THREE_PARTIAL_OVERLAP_INSIDE_SUPERSET", "humans", "teachers", "graduates"),
  g("THREE_PARTIAL_OVERLAP_INSIDE_SUPERSET", "naturals", "evens", "m3"),
  g("THREE_PARTIAL_OVERLAP_INSIDE_SUPERSET", "humans", "women", "doctors"),
  g("THREE_PAIRWISE_OVERLAP_WITH_TRIPLE", "doctors", "women", "singers"),
  g("THREE_PAIRWISE_OVERLAP_WITH_TRIPLE", "students", "swimmers", "singers"),
  g("THREE_PAIRWISE_OVERLAP_WITH_TRIPLE", "evens", "m3", "m5"),
  g("THREE_TWO_OVERLAP_ONE_SEPARATE", "teachers", "writers", "chairs"),
  g("THREE_TWO_OVERLAP_ONE_SEPARATE", "students", "singers", "mountains"),
  g("THREE_TWO_OVERLAP_ONE_SEPARATE", "doctors", "women", "rivers"),
  g("THREE_ONE_NESTED_PAIR_ONE_SEPARATE", "animals", "cats", "chairs"),
  g("THREE_ONE_NESTED_PAIR_ONE_SEPARATE", "fruits", "mangoes", "pens"),
  g("THREE_ONE_NESTED_PAIR_ONE_SEPARATE", "birds", "sparrows", "rivers"),
  g("THREE_ALL_DISJOINT", "cats", "dogs", "cows"),
  g("THREE_ALL_DISJOINT", "pens", "chairs", "rivers"),
  g("THREE_ALL_DISJOINT", "men", "women", "children"),
  g("THREE_NESTED_PAIR_CROSSED_BY_THIRD", "women", "mothers", "doctors"),
  g("THREE_NESTED_PAIR_CROSSED_BY_THIRD", "m2", "m4", "m3"),
  g("THREE_NESTED_PAIR_CROSSED_BY_THIRD", "graduates", "postgraduates", "teachers"),
  g("THREE_TWO_DISJOINT_OVERLAP_THIRD", "men", "women", "doctors"),
  g("THREE_TWO_DISJOINT_OVERLAP_THIRD", "boys", "girls", "students"),
  g("THREE_NESTED_PAIR_OUTER_ONLY_OVERLAP", "m3", "m12", "odds"),
];
