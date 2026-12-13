import assert from "node:assert/strict";
import test from "node:test";
import {
  generateApprovedTrg001QuestionStudioQuestion as basic,
  TRG_001_QUESTION_STUDIO_PACKAGE,
} from "./TRG-001/question-studio-runtime";
import { generateApprovedTrg002V4Question as heights } from "./TRG-002/question-studio-v4-runtime";
import { TRG_002_PRODUCTION_96_IDS } from "./TRG-002/production-96-registry";
import { TRG_002_EXAMTREE_DIRECTIVE_PREFIX as prefix } from "./TRG-002/examtree-solution-directive";
import { trigMath } from "./trig-math";

const languages = ["en", "hi", "pa"] as const;
test("Math formatting keeps products of fractions separate and leaves inline maths intact", () => {
  const raw = "sin²θ + cos²θ = 1, 1/2 × √3/2, 30°, 1.5 m";
  const rendered = trigMath(raw);
  assert.equal(trigMath(rendered), rendered);
  assert.match(
    rendered,
    /\\frac\{1\}\{2\} *\\times *\\frac\{\\sqrt\{3\}\}\{2\}/,
  );
  assert.ok(rendered.includes("1.5 m"));
  assert.ok(rendered.includes("\\sin ^{2}\\theta"));
  assert.ok(trigMath("√(3² + 4²)").includes("\\sqrt{3^{2} + 4^{2}}"));
});

test("Given a sum of sine and cosine, show the actual square and the half-product step", () => {
  for (const lang of languages) {
    for (const [seed, sum, product] of [
      ["c", "7/5", "12/25"],
      ["d", "17/13", "60/169"],
    ] as const) {
      const q = basic("TRG-001-QL-109", seed, lang);
      assert.ok(q.stem.includes(trigMath(sum).slice(2, -2)), q.stem);
      assert.equal(q.answer, trigMath(product));
      assert.ok(
        q.explanation.includes(trigMath(product).slice(2, -2)),
        q.explanation,
      );
    }
  }
});

test("The pole height uses the same distance in the question, working and answer", () => {
  for (const lang of languages) {
    const q = heights("TRG-002-QL-018", "a", lang);
    assert.match(q.stem, /26 m.*12 m/);
    assert.ok(q.explanation.includes("26 − 12 = 14 m"));
    assert.equal(q.answer, "14 m");
  }
});

test("All ten checkpoints keep their keyed answers and after-attempt diagrams in three languages", () => {
  const seen = new Set<string>();
  for (const [generate, ids] of [
    [basic, TRG_001_QUESTION_STUDIO_PACKAGE.permanentQlIds],
    [heights, TRG_002_PRODUCTION_96_IDS],
  ] as const) {
    for (const id of ids) {
      let key: number | undefined;
      for (const lang of languages) {
        const q = generate(id, "trig-paper-check", lang);
        seen.add(q.cpId);
        const label = id + " " + lang;
        assert.equal(q.text, q.stem, label);
        assert.equal(q.options[q.correctIndex], q.answer, label);
        assert.equal(new Set(q.options).size, 4, label);
        if (key === undefined) key = q.correctIndex;
        assert.equal(q.correctIndex, key, label);
        assert.ok(!q.stem.includes(prefix), label);
        const [worked, directive] = q.explanation.split(prefix);
        assert.ok(worked?.trim(), label);
        assert.doesNotMatch(
          worked!,
          /Core rule:|Shortcut:|Common trap:|NaN|\[object Object\]/,
          label,
        );
        if (!id.startsWith("TRG-002")) continue;
        assert.ok(directive?.endsWith("]]"), label);
        const payload = JSON.parse(
          Buffer.from(directive.slice(0, -2), "base64url").toString("utf8"),
        );
        assert.equal(payload.qlId, id, label);
        assert.equal(payload.diagram.pedagogicTeachingCues.length, 3);
        if (lang !== "en")
          assert.match(
            payload.diagram.pedagogicTeachingCues[0].text,
            lang === "hi" ? /[\u0900-\u097f]/ : /[\u0a00-\u0a7f]/,
            label,
          );
        if (id.endsWith("037"))
          assert.ok(
            Math.abs(
              payload.diagram.pedagogicAngleOverlays[0].actualDegrees - 30,
            ) < 0.75,
          );
      }
    }
  }
  assert.equal(seen.size, 10);
});
