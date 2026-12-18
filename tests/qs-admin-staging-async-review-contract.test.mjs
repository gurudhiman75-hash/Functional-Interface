import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const load=(p)=>readFileSync(p,"utf8");
const page=load("artifacts/admin-app/src/pages/content/QuestionStudioCockpitPage.tsx");
const api=load("artifacts/admin-app/src/features/question-studio/api.ts");
const server=load("artifacts/api-server/src/routes/admin-question-studio.ts");

test("sync Generate remains default unless production chapter review is explicitly opted in",()=>{
  assert.match(page,/VITE_QUESTION_STUDIO_ASYNC_STAGING === 'true'/);
  assert.match(page,/VITE_QUESTION_STUDIO_ASYNC_PRODUCTION_CHAPTER === 'true'/);
  const flags=page.match(/^const (?:STAGING_ASYNC_ENABLED|CHAPTER_ASYNC_ENABLED|ASYNC_ENABLED) = .+;$/gm);
  assert.equal(flags?.length,3,"both independent flags and their combined availability must be declared");
  const initial=page.match(/asyncPreference, setStagingAsyncSelected\] = useState\(([^)]+)\)/)?.[1];
  assert.ok(initial,"missing initial async selection");
  for(const [staging,chapter,available,selected] of [
    [undefined,undefined,false,false],
    ['true',undefined,true,false],
    [undefined,'true',true,true],
    ['true','true',true,true],
    ['false','false',false,false],
    ['true','TRUE',true,false],
  ]){
    const result=runInNewContext(flags.join('\n').replaceAll('import.meta.env','buildEnv')+
      `\n({available: ASYNC_ENABLED, selected: ${initial}})`,{buildEnv:{
        VITE_QUESTION_STUDIO_ASYNC_STAGING:staging,
        VITE_QUESTION_STUDIO_ASYNC_PRODUCTION_CHAPTER:chapter,
      }});
    assert.equal(result.available,available);
    assert.equal(result.selected,selected);
  }
  assert.ok(page.includes('const result = await generate({'));
  assert.match(api,/\/admin\/question-studio\/runs['"]/);
  assert.match(page,/enqueueQuestionStudioStagingRun\(asyncInput,/);
  assert.match(api,/\/admin\/question-studio\/runs\/async-staging/);
  assert.match(api,/'Idempotency-Key': idempotencyKey/);
  assert.match(page,/stagingAsyncRetry\.current\.get\(signature\)/);
  assert.match(page,/stagingAsyncRetry\.current\.clear\(\)/);
});

test("staging async uses the selected package runtime and keeps synchronous Generate unchanged",()=>{
  assert.match(page,/const asyncInput: CreateGenerationRunInput = \{ \.\.\.input, language, runtimeMode: activePackage\.runtimeMode \}/);
  assert.match(page,/const signature = JSON\.stringify\(asyncInput\)/);
  assert.match(page,/enqueueQuestionStudioStagingRun\(asyncInput, key\)/);
  assert.match(api,/runtimeMode: input\.runtimeMode/);
  assert.doesNotMatch(api,/runtimeMode: 'review-only'/);
  assert.ok(page.includes('const result = await generate({'));
  assert.match(page,/caught\.code/);
});

test("async request uses the canonical worker compute envelope",()=>{
  assert.match(api,/request,\s*count: input\.count,\s*selectedCpIds: input\.cpIds \?\? \[\]/);
  for(const property of ["engineId","packageId","exam","subject","topic","subtopic","language","difficulty","count","runtimeMode"]){
    assert.match(api,new RegExp(property.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+":"),"missing canonical request "+property);
  }
});

test("progress polling refreshes Review without creating a second run",()=>{
  assert.match(page,/getQuestionStudioRunProgress\(runId\)/);
  assert.match(page,/setStagingAsyncRun\(progress\)/);
  assert.match(page,/await refreshReviewPage\(\)/);
  assert.match(page,/setWorkspaceView\('review'\)/);
  assert.match(page,/window\.clearTimeout\(timer\)/);
});

test("server Review filtering accepts legacy flat and async nested snapshots",()=>{
  for(const key of ["subject","topic","subtopic","packageId","exam"]){
    assert.ok(server.includes(`COALESCE(r.request_snapshot ->> '${key}', r.request_snapshot -> 'request' ->> '${key}')`),
      `missing nested request fallback for ${key}`);
  }
  assert.match(server,/router\.get\("\/review-page"/);
});


test("Punjab GK stays selectable and uses standard generation without resetting the queue preference", () => {
  const selectors = page.slice(page.indexOf("const subjects ="), page.indexOf("const reviewSubjects ="))
    + page.slice(page.indexOf("const subjectPackages ="), page.indexOf("const mainTopics ="));
  const mode = page.slice(page.indexOf("const queueAvailable ="), page.indexOf("const [selectedQl,"));
  const pgk = { packageId: "PGK-001", subject: "Static GK", productionReleaseAuthorized: true };
  const queued = { packageId: "example", subject: "English", productionReleaseAuthorized: false };
  const context = {
    enabledPackages: [pgk, queued], subject: pgk.subject,
    useMemo: fn => fn(), sortSubjects: list => list, packageSubject: entry => entry.subject,
    isProductionChapterPackage: entry => !entry.productionReleaseAuthorized,
    CHAPTER_ASYNC_ENABLED: true, asyncPreference: true, fullCoverage: false,
  };
  const result = runInNewContext(selectors + "\n({ subjects, subjectPackages })", context);
  assert.ok(result.subjects.includes("Static GK"));
  assert.equal(result.subjectPackages[0], pgk);
  function selected(activePackage, overrides = {}) {
    return runInNewContext(mode + "\nstagingAsyncSelected", { ...context, activePackage, ...overrides });
  }
  assert.equal(selected(queued), true);
  assert.equal(selected(pgk), false);
  assert.equal(selected(queued), true);
  assert.equal(selected(queued, { asyncPreference: false }), false);
  assert.equal(selected(queued, { fullCoverage: true }), false);
  assert.equal(selected(undefined), false);
  assert.equal(selected(pgk, { CHAPTER_ASYNC_ENABLED: false }), true);
  assert.match(page, /ASYNC_ENABLED && queueAvailable &&/);
});
