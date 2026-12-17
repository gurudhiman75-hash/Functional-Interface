import { VEN_001_PERMANENT_QLS } from "../ql-registry.ts";
// One entry point for every VEN-001 question in the exam standard (exam-v2).
// The Question Studio adapter sends all VEN-001 requests here.
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { EXAM_LOGIC_DIFFICULTIES, generateVen001ExamLogicBatch } from "./ven-exam-logic.ts";
import { EXAM_NUMERICAL_CP_IDS, EXAM_NUMERICAL_DIFFICULTIES, generateVen001ExamNumericalBatch } from "./ven-exam-numerical.ts";
import { EXAM_SHAPE_CP_ID, EXAM_SHAPE_DIFFICULTIES, generateVen001ExamShapeBatch } from "./ven-exam-shapes.ts";

export const VEN_001_EXAM_CP_IDS = [
  "VEN-CP001",
  "VEN-CP002",
  "VEN-CP003",
  "VEN-CP004",
  ...EXAM_NUMERICAL_CP_IDS.slice(0, 6),
  EXAM_SHAPE_CP_ID,
  "VEN-CP012",
] as const;

/** The difficulty levels each checkpoint offers. */
export const VEN_001_EXAM_DIFFICULTIES: Record<(typeof VEN_001_EXAM_CP_IDS)[number], readonly ("Easy" | "Medium" | "Hard")[]> = {
  ...EXAM_LOGIC_DIFFICULTIES,
  ...EXAM_NUMERICAL_DIFFICULTIES,
  [EXAM_SHAPE_CP_ID]: EXAM_SHAPE_DIFFICULTIES,
} as any;

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const selectorsOf = (r: QuestionStudioGenerationRequest) =>
  [r.patternId, r.canonicalProblemId, r.questionLanguageId].map((v) => text(v).toUpperCase()).filter(Boolean);

/** True for any request meant for the Venn diagrams chapter. */
export function isVen001ExamRequest(r: QuestionStudioGenerationRequest): boolean {
  const pkg = text(r.packageId).toUpperCase();
  if (pkg) return pkg === "VEN-001" || pkg === "VEN-001-SHAPE-REGIONS";
  if (selectorsOf(r).some((s) => s === "VEN-001" || s.startsWith("VEN-CP") || s.startsWith("VEN-QL-") || s.startsWith("VEN-AUTH-") || s === "VEN-001-SHAPE-REGIONS")) return true;
  const topic = text(r.topic).toLowerCase();
  const subtopic = text(r.subtopic).toLowerCase();
  return topic.includes("logical venn") || subtopic.includes("logical venn") || topic.includes("venn diagrams");
}

/** Sends the request to the right generator. With no checkpoint named, it gives the SSC classes-to-diagram mix (VEN-CP003). */
export function generateVen001ExamBatch(r: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  const pkg = text(r.packageId).toUpperCase();
  const sel = selectorsOf(r);
  const qls = [...new Set(sel.filter(s=>s.startsWith("VEN-QL-")))];
  if (qls.length) {
    const entry = VEN_001_PERMANENT_QLS.find(e=>e.qlId===qls[0]);
    if (!entry || qls.length!==1) throw new Error("Unknown or conflicting VEN QL");
    const cps = sel.filter(s=>s.startsWith("VEN-CP"));
    const cp = cps[0]?.slice(0,9) ?? entry.checkpoints.at(-1)!;
    const form = entry.qlId==="VEN-QL-002" ? "-DIRECT" : entry.qlId==="VEN-QL-003" ? "-REVERSE" : "";
    if (!(entry.checkpoints as readonly string[]).includes(cp) ||
        cps.some(s=>s!==cp && s!==cp+form) ||
        (pkg==="VEN-001-SHAPE-REGIONS" && cp!==EXAM_SHAPE_CP_ID)) throw new Error("Conflicting VEN checkpoint and QL");
    return generateVen001ExamBatch({...r, patternId:cp+form, canonicalProblemId:undefined, questionLanguageId:undefined});
  }
  const base = { ...r, packageId: "VEN-001" };
  if (pkg === "VEN-001-SHAPE-REGIONS" || sel.some((s) => s === EXAM_SHAPE_CP_ID || s === "VEN-001-SHAPE-REGIONS")) {
    return generateVen001ExamShapeBatch({ ...base, patternId: EXAM_SHAPE_CP_ID });
  }
  const numerical = sel.find((s) => (EXAM_NUMERICAL_CP_IDS as readonly string[]).includes(s));
  if (numerical) return generateVen001ExamNumericalBatch({ ...base, patternId: numerical });
  const logic = sel.find((s) => /^VEN-CP00[1-4]$/.test(s) || s === "VEN-CP003-DIRECT" || s === "VEN-CP003-REVERSE");
  return generateVen001ExamLogicBatch({ ...base, patternId: logic ?? "VEN-CP003", canonicalProblemId: undefined, questionLanguageId: undefined });
}
