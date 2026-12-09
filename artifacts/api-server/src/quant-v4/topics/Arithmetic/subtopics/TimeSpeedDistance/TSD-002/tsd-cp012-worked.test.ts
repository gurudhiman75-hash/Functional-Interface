import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../question-studio/quant-time-speed-distance";
const log = console.log; console.info = () => {}; console.log = () => {};
let total = 0, worked = 0;
const KEYS = ["discreteSpeedProgramState", "periodicTravelRestProgramState", "closedTrackRaceSynthesisState"];
for (const language of ["en", "hi", "pa"] as const) for (let s = 0; s < 25; s++) {
  const r: any = await generateTsdEngineBatch({ packageId: "TSD-002", canonicalProblemId: "TSD-CP-012", checkpointId: "TSD-CP-012", language, seed: `t${s}`, count: 40 } as any);
  for (const q of r.questions.filter((x: any) => KEYS.includes(x.input.authorityKey))) {
    total++;
    const lines = String(q.explanation).split(/\n\n/u);
    assert.equal(new Set(lines).size, lines.length, `repeated line ${q.qlId}`);
    if (language !== "en") assert.ok(!/[A-Za-z]{2,}/u.test(lines.join(" ").replace(/\b(?:km\/h|m\/s|km)\b/gu, "")), `English leak ${language}: ${lines.join(" | ")}`);
    assert.ok(!/floor|ceil|mod /u.test(lines.join(" ")), `mechanical wording ${q.qlId}`);
    if (lines.filter((l) => /\d\s*[÷×−+]\s*[\d(]/u.test(l)).length >= 1) worked++;
  }
}
log("cp012 program/periodic/track worked", worked, "of", total);
assert.ok(worked / total > 0.95);
log("tsd-cp012-worked ok");
