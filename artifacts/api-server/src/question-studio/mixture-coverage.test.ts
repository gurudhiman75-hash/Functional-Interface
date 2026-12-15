import assert from "node:assert/strict";
import test from "node:test";
import {mixtureWindow, mixtureDeck} from "./mixture-coverage";
import { generateMal001StandardQuestionStudioBatch as generate } from "../quant-v4/topics/Arithmetic/subtopics/MixtureAndAlligation/MAL-001/question-studio-standard-integration";

test("all 67 automatic QLs once and no CP-007 until selected", () => {
  assert.deepEqual(mixtureDeck.map(s => Number(s.qlId.slice(-3))).sort((a,b)=>a-b),Array.from({length:67},(_,i)=>i+1));
  for(let i=0;i<67;i++) for(let n=1;n<=50;n++){
    const {slots}=mixtureWindow(i,n);
    assert.equal(new Set(slots.map(s=>s.qlId)).size,n);
    assert.ok(slots.every(s=>s.cpId!=="MAL-CP-007"));
  }
  assert.equal(mixtureWindow(50,25).progress.covered,8);
});

test("automatic and explicit QLs retain native identity", async () => {
  const manual = Array.from({length:18},(_,i)=>({cpId:"MAL-CP-007",qlId:"MAL-QL-0"+(68+i)}));
  for(const slot of [...mixtureDeck,...manual]){
    const variants = await Promise.all(["en","hi","pa"].map(async language=>{
      const batch=await generate({packageId:"MAL-001",count:1,language,canonicalProblemId:slot.cpId,
        questionLanguageId:slot.qlId,seed:"policy:"+slot.qlId});
      const q=batch.questions[0];
      assert.equal(q.metadata.questionLanguageId, slot.qlId);
      assert.equal(q.metadata.canonicalProblemId, slot.cpId);
      return [q.seed,q.correctIndex,q.options.map((v:unknown)=>String(v).match(/\d+/g))];
    }));
    assert.deepEqual(variants[1],variants[0],slot.qlId);
    assert.deepEqual(variants[2],variants[0],slot.qlId);
  }
});
