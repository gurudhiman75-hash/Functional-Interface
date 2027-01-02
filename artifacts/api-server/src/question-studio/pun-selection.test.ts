import assert from "node:assert/strict";
import test from "node:test";
import { checkPunBatch, punKey } from "./pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "./engines/language-v1-pun001-adapter-v1";

const request = { packageId: "PUN-001", language: "pa" as const, count: 27, difficulty: "Medium" };
const key = (q: Record<string, unknown>) => punKey(q.stem, q.options, q.questionId, q.correctIndex);

test("fresh batches avoid previous questions even with a repeated seed", async () => {
  const history: string[] = [];
  for (let i = 0; i < 10; i++) {
    const { questions } = await adapter.generate({
      ...request, seed: "same-seed", punExcludedKeys: [...history],
    });
    assert.equal(questions.length, 27);
    assert.equal(new Set(questions.map(q => q.cpId)).size, 27);
    checkPunBatch(history, questions);
    history.push(...questions.map(key));
  }
  assert.equal(new Set(history).size, 270);
});

test("replay remains deterministic and fresh draws preserve checkpoint selection", async () => {
  const draw = { ...request, canonicalProblemId: "PUN-001-CP009", seed: "fixed" };
  const original = await adapter.generate(draw);
  assert.deepEqual(await adapter.generate(draw), original);
  const history = original.questions.map(key);
  const next = await adapter.generate({ ...draw, punExcludedKeys: history });
  assert.ok(next.questions.every(q => q.cpId === draw.canonicalProblemId));
  checkPunBatch(history, next.questions);
});

test("concurrent and shuffled copies fail while different pairs remain eligible", () => {
  const q = { stem: "ਸਹੀ ਜੋੜਾ ਚੁਣੋ।", options: ["A", "B", "C", "D"] };
  const shuffled = { stem: " ਸਹੀ  ਜੋੜਾ ਚੁਣੋ।", options: [...q.options].reverse() };
  assert.throws(() => checkPunBatch([key(q)], [shuffled]), { statusCode: 409 });
  assert.throws(() => checkPunBatch([], [q, shuffled]), { statusCode: 409 });
  checkPunBatch([key(q)], [{ ...q, options: ["E", "F", "G", "H"] }]);
});

test("CP015 respects difficulty, exclusions and small family limits",async()=>{
  const canonicalProblemId="PUN-001-CP015";
  for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
    const input={...request,canonicalProblemId,difficulty,count:50,seed:"cp015-language"};
    const first=await adapter.generate(input);
    assert.deepEqual(first,await adapter.generate(input));
    const history=first.questions.map(key);
    assert.equal(new Set(history).size,50);
    assert(first.questions.every(q=>q.cpId===canonicalProblemId && q.manualApprovalRequired===true &&
      (difficulty==="Mixed" || q.difficulty===difficulty)));
    const second=await adapter.generate({...input,count:25,punExcludedKeys:history});
    checkPunBatch(history,second.questions);
  }
  const small={...request,canonicalProblemId:canonicalProblemId+"-F23",difficulty:"Easy",count:12};
  const batch=await adapter.generate(small);
  assert.equal(new Set(batch.questions.map(key)).size,12);
  await assert.rejects(adapter.generate({...small,count:13}),/No unused/);
  await assert.rejects(adapter.generate({...small,count:1,punExcludedKeys:batch.questions.map(key)}),/No unused/);
});

for(const [cp,capacities] of [
  ["PUN-001-CP006",[138,138,138,57,72,360,138,912,52,72,52,52,52,52,52,52,52,52,52]],
  ["PUN-001-CP007",[95,95,95,52,95,95,52,2473,4440,52,52,52,52,52,52,52,52,52]],
  ["PUN-001-CP016",[13,13,84,15,15,95,96,132,60,107,95,52,52,52,52,52,52,52,52,52,84,168]],
  ["PUN-001-CP017",[28,28,50,100,20,20,10,10,10,21,26,10,72,80,52,60,52,52,52,52,100,75,220,105,52,52,52,52,60,64,52,64]],
  ["PUN-001-CP018",[10,14,44,15,37,14,12,10,20,10,52,216,10,176,64,64,64,64,64,56,56,56,52,52,52,20,52]],
  ["PUN-001-CP019",[96,96,96,52,52,96,52,52,52,52,52,52,446,446,52]],
  ["PUN-001-CP020",[...Array.from({length:22},()=>52),640,620,620,620,80,80,112,292]],
] as const){
test(cp+" selects each family without repeating stems and exhausts cleanly",async()=>{
  for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
    const input={...request,canonicalProblemId:cp,difficulty,count:50,seed:cp+"-review"};
    const first=await adapter.generate(input);
    assert.deepEqual(first,await adapter.generate(input));
    const history=first.questions.map(key);
    assert.equal(new Set(history).size,50);
    assert(first.questions.every(q=>q.cpId===cp && q.manualApprovalRequired===true &&
      (difficulty==="Mixed" || q.difficulty===difficulty)));
    checkPunBatch(history,(await adapter.generate({...input,count:25,punExcludedKeys:history})).questions);
  }

  const stems=new Set<string>();
  for(const [i,n] of capacities.entries()){
    const id="F"+String(i+1).padStart(2,"0");
    const input={...request,canonicalProblemId:cp+"-"+id,difficulty:"Mixed",seed:cp+"-exhaust"};
    const history:string[]=[];
    while(history.length<n){
      const count=Math.min(50,n-history.length);
      const {questions}=await adapter.generate({...input,count,punExcludedKeys:[...history]});
      assert.equal(questions.length,count);
      checkPunBatch(history,questions);
      for(const q of questions){
        assert.equal(q.familyId,id);
        stems.add(String(q.stem));
        history.push(key(q));
      }
    }
    await assert.rejects(adapter.generate({...input,count:1,punExcludedKeys:history}),/No unused/);
  }
  assert.equal(stems.size,Array.from<number>(capacities).reduce((total,n)=>total+n,0));
});
}


test("CP001 saved keys survive changed distractors and shuffled ordering exercises", () => {
  const q = { questionId:"PUN-001-CP001-F01-example", stem:"‘ੳ’ ਤੋਂ ਬਾਅਦ?", options:["ਖ","ਅ","ਹ","ਸ"], correctIndex:1 };
  assert.throws(() => checkPunBatch([key(q)], [{...q,options:["ਕ","ਸ","ੲ","ਅ"],correctIndex:3}]), {statusCode:409});
  const order = {...q,questionId:"PUN-001-CP001-F16-example"};
  assert.equal(key({...order,stem:"‘ਕ, ਖ, ਗ, ਘ’"}),key({...order,stem:"‘ਗ, ਘ, ਕ, ਖ’"}));
  const example = {...q,questionId:"PUN-001-CP001-F38-example",stem:"ਸਾਂਝਾ ਲਗਾਖਰ?",options:["ਕੱਦ","ਸੱਟ","ਜਲ","ਫਲ"]};
  assert.notEqual(key(example),key({...example,correctIndex:0}));
  assert.equal(key(example),key({...example,options:["ਸੱਟ","ਘਰ","ਕਰਮ","ਕਮਲ"],correctIndex:0}));
});

test("CP020 covers the full mixed pool even after a difficulty runs out",async()=>{
  const input={...request,canonicalProblemId:"PUN-001-CP020",difficulty:"Mixed",seed:"origins"};
  const history:string[]=[];
  const stems=new Set<string>();
  while(history.length<4208){
    const count=Math.min(50,4208-history.length);
    const {questions}=await adapter.generate({...input,count,punExcludedKeys:[...history]});
    assert.equal(questions.length,count);
    checkPunBatch(history,questions);
    history.push(...questions.map(key));
    for(const q of questions) stems.add(String(q.stem));
  }
  assert.equal(stems.size,4208);
  await assert.rejects(adapter.generate({...input,count:1,punExcludedKeys:history}),/No unused/);
});

test("CP020 avoids reuse of vocabulary across families while alternatives remain",async()=>{
  for(const difficulty of ["Mixed","Easy","Medium","Hard"]){
    for(let i=0;i<12;i++){
      const input={...request,canonicalProblemId:"PUN-001-CP020",difficulty,count:50,seed:"vocab-"+i};
      const {questions}=await adapter.generate(input);
      const ids=questions.flatMap(q=>q.authorityIds as string[]);
      assert.equal(questions.length,50);
      assert.equal(new Set(ids).size,ids.length,difficulty+" "+i);
    }
  }
});

test("Punjabi QL preview and partial batches respect existing history", async () => {
  const { previewPunFamilyV1 } = await import("./engines/language-v1-pun001-adapter-v1");
  for (const suffix of ["CP003-F03", "CP015-F19", "CP015-F23", "CP018-F01"]) {
    const capacity = suffix === "CP015-F19" ? 52 : suffix === "CP018-F01" ? 10 : 12;
    const input = { ...request, canonicalProblemId: "PUN-001-" + suffix, difficulty: "Mixed", count: 5 };
    assert.equal((await previewPunFamilyV1(input)).availableThisBatch, Math.min(50,capacity));
    const history = (await adapter.generate(input)).questions.map(key);
    const next = { ...input, count: 50, punExcludedKeys: history, punAllowPartial: true };
    assert.equal((await previewPunFamilyV1(next)).availableThisBatch, capacity - 5);
    const rest = await adapter.generate(next);
    assert.equal(rest.questions.length, capacity - 5);
    checkPunBatch(history, rest.questions);
    assert.equal((await previewPunFamilyV1({ ...next, punExcludedKeys: history.concat(rest.questions.map(key)) })).availableThisBatch, 0);
  }
});

test("all Punjabi QLs support two fresh five-question batches at their advertised levels", async () => {
  const { punFamilyCatalogV1 } = await import("./engines/language-v1-pun001-adapter-v1");
  const catalog = punFamilyCatalogV1();
  assert.equal(new Set(catalog.map(row => row.id)).size, 562);
  for (const {id, difficulties} of catalog) {
    assert(difficulties.length > 0, id);
    for (const difficulty of difficulties) {
      const input = { ...request, questionLanguageId: id, difficulty, count: 5, seed: "repeatable-ql" };
      const history: string[] = [];
      for (let pass = 0; pass < 2; pass++) {
        const { questions } = await adapter.generate({ ...input, punExcludedKeys: history.slice() });
        assert.equal(questions.length, 5, id);
        checkPunBatch(history, questions);
        for (const q of questions) {
          assert.equal(q.patternId, id);
          assert.equal(q.difficulty, difficulty);
          assert.equal(q.manualApprovalRequired, true);
          assert.equal(q.publiclyPublishable, false);
          history.push(key(q));
        }
      }
    }
  }
});

test("Punjabi finite families exhaust without repeated stems or replacement choices",async()=>{
 const {punFamilyCatalogV1}=await import("./engines/language-v1-pun001-adapter-v1");
 const catalog=punFamilyCatalogV1();
 const stems=new Set<string>();
 const canonical=(text:unknown)=>String(text).normalize("NFC").trim().replace(/\s+/gu," ");
 const capacities:Record<string,number>={
  "PUN-001-CP001-F37":52,
  "PUN-001-CP005-F21":52,
  "PUN-001-CP006-F13":52,
  "PUN-001-CP006-F16":52,
  "PUN-001-CP008-F11":52,
  "PUN-001-CP008-F12":52,
  "PUN-001-CP008-F15":52,
  "PUN-001-CP008-F16":52,
  "PUN-001-CP014-F09":52,
  "PUN-001-CP014-F10":52,
  "PUN-001-CP014-F17":52,
  "PUN-001-CP015-F15":52,
  "PUN-001-CP015-F16":52,
  "PUN-001-CP015-F17":52,
  "PUN-001-CP015-F18":52,
  "PUN-001-CP015-F19":52,
  "PUN-001-CP016-F19":52,
  "PUN-001-CP017-F15":52,
  "PUN-001-CP017-F17":52,
  "PUN-001-CP017-F18":52,
  "PUN-001-CP017-F19":52,
  "PUN-001-CP017-F20":52,
  "PUN-001-CP017-F25":52,
  "PUN-001-CP017-F27":52,
  "PUN-001-CP017-F28":52,
  "PUN-001-CP017-F31":52,
  "PUN-001-CP018-F11":52,
  "PUN-001-CP019-F12":52,
  "PUN-001-CP019-F15":52,
  "PUN-001-CP014-F02":52,
  "PUN-001-CP007-F04":52,"PUN-001-CP007-F07":52,"PUN-001-CP007-F10":52,
  "PUN-001-CP015-F11":52,
  "PUN-001-CP003-F13":52,
  "PUN-001-CP005-F09":52,
  "PUN-001-CP005-F14":52,
  "PUN-001-CP005-F15":52,
  "PUN-001-CP005-F16":52,
  "PUN-001-CP005-F17":52,
  "PUN-001-CP005-F20":52,
  "PUN-001-CP006-F09":52,
  "PUN-001-CP006-F11":52,
  "PUN-001-CP006-F12":52,
  "PUN-001-CP007-F13":52,
  "PUN-001-CP007-F15":52,
  "PUN-001-CP007-F17":52,
  "PUN-001-CP007-F18":52,
  "PUN-001-CP008-F09":52,
  "PUN-001-CP008-F13":52,
  "PUN-001-CP008-F14":52,
  "PUN-001-CP008-F17":52,
  "PUN-001-CP009-F10":52,
  "PUN-001-CP009-F11":52,
  "PUN-001-CP014-F11":52,
  "PUN-001-CP014-F12":52,
  "PUN-001-CP014-F14":52,
  "PUN-001-CP017-F26":52,
  "PUN-001-CP020-F04":52,
  "PUN-001-CP001-F08":52,
  "PUN-001-CP001-F09":52,
  "PUN-001-CP001-F15":30,
  "PUN-001-CP003-F16":52,
  "PUN-001-CP003-F17":52,
  "PUN-001-CP004-F10":52,
  "PUN-001-CP005-F18":60,
  "PUN-001-CP005-F19":56,
  "PUN-001-CP006-F14":52,
  "PUN-001-CP006-F15":52,
  "PUN-001-CP006-F17":52,
  "PUN-001-CP007-F11":52,
  "PUN-001-CP007-F12":52,
  "PUN-001-CP006-F18":52,
  "PUN-001-CP006-F19":52,
  "PUN-001-CP007-F14":52,
  "PUN-001-CP007-F16":52,
  "PUN-001-CP009-F09":52,
  "PUN-001-CP010-F09":52,
  "PUN-001-CP011-F09":52,
  "PUN-001-CP012-F09":51,
  "PUN-001-CP017-F16":60,
  "PUN-001-CP017-F29":60,
  "PUN-001-CP017-F30":64,
  "PUN-001-CP017-F32":64,
  "PUN-001-CP018-F23":52,
  "PUN-001-CP018-F24":52,
  "PUN-001-CP018-F25":52,
  "PUN-001-CP018-F27":52,
  "PUN-001-CP019-F04":52,
  "PUN-001-CP019-F10":52,
  "PUN-001-CP019-F11":52,
  "PUN-001-CP023-F16":52,
  "PUN-001-CP026-F13":52,
 };
 for(const [id,capacity] of Object.entries(capacities)){
  const family=catalog.find(item=>item.id===id)!;
  const input={...request,canonicalProblemId:id,difficulty:family.difficulties[0]!,seed:"finite-audit"};
  const history:string[]=[], notes=new Set<string>(), pairs=new Set<string>();
  while(history.length<capacity){
   const count=Math.min(50,capacity-history.length);
   const {questions}=await adapter.generate({...input,count,punExcludedKeys:[...history]});
   assert.equal(questions.length,count);
   for(const q of questions){
    const prompt=canonical(q.stem),note=canonical(q.explanation);
    assert(!stems.has(prompt),id+" "+prompt);
    assert(note && !notes.has(note),id+" "+note);
    const refs=q.authorityIds as string[];
    if(refs.length===2){
     const pair=[...refs].sort().join("|");
     assert(!pairs.has(pair),id+" "+pair);
     pairs.add(pair);
    }
    assert.equal(new Set((q.options as string[]).map(canonical)).size,4);
    assert.equal(q.publiclyPublishable,false);
    assert.equal(q.manualApprovalRequired,true);
    history.push(key(q));stems.add(prompt);notes.add(note);
   }
  }
  await assert.rejects(adapter.generate({...input,seed:"different",count:1,punExcludedKeys:history}),{statusCode:409});
 }
});
