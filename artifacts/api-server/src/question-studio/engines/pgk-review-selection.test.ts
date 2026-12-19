import assert from "node:assert/strict";
import test from "node:test";
import { hasNativeReplaySeed, nativeSourceQuestion } from "../persisted-native-review-format";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as pools,
  pgkConflictingIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";
import { pgkExtensionCandidates } from "./knowledge-v1-pgk001-extensions-v1";

const request = { packageId: "PGK-001", count: 10, difficulty: "Medium" };
test("fresh Punjab GK draws exclude saved IDs and identical stems even with the same shuffle", async () => {
  const original = (await adapter.generate(request)).questions;
  assert.equal(original[0]?.questionId, "PGK-001-CP005-Q020");
  const excluded = new Set(original.map(q => String(q.questionId)));
  const next = (await adapter.generate({ ...request, pgkExcludedQuestionIds: excluded })).questions;
  assert.equal(next.length, 10);
  assert.equal(new Set([...original, ...next].map(q => q.stem)).size, 20);
  assert.deepEqual((await adapter.generate(request)).questions, original);
  const repeated = pools.en.find(q => pools.en.some(r => r.questionId !== q.questionId && r.stem === q.stem))!;
  assert.ok(pgkConflictingIds(new Set([repeated.questionId]), "en").length > 1);
  await assert.rejects(adapter.generate({ ...request,
    pgkExcludedQuestionIds: new Set([...pools.en.map(q => q.questionId), ...pgkExtensionCandidates("en").map(q => q.questionId)]) }),
    { code: "PGK_UNUSED_POOL_EXHAUSTED", statusCode: 422 });
});

test("every saved English PGK identity resolves its exact approved Hindi and Punjabi versions", async () => {
  for (const q of pools.en) {
    const payload = { packageId: "PGK-001", language: "en", questionId: q.questionId,
      questionLanguageId: q.questionId, canonicalProblemId: q.questionId, cpId: q.cpId, qlId: q.qlId };
    assert.ok(hasNativeReplaySeed(payload));
    assert.deepEqual(replayPgk001Question(payload, "en"), nativeSourceQuestion({ ...q }));
    for (const language of ["hi", "pa"] as const) {
      const version = replayPgk001Question(payload, language);
      const expected = pools[language].find(r => r.questionId === q.questionId + "-" + language.toUpperCase())!;
      assert.deepEqual(version, nativeSourceQuestion({ ...expected }));
      assert.equal(version.correctIndex, q.correctIndex);
      assert.equal(new Set(version.options).size, 4);
    }
  }
  const [saved] = (await adapter.generate(request)).questions;
  assert.throws(() => replayPgk001Question({ ...saved, cpId: "wrong" }, "hi"), /IDENTITY_DRIFT/);
  assert.throws(() => replayPgk001Question({ ...saved, qlId: "wrong" }, "pa"), /IDENTITY_DRIFT/);
});
