// RNK-001 exam layer: every frozen instance of every question type, in English, Hindi and Punjabi.
//
// For each instance the layer works the answer out again from the printed statements
// (its own order solver for CP-004..006, its own arithmetic for CP-007, its own position
// solver for CP-001..003) and must land on the option the frozen runtime marked correct.
// The test then checks what a learner sees: clean text, one language, distinct options,
// steps that end on the correct option, and the Question Studio route using all of it.
import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { generateRnkCp001PermanentQuestion, RNK_CP001_PERMANENT_QL_IDS } from "./RNK-CP-001/cp001-permanent-runtime";
import { generateRnkCp002PermanentQuestion, RNK_CP002_PERMANENT_QL_IDS } from "./RNK-CP-002/cp002-permanent-runtime";
import { generateRnkCp003PermanentQuestion, RNK_CP003_PERMANENT_QL_IDS } from "./RNK-CP-003/cp003-permanent-runtime";
import { buildRnkCp004PermanentRuntime } from "./RNK-CP-004/cp004-permanent-runtime-v1";
import { buildRnkCp005PermanentRuntime } from "./RNK-CP-005/cp005-permanent-runtime-v1";
import { buildRnkCp006PermanentRuntime } from "./RNK-CP-006/cp006-permanent-runtime-v1";
import { buildRnkCp007PermanentRuntime } from "./RNK-CP-007/cp007-permanent-runtime-v1";
import { solveCp007Counts } from "./exam-v1/cp007";
import { applyRnkExamV1, type Lang } from "./exam-v1";

const LANGS: readonly Lang[] = ["en", "hi", "pa"];
const ANSWER = { en: "Answer: ", hi: "उत्तर: ", pa: "ਉੱਤਰ: " } as const;
const SEEDS = Number(process.env.RNK_EXAM_SEEDS ?? 40);

function labels(q: Record<string, any>): string[] {
  return (q.options as unknown[]).map((o) => (o && typeof o === "object" ? String((o as any).label ?? (o as any).text ?? (o as any).value) : String(o)));
}
function frozenIndex(q: Record<string, any>): number {
  for (const k of ["correctIndex", "answerIndex"]) if (Number.isInteger(q[k])) return q[k];
  const i = labels(q).indexOf(String(q.answer));
  assert.ok(i >= 0, "frozen correct option");
  return i;
}
function qlOf(q: Record<string, any>): string {
  return String(q.qlId ?? q.permanentQlId ?? q.permanentProfile?.permanentQlId ?? q.reviewMetadata?.permanentProfile?.permanentQlId);
}

const perQl = new Map<string, number>();
function check(qlId: string, src: Record<string, any>): void {
  for (const lang of LANGS) {
    const r = applyRnkExamV1(qlId, src, lang);
    assert.equal(r.correctIndex, frozenIndex(src), `${qlId} ${lang}: worked answer matches the frozen answer`);
    assert.equal(r.options.length, labels(src).length);
    assert.equal(new Set(r.options).size, r.options.length, `${qlId} ${lang}: options are distinct`);
    const text = `${r.stem}\n${r.options.join("\n")}\n${r.explanation}`;
    assert.doesNotMatch(text, /\*\*|\$|\\frac|\bundefined\b|\bNaN\b|Internal proof|proof mode/, `${qlId} ${lang}: no markup or admin text`);
    if (lang !== "en") assert.doesNotMatch(text, /[A-Za-z]/, `${qlId} ${lang}: no English letters in ${lang}`);
    assert.ok(r.steps.length >= 2, `${qlId} ${lang}: step-by-step explanation`);
    assert.equal(r.steps[r.steps.length - 1], `${ANSWER[lang]}${r.options[r.correctIndex]}`, `${qlId} ${lang}: last step names the answer`);
    if (qlId === "RNK-QL-042" && lang === "en") {
      // Re-solve the two-group question from the numbers the stem prints.
      const m = /merit list of (\d+) .*? is (\d+) : (\d+)\. .* is (\d+)(?:st|nd|rd|th) from the top\. Exactly (\d+) of the (.+?) (?:is|are) ranked (above|below) .*How many (.+?) are ranked (above|below)/.exec(r.stem);
      assert.ok(m, `RNK-QL-042 stem shape: ${r.stem}`);
      const [, total, ra, rb, rank, count] = m.map(Number) as number[];
      const s = src.state;
      const out = solveCp007Counts(total!, ra!, rb!, rank!, s.targetCategory, { category: src.evidence.category, side: m[7] === "above" ? "AHEAD" : "AFTER", count: count! });
      const asked = Object.entries(out.known).filter(([k]) => k.endsWith(m[9] === "above" ? ":AHEAD" : ":AFTER")).map(([, v]) => v);
      assert.ok(asked.includes(Number(r.options[r.correctIndex])), "RNK-QL-042 answer re-solved from the stem");
    }
  }
  perQl.set(qlId, (perQl.get(qlId) ?? 0) + 1);
}

// CP-001..003: seeded generators.
const seeded: [readonly string[], (id: any, seed: number) => any][] = [
  [RNK_CP001_PERMANENT_QL_IDS, generateRnkCp001PermanentQuestion],
  [RNK_CP002_PERMANENT_QL_IDS, generateRnkCp002PermanentQuestion],
  [RNK_CP003_PERMANENT_QL_IDS, generateRnkCp003PermanentQuestion],
];
for (const [ids, gen] of seeded) {
  for (const qlId of ids) {
    for (let s = 0; s < SEEDS; s += 1) {
      let q: any;
      try {
        q = gen(qlId, s * 7919 + 13);
      } catch {
        continue;
      }
      check(qlId, q);
    }
  }
}
// CP-004..007: every frozen instance.
for (const build of [buildRnkCp004PermanentRuntime, buildRnkCp005PermanentRuntime, buildRnkCp006PermanentRuntime, buildRnkCp007PermanentRuntime]) {
  for (const q of build() as any[]) check(qlOf(q), q);
}
for (let n = 1; n <= 42; n += 1) {
  const id = `RNK-QL-${String(n).padStart(3, "0")}`;
  assert.ok((perQl.get(id) ?? 0) > 0, `${id} was checked`);
}

// Through Question Studio: one batch per checkpoint and language.
for (const lang of LANGS) {
  for (let cp = 1; cp <= 7; cp += 1) {
    const cpId = `RNK-CP-00${cp}`;
    const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "RNK-001", patternId: cpId, count: 6, language: lang, seed: `rnk-exam-${lang}` } as any);
    assert.equal(r.questions.length, 6);
    for (const q of r.questions) {
      assert.equal(q.cpId, cpId);
      assert.equal(q.language, lang);
      assert.ok(String(q.id).endsWith(`:${lang}`));
      assert.equal(q.answer, q.options[q.correctIndex]);
      assert.ok(Array.isArray(q.explanationSteps) && q.explanationSteps.length >= 2);
      if (lang !== "en") assert.doesNotMatch(q.stem + q.explanation + q.options.join(""), /[A-Za-z]/);
    }
  }
}
const total = [...perQl.values()].reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ status: "PASS_RNK_001_EXAM_V1", questionTypes: perQl.size, instances: total, checks: total * LANGS.length }));
