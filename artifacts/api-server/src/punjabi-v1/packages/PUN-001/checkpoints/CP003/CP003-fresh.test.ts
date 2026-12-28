import assert from "node:assert/strict";
import { CP003_FAMILIES, getCP003BreadthReport } from "./generator";
import { addedFamilies, extraLimits } from "../expansion";
import { punKey, checkPunBatch } from "../../../../../question-studio/pun-selection";

const limits: Record<string, number> = getCP003BreadthReport().capacities;
const families = [...CP003_FAMILIES, ...addedFamilies("CP003")];
assert.equal(families.length, 20);
let count = 0;
for (const family of families) {
  const id = family.familyId;
  const size = limits[id] ?? extraLimits.get("PUN-001-CP003-F13")!;
  const keys = new Set<string>();
  const n = Math.min(10000, size);
  for (let i = 0; i < n; i++) {
    const seed = Math.floor(i * size / n) + 1;
    const draw = (s: number) => family.generate(s, family.targetDifficulties[0]!);
    const q = draw(seed);
    assert.equal(new Set(q.options).size, 4);
    if (["F09", "F10", "F11", "F18", "F19", "F20"].includes(id)) {
      for (const side of [0, 1]) {
        const values = q.options.map(o => o.split(" — ")[side]);
        assert.equal(new Set(values).size, 2);
        assert.equal(values.filter(v => v === values[0]).length, 2);
      }
    }
    assert.ok(q.options[q.correctIndex]);
    assert.equal(q.metadata.lifecycle, "REVIEW_ONLY");
    const key = punKey(q.stem, q.options, q.id, q.correctIndex);
    assert(!keys.has(key), id + " repeated rank " + seed);
    keys.add(key);
    const next = draw(seed + size);
    assert.equal(punKey(next.stem, next.options, next.id, next.correctIndex), key);
    if (i === 0) {
      assert.deepEqual(q, draw(seed));
      assert.throws(() => checkPunBatch([key], [{...next, questionId: next.id}]), {statusCode: 409});
    }
    count++;
  }
}
console.log(count, "CP003 task identities and seed cycles passed");
