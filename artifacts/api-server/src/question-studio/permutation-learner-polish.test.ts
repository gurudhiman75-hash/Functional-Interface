import {strict as assert} from "node:assert";
import {generatePermutationEngineBatch, permutationExamGapPackages} from "./permutation-learner-polish";
import {pncReviewPackages} from "./quant-pnc-review";
import {pncCp013QuestionLanguageIds} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/exam-gap/pnc-cp013-exam-gap-v1";

const stripMath = (t: string) => t.replace(/\\\(.*?\\\)/gu, "").replace(/\$\$?[^$]*\$\$?/gu, "");
let checked = 0, latexStems = 0, nativeSteps = 0;
for (let n = 1; n <= 269; n++) for (const language of ["en", "hi", "pa"] as const) {
  const packageId = n <= 106 ? "PNC-001" : "PNC-002";
  const request = {packageId, questionLanguageId: `PNC-QL-${String(n).padStart(3, "0")}`, language, seed: "polish-check", count: 1};
  const result = generatePermutationEngineBatch(request)!;
  assert.deepEqual(result, generatePermutationEngineBatch(request));
  const q = result.questions[0];
  assert.equal(q.publiclyPublishable, false); assert.equal(q.questionBankWritable, false); assert.equal(q.testEligible, false); assert.equal(q.mockTestEligible, false);
  assert.equal(q.answer, q.options![q.correctIndex!]); assert.equal(new Set(q.options).size, 4);
  assert.ok(String(q.explanation).includes(String(q.answer).replace(/,/g, "")) || String(q.explanation).includes(String(q.answer)), `${request.questionLanguageId} ${language} answer missing`);
  assert.ok(!/\{[A-Za-z0-9_]+\}(?![\^_{}])/.test(stripMath(String(q.stem))), "unresolved placeholder");
  const lines = String(q.explanation).split("\n");
  const stepBodies = lines.filter((l) => /^\d+\. \*\*/.test(l));
  assert.equal(new Set(stepBodies).size, stepBodies.length, `${request.questionLanguageId} ${language} duplicate steps`);
  if (language !== "en") assert.ok(!/[A-Za-z]{2,}/.test(stripMath(String(q.stem)).replace(/\b[A-Z]{3,}\b/gu, "")), `${request.questionLanguageId} ${language} English in stem`);
  if (String(q.stem).includes("\\(")) latexStems++;
  if (packageId === "PNC-001" && String(q.explanation).includes("\\(")) nativeSteps++;
  checked++;
}
assert.ok(latexStems >= 20, `latex stems ${latexStems}`);
assert.equal(nativeSteps, 106 * 3);

// On-request checkpoint
assert.equal(permutationExamGapPackages()[0].packageId, "PNC-003");
assert.deepEqual(pncReviewPackages().map((p) => p.packageId), ["PNC-001", "PNC-002"]);
assert.ok(pncReviewPackages().every((p) => !p.cpIds.includes("PNC-CP-013")), "frozen packages must not list the checkpoint");
for (const ql of pncCp013QuestionLanguageIds()) for (const language of ["en", "hi", "pa"] as const) {
  const r = generatePermutationEngineBatch({packageId: "PNC-003", questionLanguageId: ql, language, seed: "gap", count: 1})!;
  const q = r.questions[0];
  assert.equal(q.canonicalProblemId, "PNC-CP-013"); assert.equal(q.publiclyPublishable, false); assert.equal(q.questionBankWritable, false);
  assert.equal(q.answer, q.options![q.correctIndex!]);
}
const mixed = generatePermutationEngineBatch({packageId: "PNC-003", count: 20, seed: "m"})!;
assert.equal(new Set(mixed.questions.map((q) => q.stem)).size, 20);
assert.throws(() => generatePermutationEngineBatch({packageId: "PNC-002", canonicalProblemId: "PNC-CP-013"}));
assert.throws(() => generatePermutationEngineBatch({packageId: "PNC-003", canonicalProblemId: "PNC-CP-001"}));
assert.equal(generatePermutationEngineBatch({packageId: "TSD-001"}), null);
console.log(JSON.stringify({status: "PASS", learnerSurfaces: checked, latexStems, checkpointQuestionLines: pncCp013QuestionLanguageIds().length}));
