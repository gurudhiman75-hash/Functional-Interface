import { hashSeed, pick, ratioDisplay, seededRandom, shuffle } from "../DI-001/exact";
import {
  MISSING_CONTEXTS,
  acrossAll,
  allTotalB,
  cap,
  missingInstruction,
  numOf,
  totalOf,
  type MissingLang,
  type MissingWords,
} from "./missing-language-v2";
import type {
  Di007V2AggregateCondition,
  Di007V2Difficulty,
  Di007V2ExamProfile,
  Di007V2Explanation,
  Di007V2Option,
  Di007V2Question,
  Di007V2QuestionSet,
  Di007V2RecoveryMode,
  Di007V2Stimulus,
  Di007V2TaskKind,
  Di007V2ValidationCheck,
} from "./missing-v2-types";

const INDEXES = [0, 1, 2, 3, 4] as const;

// The second column is always a part of the first (approved out of received, sold online out of all sold, ...).
// Every second-column entry is a whole-number share of its column total, so every percentage asked is exact.
const TOTAL_B = [1200, 1500, 1600, 2000, 2400, 2500, 3000] as const;
const SHARE_SETS = [
  [12, 16, 20, 24, 28],
  [15, 18, 20, 22, 25],
  [10, 15, 20, 25, 30],
  [16, 18, 20, 22, 24],
  [12, 18, 20, 24, 26],
  [14, 16, 20, 24, 26],
  [15, 16, 20, 24, 25],
  [12, 15, 18, 25, 30],
] as const;
const OVERALL_PERCENTS = [50, 60, 64, 75, 80] as const;
const ROW_PERCENTS = [40, 45, 50, 55, 60, 64, 65, 70, 72, 75, 80, 84, 85, 90] as const;
const ROW_RATIOS: readonly (readonly [number, number])[] = [
  [3, 4], [4, 5], [5, 6], [2, 3], [5, 4], [4, 3], [6, 5], [3, 2], [7, 8], [8, 7], [9, 10], [10, 9], [5, 7], [7, 5], [6, 7], [7, 6],
];

const PRELIMS_MODES: readonly Di007V2RecoveryMode[] = ["COLUMN_TOTAL", "COLUMN_AVERAGE", "COMBINED_TOTAL"];
const MAINS_MODES: readonly Di007V2RecoveryMode[] = [
  "COLUMN_TOTAL",
  "COLUMN_AVERAGE",
  "COMBINED_TOTAL",
  "TOTAL_RATIO_TO_A",
  "DIFFERENCE_FROM_A_TOTAL",
];

const EASY_TASKS: readonly Di007V2TaskKind[] = ["VISIBLE_ROW_COMBINED_TOTAL", "VISIBLE_ROW_DIFFERENCE"];
const MEDIUM_TASKS: readonly Di007V2TaskKind[] = [
  "RECOVER_MISSING_VALUE",
  "HIDDEN_ROW_COMBINED_TOTAL",
  "MISSING_TO_PAIRED_RATIO",
  "B_TOTAL_AS_PERCENT_OF_A_TOTAL",
  "MISSING_SHARE_OF_B_TOTAL",
  "VISIBLE_TWO_ROW_B_TOTAL",
];
const HARD_TASKS: readonly Di007V2TaskKind[] = [
  "MISSING_AS_PERCENT_OF_PAIRED_A",
  "COMBINED_HIDDEN_VISIBLE_SHARE_OF_B_TOTAL",
  "HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS",
  "HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO",
];

type Candidate = Readonly<{ text: string; misconceptionId: string; derivation: string }>;
type Draft = Readonly<{
  kind: Di007V2TaskKind;
  difficulty: Di007V2Difficulty;
  stemVariant: 0 | 1 | 2;
  stem: string;
  answer: string;
  candidates: readonly Candidate[];
  explanation: Di007V2Explanation;
  evidence: Readonly<Record<string, number>>;
}>;

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    const next = left % right;
    left = right;
    right = next;
  }
  return left || 1;
}

function gcdMany(values: readonly number[]): number {
  return values.reduce((acc, value) => gcd(acc, value), 0) || 1;
}

/** Whole-number percentage, rounded only for wrong options; correct answers are always exact. */
function formatPercent(numerator: number, denominator: number): string {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator <= 0) {
    throw new Error("DI-007 V2 received an invalid percentage state.");
  }
  const rounded = (BigInt(numerator) * 100n + BigInt(denominator) / 2n) / BigInt(denominator);
  return `${rounded}%`;
}

function exactPercent(numerator: number, denominator: number): string {
  if ((numerator * 100) % denominator !== 0) throw new Error(`DI-007 V2 percentage ${numerator}/${denominator} is not exact.`);
  return `${(numerator * 100) / denominator}%`;
}

function excessIsClean(x: number, y: number) {
  if (x === y) return false;
  const small = Math.min(x, y);
  const diff = Math.abs(x - y);
  return (diff * 100) % small === 0 && (diff * 100) / small <= 100;
}

function rowRatioIsClean(left: number, right: number) {
  const g = gcd(left, right);
  return left / g <= 12 && right / g <= 12 && left !== right;
}

type TableData = Readonly<{ a: readonly number[]; b: readonly number[]; hidden: number }>;

function buildData(seed: string): TableData {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const r = seededRandom(`${seed}:table:${attempt}`);
    const totalB = pick(r, TOTAL_B);
    const shares = shuffle(r, pick(r, SHARE_SETS));
    const b = shares.map((share) => (totalB * share) / 100);
    const hiddenChoices = INDEXES.filter((i) => INDEXES.some((j) => j !== i && excessIsClean(b[i]!, b[j]!)));
    if (!hiddenChoices.length) continue;
    const hidden = pick(r, hiddenChoices);
    const overallChoices = OVERALL_PERCENTS.filter((p) => (totalB * 100) % p === 0);
    if (!overallChoices.length) continue;
    const totalA = (totalB * 100) / pick(r, overallChoices);
    const rowChoices = ROW_PERCENTS.filter((p) => (b[hidden]! * 100) % p === 0);
    if (!rowChoices.length) continue;
    const aHidden = (b[hidden]! * 100) / pick(r, rowChoices);
    const visible = INDEXES.filter((i) => i !== hidden);
    const visibleB = visible.reduce((sum, i) => sum + b[i]!, 0);
    const extra = totalA - totalB - (aHidden - b[hidden]!);
    if (extra < 0.15 * visibleB || extra > 1.2 * visibleB) continue;

    const weights = visible.map((i) => b[i]! * (0.6 + 0.8 * r()));
    const weightSum = weights.reduce((sum, w) => sum + w, 0);
    const extras = weights.map((w) => Math.round((extra * w) / weightSum));
    extras[extras.length - 1] = extra - extras.slice(0, -1).reduce((sum, e) => sum + e, 0);
    const inRange = (e: number, bv: number) => e >= Math.ceil(0.1 * bv) && e <= 1.5 * bv;
    if (!extras.every((e, k) => inRange(e, b[visible[k]!]!))) continue;

    // Where possible, make one visible row's sum a clean multiple of the hidden row's sum.
    const hiddenSum = aHidden + b[hidden]!;
    const order = shuffle(r, visible.map((_, k) => k));
    const ratios = shuffle(r, ROW_RATIOS);
    outer: for (const k of order) {
      for (const [n, d] of ratios) {
        if ((hiddenSum * d) % n !== 0) continue;
        const target = (hiddenSum * d) / n;
        const newExtra = target - 2 * b[visible[k]!]!;
        const delta = newExtra - extras[k]!;
        const absorber = order.find((m) => m !== k && inRange(extras[m]! - delta, b[visible[m]!]!));
        if (absorber === undefined || !inRange(newExtra, b[visible[k]!]!)) continue;
        extras[k] = newExtra;
        extras[absorber] = extras[absorber]! - delta;
        break outer;
      }
    }

    const a = INDEXES.map((i) => (i === hidden ? aHidden : b[i]! + extras[visible.indexOf(i)]!));
    if (new Set(a).size !== 5) continue;
    return { a, b, hidden };
  }
  throw new Error(`DI-007 V2 could not build a table for seed ${seed}.`);
}

type Facts = Readonly<{
  data: TableData;
  totalA: number;
  totalB: number;
  hiddenB: number;
  visibleBTotal: number;
  condition: Di007V2AggregateCondition;
}>;

function conditionFor(mode: Di007V2RecoveryMode, totalA: number, totalB: number): Omit<Di007V2AggregateCondition, "learnerText"> {
  switch (mode) {
    case "COLUMN_TOTAL":
      return { mode, value: totalB };
    case "COLUMN_AVERAGE":
      return { mode, value: totalB / 5 };
    case "COMBINED_TOTAL":
      return { mode, value: totalA + totalB };
    case "TOTAL_RATIO_TO_A": {
      const g = gcd(totalB, totalA);
      return { mode, numerator: totalB / g, denominator: totalA / g };
    }
    case "DIFFERENCE_FROM_A_TOTAL":
      return { mode, direction: "BELOW", value: totalA - totalB };
  }
}

function conditionText(lang: MissingLang, w: MissingWords, c: Omit<Di007V2AggregateCondition, "learnerText">): string {
  const across = acrossAll(lang, w);
  const totA = totalOf(lang, w.aPl);
  const totB = totalOf(lang, w.bPl);
  const totR = totalOf(lang, w.rPl);
  const numB = numOf(lang, w.bPl);
  const en = lang === "en";
  const hi = lang === "hi";
  switch (c.mode) {
    case "COLUMN_TOTAL":
      return en ? `${cap(across)}, ${totB} is ${c.value}.` : hi ? `${across} ${totB} ${c.value} है।` : `${across} ${totB} ${c.value} ਹੈ।`;
    case "COLUMN_AVERAGE":
      return en ? `On average, ${numB} ${w.per} is ${c.value}.` : hi ? `औसतन ${w.per} ${numB} ${c.value} है।` : `ਔਸਤਨ ${w.per} ${numB} ${c.value} ਹੈ।`;
    case "COMBINED_TOTAL":
      return en
        ? `${cap(across)}, ${totA} and ${totB} add up to ${c.value}.`
        : hi ? `${across} ${totA} और ${totB} का योग ${c.value} है।` : `${across} ${totA} ਅਤੇ ${totB} ਦਾ ਜੋੜ ${c.value} ਹੈ।`;
    case "TOTAL_RATIO_TO_A":
      return en
        ? `${cap(across)}, ${totB} and ${totA} are in the ratio ${c.numerator}:${c.denominator}.`
        : hi
          ? `${across} ${totB} और ${totA} का अनुपात ${c.numerator}:${c.denominator} है।`
          : `${across} ${totB} ਅਤੇ ${totA} ਦਾ ਅਨੁਪਾਤ ${c.numerator}:${c.denominator} ਹੈ।`;
    case "DIFFERENCE_FROM_A_TOTAL":
      return en ? `${cap(across)}, ${totR} is ${c.value}.` : hi ? `${across} ${totR} ${c.value} है।` : `${across} ${totR} ${c.value} ਹੈ।`;
  }
}

function recoverBTotal(stimulus: Di007V2Stimulus): number {
  const totalA = stimulus.points.reduce((sum, point) => sum + point.seriesA, 0);
  const condition = stimulus.aggregateCondition;
  switch (condition.mode) {
    case "COLUMN_TOTAL":
      return condition.value!;
    case "COLUMN_AVERAGE":
      return condition.value! * stimulus.points.length;
    case "COMBINED_TOTAL":
      return condition.value! - totalA;
    case "TOTAL_RATIO_TO_A": {
      const numerator = totalA * condition.numerator!;
      if (numerator % condition.denominator! !== 0) throw new Error("DI-007 V2 ratio recovery must be integral.");
      return numerator / condition.denominator!;
    }
    case "DIFFERENCE_FROM_A_TOTAL":
      return condition.direction === "ABOVE" ? totalA + condition.value! : totalA - condition.value!;
  }
}

function recoverMissing(stimulus: Di007V2Stimulus): number {
  const totalB = recoverBTotal(stimulus);
  const visibleB = stimulus.points.reduce(
    (sum, point, index) => index === stimulus.hiddenIndex ? sum : sum + point.seriesB,
    0,
  );
  return totalB - visibleB;
}

function buildStimulus(seed: string, profile: Di007V2ExamProfile, lang: MissingLang): Di007V2Stimulus {
  const context = pick(seededRandom(`${seed}:context`), MISSING_CONTEXTS);
  const w = context.words[lang];
  const data = buildData(seed);
  const totalA = data.a.reduce((sum, value) => sum + value, 0);
  const totalB = data.b.reduce((sum, value) => sum + value, 0);
  const allowedModes = profile === "BANKING_PRELIMS" ? PRELIMS_MODES : MAINS_MODES;
  const mode = pick(seededRandom(`${seed}:${profile}:recovery-mode`), allowedModes);
  const base = conditionFor(mode, totalA, totalB);
  const learnerText = conditionText(lang, w, base);
  return {
    kind: "MISSING_TABLE",
    contextId: context.id,
    title: w.title,
    instruction: missingInstruction(lang, w, learnerText),
    rowLabel: w.rowHeader,
    seriesALabel: w.colA,
    seriesBLabel: w.colB,
    seriesAMeasure: numOf(lang, w.aPl),
    seriesBMeasure: numOf(lang, w.bPl),
    unit: w.unit,
    points: w.rows.map((row, index) => ({
      label: row.table,
      seriesA: data.a[index]!,
      seriesB: data.b[index]!,
      displaySeriesB: index === data.hidden ? "?" as const : data.b[index]!,
    })),
    hiddenIndex: data.hidden,
    aggregateCondition: { ...base, learnerText },
  };
}

type Slots = Readonly<{
  lang: MissingLang;
  w: MissingWords;
  A: string;
  B: string;
  R: string;
  totA: string;
  totB: string;
  across: string;
  allTotB: string;
  at: (i: number) => string;
  nm: (i: number) => string;
  e: string;
}>;

function slots(lang: MissingLang, w: MissingWords): Slots {
  return {
    lang,
    w,
    A: numOf(lang, w.aPl),
    B: numOf(lang, w.bPl),
    R: numOf(lang, w.rPl),
    totA: totalOf(lang, w.aPl),
    totB: totalOf(lang, w.bPl),
    across: acrossAll(lang, w),
    allTotB: allTotalB(lang, w),
    at: (i) => w.rows[i]!.at,
    nm: (i) => w.rows[i]!.name,
    e: lang === "en" ? "." : "।",
  };
}

function tri(lang: MissingLang, en: readonly string[], hi: readonly string[], pa: readonly string[]) {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

function sumStem(s: Slots, i: number, v: 0 | 1 | 2) {
  const { A, B } = s;
  const at = s.at(i);
  return tri(s.lang, [
    `What is the sum of ${A} and ${B} ${at}?`,
    `${cap(at)}, what do ${A} and ${B} add up to?`,
    `Taking ${A} and ${B} together, what is the total ${at}?`,
  ], [
    `${at} ${A} और ${B} का योग कितना है?`,
    `${at} ${A} और ${B} को मिलाकर कुल कितना होता है?`,
    `${at} ${A} तथा ${B} का योग क्या है?`,
  ], [
    `${at} ${A} ਅਤੇ ${B} ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੈ?`,
    `${at} ${A} ਅਤੇ ${B} ਨੂੰ ਮਿਲਾ ਕੇ ਕੁੱਲ ਕਿੰਨਾ ਬਣਦਾ ਹੈ?`,
    `${at} ${A} ਤੇ ${B} ਦਾ ਜੋੜ ਕੀ ਹੈ?`,
  ])[v]!;
}

function stemFor(s: Slots, kind: Di007V2TaskKind, v: 0 | 1 | 2, h: number, i: number, j: number): string {
  const { A, B, R, totA, totB, across, allTotB, lang } = s;
  const at = s.at;
  const nm = s.nm;
  switch (kind) {
    case "VISIBLE_ROW_COMBINED_TOTAL":
      return sumStem(s, i, v);
    case "HIDDEN_ROW_COMBINED_TOTAL":
      return sumStem(s, h, ((v + 1) % 3) as 0 | 1 | 2);
    case "VISIBLE_ROW_DIFFERENCE":
      return tri(lang, [
        `What is ${R} ${at(i)}?`,
        `${cap(at(i))}, by how much does ${A} exceed ${B}?`,
        `How many ${s.w.rPl} were there ${at(i)}?`,
      ], [
        `${at(i)} ${R} कितनी है?`,
        `${at(i)} ${A}, ${B} से कितनी अधिक है?`,
        `${at(i)} ${A} और ${B} में कितना अंतर है?`,
      ], [
        `${at(i)} ${R} ਕਿੰਨੀ ਹੈ?`,
        `${at(i)} ${A}, ${B} ਤੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`,
        `${at(i)} ${A} ਅਤੇ ${B} ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`,
      ])[v]!;
    case "RECOVER_MISSING_VALUE":
      return tri(lang, [
        `What is ${B} ${at(h)}?`,
        `Which number should replace the question mark in the row for ${nm(h)}?`,
        `${cap(at(h))}, how many ${s.w.bPl} were there?`,
      ], [
        `${at(h)} ${B} कितनी है?`,
        `तालिका में ${nm(h)} वाली पंक्ति में प्रश्नचिह्न की जगह कौन-सी संख्या आएगी?`,
        `${at(h)} ${B} क्या है, जो तालिका में नहीं दी गई है?`,
      ], [
        `${at(h)} ${B} ਕਿੰਨੀ ਹੈ?`,
        `ਸਾਰਣੀ ਵਿੱਚ ${nm(h)} ਵਾਲੀ ਕਤਾਰ ਵਿੱਚ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਦੀ ਥਾਂ ਕਿਹੜੀ ਸੰਖਿਆ ਆਵੇਗੀ?`,
        `${at(h)} ${B} ਕੀ ਹੈ, ਜੋ ਸਾਰਣੀ ਵਿੱਚ ਨਹੀਂ ਦਿੱਤੀ ਗਈ?`,
      ])[v]!;
    case "MISSING_TO_PAIRED_RATIO":
      return tri(lang, [
        `${cap(at(h))}, what is the ratio of ${B} to ${A}?`,
        `What is the ratio of ${B} to ${A} ${at(h)}?`,
        `${cap(at(h))}, in what ratio do ${B} and ${A} stand?`,
      ], [
        `${at(h)} ${B} और ${A} का अनुपात क्या है?`,
        `${at(h)} ${B} का ${A} से अनुपात कितना है?`,
        `${at(h)} ${B} तथा ${A} किस अनुपात में हैं?`,
      ], [
        `${at(h)} ${B} ਅਤੇ ${A} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        `${at(h)} ${B} ਦਾ ${A} ਨਾਲ ਅਨੁਪਾਤ ਕਿੰਨਾ ਹੈ?`,
        `${at(h)} ${B} ਅਤੇ ${A} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`,
      ])[v]!;
    case "B_TOTAL_AS_PERCENT_OF_A_TOTAL":
      return tri(lang, [
        `${cap(across)}, ${totB} is what percentage of ${totA}?`,
        `${cap(across)}, what percentage of ${totA} is ${totB}?`,
        `What is ${totB} ${across} as a percentage of ${totA}?`,
      ], [
        `${across} ${totB}, ${totA} का कितना प्रतिशत है?`,
        `${across} ${totA} का कितना प्रतिशत ${totB} है?`,
        `${across} ${totA} की तुलना में ${totB} कितने प्रतिशत है?`,
      ], [
        `${across} ${totB}, ${totA} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
        `${across} ${totA} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${totB} ਹੈ?`,
        `${across} ${totA} ਦੇ ਮੁਕਾਬਲੇ ${totB} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      ])[v]!;
    case "MISSING_SHARE_OF_B_TOTAL":
      return tri(lang, [
        `${cap(B)} ${at(h)} is what percentage of ${allTotB}?`,
        `${cap(at(h))}, ${B} is what percentage of ${allTotB}?`,
        `What is ${B} ${at(h)} as a percentage of ${allTotB}?`,
      ], [
        `${at(h)} ${B}, ${allTotB} का कितना प्रतिशत है?`,
        `${at(h)} ${B} ${allTotB} के कितने प्रतिशत के बराबर है?`,
        `${allTotB} की तुलना में ${at(h)} ${B} कितने प्रतिशत है?`,
      ], [
        `${at(h)} ${B}, ${allTotB} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
        `${at(h)} ${B} ${allTotB} ਦੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਬਰਾਬਰ ਹੈ?`,
        `${allTotB} ਦੇ ਮੁਕਾਬਲੇ ${at(h)} ${B} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      ])[v]!;
    case "VISIBLE_TWO_ROW_B_TOTAL":
      return tri(lang, [
        `What is ${B} ${at(i)} and ${at(j)} taken together?`,
        `Taking ${nm(i)} and ${nm(j)} together, what is ${B}?`,
        `How many ${s.w.bPl} were there ${at(i)} and ${at(j)} together?`,
      ], [
        `${at(i)} और ${at(j)} मिलाकर ${B} कितनी है?`,
        `${nm(i)} और ${nm(j)} को एक साथ लेने पर ${B} कितनी है?`,
        `${at(i)} तथा ${at(j)} कुल मिलाकर ${B} क्या है?`,
      ], [
        `${at(i)} ਅਤੇ ${at(j)} ਮਿਲਾ ਕੇ ${B} ਕਿੰਨੀ ਹੈ?`,
        `${nm(i)} ਅਤੇ ${nm(j)} ਨੂੰ ਇਕੱਠੇ ਲੈਣ ਉੱਤੇ ${B} ਕਿੰਨੀ ਹੈ?`,
        `${at(i)} ਤੇ ${at(j)} ਕੁੱਲ ਮਿਲਾ ਕੇ ${B} ਕੀ ਹੈ?`,
      ])[v]!;
    case "MISSING_AS_PERCENT_OF_PAIRED_A":
      return tri(lang, [
        `${cap(at(h))}, ${B} is what percentage of ${A}?`,
        `${cap(at(h))}, what percentage of ${A} is ${B}?`,
        `${cap(at(h))}, what is ${B} as a percentage of ${A}?`,
      ], [
        `${at(h)} ${B}, ${A} का कितना प्रतिशत है?`,
        `${at(h)} ${A} का कितना प्रतिशत ${B} है?`,
        `${at(h)} ${A} की तुलना में ${B} कितने प्रतिशत है?`,
      ], [
        `${at(h)} ${B}, ${A} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
        `${at(h)} ${A} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${B} ਹੈ?`,
        `${at(h)} ${A} ਦੇ ਮੁਕਾਬਲੇ ${B} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      ])[v]!;
    case "COMBINED_HIDDEN_VISIBLE_SHARE_OF_B_TOTAL":
      return tri(lang, [
        `${cap(B)} ${at(h)} and ${at(i)} together is what percentage of ${allTotB}?`,
        `Taking ${nm(h)} and ${nm(i)} together, ${B} is what percentage of ${allTotB}?`,
        `What percentage of ${allTotB} comes from ${nm(h)} and ${nm(i)} together?`,
      ], [
        `${at(h)} और ${at(i)} मिलाकर ${B}, ${allTotB} का कितना प्रतिशत है?`,
        `${nm(h)} और ${nm(i)} को एक साथ लेने पर ${B}, ${allTotB} का कितना प्रतिशत है?`,
        `${allTotB} का कितना प्रतिशत ${nm(h)} और ${nm(i)} से आता है?`,
      ], [
        `${at(h)} ਅਤੇ ${at(i)} ਮਿਲਾ ਕੇ ${B}, ${allTotB} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
        `${nm(h)} ਅਤੇ ${nm(i)} ਨੂੰ ਇਕੱਠੇ ਲੈਣ ਉੱਤੇ ${B}, ${allTotB} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
        `${allTotB} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${nm(h)} ਅਤੇ ${nm(i)} ਤੋਂ ਆਉਂਦਾ ਹੈ?`,
      ])[v]!;
    case "HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS": {
      // i = larger row, j = smaller row
      return tri(lang, [
        `${cap(B)} ${at(i)} is what percentage more than that ${at(j)}?`,
        `By what percentage does ${B} ${at(i)} exceed that ${at(j)}?`,
        `Compared with ${nm(j)}, by what percentage is ${B} higher ${at(i)}?`,
      ], [
        `${at(i)} ${B}, ${nm(j)} की तुलना में कितने प्रतिशत अधिक है?`,
        `${nm(j)} की तुलना में ${at(i)} ${B} कितने प्रतिशत ज़्यादा है?`,
        `${at(i)} ${B} ${nm(j)} से कितने प्रतिशत अधिक है?`,
      ], [
        `${at(i)} ${B}, ${nm(j)} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
        `${nm(j)} ਦੇ ਮੁਕਾਬਲੇ ${at(i)} ${B} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਜ਼ਿਆਦਾ ਹੈ?`,
        `${at(i)} ${B} ${nm(j)} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
      ])[v]!;
    }
    case "HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO":
      return tri(lang, [
        `What is the ratio of the sum of ${A} and ${B} ${at(h)} to the same sum ${at(i)}?`,
        `${cap(A)} and ${B} are added for ${nm(h)} and for ${nm(i)}. In what ratio are the two sums?`,
        `In what ratio is the sum of ${A} and ${B} ${at(h)} to that ${at(i)}?`,
      ], [
        `${at(h)} ${A} और ${B} के योग का, ${at(i)} इसी योग से अनुपात क्या है?`,
        `${nm(h)} और ${nm(i)} के लिए ${A} तथा ${B} को जोड़ने पर मिले दोनों योग किस अनुपात में हैं?`,
        `${at(h)} और ${at(i)}, ${A} व ${B} के योग किस अनुपात में हैं?`,
      ], [
        `${at(h)} ${A} ਅਤੇ ${B} ਦੇ ਜੋੜ ਦਾ, ${at(i)} ਇਸੇ ਜੋੜ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        `${nm(h)} ਅਤੇ ${nm(i)} ਲਈ ${A} ਤੇ ${B} ਨੂੰ ਜੋੜਨ ਨਾਲ ਮਿਲੇ ਦੋਵੇਂ ਜੋੜ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`,
        `${at(h)} ਅਤੇ ${at(i)}, ${A} ਤੇ ${B} ਦੇ ਜੋੜ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?`,
      ])[v]!;
  }
}

const KEY_IDEAS: Readonly<Record<Di007V2TaskKind, Readonly<Record<MissingLang, string>>>> = {
  VISIBLE_ROW_COMBINED_TOTAL: {
    en: "Both numbers for this row are given in the table, so their sum is all that is needed.",
    hi: "इस पंक्ति की दोनों संख्याएँ तालिका में दी हैं, इसलिए केवल उनका योग चाहिए।",
    pa: "ਇਸ ਕਤਾਰ ਦੀਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਸਾਰਣੀ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਚਾਹੀਦਾ ਹੈ।",
  },
  VISIBLE_ROW_DIFFERENCE: {
    en: "The second column is a part of the first, so the rest is the first column minus the second in the same row.",
    hi: "दूसरा स्तंभ पहले स्तंभ का ही एक हिस्सा है, इसलिए बाकी संख्या उसी पंक्ति में दोनों का अंतर है।",
    pa: "ਦੂਜਾ ਕਾਲਮ ਪਹਿਲੇ ਕਾਲਮ ਦਾ ਹੀ ਇੱਕ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਬਾਕੀ ਸੰਖਿਆ ਉਸੇ ਕਤਾਰ ਵਿੱਚ ਦੋਹਾਂ ਦਾ ਅੰਤਰ ਹੈ।",
  },
  RECOVER_MISSING_VALUE: {
    en: "The fact given with the table fixes the column total; taking away the four known entries leaves the missing one.",
    hi: "तालिका के साथ दी गई जानकारी से स्तंभ का कुल मिलता है; उसमें से चार ज्ञात संख्याएँ घटाने पर छूटी हुई संख्या बचती है।",
    pa: "ਸਾਰਣੀ ਨਾਲ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਤੋਂ ਕਾਲਮ ਦਾ ਕੁੱਲ ਮਿਲਦਾ ਹੈ; ਉਸ ਵਿੱਚੋਂ ਚਾਰ ਜਾਣੀਆਂ ਸੰਖਿਆਵਾਂ ਘਟਾਉਣ ਨਾਲ ਛੁੱਟੀ ਸੰਖਿਆ ਬਚਦੀ ਹੈ।",
  },
  HIDDEN_ROW_COMBINED_TOTAL: {
    en: "The row sum needs the missing entry, which comes from the column total given with the table.",
    hi: "पंक्ति के योग के लिए छूटी हुई संख्या चाहिए, जो तालिका के साथ दिए स्तंभ के कुल से मिलती है।",
    pa: "ਕਤਾਰ ਦੇ ਜੋੜ ਲਈ ਛੁੱਟੀ ਸੰਖਿਆ ਚਾਹੀਦੀ ਹੈ, ਜੋ ਸਾਰਣੀ ਨਾਲ ਦਿੱਤੇ ਕਾਲਮ ਦੇ ਕੁੱਲ ਤੋਂ ਮਿਲਦੀ ਹੈ।",
  },
  MISSING_TO_PAIRED_RATIO: {
    en: "Once the missing entry is known, write the two numbers of that row in the order asked and divide both by their HCF.",
    hi: "छूटी हुई संख्या मिलने पर उस पंक्ति की दोनों संख्याएँ पूछे गए क्रम में लिखकर दोनों को उनके म.स.प. से भाग दीजिए।",
    pa: "ਛੁੱਟੀ ਸੰਖਿਆ ਮਿਲਣ ਉੱਤੇ ਉਸ ਕਤਾਰ ਦੀਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖ ਕੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਵੰਡੋ।",
  },
  B_TOTAL_AS_PERCENT_OF_A_TOTAL: {
    en: "Only the two column totals are needed, so the missing entry itself never has to be worked out.",
    hi: "केवल दोनों स्तंभों के कुल चाहिए, इसलिए छूटी हुई संख्या अलग से निकालने की ज़रूरत नहीं है।",
    pa: "ਸਿਰਫ਼ ਦੋਵੇਂ ਕਾਲਮਾਂ ਦੇ ਕੁੱਲ ਚਾਹੀਦੇ ਹਨ, ਇਸ ਲਈ ਛੁੱਟੀ ਸੰਖਿਆ ਵੱਖਰੀ ਲੱਭਣ ਦੀ ਲੋੜ ਨਹੀਂ।",
  },
  MISSING_SHARE_OF_B_TOTAL: {
    en: "A share of the column total is (part ÷ column total) × 100, and the part here is the missing entry.",
    hi: "स्तंभ के कुल में किसी हिस्से का प्रतिशत = (हिस्सा ÷ स्तंभ का कुल) × 100; यहाँ हिस्सा छूटी हुई संख्या है।",
    pa: "ਕਾਲਮ ਦੇ ਕੁੱਲ ਵਿੱਚ ਕਿਸੇ ਹਿੱਸੇ ਦਾ ਪ੍ਰਤੀਸ਼ਤ = (ਹਿੱਸਾ ÷ ਕਾਲਮ ਦਾ ਕੁੱਲ) × 100; ਇੱਥੇ ਹਿੱਸਾ ਛੁੱਟੀ ਸੰਖਿਆ ਹੈ।",
  },
  VISIBLE_TWO_ROW_B_TOTAL: {
    en: "Both entries asked for are shown in the table, so the missing entry is not needed here.",
    hi: "पूछी गई दोनों संख्याएँ तालिका में दिख रही हैं, इसलिए यहाँ छूटी हुई संख्या की ज़रूरत नहीं है।",
    pa: "ਪੁੱਛੀਆਂ ਗਈਆਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਸਾਰਣੀ ਵਿੱਚ ਦਿਸਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਇੱਥੇ ਛੁੱਟੀ ਸੰਖਿਆ ਦੀ ਲੋੜ ਨਹੀਂ।",
  },
  MISSING_AS_PERCENT_OF_PAIRED_A: {
    en: "The missing entry is divided by the other number in its own row and multiplied by 100.",
    hi: "छूटी हुई संख्या को उसी पंक्ति की दूसरी संख्या से भाग देकर 100 से गुणा करना है।",
    pa: "ਛੁੱਟੀ ਸੰਖਿਆ ਨੂੰ ਉਸੇ ਕਤਾਰ ਦੀ ਦੂਜੀ ਸੰਖਿਆ ਨਾਲ ਵੰਡ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰਨਾ ਹੈ।",
  },
  COMBINED_HIDDEN_VISIBLE_SHARE_OF_B_TOTAL: {
    en: "Add the missing entry to the other entry asked for, and compare that sum with the column total.",
    hi: "छूटी हुई संख्या और दूसरी पूछी गई संख्या का योग लेकर उसकी तुलना स्तंभ के कुल से करनी है।",
    pa: "ਛੁੱਟੀ ਸੰਖਿਆ ਅਤੇ ਦੂਜੀ ਪੁੱਛੀ ਗਈ ਸੰਖਿਆ ਦਾ ਜੋੜ ਲੈ ਕੇ ਉਸ ਦੀ ਤੁਲਨਾ ਕਾਲਮ ਦੇ ਕੁੱਲ ਨਾਲ ਕਰਨੀ ਹੈ।",
  },
  HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS: {
    en: "\"What percentage more\" is measured on the smaller number: (difference ÷ smaller number) × 100.",
    hi: "\"कितने प्रतिशत अधिक\" हमेशा छोटी संख्या के आधार पर निकलता है: (अंतर ÷ छोटी संख्या) × 100।",
    pa: "\"ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ\" ਹਮੇਸ਼ਾ ਛੋਟੀ ਸੰਖਿਆ ਦੇ ਆਧਾਰ ਉੱਤੇ ਨਿਕਲਦਾ ਹੈ: (ਅੰਤਰ ÷ ਛੋਟੀ ਸੰਖਿਆ) × 100।",
  },
  HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO: {
    en: "Each row sum uses both columns of that row, and one of the two sums needs the missing entry.",
    hi: "हर पंक्ति के योग में उस पंक्ति के दोनों स्तंभ आते हैं, और इनमें से एक योग के लिए छूटी हुई संख्या चाहिए।",
    pa: "ਹਰ ਕਤਾਰ ਦੇ ਜੋੜ ਵਿੱਚ ਉਸ ਕਤਾਰ ਦੇ ਦੋਵੇਂ ਕਾਲਮ ਆਉਂਦੇ ਹਨ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਜੋੜ ਲਈ ਛੁੱਟੀ ਸੰਖਿਆ ਚਾਹੀਦੀ ਹੈ।",
  },
};

function hcfNote(lang: MissingLang, g: number) {
  if (g <= 1) return "";
  return lang === "en" ? ` (dividing both by ${g})` : lang === "hi" ? ` (दोनों को ${g} से भाग देकर)` : ` (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`;
}

function eq(s: Slots, label: string, expr: string, value: string | number) {
  return `${s.lang === "en" ? cap(label) : label} = ${expr} = ${value}${s.e}`;
}

function totalALine(s: Slots, stimulus: Di007V2Stimulus, totalA: number) {
  return eq(s, s.totA, stimulus.points.map((p) => p.seriesA).join(" + "), totalA);
}

/** Lines that give the second-column total from the fact stated with the table. */
function totalBLines(s: Slots, stimulus: Di007V2Stimulus, totalA: number, totalB: number): string[] {
  const c = stimulus.aggregateCondition;
  switch (c.mode) {
    case "COLUMN_TOTAL":
      return [`${s.lang === "en" ? cap(s.totB) : s.totB} = ${totalB} ${s.lang === "en" ? "(given)" : s.lang === "hi" ? "(दी गई है)" : "(ਦਿੱਤੀ ਗਈ ਹੈ)"}${s.e}`];
    case "COLUMN_AVERAGE":
      return [eq(s, s.totB, `5 × ${c.value}`, totalB)];
    case "COMBINED_TOTAL":
      return [totalALine(s, stimulus, totalA), eq(s, s.totB, `${c.value} − ${totalA}`, totalB)];
    case "TOTAL_RATIO_TO_A":
      return [totalALine(s, stimulus, totalA), eq(s, s.totB, `${totalA} × ${c.numerator} ÷ ${c.denominator}`, totalB)];
    case "DIFFERENCE_FROM_A_TOTAL":
      return [totalALine(s, stimulus, totalA), eq(s, s.totB, `${totalA} − ${c.value}`, totalB)];
  }
}

function recoveryLines(s: Slots, stimulus: Di007V2Stimulus, totalA: number, totalB: number, hidden: number): string[] {
  const h = stimulus.hiddenIndex;
  const known = stimulus.points.filter((_, i) => i !== h).map((p) => p.seriesB);
  const knownSum = known.reduce((sum, value) => sum + value, 0);
  const knownLine = s.lang === "en"
    ? `The four known entries for ${s.w.bPl}: ${known.join(" + ")} = ${knownSum}.`
    : s.lang === "hi"
      ? `${s.w.bPl} की चार ज्ञात संख्याएँ: ${known.join(" + ")} = ${knownSum}।`
      : `${s.w.bPl} ਦੀਆਂ ਚਾਰ ਜਾਣੀਆਂ ਸੰਖਿਆਵਾਂ: ${known.join(" + ")} = ${knownSum}।`;
  const missingLine = s.lang === "en"
    ? `${cap(s.B)} ${s.at(h)} = ${totalB} − ${knownSum} = ${hidden}.`
    : `${s.at(h)} ${s.B} = ${totalB} − ${knownSum} = ${hidden}${s.e}`;
  return [...totalBLines(s, stimulus, totalA, totalB), knownLine, missingLine];
}

function rowLine(s: Slots, stimulus: Di007V2Stimulus, i: number, b: number) {
  const p = stimulus.points[i]!;
  const and = s.lang === "en" ? "and" : s.lang === "hi" ? "और" : "ਅਤੇ";
  return `${s.lang === "en" ? cap(s.at(i)) : s.at(i)}: ${s.A} = ${p.seriesA} ${and} ${s.B} = ${b}${s.e}`;
}

function word(s: Slots, en: string, hi: string, pa: string) {
  return s.lang === "en" ? en : s.lang === "hi" ? hi : pa;
}

function chooseVisible(seed: string, stimulus: Di007V2Stimulus, salt: string, allowed?: (i: number) => boolean): number {
  const visible = INDEXES.filter((index) => index !== stimulus.hiddenIndex && (!allowed || allowed(index)));
  if (!visible.length) throw new Error(`DI-007 V2 found no visible row for ${salt}.`);
  return pick(seededRandom(`${seed}:${salt}`), visible);
}

function chooseTwoVisible(seed: string, stimulus: Di007V2Stimulus, salt: string): [number, number] {
  const visible = shuffle(seededRandom(`${seed}:${salt}`), INDEXES.filter((index) => index !== stimulus.hiddenIndex));
  const [x, y] = [visible[0]!, visible[1]!];
  return x < y ? [x, y] : [y, x];
}

function excessRows(stimulus: Di007V2Stimulus, hidden: number) {
  return INDEXES.filter((i) => i !== stimulus.hiddenIndex && excessIsClean(hidden, stimulus.points[i]!.seriesB));
}

function ratioRows(stimulus: Di007V2Stimulus, hidden: number) {
  const hp = stimulus.points[stimulus.hiddenIndex]!;
  return INDEXES.filter((i) => {
    if (i === stimulus.hiddenIndex) return false;
    const p = stimulus.points[i]!;
    return rowRatioIsClean(hp.seriesA + hidden, p.seriesA + p.seriesB);
  });
}

function stemVariant(seed: string, kind: Di007V2TaskKind): 0 | 1 | 2 {
  return (hashSeed(`${seed}:${kind}:stem`) % 3) as 0 | 1 | 2;
}

function buildDraftForTask(seed: string, stimulus: Di007V2Stimulus, kind: Di007V2TaskKind, s: Slots): Draft {
  const h = stimulus.hiddenIndex;
  const hiddenPoint = stimulus.points[h]!;
  const hidden = recoverMissing(stimulus);
  const totalA = stimulus.points.reduce((sum, point) => sum + point.seriesA, 0);
  const totalB = recoverBTotal(stimulus);
  const visibleBTotal = totalB - hidden;
  const v = stemVariant(seed, kind);
  const keyIdea = KEY_IDEAS[kind][s.lang];
  const recovery = () => recoveryLines(s, stimulus, totalA, totalB, hidden);
  const fallbackScale = gcdMany(stimulus.points.flatMap((point) => [point.seriesA, point.seriesB]));

  const visibleIndex = kind === "HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS"
    ? chooseVisible(seed, stimulus, `${kind}:visible`, (i) => excessIsClean(hidden, stimulus.points[i]!.seriesB))
    : kind === "HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO"
      ? chooseVisible(seed, stimulus, `${kind}:visible`, (i) => ratioRows(stimulus, hidden).includes(i as 0))
      : chooseVisible(seed, stimulus, `${kind}:visible`);
  const vp = stimulus.points[visibleIndex]!;
  const [vi, vj] = chooseTwoVisible(seed, stimulus, `${kind}:pair`);
  const hiddenRowTotal = hiddenPoint.seriesA + hidden;
  const visibleRowTotal = vp.seriesA + vp.seriesB;
  const stem = (i = visibleIndex, j = -1) => stemFor(s, kind, v, h, i, j);

  switch (kind) {
    case "VISIBLE_ROW_COMBINED_TOTAL": {
      const combined = vp.seriesA + vp.seriesB;
      return {
        kind, difficulty: "Easy", stemVariant: v, stem: stem(), answer: String(combined),
        candidates: [
          { text: String(vp.seriesA), misconceptionId: "USE_A_ONLY", derivation: "Uses only the first column of the row." },
          { text: String(vp.seriesB), misconceptionId: "USE_B_ONLY", derivation: "Uses only the second column of the row." },
          { text: String(vp.seriesA - vp.seriesB), misconceptionId: "SUBTRACT_ROW_VALUES", derivation: "Subtracts instead of adding." },
          { text: String(stimulus.points[vi]!.seriesA + stimulus.points[vi]!.seriesB), misconceptionId: "USE_OTHER_ROW_TOTAL_1", derivation: "Adds another row." },
          { text: String(stimulus.points[vj]!.seriesA + stimulus.points[vj]!.seriesB), misconceptionId: "USE_OTHER_ROW_TOTAL_2", derivation: "Adds a different row." },
          { text: String(combined + fallbackScale), misconceptionId: "ONE_STEP_ADDITION_SLIP", derivation: "Addition slip." },
        ],
        explanation: { keyIdea, steps: [rowLine(s, stimulus, visibleIndex, vp.seriesB), `${word(s, "Sum", "योग", "ਜੋੜ")} = ${vp.seriesA} + ${vp.seriesB} = ${combined}${s.e}`] },
        evidence: { visibleIndex },
      };
    }

    case "VISIBLE_ROW_DIFFERENCE": {
      const difference = vp.seriesA - vp.seriesB;
      return {
        kind, difficulty: "Easy", stemVariant: v, stem: stem(), answer: String(difference),
        candidates: [
          { text: String(vp.seriesA + vp.seriesB), misconceptionId: "ADD_ROW_VALUES", derivation: "Adds instead of subtracting." },
          { text: String(vp.seriesA), misconceptionId: "USE_A_ONLY", derivation: "Reports the first column only." },
          { text: String(vp.seriesB), misconceptionId: "USE_B_ONLY", derivation: "Reports the second column only." },
          { text: String(Math.abs(stimulus.points[vi]!.seriesA - stimulus.points[vi]!.seriesB)), misconceptionId: "USE_OTHER_ROW", derivation: "Uses another row." },
          { text: String(difference + fallbackScale), misconceptionId: "ONE_STEP_DIFFERENCE_SLIP", derivation: "Subtraction slip." },
        ],
        explanation: { keyIdea, steps: [rowLine(s, stimulus, visibleIndex, vp.seriesB), eq(s, s.R, `${vp.seriesA} − ${vp.seriesB}`, difference)] },
        evidence: { visibleIndex },
      };
    }

    case "RECOVER_MISSING_VALUE":
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(), answer: String(hidden),
        candidates: [
          { text: String(hiddenPoint.seriesA), misconceptionId: "COPY_PAIRED_A", derivation: "Copies the first-column value of the row." },
          { text: String(visibleBTotal), misconceptionId: "USE_VISIBLE_B_SUBTOTAL", derivation: "Stops at the sum of the four known entries." },
          { text: String(totalB), misconceptionId: "USE_FULL_B_TOTAL", derivation: "Reports the column total." },
          { text: String(hidden + vp.seriesB), misconceptionId: "OMIT_ONE_VISIBLE_VALUE", derivation: "Forgets to subtract one known entry." },
          { text: String(hiddenPoint.seriesA - hidden), misconceptionId: "REPORT_ROW_REST", derivation: "Reports the rest of the row instead." },
        ],
        explanation: { keyIdea, steps: recovery() },
        evidence: { hiddenIndex: h, totalB, visibleBTotal },
      };

    case "HIDDEN_ROW_COMBINED_TOTAL":
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(), answer: String(hiddenRowTotal),
        candidates: [
          { text: String(hidden), misconceptionId: "USE_MISSING_ONLY", derivation: "Reports only the missing entry." },
          { text: String(hiddenPoint.seriesA), misconceptionId: "USE_A_ONLY", derivation: "Reports only the first column." },
          { text: String(hiddenPoint.seriesA - hidden), misconceptionId: "SUBTRACT_ROW_VALUES", derivation: "Subtracts instead of adding." },
          { text: String(totalB), misconceptionId: "USE_B_TOTAL", derivation: "Uses the column total." },
          { text: String(hiddenRowTotal + fallbackScale), misconceptionId: "ONE_STEP_ROW_TOTAL_SLIP", derivation: "Addition slip." },
        ],
        explanation: { keyIdea, steps: [...recovery(), `${word(s, "Sum", "योग", "ਜੋੜ")} = ${hiddenPoint.seriesA} + ${hidden} = ${hiddenRowTotal}${s.e}`] },
        evidence: { hiddenIndex: h },
      };

    case "MISSING_TO_PAIRED_RATIO": {
      const answer = ratioDisplay(hidden, hiddenPoint.seriesA);
      const g = gcd(hidden, hiddenPoint.seriesA);
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: ratioDisplay(hiddenPoint.seriesA, hidden), misconceptionId: "REVERSE_RATIO", derivation: "Reverses the order." },
          { text: ratioDisplay(hiddenRowTotal, hiddenPoint.seriesA), misconceptionId: "USE_ROW_TOTAL_AS_B", derivation: "Uses the row sum as the first term." },
          { text: ratioDisplay(hidden, hiddenRowTotal), misconceptionId: "USE_ROW_TOTAL_AS_A", derivation: "Uses the row sum as the second term." },
          { text: ratioDisplay(hiddenPoint.seriesA - hidden, hiddenPoint.seriesA), misconceptionId: "USE_REST", derivation: "Uses the rest of the row." },
          { text: ratioDisplay(vp.seriesB, vp.seriesA), misconceptionId: "USE_VISIBLE_ROW_RATIO", derivation: "Uses another row." },
        ],
        explanation: { keyIdea, steps: [...recovery(), `${s.lang === "en" ? cap(s.B) : s.B} : ${s.A} = ${hidden} : ${hiddenPoint.seriesA} = ${answer}${hcfNote(s.lang, g)}${s.e}`] },
        evidence: { hiddenIndex: h },
      };
    }

    case "B_TOTAL_AS_PERCENT_OF_A_TOTAL": {
      const answer = exactPercent(totalB, totalA);
      const lines = totalBLines(s, stimulus, totalA, totalB);
      const withA = lines.some((line) => line.includes(stimulus.points.map((p) => p.seriesA).join(" + "))) ? lines : [totalALine(s, stimulus, totalA), ...lines];
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: formatPercent(totalA, totalB), misconceptionId: "REVERSE_TOTAL_PERCENT", derivation: "Reverses the comparison." },
          { text: formatPercent(totalB, totalA + totalB), misconceptionId: "USE_COMBINED_BASE", derivation: "Uses both columns as the base." },
          { text: formatPercent(totalA - totalB, totalA), misconceptionId: "USE_REST_SHARE", derivation: "Finds the share of the rest." },
          { text: formatPercent(visibleBTotal, totalA), misconceptionId: "OMIT_MISSING_FROM_B", derivation: "Uses only the four known entries." },
          { text: formatPercent(hidden, totalA), misconceptionId: "USE_MISSING_ONLY", derivation: "Uses only the missing entry." },
        ],
        explanation: { keyIdea, steps: [...withA, `${totalB} ÷ ${totalA} × 100 = ${answer}${s.e}`] },
        evidence: { totalA, totalB },
      };
    }

    case "MISSING_SHARE_OF_B_TOTAL": {
      const answer = exactPercent(hidden, totalB);
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: formatPercent(visibleBTotal, totalB), misconceptionId: "USE_VISIBLE_COMPLEMENT", derivation: "Finds the share of the other four rows." },
          { text: formatPercent(hidden, visibleBTotal), misconceptionId: "USE_VISIBLE_SUBTOTAL_BASE", derivation: "Uses the four known entries as the base." },
          { text: formatPercent(hiddenPoint.seriesA, totalA), misconceptionId: "USE_PAIRED_A_SHARE", derivation: "Uses the first column instead." },
          { text: formatPercent(hidden, totalA), misconceptionId: "USE_A_TOTAL_BASE", derivation: "Uses the first-column total as the base." },
          { text: formatPercent(hidden, hiddenPoint.seriesA), misconceptionId: "USE_ROW_BASE", derivation: "Uses the row's first column as the base." },
        ],
        explanation: { keyIdea, steps: [...recovery(), `${hidden} ÷ ${totalB} × 100 = ${answer}${s.e}`] },
        evidence: { hiddenIndex: h, totalB },
      };
    }

    case "VISIBLE_TWO_ROW_B_TOTAL": {
      const left = stimulus.points[vi]!.seriesB;
      const right = stimulus.points[vj]!.seriesB;
      const sum = left + right;
      const known = s.lang === "en"
        ? `${cap(s.B)}: ${s.at(vi)} = ${left}, ${s.at(vj)} = ${right}.`
        : `${s.B}: ${s.at(vi)} = ${left}, ${s.at(vj)} = ${right}${s.e}`;
      return {
        kind, difficulty: "Medium", stemVariant: v, stem: stem(vi, vj), answer: String(sum),
        candidates: [
          { text: String(left), misconceptionId: "USE_FIRST_ROW_ONLY", derivation: "Uses one row only." },
          { text: String(right), misconceptionId: "USE_SECOND_ROW_ONLY", derivation: "Uses the other row only." },
          { text: String(Math.abs(left - right)), misconceptionId: "TAKE_DIFFERENCE", derivation: "Subtracts instead of adding." },
          { text: String(stimulus.points[vi]!.seriesA + stimulus.points[vj]!.seriesA), misconceptionId: "ADD_WRONG_SERIES", derivation: "Adds the first column." },
          { text: String(sum + hidden), misconceptionId: "ADD_HIDDEN_ROW_TOO", derivation: "Adds the missing row too." },
        ],
        explanation: { keyIdea, steps: [known, `${word(s, "Sum", "योग", "ਜੋੜ")} = ${left} + ${right} = ${sum}${s.e}`] },
        evidence: { visibleI: vi, visibleJ: vj },
      };
    }

    case "MISSING_AS_PERCENT_OF_PAIRED_A": {
      const answer = exactPercent(hidden, hiddenPoint.seriesA);
      return {
        kind, difficulty: "Hard", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: formatPercent(hiddenPoint.seriesA, hidden), misconceptionId: "REVERSE_ROW_PERCENT", derivation: "Reverses the comparison." },
          { text: formatPercent(hidden, hiddenRowTotal), misconceptionId: "USE_ROW_TOTAL_BASE", derivation: "Uses the row sum as the base." },
          { text: formatPercent(hiddenPoint.seriesA - hidden, hiddenPoint.seriesA), misconceptionId: "USE_REST_SHARE", derivation: "Finds the share of the rest." },
          { text: formatPercent(totalB, totalA), misconceptionId: "USE_COLUMN_TOTAL_PERCENT", derivation: "Uses the column totals." },
          { text: formatPercent(vp.seriesB, vp.seriesA), misconceptionId: "USE_VISIBLE_ROW_PERCENT", derivation: "Uses another row." },
        ],
        explanation: { keyIdea, steps: [...recovery(), `${hidden} ÷ ${hiddenPoint.seriesA} × 100 = ${answer}${s.e}`] },
        evidence: { hiddenIndex: h, visibleIndex },
      };
    }

    case "COMBINED_HIDDEN_VISIBLE_SHARE_OF_B_TOTAL": {
      const numerator = hidden + vp.seriesB;
      const answer = exactPercent(numerator, totalB);
      return {
        kind, difficulty: "Hard", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: formatPercent(hidden, totalB), misconceptionId: "USE_HIDDEN_ONLY", derivation: "Uses only the missing entry." },
          { text: formatPercent(vp.seriesB, totalB), misconceptionId: "USE_VISIBLE_ONLY", derivation: "Uses only the other row." },
          { text: formatPercent(numerator, visibleBTotal), misconceptionId: "USE_VISIBLE_SUBTOTAL_BASE", derivation: "Uses the four known entries as the base." },
          { text: formatPercent(totalB - numerator, totalB), misconceptionId: "USE_COMPLEMENT_SHARE", derivation: "Finds the share of the other rows." },
          { text: formatPercent(hidden + vp.seriesA, totalB), misconceptionId: "MIX_SERIES_IN_NUMERATOR", derivation: "Mixes the columns." },
        ],
        explanation: { keyIdea, steps: [...recovery(), `${hidden} + ${vp.seriesB} = ${numerator}${s.e}`, `${numerator} ÷ ${totalB} × 100 = ${answer}${s.e}`] },
        evidence: { hiddenIndex: h, visibleIndex, totalB },
      };
    }

    case "HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS": {
      const larger = Math.max(hidden, vp.seriesB);
      const smaller = Math.min(hidden, vp.seriesB);
      const difference = larger - smaller;
      const answer = exactPercent(difference, smaller);
      const [li, si] = hidden > vp.seriesB ? [h, visibleIndex] : [visibleIndex, h];
      return {
        kind, difficulty: "Hard", stemVariant: v, stem: stem(li, si), answer,
        candidates: [
          { text: formatPercent(difference, larger), misconceptionId: "USE_LARGER_AS_BASE", derivation: "Uses the larger number as the base." },
          { text: formatPercent(larger, smaller), misconceptionId: "REPORT_LARGER_AS_PERCENT", derivation: "Reports the whole ratio as a percentage." },
          { text: formatPercent(smaller, larger), misconceptionId: "REVERSE_COMPARISON", derivation: "Reverses the comparison." },
          { text: formatPercent(difference, hidden + vp.seriesB), misconceptionId: "USE_PAIR_TOTAL_BASE", derivation: "Uses the sum as the base." },
          { text: formatPercent(Math.abs(hiddenPoint.seriesA - vp.seriesA), Math.min(hiddenPoint.seriesA, vp.seriesA)), misconceptionId: "COMPARE_WRONG_SERIES", derivation: "Uses the first column." },
        ],
        explanation: {
          keyIdea,
          steps: [...recovery(), `${word(s, "Difference", "अंतर", "ਅੰਤਰ")} = ${larger} − ${smaller} = ${difference}${s.e}`, `${difference} ÷ ${smaller} × 100 = ${answer}${s.e}`],
        },
        evidence: { hiddenIndex: h, visibleIndex },
      };
    }

    case "HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO": {
      const answer = ratioDisplay(hiddenRowTotal, visibleRowTotal);
      const g = gcd(hiddenRowTotal, visibleRowTotal);
      const sumWord = word(s, "sum", "योग", "ਜੋੜ");
      const sums = s.lang === "en"
        ? `${cap(s.at(h))}: ${sumWord} = ${hiddenPoint.seriesA} + ${hidden} = ${hiddenRowTotal}; ${s.at(visibleIndex)}: ${sumWord} = ${vp.seriesA} + ${vp.seriesB} = ${visibleRowTotal}.`
        : `${s.at(h)} ${sumWord} = ${hiddenPoint.seriesA} + ${hidden} = ${hiddenRowTotal}; ${s.at(visibleIndex)} ${sumWord} = ${vp.seriesA} + ${vp.seriesB} = ${visibleRowTotal}${s.e}`;
      return {
        kind, difficulty: "Hard", stemVariant: v, stem: stem(), answer,
        candidates: [
          { text: ratioDisplay(visibleRowTotal, hiddenRowTotal), misconceptionId: "REVERSE_ROW_TOTAL_RATIO", derivation: "Reverses the order." },
          { text: ratioDisplay(hidden, vp.seriesB), misconceptionId: "USE_B_ONLY", derivation: "Compares the second column only." },
          { text: ratioDisplay(hiddenPoint.seriesA, vp.seriesA), misconceptionId: "USE_A_ONLY", derivation: "Compares the first column only." },
          { text: ratioDisplay(hiddenRowTotal, vp.seriesA), misconceptionId: "MIX_ROW_TOTAL_WITH_A", derivation: "Mixes a sum with one column." },
          { text: ratioDisplay(hidden, visibleRowTotal), misconceptionId: "MIX_B_WITH_ROW_TOTAL", derivation: "Mixes one column with a sum." },
        ],
        explanation: { keyIdea, steps: [...recovery(), sums, `${hiddenRowTotal} : ${visibleRowTotal} = ${answer}${hcfNote(s.lang, g)}${s.e}`] },
        evidence: { hiddenIndex: h, visibleIndex },
      };
    }
  }
}

function buildOptions(seed: string, answer: string, candidates: readonly Candidate[], numericFallbackScale: number) {
  const seen = new Set<string>();
  const retained: Di007V2Option[] = [];
  const add = (candidate: Candidate) => {
    const key = candidate.text.trim().toLowerCase();
    if (!candidate.text.trim() || seen.has(key)) return;
    seen.add(key);
    retained.push(candidate);
  };

  add({ text: answer, misconceptionId: "CORRECT", derivation: "Exact result from the DI-007 V2 table." });
  candidates.forEach(add);

  if (retained.length < 5 && /^-?\d+(?:\.\d+)?$/.test(answer)) {
    const base = Number(answer);
    const step = Math.max(1, numericFallbackScale);
    for (const delta of [-2, -1, 1, 2, 3, -3]) {
      const value = base + delta * step;
      if (value <= 0 || !Number.isFinite(value)) continue;
      add({
        text: String(value),
        misconceptionId: `NEARBY_VALUE_${delta}`,
        derivation: "A nearby table-scale value produced by a one-step arithmetic slip.",
      });
    }
  }

  if (retained.length < 5 && /^\d+(?:\.\d+)?%$/.test(answer)) {
    const base = Number(answer.slice(0, -1));
    const upper = base <= 100 ? 100 : Math.max(200, base + 25);
    for (const delta of [-10, -5, 5, 10, 15, -15]) {
      const value = Math.round((base + delta) * 100) / 100;
      if (value <= 0 || value > upper) continue;
      const display = Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
      add({
        text: `${display}%`,
        misconceptionId: `NEARBY_PERCENT_${delta}`,
        derivation: "A nearby percentage consistent with a small base or arithmetic error.",
      });
    }
  }

  if (retained.length < 5 && /^\d+:\d+$/.test(answer)) {
    const ratioParts = answer.split(":");
    const left = Number(ratioParts[0]!);
    const right = Number(ratioParts[1]!);
    const fallbackPairs: readonly (readonly [number, number, string])[] = [
      [left + 1, right, "LEFT_PLUS_ONE"],
      [left, right + 1, "RIGHT_PLUS_ONE"],
      [left + 2, right, "LEFT_PLUS_TWO"],
      [left, right + 2, "RIGHT_PLUS_TWO"],
      [left + 1, right + 2, "LEFT_PLUS_ONE_RIGHT_PLUS_TWO"],
      [left + 2, right + 1, "LEFT_PLUS_TWO_RIGHT_PLUS_ONE"],
      [left * 2 + 1, right * 2, "SCALED_LEFT_PLUS_ONE"],
      [left * 2, right * 2 + 1, "SCALED_RIGHT_PLUS_ONE"],
      [Math.max(1, left - 1), right + 1, "LEFT_MINUS_ONE_RIGHT_PLUS_ONE"],
      [left + 1, Math.max(1, right - 1), "LEFT_PLUS_ONE_RIGHT_MINUS_ONE"],
    ];
    for (const [a, b, id] of fallbackPairs) {
      add({
        text: ratioDisplay(a, b),
        misconceptionId: id,
        derivation: "A nearby simplified ratio produced by a one-term arithmetic slip.",
      });
      if (retained.length >= 5) break;
    }
  }

  if (retained.length < 5) throw new Error(`DI-007 V2 could construct only ${retained.length} unique options for answer ${answer}.`);
  const shuffled = shuffle(seededRandom(`${seed}:options`), retained.slice(0, 5));
  const correctIndex = shuffled.findIndex((option) => option.misconceptionId === "CORRECT");
  if (correctIndex < 0) throw new Error("DI-007 V2 lost the correct option during shuffling.");
  return { options: shuffled.map((option) => option.text), optionMetadata: shuffled, correctIndex };
}

function availableTasks(stimulus: Di007V2Stimulus): Set<Di007V2TaskKind> {
  const hidden = recoverMissing(stimulus);
  const all = new Set<Di007V2TaskKind>([...EASY_TASKS, ...MEDIUM_TASKS, ...HARD_TASKS]);
  // A given ratio of the totals already states the percentage, so that question would be trivial.
  if (stimulus.aggregateCondition.mode === "TOTAL_RATIO_TO_A") all.delete("B_TOTAL_AS_PERCENT_OF_A_TOTAL");
  if (!excessRows(stimulus, hidden).length) all.delete("HIDDEN_VS_VISIBLE_B_PERCENT_EXCESS");
  if (!ratioRows(stimulus, hidden).length) all.delete("HIDDEN_ROW_TO_VISIBLE_ROW_TOTAL_RATIO");
  return all;
}

function selectTasks(seed: string, stimulus: Di007V2Stimulus): readonly Di007V2TaskKind[] {
  const ok = availableTasks(stimulus);
  const easy = pick(seededRandom(`${seed}:easy-task`), EASY_TASKS.filter((t) => ok.has(t)));
  const medium = shuffle(seededRandom(`${seed}:medium-tasks`), MEDIUM_TASKS.filter((t) => ok.has(t))).slice(0, 2);
  const hard = shuffle(seededRandom(`${seed}:hard-tasks`), HARD_TASKS.filter((t) => ok.has(t))).slice(0, 2);
  return shuffle(seededRandom(`${seed}:question-order`), [easy, ...medium, ...hard]);
}

function learnerText(set: Omit<Di007V2QuestionSet, "validation">) {
  const st = set.stimulus;
  return [
    st.title, st.instruction, st.rowLabel, st.seriesALabel, st.seriesBLabel, st.unit,
    ...st.points.map((p) => p.label),
    ...set.questions.flatMap((q) => [q.stem, q.explanation.keyIdea, ...q.explanation.steps, ...q.options]),
  ].join(" ");
}

function validateSet(set: Omit<Di007V2QuestionSet, "validation">) {
  const checks: Di007V2ValidationCheck[] = [];
  const add = (id: string, passed: boolean, message: string) => checks.push({ id, passed, message });
  const recovered = recoverMissing(set.stimulus);
  const difficultyCounts = set.questions.reduce<Record<string, number>>((acc, question) => {
    acc[question.difficulty] = (acc[question.difficulty] ?? 0) + 1;
    return acc;
  }, {});
  const squash = (text: string) => text.replace(/\s+/g, "");

  add("MISSING_TABLE_KIND", set.stimulus.kind === "MISSING_TABLE", "DI-007 V2 must use missing-table semantics.");
  add("FIVE_ROWS", set.stimulus.points.length === 5, "DI-007 V2 requires five table rows.");
  add("ONE_HIDDEN_CELL", set.stimulus.points.filter((point) => point.displaySeriesB === "?").length === 1, "Exactly one second-column cell must be hidden.");
  add("RECOVERY_PARITY", recovered === set.stimulus.points[set.stimulus.hiddenIndex]?.seriesB, "The condition must recover the exact hidden value.");
  add("PART_OF_WHOLE", set.stimulus.points.every((p) => p.seriesB < p.seriesA), "The second column is a part of the first in every row.");
  add("FIVE_LINKED_QUESTIONS", set.questions.length === 5, "Each set must contain five linked questions.");
  add("DIFFICULTY_MIX", difficultyCounts.Easy === 1 && difficultyCounts.Medium === 2 && difficultyCounts.Hard === 2, "Each set must contain exactly 1 Easy, 2 Medium and 2 Hard questions.");
  add("DISTINCT_TASKS", new Set(set.questions.map((question) => question.kind)).size === 5, "A set must not repeat a task family.");
  add("FIVE_UNIQUE_OPTIONS", set.questions.every((question) => question.options.length === 5 && new Set(question.options).size === 5), "Every banking question must expose five unique options.");
  add("ONE_CORRECT", set.questions.every((question) => question.options[question.correctIndex] === question.answer && question.optionMetadata.filter((option) => option.misconceptionId === "CORRECT").length === 1), "Every question must bind exactly one correct option.");
  add("WHOLE_ANSWERS", set.questions.every((question) => !/\./.test(question.answer) && question.options.every((o) => !/\./.test(o))), "Answers and options are whole numbers, whole percentages or ratios.");
  add("QUESTION_STEMS", set.questions.every((question) => question.stem.trim().endsWith("?")), "Every stem is a question.");
  add("ANSWER_IN_LAST_STEP", set.questions.every((question) => squash(question.explanation.steps.at(-1) ?? "").includes(squash(question.answer))), "The last worked step states the answer.");
  add("EXPLANATION_QUALITY", set.questions.every((question) => question.explanation.keyIdea.length >= 35 && question.explanation.steps.length >= 2), "Every question needs a simple worked explanation.");
  add("NATIVE_SCRIPT", set.language === "en" || !/[A-Za-z]/.test(learnerText(set)), "Hindi and Punjabi text carries no Latin letters.");
  add("LIFECYCLE_LOCK", !set.traceability.questionStudioDiscoverable && !set.traceability.questionBankWritable && !set.traceability.testEligible && !set.traceability.mockTestEligible && !set.traceability.publiclyPublishable && !set.traceability.automaticStudentPublication && !set.traceability.productionReleaseAuthorized, "DI-007 V2 must remain review-only.");
  return { valid: checks.every((check) => check.passed), checks };
}

export function generateDi007V2ReviewSet(input: { seed?: string; examProfile?: Di007V2ExamProfile; language?: MissingLang } = {}): Di007V2QuestionSet {
  const seed = input.seed ?? "DI-007:V2:REVIEW";
  const examProfile = input.examProfile ?? "BANKING_PRELIMS";
  const language = input.language ?? "en";
  const stimulus = buildStimulus(seed, examProfile, language);
  const s = slots(language, MISSING_CONTEXTS.find((c) => c.id === stimulus.contextId)!.words[language]);
  const tasks = selectTasks(`${seed}:${examProfile}`, stimulus);
  const setId = `DI-007-V2-${hashSeed(`${seed}:${examProfile}`).toString(36)}`;

  const questions = tasks.map((kind, index): Di007V2Question => {
    const draft = buildDraftForTask(seed, stimulus, kind, s);
    const numericScale = gcdMany(stimulus.points.flatMap((point) => [point.seriesA, point.seriesB]));
    const optionPackage = buildOptions(`${seed}:${examProfile}:${kind}`, draft.answer, draft.candidates, numericScale);
    return {
      questionId: `${setId}-Q${index + 1}`,
      setId,
      kind: draft.kind,
      difficulty: draft.difficulty,
      stemVariant: draft.stemVariant,
      stem: draft.stem,
      options: optionPackage.options,
      optionMetadata: optionPackage.optionMetadata,
      correctIndex: optionPackage.correctIndex,
      answer: draft.answer,
      explanation: draft.explanation,
      evidence: draft.evidence,
    };
  });

  const withoutValidation: Omit<Di007V2QuestionSet, "validation"> = {
    packageId: "DI-007",
    setId,
    seed,
    language,
    examProfile,
    optionCount: 5,
    setDifficulty: "MISSING_DI_RECONSTRUCTION_V2",
    stimulus,
    questions,
    traceability: {
      packageId: "DI-007",
      representation: "MISSING_DI",
      sourceFoundation: "DI-007-PHASE6",
      setContractVersion: "DI-007-SET-CONTRACT-V2",
      arithmeticAuthority: "EXACT_INTEGER_RATIONAL",
      reviewStatus: "HUMAN_REVIEW_PENDING",
      questionStudioDiscoverable: false,
      questionBankStatus: "NOT_STORED",
      questionBankWritable: false,
      testEligibility: "INELIGIBLE",
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
      productionReleaseAuthorized: false,
    },
  };

  const validation = validateSet(withoutValidation);
  if (!validation.valid) {
    const failed = validation.checks.filter((check) => !check.passed).map((check) => check.id).join(", ");
    throw new Error(`DI-007 V2 validation failed (${language}, ${seed}): ${failed}`);
  }
  return { ...withoutValidation, validation };
}
