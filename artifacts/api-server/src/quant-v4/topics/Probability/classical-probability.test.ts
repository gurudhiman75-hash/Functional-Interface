import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch } from "./question-studio-runtime";

const cpId = "PRB-CP-001";
const entries = listPrb001QuestionEntries().filter(entry => entry.cpId === cpId);
assert.equal(entries.length, 22);
const events = new Set<string>();
const contexts = new Set<string>();

for (const { qlId: questionLanguageId } of entries) {
  for (let i = 0; i < 20; i++) {
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const seed = `classical:${questionLanguageId}:${i}`;
    const q = runPrb001Pipeline(cpId, { questionLanguageId, seed, examProfile });
    assert(q.validation.valid && q.independentVerification.matched, seed);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    const p = q.parameters;
    const [method, first, second, third, answer] = q.explanation.lines;
    assert(method?.startsWith("Method") && answer?.includes(q.answer), seed);
    assert(first?.startsWith("Step 1") && second?.startsWith("Step 2") && third?.startsWith("Step 3"), seed);
    assert(third.includes(q.answer), seed);
    if (p.target) {
      const total = Number(p.red) + Number(p.blue) + Number(p.green);
      assert(first.includes(`${p.red} + ${p.blue} + ${p.green} = ${total}`), seed);
      assert(second.includes(`${p[String(p.target)]} of the ${total}`), seed);
    }
    if (p.context) {
      assert(second.includes("One equal part"), seed);
      assert(third.includes("\\times"), seed);
    } else {
      assert(third.includes("favourable count"), seed);
    }
    assert.doesNotMatch(q.stem, /\d+ Candidates|green coloured stones/);
    const labels = p.optionLabels as string[];
    if (p.state) {
      events.add(String(p.state));
      if (p.state === "POSSIBLE") {
        const count = Math.floor(Number(p.n) / 2);
        assert(q.explanation.lines[1]!.includes(`2 to ${2 * count} in steps of 2, giving ${count}`));
      } else {
        assert.equal(q.answer, p.state === "CERTAIN" ? "1" : "0");
      }
    }
    if (p.context) {
      contexts.add(String(p.context));
      assert(labels.some(label => /REMAINING|FAVOURABLE_TWICE|COMPLEMENT_COUNT|ONE_PART|NUMERATOR/.test(label)), seed);
    }
    if (p.target) assert(labels.some(label => label === "OMIT_CATEGORY_FROM_TOTAL"), seed);
    for (const language of ["hi", "pa"] as const) {
      const preview = renderProbabilityNativePreview(q, language).presentation;
      assert(preview.validation.valid, seed);
      assert(preview.explanation.lines[3]!.includes(q.answer), seed);
      assert.deepEqual(preview.options, q.options);
      assert.equal(preview.correctIndex, q.correctIndex);
      assert.equal(preview.explanation.lines.length, q.explanation.lines.length);
      assert.doesNotMatch(preview.explanation.lines.join(" "), /कोई नहीं पूर्णांक|ਕੋਈ ਨਹੀਂ ਪੂਰਨ|में सीमा|ਵਿੱਚ ਸੀਮਾ|undefined/);
    }
  }
  for (const language of ["en", "hi", "pa"] as const) {
    const batch = generateProbabilityStandardQuestionStudioBatch({
      packageId: "PRB-001", cpId, questionLanguageId, language, count: 1, seed: "classical-studio",
    });
    assert.equal(batch.questions.length, 1);
    const question = batch.questions[0]!;
    assert.equal(question.questionLanguageId, questionLanguageId);
    assert.equal(question.language, language);
    assert(question.text && question.explanation);
  }
}
assert.deepEqual(events, new Set(["CERTAIN", "IMPOSSIBLE", "POSSIBLE"]));
assert.equal(contexts.size, 7);
console.log("Classical probability passed for 22 QLs, 440 seeds and 66 Studio previews.");
