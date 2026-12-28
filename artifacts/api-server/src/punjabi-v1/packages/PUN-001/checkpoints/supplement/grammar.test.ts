import assert from "node:assert/strict";
import { supplements, cpTitles, capacities } from "./index";
import { grammar, voice, readings } from "./examples";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter, PUN_001_PACKAGE_V1 as pkg } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";
import { punKey } from "../../../../../question-studio/pun-selection";

import { CP016_FAMILIES } from "../CP016";
import { CP017_FAMILIES } from "../CP017";
import { CP018_FAMILIES } from "../CP018";
import { CP020_FAMILIES } from "../CP020";

const normalized = (stem:string)=>stem.normalize("NFC").toLowerCase().replace(/[^a-z0-9\u0900-\u097f\u0a00-\u0a7f]+/g," ").trim();
const existing = new Set<string>();
for(const f of [...CP016_FAMILIES,...CP017_FAMILIES,...CP018_FAMILIES]){
  for(let seed=1;seed<=f.semanticCapacity;seed++){
    existing.add(normalized(f.generate(seed,f.targetDifficulties[0]!).stem));
  }
}
for (const f of CP020_FAMILIES) {
  for(let seed=1;seed<=f.semanticCapacity;seed++){
    const stem=normalized(f.generate(seed,f.targetDifficulties[0]!).stem);
    assert.ok(!existing.has(stem),stem);
    existing.add(stem);
  }
}
const stems=new Set<string>(), ids=new Set<string>();
const request={packageId:"PUN-001",language:"pa" as const,seed:"grammar-audit",count:12};
assert.deepEqual(pkg.cpIds,Object.keys(cpTitles));
for(const cp of supplements){
  const n=Number(cp.cpId.slice(-3));
  const cpStems=new Set<string>();
  for(const f of cp.families){
    const difficulty=f.targetDifficulties[0]!;
    const count=capacities.get(cp.cpId+"-"+f.familyId)!;
    const input={...request,count,canonicalProblemId:cp.cpId+"-"+f.familyId,difficulty};
    const output=await adapter.generate(input);
    assert.deepEqual(output,await adapter.generate(input));
    const positions=[0,0,0,0];
    for(const q of output.questions){
      const stem=String(q.stem);
      const key=normalized(stem);
      assert.ok(!existing.has(key),stem);
      assert.ok(!stems.has(key),stem);
      stems.add(key);
      assert.ok(!ids.has(String(q.questionId)));
      ids.add(String(q.questionId));
      cpStems.add(stem);
      assert.equal(q.cpId,cp.cpId);
      assert.equal(q.familyId,f.familyId);
      assert.equal(q.difficulty,difficulty);
      assert.equal(q.manualApprovalRequired,true);
      assert.equal(q.publiclyPublishable,false);
      assert.equal(q.testEligible,false);
      const options=q.options as string[];
      assert.equal(options.length,4);
      assert.equal(new Set(options.map(v=>v.normalize("NFC").trim())).size,4,stem);
      assert.ok(!/[a-zA-Z]|undefined|NaN/.test([stem,q.explanation,...options].join("")),stem);
      assert.ok(String(q.explanation).length>=24);
      const idx=Number(q.correctIndex);
      assert.ok(idx>=0 && idx<4);
      positions[idx]=positions[idx]!+1;
      const [a,b]=(q.authorityIds as string[]).map(v=>Number(v.slice(-3))-1);
      let expected:string;
      if(n===22){
        const [active,passive,v]=voice[a!]!;
        const last=(s:string)=>s.split(" ").at(-1)!.slice(0,-1);
        const kind=a!%2?"ਕਰਮਣੀ ਵਾਚ":"ਕਰਤਰੀ ਵਾਚ";
        expected=f.familyId==="F01"?v:f.familyId==="F02"?passive:f.familyId==="F03"?
          last(active)+" / "+last(voice[b!]![0]):a!%4>=2?kind+" / ਭਾਵ ਵਾਚ":"ਭਾਵ ਵਾਚ / "+kind;
      }else if(n===19 && f.familyId==="F04"){
        expected=readings[a!-20]!.slice(3).join(" / ");
      }else{
        expected=grammar[cp.topic]![a!]![0]+(b===undefined?"":" / "+grammar[cp.topic]![b]![0]);
      }
      assert.equal(options[idx],expected,stem);
    }
    assert.deepEqual(positions,[count/4,count/4,count/4,count/4]);
    const used=output.questions.map(q=>punKey(q.stem,q.options));
    await assert.rejects(adapter.generate({...input,count:1,punExcludedKeys:used}),/No unused/);
  }
  if(n<19) continue;
  for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
    const questions=(await adapter.generate({...request,canonicalProblemId:cp.cpId,difficulty,count:difficulty==="Mixed"?50:20})).questions;
    assert.equal(new Set(questions.map(q=>q.stem)).size,questions.length);
    assert.ok(questions.every(q=>cpStems.has(String(q.stem))));
  }
}
for (const cpId of pkg.cpIds.slice(15)) {
  const sample = {...request,canonicalProblemId:cpId,difficulty:"Mixed",count:50};
  const full = (await adapter.generate(sample)).questions;
  assert.equal(new Set(full.map(q=>punKey(q.stem,q.options))).size,50,cpId);
  const first = (await adapter.generate({...sample,count:9})).questions;
  const keys = first.map(q=>punKey(q.stem,q.options));
  const next = (await adapter.generate({...sample,count:9,punExcludedKeys:keys})).questions;
  assert.ok(next.every(q=>!keys.includes(punKey(q.stem,q.options))));
}
assert.equal(stems.size,264);
console.log("Passed 264 questions, 14 families and 4 new checkpoint rotations");
