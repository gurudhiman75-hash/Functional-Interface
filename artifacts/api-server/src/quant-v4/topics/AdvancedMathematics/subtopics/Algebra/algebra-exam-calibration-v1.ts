// Algebra pack 4: exam calibration for Question Studio delivery.
//
// 1. Difficulty: labels were set per CP. These per-type labels follow how
//    SSC and banking papers treat the type (audit 2026-12-09).
// 2. Numbers: for QL-008, QL-010 and QL-019 the frozen generator can draw
//    values no exam uses (x - 1/x = -18 giving -5886, 15661/25, remainders in
//    the hundreds). Delivery picks among the generator's own seeded states and
//    keeps the first that is exam-sized. The frozen generator and its answers
//    are not changed; if no exam-sized state is found, the original is kept.

export type AlgebraCalibratedDifficulty = "Easy" | "Medium" | "Hard";

export const ALGEBRA_EXAM_CALIBRATION_V1_AUTHORITY = "ALGEBRA-EXAM-CALIBRATION-V1" as const;

const DIFFICULTY_OVERRIDES: Readonly<Record<string, AlgebraCalibratedDifficulty>> = Object.freeze({
  // QL-016: a divisor such as 3x - 2 needs fraction powers up to /27.
  "ALG-CP005-CAND-005": "Medium",
  // QL-032: banking quadratic comparison; solved in under a minute with the sign rule.
  "ALG-CP011-CAND-001": "Medium",
  "ALG-CP011-CAND-002": "Medium",
  "ALG-CP011-CAND-003": "Medium",
  "ALG-CP011-CAND-004": "Medium",
  "ALG-CP011-CAND-005": "Medium",
  "ALG-CP011-CAND-006": "Medium",
  "ALG-CP011-CAND-007": "Medium",
  // QL-039: one linear equation settles the comparison.
  "ALG-CP014-CAND-001": "Easy",
  "ALG-CP014-CAND-002": "Medium",
  "ALG-CP014-CAND-003": "Medium",
  // QL-040: data sufficiency, each statement is one linear step.
  "ALG-CP014-CAND-004": "Medium",
  "ALG-CP014-CAND-005": "Medium",
  "ALG-CP014-CAND-006": "Medium",
  "ALG-CP014-CAND-007": "Medium",
  "ALG-CP014-CAND-008": "Medium",
});

export function algebraDifficultyOverrideV1(prototypeId: string): AlgebraCalibratedDifficulty | null {
  return DIFFICULTY_OVERRIDES[prototypeId] ?? null;
}

function rational(value: any): { n: number; d: number } | null {
  const source = value && value.numerator !== undefined ? value : value?.value;
  if (!source || source.numerator === undefined) return null;
  const n = Number(source.numerator);
  const d = Number(source.denominator);
  return Number.isSafeInteger(n) && Number.isSafeInteger(d) && d !== 0 ? { n, d } : null;
}

function largestNumberIn(text: string): number {
  return Math.max(0, ...(text.match(/\d+/g) ?? []).map(Number));
}

// Whether a frozen English source state is exam-sized for its type.
const EXAM_SIZED: Readonly<Record<string, (source: any) => boolean>> = Object.freeze({
  // x + 1/x = k, x³ + 1/x³: |k| ≤ 6 keeps the answer at most 198.
  "ALG-CP002-CAND-004": (source: any) => {
    const value = rational(source.canonicalAnswer);
    return Boolean(value && value.d === 1 && Math.abs(value.n) <= 250);
  },
  // x - 1/x = k, x³ - 1/x³: |k| ≤ 6 keeps the answer at most 234.
  "ALG-CP002-CAND-007": (source: any) => {
    const value = rational(source.canonicalAnswer);
    return Boolean(value && value.d === 1 && Math.abs(value.n) <= 250);
  },
  // ax + b/x = k, a²x² + b²/x²: whole-number data and answer.
  "ALG-CP002-CAND-009": (source: any) => {
    const value = rational(source.canonicalAnswer);
    return Boolean(value && value.d === 1 && Math.abs(value.n) <= 200 && !/\d\/\d/.test(String(source.question).replace(/\d\/x/g, "")));
  },
  // Same remainder from P and Q: small constants and remainder.
  "ALG-CP005-CAND-008": (source: any) => {
    const remainder = rational(source.canonicalAnswer?.remainder);
    return Boolean(remainder && remainder.d === 1 && Math.abs(remainder.n) <= 60 && largestNumberIn(String(source.question)) <= 60);
  },
});

export const ALGEBRA_EXAM_SIZED_PROTOTYPES = Object.freeze(Object.keys(EXAM_SIZED));

export function isExamSizedAlgebraSource(prototypeId: string, englishSource: any): boolean {
  const check = EXAM_SIZED[prototypeId];
  if (!check) return true;
  try {
    return check(englishSource);
  } catch {
    return false;
  }
}

export const ALGEBRA_EXAM_SIZED_MAX_ATTEMPTS = 32;
