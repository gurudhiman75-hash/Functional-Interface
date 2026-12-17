import { createHash } from "node:crypto";
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult, QuestionStudioPackageDefinition } from "../../../../question-studio/engine-types";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../../../question-studio/standard-lifecycle";
import { build, matrixRules, titles } from "./runtime";

const cpIds = [...new Set(matrixRules.map(s=>s.cpId))];
const {questionBankAcceptanceMode: _mode, ...locks} = lifecycle;
const common = { ...locks, lifecycleStage:lifecycle.stage, engineId:"reasoning-v1", packageId:"MAT-001",
  topic:"Matrix", subtopic:"Matrix", subject:"Reasoning", runtimeMode:"review-only" } as const;
export const matrixPackage: QuestionStudioPackageDefinition = {
  ...common, label:"Reasoning · Matrix (numbers, letters, symbols and mixed cells)", enabled:true,
  cpIds, supportedLanguages:["en","hi","pa"], supportedDifficulties:["Easy","Medium","Hard"],
  difficultyFilterSupported:true, mixedDifficultySupported:true, supportedRuntimeModes:["review-only"],
  metadata:{reviewOnly:true, deterministicGeneration:true, multilingualRuntime:true,
    cpTitles:Object.fromEntries(cpIds.map((id,i)=>[id,titles[i]])),
    permanentQlIds:matrixRules.map(s=>s.qlId), checkpointCount:cpIds.length},
};

function selectors(r:QuestionStudioGenerationRequest) {
  return [r.canonicalProblemId,r.patternId,r.questionLanguageId].filter((s):s is string=>!!s && s!=="MAT-001");
}
export function matchesMatrix(r:QuestionStudioGenerationRequest) {
  return r.packageId ? r.packageId==="MAT-001" : selectors(r).some(s=>/^MAT-(CP|QL)-/.test(s));
}
export function generateMatrix(r:QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  const {count=1,language="en",difficulty="Mixed",seed="MAT-001"}=r;
  const filters=selectors(r);
  const pool=matrixRules.filter(s=>filters.every(f=>f===s.cpId || f===s.qlId)
    && (difficulty==="Mixed" || s.difficulty===difficulty));
  if (!pool.length || !Number.isInteger(count) || count<1 || count>250 ||
      !matrixPackage.supportedLanguages.includes(language) || (r.runtimeMode && r.runtimeMode!==common.runtimeMode)) {
    throw Object.assign(new Error("Invalid Matrix selection, mode or batch size"),{statusCode:400});
  }
  const size=/bank|ibps|sbi|rbi/i.test([r.examProfile,r.exam].join(" ")) ? 5 : 4;
  const seen=new Set<string>();
  const questions=[];
  const start=createHash("sha256").update(seed).digest().readUInt32LE(0)%pool.length;
  for(let attempt=0;questions.length<count && attempt<count*10;attempt++){
    const s=pool[(start+questions.length)%pool.length]!;
    const generationSeed=seed+":"+attempt;
    const q=build(s,generationSeed,language,size);
    if(seen.has(q.stem)) continue;
    seen.add(q.stem);
    const fingerprint=createHash("sha256").update(JSON.stringify(q.structuredPrompt)).digest("hex");
    questions.push({...common,...q,language, generationSeed, fingerprint,
      questionId:s.qlId+"-"+fingerprint.slice(0,24)+"-"+language,
      canonicalProblemId:s.cpId, checkpointId:s.cpId, cpId:s.cpId, qlId:s.qlId, patternId:s.qlId,
      difficulty:s.difficulty,difficultyLabel:s.difficulty,text:q.stem,correct:q.correctIndex,
      canonicalAnswer:q.answer,renderer:"TEXT",reviewOnly:true,readOnly:true,productionReleased:false,
      traceability:{chapterId:"MAT-001",qlId:s.qlId,checkpointId:s.cpId}});
  }
  if(questions.length!==count)throw new Error("Matrix batch exhausted");
  return {questions,generationContext:{...common,seed,count,language,difficulty,optionCount:size}};
}
