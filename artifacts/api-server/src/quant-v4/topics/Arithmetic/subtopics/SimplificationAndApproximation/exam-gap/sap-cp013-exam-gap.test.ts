/**
 * SAP-CP-013 exam-gap checkpoint proof.
 *
 * - every QL builds for many seeds, with 4 distinct options and the key in place
 * - the answer is re-derived independently from the English stem
 * - hi/pa stems and steps carry no English (only the audit's allowed tokens)
 * - the 211 original QLs retain their checkpoint ownership
 * - English → hi/pa localisation replays the same numbers
 */
import assert from "node:assert/strict";

import {
  SAP_CP013_ID,
  SAP_CP013_QLS,
  buildSapCp013Content,
  replaySapCp013Content,
} from "./sap-cp013-exam-gap-v1";
import {
  SAP_QUESTION_STUDIO_CP_IDS,
  SAP_QUESTION_STUDIO_QLS,
  SAP_SELECTABLE_CP_IDS,
  getSapQuestionStudioQlIds,
  inferSapQuestionStudioCpFromQl,
  replaySapQuestionStudioSource,
  runSapQuestionStudioPipeline,
} from "../question-studio-adapter";
import { localizeSapQuestionPackage } from "../localization/runtime";
import { parseRationalText } from "../native/sap-exact-stepper-v1";

const SEEDS = Number(process.env.SAP_CP013_SEEDS ?? 150);
const failures: string[] = [];
const ALLOWED_LATIN = new Set(["A", "B", "C", "D", "E", "I", "II", "III", "IV", "x", "y", "m", "n", "k", "p", "q"]);

const num = (t: string) => {
  const v = parseRationalText(t);
  return v ? Number(v.numerator) / Number(v.denominator) : NaN;
};

/** float evaluation of an English stem expression (test-only, independent of the builders) */
function evalExpr(expr: string): number {
  const js = expr
    .replace(/(\d+) (\d+)\/(\d+)/gu, "($1+$2/$3)")
    .replace(/√(\d+(?:\.\d+)?)/gu, "Math.sqrt($1)")
    .replace(/(\d+(?:\.\d+)?)% of/gu, "($1/100)*")
    .replace(/\bof\b/gu, "*")
    .replace(/²/gu, "**2")
    .replace(/³/gu, "**3")
    .replace(/×/gu, "*")
    .replace(/÷/gu, "/")
    .replace(/−/gu, "-")
    .replace(/\[/gu, "(")
    .replace(/\]/gu, ")");
  if (!/^[\d\s.+\-*/()Mathsqr]+$/u.test(js)) throw new Error(`unexpected token in ${expr}`);
  return Function(`"use strict"; return (${js});`)() as number;
}

function independentCheck(qlId: string, stem: string, options: string[], correctIndex: number, answer: string): string | undefined {
  const n = Number(qlId.slice(-3));
  const a = num(answer);
  const close = (x: number, y: number) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
  if (n === 212) {
    const radicand = num(/√(\d+(?:\.\d+)?)/u.exec(stem)![1]!);
    return close(a * a, radicand) ? undefined : "root does not square back";
  }
  if (n === 217) {
    const m = /√\((\d+) ([+−])/u.exec(stem)!;
    const k = Number(m[1]);
    let y = 1;
    for (let i = 0; i < 200; i += 1) y = Math.sqrt(m[2] === "+" ? k + y : k - y);
    return close(y, a) ? undefined : `nested root converges to ${y}`;
  }
  if (n === 220) {
    const largest = /largest/u.test(stem);
    const values = options.map(num);
    const target = largest ? Math.max(...values) : Math.min(...values);
    return values[correctIndex] === target ? undefined : "key is not the extreme fraction";
  }
  const expr = n >= 221 && n <= 224
    ? /\n(.+) = \?$/u.exec(stem)![1]!
    : (/^(?:Find the value of |Simplify: )(.+?)\.?$/u.exec(stem)?.[1] ?? "");
  const value = evalExpr(expr);
  if (n >= 221 && n <= 224) {
    const dist = options.map((o) => Math.abs(num(o) - value));
    const best = dist.indexOf(Math.min(...dist));
    return best === correctIndex ? undefined : `nearest option to ${value} is ${options[best]}`;
  }
  return close(value, a) ? undefined : `stem evaluates to ${value}, key ${answer}`;
}

function latinTokens(text: string) {
  return [...text.matchAll(/[A-Za-z]+/gu)].map((m) => m[0]).filter((t) => !ALLOWED_LATIN.has(t));
}

let built = 0;
const difficulties = new Set<string>();
for (const entry of SAP_CP013_QLS) {
  difficulties.add(entry.difficulty);
  for (let s = 1; s <= SEEDS; s += 1) {
    const tag = `${entry.qlId}#${s}`;
    let c;
    try {
      c = buildSapCp013Content(entry.qlId, s * 1009);
    } catch (error) {
      failures.push(`${tag}: ${(error as Error).message}`);
      continue;
    }
    built += 1;
    if (c.options.length !== 4 || new Set(c.options).size !== 4) failures.push(`${tag}: options not 4 distinct ${JSON.stringify(c.options)}`);
    if (c.options[c.correctIndex] !== c.answer) failures.push(`${tag}: key not at correctIndex`);
    const values = c.options.map(num);
    if (values.some((v) => !Number.isFinite(v) || v <= 0)) failures.push(`${tag}: option not a positive number ${JSON.stringify(c.options)}`);
    if (new Set(values).size !== 4) failures.push(`${tag}: two options have the same value`);
    const problem = independentCheck(entry.qlId, c.stem.en, c.options, c.correctIndex, c.answer);
    if (problem) failures.push(`${tag}: ${problem} | ${c.stem.en}`);
    for (const lang of ["en", "hi", "pa"] as const) {
      const lines = c.lines[lang];
      if (lines.length < 3) failures.push(`${tag} ${lang}: too few steps`);
      if (!lines[lines.length - 1]!.includes(c.answer)) failures.push(`${tag} ${lang}: last line lacks the answer`);
      if (new Set(lines).size !== lines.length) failures.push(`${tag} ${lang}: repeated line`);
      if (lang !== "en") {
        const bad = [...latinTokens(c.stem[lang]), ...lines.flatMap(latinTokens)];
        if (bad.length) failures.push(`${tag} ${lang}: English tokens ${[...new Set(bad)].join(",")}`);
        if (!lines.every((l) => /[।?]$/u.test(l.trim()))) failures.push(`${tag} ${lang}: line without "।"`);
      }
    }
    const again = replaySapCp013Content(entry.qlId, c.sourceSeed);
    if (JSON.stringify(again) !== JSON.stringify(c)) failures.push(`${tag}: replay differs`);
  }
}
assert.deepEqual([...difficulties].sort(), ["Easy", "Hard", "Medium"]);

// the frozen chapter is untouched
assert.equal(SAP_QUESTION_STUDIO_QLS.length, 211);
assert.equal(SAP_QUESTION_STUDIO_CP_IDS.length, 12);
assert.ok(!(SAP_QUESTION_STUDIO_CP_IDS as readonly string[]).includes(SAP_CP013_ID));
assert.deepEqual([...SAP_SELECTABLE_CP_IDS], [...SAP_QUESTION_STUDIO_CP_IDS, SAP_CP013_ID]);
assert.deepEqual(getSapQuestionStudioQlIds(SAP_CP013_ID), SAP_CP013_QLS.map((e) => e.qlId));
assert.equal(inferSapQuestionStudioCpFromQl("SAP-QL-215"), SAP_CP013_ID);
assert.equal(inferSapQuestionStudioCpFromQl("SAP-QL-015"), "SAP-CP-001");
assert.throws(() => runSapQuestionStudioPipeline("SAP-CP-012", { questionLanguageId: "SAP-QL-215", seed: "x" }), /owned by SAP-CP-013/u);
assert.throws(() => runSapQuestionStudioPipeline(SAP_CP013_ID, { questionLanguageId: "SAP-QL-015", seed: "x" }), /owned by SAP-CP-001/u);

// pipeline: checkpoint, difficulty and explicit QL requests, then hi/pa
const seen = new Set<string>();
for (let i = 0; i < 120; i += 1) {
  const difficulty = (["Easy", "Medium", "Hard", undefined] as const)[i % 4];
  const en: any = runSapQuestionStudioPipeline(SAP_CP013_ID, { seed: `cp013:${i}`, difficulty });
  seen.add(en.questionLanguageId);
  assert.equal(en.canonicalProblemId, SAP_CP013_ID);
  if (difficulty) assert.equal(en.difficultyBand, difficulty);
  assert.equal(en.traceability.explicitRequestOnly, false);
  const replay: any = replaySapQuestionStudioSource(SAP_CP013_ID, en.questionLanguageId, `cp013:${i}`, en.traceability.sourceSeed);
  assert.equal(replay.stem, en.stem);
  assert.deepEqual([...replay.options], [...en.options]);
  for (const lang of ["hi", "pa"] as const) {
    const loc: any = localizeSapQuestionPackage(en, lang);
    assert.equal(loc.language, lang);
    assert.equal(loc.questionId, `${en.questionId}-${lang}`);
    assert.deepEqual([...loc.options], [...en.options]);
    assert.equal(loc.correctIndex, en.correctIndex);
    assert.ok(lang === "hi" ? /[ऀ-ॿ]/u.test(loc.stem) : /[਀-੿]/u.test(loc.stem), `${lang} stem not native: ${loc.stem}`);
  }
}
assert.equal(seen.size, SAP_CP013_QLS.length, "every CP-013 QL should appear in a 120-question run");
for (const entry of SAP_CP013_QLS) {
  const pkg: any = runSapQuestionStudioPipeline(SAP_CP013_ID, { questionLanguageId: entry.qlId, seed: `explicit:${entry.qlId}` });
  assert.equal(pkg.questionLanguageId, entry.qlId);
}

// explicit requests for other checkpoints keep their own identity
for (const cp of SAP_QUESTION_STUDIO_CP_IDS) {
  for (let i = 0; i < 5; i += 1) {
    const pkg: any = runSapQuestionStudioPipeline(cp, { seed: `mix:${cp}:${i}` });
    assert.notEqual(pkg.canonicalProblemId, SAP_CP013_ID);
  }
}

if (failures.length) {
  console.error(failures.slice(0, 40).join("\n"));
  console.error(`failureCount ${failures.length}`);
  process.exit(1);
}
console.log(JSON.stringify({ built, qls: SAP_CP013_QLS.length, seedsPerQl: SEEDS }));
console.log("PASS_SAP_CP013_EXAM_GAP");
