import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../question-studio/quant-time-speed-distance";
const log = console.log; console.info = () => {}; console.log = () => {};
for (const cp of ["TSD-CP-010", "TSD-CP-011", "TSD-CP-012"]) {
  let total = 0, worked = 0;
  for (const language of ["en", "hi", "pa"] as const) for (let s = 0; s < 25; s++) {
    const r: any = await generateTsdEngineBatch({ packageId: "TSD-002", canonicalProblemId: cp, checkpointId: cp, language, seed: `w${s}`, count: 12 } as any);
    for (const q of r.questions) {
      total++;
      const lines = String(q.explanation).split(/\n\n/u);
      assert.equal(new Set(lines).size, lines.length, `repeated line ${q.qlId}`);
      if (language !== "en") assert.ok(!/[A-Za-z]{2,}/u.test(lines.join(" ").replace(/\b(?:km\/h|m\/s|km)\b/gu, "")), `English leak ${q.qlId} ${language}: ${lines.join(" | ")}`);
      if (lines.some((l) => /\d\s*[÷×−+]\s*[\d(]|\d\)\s*[÷×−+]/u.test(l))) worked++;
    }
  }
  log(cp, "worked", worked, "of", total);
  assert.ok(worked / total > (cp === "TSD-CP-010" ? 0.95 : cp === "TSD-CP-012" ? 0.8 : 0.9), `${cp} too few worked`);
}
log("tsd-002-late-worked-explanations ok");
