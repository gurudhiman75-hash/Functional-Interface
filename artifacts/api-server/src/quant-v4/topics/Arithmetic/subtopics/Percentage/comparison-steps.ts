// Share the calculation across standalone and caselet comparisons. Names
// come from the localized parameters, amounts from the solver's evidence.
export function comparisonSteps(
  p: { language: string; solveMode: string; variables: Record<string, unknown> },
  evidence: Record<string, unknown>,
  change: boolean,
  format: (n: number) => string,
  block: (expression: string) => string,
) {
  const v = p.variables;
  const steps: string[] = [];
  const step = (en: string, hi: string, pa: string, math: string) =>
    steps.push(p.language === "hi" ? hi : p.language === "pa" ? pa : en, block(math));
  const values = [1, 2].map(i => Number(evidence[(change ? "final" : "actual") + i]));
  const show = (n: number) => (v["valuePrefix"] ? "₹" : "") + format(n);
  for (const [index, result] of values.entries()) {
    const name = v[index === 0 ? "subjectA" : "subjectB"];
    const base = Number(v[(change ? "value" : "baseValue") + (index + 1)]);
    const rate = Number(v["rate" + (index + 1)]);
    const share = change ? 100 + (result < base ? -rate : rate) : rate;
    const expression = String.raw`${format(base)}\times\frac{${format(share)}}{100}=${format(result)}`;
    if (change) {
      step(`For ${name}, a ${rate}% ${result < base ? "decrease" : "rise"} gives ${share}% of ${show(base)}.`,
        `${name} के लिए ${rate}% की ${result < base ? "कमी" : "वृद्धि"} के बाद ${show(base)} का ${share}% मिलता है।`,
        `${name} ਲਈ ${rate}% ${result < base ? "ਦੀ ਕਮੀ" : "ਦੇ ਵਾਧੇ"} ਤੋਂ ਬਾਅਦ ${show(base)} ਦਾ ${share}% ਮਿਲਦਾ ਹੈ।`, expression);
    } else {
      step(`For ${name}, take ${rate}% of ${show(base)}.`,
        `${name} के लिए ${show(base)} का ${rate}% निकालें।`,`${name} ਲਈ ${show(base)} ਦਾ ${rate}% ਕੱਢੋ।`,expression);
    }
  }
  const high = Math.max(...values), low = Math.min(...values);
  const gap = Number(evidence["difference"]);
  const winner = v[values[0] === high ? "subjectA" : "subjectB"];
  step(gap ? `The higher value is ${show(high)} for ${winner}. The difference is ${show(gap)}.` : "Both values are equal.",
    gap ? `${winner} का मान ${show(high)} अधिक है। दोनों मानों में ${show(gap)} का अंतर है।` : "दोनों मान बराबर हैं।",
    gap ? `${winner} ਦਾ ਮਾਨ ${show(high)} ਵੱਡਾ ਹੈ। ਦੋਵਾਂ ਮਾਨਾਂ ਵਿੱਚ ${show(gap)} ਦਾ ਫ਼ਰਕ ਹੈ।` : "ਦੋਵੇਂ ਮਾਨ ਬਰਾਬਰ ਹਨ।",
    `${format(high)}-${format(low)}=${format(gap)}`);
  if (p.solveMode === "crossBasePercentMore") {
    step(`The question asks how much larger the higher value is, so divide the gap by the lower value, ${show(low)}.`,
      `बड़ा मान कितने प्रतिशत अधिक है, यह जानने के लिए अंतर को छोटे मान ${show(low)} से भाग दें।`,
      `ਵੱਡਾ ਮਾਨ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ, ਇਹ ਜਾਣਨ ਲਈ ਫ਼ਰਕ ਨੂੰ ਛੋਟੇ ਮਾਨ ${show(low)} ਨਾਲ ਭਾਗ ਦਿਓ।`,
      String.raw`\frac{${format(gap)}}{${format(low)}}\times100\approx${format(Number(evidence["percent"]))}\%`);
  }
  return steps;
}
