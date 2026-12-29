import assert from "node:assert/strict";
import test from "node:test";
import { CP008_FAMILIES, affixRank, CP008_WORD_AUTHORITIES as words, CP008_DERIVATION_AUTHORITIES as roots } from "./index";
import { addedFamilies, extraLimits } from "../expansion";
import { punKey, checkPunBatch } from "../../../../../question-studio/pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

const cp="PUN-001-CP008";
const request={packageId:"PUN-001",language:"pa" as const,difficulty:"Mixed",seed:"affix-cycle",canonicalProblemId:cp,count:50};
const key=(q:Record<string,unknown>)=>punKey(q.stem,q.options,q.questionId,q.correctIndex);
const families=[...CP008_FAMILIES,...addedFamilies("CP008")];

test("all direct equations are reversible and no changing stem is a direct split",()=>{
 for(const d of roots){
  const parts=d.type==="PREFIX"?d.affix+d.root:d.root+d.affix;
  assert.equal(parts,d.derived.replaceAll("-",""));
 }
 for(const w of ["ਬਚਪਨ","ਮਿਲਣਸਾਰ","ਖ਼ਤਰਨਾਕ","ਧੋਖੇਬਾਜ਼"])assert(!roots.some(d=>d.derived===w));
 assert.equal(new Set(roots.map(d=>d.derived)).size,364);
});

test("full registered cycle has one task per stem and sound printed claims",()=>{
 const stems=new Set<string>(), ids=new Set<string>();
 const byWord=new Map(words.map(x=>[x.id,x]));
 const byRoot=new Map(roots.map(x=>[x.id,x]));
 for(const f of families){
  const n="semanticCapacity" in f?Number(f.semanticCapacity):extraLimits.get(cp+"-"+f.familyId)!;
  const seen=new Set<number>(),pairs=new Set<string>();
  const distribution=[0,0,0,0];
  for(let i=0;i<n;i++){
   const k=affixRank(f.familyId,n,23149,i);
   assert(k>=1&&k<=n&&!seen.has(k));seen.add(k);
   const q=f.generate(k,f.targetDifficulties[0]!);
   assert.deepEqual(f.generate(k,f.targetDifficulties[0]!),q);
   const ans=q.options[q.correctIndex]!;
   const [a,b,c,d]=q.metadata.authorityIds;
   assert.equal(new Set(q.options).size,4);
   assert(ans&&q.explanation&&q.metadata.lifecycle==="REVIEW_ONLY");
   assert(!ids.has(q.id)&&!stems.has(q.stem),q.stem);
   ids.add(q.id);stems.add(q.stem);
   distribution[q.correctIndex]=distribution[q.correctIndex]!+1;
   if(f.familyId==="F05"){
    const w=byWord.get(b!)!;
    assert.equal(ans,w.derived);
    assert(!q.stem.includes("‘"+ans+"’"));
    if(c)assert.equal(byWord.get(c)!.affixId,a);
    const matches=q.options.filter(o=>words.some(x=>x.derived===o&&x.affixId===a));
    assert.deepEqual(matches,[ans]);
   }
   if(f.familyId==="F08"){
    const left=byRoot.get(b!)!,right=byRoot.get(d!)!;
    const parts=q.stem.split("\n");
    const t=parts[0]!.endsWith("‘"+left.affix+"’ + ‘"+left.root+"’।");
    const u=parts[1]!.endsWith("‘"+right.root+"’ + ‘"+right.affix+"’।");
    assert.equal(ans,t?(u?"ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ":"ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ"):(u?"ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ":"ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"));
    if(i<n/4)pairs.add(b+"|"+d);
   }
  }
  if(f.familyId==="F08")assert.equal(pairs.size,n/4);
  assert(distribution.every(v=>v>0));
 }
 assert.equal(ids.size,128897);
});

test("Studio rotates families, maintains review gates, and respects exclusions and reset",async()=>{
 for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
  const input={...request,difficulty};
  const {questions}=await adapter.generate(input);
  assert.deepEqual(questions,(await adapter.generate(input)).questions);
  checkPunBatch([],questions);
  assert(questions.every(q=>q.manualApprovalRequired&&!q.testEligible&&!q.publiclyPublishable));
  if(difficulty==="Mixed")assert.equal(new Set(questions.slice(0,17).map(q=>q.familyId)).size,17);
  else assert(questions.every(q=>q.difficulty===difficulty));
  const history=questions.map(key);
  checkPunBatch(history,(await adapter.generate({...input,punExcludedKeys:history})).questions);
 }
 for(const f of families){
  const n="semanticCapacity" in f?Number(f.semanticCapacity):extraLimits.get(cp+"-"+f.familyId)!;
  const input={...request,canonicalProblemId:cp+"-"+f.familyId,count:Math.min(50,n)};
  const initial=await adapter.generate(input);
  const history:string[]=[];
  for(let i=0;i<n;i++){
   const q=f.generate(i+1,f.targetDifficulties[0]!);
   history.push(punKey(q.stem,q.options,q.id,q.correctIndex));
  }
  const remaining=history.pop()!;
  const last=await adapter.generate({...input,count:1,punExcludedKeys:history});
  assert.equal(key(last.questions[0]!),remaining);
  await assert.rejects(adapter.generate({...input,count:1,punExcludedKeys:[...history,remaining]}),{statusCode:409});
  assert.deepEqual(initial,await adapter.generate({...input,punExcludedKeys:[]}));
 }
});

test("the expanded corpus covers each source, comparison and printed equation",()=>{
 const forms=new Map(words.map(w=>[w.derived,w.affix]));
 assert.equal(forms.size,700);
 assert.equal(new Set(roots.map(d=>d.root)).size,316);
 for(const family of families.slice(9)){
  const n=extraLimits.get(cp+"-"+family.familyId)!;
  for(let i=1;i<=n;i++){
   const q=family.generate(i,family.targetDifficulties[0]!);
   const answer=q.options[q.correctIndex]!;
   if(family.familyId==="F10" && i>16){
    assert.equal(q.stem.split("___").length,2);
    assert(q.options.every(o=>forms.has(o)));
   }
   if(family.familyId==="F13"){
    const wrong=q.options.filter(o=>{
     const [parts,word]=o.split(" = ");
     return parts!.replace(" + ","")!==word!.replace("-","");
    });
    assert.deepEqual(wrong,[answer]);
   }
   if(family.familyId==="F14"){
    const parts=q.stem.split("\n").slice(0,2).map(l=>l.slice(3).split(" — ")[0]!);
    const affixes=answer.split(" — ");
    parts.forEach((base,j)=>assert(roots.some(d=>d.root===base&&d.affix===affixes[j]&&q.explanation.includes(d.derived))));
   }
   if(family.familyId==="F15"){
    const [base,middle,end]=Array.from(q.stem.matchAll(/‘([^’]+)’/gu),m=>m[1]!);
    assert.equal(middle,base!+answer.split(" ")[0]!);
    assert.equal(end,middle+"ੀ");
   }
   if(family.familyId==="F17"){
    const odd=q.options.filter(x=>q.options.filter(y=>forms.get(y)===forms.get(x)).length===1);
    assert.deepEqual(odd,[answer]);
   }
  }
 }
});
