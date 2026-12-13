/**
 * Statement & Arguments exam-v2: renders the hand-authored issues into the
 * question forms used in SSC, state and banking papers.
 *
 * Forms:
 * - two arguments, SSC style (Only I / Only II / Both / Neither)
 * - two arguments, banking style (adds "Either I or II")
 * - three arguments with combination answers (four options in SSC, five in banking)
 * - which of the following is a strong argument (SSC)
 */

import {
  answerLine, comboOptions, fill, mapText, numbered, shuffleOptions, stemOf, t,
  VxSkip, type VxBuilt, type VxRng,
} from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxChapter, VxForm, VxUnit } from "../../../../shared/verbal-exam-v2/runtime.ts";
import type { ArgV2Argument, ArgV2Issue, ArgV2QlId, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { ARG_V2_BANK } from "./bank.ts";

export { ARG_V2_BANK };

export const ARG_V2_QL_IDS: readonly ArgV2QlId[] = ["ARG-QL-001", "ARG-QL-002", "ARG-QL-003", "ARG-QL-004", "ARG-QL-005", "ARG-QL-006"];

export const ARG_V2_QL_TITLES: Readonly<Record<ArgV2QlId, string>> = {
  "ARG-QL-001": "Relevance: does the argument bear on the question",
  "ARG-QL-002": "Evidence and mechanism behind the argument",
  "ARG-QL-003": "Feasibility and practical problems",
  "ARG-QL-004": "Scope and extreme claims",
  "ARG-QL-005": "Fairness and the people affected",
  "ARG-QL-006": "Alternatives and side effects",
};

const W = {
  instruction: (count: "two" | "three") => t(
    `In the question below, a statement is followed by ${count} arguments numbered ${count === "two" ? "I and II" : "I, II and III"}. Decide which of the arguments is strong and which is weak. A strong argument is important and directly related to the question; a weak argument is of minor importance, not directly related to the question, or deals only with a trivial side of it.`,
    `नीचे दिए गए प्रश्न में एक कथन के बाद ${count === "two" ? "दो तर्क I और II" : "तीन तर्क I, II और III"} दिए गए हैं। तय कीजिए कि कौन-सा तर्क मज़बूत है और कौन-सा कमज़ोर। मज़बूत तर्क महत्वपूर्ण होता है और प्रश्न से सीधे जुड़ा होता है; कमज़ोर तर्क कम महत्व का होता है, प्रश्न से सीधे नहीं जुड़ा होता, या प्रश्न के किसी छोटे पहलू से ही जुड़ा होता है।`,
    `ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਇੱਕ ਕਥਨ ਤੋਂ ਬਾਅਦ ${count === "two" ? "ਦੋ ਦਲੀਲਾਂ I ਅਤੇ II" : "ਤਿੰਨ ਦਲੀਲਾਂ I, II ਅਤੇ III"} ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ। ਦੱਸੋ ਕਿ ਕਿਹੜੀ ਦਲੀਲ ਮਜ਼ਬੂਤ ਹੈ ਅਤੇ ਕਿਹੜੀ ਕਮਜ਼ੋਰ। ਮਜ਼ਬੂਤ ਦਲੀਲ ਮਹੱਤਵਪੂਰਨ ਹੁੰਦੀ ਹੈ ਅਤੇ ਪ੍ਰਸ਼ਨ ਨਾਲ ਸਿੱਧੀ ਜੁੜੀ ਹੁੰਦੀ ਹੈ; ਕਮਜ਼ੋਰ ਦਲੀਲ ਘੱਟ ਮਹੱਤਵ ਵਾਲੀ ਹੁੰਦੀ ਹੈ, ਪ੍ਰਸ਼ਨ ਨਾਲ ਸਿੱਧੀ ਨਹੀਂ ਜੁੜੀ ਹੁੰਦੀ, ਜਾਂ ਪ੍ਰਸ਼ਨ ਦੇ ਕਿਸੇ ਛੋਟੇ ਪੱਖ ਨਾਲ ਹੀ ਜੁੜੀ ਹੁੰਦੀ ਹੈ।`,
  ),
  whichInstruction: t(
    "Read the statement below and answer the question that follows it.",
    "नीचे दिए गए कथन को पढ़िए और उसके बाद दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨ ਨੂੰ ਪੜ੍ਹੋ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  ),
  statement: t("Statement:", "कथन:", "ਕਥਨ:"),
  arguments: t("Arguments:", "तर्क:", "ਦਲੀਲਾਂ:"),
  qThree: t("Which of the arguments are strong?", "कौन-से तर्क मज़बूत हैं?", "ਕਿਹੜੀਆਂ ਦਲੀਲਾਂ ਮਜ਼ਬੂਤ ਹਨ?"),
  qWhich: t(
    "Which of the following is a strong argument?",
    "निम्नलिखित में से कौन-सा तर्क मज़बूत है?",
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਦਲੀਲ ਮਜ਼ਬੂਤ ਹੈ?",
  ),
  yes: t("Yes", "हाँ", "ਹਾਂ"),
  no: t("No", "नहीं", "ਨਹੀਂ"),
  onlyI: t("Only argument I is strong", "केवल तर्क I मज़बूत है", "ਸਿਰਫ਼ ਦਲੀਲ I ਮਜ਼ਬੂਤ ਹੈ"),
  onlyII: t("Only argument II is strong", "केवल तर्क II मज़बूत है", "ਸਿਰਫ਼ ਦਲੀਲ II ਮਜ਼ਬੂਤ ਹੈ"),
  either: t("Either I or II is strong", "या तो I या II मज़बूत है", "ਜਾਂ ਤਾਂ I ਜਾਂ II ਮਜ਼ਬੂਤ ਹੈ"),
  neither: t("Neither I nor II is strong", "न तो I और न ही II मज़बूत है", "ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਮਜ਼ਬੂਤ ਹੈ"),
  both: t("Both I and II are strong", "I और II दोनों मज़बूत हैं", "I ਅਤੇ II ਦੋਵੇਂ ਮਜ਼ਬੂਤ ਹਨ"),
  none: t("None of these", "इनमें से कोई नहीं", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"),
  strong: t("Argument {0} is strong. {1}", "तर्क {0} मज़बूत है। {1}", "ਦਲੀਲ {0} ਮਜ਼ਬੂਤ ਹੈ। {1}"),
  weak: t("Argument {0} is weak. {1}", "तर्क {0} कमज़ोर है। {1}", "ਦਲੀਲ {0} ਕਮਜ਼ੋਰ ਹੈ। {1}"),
  quotedStrong: t("“{0}” is strong. {1}", "“{0}” मज़बूत है। {1}", "“{0}” ਮਜ਼ਬੂਤ ਹੈ। {1}"),
  quotedWeak: t("“{0}” is weak. {1}", "“{0}” कमज़ोर है। {1}", "“{0}” ਕਮਜ਼ੋਰ ਹੈ। {1}"),
};

export const ARG_V2_FORMS: readonly VxForm[] = [
  { id: "ARG_TWO_SSC", title: "Two arguments, four options (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "ARG_TWO_BANK", title: "Two arguments, five options with Either (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "ARG_THREE_SSC", title: "Three arguments, four combination answers (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
  { id: "ARG_THREE_BANK", title: "Three arguments, five combination answers (banking papers)", profiles: ["BANKING"], optionCount: 5 },
  { id: "ARG_WHICH_STRONG", title: "Which of the following is a strong argument (SSC and state papers)", profiles: ["SSC"], optionCount: 4 },
];

const titleOf = (id: string) => ARG_V2_FORMS.find((form) => form.id === id)!.title;

/** English words that keep their capital letter after "Yes," or "No,". */
const KEEP_CAPITAL = /^(Indian|India|Punjab|Delhi|Government\b(?! school))/u;

/** The argument as printed: "Yes, many girls ..." / "No, ...". */
export function argumentText(arg: ArgV2Argument): VxText {
  const prefix = arg.side === "YES" ? W.yes : W.no;
  return mapText(arg.text, (text, lang) => {
    const body = lang === "en" && !KEEP_CAPITAL.test(text) && !/^[A-Z]{2}/u.test(text)
      ? text.charAt(0).toLowerCase() + text.slice(1)
      : text;
    return `${prefix[lang]}, ${body}`;
  });
}

function stripEnd(value: VxText): VxText {
  return mapText(value, (text) => text.trim().replace(/[.।]$/u, ""));
}

function stem(issue: ArgV2Issue, chosen: readonly number[], question?: VxText): VxText {
  const blocks: (VxText | VxText[])[] = [
    W.instruction(chosen.length === 2 ? "two" : "three"),
    [W.statement, issue.issue],
    [W.arguments, ...numbered(chosen.map((index) => argumentText(issue.args[index]!)))],
  ];
  if (question) blocks.push(question);
  return stemOf(blocks);
}

function verdicts(issue: ArgV2Issue, chosen: readonly number[]): VxText[] {
  return chosen.map((index, position) => {
    const arg = issue.args[index]!;
    const label = ["I", "II", "III"][position]!;
    return fill(arg.strong ? W.strong : W.weak, t(label, label, label), arg.why);
  });
}

function bothStrongOpposite(issue: ArgV2Issue, pair: readonly number[]): boolean {
  const [a, b] = pair.map((index) => issue.args[index]!);
  return Boolean(a && b && a.strong && b.strong && a.side !== b.side);
}

function renderTwo(issue: ArgV2Issue, rng: VxRng, banking: boolean): VxBuilt {
  const pairs: number[][] = [];
  for (let a = 0; a < 4; a += 1) {
    for (let b = 0; b < 4; b += 1) {
      if (a === b) continue;
      // Banking papers keep "Either I or II" for two strong, opposite arguments; that reading is
      // disputed between papers, so such pairs are never printed in the five-option form.
      if (banking && bothStrongOpposite(issue, [a, b])) continue;
      pairs.push([a, b]);
    }
  }
  const classOf = (pair: number[]) => {
    const [x, y] = pair.map((index) => issue.args[index]!.strong);
    return x && y ? "B" : !x && !y ? "N" : x ? "1" : "2";
  };
  const wanted = rng.pick([...new Set(pairs.map(classOf))]);
  const chosen = rng.pick(pairs.filter((pair) => classOf(pair) === wanted));
  const [a, b] = chosen.map((index) => issue.args[index]!.strong) as [boolean, boolean];
  const options = banking ? [W.onlyI, W.onlyII, W.either, W.neither, W.both] : [W.onlyI, W.onlyII, W.both, W.neither];
  const answer = a && b ? W.both : a ? W.onlyI : b ? W.onlyII : W.neither;
  return {
    sourceId: issue.id,
    cp: issue.ql,
    difficulty: issue.difficulty,
    form: banking ? "ARG_TWO_BANK" : "ARG_TWO_SSC",
    formTitle: banking ? ARG_V2_FORMS[1]!.title : ARG_V2_FORMS[0]!.title,
    stem: stem(issue, chosen),
    options,
    correct: options.indexOf(answer),
    explanation: [...verdicts(issue, chosen), answerLine(answer)],
  };
}

function renderThree(issue: ArgV2Issue, rng: VxRng, banking: boolean): VxBuilt {
  const skip = rng.int(4);
  const chosen = rng.shuffle([0, 1, 2, 3].filter((index) => index !== skip));
  const mask = chosen.reduce((acc, index, position) => (issue.args[index]!.strong ? acc | (1 << position) : acc), 0);
  const { options, correct } = comboOptions(rng, mask, 3, banking ? 5 : 4);
  return {
    sourceId: issue.id,
    cp: issue.ql,
    difficulty: issue.difficulty,
    form: banking ? "ARG_THREE_BANK" : "ARG_THREE_SSC",
    formTitle: titleOf(banking ? "ARG_THREE_BANK" : "ARG_THREE_SSC"),
    stem: stem(issue, chosen, W.qThree),
    options,
    correct,
    explanation: [...verdicts(issue, chosen), answerLine(options[correct]!)],
  };
}

function renderWhich(issue: ArgV2Issue, rng: VxRng): VxBuilt {
  const strong = [0, 1, 2, 3].filter((index) => issue.args[index]!.strong);
  const weak = [0, 1, 2, 3].filter((index) => !issue.args[index]!.strong);
  if (!strong.length || weak.length < 2) throw new VxSkip("needs at least two weak arguments");
  const shown = [rng.pick(strong), ...rng.shuffle(weak).slice(0, 3)];
  const shuffled = shuffleOptions(rng, shown.map((index) => stripEnd(argumentText(issue.args[index]!))), 0);
  const options = shown.length < 4 ? [...shuffled.options, W.none] : shuffled.options;
  const explanation = rng.shuffle(shown).map((index) => {
    const arg = issue.args[index]!;
    return fill(arg.strong ? W.quotedStrong : W.quotedWeak, stripEnd(argumentText(arg)), arg.why);
  });
  return {
    sourceId: issue.id,
    cp: issue.ql,
    difficulty: issue.difficulty,
    form: "ARG_WHICH_STRONG",
    formTitle: titleOf("ARG_WHICH_STRONG"),
    stem: stemOf([W.whichInstruction, [W.statement, issue.issue], W.qWhich]),
    options,
    correct: shuffled.correct,
    explanation: [...explanation, answerLine(options[shuffled.correct]!)],
  };
}

const units: VxUnit[] = ARG_V2_BANK.map((issue) => ({
  id: issue.id,
  cp: issue.ql,
  difficulty: issue.difficulty,
  // "Which is strong" needs one strong argument and at least two weak ones beside it.
  forms: issue.args.filter((arg) => !arg.strong).length >= 2
    ? ["ARG_TWO_SSC", "ARG_TWO_BANK", "ARG_THREE_SSC", "ARG_THREE_BANK", "ARG_WHICH_STRONG"]
    : ["ARG_TWO_SSC", "ARG_TWO_BANK", "ARG_THREE_SSC", "ARG_THREE_BANK"],
}));

const byId = new Map(ARG_V2_BANK.map((issue) => [issue.id, issue]));

export const ARG_V2_CHAPTER: VxChapter = {
  chapterId: "ARG-001",
  cpIds: ARG_V2_QL_IDS,
  forms: ARG_V2_FORMS,
  units,
  render(unitId, formId, rng) {
    const issue = byId.get(unitId);
    if (!issue) throw new Error(`Unknown ARG-001 bank entry ${unitId}`);
    switch (formId) {
      case "ARG_TWO_SSC": return renderTwo(issue, rng, false);
      case "ARG_TWO_BANK": return renderTwo(issue, rng, true);
      case "ARG_THREE_SSC": return renderThree(issue, rng, false);
      case "ARG_THREE_BANK": return renderThree(issue, rng, true);
      case "ARG_WHICH_STRONG": return renderWhich(issue, rng);
      default: throw new VxSkip(`form ${formId} does not apply`);
    }
  },
};
