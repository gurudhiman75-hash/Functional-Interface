import { comparisonSteps } from "../../comparison-steps";
import { formatNumber, mathJaxBlock, percentMultiplier } from "./math";
import type { Pct006Explanation, Pct006Parameters, Pct006ReasoningGraph, Pct006SolverResult } from "./types";

function sentenceWithMath(statement: string, consequence: string) {
  return [statement, mathJaxBlock(consequence)];
}

function asNumber(parameters: Pct006Parameters, name: string) {
  return Number(parameters.variables[name] ?? 0);
}

function asString(parameters: Pct006Parameters, name: string, fallback = "") {
  return String(parameters.variables[name] ?? fallback);
}

function cleanRenderedAnswer(answer: string) {
  return answer.replaceAll("$$", "").trim().replace(/\.+$/, "");
}

function renderLocalizedPct006Explanation(p: Pct006Parameters, solver: Pct006SolverResult): string[] | null {
  if (p.language === "en") return null;

  const lines: string[] = [];
  const step = (hi: string, pa: string, formula: string) =>
    lines.push(...sentenceWithMath(p.language === "hi" ? hi : pa, formula));
  const v = (key: string) => asNumber(p, key);
  const f = formatNumber;
  const mode = p.solveMode;
  const core = String(solver.mathJax["core"]);
  const r = v("percentageRate");
  const answer = cleanRenderedAnswer(solver.answer);

  switch (p.taskKind) {
    case "directMoreThanComparison":
    case "directLessThanComparison": {
      const more = p.taskKind === "directMoreThanComparison";
      const given = v("baseValue");
      const reverse = mode === "moreFindBase" || mode === "lessFindBase";
      const difference = mode === "moreFindDifference" || mode === "lessFindDifference";
      const share = more ? 100 + r : 100 - r;
      const result = f(Number(solver.numericAnswer));
      if (difference) {
        step(`दोनों का अंतर ${given} का ${r}% है। पहले इसका 1% निकालें।`,
          `ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ${given} ਦਾ ${r}% ਹੈ। ਪਹਿਲਾਂ ਇਸ ਦਾ 1% ਕੱਢੋ।`,
          `${given}\\div100=${f(given / 100)}`);
        step(`अंतर के लिए 1% के मान को ${r} से गुणा करें।`,
          `ਫ਼ਰਕ ਲਈ 1% ਦੇ ਮਾਨ ਨੂੰ ${r} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
          `${f(given / 100)}\\times${r}=${result}`);
        break;
      }
      step(`जिससे तुलना की गई है उसे 100 मानें। ${r}% ${more ? "अधिक" : "कम"} होने पर दूसरा मान ${share} होगा।`,
        `ਜਿਸ ਨਾਲ ਤੁਲਨਾ ਕੀਤੀ ਹੈ ਉਸ ਨੂੰ 100 ਮੰਨੋ। ${r}% ${more ? "ਵੱਧ" : "ਘੱਟ"} ਹੋਣ ਉੱਤੇ ਦੂਜਾ ਮਾਨ ${share} ਹੋਵੇਗਾ।`,
        `100${more ? "+" : "-"}${r}=${share}`);
      if (reverse) {
        step(`यहाँ ${share}% का मान ${given} है। इसे ${share} से भाग देकर 100 से गुणा करें।`,
          `ਇੱਥੇ ${share}% ਦਾ ਮਾਨ ${given} ਹੈ। ਇਸ ਨੂੰ ${share} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
          `${given}\\times\\frac{100}{${share}}=${result}`);
      } else {
        step(`अब 100 की जगह ${given} है। इसलिए ${given} का ${share}% निकालें।`,
          `ਹੁਣ 100 ਦੀ ਥਾਂ ${given} ਹੈ। ਇਸ ਲਈ ${given} ਦਾ ${share}% ਕੱਢੋ।`,
          `${given}\\times\\frac{${share}}{100}=${result}`);
      }
      break;
    }
    case "reverseBaseSwitchingComparison": {
      const more = mode === "reverseLessFromMore";
      const base = more ? 100 + r : 100 - r;
      step(`पहले 100 मानने पर ${r}% ${more ? "अधिक" : "कम"} मान ${base} होगा।`,
        `ਜੇ ਪਹਿਲਾ ਮਾਨ 100 ਲਵਾਂਗੇ ਤਾਂ ${r}% ${more ? "ਵੱਧ" : "ਘੱਟ"} ਮਾਨ ${base} ਹੋਵੇਗਾ।`,
        `100${more ? "+" : "-"}${r}=${base}`);
      step(`अब 100 की तुलना ${base} से करनी है। अंतर ${r} ही है, पर इसे ${base} से भाग देंगे।`,
        `ਹੁਣ 100 ਦੀ ਤੁਲਨਾ ${base} ਨਾਲ ਕਰਨੀ ਹੈ। ਫ਼ਰਕ ${r} ਹੀ ਹੈ ਪਰ ਇਸ ਨੂੰ ${base} ਨਾਲ ਭਾਗ ਦੇਵਾਂਗੇ।`, core);
      break;
    }
    case "differenceAsPercentageOfSelectedBase":
    case "requiredPercentageChangeToMatchTarget": {
      const first = v("value1"), second = v("value2");
      const high = Math.max(first, second), low = Math.min(first, second);
      const target = p.taskKind === "requiredPercentageChangeToMatchTarget";
      const base = Number(solver.evidence["selectedBase"] ?? first);
      step(`${high} और ${low} में कितना अंतर है, यह जानने के लिए छोटी संख्या घटाएँ।`,
        `${high} ਅਤੇ ${low} ਦਾ ਫ਼ਰਕ ਕੱਢਣ ਲਈ ਵੱਡੀ ਸੰਖਿਆ ਵਿੱਚੋਂ ਛੋਟੀ ਘਟਾਓ।`,
        `${high}-${low}=${f(high - low)}`);
      if (target) {
        step(`${first} से ${second} तक के बदलाव को शुरुआती मान ${first} के प्रतिशत में लिखें।`,
          `${first} ਤੋਂ ${second} ਤੱਕ ਦੀ ਤਬਦੀਲੀ ਨੂੰ ਸ਼ੁਰੂਆਤੀ ਮਾਨ ${first} ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਜੋਂ ਲਿਖੋ।`, core);
      } else {
        step(`प्रश्न में अंतर की तुलना ${base} से की गई है। इसलिए ${f(high - low)} को ${base} से भाग देकर 100 से गुणा करें।`,
          `ਸਵਾਲ ਵਿੱਚ ਫ਼ਰਕ ਦੀ ਤੁਲਨਾ ${base} ਨਾਲ ਕੀਤੀ ਹੈ। ਇਸ ਲਈ ${f(high - low)} ਨੂੰ ${base} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`, core);
      }
      break;
    }
    case "ratioBasedPercentageComparison": {
      const a = v("ratioA"), b = v("ratioB");
      const base = mode === "ratioMoreThan" ? b : a;
      step(`अनुपात ${a} और ${b} हिस्सों का है। पहले दोनों हिस्सों का अंतर निकालें।`,
        `ਅਨੁਪਾਤ ਵਿੱਚ ਇੱਕ ਪਾਸੇ ${a} ਹਿੱਸੇ ਤੇ ਦੂਜੇ ਪਾਸੇ ${b} ਹਨ। ਪਹਿਲਾਂ ਇਨ੍ਹਾਂ ਦਾ ਫ਼ਰਕ ਕੱਢੋ।`,
        `${a}-${b}=${a-b}`);
      step(`यहाँ ${mode === "ratioMoreThan" ? "बढ़त" : "कमी"} ${base} के मुकाबले पूछी गई है। इसलिए अंतर को ${base} से भाग दें।`,
        `ਇੱਥੇ ${base} ਦੇ ਮੁਕਾਬਲੇ ਫ਼ਰਕ ਪੁੱਛਿਆ ਹੈ। ਇਸ ਲਈ ਫ਼ਰਕ ਨੂੰ ${base} ਨਾਲ ਭਾਗ ਦਿਓ।`, core);
      break;
    }
    case "chainPercentageComparison": {
      const a = asString(p, "subjectA"), b = asString(p, "subjectB"), c = asString(p, "subjectC");
      const middle = f(100 * Number(solver.evidence["factorBC"]));
      const end = f(100 * Number(solver.evidence["factorAC"]));
      const share = f(100 * Number(solver.evidence["factorAB"]));
      step(`${c} के लिए 100 मानें। उससे ${v("rate2")}% ${Number(middle) > 100 ? "अधिक" : "कम"} होने पर ${b} के लिए ${middle} मिलता है।`,
        `${c} ਲਈ 100 ਮੰਨੋ। ਉਸ ਨਾਲੋਂ ${v("rate2")}% ${Number(middle) > 100 ? "ਵੱਧ" : "ਘੱਟ"} ਹੋਣ ਕਰਕੇ ${b} ਲਈ ${middle} ਮਿਲਦਾ ਹੈ।`,
        `100${Number(middle) > 100 ? "+" : "-"}${v("rate2")}=${middle}`);
      step(`${a} की तुलना ${b} से है। इसलिए ${middle} का ${share}% निकालें।`,
        `${a} ਦੀ ਤੁਲਨਾ ${b} ਨਾਲ ਹੈ। ਇਸ ਲਈ ${middle} ਦਾ ${share}% ਕੱਢੋ।`,
        `${middle}\\times\\frac{${share}}{100}=${end}`);
      step(`अब ${end} की तुलना 100 से करें। ${answer}`, `ਹੁਣ ${end} ਦੀ ਤੁਲਨਾ 100 ਨਾਲ ਕਰੋ। ${answer}`,
        `${Math.max(100,Number(end))}-${Math.min(100,Number(end))}=${f(Number(solver.evidence["percent"]))}`);
      break;
    }
    case "percentagePointsVsPercentageChange": {
      const old = v("oldRate"), current = v("newRate"), gap = f(current - old);
      step(`दर ${old}% से ${current}% हुई। नई दर से पुरानी दर घटाने पर अंतर प्रतिशत अंकों में मिलता है।`,
        `ਦਰ ${old}% ਤੋਂ ${current}% ਹੋਈ। ਨਵੀਂ ਦਰ ਵਿੱਚੋਂ ਪੁਰਾਣੀ ਦਰ ਘਟਾ ਕੇ ਫ਼ਰਕ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਵਿੱਚ ਮਿਲਦਾ ਹੈ।`,
        `${current}-${old}=${gap}`);
      if (mode === "percentagePointDifferenceOnly") {
        step(`यहाँ केवल दोनों दरों का अंतर पूछा है। वृद्धि ${gap} प्रतिशत अंक है।`,
          `ਇੱਥੇ ਸਿਰਫ਼ ਦੋਵਾਂ ਦਰਾਂ ਦਾ ਫ਼ਰਕ ਪੁੱਛਿਆ ਹੈ। ਵਾਧਾ ${gap} ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਹੈ।`,
          `${old}+${gap}=${current}`);
      } else {
        step(`प्रतिशत वृद्धि के लिए ${gap} की तुलना पुरानी दर ${old} से करें।`,
          `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧੇ ਲਈ ${gap} ਦੀ ਤੁਲਨਾ ਪੁਰਾਣੀ ਦਰ ${old} ਨਾਲ ਕਰੋ।`, core);
      }
      break;
    }
    default: return null;
  }
  return lines;
}

export function renderPct006Explanation(
  parameters: Pct006Parameters,
  solver: Pct006SolverResult,
  _graph: Pct006ReasoningGraph,
): Pct006Explanation {
  const change = parameters.taskKind === "compareAfterDifferentPercentageChanges";
  if (change || parameters.taskKind === "crossBasePercentageComparison") {
    return {
      explanationId: parameters.explanationId,
      lines: comparisonSteps(parameters, solver.evidence, change, formatNumber, mathJaxBlock),
    };
  }
  const localizedLines = renderLocalizedPct006Explanation(parameters, solver);
  if (localizedLines) {
    return {
      explanationId: parameters.explanationId,
      lines: localizedLines.map((line) => line.replace(/(ਹੈ|ਹਨ|है|हैं)।\s*(ਹੈ|ਹਨ|है|हैं)।/g, "$1।")),
    };
  }

  const lines: string[] = [];
  const wholeLabel = asString(parameters, "wholeLabel", "value");
  const renderedAnswer = cleanRenderedAnswer(solver.answer);

  switch (parameters.taskKind) {
    case "directMoreThanComparison": {
      const rate = asNumber(parameters, "percentageRate");
      const given = asNumber(parameters, "baseValue");
      const multiplier = percentMultiplier("more", rate);
      const base = Number(solver.evidence["base"] ?? given);
      const greater = Number(solver.evidence["greater"] ?? 0);
      lines.push(
        ...sentenceWithMath(
          `${formatNumber(rate)}% more means the new ${wholeLabel} is ${formatNumber(100 + rate)}% of the base ${wholeLabel}.`,
          `${formatNumber(100 + rate)}\\%=\\frac{${formatNumber(100 + rate)}}{100}`,
        ),
        ...sentenceWithMath(
          `So the comparison multiplier is ${formatNumber(multiplier)}.`,
          `\\text{Multiplier}=${formatNumber(multiplier)}`,
        ),
      );
      if (parameters.solveMode === "moreFindBase") {
        lines.push(
          ...sentenceWithMath(
            `The given figure is the higher ${wholeLabel}, so divide it by the multiplier to recover the base.`,
            `\\text{Base ${wholeLabel}}=${formatNumber(given)}\\div${formatNumber(multiplier)}=${formatNumber(base)}`,
          ),
        );
      } else {
        lines.push(
          ...sentenceWithMath(
            `Multiply the base ${wholeLabel} by the comparison multiplier.`,
            `\\text{Higher value}=${formatNumber(base)}\\times${formatNumber(multiplier)}=${formatNumber(greater)}`,
          ),
        );
      }
      lines.push(...sentenceWithMath(`So the required answer is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`));
      break;
    }
    case "directLessThanComparison": {
      const rate = asNumber(parameters, "percentageRate");
      const given = asNumber(parameters, "baseValue");
      const multiplier = percentMultiplier("less", rate);
      const higher = Number(solver.evidence["higher"] ?? 0);
      const lower = Number(solver.evidence["lower"] ?? 0);
      lines.push(
        ...sentenceWithMath(
          `${formatNumber(rate)}% less means the reduced ${wholeLabel} is ${formatNumber(100 - rate)}% of the higher value.`,
          `${formatNumber(100 - rate)}\\%=\\frac{${formatNumber(100 - rate)}}{100}`,
        ),
        ...sentenceWithMath(
          `So the comparison multiplier is ${formatNumber(multiplier)}.`,
          `\\text{Multiplier}=${formatNumber(multiplier)}`,
        ),
      );
      if (parameters.solveMode === "lessFindBase") {
        lines.push(
          ...sentenceWithMath(
            `The given figure is the lower ${wholeLabel}, so divide it by the multiplier to recover the higher value.`,
            `\\text{Higher value}=${formatNumber(given)}\\div${formatNumber(multiplier)}=${formatNumber(higher)}`,
          ),
        );
      } else {
        lines.push(
          ...sentenceWithMath(
            `Multiply the higher ${wholeLabel} by the reduction multiplier.`,
            `\\text{Lower value}=${formatNumber(higher)}\\times${formatNumber(multiplier)}=${formatNumber(lower)}`,
          ),
        );
      }
      lines.push(...sentenceWithMath(`So the required answer is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`));
      break;
    }
    case "reverseBaseSwitchingComparison":
      lines.push(
        ...sentenceWithMath(
          `Reverse comparison needs a new base, so we divide the original percentage gap by the new base percentage.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(
          `That gives the reverse comparison directly.`,
          `\\text{Reverse comparison}=${renderedAnswer}`,
        ),
      );
      break;
    case "differenceAsPercentageOfSelectedBase":
      lines.push(
        ...sentenceWithMath(
          `First take the absolute difference between the two values.`,
          `\\text{Difference}=${formatNumber(Number(solver.evidence["difference"] ?? 0))}`,
        ),
        ...sentenceWithMath(
          `Now divide by the stated base and multiply by 100.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(`So the required percentage is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    case "ratioBasedPercentageComparison":
      lines.push(
        ...sentenceWithMath(
          `Use the ratio difference and divide by the selected base part of the ratio.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(`So the comparison percentage is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    case "requiredPercentageChangeToMatchTarget":
      lines.push(
        ...sentenceWithMath(
          `Required change is always measured on the value that must be revised.`,
          `\\text{Base for change}=${formatNumber(asNumber(parameters, "value1"))}`,
        ),
        ...sentenceWithMath(
          `Take the gap from target and divide by the present value.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(`So the required percentage change is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    case "chainPercentageComparison":
      lines.push(
        ...sentenceWithMath(
          `Convert both comparison statements into multipliers and combine them.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(
          `The combined multiplier tells us how ${asString(parameters, "subjectA", "A")} compares with ${asString(parameters, "subjectC", "C")}.`,
          `\\text{Combined effect}=${formatNumber(Number(solver.evidence["factorAC"] ?? 0))}`,
        ),
        ...sentenceWithMath(`So the final relation is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    case "percentagePointsVsPercentageChange":
      lines.push(
        ...sentenceWithMath(
          `Percentage-point change is the simple difference between the two rates.`,
          `\\text{Point change}=${formatNumber(Number(solver.evidence["pointDifference"] ?? 0))}`,
        ),
        ...sentenceWithMath(
          `Relative change compares that difference with the old rate.`,
          String(solver.mathJax["core"] ?? ""),
        ),
        ...sentenceWithMath(`So the required result is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
  }

  return {
    explanationId: parameters.explanationId,
    lines,
  };
}
