import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as legacy,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";

import { pgkExtensionPayload, pgkMedievalGapQl, replayPgkExtensionQuestion } from "./knowledge-v1-pgk001-extensions-v1";

const banked = ["234", "802", "845", "895", "930", "1306"].map(n => "PGK-001-GAP-" + n);
const languages = ["en", "hi", "pa"] as const;
const cp = "PGK-001-CP-011";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const base = (id: unknown) => String(id).replace(/-(HI|PA|EN)$/, "");
const medieval = (n: number) => "PGK-001-CP011-Q" + String(n).padStart(3, "0");
const equivalents = [
  [medieval(102), medieval(103)],
  [medieval(106), medieval(137), medieval(142)],
  [medieval(107), medieval(112)],
  [medieval(110), medieval(169), medieval(139)],
  [medieval(114), medieval(115)],
  [medieval(116), medieval(121)],
  [medieval(117), medieval(184)],
  [medieval(125), medieval(126)],
  [medieval(128), medieval(140), medieval(342)],
  [medieval(131), medieval(132)],
  [medieval(166), medieval(317)],
  [medieval(167), medieval(168)],
  [medieval(176), medieval(255)],
  [medieval(177), medieval(222)],
  [medieval(179), medieval(226), medieval(230)],
  [medieval(186), medieval(187)],
  [medieval(188), medieval(189)],
  [medieval(201), medieval(274), medieval(293)],
  [medieval(232), medieval(250)],
  [medieval(237), medieval(266)],
  [medieval(239), medieval(246)],
  [medieval(244), medieval(276), medieval(290)],
  [medieval(251), medieval(291)],
  [medieval(256), "PGK-001-GAP-930"],
  [medieval(272), medieval(273)],
  [medieval(286), medieval(287)],
  [medieval(308), medieval(323)],
];
const concept = (id: string) => equivalents.find(group => group.includes(id))?.[0] ?? id;

for (const language of languages) {
  test(language + " medieval Punjab has aligned answers, balanced lanes and intact saved identities", async () => {
    const rows = pgkActiveCorpora[language].filter(q => q.cpId === cp);
    assert.equal(rows.length, 253);
    assert.equal(new Set(rows.map(q => q.stem.normalize("NFC"))).size, rows.length);
    assert.equal(new Set(rows.map(q => q.questionId)).size, rows.length);
    for (const n of [9]) {
      assert.equal(rows.find(q => q.englishQuestionId === medieval(n)),
        legacy[language].find(q => q.englishQuestionId === medieval(n)));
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
      const batch = await adapter.generate({ ...request, language, count: 5, difficulty, seed: "medieval" });
      assert.ok(batch.questions.every(q => q.difficulty === difficulty));
    }
    for (const english of legacy.en.filter(q => q.cpId === cp)) {
      const id = english.questionId;
      const saved = replayPgk001Question({ packageId: "PGK-001", language: "en", cpId: cp, qlId: english.qlId,
        questionId: id, canonicalProblemId: id, questionLanguageId: id }, language);
      assert.equal(saved.stem, legacy[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (let n = 70; n <= 76; n++) {
      const ql = "PGK-001-QL-" + String(n).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === ql);
      const gaps = banked.filter(id => pgkMedievalGapQl(id) === ql)
        .map(id => pgkExtensionPayload(id + "-" + language.toUpperCase(), language));
      const counts = [0,1,2,3].map(i => [...lane, ...gaps].filter(q => q.correctIndex === i).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      assert.ok(lane.length > legacy.en.filter(q => q.qlId === ql).length);
      const unused = new Set([...lane, ...gaps].map(q => concept(base(q.questionId))));
      const history = new Set<string>();
      while (unused.size) {
        const count = Math.min(unused.size, 10);
        const result = await adapter.generate({ ...request, language, patternId: ql, count,
          seed: "lane-" + history.size, pgkExcludedQuestionIds: history });
        assert.equal(result.questions.length, count);
        for (const q of result.questions) {
          assert.equal(q.qlId, ql);
          assert.ok(unused.delete(concept(base(q.questionId))));
          history.add(String(q.questionId));
        }
      }
    }
  });

  test(language + " historic, reverse and cross-checkpoint aliases block both reads and writes", () => {
    for (const group of [
      [medieval(6), medieval(37), medieval(106), medieval(137), medieval(142)],
      [medieval(166), medieval(317)],
      [medieval(116), medieval(121), medieval(16), medieval(21)],
      [medieval(131), medieval(132), "PGK-001-CP001-Q077"],
      [medieval(135), "PGK-001-CP001-Q076"],
      [medieval(147), "PGK-001-QL-167-R05"],
      [medieval(329), "PGK-001-CP001-Q101"],
      [medieval(237), medieval(266), "PGK-001-GAP-865", "PGK-001-GAP-907"],
      [medieval(272), medieval(273), "PGK-001-GAP-913", "PGK-001-GAP-914"],
      [medieval(256), "PGK-001-GAP-930"],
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

test("CP011 consumes each concept once across batches, seeds and locales", async () => {
  const history = new Set<string>();
  const seen = new Set<string>();
  const available = pgkActiveCorpora.en.filter(q => q.cpId === cp).length + banked.length - equivalents.reduce((sum, group) => sum + group.length - 1, 0);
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
      assert.ok(id.startsWith("PGK-001-CP011-Q") || banked.includes(id));
      const key = concept(id);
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

test("all banked medieval extensions remain reachable by QL with native replay and provenance", async () => {
  for (const id of banked) {
    const patternId = pgkMedievalGapQl(id);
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
