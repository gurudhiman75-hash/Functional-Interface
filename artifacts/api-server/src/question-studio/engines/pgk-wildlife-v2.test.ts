import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

import { pgkExtensionPayload, pgkWildlifeGapQl, replayPgkExtensionQuestion } from "./knowledge-v1-pgk001-extensions-v1";

const banked = ["047", "050"].map(n => "PGK-001-GAP-" + n);
const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-007";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const wildlife = (n: number) => "PGK-001-CP007-Q" + String(n).padStart(3, "0");
for (const language of languages) {
  test(language + " wildlife has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 78);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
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
    for (let n = 42; n <= 48; n++) {
      const ql = "PGK-001-QL-" + String(n).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === ql);
      const gaps = banked.filter(id => pgkWildlifeGapQl(id) === ql)
        .map(id => pgkExtensionPayload(id + "-" + language.toUpperCase(), language));
      const counts = [0,1,2,3].map(i => [...lane, ...gaps].filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      assert.ok(lane.length > legacy.en.filter(q => q.qlId === ql).length);
      const result = await adapter.generate({ ...request, language, patternId: ql, count: lane.length + gaps.length - (n === 45 || n === 47 ? 1 : 0), pgkExcludedQuestionIds: new Set() });
      assert.ok(result.questions.every(q => q.qlId === ql));
    }
  });

  test(language + " historic, reverse and cross-checkpoint aliases block both reads and writes", () => {
    for (const group of [
      [wildlife(4), wildlife(38), wildlife(104)],
      [wildlife(8), wildlife(36), wildlife(201)],
      [wildlife(16), wildlife(26), wildlife(502)],
      [wildlife(17), wildlife(25), wildlife(501)],
      [wildlife(19), wildlife(39), wildlife(401), "PGK-001-CP004-Q301", "PGK-001-CP005-Q303"],
      [wildlife(31), wildlife(34), wildlife(601)],
      [wildlife(32), wildlife(35), wildlife(602)],
      [wildlife(604), wildlife(610), "PGK-001-GAP-049", "PGK-001-GAP-971"],
      [wildlife(411), "PGK-001-GAP-050", "PGK-001-CP005-Q302"],
      [wildlife(406), "PGK-001-GAP-968", "PGK-001-CP003-Q605"],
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

test("CP007 consumes each concept once across batches, seeds and locales", async () => {
  const history = new Set<string>();
  const equivalents = [[wildlife(604), wildlife(610)], [wildlife(411), "PGK-001-GAP-050"]];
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
      assert.ok(id.startsWith("PGK-001-CP007-Q") || banked.includes(id));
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

test("both banked wildlife extensions remain reachable by QL with native replay and provenance", async () => {
  for (const id of banked) {
    const patternId = pgkWildlifeGapQl(id);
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
