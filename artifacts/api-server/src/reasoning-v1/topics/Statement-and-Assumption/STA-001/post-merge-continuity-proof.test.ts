import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const shared = await import("../../../../question-studio/shared-generation-engine.ts");

const ALL_QLS = [
  "STA-QL-001",
  "STA-QL-002",
  "STA-QL-003",
  "STA-QL-004",
  "STA-QL-005",
  "STA-QL-006",
  "STA-QL-007",
  "STA-QL-008",
  "STA-QL-009",
] as const;
const LANGUAGES = ["en", "hi", "pa"] as const;

const packages = shared.listQuestionStudioPackages();
const packageIds = packages.map((entry: any) => String(entry.packageId));
assert.equal(
  new Set(packageIds).size,
  packageIds.length,
  "Shared Question Studio package IDs must remain unique after additive chapter integration.",
);

const staPackages = packages.filter((entry: any) => entry.packageId === "STA-001");
assert.equal(staPackages.length, 1, "STA-001 must appear exactly once in shared Question Studio capabilities.");

const sta = staPackages[0] as any;
assert.equal(sta.enabled, true);
assert.equal(sta.reviewOnly, true);
// Question Studio serves the exam-v2 package (authored trilingual bank).
assert.equal(sta.examV2Authority, "STA_001_EXAM_V2");
assert.equal(sta.permanentQlCount, ALL_QLS.length);
assert.deepEqual(sta.permanentQlIds, ALL_QLS);
assert.deepEqual(sta.supportedLanguages, LANGUAGES);
assert.equal(sta.questionBankStatus, "NOT_STORED");
assert.equal(sta.questionBankWritable, false);
assert.equal(sta.testEligibility, "INELIGIBLE");
assert.equal(sta.testEligible, false);
assert.equal(sta.mockTestEligible, false);
assert.equal(sta.publiclyPublishable, false);
assert.equal(sta.automaticStudentPublication, false);
assert.equal(sta.metadata.previousReleaseFreezeStatus, "STA-001-V4-1-FROZEN");

assert.equal(shared.isSta001QuestionStudioRequest({ packageId: "STA-001" }), true);
assert.equal(shared.isSta001QuestionStudioRequest({ canonicalProblemId: "STA-QL-006" }), true);
assert.equal(shared.isSta001QuestionStudioRequest({ cpId: "STA-CP-004" }), true);
assert.equal(
  shared.isSta001QuestionStudioRequest({ topic: "Reasoning", subtopic: "Statement & Assumption" }),
  true,
);

for (const qlId of ALL_QLS) {
  for (const language of LANGUAGES) {
    const request = {
      packageId: "STA-001",
      canonicalProblemId: qlId,
      // A passage item only prints in a passage form.
      patternId: qlId === "STA-QL-009" ? "STA_PASSAGE_BANK" : "BANK_4X5",
      language,
      count: 1,
      seed: `sta-post-merge:${qlId}:${language}`,
    } as const;

    const first = await shared.generateQuestion(request) as any;
    const replay = await shared.generateQuestion(request) as any;

    assert.equal(first.questions.length, 1);
    assert.deepEqual(first.questions, replay.questions, `${qlId}/${language} must replay deterministically.`);

    assert.equal(first.generationContext.packageId, "STA-001");
    assert.equal(first.generationContext.language, language);
    assert.equal(first.generationContext.integrationAuthority, "STA_001_EXAM_V2");

    const payload = first.questions[0] as Record<string, any>;
    assert.equal(payload.packageId, "STA-001");
    assert.equal(payload.qlId, qlId);
    assert.equal(payload.language, language);
    assert.equal(payload.questionBankWritable, false);
    assert.equal(payload.testEligible, false);
    assert.equal(payload.mockTestEligible, false);
    assert.equal(payload.publiclyPublishable, false);
    assert.equal(payload.automaticStudentPublication, false);
  }
}

const routeCandidates = [
  resolve(process.cwd(), "artifacts/api-server/src/routes/admin-question-studio-average.ts"),
  resolve(process.cwd(), "src/routes/admin-question-studio-average.ts"),
];
const routePath = routeCandidates.find((candidate) => existsSync(candidate));
assert.ok(routePath, "Unable to locate the shared admin Question Studio route source.");
const routeSource = readFileSync(routePath, "utf8");
assert.match(routeSource, /const\s+staRequest\s*=\s*isSta001QuestionStudioRequest\(/u);
assert.match(routeSource, /staRequest\s*\?\s*"STA-001"/u);
assert.match(routeSource, /const\s+reasoningRequest\s*=\s*staRequest\s*\|\|\s*worRequest/u);
assert.ok(routeSource.includes("reasoning-v1-sta-001"));
assert.ok(routeSource.includes("generateQuestionStudioQuestions({"));
assert.ok(routeSource.includes("cpId,"));
assert.ok(routeSource.includes("questionLanguageId,"));

console.log("PASS_STA_001_POST_MERGE_CONTINUITY_GUARD");
