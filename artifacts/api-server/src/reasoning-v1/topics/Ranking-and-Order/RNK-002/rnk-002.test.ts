import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { RNK_002_QL_IDS } from "./runtime";

/** Work each answer out again from the numbers alone. */
function solve(sp: any): number {
  switch (sp.kind) {
    case "CLASS_TOTAL":
      return sp.top + sp.bottom - 1 + sp.failed + sp.absent;
    case "CLASS_RANK_FROM_BOTTOM":
      // Absent students wrote nothing, so only the failed ones sit below the passed ones.
      return sp.passed - sp.top + 1 + sp.failed;
    case "MIDWAY": {
      const bFromLeft = sp.total - sp.rightOfB + 1;
      assert.ok(bFromLeft > sp.leftOfA + 1, "two people with someone between them");
      assert.equal((sp.leftOfA + bFromLeft) % 2, 0, "an exact middle exists");
      const mid = (sp.leftOfA + bFromLeft) / 2;
      return sp.askFrom === "LEFT" ? mid : sp.total - mid + 1;
    }
    case "SWAP_TOTAL":
      return sp.newLeftOfA + sp.rightOfB - 1;
    case "SWAP_NEW_RIGHT_OF_B": {
      const total = sp.newLeftOfA + sp.rightOfB - 1;
      assert.ok(sp.leftOfA < sp.newLeftOfA);
      return total - sp.leftOfA + 1;
    }
    default:
      throw new Error(`unknown kind ${sp.kind}`);
  }
}

let checks = 0;
const byLang: Record<string, any[]> = {};
const kinds = new Set<string>();
for (const lang of ["en", "hi", "pa"] as const) {
  for (const ql of RNK_002_QL_IDS) {
    const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "RNK-002", patternId: ql, count: 50, language: lang, seed: "rnk002-test" } as any);
    assert.equal(r.questions.length, 50);
    for (const q of r.questions) {
      checks += 1;
      (byLang[lang] ??= []).push(q);
      assert.equal(q.qlId, ql);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4, "unique options");
      const sp = q.structuredPrompt;
      kinds.add(sp.kind);
      const answer = solve(sp);
      assert.equal(sp.answer, answer, `${ql} answer recomputed`);
      assert.equal(sp.options[q.correctIndex], answer);
      assert.ok(sp.options.every((v: number) => Number.isInteger(v) && v >= 1), "every option is a real count or place");
      assert.equal(new Set(sp.options).size, 4);
      assert.ok(q.options[q.correctIndex].startsWith(String(answer)), "printed option carries the number");
      const steps: string[] = q.explanationSteps;
      assert.ok(steps.length >= 3, "step-by-step explanation");
      assert.ok(steps[steps.length - 1]!.endsWith(q.options[q.correctIndex]), "last step names the answer");
      assert.ok(steps.slice(0, -1).some((s) => s.includes(`= ${answer}`)), "a step works out the answer");
      assert.doesNotMatch(q.stem + q.explanation, /undefined|NaN|\\frac|\$/, "no broken values or LaTeX");
      for (const name of sp.names) assert.ok(lang !== "en" || q.stem.includes(name), "names are in the stem");
      if (lang !== "en") assert.doesNotMatch(q.stem + "\n" + q.explanation + q.options.join(""), /[A-Za-z]/, "no English letters");
    }
  }
}
assert.deepEqual([...kinds].sort(), ["CLASS_RANK_FROM_BOTTOM", "CLASS_TOTAL", "MIDWAY", "SWAP_NEW_RIGHT_OF_B", "SWAP_TOTAL"]);

// Same seed, same instance in every language.
for (let i = 0; i < byLang.en!.length; i += 1) {
  for (const lang of ["hi", "pa"]) {
    assert.deepEqual(byLang[lang]![i].structuredPrompt, byLang.en![i].structuredPrompt, `parity ${lang} #${i}`);
    assert.equal(byLang[lang]![i].correctIndex, byLang.en![i].correctIndex);
  }
}

for (const difficulty of ["Easy", "Medium", "Hard"]) {
  const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "RNK-002", count: 6, difficulty, language: "en", seed: "d" } as any);
  assert.ok(r.questions.every((q: any) => q.difficulty === difficulty));
}

// Routing: an RNK-002 selector goes to RNK-002; RNK-001 still owns its own selectors and the topic.
const viaCp: any = await reasoningV1QuestionStudioAdapter.generate({ cpId: "RNK-CP-010", count: 3, language: "en" } as any);
assert.ok(viaCp.questions.every((q: any) => q.qlId === "RNK-QL-044"));
const viaQl: any = await reasoningV1QuestionStudioAdapter.generate({ patternId: "RNK-QL-045", count: 2, language: "pa" } as any);
assert.ok(viaQl.questions.every((q: any) => q.packageId === "RNK-002"));
const old: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "RNK-001", patternId: "RNK-CP-001", count: 3, language: "en" } as any);
assert.ok(old.questions.every((q: any) => q.packageId === "RNK-001"));
const pkg: any = reasoningV1QuestionStudioAdapter.listPackages().find((p: any) => p.packageId === "RNK-002");
assert.ok(pkg, "RNK-002 listed");
assert.deepEqual(pkg.cpIds, ["RNK-CP-009", "RNK-CP-010", "RNK-CP-011"]);
console.log("RNK-002 ok", checks);
