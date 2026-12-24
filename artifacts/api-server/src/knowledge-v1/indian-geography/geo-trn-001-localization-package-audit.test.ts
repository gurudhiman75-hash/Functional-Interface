import assert from "node:assert/strict";
import { auditIndianGeoLocalizationV1 } from "./indian-geo-localization-v1";
import { GEO_TRN_001_QUESTION_STUDIO_CORPUS_V1 } from "../../question-studio/engines/knowledge-v1-geo-trn-001-adapter-v1";
import { GEO_TRN_NATIVE_OPTIONS_V1 } from "./transport-communication/geo-trn-001-native-options-v1";
import { GEO_TRN_NATIVE_OPTIONS_MORE_V1 } from "./transport-communication/geo-trn-001-native-options-more-v1";
import { localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
const audit=auditIndianGeoLocalizationV1(GEO_TRN_001_QUESTION_STUDIO_CORPUS_V1,"GEO-TRN-001");
console.log(JSON.stringify({packageId:"GEO-TRN-001",...audit},null,2));
assert.equal(GEO_TRN_001_QUESTION_STUDIO_CORPUS_V1.length,330);
const nativeOptions={...GEO_TRN_NATIVE_OPTIONS_V1,...GEO_TRN_NATIVE_OPTIONS_MORE_V1};
for(const question of GEO_TRN_001_QUESTION_STUDIO_CORPUS_V1){
  for(const option of question.options)assert.ok(nativeOptions[option],`${question.questionId}: missing native option ${option}`);
  for(const language of ["hi","pa"] as const){
    const localized=localizeIndianGeoQuestionV1(question,language,"GEO-TRN-001");
    assert.equal(new Set(localized.options).size,4,`${question.questionId}:${language}: duplicate option`);
    for(const [part,text] of [["stem",localized.stem],["explanation",localized.explanation]] as const){
      const withoutAcronyms=text.replace(/\b(?:NHAI|BRO|DFCCIL|DFC|AAI|UDAN|HVJ|III)\b/g,"");
      assert.ok(!/[A-Za-z]{3}/.test(withoutAcronyms),`${question.questionId}:${language}: Latin ${part}: ${text}`);
    }
    for(const option of localized.options){
      assert.ok(!/[A-Za-z]{3}/.test(option),`${question.questionId}:${language}: Latin option ${option}`);
    }
  }
}
assert.equal(Object.keys(nativeOptions).length,912);
