import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-009";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const industry = (n: number) => "PGK-001-CP009-Q" + String(n).padStart(3, "0");
for (const language of languages) {
  test(language + " industry has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 78);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
    for (const n of [33]) {
      assert.equal(rows.find(q => q.englishQuestionId === industry(n)),
        legacy[language].find(q => q.englishQuestionId === industry(n)));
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
    for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
      const batch = await adapter.generate({ ...request, language, count: 5, difficulty, seed: "industry" });
      assert.ok(batch.questions.every(q => q.difficulty === difficulty));
    }
    for (const english of legacy.en.filter(q => q.cpId === cp)) {
      const id = english.questionId;
      const saved = replayPgk001Question({ packageId: "PGK-001", language: "en", cpId: cp, qlId: english.qlId,
        questionId: id, canonicalProblemId: id, questionLanguageId: id }, language);
      assert.equal(saved.stem, legacy[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (let n = 56; n <= 62; n++) {
      const ql = "PGK-001-QL-" + String(n).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === ql);
      const counts = [0,1,2,3].map(i => lane.filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      assert.ok(lane.length > legacy.en.filter(q => q.qlId === ql).length);
      const result = await adapter.generate({ ...request, language, patternId: ql, count: lane.length, pgkExcludedQuestionIds: new Set() });
      assert.ok(result.questions.every(q => q.qlId === ql));
    }
  });

  test(language + " historic, reverse and cross-checkpoint aliases block both reads and writes", () => {
    for (const group of [
      [industry(201), industry(1), industry(7), "PGK-001-GAP-1188"],
      [industry(202), industry(8), "PGK-001-GAP-1279"],
      [industry(301), industry(2), industry(13), "PGK-001-QL-176-R01", "PGK-001-MTF-023"],
      [industry(401), industry(3), industry(11), industry(19), industry(20)],
      [industry(402), industry(4), industry(21), industry(22)],
      [industry(409), "PGK-001-QL-178-R02"],
      [industry(504), industry(26), industry(27)],
    ]) {
      for (const id of group) {
        const history = new Set([id + "-HI"]);
        const reads = pgkConflictingIds(history, language).map(base);
        const writes = pgkWriteConflictIds(history, language);
        for (const member of group) {
          assert.ok(reads.includes(member), member);
          for (const suffix of ["", "-EN", "-HI", "-PA"]) assert.ok(writes.includes(member + suffix));
        }
      }
    }
  });
}

test("CP009 consumes each concept once across batches, seeds and locales", async () => {
  const history = new Set<string>();
  const seen = new Set<string>();
  const available = pgkActiveCorpora.en.filter(q => q.cpId === cp).length;
  for (let offset = 0; offset < available; offset += 10) {
    const count = Math.min(10, available - offset);
    const batches = await Promise.all(languages.map(language => adapter.generate({
      ...request, language, count, seed: "cycle-" + offset, pgkExcludedQuestionIds: history,
    })));
    const expected = batches[0]!.questions.map(q => base(q.questionId));
    assert.equal(expected.length, count);
    for (const batch of batches) assert.deepEqual(batch.questions.map(q => base(q.questionId)), expected);
    for (const q of batches[(offset / 10) % 3]!.questions) {
      const id = base(q.questionId);
      assert.ok(id.startsWith("PGK-001-CP009-Q"));
      assert.ok(!seen.has(id), id);
      seen.add(id);
      history.add(String(q.questionId));
    }
  }
  assert.equal(seen.size, available);
  for (const language of languages) {
    await assert.rejects(adapter.generate({ ...request, language, count: 1, pgkExcludedQuestionIds: history }),
      { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  }
});
