import assert from "node:assert/strict";
import test from "node:test";
import { buildQuantV4AnswerOptions } from "../../../../shared/answers/option-generation";
import { runRap002Pipeline } from "./RAP-002/pipeline";
import { runRap003Pipeline } from "./RAP-003/pipeline";
import { localizeRapLogicOption } from "./rap-logic-localization";

for (const language of ["en","hi","pa"] as const) {
  const input = { language, seed: "audit:0" };
  test(`${language} weighted partition asks for both box types in kilograms`, () => {
    const q = runRap002Pipeline("RAP-CP-010", { ...input, questionLanguageId: "RAP-QL-518" });
    assert.match(q.stem, /total weight|कुल वज़?न|कुल भार|ਕੁੱਲ ਭਾਰ|ਕੁੱਲ ਵਜ਼ਨ/);
    assert.match(q.explanation.lines.join(""), /240\\times5\+60\\times2=1320/);
    assert.equal(Number(q.solver.answerValue), 1320);
  });

  test(`${language} literacy problem gives the two required ratios and works backwards exactly`, () => {
    const q = runRap003Pipeline("RAP-CP-020", { ...input, questionLanguageId: "RAP-QL-1412" });
    assert.match(q.stem, /5:3/);
    assert.match(q.stem, /5:1/);
    assert.match(q.stem, /500/);
    assert.equal(Number(q.solver.answerValue), 500 * 6 / 5 * 8 / 3);
    assert.match(q.explanation.lines.join(""), /600\\div 3\\times \(5\+3\)=1600/);
  });

  test(`${language} exam marks are not money and the two solutions are ordered consistently`, () => {
    const exam = runRap003Pipeline("RAP-CP-018", { ...input, questionLanguageId: "RAP-QL-1218" });
    assert.doesNotMatch(exam.stem + exam.explanation.lines.join(""), /₹|Rs\.|रुपये|ਰੁਪਏ/);
    assert.equal(Number(exam.solver.answerValue), 30 + 18 * 2 + 12 * 5);
    const mix = runRap003Pipeline("RAP-CP-016", { ...input, questionLanguageId: "RAP-QL-1017" });
    assert.match(mix.stem, /10%.*80%.*50%/);
    assert.match(mix.answer, /3\s*:\s*4/);
  });
}

test("equivalence options never include a second affirmative answer", () => {
  for (const label of ["Equivalent","Not equivalent"]) {
    const { options } = buildQuantV4AnswerOptions(`$$\\text{${label}}$$`, {
      context: { canonicalProblemId: "RAP-CP-012", questionLanguageId: "RAP-QL-705" },
    });
    const plain = options.map(option => localizeRapLogicOption(option, "en"));
    assert.ok(plain.includes("Equivalent") && plain.includes("Not equivalent"));
    assert.ok(!plain.includes("Both are equal"));
    for (const language of ["hi","pa"] as const) {
      const translated = options.map(option => localizeRapLogicOption(option, language));
      assert.equal(new Set(translated).size, 4);
      assert.doesNotMatch(translated.join(""), /[a-z]/i);
    }
  }
});
