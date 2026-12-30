import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as frozen,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  pgkExtensionCandidates, pgkExtensionPayload, pgkGuruExtensionQl,
} from "./knowledge-v1-pgk001-extensions-v1";
import { PGK_001_BANKED_QUESTION_IDS_V1 as banked } from "../../knowledge-v1/punjab-gk/pgk-001-banked-questions-v1";

const cp = "PGK-001-CP-012";
const request = { packageId: "PGK-001", canonicalProblemId: cp };
const languages = ["en", "hi", "pa"] as const;
const base = (id: unknown) => String(id).replace(/-(EN|HI|PA)$/, "");
const key = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
const sizes = [69, 46, 50, 35, 66, 91, 33];
const active = (language: typeof languages[number]) => [
  ...pgkActiveCorpora[language].filter(q => q.cpId === cp),
  ...pgkExtensionCandidates(language).filter(q => q.cpId === cp && pgkGuruExtensionQl(q.questionId))
    .map(q => pgkExtensionPayload(q.questionId, language)),
];
const english = active("en");

for (const language of languages) {
  test(language + " CP012 aligns translations, retains banked IDs and replays historic items", () => {
    const items = active(language);
    assert.equal(items.length, 405);
    assert.equal(new Set(items.map(q => key(q.stem))).size, items.length);
    const byId = new Map(items.map(q => [base(q.questionId), q] as const));
    assert.equal(byId.size, items.length);
    const originals = [...frozen.en, ...pgkExtensionCandidates("en")].filter(q => q.cpId === cp);
    const saved = originals.filter(q => banked.has(base(q.questionId)));
    assert.equal(saved.length, 25);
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

  test(language + " all seven Guru QLs support full independent draws and exhaust cleanly", async () => {
    const rows = active(language);
    for (const [i, size] of sizes.entries()) {
      const patternId = "PGK-001-QL-0" + (77 + i);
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

  test(language + " history handles component questions without conflating distinct answers", () => {
    const conflicts = (id: string) => pgkConflictingIds(new Set(["PGK-001-" + id + "-PA"]), language).map(base);
    for (const [a, b] of [
      ["CP012-Q007", "GAP-290"], ["CP012-Q010", "GAP-478"], ["CP012-Q021", "GAP-224"],
      ["CP012-Q031", "GAP-325"], ["GAP-287", "GAP-462"], ["GAP-321", "GAP-486"],
      ["GAP-487", "CP012-Q116"], ["GAP-487", "GAP-001"], ["GAP-463", "GAP-462"],
      ["QL-141-R01", "CP012-Q008"], ["GAP-093", "GAP-485"], ["GAP-408", "CP012-Q370"],
    ]) {
      assert.ok(conflicts(a).includes("PGK-001-" + b), a);
      const writes = pgkWriteConflictIds(new Set(["PGK-001-" + b]), language);
      assert.ok(writes.includes("PGK-001-" + a + "-HI"), b);
    }
    assert.ok(!conflicts("GAP-001").includes("PGK-001-CP012-Q116"));
    assert.ok(!conflicts("GAP-001").includes("PGK-001-GAP-287"));
  });
}

test("CP012 cycles languages and seeds with one selection per group", async () => {
  const history = new Set<string>();
  for (let offset = 0; offset < 390; offset += 10) {
    const language = languages[(offset / 10) % 3]!;
    const result = await adapter.generate({ ...request, language, seed: "guru-" + offset,
      pgkExcludedQuestionIds: history, count: Math.min(10, 390 - offset) });
    for (const q of result.questions) {
      assert.ok(!pgkConflictingIds(history, language).includes(String(q.questionId)));
      history.add(String(q.questionId));
    }
  }
  assert.equal(history.size, 390);
  await assert.rejects(adapter.generate({ ...request, language: "en", count: 1,
    pgkExcludedQuestionIds: history }), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
});

test("CP012 statement, matching and chronology codes survive translation in every QL", () => {
  const codes = (options: readonly string[]) => options.map(value => value.replace(/[^1-4]/g, ""));
  const items = english.filter(q => /^PGK-001-CP012-Q5[0-9]{2}$/.test(base(q.questionId)));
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
