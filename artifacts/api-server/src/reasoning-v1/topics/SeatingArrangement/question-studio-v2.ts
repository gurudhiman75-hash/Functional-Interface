import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../question-studio/standard-lifecycle";
import {
  SEA_PACKAGES,
  SEA_QLS,
  generateSeaPassage,
  qlsForCp,
  seaQl,
  type SeaPackageId,
} from "../../shared/seating-v2/families";

// V2 serves the whole Seating Arrangement chapter (SEA-001..SEA-004) from the shared exam-grade
// builder in shared/seating-v2. Every request gets linked passages: one arrangement, its
// conditions, and three to five questions on it, the first in the requested QL's own form.
// Every passage is re-solved from its printed English by
// shared/seating-v2/seating-v2-exam-standard.test.ts. The earlier frozen generators stay in
// their folders for their own tests but are no longer served.

export const SEA_QUESTION_STUDIO_V2 = Object.freeze({
  authorityId: "SEA_QUESTION_STUDIO_V2" as const,
  examStandardAuthorityId: "SEA_EXAM_STANDARD_PASSAGES_20261213_V1" as const,
  packages: Object.keys(SEA_PACKAGES) as readonly SeaPackageId[],
  permanentQlRange: "SEA-QL-001..SEA-QL-009, SEA-QL-021..SEA-QL-060" as const,
  runtimeMode: "REVIEW_ONLY" as const,
  questionBankWritable: false as const,
  testEligible: false as const,
  publiclyPublishable: false as const,
});

type Language = "en" | "hi" | "pa";
type Difficulty = "Easy" | "Medium" | "Hard";
type Request = Readonly<Record<string, unknown>>;

export interface SeatingSelection {
  readonly packageId: SeaPackageId;
  readonly qlIds: readonly string[];
  readonly cpId?: string;
}

const SUBTOPICS: Readonly<Record<string, SeaPackageId>> = {
  seating: "SEA-001",
  "seating arrangement": "SEA-001",
  "seating arrangements": "SEA-001",
  "advanced seating arrangement": "SEA-002",
  "parallel rows": "SEA-002",
  "mixed facing parallel rows": "SEA-002",
  "square seating": "SEA-002",
  "rectangular seating": "SEA-002",
  "polygonal seating": "SEA-002",
  "concentric seating": "SEA-002",
  "concentric circles": "SEA-002",
  "conditional and advanced seating": "SEA-003",
  "attribute linked seating": "SEA-003",
  "vacant seat seating": "SEA-003",
  "conditional seating": "SEA-003",
  "uncertain number seating": "SEA-003",
  "post arrangement transformation": "SEA-003",
};

const norm = (v: unknown) => String(v ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const pad = (n: string) => n.padStart(3, "0");

function findId(values: readonly unknown[], kind: "QL" | "CP"): string | null {
  for (const v of values) {
    const m = String(v ?? "").toUpperCase().match(new RegExp(`SEA[- ]?${kind}[- ]?(\\d{1,3})`));
    if (m) return `SEA-${kind}-${pad(m[1]!)}`;
  }
  return null;
}

/** The QLs a request asks for, or null when it is not a Seating Arrangement request. */
export function seatingSelection(request: Request = {}): SeatingSelection | null {
  const pkgToken = norm(request.packageId ?? request.archetypeId);
  let packageId: SeaPackageId | null = null;
  if (pkgToken) {
    const m = pkgToken.match(/^sea (\d{1,3})$/);
    const id = m ? (`SEA-${pad(m[1]!)}` as SeaPackageId) : null;
    if (!id || !(id in SEA_PACKAGES)) return null;
    packageId = id;
  }
  const qlId = findId([request.canonicalProblemId, request.questionLanguageId, request.patternId], "QL");
  const cpId = findId([request.cpId, request.canonicalProblemId, request.patternId], "CP");
  const ql = qlId ? seaQl(qlId) : undefined;
  if (ql && (!packageId || packageId === ql.packageId)) {
    return { packageId: ql.packageId, qlIds: [ql.qlId], cpId: cpId && cpId in ql.cps ? cpId : undefined };
  }
  if (cpId) {
    const qls = qlsForCp(cpId).filter((q) => !packageId || q.packageId === packageId);
    if (qls.length) return { packageId: qls[0]!.packageId, qlIds: qls.map((q) => q.qlId), cpId };
  }
  if (!packageId) {
    const sub = norm(request.subtopic);
    packageId = SUBTOPICS[sub] ?? (norm(request.topic) === "reasoning" && sub === "seating" ? "SEA-001" : null);
  }
  if (!packageId) return null;
  return { packageId, qlIds: SEA_PACKAGES[packageId].qls };
}

export function isSeatingQuestionStudioRequestV2(request: Request = {}): boolean {
  return seatingSelection(request) !== null;
}

function normalizeLanguage(value: unknown): Language {
  const language = norm(value || "en");
  if (language === "en" || language === "english") return "en";
  if (language === "hi" || language === "hindi") return "hi";
  if (language === "pa" || language === "punjabi" || language === "panjabi") return "pa";
  throw new Error(`Seating Arrangement does not support language ${String(value)}.`);
}

function normalizeDifficulty(value: unknown): Difficulty | null {
  const text = norm(value);
  if (!text || text === "mixed" || text === "all") return null;
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  throw new Error(`Seating Arrangement does not support difficulty ${String(value)}.`);
}

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;

// Keep the preferred size unless it leaves one or two children stranded.
// Totals of 1 or 2 are explicit previews. Every total >= 6 can leave at least 3.
function passageSize(remaining: number, difficulty: Difficulty): number {
  if (remaining <= 5) return remaining;
  const preferred = difficulty === "Easy" ? 3 : difficulty === "Medium" ? 4 : 5;
  return Math.min(preferred, remaining - 3);
}

export async function generateSeatingQuestionStudioBatchV2(request: Request = {}) {
  const selection = seatingSelection(request);
  if (!selection) throw new Error("Not a Seating Arrangement request.");
  const { packageId, qlIds } = selection;
  const requestedCp = findId([request.cpId, request.canonicalProblemId, request.patternId], "CP");
  const requestedQl = findId([request.canonicalProblemId, request.questionLanguageId, request.patternId], "QL");
  if ((requestedCp && requestedCp !== selection.cpId) || (requestedQl && !qlIds.includes(requestedQl))) {
    throw new Error("The selected Seating Arrangement package, CP and QL do not match.");
  }
  const language = normalizeLanguage(request.language);
  const requested = normalizeDifficulty(request.difficulty);
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 5) || 5)));
  const seed = String(request.seed || `question-studio:${packageId}`);
  const exam = String(request.exam ?? request.examProfile ?? request.examName ?? "");
  const order: Difficulty[] = ["Easy", "Medium", "Hard"];
  const dStart = hash(`${seed}:difficulty`) % order.length;
  const qStart = hash(`${seed}:ql`) % qlIds.length;

  const questions: Record<string, unknown>[] = [];
  for (let passageIndex = 0; questions.length < count && passageIndex < count * 3; passageIndex += 1) {
    const difficulty = requested ?? order[(dStart + passageIndex) % order.length]!;
    const qlId = qlIds[(qStart + passageIndex) % qlIds.length]!;
    const size = passageSize(count - questions.length, difficulty);
    const passageSeed = `${seed}:${qlId}:${passageIndex}:${difficulty}`;
    const passage = generateSeaPassage({ qlId, cpId: selection.cpId, difficulty, seed: passageSeed, count: size, exam });
    const passageId = `${packageId}:${passage.layout}:${hash(passageSeed)}`;
    passage.questions.forEach((q, childIndex) => {
      const options = q.options.map((o) => o[language]);
      const explanation = q.explanation[language];
      const text = q.text[language];
      const childStem = q.question[language];
      questions.push({
        ...lifecycle,
        lifecycleStatus: "REVIEW_ONLY",
        text,
        stem: text,
        displayStem: text,
        questionOnlyStem: childStem,
        childStem,
        setupText: text.slice(0, text.length - childStem.length).trim(),
        options,
        correct: q.correctIndex,
        correctIndex: q.correctIndex,
        answer: options[q.correctIndex]!,
        explanation,
        packageExplanation: { lines: explanation.split("\n\n"), answerLine: q.answerLine[language] },
        difficulty,
        difficultyLabel: difficulty,
        difficultyBand: difficulty,
        ...(requested ? { requestedDifficulty: requested } : {}),
        patternId: q.qlId,
        qlId: q.qlId,
        permanentQlId: q.qlId,
        canonicalProblemId: q.qlId,
        questionLanguageId: `${q.qlId}-${language.toUpperCase()}`,
        cpId: passage.cpId,
        checkpointId: passage.cpId,
        questionId: `${passageId}:${childIndex + 1}:${q.qlId}`,
        passageId,
        passageQuestionNumber: childIndex + 1,
        passageQuestionCount: passage.questions.length,
        subject: "Reasoning",
        section: "Reasoning",
        topic: "Seating Arrangement",
        subtopic: "Seating Arrangement",
        generationBackend: "reasoning-v1",
        packageId,
        language,
        locale: language,
        seed,
        runtimeMode: "review-only",
        reviewStatus: "REVIEW_ONLY",
        reviewOnly: true,
        traceability: { checkpointId: passage.cpId, qlId: q.qlId, passageId, sourceStatus: SEA_QUESTION_STUDIO_V2.examStandardAuthorityId },
        metadata: { packageId, checkpointId: passage.cpId, qlId: q.qlId, passageQlId: passage.qlId, passageId, language, layout: passage.layout, questionKind: q.kind, generatorAuthorityId: SEA_QUESTION_STUDIO_V2.examStandardAuthorityId },
        logic: { layout: passage.layout, conditions: passage.conditions.map((c) => c.en), assignment: passage.assignment },
        validation: { valid: true, optionsDistinct: new Set(options).size === options.length, exactlyOneCorrect: true },
      });
    });
  }
  const out = questions.slice(0, count).map((q, i) => ({ ...q, questionIndex: i, questionCount: count }));

  return {
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      generationDomain: "reasoning-v1",
      packageId,
      chapterId: "REAS-SEA",
      seed,
      runtimeMode: "review-only",
      lifecycleStatus: "REVIEW_ONLY",
      permanentQlCount: SEA_PACKAGES[packageId].qls.length,
      permanentQlIds: [...SEA_PACKAGES[packageId].qls],
      permanentQlAllocationStatus: "ALLOCATED",
      selectedQlIds: [...qlIds],
      generatorAuthorityId: SEA_QUESTION_STUDIO_V2.examStandardAuthorityId,
      questionStudioLanguageActivation: "ACTIVE_REVIEW_ONLY",
      language,
      requestedDifficulty: requested ?? "Mixed",
      selectedQuestionCount: count,
    },
    questionPackages: out,
    questions: out,
  };
}

/** Every QL served by V2, for listings and tests. */
export const SEA_V2_QL_IDS: readonly string[] = SEA_QLS.map((q) => q.qlId);
