import { workedSteps } from "../worked-steps";
import { contextStem } from "./context-stems";
import { renderRap001Explanation } from "./explanation-renderer";
import {
  buildRap001SemanticTrace,
  getAnswerType,
  getQuestionEntry,
  getRequiredVariables,
  getTaskKind,
  renderTemplate,
  resolveRap001EntityVariables,
} from "./library";
import { getEffectiveRap001QuestionEntry } from "./effective-question-entry";
import {
  generateRap001Parameters,
  getSelectableQuestionLanguageIds,
  type Rap001ParameterInput,
} from "./parameter-generator";
import { buildRap001ReasoningGraph } from "./reasoning-graph";
import { solveRap001 } from "./solver";
import {
  RAP_001_ARCHETYPE_ID,
  type Rap001CanonicalProblemId,
  type Rap001Language,
  type Rap001QuestionPackage,
} from "./types";
import { validateRap001QuestionPackage } from "./validator";
import { renderStemWithNumericDisplayPolicy } from "../numeric-display-policy";
import { fixRap001ObliqueCase } from "./rap-001-oblique-case";
import { buildRap001StepExplanation } from "./rap001-step-explanations";
import { naturalizeEnglishRapExplanation } from "../naturalize-explanation";
import { normalizeRap001EditorialParameters } from "./editorial-parameter-normalizer";
import { normalizeRap001EditorialSolver } from "./editorial-solver-normalizer";
import { polishEnglishRapStem } from "../editorial-stem";
import { stableBucket } from "./math";
import { curateDefaultQuestionLanguageIds } from "../../../../../common/default-question-language-pool";

export function listRap001CuratedDefaultQlIds(
  cpId: Rap001CanonicalProblemId,
  input: Rap001ParameterInput = {},
): readonly string[] {
  const language = input.language ?? "en";
  const availableIds = getSelectableQuestionLanguageIds(cpId, language);
  const curatedIds = curateDefaultQuestionLanguageIds(availableIds, (questionLanguageId) => {
    const englishEntry = getQuestionEntry(cpId, questionLanguageId, "en");
    return {
      taskKind: getTaskKind(cpId, questionLanguageId),
      answerType: getAnswerType(cpId, questionLanguageId),
      requiredVariables: getRequiredVariables(cpId, questionLanguageId),
      difficulty: englishEntry.difficulty,
      template: englishEntry.template,
    };
  });
  const difficultyFiltered = input.difficultyBand
    ? curatedIds.filter(
        (questionLanguageId) =>
          getQuestionEntry(cpId, questionLanguageId, "en").difficulty === input.difficultyBand,
      )
    : curatedIds;
  return Object.freeze([...(difficultyFiltered.length > 0 ? difficultyFiltered : curatedIds)]);
}

function resolveRap001DefaultInput(
  cpId: Rap001CanonicalProblemId,
  input: Rap001ParameterInput,
): Rap001ParameterInput {
  if (input.questionLanguageId) return input;

  const source = listRap001CuratedDefaultQlIds(cpId, input);
  if (source.length === 0) return input;
  const seed = input.seed ?? `RAP-001:${cpId}`;
  const diversityOrdinal = Number.isInteger(input.diversityOrdinal)
    ? Math.max(0, Math.floor(Number(input.diversityOrdinal)))
    : null;
  const selectedIndex = diversityOrdinal == null
    ? stableBucket(`${seed}:curated-default-ql`, source.length)
    : diversityOrdinal % source.length;

  return {
    ...input,
    questionLanguageId: source[selectedIndex]!,
  };
}

export function runRap001Pipeline(
  cpId: Rap001CanonicalProblemId,
  input: Rap001ParameterInput = {},
): Rap001QuestionPackage {
  const resolvedInput = resolveRap001DefaultInput(cpId, input);
  const parameters = normalizeRap001EditorialParameters(
    generateRap001Parameters(cpId, resolvedInput),
    resolvedInput.seed,
  );
  const solver = normalizeRap001EditorialSolver(parameters, solveRap001(parameters));
  const reasoningGraph = buildRap001ReasoningGraph(parameters, solver);
  let renderedExplanation;
  try {
    renderedExplanation = renderRap001Explanation(parameters, solver, reasoningGraph);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `RAP-001 explanation rendering failed: cpId=${cpId}; qlId=${parameters.questionLanguageId}; taskKind=${parameters.taskKind}; seed=${String(resolvedInput.seed ?? "")}; ${message}`,
      { cause: error },
    );
  }
  const naturalizedExplanation = naturalizeEnglishRapExplanation(
    renderedExplanation,
    parameters.language,
    solver.answer,
  );
  // Hindi and Punjabi get a step-by-step explanation written from this question's own numbers;
  // it is used only when it re-derives the solver answer.
  const stepLines = buildRap001StepExplanation(parameters, solver);
  const explanation = {
    ...naturalizedExplanation,
    lines: stepLines ?? naturalizedExplanation.lines.map((line: string) => fixRap001ObliqueCase(line, parameters.language)),
  };
  const renderVariables = resolveRap001EntityVariables(
    parameters.variables,
    parameters.language,
    parameters.entityReferences,
  );
  const renderedStem = contextStem(parameters) ?? renderTemplate(
    getEffectiveRap001QuestionEntry(
      cpId,
      parameters.questionLanguageId,
      parameters.language,
    ).template,
    renderVariables,
  );
  const stem = fixRap001ObliqueCase(
    polishEnglishRapStem(
      renderStemWithNumericDisplayPolicy(
        renderedStem,
        solver.answer,
        solver.answerType,
        parameters.language,
      ),
      parameters.language,
    ),
    parameters.language,
  );
  const semanticTrace = buildRap001SemanticTrace(parameters.semanticContext);
  const basePackage = {
    archetypeId: RAP_001_ARCHETYPE_ID,
    canonicalProblemId: cpId,
    questionId: parameters.questionId,
    questionLanguageId: parameters.questionLanguageId,
    explanationId: parameters.explanationId,
    language: parameters.language,
    difficultyBand: parameters.difficultyBand,
    stem,
    answer: solver.answer,
    parameters,
    solver,
    reasoningGraph,
    explanation: { ...explanation, lines: workedSteps(explanation.lines, parameters.language) },
    traceability: {
      questionId: parameters.questionId,
      canonicalProblemId: cpId,
      questionLanguageId: parameters.questionLanguageId,
      explanationId: parameters.explanationId,
      difficultyBand: parameters.difficultyBand,
      taskKind: parameters.taskKind,
      answerType: parameters.answerType,
      scenario: semanticTrace.scenarioId,
      scenarioId: semanticTrace.scenarioId,
      semanticDomain: semanticTrace.semanticDomain,
      entityIds: semanticTrace.entityIds,
      frequencyMetadata: semanticTrace.frequencyMetadata,
      grammarMetadata: semanticTrace.grammarMetadata,
      graphId: reasoningGraph.graphId,
      answer: solver.answer,
    },
    mathJax: solver.mathJax,
  };
  const validation = validateRap001QuestionPackage({
    ...basePackage,
    validation: { valid: false, checks: [] },
  });
  return { ...basePackage, validation };
}

export function runRap001ForLanguages(
  cpId: Rap001CanonicalProblemId,
  input: Rap001ParameterInput = {},
) {
  const baseInput = resolveRap001DefaultInput(cpId, { ...input, language: "en" });
  const base = generateRap001Parameters(cpId, baseInput);
  return (["en", "hi", "pa"] as Rap001Language[]).map((language) =>
    runRap001Pipeline(cpId, {
      ...input,
      language,
      questionLanguageId: base.questionLanguageId,
      difficultyBand: base.difficultyBand,
      seed: input.seed,
    }),
  );
}

export const runRap001Cp001Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-001", input);
export const runRap001Cp002Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-002", input);
export const runRap001Cp003Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-003", input);
export const runRap001Cp004Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-004", input);
export const runRap001Cp005Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-005", input);
export const runRap001Cp006Pipeline = (input: Rap001ParameterInput = {}) =>
  runRap001Pipeline("RAP-CP-006", input);
