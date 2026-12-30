import { strict as assert } from "node:assert";

process.env.DATABASE_URL ??= "postgresql://test:test@127.0.0.1:5432/test";

const {
  ENGLISH_VOCABULARY_LEARN_TOPICS,
  POLITY_LEARN_CP_MAP,
  loadApprovedEnglishVocabularyQuestions,
  loadFrozenPolityQuestions,
  UPSC_LEARN_TOPICS,
  loadUpscLearnQuestions,
  releasedLearnSections,
  default: learnRouter,
} = await import("./learn-practice");

assert.equal(Object.keys(POLITY_LEARN_CP_MAP).length, 67);
for (let index = 1; index <= 67; index += 1) {
  const topicId = `POL-LRN-${String(index).padStart(3, "0")}`;
  const cpIds = POLITY_LEARN_CP_MAP[topicId];
  assert.ok(cpIds?.length, `${topicId} must map to at least one approved Polity CP`);
  for (const cpId of cpIds) {
    assert.match(cpId, /^POL-CP-(00[1-9]|01\d|02[0-7])$/);
  }
}

for (const [topicId, language] of [
  ["POL-LRN-001", "en"],
  ["POL-LRN-056", "hi"],
  ["POL-LRN-064", "pa"],
] as const) {
  const questions = await loadFrozenPolityQuestions({
    topicId,
    language,
    limit: 20,
    fresh: false,
  });
  assert.ok(questions);
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map((question) => question.id)).size, 20);
  for (const question of questions) {
    assert.equal(question.topicId, topicId);
    assert.equal(question.source, "POL-001_FROZEN_APPROVED");
    assert.equal(question.options.length, 4);
    assert.ok(question.correctOptionIndex >= 0 && question.correctOptionIndex < 4);
    assert.ok(question.text.trim().length > 0);
    assert.ok(question.explanation.trim().length > 0);
    assert.match(question.cpId, /^POL-CP-/);
    assert.match(question.qlId, /^POL-\d{3}-QL-\d{3}$/);
  }
}

console.log("POL-001 Learn practice mapping: 67 topics and multilingual frozen draws verified.");

const amendedPracticeAnswers = new Map([
  ["POL-CP010-V1-021", /^815$/],
  ["POL-CP010-V1-022", /^35$/],
  ["POL-CP010-V1-028", /^2051$/],
  ["POL-CP016-V2-009", /^650\b/],
  ["POL-CP007-V7-079", /Jammu and Kashmir|जम्मू-कश्मीर|ਜੰਮੂ-ਕਸ਼ਮੀਰ/u],
]);

for (const language of ["en", "hi", "pa"] as const) {
  const seen = new Set<string>();
  const originalNow = Date.now;
  try {
    // Each draw holds 50 questions, so step through fixed windows until every amended item appears.
    for (let window = 0; window < 40 && seen.size < amendedPracticeAnswers.size; window += 1) {
      Date.now = () => Date.parse("2026-12-17T00:01:40Z") + window * 100_000;
      for (const topicId of ["POL-LRN-019", "POL-LRN-021", "POL-LRN-058", "POL-LRN-015", "POL-LRN-057", "POL-LRN-034"]) {
        const questions = await loadFrozenPolityQuestions({ topicId, language, limit: 50, fresh: true });
        assert.ok(questions);
        for (const question of questions) {
          const expected = amendedPracticeAnswers.get(question.id);
          if (!expected) continue;
          assert.match(question.options[question.correctOptionIndex]!, expected, `${language}: ${question.id}`);
          seen.add(question.id);
        }
      }
    }
  } finally {
    Date.now = originalNow;
  }
  assert.deepEqual([...seen].sort(), [...amendedPracticeAnswers.keys()].sort(), language);
}
console.log("POL-001 Learn practice: five amended answers verified in English, Hindi and Punjabi.");



assert.equal(Object.keys(ENGLISH_VOCABULARY_LEARN_TOPICS).length, 4);
for (const topicId of [
  "ENG-VOC-SYN",
  "ENG-VOC-ANT",
  "ENG-VOC-IDIOM",
  "ENG-VOC-OWS",
] as const) {
  const questions = await loadApprovedEnglishVocabularyQuestions({
    topicId,
    limit: 20,
    fresh: false,
  });
  assert.ok(questions);
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map((question) => question.id)).size, 20);
  for (const question of questions) {
    assert.equal(question.topicId, topicId);
    assert.equal(question.options.length, 4);
    assert.ok(question.correctOptionIndex >= 0 && question.correctOptionIndex < 4);
    assert.ok(question.text.trim().length > 0);
    assert.ok(question.explanation.trim().length > 0);
    assert.match(question.cpId, /^ENG-00[456]-CP00[1-6]$/);
    assert.match(question.source, /HUMAN_APPROVED_LEARN_ONLY$/);
  }
}

console.log("English vocabulary Learn practice: four approved 20-question topic draws verified.");

assert.deepEqual(releasedLearnSections({}), [], "UPSC stays hidden until released");
const [upscSection] = releasedLearnSections({ LEARN_UPSC_RELEASED: "1" });
assert.deepEqual(upscSection!.topics.map((topic) => topic.id), Object.keys(UPSC_LEARN_TOPICS));
const { UPSC_PACKS_V1 } = await import("../knowledge-v1/upsc-level/upsc-level-v1");
assert.deepEqual(
  Object.values(UPSC_LEARN_TOPICS).sort(),
  UPSC_PACKS_V1.map((pack) => pack.packageId).sort(),
  "every UPSC pack has a Learn topic",
);
for (const topic of upscSection!.topics) {
  assert.ok(topic.questionCount >= 20, topic.id);
  for (const language of ["en", "hi", "pa"] as const) {
    const questions = await loadUpscLearnQuestions({ topicId: topic.id, language, limit: 20, fresh: false });
    assert.ok(questions);
    assert.equal(new Set(questions.map((question) => question.id)).size, 20);
    for (const question of questions) {
      assert.equal(question.topicId, topic.id);
      assert.equal(question.options.length, 4);
      assert.ok(question.options[question.correctOptionIndex]);
      assert.ok(question.text.trim() && question.explanation.trim());
    }
  }
}
assert.equal(await loadUpscLearnQuestions({ topicId: "POL-LRN-001", language: "en", limit: 20, fresh: false }), null);

// Route behaviour, with the switch off and on.
delete process.env.LEARN_UPSC_RELEASED;
const { default: express } = await import("express");
const server = express().use(learnRouter).listen(0);
await new Promise((resolve) => server.once("listening", resolve));
const address = server.address();
assert.ok(address && typeof address === "object");
const base = `http://127.0.0.1:${address.port}/learn/practice`;
assert.deepEqual(await (await fetch(`${base}/sections`)).json(), { sections: [] });
assert.equal((await fetch(`${base}/questions?topicId=UPSC-LRN-POL`)).status, 401, "questions still need sign-in");
process.env.LEARN_UPSC_RELEASED = "1";
assert.equal((await (await fetch(`${base}/sections`)).json() as any).sections[0].topics.length, 8);
delete process.env.LEARN_UPSC_RELEASED;
await new Promise((resolve) => server.close(resolve));
console.log("UPSC Learn section: eight topics, three languages, hidden until released.");
