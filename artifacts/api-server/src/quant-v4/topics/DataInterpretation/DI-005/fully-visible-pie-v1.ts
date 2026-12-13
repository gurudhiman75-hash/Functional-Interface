/**
 * DI-005 fully labelled pie chart: every sector shows its percentage.
 * The questions are written natively in English, Hindi and Punjabi by pie-native-v1.ts.
 */
import type { Di005V2Difficulty, Di005V2ExamProfile, Di005V2Option, Di005V2Stimulus } from "./pie-v2-types";
import type { PieLang } from "./pie-language-v1";
import { DI005_FULL_PIE_TASKS, generateFullPieSet } from "./pie-native-v1";

export type Di005FullyVisibleTaskKind =
  | "DIRECT_SECTOR_PERCENT"
  | "LARGEST_SECTOR_IDENTIFICATION"
  | "SMALLEST_SECTOR_IDENTIFICATION"
  | "SECTOR_ANGLE_DEGREES"
  | "SECTOR_COUNT_FROM_TOTAL"
  | "COMBINED_SECTOR_PERCENT"
  | "DIFFERENCE_IN_COUNTS"
  | "RATIO_OF_TWO_SECTORS"
  | "RELATIVE_SECTOR_PERCENT_EXCESS"
  | "COMBINED_SECTOR_ANGLE"
  | "REMAINDER_AFTER_TWO_SECTORS_COUNT";

export type Di005FullyVisibleQuestion = Readonly<{
  questionId: string;
  kind: Di005FullyVisibleTaskKind;
  difficulty: Di005V2Difficulty;
  stem: string;
  options: readonly string[];
  optionMetadata: readonly Di005V2Option[];
  correctIndex: number;
  answer: string;
  explanation: Readonly<{ keyIdea: string; steps: readonly string[] }>;
}>;

export type Di005FullyVisibleSet = Readonly<{
  packageId: "DI-005";
  mode: "FULLY_VISIBLE_PIE_V1";
  seed: string;
  examProfile: Di005V2ExamProfile;
  language: PieLang;
  stimulus: Di005V2Stimulus;
  questions: readonly Di005FullyVisibleQuestion[];
}>;

export function generateDi005FullyVisibleSet(input: { seed: string; examProfile?: Di005V2ExamProfile; language?: PieLang; description?: string }): Di005FullyVisibleSet {
  const examProfile = input.examProfile ?? "BANKING_PRELIMS";
  const language = input.language ?? "en";
  const set = generateFullPieSet({
    seed: input.seed,
    lang: language,
    optionCount: examProfile === "SSC_CGL_TIER_I" ? 4 : 5,
    idPrefix: "DI-005-FV",
    description: input.description,
  });
  return {
    packageId: "DI-005",
    mode: "FULLY_VISIBLE_PIE_V1",
    seed: input.seed,
    examProfile,
    language,
    stimulus: set.stimulus,
    questions: set.questions.map((q) => ({
      questionId: q.questionId,
      kind: q.kind as Di005FullyVisibleTaskKind,
      difficulty: q.difficulty,
      stem: q.stem,
      options: q.options,
      optionMetadata: q.optionMetadata,
      correctIndex: q.correctIndex,
      answer: q.answer,
      explanation: q.explanation,
    })),
  };
}

export const DI005_FULLY_VISIBLE_TASK_KINDS = DI005_FULL_PIE_TASKS as readonly Di005FullyVisibleTaskKind[];
