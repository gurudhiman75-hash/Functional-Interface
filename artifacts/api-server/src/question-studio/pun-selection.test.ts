import assert from "node:assert/strict";
import test from "node:test";
import { checkPunBatch, punKey } from "./pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "./engines/language-v1-pun001-adapter-v1";

const request = { packageId: "PUN-001", language: "pa" as const, count: 25, difficulty: "Medium" };
const key = (q: Record<string, unknown>) => punKey(q.stem, q.options);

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
