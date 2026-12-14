import { classicalReasons } from "./shared/classical-reasons";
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
  for (let i = 0; i < 60; i++) {
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const seed = `classical:${questionLanguageId}:${i}`;
    const q = runPrb001Pipeline(cpId, { questionLanguageId, seed, examProfile });
    assert(q.validation.valid && q.independentVerification.matched, seed);
    assert.equal(q.options.length, i % 2 ? 5 : 4);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.equal(q.options[q.correctIndex], q.answer);
    const p = q.parameters;
    const [method, first, second, third] = q.explanation.lines;
    const answer = q.explanation.lines.at(-1);
    const policy = p.mockPolicy as { eligible: boolean; effectiveDifficulty: string };
    assert.equal(policy.effectiveDifficulty, q.difficultyBand);
    assert.equal(policy.eligible, !["PRB-QL-004", "PRB-QL-010"].includes(questionLanguageId));
    if (policy.eligible) assert(!["0", "1"].includes(q.answer), seed);
    assert(method?.startsWith("Method") && answer?.includes(q.answer), seed);
    assert(first?.startsWith("Step 1") && second?.startsWith("Step 2") && third?.startsWith("Step 3"), seed);
    assert(q.explanation.lines.at(-2)!.includes(q.answer), seed);
    if (p.target) {
      const total = Number(p.red) + Number(p.blue) + Number(p.green);
      assert(first.includes(`${p.red} + ${p.blue} + ${p.green} = ${total}`), seed);
      assert(second.includes(`${p[String(p.target)]} of the ${total}`), seed);
    }
    if (p.variant) {
      assert.equal(q.difficultyBand, questionLanguageId === "PRB-QL-006" ? "Hard" : "Medium");
      const added = Number(p.added), given = Number(p.given);
      const matches: number[] = [];
      // Enumerate candidate original counts using only the givens in the stem.
      for (let w = 1; w <= 200; w++) {
        const total = p.variant === "gap" ? 2 * w + given : p.variant === "losers" ? w + given : given;
        if ((w + added) * Number(p.probabilityDenominator) === (total + added) * Number(p.probabilityNumerator)) matches.push(w);
      }
      assert.deepEqual(matches, [Number(q.answer)], seed);
      if (added) assert(q.options.includes(String(Number(q.answer) + added)), seed);
      assert(!q.options.some(option => Number(option) <= 0), seed);
    } else if (p.context) {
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
        const divisor = Number(p.divisor ?? 2);
        const count = Math.floor(Number(p.n) / divisor);
        assert(q.explanation.lines[1]!.includes(`${divisor} to ${divisor * count} in steps of ${divisor}, giving ${count}`));
      } else {
        assert.equal(q.answer, p.state === "CERTAIN" ? "1" : "0");
      }
    }
    if (p.context && !p.variant) {
      contexts.add(String(p.context));
      assert(labels.some(label => /REMAINING|FAVOURABLE_TWICE|COMPLEMENT_COUNT|ONE_PART|NUMERATOR/.test(label)), seed);
    }
    if (p.target) {
      assert(labels.includes("OMIT_CATEGORY_FROM_TOTAL"), seed);
      assert(new Set(labels).size >= 4, seed);
    }
    const reasons: (keyof typeof classicalReasons)[] = p.variant
      ? [...(p.variant === "total" ? [] : ["losing" as const]), "numerator", ...(Number(p.added) ? ["undo" as const] : [])]
      : p.context ? ["numerator", "denominator"]
      : p.target ? ["colour"]
      : p.state === "CERTAIN" ? ["certain"]
      : p.state === "IMPOSSIBLE" ? ["impossible"]
      : p.state === "POSSIBLE" ? ["possible"] : ["direct"];
    function checkReasons(lines: readonly string[], locale: 0 | 1 | 2) {
      for (const reason of reasons) {
        const prefix = " — " + classicalReasons[reason][locale] + " ";
        assert(lines.some(line => line.includes(prefix) && line.indexOf("=") > line.indexOf(prefix)), seed + " " + reason);
      }
    }
    checkReasons(q.explanation.lines, 0);
    for (const language of ["hi", "pa"] as const) {
      const preview = renderProbabilityNativePreview(q, language).presentation;
      assert(preview.validation.valid, seed);
      checkReasons(preview.explanation.lines, language === "hi" ? 1 : 2);
      assert(preview.explanation.lines.at(-2)!.includes(q.answer), seed);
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


for (const difficulty of ["Medium", "Hard"] as const) {
  for (const language of ["en", "hi", "pa"] as const) {
    const batch = generateProbabilityStandardQuestionStudioBatch({
      packageId: "PRB-001", cpId, language, difficulty, count: 1, seed: "classical-filter",
    });
    const id = batch.questions[0]!.questionLanguageId;
    assert(difficulty === "Hard" ? id === "PRB-QL-006" : ["PRB-QL-012", "PRB-QL-018"].includes(id));
  }
}
console.log("Classical probability passed for 22 QLs, 1320 seeds and 72 Studio previews.");
