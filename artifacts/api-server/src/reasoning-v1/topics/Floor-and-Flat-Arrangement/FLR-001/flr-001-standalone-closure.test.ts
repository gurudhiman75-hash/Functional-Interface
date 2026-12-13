import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import {
  FLR_001_CONTENT_CLOSURE,
  FLR_001_CP_TITLES,
  FLR_001_PERMANENT_QL_IDS,
  FLR_001_QL_AUTHORITIES,
} from "./flr-001-authority";
import {
  FLR_001_QUESTIONS_PER_CASELET,
  FLR_001_QUESTION_STUDIO_PACKAGE,
  generateFlr001QuestionStudioBatch,
} from "./question-studio-integration";
import { generateFlr001Caselet, generateFlr001Question } from "./flr-001-runtime";

// FLR-001: eight floor and flat puzzle shapes, each printed as a caselet.
// The answers themselves are re-solved from the printed English by
// shared/linear-puzzle-v2/linear-puzzle-v2-exam-standard.test.ts; this test
// checks the chapter's registry, runtime and Question Studio wiring.

const started = Date.now();
const QLS = ["FLR-QL-001", "FLR-QL-002", "FLR-QL-003", "FLR-QL-004", "FLR-QL-005", "FLR-QL-006", "FLR-QL-007", "FLR-QL-008"];
assert.deepEqual([...FLR_001_PERMANENT_QL_IDS], QLS);
assert.equal(FLR_001_CONTENT_CLOSURE.permanentQlCount, 8);
assert.equal(FLR_001_CONTENT_CLOSURE.nextAvailablePermanentQl, "FLR-QL-009");
assert.equal(new Set(FLR_001_QL_AUTHORITIES.map((a) => a.layout)).size, 8, "each QL has its own layout");
assert.equal(Object.keys(FLR_001_CP_TITLES).length, 8);

for (const flag of ["questionBankWritable", "testEligible", "mockTestEligible", "publiclyPublishable", "automaticStudentPublication"] as const) {
  assert.equal(FLR_001_QUESTION_STUDIO_PACKAGE[flag], false, flag);
}

const registered = reasoningV1QuestionStudioAdapter.listPackages().find((entry) => entry.packageId === "FLR-001");
assert.ok(registered, "FLR-001 must be registered in reasoning-v1 Question Studio.");
assert.deepEqual(registered?.supportedLanguages, ["en", "hi", "pa"]);
assert.deepEqual(registered?.supportedDifficulties, ["Easy", "Medium", "Hard"]);
assert.equal(registered?.cpIds?.length, 8);

const scripts = { hi: /[ऀ-ॿ]/u, pa: /[਀-੿]/u } as const;
const stemPatterns: Record<string, RegExp> = {
  "FLR-QL-001": /lives? on a different floor|one person lives on each floor/i,
  "FLR-QL-003": /flat/i,
  "FLR-QL-004": /flat/i,
  "FLR-QL-005": /vacant|empty/i,
  "FLR-QL-006": /flat/i,
};
let questions = 0;

for (const authority of FLR_001_QL_AUTHORITIES) {
  assert.deepEqual([...authority.supportedDifficulties], ["Easy", "Medium", "Hard"]);
  for (const difficulty of authority.supportedDifficulties) {
    const caselet = generateFlr001Caselet(authority.qlId, `closure:${difficulty}`, difficulty);
    assert.equal(caselet.difficulty, difficulty);
    assert.equal(caselet.questions.length, FLR_001_QUESTIONS_PER_CASELET);
    assert.equal(new Set(caselet.questions.map((q) => q.kind)).size, caselet.questions.length, `${authority.qlId}: one question of each kind`);
    const { qlId } = authority;
    for (const language of ["en", "hi", "pa"] as const) {
      const q = generateFlr001Question(qlId, `closure:${difficulty}`, language, difficulty);
      assert.equal(q.qlId, qlId);
      assert.equal(q.checkpointId, authority.checkpointId);
      assert.equal(q.stem, caselet.questions[0]!.text[language], "single question is the caselet's first");
      assert.equal(q.proof.uniqueSolution, true);
      assert.equal(q.proof.worldCountAfter, 1);
      assert.ok(q.proof.worldCountBefore > 100, `${qlId}: too few starting arrangements`);
      assert.ok(q.proof.clueCount >= 4 && q.proof.clueCount <= 16, `${qlId} ${difficulty}: ${q.proof.clueCount} conditions`);
      for (const item of caselet.questions) {
        const options = item.options.map((o) => o[language]);
        assert.equal(options.length, 4);
        assert.equal(new Set(options).size, 4, `${qlId}: options repeat`);
        assert.ok(item.correctIndex >= 0 && item.correctIndex < 4);
        const text = item.text[language];
        const explanation = item.explanation[language];
        assert.ok(text.includes(item.question[language]));
        assert.ok(explanation.endsWith(options[item.correctIndex]!) || explanation.includes(item.answerLine[language]));
        assert.doesNotMatch(text + explanation, /\$|\\\(|\\frac|undefined|NaN|\[object/);
        if (language !== "en") {
          assert.match(text, scripts[language]);
          assert.match(explanation, scripts[language]);
          assert.doesNotMatch(text, /\b[a-z]{2,}\b/, `${qlId} ${language}: English word in the question`);
        } else if (stemPatterns[qlId]) {
          assert.match(text, stemPatterns[qlId]!, `${qlId}: stem shape`);
        }
        questions += 1;
      }
    }
  }
}

// Same seed, same question; different seed, different building.
const a = generateFlr001Question("FLR-QL-004", "det", "en", "Hard");
const b = generateFlr001Question("FLR-QL-004", "det", "en", "Hard");
const c = generateFlr001Question("FLR-QL-004", "det-2", "en", "Hard");
assert.deepEqual(a, b);
assert.notEqual(a.stem, c.stem);

const easyFloor = generateFlr001Question("FLR-QL-001", "count", "en", "Easy");
assert.equal(easyFloor.proof.worldCountBefore, 720, "six persons on six floors");

// Batches: questions come four to a building, in order.
const batch = await generateFlr001QuestionStudioBatch({ packageId: "FLR-001", language: "hi", difficulty: "Easy", count: 6, seed: "flr-batch" });
assert.equal(batch.questions.length, 6);
const ids = batch.questions.map((q) => q.caseletId as string);
assert.equal(new Set(ids.slice(0, 4)).size, 1);
assert.notEqual(ids[4], ids[0]);
assert.deepEqual(batch.questions.map((q) => q.questionNumberInCaselet), [1, 2, 3, 4, 1, 2]);
assert.ok(batch.questions.every((q) => q.difficulty === "Easy" && q.language === "hi"));
const firstStem = String(batch.questions[0]!.stem);
assert.equal(String(batch.questions[1]!.stem).split("\n\n")[0], firstStem.split("\n\n")[0], "same building for the caselet");

const mixed = await generateFlr001QuestionStudioBatch({ packageId: "FLR-001", count: 12, seed: "flr-mixed" });
assert.equal(new Set(mixed.questions.map((q) => q.difficulty)).size, 3, "Mixed rotates difficulty");

const vacant = await reasoningV1QuestionStudioAdapter.generate({ packageId: "FLR-001", patternId: "FLR-CP-005", language: "pa", difficulty: "Hard", count: 2, seed: "flr-vacant-adapter" });
assert.equal(vacant.questions.length, 2);
assert.ok(vacant.questions.every((q) => q.qlId === "FLR-QL-005"));
assert.ok(vacant.questions.every((q) => q.questionBankWritable === false && q.testEligible === false));

const byQl = await reasoningV1QuestionStudioAdapter.generate({ packageId: "FLR-001", patternId: "FLR-QL-008", count: 1, seed: "flr-ql" });
assert.equal(byQl.questions[0]!.qlId, "FLR-QL-008");

console.log(JSON.stringify({
  status: "PASS_FLR_001_EXAM_STANDARD",
  permanentQlCount: FLR_001_PERMANENT_QL_IDS.length,
  questionsChecked: questions,
  nextAvailablePermanentQl: FLR_001_CONTENT_CLOSURE.nextAvailablePermanentQl,
  ms: Date.now() - started,
}));
