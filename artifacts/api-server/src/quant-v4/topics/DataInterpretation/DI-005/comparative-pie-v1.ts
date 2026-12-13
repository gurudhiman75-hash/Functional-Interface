/**
 * DI-005 comparative (two-year) pie charts, written natively in English, Hindi and Punjabi.
 *
 * Two pies show the same five categories in two consecutive years, each with its
 * own total. The data, the question picks and the option order depend only on
 * the seed, so one seed gives the same set in every language.
 */
import type { Di005V2Difficulty, Di005V2Option, Di005V2Stimulus } from "./pie-v2-types";
import { PIE_YEARLY_CONTEXTS, pieWords, type PieLang, type PieWords } from "./pie-language-v1";
import {
  DI005_SHARE_SETS, L, buildOptionKeys, gcd, numberFill, pickIndex, pieStimulus, ratioFill, ratioText, seededOrder,
  type OptionCandidate,
} from "./pie-native-v1";

export type Di005ComparativeExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";

export type Di005ComparativeTask =
  | "SAME_CATEGORY_COUNT_DIFFERENCE"
  | "SAME_CATEGORY_COMBINED_COUNT"
  | "SAME_CATEGORY_COUNT_RATIO"
  | "CROSS_CATEGORY_COUNT_SUM"
  | "LARGEST_ABSOLUTE_CHANGE"
  | "THREE_CATEGORY_AVERAGE"
  | "TWO_CATEGORY_GROUP_RATIO"
  | "CROSS_PIE_GROUP_DIFFERENCE"
  | "SAME_CATEGORY_PERCENT_CHANGE"
  | "CROSS_YEAR_PERCENT_OF";

export type Di005ComparativeQuestion = Readonly<{
  questionId: string;
  kind: Di005ComparativeTask;
  difficulty: Di005V2Difficulty;
  stem: string;
  options: readonly string[];
  optionMetadata: readonly Di005V2Option[];
  correctIndex: number;
  answer: string;
  explanation: Readonly<{ keyIdea: string; steps: readonly string[] }>;
}>;

export type Di005ComparativeSet = Readonly<{
  packageId: "DI-005";
  mode: "COMPARATIVE_DOUBLE_PIE_V1";
  seed: string;
  examProfile: Di005ComparativeExamProfile;
  language: PieLang;
  left: Di005V2Stimulus;
  right: Di005V2Stimulus;
  questions: readonly Di005ComparativeQuestion[];
}>;

const EASY: readonly Di005ComparativeTask[] = ["SAME_CATEGORY_COUNT_DIFFERENCE", "SAME_CATEGORY_COMBINED_COUNT"];
const MEDIUM: readonly Di005ComparativeTask[] = ["SAME_CATEGORY_COUNT_RATIO", "CROSS_CATEGORY_COUNT_SUM", "LARGEST_ABSOLUTE_CHANGE", "THREE_CATEGORY_AVERAGE"];
const HARD: readonly Di005ComparativeTask[] = ["TWO_CATEGORY_GROUP_RATIO", "CROSS_PIE_GROUP_DIFFERENCE", "SAME_CATEGORY_PERCENT_CHANGE", "CROSS_YEAR_PERCENT_OF"];
export const DI005_COMPARATIVE_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);

const KEY = {
  OWN_TOTAL: [
    "Each pie has its own total, so turn every percentage into a number using that year's total before comparing.",
    "हर पाई चार्ट का कुल अलग है, इसलिए हर प्रतिशत को उसी वर्ष के कुल से संख्या में बदलकर तुलना कीजिए।",
    "ਹਰ ਪਾਈ ਚਾਰਟ ਦਾ ਕੁੱਲ ਵੱਖਰਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਉਸੇ ਸਾਲ ਦੇ ਕੁੱਲ ਨਾਲ ਗਿਣਤੀ ਵਿੱਚ ਬਦਲ ਕੇ ਤੁਲਨਾ ਕਰੋ।",
  ],
  SAME_YEAR: [
    "Shares from the same year can be added first and then turned into one number.",
    "एक ही वर्ष के प्रतिशत जोड़कर एक साथ संख्या में बदले जा सकते हैं।",
    "ਇੱਕੋ ਸਾਲ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਜੋੜ ਕੇ ਇਕੱਠੇ ਗਿਣਤੀ ਵਿੱਚ ਬਦਲੇ ਜਾ ਸਕਦੇ ਹਨ।",
  ],
  AVERAGE: [
    "Average = sum of the values ÷ how many values there are.",
    "औसत = सभी मानों का योग ÷ मानों की संख्या।",
    "ਔਸਤ = ਸਾਰੇ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ÷ ਮੁੱਲਾਂ ਦੀ ਗਿਣਤੀ।",
  ],
  PERCENT_CHANGE: [
    "Percent change = change ÷ value in the earlier year × 100.",
    "प्रतिशत परिवर्तन = परिवर्तन ÷ पिछले वर्ष का मान × 100।",
    "ਪ੍ਰਤੀਸ਼ਤ ਤਬਦੀਲੀ = ਤਬਦੀਲੀ ÷ ਪਿਛਲੇ ਸਾਲ ਦਾ ਮੁੱਲ × 100।",
  ],
  PERCENT_OF: [
    "To see what percent one value is of another, divide it by the other value and multiply by 100, working out each value from its own pie.",
    "एक मान दूसरे मान का कितना प्रतिशत है, यह जानने के लिए उसे दूसरे मान से भाग देकर 100 से गुणा कीजिए; हर मान उसके अपने पाई चार्ट से लीजिए।",
    "ਇੱਕ ਮੁੱਲ ਦੂਜੇ ਮੁੱਲ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ, ਇਹ ਜਾਣਨ ਲਈ ਉਸ ਨੂੰ ਦੂਜੇ ਮੁੱਲ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ; ਹਰ ਮੁੱਲ ਉਸ ਦੇ ਆਪਣੇ ਪਾਈ ਚਾਰਟ ਤੋਂ ਲਓ।",
  ],
} as const;

type State = Readonly<{
  W: PieWords;
  C: readonly string[];
  y1: number;
  y2: number;
  T1: number;
  T2: number;
  p1: readonly number[];
  p2: readonly number[];
  c1: readonly number[];
  c2: readonly number[];
  left: Di005V2Stimulus;
  right: Di005V2Stimulus;
}>;

function buildState(seed: string, lang: PieLang): State {
  const context = PIE_YEARLY_CONTEXTS[pickIndex(`${seed}:context`, PIE_YEARLY_CONTEXTS.length)]!;
  const W = pieWords(lang, context);
  const y1 = 2019 + pickIndex(`${seed}:year`, 5);
  const y2 = y1 + 1;
  const a = pickIndex(`${seed}:shares1`, DI005_SHARE_SETS.length);
  let b = pickIndex(`${seed}:shares2`, DI005_SHARE_SETS.length);
  const p1 = seededOrder(DI005_SHARE_SETS[a]!, `${seed}:order1`);
  let p2 = seededOrder(DI005_SHARE_SETS[b]!, `${seed}:order2`);
  if (p1.join() === p2.join()) { b = (b + 1) % DI005_SHARE_SETS.length; p2 = seededOrder(DI005_SHARE_SETS[b]!, `${seed}:order2`); }
  const t1 = pickIndex(`${seed}:total1`, context.totals.length);
  let t2 = pickIndex(`${seed}:total2`, context.totals.length);
  if (t2 === t1) t2 = (t1 + 1) % context.totals.length;
  const T1 = context.totals[t1]!, T2 = context.totals[t2]!;
  const c1 = p1.map((p) => (T1 * p) / 100), c2 = p2.map((p) => (T2 * p) / 100);
  if ([...c1, ...c2].some((v) => !Number.isSafeInteger(v))) throw new Error("DI-005 comparative gave a non-whole count.");
  const left = pieStimulus({ context, year: y1, total: T1, shares: p1, hidden: -1 }, lang);
  const right = pieStimulus({ context, year: y2, total: T2, shares: p2, hidden: -1 }, lang);
  return { W, C: W.categories, y1, y2, T1, T2, p1, p2, c1, c2, left, right };
}

function question(task: Di005ComparativeTask, s: State, seed: string, lang: PieLang): Omit<Di005ComparativeQuestion, "questionId" | "difficulty"> | undefined {
  const { W, C, y1, y2, T1, T2, p1, p2, c1, c2 } = s;
  const end = W.end;
  const f = W.fmt;
  const k = (key: keyof typeof KEY) => L(lang, ...KEY[key]);
  const cs1 = (i: number) => W.countStep(C[i]!, p1[i]!, T1, c1[i]!, y1);
  const cs2 = (i: number) => W.countStep(C[i]!, p2[i]!, T2, c2[i]!, y2);
  const unit = Math.min(T1, T2) / 20;
  const order = seededOrder([0, 1, 2, 3, 4], `${seed}:ids`);
  const reduce = (a: number, b: number) => {
    const g = gcd(a, b);
    return L(lang, `Dividing both by their HCF ${g}: ${a} : ${b} = ${ratioText(a, b)}.`, `दोनों को म.स.प. ${g} से भाग देने पर ${a} : ${b} = ${ratioText(a, b)}।`, `ਦੋਹਾਂ ਨੂੰ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${a} : ${b} = ${ratioText(a, b)}।`);
  };

  let stem = "", answer = "", keyIdea = k("OWN_TOTAL");
  let candidates: OptionCandidate[] = [];
  let fill: ((n: number) => string | undefined) | undefined;
  let steps: string[] = [];
  const num = (v: number) => { answer = String(v); fill = numberFill(v, unit); };

  if (task === "SAME_CATEGORY_COUNT_DIFFERENCE") {
    const i = order.find((n) => c1[n] !== c2[n]);
    if (i === undefined) return undefined;
    const up = c2[i]! > c1[i]!;
    const v = Math.abs(c2[i]! - c1[i]!);
    stem = W.change(C[i]!, y1, y2, up);
    num(v);
    const pointsGap = (Math.abs(p2[i]! - p1[i]!) * T1) / 100;
    candidates = [
      { key: String(c1[i]! + c2[i]!), id: "ADDED", why: "Adds the two years instead of subtracting." },
      ...(Number.isInteger(pointsGap) ? [{ key: String(pointsGap), id: "ONE_TOTAL", why: "Uses one year's total for both percentages." }] : []),
      { key: String(Math.max(c1[i]!, c2[i]!)), id: "LARGER_ONLY", why: "Gives only the larger year's number." },
      { key: String(Math.min(c1[i]!, c2[i]!)), id: "SMALLER_ONLY", why: "Gives only the smaller year's number." },
    ];
    steps = [
      cs1(i), cs2(i),
      up
        ? L(lang, `Increase = ${f(c2[i]!)} − ${f(c1[i]!)} = ${f(v)}.`, `वृद्धि = ${f(c2[i]!)} − ${f(c1[i]!)} = ${f(v)}।`, `ਵਾਧਾ = ${f(c2[i]!)} − ${f(c1[i]!)} = ${f(v)}।`)
        : L(lang, `Decrease = ${f(c1[i]!)} − ${f(c2[i]!)} = ${f(v)}.`, `कमी = ${f(c1[i]!)} − ${f(c2[i]!)} = ${f(v)}।`, `ਕਮੀ = ${f(c1[i]!)} − ${f(c2[i]!)} = ${f(v)}।`),
    ];
  } else if (task === "SAME_CATEGORY_COMBINED_COUNT") {
    const i = order[0]!;
    const v = c1[i]! + c2[i]!;
    stem = W.countYears(C[i]!, L(lang, `${y1} and ${y2} together`, `${y1} और ${y2} दोनों`, `${y1} ਅਤੇ ${y2} ਦੋਹਾਂ`));
    num(v);
    const oneTotal = ((p1[i]! + p2[i]!) * T1) / 100;
    candidates = [
      { key: String(Math.abs(c2[i]! - c1[i]!)), id: "SUBTRACTED", why: "Subtracts the two years instead of adding." },
      ...(Number.isInteger(oneTotal) ? [{ key: String(oneTotal), id: "ONE_TOTAL", why: "Uses one year's total for both percentages." }] : []),
      { key: String(2 * c1[i]!), id: "DOUBLED_FIRST", why: "Doubles the first year's number." },
      { key: String(2 * c2[i]!), id: "DOUBLED_SECOND", why: "Doubles the second year's number." },
    ];
    steps = [cs1(i), cs2(i), L(lang, `Together = ${f(c1[i]!)} + ${f(c2[i]!)} = ${f(v)}.`, `दोनों मिलाकर = ${f(c1[i]!)} + ${f(c2[i]!)} = ${f(v)}।`, `ਦੋਵੇਂ ਮਿਲਾ ਕੇ = ${f(c1[i]!)} + ${f(c2[i]!)} = ${f(v)}।`)];
  } else if (task === "SAME_CATEGORY_COUNT_RATIO") {
    const i = order.find((n) => c1[n] !== c2[n]);
    if (i === undefined) return undefined;
    stem = W.ratioYears(C[i]!, y1, y2);
    answer = ratioText(c1[i]!, c2[i]!);
    fill = ratioFill(answer);
    candidates = [
      { key: ratioText(p1[i]!, p2[i]!), id: "RATIO_OF_PERCENTAGES", why: "Compares the percentages, ignoring the different totals." },
      { key: ratioText(c2[i]!, c1[i]!), id: "REVERSED", why: "Writes the ratio the wrong way round." },
      { key: ratioText(T1, T2), id: "RATIO_OF_TOTALS", why: "Compares the two totals only." },
      { key: ratioText(c1[i]!, c1[i]! + c2[i]!), id: "PART_TO_WHOLE", why: "Compares one year with both years together." },
    ];
    steps = [cs1(i), cs2(i), reduce(c1[i]!, c2[i]!)];
  } else if (task === "CROSS_CATEGORY_COUNT_SUM") {
    const a = order[0]!, b = order[1]!;
    const v = c1[a]! + c2[b]!;
    stem = W.sumOf(C[a]!, y1, C[b]!, y2);
    num(v);
    candidates = [
      { key: String(c1[a]! + c1[b]!), id: "SAME_YEAR_FIRST", why: `Takes both values from ${y1}.` },
      { key: String(c2[a]! + c2[b]!), id: "SAME_YEAR_SECOND", why: `Takes both values from ${y2}.` },
      { key: String(c2[a]! + c1[b]!), id: "YEARS_SWAPPED", why: "Swaps the two years." },
      { key: String(Math.abs(c1[a]! - c2[b]!)), id: "SUBTRACTED", why: "Subtracts instead of adding." },
    ];
    steps = [cs1(a), cs2(b), L(lang, `Sum = ${f(c1[a]!)} + ${f(c2[b]!)} = ${f(v)}.`, `योग = ${f(c1[a]!)} + ${f(c2[b]!)} = ${f(v)}।`, `ਜੋੜ = ${f(c1[a]!)} + ${f(c2[b]!)} = ${f(v)}।`)];
  } else if (task === "LARGEST_ABSOLUTE_CHANGE") {
    const d = c1.map((v, n) => Math.abs(c2[n]! - v));
    const max = Math.max(...d);
    if (d.filter((x) => x === max).length !== 1) return undefined;
    const i = d.indexOf(max);
    stem = W.mostChange(y1, y2);
    answer = `#${i}`;
    // The category with the biggest change in percentage points is the classic trap.
    const pts = p1.map((v, n) => Math.abs(p2[n]! - v));
    const trap = pts.indexOf(Math.max(...pts));
    candidates = [0, 1, 2, 3, 4].filter((n) => n !== i).sort((x, y) => (x === trap ? -1 : y === trap ? 1 : d[y]! - d[x]! || x - y))
      .map((n) => ({ key: `#${n}`, id: n === trap ? "PERCENTAGE_POINTS" : "SMALLER_CHANGE", why: n === trap ? "Compares percentages instead of numbers." : "Has a smaller change." }));
    steps = [
      ...C.map((c, n) => L(lang, `${c}: ${f(c1[n]!)} in ${y1}, ${f(c2[n]!)} in ${y2}, change ${f(d[n]!)}.`, `${c}: ${y1} में ${f(c1[n]!)}, ${y2} में ${f(c2[n]!)}, परिवर्तन ${f(d[n]!)}।`, `${c}: ${y1} ਵਿੱਚ ${f(c1[n]!)}, ${y2} ਵਿੱਚ ${f(c2[n]!)}, ਤਬਦੀਲੀ ${f(d[n]!)}।`)),
      L(lang, `The largest change is ${f(max)}, for ${C[i]}.`, `सबसे बड़ा परिवर्तन ${f(max)} है, जो ${C[i]} में हुआ।`, `ਸਭ ਤੋਂ ਵੱਡੀ ਤਬਦੀਲੀ ${f(max)} ਹੈ, ਜੋ ${C[i]} ਵਿੱਚ ਆਈ।`),
    ];
  } else if (task === "THREE_CATEGORY_AVERAGE") {
    const triples: [number, number, number, 1 | 2][] = [];
    for (const yr of [1, 2] as const) for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) {
      const cc = yr === 1 ? c1 : c2;
      if ((cc[a]! + cc[b]! + cc[c]!) % 3 === 0) triples.push([a, b, c, yr]);
    }
    if (!triples.length) return undefined;
    const [a, b, c, yr] = triples[pickIndex(`${seed}:triple`, triples.length)]!;
    const pp = yr === 1 ? p1 : p2, cc = yr === 1 ? c1 : c2, T = yr === 1 ? T1 : T2, y = yr === 1 ? y1 : y2;
    const sp = pp[a]! + pp[b]! + pp[c]!;
    const S = cc[a]! + cc[b]! + cc[c]!;
    const v = S / 3;
    stem = W.average([C[a]!, C[b]!, C[c]!], y);
    num(v);
    keyIdea = k("AVERAGE");
    candidates = [
      { key: String(S), id: "NOT_DIVIDED", why: "Gives the sum without dividing by 3." },
      { key: String(S / 2), id: "DIVIDED_BY_TWO", why: "Divides by 2 instead of 3." },
      { key: String(v + unit), id: "ONE_STEP_HIGH", why: "Slips by 5% of the total." },
      { key: String(v - unit), id: "ONE_STEP_LOW", why: "Slips by 5% of the total." },
    ];
    steps = [
      L(lang, `In ${y}, their shares add up to ${pp[a]}% + ${pp[b]}% + ${pp[c]}% = ${sp}%.`, `${y} में इनके प्रतिशत मिलकर ${pp[a]}% + ${pp[b]}% + ${pp[c]}% = ${sp}% हैं।`, `${y} ਵਿੱਚ ਇਨ੍ਹਾਂ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲ ਕੇ ${pp[a]}% + ${pp[b]}% + ${pp[c]}% = ${sp}% ਹਨ।`),
      `${W.pctOf(sp, T)} = ${f(S)}${end}`,
      L(lang, `Average = ${f(S)} ÷ 3 = ${f(v)}.`, `औसत = ${f(S)} ÷ 3 = ${f(v)}।`, `ਔਸਤ = ${f(S)} ÷ 3 = ${f(v)}।`),
    ];
  } else if (task === "TWO_CATEGORY_GROUP_RATIO") {
    const a = order[0]!, b = order[1]!;
    const A = c1[a]! + c2[a]!, B = c1[b]! + c2[b]!;
    if (A === B) return undefined;
    stem = L(
      lang,
      `Taking ${y1} and ${y2} together, what is the ratio of the ${W.np(C[a]!)} to the ${W.np(C[b]!)}?`,
      `${y1} और ${y2} को मिलाकर, ${W.np(C[a]!)} और ${W.np(C[b]!)} का अनुपात क्या है?`,
      `${y1} ਅਤੇ ${y2} ਨੂੰ ਮਿਲਾ ਕੇ, ${W.np(C[a]!)} ਅਤੇ ${W.np(C[b]!)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    );
    answer = ratioText(A, B);
    fill = ratioFill(answer);
    candidates = [
      { key: ratioText(p1[a]! + p2[a]!, p1[b]! + p2[b]!), id: "ADDED_PERCENTAGES", why: "Adds the percentages of the two years, ignoring the different totals." },
      { key: ratioText(c1[a]!, c1[b]!), id: "FIRST_YEAR_ONLY", why: `Uses ${y1} only.` },
      { key: ratioText(B, A), id: "REVERSED", why: "Writes the ratio the wrong way round." },
      { key: ratioText(c2[a]!, c2[b]!), id: "SECOND_YEAR_ONLY", why: `Uses ${y2} only.` },
    ];
    steps = [
      L(lang, `${C[a]}: ${f(c1[a]!)} + ${f(c2[a]!)} = ${f(A)}.`, `${C[a]}: ${f(c1[a]!)} + ${f(c2[a]!)} = ${f(A)}।`, `${C[a]}: ${f(c1[a]!)} + ${f(c2[a]!)} = ${f(A)}।`),
      L(lang, `${C[b]}: ${f(c1[b]!)} + ${f(c2[b]!)} = ${f(B)}.`, `${C[b]}: ${f(c1[b]!)} + ${f(c2[b]!)} = ${f(B)}।`, `${C[b]}: ${f(c1[b]!)} + ${f(c2[b]!)} = ${f(B)}।`),
      reduce(A, B),
    ];
  } else if (task === "CROSS_PIE_GROUP_DIFFERENCE") {
    const [a, b, c, d] = order as [number, number, number, number];
    const s1 = p1[a]! + p1[b]!, s2 = p2[c]! + p2[d]!;
    const A = (T1 * s1) / 100, B = (T2 * s2) / 100;
    if (A === B) return undefined;
    const v = Math.abs(A - B);
    stem = L(
      lang,
      `What is the difference between the ${W.yearNp(W.both(C[a]!, C[b]!), y1)} and the ${W.yearNp(W.both(C[c]!, C[d]!), y2)}?`,
      `${W.yearNp(W.both(C[a]!, C[b]!), y1)} और ${W.yearNp(W.both(C[c]!, C[d]!), y2)} में कितना अंतर है?`,
      `${W.yearNp(W.both(C[a]!, C[b]!), y1)} ਅਤੇ ${W.yearNp(W.both(C[c]!, C[d]!), y2)} ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`,
    );
    num(v);
    keyIdea = k("SAME_YEAR");
    const oneTotal = (Math.abs(s1 - s2) * T1) / 100;
    candidates = [
      { key: String(A + B), id: "ADDED", why: "Adds the two groups instead of subtracting." },
      ...(Number.isInteger(oneTotal) ? [{ key: String(oneTotal), id: "ONE_TOTAL", why: "Uses one year's total for both groups." }] : []),
      { key: String(Math.max(A, B)), id: "LARGER_ONLY", why: "Gives only the larger group." },
      { key: String(v + unit), id: "ONE_STEP_HIGH", why: "Slips by 5% of the total." },
    ];
    steps = [
      L(lang, `${y1}: ${p1[a]}% + ${p1[b]}% = ${s1}%, and ${s1}% of ${f(T1)} = ${f(A)}.`, `${y1}: ${p1[a]}% + ${p1[b]}% = ${s1}%, और ${f(T1)} का ${s1}% = ${f(A)}।`, `${y1}: ${p1[a]}% + ${p1[b]}% = ${s1}%, ਅਤੇ ${f(T1)} ਦਾ ${s1}% = ${f(A)}।`),
      L(lang, `${y2}: ${p2[c]}% + ${p2[d]}% = ${s2}%, and ${s2}% of ${f(T2)} = ${f(B)}.`, `${y2}: ${p2[c]}% + ${p2[d]}% = ${s2}%, और ${f(T2)} का ${s2}% = ${f(B)}।`, `${y2}: ${p2[c]}% + ${p2[d]}% = ${s2}%, ਅਤੇ ${f(T2)} ਦਾ ${s2}% = ${f(B)}।`),
      L(lang, `Difference = ${f(Math.max(A, B))} − ${f(Math.min(A, B))} = ${f(v)}.`, `अंतर = ${f(Math.max(A, B))} − ${f(Math.min(A, B))} = ${f(v)}।`, `ਫ਼ਰਕ = ${f(Math.max(A, B))} − ${f(Math.min(A, B))} = ${f(v)}।`),
    ];
  } else if (task === "SAME_CATEGORY_PERCENT_CHANGE") {
    const i = order.find((n) => c1[n] !== c2[n] && (Math.abs(c2[n]! - c1[n]!) * 100) % c1[n]! === 0);
    if (i === undefined) return undefined;
    const up = c2[i]! > c1[i]!;
    const dd = Math.abs(c2[i]! - c1[i]!);
    const v = (dd * 100) / c1[i]!;
    stem = W.percentChange(C[i]!, y1, y2, up);
    answer = `${v}%`;
    fill = numberFill(v, 5, "%");
    keyIdea = k("PERCENT_CHANGE");
    const wrongBase = (dd * 100) / c2[i]!;
    candidates = [
      ...(Number.isInteger(wrongBase) ? [{ key: `${wrongBase}%`, id: "WRONG_BASE", why: "Divides by the later year's value." }] : []),
      { key: `${Math.abs(p2[i]! - p1[i]!)}%`, id: "PERCENTAGE_POINTS", why: "Subtracts the two percentages." },
      { key: `${v + 10}%`, id: "ONE_STEP_HIGH", why: "Slips by 10 in the division." },
      { key: `${v + 5}%`, id: "HALF_STEP_HIGH", why: "Slips by 5 in the division." },
      { key: `${v - 5}%`, id: "HALF_STEP_LOW", why: "Slips by 5 in the division." },
    ];
    steps = [
      cs1(i), cs2(i),
      L(lang, `Change = ${f(Math.max(c1[i]!, c2[i]!))} − ${f(Math.min(c1[i]!, c2[i]!))} = ${f(dd)}.`, `परिवर्तन = ${f(Math.max(c1[i]!, c2[i]!))} − ${f(Math.min(c1[i]!, c2[i]!))} = ${f(dd)}।`, `ਤਬਦੀਲੀ = ${f(Math.max(c1[i]!, c2[i]!))} − ${f(Math.min(c1[i]!, c2[i]!))} = ${f(dd)}।`),
      up
        ? L(lang, `Percent increase = ${dd} ÷ ${c1[i]} × 100 = ${v}%.`, `प्रतिशत वृद्धि = ${dd} ÷ ${c1[i]} × 100 = ${v}%।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ${dd} ÷ ${c1[i]} × 100 = ${v}%।`)
        : L(lang, `Percent decrease = ${dd} ÷ ${c1[i]} × 100 = ${v}%.`, `प्रतिशत कमी = ${dd} ÷ ${c1[i]} × 100 = ${v}%।`, `ਪ੍ਰਤੀਸ਼ਤ ਕਮੀ = ${dd} ÷ ${c1[i]} × 100 = ${v}%।`),
    ];
  } else if (task === "CROSS_YEAR_PERCENT_OF") {
    const pairs: [number, number][] = [];
    for (const a of order) for (const b of order) if (a !== b && (c2[a]! * 100) % c1[b]! === 0 && c2[a] !== c1[b] && (c2[a]! * 100) / c1[b]! >= 20 && (c2[a]! * 100) / c1[b]! <= 250) pairs.push([a, b]);
    if (!pairs.length) return undefined;
    const [a, b] = pairs[pickIndex(`${seed}:pair`, pairs.length)]!;
    const v = (c2[a]! * 100) / c1[b]!;
    stem = W.percentOf(C[a]!, y2, C[b]!, y1);
    answer = `${v}%`;
    fill = numberFill(v, 5, "%");
    keyIdea = k("PERCENT_OF");
    const inverse = (c1[b]! * 100) / c2[a]!;
    const ofShares = (p2[a]! * 100) / p1[b]!;
    candidates = [
      ...(Number.isInteger(ofShares) ? [{ key: `${ofShares}%`, id: "RATIO_OF_PERCENTAGES", why: "Divides the percentages, ignoring the different totals." }] : []),
      ...(Number.isInteger(inverse) ? [{ key: `${inverse}%`, id: "INVERTED", why: "Divides the other way round." }] : []),
      { key: `${v + 10}%`, id: "ONE_STEP_HIGH", why: "Slips by 10 in the division." },
      { key: `${v - 10}%`, id: "ONE_STEP_LOW", why: "Slips by 10 in the division." },
      { key: `${v + 20}%`, id: "TWO_STEPS_HIGH", why: "Slips by 20 in the division." },
    ];
    steps = [
      cs2(a), cs1(b),
      L(lang, `Percentage = ${c2[a]} ÷ ${c1[b]} × 100 = ${v}%.`, `प्रतिशत = ${c2[a]} ÷ ${c1[b]} × 100 = ${v}%।`, `ਪ੍ਰਤੀਸ਼ਤ = ${c2[a]} ÷ ${c1[b]} × 100 = ${v}%।`),
    ];
  } else {
    return undefined;
  }

  const built = buildOptionKeys({ answer, candidates, count: 5, seed: `${seed}:options`, fill });
  const show = (key: string) => (key.startsWith("#") ? C[Number(key.slice(1))]! : key);
  const options = built.keys.map(show);
  const shown = show(answer);
  return {
    kind: task,
    stem,
    options,
    optionMetadata: built.meta.map((m) => ({ text: show(m.key), misconceptionId: m.id, derivation: m.why })),
    correctIndex: options.indexOf(shown),
    answer: shown,
    explanation: { keyIdea, steps },
  };
}

function firstWorking(list: readonly Di005ComparativeTask[], start: number, skip: Di005ComparativeTask | undefined, s: State, seed: string, lang: PieLang, index: number) {
  for (let n = 0; n < list.length; n++) {
    const task = list[(start + n) % list.length]!;
    if (task === skip) continue;
    const q = question(task, s, `${seed}:${task}:${index}`, lang);
    if (q) return q;
  }
  throw new Error(`DI-005 comparative found no question for slot ${index + 1} of ${seed}.`);
}

export function generateDi005ComparativePieSet(input: { seed: string; examProfile?: Di005ComparativeExamProfile; language?: PieLang }): Di005ComparativeSet {
  const lang = input.language ?? "en";
  const examProfile = input.examProfile ?? "BANKING_PRELIMS";
  const s = buildState(input.seed, lang);
  const seed = input.seed;
  const e = firstWorking(EASY, pickIndex(`${seed}:e`, EASY.length), undefined, s, seed, lang, 0);
  const m1 = firstWorking(MEDIUM, pickIndex(`${seed}:m1`, MEDIUM.length), undefined, s, seed, lang, 1);
  const m2 = firstWorking(MEDIUM, pickIndex(`${seed}:m2`, MEDIUM.length), m1.kind, s, seed, lang, 2);
  const h1 = firstWorking(HARD, pickIndex(`${seed}:h1`, HARD.length), undefined, s, seed, lang, 3);
  const h2 = firstWorking(HARD, pickIndex(`${seed}:h2`, HARD.length), h1.kind, s, seed, lang, 4);
  const diffs: Di005V2Difficulty[] = ["Easy", "Medium", "Medium", "Hard", "Hard"];
  return {
    packageId: "DI-005",
    mode: "COMPARATIVE_DOUBLE_PIE_V1",
    seed,
    examProfile,
    language: lang,
    left: s.left,
    right: s.right,
    questions: [e, m1, m2, h1, h2].map((q, i) => ({ questionId: `DI-005-COMP:${seed}:Q${i + 1}`, difficulty: diffs[i]!, ...q })),
  };
}
