import {punKey} from "../../../../../question-studio/pun-selection";
import assert from "node:assert/strict";
import test from "node:test";
import {addedFamilies,practiceSets,extraCapacity} from "./index";
import {CP002_ACTIVE_AUTHORITIES} from "../CP002/CP002-authority-pool";
import {spellingContexts} from "./spelling";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter,PUN_001_PACKAGE_V1 as pkg} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("practice IDs, prompts, options and positions are consistent",()=>{
 const stems=new Set<string>(),ids=new Set<string>(),sources=new Set<string>();
 assert.equal(extraCapacity,901);
 for(const set of practiceSets){
  const f=addedFamilies(set.cp).find(x=>x.familyId===set.familyId)!;
  const counts=[0,0,0,0];
  for(const [i,[id,stem,answer,a,b,c,note]] of set.rows.entries()){
   const q=f.generate(i+1,set.difficulty);
   assert.equal(q.stem,stem);
   assert.equal(q.options[q.correctIndex],answer);
   assert.deepEqual([...q.options].sort(),[answer,a,b,c].sort());
   assert.equal(new Set(q.options).size,4);
   assert.equal(q.explanation,note);
   for(const text of [stem,...q.options,note]){
    assert(text.trim().length);
    assert.equal(text,text.normalize("NFC"));
    if(set.cp!=="CP014")assert(!/[A-Za-z]/.test(text));
   }
   assert.equal(q.metadata.authorityIds[0],id);
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
   ids.add(q.id);sources.add(id);stems.add(stem);
   counts[q.correctIndex]=counts[q.correctIndex]!+1;
   assert.deepEqual(q,f.generate(i+1,set.difficulty));
  }
  assert(Math.max(...counts)-Math.min(...counts)<=1);
 }
 for(const list of [stems,ids,sources])assert.equal(list.size,extraCapacity);
});
test("context set exactly complements existing spelling coverage",()=>{
 const missing=CP002_ACTIVE_AUTHORITIES.filter(x=>!x.contextPa);
 assert.equal(missing.length,123);
 assert.deepEqual(new Set(spellingContexts.map(x=>x[0])),new Set(missing.map(x=>x.id)));
 const f=addedFamilies("CP002")[0]!;
 for(const [i,[id,word,sentence]] of spellingContexts.entries()){
  const t=missing.find(x=>x.id===id)!;
  assert.equal(t.correct,word);
  const q=f.generate(i+1,"Medium");
  assert.equal(q.stem.split("“")[1]!.split("”")[0]!.replace("___",word),sentence);
  assert.equal(q.options[q.correctIndex],word);
  assert(q.explanation.startsWith(sentence));
 }
});
test("counts include the registered supplement",()=>{
 const m=pkg.metadata as Record<string,unknown>;
 assert.equal(m.questionFamilyCount,490);
 assert.equal(m.atomicAuthorityCount,12658);
 assert.equal(m.aggregateSemanticCapacity,7976108497039);
});
for(const set of practiceSets){
 const selector=`PUN-001-${set.cp}-${set.familyId}`;
 test(selector+" replays and exhausts the new prompts before repeating",async()=>{
  const req={packageId:"PUN-001",canonicalProblemId:selector,language:"pa" as const,
    runtimeMode:"review-only",difficulty:set.difficulty,count:Math.min(50,set.rows.length*2),seed:"expansion"};
  // CP006, CP007, CP008, CP009, CP010, CP011, CP012, CP013 and CP003 F13 reject over-capacity requests instead of recycling tasks.
  if (set.cp==="CP013" || set.cp==="CP012" || set.cp==="CP011" || set.cp==="CP010" || set.cp==="CP009" || set.cp==="CP008" || set.cp==="CP006" || set.cp==="CP007" || (set.cp==="CP003" && set.familyId==="F13")) {
    req.count=Math.min(50,set.rows.length);
    if(set.rows.length<50) {
      await assert.rejects(adapter.generate({...req,count:req.count+1}),{statusCode:409});
    } else {
      const history:string[]=[];
      while(history.length<set.rows.length){
        const count=Math.min(50,set.rows.length-history.length);
        const page=await adapter.generate({...req,count,punExcludedKeys:history.slice()});
        assert.equal(page.questions.length,count);
        history.push(...page.questions.map(q=>punKey(q.stem,q.options,q.questionId,q.correctIndex)));
      }
      assert.equal(new Set(history).size,set.rows.length);
      await assert.rejects(adapter.generate({...req,count:1,punExcludedKeys:history}),{statusCode:409});
    }
  }
  const batch=await adapter.generate(req);
  assert.deepEqual(batch,await adapter.generate(req));
  assert.equal(batch.questions.length,req.count);
  const width=Math.min(req.count,set.rows.length);
  for(let n=0;n<req.count;n+=width)assert.equal(new Set(batch.questions.slice(n,n+width).map(q=>q.stem)).size,width);
  for(const q of batch.questions){
   assert.equal(q.patternId,selector);
   assert.equal(q.humanReviewApproved,false);
   assert.equal(q.testEligible,false);
   assert.equal(q.publiclyPublishable,false);
   const key=set.rows.find(row=>row[1]===q.stem)![2];
   assert.equal((q.options as string[])[Number(q.correctIndex)],key);
  }
 });
}

test("CP010 applied selectors exhaust every case, respect review gates and reset",async()=>{
 for(const id of ["F10","F11","F12","F13"]){
  const req={packageId:"PUN-001",canonicalProblemId:"PUN-001-CP010-"+id,language:"pa" as const,
   runtimeMode:"review-only",difficulty:id<"F12"?"Medium":"Hard",count:16,seed:"cases"};
  const first=await adapter.generate(req);
  const history:string[]=[];
  for(let i=0;i<4;i++){
   const result=await adapter.generate({...req,punExcludedKeys:history.slice()});
   assert.equal(result.questions.length,16);
   for(const q of result.questions){
    assert.equal(q.patternId,req.canonicalProblemId);
    assert.equal(q.humanReviewApproved,false);
    assert.equal(q.testEligible,false);
    history.push(punKey(q.stem,q.options,q.questionId,q.correctIndex));
   }
  }
  assert.equal(new Set(history).size,64);
  await assert.rejects(adapter.generate({...req,count:1,punExcludedKeys:history}),{statusCode:409});
  assert.deepEqual(first,await adapter.generate(req));
 }
});
