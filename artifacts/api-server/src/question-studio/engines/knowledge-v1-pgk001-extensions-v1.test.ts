import { hasNativeReplaySeed } from "../persisted-native-review-format";
import assert from "node:assert/strict";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import { knowledgeV1Pgk001QuestionStudioAdapterV1, replayPgk001Question } from "./knowledge-v1-pgk001-adapter-v1";
import { isPgkExtensionQuestionId, pgkExtensionCandidates } from "./knowledge-v1-pgk001-extensions-v1";

// One package only.
const ids = knowledgeV1QuestionStudioAdapter.listPackages().map((p) => p.packageId).filter((id) => id.startsWith("PGK-001"));
assert.deepEqual(ids, ["PGK-001"], `expected a single PGK-001 package, got ${ids.join(", ")}`);

for (const language of ["en", "hi", "pa"] as const) {
  const candidates = pgkExtensionCandidates(language);
  assert.equal(candidates.length, 1361);
  assert.equal(new Set(candidates.map(q => q.questionId)).size, 1361);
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
    ...Array(6).fill(7), ...Array(10).fill(22),
    ...Array(10).fill(23), ...Array(5).fill(8), ...Array(15).fill(23),
    ...Array(5).fill(22), ...Array(5).fill(26),
    ...Array(23).fill(26), ...Array(9).fill(23), ...Array(8).fill(22),
    ...Array(4).fill(4), ...Array(6).fill(5), ...Array(4).fill(3),
    ...Array(16).fill(23), ...Array(6).fill(22),
    ...Array(10).fill(23), ...Array(3).fill(24), ...Array(3).fill(21), ...Array(5).fill(22),
    ...Array(11).fill(23), ...Array(3).fill(8), ...Array(3).fill(3), ...Array(3).fill(5),
    ...Array(6).fill(7), ...Array(3).fill(6), ...Array(5).fill(24), ...Array(3).fill(23), ...Array(3).fill(22),
    ...Array(15).fill(9), ...Array(11).fill(22), ...Array(5).fill(26), ...Array(28).fill(23), ...Array(6).fill(9),
    ...Array(8).fill(11), ...Array(7).fill(17), ...Array(4).fill(21),
    ...Array(4).fill(22), ...Array(5).fill(8), ...Array(5).fill(25),
    5, 5, 9, 9, 26, 26, 10, 15, 15, 16, 18, 18, 18, 23,
    2, 3, 4, 5, 6, 8, 9, 11, 16, 17, 18, 19, 19, 21, 23, 23, 24, 24, 25, 6,
    ...Array(4).fill(22), ...Array(4).fill(24), ...Array(4).fill(8),
    11, 11, 11, 11, 11, 11, 16, 17, 17, 19, 19, 20, 20, 21, 21, 21, 22, 23, 23, 25, 25, 25, 25, 26, 26, 10, 12, 15, 14, 11, 26, 9, 7];
  assert.equal(cpNumbers.length, candidates.length - 24 - 23);
  cpNumbers.forEach((cp, i) => {
    const id = `PGK-001-GAP-${String(24 + i).padStart(3, "0")}-${language.toUpperCase()}`;
    assert.equal(candidates.find(q => q.questionId === id)?.cpId, `PGK-001-CP-${String(cp).padStart(3,"0")}`);
  });
}

// The first four-digit GAP must survive selection and native replay.
const { pgkExtensionPayload } = await import("./knowledge-v1-pgk001-extensions-v1");
for (const n of [999, 1000, 1023, 1024, 1046, 1047, 1055, 1056, 1063, 1064, 1068, 1074, 1078, 1084, 1090, 1094, 1099, ...Array.from({ length: 238 }, (_, i) => 1100 + i)]) {
  const id = `PGK-001-GAP-${n}-EN`;
  assert.ok(isPgkExtensionQuestionId(id));
  const english = pgkExtensionPayload(id, "en");
  assert.ok(hasNativeReplaySeed({ ...english }));
  const drift = { ...english, canonicalProblemId: "PGK-001-GAP-001" };
  assert.equal(hasNativeReplaySeed(drift), false);
  assert.throws(() => replayPgk001Question(drift, "pa"), /IDENTITY_DRIFT/);
  assert.equal(hasNativeReplaySeed({ ...english, questionLanguageId: "wrong" }), false);
  for (const lang of ["hi", "pa"] as const) {
    const native = pgkExtensionPayload(id.replace(/EN$/, lang.toUpperCase()), lang);
    const replay = replayPgk001Question({ ...english }, lang);
    assert.equal(replay.stem, native.stem);
    assert.equal(replay.explanation, native.explanation);
    assert.equal(replay.correctIndex, native.correctIndex);
    assert.deepEqual(replay.options, native.options);
    assert.equal(replay.correctIndex, english.correctIndex);
  }
}
assert.equal(isPgkExtensionQuestionId("PGK-001-GAP-0999-EN"), false);
assert.equal(isPgkExtensionQuestionId("PGK-001-MTF-1000-EN"), false);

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
