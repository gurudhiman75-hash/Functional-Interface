import { revisionBase } from "../../lib/question-studio-quality";
import { punKey } from "../pun-selection";
import assert from "node:assert/strict";

import { languageV1QuestionStudioAdapter } from "./language-v1-adapter";
import {
  PUN_001_QUESTION_STUDIO_CP_IDS_V1,
  PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1,
  PUN_001_PACKAGE_V1,
  isPun001QuestionStudioRequestV1,
  languageV1Pun001QuestionStudioAdapterV1,
} from "./language-v1-pun001-adapter-v1";

const pkg = PUN_001_PACKAGE_V1;
assert.equal(pkg.engineId, "language-v1");
assert.equal(pkg.packageId, "PUN-001");
assert.equal(pkg.lifecycleStage, undefined);
assert.equal(pkg.testEligibility, "PENDING_APPROVAL");
assert.equal(pkg.questionBankWritable, true);
assert.equal(pkg.manualApprovalRequired, true);
assert.equal(pkg.questionBankAcceptanceMode, "FULL_RELEASE");
assert.equal(pkg.testEligible, false);
assert.equal(pkg.mockTestEligible, false);
assert.equal(pkg.publiclyPublishable, false);
assert.equal(pkg.automaticStudentPublication, false);
assert.equal(pkg.productionReleaseAuthorized, false);
assert.deepEqual(pkg.supportedLanguages, ["pa"]);
assert.deepEqual(pkg.supportedDifficulties, ["Easy", "Medium", "Hard"]);
assert.equal(pkg.cpIds.length, 27);
assert.deepEqual(pkg.cpIds, PUN_001_QUESTION_STUDIO_CP_IDS_V1);
const metadata = pkg.metadata as Record<string, unknown>;
assert.equal(metadata.approvedCombinedContentTip, "b1c416e0463dd16c4e388864ba75877e0c727934");
assert.equal(metadata.finalGapClosureMergeCommit, "b1c416e0463dd16c4e388864ba75877e0c727934");
assert.equal(metadata.finalClosureDate, "2026-09-24");
assert.equal(metadata.chapterFreezeStatus, "CP001_027_EDITORIAL_REVIEW_PENDING");
assert.equal(metadata.atomicAuthorityCount, 17962);
assert.equal(metadata.questionFamilyCount, 578);
assert.equal(metadata.aggregateSemanticCapacity, 7976108508694);

const compositePackage = languageV1QuestionStudioAdapter
  .listPackages()
  .find((candidate) => candidate.packageId === PUN_001_QUESTION_STUDIO_PACKAGE_ID_V1);
assert.ok(compositePackage, "language-v1 must expose PUN-001");
assert.equal(compositePackage?.enabled, true);

assert.equal(
  isPun001QuestionStudioRequestV1({
    packageId: "PUN-001",
    language: "pa",
  }),
  true,
);
assert.equal(
  isPun001QuestionStudioRequestV1({
    canonicalProblemId: "PUN-001-CP009-F01",
    language: "pa",
  }),
  true,
);
assert.equal(
  isPun001QuestionStudioRequestV1({
    packageId: "ENG-003",
    language: "en",
  }),
  false,
);

const explicitRequest = {
  packageId: "PUN-001",
  canonicalProblemId: "PUN-001-CP009-F01",
  language: "pa" as const,
  difficulty: "Easy" as const,
  runtimeMode: "review-only",
  count: 6,
  seed: "pun001-regression-explicit",
};
// Compare the real language router with the package adapter, including history.
const idiomRequest = {
  packageId: "PUN-001", language: "pa" as const,
  canonicalProblemId: "PUN-001-CP011", seed: "idioms-coverage",
  difficulty: "Mixed" as const, count: 27,
};
const idiomMixed = await languageV1QuestionStudioAdapter.generate(idiomRequest);
assert.equal(idiomMixed.questions.length, 27);
assert.equal(metadata.revisionPolicy, "EDITORIAL_REVISION");
const generated = idiomMixed.questions[0]!;
assert.equal(generated.readOnly, false);
assert.equal(generated.revisionPolicy, "EDITORIAL_REVISION");
assert.equal(idiomMixed.generationContext?.revisionPolicy, "EDITORIAL_REVISION");
const legacy = { ...generated, readOnly: true, revisionPolicy: "SOURCE_GENERATOR_ONLY" };
assert.deepEqual(revisionBase(legacy), generated);
assert.equal(legacy.readOnly, true);
assert.equal(legacy.revisionPolicy, "SOURCE_GENERATOR_ONLY");
for (const packageId of ["COM-003", "ENG-001", undefined]) {
  const protectedItem = { ...legacy, packageId };
  assert.equal(revisionBase(protectedItem).revisionPolicy, "SOURCE_GENERATOR_ONLY");
}
assert.equal(new Set(idiomMixed.questions.map(q => q.familyId)).size, 10);
for (const [id, difficulty, capacity] of [
  ["F01", "Easy", 204], ["F02", "Easy", 204], ["F03", "Medium", 204],
  ["F04", "Medium", 204], ["F05", "Medium", 204], ["F06", "Medium", 40438],
  ["F07", "Hard", 40438], ["F08", "Hard", 161752], ["F09", "Medium", 52],
] as const) {
  const request = { ...idiomRequest, canonicalProblemId: "PUN-001-CP011-" + id,
    difficulty, count: Math.min(50, capacity) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys = new Set<string>();
  const limit = Math.min(capacity, 204);
  while (keys.size < limit) {
    const count = Math.min(50, limit - keys.size);
    const batch = await languageV1QuestionStudioAdapter.generate({
      ...request, count, punExcludedKeys: [...keys],
    });
    if (!keys.size) assert.deepEqual(batch.questions, direct.questions);
    assert.equal(batch.questions.length, count);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.humanReviewApproved, false);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.difficulty, difficulty);
      if (id === "F03") assert(!String(q.stem).includes("____"));
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!keys.has(key), id + " repeated a question");
      keys.add(key);
    }
  }
  if (limit === capacity) {
    await assert.rejects(() => languageV1QuestionStudioAdapter.generate({
      ...request, count: 1, punExcludedKeys: [...keys],
    }), { statusCode: 409, message: /No unused CP011/ });
  }
  const reset = await languageV1QuestionStudioAdapter.generate(request);
  assert.deepEqual(reset.questions, direct.questions);
}

// A history retry should change more than the outlier in an odd-one-out question.
const oddRequest = { ...explicitRequest, canonicalProblemId: "PUN-001-CP003-F05",
  seed: "fixed", difficulty: "Medium" as const, count: 25 };
const firstOdd = await languageV1Pun001QuestionStudioAdapterV1.generate(oddRequest);
const nextOdd = await languageV1Pun001QuestionStudioAdapterV1.generate({
  ...oddRequest, punExcludedKeys: firstOdd.questions.map(q =>
    punKey(q.stem, q.options, q.questionId, q.correctIndex)),
});
assert.equal(nextOdd.questions.length, 25);
for (const [i, q] of nextOdd.questions.entries()) {
  const prior = new Set(firstOdd.questions[i]!.authorityIds as string[]);
  assert((q.authorityIds as string[]).filter(id => prior.has(id)).length < 3,
    "F05 history retry repeated the same trio");
}

const explicitA = await languageV1Pun001QuestionStudioAdapterV1.generate(explicitRequest);
const explicitB = await languageV1QuestionStudioAdapter.generate(explicitRequest);
assert.deepEqual(explicitA, explicitB, "composite language-v1 routing must preserve PUN-001 output");
assert.deepEqual(
  await languageV1Pun001QuestionStudioAdapterV1.generate(explicitRequest),
  explicitA,
  "PUN-001 generation must replay deterministically",
);
assert.equal(explicitA.questions.length, 6);

for (const question of explicitA.questions) {
  assert.equal(question.packageId, "PUN-001");
  assert.equal(question.cpId, "PUN-001-CP009");
  assert.equal(question.familyId, "F01");
  assert.equal(question.language, "pa");
  assert.equal(question.locale, "pa-IN");
  assert.equal(question.script, "Guru");
  assert.equal(question.difficulty, "Easy");
  assert.equal(question.registrationStatus, "REGISTERED_MANUAL_APPROVAL");
  assert.equal(question.reviewOnly, false);
  assert.equal(question.questionBankWritable, true);
  assert.equal(question.testEligible, false);
  assert.equal(question.mockTestEligible, false);
  assert.equal(question.publiclyPublishable, false);
  assert.equal(question.productionReleased, false);
  assert.equal(question.permanentQlAllocation, "NOT_ALLOCATED");

  const options = question.options as unknown[];
  assert.equal(options.length, 4);
  assert.equal(new Set(options).size, 4);
  assert.ok(Number.isInteger(question.correctIndex));
  assert.ok((question.correctIndex as number) >= 0);
  assert.ok((question.correctIndex as number) < options.length);
  assert.ok(String(question.stem ?? "").trim());
  assert.ok(String(question.explanation ?? "").trim());
}

const chapterRequest = {
  packageId: "PUN-001",
  language: "pa" as const,
  difficulty: "Mixed" as const,
  runtimeMode: "review-only",
  count: 27,
  seed: "pun001-regression-chapter",
};
const chapter = await languageV1QuestionStudioAdapter.generate(chapterRequest);
assert.equal(chapter.questions.length, 27);
assert.deepEqual(
  [...new Set(chapter.questions.map((question) => String(question.cpId)))].sort(),
  [...PUN_001_QUESTION_STUDIO_CP_IDS_V1].sort(),
  "a 27-question chapter rotation must touch every PUN-001 checkpoint exactly once",
);
assert.deepEqual(
  [...new Set(chapter.questions.map((question) => String(question.difficulty)))].sort(),
  ["Easy", "Hard", "Medium"],
);
for (const question of chapter.questions) {
  assert.equal(question.reviewOnly, false);
  assert.equal(question.questionBankWritable, true);
  assert.equal(question.testEligible, false);
  assert.equal(question.mockTestEligible, false);
  assert.equal(question.publiclyPublishable, false);
}

// Punjabi-native stem regression: context labels must form readable, complete questions.
// These checks use the same public adapter as Question Studio, not private generators.
for (const [selector, expected, forbidden] of [
  ["PUN-001-CP003-F04", "ਵਾਚਕ ਨਾਂਵ", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ"],
  ["PUN-001-CP003-F06", "ਵਾਚਕ ਪੜਨਾਂਵ", "ਪੜਨਾਂਵ ਪੜਨਾਂਵ"],
  ["PUN-001-CP004-F07", "ਦੇ ਅਨੁਸਾਰ", "ਦਾ ਸਹੀ ਮਿਲਾਪ"],
] as const) {
  const result = await languageV1Pun001QuestionStudioAdapterV1.generate({
    packageId: "PUN-001",
    canonicalProblemId: selector,
    language: "pa",
    difficulty: "Medium",
    count: 4,
    seed: "pun001-native-stem-regression",
  });
  assert.equal(result.questions.length, 4);
  for (const question of result.questions) {
    const stem = String(question.stem);
    assert.ok(stem.includes(expected), `${selector} should use native Punjabi wording: ${stem}`);
    assert.ok(!stem.includes(forbidden), `${selector} has obsolete wording: ${stem}`);
    assert.equal((question.options as string[]).length, 4);
    assert.ok(Number.isInteger(question.correctIndex));
    assert.ok(String(question.explanation).trim());
  }
}

await assert.rejects(
  () =>
    languageV1Pun001QuestionStudioAdapterV1.generate({
      packageId: "PUN-001",
      language: "en",
      count: 1,
    }),
  /Punjabi \(pa\) learner text only/,
);

await assert.rejects(
  () =>
    languageV1Pun001QuestionStudioAdapterV1.generate({
      packageId: "PUN-001",
      canonicalProblemId: "PUN-001-CP009-F01",
      language: "pa",
      difficulty: "Hard",
      count: 1,
    }),
  /does not support Hard/,
);

await assert.rejects(
  () =>
    languageV1Pun001QuestionStudioAdapterV1.generate({
      packageId: "PUN-001",
      canonicalProblemId: "PUN-001-CP028",
      language: "pa",
      count: 1,
    }),
  /Unknown PUN-001 selector/,
);


const readingRequest = { ...idiomRequest, canonicalProblemId: "PUN-001-CP014", seed: "reading-coverage", count: 50 };
const readingKeys = new Set<string>();
const mixedReading = await languageV1QuestionStudioAdapter.generate(readingRequest);
assert.equal(new Set(mixedReading.questions.map(q => q.familyId)).size, 17);
for (const [index, capacity] of [52,52,90,215,215,215,544,860,52,52,52,52,108,52,171,171,52].entries()) {
  const id = "F" + String(index + 1).padStart(2, "0");
  const request = { ...readingRequest, canonicalProblemId: "PUN-001-CP014-" + id,
    count: Math.min(capacity, 50) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys: string[] = [];
  while (keys.length < capacity) {
    const count = Math.min(50, capacity - keys.length);
    const batch = await languageV1QuestionStudioAdapter.generate({ ...request, count, punExcludedKeys: [...keys] });
    assert.equal(batch.questions.length, count);
    if (!keys.length) assert.deepEqual(batch.questions, direct.questions);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.humanReviewApproved, false);
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!readingKeys.has(key), id + " duplicate Studio key");
      readingKeys.add(key);
      keys.push(key);
    }
  }
  const last = await languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys.slice(0, -1),
  });
  const q = last.questions[0]!;
  assert.equal(punKey(q.stem, q.options, q.questionId, q.correctIndex), keys.at(-1));
  await assert.rejects(() => languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys,
  }), { statusCode: 409, message: /No unused CP014/ });
}
assert.equal(readingKeys.size, 3005);
assert.deepEqual((await languageV1QuestionStudioAdapter.generate(readingRequest)).questions, mixedReading.questions);
console.log("PUN-001 Studio integration passed, including all 3,005 CP014 combinations");

const numeralRequest = { ...idiomRequest, canonicalProblemId: "PUN-001-CP015", seed: "numeral-coverage", count: 50 };
const numeralKeys = new Set<string>();
const mixedNumeral = await languageV1QuestionStudioAdapter.generate(numeralRequest);
assert.equal(new Set(mixedNumeral.questions.map(q => q.familyId)).size, 23);
for (const [index, capacity] of [89,89,26,60,60,60,60,52,70,495,52,900,52,52,52,52,52,52,52,56,52,297,12].entries()) {
  const id = "F" + String(index + 1).padStart(2, "0");
  const request = { ...numeralRequest, canonicalProblemId: "PUN-001-CP015-" + id,
    count: Math.min(capacity, 50) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys: string[] = [];
  while (keys.length < capacity) {
    const count = Math.min(50, capacity - keys.length);
    const batch = await languageV1QuestionStudioAdapter.generate({ ...request, count, punExcludedKeys: [...keys] });
    assert.equal(batch.questions.length, count);
    if (!keys.length) assert.deepEqual(batch.questions, direct.questions);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.humanReviewApproved, false);
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!numeralKeys.has(key), id + " duplicate Studio key");
      numeralKeys.add(key);
      keys.push(key);
    }
  }
  const last = await languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys.slice(0, -1),
  });
  const q = last.questions[0]!;
  assert.equal(punKey(q.stem, q.options, q.questionId, q.correctIndex), keys.at(-1));
  await assert.rejects(() => languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys,
  }), { statusCode: 409, message: /No unused CP015/ });
}
assert.equal(numeralKeys.size, 2794);
assert.deepEqual((await languageV1QuestionStudioAdapter.generate(numeralRequest)).questions, mixedNumeral.questions);
console.log("CP015 Studio: 2794 questions passed");

const punctuationRequest = { ...idiomRequest, canonicalProblemId: "PUN-001-CP016", seed: "punctuation-coverage", count: 50 };
const punctuationKeys = new Set<string>();
const mixedPunctuation = await languageV1QuestionStudioAdapter.generate(punctuationRequest);
assert.equal(new Set(mixedPunctuation.questions.map(q => q.familyId)).size, 22);
for (const [index, capacity] of [13,13,84,15,15,95,96,132,60,107,95,52,52,52,52,52,52,52,52,52,84,168].entries()) {
  const id = "F" + String(index + 1).padStart(2, "0");
  const request = { ...punctuationRequest, canonicalProblemId: "PUN-001-CP016-" + id,
    count: Math.min(capacity, 50) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys: string[] = [];
  while (keys.length < capacity) {
    const count = Math.min(50, capacity - keys.length);
    const batch = await languageV1QuestionStudioAdapter.generate({ ...request, count, punExcludedKeys: [...keys] });
    assert.equal(batch.questions.length, count);
    if (!keys.length) assert.deepEqual(batch.questions, direct.questions);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.humanReviewApproved, false);
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!punctuationKeys.has(key), id + " duplicate Studio key");
      punctuationKeys.add(key);
      keys.push(key);
    }
  }
  const last = await languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys.slice(0, -1),
  });
  const q = last.questions[0]!;
  assert.equal(punKey(q.stem, q.options, q.questionId, q.correctIndex), keys.at(-1));
  await assert.rejects(() => languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys,
  }), { statusCode: 409, message: /No unused CP016/ });
}
assert.equal(punctuationKeys.size, 1445);
assert.deepEqual((await languageV1QuestionStudioAdapter.generate(punctuationRequest)).questions, mixedPunctuation.questions);
console.log("CP016 Studio: 1445 questions passed");

const phoneticsRequest = { ...idiomRequest, canonicalProblemId: "PUN-001-CP017", seed: "phonetics-coverage", count: 50 };
const phoneticsKeys = new Set<string>();
const mixedPhonetics = await languageV1QuestionStudioAdapter.generate(phoneticsRequest);
assert.equal(new Set(mixedPhonetics.questions.map(q => q.familyId)).size, 32);
for (const [index, capacity] of [28,28,50,100,20,20,10,10,10,21,26,10,72,80,52,60,52,52,52,52,100,75,220,105,52,52,52,52,60,64,52,64].entries()) {
  const id = "F" + String(index + 1).padStart(2, "0");
  const request = { ...phoneticsRequest, canonicalProblemId: "PUN-001-CP017-" + id,
    count: Math.min(capacity, 50) };
  const direct = await languageV1Pun001QuestionStudioAdapterV1.generate(request);
  const keys: string[] = [];
  while (keys.length < capacity) {
    const count = Math.min(50, capacity - keys.length);
    const batch = await languageV1QuestionStudioAdapter.generate({ ...request, count, punExcludedKeys: [...keys] });
    assert.equal(batch.questions.length, count);
    if (!keys.length) assert.deepEqual(batch.questions, direct.questions);
    for (const q of batch.questions) {
      assert.equal(q.familyId, id);
      assert.equal(q.testEligible, false);
      assert.equal(q.publiclyPublishable, false);
      assert.equal(q.humanReviewApproved, false);
      const key = punKey(q.stem, q.options, q.questionId, q.correctIndex);
      assert(!phoneticsKeys.has(key), id + " duplicate Studio key");
      phoneticsKeys.add(key);
      keys.push(key);
    }
  }
  const last = await languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys.slice(0, -1),
  });
  const q = last.questions[0]!;
  assert.equal(punKey(q.stem, q.options, q.questionId, q.correctIndex), keys.at(-1));
  await assert.rejects(() => languageV1QuestionStudioAdapter.generate({
    ...request, count: 1, punExcludedKeys: keys,
  }), { statusCode: 409, message: /No unused CP017/ });
}
assert.equal(phoneticsKeys.size, 1753);
assert.deepEqual((await languageV1QuestionStudioAdapter.generate(phoneticsRequest)).questions, mixedPhonetics.questions);
console.log("CP017 Studio: 1753 questions passed");
