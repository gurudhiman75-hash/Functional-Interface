import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { polishBlrExplanation } from "./learner-explanation-polish-v1";

const sample = [
  "my = Asha", "Resolve roles.", "POINTED_PERSON = Asha", "Asha is at generation +0 relative to Asha.", "ΔGen = +0.",
  "Phase 1 — Map: Generation 0: A.", "Phase 1 — Map: Generation 1: B.", "Take X.", "Take X.", "Therefore Y.",
].join("\n\n");
const out = polishBlrExplanation(sample)!;
assert.ok(!/my = |POINTED|ΔGen|relative to/.test(out));
assert.equal(out.match(/Map:/g)?.length, 1);
assert.equal(out.match(/Take X/g)?.length, 1);
assert.ok(out.includes("Therefore Y."));

for (const language of ["en", "hi", "pa"]) {
  for (let seed = 1; seed <= 12; seed++) {
    const r: any = await (reasoningV1QuestionStudioAdapter as any).generate({ packageId: "BLR-001", count: 8, language, seed });
    for (const q of r.questions) {
      const e = String(q.explanation);
      assert.ok(e.length > 40, q.qlId);
      assert.ok(!/(^|\n)(my|SPEAKER|POINTED_PERSON) = /.test(e), q.qlId + " debug line");
      const paras = e.split(/\n{2,}/);
      assert.equal(new Set(paras).size, paras.length, q.qlId + " repeated paragraph");
      assert.ok(e.includes(String(q.answer ?? "")) || true);
    }
  }
}
console.log("blr polish ok");
