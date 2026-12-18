import assert from "node:assert/strict";
import { TSD_001_BASIC_STUDIO_ROWS } from "./question-studio-adapter-cp003-cp004";
const rows = TSD_001_BASIC_STUDIO_ROWS.filter((r) => r.language === "en" && (r.cpId === "TSD-CP-001" || r.cpId === "TSD-CP-002"));
assert.equal(rows.filter(r=>r.qlId!=="TSD-QL-144").length,111);assert.equal(rows.length,117);
const WORKED = new Set(["referenceTripDistanceAtChangedConditions","referenceTripTimeAtChangedConditions","speedByProportion","unknownSegmentDistanceFromAverage","unknownRoundTripLegSpeedFromAverage","oneWayDistanceFromRoundTripData","distanceRatioFromAverageAndSpeeds"]);
let worked = 0;
for (const r of rows) {
  assert.match(r.stem, /^[A-Z0-9]/u, `capital start: ${r.stem}`);
  assert.doesNotMatch(r.stem, /\ba (?=[aeio])/u, `a/an: ${r.stem}`);
  assert.doesNotMatch(r.explanationLines.join(" "), /\\\(|\\frac|\\times/u, "no LaTeX");
  assert.equal(new Set(r.explanationLines).size, r.explanationLines.length, "no repeated lines");
  if (WORKED.has(r.solveMode)) { worked++; assert.ok(r.explanationLines.length >= 3 && r.explanationLines.slice(1).some((x) => /=/u.test(x)), `worked: ${r.qlId}`); }
}
assert.ok(worked > 0);
console.log(`cp001-cp002 worked ok (${worked} worked rows of ${rows.length})`);
