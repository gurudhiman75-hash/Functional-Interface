import assert from "node:assert/strict";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import { GEO_VEG_NATIVE_REVIEW_V1 } from "./natural-vegetation-wildlife/geo-veg-001-native-review-v1";
import { GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1 } from "../../question-studio/engines/knowledge-v1-geo-veg-001-adapter-v1";

const audit=auditIndianGeoLocalizationV1(GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1,"GEO-VEG-001");
const { qualityReadyForFreeze: sharedAuditPassed, ...sharedAudit } = audit;
assert.equal(GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1.length,648);
assert.equal(audit.structuralValid,true);
assert.equal(audit.hindiStemResidueCount,0);
assert.equal(audit.punjabiStemResidueCount,0);
assert.equal(audit.hindiOptionResidueCount,0);
assert.equal(audit.punjabiOptionResidueCount,0);
assert.equal(audit.genericExplanationFallbackCount,0);
assert.equal(audit.mixedScriptCount,0);
assert.equal(sharedAuditPassed,true);

// The shared audit checks structure and selected residue patterns. Require
// explicit editorial coverage separately before enabling exam use.
const corpus = GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1;
const reviewedIds = new Set(Object.keys(GEO_VEG_NATIVE_REVIEW_V1));
const pending = corpus.filter((question) => !reviewedIds.has(question.questionId));
console.log(JSON.stringify({
  scope: "GEO-VEG-001",
  ...sharedAudit,
  sharedAuditPassed,
  nativeReviewCount: corpus.length - pending.length,
  nativeReviewPending: pending.length,
  qualityReadyForFreeze: sharedAuditPassed && pending.length === 0,
}, null, 2));
for (const question of corpus) {
  if (!reviewedIds.delete(question.questionId)) continue;
  for (const language of ["hi", "pa"] as const) {
    const version = localizeIndianGeoQuestionV1(question, language, "GEO-VEG-001");
    const nativeScript = language === "hi" ? /\p{Script=Devanagari}/u : /\p{Script=Gurmukhi}/u;
    const foreignScript = language === "hi" ? /\p{Script=Gurmukhi}/u : /\p{Script=Devanagari}/u;
    for (const field of [version.stem, ...version.options, version.explanation]) {
      // Match codes, years and percentages read the same in every language.
      if (/^[A-O\d ,.%–-]+$/.test(field)) continue;
      assert.match(field, nativeScript, `${question.questionId}/${language}`);
      assert.doesNotMatch(field, foreignScript, `${question.questionId}/${language}`);
      assert.doesNotMatch(field.replace(/\b(?:II|III|IV)\b/g, ""), /[A-Za-z]{2,}/, `${question.questionId}/${language}`);
    }
    assert.equal(new Set(version.options).size, question.options.length);
    assert.equal(version.canonicalAnswer, version.options[question.correctIndex]);
  }
}
assert.equal(reviewedIds.size, 0, "Vegetation review contains IDs outside the owning corpus");
assert.equal(pending.length, 0, "Every Vegetation question must retain explicit native Hindi and Punjabi coverage");
