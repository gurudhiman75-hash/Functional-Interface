/**
 * Statement & Assumption exam-v2 proof: every authored statement and passage,
 * in every exam form, has exactly one defensible answer, and the key agrees
 * with an independent reading of the hand-written flags. It also checks the
 * Question Studio bridge: older checkpoint and profile selectors, and
 * rebuilding from an item id in every language.
 *
 * Run: pnpm dlx tsx@4.20.6 artifacts/api-server/src/reasoning-v1/topics/Statement-and-Assumption/STA-001/exam-v2/sta-v2-exam-standard.test.ts
 */

import assert from "node:assert/strict";
import { comboAnswer, norm, proveVxChapter, romanLines } from "../../../../shared/verbal-exam-v2/exam-standard-proof.ts";
import type { VxBuilt } from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { StaV2Item, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { STA_V2_CHAPTER, STA_V2_CHECKPOINTS, STA_V2_ITEMS, STA_V2_PASSAGES, STA_V2_QL_IDS } from "./sta-v2-render.ts";
import { generateStaExamV2Batch } from "./sta-v2-question-studio.ts";

const filled = (value: VxText, where: string) => {
  for (const lang of ["en", "hi", "pa"] as const) assert.ok(value[lang]?.trim(), `${where}: empty ${lang} text`);
};

/* ---------------------------------------------------------- bank shape */

const ids = [...STA_V2_ITEMS.map((item) => item.id), ...STA_V2_PASSAGES.map((passage) => passage.id)];
assert.equal(new Set(ids).size, ids.length, "bank ids must be unique");
for (const item of STA_V2_ITEMS) {
  filled(item.statement, item.id);
  assert.equal(item.assumptions.length, 4, `${item.id}: four assumptions`);
  assert.ok(item.assumptions.some((assumption) => assumption.implicit), `${item.id}: one assumption must be implicit`);
  assert.ok(item.assumptions.filter((assumption) => !assumption.implicit).length >= 2, `${item.id}: two assumptions must not be implicit`);
  for (const assumption of item.assumptions) {
    filled(assumption.text, item.id);
    filled(assumption.why, item.id);
  }
  const texts = item.assumptions.map((assumption) => norm(assumption.text.en));
  assert.equal(new Set(texts).size, 4, `${item.id}: assumptions must differ`);
  assert.notEqual(item.ql, "STA-QL-009", `${item.id}: STA-QL-009 is for passages`);
}
for (const passage of STA_V2_PASSAGES) {
  filled(passage.passage, passage.id);
  assert.equal(passage.ql, "STA-QL-009", `${passage.id}: passages belong to STA-QL-009`);
  assert.equal(passage.choices.length, 5, `${passage.id}: five choices`);
  assert.equal(passage.choices.filter((choice) => choice.implicit).length, 1, `${passage.id}: exactly one choice is implicit`);
}
for (const qlId of STA_V2_QL_IDS) {
  const entries = [...STA_V2_ITEMS, ...STA_V2_PASSAGES].filter((entry) => entry.ql === qlId);
  assert.ok(entries.length >= 8, `${qlId}: at least eight authored entries (found ${entries.length})`);
  for (const difficulty of ["EASY", "MEDIUM", "HARD"] as const) {
    assert.ok(entries.some((entry) => entry.difficulty === difficulty), `${qlId}: needs a ${difficulty.toLowerCase()} entry`);
  }
}
for (const [cp, qls] of Object.entries(STA_V2_CHECKPOINTS)) {
  for (const qlId of qls) assert.ok(STA_V2_QL_IDS.includes(qlId), `${cp}: unknown ${qlId}`);
}
assert.deepEqual(
  [...new Set(Object.values(STA_V2_CHECKPOINTS).flat())].sort(),
  [...STA_V2_QL_IDS].sort(),
  "every question type belongs to exactly one checkpoint group",
);

/* ------------------------------------------------------------- solver */

const items = new Map(STA_V2_ITEMS.map((item) => [item.id, item]));
const passages = new Map(STA_V2_PASSAGES.map((passage) => [passage.id, passage]));

function indexOf(item: StaV2Item, printed: string): number {
  const index = item.assumptions.findIndex((assumption) => norm(assumption.text.en) === norm(printed));
  assert.ok(index >= 0, `${item.id}: printed text not in the bank: ${printed}`);
  return index;
}

function solve(built: VxBuilt): string {
  const stem = built.stem.en;
  if (built.form === "STA_PASSAGE_BANK" || built.form === "STA_PASSAGE_SSC") {
    const passage = passages.get(built.sourceId)!;
    const matches = built.options
      .map((option) => passage.choices.find((choice) => norm(choice.text.en) === norm(option.en)))
      .filter((choice) => choice?.implicit);
    assert.equal(matches.length, 1, `${passage.id}: exactly one printed choice must be implicit`);
    return matches[0]!.text.en;
  }
  const item = items.get(built.sourceId)!;
  if (built.form === "STA_TWO_SSC" || built.form === "STA_TWO_BANK") {
    const [a, b] = romanLines(stem).map((line) => indexOf(item, line)) as [number, number];
    const ia = item.assumptions[a]!.implicit;
    const ib = item.assumptions[b]!.implicit;
    // Assumptions are never a complementary pair, so "Either I or II" is never the answer.
    if (ia && ib) return "Both I and II are implicit";
    if (ia) return "Only assumption I is implicit";
    if (ib) return "Only assumption II is implicit";
    return "Neither I nor II is implicit";
  }
  if (built.form === "STA_THREE_SSC" || built.form === "STA_THREE_BANK" || built.form === "STA_FOUR_BANK" || built.form === "STA_THREE_NOT_BANK") {
    const shown = romanLines(stem).map((line) => indexOf(item, line));
    assert.equal(shown.length, built.form === "STA_FOUR_BANK" ? 4 : 3);
    const negative = built.form === "STA_THREE_NOT_BANK";
    assert.equal(stem.includes("NOT implicit"), negative, `${item.id}: the question must say NOT exactly when it asks for it`);
    return comboAnswer(shown.map((index) => item.assumptions[index]!.implicit !== negative));
  }
  const want = built.form === "STA_WHICH_IS";
  const matches = built.options
    .map((option) => item.assumptions.find((assumption) => norm(assumption.text.en) === norm(option.en)))
    .filter((assumption) => assumption && assumption.implicit === want);
  assert.equal(matches.length, 1, `${item.id} ${built.form}: exactly one option must ${want ? "" : "not "}be implicit`);
  return matches[0]!.text.en;
}

const stats = proveVxChapter(STA_V2_CHAPTER, solve);

/* ---------------------------------------------------- Question Studio */

const PACKAGE_ID = "STA-001";

// Older checkpoints now cover their question types, and the two new checkpoints are served.
for (const [cp, qls] of Object.entries(STA_V2_CHECKPOINTS)) {
  const batch = generateStaExamV2Batch(PACKAGE_ID, { canonicalProblemId: cp, seed: `proof-${cp}`, count: 8 } as never);
  assert.equal(batch.questions.length, 8, `${cp}: batch size`);
  for (const question of batch.questions) assert.ok((qls as readonly string[]).includes(String(question.cpId)), `${cp}: returned ${String(question.cpId)}`);
}
const narrowed = generateStaExamV2Batch(PACKAGE_ID, { questionLanguageId: "STA-CP-001", canonicalProblemId: "STA-QL-002", seed: "proof-narrow", count: 5 } as never);
assert.ok(narrowed.questions.every((question) => question.cpId === "STA-QL-002"), "a question type narrows its checkpoint");
assert.throws(() => generateStaExamV2Batch(PACKAGE_ID, { questionLanguageId: "STA-CP-001", canonicalProblemId: "STA-QL-005", count: 2 } as never), /Conflicting/);
assert.throws(() => generateStaExamV2Batch(PACKAGE_ID, { canonicalProblemId: "STA-QL-099", count: 2 } as never), /Unknown STA-001 selector/);

// Older exam-profile names pick the matching form.
for (const [profile, form, options] of [
  ["SSC_2X4", "STA_TWO_SSC", 4], ["PUNJAB_3X4", "STA_THREE_SSC", 4], ["BANK_2X5", "STA_TWO_BANK", 5],
  ["BANK_3X5", "STA_THREE_BANK", 5], ["BANK_4X5", "STA_FOUR_BANK", 5], ["BANK_3X5_NEGATIVE", "STA_THREE_NOT_BANK", 5],
] as const) {
  const batch = generateStaExamV2Batch(PACKAGE_ID, { patternId: profile, seed: `proof-${profile}`, count: 6 } as never);
  for (const question of batch.questions) {
    assert.equal(question.format, form, `${profile}: form`);
    assert.equal((question.options as unknown[]).length, options, `${profile}: option count`);
  }
}

// Every served item rebuilds in every language.
const served = generateStaExamV2Batch(PACKAGE_ID, { language: "en", seed: "proof-served", count: 20 } as never);
assert.equal(served.questions.length, 20);
assert.equal(new Set(served.questions.map((question) => question.canonicalItemId)).size, 20, "served batch repeats a question");
for (const question of served.questions) {
  const itemId = String(question.canonicalItemId);
  assert.ok(itemId.startsWith("STA-001~"), `${itemId}: item id`);
  for (const language of ["hi", "pa"] as const) {
    const copy = generateStaExamV2Batch(PACKAGE_ID, { questionLanguageId: `${itemId}-en`, language } as never).questions[0]!;
    assert.equal(copy.canonicalItemId, itemId, `${itemId}: rebuilt id`);
    assert.equal(copy.correctIndex, question.correctIndex, `${itemId}: same key in ${language}`);
  }
}
for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  const batch = generateStaExamV2Batch(PACKAGE_ID, { difficulty, seed: `proof-${difficulty}`, count: 10 } as never);
  assert.ok(batch.questions.every((question) => question.difficulty === difficulty), `${difficulty}: difficulty filter`);
}

console.log(`STA-001 exam-v2: ${stats.rendered} questions checked across ${stats.units} entries; forms ${JSON.stringify(stats.byForm)}`);
