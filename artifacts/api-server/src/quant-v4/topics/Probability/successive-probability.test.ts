import assert from "node:assert/strict";
import { listPrb002QuestionEntries, runPrb002Pipeline } from "./PRB-002";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";
import { drawFamily } from "./shared/successive-steps";
import { renderProbabilityMathText } from "./shared/math-text";
import { rational, rationalText } from "./shared/rational";
const cpId = "PRB-CP-006",
  packageId = "PRB-002";
const entries = listPrb002QuestionEntries().filter((e) => e.cpId === cpId);
assert.equal(entries.length, 24);
const families = new Map(entries.map((e) => [e.qlId, drawFamily(e.solveMode)]));
const all = new Set<string>(),
  bands = { Easy: 0, Medium: 0, Hard: 0 };
const bySeed = Array.from({ length: 60 }, () => new Set<string>());
for (const { qlId: questionLanguageId, replacementPolicy } of entries) {
  const seen = new Set<string>();
  const family = families.get(questionLanguageId)!;
  const replace = replacementPolicy === "WITH_REPLACEMENT";
  for (let i = 0; i < 60; i++) {
    const seed = "diversity:" + i,
      examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const q = runPrb002Pipeline(cpId, { seed, examProfile, questionLanguageId });
    const p = q.parameters,
      r = Number(p.red),
      b = Number(p.blue),
      n = r + b;
    if (!i) bands[q.difficultyBand]++;
    all.add(q.stem);
    seen.add(q.stem);
    bySeed[i]!.add(q.stem);
    assert(q.validation.valid && q.independentVerification.matched, questionLanguageId);
    assert.equal(q.independentVerification.method, "EXACT_OUTCOME_ENUMERATION");
    assert.equal(Number(q.independentVerification.enumeratedTotalCount), n * (replace ? n : n - 1));
    assert.equal(q.difficultyBand, (p.mockPolicy as { effectiveDifficulty: string }).effectiveDifficulty);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(new Set(p.optionLabels as string[]).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    // With replacement there are n choices again. Otherwise remove the first object.
    function expected(returnFirst: boolean) {
      const m = returnFirst ? n : n - 1;
      const count =
        family === "ordered"
          ? r * b
          : family === "same"
            ? n * m - 2 * r * b
            : family === "different"
              ? 2 * r * b
              : family === "atLeast"
                ? r * (m + b)
                : r * (m - b);
      return renderProbabilityMathText(rationalText(rational(count, n * m)));
    }
    assert.equal(q.answer, expected(replace));
    assert(q.options.includes(expected(!replace)));
    for (const language of ["en", "hi", "pa"] as const) {
      const v = language === "en" ? q : renderProbabilityNativePreview(q, language).presentation;
      assert(v.validation.valid);
      assert.deepEqual(v.options, q.options);
      assert.equal(v.correctIndex, q.correctIndex);
      const lines = v.explanation.lines;
      assert(lines.at(-1)!.includes(q.answer) && lines.at(-2)!.includes(q.answer), questionLanguageId);
      assert.doesNotMatch(lines.join(" "), /mutually exclusive|limits?|reaching|undefined|NaN/i);
      if (!replace) assert(lines.join(" ").includes(`${n} - 1 = ${n - 1}`));
      if (language === "pa") {
        assert(v.stem.includes(replace ? "ਵਾਪਸ ਰੱਖ ਕੇ" : "ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ"));
        if (family === "atLeast") assert(v.stem.includes("ਘੱਟੋ-ਘੱਟ"));
      }
    }
  }
  assert(seen.size >= 12, questionLanguageId);
  for (const language of ["en", "hi", "pa"] as const) {
    const q = batch({ cpId, packageId, language, questionLanguageId, count: 1, seed: "successive" }).questions[0]!;
    assert.equal(q.questionLanguageId, questionLanguageId);
    assert.equal(q.language, language);
  }
}
assert.deepEqual(bands, { Easy: 6, Medium: 12, Hard: 6 });
for (const set of bySeed) assert.equal(set.size, 24);
for (let i = 0; i < 10; i++) {
  const { questions } = batch({ cpId, packageId, language: "en", count: 6, seed: "diversity:" + i });
  assert.equal(new Set(questions.map((q) => families.get(q.questionLanguageId))).size, 6);
}
console.log({ distinct: all.size, bands });
