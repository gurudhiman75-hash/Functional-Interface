import type { ExplanationEvidence, ExplanationRenderer, ExplanationStep } from "../../../../../common/explanation-engine";

export interface ReversePercentEvidence extends ExplanationEvidence {
  variables: Record<string, number | string>;
  derivedValues: Record<string, number | string>;
  entities: Record<string, string>;
}

export class ReversePercentRenderer implements ExplanationRenderer {
  constructor(_solverMathJax: Record<string, string>) {}

  render(evidence: ExplanationEvidence): ExplanationStep[] {
    const e = evidence as ReversePercentEvidence;
    const percentageRate = Number(e.variables.percentageRate);
    const knownValue = Number(e.variables.value);
    return [
      { stepId: "step-1", type: "GOAL", narrative: `The given part, ${knownValue}, represents ${percentageRate}% of the whole.`, mathLatex: `${percentageRate}\\%\\longrightarrow ${knownValue}` },
      { stepId: "step-2", type: "FORMULA", narrative: `Divide ${knownValue} by ${percentageRate} to find the value of one percent.`, mathLatex: `\\frac{${knownValue}}{${percentageRate}}` },
      { stepId: "step-3", type: "SUBSTITUTION", narrative: `The whole contains 100 such parts. Multiply by 100 to recover it.`, mathLatex: `\\frac{${knownValue}\\times100}{${percentageRate}}` },
      { stepId: "step-4", type: "SIMPLIFICATION", narrative: `=`, mathLatex: `${e.answer}` },
      { stepId: "step-5", type: "CONCLUSION", narrative: `The whole is ${e.answer}.` },
    ];
  }
}
