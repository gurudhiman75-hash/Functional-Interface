import assert from "node:assert/strict";
import test from "node:test";
import {CP006_FAMILIES as verbs} from "../CP006/engine";
import {CP006_TRANSITIVITY_CONVERSIONS as pairs} from "../CP006/CP006-authorities";
import {CP007_FAMILIES as grammar} from "../CP007/engine";
import {CP007_YOJAK_AUTHORITIES as tokens} from "../CP007/CP007-authorities";
import {affixPairSeed,CP008_FAMILIES as affixes} from "../CP008/engine";
import {CP008_PREFIX_WORDS,CP008_SUFFIX_WORDS} from "../CP008/CP008-authorities";
import {CP009_FAMILIES as vocab} from "./engine";
import {CP009_SYNONYM_AUTHORITIES as syn,CP009_ANTONYM_AUTHORITIES as ant} from "./CP009-authorities";
import {languageV1Pun001QuestionStudioAdapterV1 as adapter} from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("transitivity key follows printed order",()=>{
 let reversed=0;
 pairs.forEach((pair,i)=>{
  const q=verbs[10]!.generate(i+1,"Medium");
  const swapped=q.stem.indexOf(`‘${pair.transitive}’`)<q.stem.indexOf(`‘${pair.intransitive}’`);
  if(swapped)reversed++;
  assert(q.options[q.correctIndex]!.startsWith(swapped?"ਪਹਿਲੀ ਸਕਰਮਕ":"ਪਹਿਲੀ ਅਕਰਮਕ"));
 });
 assert.equal(reversed,19);
});

test("conjunction choices only use sentence words",()=>{
 tokens.forEach((t,i)=>{
  const q=grammar[4]!.generate(i+1,"Easy");
  assert.equal(q.options[q.correctIndex],t.token);
  const words=t.sentence.split(/[\s।,?!]+/u);
  for(const choice of q.options)assert(choice.split(" ").every(w=>words.includes(w)));
 });
});

test("paired affixes require both decisions",()=>{
 const visited=new Set<number>();
 for(const [i,a] of CP008_PREFIX_WORDS.entries())for(const [j,b] of CP008_SUFFIX_WORDS.entries()){
  const seed=affixPairSeed(i,j);
  assert(!visited.has(seed));
  visited.add(seed);
  const q=affixes[6]!.generate(seed,"Hard");
  assert.equal(q.options[q.correctIndex],a.affix+" — "+b.affix);
  assert.equal(q.options.filter(x=>x.startsWith(a.affix+" — ")).length,2);
  assert.equal(q.options.filter(x=>x.endsWith(" — "+b.affix)).length,2);
 }
});

test("each relation occurs equally often and the key matches both printed pairs",()=>{
 const labels=new Map<string,string>();
 for(const x of syn)labels.set(`‘${x.headword} — ${x.synonyms[0]}’`,"ਸਮਾਨਾਰਥਕ");
 for(const x of ant)labels.set(`‘${x.word} — ${x.antonym}’`,"ਵਿਰੋਧੀ");
 const counts=new Map<string,number>(),stems=new Set<string>();
 for(let seed=1;seed<=21560;seed++){
  const q=vocab[6]!.generate(seed,"Hard");
  const expected=q.stem.split("\n").slice(1,3).map(line=>labels.get(line.slice(3))).join(" — ");
  assert.equal(q.options[q.correctIndex],expected);
  counts.set(expected,(counts.get(expected)??0)+1);
  stems.add(q.stem);
 }
 assert.equal(stems.size,21560);
 assert.deepEqual([...counts.values()],[5390,5390,5390,5390]);
 assert.notEqual(vocab[6]!.generate(10877,"Hard").metadata.fingerprint,vocab[7]!.generate(28786,"Hard").metadata.fingerprint);
});

test("all CP006–009 selectors require approval for release",async()=>{
 for(const [i,fs] of [verbs,grammar,affixes,vocab].entries())for(const f of fs){
  const result=await adapter.generate({packageId:"PUN-001",language:"pa",canonicalProblemId:`PUN-001-CP00${6+i}-${f.familyId}`,count:4,runtimeMode:"review-only",difficulty:f.targetDifficulties[0]!,seed:"editorial"});
  assert.equal(result.questions.length,4);
  assert(result.questions.every(q=>q.humanReviewApproved===false && q.manualApprovalRequired===true && q.questionBankAcceptanceMode==="FULL_RELEASE"));
 }
});

import {punKey} from "../../../../../question-studio/pun-selection";
test("CP009 coverage, exclusions, exhaustion and replay for every new selector",async()=>{
 for(const f of vocab.slice(8)){
  const req={packageId:"PUN-001",language:"pa" as const,canonicalProblemId:"PUN-001-CP009-"+f.familyId,
    runtimeMode:"review-only",difficulty:f.targetDifficulties[0]!,seed:"vocabulary",count:14};
  const first=await adapter.generate(req);
  const used:string[]=[];
  while(used.length<f.semanticCapacity){
   const {questions}=await adapter.generate({...req,punExcludedKeys:used.slice()});
   assert.equal(questions.length,14);
   for(const q of questions){
    assert.equal(q.patternId,req.canonicalProblemId);
    assert.equal(q.testEligible,false);
    used.push(punKey(q.stem,q.options,q.questionId,q.correctIndex));
   }
  }
  assert.equal(new Set(used).size,f.semanticCapacity);
  await assert.rejects(adapter.generate({...req,count:1,punExcludedKeys:used}),{statusCode:409});
  assert.deepEqual(first,await adapter.generate(req));
 }
});
