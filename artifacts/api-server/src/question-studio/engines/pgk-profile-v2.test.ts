import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-001";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const profile = (n: number) => "PGK-001-CP001-Q" + String(n).padStart(3, "0");
const groups = [[3, 6, 31], [16, 17, 20, 36, 116], [46, 66], [59, 68], [110, 133], [126, 130]];
const concept = (id: string) => groups.find(group => group.some(n => profile(n) === base(id)))?.[0] ?? base(id);

for (const language of languages) {
  test(language + " profile has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 78);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
    for (const n of [3, 6, 19, 20]) {
      assert.equal(rows.find(q => q.englishQuestionId === profile(n)), legacy[language].find(q => q.englishQuestionId === profile(n)));
    }
    for (const row of rows) {
      assert.equal(new Set(row.options.map(o => o.normalize("NFC").trim())).size, 4);
      assert.equal(row.options[row.correctIndex], row.canonicalAnswer);
      assert.ok(row.sourceIds.length && row.sourceFactIds.length);
      const english = pgkActiveCorpora.en.find(q => q.questionId === row.englishQuestionId)!;
      assert.equal(row.correctIndex, english.correctIndex);
      assert.equal(row.qlId, english.qlId);
      assert.equal(row.difficulty, english.difficulty);
    }
    for (const english of legacy.en.filter(q => q.cpId === cp)) {
      const id = english.questionId;
      const saved = replayPgk001Question({ packageId: "PGK-001", language: "en", cpId: cp, qlId: english.qlId,
        questionId: id, canonicalProblemId: id, questionLanguageId: id }, language);
      assert.equal(saved.stem, legacy[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (let n = 1; n <= 6; n++) {
      const ql = "PGK-001-QL-00" + n;
      const lane = rows.filter(q => q.qlId === ql);
      const counts = [0,1,2,3].map(i => lane.filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      const result = await adapter.generate({ ...request, language, patternId: ql, count: 7, pgkExcludedQuestionIds: new Set() });
      assert.ok(result.questions.every(q => q.qlId === ql));
    }
  });

  test(language + " draws every fresh concept exactly once, then reports exhaustion", async () => {
    const history = new Set<string>();
    const concepts = new Set<string | number>();
    for (let i = 0; i < 8; i++) {
      const count = i === 7 ? 2 : 10;
      const batch = await adapter.generate({ ...request, count, language, seed: "repeat", pgkExcludedQuestionIds: history });
      assert.equal(batch.questions.length, count);
      for (const q of batch.questions) {
        const id = String(q.questionId);
        assert.ok(!concepts.has(concept(id)), id);
        concepts.add(concept(id));
        history.add(id);
      }
    }
    assert.equal(concepts.size, 72);
    await assert.rejects(adapter.generate({ ...request, count: 1, language, pgkExcludedQuestionIds: history }),
      { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  });
}

test("changing language, difficulty or edition does not reset history", async () => {
  const history = new Set([profile(23) + "-PA", profile(3), profile(20) + "-HI"]);
  for (const language of languages) {
    const blocked = pgkConflictingIds(history, language).map(base);
    for (const n of [3, 6, 116, 123]) assert.ok(blocked.includes(profile(n)));
    for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
      const result = await adapter.generate({ ...request, language, difficulty, count: 3, pgkExcludedQuestionIds: history });
      for (const q of result.questions) {
        assert.equal(q.difficulty, difficulty);
        assert.ok(!pgkConflictingIds(history, language).includes(String(q.questionId)));
        history.add(String(q.questionId));
      }
    }
  }
  const conflicts = pgkWriteConflictIds(new Set([profile(123) + "-HI"]), "hi");
  for (const suffix of ["", "-HI", "-PA"]) assert.ok(conflicts.includes(profile(23) + suffix));
});

test("changing seeds and languages across a complete cycle keeps every fact fresh", async () => {
  const history = new Set<string>();
  const seen = new Set<string | number>();
  for (let i = 0; i < 8; i++) {
    const batches = await Promise.all(languages.map(language => adapter.generate({
      ...request, count: 9, language, seed: "cycle-" + i, pgkExcludedQuestionIds: history,
    })));
    const expected = batches[0]!.questions.map(q => base(q.questionId));
    for (const batch of batches) assert.deepEqual(batch.questions.map(q => base(q.questionId)), expected);
    for (const q of batches[i % 3]!.questions) {
      const id = String(q.questionId);
      assert.ok(!seen.has(concept(id)), id);
      seen.add(concept(id));
      history.add(id);
    }
  }
  assert.equal(seen.size, 72);
  for (const language of languages) {
    await assert.rejects(adapter.generate({ ...request, language, count: 1, pgkExcludedQuestionIds: history }),
      { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  }
});
