import assert from "node:assert/strict";
import test from "node:test";
import { attachDiReview } from "./di-review";

function project(packageId: string, diSource: unknown, stimulusSvgs?: string[]) {
  const payload: Record<string, unknown> = { packageId, diSource, stimulusSvgs };
  attachDiReview(payload);
  assert.ok(!("diSource" in payload));
  return payload;
}

test("renders saved grouped data with localized labels", () => {
  const payload = project("DI-003", {
    kind: "GROUPED_BAR", title: "ਉਤਪਾਦਨ", yAxisLabel: "Units",
    series: [{ label: "A & B" }, { label: "C" }],
    points: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((category, i) =>
      ({ category, seriesA: 20 + i * 10, seriesB: 30 + i * 10 })),
  });
  const [svg] = payload.stimulusSvgs as string[];
  assert.match(svg!, /<svg/);
  assert.match(svg!, /ਉਤਪਾਦਨ/);
  assert.match(svg!, /A &amp; B/);
});

test("renders a pie without printing the missing percentage", () => {
  const payload = project("DI-005", {
    kind: "PIE", title: "Shares", totalLabel: "Total", totalValue: 500, unit: "students",
    slices: [11, 14, 20, 25, 30].map((percent, i) =>
      ({ category: String(i), displayPercent: i ? percent : "?", percent, angleDegrees: percent * 3.6 })),
  });
  const [svg] = payload.stimulusSvgs as string[];
  assert.match(svg!, />\?<\/text>/);
  assert.doesNotMatch(svg!, /11%/);
});

test("keeps both charts, handles missing inputs and leaves non-DI items alone", () => {
  const svgs = ["<svg/>", "<svg/>"];
  assert.deepEqual(project("DI-005", {}, svgs).stimulusSvgs, svgs);
  assert.equal(project("SPA-001", {}, svgs).diReview, undefined);
  assert.deepEqual(project("DI-003", { kind: "GROUPED_BAR" }).diReview, { instruction: "", unavailable: true });
});

test("projects only visible cells, localized symbols and caselet text", () => {
  const missing = project("DI-007", { kind: "MISSING_TABLE", points: [{ label: "A", seriesA: 30,
    seriesB: 9876, displaySeriesB: "?" }], aggregateCondition: { learnerText: "Find the total" } });
  assert.doesNotMatch(JSON.stringify(missing), /9876/);
  assert.match(JSON.stringify(missing), /Find the total/);
  const table = project("DI-012", { kind: "ADVANCED_MISSING_VARIABLE_TABLE",
    rows: [{label: "A", a: "x", b: "y"}], unknownSymbols: { x: "ਕ", y: "ਖ" } });
  assert.match(JSON.stringify(table), /ਕ","ਖ/);
  assert.match(JSON.stringify(project("DI-006", { kind: "CASELET", learnerText: "Five groups" })), /Five groups/);
});
