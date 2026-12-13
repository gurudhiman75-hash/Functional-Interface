/**
 * DI-005 native single-pie engine (fully labelled, hidden-sector and donut).
 *
 * The chart, the question picks and the option order all come from the seed,
 * never from the language, so a seed gives the same question in English, Hindi
 * and Punjabi. The words come from pie-language-v1.ts, written separately for
 * each language.
 */
import { hashSeed } from "../DI-001/exact";
import { PIE_CONTEXTS, pieWords, type PieContext, type PieLang, type PieWords } from "./pie-language-v1";
import type { Di005V2Difficulty, Di005V2Option, Di005V2Stimulus, Di005V2TaskKind } from "./pie-v2-types";

export type PieOptionCount = 4 | 5;

export const DI005_SHARE_SETS: readonly (readonly number[])[] = [
  [10, 15, 20, 25, 30],
  [5, 15, 20, 25, 35],
  [5, 10, 20, 30, 35],
  [5, 10, 15, 30, 40],
  [5, 10, 20, 25, 40],
  [5, 10, 15, 20, 50],
  [5, 10, 15, 25, 45],
];

export function pickIndex(seed: string, n: number) {
  return hashSeed(seed) % n;
}
export function seededOrder<T>(items: readonly T[], seed: string): T[] {
  return items
    .map((item, i) => ({ item, rank: hashSeed(`${seed}:${i}:${String(item)}`) }))
    .sort((a, b) => a.rank - b.rank)
    .map((x) => x.item);
}
export function gcd(a: number, b: number) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = x % y; x = y; y = t; }
  return x || 1;
}
export function ratioText(a: number, b: number) {
  const g = gcd(a, b);
  return `${a / g}:${b / g}`;
}
export function L(lang: PieLang, en: string, hi: string, pa: string) {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

export type OptionCandidate = Readonly<{ key: string; id: string; why: string }>;

/**
 * Builds option keys from misconception candidates, pads with neighbours, and
 * orders them by seed. Keys are language-neutral: numbers, "36°", "3:4", "25%"
 * or "#2" for category index 2.
 */
export function buildOptionKeys(input: {
  answer: string;
  candidates: readonly OptionCandidate[];
  count: number;
  seed: string;
  fill?: (step: number) => string | undefined;
}) {
  const seen = new Set([input.answer]);
  const chosen: OptionCandidate[] = [];
  const valid = (key: string) => {
    if (!key || seen.has(key)) return false;
    const n = Number(key.replace(/[%°₹]/gu, ""));
    if (/^[\d.]+[%°]?$/u.test(key) && (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n))) return false;
    if (/^\d+°$/u.test(key) && n >= 360) return false;
    if (/^\d+:\d+$/u.test(key)) { const [a, b] = key.split(":").map(Number); if (!a || !b) return false; }
    return true;
  };
  for (const c of input.candidates) {
    if (chosen.length >= input.count - 1) break;
    if (valid(c.key)) { seen.add(c.key); chosen.push(c); }
  }
  for (let step = 1; chosen.length < input.count - 1 && step <= 40; step++) {
    const key = input.fill?.(step);
    if (key && valid(key)) { seen.add(key); chosen.push({ key, id: `NEIGHBOUR_${step}`, why: "A nearby value that does not follow from the chart." }); }
  }
  if (chosen.length < input.count - 1) throw new Error(`DI-005 could not build ${input.count} options for ${input.answer}.`);
  const all: OptionCandidate[] = [{ key: input.answer, id: "CORRECT", why: "Correct working." }, ...chosen];
  const ordered = seededOrder(all, `${input.seed}:order`);
  return { keys: ordered.map((o) => o.key), meta: ordered };
}

export const numberFill = (answer: number, step: number, suffix = "") => (k: number) => {
  const sign = k % 2 ? 1 : -1;
  return `${answer + sign * Math.ceil(k / 2) * step}${suffix}`;
};
export const ratioFill = (answer: string) => (k: number) => {
  const [a, b] = answer.split(":").map(Number) as [number, number];
  const list = [[b, a], [a + 1, b], [a, b + 1], [a + 2, b + 1], [a + 1, b + 2], [a + 2, b], [a, b + 2], [a + 3, b + 1], [a + 1, b + 3]];
  const pair = list[k - 1];
  return pair ? ratioText(pair[0]!, pair[1]!) : undefined;
};

export type PieQuestion = Readonly<{
  questionId: string;
  setId: string;
  kind: Di005V2TaskKind;
  difficulty: Di005V2Difficulty;
  stemSurfaceId: string;
  stem: string;
  options: readonly string[];
  optionMetadata: readonly Di005V2Option[];
  correctIndex: number;
  answer: string;
  explanation: Readonly<{ keyIdea: string; steps: readonly string[] }>;
  evidence: Readonly<Record<string, string | number>>;
}>;

export type PieData = Readonly<{
  context: PieContext;
  year?: number;
  total: number;
  shares: readonly number[];
  hidden: number;
}>;

export function buildPieData(seed: string, hidden: boolean): PieData {
  const context = PIE_CONTEXTS[pickIndex(`${seed}:context`, PIE_CONTEXTS.length)]!;
  const shares = seededOrder(DI005_SHARE_SETS[pickIndex(`${seed}:shares`, DI005_SHARE_SETS.length)]!, `${seed}:share-order`);
  const total = context.totals[pickIndex(`${seed}:total`, context.totals.length)]!;
  const year = context.yearly ? 2021 + pickIndex(`${seed}:year`, 5) : undefined;
  return { context, year, total, shares, hidden: hidden ? pickIndex(`${seed}:hidden`, 5) : -1 };
}

export function pieStimulus(data: PieData, lang: PieLang, description?: string): Di005V2Stimulus {
  const W = pieWords(lang, data.context);
  const hidden = data.hidden >= 0;
  return {
    kind: "PIE",
    contextId: data.context.id,
    title: W.title(data.year),
    instruction:
      L(lang, "Study the pie chart and answer the questions that follow.", "पाई चार्ट का अध्ययन करके नीचे दिए प्रश्नों के उत्तर दीजिए।", "ਪਾਈ ਚਾਰਟ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।") +
      (hidden ? L(lang, " The percentage of one sector is not printed.", " एक भाग का प्रतिशत नहीं दिया गया है।", " ਇੱਕ ਹਿੱਸੇ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।") : ""),
    totalValue: data.total,
    totalLabel: W.totalLabel,
    unit: W.unit,
    description: description ?? W.description,
    slices: W.categories.map((category, i) => ({
      category,
      percent: data.shares[i]!,
      displayPercent: i === data.hidden ? ("?" as const) : data.shares[i]!,
      angleDegrees: data.shares[i]! * 3.6,
    })),
    hiddenPercentIndex: data.hidden,
  };
}

const KEY_IDEAS: Record<string, readonly [string, string, string]> = {
  DIRECT: [
    "The percentage written on a sector is that sector's share of the whole.",
    "किसी भाग पर लिखा प्रतिशत ही पूरे में उस भाग का हिस्सा है।",
    "ਕਿਸੇ ਹਿੱਸੇ ਉੱਤੇ ਲਿਖਿਆ ਪ੍ਰਤੀਸ਼ਤ ਹੀ ਪੂਰੇ ਵਿੱਚ ਉਸ ਦਾ ਹਿੱਸਾ ਹੈ।",
  ],
  LARGEST: [
    "All sectors share one total, so the biggest percentage means the biggest number.",
    "सभी भागों का कुल एक ही है, इसलिए सबसे बड़े प्रतिशत का अर्थ है सबसे बड़ी संख्या।",
    "ਸਾਰੇ ਹਿੱਸਿਆਂ ਦਾ ਕੁੱਲ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਵੱਡੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਅਰਥ ਹੈ ਸਭ ਤੋਂ ਵੱਡੀ ਗਿਣਤੀ।",
  ],
  SMALLEST: [
    "All sectors share one total, so the smallest percentage means the smallest number.",
    "सभी भागों का कुल एक ही है, इसलिए सबसे छोटे प्रतिशत का अर्थ है सबसे छोटी संख्या।",
    "ਸਾਰੇ ਹਿੱਸਿਆਂ ਦਾ ਕੁੱਲ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਛੋਟੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਅਰਥ ਹੈ ਸਭ ਤੋਂ ਛੋਟੀ ਗਿਣਤੀ।",
  ],
  MISSING: [
    "The percentages of all the sectors of a pie chart add up to 100%.",
    "पाई चार्ट के सभी भागों के प्रतिशत मिलकर 100% होते हैं।",
    "ਪਾਈ ਚਾਰਟ ਦੇ ਸਾਰੇ ਹਿੱਸਿਆਂ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲ ਕੇ 100% ਹੁੰਦੇ ਹਨ।",
  ],
  ANGLE: [
    "The whole circle is 360°, so every 1% of the total takes up 3.6°.",
    "पूरा वृत्त 360° का होता है, इसलिए कुल का हर 1% भाग 3.6° घेरता है।",
    "ਪੂਰਾ ਚੱਕਰ 360° ਦਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ਦਾ ਹਰ 1% ਹਿੱਸਾ 3.6° ਘੇਰਦਾ ਹੈ।",
  ],
  COUNT: [
    "The number in a sector is that percentage of the total.",
    "किसी भाग की संख्या, कुल का उतना ही प्रतिशत होती है।",
    "ਕਿਸੇ ਹਿੱਸੇ ਦੀ ਗਿਣਤੀ, ਕੁੱਲ ਦਾ ਉੰਨਾ ਹੀ ਪ੍ਰਤੀਸ਼ਤ ਹੁੰਦੀ ਹੈ।",
  ],
  COMBINED: [
    "Percentages from the same pie chart can be added directly.",
    "एक ही पाई चार्ट के प्रतिशत सीधे जोड़े जा सकते हैं।",
    "ਇੱਕੋ ਪਾਈ ਚਾਰਟ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਸਿੱਧੇ ਜੋੜੇ ਜਾ ਸਕਦੇ ਹਨ।",
  ],
  DIFFERENCE: [
    "The gap between two percentages, taken of the total, is the gap between the two numbers.",
    "दो प्रतिशतों का अंतर कुल के जितने भाग के बराबर है, वही दोनों संख्याओं का अंतर है।",
    "ਦੋ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦਾ ਫ਼ਰਕ ਕੁੱਲ ਦੇ ਜਿੰਨੇ ਹਿੱਸੇ ਦੇ ਬਰਾਬਰ ਹੈ, ਉਹੀ ਦੋਹਾਂ ਗਿਣਤੀਆਂ ਦਾ ਫ਼ਰਕ ਹੈ।",
  ],
  RATIO: [
    "Both sectors come from the same total, so their numbers are in the ratio of their percentages.",
    "दोनों भाग एक ही कुल से हैं, इसलिए उनकी संख्याओं का अनुपात उनके प्रतिशतों के अनुपात के बराबर है।",
    "ਦੋਵੇਂ ਹਿੱਸੇ ਇੱਕੋ ਕੁੱਲ ਵਿੱਚੋਂ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਦਾ ਅਨੁਪਾਤ ਉਨ੍ਹਾਂ ਦੇ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੈ।",
  ],
  EXCESS: [
    "Percent more = difference ÷ smaller value × 100. With one total, the percentages can stand in for the numbers.",
    "प्रतिशत अधिकता = अंतर ÷ छोटा मान × 100। कुल एक ही है, इसलिए संख्याओं की जगह प्रतिशत लिए जा सकते हैं।",
    "ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ਫ਼ਰਕ ÷ ਛੋਟਾ ਮੁੱਲ × 100। ਕੁੱਲ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਗਿਣਤੀਆਂ ਦੀ ਥਾਂ ਪ੍ਰਤੀਸ਼ਤ ਲਏ ਜਾ ਸਕਦੇ ਹਨ।",
  ],
  REMAINDER: [
    "The other three sectors make up whatever is left of 100% after the two named shares.",
    "बाकी तीन भाग, 100% में से दोनों दिए गए प्रतिशत घटाने पर बचा हिस्सा हैं।",
    "ਬਾਕੀ ਤਿੰਨ ਹਿੱਸੇ, 100% ਵਿੱਚੋਂ ਦੋਵੇਂ ਦਿੱਤੇ ਪ੍ਰਤੀਸ਼ਤ ਘਟਾਉਣ ਤੋਂ ਬਾਅਦ ਬਚਿਆ ਹਿੱਸਾ ਹਨ।",
  ],
};
const key = (lang: PieLang, k: keyof typeof KEY_IDEAS) => L(lang, ...KEY_IDEAS[k]!);

export const DI005_SINGLE_DIFFICULTY: Readonly<Record<Di005V2TaskKind, Di005V2Difficulty>> = {
  DIRECT_SECTOR_PERCENT: "Easy",
  LARGEST_SECTOR_IDENTIFICATION: "Easy",
  SMALLEST_SECTOR_IDENTIFICATION: "Easy",
  MISSING_SECTOR_PERCENT: "Medium",
  SECTOR_ANGLE_DEGREES: "Medium",
  SECTOR_COUNT_FROM_TOTAL: "Medium",
  COMBINED_SECTOR_PERCENT: "Medium",
  DIFFERENCE_IN_COUNTS: "Medium",
  RATIO_OF_TWO_SECTORS: "Hard",
  RELATIVE_SECTOR_PERCENT_EXCESS: "Hard",
  COMBINED_SECTOR_ANGLE: "Hard",
  REMAINDER_AFTER_TWO_SECTORS_COUNT: "Hard",
};

function recoverStep(W: PieWords, data: PieData) {
  const h = data.hidden;
  const visible = data.shares.filter((_, i) => i !== h);
  const sum = visible.reduce((a, b) => a + b, 0);
  const list = visible.map((p) => `${p}%`).join(" + ");
  const name = W.ref(W.categories[h]!);
  return L(
    W.lang,
    `The ${name} sector has no label, so its share = 100% − (${list}) = 100% − ${sum}% = ${data.shares[h]}%.`,
    `${name} का प्रतिशत नहीं दिया है, इसलिए वह = 100% − (${list}) = 100% − ${sum}% = ${data.shares[h]}% है।`,
    `${name} ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਨਹੀਂ ਦਿੱਤਾ, ਇਸ ਲਈ ਉਹ = 100% − (${list}) = 100% − ${sum}% = ${data.shares[h]}% ਹੈ।`,
  );
}

/** Two distinct indices; in hidden mode for hard tasks one of them is the hidden sector. */
function pairFor(seed: string, data: PieData, mustHide: boolean, accept: (i: number, j: number) => boolean = () => true) {
  const all = [0, 1, 2, 3, 4];
  const pool = data.hidden >= 0 && !mustHide ? all.filter((i) => i !== data.hidden) : all;
  const pairs: [number, number][] = [];
  for (const i of pool) for (const j of pool) {
    if (i === j) continue;
    if (mustHide && data.hidden >= 0 && i !== data.hidden && j !== data.hidden) continue;
    if (accept(i, j)) pairs.push([i, j]);
  }
  if (!pairs.length) return undefined;
  return pairs[pickIndex(seed, pairs.length)]!;
}

export function buildPieQuestion(input: {
  kind: Di005V2TaskKind;
  data: PieData;
  lang: PieLang;
  seed: string;
  optionCount: PieOptionCount;
  setId: string;
  questionId: string;
}): PieQuestion | undefined {
  const { kind, data, lang, seed, optionCount } = input;
  const W = pieWords(lang, data.context);
  const C = W.categories;
  const p = data.shares;
  const T = data.total;
  const hiddenMode = data.hidden >= 0;
  const visible = [0, 1, 2, 3, 4].filter((i) => i !== data.hidden);
  const count = (i: number) => (T * p[i]!) / 100;
  const hard = DI005_SINGLE_DIFFICULTY[kind] === "Hard";
  const pre = hiddenMode && (hard || kind === "LARGEST_SECTOR_IDENTIFICATION" || kind === "SMALLEST_SECTOR_IDENTIFICATION") ? [recoverStep(W, data)] : [];
  const end = W.end;

  let stem = "", answer = "", keyIdea = "";
  let candidates: OptionCandidate[] = [];
  let fill: ((k: number) => string | undefined) | undefined;
  let steps: string[] = [];
  let evidence: Record<string, string | number> = {};

  if (kind === "DIRECT_SECTOR_PERCENT") {
    const i = visible[pickIndex(`${seed}:i`, visible.length)]!;
    stem = W.share(C[i]!);
    answer = `${p[i]}%`;
    candidates = [
      ...visible.filter((j) => j !== i).map((j) => ({ key: `${p[j]}%`, id: "READ_OTHER_SECTOR", why: "Reads the label of another sector." })),
      { key: `${100 - p[i]!}%`, id: "COMPLEMENT", why: "Gives the share of everything else." },
    ];
    fill = numberFill(p[i]!, 5, "%");
    keyIdea = key(lang, "DIRECT");
    steps = [L(lang, `The ${C[i]} sector is labelled ${p[i]}%.`, `${W.ref(C[i]!)} वाले भाग पर ${p[i]}% लिखा है।`, `${W.ref(C[i]!)} ਵਾਲੇ ਹਿੱਸੇ ਉੱਤੇ ${p[i]}% ਲਿਖਿਆ ਹੈ।`)];
    evidence = { index: i };
  } else if (kind === "LARGEST_SECTOR_IDENTIFICATION" || kind === "SMALLEST_SECTOR_IDENTIFICATION") {
    const largest = kind === "LARGEST_SECTOR_IDENTIFICATION";
    const i = p.reduce((best, v, j) => ((largest ? v > p[best]! : v < p[best]!) ? j : best), 0);
    stem = largest ? W.most : W.least;
    answer = `#${i}`;
    const others = [0, 1, 2, 3, 4].filter((j) => j !== i).sort((a, b) => Math.abs(p[a]! - p[i]!) - Math.abs(p[b]! - p[i]!) || a - b);
    candidates = others.map((j) => ({ key: `#${j}`, id: "OTHER_SECTOR", why: "Picks a sector that is not the extreme one." }));
    keyIdea = key(lang, largest ? "LARGEST" : "SMALLEST");
    steps = [
      ...pre,
      largest
        ? L(lang, `The largest share is ${p[i]}%, which belongs to ${C[i]}.`, `सबसे बड़ा प्रतिशत ${p[i]}% है, जो ${W.ref(C[i]!)} का है।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਪ੍ਰਤੀਸ਼ਤ ${p[i]}% ਹੈ, ਜੋ ${W.ref(C[i]!)} ਦਾ ਹੈ।`)
        : L(lang, `The smallest share is ${p[i]}%, which belongs to ${C[i]}.`, `सबसे छोटा प्रतिशत ${p[i]}% है, जो ${W.ref(C[i]!)} का है।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਪ੍ਰਤੀਸ਼ਤ ${p[i]}% ਹੈ, ਜੋ ${W.ref(C[i]!)} ਦਾ ਹੈ।`),
    ];
    evidence = { index: i };
  } else if (kind === "MISSING_SECTOR_PERCENT") {
    if (!hiddenMode) return undefined;
    const h = data.hidden;
    const sum = visible.reduce((a, j) => a + p[j]!, 0);
    stem = L(
      lang,
      `The ${C[h]} sector has no percentage printed on it. What should that percentage be?`,
      `${W.ref(C[h]!)} वाले भाग पर प्रतिशत नहीं लिखा है। वह प्रतिशत कितना होना चाहिए?`,
      `${W.ref(C[h]!)} ਵਾਲੇ ਹਿੱਸੇ ਉੱਤੇ ਪ੍ਰਤੀਸ਼ਤ ਨਹੀਂ ਲਿਖਿਆ। ਉਹ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?`,
    );
    answer = `${p[h]}%`;
    candidates = [
      { key: `${p[h]! + 5}%`, id: "ADDING_SLIP", why: "Adds the printed shares wrongly by 5." },
      { key: `${p[h]! - 5}%`, id: "ADDING_SLIP_LOW", why: "Adds the printed shares wrongly by 5." },
      ...visible.map((j) => ({ key: `${p[j]}%`, id: "COPIES_NEIGHBOUR", why: "Copies the label of another sector." })),
    ];
    fill = numberFill(p[h]!, 10, "%");
    keyIdea = key(lang, "MISSING");
    steps = [
      L(lang, `The four printed shares add up to ${visible.map((j) => `${p[j]}%`).join(" + ")} = ${sum}%.`, `छपे हुए चारों प्रतिशत मिलकर ${visible.map((j) => `${p[j]}%`).join(" + ")} = ${sum}% हैं।`, `ਛਪੇ ਹੋਏ ਚਾਰੇ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲ ਕੇ ${visible.map((j) => `${p[j]}%`).join(" + ")} = ${sum}% ਹਨ।`),
      L(lang, `Share of ${C[h]} = 100% − ${sum}% = ${p[h]}%.`, `${W.ref(C[h]!)} का प्रतिशत = 100% − ${sum}% = ${p[h]}%।`, `${W.ref(C[h]!)} ਦਾ ਪ੍ਰਤੀਸ਼ਤ = 100% − ${sum}% = ${p[h]}%।`),
    ];
    evidence = { hiddenIndex: h };
  } else if (kind === "SECTOR_ANGLE_DEGREES") {
    const i = visible[pickIndex(`${seed}:i`, visible.length)]!;
    const a = p[i]! * 3.6;
    stem = L(lang, `What is the central angle of the ${C[i]} sector?`, `${W.ref(C[i]!)} वाले भाग का केंद्रीय कोण कितना है?`, `${W.ref(C[i]!)} ਵਾਲੇ ਹਿੱਸੇ ਦਾ ਕੇਂਦਰੀ ਕੋਣ ਕਿੰਨਾ ਹੈ?`);
    answer = `${a}°`;
    candidates = [
      { key: `${p[i]}°`, id: "PERCENT_AS_DEGREES", why: "Writes the percentage as degrees." },
      { key: `${(100 - p[i]!) * 3.6}°`, id: "COMPLEMENT_ANGLE", why: "Finds the angle of the rest of the circle." },
      { key: `${a + 18}°`, id: "ONE_STEP_HIGH", why: "Uses 5% too many." },
      { key: `${a - 18}°`, id: "ONE_STEP_LOW", why: "Uses 5% too few." },
    ];
    fill = numberFill(a, 36, "°");
    keyIdea = key(lang, "ANGLE");
    steps = [L(lang, `Central angle = ${p[i]}% of 360° = ${p[i]} × 3.6° = ${a}°.`, `केंद्रीय कोण = 360° का ${p[i]}% = ${p[i]} × 3.6° = ${a}°।`, `ਕੇਂਦਰੀ ਕੋਣ = 360° ਦਾ ${p[i]}% = ${p[i]} × 3.6° = ${a}°।`)];
    evidence = { index: i };
  } else if (kind === "SECTOR_COUNT_FROM_TOTAL") {
    const i = visible[pickIndex(`${seed}:i`, visible.length)]!;
    const v = count(i);
    stem = W.count(C[i]!);
    answer = String(v);
    candidates = [
      { key: String(v + T / 20), id: "ONE_STEP_HIGH", why: "Takes 5% too much of the total." },
      { key: String(v - T / 20), id: "ONE_STEP_LOW", why: "Takes 5% too little of the total." },
      { key: String(T - v), id: "COMPLEMENT", why: "Finds everything except this sector." },
      { key: String(v + T / 10), id: "TWO_STEPS_HIGH", why: "Takes 10% too much of the total." },
    ];
    fill = numberFill(v, T / 20);
    keyIdea = key(lang, "COUNT");
    steps = [W.countStep(C[i]!, p[i]!, T, v)];
    evidence = { index: i };
  } else if (kind === "COMBINED_SECTOR_PERCENT") {
    const pr = pairFor(`${seed}:pair`, data, false, (i, j) => i < j)!;
    const [i, j] = pr;
    const s = p[i]! + p[j]!;
    stem = W.share(W.both(C[i]!, C[j]!), true);
    answer = `${s}%`;
    candidates = [
      { key: `${Math.abs(p[i]! - p[j]!)}%`, id: "SUBTRACTED", why: "Subtracts the shares instead of adding." },
      { key: `${100 - s}%`, id: "COMPLEMENT", why: "Gives the share of the other three sectors." },
      { key: `${s + 5}%`, id: "ONE_STEP_HIGH", why: "Adds 5% too much." },
      { key: `${s - 5}%`, id: "ONE_STEP_LOW", why: "Adds 5% too little." },
    ];
    fill = numberFill(s, 10, "%");
    keyIdea = key(lang, "COMBINED");
    steps = [L(lang, `${p[i]}% + ${p[j]}% = ${s}%.`, `${p[i]}% + ${p[j]}% = ${s}%।`, `${p[i]}% + ${p[j]}% = ${s}%।`)];
    evidence = { firstIndex: i, secondIndex: j };
  } else if (kind === "DIFFERENCE_IN_COUNTS") {
    const pr = pairFor(`${seed}:pair`, data, false, (i, j) => p[i]! > p[j]!)!;
    const [i, j] = pr;
    const dp = p[i]! - p[j]!;
    const v = (T * dp) / 100;
    stem = W.more(C[i]!, C[j]!);
    answer = String(v);
    candidates = [
      { key: String(count(i) + count(j)), id: "ADDED", why: "Adds the two numbers instead of subtracting." },
      { key: String(v + T / 20), id: "ONE_STEP_HIGH", why: "Uses a gap 5% too large." },
      { key: String(count(i)), id: "LARGER_ONLY", why: "Gives only the larger number." },
      { key: String(v - T / 20), id: "ONE_STEP_LOW", why: "Uses a gap 5% too small." },
    ];
    fill = numberFill(v, T / 20);
    keyIdea = key(lang, "DIFFERENCE");
    steps = [
      L(lang, `Gap between the shares = ${p[i]}% − ${p[j]}% = ${dp}%.`, `दोनों प्रतिशतों का अंतर = ${p[i]}% − ${p[j]}% = ${dp}%।`, `ਦੋਹਾਂ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦਾ ਫ਼ਰਕ = ${p[i]}% − ${p[j]}% = ${dp}%।`),
      `${W.pctOf(dp, T)} = ${W.fmt(v)}${end}`,
    ];
    evidence = { firstIndex: i, secondIndex: j };
  } else if (kind === "RATIO_OF_TWO_SECTORS") {
    const pr = pairFor(`${seed}:pair`, data, hiddenMode);
    if (!pr) return undefined;
    const [i, j] = pr;
    answer = ratioText(p[i]!, p[j]!);
    const g = gcd(p[i]!, p[j]!);
    stem = W.ratio(C[i]!, C[j]!);
    candidates = [
      { key: ratioText(p[j]!, p[i]!), id: "REVERSED", why: "Writes the ratio the wrong way round." },
      { key: ratioText(p[i]!, p[i]! + p[j]!), id: "PART_TO_WHOLE", why: "Compares one sector with both together." },
      { key: ratioText(p[i]! + 5, p[j]!), id: "MISREAD_FIRST", why: "Misreads the first share by 5%." },
      { key: ratioText(p[i]!, p[j]! + 5), id: "MISREAD_SECOND", why: "Misreads the second share by 5%." },
    ];
    fill = ratioFill(answer);
    keyIdea = key(lang, "RATIO");
    steps = [
      ...pre,
      L(lang, `Ratio of the numbers = ratio of the shares = ${p[i]} : ${p[j]}.`, `संख्याओं का अनुपात = प्रतिशतों का अनुपात = ${p[i]} : ${p[j]}।`, `ਗਿਣਤੀਆਂ ਦਾ ਅਨੁਪਾਤ = ਪ੍ਰਤੀਸ਼ਤਾਂ ਦਾ ਅਨੁਪਾਤ = ${p[i]} : ${p[j]}।`),
      L(lang, `Dividing both by their HCF ${g}: ${p[i]} : ${p[j]} = ${answer}.`, `दोनों को म.स.प. ${g} से भाग देने पर ${p[i]} : ${p[j]} = ${answer}।`, `ਦੋਹਾਂ ਨੂੰ ਮ.ਸ.ਵ. ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${p[i]} : ${p[j]} = ${answer}।`),
    ];
    evidence = { firstIndex: i, secondIndex: j };
  } else if (kind === "RELATIVE_SECTOR_PERCENT_EXCESS") {
    const pr = pairFor(`${seed}:pair`, data, hiddenMode, (i, j) => p[i]! > p[j]! && ((p[i]! - p[j]!) * 100) % p[j]! === 0);
    if (!pr) return undefined;
    const [i, j] = pr;
    const d = p[i]! - p[j]!;
    const v = (d * 100) / p[j]!;
    stem = W.excess(C[i]!, C[j]!);
    answer = `${v}%`;
    const fromLarger = (d * 100) / p[i]!;
    candidates = [
      { key: `${d}%`, id: "POINTS_AS_PERCENT", why: "Gives the gap in percentage points." },
      ...(Number.isInteger(fromLarger) ? [{ key: `${fromLarger}%`, id: "WRONG_BASE", why: "Divides by the larger share." }] : []),
      { key: `${v + 10}%`, id: "ONE_STEP_HIGH", why: "Slips by 10 in the division." },
      { key: `${v - 10}%`, id: "ONE_STEP_LOW", why: "Slips by 10 in the division." },
      { key: `${v + 20}%`, id: "TWO_STEPS_HIGH", why: "Slips by 20 in the division." },
    ];
    fill = numberFill(v, 25, "%");
    keyIdea = key(lang, "EXCESS");
    steps = [
      ...pre,
      L(lang, `Difference = ${p[i]}% − ${p[j]}% = ${d}%.`, `अंतर = ${p[i]}% − ${p[j]}% = ${d}%।`, `ਫ਼ਰਕ = ${p[i]}% − ${p[j]}% = ${d}%।`),
      L(lang, `Percent more = ${d} ÷ ${p[j]} × 100 = ${v}%.`, `प्रतिशत अधिकता = ${d} ÷ ${p[j]} × 100 = ${v}%।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ${d} ÷ ${p[j]} × 100 = ${v}%।`),
    ];
    evidence = { largerIndex: i, smallerIndex: j };
  } else if (kind === "COMBINED_SECTOR_ANGLE") {
    const pr = pairFor(`${seed}:pair`, data, hiddenMode, (i, j) => i < j || (hiddenMode && (i === data.hidden || j === data.hidden)));
    if (!pr) return undefined;
    const [i, j] = pr;
    const s = p[i]! + p[j]!;
    const v = s * 3.6;
    stem = L(lang, `What is the total central angle of the ${C[i]} and ${C[j]} sectors?`, `${W.ref(C[i]!)} और ${W.ref(C[j]!)} वाले भागों का कुल केंद्रीय कोण कितना है?`, `${W.ref(C[i]!)} ਅਤੇ ${W.ref(C[j]!)} ਵਾਲੇ ਹਿੱਸਿਆਂ ਦਾ ਕੁੱਲ ਕੇਂਦਰੀ ਕੋਣ ਕਿੰਨਾ ਹੈ?`);
    answer = `${v}°`;
    candidates = [
      { key: `${s}°`, id: "PERCENT_AS_DEGREES", why: "Writes the combined percentage as degrees." },
      { key: `${Math.abs(p[i]! - p[j]!) * 3.6}°`, id: "SUBTRACTED", why: "Subtracts the shares instead of adding." },
      { key: `${360 - v}°`, id: "COMPLEMENT_ANGLE", why: "Finds the angle of the other three sectors." },
      { key: `${v + 18}°`, id: "ONE_STEP_HIGH", why: "Uses 5% too many." },
    ];
    fill = numberFill(v, 18, "°");
    keyIdea = key(lang, "ANGLE");
    steps = [
      ...pre,
      L(lang, `Combined share = ${p[i]}% + ${p[j]}% = ${s}%.`, `दोनों का प्रतिशत मिलाकर = ${p[i]}% + ${p[j]}% = ${s}%।`, `ਦੋਹਾਂ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਮਿਲਾ ਕੇ = ${p[i]}% + ${p[j]}% = ${s}%।`),
      L(lang, `Angle = ${s}% of 360° = ${s} × 3.6° = ${v}°.`, `कोण = 360° का ${s}% = ${s} × 3.6° = ${v}°।`, `ਕੋਣ = 360° ਦਾ ${s}% = ${s} × 3.6° = ${v}°।`),
    ];
    evidence = { firstIndex: i, secondIndex: j };
  } else if (kind === "REMAINDER_AFTER_TWO_SECTORS_COUNT") {
    const pr = pairFor(`${seed}:pair`, data, hiddenMode, (i, j) => i < j || (hiddenMode && (i === data.hidden || j === data.hidden)));
    if (!pr) return undefined;
    const [i, j] = pr;
    const r = 100 - p[i]! - p[j]!;
    const v = (T * r) / 100;
    stem = W.rest(C[i]!, C[j]!);
    answer = String(v);
    candidates = [
      { key: String((T * (p[i]! + p[j]!)) / 100), id: "NAMED_TWO", why: "Finds the two named sectors instead of the rest." },
      { key: String((T * (100 - p[i]!)) / 100), id: "REMOVED_ONE", why: "Removes only one of the two sectors." },
      { key: String(v + T / 20), id: "ONE_STEP_HIGH", why: "Uses 5% too much." },
      { key: String(v - T / 20), id: "ONE_STEP_LOW", why: "Uses 5% too little." },
    ];
    fill = numberFill(v, T / 20);
    keyIdea = key(lang, "REMAINDER");
    steps = [
      ...pre,
      L(lang, `Share of the other three = 100% − ${p[i]}% − ${p[j]}% = ${r}%.`, `बाकी तीन का प्रतिशत = 100% − ${p[i]}% − ${p[j]}% = ${r}%।`, `ਬਾਕੀ ਤਿੰਨਾਂ ਦਾ ਪ੍ਰਤੀਸ਼ਤ = 100% − ${p[i]}% − ${p[j]}% = ${r}%।`),
      `${W.pctOf(r, T)} = ${W.fmt(v)}${end}`,
    ];
    evidence = { firstIndex: i, secondIndex: j };
  } else {
    return undefined;
  }

  const built = buildOptionKeys({ answer, candidates, count: optionCount, seed: `${seed}:options`, fill });
  const show = (k: string) => (k.startsWith("#") ? C[Number(k.slice(1))]! : k);
  const options = built.keys.map(show);
  const shown = show(answer);
  return {
    questionId: input.questionId,
    setId: input.setId,
    kind,
    difficulty: DI005_SINGLE_DIFFICULTY[kind],
    stemSurfaceId: `${kind}:NATIVE`,
    stem,
    options,
    optionMetadata: built.meta.map((m) => ({ text: show(m.key), misconceptionId: m.id, derivation: m.why })),
    correctIndex: options.indexOf(shown),
    answer: shown,
    explanation: { keyIdea, steps },
    evidence,
  };
}

const FULL_EASY: readonly Di005V2TaskKind[] = ["DIRECT_SECTOR_PERCENT", "LARGEST_SECTOR_IDENTIFICATION", "SMALLEST_SECTOR_IDENTIFICATION"];
const FULL_MEDIUM: readonly Di005V2TaskKind[] = ["SECTOR_ANGLE_DEGREES", "SECTOR_COUNT_FROM_TOTAL", "COMBINED_SECTOR_PERCENT", "DIFFERENCE_IN_COUNTS"];
const FULL_HARD: readonly Di005V2TaskKind[] = ["RATIO_OF_TWO_SECTORS", "RELATIVE_SECTOR_PERCENT_EXCESS", "COMBINED_SECTOR_ANGLE", "REMAINDER_AFTER_TWO_SECTORS_COUNT"];
export const DI005_FULL_PIE_TASKS = Object.freeze([...FULL_EASY, ...FULL_MEDIUM, ...FULL_HARD]);

function twoDistinct(list: readonly Di005V2TaskKind[], seed: string) {
  const a = pickIndex(`${seed}:1`, list.length);
  let b = pickIndex(`${seed}:2`, list.length);
  if (b === a) b = (a + 1) % list.length;
  return [list[a]!, list[b]!] as const;
}

/** A five-question set on one fully labelled pie (used by the fully visible, donut and ring forms). */
export function generateFullPieSet(input: { seed: string; lang: PieLang; optionCount: PieOptionCount; idPrefix: string; description?: string }) {
  const data = buildPieData(input.seed, false);
  const stimulus = pieStimulus(data, input.lang, input.description);
  const [m1, m2] = twoDistinct(FULL_MEDIUM, `${input.seed}:medium`);
  const [h1, h2] = twoDistinct(FULL_HARD, `${input.seed}:hard`);
  const tasks = [FULL_EASY[pickIndex(`${input.seed}:easy`, FULL_EASY.length)]!, m1, m2, h1, h2];
  const questions = tasks.map((kind, i) => {
    const q = buildPieQuestion({
      kind, data, lang: input.lang, seed: `${input.seed}:${kind}:${i}`, optionCount: input.optionCount,
      setId: `${input.idPrefix}:${input.seed}`, questionId: `${input.idPrefix}:${input.seed}:Q${i + 1}`,
    });
    if (!q) throw new Error(`DI-005 could not build ${kind} for ${input.seed}.`);
    return q;
  });
  return { data, stimulus, questions };
}
