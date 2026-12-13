import assert from "node:assert/strict";
import {
  DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,
  DI014_QUESTION_STUDIO_RUNTIME_MODE,
  generateDi014QuestionStudioBatch,
} from "./question-studio-adapter";

const result=await generateDi014QuestionStudioBatch({
  canonicalProblemId:DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,
  examProfile:"BANKING_MAINS",
  language:"en",
  count:30,
  seed:"DI-014-QS-INTEGRATION",
});
assert.equal(result.generationContext.runtimeMode,DI014_QUESTION_STUDIO_RUNTIME_MODE);
assert.equal(result.generationContext.questionStudioMode,"CONTROLLED_REVIEW");
assert.equal(result.generationContext.questionBankWritable,false);
assert.equal(result.questions.length,30);
for(const q of result.questions){
  assert.equal(q.packageId,"DI-014");
  assert.equal(q.canonicalProblemId,DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID);
  assert.equal(q.runtimeMode,DI014_QUESTION_STUDIO_RUNTIME_MODE);
  assert.equal(q.reviewOnly,true);
  assert.equal(q.questionBankWritable,false);
  assert.equal(q.publiclyPublishable,false);
  assert.equal(q.stimulusSvgs.length,2);
  assert(q.stimulusSvgs[0].includes('data-radar-pie-radar="true"'));
  assert(q.stimulusSvgs[1].includes('data-pie-chart="true"'));
  assert(!q.stimulusSvgs[1].includes(">?</text>"));
}
for(const language of ["hi","pa"] as const){
  const localized=await generateDi014QuestionStudioBatch({canonicalProblemId:DI014_QUESTION_STUDIO_CANONICAL_PROBLEM_ID,examProfile:"BANKING_MAINS",language,count:30,seed:"DI-014-QS-INTEGRATION"});
  assert.equal(localized.generationContext.reviewStatus,"HI_PA_REVIEW_CANDIDATE");
  for(const q of localized.questions){
    assert.equal(q.language,language);
    assert.match(q.stem,language==="hi"?/[\u0900-\u097F]/u:/[\u0A00-\u0A7F]/u);
    assert(q.stem.endsWith("?"),`DI-014 ${language} stem is not a direct exam question: ${q.stem}`);
    assert.doesNotMatch(q.stem,/(पहले|फिर|ज्ञात कीजिए|निकालिए|जोड़िए|जोड़ो|ਪਹਿਲਾਂ|ਫਿਰ|ਕੱਢੋ|ਜੋੜੋ)/u);
    assert.doesNotMatch(q.stem,/[A-Za-z]{3,}/u);
    assert.equal(q.reviewStatus,"HI_PA_REVIEW_CANDIDATE");
    assert.equal(q.options[q.correctIndex],q.answer);
    assert.equal(q.questionBankWritable,false);
    assert.equal(q.testEligible,false);
    assert.equal(q.publiclyPublishable,false);
    assert(q.stimulusSvgs[0].includes(q.stimulus.radar.title));
    assert(q.stimulusSvgs[1].includes(q.stimulus.pie.title));
  }
  }
console.log("DI014_RADAR_PIE_QS_V1",JSON.stringify({questions:result.questions.length,bilingualCandidate:true,lifecycleLocked:true}));
