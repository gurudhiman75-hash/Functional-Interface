/**
 * Statement & Arguments exam-v2 proof: every authored issue, in every exam
 * form, has exactly one defensible answer, and the key agrees with an
 * independent reading of the hand-written strong / weak flags.
 *
 * Run: pnpm dlx tsx@4.20.6 artifacts/api-server/src/reasoning-v1/topics/Statement-and-Arguments/ARG-001/exam-v2/arg-v2-exam-standard.test.ts
 */

import assert from "node:assert/strict";
import { comboAnswer, norm, proveVxChapter, romanLines } from "../../../../shared/verbal-exam-v2/exam-standard-proof.ts";
import type { VxBuilt } from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { ArgV2Issue } from "../../../../shared/verbal-exam-v2/types.ts";
import { ARG_V2_BANK, ARG_V2_CHAPTER, ARG_V2_QL_IDS, argumentText } from "./arg-v2-render.ts";

/* ---------------------------------------------------------- bank shape */

assert.equal(new Set(ARG_V2_BANK.map((issue) => issue.id)).size, ARG_V2_BANK.length, "issue ids must be unique");
for (const issue of ARG_V2_BANK) {
  for (const lang of ["en", "hi", "pa"] as const) assert.ok(issue.issue[lang].trim(), `${issue.id}: empty ${lang} issue`);
  assert.equal(issue.args.length, 4, `${issue.id}: four arguments`);
  assert.equal(issue.args.filter((arg) => arg.side === "YES").length, 2, `${issue.id}: two YES arguments`);
  assert.ok(issue.args.some((arg) => arg.strong) && issue.args.some((arg) => !arg.strong), `${issue.id}: strong and weak arguments`);
  for (const arg of issue.args) {
    for (const lang of ["en", "hi", "pa"] as const) {
      assert.ok(arg.text[lang].trim() && arg.why[lang].trim(), `${issue.id}: empty ${lang} argument`);
      assert.ok(!/^(yes|no|हाँ|नहीं|ਹਾਂ|ਨਹੀਂ)[,\s]/iu.test(arg.text[lang]), `${issue.id}: argument text must not carry its own Yes/No`);
    }
  }
}
for (const qlId of ARG_V2_QL_IDS) assert.ok(ARG_V2_BANK.filter((issue) => issue.ql === qlId).length >= 5, `${qlId}: at least five issues`);

/* ------------------------------------------------------------- solver */

const issues = new Map(ARG_V2_BANK.map((issue) => [issue.id, issue]));

function indexOf(issue: ArgV2Issue, printed: string): number {
  const index = issue.args.findIndex((arg) => norm(argumentText(arg).en) === norm(printed));
  assert.ok(index >= 0, `${issue.id}: printed argument not in the bank: ${printed}`);
  return index;
}

function solve(built: VxBuilt): string {
  const issue = issues.get(built.sourceId)!;
  const stem = built.stem.en;
  if (built.form === "ARG_TWO_SSC" || built.form === "ARG_TWO_BANK") {
    const [a, b] = romanLines(stem).map((line) => indexOf(issue, line)) as [number, number];
    const sa = issue.args[a]!.strong;
    const sb = issue.args[b]!.strong;
    if (built.form === "ARG_TWO_BANK") {
      assert.ok(!(sa && sb && issue.args[a]!.side !== issue.args[b]!.side), `${issue.id}: banking form must not show two strong arguments on opposite sides`);
    }
    if (sa && sb) return "Both I and II are strong";
    if (sa) return "Only argument I is strong";
    if (sb) return "Only argument II is strong";
    return "Neither I nor II is strong";
  }
  if (built.form === "ARG_THREE_SSC" || built.form === "ARG_THREE_BANK") {
    const shown = romanLines(stem).map((line) => indexOf(issue, line));
    assert.equal(shown.length, 3);
    return comboAnswer(shown.map((index) => issue.args[index]!.strong));
  }
  const strong = built.options
    .map((option) => issue.args.find((arg) => norm(argumentText(arg).en) === norm(option.en)))
    .filter((arg) => arg?.strong);
  assert.equal(strong.length, 1, `${issue.id}: exactly one strong argument among the options`);
  return argumentText(strong[0]!).en;
}

const stats = proveVxChapter(ARG_V2_CHAPTER, solve);
console.log(`ARG-001 exam-v2: ${stats.rendered} questions checked across ${stats.units} issues; forms ${JSON.stringify(stats.byForm)}`);
