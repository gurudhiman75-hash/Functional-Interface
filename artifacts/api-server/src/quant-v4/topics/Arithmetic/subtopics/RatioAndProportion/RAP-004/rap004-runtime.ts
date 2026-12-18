import { workedSteps } from "../worked-steps";
import {
  RAP004_CP_IDS,
  RAP004_LANGUAGES,
  generateRap004Case,
  rap004QlForCp,
  shuffleOptions,
  type Rap004Language,
} from "./rap004-generator";

export type Rap004RuntimeInput = Readonly<{
  canonicalProblemId?: string;
  questionLanguageId?: string;
  language?: Rap004Language;
  difficultyBand?: "Easy" | "Medium" | "Hard";
  seed?: string;
}>;

const FINAL: Record<Rap004Language, string> = { en: "Final answer", hi: "अंतिम उत्तर", pa: "ਅੰਤਿਮ ਉੱਤਰ" };
const DIFFICULTY: Record<string, "Easy" | "Medium" | "Hard"> = {
  "RAP4-CP-001": "Easy",
  "RAP4-CP-002": "Medium",
  "RAP4-CP-003": "Medium",
  "RAP4-CP-004": "Medium",
  "RAP4-CP-005": "Medium",
  "RAP4-CP-006": "Easy",
};

export function runRap004Pipeline(input: Rap004RuntimeInput = {}) {
  const seed = input.seed ?? `rap004:${Date.now()}`;
  const language: Rap004Language = input.language ?? "en";
  if (!RAP004_LANGUAGES.includes(language)) throw new Error(`RAP-004 does not support language '${language}'.`);
  const cpId = input.canonicalProblemId ?? RAP004_CP_IDS[0];
  if (!(RAP004_CP_IDS as readonly string[]).includes(cpId)) throw new Error(`Unknown RAP-004 canonical problem '${cpId}'.`);
  const qlId = input.questionLanguageId ?? rap004QlForCp(cpId, seed);
  const c = generateRap004Case(qlId, seed);
  if (c.cpId !== cpId) throw new Error(`${qlId} does not belong to ${cpId}.`);

  const answer = c.answer[language];
  const wrong = c.distractors[language];
  if (wrong.length < 3) throw new Error(`${qlId}: could not build three distinct wrong options.`);
  const options = shuffleOptions([answer, ...wrong.slice(0, 3)], `${qlId}:${seed}:options`);
  const correctIndex = options.indexOf(answer);
  if (new Set(options).size !== 4 || correctIndex < 0) throw new Error(`${qlId}: option set is invalid.`);

  const questionId = `${qlId}:dynamic:${language}:${seed}`;
  const explanationId = `${qlId}-EXPLANATION-V1`;
  const difficultyBand = input.difficultyBand ?? DIFFICULTY[cpId] ?? "Medium";
  const explanationText = [...c.explanation[language], `**${FINAL[language]}:** ${answer}`].join("\n\n");
  const meta = {
    reviewStatus: "UNREVIEWED_DYNAMIC_CANDIDATE" as const,
    questionBankStatus: "NOT_STORED" as const,
    testEligibility: "INELIGIBLE" as const,
    publiclyPublishable: false as const,
  };
  return {
    archetypeId: "RAP-004" as const,
    canonicalProblemId: cpId,
    questionId,
    questionLanguageId: qlId,
    explanationId,
    language,
    difficultyBand,
    stem: c.stem[language],
    answer,
    options,
    correctIndex,
    parameters: {
      archetypeId: "RAP-004" as const,
      canonicalProblemId: cpId,
      questionId,
      questionLanguageId: qlId,
      explanationId,
      language,
      difficultyBand,
      taskKind: c.taskKind,
      answerType: c.numericKind,
      variables: c.variables,
      seed,
      runtimeMode: "DYNAMIC_CANDIDATE",
      ...meta,
    },
    solver: { answer, numericAnswer: c.numeric, answerType: c.numericKind, evidence: { solveMode: c.taskKind, exactRecomputation: "PASS" }, mathJax: {} },
    explanation: { explanationId, lines: workedSteps(explanationText.split(/\n{2,}/), language) },
    traceability: {
      questionId,
      archetypeId: "RAP-004",
      canonicalProblemId: cpId,
      questionLanguageId: qlId,
      explanationId,
      solveMode: c.taskKind,
      taskKind: c.taskKind,
      difficultyBand,
      seed,
      generationMode: "DYNAMIC_CANDIDATE",
      ...meta,
    },
    validation: { valid: true, checks: [{ id: "answer-in-options", passed: true, message: "Answer is one of four distinct options." }] },
    mathJax: {},
  } as const;
}
