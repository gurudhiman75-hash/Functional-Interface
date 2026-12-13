import assert from "node:assert/strict";
import { GEO_CP_004_PHASE2_PROTOTYPES } from "../GEO-001/GEO-CP-004/prototypes";
import { GEO_GAP_REMEDIATION_WAVE10_PROTOTYPES } from "../source-remediation/wave10-prototypes";
import { CP004_EXTENSION_QLS, generateCp004Extension } from "../GEO-001/GEO-CP-004/exam-pattern-review";

const numbers = (s:string) => (s.match(/\d+/g) ?? []).map(Number);
const templates = [...GEO_CP_004_PHASE2_PROTOTYPES,...GEO_GAP_REMEDIATION_WAVE10_PROTOTYPES.filter(p=>p.cpId==="GEO-CP-004")];
assert.equal(templates.length,5);
for (const p of templates) {
  for (const suffix of ["a","b","c"]) {
    const q = p.generate("cp004-"+suffix);
    assert.equal(q.options[q.correctIndex],q.answer);
    assert.equal(new Set(q.options).size,4);
    const d = q.diagramModel;
    if (d) {
      const point = (id:string)=>d.points.find(pt=>pt.id===id)!;
      const vector = (id:string)=>{
        const seg=d.segments.find(s=>s.id===id)!;
        const a=point(seg.fromPointId), b=point(seg.toPointId);
        return {x:b.x-a.x,y:b.y-a.y};
      };
      for(const mark of d.equalLengthMarks){
        const lengths=mark.segmentIds.map(id=>vector(id)).map(({x,y})=>x*x+y*y);
        assert.equal(new Set(lengths).size,1);
      }
      if(q.answer==="SAS"){
        const ab=vector("AB"),cd=vector("CD");
        assert.equal(ab.x*cd.y-ab.y*cd.x,0);
        assert.ok(d.segments.some(s=>s.id==="AC"));
      } else {
        for(const [first,second] of [["AB","AC"],["PQ","PR"]] as const){
          const a=vector(first),b=vector(second);
          assert.equal(a.x*b.x+a.y*b.y===0,q.answer==="RHS");
        }
      }
    }else if(q.answer==="Yes, by SSS"){
      const [a,b,total]=numbers(q.stem) as [number,number,number];
      const c=total-a-b;
      assert.ok(Math.abs(a-b)<c && c<a+b);
    }else{
      assert.equal(q.answer,suffix==="b"?"SSA":"AAA");
    }
  }
}

for (const def of CP004_EXTENSION_QLS) {
  const seen=new Set<string>();
  for (let i=0;i<500;i++){
    const seed="geometry-cp004-"+i;
    const q=generateCp004Extension(def.qlId,seed,"en");
    const [a,b,c]=numbers(q.stem) as [number,number,number];
    const order=/≅ △([PQR]{3})/.exec(q.stem+" "+q.explanation)![1]!;
    assert.deepEqual([...order].sort(),["P","Q","R"]);
    seen.add(order+q.correctIndex);
    const result=parseInt(q.answer);
    if(q.kind==="matched-angle"){
      assert.ok(q.stem.endsWith("find ∠"+order[2]+"."));
      assert.equal(result+a+b,180);
    }else{
      if(q.kind==="asa-side"){
        assert.ok(q.stem.includes(`∠A = ∠${order[0]}, ∠B = ∠${order[1]}, AB = ${order.slice(0,2)}`));
        assert.ok(q.stem.endsWith("Find "+order.slice(1)+"."));
        assert.equal(a+b+result,c);
      }else{
        assert.ok(q.stem.includes(order.slice(1)+" = "+b+" cm"));
        assert.equal(a+b+c,result);
      }
      const third=q.kind==="asa-side"?result:c;
      assert.ok(Math.abs(a-b)<third && third<a+b);
    }
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.options[q.correctIndex],q.answer);
    for(const lang of ["hi","pa"] as const){
      const t=generateCp004Extension(def.qlId,seed,lang);
      assert.equal(t.correctIndex,q.correctIndex);
      assert.deepEqual(t.options,q.options);
      for(const key of ["stem","explanation"] as const){
        assert.match(t[key],lang==="hi"?/[\u0900-\u097f]/:/[\u0a00-\u0a7f]/);
        assert.deepEqual(numbers(t[key]),numbers(q[key]));
        assert.deepEqual(t[key].match(/\b[ABCPQR]+\b/g)?.sort(),
          q[key].match(/\b[ABCPQR]+\b/g)?.sort());
      }
    }
  }
  assert.equal(seen.size,24);
}
console.log("CP004 passed five original templates and all 18 additional cases across four answer positions");
