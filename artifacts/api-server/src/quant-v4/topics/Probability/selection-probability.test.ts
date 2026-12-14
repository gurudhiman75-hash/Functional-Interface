import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";
import { renderProbabilityMathText } from "./shared/math-text";

const cpId = "PRB-CP-005";
const entries = listPrb001QuestionEntries().filter((e) => e.cpId === cpId);
assert.equal(entries.length, 26);
const stems = new Set<string>();
const batches = Array.from({ length: 60 }, () => new Set<string>());
const methods = new Map<string, string>();
for (const { qlId: questionLanguageId, solveMode } of entries) {
  const id = Number(questionLanguageId.slice(-3));
  const variations = new Set<string>();
  methods.set(
    questionLanguageId,
    [403, 404, 408, 411, 412, 416, 419, 420, 424].includes(id) ? "mixed" : solveMode,
  );
  for (let i = 0; i < 60; i++) {
    const seed = "diversity:" + i,
      examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const q = runPrb001Pipeline(cpId, { seed, questionLanguageId, examProfile });
    const p = q.parameters,
      r = Number(p.red),
      b = Number(p.blue),
      d = Number(p.draw);
    assert(q.validation.valid && q.independentVerification.matched, questionLanguageId);
    assert.equal(q.independentVerification.method, "EXACT_OUTCOME_ENUMERATION");
    assert.equal(q.difficultyBand, (p.mockPolicy as { effectiveDifficulty: string }).effectiveDifficulty);
    assert.equal(q.difficultyBand, ["", "Easy", "Medium", "Hard"][d]);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(new Set(p.optionLabels as string[]).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.doesNotMatch(q.stem, /represented|selected together|coloured stones/);
    assert.doesNotMatch(q.explanation.lines.join(" "), /limits?|reaching|rearrange|!|sample space/i);
    stems.add(q.stem);
    variations.add(q.stem);
    batches[i]!.add(q.stem);
    if (solveMode === "findMissingObjectCountFromProbability") {
      const match = q.stem.match(/\\frac\{(\d+)\}\{(\d+)\}/);
      assert(match);
      assert.equal(((r + b) * Number(match[1])) / Number(match[2]), Number(q.answer));
      assert(Number(match[1]) < r);
      assert.equal(q.explanation.visuals.length, 0);
    }
    if ([420, 424].includes(id)) assert.equal(p.exactRed, id === 420 ? 2 : 1);
    if (d === 1) assert.equal(r + b, Number(q.independentVerification.enumeratedTotalCount));
    for (const language of ["en", "hi", "pa"] as const) {
      const v = language === "en" ? q : renderProbabilityNativePreview(q, language).presentation;
      assert(v.validation.valid, questionLanguageId);
      assert.deepEqual(v.options, q.options);
      assert.equal(v.correctIndex, q.correctIndex);
      const lines = v.explanation.lines;
      assert(lines.at(-1)!.includes(q.answer) && lines.at(-2)!.includes(q.answer), questionLanguageId);
      if (d > 1) {
        assert(lines[2]!.includes(renderProbabilityMathText(`C(${r + b},${d})`)));
        assert(lines[2]!.includes(String(q.independentVerification.enumeratedTotalCount)));
        if (language === "pa") {
          assert(v.stem.includes("ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ") && v.stem.includes("ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ"));
          if (solveMode === "findAtLeastOneObjectOfType") assert(v.stem.includes("ਘੱਟੋ-ਘੱਟ"));
        }
      }
    }
  }
  assert(variations.size >= 8, questionLanguageId);
  for (const language of ["en", "hi", "pa"] as const) {
    const { questions } = batch({
      cpId,
      packageId: "PRB-001",
      language,
      questionLanguageId,
      count: 1,
      seed: "selection",
    });
    assert.equal(questions[0]?.questionLanguageId, questionLanguageId);
    assert.equal(questions[0]?.language, language);
  }
}
assert(stems.size >= 600);
for (const set of batches) assert.equal(set.size, 26);
for (let i = 0; i < 10; i++) {
  const { questions } = batch({ cpId, packageId: "PRB-001", language: "en", count: 6, seed: "diversity:" + i });
  assert.equal(new Set(questions.map((q) => methods.get(q.questionLanguageId))).size, 6);
}
console.log(
  "CP-005 passed 1,560 enumeration checks, 4,680 language views and 88 Studio batches.",
  stems.size,
  "distinct stems",
);
