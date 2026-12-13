import assert from "node:assert/strict";
import { REMAINING_EXTENSION_QLS, generateRemainingExtension } from "../remaining-exam-patterns";
import { GEO_EXECUTABLE_TEMPORARY_PROTOTYPES_V1 } from "../permanent-review/geometry-permanent-english-runtime-v1";

const numbers = (text:string) => (text.match(/\d+/g) ?? []).map(Number);
assert.equal(new Set(REMAINING_EXTENSION_QLS.map(d => d.cpId)).size,9);
for (const def of REMAINING_EXTENSION_QLS) {
  const stems = new Set<string>(), positions = new Set<number>();
  for (let i=0; i<240; i++) {
    const seed = "geometry-review-" + i;
    const en = generateRemainingExtension(def.qlId,seed,"en");
    const [x,y,z] = numbers(en.stem) as [number,number,number];
    const answer = parseFloat(en.answer);
    stems.add(en.stem);
    positions.add(en.correctIndex);
    assert.equal(en.options[en.correctIndex],en.answer);
    assert.equal(new Set(en.options).size,4);
    assert.ok(en.explanation.includes(en.answer));
    for (const lang of ["hi","pa"] as const) {
      const q = generateRemainingExtension(def.qlId,seed,lang);
      assert.match(q.stem,lang === "hi" ? /[\u0900-\u097f]/ : /[\u0a00-\u0a7f]/);
      assert.notEqual(q.explanation,en.explanation);
      assert.deepEqual(numbers(q.stem),numbers(en.stem));
      assert.deepEqual(numbers(q.explanation),numbers(en.explanation));
      assert.deepEqual(q.options,en.options);
      assert.equal(q.correctIndex,en.correctIndex);
    }
    switch (def.code) {
      case "CP006": assert.equal(2*answer/3-answer/3,x); break;
      case "CP007": assert.equal((2*answer)**2,y*y+z*z); break;
      case "CP008": assert.equal((answer/4)**2,(x*x+y*y)/4); break;
      case "CP009": {
        const n = 360/x;
        assert.equal(answer+n,n*(n-1)/2);
        break;
      }
      case "CP010": assert.equal(answer**2+(y/2)**2,x*x); break;
      case "CP011": assert.equal((180-answer)*y,answer*x); break;
      case "CP012": assert.equal(answer**2+y*y,x*x); break;
      case "CP013": assert.equal(y*(answer+y),x*x); break;
      case "CP014": assert.equal(2*answer,y+z-Math.hypot(y,z)); break;
    }
  }
  assert.equal(stems.size,6);
  assert.equal(positions.size,4);
}

const prototypes = GEO_EXECUTABLE_TEMPORARY_PROTOTYPES_V1.filter(p => Number(p.cpId.slice(-3))>=6);
assert.equal(prototypes.length,55);
for (const prototype of prototypes) {
  for (let i=0;i<24;i++) {
    const q = prototype.generate("review-"+i);
    assert.ok(q.validation.ok,prototype.temporaryPrototypeId);
    assert.equal(new Set(q.options).size,4);
    assert.ok(q.options.includes(q.answer));
    if (prototype.cpId === "GEO-CP-009" && /^\d+$/.test(q.answer))
      for (const opt of q.options) assert.match(opt,/^[1-9]\d*$/);
    if (prototype.temporaryPrototypeId === "GEO-TMP-CP006-CENTROID-2TO1-V1") {
      const point = (id:string) => q.diagramModel!.points.find(p=>p.id===id)!;
      const a=point("A"), g=point("G"), m=point("M");
      assert.ok(Math.abs(3*g.x-a.x-2*m.x)<1e-6 && Math.abs(3*g.y-a.y-2*m.y)<1e-6);
    }
  }
}
console.log("CP006–014 passed for 55 prototypes and 54 new cases in three languages.");
