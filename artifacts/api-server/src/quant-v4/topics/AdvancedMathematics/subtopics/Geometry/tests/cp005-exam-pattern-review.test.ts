import assert from "node:assert/strict";
import { GEO_CP_005_PHASE2_PROTOTYPES } from "../GEO-001/GEO-CP-005/prototypes";
import { CP005_EXTENSION_QLS, generateCp005Extension } from "../GEO-001/GEO-CP-005/exam-pattern-review";
import { GEO_GAP_REMEDIATION_WAVE4_PROTOTYPES } from "../source-remediation/wave4-prototypes";
import { GEO_GAP_REMEDIATION_WAVE10_PROTOTYPES } from "../source-remediation/wave10-prototypes";

const numbers = (s:string) => (s.match(/\d+/g) ?? []).map(Number);
function triangle(sides:number[]) {
  assert.equal(sides.length,3);
  assert.ok(Math.min(...sides)>0 && 2*Math.max(...sides)<sides.reduce((a,b)=>a+b,0));
}
function close(a:number,b:number) {
  assert.ok(Math.abs(a-b)<1e-7,`${a} differs from ${b}`);
}
for (const p of GEO_CP_005_PHASE2_PROTOTYPES) {
  const seen=new Set<string>();
  for(let i=0;i<100;i++){
    const q=p.generate("similar-"+i);
    seen.add(q.stem);
    const model=q.diagramModel!;
    const point=(id:string)=>model.points.find(pt=>pt.id===id)!;
    const length=(ids:string)=>{
      const a=point(ids[0]!), b=point(ids[1]!);
      return Math.hypot(a.x-b.x,a.y-b.y);
    };
    const [a,b,c]=numbers(q.stem) as [number,number,number];
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.answer,q.options[q.correctIndex]);
    if(q.solveMode==="findSegmentByBasicProportionality"){
      close(length("AD")+length("DB"),length("AB"));
      close(length("AE")+length("EC"),length("AC"));
      close(length("AD")/length("DB"),a/b);
      close(length("AE")/length("AD"),c/a);
      close(length("AE")/length("EC"),a/b);
      assert.equal(a*parseInt(q.answer),b*c);
    }else{
      const scale=length("PQ")/length("AB");
      close(scale,length("PR")/length("AC"));
      close(scale,length("QR")/length("BC"));
      if(q.answer!=="R"){
        close(scale,b/a);
        close(length("AC")/length("AB"),c/a);
        assert.equal(a*parseInt(q.answer),b*c);
      }
    }
  }
  assert.equal(seen.size,p.solveMode==="recoverSimilarityCorrespondence"?1:5);
}
for(const suffix of ["a","b","c"]){
  const seed="wave-"+suffix;
  const [direct,inverse]=GEO_GAP_REMEDIATION_WAVE4_PROTOTYPES.map(p=>p.generate(seed));
  const [p1,p2,known]=numbers(direct!.stem) as [number,number,number];
  const [targetPerimeter,knownPerimeter]=suffix==="b"?[p2,p1]:[p1,p2];
  assert.ok(2*known<knownPerimeter);
  for(const option of direct!.options) assert.ok(2*parseInt(option)<targetPerimeter);
  assert.equal(parseInt(direct!.answer)*knownPerimeter,known*targetPerimeter);
  const input=numbers(inverse!.stem);
  const ref=input.slice(-3);
  triangle(ref);
  assert.equal(parseInt(inverse!.answer)*input[1]!,input[0]!*ref.reduce((a,b)=>a+b,0));
  const [sss,area]=GEO_GAP_REMEDIATION_WAVE10_PROTOTYPES.filter(p=>p.cpId==="GEO-CP-005").map(p=>p.generate(seed));
  const lengths=numbers(sss!.stem);
  triangle(lengths.slice(0,3));
  triangle(lengths.slice(3));
  for(let i=1;i<=2;i++) assert.equal(lengths[i]!*lengths[3]!,lengths[i+3]!*lengths[0]!);
  const [x,y]=numbers(area!.answer) as [number,number];
  const [m,n]=numbers(area!.stem) as [number,number];
  assert.equal(x*x*n,y*y*m);
}
for(const def of CP005_EXTENSION_QLS){
  const seen=new Set<string>();
  for(let i=0;i<500;i++){
    const seed="cp005-"+i;
    const q=generateCp005Extension(def.qlId,seed,"en");
    const [a,b,c]=numbers(q.stem) as [number,number,number];
    const answer=parseInt(q.answer);
    if(q.kind==="perimeters-area"){
      assert.ok(answer<c/2);
      assert.equal(answer*b*b,(c-answer)*a*a);
    }else if(q.kind==="altitude-area"){
      assert.equal(answer*a*a,c*b*b);
    }else{
      assert.ok(a<b && answer<c);
      assert.equal(answer*b,c*(b-a));
    }
    assert.equal(q.options[q.correctIndex],q.answer);
    assert.equal(new Set(q.options).size,4);
    seen.add(q.reviewId+":"+q.correctIndex);
    for(const lang of ["hi","pa"] as const){
      const t=generateCp005Extension(def.qlId,seed,lang);
      for(const key of ["stem","explanation"] as const){
        assert.match(t[key],lang==="hi"?/[\u0900-\u097f]/:/[\u0a00-\u0a7f]/);
        assert.deepEqual(numbers(t[key]),numbers(q[key]));
      }
      assert.deepEqual(t.options,q.options);
      assert.equal(t.correctIndex,q.correctIndex);
    }
  }
  assert.equal(seen.size,24);
}
console.log("CP005 passed 7 original templates and 18 additional cases in three languages");
