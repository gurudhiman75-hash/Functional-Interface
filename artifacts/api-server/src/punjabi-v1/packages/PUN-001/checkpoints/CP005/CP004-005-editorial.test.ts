import assert from "node:assert/strict";
import test from "node:test";
import {CP004_FAMILIES as four} from "../CP004/generator";
import {CP004_GENDER_PAIRS,CP004_NUMBER_PAIRS} from "../CP004/CP004-authorities";
import {CP005_FAMILIES as five} from "./generator";
import {CP005_ADJECTIVES,CP005_ADVERBS} from "./CP005-authorities";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("only one pair is attested and all four starting words differ",()=>{
  const keys=[CP004_GENDER_PAIRS.map(x=>x.masculine+" — "+x.feminine),CP004_NUMBER_PAIRS.map(x=>x.singular+" — "+x.plural)];
  for(const [index,list] of keys.entries()){
    const f=four[index===0?1:5]!;
    for(let i=1;i<=list.length;i++){
      const q=f.generate(i,f.targetDifficulties[0]!);
      assert.deepEqual(q.options.filter(o=>list.includes(o)),[q.options[q.correctIndex]]);
      assert.equal(new Set(q.options.map(o=>o.split(" — ")[0])).size,4);
    }
  }
});
test("sentence choices and keys are grounded in all 261 source sentences",()=>{
  for(const [f,rows] of [[five[0]!,CP005_ADJECTIVES],[five[3]!,CP005_ADVERBS]] as const){
    for(const [i,row] of rows.entries()){
      const q=f.generate(i+1,"Easy");
      assert.equal(q.options[q.correctIndex],row.target);
      assert(q.options.every(o=>row.sentence.includes(o)));
    }
  }
});
test("all four answers follow the actual ordered pair, without repeated pairs",()=>{
  const adj=new Set(CP005_ADJECTIVES.map(x=>x.id));
  const keys=["ਪਹਿਲਾ ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ","ਪਹਿਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਵਿਸ਼ੇਸ਼ਣ","ਦੋਵੇਂ ਵਿਸ਼ੇਸ਼ਣ","ਦੋਵੇਂ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ"];
  const counts=[0,0,0,0],seen=new Set<string>();
  for(let seed=1;seed<=16610;seed++){
    const q=five[5]!.generate(seed,"Medium");
    const ids=q.metadata.authorityIds;
    assert.notEqual(ids[0],ids[1]);
    seen.add(ids.join("/"));
    const [a,b]=ids.map(id=>adj.has(id));
    const k=a?(b?2:0):(b?1:3);
    assert.equal(q.options[q.correctIndex],keys[k]);
    counts[k]=counts[k]!+1;
  }
  assert.equal(seen.size,16610);
  assert(Math.max(...counts)-Math.min(...counts)<=1);
});
test("review controls cover CP004 and CP005",async()=>{
  for(const [cp,families] of [["CP004",four],["CP005",five]] as const){
    for(const f of families){
      const result=await adapter.generate({packageId:"PUN-001",language:"pa",canonicalProblemId:`PUN-001-${cp}-${f.familyId}`,count:4,runtimeMode:"review-only",difficulty:f.targetDifficulties[0]!,seed:"editorial-check"});
      assert.equal(result.questions.length,4);
      assert(result.questions.every(q=>q.humanReviewApproved===false && q.manualApprovalRequired===true && q.questionBankAcceptanceMode==="FULL_RELEASE"));
    }
  }
});
