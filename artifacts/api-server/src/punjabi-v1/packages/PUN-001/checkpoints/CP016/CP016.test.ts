import assert from "node:assert/strict";
import { GAP_SENTENCES, HYPHENATED, MARKS, MARK_USES, NOT_HYPHENATED, OVERLAPPING, PUNCTUATED_SENTENCES } from "./CP016-authorities";
import { CP016_CAPACITY, CP016_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(MARKS.map((m) => m.symbol)).size, MARKS.length);
assert.equal(new Set(MARKS.map((m) => m.name)).size, MARKS.length);
for (const m of MARKS) assert(MARK_USES.some((u) => u.mark === m.id), `${m.id}: use required`);
for (const g of GAP_SENTENCES) {
  assert.equal(g.textPa.split("▢").length, 2, g.id);
  assert.equal(new Set([g.mark, ...g.wrong]).size, 4, g.id);
  for (const w of g.wrong) assert(!OVERLAPPING.some((p) => p.includes(g.mark) && p.includes(w)), `${g.id}: ${w} could also fit`);
}
const plain = (s: string) => s.replace(/[^\u0A00-\u0A7F]/g, "");
for (const s of PUNCTUATED_SENTENCES) for (const w of s.wrong) {
  assert.notEqual(w, s.correct);
  assert.equal(plain(w), plain(s.correct), `${s.id}: options may differ only in punctuation`);
}
assert(!NOT_HYPHENATED.some((x) => HYPHENATED.includes(x)));

const all = checkEveryQuestion("CP016", CP016_FAMILIES);
assert.equal(all.length, CP016_CAPACITY);
const verdicts = new Set(all.filter((q) => q.metadata.familyId === "F09").map((q) => q.options[q.correctIndex]));
assert.equal(verdicts.size, 4, "all four truth outcomes");
console.log(`CP016 passed: ${all.length} questions in ${CP016_FAMILIES.length} families`);
