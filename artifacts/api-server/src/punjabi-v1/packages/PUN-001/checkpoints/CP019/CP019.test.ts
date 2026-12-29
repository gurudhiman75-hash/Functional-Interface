import { usage } from "./usage";
import { distinctions } from "./distinctions";
import assert from "node:assert/strict";
import { CP019_CAPACITY, CP019_FAMILIES, passages } from "./index";
import { contrasts, readings, words } from "./words";
import { checkEveryQuestion } from "../exhaustive-check";
import { CP002_ACTIVE_AUTHORITIES } from "../CP002/CP002-authority-pool";
import { grammar } from "../supplement/examples";

const all=checkEveryQuestion("CP019",CP019_FAMILIES);
assert.equal(CP019_CAPACITY,1580);
assert.equal(all.length,CP019_CAPACITY);
assert.deepEqual([0,1,2,3].map(k=>all.filter(q=>q.correctIndex===k).length),[395,395,395,395]);
const norm=(s:string)=>s.normalize("NFC");
const targets=[...words,...readings,...distinctions].map(row=>norm(row[0]));
assert.equal(targets.length,1000);
assert.equal(new Set(targets).size,1000);
const glossary=new Map<string,string>(distinctions.map(([w,g])=>[norm(w),norm(g)] as const));
const clean=(s:string)=>norm(s).replace(/[^\p{L}\p{M}\p{N}]+/gu," ").trim();
assert.equal(new Set(all.map(q=>clean(q.stem))).size,all.length);
assert.equal(new Set(words.map(w=>norm(w[0]))).size,96);
assert.equal(new Set(words.flatMap(w=>w.slice(2).map(clean))).size,288);
assert.equal(contrasts.length,48);
for(const [i,w] of words.entries()){
  assert(contrasts[Math.floor(i/2)]!.includes("‘"+w[0]+"’"),w[0]);
  for(const s of w.slice(2))assert.equal(s.split("___").length,2,s);
}
assert.equal(usage.length,64);
const usageKey=new Map<string,string>(usage.map(([w,s])=>[norm(s),norm(w)] as const));
assert.equal(usageKey.size,64);
assert.equal(new Set(usageKey.values()).size,64);
for(const [s,w] of usageKey){
  assert(glossary.has(w));
  assert.equal(s.split("___").length,2);
}
const cue=new Map(words.map(w=>[norm(w[1]),norm(w[0])]));
const contexts=new Map(words.flatMap(w=>w.slice(2).map(s=>[norm(s),norm(w[0])] as const)));
const senses=new Map(readings.flatMap(([,a,b,x,y])=>[[norm(a),norm(x)],[norm(b),norm(y)]] as const));
const completed=new Map(words.flatMap(w=>w.slice(2).map(s=>[norm(s.replace("___",w[0])),norm(w[1])] as const)));
const verdicts=["ਦੋਵੇਂ ਵਾਕ","ਕੇਵਲ ਪਹਿਲਾ ਵਾਕ","ਕੇਵਲ ਦੂਜਾ ਵਾਕ","ਕੋਈ ਵੀ ਵਾਕ ਨਹੀਂ"];
const totals=[0,0,0,0];
for(const f of CP019_FAMILIES){
  const tested=new Set<string>();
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
    if(["F03","F05","F09","F11","F12","F15"].includes(f.familyId)){
      const key=ids.filter(v=>v.includes("CONFUSABLES")||v.includes("-LEX-")).slice().sort().join("|");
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
      case "F13":case "F14":{
        const options=q.options.map(o=>o.split(" / "));
        const askWords=q.stem.endsWith("ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।");
        assert.equal(askWords,f.familyId==="F13");
        const valid=options.filter(parts=>parts.every((part,k)=>askWords
          ? glossary.get(part)===lines[k] : glossary.get(lines[k]!)===part));
        assert.equal(valid.length,1,q.stem);
        for(const w of askWords ? valid[0]! : lines) tested.add(w);
        expected=valid[0]!.join(" / ");
        assert.equal(new Set(ids).size,4);
        for(const k of [0,1])assert.equal(options.filter(o=>o[k]===valid[0]![k]).length,2);
        break;
      }
      case "F15":{
        expected=lines.map(s=>usageKey.get(s)).join(" / ");
        assert.equal(new Set(ids).size,4);
        for(const s of lines)tested.add(s);
        break;
      }
      default: assert.fail(f.familyId);
    }
    assert.equal(answer,expected,q.stem);
    if(f.familyId==="F01"||f.familyId==="F02"){
      assert(q.options.includes(norm(words[i^1]![0])));
      assert.equal(ids[0],"PUN-001-CP019-CONFUSABLES-A"+String(i===7?93:i<20?i+1:i+13+(i>=80?1:0)).padStart(3,"0"));
    }
    if(f.familyId==="F04")assert.equal(ids[0],"PUN-001-CP019-CONFUSABLES-A0"+String(21+i));
    if(["F03","F04","F05","F09","F11","F12","F15"].includes(f.familyId)){
      for(const [j,part] of answer.split(" / ").entries()){
        assert.equal(q.options.filter(o=>o.split(" / ")[j]===part).length,2,q.stem);
      }
    }
  }
  if(["F13","F14"].includes(f.familyId))assert.deepEqual(tested,new Set(glossary.keys()));
  if(f.familyId==="F15")assert.deepEqual(tested,new Set(usageKey.keys()));
  assert(Math.max(...positions)-Math.min(...positions)<=1);
}
assert.deepEqual(totals,[12,12,12,12]);
console.log("CP019 passed",all.length);

// A correctly spelled term in a meaning task must never be marked incorrect in CP002.
const targetSet=new Set(targets);
for (const entry of CP002_ACTIVE_AUTHORITIES) {
  for (const spelling of entry.incorrect)
    assert(!targetSet.has(norm(spelling)),entry.id+" rejects "+spelling);
}
const cp23=new Set(grammar.MULTIPLE_MEANINGS!.map(row=>norm(row[0])));
for(const [term] of distinctions) assert(!cp23.has(norm(term)),term);
