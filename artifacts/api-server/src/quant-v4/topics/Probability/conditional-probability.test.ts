import assert from "node:assert/strict";
import { listPrb002QuestionEntries, runPrb002Pipeline } from "./PRB-002";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";
import { renderProbabilityMathText } from "./shared/math-text";
import { rational, rationalText } from "./shared/rational";
const cpId = "PRB-CP-007",
  packageId = "PRB-002";
const entries = listPrb002QuestionEntries().filter((e) => e.cpId === cpId);
assert.equal(entries.length, 22);
const modes = new Map(entries.map((e) => [e.qlId, e.solveMode]));
const all = new Set<string>(),
  bands = { Easy: 0, Medium: 0, Hard: 0 };
const bySeed = Array.from({ length: 60 }, () => ({
  en: new Set<string>(),
  hi: new Set<string>(),
  pa: new Set<string>(),
}));
let enumerated = 0,
  reversed = 0;
for (const { qlId: questionLanguageId, solveMode } of entries) {
  const id = Number(questionLanguageId.slice(-3)),
    seen = new Set<string>();
  for (let i = 0; i < 60; i++) {
    const seed = "diversity:" + i,
      examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_JSO";
    const q = runPrb002Pipeline(cpId, { seed, examProfile, questionLanguageId });
    const p = q.parameters;
    if (!i) bands[q.difficultyBand]++;
    all.add(q.stem);
    seen.add(q.stem);

    assert(q.validation.valid && q.independentVerification.matched, questionLanguageId);
    assert.equal(q.difficultyBand, (p.mockPolicy as { effectiveDifficulty: string }).effectiveDifficulty);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(new Set(p.optionLabels as string[]).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    if (solveMode === "findReverseConditionalCount") {
      const match = q.stem.match(/\\frac\{(\d+)\}\{(\d+)\}/);
      assert(match);
      assert.equal((Number(p.restrictedTotal) * Number(match[1])) / Number(match[2]), Number(q.answer));
      assert.equal(q.independentVerification.method, "REVERSE_RATIO_SUBSTITUTION");
      reversed++;
    } else {
      assert.equal(q.independentVerification.method, "EXACT_OUTCOME_ENUMERATION", questionLanguageId);
      enumerated++;
      let hits: number, total: number;
      if (p.upper) {
        const even = Array.from({ length: Number(p.upper) }, (_, j) => j + 1).filter((n) => n % 2 === 0);
        const valid = even.filter((n) => n % Number(p.targetDivisor) === 0);
        total = even.length;
        hits = valid.length;
        assert(q.explanation.lines.join(" ").includes(valid.join(", ")));
      } else if (p.red) {
        hits = Number(p.red) - 1;
        total = hits + Number(p.blue);
      } else if (p.conditionCount) {
        total = 12;
        hits = id === 608 ? 3 : id === 614 ? 6 : 4;
      } else {
        hits = Number(p.both);
        total = Number(p.mathTotal);
        if (solveMode === "findConditionalFromTwoWayTable") {
          const excluded = Number(p.englishOnly) + Number(p.neither);
          assert(q.explanation.lines.join(" ").includes(`${total + excluded} - ${excluded} = ${total}`));
        }
      }
      assert.equal(q.answer, renderProbabilityMathText(rationalText(rational(hits, total))));
    }
    assert.doesNotMatch(q.stem, /is women|restricted group/);
    for (const language of ["en", "hi", "pa"] as const) {
      const v = language === "en" ? q : renderProbabilityNativePreview(q, language).presentation;
      assert(v.validation.valid);
      bySeed[i]![language].add(v.stem);
      assert.deepEqual(v.options, q.options);
      assert.equal(v.correctIndex, q.correctIndex);
      const lines = v.explanation.lines;
      const method = lines[0]!.split(" — ")[1]!;
      const sentences = method.split(/[.।]\s+/);
      assert.equal(sentences.length, 2, method);
      assert(sentences.every((sentence) => sentence.trim().split(/\s+/).length <= 18), method);
      assert(lines.at(-1)!.includes(q.answer) && lines.at(-2)!.includes(q.answer), questionLanguageId);
      assert.doesNotMatch(lines.join(" "), /restrict|limits?|reaching|sample space|undefined|NaN|ਸੂਟ/i);
      if ([607, 618].includes(id))
        assert(v.stem.includes(language === "en" ? "committee" : language === "hi" ? "समिति" : "ਕਮੇਟੀ"));
      if (id === 606)
        assert(
          v.stem.includes(
            language === "en" ? "written test" : language === "hi" ? "लिखित परीक्षा" : "ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ",
          ),
        );
      if (language === "pa") {
        if (p.red) assert(v.stem.includes("ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ"));
        if (p.upper) assert(v.stem.includes(id === 621 ? "ਟਾਂਕ" : "ਜਿਸਤ"));
        if (p.conditionCount) assert(lines.join(" ").includes("ਕਿਸਮ"));
      }
    }
  }
  assert(seen.size > 1, questionLanguageId);
  for (const language of ["en", "hi", "pa"] as const) {
    const q = batch({ cpId, packageId, language, questionLanguageId, count: 1, seed: "conditional" })
      .questions[0]!;
    assert.equal(q.questionLanguageId, questionLanguageId);
    assert.equal(q.language, language);
  }
}
assert.deepEqual(bands, { Easy: 8, Medium: 9, Hard: 5 });
for (const views of bySeed) for (const set of Object.values(views)) assert.equal(set.size, 22);
for (let i = 0; i < 10; i++) {
  const { questions } = batch({ cpId, packageId, language: "en", count: 6, seed: "diversity:" + i });
  assert.equal(new Set(questions.map((q) => modes.get(q.questionLanguageId))).size, 6);
}
console.log({ distinct: all.size, bands, enumerated, reversed });
