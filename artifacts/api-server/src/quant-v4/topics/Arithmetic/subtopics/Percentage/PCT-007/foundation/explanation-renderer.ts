import { comparisonSteps } from "../../comparison-steps";
import { workedSolution } from "./worked-solutions";
import { getPct007Extra, renderPct007ExtraLines } from "./exam-extras";
import { formatNumber, mathJaxBlock } from "./math";
import type { Pct007Explanation, Pct007Parameters, Pct007ReasoningGraph, Pct007SolverResult } from "./types";

function pair(statement: string, expression: string) {
  return [statement, mathJaxBlock(expression)];
}

function asNumber(parameters: Pct007Parameters, key: string) {
  return Number(parameters.variables[key] ?? 0);
}

function stableDryingPart(parameters: Pct007Parameters, solver: Pct007SolverResult) {
  const direct = Number(solver.evidence["solidAmount"] ?? solver.evidence["soluteAmount"] ?? NaN);
  if (Number.isFinite(direct)) return direct;

  const baseValue = asNumber(parameters, "baseValue");
  const waterRate = asNumber(parameters, "waterRate");
  if (baseValue > 0 && waterRate > 0) return (baseValue * (100 - waterRate)) / 100;

  const oldRate = asNumber(parameters, "oldRate");
  if (baseValue > 0 && oldRate > 0) return (baseValue * oldRate) / 100;

  const finalWeight = asNumber(parameters, "value1");
  const dryWaterRate = asNumber(parameters, "dryWaterRate");
  if (finalWeight > 0 && dryWaterRate > 0) return (finalWeight * (100 - dryWaterRate)) / 100;

  return 0;
}

function cleanRenderedAnswer(answer: string) {
  return answer.replaceAll("$$", "").trim().replace(/\.+$/, "");
}

function localizedText(parameters: Pct007Parameters, en: string, hi: string, pa: string) {
  if (parameters.language === "hi") return hi;
  if (parameters.language === "pa") return pa;
  return en;
}

function renderLocalizedPct007Explanation(
  parameters: Pct007Parameters,
  solver: Pct007SolverResult,
): string[] | null {
  if (parameters.language === "en") return null;

  const lines: string[] = [];
  const renderedAnswer = cleanRenderedAnswer(solver.answer);

  switch (parameters.solveMode) {
    case "findRevisedValueAfterIncrease":
    case "findOriginalValueBeforeIncrease":
    case "findRevisedValueAfterDecrease":
    case "findUsedQuantityFromPercent":
    case "findRemainingQuantityFromPercent": {
      lines.push(
        ...pair(
          localizedText(
            parameters,
            "Keep the stated quantity as the base and apply the percentage change shown in the question.",
            "दिए गए परिमाण को आधार मानकर प्रश्न में दिया गया प्रतिशत परिवर्तन लागू कीजिए।",
            "ਦਿੱਤੀ ਮਾਤਰਾ ਨੂੰ ਆਧਾਰ ਮੰਨ ਕੇ ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਦਿੱਤਾ ਗਿਆ ਪ੍ਰਤੀਸ਼ਤ ਬਦਲਾਅ ਲਾਗੂ ਕਰੋ।",
          ),
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(
          localizedText(
            parameters,
            `So the required quantity is ${renderedAnswer}.`,
            `अतः आवश्यक मात्रा ${renderedAnswer} है।`,
            `ਇਸ ਲਈ ਲੋੜੀਂਦੀ ਮਾਤਰਾ ${renderedAnswer} ਹੈ।`,
          ),
          parameters.language === "hi" ? `\\text{मात्रा}=${renderedAnswer}` : `\\text{ਮਾਤਰਾ}=${renderedAnswer}`,
        ),
      );
      break;
    }
    case "findComponentFromTotalAndRate":
    case "findOtherComponentFromTotalAndRate":
    case "findTotalFromComponentAndRate":
    case "findRateFromComponentAndTotal":
    case "findTotalFromOtherComponentAndRate": {
      lines.push(
        ...pair(
          localizedText(
            parameters,
            "Direct mixture questions depend on the component share of the total mixture.",
            "प्रत्यक्ष मिश्रण वाले प्रश्न कुल मिश्रण में घटक के हिस्से पर आधारित होते हैं।",
            "ਸਿੱਧੇ ਮਿਸ਼ਰਣ ਵਾਲੇ ਪ੍ਰਸ਼ਨ ਕੁੱਲ ਮਿਸ਼ਰਣ ਵਿੱਚ ਘਟਕ ਦੇ ਹਿੱਸੇ ਤੇ ਆਧਾਰਿਤ ਹੁੰਦੇ ਹਨ।",
          ),
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(
          localizedText(
            parameters,
            `So the required result is ${renderedAnswer}.`,
            `अतः आवश्यक परिणाम ${renderedAnswer} है।`,
            `ਇਸ ਲਈ ਲੋੜੀਂਦਾ ਨਤੀਜਾ ${renderedAnswer} ਹੈ।`,
          ),
          parameters.language === "hi" ? `\\text{परिणाम}=${renderedAnswer}` : `\\text{ਨਤੀਜਾ}=${renderedAnswer}`,
        ),
      );
      break;
    }
    case "findFinalDryWeight":
    case "findWaterLostAfterDrying":
    case "findFinalVolumeAfterEvaporation":
    case "findEvaporatedAmount":
    case "findInitialWeightFromFinalDryWeight": {
      lines.push(
        ...pair(
          localizedText(
            parameters,
            "In drying and evaporation, the solid or solute remains unchanged; only the water part changes.",
            "सूखने और वाष्पीकरण में ठोस या विलेय भाग समान रहता है; केवल पानी वाला भाग बदलता है।",
            "ਸੁਕਾਉਣ ਅਤੇ ਬਾਫ਼ ਬਣਨ ਵਿੱਚ ਠੋਸ ਜਾਂ ਵਿੱਲੀਨ ਹਿੱਸਾ ਇੱਕੋ ਜਿਹਾ ਰਹਿੰਦਾ ਹੈ; ਸਿਰਫ਼ ਪਾਣੀ ਵਾਲਾ ਹਿੱਸਾ ਬਦਲਦਾ ਹੈ।",
          ),
          parameters.language === "hi" ? `\\text{स्थिर भाग}=${formatNumber(stableDryingPart(parameters, solver))}` : `\\text{ਸਥਿਰ ਭਾਗ}=${formatNumber(stableDryingPart(parameters, solver))}`,
        ),
        ...pair(
          localizedText(
            parameters,
            "Now use the new percentage composition to obtain the required quantity.",
            "अब नई प्रतिशत संरचना का उपयोग करके आवश्यक मात्रा ज्ञात कीजिए।",
            "ਹੁਣ ਨਵੀਂ ਪ੍ਰਤੀਸ਼ਤ ਬਣਤਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲੋੜੀਂਦੀ ਮਾਤਰਾ ਕੱਢੋ।",
          ),
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(
          localizedText(
            parameters,
            `So the required answer is ${renderedAnswer}.`,
            `अतः आवश्यक उत्तर ${renderedAnswer} है।`,
            `ਇਸ ਲਈ ਲੋੜੀਂਦਾ ਜਵਾਬ ${renderedAnswer} ਹੈ।`,
          ),
          parameters.language === "hi" ? `\\text{उत्तर}=${renderedAnswer}` : `\\text{ਜਵਾਬ}=${renderedAnswer}`,
        ),
      );
      break;
    }
    case "findDiscountAmount":
    case "findBillAfterDiscount":
    case "findTaxOrChargeAmount":
    case "findFinalBillAfterDiscountAndTax":
    case "findCommissionAmount": {
      lines.push(
        ...pair(
          localizedText(
            parameters,
            "Apply each billing percentage to the correct amount in the stated order.",
            "बिल से जुड़े प्रत्येक प्रतिशत को दिए गए क्रम में सही राशि पर लागू कीजिए।",
            "ਬਿਲ ਨਾਲ ਸੰਬੰਧਿਤ ਹਰ ਪ੍ਰਤੀਸ਼ਤ ਨੂੰ ਦਿੱਤੇ ਕ੍ਰਮ ਵਿੱਚ ਠੀਕ ਰਕਮ ਤੇ ਲਾਗੂ ਕਰੋ।",
          ),
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(
          localizedText(
            parameters,
            `So the required bill amount or charge is ${renderedAnswer}.`,
            `अतः आवश्यक बिल राशि या शुल्क ${renderedAnswer} है।`,
            `ਇਸ ਲਈ ਲੋੜੀਂਦੀ ਬਿਲ ਰਕਮ ਜਾਂ ਸ਼ੁਲਕ ${renderedAnswer} ਹੈ।`,
          ),
          parameters.language === "hi" ? `\\text{राशि}=${renderedAnswer}` : `\\text{ਰਕਮ}=${renderedAnswer}`,
        ),
      );
      break;
    }
    case "findPercentageErrorFromWrongAndCorrect":
    case "findCorrectValueFromOverstatement":
    case "findCorrectValueFromUnderstatement":
    case "findPercentageErrorOnBill":
    case "findActualValueFromMeasuredError": {
      const isDirectError =
        parameters.solveMode === "findPercentageErrorFromWrongAndCorrect" ||
        parameters.solveMode === "findPercentageErrorOnBill";
      lines.push(
        ...pair(
          localizedText(
            parameters,
            isDirectError
              ? "First find the absolute error, then compare it with the correct value."
              : "Use the stated percentage error to reverse the recorded value.",
            isDirectError
              ? "पहले निरपेक्ष त्रुटि ज्ञात कीजिए, फिर उसकी तुलना सही मान से कीजिए।"
              : "दिए गए प्रतिशत त्रुटि का उपयोग करके दर्ज मान को उलटिए।",
            isDirectError
              ? "ਪਹਿਲਾਂ ਪਰਮ ਗਲਤੀ ਕੱਢੋ, ਫਿਰ ਇਸ ਦੀ ਤੁਲਨਾ ਸਹੀ ਮਾਨ ਨਾਲ ਕਰੋ।"
              : "ਦਿੱਤੀ ਗਈ ਪ੍ਰਤੀਸ਼ਤ ਗਲਤੀ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਦਰਜ ਮਾਨ ਨੂੰ ਉਲਟੋ।",
          ),
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(
          localizedText(
            parameters,
            `So the required result is ${renderedAnswer}.`,
            `अतः आवश्यक परिणाम ${renderedAnswer} है।`,
            `ਇਸ ਲਈ ਲੋੜੀਂਦਾ ਨਤੀਜਾ ${renderedAnswer} ਹੈ।`,
          ),
          parameters.language === "hi" ? `\\text{परिणाम}=${renderedAnswer}` : `\\text{ਨਤੀਜਾ}=${renderedAnswer}`,
        ),
      );
      break;
    }
    case "findRemainingAfterOneRemoval":
    case "findRemainingAfterTwoSameRemovals":
    case "findRemainingAfterThreeSameRemovals":
    case "findRemainingAfterTwoDifferentRemovals":
    case "findTotalRemovedAfterTwoDifferentRemovals": {
      const afterFirst = Number(solver.evidence["afterFirst"] ?? NaN);
      const afterSecond = Number(solver.evidence["afterSecond"] ?? NaN);
      const remaining = Number(solver.evidence["remaining"] ?? NaN);
      lines.push(
        ...pair(
          localizedText(
            parameters,
            "Repeated reduction always acts on the current remainder, not on the original quantity again.",
            "बार-बार की गई कमी हमेशा वर्तमान शेष भाग पर लगती है, मूल मात्रा पर नहीं।",
            "ਦੁਹਰਾਈ ਗਈ ਘਟਾਉ ਹਮੇਸ਼ਾਂ ਮੌਜੂਦਾ ਬਚੀ ਮਾਤਰਾ ਤੇ ਲੱਗਦੀ ਹੈ, ਮੂਲ ਮਾਤਰਾ ਤੇ ਨਹੀਂ।",
          ),
          `\\frac{100-\\text{Rate}}{100}`,
        ),
      );
      if (Number.isFinite(afterFirst)) {
        lines.push(...pair(localizedText(parameters, "After the first reduction, we get the new remainder.", "पहली कमी के बाद नया शेष भाग मिलता है।", "ਪਹਿਲੀ ਘਟਾਉ ਤੋਂ ਬਾਅਦ ਨਵੀਂ ਬਚੀ ਮਾਤਰਾ ਮਿਲਦੀ ਹੈ।"), `${formatNumber(afterFirst)}`));
      }
      if (Number.isFinite(afterSecond)) {
        lines.push(...pair(localizedText(parameters, "After the second reduction, use the new remainder again.", "दूसरी कमी के बाद फिर से नया शेष भाग उपयोग कीजिए।", "ਦੂਜੀ ਘਟਾਉ ਤੋਂ ਬਾਅਦ ਨਵੀਂ ਬਚੀ ਮਾਤਰਾ ਨੂੰ ਫਿਰ ਵਰਤੋ।"), `${formatNumber(afterSecond)}`));
      } else if (
        parameters.solveMode !== "findRemainingAfterOneRemoval" &&
        Number.isFinite(remaining) &&
        parameters.solveMode !== "findTotalRemovedAfterTwoDifferentRemovals"
      ) {
        lines.push(...pair(localizedText(parameters, "After the repeated reduction, we get the final remainder.", "दोहराई गई कमी के बाद अंतिम शेष भाग मिलता है।", "ਦੁਹਰਾਈ ਘਟਾਉ ਤੋਂ ਬਾਅਦ ਅੰਤਿਮ ਬਚੀ ਮਾਤਰਾ ਮਿਲਦੀ ਹੈ।"), `${formatNumber(remaining)}`));
      }

      if (parameters.solveMode === "findTotalRemovedAfterTwoDifferentRemovals") {
        if (Number.isFinite(remaining)) {
          lines.push(...pair(localizedText(parameters, "After the second reduction, identify the quantity left.", "दूसरी कमी के बाद बची हुई मात्रा ज्ञात कीजिए।", "ਦੂਜੀ ਘਟਾਉ ਤੋਂ ਬਾਅਦ ਬਚੀ ਮਾਤਰਾ ਲੱਭੋ।"), `${formatNumber(remaining)}`));
        }
        lines.push(...pair(localizedText(parameters, "Now subtract the final remainder from the original quantity to get the total removed.", "अब कुल हटाई गई मात्रा पाने के लिए अंतिम शेष को मूल मात्रा से घटाइए।", "ਹੁਣ ਕੁੱਲ ਹਟਾਈ ਮਾਤਰਾ ਲੱਭਣ ਲਈ ਅੰਤਿਮ ਬਚੀ ਮਾਤਰਾ ਨੂੰ ਮੂਲ ਮਾਤਰਾ ਵਿੱਚੋਂ ਘਟਾਓ।"), String(solver.mathJax["core"] ?? "")));
      } else {
        lines.push(...pair(localizedText(parameters, "Now apply the final reduction step required in the question.", "अब प्रश्नानुसार अंतिम कमी वाला चरण लागू कीजिए।", "ਹੁਣ ਪ੍ਰਸ਼ਨ ਅਨੁਸਾਰ ਅੰਤਿਮ ਘਟਾਉ ਵਾਲਾ ਕਦਮ ਲਾਗੂ ਕਰੋ।"), String(solver.mathJax["core"] ?? "")));
      }

      lines.push(...pair(localizedText(parameters, `So the required remaining or used quantity is ${renderedAnswer}.`, `अतः आवश्यक शेष या प्रयुक्त मात्रा ${renderedAnswer} है।`, `ਇਸ ਲਈ ਲੋੜੀਂਦੀ ਬਚੀ ਜਾਂ ਵਰਤੀ ਮਾਤਰਾ ${renderedAnswer} ਹੈ।`), parameters.language === "hi" ? `\\text{मात्रा}=${renderedAnswer}` : `\\text{ਮਾਤਰਾ}=${renderedAnswer}`));
      break;
    }
  }

  const labels: Record<string, readonly [string, string]> = {
    "Savings rate": ["बचत प्रतिशत", "ਬਚਤ ਪ੍ਰਤੀਸ਼ਤ"],
    "Expenditure rate": ["व्यय प्रतिशत", "ਖਰਚ ਪ੍ਰਤੀਸ਼ਤ"],
    "Turnout rate": ["मतदान प्रतिशत", "ਮਤਦਾਨ ਪ੍ਰਤੀਸ਼ਤ"],
    "Total voters": ["कुल मतदाता", "ਕੁੱਲ ਮਤਦਾਤਾ"],
    "Votes polled": ["पड़े हुए वोट", "ਪਏ ਹੋਏ ਵੋਟ"],
    "Valid votes": ["वैध वोट", "ਵੈਧ ਵੋਟ"],
    "Stable part": ["स्थिर भाग", "ਸਥਿਰ ਭਾਗ"],
    "Unchanged solid or solute": ["अपरिवर्तित ठोस या विलेय", "ਅਣਬਦਲਿਆ ਠੋਸ ਜਾਂ ਘੁਲਿਆ ਪਦਾਰਥ"],
    "same before and after": ["पहले और बाद में समान", "ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਬਰਾਬਰ"],
    "Current quantity": ["वर्तमान मात्रा", "ਮੌਜੂਦਾ ਮਾਤਰਾ"],
    "Rate": ["प्रतिशत", "ਪ੍ਰਤੀਸ਼ਤ"],
    "Remainder after one step": ["एक चरण के बाद शेष", "ਇੱਕ ਪੜਾਅ ਤੋਂ ਬਾਅਦ ਬਾਕੀ"],
    "After first reduction": ["पहली कमी के बाद", "ਪਹਿਲੀ ਕਮੀ ਤੋਂ ਬਾਅਦ"],
    "After second reduction": ["दूसरी कमी के बाद", "ਦੂਜੀ ਕਮੀ ਤੋਂ ਬਾਅਦ"],
    "Final remainder": ["अंतिम शेष", "ਅੰਤਿਮ ਬਾਕੀ"],
    "Comparison": ["तुलना", "ਤੁਲਨਾ"],
    "Result": ["परिणाम", "ਨਤੀਜਾ"],
    "Answer": ["उत्तर", "ਜਵਾਬ"],
  };
  return lines.map(line => line.replace(/\\text\{([^}]+)\}/g, (match, label: string) => {
    const translated = labels[label]?.[parameters.language === "hi" ? 0 : 1];
    return translated ? `\\text{${translated}}` : match;
  }));
}

export function renderPct007Explanation(
  parameters: Pct007Parameters,
  solver: Pct007SolverResult,
  _graph: Pct007ReasoningGraph,
): Pct007Explanation {
  if (getPct007Extra(parameters.solveMode)) {
    return {
      explanationId: parameters.explanationId,
      lines: renderPct007ExtraLines(
        parameters.solveMode,
        parameters.variables as Record<string, number | string>,
        parameters.language as "en" | "hi" | "pa",
        solver.answer,
      ),
    };
  }
  if (parameters.solveMode === "findCaseletComparison") {
    return {
      explanationId: parameters.explanationId,
      lines: comparisonSteps(parameters, solver.evidence, false, formatNumber, mathJaxBlock),
    };
  }
  const worked = workedSolution(parameters, solver);
  if (worked) return { explanationId: parameters.explanationId, lines: worked };
  const localizedLines = renderLocalizedPct007Explanation(parameters, solver);
  if (localizedLines) {
    return {
      explanationId: parameters.explanationId,
      lines: localizedLines.map((line) => line.replace(/(ਹੈ|ਹਨ|है|हैं)।\s*(ਹੈ|ਹਨ|है|हैं)।/g, "$1।")),
    };
  }

  const lines: string[] = [];
  const renderedAnswer = cleanRenderedAnswer(solver.answer);

  switch (parameters.solveMode) {
    case "findRevisedValueAfterIncrease":
    case "findOriginalValueBeforeIncrease":
    case "findRevisedValueAfterDecrease":
    case "findUsedQuantityFromPercent":
    case "findRemainingQuantityFromPercent": {
      lines.push(
        ...pair(
          "Keep the stated quantity as the base and apply the percentage change shown in the question.",
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(`So the required quantity is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    }
    case "findComponentFromTotalAndRate":
    case "findOtherComponentFromTotalAndRate":
    case "findTotalFromComponentAndRate":
    case "findRateFromComponentAndTotal":
    case "findTotalFromOtherComponentAndRate": {
      lines.push(
        ...pair(
          "Direct mixture questions depend on the component share of the total mixture.",
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(`So the required result is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    }
    case "findFinalDryWeight":
    case "findWaterLostAfterDrying":
    case "findFinalVolumeAfterEvaporation":
    case "findEvaporatedAmount":
    case "findInitialWeightFromFinalDryWeight": {
      lines.push(
        ...pair(
          "In drying and evaporation, the solid or solute remains unchanged; only the water part changes.",
          `\\text{Unchanged solid or solute} = \\text{same before and after}`,
        ),
        ...pair("First express the unchanged solid or solute quantity.", `\\text{Stable part}=${formatNumber(stableDryingPart(parameters, solver))}`),
        ...pair("Now use the new percentage composition to obtain the required quantity.", String(solver.mathJax["core"] ?? "")),
        ...pair(`So the required answer is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    }
    case "findDiscountAmount":
    case "findBillAfterDiscount":
    case "findTaxOrChargeAmount":
    case "findFinalBillAfterDiscountAndTax":
    case "findCommissionAmount": {
      lines.push(
        ...pair(
          "Apply each billing percentage to the correct amount in the stated order.",
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(`So the required bill amount or charge is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    }
    case "findPercentageErrorFromWrongAndCorrect":
    case "findCorrectValueFromOverstatement":
    case "findCorrectValueFromUnderstatement":
    case "findPercentageErrorOnBill":
    case "findActualValueFromMeasuredError": {
      const isDirectError =
        parameters.solveMode === "findPercentageErrorFromWrongAndCorrect" ||
        parameters.solveMode === "findPercentageErrorOnBill";
      lines.push(
        ...pair(
          isDirectError
            ? "First find the absolute error, then compare it with the correct value."
            : "Use the stated percentage error to reverse the recorded value.",
          String(solver.mathJax["core"] ?? ""),
        ),
        ...pair(`So the required result is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`),
      );
      break;
    }
    case "findRemainingAfterOneRemoval":
    case "findRemainingAfterTwoSameRemovals":
    case "findRemainingAfterThreeSameRemovals":
    case "findRemainingAfterTwoDifferentRemovals":
    case "findTotalRemovedAfterTwoDifferentRemovals": {
      const afterFirst = Number(solver.evidence["afterFirst"] ?? NaN);
      const afterSecond = Number(solver.evidence["afterSecond"] ?? NaN);
      const remaining = Number(solver.evidence["remaining"] ?? NaN);
      lines.push(
        ...pair(
          "Repeated reduction always acts on the current remainder, not on the original quantity again.",
          `\\text{Remainder after one step} = \\text{Current quantity}\\times\\frac{100-\\text{Rate}}{100}`,
        ),
      );
      if (Number.isFinite(afterFirst)) {
        lines.push(...pair("After the first reduction, we get the new remainder.", `\\text{After first reduction}=${formatNumber(afterFirst)}`));
      }
      if (Number.isFinite(afterSecond)) {
        lines.push(...pair("After the second reduction, use the new remainder again.", `\\text{After second reduction}=${formatNumber(afterSecond)}`));
      } else if (
        parameters.solveMode !== "findRemainingAfterOneRemoval" &&
        Number.isFinite(remaining) &&
        parameters.solveMode !== "findTotalRemovedAfterTwoDifferentRemovals"
      ) {
        lines.push(...pair("After the repeated reduction, we get the final remainder.", `\\text{Final remainder}=${formatNumber(remaining)}`));
      }

      if (parameters.solveMode === "findTotalRemovedAfterTwoDifferentRemovals") {
        if (Number.isFinite(remaining)) {
          lines.push(...pair("After the second reduction, identify the quantity left.", `\\text{Final remainder}=${formatNumber(remaining)}`));
        }
        lines.push(...pair("Now subtract the final remainder from the original quantity to get the total removed.", String(solver.mathJax["core"] ?? "")));
      } else {
        lines.push(...pair("Now apply the final reduction step required in the question.", String(solver.mathJax["core"] ?? "")));
      }

      lines.push(...pair(`So the required remaining or used quantity is ${renderedAnswer}.`, `\\text{Answer}=${renderedAnswer}`));
      break;
    }
  }

  return {
    explanationId: parameters.explanationId,
    lines,
  };
}
