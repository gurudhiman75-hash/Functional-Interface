import {pncSourceReviewRows} from "./quant-pnc-source-review";
import {QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as standard} from "./standard-lifecycle";
import type {QuestionStudioGeneratedQuestion as Question, QuestionStudioGenerationRequest, QuestionStudioGenerationResult} from "./engine-types";

const packageId = "PNC-SOURCE-REVIEW";
const {questionBankAcceptanceMode: _mode, questionBankAcceptanceAuthority: _authority, ...lifecycle} = standard;
const baseId = (id:string) => id.replace(/:(en|hi|pa)$/, "");
function rank(s:string) {
  let h=2166136261;
  for (const c of s) h=Math.imul(h^c.charCodeAt(0),16777619);
  return h>>>0;
}

// Pair translations before sampling. The original catalogue and explicit selectors stay intact.
export function sourcePresentations() {
  const groups = new Map<string,Map<string,Question>>();
  for (const q of pncSourceReviewRows()) {
    const id=baseId(String(q.qlId));
    const group=groups.get(id) ?? new Map<string,Question>();
    group.set(String(q.language),q);
    groups.set(id,group);
  }
  for (const [id,group] of groups) {
    const en=group.get("en");
    if (!en || !en.options || group.size!==3) throw Error("Incomplete PNC source group "+id);
    for (const [language,q] of group) {
      if (/^(subset|digit|score):/.test(id)) {
        if(q.answer!==en.answer) throw Error("PNC source answer mismatch "+id);
        group.set(language,{...q, options:[...en.options],correct:en.correctIndex,correctIndex:en.correctIndex});
      } else if(q.correctIndex!==en.correctIndex) throw Error("PNC source position mismatch "+id);
    }
  }
  return groups;
}

export function generateAlignedSourceBatch(request:QuestionStudioGenerationRequest):QuestionStudioGenerationResult|null {
  if(String(request.packageId??request.patternId??"").toUpperCase()!==packageId)return null;
  const language=request.language??"en", count=request.count??1, seed=request.seed??packageId;
  const band=String(request.difficulty??"mixed").toLowerCase().replace("moderate","medium");
  if(!["en","hi","pa"].includes(language)||!["mixed","easy","medium","hard"].includes(band)||!Number.isInteger(count)||count<1||count>50)
    throw Error("Invalid PNC source review request");
  const target=request.questionLanguageId && baseId(String(request.questionLanguageId));
  const rows=[...sourcePresentations()].filter(([id,group])=>{
    const q=group.get(language)!;
    return (!target || id===target) && (!request.canonicalProblemId || q.canonicalProblemId===request.canonicalProblemId)
      && (band==="mixed" || String(q.difficulty).toLowerCase()===band);
  }).sort(([a],[b])=>rank(seed+":"+a)-rank(seed+":"+b)||a.localeCompare(b));
  const seen=new Set<string>(), questions:Question[]=[];
  for(const [,group] of rows){
    const keys=[...group].map(([lang,q])=>lang+"|"+String(q.stem).trim());
    if(keys.some(key=>seen.has(key)))continue;
    keys.forEach(key=>seen.add(key));
    questions.push(group.get(language)!);
    if(questions.length===count)break;
  }
  if(questions.length!==count)throw Error("Only "+questions.length+" distinct PNC source candidates match these filters");
  return {questions,generationContext:{engineId:"quant-v4",generationDomain:"quant-v4",packageId,seed,...lifecycle,lifecycleStage:"REVIEW_ONLY",reviewOnly:true}};
}
