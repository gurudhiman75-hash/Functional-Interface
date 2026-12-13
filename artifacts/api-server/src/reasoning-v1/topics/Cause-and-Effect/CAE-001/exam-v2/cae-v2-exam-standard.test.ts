/**
 * Cause & Effect exam-v2 proof: every authored pair, event, situation and
 * chain, in every exam form, has exactly one defensible answer, and the key
 * agrees with an independent reading of the hand-written flags.
 *
 * Run: pnpm dlx tsx@4.20.6 artifacts/api-server/src/reasoning-v1/topics/Cause-and-Effect/CAE-001/exam-v2/cae-v2-exam-standard.test.ts
 */

import assert from "node:assert/strict";
import { comboAnswer, norm, numberedLines, proveVxChapter, romanLines } from "../../../../shared/verbal-exam-v2/exam-standard-proof.ts";
import type { VxBuilt } from "../../../../shared/verbal-exam-v2/render-common.ts";
import type { VxText } from "../../../../shared/verbal-exam-v2/types.ts";
import {
  CAE_V2_BEST_EXPLANATIONS, CAE_V2_CHAINS, CAE_V2_CHAPTER, CAE_V2_COMMON_CAUSES, CAE_V2_CP_IDS, CAE_V2_EVENT_CANDIDATES, CAE_V2_PAIRS,
} from "./cae-v2-render.ts";

const filled = (value: VxText, where: string) => {
  for (const lang of ["en", "hi", "pa"] as const) assert.ok(value[lang]?.trim(), `${where}: empty ${lang} text`);
};

/* ---------------------------------------------------------- bank shape */

const ids = [
  ...CAE_V2_PAIRS, ...CAE_V2_EVENT_CANDIDATES, ...CAE_V2_BEST_EXPLANATIONS, ...CAE_V2_CHAINS, ...CAE_V2_COMMON_CAUSES,
].map((entry) => entry.id);
assert.equal(new Set(ids).size, ids.length, "bank ids must be unique");
for (const pair of CAE_V2_PAIRS) [pair.first, pair.second, pair.why].forEach((text) => filled(text, pair.id));
for (const relation of ["I_CAUSE_II", "II_CAUSE_I", "INDEPENDENT_CAUSES", "INDEPENDENT_EFFECTS", "COMMON_CAUSE"] as const) {
  assert.ok(CAE_V2_PAIRS.filter((pair) => pair.relation === relation).length >= 3, `at least three pairs of kind ${relation}`);
}
for (const entry of CAE_V2_EVENT_CANDIDATES) {
  assert.equal(entry.candidates.length, 4, `${entry.id}: four candidates`);
  assert.ok(entry.candidates.some((c) => c.fits) && entry.candidates.some((c) => !c.fits), `${entry.id}: fitting and non-fitting candidates`);
  assert.equal(entry.cp, entry.mode === "CAUSE" ? "CAE-CP-003" : "CAE-CP-004", `${entry.id}: checkpoint matches mode`);
  entry.candidates.forEach((c) => { filled(c.text, entry.id); filled(c.why, entry.id); });
}
for (const entry of CAE_V2_BEST_EXPLANATIONS) {
  assert.equal(entry.options.length, 4, `${entry.id}: four options`);
  assert.equal(entry.options.filter((option) => option.best).length, 1, `${entry.id}: exactly one best option`);
}
for (const chain of CAE_V2_CHAINS) {
  assert.ok(chain.steps.length >= 4 && chain.steps.length <= 5, `${chain.id}: four or five steps`);
  assert.equal(chain.offPath.length, 2, `${chain.id}: two events off the chain`);
}
for (const entry of CAE_V2_COMMON_CAUSES) assert.equal(entry.wrongCauses.length, 3, `${entry.id}: three wrong causes`);

/* ------------------------------------------------------------- solver */

const byId = <T extends { id: string }>(list: readonly T[]) => new Map(list.map((entry) => [entry.id, entry]));
const pairs = byId(CAE_V2_PAIRS);
const candidates = byId(CAE_V2_EVENT_CANDIDATES);
const bests = byId(CAE_V2_BEST_EXPLANATIONS);
const chains = byId(CAE_V2_CHAINS);
const commons = byId(CAE_V2_COMMON_CAUSES);
const same = (a: VxText, printed: string) => norm(a.en) === norm(printed);

function solve(built: VxBuilt): string {
  const stem = built.stem.en;
  const banking = built.form.endsWith("_BANK") || built.form === "CAE_PAIR_FIVE";
  const base = built.form === "CAE_PAIR_FIVE" || built.form === "CAE_PAIR_FOUR" ? built.form : built.form.replace(/_(SSC|BANK)$/u, "");
  switch (base) {
    case "CAE_PAIR_FIVE":
    case "CAE_PAIR_FOUR": {
      const pair = pairs.get(built.sourceId)!;
      const [one, two] = romanLines(stem);
      const flipped = same(pair.second, one!) && same(pair.first, two!);
      assert.ok(flipped || (same(pair.first, one!) && same(pair.second, two!)), `${pair.id}: printed statements not in the bank`);
      const relation = !flipped ? pair.relation
        : pair.relation === "I_CAUSE_II" ? "II_CAUSE_I" : pair.relation === "II_CAUSE_I" ? "I_CAUSE_II" : pair.relation;
      if (built.form === "CAE_PAIR_FOUR") {
        // "Not linked" would also describe two independent causes or effects.
        const printed = built.options.map((option) => option.en);
        assert.ok(!(printed.some((o) => /independent/u.test(o)) && printed.some((o) => /not linked/u.test(o))), `${pair.id}: four-option set mixes "independent" and "not linked"`);
      }
      return {
        I_CAUSE_II: "Statement I is the cause and statement II is its effect",
        II_CAUSE_I: "Statement II is the cause and statement I is its effect",
        INDEPENDENT_CAUSES: "Both statements I and II are independent causes",
        INDEPENDENT_EFFECTS: "Both statements I and II are effects of independent causes",
        COMMON_CAUSE: "Both statements I and II are effects of some common cause",
      }[relation];
    }
    case "CAE_CANDIDATES_COMBO": {
      const entry = candidates.get(built.sourceId)!;
      const shown = romanLines(stem).map((line) => {
        const found = entry.candidates.find((c) => same(c.text, line));
        assert.ok(found, `${entry.id}: printed candidate not in the bank`);
        return found.fits;
      });
      assert.equal(shown.length, 3);
      return comboAnswer(shown);
    }
    case "CAE_CANDIDATES_WHICH": {
      const entry = candidates.get(built.sourceId)!;
      const want = !/can NOT be/u.test(stem);
      const hits = built.options.map((option) => entry.candidates.find((c) => same(c.text, option.en))).filter((c) => c && c.fits === want);
      assert.equal(hits.length, 1, `${entry.id}: exactly one option must ${want ? "fit" : "not fit"}`);
      return hits[0]!.text.en;
    }
    case "CAE_BEST":
      return bests.get(built.sourceId)!.options.find((option) => option.best)!.text.en;
    case "CAE_IMMEDIATE": {
      const chain = chains.get(built.sourceId)!;
      const event = stem.split("Event:\n")[1]!.split("\n")[0]!;
      const at = chain.steps.findIndex((step) => same(step, event));
      assert.ok(at >= 1, `${chain.id}: printed event is not a later step of the chain`);
      return chain.steps[at - 1]!.en;
    }
    case "CAE_ORDER": {
      const chain = chains.get(built.sourceId)!;
      const printed = numberedLines(stem.split("Events:\n")[1]!);
      const order = chain.steps.map((step) => {
        const number = [...printed].find(([, text]) => same(step, text))?.[0];
        assert.ok(number, `${chain.id}: a step of the chain is missing from the printed events`);
        return number;
      });
      return order.join(", ");
    }
    case "CAE_MISSING": {
      const chain = chains.get(built.sourceId)!;
      const printed = numberedLines(stem);
      const gap = [...printed].find(([, text]) => text === "?")?.[0];
      assert.ok(gap, `${chain.id}: no gap printed`);
      const shownSteps = chain.steps.filter((_, index) => index !== gap - 1);
      const repeats = built.options.filter((option) => shownSteps.some((step) => same(step, option.en)));
      // Banking papers add one event already printed beside the gap as a fifth option.
      assert.equal(repeats.length, banking ? 1 : 0, `${chain.id}: options that repeat a printed step`);
      return chain.steps[gap - 1]!.en;
    }
    case "CAE_COMMON":
      return commons.get(built.sourceId)!.cause.en;
    default:
      throw new Error(`no solver for ${built.form}`);
  }
}

const stats = proveVxChapter(CAE_V2_CHAPTER, solve);
assert.deepEqual(Object.keys(stats.byCp).sort(), [...CAE_V2_CP_IDS].sort());
console.log(`CAE-001 exam-v2: ${stats.rendered} questions checked across ${stats.units} entries; forms ${JSON.stringify(stats.byForm)}`);
