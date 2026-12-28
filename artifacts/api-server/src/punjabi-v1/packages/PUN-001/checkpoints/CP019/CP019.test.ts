import assert from "node:assert/strict";
import { CP019_CAPACITY, CP019_FAMILIES, passages } from "./index";
import { contrasts, readings, words } from "./words";
import { checkEveryQuestion } from "../exhaustive-check";

const all=checkEveryQuestion("CP019",CP019_FAMILIES);
assert.equal(CP019_CAPACITY,560);
assert.equal(all.length,CP019_CAPACITY);
const norm=(s:string)=>s.normalize("NFC");
const clean=(s:string)=>norm(s).replace(/[^\p{L}\p{M}\p{N}]+/gu," ").trim();
assert.equal(new Set(all.map(q=>clean(q.stem))).size,all.length);
assert.equal(new Set(words.map(w=>norm(w[0]))).size,80);
assert.equal(new Set(words.flatMap(w=>w.slice(2).map(clean))).size,240);
assert.equal(contrasts.length,40);
for(const [i,w] of words.entries()){
  assert(contrasts[Math.floor(i/2)]!.includes("‘"+w[0]+"’"),w[0]);
  for(const s of w.slice(2))assert.equal(s.split("___").length,2,s);
}
const cue=new Map(words.map(w=>[norm(w[1]),norm(w[0])]));
const contexts=new Map(words.flatMap(w=>w.slice(2).map(s=>[norm(s),norm(w[0])] as const)));
const senses=new Map(readings.flatMap(([,a,b,x,y])=>[[norm(a),norm(x)],[norm(b),norm(y)]] as const));
const completed=new Map(words.flatMap(w=>w.slice(2).map(s=>[norm(s.replace("___",w[0])),norm(w[1])] as const)));
const verdicts=["ਦੋਵੇਂ ਵਾਕ","ਕੇਵਲ ਪਹਿਲਾ ਵਾਕ","ਕੇਵਲ ਦੂਜਾ ਵਾਕ","ਕੋਈ ਵੀ ਵਾਕ ਨਹੀਂ"];
const totals=[0,0,0,0];
for(const f of CP019_FAMILIES){
  const positions=[0,0,0,0], pairs=new Set<string>();
  const rows=all.filter(q=>q.metadata.familyId===f.familyId);
  for(const [i,q] of rows.entries()){
    const next=f.generate(i+1+rows.length,q.difficulty);
    assert.equal(next.id,q.id);
    assert.deepEqual(next.options,q.options);
    assert.equal(next.metadata.seed,i+1+rows.length);
    assert.equal(next.correctIndex,q.correctIndex);
    positions[q.correctIndex]=positions[q.correctIndex]!+1;
    const answer=q.options[q.correctIndex]!;
    const lines=q.stem.split("\n").slice(0,-1).map(s=>s.replace(/^\d+\. /,""));
    const quoted=q.stem.split("”")[0]!.slice(1);
    const ids=q.metadata.authorityIds;
    assert(!q.explanation.includes("___"));
    assert(q.explanation.length>24);
    if(["F03","F05","F09","F11","F12"].includes(f.familyId)){
      const key=ids.filter(v=>v.includes("CONFUSABLES")).slice().sort().join("|");
      assert(!pairs.has(key),key);pairs.add(key);
    }
    let expected:string|undefined;
    switch(f.familyId){
      case "F01": expected=cue.get(q.stem.slice(1).split("’ ਲਈ")[0]!);break;
      case "F02": expected=contexts.get(quoted);break;
      case "F03": expected=lines.map(s=>cue.get(s)).join(" / ");break;
      case "F04":case "F11": expected=lines.map(s=>senses.get(s)).join(" / ");break;
      case "F05":case "F09": expected=lines.map(s=>contexts.get(s)).join(" / ");break;
      case "F06": expected=completed.get(quoted);break;
      case "F07":{
        const k=(completed.has(lines[0]!)?0:2)+(completed.has(lines[1]!)?0:1);
        totals[k]=totals[k]!+1;expected=verdicts[k];break;
      }
      case "F08":{
        assert.deepEqual([...lines].sort(),[...q.options].sort());
        const wrong=lines.filter(s=>{const [w,m]=s.split(" — ");return cue.get(m!)!==w;});
        assert.equal(wrong.length,1);expected=wrong[0];break;
      }
      case "F10": expected=senses.get(quoted);break;
      case "F12":{
        const passage=passages.find(p=>norm(p[0])===quoted)!;
        assert.equal(quoted.split("___").length,3);
        expected=norm(passage.slice(1).join(" / "));break;
      }
      default: assert.fail(f.familyId);
    }
    assert.equal(answer,expected,q.stem);
    if(f.familyId==="F01"||f.familyId==="F02"){
      assert(q.options.includes(norm(words[i^1]![0])));
      assert.equal(ids[0],"PUN-001-CP019-CONFUSABLES-A"+String(i===7?93:i<20?i+1:i+13).padStart(3,"0"));
    }
    if(f.familyId==="F04")assert.equal(ids[0],"PUN-001-CP019-CONFUSABLES-A0"+String(21+i));
    if(["F03","F04","F05","F09","F11","F12"].includes(f.familyId)){
      for(const [j,part] of answer.split(" / ").entries()){
        assert.equal(q.options.filter(o=>o.split(" / ")[j]===part).length,2,q.stem);
      }
    }
  }
  assert.deepEqual(positions,Array(4).fill(rows.length/4));
}
assert.deepEqual(totals,[10,10,10,10]);
console.log("CP019 passed",all.length);

