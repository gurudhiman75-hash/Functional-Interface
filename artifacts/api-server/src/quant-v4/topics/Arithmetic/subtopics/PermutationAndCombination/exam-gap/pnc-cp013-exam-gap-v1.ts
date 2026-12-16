/**
 * PNC-CP-013: exam-gap checkpoint for Permutation & Combination (QL-270..302), served only on explicit request.
 * Eleven question types that are common in SSC / bank papers but absent from the frozen PNC-001/002 QLs.
 * Each question is built from its own numbers in English, Hindi and Punjabi, with LaTeX maths, and the
 * answer is re-derived by the explanation's own arithmetic (and, in tests, by brute-force enumeration).
 * Nothing in the frozen PNC-001 / PNC-002 / source-review packs is changed.
 */
export type PncGapLang = "en" | "hi" | "pa";
export type PncGapDifficulty = "Easy" | "Medium" | "Hard";

export const PNC_CP013_ID = "PNC-CP-013";
export const PNC_CP013_PACKAGE_ID = "PNC-003";

const M = (s: string) => `\\(${s}\\)`;
const T = " \\times ";
const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
const C = (n: number, r: number): number => { if (r < 0 || r > n) return 0; let v = 1; for (let i = 0; i < r; i++) v = (v * (n - i)) / (i + 1); return Math.round(v); };
const P = (n: number, r: number): number => { let v = 1; for (let i = 0; i < r; i++) v *= n - i; return v; };
const factExp = (k: number) => `${k}! = ${Array.from({ length: k }, (_, i) => k - i).join(T)} = ${fact(k)}`;

type S3 = [string, string, string];
const pick = (lang: PncGapLang, s: S3) => (lang === "en" ? s[0] : lang === "hi" ? s[1] : s[2]);

function rngFor(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const between = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));

const VOWELS = new Set(["A", "E", "I", "O", "U"]);
interface WordInfo { word: string; vowels: string[]; consonants: string[]; rep: number; distinct: boolean }
function info(word: string): WordInfo {
  const letters = word.split("");
  const vowels = letters.filter((c) => VOWELS.has(c));
  const consonants = letters.filter((c) => !VOWELS.has(c));
  const count = (xs: string[]) => { const m = new Map<string, number>(); xs.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1)); return [...m.values()]; };
  const rep = count(vowels).reduce((p, k) => p * fact(k), 1);
  const distinct = new Set(letters).size === letters.length;
  return { word, vowels, consonants, rep, distinct };
}
const WORDS: Record<PncGapDifficulty, string[]> = {
  Easy: ["STUDIO", "PLAYER", "GARDEN", "LEADER"],
  Medium: ["MACHINE", "PRODUCT", "CHAPTER", "CAPITAL"],
  Hard: ["DAUGHTER", "TRIANGLE", "AEROBICS", "TELEGRAM"],
};

export interface PncGapMode {
  id: string;
  difficultySet: PncGapDifficulty[];
}
export const PNC_CP013_MODES = [
  "countVowelsTogether",
  "countVowelsNotAllTogether",
  "countVowelsOnlyInOddPlaces",
  "countBeginAndEndWithVowel",
  "sumOfAllNumbersFromDigits",
  "countRectanglesInGrid",
  "countParallelogramsFromParallelLines",
  "countPolygonDiagonals",
  "countTrianglesWithCollinearPoints",
  "countDivisibleByThreeNumbers",
  "countAtLeastOneSelection",
] as const;
export type PncCp013Mode = (typeof PNC_CP013_MODES)[number];
const DIFFS: PncGapDifficulty[] = ["Easy", "Medium", "Hard"];

export const PNC_CP013_FIRST_QL = 270;
export const PNC_CP013_QL_COUNT = PNC_CP013_MODES.length * 3;
export function pncCp013QuestionLanguageIds(): string[] {
  return Array.from({ length: PNC_CP013_QL_COUNT }, (_, i) => `PNC-QL-${String(PNC_CP013_FIRST_QL + i).padStart(3, "0")}`);
}
export function pncCp013Spec(qlId: string): { mode: PncCp013Mode; difficulty: PncGapDifficulty } | null {
  const n = Number(qlId.slice(-3)) - PNC_CP013_FIRST_QL;
  if (!/^PNC-QL-\d{3}$/.test(qlId) || n < 0 || n >= PNC_CP013_QL_COUNT) return null;
  return { mode: PNC_CP013_MODES[Math.floor(n / 3)], difficulty: DIFFS[n % 3] };
}

interface Built { stem: S3; steps: S3[]; answer: number; wrong: number[]; params: Record<string, string | number> }
const ans = (v: number): S3 => [`So the answer is ${v}.`, `अतः उत्तर ${v} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${v} ਹੈ।`];

function wordCounts(w: WordInfo) {
  const L = w.word.length, v = w.vowels.length, c = w.consonants.length;
  const total = fact(L) / w.rep;
  const together = fact(c + 1) * (fact(v) / w.rep);
  return { L, v, c, total, together };
}
const vFact = (w: WordInfo, v: number) => (w.rep > 1 ? `\\frac{${v}!}{${w.rep}} = ${fact(v) / w.rep}` : `${v}! = ${fact(v)}`);
const vowelList = (w: WordInfo) => w.vowels.join(", ");

function build(mode: PncCp013Mode, diff: PncGapDifficulty, r: () => number): Built {
  switch (mode) {
    case "countVowelsTogether":
    case "countVowelsNotAllTogether": {
      const w = info(WORDS[diff][between(r, 0, WORDS[diff].length - 1)]);
      const { v, c, total, together, L } = wordCounts(w);
      const not = mode === "countVowelsNotAllTogether";
      const value = not ? total - together : together;
      const togetherLine: S3 = [
        `Tie the ${v} vowels (${vowelList(w)}) into one block. Then there are ${c} consonants and 1 block, ${c + 1} units in all: ${M(`${c + 1}! = ${fact(c + 1)}`)}. The vowels can rearrange inside the block in ${M(vFact(w, v))} ways. Together: ${M(`${fact(c + 1)}${T}${fact(v) / w.rep} = ${together}`)}.`,
        `${v} स्वरों (${vowelList(w)}) को एक ब्लॉक में बाँध दें। तब ${c} व्यंजन और 1 ब्लॉक, कुल ${c + 1} इकाइयाँ हैं: ${M(`${c + 1}! = ${fact(c + 1)}`)}। ब्लॉक के भीतर स्वर ${M(vFact(w, v))} तरीकों से बदल सकते हैं। साथ-साथ: ${M(`${fact(c + 1)}${T}${fact(v) / w.rep} = ${together}`)}।`,
        `${v} ਸਵਰਾਂ (${vowelList(w)}) ਨੂੰ ਇੱਕ ਬਲਾਕ ਵਿੱਚ ਬੰਨ੍ਹ ਦਿਓ। ਫਿਰ ${c} ਵਿਅੰਜਨ ਅਤੇ 1 ਬਲਾਕ, ਕੁੱਲ ${c + 1} ਇਕਾਈਆਂ ਹਨ: ${M(`${c + 1}! = ${fact(c + 1)}`)}। ਬਲਾਕ ਦੇ ਅੰਦਰ ਸਵਰ ${M(vFact(w, v))} ਤਰੀਕਿਆਂ ਨਾਲ ਬਦਲ ਸਕਦੇ ਹਨ। ਇਕੱਠੇ: ${M(`${fact(c + 1)}${T}${fact(v) / w.rep} = ${together}`)}।`,
      ];
      const totalLine: S3 = [
        `All arrangements of ${w.word}: ${M(w.rep > 1 ? `\\frac{${L}!}{${w.rep}} = ${total}` : `${L}! = ${total}`)}.`,
        `${w.word} के सभी क्रम: ${M(w.rep > 1 ? `\\frac{${L}!}{${w.rep}} = ${total}` : `${L}! = ${total}`)}।`,
        `${w.word} ਦੇ ਸਾਰੇ ਕ੍ਰਮ: ${M(w.rep > 1 ? `\\frac{${L}!}{${w.rep}} = ${total}` : `${L}! = ${total}`)}।`,
      ];
      const wrongs = not ? [together, total, total - together + v] : [fact(c + 1), fact(c) * fact(v) / w.rep, total];
      return {
        stem: not
          ? [`In how many ways can the letters of the word ${w.word} be arranged so that the vowels do not all occur in a single block?`,
              `${w.word} शब्द के अक्षरों को कितने तरीकों से सजाया जा सकता है कि सभी स्वर एक ही समूह में लगातार न हों?`,
              `${w.word} ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾਇਆ ਜਾ ਸਕਦਾ ਹੈ ਕਿ ਸਾਰੇ ਸਵਰ ਇੱਕੋ ਲੜੀ ਵਿੱਚ ਇਕੱਠੇ ਨਾ ਹੋਣ?`]
          : [`In how many ways can the letters of the word ${w.word} be arranged so that all the vowels come together?`,
              `${w.word} शब्द के अक्षरों को कितने तरीकों से सजाया जा सकता है कि सभी स्वर एक साथ रहें?`,
              `${w.word} ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾਇਆ ਜਾ ਸਕਦਾ ਹੈ ਕਿ ਸਾਰੇ ਸਵਰ ਇਕੱਠੇ ਰਹਿਣ?`],
        steps: not
          ? [["\"Not together\" is easiest as: all arrangements minus the arrangements where the vowels ARE together.", "“साथ न आएँ” को सबसे आसानी से ऐसे निकालें: सभी क्रम घटा वे क्रम जिनमें स्वर साथ हैं।", "“ਇਕੱਠੇ ਨਾ ਆਉਣ” ਨੂੰ ਸਭ ਤੋਂ ਸੌਖੇ ਇਉਂ ਕੱਢੋ: ਸਾਰੇ ਕ੍ਰਮ ਘਟਾ ਉਹ ਕ੍ਰਮ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਵਰ ਇਕੱਠੇ ਹਨ।"],
              totalLine, togetherLine,
              [`Answer = ${M(`${total} - ${together} = ${value}`)}.`, `उत्तर = ${M(`${total} - ${together} = ${value}`)}।`, `ਉੱਤਰ = ${M(`${total} - ${together} = ${value}`)}।`]]
          : [["Vowels together means: tie them into one block, arrange the block with the consonants, then arrange the vowels inside the block.", "स्वर साथ का मतलब: उन्हें एक ब्लॉक में बाँधें, ब्लॉक को व्यंजनों के साथ सजाएँ, फिर ब्लॉक के भीतर स्वरों को सजाएँ।", "ਸਵਰ ਇਕੱਠੇ ਦਾ ਮਤਲਬ: ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਬਲਾਕ ਵਿੱਚ ਬੰਨ੍ਹੋ, ਬਲਾਕ ਨੂੰ ਵਿਅੰਜਨਾਂ ਨਾਲ ਸਜਾਓ, ਫਿਰ ਬਲਾਕ ਦੇ ਅੰਦਰ ਸਵਰਾਂ ਨੂੰ ਸਜਾਓ।"],
              togetherLine],
        answer: value, wrong: wrongs, params: { word: w.word },
      };
    }
    case "countVowelsOnlyInOddPlaces": {
      const pool = [...WORDS[diff].filter(x => info(x).distinct), { Easy: "RADIO", Medium: "AUDITOR", Hard: "BLACKTOP" }[diff]];
      const w = info(pool[between(r, 0, pool.length - 1)]);
      const L = w.word.length, v = w.vowels.length, c = w.consonants.length;
      const odd = Math.ceil(L / 2);
      const value = P(odd, v) * fact(c);
      return {
        stem: [`In how many ways can the letters of the word ${w.word} be arranged so that the vowels occupy only the odd positions?`,
          `${w.word} शब्द के अक्षरों को कितने तरीकों से सजाया जा सकता है कि स्वर केवल विषम स्थानों पर रहें?`,
          `${w.word} ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾਇਆ ਜਾ ਸਕਦਾ ਹੈ ਕਿ ਸਵਰ ਸਿਰਫ਼ ਟਾਂਕ ਥਾਵਾਂ ਉੱਤੇ ਰਹਿਣ?`],
        steps: [
          [`${w.word} has ${L} letters, so the odd positions are 1, 3, 5, … : ${odd} of them. The ${v} vowels (${vowelList(w)}) must take ${v} of these ${odd} places.`,
            `${w.word} में ${L} अक्षर हैं, इसलिए विषम स्थान 1, 3, 5, … हैं: कुल ${odd}। ${v} स्वरों (${vowelList(w)}) को इन ${odd} स्थानों में से ${v} स्थान लेने हैं।`,
            `${w.word} ਵਿੱਚ ${L} ਅੱਖਰ ਹਨ, ਇਸ ਲਈ ਟਾਂਕ ਥਾਵਾਂ 1, 3, 5, … ਹਨ: ਕੁੱਲ ${odd}। ${v} ਸਵਰਾਂ (${vowelList(w)}) ਨੂੰ ਇਨ੍ਹਾਂ ${odd} ਥਾਵਾਂ ਵਿੱਚੋਂ ${v} ਥਾਵਾਂ ਲੈਣੀਆਂ ਹਨ।`],
          [`Vowels in odd places: ${M(`{}^{${odd}}P_{${v}} = ${P(odd, v)}`)}. The ${c} consonants fill the other places: ${M(factExp(c))}.`,
            `विषम स्थानों पर स्वर: ${M(`{}^{${odd}}P_{${v}} = ${P(odd, v)}`)}। ${c} व्यंजन बाकी स्थान भरते हैं: ${M(factExp(c))}।`,
            `ਟਾਂਕ ਥਾਵਾਂ ਉੱਤੇ ਸਵਰ: ${M(`{}^{${odd}}P_{${v}} = ${P(odd, v)}`)}। ${c} ਵਿਅੰਜਨ ਬਾਕੀ ਥਾਵਾਂ ਭਰਦੇ ਹਨ: ${M(factExp(c))}।`],
          [`Total = ${M(`${P(odd, v)}${T}${fact(c)} = ${value}`)}.`, `कुल = ${M(`${P(odd, v)}${T}${fact(c)} = ${value}`)}।`, `ਕੁੱਲ = ${M(`${P(odd, v)}${T}${fact(c)} = ${value}`)}।`],
        ],
        answer: value, wrong: [fact(L), C(odd, v) * fact(c), P(odd, v) * fact(c) * fact(v)], params: { word: w.word },
      };
    }
    case "countBeginAndEndWithVowel": {
      const pool = [...WORDS[diff].filter(x => info(x).distinct), { Easy: "RADIO", Medium: "AUDITOR", Hard: "BLACKTOP" }[diff]];
      const w = info(pool[between(r, 0, pool.length - 1)]);
      const L = w.word.length, v = w.vowels.length;
      const value = P(v, 2) * fact(L - 2);
      return {
        stem: [`How many arrangements of all the letters of ${w.word} begin and end with a vowel?`,
          `${w.word} शब्द के अक्षरों को कितने तरीकों से सजाया जा सकता है कि हर क्रम स्वर से शुरू हो और स्वर पर ही समाप्त हो?`,
          `${w.word} ਸ਼ਬਦ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾਇਆ ਜਾ ਸਕਦਾ ਹੈ ਕਿ ਹਰ ਕ੍ਰਮ ਸਵਰ ਨਾਲ ਸ਼ੁਰੂ ਹੋਵੇ ਅਤੇ ਸਵਰ ਉੱਤੇ ਹੀ ਖ਼ਤਮ ਹੋਵੇ?`],
        steps: [
          [`Fill the two end places first from the ${v} vowels (${vowelList(w)}): first place ${v} choices, last place ${v - 1} choices, so ${M(`{}^{${v}}P_{2} = ${P(v, 2)}`)}.`,
            `पहले दोनों छोर के स्थान ${v} स्वरों (${vowelList(w)}) से भरें: पहले स्थान के ${v} विकल्प, अंतिम स्थान के ${v - 1} विकल्प, यानी ${M(`{}^{${v}}P_{2} = ${P(v, 2)}`)}।`,
            `ਪਹਿਲਾਂ ਦੋਵੇਂ ਸਿਰਿਆਂ ਦੀਆਂ ਥਾਵਾਂ ${v} ਸਵਰਾਂ (${vowelList(w)}) ਤੋਂ ਭਰੋ: ਪਹਿਲੀ ਥਾਂ ਦੀਆਂ ${v} ਚੋਣਾਂ, ਆਖ਼ਰੀ ਥਾਂ ਦੀਆਂ ${v - 1} ਚੋਣਾਂ, ਯਾਨੀ ${M(`{}^{${v}}P_{2} = ${P(v, 2)}`)}।`],
          [`The remaining ${L - 2} letters fill the middle in ${M(factExp(L - 2))} ways.`, `शेष ${L - 2} अक्षर बीच के स्थानों को ${M(factExp(L - 2))} तरीकों से भरते हैं।`, `ਬਾਕੀ ${L - 2} ਅੱਖਰ ਵਿਚਕਾਰਲੀਆਂ ਥਾਵਾਂ ਨੂੰ ${M(factExp(L - 2))} ਤਰੀਕਿਆਂ ਨਾਲ ਭਰਦੇ ਹਨ।`],
          [`Total = ${M(`${P(v, 2)}${T}${fact(L - 2)} = ${value}`)}.`, `कुल = ${M(`${P(v, 2)}${T}${fact(L - 2)} = ${value}`)}।`, `ਕੁੱਲ = ${M(`${P(v, 2)}${T}${fact(L - 2)} = ${value}`)}।`],
        ],
        answer: value, wrong: [v * v * fact(L - 2), P(v, 2) * fact(L), fact(L - 2)], params: { word: w.word },
      };
    }
    case "sumOfAllNumbersFromDigits": {
      const k = diff === "Hard" ? 4 : 3;
      // Three-digit questions share a length, so separate them by maximum digit.
      const pool = diff === "Easy" ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const digits: number[] = [];
      if (diff === "Medium") digits.push(pool.splice(between(r, 6, 8), 1)[0]);
      while (digits.length < k) { const d = pool.splice(between(r, 0, pool.length - 1), 1)[0]; digits.push(d); }
      digits.sort((a, b) => a - b);
      const S = digits.reduce((a, b) => a + b, 0);
      const ones = Number("1".repeat(k));
      const each = fact(k - 1);
      const value = each * S * ones;
      return {
        stem: [`Find the sum of all the ${k}-digit numbers that can be formed using each of the digits ${digits.join(", ")} exactly once.`,
          `अंकों ${digits.join(", ")} में से हर अंक को ठीक एक बार प्रयोग करके बनने वाली सभी ${k}-अंकीय संख्याओं का योग ज्ञात कीजिए।`,
          `ਅੰਕਾਂ ${digits.join(", ")} ਵਿੱਚੋਂ ਹਰ ਅੰਕ ਨੂੰ ਠੀਕ ਇੱਕ ਵਾਰ ਵਰਤ ਕੇ ਬਣਨ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ${k}-ਅੰਕੀ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ ਲੱਭੋ।`],
        steps: [
          [`Every digit appears the same number of times in each place (units, tens, …). With ${k} digits, each digit is in a given place in ${M(`${k - 1}! = ${each}`)} of the numbers.`,
            `हर अंक हर स्थान (इकाई, दहाई, …) पर बराबर बार आता है। ${k} अंकों में कोई भी अंक किसी दिए स्थान पर ${M(`${k - 1}! = ${each}`)} संख्याओं में आता है।`,
            `ਹਰ ਅੰਕ ਹਰ ਥਾਂ (ਇਕਾਈ, ਦਹਾਈ, …) ਉੱਤੇ ਬਰਾਬਰ ਵਾਰ ਆਉਂਦਾ ਹੈ। ${k} ਅੰਕਾਂ ਵਿੱਚ ਕੋਈ ਵੀ ਅੰਕ ਕਿਸੇ ਦਿੱਤੀ ਥਾਂ ਉੱਤੇ ${M(`${k - 1}! = ${each}`)} ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।`],
          [`Sum of the digits = ${M(`${digits.join(" + ")} = ${S}`)}. In one place the digits add up to ${M(`${each}${T}${S} = ${each * S}`)}.`,
            `अंकों का योग = ${M(`${digits.join(" + ")} = ${S}`)}। किसी एक स्थान पर अंकों का कुल योग ${M(`${each}${T}${S} = ${each * S}`)} होता है।`,
            `ਅੰਕਾਂ ਦਾ ਜੋੜ = ${M(`${digits.join(" + ")} = ${S}`)}। ਕਿਸੇ ਇੱਕ ਥਾਂ ਉੱਤੇ ਅੰਕਾਂ ਦਾ ਕੁੱਲ ਜੋੜ ${M(`${each}${T}${S} = ${each * S}`)} ਹੁੰਦਾ ਹੈ।`],
          [`Every place value adds the same total, so multiply by ${M(`1 + 10 + \\cdots = ${ones}`)}: ${M(`${each * S}${T}${ones} = ${value}`)}.`,
            `हर स्थानीय मान पर कुल योग समान है, इसलिए ${M(`1 + 10 + \\cdots = ${ones}`)} से गुणा करें: ${M(`${each * S}${T}${ones} = ${value}`)}।`,
            `ਹਰ ਸਥਾਨਕ ਮੁੱਲ ਉੱਤੇ ਕੁੱਲ ਜੋੜ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ${M(`1 + 10 + \\cdots = ${ones}`)} ਨਾਲ ਗੁਣਾ ਕਰੋ: ${M(`${each * S}${T}${ones} = ${value}`)}।`],
        ],
        answer: value, wrong: [S * ones, fact(k) * S * ones, each * S * (ones - 1)], params: { digits: digits.join("") },
      };
    }
    case "countRectanglesInGrid": {
      const [lo, hi] = diff === "Easy" ? [3, 5] : diff === "Medium" ? [6, 8] : [9, 12];
      const m = between(r, lo, hi);
      let n = between(r, lo, hi);
      if (diff === "Hard" && n === m) n = n === hi ? n - 1 : n + 1;
      const value = C(m + 1, 2) * C(n + 1, 2);
      return {
        stem: [`How many rectangles of all sizes (squares included) can be found in a grid made of ${m} rows and ${n} columns of unit squares?`,
          `${m} पंक्तियों और ${n} स्तंभों वाले इकाई वर्गों के जाल में सभी आकारों के (वर्ग सहित) कितने आयत हैं?`,
          `${m} ਕਤਾਰਾਂ ਅਤੇ ${n} ਕਾਲਮਾਂ ਵਾਲੇ ਇਕਾਈ ਵਰਗਾਂ ਦੇ ਜਾਲ ਵਿੱਚ ਹਰ ਆਕਾਰ ਦੇ (ਵਰਗਾਂ ਸਮੇਤ) ਕਿੰਨੇ ਆਇਤ ਹਨ?`],
        steps: [
          [`A rectangle is fixed by choosing 2 of the ${m + 1} horizontal lines and 2 of the ${n + 1} vertical lines of the grid.`,
            `जाल की ${m + 1} क्षैतिज रेखाओं में से 2 और ${n + 1} ऊर्ध्वाधर रेखाओं में से 2 चुनने से एक आयत तय हो जाता है।`,
            `ਜਾਲ ਦੀਆਂ ${m + 1} ਲੇਟਵੀਆਂ ਰੇਖਾਵਾਂ ਵਿੱਚੋਂ 2 ਅਤੇ ${n + 1} ਖੜ੍ਹਵੀਆਂ ਰੇਖਾਵਾਂ ਵਿੱਚੋਂ 2 ਚੁਣਨ ਨਾਲ ਇੱਕ ਆਇਤ ਤੈਅ ਹੋ ਜਾਂਦਾ ਹੈ।`],
          [`Rectangles = ${M(`{}^{${m + 1}}C_{2}${T}{}^{${n + 1}}C_{2} = ${C(m + 1, 2)}${T}${C(n + 1, 2)} = ${value}`)}.`,
            `आयत = ${M(`{}^{${m + 1}}C_{2}${T}{}^{${n + 1}}C_{2} = ${C(m + 1, 2)}${T}${C(n + 1, 2)} = ${value}`)}।`,
            `ਆਇਤ = ${M(`{}^{${m + 1}}C_{2}${T}{}^{${n + 1}}C_{2} = ${C(m + 1, 2)}${T}${C(n + 1, 2)} = ${value}`)}।`],
        ],
        answer: value, wrong: [m * n, C(m, 2) * C(n, 2), C(m + 1, 2) + C(n + 1, 2)], params: { rows: m, cols: n },
      };
    }
    case "countParallelogramsFromParallelLines": {
      const [lo, hi] = diff === "Easy" ? [3, 5] : diff === "Medium" ? [6, 8] : [9, 12];
      const m = between(r, lo, hi);
      let n = between(r, lo, hi);
      if (n === m) n = n === hi ? n - 1 : n + 1;
      const value = C(m, 2) * C(n, 2);
      return {
        stem: [`${m} parallel lines are cut by another set of ${n} parallel lines (the two sets are not parallel to each other). How many parallelograms are formed?`,
          `${m} समांतर रेखाओं को ${n} समांतर रेखाओं के दूसरे समूह ने काटा है (दोनों समूह आपस में समांतर नहीं हैं)। कितने समांतर चतुर्भुज बनते हैं?`,
          `${m} ਸਮਾਂਤਰ ਰੇਖਾਵਾਂ ਨੂੰ ${n} ਸਮਾਂਤਰ ਰੇਖਾਵਾਂ ਦੇ ਦੂਜੇ ਸਮੂਹ ਨੇ ਕੱਟਿਆ ਹੈ (ਦੋਵੇਂ ਸਮੂਹ ਆਪਸ ਵਿੱਚ ਸਮਾਂਤਰ ਨਹੀਂ ਹਨ)। ਕਿੰਨੇ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਬਣਦੇ ਹਨ?`],
        steps: [
          [`A parallelogram needs 2 lines from the first set and 2 lines from the second set.`, `एक समांतर चतुर्भुज के लिए पहले समूह की 2 रेखाएँ और दूसरे समूह की 2 रेखाएँ चाहिए।`, `ਇੱਕ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਲਈ ਪਹਿਲੇ ਸਮੂਹ ਦੀਆਂ 2 ਰੇਖਾਵਾਂ ਅਤੇ ਦੂਜੇ ਸਮੂਹ ਦੀਆਂ 2 ਰੇਖਾਵਾਂ ਚਾਹੀਦੀਆਂ ਹਨ।`],
          [`Parallelograms = ${M(`{}^{${m}}C_{2}${T}{}^{${n}}C_{2} = ${C(m, 2)}${T}${C(n, 2)} = ${value}`)}.`, `समांतर चतुर्भुज = ${M(`{}^{${m}}C_{2}${T}{}^{${n}}C_{2} = ${C(m, 2)}${T}${C(n, 2)} = ${value}`)}।`, `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ = ${M(`{}^{${m}}C_{2}${T}{}^{${n}}C_{2} = ${C(m, 2)}${T}${C(n, 2)} = ${value}`)}।`],
        ],
        answer: value, wrong: [m * n, C(m + n, 2), C(m, 2) + C(n, 2)], params: { m, n },
      };
    }
    case "countPolygonDiagonals": {
      const [lo, hi] = diff === "Easy" ? [6, 9] : diff === "Medium" ? [10, 14] : [15, 25];
      const n = between(r, lo, hi);
      const value = (n * (n - 3)) / 2;
      return {
        stem: [`How many diagonals does a convex polygon with ${n} sides have?`, `${n} भुजाओं वाले उत्तल बहुभुज के कितने विकर्ण होते हैं?`, `${n} ਭੁਜਾਵਾਂ ਵਾਲੇ ਉੱਤਲ ਬਹੁਭੁਜ ਦੇ ਕਿੰਨੇ ਵਿਕਰਣ ਹੁੰਦੇ ਹਨ?`],
        steps: [
          [`Join every pair of the ${n} vertices: ${M(`{}^{${n}}C_{2} = ${C(n, 2)}`)} segments. The ${n} sides are among them, but they are not diagonals.`,
            `${n} शीर्षों के हर जोड़े को मिलाएँ: ${M(`{}^{${n}}C_{2} = ${C(n, 2)}`)} रेखाखंड। इनमें ${n} भुजाएँ भी हैं, पर वे विकर्ण नहीं हैं।`,
            `${n} ਸਿਖਰਾਂ ਦੇ ਹਰ ਜੋੜੇ ਨੂੰ ਮਿਲਾਓ: ${M(`{}^{${n}}C_{2} = ${C(n, 2)}`)} ਰੇਖਾਖੰਡ। ਇਨ੍ਹਾਂ ਵਿੱਚ ${n} ਭੁਜਾਵਾਂ ਵੀ ਹਨ, ਪਰ ਉਹ ਵਿਕਰਣ ਨਹੀਂ ਹਨ।`],
          [`Diagonals = ${M(`{}^{${n}}C_{2} - ${n} = ${C(n, 2)} - ${n} = ${value}`)}.`, `विकर्ण = ${M(`{}^{${n}}C_{2} - ${n} = ${C(n, 2)} - ${n} = ${value}`)}।`, `ਵਿਕਰਣ = ${M(`{}^{${n}}C_{2} - ${n} = ${C(n, 2)} - ${n} = ${value}`)}।`],
        ],
        answer: value, wrong: [C(n, 2), n * (n - 3), n * (n - 1) - n], params: { n },
      };
    }
    case "countTrianglesWithCollinearPoints": {
      const [nlo, nhi, klo, khi] = diff === "Easy" ? [7, 9, 3, 4] : diff === "Medium" ? [10, 12, 4, 6] : [13, 16, 5, 8];
      const n = between(r, nlo, nhi), k = between(r, klo, khi);
      const value = C(n, 3) - C(k, 3);
      return {
        stem: [`${n} points lie in a plane, of which ${k} are collinear and no other three points are collinear. How many triangles can be formed with these points as vertices?`,
          `एक तल में ${n} बिंदु हैं, जिनमें से ${k} एक ही रेखा पर हैं और अन्य कोई तीन बिंदु एक रेखा पर नहीं हैं। इन बिंदुओं को शीर्ष मानकर कितने त्रिभुज बन सकते हैं?`,
          `ਇੱਕ ਸਮਤਲ ਵਿੱਚ ${n} ਬਿੰਦੂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ${k} ਇੱਕੋ ਰੇਖਾ ਉੱਤੇ ਹਨ ਅਤੇ ਹੋਰ ਕੋਈ ਤਿੰਨ ਬਿੰਦੂ ਇੱਕ ਰੇਖਾ ਉੱਤੇ ਨਹੀਂ ਹਨ। ਇਨ੍ਹਾਂ ਬਿੰਦੂਆਂ ਨੂੰ ਸਿਖਰ ਮੰਨ ਕੇ ਕਿੰਨੇ ਤਿਕੋਣ ਬਣ ਸਕਦੇ ਹਨ?`],
        steps: [
          [`Any 3 of the ${n} points would make a triangle, but 3 collinear points make only a straight line. So take all choices of 3 and remove the collinear ones.`,
            `${n} बिंदुओं में से कोई भी 3 त्रिभुज बनाते, पर एक रेखा पर स्थित 3 बिंदु केवल सरल रेखा बनाते हैं। इसलिए 3 बिंदुओं के सभी चयन लें और संरेख वाले हटा दें।`,
            `${n} ਬਿੰਦੂਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ 3 ਤਿਕੋਣ ਬਣਾਉਂਦੇ, ਪਰ ਇੱਕ ਰੇਖਾ ਉੱਤੇ ਸਥਿਤ 3 ਬਿੰਦੂ ਸਿਰਫ਼ ਸਿੱਧੀ ਰੇਖਾ ਬਣਾਉਂਦੇ ਹਨ। ਇਸ ਲਈ 3 ਬਿੰਦੂਆਂ ਦੇ ਸਾਰੇ ਚੋਣ ਲਓ ਅਤੇ ਇੱਕ ਰੇਖਾ ਵਾਲੇ ਹਟਾ ਦਿਓ।`],
          [`Triangles = ${M(`{}^{${n}}C_{3} - {}^{${k}}C_{3} = ${C(n, 3)} - ${C(k, 3)} = ${value}`)}.`, `त्रिभुज = ${M(`{}^{${n}}C_{3} - {}^{${k}}C_{3} = ${C(n, 3)} - ${C(k, 3)} = ${value}`)}।`, `ਤਿਕੋਣ = ${M(`{}^{${n}}C_{3} - {}^{${k}}C_{3} = ${C(n, 3)} - ${C(k, 3)} = ${value}`)}।`],
        ],
        answer: value, wrong: [C(n, 3), C(n, 3) - k, C(n, 3) - C(k, 2)], params: { n, k },
      };
    }
    case "countDivisibleByThreeNumbers": {
      const [N, L] = diff === "Easy" ? [between(r, 3, 5), 3] : diff === "Medium" ? [between(r, 6, 8), 3] : [between(r, 5, 7), 4];
      const sets: number[][] = [];
      const go = (start: number, cur: number[]) => {
        if (cur.length === L) { if (cur.reduce((a, b) => a + b, 0) % 3 === 0) sets.push([...cur]); return; }
        for (let d = start; d <= N; d++) { cur.push(d); go(d + 1, cur); cur.pop(); }
      };
      go(1, []);
      const value = sets.length * fact(L);
      const listing = sets.map((s) => `\\{${s.join(",")}\\}`).join(",\\; ");
      return {
        stem: [`How many ${L}-digit numbers divisible by 3 can be formed using the digits 1 to ${N} without repetition?`,
          `1 से ${N} तक के अंकों को दोहराए बिना कितनी ${L} अंकों की संख्याएँ बनाई जा सकती हैं जो 3 से विभाज्य हों?`,
          `1 ਤੋਂ ${N} ਤੱਕ ਦੇ ਅੰਕਾਂ ਨੂੰ ਦੁਹਰਾਏ ਬਿਨਾਂ ਕਿੰਨੀਆਂ ${L}-ਅੰਕੀ ਸੰਖਿਆਵਾਂ ਬਣ ਸਕਦੀਆਂ ਹਨ ਜੋ 3 ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?`],
        steps: [
          [`A number is divisible by 3 when the sum of its digits is divisible by 3, and the order of the digits does not change that sum. So first find the sets of ${L} digits whose sum is a multiple of 3.`,
            `कोई संख्या 3 से विभाज्य तब होती है जब उसके अंकों का योग 3 से विभाज्य हो, और अंकों का क्रम इस योग को नहीं बदलता। इसलिए पहले ${L} अंकों के वे समूह खोजें जिनका योग 3 का गुणज हो।`,
            `ਕੋਈ ਸੰਖਿਆ 3 ਨਾਲ ਭਾਗਯੋਗ ਤਦ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਉਸ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ 3 ਨਾਲ ਭਾਗਯੋਗ ਹੋਵੇ, ਅਤੇ ਅੰਕਾਂ ਦਾ ਕ੍ਰਮ ਇਸ ਜੋੜ ਨੂੰ ਨਹੀਂ ਬਦਲਦਾ। ਇਸ ਲਈ ਪਹਿਲਾਂ ${L} ਅੰਕਾਂ ਦੇ ਉਹ ਸਮੂਹ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਦਾ ਜੋੜ 3 ਦਾ ਗੁਣਜ ਹੋਵੇ।`],
          [`Such sets: ${M(listing)}. That is ${sets.length} sets.`, `ऐसे समूह: ${M(listing)}। यानी ${sets.length} समूह।`, `ਅਜਿਹੇ ਸਮੂਹ: ${M(listing)}। ਯਾਨੀ ${sets.length} ਸਮੂਹ।`],
          [`Each set can be arranged in ${M(factExp(L))} ways: ${M(`${sets.length}${T}${fact(L)} = ${value}`)}.`, `हर समूह ${M(factExp(L))} तरीकों से सजाया जा सकता है: ${M(`${sets.length}${T}${fact(L)} = ${value}`)}।`, `ਹਰ ਸਮੂਹ ${M(factExp(L))} ਤਰੀਕਿਆਂ ਨਾਲ ਸਜਾਇਆ ਜਾ ਸਕਦਾ ਹੈ: ${M(`${sets.length}${T}${fact(L)} = ${value}`)}।`],
        ],
        answer: value, wrong: [P(N, L), sets.length, Math.round(P(N, L) / 3)], params: { N, L },
      };
    }
    case "countAtLeastOneSelection": {
      const [lo, hi] = diff === "Easy" ? [5, 7] : diff === "Medium" ? [8, 10] : [8, 11];
      const n = between(r, lo, hi);
      if (diff !== "Hard") {
        const value = 2 ** n - 1;
        return {
          stem: [`In how many ways can one or more items be selected from ${n} different items?`, `${n} अलग वस्तुओं में से एक या अधिक वस्तुएँ कितने तरीकों से चुनी जा सकती हैं?`, `${n} ਵੱਖਰੀਆਂ ਵਸਤੂਆਂ ਵਿੱਚੋਂ ਇੱਕ ਜਾਂ ਵੱਧ ਵਸਤੂਆਂ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ?`],
          steps: [
            [`Each item has 2 choices: taken or left. All ${n} items together give ${M(`2^{${n}} = ${2 ** n}`)} selections, and this includes the selection where nothing is taken.`,
              `हर वस्तु के 2 विकल्प हैं: ली जाए या छोड़ी जाए। सभी ${n} वस्तुओं के कुल ${M(`2^{${n}} = ${2 ** n}`)} चयन बनते हैं, जिनमें कुछ भी न लेने वाला चयन भी शामिल है।`,
              `ਹਰ ਵਸਤੂ ਦੀਆਂ 2 ਚੋਣਾਂ ਹਨ: ਲਈ ਜਾਵੇ ਜਾਂ ਛੱਡੀ ਜਾਵੇ। ਸਾਰੀਆਂ ${n} ਵਸਤੂਆਂ ਦੇ ਕੁੱਲ ${M(`2^{${n}} = ${2 ** n}`)} ਚੋਣ ਬਣਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਕੁਝ ਵੀ ਨਾ ਲੈਣ ਵਾਲਾ ਚੋਣ ਵੀ ਸ਼ਾਮਲ ਹੈ।`],
            [`"One or more" removes that empty selection: ${M(`2^{${n}} - 1 = ${value}`)}.`, `“एक या अधिक” में वह खाली चयन हटा दें: ${M(`2^{${n}} - 1 = ${value}`)}।`, `“ਇੱਕ ਜਾਂ ਵੱਧ” ਵਿੱਚ ਉਹ ਖਾਲੀ ਚੋਣ ਹਟਾ ਦਿਓ: ${M(`2^{${n}} - 1 = ${value}`)}।`],
          ],
          answer: value, wrong: [2 ** n, 2 ** (n - 1), n * n - 1], params: { n },
        };
      }
      const value = 2 ** n - 2 ** (n - 2) - 1;
      return {
        stem: [`In how many ways can one or more items be selected from ${n} different items if two particular items must never be chosen together?`,
          `${n} अलग वस्तुओं में से एक या अधिक वस्तुएँ कितने तरीकों से चुनी जा सकती हैं यदि दो निश्चित वस्तुएँ कभी एक साथ न चुनी जाएँ?`,
          `${n} ਵੱਖਰੀਆਂ ਵਸਤੂਆਂ ਵਿੱਚੋਂ ਇੱਕ ਜਾਂ ਵੱਧ ਵਸਤੂਆਂ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ ਜੇ ਦੋ ਖ਼ਾਸ ਵਸਤੂਆਂ ਕਦੇ ਇਕੱਠੀਆਂ ਨਾ ਚੁਣੀਆਂ ਜਾਣ?`],
        steps: [
          [`All selections (empty one included): ${M(`2^{${n}} = ${2 ** n}`)}.`, `सभी चयन (खाली चयन सहित): ${M(`2^{${n}} = ${2 ** n}`)}।`, `ਖਾਲੀ ਚੋਣ ਸਮੇਤ ਕੁੱਲ ਚੋਣਾਂ: ${M(`2^{${n}} = ${2 ** n}`)}।`],
          [`Selections containing both particular items: the other ${n - 2} items are free, ${M(`2^{${n - 2}} = ${2 ** (n - 2)}`)}.`, `दोनों निश्चित वस्तुओं वाले चयन: शेष ${n - 2} वस्तुएँ स्वतंत्र हैं, ${M(`2^{${n - 2}} = ${2 ** (n - 2)}`)}।`, `ਦੋਵੇਂ ਖ਼ਾਸ ਵਸਤੂਆਂ ਵਾਲੀਆਂ ਚੋਣਾਂ: ਬਾਕੀ ${n - 2} ਵਸਤੂਆਂ ਆਜ਼ਾਦ ਹਨ, ${M(`2^{${n - 2}} = ${2 ** (n - 2)}`)}।`],
          [`Remove those and the empty selection: ${M(`${2 ** n} - ${2 ** (n - 2)} - 1 = ${value}`)}.`, `इन्हें और खाली चयन को हटाएँ: ${M(`${2 ** n} - ${2 ** (n - 2)} - 1 = ${value}`)}।`, `ਇਨ੍ਹਾਂ ਨੂੰ ਅਤੇ ਖਾਲੀ ਚੋਣ ਨੂੰ ਹਟਾਓ: ${M(`${2 ** n} - ${2 ** (n - 2)} - 1 = ${value}`)}।`],
        ],
        answer: value, wrong: [2 ** n - 2 ** (n - 2), 2 ** n - 1, 2 ** n - 2 ** (n - 2) - 2], params: { n },
      };
    }
  }
}

export interface PncCp013Question {
  questionLanguageId: string;
  canonicalProblemId: typeof PNC_CP013_ID;
  solveMode: PncCp013Mode;
  difficulty: PncGapDifficulty;
  language: PncGapLang;
  stem: string;
  options: string[];
  correctIndex: number;
  answer: string;
  explanation: string[];
  parameters: Record<string, string | number>;
  numericAnswer: number;
}

export function generatePncCp013Question(qlId: string, seed: string, language: PncGapLang): PncCp013Question {
  const spec = pncCp013Spec(qlId);
  if (!spec) throw new Error(`Unknown PNC-CP-013 question line ${qlId}`);
  const r = rngFor(`${qlId}:${seed}`);
  const built = build(spec.mode, spec.difficulty, r);
  const wrongs: number[] = [];
  for (const w of built.wrong) if (Number.isInteger(w) && w > 0 && w !== built.answer && !wrongs.includes(w)) wrongs.push(w);
  for (let k = 1; wrongs.length < 3; k++) for (const c of [built.answer + k, built.answer - k]) if (c > 0 && c !== built.answer && !wrongs.includes(c) && wrongs.length < 3) wrongs.push(c);
  const options = wrongs.slice(0, 3).map(String);
  const correctIndex = Math.floor(r() * 4);
  options.splice(correctIndex, 0, String(built.answer));
  return {
    questionLanguageId: qlId, canonicalProblemId: PNC_CP013_ID, solveMode: spec.mode, difficulty: spec.difficulty, language,
    stem: pick(language, built.stem), options, correctIndex, answer: String(built.answer),
    explanation: [...built.steps, ans(built.answer)].map((s) => pick(language, s)), parameters: built.params, numericAnswer: built.answer,
  };
}
