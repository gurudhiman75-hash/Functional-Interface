import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch } from "./question-studio-runtime";
import { rational, rationalText } from "./shared/rational";
import { renderProbabilityMathText } from "./shared/math-text";

const cpId = "PRB-CP-002";
const entries = listPrb001QuestionEntries().filter(entry => entry.cpId === cpId && entry.explanationStrategyId !== "FINITE_OUTCOMES");
assert.equal(entries.length, 24);
const fraction = (a: number, b: number) => renderProbabilityMathText(rationalText(rational(a,b)));
const stems = new Set<string>();
const coinCounts = new Set(["3:2", "5:2", "4:3"]); // Existing CP-003 exact head counts.
for (const {qlId: questionLanguageId} of entries) {
  for (let i = 0; i < 60; i++) {
    const seed = `complement:${questionLanguageId}:${i}`;
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const q = runPrb001Pipeline(cpId, {seed, questionLanguageId, examProfile});
    assert(q.validation.valid && q.independentVerification.matched, seed);
    const p = q.parameters;
    assert.equal((p.mockPolicy as {effectiveDifficulty: string}).effectiveDifficulty, q.difficultyBand);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert(!["0","1"].includes(q.answer));
    assert(q.explanation.lines.at(-2)?.includes(q.answer));
    if (!i) {
      assert(!stems.has(q.stem), q.stem);
      stems.add(q.stem);
      if (q.solveMode === "findExactlyOneSuccess" || q.solveMode === "findExactlyKSuccessSmallCase") {
        const key = `${p.trials}:${p.k}`;
        assert(!coinCounts.has(key), key);
        coinCounts.add(key);
      }
    }
    if (p.trials) {
      const n = Number(p.trials), k = Number(p.k);
      let hits = 0;
      for (let bits = 0; bits < 2 ** n; bits++) {
        const heads = bits.toString(2).replaceAll("0","").length;
        switch (q.solveMode) {
          case "findAtLeastOneUsingComplement": hits += Number(heads > 0); break;
          case "findNoneProbability": hits += Number(heads === 0); break;
          case "findExactlyOneSuccess": hits += Number(heads === 1); break;
          case "findExactlyKSuccessSmallCase": hits += Number(heads === k); break;
          case "findAtMostKSuccessSmallCase": hits += Number(heads <= k); break;
          case "findAllSuccessOrNotAll": hits += Number(heads === 0 || heads === n); break;
          default: assert.fail(q.solveMode);
        }
      }
      assert.equal(q.answer, fraction(hits, 2 ** n), seed);
    } else if (p.firstDenominator) {
      const x = Number(p.firstDenominator), y = Number(p.secondDenominator);
      assert.equal(q.answer, fraction(x*y-1,x*y));
      assert(q.options.includes(fraction((x-1)*(y-1),x*y)));
      assert(q.options.includes(fraction(1,x*y)));
    } else {
      const a = Number(p.givenNumerator), b = Number(p.givenDenominator);
      assert.equal(q.answer, fraction(b-a,b));
      assert(q.options.includes(fraction(a,b)));
    }
    for (const language of ["hi","pa"] as const) {
      const preview = renderProbabilityNativePreview(q, language).presentation;
      assert(preview.validation.valid, seed);
      assert.equal(preview.answer, q.answer);
      assert.deepEqual(preview.options, q.options);
      assert.equal(preview.correctIndex, q.correctIndex);
      assert.doesNotMatch(preview.eventWording, /\bk\b/u);
      assert(preview.explanation.lines.at(-2)?.includes(q.answer));
    }
  }
  for (const language of ["en","hi","pa"] as const) {
    const request = {packageId:"PRB-001", cpId, language, questionLanguageId, count:1, seed:"cp002-studio"};
    const q = generateProbabilityStandardQuestionStudioBatch(request).questions[0]!;
    assert.equal(q.questionLanguageId, questionLanguageId);
    assert.equal(q.language, language);
    assert(q.text && q.explanation);
  }
}
for (const difficulty of ["Easy","Medium","Hard"] as const) {
  for (const language of ["en","hi","pa"] as const) {
    const request = {packageId:"PRB-001", cpId, language, difficulty, count:1, seed:"cp002-filter"};
    const q = generateProbabilityStandardQuestionStudioBatch(request).questions[0]!;
    const source = runPrb001Pipeline(cpId, {questionLanguageId:q.questionLanguageId});
    assert.equal(source.difficultyBand,difficulty);
  }
}
console.log("24 entries, 1440 generated questions, 2880 native previews and 81 Studio requests passed.");
