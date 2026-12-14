import assert from "node:assert/strict";
import test from "node:test";
import { statisticsPaper } from "./exam-paper";

const languages = ["en", "hi", "pa"] as const;
async function loadPackage(n: number) {
  const code = String(n).padStart(3, "0"),
    packageId = "STAT-" + code;
  const runtime = await import(`./${packageId}/question-studio-adapter`);
  const registry = await import(`./${packageId}/permanent-ql-registry`);
  const generate =
    runtime[
      `generateStat${code}QuestionStudioBatch${n > 4 ? "ForAdapter" : ""}`
    ];
  const ids: string[] = registry[`STAT${code}_PERMANENT_QLS`].map(
    (d: { qlId: string }) => d.qlId,
  );
  return { generate, packageId, ids, code };
}

test("Full Statistics batches visit 214 distinct owners for both SSC profiles in all languages", async () => {
  const owners = new Set<string>();
  for (let n = 1; n <= 14; n++) {
    const { generate, packageId, ids, code } = await loadPackage(n);
    ids.forEach((id) => owners.add(id));
    for (const examProfile of ["SSC_CGL_TIER_II", "SSC_CGL_JSO"]) {
      const keys = new Map<string, number>();
      for (const language of languages) {
        const batch = await generate({
          packageId,
          language,
          examProfile,
          count: ids.length,
          seed: "paper-mix",
        });
        const paper = statisticsPaper(batch, language);
        assert.deepEqual(
          new Set(
            paper.questions.map(
              (q: { questionLanguageId: string }) => q.questionLanguageId,
            ),
          ),
          new Set(ids),
          packageId,
        );
        for (const [i, q] of paper.questions.entries()) {
          const src = batch.questions[i],
            id = q.questionLanguageId;
          assert.equal(q.canonicalProblemId, "STAT-CP-" + code);
          assert.equal(q.text, q.stem);
          assert.equal(q.answer, src.answer, id);
          assert.equal(q.correctIndex, src.correctIndex, id);
          assert.equal(q.options[q.correctIndex], q.answer, id);
          assert.equal(new Set(q.options).size, 4, id);
          assert.equal(q.questionBankWritable, false);
          assert.equal(q.publiclyPublishable, false);
          assert.equal(q.testEligible, false);
          assert.doesNotMatch(
            q.stem + " " + q.explanation,
            /NaN|undefined|Infinity|\[object Object\]|\+ -\d/,
            id,
          );
          if (language === "en") keys.set(id, q.correctIndex);
          else assert.equal(keys.get(id), q.correctIndex, id);
          if (paper.questionPackages) {
            const saved = paper.questionPackages[i]!;
            assert.equal(saved.stem, q.stem);
            assert.deepEqual(
              saved.explanation,
              q.richExplanation ?? q.explanation,
            );
          }
        }
      }
    }
  }
  assert.equal(owners.size, 214);
});

test("Numerical and language regressions at the preview boundary", async () => {
  const variants = new Set<string>();
  for (const [pkg, qls] of [
    [1, [5]],
    [3, [14, 16]],
    [8, [90]],
    [9, [104, 107, 108]],
    [11, [200]],
    [12, [147, 148]],
    [13, [159]],
    [14, [164, 168]],
  ] as const) {
    const { generate, packageId } = await loadPackage(pkg);
    for (const n of qls)
      for (let seed = 0; seed < 14; seed++)
        for (const language of languages) {
          const questionLanguageId = "STAT-QL-" + String(n).padStart(3, "0");
          const b = await generate({
            packageId,
            questionLanguageId,
            seed: "stat-check-" + seed,
            language,
            count: 1,
          });
          const q = statisticsPaper(b, language).questions[0]!,
            v = q.state;
          const close = (x: number) =>
            assert.ok(
              Math.abs(x - Number(q.answer)) < 0.005001,
              questionLanguageId,
            );
          if (n === 5) {
            const xs = [...v.values].sort((x, y) => x - y);
            close(
              (xs[Math.floor((xs.length - 1) / 2)] +
                xs[Math.floor(xs.length / 2)]) /
                2,
            );
            assert.doesNotMatch(q.stem, /ordered data set/);
          }
          if (n === 14 && language === "en" && q.stem.includes("polygon"))
            variants.add("polygon");
          if (n === 16 && language === "en" && q.stem.includes("ogive"))
            variants.add("ogive");
          if (n === 90) {
            close(v.pB * v.pGivenB);
            if (v.pB * v.pGivenB === 0.125)
              assert.match(q.explanation, /0\.125\\approx 0\.13/);
          }
          if (n === 104 && language === "en")
            assert.ok(q.stem.includes("variance") && q.stem.includes("mean"));
          if (n === 107 || n === 108) {
            assert.match(q.stem, /\| X \| Y = 0 \| Y = 1 \|/);
            const [a, b, c, d] = v.cells;
            close(n === 107 ? (a + b) / (a + b + c + d) : a / (a + b));
          }
          if (n === 200) {
            const [p, a] = q.stem.match(/0\.\d+/g)?.map(Number) ?? [];
            assert.ok(Number.isFinite(p) && Number.isFinite(a));
            assert.ok(
              q.explanation.includes(p + " " + (p < a ? "<" : "≥") + " " + a),
              q.explanation,
            );
            assert.equal(v.answer, p < a ? "Reject H₀" : "Fail to reject H₀");
            variants.add(v.answer);
          }
          if (n === 147 || n === 148) {
            assert.ok(q.options.every((o: string) => Number(o) > 0));
            close(
              n === 147
                ? v.msBetween / v.msWithin
                : (v.ssBetween * (v.N - v.k)) / (v.ssWithin * (v.k - 1)),
            );
          }
          if (n === 159 && language === "en") {
            const input = q.stem.split(" tonnes")[0].match(/\d+/g).map(Number);
            const j = Math.floor(input.length / 2);
            close((input[j - 1] + input[j] + input[j + 1]) / 3);
          }
          if (n === 164 && q.stem.includes("|")) {
            const pairs = [...q.stem.matchAll(/\| (\d+) \| (\d+) \|/g)];
            assert.equal(pairs.length, 3);
            close(
              (100 * pairs.reduce((a, m) => a + Number(m[2]), 0)) /
                pairs.reduce((a, m) => a + Number(m[1]), 0),
            );
            variants.add("basket");
          }
          if (n === 168) {
            const [l, p] = q.stem.match(/\d+/g).map(Number);
            close(Math.sqrt(l * p));
          }
        }
  }
  assert.deepEqual(
    variants,
    new Set(["polygon", "ogive", "Reject H₀", "Fail to reject H₀", "basket"]),
  );
});
