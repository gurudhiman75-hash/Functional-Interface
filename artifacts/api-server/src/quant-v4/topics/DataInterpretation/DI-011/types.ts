export type Di011ExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";
export type Di011Difficulty = "Easy" | "Medium" | "Hard";
export type Di011Lang = "en" | "hi" | "pa";

/**
 * Linked mixed-DI layouts (V2). Every pair is a genuinely linked set: the
 * medium and hard questions cannot be answered from one display alone.
 *
 * - PIE_TABLE: pie = % distribution of a printed total; table = split ratio per category.
 * - BAR_LINE: bar = total per category; line = percentage of that total with a property.
 * - BAR_TABLE: bar = expenditure; table = profit % (income = expenditure + profit).
 * - LINE_TABLE: table = base-year value; line = % change in the next year.
 * - TWO_TABLE_JOIN: table 1 = how many; table 2 = average per head (total = count x average).
 */
export type Di011PairKind = "PIE_TABLE" | "BAR_LINE" | "BAR_TABLE" | "LINE_TABLE" | "TWO_TABLE_JOIN";

export type Di011TaskKind =
  // PIE_TABLE
  | "PT_CATEGORY_COUNT"
  | "PT_TWO_CATEGORY_GAP"
  | "PT_SPLIT_COUNT"
  | "PT_SPLIT_GAP"
  | "PT_CROSS_SPLIT_SUM"
  | "PT_HIGHEST_SECOND"
  | "PT_CROSS_SPLIT_RATIO"
  | "PT_ALL_SECOND_TOTAL"
  | "PT_SPLIT_PERCENT_MORE"
  // BAR_LINE
  | "BL_TOTAL_GAP"
  | "BL_PERCENT_POINT_GAP"
  | "BL_DERIVED_COUNT"
  | "BL_COMPLEMENT_COUNT"
  | "BL_DERIVED_SUM"
  | "BL_DERIVED_RATIO"
  | "BL_DERIVED_PERCENT_CHANGE"
  | "BL_DERIVED_AVERAGE"
  | "BL_HIGHEST_DERIVED"
  // BAR_TABLE
  | "BT_PROFIT_AMOUNT"
  | "BT_EXPENDITURE_GAP"
  | "BT_INCOME"
  | "BT_INCOME_SUM"
  | "BT_PROFIT_GAP"
  | "BT_INCOME_RATIO"
  | "BT_INCOME_PERCENT_MORE"
  | "BT_INCOME_AVERAGE"
  | "BT_HIGHEST_PROFIT"
  // LINE_TABLE
  | "LT_CHANGE_AMOUNT"
  | "LT_BASE_GAP"
  | "LT_NEW_VALUE"
  | "LT_NEW_SUM"
  | "LT_NEW_GAP"
  | "LT_NEW_RATIO"
  | "LT_PAIR_PERCENT_CHANGE"
  | "LT_NEW_AVERAGE"
  | "LT_HIGHEST_NEW"
  // TWO_TABLE_JOIN
  | "TT_COUNT_GAP"
  | "TT_GROUP_TOTAL"
  | "TT_TOTAL_SUM"
  | "TT_TOTAL_GAP"
  | "TT_TOTAL_RATIO"
  | "TT_COMBINED_AVERAGE"
  | "TT_OVERALL_AVERAGE"
  | "TT_HIGHEST_TOTAL";

/** One category of a linked set. `a` and `b` (and `c`) mean different things per pair kind; see Di011PairKind. */
export type Di011Datum = Readonly<{ category: string; a: number; b: number; c?: number }>;

export type Di011DisplayKind = "pie" | "bar" | "line" | "table";
export type Di011Display = Readonly<{
  kind: Di011DisplayKind;
  title: string;
  /** Column header (tables) or axis label (bar/line). */
  header: string;
  /** Which datum field the display shows. "split" renders `b : c`. */
  field: "a" | "b" | "split";
  /** Suffix printed after each value, e.g. "%". */
  suffix?: string;
}>;

export type Di011Stimulus = Readonly<{
  kind: "MIXED_MULTI_CHART";
  pairKind: Di011PairKind;
  contextId: string;
  language: Di011Lang;
  title: string;
  instruction: string;
  /** Printed under the title, e.g. the pie total or a formula reminder. */
  note?: string;
  categoryHeader: string;
  left: Di011Display;
  right: Di011Display;
  /** PIE_TABLE only: the printed total that the pie shares refer to. */
  total?: number;
  rows: readonly Di011Datum[];
}>;

export type Di011Explanation = Readonly<{ keyIdea: string; steps: readonly string[] }>;
export type Di011QuestionText = Readonly<{ stem: string; options: readonly string[]; answer: string; explanation: Di011Explanation }>;

export type Di011Question = Readonly<{
  questionId: string;
  kind: Di011TaskKind;
  difficulty: Di011Difficulty;
  /** Category indices the question refers to, in the order they are used. */
  refs: readonly number[];
  stem: string;
  options: readonly string[];
  correctIndex: number;
  answer: string;
  explanation: Di011Explanation;
  /** Independently authored Hindi and Punjabi versions (same option order). */
  localized: Readonly<Record<"hi" | "pa", Di011QuestionText>>;
}>;

export type Di011QuestionSet = Readonly<{
  packageId: "DI-011";
  setId: string;
  seed: string;
  examProfile: Di011ExamProfile;
  stimulus: Di011Stimulus;
  /** Stimulus in every language (the top-level one is English unless localized). */
  stimuli: Readonly<Record<Di011Lang, Di011Stimulus>>;
  questions: readonly Di011Question[];
}>;
