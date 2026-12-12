import assert from "node:assert/strict";

import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { COD_002_QL_IDS, generateMatrixQuestion } from "./matrix-coding-runtime";

const codeOf = (q: any) => {
  const m = new Map<string, string>();
  const rowsI = [0, 1, 2], colsI = [0, 1, 2, 3], rowsII = [5, 6, 7], colsII = [5, 6, 7, 8];
  q.structuredPrompt.matrixI.forEach((row: string[], r: number) => row.forEach((ch, c) => m.set(ch, `${rowsI[r]}${colsI[c]}`)));
  q.structuredPrompt.matrixII.forEach((row: string[], r: number) => row.forEach((ch, c) => m.set(ch, `${rowsII[r]}${colsII[c]}`)));
  return m;
};

for (const language of ["en", "hi", "pa"] as const) {
  for (let seed = 1; seed <= 200; seed++) {
    for (const ql of COD_002_QL_IDS) {
      const q = generateMatrixQuestion(ql, language, seed);
      const m = codeOf(q);
      assert.equal(m.size, 24);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4, `${ql} duplicate options`);
      const answer = q.options[q.correctIndex]!;
      const sp: any = q.structuredPrompt;
      if (ql === "COD-QL-204") assert.equal(answer, m.get(sp.letter));
      if (ql === "COD-QL-205") assert.equal(answer, sp.word.split("").map((c: string) => m.get(c)).join(" "));
      if (ql === "COD-QL-206") assert.equal(answer, sp.code.split(" ").map((c: string) => [...m].find(([, v]) => v === c)![0]).join(""));
      if (ql === "COD-QL-207") {
        const bad = q.options.filter((o) => {
          const [w, c] = o.split(" → ");
          return w!.split("").map((x) => m.get(x)).join(" ") !== c;
        });
        assert.deepEqual(bad, [answer], `${ql} must have exactly one wrong code`);
      }
      assert.ok(q.explanation.includes(answer.split(" → ")[0]!) || ql === "COD-QL-207");
      if (language !== "en") {
        const prose = `${q.stem}\n${q.explanation}`.replace(/[‘’][^‘’]*[‘’]/g, "");
        const english = prose.match(/\b[A-Za-z]*[a-z][A-Za-z]{2,}\b/g);
        assert.equal(english, null, `${ql} ${language} English words: ${english}`);
      }
    }
  }
}

const packages = reasoningV1QuestionStudioAdapter.listPackages().filter((p) => p.packageId === "COD-002");
assert.equal(packages.length, 1);
const out = await reasoningV1QuestionStudioAdapter.generate({ packageId: "COD-002", language: "hi", count: 8, seed: "t" } as never);
assert.equal(out.questions.length, 8);
// bare Coding-Decoding topic requests still go to COD-001 (203 QLs), never to COD-002
const topic = await reasoningV1QuestionStudioAdapter.generate({ topic: "Coding-Decoding", count: 6, seed: "t" } as never);
assert.ok(topic.questions.every((q) => q.packageId === "COD-001"));
// COD-001 stays closed at 203 QLs
await assert.rejects(() => reasoningV1QuestionStudioAdapter.generate({ packageId: "COD-001", patternId: "COD-QL-204", count: 1 } as never));
console.log("COD-002 matrix coding: ok");
