import assert from "node:assert/strict";
import { GEO_CP_003_PHASE1_PROTOTYPES } from "../GEO-001/GEO-CP-003/prototypes";
import { CP003_EXTENSION_QLS, generateCp003Extension } from "../GEO-001/GEO-CP-003/exam-pattern-review";
import { GEO_GAP_REMEDIATION_WAVE9_PROTOTYPES } from "../source-remediation/wave9-prototypes";
import { GEO_GAP_REMEDIATION_WAVE13_PROTOTYPES } from "../source-remediation/wave13-prototypes";

const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);
const lengths = (a:number,b:number) => Array.from({length:a+b+1},(_,i)=>i)
  .filter(x => a+x>b && b+x>a && a+b>x);
const prototypes = [...GEO_CP_003_PHASE1_PROTOTYPES, ...GEO_GAP_REMEDIATION_WAVE9_PROTOTYPES,
  ...GEO_GAP_REMEDIATION_WAVE13_PROTOTYPES].filter(p=>p.cpId==="GEO-CP-003");
assert.equal(prototypes.length,7);
for (const p of prototypes) {
  const seen = new Set<string>();
  for (let i=0; i<100; i++) {
    const q=p.generate("triangle-"+i);
    seen.add(q.stem);
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.options[q.correctIndex],q.answer);
    const [a,b] = numbers(q.stem) as [number,number];
    if ("diagramModel" in q && q.diagramModel) {
      for (const option of q.options) assert.ok(/^\d+°$/.test(option) && parseInt(option)>0 && parseInt(option)<180);
      const model = q.diagramModel;
      const point=(id:string)=>model.points.find(pt=>pt.id===id)!;
      for (const mark of model.angleMarks) {
        const u=point(mark.firstPointId), o=point(mark.vertexPointId), v=point(mark.secondPointId);
        const delta=Math.atan2(u.y-o.y,u.x-o.x)-Math.atan2(v.y-o.y,v.x-o.x);
        const expected=parseInt(mark.label==="x" ? q.answer : mark.label!);
        assert.ok(Math.abs(Math.acos(Math.cos(delta))*180/Math.PI-expected)<1e-7);
      }
      assert.equal(parseInt(q.answer), q.stem.includes("AB = AC") ? (180-a)/2 :
        q.stem.includes("∠CBD") ? a+b : 180-a-b);
    } else if (q.solveMode==="countIntegerThirdSides") {
      assert.equal(Number(q.answer),lengths(a,b).length);
    } else if (q.solveMode==="identifyTriangleInequalityClaim") {
      assert.equal(q.answer,"The sum of any two sides is greater than the third side.");
    } else if (q.solveMode==="compareOppositeSidesFromAngleOrder") {
      const opposite:Record<string,string>={A:"BC",B:"AC",C:"AB"};
      const angles=[...q.stem.matchAll(/∠([ABC])/g)].map(m=>opposite[m[1]!]);
      assert.equal(q.answer,angles.join(" > "));
    } else {
      const valid=lengths(a,b);
      assert.equal(q.answer,`${valid[0]!-1} < x < ${valid.at(-1)!+1}`);
    }
  }
  assert.equal(seen.size,p.temporaryPrototypeId.includes("GAP") ? 3 : 5);
}
for(const def of CP003_EXTENSION_QLS){
  const seen = new Set<string>();
  for(let i=0;i<500;i++){
    const seed = "cp003-"+i;
    const q = generateCp003Extension(def.qlId,seed,"en");
    const [a,b,c] = numbers(q.stem) as [number,number,number];
    const result=parseInt(q.answer);
    if(q.kind==="triangle-ratio"){
      assert.equal(result*(a+b+c),180*Math.max(a,b,c));
    }else if(q.kind==="exterior-ratio"){
      assert.equal((a-result)*c,result*b);
      assert.ok(a<180 && result<a);
    }else{
      assert.equal(result,Math.max(...lengths(a,b).map(x=>a+b+x)));
    }
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.options[q.correctIndex],q.answer);
    seen.add(q.reviewId+":"+q.correctIndex);
    for(const language of ["hi","pa"] as const){
      const t=generateCp003Extension(def.qlId,seed,language);
      for(const key of ["stem","explanation"] as const){
        assert.deepEqual(numbers(t[key]),numbers(q[key]));
        assert.match(t[key],language==="hi"?/[\u0900-\u097f]/:/[\u0a00-\u0a7f]/);
      }
      assert.deepEqual(t.options,q.options);
      assert.equal(t.correctIndex,q.correctIndex);
    }
  }
  assert.equal(seen.size,24);
}
console.log("CP003 passed all seven original patterns and 18 additional cases in three languages");
