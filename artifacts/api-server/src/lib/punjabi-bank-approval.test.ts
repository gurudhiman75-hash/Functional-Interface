import assert from "node:assert/strict";
import test from "node:test";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../question-studio/engines/language-v1-pun001-adapter-v1";
import { convertApprovedGenerationItem, normalizeGeneratedQuestionPayload, type QuestionSqlExecutor } from "./admin-question-conversion";
import { getGeneratedItemApprovalDisposition, supportsBankHandoffSource } from "./admin-question-studio-approval-policy";
import { getPublicationIssues } from "./admin-question-management";

const context = { itemId: "item", generationRunCode: "run" };
const batch = () => adapter.generate({
  packageId: "PUN-001", language: "pa", count: 14, seed: "punjabi-approval",
});

test("manual approval permits Punjabi tests, mocks and publication across all checkpoints", async () => {
  const { questions, generationContext } = await batch();
  assert.equal(new Set(questions.map(q => q.cpId)).size, 14);
  for (const q of questions) {
    const payload = { ...q, generationContext };
    assert.equal(q.questionBankAcceptanceMode, "FULL_RELEASE");
    assert.equal(q.manualApprovalRequired, true);
    assert.equal(q.humanReviewApproved, false);
    assert.ok(supportsBankHandoffSource(payload));
    assert.equal(getGeneratedItemApprovalDisposition(payload).mode, "review_only");
    assert.equal(getGeneratedItemApprovalDisposition(payload, { manualApproval: true }).mode, "question_bank");
    assert.throws(() => normalizeGeneratedQuestionPayload(payload, context), /manual approval/);
    const saved = normalizeGeneratedQuestionPayload(payload, context, { manualBankOnly: true, editorialRelease: true });
    assert.equal(saved.stem, q.stem);
    assert.deepEqual(saved.options, q.options);
    assert.equal(saved.correctIndex, q.correctIndex);
    const g = saved.answerModel.generation;
    assert.equal(g.language, "pa");
    assert.equal(g.questionBankAcceptanceMode, "FULL_RELEASE");
    assert.equal(g.testEligibility, "ELIGIBLE");
    for (const key of ["testEligible","mockTestEligible","publiclyPublishable","productionReleaseAuthorized"]) {
      assert.equal(g[key], true, key);
    }
    assert.equal(g.automaticStudentPublication, false);
    assert.deepEqual(getPublicationIssues({
      status: "approved", approvedVersionId: "v", examVersionId: null,
      primaryTaxonomyNodeId: "topic", taxonomyNodeIds: ["topic"],
      stem: saved.stem, explanation: saved.explanation, optionCount: 4, correctOptionCount: 1,
      questionBankAcceptanceMode: g.questionBankAcceptanceMode,
      generationTestEligible: g.testEligible === true, generationPubliclyPublishable: g.publiclyPublishable === true,
    }), []);
  }
});

test("Punjabi source exception does not admit translations or change other chapters' release decisions", () => {
  assert.equal(supportsBankHandoffSource({language:"en"}), true);
  assert.equal(supportsBankHandoffSource({packageId:"AVG-001", language:"pa"}), false);
  assert.equal(supportsBankHandoffSource({packageId:"PUN-001", language:"en"}), false);
  assert.equal(supportsBankHandoffSource({language:"hi"}), false);
  for (const packageId of ["PUN-001", "AVG-001"]) {
    const saved = normalizeGeneratedQuestionPayload({
      generationContext: { packageId }, text:"Choose the correct answer.", options:["A","B","C","D"],
      correctIndex: 2, questionBankWritable: false, questionBankStatus:"NOT_STORED",
    }, context, {manualBankOnly:true, editorialRelease:true});
    assert.equal(saved.answerModel.generation.questionBankAcceptanceMode, packageId === "PUN-001" ? "BANK_ONLY" : "FULL_RELEASE");
  }
});

test("conversion checks persisted review status before writing and indexes the approved original", async () => {
  const payload = (await batch()).questions[0]!;
  let status = "unreviewed";
  const writes: string[] = [];
  const sql = (async (parts: TemplateStringsArray, ...values: unknown[]) => {
    const query = parts.join("?");
    if (query.includes("FOR UPDATE OF i")) return [{status, payload, generationRunCode:"run"}];
    writes.push(query);
    if (query.includes("INSERT INTO content.question_translations")) {
      assert.match(query, /INSERT INTO content.question_translation_options/);
      assert.match(query, /FROM content.question_versions/);
      assert.match(query, /JOIN content.question_options/);
      return Array(4).fill({});
    }
    if (query.includes("INSERT INTO content.question_versions")) {
      const model = JSON.parse(String(values[5]));
      assert.equal(model.generation.questionBankAcceptanceMode, "FULL_RELEASE");
      assert.equal(model.generation.publiclyPublishable, true);
    }
    return [];
  }) as unknown as QuestionSqlExecutor;
  for (status of ["unreviewed", "rejected", "needs_fix"]) {
    assert.equal(await convertApprovedGenerationItem(sql, "item", "admin", { manualBankOnly: true }), null);
  }
  status = "approved";
  await assert.rejects(convertApprovedGenerationItem(sql, "item", "admin"), /manual approval/);
  assert.equal(writes.length, 0);
  assert.ok(await convertApprovedGenerationItem(sql, "item", "admin", { manualBankOnly: true }));
  assert.equal(writes.filter(q => q.includes("INSERT INTO content.question_versions")).length, 1);
  assert.equal(writes.filter(q => q.includes("INSERT INTO content.question_options")).length, 4);
  assert.equal(writes.filter(q => q.includes("INSERT INTO content.question_translations")).length, 1);
  assert.ok(writes.every(q => !q.includes("'published'")));
});
