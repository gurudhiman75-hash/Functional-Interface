import {practice} from "./clause-practice";
import test from "node:test";
import assert from "node:assert/strict";
import { supplements, capacities } from "./index";
import { cp021 } from "./cp021";
import { cp022 } from "./cp022";
import { cp023 } from "./cp023";
import { cp024 } from "./cp024";
import { cp025 } from "./cp025";
import { cp026 } from "./cp026";
import { extra27 } from "./cp027";

test("all CP021–027 rows are deterministic with four distinct options",()=>{
  let total=0;
  for(const {cpId,families} of supplements)for(const f of families){
    const n=capacities.get(cpId+"-"+f.familyId)!;
    for(let i=1;i<=n;i++){
      const q=f.generate(i,f.targetDifficulties[0]!);
      assert.equal(q.options.length,4);
      assert.equal(new Set(q.options.map(s=>s.normalize().trim())).size,4,q.id);
      assert.ok(q.options.every(s=>s.trim()));
      assert.ok(q.options[q.correctIndex]);
      assert.deepEqual(q,f.generate(i,f.targetDifficulties[0]!));
      total++;
    }
  }
  assert.equal(total,11696);
});

test("compound and multiple-meaning choices use common roots and contextual contrasts",()=>{
  assert.ok(cp021[1]!.rows[0]!.choices.includes("ਪਰਮਾਤਮਾ"));
  for(const k of [0,1]){
    const choices=cp023[k]!.rows[0]!.choices;
    assert.equal(choices[0],"ਹਾਰ");
    assert.ok(choices.includes("ਗੁਲਦਸਤਾ") && choices.includes("ਬਰਾਬਰੀ"));
  }
});

test("agreement distractors retain tense and reported dates include both adjacent days",()=>{
  for(const f of cp022.filter(f=>f.subtype.startsWith("VOICE_RECOGNITION"))){
    for(const {choices} of f.rows){
      const endings=choices.map(x=>x.split(" ").length);
      assert.equal(new Set(endings).size,1);
    }
  }
  for(const {stem,choices} of cp024[1]!.rows){
    const days=["ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨੀਵਾਰ","ਐਤਵਾਰ"];
    const day=days.findIndex(d=>stem.includes(d));
    assert.ok(day>=0,stem);
    for(const offset of [-1,0,1])assert.ok(choices.includes(days[(day+offset+7)%7]!),stem);
  }
});

test("spans are drawn from the source sentence and each matching distractor swaps two roles",()=>{
  for(const family of [cp025[1]!,cp025[2]!,cp026[1]!]){
    for(const {stem,choices} of family.rows){
      const sentence=stem.split("”")[0]!;
      for(const option of choices)assert.ok(sentence.includes(option),stem+" "+option);
    }
  }
  for(const {choices} of [...extra27[5]!.rows,...practice.find(f=>f.subtype==="MATCH")!.rows]){
    const key=choices[0]!.split(" / ");
    for(const choice of choices.slice(1)){
      const parts=choice.split(" / ");
      assert.deepEqual([...parts].sort(),[...key].sort());
      assert.equal(parts.filter((x,i)=>x!==key[i]).length,2);
    }
  }
});
