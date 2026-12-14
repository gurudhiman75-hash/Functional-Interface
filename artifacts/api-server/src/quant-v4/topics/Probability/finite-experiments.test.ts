import { teachingIssues } from "./shared/teaching-quality";
import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityQuestionStudioBatch } from "./question-studio-integration";
import { auditProbabilityQuestions, assertAutomatedBlockersZero } from "./shared/coverage-auditor";
import { finiteWork, enumerateFinite } from "./shared/finite-experiments";

const entries = listPrb001QuestionEntries().filter(e => e.explanationStrategyId === "FINITE_OUTCOMES");
assert.equal(entries.length, 10);
const samples = [];
for (const entry of entries) {
  const cpId = entry.cpId === "PRB-CP-002" ? "PRB-CP-002" : "PRB-CP-003";
  const questionLanguageId = entry.qlId;
  const seen = new Set<string>();
  for (let i=0; i<60; i++) {
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const seed = "diversity:" + i;
    const q = runPrb001Pipeline(cpId, { questionLanguageId, examProfile, seed });
    assert(q.validation.valid && q.independentVerification.matched, questionLanguageId);
    assert.equal(q.independentVerification.method, "DIRECT_ENUMERATION");
    assert.equal(q.difficultyBand, entry.difficulty);
    assert.equal(q.parameters.testEligibility, "INELIGIBLE");
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(new Set(q.options).size, q.options.length);
    assert(!["0","1"].includes(q.answer));
    assert.deepEqual(teachingIssues(q.explanation.lines, q.answer), [], questionLanguageId);
    const explanation = q.explanation.lines.join(" ");
    assert.doesNotMatch(explanation, /\b(?:limits?|reach(?:ed|ing)?|qualifies|upper endpoint|arithmetic condition)\b/i);
    if (q.solveMode === "findDieThresholdHit") {
      const limit = Number(q.parameters.limit);
      assert(explanation.includes(Array.from({ length: limit }, (_, i) => i+1).join(", ")));
      if (limit === 5) assert(explanation.includes("Only 6 is greater than 5"));
    }
    for (const language of ["hi","pa"] as const) {
      const view = renderProbabilityNativePreview(q,language).presentation;
      assert(view.validation.valid);
      assert.doesNotMatch(view.explanation.lines.join(" "), /सीमा|ਸੀਮਾ/);
      assert.deepEqual(view.options, q.options);
      assert.equal(view.answer,q.answer);
      assert.equal(view.explanation.lines.length,q.explanation.lines.length);
      assert(view.explanation.lines.at(-2)!.includes(q.answer));
    }
    seen.add(q.stem);
    if (!i) samples.push(q);
  }
  assert(seen.size >= 4, questionLanguageId);
  for (const language of ["en","hi","pa"] as const) {
    const batch = generateProbabilityQuestionStudioBatch({cpId,questionLanguageId,language,count:1,seed:"preview"});
    const q = batch.questions[0]!;
    assert.equal(q.questionLanguageId,questionLanguageId);
    assert.equal(q.testEligible,false);
    assert.equal(q.questionBankWritable,false);
    assert.equal(q.publiclyPublishable,false);
    if (language === "en") assert.equal(batch.generationContext.reviewStatus,"PENDING_EDITORIAL_REVIEW");
  }
}
assertAutomatedBlockersZero(auditProbabilityQuestions(samples,entries));
// A repeated triple is not an exact pair. Shared multiples count in neither exclusive list.
for (const [p,hits,total] of [
  [{finiteCase:"findPairWithSum",target:9},6,216],
  [{finiteCase:"findNeitherMultiple",upper:36,a:4,b:6},24,36],
  [{finiteCase:"findExclusiveMultiple",upper:36,a:4,b:6},9,36],
  [{finiteCase:"findSharedDay",size:5},65,125],
  [{finiteCase:"findPrizeInTwoDraws",size:8,marked:2},26,56],
] as const) {
  assert.deepEqual(enumerateFinite(p),{hits,total});
  assert.equal(finiteWork(p).hits,hits);
}
console.log("10 new entries, 600 verified questions, 1,200 native previews and 30 Studio requests passed.");
