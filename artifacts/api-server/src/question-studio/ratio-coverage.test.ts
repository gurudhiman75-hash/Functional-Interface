import assert from "node:assert/strict";
import test from "node:test";
import {ratioDeck,ratioWindow} from "./ratio-coverage";

const key = (s: typeof ratioDeck[number]) => s.coverageId;
test("Ratio inventory keeps overlapping labels and excludes historical Partnership",()=>{
  assert.deepEqual(["RAP-001","RAP-002","RAP-003","RAP-004"].map(id=>ratioDeck.filter(s=>s.packageId===id).length),[67,102,206,18]);
  assert.equal(new Set(ratioDeck.map(key)).size,393);
  assert.equal(new Set(ratioDeck.map(s=>s.qlId)).size,366);
  assert.equal(ratioDeck.filter(s=>s.packageId==="RAP-004").length,18);
  assert.ok(ratioDeck.filter(s=>s.packageId==="RAP-004").every(s=>s.qlId.startsWith("RAP4-QL-")));
  assert.equal(new Set(ratioWindow(0,27).slots.map(s=>s.cpId)).size,27);
  assert.ok(!ratioDeck.some(s=>s.cpId==="RAP-CP-013"));
});

test("each batch remains distinct across rollover and can be restored after package dispatch",()=>{
  for(let start=0;start<393;start++) for(let count=1;count<=50;count++){
    const {slots}=ratioWindow(start,count);
    const restored=new Map([...slots].reverse().map(slot=>[key(slot),slot]));
    assert.equal(restored.size,count);
    assert.ok(slots.every(slot=>restored.get(key(slot))===slot));
  }
  assert.equal(ratioWindow(375,18).progress.covered,393);
  assert.deepEqual(ratioWindow(375,25).progress,{start:375,end:400,total:393,covered:7,cycle:2});
  assert.throws(()=>ratioWindow(0,51));
  assert.throws(()=>ratioWindow(-1,25));
});
