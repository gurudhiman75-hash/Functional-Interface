import assert from "node:assert/strict";
import { GEO_PHY_001_QUESTION_STUDIO_CORPUS_V1 as corpus } from "../../question-studio/engines/knowledge-v1-geo-phy-001-adapter-v1";
import { localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
import { GEO_PHY_NATIVE_FULL_V1 as records } from "./physiography/geo-phy-001-native-full-v1";
assert.equal(corpus.length,648);
assert.deepEqual(Object.keys(records).sort(),corpus.map(q=>q.questionId).sort());
for(const q of corpus){
 for(const language of ["hi","pa"] as const){
  const source=records[q.questionId]![language];
  assert.deepEqual(Object.keys(source.options).sort(),[...q.options].sort(),`${q.questionId}/${language} source option parity`);
  const v=localizeIndianGeoQuestionV1(q,language,"GEO-PHY-001");
  assert.equal(v.canonicalAnswer,v.options[q.correctIndex]);
  assert.equal(new Set(v.options).size,4,`${q.questionId}/${language} options collapse`);
  for(const text of [v.stem,...v.options,v.explanation]){
   assert.match(text,language==="hi"?/\p{Script=Devanagari}/u:/\p{Script=Gurmukhi}/u,`${q.questionId}/${language} missing native text`);
   assert.doesNotMatch(text,language==="hi"?/\p{Script=Gurmukhi}/u:/\p{Script=Devanagari}/u,`${q.questionId}/${language} mixed script`);
   assert.doesNotMatch(text.replace(/\b(?:I|II|III|IV)\b/g,""),/[A-Za-z]/,`${q.questionId}/${language} English residue: ${text}`);
  }
  const shuffled={...q,options:[...q.options].reverse(),correctIndex:3-q.correctIndex};
  assert.equal(localizeIndianGeoQuestionV1(shuffled,language,"GEO-PHY-001").canonicalAnswer,v.canonicalAnswer);
 }
}
const q=corpus[0]!;
assert.throws(()=>localizeIndianGeoQuestionV1({...q,stem:q.stem+" changed"},"pa","GEO-PHY-001"),/English changed/);
assert.throws(()=>localizeIndianGeoQuestionV1({...q,questionId:"GEO-PHY-001-CP001-Q999"},"hi","GEO-PHY-001"),/missing reviewed native/);
assert.equal(localizeIndianGeoQuestionV1(q,"en","GEO-PHY-001").stem,q.stem);
console.log("Physical Features: 648/648 native HI/PA, zero pending, all fields checked, shuffled answers and source guards verified");
