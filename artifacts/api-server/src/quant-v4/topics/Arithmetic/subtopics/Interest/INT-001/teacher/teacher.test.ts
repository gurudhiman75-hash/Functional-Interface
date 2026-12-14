import assert from "node:assert/strict";
import test from "node:test";
import {
  generateInt001ChapterAdminQuestionStudioBatch as batch,
  generateInt001ExistingLocalizedQuestion as replay,
  INT_001_CHAPTER_ADMIN_QUESTION_STUDIO_PACKAGE as pkg,
} from "../int-001-chapter-question-studio-admin-adapter-v1";
import { prefix, renderInterest } from "./index";
const languages = ["en", "hi", "pa"] as const;
const numbers = (s: string) => s.match(/\d+(?:,\d{2,3})*(?:\.\d+)?/g) ?? [];
test("all 145 new Interest templates replay the same facts, options and calculations in each language", async () => {
  assert.equal(pkg.permanentQlIds.length, 145);
  for (const qlId of pkg.permanentQlIds)
    for (const seed of [
      "native-a",
      "native-b",
      "native-c",
      "native-d",
      "int-audit",
    ]) {
      const [en] = (await batch({ qlId, language: "en", count: 1, seed }))
        .questions;
      assert.ok(en && en.seed.startsWith(prefix));
      for (const language of languages) {
        const q = await replay(qlId, en.seed, language);
        assert.deepEqual(
          q,
          (await batch({ qlId, language, count: 1, seed })).questions[0],
        );
        assert.equal(q.correctIndex, en.correctIndex);
        assert.equal(q.options[q.correctIndex], q.answer);
        assert.equal(new Set(q.options).size, 4);
        assert.equal(q.options.length, 4);
        assert.deepEqual(q.options.map(numbers), en.options.map(numbers), qlId);
        assert.deepEqual(
          numbers(q.stem).sort(),
          numbers(en.stem).sort(),
          qlId + " " + language,
        );
        assert.deepEqual(
          numbers(q.explanationLines.join(" ")).sort(),
          numbers(en.explanationLines.join(" ")).sort(),
          qlId + " " + language,
        );
        assert.ok(q.explanationLines.length >= 3, qlId);
        assert.doesNotMatch(
          [q.stem, ...q.explanationLines, ...q.options].join(" "),
          /NaN|Infinity|undefined|\d\.\d{8}|\|/u,
          qlId,
        );
        if (language !== "en") {
          const script =
            language === "hi" ? /[\u0900-\u097F]/u : /[\u0A00-\u0A7F]/u;
          assert.match(q.stem, script);
          assert.match(q.explanationLines[0]!, script);
        }
        assert.equal(
          q.testEligible || q.publiclyPublishable || q.questionBankWritable,
          false,
        );
      }
    }
});
test("frequency and split-deposit regressions use the numbers actually shown", () => {
  for (let n = 0; n < 150; n++) {
    const seed = prefix + n;
    const q = renderInterest("INT-QL-067", seed, "en");
    const [p, r, m] = numbers(q.stem).map((v) => Number(v.replaceAll(",", "")));
    const expected = p! * (1 + r! / 200) ** (m! / 6);
    assert.ok(
      Math.abs(expected - Number(q.answer.replace(/[₹,]/g, ""))) < 0.0001,
    );
    const a = renderInterest("INT-QL-034", seed, "en");
    const [sum, first, other, years, total] = numbers(a.stem).map((v) =>
      Number(v.replaceAll(",", "")),
    );
    const [x, y] = a.answer.split(":").map(Number);
    assert.equal(
      sum! * (x! * first! + y! * other!) * years!,
      total! * 100 * (x! + y!),
    );
  }
});
test("a persisted unversioned item still reproduces its original English source", async () => {
  const q = await replay(
    "INT-QL-067",
    "native-a:INT-QL-067:0:0:INT-QL-067",
    "en",
  );
  assert.equal(q.answer, "₹9,261");
  assert.match(q.stem, /₹8,000/);
});

test("the split deposit solution shows the extra interest and the full rate difference", () => {
  const item = renderInterest(
    "INT-QL-034",
    prefix + "native-a:INT-QL-034:0",
    "en",
  );
  assert.equal(item.answer, "2:3");
  const solution = item.explanationLines.join("\n");
  assert.ok(solution.includes("₹14,880 − ₹12,000 = ₹2,880"));
  assert.ok(solution.includes("14% − 10% = 4%"));
  assert.ok(solution.includes("₹30,000 − ₹18,000 = ₹12,000"));
});

test("a population growing at 10% increases in both years", () => {
  for (const language of languages)
    for (let i = 0; i < 30; i++) {
      const item = renderInterest("INT-QL-093", prefix + i, language);
      const base = Number(numbers(item.stem)[0]);
      const first = (base * 11) / 10,
        second = (first * 11) / 10;
      const text = item.explanationLines.join("\n").replace(/ +/g, " ");
      assert.ok(text.includes(base + " \\times 1.1 = " + first + " <"));
      assert.ok(text.includes(first + " \\times 1.1 = " + second + " >"));
    }
});
