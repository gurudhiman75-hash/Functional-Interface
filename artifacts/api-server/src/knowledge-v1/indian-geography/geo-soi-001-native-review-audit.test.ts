import assert from "node:assert/strict";
import { GEO_SOI_001_QUESTION_STUDIO_CORPUS_V1 as corpus } from "../../question-studio/engines/knowledge-v1-geo-soi-001-adapter-v1";
import { localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import corrections from "./editorial-v1/geo-editorial-corrections-v1.json";
import { GEO_SOI_NATIVE_REVIEW_V1 } from "./soils/geo-soi-001-native-review-v1";

type Edited = Record<string, Record<"hi" | "pa", { stem: string; options: string[]; explanation: string }> & { source: string[] }>;
const edited = corrections as unknown as Edited;

assert.equal(corpus.length, 648);
const pending = corpus.filter(q => !/^GEO-SOI-001-CP00[1-3]-Q/.test(q.questionId) && !GEO_SOI_NATIVE_REVIEW_V1[q.questionId]);
const reviewedIds = new Set(Object.keys(GEO_SOI_NATIVE_REVIEW_V1));
for (const q of corpus) {
  if (!reviewedIds.delete(q.questionId)) continue;
  for (const language of ["hi", "pa"] as const) {
    // The frozen review stays complete; the later editorial pass is what candidates are served.
    assert.equal(Object.keys(GEO_SOI_NATIVE_REVIEW_V1[q.questionId]![language].options).length, 4);
    const fix = edited[q.questionId]![language];
    const version = localizeIndianGeoQuestionV1(q, language, "GEO-SOI-001");
    assert.equal(version.stem, fix.stem);
    assert.equal(version.explanation, fix.explanation);
    assert.equal(version.canonicalAnswer, fix.options[q.correctIndex], `${q.questionId}/${language} answer moved`);
    assert.deepEqual([...version.options].sort(), [...fix.options].sort());
    assert.doesNotMatch(version.explanation, /(?:पहला (?:विकल्प|समूह|क्रम|संयोजन|युग्म|मेल)|पहले (?:विकल्प|समूह)|ਪਹਿਲਾ (?:ਵਿਕਲਪ|ਸਮੂਹ|ਕ੍ਰਮ|ਸੁਮੇਲ|ਜੋੜਾ|ਮੇਲ)|ਪਹਿਲੇ (?:ਵਿਕਲਪ|ਸਮੂਹ))/, `${q.questionId}/${language} explanation depends on shuffled position`);
    assert.equal(new Set(version.options).size, 4, `${q.questionId}/${language} duplicate options`);
    assert.equal(version.canonicalAnswer, version.options[q.correctIndex]);
    for (const field of [version.stem, ...version.options, version.explanation]) {
      // Match codes, layer orders, years and percentages read the same in every language.
      if (/^[A-O\d ,.%→–-]+$/.test(field)) continue;
      assert.match(field, language === "hi" ? /\p{Script=Devanagari}/u : /\p{Script=Gurmukhi}/u);
      assert.doesNotMatch(field, language === "hi" ? /\p{Script=Gurmukhi}/u : /\p{Script=Devanagari}/u);
      assert.doesNotMatch(field.replace(/\b(?:I|II|III|IV|pH|NPK)\b/g, ""), /[A-Za-z]{2,}/, `${q.questionId}/${language} English residue`);
    }
  }
}
assert.equal(reviewedIds.size, 0, "Soils review contains IDs outside the owning corpus");
console.log(JSON.stringify({scope:"GEO-SOI-001",canonicalQuestionCount:corpus.length,existingExactCp001Cp003:162,newNativeReviewCount:Object.keys(GEO_SOI_NATIVE_REVIEW_V1).length,nativeReviewCount:corpus.length-pending.length,nativeReviewPending:pending.length,qualityReadyForFreeze:pending.length===0}, null, 2));
assert.equal(pending.length, 0, "Complete native Soils coverage is required");
assert.equal(Object.keys(GEO_SOI_NATIVE_REVIEW_V1).length, 486, "CP004–CP012 require 54 native records per checkpoint");
