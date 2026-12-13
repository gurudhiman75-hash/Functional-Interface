import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../question-studio/engines/reasoning-v1-adapter";
import { DIR_002_QL_IDS } from "./runtime";

const COMPASS = ["NORTH", "NORTH_EAST", "EAST", "SOUTH_EAST", "SOUTH", "SOUTH_WEST", "WEST", "NORTH_WEST"];
const EN: Record<string, string> = {
  NORTH: "North", NORTH_EAST: "North-East", EAST: "East", SOUTH_EAST: "South-East",
  SOUTH: "South", SOUTH_WEST: "South-West", WEST: "West", NORTH_WEST: "North-West",
};
const deg = (d: string) => { const i = COMPASS.indexOf(d); assert.ok(i >= 0, `bad direction ${d}`); return i * 45; };
const at = (a: number) => { const n = ((a % 360) + 360) % 360; assert.equal(n % 45, 0, `${a} is not a compass angle`); return COMPASS[n / 45]!; };
const hand = (which: string, time: { hour: number; minute: number }) =>
  which === "MINUTE" ? time.minute * 6 : (time.hour % 12) * 30 + time.minute / 2;

/** Solve each question again from its numbers only. */
function solve(ql: string, sp: any): string {
  if (ql === "DIR-QL-045") {
    const [[a1, b1], [a2, b2]] = sp.clues;
    const rotation = deg(b1) - deg(a1);
    assert.equal(at(deg(a2) + rotation), b2, "both clues describe the same turn");
    // A turn of the compass is fixed by one pair, so the answer is unique.
    return sp.inverse ? at(deg(sp.target) - rotation) : at(deg(sp.target) + rotation);
  }
  if (ql === "DIR-QL-046") {
    const twelve = at(deg(sp.reference.direction) - hand(sp.reference.hand, sp.reference.time));
    assert.equal(twelve, sp.twelveFaces);
    return at(deg(twelve) + hand(sp.hand, sp.time));
  }
  const facing = at(deg(sp.start) + sp.turnsClockwise.reduce((x: number, y: number) => x + y, 0));
  assert.equal(facing, sp.finalFacing);
  return at(deg(facing) + ({ LEFT: -90, RIGHT: 90, BEHIND: 180 } as Record<string, number>)[sp.side]!);
}

let checks = 0;
const byLang: Record<string, any[]> = {};
for (const lang of ["en", "hi", "pa"] as const) {
  for (const ql of DIR_002_QL_IDS) {
    const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "DIR-002", patternId: ql, count: 50, language: lang, seed: "dir002-test" } as any);
    assert.equal(r.questions.length, 50);
    for (const q of r.questions) {
      checks += 1;
      (byLang[lang] ??= []).push(q);
      assert.equal(q.qlId, ql);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4, "unique options");
      const sp = q.structuredPrompt;
      const answer = solve(ql, sp);
      assert.equal(sp.answer, answer, `${ql} answer recomputed`);
      assert.equal(sp.options[q.correctIndex], answer);
      if (lang === "en") assert.equal(q.options[q.correctIndex], EN[answer]);
      assert.equal(new Set(sp.options).size, 4);

      const steps: string[] = q.explanationSteps;
      assert.ok(steps.length >= 3, "step-by-step explanation");
      assert.ok(steps[steps.length - 1]!.includes(q.options[q.correctIndex]), "last step names the answer");
      assert.ok(!/undefined|NaN|\\frac|\$/.test(q.stem + q.explanation), "no broken values or LaTeX");
      if (ql === "DIR-QL-046") {
        for (const time of q.stem.match(/\d+:\d+/g) ?? []) {
          const [h, m] = time.split(":").map(Number);
          assert.ok(h >= 1 && h <= 12 && [15, 30, 45].includes(m!), `clock time ${time}`);
        }
      }
      if (ql === "DIR-QL-047") {
        const turns: number[] = sp.turnsClockwise;
        assert.ok(turns.every((x, i) => i === 0 || ((x + turns[i - 1]!) % 360 + 360) % 360 !== 0), "no turn undoes the previous one");
      }
      if (lang !== "en") assert.doesNotMatch(q.stem + "\n" + q.explanation, /[A-Za-z]{2,}/, "no English words");
    }
  }
}

// Same seed, same instance in every language.
for (let i = 0; i < byLang.en!.length; i += 1) {
  for (const lang of ["hi", "pa"]) {
    assert.deepEqual(byLang[lang]![i].structuredPrompt, byLang.en![i].structuredPrompt, `parity ${lang} #${i}`);
    assert.equal(byLang[lang]![i].correctIndex, byLang.en![i].correctIndex);
  }
}

// Every difficulty appears and the filter works.
for (const difficulty of ["Easy", "Medium", "Hard"]) {
  const r: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "DIR-002", count: 9, difficulty, language: "en", seed: "d" } as any);
  assert.ok(r.questions.every((q: any) => q.difficulty === difficulty));
}

// Routing: a DIR-002 selector without a package goes to DIR-002; DIR-001 still owns its own selectors and the topic.
const viaCp: any = await reasoningV1QuestionStudioAdapter.generate({ cpId: "DIR-CP-010", count: 3, language: "en" } as any);
assert.ok(viaCp.questions.every((q: any) => q.qlId === "DIR-QL-046"));
const viaQl: any = await reasoningV1QuestionStudioAdapter.generate({ patternId: "DIR-QL-045", count: 2, language: "hi" } as any);
assert.ok(viaQl.questions.every((q: any) => q.packageId === "DIR-002"));
const old: any = await reasoningV1QuestionStudioAdapter.generate({ packageId: "DIR-001", count: 3, language: "en" } as any);
assert.ok(old.questions.every((q: any) => !/DIR-QL-04[5-7]/.test(String(q.qlId ?? q.patternId))));
const pkg: any = reasoningV1QuestionStudioAdapter.listPackages().find((p: any) => p.packageId === "DIR-002");
assert.ok(pkg, "DIR-002 listed");
assert.deepEqual(pkg.cpIds, ["DIR-CP-009", "DIR-CP-010", "DIR-CP-011"]);
assert.equal(pkg.metadata.cpTitles["DIR-CP-010"], "Clock hands as a compass");
console.log("DIR-002 ok", checks);
