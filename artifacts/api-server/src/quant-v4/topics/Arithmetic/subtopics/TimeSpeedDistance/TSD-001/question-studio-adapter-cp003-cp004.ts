import { generateCp003EnglishFrozenRecords } from "./cp003/english-frozen";
import { generateCp003AllApprovedNativeFrozenRows } from "./cp003/localization/native-approved-freeze";
import { TSD_CP004_APPROVED_ENGLISH_FROZEN_60Q } from "./cp004/english-approved-freeze";
import { TSD_CP004_NATIVE_REVIEW_V2 } from "./cp004/localization/native-review-v2";

/**
 * Question Studio review surface for the frozen CP-003 (speed changes, schedules,
 * early/late arrival) and CP-004 (relative motion, meeting, pursuit) authorities.
 * Content is read from the existing frozen English and approved Hindi/Punjabi
 * artifacts; nothing is generated or rewritten here, only normalised into the
 * same review-only package shape that CP-005..CP-012 use.
 */
export const TSD_001_BASIC_STUDIO_CP_IDS = ["TSD-CP-003", "TSD-CP-004"] as const;
export type Tsd001BasicStudioCpId = (typeof TSD_001_BASIC_STUDIO_CP_IDS)[number];
type Lang = "en" | "hi" | "pa";

export interface Tsd001BasicRow {
  readonly cpId: Tsd001BasicStudioCpId;
  readonly qlId: string;
  readonly language: Lang;
  readonly solveMode: string;
  readonly seed: string;
  readonly difficulty: "Easy" | "Medium" | "Hard";
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly answerText: string;
  readonly explanationLines: readonly string[];
  readonly fingerprint: string;
  readonly input: unknown;
}

function difficultyLabel(value: unknown): "Easy" | "Medium" | "Hard" {
  const raw = typeof value === "object" && value !== null ? String((value as { label?: unknown }).label ?? "") : String(value ?? "");
  const text = raw.trim().toLowerCase();
  if (text === "easy") return "Easy";
  if (text === "hard") return "Hard";
  return "Medium";
}

function lines(...parts: Array<unknown>): string[] {
  const out: string[] = [];
  for (const part of parts) {
    if (typeof part === "string" && part.trim()) out.push(part.trim());
    else if (Array.isArray(part)) for (const item of part) if (typeof item === "string" && item.trim()) out.push(item.trim());
  }
  return out;
}

function cp3EnglishLines(e: any): string[] {
  if (e?.stepByStepSolution) {
    return lines(
      e.keyRule,
      (e.stepByStepSolution as string[]).map((step) => step.replace(/^\d+\.\s*/u, "")),
      e.examSpeedShortcut,
      e.conclusion,
    );
  }
  return lines(e?.method, e?.steps, e?.shortcut ?? e?.examSpeedShortcut, e?.finalAnswer ?? e?.answer);
}

const rows: Tsd001BasicRow[] = [];

for (const r of generateCp003EnglishFrozenRecords() as readonly any[]) {
  rows.push({
    cpId: "TSD-CP-003", qlId: String(r.permanentQlId), language: "en", solveMode: String(r.solveMode),
    seed: String(r.seed), difficulty: difficultyLabel(r.difficulty), stem: String(r.stem),
    options: r.options.map(String), correctIndex: Number(r.correctIndex), answerText: String(r.answerText),
    explanationLines: cp3EnglishLines(r.explanation), fingerprint: String(r.mathematicalFingerprint ?? r.seed), input: r.input,
  });
}
for (const r of generateCp003AllApprovedNativeFrozenRows() as readonly any[]) {
  const p = r.presentation, s = r.source;
  rows.push({
    cpId: "TSD-CP-003", qlId: String(p.permanentQlId), language: p.language as Lang, solveMode: String(p.solveMode),
    seed: String(p.seed), difficulty: difficultyLabel(p.difficulty ?? s.difficulty), stem: String(p.stem),
    options: p.options.map(String), correctIndex: Number(p.correctIndex), answerText: String(p.answerText),
    explanationLines: cp3EnglishLines(p.explanation), fingerprint: String(p.mathematicalFingerprint ?? p.seed), input: s.input,
  });
}
for (const r of TSD_CP004_APPROVED_ENGLISH_FROZEN_60Q as readonly any[]) {
  rows.push({
    cpId: "TSD-CP-004", qlId: String(r.permanentQlId), language: "en", solveMode: String(r.solveMode),
    seed: String(r.seed), difficulty: difficultyLabel(r.difficulty), stem: String(r.stem),
    options: r.options.map(String), correctIndex: Number(r.correctIndex), answerText: String(r.answerText),
    explanationLines: cp3EnglishLines(r.explanation), fingerprint: String(r.mathematicalFingerprint), input: r.input,
  });
}
for (const r of TSD_CP004_NATIVE_REVIEW_V2 as readonly any[]) {
  rows.push({
    cpId: "TSD-CP-004", qlId: String(r.permanentQlId), language: r.language as Lang, solveMode: String(r.solveMode),
    seed: `${r.parity?.englishSeed ?? r.mathematicalFingerprint}:${r.language}`, difficulty: difficultyLabel(r.difficulty),
    stem: String(r.stem), options: r.options.map(String), correctIndex: Number(r.correctIndex), answerText: String(r.answerText),
    explanationLines: cp3EnglishLines(r.explanation), fingerprint: String(r.mathematicalFingerprint), input: r.input,
  });
}

export const TSD_001_BASIC_STUDIO_ROWS: readonly Tsd001BasicRow[] = Object.freeze(rows);

export function tsd001BasicQlIds(cpId: Tsd001BasicStudioCpId): readonly string[] {
  return Object.freeze([...new Set(rows.filter((r) => r.cpId === cpId).map((r) => r.qlId))].sort());
}

export function tsd001BasicRowsFor(cpId: Tsd001BasicStudioCpId, language: Lang, qlId: string): readonly Tsd001BasicRow[] {
  return rows.filter((r) => r.cpId === cpId && r.language === language && r.qlId === qlId);
}
