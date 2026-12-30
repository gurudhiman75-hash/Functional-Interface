import { SCI_001_EXAM_ADDITIONS_V1 } from "../../knowledge-v1/science/sci-001-exam-additions-v1";
import punjabiReviewed from "../../knowledge-v1/science/sci-001-punjabi-reviewed-text-v1.json";
import { strict as assert } from "node:assert";

import {
  SCI_001_ADDED_TOPIC_SOURCE_ID_V1,
  SCI_001_EDITORIAL_CORRECTIONS_V1,
  SCI_001_KEPT_PHYSICS_PAIR_IDS_V1,
  isRetiredSciPhysicsPairV1,
} from "../../knowledge-v1/science/sci-001-editorial-corrections-v1";
import { generateScienceFinalLocalizedCorpusV1 } from "../../knowledge-v1/science/science-final-multilingual-corpus-v1";
import { applySciPunjabiVocabularyV1 } from "../../knowledge-v1/science/sci-001-punjabi-vocabulary-v1";
import {
  knowledgeV1Sci001QuestionStudioAdapterV1 as adapter,
  SCI_001_QUESTION_STUDIO_CORPUS_V1,
} from "./knowledge-v1-sci001-adapter-v1";

const source = generateScienceFinalLocalizedCorpusV1("en");
const served = SCI_001_QUESTION_STUDIO_CORPUS_V1;
const ids = new Set(source.map((q) => q.questionId));
for (const id of Object.keys(SCI_001_EDITORIAL_CORRECTIONS_V1)) assert.ok(ids.has(id), `${id}: unknown question`);

// Retired physics pairs are gone from every language; everything else is still served.
for (const id of SCI_001_KEPT_PHYSICS_PAIR_IDS_V1) {
  assert.ok(ids.has(id) && !(id in SCI_001_EDITORIAL_CORRECTIONS_V1), `${id}: kept pair`);
}
const kept = source.filter((q) => !isRetiredSciPhysicsPairV1(q.questionId));
assert.deepEqual(served.en.slice(0, kept.length).map((q) => q.questionId), kept.map((q) => q.questionId));
// Exam additions only follow the frozen questions, and keep the same stem rule.
const additions = served.en.slice(kept.length);
assert.deepEqual(additions.map((q) => q.questionId), SCI_001_EXAM_ADDITIONS_V1.map((q) => q.questionId));
for (const q of additions) assert.doesNotMatch(q.stem, /[:：]$/u, `${q.questionId}: stem must not end with a colon`);
assert.equal(source.filter((q) => isRetiredSciPhysicsPairV1(q.questionId)).every((q) => q.sourceFactIds.length === 2), true);
assert.deepEqual(new Set(kept.map((q) => q.qlId)), new Set(source.map((q) => q.qlId)), "every topic is still covered");
const factUse = new Map<string, number>();
for (const q of kept.filter((item) => SCI_001_KEPT_PHYSICS_PAIR_IDS_V1.has(item.questionId))) {
  for (const id of q.sourceFactIds) factUse.set(id, (factUse.get(id) ?? 0) + 1);
}
assert.ok(Math.max(...factUse.values()) <= 2, "a kept pair fact is used at most twice");

kept.forEach((before, index) => {
  const after = served.en[index]!;
  const correction = SCI_001_EDITORIAL_CORRECTIONS_V1[before.questionId];
  for (const key of ["questionId", "cpId", "qlId", "difficulty", "correctIndex"] as const) {
    assert.equal(after[key], before[key], `${before.questionId}: ${key} must not change`);
  }
  if (!correction) {
    assert.equal(after.stem, before.stem);
    assert.deepEqual(after.options, before.options);
    return;
  }
  assert.deepEqual(after.sourceIds, [SCI_001_ADDED_TOPIC_SOURCE_ID_V1]);
  for (const locale of ["en", "hi", "pa"] as const) {
    const q = served[locale][index]!;
    assert.equal(new Set(q.options).size, 4, `${q.questionId}: options`);
    assert.equal(q.canonicalAnswer, q.options[q.correctIndex]);
    assert.doesNotMatch(q.stem, /[:：]$/u, `${q.questionId}: stem must not end with a colon`);
  }
});

for (const id of Object.keys(punjabiReviewed)) assert.ok(ids.has(id), `${id}: unknown reviewed question`);

for (const q of served.pa) {
  const text = [q.stem, ...q.options, q.explanation].join(" ");
  assert.doesNotMatch(text, /(?<![\u0A00-\u0A7F])(?:ਤੇ|ਘਰਸ਼ਣ|ਅੰਤਰਿਕਸ਼|ਕੇਵਲ|ਕਨੂੰਨ|ਕੋਸ਼ਿਕਾ|ਕੋਸ਼ਿਕਾਵਾਂ|ਸ਼ਵਾਸ|ਅੰਨਦਰ|ਵਿਭਵ|ਅਪਰੋਕਸ਼|ਜਟਿਲ|ਲਵਣਤਾ|ਅਵਲੋਕਨ|ਰਤੌਂਧੀ|ਅਯਸਕ|ਲਵਣ|ਕਚਰਾ)(?![\u0A00-\u0A7F])/u, q.questionId);
  assert.doesNotMatch(text, /[\u0904-\u0939]/u, `${q.questionId}: Devanagari in Punjabi`);
}
assert.equal(applySciPunjabiVocabularyV1("ਆਮ ਤੌਰ ਤੇ ਘਰਸ਼ਣ ਘੱਟ ਹੁੰਦਾ ਹੈ"), "ਆਮ ਤੌਰ ਉੱਤੇ ਰਗੜ ਘੱਟ ਹੁੰਦੀ ਹੈ");

// Light and Magnetism keep enough Hard questions for a normal batch.
for (const cpId of ["SCI-CP-007", "SCI-CP-009"]) {
  const hard = served.en.filter((q) => q.cpId === cpId && q.difficulty === "Hard");
  assert.ok(hard.length >= 18, `${cpId}: ${hard.length} Hard questions`);
}

// One batch never repeats a fact, and the repeated-fact physics pairs stay a small part of it.
for (const seed of ["a", "b", "c", "d"]) {
  const { questions } = await adapter.generate({ packageId: "SCI-001", canonicalProblemId: "SCI-CP-002", count: 20, seed });
  assert.equal(questions.length, 20);
  const facts = questions.flatMap((q) => q.sourceFactIds as string[]);
  assert.equal(new Set(facts).size, facts.length, `${seed}: repeated fact`);
  const pairs = questions.filter(
    (q) => String(q.sourceQuestionId).startsWith("SCI-PHYS-V2-") && !(q.sourceIds as string[]).includes(SCI_001_ADDED_TOPIC_SOURCE_ID_V1),
  );
  assert.ok(pairs.length <= 4, `${seed}: ${pairs.length} pairs`);
}
const large = await adapter.generate({ packageId: "SCI-001", canonicalProblemId: "SCI-CP-002", count: 50, seed: "large" });
assert.equal(new Set(large.questions.map((q) => q.questionId)).size, 50);

console.log(`[SCI-001-EDITORIAL] PASS replaced=${Object.keys(SCI_001_EDITORIAL_CORRECTIONS_V1).length}`);
