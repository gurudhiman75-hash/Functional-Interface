import { GEO_CP_001_PHASE1_PROTOTYPES } from "../GEO-001/GEO-CP-001/prototypes";
import { assertDeterministicAndShuffled, assertDiscoveryQuestion, assertPhase1, passPhase1 } from "./phase1-test-helpers";

assertPhase1(GEO_CP_001_PHASE1_PROTOTYPES.length === 2, "GEO-CP-001 must start with exactly two recommended temporary prototypes");
for (const prototype of GEO_CP_001_PHASE1_PROTOTYPES) {
  const question = prototype.generate(`phase1-cp001:${prototype.temporaryPrototypeId}`);
  assertDiscoveryQuestion(question);
  assertPhase1(question.cpId === "GEO-CP-001", `${prototype.temporaryPrototypeId}: wrong CP ownership`);
  assertPhase1(question.diagramModel !== undefined && question.stemSvg !== undefined, `${prototype.temporaryPrototypeId}: CP-001 prototype lacks semantic diagram`);
  assertPhase1(question.independentVerifierResult.oracle === "COORDINATE_ORACLE", `${prototype.temporaryPrototypeId}: CP-001 structural oracle is not coordinate-based`);
  assertPhase1((question.stemSvg?.match(/data-geo-kind="angle-mark"/g) ?? []).length >= 2, `${prototype.temporaryPrototypeId}: given/target angle marks missing`);
  assertDeterministicAndShuffled(prototype.generate, prototype.temporaryPrototypeId);
}
// Check every reachable numerical fixture and its actual drawn angle.
for (const prototype of GEO_CP_001_PHASE1_PROTOTYPES) {
  const seen = new Set<number>();
  for (let index = 0; index < 1000; index += 1) {
    const question = prototype.generate(`cp001-numeric-diagram:${index}`);
    const model = question.diagramModel!;
    const point = (id: string) => model.points.find(p => p.id === id)!;
    const a = point("A"), o = point("O"), b = point("B");
    const u = { x: a.x - o.x, y: a.y - o.y };
    const v = { x: b.x - o.x, y: b.y - o.y };
    const drawn = Math.acos((u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))) * 180 / Math.PI;
    const given = Number(question.stem.match(/∠AOB = (\d+)°/)?.[1]);
    seen.add(given);
    assertPhase1(Number.isInteger(given) && given > 0 && given < 180, "Invalid given angle");
    assertPhase1(Math.abs(drawn - given) < 1e-8, "Drawn angle does not match given angle");
    const expected = prototype.solveMode === "findVerticalAngle" ? given : 180 - given;
    assertPhase1(question.answer === `${expected}°`, "CP001 numeric answer drift");
    assertPhase1(question.options[question.correctIndex] === question.answer, "CP001 answer index drift");
  }
  assertPhase1(seen.size === 12, "CP001 numerical pool coverage incomplete");
}
passPhase1("cp001-temporary-prototypes");
