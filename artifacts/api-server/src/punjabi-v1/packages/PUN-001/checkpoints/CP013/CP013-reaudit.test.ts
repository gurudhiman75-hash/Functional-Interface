import assert from "node:assert/strict";
import test from "node:test";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";
import {CP013_FAMILIES} from "./index";
import {CP004_FAMILIES} from "../CP004";
import {CP005_FAMILIES} from "../CP005";
import {CP009_FAMILIES} from "../CP009";

test("CP002 review batches balance the four spelling verdicts and replay deterministically",async()=>{
 for(const seed of ["spell-a","spell-b","spell-c"]){
  const req={packageId:"PUN-001",canonicalProblemId:"PUN-001-CP002-F07",language:"pa" as const,
    runtimeMode:"review-only",difficulty:"Hard" as const,count:48,seed};
  const batch=await adapter.generate(req);
  assert.deepEqual(batch,await adapter.generate(req));
  const counts=new Map<string,number>();
  for(const q of batch.questions){
   const key=(q.options as string[])[Number(q.correctIndex)]!;
   assert.ok(key);
   counts.set(key,(counts.get(key)??0)+1);
  }
  assert.deepEqual([...counts.values()],[12,12,12,12]);
 }
});
test("CP013 main clause negation and individual explanations",()=>{
 const f=CP013_FAMILIES.find(x=>x.familyId==="F02")!;
 const q=f.generate(51,"Easy");
 assert.equal(q.options[q.correctIndex],"ਨਾਂਹ-ਵਾਚਕ ਵਾਕ");
 assert.equal(new Set(Array.from({length:200},(_,i)=>f.generate(i+1,"Easy").explanation)).size,200);
});
test("CP004 subjects and CP005 adverb roles disambiguate the task",()=>{
 const f=CP004_FAMILIES.find(x=>x.familyId==="F08")!;
 assert.equal(new Set(Array.from({length:48},(_,i)=>f.generate(i+1,"Hard").stem)).size,48);
 const q=CP005_FAMILIES.find(x=>x.familyId==="F04")!.generate(31,"Easy");
 assert.match(q.stem,/ਸਮਾਂ/);
 assert.equal(q.options[q.correctIndex],"ਤੁਰੰਤ");
});
test("CP009 cloze prompts retain a single blank and explain the keyed term",()=>{
 const f=CP009_FAMILIES.find(x=>x.familyId==="F04")!;
 for(let i=1;i<=60;i++){
  const q=f.generate(i,"Medium");
  assert.equal(q.stem.split("____").length,2);
  assert.ok(q.explanation.includes(q.options[q.correctIndex]!),String(i));
 }
});
