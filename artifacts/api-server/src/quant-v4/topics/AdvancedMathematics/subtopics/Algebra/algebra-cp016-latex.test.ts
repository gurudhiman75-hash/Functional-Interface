import assert from "node:assert/strict";
import { ALGEBRA_CP016_ENTRIES, generateAlgebraCp016Question } from "./algebra-cp016-exam-gap-runtime";
import { algebraCp016LatexQuestion, algebraCp016ToLatex } from "./algebra-cp016-latex";

assert.equal(algebraCp016ToLatex("For x > 0, find the least value of 9x + 4/x."), "For x > 0, find the least value of \\(9x + \\frac{4}{x}\\).");
assert.equal(algebraCp016ToLatex("find x² + 1/x²."), "find \\(x^{2} + \\frac{1}{x^{2}}\\).");
assert.equal(algebraCp016ToLatex("5/31"), "\\(\\frac{5}{31}\\)");
assert.equal(algebraCp016ToLatex("the value is 12"), "the value is 12");

let checked = 0;
for (const entry of ALGEBRA_CP016_ENTRIES) {
  for (const language of ["en", "hi", "pa"] as const) {
    for (let seed = 0; seed < 20; seed += 1) {
      const plain = generateAlgebraCp016Question({ qlId: entry.qlId, language, seed: `lx${seed}`, optionCount: 5 });
      const tex = algebraCp016LatexQuestion(plain);
      const all = [tex.stem, ...tex.options, ...tex.steps];
      for (const text of all) {
        // No fraction slash may be left as plain text outside a delimited run, and delimiters must pair up.
        const outside = text.replace(/\\\([\s\S]*?\\\)/g, "");
        assert.ok(!/[0-9A-Za-z)]\/[0-9A-Za-z(]/.test(outside), `${entry.qlId} ${language}: bare fraction in "${text}"`);
        assert.equal((text.match(/\\\(/g) ?? []).length, (text.match(/\\\)/g) ?? []).length, `unbalanced math in "${text}"`);
        assert.ok(!/Value|area|middle/.test((text.match(/\\\([\s\S]*?\\\)/g) ?? []).join("")), `words leaked into math: "${text}"`);
      }
      assert.equal(tex.options[plain.correctIndex], tex.answer, `${entry.qlId}: answer must match its option`);
      assert.equal(new Set(tex.options).size, tex.options.length);
      checked += 1;
    }
  }
}
console.log(`PASS algebra-cp016-latex (${checked} questions)`);
