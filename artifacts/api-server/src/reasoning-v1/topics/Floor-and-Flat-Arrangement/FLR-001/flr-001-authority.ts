import type { LayoutKey } from "../../../shared/linear-puzzle-v2";

export const FLR_001_PACKAGE_ID = "FLR-001" as const;
export const FLR_001_RUNTIME_MODE = "review-only" as const;
export const FLR_001_FREEZE_VERSION = "FLR_001_EXAM_STANDARD_2026_12_13_V2" as const;

export type FlrQlId =
  | "FLR-QL-001"
  | "FLR-QL-002"
  | "FLR-QL-003"
  | "FLR-QL-004"
  | "FLR-QL-005"
  | "FLR-QL-006"
  | "FLR-QL-007"
  | "FLR-QL-008";

export type FlrCheckpointId =
  | "FLR-CP-001"
  | "FLR-CP-002"
  | "FLR-CP-003"
  | "FLR-CP-004"
  | "FLR-CP-005"
  | "FLR-CP-006"
  | "FLR-CP-007"
  | "FLR-CP-008";

const ALL_DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;

/**
 * One QL per exam puzzle shape. Every QL is printed as a caselet: one
 * building, a list of conditions, and several questions on it, the way bank
 * and SSC papers set floor puzzles.
 */
export const FLR_001_QL_AUTHORITIES = Object.freeze([
  Object.freeze({
    qlId: "FLR-QL-001" as const,
    checkpointId: "FLR-CP-001" as const,
    layout: "FLOOR" as LayoutKey,
    title: "Floor puzzle, one person on each floor",
    solveContract:
      "Place one person on each floor from fixed, relative, gap, parity, range and count clues, working through cases where a clue allows more than one place, then answer floor, occupant, between-count, neighbour and odd-pair questions.",
    answerSemantic: "VERTICAL_SLOT_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "repo:lib/motifs/seating-arrangement.ts::con-floor-fixed",
      "repo:lib/motifs/seating-arrangement.ts::con-floor-gap",
      "repo:lib/motifs/seating-arrangement.ts::con-floor-parity",
      "repo:LP-001-SOURCE-SATURATION-AUDIT.md::reasoning_aggarwal_floor_family",
      "external:Oliveboard-floor-based-puzzles-2026",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-002" as const,
    checkpointId: "FLR-CP-002" as const,
    layout: "FLOOR_ATTR" as LayoutKey,
    title: "Floor puzzle with one more detail (colour, city, subject or sport)",
    solveContract:
      "Place one person on each floor and match each person to one value of a second detail, using clues that refer to persons either by name or by that detail.",
    answerSemantic: "VERTICAL_MULTI_ATTRIBUTE_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "repo:LP-001-SOURCE-SATURATION-AUDIT.md::multi_attribute_puzzle_convention",
      "external:Oliveboard-floor-plus-city-variable-puzzle-2026",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-003" as const,
    checkpointId: "FLR-CP-003" as const,
    layout: "FLAT_TWO" as LayoutKey,
    title: "Building with two flats on each floor",
    solveContract:
      "Fill a building with two flats on every floor, one person to each flat, keeping both the floor relations (above, below) and the flat relations (east, west, same type of flat).",
    answerSemantic: "FLOOR_FLAT_GRID_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "external:LIC-AAO-2023-shift3-floor-flat-PYQ",
      "external:IBPSGuide-floor-with-flat-prelims",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-004" as const,
    checkpointId: "FLR-CP-004" as const,
    layout: "FLAT_SHARED" as LayoutKey,
    title: "Two flats on each floor, one flat shared by two persons",
    solveContract:
      "Fill a two-flat building in which exactly one flat holds two persons and every other flat holds one, without assuming one person per flat, and find who shares.",
    answerSemantic: "NON_BIJECTIVE_FLOOR_FLAT_CAPACITY_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "external:LIC-AAO-2023-shift2-shared-flat-PYQ",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-005" as const,
    checkpointId: "FLR-CP-005" as const,
    layout: "FLOOR_VACANT" as LayoutKey,
    title: "Floor puzzle with vacant floors",
    solveContract:
      "Place persons in a building that has more floors than persons, so some floors stay vacant, using clues that count floors (not persons) between two persons and clues about vacant floors.",
    answerSemantic: "VERTICAL_SLOT_ASSIGNMENT_WITH_VACANCIES" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "pattern:bank-prelims-floor-puzzle-with-vacant-floors",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-006" as const,
    checkpointId: "FLR-CP-006" as const,
    layout: "FLAT_THREE" as LayoutKey,
    title: "Building with three flats on each floor",
    solveContract:
      "Fill a building with three flats (P, Q and R from west to east) on each floor, one person to each flat, using floor, flat-type and east-of clues.",
    answerSemantic: "FLOOR_FLAT_GRID_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "pattern:bank-mains-floor-with-three-flats",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-007" as const,
    checkpointId: "FLR-CP-007" as const,
    layout: "FLOOR_TWO_ATTR" as LayoutKey,
    title: "Floor puzzle with two more details",
    solveContract:
      "Place one person on each floor and match each person to one value of each of two further details, where most clues name a person only by a detail.",
    answerSemantic: "VERTICAL_MULTI_ATTRIBUTE_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "pattern:bank-mains-floor-puzzle-two-variables",
    ] as const,
  }),
  Object.freeze({
    qlId: "FLR-QL-008" as const,
    checkpointId: "FLR-CP-008" as const,
    layout: "FLOOR_SHARED" as LayoutKey,
    title: "Floor puzzle where one floor has two persons",
    solveContract:
      "Place persons in a building with one person fewer floors than persons, so exactly one floor holds two persons, and find who shares a floor.",
    answerSemantic: "NON_BIJECTIVE_VERTICAL_CAPACITY_ASSIGNMENT" as const,
    supportedDifficulties: ALL_DIFFICULTIES,
    sourceEvidenceRefs: [
      "pattern:bank-prelims-floor-puzzle-shared-floor",
    ] as const,
  }),
] as const);

export const FLR_001_PERMANENT_QL_IDS = Object.freeze(
  FLR_001_QL_AUTHORITIES.map((entry) => entry.qlId),
);

export const FLR_001_CHECKPOINT_IDS = Object.freeze(
  FLR_001_QL_AUTHORITIES.map((entry) => entry.checkpointId),
);

export const FLR_001_CP_TITLES: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(FLR_001_QL_AUTHORITIES.map((entry) => [entry.checkpointId, entry.title])),
);

export const FLR_001_CONTENT_CLOSURE = Object.freeze({
  authorityId: "FLR_001_EXAM_STANDARD_CLOSURE_20261213_V2" as const,
  status:
    "EXAM_STANDARD__8_QLS__CASELETS__INDEPENDENT_RESOLVE_PROOF__EN_HI_PA__REVIEW_ONLY" as const,
  packageId: FLR_001_PACKAGE_ID,
  permanentQlRange: "FLR-QL-001..008" as const,
  permanentQlCount: 8 as const,
  nextAvailablePermanentQl: "FLR-QL-009" as const,
  sourcePosture:
    "BANKING_CORE__GOVERNMENT_EXAM_SECONDARY__DIRECT_LIC_AAO_FLAT_PYQ__NO_FALSE_FREQUENCY_CLAIM" as const,
  sourceSaturationClaim:
    "FLOOR_FLAT_VACANT_SHARED_THREE_FLAT_AND_TWO_VARIABLE_SHAPES_COVERED" as const,
  reviewGate: "MANUAL_EDITORIAL_OR_PRODUCT_APPROVAL_SEPARATE" as const,
  questionBankWritable: false as const,
  testEligible: false as const,
  mockTestEligible: false as const,
  publiclyPublishable: false as const,
  automaticStudentPublication: false as const,
});

export function flr001AuthorityForQl(qlId: FlrQlId) {
  const found = FLR_001_QL_AUTHORITIES.find((entry) => entry.qlId === qlId);
  if (!found) throw new Error("Unknown FLR-001 QL: " + qlId);
  return found;
}

export function isFlr001QlId(value: string): value is FlrQlId {
  return (FLR_001_PERMANENT_QL_IDS as readonly string[]).includes(value);
}
