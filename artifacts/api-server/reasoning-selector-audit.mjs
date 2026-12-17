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
for(const p of packages)print("CAT",p.packageId,p.enabled,eligible(p),p.cpIds.length,p.supportedLanguages.join(","),p.dynamicCandidateCpIds?.length||0,ids(JSON.stringify(p)).length,JSON.stringify(Object.fromEntries(Object.entries(p.metadata||{}).filter(([k,v])=>/ql|count/i.test(k)&&typeof v!=="object"))).slice(0,240));
for(const prefix of new Set([...all].map(k=>k.split("-")[0]))){
 const list=[...all].filter(k=>k.startsWith(prefix+"-")).sort();
 print("SRC",prefix,list.length,list.at(-1));
}
for(const p of packages){
 const {packageId:id,engineId}=p;
 const langs=["en","hi","pa"];
 const cp=p.cpIds, explicit=ids(JSON.stringify(p));
 let qls=explicit;
 if(!qls.length){
   const prefix=id.split("-")[0];
   const subset=[...all].filter(x=>x.startsWith(prefix+"-")).sort();
   if(subset.length && subset.length<400){
     const last=Math.max(subset.length,Math.min(300,Number(subset.at(-1).slice(-3))));
     qls=Array.from({length:last},(_,i)=>prefix+"-QL-"+String(i+1).padStart(3,"0"));
   }
 }
 const run=async(key,language,kind)=>{
   const request={packageId:id,engineId,language,exam:exam(id),count:1,topic:p.topic,subject:p.subject,subtopic:p.subtopic,runtimeMode:p.runtimeMode,difficulty:p.difficultyFilterSupported===false?undefined:"Mixed"};
   if(kind==="CP")request.canonicalProblemId=key;
   if(kind==="QL")request.questionLanguageId=key;
   const input={request,count:1,selectedCpIds:kind==="CP"?[key]:[]};
   if(!validateProductionChapterReview({...input,queueVersion:1},manifest,scope))return "policy";
   request.seed="offline-check-"+id+"-"+key;
   try{
     const result=await executeUniversalStudioCompute(input),q=result.questions[0];
     if(!q||!(q.stem||q.text)||!q.options?.length||!q.explanation||[q.correctIndex,q.correct,q.answer,q.correctOption,q.answerKey].every(v=>v==null))return "shape";
     if(!key)return "ok";
     const actual=kind==="CP"?[q.cpId,q.checkpointId,q.traceability?.checkpointId,q.metadata?.cpId,q.metadata?.checkpointId,q.canonicalProblemId]:[q.qlId,q.permanentQlId,q.questionLanguageId,q.traceability?.qlId,q.metadata?.qlId,q.patternId];
     const returned=actual.map(v=>String(v).match(/[A-Z]{2,6}-(?:CP|QL)-\d{3}/)?.[0]).find(v=>v?.includes("-"+kind+"-"));
     return returned===key?"ok":returned?"wrong":"unknown";
   }catch(e){return "error:"+String(e.message).replace(/[\n\r]/g," ").slice(0,100)}
 };
 for(const [kind,keys] of [["Mix",[""]],["CP",cp],["QL",qls]]){
   let examples=new Set();
   for(const language of langs){
     const stats={},issues={};
     for(const k of keys){
       const result=await run(k,language,kind);
       const code=result.split(":")[0];
       stats[code]=(stats[code]||0)+1;
       if(code!=="ok"){(issues[code]??=[]).push(k);if(code==="error"&&examples.size<2)examples.add(result)}
     }
     print("CHECK",id,kind,language,JSON.stringify(stats),JSON.stringify(issues));
   }
   if(examples.size)print("ERR",id,kind,JSON.stringify([...examples]));
 }
}
print("DONE",packages.length);
