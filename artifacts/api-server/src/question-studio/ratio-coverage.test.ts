import assert from "node:assert/strict";
import test from "node:test";
import {ratioDeck,ratioWindow,ratioDrawSeed} from "./ratio-coverage";

const key = (s: typeof ratioDeck[number]) => s.coverageId;
test("Ratio inventory keeps overlapping labels and excludes historical Partnership",()=>{
  assert.deepEqual(["RAP-001","RAP-002","RAP-003","RAP-004"].map(id=>ratioDeck.filter(s=>s.packageId===id).length),[67,102,206,26]);
  assert.equal(new Set(ratioDeck.map(key)).size,401);
  assert.equal(new Set(ratioDeck.map(s=>s.qlId)).size,374);
  assert.equal(ratioDeck.filter(s=>s.packageId==="RAP-004").length,26);
  assert.ok(ratioDeck.filter(s=>s.packageId==="RAP-004").every(s=>s.qlId.startsWith("RAP4-QL-")));
  assert.equal(new Set(ratioWindow(0,27).slots.map(s=>s.cpId)).size,27);
  assert.deepEqual(ratioDeck.slice(393,396).map(s=>s.qlId),["RAP4-QL-020","RAP4-QL-019","RAP4-QL-021"]);
  assert.ok(!ratioDeck.some(s=>s.cpId==="RAP-CP-013"));
});

test("each batch remains distinct across rollover and can be restored after package dispatch",()=>{
  for(let start=0;start<401;start++) for(let count=1;count<=50;count++){
    const {slots}=ratioWindow(start,count);
    const restored=new Map([...slots].reverse().map(slot=>[key(slot),slot]));
    assert.equal(restored.size,count);
    assert.ok(slots.every(slot=>restored.get(key(slot))===slot));
  }
  assert.equal(ratioWindow(380,21).progress.covered,401);
  assert.deepEqual(ratioWindow(380,25).progress,{start:380,end:405,total:401,covered:4,cycle:2});
  assert.throws(()=>ratioWindow(0,51));
  assert.throws(()=>ratioWindow(-1,25));
});

test("the seed follows each slot through a partial cycle and replays older batches unchanged", () => {
  const last = ratioDeck.at(-1)!;
  const first = ratioDeck[0]!;
  assert.equal(ratioDrawSeed("old", first), "old:" + first.packageId + ":" + first.qlId);
  const serial = (start:number,slot:typeof first) =>
    Number(ratioDrawSeed("fresh:rap-v4:cursor-" + start,slot).split(":").at(-1));
  assert.equal(serial(400,last),serial(0,last));
  assert.equal(serial(400,first),serial(401,first));
  assert.equal(serial(400,first),(serial(0,first)+1)%12);
  for (const slot of ratioDeck) {
    assert.equal(new Set(Array.from({length:12},(_,i)=>serial(i*401,slot))).size,12);
  }
});
