import assert from "node:assert/strict";
import { generateDi011QuestionStudioBatch } from "./question-studio-adapter";
import { DI011_TASK_KINDS } from "./mixed-set";

const seenPairs=new Set<string>(),seenTasks=new Set<string>();
for(let i=0;i<240;i++){
  const seed=`DI-011-HI-PA-COVERAGE-${i}`;
  const en=await generateDi011QuestionStudioBatch({language:"en",count:5,seed});
  for(const locale of ["hi","pa"] as const){
    const localized=await generateDi011QuestionStudioBatch({language:locale,count:5,seed});
    assert.equal(localized.generationContext.localizationStatus,"HI_PA_REVIEW_CANDIDATE");
    assert.equal(localized.generationContext.questionBankWritable,false);
    assert.equal(localized.questions.length,en.questions.length);
    for(let n=0;n<en.questions.length;n++){
      const source=en.questions[n]!,candidate=localized.questions[n]!;
      seenTasks.add(candidate.taskKind);
      assert.equal(candidate.taskKind,source.taskKind);
      assert.equal(candidate.correctIndex,source.correctIndex);
      assert.equal(candidate.questionBankWritable,false);
      assert.equal(candidate.testEligible,false);
      assert.equal(candidate.mockTestEligible,false);
      assert.equal(candidate.publiclyPublishable,false);
      assert.match(candidate.stem,locale==="hi"?/[\u0900-\u097F]/u:/[\u0A00-\u0A7F]/u);
      assert(candidate.stem.endsWith("?"),`DI-011 ${locale} stem is not a direct exam question: ${candidate.stem}`);
      assert.doesNotMatch(candidate.stem,/(पहले|फिर|ज्ञात कीजिए|निकालिए|जोड़िए|जोड़ो|ਪਹਿਲਾਂ|ਫਿਰ|ਕੱਢੋ|ਜੋੜੋ)/u);
      assert.doesNotMatch(candidate.stem,/[A-Za-z]{2,}/u);
      assert.doesNotMatch(candidate.explanation,/[A-Za-z]{2,}/u,`DI-011 ${locale} explanation contains English: ${candidate.explanation}`);
      for(const option of candidate.options) assert.doesNotMatch(option,/[A-Za-z]{2,}/u);
      assert.doesNotMatch(candidate.explanation,/The |What |Find |Total =/u);
      assert.match(candidate.stimulus.instruction,locale==="hi"?/[\u0900-\u097F]/u:/[\u0A00-\u0A7F]/u);
      assert(candidate.stimulusSvgs[0].includes(candidate.stimulus.title));
      const sourceAnswer=source.answer,candidateAnswer=candidate.answer;
      if(/^\d|\d:\d/.test(sourceAnswer))assert.equal(candidateAnswer,sourceAnswer);
      else assert.equal(candidate.options[candidate.correctIndex],candidateAnswer);
    }
    seenPairs.add(localized.questionPackages[0]!.stimulus.pairKind);
  }
}
assert.equal(seenPairs.size,5,"DI-011 localization sweep did not reach every mixed representation pair.");
assert.deepEqual([...seenTasks].sort(),[...DI011_TASK_KINDS].sort(),"DI-011 localization sweep did not reach every question type.");
console.log("PASS_DI_011_HI_PA_REVIEW_CANDIDATE",JSON.stringify({seeds:240,pairs:seenPairs.size,tasks:seenTasks.size,lifecycleLocked:true}));
