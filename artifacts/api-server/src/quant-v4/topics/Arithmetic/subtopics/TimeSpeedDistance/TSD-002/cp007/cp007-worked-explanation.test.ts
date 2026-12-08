import assert from "node:assert/strict";
import { generateTsdEngineBatch } from "../../../../../../../question-studio/quant-time-speed-distance";

const ALLOWED = /\b(?:km\/h|m\/s|km|[smA-CPQ]|\d{2}:\d{2}:\d{2})\b/gu;
const digits = (v: string) => (v.match(/\d+/gu) ?? []).join(",");
const qls = new Set<string>();

for (const language of ["en", "hi", "pa"] as const) {
  for (let i = 0; i < 40; i += 1) {
    const result: any = await generateTsdEngineBatch({
      packageId: "TSD-002", canonicalProblemId: "TSD-CP-007", language, seed: `cp7:${i}`, count: 6,
    } as never);
    for (const q of result.questions) {
      qls.add(q.qlId);
      const lines = String(q.explanation).split("\n\n");
      assert.ok(lines.length >= 2, `${q.qlId}/${language}: expected worked steps`);
      assert.ok(lines.some((line) => /\d\s*[÷×−+]\s*\d|\|\d+\s*−\s*\d+\|/u.test(line)), `${q.qlId}/${language}: no calculation shown`);
      assert.ok(digits(lines.at(-1)!).includes(digits(String(q.answer))) || lines.at(-1)!.includes(String(q.answer)), `${q.qlId}/${language}: last line lacks the answer`);
      assert.equal(new Set(lines).size, lines.length, `${q.qlId}/${language}: repeated line`);
      if (language !== "en") {
        const prose = lines.join(" ").replace(ALLOWED, "");
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${q.qlId}/${language}: English in prose`);
      }
    }
  }
}
assert.equal(qls.size, 11, "all eleven CP-007 QLs exercised");
console.log("cp007-worked-explanation ok");
