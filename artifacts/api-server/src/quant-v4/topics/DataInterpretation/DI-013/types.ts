export type Di013ExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";
export type Di013Difficulty = "Easy" | "Medium" | "Hard";
export type Di013Language = "en" | "hi" | "pa";
export type Di013TaskKind =
  | "DIRECT_VALUE"
  | "SAME_CATEGORY_DIFFERENCE"
  | "SERIES_MAXIMUM"
  | "SAME_CATEGORY_TOTAL"
  | "WITHIN_SERIES_RATIO"
  | "CROSS_SERIES_RATIO"
  | "PERCENT_CHANGE"
  | "SUBSET_AVERAGE"
  | "COUNT_INCREASED"
  | "PERCENT_MORE_THAN"
  | "SERIES_TOTAL_DIFFERENCE"
  | "TOTAL_SERIES_RATIO"
  | "GROUP_RATIO"
  | "SHARE_OF_TOTAL"
  | "TOTAL_PERCENT_CHANGE";

export type Di013Point = Readonly<{ category:string; seriesA:number; seriesB:number }>;
export type Di013Stimulus = Readonly<{
  kind:"RADAR";
  contextId:string;
  language:Di013Language;
  title:string;
  instruction:string;
  seriesALabel:string;
  seriesBLabel:string;
  unit:string;
  /** Gap between two neighbouring rings; every plotted point lies on a labelled ring. */
  step:number;
  points:readonly Di013Point[];
  radialTicks:readonly number[];
}>;
export type Di013Question = Readonly<{
  questionId:string;
  kind:Di013TaskKind;
  difficulty:Di013Difficulty;
  stem:string;
  options:readonly string[];
  correctIndex:number;
  answer:string;
  explanation:Readonly<{keyIdea:string;steps:readonly string[]}>;
  /** Language-free description of the chart figures the question rests on. */
  evidence:Readonly<{categories:readonly number[];series:readonly ("A"|"B")[];values:readonly number[]}>;
}>;
export type Di013Set = Readonly<{
  packageId:"DI-013";
  seed:string;
  language:Di013Language;
  examProfile:Di013ExamProfile;
  generationAttempt:number;
  stimulus:Di013Stimulus;
  questions:readonly Di013Question[];
}>;
