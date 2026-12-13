import assert from "node:assert/strict";
import { GEO_CP_002_PHASE1_PROTOTYPES } from "../GEO-001/GEO-CP-002/prototypes";
import { GEO_GAP_REMEDIATION_WAVE9_PROTOTYPES } from "../source-remediation/wave9-prototypes";
import { CP002_EXTENSION_QLS, generateCp002Extension } from "../GEO-001/GEO-CP-002/exam-pattern-review";

const numbers = (s: string) => (s.match(/\d+/g) ?? []).map(Number);
for (const prototype of [...GEO_CP_002_PHASE1_PROTOTYPES, ...GEO_GAP_REMEDIATION_WAVE9_PROTOTYPES.filter(p => p.cpId === "GEO-CP-002")]) {
  const seen = new Set<number>();
  for (let i = 0; i < 100; i++) {
    const q = prototype.generate("cp002-" + i);
    const given = numbers(q.stem)[0]!;
    seen.add(given);
    const diagram = q.diagramModel!;
    const point = (id: string) => diagram.points.find(p => p.id === id)!;
    const e = point("E"), f = point("F");
    for (const p of [point("P"),point("Q")]) {
      assert.ok(Math.abs((p.x-e.x)*(f.y-e.y)-(p.y-e.y)*(f.x-e.x)) < 1e-7);
    }
    const answer = q.solveMode === "findCoInteriorSupplement" ? 180-given : given;
    assert.equal(q.options[q.correctIndex], answer+"°");
    assert.equal(new Set(q.options).size,4);
    for (const option of q.options) assert.ok(/^\d+°$/.test(option) && parseInt(option)>0 && parseInt(option)<180);
    for (const mark of diagram.angleMarks) {
      const a=point(mark.firstPointId), b=point(mark.vertexPointId), c=point(mark.secondPointId);
      const delta=Math.atan2(a.y-b.y,a.x-b.x)-Math.atan2(c.y-b.y,c.x-b.x);
      assert.ok(Math.abs(Math.acos(Math.cos(delta))*180/Math.PI-(mark.label==="x"?answer:given))<1e-7);
    }
  }
  assert.equal(seen.size, prototype.solveMode === "findAlternateInteriorAngle" ? 3 : 5);
}
for (const def of CP002_EXTENSION_QLS) {
  const seen = new Set<string>();
  for (let i=0; i<500; i++) {
    const seed = "cp002-review-"+i;
    const q = generateCp002Extension(def.qlId,seed,"en");
    const [a,b,m,k] = numbers(q.stem) as [number,number,number,number];
    const result = parseInt(q.answer);
    let errors: number[];
    if (q.kind === "interior-ratio") {
      errors = [b*180/(a+b), 180/(a+b), 90];
      assert.equal(result*b,(180-result)*a);
      assert.ok(result<90);
    } else if (q.kind === "interior-difference") {
      assert.equal(result-(180-result),a);
      errors = [(180-a)/2,90+a,90];
    } else {
      const x = q.kind === "corresponding-algebra" ? result : (result-b)/a;
      assert.equal(a*x+b,m*x-k);
      errors = q.kind === "corresponding-algebra"
        ? [(b-k)/(m-a), b+k, m*x-k]
        : [x, 180-(m*x-k), a*x];
      assert.ok(Number.isInteger(x) && x>0 && a*x+b<180);
    }
    const unit = q.kind === "corresponding-algebra" ? "" : "°";
    assert.deepEqual(new Set(q.options.filter(o => o !== q.answer)),new Set(errors.map(n => n+unit)));
    seen.add(q.reviewId+":"+q.correctIndex);
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.options[q.correctIndex],q.answer);
    for (const language of ["hi","pa"] as const) {
      const t = generateCp002Extension(def.qlId,seed,language);
      assert.deepEqual(numbers(t.stem),numbers(q.stem));
      assert.deepEqual(numbers(t.explanation),numbers(q.explanation));
      assert.match(t.explanation,language==="hi"?/[\u0900-\u097f]/:/[\u0a00-\u0a7f]/);
      assert.deepEqual(t.options,q.options);
      assert.equal(t.correctIndex,q.correctIndex);
      assert.match(t.stem,language==="hi"?/[\u0900-\u097f]/:/[\u0a00-\u0a7f]/);
    }
  }
  assert.equal(seen.size,24);
}
console.log("CP002 diagrams and 24 new cases in all four option positions passed");
