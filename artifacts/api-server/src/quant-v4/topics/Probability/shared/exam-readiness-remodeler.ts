import { calibrateEntryDifficulty } from "./difficulty-calibrator";
import type {
  ProbabilityDifficulty,
  ProbabilityTaskRegistryEntry,
} from "./types";

export interface ProbabilityMockPolicy {
  eligible: boolean;
  familyId: string;
  maxPerMock: 1;
  sourceDifficulty: ProbabilityDifficulty;
  effectiveDifficulty: ProbabilityDifficulty;
  examTargets: string[];
  reason?: string;
}

const LEARNING_ONLY_QLS = new Set(["PRB-QL-004", "PRB-QL-010"]);
const ROUTINE_HARD_QLS = new Set([
  "PRB-QL-705",
  "PRB-QL-706",
  "PRB-QL-707",
  "PRB-QL-708",
  "PRB-QL-807",
  "PRB-QL-808",
  "PRB-QL-815",
  "PRB-QL-816",
  "PRB-QL-823",
]);

export function needsProbabilityReview(entry: ProbabilityTaskRegistryEntry) {
  return entry.explanationStrategyId === "FINITE_OUTCOMES"
    || (entry.cpId === "PRB-CP-004" && [316,319,320,321,322,323,324].includes(Number(entry.qlId.slice(-3))));
}

export function buildProbabilityMockPolicy(entry: ProbabilityTaskRegistryEntry): ProbabilityMockPolicy {
  const pending = needsProbabilityReview(entry);
  const eligible = !pending && !LEARNING_ONLY_QLS.has(entry.qlId);
  const effectiveDifficulty: ProbabilityDifficulty = entry.cpId === "PRB-CP-001" || entry.cpId === "PRB-CP-002" || entry.cpId === "PRB-CP-003" || entry.cpId === "PRB-CP-004" || entry.cpId === "PRB-CP-005" || entry.cpId === "PRB-CP-006" || entry.cpId === "PRB-CP-007" || entry.cpId === "PRB-CP-008" || entry.cpId === "PRB-CP-009"
    ? calibrateEntryDifficulty(entry)
    : ROUTINE_HARD_QLS.has(entry.qlId) ? "Medium" : entry.difficulty;
  return {
    eligible,
    familyId: `${entry.cpId}:${entry.solveMode}`,
    maxPerMock: 1,
    sourceDifficulty: entry.difficulty,
    effectiveDifficulty,
    examTargets: entry.packageId === "PRB-001"
      ? ["SSC_CGL_CHSL", "BANKING_PRELIMS", "PUNJAB_RECRUITMENT"]
      : ["BANKING_PRELIMS", "BANKING_MAINS", "PUNJAB_RECRUITMENT"],
    reason: pending ? "New item awaiting editorial review." : eligible
      ? "Select at most one question from this stem family in a mock."
      : "Learning-only certainty diagnostic; exclude from scored mocks.",
  };
}
