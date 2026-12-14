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

test("CP-007 asks for the keyed terms and never turns endpoint ratios into amounts", () => {
  for (const questionLanguageId of getRap002QuestionLanguageIds("RAP-CP-007")) {
    for (const language of LANGUAGES) {
      for (let i = 0; i < 15; i++) {
        const pkg = runRap002Pipeline("RAP-CP-007", { questionLanguageId, language, seed: "chain:" + i });
        const v = pkg.parameters.variables;
        const question = pkg.stem.split(/[.।]/).at(-1)!;
        const work = pkg.explanation.lines.join(" ");
        if (v.targetPair) {
          const pair = String(v.targetPair);
          assert.ok(question.includes(pair.split("").join(":")), pkg.stem);
          if (pair === "BD") assert.doesNotMatch(pkg.stem + work, /A:B/);
          if (pair === "AC") assert.doesNotMatch(pkg.stem + work, /C:D/);
        } else if (pkg.parameters.taskKind === "missingChainRatio") {
          assert.match(question, /A:B:C/);
          assert.doesNotMatch(pkg.stem, /(?:^|\s)[AC]\s*=/);
          const b = Number(pkg.solver.answerValue);
          const a = b * Number(v.ratioA1) / Number(v.ratioB1);
          const c = b * Number(v.ratioC2) / Number(v.ratioB2);
          assert.ok([a, b, c].every(Number.isSafeInteger));
          const gcd = (x: number, y: number): number => y ? gcd(y, x % y) : x;
          assert.equal(gcd(gcd(a, b), c), 1);
        } else {
          assert.match(question, /A:B:C:D/);
        }
      }
    }
  }
});

test("CP-008 uses the stated amount and names the requested share in every language", () => {
  for (const language of LANGUAGES) {
    for (const id of getRap002QuestionLanguageIds("RAP-CP-008")) {
      const n = Number(id.slice(-3));
      for (const seed of ["reverse:0", "reverse:7", "reverse:42"]) {
        const pkg = runRap002Pipeline("RAP-CP-008", { language, questionLanguageId: id, seed });
        const v = pkg.parameters.variables;
        const a = Number(v.ratioA1) * Number(v.ratioB2);
        const b = Number(v.ratioB1) * Number(v.ratioB2);
        const c = Number(v.ratioB1) * Number(v.ratioC2);
        const given = [301, 307].includes(n) ? "valueA"
          : [302, 308].includes(n) ? "valueC"
          : [305, 311].includes(n) ? "valueDifference"
          : [306, 310].includes(n) ? "totalValue" : "valueB";
        const target = n === 303 ? "A" : [304, 309].includes(n) ? "C" : "B";
        const parts = { valueA: a, valueB: b, valueC: c, valueDifference: Math.abs(a - c), totalValue: a + b + c };
        const wanted = { A: a, B: b, C: c }[target];
        assert.equal(Number(pkg.solver.answerValue) * parts[given], Number(v[given]) * wanted);
        assert.ok(pkg.stem.includes(String(v[given])), pkg.stem);
        assert.ok(pkg.stem.split(/[.।]/).at(-1)!.includes(target), pkg.stem);
        assert.ok(pkg.stem.endsWith("?"), pkg.stem);
        const work = pkg.explanation.lines.join(" ");
        if (n === 308) assert.doesNotMatch(pkg.stem + work, /\bA\b/);
        if (n === 311) assert.doesNotMatch(pkg.stem, /A \+ B \+ C/);
      }
    }
  }
});

test("CP-009 states all givens and asks for the correct type of answer", () => {
  for (const questionLanguageId of getRap002QuestionLanguageIds("RAP-CP-009")) {
    for (const language of LANGUAGES) {
      for (const seed of ["change:1", "change:14", "change:87"]) {
        const q = runRap002Pipeline("RAP-CP-009", { language, questionLanguageId, seed });
        const numbers = q.stem.match(/\d+/g) ?? [];
        for (const value of Object.values(q.parameters.variables)) {
          if (typeof value === "number") assert.ok(numbers.includes(String(value)), q.stem);
        }
        const ask = q.stem.split(/[.।]/).at(-1)!;
        assert.ok(ask.endsWith("?"), q.stem);
        assert.equal(/\bratio\b|अनुपात|ਅਨੁਪਾਤ/i.test(ask), q.solver.answerType === "RATIO", q.stem);
        const { transferDirection, transferValue } = q.parameters.variables;
        if (transferValue !== undefined) {
          const [from, to] = transferDirection === "A_TO_B" ? ["A", "B"] : ["B", "A"];
          const change = q.stem.split(/[.।]/).find(line => line.match(/\d+/g)?.includes(String(transferValue)))!;
          assert.ok(change.includes(from!) && change.includes(to!), q.stem);
        }
      }
    }
  }
});
