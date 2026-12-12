import assert from "node:assert";
import { generateWfm001QuestionStudioBatch as g } from "./question-studio-integration.ts";
import { polishWfmBatch } from "./learner-explanation-v1.ts";
let n = 0;
for (const lang of ["en", "hi", "pa"] as const)
  for (const ql of ["WFM-QL-004", "WFM-QL-005"])
    for (let s = 0; s < 40; s++) {
      const base: any = g({ packageId: "WFM-001", patternId: ql, count: 3, language: lang, seed: "s" + s, exam: ql === "WFM-QL-005" ? "banking" : undefined } as any);
      const r: any = polishWfmBatch(base);
      r.questions.forEach((q: any, i: number) => {
        n += 1;
        assert.notEqual(q.explanation, base.questions[i].explanation, "rewrite adopted");
        assert.match(q.explanation, /✓/);
        if (lang !== "en") {
          const t = q.explanation.replace(/[A-Z]+(\([0-9]+\))?(→[A-Z])?/g, "").replace(/[✓✗→,():=]/g, "");
          assert.doesNotMatch(t, /[A-Za-z]{2,}/, t);
        }
      });
    }
console.log("WFM-001 learner explanations ok", n);
