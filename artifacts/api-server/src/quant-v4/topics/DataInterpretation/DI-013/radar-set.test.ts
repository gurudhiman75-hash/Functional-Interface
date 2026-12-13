import assert from "node:assert/strict";
import { DI013_CONTEXT_IDS, DI013_TASKS, generateDi013RadarSet } from "./radar-set";
import { renderDi013RadarSvg } from "./radar-svg";
import type { Di013Question, Di013Set } from "./types";

/* Independent oracle: recompute every answer from the plotted points the question names. */
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const ratio = (a: number, b: number) => `${a / gcd(a, b)}:${b / gcd(a, b)}`;
function oracle(set: Di013Set, q: Di013Question): string {
  const P = set.stimulus.points, A = P.map((p) => p.seriesA), B = P.map((p) => p.seriesB);
  const at = (s: "A" | "B", c: number) => (s === "A" ? A[c]! : B[c]!);
  const e = q.evidence, sum = (v: number[]) => v.reduce((x, y) => x + y, 0), TA = sum(A), TB = sum(B);
  e.categories.forEach((c, k) => { if (e.categories.length === e.values.length && e.series.length === e.values.length) assert.equal(at(e.series[k]!, c), e.values[k], `${set.seed}: evidence does not match the chart`); });
  switch (q.kind) {
    case "DIRECT_VALUE": return String(at(e.series[0]!, e.categories[0]!));
    case "SAME_CATEGORY_DIFFERENCE": return String(Math.abs(A[e.categories[0]!]! - B[e.categories[0]!]!));
    case "SERIES_MAXIMUM": { const v = e.series[0] === "A" ? A : B; return P[v.indexOf(Math.max(...v))]!.category; }
    case "SAME_CATEGORY_TOTAL": return String(A[e.categories[0]!]! + B[e.categories[0]!]!);
    case "WITHIN_SERIES_RATIO": case "CROSS_SERIES_RATIO": return ratio(at(e.series[0]!, e.categories[0]!), at(e.series[1]!, e.categories[1]!));
    case "PERCENT_CHANGE": { const c = e.categories[0]!; return `${(Math.abs(B[c]! - A[c]!) * 100) / A[c]!}%`; }
    case "SUBSET_AVERAGE": { const v = e.categories.map((c, k) => at(e.series[k]!, c)); return String(sum(v) / v.length); }
    case "COUNT_INCREASED": return String(A.filter((a, i) => B[i]! > a).length);
    case "PERCENT_MORE_THAN": { const a = at(e.series[0]!, e.categories[0]!), b = at(e.series[1]!, e.categories[1]!); return `${((a - b) * 100) / b}%`; }
    case "SERIES_TOTAL_DIFFERENCE": return String(Math.abs(TA - TB));
    case "TOTAL_SERIES_RATIO": return ratio(TA, TB);
    case "GROUP_RATIO": { const [i, j, k, l] = e.categories; return ratio(A[i!]! + A[j!]!, B[k!]! + B[l!]!); }
    case "SHARE_OF_TOTAL": {
      const s = e.series[0]!, T = s === "A" ? TA : TB, named = P.findIndex((p) => q.stem.includes(p.category));
      return `${(at(s, named) * 100) / T}%`;
    }
    case "TOTAL_PERCENT_CHANGE": return `${(Math.abs(TB - TA) * 100) / TA}%`;
  }
}

const tasks = new Set<string>(), contexts = new Set<string>(); let questions = 0;
for (let i = 0; i < 600; i++) {
  const seed = `DI-013-STRESS-${i}`, profile = i % 2 ? "BANKING_MAINS" : "BANKING_PRELIMS";
  const set = generateDi013RadarSet({ seed, examProfile: profile });
  assert.deepEqual(set, generateDi013RadarSet({ seed, examProfile: profile }), `${seed}: replay drift`);
  assert.deepEqual(set.questions.map((q) => q.difficulty), ["Easy", "Medium", "Medium", "Hard", "Hard"]);
  assert.equal(new Set(set.questions.map((q) => q.kind)).size, 5, `${seed}: repeated question type`);
  assert.equal(set.stimulus.points.length, 6);
  const svg = renderDi013RadarSvg(set.stimulus);
  for (const tick of set.stimulus.radialTicks.filter((t) => t > 0)) assert(svg.includes(`data-radial-label="${tick}"`));
  for (const point of set.stimulus.points) {
    assert(set.stimulus.radialTicks.includes(point.seriesA), `${seed}: point off the labelled rings`);
    assert(set.stimulus.radialTicks.includes(point.seriesB), `${seed}: point off the labelled rings`);
    assert(svg.includes(point.category));
    assert(svg.includes(`data-value="${point.seriesA}"`) && svg.includes(`data-value="${point.seriesB}"`));
  }
  assert.doesNotMatch(set.stimulus.title + set.stimulus.points.map((p) => p.category).join(" "), /\b(?:Product|Branch|Team|Course|Warehouse|Scheme|Year|Period) [A-Z1-9]\b/u);
  contexts.add(set.stimulus.contextId);
  for (const q of set.questions) {
    questions++; tasks.add(q.kind);
    assert.equal(q.options.length, 5); assert.equal(new Set(q.options).size, 5, `${seed}: duplicate options`);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(q.answer, oracle(set, q), `${seed} ${q.kind}: answer disagrees with the chart`);
    assert.doesNotMatch(q.answer, /\./u, `${seed}: inexact answer`);
    assert.doesNotMatch(q.stem, /\b(?:approximately|nearly|about|value|category)\b/iu, `${seed}: vague stem: ${q.stem}`);
    assert(q.stem.endsWith("?"), `${seed}: not a question: ${q.stem}`);
    assert.doesNotMatch(q.explanation.keyIdea, /^(?:Read|Look)\b/u);
    const last = q.explanation.steps[q.explanation.steps.length - 1]!;
    assert(last.replace(/\s/gu, "").includes(q.answer.replace(/\s/gu, "")), `${seed} ${q.kind}: last step does not state the answer`);
  }
}
assert.deepEqual([...tasks].sort(), [...DI013_TASKS].sort());
assert.deepEqual([...contexts].sort(), [...DI013_CONTEXT_IDS].sort());
console.log("PASS_DI_013_RADAR_NATIVE_V2", JSON.stringify({ sets: 600, questions, tasks: tasks.size, contexts: contexts.size }));
