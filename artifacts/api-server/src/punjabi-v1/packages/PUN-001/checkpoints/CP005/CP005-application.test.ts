import test from "node:test";
import assert from "node:assert/strict";
import { CP005_ADJECTIVES as adj, CP005_ADVERBS as adv, CP005_FAMILIES, getCP005BreadthReport } from "./index";
import { addedFamilies, extraLimits } from "../expansion";

const rows = [...adj,...adv];
const bank = new Map(rows.map(r=>[r.id,r] as const));
const limits = getCP005BreadthReport().capacities;
const clean = (s:string)=>s.normalize().replace(/[।,?!]/gu," ");
test("unique contexts and complete marked expressions",()=>{
  assert.equal(bank.size,361);
  assert.equal(new Set(rows.map(r=>clean(r.sentence))).size,361);
  for(const r of rows){
    assert((" "+clean(r.sentence)+" ").includes(" "+r.target.normalize()+" "),r.id);
    assert.equal(r.sentence.split(r.target).length,2,r.id);
  }
});
for(const family of [...CP005_FAMILIES,...addedFamilies("CP005")]){
  const id=family.familyId;
  test(id+" answer and full cycle",()=>{
    const n=extraLimits.get(`PUN-001-CP005-${id}`)??limits[id as keyof typeof limits];
    const seen=new Set<string>(),slots=[0,0,0,0];
    const generate=(i:number)=>family.generate(i,family.targetDifficulties[0]!);
    for(let i=1;i<=n;i++){
      const q=generate(i), ans=q.options[q.correctIndex]!;
      assert.equal(new Set(q.options).size,4);
      assert(ans&&q.explanation);
      slots[q.correctIndex]!++;
      assert(!seen.has(q.id),q.id);
      seen.add(q.id);
      if(id>="F09")continue;
      const refs=q.metadata.authorityIds.map(k=>bank.get(k)!);
      const a=refs[0]!,b=refs[1]!;
      if(id==="F06"||id==="F07") refs.forEach((r,j)=>{
        const sentence=r.sentence.replace(r.target,"‘"+r.target+"’").normalize();
        assert.equal(q.stem.split("\n")[j+1],String(j+1)+". "+sentence);
      });
      if(id==="F01"||id==="F04"){
        assert.equal(ans,a.target.normalize());
        for(const o of q.options)assert(clean(a.sentence).includes(o),o);
      }
      if(id==="F02"||id==="F05")assert.equal(ans,a.typePa.normalize());
      if(id==="F03")assert(ans.startsWith(a.typePa.normalize()+" — "));
      if(id==="F06"){
        const x=a.id.startsWith("ADJ"),y=b.id.startsWith("ADJ");
        assert.equal(ans,x===y?(x?"ਦੋਵੇਂ ਵਿਸ਼ੇਸ਼ਣ":"ਦੋਵੇਂ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ"):x?"ਪਹਿਲਾ ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ":"ਪਹਿਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਵਿਸ਼ੇਸ਼ਣ");
      }
      if(id==="F07")assert.equal(ans,[a.typePa,b.typePa].join(" — ").normalize());
      if(id==="F08"){
        const lines=q.stem.split("\n");
        const x=lines[1]!.includes(" "+a.typePa.normalize()+" ਹੈ।");
        const y=lines[3]!.includes(" "+b.typePa.normalize()+" ਹੈ।");
        assert.equal(ans,x?(y?"ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ":"ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ"):y?"ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ":"ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ",q.stem);
      }
    }
    if(n>8)assert(slots.every(x=>x>0));
    assert.deepEqual(generate(1),generate(1));
  });
}

test("CP005 application tasks cover full paradigms and both roles",()=>{
  const extra=addedFamilies("CP005").filter(f=>f.familyId!=="F09");
  assert.equal(extra.length,12);
  for(const family of extra){
    const outcomes=new Set<string>();
    for(let i=1;i<=20;i++){
      const q=family.generate(i,family.targetDifficulties[0]!);
      const a=q.options[q.correctIndex]!;
      outcomes.add(a);
      if(family.familyId==="F11") assert(!q.stem.includes("‘"+a+"’"));
      if(family.familyId==="F17") assert(q.stem.includes("’ "+a),q.stem);
      if(family.familyId==="F21"){
        const w=q.stem.match(/‘([^’]+)’/u)![1]!;
        for(const sentence of q.stem.split("\n").slice(0,2)) assert(sentence.includes(w));
      }
    }
    if(["F16","F19","F21"].includes(family.familyId))assert.equal(outcomes.size,4);
  }
});
