import {
  generateLogicPuzzleQuestionStudioBatchV8,
  isLogicPuzzleQuestionStudioRequestV8,
  listLogicPuzzleQuestionStudioPackagesV8,
} from "./question-studio-v8.ts";
import type { LogicPuzzleQuestionStudioRequest } from "./question-studio-v2.ts";
import { generateLpCaselet, isLpFamilyId, LP_FAMILIES, type LpFamilyId } from "../../../shared/linear-puzzle-v2/lp-families";

// V9 routes the arrangement families of the chapter (LP-002 multi-attribute
// days, LP-003 box stacks, LP-008 month and date, LP-009 months or birth
// years, LP-010 day and time slots, LP-011 boxes with colours) to the shared
// exam-grade puzzle builder. Each caselet keeps its four permanent QLs in
// order; every caselet is re-solved from its printed English by
// shared/linear-puzzle-v2/linear-puzzle-v2-exam-standard.test.ts. All other
// packages are served by V8 as before.

export const LP_QUESTION_STUDIO_V9 = Object.freeze({
  authorityId: "LP_QUESTION_STUDIO_V9" as const,
  parentAuthorityId: "LP_QUESTION_STUDIO_V8" as const,
  examStandardAuthorityId: "LP_EXAM_STANDARD_CASELETS_20261213_V1" as const,
  examStandardPackages: Object.keys(LP_FAMILIES) as readonly LpFamilyId[],
  permanentQlRange: "LP-QL-001..LP-QL-047" as const,
  runtimeMode: "REVIEW_ONLY" as const,
  questionBankWritable: false as const,
  testEligible: false as const,
  publiclyPublishable: false as const,
});

type Language = "en" | "hi" | "pa";
type Difficulty = "Easy" | "Medium" | "Hard";

function normalize(value: unknown): string {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function familyFromNumber(n: number): LpFamilyId | null {
  const id = `LP-${String(n).padStart(3, "0")}`;
  return isLpFamilyId(id) ? id : null;
}

/** The exam-standard family a request asks for, or null for every other request. */
export function examFamilyForRequest(request: LogicPuzzleQuestionStudioRequest): LpFamilyId | null {
  const packageToken = normalize(request.packageId ?? request.archetypeId);
  const explicit = packageToken.match(/^lp (\d{1,3})$/u);
  if (explicit) return familyFromNumber(Number(explicit[1]));
  if (packageToken) return null;
  const selector = normalize(request.cpId ?? request.canonicalProblemId ?? request.patternId);
  const cp = selector.match(/^lp cp (\d{1,3})$/u);
  if (cp) return familyFromNumber(Number(cp[1]));
  const ql = selector.match(/^lp ql (\d{1,3})$/u);
  if (ql) {
    const n = Number(ql[1]);
    return familyFromNumber(n >= 41 && n <= 44 ? 11 : Math.ceil(n / 4));
  }
  return null;
}

function normalizeLanguage(value: unknown): Language {
  const language = normalize(value || "en");
  if (language === "en" || language === "english") return "en";
  if (language === "hi" || language === "hindi") return "hi";
  if (language === "pa" || language === "punjabi" || language === "panjabi") return "pa";
  throw new Error(`Unsupported Logic Puzzle language: ${String(value)}`);
}

function normalizeDifficulty(value: unknown): Difficulty | null {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text || text === "mixed" || text === "all") return null;
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  throw new Error(`Unsupported Logic Puzzle difficulty: ${String(value)}`);
}

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function basePackage(packageId: LpFamilyId): any {
  const pkg = (listLogicPuzzleQuestionStudioPackagesV8() as any[]).find((entry) => (entry.packageId ?? entry.id) === packageId);
  if (!pkg) throw new Error(`${packageId} is not listed in Question Studio.`);
  return pkg;
}

export function isLogicPuzzleQuestionStudioRequestV9(request: LogicPuzzleQuestionStudioRequest): boolean {
  return examFamilyForRequest(request) !== null || isLogicPuzzleQuestionStudioRequestV8(request);
}

export function listLogicPuzzleQuestionStudioPackagesV9() {
  return listLogicPuzzleQuestionStudioPackagesV8().map((pkg: any) => {
    const id = pkg.packageId ?? pkg.id;
    if (!isLpFamilyId(id)) return pkg;
    return {
      ...pkg,
      supportedLanguages: ["en", "hi", "pa"],
      supportedDifficulties: ["Easy", "Medium", "Hard"],
      generatorAuthorityId: LP_QUESTION_STUDIO_V9.examStandardAuthorityId,
      questionsPerCaselet: 4,
      questionStudioLanguageActivation: "ACTIVE_REVIEW_ONLY",
    };
  });
}

async function generateExamFamilyBatch(packageId: LpFamilyId, request: LogicPuzzleQuestionStudioRequest) {
  const pkg = basePackage(packageId);
  const checkpointId: string = pkg.cpIds[0];
  const qlIds = LP_FAMILIES[packageId].qlIds;
  const language = normalizeLanguage(request.language);
  const requested = normalizeDifficulty(request.difficulty);
  const count = Math.min(12, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const seed = String(request.seed || `question-studio:${packageId}`);
  const order: Difficulty[] = ["Easy", "Medium", "Hard"];
  const start = hash(`${seed}:difficulty`) % order.length;

  const questions = Array.from({ length: count }, (_, caseletIndex) => {
    const difficulty = requested ?? order[(start + caseletIndex) % order.length]!;
    const caseletSeed = `${seed}:${packageId}:${caseletIndex}:${difficulty}`;
    const { caselet, layout } = generateLpCaselet(packageId, difficulty, caseletSeed);
    const caseletId = `${packageId}:${layout}:${hash(caseletSeed)}`;
    const puz = caselet.puzzle;
    const assignment = Object.fromEntries([...puz.solution].filter(([id]) => !id.startsWith("V")).map(([id, p]) => [puz.labels.get(id)!.en, p]));
    return caselet.questions.map((q, childIndex) => {
      const qlId = qlIds[childIndex]!;
      const options = q.options.map((o) => o[language]);
      const explanation = q.explanation[language];
      return {
        text: q.text[language],
        options,
        correct: q.correctIndex,
        correctIndex: q.correctIndex,
        answer: options[q.correctIndex]!,
        explanation,
        packageExplanation: { lines: explanation.split("\n\n"), answerLine: q.answerLine[language] },
        difficulty,
        difficultyLabel: difficulty,
        patternId: qlId,
        section: "Reasoning",
        topic: "Puzzles",
        subtopic: "Logic Puzzles",
        generationBackend: "reasoning-v1",
        packageId,
        canonicalProblemId: qlId,
        questionLanguageId: `${qlId}-${language.toUpperCase()}`,
        questionId: `${caseletId}:${qlId}`,
        language,
        seed,
        questionIndex: caseletIndex * 4 + childIndex,
        questionCount: count * 4,
        ...(requested ? { requestedDifficulty: requested } : {}),
        runtimeMode: "REVIEW_ONLY",
        reviewStatus: "REVIEW_ONLY",
        questionBankStatus: "NOT_STORED",
        questionBankWritable: false,
        testEligibility: "INELIGIBLE",
        testEligible: false,
        mockTestEligible: false,
        publiclyPublishable: false,
        traceability: { checkpointId, qlId, caseletId, sourceStatus: LP_QUESTION_STUDIO_V9.examStandardAuthorityId },
        metadata: { packageId, checkpointId, qlId, caseletId, language, layout, questionKind: q.kind, localizationAuthorityId: LP_QUESTION_STUDIO_V9.examStandardAuthorityId },
        logic: { layout, conditions: caselet.conditions.map((c) => c.en), assignment },
      };
    });
  }).flat();

  return {
    generationContext: {
      generationDomain: "reasoning-v1",
      packageId,
      chapterId: "REAS-PUZ",
      seed,
      runtimeMode: "REVIEW_ONLY",
      lifecycleStatus: "REVIEW_ONLY",
      permanentQlCount: qlIds.length,
      permanentQlIds: [...qlIds],
      permanentQlAllocationStatus: "ALLOCATED",
      generatorAuthorityId: LP_QUESTION_STUDIO_V9.examStandardAuthorityId,
      questionStudioLanguageActivation: "ACTIVE_REVIEW_ONLY",
      questionBankStatus: "NOT_STORED",
      questionBankWritable: false,
      testEligibility: "INELIGIBLE",
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
      language,
      checkpointId,
      requestedDifficulty: requested ?? "Mixed",
      selectedCaseletCount: count,
    },
    questionPackages: questions,
    questions,
  };
}

export async function generateLogicPuzzleQuestionStudioBatchV9(request: LogicPuzzleQuestionStudioRequest = {}) {
  const family = examFamilyForRequest(request);
  if (!family) return generateLogicPuzzleQuestionStudioBatchV8(request);
  return generateExamFamilyBatch(family, request);
}
