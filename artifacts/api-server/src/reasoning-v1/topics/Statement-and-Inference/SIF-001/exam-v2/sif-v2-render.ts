/**
 * Statement & Inference exam-v2: renders the hand-authored banks into the
 * question forms used in SSC, state and banking papers.
 *
 * Forms:
 * - two inferences, SSC style (Only I / Only II / Both / Neither)
 * - two inferences, banking style (adds "Either I or II")
 * - three inferences with combination answers
 * - which one can be inferred / which one does NOT follow
 * - banking passage: grade one inference on the five-point scale
 */

import {
  answerLine, comboOptions, fill, mapText, numbered, sentence, shuffleOptions, stemOf, t,
  VxSkip, type VxBuilt, type VxRng,
} from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxChapter, VxForm, VxUnit } from "../../../../shared/verbal-exam-v2/runtime.ts";
import type { SifV2Grade, SifV2Item, SifV2Passage, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { SIF_V2_BANK_A } from "./bank-a.ts";
import { SIF_V2_BANK_B } from "./bank-b.ts";
import { SIF_V2_BANK_C, SIF_V2_PASSAGES } from "./bank-c.ts";

export const SIF_V2_ITEMS: readonly SifV2Item[] = [...SIF_V2_BANK_A, ...SIF_V2_BANK_B, ...SIF_V2_BANK_C];
export { SIF_V2_PASSAGES };

export const SIF_V2_CP_IDS = [
  "SIF-CP001", "SIF-CP002", "SIF-CP003", "SIF-CP004", "SIF-CP005", "SIF-CP006", "SIF-CP007", "SIF-CP008", "SIF-CP009",
  "SIF-CP010", "SIF-CP011", "SIF-CP012", "SIF-CP013", "SIF-CP014", "SIF-CP015", "SIF-CP016", "SIF-CP017",
] as const;

export const SIF_V2_CP_TITLES: Readonly<Record<(typeof SIF_V2_CP_IDS)[number], string>> = {
  "SIF-CP001": "Direct facts and simple arithmetic in the statement",
  "SIF-CP002": "Either-or outcomes and undecided matters",
  "SIF-CP003": "All, some, most and none",
  "SIF-CP004": "Comparisons and rankings",
  "SIF-CP005": "Suggested reasons and possible factors",
  "SIF-CP006": "Purpose behind a step",
  "SIF-CP007": "Negative statements and what they rule out",
  "SIF-CP008": "Putting two or three facts together",
  "SIF-CP009": "Figures, shares and rates",
  "SIF-CP010": "If and whenever conditions",
  "SIF-CP011": "Several factors together",
  "SIF-CP012": "Only if, unless and minimum conditions",
  "SIF-CP013": "Scope: only what the statement covers",
  "SIF-CP014": "Time order is not cause",
  "SIF-CP015": "What a person or body has said",
  "SIF-CP016": "Longer paragraphs and banking passages",
  "SIF-CP017": "Mixed and passage-based inferences",
};

/* --------------------------------------------------------------- words */

const W = {
  instructionTwo: t(
    "In the question below, a statement is followed by two inferences numbered I and II. Take the statement to be true, even if it seems to differ from commonly known facts, and decide which of the inferences follow from it.",
    "नीचे दिए गए प्रश्न में एक कथन के बाद दो अनुमान I और II दिए गए हैं। कथन को सत्य मानिए, भले ही वह सामान्य रूप से ज्ञात तथ्यों से भिन्न लगे, और तय कीजिए कि कौन-सा अनुमान कथन से अनुसरण करता है।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਤੋਂ ਬਾਅਦ ਦੋ ਅਨੁਮਾਨ I ਅਤੇ II ਦਿੱਤੇ ਗਏ ਹਨ। ਕਥਨ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਜਾਣੇ-ਪਛਾਣੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰਾ ਲੱਗੇ, ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜਾ ਅਨੁਮਾਨ ਕਥਨ ਤੋਂ ਨਿਕਲਦਾ ਹੈ।",
  ),
  instructionThree: t(
    "In the question below, a statement is followed by three inferences numbered I, II and III. Take the statement to be true, even if it seems to differ from commonly known facts, and decide which of the inferences follow from it.",
    "नीचे दिए गए प्रश्न में एक कथन के बाद तीन अनुमान I, II और III दिए गए हैं। कथन को सत्य मानिए, भले ही वह सामान्य रूप से ज्ञात तथ्यों से भिन्न लगे, और तय कीजिए कि कौन-से अनुमान कथन से अनुसरण करते हैं।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਤੋਂ ਬਾਅਦ ਤਿੰਨ ਅਨੁਮਾਨ I, II ਅਤੇ III ਦਿੱਤੇ ਗਏ ਹਨ। ਕਥਨ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਜਾਣੇ-ਪਛਾਣੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰਾ ਲੱਗੇ, ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜੇ ਅਨੁਮਾਨ ਕਥਨ ਤੋਂ ਨਿਕਲਦੇ ਹਨ।",
  ),
  whichFollow: t(
    "Read the statement below and answer the question that follows it.",
    "नीचे दिए गए कथन को पढ़िए और उसके बाद दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨ ਨੂੰ ਪੜ੍ਹੋ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  ),
  statement: t("Statement:", "कथन:", "ਕਥਨ:"),
  inferences: t("Inferences:", "अनुमान:", "ਅਨੁਮਾਨ:"),
  qThree: t(
    "Which of the inferences follow from the statement?",
    "कौन-से अनुमान कथन से अनुसरण करते हैं?",
    "ਕਿਹੜੇ ਅਨੁਮਾਨ ਕਥਨ ਤੋਂ ਨਿਕਲਦੇ ਹਨ?",
  ),
  qCan: t(
    "Which of the following can be inferred from the statement?",
    "निम्नलिखित में से कौन-सा अनुमान कथन से निकाला जा सकता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅਨੁਮਾਨ ਕਥਨ ਤੋਂ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
  ),
  qNot: t(
    "Which of the following does NOT follow from the statement?",
    "निम्नलिखित में से कौन-सा अनुमान कथन से अनुसरण नहीं करता?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅਨੁਮਾਨ ਕਥਨ ਤੋਂ ਨਹੀਂ ਨਿਕਲਦਾ?",
  ),
  onlyI: t("Only inference I follows", "केवल अनुमान I अनुसरण करता है", "ਸਿਰਫ਼ ਅਨੁਮਾਨ I ਨਿਕਲਦਾ ਹੈ"),
  onlyII: t("Only inference II follows", "केवल अनुमान II अनुसरण करता है", "ਸਿਰਫ਼ ਅਨੁਮਾਨ II ਨਿਕਲਦਾ ਹੈ"),
  either: t("Either I or II follows", "या तो I या II अनुसरण करता है", "ਜਾਂ ਤਾਂ I ਜਾਂ II ਨਿਕਲਦਾ ਹੈ"),
  neither: t("Neither I nor II follows", "न तो I और न ही II अनुसरण करता है", "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਨਿਕਲਦਾ ਹੈ"),
  both: t("Both I and II follow", "I और II दोनों अनुसरण करते हैं", "I ਅਤੇ II ਦੋਵੇਂ ਨਿਕਲਦੇ ਹਨ"),
  none: t("None of these", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"),
  allFollow: t("All of these follow", "ये सभी अनुसरण करते हैं", "ਇਹ ਸਾਰੇ ਨਿਕਲਦੇ ਹਨ"),
  follows: t("Inference {0} follows. {1}", "अनुमान {0} अनुसरण करता है। {1}", "ਅਨੁਮਾਨ {0} ਨਿਕਲਦਾ ਹੈ। {1}"),
  notFollows: t("Inference {0} does not follow. {1}", "अनुमान {0} अनुसरण नहीं करता। {1}", "ਅਨੁਮਾਨ {0} ਨਹੀਂ ਨਿਕਲਦਾ। {1}"),
  quotedFollows: t("“{0}” follows. {1}", "“{0}” अनुसरण करता है। {1}", "“{0}” ਨਿਕਲਦਾ ਹੈ। {1}"),
  quotedNot: t("“{0}” does not follow. {1}", "“{0}” अनुसरण नहीं करता। {1}", "“{0}” ਨਹੀਂ ਨਿਕਲਦਾ। {1}"),
  eitherLine: t(
    "Inferences {0} and {1} cannot both be true, and one of them must be true; so, although neither follows on its own, either {0} or {1} follows.",
    "अनुमान {0} और {1} दोनों एक साथ सत्य नहीं हो सकते, और इनमें से एक अवश्य सत्य है; इसलिए अकेले कोई भी अनुसरण नहीं करता, पर या तो {0} या {1} अनुसरण करता है।",
    "ਅਨੁਮਾਨ {0} ਅਤੇ {1} ਦੋਵੇਂ ਇਕੱਠੇ ਸੱਚ ਨਹੀਂ ਹੋ ਸਕਦੇ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਜ਼ਰੂਰ ਸੱਚ ਹੈ; ਇਸ ਲਈ ਇਕੱਲਾ ਕੋਈ ਵੀ ਨਹੀਂ ਨਿਕਲਦਾ, ਪਰ ਜਾਂ ਤਾਂ {0} ਜਾਂ {1} ਨਿਕਲਦਾ ਹੈ।",
  ),
  passageInstruction: t(
    "Below is a passage followed by an inference drawn from it. Examine the inference in the light of the passage and decide how far it is true or false.",
    "नीचे एक गद्यांश और उससे निकाला गया एक अनुमान दिया गया है। गद्यांश के आधार पर अनुमान की जाँच कीजिए और तय कीजिए कि वह कितना सत्य या असत्य है।",
    "ਹੇਠਾਂ ਇੱਕ ਗੱਦਾਂਸ਼ ਅਤੇ ਉਸ ਤੋਂ ਕੱਢਿਆ ਗਿਆ ਇੱਕ ਅਨੁਮਾਨ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਗੱਦਾਂਸ਼ ਦੇ ਆਧਾਰ 'ਤੇ ਅਨੁਮਾਨ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਦੱਸੋ ਕਿ ਉਹ ਕਿੰਨਾ ਸੱਚ ਜਾਂ ਝੂਠ ਹੈ।",
  ),
  passage: t("Passage:", "गद्यांश:", "ਗੱਦਾਂਸ਼:"),
  inference: t("Inference:", "अनुमान:", "ਅਨੁਮਾਨ:"),
};

const GRADE_ORDER: readonly SifV2Grade[] = ["DEFINITELY_TRUE", "PROBABLY_TRUE", "DATA_INADEQUATE", "PROBABLY_FALSE", "DEFINITELY_FALSE"];

const GRADE_LABEL: Record<SifV2Grade, VxText> = {
  DEFINITELY_TRUE: t("Definitely true", "निश्चित रूप से सत्य", "ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸੱਚ"),
  PROBABLY_TRUE: t("Probably true", "संभवतः सत्य", "ਸ਼ਾਇਦ ਸੱਚ"),
  DATA_INADEQUATE: t("Data inadequate", "आँकड़े अपर्याप्त हैं", "ਅੰਕੜੇ ਨਾਕਾਫ਼ੀ ਹਨ"),
  PROBABLY_FALSE: t("Probably false", "संभवतः असत्य", "ਸ਼ਾਇਦ ਝੂਠ"),
  DEFINITELY_FALSE: t("Definitely false", "निश्चित रूप से असत्य", "ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਝੂਠ"),
};

const GRADE_RULE: Record<SifV2Grade, VxText> = {
  DEFINITELY_TRUE: t(
    "An inference is definitely true when it follows directly from the facts given.",
    "जो अनुमान दिए गए तथ्यों से सीधे निकलता है, वह निश्चित रूप से सत्य होता है।",
    "ਜੋ ਅਨੁਮਾਨ ਦਿੱਤੇ ਤੱਥਾਂ ਤੋਂ ਸਿੱਧਾ ਨਿਕਲਦਾ ਹੈ, ਉਹ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸੱਚ ਹੁੰਦਾ ਹੈ।",
  ),
  PROBABLY_TRUE: t(
    "An inference is probably true when the facts make it likely but do not prove it.",
    "जब तथ्य किसी अनुमान को संभावित बनाते हैं पर उसे सिद्ध नहीं करते, तब वह संभवतः सत्य होता है।",
    "ਜਦੋਂ ਤੱਥ ਕਿਸੇ ਅਨੁਮਾਨ ਨੂੰ ਸੰਭਾਵੀ ਬਣਾਉਂਦੇ ਹਨ ਪਰ ਉਸ ਨੂੰ ਸਾਬਤ ਨਹੀਂ ਕਰਦੇ, ਤਾਂ ਉਹ ਸ਼ਾਇਦ ਸੱਚ ਹੁੰਦਾ ਹੈ।",
  ),
  DATA_INADEQUATE: t(
    "The data are inadequate when the passage gives no basis to judge the inference either way.",
    "जब गद्यांश अनुमान को किसी भी ओर परखने का कोई आधार नहीं देता, तब आँकड़े अपर्याप्त होते हैं।",
    "ਜਦੋਂ ਗੱਦਾਂਸ਼ ਅਨੁਮਾਨ ਨੂੰ ਕਿਸੇ ਵੀ ਪਾਸੇ ਪਰਖਣ ਦਾ ਕੋਈ ਆਧਾਰ ਨਹੀਂ ਦਿੰਦਾ, ਤਾਂ ਅੰਕੜੇ ਨਾਕਾਫ਼ੀ ਹੁੰਦੇ ਹਨ।",
  ),
  PROBABLY_FALSE: t(
    "An inference is probably false when the facts make it unlikely but do not rule it out.",
    "जब तथ्य किसी अनुमान को असंभावित बनाते हैं पर उसे पूरी तरह नकारते नहीं, तब वह संभवतः असत्य होता है।",
    "ਜਦੋਂ ਤੱਥ ਕਿਸੇ ਅਨੁਮਾਨ ਨੂੰ ਅਸੰਭਾਵੀ ਬਣਾਉਂਦੇ ਹਨ ਪਰ ਉਸ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੱਦ ਨਹੀਂ ਕਰਦੇ, ਤਾਂ ਉਹ ਸ਼ਾਇਦ ਝੂਠ ਹੁੰਦਾ ਹੈ।",
  ),
  DEFINITELY_FALSE: t(
    "An inference is definitely false when it goes against the facts given.",
    "जो अनुमान दिए गए तथ्यों के विरुद्ध जाता है, वह निश्चित रूप से असत्य होता है।",
    "ਜੋ ਅਨੁਮਾਨ ਦਿੱਤੇ ਤੱਥਾਂ ਦੇ ਉਲਟ ਜਾਂਦਾ ਹੈ, ਉਹ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਝੂਠ ਹੁੰਦਾ ਹੈ।",
  ),
};

/* --------------------------------------------------------------- forms */

export const SIF_V2_FORMS: readonly VxForm[] = [
  { id: "SIF_TWO_SSC", title: "Two inferences, four options (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "SIF_TWO_BANK", title: "Two inferences, five options with Either (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "SIF_THREE_SSC", title: "Three inferences, four combination answers (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "SIF_THREE_BANK", title: "Three inferences, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "SIF_WHICH_CAN", title: "Which of the following can be inferred (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "SIF_WHICH_NOT", title: "Which of the following does NOT follow (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "SIF_PASSAGE_GRADE", title: "Passage inference on the five-point scale (banking papers)", profiles: ["BANKING"], optionCount: 5 },
];

const titleOf = (id: string) => SIF_V2_FORMS.find((form) => form.id === id)!.title;

function stripEnd(value: VxText): VxText {
  return mapText(value, (text) => text.trim().replace(/[.।]$/u, ""));
}

function eitherOf(item: SifV2Item): [number, number] | null {
  return item.eitherPair ? [item.eitherPair[0], item.eitherPair[1]] : null;
}

function hasWholeEitherPair(item: SifV2Item, chosen: readonly number[]): boolean {
  const pair = eitherOf(item);
  return Boolean(pair && chosen.includes(pair[0]) && chosen.includes(pair[1]));
}

function verdictLines(item: SifV2Item, chosen: readonly number[]): VxText[] {
  const lines = chosen.map((index, position) => {
    const inference = item.inferences[index]!;
    const label = t(["I", "II", "III", "IV"][position]!, ["I", "II", "III", "IV"][position]!, ["I", "II", "III", "IV"][position]!);
    return fill(inference.follows ? W.follows : W.notFollows, label, inference.why);
  });
  if (hasWholeEitherPair(item, chosen)) {
    const pair = eitherOf(item)!;
    const roman = ["I", "II", "III", "IV"];
    const a = roman[chosen.indexOf(pair[0])]!;
    const b = roman[chosen.indexOf(pair[1])]!;
    const [first, second] = a < b ? [a, b] : [b, a];
    lines.push(fill(W.eitherLine, t(first, first, first), t(second, second, second)));
  }
  return lines;
}

function statementStem(item: SifV2Item, instruction: VxText, chosen: readonly number[], question?: VxText): VxText {
  const blocks: (VxText | VxText[])[] = [
    instruction,
    [W.statement, item.statement],
    [W.inferences, ...numbered(chosen.map((index) => item.inferences[index]!.text))],
  ];
  if (question) blocks.push(question);
  return stemOf(blocks);
}

function pickTwo(rng: VxRng, item: SifV2Item, allowEither: boolean): number[] {
  const pairs: number[][] = [];
  for (let a = 0; a < 4; a += 1) {
    for (let b = 0; b < 4; b += 1) {
      if (a === b) continue;
      if (!allowEither && hasWholeEitherPair(item, [a, b])) continue;
      pairs.push([a, b]);
    }
  }
  // Weight the four answer classes evenly so "Both" and "Neither" are not rarer than "Only I".
  const classOf = (pair: number[]) => {
    if (hasWholeEitherPair(item, pair)) return "E";
    const [x, y] = pair.map((index) => item.inferences[index]!.follows);
    return x && y ? "B" : !x && !y ? "N" : x ? "1" : "2";
  };
  const classes = [...new Set(pairs.map(classOf))];
  const wanted = rng.pick(classes);
  return rng.pick(pairs.filter((pair) => classOf(pair) === wanted));
}

function renderTwo(item: SifV2Item, rng: VxRng, banking: boolean): VxBuilt {
  const chosen = pickTwo(rng, item, banking);
  const [a, b] = chosen.map((index) => item.inferences[index]!.follows) as [boolean, boolean];
  const either = hasWholeEitherPair(item, chosen);
  const options = banking ? [W.onlyI, W.onlyII, W.either, W.neither, W.both] : [W.onlyI, W.onlyII, W.both, W.neither];
  const answer = either ? W.either : a && b ? W.both : a ? W.onlyI : b ? W.onlyII : W.neither;
  const correct = options.indexOf(answer);
  return {
    sourceId: item.id,
    cp: item.cp,
    difficulty: item.difficulty,
    form: banking ? "SIF_TWO_BANK" : "SIF_TWO_SSC",
    formTitle: banking ? SIF_V2_FORMS[1]!.title : SIF_V2_FORMS[0]!.title,
    stem: statementStem(item, W.instructionTwo, chosen),
    options,
    correct,
    explanation: [...verdictLines(item, chosen), answerLine(answer)],
  };
}

function renderThree(item: SifV2Item, rng: VxRng, banking: boolean): VxBuilt {
  const triples: number[][] = [];
  for (let skip = 0; skip < 4; skip += 1) {
    const triple = [0, 1, 2, 3].filter((index) => index !== skip);
    if (!hasWholeEitherPair(item, triple)) triples.push(triple);
  }
  if (!triples.length) throw new VxSkip("no triple without the either pair");
  const chosen = rng.shuffle(rng.pick(triples));
  const mask = chosen.reduce((acc, index, position) => (item.inferences[index]!.follows ? acc | (1 << position) : acc), 0);
  const { options, correct } = comboOptions(rng, mask, 3, banking ? 5 : 4);
  return {
    sourceId: item.id,
    cp: item.cp,
    difficulty: item.difficulty,
    form: banking ? "SIF_THREE_BANK" : "SIF_THREE_SSC",
    formTitle: titleOf(banking ? "SIF_THREE_BANK" : "SIF_THREE_SSC"),
    stem: statementStem(item, W.instructionThree, chosen, W.qThree),
    options,
    correct,
    explanation: [...verdictLines(item, chosen), answerLine(options[correct]!)],
  };
}

function quoted(item: SifV2Item, index: number): VxText {
  const inference = item.inferences[index]!;
  return fill(inference.follows ? W.quotedFollows : W.quotedNot, stripEnd(inference.text), inference.why);
}

function renderWhich(item: SifV2Item, rng: VxRng, wantFollowing: boolean): VxBuilt {
  const followers = [0, 1, 2, 3].filter((index) => item.inferences[index]!.follows);
  const others = [0, 1, 2, 3].filter((index) => !item.inferences[index]!.follows);
  const answers = wantFollowing ? followers : others;
  const rest = wantFollowing ? others : followers;
  if (!answers.length || rest.length < 2) throw new VxSkip("not enough options of the other kind");
  const answer = rng.pick(answers);
  const shown = [answer, ...rng.shuffle(rest).slice(0, 3)];
  const filler = wantFollowing ? W.none : W.allFollow;
  const shuffled = shuffleOptions(rng, shown.map((index) => stripEnd(item.inferences[index]!.text)), 0);
  const options = shown.length < 4 ? [...shuffled.options, filler] : shuffled.options;
  const explanation = rng.shuffle(shown).map((index) => quoted(item, index));
  return {
    sourceId: item.id,
    cp: item.cp,
    difficulty: item.difficulty,
    form: wantFollowing ? "SIF_WHICH_CAN" : "SIF_WHICH_NOT",
    formTitle: titleOf(wantFollowing ? "SIF_WHICH_CAN" : "SIF_WHICH_NOT"),
    stem: stemOf([W.whichFollow, [W.statement, item.statement], wantFollowing ? W.qCan : W.qNot]),
    options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(options[shuffled.correct]!)],
  };
}

function renderPassage(passage: SifV2Passage, rng: VxRng): VxBuilt {
  const claim = rng.pick(passage.claims);
  const options = GRADE_ORDER.map((grade) => GRADE_LABEL[grade]);
  const correct = GRADE_ORDER.indexOf(claim.grade);
  return {
    sourceId: passage.id,
    cp: passage.cp,
    difficulty: passage.difficulty,
    form: "SIF_PASSAGE_GRADE",
    formTitle: titleOf("SIF_PASSAGE_GRADE"),
    stem: stemOf([W.passageInstruction, [W.passage, passage.passage], [W.inference, claim.text]]),
    options,
    correct,
    explanation: [sentence(claim.why), GRADE_RULE[claim.grade], answerLine(options[correct]!)],
  };
}

/* ------------------------------------------------------------- chapter */

function itemForms(item: SifV2Item): string[] {
  const forms = ["SIF_TWO_SSC", "SIF_TWO_BANK", "SIF_THREE_SSC", "SIF_THREE_BANK", "SIF_WHICH_CAN"];
  if (!item.eitherPair) forms.push("SIF_WHICH_NOT");
  return forms;
}

const units: VxUnit[] = [
  ...SIF_V2_ITEMS.map((item) => ({ id: item.id, cp: item.cp, difficulty: item.difficulty, forms: itemForms(item) })),
  ...SIF_V2_PASSAGES.map((passage) => ({ id: passage.id, cp: passage.cp, difficulty: passage.difficulty, forms: ["SIF_PASSAGE_GRADE"] })),
];

const itemById = new Map(SIF_V2_ITEMS.map((item) => [item.id, item]));
const passageById = new Map(SIF_V2_PASSAGES.map((passage) => [passage.id, passage]));

export const SIF_V2_CHAPTER: VxChapter = {
  chapterId: "SIF-001",
  cpIds: SIF_V2_CP_IDS,
  forms: SIF_V2_FORMS,
  units,
  render(unitId, formId, rng) {
    const passage = passageById.get(unitId);
    if (passage) {
      if (formId !== "SIF_PASSAGE_GRADE") throw new VxSkip("passages have one form");
      return renderPassage(passage, rng);
    }
    const item = itemById.get(unitId);
    if (!item) throw new Error(`Unknown SIF-001 bank entry ${unitId}`);
    switch (formId) {
      case "SIF_TWO_SSC": return renderTwo(item, rng, false);
      case "SIF_TWO_BANK": return renderTwo(item, rng, true);
      case "SIF_THREE_SSC": return renderThree(item, rng, false);
      case "SIF_THREE_BANK": return renderThree(item, rng, true);
      case "SIF_WHICH_CAN": return renderWhich(item, rng, true);
      case "SIF_WHICH_NOT": return renderWhich(item, rng, false);
      default: throw new VxSkip(`form ${formId} does not apply`);
    }
  },
};
