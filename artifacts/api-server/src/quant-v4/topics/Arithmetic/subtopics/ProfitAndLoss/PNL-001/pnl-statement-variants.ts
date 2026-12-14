import { localizePnl001StandaloneChoice } from "./pnl-standalone-native-localizer-v2";
import { stemHash } from "./pnl-authored-stem-variants";

// The canonical proof establishes claim 2. Move the claim and its references
// together, leaving the independently shuffled option order intact.
export function varyStatements<T extends Record<string, any>>(pkg: T): T {
  const id = Number(pkg.questionLanguageId.slice(-3));
  if (![67, 70, 90, 117, 147, 184].includes(id)) return pkg;
  const { language, parameters } = pkg;
  const choose = (en: string, hi: string, pa: string) =>
    language === "hi" ? hi : language === "pa" ? pa : en;
  const count = id === 67 || id === 90 ? 2 : 3;
  const position = 1 + stemHash(parameters.seed + ":" + id + ":claims") % count;
  let stem: string = pkg.stem;
  const variables = { ...parameters.variables };
  const lines: string[] = [...pkg.explanation.lines];
  let choice: string;
  if (id === 70) {
    if (position === 3) return pkg;
    // Put all three necessary facts together. The remaining statement
    // still gives a relevant fact but cannot determine a discount alone.
    const { statementOne, statementTwo } = variables;
    const complete = statementOne + " " + statementTwo;
    if (position === 1) variables.statementOne = complete;
    else variables.statementTwo = complete;
    stem = stem.replace(position === 1 ? statementOne : statementTwo, complete);
    choice = `Statement ${position} alone is sufficient`;
    const other = 3 - position;
    lines[0] = choose(
      `Statement ${position} gives the cost, the target rate and the marked price. We can find the required selling price and compare it with the marked price. Statement ${other} lacks the ${other === 2 ? "cost and target" : "marked price"}.`,
      `कथन ${position} से लागत, लक्ष्य दर और अंकित मूल्य मिलते हैं। इसलिए हम आवश्यक विक्रय मूल्य निकालकर उसकी तुलना अंकित मूल्य से कर सकते हैं। कथन ${other} में ${other === 2 ? "लागत और लक्ष्य दर नहीं दी गई हैं" : "अंकित मूल्य नहीं दिया गया है"}।`,
      `ਕਥਨ ${position} ਤੋਂ ਲਾਗਤ, ਟੀਚੇ ਦੀ ਦਰ ਅਤੇ ਅੰਕਿਤ ਮੁੱਲ ਮਿਲਦੇ ਹਨ। ਇਸ ਲਈ ਅਸੀਂ ਲੋੜੀਂਦਾ ਵਿਕਰੀ ਮੁੱਲ ਕੱਢ ਕੇ ਅੰਕਿਤ ਮੁੱਲ ਨਾਲ ਤੁਲਨਾ ਕਰ ਸਕਦੇ ਹਾਂ। ਕਥਨ ${other} ਵਿੱਚ ${other === 2 ? "ਲਾਗਤ ਅਤੇ ਟੀਚੇ ਦੀ ਦਰ ਨਹੀਂ ਦਿੱਤੀਆਂ" : "ਅੰਕਿਤ ਮੁੱਲ ਨਹੀਂ ਦਿੱਤਾ"}।`,
    );
  } else {
    if (position === 2) return pkg;
    const claims = [...stem.matchAll(/^([123])\. (.+)$/gm)];
    if (claims.length !== count) throw new Error("Unexpected claim layout for " + id);
    const move = (n: number) => n === 2 ? position : n === position ? 2 : n;
    stem = stem.replace(/^([123])\. .+$/gm, (_, n) => n + ". " + claims[move(+n) - 1][2]);
    choice = `Statement ${position} only`;
    for (let i = 0; i < lines.length - 1; i++) {
      lines[i] = lines[i].replace(/(statement |कथन |ਕਥਨ )([123])/gi, (_, label, n) => label + move(+n));
    }
  }
  const answer = language === "en" ? choice : localizePnl001StandaloneChoice(choice, language);
  const correctIndex = pkg.options.indexOf(answer);
  if (correctIndex < 0) throw new Error("Missing statement option for " + id);
  for (const key of ["correctStatement", "dataSufficiencyAnswer"]) {
    if (key in variables) variables[key] = answer;
  }
  lines[lines.length - 1] = lines[lines.length - 1].replace(pkg.answer, answer);
  const labels = [...pkg.traceability.misconceptionLabels];
  [labels[pkg.correctIndex], labels[correctIndex]] = [labels[correctIndex], labels[pkg.correctIndex]];
  const nodes = pkg.reasoningGraph.nodes.map((node: any) => {
    if (node.id === "given") return { ...node, value: variables };
    if (node.id === "answer") return { ...node, value: answer };
    return node;
  });
  return {
    ...pkg, stem, answer, correctIndex,
    parameters: { ...parameters, variables },
    solver: { ...pkg.solver, answer },
    traceability: { ...pkg.traceability, misconceptionLabels: labels },
    reasoningGraph: { ...pkg.reasoningGraph, nodes },
    explanation: { ...pkg.explanation, lines },
  };
}
