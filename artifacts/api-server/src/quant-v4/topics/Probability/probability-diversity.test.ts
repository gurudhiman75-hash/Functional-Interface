import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { generateProbabilityStandardQuestionStudioBatch as batch } from "./question-studio-runtime";

const catalog = listPrb001QuestionEntries();
for (const cpId of ["PRB-CP-001", "PRB-CP-002", "PRB-CP-003"] as const) {
  const entries = catalog.filter(e => e.cpId === cpId);
  const modes = new Map(entries.map(e => [e.qlId, e.solveMode]));
  const distinct = new Set<string>();
  const bands = new Map<string, string>();
  const fixed: string[] = [];
  for (const { qlId } of entries) {
    const stems = new Set<string>();
    for (let i = 0; i < 60; i++) {
      const q = runPrb001Pipeline(cpId, {
        questionLanguageId: qlId, seed: "diversity:" + i, examProfile: i % 2 ? "BANKING_MAINS" : "SSC_CGL_CHSL",
      });
      assert(q.validation.valid && q.independentVerification.matched, qlId);
      const policy = q.parameters.mockPolicy as { effectiveDifficulty: string };
      assert.equal(policy.effectiveDifficulty, q.difficultyBand, qlId);
      assert.equal(q.traceability.effectiveDifficulty, q.difficultyBand, qlId);
      if (bands.has(qlId)) assert.equal(bands.get(qlId), q.difficultyBand, qlId);
      bands.set(qlId, q.difficultyBand);
      stems.add(q.stem);
      distinct.add(q.stem);
    }
    if (stems.size === 1) fixed.push(qlId);
  }
  assert(fixed.length <= ({ "PRB-CP-001": 0, "PRB-CP-002": 16, "PRB-CP-003": 7 })[cpId]);
  for (let i = 0; i < 10; i++) {
    const request = { packageId: "PRB-001", cpId, count: entries.length, seed: "diversity:" + i };
    const ids = (language: "en" | "hi" | "pa") => batch({ ...request, language }).questions.map(q => q.questionLanguageId);
    const en = ids("en");
    assert.deepEqual(new Set(en), new Set(modes.keys()));
    assert.deepEqual(ids("hi"), en);
    assert.deepEqual(ids("pa"), en);
    const firstRound = en.slice(0, new Set(modes.values()).size).map(id => modes.get(id));
    assert.equal(new Set(firstRound).size, firstRound.length);
    if (cpId === "PRB-CP-002") assert(firstRound.slice(0, 3).includes("findComplementProbability"));
  }
  for (const difficulty of new Set(bands.values())) {
    const selected = [...bands].filter(([, band]) => band === difficulty).map(([id]) => id);
    for (const language of ["en", "hi", "pa"] as const) {
      const result = batch({ cpId, language, difficulty, count: selected.length, seed: "bands" });
      assert.deepEqual(new Set(result.questions.map(q => q.questionLanguageId)), new Set(selected));
    }
  }
  console.log(cpId, { uniqueStems: distinct.size, fixedEntries: fixed.length,
    distribution: ["Easy", "Medium", "Hard"].map(b => [...bands.values()].filter(v => v === b).length) });
}
