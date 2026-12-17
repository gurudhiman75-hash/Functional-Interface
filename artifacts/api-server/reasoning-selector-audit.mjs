import {listQuestionStudioPackages} from "./src/question-studio/engine-registry";
import {executeUniversalStudioCompute} from "./src/question-studio/universal-executor";
import {validateProductionChapterReview,isProductionChapterGenerationEligiblePackage as eligible} from "./src/question-studio/prod-chapter-review-policy.mjs";
import {examForQuestionStudioComputeAudit as exam} from "../../scripts/qs-universal-coverage-exam-profile.mjs";
import {readFileSync,readdirSync} from "node:fs";
const packages=listQuestionStudioPackages().filter(p=>p.engineId==="reasoning-v1");
const manifest={packages,source:"canonical-question-studio-engine-registry",schemaVersion:1};
const scope=packages.filter(eligible).map(p=>({packageId:p.packageId,engineId:p.engineId,reviewOnly:true,chapterWide:true}));
const ids=s=>[...new Set(s.match(/\b[A-Z]{2,6}-QL-\d{3}\b/g)||[])].sort();
const files=readdirSync("src/reasoning-v1",{recursive:true}).filter(f=>f.endsWith(".ts")&&!/test|fixture|audit|review-pack|example/i.test(f));
const all=new Set();
for(const f of files)for(const id of ids(readFileSync("src/reasoning-v1/"+f,"utf8")))all.add(id);
const print=(...args)=>console.log("RA",...args);
for(const p of packages){
let info=Object.entries(p.metadata||{}).filter(([key,v])=>typeof v==="string"||typeof v==="number").filter(([k])=>/ql|count|range|checkpoint/i.test(k));
print("PACK",JSON.stringify([p.packageId,p.topic,p.subtopic,p.enabled,eligible(p),p.cpIds,p.dynamicCandidateCpIds||[],p.supportedLanguages,ids(JSON.stringify(p)),Object.fromEntries(info),p.supportedDifficulties,p.runtimeMode]));
}
print("SRC",JSON.stringify([...all].sort()));
print("DONE",packages.length);