import test from "node:test";
import assert from "node:assert/strict";
import { nativeLocalizedQuestion, assertNativeEnglishSourceParity } from "./native-linked-localization";
import { generateInt001ChapterAdminQuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/Interest/INT-001/int-001-chapter-question-studio-admin-adapter-v1";

// A persisted Interest question must replay to the identical English question
// from its saved item seed (regression: seed suffix was appended twice).
for (const checkpointId of ["INT-CP-001", "INT-CP-002", "INT-CP-004", "INT-CP-007"]) {
  test(`INT-001 ${checkpointId} saved seed replays English source`, async () => {
    const batch = await generateInt001ChapterAdminQuestionStudioBatch({ checkpointId, language: "en", count: 6, seed: `replay:${checkpointId}` });
    for (const q of batch.questions as any[]) {
      const payload = { packageId: "INT-001", seed: q.seed, canonicalProblemId: q.canonicalProblemId, questionLanguageId: q.questionLanguageId };
      const en = await nativeLocalizedQuestion(payload, "en");
      assert.doesNotThrow(() => assertNativeEnglishSourceParity(
        { stem: q.stem, explanation: q.explanationLines.join("\n"), options: [...q.options], correctIndex: q.correctIndex }, en));
    }
  });
}
