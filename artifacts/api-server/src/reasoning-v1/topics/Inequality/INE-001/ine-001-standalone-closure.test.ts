import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import {
  INE_001_CHECKPOINT_IDS,
  INE_001_CONTENT_CLOSURE,
  INE_001_PERMANENT_QL_IDS,
  INE_001_QL_AUTHORITIES,
} from "./ine-001-authority";
import {
  INE_001_QUESTION_STUDIO_PACKAGE,
  generateIne001QuestionStudioBatch,
} from "./question-studio-integration";
import { generateIne001Question } from "./ine-001-runtime";

assert.equal(INE_001_CONTENT_CLOSURE.permanentQlCount, 10);
assert.deepEqual([...INE_001_PERMANENT_QL_IDS], [
  "INE-QL-001",
  "INE-QL-002",
  "INE-QL-003",
  "INE-QL-004",
  "INE-QL-005",
  "INE-QL-006",
  "INE-QL-007",
  "INE-QL-008",
  "INE-QL-009",
  "INE-QL-010",
]);
assert.deepEqual([...INE_001_CHECKPOINT_IDS], ["INE-CP-001", "INE-CP-002", "INE-CP-003", "INE-CP-004", "INE-CP-005"]);
assert.equal(INE_001_CONTENT_CLOSURE.nextAvailablePermanentQl, "INE-QL-011");
assert.equal(INE_001_QUESTION_STUDIO_PACKAGE.questionBankWritable, false);
assert.equal(INE_001_QUESTION_STUDIO_PACKAGE.testEligible, false);
assert.equal(INE_001_QUESTION_STUDIO_PACKAGE.mockTestEligible, false);
assert.equal(INE_001_QUESTION_STUDIO_PACKAGE.publiclyPublishable, false);
assert.equal(INE_001_QUESTION_STUDIO_PACKAGE.automaticStudentPublication, false);

const registered = reasoningV1QuestionStudioAdapter
  .listPackages()
  .find((entry) => entry.packageId === "INE-001");
assert.ok(registered, "INE-001 must be registered in reasoning-v1 Question Studio.");
assert.deepEqual(registered?.supportedLanguages, ["en", "hi", "pa"]);

const languages = ["en", "hi", "pa"] as const;
const seeds = ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot", "golf", "hotel"];
const seenDifficulty = new Map<string, Set<string>>();

for (const qlId of INE_001_PERMANENT_QL_IDS) {
  const difficulties = new Set<string>();
  seenDifficulty.set(qlId, difficulties);
  for (const language of languages) {
    for (const seed of seeds) {
      const first = generateIne001Question(qlId, seed, language);
      const second = generateIne001Question(qlId, seed, language);
      assert.deepEqual(first, second, qlId + ": generation must be deterministic.");
      assert.equal(first.qlId, qlId);
      assert.ok(first.proof.checkedRelations > 0);
      assert.equal(first.metadata.solverVerified, true);
      assert.equal(first.metadata.reviewOnly, true);
      assert.ok(first.stem.length > 20);
      assert.ok(first.explanation.length > 30);
      assert.equal(new Set(first.options).size, first.options.length);
      assert.ok(first.correctIndex >= 0 && first.correctIndex < first.options.length);
      assert.doesNotMatch(first.stem, /Directions:\s*(Study|Consider|Carefully)/i);
      assert.doesNotMatch([first.stem, ...first.options, first.explanation].join("\n"), /\$/, "no '$' (it renders as LaTeX)");
      difficulties.add(first.difficulty);
    }
  }
}

for (const authority of INE_001_QL_AUTHORITIES) {
  for (const level of authority.supportedDifficulties) {
    assert.ok(seenDifficulty.get(authority.qlId)?.has(level), authority.qlId + " needs " + level + " coverage.");
  }
}

for (const cp of INE_001_CHECKPOINT_IDS) {
  const batch = await generateIne001QuestionStudioBatch({ packageId: "INE-001", patternId: cp, language: "hi", count: 4, seed: "cp-" + cp });
  assert.equal(batch.questions.length, 4, cp + " must generate.");
  assert.ok(batch.questions.every((q) => q.cpId === cp));
}

const mixed = await generateIne001QuestionStudioBatch({
  packageId: "INE-001",
  language: "en",
  count: 12,
  seed: "ine-001-integration-proof",
});
assert.equal(mixed.questions.length, 12);
assert.ok(mixed.questions.every((q) => q.packageId === "INE-001"));
assert.ok(mixed.questions.every((q) => q.questionBankWritable === false));
assert.ok(mixed.questions.every((q) => q.testEligible === false));
assert.ok(mixed.questions.every((q) => q.publiclyPublishable === false));

const coded = await generateIne001QuestionStudioBatch({
  packageId: "INE-001",
  patternId: "INE-CP-004",
  language: "pa",
  difficulty: "Hard",
  count: 3,
  seed: "ine-coded-hard-proof",
});
assert.equal(coded.questions.length, 3);
assert.ok(coded.questions.every((q) => q.qlId === "INE-QL-004"));
assert.ok(coded.questions.every((q) => q.difficulty === "Hard"));

const easy = await reasoningV1QuestionStudioAdapter.generate({
  packageId: "INE-001",
  language: "hi",
  difficulty: "Easy",
  count: 3,
  seed: "ine-easy-adapter-proof",
});
assert.equal(easy.questions.length, 3);
assert.ok(easy.questions.every((q) => ["INE-QL-001", "INE-QL-002", "INE-QL-005"].includes(String(q.qlId))));
assert.ok(easy.questions.every((q) => q.difficulty === "Easy"));

console.log(JSON.stringify({
  status: "PASS_INE_001_STANDALONE_CONTENT_CLOSURE",
  permanentQlCount: INE_001_PERMANENT_QL_IDS.length,
  languages,
  difficultyCoverage: Object.fromEntries(
    [...seenDifficulty.entries()].map(([qlId, values]) => [qlId, [...values].sort()]),
  ),
  nextAvailablePermanentQl: INE_001_CONTENT_CLOSURE.nextAvailablePermanentQl,
}, null, 2));
