// Question Studio entry for the exam-standard Syllogism generator (exam-v2).
import type {
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
} from "../../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../../../../question-studio/standard-lifecycle";
import {
  buildSylQuestion,
  hash,
  printSyl,
  SYL_EXAM_CP_IDS,
  SYL_EXAM_CP_TITLES,
  SYL_EXAM_QL_IDS,
  SYL_EXAM_QLS,
  type Difficulty,
  type Profile,
  type QlId,
} from "./syl-forms";
import type { Lang } from "./syl-text";

export { buildSylQuestion, printSyl, SYL_EXAM_CP_IDS, SYL_EXAM_CP_TITLES, SYL_EXAM_QL_IDS, SYL_EXAM_QLS };
export type { Difficulty as SylExamDifficulty, Profile as SylExamProfile, QlId as SylExamQlId };

export const SYL_EXAM_V2_AUTHORITY = "SYL_001_EXAM_STANDARD_V2";
/** Papers that set a definite conclusion question first: the default broad batch opens with these. */
export const SYL_EXAM_CANONICAL_QLS: readonly QlId[] = ["SYL-QL-001", "SYL-QL-003", "SYL-QL-004", "SYL-QL-008"];
const BROAD_ORDER: readonly QlId[] = [
  ...SYL_EXAM_CANONICAL_QLS,
  ...SYL_EXAM_QL_IDS.filter((q) => !SYL_EXAM_CANONICAL_QLS.includes(q)),
];
const CYCLE: readonly Difficulty[] = ["Easy", "Medium", "Hard"];

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function sylProfileOf(...values: readonly unknown[]): Profile | undefined {
  for (const value of values) {
    const s = text(value).toLowerCase();
    if (!s) continue;
    if (/bank|ibps|sbi|rbi|\bpo\b|clerk|2x5|3x5|4x5|five/u.test(s)) return "BANKING";
    if (/ssc|cgl|chsl|cpo|mts|railway|rrb|ntpc|punjab|psssb|ppsc|police|2x4|four/u.test(s)) return "SSC";
  }
  return undefined;
}

function language(value: QuestionStudioGenerationRequest["language"]): Lang {
  const l = value ?? "en";
  if (l === "en" || l === "hi" || l === "pa") return l;
  throw new Error("SYL-001 supports English, Hindi and Punjabi.");
}

function difficulty(value: unknown): Difficulty | undefined {
  const d = text(value).toLowerCase();
  if (!d || d === "mixed") return undefined;
  if (d === "easy") return "Easy";
  if (d === "medium" || d === "moderate") return "Medium";
  if (d === "hard") return "Hard";
  throw new Error("SYL-001 difficulty must be Easy, Medium, Hard or Mixed.");
}

function count(value: number | undefined): number {
  if (value == null) return 5;
  if (!Number.isInteger(value) || value < 1 || value > 25) throw new Error("SYL-001 review batches require count between 1 and 25.");
  return value;
}

export function sylExplicitQl(request: QuestionStudioGenerationRequest): QlId | undefined {
  for (const raw of [request.questionLanguageId, request.patternId]) {
    const v = text(raw).toUpperCase();
    if (!v) continue;
    if ((SYL_EXAM_QL_IDS as readonly string[]).includes(v)) return v as QlId;
    if (v.startsWith("SYL-QL-")) throw new Error("Unknown SYL-001 QL: " + v);
  }
  return undefined;
}

export function sylExplicitCp(request: QuestionStudioGenerationRequest): string | undefined {
  for (const raw of [request.canonicalProblemId, request.patternId]) {
    const v = text(raw).toUpperCase();
    if (!v || v === "SYL-001") continue;
    if (SYL_EXAM_CP_IDS.includes(v)) return v;
    if (v.startsWith("SYL-CP-")) throw new Error("Unknown SYL-001 checkpoint: " + v);
  }
  return undefined;
}

export const sylQlsOfCp = (cp: string): QlId[] => SYL_EXAM_QL_IDS.filter((q) => SYL_EXAM_QLS[q]!.cp === cp);

export async function generateSylExamV2Batch(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
  if (request.runtimeMode && request.runtimeMode !== "review-only") throw new Error("SYL-001 only supports review-only runtime.");
  const lang = language(request.language);
  const wanted = difficulty(request.difficulty);
  const n = count(request.count);
  const ql = sylExplicitQl(request);
  const cp = ql ? undefined : sylExplicitCp(request);
  const pool = ql ? [ql] : cp ? sylQlsOfCp(cp) : [...BROAD_ORDER];
  const seed = text(request.seed) || "syl001-exam-v2";
  const start = ql || cp ? hash(seed + ":start") % pool.length : 0;
  const profileWanted = sylProfileOf(request.examProfile, request.exam);
  const questions: Record<string, unknown>[] = [];

  for (let index = 0; index < n; index++) {
    const qlId = pool[(start + index) % pool.length]!;
    const spec = SYL_EXAM_QLS[qlId]!;
    const d = wanted ?? CYCLE[(hash(seed) + index) % CYCLE.length]!;
    const itemSeed = `${seed}:${index}`;
    const built = buildSylQuestion(qlId, d, profileWanted, itemSeed);
    const printed = printSyl(built, lang);
    const canonicalItemId = `SYL-V2-${qlId.slice(-3)}-${hash(`${itemSeed}|${qlId}|${d}|${built.profile}`).toString(36)}`;
    const id = `${canonicalItemId}-${lang}`;
    const answer = printed.options[built.correct]!;
    questions.push({
      ...lifecycle,
      id,
      questionId: id,
      canonicalItemId,
      packageId: "SYL-001",
      patternId: qlId,
      qlId,
      cpId: spec.cp,
      checkpointId: spec.cp,
      checkpointTitle: SYL_EXAM_CP_TITLES[spec.cp],
      canonicalProblemId: spec.cp,
      questionLanguageId: qlId,
      questionLanguageTitle: spec.title,
      subject: "Reasoning",
      topic: "Syllogism",
      subtopic: "Syllogism",
      language: lang,
      locale: lang,
      examProfile: built.profile,
      format: built.form,
      runtimeMode: "review-only",
      reviewOnly: true,
      readOnly: true,
      text: printed.stem,
      stem: printed.stem,
      options: printed.options,
      correct: built.correct,
      correctIndex: built.correct,
      answer,
      explanation: printed.explanation,
      explanationSteps: printed.explanationSteps,
      difficulty: d,
      difficultyBand: d,
      difficultyLabel: d,
      generationSeed: itemSeed,
      integrationAuthority: SYL_EXAM_V2_AUTHORITY,
      registrationStatus: "REGISTERED_REVIEW_ONLY",
      diagramSvg: undefined,
      diagramCaption: undefined,
      questionBankWritable: false,
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
    });
  }

  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: "SYL-001",
      runtimeMode: "review-only",
      integrationAuthority: SYL_EXAM_V2_AUTHORITY,
      language: lang,
      requestedDifficulty: wanted ?? "Mixed",
      examProfile: profileWanted ?? "PER_QUESTION_TYPE",
      seed,
      count: n,
      permanentQlIds: [...SYL_EXAM_QL_IDS],
      canonicalLegacyMockQlIds: [...SYL_EXAM_CANONICAL_QLS],
      sourceWeightingStatus: "NOT_FROZEN",
      productionDifficultyCalibrationStatus: "NOT_FROZEN",
    },
  };
}
