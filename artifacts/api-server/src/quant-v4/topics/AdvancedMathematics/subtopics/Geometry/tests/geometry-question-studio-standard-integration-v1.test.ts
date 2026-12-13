import { REMAINING_EXTENSION_QLS } from "../remaining-exam-patterns";
import { GEOMETRY_EXTENSIONS } from "../GEO-001/editorial-extensions";
import assert from "node:assert/strict";
import { generateQuestion, listQuantV4Packages } from "../../../../../generation-engine";
import {
  GEO_001_QUESTION_STUDIO_CP_IDS,
  GEO_001_QUESTION_STUDIO_QL_IDS,
  GEO_001_QUESTION_STUDIO_STANDARD_INTEGRATION_V1,
  inferGeo001QuestionStudioCpFromQl,
} from "../question-studio-standard-integration";
import { generateGeometryPermanentEnglishFrozenV1 } from "../permanent-review/geometry-permanent-english-freeze-v1";
import { generateGeometryPermanentMultilingualFrozenV1 } from "../permanent-review/geometry-permanent-multilingual-freeze-v1";
import { GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1 } from "../permanent-review/geometry-permanent-multilingual-freeze-proof-v1";

assert.equal(GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.lifecycle.multilingualFreezeProven, true);
assert.equal(GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.lifecycle.questionStudioIntegrationAllowed, true);
assert.equal(GEO_001_QUESTION_STUDIO_QL_IDS.length, 102);
assert.equal(GEO_001_QUESTION_STUDIO_CP_IDS.length, 14);
assert.equal(GEO_001_QUESTION_STUDIO_STANDARD_INTEGRATION_V1.lifecycle.questionStudioDiscoverable, true);
assert.equal(GEO_001_QUESTION_STUDIO_STANDARD_INTEGRATION_V1.lifecycle.questionBankWritable, false);

const packages = listQuantV4Packages().filter((pkg) => pkg.packageId === "GEO-001");
assert.equal(packages.length, 1, "normal Quant registry must expose GEO-001 exactly once");
const packageCard = packages[0] as any;
assert.equal(packageCard.enabled, true);
assert.equal(packageCard.runtimeMode, "QUESTION_STUDIO_ACTIVE");
assert.equal(packageCard.questionStudioDiscoverable, true);
assert.equal(packageCard.lifecycleStage, "REVIEW_ONLY");
assert.equal(packageCard.reviewSurfaceRequired, true);
assert.equal(packageCard.manualApprovalRequired, true);
assert.equal(packageCard.questionBankStatus, "NOT_STORED");
assert.equal(packageCard.questionBankWritable, false);
assert.equal(packageCard.testEligibility, "INELIGIBLE");
assert.equal(packageCard.publiclyPublishable, false);
assert.deepEqual(packageCard.supportedLanguages, ["en", "hi", "pa"]);
assert.deepEqual(packageCard.cpIds, GEO_001_QUESTION_STUDIO_CP_IDS);
assert.deepEqual(packageCard.questionLanguageIds, GEO_001_QUESTION_STUDIO_QL_IDS);

function assertFrozenParity(question: any, language: "en" | "hi" | "pa") {
  assert.equal(question.packageId, "GEO-001");
  assert.equal(question.patternId, "GEO-001");
  assert.equal(question.topic, "Advanced Mathematics");
  assert.equal(question.subtopic, "Geometry");
  assert.equal(question.language, language);
  assert.equal(question.runtimeMode, "QUESTION_STUDIO_ACTIVE");
  const extension = GEOMETRY_EXTENSIONS.find(q => q.qlId === question.qlId);
  assert.equal(question.reviewStatus, extension ? "EDITORIAL_EXTENSION_REVIEW_REQUIRED" : "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY");
  assert.equal(question.questionStudioDiscoverable, true);
  assert.equal(question.questionBankStatus, "NOT_STORED");
  assert.equal(question.questionBankWritable, false);
  assert.equal(question.testEligibility, "INELIGIBLE");
  assert.equal(question.testEligible, false);
  assert.equal(question.publiclyPublishable, false);
  assert.equal(question.options.length, 4);
  assert.equal(new Set(question.options).size, 4);
  assert.equal(question.answer, question.options[question.correctIndex]);
  assert.equal(question.canonicalProblemId, inferGeo001QuestionStudioCpFromQl(question.qlId));

  if (extension) {
    const expected = extension.generate(question.qlId, question.seed, language);
    assert.equal(question.text, expected.stem);
    assert.deepEqual(question.options, expected.options);
    assert.equal(question.correctIndex, expected.correctIndex);
    assert.equal(question.explanation, expected.explanation);
    assert.equal(question.metadata.multilingualFreezeProofAuthorityId, null);
    assert.equal(question.renderer, "text");
    return;
  }
  const variantIndex = Number(question.metadata.variantIndex);
  const frozen = language === "en"
    ? generateGeometryPermanentEnglishFrozenV1(question.qlId, question.seed, variantIndex)
    : generateGeometryPermanentMultilingualFrozenV1(
        question.qlId,
        question.seed,
        language === "hi" ? "hi-IN" : "pa-IN",
        variantIndex,
      );
  assert.equal(question.text, frozen.question);
  assert.deepEqual(question.options, [...frozen.options]);
  assert.equal(question.correctIndex, frozen.correctIndex);
  assert.equal(question.answer, frozen.canonicalAnswer);
  assert.equal(question.explanation, frozen.explanation);
  assert.equal(question.stemSvg, frozen.stemSvg);
  assert.equal(question.canonicalGeometryFingerprint, frozen.canonicalGeometryFingerprint);
  assert.equal(question.diagramFingerprint, frozen.diagramFingerprint);
  if (frozen.stemSvg) {
    assert.deepEqual(question.stimulusSvgs, [frozen.stemSvg]);
    assert.equal(question.renderer, "svg");
  } else {
    assert.equal(question.stimulusSvgs, undefined);
    assert.equal(question.renderer, "text");
  }
}

let qlLanguageCoverageCount = 0;
let diagramBearingPreviewCount = 0;
const sourcePatternDrifts: string[] = [];
for (const qlId of GEO_001_QUESTION_STUDIO_QL_IDS) {
  for (const language of ["en", "hi", "pa"] as const) {
    try {
    const result = await generateQuestion({
      packageId: "GEO-001" as never,
      questionLanguageId: qlId,
      language,
      count: 1,
      seed: `geo-qs-proof-${qlId.toLowerCase()}-${language}`,
    });
    assert.equal(result.questions.length, 1);
    const question = result.questions[0] as any;
    assert.equal(question.qlId, qlId);
    assertFrozenParity(question, language);
    if (question.stemSvg) diagramBearingPreviewCount += 1;
    qlLanguageCoverageCount += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      sourcePatternDrifts.push(`${qlId}/${language}: ${message}`);
    }
  }
}
if (sourcePatternDrifts.length) {
  throw new Error(`Geometry localization source/template mismatches (${sourcePatternDrifts.length}):\n${sourcePatternDrifts.join("\n---\n")}`);
}
assert.equal(qlLanguageCoverageCount, 306);
assert.ok(diagramBearingPreviewCount > 0);

for (const cpId of GEO_001_QUESTION_STUDIO_CP_IDS) {
  const result = await generateQuestion({
    packageId: "GEO-001" as never,
    canonicalProblemId: cpId,
    language: "en",
    count: 1,
    seed: `geo-qs-cp-proof-${cpId.toLowerCase()}`,
  });
  assert.equal((result.questions[0] as any).canonicalProblemId, cpId);
  assertFrozenParity(result.questions[0] as any, "en");
}

const mixed = await generateQuestion({
  packageId: "GEO-001" as never,
  language: "en",
  count: 102,
  seed: "geo-qs-proof-all-102",
});
assert.deepEqual(
  [...new Set(mixed.questions.map((question: any) => question.qlId))].sort(),
  [...GEO_001_QUESTION_STUDIO_QL_IDS].sort(),
);
assert.equal(mixed.generationContext.questionBankWritable, false);
assert.equal(mixed.generationContext.testEligible, false);
assert.equal(mixed.generationContext.publiclyPublishable, false);

const topicRoute = await generateQuestion({
  topic: "Advanced Mathematics",
  subtopic: "Geometry",
  language: "hi",
  count: 2,
  seed: "geo-qs-topic-selector-proof",
});
for (const question of topicRoute.questions as any[]) assertFrozenParity(question, "hi");

const mixedDifficultyProbe = await generateQuestion({
  packageId: "GEO-001" as never,
  language: "en",
  count: 12,
  seed: "geo-qs-mixed-difficulty-proof",
});
for (const question of mixedDifficultyProbe.questions as any[]) {
  const variantIndex = Number(question.metadata.variantIndex);
  if (GEOMETRY_EXTENSIONS.some(q => q.qlId === question.qlId)) {
    assert.equal(question.difficulty, "Medium");
    assert.equal(question.proceduralLogic.difficultyRoutingMode, "EDITORIAL_EXTENSION_MIXED");
    continue;
  }
  const frozen = generateGeometryPermanentEnglishFrozenV1(question.qlId, question.seed, variantIndex);
  assert.equal(question.difficulty, frozen.difficulty);
  assert.equal(question.difficultyLabel, frozen.difficulty);
  assert.equal(question.proceduralLogic.sourceDifficulty, frozen.difficulty);
  assert.equal(question.proceduralLogic.difficultyRoutingMode, "FROZEN_SOURCE_MIXED");
}

for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  const result = await generateQuestion({
    packageId: "GEO-001" as never,
    difficulty,
    language: "en",
    count: difficulty === "Hard" ? 1 : 8,
    seed: `geo-qs-explicit-difficulty-${difficulty.toLowerCase()}`,
  });
  assert.ok(result.questions.length >= 1);
  for (const question of result.questions as any[]) {
    assert.equal(question.difficulty, difficulty);
    assert.equal(question.difficultyLabel, difficulty);
    assert.equal(question.proceduralLogic.sourceDifficulty, difficulty);
    assert.equal(question.proceduralLogic.difficultyRoutingMode, GEOMETRY_EXTENSIONS.some(q => q.qlId === question.qlId) ? "EDITORIAL_EXTENSION_DIFFICULTY_MATCH" : "FROZEN_SOURCE_DIFFICULTY_MATCH");
  }
}

await assert.rejects(
  () => generateQuestion({
    packageId: "GEO-001" as never,
    questionLanguageId: "GEO-QL-001",
    difficulty: "Hard",
    count: 1,
    seed: "geo-qs-unreachable-hard-proof",
  }),
  /has no Hard Question Studio QLs|has no Hard Geometry variant/u,
);

await assert.rejects(
  () => generateQuestion({ packageId: "GEO-001" as never, questionLanguageId: "GEO-QL-999", count: 1 }),
  /Unknown question language/u,
);
await assert.rejects(
  () => generateQuestion({ packageId: "GEO-001" as never, canonicalProblemId: "GEO-CP-999", count: 1 }),
  /Unknown canonical problem/u,
);
await assert.rejects(
  () => generateQuestion({
    packageId: "GEO-001" as never,
    canonicalProblemId: "GEO-CP-001",
    questionLanguageId: "GEO-QL-075",
    count: 1,
  }),
  /belongs to/u,
);

console.log(JSON.stringify({
  status: "PASS_GEOMETRY_NORMAL_QUESTION_STUDIO_INTEGRATION_V1",
  packageId: "GEO-001",
  permanentQlCount: 75,
  editorialExtensionQlCount: 27,
  questionStudioQlCount: 102,
  cpCount: 14,
  languages: ["en", "hi", "pa"],
  qlLanguageCoverageCount,
  cpCoverageCount: 14,
  mixedBatchCoverageCount: mixed.questions.length,
  diagramBearingPreviewCount,
  questionStudioDiscoverable: true,
  questionBankWritable: false,
  testEligible: false,
  publiclyPublishable: false,
  sourceMultilingualFreezeArtifactId: GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.proof.artifactId,
  postProofNextGate: GEO_001_QUESTION_STUDIO_STANDARD_INTEGRATION_V1.postProofNextGate,
}, null, 2));

for (const def of GEOMETRY_EXTENSIONS) {
  const seen = new Set<string>();
  for (let i = 0; i < 60; i++) {
    const seed = "cp001-extension-" + i;
    const en = def.generate(def.qlId, seed, "en");
    seen.add(en.reviewId);
    for (const locale of ["hi", "pa"] as const) {
      const localized = def.generate(def.qlId, seed, locale);
      assert.equal(localized.reviewId, en.reviewId);
      assert.equal(localized.correctIndex, en.correctIndex);
      assert.deepEqual(localized.options, en.options);
    }
  }
  assert.equal(seen.size, 6);
  await assert.rejects(() => generateQuestion({packageId:"GEO-001" as never, questionLanguageId:def.qlId, difficulty:"Easy", count:1}), /has no Easy/);
}
const cp001 = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId:"GEO-CP-001", count:9, language:"en", seed:"cp001-all-nine"});
assert.equal(new Set(cp001.questions.map((q:any)=>q.qlId)).size,9);

const cp002 = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId:"GEO-CP-002", count:7, language:"pa", seed:"cp002-all-seven"});
assert.equal(new Set(cp002.questions.map((q:any)=>q.qlId)).size,7);
for (const q of cp002.questions as any[]) {
  assert.equal(q.canonicalProblemId, "GEO-CP-002");
  assertFrozenParity(q, "pa");
}

const cp003 = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId:"GEO-CP-003", count:10, language:"hi", seed:"cp003-all-ten"});
assert.equal(new Set(cp003.questions.map((q:any)=>q.qlId)).size,10);
for (const q of cp003.questions as any[]) {
  assert.equal(q.canonicalProblemId, "GEO-CP-003");
  assertFrozenParity(q, "hi");
}

for (const language of ["en","hi","pa"] as const) {
  const cp004 = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId:"GEO-CP-004", count:7, language, seed:"cp004-all-seven"});
  assert.equal(new Set(cp004.questions.map((q:any)=>q.qlId)).size,7);
  for (const q of cp004.questions as any[]) {
    assert.equal(q.canonicalProblemId, "GEO-CP-004");
    assertFrozenParity(q, language);
  }
}

for (const language of ["en","hi","pa"] as const) {
  const cp005 = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId:"GEO-CP-005", count:9, language, seed:"cp005-all-nine"});
  assert.equal(new Set(cp005.questions.map((q:any)=>q.qlId)).size,9);
  for (const q of cp005.questions as any[]) {
    assert.equal(q.canonicalProblemId, "GEO-CP-005");
    assertFrozenParity(q, language);
  }
}

for (const extension of REMAINING_EXTENSION_QLS) {
  const canonicalProblemId = extension.cpId;
  const expected = GEO_001_QUESTION_STUDIO_QL_IDS.filter(id => inferGeo001QuestionStudioCpFromQl(id) === canonicalProblemId);
  for (const language of ["en","hi","pa"] as const) {
    const batch = await generateQuestion({packageId:"GEO-001" as never, canonicalProblemId, count:expected.length, language, seed:canonicalProblemId+"-all"});
    assert.deepEqual(new Set(batch.questions.map((q:any) => q.qlId)),new Set(expected));
    for (const q of batch.questions as any[]) {
      assert.equal(q.canonicalProblemId, canonicalProblemId);
      assertFrozenParity(q, language);
    }
  }
}
