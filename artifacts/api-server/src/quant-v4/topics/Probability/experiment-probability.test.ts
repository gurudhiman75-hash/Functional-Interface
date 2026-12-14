import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { generateProbabilityStandardQuestionStudioBatch } from "./question-studio-runtime";
import { renderProbabilityMathText } from "./shared/math-text";

const cpId = "PRB-CP-003";
const entries = listPrb001QuestionEntries().filter(entry => entry.cpId === cpId && entry.explanationStrategyId !== "FINITE_OUTCOMES");
assert.equal(entries.length, 24);
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

// Count outcomes independently of the generator, including both orders of dice.
function expectedAnswer(q: ReturnType<typeof runPrb001Pipeline>) {
  const p = q.parameters;
  const fraction = (a: number, b: number) => {
    const unit = gcd(a, b);
    return renderProbabilityMathText(`${a / unit}/${b / unit}`);
  };
  if (p.tosses) {
    const total = 2 ** Number(p.tosses);
    let count = 0;
    for (let i = 0; i < total; i++) {
      const order = i.toString(2).padStart(Number(p.tosses), "0").replaceAll("0", "H").replaceAll("1", "T");
      if (p.pattern ? order === p.pattern : order.split("H").length - 1 === p.heads) count++;
    }
    return fraction(count, total);
  }
  if (p.sectors) {
    if (q.solveMode === "findReverseDiceOrSpinnerEventCount") return String(p.favourableSectors);
    return fraction(Number(p.favourableSectors), Number(p.sectors));
  }
  if (p.targetSum || p.eventType) {
    let count = 0;
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
      if (p.targetSum ? a+b === p.targetSum : p.eventType === "PRODUCT" ? a*b === p.targetProduct
        : ((a+b) % 2 === 0) === (p.eventType === "SAME_PARITY")) count++;
    }
    return fraction(count, 36);
  }
  const total = Number(p.upper ?? p.dieSides);
  let count = 0;
  for (let n = 1; n <= total; n++) {
    if (p.property === "PRIME") {
      let divisors = 0;
      for (let d = 1; d <= n; d++) if (n % d === 0) divisors++;
      if (divisors === 2) count++;
    } else if (p.property === "GREATER_THAN" ? n > Number(p.threshold) : n % Number(p.divisor ?? 2) === 0) count++;
  }
  return fraction(count, total);
}
for (const { qlId: questionLanguageId } of entries) {
  for (let i = 0; i < 60; i++) {
    const examProfile = i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL";
    const seed = `experiment:${questionLanguageId}:${i}`;
    const q = runPrb001Pipeline(cpId, { questionLanguageId, seed, examProfile });
    assert(q.validation.valid && q.independentVerification.matched, seed);
    assert.equal(q.answer, expectedAnswer(q), seed);
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.equal(new Set(q.options).size, q.options.length);
    const p = q.parameters;
    for (const language of ["en", "hi", "pa"] as const) {
      const view = language === "en" ? q : renderProbabilityNativePreview(q, language).presentation;
      assert(view.validation.valid, seed);
      assert.deepEqual(view.options, q.options);
      assert.equal(view.correctIndex, q.correctIndex);
      const lines = view.explanation.lines;
      assert(lines.length >= 5 && lines.length === q.explanation.lines.length, seed);
      assert(lines.at(-2)!.includes(q.answer) && lines.at(-1)!.includes(q.answer), seed);
      const text = lines.join(" ");
      assert.doesNotMatch(text, /undefined|NaN|\\binom/);
      if (p.heads) {
        const n = Number(p.tosses), k = Number(p.heads);
        assert(lines[3]!.includes(`{}^{${n}}C_{${k}}`), seed);
        assert(lines[3]!.includes(`\\frac{${n}!}{${k}!\\times ${n-k}!}`), seed);
        assert(lines[2]!.includes(language === "en" ? "positions" : language === "hi" ? "स्थान" : "ਸਥਾਨ"));
      }
      if (p.pattern) assert(!text.includes("}C_{"));
      if (p.targetSum || p.eventType === "PRODUCT") {
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
          assert.equal(text.includes(`(${a},${b})`), p.targetSum ? a+b === p.targetSum : a*b === p.targetProduct, seed);
        }
      }
      if (q.solveMode === "findReverseDiceOrSpinnerEventCount") {
        const total = Number(p.sectors), marked = Number(p.favourableSectors), unit = gcd(total, marked);
        assert(view.stem.includes(renderProbabilityMathText(`${marked/unit}/${total/unit}`)), seed);
        assert(lines[2]!.includes(renderProbabilityMathText(`${total} ÷ ${total/unit} = ${unit}`)), seed);
        assert(lines[3]!.includes(renderProbabilityMathText(`${marked/unit} × ${unit} = ${marked}`)), seed);
      }
    }
  }
  for (const language of ["en", "hi", "pa"] as const) {
    const batch = generateProbabilityStandardQuestionStudioBatch({
      packageId: "PRB-001", cpId, questionLanguageId, language, count: 1, seed: "experiment-studio",
    });
    assert.equal(batch.questions.length, 1);
    assert.equal(batch.questions[0]!.questionLanguageId, questionLanguageId);
    assert.equal(batch.questions[0]!.language, language);
    assert(batch.questions[0]!.explanation);
  }
}
console.log("CP-003 passed for 1,440 generated questions, two exam profiles, three languages and 72 Studio previews.");
