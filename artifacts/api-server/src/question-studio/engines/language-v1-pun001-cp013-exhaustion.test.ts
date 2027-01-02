import { languageV1Pun001QuestionStudioAdapterV1 } from "./language-v1-pun001-adapter-v1";
import assert from "node:assert/strict";
import { CP013_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP013";
import { addedFamilies, extraLimits } from "../../punjabi-v1/packages/PUN-001/checkpoints/expansion";
import { punKey } from "../pun-selection";
import { languageV1QuestionStudioAdapter as router } from "./language-v1-adapter";

// Build the history from actual generator ranks, independently of Studio's traversal.
// A repeated semantic key or an inaccessible last rank breaks the advertised capacity.
const practiceAnswers = [
  "ਹੈਂ", "ਪੜ੍ਹੋਗੀਆਂ", "ਖੋਲ੍ਹੋ", "ਕਰਾਂਗੀ", "ਹੋ", "ਸਨ", "ਵੀਰੇ, ਤੂੰ ਕਦੋਂ ਆਵੇਂਗਾ?", "ਆਏ ਹਨ",
  "ਹੈਂ", "ਹੋ", "ਹਾਂ", "ਹੈ", "ਹਨ", "ਹੈਂ", "ਹਾਂ", "ਹੋ", "ਹਨ", "ਹੈ", "ਹੋ", "ਹੈਂ", "ਹਾਂ", "ਹੈ", "ਹਨ", "ਹਾਂ", "ਹੈਂ", "ਹੋ", "ਹਨ", "ਹੈ", "ਹੈਂ", "ਹੋ", "ਚੱਲੋ", "ਦੱਸੋ", "ਬੈਠੋ", "ਪੜ੍ਹੋ", "ਸੁਣੋ", "ਦੌੜੋ", "ਚੁੱਕੋ", "ਖਿੱਚੋ", "ਲਿਖੋ", "ਕਰੋ", "ਸੋਚੋ", "ਕਰੋ", "ਖਿੱਚੋ", "ਰੱਖੋ", "ਫੜੋ", "ਬੋਲੋ", "ਲੱਭੋ", "ਰੱਖੋ", "ਖੋਲ੍ਹੋ", "ਤੁਰੋ",
];
const all = new Set<string>();
const families = [...CP013_FAMILIES, ...addedFamilies("CP013")];
assert.equal(families.length, 13);
for (const family of families) {
  const selector = `PUN-001-CP013-${family.familyId}` as const;
  const size = "semanticCapacity" in family ? family.semanticCapacity : extraLimits.get(selector);
  assert.ok(typeof size === "number" && size > 0, selector);
  const difficulty = family.targetDifficulties[0]!;
  const history: string[] = [];
  let lastId = "";
  for (let rank = 1; rank <= size; rank++) {
    const q = family.generate(rank, difficulty);
    if (family.familyId === "F12") assert.equal(q.options[q.correctIndex], practiceAnswers[rank-1]);
    const key = punKey(q.stem, q.options, q.id, q.correctIndex);
    assert(!all.has(key), q.id);
    all.add(key);
    history.push(key);
    lastId = q.id;
  }
  const request = {
    packageId: "PUN-001", canonicalProblemId: selector, language: "pa" as const,
    runtimeMode: "review-only", difficulty, count: 1, seed: "cp013-last-rank",
  };
  const last = await router.generate({ ...request, punExcludedKeys: history.slice(0, -1) });
  assert.equal(last.questions[0]?.questionId, lastId, selector);
  await assert.rejects(router.generate({ ...request, punExcludedKeys: history }), {
    statusCode: 409, message: /No unused CP013/,
  });
}
assert.equal(all.size, 241869);
console.log("CP013 composite history passed for", all.size, "distinct questions");

// Compare the real language router with the package adapter, including history.
const syntaxRequest = {
  packageId: "PUN-001", language: "pa" as const,
  canonicalProblemId: "PUN-001-CP013", seed: "syntaxs-coverage",
  difficulty: "Mixed" as const, count: 36,
};
await assert.rejects(router.generate({ ...syntaxRequest, count: 1, punExcludedKeys: [...all] }), {
  statusCode: 409, message: /No unused CP013/,
});
const syntaxMixed = await router.generate(syntaxRequest);
assert.equal(syntaxMixed.questions.length, 36);
assert.equal(new Set(syntaxMixed.questions.map(q => q.familyId)).size, 13);
for (const [id, difficulty, capacity] of [
  ["F01", "Medium", 200], ["F02", "Easy", 200], ["F03", "Easy", 200],
  ["F04", "Medium", 200], ["F05", "Easy", 250], ["F06", "Medium", 250],
  ["F07", "Hard", 200], ["F08", "Hard", 39800], ["F09", "Easy", 250],
  ["F10", "Easy", 242], ["F11", "Hard", 200000], ["F12", "Medium", 50],
  ["F13", "Easy", 27],
] as const) {
  const request = { ...syntaxRequest, canonicalProblemId: "PUN-001-CP013-" + id,
    difficulty, count: Math.min(50, capacity) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys = new Set<string>();
  // All ranks and exhaustion are checked above. Cap pagination work for large pair products.
  const pageLimit = Math.min(capacity, 200);
  while (keys.size < pageLimit) {
    const count = Math.min(50, pageLimit - keys.size);
    const batch = await router.generate({
      ...request, count, punExcludedKeys: [...keys],
    });
    if (!keys.size) assert.deepEqual(batch.questions, direct.questions);
    assert.equal(batch.questions.length, count);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.humanReviewApproved, false);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.difficulty, difficulty);
      if (id === "F10") assert.equal(String(q.stem).split("____").length, 2);
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!keys.has(key), id + " repeated a question");
      keys.add(key);
    }
  }
  assert.equal(keys.size, pageLimit);
  if (pageLimit === capacity) await assert.rejects(() => router.generate({
    ...request, count: 1, punExcludedKeys: [...keys],
  }), { statusCode: 409, message: /No unused CP013/ });
  const reset = await router.generate(request);
  assert.deepEqual(reset.questions, direct.questions);
}
