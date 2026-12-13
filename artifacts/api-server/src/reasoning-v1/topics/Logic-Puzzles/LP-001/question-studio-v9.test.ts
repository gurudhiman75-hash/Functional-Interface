import assert from "node:assert/strict";
import {
  generateLogicPuzzleQuestionStudioBatch,
  isLogicPuzzleQuestionStudioRequest,
  listLogicPuzzleQuestionStudioPackages,
  LP_QUESTION_STUDIO_V9,
} from "./question-studio.ts";
import { examFamilyForRequest } from "./question-studio-v9.ts";
import { LP_001_011_PERMANENT_QL_REGISTRY_V3 } from "./lp-001-011-permanent-ql-registry-v3.ts";

// The live Logic Puzzles route. The six arrangement families come from the
// exam-grade puzzle builder (their answers are re-solved from the printed
// text in shared/linear-puzzle-v2/linear-puzzle-v2-exam-standard.test.ts);
// everything else still comes from V8.

const FAMILIES: Record<string, { cp: string; qls: string[] }> = {
  "LP-002": { cp: "LP-CP-002", qls: ["LP-QL-005", "LP-QL-006", "LP-QL-007", "LP-QL-008"] },
  "LP-003": { cp: "LP-CP-003", qls: ["LP-QL-009", "LP-QL-010", "LP-QL-011", "LP-QL-012"] },
  "LP-008": { cp: "LP-CP-008", qls: ["LP-QL-029", "LP-QL-030", "LP-QL-031", "LP-QL-032"] },
  "LP-009": { cp: "LP-CP-009", qls: ["LP-QL-033", "LP-QL-034", "LP-QL-035", "LP-QL-036"] },
  "LP-010": { cp: "LP-CP-010", qls: ["LP-QL-037", "LP-QL-038", "LP-QL-039", "LP-QL-040"] },
  "LP-011": { cp: "LP-CP-011", qls: ["LP-QL-041", "LP-QL-042", "LP-QL-043", "LP-QL-044"] },
};
assert.deepEqual([...LP_QUESTION_STUDIO_V9.examStandardPackages].sort(), Object.keys(FAMILIES));

// Routing
for (const [pkg, { cp, qls }] of Object.entries(FAMILIES)) {
  assert.equal(examFamilyForRequest({ packageId: pkg }), pkg);
  assert.equal(examFamilyForRequest({ cpId: cp }), pkg);
  for (const ql of qls) assert.equal(examFamilyForRequest({ patternId: ql }), pkg, ql);
  assert.equal(isLogicPuzzleQuestionStudioRequest({ packageId: pkg }), true);
}
for (const other of [{ packageId: "LP-001" }, { patternId: "LP-QL-047" }, { packageId: "LP-006-PROJECTION" }, { packageId: "LP-CP04-COUNTERFACTUAL" }, { patternId: "LP-QL-021" }]) {
  assert.equal(examFamilyForRequest(other), null, JSON.stringify(other));
}

// Registry: still 47 permanent QLs, each exposed once, gates closed.
const packages = listLogicPuzzleQuestionStudioPackages() as any[];
const discovered = packages.flatMap((pkg) => pkg.permanentQlIds ?? []);
assert.equal(new Set(discovered).size, discovered.length);
assert.deepEqual([...discovered].sort(), [...LP_001_011_PERMANENT_QL_REGISTRY_V3.permanentQlIds].sort());
for (const pkg of packages) {
  assert.equal(pkg.runtimeMode, "REVIEW_ONLY");
  assert.equal(pkg.questionBankWritable, false);
  assert.equal(pkg.testEligible, false);
  assert.equal(pkg.publiclyPublishable, false);
}
for (const [pkg, { cp, qls }] of Object.entries(FAMILIES)) {
  const entry = packages.find((p) => (p.packageId ?? p.id) === pkg);
  assert.ok(entry, pkg);
  assert.deepEqual(entry.cpIds, [cp]);
  assert.deepEqual(entry.permanentQlIds, qls);
  assert.deepEqual(entry.supportedLanguages, ["en", "hi", "pa"]);
  assert.deepEqual(entry.supportedDifficulties, ["Easy", "Medium", "Hard"]);
}

// Generation
const scripts = { hi: /[ऀ-ॿ]/u, pa: /[਀-੿]/u } as const;
let checked = 0;
for (const [pkg, { cp, qls }] of Object.entries(FAMILIES)) {
  for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
    const byLang: Record<string, any> = {};
    for (const language of ["en", "hi", "pa"] as const) {
      const result: any = await generateLogicPuzzleQuestionStudioBatch({ packageId: pkg, language, difficulty, count: 2, seed: `v9-${pkg}` });
      byLang[language] = result;
      assert.equal(result.questions.length, 8);
      assert.equal(result.generationContext.packageId, pkg);
      assert.equal(result.generationContext.checkpointId, cp);
      assert.equal(result.generationContext.language, language);
      assert.equal(result.generationContext.questionBankWritable, false);
      result.questions.forEach((q: any, i: number) => {
        assert.equal(q.patternId, qls[i % 4], `${pkg}: questions follow QL order`);
        assert.equal(q.traceability.qlId, q.patternId);
        assert.equal(q.traceability.checkpointId, cp);
        assert.equal(q.difficulty, difficulty);
        assert.equal(q.language, language);
        assert.equal(q.options.length, 4);
        assert.equal(new Set(q.options).size, 4);
        assert.equal(q.answer, q.options[q.correctIndex]);
        assert.ok(q.text.endsWith(q.text.split("\n\n").at(-1)!));
        assert.ok(q.explanation.endsWith(q.packageExplanation.answerLine));
        assert.equal(q.questionBankWritable, false);
        assert.equal(q.testEligible, false);
        assert.equal(q.publiclyPublishable, false);
        assert.doesNotMatch(q.text + q.explanation, /\$|\\\(|\\frac|undefined|NaN|\[object/);
        if (language !== "en") {
          assert.match(q.text, scripts[language]);
          assert.doesNotMatch(q.text, /\b[a-z]{2,}\b/, `${pkg} ${language}: English word in the question`);
        }
        checked += 1;
      });
      // one building per caselet
      const head = (q: any) => q.text.split("\n\n").slice(0, 2).join("\n\n");
      assert.equal(new Set(result.questions.slice(0, 4).map(head)).size, 1);
      assert.notEqual(head(result.questions[0]), head(result.questions[4]));
    }
    // the three languages print the same puzzle
    byLang.en.questions.forEach((q: any, i: number) => {
      for (const language of ["hi", "pa"]) {
        const other = byLang[language].questions[i];
        assert.equal(other.questionId, q.questionId);
        assert.equal(other.correctIndex, q.correctIndex);
        assert.deepEqual(other.logic.assignment, q.logic.assignment);
      }
    });
  }
}

// Same seed, same batch; Mixed rotates difficulty.
const a: any = await generateLogicPuzzleQuestionStudioBatch({ packageId: "LP-003", seed: "det", count: 3 });
const b: any = await generateLogicPuzzleQuestionStudioBatch({ packageId: "LP-003", seed: "det", count: 3 });
assert.deepEqual(a, b);
assert.equal(new Set(a.questions.map((q: any) => q.difficulty)).size, 3);
assert.equal(a.generationContext.requestedDifficulty, "Mixed");

// A QL selector returns the whole caselet of its package.
const byQl: any = await generateLogicPuzzleQuestionStudioBatch({ patternId: "LP-QL-043", count: 1, seed: "ql" });
assert.equal(byQl.generationContext.packageId, "LP-011");
assert.equal(byQl.questions[2].patternId, "LP-QL-043");

// Other packages are unchanged.
const lp001: any = await generateLogicPuzzleQuestionStudioBatch({ packageId: "LP-001", count: 1, seed: "v9-other" });
assert.equal(lp001.generationContext.packageId, "LP-001");
const cp04: any = await generateLogicPuzzleQuestionStudioBatch({ patternId: "LP-QL-047", language: "hi", count: 1, seed: "v9-cp04" });
assert.equal(cp04.questions[0].patternId, "LP-QL-047");

console.log(JSON.stringify({ status: "PASS_LP_QUESTION_STUDIO_V9", examStandardPackages: Object.keys(FAMILIES).length, questionsChecked: checked }));
