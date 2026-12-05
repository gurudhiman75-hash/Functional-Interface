import assert from "node:assert/strict";
import test from "node:test";
import { generateNumCp015QuestionStudioBatch, NUM_CP015_QL_IDS } from "./question-studio-integration";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
test("NUM-CP-015 answers match brute force in en/hi/pa", async () => {
  for (const ql of NUM_CP015_QL_IDS) for (const language of ["en", "hi", "pa"]) for (let s = 0; s < 40; s++) {
    const r: any = await generateNumCp015QuestionStudioBatch({ questionLanguageId: ql, language, seed: `t${s}`, count: 1 });
    const q = r.questions[0]; const st = q.proceduralLogic; const ans = Number(q.answer);
    assert.equal(new Set(q.options).size, 4); assert.equal(q.options[q.correctIndex], q.answer);
    if (ql === "NUM-QL-254") { let c = 0; for (let x = st.lo; x <= st.hi; x++) { const a = x % st.a === 0, b = x % st.b === 0; if (st.mode === "OR" ? a || b : st.mode === "NEITHER" ? !a && !b : st.mode === "ONE" ? a !== b : a && !b) c++; } assert.equal(c, ans); }
    if (ql === "NUM-QL-255") { let d = 0; for (let x = 1; x <= st.pages; x++) d += String(x).length; assert.equal(d, st.total); assert.equal(ans, st.mode === "DIGITS_FOR_PAGES" ? d : st.pages); }
    if (ql === "NUM-QL-256") { let sum = 0; if (st.mode === "MULTIPLES") { for (let x = st.lo; x <= st.hi; x++) if (x % st.k === 0) sum += x; } else for (let i = 1; i <= st.n; i++) sum += st.mode === "ODD" ? 2 * i - 1 : st.mode === "EVEN" ? 2 * i : i; assert.equal(sum, ans); }
    if (ql === "NUM-QL-257") { if (st.mode === "FACTORIAL_SUM") { let f = 1, a = 0; for (let k = 1; k <= st.n; k++) { f = (f * k) % st.modulus; a = (a + f) % st.modulus; } assert.equal(a, ans); } else { let f = 1; for (let k = 1; k <= st.factorialOf; k++) f = (f * k) % st.prime; assert.equal(f, ans); } }
    if (ql === "NUM-QL-258") { let c = 0; for (let x = st.lower; x <= st.upper; x++) { let d = 0; for (let k = 1; k <= x; k++) if (x % k === 0) d++; if (d % 2 === 1) c++; } assert.equal(c, ans); }
    if (ql === "NUM-QL-259") { let c = 0; for (let x = 1; x <= st.n; x++) if (gcd(x, st.n) === 1) c++; assert.equal(c, ans); }
  }
});
