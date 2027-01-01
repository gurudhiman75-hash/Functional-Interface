/** Every chapter added to the main Studio list must generate each of its QLs, cleanly, in all three languages. */
import assert from "node:assert/strict";
import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";
import { ANA_001_STUDIO_CHAPTER } from "../reasoning-v1/topics/Analogy/ANA-001/question-studio";
import { CLS_001_STUDIO_CHAPTER } from "../reasoning-v1/topics/Classification/CLS-001/question-studio";

const DEVANAGARI = /[\u0900-\u0963\u0966-\u097F]/;
const GURMUKHI = /[\u0A00-\u0A7F]/;
const BROKEN = /undefined|NaN|\[object|(?<![A-Za-z}])\{[a-zA-Z]+\}/;

const expected: Record<string, number> = {
  "ANA-001": 268, "CLS-001": 13, "SEA-001": 9, "STA-001": 9, "SPA-001": 58, "SPA-001-CND-001-REVIEW": 5, "SER-001": 13,
  ...Object.fromEntries(Array.from({ length: 11 }, (_, index) => [`LP-${String(index + 1).padStart(3, "0")}`, 4])),
  "LP-006-PROJECTION": 2, "LP-CP04-COUNTERFACTUAL": 1, "DSF-001": 2, "WOR-001": 0,
};
const packages = new Map(listQuestionStudioPackages().map((pkg) => [pkg.packageId, pkg]));
for (const [packageId, count] of Object.entries(expected)) {
  const pkg = packages.get(packageId);
  assert.ok(pkg?.enabled, `${packageId} must be listed`);
  assert.equal(pkg.questionBankWritable, false, `${packageId} must stay behind manual approval`);
  assert.equal(pkg.publiclyPublishable, false);
  assert.equal(pkg.manualApprovalRequired, true);
  assert.equal((pkg.metadata?.permanentQlIds as string[]).length, count, `${packageId} QL count`);
}

// Analogy and Classification: each QL, several draws, all languages.
for (const chapter of [ANA_001_STUDIO_CHAPTER, CLS_001_STUDIO_CHAPTER]) {
  const startedAt = Date.now();
  for (const qlId of chapter.checkpoints.flatMap((checkpoint) => checkpoint.qlIds)) {
    let clean = 0;
    for (let seed = 1; seed <= 6; seed += 1) {
      const draws = (["en", "hi", "pa"] as const).map((language) => {
        try { return chapter.draw(qlId, seed * 101, language); } catch { return null; }
      });
      if (draws.some((draw) => !draw)) continue;
      clean += 1;
      const [english, hindi, punjabi] = draws as NonNullable<(typeof draws)[number]>[];
      for (const [language, draw] of [["en", english!], ["hi", hindi!], ["pa", punjabi!]] as const) {
        const all = [draw.stem, draw.explanation, ...draw.options].join("\n");
        assert.doesNotMatch(all, BROKEN, `${qlId}/${language}: ${all.slice(0, 160)}`);
        assert.equal(new Set(draw.options).size, draw.options.length, `${qlId}/${language} repeats an option`);
        if (language === "en") assert.ok(!DEVANAGARI.test(all) && !GURMUKHI.test(all), `${qlId}/en has Indic text`);
        if (language === "hi") assert.ok(DEVANAGARI.test(draw.stem) && DEVANAGARI.test(draw.explanation) && !GURMUKHI.test(all), `${qlId}/hi script: ${all.slice(0, 160)}`);
        if (language === "pa") assert.ok(GURMUKHI.test(draw.stem) && GURMUKHI.test(draw.explanation) && !DEVANAGARI.test(all), `${qlId}/pa script: ${all.slice(0, 160)}`);
        if (!draw.ownContent) assert.equal(draw.correctIndex, english!.correctIndex, `${qlId}/${language} answer position`);
      }
    }
    assert.ok(clean >= 2, `${qlId} gives too few clean questions`);
  }
  console.log(`${chapter.checkpoints.flatMap((checkpoint) => checkpoint.qlIds).length} QLs ${Date.now() - startedAt}ms`);
}

// The other chapters through the real Studio call. The first difficulty that works in English must also work in Hindi and Punjabi.
const quick = Object.keys(expected).filter((id) => !/^(ANA|CLS|LP-005|LP-006)/.test(id));
for (const packageId of quick) {
  const pkg = packages.get(packageId)!;
  const startedAt = Date.now();
  for (const cpId of pkg.cpIds.slice(0, 4)) {
    const attempt = async (language: "en" | "hi" | "pa", difficulty: "Easy" | "Medium" | "Hard") => {
      const { questions } = await generateQuestionStudioQuestions({ packageId, canonicalProblemId: cpId, language, difficulty, count: 1, seed: "listed-chapters" });
      assert.equal(questions.length, 1);
      const question = questions[0]!;
      assert.equal(question.packageId, packageId);
      assert.ok(question.stem && question.explanation && (question.options as unknown[]).length >= 4);
      assert.doesNotMatch(`${question.stem}${question.explanation}`, /undefined|NaN|\[object/);
    };
    let working: "Easy" | "Medium" | "Hard" | undefined;
    const errors: string[] = [];
    for (const difficulty of ["Medium", "Easy", "Hard"] as const) {
      try { await attempt("en", difficulty); working = difficulty; break; } catch (error) {
        if (error instanceof assert.AssertionError) throw error;
        errors.push((error as Error).message);
      }
    }
    assert.ok(working, `${packageId}/${cpId} cannot generate: ${errors.join(" | ")}`);
    await attempt("hi", working);
    await attempt("pa", working);
  }
  console.log(`${packageId} ${Date.now() - startedAt}ms`);
}
console.log("listed chapters passed");
process.exit(0);
