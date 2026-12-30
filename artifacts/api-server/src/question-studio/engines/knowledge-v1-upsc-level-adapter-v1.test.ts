import { strict as assert } from "node:assert";

import { UPSC_PACKS_V1 } from "../../knowledge-v1/upsc-level/upsc-level-v1";
import { knowledgeV1QuestionStudioAdapter as engine } from "./knowledge-v1-adapter";

const EXPECTED: Readonly<Record<string, number>> = { "UPSC-POL-001": 66, "UPSC-HIS-001": 69, "UPSC-GEO-001": 51, "UPSC-WGE-001": 46, "UPSC-ECO-001": 73, "UPSC-ENV-001": 69, "UPSC-SCI-001": 99, "UPSC-WHI-001": 67 };

async function run() {
  assert.deepEqual(Object.fromEntries(UPSC_PACKS_V1.map((p) => [p.packageId, p.questions.length])), EXPECTED);
  for (const pack of UPSC_PACKS_V1) {
    const listed = engine.listPackages().find((pkg) => pkg.packageId === pack.packageId);
    assert.ok(listed);
    assert.equal(listed.metadata?.examLevel, "UPSC_STATE_PCS");
    assert.equal(listed.questionBankWritable, false);
    assert.equal(listed.publiclyPublishable, false);

    for (const q of pack.questions) {
      for (const locale of ["en", "hi", "pa"] as const) {
        const { stem, options, explanation } = q[locale];
        const text = [stem, ...options, explanation].join(" ");
        assert.equal(stem.split("\n").length, q.format === "ORDER" ? 6 : q.format === "STATEMENT_RELATION" ? 4 : 5, q.questionId);
        if (locale === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, q.questionId);
        if (locale === "pa") {
          assert.doesNotMatch(text, /[\u0904-\u0939]/u, q.questionId);
          assert.doesNotMatch(text, /[’']ਤੇ|ਕੇਵਲ|ਕਨੂੰਨ|ਦੁਆਰਾ|ਕਥਨ|ਮਤਦਾਨ|ਵੇਤਨ/u, q.questionId);
        }
      }
    }

    const ids: string[][] = [];
    for (const language of ["en", "hi", "pa"] as const) {
      const result = await engine.generate({ packageId: pack.packageId, language, count: 20, seed: "parity" });
      assert.equal(result.questions.length, 20);
      ids.push(result.questions.map((q) => String(q.sourceQuestionId)));
    }
    assert.deepEqual(ids[1], ids[0]);
    assert.deepEqual(ids[2], ids[0]);
    await assert.rejects(() => engine.generate({ packageId: pack.packageId, difficulty: "Easy" }), /only Hard/);

    // An ordinary topic request must never be served from a UPSC pack.
    const ordinary = await engine.generate({ subject: "Static GK", topic: pack.topic, count: 50, seed: "ordinary" });
    assert.ok(ordinary.questions.every((q) => !String(q.questionId).startsWith("UPSC-")));
  }
  console.log("[UPSC-LEVEL] PASS", JSON.stringify(EXPECTED));
}
void run();
