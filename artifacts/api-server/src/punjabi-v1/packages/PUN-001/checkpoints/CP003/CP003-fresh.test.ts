import assert from "node:assert/strict";
import { CP003_FAMILIES, cp003RetryStride, getCP003BreadthReport } from "./generator";
import { addedFamilies, extraLimits } from "../expansion";
import { punKey, checkPunBatch } from "../../../../../question-studio/pun-selection";

const limits: Record<string, number> = getCP003BreadthReport().capacities;
const families = [...CP003_FAMILIES, ...addedFamilies("CP003")];
assert.equal(families.length, 31);
let count = 0;
for (const family of families) {
  const id = family.familyId;
  const size = limits[id] ?? extraLimits.get("PUN-001-CP003-" + id)!;
  const stride = cp003RetryStride(size);
  let a = size, b = stride;
  while (b) [a,b] = [b,a % b];
  assert.equal(a, 1, id + " retries must cover every rank");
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
    if (id === "F12") {
      for (const column of [0,1,2]) {
        const values = q.options.map(o => o.split(" — ")[column]);
        assert.equal(values.filter(v => v === values[q.correctIndex]).length, 2);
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

// Naming a word's type must stay a minority of the exercise types.
const naming = new Set(["F01","F02","F10","F11","F12","F14","F15","F18","F19","F20"]);
assert(families.filter(f => naming.has(f.familyId)).length * 2 < families.length);
