import { createHash } from "node:crypto";
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult, QuestionStudioPackageDefinition } from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../../../question-studio/standard-lifecycle";
import { build, gamesRules, titles } from "./runtime";

import { buildSet, linkedRules } from "./linked";

const allRules = [...gamesRules,...linkedRules];
const cpIds = [...new Set(allRules.map(s=>s.cpId))];
const cpTitles = [...titles,"Linked scoring scenarios","Linked tie-breakers"];
const {questionBankAcceptanceMode: _mode, ...locks} = lifecycle;
const common = { ...locks, lifecycleStage:lifecycle.stage, engineId:"reasoning-v1", packageId:"GAM-001",
  topic:"Games and Tournament", subtopic:"Games and Tournament", subject:"Reasoning", runtimeMode:"review-only" } as const;
export const gamesPackage: QuestionStudioPackageDefinition = {
  ...common, label:"Reasoning · Games (leagues, knockouts, points and standings)", enabled:true,
  cpIds, supportedLanguages:["en","hi","pa"], supportedDifficulties:["Easy","Medium","Hard"],
  difficultyFilterSupported:true, mixedDifficultySupported:true, supportedRuntimeModes:["review-only"],
  metadata:{reviewOnly:true, deterministicGeneration:true, multilingualRuntime:true,
    cpTitles:Object.fromEntries(cpIds.map((id,i)=>[id,cpTitles[i]])),
    permanentQlIds:allRules.map(s=>s.qlId), checkpointCount:cpIds.length},
};

function selectors(r:QuestionStudioGenerationRequest) {
  return [r.canonicalProblemId,r.patternId,r.questionLanguageId].filter((s):s is string=>!!s && s!=="GAM-001");
}
export function matchesGames(r:QuestionStudioGenerationRequest) {
  return r.packageId ? r.packageId==="GAM-001" : selectors(r).some(s=>/^GAM-(CP|QL)-/.test(s));
}
export function generateGames(r:QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  const {count=1,language="en",difficulty="Mixed",seed="GAM-001"}=r;
  const filters=selectors(r);
  const pool=allRules.filter(s=>filters.every(f=>f===s.cpId || f===s.qlId)
    && (difficulty==="Mixed" || s.difficulty===difficulty));
  if (!pool.length || !Number.isInteger(count) || count<1 || count>250 ||
      !gamesPackage.supportedLanguages.includes(language) || (r.runtimeMode && r.runtimeMode!==common.runtimeMode)) {
    throw Object.assign(new Error("Invalid Games selection, mode or batch size"),{statusCode:400});
  }
  const size=/bank|ibps|sbi|rbi/i.test([r.examProfile,r.exam].join(" ")) ? 5 : 4;
  const seen=new Set<string>();
  const questions=[];
  const start=createHash("sha256").update(seed).digest().readUInt32LE(0)%pool.length;
  let cursor=start;
  for(let attempt=0;questions.length<count && attempt<count*10;attempt++){
    const s=pool[cursor%pool.length]!;
    const generationSeed=seed+":"+attempt;
    const remaining=count-questions.length;
    // Split a four-question tail into two pairs. Single requests get the ranking task.
    const items="kind" in s
      ? buildSet(s,generationSeed,language,size).slice(0,remaining===4?2:Math.min(3,remaining))
      : [build(s,generationSeed,language,size)];
    const fingerprint=createHash("sha256").update(JSON.stringify(items[0]!.structuredPrompt)).digest("hex");
    if(seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    cursor++;
    const passageId="GAM-001:"+fingerprint.slice(0,24);
    items.forEach((q,i)=>{
      const linked="kind" in s ? {
        passageId,passageQuestionNumber:i+1,passageQuestionCount:items.length,
        metadata:{packageId:common.packageId,checkpointId:s.cpId,qlId:s.qlId,passageQlId:s.qlId,passageId,language},
      } : {};
      const id="kind" in s ? fingerprint.slice(0,24)+"-"+(i+1) : fingerprint.slice(0,24);
      questions.push({...common,...q,...linked,language,generationSeed,
        fingerprint:"kind" in s?createHash("sha256").update(fingerprint+":"+i).digest("hex"):fingerprint,
        questionId:s.qlId+"-"+id+"-"+language,
        canonicalProblemId:s.cpId,checkpointId:s.cpId,cpId:s.cpId,qlId:s.qlId,patternId:s.qlId,
        difficulty:s.difficulty,difficultyLabel:s.difficulty,text:q.stem,correct:q.correctIndex,
        canonicalAnswer:q.answer,renderer:"TEXT",reviewOnly:true,readOnly:true,productionReleased:false,
        traceability:{chapterId:"GAM-001",qlId:s.qlId,checkpointId:s.cpId,...("kind" in s?{passageId}:{})}});
    });
  }
  if(questions.length!==count)throw new Error("Games batch exhausted");
  return {questions,generationContext:{...common,seed,count,language,difficulty,optionCount:size}};
}
