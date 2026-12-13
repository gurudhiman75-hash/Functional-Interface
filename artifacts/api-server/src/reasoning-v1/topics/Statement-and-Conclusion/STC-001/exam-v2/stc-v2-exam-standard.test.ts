/**
 * Statement & Conclusion exam-v2 proof: every authored statement and passage,
 * in every exam form, has exactly one defensible answer, and the key agrees
 * with an independent reading of the hand-written flags. It also checks the
 * Question Studio bridge: older checkpoint and profile selectors, rebuilding
 * from an item id in every language, and the package served to the studio.
 *
 * Run: pnpm dlx tsx@4.20.6 artifacts/api-server/src/reasoning-v1/topics/Statement-and-Conclusion/STC-001/exam-v2/stc-v2-exam-standard.test.ts
 */

import assert from "node:assert/strict";
import { comboAnswer, norm, proveVxChapter, romanLines } from "../../../../shared/verbal-exam-v2/exam-standard-proof.ts";
import type { VxBuilt } from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { StcV2Item, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { STC_V2_CHAPTER, STC_V2_CHECKPOINTS, STC_V2_ITEMS, STC_V2_PASSAGES, STC_V2_QL_IDS } from "./stc-v2-render.ts";
import { generateStcExamV2Batch } from "./stc-v2-question-studio.ts";
import {
  generateStc001QuestionStudioBatch,
  isStc001QuestionStudioRequest,
  STC_001_QUESTION_STUDIO_PACKAGE,
} from "../question-studio-integration.ts";

const filled = (value: VxText, where: string) => {
  for (const lang of ["en", "hi", "pa"] as const) assert.ok(value[lang]?.trim(), `${where}: empty ${lang} text`);
};

/* ---------------------------------------------------------- bank shape */

const ids = [...STC_V2_ITEMS.map((item) => item.id), ...STC_V2_PASSAGES.map((passage) => passage.id)];
assert.equal(new Set(ids).size, ids.length, "bank ids must be unique");
for (const item of STC_V2_ITEMS) {
  filled(item.statement, item.id);
  assert.equal(item.conclusions.length, 4, `${item.id}: four conclusions`);
  assert.ok(item.conclusions.some((conclusion) => conclusion.follows), `${item.id}: one conclusion must follow`);
  assert.ok(item.conclusions.some((conclusion) => !conclusion.follows), `${item.id}: one conclusion must not follow`);
  for (const conclusion of item.conclusions) {
    filled(conclusion.text, item.id);
    filled(conclusion.why, item.id);
  }
  const texts = item.conclusions.map((conclusion) => norm(conclusion.text.en));
  assert.equal(new Set(texts).size, 4, `${item.id}: conclusions must differ`);
  if (item.eitherPair) {
    assert.equal(item.ql, "STC-QL-008", `${item.id}: either pairs belong to STC-QL-008`);
    const [a, b] = item.eitherPair;
    assert.ok(a !== b && !item.conclusions[a]!.follows && !item.conclusions[b]!.follows, `${item.id}: either pair members do not follow alone`);
  } else {
    assert.notEqual(item.ql, "STC-QL-008", `${item.id}: STC-QL-008 entries need an either pair`);
  }
}
for (const passage of STC_V2_PASSAGES) {
  filled(passage.passage, passage.id);
  assert.equal(passage.ql, "STC-QL-009", `${passage.id}: passages belong to STC-QL-009`);
  assert.equal(passage.choices.length, 5, `${passage.id}: five choices`);
  assert.equal(passage.choices.filter((choice) => choice.follows).length, 1, `${passage.id}: exactly one choice follows`);
}
for (const qlId of STC_V2_QL_IDS) {
  const entries = [...STC_V2_ITEMS, ...STC_V2_PASSAGES].filter((entry) => entry.ql === qlId);
  assert.ok(entries.length >= 8, `${qlId}: at least eight authored entries (found ${entries.length})`);
  for (const difficulty of ["EASY", "MEDIUM", "HARD"] as const) {
    assert.ok(entries.some((entry) => entry.difficulty === difficulty), `${qlId}: needs a ${difficulty.toLowerCase()} entry`);
  }
}
for (const [cp, qls] of Object.entries(STC_V2_CHECKPOINTS)) {
  for (const qlId of qls) assert.ok(STC_V2_QL_IDS.includes(qlId), `${cp}: unknown ${qlId}`);
}
assert.deepEqual(
  [...new Set(Object.values(STC_V2_CHECKPOINTS).flat())].sort(),
  [...STC_V2_QL_IDS].sort(),
  "every question type belongs to exactly one checkpoint group",
);

/* ------------------------------------------------------------- solver */

const items = new Map(STC_V2_ITEMS.map((item) => [item.id, item]));
const passages = new Map(STC_V2_PASSAGES.map((passage) => [passage.id, passage]));

function indexOf(item: StcV2Item, printed: string): number {
  const index = item.conclusions.findIndex((conclusion) => norm(conclusion.text.en) === norm(printed));
  assert.ok(index >= 0, `${item.id}: printed text not in the bank: ${printed}`);
  return index;
}

function solve(built: VxBuilt): string {
  const stem = built.stem.en;
  if (built.form === "STC_PASSAGE_BANK" || built.form === "STC_PASSAGE_SSC") {
    const passage = passages.get(built.sourceId)!;
    const matches = built.options
      .map((option) => passage.choices.find((choice) => norm(choice.text.en) === norm(option.en)))
      .filter((choice) => choice?.follows);
    assert.equal(matches.length, 1, `${passage.id}: exactly one printed choice must follow`);
    return matches[0]!.text.en;
  }
  const item = items.get(built.sourceId)!;
  if (built.form === "STC_TWO_SSC" || built.form === "STC_TWO_BANK") {
    const [a, b] = romanLines(stem).map((line) => indexOf(item, line)) as [number, number];
    const fa = item.conclusions[a]!.follows;
    const fb = item.conclusions[b]!.follows;
    const pair = item.eitherPair;
    const either = !!pair && new Set([a, b, ...pair]).size === 2;
    if (built.form === "STC_TWO_SSC") assert.ok(!either, `${item.id}: SSC form must not show a complementary pair`);
    if (fa && fb) return "Both I and II follow";
    if (fa) return "Only conclusion I follows";
    if (fb) return "Only conclusion II follows";
    return either ? "Either I or II follows" : "Neither I nor II follows";
  }
  if (built.form === "STC_THREE_SSC" || built.form === "STC_THREE_BANK") {
    const shown = romanLines(stem).map((line) => indexOf(item, line));
    assert.equal(shown.length, 3);
    if (item.eitherPair) assert.ok(!item.eitherPair.every((index) => shown.includes(index)), `${item.id}: three-conclusion form shows a whole either pair`);
    return comboAnswer(shown.map((index) => item.conclusions[index]!.follows));
  }
  const want = built.form === "STC_WHICH_CAN";
  const matches = built.options
    .map((option) => item.conclusions.find((conclusion) => norm(conclusion.text.en) === norm(option.en)))
    .filter((conclusion) => conclusion && conclusion.follows === want);
  assert.equal(matches.length, 1, `${item.id} ${built.form}: exactly one option must ${want ? "" : "not "}follow`);
  return matches[0]!.text.en;
}

const stats = proveVxChapter(STC_V2_CHAPTER, solve);

/* ---------------------------------------------------- Question Studio */

const PACKAGE_ID = STC_001_QUESTION_STUDIO_PACKAGE.packageId;

// Older checkpoints now cover their question types, and the two new checkpoints are served.
for (const [cp, qls] of Object.entries(STC_V2_CHECKPOINTS)) {
  const batch = generateStcExamV2Batch(PACKAGE_ID, { canonicalProblemId: cp, seed: `proof-${cp}`, count: 10 } as never);
  assert.equal(batch.questions.length, 10, `${cp}: batch size`);
  for (const question of batch.questions) assert.ok((qls as readonly string[]).includes(String(question.cpId)), `${cp}: returned ${String(question.cpId)}`);
}
// A question type inside its checkpoint narrows the batch; one outside it is refused.
const narrowed = generateStcExamV2Batch(PACKAGE_ID, { patternId: "STC-CP-001", canonicalProblemId: "STC-QL-002", seed: "proof-narrow", count: 5 } as never);
assert.ok(narrowed.questions.every((question) => question.cpId === "STC-QL-002"), "a question type narrows its checkpoint");
assert.throws(() => generateStcExamV2Batch(PACKAGE_ID, { patternId: "STC-CP-001", canonicalProblemId: "STC-QL-005", count: 2 } as never), /Conflicting/);
assert.throws(() => generateStcExamV2Batch(PACKAGE_ID, { canonicalProblemId: "STC-QL-099", count: 2 } as never), /Unknown STC-001 selector/);

// Older exam-profile names pick the matching form.
for (const [profile, form, options] of [["SSC_2X4", "STC_TWO_SSC", 4], ["BANK_2X5", "STC_TWO_BANK", 5], ["BANK_3X5", "STC_THREE_BANK", 5]] as const) {
  const batch = generateStcExamV2Batch(PACKAGE_ID, { patternId: profile, seed: `proof-${profile}`, count: 6 } as never);
  for (const question of batch.questions) {
    assert.equal(question.format, form, `${profile}: form`);
    assert.equal((question.options as unknown[]).length, options, `${profile}: option count`);
  }
}

// The served batch goes through the integration, and every item rebuilds in every language.
const served = generateStc001QuestionStudioBatch({ packageId: PACKAGE_ID, language: "en", seed: "proof-served", count: 20 } as never);
assert.equal(served.questions.length, 20);
assert.equal(new Set(served.questions.map((question) => question.canonicalItemId)).size, 20, "served batch repeats a question");
for (const question of served.questions) {
  const itemId = String(question.canonicalItemId);
  assert.ok(isStc001QuestionStudioRequest({ questionLanguageId: `${itemId}-hi` } as never), `${itemId}: routes back to STC-001`);
  for (const language of ["hi", "pa"] as const) {
    const copy = generateStc001QuestionStudioBatch({ packageId: PACKAGE_ID, questionLanguageId: `${itemId}-en`, language } as never).questions[0]!;
    assert.equal(copy.canonicalItemId, itemId, `${itemId}: rebuilt id`);
    assert.equal(copy.correctIndex, question.correctIndex, `${itemId}: same key in ${language}`);
    assert.equal((copy.options as unknown[]).length, (question.options as unknown[]).length, `${itemId}: same option count in ${language}`);
  }
}
assert.deepEqual(STC_001_QUESTION_STUDIO_PACKAGE.cpIds, [...STC_V2_QL_IDS], "the package lists every question type");
for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  const batch = generateStc001QuestionStudioBatch({ packageId: PACKAGE_ID, difficulty, seed: `proof-${difficulty}`, count: 10 } as never);
  assert.ok(batch.questions.every((question) => question.difficulty === difficulty), `${difficulty}: difficulty filter`);
}

console.log(`STC-001 exam-v2: ${stats.rendered} questions checked across ${stats.units} entries; forms ${JSON.stringify(stats.byForm)}`);
