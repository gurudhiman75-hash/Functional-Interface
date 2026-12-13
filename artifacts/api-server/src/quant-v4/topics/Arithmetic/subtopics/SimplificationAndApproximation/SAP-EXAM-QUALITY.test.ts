import assert from "node:assert/strict";
import { generateQuestion } from "../../../../question-studio-generation-engine";
import {
  SAP_SELECTABLE_CP_IDS,
  getSapQuestionStudioQlIds,
  runSapQuestionStudioPipeline,
  replaySapQuestionStudioSource,
  sapSupportsBand,
} from "./question-studio-adapter";
import { localizeSapQuestionPackage } from "./localization/runtime";
import { presentSapPackage, sapMath } from "./exam-presentation";
import { generateSapBankingQuestionStudioBatch } from "./question-studio-banking-integration";
import { SAP_BANKING_SPEED_PROFILES } from "./banking-speed-profile";

assert.equal(sapMath("⟦1/2⟧⁄⟦3/4⟧"), String.raw`\(\frac{\frac{1}{2}}{\frac{3}{4}}\)`);
assert.equal(sapMath("√? + 3^x"), String.raw`\(\sqrt{?} + 3^x\)`);
assert.throws(() => runSapQuestionStudioPipeline("SAP-CP-010", { difficulty: "Hard" }), /No active/);
// Additional sequential source seeds cover alternate wording and operations.
const variants = Number(process.env.SAP_EDITORIAL_SEEDS ?? 4);
const rounding = replaySapQuestionStudioSource("SAP-CP-008", "SAP-QL-138", "audit", 1);
assert.match(rounding.stem, /2 × 87/);
assert.equal(rounding.answer, "270");
for (const p of [
  rounding,
  localizeSapQuestionPackage(rounding, "hi"),
  localizeSapQuestionPackage(rounding, "pa"),
]) {
  const lines = presentSapPackage(p, rounding).explanation.lines.join(" ");
  assert.match(lines, /87 → 90/);
  assert.doesNotMatch(lines, /2 → 0/);
}
// These steps should explain how to undo subtraction and avoid repeated operation captions.
for (const [id, cp, expected] of [
  ["104", "006", "36 + 180 = 216"],
  ["051", "003", "744 ÷ 10 = 74.4"],
  ["201", "012", "180 ÷ 45 = 4"],
] as const) {
  const en = replaySapQuestionStudioSource("SAP-CP-" + cp, "SAP-QL-" + id, "audit", 1);
  for (const src of [en, localizeSapQuestionPackage(en, "hi"), localizeSapQuestionPackage(en, "pa")]) {
    const steps = presentSapPackage(src, en).explanation.lines;
    assert.ok(
      steps.some((line: string) => line.includes(sapMath(expected).slice(2, -2))),
      steps.join(" "),
    );
    assert.doesNotMatch(steps.join("\n"), /^(Add|Subtract|Multiply|Divide|जोड़िए|घटाइए|ਜੋੜੋ|ਘਟਾਓ):/m);
  }
}
let tested = 0;
for (const cp of SAP_SELECTABLE_CP_IDS) {
  for (const ql of getSapQuestionStudioQlIds(cp)) {
    for (let j = 0; j < 3 + variants; j++) {
      const english =
        j >= 3 && cp !== "SAP-CP-013"
          ? replaySapQuestionStudioSource(cp, ql, "audit", j - 2)
          : runSapQuestionStudioPipeline(cp, {
              questionLanguageId: ql,
              seed: j < 3 ? "paper-" + j : "audit" + (j - 2),
            });
      for (const lang of ["en", "hi", "pa"] as const) {
        const source = lang === "en" ? english : localizeSapQuestionPackage(english, lang);
        const pkg = presentSapPackage(source, english);
        assert.equal(pkg.correctIndex, english.correctIndex, ql);
        assert.ok(pkg.stem.trim() && pkg.explanation.lines.length, ql);
        assert.doesNotMatch(
          pkg.stem,
          /structural shortcut|compressing the repeated block|correct fraction operations|text\{ × \}|candidate value/i,
        );
        if (lang !== "en") {
          assert.match(pkg.stem, lang === "hi" ? /[ऀ-ॿ]/u : /[਀-੿]/u, ql);
          assert.doesNotMatch(pkg.stem.replace(/\\[a-z]+/gi, ""), /[a-z]{3,}/i, ql + " " + pkg.stem);
        }
        if (ql === "SAP-QL-136" || ql === "SAP-QL-138") {
          const prompt = pkg.stem.split("\n")[0]!;
          const operands = english.stem.split("Estimate ")[1]!.match(/\d+/g)!;
          for (const v of operands.filter((v) => v !== "2")) assert.ok(prompt.includes(v));
          assert.doesNotMatch(prompt, /\b2\b/);
        }
        if (ql === "SAP-QL-194" || ql === "SAP-QL-204" || ql === "SAP-QL-206")
          assert.ok(pkg.explanation.lines.length >= 3);
        if (ql === "SAP-QL-045" && english.stem.includes("27 recurring"))
          assert.ok(pkg.stem.includes("\\overline{27}"));
        if (ql === "SAP-QL-205") assert.doesNotMatch(pkg.stem, /\?\\%/);
        if (ql === "SAP-QL-033") assert.match(pkg.stem, /4:/);
        assert.deepEqual(pkg.options, source.options.map(sapMath));
        assert.equal(pkg.options[pkg.correctIndex], pkg.answer, ql);
        assert.equal(pkg.rawAnswer, source.answer);
        assert.equal(new Set(pkg.options).size, 4, ql);
        for (const text of [pkg.stem, ...pkg.options, ...pkg.explanation.lines]) {
          assert.doesNotMatch(text, /undefined|NaN|Infinity|[⟦⟧⁄√∛̅]|\^\\\)/u, ql + " " + text);
          assert.equal(sapMath(text), text, ql + " " + text);
        }
        tested++;
      }
    }
  }
}
assert.equal(tested, 227 * 3 * (3 + variants));
for (const difficulty of [undefined, "Easy", "Medium", "Hard"] as const) {
  const expected = SAP_SELECTABLE_CP_IDS.filter((cp) => sapSupportsBand(cp, difficulty));
  for (const language of ["en", "hi", "pa"] as const) {
    const result = await generateQuestion({
      packageId: "SAP",
      topic: "Arithmetic",
      subtopic: "Simplification & Approximation",
      language,
      difficulty,
      count: expected.length,
      seed: "coverage",
    });
    assert.deepEqual(result.questions.map((q: any) => q.canonicalProblemId).sort(), expected);
  }
  for (const examProfile of ["BANKING_PRELIMS", "BANKING_MAINS"] as const) {
    const cps = SAP_BANKING_SPEED_PROFILES[examProfile].eligibleCpIds.filter(
      (cp) =>
        sapSupportsBand(cp, difficulty) &&
        !(examProfile === "BANKING_PRELIMS" && difficulty === "Hard" && cp === "SAP-CP-011"),
    );
    const result = await generateSapBankingQuestionStudioBatch({
      packageId: "SAP",
      examProfile,
      difficulty,
      count: cps.length,
      seed: "coverage",
    });
    assert.deepEqual(result.questions.map((q) => q.canonicalProblemId).sort(), cps);
  }
}
console.log({ tested, batches: 20 });
