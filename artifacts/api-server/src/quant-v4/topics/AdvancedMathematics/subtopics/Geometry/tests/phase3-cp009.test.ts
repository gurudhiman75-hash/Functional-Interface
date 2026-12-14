import { GEO_CP_009_PHASE3_PROTOTYPES } from "../GEO-001/GEO-CP-009/prototypes";
import { assertPhase3, assertPhase3DeterministicAndShuffled, assertPhase3DiscoveryQuestion, passPhase3 } from "./phase3-test-helpers";

assertPhase3(GEO_CP_009_PHASE3_PROTOTYPES.length === 4, "CP-009 Phase-3 Wave 1 count mismatch");
// Verify seeded variants from their actual mathematical givens, not a fixed seed snapshot.
function expectedFromStem(stem: string, id: string): string {
  if (id.includes("EXTERIOR-FROM-N")) {
    const n = stem.match(/regular (\d+)-sided polygon/);
    assertPhase3(Boolean(n), "Polygon exterior-angle stem must state side count");
    return `${360 / Number(n![1])}°`;
  }
  if (id.includes("N-FROM-EXTERIOR")) {
    const angle = stem.match(/exterior angle of a regular polygon is (\d+)°/);
    assertPhase3(Boolean(angle), "Polygon exterior-side count stem must state angle");
    return String(360 / Number(angle![1]));
  }
  if (id.includes("N-FROM-INTERIOR")) {
    const angle = stem.match(/interior angle of a regular polygon is (\d+)°/);
    assertPhase3(Boolean(angle), "Polygon interior-side count stem must state angle");
    return String(360 / (180 - Number(angle![1])));
  }
  const n = stem.match(/(\d+)-sided polygon/);
  assertPhase3(Boolean(n), "Polygon diagonal-count stem must state side count");
  const count = Number(n![1]);
  return String(count * (count - 3) / 2);
}
for (const prototype of GEO_CP_009_PHASE3_PROTOTYPES) {
  const question = prototype.generate(`phase3-cp009:${prototype.temporaryPrototypeId}`);
  assertPhase3DiscoveryQuestion(question);
  assertPhase3(question.cpId === "GEO-CP-009", `${prototype.temporaryPrototypeId}: wrong ownership`);
  assertPhase3(question.answer === expectedFromStem(question.stem, prototype.temporaryPrototypeId), `${prototype.temporaryPrototypeId}: answer does not match the polygon formula`);
  assertPhase3(question.diagramModel === undefined, `${prototype.temporaryPrototypeId}: polygon counting/angle prototype added a decorative diagram`);
  assertPhase3(question.independentVerifierResult.oracle !== "COORDINATE_ORACLE", `${prototype.temporaryPrototypeId}: polygon arithmetic should not pretend to need a coordinate oracle`);
  assertPhase3DeterministicAndShuffled(prototype.generate, prototype.temporaryPrototypeId);
}
// Half a turn divided by 40° or 24° used to offer 4.5 or 7.5 sides.
// Check both inverse problems, including all six regular polygons in each pool.
for (const source of ["INTERIOR", "EXTERIOR"]) {
  const id = `GEO-TMP-CP009-N-FROM-${source}-V1`;
  const prototype = GEO_CP_009_PHASE3_PROTOTYPES.find(p => p.temporaryPrototypeId === id)!;
  const covered = new Set<string>();
  for (let i = 0; i < 96; i++) {
    const q = prototype.generate(`polygon-side-count-${i}`);
    assertPhase3DiscoveryQuestion(q);
    assertPhase3(q.answer === expectedFromStem(q.stem, id), `${id}: incorrect side count for ${q.stem}`);
    for (const option of q.options) {
      assertPhase3(/^[1-9]\d*$/.test(option) && Number(option) >= 3,
        `${id}: impossible side count ${option} for ${q.stem}`);
    }
    covered.add(q.answer);
  }
  for (const n of [8, 9, 10, 12, 15, 18]) {
    assertPhase3(covered.has(String(n)), `${id}: missing ${n}-sided polygon`);
  }
}
passPhase3("cp009-polygon-wave1");
