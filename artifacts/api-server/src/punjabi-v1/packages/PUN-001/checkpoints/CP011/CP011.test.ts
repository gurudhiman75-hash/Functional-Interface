import { situations } from "./situations";
import assert from "node:assert/strict";
import { CP011_AUTHORITIES } from "./CP011-authorities";
import { CP011_FAMILIES,getCP011BreadthReport } from "./engine";
const banned=/(ਟਕਸਾਲੀ|ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਬਾਕੀ ਤਿੰਨ|ਬਾਕੀ ਵਿਕਲਪ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ)/u;
assert.equal(CP011_AUTHORITIES.length,204);
assert.equal(CP011_FAMILIES.length,8);
const ids=new Set<string>(),idioms=new Set<string>(),meanings=new Set<string>();
for(const a of CP011_AUTHORITIES){
 assert(!ids.has(a.id));ids.add(a.id);
 assert(!idioms.has(a.idiomPa),a.id+": duplicate idiom");idioms.add(a.idiomPa);
 assert(!meanings.has(a.meaningPa),a.id+": duplicate governed meaning");meanings.add(a.meaningPa);
 assert(a.donorIds.length>=1,a.id+": donor provenance required");
 assert.equal(a.sourceStatus,"REVIEW_PENDING");
 assert(/_{3,}/.test(a.contextSentence),a.id+": authored context blank required");
 assert.notEqual(a.literalTrapPa,a.meaningPa,a.id+": literal trap cannot equal meaning");
 for(const v of [a.idiomPa,a.meaningPa,a.contextSentence,a.literalTrapPa,a.explanationPa]){
  assert.equal(v,v.normalize("NFC"),a.id+": NFC required");
  assert(!/[A-Za-z]/.test(v),a.id+": English leakage");
  assert(!banned.test(v),a.id+": editorial clutter");
 }
}
for(const removed of ["ਖ਼ੂਨ ਖ਼ੌਲਣਾ","ਗਲ਼ ਪੈਣਾ","ਗਲ਼ ਪਿਆ ਢੋਲ ਵਜਾਉਣਾ","ਅਸਮਾਨ ਸਿਰ 'ਤੇ ਚੁੱਕਣਾ","ਅੰਗੂਠਾ ਵਿਖਾਉਣਾ","ਧੂੜ ਚੱਟਣਾ","ਦੰਦ ਪੀਸਣਾ"])assert(!idioms.has(removed),removed+": duplicate spelling variant leaked");
// Near meanings must never meet as right and wrong options.
const byId=new Map(CP011_AUTHORITIES.map(a=>[a.id,a]));
for(const a of CP011_AUTHORITIES)for(const id of a.nearIds??[])assert(byId.has(id)&&id!==a.id,a.id+": unknown near id "+id);
assert.deepEqual(Object.keys(situations).sort(),[...ids].sort());
assert.equal(new Set(Object.values(situations)).size,204);
assert.match(byId.get("IDM-R088")!.meaningPa,/ਗੁਜ਼ਾਰਾ/u);
assert.equal(byId.get("IDM-R105")!.meaningPa,"ਅਣਹੋਣਾ ਕੰਮ ਕਰ ਵਿਖਾਉਣਾ");
// Old donor readings remain in the ledger only. No prompt or distractor can use them.
for (const id of [48,64,97,101,118,128,149,157,167,169]) {
 assert(!ids.has("IDM-R"+String(id).padStart(3,"0")));
}
for(let i=205;i<=214;i++)assert(ids.has("IDM-R"+i));
const byIdiom=new Map(CP011_AUTHORITIES.map(a=>[a.idiomPa,a]));
const byMeaning=new Map(CP011_AUTHORITIES.map(a=>[a.meaningPa,a]));
const synonyms = [
 [1,12,168],[16,65,113,166,178],[17,39,92],[19,88],[21,22],[49,83],
 [55,72,140,143,170],[62,202],[89,103],[145,146],[158,159],[23,213],[80,117,182],[126,199,210],[148,25],[133,211],[205,53,78,137],[206,119,162],[71,123,212],[69,209],[214,184]
].map(group=>new Set(group.map(n=>"IDM-R"+String(n).padStart(3,"0"))));
function assertContrast(a:string,b:string){
 assert.notEqual(a,b);
 assert(!byId.get(a)?.nearIds?.includes(b)&&!byId.get(b)?.nearIds?.includes(a));
 assert(!synonyms.some(s=>s.has(a)&&s.has(b)),a+" overlaps "+b);
}
const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
const distribution=[0,0,0,0];
const breadth=getCP011BreadthReport();
assert.equal(breadth.totalAtomicAuthorities,204);
assert.equal(breadth.safeOrderedPairs,40438);
assert.equal(breadth.totalSemanticCapacity,243648);
const expected:Record<string,number>={F01:204,F02:204,F03:204,F04:204,F05:204,F06:40438,F07:40438,F08:161752};
const global=new Set<string>(),outcomes=new Set<string>();
for(const family of CP011_FAMILIES){
 assert.equal(family.semanticCapacity,expected[family.familyId]);
 const local=new Set<string>(),first=new Set<string>(),second=new Set<string>();
 for(const difficulty of family.targetDifficulties)for(let seed=1;seed<=family.semanticCapacity;seed++){
  const q=family.generate(seed,difficulty);
  assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4,q.id+": duplicate options");
  assert(q.correctIndex>=0&&q.correctIndex<4);assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");assert.equal(q.metadata.subtype,family.subtype);
  assert(!/[A-Za-z]/.test(q.stem+" "+q.explanation),q.id+": English leak");assert(!banned.test(q.stem+" "+q.explanation),q.id+": clutter");
  assert(!local.has(q.metadata.fingerprint),q.id+": local duplicate");local.add(q.metadata.fingerprint);
  assert(!global.has(q.metadata.fingerprint),q.id+": global duplicate");global.add(q.metadata.fingerprint);
  if(["F01","F02","F03","F04"].includes(family.familyId)){
   const target=byId.get(q.metadata.authorityIds[0]!)!;
   for(const other of CP011_AUTHORITIES)if(target.nearIds?.includes(other.id)||other.nearIds?.includes(target.id))
    assert(!q.options.includes(other.idiomPa)&&!q.options.includes(other.meaningPa),`${q.id}: ${other.id} is also a right answer`);
  }
  const answer=q.options[q.correctIndex]!;
  const [left,right]=q.metadata.authorityIds;
  const primary=byId.get(left!)!;
  if(["F01","F02","F03","F04"].includes(family.familyId)){
   assert.equal(answer,["F01","F04"].includes(family.familyId)?primary.meaningPa:primary.idiomPa);
   for(const id of q.metadata.authorityIds.slice(1))assertContrast(left!,id);
   if(family.familyId==="F03"){
    assert(q.stem.includes(situations[left!]!));
    assert(!q.stem.includes("_")&&!q.stem.includes(answer),q.id);
   }else assert(q.explanation.includes(situations[left!]!));
  }else if(["F05","F06"].includes(family.familyId)){
   for(const option of q.options){
    const [idiom,meaning]=option.split(" — ");
    const a=byIdiom.get(idiom!)!,b=byMeaning.get(meaning!)!;
    assert.equal(a===b,(option===answer)===(family.familyId==="F05"));
    if(a!==b)assertContrast(a.id,b.id);
   }
  }else if(family.familyId==="F07"){
   const secondary=byId.get(right!)!;
   assertContrast(left!,right!);
   assert.equal(answer,primary.idiomPa+" — "+secondary.idiomPa);
   for(const opt of q.options){
    const [x,y]=opt.split(" — ");
    if(x!==primary.idiomPa)assertContrast(left!,byIdiom.get(x!)!.id);
    if(y!==secondary.idiomPa)assertContrast(right!,byIdiom.get(y!)!.id);
   }
  }else{
   const [,i1,,m1,,i2,,m2]=q.stem.split(/[‘’]/);
   assert.notEqual(m1,m2,q.id);
   const a=byIdiom.get(i1!)!,b=byIdiom.get(i2!)!;
   assertContrast(a.id,b.id);
   const score=(a.meaningPa===m1?0:2)+(b.meaningPa===m2?0:1);
   if(a.meaningPa!==m1)assertContrast(a.id,byMeaning.get(m1!)!.id);
   if(b.meaningPa!==m2)assertContrast(b.id,byMeaning.get(m2!)!.id);
   assert.equal(answer,verdicts[score]);
   distribution[score]!++;
  }
  if(seed===1||seed===family.semanticCapacity)assert.deepEqual(family.generate(seed,difficulty),q);
  first.add(q.metadata.authorityIds[0]!);if(q.metadata.authorityIds[1])second.add(q.metadata.authorityIds[1]!);
  if(family.familyId==="F08")outcomes.add(q.options[q.correctIndex]!);
 }
 assert.equal(local.size,family.semanticCapacity,family.familyId+": capacity mismatch");
 assert.equal(first.size,204,family.familyId+": primary authority coverage required");
 if(["F06","F07","F08"].includes(family.familyId))assert.equal(second.size,204,family.familyId+": second-position coverage required");
}
assert.equal(global.size,243648);
assert.equal(outcomes.size,4);
console.log("CP011 retrofit exhaustive semantic gates passed: "+global.size+" governed questions");
console.log(JSON.stringify({...breadth,f08TruthOutcomes:[...outcomes]},null,2));
assert.deepEqual(distribution,[40438,40438,40438,40438]);
