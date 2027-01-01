/** Question Studio source for CLS-001: the 13 frozen Classification (odd one out) QLs. */
import type { QuestionStudioDifficulty, QuestionStudioLanguage } from "../../../../question-studio/engine-types";
import type { SeededChapter, SeededDraw } from "../../../shared/seeded-chapter-batch";
import { generateClsCp001Question } from "./CLS-CP-001/cp001-multilingual-runtime";
import { generateClsCp002Question } from "./CLS-CP-002/cp002-multilingual-runtime";
import { generateClsCp003EnglishQuestion } from "./CLS-CP-003/cp003-english-runtime";
import { generateClsCp004EnglishQuestion } from "./CLS-CP-004/cp004-english-runtime";
import { generateClsCp005EnglishQuestion } from "./CLS-CP-005/cp005-english-runtime";
import { generateClsCp005FrozenQuestion } from "./CLS-CP-005/cp005-multilingual-freeze";
import { generateClsCp006EnglishQuestion } from "./CLS-CP-006/cp006-english-runtime";
import { generateClsCp006FrozenQuestion } from "./CLS-CP-006/cp006-multilingual-freeze";
import {
  generateClsCp007PermanentClusterPairQuestion,
  generateClsCp007PermanentClusterQuestion,
} from "./CLS-CP-007/cp007-english-contracts";
import type { ClsCp007PrototypeId } from "./CLS-CP-007/types";
import {
  generateClsCp003PostClosureFrozenQuestion,
  generateClsCp004PostClosureFrozenQuestion,
  generateClsCp007PostClosureFrozenClusterQuestion,
  generateClsCp007PostClosureFrozenPairQuestion,
} from "./post-closure-multilingual-governance";

export const CLS_001_QUESTION_STUDIO_AUTHORITY = "CLS_001_QUESTION_STUDIO_V1" as const;

const CHECKPOINTS = [
  { id: "CLS-CP-001", title: "Odd word and matching group", qlIds: ["CLS-QL-001", "CLS-QL-002", "CLS-QL-003"] },
  { id: "CLS-CP-002", title: "Odd word pair", qlIds: ["CLS-QL-004"] },
  { id: "CLS-CP-003", title: "Odd word by spelling or structure", qlIds: ["CLS-QL-005", "CLS-QL-006"] },
  { id: "CLS-CP-004", title: "Odd number", qlIds: ["CLS-QL-007"] },
  { id: "CLS-CP-005", title: "Number pairs and sets", qlIds: ["CLS-QL-008", "CLS-QL-009"] },
  { id: "CLS-CP-006", title: "Odd letter and letter pair", qlIds: ["CLS-QL-010", "CLS-QL-011"] },
  { id: "CLS-CP-007", title: "Odd letter group", qlIds: ["CLS-QL-012", "CLS-QL-013"] },
] as const;

const band = (value: unknown): QuestionStudioDifficulty =>
  value === "EASY" ? "Easy" : value === "HARD" ? "Hard" : "Medium";

/** Rule first, then the option-by-option check. Shortcut and trap notes stay out of the solution. */
function explanationText(value: unknown): string {
  const source = value as Record<string, unknown>;
  const pick = (...keys: string[]) => keys.flatMap((key) => {
    const entry = source[key];
    return Array.isArray(entry) ? entry.map(String) : typeof entry === "string" ? [entry] : [];
  });
  return pick("coreRule", "coreConcept", "optionChecks", "stepByStep", "conclusion")
    .map((line) => line.trim()).filter(Boolean).join("\n");
}

const clusterPrototype = (seed: number) =>
  `CLS-CP007-PROT-${String((seed % 13) + 1).padStart(3, "0")}` as ClsCp007PrototypeId;

function draw(qlId: string, seed: number, language: QuestionStudioLanguage): SeededDraw {
  const number = Number(qlId.slice(-3));
  const english = language === "en";
  const locale = language === "hi" ? "hi-IN" : "pa-IN";
  const optionCount = 4 as const;
  const item = (number <= 3 ? generateClsCp001Question(qlId as never, english ? "en-IN" : locale, seed)
    : number === 4 ? generateClsCp002Question(qlId as never, english ? "en-IN" : locale, seed)
    : number <= 6 ? (english ? generateClsCp003EnglishQuestion(qlId as never, seed, optionCount) : generateClsCp003PostClosureFrozenQuestion(qlId as never, locale, seed, optionCount))
    : number === 7 ? (english ? generateClsCp004EnglishQuestion(qlId as never, seed) : generateClsCp004PostClosureFrozenQuestion(locale, seed))
    : number <= 9 ? (english ? generateClsCp005EnglishQuestion(qlId as never, seed, optionCount) : generateClsCp005FrozenQuestion(qlId as never, locale, seed, optionCount))
    : number <= 11 ? (english ? generateClsCp006EnglishQuestion(qlId as never, seed, optionCount) : generateClsCp006FrozenQuestion(qlId as never, locale, seed, optionCount))
    : number === 12 ? (english
      ? generateClsCp007PermanentClusterQuestion(clusterPrototype(seed), seed, optionCount)
      : generateClsCp007PostClosureFrozenClusterQuestion(locale, clusterPrototype(seed), seed, optionCount))
    : (english ? generateClsCp007PermanentClusterPairQuestion(seed, optionCount) : generateClsCp007PostClosureFrozenPairQuestion(locale, seed, optionCount))
  ) as unknown as { stem: string; options: readonly unknown[]; correctIndex: number; explanation: unknown; difficulty: unknown };
  return {
    stem: item.stem,
    options: item.options.map(String),
    correctIndex: item.correctIndex,
    explanation: explanationText(item.explanation),
    difficulty: band(item.difficulty),
    // Spelling questions use each language's own words, so they are separate questions.
    ownContent: !english && (number === 5 || number === 6),
  };
}

export const CLS_001_STUDIO_CHAPTER: SeededChapter = {
  packageId: "CLS-001",
  subtopic: "Classification",
  label: "Classification (odd one out) · 13 question types",
  authority: CLS_001_QUESTION_STUDIO_AUTHORITY,
  checkpoints: CHECKPOINTS,
  draw,
};
