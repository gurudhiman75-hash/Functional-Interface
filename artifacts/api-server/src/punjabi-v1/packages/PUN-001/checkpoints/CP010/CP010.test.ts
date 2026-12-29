import { readFileSync } from "node:fs";
import { authoredSets } from "../expansion/practice";
import assert from "node:assert/strict";
import { CP010_AUTHORITIES,CP010_DOMAINS,cp010ItemsInDomain } from "./CP010-authorities";
import { CP010_FAMILIES,getCP010BreadthReport } from "./engine";

const banned=/(ਟਕਸਾਲੀ|ਸਿੱਧੇ ਅਰਥ|ਪ੍ਰਮਾਣਿਤ|ਬਾਕੀ ਤਿੰਨ|ਬਾਕੀ ਵਿਕਲਪ|ਟ੍ਰਿਕ|ਸ਼ਾਰਟਕੱਟ)/u;
assert.equal(CP010_AUTHORITIES.length,177);
assert.equal(CP010_DOMAINS.length,10);
assert.equal(CP010_FAMILIES.length,12);

const ids=new Set<string>(),words=new Set<string>(),phrases=new Set<string>();
for(const a of CP010_AUTHORITIES){
 assert(!ids.has(a.id),a.id+": duplicate authority id");ids.add(a.id);
 assert(!words.has(a.wordPa),a.id+": duplicate one-word answer");words.add(a.wordPa);
 assert(!phrases.has(a.phrasePa),a.id+": duplicate defining phrase");phrases.add(a.phrasePa);
 assert.equal(a.sourceStatus,"REVIEW_PENDING");
 assert(a.donorIds.length>=1||a.priorApprovedIds.length>=1,a.id+": provenance required");
 for(const value of [a.phrasePa,a.wordPa,a.explanationPa]){
  assert.equal(value,value.normalize("NFC"),a.id+": NFC required");
  assert(!/[A-Za-z]/.test(value),a.id+": English leakage");
  assert(!banned.test(value),a.id+": editorial clutter");
 }
}
for(const domain of CP010_DOMAINS){
 const items=cp010ItemsInDomain(domain);
 assert(items.length>=4,domain+": same-domain families require at least four authorities");
}

const forbiddenWords=new Set(["ਰੁਦਾਲੀ","ਦਰਸ਼ਨੀਕ","ਛੂਤਹਾ","ਘੁਰਨਾ","ਰੰਡੂਆ","ਯਤੀਮ","ਗਾਲੜੀ","ਅਮੋਲਕ","ਹਫ਼ਤਾਵਾਰੀ","ਸਰਵਗਿਆਨੀ","ਸਰਬ-ਗਿਆਨੀ","ਸਰਵ-ਵਿਆਪਕ","ਸਰਵ-ਸ਼ਕਤੀਮਾਨ","ਅਲਪਗ","ਕਬਰਿਸਤਾਨ","ਦੋਪਾਇਆ","ਅਮਿਟ","ਖ਼ੁਦਗ਼ਰਜ਼","ਸਾਖ਼ਰ","ਗੁਣਗਿਆ","ਤਬੇਲਾ","ਲਾਇਬ੍ਰੇਰੀ"]);
for(const a of CP010_AUTHORITIES)assert(!forbiddenWords.has(a.wordPa),a.id+": deprecated/ambiguous variant leaked into retrofit");

// Avoid testing a valid synonym or spelling variant as a wrong option.
for(const variant of ["ਜਲਥਲੀ","ਭੂਚਰ"])assert(!words.has(variant),variant);
const expectedCanonical=new Map([
 ["ਦਕਿਆਨੂਸੀ","ਜੋ ਪੁਰਾਣੇ ਅਤੇ ਰੂੜ੍ਹੀਵਾਦੀ ਖ਼ਿਆਲਾਂ ਵਿੱਚ ਬੱਝਾ ਹੋਵੇ"],
 ["ਜਲ-ਥਲੀ","ਜੋ ਜੀਵ ਜਲ ਤੇ ਥਲ ਦੋਵਾਂ ਉੱਤੇ ਰਹਿ ਸਕੇ"],
 ["ਥਲ-ਜੀਵ","ਜਿਸ ਜੀਵ ਦਾ ਮੁੱਖ ਵਾਸ ਜ਼ਮੀਨ ਹੋਵੇ"],
 ["ਪੰਸਾਰੀ","ਕਰਿਆਨੇ ਦੇ ਸਾਮਾਨ ਨਾਲ ਦੇਸੀ ਦਵਾਈਆਂ ਵੀ ਵੇਚਣ ਵਾਲਾ ਦੁਕਾਨਦਾਰ"],
 ["ਮੁਦਈ","ਦੀਵਾਨੀ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦਾਅਵਾ ਕਰਨ ਵਾਲਾ ਵਿਅਕਤੀ"],
 ["ਮੁਦਾਲਾ","ਜਿਸ ਵਿਅਕਤੀ ਵਿਰੁੱਧ ਦੀਵਾਨੀ ਦਾਅਵਾ ਕੀਤਾ ਗਿਆ ਹੋਵੇ"],
 ["ਹੱਥ-ਲਿਖਤ","ਕਲਮ ਨਾਲ ਲਿਖੀ ਹੋਈ ਪੋਥੀ ਦੀ ਅੰਤਿਮ ਨਕਲ"],
 ["ਖਰੜਾ","ਕੰਪਿਊਟਰ ਉੱਤੇ ਟਾਈਪ ਕੀਤੀ ਮੁੱਢਲੀ ਲਿਖਤ ਜਿਸ ਵਿੱਚ ਅਜੇ ਸੋਧਾਂ ਕਰਨੀਆਂ ਹਨ"],
 ["ਅਸਤਬਲ","ਉਹ ਥਾਂ ਜਿੱਥੇ ਘੋੜੇ ਰੱਖੇ ਜਾਂਦੇ ਹਨ"],
 ["ਪੁਸਤਕਾਲਾ","ਉਹ ਥਾਂ ਜਿੱਥੇ ਪੁਸਤਕਾਂ ਪੜ੍ਹਨ ਅਤੇ ਲੈਣ ਲਈ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ"],
 ["ਵਿਧੁਰ","ਜਿਸ ਪੁਰਸ਼ ਦੀ ਪਤਨੀ ਮਰ ਚੁੱਕੀ ਹੋਵੇ"],
 ["ਅਨਾਥ","ਜਿਸ ਬੱਚੇ ਦੇ ਮਾਤਾ-ਪਿਤਾ ਨਾ ਹੋਣ"],
 ["ਸਰਬੱਗ","ਜੋ ਸਭ ਕੁਝ ਜਾਣਦਾ ਹੋਵੇ"],
 ["ਅਮੁੱਲ","ਜਿਸ ਦੀ ਕੀਮਤ ਨਾ ਅੰਕੀ ਜਾ ਸਕੇ"],
 ["ਵਾਚਾਲ","ਜੋ ਬਹੁਤ ਜ਼ਿਆਦਾ ਬੋਲਦਾ ਹੋਵੇ"],
 ["ਚਸ਼ਮਦੀਦ","ਜਿਸ ਨੇ ਆਪਣੀ ਅੱਖੀਂ ਕੋਈ ਘਟਨਾ ਜਾਂ ਵਾਰਦਾਤ ਵੇਖੀ ਹੋਵੇ"]
]);
for(const [word,phrase] of expectedCanonical){
 const a=CP010_AUTHORITIES.find(x=>x.wordPa===word);
 assert(a,word+": canonical authority missing");
 assert.equal(a.phrasePa,phrase,word+": canonical phrase drift");
}

const breadth=getCP010BreadthReport();
assert.equal(breadth.totalAtomicAuthorities,241);
assert.equal(breadth.totalDomains,10);
assert.equal(breadth.orderedSameDomainPairs,4064);
assert.equal(breadth.totalSemanticCapacity,25525);
const expectedCapacity:Record<string,number>={F01:177,F02:177,F03:177,F04:177,F05:4064,F06:177,F07:4064,F08:16256,F10:64,F11:64,F12:64,F13:64};

const global=new Set<string>(),f08Outcomes=new Set<string>();
for(const family of CP010_FAMILIES){
 assert.equal(family.semanticCapacity,expectedCapacity[family.familyId],family.familyId+": wrong capacity");
 const local=new Set<string>(),firstCoverage=new Set<string>(),secondCoverage=new Set<string>();
 for(const difficulty of family.targetDifficulties){
  for(let seed=1;seed<=family.semanticCapacity;seed++){
   const q=family.generate(seed,difficulty);
   assert.equal(q.options.length,4,q.id+": four options required");
   assert.equal(new Set(q.options).size,4,q.id+": duplicate options");
   assert(q.correctIndex>=0&&q.correctIndex<4,q.id+": invalid correct index");
   assert.equal(q.metadata.cpId,"PUN-001-CP010");
   assert.equal(q.metadata.lifecycle,"REVIEW_ONLY");
   assert.equal(q.metadata.subtype,family.subtype);
   assert(!/[A-Za-z]/.test(q.stem),q.id+": English leaked into stem");
   assert(!/[A-Za-z]/.test(q.explanation),q.id+": English leaked into explanation");
   assert(!banned.test(q.stem+" "+q.explanation),q.id+": editorial filler");
   assert(!local.has(q.metadata.fingerprint),q.id+": duplicate family fingerprint");local.add(q.metadata.fingerprint);
   assert(!global.has(q.metadata.fingerprint),q.id+": cross-family fingerprint collision");global.add(q.metadata.fingerprint);
   firstCoverage.add(q.metadata.authorityIds[0]!);
   if(q.metadata.authorityIds[1])secondCoverage.add(q.metadata.authorityIds[1]!);
   if(family.familyId==="F08")f08Outcomes.add(q.options[q.correctIndex]!);
  }
 }
 assert.equal(local.size,family.semanticCapacity,family.familyId+": semantic capacity mismatch");
 assert.equal(firstCoverage.size,family.familyId>="F10"?64:177,family.familyId+": every authority must be reachable as the primary target");
 if(family.familyId==="F05"||family.familyId==="F07"||family.familyId==="F08"){
  assert.equal(secondCoverage.size,177,family.familyId+": every authority must be reachable in second position");
 }
}
assert.equal(global.size,25525);
assert.equal(f08Outcomes.size,4,"F08 must expose all four truth outcomes");
console.log("CP010 retrofit exhaustive semantic gates passed: "+global.size+" governed questions");
console.log(JSON.stringify({...breadth,domainSizes:Object.fromEntries(CP010_DOMAINS.map(d=>[d,cp010ItemsInDomain(d).length])),f08TruthOutcomes:[...f08Outcomes]},null,2));

import {cases} from "./application";
import {examples} from "./examples";
assert.equal(cases.length,64);
assert.equal(new Set([...words,...cases.map(x=>x.word)]).size,241);
assert.equal(new Set(cases.map(x=>x.scene)).size,64);
assert.equal(new Set(cases.map(x=>x.id)).size,64);
for(const a of CP010_AUTHORITIES)assert(examples[a.id],a.id);
const byPhrase=new Map([...CP010_AUTHORITIES.map(x=>[x.phrasePa,x.wordPa] as const),...cases.map(x=>[x.definition,x.word] as const)]);
const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
const identities=new Set<string>();
const totals=[0,0,0,0];
function match(pair:string){
 const [phrase,word]=pair.split(" — ");
 assert(byPhrase.has(phrase!));
 return byPhrase.get(phrase!)===word;
}
for(const f of CP010_FAMILIES){
 const positions=[0,0,0,0];
 assert(f.semanticCapacity%1009!==0);
 for(let seed=1;seed<=f.semanticCapacity;seed++){
  const q=f.generate(seed,f.targetDifficulties[0]!);
  assert.deepEqual(q,f.generate(seed,q.difficulty));
  const answer=q.options[q.correctIndex]!;
  positions[q.correctIndex]!++;
  const key=JSON.stringify([q.stem,[...q.options].sort()]);
  assert(!identities.has(key),q.id);
  identities.add(key);
  const quoted=[...q.stem.matchAll(/‘(.*?)’(?!ਤੇ)/gu)].map(m=>m[1]!);
  const lines=q.stem.split("\n");
  switch(f.familyId){
   case "F01":case "F03":assert.equal(byPhrase.get(quoted[0]!),answer);break;
   case "F02":case "F04":assert.equal(byPhrase.get(answer),quoted[0]);break;
   case "F05":case "F06":assert.deepEqual(q.options.filter(v=>match(v)===(f.familyId==="F06")),[answer]);break;
   case "F07":{
    const expected=q.metadata.authorityIds.slice(0,2).map(id=>CP010_AUTHORITIES.find(a=>a.id===id)!);
    assert(q.stem.indexOf(expected[0]!.phrasePa)<q.stem.indexOf(expected[1]!.phrasePa));
    assert.equal(answer,expected.map(x=>x.wordPa).join(" — "));
    break;
   }
   case "F08":{
    const score=(byPhrase.get(quoted[0]!)===quoted[1]?0:2)+(byPhrase.get(quoted[2]!)===quoted[3]?0:1);
    assert.equal(answer,verdicts[score]);
    assert.notEqual(quoted[1],quoted[3]);
    break;
   }
   case "F10":assert.equal(cases.find(x=>q.stem.includes(x.scene))?.word,answer);break;
   case "F11":assert.equal(cases.find(x=>x.word===quoted[0])?.scene,answer);break;
   case "F12":assert.equal(answer,lines.slice(0,3).map(l=>byPhrase.get(l.slice(3))).join(" — "));break;
   case "F13":{
    const n=lines.slice(0,3).filter(l=>match(l.slice(3))).length;
    totals[n]!++;
    assert.equal(answer,["ਕੋਈ ਵੀ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨੇ"][n]);
    break;
   }
  }
 }
 assert(positions.every(x=>x>0));
}
assert.deepEqual(totals,[16,16,16,16]);

// A source must stay attached to the exact question or sense it was checked against.
const practice = authoredSets.find(s=>s.cp==="CP010" && s.familyId==="F09")!.rows;
assert.equal(practice.length,8);
const expectedRows = [
 ...CP010_AUTHORITIES.map(a=>[a.id,a.wordPa,a.phrasePa]),
 ...cases.map(c=>[c.id,c.word,c.definition]),
 ...practice.map(([id,stem,answer])=>[id,answer,stem]),
];
const ledger = readFileSync(new URL("./CP010-evidence.tsv",import.meta.url),"utf8")
 .trimEnd().split(/\r?\n/).slice(1).map(line=>line.split("\t"));
assert.equal(ledger.length,expectedRows.length);
const audit = readFileSync(new URL("./CP010-audit.md",import.meta.url),"utf8");
const sources = new Map(ledger.map(row=>[row[0],row]));
assert.equal(sources.size,ledger.length);
for(const [id,word,sense] of expectedRows){
 const row = sources.get(id)!;
 assert.equal(row.length,8,id);
 assert.deepEqual(row.slice(0,3),[id,word,sense],id);
 assert(row.every(field=>field.trim().length>0),id);
 assert.match(row[3]!,/^[PUKMWEHGSBLC]$/,id);
 const url=new URL(row[5]!);
 assert(["http:", "https:"].includes(url.protocol) && url.hostname,id);
 if(row[3]==="C")assert(audit.includes("| "+id+" |"),id+": missing cross-check");
}
for(const [id,stem,answer,a,b,c,reason] of practice){
 assert.equal(new Set([answer,a,b,c].map(x=>x.normalize("NFC").trim())).size,4,id);
 assert(!stem.includes(answer),id);
 assert(reason.includes(answer),id);
}
