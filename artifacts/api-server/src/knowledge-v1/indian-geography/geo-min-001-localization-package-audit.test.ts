import assert from "node:assert/strict";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import { GEO_MIN_001_CP013_MASTERY_V1 } from "./minerals-energy/geo-min-001-cp013-mastery-v1";
import { GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1 } from "../../question-studio/engines/knowledge-v1-geo-min-001-adapter-v1";

const audit=auditIndianGeoLocalizationV1(GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1,"GEO-MIN-001");
console.log(JSON.stringify({scope:"GEO-MIN-001",questionCount:GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1.length,...audit},null,2));
assert.equal(GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1.length,732);
assert.equal(audit.structuralValid,true);
assert.equal(audit.hindiStemResidueCount,0);
assert.equal(audit.punjabiStemResidueCount,0);
assert.equal(audit.hindiOptionResidueCount,0);
assert.equal(audit.punjabiOptionResidueCount,0);
assert.equal(audit.genericExplanationFallbackCount,0);
assert.equal(audit.mixedScriptCount,0);
assert.equal(audit.qualityReadyForFreeze,true);

// Legacy residue checks allow English prose inside mixed-language fields.
// Require complete native fields across the entire chapter.
for (const question of [...GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1, ...GEO_MIN_001_CP013_MASTERY_V1]) {
  for (const language of ["hi", "pa"] as const) {
    const localized = localizeIndianGeoQuestionV1(question, language, "GEO-MIN-001");
    for (const field of [localized.stem, ...localized.options, localized.explanation]) {
      // Keep chemical formulae in standard notation, including formula-only choices.
      const prose = field.replace(/\b(?:Al₂SiO₅|CaF₂|CaSiO₃|MgCO₃|FeS₂|Al₂O₃)(?![A-Za-z])/g, "");
      if (localized.options.includes(field) && !prose) continue;
      // Match codes, years and percentages read the same in every language.
      if (/^[A-D\d ,.%–-]+$/.test(field)) continue;
      const where = `${question.questionId}/${language}: ${field}`;
      assert.match(field, language === "hi" ? /\p{Script=Devanagari}/u : /\p{Script=Gurmukhi}/u, where);
      assert.doesNotMatch(field, language === "hi" ? /\p{Script=Gurmukhi}/u : /\p{Script=Devanagari}/u, where);
      assert.doesNotMatch(prose.replace(/\b(?:I|II|III|IV|X|Y|[A-D]|R)\b/g, ""), /[A-Za-z]/, where);
    }
    const reversed = {...question, options: [...question.options].reverse(), correctIndex: 3 - question.correctIndex};
    const shuffled = localizeIndianGeoQuestionV1(reversed, language, "GEO-MIN-001");
    assert.equal(new Set(localized.options).size, 4);
    assert.deepEqual(shuffled.options, [...localized.options].reverse());
    assert.equal(shuffled.canonicalAnswer, localized.options[question.correctIndex]);
  }
}
console.log("Minerals: 732 owning questions and 122 mastery representatives verified in Hindi and Punjabi");
