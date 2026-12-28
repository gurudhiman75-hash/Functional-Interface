import assert from "node:assert/strict";
import test from "node:test";
import { checkPunBatch, punKey } from "./pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "./engines/language-v1-pun001-adapter-v1";

const request = { packageId: "PUN-001", language: "pa" as const, count: 25, difficulty: "Medium" };
const key = (q: Record<string, unknown>) => punKey(q.stem, q.options, q.questionId, q.correctIndex, q.authorityIds, q.generationSeed);

test("fresh batches avoid previous questions even with a repeated seed", async () => {
  const history: string[] = [];
  for (let i = 0; i < 10; i++) {
    const { questions } = await adapter.generate({
      ...request, seed: "same-seed", punExcludedKeys: [...history],
    });
    assert.equal(questions.length, 25);
    assert.equal(new Set(questions.map(q => q.cpId)).size, 23);
    checkPunBatch(history, questions);
    history.push(...questions.map(key));
  }
  assert.equal(new Set(history).size, 250);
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
  ["PUN-001-CP016",[13,13,60,15,15,47,48,44,60,59,47,12,16,16,12,12,16,16,8,30,28,56]],
  ["PUN-001-CP017",[28,28,50,100,20,20,5,10,10,21,26,10,72,80,12,24,12,16,16,20,20,15,60,60,16,12,8,32,30,32,16,32]],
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

test("CP002 fresh mixed runs rotate all eight families with deterministic replay", async () => {
  const history:string[]=[];
  for(let i=0;i<10;i++) {
    const req={...request,canonicalProblemId:"PUN-001-CP002",difficulty:"Mixed",seed:"history-"+i,punExcludedKeys:[...history]};
    const batch=await adapter.generate(req);
    assert.deepEqual(batch,await adapter.generate(req));
    const counts=new Map<string,number>();
    for (const q of batch.questions) {
      const id=String(q.familyId);
      counts.set(id,(counts.get(id)??0)+1);
    }
    assert.equal(counts.size,8);
    assert.equal(Math.min(...counts.values()),3);
    assert.equal(Math.max(...counts.values()),4);
    checkPunBatch(history,batch.questions);
    history.push(...batch.questions.map(key));
  }
  assert.equal(new Set(history).size,250);
});

test("CP002 rewording a target or changing its distractors cannot refuel a family",async()=>{
  for(const [family,difficulty,size] of [["F01","Easy",375],["F02","Medium",252],["F03","Medium",252],["F06","Medium",375],["F08","Medium",123]] as const) {
    const history:string[]=[];
    const req={...request,canonicalProblemId:"PUN-001-CP002-"+family,difficulty,seed:"finite",punExcludedKeys:history};
    while(history.length<size) {
      const {questions}=await adapter.generate({...req,count:Math.min(50,size-history.length)});
      checkPunBatch(history,questions);
      history.push(...questions.map(key));
    }
    assert.equal(new Set(history).size,size);
    await assert.rejects(adapter.generate({...req,count:1}),{statusCode:409});
  }
});

test("CP002 preserves a spelling pair across verdicts and detects a concurrent edit",()=>{
  const q={questionId:"PUN-001-CP002-F07-x",authorityIds:["a","b"],stem:"1",generationSeed:1};
  assert.throws(()=>checkPunBatch([key(q)],[{...q,authorityIds:["b","a"],stem:"2",generationSeed:10}]),{statusCode:409});
});


test("CP003 source keys ignore distractor and pair order",()=>{
  const q={questionId:"PUN-001-CP003-F10-example",authorityIds:["a","b"],stem:"first",options:["A","B","C","D"],correctIndex:0};
  assert.throws(()=>checkPunBatch([key(q)],[{...q,authorityIds:["b","a"],stem:"second",options:["D","C","B","A"],correctIndex:3}]),{statusCode:409});
  assert.notEqual(key(q),key({...q,authorityIds:["a","c"]}));
});

test("CP003 accumulated fresh history, all modes and fixed-family exhaustion",async()=>{
  for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
    const history:string[]=[];
    const families=new Set<string>();
    for(let i=0;i<10;i++){
      const req={...request,canonicalProblemId:"PUN-001-CP003",difficulty,seed:"cp003-audit-"+i,punExcludedKeys:[...history]};
      const batch=await adapter.generate(req);
      assert.equal(batch.questions.length,25);
      assert.deepEqual(batch,await adapter.generate(req));
      checkPunBatch(history,batch.questions);
      for(const q of batch.questions){
        assert.equal(q.cpId,"PUN-001-CP003");
        if(difficulty!=="Mixed")assert.equal(q.difficulty,difficulty);
        families.add(String(q.familyId));
        history.push(key(q));
      }
    }
    assert.equal(new Set(history).size,250);
    if(difficulty==="Mixed")for(let i=1;i<=12;i++)assert(families.has("F"+String(i).padStart(2,"0")));
  }
  const req={...request,canonicalProblemId:"PUN-001-CP003-F03",difficulty:"Easy",count:4,seed:"cp003-f03",punExcludedKeys:[] as string[]};
  const batch=await adapter.generate(req);
  assert.equal(new Set(batch.questions.map(key)).size,4);
  await assert.rejects(adapter.generate({...req,count:1,punExcludedKeys:batch.questions.map(key)}),{statusCode:409});
});
