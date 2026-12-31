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
  const small={...request,canonicalProblemId:canonicalProblemId+"-F23",difficulty:"Easy",count:4};
  const batch=await adapter.generate(small);
  assert.equal(new Set(batch.questions.map(key)).size,4);
  await assert.rejects(adapter.generate({...small,count:5}),/No unused/);
  await assert.rejects(adapter.generate({...small,count:1,punExcludedKeys:batch.questions.map(key)}),/No unused/);
});

for(const [cp,capacities] of [
  ["PUN-001-CP006",[138,138,138,57,72,360,138,912,35,72,39,35,8,16,16,16,16,16,16]],
  ["PUN-001-CP007",[95,95,95,42,95,95,37,2473,4440,8,16,16,16,16,16,16,16,16]],
  ["PUN-001-CP016",[13,13,84,15,15,95,96,132,60,107,95,36,48,48,36,36,36,32,16,30,84,168]],
  ["PUN-001-CP017",[28,28,50,100,20,20,5,10,10,21,26,10,72,80,12,24,12,16,16,20,100,75,220,105,16,12,8,32,30,32,16,32]],
  ["PUN-001-CP018",[4,14,44,15,37,14,12,10,20,6,36,216,6,176,64,64,64,64,64,40,40,40,44,15,14,20,20]],
  ["PUN-001-CP019",[96,96,96,12,48,96,48,48,48,24,24,20,446,446,32]],
  ["PUN-001-CP020",[...Array.from({length:22},(_,i)=>i===3?8:32),640,620,620,620,80,80,112,292]],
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
  while(history.length<3744){
    const count=Math.min(50,3744-history.length);
    const {questions}=await adapter.generate({...input,count,punExcludedKeys:[...history]});
    assert.equal(questions.length,count);
    checkPunBatch(history,questions);
    history.push(...questions.map(key));
    for(const q of questions) stems.add(String(q.stem));
  }
  assert.equal(stems.size,3744);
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
