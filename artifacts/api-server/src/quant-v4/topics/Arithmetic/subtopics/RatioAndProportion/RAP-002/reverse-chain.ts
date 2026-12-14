import type { Rap002Parameters } from "./types";

// Some fixed examples store all three values. Use the given specified by
// the question, even when another value happens to be present as well.
export function reverseGiven(p: Rap002Parameters) {
  if (p.taskKind === "reverseMiddleFinding") return p.requiredVariables.includes("valueC") ? "C" : "A";
  if (p.taskKind === "reverseEndpointFinding") return "B";
  return p.variables.constraintKind === "total" ? "total" : "difference";
}

export function reverseTarget(p: Rap002Parameters) {
  return p.taskKind === "reverseEndpointFinding" ? String(p.variables.targetEndpoint) : "B";
}

export function reverseText(p: Rap002Parameters, answer?: number) {
  const v = p.variables;
  const ab = `${v.ratioA1}:${v.ratioB1}`, bc = `${v.ratioB2}:${v.ratioC2}`;
  const target = reverseTarget(p);
  const t = (en: string, hi: string, pa: string) => p.language === "en" ? en : p.language === "hi" ? hi : pa;
  const item = (stem: string, conclusion: string) => answer === undefined ? stem : conclusion;
  switch (p.questionLanguageId) {
    case "RAP-QL-301":
      return item(t(
        `Two warehouses A and B store sacks of rice in the ratio ${ab}. Warehouse A has ${v.valueA} sacks. How many sacks are in warehouse B?`,
        `गोदाम A और B में चावल की बोरियों की संख्या का अनुपात ${ab} है। गोदाम A में ${v.valueA} बोरियाँ हैं। गोदाम B में कितनी बोरियाँ हैं?`,
        `ਗੋਦਾਮ A ਅਤੇ B ਵਿੱਚ ਚੌਲਾਂ ਦੀਆਂ ਬੋਰੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${ab} ਹੈ। ਗੋਦਾਮ A ਵਿੱਚ ${v.valueA} ਬੋਰੀਆਂ ਹਨ। ਗੋਦਾਮ B ਵਿੱਚ ਕਿੰਨੀਆਂ ਬੋਰੀਆਂ ਹਨ?`),
        t(`Warehouse B has ${answer} sacks.`, `गोदाम B में ${answer} बोरियाँ हैं।`, `ਗੋਦਾਮ B ਵਿੱਚ ${answer} ਬੋਰੀਆਂ ਹਨ।`));
    case "RAP-QL-302":
      return item(t(
        `Library C has ${v.valueC} books. The numbers of books in libraries B and C are in the ratio ${bc}. How many books does library B have?`,
        `पुस्तकालय C में ${v.valueC} पुस्तकें हैं। पुस्तकालय B और C में पुस्तकों की संख्या का अनुपात ${bc} है। पुस्तकालय B में कितनी पुस्तकें हैं?`,
        `ਲਾਇਬ੍ਰੇਰੀ C ਵਿੱਚ ${v.valueC} ਕਿਤਾਬਾਂ ਹਨ। ਲਾਇਬ੍ਰੇਰੀ B ਅਤੇ C ਵਿੱਚ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${bc} ਹੈ। ਲਾਇਬ੍ਰੇਰੀ B ਵਿੱਚ ਕਿੰਨੀਆਂ ਕਿਤਾਬਾਂ ਹਨ?`),
        t(`Library B has ${answer} books.`, `पुस्तकालय B में ${answer} पुस्तकें हैं।`, `ਲਾਇਬ੍ਰੇਰੀ B ਵਿੱਚ ${answer} ਕਿਤਾਬਾਂ ਹਨ।`));
    case "RAP-QL-303":
      return item(t(
        `A and B share a profit in the ratio ${ab}. If B receives ₹${v.valueB}, how much does A receive?`,
        `A और B में लाभ ${ab} के अनुपात में बाँटा गया। यदि B को ₹${v.valueB} मिले, तो A को कितने रुपये मिले?`,
        `A ਅਤੇ B ਵਿੱਚ ਮੁਨਾਫ਼ਾ ${ab} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ। ਜੇ B ਨੂੰ ₹${v.valueB} ਮਿਲੇ, ਤਾਂ A ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਮਿਲੇ?`),
        t(`A receives ₹${answer}.`, `A को ₹${answer} मिले।`, `A ਨੂੰ ₹${answer} ਮਿਲੇ।`));
    case "RAP-QL-304":
      return item(t(
        `On Monday, factory B produced ${v.valueB} bulbs. The numbers of bulbs produced that day by factories B and C were in the ratio ${bc}. How many bulbs did factory C produce?`,
        `सोमवार को कारखाने B में ${v.valueB} बल्ब बने। उस दिन कारखानों B और C में बने बल्बों की संख्या का अनुपात ${bc} था। कारखाने C में कितने बल्ब बने?`,
        `ਸੋਮਵਾਰ ਨੂੰ ਕਾਰਖਾਨੇ B ਵਿੱਚ ${v.valueB} ਬਲਬ ਬਣੇ। ਉਸ ਦਿਨ ਕਾਰਖਾਨਿਆਂ B ਅਤੇ C ਵਿੱਚ ਬਣੇ ਬਲਬਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${bc} ਸੀ। ਕਾਰਖਾਨੇ C ਵਿੱਚ ਕਿੰਨੇ ਬਲਬ ਬਣੇ?`),
        t(`Factory C produced ${answer} bulbs.`, `कारखाने C में ${answer} बल्ब बने।`, `ਕਾਰਖਾਨੇ C ਵਿੱਚ ${answer} ਬਲਬ ਬਣੇ।`));
    case "RAP-QL-305":
      return item(t(
        `Three partners share a profit. Their shares are in the ratios A:B = ${ab} and B:C = ${bc}. The shares of A and C differ by ₹${v.valueDifference}. How much does B receive?`,
        `तीन साझेदारों के लाभ के हिस्सों के अनुपात A:B = ${ab} और B:C = ${bc} हैं। A और C के हिस्सों में ₹${v.valueDifference} का अंतर है। B को कितने रुपये मिले?`,
        `ਤਿੰਨ ਭਾਈਵਾਲਾਂ ਵਿੱਚ ਮੁਨਾਫ਼ਾ ਵੰਡਿਆ ਗਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸਿਆਂ ਦੇ ਅਨੁਪਾਤ A:B = ${ab} ਅਤੇ B:C = ${bc} ਹਨ। A ਅਤੇ C ਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ₹${v.valueDifference} ਦਾ ਫ਼ਰਕ ਹੈ। B ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਮਿਲੇ?`),
        t(`B receives ₹${answer}.`, `B को ₹${answer} मिले।`, `B ਨੂੰ ₹${answer} ਮਿਲੇ।`));
    case "RAP-QL-306":
      return item(t(
        `A publisher sends a total of ${v.totalValue} books to three shops A, B and C. The numbers of books sent satisfy A:B = ${ab} and B:C = ${bc}. How many books does shop B receive?`,
        `एक प्रकाशक ने तीन दुकानों A, B और C को कुल ${v.totalValue} पुस्तकें भेजीं। भेजी गई पुस्तकों की संख्या के अनुपात A:B = ${ab} और B:C = ${bc} हैं। दुकान B को कितनी पुस्तकें मिलीं?`,
        `ਇੱਕ ਪ੍ਰਕਾਸ਼ਕ ਨੇ ਤਿੰਨ ਦੁਕਾਨਾਂ A, B ਅਤੇ C ਨੂੰ ਕੁੱਲ ${v.totalValue} ਕਿਤਾਬਾਂ ਭੇਜੀਆਂ। ਭੇਜੀਆਂ ਗਈਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਦੇ ਅਨੁਪਾਤ A:B = ${ab} ਅਤੇ B:C = ${bc} ਹਨ। ਦੁਕਾਨ B ਨੂੰ ਕਿੰਨੀਆਂ ਕਿਤਾਬਾਂ ਮਿਲੀਆਂ?`),
        t(`Shop B receives ${answer} books.`, `दुकान B को ${answer} पुस्तकें मिलीं।`, `ਦੁਕਾਨ B ਨੂੰ ${answer} ਕਿਤਾਬਾਂ ਮਿਲੀਆਂ।`));
    case "RAP-QL-307":
      return item(t(
        `Two ribbons A and B have lengths in the ratio ${ab}. Ribbon A is ${v.valueA} cm long. What is the length of ribbon B in centimetres?`,
        `दो रिबन A और B की लंबाइयों का अनुपात ${ab} है। रिबन A की लंबाई ${v.valueA} सेमी है। रिबन B की लंबाई कितने सेमी है?`,
        `ਦੋ ਰਿਬਨਾਂ A ਅਤੇ B ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${ab} ਹੈ। ਰਿਬਨ A ਦੀ ਲੰਬਾਈ ${v.valueA} ਸੈਂਟੀਮੀਟਰ ਹੈ। ਰਿਬਨ B ਦੀ ਲੰਬਾਈ ਕਿੰਨੇ ਸੈਂਟੀਮੀਟਰ ਹੈ?`),
        t(`Ribbon B is ${answer} cm long.`, `रिबन B की लंबाई ${answer} सेमी है।`, `ਰਿਬਨ B ਦੀ ਲੰਬਾਈ ${answer} ਸੈਂਟੀਮੀਟਰ ਹੈ।`));
    case "RAP-QL-308":
      return item(t(
        `Box C contains ${v.valueC} pencils. The ratio of the number of pencils in box B to that in box C is ${bc}. How many pencils are in box B?`,
        `डिब्बे C में ${v.valueC} पेंसिलें हैं। डिब्बों B और C में पेंसिलों की संख्या का अनुपात ${bc} है। डिब्बे B में कितनी पेंसिलें हैं?`,
        `ਡੱਬੇ C ਵਿੱਚ ${v.valueC} ਪੈਨਸਿਲਾਂ ਹਨ। ਡੱਬਿਆਂ B ਅਤੇ C ਵਿੱਚ ਪੈਨਸਿਲਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${bc} ਹੈ। ਡੱਬੇ B ਵਿੱਚ ਕਿੰਨੀਆਂ ਪੈਨਸਿਲਾਂ ਹਨ?`),
        t(`Box B contains ${answer} pencils.`, `डिब्बे B में ${answer} पेंसिलें हैं।`, `ਡੱਬੇ B ਵਿੱਚ ${answer} ਪੈਨਸਿਲਾਂ ਹਨ।`));
    case "RAP-QL-309":
      return item(t(
        `In a race, the distances covered by B and C in the same time are in the ratio ${bc}. B covers ${v.valueB} metres. How many metres does ${target} cover in that time?`,
        `एक दौड़ में B और C द्वारा समान समय में तय की गई दूरियों का अनुपात ${bc} है। B ने ${v.valueB} मीटर की दूरी तय की। इतने ही समय में ${target} ने कितने मीटर की दूरी तय की?`,
        `ਇੱਕ ਦੌੜ ਵਿੱਚ B ਅਤੇ C ਵੱਲੋਂ ਬਰਾਬਰ ਸਮੇਂ ਵਿੱਚ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ${bc} ਹੈ। B ਨੇ ${v.valueB} ਮੀਟਰ ਦੀ ਦੂਰੀ ਤੈਅ ਕੀਤੀ। ਇੰਨੇ ਹੀ ਸਮੇਂ ਵਿੱਚ ${target} ਨੇ ਕਿੰਨੇ ਮੀਟਰ ਦੀ ਦੂਰੀ ਤੈਅ ਕੀਤੀ?`),
        t(`${target} covers ${answer} metres.`, `${target} ने ${answer} मीटर की दूरी तय की।`, `${target} ਨੇ ${answer} ਮੀਟਰ ਦੀ ਦੂਰੀ ਤੈਅ ਕੀਤੀ।`));
    case "RAP-QL-310":
      return item(t(
        `A, B and C scored a total of ${v.totalValue} runs. Their scores were in the ratios A:B = ${ab} and B:C = ${bc}. How many runs did B score?`,
        `A, B और C ने मिलकर ${v.totalValue} रन बनाए। उनके रनों के अनुपात A:B = ${ab} और B:C = ${bc} थे। B ने कितने रन बनाए?`,
        `A, B ਅਤੇ C ਨੇ ਮਿਲ ਕੇ ${v.totalValue} ਦੌੜਾਂ ਬਣਾਈਆਂ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਦੌੜਾਂ ਦੇ ਅਨੁਪਾਤ A:B = ${ab} ਅਤੇ B:C = ${bc} ਸਨ। B ਨੇ ਕਿੰਨੀਆਂ ਦੌੜਾਂ ਬਣਾਈਆਂ?`),
        t(`B scored ${answer} runs.`, `B ने ${answer} रन बनाए।`, `B ਨੇ ${answer} ਦੌੜਾਂ ਬਣਾਈਆਂ।`));
    case "RAP-QL-311":
      return item(t(
        `Three tanks contain water in the ratios A:B = ${ab} and B:C = ${bc}. The amounts in A and C differ by ${v.valueDifference} litres. How many litres of water are in tank B?`,
        `तीन टंकियों में पानी की मात्रा के अनुपात A:B = ${ab} और B:C = ${bc} हैं। टंकियों A और C में पानी की मात्रा का अंतर ${v.valueDifference} लीटर है। टंकी B में कितने लीटर पानी है?`,
        `ਤਿੰਨ ਟੈਂਕੀਆਂ ਵਿੱਚ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਦੇ ਅਨੁਪਾਤ A:B = ${ab} ਅਤੇ B:C = ${bc} ਹਨ। ਟੈਂਕੀ A ਅਤੇ ਟੈਂਕੀ C ਵਿੱਚ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਦਾ ਫ਼ਰਕ ${v.valueDifference} ਲੀਟਰ ਹੈ। ਟੈਂਕੀ B ਵਿੱਚ ਕਿੰਨੇ ਲੀਟਰ ਪਾਣੀ ਹੈ?`),
        t(`Tank B contains ${answer} litres of water.`, `टंकी B में ${answer} लीटर पानी है।`, `ਟੈਂਕੀ B ਵਿੱਚ ${answer} ਲੀਟਰ ਪਾਣੀ ਹੈ।`));
    default:
      throw new Error(`Unsupported reverse ratio question ${p.questionLanguageId}`);
  }
}
