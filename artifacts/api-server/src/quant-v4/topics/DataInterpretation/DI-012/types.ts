export type Di012ExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";
export type Di012Difficulty = "Easy" | "Medium" | "Hard";
export type Di012Language = "en" | "hi" | "pa";
export type Di012ModelKind =
  | "SINGLE_X_TOTAL"
  | "X_Y_SUM_DIFFERENCE"
  | "X_Y_RATIO_TOTAL"
  | "TWO_MISSING_COLUMN_TOTALS"
  | "MISSING_RATE"
  | "AVERAGE_CONSTRAINED"
  | "CHAINED_RECOVERY";

export type Di012TaskKind =
  | "RECOVER_X"
  | "RECOVER_Y"
  | "UNKNOWN_SUM"
  | "UNKNOWN_DIFFERENCE"
  | "UNKNOWN_RATIO"
  | "ROW_GAP"
  | "CROSS_ROW_DIFFERENCE"
  | "COLUMN_TOTAL"
  | "ROW_PERCENT"
  | "CROSS_ROW_RATIO"
  | "COLUMN_AVERAGE";

export type Di012Cell = number | "x" | "y";
export type Di012Row = Readonly<{ label: string; a: Di012Cell; b: Di012Cell }>;
export type Di012Stimulus = Readonly<{
  kind: "ADVANCED_MISSING_VARIABLE_TABLE";
  modelKind: Di012ModelKind;
  contextId: string;
  language: Di012Language;
  title: string;
  instruction: string;
  columnA: string;
  columnB: string;
  categoryHeader: string;
  conditionHeader: string;
  /** How each unknown is printed for this language (x/y, क/ख, ੳ/ਅ). */
  unknownSymbols: Readonly<{ x: string; y: string }>;
  rows: readonly Di012Row[];
  condition: string;
}>;
export type Di012Explanation = Readonly<{ keyIdea: string; steps: readonly string[] }>;
export type Di012Question = Readonly<{
  questionId: string;
  kind: Di012TaskKind;
  difficulty: Di012Difficulty;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  answer: string;
  explanation: Di012Explanation;
  evidence: Readonly<Record<string, number | string>>;
}>;
export type Di012Set = Readonly<{
  packageId: "DI-012";
  setId: string;
  seed: string;
  examProfile: Di012ExamProfile;
  language: Di012Language;
  generationAttempt: number;
  stimulus: Di012Stimulus;
  /** Every table value with the unknowns filled in, by row: [a, b]. */
  fullTable: readonly (readonly [number, number])[];
  solution: Readonly<{ x: number; y?: number }>;
  questions: readonly Di012Question[];
}>;
