import { getFractionEquivalent } from "../../../../../../shared/percentage/fraction-equivalent-service";
import { formatNumber as f, mathJaxBlock, stagePercent } from "./math";
import type { Pct005Explanation, Pct005Parameters, Pct005ReasoningGraph, Pct005SolverResult } from "./types";

export function renderPct005Explanation(
  parameters: Pct005Parameters,
  solver: Pct005SolverResult,
  _graph: Pct005ReasoningGraph,
): Pct005Explanation {
  const { taskKind, language, variables: v, explanationId } = parameters;
  const lines: string[] = [];
  const step = (en: string, hi: string, pa: string, math: string) =>
    lines.push(language === "hi" ? hi : language === "pa" ? pa : en, mathJaxBlock(math));
  const evidence = (key: string) => Number(solver.evidence[key]);
  const show = (n: number) => (v["valuePrefix"] ? "₹" : "") + f(n);
  const result = Number(solver.numericAnswer);
  const fraction = (percent: number) => String.raw`\frac{${f(percent)}}{100}`;

  if (taskKind === "comparativeSuccessiveChange") {
    for (const side of ["A", "B"]) {
      const name = v["label" + side];
      const start = Number(v["original" + side]);
      const share = (i: number) => stagePercent(
        v["direction" + side + i] === "decrease" ? "decrease" : "increase", Number(v["rate" + side + i]),
      );
      const middle = start * share(1) / 100;
      const final = evidence("final" + side);
      step(`For ${name}, the first change leaves ${f(share(1))}% of ${show(start)}.`,
        `${name} के लिए पहले बदलाव के बाद ${show(start)} का ${f(share(1))}% मिलता है।`,
        `${name} ਲਈ ਪਹਿਲੀ ਤਬਦੀਲੀ ਤੋਂ ਬਾਅਦ ${show(start)} ਦਾ ${f(share(1))}% ਮਿਲਦਾ ਹੈ।`,
        String.raw`${f(start)}\times${fraction(share(1))}=${f(middle)}`);
      step(`Use ${show(middle)} as the base for the second change in ${name}.`,
        `${name} में दूसरे बदलाव का आधार ${show(middle)} है।`,
        `${name} ਵਿੱਚ ਦੂਜੀ ਤਬਦੀਲੀ ਦਾ ਆਧਾਰ ${show(middle)} ਹੈ।`,
        String.raw`${f(middle)}\times${fraction(share(2))}=${f(final)}`);
    }
    const a = evidence("finalA"), b = evidence("finalB");
    step("Subtract the smaller final value from the larger one.",
      `अब दोनों मान ${show(a)} और ${show(b)} हैं। अंतर के लिए बड़े मान से छोटा मान घटाएँ।`, `ਹੁਣ ਦੋਵੇਂ ਮਾਨ ${show(a)} ਅਤੇ ${show(b)} ਹਨ। ਫ਼ਰਕ ਲਈ ਵੱਡੇ ਮਾਨ ਵਿੱਚੋਂ ਛੋਟਾ ਮਾਨ ਘਟਾਓ।`,
      `${f(Math.max(a,b))}-${f(Math.min(a,b))}=${f(result)}`);
    return { explanationId, lines };
  }

  const a = evidence("stage1Percent"), b = evidence("stage2Percent");
  const change = (share: number) => String.raw`100\%${share < 100 ? "-" : "+"}${f(Math.abs(share-100))}\%=${f(share)}\%`;
  if (taskKind === "reverseSuccessiveChange") {
    const end = Number(v["finalValue"]);
    const middle = end * 100 / b;
    step(`Work backwards. The final ${show(end)} represents ${f(b)}% of the value just before the second change.`,
      `अंतिम मान ${show(end)} दूसरे बदलाव से ठीक पहले के मान का ${f(b)}% है।`,
      `ਅੰਤਿਮ ਮਾਨ ${show(end)} ਦੂਜੀ ਤਬਦੀਲੀ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਦੇ ਮਾਨ ਦਾ ${f(b)}% ਹੈ।`, change(b));
    step("Divide by the second multiplier to undo that change.", `${show(end)} को ${f(b)} से भाग देने पर 1% मिलेगा। इसे 100 से गुणा करने पर दूसरे बदलाव से ठीक पहले का मान मिलेगा।`,
      `${show(end)} ਨੂੰ ${f(b)} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ 1% ਮਿਲੇਗਾ। ਇਸ ਨੂੰ 100 ਨਾਲ ਗੁਣਾ ਕਰਨ ਉੱਤੇ ਦੂਜੀ ਤਬਦੀਲੀ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਦਾ ਮਾਨ ਮਿਲੇਗਾ।`,
      String.raw`${f(end)}\times\frac{100}{${f(b)}}=${f(middle)}`);
    step(`Since ${show(middle)} is ${f(a)}% of the original, scale it back to 100%.`,
      `${show(middle)} मूल मान का ${f(a)}% है। इससे पूरा मान निकालें।`,
      `${show(middle)} ਮੁੱਢਲੇ ਮਾਨ ਦਾ ${f(a)}% ਹੈ। ਇਸ ਤੋਂ ਪੂਰਾ ਮਾਨ ਕੱਢੋ।`,
      String.raw`${f(middle)}\times\frac{100}{${f(a)}}=${f(result)}`);
  } else if (taskKind === "netPercentageChange" || taskKind === "equivalentSingleMultiplier") {
    const end = a*b/100;
    step("Start with 100 so each unit represents one percent of the original.",
      "मूल मान 100 मानें। तब हर इकाई मूल मान का एक प्रतिशत है।",
      "ਮੁੱਢਲਾ ਮਾਨ 100 ਮੰਨੋ। ਫਿਰ ਹਰ ਇਕਾਈ ਮੁੱਢਲੇ ਮਾਨ ਦਾ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਹੈ।",change(a));
    step(`The second change applies to ${f(a)}. Take ${f(b)}% of that value.`,
      `दूसरे बदलाव का आधार ${f(a)} है। इसका ${f(b)}% निकालें।`,
      `ਦੂਜੀ ਤਬਦੀਲੀ ਦਾ ਆਧਾਰ ${f(a)} ਹੈ। ਇਸ ਦਾ ${f(b)}% ਕੱਢੋ।`,
      String.raw`${f(a)}\times${fraction(b)}=${f(end)}`);
    if (taskKind === "netPercentageChange") {
      step(`Compare ${f(end)} with the starting 100. A negative difference means a decrease.`,
        `${f(end)} की तुलना शुरुआती 100 से करें। ऋणात्मक अंतर कमी दिखाता है।`,
        `${f(end)} ਦੀ ਤੁਲਨਾ ਸ਼ੁਰੂ ਦੇ 100 ਨਾਲ ਕਰੋ। ਰਿਣਾਤਮਕ ਫ਼ਰਕ ਕਮੀ ਦਰਸਾਉਂਦਾ ਹੈ।`,
        String.raw`${f(end)}\%-100\%=${f(result)}\%`);
    } else {
      step("Divide the final value by the starting value to get the single multiplier.",
        `पहले 100 थे और अब ${f(end)} हैं। ${f(end)} को 100 से भाग देने पर पता चलेगा कि नया मान मूल का कितने गुना है।`,
        `ਪਹਿਲਾਂ 100 ਸਨ ਤੇ ਹੁਣ ${f(end)} ਹਨ। ${f(end)} ਨੂੰ 100 ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਨਵਾਂ ਮਾਨ ਮੁੱਢਲੇ ਮਾਨ ਦਾ ਕਿੰਨਾ ਗੁਣਾ ਹੈ।`,
        String.raw`\frac{${f(end)}}{100}=${f(result)}`);
    }
  } else {
    const shares = v["stageCount"] ? String(solver.evidence["stagePercents"]).split(",").map(Number) : [a,b];
    let base = Number(v["originalValue"]);
    step(`The first change takes ${show(base)} to ${f(a)}% of its starting value.`,
      `पहले बदलाव के बाद ${show(base)} का ${f(a)}% मिलेगा।`,
      `ਪਹਿਲੀ ਤਬਦੀਲੀ ਤੋਂ ਬਾਅਦ ${show(base)} ਦਾ ${f(a)}% ਮਿਲੇਗਾ।`,change(a));
    for (const [i, share] of shares.entries()) {
      const next = i === shares.length - 1 ? result : base * share / 100;
      const simple = getFractionEquivalent(f(share) + "%");
      const factor = simple ? String.raw`\frac{${simple.split("/")[0]}}{${simple.split("/")[1]}}` : fraction(share);
      step(i === 0 ? `Multiply ${show(base)} by the fraction for ${f(share)}%.` :
        `The ${f(Math.abs(share-100))}% ${share < 100 ? "decrease" : "increase"} applies to ${show(base)}, giving ${show(next)}.`,
        i === 0 ? `${show(base)} का ${f(share)}% निकालें।` :
        `अब ${show(base)} में ${f(Math.abs(share-100))}% की ${share < 100 ? "कमी" : "वृद्धि"} से ${show(next)} मिलता है।`,
        i === 0 ? `${show(base)} ਦਾ ${f(share)}% ਕੱਢੋ।` :
        `ਹੁਣ ${show(base)} ਵਿੱਚ ${f(Math.abs(share-100))}% ${share < 100 ? "ਦੀ ਕਮੀ" : "ਦੇ ਵਾਧੇ"} ਨਾਲ ${show(next)} ਮਿਲਦਾ ਹੈ।`,
        String.raw`${f(base)}\times${factor}=${f(next)}`);
      base = next;
    }
  }
  return { explanationId, lines };
}
