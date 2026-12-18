import {coreApplications} from "../exam-applications";
import { generateTsdEnglishFrozenRecords } from "./english-frozen";
import { tidyCp001Cp002Stem } from "./cp001-cp002-stem-tidy";
import { localiseCp12Option, localiseCp12Stem } from "./cp001-cp002-native-stems";
import { nativeCp12Explanation } from "./cp001-cp002-native-explanations";
import { cp12WorkedLines, tidyCp12ExplanationLines } from "./cp001-cp002-worked-explanations";
import { TSD_CP001_FROZEN_AUTHORITIES } from "./cp001/freeze-registry";
import { TSD_CP002_FROZEN_AUTHORITIES } from "./cp002/freeze-registry";
import { cp3WorkedLines } from "./cp003-worked-explanations";
import { TSD_CP003_USUAL_TIME_FRACTIONAL_SPEED_ROWS } from "./cp003/usual-time-fractional-speed";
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
export const TSD_001_BASIC_STUDIO_CP_IDS = ["TSD-CP-001", "TSD-CP-002", "TSD-CP-003", "TSD-CP-004"] as const;
/** QLs first frozen in CP-001/002 but presented (with Hindi/Punjabi) under CP-003; they stay there. */
export const TSD_001_CARRIED_INTO_CP003_QL_IDS = ["TSD-QL-008", "TSD-QL-023", "TSD-QL-024", "TSD-QL-026", "TSD-QL-027", "TSD-QL-029", "TSD-QL-034", "TSD-QL-036"] as const;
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

/** Worked, question-specific lines for the CP-003 types whose frozen text skipped the derivation; frozen text otherwise. */
function cp3Explanation(solveMode: string, input: unknown, language: Lang, answerText: string, frozen: any): string[] {
  return cp3WorkedLines(solveMode, input, language, answerText) ?? cp3EnglishLines(frozen);
}

const rows: Tsd001BasicRow[] = [];

for (const r of generateCp003EnglishFrozenRecords() as readonly any[]) {
  rows.push({
    cpId: "TSD-CP-003", qlId: String(r.permanentQlId), language: "en", solveMode: String(r.solveMode),
    seed: String(r.seed), difficulty: difficultyLabel(r.difficulty), stem: String(r.stem),
    options: r.options.map(String), correctIndex: Number(r.correctIndex), answerText: String(r.answerText),
    explanationLines: cp3Explanation(String(r.solveMode), r.input, "en", String(r.answerText), r.explanation), fingerprint: String(r.mathematicalFingerprint ?? r.seed), input: r.input,
  });
}
for (const r of generateCp003AllApprovedNativeFrozenRows() as readonly any[]) {
  const p = r.presentation, s = r.source;
  rows.push({
    cpId: "TSD-CP-003", qlId: String(p.permanentQlId), language: p.language as Lang, solveMode: String(p.solveMode),
    seed: String(p.seed), difficulty: difficultyLabel(p.difficulty ?? s.difficulty), stem: String(p.stem),
    options: p.options.map(String), correctIndex: Number(p.correctIndex), answerText: String(p.answerText),
    explanationLines: cp3Explanation(String(p.solveMode), s.input, p.language as Lang, String(p.answerText), p.explanation), fingerprint: String(p.mathematicalFingerprint ?? p.seed), input: s.input,
  });
}
// TSD-QL-143 source extension: usual time from a fractional speed (worked lines built from each question's numbers).
for (const r of TSD_CP003_USUAL_TIME_FRACTIONAL_SPEED_ROWS) {
  rows.push({
    cpId: "TSD-CP-003", qlId: r.permanentQlId, language: r.locale, solveMode: r.solveMode,
    seed: r.seed, difficulty: r.difficulty, stem: r.stem,
    options: [...r.options], correctIndex: r.correctIndex, answerText: r.answerText,
    explanationLines: [...r.explanation.steps], fingerprint: r.canonicalItemId, input: r.input,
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


function cp12Lines(e: any): string[] {
  const steps = Array.isArray(e?.steps) ? (e.steps as string[]) : [];
  // the first listed step is a generic "write the formula" lead-in that repeats the concept line
  const body = steps.filter((step) => !/^write the needed formula/iu.test(step.trim()));
  return lines(e?.concept, body, e?.shortcut, e?.conclusion);
}

function cp12Explanation(r: any): string[] {
  const base = cp12Lines(r.explanation);
  const worked = cp12WorkedLines(String(r.solveMode), r.input, String(r.answerText));
  if (!worked) return tidyCp12ExplanationLines(base);
  const concept = String(r.explanation?.concept ?? "").trim();
  const conclusion = String(r.explanation?.conclusion ?? `Answer = ${String(r.answerText)}.`).trim();
  return tidyCp12ExplanationLines([concept, ...worked, conclusion].filter(Boolean));
}

const qlByAuthority = new Map<string, { qlId: string; cpId: "TSD-CP-001" | "TSD-CP-002" }>();
for (const a of TSD_CP001_FROZEN_AUTHORITIES as readonly any[]) qlByAuthority.set(String(a.provisionalAuthorityId), { qlId: String(a.permanentQlId), cpId: "TSD-CP-001" });
for (const a of TSD_CP002_FROZEN_AUTHORITIES as readonly any[]) qlByAuthority.set(String(a.provisionalAuthorityId), { qlId: String(a.permanentQlId), cpId: "TSD-CP-002" });

for (const r of generateTsdEnglishFrozenRecords() as readonly any[]) {
  const owner = qlByAuthority.get(String(r.provisionalAuthorityId));
  if (!owner || (TSD_001_CARRIED_INTO_CP003_QL_IDS as readonly string[]).includes(owner.qlId)) continue;
  rows.push({
    cpId: owner.cpId, qlId: owner.qlId, language: "en", solveMode: String(r.solveMode),
    seed: String(r.seed), difficulty: difficultyLabel(r.difficulty), stem: tidyCp001Cp002Stem(String(r.stem)),
    options: r.options.map(String), correctIndex: Number(r.correctIndex), answerText: String(r.answerText),
    explanationLines: cp12Explanation(r), fingerprint: String(r.mathematicalFingerprint ?? r.seed), input: r.input,
  });
}

// Hindi / Punjabi for CP-001/002: same seed, numbers, options order and correct index as the English row.
// Text is built from structured templates and exact arithmetic (see cp001-cp002-native-*.ts); it has not
// had a native-speaker proofread yet, which the Studio freeze trace says explicitly.
for (const english of rows.filter((row) => (row.cpId === "TSD-CP-001" || row.cpId === "TSD-CP-002") && row.language === "en").slice()) {
  for (const language of ["hi", "pa"] as const) {
    rows.push({
      ...english, language,
      stem: localiseCp12Stem(english.stem, english.qlId, language),
      answerText: localiseCp12Option(english.answerText, language),
      options: english.options.map((option) => localiseCp12Option(option, language)),
      explanationLines: nativeCp12Explanation({ lang: language, qlId: english.qlId, stem: english.stem, answer: english.answerText, input: english.input }),
    });
  }
}

rows.push(...coreApplications);
export const TSD_001_BASIC_STUDIO_ROWS: readonly Tsd001BasicRow[] = Object.freeze(rows);

export function tsd001BasicQlIds(cpId: Tsd001BasicStudioCpId): readonly string[] {
  return Object.freeze([...new Set(rows.filter((r) => r.cpId === cpId).map((r) => r.qlId))].sort());
}

export function tsd001BasicRowsFor(cpId: Tsd001BasicStudioCpId, language: Lang, qlId: string): readonly Tsd001BasicRow[] {
  return rows.filter((r) => r.cpId === cpId && r.language === language && r.qlId === qlId);
}
