import assert from "node:assert/strict";
import { languageV1QuestionStudioAdapter } from "./language-v1-adapter";
import { ENG003_QUESTION_STUDIO_PACKAGE_ID_V1 } from "./language-v1-eng003-cp001-adapter-v1";

// A whole-chapter Grammar Fillers batch, sent the way the main Generate page sends
// it: the package's own topic and subtopic, and no checkpoint, rule or QL.
const pkg = languageV1QuestionStudioAdapter.listPackages().find((entry) => entry.packageId === ENG003_QUESTION_STUDIO_PACKAGE_ID_V1);
assert.ok(pkg);
const base = {
  engineId: "language-v1" as const, packageId: ENG003_QUESTION_STUDIO_PACKAGE_ID_V1, subject: "English",
  topic: pkg.topic, subtopic: pkg.subtopic, language: "en" as const,
};
const cps = new Set(pkg.cpIds);

for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  for (const count of [1, 5, 13, 26, 50]) {
    const result = await languageV1QuestionStudioAdapter.generate({ ...base, difficulty, count, seed: `mix:${difficulty}:${count}` });
    assert.equal(result.questions.length, count);
    for (const question of result.questions) {
      assert.ok(cps.has(String(question.cpId)), `unexpected checkpoint ${String(question.cpId)}`);
      assert.equal((question.options as unknown[]).length, 4);
    }
    if (count >= 13) assert.equal(new Set(result.questions.map((q) => String(q.cpId))).size, 13);
    assert.equal(new Set(result.questions.map((q) => String(q.questionId))).size, count);
  }
}

// Unseeded and seeded draws are deterministic.
const a = await languageV1QuestionStudioAdapter.generate({ ...base, difficulty: "Medium", count: 10 });
const b = await languageV1QuestionStudioAdapter.generate({ ...base, difficulty: "Medium", count: 10 });
assert.deepEqual(a.questions.map((q) => q.questionId), b.questions.map((q) => q.questionId));

// An explicit checkpoint still goes to that checkpoint only.
const cp004 = await languageV1QuestionStudioAdapter.generate({ ...base, canonicalProblemId: "ENG-003-CP004", difficulty: "Medium", count: 5, seed: "single" });
assert.ok(cp004.questions.every((q) => q.cpId === "ENG-003-CP004"));

await assert.rejects(() => languageV1QuestionStudioAdapter.generate({ ...base, difficulty: "Medium", count: 51 }), /between 1 and 50/);

console.log("ENG-003 whole-chapter Question Studio batch tests passed.");
