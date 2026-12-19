import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalize,
  validate,
  makeItem,
  promotion,
  type DataRow,
} from "./question-upload";
const paths = [
  {
    subject: "s",
    chapter: "c",
    topic: "t",
    subjectName: "Static GK",
    chapterName: "Indian Geography",
    topicName: "Rivers",
  },
  {
    subject: "q",
    chapter: "",
    topic: "pct",
    subjectName: "Quant",
    chapterName: "",
    topicName: "Percentage",
  },
];
const sample = {
  question: "25% of 240?",
  a: "40",
  b: "50",
  c: "60",
  d: "80",
  answer: "c",
  explanation: "240 / 4 = 60",
};
const item = (fields: Partial<DataRow> = {}, no = 2) =>
  makeItem(
    normalize({ ...sample, ...fields }, paths, {
      subject: "q",
      topic: "Percentage",
      language: "English",
    }),
    no,
  );
for (const langs of [
  ["en"],
  ["hi"],
  ["pa"],
  ["hi", "pa"],
  ["en", "hi"],
  ["pa", "en"],
  ["pa", "hi", "en"],
]) {
  test("Independent upload " + langs.join("/"), () => {
    const rows = langs.map((language, i) =>
      item({ language, ref: "Q1" }, 2 + i),
    );
    const ready = validate(rows, paths, new Map());
    assert.equal(ready.length, 1);
    const { model, translations, base } = promotion(ready[0]);
    assert.equal(base.language, langs.includes("en") ? "en" : langs[0]);
    assert.equal(model.correctIndex, 2);
    assert.equal(model.canonicalAnswer, "60");
    assert.equal(model.sourceType, "IMPORTED");
    assert.equal(base.difficulty, "Medium");
    assert.deepEqual(
      translations.map((t) => t.lang),
      langs,
    );
    assert.equal(new Set(rows.map((r) => r.groupId)).size, 1);
  });
}
test("only the group with conflicting keys or repeated language is blocked", () => {
  for (const fields of [{ language: "hi", answer: "A" }, { language: "en" }]) {
    const rows = [
      item({ ref: "x" }),
      item({ ...fields, ref: "x", question: "Other" }, 3),
      item({ question: "Independent" }, 4),
    ];
    assert.equal(validate(rows, paths, new Map()).length, 1);
    assert.deepEqual(
      rows.map((r) => r.status),
      ["invalid", "invalid", "ready"],
    );
  }
});
test("missing or malformed fields stay editable without blocking valid rows", () => {
  for (const fields of [
    { answer: "E" },
    { explanation: "" },
    { question: "" },
    { a: "60" },
    { b: "" },
    { language: "de" },
    { topic: "Rivers" },
    { questionImage: "javascript:bad" },
    { difficulty: "unknown" },
  ]) {
    const bad = item(fields);
    assert.equal(validate([bad, item({}, 3)], paths, new Map()).length, 1);
    assert.equal(bad.status, "invalid");
    bad.data = item().data;
    assert.equal(validate([bad], paths, new Map()).length, 1);
  }
});
test("taxonomy resolves real section and topic names", () => {
  const r = item({
    subject: "Static GK",
    chapter: "Indian Geography",
    topic: "Rivers",
  });
  assert.equal(validate([r], paths, new Map()).length, 1);
  assert.equal(r.data.chapter, "c");
  assert.equal(r.data.topic, "t");
});
test("duplicates rechecked against the bank, with explicit override", () => {
  const a = item(),
    b = item({ question: " 25%  OF 240? " }, 3);
  assert.equal(validate([a, b], paths, new Map()).length, 1);
  assert.equal(b.duplicate, "Row 2");
  assert.equal(a.fingerprint, b.fingerprint);
  const bank = new Map([["25% of 240?", "IMP-123"]]);
  assert.equal(validate([b], paths, bank).length, 0);
  b.review = b.duplicate;
  assert.equal(validate([b], paths, bank).length, 1);
  bank.set("25% of 240?", "IMP-456");
  assert.equal(validate([b], paths, bank).length, 0);
});
test("approved and deleted rows cannot be promoted again", () => {
  const a = item(),
    b = item();
  a.status = "approved";
  b.status = "deleted";
  assert.equal(validate([a, b], paths, new Map()).length, 0);
});
test("full batch validates without an exam or generation run", () => {
  const rows = Array.from({ length: 2000 }, (_, i) =>
    item({ question: "Question " + i }, i + 2),
  );
  assert.equal(validate(rows, paths, new Map()).length, 2000);
});
