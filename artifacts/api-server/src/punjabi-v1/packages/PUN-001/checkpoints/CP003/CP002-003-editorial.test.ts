import assert from "node:assert/strict";
import test from "node:test";
import { CP002_ACTIVE_AUTHORITIES, CP002_CONTEXT_AUTHORITIES } from "../CP002/CP002-authority-pool";
import { CP002_FAMILIES } from "../CP002/generator";
import { CP003_FAMILIES } from "./generator";
import { CP003_NOUN_AUTHORITIES } from "./CP003-noun-corpus";
import { CP003_PRONOUN_CONTEXTS } from "./CP003-pronoun-corpus";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("spelling corrections agree with each canonical entry and each contextual error", () => {
  CP002_ACTIVE_AUTHORITIES.forEach((t, i) => {
    const q = CP002_FAMILIES[0]!.generate(i + 1, "Easy");
    assert.equal(q.options[q.correctIndex], t.correct);
    assert(!q.explanation.startsWith("ਸਹੀ ਸ਼ਬਦ-ਜੋੜ"));
  });
  CP002_CONTEXT_AUTHORITIES.forEach((t, i, all) => {
    for (const [j, wrong] of t.incorrect.entries()) {
      const q = CP002_FAMILIES[1]!.generate(i + j * all.length + 1, "Medium");
      assert(q.stem.includes(t.contextPa!.replace(t.correct, wrong)));
      assert.equal(q.options[q.correctIndex], t.correct);
      assert(q.explanation.includes(t.contextPa!));
      assert(!q.explanation.includes("‘’"));
    }
  });
});

test("noun examples preserve the class and every marked pronoun has a single target", () => {
  const counts = new Map<string, number>();
  CP003_NOUN_AUTHORITIES.forEach((t, i) => {
    const q = CP003_FAMILIES[0]!.generate(i + 1, "Easy");
    assert.equal(q.options[q.correctIndex], t.categoryNamePa);
    if (q.stem.startsWith("ਵਾਕ “")) {
      assert(q.stem.split("”")[0]!.includes(t.word));
      counts.set(t.category, (counts.get(t.category) ?? 0) + 1);
    }
  });
  assert.deepEqual([...counts.values()], [4,4,4,4,4]);
  CP003_PRONOUN_CONTEXTS.forEach((t, i) => {
    const q = CP003_FAMILIES[5]!.generate(i + 1, "Medium");
    for (const option of q.options) assert.equal(option.match(/‘[^’]+’/gu)?.length, 1);
    assert.equal(q.options[q.correctIndex], t.sentence.replace(t.target, `‘${t.target}’`));
  });
  for (let i = 1; i <= 1500; i++) {
    const q = CP003_FAMILIES[9]!.generate(i, "Hard");
    const refs = q.metadata.authorityIds.map(id => CP003_PRONOUN_CONTEXTS.find(row => row.id === id)!);
    assert.deepEqual(q.stem.match(/‘[^’]+’/gu), refs.map(t => `‘${t.target}’`));
    assert.equal(q.options[q.correctIndex], refs.map(t => t.categoryNamePa).join(" — "));
  }
});

test("all core family selectors replay in review mode without human approval", async () => {
  for (const [cp, families] of [["CP002", CP002_FAMILIES], ["CP003", CP003_FAMILIES]] as const) {
    for (const f of families) {
      const req = {packageId:"PUN-001", canonicalProblemId:`PUN-001-${cp}-${f.familyId}`,
        language:"pa" as const, difficulty:f.targetDifficulties[0]!, runtimeMode:"review-only", count:4, seed:"editorial"};
      const result = await adapter.generate(req);
      assert.deepEqual(result, await adapter.generate(req));
      assert.equal(result.questions.length,4);
      assert(result.questions.every(q => q.humanReviewApproved === false));
    }
  }
});

test("all subject completions use the expected form without printing the key", () => {
  ["ਮੈਂ","ਅਸੀਂ","ਤੂੰ","ਤੁਸੀਂ","ਇਹ","ਉਹ","ਇਹ","ਉਹ"].forEach((answer, i) => {
    const q = CP003_FAMILIES[6]!.generate(5 * i + 1, "Medium");
    assert.equal(q.options[q.correctIndex], answer);
    assert(q.stem.includes("___"));
    assert(!q.stem.split(/\s+/).includes(answer));
    assert(q.explanation.includes(q.stem.split("“")[1]!.split("”")[0]!.replace("___", answer)));
  });
});
