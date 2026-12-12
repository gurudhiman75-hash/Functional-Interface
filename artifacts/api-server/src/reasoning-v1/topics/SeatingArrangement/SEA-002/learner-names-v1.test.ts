import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";

for (const language of ["en", "hi", "pa"]) {
  for (let seed = 1; seed <= 12; seed++) {
    const r: any = await (reasoningV1QuestionStudioAdapter as any).generate({ packageId: "SEA-002", count: 10, language, seed });
    for (const q of r.questions) {
      assert.equal(q.options.length, new Set(q.options).size, q.qlId + " duplicate options");
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, q.qlId);
      if (language !== "en") {
        const t = `${q.stem} ${q.explanation} ${q.options.join(" ")}`.replace(/‘[^’]*’/g, "");
        assert.ok(!/\b[A-Z][a-z]{2,}\b/.test(t), `${q.qlId} ${language} Latin name left`);
      }
    }
  }
}
console.log("sea-002 names ok");
