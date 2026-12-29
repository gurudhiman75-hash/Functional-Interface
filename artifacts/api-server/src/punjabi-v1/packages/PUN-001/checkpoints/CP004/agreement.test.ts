import {test} from "node:test";
import assert from "node:assert/strict";
import {CP004_AGREEMENT_CONTEXTS as rows,CP004_FAMILIES,getCP004BreadthReport} from "./index";

test("CP004 agreement answers and statement keys across the full cycle",()=>{
  const correct = new Set(rows.map(r=>r.correct));
  assert.equal(correct.size,60);
  for(const row of rows){
    assert.equal(new Set(row.incorrect).size,4);
    for(const wrong of row.incorrect) assert(!correct.has(wrong),wrong);
  }
  const limits=getCP004BreadthReport().capacities;
  const keys=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ।","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ।","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ।","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ।"];
  for(const f of CP004_FAMILIES){
    const id=f.familyId as keyof typeof limits;
    const seen=new Set<string>();
    for(let i=1;i<=limits[id];i++){
      const q=f.generate(i,f.targetDifficulties[0]!);
      assert.equal(new Set(q.options).size,4);
      assert(!seen.has(q.id),q.id);
      seen.add(q.id);
      const answer=q.options[q.correctIndex]!;
      assert(answer && q.explanation);
      if(id==="F07"||id==="F08"){
        assert.equal(q.options.filter(x=>correct.has(x)).length,1);
        assert(correct.has(answer));
      }
      if(id==="F09"){
        const [a,b]=q.stem.split("\n").map(s=>correct.has(s.split(": ")[1]!));
        assert.equal(answer,keys[(a?0:2)+(b?0:1)]);
      }
    }
  }
});
