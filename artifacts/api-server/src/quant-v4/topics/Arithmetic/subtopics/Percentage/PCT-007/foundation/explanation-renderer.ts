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

function renderLocalizedPct007Explanation(p: Pct007Parameters, solver: Pct007SolverResult): string[] | null {
  if (p.language === "en") return null;
  const lines: string[] = [];
  const step = (hi: string, pa: string, formula: string) =>
    lines.push(...pair(p.language === "hi" ? hi : pa, formula));
  const v = (key: string) => asNumber(p, key);
  const f = formatNumber;
  const mode = p.solveMode;
  const total = v("totalValue");
  const base = v("baseValue");
  const known = v("value1");
  const r = v("percentageRate");
  const core = String(solver.mathJax["core"]);
  const result = f(Number(solver.numericAnswer));
  const part = (amount: number, share: number) =>
    `${f(amount)}\\times\\frac{${f(share)}}{100}=${f(amount * share / 100)}`;
  const onePercent = (amount: number) => step(
    `${f(amount)} का 1% जानने के लिए इसे 100 से भाग दें।`,
    `${f(amount)} ਦਾ 1% ਕੱਢਣ ਲਈ ਇਸ ਨੂੰ 100 ਨਾਲ ਭਾਗ ਦਿਓ।`,
    `${f(amount)}\\div100=${f(amount / 100)}`);

  switch (mode) {
    case "findRevisedValueAfterIncrease":
    case "findOriginalValueBeforeIncrease":
    case "findRevisedValueAfterDecrease":
    case "findRemainingQuantityFromPercent":
    case "findRemainingAfterOneRemoval": {
      const reverse = mode === "findOriginalValueBeforeIncrease";
      const rise = reverse || mode === "findRevisedValueAfterIncrease";
      const share = rise ? 100 + r : 100 - r;
      step(rise ? `हर 100 में ${r} जुड़ते हैं। इसलिए नया मान मूल मान का ${share}% है।`
        : `हर 100 में से ${r} कम होने पर ${share} बचते हैं।`,
        rise ? `ਹਰ 100 ਵਿੱਚ ${r} ਹੋਰ ਜੁੜਦੇ ਹਨ। ਇਸ ਲਈ ਨਵਾਂ ਮਾਨ ਮੂਲ ਮਾਨ ਦਾ ${share}% ਹੈ।`
        : `ਹਰ 100 ਵਿੱਚੋਂ ${r} ਘਟਣ ਮਗਰੋਂ ${share} ਬਚਦੇ ਹਨ।`,
        `100${rise ? "+" : "-"}${r}=${share}`);
      if (reverse) {
        step(`${known} बढ़ने के बाद का मान है। यह ${share}% है, इसलिए 100% निकालने के लिए इसे ${share} से भाग देकर 100 से गुणा करें।`,
          `ਵਾਧੇ ਤੋਂ ਬਾਅਦ ਦਾ ਮਾਨ ${known} ਹੈ। ਇਹ ${share}% ਹੈ। 100% ਕੱਢਣ ਲਈ ਇਸ ਨੂੰ ${share} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`, core);
      } else {
        step(`शुरुआती मान ${total} था। इसका ${share}% निकालने पर ${result} मिलता है।`,
          `ਸ਼ੁਰੂ ਵਿੱਚ ਮਾਨ ${total} ਸੀ। ਇਸ ਦਾ ${share}% ਕੱਢਣ ਨਾਲ ${result} ਮਿਲਦਾ ਹੈ।`, core);
      }
      break;
    }
    case "findUsedQuantityFromPercent":
    case "findComponentFromTotalAndRate": {
      const rate = mode === "findUsedQuantityFromPercent" ? r : v("componentRate");
      onePercent(total);
      step(`हमें ${total} का ${rate}% चाहिए। एक प्रतिशत के मान को ${rate} से गुणा करें।`,
        `ਸਾਨੂੰ ${total} ਦਾ ${rate}% ਚਾਹੀਦਾ ਹੈ। ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਦੇ ਮਾਨ ਨੂੰ ${rate} ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        `${f(total / 100)}\\times${rate}=${result}`);
      break;
    }
    case "findOtherComponentFromTotalAndRate":
    case "findTotalFromOtherComponentAndRate": {
      const rate = v("componentRate");
      const share = 100 - rate;
      step(`पहले पदार्थ का हिस्सा ${rate}% है। बाकी पदार्थ का हिस्सा 100% में से ${rate}% घटाकर मिलेगा।`,
        `ਪਹਿਲੇ ਪਦਾਰਥ ਦਾ ਹਿੱਸਾ ${rate}% ਹੈ। ਬਾਕੀ ਪਦਾਰਥ ਦਾ ਹਿੱਸਾ 100% ਵਿੱਚੋਂ ${rate}% ਘਟਾ ਕੇ ਮਿਲੇਗਾ।`,
        `100-${rate}=${share}`);
      if (mode === "findOtherComponentFromTotalAndRate") {
        step(`कुल मात्रा ${total} है। दूसरे पदार्थ की मात्रा के लिए इसका ${share}% निकालें।`,
          `ਕੁੱਲ ਮਾਤਰਾ ${total} ਹੈ। ਦੂਜੇ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਲਈ ਇਸ ਦਾ ${share}% ਕੱਢੋ।`, part(total, share));
      } else {
        step(`दूसरे पदार्थ की मात्रा ${known} है। यह ${share}% है, इसलिए पूरे मिश्रण के लिए 100% का मान निकालें।`,
          `ਦੂਜੇ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ${known} ਹੈ। ਇਹ ${share}% ਹੈ, ਇਸ ਲਈ ਪੂਰੇ ਮਿਸ਼ਰਣ ਲਈ 100% ਦਾ ਮਾਨ ਕੱਢੋ।`, core);
      }
      break;
    }
    case "findTotalFromComponentAndRate": {
      const rate = v("componentRate");
      step(`मिश्रण का ${rate}% भाग ${known} है। इसे ${rate} से भाग देकर 1% का मान निकालें।`,
        `ਮਿਸ਼ਰਣ ਦਾ ${rate}% ਹਿੱਸਾ ${known} ਹੈ। ਇਸ ਨੂੰ ${rate} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 1% ਦਾ ਮਾਨ ਕੱਢੋ।`,
        `1\\%\\longrightarrow\\frac{${known}}{${rate}}`);
      step(`ऐसे 100 हिस्से मिलाकर पूरे मिश्रण की मात्रा ${result} होगी।`,
        `ਅਜਿਹੇ 100 ਹਿੱਸੇ ਮਿਲਾ ਕੇ ਪੂਰੇ ਮਿਸ਼ਰਣ ਦੀ ਮਾਤਰਾ ${result} ਹੋਵੇਗੀ।`, core);
      break;
    }
    case "findRateFromComponentAndTotal":
      step(`कुल ${total} में से ${known} एक पदार्थ की मात्रा है। इसका हिस्सा भिन्न में लिखें।`,
        `ਕੁੱਲ ${total} ਵਿੱਚੋਂ ${known} ਇੱਕ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਹੈ। ਇਸ ਦਾ ਹਿੱਸਾ ਭਿੰਨ ਵਿੱਚ ਲਿਖੋ।`,
        `\\frac{${known}}{${total}}`);
      step(`हर 100 में इस पदार्थ की मात्रा जानने के लिए ${known} को ${total} से भाग देकर 100 से गुणा करें।`,
        `ਹਰ 100 ਵਿੱਚ ਇਸ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਜਾਣਨ ਲਈ ${known} ਨੂੰ ${total} ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`, core);
      break;
    case "findFinalDryWeight":
    case "findWaterLostAfterDrying":
    case "findFinalVolumeAfterEvaporation":
    case "findEvaporatedAmount":
    case "findInitialWeightFromFinalDryWeight": {
      const reverse = mode === "findInitialWeightFromFinalDryWeight";
      const volume = mode === "findFinalVolumeAfterEvaporation" || mode === "findEvaporatedAmount";
      const start = reverse ? known : base;
      const oldShare = volume ? v("oldRate") : 100 - v(reverse ? "dryWaterRate" : "waterRate");
      const newShare = volume ? v("newRate") : 100 - v(reverse ? "waterRate" : "dryWaterRate");
      const fixed = start * oldShare / 100;
      const other = fixed * 100 / newShare;
      if (volume) {
        step(`केवल पानी भाप बनकर निकलता है। इसलिए ${start} लीटर में घुले पदार्थ की मात्रा पहले की तरह ही रहेगी।`,
          `ਸਿਰਫ਼ ਪਾਣੀ ਭਾਫ਼ ਬਣ ਕੇ ਨਿਕਲਦਾ ਹੈ। ਇਸ ਲਈ ${start} ਲੀਟਰ ਵਿੱਚ ਘੁਲੇ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਉਹੀ ਰਹੇਗੀ।`, part(start, oldShare));
        step(`अब यही ${f(fixed)} लीटर बचे हुए घोल का ${newShare}% है। इससे बचे घोल का आयतन निकालें।`,
          `ਹੁਣ ਇਹੀ ${f(fixed)} ਲੀਟਰ ਬਚੇ ਘੋਲ ਦਾ ${newShare}% ਹੈ। ਇਸ ਤੋਂ ਬਚੇ ਘੋਲ ਦਾ ਆਇਤਨ ਕੱਢੋ।`,
          `${f(fixed)}\\times\\frac{100}{${newShare}}=${f(other)}`);
      } else {
        step(`${start} किलोग्राम में ${100-oldShare}% पानी है। बाकी ${oldShare}% ठोस हिस्सा है, जिसका भार सूखने पर भी वही रहता है।`,
          `${start} ਕਿਲੋਗ੍ਰਾਮ ਵਿੱਚ ${100-oldShare}% ਪਾਣੀ ਹੈ। ਬਾਕੀ ${oldShare}% ਠੋਸ ਹਿੱਸਾ ਹੈ ਜਿਸ ਦਾ ਭਾਰ ਸੁੱਕਣ ਮਗਰੋਂ ਵੀ ਉਹੀ ਰਹਿੰਦਾ ਹੈ।`, part(start, oldShare));
        step(`यही ${f(fixed)} किलोग्राम ${reverse ? "शुरुआती" : "अंतिम"} भार का ${newShare}% है। इससे पूरा भार निकालें।`,
          `ਇਹੀ ${f(fixed)} ਕਿਲੋਗ੍ਰਾਮ ${reverse ? "ਸ਼ੁਰੂਆਤੀ" : "ਅੰਤਿਮ"} ਭਾਰ ਦਾ ${newShare}% ਹੈ। ਇਸ ਤੋਂ ਪੂਰਾ ਭਾਰ ਕੱਢੋ।`,
          `${f(fixed)}\\times\\frac{100}{${newShare}}=${f(other)}`);
      }
      if (mode === "findWaterLostAfterDrying" || mode === "findEvaporatedAmount") {
        step(`शुरू में ${start} था और अब ${f(other)} बचा है। दोनों का अंतर निकले हुए पानी की मात्रा है।`,
          `ਸ਼ੁਰੂ ਵਿੱਚ ${start} ਸੀ ਤੇ ਹੁਣ ${f(other)} ਬਚਿਆ ਹੈ। ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਨਿਕਲੇ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਹੈ।`, core);
      }
      break;
    }
    case "findFinalBillAfterDiscountAndTax": {
      const price = f(Number(solver.evidence["afterDiscount"]));
      step(`${v("rate1")}% छूट के बाद ₹${base} का ${100-v("rate1")}% देना है।`,
        `${v("rate1")}% ਛੋਟ ਤੋਂ ਬਾਅਦ ₹${base} ਦਾ ${100-v("rate1")}% ਦੇਣਾ ਹੈ।`, part(base,100-v("rate1")));
      step(`${v("rate2")}% कर अब ₹${price} पर लगेगा। बिल में यह कर जोड़ें।`,
        `${v("rate2")}% ਟੈਕਸ ਹੁਣ ₹${price} ਉੱਤੇ ਲੱਗੇਗਾ। ਬਿੱਲ ਵਿੱਚ ਇਹ ਟੈਕਸ ਜੋੜੋ।`, core);
      break;
    }
    case "findBillAfterDiscount": {
      const rate = v("discountRate");
      step(`${rate}% छूट का अर्थ है कि कीमत का ${100-rate}% देना होगा।`,
        `${rate}% ਛੋਟ ਮਿਲਣ ਉੱਤੇ ਕੀਮਤ ਦਾ ${100-rate}% ਦੇਣਾ ਪਵੇਗਾ।`, `100-${rate}=${100-rate}`);
      step(`₹${base} का ${100-rate}% ही भुगतान की राशि है।`,
        `₹${base} ਦਾ ${100-rate}% ਹੀ ਭੁਗਤਾਨ ਦੀ ਰਕਮ ਹੈ।`, core);
      break;
    }
    case "findDiscountAmount":
    case "findTaxOrChargeAmount":
    case "findCommissionAmount": {
      const tax = mode === "findTaxOrChargeAmount";
      const discount = mode === "findDiscountAmount";
      const rate = tax ? r : v(discount ? "discountRate" : "commissionRate");
      onePercent(base);
      step(`${tax ? "कर" : discount ? "छूट" : "कमीशन"} की दर ${rate}% है। इसलिए ₹${base} का ${rate}% निकालें।`,
        `${tax ? "ਟੈਕਸ" : discount ? "ਛੋਟ" : "ਕਮਿਸ਼ਨ"} ਦੀ ਦਰ ${rate}% ਹੈ। ਇਸ ਲਈ ₹${base} ਦਾ ${rate}% ਕੱਢੋ।`, core);
      break;
    }
    case "findPercentageErrorFromWrongAndCorrect":
    case "findPercentageErrorOnBill": {
      const correct = v("correctValue"), wrong = v("wrongValue");
      step(`सही मान ${correct} और दर्ज मान ${wrong} के बीच का अंतर ही गलती की मात्रा है।`,
        `ਸਹੀ ਮਾਨ ${correct} ਤੇ ਦਰਜ ਮਾਨ ${wrong} ਦਾ ਫ਼ਰਕ ਹੀ ਗ਼ਲਤੀ ਦੀ ਮਾਤਰਾ ਹੈ।`,
        `${Math.max(correct,wrong)}-${Math.min(correct,wrong)}=${f(Math.abs(wrong-correct))}`);
      step(`गलती का प्रतिशत हमेशा सही मान ${correct} के आधार पर निकालें।`,
        `ਗ਼ਲਤੀ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਸਹੀ ਮਾਨ ${correct} ਦੇ ਆਧਾਰ ਉੱਤੇ ਕੱਢੋ।`, core);
      break;
    }
    case "findCorrectValueFromOverstatement":
    case "findActualValueFromMeasuredError":
    case "findCorrectValueFromUnderstatement": {
      const less = mode === "findCorrectValueFromUnderstatement";
      const rate = less ? 100-r : 100+r;
      step(`सही मान 100 मानें। ${r}% ${less ? "कम" : "अधिक"} दर्ज होने पर यह ${rate} दिखेगा।`,
        `ਸਹੀ ਮਾਨ 100 ਮੰਨੋ। ${r}% ${less ? "ਘੱਟ" : "ਵੱਧ"} ਦਰਜ ਹੋਣ ਉੱਤੇ ਇਹ ${rate} ਦਿਸੇਗਾ।`,
        `100${less ? "-" : "+"}${r}=${rate}`);
      step(`दर्ज मान ${v("wrongValue")} सही मान का ${rate}% है। सही मान पाने के लिए 100% निकालें।`,
        `ਦਰਜ ਮਾਨ ${v("wrongValue")} ਸਹੀ ਮਾਨ ਦਾ ${rate}% ਹੈ। ਸਹੀ ਮਾਨ ਲਈ 100% ਕੱਢੋ।`, core);
      break;
    }
    case "findRemainingAfterTwoSameRemovals":
    case "findRemainingAfterThreeSameRemovals":
    case "findRemainingAfterTwoDifferentRemovals":
    case "findTotalRemovedAfterTwoDifferentRemovals": {
      const first = v("rate1") || r, second = v("rate2") || r;
      const once = Number(solver.evidence["afterFirst"]);
      step(`पहली बार ${first}% निकालने पर ${total} का ${100-first}% बचता है।`,
        `ਪਹਿਲੀ ਵਾਰ ${first}% ਕੱਢਣ ਮਗਰੋਂ ${total} ਦਾ ${100-first}% ਬਚਦਾ ਹੈ।`, part(total,100-first));
      step(`दूसरी बार ${second}% बचे हुए ${f(once)} में से निकलता है। इसलिए अब ${f(once)} का ${100-second}% बचता है।`,
        `ਦੂਜੀ ਵਾਰ ${second}% ਬਚੇ ਹੋਏ ${f(once)} ਵਿੱਚੋਂ ਨਿਕਲਦਾ ਹੈ। ਇਸ ਲਈ ਹੁਣ ${f(once)} ਦਾ ${100-second}% ਬਚਦਾ ਹੈ।`, part(once,100-second));
      if (mode === "findRemainingAfterThreeSameRemovals") {
        const twice = f(Number(solver.evidence["afterSecond"]));
        step(`तीसरी बार ${twice} में से ${r}% निकालें। शेष ${100-r}% ही अंतिम मात्रा है।`,
          `ਤੀਜੀ ਵਾਰ ${twice} ਵਿੱਚੋਂ ${r}% ਕੱਢੋ। ਬਾਕੀ ${100-r}% ਹੀ ਅੰਤਿਮ ਮਾਤਰਾ ਹੈ।`, core);
      } else if (mode === "findTotalRemovedAfterTwoDifferentRemovals") {
        step(`कुल निकाली गई मात्रा के लिए ${total} में से बचे हुए ${solver.evidence["remaining"]} घटाएँ।`,
          `ਕੁੱਲ ਕੱਢੀ ਮਾਤਰਾ ਲਈ ${total} ਵਿੱਚੋਂ ਬਚੇ ਹੋਏ ${solver.evidence["remaining"]} ਘਟਾਓ।`, core);
      }
      break;
    }
    default: return null;
  }
  return lines;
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
