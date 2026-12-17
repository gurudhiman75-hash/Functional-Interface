import { strict as assert } from "node:assert";
import { isQlLocalized } from "../../../../../common/language-coverage";
import { generatePct001CoverageAudit } from "./coverage-auditor";
import { getAnswerType, getQuestionEntry, getRequiredVariables, getTaskKind, renderTemplate, validatePct001Libraries } from "./library";
import { getPct001ActiveCanonicalProblemIds, getSelectableQuestionLanguageIds } from "./parameter-generator";
import { runPct001Pipeline } from "./pipeline";
import { solvePct001 } from "./solver";
import { PCT_001_ARCHETYPE_ID, type Pct001CanonicalProblemId, type Pct001Parameters, type Pct001Variables } from "./types";

const cpIds = getPct001ActiveCanonicalProblemIds();
const seenCp = new Set<string>();
const seenDifficulty = new Set<string>();
const seenQuestions = new Map<string, number>();

const libraryValidation = validatePct001Libraries();
assert.equal(libraryValidation.valid, true, libraryValidation.failures.join("; "));

function stripExplanationMath(text: string) {
  return text
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\[\s*\\Rightarrow[\s\S]*?\]/g, " ");
}

function hasUnresolvedPlaceholder(text: string) {
  return /\{[A-Za-z_][A-Za-z0-9_]*\}/.test(stripExplanationMath(text));
}

function packageParams(cpId: Pct001CanonicalProblemId, qlId: string, variables: Pct001Variables): Pct001Parameters {
  return {
    archetypeId: PCT_001_ARCHETYPE_ID,
    canonicalProblemId: cpId,
    questionId: `${cpId}:${qlId}:fixed`,
    questionLanguageId: qlId,
    explanationId: `PCT-ES-${cpId.slice(-3)}`,
    language: "en",
    difficultyBand: "Easy",
    taskKind: getTaskKind(cpId, qlId),
    answerType: getAnswerType(cpId, qlId),
    requiredVariables: getRequiredVariables(cpId, qlId),
    variables,
    sourceTrace: {
      questionLanguageSource: "question-language.en.json",
      explanationSource: "explanation.en.json",
      variableRangeSource: "variable-ranges.library.json",
    },
  };
}

function assertFixedCase(cpId: Pct001CanonicalProblemId, qlId: string, variables: Pct001Variables, expectedAnswer: string, expectedType: string) {
  const params = packageParams(cpId, qlId, variables);
  const solver = solvePct001(params);
  const question = renderTemplate(getQuestionEntry(cpId, qlId, "en").template, variables);
  assert.equal(solver.answer, expectedAnswer, `${qlId} answer mismatch for ${question}`);
  assert.equal(solver.answerType, expectedType);
  assert.equal(params.answerType, expectedType);
  for (const variable of params.requiredVariables) assert.notEqual(question.includes(`{${variable}}`), true, `${qlId} did not render ${variable}`);
}

assertFixedCase("PCT-CP-001", "PCT-QL-001", { percentageRate: 20, baseValue: 500 }, "$$100$$", "ABSOLUTE");
assertFixedCase("PCT-CP-001", "PCT-QL-009", { percentageRate: 20, value: 500 }, "$$2500$$", "ABSOLUTE");
assertFixedCase("PCT-CP-003", "PCT-QL-020", { rate1: 20, rate2: 10 }, "$$32\\%$$", "PERCENT");
assertFixedCase("PCT-CP-003", "PCT-QL-024", { initialValue: 1000, percentageRate: 10 }, "$$1210$$", "ABSOLUTE");
assertFixedCase("PCT-CP-004", "PCT-QL-028", { percentageRate: 25 }, "$$20\\%$$", "PERCENT");
assertFixedCase("PCT-CP-005", "PCT-QL-036", { rate1: 20, rate2: 25, rate3: 15, value: 2400 }, "$$6000$$", "ABSOLUTE");
assertFixedCase("PCT-CP-006", "PCT-QL-048", { totalMixture: 40, percentageRate: 20, newRate: 10 }, "$$40$$", "ABSOLUTE");

const discountPercentPkg = runPct001Pipeline("PCT-CP-001", {
  language: "en",
  questionLanguageId: "PCT-QL-1504",
  seed: "pct-001-discount-percent",
});
assert.ok(Number(discountPercentPkg.parameters.variables.value) < Number(discountPercentPkg.parameters.variables.baseValue));
assert.ok(Number(discountPercentPkg.solver.numericAnswer ?? NaN) <= 75);

for (let index = 0; index < 60; index += 1) {
  const pkg = runPct001Pipeline("PCT-CP-003", { language: "en", seed: `pct-001-count-compound:${index}` });
  if (
    ["compoundGrowth", "compoundDecay"].includes(pkg.parameters.taskKind) &&
    /\b(population|residents?|students?|passengers?|employees?|workers?|applicants?|voters?|cartons?|boxes?|bags?|books?|accounts?|users?|inventory)\b/i.test(pkg.stem)
  ) {
    assert.ok(Number.isInteger(Number(pkg.solver.numericAnswer ?? NaN)), `count-like compound result must stay integral for ${pkg.stem}`);
  }
}

for (let index = 0; index < 1000; index += 1) {
  const cpId = cpIds[index % cpIds.length]!;
  const en = runPct001Pipeline(cpId, { language: "en", seed: `pct-001-test:${index}` });
  const localizedTriplet =
    isQlLocalized("PCT-001", en.questionLanguageId, "hi") &&
    isQlLocalized("PCT-001", en.questionLanguageId, "pa");
  const packages = [en];
  if (localizedTriplet) {
    packages.push(
      runPct001Pipeline(cpId, {
        language: "hi",
        seed: `pct-001-test:${index}`,
        questionLanguageId: en.questionLanguageId,
        difficultyBand: en.difficultyBand,
      }),
      runPct001Pipeline(cpId, {
        language: "pa",
        seed: `pct-001-test:${index}`,
        questionLanguageId: en.questionLanguageId,
        difficultyBand: en.difficultyBand,
      }),
    );
  }

  for (const pkg of packages) {
    assert.equal(pkg.validation.valid, true, pkg.validation.checks.filter((check) => !check.passed).map((check) => check.message).join("; "));
    assert.ok(pkg.reasoningGraph.nodes.some((node) => node.id === "answer"));
    assert.ok(pkg.explanation.lines.length > 0);
    assert.ok(pkg.stem.length > 0);
    assert.ok(pkg.answer.length > 0);
  }

  if (localizedTriplet) {
    assert.equal(en.answer, packages[1]!.answer);
    assert.equal(en.answer, packages[2]!.answer);
  }
  assert.equal(en.solver.answer, en.answer);
  assert.equal(runPct001Pipeline(cpId, { language: "en", seed: `pct-001-test:${index}`, questionLanguageId: en.questionLanguageId }).answer, en.answer);

  seenCp.add(en.canonicalProblemId);
  seenDifficulty.add(en.difficultyBand);
  seenQuestions.set(en.stem, (seenQuestions.get(en.stem) ?? 0) + 1);
}

for (const cpId of cpIds) assert.equal(seenCp.has(cpId), true, `${cpId} not covered`);
for (const difficulty of ["Easy", "Medium", "Hard"]) assert.equal(seenDifficulty.has(difficulty), true, `${difficulty} not covered`);

const duplicateCount = [...seenQuestions.values()].reduce((sum, count) => sum + Math.max(0, count - 1), 0);
const duplicateRate = duplicateCount / 1000;
assert.ok(duplicateRate < 0.10, `Duplicate rate too high: ${duplicateRate}`);

const localizedCpIds = cpIds.filter(
  (cpId) =>
    getSelectableQuestionLanguageIds(cpId, "hi").length > 0 &&
    getSelectableQuestionLanguageIds(cpId, "pa").length > 0,
);
assert.deepEqual(
  localizedCpIds,
  ["PCT-CP-001", "PCT-CP-002", "PCT-CP-003", "PCT-CP-004", "PCT-CP-005", "PCT-CP-006"],
  "Unexpected localized PCT-001 multilingual coverage.",
);

for (let index = 0; index < 180; index += 1) {
  const cpId = localizedCpIds[index % localizedCpIds.length]!;
  const en = runPct001Pipeline(cpId, { language: "en", seed: `pct-001-localized:${index}` });
  assert.equal(isQlLocalized("PCT-001", en.questionLanguageId, "hi"), true);
  assert.equal(isQlLocalized("PCT-001", en.questionLanguageId, "pa"), true);

  const hi = runPct001Pipeline(cpId, {
    language: "hi",
    seed: `pct-001-localized:${index}`,
    questionLanguageId: en.questionLanguageId,
    difficultyBand: en.difficultyBand,
  });
  const pa = runPct001Pipeline(cpId, {
    language: "pa",
    seed: `pct-001-localized:${index}`,
    questionLanguageId: en.questionLanguageId,
    difficultyBand: en.difficultyBand,
  });

  assert.equal(en.answer, hi.answer);
  assert.equal(en.answer, pa.answer);
  assert.ok(!hi.stem.includes("{"));
  assert.ok(!pa.stem.includes("{"));
  assert.ok(!hasUnresolvedPlaceholder(hi.explanation.lines.join(" ")));
  assert.ok(!hasUnresolvedPlaceholder(pa.explanation.lines.join(" ")));
}

const audit = generatePct001CoverageAudit(500, "en").audit;
assert.equal(audit.generationFailures, 0);
assert.equal(audit.validationFailures, 0);
assert.equal(audit.renderFailures, 0);
assert.equal(audit.solverFailures, 0);
assert.equal(audit.unusedEsIds.length, 0);

// A narrow set of outputs can pass the chapter-wide duplication check.
const winnerRates = new Set<number>();
for (let i = 0; i < 48; i++) {
  const seed = `pct-realism:${i}`;
  const sample = (cp: Pct001CanonicalProblemId, id: string) =>
    runPct001Pipeline(cp, { seed, questionLanguageId: "PCT-QL-" + id });
  const election = sample("PCT-CP-005", "038");
  const rate = Number(election.parameters.variables.percentageRate);
  const votes = Number(election.solver.numericAnswer);
  winnerRates.add(rate);
  assert(rate > 50 && rate < 100);
  assert.equal(votes * (2 * rate - 100), Number(election.parameters.variables.voteDifference) * 100);
  const invalid = sample("PCT-CP-005", "039");
  const { rate1, rate2, voteDifference } = invalid.parameters.variables;
  const validVotes = Number(invalid.solver.numericAnswer) * (100 - Number(rate1)) / 100;
  const winningVotes = validVotes * Number(rate2) / 100;
  assert(Number.isInteger(validVotes) && Number.isInteger(winningVotes));
  assert.equal(2 * winningVotes - validVotes, Number(voteDifference));
  for (const id of ["241", "441"]) {
    const group = sample("PCT-CP-005", id);
    const size = Number(group.solver.numericAnswer);
    assert(Number.isInteger(size) && size >= 20 && size <= 60);
    assert.equal(size * (100 - Number(group.parameters.variables.rate1)), 100 * Number(group.parameters.variables.value));
  }
  for (const id of ["024", "124", "224", "424"]) {
    const growth = sample("PCT-CP-003", id);
    const { initialValue, percentageRate } = growth.parameters.variables;
    const firstYear = Number(initialValue) * (100 + Number(percentageRate)) / 100;
    assert(Number.isInteger(firstYear));
    assert.equal(firstYear * (100 + Number(percentageRate)), 100 * Number(growth.solver.numericAnswer));
  }
  const days = sample("PCT-CP-001", "1704").parameters.variables;
  assert(Number(days.baseValue) <= 250 && Number(days.value) <= Number(days.baseValue));
  const students = sample("PCT-CP-001", "602");
  assert(Number(students.parameters.variables.baseValue) <= 60);
  assert(Number.isInteger(students.solver.numericAnswer));
  const marks = sample("PCT-CP-002", "117");
  assert.notEqual(marks.parameters.variables.rate1, marks.parameters.variables.rate2);
  assert(Number.isInteger(marks.solver.numericAnswer));
}
assert(winnerRates.size >= 6, "Too few distinct winning shares");

console.log(`PCT-001 multilingual completion test passed. Duplicate rate: ${(duplicateRate * 100).toFixed(2)}%.`);
