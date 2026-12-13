// One entry point for every Calendar (CAL-001) question at exam standard (exam-v2).
// Every question type offers Easy, Medium and Hard; SSC requests get 4 options and
// banking requests get 5. A question id fixes the whole question in every language.
import type { QuestionStudioGenerationRequest } from "../../../../../question-studio/engine-types.ts";
import { hash, LOCALE, rng, type Difficulty, type L } from "./cal2-core.ts";
import { answerLine } from "./cal2-lines.ts";
import { arrange, showValue, type Builder, type Plan, type V } from "./cal2-plan.ts";
import * as A from "./cal2-items-a.ts";
import * as B from "./cal2-items-b.ts";
import * as C from "./cal2-items-c.ts";

export const CAL_001_EXAM_V2_VERSION = "CAL_001_EXAM_V2_20261213" as const;
export const CAL_001_EXAM_V2_PACKAGE_ID = "CAL-001" as const;

const BUILDERS = {
  "CAL-QL-001": A.ql001,
  "CAL-QL-002": A.ql002,
  "CAL-QL-003": A.ql003,
  "CAL-QL-004": A.ql004,
  "CAL-QL-005": A.ql005,
  "CAL-QL-006": A.ql006,
  "CAL-QL-007": A.ql007,
  "CAL-QL-008": A.ql008,
  "CAL-QL-009": A.ql009,
  "CAL-QL-010": A.ql010,
  "CAL-QL-011": A.ql011,
  "CAL-QL-012": A.ql012,
  "CAL-QL-013": A.ql013,
  "CAL-QL-014": A.ql014,
  "CAL-QL-015": A.ql015,
  "CAL-QL-016": A.ql016,
  "CAL-QL-017": B.ql017,
  "CAL-QL-018": B.ql018,
  "CAL-QL-019": B.ql019,
  "CAL-QL-020": B.ql020,
  "CAL-QL-021": B.ql021,
  "CAL-QL-022": B.ql022,
  "CAL-QL-023": B.ql023,
  "CAL-QL-024": B.ql024,
  "CAL-QL-025": B.ql025,
  "CAL-QL-026": B.ql026,
  "CAL-QL-027": B.ql027,
  "CAL-QL-028": B.ql028,
  "CAL-QL-029": B.ql029,
  "CAL-QL-030": B.ql030,
  "CAL-QL-031": B.ql031,
  "CAL-QL-032": B.ql032,
  "CAL-QL-033": B.ql033,
  "CAL-QL-034": B.ql034,
  "CAL-QL-035": B.ql035,
  "CAL-QL-036": B.ql036,
  "CAL-QL-037": C.ql037,
  "CAL-QL-038": C.ql038,
  "CAL-QL-039": C.ql039,
  "CAL-QL-040": C.ql040,
  "CAL-QL-041": C.ql041,
} as const satisfies Record<string, Builder>;

export type Cal001ExamQlId = keyof typeof BUILDERS;
export const CAL_001_EXAM_QL_IDS = Object.keys(BUILDERS) as Cal001ExamQlId[];
export const CAL_001_EXAM_DIFFICULTIES: readonly Difficulty[] = ["Easy", "Medium", "Hard"];

/** The checkpoint (CP) each question type belongs to. */
export const CAL_001_EXAM_CP_OF: Record<Cal001ExamQlId, string> = {
  "CAL-QL-001": "CAL-CP-001", "CAL-QL-002": "CAL-CP-001", "CAL-QL-037": "CAL-CP-001",
  "CAL-QL-003": "CAL-CP-002", "CAL-QL-004": "CAL-CP-002", "CAL-QL-005": "CAL-CP-002", "CAL-QL-038": "CAL-CP-002",
  "CAL-QL-006": "CAL-CP-003", "CAL-QL-007": "CAL-CP-003", "CAL-QL-008": "CAL-CP-003", "CAL-QL-009": "CAL-CP-003",
  "CAL-QL-010": "CAL-CP-004", "CAL-QL-011": "CAL-CP-004", "CAL-QL-012": "CAL-CP-004",
  "CAL-QL-013": "CAL-CP-005", "CAL-QL-014": "CAL-CP-005", "CAL-QL-015": "CAL-CP-005", "CAL-QL-016": "CAL-CP-005",
  "CAL-QL-017": "CAL-CP-006", "CAL-QL-018": "CAL-CP-006", "CAL-QL-019": "CAL-CP-006", "CAL-QL-020": "CAL-CP-006",
  "CAL-QL-021": "CAL-CP-007", "CAL-QL-022": "CAL-CP-007", "CAL-QL-023": "CAL-CP-007", "CAL-QL-040": "CAL-CP-007",
  "CAL-QL-024": "CAL-CP-008", "CAL-QL-025": "CAL-CP-008", "CAL-QL-026": "CAL-CP-008", "CAL-QL-027": "CAL-CP-008", "CAL-QL-039": "CAL-CP-008",
  "CAL-QL-028": "CAL-CP-009", "CAL-QL-029": "CAL-CP-009", "CAL-QL-030": "CAL-CP-009", "CAL-QL-041": "CAL-CP-009",
  "CAL-QL-031": "CAL-CP-010", "CAL-QL-032": "CAL-CP-010", "CAL-QL-033": "CAL-CP-010", "CAL-QL-034": "CAL-CP-010", "CAL-QL-035": "CAL-CP-010", "CAL-QL-036": "CAL-CP-010",
};

const LANGS: readonly L[] = ["en", "hi", "pa"];
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const letter = (i: number) => String.fromCharCode(65 + i);

/** Banking papers (IBPS, SBI, RBI, RRB PO/Clerk) use five options; SSC and others use four. */
export function cal001OptionCount(r: Pick<QuestionStudioGenerationRequest, "exam" | "examProfile">): 4 | 5 {
  const s = `${text(r.exam)} ${text(r.examProfile)}`.toLowerCase();
  return /bank|ibps|sbi|rbi|rrb[\s-]*(po|clerk|officer|scale)/u.test(s) ? 5 : 4;
}

/** The question type a request names, if any. */
export function cal001RequestedQl(r: QuestionStudioGenerationRequest): Cal001ExamQlId | undefined {
  for (const v of [r.canonicalProblemId, r.questionLanguageId, r.patternId]) {
    const s = text(v).toUpperCase();
    if (s in BUILDERS) return s as Cal001ExamQlId;
  }
  return undefined;
}

export type Cal001ExamQuestion = {
  qlId: Cal001ExamQlId;
  difficulty: Difficulty;
  optionCount: 4 | 5;
  seed: number;
  language: L;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  answerText: string;
  englishStem: string;
  facts: Record<string, unknown>;
  plan: Plan;
  values: V[];
};

/** Builds one question. The same (qlId, difficulty, optionCount, seed) gives the same question in every language. */
export function buildCal001ExamQuestion(qlId: Cal001ExamQlId, difficulty: Difficulty, optionCount: 4 | 5, seed: number, language: L): Cal001ExamQuestion {
  const R = rng(`calx2:${qlId}:${difficulty}:${seed}`);
  const plan = BUILDERS[qlId](R, difficulty);
  const values = arrange(plan, optionCount, R);
  const options = values.map((v) => showValue(plan, language, v));
  const correctIndex = values.indexOf(plan.answer);
  const answerText = `(${letter(correctIndex)}) ${options[correctIndex]}`;
  const lines = [...plan.explain(language, values), answerLine(language, answerText)];
  return {
    qlId,
    difficulty,
    optionCount,
    seed,
    language,
    stem: plan.stem(language).trim(),
    options,
    correctIndex,
    explanation: lines.join("\n\n"),
    answerText,
    englishStem: plan.stem("en").trim(),
    facts: plan.facts,
    plan,
    values,
  };
}

export const cal001ExamQuestionId = (q: Pick<Cal001ExamQuestion, "qlId" | "difficulty" | "optionCount" | "seed">) =>
  `CALX2:${q.qlId}:${q.difficulty}:${q.optionCount}:${q.seed}`;

export const isCal001ExamQuestionId = (id: string) => /^CALX2:CAL-QL-\d{3}:(Easy|Medium|Hard):[45]:\d+$/.test(id);

/** Rebuilds a question from its id in another language (native localisation). */
export function replayCal001ExamQuestion(questionId: string, language: L) {
  const m = /^CALX2:(CAL-QL-\d{3}):(Easy|Medium|Hard):([45]):(\d+)$/.exec(questionId);
  if (!m || !(m[1]! in BUILDERS)) throw new Error("CAL-001 exam-v2 replay identity mismatch");
  const q = buildCal001ExamQuestion(m[1] as Cal001ExamQlId, m[2] as Difficulty, Number(m[3]) as 4 | 5, Number(m[4]), language);
  return { stem: q.stem, explanation: q.explanation, options: q.options, correctIndex: q.correctIndex };
}

function toPreview(q: Cal001ExamQuestion, batchSeed: string) {
  const questionId = cal001ExamQuestionId(q);
  const answer = q.options[q.correctIndex]!;
  const cpId = CAL_001_EXAM_CP_OF[q.qlId];
  return {
    id: questionId,
    questionId,
    text: q.stem,
    stem: q.stem,
    options: q.options,
    optionLabels: q.options.map((_, i) => letter(i)),
    correct: q.correctIndex,
    correctIndex: q.correctIndex,
    answer,
    canonicalAnswer: answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    difficultyLabel: q.difficulty,
    difficultyBand: q.difficulty,
    language: q.language,
    locale: LOCALE[q.language],
    packageId: CAL_001_EXAM_V2_PACKAGE_ID,
    patternId: CAL_001_EXAM_V2_PACKAGE_ID,
    canonicalProblemId: q.qlId,
    questionLanguageId: q.qlId,
    qlId: q.qlId,
    permanentQlId: q.qlId,
    cpId,
    checkpointId: cpId,
    section: "Reasoning",
    subject: "Reasoning Ability",
    topic: "Reasoning",
    subtopic: "Calendar",
    generationBackend: "reasoning-v1",
    debugSource: "cal-001-exam-v2",
    packageSource: "cal-001-exam-v2",
    generationSeed: batchSeed,
    seed: String(q.seed),
    numericSeed: q.seed,
    taskKind: String(q.facts.type ?? q.qlId),
    semanticMetadata: { examVersion: CAL_001_EXAM_V2_VERSION, qlId: q.qlId, cpId, facts: q.facts, optionCount: q.optionCount },
    traceability: { examVersion: CAL_001_EXAM_V2_VERSION, qlId: q.qlId, cpId, questionId },
    validation: { valid: true, exactlyOneCorrect: true, distinctOptions: new Set(q.options).size === q.options.length, optionCount: q.options.length },
    metadata: {
      language: q.language,
      packageId: CAL_001_EXAM_V2_PACKAGE_ID,
      canonicalProblemId: q.qlId,
      permanentQlId: q.qlId,
      questionLanguageId: q.qlId,
      cpId,
      examVersion: CAL_001_EXAM_V2_VERSION,
    },
  };
}

/** True for any request meant for the Calendar chapter. */
export function isCal001ExamRequest(r: QuestionStudioGenerationRequest): boolean {
  const pkg = text(r.packageId).toUpperCase();
  if (pkg) return pkg === CAL_001_EXAM_V2_PACKAGE_ID;
  const pattern = text(r.patternId).toUpperCase();
  if (pattern === CAL_001_EXAM_V2_PACKAGE_ID || pattern.startsWith("CAL-QL-") || pattern.startsWith("CAL-CP-")) return true;
  const topic = text(r.topic).toLowerCase();
  const subtopic = text(r.subtopic).toLowerCase();
  return topic === "calendar" || subtopic === "calendar" || (topic === "reasoning" && subtopic.includes("calendar"));
}

export function generateCal001ExamBatch(r: QuestionStudioGenerationRequest) {
  const language = (text(r.language) || "en") as L;
  if (!LANGS.includes(language)) throw new Error(`CAL-001 does not support language '${String(r.language)}'.`);
  const count = Math.min(50, Math.max(1, Math.floor(Number(r.count ?? 1) || 1)));
  const requested = cal001RequestedQl(r);
  const cpFilter = [r.canonicalProblemId, r.patternId].map((v) => text(v).toUpperCase()).find((s) => s.startsWith("CAL-CP-"));
  const diff = r.difficulty === "Easy" || r.difficulty === "Medium" || r.difficulty === "Hard" ? r.difficulty : undefined;
  const optionCount = cal001OptionCount(r);
  const batchSeed = text(r.seed) || `${CAL_001_EXAM_V2_VERSION}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
  const R = rng(`calx2-batch:${batchSeed}:${requested ?? cpFilter ?? "mixed"}:${diff ?? "any"}:${language}:${optionCount}`);
  const pool = requested ? [requested] : CAL_001_EXAM_QL_IDS.filter((id) => !cpFilter || CAL_001_EXAM_CP_OF[id] === cpFilter);
  if (!pool.length) throw new Error(`Unknown CAL-001 checkpoint '${cpFilter}'.`);
  const order = R.shuffle(pool);
  const seen = new Set<string>();
  const questions: ReturnType<typeof toPreview>[] = [];
  for (let attempt = 0; questions.length < count && attempt < count * 40; attempt++) {
    const qlId = order[questions.length % order.length]!;
    const d = diff ?? CAL_001_EXAM_DIFFICULTIES[(questions.length + attempt) % 3]!;
    const seed = hash(`${batchSeed}:${qlId}:${d}:${attempt}`);
    const q = buildCal001ExamQuestion(qlId, d, optionCount, seed, language);
    // Some types share one stem (e.g. "Which of the following is a leap year?"), so the option set is part of the key.
    const en = language === "en" ? q : buildCal001ExamQuestion(qlId, d, optionCount, seed, "en");
    const key = `${en.stem}|${en.options.slice().sort().join("|")}`;
    if (seen.has(key)) continue;
    seen.add(key);
    questions.push(toPreview(q, batchSeed));
  }
  if (questions.length < count) throw new Error("CAL-001 exam-v2 could not produce enough distinct questions");
  return {
    generationContext: {
      generationDomain: "reasoning-v1",
      packageId: CAL_001_EXAM_V2_PACKAGE_ID,
      seed: batchSeed,
      timestamp: Date.now(),
      generationMode: "CAL_001_EXAM_V2",
      examVersion: CAL_001_EXAM_V2_VERSION,
      optionCount,
      requestedQlId: requested ?? null,
      requestedDifficulty: diff ?? null,
    },
    questions,
  };
}
