import assert from "node:assert/strict";
import test from "node:test";
import {CP010_FAMILIES as words} from "../CP010/engine";
import {CP010_AUTHORITIES as meanings} from "../CP010/CP010-authorities";
import {CP011_FAMILIES as idioms} from "../CP011/engine";
import {CP011_AUTHORITIES as idiomRows} from "../CP011/CP011-authorities";
import {CP012_FAMILIES as proverbs} from "../CP012/engine";
import {CP012_AUTHORITIES as proverbRows} from "../CP012/CP012-authorities";
import {CP013_FAMILIES as sentences} from "../CP013/engine";
import {CP013_CLASSIFICATION_ITEMS as classes} from "../CP013/CP013-authorities";
import {CP014_FAMILIES as reading} from "./engine";
import {CP014_ALL_PASSAGES} from "./CP014-passages";
import {CP014_TRANSLATION_AUTHORITIES as translations} from "./CP014-translation-authorities";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("one incorrect mapping, four different phrases and four different words",()=>{
 const valid=new Set(meanings.map(t=>t.phrasePa+" — "+t.wordPa));
 const f=words[4]!;
 for(let seed=1;seed<=f.semanticCapacity;seed++){
  const q=f.generate(seed,"Medium");
  assert.deepEqual(q.options.filter(o=>!valid.has(o)),[q.options[q.correctIndex]]);
  for(const i of [0,1])assert.equal(new Set(q.options.map(o=>o.split(" — ")[i])).size,4);
 }
});
test("paired tasks require both decisions and preserve source order",()=>{
 for(const [f,keys,sep] of [
  [words[6]!,new Map(meanings.map(x=>[x.id,x.wordPa]))," — "],
  [idioms[6]!,new Map(idiomRows.map(x=>[x.id,x.idiomPa]))," — "],
  [proverbs[6]!,new Map(proverbRows.map(x=>[x.id,x.proverbPa]))," — "],
  [sentences[7]!,new Map(classes.map(x=>[x.id,x.structureType+" — "+x.functionType]))," | "]
 ] as const){
  for(let seed=1;seed<=f.semanticCapacity;seed++){
   const q=f.generate(seed,"Hard");
   const [first,second]=q.metadata.authorityIds.map(id=>keys.get(id));
   assert.equal(q.options[q.correctIndex],first+sep+second);
   assert.equal(q.options.filter(o=>o.startsWith(first+sep)).length,2);
   assert.equal(q.options.filter(o=>o.endsWith(sep+second)).length,2);
  }
 }
});
test("passage pairs have both source answers and both explanations",()=>{
 let seed=0;
 for(const p of CP014_ALL_PASSAGES)for(const a of p.questions)for(const b of p.questions){
  if(a.qId===b.qId)continue;
  const q=reading[6]!.generate(++seed,"Hard");
  assert.equal(q.options[q.correctIndex],a.correctAnswer+" — "+b.correctAnswer);
  assert(q.explanation.includes(a.explanationPa)&&q.explanation.includes(b.explanationPa));
 }
 assert.equal(seed,reading[6]!.semanticCapacity);
});
test("translation keys match source rows and distractors do not reuse another key",()=>{
 const keys=new Set(translations.map(x=>x.english));
 translations.forEach((row,i)=>{
  const q=reading[11]!.generate(i+1,"Medium");
  assert(q.stem.includes(row.punjabi));
  assert.equal(q.options[q.correctIndex],row.english);
  assert.equal(q.options.filter(o=>keys.has(o)).length,1);
 });
});
test("all 48 selectors stay in review mode",async()=>{
 for(const [i,fs] of [words,idioms,proverbs,sentences,reading].entries())for(const f of fs){
  const result=await adapter.generate({packageId:"PUN-001",language:"pa",canonicalProblemId:`PUN-001-CP0${10+i}-${f.familyId}`,count:4,runtimeMode:"review-only",difficulty:f.targetDifficulties[0]!,seed:"editorial"});
  assert.equal(result.questions.length,4);
  assert(result.questions.every(q=>q.humanReviewApproved===false && q.manualApprovalRequired===true && q.questionBankAcceptanceMode==="FULL_RELEASE"));
 }
});
