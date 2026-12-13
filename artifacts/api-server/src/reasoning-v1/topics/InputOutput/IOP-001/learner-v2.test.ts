import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { IOP_ENGLISH_SOURCE_MODES } from "./english-production.ts";
import {
  generateIop001StandardQuestionStudioBatch,
  type Iop001QuestionStudioLanguage,
} from "./question-studio-standard-integration.ts";
import { IOP_LEARNER_KINDS, iopLearnerKindsFor } from "./learner-v2/build.ts";
import { solveIopStudentTrace } from "./learner-v2/student-solver.ts";

/**
 * Re-solves every printed IOP question from the learner's text alone.
 *
 * The test reads only what a student sees (the directions block and the stem),
 * works the machine with an independent solver, and checks that the marked
 * option is the one and only correct answer. Hindi and Punjabi sets must ask
 * the same questions with the same correct option, and must not carry English
 * words other than the machine's own tokens.
 */

const SAMPLES_PER_MODE = 8;
const LANGUAGES: readonly Iop001QuestionStudioLanguage[] = ["en", "hi", "pa"] as const;
const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

type Rows = string[][];

function ordinalIndex(word: string): number {
  const index = ORDINALS.indexOf(word.toLowerCase());
  assert.ok(index >= 0, `Unknown ordinal ${word}`);
  return index + 1;
}

function romanIndex(value: string): number {
  const index = ROMAN.indexOf(value);
  assert.ok(index > 0, `Unknown step numeral ${value}`);
  return index;
}

function at(row: readonly string[], position: number, side: string): number {
  return side === "left" ? position - 1 : row.length - position;
}

function tokens(line: string): string[] {
  return line.trim().split(/\s+/);
}

function solveFrom(sourceModeId: string, input: readonly string[]): Rows {
  return [[...input], ...solveIopStudentTrace(sourceModeId, input, "engine").map((row) => [...row])];
}

function numberSum(row: readonly string[]): number {
  return row
    .flatMap((token) => token.match(/-?\d+(?:\.\d+)?/g) ?? [])
    .reduce((sum, value) => sum + Number(value), 0);
}

type Printed = { format: "NEW_INPUT" | "SAME_INPUT"; rows: Rows; demonstration?: Rows; shown: Rows };

function readPrompt(sourceModeId: string, prompt: string): Printed {
  const lines = prompt.split("\n");
  assert.match(lines[0]!, /^Directions: Study the following information carefully and answer the questions given below\.$/);
  const newInput = lines.find((line) => line.startsWith("New input: "));
  const inputLine = lines.find((line) => line.startsWith("Input: "));
  assert.ok(inputLine, `${sourceModeId}: printed input missing`);
  const printedSteps = lines
    .filter((line) => /^Step [IVX]+: /.test(line))
    .map((line) => {
      const match = line.match(/^Step ([IVX]+): (.*)$/)!;
      return { step: romanIndex(match[1]!), row: tokens(match[2]!) };
    });
  if (newInput) {
    const demonstrationInput = tokens(inputLine.slice("Input: ".length));
    const demonstration = [demonstrationInput, ...printedSteps.map((entry) => entry.row)];
    printedSteps.forEach((entry, index) => assert.equal(entry.step, index + 1, `${sourceModeId}: demonstration steps out of order`));
    const lastNote = lines.find((line) => /is the last step of the above arrangement\.$/.test(line));
    assert.ok(lastNote, `${sourceModeId}: last-step note missing`);
    assert.equal(romanIndex(lastNote.match(/^Step ([IVX]+) /)![1]!), demonstration.length - 1);
    // The rule must be recoverable: the student's solver reproduces the illustration.
    assert.deepEqual(solveFrom(sourceModeId, demonstrationInput), demonstration, `${sourceModeId}: illustration does not follow the rule`);
    const rows = solveFrom(sourceModeId, tokens(newInput.slice("New input: ".length)));
    return { format: "NEW_INPUT", rows, demonstration, shown: [] };
  }
  const rows = solveFrom(sourceModeId, tokens(inputLine.slice("Input: ".length)));
  assert.ok(printedSteps.length >= 2, `${sourceModeId}: too few given steps`);
  printedSteps.forEach((entry, index) => {
    assert.equal(entry.step, index + 1);
    assert.deepEqual(entry.row, rows[entry.step], `${sourceModeId}: given Step ${ROMAN[entry.step]} does not follow the rule`);
  });
  assert.ok(prompt.includes("And so on, until the arrangement is complete."));
  return { format: "SAME_INPUT", rows, shown: printedSteps.map((entry) => entry.row) };
}

function expectedAnswer(sourceModeId: string, kind: string, stem: string, printed: Printed): string {
  const { rows } = printed;
  const last = rows.length - 1;
  const stepOf = () => romanIndex(stem.match(/Step ([IVX]+)/)![1]!);
  switch (kind) {
    case "STEP_OUTPUT":
      return rows[stepOf()]!.join(" ");
    case "FINAL_OUTPUT":
      return rows[last]!.join(" ");
    case "PREVIOUS_STEP":
      assert.match(stem, /second last step/);
      return rows[last - 1]!.join(" ");
    case "STEPS_TO_COMPLETE":
      return String(last);
    case "REMAINING_STEP_COUNT":
      return String(last - romanIndex(stem.match(/After Step ([IVX]+),/)![1]!));
    case "ELEMENT_AT_POSITION": {
      const match = stem.match(/which element is (\w+) from the (left|right) end\?$/)!;
      const row = rows[stepOf()]!;
      return row[at(row, ordinalIndex(match[1]!), match[2]!)]!;
    }
    case "RELATIVE_ELEMENT": {
      const match = stem.match(/which element is (\w+) to the (left|right) of the element that is (\w+) from the (left|right) end\?$/)!;
      const row = rows[stepOf()]!;
      const anchor = at(row, ordinalIndex(match[3]!), match[4]!);
      const offset = ordinalIndex(match[1]!);
      const target = match[2] === "left" ? anchor - offset : anchor + offset;
      assert.ok(target >= 0 && target < row.length, `${sourceModeId}: relative position falls off the row`);
      return row[target]!;
    }
    case "POSITION_OF_ELEMENT": {
      const match = stem.match(/what is the position of '(.+)' from the (left|right) end\?$/)!;
      const row = rows[stepOf()]!;
      assert.equal(row.filter((token) => token === match[1]).length, 1, `${sourceModeId}: element is not unique`);
      const index = row.indexOf(match[1]!);
      const position = match[2] === "left" ? index + 1 : row.length - index;
      const word = ORDINALS[position - 1]!;
      return `${word[0]!.toUpperCase()}${word.slice(1)} from the ${match[2]} end`;
    }
    case "ELEMENTS_BETWEEN": {
      const match = stem.match(/between '(.+)' and '(.+)'\?$/)!;
      const row = rows[stepOf()]!;
      const a = row.indexOf(match[1]!);
      const b = row.indexOf(match[2]!);
      assert.ok(a >= 0 && b >= 0, `${sourceModeId}: named elements missing`);
      return String(Math.abs(a - b) - 1);
    }
    case "NUMBER_SUM": {
      const match = stem.match(/the element that is (\w+) from the (left|right) end and the element that is (\w+) from the (left|right) end\?$/)!;
      const row = rows[stepOf()]!;
      const first = row[at(row, ordinalIndex(match[1]!), match[2]!)]!;
      const second = row[at(row, ordinalIndex(match[3]!), match[4]!)]!;
      assert.match(first, /^\d+$/);
      assert.match(second, /^\d+$/);
      return String(Number(first) + Number(second));
    }
    case "STEP_NUMBER": {
      const lines = stem.split("\n");
      assert.equal(lines[0], "Consider the following arrangement:");
      const shown = lines[1]!;
      const matches = rows.map((row, index) => (row.join(" ") === shown ? index : -1)).filter((index) => index > 0);
      assert.equal(matches.length, 1, `${sourceModeId}: arrangement must appear in exactly one step`);
      return `Step ${ROMAN[matches[0]!]}`;
    }
    case "MISSING_STEP": {
      const given = stem
        .split("\n")
        .filter((line) => /^Step [IVX]+: /.test(line))
        .map((line) => {
          const match = line.match(/^Step ([IVX]+): (.*)$/)!;
          return { step: romanIndex(match[1]!), row: tokens(match[2]!) };
        });
      assert.equal(given.length, 2);
      for (const entry of given) assert.deepEqual(entry.row, rows[entry.step], `${sourceModeId}: given step does not follow the rule`);
      const asked = romanIndex(stem.match(/Which of the following is Step ([IVX]+)\?$/)![1]!);
      assert.equal(given[0]!.step, asked - 1);
      assert.equal(given[1]!.step, asked + 1);
      return rows[asked]!.join(" ");
    }
    case "PARTIAL_STEP_FORWARD": {
      const line = stem.split("\n").find((entry) => /^Step [IVX]+: /.test(entry))!;
      const given = tokens(line.replace(/^Step [IVX]+: /, ""));
      const continued = solveFrom(sourceModeId, given);
      return continued[continued.length - 1]!.join(" ");
    }
    case "STEP_VALUE_SUM": {
      const value = numberSum(rows[stepOf()]!);
      return Number.isInteger(value) ? String(value) : value.toFixed(2);
    }
    default:
      throw new Error(`No re-solver for ${kind}`);
  }
}

const kindsSeen = new Set<string>();
const formatsSeen = new Map<string, number>();
const digest = createHash("sha256");
let solved = 0;

for (const mode of IOP_ENGLISH_SOURCE_MODES) {
  const supported = new Set(iopLearnerKindsFor(mode.sourceModeId));
  for (let sample = 0; sample < SAMPLES_PER_MODE; sample += 1) {
    const request = {
      packageId: "IOP-001",
      exam: "IBPS PO Mains",
      qlId: mode.qlId,
      sourceModeId: mode.sourceModeId,
      seed: `IOP-LEARNER-V2-${mode.sourceModeId}-${sample}`,
      count: 5,
    } as const;
    const batches = Object.fromEntries(
      LANGUAGES.map((language) => [language, generateIop001StandardQuestionStudioBatch({ ...request, language })]),
    ) as Record<Iop001QuestionStudioLanguage, ReturnType<typeof generateIop001StandardQuestionStudioBatch>>;
    const english = batches.en.questions;
    assert.equal(english.length, 5, `${mode.sourceModeId}: expected a full set of five`);

    const machineTokens = new Set<string>();
    for (const question of english) {
      const printed = readPrompt(mode.sourceModeId, question.sharedPrompt);
      formatsSeen.set(printed.format, (formatsSeen.get(printed.format) ?? 0) + 1);
      assert.equal(question.questionFormat, printed.format);
      assert.ok(supported.has(question.solveMode), `${mode.sourceModeId}: unsupported kind ${question.solveMode}`);
      kindsSeen.add(question.solveMode);
      const expected = expectedAnswer(mode.sourceModeId, question.solveMode, question.stem, printed);
      assert.equal(question.options.length, 4);
      assert.equal(new Set(question.options).size, 4, `${mode.sourceModeId}/${question.solveMode}: options repeat`);
      assert.equal(
        question.options.filter((option) => option === expected).length,
        1,
        `${mode.sourceModeId}/${question.solveMode}: the worked answer ${expected} is not exactly one option (${question.options.join(" | ")})`,
      );
      assert.equal(question.options[question.correctIndex], expected, `${mode.sourceModeId}/${question.solveMode}: marked option is wrong`);
      assert.equal(question.answer, expected);
      assert.ok(question.explanation.endsWith(`So, the answer is ${expected}.`), `${mode.sourceModeId}/${question.solveMode}: explanation must end on the answer`);
      assert.ok(question.explanation.startsWith("Rule: "));
      assert.doesNotMatch(question.explanation, /\\\(|\\\[|\$\$|\\frac|\\times/, "explanations must not carry raw LaTeX");
      for (const row of [...printed.rows, ...(printed.demonstration ?? [])]) for (const token of row) machineTokens.add(token);
      for (const line of question.stem.split("\n").slice(1)) for (const token of tokens(line.replace(/^Step [IVX]+: /, ""))) machineTokens.add(token);
      solved += 1;
    }

    for (const language of ["hi", "pa"] as const) {
      const localized = batches[language].questions;
      assert.equal(localized.length, english.length);
      const script = language === "hi" ? /[ऀ-ॿ]/ : /[਀-੿]/;
      localized.forEach((question, index) => {
        const source = english[index]!;
        assert.equal(question.solveMode, source.solveMode, `${language}/${mode.sourceModeId}: question kinds differ`);
        assert.equal(question.questionFormat, source.questionFormat);
        assert.equal(question.correctIndex, source.correctIndex, `${language}/${mode.sourceModeId}/${source.solveMode}: correct option differs`);
        assert.deepEqual(question.questionParams, source.questionParams);
        if (source.solveMode !== "POSITION_OF_ELEMENT" && source.solveMode !== "STEP_NUMBER") {
          assert.deepEqual(question.options, source.options, `${language}/${mode.sourceModeId}/${source.solveMode}: option values differ`);
        }
        assert.match(question.stem, script);
        assert.match(question.explanation, script);
        assert.match(question.sharedPrompt, script);
        // Machine tokens stay as printed (as in bilingual bank papers); no other English words.
        const learnerText = [question.sharedPrompt, question.stem, question.explanation, ...question.options].join("\n");
        const stray = learnerText
          .split(/[\s,:;!?।()'"’‘“”\-–]+/)
          .map((word) => word.replace(/[.]+$/, ""))
          .filter((word) => /[A-Za-z]{2,}/.test(word) && !machineTokens.has(word));
        assert.deepEqual(stray, [], `${language}/${mode.sourceModeId}/${source.solveMode}: English words in learner text`);
        assert.doesNotMatch(question.stem, /Which of the following/i);
      });
    }

    for (const language of LANGUAGES) {
      for (const question of batches[language].questions) {
        digest.update(JSON.stringify([language, question.sharedPrompt, question.stem, question.options, question.correctIndex, question.explanation]));
      }
    }
  }
}

for (const kind of IOP_LEARNER_KINDS) assert.ok(kindsSeen.has(kind), `Exam question form ${kind} was never generated`);
assert.ok((formatsSeen.get("SAME_INPUT") ?? 0) > 0, "Given-input format never appeared");
assert.ok((formatsSeen.get("NEW_INPUT") ?? 0) > 0, "New-input format never appeared");

const LEARNER_V2_CONTENT_SHA256 = "b577f93f4ce32af3d507d4695e01272df8a32ba64b729a87e4d7844846aec312";
const contentSha256 = digest.digest("hex");
assert.equal(contentSha256, LEARNER_V2_CONTENT_SHA256, "IOP learner text changed; review the samples and update the hash");

console.log("PASS_IOP_001_LEARNER_V2_RESOLVE");
console.log(`questions re-solved ${solved}`);
console.log(`question forms ${kindsSeen.size}`);
console.log(`formats ${[...formatsSeen].map(([format, count]) => `${format}=${count}`).join(",")}`);
console.log(`learner content sha256 ${contentSha256}`);
