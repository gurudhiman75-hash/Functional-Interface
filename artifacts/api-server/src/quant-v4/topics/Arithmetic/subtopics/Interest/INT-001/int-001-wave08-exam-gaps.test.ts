import test from "node:test";
import assert from "node:assert/strict";
import {
  INT_001_WAVE08_QL_IDS, generateInt001Wave08FrozenQuestion, verifyInt001Wave08,
} from "./int-001-wave08-exam-gaps-v1";
import {
  generateInt001ChapterAdminQuestionStudioBatch, generateInt001ExistingLocalizedQuestion, ownerOfInt001PermanentQl,
} from "./int-001-chapter-question-studio-admin-adapter-v1";

const LANGS = ["en", "hi", "pa"] as const;
const outsideMath = (text: string) => text.replace(/\$[^$]*\$/gu, " ");

test("every new question's answer survives an independent check (300 seeds each)", () => {
  for (const ql of INT_001_WAVE08_QL_IDS) for (let i = 0; i < 300; i += 1) verifyInt001Wave08(ql, `check:${i}`);
});

test("four unique options, in all three languages, with the same correct position", () => {
  for (const ql of INT_001_WAVE08_QL_IDS) for (let i = 0; i < 60; i += 1) {
    const built = LANGS.map((language) => generateInt001Wave08FrozenQuestion(ql, `opts:${i}`, language));
    for (const q of built) {
      assert.equal(new Set(q.options).size, 4, `${ql}/${q.language}: options not unique`);
      assert.equal(q.correctIndex, built[0]!.correctIndex);
      assert.ok(q.explanation.steps.length >= 3);
    }
  }
});

test("the correct option is spread over all four positions", () => {
  for (const ql of INT_001_WAVE08_QL_IDS) {
    const counts = [0, 0, 0, 0];
    for (let i = 0; i < 400; i += 1) counts[generateInt001Wave08FrozenQuestion(ql, `pos:${i}`, "en").correctIndex]! += 1;
    assert.ok(counts.every((c) => c >= 60), `${ql}: ${counts.join(",")}`);
  }
});

test("Hindi and Punjabi text has no stray English words outside the maths", () => {
  const english = /[A-Za-z]{2,}/u;
  for (const ql of INT_001_WAVE08_QL_IDS) for (const language of ["hi", "pa"] as const) for (let i = 0; i < 40; i += 1) {
    const q = generateInt001Wave08FrozenQuestion(ql, `lang:${i}`, language);
    const text = outsideMath([q.stem, ...q.options, ...q.explanation.steps].join("\n"));
    assert.equal(english.test(text), false, `${ql}/${language}: ${english.exec(text)?.[0]}`);
  }
});

test("maths is well formed: balanced dollars, no bare fractions or powers outside LaTeX", () => {
  for (const ql of INT_001_WAVE08_QL_IDS) for (const language of LANGS) for (let i = 0; i < 40; i += 1) {
    const q = generateInt001Wave08FrozenQuestion(ql, `tex:${i}`, language);
    for (const line of q.explanation.steps) {
      assert.equal((line.match(/\$/gu) ?? []).length % 2, 0, `${ql}/${language}: ${line}`);
      const plain = outsideMath(line);
      assert.equal(/\\[a-z]+|\^|\d\/\d|undefined|NaN/u.test(plain), false, `${ql}/${language}: ${line}`);
    }
  }
});

test("new questions are owned, generated through the chapter adapter and replay exactly from the saved seed", async () => {
  assert.equal(ownerOfInt001PermanentQl("INT-QL-141"), "INT-CP-001");
  assert.equal(ownerOfInt001PermanentQl("INT-QL-143"), "INT-CP-006");
  assert.equal(ownerOfInt001PermanentQl("INT-QL-144"), "INT-CP-003");
  for (const ql of INT_001_WAVE08_QL_IDS) for (const language of LANGS) for (let i = 0; i < 6; i += 1) {
    const batch = await generateInt001ChapterAdminQuestionStudioBatch({ qlId: ql, language, seed: `replay:${ql}:${i}`, count: 1 });
    const saved = batch.questions[0]!;
    assert.equal(saved.qlId, ql);
    const replay = await generateInt001ExistingLocalizedQuestion(ql, saved.seed, language);
    assert.deepEqual([replay.stem, replay.options, replay.correctIndex], [saved.stem, saved.options, saved.correctIndex]);
  }
});

test("explanations are plain: no jargon and each ends by stating the answer", async () => {
  const jargon = /\bfactor\b|calculated value|recurrence|q\^|\\cdots|गुणक|ਗੁਣਕ/u;
  for (const ql of INT_001_WAVE08_QL_IDS) for (const language of LANGS) for (let i = 0; i < 4; i += 1) {
    const q = await generateInt001ExistingLocalizedQuestion(ql, `plain:${ql}:${i}`, language);
    const text = q.explanationLines.join("\n");
    assert.equal(jargon.test(text), false, `${ql}/${language}`);
    assert.ok(q.explanationLines[q.explanationLines.length - 1]!.includes(q.answer), `${ql}/${language}: answer not stated last`);
  }
});
