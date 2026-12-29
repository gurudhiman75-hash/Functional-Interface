import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-003";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const region = (n: number) => "PGK-001-CP003-Q" + String(n).padStart(3, "0");
for (const language of languages) {
  test(language + " region has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 79);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
    for (const n of [3, 12]) {
      assert.equal(rows.find(q => q.englishQuestionId === region(n)), legacy[language].find(q => q.englishQuestionId === region(n)));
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
      const batch = await adapter.generate({ ...request, language, count: 5, difficulty, seed: "relief" });
      assert.ok(batch.questions.every(q => q.difficulty === difficulty));
    }
    for (const english of legacy.en.filter(q => q.cpId === cp)) {
      const id = english.questionId;
      const saved = replayPgk001Question({ packageId: "PGK-001", language: "en", cpId: cp, qlId: english.qlId,
        questionId: id, canonicalProblemId: id, questionLanguageId: id }, language);
      assert.equal(saved.stem, legacy[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (let n = 14; n <= 20; n++) {
      const ql = "PGK-001-QL-" + String(n).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === ql);
      const counts = [0,1,2,3].map(i => lane.filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      assert.ok(lane.length > legacy.en.filter(q => q.qlId === ql).length);
      const result = await adapter.generate({ ...request, language, patternId: ql, count: 7, pgkExcludedQuestionIds: new Set() });
      assert.ok(result.questions.every(q => q.qlId === ql));
    }
  });

  test(language + " historic, reverse and cross-checkpoint aliases block both reads and writes", () => {
    for (const group of [
      [region(3), region(6), region(7), region(12)],
      [region(14), region(17), region(302)],
      [region(27), region(30), region(506)],
      [region(1), region(101), "PGK-001-CP001-Q113"],
      [region(201), "PGK-001-CP004-Q038"],
      [region(203), "PGK-001-CP001-Q067"],
      [region(205), "PGK-001-CP001-Q050"],
      [region(210), "PGK-001-QL-145-R06"],
      [region(402), "PGK-001-CP006-Q013"],
      [region(406), "PGK-001-GAP-1136", "PGK-001-CP004-Q037"],
      [region(703), "PGK-001-CP004-Q029"],
      [region(510), "PGK-001-GAP-1274"],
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

test("CP003 consumes each concept once across batches, seeds and locales", async () => {
  const history = new Set<string>();
  const equivalents = [[3, 12], [206, 211], [301, 308], [305, 309], [310, 311], [605, 702]];
  const seen = new Set<string>();
  const available = pgkActiveCorpora.en.filter(q => q.cpId === cp).length - equivalents.length;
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
      assert.ok(id.startsWith("PGK-001-CP003-Q"));
      const group = equivalents.find(ns => ns.map(region).includes(id));
      const key = group ? region(group[0]!) : id;
      assert.ok(!seen.has(key), id);
      seen.add(key);
      history.add(String(q.questionId));
    }
  }
  assert.equal(seen.size, available);
  for (const language of languages) {
    await assert.rejects(adapter.generate({ ...request, language, count: 1, pgkExcludedQuestionIds: history }),
      { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  }
});
