import assert from "node:assert/strict";
import { DistinctQuestions, pickDistinctQuestions, questionContentKeys } from "./distinct-questions";
import { executeUniversalStudioCompute } from "./universal-executor";

const question = (stem: string, options: string[], correctIndex = 0, extra = {}) => ({ stem, options, correctIndex, explanation: "", ...extra });
const same = (a: Record<string, unknown>, b: Record<string, unknown>) => questionContentKeys(a).some((key) => questionContentKeys(b).includes(key));

assert.ok(same(question("Find 2 + 2.", ["4", "5", "6", "7"]), question("Find  2 + 2.", ["7", "6", "5", "4"], 3)), "shuffled options are the same question");
assert.ok(same(question("Find 2 + 2.", ["4", "5", "6", "7"]), question("Find 2 + 2.", ["4", "8", "9", "1"])), "other wrong options are still the same question");
assert.ok(!same(question("Read the passage and answer.", ["A", "B"], 0, { passage: "one" }), question("Read the passage and answer.", ["A", "B"], 0, { passage: "two" })), "different passages differ");

for (const field of ["statements", "sharedPrompt", "media"]) {
  assert.ok(!same(question("What is x?", ["A", "B"], 0, { [field]: ["one"] }), question("What is x?", ["A", "B"], 0, { [field]: ["two"] })), `${field} is part of the question`);
}
assert.ok(!same(question("Next: XXx, XxX, ?", ["a", "b"]), question("Next: XxX, XXx, ?", ["a", "b"])), "capitals matter in letter series");

const closed = [question("Q1", ["a", "b"]), question("Q2", ["a", "b"])];
const picked = await pickDistinctQuestions({ count: 5, first: [...closed, ...closed], distinct: new DistinctQuestions(), more: async () => closed });
assert.equal(picked.length, 2, "a closed pool is never padded with copies");
const avoid = questionContentKeys(closed[0]!);
const fresh = await pickDistinctQuestions({ count: 1, first: closed, distinct: new DistinctQuestions(avoid), more: async () => [] });
assert.equal(fresh[0]!.stem, "Q2", "unseen questions come first");
const reused = await pickDistinctQuestions({ count: 2, first: closed, distinct: new DistinctQuestions(avoid), more: async () => [] });
assert.equal(reused.length, 2, "saved questions are used again only when nothing else is left");

// Real chapters that used to repeat inside one batch.
const run = (packageId: string, cpId: string, difficulty: string, count: number, engineId = "quant-v4") => executeUniversalStudioCompute({
  request: { engineId, packageId, language: "en", count, difficulty, seed: `distinct:${cpId}`, canonicalProblemId: cpId, exam: "SSC CGL Tier 1" } as never,
  count, selectedCpIds: [cpId],
});
for (const [packageId, cpId, difficulty, engineId] of [
  ["GEO-001", "GEO-CP-004", "Easy"], ["TMW-001", "TMW-CP-012", "Medium"], ["SRI-001", "SRI-CP-001", "Medium"],
  ["TRG-001", "TRG-CP-004", "Easy"], ["CAE-001", "CAE-CP-001", "Medium", "reasoning-v1"],
] as const) {
  try {
    const { questions } = await run(packageId, cpId, difficulty, 10, engineId);
    assert.equal(new Set(questions.map((entry) => questionContentKeys(entry)[0])).size, 10, `${cpId} repeated a question`);
  } catch (error) {
    assert.equal((error as { code?: string }).code, "NOT_ENOUGH_DISTINCT_QUESTIONS", `${cpId}: ${(error as Error).message}`);
    console.log((error as Error).message);
  }
}
console.log("distinct questions passed");
process.exit(0);
