import assert from "node:assert/strict";
import { test } from "vitest";
import { generatePolCp006LocalizedReviewV1 } from "./localization-v1/pol-cp006-localization-v1";
import { generatePolCp007LocalizedReviewV1 } from "./localization-v1/pol-cp007-localization-v1";
import { generatePolCp010LocalizedReviewV1 } from "./localization-v1/pol-cp010-localization-v1";
import { generatePolCp012LocalizedReviewV1 } from "./localization-v1/pol-cp012-localization-v1";
import { generatePolCp016LocalizedReviewV1 } from "./localization-v1/pol-cp016-localization-v1";
import { POL_107TH_AMENDMENT_SOURCE } from "./pol-107th-amendment-source";

const cases = [
  [generatePolCp006LocalizedReviewV1, "POL-CP006-V3-080", 3, /(Seventh Amendment|107\S+ (संविधान संशोधन|ਸੰਵਿਧਾਨ ਸੋਧ))$/u],
  [generatePolCp006LocalizedReviewV1, "POL-CP006-V3-087", 2, /815.*35/u],
  [generatePolCp010LocalizedReviewV1, "POL-CP010-V1-021", 0, /^815$/],
  [generatePolCp010LocalizedReviewV1, "POL-CP010-V1-022", 1, /^35$/],
  [generatePolCp010LocalizedReviewV1, "POL-CP010-V1-028", 3, /^2051$/],
  [generatePolCp016LocalizedReviewV1, "POL-CP016-V2-009", 0, /^650 /],
  [generatePolCp007LocalizedReviewV1, "POL-CP007-V7-079", 2, /Jammu and Kashmir|जम्मू-कश्मीर|ਜੰਮੂ-ਕਸ਼ਮੀਰ/u],
  [generatePolCp007LocalizedReviewV1, "POL-CP007-V7-080", 3, /Jammu and Kashmir|जम्मू-कश्मीर|ਜੰਮੂ-ਕਸ਼ਮੀਰ/u],
] as const;

for (const language of ["en", "hi", "pa"] as const) {
  test(`107th Amendment facts and answer positions in ${language}`, () => {
    for (const [generate, id, index, key] of cases) {
      const row = generate(language).find(q => q.localizationV1.englishQuestionId === id);
      assert.ok(row, id);
      assert.equal(row.correctIndex, index, id);
      assert.match(row.canonicalAnswer, key, id);
      assert.equal(row.options[row.correctIndex], row.canonicalAnswer, id);
      assert.equal(new Set(row.options).size, 4, id);
      assert.ok(row.sourceIds.includes(POL_107TH_AMENDMENT_SOURCE.sourceId), id);
      const teachingFact = row.canonicalAnswer.match(/^\d+/u)?.[0];
      if (teachingFact) assert.match(row.explanation, new RegExp(teachingFact), id);
      if (id.endsWith("-028")) assert.match(row.stem, /107/u);
    }
  });
}

for (const language of ["en", "hi", "pa"] as const) {
  test(`Supreme Court strength in ${language}`, () => {
    const row = generatePolCp012LocalizedReviewV1(language).find(q => q.localizationV1.englishQuestionId === "POL-CP012-V3-009");
    assert.ok(row);
    assert.equal(row.correctIndex, 0);
    assert.match(row.canonicalAnswer, /^38 /u);
    assert.equal(row.options[0], row.canonicalAnswer);
    assert.equal(new Set(row.options).size, 4);
    assert.match(row.explanation, /34.*38.*37/u);
  });
}
