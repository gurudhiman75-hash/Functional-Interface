import assert from "node:assert/strict";
import test from "node:test";
import {
  TSD_CHAPTER_NEXT_PERMANENT_QL, TSD_CP003_USUAL_TIME_FRACTIONAL_SPEED_ROWS as ROWS, TSD_USUAL_TIME_FRACTIONAL_SPEED_QL,
  solveUsualTimeFromSpeedFraction, usualTimeWorkedLines,
} from "./usual-time-fractional-speed";
import { rational } from "../foundation/rational";
import { tsd001BasicQlIds, tsd001BasicRowsFor } from "../question-studio-adapter-cp003-cp004";

test("TSD-QL-143 is the next chapter QL and is review-only", () => {
  assert.equal(TSD_USUAL_TIME_FRACTIONAL_SPEED_QL.permanentQlId, "TSD-QL-143");
  assert.equal(TSD_CHAPTER_NEXT_PERMANENT_QL, "TSD-QL-144");
  assert.equal(TSD_USUAL_TIME_FRACTIONAL_SPEED_QL.testEligibility, "INELIGIBLE");
  assert.equal(TSD_USUAL_TIME_FRACTIONAL_SPEED_QL.publiclyPublishable, false);
});

test("solver: 3/4 speed and 20 minutes late gives a usual time of 60 minutes", () => {
  const s = solveUsualTimeFromSpeedFraction({ solveMode: "usualTimeFromSpeedFraction", speedFraction: rational(3, 4), representation: "FRACTION", arrivalShiftMinutes: rational(20), target: "USUAL_TIME" });
  assert.equal(s.usual.numerator, 60n);
  assert.equal(s.changed.numerator, 80n);
  const e = solveUsualTimeFromSpeedFraction({ solveMode: "usualTimeFromSpeedFraction", speedFraction: rational(5, 4), representation: "FRACTION", arrivalShiftMinutes: rational(12), target: "CHANGED_TIME" });
  assert.equal(e.usual.numerator, 60n);
  assert.equal(e.answer.numerator, 48n);
});

test("rows: three languages per item, sound options, worked lines, no English in Hindi/Punjabi", () => {
  assert.equal(ROWS.length, 48);
  for (const lang of ["en", "hi", "pa"] as const) assert.equal(ROWS.filter((r) => r.locale === lang).length, 16);
  for (const r of ROWS) {
    assert.equal(new Set(r.options).size, 4);
    assert.equal(r.options[r.correctIndex], r.answerText);
    const steps = r.explanation.steps;
    assert.ok(steps.at(-1)!.includes(r.answerText));
    assert.ok(steps.some((l) => /\d\s*[÷×−]\s*\d/u.test(l)));
    assert.deepEqual(steps, usualTimeWorkedLines(r.input, r.locale));
    if (r.locale === "hi") assert.match(r.stem, /[ऀ-ॿ]/u);
    if (r.locale === "pa") assert.match(r.stem, /[਀-੿]/u);
    if (r.locale !== "en") assert.doesNotMatch([r.stem, ...r.options, ...steps].join(" "), /[A-Za-z]{2,}/u, `${r.canonicalItemId}/${r.locale}`);
  }
  // each item keeps the same correct option position and numbers across languages
  for (let i = 0; i < ROWS.length; i += 3) {
    const [en, hi, pa] = ROWS.slice(i, i + 3);
    assert.equal(en!.correctIndex, hi!.correctIndex);
    assert.equal(en!.correctIndex, pa!.correctIndex);
    const nums = (s: string) => (s.match(/\d+/gu) ?? []).join(",");
    assert.equal(nums(en!.stem), nums(hi!.stem));
    assert.equal(nums(en!.stem), nums(pa!.stem));
  }
});

test("Question Studio exposes TSD-QL-143 under CP-003 in all three languages", () => {
  assert.ok(tsd001BasicQlIds("TSD-CP-003").includes("TSD-QL-143"));
  for (const lang of ["en", "hi", "pa"] as const) assert.equal(tsd001BasicRowsFor("TSD-CP-003", lang, "TSD-QL-143").length, 16);
});
