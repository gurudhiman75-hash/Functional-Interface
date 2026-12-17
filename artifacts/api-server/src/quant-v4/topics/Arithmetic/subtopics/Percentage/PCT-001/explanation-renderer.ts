import { gcd } from "./math";
import { formatExplanationSteps, validateExplanationPipeline, type ExplanationEvidence, type ExplanationRenderer } from "../../../../../common/explanation-engine";
import { TaskKindTeacherRenderer } from "../../../../../common/teacher-renderer";
import { isQlLocalized } from "../../../../../common/language-coverage";
import type { Pct001Explanation, Pct001Parameters, Pct001ReasoningGraph, Pct001SolverResult } from "../types";
import { getExplanationSteps } from "./library";

import { PercentOfRenderer } from "./renderers/percent-of-renderer";
import { PercentToFractionRenderer } from "./renderers/percent-to-fraction-renderer";
import { ValueAsPercentRenderer } from "./renderers/value-as-percent-renderer";
import { DirectRelationRenderer } from "./renderers/direct-relation-renderer";
import { MoreToLessRenderer } from "./renderers/more-to-less-renderer";
import { LessToMoreRenderer } from "./renderers/less-to-more-renderer";
import { RatioFromPercentEqualityRenderer } from "./renderers/ratio-from-percent-equality-renderer";
import { ReversePercentRenderer } from "./renderers/reverse-percent-renderer";
import { IncreaseNewValueRenderer } from "./renderers/increase-new-value-renderer";
import { DecreaseNewValueRenderer } from "./renderers/decrease-new-value-renderer";
import { ReverseIncreaseRenderer } from "./renderers/reverse-increase-renderer";
import { ReverseDecreaseRenderer } from "./renderers/reverse-decrease-renderer";
import { IncreaseByAmountRenderer } from "./renderers/increase-by-amount-renderer";
import { PercentOfKnownNumberRenderer } from "./renderers/percent-of-known-number-renderer";
import { DifferenceOfPercentsRenderer } from "./renderers/difference-of-percents-renderer";
import { RestoreAfterDecreaseRenderer } from "./renderers/restore-after-decrease-renderer";
import { SuccessiveIncreaseRenderer } from "./renderers/successive-increase-renderer";
import { SuccessiveChangeRenderer } from "./renderers/successive-change-renderer";
import { CompoundGrowthRenderer } from "./renderers/compound-growth-renderer";
import { CompoundDecayRenderer } from "./renderers/compound-decay-renderer";
import { AreaChangeRenderer } from "./renderers/area-change-renderer";
import { SquareAreaChangeRenderer } from "./renderers/square-area-change-renderer";
import { InvarianceDecreaseRenderer } from "./renderers/invariance-decrease-renderer";
import { InvarianceIncreaseRenderer } from "./renderers/invariance-increase-renderer";
import { RestoreAfterIncreaseRenderer } from "./renderers/restore-after-increase-renderer";
import { RevenueChangeRenderer } from "./renderers/revenue-change-renderer";
import { CircleAreaDecreaseRenderer } from "./renderers/circle-area-decrease-renderer";
import { IncomePartitionRenderer } from "./renderers/income-partition-renderer";
import { SuccessiveExpenseRenderer } from "./renderers/successive-expense-renderer";
import { WinnerVotesRenderer } from "./renderers/winner-votes-renderer";
import { CancelledVotesRenderer } from "./renderers/cancelled-votes-renderer";
import { PassMarksRenderer } from "./renderers/pass-marks-renderer";
import { PartToTotalRenderer } from "./renderers/part-to-total-renderer";
import { ComplementOfTotalRenderer } from "./renderers/complement-of-total-renderer";
import { MoreMarksBaseRenderer } from "./renderers/more-marks-base-renderer";
import { TwoShareRemainderRenderer } from "./renderers/two-share-remainder-renderer";
import { LoserVotesRenderer } from "./renderers/loser-votes-renderer";
import { DilutionAddWaterRenderer } from "./renderers/dilution-add-water-renderer";
import { DryFromFreshRenderer } from "./renderers/dry-from-fresh-renderer";
import { AddSoluteRenderer } from "./renderers/add-solute-renderer";
import { DilutedPercentRenderer } from "./renderers/diluted-percent-renderer";
import { FreshFromDryRenderer } from "./renderers/fresh-from-dry-renderer";
import { AddPureComponentRenderer } from "./renderers/add-pure-component-renderer";
import { EvaporationOriginalRenderer } from "./renderers/evaporation-original-renderer";
import { AlloyComplementRenderer } from "./renderers/alloy-complement-renderer";

const LOCALIZED_EXPLANATION_CP_IDS = new Set([
  "PCT-CP-001",
  "PCT-CP-002",
  "PCT-CP-003",
  "PCT-CP-004",
  "PCT-CP-005",
  "PCT-CP-006",
]);

export function resolvePct001SemanticEntities(taskKind: string, semanticContext: any, language: "en" | "hi" | "pa"): Record<string, string> {
  const map: Record<string, string> = {};
  if (!semanticContext || !semanticContext.entities) return map;
  const entities = semanticContext.entities;
  if (taskKind === "percentOf" || taskKind === "directRelation") {
    map["entityA"] = entities.subject?.[language] || "value";
  }
  return map;
}

function buildPct001Renderer(taskKind: string, solverMathJax: Record<string, string>): ExplanationRenderer {
  let renderer: ExplanationRenderer;
  switch (taskKind) {
    case "percentOf":
      renderer = new PercentOfRenderer();
      break;
    case "percentToFraction":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "valueAsPercent":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "directRelation":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "moreToLess":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "lessToMore":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "ratioFromPercentEquality":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "reversePercent":
      renderer = new ReversePercentRenderer(solverMathJax);
      break;
    case "increaseNewValue":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "decreaseNewValue":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "reverseIncrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "reverseDecrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "increaseByAmount":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "percentOfKnownNumber":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "differenceOfPercents":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "restoreAfterDecrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "successiveIncrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "successiveChange":
      renderer = new SuccessiveChangeRenderer(solverMathJax);
      break;
    case "compoundGrowth":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "compoundDecay":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "areaChange":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "squareAreaChange":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "invarianceDecrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "invarianceIncrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "restoreAfterIncrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "revenueChange":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "circleAreaDecrease":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "incomePartition":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "successiveExpense":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "winnerVotes":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "cancelledVotes":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "passMarks":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "partToTotal":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "complementOfTotal":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "moreMarksBase":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "twoShareRemainder":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "loserVotes":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "dilutionAddWater":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "dryFromFresh":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "addSolute":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "dilutedPercent":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "freshFromDry":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "addPureComponent":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "evaporationOriginal":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    case "alloyComplement":
      renderer = new TaskKindTeacherRenderer(taskKind, solverMathJax);
      break;
    default:
      throw new Error(`Renderer missing for taskKind: ${taskKind}`);
  }
  return renderer;
}

function interpolateExplanationNarrative(template: string, evidence: ExplanationEvidence) {
  const values = {
    ...evidence.variables,
    ...evidence.derivedValues,
    ...evidence.entities,
    answer: evidence.answer,
  } as Record<string, string | number>;

  return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const value = values[key];
    if (typeof value !== "string" && typeof value !== "number") {
      throw new Error(`Missing explanation placeholder ${key}`);
    }
    return String(value);
  });
}

function buildLocalizedSteps(
  rawRenderer: ExplanationRenderer,
  parameters: Pct001Parameters,
  evidence: ExplanationEvidence,
) {
  const rawSteps = rawRenderer.render(evidence);
  const localizedNarratives = getExplanationSteps(
    parameters.canonicalProblemId,
    parameters.taskKind,
    parameters.language,
  );

  if (localizedNarratives.length !== rawSteps.length) {
    throw new Error(
      `Explanation step count mismatch for ${parameters.language}:${parameters.canonicalProblemId}:${parameters.taskKind}`,
    );
  }

  const hints = percentageHints(parameters);
  return rawSteps.map((step, index) => ({
    ...step,
    narrative: interpolateExplanationNarrative(hints?.[index] ?? localizedNarratives[index]!, evidence),
  }));
}

export function renderPct001Explanation(parameters: Pct001Parameters, solver: Pct001SolverResult, _graph: Pct001ReasoningGraph): Pct001Explanation {
  const evidence: ExplanationEvidence = {
    variables: parameters.variables,
    derivedValues: solver.evidence,
    entities: resolvePct001SemanticEntities(parameters.taskKind, parameters.semanticContext, parameters.language),
    answer: solver.answer,
  };
  const renderer = buildPct001Renderer(parameters.taskKind, solver.mathJax);

  if (parameters.language !== "en") {
    if (!isQlLocalized("PCT-001", parameters.questionLanguageId, parameters.language)) {
      throw new Error(
        `Question language ${parameters.questionLanguageId} is not localized for ${parameters.language} in PCT-001.`,
      );
    }
    if (!LOCALIZED_EXPLANATION_CP_IDS.has(parameters.canonicalProblemId)) {
      throw new Error(
        `Explanation localization is not implemented for ${parameters.language}:${parameters.canonicalProblemId}:${parameters.taskKind}.`,
      );
    }
    const localizedSteps = buildLocalizedSteps(renderer, parameters, evidence);
    const validatedSteps = validateExplanationPipeline(evidence, {
      render: () => localizedSteps,
    });
    return {
      explanationId: parameters.explanationId,
      lines: formatExplanationSteps(validatedSteps),
    };
  }

  const hints = percentageHints(parameters) ?? englishPercentageSteps(parameters);
  const validatedSteps = validateExplanationPipeline(evidence, hints ? {
    render: (facts) => renderer.render(facts).map((step, index) =>
      index < hints.length ? { ...step, narrative: hints[index]! } : step),
  } : renderer);
  return {
    explanationId: parameters.explanationId,
    lines: formatExplanationSteps(validatedSteps),
  };
}

// The same change can use the original or the revised quantity as the
// denominator. Make that choice explicit before showing the arithmetic.
function englishPercentageSteps(p: Pct001Parameters): string[] | undefined {
  const v = p.variables;
  const r = Number(v["percentageRate"]);
  const a = Number(v["rate1"]), b = Number(v["rate2"]);
  switch (p.taskKind) {
    case "moreToLess":
    case "lessToMore": {
      const base = p.taskKind === "moreToLess" ? 100 + r : 100 - r;
      return [
        `Take B as 100. A is ${r} units ${base > 100 ? "higher" : "lower"}, so A is ${base}.`,
        `The question now compares B with A. Divide the difference of ${r} by ${base}, the value of A, and multiply by 100.`,
      ];
    }
    case "reverseIncrease":
    case "reverseDecrease": {
      const rise = p.taskKind === "reverseIncrease";
      const share = rise ? 100 + r : 100 - r;
      return [
        `Take the original as 100%. A ${r}% ${rise ? "rise" : "fall"} makes the new value ${share}% of the original.`,
        `Since ${v["finalValue"]} represents ${share}%, divide by ${share} to find one percent and multiply by 100.`,
      ];
    }
    case "increaseByAmount":
      return [`The increase of ${v["value"]} represents ${r}% of the original number.`,
        `Divide the increase by ${r} for one percent, then multiply by 100 for the original number.`];
    case "percentOfKnownNumber":
      return [`The given part, ${v["value1"]}, accounts for ${a}% of the total.`,
        `Divide by ${a} to find one percent. The requested ${b}% contains ${b} such parts.`];
    case "differenceOfPercents":
      return [`Both percentages refer to the same total. Their difference is ${Math.abs(a-b)}% of that total.`,
        `The difference is ${v["value"]}. Divide it by ${Math.abs(a-b)} to find one percent, then multiply by 100.`];
    case "addSolute":
      return [
        `Water accounts for ${100-r}% of the original ${v["totalMixture"]} kg.`,
        `The same water now forms ${100-Number(v["newRate"])}%. Find the new mass M.`,
        `For the salt added, subtract ${v["totalMixture"]} kg from M.`,
      ];
    case "restoreAfterDecrease":
      return [`Start with 100. A fall of ${r}% leaves ${100-r}.`,
        `To return to 100, the amount must rise by ${r}. Measure that rise against the reduced value of ${100-r}.`];
  }
}

// Keep the explanation tied to the quantities in this version of the question.
function percentageHints(p: Pct001Parameters): string[] | undefined {
  const v = p.variables;
  const r = Number(v["percentageRate"]);
  const a = Number(v["rate1"]);
  const b = Number(v["rate2"]);
  const margin = v["voteDifference"];
  const line = (en: string, hi: string, pa: string) => ({ en, hi, pa })[p.language];

  if (p.language !== "en") {
    const hi = p.language === "hi";
    const fmt = (x: number) => Number(x.toFixed(8));
    switch (p.taskKind) {
      case "valueAsPercent": {
        const base = v["baseValue"], part = v["value"];
        return hi ? [
          `कुल ${base} में से ${part} का हिस्सा निकालना है। इसलिए ${base} को आधार मानें।`,
          `हर 100 में कितने होंगे? ${part} को ${base} से भाग देकर 100 से गुणा करें।`,
        ] : [
          `ਕੁੱਲ ${base} ਵਿੱਚੋਂ ${part} ਦਾ ਹਿੱਸਾ ਕੱਢਣਾ ਹੈ। ਇਸ ਲਈ ${base} ਨੂੰ ਆਧਾਰ ਮੰਨੋ।`,
          `ਹਰ 100 ਵਿੱਚ ਕਿੰਨੇ ਹੋਣਗੇ? ${part} ਨੂੰ ${base} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        ];
      }
      case "successiveIncrease":
        return hi ? [
          `100 से शुरू करें। ${a}% बढ़ने पर मान ${fmt(100+a)} होगा। अब इसी पर ${b}% बढ़ेगा।`,
          `दोनों दरों का जोड़ ${fmt(a+b)}% है। पहली वृद्धि ${a} पर भी ${b}% बढ़ेगा।`,
          `इसलिए ${fmt(a+b)} में ${fmt(a*b/100)} और जोड़ें।`,
        ] : [
          `100 ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ${a}% ਵਧਣ ਮਗਰੋਂ ਮਾਨ ${fmt(100+a)} ਹੋਵੇਗਾ। ਹੁਣ ਇਸੇ ਉੱਤੇ ${b}% ਵਧੇਗਾ।`,
          `ਦੋਵਾਂ ਦਰਾਂ ਦਾ ਜੋੜ ${fmt(a+b)}% ਹੈ। ਪਹਿਲੇ ਵਾਧੇ ${a} ਉੱਤੇ ਵੀ ${b}% ਵਧੇਗਾ।`,
          `ਇਸ ਲਈ ${fmt(a+b)} ਵਿੱਚ ${fmt(a*b/100)} ਹੋਰ ਜੋੜੋ।`,
        ];
      case "invarianceDecrease": {
        // The same product rule is used for four different quantities.
        const family = Number(p.questionLanguageId.split("-").pop()) % 100;
        const [rule, target] = hi
          ? family === 30 ? ["क्षेत्रफल = लंबाई × चौड़ाई", "चौड़ाई"]
          : family === 31 ? ["दूरी = चाल × समय", "यात्रा के समय"]
          : family === 34 ? ["कुल मज़दूरी = काम के घंटे × प्रति घंटे की मज़दूरी", "प्रति घंटे की मज़दूरी"]
          : ["खर्च = प्रति किग्रा दाम × खरीदी गई मात्रा", "खरीदी गई मात्रा"]
          : family === 30 ? ["ਖੇਤਰਫਲ = ਲੰਬਾਈ × ਚੌੜਾਈ", "ਚੌੜਾਈ"]
          : family === 31 ? ["ਦੂਰੀ = ਰਫ਼ਤਾਰ × ਸਮਾਂ", "ਸਫ਼ਰ ਦੇ ਸਮੇਂ"]
          : family === 34 ? ["ਕੁੱਲ ਮਜ਼ਦੂਰੀ = ਕੰਮ ਦੇ ਘੰਟੇ × ਪ੍ਰਤੀ ਘੰਟਾ ਮਜ਼ਦੂਰੀ", "ਪ੍ਰਤੀ ਘੰਟਾ ਮਜ਼ਦੂਰੀ"]
          : ["ਖ਼ਰਚਾ = ਪ੍ਰਤੀ ਕਿਲੋ ਕੀਮਤ × ਖ਼ਰੀਦੀ ਮਾਤਰਾ", "ਖ਼ਰੀਦੀ ਮਾਤਰਾ"];
        const next = fmt(100+r);
        return hi ? [
          `${rule}। पहली राशि 100 से बढ़कर ${next} हुई।`,
          `गुणनफल वही रखने के लिए दूसरी राशि का 100/${next} हिस्सा चाहिए। कमी का हिस्सा ${r}/${next} है।`,
          "", "", `इसलिए ${target} में {answer} की कमी होगी।`,
        ] : [
          `${rule}। ਪਹਿਲੀ ਰਾਸ਼ੀ 100 ਤੋਂ ਵਧ ਕੇ ${next} ਹੋਈ।`,
          `ਗੁਣਨਫਲ ਉਹੀ ਰੱਖਣ ਲਈ ਦੂਜੀ ਰਾਸ਼ੀ ਦਾ 100/${next} ਹਿੱਸਾ ਚਾਹੀਦਾ ਹੈ। ਕਮੀ ਦਾ ਹਿੱਸਾ ${r}/${next} ਹੈ।`,
          "", "", `ਇਸ ਲਈ ${target} ਵਿੱਚ {answer} ਦੀ ਕਮੀ ਹੋਵੇਗੀ।`,
        ];
      }
    }
  }

  switch (p.taskKind) {
    case "percentOf": {
      const base = Number(v["baseValue"]);
      return [
        line(`The whole is ${base}. We want ${r} out of every 100 equal parts.`,
          `कुल मात्रा ${base} है। हर 100 बराबर हिस्सों में से हमें ${r} हिस्से चाहिए।`,
          `ਕੁੱਲ ਮਾਤਰਾ ${base} ਹੈ। ਹਰ 100 ਬਰਾਬਰ ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ਸਾਨੂੰ ${r} ਹਿੱਸੇ ਚਾਹੀਦੇ ਹਨ।`),
        line(`One percent is ${base / 100}. Multiply this by ${r} to get ${r}%.`,
          `एक प्रतिशत ${base / 100} है। ${r}% निकालने के लिए इसे ${r} से गुणा करें।`,
          `ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ${base / 100} ਹੈ। ${r}% ਕੱਢਣ ਲਈ ਇਸ ਨੂੰ ${r} ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
        "",
        "",
      ];
    }
    case "percentToFraction": {
      const divisor = gcd(r, 100);
      return [
        line(`${r}% means ${r} out of 100. Write ${r} as the numerator and 100 as the denominator.`,
          `${r}% का अर्थ है 100 में से ${r}। अंश में ${r} और हर में 100 लिखें।`,
          `${r}% ਦਾ ਅਰਥ ਹੈ 100 ਵਿੱਚੋਂ ${r}। ਅੰਸ਼ ਵਿੱਚ ${r} ਅਤੇ ਹਰ ਵਿੱਚ 100 ਲਿਖੋ।`),
        divisor > 1 ? line(`Divide both numbers by ${divisor}, their greatest common factor.`,
          `दोनों संख्याओं का महत्तम समापवर्तक ${divisor} है। दोनों को ${divisor} से भाग दें।`,
          `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ${divisor} ਹੈ। ਦੋਵਾਂ ਨੂੰ ${divisor} ਨਾਲ ਭਾਗ ਦਿਓ।`)
          : line("The numerator and denominator have no common factor greater than 1.",
            "अंश और हर में 1 से बड़ा कोई उभयनिष्ठ गुणनखंड नहीं है।",
            "ਅੰਸ਼ ਅਤੇ ਹਰ ਦਾ 1 ਤੋਂ ਵੱਡਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ।"),
        "",
        "",
      ];
    }
    case "winnerVotes":
    case "loserVotes":
    case "cancelledVotes": {
      const invalid = p.taskKind === "cancelledVotes" ? a : 0;
      const winner = p.taskKind === "winnerVotes" ? r : p.taskKind === "loserVotes" ? 100 - a : b;
      const loser = 100 - winner;
      const gap = winner - loser;
      const share = (100 - invalid) * gap / 100;
      return [
        line(`For every 100 valid votes, the winner gets ${winner} and the other candidate gets ${loser}. The lead is ${gap} votes.`,
          `हर 100 वैध मतों में विजेता को ${winner} और दूसरे उम्मीदवार को ${loser} मत मिले। अंतर ${gap} मतों का है।`,
          `ਹਰ 100 ਜਾਇਜ਼ ਵੋਟਾਂ ਵਿੱਚੋਂ ਜੇਤੂ ਨੂੰ ${winner} ਅਤੇ ਦੂਜੇ ਉਮੀਦਵਾਰ ਨੂੰ ${loser} ਵੋਟਾਂ ਮਿਲੀਆਂ। ਫ਼ਰਕ ${gap} ਵੋਟਾਂ ਦਾ ਹੈ।`),
        invalid ? line(`Only ${100 - invalid}% of all votes were valid. The lead of ${margin} votes is therefore ${share}% of all votes cast.`,
          `कुल मतों में से ${100 - invalid}% वैध थे। इसलिए ${margin} मतों का अंतर कुल मतों का ${share}% है।`,
          `ਕੁੱਲ ਵੋਟਾਂ ਵਿੱਚੋਂ ${100 - invalid}% ਜਾਇਜ਼ ਸਨ। ਇਸ ਲਈ ${margin} ਵੋਟਾਂ ਦਾ ਫ਼ਰਕ ਕੁੱਲ ਵੋਟਾਂ ਦਾ ${share}% ਹੈ।`)
          : line(`The margin of ${margin} votes represents ${gap}% of the valid votes. Divide by ${gap} to find 1%, then multiply by 100.`,
            `${margin} मतों का अंतर वैध मतों का ${gap}% है। पहले ${gap} से भाग देकर 1% निकालें, फिर 100 से गुणा करें।`,
            `${margin} ਵੋਟਾਂ ਦਾ ਫ਼ਰਕ ਜਾਇਜ਼ ਵੋਟਾਂ ਦਾ ${gap}% ਹੈ। ਪਹਿਲਾਂ ${gap} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 1% ਕੱਢੋ, ਫਿਰ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
        "",
        "",
      ];
    }
  }
}
