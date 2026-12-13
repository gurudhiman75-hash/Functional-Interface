import assert from "node:assert/strict";
import {
  generateDi011MixedSet,
  DI011_PAIR_KINDS,
  DI011_TASK_KINDS,
} from "./DI-011/mixed-set";
import { generateDi014RadarPieSet, DI014_TASKS } from "./DI-014/radar-pie-set";
import { localizeDi011Set } from "./DI-011/localization-review-v1";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (a: number, b: number) => {
  const g = gcd(a, b);
  return `${a / g}:${b / g}`;
};
function mentions(stem: string, categories: readonly string[]): string[] {
  const escaped = categories.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const pattern = new RegExp(
    `(?<![A-Za-z0-9])(${escaped.join("|")})(?![A-Za-z0-9])`,
    "g",
  );
  return [...stem.matchAll(pattern)].map((m) => m[1]!);
}
let mixedQuestions = 0,
  hybridQuestions = 0,
  nativeParity = 0,
  uniqueMaximumCases = 0;
const mixedTasks = new Set<string>(),
  hybridTasks = new Set<string>(),
  pairs = new Set<string>();
// Display formatting the learner sees: Indian digit grouping, at most two decimals.
const show = (v: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(v);
const showRatio = (a: number, b: number) => {
  const g = gcd(a, b);
  return `${a / g} : ${b / g}`;
};
const sum = (xs: number[]) => xs.reduce((x, y) => x + y, 0);
const argmax = (xs: number[]) => {
  const top = Math.max(...xs);
  assert.equal(xs.filter((v) => v === top).length, 1, "Ambiguous maximum");
  uniqueMaximumCases++;
  return xs.indexOf(top);
};
for (let seed = 0; seed < 1000; seed++) {
  const set = generateDi011MixedSet({
    seed: `DI-EDGE-CROSS:${seed}`,
    examProfile: seed % 2 ? "BANKING_MAINS" : "BANKING_PRELIMS",
  });
  const s = set.stimulus,
    rows = s.rows;
  pairs.add(s.pairKind);
  // Everything below is rebuilt from what the learner can read: the two
  // displays, the printed total and the printed rule. Nothing comes from the
  // generator's working values.
  const A = rows.map((r) => r.a),
    B = rows.map((r) => r.b),
    C = rows.map((r) => r.c ?? 0);
  const T = s.total ?? 0;
  const pieCount = A.map((share) => (T * share) / 100);
  const firstPart = pieCount.map((n, i) => (n * B[i]!) / (B[i]! + C[i]!));
  const secondPart = pieCount.map((n, i) => (n * C[i]!) / (B[i]! + C[i]!));
  const derived = A.map((bar, i) => (bar * B[i]!) / 100);
  const income = A.map((exp, i) => (exp * (100 + B[i]!)) / 100);
  const profit = A.map((exp, i) => (exp * B[i]!) / 100);
  const newValue = A.map((base, i) => (base * (100 + B[i]!)) / 100);
  const groupTotal = A.map((n, i) => n * B[i]!);
  for (const q of set.questions) {
    const r = q.refs;
    for (const i of r.length < 5 && !q.kind.includes("HIGHEST") ? r : [])
      assert(q.stem.toLowerCase().includes(rows[i]!.category.toLowerCase()), `${set.seed}/${q.kind}: stem does not name ${rows[i]!.category}`);
    const [a, b, c] = r as [number, number, number];
    let answer: string;
    switch (q.kind) {
      case "PT_CATEGORY_COUNT": answer = show(pieCount[a]!); break;
      case "PT_TWO_CATEGORY_GAP": answer = show(Math.abs(pieCount[a]! - pieCount[b]!)); break;
      case "PT_SPLIT_COUNT": answer = show(secondPart[a]!); break;
      case "PT_SPLIT_GAP": answer = show(Math.abs(firstPart[a]! - secondPart[a]!)); break;
      case "PT_CROSS_SPLIT_SUM": answer = show(firstPart[a]! + secondPart[b]!); break;
      case "PT_HIGHEST_SECOND": answer = rows[argmax(secondPart)]!.category; break;
      case "PT_CROSS_SPLIT_RATIO": answer = showRatio(firstPart[a]!, secondPart[b]!); break;
      case "PT_ALL_SECOND_TOTAL": answer = show(sum(secondPart)); break;
      case "PT_SPLIT_PERCENT_MORE": answer = `${show((Math.abs(secondPart[a]! - secondPart[b]!) / secondPart[b]!) * 100)}%`; break;
      case "BL_TOTAL_GAP": answer = show(A[a]! - A[b]!); break;
      case "BL_PERCENT_POINT_GAP": answer = show(B[a]! - B[b]!); break;
      case "BL_DERIVED_COUNT": answer = show(derived[a]!); break;
      case "BL_COMPLEMENT_COUNT": answer = show(A[a]! - derived[a]!); break;
      case "BL_DERIVED_SUM": answer = show(derived[a]! + derived[b]!); break;
      case "BL_HIGHEST_DERIVED": answer = rows[argmax(derived)]!.category; break;
      case "BL_DERIVED_RATIO": answer = showRatio(derived[a]!, derived[b]!); break;
      case "BL_DERIVED_PERCENT_CHANGE": assert(a < b, "percentage change must run forward in time"); answer = `${show((Math.abs(derived[b]! - derived[a]!) / derived[a]!) * 100)}%`; break;
      case "BL_DERIVED_AVERAGE": answer = show((derived[a]! + derived[b]! + derived[c]!) / 3); break;
      case "BT_EXPENDITURE_GAP": answer = show(A[a]! - A[b]!); break;
      case "BT_PROFIT_AMOUNT": answer = show(profit[a]!); break;
      case "BT_INCOME": answer = show(income[a]!); break;
      case "BT_INCOME_SUM": answer = show(income[a]! + income[b]!); break;
      case "BT_PROFIT_GAP": answer = show(profit[a]! - profit[b]!); break;
      case "BT_HIGHEST_PROFIT": answer = rows[argmax(profit)]!.category; break;
      case "BT_INCOME_RATIO": answer = showRatio(income[a]!, income[b]!); break;
      case "BT_INCOME_PERCENT_MORE": answer = `${show(((income[a]! - income[b]!) / income[b]!) * 100)}%`; break;
      case "BT_INCOME_AVERAGE": answer = show(sum(income) / 5); break;
      case "LT_BASE_GAP": answer = show(A[a]! - A[b]!); break;
      case "LT_CHANGE_AMOUNT": answer = show(Math.abs(newValue[a]! - A[a]!)); break;
      case "LT_NEW_VALUE": answer = show(newValue[a]!); break;
      case "LT_NEW_SUM": answer = show(newValue[a]! + newValue[b]!); break;
      case "LT_NEW_GAP": answer = show(newValue[a]! - newValue[b]!); break;
      case "LT_HIGHEST_NEW": answer = rows[argmax(newValue)]!.category; break;
      case "LT_NEW_RATIO": answer = showRatio(newValue[a]!, newValue[b]!); break;
      case "LT_PAIR_PERCENT_CHANGE": answer = `${show(((newValue[a]! - newValue[b]!) / newValue[b]!) * 100)}%`; break;
      case "LT_NEW_AVERAGE": answer = show(sum(newValue) / 5); break;
      case "TT_COUNT_GAP": answer = show(A[a]! - A[b]!); break;
      case "TT_GROUP_TOTAL": answer = show(groupTotal[a]!); break;
      case "TT_TOTAL_SUM": answer = show(groupTotal[a]! + groupTotal[b]!); break;
      case "TT_TOTAL_GAP": answer = show(groupTotal[a]! - groupTotal[b]!); break;
      case "TT_HIGHEST_TOTAL": answer = rows[argmax(groupTotal)]!.category; break;
      case "TT_TOTAL_RATIO": answer = showRatio(groupTotal[a]!, groupTotal[b]!); break;
      case "TT_COMBINED_AVERAGE": {
        const v = (groupTotal[a]! + groupTotal[b]!) / (A[a]! + A[b]!);
        assert.notEqual(v, (B[a]! + B[b]!) / 2, "combined average must differ from the plain average");
        answer = show(v);
        break;
      }
      case "TT_OVERALL_AVERAGE": answer = show((groupTotal[a]! + groupTotal[b]! + groupTotal[c]!) / (A[a]! + A[b]! + A[c]!)); break;
      default: throw new Error(`Unverified DI-011 question type ${q.kind}`);
    }
    assert.equal(q.answer, answer, `${set.seed}/${q.kind}: visible-data answer`);
    assert.equal(q.options[q.correctIndex], answer);
    assert(q.stem.endsWith("?"));
    assert(!/^(Find|Add|Calculate|Compare)\b/.test(q.stem));
    mixedTasks.add(q.kind);
    mixedQuestions++;
  }
  if (seed < 100)
    for (const locale of ["hi-IN", "pa-IN"] as const) {
      const native = localizeDi011Set(set, locale);
      assert.deepEqual(
        native.questions.map((q) => q.kind),
        set.questions.map((q) => q.kind),
      );
      native.questions.forEach((q, i) => {
        const source = set.questions[i]!;
        assert.equal(q.correctIndex, source.correctIndex);
        assert.equal(q.options[q.correctIndex], q.answer);
        assert(q.stem.endsWith("?"));
        const at = set.stimulus.rows.findIndex((row) => row.category === source.answer);
        if (at >= 0) assert.equal(q.answer, native.stimulus.rows[at]!.category);
        else assert.equal(q.answer, source.answer);
        nativeParity++;
      });
    }

  const hybrid = generateDi014RadarPieSet({ seed: `DI-EDGE-HYBRID:${seed}` });
  const categories = hybrid.radar.points.map((p) => p.category);
  const received = new Map(
    hybrid.radar.points.map((p) => [p.category, p.applications]),
  );
  // Recover approvals solely from visible pie shares and its printed total;
  // never read the generator's approvedCounts or its hidden rate choices.
  const approved = new Map(
    hybrid.pie.slices.map((p) => [
      p.category,
      (hybrid.pie.totalValue * p.percent) / 100,
    ]),
  );
  const rate = (c: string) => (100 * approved.get(c)!) / received.get(c)!;
  for (const q of hybrid.questions) {
    const [a, b] = mentions(q.stem, categories);
    const A = (c: string) => received.get(c)!,
      B = (c: string) => approved.get(c)!;
    let answer: number | string;
    switch (q.kind) {
      case "DIRECT_APPLICATIONS":
        answer = A(a!);
        break;
      case "APPROVED_COUNT_FROM_PIE":
        answer = B(a!);
        break;
      case "CATEGORY_GAP":
        answer = A(a!) - B(a!);
        break;
      case "CATEGORY_APPROVAL_RATE":
        answer = `${rate(a!)}%`;
        break;
      case "APPLICATION_TO_APPROVAL_RATIO":
        answer = ratio(A(a!), B(a!));
        break;
      case "TWO_CATEGORY_APPROVED_TOTAL":
        answer = B(a!) + B(b!);
        break;
      case "TWO_CATEGORY_APPLICATION_TOTAL":
        answer = A(a!) + A(b!);
        break;
      case "GROUP_APPLICATION_TO_APPROVAL_RATIO":
        answer = ratio(A(a!) + A(b!), B(a!) + B(b!));
        break;
      case "TOTAL_APPLICATION_TO_APPROVAL_RATIO":
        answer = ratio(
          [...received.values()].reduce((x, y) => x + y, 0),
          hybrid.pie.totalValue,
        );
        break;
      case "CROSS_CATEGORY_APPLICATION_APPROVAL_RATIO":
        answer = ratio(A(a!), B(b!));
        break;
      case "REJECTED_TO_APPROVED_RATIO":
        answer = ratio(A(a!) - B(a!), B(a!));
        break;
      case "TWO_CATEGORY_REJECTED_TOTAL":
        answer = A(a!) + A(b!) - B(a!) - B(b!);
        break;
      case "APPROVAL_RATE_DIFFERENCE":
        answer = `${Math.abs(rate(a!) - rate(b!))} percentage points`;
        break;
      case "HIGHEST_APPROVAL_RATE":
        answer = categories.reduce((best, c) => (rate(c) > rate(best) ? c : best));
        break;
    }
    assert.equal(
      q.answer,
      String(answer),
      `${hybrid.seed}/${q.kind}: visible-data answer`,
    );
    assert.equal(q.options[q.correctIndex], String(answer));
    hybridTasks.add(q.kind);
    hybridQuestions++;
  }
}
assert.deepEqual([...pairs].sort(), [...DI011_PAIR_KINDS].sort());
assert.deepEqual([...mixedTasks].sort(), [...DI011_TASK_KINDS].sort());
assert.deepEqual([...hybridTasks].sort(), [...DI014_TASKS].sort());
console.log(
  JSON.stringify({
    status: "PASS_DI_CROSS_CHART_INDEPENDENT_V2",
    mixedQuestions,
    hybridQuestions,
    nativeParity,
    uniqueMaximumCases,
    mixedPairKinds: [...pairs].sort(),
    mixedTaskForms: mixedTasks.size,
    hybridTaskForms: hybridTasks.size,
    visibleDataOnly: true,
  }),
);
