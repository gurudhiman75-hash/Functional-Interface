import assert from "node:assert/strict";
import { previewSea001QuestionStudioReview } from "./question-studio-review-v1.ts";
import { withSea001SetupAndClues } from "./setup-and-clues-v1.ts";

const LATIN_WORD = /\b[A-Za-z]*[a-z][A-Za-z]{2,}\b/;
for (const language of ["en", "hi", "pa"] as const) {
  const seenItems = new Set<string>();
  for (let seed = 1; seed <= 40 && seenItems.size < 324; seed++) {
    const batch: any = withSea001SetupAndClues(
      previewSea001QuestionStudioReview({ language, seed: String(seed), count: 50 } as any) as any,
    );
    for (const q of batch.questions) {
      seenItems.add(q.canonicalItemId);
      assert.ok(/\n\n1\. /.test(q.stem), `${q.canonicalItemId} ${language}: setup and clues missing`);
      assert.ok(q.stem.endsWith(q.questionOnlyStem), "question must stay last");
      assert.ok(!/shown at the top of the diagram/.test(q.stem), "diagram reference must not remain");
      assert.ok(/^(Solved arrangement:|हल की गई व्यवस्था:|ਹੱਲ ਕੀਤੀ ਵਿਵਸਥਾ:)/.test(q.explanation), `${q.canonicalItemId} ${language}: solved arrangement missing`);
      if (language !== "en") {
        const solvedPart = q.explanation.split("\n\n")[0].replace(/\([^)]*\)/g, "");
        assert.ok(!LATIN_WORD.test(solvedPart), `${q.canonicalItemId} ${language} English in solved arrangement: ${solvedPart}`);
        const head = q.stem.slice(0, q.stem.length - q.questionOnlyStem.length);
        assert.ok(!LATIN_WORD.test(head), `${q.canonicalItemId} ${language} English in setup/clues: ${head}`);
      }
    }
  }
  assert.equal(seenItems.size, 324, `${language}: expected to cover all 324 pool items`);
}
console.log("sea-001 setup and clues ok");
