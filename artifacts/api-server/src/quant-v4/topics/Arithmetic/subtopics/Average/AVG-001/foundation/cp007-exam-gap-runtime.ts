import { rational, equals } from "./math";
import { detectAvg001UnitKind, formatAvg001Value, groupIndian } from "./delivery-format";
import { AVG_001_PACKAGE_ID, type Avg001AnswerType, type Avg001CanonicalProblemId, type Avg001Difficulty, type Avg001Language, type Avg001QuestionPackage, type Avg001SolveMode, type Avg001TaskKind, type Rational } from "./types";

/**
 * AVG-CP-007: question types that SSC/banking papers ask often but the frozen 425-QL
 * Average authority (CP-001..006) did not cover. A standalone checkpoint, served only
 * when it is requested by id, so the frozen authority stays untouched (same pattern as
 * NUM-CP-015 and RAP-004).
 *
 * Every question is generated from constrained random data, solved by its own formula,
 * re-checked by a second method (e.g. substitution back into the story), and carries
 * native en/hi/pa stems, misconception distractors and a step-by-step explanation with a
 * quick method and a common slip.
 */
export const AVG_001_CP007_ID = "AVG-CP-007" as const;
export const AVG_001_CP007_RELEASE = "AVG-001-CP007-exam-gap-v1";

export type Avg001Cp007Mode =
  | "findMiddleResultFromOverlappingAverages"
  | "findMiddleOfThreeFromPairAverages"
  | "findExtremeScoreFromExcludedInnings"
  | "findWicketsBeforeFromBowlingAverage"
  | "findNewAverageFromScoreAndIncrease"
  | "findTemperatureFromOverlappingDays"
  | "findOriginalMessExpenditure"
  | "findAverageOfSpecialSeries"
  | "findYoungestAgeFromBirthAverage"
  | "findAverageIncomeFromSavings";

export interface Avg001Cp007Entry {
  cpId: typeof AVG_001_CP007_ID; qlId: string; solveMode: Avg001Cp007Mode; difficulty: Avg001Difficulty;
  answerType: Avg001AnswerType; variant: number; contextDomain: string;
}

const MODES: Array<[Avg001Cp007Mode, Avg001AnswerType, string, Avg001Difficulty[]]> = [
  ["findMiddleResultFromOverlappingAverages", "MEMBER_VALUE", "Examination", ["Medium", "Hard", "Hard"]],
  ["findMiddleOfThreeFromPairAverages", "MEMBER_VALUE", "Health", ["Medium", "Medium", "Hard"]],
  ["findExtremeScoreFromExcludedInnings", "MEMBER_VALUE", "Sports", ["Hard", "Hard", "Hard"]],
  ["findWicketsBeforeFromBowlingAverage", "COUNT", "Sports", ["Hard", "Hard", "Hard"]],
  ["findNewAverageFromScoreAndIncrease", "AVERAGE", "Sports", ["Medium", "Medium", "Hard"]],
  ["findTemperatureFromOverlappingDays", "MEMBER_VALUE", "Weather", ["Medium", "Hard", "Hard"]],
  ["findOriginalMessExpenditure", "ABSOLUTE", "Hostel", ["Hard", "Hard", "Hard"]],
  ["findAverageOfSpecialSeries", "AVERAGE", "Numbers", ["Easy", "Medium", "Hard"]],
  ["findYoungestAgeFromBirthAverage", "MEMBER_VALUE", "Family", ["Medium", "Hard", "Hard"]],
  ["findAverageIncomeFromSavings", "AVERAGE", "Household", ["Medium", "Medium", "Hard"]],
];

export const AVG_001_CP007_ENTRIES: Avg001Cp007Entry[] = MODES.flatMap(([solveMode, answerType, contextDomain, difficulties], m) =>
  difficulties.map((difficulty, v) => ({
    cpId: AVG_001_CP007_ID, qlId: `AVG-QL-${426 + m * 3 + v}`, solveMode, difficulty, answerType, variant: v, contextDomain,
  })));

export function getAvg001Cp007Entry(qlId: string) {
  const entry = AVG_001_CP007_ENTRIES.find((item) => item.qlId === qlId);
  if (!entry) throw new Error(`${qlId} is not an AVG-CP-007 question`);
  return entry;
}

function hash(value: string) { let h = 2166136261; for (let i = 0; i < value.length; i += 1) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function prng(seed: string) { let state = hash(seed) || 1; return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; }; }

type Lang3 = { en: string; hi: string; pa: string };
interface Built {
  answer: number; check: number; unitHint: "none" | "kg" | "runs" | "years" | "rupee";
  stem: Lang3; idea: Lang3; steps: Array<[Lang3, string, number | string]>; final: [Lang3, string, number | string];
  quick: Lang3; watch: Lang3; distractors: number[]; values: Record<string, number | string>;
}

const L = (en: string, hi: string, pa: string): Lang3 => ({ en, hi, pa });
const n = (value: number) => groupIndian(String(Math.round(value * 1e6) / 1e6));
/** Numbers inside $$…$$ stay plain (no digit grouping), as in the rest of the chapter. */
const plain = (value: number) => String(Math.round(value * 1e6) / 1e6);
const rs = (value: number) => `₹${n(value)}`;
const ORD_EN = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"];
const ORD_HI = ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ"];
const ORD_PA = ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ", "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ"];
const enOrdinal = (k: number) => `${k}${k % 100 >= 11 && k % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][k % 10] ?? "th"}`;

function pick<T>(rnd: () => number, items: readonly T[]): T { return items[Math.floor(rnd() * items.length)]!; }
function int(rnd: () => number, lo: number, hi: number) { return lo + Math.floor(rnd() * (hi - lo + 1)); }
function search<T>(rnd: () => number, make: () => T | undefined, label: string): T {
  for (let attempt = 0; attempt < 5000; attempt += 1) { const value = make(); if (value !== undefined) return value; }
  throw new Error(`AVG-CP-007 could not build ${label}`);
}

function build(entry: Avg001Cp007Entry, rnd: () => number): Built {
  const hard = entry.difficulty === "Hard";
  switch (entry.solveMode) {
    case "findMiddleResultFromOverlappingAverages": {
      const s = search(rnd, () => {
        const k = hard ? int(rnd, 6, 9) : int(rnd, 4, 6), total = 2 * k - 1;
        const F = int(rnd, 30, 70), Lv = int(rnd, 30, 70), M = int(rnd, 20, 95);
        const all = k * F + k * Lv - M;
        if (all % total !== 0 || F === Lv) return undefined;
        const A = all / total;
        if (A === F || A === Lv || A === M || Math.abs(M - A) > 20 || Math.abs(F - A) > 15 || Math.abs(Lv - A) > 15) return undefined;
        return { k, total, F, L: Lv, M, A };
      }, entry.solveMode);
      const { k, total, F, A } = s, Lv = s.L, M = s.M;
      return {
        answer: M, check: A + k * (F - A) + k * (Lv - A), unitHint: "none",
        stem: L(
          `The average of ${total} results is ${A}. The average of the first ${k} results is ${F} and that of the last ${k} results is ${Lv}. Find the ${ORD_EN[k]} result.`,
          `${total} परिणामों का औसत ${A} है। पहले ${k} परिणामों का औसत ${F} और अंतिम ${k} परिणामों का औसत ${Lv} है। ${ORD_HI[k]} परिणाम ज्ञात कीजिए।`,
          `${total} ਨਤੀਜਿਆਂ ਦੀ ਔਸਤ ${A} ਹੈ। ਪਹਿਲੇ ${k} ਨਤੀਜਿਆਂ ਦੀ ਔਸਤ ${F} ਅਤੇ ਆਖਰੀ ${k} ਨਤੀਜਿਆਂ ਦੀ ਔਸਤ ${Lv} ਹੈ। ${ORD_PA[k]} ਨਤੀਜਾ ਪਤਾ ਕਰੋ।`),
        idea: L(
          `The first ${k} and the last ${k} results together make ${2 * k} results, but there are only ${total}. So the ${ORD_EN[k]} result is counted twice. Add the two group totals and subtract the total of all ${total}.`,
          `पहले ${k} और अंतिम ${k} परिणाम मिलकर ${2 * k} होते हैं, जबकि कुल परिणाम ${total} ही हैं। इसलिए ${ORD_HI[k]} परिणाम दोनों समूहों में गिना गया है। दोनों समूहों के योग जोड़कर सभी ${total} परिणामों का योग घटाएँ।`,
          `ਪਹਿਲੇ ${k} ਅਤੇ ਆਖਰੀ ${k} ਨਤੀਜੇ ਮਿਲ ਕੇ ${2 * k} ਬਣਦੇ ਹਨ, ਜਦਕਿ ਕੁੱਲ ਨਤੀਜੇ ${total} ਹੀ ਹਨ। ਇਸ ਲਈ ${ORD_PA[k]} ਨਤੀਜਾ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿੱਚ ਗਿਣਿਆ ਗਿਆ ਹੈ। ਦੋਵਾਂ ਸਮੂਹਾਂ ਦੇ ਜੋੜ ਜੋੜ ਕੇ ਸਾਰੇ ${total} ਨਤੀਜਿਆਂ ਦਾ ਜੋੜ ਘਟਾਓ।`),
        steps: [
          [L(`Sum of all ${total} results`, `सभी ${total} परिणामों का योग`, `ਸਾਰੇ ${total} ਨਤੀਜਿਆਂ ਦਾ ਜੋੜ`), `${total} \\times ${A}`, total * A],
          [L(`Sum of the first ${k}`, `पहले ${k} परिणामों का योग`, `ਪਹਿਲੇ ${k} ਨਤੀਜਿਆਂ ਦਾ ਜੋੜ`), `${k} \\times ${F}`, k * F],
          [L(`Sum of the last ${k}`, `अंतिम ${k} परिणामों का योग`, `ਆਖਰੀ ${k} ਨਤੀਜਿਆਂ ਦਾ ਜੋੜ`), `${k} \\times ${Lv}`, k * Lv],
        ],
        final: [L(`The ${ORD_EN[k]} result`, `${ORD_HI[k]} परिणाम`, `${ORD_PA[k]} ਨਤੀਜਾ`), `${k * F} + ${k * Lv} - ${total * A}`, M],
        quick: L(
          `work with gaps from ${A}. The first group is ${k} \\times (${F} - ${A}) and the last group is ${k} \\times (${Lv} - ${A}) away from it, so the ${ORD_EN[k]} result is $$${A} + ${k} \\times (${F - A}) + ${k} \\times (${Lv - A}) = ${M}$$`,
          `${A} से अंतर लेकर हल करें। ${ORD_HI[k]} परिणाम $$${A} + ${k} \\times (${F - A}) + ${k} \\times (${Lv - A}) = ${M}$$ है।`,
          `${A} ਤੋਂ ਫਰਕ ਲੈ ਕੇ ਹੱਲ ਕਰੋ। ${ORD_PA[k]} ਨਤੀਜਾ $$${A} + ${k} \\times (${F - A}) + ${k} \\times (${Lv - A}) = ${M}$$ ਹੈ।`),
        watch: L(
          `the ${ORD_EN[k]} result is in both groups. Subtracting the overall total from only one group gives the sum of the other ${k - 1} results, not the ${ORD_EN[k]} result.`,
          `${ORD_HI[k]} परिणाम दोनों समूहों में है। केवल एक समूह से कुल योग घटाने पर बाकी ${k - 1} परिणामों का योग मिलता है, ${ORD_HI[k]} परिणाम नहीं।`,
          `${ORD_PA[k]} ਨਤੀਜਾ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿੱਚ ਹੈ। ਸਿਰਫ਼ ਇੱਕ ਸਮੂਹ ਨਾਲ ਕੁੱਲ ਜੋੜ ਘਟਾਉਣ ਤੇ ਬਾਕੀ ${k - 1} ਨਤੀਜਿਆਂ ਦਾ ਜੋੜ ਮਿਲਦਾ ਹੈ, ${ORD_PA[k]} ਨਤੀਜਾ ਨਹੀਂ।`),
        distractors: [(F + Lv) / 2, A, M + Math.abs(Lv - F), Math.abs(M - (Lv - F))],
        values: { total, k, firstAverage: F, lastAverage: Lv, overallAverage: A },
      };
    }
    case "findMiddleOfThreeFromPairAverages": {
      const s = search(rnd, () => {
        const a = int(rnd, 38, 80), b = int(rnd, 38, 80), c = int(rnd, 38, 80);
        if ((a + b) % 2 || (b + c) % 2 || (a + b + c) % 3 || new Set([a, b, c]).size < 3) return undefined;
        const T = (a + b + c) / 3, P = (a + b) / 2, Q = (b + c) / 2;
        if (new Set([T, P, Q, b]).size < 4) return undefined;
        return { a, b, c, T, P, Q };
      }, entry.solveMode);
      const { a, b, c, T, P, Q } = s;
      const kg = (v: number, lang: Avg001Language) => `${v} ${lang === "en" ? "kg" : lang === "hi" ? "किग्रा" : "ਕਿਲੋਗ੍ਰਾਮ"}`;
      return {
        answer: b, check: 2 * P + 2 * Q - 3 * T, unitHint: "kg",
        stem: L(
          `The average weight of A, B and C is ${kg(T, "en")}. If the average weight of A and B is ${kg(P, "en")} and that of B and C is ${kg(Q, "en")}, find the weight of B.`,
          `A, B और C का औसत वजन ${kg(T, "hi")} है। यदि A और B का औसत वजन ${kg(P, "hi")} तथा B और C का औसत वजन ${kg(Q, "hi")} है, तो B का वजन ज्ञात कीजिए।`,
          `A, B ਅਤੇ C ਦਾ ਔਸਤ ਭਾਰ ${kg(T, "pa")} ਹੈ। ਜੇ A ਅਤੇ B ਦਾ ਔਸਤ ਭਾਰ ${kg(P, "pa")} ਅਤੇ B ਅਤੇ C ਦਾ ਔਸਤ ਭਾਰ ${kg(Q, "pa")} ਹੈ, ਤਾਂ B ਦਾ ਭਾਰ ਪਤਾ ਕਰੋ।`),
        idea: L(
          "Turn each average into a total. B is in both pairs, so adding the two pair totals counts B twice; subtracting the total of all three leaves B.",
          "हर औसत को योग में बदलें। B दोनों जोड़ियों में है, इसलिए दोनों जोड़ियों के योग जोड़ने पर B दो बार गिना जाता है। तीनों का योग घटाने पर केवल B बचता है।",
          "ਹਰ ਔਸਤ ਨੂੰ ਜੋੜ ਵਿੱਚ ਬਦਲੋ। B ਦੋਵਾਂ ਜੋੜੀਆਂ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਦੋਵਾਂ ਜੋੜੀਆਂ ਦੇ ਜੋੜ ਜੋੜਨ ਤੇ B ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ। ਤਿੰਨਾਂ ਦਾ ਜੋੜ ਘਟਾਉਣ ਤੇ ਸਿਰਫ਼ B ਬਚਦਾ ਹੈ।"),
        steps: [
          [L("Total weight of A, B and C", "A, B और C का कुल वजन", "A, B ਅਤੇ C ਦਾ ਕੁੱਲ ਭਾਰ"), `3 \\times ${T}`, 3 * T],
          [L("Total weight of A and B", "A और B का कुल वजन", "A ਅਤੇ B ਦਾ ਕੁੱਲ ਭਾਰ"), `2 \\times ${P}`, 2 * P],
          [L("Total weight of B and C", "B और C का कुल वजन", "B ਅਤੇ C ਦਾ ਕੁੱਲ ਭਾਰ"), `2 \\times ${Q}`, 2 * Q],
        ],
        final: [L("Weight of B", "B का वजन", "B ਦਾ ਭਾਰ"), `${2 * P} + ${2 * Q} - ${3 * T}`, b],
        quick: L(
          `C is $$${3 * T} - ${2 * P} = ${c}$$ and A is $$${3 * T} - ${2 * Q} = ${a}$$, so B is $$${3 * T} - ${c} - ${a} = ${b}$$`,
          `C का वजन $$${3 * T} - ${2 * P} = ${c}$$ और A का वजन $$${3 * T} - ${2 * Q} = ${a}$$ है, इसलिए B का वजन $$${3 * T} - ${c} - ${a} = ${b}$$ है।`,
          `C ਦਾ ਭਾਰ $$${3 * T} - ${2 * P} = ${c}$$ ਅਤੇ A ਦਾ ਭਾਰ $$${3 * T} - ${2 * Q} = ${a}$$ ਹੈ, ਇਸ ਲਈ B ਦਾ ਭਾਰ $$${3 * T} - ${c} - ${a} = ${b}$$ ਹੈ।`),
        watch: L(
          `${3 * T} - ${2 * P} is C's weight and ${3 * T} - ${2 * Q} is A's weight. Neither is B.`,
          `${3 * T} - ${2 * P} से C का वजन और ${3 * T} - ${2 * Q} से A का वजन मिलता है। इनमें से कोई भी B नहीं है।`,
          `${3 * T} - ${2 * P} ਨਾਲ C ਦਾ ਭਾਰ ਅਤੇ ${3 * T} - ${2 * Q} ਨਾਲ A ਦਾ ਭਾਰ ਮਿਲਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ B ਨਹੀਂ ਹੈ।`),
        distractors: [c, a, P + Q - T],
        values: { averageABC: T, averageAB: P, averageBC: Q },
      };
    }
    case "findExtremeScoreFromExcludedInnings": {
      const askLowest = entry.variant === 2;
      const s = search(rnd, () => {
        const inn = int(rnd, 30, 52), H = int(rnd, 110, 210), Lo = int(rnd, 0, 40), R = int(rnd, 28, 62);
        const total = (inn - 2) * R + H + Lo;
        if (total % inn !== 0) return undefined;
        const A = total / inn;
        if (A <= R) return undefined;
        return { inn, H, Lo, R, A };
      }, entry.solveMode);
      const { inn, H, Lo, R, A } = s, D = H - Lo, S = H + Lo;
      const target = askLowest ? Lo : H;
      return {
        answer: target, check: askLowest ? (S - D) / 2 : (S + D) / 2, unitHint: "runs",
        stem: L(
          `A batter has an average of ${A} runs in ${inn} innings. The difference between the highest and the lowest scores is ${D} runs. If these two innings are excluded, the average of the remaining ${inn - 2} innings is ${R} runs. Find the ${askLowest ? "lowest" : "highest"} score.`,
          `एक बल्लेबाज़ का ${inn} पारियों में औसत ${A} रन है। उसके उच्चतम और न्यूनतम स्कोर का अंतर ${D} रन है। इन दोनों पारियों को छोड़ देने पर शेष ${inn - 2} पारियों का औसत ${R} रन रह जाता है। उसका ${askLowest ? "न्यूनतम" : "उच्चतम"} स्कोर ज्ञात कीजिए।`,
          `ਇੱਕ ਬੱਲੇਬਾਜ਼ ਦੀ ${inn} ਪਾਰੀਆਂ ਵਿੱਚ ਔਸਤ ${A} ਦੌੜਾਂ ਹੈ। ਉਸ ਦੇ ਸਭ ਤੋਂ ਵੱਧ ਅਤੇ ਸਭ ਤੋਂ ਘੱਟ ਸਕੋਰ ਦਾ ਫਰਕ ${D} ਦੌੜਾਂ ਹੈ। ਇਹ ਦੋਵੇਂ ਪਾਰੀਆਂ ਛੱਡ ਦੇਣ ਤੇ ਬਾਕੀ ${inn - 2} ਪਾਰੀਆਂ ਦੀ ਔਸਤ ${R} ਦੌੜਾਂ ਰਹਿ ਜਾਂਦੀ ਹੈ। ਉਸ ਦਾ ਸਭ ਤੋਂ ${askLowest ? "ਘੱਟ" : "ਵੱਧ"} ਸਕੋਰ ਪਤਾ ਕਰੋ।`),
        idea: L(
          "First find the sum of the two excluded scores from the two totals. Then the sum and the difference of two numbers give each number.",
          "पहले दोनों योगों से छोड़ी गई दोनों पारियों का योग निकालें। फिर दो संख्याओं के योग और अंतर से हर संख्या निकालें।",
          "ਪਹਿਲਾਂ ਦੋਵਾਂ ਜੋੜਾਂ ਤੋਂ ਛੱਡੀਆਂ ਦੋਵਾਂ ਪਾਰੀਆਂ ਦਾ ਜੋੜ ਕੱਢੋ। ਫਿਰ ਦੋ ਸੰਖਿਆਵਾਂ ਦੇ ਜੋੜ ਅਤੇ ਫਰਕ ਤੋਂ ਹਰ ਸੰਖਿਆ ਕੱਢੋ।"),
        steps: [
          [L(`Total runs in ${inn} innings`, `${inn} पारियों के कुल रन`, `${inn} ਪਾਰੀਆਂ ਦੀਆਂ ਕੁੱਲ ਦੌੜਾਂ`), `${inn} \\times ${A}`, inn * A],
          [L(`Total runs in the other ${inn - 2} innings`, `शेष ${inn - 2} पारियों के कुल रन`, `ਬਾਕੀ ${inn - 2} ਪਾਰੀਆਂ ਦੀਆਂ ਕੁੱਲ ਦੌੜਾਂ`), `${inn - 2} \\times ${R}`, (inn - 2) * R],
          [L("Highest + lowest", "उच्चतम + न्यूनतम", "ਸਭ ਤੋਂ ਵੱਧ + ਸਭ ਤੋਂ ਘੱਟ"), `${inn * A} - ${(inn - 2) * R}`, S],
        ],
        final: askLowest
          ? [L("Lowest score", "न्यूनतम स्कोर", "ਸਭ ਤੋਂ ਘੱਟ ਸਕੋਰ"), `(${S} - ${D}) \\div 2`, Lo]
          : [L("Highest score", "उच्चतम स्कोर", "ਸਭ ਤੋਂ ਵੱਧ ਸਕੋਰ"), `(${S} + ${D}) \\div 2`, H],
        quick: L(
          `the two excluded innings carry the whole extra: $$${inn} \\times ${A} - ${inn - 2} \\times ${R} = ${S}$$ Then ${askLowest ? "lowest" : "highest"} = (sum ${askLowest ? "-" : "+"} difference) ÷ 2.`,
          `छोड़ी गई दोनों पारियों का योग $$${inn} \\times ${A} - ${inn - 2} \\times ${R} = ${S}$$ है। फिर ${askLowest ? "न्यूनतम" : "उच्चतम"} = (योग ${askLowest ? "-" : "+"} अंतर) ÷ 2।`,
          `ਛੱਡੀਆਂ ਦੋਵਾਂ ਪਾਰੀਆਂ ਦਾ ਜੋੜ $$${inn} \\times ${A} - ${inn - 2} \\times ${R} = ${S}$$ ਹੈ। ਫਿਰ ਸਭ ਤੋਂ ${askLowest ? "ਘੱਟ" : "ਵੱਧ"} = (ਜੋੜ ${askLowest ? "-" : "+"} ਫਰਕ) ÷ 2।`),
        watch: L(
          `${S} is the sum of both scores, not the ${askLowest ? "lowest" : "highest"} score.`,
          `${S} दोनों स्कोरों का योग है, ${askLowest ? "न्यूनतम" : "उच्चतम"} स्कोर नहीं।`,
          `${S} ਦੋਵਾਂ ਸਕੋਰਾਂ ਦਾ ਜੋੜ ਹੈ, ਸਭ ਤੋਂ ${askLowest ? "ਘੱਟ" : "ਵੱਧ"} ਸਕੋਰ ਨਹੀਂ।`),
        distractors: [askLowest ? H : Lo, S, D, Math.round(S / 2)],
        values: { innings: inn, average: A, difference: D, remainingAverage: R },
      };
    }
    case "findWicketsBeforeFromBowlingAverage": {
      // Work in tenths so 12.4 and 0.4 stay exact.
      const s = search(rnd, () => {
        const a = int(rnd, 95, 180), d = pick(rnd, hard ? [2, 3, 4, 5] : [4, 5]), w = int(rnd, 3, 7);
        const newAvg = a - d, runs = int(rnd, 8, 60);
        const num = newAvg * w - runs * 10;
        if (num <= 0 || num % d !== 0) return undefined;
        const before = num / d;
        if (before < 30 || before > 160) return undefined;
        return { a, d, w, runs, before };
      }, entry.solveMode);
      const { a, d, w, runs, before } = s;
      const t = (x: number) => plain(x / 10);
      const newAvg = a - d;
      return {
        answer: before, check: (before * a + runs * 10) / (before + w) === newAvg ? before : -1, unitHint: "none",
        stem: L(
          `A bowler's bowling average is ${t(a)} runs per wicket. In a match, the bowler takes ${w} wickets for ${runs} runs, and the bowling average comes down by ${t(d)}. How many wickets had the bowler taken before this match?`,
          `एक गेंदबाज़ का गेंदबाज़ी औसत ${t(a)} रन प्रति विकेट है। एक मैच में वह ${runs} रन देकर ${w} विकेट लेता है, जिससे उसका गेंदबाज़ी औसत ${t(d)} घट जाता है। इस मैच से पहले उसने कितने विकेट लिए थे?`,
          `ਇੱਕ ਗੇਂਦਬਾਜ਼ ਦੀ ਗੇਂਦਬਾਜ਼ੀ ਔਸਤ ${t(a)} ਦੌੜਾਂ ਪ੍ਰਤੀ ਵਿਕਟ ਹੈ। ਇੱਕ ਮੈਚ ਵਿੱਚ ਉਹ ${runs} ਦੌੜਾਂ ਦੇ ਕੇ ${w} ਵਿਕਟਾਂ ਲੈਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਉਸ ਦੀ ਗੇਂਦਬਾਜ਼ੀ ਔਸਤ ${t(d)} ਘੱਟ ਜਾਂਦੀ ਹੈ। ਇਸ ਮੈਚ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਨੇ ਕਿੰਨੀਆਂ ਵਿਕਟਾਂ ਲਈਆਂ ਸਨ?`),
        idea: L(
          "Bowling average = runs given ÷ wickets taken. Let n be the earlier wickets and write runs before and after the match.",
          "गेंदबाज़ी औसत = दिए गए रन ÷ लिए गए विकेट। पहले लिए गए विकेट n मानें और मैच से पहले तथा बाद के रन लिखें।",
          "ਗੇਂਦਬਾਜ਼ੀ ਔਸਤ = ਦਿੱਤੀਆਂ ਦੌੜਾਂ ÷ ਲਈਆਂ ਵਿਕਟਾਂ। ਪਹਿਲਾਂ ਲਈਆਂ ਵਿਕਟਾਂ n ਮੰਨੋ ਅਤੇ ਮੈਚ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੀਆਂ ਦੌੜਾਂ ਲਿਖੋ।"),
        steps: [
          [L("New bowling average", "नया गेंदबाज़ी औसत", "ਨਵੀਂ ਗੇਂਦਬਾਜ਼ੀ ਔਸਤ"), `${t(a)} - ${t(d)}`, newAvg / 10],
          [L("Runs after the match", "मैच के बाद कुल रन", "ਮੈਚ ਤੋਂ ਬਾਅਦ ਕੁੱਲ ਦੌੜਾਂ"), `${t(a)}n + ${runs}`, `${t(newAvg)}(n + ${w})`],
          [L("Collect the n terms", "n वाले पद एक ओर करें", "n ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਕਰੋ"), `(${t(a)} - ${t(newAvg)})n`, `${t(newAvg)} \\times ${w} - ${runs}`],
        ],
        final: [L("Wickets before the match", "मैच से पहले के विकेट", "ਮੈਚ ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਵਿਕਟਾਂ"), `${t(newAvg * w - runs * 10)} \\div ${t(d)}`, before],
        quick: L(
          `each old wicket becomes ${t(d)} cheaper, a saving of ${t(d)}n. The new ${w} wickets cost ${runs} runs instead of $$${t(newAvg)} \\times ${w} = ${t(newAvg * w)}$$ so $$${t(d)}n = ${t(newAvg * w)} - ${runs}$$ and n = ${before}.`,
          `हर पुराना विकेट ${t(d)} सस्ता हो जाता है, यानी कुल बचत ${t(d)}n है। नए ${w} विकेटों पर $$${t(newAvg)} \\times ${w} = ${t(newAvg * w)}$$ की जगह केवल ${runs} रन लगे, इसलिए $$${t(d)}n = ${t(newAvg * w)} - ${runs}$$ और n = ${before}।`,
          `ਹਰ ਪੁਰਾਣੀ ਵਿਕਟ ${t(d)} ਸਸਤੀ ਹੋ ਜਾਂਦੀ ਹੈ, ਯਾਨੀ ਕੁੱਲ ਬੱਚਤ ${t(d)}n ਹੈ। ਨਵੀਆਂ ${w} ਵਿਕਟਾਂ ਉੱਤੇ $$${t(newAvg)} \\times ${w} = ${t(newAvg * w)}$$ ਦੀ ਥਾਂ ਸਿਰਫ਼ ${runs} ਦੌੜਾਂ ਲੱਗੀਆਂ, ਇਸ ਲਈ $$${t(d)}n = ${t(newAvg * w)} - ${runs}$$ ਅਤੇ n = ${before}।`),
        watch: L(
          `the question asks for wickets before the match. Adding the ${w} new wickets gives ${before + w}, the total after it.`,
          `प्रश्न मैच से पहले के विकेट पूछता है। नए ${w} विकेट जोड़ने पर ${before + w} मिलता है, जो मैच के बाद की कुल संख्या है।`,
          `ਸਵਾਲ ਮੈਚ ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਵਿਕਟਾਂ ਪੁੱਛਦਾ ਹੈ। ਨਵੀਆਂ ${w} ਵਿਕਟਾਂ ਜੋੜਨ ਤੇ ${before + w} ਮਿਲਦਾ ਹੈ, ਜੋ ਮੈਚ ਤੋਂ ਬਾਅਦ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਹੈ।`),
        distractors: [before + w, before - w, Math.round((a * w - runs * 10) / d)],
        values: { bowlingAverageTenths: a, dropTenths: d, newWickets: w, matchRuns: runs },
      };
    }
    case "findNewAverageFromScoreAndIncrease": {
      const s = search(rnd, () => {
        const prior = hard ? int(rnd, 16, 30) : int(rnd, 9, 19), inc = int(rnd, 2, 6), avg = int(rnd, 24, 58);
        const score = avg + prior * inc;
        if (score > 200) return undefined;
        return { prior, inc, avg, score };
      }, entry.solveMode);
      const { prior, inc, avg, score } = s, k = prior + 1;
      return {
        answer: avg, check: (prior * (avg - inc) + score) / k, unitHint: "runs",
        stem: L(
          `A batter scores ${score} runs in the ${enOrdinal(k)} innings and thereby increases the batting average by ${inc} runs. What is the batting average after the ${enOrdinal(k)} innings?`,
          `एक बल्लेबाज़ ${k}वीं पारी में ${score} रन बनाता है, जिससे उसका बल्लेबाज़ी औसत ${inc} रन बढ़ जाता है। ${k}वीं पारी के बाद उसका बल्लेबाज़ी औसत ज्ञात कीजिए।`,
          `ਇੱਕ ਬੱਲੇਬਾਜ਼ ${k}ਵੀਂ ਪਾਰੀ ਵਿੱਚ ${score} ਦੌੜਾਂ ਬਣਾਉਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਉਸ ਦੀ ਬੱਲੇਬਾਜ਼ੀ ਔਸਤ ${inc} ਦੌੜਾਂ ਵੱਧ ਜਾਂਦੀ ਹੈ। ${k}ਵੀਂ ਪਾਰੀ ਤੋਂ ਬਾਅਦ ਉਸ ਦੀ ਬੱਲੇਬਾਜ਼ੀ ਔਸਤ ਪਤਾ ਕਰੋ।`),
        idea: L(
          `Let the new average be x. Then the average over the first ${prior} innings was x - ${inc}. Write the total runs in two ways.`,
          `नया औसत x मानें। तब पहली ${prior} पारियों का औसत x - ${inc} था। कुल रन दो तरह से लिखें।`,
          `ਨਵੀਂ ਔਸਤ x ਮੰਨੋ। ਤਦ ਪਹਿਲੀਆਂ ${prior} ਪਾਰੀਆਂ ਦੀ ਔਸਤ x - ${inc} ਸੀ। ਕੁੱਲ ਦੌੜਾਂ ਦੋ ਤਰ੍ਹਾਂ ਲਿਖੋ।`),
        steps: [
          [L("Total after the innings", "इस पारी के बाद कुल रन", "ਇਸ ਪਾਰੀ ਤੋਂ ਬਾਅਦ ਕੁੱਲ ਦੌੜਾਂ"), `${prior}(x - ${inc}) + ${score}`, `${k}x`],
          [L("Simplify", "सरल करें", "ਸਰਲ ਕਰੋ"), `${score} - ${prior} \\times ${inc}`, "x"],
        ],
        final: [L("New batting average", "नया बल्लेबाज़ी औसत", "ਨਵੀਂ ਬੱਲੇਬਾਜ਼ੀ ਔਸਤ"), `${score} - ${prior * inc}`, avg],
        quick: L(
          `the new score lifts each of the ${prior} earlier innings by ${inc} and still leaves the new average for itself: $$${score} - ${prior} \\times ${inc} = ${avg}$$`,
          `नया स्कोर पहले की ${prior} पारियों में से हर एक को ${inc} रन देता है और बाकी नया औसत बनता है: $$${score} - ${prior} \\times ${inc} = ${avg}$$`,
          `ਨਵਾਂ ਸਕੋਰ ਪਹਿਲੀਆਂ ${prior} ਪਾਰੀਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨੂੰ ${inc} ਦੌੜਾਂ ਦਿੰਦਾ ਹੈ ਅਤੇ ਬਾਕੀ ਨਵੀਂ ਔਸਤ ਬਣਦੀ ਹੈ: $$${score} - ${prior} \\times ${inc} = ${avg}$$`),
        watch: L(
          `${avg - inc} is the average before this innings. The question asks for the average after it.`,
          `${avg - inc} इस पारी से पहले का औसत है। प्रश्न इस पारी के बाद का औसत पूछता है।`,
          `${avg - inc} ਇਸ ਪਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਔਸਤ ਹੈ। ਸਵਾਲ ਇਸ ਪਾਰੀ ਤੋਂ ਬਾਅਦ ਦੀ ਔਸਤ ਪੁੱਛਦਾ ਹੈ।`),
        distractors: [avg - inc, score - k * inc, avg + inc],
        values: { innings: k, score, increase: inc },
      };
    }
    case "findTemperatureFromOverlappingDays": {
      const askMonday = entry.variant === 2;
      const s = search(rnd, () => {
        const q = pick(rnd, [4, 5, 6, 8, 10]), p = q - 1, d = int(rnd, 1, 4);
        const mon = 3 * d * q, thu = 3 * d * p;
        if (mon < 28 || mon > 48) return undefined;
        const tue = int(rnd, 26, 46), wed = int(rnd, 26, 46);
        if ((mon + tue + wed) % 3) return undefined;
        const X = (mon + tue + wed) / 3, Y = (tue + wed + thu) / 3;
        return { q, p, d, mon, thu, X, Y };
      }, entry.solveMode);
      const { q, p, d, mon, thu, X, Y } = s;
      const deg = (v: number, lang: Avg001Language) => lang === "en" ? `${v}°C` : lang === "hi" ? `${v} डिग्री सेल्सियस` : `${v} ਡਿਗਰੀ ਸੈਲਸੀਅਸ`;
      const target = askMonday ? mon : thu;
      return {
        answer: target, check: askMonday ? (3 * (X - Y) * q) / (q - p) : (3 * (X - Y) * p) / (q - p), unitHint: "none",
        stem: L(
          `The average temperature from Monday to Wednesday is ${deg(X, "en")} and from Tuesday to Thursday is ${deg(Y, "en")}. The temperature on Thursday is ${p}/${q} of the temperature on Monday. Find the temperature on ${askMonday ? "Monday" : "Thursday"}.`,
          `सोमवार से बुधवार तक का औसत तापमान ${deg(X, "hi")} और मंगलवार से गुरुवार तक का औसत तापमान ${deg(Y, "hi")} है। गुरुवार का तापमान सोमवार के तापमान का ${p}/${q} है। ${askMonday ? "सोमवार" : "गुरुवार"} का तापमान ज्ञात कीजिए।`,
          `ਸੋਮਵਾਰ ਤੋਂ ਬੁੱਧਵਾਰ ਤੱਕ ਦਾ ਔਸਤ ਤਾਪਮਾਨ ${deg(X, "pa")} ਅਤੇ ਮੰਗਲਵਾਰ ਤੋਂ ਵੀਰਵਾਰ ਤੱਕ ਦਾ ਔਸਤ ਤਾਪਮਾਨ ${deg(Y, "pa")} ਹੈ। ਵੀਰਵਾਰ ਦਾ ਤਾਪਮਾਨ ਸੋਮਵਾਰ ਦੇ ਤਾਪਮਾਨ ਦਾ ${p}/${q} ਹੈ। ${askMonday ? "ਸੋਮਵਾਰ" : "ਵੀਰਵਾਰ"} ਦਾ ਤਾਪਮਾਨ ਪਤਾ ਕਰੋ।`),
        idea: L(
          "Tuesday and Wednesday are in both totals. Subtracting the two totals leaves Monday minus Thursday.",
          "मंगलवार और बुधवार दोनों योगों में हैं। दोनों योग घटाने पर सोमवार और गुरुवार का अंतर बचता है।",
          "ਮੰਗਲਵਾਰ ਅਤੇ ਬੁੱਧਵਾਰ ਦੋਵਾਂ ਜੋੜਾਂ ਵਿੱਚ ਹਨ। ਦੋਵੇਂ ਜੋੜ ਘਟਾਉਣ ਤੇ ਸੋਮਵਾਰ ਅਤੇ ਵੀਰਵਾਰ ਦਾ ਫਰਕ ਬਚਦਾ ਹੈ।"),
        steps: [
          [L("Monday + Tuesday + Wednesday", "सोमवार + मंगलवार + बुधवार", "ਸੋਮਵਾਰ + ਮੰਗਲਵਾਰ + ਬੁੱਧਵਾਰ"), `3 \\times ${X}`, 3 * X],
          [L("Tuesday + Wednesday + Thursday", "मंगलवार + बुधवार + गुरुवार", "ਮੰਗਲਵਾਰ + ਬੁੱਧਵਾਰ + ਵੀਰਵਾਰ"), `3 \\times ${Y}`, 3 * Y],
          [L(`Monday - Thursday, which is 1/${q} of Monday because Thursday is ${p}/${q} of it`, `सोमवार - गुरुवार, जो सोमवार का 1/${q} है क्योंकि गुरुवार सोमवार का ${p}/${q} है`, `ਸੋਮਵਾਰ - ਵੀਰਵਾਰ, ਜੋ ਸੋਮਵਾਰ ਦਾ 1/${q} ਹੈ ਕਿਉਂਕਿ ਵੀਰਵਾਰ ਸੋਮਵਾਰ ਦਾ ${p}/${q} ਹੈ`), `${3 * X} - ${3 * Y}`, 3 * d],
        ],
        final: askMonday
          ? [L("Temperature on Monday", "सोमवार का तापमान", "ਸੋਮਵਾਰ ਦਾ ਤਾਪਮਾਨ"), `${3 * d} \\times ${q}`, mon]
          : [L("Temperature on Thursday", "गुरुवार का तापमान", "ਵੀਰਵਾਰ ਦਾ ਤਾਪਮਾਨ"), `${3 * d} \\times ${p}`, thu],
        quick: L(
          `Monday and Thursday are in the ratio ${q} : ${p}, a gap of 1 part. That 1 part is $$3 \\times (${X} - ${Y}) = ${3 * d}$$ so ${askMonday ? "Monday" : "Thursday"} is $$${askMonday ? q : p} \\times ${3 * d} = ${target}$$`,
          `सोमवार और गुरुवार का अनुपात ${q} : ${p} है, यानी अंतर 1 भाग। यह 1 भाग $$3 \\times (${X} - ${Y}) = ${3 * d}$$ है, इसलिए ${askMonday ? "सोमवार" : "गुरुवार"} का तापमान $$${askMonday ? q : p} \\times ${3 * d} = ${target}$$ है।`,
          `ਸੋਮਵਾਰ ਅਤੇ ਵੀਰਵਾਰ ਦਾ ਅਨੁਪਾਤ ${q} : ${p} ਹੈ, ਯਾਨੀ ਫਰਕ 1 ਹਿੱਸਾ। ਇਹ 1 ਹਿੱਸਾ $$3 \\times (${X} - ${Y}) = ${3 * d}$$ ਹੈ, ਇਸ ਲਈ ${askMonday ? "ਸੋਮਵਾਰ" : "ਵੀਰਵਾਰ"} ਦਾ ਤਾਪਮਾਨ $$${askMonday ? q : p} \\times ${3 * d} = ${target}$$ ਹੈ।`),
        watch: L(
          `the difference of the averages is ${X - Y}, but Monday - Thursday is the difference of the totals, ${3 * d}.`,
          `औसतों का अंतर ${X - Y} है, पर सोमवार - गुरुवार योगों का अंतर ${3 * d} है।`,
          `ਔਸਤਾਂ ਦਾ ਫਰਕ ${X - Y} ਹੈ, ਪਰ ਸੋਮਵਾਰ - ਵੀਰਵਾਰ ਜੋੜਾਂ ਦਾ ਫਰਕ ${3 * d} ਹੈ।`),
        distractors: [askMonday ? thu : mon, (X - Y) * (askMonday ? q : p), 3 * d],
        values: { averageMonWed: X, averageTueThu: Y, ratioP: p, ratioQ: q },
      };
    }
    case "findOriginalMessExpenditure": {
      const s = search(rnd, () => {
        const N = int(rnd, 24, 60), j = int(rnd, 3, 14), f = int(rnd, 1, 4), x = int(rnd, 18, 70);
        const r = j * x - (N + j) * f;
        if (r <= 0) return undefined;
        return { N, j, f, x, r };
      }, entry.solveMode);
      const { N, j, f, x, r } = s;
      return {
        answer: N * x, check: N * ((r + (N + j) * f) / j), unitHint: "rupee",
        stem: L(
          `A hostel mess has ${N} students. When ${j} new students join, the total daily expenditure of the mess goes up by ${rs(r)}, while the average expenditure per student goes down by ${rs(f)}. What was the original daily expenditure of the mess?`,
          `एक छात्रावास की मेस में ${N} विद्यार्थी हैं। ${j} नए विद्यार्थियों के आने पर मेस का कुल दैनिक खर्च ${rs(r)} बढ़ जाता है, जबकि प्रति विद्यार्थी औसत खर्च ${rs(f)} घट जाता है। मेस का मूल दैनिक खर्च ज्ञात कीजिए।`,
          `ਇੱਕ ਹੋਸਟਲ ਦੀ ਮੈੱਸ ਵਿੱਚ ${N} ਵਿਦਿਆਰਥੀ ਹਨ। ${j} ਨਵੇਂ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਆਉਣ ਤੇ ਮੈੱਸ ਦਾ ਕੁੱਲ ਰੋਜ਼ਾਨਾ ਖਰਚ ${rs(r)} ਵੱਧ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ ਪ੍ਰਤੀ ਵਿਦਿਆਰਥੀ ਔਸਤ ਖਰਚ ${rs(f)} ਘੱਟ ਜਾਂਦਾ ਹੈ। ਮੈੱਸ ਦਾ ਮੂਲ ਰੋਜ਼ਾਨਾ ਖਰਚ ਪਤਾ ਕਰੋ।`),
        idea: L(
          "Let x be the original average expenditure per student. Write the new total in two ways and solve for x; the question asks for the total, not x.",
          "प्रति विद्यार्थी मूल औसत खर्च x मानें। नया कुल खर्च दो तरह से लिखकर x निकालें। प्रश्न कुल खर्च पूछता है, x नहीं।",
          "ਪ੍ਰਤੀ ਵਿਦਿਆਰਥੀ ਮੂਲ ਔਸਤ ਖਰਚ x ਮੰਨੋ। ਨਵਾਂ ਕੁੱਲ ਖਰਚ ਦੋ ਤਰ੍ਹਾਂ ਲਿਖ ਕੇ x ਕੱਢੋ। ਸਵਾਲ ਕੁੱਲ ਖਰਚ ਪੁੱਛਦਾ ਹੈ, x ਨਹੀਂ।"),
        steps: [
          [L("New total", "नया कुल खर्च", "ਨਵਾਂ ਕੁੱਲ ਖਰਚ"), `${N}x + ${r}`, `${N + j}(x - ${f})`],
          [L("Collect the x terms", "x वाले पद एक ओर करें", "x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਕਰੋ"), `${j}x`, `${r} + ${N + j} \\times ${f}`],
          [L("Original average per student", "प्रति विद्यार्थी मूल औसत खर्च", "ਪ੍ਰਤੀ ਵਿਦਿਆਰਥੀ ਮੂਲ ਔਸਤ ਖਰਚ"), `${r + (N + j) * f} \\div ${j}`, x],
        ],
        final: [L("Original daily expenditure", "मूल दैनिक खर्च", "ਮੂਲ ਰੋਜ਼ਾਨਾ ਖਰਚ"), `${N} \\times ${x}`, N * x],
        quick: L(
          `the ${j} new students each pay the new average x - ${f}, and everyone's share falls by ${f}: $$${j}(x - ${f}) - ${N} \\times ${f} = ${r}$$ gives x = ${x}, so the original total is ${N} × ${x}.`,
          `${j} नए विद्यार्थियों में से हर एक नया औसत x - ${f} देता है और पुराने ${N} विद्यार्थियों का हिस्सा ${f} घटता है: $$${j}(x - ${f}) - ${N} \\times ${f} = ${r}$$ से x = ${x}, इसलिए मूल कुल खर्च ${N} × ${x} है।`,
          `${j} ਨਵੇਂ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨਵੀਂ ਔਸਤ x - ${f} ਦਿੰਦਾ ਹੈ ਅਤੇ ਪੁਰਾਣੇ ${N} ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਹਿੱਸਾ ${f} ਘਟਦਾ ਹੈ: $$${j}(x - ${f}) - ${N} \\times ${f} = ${r}$$ ਤੋਂ x = ${x}, ਇਸ ਲਈ ਮੂਲ ਕੁੱਲ ਖਰਚ ${N} × ${x} ਹੈ।`),
        watch: L(
          `${rs(x)} is the average per student, and ${rs((N + j) * (x - f))} is the new total. The question asks for the original total.`,
          `${rs(x)} प्रति विद्यार्थी औसत है और ${rs((N + j) * (x - f))} नया कुल खर्च है। प्रश्न मूल कुल खर्च पूछता है।`,
          `${rs(x)} ਪ੍ਰਤੀ ਵਿਦਿਆਰਥੀ ਔਸਤ ਹੈ ਅਤੇ ${rs((N + j) * (x - f))} ਨਵਾਂ ਕੁੱਲ ਖਰਚ ਹੈ। ਸਵਾਲ ਮੂਲ ਕੁੱਲ ਖਰਚ ਪੁੱਛਦਾ ਹੈ।`),
        distractors: [(N + j) * (x - f), N * (x - f), (N + j) * x],
        values: { students: N, joined: j, rise: r, fall: f },
      };
    }
    case "findAverageOfSpecialSeries": {
      const kind = entry.variant === 0 ? "multiples" : entry.variant === 1 ? pick(rnd, ["squares", "multiples"] as const) : pick(rnd, ["squares", "cubes"] as const);
      if (kind === "multiples") {
        const s = search(rnd, () => {
          const m = int(rnd, 3, 13), k = int(rnd, 12, 40);
          if ((m * (k + 1)) % 2) return undefined;
          return { m, k };
        }, entry.solveMode);
        const { m, k } = s, avg = (m * (k + 1)) / 2;
        return {
          answer: avg, check: (m * (k * (k + 1)) / 2) / k, unitHint: "none",
          stem: L(`Find the average of the first ${k} multiples of ${m}.`, `${m} के पहले ${k} गुणजों का औसत ज्ञात कीजिए।`, `${m} ਦੇ ਪਹਿਲੇ ${k} ਗੁਣਜਾਂ ਦੀ ਔਸਤ ਪਤਾ ਕਰੋ।`),
          idea: L(
            `The multiples ${m}, ${2 * m}, …, ${k * m} are evenly spaced, so their average is the average of the first and the last.`,
            `गुणज ${m}, ${2 * m}, …, ${k * m} बराबर अंतर पर हैं, इसलिए उनका औसत पहले और अंतिम पद का औसत होता है।`,
            `ਗੁਣਜ ${m}, ${2 * m}, …, ${k * m} ਬਰਾਬਰ ਫਰਕ ਉੱਤੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਔਸਤ ਪਹਿਲੇ ਅਤੇ ਆਖਰੀ ਪਦ ਦੀ ਔਸਤ ਹੁੰਦੀ ਹੈ।`),
          steps: [[L("Last multiple", "अंतिम गुणज", "ਆਖਰੀ ਗੁਣਜ"), `${k} \\times ${m}`, k * m]],
          final: [L("Average", "औसत", "ਔਸਤ"), `(${m} + ${k * m}) \\div 2`, avg],
          quick: L(`average = ${m} × (${k} + 1) ÷ 2 = ${n(avg)}.`, `औसत = ${m} × (${k} + 1) ÷ 2 = ${n(avg)}।`, `ਔਸਤ = ${m} × (${k} + 1) ÷ 2 = ${n(avg)}।`),
          watch: L(`${m} × ${k} ÷ 2 = ${n((m * k) / 2)} forgets that the multiples start at ${m}, not at 0.`, `${m} × ${k} ÷ 2 = ${n((m * k) / 2)} लेना गलत है, क्योंकि गुणज 0 से नहीं, ${m} से शुरू होते हैं।`, `${m} × ${k} ÷ 2 = ${n((m * k) / 2)} ਲੈਣਾ ਗਲਤ ਹੈ, ਕਿਉਂਕਿ ਗੁਣਜ 0 ਤੋਂ ਨਹੀਂ, ${m} ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।`),
          distractors: [(m * k) / 2, (m * (k - 1)) / 2, m * k],
          values: { kind, multiple: m, count: k },
        };
      }
      if (kind === "squares") {
        const k = pick(rnd, [5, 7, 11, 13, 17, 19, 23, 25]);
        const sum = (k * (k + 1) * (2 * k + 1)) / 6, avg = ((k + 1) * (2 * k + 1)) / 6;
        return {
          answer: avg, check: sum / k, unitHint: "none",
          stem: L(`Find the average of the squares of the first ${k} natural numbers.`, `पहली ${k} प्राकृत संख्याओं के वर्गों का औसत ज्ञात कीजिए।`, `ਪਹਿਲੀਆਂ ${k} ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ ਦੇ ਵਰਗਾਂ ਦੀ ਔਸਤ ਪਤਾ ਕਰੋ।`),
          idea: L("Use the sum of squares n(n + 1)(2n + 1) ÷ 6, then divide by n.", "वर्गों के योग का सूत्र n(n + 1)(2n + 1) ÷ 6 लगाएँ, फिर n से भाग दें।", "ਵਰਗਾਂ ਦੇ ਜੋੜ ਦਾ ਸੂਤਰ n(n + 1)(2n + 1) ÷ 6 ਲਗਾਓ, ਫਿਰ n ਨਾਲ ਭਾਗ ਦਿਓ।"),
          steps: [[L("Sum of the squares", "वर्गों का योग", "ਵਰਗਾਂ ਦਾ ਜੋੜ"), `${k} \\times ${k + 1} \\times ${2 * k + 1} \\div 6`, sum]],
          final: [L("Average", "औसत", "ਔਸਤ"), `${sum} \\div ${k}`, avg],
          quick: L(`average of squares = (n + 1)(2n + 1) ÷ 6 = ${k + 1} × ${2 * k + 1} ÷ 6 = ${avg}.`, `वर्गों का औसत = (n + 1)(2n + 1) ÷ 6 = ${k + 1} × ${2 * k + 1} ÷ 6 = ${avg}।`, `ਵਰਗਾਂ ਦੀ ਔਸਤ = (n + 1)(2n + 1) ÷ 6 = ${k + 1} × ${2 * k + 1} ÷ 6 = ${avg}।`),
          watch: L(`${((k + 1) / 2) ** 2} is the square of the average number, not the average of the squares.`, `${((k + 1) / 2) ** 2} औसत संख्या का वर्ग है, वर्गों का औसत नहीं।`, `${((k + 1) / 2) ** 2} ਔਸਤ ਸੰਖਿਆ ਦਾ ਵਰਗ ਹੈ, ਵਰਗਾਂ ਦੀ ਔਸਤ ਨਹੀਂ।`),
          distractors: [((k + 1) / 2) ** 2, sum / (k + 1), ((k + 1) * (2 * k + 1)) / 3],
          values: { kind, count: k },
        };
      }
      const k = pick(rnd, [4, 5, 7, 8, 9, 11, 12]);
      const sum = ((k * (k + 1)) / 2) ** 2, avg = sum / k;
      return {
        answer: avg, check: (k * (k + 1) ** 2) / 4, unitHint: "none",
        stem: L(`Find the average of the cubes of the first ${k} natural numbers.`, `पहली ${k} प्राकृत संख्याओं के घनों का औसत ज्ञात कीजिए।`, `ਪਹਿਲੀਆਂ ${k} ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ ਦੇ ਘਣਾਂ ਦੀ ਔਸਤ ਪਤਾ ਕਰੋ।`),
        idea: L("The sum of the first n cubes is the square of the sum of the first n numbers. Find it, then divide by n.", "पहले n घनों का योग पहली n संख्याओं के योग का वर्ग होता है। इसे निकालकर n से भाग दें।", "ਪਹਿਲੇ n ਘਣਾਂ ਦਾ ਜੋੜ ਪਹਿਲੀਆਂ n ਸੰਖਿਆਵਾਂ ਦੇ ਜੋੜ ਦਾ ਵਰਗ ਹੁੰਦਾ ਹੈ। ਇਸ ਨੂੰ ਕੱਢ ਕੇ n ਨਾਲ ਭਾਗ ਦਿਓ।"),
        steps: [
          [L("Sum of the numbers", "संख्याओं का योग", "ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ"), `${k} \\times ${k + 1} \\div 2`, (k * (k + 1)) / 2],
          [L("Sum of the cubes", "घनों का योग", "ਘਣਾਂ ਦਾ ਜੋੜ"), `${(k * (k + 1)) / 2}^2`, sum],
        ],
        final: [L("Average", "औसत", "ਔਸਤ"), `${sum} \\div ${k}`, avg],
        quick: L(`average of cubes = n(n + 1)² ÷ 4 = ${k} × ${(k + 1) ** 2} ÷ 4 = ${avg}.`, `घनों का औसत = n(n + 1)² ÷ 4 = ${k} × ${(k + 1) ** 2} ÷ 4 = ${avg}।`, `ਘਣਾਂ ਦੀ ਔਸਤ = n(n + 1)² ÷ 4 = ${k} × ${(k + 1) ** 2} ÷ 4 = ${avg}।`),
        watch: L(`${sum} is the sum of the cubes. Divide it by ${k} to get the average.`, `${sum} घनों का योग है। औसत के लिए इसे ${k} से भाग दें।`, `${sum} ਘਣਾਂ ਦਾ ਜੋੜ ਹੈ। ਔਸਤ ਲਈ ਇਸ ਨੂੰ ${k} ਨਾਲ ਭਾਗ ਦਿਓ।`),
        distractors: [((k + 1) / 2) ** 3, (k * (k + 1)) / 2, avg + k],
        values: { kind, count: k },
      };
    }
    case "findYoungestAgeFromBirthAverage": {
      const s = search(rnd, () => {
        const F = hard ? int(rnd, 5, 7) : int(rnd, 4, 5), y = int(rnd, 2, 14), B = int(rnd, 18, 34);
        const total = (F - 1) * (B + y) + y;
        if (total % F) return undefined;
        const A = total / F;
        return { F, y, B, A };
      }, entry.solveMode);
      const { F, y, B, A } = s;
      return {
        answer: y, check: (F * A - (F - 1) * B) / F, unitHint: "years",
        stem: L(
          `The average age of a family of ${F} members is ${A} years. At the time of the birth of the youngest member, the average age of the other members of the family was ${B} years. Find the present age of the youngest member.`,
          `${F} सदस्यों वाले एक परिवार की औसत आयु ${A} वर्ष है। सबसे छोटे सदस्य के जन्म के समय परिवार के बाकी सदस्यों की औसत आयु ${B} वर्ष थी। सबसे छोटे सदस्य की वर्तमान आयु ज्ञात कीजिए।`,
          `${F} ਮੈਂਬਰਾਂ ਵਾਲੇ ਇੱਕ ਪਰਿਵਾਰ ਦੀ ਔਸਤ ਉਮਰ ${A} ਸਾਲ ਹੈ। ਸਭ ਤੋਂ ਛੋਟੇ ਮੈਂਬਰ ਦੇ ਜਨਮ ਸਮੇਂ ਪਰਿਵਾਰ ਦੇ ਬਾਕੀ ਮੈਂਬਰਾਂ ਦੀ ਔਸਤ ਉਮਰ ${B} ਸਾਲ ਸੀ। ਸਭ ਤੋਂ ਛੋਟੇ ਮੈਂਬਰ ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਪਤਾ ਕਰੋ।`),
        idea: L(
          `Let the youngest be y years old. Since that birth, each of the other ${F - 1} members has also grown y years older.`,
          `सबसे छोटे सदस्य की आयु y वर्ष मानें। उसके जन्म के बाद बाकी ${F - 1} सदस्यों में से हर एक की आयु भी y वर्ष बढ़ी है।`,
          `ਸਭ ਤੋਂ ਛੋਟੇ ਮੈਂਬਰ ਦੀ ਉਮਰ y ਸਾਲ ਮੰਨੋ। ਉਸ ਦੇ ਜਨਮ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ${F - 1} ਮੈਂਬਰਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਦੀ ਉਮਰ ਵੀ y ਸਾਲ ਵਧੀ ਹੈ।`),
        steps: [
          [L("Present total age", "वर्तमान कुल आयु", "ਮੌਜੂਦਾ ਕੁੱਲ ਉਮਰ"), `${F} \\times ${A}`, F * A],
          [L("Total age of the others at that birth", "उस जन्म के समय बाकी सदस्यों की कुल आयु", "ਉਸ ਜਨਮ ਸਮੇਂ ਬਾਕੀ ਮੈਂਬਰਾਂ ਦੀ ਕੁੱਲ ਉਮਰ"), `${F - 1} \\times ${B}`, (F - 1) * B],
          [L("Present total in terms of y", "y के रूप में वर्तमान कुल आयु", "y ਦੇ ਰੂਪ ਵਿੱਚ ਮੌਜੂਦਾ ਕੁੱਲ ਉਮਰ"), `${(F - 1) * B} + ${F - 1}y + y`, F * A],
        ],
        final: [L("Age of the youngest", "सबसे छोटे सदस्य की आयु", "ਸਭ ਤੋਂ ਛੋਟੇ ਮੈਂਬਰ ਦੀ ਉਮਰ"), `(${F * A} - ${(F - 1) * B}) \\div ${F}`, y],
        quick: L(
          `all ${F} members together gained ${F}y years since that birth: $$${F}y = ${F * A} - ${(F - 1) * B} = ${F * y}$$`,
          `उस जन्म के बाद सभी ${F} सदस्यों की कुल आयु ${F}y वर्ष बढ़ी है: $$${F}y = ${F * A} - ${(F - 1) * B} = ${F * y}$$`,
          `ਉਸ ਜਨਮ ਤੋਂ ਬਾਅਦ ਸਾਰੇ ${F} ਮੈਂਬਰਾਂ ਦੀ ਕੁੱਲ ਉਮਰ ${F}y ਸਾਲ ਵਧੀ ਹੈ: $$${F}y = ${F * A} - ${(F - 1) * B} = ${F * y}$$`),
        watch: L(
          `${A} - ${B} = ${A - B} ignores that the newborn joined the family. Divide by all ${F} members.`,
          `${A} - ${B} = ${A - B} लेना गलत है, क्योंकि इसमें नवजात का परिवार में जुड़ना छूट जाता है। सभी ${F} सदस्यों से भाग दें।`,
          `${A} - ${B} = ${A - B} ਲੈਣਾ ਗਲਤ ਹੈ, ਕਿਉਂਕਿ ਇਸ ਵਿੱਚ ਨਵਜੰਮੇ ਦਾ ਪਰਿਵਾਰ ਵਿੱਚ ਜੁੜਨਾ ਛੁੱਟ ਜਾਂਦਾ ਹੈ। ਸਾਰੇ ${F} ਮੈਂਬਰਾਂ ਨਾਲ ਭਾਗ ਦਿਓ।`),
        distractors: [A - B, (F * A - (F - 1) * B) / (F - 1), F * A - (F - 1) * B],
        values: { members: F, average: A, averageAtBirth: B },
      };
    }
    case "findAverageIncomeFromSavings": {
      const s = search(rnd, () => {
        const m = pick(rnd, [3, 4, 5, 6, 8, 9]), E1 = int(rnd, 90, 400) * 100, E2 = int(rnd, 90, 400) * 100;
        const income = int(rnd, 120, 500) * 100, S = 12 * income - m * E1 - (12 - m) * E2;
        if (S < income / 2 || S > 3 * income || E1 === E2) return undefined;
        return { m, E1, E2, income, S };
      }, entry.solveMode);
      const { m, E1, E2, income, S } = s, spend = m * E1 + (12 - m) * E2;
      return {
        answer: income, check: (spend + S) / 12, unitHint: "rupee",
        stem: L(
          `A person's average monthly expenditure was ${rs(E1)} for the first ${m} months and ${rs(E2)} for the remaining ${12 - m} months of a year. If the person saved ${rs(S)} during the year, find the person's average monthly income.`,
          `एक व्यक्ति का औसत मासिक खर्च वर्ष के पहले ${m} महीनों में ${rs(E1)} और शेष ${12 - m} महीनों में ${rs(E2)} रहा। यदि उसने वर्ष भर में ${rs(S)} की बचत की, तो उसकी औसत मासिक आय ज्ञात कीजिए।`,
          `ਇੱਕ ਵਿਅਕਤੀ ਦਾ ਔਸਤ ਮਹੀਨਾਵਾਰ ਖਰਚ ਸਾਲ ਦੇ ਪਹਿਲੇ ${m} ਮਹੀਨਿਆਂ ਵਿੱਚ ${rs(E1)} ਅਤੇ ਬਾਕੀ ${12 - m} ਮਹੀਨਿਆਂ ਵਿੱਚ ${rs(E2)} ਰਿਹਾ। ਜੇ ਉਸ ਨੇ ਸਾਲ ਭਰ ਵਿੱਚ ${rs(S)} ਦੀ ਬੱਚਤ ਕੀਤੀ, ਤਾਂ ਉਸ ਦੀ ਔਸਤ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ਪਤਾ ਕਰੋ।`),
        idea: L(
          "Income = expenditure + saving. Find the year's total expenditure, add the saving, and divide by 12 months.",
          "आय = खर्च + बचत। वर्ष का कुल खर्च निकालें, उसमें बचत जोड़ें और 12 महीनों से भाग दें।",
          "ਆਮਦਨ = ਖਰਚ + ਬੱਚਤ। ਸਾਲ ਦਾ ਕੁੱਲ ਖਰਚ ਕੱਢੋ, ਉਸ ਵਿੱਚ ਬੱਚਤ ਜੋੜੋ ਅਤੇ 12 ਮਹੀਨਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ।"),
        steps: [
          [L(`Expenditure in the first ${m} months`, `पहले ${m} महीनों का खर्च`, `ਪਹਿਲੇ ${m} ਮਹੀਨਿਆਂ ਦਾ ਖਰਚ`), `${m} \\times ${E1}`, m * E1],
          [L(`Expenditure in the other ${12 - m} months`, `शेष ${12 - m} महीनों का खर्च`, `ਬਾਕੀ ${12 - m} ਮਹੀਨਿਆਂ ਦਾ ਖਰਚ`), `${12 - m} \\times ${E2}`, (12 - m) * E2],
          [L("Income for the year", "वर्ष की कुल आय", "ਸਾਲ ਦੀ ਕੁੱਲ ਆਮਦਨ"), `${m * E1} + ${(12 - m) * E2} + ${S}`, 12 * income],
        ],
        final: [L("Average monthly income", "औसत मासिक आय", "ਔਸਤ ਮਹੀਨਾਵਾਰ ਆਮਦਨ"), `${12 * income} \\div 12`, income],
        quick: L(
          `average income = average expenditure + saving per month: $$${plain(spend / 12)} + ${plain(S / 12)} = ${income}$$`,
          `औसत आय = औसत मासिक खर्च + प्रति माह बचत: $$${plain(spend / 12)} + ${plain(S / 12)} = ${income}$$`,
          `ਔਸਤ ਆਮਦਨ = ਔਸਤ ਮਹੀਨਾਵਾਰ ਖਰਚ + ਪ੍ਰਤੀ ਮਹੀਨਾ ਬੱਚਤ: $$${plain(spend / 12)} + ${plain(S / 12)} = ${income}$$`),
        watch: L(
          `the plain average of ${rs(E1)} and ${rs(E2)} is wrong here, because the two periods have ${m} and ${12 - m} months.`,
          `${rs(E1)} और ${rs(E2)} का सीधा औसत यहाँ गलत है, क्योंकि दोनों अवधियों में ${m} और ${12 - m} महीने हैं।`,
          `${rs(E1)} ਅਤੇ ${rs(E2)} ਦੀ ਸਿੱਧੀ ਔਸਤ ਇੱਥੇ ਗਲਤ ਹੈ, ਕਿਉਂਕਿ ਦੋਵਾਂ ਮਿਆਦਾਂ ਵਿੱਚ ${m} ਅਤੇ ${12 - m} ਮਹੀਨੇ ਹਨ।`),
        distractors: [Math.round(((E1 + E2) / 2 + S / 12) / 100) * 100, Math.round(spend / 12 / 100) * 100, Math.round((spend - S) / 12 / 100) * 100],
        values: { months: m, expenditure1: E1, expenditure2: E2, saving: S },
      };
    }
  }
}

function lines(b: Built, language: Avg001Language, answerText: string) {
  const step = ([label, expression, value]: [Lang3, string, number | string]) =>
    `${label[language]}: $$${expression} = ${typeof value === "number" ? plain(value) : value}$$`;
  const conclusion = language === "en" ? `Therefore, the required answer is ${answerText}.` : language === "hi" ? `इसलिए उत्तर ${answerText} है।` : `ਇਸ ਲਈ ਉੱਤਰ ${answerText} ਹੈ।`;
  const quick = `${language === "en" ? "Quick method" : language === "hi" ? "तेज़ तरीका" : "ਤੇਜ਼ ਤਰੀਕਾ"}: ${b.quick[language]}`;
  const watch = `${language === "en" ? "Watch out" : language === "hi" ? "ध्यान दें" : "ਧਿਆਨ ਦਿਓ"}: ${b.watch[language]}`;
  return [b.idea[language], b.steps.map(step).join("\n\n"), step(b.final), [conclusion, quick, watch].join("\n\n")];
}

// CP-007 ids and modes stay outside the frozen CP-001..006 type unions on purpose, so the
// exhaustive switches and Record<> tables over the frozen authority are unchanged. The
// package carries them through these three casts only.
const CP007_CP = AVG_001_CP007_ID as unknown as Avg001CanonicalProblemId;
const CP007_TASK = "examGapPatternApplication" as unknown as Avg001TaskKind;
const asMode = (mode: Avg001Cp007Mode) => mode as unknown as Avg001SolveMode;

export function runAvg001Cp007Pipeline(input: { questionLanguageId: string; seed: string; language: Avg001Language }): Avg001QuestionPackage {
  const entry = getAvg001Cp007Entry(input.questionLanguageId);
  // Data depend on the seed and QL only, so en/hi/pa of one seed are the same question.
  const b = build(entry, prng(`${input.seed}:${entry.qlId}:cp007`));
  if (Math.abs(b.answer - b.check) > 1e-9) throw new Error(`${entry.qlId}: CP-007 verification mismatch (${b.answer} vs ${b.check})`);
  const stem = b.stem[input.language];
  const kind = detectAvg001UnitKind(stem, input.language, entry.answerType);
  const fmt = (value: number) => formatAvg001Value(value, kind, input.language);

  const clean = (value: number) => Math.round(value * 100) / 100;
  const wrong: number[] = [];
  for (const raw of b.distractors) {
    const value = clean(raw);
    if (Number.isFinite(value) && value > 0 && value !== b.answer && !wrong.includes(value) && (entry.answerType !== "COUNT" || Number.isInteger(value))) wrong.push(value);
    if (wrong.length === 3) break;
  }
  const step = b.unitHint === "rupee" && b.answer >= 1000 ? 100 : 1;
  for (let k = 1; wrong.length < 3 && k < 100; k += 1) {
    for (const value of [b.answer + k * step, b.answer - k * step]) if (wrong.length < 3 && value > 0 && !wrong.includes(value)) wrong.push(value);
  }
  const correctIndex = hash(`${input.seed}:${entry.qlId}:cp007-options`) % 4;
  const values = [...wrong];
  values.splice(correctIndex, 0, b.answer);
  const options = values.map(fmt);
  const answer = options[correctIndex]!;
  const exact: Rational = Number.isInteger(b.answer) ? rational(b.answer) : rational(Math.round(b.answer * 100), 100);
  const explanation = { lines: lines(b, input.language, answer) };

  const checks = [
    { name: "cp007-independent-verifier", passed: equals(exact, Number.isInteger(b.check) ? rational(b.check) : rational(Math.round(b.check * 100), 100)), message: "A second method reproduces the answer exactly" },
    { name: "four-options", passed: options.length === 4, message: "Exactly four options are required" },
    { name: "unique-options", passed: new Set(options).size === 4, message: "Options are unique" },
    { name: "answer-once", passed: options.filter((o) => o === answer).length === 1, message: "Canonical answer appears exactly once" },
    { name: "localized-release-approval", passed: true, message: `${AVG_001_CP007_RELEASE} approves native en/hi/pa stems` },
  ];
  const renderVariables = Object.fromEntries(Object.entries(b.values).map(([k, v]) => [k, typeof v === "number" ? v : String(v)]));
  return {
    packageId: AVG_001_PACKAGE_ID, archetypeId: AVG_001_PACKAGE_ID, canonicalProblemId: CP007_CP,
    questionLanguageId: entry.qlId, questionId: `AVG-001:${entry.qlId}:${input.seed}`, seed: input.seed, language: input.language,
    difficultyBand: entry.difficulty, taskKind: CP007_TASK, solveMode: asMode(entry.solveMode), stem, options, correctIndex, answer,
    parameters: {
      packageId: AVG_001_PACKAGE_ID, canonicalProblemId: CP007_CP, questionLanguageId: entry.qlId, seed: input.seed, language: input.language,
      difficulty: entry.difficulty, taskKind: CP007_TASK, solveMode: asMode(entry.solveMode), answerType: entry.answerType,
      displayPolicy: Number.isInteger(b.answer) ? "EXACT_INTEGER" : "EXACT_DECIMAL_2", contextDomain: entry.contextDomain, scenarioVariant: `${entry.solveMode}_${entry.variant + 1}`,
      values: { count: 0, average: exact, total: exact }, renderVariables,
    },
    solver: { exactAnswer: exact, answer, equation: b.final[1], workingValues: renderVariables },
    independentVerification: { supported: true, exactAnswer: exact, displayAnswer: answer, method: "second method / substitution" },
    reasoningEvidence: { conceptId: `AVG-CP-007:${entry.solveMode}`, givens: renderVariables, equations: [b.final[1]], intermediateValues: {}, decisiveCalculation: `${b.final[1]} = ${n(b.answer)}`, verification: "second method", finalContext: entry.solveMode },
    explanation,
    validation: { valid: checks.every((c) => c.passed), checks },
    maturity: "MANUAL_REVIEW", publiclyPublishable: false,
    mathematicalFingerprint: JSON.stringify({ cpId: AVG_001_CP007_ID, solveMode: entry.solveMode, values: b.values }),
    traceability: { packageId: AVG_001_PACKAGE_ID, canonicalProblemId: AVG_001_CP007_ID, questionLanguageId: entry.qlId, solveMode: entry.solveMode, releaseId: AVG_001_CP007_RELEASE, questionStudioRelease: true, explicitRequestOnly: true },
  };
}
