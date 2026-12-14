import type { Rap001Language } from "./types";

type Stem = Record<Rap001Language, string>;

const linkedStems: Record<string, Stem> = {
  "RAP-QL-001": {
    en: "{personA} and {personB} save money each month in the ratio {ratioA1}:{ratioB1}. For {personB} and {personC}, the ratio is {ratioB2}:{ratioC2}. Find the ratio of the savings of {personA}, {personB} and {personC}.",
    hi: "{personA} और {personB} की मासिक बचत का अनुपात {ratioA1}:{ratioB1} है। {personB} और {personC} की मासिक बचत का अनुपात {ratioB2}:{ratioC2} है। {personA}, {personB} और {personC} की मासिक बचत का अनुपात क्या है?",
    pa: "{personA} ਅਤੇ {personB} ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ {ratioA1}:{ratioB1} ਹੈ। {personB} ਅਤੇ {personC} ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ {ratioB2}:{ratioC2} ਹੈ। {personA}, {personB} ਅਤੇ {personC} ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
  },
  "RAP-QL-101": {
    en: "Three friends donated money to a school. The amounts donated by {personA} and {personB} were in the ratio {ratioA1}:{ratioB1}, and those donated by {personB} and {personC} were in the ratio {ratioB2}:{ratioC2}. In what ratio did {personA}, {personB} and {personC} contribute?",
    hi: "तीन दोस्तों ने एक स्कूल को दान दिया। {personA} और {personB} की दान राशि का अनुपात {ratioA1}:{ratioB1} था, जबकि {personB} और {personC} की दान राशि का अनुपात {ratioB2}:{ratioC2} था। {personA}, {personB} और {personC} ने किस अनुपात में दान दिया?",
    pa: "ਤਿੰਨ ਦੋਸਤਾਂ ਨੇ ਇੱਕ ਸਕੂਲ ਨੂੰ ਦਾਨ ਦਿੱਤਾ। {personA} ਅਤੇ {personB} ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ ਅਨੁਪਾਤ {ratioA1}:{ratioB1} ਸੀ। {personB} ਅਤੇ {personC} ਵੱਲੋਂ ਦਿੱਤੀ ਰਕਮ ਦਾ ਅਨੁਪਾਤ {ratioB2}:{ratioC2} ਸੀ। {personA}, {personB} ਅਤੇ {personC} ਨੇ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਦਾਨ ਦਿੱਤਾ?",
  },
  "RAP-QL-201": {
    en: "The distances walked by {personA} and {personB} are in the ratio {ratioA1}:{ratioB1}. For {personB} and {personC}, the ratio is {ratioB2}:{ratioC2}. Find the ratio of the distances walked by {personA}, {personB} and {personC}.",
    hi: "{personA} और {personB} द्वारा पैदल तय की गई दूरियों का अनुपात {ratioA1}:{ratioB1} है। {personB} और {personC} के लिए यह अनुपात {ratioB2}:{ratioC2} है। {personA}, {personB} और {personC} द्वारा पैदल तय की गई दूरियों का अनुपात ज्ञात कीजिए।",
    pa: "{personA} ਅਤੇ {personB} ਵੱਲੋਂ ਪੈਦਲ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ {ratioA1}:{ratioB1} ਹੈ। {personB} ਅਤੇ {personC} ਲਈ ਇਹ ਅਨੁਪਾਤ {ratioB2}:{ratioC2} ਹੈ। {personA}, {personB} ਅਤੇ {personC} ਵੱਲੋਂ ਪੈਦਲ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਲੱਭੋ।",
  },
  "RAP-QL-301": {
    en: "In a test, the marks of {personA} and {personB} are in the ratio {ratioA1}:{ratioB1}. The marks of {personB} and {personC} are in the ratio {ratioB2}:{ratioC2}. Find the ratio of the marks of {personA}, {personB} and {personC}.",
    hi: "एक परीक्षा में {personA} और {personB} के अंकों का अनुपात {ratioA1}:{ratioB1} है। {personB} और {personC} के अंकों का अनुपात {ratioB2}:{ratioC2} है। {personA}, {personB} और {personC} के अंकों का अनुपात क्या है?",
    pa: "ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ {personA} ਅਤੇ {personB} ਦੇ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ {ratioA1}:{ratioB1} ਹੈ। {personB} ਅਤੇ {personC} ਦੇ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ {ratioB2}:{ratioC2} ਹੈ। {personA}, {personB} ਅਤੇ {personC} ਦੇ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
  },
  "RAP-QL-401": {
    en: "Three players share a cash prize. The shares of {personA} and {personB} are in the ratio {ratioA1}:{ratioB1}, while those of {personB} and {personC} are in the ratio {ratioB2}:{ratioC2}. In what ratio do {personA}, {personB} and {personC} share the prize?",
    hi: "तीन खिलाड़ियों में इनाम की राशि बाँटी गई। {personA} और {personB} के हिस्सों का अनुपात {ratioA1}:{ratioB1} था। {personB} और {personC} के हिस्सों का अनुपात {ratioB2}:{ratioC2} था। {personA}, {personB} और {personC} में राशि किस अनुपात में बाँटी गई?",
    pa: "ਤਿੰਨ ਖਿਡਾਰੀਆਂ ਵਿੱਚ ਇਨਾਮ ਦੀ ਰਕਮ ਵੰਡੀ ਗਈ। {personA} ਅਤੇ {personB} ਦੇ ਹਿੱਸਿਆਂ ਦਾ ਅਨੁਪਾਤ {ratioA1}:{ratioB1} ਸੀ। {personB} ਅਤੇ {personC} ਦੇ ਹਿੱਸਿਆਂ ਦਾ ਅਨੁਪਾਤ {ratioB2}:{ratioC2} ਸੀ। {personA}, {personB} ਅਤੇ {personC} ਵਿੱਚ ਰਕਮ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ?",
  },
};

const chainQuantities: Record<string, Stem> = {
  "RAP-QL-003": { en: "monthly savings of", hi: "की मासिक बचत", pa: "ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ" },
  "RAP-QL-103": { en: "donations made by", hi: "की दान राशि", pa: "ਵੱਲੋਂ ਦਾਨ ਵਿੱਚ ਦਿੱਤੀ ਰਕਮ" },
  "RAP-QL-203": { en: "distances walked by", hi: "द्वारा पैदल तय की गई दूरियों", pa: "ਵੱਲੋਂ ਪੈਦਲ ਤੈਅ ਕੀਤੀਆਂ ਦੂਰੀਆਂ" },
  "RAP-QL-303": { en: "test scores of", hi: "को परीक्षा में मिले अंकों", pa: "ਨੂੰ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਮਿਲੇ ਅੰਕਾਂ" },
  "RAP-QL-403": { en: "prize money received by", hi: "को मिली इनामी राशि", pa: "ਨੂੰ ਮਿਲੀ ਇਨਾਮੀ ਰਕਮ" },
};

function chainStem(quantity: Stem): Stem {
  return {
    en: `The ratio of the ${quantity.en} {personA} and {personB} is {ratioA}:{ratioB}. It is {ratioB_prime}:{ratioC} for {personB} and {personC}, and {ratioC_prime}:{ratioD} for {personC} and {personD}. Find the ratio of the ${quantity.en} {personA} and {personD}, in that order.`,
    hi: `{personA} और {personB} ${quantity.hi} का अनुपात {ratioA}:{ratioB} है। {personB} और {personC} के लिए यह अनुपात {ratioB_prime}:{ratioC} है। {personC} और {personD} के लिए {ratioC_prime}:{ratioD} है। {personA} और {personD} ${quantity.hi} का अनुपात क्या है?`,
    pa: `{personA} ਅਤੇ {personB} ${quantity.pa} ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਹੈ। {personB} ਅਤੇ {personC} ਲਈ ਇਹ ਅਨੁਪਾਤ {ratioB_prime}:{ratioC} ਹੈ। {personC} ਅਤੇ {personD} ਲਈ {ratioC_prime}:{ratioD} ਹੈ। {personA} ਅਤੇ {personD} ${quantity.pa} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
  };
}

const first = "{numerator1}/{denominator1}";
const second = "{numerator2}/{denominator2}";
const fractionStems: Stem[] = [
  {
    en: `Express ${first} : ${second} in its simplest form.`,
    hi: `${first} : ${second} को सरलतम रूप में लिखिए।`,
    pa: `${first} : ${second} ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`,
  },
  {
    en: `Which of the following ratios is equivalent to ${first} : ${second}?`,
    hi: `निम्नलिखित में से कौन-सा अनुपात ${first} : ${second} के बराबर है?`,
    pa: `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅਨੁਪਾਤ ${first} : ${second} ਦੇ ਬਰਾਬਰ ਹੈ?`,
  },
  {
    en: `Two ribbons are ${first} m and ${second} m long. What is the ratio of the length of the first ribbon to that of the second?`,
    hi: `पहले फीते की लंबाई ${first} मीटर और दूसरे की ${second} मीटर है। पहले और दूसरे फीते की लंबाइयों का अनुपात क्या है?`,
    pa: `ਪਹਿਲੇ ਰਿਬਨ ਦੀ ਲੰਬਾਈ ${first} ਮੀਟਰ ਹੈ ਅਤੇ ਦੂਜੇ ਦੀ ${second} ਮੀਟਰ ਹੈ। ਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਰਿਬਨ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
  },
  {
    en: `A recipe calls for ${first} kg of flour and ${second} kg of sugar. Find the ratio of flour to sugar by weight.`,
    hi: `एक मिठाई बनाने में ${first} किलोग्राम आटा और ${second} किलोग्राम चीनी लगती है। आटे और चीनी के भार का अनुपात ज्ञात कीजिए।`,
    pa: `ਮਿਠਾਈ ਬਣਾਉਣ ਲਈ ${first} ਕਿਲੋਗ੍ਰਾਮ ਆਟਾ ਅਤੇ ${second} ਕਿਲੋਗ੍ਰਾਮ ਖੰਡ ਵਰਤੀ ਜਾਂਦੀ ਹੈ। ਆਟੇ ਅਤੇ ਖੰਡ ਦੇ ਭਾਰ ਦਾ ਅਨੁਪਾਤ ਲੱਭੋ।`,
  },
  {
    en: `What is the ratio of ${first} to ${second} in lowest terms?`,
    hi: `${first} और ${second} के अनुपात का सरलतम रूप क्या है?`,
    pa: `${first} ਅਤੇ ${second} ਦੇ ਅਨੁਪਾਤ ਦਾ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਕੀ ਹੈ?`,
  },
];

const classStem: Stem = {
  en: "The ratio of {personA} to {personB} in a {groupName} is {ratioA}:{ratioB}. If the {groupName} has {valueA} {personA}, how many {personB} are there?",
  hi: "एक {groupName} में {personA} और {personB} की संख्या का अनुपात {ratioA}:{ratioB} है। यदि {groupName} में {valueA} {personA} हैं, तो {personB} की संख्या कितनी है?",
  pa: "ਇੱਕ {groupName} ਵਿੱਚ {personA} ਅਤੇ {personB} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਹੈ। ਜੇ {groupName} ਵਿੱਚ {valueA} {personA} ਹਨ, ਤਾਂ {personB} ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?",
};

const classCountFirst: Stem = {
  en: "A {groupName} has {valueA} {personA}. The ratio of {personA} to {personB} is {ratioA}:{ratioB}. How many {personB} are in the {groupName}?",
  hi: "एक {groupName} में {valueA} {personA} हैं। {personA} और {personB} की संख्या का अनुपात {ratioA}:{ratioB} है। {groupName} में कितनी {personB} हैं?",
  pa: "ਇੱਕ {groupName} ਵਿੱਚ {valueA} {personA} ਹਨ। {personA} ਅਤੇ {personB} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਹੈ। {groupName} ਵਿੱਚ ਕਿੰਨੀਆਂ {personB} ਹਨ?",
};

const decimalStems: Record<string, Stem> = {
  "RAP-QL-006": {
    en: "Simplify the ratio {decimalA} : {decimalB}.",
    hi: "{decimalA} : {decimalB} को सरलतम रूप में लिखिए।",
    pa: "{decimalA} : {decimalB} ਨੂੰ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।",
  },
  "RAP-QL-206": {
    en: "A red rope is {decimalA} m long and a blue rope is {decimalB} m long. What is the ratio of the length of the red rope to that of the blue rope?",
    hi: "लाल रस्सी की लंबाई {decimalA} मीटर है और नीली रस्सी की {decimalB} मीटर है। लाल और नीली रस्सियों की लंबाइयों का अनुपात क्या है?",
    pa: "ਲਾਲ ਰੱਸੀ ਦੀ ਲੰਬਾਈ {decimalA} ਮੀਟਰ ਹੈ ਅਤੇ ਨੀਲੀ ਰੱਸੀ ਦੀ {decimalB} ਮੀਟਰ ਹੈ। ਲਾਲ ਅਤੇ ਨੀਲੀ ਰੱਸੀ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?",
  },
};

const weightedStems: Record<string, Stem> = {
  "RAP-QL-022": {
    en: "A bag contains ₹{denom1}, ₹{denom2} and ₹{denom3} coins. The numbers of coins of these denominations are in the ratio {ratio1}:{ratio2}:{ratio3}, respectively. If the coins are worth ₹{totalValue} in all, how many of them are worth ₹{targetDenom} each?",
    hi: "एक थैली में ₹{denom1}, ₹{denom2} और ₹{denom3} के सिक्कों की संख्या का अनुपात क्रमशः {ratio1}:{ratio2}:{ratio3} है। सभी सिक्कों का कुल मूल्य ₹{totalValue} है। थैली में ₹{targetDenom} के कितने सिक्के हैं?",
    pa: "ਇੱਕ ਥੈਲੀ ਵਿੱਚ ₹{denom1}, ₹{denom2} ਅਤੇ ₹{denom3} ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕ੍ਰਮਵਾਰ {ratio1}:{ratio2}:{ratio3} ਹੈ। ਸਾਰੇ ਸਿੱਕਿਆਂ ਦਾ ਕੁੱਲ ਮੁੱਲ ₹{totalValue} ਹੈ। ਥੈਲੀ ਵਿੱਚ ₹{targetDenom} ਦੇ ਕਿੰਨੇ ਸਿੱਕੇ ਹਨ?",
  },
  "RAP-QL-023": {
    en: "A box contains {totalCoins} coins in all. The total amounts in ₹{denom1}, ₹{denom2}, ₹{denom3} and ₹{denom4} coins are in the ratio {valRatio1}:{valRatio2}:{valRatio3}:{valRatio4}, respectively. How many coins in the box are worth ₹{targetDenom} each?",
    hi: "एक डिब्बे में कुल {totalCoins} सिक्के हैं। ₹{denom1}, ₹{denom2}, ₹{denom3} और ₹{denom4} के सिक्कों को अलग-अलग रखने पर चारों समूहों की कुल राशियों का अनुपात क्रमशः {valRatio1}:{valRatio2}:{valRatio3}:{valRatio4} है। डिब्बे में ₹{targetDenom} के कितने सिक्के हैं?",
    pa: "ਇੱਕ ਡੱਬੇ ਵਿੱਚ ਕੁੱਲ {totalCoins} ਸਿੱਕੇ ਹਨ। ₹{denom1}, ₹{denom2}, ₹{denom3} ਅਤੇ ₹{denom4} ਦੇ ਸਿੱਕੇ ਵੱਖ-ਵੱਖ ਰੱਖੇ ਗਏ। ਹਰ ਕਿਸਮ ਦੇ ਸਿੱਕਿਆਂ ਦਾ ਕੁੱਲ ਮੁੱਲ ਕੱਢਣ ’ਤੇ ਇਨ੍ਹਾਂ ਚਾਰ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ਕ੍ਰਮਵਾਰ {valRatio1}:{valRatio2}:{valRatio3}:{valRatio4} ਹੈ। ਡੱਬੇ ਵਿੱਚ ₹{targetDenom} ਦੇ ਕਿੰਨੇ ਸਿੱਕੇ ਹਨ?",
  },
  "RAP-QL-024": {
    en: "The weights of a ₹{itemA} coin, a ₹{itemB} coin and a ₹{itemC} coin are in the ratio {ratioA}:{ratioB}:{ratioC}. The numbers of coins of the three denominations are {countA}, {countB} and {countC}, respectively. Together they weigh {totalWeight} g. How many grams does one ₹{itemA} coin weigh?",
    hi: "₹{itemA}, ₹{itemB} और ₹{itemC} के एक-एक सिक्के के वजन का अनुपात {ratioA}:{ratioB}:{ratioC} है। इन तीनों प्रकार के सिक्कों की संख्या क्रमशः {countA}, {countB} और {countC} है। सभी सिक्कों का कुल वजन {totalWeight} ग्राम है। ₹{itemA} के एक सिक्के का वजन कितने ग्राम है?",
    pa: "₹{itemA}, ₹{itemB} ਅਤੇ ₹{itemC} ਦੇ ਇੱਕ-ਇੱਕ ਸਿੱਕੇ ਦੇ ਭਾਰ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB}:{ratioC} ਹੈ। ਇਨ੍ਹਾਂ ਤਿੰਨ ਕਿਸਮਾਂ ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਕ੍ਰਮਵਾਰ {countA}, {countB} ਅਤੇ {countC} ਹੈ। ਸਾਰੇ ਸਿੱਕਿਆਂ ਦਾ ਕੁੱਲ ਭਾਰ {totalWeight} ਗ੍ਰਾਮ ਹੈ। ₹{itemA} ਦੇ ਇੱਕ ਸਿੱਕੇ ਦਾ ਭਾਰ ਕਿੰਨੇ ਗ੍ਰਾਮ ਹੈ?",
  },
  "RAP-QL-026": {
    en: "A student's marks in {sub1}, {sub2} and {sub3} are in the ratio {ratio1}:{ratio2}:{ratio3}. The marks in these subjects are multiplied by {w1}, {w2} and {w3}, respectively, and the results add up to {totalScore}. How many marks did the student score in {sub1} before multiplication?",
    hi: "एक विद्यार्थी के {sub1}, {sub2} और {sub3} के अंकों का अनुपात {ratio1}:{ratio2}:{ratio3} है। इन विषयों के अंकों को क्रमशः {w1}, {w2} और {w3} से गुणा करके जोड़ने पर {totalScore} प्राप्त होता है। गुणा करने से पहले {sub1} में कितने अंक थे?",
    pa: "ਇੱਕ ਵਿਦਿਆਰਥੀ ਦੇ {sub1}, {sub2} ਅਤੇ {sub3} ਦੇ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ {ratio1}:{ratio2}:{ratio3} ਹੈ। ਇਨ੍ਹਾਂ ਵਿਸ਼ਿਆਂ ਦੇ ਅੰਕਾਂ ਨੂੰ ਕ੍ਰਮਵਾਰ {w1}, {w2} ਅਤੇ {w3} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਜੋੜਨ ’ਤੇ {totalScore} ਮਿਲਦਾ ਹੈ। ਗੁਣਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ {sub1} ਵਿੱਚ ਕਿੰਨੇ ਅੰਕ ਸਨ?",
  },
};

const proportionStems: Record<string, Stem> = {
  "RAP-QL-017": {
    en: "Find the mean proportional between {numA} and {numB}.",
    hi: "{numA} और {numB} के बीच का मध्यानुपाती ज्ञात कीजिए।",
    pa: "{numA} ਅਤੇ {numB} ਦਾ ਮੱਧ ਅਨੁਪਾਤੀ ਲੱਭੋ।",
  },
  "RAP-QL-217": {
    en: "A square and a rectangle have the same area. The rectangle measures {numA} cm by {numB} cm. How long is each side of the square?",
    hi: "एक वर्ग और एक आयत का क्षेत्रफल बराबर है। आयत की दो आसन्न भुजाएँ {numA} सेमी और {numB} सेमी हैं। वर्ग की एक भुजा की लंबाई कितनी है?",
    pa: "ਇੱਕ ਵਰਗ ਅਤੇ ਇੱਕ ਆਇਤ ਦਾ ਖੇਤਰਫਲ ਬਰਾਬਰ ਹੈ। ਆਇਤ ਦੀਆਂ ਦੋ ਨਾਲ ਲੱਗਦੀਆਂ ਭੁਜਾਵਾਂ ਦੀ ਲੰਬਾਈ {numA} ਸੈਂਟੀਮੀਟਰ ਅਤੇ {numB} ਸੈਂਟੀਮੀਟਰ ਹੈ। ਵਰਗ ਦੀ ਇੱਕ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਕਿੰਨੀ ਹੈ?",
  },
  "RAP-QL-018": {
    en: "Find the third proportional to {numA} and {numB}, in that order.",
    hi: "{numA} और {numB} का तृतीय समानुपाती ज्ञात कीजिए।",
    pa: "{numA} ਅਤੇ {numB} ਦਾ ਤੀਜਾ ਅਨੁਪਾਤੀ ਲੱਭੋ।",
  },
  "RAP-QL-019": {
    en: "Find the fourth proportional to {numA}, {numB} and {numC}, in that order.",
    hi: "{numA}, {numB} और {numC} का चतुर्थ समानुपाती ज्ञात कीजिए।",
    pa: "{numA}, {numB} ਅਤੇ {numC} ਦਾ ਚੌਥਾ ਅਨੁਪਾਤੀ ਲੱਭੋ।",
  },
  "RAP-QL-219": {
    en: "On a map, {numA} cm represents {numB} km. What is the actual distance in kilometres between two towns that are {numC} cm apart on this map?",
    hi: "एक नक्शे पर {numA} सेमी की दूरी वास्तव में {numB} किमी है। इसी नक्शे पर दो शहरों के बीच की दूरी {numC} सेमी है। दोनों शहरों के बीच की वास्तविक दूरी कितने किलोमीटर है?",
    pa: "ਇੱਕ ਨਕਸ਼ੇ ਉੱਤੇ {numA} ਸੈਂਟੀਮੀਟਰ ਦੀ ਦੂਰੀ ਅਸਲ ਵਿੱਚ {numB} ਕਿਲੋਮੀਟਰ ਹੈ। ਇਸੇ ਨਕਸ਼ੇ ਉੱਤੇ ਦੋ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਦੂਰੀ {numC} ਸੈਂਟੀਮੀਟਰ ਹੈ। ਦੋਵਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚਕਾਰ ਅਸਲ ਦੂਰੀ ਕਿੰਨੇ ਕਿਲੋਮੀਟਰ ਹੈ?",
  },
  "RAP-QL-020": {
    en: "The value of {varY} is directly proportional to {varX}. When {varX} = {varX1}, {varY} = {varY1}. Find {varY} when {varX} = {varX2}.",
    hi: "दो राशियाँ {varX} और {varY} सीधे अनुपात में हैं। जब {varX} = {varX1} है, तब {varY} = {varY1} है। यदि {varX} = {varX2} हो, तो {varY} का मान कितना होगा?",
    pa: "ਦੋ ਰਾਸ਼ੀਆਂ {varX} ਅਤੇ {varY} ਸਿੱਧੇ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਜਦੋਂ {varX} = {varX1} ਹੈ, ਉਦੋਂ {varY} = {varY1} ਹੈ। ਜੇ {varX} = {varX2} ਹੋਵੇ ਤਾਂ {varY} ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?",
  },
  "RAP-QL-021": {
    en: "The value of {varY} is inversely proportional to {varX}. When {varX} = {varX1}, {varY} = {varY1}. Find {varY} when {varX} = {varX2}.",
    hi: "दो राशियाँ {varX} और {varY} व्युत्क्रमानुपाती हैं। जब {varX} = {varX1} है, तब {varY} = {varY1} है। यदि {varX} = {varX2} हो, तो {varY} का मान कितना होगा?",
    pa: "ਦੋ ਰਾਸ਼ੀਆਂ {varX} ਅਤੇ {varY} ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ। ਜਦੋਂ {varX} = {varX1} ਹੈ, ਉਦੋਂ {varY} = {varY1} ਹੈ। ਜੇ {varX} = {varX2} ਹੋਵੇ ਤਾਂ {varY} ਦਾ ਮੁੱਲ ਕਿੰਨਾ ਹੋਵੇਗਾ?",
  },
};

const changeStems: Record<string, Stem> = {
  "RAP-QL-012": {
    en: "The ratio of {groupA} to {groupB} in a {contextName} was {ratioA}:{ratioB}. After {addedCount} more {groupA} joined, the ratio became {finalRatioA}:{finalRatioB}. How many {groupA} were in the {contextName} originally?",
    hi: "एक {contextName} में {groupA} और {groupB} की संख्या का अनुपात {ratioA}:{ratioB} था। {addedCount} नए {groupA} आने पर यह अनुपात {finalRatioA}:{finalRatioB} हो गया। शुरू में {contextName} में कितने {groupA} थे?",
    pa: "ਇੱਕ {contextName} ਵਿੱਚ {groupA} ਅਤੇ {groupB} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਸੀ। {addedCount} ਹੋਰ {groupA} ਦਾਖ਼ਲ ਹੋਣ ਨਾਲ ਇਹ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ {contextName} ਵਿੱਚ ਕਿੰਨੇ {groupA} ਸਨ?",
  },
  "RAP-QL-013": {
    en: "The ratio of {groupA} to {groupB} in a {contextName} was {ratioA}:{ratioB}. When {removedCount} {groupA} left, the ratio became {finalRatioA}:{finalRatioB}. How many students were in the {contextName} before they left?",
    hi: "एक {contextName} में {groupA} और {groupB} की संख्या का अनुपात {ratioA}:{ratioB} था। जब {removedCount} {groupA} चले गए, तो यह अनुपात {finalRatioA}:{finalRatioB} हो गया। शुरू में {contextName} में कुल कितने विद्यार्थी थे?",
    pa: "ਇੱਕ {contextName} ਵਿੱਚ {groupA} ਅਤੇ {groupB} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਸੀ। ਜਦੋਂ {removedCount} {groupA} ਚਲੇ ਗਏ ਤਾਂ ਇਹ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ {contextName} ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀ ਸਨ?",
  },
  "RAP-QL-113": {
    en: "Students from a {contextName} signed up for a trip. The ratio of {groupA} to {groupB} was {ratioA}:{ratioB}. After {removedCount} {groupA} withdrew, the ratio became {finalRatioA}:{finalRatioB}. How many students had signed up originally?",
    hi: "एक {contextName} से यात्रा के लिए नाम लिखवाने वाले {groupA} और {groupB} की संख्या का अनुपात {ratioA}:{ratioB} था। जब {removedCount} {groupA} यात्रा से हट गए, तो यह अनुपात {finalRatioA}:{finalRatioB} हो गया। शुरू में कुल कितने विद्यार्थियों ने नाम लिखवाया था?",
    pa: "ਇੱਕ {contextName} ਵਿੱਚੋਂ ਟੂਰ ਲਈ ਨਾਂ ਲਿਖਵਾਉਣ ਵਾਲੇ {groupA} ਅਤੇ {groupB} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਸੀ। ਜਦੋਂ {removedCount} {groupA} ਟੂਰ ’ਤੇ ਜਾਣ ਤੋਂ ਹਟ ਗਏ ਤਾਂ ਇਹ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਨਾਂ ਲਿਖਵਾਇਆ ਸੀ?",
  },
  "RAP-QL-014": {
    en: "Two numbers are in the ratio {ratioA}:{ratioB}. Adding {transferredCount} to each changes the ratio to {finalRatioA}:{finalRatioB}. What was the larger of the two original numbers?",
    hi: "दो संख्याओं का अनुपात {ratioA}:{ratioB} है। दोनों में {transferredCount} जोड़ने पर अनुपात {finalRatioA}:{finalRatioB} हो जाता है। मूल संख्याओं में से बड़ी संख्या क्या है?",
    pa: "ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਹੈ। ਹਰੇਕ ਸੰਖਿਆ ਵਿੱਚ {transferredCount} ਜੋੜਨ ਨਾਲ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਜਾਂਦਾ ਹੈ। ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ਵੱਡੀ ਸੰਖਿਆ ਕਿੰਨੀ ਸੀ?",
  },
  "RAP-QL-214": {
    en: "Two boxes contain red pens in the ratio {ratioA}:{ratioB}. After {transferredCount} red pens are added to each box, the ratio becomes {finalRatioA}:{finalRatioB}. How many red pens were originally in the box that had more?",
    hi: "दो डिब्बों में लाल पेन की संख्या का अनुपात {ratioA}:{ratioB} था। हर डिब्बे में {transferredCount} लाल पेन और रखने पर यह अनुपात {finalRatioA}:{finalRatioB} हो गया। जिस डिब्बे में अधिक लाल पेन थे, उसमें शुरू में कितने लाल पेन थे?",
    pa: "ਦੋ ਡੱਬਿਆਂ ਵਿੱਚ ਲਾਲ ਪੈੱਨਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਸੀ। ਹਰੇਕ ਡੱਬੇ ਵਿੱਚ {transferredCount} ਹੋਰ ਲਾਲ ਪੈੱਨ ਰੱਖਣ ਨਾਲ ਇਹ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਗਿਆ। ਜਿਸ ਡੱਬੇ ਵਿੱਚ ਵੱਧ ਲਾਲ ਪੈੱਨ ਸਨ, ਉਸ ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ਕਿੰਨੇ ਲਾਲ ਪੈੱਨ ਸਨ?",
  },
  "RAP-QL-015": {
    en: "The monthly incomes of {personA} and {personB} are in the ratio {incomeRatioA}:{incomeRatioB}. Their monthly expenses are in the ratio {expRatioA}:{expRatioB}, in the same order. If each saves ₹{savingsAmount} per month, what is {personA}'s monthly income?",
    hi: "{personA} और {personB} की मासिक आय का अनुपात {incomeRatioA}:{incomeRatioB} है और उनके मासिक खर्च का अनुपात {expRatioA}:{expRatioB} है। यदि प्रत्येक की मासिक बचत ₹{savingsAmount} है, तो {personA} की मासिक आय कितनी है?",
    pa: "{personA} ਅਤੇ {personB} ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ {incomeRatioA}:{incomeRatioB} ਹੈ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚਿਆਂ ਦਾ ਅਨੁਪਾਤ {expRatioA}:{expRatioB} ਹੈ। ਜੇ ਦੋਵਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ਦੀ ਮਹੀਨਾਵਾਰ ਬੱਚਤ ₹{savingsAmount} ਹੈ, ਤਾਂ {personA} ਦੀ ਮਹੀਨਾਵਾਰ ਆਮਦਨ ਕਿੰਨੀ ਹੈ?",
  },
  "RAP-QL-016": {
    en: "The ratio of boys to girls in a school was {ratioA}:{ratioB}. After {addedCount} boys joined and {removedCount} girls left, the ratio became {finalRatioA}:{finalRatioB}. How many girls were in the school originally?",
    hi: "एक स्कूल में लड़कों और लड़कियों की संख्या का अनुपात {ratioA}:{ratioB} था। जब {addedCount} नए लड़कों ने प्रवेश लिया और {removedCount} लड़कियों ने स्कूल छोड़ दिया, तो यह अनुपात {finalRatioA}:{finalRatioB} हो गया। शुरू में स्कूल में कितनी लड़कियाँ थीं?",
    pa: "ਇੱਕ ਸਕੂਲ ਵਿੱਚ ਲੜਕਿਆਂ ਅਤੇ ਲੜਕੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ {ratioA}:{ratioB} ਸੀ। ਜਦੋਂ {addedCount} ਹੋਰ ਲੜਕੇ ਦਾਖ਼ਲ ਹੋਏ ਅਤੇ {removedCount} ਲੜਕੀਆਂ ਨੇ ਸਕੂਲ ਛੱਡ ਦਿੱਤਾ ਤਾਂ ਇਹ ਅਨੁਪਾਤ {finalRatioA}:{finalRatioB} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ ਸਕੂਲ ਵਿੱਚ ਕਿੰਨੀਆਂ ਲੜਕੀਆਂ ਸਨ?",
  },
};

const partitionStems: Record<string, Stem> = {
  "RAP-QL-107": {
    en: "{personA}, {personB} and {personC} share a cash prize of ₹{totalAmount} in the ratio {ratioA}:{ratioB}:{ratioC}. How much does {targetPerson} receive?",
    hi: "₹{totalAmount} की इनामी राशि {personA}, {personB} और {personC} में {ratioA}:{ratioB}:{ratioC} के अनुपात में बाँटी गई। {targetPerson} को कितने रुपये मिले?",
    pa: "₹{totalAmount} ਦੀ ਇਨਾਮੀ ਰਕਮ {personA}, {personB} ਅਤੇ {personC} ਵਿੱਚ {ratioA}:{ratioB}:{ratioC} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ। {targetPerson} ਨੂੰ ਕਿੰਨੇ ਰੁਪਏ ਮਿਲੇ?",
  },
  "RAP-QL-008": {
    en: "{personA}, {personB} and {personC} divide ₹{totalAmount} in the ratio {ratioA}:{ratioB}:{ratioC}. How much more does {personA} receive than {personC}?",
    hi: "₹{totalAmount} की राशि {personA}, {personB} और {personC} में {ratioA}:{ratioB}:{ratioC} के अनुपात में बाँटी गई। {personA} को {personC} से कितने रुपये अधिक मिले?",
    pa: "₹{totalAmount} ਦੀ ਰਕਮ {personA}, {personB} ਅਤੇ {personC} ਵਿੱਚ {ratioA}:{ratioB}:{ratioC} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ। {personA} ਨੂੰ {personC} ਨਾਲੋਂ ਕਿੰਨੇ ਰੁਪਏ ਵੱਧ ਮਿਲੇ?",
  },
  "RAP-QL-009": {
    en: "{personA}, {personB} and {personC} shared a sum of money in the ratio {ratioA}:{ratioB}:{ratioC}. If {personA} received ₹{shareDifference} more than {personC}, what was the total amount shared?",
    hi: "एक राशि {personA}, {personB} और {personC} में {ratioA}:{ratioB}:{ratioC} के अनुपात में बाँटी गई। {personA} को {personC} से ₹{shareDifference} अधिक मिले। कुल कितनी राशि बाँटी गई थी?",
    pa: "ਇੱਕ ਰਕਮ {personA}, {personB} ਅਤੇ {personC} ਵਿੱਚ {ratioA}:{ratioB}:{ratioC} ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਗਈ। {personA} ਨੂੰ {personC} ਨਾਲੋਂ ₹{shareDifference} ਵੱਧ ਮਿਲੇ। ਕੁੱਲ ਕਿੰਨੀ ਰਕਮ ਵੰਡੀ ਗਈ ਸੀ?",
  },
  "RAP-QL-011": {
    en: "{personA} earns ₹{totalSalary} a month. The ratio of monthly expenses to savings is {ratioExp}:{ratioSav}. How much does {personA} save each month?",
    hi: "{personA} का मासिक वेतन ₹{totalSalary} है। मासिक खर्च और बचत का अनुपात {ratioExp}:{ratioSav} है। {personA} की मासिक बचत कितनी है?",
    pa: "{personA} ਦੀ ਮਹੀਨਾਵਾਰ ਤਨਖ਼ਾਹ ₹{totalSalary} ਹੈ। ਮਹੀਨਾਵਾਰ ਖ਼ਰਚੇ ਅਤੇ ਬੱਚਤ ਦਾ ਅਨੁਪਾਤ {ratioExp}:{ratioSav} ਹੈ। {personA} ਦੀ ਹਰ ਮਹੀਨੇ ਕਿੰਨੀ ਬੱਚਤ ਹੁੰਦੀ ਹੈ?",
  },
};

const mixtureStems: Record<string, Stem> = {
  "RAP-QL-027": {
    en: "A container holds {liquid1} and {liquid2} in the ratio {ratio1}:{ratio2}. Adding {addedAmount} L of {liquid1} changes the ratio to {finalRatio1}:{finalRatio2}. How many litres of {liquid2} were in the container at first?",
    hi: "एक बर्तन में {liquid1} और {liquid2} का अनुपात {ratio1}:{ratio2} था। इसमें {addedAmount} लीटर {liquid1} और मिलाने पर यह अनुपात {finalRatio1}:{finalRatio2} हो गया। शुरू में बर्तन में कितने लीटर {liquid2} था?",
    pa: "ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ {liquid1} ਅਤੇ {liquid2} ਦਾ ਅਨੁਪਾਤ {ratio1}:{ratio2} ਸੀ। ਇਸ ਵਿੱਚ {addedAmount} ਲੀਟਰ {liquid1} ਹੋਰ ਮਿਲਾਉਣ ਨਾਲ ਇਹ ਅਨੁਪਾਤ {finalRatio1}:{finalRatio2} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ ਭਾਂਡੇ ਵਿੱਚ ਕਿੰਨੇ ਲੀਟਰ {liquid2} ਸੀ?",
  },
  "RAP-QL-028": {
    en: "A container holds {totalVolume} litres of a mixture of {liquid1} and {liquid2} in the ratio {ratio1}:{ratio2}. How many litres of {liquid2} must be added to bring the ratio to {finalRatio1}:{finalRatio2}?",
    hi: "एक बर्तन में {totalVolume} लीटर मिश्रण है जिसमें {liquid1} और {liquid2} का अनुपात {ratio1}:{ratio2} है। यह अनुपात {finalRatio1}:{finalRatio2} करने के लिए कितने लीटर {liquid2} और मिलाना होगा?",
    pa: "ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ {totalVolume} ਲੀਟਰ ਮਿਸ਼ਰਣ ਹੈ। ਇਸ ਵਿੱਚ {liquid1} ਅਤੇ {liquid2} ਦਾ ਅਨੁਪਾਤ {ratio1}:{ratio2} ਹੈ। ਇਹ ਅਨੁਪਾਤ {finalRatio1}:{finalRatio2} ਕਰਨ ਲਈ ਕਿੰਨੇ ਲੀਟਰ {liquid2} ਹੋਰ ਮਿਲਾਉਣਾ ਪਵੇਗਾ?",
  },
  "RAP-QL-029": {
    en: "A mixture contains {liquid1}, {liquid2} and {liquid3} in the ratio {ratio1}:{ratio2}:{ratio3}. Adding {addedAmount} L of {liquid2} changes the ratio to {finalRatio1}:{finalRatio2}:{finalRatio3} in the same order. How many litres of mixture were there originally?",
    hi: "एक मिश्रण में {liquid1}, {liquid2} और {liquid3} का अनुपात {ratio1}:{ratio2}:{ratio3} था। इसमें {addedAmount} लीटर {liquid2} और मिलाने पर इसी क्रम में अनुपात {finalRatio1}:{finalRatio2}:{finalRatio3} हो गया। शुरू में कुल कितने लीटर मिश्रण था?",
    pa: "ਇੱਕ ਮਿਸ਼ਰਣ ਵਿੱਚ {liquid1}, {liquid2} ਅਤੇ {liquid3} ਦਾ ਅਨੁਪਾਤ {ratio1}:{ratio2}:{ratio3} ਸੀ। ਇਸ ਵਿੱਚ {addedAmount} ਲੀਟਰ {liquid2} ਹੋਰ ਮਿਲਾਉਣ ਨਾਲ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਅਨੁਪਾਤ {finalRatio1}:{finalRatio2}:{finalRatio3} ਹੋ ਗਿਆ। ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਲੀਟਰ ਮਿਸ਼ਰਣ ਸੀ?",
  },
  "RAP-QL-229": {
    en: "A tank contains {liquid1}, {liquid2} and {liquid3} in the ratio {ratio1}:{ratio2}:{ratio3}. The ratio is now {finalRatio1}:{finalRatio2}:{finalRatio3}. The only change was the addition of {addedAmount} L of {liquid2}. How many litres of mixture did the tank hold at first?",
    hi: "एक टंकी में {liquid1}, {liquid2} और {liquid3} का अनुपात {ratio1}:{ratio2}:{ratio3} था। अब यह अनुपात {finalRatio1}:{finalRatio2}:{finalRatio3} है। इस दौरान टंकी में केवल {addedAmount} लीटर {liquid2} और मिलाया गया। इससे पहले टंकी में कुल कितने लीटर मिश्रण था?",
    pa: "ਇੱਕ ਟੈਂਕੀ ਵਿੱਚ {liquid1}, {liquid2} ਅਤੇ {liquid3} ਦਾ ਅਨੁਪਾਤ {ratio1}:{ratio2}:{ratio3} ਸੀ। ਹੁਣ ਇਹ ਅਨੁਪਾਤ {finalRatio1}:{finalRatio2}:{finalRatio3} ਹੈ। ਇਸ ਦੌਰਾਨ ਟੈਂਕੀ ਵਿੱਚ ਸਿਰਫ਼ {addedAmount} ਲੀਟਰ {liquid2} ਹੋਰ ਮਿਲਾਇਆ ਗਿਆ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਟੈਂਕੀ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਲੀਟਰ ਮਿਸ਼ਰਣ ਸੀ?",
  },
  "RAP-QL-030": {
    en: "A vessel contains {initialVolume} litres of pure {liquidA}. First, {removedVolume1} litres are removed and replaced with an equal volume of {liquidB}. After thorough mixing, {removedVolume2} litres of the mixture are removed and replaced with the same volume of {liquidB}. What is the final ratio of {liquidA} to {liquidB}?",
    hi: "एक बर्तन में {initialVolume} लीटर शुद्ध {liquidA} है। इसमें से {removedVolume1} लीटर निकालकर उतना ही {liquidB} डाला जाता है। अच्छी तरह मिलाने के बाद मिश्रण में से {removedVolume2} लीटर निकालकर उतना ही {liquidB} फिर डाला जाता है। अंत में {liquidA} और {liquidB} का अनुपात क्या होगा?",
    pa: "ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ {initialVolume} ਲੀਟਰ ਸ਼ੁੱਧ {liquidA} ਹੈ। ਇਸ ਵਿੱਚੋਂ {removedVolume1} ਲੀਟਰ ਕੱਢ ਕੇ ਓਨਾ ਹੀ {liquidB} ਪਾਇਆ ਜਾਂਦਾ ਹੈ। ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾਉਣ ਮਗਰੋਂ ਮਿਸ਼ਰਣ ਵਿੱਚੋਂ {removedVolume2} ਲੀਟਰ ਕੱਢ ਕੇ ਓਨਾ ਹੀ {liquidB} ਫਿਰ ਪਾਇਆ ਜਾਂਦਾ ਹੈ। ਅੰਤ ਵਿੱਚ {liquidA} ਅਤੇ {liquidB} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਵੇਗਾ?",
  },
  "RAP-QL-230": {
    en: "A full {initialVolume}-litre tank contains only {liquidA}. A tap drains {removedVolume1} litres. The tank is filled back to the top with {liquidB} and the contents are mixed thoroughly. The tap then drains {removedVolume2} litres of the mixture. Once the tank is topped up again with {liquidB}, what is the ratio of {liquidA} to {liquidB}?",
    hi: "{initialVolume} लीटर की टंकी पूरी तरह {liquidA} से भरी है। नल से {removedVolume1} लीटर निकालकर टंकी को {liquidB} से फिर पूरा भर दिया जाता है। दोनों को अच्छी तरह मिलाकर नल से {removedVolume2} लीटर मिश्रण निकाला जाता है। टंकी को फिर से {liquidB} से पूरा भरने पर {liquidA} और {liquidB} का अनुपात क्या होगा?",
    pa: "{initialVolume} ਲੀਟਰ ਦੀ ਟੈਂਕੀ {liquidA} ਨਾਲ ਪੂਰੀ ਭਰੀ ਹੋਈ ਹੈ। ਟੂਟੀ ਰਾਹੀਂ {removedVolume1} ਲੀਟਰ ਕੱਢ ਕੇ ਟੈਂਕੀ ਨੂੰ {liquidB} ਨਾਲ ਮੁੜ ਭਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਦੋਵਾਂ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਾ ਕੇ ਟੂਟੀ ਰਾਹੀਂ {removedVolume2} ਲੀਟਰ ਮਿਸ਼ਰਣ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ। ਟੈਂਕੀ ਨੂੰ ਫਿਰ {liquidB} ਨਾਲ ਪੂਰਾ ਭਰਨ ਮਗਰੋਂ {liquidA} ਅਤੇ {liquidB} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੋਵੇਗਾ?",
  },
  "RAP-QL-032": {
    en: "A solution contains {acidVolume} litres of acid and {waterVolume} litres of water. What percentage of the total volume is acid?",
    hi: "एक घोल में {acidVolume} लीटर अम्ल और {waterVolume} लीटर पानी है। घोल की कुल मात्रा का कितना प्रतिशत अम्ल है?",
    pa: "ਇੱਕ ਘੋਲ ਵਿੱਚ {acidVolume} ਲੀਟਰ ਤੇਜ਼ਾਬ ਅਤੇ {waterVolume} ਲੀਟਰ ਪਾਣੀ ਹੈ। ਘੋਲ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਤੇਜ਼ਾਬ ਹੈ?",
  },
  "RAP-QL-232": {
    en: "A tank holds a solution made up of {waterVolume} litres of water and {acidVolume} litres of acid. What is the acid concentration by volume, expressed as a percentage?",
    hi: "एक टंकी में रखे घोल में {waterVolume} लीटर पानी और {acidVolume} लीटर अम्ल है। इस घोल में आयतन के आधार पर अम्ल का प्रतिशत कितना है?",
    pa: "ਇੱਕ ਟੈਂਕੀ ਵਿਚਲੇ ਘੋਲ ਵਿੱਚ {waterVolume} ਲੀਟਰ ਪਾਣੀ ਅਤੇ {acidVolume} ਲੀਟਰ ਤੇਜ਼ਾਬ ਹੈ। ਇਸ ਘੋਲ ਵਿੱਚ ਆਇਤਨ ਦੇ ਆਧਾਰ ’ਤੇ ਤੇਜ਼ਾਬ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਹੈ?",
  },
};

export const RAP_001_LOCALIZED_QUESTION_OVERRIDES = {
  hi: { "RAP-QL-011": partitionStems["RAP-QL-011"]!.hi },
  pa: { "RAP-QL-011": partitionStems["RAP-QL-011"]!.pa },
};

export function getRap001LocalizedQuestionOverride(language: Rap001Language, id: string) {
  const stem = linkedStems[id] ?? decimalStems[id] ?? partitionStems[id] ?? changeStems[id] ?? proportionStems[id] ?? weightedStems[id] ?? mixtureStems[id];
  if (stem) return stem[language];
  const quantity = chainQuantities[id];
  if (quantity) return chainStem(quantity)[language];
  const fraction = /^RAP-QL-(1?\d)02$/.exec(id);
  if (fraction) return fractionStems[Number(fraction[1]) % fractionStems.length]![language];
  if (/^RAP-QL-[13]04$/.test(id)) return classCountFirst[language];
  if (/^RAP-QL-[024]04$/.test(id)) return classStem[language];
  return undefined;
}
