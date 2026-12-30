import assert from "node:assert/strict";
import { CP012_AUTHORITIES } from "./CP012-authorities";
import { CP012_FAMILIES,getCP012BreadthReport } from "./engine";

assert.equal(CP012_AUTHORITIES.length,156);
assert.equal(CP012_FAMILIES.length,8);

const ids=new Set<string>(),proverbs=new Set<string>(),firsts=new Set<string>(),seconds=new Set<string>(),meanings=new Set<string>();
for(const a of CP012_AUTHORITIES){
 assert(!ids.has(a.id),`${a.id}: duplicate authority id`);ids.add(a.id);
 assert.equal(a.sourceStatus,"REVIEW_PENDING");
 for(const value of [a.proverbPa,a.firstPartPa,a.secondPartPa,a.meaningPa,a.situationPa,...a.distractors,a.explanationPa]){
  assert.equal(value,value.normalize("NFC"),`${a.id}: NFC required`);
  assert(!/[A-Za-z]/.test(value),`${a.id}: English leakage in learner-facing authority`);
  assert(!/(ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਟਕਸਾਲੀ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ|ਬਾਕੀ ਤਿੰਨ)/u.test(value),`${a.id}: editorial clutter`);
 }
 assert.equal(a.distractors.length,3,`${a.id}: three reviewed distractors required`);
 assert.equal(new Set(a.distractors).size,3,`${a.id}: distractors must be unique`);
 assert(!a.distractors.includes(a.meaningPa as never),`${a.id}: correct meaning leaked into distractors`);
 assert(!proverbs.has(a.proverbPa),`${a.id}: duplicate proverb`);proverbs.add(a.proverbPa);
 assert(!firsts.has(a.firstPartPa),`${a.id}: duplicate first half`);firsts.add(a.firstPartPa);
 assert(!seconds.has(a.secondPartPa),`${a.id}: duplicate second half`);seconds.add(a.secondPartPa);
 assert(!meanings.has(a.meaningPa),`${a.id}: duplicate meaning`);meanings.add(a.meaningPa);
 assert(a.proverbPa.includes(a.firstPartPa)&&a.proverbPa.includes(a.secondPartPa),`${a.id}: halves must belong to proverb`);
}
assert.equal(ids.size,156);
assert.equal(proverbs.size,156);
assert.equal(firsts.size,156);
assert.equal(seconds.size,156);
assert.equal(meanings.size,156);

// Near meanings must never meet as right and wrong options.
const byId=new Map(CP012_AUTHORITIES.map(a=>[a.id,a]));
for(const a of CP012_AUTHORITIES)for(const id of a.nearIds??[])assert(byId.has(id)&&id!==a.id,a.id+": unknown near id "+id);
const breadth=getCP012BreadthReport();
assert.equal(breadth.totalAtomicAuthorities,156);
assert.equal(breadth.totalSemanticCapacity,7176);

const byProverb=new Map(CP012_AUTHORITIES.map(a=>[a.proverbPa,a]));
const byMeaning=new Map(CP012_AUTHORITIES.map(a=>[a.meaningPa,a]));
for(const a of CP012_AUTHORITIES){
 assert.equal(a.proverbPa.replaceAll(",",""),(a.firstPartPa+" "+a.secondPartPa).replaceAll(",",""));
 assert(/[।?]$/u.test(a.situationPa),a.id);
 for(const value of a.distractors){
  const b=byMeaning.get(value)!;
  assert(b&&!a.nearIds?.includes(b.id)&&!b.nearIds?.includes(a.id),a.id);
 }
}
const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
const distribution=[0,0,0,0];
const global=new Set<string>();
const f08Verdicts=new Set<string>();
for(const family of CP012_FAMILIES){
 const second=new Set<string>();
 const local=new Set<string>();
 const targetAuthorityCoverage=new Set<string>();
 for(const difficulty of family.targetDifficulties){
  for(let seed=1;seed<=family.semanticCapacity;seed++){
   const q=family.generate(seed,difficulty);
   assert.equal(q.options.length,4,`${q.id}: four options required`);
   assert.equal(new Set(q.options).size,4,`${q.id}: duplicate options`);
   assert(q.correctIndex>=0&&q.correctIndex<4,`${q.id}: invalid correct index`);
   assert.equal(q.metadata.cpId,"PUN-001-CP012");
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
   assert.equal(q.metadata.subtype,family.subtype);
   assert(!/[A-Za-z]/.test(q.stem),`${q.id}: English leaked into stem`);
   assert(!/[A-Za-z]/.test(q.explanation),`${q.id}: English leaked into explanation`);
   assert(!/(ਬਾਕੀ ਵਿਕਲਪ|ਬਾਕੀ ਤਿੰਨੇ|ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਟਕਸਾਲੀ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ)/u.test(`${q.stem} ${q.explanation}`),`${q.id}: editorial filler`);
   const target=byId.get(q.metadata.authorityIds[0]!)!;
   const answer=q.options[q.correctIndex]!;
   const sources=new Set([target.id]);
   function contrast(a:typeof target,b:typeof target){
    assert(a&&b&&a!==b,q.id);
    assert(!a.nearIds?.includes(b.id)&&!b.nearIds?.includes(a.id),q.id);
    sources.add(a.id);sources.add(b.id);
   }
   switch(family.familyId){
    case "F01":
     assert.equal(answer,target.meaningPa);
     for(const option of q.options)if(option!==answer)assert(target.distractors.includes(option));
     break;
    case "F02":case "F03":case "F04":case "F05":{
     const field=family.familyId==="F02"?"secondPartPa":family.familyId==="F04"?"firstPartPa":"proverbPa";
     assert.equal(answer,target[field]);
     assert(q.stem.includes(family.familyId==="F02"?target.firstPartPa:family.familyId==="F04"?target.secondPartPa:family.familyId==="F03"?target.meaningPa:target.situationPa),q.id);
     for(const option of q.options)if(option!==answer)contrast(target,CP012_AUTHORITIES.find(a=>a[field]===option)!);
     break;
    }
    case "F06":
     assert.equal(new Set(q.options.map(o=>o.split(" — ")[1])).size,4,q.id);
     for(const option of q.options){
      const [proverb,meaning]=option.split(" — ");
      const a=byProverb.get(proverb!)!,b=byMeaning.get(meaning!)!;
      assert.equal(a===b,option===answer,q.id);
      if(a===b)assert.equal(a,target);
      else contrast(a,b);
     }
     break;
    case "F07":{
     const other=byId.get(q.metadata.authorityIds[1]!)!;
     contrast(target,other);second.add(other.id);
     assert(q.stem.includes("1. "+target.meaningPa+"\n2. "+other.meaningPa));
     assert.equal(answer,target.proverbPa+" — "+other.proverbPa);
     for(const option of q.options){
      const [x,y]=option.split(" — ");
      if(x!==target.proverbPa)contrast(target,byProverb.get(x!)!);
      if(y!==other.proverbPa)contrast(other,byProverb.get(y!)!);
     }
     break;
    }
    case "F08":{
     const claims=q.stem.split("\n").slice(0,2).map(line=>{
      const match=line.match(/‘(.+)’ ਦਾ ਭਾਵ ‘(.+)’ ਹੈ।$/u);
      assert(match,line);
      const a=byProverb.get(match[1]!)!,b=byMeaning.get(match[2]!)!;
      if(a!==b)contrast(a,b);
      return {a,b};
     });
     const left=claims[0]!,right=claims[1]!;
     assert.equal(left.a,target);assert.equal(right.a.id,q.metadata.authorityIds[1]);
     contrast(left.a,right.a);second.add(right.a.id);
     assert.notEqual(left.b,right.b,q.id);
     const score=(left.a===left.b?0:2)+(right.a===right.b?0:1);
     assert.equal(answer,verdicts[score],q.id);
     distribution[score]!++;
    }
   }
   assert.deepEqual(new Set(q.metadata.authorityIds),sources,q.id);
   assert.deepEqual(family.generate(seed,difficulty),q);
   assert(!local.has(q.metadata.fingerprint),`${q.id}: duplicate family fingerprint`);local.add(q.metadata.fingerprint);
   assert(!global.has(q.metadata.fingerprint),`${q.id}: cross-family collision`);global.add(q.metadata.fingerprint);
   targetAuthorityCoverage.add(q.metadata.authorityIds[0]!);
   if(family.familyId==="F08")f08Verdicts.add(q.options[q.correctIndex]!);
  }
 }
 if(family.familyId==="F07"||family.familyId==="F08")assert.equal(second.size,156);
 assert.equal(local.size,family.semanticCapacity,`${family.familyId}: semantic capacity mismatch`);
 assert.equal(targetAuthorityCoverage.size,156,`${family.familyId}: every exhaustive CP012 authority must be exercised as a target`);
}
assert.deepEqual(distribution,[1248,1248,1248,1248]);
assert.equal(global.size,7176);
assert.equal(f08Verdicts.size,4,"F08 must expose all four truth outcomes");

const easy=CP012_FAMILIES.find(x=>x.familyId==="F01")!.generate(1,"Easy");
const medium=CP012_FAMILIES.find(x=>x.familyId==="F05")!.generate(1,"Medium");
const hard=CP012_FAMILIES.find(x=>x.familyId==="F07")!.generate(1,"Hard");
assert.equal(easy.metadata.authorityIds.length,1,"Easy direct meaning should use one authority");
assert(medium.metadata.authorityIds.length>1,"Medium situation choice must compare multiple authorities");
assert(hard.stem.includes("1.")&&hard.stem.includes("2."),"Hard must require two ordered judgments");

console.log(`CP012 exhaustive semantic gates passed: ${global.size} proof questions`);
console.log(JSON.stringify({...breadth,f08TruthOutcomes:[...f08Verdicts]},null,2));
