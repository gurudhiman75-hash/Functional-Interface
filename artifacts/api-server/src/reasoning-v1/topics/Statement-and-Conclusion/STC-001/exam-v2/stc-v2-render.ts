/**
 * Statement & Conclusion exam-v2: renders the hand-authored banks into the
 * question forms used in SSC, state and banking papers.
 *
 * Forms:
 * - two conclusions, SSC style (Only I / Only II / Both / Neither)
 * - two conclusions, banking style (adds "Either I or II")
 * - three conclusions with combination answers (four options in SSC, five in banking)
 * - which conclusion follows / which does NOT follow (SSC)
 * - passage (five choices in banking, four in SSC): which of the following can be concluded (five choices)
 *
 * The key is derived from the hand-written `follows` flags and the
 * explanation's last line is built from that key.
 */

import {
  answerLine, comboOptions, fill, mapText, numbered, sentence, shuffleOptions, stemOf, t,
  VxSkip, type VxBuilt, type VxRng,
} from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxChapter, VxForm, VxUnit } from "../../../../shared/verbal-exam-v2/runtime.ts";
import type { StcV2Item, StcV2Passage, StcV2QlId, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { STC_V2_BANK_A } from "./bank-a.ts";
import { STC_V2_BANK_B } from "./bank-b.ts";
import { STC_V2_BANK_C, STC_V2_PASSAGES } from "./bank-c.ts";

export const STC_V2_ITEMS: readonly StcV2Item[] = [...STC_V2_BANK_A, ...STC_V2_BANK_B, ...STC_V2_BANK_C];
export { STC_V2_PASSAGES };

export const STC_V2_QL_IDS: readonly StcV2QlId[] = [
  "STC-QL-001", "STC-QL-002", "STC-QL-003", "STC-QL-004", "STC-QL-005",
  "STC-QL-006", "STC-QL-007", "STC-QL-008", "STC-QL-009",
];

export const STC_V2_QL_TITLES: Readonly<Record<StcV2QlId, string>> = {
  "STC-QL-001": "Facts, figures and quantity words",
  "STC-QL-002": "What a person or body has said",
  "STC-QL-003": "Rules and conditions (if, only if, unless)",
  "STC-QL-004": "Possibility and certainty words",
  "STC-QL-005": "Comparisons and rankings",
  "STC-QL-006": "Time order and trends",
  "STC-QL-007": "Official decisions, notices and announcements",
  "STC-QL-008": "Either-or outcomes",
  "STC-QL-009": "Banking passages",
};

/** Checkpoints group the QLs; a checkpoint selector picks any of its QLs. */
export const STC_V2_CHECKPOINTS: Readonly<Record<string, readonly StcV2QlId[]>> = {
  "STC-CP-001": ["STC-QL-001", "STC-QL-002"],
  "STC-CP-002": ["STC-QL-003", "STC-QL-004"],
  "STC-CP-003": ["STC-QL-005", "STC-QL-006"],
  "STC-CP-004": ["STC-QL-007", "STC-QL-008"],
  "STC-CP-005": ["STC-QL-009"],
};

/* --------------------------------------------------------------- words */

const W = {
  instruction: (count: "two" | "three") => t(
    `In the question below, a statement is followed by ${count === "two" ? "two conclusions numbered I and II" : "three conclusions numbered I, II and III"}. Take the statement to be true, even if it seems to differ from commonly known facts, and decide which of the conclusions logically follow from it.`,
    `नीचे दिए गए प्रश्न में एक कथन के बाद ${count === "two" ? "दो निष्कर्ष I और II" : "तीन निष्कर्ष I, II और III"} दिए गए हैं। कथन को सत्य मानिए, भले ही वह सामान्य रूप से ज्ञात तथ्यों से भिन्न लगे, और तय कीजिए कि कौन-से निष्कर्ष कथन से तर्कसंगत रूप से निकलते हैं।`,
    `ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਤੋਂ ਬਾਅਦ ${count === "two" ? "ਦੋ ਸਿੱਟੇ I ਅਤੇ II" : "ਤਿੰਨ ਸਿੱਟੇ I, II ਅਤੇ III"} ਦਿੱਤੇ ਗਏ ਹਨ। ਕਥਨ ਨੂੰ ਸੱਚ ਮੰਨੋ, ਭਾਵੇਂ ਉਹ ਆਮ ਜਾਣੇ-ਪਛਾਣੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖਰਾ ਲੱਗੇ, ਅਤੇ ਦੱਸੋ ਕਿ ਕਿਹੜੇ ਸਿੱਟੇ ਕਥਨ ਤੋਂ ਤਰਕਪੂਰਨ ਢੰਗ ਨਾਲ ਨਿਕਲਦੇ ਹਨ।`,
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
  conclusions: t("Conclusions:", "निष्कर्ष:", "ਸਿੱਟੇ:"),
  qThree: t(
    "Which of the conclusions follow from the statement?",
    "कौन-से निष्कर्ष कथन से निकलते हैं?",
    "ਕਿਹੜੇ ਸਿੱਟੇ ਕਥਨ ਤੋਂ ਨਿਕਲਦੇ ਹਨ?",
  ),
  qCan: t(
    "Which of the following conclusions follows from the statement?",
    "निम्नलिखित में से कौन-सा निष्कर्ष कथन से निकलता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸਿੱਟਾ ਕਥਨ ਤੋਂ ਨਿਕਲਦਾ ਹੈ?",
  ),
  qNot: t(
    "Which of the following conclusions does NOT follow from the statement?",
    "निम्नलिखित में से कौन-सा निष्कर्ष कथन से नहीं निकलता?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸਿੱਟਾ ਕਥਨ ਤੋਂ ਨਹੀਂ ਨਿਕਲਦਾ?",
  ),
  qPassage: t(
    "Which of the following can be concluded from the passage?",
    "निम्नलिखित में से कौन-सा निष्कर्ष गद्यांश से निकाला जा सकता है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸਿੱਟਾ ਗੱਦਾਂਸ਼ ਤੋਂ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
  ),
  onlyI: t("Only conclusion I follows", "केवल निष्कर्ष I निकलता है", "ਸਿਰਫ਼ ਸਿੱਟਾ I ਨਿਕਲਦਾ ਹੈ"),
  onlyII: t("Only conclusion II follows", "केवल निष्कर्ष II निकलता है", "ਸਿਰਫ਼ ਸਿੱਟਾ II ਨਿਕਲਦਾ ਹੈ"),
  either: t("Either I or II follows", "या तो I या II निकलता है", "ਜਾਂ ਤਾਂ I ਜਾਂ II ਨਿਕਲਦਾ ਹੈ"),
  neither: t("Neither I nor II follows", "न तो I और न ही II निकलता है", "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਨਿਕਲਦਾ ਹੈ"),
  both: t("Both I and II follow", "I और II दोनों निकलते हैं", "I ਅਤੇ II ਦੋਵੇਂ ਨਿਕਲਦੇ ਹਨ"),
  none: t("None of these", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"),
  allFollow: t("All of these follow", "ये सभी निकलते हैं", "ਇਹ ਸਾਰੇ ਨਿਕਲਦੇ ਹਨ"),
  follows: t("Conclusion {0} follows. {1}", "निष्कर्ष {0} निकलता है। {1}", "ਸਿੱਟਾ {0} ਨਿਕਲਦਾ ਹੈ। {1}"),
  notFollows: t("Conclusion {0} does not follow. {1}", "निष्कर्ष {0} नहीं निकलता। {1}", "ਸਿੱਟਾ {0} ਨਹੀਂ ਨਿਕਲਦਾ। {1}"),
  quotedFollows: t("“{0}” follows. {1}", "“{0}” निकलता है। {1}", "“{0}” ਨਿਕਲਦਾ ਹੈ। {1}"),
  quotedNot: t("“{0}” does not follow. {1}", "“{0}” नहीं निकलता। {1}", "“{0}” ਨਹੀਂ ਨਿਕਲਦਾ। {1}"),
  eitherLine: t(
    "Conclusions {0} and {1} cannot both be true, and one of them must be true; so, although neither follows on its own, either {0} or {1} follows.",
    "निष्कर्ष {0} और {1} दोनों एक साथ सत्य नहीं हो सकते, और इनमें से एक अवश्य सत्य है; इसलिए अकेले कोई भी नहीं निकलता, पर या तो {0} या {1} निकलता है।",
    "ਸਿੱਟੇ {0} ਅਤੇ {1} ਦੋਵੇਂ ਇਕੱਠੇ ਸੱਚ ਨਹੀਂ ਹੋ ਸਕਦੇ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਜ਼ਰੂਰ ਸੱਚ ਹੈ; ਇਸ ਲਈ ਇਕੱਲਾ ਕੋਈ ਵੀ ਨਹੀਂ ਨਿਕਲਦਾ, ਪਰ ਜਾਂ ਤਾਂ {0} ਜਾਂ {1} ਨਿਕਲਦਾ ਹੈ।",
  ),
};

/* --------------------------------------------------------------- forms */

export const STC_V2_FORMS: readonly VxForm[] = [
  { id: "STC_TWO_SSC", title: "Two conclusions, four options (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STC_TWO_BANK", title: "Two conclusions, five options with Either (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STC_THREE_SSC", title: "Three conclusions, four combination answers (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STC_THREE_BANK", title: "Three conclusions, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STC_WHICH_CAN", title: "Which conclusion follows (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STC_WHICH_NOT", title: "Which conclusion does NOT follow (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "STC_PASSAGE_BANK", title: "Passage: which of the following can be concluded (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "STC_PASSAGE_SSC", title: "Short passage: which of the following can be concluded (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
];

const titleOf = (id: string) => STC_V2_FORMS.find((form) => form.id === id)!.title;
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

function hasWholeEitherPair(item: StcV2Item, chosen: readonly number[]): boolean {
  const pair = item.eitherPair;
  return Boolean(pair && chosen.includes(pair[0]) && chosen.includes(pair[1]));
}

function verdictLines(item: StcV2Item, chosen: readonly number[]): VxText[] {
  const lines = chosen.map((index, position) => {
    const conclusion = item.conclusions[index]!;
    return fill(conclusion.follows ? W.follows : W.notFollows, label(ROMAN[position]!), sentence(conclusion.why));
  });
  if (hasWholeEitherPair(item, chosen)) {
    const [p, q] = item.eitherPair!;
    const positions = [chosen.indexOf(p), chosen.indexOf(q)].sort((a, b) => a - b);
    lines.push(fill(W.eitherLine, label(ROMAN[positions[0]!]!), label(ROMAN[positions[1]!]!)));
  }
  return lines;
}

function statementStem(item: StcV2Item, chosen: readonly number[], question?: VxText): VxText {
  const blocks: (VxText | VxText[])[] = [
    W.instruction(chosen.length === 2 ? "two" : "three"),
    [W.statement, item.statement],
    [W.conclusions, ...numbered(chosen.map((index) => item.conclusions[index]!.text))],
  ];
  if (question) blocks.push(question);
  return stemOf(blocks);
}

function renderTwo(item: StcV2Item, rng: VxRng, banking: boolean): VxBuilt {
  const pairs: number[][] = [];
  for (let a = 0; a < 4; a += 1) {
    for (let b = 0; b < 4; b += 1) {
      if (a === b) continue;
      // SSC papers have no "Either" option, so a complementary pair is printed only in banking papers.
      if (!banking && hasWholeEitherPair(item, [a, b])) continue;
      pairs.push([a, b]);
    }
  }
  // Weight the answer classes evenly so "Both" and "Neither" are not rarer than "Only I".
  const classOf = (pair: number[]) => {
    if (hasWholeEitherPair(item, pair)) return "E";
    const [x, y] = pair.map((index) => item.conclusions[index]!.follows);
    return x && y ? "B" : !x && !y ? "N" : x ? "1" : "2";
  };
  const wanted = rng.pick([...new Set(pairs.map(classOf))]);
  const chosen = rng.pick(pairs.filter((pair) => classOf(pair) === wanted));
  const [a, b] = chosen.map((index) => item.conclusions[index]!.follows) as [boolean, boolean];
  const options = banking ? [W.onlyI, W.onlyII, W.either, W.neither, W.both] : [W.onlyI, W.onlyII, W.both, W.neither];
  const answer = hasWholeEitherPair(item, chosen) ? W.either : a && b ? W.both : a ? W.onlyI : b ? W.onlyII : W.neither;
  const form = banking ? "STC_TWO_BANK" : "STC_TWO_SSC";
  return {
    sourceId: item.id,
    cp: item.ql,
    difficulty: item.difficulty,
    form,
    formTitle: titleOf(form),
    stem: statementStem(item, chosen),
    options,
    correct: options.indexOf(answer),
    explanation: [...verdictLines(item, chosen), answerLine(answer)],
  };
}

function renderThree(item: StcV2Item, rng: VxRng, banking: boolean): VxBuilt {
  const triples: number[][] = [];
  for (let skip = 0; skip < 4; skip += 1) {
    const triple = [0, 1, 2, 3].filter((index) => index !== skip);
    if (!hasWholeEitherPair(item, triple)) triples.push(triple);
  }
  if (!triples.length) throw new VxSkip("no triple without the either pair");
  const chosen = rng.shuffle(rng.pick(triples));
  const mask = chosen.reduce((acc, index, position) => (item.conclusions[index]!.follows ? acc | (1 << position) : acc), 0);
  const { options, correct } = comboOptions(rng, mask, 3, banking ? 5 : 4);
  const form = banking ? "STC_THREE_BANK" : "STC_THREE_SSC";
  return {
    sourceId: item.id,
    cp: item.ql,
    difficulty: item.difficulty,
    form,
    formTitle: titleOf(form),
    stem: statementStem(item, chosen, W.qThree),
    options,
    correct,
    explanation: [...verdictLines(item, chosen), answerLine(options[correct]!)],
  };
}

function quoted(text: VxText, follows: boolean, why: VxText): VxText {
  return fill(follows ? W.quotedFollows : W.quotedNot, stripEnd(text), why);
}

function renderWhich(item: StcV2Item, rng: VxRng, wantFollowing: boolean): VxBuilt {
  const followers = [0, 1, 2, 3].filter((index) => item.conclusions[index]!.follows);
  const others = [0, 1, 2, 3].filter((index) => !item.conclusions[index]!.follows);
  const answers = wantFollowing ? followers : others;
  const rest = wantFollowing ? others : followers;
  if (!answers.length || rest.length < 2) throw new VxSkip("not enough options of the other kind");
  const answer = rng.pick(answers);
  const shown = [answer, ...rng.shuffle(rest).slice(0, 3)];
  const shuffled = shuffleOptions(rng, shown.map((index) => stripEnd(item.conclusions[index]!.text)), 0);
  const options = shown.length < 4 ? [...shuffled.options, wantFollowing ? W.none : W.allFollow] : shuffled.options;
  const explanation = rng.shuffle(shown).map((index) => {
    const conclusion = item.conclusions[index]!;
    return quoted(conclusion.text, conclusion.follows, sentence(conclusion.why));
  });
  const form = wantFollowing ? "STC_WHICH_CAN" : "STC_WHICH_NOT";
  return {
    sourceId: item.id,
    cp: item.ql,
    difficulty: item.difficulty,
    form,
    formTitle: titleOf(form),
    stem: stemOf([W.whichInstruction, [W.statement, item.statement], wantFollowing ? W.qCan : W.qNot]),
    options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(options[shuffled.correct]!)],
  };
}

function renderPassage(passage: StcV2Passage, rng: VxRng, banking: boolean): VxBuilt {
  // SSC and state papers print four options, so one wrong choice is left out there.
  const right = passage.choices.findIndex((choice) => choice.follows);
  const wrong = passage.choices.map((_, index) => index).filter((index) => index !== right);
  const kept = banking ? passage.choices.map((_, index) => index) : [right, ...rng.shuffle(wrong).slice(0, 3)].sort((a, b) => a - b);
  const shuffled = shuffleOptions(rng, kept.map((index) => stripEnd(passage.choices[index]!.text)), kept.indexOf(right));
  const explanation = rng.shuffle(kept).map((index) => {
    const choice = passage.choices[index]!;
    return quoted(choice.text, choice.follows, sentence(choice.why));
  });
  return {
    sourceId: passage.id,
    cp: passage.ql,
    difficulty: passage.difficulty,
    form: banking ? "STC_PASSAGE_BANK" : "STC_PASSAGE_SSC",
    formTitle: titleOf(banking ? "STC_PASSAGE_BANK" : "STC_PASSAGE_SSC"),
    stem: stemOf([W.passageInstruction, [W.passage, passage.passage], W.qPassage]),
    options: shuffled.options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(shuffled.options[shuffled.correct]!)],
  };
}

/* ------------------------------------------------------------- chapter */

function itemForms(item: StcV2Item): string[] {
  const follows = item.conclusions.filter((conclusion) => conclusion.follows).length;
  const forms = ["STC_TWO_SSC", "STC_TWO_BANK", "STC_THREE_SSC", "STC_THREE_BANK"];
  if (follows >= 1 && 4 - follows >= 2) forms.push("STC_WHICH_CAN");
  // A complementary pair cannot be shown as "does not follow" without its partner's context.
  if (!item.eitherPair && follows >= 2 && 4 - follows >= 1) forms.push("STC_WHICH_NOT");
  return forms;
}

const units: VxUnit[] = [
  ...STC_V2_ITEMS.map((item) => ({ id: item.id, cp: item.ql, difficulty: item.difficulty, forms: itemForms(item) })),
  ...STC_V2_PASSAGES.map((passage) => ({ id: passage.id, cp: passage.ql, difficulty: passage.difficulty, forms: ["STC_PASSAGE_BANK", "STC_PASSAGE_SSC"] })),
];

const itemById = new Map(STC_V2_ITEMS.map((item) => [item.id, item]));
const passageById = new Map(STC_V2_PASSAGES.map((passage) => [passage.id, passage]));

export const STC_V2_CHAPTER: VxChapter = {
  chapterId: "STC-001",
  cpIds: STC_V2_QL_IDS,
  forms: STC_V2_FORMS,
  units,
  render(unitId, formId, rng) {
    const passage = passageById.get(unitId);
    if (passage) {
      if (formId === "STC_PASSAGE_BANK") return renderPassage(passage, rng, true);
      if (formId === "STC_PASSAGE_SSC") return renderPassage(passage, rng, false);
      throw new VxSkip("passages have only the passage forms");
    }
    const item = itemById.get(unitId);
    if (!item) throw new Error(`Unknown STC-001 bank entry ${unitId}`);
    switch (formId) {
      case "STC_TWO_SSC": return renderTwo(item, rng, false);
      case "STC_TWO_BANK": return renderTwo(item, rng, true);
      case "STC_THREE_SSC": return renderThree(item, rng, false);
      case "STC_THREE_BANK": return renderThree(item, rng, true);
      case "STC_WHICH_CAN": return renderWhich(item, rng, true);
      case "STC_WHICH_NOT": return renderWhich(item, rng, false);
      default: throw new VxSkip(`form ${formId} does not apply`);
    }
  },
};
