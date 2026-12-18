import assert from "node:assert/strict";
import test from "node:test";
import { application } from "./exam-applications";
import {
  generateTsdEngineBatch as gen,
  replayTsd001Question,
  replayTsd002Question,
  tsd001EnginePackage,
  tsd002EnginePackage,
} from "../../../../../question-studio/quant-time-speed-distance";
import {
  getTsdIntegratedReviewRowsForAudit,
  replayTsdAuditReviewQuestion,
} from "../../../../../question-studio/quant-tsd-audit-review";
import { generateProfiledQuantBatch } from "../../../../../question-studio/quant-exam-profile";

test("All six applications have independent numerical solutions and four choices", () => {
  for (let id = 144; id <= 149; id++)
    for (let i = 0; i < 6; i++) {
      const en = application(id, i, "en"),
        p = en.input;
      const expected = [
        () => 3 / (1 / p.a! + 1 / p.b! + 1 / p.c!),
        () => 60 * (1 - p.avg! / p.moving!),
        () => (p.d! * (4 / 3 - 1) * 60) / (p.late! - p.second!),
        () => (p.gap! / (p.fast! - p.slow!)) * p.slow!,
        () => 330 * (p.sent! / p.heard! - 1) * 3.6,
        () => (p.b! - p.a!) / 3.6 / (1 / p.x! - 1 / p.y!),
      ][id - 144]!();
      for (const l of ["en", "hi", "pa"] as const) {
        const q = application(id, i, l);
        assert.ok(Math.abs(parseFloat(q.answerText) - expected) < 1e-7, q.stem);
        assert.equal(q.options[q.correctIndex], q.answerText);
        assert.equal(new Set(q.options).size, 4);
        assert.deepEqual(q.options.map(parseFloat), en.options.map(parseFloat));
      }
    }
});
test("All 149 question types support direct generation and exact native replay", async () => {
  for (let id = 1; id <= 149; id++) {
    const core = id < 84 || (id >= 143 && id < 149);
    const questionLanguageId = "TSD-QL-" + String(id).padStart(3, "0");
    const req = {
      engineId: "quant-v4",
      packageId: core ? "TSD-001" : "TSD-002",
      questionLanguageId,
      seed: "tsd-review-0",
      count: 1,
    } as const;
    const en = (await gen({ ...req, language: "en" }))!.questions[0]!;
    assert.equal(en.qlId, questionLanguageId);
    assert.equal(en.options![en.correctIndex!], en.answer);
    assert.equal(new Set(en.options).size, 4);
    if (id === 116) assert.match(String(en.stem), /8 m\/s and 7 m\/s/);
    for (const language of ["hi", "pa"] as const) {
      const linked = (core ? replayTsd001Question : replayTsd002Question)(
        en,
        language,
      );
      const native = (await gen({ ...req, language }))!.questions[0]!;
      assert.equal(linked.stem, native.stem, questionLanguageId);
      assert.equal(native.correctIndex, en.correctIndex);
      assert.equal(native.options![native.correctIndex!], native.answer);
      assert.deepEqual(linked.options, native.options);
    }
  }
});
test("The supplementary catalogue has stable native identities and answer positions", () => {
  const en = getTsdIntegratedReviewRowsForAudit().filter(
    (r) => r.language === "en",
  );
  assert.equal(en.length, 1576);
  for (const row of en) {
    assert.ok(row.qlId);
    for (const language of ["hi", "pa"] as const) {
      const native = replayTsdAuditReviewQuestion(
        row.questionId!,
        row.canonicalProblemId!,
        row.qlId,
        language,
      );
      assert.equal(native.correctIndex, row.correctIndex);
      assert.equal(native.options![native.correctIndex!], native.answer);
    }
  }
});
test("Chapter Mix covers the six checkpoints of each package in every language", async () => {
  for (const pkg of [tsd001EnginePackage(), tsd002EnginePackage()])
    for (const language of ["en", "hi", "pa"] as const)
      for (const difficulty of ["Easy", "Medium", "Mixed"] as const) {
        const { questions } = await generateProfiledQuantBatch({
          request: {
            engineId: "quant-v4",
            packageId: pkg.packageId,
            topic: pkg.topic,
            subtopic: pkg.subtopic,
            runtimeMode: pkg.runtimeMode,
            exam: "SSC CGL Tier 1",
            subject: "Quantitative Aptitude",
            count: 25,
            seed: "tsd-mix-1",
            language,
            difficulty,
          },
          count: 25,
          selectedCpIds: [],
          availableCpIds: pkg.cpIds,
          difficultyFilterSupported: pkg.difficultyFilterSupported,
          generateCandidateBatch: async (r) => (await gen(r))!,
        });
        assert.equal(questions.length, 25);
        assert.deepEqual(
          new Set(questions.map((q) => q.canonicalProblemId)),
          new Set(pkg.cpIds),
        );
        assert.equal(new Set(questions.map((q) => q.stem)).size, 25);
      }
});
