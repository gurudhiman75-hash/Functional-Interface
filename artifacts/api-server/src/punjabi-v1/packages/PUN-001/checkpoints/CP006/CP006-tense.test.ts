import assert from "node:assert/strict";
import test from "node:test";
import { CP006_TENSE_TRIPLETS as triples, generateCP006F06, generateCP006F08 } from "./index";
import { tenseRows } from "./tense-contexts";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";

test("new verb forms agree with the subject and give six unambiguous transformations",()=>{
  assert.equal(new Set(tenseRows.map(r=>r[1].normalize())).size,48);
  const counts=new Map<string,number>();
  for(const [index,[id,,phrase,h,f,root,kind]] of tenseRows.entries()){
    const plural=kind.endsWith("p"), feminine=kind.startsWith("f");
    const t=triples[12+index]!;
    assert.equal(t.id,id);
    assert.equal(t.sourceStatus,"REVIEW_PENDING");
    counts.set(kind,(counts.get(kind)??0)+1);
    assert(h.endsWith(plural?(feminine?"ਦੀਆਂ":"ਦੇ"):(feminine?"ਦੀ":"ਦਾ")));
    assert(f.endsWith(plural?(feminine?"ਗੀਆਂ":"ਗੇ"):(feminine?"ਗੀ":"ਗਾ")));
    const forms=[phrase+" "+h+(plural?" ਹਨ।":" ਹੈ।"),phrase+" "+h+(plural?" ਸਨ।":" ਸੀ।"),phrase+" "+f+"।"];
    assert.deepEqual([t.present,t.past,t.future],forms);
    assert(t.pastNearMiss.startsWith(phrase+" "+root+" ਰ"));
    assert.equal(new Set([...forms,t.pastNearMiss,t.futureNearMiss]).size,5);
    const directions=new Set<string>();
    for(let d=1;d<=6;d++){
      const q=generateCP006F06((index+12)*6+d,"Medium");
      const source=q.stem.match(/“([^”]+)”/u)![1]!;
      const target=forms[q.stem.includes("ਵਰਤਮਾਨ")?0:q.stem.includes("ਭੂਤਕਾਲ")?1:2]!;
      assert(forms.includes(source));
      assert.notEqual(source,target);
      assert.equal(q.options[q.correctIndex],target);
      assert.equal(q.options.filter(x=>x===target).length,1);
      directions.add(source+"|"+target);
    }
    assert.equal(directions.size,6);
  }
  assert.deepEqual([...counts.values()],[12,12,12,12]);
});

test("original statement ranks stay in place and new pairs use both roles",()=>{
  const pairs=new Set<string>();
  const left=new Map<string,number>(),right=new Map<string,number>();
  for(let p=0;p<228;p++){
    const [a,b]=generateCP006F08(4*p+1,"Hard").metadata.authorityIds as readonly string[];
    assert.notEqual(a,b);
    if(p<132){
      const i=p%12, slot=Math.floor(p/12);
      assert.deepEqual([a,b],[triples[i]!.id,triples[slot>=i?slot+1:slot]!.id]);
    }else{
      left.set(a!,(left.get(a!)??0)+1);
      right.set(b!,(right.get(b!)??0)+1);
    }
    pairs.add(a+"|"+b);
  }
  assert.equal(pairs.size,228);
  for(const [id] of tenseRows) assert.deepEqual([left.get(id),right.get(id)],[2,2]);
});

test("fresh verb batches use diverse source contexts before repeating",async()=>{
  for(const seed of ["a","b","verb-review"])for(const f of ["F06","F08"]){
    const {questions}=await adapter.generate({packageId:"PUN-001",language:"pa",difficulty:"Mixed",
      canonicalProblemId:"PUN-001-CP006-"+f,seed,count:50});
    const ids=questions.slice(0,f==="F06"?50:20).flatMap(q=>q.authorityIds as string[]);
    assert.equal(new Set(ids).size,ids.length);
    assert(questions.every(q=>q.manualApprovalRequired===true && !q.testEligible && !q.publiclyPublishable));
  }
});
