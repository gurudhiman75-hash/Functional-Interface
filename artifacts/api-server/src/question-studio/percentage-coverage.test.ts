import assert from "node:assert/strict";
import { test } from "node:test";
import { percentageDeck, percentageWindow } from "./percentage-coverage";

test("PCT-ALL keeps each package's QLs distinct across all checkpoints", () => {
  const counts = new Map<string, number>();
  for (const slot of percentageDeck) {
    assert.equal(slot.coverageId, slot.packageId + "/" + slot.qlId);
    counts.set(slot.packageId, (counts.get(slot.packageId) ?? 0) + 1);
  }
  assert.deepEqual(Object.fromEntries(counts), {
    "PCT-001": 350, "PCT-002": 150, "PCT-003": 150, "PCT-004": 150,
    "PCT-005": 150, "PCT-006": 500, "PCT-007": 514,
  });
  assert.equal(new Set(percentageDeck.map(s => s.packageId + "/" + s.cpId)).size, 66);
  assert.equal(new Set(percentageWindow(0, 10).slots.map(s => s.packageId)).size, 7);
});

test("consecutive editors can finish a full cycle without repeating any owned QL", () => {
  const seen = new Set<string>();
  let cursor = 0;
  const total = percentageDeck.length;
  while (cursor < total) {
    const { slots, progress } = percentageWindow(cursor, Math.min(37, total - cursor));
    assert.equal(progress.start, cursor);
    assert.equal(progress.cycle, 1);
    for (const slot of slots) {
      assert.ok(!seen.has(slot.coverageId));
      seen.add(slot.coverageId);
    }
    cursor = progress.end;
    assert.equal(progress.covered, seen.size);
  }
  assert.equal(seen.size, total);
  assert.deepEqual(percentageWindow(total, 0).progress, { start: total, end: total, covered: total, total, cycle: 1 });
  const rollover = percentageWindow(total - 2, 5);
  assert.deepEqual(rollover.slots, [...percentageDeck.slice(-2), ...percentageDeck.slice(0, 3)]);
  assert.equal(rollover.progress.cycle, 2);
  assert.equal(rollover.progress.covered, 3);
});

test("invalid cursors and batch sizes fail before selection", () => {
  for (const start of [-1, 1.5, NaN, Number.MAX_SAFE_INTEGER]) assert.throws(() => percentageWindow(start, 1));
  for (const count of [-1, 1.5, 51, Infinity]) assert.throws(() => percentageWindow(0, count));
});
