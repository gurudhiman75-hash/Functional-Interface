import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

import { pgkExtensionPayload, pgkAgricultureGapQl, replayPgkExtensionQuestion } from "./knowledge-v1-pgk001-extensions-v1";

const banked = ["039"].map(n => "PGK-001-GAP-" + n);
const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-008";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const agriculture = (n: number) => "PGK-001-CP008-Q" + String(n).padStart(3, "0");
for (const language of languages) {
  test(language + " agriculture has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 90);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
    for (const n of [17, 25, 37]) {
      assert.equal(rows.find(q => q.englishQuestionId === agriculture(n)),
        legacy[language].find(q => q.englishQuestionId === agriculture(n)));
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
      const batch = await adapter.generate({ ...request, language, count: 5, difficulty, seed: "agriculture" });
      assert.ok(batch.questions.every(q => q.difficulty === difficulty));
    }
    for (const english of legacy.en.filter(q => q.cpId === cp)) {
      const id = english.questionId;
      const saved = replayPgk001Question({ packageId: "PGK-001", language: "en", cpId: cp, qlId: english.qlId,
        questionId: id, canonicalProblemId: id, questionLanguageId: id }, language);
      assert.equal(saved.stem, legacy[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (let n = 49; n <= 55; n++) {
      const ql = "PGK-001-QL-" + String(n).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === ql);
      const gaps = banked.filter(id => pgkAgricultureGapQl(id) === ql)
        .map(id => pgkExtensionPayload(id + "-" + language.toUpperCase(), language));
      const counts = [0,1,2,3].map(i => [...lane, ...gaps].filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      assert.ok(lane.length > legacy.en.filter(q => q.qlId === ql).length);
      const result = await adapter.generate({ ...request, language, patternId: ql, count: lane.length + gaps.length - (n === 51 ? 3 : n === 53 || n === 55 ? 1 : 0), pgkExcludedQuestionIds: new Set() });
      assert.ok(result.questions.every(q => q.qlId === ql));
    }
  });

  test(language + " historic, reverse and cross-checkpoint aliases block both reads and writes", () => {
    for (const group of [
      [agriculture(3), agriculture(6), agriculture(17)],
      [agriculture(7), agriculture(9), agriculture(12), agriculture(37)],
      [agriculture(25), agriculture(41)],
      [agriculture(11), agriculture(201), "PGK-001-CP006-Q501"],
      [agriculture(708), "PGK-001-GAP-1302", "PGK-001-CP006-Q606"],
      [agriculture(709), "PGK-001-GAP-1303", "PGK-001-CP006-Q604"],
      [agriculture(309), "PGK-001-CP002-Q253"],
      [agriculture(701), agriculture(38), "PGK-001-GAP-1249", agriculture(711)],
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

test("CP008 consumes each concept once across batches, seeds and locales", async () => {
  const history = new Set<string>();
  const equivalents = [[301,302], [304,310], [307,312], [505,511], [701,711]].map(pair => pair.map(agriculture));
  const seen = new Set<string>();
  const available = pgkActiveCorpora.en.filter(q => q.cpId === cp).length + banked.length - equivalents.length;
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
      assert.ok(id.startsWith("PGK-001-CP008-Q") || banked.includes(id));
      const group = equivalents.find(ns => ns.includes(id));
      const key = group?.[0] ?? id;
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

test("the banked agriculture extension remains reachable by QL with native replay and provenance", async () => {
  for (const id of banked) {
    const patternId = pgkAgricultureGapQl(id);
    assert.ok(patternId);
    const saved = pgkExtensionPayload(id + "-EN", "en");
    for (const language of languages) {
      const history = new Set(pgkActiveCorpora.en.filter(q => q.qlId === patternId)
        .filter(q => !pgkConflictingIds(new Set([id]), "en").includes(q.questionId)).map(q => q.questionId));
      for (const other of banked) if (other !== id) history.add(other + "-EN");
      const draws = await Promise.all(Array.from({ length: 16 }, (_, n) => adapter.generate({
        ...request, language, patternId, count: 1, seed: "bank-" + n, pgkExcludedQuestionIds: history,
      })));
      const q = draws.flatMap(draw => draw.questions).find(row => base(row.questionId) === id);
      assert.ok(q, id);
      assert.equal(base(q.questionId), id);
      assert.equal(q.qlId, patternId);
      assert.ok(Array.isArray(q.sourceIds) && q.sourceIds.length);
      assert.deepEqual(q.options, replayPgkExtensionQuestion(saved, language).options);
      assert.equal(q.correctIndex, saved.correctIndex);
    }
  }
});
