import { strict as assert } from "node:assert";
import { generatePncCp013Question, pncCp013QuestionLanguageIds, pncCp013Spec, PNC_CP013_MODES, type PncGapLang } from "./pnc-cp013-exam-gap-v1";

const VOW = new Set(["A", "E", "I", "O", "U"]);
function uniquePerms(word: string): string[] {
  const out = new Set<string>();
  const used = new Array(word.length).fill(false);
  const go = (cur: string) => { if (cur.length === word.length) { out.add(cur); return; } for (let i = 0; i < word.length; i++) { if (used[i]) continue; used[i] = true; go(cur + word[i]); used[i] = false; } };
  go("");
  return [...out];
}
const contiguous = (s: string) => { const idx = [...s].map((c, i) => (VOW.has(c) ? i : -1)).filter((i) => i >= 0); return idx[idx.length - 1] - idx[0] === idx.length - 1; };
function brute(mode: string, p: Record<string, string | number>): number {
  switch (mode) {
    case "countVowelsTogether": return uniquePerms(String(p.word)).filter(contiguous).length;
    case "countVowelsNotAllTogether": return uniquePerms(String(p.word)).filter((s) => !contiguous(s)).length;
    case "countVowelsOnlyInOddPlaces": return uniquePerms(String(p.word)).filter((s) => [...s].every((c, i) => !VOW.has(c) || i % 2 === 0)).length;
    case "countBeginAndEndWithVowel": return uniquePerms(String(p.word)).filter((s) => VOW.has(s[0]) && VOW.has(s[s.length - 1])).length;
    case "sumOfAllNumbersFromDigits": return uniquePerms(String(p.digits)).reduce((a, s) => a + Number(s), 0);
    case "countRectanglesInGrid": { let c = 0; const m = Number(p.rows), n = Number(p.cols); for (let a = 0; a <= m; a++) for (let b = a + 1; b <= m; b++) for (let x = 0; x <= n; x++) for (let y = x + 1; y <= n; y++) c++; return c; }
    case "countParallelogramsFromParallelLines": { let c = 0; for (let a = 0; a < Number(p.m); a++) for (let b = a + 1; b < Number(p.m); b++) for (let x = 0; x < Number(p.n); x++) for (let y = x + 1; y < Number(p.n); y++) c++; return c; }
    case "countPolygonDiagonals": { const n = Number(p.n); let c = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (b - a !== 1 && !(a === 0 && b === n - 1)) c++; return c; }
    case "countTrianglesWithCollinearPoints": { const n = Number(p.n), k = Number(p.k); let c = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let d = b + 1; d < n; d++) if (!(d < k)) c++; return c; }
    case "countDivisibleByThreeNumbers": { const N = Number(p.N), L = Number(p.L); let c = 0; const go = (cur: number[]) => { if (cur.length === L) { if (cur.reduce((a, b) => a + b, 0) % 3 === 0) c++; return; } for (let d = 1; d <= N; d++) if (!cur.includes(d)) go([...cur, d]); }; go([]); return c; }
    case "countAtLeastOneSelection": { const n = Number(p.n); let c = 0; for (let mask = 1; mask < 1 << n; mask++) c++; return c; }
  }
  throw new Error(mode);
}
function bruteHard(p: Record<string, string | number>): number { const n = Number(p.n); let c = 0; for (let mask = 1; mask < 1 << n; mask++) if (!((mask & 1) && (mask & 2))) c++; return c; }

const stripMath = (t: string) => t.replace(/\\\(.*?\\\)/gu, "");
const ids = pncCp013QuestionLanguageIds();
assert.equal(ids.length, PNC_CP013_MODES.length * 3);
let checks = 0;
for (const ql of ids) {
  const spec = pncCp013Spec(ql)!;
  for (let seed = 0; seed < 25; seed++) {
    for (const lang of ["en", "hi", "pa"] as PncGapLang[]) {
      const q = generatePncCp013Question(ql, `t${seed}`, lang);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4, `${ql} duplicate options`);
      assert.equal(q.options[q.correctIndex], q.answer);
      assert.ok(q.explanation.join(" ").includes(q.answer), `${ql} answer not in explanation`);
      assert.ok(q.explanation.length >= 3 && q.explanation.length <= 5, `${ql} ${q.explanation.length} lines`);
      const expected = spec.mode === "countAtLeastOneSelection" && spec.difficulty === "Hard" ? bruteHard(q.parameters) : brute(spec.mode, q.parameters);
      assert.equal(Number(q.answer), expected, `${ql} ${spec.mode} seed ${seed}: ${q.answer} != brute ${expected}`);
      if (lang !== "en") {
        const prose = stripMath(`${q.stem} ${q.explanation.join(" ")}`).replace(/\b[A-Z]{3,}\b/gu, "");
        assert.ok(!/[A-Za-z]{2,}/.test(prose), `${ql} ${lang} English words: ${prose.match(/[A-Za-z]{2,}/g)}`);
        assert.ok(lang === "hi" ? /[ऀ-ॿ]/.test(q.stem) : /[਀-੿]/.test(q.stem));
      }
      checks++;
    }
  }
}
assert.equal(pncCp013Spec("PNC-QL-269"), null);
assert.equal(pncCp013Spec("PNC-QL-303"), null);
console.log(JSON.stringify({ status: "PASS", checks }));
