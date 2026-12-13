import assert from "node:assert/strict";
import { generateDi014RadarPieSet } from "./radar-pie-set";
import { localizeDi014Set, type Di014Locale } from "./localization-review-v1";
import { generateDi014QuestionStudioBatch, DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID } from "./question-studio-adapter";
import { renderDi014RadarSvg } from "./radar-svg";
import { renderDiPieSvg } from "../visuals/pie-svg";

const BANNED=/(पहले|फिर|ज्ञात कीजिए|निकालिए|जोड़िए|लगभग|कुल योग|के मान|का मान|ਪਹਿਲਾਂ|ਫਿਰ|ਕੱਢੋ|ਜੋੜੋ|ਲਗਭਗ|ਕੁੱਲ ਜੋੜ|ਦਾ ਮੁੱਲ|ਦੇ ਮੁੱਲ)/u;
let checks=0;
for(let i=0;i<400;i++){
  const source=generateDi014RadarPieSet({seed:`DI014-NATIVE-${i}`});
  for(const locale of ["hi-IN","pa-IN"] as Di014Locale[]){
    const set=localizeDi014Set(source,locale),script=locale==="hi-IN"?/[\u0900-\u097F]/u:/[\u0A00-\u0A7F]/u;
    const texts=[set.radar.title,set.radar.instruction,set.radar.caption!,set.pie.title,set.pie.totalLabel,set.pie.unit,set.pie.description!,...set.radar.points.map(p=>p.category),
      ...set.questions.flatMap(q=>[q.stem,...q.options,q.explanation.keyIdea,...q.explanation.steps])];
    for(const t of texts){assert.doesNotMatch(t,/[A-Za-z]/u,`${locale}: Latin letters in "${t}"`);assert.doesNotMatch(t,BANNED,`${locale}: banned wording in "${t}"`);}
    assert.doesNotMatch(renderDi014RadarSvg(set.radar).replace(/<[^>]*>/gu," "),/[A-Za-z]{2,}/u,`${locale}: Latin text in radar SVG`);
    for(const q of set.questions){assert.match(q.stem,script);assert(q.stem.endsWith("?"));assert.equal(q.options[q.correctIndex],q.answer);}
    checks++;
  }
}
for(const language of ["hi","pa"] as const){
  const en=await generateDi014QuestionStudioBatch({canonicalProblemId:DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,language:"en",count:40,seed:"DI014-PARITY"});
  const native=await generateDi014QuestionStudioBatch({canonicalProblemId:DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,language,count:40,seed:"DI014-PARITY"});
  native.questions.forEach((q:any,i:number)=>{const o=en.questions[i];assert.equal(q.taskKind,o.taskKind);assert.equal(q.correctIndex,o.correctIndex);assert.equal(q.stimulus.pie.totalValue,o.stimulus.pie.totalValue);});
}
console.log("PASS_DI_014_HI_PA_NATIVE_V2",JSON.stringify({parityChecks:checks}));
