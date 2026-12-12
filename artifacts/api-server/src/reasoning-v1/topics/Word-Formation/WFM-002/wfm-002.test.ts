import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { WFM_002_QL_IDS } from "./runtime";

const AL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const multiset = (s: string) => s.split("").sort().join("");
let checks = 0;

for (const lang of ["en", "hi", "pa"] as const) {
  for (const ql of WFM_002_QL_IDS) {
    const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "WFM-002", patternId: ql, count: 40, language: lang, seed: "t-" + lang } as any);
    assert.equal(r.questions.length, 40);
    for (const q of r.questions) {
      checks += 1;
      assert.equal(q.qlId, ql);
      assert.equal(new Set(q.options).size, q.options.length, "unique options");
      assert.ok(q.options.length >= 3 && q.correctIndex >= 0 && q.correctIndex < q.options.length);
      const sp = q.structuredPrompt;
      const ans = q.options[q.correctIndex];
      // independent recompute
      if (ql === "WFM-QL-007") {
        const w: string = sp.word;
        const asc = w.split("").sort();
        if (sp.mode === "NTH_LETTER") {
          const k = Number(q.stem.match(/(\d+) (from|से|ਤੋਂ)/)?.[1] ?? q.stem.match(/(?:स्थान|ਸਥਾਨ) (\d+)/)![1]);
          assert.equal(ans, asc[k - 1]);
        } else {
          const t = sp.mode === "UNCHANGED_ASC" ? asc : [...asc].reverse();
          assert.equal(Number(ans), w.split("").filter((c, i) => c === t[i]).length);
        }
      } else if (ql === "WFM-QL-008") {
        const { source, used, leftoverLetters, asCount } = sp;
        const m = source.split("");
        for (const c of used) { const i = m.indexOf(c); assert.ok(i >= 0, "used letters inside source"); m.splice(i, 1); }
        assert.equal(multiset(m.join("")), leftoverLetters);
        assert.equal(ans, asCount ? String(m.length) : multiset(m.join("")));
      } else if (ql === "WFM-QL-009") {
        const w = sp.word.split("");
        for (const [a, b] of sp.swaps) [w[a - 1], w[b - 1]] = [w[b - 1], w[a - 1]];
        assert.equal(w.join(""), sp.newWord);
        const at = sp.fromRight ? w.length - sp.k : sp.k - 1;
        assert.equal(ans, w[at]);
        const used = new Set<number>(); for (const [a, b] of sp.swaps) { assert.ok(!used.has(a) && !used.has(b)); used.add(a); used.add(b); }
      } else {
        const w: string = sp.word; let n = 0;
        for (let i = 0; i < w.length; i++) for (let j = i + 1; j < w.length; j++)
          if (w[i] !== w[j] && j - i - 1 === Math.abs(AL.indexOf(w[i]) - AL.indexOf(w[j])) - 1) n += 1;
        assert.equal(Number(ans), n);
        assert.ok(n >= 1);
      }
      assert.ok(q.explanation.includes(String(ans)), "explanation states the answer");
      if (lang !== "en") {
        for (const t of [q.stem, q.explanation]) {
          const x = t.replace(/[‘’][^‘’]*[‘’]/g, "").replace(/\b[A-Z]\b|[A-Z]+/g, "");
          assert.doesNotMatch(x, /[A-Za-z]{2,}/, x);
        }
      }
    }
  }
}

// selectors: CP request, mixed request, and WFM-001 untouched
const cp: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "WFM-002", cpId: "WFM-CP-008", count: 3, language: "en" } as any);
assert.ok(cp.questions.every((q: any) => q.qlId === "WFM-QL-009"));
const old: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "WFM-001", count: 3, language: "en" } as any);
assert.ok(old.questions.every((q: any) => /WFM-QL-00[1-4]/.test(q.qlId)));
assert.ok(reasoningV1QuestionStudioAdapter.listPackages().some((p: any) => p.packageId === "WFM-002"));
console.log("WFM-002 ok", checks);
