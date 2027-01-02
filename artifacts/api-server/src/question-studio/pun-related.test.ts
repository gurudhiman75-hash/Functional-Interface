import test from "node:test";
import assert from "node:assert/strict";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter,punFamilyCatalogV1} from "./engines/language-v1-pun001-adapter-v1";
import {CP009_SYNONYM_AUTHORITIES} from "../punjabi-v1/packages/PUN-001/checkpoints/CP009";
import {CP010_AUTHORITIES,generateCP010F01,generateCP010F02} from "../punjabi-v1/packages/PUN-001/checkpoints/CP010";
import {CP005_ADJECTIVES,CP005_ADVERBS,generateCP005F01,generateCP005F04} from "../punjabi-v1/packages/PUN-001/checkpoints/CP005";
import {theorySets} from "../punjabi-v1/packages/PUN-001/checkpoints/expansion/theory";
import {CP002_ACTIVE_AUTHORITIES,generateCP002F01} from "../punjabi-v1/packages/PUN-001/checkpoints/CP002";
import {related} from "../punjabi-v1/core/related";

test("prefer context and shared word parts within the supplied pool",()=>{
 assert.deepEqual(new Set(related("ਜਲ-ਜੀਵ","ਜਲ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ",["ਇਮਾਰਤ","ਥਲ-ਜੀਵ","ਜਲ-ਥਲੀ","ਜਲ"])),new Set(["ਜਲ","ਥਲ-ਜੀਵ","ਜਲ-ਥਲੀ"]));
 assert.throws(()=>related("ਕ", "", ["ਕ","ਖ","ਖ","ਗ"]));
});

test("synonym distractors exclude all accepted answers",()=>{
 for(const a of CP009_SYNONYM_AUTHORITIES){
  const accepted=new Set([a.headword,...a.synonyms].map(x=>x.normalize()));
  assert.ok(a.outsiders.length>=3&&a.outsiders.every(x=>!accepted.has(x.normalize())),a.headword);
 }
});
test("direct substitutions keep all choices in the same domain",()=>{
 for(const [i,a] of CP010_AUTHORITIES.entries()){
  const peers=CP010_AUTHORITIES.filter(x=>x.domain===a.domain);
  for(const [fn,key] of [[generateCP010F01,"wordPa"],[generateCP010F02,"phrasePa"]] as const){
   const q=fn(i+1,"Easy");
   assert.equal(q.options[q.correctIndex],a[key].normalize());
   assert.ok(q.options.every(x=>peers.some(p=>p[key].normalize()===x)));
  }
 }
});
test("modifier identification uses words or phrases in the sentence",()=>{
 for(const [rows,fn] of [[CP005_ADJECTIVES,generateCP005F01],[CP005_ADVERBS,generateCP005F04]] as const){
  for(let i=0;i<rows.length;i++){
   const q=fn(i+1,"Easy");
   const sentence=q.stem.split("”")[0]!.normalize().replace(/[“।?,!]/gu," ");
   assert.ok(q.options.every(x=>(" "+sentence+" ").includes(" "+x+" ")),q.stem);
  }
 }
});
test("PSEB classifications and finite theory batches",async()=>{
 const counts:string[]=[];
 for(const set of theorySets){
  const patternId="PUN-001-"+set.cp+"-"+set.familyId;
  const request={patternId,packageId:"PUN-001",count:50,punAllowPartial:true,seed:"theory"};
  const {questions}=await adapter.generate(request);
  assert.equal(new Set(questions.map(q=>q.stem)).size,12);
  assert.equal(questions.length,12);
  for(const row of set.rows)if(row[1].includes("ਦੀਆਂ ਕਿੰਨੀਆਂ ਕਿਸਮਾਂ ਹਨ"))counts.push(row[2]);
 }
 assert.deepEqual(counts,["5","6","5","8"]);
});
test("each CP001–020 family delivers four distinct choices and a valid key",async()=>{
 const cps=new Set<string>();
 for(const {id} of punFamilyCatalogV1()){
  if(Number(id.slice(10,13))>20)continue;
  const request={patternId:id,packageId:"PUN-001",count:50,punAllowPartial:true,seed:"audit"};
  const {questions}=await adapter.generate(request);
  assert.ok(questions.length,id);
  cps.add(id.slice(0,13));
  for(const q of questions){
   assert.ok(q.options && q.correctIndex !== undefined,id);
   assert.equal(q.options.length,4,id);
   assert.equal(new Set(q.options.map(x=>String(x).normalize().trim())).size,4,id);
   assert.ok(q.options[q.correctIndex],id);
  }
 }
 assert.equal(cps.size,20);
});

test("spelling questions only use variants of the same entry",()=>{
 const accepted=new Set(CP002_ACTIVE_AUTHORITIES.map(a=>a.correct.normalize()));
 for(const [i,a] of CP002_ACTIVE_AUTHORITIES.entries()){
  const q=generateCP002F01(i+1,"Easy");
  assert.equal(q.options[q.correctIndex],a.correct.normalize());
  assert.equal(q.options.filter(x=>accepted.has(x)).length,1);
  assert.ok(q.options.every(x=>[a.correct,...a.incorrect].some(v=>v.normalize()===x)));
 }
});
