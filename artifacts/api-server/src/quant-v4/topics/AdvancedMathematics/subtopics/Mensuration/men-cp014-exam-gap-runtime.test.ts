import assert from "node:assert/strict";
import test from "node:test";
import { generateMensurationStandardQuestionStudioBatch } from "./mensuration-question-studio-standard-runtime-v3";
import { MENSURATION_CP014_ENTRIES, generateMenCp014Batch, isMenCp014Selector } from "./men-cp014-exam-gap-runtime";

const LANGS = ["en", "hi", "pa"] as const;

test("MEN-CP-014 has 18 QLs over 6 modes and is selector-only", () => {
  assert.equal(MENSURATION_CP014_ENTRIES.length, 18);
  assert.equal(new Set(MENSURATION_CP014_ENTRIES.map((e) => e.solveMode)).size, 6);
  assert.ok(isMenCp014Selector("MEN-CP-014") && isMenCp014Selector("MEN-003-QL-007") && !isMenCp014Selector("MEN-CP-013"));
  const def = generateMensurationStandardQuestionStudioBatch({ seed: "a", count: 12 });
  assert.ok(def.questions.every((q: any) => q.cpId !== "MEN-CP-014"));
});

test("every QL gives four distinct options, one correct, native steps in en/hi/pa", () => {
  for (const language of LANGS) {
    for (const e of MENSURATION_CP014_ENTRIES) {
      for (const seed of ["t1", "t2", "t3", "t4"]) {
        const q: any = generateMenCp014Batch({ qlId: e.qlId, seed, language, count: 1 }).questions[0];
        assert.equal(new Set(q.options).size, 4, `${e.qlId} options`);
        assert.equal(q.options[q.correctIndex], q.answer);
        assert.ok(q.explanation.steps.length >= 5);
        if (language !== "en") {
          const prose = [q.stem, ...q.explanation.steps].join(" ").replace(/\\[a-zA-Z]+/g, " ").replace(/\b(cm|min|text|litres?|theta)\b/g, "");
          assert.ok(!/[A-Za-z]{4,}/.test(prose), `${e.qlId} ${language} English: ${prose.match(/[A-Za-z]{4,}/g)}`);
        }
      }
    }
  }
});

test("standard Question Studio serves MEN-CP-014 on explicit request", () => {
  const r: any = generateMensurationStandardQuestionStudioBatch({ canonicalProblemId: "MEN-CP-014", seed: "x", count: 6, language: "hi" });
  assert.equal(r.questions.length, 6);
  assert.ok(r.questions.every((q: any) => q.cpId === "MEN-CP-014" && q.reviewOnly === true && q.packageId === "MENSURATION"));
});
