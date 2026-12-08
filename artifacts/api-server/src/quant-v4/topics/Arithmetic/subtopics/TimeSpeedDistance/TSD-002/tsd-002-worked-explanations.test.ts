import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../question-studio/quant-time-speed-distance";

const ALLOWED = /\b(?:km\/h|m\/s|km|[smhA-CPQ]|\d{2}:\d{2}:\d{2})\b/gu;
const digits = (v: string) => (v.match(/\d+/gu) ?? []).join(",");

for (const checkpoint of ["TSD-CP-007", "TSD-CP-008", "TSD-CP-009"]) {
  const qls = new Set<string>();
  let worked = 0, total = 0;
  for (const language of ["en", "hi", "pa"] as const) {
    for (let i = 0; i < 40; i += 1) {
      const result: any = await generateTsdEngineBatch({
        packageId: "TSD-002", canonicalProblemId: checkpoint, language, seed: `w:${i}`, count: 6,
      } as never);
      for (const q of result.questions) {
        qls.add(q.qlId);
        total += 1;
        const lines = String(q.explanation).split("\n\n");
        assert.equal(new Set(lines).size, lines.length, `${q.qlId}/${language}: repeated line`);
        assert.ok(lines.some((line) => line.includes(String(q.answer)) || digits(line).endsWith(digits(String(q.answer)))), `${checkpoint}/${q.qlId}/${language}: answer missing`);
        if (lines.some((line) => /\d\s*[÷×−+]\s*\d|\|\d+\s*−\s*\d+\|/u.test(line))) worked += 1;
        if (language !== "en") {
          const prose = lines.join(" ").replace(ALLOWED, "");
          assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${checkpoint}/${q.qlId}/${language}: English in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
        }
      }
    }
  }
  console.log(checkpoint, "QLs", qls.size, "worked", worked, "of", total);
  assert.ok(worked / total > 0.9, `${checkpoint}: too few worked explanations (${worked}/${total})`);
}
console.log("tsd-002-worked-explanations ok");
