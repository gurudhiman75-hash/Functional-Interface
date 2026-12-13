import assert from "node:assert/strict";
import { CP001_REVIEW_CASE_COUNT, generateCp001ExamPatternReview } from "../GEO-001/GEO-CP-001/exam-pattern-review";
assert.equal(CP001_REVIEW_CASE_COUNT,30);
const kinds=new Map<string,number>();
const numbers=(s:string)=>s.match(/\d+(?:\.\d+)?/g);
for(let index=0;index<CP001_REVIEW_CASE_COUNT;index++){
  const en=generateCp001ExamPatternReview(index,"en");
  kinds.set(en.kind,(kinds.get(en.kind)??0)+1);
  const n=(numbers(en.stem)??[]).map(Number), x=Number(en.answer.replace("°",""));
  switch(en.kind){
    case "complement-difference": assert.equal(90-2*x,n[0]);assert.ok(x<45);break;
    case "supplement-ratio": assert.equal(x*n[1],(180-x)*n[0]);assert.ok(x<90);break;
    case "complement-affine": assert.equal(90-x,n[1]*x+n[0]);break;
    case "supplement-complement-affine": assert.equal(180-x,2*(90-x)+n[0]);break;
    case "derived-supplement": assert.equal(x*n[1],(x-90)*n[0]);assert.ok(x>90);break;
    default: throw new Error("Unknown family");
  }
  for(const rotation of [0,1,2,3]){
    const baseline=generateCp001ExamPatternReview(index,"en",rotation);
    for(const locale of ["en","hi","pa"] as const){
      const q=generateCp001ExamPatternReview(index,locale,rotation);
      assert.equal(q.reviewOnly,true);
      assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
      assert.equal(q.options[q.correctIndex],q.answer);
      assert.equal(q.correctIndex,baseline.correctIndex);
      assert.deepEqual(q.options,baseline.options);
      assert.deepEqual([...(numbers(q.stem)??[])].sort(),[...(numbers(en.stem)??[])].sort());
      assert.deepEqual(numbers(q.explanation),numbers(en.explanation));
      if(locale==="hi")assert.match(q.stem,/[\u0900-\u097f]/);
      if(locale==="pa")assert.match(q.stem,/[\u0a00-\u0a7f]/);
    }
  }
}
assert.equal(kinds.size,5);assert.ok([...kinds.values()].every(v=>v===6));
console.log("CP001 additional review: 30 cases, 360 locale/rotation checks passed");
