import assert from "node:assert/strict";
import test from "node:test";
import { getAvg001QuestionEntries } from "./foundation/library";
import { AVG_001_CP007_ENTRIES } from "./foundation/cp007-exam-gap-runtime";
import { runAvg001QuestionStudioPipeline, type Avg001QuestionStudioCpId } from "./question-studio-adapter";
import type { Avg001Language, Avg001QuestionPackage } from "./foundation/types";

/**
 * What a learner receives for every AVG-001 question, in every language:
 * a valid package, four distinct options, one answer key shared by en/hi/pa,
 * units in the learner's language, a conclusion that names the correct option,
 * and stems free of the generic or broken phrasing removed in December 2026.
 */
const LANGUAGES: Avg001Language[] = ["en", "hi", "pa"];
const SEEDS = ["avg-delivery-a", "avg-delivery-b"];
const CONCLUSION = /^(Therefore|इसलिए|ਇਸ ਲਈ)/;
const value = (option: string) => option.replace(/[^\d.:-]/g, "");
const prose = (text: string) => text.replace(/\$\$[\s\S]*?\$\$/g, "");

function checkQuestion(cpId: string, qlId: string, seed: string) {
  const packages = Object.fromEntries(LANGUAGES.map((language) => [language, runAvg001QuestionStudioPipeline(cpId as Avg001QuestionStudioCpId, { questionLanguageId: qlId, language, seed })])) as Record<Avg001Language, Avg001QuestionPackage>;
  for (const language of LANGUAGES) {
    const pkg = packages[language];
    const where = `${qlId}:${language}:${seed}`;
    assert.ok(pkg.validation.valid, `${where}: invalid (${pkg.validation.checks.filter((c) => !c.passed).map((c) => c.name).join(", ")})`);
    assert.equal(pkg.options.length, 4, `${where}: option count`);
    assert.equal(new Set(pkg.options).size, 4, `${where}: duplicate options`);
    assert.equal(pkg.options[pkg.correctIndex], pkg.answer, `${where}: answer not at correctIndex`);
    // Negative options appear only for integer sequences whose answer is itself negative.
    const negativeAnswer = pkg.solver.exactAnswer.numerator < 0;
    assert.ok(negativeAnswer || pkg.options.every((option) => !/^-/.test(option.trim())), `${where}: negative option`);
    assert.ok(!/₹\d{4,}/.test(pkg.stem + pkg.options.join(" ")), `${where}: ungrouped rupee amount`);
    const lines = pkg.explanation.lines.join("\n\n");
    assert.equal((lines.match(/\$\$/g) ?? []).length % 2, 0, `${where}: unbalanced math`);
    const conclusion = lines.split("\n").find((line) => CONCLUSION.test(line)) ?? "";
    assert.ok(conclusion.includes(pkg.answer), `${where}: conclusion does not name ${pkg.answer}`);
    if (language === "en") {
      assert.ok(!/numerical data set|recorded value have been/.test(pkg.stem), `${where}: generic English stem`);
    } else {
      assert.ok(pkg.options.every((option) => !/[A-Za-z]/.test(option)), `${where}: English in options`);
      assert.ok(!/[A-Za-z]{2,}/.test(prose(lines)), `${where}: English words in explanation prose`);
      assert.deepEqual(pkg.options.map(value), packages.en.options.map(value), `${where}: answer key differs from English`);
      assert.equal(pkg.correctIndex, packages.en.correctIndex, `${where}: correct index differs from English`);
    }
  }
}

test("AVG-001 CP-001..006: every QL delivers clean options and explanations in en/hi/pa", () => {
  const entries = getAvg001QuestionEntries();
  assert.equal(entries.length, 425);
  for (const entry of entries) for (const seed of SEEDS) checkQuestion(entry.cpId, entry.qlId, seed);
});

test("AVG-001 CP-007 exam-gap types: every QL delivers clean options and explanations in en/hi/pa", () => {
  assert.equal(AVG_001_CP007_ENTRIES.length, 30);
  for (const entry of AVG_001_CP007_ENTRIES) for (let k = 0; k < 6; k += 1) checkQuestion(entry.cpId, entry.qlId, `avg-cp007-delivery-${k}`);
});

test("AVG-001 CP-006 data are uneven: the answer is never one of the given averages", () => {
  for (const entry of getAvg001QuestionEntries().filter((item) => item.cpId === "AVG-CP-006" && /Class|SuperGroup/.test(item.solveMode))) {
    for (const seed of SEEDS) {
      const pkg = runAvg001QuestionStudioPipeline("AVG-CP-006", { questionLanguageId: entry.qlId, language: "en", seed });
      const given = (pkg.parameters.values.subgroupAverages ?? []).map((a) => a.numerator / a.denominator);
      const answer = pkg.solver.exactAnswer.numerator / pkg.solver.exactAnswer.denominator;
      assert.ok(!given.includes(answer), `${entry.qlId}:${seed}: answer ${answer} equals a given average`);
    }
  }
});
