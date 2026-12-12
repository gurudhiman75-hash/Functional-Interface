import assert from "node:assert/strict";
import test from "node:test";
import { quantV4QuestionStudioAdapter as quant } from "./engines/quant-v4-adapter";
import { generateProfiledQuantBatch } from "./quant-exam-profile";

// Use Banking Mains for DI so that the stacked and multi-series sources are eligible.
// The remaining exceptions have no matching Medium source under SSC CGL Tier 1.
const unavailable: Record<string, string[]> = {
  ALGEBRA: ["ALG-CP-001", "ALG-CP-004", "ALG-CP-006"],
  "GEO-001": ["GEO-CP-002", "GEO-CP-008"],
  "PNC-SOURCE-REVIEW": ["PNC-SOURCE-BOUNDED-SCORE", "PNC-SOURCE-WORKED"],
  "PRB-001": ["PRB-CP-001"],
  "PRT-001": ["PRT-CP-007"],
};

for (const pkg of quant.listPackages().filter(p => p.enabled && p.cpIds.length > 1)) {
  const { packageId, topic, subtopic, runtimeMode, cpIds } = pkg;
  test(packageId + " covers its eligible CP inventory in the final Chapter Mix", async () => {
    const { questions, plan } = await generateProfiledQuantBatch({
      request: {
        engineId: "quant-v4", packageId, topic, subtopic, runtimeMode,
        exam: packageId.startsWith("DI-") ? "Banking Mains" : "SSC CGL Tier 1",
        subject: "Quantitative Aptitude", count: 25, seed: "quant-mix-audit-1",
        language: pkg.supportedLanguages[0],
        difficulty: pkg.difficultyFilterSupported === false ? undefined : "Medium",
      },
      count: 25, selectedCpIds: [], availableCpIds: cpIds,
      forwardLegacyExamProfile: ["AVG-001", "TMW-001", "NUM-001"].includes(packageId),
      difficultyFilterSupported: pkg.difficultyFilterSupported,
      generateCandidateBatch: request => quant.generate(request),
    });
    const missing = unavailable[packageId] ?? [];
    assert.equal(questions.length, 25);
    assert.deepEqual(plan.chapterMixOmissions?.map(x => x.cpId).sort(), missing);
    const counts: Record<string, number> = {};
    for (const question of questions) {
      const cp = String(question.canonicalProblemId);
      counts[cp] = (counts[cp] ?? 0) + 1;
    }
    assert.deepEqual(Object.keys(counts).sort(), cpIds.filter(cp => !missing.includes(cp)).sort());
    assert.deepEqual(counts, plan.cpCounts);
    // The finite PNC source groups have different numbers of unique rows.
    if (packageId !== "PNC-SOURCE-REVIEW") {
      const sizes = Object.values(counts);
      assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
    }
  });
}
