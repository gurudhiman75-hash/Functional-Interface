import assert from "node:assert/strict";
import { TSD_001_BASIC_STUDIO_ROWS } from "./question-studio-adapter-cp003-cp004";

const rows = TSD_001_BASIC_STUDIO_ROWS.filter((r) => r.cpId === "TSD-CP-001" || r.cpId === "TSD-CP-002");
const en = rows.filter((r) => r.language === "en");
const digitSet = (s: string) => [...new Set(s.match(/\d+(?:\.\d+)?/gu) ?? [])].sort().join("|");
assert.equal(en.filter(r=>r.qlId!=="TSD-QL-144").length,111);
assert.equal(en.length,117);
for (const language of ["hi", "pa"] as const) {
  const native = rows.filter((r) => r.language === language);
  assert.equal(native.length, en.length, `${language}: one row per English row`);
  for (const [i, row] of native.entries()) {
    const source = en[i]!;
    assert.equal(row.qlId, source.qlId); assert.equal(row.seed, source.seed);
    assert.equal(row.correctIndex, source.correctIndex, `${language} ${row.qlId}: same correct index`);
    assert.equal(row.options.length, source.options.length);
    assert.equal(row.options[row.correctIndex], row.answerText);
    assert.equal(digitSet(row.stem), digitSet(source.stem), `${language} ${row.qlId}: stem numbers carry over`);
    row.options.forEach((option, k) => assert.equal(digitSet(option), digitSet(source.options[k]!), `${language} ${row.qlId}: option ${k} numbers`));
    assert.ok(row.explanationLines.length >= 3, `${language} ${row.qlId}: worked lines`);
    const prose = [row.stem, ...row.options, ...row.explanationLines].join(" ").replace(/\b(?:km|AM|PM)\b/gu, "");
    assert.doesNotMatch(prose, /[A-Za-z]{4,}/u, `${language} ${row.qlId}: no English words`);
    const script = language === "hi" ? /[ऀ-ॿ]/u : /[਀-੿]/u;
    assert.match(row.stem, script, `${language} ${row.qlId}: native script`);
    assert.doesNotMatch(row.stem, /undefined|NaN|\[object/u);
  }
}
console.log("cp001-cp002 native ok", en.length * 2, "rows");
