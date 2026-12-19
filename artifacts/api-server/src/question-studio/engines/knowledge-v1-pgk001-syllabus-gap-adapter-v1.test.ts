import assert from "node:assert/strict";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import {
  PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1,
  isPgk001SyllabusGapQuestionStudioRequestV1,
  knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1,
} from "./knowledge-v1-pgk001-syllabus-gap-adapter-v1";

const pkg = knowledgeV1QuestionStudioAdapter.listPackages().find((p) => p.packageId === PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1);
assert.ok(pkg, "gap package is listed");
assert.equal(pkg.enabled, true);
assert.equal(pkg.metadata?.frozenCoreModified, false);
assert.equal(pkg.metadata?.gapConceptCount, 23);
assert.ok(knowledgeV1QuestionStudioAdapter.listPackages().some((p) => p.packageId === "PGK-001"), "core still listed");
assert.ok(knowledgeV1QuestionStudioAdapter.listPackages().some((p) => p.packageId === "PGK-001-MTF-V1"), "mtf still listed");

assert.equal(isPgk001SyllabusGapQuestionStudioRequestV1({ packageId: "PGK-001" } as never), false);
assert.equal(isPgk001SyllabusGapQuestionStudioRequestV1({ packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1 } as never), true);

for (const language of ["en", "hi", "pa"] as const) {
  const req = { engineId: "knowledge-v1", packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1, language, count: 23, seed: "gap-test" } as never;
  const first = await knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1.generate(req);
  const again = await knowledgeV1QuestionStudioAdapter.generate(req);
  assert.equal(first.questions.length, 23);
  assert.deepEqual(first.questions.map((q) => q.id), again.questions.map((q) => q.id), "deterministic via router");
  assert.equal(new Set(first.questions.map((q) => q.id)).size, 23, "no repeats");
  for (const q of first.questions as Record<string, any>[]) {
    assert.equal(q.packageId, PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1);
    assert.equal(q.options.length, 4);
    assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
    assert.equal(q.runtimeRegistered, true);
    assert.equal(q.questionStudioGenerationEnabled, true);
  }
}

// Difficulty and topic filters.
const easy = await knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1.generate({ engineId: "knowledge-v1", packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1, difficulty: "Easy", count: 1 } as never);
assert.equal((easy.questions[0] as Record<string, any>).difficulty, "Easy");
const water = await knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1.generate({ engineId: "knowledge-v1", packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1, cpId: "x", patternId: "PGK-001-GAP-WATER", count: 4 } as never);
assert.equal(water.questions.length, 4);
await assert.rejects(() => knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1.generate({ engineId: "knowledge-v1", packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1, count: 24 } as never), /1 and 23/);
await assert.rejects(() => knowledgeV1Pgk001SyllabusGapQuestionStudioAdapterV1.generate({ engineId: "knowledge-v1", packageId: PGK_001_SYLLABUS_GAP_PACKAGE_ID_V1, patternId: "NOPE" } as never), /Unknown/);

console.log("PGK-001 syllabus gap adapter OK");
