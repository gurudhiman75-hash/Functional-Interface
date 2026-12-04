import test from "node:test";
import assert from "node:assert/strict";
import { polishInterestStem, tablesToFactLines, unwrapPlainPercentAndOrdinals } from "./int-001-learner-text-polish";

test("a one-row record table becomes a line of facts; the introducing sentence and the '?' cell are dropped", () => {
  const stem = "Complete the compound-interest record shown below.\n\n| Principal | Rate | Time | Compound interest |\n| --- | --- | --- | --- |\n| ₹5,00,000 | 5% | 2 years | ? |\n\nFind the compound interest.";
  assert.equal(tablesToFactLines(stem), "Principal: ₹5,00,000; Rate: 5%; Time: 2 years.\n\nFind the compound interest.");
});

test("a two-column Item/Value table keeps its rows and uses the danda in Hindi", () => {
  const stem = "| विवरण | मान |\n|---|---:|\n| 2 वर्षों का साधारण ब्याज | ₹4,000 |\n| 2 वर्षों का चक्रवृद्धि ब्याज | ₹4,400 |\n\nवार्षिक दर ज्ञात कीजिए।";
  assert.equal(tablesToFactLines(stem, "hi"), "2 वर्षों का साधारण ब्याज: ₹4,000; 2 वर्षों का चक्रवृद्धि ब्याज: ₹4,400।\n\nवार्षिक दर ज्ञात कीजिए।");
});

test("a real grid (several rows and columns) stays a table", () => {
  const grid = "Two plans:\n\n| Year | Plan A | Plan B |\n| --- | --- | --- |\n| 1 | 10% | 12% |\n| 2 | 15% | 20% |\n\nFind the difference.";
  assert.equal(tablesToFactLines(grid), grid);
});

test("plain percentages and ordinals lose their maths markup; fractions keep it", () => {
  assert.equal(unwrapPlainPercentAndOrdinals("दर \\(12.5\\%\\) और $3^{\\text{rd}}$ year"), "दर 12.5% और 3rd year");
  assert.equal(unwrapPlainPercentAndOrdinals("$\\frac{3}{2}$"), "$\\frac{3}{2}$");
});

test("compound-interest stems that never say 'compounded' now say it, once", () => {
  const stem = "A fixed deposit matures to ₹14,580 after 2 years at 8% per annum. What was the initial deposit?";
  const polished = polishInterestStem(stem, "en", "INT-QL-055");
  assert.ok(polished.startsWith("Interest is compounded annually."));
  assert.equal(polishInterestStem(polished, "en", "INT-QL-055"), polished);
  assert.equal(polishInterestStem(stem, "en", "INT-QL-001"), stem);
});

test("polishing never changes a number", () => {
  const stem = "| Item | Value |\n|---|---:|\n| Principal | ₹80,000 |\n| Annual rate | 5% |\n| Time | 3 years |\n\nFind the difference.";
  const digits = (t: string) => (t.match(/\d[\d,.]*/gu) ?? []).map((n) => n.replace(/[.,]+$/u, ""));
  assert.deepEqual(digits(polishInterestStem(stem, "en")), digits(stem));
});

test("a investment becomes an investment; CI/SI are spelled out in Hindi and Punjabi", () => {
  assert.equal(polishInterestStem("a investment grows", "en"), "an investment grows");
  assert.ok(polishInterestStem("2 वर्षों बाद CI, SI से कितना अधिक?", "hi").includes("चक्रवृद्धि ब्याज, साधारण ब्याज से"));
  assert.ok(polishInterestStem("2 ਸਾਲਾਂ ਬਾਅਦ CI, SI ਨਾਲੋਂ ਕਿੰਨਾ ਵੱਧ?", "pa").includes("ਮਿਸ਼ਰਤ ਵਿਆਜ, ਸਧਾਰਣ ਵਿਆਜ ਨਾਲੋਂ"));
});
