import assert from "node:assert/strict";
import test from "node:test";
import { studentMath } from "./student-math";
import { studentSteps } from "./student-steps";
import {
  generateTsdEngineBatch,
  replayTsd001Question,
} from "../../../../../question-studio/quant-time-speed-distance";

test("TeX handles mixed fractions, roots, clocks, units and existing math", () => {
  for (const [raw, expected] of [
    [
      "3 1/2 × 5/18 = 35/36",
      String.raw`\(3\,\frac{1}{2} \times \frac{5}{18} = \frac{35}{36}\)`,
    ],
    ["60/(u + 4)", String.raw`\(\frac{60}{u + 4}\)`],
    ["√(x²+256)/6", String.raw`\(\frac{\sqrt{x^2+256}}{6}\)`],
    [
      "08:14:25, 11:30 AM, 30 km/h, 5 m/s",
      "08:14:25, 11:30 AM, 30 km/h, 5 m/s",
    ],
  ] as const) {
    assert.equal(studentMath(raw), expected);
    assert.equal(studentMath(expected), expected);
  }
});

test("Unit conversions keep the exact factor and show the calculation in all languages", () => {
  for (const lang of ["en", "hi", "pa"] as const) {
    const lines = studentSteps(
      4,
      lang,
      [],
      { from: "MPS", to: "KMPH", value: 10 },
      "36 km/h",
    );
    assert.match(lines.at(-1)!, /10 .*frac\{18\}\{5\} = 36/);
  }
});

test("Both journey plans are worked and the deadline uses one inequality threshold", async () => {
  for (const id of [37, 142])
    for (const language of ["en", "hi", "pa"] as const) {
      const q = (await generateTsdEngineBatch({
        engineId: "quant-v4",
        packageId: id === 37 ? "TSD-001" : "TSD-002",
        questionLanguageId: id === 37 ? "TSD-QL-037" : "TSD-QL-142",
        language,
        count: 1,
        seed: "tsd-review-0",
      }))!.questions[0]!;
      const explanation = String(q.explanation);
      if (id === 37) {
        assert.match(explanation, /A — .*div/);
        assert.match(explanation, /B — .*div/);
      } else {
        assert.doesNotMatch(explanation, /[✓✗]/);
        assert.match(explanation, /180 .*div 24 = 7.5/);
      }
    }
});

test("Saved English solutions still replay, edited ones fail parity", async () => {
  const item = (await generateTsdEngineBatch({
    engineId: "quant-v4",
    packageId: "TSD-001",
    questionLanguageId: "TSD-QL-001",
    language: "en",
    count: 1,
    seed: "tsd-review-0",
  }))!.questions[0]!;
  const explanation =
    "72 km/h × 5/18 = 20 m/s\n\nDistance = Speed × Time = 20 × 45 = 900 m";
  assert.equal(
    replayTsd001Question({ ...item, explanation }, "en").explanation,
    explanation,
  );
  assert.throws(() =>
    replayTsd001Question(
      { ...item, explanation: explanation + " changed" },
      "en",
    ),
  );
});
