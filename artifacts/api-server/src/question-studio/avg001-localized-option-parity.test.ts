import assert from "node:assert/strict";
import test from "node:test";
import { nativeLocalizedQuestion } from "./native-linked-localization";

const base = "SSC_CGL_T1:1796089062337:09250e2d-6dbf-40bc-aaae-16be7504540a";

test("AVG-CP-005 Hindi/Punjabi reuse the approved English numeric options and answer key", async () => {
  for (let k = 1; k <= 10; k += 1) {
    const seed = `${base}:SSC_CGL_T1:chapter-mix:Medium:slot:1:AVG-CP-005:${k}`;
    const payload = { packageId: "AVG-001", seed, canonicalProblemId: "AVG-CP-005", questionLanguageId: "AVG-QL-285", engineId: "quant-v4" };
    const en = await nativeLocalizedQuestion(payload, "en");
    for (const language of ["hi", "pa"] as const) {
      const localized = await nativeLocalizedQuestion(payload, language);
      assert.deepEqual(localized.options, en.options);
      assert.equal(localized.correctIndex, en.correctIndex);
    }
  }
});
