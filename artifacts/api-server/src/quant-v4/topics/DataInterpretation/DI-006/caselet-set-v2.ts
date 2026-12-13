import { gcdBigInt, hashSeed, pick, ratioDisplay, seededRandom, shuffle } from "../DI-001/exact";
import {
  CASELET_CONTEXTS,
  L,
  caseletInstruction,
  caseletWords,
  end,
  fractionRelation,
  measure,
  measurePair,
  percentRelation,
  ratioRelation,
  type CaseletLang,
} from "./caselet-language-v2";
import type {
  Di006V2Difficulty,
  Di006V2ExamProfile,
  Di006V2Explanation,
  Di006V2Option,
  Di006V2Question,
  Di006V2QuestionSet,
  Di006V2Relation,
  Di006V2Stimulus,
  Di006V2TaskKind,
  Di006V2ValidationCheck,
} from "./caselet-v2-types";

// DI-006 caselets are written separately in English, Hindi and Punjabi.
// The seed alone decides the data, the facts, the questions and the option
// order, so the three languages always carry the same numbers and answers.

export const DI006_V2_TASK_KINDS: readonly Di006V2TaskKind[] = [
  "DIRECT_STATED_VALUE",
  "SINGLE_RELATION_VALUE",
  "DIFFERENCE_BETWEEN_VALUES",
  "COMBINED_TWO_VALUES",
  "RATIO_OF_TWO_VALUES",
  "SHARE_OF_TOTAL",
  "AVERAGE_OF_TWO_VALUES",
  "CHAINED_RELATION_VALUE",
  "REMAINDER_FROM_TOTAL",
  "COMBINED_DERIVED_SHARE",
  "REMAINDER_TO_DERIVED_RATIO",
  "RELATIVE_PERCENT_EXCESS",
] as const;

export const DI006_V2_DIFFICULTY: Readonly<Record<Di006V2TaskKind, Di006V2Difficulty>> = {
  DIRECT_STATED_VALUE: "Easy",
  SINGLE_RELATION_VALUE: "Easy",
  DIFFERENCE_BETWEEN_VALUES: "Medium",
  COMBINED_TWO_VALUES: "Medium",
  RATIO_OF_TWO_VALUES: "Medium",
  SHARE_OF_TOTAL: "Medium",
  AVERAGE_OF_TWO_VALUES: "Medium",
  CHAINED_RELATION_VALUE: "Hard",
  REMAINDER_FROM_TOTAL: "Hard",
  COMBINED_DERIVED_SHARE: "Hard",
  REMAINDER_TO_DERIVED_RATIO: "Hard",
  RELATIVE_PERCENT_EXCESS: "Hard",
};

export const DI006_V2_CONTEXT_IDS = CASELET_CONTEXTS.map((context) => context.id);

const EASY_KINDS = DI006_V2_TASK_KINDS.filter((kind) => DI006_V2_DIFFICULTY[kind] === "Easy");
const MEDIUM_KINDS = DI006_V2_TASK_KINDS.filter((kind) => DI006_V2_DIFFICULTY[kind] === "Medium");
const HARD_KINDS = DI006_V2_TASK_KINDS.filter((kind) => DI006_V2_DIFFICULTY[kind] === "Hard");

const OPTION_COUNT: Readonly<Record<Di006V2ExamProfile, 4 | 5>> = {
  SSC_CGL_TIER_I: 4,
  BANKING_PRELIMS: 5,
};

// Every family adds up to 20, 25 or 50, so each share of the total is a whole
// percentage. All unit sizes are even, so the average of any two is whole too.
const VALUE_FAMILIES = [
  [6, 5, 4, 3, 7],
  [5, 4, 3, 6, 7],
  [8, 6, 4, 5, 2],
  [11, 9, 7, 8, 15],
  [9, 12, 6, 8, 15],
  [4, 5, 2, 3, 6],
  [10, 8, 6, 9, 17],
] as const;

const UNIT_POOL = [20, 30, 40, 50, 60, 80] as const;

const TOPOLOGIES = [
  { id: "T1", directIndex: 1, edges: [[1, 0], [0, 2], [1, 3]] as const },
  { id: "T2", directIndex: 0, edges: [[0, 1], [0, 2], [2, 3]] as const },
  { id: "T3", directIndex: 2, edges: [[2, 0], [0, 1], [1, 3]] as const },
  { id: "T4", directIndex: 3, edges: [[3, 1], [1, 0], [0, 2]] as const },
] as const;

const BLOCKED_LANGUAGE = ["associated", "shortcut", "common trap", "trap"] as const;

type Candidate = Readonly<{ text: string; misconceptionId: string; derivation: string }>;

type Draft = Readonly<{
  kind: Di006V2TaskKind;
  difficulty: Di006V2Difficulty;
  stemSurfaceId: string;
  stem: string;
  answer: string;
  candidates: readonly Candidate[];
  explanation: Di006V2Explanation;
  evidence: Readonly<Record<string, number>>;
  numericStep?: number;
}>;

function formatQuotient(numerator: number, denominator: number): string {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator <= 0) {
    throw new Error("DI-006 V2 received an invalid rational value.");
  }
  const n = BigInt(numerator);
  const d = BigInt(denominator);
  const hundredths = (n * 100n + d / 2n) / d;
  const whole = hundredths / 100n;
  const fraction = Number(hundredths % 100n);
  if (fraction === 0) return String(whole);
  if (fraction % 10 === 0) return String(whole) + "." + String(fraction / 10);
  return String(whole) + "." + String(fraction).padStart(2, "0");
}

function formatPercent(numerator: number, denominator: number): string {
  return formatQuotient(numerator * 100, denominator) + "%";
}

function surface(seed: string, variants: readonly string[]) {
  const index = hashSeed(seed) % variants.length;
  return { id: "S" + String(index + 1), text: variants[index]! };
}

function reducedFraction(numerator: number, denominator: number) {
  const divisor = Number(gcdBigInt(BigInt(numerator), BigInt(denominator)));
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function capital(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function resolveDi006V2Counts(stimulus: Di006V2Stimulus): number[] {
  const counts = Array<number>(stimulus.categories.length).fill(Number.NaN);
  counts[stimulus.directIndex] = stimulus.directValue;
  for (const relation of stimulus.relations) {
    const source = counts[relation.sourceIndex];
    if (!Number.isFinite(source)) throw new Error("DI-006 V2 relation dependency is unresolved.");
    const numerator = source * relation.numerator;
    if (numerator % relation.denominator !== 0) throw new Error("DI-006 V2 relation did not resolve to an integer.");
    counts[relation.targetIndex] = numerator / relation.denominator;
  }
  const subtotal = counts.reduce((sum, value, index) => index === stimulus.remainderIndex ? sum : sum + value, 0);
  counts[stimulus.remainderIndex] = stimulus.totalValue - subtotal;
  if (counts.some((value) => !Number.isSafeInteger(value) || value <= 0)) throw new Error("DI-006 V2 resolved an invalid count.");
  return counts;
}

type RelationStyle = "PERCENT" | "FRACTION" | "RATIO";

function relationWording(
  lang: CaseletLang,
  context: (typeof CASELET_CONTEXTS)[number],
  names: readonly string[],
  targetIndex: number,
  sourceIndex: number,
  target: number,
  source: number,
  style: RelationStyle,
) {
  const w = caseletWords(lang, context);
  const t = names[targetIndex]!;
  const s = names[sourceIndex]!;
  const e = end(lang);
  const { numerator: n, denominator: d } = reducedFraction(target, source);
  if (style === "PERCENT") {
    const percent = ((target - source) * 100) / source;
    const factor = 100 + percent;
    return {
      learnerText: percentRelation(lang, w, t, s, percent),
      explanationStep: `${t} = ${s} × ${factor}/100 = ${source} × ${factor}/100 = ${target}${e}`,
    };
  }
  if (style === "FRACTION") {
    return {
      learnerText: fractionRelation(lang, w, t, s, n, d),
      explanationStep: `${t} = ${n}/${d} × ${s} = ${n}/${d} × ${source} = ${target}${e}`,
    };
  }
  const so = L(lang, "so", "इसलिए", "ਇਸ ਲਈ");
  return {
    learnerText: ratioRelation(lang, w, t, s, n, d),
    explanationStep: `${t} : ${s} = ${n} : ${d}, ${so} ${t} = ${source} × ${n}/${d} = ${target}${e}`,
  };
}

function chooseStyle(seed: string, target: number, source: number): RelationStyle {
  const percent = ((target - source) * 100) / source;
  const styles: RelationStyle[] = ["FRACTION", "RATIO"];
  if (Number.isInteger(percent) && percent !== 0 && Math.abs(percent) <= 100) styles.push("PERCENT", "PERCENT");
  return pick(seededRandom(seed), styles);
}

function buildStimulus(seed: string, lang: CaseletLang): Di006V2Stimulus {
  const context = pick(seededRandom(seed + ":context"), CASELET_CONTEXTS);
  const w = caseletWords(lang, context);
  const family = pick(seededRandom(seed + ":family"), VALUE_FAMILIES);
  const unitScale = pick(seededRandom(seed + ":unit"), UNIT_POOL);
  const topology = pick(seededRandom(seed + ":topology"), TOPOLOGIES);
  const order = shuffle(seededRandom(seed + ":labels"), [0, 1, 2, 3, 4]);
  const categories = order.map((index) => w.categories[index]!);
  const values = family.map((value) => value * unitScale);
  const totalValue = values.reduce((sum, value) => sum + value, 0);
  const directValue = values[topology.directIndex]!;
  const depths = new Map<number, number>([[topology.directIndex, 0]]);
  const relations: Di006V2Relation[] = [];

  topology.edges.forEach(([sourceIndex, targetIndex], edgeIndex) => {
    const source = values[sourceIndex]!;
    const target = values[targetIndex]!;
    const fraction = reducedFraction(target, source);
    const style = chooseStyle(seed + ":style:" + edgeIndex, target, source);
    const wording = relationWording(lang, context, categories, targetIndex, sourceIndex, target, source, style);
    const depth = (depths.get(sourceIndex) ?? 0) + 1;
    depths.set(targetIndex, depth);
    relations.push({
      targetIndex,
      sourceIndex,
      numerator: fraction.numerator,
      denominator: fraction.denominator,
      depth,
      learnerText: wording.learnerText,
      explanationStep: wording.explanationStep,
    });
  });

  const relationSentences = shuffle(seededRandom(seed + ":fact-order"), relations.map((relation) => relation.learnerText)).join(" ");
  return {
    kind: "CASELET",
    contextId: context.id,
    topologyId: topology.id,
    title: w.title,
    instruction: caseletInstruction(lang),
    learnerText: [
      w.totalSentence(totalValue),
      w.directSentence(categories[topology.directIndex]!, directValue),
      relationSentences,
      w.remainderSentence(categories[4]!),
    ].join(" "),
    categories,
    totalValue,
    totalLabel: w.totalLabel,
    unit: w.unit,
    directIndex: topology.directIndex,
    directValue,
    relations,
    remainderIndex: 4,
  };
}

function normalize(value: string) {
  return value.trim().replace(/\s+/gu, " ").toLowerCase();
}

function fallbackCandidates(answer: string, numericStep: number, counts: readonly number[]): Candidate[] {
  const ratio = answer.match(/^(\d+)\s*:\s*(\d+)$/u);
  if (ratio) {
    const left = Number(ratio[1]);
    const right = Number(ratio[2]);
    const candidates: Candidate[] = [
      { text: String(right) + ":" + String(left), misconceptionId: "FALLBACK_REVERSE_RATIO", derivation: "Reverses the requested ratio order." },
      { text: ratioDisplay(left, left + right), misconceptionId: "FALLBACK_PART_TO_PAIR", derivation: "Compares the first term with the combined pair." },
      { text: ratioDisplay(left + right, right), misconceptionId: "FALLBACK_PAIR_TO_SECOND", derivation: "Compares the combined pair with the second term." },
    ];
    for (let offset = 1; offset <= 8; offset += 1) {
      candidates.push({ text: ratioDisplay(left + offset, right), misconceptionId: "FALLBACK_RATIO_LEFT_" + offset, derivation: "Uses a nearby first ratio term after a small reconstruction error." });
      candidates.push({ text: ratioDisplay(left, right + offset), misconceptionId: "FALLBACK_RATIO_RIGHT_" + offset, derivation: "Uses a nearby second ratio term after a small reconstruction error." });
    }
    return candidates;
  }

  const percent = answer.match(/^(\d+)%$/u);
  if (percent) {
    const value = Number(percent[1]);
    const candidates: Candidate[] = [];
    const deltas = [-8, -4, 4, 8, -12, 12, -16, 16, 20, 24];
    for (const [index, delta] of deltas.entries()) {
      const candidate = value + delta;
      if (candidate <= 0) continue;
      candidates.push({ text: String(candidate) + "%", misconceptionId: "FALLBACK_PERCENT_" + index, derivation: "Uses a nearby percentage after a reading or arithmetic error." });
    }
    return candidates;
  }

  if (/^\d+$/u.test(answer)) {
    const value = Number(answer);
    const step = Math.max(1, numericStep);
    const candidates: Candidate[] = counts.map((count, index) => ({
      text: String(count),
      misconceptionId: "OTHER_CATEGORY_VALUE_" + index,
      derivation: "Uses the value of another category from the same caselet.",
    }));
    for (let offset = 1; offset <= 10; offset += 1) {
      candidates.push({ text: String(value + offset * step), misconceptionId: "FALLBACK_VALUE_HIGH_" + offset, derivation: "Uses a nearby value above the required result after a small calculation error." });
      const lower = value - offset * step;
      if (lower > 0) candidates.push({ text: String(lower), misconceptionId: "FALLBACK_VALUE_LOW_" + offset, derivation: "Uses a nearby value below the required result after a small calculation error." });
    }
    return candidates;
  }
  return [];
}

function buildOptions(input: {
  seed: string;
  optionCount: 4 | 5;
  answer: string;
  candidates: readonly Candidate[];
  numericStep: number;
  counts: readonly number[];
}) {
  const seen = new Set<string>();
  const retained: Di006V2Option[] = [];
  // Exam options for a whole-number answer are whole numbers, so a distractor
  // never gives the answer away by being the only clean value.
  const wholeAnswer = !input.answer.includes(".");
  const add = (candidate: Candidate) => {
    const key = normalize(candidate.text);
    if (!candidate.text.trim() || seen.has(key)) return;
    if (wholeAnswer && candidate.text.includes(".")) return;
    if (/^0(?::|%|$)|:0$/u.test(candidate.text) || candidate.text.startsWith("-")) return;
    seen.add(key);
    retained.push(candidate);
  };
  add({ text: input.answer, misconceptionId: "CORRECT", derivation: "Exact recomputation from the shared caselet." });
  input.candidates.forEach(add);
  fallbackCandidates(input.answer, input.numericStep, input.counts).forEach(add);
  if (retained.length < input.optionCount) throw new Error(`DI-006 V2 ${input.seed} could build only ${retained.length} unique options for ${input.answer}.`);
  const shuffled = shuffle(seededRandom(input.seed + ":options"), retained.slice(0, input.optionCount));
  const correctIndex = shuffled.findIndex((option) => option.misconceptionId === "CORRECT");
  if (correctIndex < 0) throw new Error("DI-006 V2 lost the correct option.");
  return { options: shuffled.map((option) => option.text), optionMetadata: shuffled, correctIndex };
}

function relationForTarget(stimulus: Di006V2Stimulus, targetIndex: number) {
  return stimulus.relations.find((relation) => relation.targetIndex === targetIndex);
}

function givenStep(lang: CaseletLang, stimulus: Di006V2Stimulus) {
  const name = stimulus.categories[stimulus.directIndex]!;
  return `${name} = ${stimulus.directValue} ${L(lang, "(given)", "(दिया है)", "(ਦਿੱਤਾ ਹੈ)")}${end(lang)}`;
}

function derivationSteps(lang: CaseletLang, stimulus: Di006V2Stimulus, categoryIndex: number): string[] {
  if (categoryIndex === stimulus.directIndex) return [givenStep(lang, stimulus)];
  if (categoryIndex === stimulus.remainderIndex) return [];
  const relation = relationForTarget(stimulus, categoryIndex);
  if (!relation) throw new Error("DI-006 V2 missing relation for derived category.");
  return [...derivationSteps(lang, stimulus, relation.sourceIndex), relation.explanationStep];
}

function uniqueSteps(...groups: readonly string[][]) {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const group of groups) {
    for (const step of group) {
      if (seen.has(step)) continue;
      seen.add(step);
      result.push(step);
    }
  }
  return result;
}

const KEY_IDEAS: Readonly<Record<Di006V2TaskKind, readonly [string, string, string]>> = {
  DIRECT_STATED_VALUE: [
    "This value is stated directly in the passage, so no working is needed.",
    "यह मान अनुच्छेद में सीधे दिया गया है, इसलिए कोई गणना नहीं करनी है।",
    "ਇਹ ਮੁੱਲ ਪੈਰੇ ਵਿੱਚ ਸਿੱਧਾ ਦਿੱਤਾ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਗਿਣਤੀ ਨਹੀਂ ਕਰਨੀ।",
  ],
  SINGLE_RELATION_VALUE: [
    "Start from the value that is given and apply the one fact that links it to the category asked.",
    "दिए गए मान से शुरू करके वह एक तथ्य लगाइए जो उसे पूछे गए भाग से जोड़ता है।",
    "ਦਿੱਤੇ ਮੁੱਲ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਉਹ ਇੱਕ ਤੱਥ ਲਗਾਓ ਜੋ ਉਸ ਨੂੰ ਪੁੱਛੇ ਗਏ ਭਾਗ ਨਾਲ ਜੋੜਦਾ ਹੈ।",
  ],
  DIFFERENCE_BETWEEN_VALUES: [
    "Work out both values from the passage and subtract the smaller from the larger.",
    "दोनों मान अनुच्छेद की मदद से प्राप्त कीजिए और बड़े में से छोटा घटाइए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੈਰੇ ਦੀ ਮਦਦ ਨਾਲ ਪਤਾ ਕਰੋ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।",
  ],
  COMBINED_TWO_VALUES: [
    "Work out both values from the passage and add them.",
    "दोनों मान अनुच्छेद की मदद से प्राप्त कीजिए और उनका योग लीजिए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੈਰੇ ਦੀ ਮਦਦ ਨਾਲ ਪਤਾ ਕਰੋ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਲਓ।",
  ],
  RATIO_OF_TWO_VALUES: [
    "Write the two values in the order asked and divide both by their HCF.",
    "दोनों मान पूछे गए क्रम में लिखकर दोनों को उनके म.स.प. से भाग दीजिए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖ ਕੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਵੰਡੋ।",
  ],
  SHARE_OF_TOTAL: [
    "Percentage share = part ÷ total × 100, where the total is the one stated in the passage.",
    "प्रतिशत हिस्सा = भाग ÷ कुल × 100, जहाँ कुल वही है जो अनुच्छेद में दिया है।",
    "ਪ੍ਰਤੀਸ਼ਤ ਹਿੱਸਾ = ਭਾਗ ÷ ਕੁੱਲ × 100, ਜਿੱਥੇ ਕੁੱਲ ਉਹੀ ਹੈ ਜੋ ਪੈਰੇ ਵਿੱਚ ਦਿੱਤਾ ਹੈ।",
  ],
  AVERAGE_OF_TWO_VALUES: [
    "The average of two values is their sum divided by 2.",
    "दो मानों का औसत उनके योग को 2 से भाग देने पर मिलता है।",
    "ਦੋ ਮੁੱਲਾਂ ਦੀ ਔਸਤ ਉਨ੍ਹਾਂ ਦੇ ਜੋੜ ਨੂੰ 2 ਨਾਲ ਵੰਡਣ ਉੱਤੇ ਮਿਲਦੀ ਹੈ।",
  ],
  CHAINED_RELATION_VALUE: [
    "This category is linked to the given value through another category, so apply the facts one after another.",
    "यह भाग दिए गए मान से किसी दूसरे भाग के माध्यम से जुड़ा है, इसलिए तथ्यों को एक-एक करके लगाइए।",
    "ਇਹ ਭਾਗ ਦਿੱਤੇ ਮੁੱਲ ਨਾਲ ਕਿਸੇ ਹੋਰ ਭਾਗ ਰਾਹੀਂ ਜੁੜਿਆ ਹੈ, ਇਸ ਲਈ ਤੱਥਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਲਗਾਓ।",
  ],
  REMAINDER_FROM_TOTAL: [
    "The last category is whatever is left: the total minus the other four.",
    "अंतिम भाग वही है जो बचता है: कुल में से बाकी चारों का योग घटाइए।",
    "ਆਖ਼ਰੀ ਭਾਗ ਉਹੀ ਹੈ ਜੋ ਬਚਦਾ ਹੈ: ਕੁੱਲ ਵਿੱਚੋਂ ਬਾਕੀ ਚਾਰਾਂ ਦਾ ਜੋੜ ਘਟਾਓ।",
  ],
  COMBINED_DERIVED_SHARE: [
    "Add the two values and compare the sum with the full total, not with a part of it.",
    "दोनों मानों का योग लेकर उसकी तुलना पूरे कुल से कीजिए, उसके किसी भाग से नहीं।",
    "ਦੋਹਾਂ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਲੈ ਕੇ ਉਸ ਦੀ ਤੁਲਨਾ ਪੂਰੇ ਕੁੱਲ ਨਾਲ ਕਰੋ, ਉਸ ਦੇ ਕਿਸੇ ਹਿੱਸੇ ਨਾਲ ਨਹੀਂ।",
  ],
  REMAINDER_TO_DERIVED_RATIO: [
    "Get the leftover category from the total, then write the ratio in the order asked.",
    "बचे हुए भाग को कुल से प्राप्त कीजिए और अनुपात पूछे गए क्रम में लिखिए।",
    "ਬਚੇ ਹੋਏ ਭਾਗ ਨੂੰ ਕੁੱਲ ਤੋਂ ਪਤਾ ਕਰੋ ਅਤੇ ਅਨੁਪਾਤ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।",
  ],
  RELATIVE_PERCENT_EXCESS: [
    "Percent more = difference ÷ the smaller value × 100, so the smaller value is the base.",
    "प्रतिशत अधिक = अंतर ÷ छोटा मान × 100, यानी आधार छोटा मान है।",
    "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ = ਫ਼ਰਕ ÷ ਛੋਟਾ ਮੁੱਲ × 100, ਭਾਵ ਆਧਾਰ ਛੋਟਾ ਮੁੱਲ ਹੈ।",
  ],
};

function keyIdea(lang: CaseletLang, kind: Di006V2TaskKind) {
  const [en, hi, pa] = KEY_IDEAS[kind];
  return L(lang, en, hi, pa);
}

function ratioStep(lang: CaseletLang, a: string, b: string, x: number, y: number) {
  const g = Number(gcdBigInt(BigInt(x), BigInt(y)));
  const answer = ratioDisplay(x, y);
  const note = g > 1 ? " " + L(lang, `(dividing both by ${g})`, `(दोनों को ${g} से भाग देकर)`, `(ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`) : "";
  return `${a} : ${b} = ${x} : ${y} = ${answer}${note}${end(lang)}`;
}

function buildDrafts(seed: string, stimulus: Di006V2Stimulus, lang: CaseletLang): Partial<Record<Di006V2TaskKind, Draft>> {
  const context = CASELET_CONTEXTS.find((item) => item.id === stimulus.contextId)!;
  const w = caseletWords(lang, context);
  const e = end(lang);
  const counts = resolveDi006V2Counts(stimulus);
  const names = stimulus.categories;
  const m = (index: number) => measure(lang, w, names[index]!);
  const mp = (a: number, b: number) => measurePair(lang, w, names[a]!, names[b]!);
  const place = (index: number) => w.place(names[index]!);
  const places = (a: number, b: number) => w.places(names[a]!, names[b]!);
  const thing = (index: number) => w.thing(names[index]!);
  const directIndex = stimulus.directIndex;
  const direct = counts[directIndex]!;
  const total = stimulus.totalValue;
  const depthOneRelations = stimulus.relations.filter((relation) => relation.depth === 1);
  const chainRelations = stimulus.relations.filter((relation) => relation.depth >= 2);
  const singleRelation = pick(seededRandom(seed + ":single"), depthOneRelations);
  const singleIndex = singleRelation.targetIndex;
  const mediumIndexes = [...new Set([directIndex, ...depthOneRelations.map((relation) => relation.targetIndex)])];
  const [firstIndex, secondIndex] = shuffle(seededRandom(seed + ":medium-pair"), mediumIndexes).slice(0, 2) as [number, number];
  const first = counts[firstIndex]!;
  const second = counts[secondIndex]!;
  const largeIndex = first >= second ? firstIndex : secondIndex;
  const smallIndex = largeIndex === firstIndex ? secondIndex : firstIndex;
  const chainRelation = pick(seededRandom(seed + ":chain"), chainRelations);
  const chainIndex = chainRelation.targetIndex;
  const chainValue = counts[chainIndex]!;
  const derivedIndexes = stimulus.relations.map((relation) => relation.targetIndex);
  const otherDerivedIndex = pick(seededRandom(seed + ":other-derived"), derivedIndexes.filter((index) => index !== chainIndex));
  const otherDerivedValue = counts[otherDerivedIndex]!;
  const remainderIndex = stimulus.remainderIndex;
  const remainder = counts[remainderIndex]!;
  const numericStep = counts.slice(1).reduce((gcd, value) => Number(gcdBigInt(BigInt(gcd), BigInt(value))), counts[0]!);
  const pairSteps = (a: number, b: number) => uniqueSteps(derivationSteps(lang, stimulus, a), derivationSteps(lang, stimulus, b));
  const allKnownSteps = uniqueSteps(...stimulus.relations.map((relation) => derivationSteps(lang, stimulus, relation.targetIndex)));
  const knownIndexes = [0, 1, 2, 3, 4].filter((index) => index !== remainderIndex);
  const knownSubtotal = knownIndexes.reduce((sum, index) => sum + counts[index]!, 0);
  const subtotalStep = `${L(lang, "The other four together", "बाकी चारों का योग", "ਬਾਕੀ ਚਾਰਾਂ ਦਾ ਜੋੜ")} = ${knownIndexes.map((index) => counts[index]).join(" + ")} = ${knownSubtotal}${e}`;
  const remainderStep = `${names[remainderIndex]} = ${total} − ${knownSubtotal} = ${remainder}${e}`;

  const valueSurface = (kind: string, index: number) => surface(seed + ":" + kind, w.howMany(names[index]!));
  const directSurface = valueSurface("DIRECT_STATED_VALUE", directIndex);
  const singleSurface = valueSurface("SINGLE_RELATION_VALUE", singleIndex);
  const chainSurface = valueSurface("CHAINED_RELATION_VALUE", chainIndex);
  const remainderSurface = valueSurface("REMAINDER_FROM_TOTAL", remainderIndex);

  const difference = Math.abs(first - second);
  const wrongPairDifferenceCandidates: Candidate[] = [];
  for (let leftIndex = 0; leftIndex < counts.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < counts.length; rightIndex += 1) {
      if ((leftIndex === firstIndex && rightIndex === secondIndex) || (leftIndex === secondIndex && rightIndex === firstIndex)) continue;
      wrongPairDifferenceCandidates.push({
        text: String(Math.abs(counts[leftIndex]! - counts[rightIndex]!)),
        misconceptionId: "USE_WRONG_PAIR_DIFFERENCE_" + leftIndex + "_" + rightIndex,
        derivation: "Subtracts two other categories instead of the two asked.",
      });
    }
  }
  const differenceSurface = surface(seed + ":DIFFERENCE_BETWEEN_VALUES", L3(lang,
    [
      `What is the difference between ${mp(firstIndex, secondIndex)}?`,
      `By how much does ${m(largeIndex)} exceed that ${place(smallIndex)}?`,
      `By how many ${w.unit} is ${m(smallIndex)} less than that ${place(largeIndex)}?`,
    ],
    [
      `${mp(firstIndex, secondIndex)} में कितना अंतर है?`,
      `${m(largeIndex)}, ${thing(smallIndex)} की तुलना में कितनी अधिक है?`,
      `${m(smallIndex)}, ${thing(largeIndex)} की तुलना में कितनी कम है?`,
    ],
    [
      `${mp(firstIndex, secondIndex)} ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`,
      `${m(largeIndex)}, ${thing(smallIndex)} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`,
      `${m(smallIndex)}, ${thing(largeIndex)} ਨਾਲੋਂ ਕਿੰਨੀ ਘੱਟ ਹੈ?`,
    ],
  ));

  const combined = first + second;
  const combinedSurface = surface(seed + ":COMBINED_TWO_VALUES", L3(lang,
    [
      `What is the combined ${w.noun} ${places(firstIndex, secondIndex)}?`,
      `What is the total of ${mp(firstIndex, secondIndex)}?`,
      `What do ${mp(firstIndex, secondIndex)} add up to?`,
    ],
    [
      `${places(firstIndex, secondIndex)} कुल मिलाकर ${w.noun} कितनी है?`,
      `${mp(firstIndex, secondIndex)} का योग क्या है?`,
      `${places(firstIndex, secondIndex)} ${w.noun} को मिलाने पर कितनी होती है?`,
    ],
    [
      `${places(firstIndex, secondIndex)} ਕੁੱਲ ਮਿਲਾ ਕੇ ${w.noun} ਕਿੰਨੀ ਹੈ?`,
      `${mp(firstIndex, secondIndex)} ਦਾ ਜੋੜ ਕੀ ਹੈ?`,
      `${places(firstIndex, secondIndex)} ${w.noun} ਨੂੰ ਮਿਲਾ ਕੇ ਕਿੰਨੀ ਬਣਦੀ ਹੈ?`,
    ],
  ));

  const ratioStems = (a: number, b: number): [string, string, string] => L3(lang,
    [
      `What is the ratio of ${m(a)} to that ${place(b)}?`,
      `${capital(mp(a, b))} are in what ratio?`,
      `What is the ratio of ${mp(a, b)}, respectively?`,
    ],
    [
      `${mp(a, b)} का अनुपात क्या है?`,
      `${mp(a, b)} किस अनुपात में है?`,
      `${mp(a, b)} का क्रमशः अनुपात क्या है?`,
    ],
    [
      `${mp(a, b)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      `${mp(a, b)} ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ?`,
      `${mp(a, b)} ਦਾ ਕ੍ਰਮਵਾਰ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    ],
  );
  const ratio = ratioDisplay(first, second);
  const ratioSurface = surface(seed + ":RATIO_OF_TWO_VALUES", ratioStems(firstIndex, secondIndex));

  const shareIndex = singleIndex;
  const share = formatPercent(counts[shareIndex]!, total);
  const shareSurface = surface(seed + ":SHARE_OF_TOTAL", L3(lang,
    [
      `What percentage of ${w.whole} is ${m(shareIndex)}?`,
      `${capital(m(shareIndex))} is what percent of ${w.whole}?`,
      `What share of ${w.whole}, in percent, does ${thing(shareIndex)} account for?`,
    ],
    [
      `${m(shareIndex)}, ${w.whole} का कितना प्रतिशत है?`,
      `${w.whole} में ${thing(shareIndex)} का हिस्सा कितने प्रतिशत है?`,
      `${w.whole} का कितना प्रतिशत ${place(shareIndex)} है?`,
    ],
    [
      `${m(shareIndex)}, ${w.whole} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      `${w.whole} ਵਿੱਚ ${thing(shareIndex)} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      `${w.whole} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${place(shareIndex)} ਹੈ?`,
    ],
  ));

  const average = formatQuotient(first + second, 2);
  const averageSurface = surface(seed + ":AVERAGE_OF_TWO_VALUES", L3(lang,
    [
      `What is the average ${w.noun} ${places(firstIndex, secondIndex)}?`,
      `What is the mean of ${mp(firstIndex, secondIndex)}?`,
      `Taking ${thing(firstIndex)} and ${thing(secondIndex)} together, what is the average ${w.noun} per ${w.per}?`,
    ],
    [
      `${mp(firstIndex, secondIndex)} का औसत क्या है?`,
      `${places(firstIndex, secondIndex)} औसत ${w.noun} कितनी है?`,
      `${thing(firstIndex)} और ${thing(secondIndex)} को मिलाकर प्रति ${w.per} औसत ${w.noun} कितनी है?`,
    ],
    [
      `${mp(firstIndex, secondIndex)} ਦੀ ਔਸਤ ਕੀ ਹੈ?`,
      `${places(firstIndex, secondIndex)} ਔਸਤ ${w.noun} ਕਿੰਨੀ ਹੈ?`,
      `${thing(firstIndex)} ਅਤੇ ${thing(secondIndex)} ਨੂੰ ਮਿਲਾ ਕੇ ਪ੍ਰਤੀ ${w.per} ਔਸਤ ${w.noun} ਕਿੰਨੀ ਹੈ?`,
    ],
  ));

  const hardCombined = chainValue + otherDerivedValue;
  const hardCombinedShare = formatPercent(hardCombined, total);
  const combinedDerivedSurface = surface(seed + ":COMBINED_DERIVED_SHARE", L3(lang,
    [
      `Together, ${thing(chainIndex)} and ${thing(otherDerivedIndex)} account for what percentage of ${w.whole}?`,
      `${capital(mp(chainIndex, otherDerivedIndex))}, taken together, form what percent of ${w.whole}?`,
      `What percentage of ${w.whole} do ${thing(chainIndex)} and ${thing(otherDerivedIndex)} account for together?`,
    ],
    [
      `${places(chainIndex, otherDerivedIndex)} मिलाकर ${w.noun}, ${w.whole} का कितना प्रतिशत है?`,
      `${w.whole} में ${thing(chainIndex)} और ${thing(otherDerivedIndex)} का संयुक्त हिस्सा कितने प्रतिशत है?`,
      `${w.whole} का कितना प्रतिशत ${places(chainIndex, otherDerivedIndex)} है?`,
    ],
    [
      `${places(chainIndex, otherDerivedIndex)} ਮਿਲਾ ਕੇ ${w.noun}, ${w.whole} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      `${w.whole} ਵਿੱਚ ${thing(chainIndex)} ਅਤੇ ${thing(otherDerivedIndex)} ਦਾ ਸਾਂਝਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`,
      `${w.whole} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${places(chainIndex, otherDerivedIndex)} ਹੈ?`,
    ],
  ));

  const remainderRatio = ratioDisplay(remainder, chainValue);
  const remainderRatioSurface = surface(seed + ":REMAINDER_TO_DERIVED_RATIO", ratioStems(remainderIndex, chainIndex));

  const drafts: Partial<Record<Di006V2TaskKind, Draft>> = {
    DIRECT_STATED_VALUE: {
      kind: "DIRECT_STATED_VALUE",
      difficulty: "Easy",
      stemSurfaceId: directSurface.id,
      stem: directSurface.text,
      answer: String(direct),
      candidates: counts.filter((_, index) => index !== directIndex).map((value, index) => ({
        text: String(value),
        misconceptionId: "READ_OTHER_CATEGORY_" + index,
        derivation: "Uses another category value instead of the directly stated category.",
      })),
      explanation: { keyIdea: keyIdea(lang, "DIRECT_STATED_VALUE"), steps: [givenStep(lang, stimulus)] },
      evidence: { categoryIndex: directIndex },
      numericStep,
    },
    SINGLE_RELATION_VALUE: {
      kind: "SINGLE_RELATION_VALUE",
      difficulty: "Easy",
      stemSurfaceId: singleSurface.id,
      stem: singleSurface.text,
      answer: String(counts[singleIndex]),
      candidates: [
        { text: String(direct), misconceptionId: "COPY_DIRECT_VALUE", derivation: "Copies the directly stated value without applying the relation." },
        { text: String(total - counts[singleIndex]!), misconceptionId: "USE_COMPLEMENT", derivation: "Uses the complement of the requested category." },
        ...counts.filter((_, index) => index !== singleIndex && index !== directIndex).map((value, index) => ({
          text: String(value), misconceptionId: "USE_OTHER_DERIVED_" + index, derivation: "Uses another derived category value.",
        })),
      ],
      explanation: { keyIdea: keyIdea(lang, "SINGLE_RELATION_VALUE"), steps: derivationSteps(lang, stimulus, singleIndex) },
      evidence: { categoryIndex: singleIndex },
      numericStep,
    },
    DIFFERENCE_BETWEEN_VALUES: {
      kind: "DIFFERENCE_BETWEEN_VALUES",
      difficulty: "Medium",
      stemSurfaceId: differenceSurface.id,
      stem: differenceSurface.text,
      answer: String(difference),
      candidates: [
        { text: String(first + second), misconceptionId: "ADD_INSTEAD_OF_SUBTRACT", derivation: "Adds the two values instead of finding their difference." },
        { text: String(Math.max(first, second)), misconceptionId: "USE_LARGER_ONLY", derivation: "Reports the larger category without subtracting." },
        { text: String(Math.min(first, second)), misconceptionId: "USE_SMALLER_ONLY", derivation: "Reports the smaller category without subtracting." },
        { text: formatQuotient(first + second, 2), misconceptionId: "USE_AVERAGE_INSTEAD_OF_DIFFERENCE", derivation: "Finds the average of the two values instead of their difference." },
        ...wrongPairDifferenceCandidates,
      ],
      explanation: {
        keyIdea: keyIdea(lang, "DIFFERENCE_BETWEEN_VALUES"),
        steps: [...pairSteps(firstIndex, secondIndex), `${L(lang, "Difference", "अंतर", "ਫ਼ਰਕ")} = ${Math.max(first, second)} − ${Math.min(first, second)} = ${difference}${e}`],
      },
      evidence: { firstIndex, secondIndex },
      numericStep,
    },
    COMBINED_TWO_VALUES: {
      kind: "COMBINED_TWO_VALUES",
      difficulty: "Medium",
      stemSurfaceId: combinedSurface.id,
      stem: combinedSurface.text,
      answer: String(combined),
      candidates: [
        { text: String(Math.abs(first - second)), misconceptionId: "SUBTRACT_INSTEAD_OF_ADD", derivation: "Finds the difference instead of the combined value." },
        { text: String(first), misconceptionId: "USE_FIRST_ONLY", derivation: "Uses only the first named category." },
        { text: String(second), misconceptionId: "USE_SECOND_ONLY", derivation: "Uses only the second named category." },
        { text: String(total - combined), misconceptionId: "USE_COMPLEMENT", derivation: "Reports the total of all other categories." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "COMBINED_TWO_VALUES"),
        steps: [...pairSteps(firstIndex, secondIndex), `${L(lang, "Together", "दोनों का योग", "ਦੋਹਾਂ ਦਾ ਜੋੜ")} = ${first} + ${second} = ${combined}${e}`],
      },
      evidence: { firstIndex, secondIndex },
      numericStep,
    },
    RATIO_OF_TWO_VALUES: {
      kind: "RATIO_OF_TWO_VALUES",
      difficulty: "Medium",
      stemSurfaceId: ratioSurface.id,
      stem: ratioSurface.text,
      answer: ratio,
      candidates: [
        { text: ratioDisplay(second, first), misconceptionId: "REVERSE_RATIO", derivation: "Reverses the order of the named categories." },
        { text: ratioDisplay(first, first + second), misconceptionId: "FIRST_TO_PAIR_TOTAL", derivation: "Compares the first category with the pair total." },
        { text: ratioDisplay(first + second, second), misconceptionId: "PAIR_TOTAL_TO_SECOND", derivation: "Uses the pair total as the first ratio term." },
        { text: ratioDisplay(Math.max(first, second), Math.abs(first - second) || 1), misconceptionId: "LARGER_TO_DIFFERENCE", derivation: "Compares the larger value with the difference." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "RATIO_OF_TWO_VALUES"),
        steps: [...pairSteps(firstIndex, secondIndex), ratioStep(lang, names[firstIndex]!, names[secondIndex]!, first, second)],
      },
      evidence: { firstIndex, secondIndex },
      numericStep: 1,
    },
    SHARE_OF_TOTAL: {
      kind: "SHARE_OF_TOTAL",
      difficulty: "Medium",
      stemSurfaceId: shareSurface.id,
      stem: shareSurface.text,
      answer: share,
      candidates: [
        ...counts
          .map((value, index) => ({ value, index }))
          .filter(({ index }) => index !== shareIndex)
          .map(({ value, index }) => ({
            text: formatPercent(value, total),
            misconceptionId: "USE_OTHER_CATEGORY_SHARE_" + index,
            derivation: "Uses the percentage share of another category from the same caselet.",
          })),
        { text: formatPercent(total - counts[shareIndex]!, total), misconceptionId: "USE_COMPLEMENT_SHARE", derivation: "Finds the share of all other categories instead of the requested category." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "SHARE_OF_TOTAL"),
        steps: [...derivationSteps(lang, stimulus, shareIndex), `${L(lang, "Share", "प्रतिशत हिस्सा", "ਪ੍ਰਤੀਸ਼ਤ ਹਿੱਸਾ")} = ${counts[shareIndex]}/${total} × 100 = ${share}${e}`],
      },
      evidence: { categoryIndex: shareIndex },
      numericStep: 5,
    },
    AVERAGE_OF_TWO_VALUES: {
      kind: "AVERAGE_OF_TWO_VALUES",
      difficulty: "Medium",
      stemSurfaceId: averageSurface.id,
      stem: averageSurface.text,
      answer: average,
      candidates: [
        { text: String(first + second), misconceptionId: "USE_SUM_NOT_AVERAGE", derivation: "Adds the two values but does not divide by two." },
        { text: String(first), misconceptionId: "USE_FIRST_ONLY", derivation: "Uses only the first category." },
        { text: String(second), misconceptionId: "USE_SECOND_ONLY", derivation: "Uses only the second category." },
        { text: formatQuotient(Math.abs(first - second), 2), misconceptionId: "AVERAGE_THE_DIFFERENCE", derivation: "Halves the difference instead of averaging the two values." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "AVERAGE_OF_TWO_VALUES"),
        steps: [...pairSteps(firstIndex, secondIndex), `${L(lang, "Average", "औसत", "ਔਸਤ")} = (${first} + ${second}) ÷ 2 = ${first + second} ÷ 2 = ${average}${e}`],
      },
      evidence: { firstIndex, secondIndex },
      numericStep,
    },
    CHAINED_RELATION_VALUE: {
      kind: "CHAINED_RELATION_VALUE",
      difficulty: "Hard",
      stemSurfaceId: chainSurface.id,
      stem: chainSurface.text,
      answer: String(chainValue),
      candidates: [
        { text: String(direct), misconceptionId: "STOP_AT_DIRECT_VALUE", derivation: "Uses the directly stated value without following the dependency chain." },
        { text: String(counts[chainRelation.sourceIndex]!), misconceptionId: "STOP_AT_INTERMEDIATE_VALUE", derivation: "Stops at the immediate source category instead of completing the final relation." },
        { text: String(remainder), misconceptionId: "USE_REMAINDER_CATEGORY", derivation: "Uses the remainder category instead of the chained category." },
        { text: String(total - chainValue), misconceptionId: "USE_COMPLEMENT", derivation: "Reports all values outside the requested category." },
      ],
      explanation: { keyIdea: keyIdea(lang, "CHAINED_RELATION_VALUE"), steps: derivationSteps(lang, stimulus, chainIndex) },
      evidence: { categoryIndex: chainIndex },
      numericStep,
    },
    REMAINDER_FROM_TOTAL: {
      kind: "REMAINDER_FROM_TOTAL",
      difficulty: "Hard",
      stemSurfaceId: remainderSurface.id,
      stem: remainderSurface.text,
      answer: String(remainder),
      candidates: [
        { text: String(knownSubtotal), misconceptionId: "REPORT_KNOWN_SUBTOTAL", derivation: "Adds the known categories but does not subtract from the total." },
        { text: String(direct), misconceptionId: "COPY_DIRECT_VALUE", derivation: "Copies the directly stated category." },
        { text: String(chainValue), misconceptionId: "USE_CHAINED_VALUE", derivation: "Uses a chained category instead of the remainder." },
        { text: String(total - direct), misconceptionId: "REMOVE_DIRECT_ONLY", derivation: "Subtracts only the directly stated category from the total." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "REMAINDER_FROM_TOTAL"),
        steps: [givenStep(lang, stimulus), ...allKnownSteps.filter((step) => step !== givenStep(lang, stimulus)), subtotalStep, remainderStep],
      },
      evidence: { categoryIndex: remainderIndex },
      numericStep,
    },
    COMBINED_DERIVED_SHARE: {
      kind: "COMBINED_DERIVED_SHARE",
      difficulty: "Hard",
      stemSurfaceId: combinedDerivedSurface.id,
      stem: combinedDerivedSurface.text,
      answer: hardCombinedShare,
      candidates: [
        { text: formatPercent(chainValue, total), misconceptionId: "USE_CHAIN_ONLY", derivation: "Uses only the chained category." },
        { text: formatPercent(otherDerivedValue, total), misconceptionId: "USE_OTHER_ONLY", derivation: "Uses only the second derived category." },
        { text: formatPercent(Math.abs(chainValue - otherDerivedValue), total), misconceptionId: "USE_DIFFERENCE_SHARE", derivation: "Uses the difference instead of the combined value." },
        { text: formatPercent(total - hardCombined, total), misconceptionId: "USE_COMPLEMENT_SHARE", derivation: "Finds the share of the other three categories." },
        { text: formatPercent(hardCombined, knownSubtotal), misconceptionId: "USE_PARTIAL_TOTAL_AS_BASE", derivation: "Uses the non-remainder subtotal instead of the overall total." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "COMBINED_DERIVED_SHARE"),
        steps: [
          ...pairSteps(chainIndex, otherDerivedIndex),
          `${L(lang, "Together", "दोनों का योग", "ਦੋਹਾਂ ਦਾ ਜੋੜ")} = ${chainValue} + ${otherDerivedValue} = ${hardCombined}${e}`,
          `${L(lang, "Share", "प्रतिशत हिस्सा", "ਪ੍ਰਤੀਸ਼ਤ ਹਿੱਸਾ")} = ${hardCombined}/${total} × 100 = ${hardCombinedShare}${e}`,
        ],
      },
      evidence: { firstIndex: chainIndex, secondIndex: otherDerivedIndex },
      numericStep: 5,
    },
    REMAINDER_TO_DERIVED_RATIO: {
      kind: "REMAINDER_TO_DERIVED_RATIO",
      difficulty: "Hard",
      stemSurfaceId: remainderRatioSurface.id,
      stem: remainderRatioSurface.text,
      answer: remainderRatio,
      candidates: [
        { text: ratioDisplay(chainValue, remainder), misconceptionId: "REVERSE_RATIO", derivation: "Reverses the requested ratio order." },
        { text: ratioDisplay(remainder, direct), misconceptionId: "USE_DIRECT_AS_SECOND_TERM", derivation: "Uses the directly stated category instead of the requested derived category." },
        { text: ratioDisplay(chainValue, direct), misconceptionId: "DROP_REMAINDER", derivation: "Forms a ratio between two non-remainder categories." },
        { text: ratioDisplay(total, chainValue), misconceptionId: "USE_TOTAL_AS_FIRST_TERM", derivation: "Uses the whole total instead of the remainder category." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "REMAINDER_TO_DERIVED_RATIO"),
        steps: [
          givenStep(lang, stimulus),
          ...allKnownSteps.filter((step) => step !== givenStep(lang, stimulus)),
          subtotalStep,
          remainderStep,
          ratioStep(lang, names[remainderIndex]!, names[chainIndex]!, remainder, chainValue),
        ],
      },
      evidence: { firstIndex: remainderIndex, secondIndex: chainIndex },
      numericStep: 1,
    },
  };

  // Percent-more questions use only pairs whose answer is a whole percentage,
  // as printed exam papers do.
  const excessPairs: [number, number][] = [];
  for (let i = 0; i < derivedIndexes.length; i += 1) {
    for (let j = i + 1; j < derivedIndexes.length; j += 1) {
      const a = derivedIndexes[i]!;
      const b = derivedIndexes[j]!;
      const larger = counts[a]! >= counts[b]! ? a : b;
      const smaller = larger === a ? b : a;
      const gap = counts[larger]! - counts[smaller]!;
      if (gap > 0 && (gap * 100) % counts[smaller]! === 0) excessPairs.push([larger, smaller]);
    }
  }
  if (excessPairs.length) {
    const [largerIndex, smallerIndex] = pick(seededRandom(seed + ":excess"), excessPairs);
    const larger = counts[largerIndex]!;
    const smaller = counts[smallerIndex]!;
    const excess = larger - smaller;
    const excessAnswer = formatPercent(excess, smaller);
    const excessSurface = surface(seed + ":RELATIVE_PERCENT_EXCESS", L3(lang,
      [
        `${capital(m(largerIndex))} is what percent more than that ${place(smallerIndex)}?`,
        `By what percentage does ${m(largerIndex)} exceed that ${place(smallerIndex)}?`,
        `By what percent is ${m(largerIndex)} higher than that ${place(smallerIndex)}?`,
      ],
      [
        `${m(largerIndex)}, ${m(smallerIndex)} से कितने प्रतिशत अधिक है?`,
        `${m(largerIndex)}, ${thing(smallerIndex)} की तुलना में कितने प्रतिशत अधिक है?`,
        `${thing(smallerIndex)} की तुलना में ${m(largerIndex)} कितने प्रतिशत ज़्यादा है?`,
      ],
      [
        `${m(largerIndex)}, ${m(smallerIndex)} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
        `${m(largerIndex)}, ${thing(smallerIndex)} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`,
        `${thing(smallerIndex)} ਦੇ ਮੁਕਾਬਲੇ ${m(largerIndex)} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਜ਼ਿਆਦਾ ਹੈ?`,
      ],
    ));
    drafts.RELATIVE_PERCENT_EXCESS = {
      kind: "RELATIVE_PERCENT_EXCESS",
      difficulty: "Hard",
      stemSurfaceId: excessSurface.id,
      stem: excessSurface.text,
      answer: excessAnswer,
      candidates: [
        { text: String(excess) + "%", misconceptionId: "USE_ABSOLUTE_GAP_AS_PERCENT", derivation: "Reports the numeric gap as though it were already a percentage." },
        { text: formatPercent(excess, larger), misconceptionId: "USE_LARGER_AS_BASE", derivation: "Uses the larger category as the comparison base." },
        { text: formatPercent(larger, smaller), misconceptionId: "REPORT_FULL_LARGER_PERCENT", derivation: "Reports the larger value as a percent of the smaller instead of only the excess." },
        { text: formatPercent(smaller, larger), misconceptionId: "REVERSE_COMPARISON", derivation: "Reverses the relative comparison." },
      ],
      explanation: {
        keyIdea: keyIdea(lang, "RELATIVE_PERCENT_EXCESS"),
        steps: [
          ...pairSteps(largerIndex, smallerIndex),
          `${L(lang, "Difference", "अंतर", "ਫ਼ਰਕ")} = ${larger} − ${smaller} = ${excess}${e}`,
          `${L(lang, "Percent more", "प्रतिशत अधिक", "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ")} = ${excess}/${smaller} × 100 = ${excessAnswer}${e}`,
        ],
      },
      evidence: { largerIndex, smallerIndex },
      numericStep: 5,
    };
  }
  return drafts;
}

function L3<T>(lang: CaseletLang, en: T, hi: T, pa: T): T {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

function validateSet(set: Omit<Di006V2QuestionSet, "validation">) {
  const checks: Di006V2ValidationCheck[] = [];
  const add = (id: string, passed: boolean, message: string) => checks.push({ id, passed, message });
  const counts = resolveDi006V2Counts(set.stimulus);
  const learnerText = [
    set.stimulus.learnerText,
    ...set.questions.flatMap((question) => [question.stem, question.explanation.keyIdea, ...question.explanation.steps]),
  ].join(" ").toLowerCase();
  const native = set.language !== "en";
  const nativeText = [
    set.stimulus.title,
    set.stimulus.instruction,
    set.stimulus.learnerText,
    set.stimulus.totalLabel,
    set.stimulus.unit,
    ...set.stimulus.categories,
    ...set.questions.flatMap((question) => [question.stem, ...question.options, question.explanation.keyIdea, ...question.explanation.steps]),
  ].join(" ");

  add("CASELET_KIND", set.stimulus.kind === "CASELET", "DI-006 V2 must expose prose caselet semantics.");
  add("FIVE_CATEGORIES", set.stimulus.categories.length === 5 && new Set(set.stimulus.categories).size === 5, "DI-006 V2 requires five distinct categories.");
  add("RELATION_COUNT", set.stimulus.relations.length === 3, "DI-006 V2 requires exactly three relational facts.");
  add("PROSE_STIMULUS", set.stimulus.learnerText.length > 180 && !/[|]/u.test(set.stimulus.learnerText), "DI-006 V2 stimulus must remain prose.");
  add("NO_TABLE_LANGUAGE", !/\btable\b|\brow\b|\bcolumn\b/iu.test(set.stimulus.learnerText), "DI-006 V2 must not leak table wording.");
  add("TOTAL_PARITY", counts.reduce((sum, value) => sum + value, 0) === set.stimulus.totalValue, "Resolved values must equal the stated total.");
  add("POSITIVE_INTEGERS", counts.every((value) => Number.isSafeInteger(value) && value > 0), "All caselet values must be positive integers.");
  add("FIVE_LINKED_QUESTIONS", set.questions.length === 5, "DI-006 V2 requires five linked questions.");
  add("DIFFICULTY_MIX", set.questions.filter((q) => q.difficulty === "Easy").length === 1 && set.questions.filter((q) => q.difficulty === "Medium").length === 2 && set.questions.filter((q) => q.difficulty === "Hard").length === 2, "Each set must contain 1 Easy + 2 Medium + 2 Hard.");
  add("DISTINCT_TASKS", new Set(set.questions.map((question) => question.kind)).size === 5, "Each linked question must use a distinct task family.");
  add("OPTION_COUNT", set.questions.every((question) => question.options.length === set.optionCount), "Every question must use the exam-profile option count.");
  add("UNIQUE_OPTIONS", set.questions.every((question) => new Set(question.options).size === question.options.length), "Displayed options must be unique.");
  add("ONE_CORRECT", set.questions.every((question) => question.optionMetadata.filter((option) => option.misconceptionId === "CORRECT").length === 1 && question.options[question.correctIndex] === question.answer), "Every question must have exactly one bound correct option.");
  add("WHOLE_ANSWERS", set.questions.every((question) => !question.answer.includes(".") && question.options.every((option) => !option.includes("."))), "Answers and options must be whole numbers, whole percentages or reduced ratios.");
  add("QUESTION_STEMS", set.questions.every((question) => question.stem.trim().endsWith("?")), "Every stem must be a question.");
  add("ANSWER_IN_LAST_STEP", set.questions.every((question) => question.explanation.steps[question.explanation.steps.length - 1]!.includes(question.answer)), "The last worked step must state the answer.");
  add("EXPLANATION_QUALITY", set.questions.every((question) => question.explanation.steps.length >= 1 && question.explanation.keyIdea.length >= 35), "Every question needs a clear worked explanation.");
  add("HARD_MULTI_STEP", set.questions.every((question) => question.difficulty !== "Hard" || question.explanation.steps.length >= 2), "Hard questions need more than one worked step.");
  add("BLOCKED_LANGUAGE", BLOCKED_LANGUAGE.every((blocked) => !learnerText.includes(blocked)), "Learner-facing wording must not contain blocked boilerplate.");
  add("NATIVE_SCRIPT", !native || !/[A-Za-z]/u.test(nativeText), "Hindi and Punjabi caselets must contain no Latin letters.");
  add("LIFECYCLE_LOCK", !set.traceability.questionStudioDiscoverable && !set.traceability.questionBankWritable && !set.traceability.testEligible && !set.traceability.mockTestEligible && !set.traceability.publiclyPublishable && !set.traceability.productionReleaseAuthorized, "DI-006 V2 must remain review-only.");
  return { valid: checks.every((check) => check.passed), checks };
}

export function generateDi006V2Set(input: {
  seed: string;
  examProfile: Di006V2ExamProfile;
  language?: CaseletLang;
}): Di006V2QuestionSet {
  const lang = input.language ?? "en";
  const optionCount = OPTION_COUNT[input.examProfile];
  const stimulus = buildStimulus(input.seed, lang);
  const counts = resolveDi006V2Counts(stimulus);
  const drafts = buildDrafts(input.seed, stimulus, lang);
  const available = (kinds: readonly Di006V2TaskKind[]) => kinds.filter((kind) => drafts[kind]);
  const selected = [
    pick(seededRandom(input.seed + ":easy"), available(EASY_KINDS)),
    ...shuffle(seededRandom(input.seed + ":medium"), available(MEDIUM_KINDS)).slice(0, 2),
    ...shuffle(seededRandom(input.seed + ":hard"), available(HARD_KINDS)).slice(0, 2),
  ];
  const selectedKinds = shuffle(seededRandom(input.seed + ":order"), selected);
  const setId = "DI-006-V2-" + hashSeed(input.seed + ":" + input.examProfile).toString(36);

  const questions = selectedKinds.map((kind, index): Di006V2Question => {
    const draft = drafts[kind]!;
    const optionPackage = buildOptions({
      seed: input.seed + ":" + input.examProfile + ":" + kind,
      optionCount,
      answer: draft.answer,
      candidates: draft.candidates,
      numericStep: draft.numericStep ?? 1,
      counts,
    });
    return {
      questionId: setId + "-Q" + String(index + 1),
      setId,
      kind,
      difficulty: draft.difficulty,
      stemSurfaceId: draft.stemSurfaceId,
      stem: draft.stem,
      options: optionPackage.options,
      optionMetadata: optionPackage.optionMetadata,
      correctIndex: optionPackage.correctIndex,
      answer: draft.answer,
      explanation: draft.explanation,
      evidence: draft.evidence,
    };
  });

  const withoutValidation = {
    packageId: "DI-006" as const,
    reviewVersion: "V2" as const,
    setId,
    seed: input.seed,
    language: lang,
    examProfile: input.examProfile,
    optionCount,
    setDifficulty: "CASELET_MIXED_V2" as const,
    stimulus,
    questions,
    traceability: {
      packageId: "DI-006" as const,
      representation: "CASELET" as const,
      parentFoundation: "DI-001" as const,
      setContractVersion: "DI-006-SET-CONTRACT-V2" as const,
      questionLogicVersion: "DI-006-QUESTION-LOGIC-V2" as const,
      arithmeticAuthority: "EXACT_INTEGER_RATIONAL" as const,
      reviewStatus: "UNREVIEWED" as const,
      questionStudioDiscoverable: false as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
    },
  };

  const validation = validateSet(withoutValidation);
  if (!validation.valid) {
    const failed = validation.checks.filter((check) => !check.passed).map((check) => check.id).join(", ");
    throw new Error("DI-006 V2 validation failed (" + input.seed + ", " + lang + "): " + failed);
  }
  return { ...withoutValidation, validation };
}
