import {
  CoordinateOracle,
  equals,
  intersectingChordMissingSegment,
  rational,
  secantSecantMissingWhole,
  tangentSecantTangentLength,
  type GeoDiagramModel,
  type GeoProofEvent,
  type TheoremId,
} from "../../../../../../shared/geometry";
import { buildExplanation, buildOptions, finalizePhase4Question, proveClueMinimality, verifier } from "../discovery/phase4-utils";
import type { Phase4PrototypeDefinition, Phase4PrototypeQuestion } from "../discovery/phase4-types";

const CP_ID = "GEO-CP-013" as const;
const q = (value: number, denominator = 1) => rational(value, denominator);

function variantIndex(seed: string, length: number): number {
  let hash = 2166136261;
  for (const character of seed) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}
const lengthText = (value: ReturnType<typeof rational>) => value.denominator === 1n ? `${value.numerator} cm` : `${value.numerator}/${value.denominator} cm`;

function intersectingChordsDiagram(): GeoDiagramModel {
  return {
    points: [
      { id: "O", label: "O", x: 100, y: 100 },
      { id: "P", label: "P", x: 60, y: 90 },
      { id: "A", label: "A", x: 20, y: 90 }, { id: "B", label: "B", x: 180, y: 90 },
      { id: "C", label: "C", x: 60, y: 30 }, { id: "D", label: "D", x: 60, y: 170 },
    ],
    segments: [{ id: "AB", fromPointId: "A", toPointId: "B" }, { id: "CD", fromPointId: "C", toPointId: "D" }],
    circles: [{ id: "circle-o", centerPointId: "O", radius: Math.hypot(80,10) }],
    angleMarks: [], rightAngleMarks: [], equalLengthMarks: [], parallelMarks: [], arcs: [], labels: [], disclosure: "STEM", notToScale: true,
  };
}

function secantSecantDiagram(): GeoDiagramModel {
  return {
    points: [
      { id: "O", label: "O", x: 125, y: 100 }, { id: "P", label: "P", x: 15, y: 100 },
      { id: "A", label: "A", x: 75, y: 100 }, { id: "B", label: "B", x: 175, y: 100 },
      { id: "C", label: "C", x: 15 + 800/11, y: 100 + 80*Math.sqrt(21)/11 }, { id: "D", label: "D", x: 15 + 1200/11, y: 100 + 120*Math.sqrt(21)/11 },
    ],
    segments: [{ id: "PB", fromPointId: "P", toPointId: "B" }, { id: "PD", fromPointId: "P", toPointId: "D" }],
    circles: [{ id: "circle-o", centerPointId: "O", radius: 50 }],
    angleMarks: [], rightAngleMarks: [], equalLengthMarks: [], parallelMarks: [], arcs: [], labels: [], disclosure: "STEM", notToScale: true,
  };
}

function tangentSecantDiagram(): GeoDiagramModel {
  return {
    points: [
      { id: "O", label: "O", x: 115, y: 100 }, { id: "P", label: "P", x: 15, y: 100 },
      { id: "A", label: "A", x: 35, y: 100 }, { id: "B", label: "B", x: 195, y: 100 },
      { id: "T", label: "T", x: 51, y: 52 },
    ],
    segments: [{ id: "PB", fromPointId: "P", toPointId: "B" }, { id: "PT", fromPointId: "P", toPointId: "T" }],
    circles: [{ id: "circle-o", centerPointId: "O", radius: 80 }],
    angleMarks: [], rightAngleMarks: [], equalLengthMarks: [], parallelMarks: [], arcs: [], labels: [], disclosure: "STEM", notToScale: true,
  };
}

function generateIntersectingChords(seed: string): Phase4PrototypeQuestion {
  const scalePool = [1, 2, 3, 4, 5] as const;
  const scale = scalePool[variantIndex(seed, scalePool.length)]!;
  const state = { pa: 2 * scale, pb: 6 * scale, pc: 3 * scale, pd: 4 * scale } as const;
  const clueIds = ["AB_AND_CD_CHORDS_INTERSECT_AT_P_INSIDE", "PA_GIVEN", "PB_GIVEN", "PC_GIVEN"] as const;
  const expected = `${state.pd} cm`;
  const solve = (active: ReadonlySet<string>): string | null => {
    if (!clueIds.every((clue) => active.has(clue))) return null;
    return lengthText(intersectingChordMissingSegment(q(state.pa), q(state.pb), q(state.pc)));
  };
  if (solve(new Set(clueIds)) !== expected) throw new Error("Intersecting-chord solver mismatch");
  const oracle = new CoordinateOracle({
    O: { x: q(2 * scale), y: q(scale, 2) }, P: { x: q(0), y: q(0) },
    A: { x: q(-2 * scale), y: q(0) }, B: { x: q(6 * scale), y: q(0) }, C: { x: q(0), y: q(-3 * scale) }, D: { x: q(0), y: q(4 * scale) },
  });
  const passed = ["A", "B", "C", "D"].every((point) => oracle.pointOnCircle(point, "O", q(65 * scale * scale, 4)))
    && oracle.collinear("A", "P", "B") && oracle.collinear("C", "P", "D")
    && equals(q(state.pa * state.pb), q(state.pc * state.pd));
  const theoremTrace: TheoremId[] = ["INTERSECTING_CHORD_PRODUCT"];
  const proofEvents: GeoProofEvent[] = [{ kind: "SEGMENT_PRODUCT", left: { firstSegmentId: "PA", secondSegmentId: "PB" }, right: { firstSegmentId: "PC", secondSegmentId: "PD" }, reason: "INTERSECTING_CHORD_PRODUCT" }];
  const options = buildOptions(expected, [
    { text: `${Math.max(1, Math.abs(state.pb - state.pc))} cm`, misconceptionId: "INTERSECTING_CHORD_WRONG_PAIRING", rationale: "Pairs the segments incorrectly in the product relation." },
    { text: `${state.pa + state.pb + state.pc} cm`, misconceptionId: "USED_SUM_INSTEAD_OF_PRODUCT", rationale: "Uses additive reasoning instead of the chord product theorem." },
    { text: `${state.pa + state.pb - state.pc} cm`, misconceptionId: "ASSUMED_EQUAL_CHORDS", rationale: "Assumes the two chords have equal total lengths." },
  ], seed);
  return finalizePhase4Question({
    cpId: CP_ID, temporaryPrototypeId: "GEO-TMP-CP013-INTERSECTING-CHORDS-V1", solveMode: "findMissingIntersectingChordSegment", difficulty: "Medium", seed,
    stem: `Chords AB and CD intersect at P inside a circle. If PA = ${state.pa} cm, PB = ${state.pb} cm and PC = ${state.pc} cm, find PD.`,
    ...options,
    explanation: buildExplanation(theoremTrace, [
      "Pair the two parts of each chord. Multiply the lengths on AB and do the same on CD. The products are equal. PA × PB = PC × PD.",
      `So ${state.pa} × ${state.pb} = ${state.pc} × PD, giving PD = ${state.pa * state.pb}/${state.pc} = ${state.pd} cm.`
    ]),
    theoremTrace, proofEvents, displayedClueIds: clueIds,
    minimalityProof: proveClueMinimality(clueIds, solve, expected),
    independentVerifierResult: verifier("COORDINATE_ORACLE", passed, ["all four hidden endpoints lie exactly on one circle", "A-P-B and C-P-D are exact collinear chord orderings", `independent segment products are ${state.pa}×${state.pb} and ${state.pc}×${state.pd}`]),
    diagramModel: intersectingChordsDiagram(),
  });
}

function generateSecantSecant(seed: string): Phase4PrototypeQuestion {
  const scalePool = [1, 2, 3, 4, 5] as const;
  const scale = scalePool[variantIndex(seed, scalePool.length)]!;
  const state = { pa: 3 * scale, pb: 8 * scale, pc: 4 * scale, pd: 6 * scale } as const;
  const clueIds = ["TWO_SECANTS_FROM_EXTERNAL_P", "PA_EXTERNAL_GIVEN", "PB_WHOLE_GIVEN", "PC_EXTERNAL_GIVEN"] as const;
  const expected = `${state.pd} cm`;
  const solve = (active: ReadonlySet<string>): string | null => {
    if (!clueIds.every((clue) => active.has(clue))) return null;
    return lengthText(secantSecantMissingWhole(q(state.pa), q(state.pb), q(state.pc)));
  };
  if (solve(new Set(clueIds)) !== expected) throw new Error("Secant-secant solver mismatch");
  const oracle = new CoordinateOracle({
    O: { x: q(11 * scale, 2), y: q(17 * scale, 8) }, P: { x: q(0), y: q(0) }, A: { x: q(3 * scale), y: q(0) }, B: { x: q(8 * scale), y: q(0) },
    C: { x: q(12 * scale, 5), y: q(16 * scale, 5) }, D: { x: q(18 * scale, 5), y: q(24 * scale, 5) },
  });
  const passed = ["A", "B", "C", "D"].every((point) => oracle.pointOnCircle(point, "O", q(689 * scale * scale, 64)))
    && oracle.collinear("P", "A", "B") && oracle.collinear("P", "C", "D")
    && equals(q(state.pa * state.pb), q(state.pc * state.pd));
  const theoremTrace: TheoremId[] = ["SECANT_SECANT_POWER"];
  const proofEvents: GeoProofEvent[] = [{ kind: "SEGMENT_PRODUCT", left: { firstSegmentId: "PA", secondSegmentId: "PB" }, right: { firstSegmentId: "PC", secondSegmentId: "PD" }, reason: "SECANT_SECANT_POWER" }];
  const options = buildOptions(expected, [
    { text: `${state.pb - state.pa} cm`, misconceptionId: "USED_INTERNAL_CHORD", rationale: "Uses the inside part of the first secant as the second whole length." },
    { text: `${state.pb} cm`, misconceptionId: "COPIED_FIRST_WHOLE_SECANT", rationale: "Assumes the two whole secants are equal." },
    { text: `${state.pb + state.pc - state.pa} cm`, misconceptionId: "ASSUMED_EQUAL_INSIDE_PARTS", rationale: "Assumes both secants have equal lengths inside the circle." },
  ], seed);
  return finalizePhase4Question({
    cpId: CP_ID, temporaryPrototypeId: "GEO-TMP-CP013-SECANT-SECANT-V1", solveMode: "findMissingWholeSecant", difficulty: "Medium", seed,
    stem: `From an external point P, two secants PAB and PCD meet the same circle, with A and C the nearer points. If PA = ${state.pa} cm, PB = ${state.pb} cm, and PC = ${state.pc} cm, find the whole secant PD.`,
    ...options,
    explanation: buildExplanation(theoremTrace, [
      "PA and PC are the outside parts. PB and PD are the full lengths. Multiply each outside part by its full length.",
      `The products are equal. PA × PB = PC × PD. PD = (${state.pa} × ${state.pb}) ÷ ${state.pc} = ${state.pd} cm.`
    ]),
    theoremTrace, proofEvents, displayedClueIds: clueIds,
    minimalityProof: proveClueMinimality(clueIds, solve, expected),
    independentVerifierResult: verifier("COORDINATE_ORACLE", passed, ["A, B, C and D lie exactly on one hidden circle", "P-A-B and P-C-D are exact external secant orderings", `independent products are ${state.pa}×${state.pb} and ${state.pc}×${state.pd}`]),
    diagramModel: secantSecantDiagram(),
  });
}

function generateTangentSecant(seed: string): Phase4PrototypeQuestion {
  const scalePool = [1, 2, 3, 4, 5] as const;
  const scale = scalePool[variantIndex(seed, scalePool.length)]!;
  const state = { pa: 2 * scale, pb: 18 * scale, pt: 6 * scale } as const;
  const clueIds = ["PT_TANGENT_FROM_P", "PAB_SECANT_FROM_P", "PA_EXTERNAL_GIVEN", "PB_WHOLE_GIVEN"] as const;
  const expected = `${state.pt} cm`;
  const solve = (active: ReadonlySet<string>): string | null => {
    if (!clueIds.every((clue) => active.has(clue))) return null;
    return lengthText(tangentSecantTangentLength(q(state.pa), q(state.pb)));
  };
  if (solve(new Set(clueIds)) !== expected) throw new Error("Tangent-secant solver mismatch");
  const oracle = new CoordinateOracle({
    O: { x: q(10 * scale), y: q(0) }, P: { x: q(0), y: q(0) }, A: { x: q(2 * scale), y: q(0) }, B: { x: q(18 * scale), y: q(0) }, T: { x: q(18 * scale, 5), y: q(24 * scale, 5) },
  });
  const passed = ["A", "B", "T"].every((point) => oracle.pointOnCircle(point, "O", q(64 * scale * scale)))
    && oracle.collinear("P", "A", "B") && oracle.perpendicular("O", "T", "P", "T")
    && equals(q(state.pa * state.pb), q(state.pt * state.pt));
  const theoremTrace: TheoremId[] = ["TANGENT_SECANT_POWER"];
  const proofEvents: GeoProofEvent[] = [{ kind: "SEGMENT_PRODUCT", left: { firstSegmentId: "PT", secondSegmentId: "PT" }, right: { firstSegmentId: "PA", secondSegmentId: "PB" }, reason: "TANGENT_SECANT_POWER" }];
  const options = buildOptions(expected, [
    { text: `${(state.pa + state.pb) / 2} cm`, misconceptionId: "ARITHMETIC_MEAN", rationale: "Uses the arithmetic mean instead of the geometric mean." },
    { text: `${state.pb - state.pa} cm`, misconceptionId: "SECANT_EXTERNAL_USED_AS_WHOLE", rationale: "Uses the internal segment instead of external × whole secant." },
    { text: `${2 * state.pa} cm`, misconceptionId: "DOUBLED_EXTERNAL", rationale: "Doubles the external segment as if it were half the tangent." },
  ], seed);
  return finalizePhase4Question({
    cpId: CP_ID, temporaryPrototypeId: "GEO-TMP-CP013-TANGENT-SECANT-V1", solveMode: "findTangentFromSecantPower", difficulty: "Medium", seed,
    stem: `From an external point P, PT is tangent to a circle at T and secant PAB meets the circle first at A and then at B. If PA = ${state.pa} cm and the whole secant PB = ${state.pb} cm, find PT.`,
    ...options,
    explanation: buildExplanation(theoremTrace, [
      "For a tangent and a secant from the same external point, PT² = PA × PB, where PB is the whole secant.",
      `Take the positive square root because PT is a length. PT = √(${state.pa} × ${state.pb}) = √${state.pt * state.pt} = ${state.pt} cm.`
    ]),
    theoremTrace, proofEvents, displayedClueIds: clueIds,
    minimalityProof: proveClueMinimality(clueIds, solve, expected),
    independentVerifierResult: verifier("COORDINATE_ORACLE", passed, ["A, B and T lie exactly on one hidden circle", "P-A-B is the exact secant ordering", "OT is exactly perpendicular to PT", `PT² = ${state.pt * state.pt} = ${state.pa}×${state.pb} independently`]),
    diagramModel: tangentSecantDiagram(),
  });
}

export const GEO_CP_013_PHASE4_PROTOTYPES: readonly Phase4PrototypeDefinition[] = Object.freeze([
  { temporaryPrototypeId: "GEO-TMP-CP013-INTERSECTING-CHORDS-V1", cpId: CP_ID, solveMode: "findMissingIntersectingChordSegment", generate: generateIntersectingChords },
  { temporaryPrototypeId: "GEO-TMP-CP013-SECANT-SECANT-V1", cpId: CP_ID, solveMode: "findMissingWholeSecant", generate: generateSecantSecant },
  { temporaryPrototypeId: "GEO-TMP-CP013-TANGENT-SECANT-V1", cpId: CP_ID, solveMode: "findTangentFromSecantPower", generate: generateTangentSecant },
]);
