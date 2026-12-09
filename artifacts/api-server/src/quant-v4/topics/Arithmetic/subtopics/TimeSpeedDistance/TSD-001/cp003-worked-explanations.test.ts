import assert from "node:assert/strict";
import test from "node:test";
import { CP3_WORKED_SOLVE_MODES, cp3WorkedLines } from "./cp003-worked-explanations";
import { generateCp003EnglishFrozenRecords } from "./cp003/english-frozen";
import { generateCp003AllApprovedNativeFrozenRows } from "./cp003/localization/native-approved-freeze";

const ALLOWED = /\b(?:km\/h|km|[A-Za-z])\b/gu;

test("CP-003 worked explanations cover every frozen row of their solve modes in EN/HI/PA", () => {
  const rows = [
    ...(generateCp003EnglishFrozenRecords() as readonly any[]).map((r) => ({ mode: r.solveMode as string, input: r.input, lang: "en" as const, answer: String(r.answerText) })),
    ...(generateCp003AllApprovedNativeFrozenRows() as readonly any[]).map((r) => ({ mode: r.presentation.solveMode as string, input: r.source.input, lang: r.presentation.language as "hi" | "pa", answer: String(r.presentation.answerText) })),
  ].filter((r) => CP3_WORKED_SOLVE_MODES.includes(r.mode));
  assert.ok(rows.length >= 24);
  for (const r of rows) {
    const lines = cp3WorkedLines(r.mode, r.input, r.lang, r.answer);
    assert.ok(lines, `${r.lang}/${r.mode}: builder disagreed with the frozen answer`);
    assert.ok(lines.length >= 4, `${r.mode}: too short`);
    assert.equal(new Set(lines).size, lines.length, `${r.mode}: repeated line`);
    assert.ok(lines.at(-1)!.includes(r.answer), `${r.mode}: last line lacks the answer`);
    assert.ok(lines.some((l) => /\d\s*[÷×−+]\s*\d/u.test(l)), `${r.mode}: no arithmetic shown`);
    if (r.lang !== "en") assert.doesNotMatch(lines.join(" ").replace(ALLOWED, ""), /[A-Za-z]{2,}/u, `${r.lang}/${r.mode}: English word in prose`);
  }
});

test("a wrong frozen answer is refused, keeping the frozen text", () => {
  const row = (generateCp003EnglishFrozenRecords() as readonly any[]).find((r) => r.solveMode === "numberOfStopsFromOverallDelay");
  assert.equal(cp3WorkedLines(row.solveMode, row.input, "en", "999"), null);
});
