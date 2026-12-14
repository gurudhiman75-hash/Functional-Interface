import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { renderProbabilityNativePreview } from "./multilingual-runtime";

const entries = listPrb001QuestionEntries().filter(e => /^PRB-CP-00[123]$/.test(e.cpId));
assert.equal(entries.length, 80);
for (const { cpId, qlId } of entries) {
  for (const examProfile of ["SSC_CGL_CHSL", "BANKING_MAINS"] as const) {
    const q = runPrb001Pipeline(cpId, { questionLanguageId: qlId, examProfile, seed: "audit" });
    const hi = renderProbabilityNativePreview(q, "hi").presentation;
    const pa = renderProbabilityNativePreview(q, "pa").presentation;
    for (const view of [q, hi, pa]) {
      assert(view.validation.valid, qlId);
      assert.equal(view.stem.match(/\?/g)?.length, 1, qlId);
      assert(view.stem.endsWith("?"), qlId);
      assert.doesNotMatch(view.stem, /undefined|NaN|\d+ Candidates|tossed 2 times|sequence [HT]{2,}/);
      assert.equal(view.options[view.correctIndex], q.answer, qlId);
    }
    const p = q.parameters;
    if (p.context === "successful candidates") assert.match(q.stem, /everyone who took the exam/);
    if (p.trials === 2 || p.tosses === 2) assert.match(q.stem, /tossed twice/);
    if (q.solveMode === "findAllSuccessOrNotAll") assert.match(q.stem, /all heads or all tails/);
    if (q.solveMode === "findCoinPatternProbability") {
      const pattern = String(p.pattern);
      for (const [stem, heads, tails] of [[q.stem, "heads", "tails"], [hi.stem, "चित", "पट"], [pa.stem, "ਚਿੱਤ", "ਪੱਟ"]] as const) {
        const faces = stem.match(new RegExp(heads + "|" + tails, "gu")) ?? [];
        assert.equal(faces.map(face => face === heads ? "H" : "T").join(""), pattern, qlId);
      }
    }
    if (q.solveMode.startsWith("findTwoDice")) assert.match(q.stem, /six-sided dice are rolled independently/);
    if (p.sectors) assert.match(q.stem, /fair spinner/);
  }
}
console.log("80 probability stems checked in three languages and two exam profiles.");
