import assert from "node:assert/strict";
import test from "node:test";
import { coverageDeck, coverageWindow } from "./number-system-coverage";
import { NUMBER_SYSTEM_FINAL_PERMANENT_QL_IDS as ids } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/design/number-system-final-allocation-authority";

test("all QLs occur exactly once per cycle across 25-question requests", () => {
  const draws = Array.from({ length: 11 }, (_, i) => coverageWindow(i * 25, 25)).flatMap(w => w.slots);
  assert.deepEqual(draws.slice(0, 268).map(s => s.qlId).sort(), ids);
  assert.equal(new Set(coverageDeck.map(s => s.cpId)).size, 15);
  assert.equal(coverageDeck.filter(s => s.packageId === "NUM-001").length, 139);
  assert.equal(coverageDeck.filter(s => s.packageId === "NUM-002").length, 129);
  assert.deepEqual(draws.slice(268), draws.slice(0, 7));
  assert.deepEqual(coverageWindow(250, 25).progress, {start:250, end:275, covered:7, cycle:2, total:268});
  assert.equal(coverageWindow(250, 18).progress.covered, 268);
});

test("every supported batch size is distinct even at rollover", () => {
  for (let i = 0; i < coverageDeck.length; i++) {
    for (let n = 1; n <= 50; n++) {
      const { slots } = coverageWindow(i, n);
      assert.equal(new Set(slots.map(s => s.qlId)).size, n);
    }
  }
  assert.throws(() => coverageWindow(-1, 25));
  assert.throws(() => coverageWindow(0, 51));
});
