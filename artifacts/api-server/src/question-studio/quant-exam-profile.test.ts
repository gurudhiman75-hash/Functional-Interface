import assert from "node:assert/strict";
import test from "node:test";

import {
  allocateQuantDifficultyCounts,
  buildQuantExamProfilePlan,
  generateProfiledQuantBatch,
  resolveQuantExamProfile,
  scoreQuantQuestionForProfile,
} from "./quant-exam-profile";

test("resolves known exam aliases and keeps the existing fallback", () => {
  assert.equal(resolveQuantExamProfile("IBPS PO Prelims").id, "IBPS_PO_PRE");
  assert.equal(resolveQuantExamProfile("punjab psssb clerk").id, "PUNJAB_PSSSB_CLERK");
  assert.equal(resolveQuantExamProfile("unknown exam").id, "SSC_CGL_T1");
});

test("allocates mixed difficulty counts exactly", () => {
  assert.deepEqual(
    allocateQuantDifficultyCounts(10, { Easy: 20, Medium: 50, Hard: 30 }),
    { Easy: 2, Medium: 5, Hard: 3 },
  );
});

test("builds an exact mixed plan across multiple selected CPs", () => {
  const plan = buildQuantExamProfilePlan({
    exam: "SSC CGL Tier 1",
    requestedDifficulty: "Mixed",
    difficultyDistribution: { Easy: 20, Medium: 50, Hard: 30 },
    count: 10,
    seed: "mixed-multi-cp",
    selectedCpIds: ["CP-001", "CP-002", "CP-003"],
  });

  assert.equal(plan.mixed, true);
  assert.deepEqual(plan.difficultyCounts, { Easy: 2, Medium: 5, Hard: 3 });
  assert.deepEqual(plan.cpCounts, {
    "CP-001": 4,
    "CP-002": 3,
    "CP-003": 3,
  });

  const total = plan.assignments.reduce((sum, entry) => sum + entry.count, 0);
  assert.equal(total, 10);

  const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
  const byCp = new Map<string, number>();
  for (const assignment of plan.assignments) {
    byDifficulty[assignment.difficulty] += assignment.count;
    const cpId = assignment.cpId ?? "__chapter_mix__";
    byCp.set(cpId, (byCp.get(cpId) ?? 0) + assignment.count);
  }

  assert.deepEqual(byDifficulty, { Easy: 2, Medium: 5, Hard: 3 });
  assert.equal(byCp.get("CP-001"), 4);
  assert.equal(byCp.get("CP-002"), 3);
  assert.equal(byCp.get("CP-003"), 3);
});

test("rejects a batch smaller than the selected CP count", () => {
  assert.throws(
    () => buildQuantExamProfilePlan({
      exam: "SSC CGL",
      requestedDifficulty: "Medium",
      count: 2,
      seed: "too-small",
      selectedCpIds: ["CP-1", "CP-2", "CP-3"],
    }),
    /Question count must be at least the number of selected CPs/,
  );
});

test("keeps exam-profile context scoring semantics", () => {
  const profile = resolveQuantExamProfile("IBPS PO Prelims");
  const finance = scoreQuantQuestionForProfile(
    { text: "An account has income, expenditure and profit values 1200, 800 and 400." },
    profile,
  );
  const votes = scoreQuantQuestionForProfile(
    { text: "A candidate received 1200 votes out of 2000 votes." },
    profile,
  );
  assert.ok(finance > votes);
});


test("GEO-001 source-aware mixed CP plan never assigns unsupported Hard", () => {
  const plan = buildQuantExamProfilePlan({
    exam: "SSC CGL Tier 1", requestedDifficulty: "Mixed", count: 3,
    selectedCpIds: ["GEO-CP-001"], seed: "qs197-geo001-cp001-regression",
    supportedDifficultiesByCp: { "GEO-CP-001": ["Easy", "Medium"] },
  });
  assert.equal(plan.sourceDifficultyConstrained, true);
  assert.equal(plan.difficultyCounts.Hard, 0);
  assert.equal(plan.assignments.reduce((sum, a) => sum + a.count, 0), 3);
  assert.ok(plan.assignments.every(a => a.cpId === "GEO-CP-001" && a.difficulty !== "Hard"));
  assert.deepEqual(plan.cpCounts, { "GEO-CP-001": 3 });
});

test("source-constrained mixed batches respect distinct CP eligibility", () => {
  const plan = buildQuantExamProfilePlan({
    requestedDifficulty: "Mixed", count: 6, seed: "source-two-cps",
    selectedCpIds: ["CP-EASY", "CP-HARD"],
    supportedDifficultiesByCp: { "CP-EASY": ["Easy"], "CP-HARD": ["Hard"] },
  });
  assert.equal(plan.difficultyCounts.Easy, 3);
  assert.equal(plan.difficultyCounts.Hard, 3);
  assert.equal(plan.difficultyCounts.Medium, 0);
  assert.ok(plan.assignments.every(a => a.difficulty === (a.cpId === "CP-EASY" ? "Easy" : "Hard")));
});

test("explicit unsupported difficulty is rejected rather than silently relabeled", () => {
  assert.throws(() => buildQuantExamProfilePlan({
    requestedDifficulty: "Hard", count: 1, seed: "source-explicit-hard",
    selectedCpIds: ["GEO-CP-001"],
    supportedDifficultiesByCp: { "GEO-CP-001": ["Easy", "Medium"] },
  }), (error: any) => error.code === "SOURCE_DIFFICULTY_UNAVAILABLE");
});

test("source-constrained input cannot invent missing CP availability", () => {
  assert.throws(() => buildQuantExamProfilePlan({
    requestedDifficulty: "Mixed", count: 1, seed: "source-missing-cp",
    selectedCpIds: ["UNKNOWN"], supportedDifficultiesByCp: {},
  }), (error: any) => error.code === "SOURCE_DIFFICULTY_UNAVAILABLE");
});

const pnlCoreCpIds = Array.from({ length: 6 }, (_, i) => `PNL-CP-00${i + 1}`);

async function testProfitLossBatch(count: number, options: {
  packageId?: string;
  availableCpIds?: string[];
  selectedCpIds?: string[];
  questionLanguageId?: string;
  patternId?: string;
} = {}) {
  const candidateRequests: Array<string | undefined> = [];
  const result = await generateProfiledQuantBatch({
    request: {
      engineId: "quant-v4",
      packageId: options.packageId ?? "PNL-001-REVIEW",
      difficulty: "Medium",
      language: "en",
      count,
      seed: "pnl-coverage-regression",
      questionLanguageId: options.questionLanguageId,
      patternId: options.patternId,
    },
    selectedCpIds: options.selectedCpIds ?? [],
    availableCpIds: options.availableCpIds ?? pnlCoreCpIds,
    examProfileId: "SSC_CGL_T1",
    count,
    generateCandidateBatch: async (request) => {
      candidateRequests.push(request.canonicalProblemId);
      return { questions: Array.from({ length: request.count ?? 0 }, (_, index) => ({
        questionId: `${request.seed}:${index}`,
        canonicalProblemId: request.canonicalProblemId,
        text: (request.canonicalProblemId ?? pnlCoreCpIds[0]) === pnlCoreCpIds[0]
          ? `salary income marks ${request.seed} ${index}`
          : `selling price ${request.seed} ${index}`,
      })) };
    },
  });
  return { ...result, candidateRequests };
}

for (const packageId of ["PNL-001", "PNL-001-REVIEW", "PNL-002"]) {
  test(`${packageId} Chapter Mix reserves places for every registered checkpoint`, async () => {
    const cpIds = packageId === "PNL-002" ? ["PNL2-CP-001", "PNL2-CP-002", "PNL2-CP-003"] : pnlCoreCpIds;
    for (const count of [cpIds.length, 10, 25]) {
      const result = await testProfitLossBatch(count, { packageId, availableCpIds: cpIds });
      assert.equal(result.questions.length, count);
      assert.deepEqual([...new Set(result.candidateRequests)].sort(), cpIds);
      for (const cpId of cpIds) {
        const actual = result.questions.filter((question) => question.canonicalProblemId === cpId).length;
        assert.equal(actual, result.plan.cpCounts[cpId]);
        assert.ok(actual >= Math.floor(count / cpIds.length));
        assert.ok(actual <= Math.ceil(count / cpIds.length));
      }
    }
  });
}

test("small Profit & Loss mixes cover distinct CPs and replay deterministically", async () => {
  const first = await testProfitLossBatch(4);
  const second = await testProfitLossBatch(4);
  assert.equal(new Set(first.questions.map((question) => question.canonicalProblemId)).size, 4);
  assert.deepEqual(first.questions, second.questions);
});

test("explicit checkpoint and exact type requests keep their scope", async () => {
  const selected = await testProfitLossBatch(6, { selectedCpIds: [pnlCoreCpIds[4]] });
  assert.deepEqual(selected.plan.cpCounts, { "PNL-CP-005": 6 });
  for (const options of [
    { questionLanguageId: "PNL-QL-150" },
    { patternId: "PNL-CP-006" },
  ]) {
    const result = await testProfitLossBatch(6, options);
    assert.deepEqual(result.plan.cpCounts, { __chapter_mix__: 6 });
    assert.deepEqual(result.candidateRequests, [undefined]);
  }
});

test("automatic mixes include selectable exam-gap CPs even when ranking favors another CP", async () => {
  for (const [packageId, prefix, count] of [["AVG-001", "AVG", 7], ["PCT-003", "PCT", 10], ["SAP", "SAP", 13]] as const) {
    const availableCpIds = Array.from({ length: count }, (_, i) => prefix + "-CP-" + String(i + 1).padStart(3, "0"));
    const result = await testProfitLossBatch(25, { packageId, availableCpIds });
    assert.deepEqual([...new Set(result.questions.map(q => q.canonicalProblemId))].sort(), availableCpIds);
    assert.equal(result.questions.length, 25);
    assert.deepEqual(result.plan.chapterMixOmissions, []);
  }
});

const mix = (options: Partial<Parameters<typeof generateProfiledQuantBatch>[0]> = {}) =>
  generateProfiledQuantBatch({
    request: { packageId: "PRT-001", difficulty: "Medium", seed: "mix", count: 7, language: "en" },
    count: 7,
    availableCpIds: ["A", "B", "C"],
    selectedCpIds: [],
    generateCandidateBatch: async r => ({
      questions: Array.from({ length: r.count! }, () => ({ canonicalProblemId: r.canonicalProblemId })),
    }),
    ...options,
  });

test("a source without the requested band yields its places to eligible CPs and reports the gap", async () => {
  const result = await mix({ generateCandidateBatch: async r => {
    if (r.canonicalProblemId === "B") throw Error("No active PRT-001 QLs match B / Medium");
    return { questions: Array.from({ length: r.count! }, () => ({ canonicalProblemId: r.canonicalProblemId })) };
  } });
  assert.deepEqual(Object.values(result.plan.cpCounts).sort(), [3, 4]);
  assert.equal(result.plan.chapterMixOmissions?.[0]?.cpId, "B");
  assert.equal(result.questions.length, 7);
});

test("capacity limits redistribute extra slots without losing finite CPs", async () => {
  const result = await mix({ generateCandidateBatch: async r => {
    if (r.canonicalProblemId === "B" && r.count! > 1) throw Error("Only 1 PNC source candidates match these filters");
    return { questions: Array.from({ length: r.count! }, () => ({ canonicalProblemId: r.canonicalProblemId })) };
  } });
  assert.deepEqual(result.plan.cpCounts, { A: 3, B: 1, C: 3 });
  assert.equal(result.questions.length, 7);
});

test("mixed bands preserve distinct CPs and the requested difficulty counts", async () => {
  const result = await mix({
    request: { packageId: "TRG-001", difficulty: "Mixed", count: 3, seed: "mixed", language: "en" },
    supportedDifficultiesByCp: { A: ["Easy","Medium","Hard"], B: ["Easy"], C: ["Hard"] },
    difficultyDistribution: { Easy: 33, Medium: 34, Hard: 33 }, count: 3,
  });
  assert.deepEqual(result.plan.cpCounts, { A: 1, B: 1, C: 1 });
  assert.deepEqual(result.plan.difficultyCounts, { Easy: 1, Medium: 1, Hard: 1 });
  assert.equal(result.questions.find(q => q.canonicalProblemId === "A")?.difficulty, "Medium");
});

test("short or invalid pools cannot fabricate coverage or hide source errors", async () => {
  await assert.rejects(mix({ generateCandidateBatch: async () => ({ questions: [] }) }), /Insufficient eligible/);
  await assert.rejects(mix({ generateCandidateBatch: async () => ({ questions: [{ canonicalProblemId: "OTHER" }] }) }), /different checkpoint/);
  await assert.rejects(mix({ generateCandidateBatch: async () => { throw Error("answer binding drift"); } }), /answer binding drift/);
});
