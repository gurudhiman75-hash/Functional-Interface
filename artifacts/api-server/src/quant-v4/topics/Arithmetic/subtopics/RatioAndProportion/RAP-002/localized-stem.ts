import { transformationStem } from "./transformation-stem";
import { reverseText } from "./reverse-chain";
import { renderChainStem } from "./chain-stem";
import type { Rap002Parameters } from "./types";

type Language = "hi" | "pa";

function n(parameters: Rap002Parameters, key: string) {
  return parameters.variables[key];
}

function has(parameters: Rap002Parameters, key: string) {
  return parameters.variables[key] !== undefined;
}

function chain3(p: Rap002Parameters) {
  return `A:B = ${n(p, "ratioA1")}:${n(p, "ratioB1")} और B:C = ${n(p, "ratioB2")}:${n(p, "ratioC2")}`;
}

function chain3Pa(p: Rap002Parameters) {
  return `A:B = ${n(p, "ratioA1")}:${n(p, "ratioB1")} ਅਤੇ B:C = ${n(p, "ratioB2")}:${n(p, "ratioC2")}`;
}

function chain4(p: Rap002Parameters, language: Language) {
  const join = language === "hi" ? "और" : "ਅਤੇ";
  return `A:B = ${n(p, "ratioA1")}:${n(p, "ratioB1")}, B:C = ${n(p, "ratioB2")}:${n(p, "ratioC2")} ${join} C:D = ${n(p, "ratioC3")}:${n(p, "ratioD3")}`;
}

function targetPart(p: Rap002Parameters) {
  const branch = String(n(p, "branchPart") ?? "A");
  const sub = String(n(p, "targetSubPart") ?? "C");
  return { branch, sub };
}

export function renderLocalizedRap002Stem(parameters: Rap002Parameters) {
  if (parameters.language === "en") return undefined;
  const language = parameters.language as Language;
  const hi = language === "hi";
  const task = parameters.taskKind;

  if (parameters.canonicalProblemId === "RAP-CP-007") return renderChainStem(parameters);

  if (parameters.canonicalProblemId === "RAP-CP-008") return reverseText(parameters);

  if (parameters.canonicalProblemId === "RAP-CP-009") {
    const stem = transformationStem(parameters);
    if (stem) return stem;
  }

  if (["nestedPartition", "conditionalDistribution", "weightedNestedPartition"].includes(task)) {
    const { branch, sub } = targetPart(parameters);
    const ql = String(parameters.questionLanguageId ?? "");
    const threshold = ql === "RAP-QL-503" || ql === "RAP-QL-504" ? n(parameters, "thresholdValue") : undefined;
    const exceeds = ql === "RAP-QL-503";
    const weights = task === "weightedNestedPartition"
      ? (hi ? ` C और D के भार ${n(parameters, "weightC")} और ${n(parameters, "weightD")} हैं।` : ` C ਅਤੇ D ਦੇ ਭਾਰ ${n(parameters, "weightC")} ਅਤੇ ${n(parameters, "weightD")} ਹਨ।`)
      : "";
    const sub1 = `C:D = ${n(parameters, "subRatioC")}:${n(parameters, "subRatioD")}`;
    const first = hi
      ? `कुल ${n(parameters, "totalValue")} को A:B = ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} में बांटा गया है।`
      : `ਕੁੱਲ ${n(parameters, "totalValue")} ਨੂੰ A:B = ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ ਹੈ।`;
    const second = threshold === undefined
      ? (hi ? ` ${branch} वाला हिस्सा ${sub1} में बांटा जाता है।` : ` ${branch} ਵਾਲਾ ਹਿੱਸਾ ${sub1} ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`)
      : (hi
        ? ` चूंकि ${branch} का हिस्सा ${threshold} ${exceeds ? "से अधिक" : "या उससे अधिक"} है, इसलिए उसे ${sub1} में बांटा जाता है।`
        : ` ਕਿਉਂਕਿ ${branch} ਦਾ ਹਿੱਸਾ ${threshold} ${exceeds ? "ਤੋਂ ਵੱਧ" : "ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ"} ਹੈ, ਇਸ ਲਈ ਉਸਨੂੰ ${sub1} ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`);
    return hi
      ? `${first}${second}${weights} ${sub} का मान ज्ञात करें।`
      : `${first}${second}${weights} ${sub} ਦਾ ਮੁੱਲ ਲੱਭੋ।`;
  }

  if (task === "inverseChainWork" || task === "inverseChainSpeed") {
    const work = task === "inverseChainWork";
    if (has(parameters, "ratioA1")) {
      const knownIsA = has(parameters, "valueA");
      const known = knownIsA ? "A" : "C";
      const target = knownIsA ? "C" : "A";
      const value = knownIsA ? n(parameters, "valueA") : n(parameters, "valueC");
      const r = `A:B = ${n(parameters, "ratioA1")}:${n(parameters, "ratioB1")} ${hi ? "और" : "ਅਤੇ"} B:C = ${n(parameters, "ratioB2")}:${n(parameters, "ratioC2")}`;
      if (hi) {
        return work
          ? `A, B और C में कामगारों की संख्या का अनुपात ${r} है। यदि ${known} एक निश्चित काम को ${value} दिनों में पूरा करता है, तो ${target} उसे कितने दिनों में पूरा करेगा?`
          : `A, B और C की गति का अनुपात ${r} है। यदि ${known} एक निश्चित दूरी को ${value} घंटों में तय करता है, तो ${target} उसे कितने घंटों में तय करेगा?`;
      }
      return work
        ? `A, B ਅਤੇ C ਵਿੱਚ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। ਜੇ ${known} ਇੱਕ ਨਿਸ਼ਚਿਤ ਕੰਮ ਨੂੰ ${value} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਦਾ ਹੈ, ਤਾਂ ${target} ਉਸਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`
        : `A, B ਅਤੇ C ਦੀ ਗਤੀ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। ਜੇ ${known} ਇੱਕ ਨਿਸ਼ਚਿਤ ਦੂਰੀ ਨੂੰ ${value} ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰਦਾ ਹੈ, ਤਾਂ ${target} ਉਸਨੂੰ ਕਿੰਨੇ ਘੰਟਿਆਂ ਵਿੱਚ ਤੈਅ ਕਰੇਗਾ?`;
    }
    const relation = `A:B = ${n(parameters, "ratioA")}:${n(parameters, "ratioB")}`;
    const known = has(parameters, "valueA") ? `A = ${n(parameters, "valueA")}` : `C = ${n(parameters, "valueC")}`;
    return hi ? `${relation} है और ${known} है। उल्टे अनुपात से समय ज्ञात करें।` : `${relation} ਹੈ ਅਤੇ ${known} ਹੈ। ਉਲਟ ਅਨੁਪਾਤ ਨਾਲ ਸਮਾਂ ਲੱਭੋ।`;
  }

  if (task === "combinedInverseChain") {
    return hi
      ? `A:B की दर का अनुपात ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} और समय का अनुपात ${n(parameters, "timeRatioA")}:${n(parameters, "timeRatioB")} है। काम या उत्पादन का अनुपात ज्ञात करें।`
      : `A:B ਦੀ ਦਰ ਦਾ ਅਨੁਪਾਤ ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} ਅਤੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ${n(parameters, "timeRatioA")}:${n(parameters, "timeRatioB")} ਹੈ। ਕੰਮ ਜਾਂ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ਲੱਭੋ।`;
  }

  if (task === "sdtTimeRatioFromSpeedDistance") {
    return hi
      ? `A और B की गति का अनुपात ${n(parameters, "speedRatioA")}:${n(parameters, "speedRatioB")} तथा दूरी का अनुपात ${n(parameters, "distanceRatioA")}:${n(parameters, "distanceRatioB")} है। समय का अनुपात ज्ञात करें।`
      : `A ਅਤੇ B ਦੀ ਗਤੀ ਦਾ ਅਨੁਪਾਤ ${n(parameters, "speedRatioA")}:${n(parameters, "speedRatioB")} ਅਤੇ ਦੂਰੀ ਦਾ ਅਨੁਪਾਤ ${n(parameters, "distanceRatioA")}:${n(parameters, "distanceRatioB")} ਹੈ। ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਲੱਭੋ।`;
  }

  if (task === "chainOrdering" || task === "chainInequality") {
    const four = has(parameters, "ratioC3");
    const relation = four ? chain4(parameters, language) : (hi ? chain3(parameters) : chain3Pa(parameters));
    if (task === "chainOrdering") {
      const names = four ? "A, B, C और D" : "A, B और C";
      const namesPa = four ? "A, B, C ਅਤੇ D" : "A, B ਅਤੇ C";
      return hi
        ? `${relation} हैं। ${names} को बड़े से छोटे क्रम में लिखिए।`
        : `${relation} ਹਨ। ${namesPa} ਨੂੰ ਵੱਡੇ ਤੋਂ ਛੋਟੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`;
    }
    const pair = four && String(parameters.questionLanguageId ?? "") === "RAP-QL-704" ? ["B", "D"] : ["A", "C"];
    return hi
      ? `${relation} हैं। ${pair[0]} और ${pair[1]} में से कौन बड़ा है?`
      : `${relation} ਹਨ। ${pair[0]} ਅਤੇ ${pair[1]} ਵਿੱਚੋਂ ਕਿਹੜਾ ਵੱਡਾ ਹੈ?`;
  }

  if (task === "chainEquivalence") {
    if (has(parameters, "equivalentA")) {
      return hi ? `जांचें कि ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} और ${n(parameters, "equivalentA")}:${n(parameters, "equivalentB")} बराबर अनुपात हैं या नहीं।` : `ਜਾਂਚੋ ਕਿ ${n(parameters, "ratioA")}:${n(parameters, "ratioB")} ਅਤੇ ${n(parameters, "equivalentA")}:${n(parameters, "equivalentB")} ਬਰਾਬਰ ਅਨੁਪਾਤ ਹਨ ਜਾਂ ਨਹੀਂ।`;
    }
    const relation = hi ? chain3(parameters) : chain3Pa(parameters);
    const ea = n(parameters, "endpointA"), ec = n(parameters, "endpointC");
    return hi
      ? `${relation} हैं। जांचें कि A:C और ${ea}:${ec} समतुल्य अनुपात हैं या नहीं।`
      : `${relation} ਹਨ। ਜਾਂਚੋ ਕਿ A:C ਅਤੇ ${ea}:${ec} ਸਮਤੁੱਲ ਅਨੁਪਾਤ ਹਨ ਜਾਂ ਨਹੀਂ।`;
  }

  return hi ? "दिए गए अनुपातों से अभीष्ट मान ज्ञात करें।" : "ਦਿੱਤੇ ਅਨੁਪਾਤਾਂ ਤੋਂ ਲੋੜੀਂਦਾ ਮੁੱਲ ਲੱਭੋ।";
}
