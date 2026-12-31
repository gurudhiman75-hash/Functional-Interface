import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as frozen,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  pgkExtensionCandidates, pgkExtensionPayload, pgkReformExtensionQl,
} from "./knowledge-v1-pgk001-extensions-v1";
import { PGK_001_BANKED_QUESTION_IDS_V1 as banked } from "../../knowledge-v1/punjab-gk/pgk-001-banked-questions-v1";

const cp = "PGK-001-CP-017";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const languages = ["en", "hi", "pa"] as const;
const base = (id: unknown) => String(id).replace(/-(EN|HI|PA)$/, "");
const key = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
const sizes = [18, 28, 27, 34, 21, 22, 77];
const active = (language: typeof languages[number]) => [
  ...pgkActiveCorpora[language].filter(q => q.cpId === cp),
  ...pgkExtensionCandidates(language).filter(q => q.cpId === cp && pgkReformExtensionQl(q.questionId))
    .map(q => pgkExtensionPayload(q.questionId, language)),
];
const english = active("en");

for (const language of languages) {
  test(language + " CP017 aligns translations, retains banked IDs and replays historic items", () => {
    const items = active(language);
    assert.equal(items.length, 227);
    assert.equal(new Set(items.map(q => key(q.stem))).size, items.length);
    const byId = new Map(items.map(q => [base(q.questionId), q] as const));
    assert.equal(byId.size, items.length);
    const originals = [...frozen.en, ...pgkExtensionCandidates("en")].filter(q => q.cpId === cp);
    const saved = originals.filter(q => banked.has(base(q.questionId)));
    assert.equal(saved.length, 13);
    for (const q of saved) assert.ok(byId.has(base(q.questionId)), q.questionId);
    for (const e of english) {
      const q = byId.get(base(e.questionId))!;
      assert.equal(q.qlId, e.qlId);
      assert.equal(q.correctIndex, e.correctIndex);
      assert.equal(q.canonicalAnswer, q.options[q.correctIndex]);
      assert.equal(new Set(q.options.map(key)).size, 4);
      assert.ok(q.explanation.trim() && q.sourceIds.length && q.sourceFactIds.length);
    }
    for (const e of frozen.en.filter(q => q.cpId === cp)) {
      const id = e.questionId;
      const translated = replayPgk001Question({ ...request, cpId: cp, language: "en", qlId: e.qlId,
        questionId: id, questionLanguageId: id, canonicalProblemId: id }, language);
      assert.equal(translated.stem, frozen[language].find(q => q.englishQuestionId === id)!.stem);
    }
    for (const e of pgkExtensionCandidates("en").filter(q => q.cpId === cp)) {
      const original = pgkExtensionPayload(e.questionId, "en");
      const replay = replayPgk001Question(original, language);
      assert.equal(replay.correctIndex, original.correctIndex);
      assert.deepEqual(replay.options, pgkExtensionPayload(base(e.questionId) + "-" + language.toUpperCase(), language).options);
    }
  });

  test(language + " all seven Reform QLs support full independent draws and exhaust cleanly", async () => {
    const rows = active(language);
    for (const [i, size] of sizes.entries()) {
      const patternId = "PGK-001-QL-" + String(112 + i).padStart(3, "0");
      const lane = rows.filter(q => q.qlId === patternId);
      const counts = [0, 1, 2, 3].map(n => lane.filter(q => q.correctIndex === n).length);
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
      const history = new Set<string>();
      const opts = { ...request, patternId, language, pgkExcludedQuestionIds: history };
      while (history.size < size) {
        const count = Math.min(10, size - history.size);
        const result = await adapter.generate({ ...opts, count, seed: patternId + history.size });
        assert.equal(result.questions.length, count);
        for (const q of result.questions) {
          assert.equal(q.qlId, patternId);
          assert.ok(!pgkConflictingIds(history, language).includes(String(q.questionId)));
          history.add(String(q.questionId));
        }
      }
      await assert.rejects(adapter.generate({ ...opts, count: 1 }), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
    }
  });

  test(language + " retired variants block revised versions on read and write", () => {
    const oldIds = [...frozen.en, ...pgkExtensionCandidates("en")]
      .filter(q => q.cpId === cp && !banked.has(base(q.questionId)));
    assert.equal(oldIds.length, 92);
    const revisions = english.filter(q => /CP017-Q[12]\d\d$/.test(q.questionId));
    const blocked = new Set<string>();
    for (const old of oldIds) {
      const history = new Set([base(old.questionId) + "-PA"]);
      const ids = new Set(pgkConflictingIds(history, language).map(base));
      const matches = revisions.filter(q => ids.has(base(q.questionId)));
      assert.equal(matches.length, 1, old.questionId);
      const revised = matches[0]!.questionId;
      blocked.add(revised);
      assert.ok(pgkWriteConflictIds(new Set([revised]), language).includes(base(old.questionId) + "-HI"));
    }
    assert.equal(blocked.size, revisions.length);
  });
}

test("CP017 cycles languages and seeds with one selection per group", async () => {
  const history = new Set<string>();
  for (let offset = 0; offset < 227; offset += 10) {
    const language = languages[(offset / 10) % 3]!;
    const result = await adapter.generate({ ...request, language, seed: "reform-" + offset,
      pgkExcludedQuestionIds: history, count: Math.min(10, 227 - offset) });
    for (const q of result.questions) {
      assert.ok(!pgkConflictingIds(history, language).includes(String(q.questionId)));
      history.add(String(q.questionId));
    }
  }
  assert.equal(history.size, 227);
  await assert.rejects(adapter.generate({ ...request, language: "en", count: 1,
    pgkExcludedQuestionIds: history }), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
});

test("CP017 statement, matching and chronology codes survive translation in every QL", () => {
  const codes = (options: readonly string[]) => options.map(value => value.replace(/[^1-4]/g, ""));
  const items = english.filter(q => /^PGK-001-CP017-Q5[0-9]{2}$/.test(base(q.questionId)));
  assert.equal(new Set(items.map(q => q.qlId)).size, sizes.length);
  for (const language of languages) {
    const translated = new Map(active(language).map(q => [base(q.questionId), q] as const));
    for (const item of items) {
      const q = translated.get(base(item.questionId))!;
      const choices = codes(q.options);
      assert.deepEqual(choices, codes(item.options), q.questionId);
      assert.equal(new Set(choices).size, 4, q.questionId);
      for (const choice of choices) {
        if (choice.length === 4) assert.equal([...choice].sort().join(""), "1234", q.questionId);
        else assert.match(choice, /^(?=.)1?2?3?$/, q.questionId);
      }
    }
  }
});

for (const language of languages) {
  test(language + " CP017 has distinct prompts after all other Punjab GK checkpoints", async () => {
    const others = [...pgkActiveCorpora[language], ...pgkExtensionCandidates(language)]
      .filter(q => q.cpId !== cp);
    const stems = new Set(others.map(q => key(q.stem)));
    for (const q of active(language)) assert.ok(!stems.has(key(q.stem)), q.questionId);
    const history = new Set(others.map(q => q.questionId));
    const first = await adapter.generate({ ...request, language, count: 1, pgkExcludedQuestionIds: history });
    assert.equal(first.generationContext?.candidateCount, english.length - 1);
    const prior = new Set(["PGK-001-QL-165-R02-PA"]);
    assert.ok(pgkConflictingIds(prior, language).map(base).includes("PGK-001-CP017-Q126"));
    assert.ok(pgkWriteConflictIds(new Set(["PGK-001-CP017-Q126"]), language).includes("PGK-001-QL-165-R02-HI"));
  });
}

test("CP017 excludes the location fact across city and district questions in either direction", () => {
  const group = ["CP017-Q026", "CP017-Q126", "QL-165-R02", "QL-181-R01"].map(id => "PGK-001-" + id);
  for (const id of group) {
    for (const language of languages) {
      const past = new Set([id + "-HI"]);
      const reads = new Set(pgkConflictingIds(past, language).map(base));
      const writes = new Set(pgkWriteConflictIds(past, language).map(base));
      for (const other of group) assert.ok(reads.has(other) && writes.has(other), id + " / " + other);
      assert.ok(!reads.has("PGK-001-CP017-Q125"));
    }
  }
});

test("CP017 keeps history when switching between whole checkpoint and individual QLs", async () => {
  const history = new Set<string>();
  const expected = new Map(english.map(q => [base(q.questionId), q.qlId]));
  for (const [index, count] of [50, 17, 1].entries()) {
    const result = await adapter.generate({ ...request, language: languages[index]!, count,
      seed: "mixed-" + index, pgkExcludedQuestionIds: history });
    for (const q of result.questions) {
      assert.ok(expected.delete(base(q.questionId)));
      history.add(String(q.questionId));
    }
  }
  for (const [index, patternId] of [...new Set(expected.values())].entries()) {
    const remaining = [...expected.values()].filter(id => id === patternId).length;
    for (let offset = 0; offset < remaining; offset += 50) {
      const result = await adapter.generate({ ...request, patternId, language: languages[index % 3]!,
        count: Math.min(50, remaining - offset), seed: "lane-" + index, pgkExcludedQuestionIds: history });
      for (const q of result.questions) {
        assert.equal(q.qlId, patternId);
        assert.ok(expected.delete(base(q.questionId)));
        history.add(String(q.questionId));
      }
    }
  }
  assert.equal(expected.size, 0);
  assert.equal(history.size, english.length);
});
