import test from "node:test";
import assert from "node:assert/strict";
import {
  generateNumberSystemEngineBatch as generate,
  replayNumberSystemQuestion as replay,
} from "./quant-number-system";
import {
  nativeSourceQuestion,
  supportsExactNativeReplay,
} from "./persisted-native-review-format";

test("Number System reproduces every delivered template from its persisted English seed", async () => {
  for (let i = 1; i <= 268; i++) {
    const id = "NUM-QL-" + String(i).padStart(3, "0");
    const q: any = (await generate({
      questionLanguageId: id,
      count: 1,
      language: "en",
      examProfile: "SSC_CGL_TIER_I",
      seed: "chapter:mix:slot:12",
    }))!.questions[0];
    assert.ok(supportsExactNativeReplay(q.packageId));
    for (const language of ["en", "hi", "pa"] as const) {
      const other: any = await replay(
        q.packageId,
        q.canonicalProblemId,
        id,
        q.seed,
        language,
        q.requestedExamProfile,
      );
      assert.deepEqual(
        other.sourceMathematicalState,
        q.sourceMathematicalState,
        id,
      );
      assert.equal(other.correctIndex, q.correctIndex, id);
      assert.equal(other.options.length, q.options.length, id);
      if (language === "en")
        assert.deepEqual(
          nativeSourceQuestion(other),
          nativeSourceQuestion(q),
          id,
        );
      else assert.match(other.stem, language === "hi" ? /[अ-ॿ]/u : /[ਁ-੿]/u, id);
    }
  }
});

test("Retry suffixes, banking options and colon-separated seeds survive an exact replay", async () => {
  const batch = await generate({
    questionLanguageId: "NUM-QL-018",
    language: "en",
    examProfile: "BANKING_PRELIMS",
    count: 50,
    seed: "slot:9:retry:3",
  });
  let retries = 0;
  for (const q of batch!.questions as any[]) {
    if (/:retry:\d+:NUM-CP-004:0$/.test(q.seed)) retries++;
    const args = [
      q.packageId,
      q.canonicalProblemId,
      q.questionLanguageId,
      q.seed,
    ] as const;
    for (const language of ["en", "hi", "pa"] as const) {
      const recovered = await replay(...args, language, q.requestedExamProfile);
      assert.equal(recovered.correctIndex, q.correctIndex);
      assert.deepEqual(
        recovered.sourceMathematicalState,
        q.sourceMathematicalState,
      );
      if (language === "en")
        assert.deepEqual(
          nativeSourceQuestion(recovered),
          nativeSourceQuestion(q),
        );
    }
  }
  assert.ok(retries > 0);
});

test("One has one positive divisor even though its prime factor list is empty", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const q = (await generate({
      questionLanguageId: "NUM-QL-046",
      seed: "factor623",
      language,
      count: 1,
    }))!.questions[0]!;
    assert.equal(q.answer, "1");
    assert.match(String(q.explanation), /1 ÷ 1 = 1/);
    assert.doesNotMatch(String(q.explanation), /^1 = 1$/m);
  }
});
