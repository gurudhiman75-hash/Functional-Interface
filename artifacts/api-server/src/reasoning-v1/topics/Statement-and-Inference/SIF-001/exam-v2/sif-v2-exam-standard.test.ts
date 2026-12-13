/**
 * Statement & Inference exam-v2 proof: every authored statement and passage,
 * in every exam form, has exactly one defensible answer, and the key agrees
 * with an independent reading of the hand-written flags.
 *
 * Run: pnpm dlx tsx@4.20.6 artifacts/api-server/src/reasoning-v1/topics/Statement-and-Inference/SIF-001/exam-v2/sif-v2-exam-standard.test.ts
 */

import assert from "node:assert/strict";
import { comboAnswer, norm, proveVxChapter, romanLines } from "../../../../shared/verbal-exam-v2/exam-standard-proof.ts";
import type { VxBuilt } from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { SifV2Grade, SifV2Item, VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import { SIF_V2_CHAPTER, SIF_V2_CP_IDS, SIF_V2_ITEMS, SIF_V2_PASSAGES } from "./sif-v2-render.ts";

const filled = (value: VxText, where: string) => {
  for (const lang of ["en", "hi", "pa"] as const) assert.ok(value[lang]?.trim(), `${where}: empty ${lang} text`);
};

/* ---------------------------------------------------------- bank shape */

const ids = [...SIF_V2_ITEMS.map((item) => item.id), ...SIF_V2_PASSAGES.map((passage) => passage.id)];
assert.equal(new Set(ids).size, ids.length, "bank ids must be unique");
for (const item of SIF_V2_ITEMS) {
  filled(item.statement, item.id);
  assert.equal(item.inferences.length, 4, `${item.id}: four inferences`);
  assert.ok(item.inferences.some((inference) => inference.follows), `${item.id}: one inference must follow`);
  assert.ok(item.inferences.some((inference) => !inference.follows), `${item.id}: one inference must not follow`);
  for (const inference of item.inferences) {
    filled(inference.text, item.id);
    filled(inference.why, item.id);
  }
  if (item.eitherPair) {
    assert.equal(item.cp, "SIF-CP002", `${item.id}: either pairs belong to CP002`);
    const [a, b] = item.eitherPair;
    assert.ok(a !== b && !item.inferences[a]!.follows && !item.inferences[b]!.follows, `${item.id}: either pair members do not follow alone`);
  }
}
for (const passage of SIF_V2_PASSAGES) {
  filled(passage.passage, passage.id);
  assert.equal(passage.claims.length, 5, `${passage.id}: five claims`);
  assert.equal(new Set(passage.claims.map((claim) => claim.grade)).size, 5, `${passage.id}: one claim for each grade`);
}
for (const cpId of SIF_V2_CP_IDS) {
  const count = SIF_V2_ITEMS.filter((item) => item.cp === cpId).length + SIF_V2_PASSAGES.filter((passage) => passage.cp === cpId).length;
  assert.ok(count >= 4, `${cpId}: at least four authored entries (found ${count})`);
}

/* ------------------------------------------------------------- solver */

const items = new Map(SIF_V2_ITEMS.map((item) => [item.id, item]));
const passages = new Map(SIF_V2_PASSAGES.map((passage) => [passage.id, passage]));

function indexOf(item: SifV2Item, printed: string): number {
  const index = item.inferences.findIndex((inference) => norm(inference.text.en) === norm(printed));
  assert.ok(index >= 0, `${item.id}: printed text not in the bank: ${printed}`);
  return index;
}

const GRADE_TEXT: Record<SifV2Grade, string> = {
  DEFINITELY_TRUE: "Definitely true",
  PROBABLY_TRUE: "Probably true",
  DATA_INADEQUATE: "Data inadequate",
  PROBABLY_FALSE: "Probably false",
  DEFINITELY_FALSE: "Definitely false",
};

function solve(built: VxBuilt): string {
  const stem = built.stem.en;
  if (built.form === "SIF_PASSAGE_GRADE") {
    const passage = passages.get(built.sourceId)!;
    const printed = stem.split("Inference:\n")[1]!.trim();
    const claim = passage.claims.find((entry) => norm(entry.text.en) === norm(printed));
    assert.ok(claim, `${passage.id}: printed claim not in the bank`);
    return GRADE_TEXT[claim.grade];
  }
  const item = items.get(built.sourceId)!;
  if (built.form === "SIF_TWO_SSC" || built.form === "SIF_TWO_BANK") {
    const [a, b] = romanLines(stem).map((line) => indexOf(item, line)) as [number, number];
    const fa = item.inferences[a]!.follows;
    const fb = item.inferences[b]!.follows;
    const pair = item.eitherPair;
    const either = !!pair && new Set([a, b, ...pair]).size === 2;
    if (built.form === "SIF_TWO_SSC") assert.ok(!either, `${item.id}: SSC form must not show a complementary pair`);
    if (fa && fb) return "Both I and II follow";
    if (fa) return "Only inference I follows";
    if (fb) return "Only inference II follows";
    return either ? "Either I or II follows" : "Neither I nor II follows";
  }
  if (built.form === "SIF_THREE_SSC" || built.form === "SIF_THREE_BANK") {
    const shown = romanLines(stem).map((line) => indexOf(item, line));
    assert.equal(shown.length, 3);
    if (item.eitherPair) assert.ok(!item.eitherPair.every((index) => shown.includes(index)), `${item.id}: three-inference form shows a whole either pair`);
    return comboAnswer(shown.map((index) => item.inferences[index]!.follows));
  }
  const want = built.form === "SIF_WHICH_CAN";
  const matches = built.options
    .map((option) => item.inferences.find((inference) => norm(inference.text.en) === norm(option.en)))
    .filter((inference) => inference && inference.follows === want);
  assert.equal(matches.length, 1, `${item.id} ${built.form}: exactly one option must ${want ? "" : "not "}follow`);
  return matches[0]!.text.en;
}

const stats = proveVxChapter(SIF_V2_CHAPTER, solve);
console.log(`SIF-001 exam-v2: ${stats.rendered} questions checked across ${stats.units} entries; forms ${JSON.stringify(stats.byForm)}`);
