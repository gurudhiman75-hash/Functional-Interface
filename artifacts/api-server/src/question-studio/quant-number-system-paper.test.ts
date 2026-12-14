import assert from "node:assert/strict";
import test from "node:test";
import {
  generateNumberSystemEngineBatch as generate,
  numberSystemEnginePackages,
} from "./quant-number-system";
import { composeNumberSystemExplanation } from "./quant-number-system-explain";
import { numberSystemMath } from "./quant-number-system-paper";
import { generateProfiledQuantBatch } from "./quant-exam-profile";

const languages = ["en", "hi", "pa"] as const;

test("All 268 Number System templates retain the same problem and keyed position in three languages", async () => {
  for (let n = 1; n <= 268; n++) {
    const questionLanguageId = "NUM-QL-" + String(n).padStart(3, "0");
    let reference: any;
    for (const language of languages) {
      const result = await generate({
        questionLanguageId,
        language,
        seed: "e",
        count: 1,
        examProfile: "SSC_CGL_TIER_I",
      });
      const q: any = result!.questions[0];
      const label = questionLanguageId + " " + language;
      assert.equal(q.qlId, questionLanguageId);
      assert.equal(q.text, q.stem, label);
      assert.ok(q.sourceMathematicalState, label);
      assert.equal(q.options[q.correctIndex], q.answer, label);
      assert.ok(q.options.length >= 4 && new Set(q.options).size === q.options.length, label);
      assert.ok(q.richExplanation?.stepByStep?.length, label);
      assert.doesNotMatch(q.explanation, /[=×÷+]\s*(?:$|;|,)/m, label);
      const text = [q.stem, ...q.options, q.explanation].join("\n");
      assert.doesNotMatch(
        text,
        /NaN|undefined|\[object Object\]|structured exponent|bounded exponent|standard number-system rules|Solve the following:/i,
        label,
      );
      const plain = text.replace(/\\\([^]*?\\\)|\$[^$\n]*\$/g, "");
      assert.doesNotMatch(plain, /\\[()]|\$|\^|\\frac|\\sqrt/, label);
      if (language !== "en")
        assert.doesNotMatch(plain, /\b(?:minutes|seconds|ignore the prime|in decimal)\b/i, label);
      if (n === 19 || n === 20) assert.ok(q.sourceMathematicalState.lower < q.sourceMathematicalState.upper);
      if (n === 230) assert.ok(q.sourceMathematicalState.low < q.sourceMathematicalState.high);
      if ([228, 229, 231, 236].includes(n)) assert.ok(BigInt(q.sourceMathematicalState.value) <= 810000n);
      if (language === "en") reference = q;
      else {
        assert.deepEqual(q.sourceMathematicalState, reference.sourceMathematicalState, label);
        assert.equal(q.correctIndex, reference.correctIndex, label);
        assert.equal(q.options.length, reference.options.length, label);
      }
    }
  }
});

test("Both direct generation and Chapter Mix visit every eligible checkpoint in each package", async () => {
  for (const pkg of numberSystemEnginePackages()) {
    const { packageId, cpIds } = pkg;
    assert.equal(cpIds.length, packageId === "NUM-001" ? 6 : 9);
    for (const language of languages) {
      const count = cpIds.length;
      const request = {
        packageId,
        language,
        count,
        seed: "paper-coverage",
        exam: "SSC CGL Tier 1",
        subject: "Quantitative Aptitude",
        engineId: "quant-v4" as const,
        topic: pkg.topic,
        subtopic: pkg.subtopic,
      };
      const direct = await generate(request);
      const batch = await generateProfiledQuantBatch({
        request,
        count,
        selectedCpIds: [],
        availableCpIds: cpIds,
        forwardLegacyExamProfile: packageId === "NUM-001",
        difficultyFilterSupported: false,
        generateCandidateBatch: async (r) => (await generate(r))!,
      });
      for (const rows of [direct!.questions, batch.questions]) {
        assert.deepEqual(rows.map((q) => q.canonicalProblemId).sort(), [...cpIds].sort());
      }
    }
  }
});

test("Zero powers and already formatted expressions", () => {
  for (const language of languages) {
    const exp = composeNumberSystemExplanation({
      qlId: "NUM-QL-185",
      state: { base: 439, exponent: 0 },
      answer: "1",
      language,
    });
    assert.deepEqual(exp?.steps, ["439⁰ = 1"]);
  }
  const line = String.raw`\(2^{3}\) + $5$ + 3^12 + (101)_2 + $541$^$2$`;
  const formatted = numberSystemMath(line);
  assert.equal(formatted, String.raw`\(2^{3}\) + $5$ + \(3^{12}\) + \((101)_{2}\) + \(541^{2}\)`);
  assert.equal(numberSystemMath(formatted), formatted);
});
test("Worked solutions show the calculation using the numbers on the paper", async () => {
  const one = async (n: number, language: (typeof languages)[number], seed = "a") => {
    const questionLanguageId = "NUM-QL-" + String(n).padStart(3, "0");
    const batch = await generate({
      questionLanguageId,
      language,
      count: 1,
      seed,
      examProfile: "SSC_CGL_TIER_I",
    });
    return batch!.questions[0] as Record<string, any>;
  };
  for (const language of languages) {
    const prime = await one(44, language, "review:0");
    assert.match(prime.stem, /p < \$?71/);
    assert.match(prime.stem, /p > \$?61/);
    const product = await one(52, language, "review:0");
    assert.match(product.stem, /\b9\b/);
    for (const seed of ["slot:2", "review:8"]) {
      const factors = await one(67, language, seed);
      const { totalDivisors, squareDivisors } = factors.sourceMathematicalState;
      const given = factors.stem.match(/\d+/g).map(Number);
      assert.ok(given.includes(totalDivisors) && given.includes(squareDivisors));
      assert.doesNotMatch(factors.stem, /सारणी|ਸਾਰਣੀ|table/i);
    }
    const counterexample = await one(93, language, "review:0");
    assert.match(counterexample.explanation, /16/);
    assert.match(counterexample.explanation, /64/);
    const statements = await one(142, language, "review:0");
    assert.doesNotMatch(statements.explanation, /(I{1,3}\. )\1/);
    const zero = await one(227, language, "review:0");
    assert.match(zero.explanation, /0.*= 0/);
    const bells = await one(81, language);
    assert.match(bells.explanation, /12, 24, 36, 48, 60/);
    assert.match(bells.explanation, /15, 30, 45, 60/);
    const three = await one(81, language, "c");
    assert.match(three.explanation, /20, 40, 60/);
    const missing = await one(2, language);
    assert.doesNotMatch(missing.stem, /by\s+and|,\s+(और|ਅਤੇ)/);
    assert.match(missing.explanation, /156 ÷ 12 = 13/);
    const add = await one(201, language);
    assert.match(add.stem, /6x.*y4.*92/);
    assert.match(add.explanation, /x = 8/);
    assert.match(add.explanation, /y = 2/);
    assert.match(add.explanation, /68 \+ 24 = 92/);
    const count = await one(259, language);
    assert.match(count.explanation, /72 − 36 − 24 \+ 12 = 24/);
    const unit = await one(195, language);
    assert.match(unit.explanation, /1 \+ 4 \+ 9 \+ 16 \+ 25 = 55/);
    assert.match(unit.explanation, /55 = 13 × 4 \+ 3/);
    const divisors = await one(57, language);
    assert.match(divisors.explanation, /1, 5, 25/);
    const repeating = await one(161, language);
    assert.match(repeating.explanation, /50 = 7 × 7 \+ 1/);
    const fraction = await one(163, language);
    assert.match(fraction.explanation, /90x = 6/);
    for (const q of [bells, three, missing, add, count, unit, divisors, repeating, fraction]) {
      const r = q.richExplanation;
      assert.equal(q.explanation, [r.coreConcept, ...r.stepByStep, r.finalAnswer].join("\n"));
      assert.equal(q.options[q.correctIndex], q.answer);
    }
  }
});

test("Repeated draws use different mathematical states and replay across languages", async () => {
  for (const n of [26, 70, 98, 147, 151, 153, 154, 162]) {
    const request = {
      questionLanguageId: "NUM-QL-" + String(n).padStart(3, "0"),
      count: 10, seed: "practice-series", examProfile: "SSC_CGL_TIER_I",
    };
    const signatures = async (language: (typeof languages)[number]) => {
      const batch = await generate({ ...request, language });
      return batch!.questions.map((q: any) => {
        assert.equal(q.options[q.correctIndex], q.answer);
        return JSON.stringify(q.sourceMathematicalState);
      });
    };
    const base = await signatures("en");
    assert.equal(new Set(base).size, request.count, request.questionLanguageId);
    for (const lang of languages) assert.deepEqual(await signatures(lang), base);
  }
});

test("Each checkpoint visits all its templates before cycling", async () => {
  for (const [cp, size] of [[2, 21], [4, 28], [6, 28], [7, 26], [8, 19]] as const) {
    const request = {
      canonicalProblemId: "NUM-CP-" + String(cp).padStart(3, "0"),
      count: size + 1, seed: "template-round", language: "en" as const, examProfile: "SSC_CGL_TIER_I",
    };
    const batch = await generate(request);
    const ids = batch!.questions.map((q: any) => q.qlId);
    assert.equal(new Set(ids.slice(0, size)).size, size);
    assert.equal(ids[size], ids[0]);
  }
});

test("When repetitions count, compare exponent sums even if distinct counts disagree", () => {
  const state = {mode: "COMPARE_STRUCTURES", target: "MULTIPLICITY",
    factorsA: [{prime: 2, exponent: 5}, {prime: 11, exponent: 3}],
    factorsB: [2, 3, 7, 11, 13].map(prime => ({prime, exponent: prime === 3 ? 3 : 1})),
  };
  for (const language of languages) {
    const input = {qlId: "NUM-QL-029", language, state, stem: ""};
    const result = composeNumberSystemExplanation({...input, answer: "A"});
    assert.match(result!.steps.join(" "), /5 \+ 3 = 8.*1 \+ 3 \+ 1 \+ 1 \+ 1 = 7/);
    assert.equal(composeNumberSystemExplanation({...input, answer: "B"}), null);
  }
});

test("HCF, LCM and division alternatives reach the paper in all three languages", async () => {
  const templates = [
    75, 76, 77, 78, 79, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 95, 97,
    103, 104, 105, 107, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121, 123,
  ];
  for (const n of templates) {
    const questionLanguageId = "NUM-QL-" + String(n).padStart(3, "0");
    const forms = { en: new Set<string>(), hi: new Set<string>(), pa: new Set<string>() };
    for (const seed of ["a", "b", "c", "d", "e", "f"]) {
      let reference: unknown;
      for (const language of languages) {
        const result = await generate({questionLanguageId, language, count: 1, seed, examProfile: "SSC_CGL_TIER_I"});
        const q = result!.questions[0] as Record<string, any>;
        const key = [q.sourceMathematicalState, q.correctIndex];
        if (language === "en") reference = key;
        else assert.deepEqual(key, reference, questionLanguageId);
        assert.equal(q.options[q.correctIndex], q.answer);
        assert.doesNotMatch(q.stem + q.explanation, /undefined|NaN|\[object Object\]/);
        assert.ok(q.richExplanation.stepByStep.length);
        const plain = q.explanation.replace(/\\\([\s\S]*?\\\)|\$[^$\n]+\$/g, "");
        assert.doesNotMatch(plain, /\\[a-zA-Z]+/, questionLanguageId);
        forms[language].add(q.stem.replace(/\d+/g, "#"));
      }
    }
    for (const language of languages) {
      assert.ok(forms[language].size >= 3, questionLanguageId + " " + language);
    }
  }
});

test("Exam forms keep factor counts and both three-stage division targets aligned", async () => {
  for (const language of languages) {
    for (const [id, seed, answer, working] of [
      ["046", "i", "12", "72 ="],
      ["120", "d", "4832", "3 × (5 × 23 + 0) + 0"],
      ["120", "g", "5", "2 × (4 × q + 0) + 1"],
    ] as const) {
      const batch = await generate({questionLanguageId: "NUM-QL-" + id, language,
        count: 1, seed, examProfile: "SSC_CGL_TIER_I"});
      const q = batch!.questions[0] as Record<string, any>;
      assert.equal(q.answer, answer);
      assert.equal(q.options[q.correctIndex], answer);
      assert.ok(q.explanation.includes(working), q.explanation);
      if (id === "046") assert.match(q.stem, /72/);
      else assert.match(q.stem, seed === "d" ? /14, 3 .+ 5/ : /3, 2 .+ 4/);
    }
  }
});

test("Prime checks and perfect-power intervals stay manageable in every language", async () => {
  for (const language of languages) {
    for (const seed of ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"]) {
      for (const id of ["022", "039", "138", "141", "232"]) {
        const batch = await generate({questionLanguageId: "NUM-QL-" + id, language,
          count: 1, seed, examProfile: "SSC_CGL_TIER_I"});
        const q = batch!.questions[0] as Record<string, any>;
        const s = q.sourceMathematicalState;
        assert.doesNotMatch(q.stem + q.explanation, /NaN|undefined|\[object Object\]/);
        assert.ok(q.richExplanation.stepByStep.length);
        if (id === "022") assert.ok(s.upper < 250);
        if (id === "039") assert.ok(s.third < 250);
        if (id === "232") {
          assert.ok(Number(s.high) > 10000 && Number(s.high) < 50000);
          let count = 0;
          for (let i = 1; i ** s.k <= Number(s.high); i++) if (i ** s.k >= Number(s.low)) count++;
          assert.equal(Number(q.answer), count);
        }
      }
    }
  }
});

test("A missing digit for divisibility by nine can be zero or nine", () => {
  for (const language of languages) {
    const result = composeNumberSystemExplanation({
      qlId:"NUM-QL-004", language, answer:"2", stem:"",
      state:{kind:"SINGLE_DIGIT_CANDIDATE_SET", template:"45X", divisors:["9"],
        domain:[0,1,2,3,4,5,6,7,8,9], validDigits:[0,9], projection:"VALID_DIGIT_COUNT"},
    });
    assert.ok(result);
    assert.ok(result.steps.includes("X = 9 − 9 = 0"));
    assert.ok(result.steps.includes("X = 18 − 9 = 9"));
    assert.doesNotMatch(result.steps.join(" "), /last digit|Count =|NaN|undefined/);
  }
});
