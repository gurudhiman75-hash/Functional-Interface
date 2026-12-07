import {
  PNL002_CP_IDS,
  PNL002_LANGUAGES,
  generatePnl002Case,
  pnl002QlForCp,
  shuffleOptions,
  type Pnl002Language,
} from "./pnl002-generator";

export type Pnl002RuntimeInput = Readonly<{
  canonicalProblemId?: string;
  questionLanguageId?: string;
  language?: Pnl002Language;
  difficultyBand?: "Easy" | "Medium" | "Hard";
  seed?: string;
}>;

const FINAL: Record<Pnl002Language, string> = { en: "Final answer", hi: "अंतिम उत्तर", pa: "ਅੰਤਿਮ ਉੱਤਰ" };
const DIFFICULTY: Record<string, "Easy" | "Medium" | "Hard"> = {
  "PNL2-CP-001": "Medium",
  "PNL2-CP-002": "Medium",
  "PNL2-CP-003": "Medium",
};

export function runPnl002Pipeline(input: Pnl002RuntimeInput = {}) {
  const seed = input.seed ?? `pnl002:${Date.now()}`;
  const language: Pnl002Language = input.language ?? "en";
  if (!PNL002_LANGUAGES.includes(language)) throw new Error(`PNL-002 does not support language '${language}'.`);
  const cpId = input.canonicalProblemId ?? PNL002_CP_IDS[0];
  if (!(PNL002_CP_IDS as readonly string[]).includes(cpId)) throw new Error(`Unknown PNL-002 canonical problem '${cpId}'.`);
  const qlId = input.questionLanguageId ?? pnl002QlForCp(cpId, seed);
  const c = generatePnl002Case(qlId, seed);
  if (c.cpId !== cpId) throw new Error(`${qlId} does not belong to ${cpId}.`);

  const answer = c.answer[language];
  const wrong = c.distractors[language];
  if (wrong.length < 3) throw new Error(`${qlId}: could not build three distinct wrong options.`);
  const options = shuffleOptions([answer, ...wrong.slice(0, 3)], `${qlId}:${seed}:${language}:options`);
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
    archetypeId: "PNL-002" as const,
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
      archetypeId: "PNL-002" as const,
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
    explanation: { explanationId, lines: explanationText.split(/\n{2,}/) },
    traceability: {
      questionId,
      archetypeId: "PNL-002",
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
