import assert from "node:assert/strict";
import { localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import { GEO_NATIVE_CORRECTIONS_V1 } from "./geo-native-corrections-v1";
import { GEO_PHY_001_QUESTION_STUDIO_CORPUS_V1 as phy } from "../../question-studio/engines/knowledge-v1-geo-phy-001-adapter-v1";
import { GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1 as min } from "../../question-studio/engines/knowledge-v1-geo-min-001-adapter-v1";
import { GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1 as loc } from "../../question-studio/engines/knowledge-v1-geo-loc-001-adapter-v1";

const corpus = [...phy, ...min, ...loc];
const reviewed = corpus.filter(q => GEO_NATIVE_CORRECTIONS_V1[q.questionId]);
assert.equal(reviewed.length, 19);
for (const question of reviewed) {
  for (const language of ["hi", "pa"] as const) {
    const result = localizeIndianGeoQuestionV1(question, language);
    assert.doesNotMatch([result.stem, ...result.options, result.explanation].join(" ").replace(/\b(?:I|II|III)\b/g, ""), /[A-Za-z]/);
    assert.equal(new Set(result.options).size, 4);
    const reversed = {...question, options: [...question.options].reverse(), correctIndex: 3 - question.correctIndex};
    const shuffled = localizeIndianGeoQuestionV1(reversed, language);
    assert.deepEqual(shuffled.options, [...result.options].reverse());
    assert.equal(shuffled.canonicalAnswer, result.canonicalAnswer);
    assert.throws(() => localizeIndianGeoQuestionV1({...question, stem: question.stem + " changed"}, language), /English changed/);
  }
}
for (const [packageId, questions] of [["GEO-PHY-001", phy], ["GEO-MIN-001", min]] as const) {
  for (const question of questions) {
    for (const language of ["hi", "pa"] as const) {
      const localized = localizeIndianGeoQuestionV1(question, language, packageId);
      for (const text of [localized.stem, ...localized.options, localized.explanation]) {
        // Substring replacement must never splice an Indic translation into a Latin word.
        assert.doesNotMatch(text, /[A-Za-z][\u0900-\u097f\u0a00-\u0a7f]|[\u0900-\u097f\u0a00-\u0a7f][A-Za-z]/, question.questionId);
      }
    }
  }
}
const plateau = phy.find(q => q.questionId === "GEO-PHY-001-CP001-V1-003")!;
assert.equal(localizeIndianGeoQuestionV1(plateau, "pa").canonicalAnswer, "ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ");
assert.equal(localizeIndianGeoQuestionV1(plateau, "hi").canonicalAnswer, "प्रायद्वीपीय पठार");
const state = loc.find(q => q.questionId === "GEO-LOC-001-CP002-Q002")!;
assert.match(localizeIndianGeoQuestionV1(state, "pa").explanation, /ਤਾਮਿਲਨਾਡੂ/);
assert.match(localizeIndianGeoQuestionV1(state, "hi").explanation, /तमिलनाडु/);
console.log("Native corrections: 19 complete questions, shuffled answers, source guards, and 1,380 question word-boundary checks passed");
