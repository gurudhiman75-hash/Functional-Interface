/**
 * Statement & Assumption exam-v2: renders the hand-authored banks into the
 * question forms used in SSC, state and banking papers.
 *
 * Forms:
 * - two assumptions, SSC style (Only I / Only II / Both / Neither)
 * - two assumptions, banking style (adds "Either I or II" as a distractor)
 * - three assumptions with combination answers (four options in SSC, five in banking)
 * - four assumptions with combination answers (banking)
 * - three assumptions: which are NOT implicit (banking)
 * - which assumption is implicit / which is NOT implicit (SSC)
 * - passage (five choices in banking, four in SSC): which of the following is assumed (five choices)
 *
 * The key is derived from the hand-written `implicit` flags and the
 * explanation's last line is built from that key.
 */

import {
  answerLine, comboOptions, fill, mapText, numbered, sentence, shuffleOptions, stemOf, t,
  VxSkip, type VxBuilt, type VxRng,
} from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxChapter, VxForm, VxUnit } from "../../../../shared/verbal-exam-v2/runtime.ts";
import type { StaV2Item, StaV2Passage, StaV2QlId, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { STA_V2_BANK_A } from "./bank-a.ts";
import { STA_V2_BANK_B } from "./bank-b.ts";
import { STA_V2_BANK_C, STA_V2_PASSAGES } from "./bank-c.ts";

export const STA_V2_ITEMS: readonly StaV2Item[] = [...STA_V2_BANK_A, ...STA_V2_BANK_B, ...STA_V2_BANK_C];
export { STA_V2_PASSAGES };

export const STA_V2_QL_IDS: readonly StaV2QlId[] = [
  "STA-QL-001", "STA-QL-002", "STA-QL-003", "STA-QL-004", "STA-QL-005",
  "STA-QL-006", "STA-QL-007", "STA-QL-008", "STA-QL-009",
];

export const STA_V2_QL_TITLES: Readonly<Record<StaV2QlId, string>> = {
  "STA-QL-001": "Instructions, routes and facilities",
  "STA-QL-002": "Advice and recommendations",
  "STA-QL-003": "Notices and announcements",
  "STA-QL-004": "Predictions, plans and cause and effect",
  "STA-QL-005": "Advertisements and appeals",
  "STA-QL-006": "Surveys, comparisons and evidence",
  "STA-QL-007": "Government and organisational decisions",
  "STA-QL-008": "Requests, letters and personal decisions",
  "STA-QL-009": "Banking passages",
};

/** Checkpoints group the QLs; a checkpoint selector picks any of its QLs. */
export const STA_V2_CHECKPOINTS: Readonly<Record<string, readonly StaV2QlId[]>> = {
  "STA-CP-001": ["STA-QL-001", "STA-QL-002"],
  "STA-CP-002": ["STA-QL-003", "STA-QL-004"],
  "STA-CP-003": ["STA-QL-005"],
  "STA-CP-004": ["STA-QL-006"],
  "STA-CP-005": ["STA-QL-007", "STA-QL-008"],
  "STA-CP-006": ["STA-QL-009"],
};

/* --------------------------------------------------------------- words */

const COUNT_WORDS = {
  2: t("two assumptions numbered I and II", "दो पूर्वधारणाएँ I और II", "ਦੋ ਧਾਰਨਾਵਾਂ I ਅਤੇ II"),
  3: t("three assumptions numbered I, II and III", "तीन पूर्वधारणाएँ I, II और III", "ਤਿੰਨ ਧਾਰਨਾਵਾਂ I, II ਅਤੇ III"),
  4: t("four assumptions numbered I, II, III and IV", "चार पूर्वधारणाएँ I, II, III और IV", "ਚਾਰ ਧਾਰਨਾਵਾਂ I, II, III ਅਤੇ IV"),
} as const;

const W = {
  instruction: t(
    "In the question below, a statement is followed by {0}. An assumption is something that the person making the statement takes for granted. Consider the statement and decide which of the assumptions are implicit in it.",
    "नीचे दिए गए प्रश्न में एक कथन के बाद {0} दी गई हैं। पूर्वधारणा वह बात है जिसे कथन कहने वाला पहले से मानकर चलता है। कथन पर विचार कीजिए और तय कीजिए कि कौन-सी पूर्वधारणाएँ उसमें निहित हैं।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਤੋਂ ਬਾਅਦ {0} ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ। ਧਾਰਨਾ ਉਹ ਗੱਲ ਹੈ ਜਿਸ ਨੂੰ ਕਥਨ ਕਹਿਣ ਵਾਲਾ ਪਹਿਲਾਂ ਤੋਂ ਮੰਨ ਕੇ ਚੱਲਦਾ ਹੈ। ਕਥਨ ਉੱਤੇ ਵਿਚਾਰ ਕਰੋ ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜੀਆਂ ਧਾਰਨਾਵਾਂ ਉਸ ਵਿੱਚ ਨਿਹਿਤ ਹਨ।",
  ),
  whichInstruction: t(
    "Read the statement below and answer the question that follows it.",
    "नीचे दिए गए कथन को पढ़िए और उसके बाद दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨ ਨੂੰ ਪੜ੍ਹੋ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  ),
  passageInstruction: t(
    "Read the passage below and answer the question that follows it.",
    "नीचे दिए गए गद्यांश को पढ़िए और उसके बाद दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਗੱਦਾਂਸ਼ ਨੂੰ ਪੜ੍ਹੋ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  ),
  statement: t("Statement:", "कथन:", "ਕਥਨ:"),
  passage: t("Passage:", "गद्यांश:", "ਗੱਦਾਂਸ਼:"),
  assumptions: t("Assumptions:", "पूर्वधारणाएँ:", "ਧਾਰਨਾਵਾਂ:"),
  qCombo: t(
    "Which of the assumptions are implicit in the statement?",
    "कौन-सी पूर्वधारणाएँ कथन में निहित हैं?",
    "ਕਿਹੜੀਆਂ ਧਾਰਨਾਵਾਂ ਕਥਨ ਵਿੱਚ ਨਿਹਿਤ ਹਨ?",
  ),
  qComboNot: t(
    "Which of the assumptions are NOT implicit in the statement?",
    "कौन-सी पूर्वधारणाएँ कथन में निहित नहीं हैं?",
    "ਕਿਹੜੀਆਂ ਧਾਰਨਾਵਾਂ ਕਥਨ ਵਿੱਚ ਨਿਹਿਤ ਨਹੀਂ ਹਨ?",
  ),
  qIs: t(
    "Which of the following assumptions is implicit in the statement?",
    "निम्नलिखित में से कौन-सी पूर्वधारणा कथन में निहित है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਧਾਰਨਾ ਕਥਨ ਵਿੱਚ ਨਿਹਿਤ ਹੈ?",
  ),
  qNot: t(
    "Which of the following assumptions is NOT implicit in the statement?",
    "निम्नलिखित में से कौन-सी पूर्वधारणा कथन में निहित नहीं है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਧਾਰਨਾ ਕਥਨ ਵਿੱਚ ਨਿਹਿਤ ਨਹੀਂ ਹੈ?",
  ),
  qPassage: t(
    "Which of the following is assumed in the passage?",
    "निम्नलिखित में से कौन-सी पूर्वधारणा गद्यांश में निहित है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਧਾਰਨਾ ਗੱਦਾਂਸ਼ ਵਿੱਚ ਨਿਹਿਤ ਹੈ?",
  ),
  onlyI: t("Only assumption I is implicit", "केवल पूर्वधारणा I निहित है", "ਸਿਰਫ਼ ਧਾਰਨਾ I ਨਿਹਿਤ ਹੈ"),
  onlyII: t("Only assumption II is implicit", "केवल पूर्वधारणा II निहित है", "ਸਿਰਫ਼ ਧਾਰਨਾ II ਨਿਹਿਤ ਹੈ"),
  either: t("Either I or II is implicit", "या तो I या II निहित है", "ਜਾਂ ਤਾਂ I ਜਾਂ II ਨਿਹਿਤ ਹੈ"),
  neither: t("Neither I nor II is implicit", "न तो I और न ही II निहित है", "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਨਿਹਿਤ ਹੈ"),
  both: t("Both I and II are implicit", "I और II दोनों निहित हैं", "I ਅਤੇ II ਦੋਵੇਂ ਨਿਹਿਤ ਹਨ"),
  none: t("None of these", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"),
  allImplicit: t("All of these are implicit", "ये सभी निहित हैं", "ਇਹ ਸਾਰੀਆਂ ਨਿਹਿਤ ਹਨ"),
  implicit: t("Assumption {0} is implicit. {1}", "पूर्वधारणा {0} निहित है। {1}", "ਧਾਰਨਾ {0} ਨਿਹਿਤ ਹੈ। {1}"),
  notImplicit: t("Assumption {0} is not implicit. {1}", "पूर्वधारणा {0} निहित नहीं है। {1}", "ਧਾਰਨਾ {0} ਨਿਹਿਤ ਨਹੀਂ ਹੈ। {1}"),
  quotedImplicit: t("“{0}” is implicit. {1}", "“{0}” निहित है। {1}", "“{0}” ਨਿਹਿਤ ਹੈ। {1}"),
  quotedNot: t("“{0}” is not implicit. {1}", "“{0}” निहित नहीं है। {1}", "“{0}” ਨਿਹਿਤ ਨਹੀਂ ਹੈ। {1}"),
};

/* --------------------------------------------------------------- forms */

export const STA_V2_FORMS: readonly VxForm[] = [
  { id: "STA_TWO_SSC", title: "Two assumptions, four options (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STA_TWO_BANK", title: "Two assumptions, five options with Either (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STA_THREE_SSC", title: "Three assumptions, four combination answers (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STA_THREE_BANK", title: "Three assumptions, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STA_FOUR_BANK", title: "Four assumptions, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STA_THREE_NOT_BANK", title: "Three assumptions: which are NOT implicit (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STA_WHICH_IS", title: "Which assumption is implicit (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STA_WHICH_NOT", title: "Which assumption is NOT implicit (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STA_PASSAGE_BANK", title: "Passage: which of the following is assumed (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STA_PASSAGE_SSC", title: "Short passage: which of the following is assumed (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
];

const titleOf = (id: string) => STA_V2_FORMS.find((form) => form.id === id)!.title;
const ROMAN = ["I", "II", "III", "IV"] as const;
const label = (value: string) => t(value, value, value);

function stripEnd(value: VxText): VxText {
  return mapText(value, (text) => {
    const trimmed = text.trim();
    // Keep the full stop of an abbreviation such as "a.m." or "etc.".
    if (/(?:\b[a-z]\.[a-z]|\betc|\bLtd|\bNo)\.$/iu.test(trimmed)) return trimmed;
    return trimmed.replace(/[.।]$/u, "");
  });
}

function verdictLines(item: StaV2Item, chosen: readonly number[]): VxText[] {
  return chosen.map((index, position) => {
    const assumption = item.assumptions[index]!;
    return fill(assumption.implicit ? W.implicit : W.notImplicit, label(ROMAN[position]!), sentence(assumption.why));
  });
}

function statementStem(item: StaV2Item, chosen: readonly number[], question?: VxText): VxText {
  const blocks: (VxText | VxText[])[] = [
    fill(W.instruction, COUNT_WORDS[chosen.length as 2 | 3 | 4]),
    [W.statement, item.statement],
    [W.assumptions, ...numbered(chosen.map((index) => item.assumptions[index]!.text))],
  ];
  if (question) blocks.push(question);
  return stemOf(blocks);
}

function base(item: StaV2Item, form: string) {
  return { sourceId: item.id, cp: item.ql, difficulty: item.difficulty, form, formTitle: titleOf(form) };
}

function renderTwo(item: StaV2Item, rng: VxRng, banking: boolean): VxBuilt {
  const pairs: number[][] = [];
  for (let a = 0; a < 4; a += 1) for (let b = 0; b < 4; b += 1) if (a !== b) pairs.push([a, b]);
  // Weight the answer classes evenly so "Both" and "Neither" are not rarer than "Only I".
  const classOf = (pair: number[]) => {
    const [x, y] = pair.map((index) => item.assumptions[index]!.implicit);
    return x && y ? "B" : !x && !y ? "N" : x ? "1" : "2";
  };
  const wanted = rng.pick([...new Set(pairs.map(classOf))]);
  const chosen = rng.pick(pairs.filter((pair) => classOf(pair) === wanted));
  const [a, b] = chosen.map((index) => item.assumptions[index]!.implicit) as [boolean, boolean];
  const options = banking ? [W.onlyI, W.onlyII, W.either, W.neither, W.both] : [W.onlyI, W.onlyII, W.both, W.neither];
  const answer = a && b ? W.both : a ? W.onlyI : b ? W.onlyII : W.neither;
  const form = banking ? "STA_TWO_BANK" : "STA_TWO_SSC";
  const lines = verdictLines(item, chosen);
  return {
    ...base(item, form),
    stem: statementStem(item, chosen),
    options,
    correct: options.indexOf(answer),
    explanation: [...lines, answerLine(answer)],
  };
}

function renderCombo(item: StaV2Item, rng: VxRng, size: 3 | 4, banking: boolean, negative: boolean): VxBuilt {
  const chosen = size === 4 ? rng.shuffle([0, 1, 2, 3]) : rng.shuffle(rng.shuffle([0, 1, 2, 3]).slice(0, 3));
  const mask = chosen.reduce((acc, index, position) => (item.assumptions[index]!.implicit !== negative ? acc | (1 << position) : acc), 0);
  const { options, correct } = comboOptions(rng, mask, size, banking ? 5 : 4);
  const form = negative ? "STA_THREE_NOT_BANK" : size === 4 ? "STA_FOUR_BANK" : banking ? "STA_THREE_BANK" : "STA_THREE_SSC";
  return {
    ...base(item, form),
    stem: statementStem(item, chosen, negative ? W.qComboNot : W.qCombo),
    options,
    correct,
    explanation: [...verdictLines(item, chosen), answerLine(options[correct]!)],
  };
}

function quoted(assumption: { text: VxText; implicit: boolean; why: VxText }): VxText {
  return fill(assumption.implicit ? W.quotedImplicit : W.quotedNot, stripEnd(assumption.text), sentence(assumption.why));
}

function renderWhich(item: StaV2Item, rng: VxRng, wantImplicit: boolean): VxBuilt {
  const implicit = [0, 1, 2, 3].filter((index) => item.assumptions[index]!.implicit);
  const others = [0, 1, 2, 3].filter((index) => !item.assumptions[index]!.implicit);
  const answers = wantImplicit ? implicit : others;
  const rest = wantImplicit ? others : implicit;
  if (!answers.length || rest.length < 2) throw new VxSkip("not enough options of the other kind");
  const answer = rng.pick(answers);
  const shown = [answer, ...rng.shuffle(rest).slice(0, 3)];
  const shuffled = shuffleOptions(rng, shown.map((index) => stripEnd(item.assumptions[index]!.text)), 0);
  const options = shown.length < 4 ? [...shuffled.options, wantImplicit ? W.none : W.allImplicit] : shuffled.options;
  const explanation = rng.shuffle(shown).map((index) => quoted(item.assumptions[index]!));
  const form = wantImplicit ? "STA_WHICH_IS" : "STA_WHICH_NOT";
  return {
    ...base(item, form),
    stem: stemOf([W.whichInstruction, [W.statement, item.statement], wantImplicit ? W.qIs : W.qNot]),
    options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(options[shuffled.correct]!)],
  };
}

function renderPassage(passage: StaV2Passage, rng: VxRng, banking: boolean): VxBuilt {
  // SSC and state papers print four options, so one wrong choice is left out there.
  const right = passage.choices.findIndex((choice) => choice.implicit);
  const wrong = passage.choices.map((_, index) => index).filter((index) => index !== right);
  const kept = banking ? passage.choices.map((_, index) => index) : [right, ...rng.shuffle(wrong).slice(0, 3)].sort((a, b) => a - b);
  const shuffled = shuffleOptions(rng, kept.map((index) => stripEnd(passage.choices[index]!.text)), kept.indexOf(right));
  const explanation = rng.shuffle(kept).map((index) => quoted(passage.choices[index]!));
  return {
    sourceId: passage.id,
    cp: passage.ql,
    difficulty: passage.difficulty,
    form: banking ? "STA_PASSAGE_BANK" : "STA_PASSAGE_SSC",
    formTitle: titleOf(banking ? "STA_PASSAGE_BANK" : "STA_PASSAGE_SSC"),
    stem: stemOf([W.passageInstruction, [W.passage, passage.passage], W.qPassage]),
    options: shuffled.options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(shuffled.options[shuffled.correct]!)],
  };
}

/* ------------------------------------------------------------- chapter */

function itemForms(item: StaV2Item): string[] {
  const implicit = item.assumptions.filter((assumption) => assumption.implicit).length;
  const forms = ["STA_TWO_SSC", "STA_TWO_BANK", "STA_THREE_SSC", "STA_THREE_BANK", "STA_FOUR_BANK", "STA_THREE_NOT_BANK"];
  if (implicit >= 1 && 4 - implicit >= 2) forms.push("STA_WHICH_IS");
  if (implicit >= 2 && 4 - implicit >= 1) forms.push("STA_WHICH_NOT");
  return forms;
}

const units: VxUnit[] = [
  ...STA_V2_ITEMS.map((item) => ({ id: item.id, cp: item.ql, difficulty: item.difficulty, forms: itemForms(item) })),
  ...STA_V2_PASSAGES.map((passage) => ({ id: passage.id, cp: passage.ql, difficulty: passage.difficulty, forms: ["STA_PASSAGE_BANK", "STA_PASSAGE_SSC"] })),
];

const itemById = new Map(STA_V2_ITEMS.map((item) => [item.id, item]));
const passageById = new Map(STA_V2_PASSAGES.map((passage) => [passage.id, passage]));

export const STA_V2_CHAPTER: VxChapter = {
  chapterId: "STA-001",
  cpIds: STA_V2_QL_IDS,
  forms: STA_V2_FORMS,
  units,
  render(unitId, formId, rng) {
    const passage = passageById.get(unitId);
    if (passage) {
      if (formId === "STA_PASSAGE_BANK") return renderPassage(passage, rng, true);
      if (formId === "STA_PASSAGE_SSC") return renderPassage(passage, rng, false);
      throw new VxSkip("passages have only the passage forms");
    }
    const item = itemById.get(unitId);
    if (!item) throw new Error(`Unknown STA-001 bank entry ${unitId}`);
    switch (formId) {
      case "STA_TWO_SSC": return renderTwo(item, rng, false);
      case "STA_TWO_BANK": return renderTwo(item, rng, true);
      case "STA_THREE_SSC": return renderCombo(item, rng, 3, false, false);
      case "STA_THREE_BANK": return renderCombo(item, rng, 3, true, false);
      case "STA_FOUR_BANK": return renderCombo(item, rng, 4, true, false);
      case "STA_THREE_NOT_BANK": return renderCombo(item, rng, 3, true, true);
      case "STA_WHICH_IS": return renderWhich(item, rng, true);
      case "STA_WHICH_NOT": return renderWhich(item, rng, false);
      default: throw new VxSkip(`form ${formId} does not apply`);
    }
  },
};
