import assert from "node:assert/strict";
import { auditProbabilityQuestions } from "./shared/coverage-auditor";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { listPrb002QuestionEntries } from "./PRB-002";
import { answerText } from "./shared/rational";
import { generateProbabilityParameters } from "./shared/parameter-generation";
import { buildProbabilityExperiment } from "./shared/experiment";
import { buildProbabilityEvent } from "./shared/event";
import { solveProbability } from "./shared/probability-solver";
import { generateProbabilityOptions } from "./shared/option-generator";

const entries = [...listPrb001QuestionEntries(), ...listPrb002QuestionEntries()];
assert.equal(new Set(entries.map(entry => entry.cpId)).size, 9);
for (const entry of entries) {
  for (let i = 0; i < 100; i++) {
    const seed = i === 0 ? "review" : "sweep" + i;
    const parameters = generateProbabilityParameters(entry, seed);
    const experiment = buildProbabilityExperiment(entry, parameters);
    const event = buildProbabilityEvent(entry, parameters);
    const solved = solveProbability(entry, experiment, event, parameters);
    for (const size of [4, 5] as const) {
      const { options, labels, correctIndex } = generateProbabilityOptions(entry, parameters, solved, seed, size);
      const context = [entry.qlId, seed, size].join(" ");
      assert.equal(options.length, size, context);
      assert.equal(new Set(options).size, size, context);
      assert.equal(new Set(labels).size, size, context);
      assert.equal(labels[correctIndex], "CORRECT", context);
      assert.equal(options[correctIndex], answerText(solved.answer), context);
      assert.doesNotMatch(labels.join(" "), /OFF_BY_|NEARBY_COUNT_ERROR|ONE_(EXTRA|FEWER)_|MISCOUNTED_/, context);
      if (entry.qlId === "PRB-QL-708") {
        const m = Number(parameters.men), w = Number(parameters.women);
        const r = Number(parameters.committeeSize);
        const menOnly = r === 4 ? m*(m-1)*(m-2)/6 : m*(m-1)/2;
        assert.equal(options[labels.indexOf("OMITTED_WOMEN_FACTOR")], String(menOnly), context);
        assert.equal(solved.answer.exact, BigInt(w*menOnly), context);
      }
    }
  }
}
console.log(entries.length * 200, "option sets checked");

// Four distinct labels are insufficient for a five-choice question.
const example = runPrb001Pipeline("PRB-CP-001", {
  questionLanguageId: "PRB-QL-001", seed: "review", examProfile: "BANKING_MAINS",
});
const labels = example.parameters.optionLabels as string[];
const weak = (optionLabels: string[]) => auditProbabilityQuestions(
  [{ ...example, parameters: { ...example.parameters, optionLabels } }], entries,
).weakDistractorCount;
assert.equal(weak(labels), 0);
assert.equal(weak(labels.slice(1)), 1);
const wrong = labels.flatMap((label, index) => label === "CORRECT" ? [] : [index]);
const duplicate = [...labels];
duplicate[wrong[0]!] = labels[wrong[1]!]!;
assert.equal(weak(duplicate), 1);
assert.equal(weak([...labels.slice(1), labels[0]!]), 1);
