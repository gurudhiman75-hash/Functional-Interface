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

test("Paper variants keep their answers and review state in every language", () => {
  for (const [number, seed, expected] of [
    [78, "pattern2", "tan²θ = 1 − sec²θ"],
    [86, "pattern3", "3/4"],
    [86, "pattern7", "1/4"],
    [120, "pattern0", "15°"],
    [120, "pattern4", "7.5°"],
    [103, "pattern3", "cosec θ"],
    [112, "pattern1", "91/125"],
    [118, "pattern3", "75°"],
    [118, "pattern7", "60°"],
    [138, "pattern1", "3/5"],
    [138, "pattern5", "5/13"],
    [139, "pattern2", "1"],
    [139, "pattern6", "1/2"],
  ] as const) {
    const items = languages.map((lang) =>
      basic(`TRG-001-QL-${String(number).padStart(3, "0")}`, seed, lang),
    );
    for (const q of items) {
      assert.equal(q.answer, trigMath(expected));
      assert.equal(q.humanReviewStatus, "PENDING");
      assert.equal(q.correctIndex, items[0]!.correctIndex);
      assert.equal(new Set(q.options).size, 4);
      assert.deepEqual(q.options, items[0]!.options);
      assert.equal(q.options[q.correctIndex], q.answer);
      assert.ok(q.generationMetadata.examForm);
    }
  }
  const items = languages.map((lang) =>
    heights("TRG-002-QL-066", "pattern2", lang),
  );
  const elapsed = Number(items[0]!.stem.match(/(\d+) seconds/)?.[1]);
  // Travel time is proportional to cot(angle) at a fixed height and speed.
  const ratio = Math.tan(Math.PI / 3) / Math.tan(Math.PI / 6);
  for (const q of items) {
    assert.equal(q.generationMetadata.examForm, "remaining-time");
    assert.ok(Math.abs(Number(q.answer) - elapsed / (ratio - 1)) < 1e-8);
    assert.ok(q.answerModel.solutionDiagram);
    assert.deepEqual(q.options, items[0]!.options);
    assert.equal(q.questionBankStatus, "LOCKED");
  }
});

test("Varying a reduction angle and a product prompt preserves the actual expression", () => {
  for (const lang of languages) {
    for (const seed of ["a", "b", "c", "d", "e"]) {
      const q = basic("TRG-001-QL-066", seed, lang);
      const angle = Number(q.stem.match(/\d+/)?.[0]);
      assert.ok(angle === 300 || angle === 330, q.stem);
      assert.equal(q.answer, trigMath(angle === 300 ? "-√3/2" : "-1/2"));
      const product = basic("TRG-001-QL-036", seed, lang);
      assert.doesNotMatch(product.stem, /the product/);
      assert.equal(product.answer, "1");
    }
  }
});
