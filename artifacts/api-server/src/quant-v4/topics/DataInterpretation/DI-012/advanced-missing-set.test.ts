import assert from "node:assert/strict";
import { DI012_CONTEXT_IDS, DI012_MODEL_KINDS, DI012_TASK_KINDS, generateDi012Set } from "./advanced-missing-set";
import { renderDi012TableHtml } from "./render-table";
import type { Di012Set } from "./types";

/** Recovers x and y from what a learner sees: the English table and the condition under it. */
function independentlyRecover(set: Di012Set): { x: number; y?: number } {
  const s = set.stimulus, rows = s.rows, c = s.condition;
  const at = (v: "x" | "y") => { for (const [i, r] of rows.entries()) { if (r.a === v) return { row: i, col: "a" as const }; if (r.b === v) return { row: i, col: "b" as const }; } throw new Error(`no ${v}`); };
  const knownSum = (col: "a" | "b") => rows.reduce((t, r) => t + (typeof r[col] === "number" ? (r[col] as number) : 0), 0);
  const num = (re: RegExp) => { const m = c.match(re); assert(m, `${re} not in: ${c}`); return m.slice(1).map(Number); };
  switch (s.modelKind) {
    case "SINGLE_X_TOTAL": { const [T] = num(/^Altogether, (\d+) /u); return { x: T! - knownSum(at("x").col) }; }
    case "TWO_MISSING_COLUMN_TOTALS": {
      const [TA, TB] = num(/^Altogether, (\d+) .* and (\d+) /u), byCol = { a: TA! - knownSum("a"), b: TB! - knownSum("b") };
      return { x: byCol[at("x").col], y: byCol[at("y").col] };
    }
    case "AVERAGE_CONSTRAINED": { const [avg] = num(/^On average, (\d+) /u); return { x: avg! * 5 - knownSum(at("x").col) }; }
    case "MISSING_RATE": {
      const [pct] = num(/^(\d+)% of /u), cell = at("x"), r = rows[cell.row]!;
      return { x: cell.col === "a" ? (r.b as number) * 100 / pct! : (r.a as number) * pct! / 100 };
    }
    case "X_Y_SUM_DIFFERENCE": {
      const m = c.match(/^x \+ y = (\d+), and x is (\d+) (more|less) than y\.$/u); assert(m, c);
      const S = Number(m[1]), D = Number(m[2]) * (m[3] === "more" ? 1 : -1);
      return { x: (S + D) / 2, y: (S - D) / 2 };
    }
    case "X_Y_RATIO_TOTAL": { const [p, q, S] = num(/^x : y = (\d+) : (\d+), and x \+ y = (\d+)\.$/u); return { x: S! * p! / (p! + q!), y: S! * q! / (p! + q!) }; }
    case "CHAINED_RECOVERY": {
      const m = c.match(/^x is (\d+) (more|less) than the number of .* (?:at|in|on) (?:the )?(.+?)(?: branch| centre)?, and y is (\d+) (more|less) than x\.$/u); assert(m, c);
      const xCell = at("x"), refRow = rows.findIndex((r) => r.label === m[3]); assert(refRow >= 0, `reference row ${m[3]}`);
      const x = (rows[refRow]![xCell.col] as number) + Number(m[1]) * (m[2] === "more" ? 1 : -1);
      return { x, y: x + Number(m[4]) * (m[5] === "more" ? 1 : -1) };
    }
  }
}

const models = new Set<string>(), tasks = new Set<string>(), contexts = new Set<string>();
let questions = 0;
for (let i = 0; i < 600; i++) {
  const seed = `DI-012-STRESS-${i}`, examProfile = i % 2 ? "BANKING_MAINS" as const : "BANKING_PRELIMS" as const;
  const set = generateDi012Set({ seed, examProfile });
  assert.deepEqual(generateDi012Set({ seed, examProfile }), set, `${seed}: deterministic replay failed`);
  const rec = independentlyRecover(set);
  assert.equal(rec.x, set.solution.x, `${seed}: independently recovered x differs`);
  if (set.solution.y !== undefined) assert.equal(rec.y, set.solution.y, `${seed}: independently recovered y differs`);
  for (const [a, b] of set.fullTable) { assert(b > 0 && b < a, `${seed}: B must stay below A`); assert.equal((b * 100) % a, 0, `${seed}: row percentage not exact`); }
  assert.deepEqual(set.questions.map((q) => q.difficulty), ["Easy", "Medium", "Medium", "Hard", "Hard"]);
  assert.equal(new Set(set.questions.map((q) => q.kind)).size, 5, `${seed}: repeated question kind`);
  const html = renderDi012TableHtml(set.stimulus);
  assert(html.includes(set.stimulus.title) && html.includes(set.stimulus.condition));
  assert(html.includes(">x<"), `${seed}: x missing from the table`);
  if (set.solution.y !== undefined) assert(html.includes(">y<"), `${seed}: y missing from the table`);
  for (const row of set.stimulus.rows) assert(!/^(?:Branch|Unit|Item|Zone|Batch) [A-Z]$|^[A-Z]$/u.test(row.label), `${seed}: letter label ${row.label}`);
  models.add(set.stimulus.modelKind); contexts.add(set.stimulus.contextId);
  for (const q of set.questions) {
    questions++; tasks.add(q.kind);
    assert.equal(q.options.length, 5); assert.equal(new Set(q.options).size, 5, `${seed}: duplicate options`);
    assert.equal(q.options[q.correctIndex], q.answer, `${seed}: answer/index drift`);
    assert(!/\.\d/u.test(q.answer), `${seed}: decimal answer ${q.answer}`);
    assert(!q.options.some((o) => o === "1:1"), `${seed}: 1:1 distractor`);
    assert(q.stem.endsWith("?"), `${seed}: stem is not a question: ${q.stem}`);
    assert.doesNotMatch(q.stem + q.explanation.steps.join(" "), /approximately|≈|nearest/iu, `${seed}: approximate wording`);
    assert.doesNotMatch(q.stem, /^(?:Find|Add|Compare|Calculate)\b|^What is the value of [xy]\?|after recover|recover .* first/iu, `${seed}: ${q.stem}`);
    assert(/[=−÷×]/u.test(q.explanation.steps.join(" ")), `${seed}: explanation is not worked`);
    const last = q.explanation.steps.at(-1)!.replace(/\s/gu, "");
    assert(last.includes(q.answer.replace(/\s/gu, "")) || (q.answer.includes(":") && last.includes(q.answer.replace(":", ":"))), `${seed}/${q.kind}: last step lacks the answer ${q.answer}: ${last}`);
    if (q.kind === "ROW_PERCENT") assert(q.answer.endsWith("%") && q.options.every((o) => o.endsWith("%")));
  }
}
assert.deepEqual([...models].sort(), [...DI012_MODEL_KINDS].sort(), "Not every model was exercised.");
assert.deepEqual([...tasks].sort(), [...DI012_TASK_KINDS].sort(), "Not every question kind was exercised.");
assert.deepEqual([...contexts].sort(), [...DI012_CONTEXT_IDS].sort(), "Not every context was exercised.");
console.log("PASS_DI_012_ADVANCED_MISSING_V2_EXACT", JSON.stringify({ sets: 600, questions, models: models.size, tasks: tasks.size, contexts: contexts.size, independentRecovery: true }));
