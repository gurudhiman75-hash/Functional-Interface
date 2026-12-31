import assert from "node:assert/strict";
import test from "node:test";
import {
  knowledgeV1Pgk001QuestionStudioAdapterV1 as adapter,
  pgkActiveCorpora, pgkConflictingIds, pgkWriteConflictIds, replayPgk001Question,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as frozen,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  pgkExtensionCandidates, pgkExtensionPayload, pgkLanguageLiteratureQl, pgkCultureQl, pgkFestivalsQl, pgkDistrictsQl,
} from "./knowledge-v1-pgk001-extensions-v1";
import { PGK_001_BANKED_QUESTION_IDS_V1 as banked } from "../../knowledge-v1/punjab-gk/pgk-001-banked-questions-v1";

const languages = ["en", "hi", "pa"] as const;
const base = (id: unknown) => String(id).replace(/-(EN|HI|PA)$/, "");
const key = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");

for (const { label, first, sizes, savedCount, retiredCount, overlaps } of [
  { label: "CP019", first: 126, sizes: [11, 30, 11, 12, 12, 14, 12], savedCount: 5, retiredCount: 59, overlaps: 1 },
  { label: "CP020", first: 133, sizes: [12, 11, 11, 10, 10, 11, 14], savedCount: 4, retiredCount: 42, overlaps: 0 },
  { label: "CP021", first: 140, sizes: [10, 14, 11, 13, 12, 15, 11], savedCount: 2, retiredCount: 53, overlaps: 5 },
  { label: "CP022", first: 147, sizes: [27, 15, 28, 24, 20, 29, 21], savedCount: 7, retiredCount: 122, overlaps: 0 },
  { label: "CP023", first: 154, sizes: [42, 56, 27, 24, 28, 49, 53], savedCount: 20, retiredCount: 215, overlaps: 2 },
  { label: "CP024", first: 161, sizes: [15, 21, 17, 38, 15, 22, 14], savedCount: 14, retiredCount: 89, overlaps: 6 },
  { label: "CP025", first: 168, sizes: [13, 15, 12, 14, 17, 16, 16], savedCount: 4, retiredCount: 50, overlaps: 0 },
  { label: "CP026", first: 175, sizes: [17, 16, 20, 16, 19, 16, 12, 13], savedCount: 3, retiredCount: 87, overlaps: 11 },
]) {
  const cp = "PGK-001-CP-" + label.slice(2);
  const request = { packageId: "PGK-001", canonicalProblemId: cp };
  const total = sizes.reduce((sum, count) => sum + count, 0);
  const active = (language: typeof languages[number]) => [
    ...pgkActiveCorpora[language].filter(q => q.cpId === cp),
    ...pgkExtensionCandidates(language).filter(q => q.cpId === cp && (pgkLanguageLiteratureQl(q.questionId) || pgkCultureQl(q.questionId) || pgkFestivalsQl(q.questionId) || pgkDistrictsQl(q.questionId)))
      .map(q => pgkExtensionPayload(q.questionId, language)),
  ];
  const english = active("en");

  for (const language of languages) {
    test(language + " " + label + " aligns translations, retains banked IDs and replays historic items", () => {
      const items = active(language);
      assert.equal(items.length, total);
      assert.equal(new Set(items.map(q => key(q.stem))).size, items.length);
      const byId = new Map(items.map(q => [base(q.questionId), q] as const));
      assert.equal(byId.size, items.length);
      const originals = [...frozen.en, ...pgkExtensionCandidates("en")].filter(q => q.cpId === cp);
      const saved = originals.filter(q => banked.has(base(q.questionId)));
      assert.equal(saved.length, savedCount);
      for (const q of saved) assert.ok(byId.has(base(q.questionId)), q.questionId);
      for (const e of english) {
        const q = byId.get(base(e.questionId))!;
        assert.equal(q.qlId, e.qlId);
        const text = [q.stem, ...q.options, q.explanation].join(" ");
        if (language === "pa") assert.doesNotMatch(text, /[अ-ह]/u);
        if (language === "hi" && label !== "CP021") assert.doesNotMatch(text, /[ਅ-ਹ]/u);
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

    test(language + " all " + sizes.length + " " + label + " QLs support full independent draws and exhaust cleanly", async () => {
      const rows = active(language);
      for (const [i, size] of sizes.entries()) {
        const patternId = "PGK-001-QL-" + String(first + i).padStart(3, "0");
        const lane = rows.filter(q => q.qlId === patternId);
        assert.equal(lane.length, size);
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

    test(language + " " + label + " retired variants block revised versions on read and write", () => {
      const oldIds = [...frozen.en, ...pgkExtensionCandidates("en")]
        .filter(q => q.cpId === cp && !banked.has(base(q.questionId)));
      assert.equal(oldIds.length, retiredCount);
      const revisionPattern = label === "CP023" ? /Q[123]\d\d$/ : /Q[12]\d\d$/;
      const retained = new Set(["PGK-001-QL-137-R05", "PGK-001-GAP-1090", "PGK-001-GAP-083",
        "PGK-001-QL-161-R02", "PGK-001-QL-162-R05", "PGK-001-QL-180-R04"]);
      const revisions = english.filter(q => revisionPattern.test(q.questionId) || retained.has(base(q.questionId)));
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

  test(label + " cycles languages and seeds with one selection per group", async () => {
    const history = new Set<string>();
    for (let offset = 0; offset < total; offset += 10) {
      const language = languages[(offset / 10) % 3]!;
      const result = await adapter.generate({ ...request, language, seed: label + "-" + offset,
        pgkExcludedQuestionIds: history, count: Math.min(10, total - offset) });
      for (const q of result.questions) {
        assert.ok(!pgkConflictingIds(history, language).includes(String(q.questionId)));
        history.add(String(q.questionId));
      }
    }
    assert.equal(history.size, total);
    await assert.rejects(adapter.generate({ ...request, language: "en", count: 1,
      pgkExcludedQuestionIds: history }), { code: "PGK_UNUSED_POOL_EXHAUSTED" });
  });

  test(label + " PCS answer codes survive translation in every QL", () => {
    const codes = (options: readonly string[]) => options.map(value => value.replace(/[^1-4]/g, ""));
    const items = english.filter(q => /Q5[0-9]{2}$/.test(base(q.questionId)));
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
    test(language + " " + label + " has distinct prompts after all other Punjab GK checkpoints", async () => {
      const others = [...pgkActiveCorpora[language], ...pgkExtensionCandidates(language)]
        .filter(q => q.cpId !== cp);
      const stems = new Set(others.map(q => key(q.stem)));
      for (const q of active(language)) assert.ok(!stems.has(key(q.stem)), q.questionId);
      const history = new Set(others.map(q => q.questionId));
      const first = await adapter.generate({ ...request, language, count: 1, pgkExcludedQuestionIds: history });
      assert.equal(first.generationContext?.candidateCount, english.length - overlaps);
    });
  }

  test(label + " keeps history when switching between whole checkpoint and individual QLs", async () => {
    const history = new Set<string>();
    const expected = new Map(english.map(q => [base(q.questionId), q.qlId]));
    for (const [index, count] of [21, 9, 1].entries()) {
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
}

test("CP023 saved wedding and craft variants block their banked equivalents across languages", () => {
  for (const [prior, saved] of [["GAP-045", "GAP-1090"], ["GAP-1287", "GAP-083"]]) {
    for (const language of languages) {
      const history = new Set(["PGK-001-" + prior + "-HI"]);
      assert.ok(pgkConflictingIds(history, language).map(base).includes("PGK-001-" + saved));
      assert.ok(pgkWriteConflictIds(new Set(["PGK-001-" + saved + "-PA"]), language)
        .includes("PGK-001-" + prior + "-EN"));
    }
  }
});
