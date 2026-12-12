import test from "node:test";
import assert from "node:assert/strict";
import { friendlyInterestExplanation } from "./int-001-friendly-explanation";
import {
  INT_001_CHAPTER_ADMIN_QUESTION_STUDIO_PACKAGE,
  generateInt001ExistingLocalizedQuestion,
} from "./int-001-chapter-question-studio-admin-adapter-v1";
import { retrofitInterestDirectCalculationLines } from "./interest-direct-calculation-explanation-policy-v1";

const JARGON = /calculated value|\bfactor\b|amortiz|recurrence|\bq\^|\bB_k\b|\bB_n\b|\bF_k\b|\\cdots|गुणक|ਗੁਣਕ|प्रति ₹1 अंतिम|ਪ੍ਰਤੀ ₹1 ਅੰਤਿਮ|आवधिक|ਮਿਆਦੀ ਦਰ|अवधि-अंत|ਮਿਆਦ-ਅੰਤ|geometric|ज्यामितीय|ਜਿਆਮਿਤੀ|पुनरावृत्ति|ਪੁਨਰਾਵਰਤੀ|Tail interest|लक्ष्य राशि|ਨਿਸ਼ਾਨਾ ਰਕਮ/u;
const ALL_QLS = INT_001_CHAPTER_ADMIN_QUESTION_STUDIO_PACKAGE.permanentQlIds as readonly string[];

test("stiff step labels become plain ones in all three languages", () => {
  const en = friendlyInterestExplanation(
    ["Write the known values: $P=100$.", "Use the formula: $$I=PRT$$", "Substitute the actual values: $$I=1$$", "Complete the arithmetic: $$I=1$$", "Answer: ₹1"],
    { checkpointId: "INT-CP-003", language: "en", answer: "₹1" },
  );
  assert.deepEqual(en.map((l) => l.split(":")[0]), ["Given", "Formula", "Put in the numbers", "Calculate", "Answer"]);
  const hi = friendlyInterestExplanation(["दिए गए मान लिखें: $P=1$.", "सूत्र लिखें: $$I=1$$", "उत्तर: ₹1"], { checkpointId: "INT-CP-003", language: "hi", answer: "₹1" });
  assert.deepEqual(hi.map((l) => l.split(":")[0]), ["दिया है", "सूत्र", "उत्तर"]);
  const pa = friendlyInterestExplanation(["ਦਿੱਤੇ ਮੁੱਲ ਲਿਖੋ: $P=1$.", "ਸੂਤਰ ਲਿਖੋ: $$I=1$$", "ਉੱਤਰ: ₹1"], { checkpointId: "INT-CP-003", language: "pa", answer: "₹1" });
  assert.deepEqual(pa.map((l) => l.split(":")[0]), ["ਦਿੱਤਾ ਹੈ", "ਸੂਤਰ", "ਉੱਤਰ"]);
});

test("an opening sentence is added only when the working would start with numbers", () => {
  const withNumbers = friendlyInterestExplanation(["Given: $P=1$."], { checkpointId: "INT-CP-001", language: "en", answer: "₹1" });
  assert.match(withNumbers[0]!, /^Simple interest stays the same/u);
  const alreadyPlain = friendlyInterestExplanation(["Simple interest is on the original sum."], { checkpointId: "INT-CP-001", language: "en", answer: "" });
  assert.equal(alreadyPlain.length, 1);
});

test("a bare answer line is dropped when the step before it already says it, and labelled otherwise", () => {
  const dropped = friendlyInterestExplanation(["Total = ₹2,880.", "₹2,880"], { checkpointId: "INT-CP-003", language: "en", answer: "₹2,880" });
  assert.deepEqual([...dropped], ["Total = ₹2,880."]);
  const labelled = friendlyInterestExplanation(["Work it out: 1 + 1 = 2."], { checkpointId: "INT-CP-003", language: "en", answer: "₹5" });
  assert.equal(labelled[labelled.length - 1], "Answer: ₹5");
});

test("simple fractions of a computed amount show as decimals, but division steps stay", () => {
  const out = friendlyInterestExplanation(
    ["\\(V_{2}=86250\\times\\left(1+\\frac{15}{100}\\right)=\\frac{198375}{2}\\).", "$$I=\\frac{54000}{100}=540$$", "Answer: ₹540"],
    { checkpointId: "INT-CP-005", language: "en", answer: "₹540" },
  );
  assert.match(out.join("\n"), /=99187\.5\\\)/u);
  assert.match(out.join("\n"), /\\frac\{54000\}\{100\}/u);
});

test("the cut to six lines keeps the step that computes the answer", () => {
  const lines = [
    "First recover the rate from D₃/D₂; then use the 2-year difference to reconstruct the principal.",
    "Given D₂ = ₹1,000 and D₃ = ₹3,200.",
    "First D₃/D₂ = ₹3,200 ÷ ₹1,000 = 3.2.",
    "So r = 100 × (3.2 − 3) = 20%.",
    "Now (r/100)² = (0.2)² = 0.04.",
    "Therefore P = ₹1,000 ÷ 0.04 = ₹25,000.",
    "So the principal is ₹25,000.",
    "₹25,000",
  ];
  const out = retrofitInterestDirectCalculationLines({ qlId: "INT-QL-104", language: "en", lines, answer: "₹25,000" });
  assert.ok(out.some((l) => l.includes("₹1,000 ÷ 0.04")), out.join("\n"));
});

test("every Interest question explains itself without jargon and keeps its answer", async () => {
  const problems: string[] = [];
  for (const ql of ALL_QLS) for (const seed of ["a", "b"]) for (const language of ["en", "hi", "pa"] as const) {
    const q: any = await generateInt001ExistingLocalizedQuestion(ql, seed, language);
    const text = q.explanationLines.join("\n");
    if (JARGON.test(text)) problems.push(`${ql}/${language}/${seed}: jargon -> ${JARGON.exec(text)![0]}`);
    if (q.options[q.correctIndex] !== q.answer) problems.push(`${ql}/${language}/${seed}: answer changed`);
    if (new Set(q.explanationLines).size !== q.explanationLines.length) problems.push(`${ql}/${language}/${seed}: repeated line`);
    if (/\\frac\{\d{4,}\}\{\d{1,2}\}/u.test(text)) problems.push(`${ql}/${language}/${seed}: raw large fraction`);
    if (q.explanationLines.length > 12) problems.push(`${ql}/${language}/${seed}: ${q.explanationLines.length} lines`);
  }
  assert.deepEqual(problems, []);
});

test("English CP-006 uses the approved full explanation (QL-099 derives the rate)", async () => {
  const q: any = await generateInt001ExistingLocalizedQuestion("INT-QL-099", "a", "en");
  assert.ok(q.explanationLines.length >= 4);
  assert.ok(q.explanationLines.some((l: string) => /√|\\sqrt/u.test(l)), q.explanationLines.join("\n"));
});
