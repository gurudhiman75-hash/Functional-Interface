import assert from "node:assert/strict";
import test from "node:test";
import { quantV4QuestionStudioAdapter as adapter } from "./engines/quant-v4-adapter";
import { composeNumberSystemExplanation } from "./quant-number-system-explain";

const QLS = [...Array.from({ length: 24 }, (_, i) => 46 + i), ...Array.from({ length: 28 }, (_, i) => 70 + i)];
const LANGS = ["en", "hi", "pa"] as const;
// QL-096 (data sufficiency) keeps its source explanation until its statement modes are covered.
const NOT_YET_COMPOSED = new Set([96]);

async function gen(n: number, language: string, seed: string) {
  const cp = n >= 70 ? "NUM-CP-006" : "NUM-CP-005";
  const r: any = await adapter.generate({ packageId: "NUM-001", canonicalProblemId: cp, questionLanguageId: `NUM-QL-${String(n).padStart(3, "0")}`, count: 1, examProfile: "SSC_CGL_TIER_I", seed, language } as any);
  return r.questions[0];
}

test("CP-005/006 explanations are question-specific, complete and language-pure", async () => {
  const problems: string[] = [];
  for (const n of QLS) for (const language of LANGS) for (const seed of ["t1", "t2"]) {
    const q = await gen(n, language, seed);
    const text = String(q.explanation); const lines = text.split("\n");
    const id = `QL-${n} ${language} ${seed}`;
    if (NOT_YET_COMPOSED.has(n)) continue;
    if (lines.length < 3) problems.push(`${id}: only ${lines.length} line(s)`);
    if (/undefined|NaN|\[object/.test(text)) problems.push(`${id}: broken placeholder`);
    if (!lines[lines.length - 1].includes(String(q.answer))) problems.push(`${id}: last line is not the answer`);
    if (!q.richExplanation?.stepByStep?.length) problems.push(`${id}: richExplanation missing steps`);
    if (language !== "en") {
      const body = lines.slice(0, -1).join("\n").replace(/\\[a-zA-Z]+/g, "").replace(/[A-Za-z]\^?\{?\d*\}?\(?[a-z]?\)?/g, (m) => (m.length < 3 ? "" : m));
      const leaked = body.match(/[A-Za-z]{3,}/g);
      if (leaked) problems.push(`${id}: English words ${[...new Set(leaked)].join(",")}`);
      if (q.options.some((o: string) => /[A-Za-z]{4,}/.test(String(o).replace(/\\[a-zA-Z]+/g, "")))) problems.push(`${id}: English in options`);
    }
  }
  assert.deepEqual(problems, []);
});

const RANGES: Array<[string, number, number]> = [["NUM-CP-003", 1, 17], ["NUM-CP-004", 18, 45], ["NUM-CP-007", 98, 123], ["NUM-CP-009", 185, 196], ["NUM-CP-011", 213, 225], ["NUM-CP-012", 226, 236], ["NUM-CP-014", 248, 253]];

test("CP-011/012/014 explanations are question-specific, complete and language-pure", async () => {
  const problems: string[] = [];
  for (const [cp, lo, hi] of RANGES) for (let n = lo; n <= hi; n++) for (const language of LANGS) for (const seed of ["t1", "t2", "t3"]) {
    if ((cp === "NUM-CP-003" && n === 16) || (cp === "NUM-CP-002" && n === 164) || (cp === "NUM-CP-004" && n === 44) || (cp === "NUM-CP-007" && (n === 117 || n === 118)) || (cp === "NUM-CP-008" && (n === 181 || n === 182))) continue; // data-sufficiency statements: pending
    const r: any = await adapter.generate({ packageId: cp === "NUM-CP-003" || cp === "NUM-CP-004" || cp === "NUM-CP-002" ? "NUM-001" : "NUM-002", canonicalProblemId: cp, questionLanguageId: `NUM-QL-${String(n).padStart(3, "0")}`, count: 1, examProfile: "SSC_CGL_TIER_I", seed, language } as any);
    const q = r.questions[0]; const text = String(q.explanation); const lines = text.split("\n"); const id = `QL-${n} ${language} ${seed}`;
    if (lines.length < 3) problems.push(`${id}: only ${lines.length} line(s)`);
    if (/undefined|NaN|\[object|NO_SOLUTION|ONE_SOLUTION|NO_INTEGER_ROOT|MULTIPLE_SOLUTIONS/.test(text + String(q.answer) + q.options.join(" "))) problems.push(`${id}: raw token`);
    if (!q.richExplanation?.stepByStep?.length) problems.push(`${id}: richExplanation missing steps`);
    if (language !== "en") {
      const body = lines.join("\n").replace(/\\[a-zA-Z]+/g, "").replace(/[A-Za-z]\^?\{?\d*\}?\(?[a-z]?\)?/g, (m) => (m.length < 3 ? "" : m));
      const leaked = body.match(/[A-Za-z]{3,}/g)?.filter((w) => !/^(mod|HCF|LCM)$/.test(w));
      if (leaked?.length) problems.push(`${id}: English words ${[...new Set(leaked)].join(",")}`);
    }
  }
  assert.deepEqual(problems, []);
});

test("composer refuses to explain when the recomputed answer disagrees with the delivered answer", () => {
  const state = { numbers: ["384", "504"], target: "HCF" };
  assert.ok(composeNumberSystemExplanation({ qlId: "NUM-QL-070", language: "en", answer: "24", state }));
  assert.equal(composeNumberSystemExplanation({ qlId: "NUM-QL-070", language: "en", answer: "12", state }), null);
  assert.equal(composeNumberSystemExplanation({ qlId: "NUM-QL-070", language: "en", answer: "24", state: {} }), null);
});
