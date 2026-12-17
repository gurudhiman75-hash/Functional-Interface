import assert from "node:assert/strict";
import {matrixRules} from "./runtime";
import {generateMatrix} from "./studio";

for(const spec of matrixRules) for(const exam of ["SSC","IBPS PO"]) {
  const req={packageId:"MAT-001",questionLanguageId:spec.qlId,exam,seed:"audit",count:250};
  const batch=generateMatrix(req);
  assert.deepEqual(generateMatrix(req),batch);
  const rows=batch.questions;
  assert.equal(new Set(rows.map(q=>q.stem)).size,250);
  for(const language of ["hi","pa"] as const){
    const native=generateMatrix({...req,language}).questions;
    native.forEach((q,i)=>{
      const en=rows[i]!;
      assert.deepEqual(q.options,en.options);
      assert.equal(q.correctIndex,en.correctIndex);
      assert.deepEqual(q.structuredPrompt,en.structuredPrompt);
      assert.match(q.explanation!,language==="hi"?/\p{Script=Devanagari}/u:/\p{Script=Gurmukhi}/u);
    });
  }
  for(const q of rows){
    assert.equal(q.questionBankWritable,false);
    assert.equal(new Set(q.options).size,exam==="SSC"?4:5);
    const lines=q.stem!.split("\n");
    const symbols=spec.group===2 ? lines[1]!.split(", ").map(pair=>pair.split("=")[0]) : [];
    const grid=lines.slice(-3).map(row=>row.split("|").map(x=>x.trim()));
    if (spec.rule===5) {
      const rows = lines[0]!.includes("column") ? grid.map((_,i)=>grid.map(row=>row[i]!)) : grid;
      const pairs = rows.map(row=>row.slice(0,2).map(t=>spec.group===3?t[0]:t).sort().join("|"));
      assert.equal(new Set(pairs).size,3);
    }
    const valid=q.options!.filter(option=>{
      const filled=grid.map(row=>row.map(t=>t==="?"?String(option):t));
      const triples=lines[0]!.includes("column") ? filled.map((_,i)=>filled.map(row=>row[i]!)) : filled;
      let total: number | undefined;
      return triples.every(row=>{
        const [a,b,c]=row.map(t=>spec.group===0?Number(t):spec.group===2?symbols.indexOf(t)+1:t.charCodeAt(0)-64);
        if(spec.group===3 && +row[0]!.slice(1)+ +row[1]!.slice(1)!== +row[2]!.slice(1)) return false;
        if (spec.rule===3) return Math.max(a!,b!)===Math.min(a!,b!)+c!;
        if (spec.rule===4) {
          total ??= a!+b!+c!;
          return total-a!-b! === c!;
        }
        if (spec.rule===5) return (c!+1)/a! === b!;
        return spec.rule===0 ? c!-a! === b! : spec.rule===1 ? b!-a! === c!-b! : c!-b! === a!*2;
      });
    });
    assert.deepEqual(valid,[q.options![q.correctIndex!]]);
  }
}
assert.throws(()=>generateMatrix({patternId:"MAT-QL-999"}));
assert.throws(()=>generateMatrix({canonicalProblemId:"MAT-CP-001",questionLanguageId:"MAT-QL-004"}));
assert.throws(()=>generateMatrix({count:251}));
assert.equal(new Set(generateMatrix({count:24}).questions.map(q=>q.qlId)).size,24);
console.log("Matrix checks passed");
