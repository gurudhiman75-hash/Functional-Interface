import assert from "node:assert/strict";
import test from "node:test";
import {
  PGK_001_QUESTION_STUDIO_CORPUS_V1 as frozen,
  PGK_001_QUESTION_STUDIO_MULTILINGUAL_CORPORA_V1 as core,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  PGK_001_ADDED_TOPIC_SOURCE_ID_V1,
  PGK_001_EDITORIAL_CORRECTIONS_V1 as corrections,
} from "../../knowledge-v1/punjab-gk/pgk-001-editorial-corrections-v1";
import { PGK_001_BANKED_QUESTION_IDS_V1 as banked } from "../../knowledge-v1/punjab-gk/pgk-001-banked-questions-v1";
import {
  PGK_001_SYLLABUS_GAP_CONCEPTS_V1 as concepts,
  generatePgkSyllabusGapReviewV1 as gaps,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-syllabus-gap-extension-v1";
import {
  applyPgkHindiWordingV1,
  applyPgkPunjabiVocabularyV1,
} from "../../knowledge-v1/punjab-gk/localization-v1/pgk-punjabi-vocabulary-v1";

const idOf = (id: string) => id.replace(/-(EN|HI|PA)$/, "");
const polish = { en: (t: string) => t, hi: applyPgkHindiWordingV1, pa: applyPgkPunjabiVocabularyV1 };

test("corrections target existing questions that are not in the question bank", () => {
  const known = new Set([...frozen.map((q) => q.questionId), ...concepts.map((c) => c.id)]);
  assert.equal(banked.size, 171);
  for (const id of Object.keys(corrections)) {
    assert.ok(known.has(id), id);
    assert.ok(!banked.has(id), id);
  }
});

for (const locale of ["en", "hi", "pa"] as const) {
  test(`${locale} serves the corrected text without moving an answer`, () => {
    const served = new Map([...core[locale], ...gaps(locale)].map((q) => [idOf(q.questionId), q]));
    for (const [id, byLocale] of Object.entries(corrections)) {
      const q = served.get(id)!;
      const c = byLocale[locale];
      if (c.stem) assert.equal(q.stem, polish[locale](c.stem), id);
      if (c.options) assert.deepEqual(q.options, c.options.map(polish[locale]), id);
      if (c.explanation) assert.equal(q.explanation, polish[locale](c.explanation), id);
    }
    for (const q of core[locale]) assert.equal(q.canonicalAnswer, q.options[q.correctIndex], q.questionId);
  });

  test(`${locale} leaves banked questions as they were saved`, () => {
    const rows = gaps(locale);
    concepts.forEach((c, i) => {
      if (!banked.has(c.id)) return;
      const { stem, options, explanation } = rows[i]!;
      assert.deepEqual([stem, options, explanation], [c[locale].stem, c[locale].options, c[locale].explanation], c.id);
    });
  });
}

test("a replaced question does not cite the old lesson", () => {
  for (const q of core.en) {
    if (!corrections[q.questionId]?.en.options) continue;
    assert.deepEqual(q.sourceIds, [PGK_001_ADDED_TOPIC_SOURCE_ID_V1], q.questionId);
  }
});

test("new questions use one Punjabi and one Hindi spelling", () => {
  const text = (locale: "hi" | "pa") =>
    [...core[locale], ...gaps(locale)].filter((q) => !banked.has(idOf(q.questionId)))
      .map((q) => [q.stem, ...q.options, q.explanation].join(" ")).join("\n");
  assert.doesNotMatch(text("pa"), /ਕਨੂੰਨ|ਕੇਵਲ(?![\u0A00-\u0A7F])|ਮਹੱਤਵਪੂਰਨ|ਰਾਸ਼ਟਰੀ|ਪ੍ਰਤੀਸ਼ਤ|[’']ਤੇ/u);
  assert.doesNotMatch(text("hi"), /[कखगजफ]\u093C/u);
});
