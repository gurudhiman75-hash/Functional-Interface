import assert from "node:assert/strict";

import { wrapBareLatexInText, wrapBareLatexOption } from "./bare-latex";
import { formatExplanationSteps, unescapePercentInProse } from "./explanation-engine";

// Stems: only the contiguous math run is wrapped, in any language.
assert.equal(
  wrapBareLatexInText("Find the simplest form of \\frac{3\\sqrt{15}}{3\\sqrt{5}}."),
  "Find the simplest form of \\(\\frac{3\\sqrt{15}}{3\\sqrt{5}}\\).",
);
assert.equal(
  wrapBareLatexInText("Expand and simplify (3+\\sqrt{10})^2."),
  "Expand and simplify \\((3+\\sqrt{10})^2\\).",
);
assert.equal(
  wrapBareLatexInText("\\frac{3\\sqrt{15}}{3\\sqrt{5}} का सरलतम रूप ज्ञात कीजिए।"),
  "\\(\\frac{3\\sqrt{15}}{3\\sqrt{5}}\\) का सरलतम रूप ज्ञात कीजिए।",
);
assert.equal(
  wrapBareLatexInText("Simplify \\sqrt{3} + \\sqrt{5} now"),
  "Simplify \\(\\sqrt{3} + \\sqrt{5}\\) now",
);

// Already-delimited math and plain prose are left exactly as they are.
for (const untouched of ["Already \\(\\sqrt{2}\\) fine and $x^2$ too.", "No latex here at all."]) {
  assert.equal(wrapBareLatexInText(untouched), untouched);
}

// Options/answers: the whole value is wrapped when it holds bare commands.
assert.equal(wrapBareLatexOption("-19 - 6\\sqrt{10}"), "\\(-19 - 6\\sqrt{10}\\)");
assert.equal(wrapBareLatexOption("Irrational"), "Irrational");
assert.equal(wrapBareLatexOption("\\(\\sqrt{2}\\)"), "\\(\\sqrt{2}\\)");

// "\%" is only an escape inside math; prose must show a plain "%".
assert.equal(unescapePercentInProse("So the required result is 20\\%."), "So the required result is 20%.");
assert.equal(
  unescapePercentInProse("So $$30\\times\\frac{100}{150}=20\\%$$ gives 20\\%."),
  "So $$30\\times\\frac{100}{150}=20\\%$$ gives 20%.",
);

// A step whose math already carries "$$" must not produce nested delimiters.
const [step] = formatExplanationSteps([
  { stepId: "s", type: "SIMPLIFICATION", narrative: "", mathLatex: "x=10000-1666=$$6660$$" } as never,
]);
assert.equal(step, "$$\\Rightarrow x=10000-1666=6660$$");
assert.ok(!/\$\$[^$]*\$\$\$\$/.test(step!), "no doubled closing delimiters");

// Plain-text exponents (SRI-001) become math, in any language, and are idempotent.
assert.equal(wrapBareLatexInText("Which is equal to (3^5 × 3^4)/3^1?"), "Which is equal to \\((3^{5} \\times 3^{4})/3^{1}\\)?");
assert.equal(wrapBareLatexInText("Evaluate 8^(2/3)."), "Evaluate \\(8^{\\frac{2}{3}}\\).");
assert.equal(wrapBareLatexOption("3^8"), "\\(3^{8}\\)");
assert.equal(wrapBareLatexInText("Already \\(a^{2}\\) and the value is 12."), "Already \\(a^{2}\\) and the value is 12.");
assert.equal(wrapBareLatexInText(wrapBareLatexInText("2^3")), "\\(2^{3}\\)");

// Thousands separators stay inside the math run.
assert.equal(wrapBareLatexInText("₹9,344 × (5/4)^3 = ₹18,250"), "₹\\(9,344 \\times (5/4)^{3}\\) = ₹18,250");

console.log("bare-latex and explanation delimiter tests passed");
