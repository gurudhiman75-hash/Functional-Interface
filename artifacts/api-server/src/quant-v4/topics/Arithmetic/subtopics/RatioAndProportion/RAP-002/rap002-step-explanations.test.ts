import assert from "node:assert/strict";
import test from "node:test";
import { getRap002ActiveCanonicalProblemIds, getRap002QuestionLanguageIds } from "./library";
import { runRap002Pipeline } from "./pipeline";
import { buildRap002StepExplanation } from "./rap002-step-explanations";

const LANGUAGES = ["en", "hi", "pa"] as const;
const SEEDS = 6;

function proseOf(text: string) {
  return text.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/[0-9%₹{}.,:;!?()\-+/=\[\]$|×÷∝]/g, " ").replace(/\s+/g, " ").trim();
}

test("RAP-002 step explanations cover every question style in all three languages", () => {
  let checked = 0;
  for (const cpId of getRap002ActiveCanonicalProblemIds()) {
    for (const qlId of getRap002QuestionLanguageIds(cpId)) {
      for (const language of LANGUAGES) {
        for (let index = 0; index < SEEDS; index += 1) {
          const pkg = runRap002Pipeline(cpId, { language, questionLanguageId: qlId, seed: `rap-002-steps:${language}:${qlId}:${index}` });
          const steps = buildRap002StepExplanation(pkg.parameters, pkg.solver);
          assert.ok(steps, `${language}:${qlId}:${index} fell back to the generic explanation`);
          checked += 1;
        }
      }
    }
  }
  assert.ok(checked > 1000, `checked only ${checked}`);
});

test("RAP-002 step explanations are specific, plain and independent per language", () => {
  for (const cpId of getRap002ActiveCanonicalProblemIds()) {
    for (const qlId of getRap002QuestionLanguageIds(cpId)) {
      for (const language of LANGUAGES) {
        for (let index = 0; index < 3; index += 1) {
          const pkg = runRap002Pipeline(cpId, { language, questionLanguageId: qlId, seed: `rap-002-steps-q:${language}:${qlId}:${index}` });
          const lines = pkg.explanation.lines.filter((line) => line.trim());
          const joined = lines.join("\n");
          const tag = `${language}:${qlId}:${index}`;

          // uses the question's own numbers, not just words
          const given = Object.values(pkg.parameters.variables).filter((value) => typeof value === "number").map(String);
          const used = given.filter((value) => new RegExp(`(^|[^0-9])${value}([^0-9]|$)`).test(joined));
          assert.ok(used.length >= 2 || given.length < 2, `${tag}: explanation does not use the question's numbers`);

          // no repeated lines, no unresolved placeholders, no tool-style math text
          assert.equal(new Set(lines).size, lines.length, `${tag}: repeated line`);
          assert.ok(!/\{[A-Za-z]{2,}\}|undefined|NaN|Infinity|\\text\{|×1[^0-9]/.test(joined), `${tag}: leak in ${joined}`);

          // a worked explanation has at least two arithmetic or reasoning steps and a closing line
          assert.ok(lines.length >= 3, `${tag}: too short`);

          // Hindi and Punjabi prose has no English words
          if (language !== "en") assert.ok(!/[A-Za-z]{2,}/.test(proseOf(joined)), `${tag}: English words in ${joined}`);
        }
      }
    }
  }
});

test("RAP-002 step explanations state the same final answer as the solver", () => {
  for (const cpId of getRap002ActiveCanonicalProblemIds()) {
    for (const qlId of getRap002QuestionLanguageIds(cpId)) {
      for (const language of LANGUAGES) {
        const pkg = runRap002Pipeline(cpId, { language, questionLanguageId: qlId, seed: `rap-002-steps-a:${language}:${qlId}` });
        if (pkg.solver.answerType === "LOGIC") continue;
        const last = pkg.explanation.lines.filter((line) => line.trim()).at(-1)!;
        assert.ok(last.includes(String(pkg.solver.answerValue)), `${language}:${qlId}: last line "${last}" misses ${pkg.solver.answerValue}`);
      }
    }
  }
});

test("RAP-002 chain equivalence answers match an independent cross-multiplication check", () => {
  let equivalent = 0;
  let different = 0;
  for (const qlId of ["RAP-QL-705", "RAP-QL-718"]) {
    for (let index = 0; index < 60; index += 1) {
      const pkg = runRap002Pipeline("RAP-CP-012", { language: "en", questionLanguageId: qlId, seed: `rap-002-equiv:${qlId}:${index}` });
      const v = pkg.parameters.variables;
      // A:B = a1:b1 and B:C = b2:c2 give A:C = (a1*b2):(b1*c2); it equals endpointA:endpointC when the cross products match.
      const truth = Number(v.ratioA1) * Number(v.ratioB2) * Number(v.endpointC) === Number(v.ratioB1) * Number(v.ratioC2) * Number(v.endpointA);
      assert.equal(String(pkg.solver.answerValue), truth ? "Equivalent" : "Not equivalent", `${qlId}:${index} ${pkg.stem}`);
      if (truth) equivalent += 1; else different += 1;
    }
  }
  assert.ok(equivalent > 20 && different > 20, `answers are lopsided: ${equivalent} equivalent, ${different} not`);
});
