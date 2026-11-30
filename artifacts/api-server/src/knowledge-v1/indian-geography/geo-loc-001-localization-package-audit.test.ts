import assert from "node:assert/strict";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import { GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1 } from "../../question-studio/engines/knowledge-v1-geo-loc-001-adapter-v1";

const audit=auditIndianGeoLocalizationV1(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1,"GEO-LOC-001");
console.log(JSON.stringify({scope:"GEO-LOC-001",questionCount:GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.length,...audit},null,2));
assert.equal(GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1.length,648);
assert.equal(audit.structuralValid,true);
assert.equal(audit.hindiStemResidueCount,0);
assert.equal(audit.punjabiStemResidueCount,0);
assert.equal(audit.hindiOptionResidueCount,0);
assert.equal(audit.punjabiOptionResidueCount,0);
assert.equal(audit.genericExplanationFallbackCount,0);
assert.equal(audit.mixedScriptCount,0);
assert.equal(audit.qualityReadyForFreeze,true);

// The generic residue audit misses English prose inside otherwise native strings.
// Keep this independent check until every learner-facing field is reviewed.
const englishProse = /\b(?:which|what|where|why|how|the|this|that|lies|located|correct|with|from|into|rather|than|both|only|about|side|between|toward|water|country|island|west|east|north|south|India|Indian)\b/i;
const untranslated: string[] = [];
for (const question of GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1) {
  for (const language of ["hi", "pa"] as const) {
    const version = localizeIndianGeoQuestionV1(question, language, "GEO-LOC-001");
    for (const [field, value] of [["stem", version.stem], ["explanation", version.explanation],
      ...version.options.map((option, index) => [`option${index + 1}`, option])] as const) {
      if (englishProse.test(value)) untranslated.push(`${question.questionId}/${language}/${field}`);
    }
  }
}
assert.deepEqual(untranslated, [], `English prose remains in ${untranslated.length} Location fields: ${untranslated.slice(0, 20).join(", ")}`);
