import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";
import { renderProbabilityMathText } from "./shared/math-text";

const cpId = "PRB-CP-004";
const entries = listPrb001QuestionEntries().filter((e) => e.cpId === cpId);
const modes = new Map(entries.map((e) => [e.qlId, e.solveMode]));
const expected = [
  "1/13",
  "1/4",
  "1/2",
  "3/13",
  "4/13",
  "3/4",
  "1/52",
  "4",
  "1/13",
  "1/4",
  "1/2",
  "3/13",
  "4/13",
  "3/4",
  "1/52",
  "13",
  "1/13",
  "1/4",
  "9/26",
  "3/26",
  "15/52",
  "9/13",
  "1/26",
  "12",
];
assert.equal(entries.length, 24);
const stems = new Set<string>();
for (const { qlId: questionLanguageId } of entries) {
  const id = Number(questionLanguageId.slice(-3));
  for (let i = 0; i < 60; i++) {
    const seed = "diversity:" + i;
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const q = runPrb001Pipeline(cpId, { questionLanguageId, seed, examProfile });
    stems.add(q.stem);
    assert.equal(q.answer, renderProbabilityMathText(expected[id - 301]!), questionLanguageId);
    assert(q.validation.valid && q.independentVerification.matched, questionLanguageId);
    assert.equal(q.independentVerification.enumeratedTotalCount, "52");
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    const policy = q.parameters.mockPolicy as { effectiveDifficulty: string; eligible: boolean };
    assert.equal(policy.effectiveDifficulty, q.difficultyBand);
    if (id === 316 || id >= 319) assert(!policy.eligible && q.parameters.testEligibility === "INELIGIBLE");
    if (id === 305 || id === 313) assert(q.options.includes(renderProbabilityMathText("17/52")));
    assert.doesNotMatch(q.stem, /colour class|drawing not|12 face cards|satisfy this condition/);
    assert.doesNotMatch(q.explanation.lines.join(" "), /\b(limits?|reaching|canonical|overlap)\b/i);
    for (const language of ["en", "hi", "pa"] as const) {
      const view = language === "en" ? q : renderProbabilityNativePreview(q, language).presentation;
      assert(view.validation.valid, questionLanguageId);
      assert.deepEqual(view.options, q.options);
      assert.equal(view.correctIndex, q.correctIndex);
      const lines = view.explanation.lines;
      assert.doesNotMatch([view.stem, ...lines].join(" "), /ਸੂਟ|ਨਿਸ਼ਾਨ|सूट/u);
      if (language === "pa" && q.parameters.cardCase === "suit") assert(lines[0]!.includes("4 ਕਿਸਮਾਂ ਦੇ ਹੁੰਦੇ ਹਨ — ਹੁਕਮ, ਚਿੜੀ, ਪਾਨ ਅਤੇ ਇੱਟ"));
      assert.equal(lines.length, q.explanation.lines.length);
      assert(lines.at(-2)!.includes(q.answer) && lines.at(-1)!.includes(q.answer), questionLanguageId);
      assert(!lines.join(" ").includes(q.answer + " = " + q.answer));
      assert.doesNotMatch(view.stem + lines.join(" "), /undefined|NaN/);
    }
  }
  for (const language of ["en", "hi", "pa"] as const) {
    const { questions } = batch({
      packageId: "PRB-001",
      cpId,
      language,
      questionLanguageId,
      count: 1,
      seed: "cards",
    });
    assert.equal(questions[0]?.questionLanguageId, questionLanguageId);
    assert.equal(questions[0]?.language, language);
  }
}
assert(stems.size >= 100);
for (let i = 0; i < 10; i++) {
  const { questions } = batch({ cpId, packageId: "PRB-001", language: "en", count: 6, seed: "diversity:" + i });
  assert.equal(new Set(questions.map((q) => modes.get(q.questionLanguageId))).size, 6);
}
console.log(
  "CP-004 passed 1,440 deck checks, 4,320 language views and 82 Studio batches.",
  stems.size,
  "unique stems",
);
