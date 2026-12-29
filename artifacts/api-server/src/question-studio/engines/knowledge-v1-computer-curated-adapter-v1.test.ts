import { strict as assert } from "node:assert";

import {
  getGeneratedQuestionBankAcceptanceMode,
  getGeneratedQuestionBankEligibilityIssue,
} from "../../lib/admin-question-conversion";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";
import {
  COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1,
  COMPUTER_CURATED_CORPUS_V1,
} from "./knowledge-v1-computer-curated-adapter-v1";

const languages = ["en", "hi", "pa"] as const;
type Served = {
  questionId: string; sourceQuestionId: string; packageId: string; cpId: string; qlId: string;
  stem: string; options: string[]; correctIndex: number; canonicalAnswer: string; explanation: string;
  difficulty: string; questionBankWritable: boolean; testEligible: boolean; manualApprovalRequired: boolean;
  publiclyPublishable: boolean; questionStudioReview: { humanReviewApproved: boolean };
};
const numbers = (question: { stem: string; options: readonly string[]; explanation: string }) =>
  (([question.stem, ...question.options, question.explanation].join(" ")).match(/\d+/gu) ?? []).sort().join(",");

async function run() {
  const packages = knowledgeV1QuestionStudioAdapter.listPackages().filter((pkg) => pkg.packageId.startsWith("COM-"));
  assert.deepEqual(packages.map((pkg) => pkg.packageId), [
    "COM-001", "COM-002", "COM-003", "COM-003-WORD-TABS", "COM-003-OFFICE-TABS",
    "COM-004", "COM-005", "COM-006", "COM-007", "COM-008",
  ]);
  assert.equal(new Set(COMPUTER_CURATED_CORPUS_V1.map((q) => q.id)).size, COMPUTER_CURATED_CORPUS_V1.length);
  const stems = new Set<string>();

  for (const pkg of packages) {
    const corpus = COMPUTER_CURATED_CORPUS_V1.filter((q) => q.packageId === pkg.packageId);
    assert.ok(corpus.length >= 25, `${pkg.packageId}: corpus size`);
    assert.equal(pkg.metadata?.contentAuthorityVersion, COMPUTER_CURATED_CONTENT_AUTHORITY_VERSION_V1);
    assert.equal(pkg.metadata?.curatedQuestionCountPerLanguage, corpus.length);
    assert.equal(pkg.lifecycleStage, "BANK_ONLY");
    assert.equal(pkg.questionBankWritable, true);
    assert.equal(pkg.questionBankAcceptanceMode, "BANK_ONLY");
    assert.equal(pkg.manualApprovalRequired, true);
    assert.equal(pkg.testEligible, false);
    assert.equal(pkg.publiclyPublishable, false);
    const qlIds = pkg.metadata?.permanentQlIds as string[];
    assert.deepEqual([...new Set(corpus.map((q) => q.qlId))].sort(), [...qlIds].sort(), `${pkg.packageId}: every QL is covered`);
    assert.ok(corpus.every((q) => pkg.cpIds.includes(q.cpId)), `${pkg.packageId}: CP IDs`);

    for (const q of corpus) {
      const key = `${q.en.stem}|${q.en.options[q.correctIndex]}`;
      assert.ok(!stems.has(key), `${q.id}: repeated question`);
      stems.add(key);
      assert.ok(["Easy", "Medium"].includes(q.difficulty));
      for (const language of languages) {
        const text = [q[language].stem, ...q[language].options, q[language].explanation].join(" ");
        assert.equal(q[language].options.length, 4, `${q.id} ${language}`);
        assert.equal(new Set(q[language].options).size, 4, `${q.id} ${language}: options`);
        assert.equal(numbers(q[language]), numbers(q.en), `${q.id} ${language}: numbers`);
        if (language === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, `${q.id}: Gurmukhi in Hindi`);
        if (language === "pa") {
          assert.doesNotMatch(text, /[\u0904-\u0939]/u, `${q.id}: Devanagari in Punjabi`);
          assert.doesNotMatch(
            text,
            /[’']ਤੇ|(?<![\u0A00-\u0A7F])(?:ਕੇਵਲ|ਕਨੂੰਨ|ਉਪਯੋਗ|ਆਵਿਸ਼ਕਾਰ|ਦੁਆਰਾ|ਕਥਨ|ਕਥਨਾਂ|ਅੰਤਰਰਾਸ਼ਟਰੀ|ਸੁਵਿਧਾ|ਸੰਖੇਪ)(?![\u0A00-\u0A7F])/u,
            `${q.id}: Punjabi wording`,
          );
        }
      }
    }

    for (const language of languages) {
      for (const difficulty of ["Easy", "Medium"] as const) {
        const pool = corpus.filter((q) => q.difficulty === difficulty);
        const count = Math.min(50, pool.length);
        const request = { packageId: pkg.packageId, language, difficulty, count, seed: "all" };
        const result = await knowledgeV1QuestionStudioAdapter.generate(request);
        const rows = result.questions as unknown as Served[];
        assert.equal(new Set(rows.map((q) => q.questionId)).size, count);
        assert.deepEqual((await knowledgeV1QuestionStudioAdapter.generate(request)).questions, result.questions);
        assert.equal(result.generationContext?.candidatePoolSize, pool.length);
        assert.equal(result.generationContext?.stage, pkg.lifecycleStage);
        for (const q of rows) {
          const source = pool.find((item) => item.id === q.sourceQuestionId)!;
          assert.equal(q.packageId, pkg.packageId);
          assert.equal(q.stem, source[language].stem);
          assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
          assert.equal(q.difficulty, difficulty);
          assert.equal(q.questionBankWritable, pkg.questionBankWritable);
          assert.equal(q.manualApprovalRequired, true);
          assert.equal(getGeneratedQuestionBankAcceptanceMode(q as never), "BANK_ONLY");
          assert.equal(getGeneratedQuestionBankEligibilityIssue(q as never), null, q.questionId);
          assert.equal(q.testEligible, false);
          assert.equal(q.publiclyPublishable, false);
          assert.equal(q.questionStudioReview.humanReviewApproved, false);
        }
      }
    }
    const qlId = corpus[0]!.qlId;
    const picked = await knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, patternId: qlId, count: 1 });
    assert.equal(picked.questions[0]?.qlId, qlId);
    await assert.rejects(() => knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, difficulty: "Hard", count: 1 }));
    await assert.rejects(() => knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, count: 51 }));
    await assert.rejects(() => knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, runtimeMode: "learner", count: 1 }));
    await assert.rejects(
      () => knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, patternId: qlId, count: 40 }),
      /curated pool without repeats/,
    );
  }
  const cp = await knowledgeV1QuestionStudioAdapter.generate({ packageId: "COM-001", patternId: "COM-001-CP-006", language: "pa", count: 10 });
  assert.ok(cp.questions.every((q) => q.cpId === "COM-001-CP-006"));
  console.log(`[COMPUTER-CURATED] PASS packages=${packages.length} questions=${COMPUTER_CURATED_CORPUS_V1.length}`);
}
void run();
