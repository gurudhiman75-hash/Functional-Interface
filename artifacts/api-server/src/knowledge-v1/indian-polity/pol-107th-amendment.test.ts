import assert from "node:assert/strict";
import { test } from "vitest";
import { generatePolCp007LocalizedReviewV1 } from "./localization-v1/pol-cp007-localization-v1";
import { generatePolCp010LocalizedReviewV1 } from "./localization-v1/pol-cp010-localization-v1";
import { generatePolCp016LocalizedReviewV1 } from "./localization-v1/pol-cp016-localization-v1";
import { POL_107TH_AMENDMENT_SOURCE } from "./pol-107th-amendment-source";

const cases = [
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
