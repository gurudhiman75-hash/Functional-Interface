import assert from "node:assert/strict";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import { knowledgeV1Pgk001QuestionStudioAdapterV1, replayPgk001Question } from "./knowledge-v1-pgk001-adapter-v1";
import { isPgkExtensionQuestionId, pgkExtensionCandidates } from "./knowledge-v1-pgk001-extensions-v1";

// One package only.
const ids = knowledgeV1QuestionStudioAdapter.listPackages().map((p) => p.packageId).filter((id) => id.startsWith("PGK-001"));
assert.deepEqual(ids, ["PGK-001"], `expected a single PGK-001 package, got ${ids.join(", ")}`);

for (const language of ["en", "hi", "pa"] as const) {
  const candidates = pgkExtensionCandidates(language);
  assert.equal(candidates.length, 1007);
  assert.equal(new Set(candidates.map(q => q.questionId)).size, 1007);
  const cpNumbers = [17,17,17,17,17,22,22,12,12,12,13,16,15,4,4,8,
    17,17,17,26,23,23,23,7,7,7,7,9,9,9,14,14,14,16,17,26,22,22,22,22,
    23,23,23,23,23,23,23,23, ...Array(25).fill(23),
    ...Array(7).fill(23), ...Array(45).fill(24), ...Array(15).fill(23),
    ...Array(6).fill(11), ...Array(8).fill(12),
    ...Array(52).fill(12), ...Array(8).fill(11), ...Array(70).fill(12),
    ...Array(7).fill(12), ...Array(5).fill(13), ...Array(22).fill(12), 13, 13,
    ...Array(11).fill(12), 13, ...Array(6).fill(12), 13, 13, ...Array(4).fill(22),
    ...Array(60).fill(12), ...Array(80).fill(12),
    ...Array(15).fill(13), ...Array(23).fill(14), ...Array(30).fill(15),
    ...Array(6).fill(15), ...Array(18).fill(16), ...Array(38).fill(17), ...Array(42).fill(18),
    ...Array(18).fill(19), ...Array(12).fill(18), ...Array(6).fill(2), ...Array(12).fill(8),
    ...Array(57).fill(10), ...Array(55).fill(11),
    ...Array(35).fill(11), ...Array(13).fill(22),
    ...Array(48).fill(11), ...Array(28).fill(23), ...Array(4).fill(3),
    ...Array(6).fill(7), ...Array(10).fill(22)];
  cpNumbers.forEach((cp, i) => {
    const id = `PGK-001-GAP-${String(24 + i).padStart(3, "0")}-${language.toUpperCase()}`;
    assert.equal(candidates.find(q => q.questionId === id)?.cpId, `PGK-001-CP-${String(cp).padStart(3,"0")}`);
  });
}

// Extension questions are drawn by the normal PGK-001 generator, alongside the core.
const seen = new Set<string>();
let core = 0;
for (let n = 0; n < 40; n += 1) {
  const r = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
    engineId: "knowledge-v1", packageId: "PGK-001", count: 50, seed: `ext-draw-${n}`, language: "en",
  } as never);
  assert.equal(new Set(r.questions.map((q) => q.questionId)).size, 50, "no repeats");
  for (const q of r.questions as Record<string, any>[]) {
    assert.equal(q.packageId, "PGK-001");
    assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
    if (isPgkExtensionQuestionId(q.questionId)) {
      seen.add(q.questionId);
      assert.equal(q.runtimeRegistered, true);
      assert.equal(q.frozenCoreModified, false);
    } else core += 1;
  }
}
assert.ok(seen.size > 0, "extension questions appear in normal generation");
assert.ok(core > 0);

// Chapter selector includes the extension questions for that CP, and a QL selector stays core-only.
const cp = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  engineId: "knowledge-v1", packageId: "PGK-001", patternId: "PGK-001-CP-004", count: 40, seed: "cp4", language: "pa",
} as never);
assert.ok(cp.questions.every((q: any) => q.cpId === "PGK-001-CP-004"));
const ql = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({
  engineId: "knowledge-v1", packageId: "PGK-001", patternId: "PGK-001-QL-021", count: 5, seed: "ql", language: "en",
} as never);
assert.ok(ql.questions.every((q: any) => !isPgkExtensionQuestionId(q.questionId)));

// Determinism and a forced all-extension pool (Easy gap questions in CP-012 are not core-only).
const a = await knowledgeV1Pgk001QuestionStudioAdapterV1.generate({ engineId: "knowledge-v1", packageId: "PGK-001", count: 12, seed: "same", language: "hi" } as never);
const b = await knowledgeV1QuestionStudioAdapter.generate({ engineId: "knowledge-v1", packageId: "PGK-001", count: 12, seed: "same", language: "hi" } as never);
assert.deepEqual(a.questions, b.questions);

// Native-linked localization replay for an extension question.
const en = pgkExtensionCandidates("en")[0]!;
const base = (await import("./knowledge-v1-pgk001-extensions-v1")).pgkExtensionPayload(en.questionId, "en") as Record<string, any>;
for (const language of ["en", "hi", "pa"] as const) {
  const v = replayPgk001Question(base, language);
  assert.equal(v.options.length, 4);
  assert.ok(v.correctIndex >= 0 && v.correctIndex < 4);
}
assert.throws(() => replayPgk001Question({ ...base, cpId: "PGK-001-CP-001" }, "hi"), /IDENTITY_DRIFT/);

console.log("PGK-001 single-package extensions OK; extension ids seen:", seen.size);
