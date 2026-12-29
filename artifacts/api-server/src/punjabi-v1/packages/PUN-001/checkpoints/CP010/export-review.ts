import { writeFileSync } from "node:fs";
import type { PunjabiDifficulty } from "../../../../core/types";
import { CP010_AUTHORITIES,CP010_DOMAINS,cp010ItemsInDomain } from "./CP010-authorities";
import { CP010_FAMILIES } from "./engine";

import {addedFamilies,extraLimits} from "../expansion";
import {cases} from "./application";
const reviewFamilies=[...CP010_FAMILIES,...addedFamilies("CP010").map(f=>({
 ...f,semanticCapacity:extraLimits.get(`PUN-001-CP010-${f.familyId}`)!
}))];
const domainFirstSeeds=CP010_DOMAINS.map(domain=>CP010_AUTHORITIES.findIndex(a=>a.domain===domain)+1);
const directSeeds=[...domainFirstSeeds];
for(let i=0;directSeeds.length<20;i++){
 const seed=1+((i*17)%CP010_AUTHORITIES.length);
 if(!directSeeds.includes(seed))directSeeds.push(seed);
}

const orderedPairs:{firstId:string;secondId:string;domain:string}[]=[];
for(const domain of CP010_DOMAINS){
 const items=cp010ItemsInDomain(domain);
 for(const first of items)for(const second of items)if(first.id!==second.id)orderedPairs.push({firstId:first.id,secondId:second.id,domain});
}
const pairSeeds:number[]=[];
for(const domain of CP010_DOMAINS){
 const idx=orderedPairs.findIndex(p=>p.domain===domain);
 pairSeeds.push(idx+1);
 const idx2=orderedPairs.findIndex((p,j)=>j>idx&&p.domain===domain);
 pairSeeds.push(idx2+1);
}

const specs:{difficulty:PunjabiDifficulty;familyId:string;seeds:number[]}[]=[
 {difficulty:"Easy",familyId:"F01",seeds:directSeeds},
 {difficulty:"Easy",familyId:"F02",seeds:directSeeds},
 {difficulty:"Medium",familyId:"F03",seeds:domainFirstSeeds},
 {difficulty:"Medium",familyId:"F04",seeds:domainFirstSeeds},
 {difficulty:"Medium",familyId:"F05",seeds:pairSeeds.slice(0,10)},
 {difficulty:"Medium",familyId:"F06",seeds:domainFirstSeeds},
 {difficulty:"Hard",familyId:"F07",seeds:pairSeeds.slice(0,20)},
 {difficulty:"Hard",familyId:"F08",seeds:pairSeeds.slice(0,20).map((s,i)=>(s-1)*4+(i%4)+1)},
];

for(const family of reviewFamilies.filter(f=>f.familyId>="F09")){
 specs.push({familyId:family.familyId,difficulty:family.targetDifficulties[0]!,
  seeds:Array.from({length:Math.min(10,family.semanticCapacity)},(_,i)=>1+(i*13)%family.semanticCapacity)});
}
const desired:Record<string,number>={F01:16,F02:16,F03:6,F04:6,F05:6,F06:6,F07:10,F08:10,F09:8,F10:8,F11:8,F12:10,F13:10};
const out:string[]=[
 "# PUN-001 CP010 Retrofit Review — ਬਹੁਤੇ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ","",
 "Status: HUMAN REVIEW PENDING","",
 "Authority inventory: 177 core terms across 10 domains, 64 applied terms and 8 shared prompts.","",
 "Governed breadth: 25,533 ranks including the shared supplement.","",
 "The review intentionally covers all 10 domains and all 13 families.",""
];
const fingerprints=new Set<string>(),domainCoverage=new Set<string>(),f08Outcomes=new Set<string>();
for(const difficulty of ["Easy","Medium","Hard"] as PunjabiDifficulty[]){
 out.push("## "+difficulty,"");
 let number=0;
 for(const spec of specs.filter(s=>s.difficulty===difficulty)){
  const family=reviewFamilies.find(f=>f.familyId===spec.familyId)!;
  const seeds=spec.seeds.slice(0,desired[spec.familyId]);
  for(const seed of seeds){
   number++;
   const q=family.generate(seed,difficulty);
   if(fingerprints.has(q.metadata.fingerprint))throw new Error("Duplicate review fingerprint "+q.metadata.fingerprint);
   fingerprints.add(q.metadata.fingerprint);
   const primary=CP010_AUTHORITIES.find(a=>a.id===q.metadata.authorityIds[0]);
   if(primary)domainCoverage.add(primary.domain);
   if(spec.familyId==="F08")f08Outcomes.add(q.options[q.correctIndex]!);
   out.push("### "+difficulty+" "+number+" — "+spec.familyId,"",q.stem,"",...q.options.map((o,j)=>String.fromCharCode(65+j)+". "+o),"","**Answer:** "+String.fromCharCode(65+q.correctIndex)+". "+q.options[q.correctIndex],"","**Explanation:** "+q.explanation,"");
  }
 }
}
if(fingerprints.size!==120)throw new Error("Expected 120 unique review questions, got "+fingerprints.size);
if(domainCoverage.size!==CP010_DOMAINS.length)throw new Error("Review must cover all 10 domains; got "+domainCoverage.size);
if(f08Outcomes.size!==4)throw new Error("F08 review must expose all four truth outcomes");
for(const f of reviewFamilies)if(!specs.some(s=>s.familyId===f.familyId&&desired[f.familyId]!>0))throw new Error(f.familyId);
out.push("## Applied vocabulary","");
for(const x of cases)out.push("### "+x.id+" · "+x.word,"",x.definition,"",x.scene,"",x.reason,"");
writeFileSync("PUN-001-CP010-RETROFIT-REVIEW.md",out.join("\n"),"utf8");
console.log("Wrote PUN-001-CP010-RETROFIT-REVIEW.md with "+fingerprints.size+" unique questions across "+domainCoverage.size+" domains");
