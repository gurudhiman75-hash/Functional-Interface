import { languageV1Pun001QuestionStudioAdapterV1 } from "./language-v1-pun001-adapter-v1";
import assert from "node:assert/strict";
import { CP012_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP012";
import { addedFamilies, extraLimits } from "../../punjabi-v1/packages/PUN-001/checkpoints/expansion";
import { punKey } from "../pun-selection";
import { languageV1QuestionStudioAdapter as router } from "./language-v1-adapter";

// Build the history from actual generator ranks, independently of Studio's traversal.
// A repeated semantic key or an inaccessible last rank breaks the advertised capacity.
const practiceAnswers = [
  "ਆਪ ਬੀਬੀ ਕੋਕਾਂ, ਮੱਤੀਂ ਦੇਵੇ ਲੋਕਾਂ", "ਕਾਹਲੀ ਦੀ ਘਾਣੀ, ਅੱਧਾ ਤੇਲ ਤੇ ਅੱਧਾ ਪਾਣੀ",
  "ਬੂੰਦ-ਬੂੰਦ ਨਾਲ ਘੜਾ ਭਰਦਾ ਹੈ", "ਲੱਸੀ ਨੂੰ ਵੀ ਫੂਕਾਂ ਮਾਰ ਕੇ ਪੀਂਦਾ ਹੈ",
  "ਆਪਣੇ ਘਰ ਦੇ ਹੁਨਰਮੰਦ ਦੀ ਕਦਰ ਨਾ ਹੋਵੇ", "ਦੂਰੋਂ ਕੋਈ ਕੰਮ ਅਸਲ ਨਾਲੋਂ ਸੌਖਾ ਜਾਂ ਚੰਗਾ ਲੱਗਦਾ ਹੈ",
  "ਲੰਮੀ ਉਡੀਕ ਤੇ ਮਿਹਨਤ ਮਗਰੋਂ ਸਫਲਤਾ ਮਿਲਣੀ", "ਨੱਚ ਨਾ ਜਾਣੇ, ਵਿਹੜਾ ਟੇਢਾ",
  "ਗੱਡੀ", "ਟੋਏ", "ਤਾੜੀ", "ਲੰਕਾ ਢਾਹੇ",
];
const all = new Set<string>();
const families = [...CP012_FAMILIES, ...addedFamilies("CP012")];
assert.equal(families.length, 10);
for (const family of families) {
  const selector = `PUN-001-CP012-${family.familyId}` as const;
  const size = "semanticCapacity" in family ? family.semanticCapacity : extraLimits.get(selector);
  assert.ok(typeof size === "number" && size > 0, selector);
  const difficulty = family.targetDifficulties[0]!;
  const history: string[] = [];
  let lastId = "";
  for (let rank = 1; rank <= size; rank++) {
    const q = family.generate(rank, difficulty);
    if (family.familyId === "F09") assert.equal(q.options[q.correctIndex], practiceAnswers[rank-1]);
    const key = punKey(q.stem, q.options, q.id, q.correctIndex);
    assert(!all.has(key), q.id);
    all.add(key);
    history.push(key);
    lastId = q.id;
  }
  const request = {
    packageId: "PUN-001", canonicalProblemId: selector, language: "pa" as const,
    runtimeMode: "review-only", difficulty, count: 1, seed: "cp012-last-rank",
  };
  const last = await router.generate({ ...request, punExcludedKeys: history.slice(0, -1) });
  assert.equal(last.questions[0]?.questionId, lastId, selector);
  await assert.rejects(router.generate({ ...request, punExcludedKeys: history }), {
    statusCode: 409, message: /No unused CP012/,
  });
}
assert.equal(all.size, 7188);
console.log("CP012 composite history passed for", all.size, "distinct questions");

// Compare the real language router with the package adapter, including history.
const proverbRequest = {
  packageId: "PUN-001", language: "pa" as const,
  canonicalProblemId: "PUN-001-CP012", seed: "proverbs-coverage",
  difficulty: "Mixed" as const, count: 27,
};
await assert.rejects(router.generate({ ...proverbRequest, count: 1, punExcludedKeys: [...all] }), {
  statusCode: 409, message: /No unused CP012/,
});
const proverbMixed = await router.generate(proverbRequest);
assert.equal(proverbMixed.questions.length, 27);
assert.equal(new Set(proverbMixed.questions.map(q => q.familyId)).size, 10);
for (const [id, difficulty, capacity] of [
  ["F01", "Easy", 156], ["F02", "Easy", 156], ["F03", "Easy", 156],
  ["F04", "Medium", 156], ["F05", "Medium", 156], ["F06", "Medium", 156],
  ["F07", "Hard", 1248], ["F08", "Hard", 4992], ["F09", "Medium", 12],
] as const) {
  const request = { ...proverbRequest, canonicalProblemId: "PUN-001-CP012-" + id,
    difficulty, count: Math.min(50, capacity) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys = new Set<string>();
  while (keys.size < capacity) {
    const count = Math.min(50, capacity - keys.size);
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
      if (id === "F03") assert(!String(q.stem).includes("____"));
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!keys.has(key), id + " repeated a question");
      keys.add(key);
    }
  }
  assert.equal(keys.size, capacity);
  await assert.rejects(() => router.generate({
    ...request, count: 1, punExcludedKeys: [...keys],
  }), { statusCode: 409, message: /No unused CP012/ });
  const reset = await router.generate(request);
  assert.deepEqual(reset.questions, direct.questions);
}
