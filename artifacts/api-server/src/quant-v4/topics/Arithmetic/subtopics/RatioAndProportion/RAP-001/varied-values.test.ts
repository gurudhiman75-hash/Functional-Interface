import assert from "node:assert/strict";
import test from "node:test";
import { runRap001Pipeline } from "./pipeline";
import { RAP_001_CP_IDS } from "./types";
import { RAP001_VARIANT } from "./varied-values";

test("new RAP-001 batches vary the arithmetic for the same 1,000 template selections", () => {
  const before = new Set<string>();
  const after = new Set<string>();
  const coinCounts = new Set<number>();
  for (let i = 0; i < 1000; i++) {
    const cp = RAP_001_CP_IDS[i % RAP_001_CP_IDS.length]!;
    const old = runRap001Pipeline(cp, { language: "en", seed: "rap-001-test:" + i });
    const current = runRap001Pipeline(cp, {
      language: "en",
      seed: ["rap-001-test", RAP001_VARIANT, i].join(":"),
      questionLanguageId: old.questionLanguageId,
      difficultyBand: old.difficultyBand,
    });
    assert.equal(current.questionLanguageId, old.questionLanguageId);
    assert.equal(current.difficultyBand, old.difficultyBand);
    assert.ok(current.validation.valid, current.questionId);
    before.add(old.stem);
    after.add(current.stem);
    const v = current.parameters.variables;
    const answer = Number(current.solver.answerValue);
    const a = Number(v.numA), b = Number(v.numB);
    switch (current.parameters.taskKind) {
      case "meanProportional":
        assert.equal(answer ** 2, a * b);
        break;
      case "thirdProportional":
        assert.equal(a * answer, b ** 2);
        break;
      case "fourthProportional":
        assert.equal(a * answer, b * Number(v.numC));
        break;
      case "multiDenominationMapping": {
        const terms = [1,2,3,4].map(j => 10 * Number(v["valRatio" + j]) / Number(v["denom" + j]));
        const pos = [1,2,5,10].indexOf(Number(v.targetDenom));
        assert.equal(answer * terms.reduce((x,y) => x+y), Number(v.totalCoins) * terms[pos]!);
        coinCounts.add(answer);
        break;
      }
    }
  }
  assert.ok(coinCounts.size >= 8, "the requested coin count should vary across batches");
  assert.ok(after.size >= 970, "too many repeated questions in the new sample");
  assert.ok(after.size > before.size);
});

test("saved denomination questions keep their original givens and answer", () => {
  const q = runRap001Pipeline("RAP-CP-005", { language: "en", seed: "rap-001-test:10" });
  assert.equal(q.questionLanguageId, "RAP-QL-023");
  assert.equal(q.parameters.variables.totalCoins, 22);
  assert.equal(q.parameters.variables.targetDenom, 10);
  assert.equal(Number(q.solver.answerValue), 1);
});
