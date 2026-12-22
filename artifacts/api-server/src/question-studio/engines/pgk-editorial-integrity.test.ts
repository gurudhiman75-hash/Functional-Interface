import assert from "node:assert/strict";
import test from "node:test";
import {
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as core,
  pgkConflictingIds,
  replayPgk001Question,
} from "./knowledge-v1-pgk001-adapter-v1";
import { generatePgkSyllabusGapReviewV1 as gaps } from "../../knowledge-v1/punjab-gk/localization-v1/pgk-syllabus-gap-extension-v1";
import { generatePgkMatchFollowingReviewV1 as matches } from "../../knowledge-v1/punjab-gk/localization-v1/pgk-match-following-extension-v1";

const rows = (lang: "en" | "hi" | "pa") => [...core[lang], ...gaps(lang), ...matches(lang)];
const idOf = (id: string) => id.replace(/-(EN|HI|PA)$/, "");
const english = new Map(rows("en").map(q => [idOf(q.questionId), q]));

for (const lang of ["en", "hi", "pa"] as const) {
  test(lang + " has aligned questions, options and answer keys across all 26 checkpoints", () => {
    const questions = rows(lang);
    assert.equal(new Set(questions.map(q => q.cpId)).size, 26);
    assert.equal(questions.length, english.size);
    const seen = new Set<string>();
    for (const q of questions) {
      const id = idOf(q.questionId);
      const source = english.get(id);
      assert.ok(source && !seen.has(id), q.questionId);
      seen.add(id);
      assert.equal(q.cpId, source.cpId, id);
      assert.equal(q.correctIndex, source.correctIndex, id);
      assert.ok(q.options[q.correctIndex]?.trim(), id);
      const choices = q.options.map(v => v.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase());
      assert.equal(choices.length, 4, id);
      assert.equal(new Set(choices).size, 4, id);
      assert.ok(choices.every(Boolean) && q.stem.trim() && q.explanation.trim(), id);
      assert.doesNotMatch(q.stem, /:\s*$/, id);
      assert.doesNotMatch(q.stem + " " + q.explanation, /frozen Punjab GK|\b(?:TODO|undefined|NaN)\b/i, id);
      if (id === "PGK-001-CP014-Q028" && lang === "en") assert.match(q.stem, /^Who\b/);
    }
  });

  test(lang + " replays a saved English question from every checkpoint", () => {
    const checked = new Set<string>();
    for (const q of core.en) {
      if (checked.has(q.cpId)) continue;
      const id = q.questionId;
      const actual = replayPgk001Question({
        packageId: "PGK-001", language: "en", questionId: id, canonicalProblemId: id,
        questionLanguageId: id, cpId: q.cpId, selectedCpId: q.cpId, qlId: q.qlId,
      }, lang);
      const expected = core[lang].find(row => row.englishQuestionId === id)!;
      const { stem, explanation, options, correctIndex } = expected;
      assert.deepEqual(actual, { stem, explanation, options, correctIndex }, id);
      checked.add(q.cpId);
    }
    assert.equal(checked.size, 26);
  });

  test(lang + " excludes repeated facts even with alternate spellings or reversed prompts", () => {
    const saved = ["CP001-Q021", "CP004-Q012", "CP007-Q024", "CP018-Q019", "QL-140-R04", "QL-177-R02"];
    const excluded = pgkConflictingIds(new Set(saved.map(id => "PGK-001-" + id)), lang).map(idOf);
    for (const id of ["CP001-Q022", "GAP-750", "GAP-972", "CP018-Q021", "GAP-1286", "QL-180-R04"]) {
      assert.ok(excluded.includes("PGK-001-" + id), id);
    }
  });
}
