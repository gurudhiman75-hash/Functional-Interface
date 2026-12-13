import { hash, type Difficulty } from "./model";
import { generateCaselet, type Caselet, type LayoutKey } from "./index";
import type { QueryKind } from "./queries";

// The arrangement families of the logic puzzle chapter (LP). Each package is
// one caselet with four questions, one for each of its permanent QLs, in QL
// order. LP-009 alternates between birthday months and years of birth.

export type LpFamilyId = "LP-002" | "LP-003" | "LP-008" | "LP-009" | "LP-010" | "LP-011";

export interface LpFamily {
  readonly packageId: LpFamilyId;
  readonly qlIds: readonly [string, string, string, string];
  /** one entry per layout the family uses, with the question kind for each QL */
  readonly layouts: readonly { readonly layout: LayoutKey; readonly kinds: readonly [QueryKind, QueryKind, QueryKind, QueryKind] }[];
}

export const LP_FAMILIES: Readonly<Record<LpFamilyId, LpFamily>> = Object.freeze({
  "LP-002": {
    packageId: "LP-002",
    qlIds: ["LP-QL-005", "LP-QL-006", "LP-QL-007", "LP-QL-008"],
    layouts: [{ layout: "DAY_CITY", kinds: ["POS_OF", "ATTR_OF", "WHO_AT", "COMBINATION"] }],
  },
  "LP-003": {
    packageId: "LP-003",
    qlIds: ["LP-QL-009", "LP-QL-010", "LP-QL-011", "LP-QL-012"],
    layouts: [{ layout: "BOX", kinds: ["WHO_AT", "POS_OF", "BETWEEN_COUNT", "NEIGHBOR"] }],
  },
  "LP-008": {
    packageId: "LP-008",
    qlIds: ["LP-QL-029", "LP-QL-030", "LP-QL-031", "LP-QL-032"],
    layouts: [{ layout: "MONTH_DATE", kinds: ["WHO_AT", "POS_OF", "PAIR_MATCH", "TRIPLE_MATCH"] }],
  },
  "LP-009": {
    packageId: "LP-009",
    qlIds: ["LP-QL-033", "LP-QL-034", "LP-QL-035", "LP-QL-036"],
    layouts: [
      { layout: "MONTH", kinds: ["WHO_AT", "POS_OF", "PAIR_MATCH", "NEIGHBOR"] },
      { layout: "YEAR", kinds: ["WHO_AT", "POS_OF", "PAIR_MATCH", "RANK"] },
    ],
  },
  "LP-010": {
    packageId: "LP-010",
    qlIds: ["LP-QL-037", "LP-QL-038", "LP-QL-039", "LP-QL-040"],
    layouts: [{ layout: "DAY_SLOT", kinds: ["POS_OF", "WHO_AT", "PAIR_MATCH", "NEIGHBOR"] }],
  },
  "LP-011": {
    packageId: "LP-011",
    qlIds: ["LP-QL-041", "LP-QL-042", "LP-QL-043", "LP-QL-044"],
    layouts: [{ layout: "BOX_COLOUR", kinds: ["ATTR_OF", "WHO_ATTR", "ATTR_POS", "COMBINATION"] }],
  },
});

export function isLpFamilyId(value: string): value is LpFamilyId {
  return Object.prototype.hasOwnProperty.call(LP_FAMILIES, value);
}

export interface LpCaselet {
  readonly packageId: LpFamilyId;
  readonly layout: LayoutKey;
  readonly caselet: Caselet;
  /** qlIds[i] is answered by caselet.questions[i] */
  readonly qlIds: readonly string[];
}

/** One caselet whose four questions are, in order, the family's four QLs. */
export function generateLpCaselet(packageId: LpFamilyId, difficulty: Difficulty, seed: string): LpCaselet {
  const family = LP_FAMILIES[packageId];
  const shape = family.layouts[hash(`${packageId}:${seed}`) % family.layouts.length]!;
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const caselet = generateCaselet(shape.layout, difficulty, attempt === 0 ? seed : `${seed}:retry${attempt}`, { queries: shape.kinds, count: 4 });
    if (caselet.questions.length === 4 && caselet.questions.every((q, i) => q.kind === shape.kinds[i])) {
      return { packageId, layout: shape.layout, caselet, qlIds: family.qlIds };
    }
  }
  throw new Error(`${packageId}: no ${difficulty} caselet with all four question types for seed ${seed}.`);
}
