import assert from "node:assert/strict";
import { CP011_FAMILIES } from "../../punjabi-v1/packages/PUN-001/checkpoints/CP011";
import { addedFamilies, extraLimits } from "../../punjabi-v1/packages/PUN-001/checkpoints/expansion";
import { punKey } from "../pun-selection";
import { languageV1QuestionStudioAdapter as router } from "./language-v1-adapter";

// Build the history from actual generator ranks, independently of Studio's traversal.
// A repeated semantic key or an inaccessible last rank breaks the advertised capacity.
const all = new Set<string>();
const families = [...CP011_FAMILIES, ...addedFamilies("CP011")];
assert.equal(families.length, 10);
for (const family of families) {
  const selector = `PUN-001-CP011-${family.familyId}` as const;
  const size = "semanticCapacity" in family ? family.semanticCapacity : extraLimits.get(selector);
  assert.ok(typeof size === "number" && size > 0, selector);
  const difficulty = family.targetDifficulties[0]!;
  const history: string[] = [];
  let lastId = "";
  for (let rank = 1; rank <= size; rank++) {
    const q = family.generate(rank, difficulty);
    const key = punKey(q.stem, q.options, q.id, q.correctIndex);
    assert(!all.has(key), q.id);
    all.add(key);
    history.push(key);
    lastId = q.id;
  }
  const request = {
    packageId: "PUN-001", canonicalProblemId: selector, language: "pa" as const,
    runtimeMode: "review-only", difficulty, count: 1, seed: "cp011-last-rank",
  };
  const last = await router.generate({ ...request, punExcludedKeys: history.slice(0, -1) });
  assert.equal(last.questions[0]?.questionId, lastId, selector);
  await assert.rejects(router.generate({ ...request, punExcludedKeys: history }), {
    statusCode: 409, message: /No unused CP011/,
  });
}
assert.equal(all.size, 243656);
console.log("CP011 composite history passed for", all.size, "distinct questions");
