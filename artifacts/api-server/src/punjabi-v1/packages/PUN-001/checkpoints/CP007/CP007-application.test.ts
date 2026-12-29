import test from "node:test";
import assert from "node:assert/strict";
import {
 CP007_FAMILIES, CP007_KARAK_AUTHORITIES as cases, CP007_KARAK_LABELS as caseLabels,
 CP007_ALL_SAMBANDHAK_AUTHORITIES as relations, CP007_SAMBANDHAK_LABELS as relationLabels,
 CP007_YOJAK_AUTHORITIES as links, CP007_YOJAK_LABELS as linkLabels,
 CP007_VISMIK_AUTHORITIES as emotions,
} from "./index";
import {relationSets} from "./application";
import {addedFamilies,extraLimits} from "../expansion";
import {punKey} from "../../../../../question-studio/pun-selection";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("CP007 keys match printed claims and marked authorities across the full registered cycle",()=>{
 const find=(id:string)=>links.find(a=>a.id===id)!;
 const ids=new Set<string>(), tasks=new Set<string>(), patterns=new Map<string,number>();
 for(const family of [...CP007_FAMILIES,...addedFamilies("CP007")]){
  const f=family.familyId;
  const cap="semanticCapacity" in family ? family.semanticCapacity as number : extraLimits.get(`PUN-001-CP007-${f}`)!;
  for(let i=1;i<=cap;i++){
   const q=family.generate(i,family.targetDifficulties[0]!);
   assert.deepEqual(q,family.generate(i,q.difficulty));
   assert.equal(new Set(q.options.map(x=>x.normalize())).size,4);
   const key=q.options[q.correctIndex]!;
   assert(key && q.explanation.trim());
   const [one,two]=q.metadata.authorityIds;
   const k=cases.find(a=>a.id===one);
   const r=relations.find(a=>a.id===one);
   const y=find(two??one!);
   if(f==="F01")assert.equal(key,caseLabels[k!.kind]);
   if(f==="F02")assert.equal(key,k!.marker);
   if(f==="F03"){
    assert.equal(key,k!.target);
    assert(q.options.every(x=>k!.sentence.includes(x)));
   }
   if(f==="F04")assert.equal(key,relationLabels[r!.kind]);
   if(f==="F05")assert.equal(key,y.token);
   if(f==="F06")assert.equal(key,linkLabels[y.kind]);
   if(f==="F07"){
    const v=emotions.find(a=>a.id===one)!;
    assert.equal(key,v.token);
    assert(q.stem.includes(v.context));
    assert(q.stem.replace("____",key).includes(v.sentence));
   }
   if(f==="F08"){
    assert.equal(key,caseLabels[k!.kind]+" — "+linkLabels[y.kind]);
    assert(q.stem.includes(k!.sentence) && q.stem.includes(y.sentence));
   }
   if(f==="F09"){
    const lines=q.stem.split("\n");
    assert(lines[0]!.includes(r!.sentence) && lines[2]!.includes(y.sentence));
    const a=lines[1]!.endsWith("’ "+relationLabels[r!.kind]+" ਹੈ।");
    const b=lines[3]!.endsWith("’ "+linkLabels[y.kind]+" ਹੈ।");
    assert.equal(key,a?(b?"ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ":"ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ"):(b?"ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ":"ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"));
    assert(q.explanation.startsWith("ਕਥਨ 1 "+(a?"ਸਹੀ":"ਗ਼ਲਤ")));
    assert(q.explanation.includes("ਕਥਨ 2 "+(b?"ਸਹੀ":"ਗ਼ਲਤ")));
    patterns.set(key,(patterns.get(key)??0)+1);
   }
   ids.add(q.id); tasks.add(punKey(q.stem,q.options,q.id,q.correctIndex));
   assert.equal(punKey(q.stem,[],q.id),punKey(q.stem,q.options,q.id));
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
  }
 }
 assert.deepEqual([ids.size,tasks.size],[7603,7603]);
 assert.deepEqual([...patterns.values()],[1110,1110,1110,1110]);
});

test("new pairs cover both orders and both same-role outcomes",()=>{
 for(const set of relationSets.slice(0,3)){
  const tally=new Map<string,number>();
  for(const [,stem,key,,,,note] of set.rows){
   const [a,b]=key.split(" — ");
   assert.equal(stem.match(/^[12]\. .*‘[^’]+’/gmu)?.length,2);
   assert(note.includes("ਪਹਿਲਾ ਉੱਤਰ ‘"+a+"’"));
   assert(note.includes("ਦੂਜਾ ਉੱਤਰ ‘"+b+"’"));
   tally.set(key,(tally.get(key)??0)+1);
  }
  assert.deepEqual([...tally.values()],[4,4,4,4]);
 }
});

test("mixed rotation, fresh cycle, balanced pair sources and approval gates",async()=>{
 const request={packageId:"PUN-001",language:"pa" as const,difficulty:"Mixed",count:18,canonicalProblemId:"PUN-001-CP007",seed:"relation-review"};
 const all=await adapter.generate(request);
 assert.equal(new Set(all.questions.map(q=>q.familyId)).size,18);
 assert(all.questions.every(q=>q.manualApprovalRequired && !q.humanReviewApproved && !q.publiclyPublishable && !q.testEligible));
 for(const f of ["F08","F09"]){
  const {questions}=await adapter.generate({...request,canonicalProblemId:request.canonicalProblemId+"-"+f,count:20});
  for(const side of [0,1])assert.equal(new Set(questions.map(q=>(q.authorityIds as string[])[side])).size,20);
 }
 const fixed={...request,canonicalProblemId:request.canonicalProblemId+"-F11",count:16};
 const batch=await adapter.generate(fixed);
 const keys=batch.questions.map(q=>punKey(q.stem,q.options,q.questionId,q.correctIndex));
 await assert.rejects(adapter.generate({...fixed,punExcludedKeys:keys,count:1}),{statusCode:409});
 assert.deepEqual(batch,await adapter.generate({...fixed,punExcludedKeys:[]}));
});

test("conjunction contrasts and complete phrase choices",()=>{
 assert.equal(new Set(links.map(y=>y.sentence)).size,95);
 assert.equal(new Set(links.map(y=>y.token)).size,25);
 assert.equal(new Set(links.filter(y=>y.token==="ਕਿ").map(y=>y.kind)).size,2);
 links.forEach((y,i)=>{
  if(!y.id.startsWith("CP007-YE"))return;
  const q=CP007_FAMILIES[4].generate(i+1,"Easy");
  let pos=0;
  for(const part of y.token.split(" ")){
   const at=y.sentence.indexOf(part,pos);
   assert(at>=pos,y.id);
   pos=at+part.length;
  }
  for(const opt of q.options)if(opt!==y.token)assert(y.sentence.includes(opt),y.id);
 });
});

test("fresh paired batches rotate all 95 conjunction sources and cover both sides",async()=>{
 for(const f of ["F08","F09"])for(let i=0;i<12;i++){
  const input={packageId:"PUN-001",language:"pa" as const,difficulty:"Hard",count:50,canonicalProblemId:"PUN-001-CP007-"+f,seed:"links-"+i};
  const batch=await adapter.generate(input);
  const keys=batch.questions.map(q=>punKey(q.stem,q.options,q.questionId,q.correctIndex));
  const next=await adapter.generate({...input,count:45,punExcludedKeys:keys});
  const ids=[...batch.questions,...next.questions].map(q=>q.authorityIds as string[]);
  assert.equal(new Set(ids.map(a=>a[1])).size,95);
  const count=f==="F08"?95:42;
  assert.equal(new Set(ids.slice(0,count).map(a=>a[0])).size,count);
 }
});

test("PSEB parallel actions and the discontinuous reason pair stay distinct",()=>{
 const parallel=links[5]!, reason=links[19]!;
 assert.equal(parallel.token,"ਸਗੋਂ");
 assert.equal(parallel.kind,"SAMAN");
 assert.equal(reason.id,"CP007-YC020");
 assert.equal(reason.kind,"ADHIN");
 assert.equal(reason.token,"ਇਸ ਲਈ ਕਿਉਂਕਿ");
 assert(!links.some(a=>a.id==="CP007-YR020"));
 const q=CP007_FAMILIES[5].generate(20,"Medium");
 assert(q.stem.includes("ਇਸ ਲਈ … ਕਿਉਂਕਿ"));
 assert.equal(q.options[q.correctIndex],"ਅਧੀਨ ਯੋਜਕ");
 const pair=addedFamilies("CP007").find(f=>f.familyId==="F13")!;
 const task=pair.generate(7,pair.targetDifficulties[0]!);
 assert(task.stem.includes("ਸਗੋਂ"));
 assert.equal(task.options[task.correctIndex],"ਅਧੀਨ ਯੋਜਕ — ਸਮਾਨ ਯੋਜਕ");
});
