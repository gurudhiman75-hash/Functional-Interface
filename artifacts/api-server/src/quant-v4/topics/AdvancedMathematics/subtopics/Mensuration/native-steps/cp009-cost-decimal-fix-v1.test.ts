import assert from "node:assert/strict";
import test from "node:test";
import { generateMensurationDeliveredQuestionV3 } from "../mensuration-question-studio-delivery-v3";

const FACTOR: Record<string, number> = { "MEN-002-QL-111": 4, "MEN-002-QL-112": 2 };
const money = (v: number) => `₹${v.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

test("CP-009 QL-111/112 with π = 3.14 show the true rupee amount in en/hi/pa", () => {
  let checked = 0;
  for (const id of Object.keys(FACTOR)) {
    for (let s = 1; s <= 60; s++) {
      const en: any = generateMensurationDeliveredQuestionV3({ patternId: id, seed: `${id}:${s}`, language: "en" });
      if (!/3\.14/.test(en.stem)) continue;
      const r = Number(/radius (?:of )?(?:\$)?(\d+)/.exec(en.stem)![1]);
      const rate = Number(/₹(\d+)/.exec(en.stem)![1]);
      const expected = money(Math.round(FACTOR[id]! * 3.14 * r * r * rate * 100) / 100);
      for (const language of ["en", "hi", "pa"] as const) {
        const q: any = generateMensurationDeliveredQuestionV3({ patternId: id, seed: `${id}:${s}`, language });
        assert.equal(q.answer, expected, `${id} ${s} ${language}`);
        assert.equal(q.options[q.correctIndex], expected);
        assert.equal(new Set(q.options).size, 4);
        assert.ok(q.options.every((o: string) => /^₹\d{1,3}(,\d{2})*(,\d{3})?(\.\d{2})?$/.test(o)), q.options.join(" "));
        assert.ok(q.explanation.steps.some((x: string) => x.includes(expected)), `${id} ${s} ${language} steps show ${expected}`);
        assert.ok(/^(Given|दिया है|ਦਿੱਤਾ ਹੈ)/.test(q.explanation.steps[0]), "native steps adopted");
      }
      checked++;
    }
  }
  assert.ok(checked >= 10, `only ${checked} π=3.14 samples`);
});
