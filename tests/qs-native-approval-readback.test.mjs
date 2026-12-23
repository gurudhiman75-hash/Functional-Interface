import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { runInNewContext } from 'node:vm';

const root = 'artifacts/admin-app/src/';
const page = readFileSync(root+'pages/content/QuestionStudioCockpitPage.tsx','utf8');
const action = stripTypeScriptTypes(page.slice(page.indexOf('  async function approveAllLanguages('),
  page.indexOf('  const checkedForAllLanguages')));
const badge = readFileSync(root+'features/question-studio/NativeLanguageStatus.tsx','utf8');
const states = runInNewContext(stripTypeScriptTypes(badge.slice(badge.indexOf('function nativeLanguageStates('),
  badge.indexOf('const LABEL'))) + '\nnativeLanguageStates');

async function approve(change = {}) {
  const item = {id:'item',currentVersionNumber:1,generationRunId:'run'};
  const calls = [];
  const noop = () => {};
  const result = {};
  const context = {
    item, canReview:true, updating:false, batchReviewBusy:false, groupedApprovalInFlight:{current:false},
    loadingReviewPage:false, revisingItemId:null, reviewRuns:[{id:'run'}], itemStem:()=> 'Question',
    allLanguageCandidate:()=>({itemId:item.id,expectedVersion:1,languages:['pa']}),
    setBatchReviewBusy:noop,setAllLanguageFailures:noop,setSelectedIds:noop,setBatchSelection:noop,
    setLanguageApprovalRefresh:noop,setGroupedFeedback:f=>{result.feedback=f;},
    LANGUAGE_LABELS:{en:'English',pa:'Punjabi'},showToast:{success:noop,info:noop,error:noop},
    refreshReviewPage:noop,reportRead:read=>{result.saved=read;},
    approveQuestionStudioAllLanguages:async()=>{
      calls.push('write');
      return {results:[{ok:true,itemId:'item',approved:[{language:'pa',revision:1}]}]};
    },
    getQuestionStudioNativeEditorial:async(id,version)=>{
      calls.push('read');
      return {itemId:id,version,locales:[{language:'pa',revision:1,status:'approved'}],...change};
    },
  };
  await runInNewContext(action+'\napproveAllLanguages([item])',context);
  assert.deepEqual(calls,['write','read']);
  return result;
}

test('English and Punjabi approval is confirmed from the saved revision without requiring Hindi',async()=>{
  const result=await approve();
  assert.equal(result.feedback.state,'saved');
  assert.match(result.feedback.message,/English · Punjabi/);
  const badge=states({nativeDecisions:{pa:result.saved.locales[0].status},
    savedNativeReview:{variants:[{language:'pa',status:'verified'}]}},['en','hi','pa']);
  assert.equal(badge[0].state,'missing');
  assert.equal(badge[1].state,'approved');
});
test('no false confirmation or automatic second write on stale, missing or unapproved records',async()=>{
  for(const change of [{version:2},{itemId:'another'},{locales:[]},
    {locales:[{language:'pa',status:'draft',revision:1}]},{locales:[{language:'pa',status:'approved',revision:2}]}]){
    const result=await approve(change);
    assert.equal(result.feedback.state,'error');
    assert.equal(result.saved,undefined);
  }
});
