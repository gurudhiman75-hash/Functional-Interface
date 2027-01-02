import { writeFileSync } from "node:fs";
import type { PunjabiDifficulty } from "../../../../core/types";
import { CP009_FAMILIES } from "./engine";
import { CP009_ALL_CONTEXT_AUTHORITIES } from "./CP009-contexts";

import { addedFamilies, extraLimits } from "../expansion";
import { usage } from "./usage";

const reviewFamilies = [...CP009_FAMILIES,...addedFamilies("CP009").map(f=>({
 ...f,semanticCapacity:extraLimits.get(`PUN-001-CP009-${f.familyId}`)!
}))];
const plan:Record<PunjabiDifficulty,readonly [string,number][]>={
 Easy:[["F01",8],["F02",8],["F03",8],["F14",8],["F15",8]],
 Medium:[["F04",8],["F05",6],["F06",6],["F09",4],["F10",8],["F11",8]],
 Hard:[["F07",10],["F08",10],["F12",10],["F13",10]],
};
const strides:Record<string,number>={F01:29,F02:17,F03:31,F04:1,F05:37,F06:41,F07:997,F08:1999,F09:3,F10:5,F11:5,F12:13,F13:17,F14:7,F15:7};
const out:string[]=[
 "# PUN-001 CP009 Retrofit Review — ਸਮਾਨਾਰਥਕ ਅਤੇ ਵਿਰੋਧੀ ਸ਼ਬਦ","",
 "Status: HUMAN REVIEW PENDING","",
 "324 core records cover 98 synonym groups, 110 antonym pairs, 60 cloze contexts and 56 applied relationships. F09 contributes eight shared items. F14 and F15 add 55 common antonyms and 55 common synonyms.","",
 "The 378 synonym links include 86 groups eligible for set exercises. See CP009-evidence.tsv for the review status.","",
 "Easy tests direct synonym, direct antonym and relation recognition. Medium samples contextual precision plus deep synonym discrimination. Hard adds matching and error correction to paired decisions. The appendices include all 60 cloze contexts and 56 new relationships.",""
];
const fingerprints=new Set<string>(),familyCounts=new Map<string,number>(),f08Outcomes=new Set<string>();
for(const difficulty of ["Easy","Medium","Hard"] as PunjabiDifficulty[]){
 out.push("## "+difficulty,"");
 let number=0;
 for(const [familyId,count] of plan[difficulty]){
  const family=reviewFamilies.find(f=>f.familyId===familyId)!;
  for(let i=0;i<count;i++){
   number++;
   const seed=1+((i*strides[familyId]!)%family.semanticCapacity);
   const q=family.generate(seed,difficulty);
   if(fingerprints.has(q.metadata.fingerprint))throw new Error("Duplicate review fingerprint "+q.metadata.fingerprint);
   fingerprints.add(q.metadata.fingerprint);
   familyCounts.set(familyId,(familyCounts.get(familyId)??0)+1);
   if(familyId==="F08")f08Outcomes.add(q.options[q.correctIndex]!);
   out.push("### "+difficulty+" "+number+" — "+familyId,"",q.stem,"",...q.options.map((o,j)=>String.fromCharCode(65+j)+". "+o),"","**Answer:** "+String.fromCharCode(65+q.correctIndex)+". "+q.options[q.correctIndex],"","**Explanation:** "+q.explanation,"");
  }
 }
}
if(fingerprints.size!==120)throw new Error("Expected 120 unique review questions, got "+fingerprints.size);
for(const family of reviewFamilies)if((familyCounts.get(family.familyId)??0)===0)throw new Error(family.familyId+" missing from review pack");
if(f08Outcomes.size!==4)throw new Error("F08 review must expose all four truth outcomes");

out.push("## Complete contextual authority appendix","");
for(const a of CP009_ALL_CONTEXT_AUTHORITIES){
 out.push(
  "### "+a.id+" — "+a.termA+" / "+a.termB,"",
  a.sentence,"",
  "A. "+a.correctTerm,
  ...a.distractors.map((d,i)=>String.fromCharCode(66+i)+". "+d),"",
  "**Answer:** A. "+a.correctTerm,"",
  "**Explanation:** "+a.explanationPa,""
 );
}
out.push("## Contextual vocabulary","");
for(const [id,page,word,answer,,sentence,reason] of usage){
 out.push("### "+id+" · PSEB "+page,"",sentence.replace("*","‘"+word+"’"),"",
  (id.startsWith("S")?"ਸਮਾਨਾਰਥਕ":"ਵਿਰੋਧੀ")+" — "+answer,"",reason,"");
}
writeFileSync("PUN-001-CP009-RETROFIT-REVIEW.md",out.join("\n"),"utf8");
console.log("Wrote PUN-001-CP009-RETROFIT-REVIEW.md with "+fingerprints.size+" generated questions plus "+CP009_ALL_CONTEXT_AUTHORITIES.length+" contextual authorities");
