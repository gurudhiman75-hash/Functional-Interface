import { strict as assert } from "node:assert";
import { test } from "node:test";
import { divisibilityDigits, editNumberSystemQuestion } from "./quant-number-system-paper";

test("keep CP-003 lists and pairs separate from grouped digits", () => {
  assert.equal(divisibilityDigits("\\(12,34,567\\), 4,096 and 8,192"), "\\(1234567\\), 4096 and 8192");
  for (const str of ["3, 9 and 11", "(1, 2), (3, 4)", "\\{1,2,3\\}", "1, 234, 567", "34X56"])
    assert.equal(divisibilityDigits(str), str);
});

test("remove grouping only for divisibility and preserve answer position", () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const q = { qlId: "NUM-QL-001", canonicalProblemId: "NUM-CP-003", sourceMathematicalState: {},
      stem: "\\(1,23,456\\)", options: ["3", "4,096", "5", "7"], answer: "4,096",
      canonicalAnswer: "4,096", correctIndex: 1, explanation: "1,23,456, 4,096" };
    const out = editNumberSystemQuestion(q, language);
    assert.equal(out.stem, "\\(123456\\)");
    assert.equal(out.explanation, "123456, 4096");
    assert.equal(out.options[1], "4096");
    assert.equal(out.answer, "4096");
    assert.equal(out.canonicalAnswer, "4096");
    assert.equal(editNumberSystemQuestion({...q, canonicalProblemId: "NUM-CP-001"}, language).stem, q.stem);
  }
});
