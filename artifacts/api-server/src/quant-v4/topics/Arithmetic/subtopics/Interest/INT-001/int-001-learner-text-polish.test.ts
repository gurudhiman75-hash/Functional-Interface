import test from "node:test";
import assert from "node:assert/strict";
import {
  addDayCountNote, groupIndian, groupRupeeAmounts, polishInterestStem, unwrapPlainMathTokens,
} from "./int-001-learner-text-polish";
import { retrofitInterestDirectCalculationLines } from "./interest-direct-calculation-explanation-policy-v1";
import { generateInt001ChapterAdminQuestionStudioBatch } from "./int-001-chapter-question-studio-admin-adapter-v1";

test("Indian grouping", () => {
  assert.equal(groupIndian("2400"), "2,400");
  assert.equal(groupIndian("12000"), "12,000");
  assert.equal(groupIndian("120000"), "1,20,000");
  assert.equal(groupIndian("12345678"), "1,23,45,678");
  assert.equal(groupRupeeAmounts("Deposit ₹12000 earns ₹2400 and ₹254.10; keep ₹1,20,000 and 12000 units"),
    "Deposit ₹12,000 earns ₹2,400 and ₹254.10; keep ₹1,20,000 and 12000 units");
});

test("plain tokens lose LaTeX, real maths keeps it", () => {
  assert.equal(unwrapPlainMathTokens("At $12.5\\%$ on $₹10,240$ for $2$ years"), "At 12.5% on ₹10,240 for 2 years");
  assert.equal(unwrapPlainMathTokens("$\\frac{9}{8}$ stays"), "$\\frac{9}{8}$ stays");
});

test("a day-based stem states the year length once, in every language", () => {
  assert.equal(addDayCountNote("What is the interest after 292 days?", "en"),
    "What is the interest after 292 days (using a 365-day year)?");
  assert.equal(addDayCountNote("after 73 days (using a 365-day year)?", "en"), "after 73 days (using a 365-day year)?");
  assert.match(addDayCountNote("292 दिन बाद ब्याज कितना होगा?", "hi"), /292 दिन \(365 दिन का वर्ष मानें\)/u);
  assert.match(addDayCountNote("292 ਦਿਨਾਂ ਬਾਅਦ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?", "pa"), /292 ਦਿਨਾਂ \(365 ਦਿਨਾਂ ਦਾ ਸਾਲ ਮੰਨੋ\)/u);
  assert.equal(polishInterestStem("Simple interest on ₹12000 for 10 months", "en"), "Simple interest on ₹12,000 for 10 months");
});

test("a decimal answer line keeps its whole number and the answer is shown once", () => {
  const lines = retrofitInterestDirectCalculationLines({
    qlId: "INT-QL-111", language: "en", answer: "16.55%",
    lines: ["Therefore $r=0.1655\\times100=16.55\\%$. The required annual rate is 16.55%.", "16.55%"],
  });
  assert.ok(!lines.includes("55%"), lines.join(" | "));
  assert.equal(lines.filter(line => line.includes("16.55%")).length, 1);
  const repeated = retrofitInterestDirectCalculationLines({
    qlId: "INT-QL-067", language: "en", answer: "₹2,880",
    lines: ["Amount = ₹2,000 × (1 + 20%)^2 = ₹2,880.", "Therefore, the answer is ₹2,880.", "₹2,880"],
  });
  assert.equal(repeated.filter(line => line.includes("₹2,880")).length, 2);
  assert.notEqual(repeated[repeated.length - 1], "₹2,880");
});

test("every Interest QL still yields unique options and a plain-text stem in all languages", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const batch = await generateInt001ChapterAdminQuestionStudioBatch({ checkpointId: "INT-CP-002", language, count: 6, seed: `polish:${language}` });
    for (const q of batch.questions as any[]) {
      assert.ok(!/₹\d{4,}(?![\d,])/u.test(q.stem + q.options.join(" ")), q.stem);
      assert.equal(new Set(q.options).size, 4);
      assert.equal(q.options[q.correctIndex], q.answer);
    }
  }
});

import { dropRepeatedAnswerLine } from "./int-001-learner-text-polish";
test("the answer is dropped only when the line before already states it", () => {
  assert.deepEqual(dropRepeatedAnswerLine(["Amount = ₹2,880.", "₹2,880"], "₹2,880"), ["Amount = ₹2,880."]);
  assert.deepEqual(dropRepeatedAnswerLine(["Work", "₹2,880"], "₹2,880"), ["Work", "₹2,880"]);
  assert.deepEqual(dropRepeatedAnswerLine(["₹2,880"], "₹2,880"), ["₹2,880"]);
});

test("Hindi and Punjabi stems do not state the unknown and then ask for it again", () => {
  assert.equal(
    polishInterestStem("हरप्रीत को ₹18,000 पर समान ब्याज मिलता है। दूसरी अवधि अज्ञात है। दूसरी अवधि ज्ञात कीजिए।", "hi"),
    "हरप्रीत को ₹18,000 पर समान ब्याज मिलता है। दूसरी अवधि ज्ञात कीजिए।",
  );
  assert.equal(
    polishInterestStem("ਹਰਪ੍ਰੀਤ ਨੂੰ ਬਰਾਬਰ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਦੂਜੀ ਮਿਆਦ ਅਣਜਾਣ ਹੈ। ਦੂਜੀ ਮਿਆਦ ਕੱਢੋ।", "pa"),
    "ਹਰਪ੍ਰੀਤ ਨੂੰ ਬਰਾਬਰ ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਦੂਜੀ ਮਿਆਦ ਕੱਢੋ।",
  );
});
