import assert from "node:assert/strict";
import test from "node:test";
import { runPrt001PilotPipeline } from "./foundation/pipeline";
import { PRT_001_PERSON_NAMES, prt001PersonName } from "./foundation/localized-names-v1";
import { drawPartners } from "./foundation/partner-draw";
import { runPrtCp008Pipeline } from "./exam-gap/prt-cp008-exam-gap-v1";
import { businesses } from "./foundation/business-context";

test("each partner has distinct names in all languages and Studio rotates pairs", () => {
  for (const language of ["en", "hi", "pa"] as const) {
    assert.equal(new Set(PRT_001_PERSON_NAMES.map(n => prt001PersonName(n, language))).size, 100);
  }
  assert.equal(businesses.length, 24);
  for (const profile of [false, true]) {
    const pairs = new Set<string>();
    const people = new Set<string>();
    for (let i = 0; i < 100; i++) {
      const cp = "PRT-CP-00" + (i % 8 + 1);
      const band = ["Easy", "Medium", "Hard"][Math.floor(i / 8) % 3];
      const seed = profile ? `batch:${cp}:${band}:${cp}:${Math.floor(i / 24)}:prt2` : `batch:${cp}:${i}:prt2`;
      const pair = drawPartners({ seed, questionLanguageId: "PRT-QL-009" }, []).slice(0, 2);
      pairs.add(pair.sort().join("/"));
      pair.forEach(n => people.add(n));
    }
    assert.equal(pairs.size, 100);
    assert.equal(people.size, 100);
  }
});

test("the same draw keeps its mathematical answer and choices across editions", () => {
  for (let id = 1; id <= 124; id++) {
    const questionLanguageId = "PRT-QL-" + String(id).padStart(3, "0");
    const run = id <= 112 ? runPrt001PilotPipeline : runPrtCp008Pipeline;
    for (const language of ["en", "hi", "pa"] as const) {
      const input = { questionLanguageId, language, seed: "paper:0" };
      const old = run({ ...input, legacy: true });
      const current = run(input);
      assert.ok(current.validation.valid, questionLanguageId);
      assert.deepEqual(current.options, old.options, questionLanguageId);
      assert.equal(current.correctIndex, old.correctIndex);
      assert.equal(current.answer, old.answer);
      assert.notDeepEqual(current.explanation.lines, old.explanation.lines);
      assert.doesNotMatch(current.explanation.lines.join(" "), /price one part|Capital × months for each partner|First find the profit ratio/);
      if (id === 9 && language === "en") {
        assert.match(old.explanation.lines[0]!, /First find the profit ratio/);
        assert.match(current.explanation.lines.join("\n"), /× 8 = 2,88,000\n\w+: ₹24,000 × 12/);
      }
    }
  }
});
