import assert from "node:assert/strict";
import test from "node:test";
import { hasNativeReplaySeed, nativeSourceQuestion } from "../persisted-native-review-format";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  pgkActiveCorpora as pools,
  pgkConflictingIds, pgkQuestionKey, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";
import { pgkExtensionCandidates } from "./knowledge-v1-pgk001-extensions-v1";

const request = { packageId: "PGK-001", count: 10, difficulty: "Medium" };
test("fresh Punjab GK draws exclude saved IDs and identical questions even with the same shuffle", async () => {
  const original = (await adapter.generate(request)).questions;
  assert.equal(original.length, request.count);
  const excluded = new Set(original.map(q => String(q.questionId)));
  const next = (await adapter.generate({ ...request, pgkExcludedQuestionIds: excluded })).questions;
  assert.equal(next.length, 10);
  assert.equal(new Set([...original, ...next].map(q => q.questionId)).size, 20);
  assert.deepEqual((await adapter.generate(request)).questions, original);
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

test("PGK matching prompts distinguish choices but ignore display order", () => {
  const q = { stem: "Which pair is correctly matched?", options: ["A – B", "C – D", "E – F", "G – H"] };
  assert.equal(pgkQuestionKey(q), pgkQuestionKey({ stem: q.stem.slice(0, -1), options: [...q.options].reverse() }));
  assert.notEqual(pgkQuestionKey(q), pgkQuestionKey({ ...q, options: ["B – A", ...q.options.slice(1)] }));
});

test("PGK fresh draws retain distinct matches and protect extension IDs on save", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const pool = pools[language];
    // CP012 now gives its old generic English prompts specific wording.
    // Exercise the same introductory instruction with different matching lists.
    const extensions = pgkExtensionCandidates(language);
    const left = extensions.find(q => q.questionId.includes("MTF-005-"))!;
    const right = extensions.find(q => q.questionId.includes("MTF-006-"))!;
    assert.equal(left.stem.split("\n")[0], right.stem.split("\n")[0]);
    assert.notEqual(pgkQuestionKey(left), pgkQuestionKey(right));
    const keep = new Set([left.questionId, right.questionId,
      extensions.find(q => q.questionId.includes("GAP-047-"))!.questionId,
      pool.find(q => q.questionId.includes("CP013-Q201"))!.questionId,
      pool.find(q => q.questionId.includes("CP015-Q037"))!.questionId,
    ]);
    assert.deepEqual(pgkConflictingIds(new Set([left.questionId]), language), [left.questionId]);
    assert.deepEqual(new Set(pgkConflictingIds(keep, language)), keep);
    const all = [...pool, ...extensions];
    const excluded = new Set(all.map(q => q.questionId).filter(id => !keep.has(id)));
    const result = await adapter.generate({ packageId: "PGK-001", count: keep.size, language, pgkExcludedQuestionIds: excluded });
    assert.deepEqual(new Set(result.questions.map(q => q.questionId)), keep);
  }
});

test("fresh draws block reviewed variants across languages without hiding unrelated questions", async () => {
  for (const language of ["en", "hi", "pa"] as const) {
    const suffix = "-" + language.toUpperCase();
    const coreSuffix = language === "en" ? "" : suffix;
    const aliases = ["049", "971"].map(n => "PGK-001-GAP-" + n + suffix);
    aliases.push("PGK-001-CP007-Q604" + coreSuffix, "PGK-001-CP007-Q610" + coreSuffix);
    const canals = ["018", "020", "029", "305"].map(n => "PGK-001-CP005-Q" + n + coreSuffix);
    const other = "PGK-001-CP005-Q306" + coreSuffix;
    const unrelated = "PGK-001-CP007-Q605" + coreSuffix;
    assert.deepEqual(new Set(pgkConflictingIds(new Set(["PGK-001-CP005-Q020-PA"]), language)), new Set(canals));
    assert.deepEqual(new Set(pgkConflictingIds(new Set(["PGK-001-GAP-971-EN"]), language)), new Set(aliases));
    const keep = new Set([...aliases, ...canals, "PGK-001-GAP-1337" + suffix, "PGK-001-CP005-Q021" + coreSuffix, other, unrelated]);
    const ids = [...pools[language], ...pgkExtensionCandidates(language)].map(q => q.questionId);
    const excluded = new Set(ids.filter(id => !keep.has(id)));
    const draw = (count: number) => adapter.generate({ packageId: "PGK-001", language, count, pgkExcludedQuestionIds: excluded });
    const selected = (await draw(4)).questions.map(q => String(q.questionId));
    assert.equal(selected.filter(id => aliases.includes(id)).length, 1);
    assert.equal(selected.filter(id => canals.includes(id)).length, 1);
    assert.ok(selected.includes(other) && selected.includes(unrelated));
    await assert.rejects(draw(5), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  }
});
