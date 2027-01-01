/** Question Studio source for ANA-001: all 268 approved Analogy QLs in English, Hindi and Punjabi. */
import type { QuestionStudioDifficulty, QuestionStudioLanguage } from "../../../../question-studio/engine-types";
import type { SeededChapter, SeededDraw } from "../../../shared/seeded-chapter-batch";
import { generateSemanticAnalogy } from "./ANA-CP-001/generator";
import { generateLexicalAnalogy } from "./ANA-CP-002/generator";
import { generateNumericAnalogy } from "./ANA-CP-003/generator";
import { generateLocalizedNumericAnalogy } from "./ANA-CP-003/localized-runtime";
import { generateSetAnalogy } from "./ANA-CP-004/generator";
import { generateLocalizedSetAnalogy } from "./ANA-CP-004/localized-runtime";
import { generateAlphabetAnalogy } from "./ANA-CP-005/generator";
import { generateLocalizedAlphabetAnalogy } from "./ANA-CP-005/localized-runtime";
import { generateClusterAnalogy } from "./ANA-CP-006/generator";
import { generateLocalizedClusterAnalogy } from "./ANA-CP-006/localized-runtime";
import { generateLocalizedWordAnalogy, generateWordAnalogy } from "./ANA-CP-007";
import { renderMixedToken } from "./ANA-CP-008/foundation/mixed-token";
import { generateLocalizedMixedAnalogy } from "./ANA-CP-008/localized-runtime";
import { generateMixedAnalogy } from "./ANA-CP-008/runtime";
import { generateLocalizedAnaCp010 } from "./ANA-CP-010/localized-runtime";
import { generateLocalizedAnalogy } from "./localization/runtime";

export const ANA_001_QUESTION_STUDIO_AUTHORITY = "ANA_001_QUESTION_STUDIO_V1" as const;

const range = (first: number, last: number) =>
  Array.from({ length: last - first + 1 }, (_, index) => `ANA-QL-${String(first + index).padStart(3, "0")}`);

const CHECKPOINTS = [
  { id: "ANA-CP-001", title: "Word analogy: meaning and general relations", qlIds: range(1, 36) },
  { id: "ANA-CP-002", title: "Word analogy: vocabulary relations", qlIds: range(37, 60) },
  { id: "ANA-CP-003", title: "Number analogy", qlIds: range(61, 108) },
  { id: "ANA-CP-004", title: "Number set analogy", qlIds: range(109, 140) },
  { id: "ANA-CP-005", title: "Single letter analogy", qlIds: range(141, 160) },
  { id: "ANA-CP-006", title: "Letter group analogy", qlIds: range(161, 208) },
  { id: "ANA-CP-007", title: "Word transformation analogy", qlIds: range(209, 222) },
  { id: "ANA-CP-008", title: "Letter and number mixed analogy", qlIds: range(223, 250) },
  { id: "ANA-CP-010", title: "Powers, digit rules, prime sets and more word relations", qlIds: range(251, 268) },
] as const;

const LEAD = {
  complete: {
    en: "Select the option that completes the analogy.",
    hi: "वह विकल्प चुनिए जो दिए गए संबंध को पूरा करे।",
    pa: "ਉਹ ਵਿਕਲਪ ਚੁਣੋ ਜੋ ਦਿੱਤੇ ਸੰਬੰਧ ਨੂੰ ਪੂਰਾ ਕਰੇ।",
  },
  word: {
    en: "Select the word that is related to the third word in the same way as the second word is related to the first word.",
    hi: "वह शब्द चुनिए जिसका तीसरे शब्द से वही संबंध है जो दूसरे शब्द का पहले शब्द से है।",
    pa: "ਉਹ ਸ਼ਬਦ ਚੁਣੋ ਜਿਸ ਦਾ ਤੀਜੇ ਸ਼ਬਦ ਨਾਲ ਉਹੀ ਸੰਬੰਧ ਹੈ ਜੋ ਦੂਜੇ ਸ਼ਬਦ ਦਾ ਪਹਿਲੇ ਸ਼ਬਦ ਨਾਲ ਹੈ।",
  },
} as const;

const SET_LABEL = { en: "Set", hi: "समूह", pa: "ਸਮੂਹ" } as const;

const band = (value: unknown): QuestionStudioDifficulty =>
  value === "EASY" ? "Easy" : value === "HARD" ? "Hard" : "Medium";

type Part = string | number;
const part = (value: unknown): string =>
  typeof value === "string" || typeof value === "number"
    ? String(value)
    : renderMixedToken(value as Parameters<typeof renderMixedToken>[0]);

/** Options are a single term, a pair, a set of three numbers, a token, or an input/output pair. */
function optionText(option: unknown): string {
  const record = option as { value?: unknown; input?: unknown; output?: unknown };
  if (record.value === undefined) return `${part(record.input)} : ${part(record.output)}`;
  const value = record.value as Part | readonly Part[] | { input: unknown; output: unknown };
  if (Array.isArray(value)) return value.length === 2 ? value.map(part).join(" : ") : `(${value.map(part).join(", ")})`;
  if (value && typeof value === "object" && "input" in value) return `${part(value.input)} : ${part(value.output)}`;
  return part(value);
}

function explanationText(value: unknown): string {
  if (Array.isArray(value)) return value.map(String).join("\n");
  const source = value as Record<string, unknown>;
  const lines = source.commonRule
    ? [source.commonRule, ...(source.validPairDemonstrations as string[]), source.oddPairRejection, source.conclusion]
    : [source.ruleStatement, source.sourceDemonstration, source.targetApplication, source.conclusion];
  return lines
    .flatMap((line) => (Array.isArray(line) ? line.map((step) => (typeof step === "string" ? step : (step as { result: string }).result)) : [line]))
    .map((line) => String(line ?? "").trim())
    .filter(Boolean)
    .join("\n");
}

/** Letter and word items print only the terms, so they need an instruction line. */
function withLead(stem: string, language: QuestionStudioLanguage): string {
  const bare = language === "en" ? !/[a-z]{3,}/.test(stem) : !/[\u0900-\u097F\u0A00-\u0A7F]{3,}/.test(stem);
  return bare ? `${LEAD.complete[language]}\n${stem}` : stem;
}

function drawWordRelation(qlId: string, number: number, seed: number, language: QuestionStudioLanguage): SeededDraw {
  if (language !== "en") {
    const item = generateLocalizedAnalogy(qlId, language === "hi" ? "hi-IN" : "pa-IN", seed);
    const pair = item.presentationMode === "EQUIVALENT_PAIR_SELECTION";
    return {
      stem: pair ? item.stem : `${LEAD.word[language]}\n${item.stem}`,
      options: item.options.map(optionText),
      correctIndex: item.correctIndex,
      explanation: explanationText(item.explanation),
      difficulty: pair ? "Medium" : "Easy",
      ownContent: true,
    };
  }
  const item = number <= 36 ? generateSemanticAnalogy(qlId, seed) : generateLexicalAnalogy(qlId, seed);
  const pair = item.presentationMode === "EQUIVALENT_PAIR_SELECTION";
  return {
    stem: pair
      ? `Select the pair that has the same relationship as the given pair.\n${item.sourceA} : ${item.sourceB}`
      : `${LEAD.word.en}\n${item.sourceA} : ${item.sourceB} :: ${item.targetA} : ?`,
    options: item.options.map(optionText),
    correctIndex: item.correctIndex,
    explanation: explanationText(item.explanationTrace),
    difficulty: "difficulty" in item ? band(item.difficulty) : pair ? "Medium" : "Easy",
  };
}

function draw(qlId: string, seed: number, language: QuestionStudioLanguage): SeededDraw {
  const number = Number(qlId.slice(-3));
  if (number <= 60) return drawWordRelation(qlId, number, seed, language);
  const locale = language === "hi" ? "hi-IN" : "pa-IN";
  const english = language === "en";
  const item = (number <= 108 ? (english ? generateNumericAnalogy(qlId, seed) : generateLocalizedNumericAnalogy(qlId, locale, seed))
    : number <= 140 ? (english ? generateSetAnalogy(qlId, seed) : generateLocalizedSetAnalogy(qlId, locale, seed))
    : number <= 160 ? (english ? generateAlphabetAnalogy(qlId, seed) : generateLocalizedAlphabetAnalogy(qlId, locale, seed))
    : number <= 208 ? (english ? generateClusterAnalogy(qlId, seed) : generateLocalizedClusterAnalogy(qlId, locale, seed))
    : number <= 222 ? (english ? generateWordAnalogy(qlId, seed) : generateLocalizedWordAnalogy(qlId, locale, seed))
    : number <= 250 ? (english ? generateMixedAnalogy(qlId, seed) : generateLocalizedMixedAnalogy(qlId, seed, locale))
    : generateLocalizedAnaCp010(qlId, seed, english ? "en-IN" : locale)) as unknown as {
      stem: string; options: readonly unknown[]; correctIndex: number; explanation: unknown; difficulty: unknown;
    };
  return {
    stem: withLead(item.stem, language).replace(/^\| Set \|/m, `| ${SET_LABEL[language]} |`),
    options: item.options.map(optionText),
    correctIndex: item.correctIndex,
    explanation: explanationText(item.explanation),
    difficulty: band(item.difficulty),
  };
}

export const ANA_001_STUDIO_CHAPTER: SeededChapter = {
  packageId: "ANA-001",
  subtopic: "Analogy",
  label: "Analogy · 268 question types",
  authority: ANA_001_QUESTION_STUDIO_AUTHORITY,
  checkpoints: CHECKPOINTS,
  draw,
};
