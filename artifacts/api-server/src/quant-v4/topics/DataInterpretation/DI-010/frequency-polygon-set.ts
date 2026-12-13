import { hashSeed, seededRandom, shuffle } from "../DI-001/exact";
import { buildDi010Stimulus } from "./frequency-polygon-state";
import { buildDi010DraftsV4, type Di010Candidate, type Di010Draft } from "./task-builders-v4";
import type { Di010Difficulty, Di010ExamProfile, Di010Language, Di010Option, Di010Question, Di010QuestionSet, Di010TaskKind, Di010ValidationCheck } from "./types";

const OPTION_COUNT = 4 as const;
const QUESTIONS_PER_SET = 5 as const;

export const DI010_TASK_KINDS: readonly Di010TaskKind[] = [
  "CONSTRUCTION_PROPERTY",
  "READ_CLASS_FREQUENCY_CONTEXT",
  "MODAL_CLASS_FROM_POLYGON",
  "CLASS_INTERVAL_FROM_MARK",
  "TOTAL_FREQUENCY_FROM_POLYGON",
  "CONSECUTIVE_RANGE_TOTAL_CONTEXT",
  "FREQUENCY_DIFFERENCE_CONTEXT",
  "CLASS_SHARE_OF_TOTAL",
  "HISTOGRAM_BAR_HEIGHT_FROM_POLYGON",
  "ZERO_CLOSING_ENDPOINTS",
  "RANGE_RATIO_FROM_POLYGON",
  "GROUPED_MEAN_FROM_POLYGON",
  "MEDIAN_CLASS_FROM_POLYGON",
  "BOUNDARY_TOTAL_FROM_POLYGON",
  "AVERAGE_FREQUENCY_PER_CLASS",
];

export const DI010_DIFFICULTY_BY_TASK: Readonly<Record<Di010TaskKind, Di010Difficulty>> = {
  CONSTRUCTION_PROPERTY: "Easy",
  READ_CLASS_FREQUENCY_CONTEXT: "Easy",
  MODAL_CLASS_FROM_POLYGON: "Easy",
  CLASS_INTERVAL_FROM_MARK: "Easy",
  TOTAL_FREQUENCY_FROM_POLYGON: "Medium",
  CONSECUTIVE_RANGE_TOTAL_CONTEXT: "Medium",
  FREQUENCY_DIFFERENCE_CONTEXT: "Medium",
  CLASS_SHARE_OF_TOTAL: "Medium",
  HISTOGRAM_BAR_HEIGHT_FROM_POLYGON: "Medium",
  ZERO_CLOSING_ENDPOINTS: "Hard",
  RANGE_RATIO_FROM_POLYGON: "Hard",
  GROUPED_MEAN_FROM_POLYGON: "Hard",
  MEDIAN_CLASS_FROM_POLYGON: "Hard",
  BOUNDARY_TOTAL_FROM_POLYGON: "Medium",
  AVERAGE_FREQUENCY_PER_CLASS: "Medium",
};

function applyDifficultyPolicy(draft: Di010Draft): Di010Draft {
  return { ...draft, difficulty: DI010_DIFFICULTY_BY_TASK[draft.kind] };
}

function numericRescue(answer: string): Di010Candidate[] {
  if (/^\d+%$/.test(answer)) {
    const value = Number(answer.slice(0, -1));
    return [-10, -5, 5, 10]
      .map((shift) => value + shift)
      .filter((candidate) => candidate > 0 && candidate < 100)
      .map((candidate, index) => ({ text: `${candidate}%`, misconceptionId: `NEARBY_PERCENT_${index}`, derivation: "A nearby percentage from a small reading slip." }));
  }
  if (!/^\d+$/.test(answer)) return [];
  const value = Number(answer);
  return [-2, -1, 1, 2, 3]
    .map((shift) => value + shift * 5)
    .filter((candidate) => candidate > 0)
    .map((candidate, index) => ({ text: String(candidate), misconceptionId: `NEARBY_NUMERIC_${index}`, derivation: "A nearby result from a small reading or arithmetic slip." }));
}

const LATIN = /[A-Za-z]/u;

function learnerText(question: Di010Question) {
  const table = question.explanation.workingTable;
  return [question.stem, ...question.options, question.explanation.keyIdea, ...question.explanation.steps, ...(table?.headers ?? []), ...(table?.rows.flat() ?? [])];
}

function isNativeScript(question: Di010Question, language: Di010Language) {
  return language === "en" || learnerText(question).every((text) => !LATIN.test(text));
}

function answerInLastStep(question: Di010Question) {
  return (question.explanation.steps.at(-1) ?? "").includes(question.answer);
}

export function buildDi010Options(seed: string, answer: string, candidates: readonly Di010Candidate[]) {
  if (/\d+\.\d+/u.test(answer)) throw new Error(`DI-010 ${seed} produced a decimal answer '${answer}'.`);
  const retained: Di010Option[] = [];
  const seen = new Set<string>();
  const add = (candidate: Di010Candidate) => {
    const key = candidate.text.trim().toLowerCase();
    if (!candidate.text.trim() || /\d+\.\d+/u.test(candidate.text) || seen.has(key)) return;
    seen.add(key);
    retained.push(candidate);
  };
  add({ text: answer, misconceptionId: "CORRECT", derivation: "Exact recomputation from the DI-010 frequency-polygon state." });
  candidates.forEach(add);
  numericRescue(answer).forEach(add);
  if (retained.length < OPTION_COUNT) throw new Error(`DI-010 ${seed} constructed only ${retained.length} unique options for '${answer}'.`);
  const shuffled = shuffle(seededRandom(`${seed}:options`), retained.slice(0, OPTION_COUNT));
  const correctIndex = shuffled.findIndex((option) => option.misconceptionId === "CORRECT");
  if (correctIndex < 0) throw new Error("DI-010 lost the correct option during deterministic shuffling.");
  return { options: shuffled.map((option) => option.text), optionMetadata: shuffled, correctIndex };
}

function chooseQuestionMix(seed: string, drafts: readonly Di010Draft[]) {
  const byDifficulty = (difficulty: Di010Difficulty) => drafts.filter((draft) => draft.difficulty === difficulty);
  const easy = shuffle(seededRandom(`${seed}:mix:easy`), byDifficulty("Easy"));
  const medium = shuffle(seededRandom(`${seed}:mix:medium`), byDifficulty("Medium"));
  const hard = shuffle(seededRandom(`${seed}:mix:hard`), byDifficulty("Hard"));
  if (easy.length < 1 || medium.length < 2 || hard.length < 2) throw new Error("DI-010 cannot satisfy the 1 Easy + 2 Medium + 2 Hard set contract.");
  return shuffle(seededRandom(`${seed}:mix:order`), [easy[0]!, medium[0]!, medium[1]!, hard[0]!, hard[1]!]);
}

function hasDecimalLearnerSurface(question: Di010Question) {
  const table = question.explanation.workingTable;
  const text = [
    question.stem,
    ...question.options,
    question.answer,
    question.explanation.keyIdea,
    ...question.explanation.steps,
    ...(table?.headers ?? []),
    ...(table?.rows.flat() ?? []),
  ].join(" ");
  return /\d+\.\d+/u.test(text);
}

function validateSet(set: Omit<Di010QuestionSet, "validation">) {
  const checks: Di010ValidationCheck[] = [];
  const add = (id: string, passed: boolean, message: string) => checks.push({ id, passed, message });
  const classes = set.stimulus.classes;
  add("FREQUENCY_POLYGON_KIND", set.stimulus.kind === "FREQUENCY_POLYGON", "DI-010 must expose frequency-polygon semantics.");
  add("SEMANTIC_STIMULUS_ONLY", !("svg" in set.stimulus), "DI-010 stimulus must not embed presentation markup.");
  add("VARIABLE_CLASS_COUNT", classes.length >= 5 && classes.length <= 9, "DI-010 requires 5–9 continuous classes.");
  add("CONTIGUOUS_CLASSES", classes.every((item, index) => index === 0 || classes[index - 1]!.upper === item.lower), "Frequency-polygon source classes must be contiguous.");
  add("EQUAL_CLASS_WIDTH", classes.every((item) => item.upper - item.lower === set.stimulus.classWidth), "DI-010 currently requires equal class widths.");
  add("CLASS_MARKS_CORRECT", classes.every((item) => item.classMark === (item.lower + item.upper) / 2), "Every plotted x-value must be the class midpoint.");
  add("POSITIVE_FREQUENCIES", classes.every((item) => Number.isSafeInteger(item.frequency) && item.frequency > 0), "All source frequencies must be positive integers.");
  add("FIVE_QUESTION_MIX", set.questions.length === QUESTIONS_PER_SET, "Each DI-010 set must contain exactly five questions.");
  add("NO_REPEATED_TASK", new Set(set.questions.map((question) => question.kind)).size === set.questions.length, "A set must not repeat a task family.");
  add("KNOWN_TASKS", set.questions.every((question) => DI010_TASK_KINDS.includes(question.kind)), "Every question must belong to the DI-010 task library.");
  add("DIFFICULTY_POLICY", set.questions.every((question) => question.difficulty === DI010_DIFFICULTY_BY_TASK[question.kind]), "Every task family must use the calibrated DI-010 difficulty policy.");
  add("DIFFICULTY_MIX", set.questions.filter((question) => question.difficulty === "Easy").length === 1 && set.questions.filter((question) => question.difficulty === "Medium").length === 2 && set.questions.filter((question) => question.difficulty === "Hard").length === 2, "Each set must contain 1 Easy, 2 Medium and 2 Hard questions.");
  add("FOUR_UNIQUE_OPTIONS", set.questions.every((question) => question.options.length === 4 && new Set(question.options).size === 4), "Every question must expose four unique options.");
  add("ANSWER_INDEX_VALID", set.questions.every((question) => question.options[question.correctIndex] === question.answer), "Correct-index metadata must point to the exact answer.");
  add("NO_DECIMAL_LEARNER_SURFACE", set.questions.every((question) => !hasDecimalLearnerSurface(question)), "DI-010 learner-facing questions, options and explanations must contain no decimal values.");
  add("MISCONCEPTION_OWNED_DISTRACTORS", set.questions.every((question) => question.optionMetadata.filter((option) => option.misconceptionId !== "CORRECT").every((option) => option.misconceptionId.length > 3 && option.derivation.length > 12)), "Every distractor must carry misconception ownership.");
  add("EXPLANATION_PRESENT", set.questions.every((question) => question.explanation.keyIdea.length > 15 && question.explanation.steps.length >= 1), "Every question needs a beginner-readable explanation.");
  add("NATIVE_SCRIPT", set.questions.every((question) => isNativeScript(question, set.language)), "Hindi and Punjabi questions must contain no Latin letters.");
  add("ANSWER_IN_LAST_STEP", set.questions.every(answerInLastStep), "The last explanation step must state the answer.");
  add("QUESTION_STEMS", set.questions.every((question) => question.stem.trim().endsWith("?")), "Every stem must be a question ending in a question mark.");
  add("REVIEW_ONLY", !set.traceability.questionStudioDiscoverable && set.traceability.questionBankStatus === "NOT_STORED" && !set.traceability.questionBankWritable && set.traceability.testEligibility === "INELIGIBLE" && !set.traceability.testEligible && !set.traceability.mockTestEligible && !set.traceability.publiclyPublishable && !set.traceability.automaticStudentPublication && !set.traceability.productionReleaseAuthorized, "DI-010 P2 must remain fully review-only.");
  return { valid: checks.every((check) => check.passed), checks } as const;
}

export function generateDi010FrequencyPolygonSet(input: { seed: string; examProfile: Di010ExamProfile; language?: Di010Language }): Di010QuestionSet {
  const seed = input.seed.trim();
  if (!seed) throw new Error("DI-010 requires a non-empty deterministic seed.");
  const language = input.language ?? "en";
  const tier = input.examProfile === "SSC_CGL_TIER_II" ? "TIER_II" : "TIER_I";
  const stimulus = buildDi010Stimulus(seed, input.examProfile, language);
  const drafts = buildDi010DraftsV4(seed, stimulus, tier).map(applyDifficultyPolicy);
  const selected = chooseQuestionMix(seed, drafts);
  const setId = `DI-010-${input.examProfile}-${hashSeed(`${seed}:${input.examProfile}`).toString(16).padStart(8, "0")}`;
  const questions: Di010Question[] = selected.map((draft, index) => {
    const built = buildDi010Options(`${seed}:${input.examProfile}:${draft.kind}:${index}`, draft.answer, draft.candidates);
    return { questionId: `${setId}-Q${index + 1}-${draft.kind}`, setId, kind: draft.kind, difficulty: draft.difficulty, stem: draft.stem, options: built.options, optionMetadata: built.optionMetadata, correctIndex: built.correctIndex, answer: draft.answer, explanation: draft.explanation, evidence: draft.evidence };
  });
  const base = {
    packageId: "DI-010" as const,
    setId,
    seed,
    language,
    examProfile: input.examProfile,
    optionCount: OPTION_COUNT,
    setDifficulty: "FREQUENCY_POLYGON_MIXED" as const,
    stimulus,
    questions,
    traceability: {
      packageId: "DI-010" as const,
      representation: "FREQUENCY_POLYGON" as const,
      histogramSibling: "DI-009" as const,
      statisticsSibling: "STAT-003" as const,
      presentationAuthority: "DATA_INTERPRETATION_SHARED_VISUALS" as const,
      questionLogicVersion: "DI-010-QUESTION-LOGIC-V4" as const,
      setContractVersion: "DI-010-SET-CONTRACT-P2" as const,
      arithmeticAuthority: "EXACT_WHOLE_NUMBER_ANSWERS" as const,
      reviewStatus: "UNREVIEWED" as const,
      questionStudioDiscoverable: false as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
    },
  };
  const validation = validateSet(base);
  if (!validation.valid) throw new Error(`DI-010 P2 validation failed: ${validation.checks.filter((check) => !check.passed).map((check) => check.id).join(", ")}`);
  return { ...base, validation };
}
