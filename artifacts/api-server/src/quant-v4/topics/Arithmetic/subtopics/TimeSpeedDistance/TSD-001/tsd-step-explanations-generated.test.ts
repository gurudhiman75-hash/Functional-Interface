import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../question-studio/quant-time-speed-distance";
const log = console.log; console.info = () => {}; console.log = () => {};
const WANT = ["findNthMeetingTimeOnLine", "findRepeatedMeetingCountInTimeWindow", "findThreeRunnerFirstCommonMeeting", "findSpeedRatioFromMeetingPoint", "findCircularFirstMeetingTimeSameDirection", "findSecondMeetingTimeAfterEndpointTurnaround", "findMeetingAfterBothTurnAtEndpoints"];
const seen: Record<string, number> = {};
for (const language of ["en", "hi", "pa"] as const) for (const cp of ["TSD-CP-004", "TSD-CP-005", "TSD-CP-006"]) for (const seed of ["a", "b", "c", "d"]) {
  const r: any = await generateTsdEngineBatch({ packageId: "TSD-001", canonicalProblemId: cp, checkpointId: cp, language, seed, count: 80 } as any);
  for (const q of r.questions.filter((x: any) => WANT.includes(x.taskKind))) {
    seen[q.taskKind] = (seen[q.taskKind] ?? 0) + 1;
    const lines = String(q.explanation).split(/\n\n/u);
    assert.equal(new Set(lines).size, lines.length, `repeated line ${q.taskKind}`);
    assert.ok(lines.length >= 3, `too short ${q.taskKind} ${language}: ${q.explanation}`);
    if (language !== "en") assert.ok(!/[A-Za-z]{2,}/u.test(q.explanation.replace(/m\/min|km\/h|m\/s/gu, "")), `English leak ${q.taskKind} ${language}`);
  }
}
for (const k of WANT) assert.ok((seen[k] ?? 0) > 0, `kind never generated: ${k}`);
log("tsd-step-explanations-generated ok", JSON.stringify(seen));
