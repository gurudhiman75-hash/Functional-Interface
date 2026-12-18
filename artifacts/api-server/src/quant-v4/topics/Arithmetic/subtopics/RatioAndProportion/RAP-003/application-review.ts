import { replacementSteps, wholeStock } from "./replacement-review";
import { scaleSteps } from "./scale-review";
import type { Rap003Parameters, Rap003SolverResult } from "./types";

const labels: Record<string, [string, string]> = {
  gold: ["सोना","ਸੋਨਾ"], milk: ["दूध", "ਦੁੱਧ"], acid: ["अम्ल", "ਤੇਜ਼ਾਬ"], spirit: ["स्पिरिट", "ਸਪਿਰਿਟ"],
  copper: ["ताँबा", "ਤਾਂਬਾ"], silver: ["चाँदी", "ਚਾਂਦੀ"], salt: ["नमक", "ਲੂਣ"], sugar: ["चीनी", "ਖੰਡ"],
  solution: ["मूल घोल", "ਮੂਲ ਘੋਲ"], wine: ["वाइन", "ਵਾਈਨ"],
  notes: ["नोट", "ਨੋਟ"], coins: ["सिक्के", "ਸਿੱਕੇ"], coupons: ["कूपन", "ਕੂਪਨ"],
  stamps: ["डाक टिकट", "ਡਾਕ ਟਿਕਟਾਂ"], tickets: ["टिकट", "ਟਿਕਟਾਂ"],
};

function local(p: Rap003Parameters) {
  return (en: string, hi: string, pa: string) => p.language === "en" ? en : p.language === "hi" ? hi : pa;
}

function replacement(p: Rap003Parameters) {
  const t = local(p), v = p.variables, n = v.replacementCount, volume = v.initialVolume;
  const name = String(v.liquidA);
  const [hi, pa] = labels[name] ?? ["द्रव", "ਤਰਲ"];
  const liquid = name === "solution" ? "the original solution" : name;
  const ratio = `${v.finalRatioA}:${v.finalRatioB}`;
  if (p.taskKind === "replacementInventoryAnalogy" && !wholeStock(p)) return t(
    `A store has ${v.initialStock} kg of rice. Each time, the owner mixes it thoroughly, sells ${v.soldEachRound} kg and adds the same weight of fresh rice. After ${n} such sales, how many kilograms of the original rice remain?`,
    `एक दुकान में ${v.initialStock} किलो चावल है। हर बार दुकानदार चावल को अच्छी तरह मिलाकर ${v.soldEachRound} किलो बेचता है और उतना ही नया चावल डालता है। ${n} बार ऐसा करने के बाद शुरू के कितने किलो चावल बचेंगे?`,
    `ਇੱਕ ਦੁਕਾਨ ਵਿੱਚ ${v.initialStock} ਕਿਲੋ ਚੌਲ ਹਨ। ਹਰ ਵਾਰ ਦੁਕਾਨਦਾਰ ਚੌਲ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾ ਕੇ ${v.soldEachRound} ਕਿਲੋ ਵੇਚਦਾ ਹੈ ਤੇ ਓਨੇ ਹੀ ਨਵੇਂ ਚੌਲ ਪਾ ਦਿੰਦਾ ਹੈ। ${n} ਵਾਰ ਅਜਿਹਾ ਕਰਨ ਤੋਂ ਬਾਅਦ ਪਹਿਲੇ ਚੌਲਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਕਿਲੋ ਬਚਣਗੇ?`);
  if (p.taskKind === "replacementInventoryAnalogy") return t(
    `A warehouse starts with ${v.initialStock} items. In each round it sells ${v.soldEachRound} items in the same proportions as the old and new stock on hand, then replaces them with new items. How many original items remain after ${n} rounds?`,
    `गोदाम में शुरू में ${v.initialStock} वस्तुएँ हैं। हर बार ${v.soldEachRound} वस्तुएँ बेची जाती हैं और उतनी ही नई वस्तुएँ आती हैं। बिक्री में पुरानी और नई वस्तुओं का अनुपात वही है जो उस समय गोदाम में है। ${n} बार बिक्री के बाद शुरू की कितनी वस्तुएँ बचेंगी?`,
    `ਗੋਦਾਮ ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ${v.initialStock} ਵਸਤਾਂ ਹਨ। ਹਰ ਵਾਰ ${v.soldEachRound} ਵਸਤਾਂ ਵੇਚ ਕੇ ਓਨੀਆਂ ਹੀ ਨਵੀਆਂ ਵਸਤਾਂ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਵਿਕੀਆਂ ਵਸਤਾਂ ਵਿੱਚ ਪੁਰਾਣੀਆਂ ਅਤੇ ਨਵੀਆਂ ਦਾ ਅਨੁਪਾਤ ਉਸ ਵੇਲੇ ਗੋਦਾਮ ਵਿਚਲੇ ਅਨੁਪਾਤ ਦੇ ਬਰਾਬਰ ਹੈ। ${n} ਵਾਰ ਵਿਕਰੀ ਮਗਰੋਂ ਸ਼ੁਰੂ ਵਾਲੀਆਂ ਕਿੰਨੀਆਂ ਵਸਤਾਂ ਬਚਣਗੀਆਂ?`);
  if (v.initialPercent !== undefined) return t(
    `A tank holds ${volume} litres of a ${v.initialPercent}% acid solution. Each round, ${v.removedVolume} litres are withdrawn and replaced with an equal volume of ${v.addLiquidPercent}% acid solution. The contents are mixed thoroughly after each refill. What percentage is acid after ${n} rounds?`,
    `एक टंकी में ${volume} लीटर घोल है जिसमें ${v.initialPercent}% अम्ल है। हर बार ${v.removedVolume} लीटर घोल निकालकर उतना ही ${v.addLiquidPercent}% अम्ल वाला घोल डाला जाता है और अच्छी तरह मिलाया जाता है। ऐसा ${n} बार करने के बाद अम्ल का प्रतिशत कितना होगा?`,
    `ਇੱਕ ਟੈਂਕੀ ਵਿੱਚ ${volume} ਲੀਟਰ ਘੋਲ ਹੈ ਜਿਸ ਵਿੱਚ ${v.initialPercent}% ਤੇਜ਼ਾਬ ਹੈ। ਹਰ ਵਾਰ ${v.removedVolume} ਲੀਟਰ ਘੋਲ ਕੱਢ ਕੇ ਓਨਾ ਹੀ ${v.addLiquidPercent}% ਤੇਜ਼ਾਬ ਵਾਲਾ ਘੋਲ ਪਾਇਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਅਜਿਹਾ ${n} ਵਾਰ ਕਰਨ ਮਗਰੋਂ ਤੇਜ਼ਾਬ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੋਵੇਗਾ?`);
  if (v.removedVolumeA !== undefined) return t(
    `A tank holds ${volume} litres of solution. First ${v.removedVolumeA} litres are replaced with water. After thorough mixing, ${v.removedVolumeB} litres of the mixture are replaced with water. How many litres of the original solution remain?`,
    `एक टंकी में ${volume} लीटर घोल है। पहले ${v.removedVolumeA} लीटर घोल निकालकर उतना ही पानी डाला गया। अच्छी तरह मिलाने के बाद ${v.removedVolumeB} लीटर मिश्रण निकालकर उतना ही पानी डाला गया। मूल घोल के कितने लीटर बचे?`,
    `ਇੱਕ ਟੈਂਕੀ ਵਿੱਚ ${volume} ਲੀਟਰ ਘੋਲ ਹੈ। ਪਹਿਲਾਂ ${v.removedVolumeA} ਲੀਟਰ ਘੋਲ ਕੱਢ ਕੇ ਓਨਾ ਹੀ ਪਾਣੀ ਪਾਇਆ ਗਿਆ। ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾਉਣ ਮਗਰੋਂ ${v.removedVolumeB} ਲੀਟਰ ਮਿਸ਼ਰਣ ਕੱਢ ਕੇ ਓਨਾ ਹੀ ਪਾਣੀ ਪਾਇਆ ਗਿਆ। ਮੂਲ ਘੋਲ ਦੇ ਕਿੰਨੇ ਲੀਟਰ ਬਚੇ?`);
  const start = volume === undefined
    ? t("A vessel initially contains only milk.", "शुरू में बर्तन में केवल दूध है।", "ਸ਼ੁਰੂ ਵਿੱਚ ਭਾਂਡੇ ਵਿੱਚ ਸਿਰਫ਼ ਦੁੱਧ ਹੈ।")
    : t(`A vessel initially holds ${volume} litres of ${liquid}.`, `एक बर्तन में शुरू में ${volume} लीटर ${hi} है।`, `ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ${volume} ਲੀਟਰ ${pa} ਹੈ।`);
  const fraction = `${v.removedFractionNumerator}/${v.removedFractionDenominator}`;
  const amount = v.removedFractionNumerator !== undefined
    ? t(`${fraction} of the contents`, `मिश्रण का ${fraction} भाग`, `ਮਿਸ਼ਰਣ ਦਾ ${fraction} ਹਿੱਸਾ`)
    : v.removedVolume === undefined
      ? t("the same volume", "एक निश्चित मात्रा", "ਇੱਕ ਨਿਸ਼ਚਿਤ ਮਾਤਰਾ")
      : t(`${v.removedVolume} litres`, `${v.removedVolume} लीटर`, `${v.removedVolume} ਲੀਟਰ`);
  const process = t(`In each round, remove ${amount}, add the same volume of water and mix thoroughly.`,
    `हर बार ${amount} निकालकर उतना ही पानी डाला जाता है और अच्छी तरह मिलाया जाता है।`,
    `ਹਰ ਵਾਰ ${amount} ਕੱਢ ਕੇ ਓਨਾ ਹੀ ਪਾਣੀ ਪਾਇਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ।`);
  let ask: string;
  switch (p.taskKind) {
    case "replacementIterationsFromFinalRatio":
      ask = t(`How many rounds are needed for the ratio of ${liquid} to water to become ${ratio}?`, `कितनी बार ऐसा करने पर ${hi} और पानी का अनुपात ${ratio} होगा?`, `ਕਿੰਨੀ ਵਾਰ ਅਜਿਹਾ ਕਰਨ ਨਾਲ ${pa} ਅਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੋਵੇਗਾ?`); break;
    case "replacementRemovedVolumeFromFinalRatio":
      ask = t(`After ${n} rounds the milk-to-water ratio is ${ratio}. How many litres were removed each time?`, `${n} बार के बाद दूध और पानी का अनुपात ${ratio} है। हर बार कितने लीटर निकाले गए?`, `${n} ਵਾਰ ਮਗਰੋਂ ਦੁੱਧ ਅਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਹਰ ਵਾਰ ਕਿੰਨੇ ਲੀਟਰ ਕੱਢੇ ਗਏ?`); break;
    case "replacementInitialFromFinalQuantity":
      ask = t(`After ${n} rounds, ${v.finalQuantity} litres of milk remain. How many litres of milk were there initially?`, `${n} बार के बाद ${v.finalQuantity} लीटर दूध बचा। शुरू में कितने लीटर दूध था?`, `${n} ਵਾਰ ਮਗਰੋਂ ${v.finalQuantity} ਲੀਟਰ ਦੁੱਧ ਬਚਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ ਕਿੰਨੇ ਲੀਟਰ ਦੁੱਧ ਸੀ?`); break;
    case "replacementFinalQuantity":
      ask = t(`How many litres of ${liquid} remain after ${n} rounds?`, `${n} बार ऐसा करने पर कितने लीटर ${hi} बचेगा?`, `${n} ਵਾਰ ਅਜਿਹਾ ਕਰਨ ਮਗਰੋਂ ਕਿੰਨੇ ਲੀਟਰ ${pa} ਬਚੇਗਾ?`); break;
    case "replacementAddedLiquidQuantity":
      ask = t(`How many litres of water are in the vessel after ${n} rounds?`, `${n} बार के बाद बर्तन में कितने लीटर पानी होगा?`, `${n} ਵਾਰ ਮਗਰੋਂ ਭਾਂਡੇ ਵਿੱਚ ਕਿੰਨੇ ਲੀਟਰ ਪਾਣੀ ਹੋਵੇਗਾ?`); break;
    case "replacementOriginalPercentRemaining":
      ask = t(`What percentage of the original ${liquid} remains after ${n} rounds?`, `${n} बार के बाद मूल ${hi} का कितना प्रतिशत बचेगा?`, `${n} ਵਾਰ ਮਗਰੋਂ ਸ਼ੁਰੂ ਵਾਲੇ ${pa} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਬਚੇਗਾ?`); break;
    default:
      ask = t(`What is the ratio of ${liquid} to water after ${n} rounds?`, `${n} बार के बाद ${hi} और पानी का अनुपात क्या होगा?`, `${n} ਵਾਰ ਮਗਰੋਂ ${pa} ਅਤੇ ਪਾਣੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਵੇਗਾ?`);
  }
  const q=Number(p.questionLanguageId.slice(7));
  if(q===1104 || q===1105 || q===1107){
    const vessel=q===1104 ? t("A tank","एक टंकी","ਇੱਕ ਟੈਂਕੀ") : q===1105 ? t("A drum","एक ड्रम","ਇੱਕ ਡਰੱਮ") : t("A barrel","एक पीपे","ਇੱਕ ਪੀਪੇ");
    return [t(`${vessel} starts with ${volume} litres of ${liquid}.`,`${vessel} में शुरू में ${volume} लीटर ${hi} है।`,`${vessel} ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ${volume} ਲੀਟਰ ${pa} ਹੈ।`),process,ask].join(" ");
  }
  return [start, process, ask].join(" ");
}

export function reviewStem(p: Rap003Parameters, source: string) {
  const t = local(p), v = p.variables, id = Number(p.questionLanguageId.slice(7));
  if(id>=911&&id<=914&&p.language==="en")return `The present ages of ${v.personA} and ${v.personB} are in the ratio ${v.ratioA}:${v.ratioB}. ${id<913?`In ${v.shiftYears} years, the ratio will be ${v.futureRatioA}:${v.futureRatioB}.`:`${v.shiftYears} years ago, the ratio was ${v.pastRatioA}:${v.pastRatioB}.`} How old is ${v.targetPerson} now?`;
  if(id===915&&p.language==="en")return source.replace(/^Father is/,"A father is").replace(" and son is"," and his son is");
  if(id===1602&&v.solidName==="spheres"||id===1605&&v.shapeName==="spheres"){
    const ratio=`${v.sideRatioA??v.radiusRatioA}:${v.sideRatioB??v.radiusRatioB}`;
    return t(`The radii of two spheres are in the ratio ${ratio}. What is the ratio of their ${id===1602?"volumes":"surface areas"}?`,`दो गोलों की त्रिज्याओं का अनुपात ${ratio} है। उनके ${id===1602?"आयतनों":"पृष्ठीय क्षेत्रफलों"} का अनुपात क्या है?`,`ਦੋ ਗੋਲਿਆਂ ਦੇ ਅਰਧ ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ${id===1602?"ਆਇਤਨਾਂ":"ਸਤ੍ਹਾ ਖੇਤਰਫਲਾਂ"} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  }
  if (p.canonicalProblemId === "RAP-CP-013") return source;
  if (id===1610) return t(
    `Two circular gardens have areas in the ratio ${v.areaRatioA}:${v.areaRatioB}. What is the ratio of their radii?`,
    `दो गोल बगीचों के क्षेत्रफलों का अनुपात ${v.areaRatioA}:${v.areaRatioB} है। उनकी त्रिज्याओं का अनुपात क्या है?`,
    `ਦੋ ਗੋਲ ਬਾਗਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ${v.areaRatioA}:${v.areaRatioB} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਅਰਧ ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id===1613) return t(
    `Two spheres have volumes in the ratio ${v.volumeRatioA}:${v.volumeRatioB}. Find the ratio of their surface areas.`,
    `दो गोलों के आयतनों का अनुपात ${v.volumeRatioA}:${v.volumeRatioB} है। उनके पृष्ठीय क्षेत्रफलों का अनुपात क्या है?`,
    `ਦੋ ਗੋਲਿਆਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ${v.volumeRatioA}:${v.volumeRatioB} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਸਤ੍ਹਾਵਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id===1416) return t(
    `A school divides ${v.totalPopulation} students into three groups in the ratio ${v.ratioA}:${v.ratioB}:${v.ratioC}. In the first group, the ratio of students who passed to those who failed is ${v.passRatioA}:${v.failRatioA}. How many students in the first group passed?`,
    `एक स्कूल में ${v.totalPopulation} विद्यार्थियों को ${v.ratioA}:${v.ratioB}:${v.ratioC} के अनुपात में तीन समूहों में बाँटा गया। पहले समूह में पास और फेल होने वाले विद्यार्थियों का अनुपात ${v.passRatioA}:${v.failRatioA} है। पहले समूह में कितने विद्यार्थी पास हुए?`,
    `ਇੱਕ ਸਕੂਲ ਵਿੱਚ ${v.totalPopulation} ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ${v.ratioA}:${v.ratioB}:${v.ratioC} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਤਿੰਨ ਗਰੁੱਪਾਂ ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ। ਪਹਿਲੇ ਗਰੁੱਪ ਵਿੱਚ ਪਾਸ ਤੇ ਫੇਲ੍ਹ ਹੋਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਅਨੁਪਾਤ ${v.passRatioA}:${v.failRatioA} ਹੈ। ਪਹਿਲੇ ਗਰੁੱਪ ਵਿੱਚ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਪਾਸ ਹੋਏ?`);
  if (id===1419 || id===1420) {
    const men=id===1419, ratio=`${v.maleRatio}:${v.femaleRatio}`;
    const unit=Number(v.totalPopulation)/(Number(v.maleRatio)+Number(v.femaleRatio));
    const count=men ? unit*Number(v.maleRatio)*Number(v.maleLiterateRatio)/(Number(v.maleLiterateRatio)+Number(v.maleIlliterateRatio))
      : unit*Number(v.femaleRatio)*Number(v.femaleIlliterateRatio)/(Number(v.femaleLiterateRatio)+Number(v.femaleIlliterateRatio));
    return men ? t(
      `A town has ${v.totalPopulation} residents. The ratio of men to women is ${ratio}. If ${count} men are literate, what is the ratio of literate men to illiterate men?`,
      `एक कस्बे में ${v.totalPopulation} लोग हैं। पुरुषों और महिलाओं की संख्या का अनुपात ${ratio} है। अगर ${count} पुरुष साक्षर हैं तो साक्षर और निरक्षर पुरुषों की संख्या का अनुपात क्या है?`,
      `ਇੱਕ ਕਸਬੇ ਵਿੱਚ ${v.totalPopulation} ਲੋਕ ਹਨ। ਮਰਦਾਂ ਤੇ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਜੇ ${count} ਮਰਦ ਪੜ੍ਹੇ-ਲਿਖੇ ਹਨ ਤਾਂ ਪੜ੍ਹੇ-ਲਿਖੇ ਤੇ ਅਨਪੜ੍ਹ ਮਰਦਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`)
      : t(`A survey counts ${v.totalPopulation} people. The ratio of men to women is ${ratio}. If ${count} women are illiterate, what is the ratio of literate women to illiterate women?`,
      `एक सर्वेक्षण में ${v.totalPopulation} लोगों में पुरुषों और महिलाओं की संख्या का अनुपात ${ratio} है। अगर ${count} महिलाएँ निरक्षर हैं तो साक्षर और निरक्षर महिलाओं की संख्या का अनुपात क्या है?`,
      `ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ${v.totalPopulation} ਲੋਕਾਂ ਵਿੱਚ ਮਰਦਾਂ ਤੇ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਜੇ ${count} ਔਰਤਾਂ ਅਨਪੜ੍ਹ ਹਨ ਤਾਂ ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਤੇ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  }
  if (id===1417 || id===1418) {
    const info=t(
      `A village has ${v.totalPopulation} residents. The ratio of men to women is ${v.maleRatio}:${v.femaleRatio}. The ratio of literate to illiterate people is ${v.maleLiterateRatio}:${v.maleIlliterateRatio} among men and ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} among women.`,
      `एक गाँव में ${v.totalPopulation} लोग हैं। पुरुषों और महिलाओं की संख्या का अनुपात ${v.maleRatio}:${v.femaleRatio} है। साक्षर और निरक्षर लोगों का अनुपात पुरुषों में ${v.maleLiterateRatio}:${v.maleIlliterateRatio} और महिलाओं में ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} है।`,
      `ਇੱਕ ਪਿੰਡ ਵਿੱਚ ${v.totalPopulation} ਲੋਕ ਹਨ। ਮਰਦਾਂ ਤੇ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.maleRatio}:${v.femaleRatio} ਹੈ। ਪੜ੍ਹੇ-ਲਿਖੇ ਤੇ ਅਨਪੜ੍ਹ ਲੋਕਾਂ ਦਾ ਅਨੁਪਾਤ ਮਰਦਾਂ ਵਿੱਚ ${v.maleLiterateRatio}:${v.maleIlliterateRatio} ਅਤੇ ਔਰਤਾਂ ਵਿੱਚ ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} ਹੈ।`);
    return info+" "+(id===1417 ? t("What is the difference between the numbers of literate men and literate women?","साक्षर पुरुषों और साक्षर महिलाओं की संख्या में कितना अंतर है?","ਪੜ੍ਹੇ-ਲਿਖੇ ਮਰਦਾਂ ਤੇ ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?")
      : t("What is the ratio of illiterate men to illiterate women?","निरक्षर पुरुषों और निरक्षर महिलाओं की संख्या का अनुपात क्या है?","ਅਨਪੜ੍ਹ ਮਰਦਾਂ ਤੇ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?"));
  }
  if (id===1324) return t(
    `Factory A makes ${v.outputA} items. For factories A and B, the hourly outputs per machine are in the ratio ${v.rateRatioA}:${v.rateRatioB}, hours per machine in the ratio ${v.timeRatioA}:${v.timeRatioB} and machine counts in the ratio ${v.unitRatioA}:${v.unitRatioB}. How many items does B make?`,
    `कारखाना A कुल ${v.outputA} वस्तुएँ बनाता है। A और B में एक मशीन के प्रति घंटे उत्पादन का अनुपात ${v.rateRatioA}:${v.rateRatioB}, हर मशीन के काम करने के घंटों का अनुपात ${v.timeRatioA}:${v.timeRatioB} और मशीनों की संख्या का अनुपात ${v.unitRatioA}:${v.unitRatioB} है। B कितनी वस्तुएँ बनाता है?`,
    `ਫੈਕਟਰੀ A ਕੁੱਲ ${v.outputA} ਚੀਜ਼ਾਂ ਬਣਾਉਂਦੀ ਹੈ। A ਅਤੇ B ਵਿੱਚ ਇੱਕ ਮਸ਼ੀਨ ਦੇ ਪ੍ਰਤੀ ਘੰਟਾ ਉਤਪਾਦਨ ਦਾ ਅਨੁਪਾਤ ${v.rateRatioA}:${v.rateRatioB}, ਹਰ ਮਸ਼ੀਨ ਦੇ ਕੰਮ ਕਰਨ ਦੇ ਘੰਟਿਆਂ ਦਾ ਅਨੁਪਾਤ ${v.timeRatioA}:${v.timeRatioB} ਅਤੇ ਮਸ਼ੀਨਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.unitRatioA}:${v.unitRatioB} ਹੈ। B ਕਿੰਨੀਆਂ ਚੀਜ਼ਾਂ ਬਣਾਉਂਦੀ ਹੈ?`);
  if (id===1028) return t(
    `A tank holds ${v.totalQuantity} litres of a solution containing ${v.initialPercent}% acid. How many litres must be removed and replaced with the same volume of a solution containing ${v.addPercent}% acid to bring the acid content to ${v.targetPercent}%?`,
    `एक टंकी में ${v.totalQuantity} लीटर घोल है जिसमें ${v.initialPercent}% अम्ल है। इसमें से कितने लीटर निकालकर उतना ही ${v.addPercent}% अम्ल वाला घोल डालें कि अम्ल ${v.targetPercent}% हो जाए?`,
    `ਇੱਕ ਟੈਂਕੀ ਵਿੱਚ ${v.totalQuantity} ਲੀਟਰ ਘੋਲ ਹੈ ਜਿਸ ਵਿੱਚ ${v.initialPercent}% ਤੇਜ਼ਾਬ ਹੈ। ਇਸ ਵਿੱਚੋਂ ਕਿੰਨੇ ਲੀਟਰ ਕੱਢ ਕੇ ਓਨਾ ਹੀ ${v.addPercent}% ਤੇਜ਼ਾਬ ਵਾਲਾ ਘੋਲ ਪਾਈਏ ਤਾਂ ਜੋ ਤੇਜ਼ਾਬ ${v.targetPercent}% ਹੋ ਜਾਵੇ?`);

  if (id === 1304) return t(
    `A and B start a ${v.trackDistance}-metre race together. Their speeds are in the ratio ${v.speedRatioA}:${v.speedRatioB}. How many metres does B still have to run when A finishes?`,
    `A और B एक साथ ${v.trackDistance} मीटर की दौड़ शुरू करते हैं। उनकी चाल का अनुपात ${v.speedRatioA}:${v.speedRatioB} है। जब A दौड़ पूरी करता है, तब B को कितने मीटर और दौड़ना है?`,
    `A ਅਤੇ B ਇਕੱਠੇ ${v.trackDistance} ਮੀਟਰ ਦੀ ਦੌੜ ਸ਼ੁਰੂ ਕਰਦੇ ਹਨ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ${v.speedRatioA}:${v.speedRatioB} ਹੈ। ਜਦੋਂ A ਦੌੜ ਪੂਰੀ ਕਰਦਾ ਹੈ ਤਾਂ B ਨੇ ਕਿੰਨੇ ਮੀਟਰ ਹੋਰ ਦੌੜਨਾ ਹੈ?`);
  if (p.canonicalProblemId === "RAP-CP-017") return replacement(p);
  const target = v.targetPerson===v.personA ? "A" : v.targetPerson===v.personB ? "B" : "C";
  const ages=`${v.ratioA}:${v.ratioB}`, years=v.shiftYears;
  if(id===927) return t(
    `The present ages of ${v.personA} and ${v.personB} are in the ratio ${ages}. In ${years} years, ${v.personA} will be twice as old as ${v.personB}. How old is ${v.targetPerson} now?`,
    `A और B की वर्तमान आयु का अनुपात ${ages} है। ${years} वर्ष बाद A की आयु B की आयु की दोगुनी होगी। अभी ${target} की आयु कितनी है?`,
    `A ਅਤੇ B ਦੀਆਂ ਮੌਜੂਦਾ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${ages} ਹੈ। ${years} ਸਾਲ ਬਾਅਦ A ਦੀ ਉਮਰ B ਦੀ ਉਮਰ ਤੋਂ ਦੁੱਗਣੀ ਹੋਵੇਗੀ। ਹੁਣ ${target} ਦੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?`);
  if(p.language!=="en"){
    const ask=t("",`अभी ${target} की आयु कितनी है?`,`ਹੁਣ ${target} ਦੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?`);
    if(id===902) return t("",`${years} वर्ष बाद A और B की आयु का अनुपात ${v.futureRatioA}:${v.futureRatioB} होगा। अभी यह अनुपात ${ages} है। `,`${years} ਸਾਲ ਬਾਅਦ A ਅਤੇ B ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${v.futureRatioA}:${v.futureRatioB} ਹੋਵੇਗਾ। ਹੁਣ ਇਹ ਅਨੁਪਾਤ ${ages} ਹੈ। `)+ask;
    if(id>=911 && id<=914) {
      const past=id>=913;
      const then=past ? `${v.pastRatioA}:${v.pastRatioB}` : `${v.futureRatioA}:${v.futureRatioB}`;
      return t("",`आज A और B की आयु का अनुपात ${ages} है। ${years} वर्ष ${past?"पहले":"बाद"} यह अनुपात ${then} ${past?"था":"होगा"}। `,
      `ਅੱਜ A ਅਤੇ B ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${ages} ਹੈ। ${years} ਸਾਲ ${past?"ਪਹਿਲਾਂ":"ਬਾਅਦ"} ਇਹ ਅਨੁਪਾਤ ${then} ${past?"ਸੀ":"ਹੋਵੇਗਾ"}। `)+ask;
    }
    if(id===916 || id===917) return t("",`A और B की आयु में ${v.ageDifference} वर्ष का अंतर है। उनकी आयु का अनुपात ${ages} है। `,`A ਅਤੇ B ਦੀਆਂ ਉਮਰਾਂ ਵਿੱਚ ${v.ageDifference} ਸਾਲ ਦਾ ਫ਼ਰਕ ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${ages} ਹੈ। `)+ask;
    if(id===918 || id===919){
      const people=id===918 ? t("","A और B","A ਅਤੇ B") : t("","A, B और C","A, B ਅਤੇ C");
      const r=id===918 ? ages : ages+":"+v.ratioC;
      return t("",`${people} की आयु का योग ${v.ageSum} वर्ष है। उनकी आयु का अनुपात ${r} है। `,`${people} ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਜੋੜ ${v.ageSum} ਸਾਲ ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ${r} ਹੈ। `)+ask;
    }
    if(id===925 || id===926) return t("",`A की आयु ${v.presentAgeA} वर्ष और B की ${v.presentAgeB} वर्ष है। ${years} वर्ष ${id===925?"बाद उनकी आयु का अनुपात क्या होगा":"पहले उनकी आयु का अनुपात क्या था"}?`,
      `A ਦੀ ਉਮਰ ${v.presentAgeA} ਸਾਲ ਅਤੇ B ਦੀ ${v.presentAgeB} ਸਾਲ ਹੈ। ${years} ਸਾਲ ${id===925?"ਬਾਅਦ ਉਨ੍ਹਾਂ ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਵੇਗਾ":"ਪਹਿਲਾਂ ਉਨ੍ਹਾਂ ਦੀਆਂ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਸੀ"}?`);
    if(id===1611)return t("",`दो वृत्तों के क्षेत्रफलों का अनुपात ${v.areaRatioA}:${v.areaRatioB} है। उनकी त्रिज्याओं का अनुपात क्या है?`,`ਦੋ ਚੱਕਰਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ${v.areaRatioA}:${v.areaRatioB} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਅਰਧ ਵਿਆਸਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if(id===1612)return t("",`दो घनों के आयतनों का अनुपात ${v.volumeRatioA}:${v.volumeRatioB} है। उनके कुल पृष्ठीय क्षेत्रफलों का अनुपात क्या है?`,`ਦੋ ਘਣਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ${v.volumeRatioA}:${v.volumeRatioB} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਕੁੱਲ ਸਤਹਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if(id===1606)return t("",`दो समरूप आकृतियों के क्षेत्रफलों का अनुपात ${v.areaRatioA}:${v.areaRatioB} है। उनकी संगत भुजाओं की लंबाइयों का अनुपात क्या है?`,`ਦੋ ਸਮਰੂਪ ਆਕ੍ਰਿਤੀਆਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ${v.areaRatioA}:${v.areaRatioB} ਹੈ। ਉਨ੍ਹਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if(id===1607)return t("",`दो समरूप त्रिभुजों की संगत भुजाओं का अनुपात ${v.sideRatioA}:${v.sideRatioB} है। इनके क्षेत्रफलों का अनुपात क्या है?`,`ਦੋ ਸਮਰੂਪ ਤਿਕੋਣਾਂ ਦੀਆਂ ਸੰਗਤ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ${v.sideRatioA}:${v.sideRatioB} ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
    if(id===1617)return t("",`दो समरूप ठोसों की संगत लंबाइयों का अनुपात ${v.sideRatioA}:${v.sideRatioB} है। इनके आयतनों का अनुपात क्या है?`,`ਦੋ ਸਮਰੂਪ ਠੋਸਾਂ ਦੀਆਂ ਸੰਗਤ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${v.sideRatioA}:${v.sideRatioB} ਹੈ। ਇਨ੍ਹਾਂ ਦੇ ਆਇਤਨਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  }
  if(id===1602 && p.language==="en")return `Two ${v.solidName} have corresponding lengths in the ratio ${v.sideRatioA}:${v.sideRatioB}. What is the ratio of their volumes?`;
  if(id===970)return t(
    `The incomes of ${v.personA} and ${v.personB} are in the ratio ${v.incomeRatioA}:${v.incomeRatioB} and their expenses are in the ratio ${v.expenditureRatioA}:${v.expenditureRatioB}. One part is worth the same amount in both ratios. Their savings differ by ₹${v.savingsDifference}. What is ${v.targetPerson}'s income?`,
    `A और B की आय का अनुपात ${v.incomeRatioA}:${v.incomeRatioB} और खर्च का अनुपात ${v.expenditureRatioA}:${v.expenditureRatioB} है। दोनों अनुपातों में एक हिस्से की रकम समान है। बचत में ₹${v.savingsDifference} का अंतर है। ${target} की आय कितनी है?`,
    `A ਅਤੇ B ਦੀ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ${v.incomeRatioA}:${v.incomeRatioB} ਅਤੇ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ${v.expenditureRatioA}:${v.expenditureRatioB} ਹੈ। ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਇੱਕ ਹਿੱਸੇ ਦੀ ਰਕਮ ਬਰਾਬਰ ਹੈ। ਬੱਚਤ ਵਿੱਚ ₹${v.savingsDifference} ਦਾ ਫ਼ਰਕ ਹੈ। ${target} ਦੀ ਆਮਦਨ ਕਿੰਨੀ ਹੈ?`);
  if(id===966)return t(
    `Shops A and B have sales in the ratio ${v.revenueRatioA}:${v.revenueRatioB} and costs in the ratio ${v.costRatioA}:${v.costRatioB}. Each part represents ₹${v.revenueUnit} in sales and ₹${v.costUnit} in costs. What is the ratio of their profits?`,
    `दुकान A और B की बिक्री का अनुपात ${v.revenueRatioA}:${v.revenueRatioB} और लागत का अनुपात ${v.costRatioA}:${v.costRatioB} है। बिक्री का एक हिस्सा ₹${v.revenueUnit} और लागत का एक हिस्सा ₹${v.costUnit} है। उनके लाभ का अनुपात क्या है?`,
    `ਦੁਕਾਨ A ਅਤੇ B ਦੀ ਵਿਕਰੀ ਦਾ ਅਨੁਪਾਤ ${v.revenueRatioA}:${v.revenueRatioB} ਅਤੇ ਲਾਗਤ ਦਾ ਅਨੁਪਾਤ ${v.costRatioA}:${v.costRatioB} ਹੈ। ਵਿਕਰੀ ਦਾ ਇੱਕ ਹਿੱਸਾ ₹${v.revenueUnit} ਅਤੇ ਲਾਗਤ ਦਾ ਇੱਕ ਹਿੱਸਾ ₹${v.costUnit} ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਮੁਨਾਫ਼ੇ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if([951,963,964,974].includes(id)){
    const inc=`${v.incomeRatioA}:${v.incomeRatioB}`, exp=`${v.expenditureRatioA}:${v.expenditureRatioB}`;
    const intro=t(
      `${v.personA} and ${v.personB} earn in the ratio ${inc} and spend in the ratio ${exp}. One part of income is ₹${v.incomeUnit}, while one part of spending is ₹${v.expenditureUnit}.`,
      `A और B की आय का अनुपात ${inc} और खर्च का अनुपात ${exp} है। आय का एक हिस्सा ₹${v.incomeUnit} और खर्च का एक हिस्सा ₹${v.expenditureUnit} है।`,
      `A ਅਤੇ B ਦੀ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ${inc} ਅਤੇ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ${exp} ਹੈ। ਆਮਦਨ ਦਾ ਇੱਕ ਹਿੱਸਾ ₹${v.incomeUnit} ਅਤੇ ਖ਼ਰਚ ਦਾ ਇੱਕ ਹਿੱਸਾ ₹${v.expenditureUnit} ਹੈ।`);
    if(id===963)return intro+" "+t(`What percentage of ${v.targetPerson}'s income is saved?`,`${target} की आय का कितना प्रतिशत बचता है?`,`${target} ਦੀ ਆਮਦਨ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਬਚਦਾ ਹੈ?`);
    if(id===964)return intro+" "+t("How much do the two families save in total?","दोनों परिवारों की कुल बचत कितनी है?","ਦੋਵਾਂ ਪਰਿਵਾਰਾਂ ਦੀ ਕੁੱਲ ਬੱਚਤ ਕਿੰਨੀ ਹੈ?");
    if(id===974)return intro+" "+t(`Find the ratio of ${v.personA}'s savings to ${v.personB}'s savings.`,"A की बचत और B की बचत का अनुपात ज्ञात करें।","A ਦੀ ਬੱਚਤ ਅਤੇ B ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਪਤਾ ਕਰੋ।");
    return intro+" "+t("What is the ratio of their savings?","उनकी बचत का अनुपात क्या है?","ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?");
  }
  if(id===955) return t(
    `The incomes of ${v.personA} and ${v.personB} are in the ratio ${v.incomeRatioA}:${v.incomeRatioB}. Each income part is ₹${v.incomeUnit}. Their expenses are in the ratio ${v.expenditureRatioA}:${v.expenditureRatioB}, with ₹${v.expenditureUnit} per part. What is the ratio of their savings?`,
    `A और B की आय का अनुपात ${v.incomeRatioA}:${v.incomeRatioB} है। आय का हर हिस्सा ₹${v.incomeUnit} का है। उनके खर्च का अनुपात ${v.expenditureRatioA}:${v.expenditureRatioB} है और खर्च का हर हिस्सा ₹${v.expenditureUnit} का है। उनकी बचत का अनुपात क्या है?`,
    `A ਅਤੇ B ਦੀ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ${v.incomeRatioA}:${v.incomeRatioB} ਹੈ। ਆਮਦਨ ਦਾ ਹਰ ਹਿੱਸਾ ₹${v.incomeUnit} ਦਾ ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਖ਼ਰਚ ਦਾ ਅਨੁਪਾਤ ${v.expenditureRatioA}:${v.expenditureRatioB} ਹੈ ਤੇ ਖ਼ਰਚ ਦਾ ਹਰ ਹਿੱਸਾ ₹${v.expenditureUnit} ਦਾ ਹੈ। ਉਨ੍ਹਾਂ ਦੀ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id === 1412) return t(
    `The ratio of men to women in a town is ${v.maleRatio}:${v.femaleRatio}. Among women, the ratio of literate to illiterate residents is ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio}. If ${v.knownCellValue} women are literate, what is the town’s population?`,
    `एक नगर में पुरुषों और महिलाओं की संख्या का अनुपात ${v.maleRatio}:${v.femaleRatio} है। साक्षर और निरक्षर महिलाओं की संख्या का अनुपात ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} है। यदि ${v.knownCellValue} महिलाएँ साक्षर हैं, तो नगर की कुल जनसंख्या कितनी है?`,
    `ਇੱਕ ਸ਼ਹਿਰ ਵਿੱਚ ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.maleRatio}:${v.femaleRatio} ਹੈ। ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਅਤੇ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} ਹੈ। ਜੇ ${v.knownCellValue} ਔਰਤਾਂ ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਹਨ ਤਾਂ ਸ਼ਹਿਰ ਦੀ ਕੁੱਲ ਆਬਾਦੀ ਕਿੰਨੀ ਹੈ?`);
  if (id === 1218) return t(
    `A test has questions worth ${v.denominationA}, ${v.denominationB} and ${v.denominationC} marks in the ratio ${v.ratioA}:${v.ratioB}:${v.ratioC}. Each ratio part represents ${v.commonUnit} questions. How many marks is the test worth?`,
    `एक परीक्षा में ${v.denominationA}, ${v.denominationB} और ${v.denominationC} अंक वाले प्रश्नों की संख्या का अनुपात ${v.ratioA}:${v.ratioB}:${v.ratioC} है। अनुपात के हर भाग में ${v.commonUnit} प्रश्न हैं। परीक्षा कुल कितने अंकों की है?`,
    `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ${v.denominationA}, ${v.denominationB} ਅਤੇ ${v.denominationC} ਅੰਕਾਂ ਵਾਲੇ ਸਵਾਲਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.ratioA}:${v.ratioB}:${v.ratioC} ਹੈ। ਅਨੁਪਾਤ ਦੇ ਹਰੇਕ ਹਿੱਸੇ ਵਿੱਚ ${v.commonUnit} ਸਵਾਲ ਹਨ। ਪ੍ਰੀਖਿਆ ਕੁੱਲ ਕਿੰਨੇ ਅੰਕਾਂ ਦੀ ਹੈ?`);
  if (id === 1022) return t(
    `Two varieties of wheat cost ₹${v.percentA} and ₹${v.percentB} per kg. In what ratio by weight should the first and second varieties be mixed to cost ₹${v.targetPercent} per kg?`,
    `गेहूँ की दो किस्मों की कीमत ₹${v.percentA} और ₹${v.percentB} प्रति किलो है। ₹${v.targetPercent} प्रति किलो का मिश्रण बनाने के लिए पहली और दूसरी किस्म किस अनुपात में मिलाएँ?`,
    `ਕਣਕ ਦੀਆਂ ਦੋ ਕਿਸਮਾਂ ਦੀ ਕੀਮਤ ₹${v.percentA} ਅਤੇ ₹${v.percentB} ਪ੍ਰਤੀ ਕਿਲੋ ਹੈ। ₹${v.targetPercent} ਪ੍ਰਤੀ ਕਿਲੋ ਦਾ ਮਿਸ਼ਰਣ ਬਣਾਉਣ ਲਈ ਪਹਿਲੀ ਅਤੇ ਦੂਜੀ ਕਿਸਮ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਮਿਲਾਈਏ?`);
  if (id === 1009) return t(
    `A trader mixes ${v.quantityA} kg of rice costing ₹${v.averageA} per kg with ${v.quantityB} kg costing ₹${v.averageB} per kg. What is the cost per kg of the mixture?`,
    `₹${v.averageA} प्रति किलो वाले ${v.quantityA} किलो चावल में ₹${v.averageB} प्रति किलो वाले ${v.quantityB} किलो चावल मिलाए गए। मिश्रण की प्रति किलो कीमत क्या है?`,
    `₹${v.averageA} ਪ੍ਰਤੀ ਕਿਲੋ ਵਾਲੇ ${v.quantityA} ਕਿਲੋ ਚੌਲਾਂ ਵਿੱਚ ₹${v.averageB} ਪ੍ਰਤੀ ਕਿਲੋ ਵਾਲੇ ${v.quantityB} ਕਿਲੋ ਚੌਲ ਮਿਲਾਏ ਗਏ। ਮਿਸ਼ਰਣ ਦੀ ਪ੍ਰਤੀ ਕਿਲੋ ਕੀਮਤ ਕੀ ਹੈ?`);
  if (id === 1018 || id === 1019) {
    const profit = id === 1018;
    const price = profit ? t("cost prices","खरीद मूल्य","ਖ਼ਰੀਦ ਕੀਮਤਾਂ") : t("marked prices","अंकित मूल्य","ਅੰਕਿਤ ਕੀਮਤਾਂ");
    const rate = profit ? t("profit","लाभ","ਮੁਨਾਫ਼ਾ") : t("discount","छूट","ਛੋਟ");
    return t(`Two items have ${price} of ₹${v.quantityA} and ₹${v.quantityB}. The ${rate} rates are ${v.averageA}% and ${v.averageB}% respectively. What is the overall ${rate} percentage?`,
      `दो वस्तुओं के ${price} ₹${v.quantityA} और ₹${v.quantityB} हैं। पहली पर ${v.averageA}% और दूसरी पर ${v.averageB}% ${rate} है। कुल ${rate} प्रतिशत कितना है?`,
      `ਦੋ ਵਸਤਾਂ ਦੀਆਂ ${price} ₹${v.quantityA} ਅਤੇ ₹${v.quantityB} ਹਨ। ਪਹਿਲੀ ਉੱਤੇ ${v.averageA}% ਅਤੇ ਦੂਜੀ ਉੱਤੇ ${v.averageB}% ${rate} ਹੈ। ਕੁੱਲ ${rate} ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?`);
  }
  const component = String(v.component), names = labels[component];
  const name = names && t(component,...names);
  if (name && [1002,1005,1008].includes(id)) {
    const unit=component==="gold" ? t("g","ग्राम","ਗ੍ਰਾਮ") : t("L","लीटर","ਲੀਟਰ");
    const first=`${v.quantityA} ${unit}`, second=`${v.quantityB} ${unit}`;
    if (id===1008) return t(
      `A tank holds ${first} of a solution containing ${v.percentA}% ${name}. Another ${second} of solution containing ${v.percentB}% ${name} is added. What percentage of the mixture is ${name}?`,
      `एक टंकी में ${first} घोल है जिसमें ${v.percentA}% ${name} है। इसमें ${second} ऐसा घोल मिलाया गया जिसमें ${v.percentB}% ${name} है। अब मिश्रण में ${name} कितने प्रतिशत है?`,
      `ਇੱਕ ਟੈਂਕੀ ਵਿੱਚ ${first} ਘੋਲ ਹੈ ਜਿਸ ਵਿੱਚ ${v.percentA}% ${name} ਹੈ। ਇਸ ਵਿੱਚ ${second} ਅਜਿਹਾ ਘੋਲ ਮਿਲਾਇਆ ਗਿਆ ਜਿਸ ਵਿੱਚ ${v.percentB}% ${name} ਹੈ। ਹੁਣ ਮਿਸ਼ਰਣ ਵਿੱਚ ${name} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`);
    if (id===1005) return t(
      `Sample A contains ${v.percentA}% ${name} and sample B contains ${v.percentB}% ${name}. If ${first} of A is mixed with ${second} of B, what percentage of the mixture is ${name}?`,
      `नमूने A में ${v.percentA}% और नमूने B में ${v.percentB}% ${name} है। A के ${first} और B के ${second} मिलाने पर मिश्रण में ${name} कितने प्रतिशत होगा?`,
      `ਨਮੂਨੇ A ਵਿੱਚ ${v.percentA}% ਅਤੇ ਨਮੂਨੇ B ਵਿੱਚ ${v.percentB}% ${name} ਹੈ। A ਦੇ ${first} ਅਤੇ B ਦੇ ${second} ਮਿਲਾਉਣ ਨਾਲ ਮਿਸ਼ਰਣ ਵਿੱਚ ${name} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੋਵੇਗਾ?`);
    return t(
      `Two samples measure ${first} and ${second}. They contain ${v.percentA}% and ${v.percentB}% ${name}, respectively. What percentage of the combined sample is ${name}?`,
      `दो नमूनों की मात्राएँ ${first} और ${second} हैं। इनमें क्रमशः ${v.percentA}% और ${v.percentB}% ${name} है। दोनों को मिलाने पर ${name} का प्रतिशत कितना होगा?`,
      `ਦੋ ਨਮੂਨਿਆਂ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ${first} ਅਤੇ ${second} ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${v.percentA}% ਅਤੇ ${v.percentB}% ${name} ਹੈ। ਦੋਵਾਂ ਨੂੰ ਮਿਲਾਉਣ ਨਾਲ ${name} ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨੀ ਹੋਵੇਗੀ?`);
  }
  if(id===1406 && p.language!=="en")return t("",
    `${v.totalPopulation} लोगों में पुरुषों और महिलाओं की संख्या का अनुपात ${v.maleRatio}:${v.femaleRatio} है। साक्षर और निरक्षर लोगों का अनुपात पुरुषों में ${v.maleLiterateRatio}:${v.maleIlliterateRatio} और महिलाओं में ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} है। पूरी आबादी में कितने प्रतिशत लोग साक्षर हैं?`,
    `${v.totalPopulation} ਲੋਕਾਂ ਵਿੱਚ ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${v.maleRatio}:${v.femaleRatio} ਹੈ। ਪੜ੍ਹੇ-ਲਿਖੇ ਅਤੇ ਅਨਪੜ੍ਹ ਲੋਕਾਂ ਦਾ ਅਨੁਪਾਤ ਮਰਦਾਂ ਵਿੱਚ ${v.maleLiterateRatio}:${v.maleIlliterateRatio} ਅਤੇ ਔਰਤਾਂ ਵਿੱਚ ${v.femaleLiterateRatio}:${v.femaleIlliterateRatio} ਹੈ। ਕੁੱਲ ਆਬਾਦੀ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਲੋਕ ਪੜ੍ਹੇ-ਲਿਖੇ ਹਨ?`);
  if(id===1506 && p.language!=="en")return t("",
    `मतदाता सूची में ${v.totalVoters} नाम हैं। इनमें से ${v.turnoutPercent}% ने वोट दिया। डाले गए वोटों में से ${v.invalidPercent}% रद्द हुए। कितने वोट रद्द हुए?`,
    `ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ${v.totalVoters} ਨਾਂ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${v.turnoutPercent}% ਨੇ ਵੋਟ ਪਾਈ। ਪਈਆਂ ਵੋਟਾਂ ਵਿੱਚੋਂ ${v.invalidPercent}% ਰੱਦ ਹੋਈਆਂ। ਕਿੰਨੀਆਂ ਵੋਟਾਂ ਰੱਦ ਹੋਈਆਂ?`);
  if(id===1510 && p.language!=="en")return t("",
    `एक लोकसभा क्षेत्र में ${v.totalVoters} पंजीकृत मतदाता हैं और मतदान ${v.turnoutPercent}% हुआ। यदि डाले गए वोटों में से ${v.invalidPercent}% अमान्य थे, तो अमान्य वोट कितने थे?`,
    `ਇੱਕ ਲੋਕ ਸਭਾ ਹਲਕੇ ਵਿੱਚ ${v.totalVoters} ਦਰਜ ਵੋਟਰ ਹਨ ਅਤੇ ${v.turnoutPercent}% ਵੋਟਾਂ ਪਈਆਂ। ਜੇ ਪਈਆਂ ਵੋਟਾਂ ਵਿੱਚੋਂ ${v.invalidPercent}% ਰੱਦ ਹੋਈਆਂ ਤਾਂ ਰੱਦ ਹੋਈਆਂ ਵੋਟਾਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਸੀ?`);
  if (name && [1004,1006,1007].includes(id)) {
    const container=id===1004?t("batches","खेपों","ਖੇਪਾਂ"):id===1006?t("samples","नमूनों","ਨਮੂਨਿਆਂ"):t("containers","बर्तनों","ਭਾਂਡਿਆਂ");
    return t(`Two ${container}, A and B, contain ${v.percentA}% and ${v.percentB}% ${name}, respectively. What ratio of A to B gives a mixture with ${v.targetPercent}% ${name}?`,
      `दो ${container} A और B में क्रमशः ${v.percentA}% और ${v.percentB}% ${name} है। ${v.targetPercent}% ${name} वाला मिश्रण बनाने के लिए A और B को किस अनुपात में मिलाएँ?`,
      `ਦੋ ${container} A ਅਤੇ B ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${v.percentA}% ਅਤੇ ${v.percentB}% ${name} ਹੈ। ${v.targetPercent}% ${name} ਵਾਲਾ ਮਿਸ਼ਰਣ ਬਣਾਉਣ ਲਈ A ਅਤੇ B ਨੂੰ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਮਿਲਾਈਏ?`);
  }
  if (mixIds.has(id) && name) return t(
    `Mixture A contains ${v.percentA}% ${name} and mixture B contains ${v.percentB}% ${name}. In what ratio should A and B be mixed, in that order, to obtain ${v.targetPercent}% ${name}?`,
    `मिश्रण A में ${v.percentA}% और मिश्रण B में ${v.percentB}% ${name} है। ${v.targetPercent}% ${name} वाला मिश्रण बनाने के लिए A और B की मात्राओं का अनुपात क्या होना चाहिए?`,
    `ਮਿਸ਼ਰਣ A ਵਿੱਚ ${v.percentA}% ਅਤੇ ਮਿਸ਼ਰਣ B ਵਿੱਚ ${v.percentB}% ${name} ਹੈ। ${v.targetPercent}% ${name} ਵਾਲਾ ਮਿਸ਼ਰਣ ਬਣਾਉਣ ਲਈ A ਅਤੇ B ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?`);
  if (id === 1010 || id === 1023) return t(
    `The ${v.quantityA} students in section A scored an average of ${v.averageA} marks. The ${v.quantityB} students in section B averaged ${v.averageB} marks on the same test. What was the average for both sections together?`,
    `एक परीक्षा में सेक्शन A के ${v.quantityA} विद्यार्थियों के औसत अंक ${v.averageA} और सेक्शन B के ${v.quantityB} विद्यार्थियों के औसत अंक ${v.averageB} थे। दोनों सेक्शनों के सभी विद्यार्थियों के औसत अंक कितने थे?`,
    `ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਸੈਕਸ਼ਨ A ਦੇ ${v.quantityA} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ${v.averageA} ਸਨ ਅਤੇ ਸੈਕਸ਼ਨ B ਦੇ ${v.quantityB} ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ${v.averageB} ਸਨ। ਦੋਵੇਂ ਸੈਕਸ਼ਨਾਂ ਦੇ ਸਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਔਸਤ ਅੰਕ ਕਿੰਨੇ ਸਨ?`);
  if (id === 1011) return t(
    `The average monthly salary is ₹${v.averageA} for the ${v.quantityA} employees in department A and ₹${v.averageB} for the ${v.quantityB} employees in department B. What is the average monthly salary across both departments?`,
    `विभाग A के ${v.quantityA} कर्मचारियों का औसत मासिक वेतन ₹${v.averageA} है और विभाग B के ${v.quantityB} कर्मचारियों का ₹${v.averageB} है। दोनों विभागों को मिलाकर औसत मासिक वेतन कितना है?`,
    `ਵਿਭਾਗ A ਦੇ ${v.quantityA} ਕਰਮਚਾਰੀਆਂ ਦੀ ਔਸਤ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹ ₹${v.averageA} ਹੈ ਅਤੇ ਵਿਭਾਗ B ਦੇ ${v.quantityB} ਕਰਮਚਾਰੀਆਂ ਦੀ ₹${v.averageB} ਹੈ। ਦੋਵਾਂ ਵਿਭਾਗਾਂ ਦੇ ਸਾਰੇ ਕਰਮਚਾਰੀਆਂ ਦੀ ਔਸਤ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹ ਕਿੰਨੀ ਹੈ?`);
  if ([1305,1306,1313].includes(id)) {
    const pair = id === 1313 ? t("cars","कारें","ਕਾਰਾਂ") : id === 1306 ? t("motorcycles","मोटरसाइकिलें","ਮੋਟਰਸਾਈਕਲ") : t("cyclists","साइकिल सवार","ਸਾਈਕਲ ਸਵਾਰ");
    return t(`Two ${pair}, A and B, travel in the same direction at ${v.speedA} km/h and ${v.speedB} km/h respectively. B is ${v.leadDistance} metres ahead of A. How many seconds will A take to catch up with B?`,
      `दो ${pair} A और B एक ही दिशा में क्रमशः ${v.speedA} और ${v.speedB} किमी प्रति घंटा की चाल से चल रहे हैं। B इस समय A से ${v.leadDistance} मीटर आगे है। A कितने सेकंड में B तक पहुँच जाएगा?`,
      `ਦੋ ${pair} A ਅਤੇ B ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${v.speedA} ਅਤੇ ${v.speedB} ਕਿਲੋਮੀਟਰ ਪ੍ਰਤੀ ਘੰਟਾ ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਚੱਲ ਰਹੇ ਹਨ। B ਇਸ ਵੇਲੇ A ਤੋਂ ${v.leadDistance} ਮੀਟਰ ਅੱਗੇ ਹੈ। A ਕਿੰਨੇ ਸਕਿੰਟਾਂ ਵਿੱਚ B ਦੇ ਬਰਾਬਰ ਪਹੁੰਚੇਗਾ?`);
  }
  if (id === 1321) return t(
    `A journey used to take ${v.oldTime} hours. The ratio of the old speed to the new speed is ${v.speedRatioA}:${v.speedRatioB}. How many hours does the traveller save on the same journey?`,
    `एक यात्रा में पहले ${v.oldTime} घंटे लगते थे। पुरानी और नई चाल का अनुपात ${v.speedRatioA}:${v.speedRatioB} है। उसी यात्रा में अब कितने घंटे बचते हैं?`,
    `ਇੱਕ ਸਫ਼ਰ ਤੈਅ ਕਰਨ ਵਿੱਚ ਪਹਿਲਾਂ ${v.oldTime} ਘੰਟੇ ਲੱਗਦੇ ਸਨ। ਪੁਰਾਣੀ ਅਤੇ ਨਵੀਂ ਰਫ਼ਤਾਰ ਦਾ ਅਨੁਪਾਤ ${v.speedRatioA}:${v.speedRatioB} ਹੈ। ਹੁਣ ਉਸੇ ਸਫ਼ਰ ਵਿੱਚ ਕਿੰਨੇ ਘੰਟੇ ਬਚਦੇ ਹਨ?`);
  if (id === 1513 || id === 1514) {
    const who = id === 1513 ? t("winner","विजेता","ਜੇਤੂ") : t("runner-up","हारने वाले","ਹਾਰਨ ਵਾਲੇ");
    return t(`In an election between two candidates, ${v.totalValidVotes} votes were valid. The margin of victory was ${v.winningMargin} votes. How many votes did the ${who} receive?`,
      `दो उम्मीदवारों के बीच हुए चुनाव में ${v.totalValidVotes} मत वैध थे। जीत का अंतर ${v.winningMargin} मत था। ${who} उम्मीदवार को कितने मत मिले?`,
      `ਦੋ ਉਮੀਦਵਾਰਾਂ ਵਿਚਕਾਰ ਹੋਈ ਚੋਣ ਵਿੱਚ ${v.totalValidVotes} ਵੋਟਾਂ ਜਾਇਜ਼ ਸਨ। ਜਿੱਤ ਦਾ ਫ਼ਰਕ ${v.winningMargin} ਵੋਟਾਂ ਸੀ। ${who} ਉਮੀਦਵਾਰ ਨੂੰ ਕਿੰਨੀਆਂ ਵੋਟਾਂ ਮਿਲੀਆਂ?`);
  }
  if (id === 1520) return t(
    `In a two-candidate election, ${v.turnoutPercent}% of registered voters voted and ${v.validPercent}% of the votes cast were valid. A and B shared the valid votes in the ratio ${v.candidateRatioA}:${v.candidateRatioB}. A received ${v.candidateVotes} votes. How many voters were registered?`,
    `पंजीकृत मतदाताओं में से ${v.turnoutPercent}% ने वोट डाला। डाले गए वोटों में से ${v.validPercent}% वैध थे। सभी वैध वोट A और B के बीच ${v.candidateRatioA}:${v.candidateRatioB} के अनुपात में बँटे। A को ${v.candidateVotes} वोट मिले। कुल कितने मतदाता पंजीकृत थे?`,
    `ਦਰਜ ਵੋਟਰਾਂ ਵਿੱਚੋਂ ${v.turnoutPercent}% ਨੇ ਵੋਟ ਪਾਈ। ਪਈਆਂ ਵੋਟਾਂ ਵਿੱਚੋਂ ${v.validPercent}% ਜਾਇਜ਼ ਸਨ। ਸਾਰੀਆਂ ਜਾਇਜ਼ ਵੋਟਾਂ A ਅਤੇ B ਵਿਚਕਾਰ ${v.candidateRatioA}:${v.candidateRatioB} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀਆਂ ਗਈਆਂ। A ਨੂੰ ${v.candidateVotes} ਵੋਟਾਂ ਮਿਲੀਆਂ। ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵੋਟਰ ਸਨ?`);
  if (id === 1522) return t(
    `A survey received ${v.totalResponses} responses. The ratio of yes to no responses was ${v.candidateRatioA}:${v.candidateRatioB}. If these were the only two choices, how many people answered yes?`,
    `एक सर्वेक्षण में ${v.totalResponses} लोगों ने हाँ या नहीं में उत्तर दिया। हाँ और नहीं का अनुपात ${v.candidateRatioA}:${v.candidateRatioB} था। कितने लोगों ने हाँ कहा?`,
    `ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ ${v.totalResponses} ਲੋਕਾਂ ਨੇ ਹਾਂ ਜਾਂ ਨਾਂਹ ਵਿੱਚ ਜਵਾਬ ਦਿੱਤਾ। ਹਾਂ ਅਤੇ ਨਾਂਹ ਦਾ ਅਨੁਪਾਤ ${v.candidateRatioA}:${v.candidateRatioB} ਸੀ। ਕਿੰਨੇ ਲੋਕਾਂ ਨੇ ਹਾਂ ਕਿਹਾ?`);
  if (id === 1614) return t(
    `On two maps of the same park, the lengths of the same path are in the ratio ${v.scaleRatioA}:${v.scaleRatioB}. What is the ratio of the areas occupied by the park on the two maps?`,
    `एक पार्क के दो नक्शों में एक ही रास्ते की लंबाइयों का अनुपात ${v.scaleRatioA}:${v.scaleRatioB} है। दोनों नक्शों में पार्क के क्षेत्रफलों का अनुपात क्या है?`,
    `ਇੱਕ ਪਾਰਕ ਦੇ ਦੋ ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਇੱਕੋ ਰਸਤੇ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ${v.scaleRatioA}:${v.scaleRatioB} ਹੈ। ਦੋਵਾਂ ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਪਾਰਕ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id === 1615) return t(
    `The areas occupied by the same park on two maps are in the ratio ${v.areaRatioA}:${v.areaRatioB}. What is the ratio of the lengths of the same path on the two maps?`,
    `दो नक्शों में एक ही पार्क के क्षेत्रफलों का अनुपात ${v.areaRatioA}:${v.areaRatioB} है। इन नक्शों में एक ही रास्ते की लंबाइयों का अनुपात क्या है?`,
    `ਦੋ ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਇੱਕੋ ਪਾਰਕ ਦੇ ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ${v.areaRatioA}:${v.areaRatioB} ਹੈ। ਇਨ੍ਹਾਂ ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਇੱਕੋ ਰਸਤੇ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
  if (id >= 1201 && id < 1218) {
    const kind = String(v.itemName);
    const item = labels[kind];
    if (item) {
      const hiPlural = kind === "coins" ? "सिक्कों" : item[0]+"ों";
      const feminine = kind === "stamps" || kind === "tickets";
      const paPlural = feminine ? item[1] : kind === "coins" ? "ਸਿੱਕਿਆਂ" : item[1]+"ਾਂ";
      const paPrefix = feminine ? "ਵਾਲੀਆਂ" : "ਵਾਲੇ";
      source = source
        .replace(/(?:ਮੁੱਲ )?ਵਾਲੀਆਂ ਵਸਤਾਂ ਦੀ ਗਿਣਤੀ/g, `${paPrefix} ${paPlural} ਦੀ ਗਿਣਤੀ`)
        .replace(/(?:मूल्य )?वाली वस्तुओं की संख्या/g, `वाले ${hiPlural} की संख्या`)
        .replace("ਮੁੱਲ ਵਾਲੀਆਂ ਕੁੱਲ", `${paPrefix} ਕੁੱਲ`).replace("वस्तुएं", item[0])
        .replace("मूल्य वाली कुल", "वाले कुल");
      if (id === 1211) source = source.replace("ਵਸਤਾਂ",item[1]);
      if (id === 1204) {
        const swap = v.swapCount;
        source = t(
          `A cashier has ₹${v.denominationA}, ₹${v.denominationB} and ₹${v.denominationC} ${kind} in the ratio ${v.ratioA}:${v.ratioB}:${v.ratioC}. Each part represents ${v.commonUnit} ${kind}. The cashier exchanges ${swap} of the ₹${v.fromDenomination} ${kind} for the same number of ₹${v.toDenomination} ${kind}. What is the new total value?`,
          `एक कैशियर के पास ₹${v.denominationA}, ₹${v.denominationB} और ₹${v.denominationC} के ${item[0]} ${v.ratioA}:${v.ratioB}:${v.ratioC} के अनुपात में हैं। एक हिस्से में ${v.commonUnit} ${item[0]} हैं। वह ₹${v.fromDenomination} के ${swap} ${item[0]} हटाकर उनकी जगह ₹${v.toDenomination} के उतने ही ${item[0]} रखता है। अब कुल रकम कितनी है?`,
          `ਇੱਕ ਕੈਸ਼ੀਅਰ ਕੋਲ ₹${v.denominationA}, ₹${v.denominationB} ਅਤੇ ₹${v.denominationC} ਦੇ ${item[1]} ${v.ratioA}:${v.ratioB}:${v.ratioC} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ${v.commonUnit} ${item[1]} ਹਨ। ਉਹ ₹${v.fromDenomination} ਦੇ ${swap} ${item[1]} ਹਟਾ ਕੇ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ₹${v.toDenomination} ਦੇ ਓਨੇ ਹੀ ${item[1]} ਰੱਖਦਾ ਹੈ। ਹੁਣ ਕੁੱਲ ਰਕਮ ਕਿੰਨੀ ਹੈ?`);
      }
    }
  }
  if (name) source = source.replaceAll("ਮੁੱਖ ਘਟਕ",name).replaceAll("मुख्य घटक",name);
  return source.replaceAll("similar similar","similar").replaceAll("Rs. ","₹")
    .replaceAll("ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਦਾ ਅਨੁਪਾਤ","ਦੀਆਂ ਮੌਜੂਦਾ ਉਮਰਾਂ ਦਾ ਅਨੁਪਾਤ")
    .replaceAll("Use the same common unit for both ratios.","One part represents the same amount of money in both ratios.")
    .replaceAll("ਦੋਵੇਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਇੱਕੋ ਇਕਾਈ ਹੈ।","ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਇੱਕ ਹਿੱਸੇ ਦੀ ਰਕਮ ਬਰਾਬਰ ਹੈ।");
}

const mixIds = new Set([1001,1004,1006,1007,1016,1017,1026,1027]);

// 953 asks for income, 954 for spend. In both cases savings = income minus spend.
function savingsEquationSteps(p: Rap003Parameters, solver: Rap003SolverResult) {
  const v = p.variables, t = local(p);
  const findIncome = p.taskKind === "incomeFromSavingsRatio";
  const ia = Number(v.incomeRatioA), ib = Number(v.incomeRatioB);
  const ea = Number(v.expenditureRatioA), eb = Number(v.expenditureRatioB);
  const sa = Number(v.savingsRatioA), sb = Number(v.savingsRatioB);
  const first = p.language === "en" ? String(v.personA) : "A";
  const second = p.language === "en" ? String(v.personB) : "B";
  const given = Number(findIncome ? v.givenExpenditureB : v.givenIncomeA);
  const givenParts = findIncome ? eb : ia;
  const unit = given / givenParts;
  const knownA = unit * (findIncome ? ea : ia), knownB = unit * (findIncome ? eb : ib);
  const a = findIncome ? ia : ea, b = findIncome ? ib : eb;
  const left = findIncome ? `${a}x-${knownA}` : `${knownA}-${a}x`;
  const right = findIncome ? `${b}x-${knownB}` : `${knownB}-${b}x`;
  const expandedLeft = findIncome ? `${sb*a}x-${sb*knownA}` : `${sb*knownA}-${sb*a}x`;
  const expandedRight = findIncome ? `${sa*b}x-${sa*knownB}` : `${sa*knownB}-${sa*b}x`;
  const coefficient = Math.abs(sb*a - sa*b);
  const amount = Math.abs(sb*knownA - sa*knownB);
  const x = amount / coefficient;
  const targetA = v.targetPerson === v.personA;
  const target = targetA ? first : second;
  const parts = targetA ? a : b;
  const step = (words: string, math: string) => {
    const grouped = math.replace(/\d{4,}/g, digits =>
      Number(digits).toLocaleString("en-IN").replaceAll(",", "{,}"));
    return `${words}\n\n$$${grouped}$$`;
  };
  return [
    step(findIncome
      ? t(`${second} spends ₹${given.toLocaleString("en-IN")}, which represents ${eb} parts. Use that to find what ${first} spends.`,
          `${second} का खर्च ₹${given.toLocaleString("en-IN")} है, जो ${eb} हिस्सों के बराबर है। इससे ${first} का खर्च निकालें।`,
          `${second} ਦਾ ਖ਼ਰਚ ₹${given.toLocaleString("en-IN")} ਹੈ, ਜੋ ${eb} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਤੋਂ ${first} ਦਾ ਖ਼ਰਚ ਕੱਢੋ।`)
      : t(`${first} earns ₹${given.toLocaleString("en-IN")}, which represents ${ia} parts. Use that to find what ${second} earns.`,
          `${first} की आय ₹${given.toLocaleString("en-IN")} है, जो ${ia} हिस्सों के बराबर है। इससे ${second} की आय निकालें।`,
          `${first} ਦੀ ਆਮਦਨ ₹${given.toLocaleString("en-IN")} ਹੈ, ਜੋ ${ia} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ। ਇਸ ਤੋਂ ${second} ਦੀ ਆਮਦਨ ਕੱਢੋ।`),
      `${given}\\div${givenParts}=${unit},\\qquad ${findIncome ? ea : ib}\\times${unit}=${findIncome ? knownA : knownB}`),
    step(findIncome
      ? t(`Let x be one income part. Their incomes are ${a}x and ${b}x. Subtract each person's spending to get their savings, in the ratio ${sa}:${sb}.`,
          `आय का एक हिस्सा x मानें। दोनों की आय क्रमशः ${a}x और ${b}x है। अपनी-अपनी आय में से खर्च घटाने पर बचत का अनुपात ${sa}:${sb} है।`,
          `ਆਮਦਨ ਦਾ ਇੱਕ ਹਿੱਸਾ x ਮੰਨੋ। ਦੋਵਾਂ ਦੀ ਆਮਦਨ ਕ੍ਰਮਵਾਰ ${a}x ਅਤੇ ${b}x ਹੈ। ਹਰੇਕ ਦੀ ਆਮਦਨ ਵਿੱਚੋਂ ਉਸ ਦਾ ਖ਼ਰਚ ਘਟਾਉਣ ਨਾਲ ਬੱਚਤ ਮਿਲਦੀ ਹੈ। ਬੱਚਤਾਂ ਦਾ ਅਨੁਪਾਤ ${sa}:${sb} ਹੈ।`)
      : t(`Let x be one spending part. Their expenses are ${a}x and ${b}x. Subtract these from their incomes to get their savings, in the ratio ${sa}:${sb}.`,
          `खर्च का एक हिस्सा x मानें। दोनों के खर्च क्रमशः ${a}x और ${b}x हैं। इन्हें उनकी आय में से घटाने पर बचत का अनुपात ${sa}:${sb} है।`,
          `ਖ਼ਰਚ ਦਾ ਇੱਕ ਹਿੱਸਾ x ਮੰਨੋ। ਦੋਵਾਂ ਦੇ ਖ਼ਰਚੇ ਕ੍ਰਮਵਾਰ ${a}x ਅਤੇ ${b}x ਹਨ। ਆਪਣੀ-ਆਪਣੀ ਆਮਦਨ ਵਿੱਚੋਂ ਖ਼ਰਚ ਘਟਾਉਣ ਨਾਲ ਬੱਚਤਾਂ ਦਾ ਅਨੁਪਾਤ ${sa}:${sb} ਬਣਦਾ ਹੈ।`),
      `\\frac{${left}}{${right}}=\\frac{${sa}}{${sb}}`),
    step(t("Cross-multiply and expand both brackets.", "तिरछा गुणा करें और दोनों कोष्ठक खोलें।", "ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ ਅਤੇ ਦੋਵੇਂ ਬਰੈਕਟ ਖੋਲ੍ਹੋ।"),
      `\\begin{aligned}${sb}(${left})&=${sa}(${right})\\\\ ${expandedLeft}&=${expandedRight}\\end{aligned}`),
    step(t("Collect the x terms on one side and the amounts on the other.", "x वाले पद एक ओर और रकम दूसरी ओर रखें।", "x ਵਾਲੇ ਪਦ ਇੱਕ ਪਾਸੇ ਅਤੇ ਰਕਮਾਂ ਦੂਜੇ ਪਾਸੇ ਲਿਆਓ।"),
      `(${Math.max(sb*a,sa*b)}-${Math.min(sb*a,sa*b)})x=${Math.max(sb*knownA,sa*knownB)}-${Math.min(sb*knownA,sa*knownB)},\\quad x=${coefficient === 1 ? amount : `\\frac{${amount}}{${coefficient}}=${x}`}`),
    step(findIncome
      ? t(`${target}'s income is ${parts} parts.`, `${target} की आय ${parts} हिस्सों के बराबर है।`, `${target} ਦੀ ਆਮਦਨ ${parts} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ।`)
      : t(`${target}'s spending is ${parts} parts.`, `${target} का खर्च ${parts} हिस्सों के बराबर है।`, `${target} ਦਾ ਖ਼ਰਚ ${parts} ਹਿੱਸਿਆਂ ਦੇ ਬਰਾਬਰ ਹੈ।`),
      `${parts}\\times${x}=\\text{₹}${solver.answerValue}`),
  ];
}

export function reviewSteps(p: Rap003Parameters, solver: Rap003SolverResult, lines: readonly string[]) {
  const t = local(p), v = p.variables, id = Number(p.questionLanguageId.slice(7));
  const answer = String(solver.answerValue).replaceAll("$$","");
  const step = (why: string, calculation: string) => `${why}\n\n$$\\Rightarrow ${calculation}$$`;
  if (id === 953 || id === 954) return savingsEquationSteps(p, solver);
  if(id===1524){
    const n=Number(v.totalVoters),valid=Number(v.totalValidVotes),percent=Number(v.validPercent);
    const cast=valid*100/percent;
    return [
      step(t("The valid votes are a percentage of all votes cast. Work back to the number cast.","वैध मत डाले गए मतों का एक प्रतिशत हैं। पहले कुल डाले गए मत निकालें।","ਜਾਇਜ਼ ਵੋਟਾਂ ਪਈਆਂ ਵੋਟਾਂ ਦਾ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਹਨ। ਪਹਿਲਾਂ ਕੁੱਲ ਪਈਆਂ ਵੋਟਾਂ ਕੱਢੋ।"),`${valid}\\times\\frac{100}{${percent}}=${cast}`),
      step(t("For turnout, compare the votes cast with all registered voters.","मतदान प्रतिशत के लिए डाले गए मतों की तुलना सभी पंजीकृत मतदाताओं से करें।","ਮਤਦਾਨ ਦੀ ਪ੍ਰਤੀਸ਼ਤਤਾ ਲਈ ਪਈਆਂ ਵੋਟਾਂ ਦੀ ਤੁਲਨਾ ਸਾਰੇ ਦਰਜ ਵੋਟਰਾਂ ਨਾਲ ਕਰੋ।"),`\\frac{${cast}}{${n}}\\times 100=${answer}\\%`)
    ];
  }
  if ([1513,1514].includes(id)) {
    const n=Number(v.totalValidVotes),margin=Number(v.winningMargin),lower=(n-margin)/2;
    return [
      step(t("Set aside the winning margin. Both candidates now have the same number of votes.","जीत का अंतर हटा दें। अब दोनों उम्मीदवारों के मत बराबर हैं।","ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਕੱਢ ਦਿਓ। ਹੁਣ ਦੋਵਾਂ ਉਮੀਦਵਾਰਾਂ ਦੀਆਂ ਵੋਟਾਂ ਬਰਾਬਰ ਹਨ।"),`${n}-${margin}=${n-margin}`),
      step(t("Half the remaining votes belong to the runner-up.","बचे हुए मतों में से आधे हारने वाले उम्मीदवार के हैं।","ਬਾਕੀ ਵੋਟਾਂ ਵਿੱਚੋਂ ਅੱਧੀਆਂ ਹਾਰਨ ਵਾਲੇ ਉਮੀਦਵਾਰ ਦੀਆਂ ਹਨ।"),`${n-margin}\\div 2=${lower}`),
      ...(id===1513?[step(t("Add the margin back to get the winner’s votes.","विजेता के मत निकालने के लिए जीत का अंतर वापस जोड़ें।","ਜੇਤੂ ਦੀਆਂ ਵੋਟਾਂ ਪਤਾ ਕਰਨ ਲਈ ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਮੁੜ ਜੋੜੋ।"),`${lower}+${margin}=${lower+margin}`)]:[])
    ];
  }
  if (id===1518){
    const n=Number(v.totalValidVotes),a=100+Number(v.morePercent);
    return [
      step(t(`For every 100 votes for ${v.candidateB}, how many went to ${v.candidateA}?`,"B को मिले हर 100 मतों पर A को कितने मत मिले?","B ਨੂੰ ਮਿਲੀਆਂ ਹਰ 100 ਵੋਟਾਂ ਪਿੱਛੇ A ਨੂੰ ਕਿੰਨੀਆਂ ਵੋਟਾਂ ਮਿਲੀਆਂ?"),`100+${v.morePercent}=${a}`),
      step(t("Add both shares to find the total number of parts.","कुल भाग निकालने के लिए दोनों हिस्से जोड़ें।","ਕੁੱਲ ਹਿੱਸੇ ਕੱਢਣ ਲਈ ਦੋਵੇਂ ਹਿੱਸੇ ਜੋੜੋ।"),`${a}+100=${a+100}`),
      step(t(`${v.candidateA} received ${a} of these parts.`,`A को इनमें से ${a} भाग मिले।`,`A ਨੂੰ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${a} ਹਿੱਸੇ ਮਿਲੇ।`),`${n}\\times\\frac{${a}}{${a+100}}=${answer}`)
    ];
  }
  if([1305,1306,1313].includes(id)){
    const a=Number(v.speedA),b=Number(v.speedB),gap=Number(v.leadDistance);
    const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
    const factor=gcd((a-b)*5,18);
    const speed=factor===18?String((a-b)*5/18):`\\frac{${(a-b)*5/factor}}{${18/factor}}`;
    if(a>b&&Number(answer)*(a-b)*5===gap*18)return [
      step(t("Both travel in the same direction. Subtract the speeds to find how fast A closes the gap.","दोनों एक ही दिशा में चल रहे हैं। चालों का अंतर बताता है कि A कितनी तेज़ी से दूरी कम करता है।","ਦੋਵੇਂ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਜਾ ਰਹੇ ਹਨ। ਚਾਲਾਂ ਦਾ ਫ਼ਰਕ ਦੱਸਦਾ ਹੈ ਕਿ A ਕਿੰਨੀ ਤੇਜ਼ੀ ਨਾਲ ਦੂਰੀ ਘਟਾਉਂਦਾ ਹੈ।"),`${a}-${b}=${a-b}`),
      step(t("The gap is in metres, so convert kilometres per hour to metres per second.","दूरी मीटर में है। इसलिए चाल को किमी प्रति घंटे से मीटर प्रति सेकंड में बदलें।","ਦੂਰੀ ਮੀਟਰਾਂ ਵਿੱਚ ਹੈ। ਇਸ ਲਈ ਚਾਲ ਨੂੰ ਕਿਲੋਮੀਟਰ ਪ੍ਰਤੀ ਘੰਟਾ ਤੋਂ ਮੀਟਰ ਪ੍ਰਤੀ ਸਕਿੰਟ ਵਿੱਚ ਬਦਲੋ।"),`${a-b}\\times\\frac{5}{18}=${speed}`),
      step(t("Divide the gap by the distance A gains each second to get the time in seconds.","दूरी को हर सेकंड कम होने वाली दूरी से भाग देने पर समय सेकंड में मिलेगा।","ਦੂਰੀ ਨੂੰ ਹਰ ਸਕਿੰਟ ਘਟਦੀ ਦੂਰੀ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਸਮਾਂ ਸਕਿੰਟਾਂ ਵਿੱਚ ਮਿਲੇਗਾ।"),`${gap}\\div ${speed}=${answer}`)
    ];
  }
  if((id===1602&&v.solidName==="spheres")||(id===1605&&v.shapeName==="spheres")){
    const a=Number(v.sideRatioA??v.radiusRatioA),b=Number(v.sideRatioB??v.radiusRatioB),power=id===1602?3:2;
    return [step(power===3?t("The volume of a sphere is proportional to the cube of its radius.","गोले का आयतन उसकी त्रिज्या के घन के समानुपाती होता है।","ਗੋਲੇ ਦਾ ਆਇਤਨ ਉਸ ਦੇ ਅਰਧ ਵਿਆਸ ਦੇ ਘਣ ਦੇ ਸਿੱਧੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ।"):t("A sphere’s surface area is proportional to the square of its radius.","गोले का पृष्ठीय क्षेत्रफल उसकी त्रिज्या के वर्ग के समानुपाती होता है।","ਗੋਲੇ ਦਾ ਸਤ੍ਹਾ ਖੇਤਰਫਲ ਉਸ ਦੇ ਅਰਧ ਵਿਆਸ ਦੇ ਵਰਗ ਦੇ ਸਿੱਧੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ।"),`${a}^${power}:${b}^${power}=${answer}`)];
  }
  if (p.canonicalProblemId==="RAP-CP-017") return replacementSteps(p,answer);
  if (id===1416) {
    const parts=Number(v.ratioA)+Number(v.ratioB)+Number(v.ratioC), group=Number(v.totalPopulation)*Number(v.ratioA)/parts;
    return [
      step(t("Find the number of students in the first group.","पहले समूह के विद्यार्थियों की संख्या निकालें।","ਪਹਿਲੇ ਗਰੁੱਪ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ।"),
        `${v.totalPopulation}\\div ${parts}\\times ${v.ratioA}=${group}`),
      step(t("Use the pass-to-fail ratio within this group to count the students who passed.","पहले समूह में पास और फेल का अनुपात लेकर पास होने वाले विद्यार्थियों की संख्या निकालें।","ਪਹਿਲੇ ਗਰੁੱਪ ਵਿੱਚ ਪਾਸ ਤੇ ਫੇਲ੍ਹ ਦਾ ਅਨੁਪਾਤ ਵਰਤ ਕੇ ਪਾਸ ਹੋਏ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ।"),
        `${group}\\times\\frac{${v.passRatioA}}{${v.passRatioA}+${v.failRatioA}}=${answer}`)
    ];
  }
  if (id===1003 || id===1015) {
    const amounts=["A","B","C"].map(key=>Number(v["ratio"+key+"Component"]));
    const totals=["A","B","C"].map((key,i)=>amounts[i]!+Number(v["ratio"+key+"Other"]));
    const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
    const size=totals.reduce((a,b)=>a/gcd(a,b)*b);
    const parts=amounts.map((n,i)=>size*n/totals[i]!);
    const sum=parts.reduce((a,b)=>a+b);
    const ingredient=String(v.component), names=labels[ingredient]!;
    const what=t(ingredient,...names);
    return [
      step(t("Take equal amounts of all three mixtures. Choose a size that divides evenly by the total parts in each ratio.",
        "तीनों मिश्रण बराबर मात्रा में लें। ऐसी मात्रा चुनें जो हर अनुपात के कुल हिस्सों में पूरी बँट जाए।",
        "ਤਿੰਨੇ ਮਿਸ਼ਰਣ ਬਰਾਬਰ ਮਾਤਰਾ ਵਿੱਚ ਲਓ। ਅਜਿਹੀ ਮਾਤਰਾ ਚੁਣੋ ਜੋ ਹਰ ਅਨੁਪਾਤ ਦੇ ਕੁੱਲ ਹਿੱਸਿਆਂ ਵਿੱਚ ਪੂਰੀ ਵੰਡੀ ਜਾਵੇ।"),
        `${size}+${size}+${size}=${3*size}`),
      step(t(`Find the amount of ${what} in each mixture.`,`हर मिश्रण में ${what} की मात्रा निकालें।`,`ਹਰ ਮਿਸ਼ਰਣ ਵਿੱਚ ${what} ਦੀ ਮਾਤਰਾ ਕੱਢੋ।`),
        amounts.map((n,i)=>`${size}\\times\\frac{${n}}{${totals[i]}}=${parts[i]}`).join(",\\quad ")),
      step(t("Add those amounts. Subtract the sum from the total to find how much of everything else is present.",
        "इन मात्राओं को जोड़ें। बाकी पदार्थों की मात्रा के लिए कुल में से यह योग घटाएँ।",
        "ਇਹ ਮਾਤਰਾਵਾਂ ਜੋੜੋ। ਬਾਕੀ ਪਦਾਰਥਾਂ ਦੀ ਮਾਤਰਾ ਲਈ ਕੁੱਲ ਵਿੱਚੋਂ ਇਹ ਜੋੜ ਘਟਾਓ।"),
        `${parts.join("+")}=${sum},\\quad ${3*size}-${sum}=${3*size-sum}`),
      step(t(`Write the amount of ${what} first and simplify the ratio.`,`पहले ${what} की मात्रा लिखकर अनुपात सरल करें।`,`ਪਹਿਲਾਂ ${what} ਦੀ ਮਾਤਰਾ ਲਿਖ ਕੇ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।`),
        `${sum}:${3*size-sum}=${answer}`),
    ];
  }
  if (id===1516 || id===1519) {
    const a=Number(v.candidateRatioA), b=Number(v.candidateRatioB);
    const share=id===1516 ? Math.max(a,b) : Math.abs(a-b);
    return [
      step(t("Add both candidates’ parts to count all valid votes in the ratio.",
        "कुल वैध मतों के हिस्से निकालने के लिए दोनों उम्मीदवारों के हिस्से जोड़ें।",
        "ਕੁੱਲ ਜਾਇਜ਼ ਵੋਟਾਂ ਦੇ ਹਿੱਸੇ ਕੱਢਣ ਲਈ ਦੋਵਾਂ ਉਮੀਦਵਾਰਾਂ ਦੇ ਹਿੱਸੇ ਜੋੜੋ।"),
        `${a}+${b}=${a+b}`),
      ...(id===1519?[step(t("Subtract the smaller share from the larger to find the winning margin in parts.",
        "जीत का अंतर निकालने के लिए बड़े हिस्से से छोटा हिस्सा घटाएँ।","ਜਿੱਤ ਦਾ ਫ਼ਰਕ ਕੱਢਣ ਲਈ ਵੱਡੇ ਹਿੱਸੇ ਵਿੱਚੋਂ ਛੋਟਾ ਹਿੱਸਾ ਘਟਾਓ।"),
        `${Math.max(a,b)}-${Math.min(a,b)}=${share}`)]:[]),
      step(id===1516?t("Divide the winner’s parts by all the parts and multiply by 100.",
        "विजेता के हिस्सों को कुल हिस्सों से भाग देकर 100 से गुणा करें।","ਜੇਤੂ ਦੇ ਹਿੱਸਿਆਂ ਨੂੰ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।")
        :t("Divide the margin by all the parts and multiply by 100.",
        "अंतर को कुल हिस्सों से भाग देकर 100 से गुणा करें।","ਫ਼ਰਕ ਨੂੰ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `\\frac{${share}}{${a+b}}\\times100${share*100/(a+b)===Number(answer)?"=":"\\approx "}${answer}\\%`),
    ];
  }
  if (id===1014) {
    const q=[Number(v.quantityA),Number(v.quantityB),Number(v.quantityC)];
    const rates=[Number(v.percentA),Number(v.percentB),Number(v.percentC)];
    const total=q.reduce((a,b)=>a+b), acid=q.map((n,i)=>n*rates[i]!/100);
    const sum=Number(acid.reduce((a,b)=>a+b).toFixed(6));
    return [
      step(t("Find the litres of acid in each solution.","हर घोल में अम्ल की मात्रा लीटर में निकालें।","ਹਰ ਘੋਲ ਵਿੱਚ ਤੇਜ਼ਾਬ ਦੀ ਮਾਤਰਾ ਲੀਟਰਾਂ ਵਿੱਚ ਕੱਢੋ।"),
        q.map((n,i)=>`${n}\\times\\frac{${rates[i]}}{100}=${acid[i]}`).join(",\\quad ")),
      step(t("Add the acid amounts and the solution volumes separately.","अम्ल की मात्राएँ और घोल की मात्राएँ अलग-अलग जोड़ें।","ਤੇਜ਼ਾਬ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਤੇ ਘੋਲ ਦੀਆਂ ਮਾਤਰਾਵਾਂ ਵੱਖ-ਵੱਖ ਜੋੜੋ।"),
        `${acid.join("+")}=${sum},\\quad ${q.join("+")}=${total}`),
      step(t("Divide the acid volume by the total volume and multiply by 100.","अम्ल की मात्रा को कुल मात्रा से भाग देकर 100 से गुणा करें।","ਤੇਜ਼ਾਬ ਦੀ ਮਾਤਰਾ ਨੂੰ ਕੁੱਲ ਮਾਤਰਾ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `\\frac{${sum}}{${total}}\\times100${Math.abs(sum*100/total-Number(answer))<1e-8?"=":"\\approx "}${answer}\\%`)
    ];
  }
  if (id===1403 || id===1406) {
    const total=Number(v.totalPopulation);
    const literate=Math.round(total*(Number(v.maleRatio)*Number(v.maleLiterateRatio)/(Number(v.maleLiterateRatio)+Number(v.maleIlliterateRatio))
      +Number(v.femaleRatio)*Number(v.femaleLiterateRatio)/(Number(v.femaleLiterateRatio)+Number(v.femaleIlliterateRatio)))/(Number(v.maleRatio)+Number(v.femaleRatio)));
    if (literate*100/total!==Number(answer)) lines=lines.map(line=>line.replace("="+answer+"%", "\\approx "+answer+"\\%"));
  }

  if (id===1419 || id===1420) {
    const men=id===1419, parts=Number(men?v.maleRatio:v.femaleRatio);
    const all=Number(v.maleRatio)+Number(v.femaleRatio), total=Number(v.totalPopulation)*parts/all;
    const x=Number(men?v.maleLiterateRatio:v.femaleLiterateRatio), y=Number(men?v.maleIlliterateRatio:v.femaleIlliterateRatio);
    const read=total*x/(x+y), other=total-read;
    return [
      step(men?t("Find the number of men.","पुरुषों की कुल संख्या निकालें।","ਮਰਦਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕੱਢੋ।"):t("Find the number of women.","महिलाओं की कुल संख्या निकालें।","ਔਰਤਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕੱਢੋ।"),
        `${v.totalPopulation}\\times\\frac{${parts}}{${all}}=${total}`),
      step(men?t("Subtract the literate men to find how many men are illiterate.","निरक्षर पुरुषों की संख्या के लिए कुल पुरुषों में से साक्षर पुरुष घटाएँ।","ਅਨਪੜ੍ਹ ਮਰਦਾਂ ਦੀ ਗਿਣਤੀ ਲਈ ਕੁੱਲ ਮਰਦਾਂ ਵਿੱਚੋਂ ਪੜ੍ਹੇ-ਲਿਖੇ ਮਰਦ ਘਟਾਓ।")
        :t("Subtract the illiterate women to find how many women are literate.","साक्षर महिलाओं की संख्या के लिए कुल महिलाओं में से निरक्षर महिलाएँ घटाएँ।","ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਲਈ ਕੁੱਲ ਔਰਤਾਂ ਵਿੱਚੋਂ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਘਟਾਓ।"),
        `${total}-${men?read:other}=${men?other:read}`),
      step(t("Put the literate group first and simplify.","पहले साक्षर लोगों की संख्या लिखकर अनुपात सरल करें।","ਪਹਿਲਾਂ ਪੜ੍ਹੇ-ਲਿਖੇ ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਲਿਖ ਕੇ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।"),`${read}:${other}=${answer}`),
    ];
  }
  if ([1009,1010,1011,1023].includes(id)) {
    const a=Number(v.quantityA), b=Number(v.quantityB), x=Number(v.averageA), y=Number(v.averageB);
    const rice=id===1009, pay=id===1011;
    return [
      step(rice?t("Multiply each weight by its price per kilogram to find both costs.","दोनों तरह के चावल का खर्च निकालने के लिए वज़न को प्रति किलो भाव से गुणा करें।","ਚੌਲਾਂ ਦੀਆਂ ਦੋਵਾਂ ਕਿਸਮਾਂ ਦਾ ਖ਼ਰਚਾ ਕੱਢਣ ਲਈ ਭਾਰ ਨੂੰ ਪ੍ਰਤੀ ਕਿਲੋ ਭਾਅ ਨਾਲ ਗੁਣਾ ਕਰੋ।")
        :pay?t("Multiply each department’s average salary by its number of employees.","हर विभाग का कुल वेतन निकालने के लिए औसत वेतन को कर्मचारियों की संख्या से गुणा करें।","ਹਰ ਵਿਭਾਗ ਦੀ ਕੁੱਲ ਤਨਖ਼ਾਹ ਲਈ ਔਸਤ ਤਨਖ਼ਾਹ ਨੂੰ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।")
        :t("Multiply the average marks by the number of students in each section to get their total marks.","हर सेक्शन के कुल अंक निकालने के लिए औसत अंकों को विद्यार्थियों की संख्या से गुणा करें।","ਹਰ ਸੈਕਸ਼ਨ ਦੇ ਕੁੱਲ ਅੰਕ ਕੱਢਣ ਲਈ ਔਸਤ ਅੰਕਾਂ ਨੂੰ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `${a}\\times ${x}=${a*x},\\quad ${b}\\times ${y}=${b*y}`),
      step(rice?t("Divide the total cost by the total weight in kilograms.","कुल खर्च को कुल वज़न से भाग दें।","ਕੁੱਲ ਖ਼ਰਚੇ ਨੂੰ ਕੁੱਲ ਭਾਰ ਨਾਲ ਭਾਗ ਦਿਓ।")
        :pay?t("Divide the combined salary by the total number of employees.","कुल वेतन को कर्मचारियों की कुल संख्या से भाग दें।","ਕੁੱਲ ਤਨਖ਼ਾਹ ਨੂੰ ਮੁਲਾਜ਼ਮਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।")
        :t("Add both sections’ marks and divide by the total number of students.","दोनों सेक्शन के अंक जोड़कर विद्यार्थियों की कुल संख्या से भाग दें।","ਦੋਵਾਂ ਸੈਕਸ਼ਨਾਂ ਦੇ ਅੰਕ ਜੋੜ ਕੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।"),
        `\\frac{${a*x}+${b*y}}{${a}+${b}}=\\frac{${a*x+b*y}}{${a+b}}=${answer}`)
    ];
  }
  if (id===1324) {
    const a=Number(v.rateRatioA)*Number(v.timeRatioA)*Number(v.unitRatioA);
    const b=Number(v.rateRatioB)*Number(v.timeRatioB)*Number(v.unitRatioB);
    return [
      step(t("Multiply the hourly output by hours and machine count for each factory to compare total production.",
        "दोनों कारखानों के उत्पादन की तुलना करने के लिए एक मशीन के प्रति घंटे उत्पादन को घंटों और मशीनों की संख्या से गुणा करें।",
        "ਦੋਵਾਂ ਫੈਕਟਰੀਆਂ ਦੇ ਉਤਪਾਦਨ ਦੀ ਤੁਲਨਾ ਲਈ ਇੱਕ ਮਸ਼ੀਨ ਦੇ ਪ੍ਰਤੀ ਘੰਟਾ ਉਤਪਾਦਨ ਨੂੰ ਘੰਟਿਆਂ ਅਤੇ ਮਸ਼ੀਨਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `(${v.rateRatioA}\\times ${v.timeRatioA}\\times ${v.unitRatioA}):(${v.rateRatioB}\\times ${v.timeRatioB}\\times ${v.unitRatioB})=${a}:${b}`),
      step(t("Divide A’s output by its parts, then multiply by B’s parts.","A के उत्पादन को A के हिस्सों से भाग दें और B के हिस्सों से गुणा करें।","A ਦੇ ਉਤਪਾਦਨ ਨੂੰ A ਦੇ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ ਤੇ B ਦੇ ਹਿੱਸਿਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `${v.outputA}\\div ${a}\\times ${b}=${answer}`)
    ];
  }

  if (id===1304) {
    const distance=Number(v.trackDistance), a=Number(v.speedRatioA), b=Number(v.speedRatioB);
    return [
      step(t(`Both run for the same time. For every ${a} metres A runs, B runs ${b} metres.`,
        `दोनों उतनी ही देर दौड़ते हैं। जब A ${a} मीटर दौड़ता है तो B ${b} मीटर दौड़ता है।`,
        `ਦੋਵੇਂ ਇੱਕੋ ਜਿੰਨਾ ਸਮਾਂ ਦੌੜਦੇ ਹਨ। ਜਦੋਂ A ${a} ਮੀਟਰ ਦੌੜਦਾ ਹੈ ਤਾਂ B ${b} ਮੀਟਰ ਦੌੜਦਾ ਹੈ।`),
        `${distance}\\times\\frac{${b}}{${a}}=\\frac{${distance*b}}{${a}}`),
      step(t("Subtract the distance B has covered from the full race distance.",
        "दौड़ की कुल दूरी में से B की तय की गई दूरी घटाएँ।",
        "ਦੌੜ ਦੀ ਕੁੱਲ ਦੂਰੀ ਵਿੱਚੋਂ B ਵੱਲੋਂ ਤੈਅ ਕੀਤੀ ਦੂਰੀ ਘਟਾਓ।"),
        `${distance}-\\frac{${distance*b}}{${a}}${Number(answer)*a===distance*(a-b)?"=":"\\approx "}${answer}`),
    ];
  }
  if(p.canonicalProblemId==="RAP-CP-022")return scaleSteps(p,answer) ?? [...lines];
  if (id === 1218) {
    const counts = [v.ratioA,v.ratioB,v.ratioC].map(part => Number(part)*Number(v.commonUnit));
    const marks = [v.denominationA,v.denominationB,v.denominationC].map(Number);
    const totals = counts.map((count,i) => count*marks[i]!);
    return [
      step(t("Multiply each part count by the number of questions per part.","हर हिस्से में प्रश्नों की संख्या से अनुपात के प्रत्येक पद को गुणा करें।","ਹਰ ਕਿਸਮ ਦੇ ਸਵਾਲਾਂ ਦੀ ਗਿਣਤੀ ਲਈ ਉਸ ਦੇ ਹਿੱਸਿਆਂ ਨੂੰ ਇੱਕ ਹਿੱਸੇ ਦੇ ਸਵਾਲਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        [v.ratioA,v.ratioB,v.ratioC].map((part,i) => `${part}\\times ${v.commonUnit}=${counts[i]}`).join(",\\quad ")),
      step(t("Multiply each question count by the marks per question.","हर प्रकार के प्रश्नों की संख्या को प्रति प्रश्न अंकों से गुणा करें।","ਹਰ ਕਿਸਮ ਦੇ ਸਵਾਲਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਸਵਾਲ ਦੇ ਅੰਕਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        counts.map((count,i) => `${count}\\times ${marks[i]}=${totals[i]}`).join(",\\quad ")),
      step(t("Add the marks for all three types.","तीनों प्रकार के प्रश्नों के अंक जोड़ें।","ਤਿੰਨਾਂ ਕਿਸਮਾਂ ਦੇ ਸਵਾਲਾਂ ਦੇ ਅੰਕ ਜੋੜੋ।"),`${totals.join("+")}=${answer}`),
    ];
  }
  if (id === 1412) {
    const parts = Number(v.femaleLiterateRatio) + Number(v.femaleIlliterateRatio);
    const women = Number(v.knownCellValue) * parts / Number(v.femaleLiterateRatio);
    return [
      step(t("Count the parts for all women.","महिलाओं के दोनों हिस्से जोड़ें।","ਸਾਰੀਆਂ ਔਰਤਾਂ ਲਈ ਦੋਵੇਂ ਹਿੱਸੇ ਜੋੜੋ।"),`${v.femaleLiterateRatio}+${v.femaleIlliterateRatio}=${parts}`),
      step(t("Use the literate women’s share to find the total number of women.","साक्षर महिलाओं की संख्या को उनके हिस्सों से भाग दें और सभी हिस्सों से गुणा करें।","ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ ਤੇ ਫਿਰ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),`${v.knownCellValue}\\div ${v.femaleLiterateRatio}\\times ${parts}=${women}`),
      step(t("In the town’s ratio, divide the number of women by their parts and multiply by the total parts.","अब महिलाओं की संख्या को उनके हिस्सों से भाग देकर पुरुषों और महिलाओं के कुल हिस्सों से गुणा करें।","ਹੁਣ ਔਰਤਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ ਤੇ ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਦੇ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),`${women}\\div ${v.femaleRatio}\\times (${v.maleRatio}+${v.femaleRatio})=${answer}`),
    ];
  }
  if([1002,1005,1008].includes(id)){
    const a=Number(v.quantityA), b=Number(v.quantityB), x=Number(v.percentA), y=Number(v.percentB);
    const n=a*x+b*y, unit=v.component==="gold" ? t("g","ग्राम","ਗ੍ਰਾਮ") : t("L","लीटर","ਲੀਟਰ");
    const sign=n*100%(a+b)===0 ? "=" : "\\approx ";
    return [
      step(t(`Calculate how much of the required ingredient is in each sample, in ${unit}.`,
        `दोनों नमूनों में जिस पदार्थ का प्रतिशत पूछा गया है, उसकी मात्रा (${unit}) अलग-अलग निकालें।`,
        `ਦੋਵਾਂ ਨਮੂਨਿਆਂ ਵਿੱਚ ਜਿਸ ਪਦਾਰਥ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਪੁੱਛੀ ਹੈ, ਉਸ ਦੀ ਮਾਤਰਾ (${unit}) ਵੱਖ-ਵੱਖ ਕੱਢੋ।`),
        `${a}\\times\\frac{${x}}{100}=${a*x/100},\\quad ${b}\\times\\frac{${y}}{100}=${b*y/100}`),
      step(t("Add these two amounts. Also add the sizes of the samples.","ये दोनों मात्राएँ जोड़ें। फिर दोनों नमूनों की कुल मात्रा निकालें।","ਇਹ ਦੋਵੇਂ ਮਾਤਰਾਵਾਂ ਜੋੜੋ। ਫਿਰ ਦੋਵਾਂ ਨਮੂਨਿਆਂ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਕੱਢੋ।"),
        `${a*x/100}+${b*y/100}=${n/100},\\quad ${a}+${b}=${a+b}`),
      step(t("Divide the amount of the ingredient by the whole mixture and multiply by 100.","पदार्थ की मात्रा को मिश्रण की कुल मात्रा से भाग दें और 100 से गुणा करें।","ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਨੂੰ ਮਿਸ਼ਰਣ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਨਾਲ ਭਾਗ ਦਿਓ ਅਤੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
        `\\frac{${n/100}}{${a+b}}\\times 100${sign}${answer}\\%`),
    ];
  }
  if (mixIds.has(id) || id === 1022) {
    const a = Number(v.percentA), b = Number(v.percentB), goal = Number(v.targetPercent);
    const x = Math.abs(b-goal), y = Math.abs(a-goal);
    return [
      step(t("Find how far the first value is from the required average.","पहले मान और वांछित औसत का अंतर निकालें।","ਪਹਿਲੇ ਮੁੱਲ ਅਤੇ ਲੋੜੀਂਦੀ ਔਸਤ ਦਾ ਫ਼ਰਕ ਕੱਢੋ।"),`${Math.max(a,goal)}-${Math.min(a,goal)}=${y}`),
      step(t("Do the same for the second value.","दूसरे मान का भी औसत से अंतर निकालें।","ਦੂਜੇ ਮੁੱਲ ਅਤੇ ਔਸਤ ਦਾ ਫ਼ਰਕ ਵੀ ਕੱਢੋ।"),`${Math.max(b,goal)}-${Math.min(b,goal)}=${x}`),
      step(t("The excess must balance the shortfall. Use the differences in reverse order for the two quantities, then simplify.","एक की कमी दूसरे की अधिकता से पूरी होनी चाहिए। इसलिए दोनों अंतर उलटे क्रम में लिखकर मात्राओं का अनुपात सरल करें।","ਇੱਕ ਦੀ ਘਾਟ ਦੂਜੇ ਦੇ ਵਾਧੇ ਨਾਲ ਪੂਰੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਇਸ ਲਈ ਦੋਵੇਂ ਫ਼ਰਕ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖ ਕੇ ਮਾਤਰਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।"),`${x}:${y}=${answer}`),
    ];
  }
  if (p.canonicalProblemId === "RAP-CP-014" && v.shiftYears && (v.futureRatioA || v.pastRatioA)) {
    const years = v.shiftYears;
    const hint = v.pastRatioA
      ? t(`Subtract ${years} years from both ages to get their ages then.`,`दोनों की उस समय की आयु के लिए आज की आयु से ${years} वर्ष घटाएँ।`,`ਉਸ ਵੇਲੇ ਦੀ ਉਮਰ ਲਈ ਦੋਵਾਂ ਦੀ ਅੱਜ ਦੀ ਉਮਰ ਵਿੱਚੋਂ ${years} ਸਾਲ ਘਟਾਓ।`)
      : t(`Add ${years} years to both present ages.`,`दोनों की वर्तमान आयु में ${years} वर्ष जोड़ें।`,`ਦੋਵਾਂ ਦੀ ਮੌਜੂਦਾ ਉਮਰ ਵਿੱਚ ${years} ਸਾਲ ਜੋੜੋ।`);
    lines = lines.map(line => line.replace(`Apply the same ${years}-year shift to both ages.`,hint)
      .replace(`दोनों आयु में समान ${years} वर्ष का बदलाव करें।`,hint)
      .replace(`ਦੋਵਾਂ ਉਮਰਾਂ ਵਿੱਚ ਇੱਕੋ ਜਿੰਨਾ ${years} ਸਾਲ ਦਾ ਬਦਲਾਅ ਕਰੋ।`,hint));
  }
  return lines.map(line => line.replace(/Runner ([AB])/g,(_,letter)=>[1305,1306,1313].includes(id) ? letter : "Runner "+letter).replaceAll("ਮੌਜੂਦਾ ਉਮਰਾਂ ਨੂੰ ਦਿੱਤੇ ਅਨੁਪਾਤ ਦੇ ਭਾਗ × x ਮੰਨੋ।","ਮੰਨ ਲਓ ਕਿ ਇੱਕ ਹਿੱਸਾ x ਸਾਲਾਂ ਦਾ ਹੈ। ਦੋਵਾਂ ਦੀਆਂ ਮੌਜੂਦਾ ਉਮਰਾਂ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਲਿਖੋ।")
    .replaceAll("वर्तमान आयु को दिए अनुपात के भाग × x मानें।","मान लें कि एक हिस्सा x वर्ष है। अनुपात के अनुसार दोनों की वर्तमान आयु लिखें।")
    .replaceAll("Let the counts be the ratio parts multiplied by the common unit.","Let x be the number of items in one part. Multiply each part count by x.")
    .replaceAll("ਗਿਣਤੀਆਂ ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਭਾਗ × ਸਾਂਝੀ ਇਕਾਈ ਮੰਨੋ।","ਮੰਨ ਲਓ ਕਿ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ x ਵਸਤਾਂ ਹਨ। ਹਰ ਕਿਸਮ ਦੀ ਗਿਣਤੀ ਲਈ ਉਸ ਦੇ ਹਿੱਸਿਆਂ ਨੂੰ x ਨਾਲ ਗੁਣਾ ਕਰੋ।"));
}
