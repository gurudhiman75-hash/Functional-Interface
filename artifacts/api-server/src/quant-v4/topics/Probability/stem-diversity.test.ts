import assert from "node:assert/strict";
import { listPrb002QuestionEntries } from "./PRB-002";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";
import { preferFreshStem } from "./shared/batch-stems";

const entries = listPrb002QuestionEntries();
for (const cpId of ["PRB-CP-008", "PRB-CP-009"] as const) {
  const group = entries.filter(e => e.cpId === cpId);
  const methods = new Map(group.map(e => [e.qlId, e.solveMode]));
  const families = new Set(methods.values()).size;
  for (const seed of ["stem-audit:0", "stem-audit:1", "stem-audit:2", "stem-audit:3", "stem-audit:4"]) {
    let order: string[] | undefined;
    for (const language of ["en", "hi", "pa"] as const) {
      const request = { packageId: "PRB-002" as const, cpId, count: group.length, language, seed };
      const { questions } = batch(request);
      const ids = questions.map(q => q.questionLanguageId);
      assert.deepEqual(new Set(ids), new Set(methods.keys()));
      if (order) assert.deepEqual(ids, order);
      order = ids;
      assert.equal(new Set(ids.slice(0, families).map(id => methods.get(id))).size, families);
      assert.equal(new Set(questions.map(q => q.stem)).size, group.length, cpId + language + seed);
    }
  }
}

// A fixed request cannot produce arbitrary numbers of distinct variants.
const used = new Set(["One question"]);
let calls = 0;
const fixed = preferFreshStem(used, "original", seed => {
  calls++;
  return { stem: "One  question", seed };
}, q => q.stem);
assert.equal(fixed.seed, "original");
assert(calls > 1 && calls <= 9);
const alternative = preferFreshStem(used, "original", seed =>
  seed === "original" ? "One question" : "Another question", s => s);
assert.equal(alternative, "Another question");
const request = { packageId: "PRB-002", cpId: "PRB-CP-008", questionLanguageId: "PRB-QL-711", count: 6, seed: "forced" };
const forced = batch(request).questions;
assert.equal(forced.length, request.count);
assert(forced.every(q => q.questionLanguageId === request.questionLanguageId));
assert.deepEqual(forced.map(q => q.stem), batch(request).questions.map(q => q.stem));
