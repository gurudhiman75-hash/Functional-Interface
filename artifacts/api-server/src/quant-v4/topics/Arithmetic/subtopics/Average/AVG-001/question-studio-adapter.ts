import {
  getAvg001QuestionEntries,
  type Avg001Language,
  type Avg001QuestionPackage,
} from "./index";
import { runAvg001EditorialV2Pipeline } from "./foundation/editorial-v2-release";
import { runAvg001LocalizedRelease } from "./foundation/localized-release";
import { applyAvg001CompleteLearnerExplanation } from "./foundation/complete-learner-explanation";
import { applyAvg001Delivery } from "./foundation/delivery-finalizer";
import { runAvg001Cp006V2Pipeline } from "./foundation/cp006-v2-runtime";
import { applyAvg001StemPresentation } from "./foundation/localized-stem-polish";
import { AVG_001_CP007_ENTRIES, AVG_001_CP007_ID, runAvg001Cp007Pipeline } from "./foundation/cp007-exam-gap-runtime";

export const AVG_001_QUESTION_STUDIO_CP_IDS = [
  "AVG-CP-001",
  "AVG-CP-002",
  "AVG-CP-003",
  "AVG-CP-004",
  "AVG-CP-005",
  "AVG-CP-006",
] as const;

/**
 * Checkpoints that are served only when requested by id. They are left out of the
 * chapter mix so the frozen CP-001..006 authority keeps deciding mixed papers.
 */
export const AVG_001_EXPLICIT_REQUEST_CP_IDS = [AVG_001_CP007_ID] as const;
export const AVG_001_SELECTABLE_CP_IDS = [...AVG_001_QUESTION_STUDIO_CP_IDS, ...AVG_001_EXPLICIT_REQUEST_CP_IDS] as const;

export const AVG_001_QUESTION_STUDIO_LANGUAGES = ["en", "hi", "pa"] as const;

export type Avg001QuestionStudioCpId =
  (typeof AVG_001_SELECTABLE_CP_IDS)[number];

type Difficulty = "Easy" | "Medium" | "Hard";

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

export function runAvg001QuestionStudioPipeline(
  cpId: Avg001QuestionStudioCpId,
  input: {
    difficulty?: Difficulty;
    language?: Avg001Language;
    questionLanguageId?: string;
    seed?: string;
  } = {},
): Avg001QuestionPackage {
  const language = input.language ?? "en";
  if (!AVG_001_QUESTION_STUDIO_LANGUAGES.includes(language as "en" | "hi" | "pa")) {
    throw new Error(`AVG-001 does not support Question Studio language ${language}`);
  }

  if (cpId === AVG_001_CP007_ID) return runCp007(language, input);

  const entries = getAvg001QuestionEntries().filter(
    (entry) =>
      entry.cpId === cpId &&
      (!input.difficulty || entry.difficulty === input.difficulty),
  );
  if (!entries.length) {
    throw new Error(`No active AVG-001 QLs match ${cpId}${input.difficulty ? ` / ${input.difficulty}` : ""}`);
  }

  let questionLanguageId = input.questionLanguageId;
  if (questionLanguageId) {
    const explicit = entries.find((entry) => entry.qlId === questionLanguageId);
    if (!explicit) {
      throw new Error(
        `${questionLanguageId} is not active for ${cpId}${input.difficulty ? ` / ${input.difficulty}` : ""}`,
      );
    }
  } else {
    const seed = input.seed ?? `avg-001-question-studio:${language}:${cpId}`;
    questionLanguageId = entries[hash(seed) % entries.length]!.qlId;
  }

  // English is the answer-key authority: hi/pa reuse its option values and order.
  // CP-006 uses the native v2 runtime in every language (asymmetric data, native hi/pa stems).
  const seed = input.seed ?? `avg-001-question-studio:${questionLanguageId}`;
  const cp006 = cpId === "AVG-CP-006";
  const english = applyAvg001CompleteLearnerExplanation(applyAvg001StemPresentation(cp006
    ? runAvg001Cp006V2Pipeline({ questionLanguageId, seed, language: "en" })
    : runAvg001EditorialV2Pipeline({ questionLanguageId, seed: input.seed, language: "en" })));
  if (language === "en") return applyAvg001Delivery(english);

  const localized = applyAvg001CompleteLearnerExplanation(applyAvg001StemPresentation(cp006
    ? runAvg001Cp006V2Pipeline({ questionLanguageId, seed, language })
    : runAvg001LocalizedRelease({ questionLanguageId, seed: input.seed, language })));
  return applyAvg001Delivery(localized, english);
}


function runCp007(
  language: Avg001Language,
  input: { difficulty?: Difficulty; questionLanguageId?: string; seed?: string },
): Avg001QuestionPackage {
  const entries = AVG_001_CP007_ENTRIES.filter((entry) => !input.difficulty || entry.difficulty === input.difficulty);
  if (!entries.length) throw new Error(`No active AVG-001 QLs match ${AVG_001_CP007_ID} / ${input.difficulty}`);
  let questionLanguageId = input.questionLanguageId;
  if (questionLanguageId) {
    if (!entries.some((entry) => entry.qlId === questionLanguageId)) {
      throw new Error(`${questionLanguageId} is not active for ${AVG_001_CP007_ID}${input.difficulty ? ` / ${input.difficulty}` : ""}`);
    }
  } else {
    questionLanguageId = entries[hash(input.seed ?? `avg-001-question-studio:${AVG_001_CP007_ID}`) % entries.length]!.qlId;
  }
  const seed = input.seed ?? `avg-001-question-studio:${questionLanguageId}`;
  // CP-007 writes its own explanation; delivery shares the English answer key with hi/pa.
  const english = applyAvg001Delivery(runAvg001Cp007Pipeline({ questionLanguageId, seed, language: "en" }));
  if (language === "en") return english;
  return applyAvg001Delivery(runAvg001Cp007Pipeline({ questionLanguageId, seed, language }), english);
}
