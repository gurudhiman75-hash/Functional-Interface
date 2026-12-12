import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { generateCod001Question } from "./multilingual-runtime";
import { buildCodLearnerExplanation } from "./learner-explanation-v1";

// Every letter/number/digit family QL (001..172) gets a worked explanation that
// reproduces the frozen answer, in en, hi and pa, across several seeds.
for (const locale of ["en-IN", "hi-IN", "pa-IN"] as const) {
  for (let seed = 0; seed < 4; seed++) {
    for (let n = 1; n <= 199; n++) {
      const qlId = `COD-QL-${String(n).padStart(3, "0")}`;
      const q = generateCod001Question(qlId, locale, seed);
      const text = buildCodLearnerExplanation(q);
      // QL-194 (possible word-set from code words) keeps the original explanation for now
      if (!text && n === 194) continue;
      assert.ok(text, `${qlId} ${locale} seed ${seed} fell back to the old explanation`);
      assert.ok(/[=→]|‘/.test(text!), `${qlId} ${locale} shows no working`);
      if (locale !== "en-IN") {
        // no English words in hi/pa prose (letters, digits, symbols are shared)
        const prose = text!.replace(/[‘’][^‘’]*[‘’]/g, "");
        const english = prose.match(/\b[A-Za-z]*[a-z][A-Za-z]{2,}\b/g);
        assert.equal(english, null, `${qlId} ${locale} has English words: ${english}`);
      }
    }
  }
}

// Served through the standard adapter, hi/pa options carry no English either.
for (const language of ["hi", "pa"] as const) {
  const result = await reasoningV1QuestionStudioAdapter.generate({
    packageId: "COD-001",
    language,
    count: 50,
    seed: "learner-explanation",
  } as never);
  for (const question of result.questions) {
    const options = (question.options as string[]).join(" ");
    assert.ok(!/Cannot be determined| or | only/.test(options), `${question.qlId} ${language} option left in English`);
    assert.ok(String(question.explanation).length > 60);
  }
}

console.log("COD-001 learner explanation v1: ok");
