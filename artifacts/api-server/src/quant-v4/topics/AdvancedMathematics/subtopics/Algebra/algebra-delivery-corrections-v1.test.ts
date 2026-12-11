import { ALGEBRA_QUESTION_STUDIO_PATTERNS } from "./algebra-question-studio-runtime-v1";
import { generateAlgebraStudioQuestionV5, type AlgebraStudioExamProfileV5 } from "./algebra-question-studio-runtime-v5";
import { indicSentenceStops, parseCubicCoefficients } from "./algebra-delivery-corrections-v1";
import { algebraOptionEquivalenceKey } from "./algebra-question-studio-runtime-v4";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

// Unit checks.
const cubic = parseCubicCoefficients("2x³ + 8x² - 8x - 32 = 0");
assert(cubic && cubic[3] === 2n && cubic[2] === 8n && cubic[1] === -8n && cubic[0] === -32n, "cubic parse failed");
const sparse = parseCubicCoefficients("x³ - 6x = 0");
assert(sparse && sparse[3] === 1n && sparse[2] === 0n && sparse[1] === -6n && sparse[0] === 0n, "sparse cubic parse failed");
assert(indicSentenceStops("x = -4. 3x - 9 ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ.", "pa") === "x = -4। 3x - 9 ਦਾ ਮਾਨ ਪਤਾ ਕਰੋ।", "Punjabi danda");
assert(indicSentenceStops("ਕੀ ਪਤਾ ਹੈ?\nI. 4x = 28\nII. x > 6", "pa") === "ਕੀ ਪਤਾ ਹੈ?\nI. 4x = 28\nII. x > 6", "statement labels kept");
assert(indicSentenceStops("x = 2.5 ਹੈ.", "pa") === "x = 2.5 ਹੈ।", "decimals kept");

function value(text: string): string {
  const match = text.match(/^(-?\d+)\/(-?\d+)$/);
  return match ? String(Number(match[1]) / Number(match[2])) : algebraOptionEquivalenceKey(text);
}

const PROFILES: readonly AlgebraStudioExamProfileV5[] = ["SSC_CORE", "BANKING_PRELIMS"];
const RELATION_KEYS: Record<string, string> = {
  "Quantity I > Quantity II": "Quantity I > Quantity II",
  "Quantity II > Quantity I": "Quantity I < Quantity II",
  "Quantity I < Quantity II": "Quantity I < Quantity II",
  "Quantity I = Quantity II": "Quantity I = Quantity II",
  "The relationship cannot be determined": "The relationship cannot be determined",
};

let cases = 0;
let qcChecked = 0;
let cubicRebuilt = 0;
for (const pattern of ALGEBRA_QUESTION_STUDIO_PATTERNS) {
  for (const language of ["en", "hi", "pa"] as const) {
    for (const examProfile of PROFILES) {
      for (let index = 0; index < 8; index += 1) {
        const seed = `alg-delivery-corrections-v1:${index}`;
        const question = generateAlgebraStudioQuestionV5({ pattern, language, examProfile, seed });
        const tag = `${pattern.prototypeId}/${language}/${examProfile}/${index}`;
        cases += 1;

        assert(question.validation.valid, `${tag}: delivery validation failed`);
        assert(question.options[question.correctIndex] === question.answer, `${tag}: answer parity`);
        const values = question.options.map(value);
        assert(new Set(values).size === question.options.length, `${tag}: two options have the same value: ${question.options.join(" | ")}`);

        for (const option of question.options) {
          assert(!/\/-|(?<![\d])\/1(?!\d)|\d\/1(?!\d)/.test(option), `${tag}: unreduced or mis-signed fraction '${option}'`);
          assert(!/∞\]|\[-∞/.test(option), `${tag}: closed bracket at infinity '${option}'`);
          assert(!/^-\(|\(\(|\) [+-] 1$/.test(option), `${tag}: wrapper distractor '${option}'`);
          assert(!/ = -?[1-9]\d*$/.test(option) || !/ = 0$/.test(question.answer), `${tag}: equation distractor with non-zero right side '${option}'`);
          assert(!/ {2}|[+-] {1,}=/.test(option), `${tag}: broken spacing '${option}'`);
        }
        if (!/^ALG-CP011-/.test(pattern.prototypeId)) {
          assert(!question.options.some((option) => /^x [<>=≤≥] y$/.test(option)), `${tag}: x/y relation option outside quadratic comparison`);
        }
        if (/^ALG-CP004-/.test(pattern.prototypeId)) {
          assert(!question.options.some((option) => /^\[/.test(option)), `${tag}: square-bracket factorisation`);
        }

        // Quantity Comparison: the key must agree with the explanation.
        if (/^ALG-CP014-CAND-00[12]$/.test(pattern.prototypeId) && language === "en") {
          const text = question.explanation.steps.join(" ");
          const stated = /cannot be determined/i.test(text)
            ? "The relationship cannot be determined"
            : text.match(/(?:Therefore|Answer:) (Quantity (?:II|I) [<>=] Quantity (?:II|I))/)?.[1];
          assert(stated, `${tag}: explanation states no relation`);
          assert(RELATION_KEYS[stated] === question.answer, `${tag}: key '${question.answer}' but explanation says '${stated}'`);
          qcChecked += 1;
        }

        if (pattern.prototypeId === "ALG-CP002-CAND-009") {
          const let_ = question.explanation.steps.join(" ").match(/a = (\S+) (?:and|और|ਅਤੇ) b = (\S+?)[।.]?(?:\s|$)/);
          assert(let_, `${tag}: no substitution line`);
          const why = question.explanation.steps.find((step) => /^(Why this method|यह विधि क्यों|ਇਹ ਵਿਧੀ ਕਿਉਂ)/.test(step)) ?? "";
          assert(why.includes(let_[1]!) && why.includes(let_[2]!.replace(/[।.]$/, "")), `${tag}: method line does not name the question's terms: ${why}`);
        }
        if (pattern.prototypeId === "ALG-CP010-CAND-012") {
          const text = question.explanation.steps.join(" ");
          assert(!/pairwise-product sum|युग्म-गुणनफल-योग|ਜੋੜਾ-ਗੁਣਨਫਲ-ਜੋੜ|योग का मूल|ਜੋੜ ਦਾ ਮੂਲ/.test(text), `${tag}: stale cubic Vieta text`);
          assert(text.includes(`= ${question.answer}`), `${tag}: rebuilt explanation does not reach the answer`);
          cubicRebuilt += 1;
        }

        const steps = question.explanation.steps;
        if (language === "pa" || language === "hi") {
          for (const step of steps) {
            assert(!/[ऀ-ॿ਀-੿]\.(\s|$)/.test(step), `${tag}: Latin full stop after an Indic word: ${step}`);
          }
        } else {
          for (const step of steps) {
            assert(!/\. [a-z]{3,}/.test(step), `${tag}: lower-case sentence start: ${step}`);
            assert(!/\b([a-z] = -?[\d/]+), and \1\./.test(step), `${tag}: doubled conclusion: ${step}`);
          }
        }
        if (/QUADRATIC_EQUATION/.test(JSON.stringify(question.canonicalAnswer))) {
          assert(!/ {2}|[+-] =/.test(question.answer), `${tag}: malformed quadratic answer '${question.answer}'`);
        }
      }
    }
  }
}

assert(qcChecked > 0 && cubicRebuilt > 0, "coverage");
console.log(`Algebra delivery corrections V1 passed: ${cases} cases, ${qcChecked} Quantity Comparison keys checked, ${cubicRebuilt} cubic Vieta explanations rebuilt.`);
