import { gcdBigInt, hashSeed, pick, ratioDisplay, seededRandom, shuffle } from "../DI-001/exact";
import {
  CASELET_CONTEXTS,
  L,
  caseletInstruction,
  caseletWords,
  end,
  measure,
  measurePair,
  percentRelation,
  ratioRelation,
  type CaseletContext,
  type CaseletLang,
} from "./caselet-language-v2";
import type {
  Di006AdvancedDifficulty,
  Di006AdvancedExamProfile,
  Di006AdvancedQuestion,
  Di006AdvancedSet,
  Di006AdvancedStimulus,
  Di006AdvancedTask,
  Di006AdvancedTopology,
} from "./advanced-caselet-types";

// Mains-style DI-006 caselets. Each passage hides the five values behind a
// web of percentages, ratios or differences, so the learner has to rebuild
// them before answering. English, Hindi and Punjabi are written separately;
// the seed alone fixes the data, the questions and the option order.

const TOPOLOGIES: readonly Di006AdvancedTopology[] = [
  "PERCENT_DISTRIBUTION",
  "RATIO_NETWORK",
  "TWO_STAGE_ALLOCATION",
  "TWO_GROUP_COMPARISON",
  "CONDITIONAL_DERIVED",
];

const EASY: readonly Di006AdvancedTask[] = ["RECOVER_SINGLE_CATEGORY", "COMBINED_TWO_CATEGORIES"];
const MEDIUM: readonly Di006AdvancedTask[] = ["CATEGORY_DIFFERENCE", "CATEGORY_RATIO", "CATEGORY_SHARE_OF_TOTAL", "GROUP_TOTAL"];
const HARD: readonly Di006AdvancedTask[] = ["GROUP_RATIO", "DERIVED_PERCENT_EXCESS", "THREE_CATEGORY_TOTAL", "REMAINDER_AFTER_GROUP"];

const SHARE_SETS = [
  [10, 15, 20, 25, 30],
  [12, 18, 20, 24, 26],
  [5, 15, 20, 25, 35],
  [8, 12, 16, 24, 40],
] as const;

const STAGE_PLANS = [
  { groupShare: 60, first: [1, 2, 3], second: [3, 5] },
  { groupShare: 50, first: [2, 3, 5], second: [2, 3] },
  { groupShare: 80, first: [1, 3, 4], second: [1, 3] },
] as const;

const RN_PARTS = [3, 4, 5, 2, 6] as const;
const CD_PARTS = [2, 3, 4, 5, 6] as const;
const GAP_B = 40;
const GAP_C = 80;
const GAP_E = 80;

type State = Readonly<{
  lang: CaseletLang;
  topology: Di006AdvancedTopology;
  context: CaseletContext;
  names: readonly string[];
  values: readonly number[];
  total: number;
  learnerText: string;
  shares?: readonly number[];
  stage?: (typeof STAGE_PLANS)[number];
  partValue?: number;
}>;

const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function buildState(seed: string, lang: CaseletLang): State {
  const topology = pick(seededRandom(`${seed}:topology`), TOPOLOGIES);
  const context = pick(seededRandom(`${seed}:context`), CASELET_CONTEXTS);
  const w = caseletWords(lang, context);
  const order = shuffle(seededRandom(`${seed}:labels`), [0, 1, 2, 3, 4]);
  const names = order.map((index) => w.categories[index]!);
  const [n0, n1, n2, n3, n4] = names as [string, string, string, string, string];
  const m = (name: string) => measure(lang, w, name);
  const e = end(lang);

  if (topology === "PERCENT_DISTRIBUTION") {
    const total = 1000 + (hashSeed(`${seed}:total`) % 5) * 200;
    const shares = pick(seededRandom(`${seed}:shares`), SHARE_SETS);
    const values = shares.map((p) => (total * p) / 100);
    const [p0, p1, p2, p3] = shares;
    const sentence = L(
      lang,
      `The shares of ${w.thing(n0)}, ${w.thing(n1)}, ${w.thing(n2)} and ${w.thing(n3)} in this total are ${p0}%, ${p1}%, ${p2}% and ${p3}% respectively.`,
      `इस कुल में ${w.thing(n0)}, ${w.thing(n1)}, ${w.thing(n2)} और ${w.thing(n3)} का हिस्सा क्रमशः ${p0}%, ${p1}%, ${p2}% और ${p3}% है।`,
      `ਇਸ ਕੁੱਲ ਵਿੱਚ ${w.thing(n0)}, ${w.thing(n1)}, ${w.thing(n2)} ਅਤੇ ${w.thing(n3)} ਦਾ ਹਿੱਸਾ ਕ੍ਰਮਵਾਰ ${p0}%, ${p1}%, ${p2}% ਅਤੇ ${p3}% ਹੈ।`,
    );
    return {
      lang, topology, context, names, values, total, shares,
      learnerText: [w.totalSentence(total), capital(sentence), w.remainderSentence(n4)].join(" "),
    };
  }

  if (topology === "RATIO_NETWORK") {
    const partValue = 40 + (hashSeed(`${seed}:k`) % 4) * 20;
    const values = RN_PARTS.map((p) => p * partValue);
    const total = sum(values);
    const half = L(
      lang,
      `${capital(m(n3))} is half that ${w.place(n1)}.`,
      `${m(n3)}, ${m(n1)} की आधी है।`,
      `${m(n3)}, ${m(n1)} ਦੀ ਅੱਧੀ ਹੈ।`,
    );
    const twice = L(
      lang,
      `${capital(m(n4))} is twice that ${w.place(n0)}.`,
      `${m(n4)}, ${m(n0)} की दोगुनी है।`,
      `${m(n4)}, ${m(n0)} ਦੀ ਦੁੱਗਣੀ ਹੈ।`,
    );
    const facts = shuffle(seededRandom(`${seed}:facts`), [
      ratioRelation(lang, w, n0, n1, 3, 4),
      ratioRelation(lang, w, n1, n2, 4, 5),
      half,
      twice,
    ]);
    return { lang, topology, context, names, values, total, partValue, learnerText: [w.totalSentence(total), ...facts].join(" ") };
  }

  if (topology === "TWO_STAGE_ALLOCATION") {
    const total = 1200 + (hashSeed(`${seed}:total`) % 4) * 400;
    const stage = pick(seededRandom(`${seed}:stage`), STAGE_PLANS);
    const g1 = (total * stage.groupShare) / 100;
    const g2 = total - g1;
    const firstParts = sum(stage.first);
    const secondParts = sum(stage.second);
    const values = [
      ...stage.first.map((r) => (g1 * r) / firstParts),
      ...stage.second.map((r) => (g2 * r) / secondParts),
    ];
    const r1 = stage.first.join(":");
    const r2 = stage.second.join(":");
    const text = L(
      lang,
      `${capital(w.thing(n0))}, ${w.thing(n1)} and ${w.thing(n2)} together account for ${stage.groupShare}% of this total, shared among them in the ratio ${r1}. The rest is shared between ${w.thing(n3)} and ${w.thing(n4)} in the ratio ${r2}.`,
      `इस कुल का ${stage.groupShare}% भाग ${w.thing(n0)}, ${w.thing(n1)} और ${w.thing(n2)} का है, जो इनमें ${r1} के अनुपात में बँटा है। शेष भाग ${w.thing(n3)} और ${w.thing(n4)} में ${r2} के अनुपात में बँटा है।`,
      `ਇਸ ਕੁੱਲ ਦਾ ${stage.groupShare}% ਹਿੱਸਾ ${w.thing(n0)}, ${w.thing(n1)} ਅਤੇ ${w.thing(n2)} ਦਾ ਹੈ, ਜੋ ਇਨ੍ਹਾਂ ਵਿੱਚ ${r1} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਹੋਇਆ ਹੈ। ਬਾਕੀ ਹਿੱਸਾ ${w.thing(n3)} ਅਤੇ ${w.thing(n4)} ਵਿੱਚ ${r2} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਹੋਇਆ ਹੈ।`,
    );
    return { lang, topology, context, names, values, total, stage, learnerText: [w.totalSentence(total), text].join(" ") };
  }

  if (topology === "TWO_GROUP_COMPARISON") {
    const base = 200 + (hashSeed(`${seed}:base`) % 4) * 40;
    const values = [base, base + GAP_B, base + GAP_C, base * 2, base * 2 + GAP_E];
    const total = sum(values);
    const pairTotal = values[3]! + values[4]!;
    const exceeds = (target: string, source: string, gap: number) => L(
      lang,
      `${capital(m(target))} exceeds that ${w.place(source)} by ${gap}.`,
      `${m(target)}, ${w.thing(source)} की तुलना में ${gap} अधिक है।`,
      `${m(target)}, ${w.thing(source)} ਨਾਲੋਂ ${gap} ਵੱਧ ਹੈ।`,
    );
    const pair = L(
      lang,
      `${capital(measurePair(lang, w, n3, n4))} add up to ${pairTotal}.`,
      `${measurePair(lang, w, n3, n4)} का योग ${pairTotal} है।`,
      `${measurePair(lang, w, n3, n4)} ਦਾ ਜੋੜ ${pairTotal} ਹੈ।`,
    );
    const facts = shuffle(seededRandom(`${seed}:facts`), [exceeds(n1, n0, GAP_B), exceeds(n2, n0, GAP_C)]);
    return {
      lang, topology, context, names, values, total,
      learnerText: [w.totalSentence(total), ...facts, pair, exceeds(n4, n3, GAP_E)].join(" "),
    };
  }

  const a = 200 + (hashSeed(`${seed}:a`) % 4) * 40;
  const partValue = a / 2;
  const values = CD_PARTS.map((p) => p * partValue);
  const total = sum(values);
  const twice = L(
    lang,
    `${capital(m(n2))} is twice that ${w.place(n0)}.`,
    `${m(n2)}, ${m(n0)} की दोगुनी है।`,
    `${m(n2)}, ${m(n0)} ਦੀ ਦੁੱਗਣੀ ਹੈ।`,
  );
  return {
    lang, topology, context, names, values, total, partValue,
    learnerText: [
      w.totalSentence(total),
      percentRelation(lang, w, n1, n0, 50),
      twice,
      percentRelation(lang, w, n3, n2, 25),
      percentRelation(lang, w, n4, n3, 20),
    ].join(" "),
  };
}

// Worked steps that rebuild the values a question needs from the passage.
function derivationSteps(state: State, indexes: readonly number[]): string[] {
  const { lang, names, values, total } = state;
  const e = end(lang);
  const need = [...new Set(indexes)].sort((x, y) => x - y);
  const steps: string[] = [];

  if (state.topology === "PERCENT_DISTRIBUTION") {
    const shares = state.shares!;
    for (const i of need) {
      if (i === 4) {
        const known = shares.slice(0, 4);
        const label = L(lang, `${names[4]}'s share`, `${names[4]} का हिस्सा`, `${names[4]} ਦਾ ਹਿੱਸਾ`);
        steps.push(`${label} = 100% − (${known.map((p) => `${p}%`).join(" + ")}) = ${shares[4]}%${e}`);
      }
      steps.push(`${names[i]} = ${total} × ${shares[i]}/100 = ${values[i]}${e}`);
    }
    return steps;
  }

  if (state.topology === "RATIO_NETWORK" || state.topology === "CONDITIONAL_DERIVED") {
    const [n0, n1, n2, n3, n4] = names;
    if (state.topology === "RATIO_NETWORK") {
      steps.push(L(
        lang,
        `In parts: ${n0} = 3, ${n1} = 4, ${n2} = 5, ${n3} = 4 ÷ 2 = 2 and ${n4} = 2 × 3 = 6.`,
        `भागों में: ${n0} = 3, ${n1} = 4, ${n2} = 5, ${n3} = 4 ÷ 2 = 2 और ${n4} = 2 × 3 = 6।`,
        `ਹਿੱਸਿਆਂ ਵਿੱਚ: ${n0} = 3, ${n1} = 4, ${n2} = 5, ${n3} = 4 ÷ 2 = 2 ਅਤੇ ${n4} = 2 × 3 = 6।`,
      ));
    } else {
      steps.push(L(
        lang,
        `Take ${n0} as 2 parts. Then ${n1} = 150% of 2 = 3 parts, ${n2} = 2 × 2 = 4 parts, ${n3} = 125% of 4 = 5 parts and ${n4} = 120% of 5 = 6 parts.`,
        `${n0} को 2 भाग मानिए। तब ${n1} = 2 का 150% = 3 भाग, ${n2} = 2 × 2 = 4 भाग, ${n3} = 4 का 125% = 5 भाग और ${n4} = 5 का 120% = 6 भाग।`,
        `${n0} ਨੂੰ 2 ਹਿੱਸੇ ਮੰਨੋ। ਤਦ ${n1} = 2 ਦਾ 150% = 3 ਹਿੱਸੇ, ${n2} = 2 × 2 = 4 ਹਿੱਸੇ, ${n3} = 4 ਦਾ 125% = 5 ਹਿੱਸੇ ਅਤੇ ${n4} = 5 ਦਾ 120% = 6 ਹਿੱਸੇ।`,
      ));
    }
    const parts = state.topology === "RATIO_NETWORK" ? RN_PARTS : CD_PARTS;
    const partSum = parts.join(" + ");
    steps.push(L(
      lang,
      `Total parts = ${partSum} = 20, so one part = ${total} ÷ 20 = ${state.partValue}.`,
      `कुल भाग = ${partSum} = 20, इसलिए एक भाग = ${total} ÷ 20 = ${state.partValue}।`,
      `ਕੁੱਲ ਹਿੱਸੇ = ${partSum} = 20, ਇਸ ਲਈ ਇੱਕ ਹਿੱਸਾ = ${total} ÷ 20 = ${state.partValue}।`,
    ));
    for (const i of need) steps.push(`${names[i]} = ${parts[i]} × ${state.partValue} = ${values[i]}${e}`);
    return steps;
  }

  if (state.topology === "TWO_STAGE_ALLOCATION") {
    const stage = state.stage!;
    const g1 = (total * stage.groupShare) / 100;
    const g2 = total - g1;
    const [n0, n1, n2, n3, n4] = names;
    const firstParts = sum(stage.first);
    const secondParts = sum(stage.second);
    const groupOne = `${n0} + ${n1} + ${n2}`;
    const groupOneStep = L(
      lang,
      `${groupOne} = ${stage.groupShare}% of ${total} = ${g1}.`,
      `${groupOne} = ${total} का ${stage.groupShare}% = ${g1}।`,
      `${groupOne} = ${total} ਦਾ ${stage.groupShare}% = ${g1}।`,
    );
    if (need.some((i) => i <= 2)) steps.push(groupOneStep);
    for (const i of need.filter((i) => i <= 2)) steps.push(`${names[i]} = ${g1} × ${stage.first[i]}/${firstParts} = ${values[i]}${e}`);
    if (need.some((i) => i >= 3)) {
      if (!steps.includes(groupOneStep)) steps.push(groupOneStep);
      steps.push(`${n3} + ${n4} = ${total} − ${g1} = ${g2}${e}`);
    }
    for (const i of need.filter((i) => i >= 3)) steps.push(`${names[i]} = ${g2} × ${stage.second[i - 3]}/${secondParts} = ${values[i]}${e}`);
    return steps;
  }

  // TWO_GROUP_COMPARISON
  const [n0, n1, n2, n3, n4] = names;
  const pairTotal = values[3]! + values[4]!;
  if (need.some((i) => i >= 3)) {
    steps.push(L(
      lang,
      `${n4} + ${n3} = ${pairTotal} and ${n4} − ${n3} = ${GAP_E}, so ${n3} = (${pairTotal} − ${GAP_E}) ÷ 2 = ${values[3]}.`,
      `${n4} + ${n3} = ${pairTotal} और ${n4} − ${n3} = ${GAP_E}, इसलिए ${n3} = (${pairTotal} − ${GAP_E}) ÷ 2 = ${values[3]}।`,
      `${n4} + ${n3} = ${pairTotal} ਅਤੇ ${n4} − ${n3} = ${GAP_E}, ਇਸ ਲਈ ${n3} = (${pairTotal} − ${GAP_E}) ÷ 2 = ${values[3]}।`,
    ));
    if (need.includes(4)) steps.push(`${n4} = ${values[3]} + ${GAP_E} = ${values[4]}${e}`);
  }
  if (need.some((i) => i <= 2)) {
    const rest = total - pairTotal;
    const base = values[0]!;
    steps.push(`${n0} + ${n1} + ${n2} = ${total} − ${pairTotal} = ${rest}${e}`);
    steps.push(L(
      lang,
      `${n0} + (${n0} + ${GAP_B}) + (${n0} + ${GAP_C}) = ${rest}, so 3 × ${n0} = ${rest} − ${GAP_B + GAP_C} = ${rest - GAP_B - GAP_C} and ${n0} = ${base}.`,
      `${n0} + (${n0} + ${GAP_B}) + (${n0} + ${GAP_C}) = ${rest}, इसलिए 3 × ${n0} = ${rest} − ${GAP_B + GAP_C} = ${rest - GAP_B - GAP_C} और ${n0} = ${base}।`,
      `${n0} + (${n0} + ${GAP_B}) + (${n0} + ${GAP_C}) = ${rest}, ਇਸ ਲਈ 3 × ${n0} = ${rest} − ${GAP_B + GAP_C} = ${rest - GAP_B - GAP_C} ਅਤੇ ${n0} = ${base}।`,
    ));
    if (need.includes(1)) steps.push(`${n1} = ${base} + ${GAP_B} = ${values[1]}${e}`);
    if (need.includes(2)) steps.push(`${n2} = ${base} + ${GAP_C} = ${values[2]}${e}`);
  }
  return steps;
}

const KEY_IDEAS: Readonly<Record<Di006AdvancedTask, readonly [string, string, string]>> = {
  RECOVER_SINGLE_CATEGORY: [
    "Rebuild this value from the facts in the passage, using the total wherever a fact is tied to it.",
    "अनुच्छेद के तथ्यों को क्रम से लगाकर यह मान प्राप्त कीजिए; जहाँ तथ्य कुल से जुड़ा हो, वहाँ कुल का उपयोग कीजिए।",
    "ਪੈਰੇ ਦੇ ਤੱਥਾਂ ਨੂੰ ਕ੍ਰਮ ਨਾਲ ਲਗਾ ਕੇ ਇਹ ਮੁੱਲ ਪਤਾ ਕਰੋ; ਜਿੱਥੇ ਤੱਥ ਕੁੱਲ ਨਾਲ ਜੁੜਿਆ ਹੋਵੇ, ਉੱਥੇ ਕੁੱਲ ਵਰਤੋ।",
  ],
  COMBINED_TWO_CATEGORIES: [
    "Work out both values from the passage and add them.",
    "दोनों मान अनुच्छेद की मदद से प्राप्त कीजिए और उनका योग लीजिए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੈਰੇ ਦੀ ਮਦਦ ਨਾਲ ਪਤਾ ਕਰੋ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਲਓ।",
  ],
  CATEGORY_DIFFERENCE: [
    "Work out both values from the passage and subtract the smaller from the larger.",
    "दोनों मान अनुच्छेद की मदद से प्राप्त कीजिए और बड़े में से छोटा घटाइए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੈਰੇ ਦੀ ਮਦਦ ਨਾਲ ਪਤਾ ਕਰੋ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।",
  ],
  CATEGORY_RATIO: [
    "Write the two values in the order asked and divide both by their HCF.",
    "दोनों मान पूछे गए क्रम में लिखकर दोनों को उनके म.स.प. से भाग दीजिए।",
    "ਦੋਵੇਂ ਮੁੱਲ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖ ਕੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਵੰਡੋ।",
  ],
  CATEGORY_SHARE_OF_TOTAL: [
    "Percentage share = part ÷ total × 100, where the total is the one stated in the passage.",
    "प्रतिशत हिस्सा = भाग ÷ कुल × 100, जहाँ कुल वही है जो अनुच्छेद में दिया है।",
    "ਪ੍ਰਤੀਸ਼ਤ ਹਿੱਸਾ = ਭਾਗ ÷ ਕੁੱਲ × 100, ਜਿੱਥੇ ਕੁੱਲ ਉਹੀ ਹੈ ਜੋ ਪੈਰੇ ਵਿੱਚ ਦਿੱਤਾ ਹੈ।",
  ],
  GROUP_TOTAL: [
    "Work out the three values from the passage and add them together.",
    "तीनों मान अनुच्छेद की मदद से प्राप्त कीजिए और उनका योग लीजिए।",
    "ਤਿੰਨੇ ਮੁੱਲ ਪੈਰੇ ਦੀ ਮਦਦ ਨਾਲ ਪਤਾ ਕਰੋ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਲਓ।",
  ],
  GROUP_RATIO: [
    "Add each pair, then write the two sums as a ratio in the order asked and reduce it.",
    "हर जोड़ी का योग लेकर दोनों योगों का अनुपात पूछे गए क्रम में लिखिए और सरल कीजिए।",
    "ਹਰ ਜੋੜੀ ਦਾ ਜੋੜ ਲੈ ਕੇ ਦੋਹਾਂ ਜੋੜਾਂ ਦਾ ਅਨੁਪਾਤ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ ਅਤੇ ਸਰਲ ਕਰੋ।",
  ],
  DERIVED_PERCENT_EXCESS: [
    "Percent more = difference ÷ the smaller value × 100, so the smaller value is the base.",
    "प्रतिशत अधिक = अंतर ÷ छोटा मान × 100, यानी आधार छोटा मान है।",
    "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ = ਫ਼ਰਕ ÷ ਛੋਟਾ ਮੁੱਲ × 100, ਭਾਵ ਆਧਾਰ ਛੋਟਾ ਮੁੱਲ ਹੈ।",
  ],
  THREE_CATEGORY_TOTAL: [
    "Add the three values, add the other two, and subtract the smaller sum from the larger.",
    "तीनों मानों का योग और बाकी दोनों का योग लेकर बड़े योग में से छोटा योग घटाइए।",
    "ਤਿੰਨਾਂ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਅਤੇ ਬਾਕੀ ਦੋਹਾਂ ਦਾ ਜੋੜ ਲੈ ਕੇ ਵੱਡੇ ਜੋੜ ਵਿੱਚੋਂ ਛੋਟਾ ਜੋੜ ਘਟਾਓ।",
  ],
  REMAINDER_AFTER_GROUP: [
    "The other three together equal the total minus the two that are left out.",
    "बाकी तीनों का योग = कुल − छोड़े गए दोनों का योग।",
    "ਬਾਕੀ ਤਿੰਨਾਂ ਦਾ ਜੋੜ = ਕੁੱਲ − ਛੱਡੇ ਗਏ ਦੋਹਾਂ ਦਾ ਜੋੜ।",
  ],
};

function surface(seed: string, variants: readonly string[]) {
  return variants[hashSeed(seed) % variants.length]!;
}

function gcdOf(values: readonly number[]) {
  return values.reduce((g, v) => Number(gcdBigInt(BigInt(g), BigInt(v))), values[0]!);
}

function buildOptions(seed: string, answer: string, candidates: readonly string[], fallbackStep: number) {
  const seen = new Set<string>();
  const kept: string[] = [];
  const add = (text: string) => {
    if (!text || seen.has(text) || text.includes(".") || text.startsWith("-") || /^0(?::|%|$)|:0$/u.test(text)) return;
    seen.add(text);
    kept.push(text);
  };
  add(answer);
  candidates.forEach(add);
  const ratio = answer.match(/^(\d+):(\d+)$/u);
  const percent = answer.match(/^(\d+)%$/u);
  for (let k = 1; kept.length < 5 && k <= 20; k += 1) {
    if (ratio) {
      const a = Number(ratio[1]), b = Number(ratio[2]);
      add(ratioDisplay(a + k, b));
      add(ratioDisplay(a, b + k));
    } else if (percent) {
      const v = Number(percent[1]);
      add(`${v + 5 * k}%`);
      if (v - 5 * k > 0) add(`${v - 5 * k}%`);
    } else {
      const v = Number(answer);
      add(String(v + fallbackStep * k));
      if (v - fallbackStep * k > 0) add(String(v - fallbackStep * k));
    }
  }
  if (kept.length < 5) throw new Error(`DI-006 advanced could not build five options for ${answer}.`);
  return shuffle(seededRandom(`${seed}:options`), kept.slice(0, 5));
}

type Draft = Readonly<{ stem: string; answer: string; candidates: string[]; steps: string[] }>;

function drafts(state: State, seed: string): Partial<Record<Di006AdvancedTask, Draft>> {
  const { lang, names, values, total } = state;
  const w = caseletWords(lang, state.context);
  const e = end(lang);
  const m = (i: number) => measure(lang, w, names[i]!);
  const mp = (i: number, j: number) => measurePair(lang, w, names[i]!, names[j]!);
  const t = (i: number) => w.thing(names[i]!);
  const place = (i: number) => w.place(names[i]!);
  const ids = shuffle(seededRandom(`${seed}:ids`), [0, 1, 2, 3, 4]);
  const [i, j, k, l, n] = ids as [number, number, number, number, number];
  const vi = values[i]!, vj = values[j]!, vk = values[k]!, vl = values[l]!, vn = values[n]!;
  const others = (exclude: readonly number[]) => values.filter((_, index) => !exclude.includes(index)).map(String);
  const out: Partial<Record<Di006AdvancedTask, Draft>> = {};
  const S = (key: string, en: string[], hi: string[], pa: string[]) => surface(`${seed}:${key}`, lang === "en" ? en : lang === "hi" ? hi : pa);
  const largeI = vi >= vj ? i : j;
  const smallI = largeI === i ? j : i;

  out.RECOVER_SINGLE_CATEGORY = {
    stem: surface(`${seed}:single`, w.howMany(names[i]!)),
    answer: String(vi),
    candidates: [...others([i]), String(total - vi)],
    steps: derivationSteps(state, [i]),
  };

  const combined = vi + vj;
  out.COMBINED_TWO_CATEGORIES = {
    stem: S("combined",
      [`What is the combined ${w.noun} ${w.places(names[i]!, names[j]!)}?`, `What is the total of ${mp(i, j)}?`, `What do ${mp(i, j)} add up to?`],
      [`${w.places(names[i]!, names[j]!)} कुल मिलाकर ${w.noun} कितनी है?`, `${mp(i, j)} का योग क्या है?`],
      [`${w.places(names[i]!, names[j]!)} ਕੁੱਲ ਮਿਲਾ ਕੇ ${w.noun} ਕਿੰਨੀ ਹੈ?`, `${mp(i, j)} ਦਾ ਜੋੜ ਕੀ ਹੈ?`]),
    answer: String(combined),
    candidates: [String(Math.abs(vi - vj)), String(total - combined), String(vi + vk), String(vj + vk), String(combined + vk)],
    steps: [...derivationSteps(state, [i, j]), `${L(lang, "Together", "दोनों का योग", "ਦੋਹਾਂ ਦਾ ਜੋੜ")} = ${vi} + ${vj} = ${combined}${e}`],
  };

  const difference = Math.abs(vi - vj);
  out.CATEGORY_DIFFERENCE = {
    stem: S("difference",
      [`What is the difference between ${mp(i, j)}?`, `By how much does ${m(largeI)} exceed that ${place(smallI)}?`],
      [`${mp(i, j)} में कितना अंतर है?`, `${m(largeI)}, ${t(smallI)} की तुलना में कितनी अधिक है?`],
      [`${mp(i, j)} ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`, `${m(largeI)}, ${t(smallI)} ਨਾਲੋਂ ਕਿੰਨੀ ਵੱਧ ਹੈ?`]),
    answer: String(difference),
    candidates: [String(Math.abs(vi - vk)), String(Math.abs(vj - vk)), String(Math.abs(vl - vn)), String(combined), String(Math.abs(vk - vl))],
    steps: [...derivationSteps(state, [i, j]), `${L(lang, "Difference", "अंतर", "ਫ਼ਰਕ")} = ${Math.max(vi, vj)} − ${Math.min(vi, vj)} = ${difference}${e}`],
  };

  const ratioAnswer = ratioDisplay(vi, vj);
  const g = Number(gcdBigInt(BigInt(vi), BigInt(vj)));
  out.CATEGORY_RATIO = {
    stem: S("ratio",
      [`What is the ratio of ${m(i)} to that ${place(j)}?`, `What is the ratio of ${mp(i, j)}, respectively?`],
      [`${mp(i, j)} का अनुपात क्या है?`, `${mp(i, j)} का क्रमशः अनुपात क्या है?`],
      [`${mp(i, j)} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${mp(i, j)} ਦਾ ਕ੍ਰਮਵਾਰ ਅਨੁਪਾਤ ਕੀ ਹੈ?`]),
    answer: ratioAnswer,
    candidates: [ratioDisplay(vj, vi), ratioDisplay(vi, vk), ratioDisplay(vk, vj), ratioDisplay(vi, vi + vj), ratioDisplay(vi + vj, vj)],
    steps: [
      ...derivationSteps(state, [i, j]),
      `${names[i]} : ${names[j]} = ${vi} : ${vj} = ${ratioAnswer}${g > 1 ? " " + L(lang, `(dividing both by ${g})`, `(दोनों को ${g} से भाग देकर)`, `(ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`) : ""}${e}`,
    ],
  };

  const shareIndex = ids.find((index) => (values[index]! * 100) % total === 0);
  if (shareIndex !== undefined) {
    const v = values[shareIndex]!;
    const share = `${(v * 100) / total}%`;
    const pctOf = (x: number) => ((x * 100) % total === 0 ? `${(x * 100) / total}%` : "");
    out.CATEGORY_SHARE_OF_TOTAL = {
      stem: S("share",
        [`What percentage of ${w.whole} is ${m(shareIndex)}?`, `${capital(m(shareIndex))} is what percent of ${w.whole}?`],
        [`${m(shareIndex)}, ${w.whole} का कितना प्रतिशत है?`, `${w.whole} में ${t(shareIndex)} का हिस्सा कितने प्रतिशत है?`],
        [`${m(shareIndex)}, ${w.whole} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`, `${w.whole} ਵਿੱਚ ${t(shareIndex)} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`]),
      answer: share,
      candidates: [pctOf(total - v), ...values.filter((_, index) => index !== shareIndex).map(pctOf)],
      steps: [...derivationSteps(state, [shareIndex]), `${L(lang, "Share", "प्रतिशत हिस्सा", "ਪ੍ਰਤੀਸ਼ਤ ਹਿੱਸਾ")} = ${v}/${total} × 100 = ${share}${e}`],
    };
  }

  const three = vi + vj + vk;
  const threeNames = L(lang, `${t(i)}, ${t(j)} and ${t(k)}`, `${t(i)}, ${t(j)} और ${t(k)}`, `${t(i)}, ${t(j)} ਅਤੇ ${t(k)}`);
  out.GROUP_TOTAL = {
    stem: S("group-total",
      [`Taking ${threeNames} together, what is the ${w.noun}?`, `In terms of the ${w.noun}, what is the total of ${threeNames}?`],
      [`${threeNames} को मिलाकर ${w.noun} कितनी है?`, `${threeNames} का कुल योग कितना है?`],
      [`${threeNames} ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਕਿੰਨੀ ਹੈ?`]),
    answer: String(three),
    candidates: [String(total - three), String(vi + vj), String(vj + vk), String(three + vl), String(vi + vk)],
    steps: [...derivationSteps(state, [i, j, k]), `${L(lang, "Together", "तीनों का योग", "ਤਿੰਨਾਂ ਦਾ ਜੋੜ")} = ${vi} + ${vj} + ${vk} = ${three}${e}`],
  };

  const left = vi + vj;
  const right = vk + vl;
  const groupRatio = ratioDisplay(left, right);
  const pairText = (a: number, b: number) => L(lang, `${t(a)} and ${t(b)}`, `${t(a)} और ${t(b)}`, `${t(a)} ਅਤੇ ${t(b)}`);
  const gg = Number(gcdBigInt(BigInt(left), BigInt(right)));
  out.GROUP_RATIO = {
    stem: S("group-ratio",
      [`In terms of the ${w.noun}, what is the ratio of ${pairText(i, j)} together to ${pairText(k, l)} together?`],
      [`${pairText(i, j)} को मिलाकर ${w.noun} का, ${pairText(k, l)} को मिलाकर ${w.noun} से अनुपात क्या है?`],
      [`${pairText(i, j)} ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਦਾ, ${pairText(k, l)} ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`]),
    answer: groupRatio,
    candidates: [ratioDisplay(right, left), ratioDisplay(vi, vk), ratioDisplay(left, total), ratioDisplay(vi + vk, vj + vl), ratioDisplay(left, right + vn)],
    steps: [
      ...derivationSteps(state, [i, j, k, l]),
      `${names[i]} + ${names[j]} = ${vi} + ${vj} = ${left}${e}`,
      `${names[k]} + ${names[l]} = ${vk} + ${vl} = ${right}${e}`,
      `${left} : ${right} = ${groupRatio}${gg > 1 ? " " + L(lang, `(dividing both by ${gg})`, `(दोनों को ${gg} से भाग देकर)`, `(ਦੋਹਾਂ ਨੂੰ ${gg} ਨਾਲ ਵੰਡ ਕੇ)`) : ""}${e}`,
    ],
  };

  const excessPairs: [number, number][] = [];
  for (const a of ids) for (const b of ids) {
    if (values[a]! > values[b]! && ((values[a]! - values[b]!) * 100) % values[b]! === 0) excessPairs.push([a, b]);
  }
  if (excessPairs.length) {
    const [li, si] = pick(seededRandom(`${seed}:excess`), excessPairs);
    const big = values[li]!, small = values[si]!, gap = big - small;
    const pct = `${(gap * 100) / small}%`;
    out.DERIVED_PERCENT_EXCESS = {
      stem: S("excess",
        [`${capital(m(li))} is what percent more than that ${place(si)}?`, `By what percentage does ${m(li)} exceed that ${place(si)}?`],
        [`${m(li)}, ${m(si)} से कितने प्रतिशत अधिक है?`, `${m(li)}, ${t(si)} की तुलना में कितने प्रतिशत अधिक है?`],
        [`${m(li)}, ${m(si)} ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`, `${m(li)}, ${t(si)} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`]),
      answer: pct,
      candidates: [
        (gap * 100) % big === 0 ? `${(gap * 100) / big}%` : "",
        (big * 100) % small === 0 ? `${(big * 100) / small}%` : "",
        gap <= 100 ? `${gap}%` : "",
      ],
      steps: [
        ...derivationSteps(state, [li, si]),
        `${L(lang, "Difference", "अंतर", "ਫ਼ਰਕ")} = ${big} − ${small} = ${gap}${e}`,
        `${L(lang, "Percent more", "प्रतिशत अधिक", "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ")} = ${gap}/${small} × 100 = ${pct}${e}`,
      ],
    };
  }

  const two = vl + vn;
  if (three !== two) {
    const gapThree = Math.abs(three - two);
    out.THREE_CATEGORY_TOTAL = {
      stem: S("three-vs-two",
        [`In terms of the ${w.noun}, by how much do ${threeNames} together differ from ${pairText(l, n)} together?`],
        [`${threeNames} को मिलाकर ${w.noun} और ${pairText(l, n).replace(" और ", " तथा ")} को मिलाकर ${w.noun} में कितना अंतर है?`],
        [`${threeNames} ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਅਤੇ ${t(l)} ਤੇ ${t(n)} ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`]),
      answer: String(gapThree),
      candidates: [String(three), String(two), String(three + two), String(Math.abs(vi + vj - two)), String(Math.abs(three - vl))],
      steps: [
        ...derivationSteps(state, [i, j, k, l, n]),
        `${names[i]} + ${names[j]} + ${names[k]} = ${three}${e}`,
        `${names[l]} + ${names[n]} = ${two}${e}`,
        `${L(lang, "Difference", "अंतर", "ਫ਼ਰਕ")} = ${Math.max(three, two)} − ${Math.min(three, two)} = ${gapThree}${e}`,
      ],
    };
  }

  const leftOut = vi + vj;
  const rest = total - leftOut;
  out.REMAINDER_AFTER_GROUP = {
    stem: S("remainder",
      [`Leaving out ${pairText(i, j)}, what is the ${w.noun} of the other three together?`],
      [`${pairText(i, j)} को छोड़कर, बाकी तीनों को मिलाकर ${w.noun} कितनी है?`],
      [`${pairText(i, j)} ਨੂੰ ਛੱਡ ਕੇ, ਬਾਕੀ ਤਿੰਨਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ${w.noun} ਕਿੰਨੀ ਹੈ?`]),
    answer: String(rest),
    candidates: [String(leftOut), String(total - vi), String(total - vj), String(rest - vk), String(rest + vk)],
    steps: [
      ...derivationSteps(state, [i, j]),
      `${names[i]} + ${names[j]} = ${vi} + ${vj} = ${leftOut}${e}`,
      `${L(lang, "The other three", "बाकी तीनों", "ਬਾਕੀ ਤਿੰਨੇ")} = ${total} − ${leftOut} = ${rest}${e}`,
    ],
  };

  for (const draft of Object.values(out)) {
    if (!draft) continue;
    draft.candidates.splice(0, draft.candidates.length, ...draft.candidates.filter(Boolean));
  }
  return out;
}

function validate(set: Di006AdvancedSet, lang: CaseletLang) {
  const problems: string[] = [];
  for (const q of set.questions) {
    if (q.options.length !== 5 || new Set(q.options).size !== 5) problems.push(`${q.kind}: options`);
    if (q.options[q.correctIndex] !== q.answer) problems.push(`${q.kind}: answer binding`);
    if (!q.stem.trim().endsWith("?")) problems.push(`${q.kind}: stem is not a question`);
    if (q.answer.includes(".") || q.options.some((o) => o.includes("."))) problems.push(`${q.kind}: decimal`);
    if (!q.explanation.steps[q.explanation.steps.length - 1]!.includes(q.answer)) problems.push(`${q.kind}: last step lacks answer`);
    if (q.difficulty === "Hard" && q.explanation.steps.length < 2) problems.push(`${q.kind}: thin hard working`);
  }
  if (lang !== "en") {
    const text = [set.stimulus.title, set.stimulus.instruction, set.stimulus.learnerText, set.stimulus.unit, ...set.stimulus.categories, ...set.questions.flatMap((q) => [q.stem, ...q.options, q.explanation.keyIdea, ...q.explanation.steps])].join(" ");
    if (/[A-Za-z]/u.test(text)) problems.push("Latin letters in native text");
  }
  if (problems.length) throw new Error(`DI-006 advanced validation failed (${set.seed}, ${lang}): ${problems.join("; ")}`);
}

export function generateDi006AdvancedCaseletSet(input: {
  seed: string;
  examProfile?: Di006AdvancedExamProfile;
  language?: CaseletLang;
}): Di006AdvancedSet {
  const lang = input.language ?? "en";
  const examProfile = input.examProfile ?? "BANKING_MAINS";
  const state = buildState(input.seed, lang);
  const available = drafts(state, input.seed);
  const has = (kinds: readonly Di006AdvancedTask[]) => kinds.filter((kind) => available[kind]);
  const tasks: [Di006AdvancedTask, Di006AdvancedDifficulty][] = [
    [pick(seededRandom(`${input.seed}:e`), has(EASY)), "Easy"],
    ...shuffle(seededRandom(`${input.seed}:m`), has(MEDIUM)).slice(0, 2).map((kind) => [kind, "Medium"] as [Di006AdvancedTask, Di006AdvancedDifficulty]),
    ...shuffle(seededRandom(`${input.seed}:h`), has(HARD)).slice(0, 2).map((kind) => [kind, "Hard"] as [Di006AdvancedTask, Di006AdvancedDifficulty]),
  ];
  const step = gcdOf(state.values);
  const questions: Di006AdvancedQuestion[] = tasks.map(([kind, difficulty], index) => {
    const draft = available[kind]!;
    const options = buildOptions(`${input.seed}:${kind}:${index}`, draft.answer, draft.candidates, step);
    const [en, hi, pa] = KEY_IDEAS[kind];
    return {
      questionId: `DI-006-ADV:${input.seed}:${kind}:${index}:Q${index + 1}`,
      kind,
      difficulty,
      stem: draft.stem,
      options,
      correctIndex: options.indexOf(draft.answer),
      answer: draft.answer,
      explanation: { keyIdea: L(lang, en, hi, pa), steps: draft.steps },
    };
  });
  const w = caseletWords(lang, state.context);
  const stimulus: Di006AdvancedStimulus = {
    kind: "ADVANCED_CASELET",
    topology: state.topology,
    title: w.title,
    instruction: caseletInstruction(lang),
    learnerText: state.learnerText,
    categories: state.names,
    totalValue: state.total,
    unit: w.unit,
  };
  const set: Di006AdvancedSet = { packageId: "DI-006", mode: "ADVANCED_CASELET_TOPOLOGIES_V1", seed: input.seed, examProfile, stimulus, resolvedValues: state.values, questions };
  validate(set, lang);
  return set;
}

export const DI006_ADVANCED_TOPOLOGIES = Object.freeze([...TOPOLOGIES]);
export const DI006_ADVANCED_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
