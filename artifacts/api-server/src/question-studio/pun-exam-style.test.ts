import assert from "node:assert/strict";
import { test } from "node:test";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter, punFamilyCatalogV1 } from "./engines/language-v1-pun001-adapter-v1";
import { directStem, EXAM_STYLE } from "./pun-direct-style";
import { punDirectKey } from "./pun-selection";

const catalog = punFamilyCatalogV1();
const chapters = [...new Set(catalog.map(f => f.id.slice(0, 13)))];
const numbered = /(^|\n)\s*(1|੧|ੳ)[.)]|ਕਥਨ [1੧]/u;
const filler = /ਹੇਠ(?:ਾਂ)? (?:ਲਿਖ|ਦਿੱਤ)|ਦਿੱਤੇ ਵਿਕਲਪ|ਇਸ ਵਾਕ ਨੂੰ ਪੜ੍ਹੋ|ਉੱਤਰ ਦਿਓ।/u;

test("The exam-style list names real question types and covers every chapter", () => {
  const ids = new Set(catalog.map(f => f.id));
  for (const id of EXAM_STYLE) assert.ok(ids.has(id), id);
  for (const cp of chapters) assert.ok([...EXAM_STYLE].some(id => id.startsWith(cp)), cp);
});

test("Exam-style runs ask short direct questions in every chapter", async () => {
  for (const cp of chapters) {
    const { questions } = await adapter.generate({
      packageId: "PUN-001", canonicalProblemId: cp, difficulty: "Mixed", count: 20, punExamStyle: true, punExcludedKeys: [], seed: "paper",
    });
    assert.equal(questions.length, 20, cp);
    for (const q of questions) {
      const stem = String(q.stem);
      assert.ok(EXAM_STYLE.has(String(q.patternId)), String(q.patternId));
      assert.doesNotMatch(stem, numbered);
      if (!/^PUN-001-CP014-F0[12]$/.test(String(q.patternId))) {
        assert.doesNotMatch(stem, filler);
        assert.ok([...stem].length <= 170, `${q.patternId}: ${stem}`);
      }
    }
  }
});

test("A level without exam-style questions is refused for a chapter and skipped for the subject", async () => {
  const base = { packageId: "PUN-001", difficulty: "Hard", punExamStyle: true, punExcludedKeys: [], seed: "hard" };
  await assert.rejects(Promise.resolve(adapter.generate({ ...base, canonicalProblemId: "PUN-001-CP005", count: 5 })), { statusCode: 409 });
  const { questions } = await adapter.generate({ ...base, count: 20 });
  assert.equal(questions.length, 20);
  assert.ok(questions.every(q => q.difficulty === "Hard" && EXAM_STYLE.has(String(q.patternId))));
});

test("Every type is still available when it is picked by name", async () => {
  const { questions } = await adapter.generate({
    packageId: "PUN-001", canonicalProblemId: "PUN-001-CP009-F08", count: 2, punExamStyle: true, seed: "named",
  });
  assert.ok(questions.every(q => q.patternId === "PUN-001-CP009-F08"));
});

test("Repeated website runs never reuse a question, whichever wording was saved", async () => {
  const { checkPunBatch } = await import("./pun-selection");
  for (const cp of ["CP001", "CP004", "CP007", "CP008", "CP011", "CP020", "CP022"]) {
    const history: string[] = [];
    for (let run = 0; run < 3; run++) {
      const { questions } = await adapter.generate({
        packageId: "PUN-001", canonicalProblemId: "PUN-001-" + cp, difficulty: "Mixed", count: 30, punExamStyle: true, punExcludedKeys: history, seed: "run" + run,
      });
      assert.equal(questions.length, 30, cp);
      checkPunBatch(history, questions);
      history.push(...questions.map(q => punDirectKey(q.stem, q.options, q.questionId, q.correctIndex)));
    }
  }
});

test("Shortened wording keeps used questions used", () => {
  const long = "“ਬੱਚੇ ਨੇ ਦੁੱਧ ਪੀਤਾ।”\nਕਰਮ ਦੀ ਲੋੜ ਦੇ ਆਧਾਰ ’ਤੇ ‘ਪੀਤਾ’ ਦਾ ਭੇਦ ਚੁਣੋ।";
  const short = directStem(long);
  assert.equal(short, "“ਬੱਚੇ ਨੇ ਦੁੱਧ ਪੀਤਾ।”\n‘ਪੀਤਾ’ ਕਿਹੜੀ ਕਿਰਿਆ ਹੈ?".normalize("NFC"));
  assert.equal(directStem(short), short);
  assert.equal(punDirectKey(short, ["a", "b"], "x"), punDirectKey(long, ["b", "a"], "x"));
});
