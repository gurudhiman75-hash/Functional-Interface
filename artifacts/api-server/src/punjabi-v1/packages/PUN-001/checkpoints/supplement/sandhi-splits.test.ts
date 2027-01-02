import assert from "node:assert/strict";
import {test} from "node:test";
import {data} from "./cp021-data";
import {cp021} from "./cp021";
import {modifierSets} from "../CP005/application";
import {wrongSandhiSplits} from "./sandhi-splits";

test("sandhi options split the word being asked",()=>{
  for(const [word,split,,rule] of data.filter(d=>d[3]!=="pair"&&d[3]!=="relation")){
    const wrong=wrongSandhiSplits(word);
    assert.equal(new Set([split.normalize("NFC"),...wrong]).size,4,word);
    for(const w of wrong)assert.equal(w[0],word.normalize("NFC")[0],word+rule);
  }
  const row=cp021[3]!.rows.find(r=>r.stem.includes("‘ਮਹੇਸ਼’"))!;
  assert(row.choices.every(c=>c.startsWith("ਮਹ")));
});
test("adjective options are built on the noun being asked",()=>{
  const rows=modifierSets.find(s=>s.familyId==="F12")!.rows;
  assert.equal(rows.length,52);
  for(const [,stem,answer,...wrong] of rows){
    const noun=stem.match(/‘([^’]+)’/u)![1]!;
    assert.equal(new Set([answer,...wrong.slice(0,3)]).size,4,stem);
    for(const w of wrong.slice(0,3))assert.equal(w[0],noun[0],stem);
  }
});
