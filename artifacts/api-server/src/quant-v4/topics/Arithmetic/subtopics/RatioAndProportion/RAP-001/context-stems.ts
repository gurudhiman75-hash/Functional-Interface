import type { Rap001Parameters } from "./types";

type Phrase = [string, string, string];
const settings: Phrase[] = [
  ["a school", "एक विद्यालय", "ਇੱਕ ਸਕੂਲ"],
  ["a sports camp", "एक खेल शिविर", "ਇੱਕ ਖੇਡ ਕੈਂਪ"],
  ["a quiz competition", "एक प्रश्नोत्तरी प्रतियोगिता", "ਇੱਕ ਕੁਇਜ਼ ਮੁਕਾਬਲੇ"],
  ["a school choir", "एक गायन समूह", "ਇੱਕ ਗਾਇਨ ਸਮੂਹ"],
  ["a science fair", "एक विज्ञान मेले", "ਇੱਕ ਵਿਗਿਆਨ ਮੇਲੇ"],
];

export function contextStem(p: Rap001Parameters) {
  const i = Number(p.questionLanguageId.slice(7)),
    v = p.variables;
  const t = (en: string, hi: string, pa: string) =>
    p.language === "en" ? en : p.language === "hi" ? hi : pa;
  if (p.taskKind === "scalingByComponent") {
    const place = settings[(i - 4) / 100];
    if (!place) return;
    const ratio = `${v.ratioA}:${v.ratioB}`;
    return t(
      `In ${place[0]}, the ratio of boys to girls is ${ratio}. There are ${v.valueA} boys. How many girls are there?`,
      `${place[1]} में लड़कों और लड़कियों की संख्या का अनुपात ${ratio} है। यदि ${v.valueA} लड़के हैं, तो कितनी लड़कियाँ हैं?`,
      `${place[2]} ਵਿੱਚ ਮੁੰਡਿਆਂ ਅਤੇ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਜੇ ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ ${v.valueA} ਹੈ, ਤਾਂ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,
    );
  }
  if (p.taskKind !== "ratioNormalization") return;
  const x = `${v.numerator1}/${v.denominator1}`,
    y = `${v.numerator2}/${v.denominator2}`;
  switch (i) {
    case 502:
      return t(
        `A tailor uses ${x} m of red ribbon and ${y} m of blue ribbon. What is the ratio of the lengths used, red to blue?`,
        `एक दर्जी ने ${x} मीटर लाल और ${y} मीटर नीला फीता इस्तेमाल किया। लाल और नीले फीते की लंबाइयों का अनुपात क्या है?`,
        `ਇੱਕ ਦਰਜ਼ੀ ਨੇ ${x} ਮੀਟਰ ਲਾਲ ਅਤੇ ${y} ਮੀਟਰ ਨੀਲਾ ਰਿਬਨ ਵਰਤਿਆ। ਲਾਲ ਤੇ ਨੀਲੇ ਰਿਬਨ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 602:
      return t(
        `A grocer weighs out ${x} kg of rice and ${y} kg of wheat. Find the ratio of the weight of rice to that of wheat.`,
        `एक दुकानदार ने ${x} किलो चावल और ${y} किलो गेहूँ तौले। चावल और गेहूँ के वजन का अनुपात निकालें।`,
        `ਇੱਕ ਦੁਕਾਨਦਾਰ ਨੇ ${x} ਕਿਲੋ ਚੌਲ ਅਤੇ ${y} ਕਿਲੋ ਕਣਕ ਤੋਲੀ। ਚੌਲਾਂ ਅਤੇ ਕਣਕ ਦੇ ਭਾਰ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।`,
      );
    case 702:
      return t(
        `A jug contains ${x} L of milk and ${y} L of water. In what ratio were milk and water mixed?`,
        `एक जग में ${x} लीटर दूध और ${y} लीटर पानी है। दूध और पानी किस अनुपात में मिलाए गए हैं?`,
        `ਇੱਕ ਜੱਗ ਵਿੱਚ ${x} ਲੀਟਰ ਦੁੱਧ ਅਤੇ ${y} ਲੀਟਰ ਪਾਣੀ ਹੈ। ਦੁੱਧ ਤੇ ਪਾਣੀ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਮਿਲਾਏ ਗਏ ਹਨ?`,
      );
    case 802:
      return t(
        `A copper wire is ${x} m long and a steel wire is ${y} m long. Express their lengths as a ratio of whole numbers in the same order.`,
        `ताँबे के तार की लंबाई ${x} मीटर और स्टील के तार की लंबाई ${y} मीटर है। इसी क्रम में लंबाइयों का अनुपात पूर्ण संख्याओं में लिखें।`,
        `ਤਾਂਬੇ ਦੀ ਤਾਰ ${x} ਮੀਟਰ ਅਤੇ ਸਟੀਲ ਦੀ ਤਾਰ ${y} ਮੀਟਰ ਲੰਬੀ ਹੈ। ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਪੂਰੇ ਅੰਕਾਂ ਵਿੱਚ ਲਿਖੋ।`,
      );
    case 902:
      return t(
        `A packet contains ${x} kg of almonds and ${y} kg of cashews. What is the ratio of almonds to cashews by weight?`,
        `एक पैकेट में ${x} किलो बादाम और ${y} किलो काजू हैं। वजन के अनुसार बादाम और काजू का अनुपात क्या है?`,
        `ਇੱਕ ਪੈਕਟ ਵਿੱਚ ${x} ਕਿਲੋ ਬਦਾਮ ਅਤੇ ${y} ਕਿਲੋ ਕਾਜੂ ਹਨ। ਭਾਰ ਮੁਤਾਬਕ ਬਦਾਮਾਂ ਤੇ ਕਾਜੂਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1002:
      return t(
        `A student spent ${x} of an hour reading and ${y} of an hour writing. Compare the reading time with the writing time as a ratio.`,
        `एक विद्यार्थी ने पढ़ने में ${x} घंटा और लिखने में ${y} घंटा लगाया। पढ़ने और लिखने में लगे समय का अनुपात निकालें।`,
        `ਇੱਕ ਵਿਦਿਆਰਥੀ ਨੇ ਪੜ੍ਹਨ ਲਈ ${x} ਘੰਟਾ ਅਤੇ ਲਿਖਣ ਲਈ ${y} ਘੰਟਾ ਲਾਇਆ। ਪੜ੍ਹਨ ਅਤੇ ਲਿਖਣ ਦੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।`,
      );
    case 1102:
      return t(
        `A drink is made with ${x} L of orange juice and ${y} L of apple juice. Find the ratio of orange juice to apple juice.`,
        `एक पेय में ${x} लीटर संतरे का रस और ${y} लीटर सेब का रस मिलाया गया। संतरे और सेब के रस का अनुपात निकालें।`,
        `ਇੱਕ ਪੀਣ ਵਾਲੇ ਮਿਸ਼ਰਨ ਵਿੱਚ ${x} ਲੀਟਰ ਸੰਤਰੇ ਦਾ ਰਸ ਅਤੇ ${y} ਲੀਟਰ ਸੇਬ ਦਾ ਰਸ ਹੈ। ਸੰਤਰੇ ਅਤੇ ਸੇਬ ਦੇ ਰਸ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।`,
      );
    case 1202:
      return t(
        `Of two pieces of rope, the green one measures ${x} m and the yellow one ${y} m. Find the ratio of the green length to the yellow length.`,
        `हरी रस्सी ${x} मीटर और पीली रस्सी ${y} मीटर लंबी है। हरी और पीली रस्सी की लंबाइयों का अनुपात क्या है?`,
        `ਹਰੀ ਰੱਸੀ ${x} ਮੀਟਰ ਅਤੇ ਪੀਲੀ ਰੱਸੀ ${y} ਮੀਟਰ ਲੰਬੀ ਹੈ। ਹਰੀ ਤੇ ਪੀਲੀ ਰੱਸੀ ਦੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1302:
      return t(
        `Two parcels weigh ${x} kg and ${y} kg. What is the simplest ratio of the weight of the first parcel to that of the second?`,
        `दो पार्सलों का वजन क्रमशः ${x} किलो और ${y} किलो है। पहले और दूसरे पार्सल के वजन का सरलतम अनुपात क्या है?`,
        `ਦੋ ਪਾਰਸਲਾਂ ਦਾ ਭਾਰ ਕ੍ਰਮਵਾਰ ${x} ਕਿਲੋ ਅਤੇ ${y} ਕਿਲੋ ਹੈ। ਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਪਾਰਸਲ ਦੇ ਭਾਰ ਦਾ ਸਰਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1402:
      return t(
        `A painter mixes ${x} L of red paint with ${y} L of white paint. In what ratio are the red and white paints mixed?`,
        `एक पेंटर ने ${x} लीटर लाल रंग में ${y} लीटर सफेद रंग मिलाया। लाल और सफेद रंग का अनुपात क्या है?`,
        `ਇੱਕ ਪੇਂਟਰ ਨੇ ${x} ਲੀਟਰ ਲਾਲ ਰੰਗ ਵਿੱਚ ${y} ਲੀਟਰ ਚਿੱਟਾ ਰੰਗ ਮਿਲਾਇਆ। ਲਾਲ ਅਤੇ ਚਿੱਟੇ ਰੰਗ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1502:
      return t(
        `A traveller cycled for ${x} of an hour and walked for ${y} of an hour. Find the ratio of the time spent cycling to the time spent walking.`,
        `एक यात्री ${x} घंटा साइकिल से और ${y} घंटा पैदल चला। साइकिल चलाने और पैदल चलने में लगे समय का अनुपात निकालें।`,
        `ਇੱਕ ਯਾਤਰੀ ${x} ਘੰਟਾ ਸਾਈਕਲ ਉੱਤੇ ਤੇ ${y} ਘੰਟਾ ਪੈਦਲ ਤੁਰਿਆ। ਸਾਈਕਲ ਚਲਾਉਣ ਤੇ ਪੈਦਲ ਤੁਰਨ ਦੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।`,
      );
    case 1602:
      return t(
        `A sample of mortar contains ${x} kg of sand and ${y} kg of cement. Find the ratio of sand to cement by weight.`,
        `एक नमूने में ${x} किलो रेत और ${y} किलो सीमेंट है। वजन के अनुसार रेत और सीमेंट का अनुपात क्या है?`,
        `ਇੱਕ ਨਮੂਨੇ ਵਿੱਚ ${x} ਕਿਲੋ ਰੇਤ ਅਤੇ ${y} ਕਿਲੋ ਸੀਮਿੰਟ ਹੈ। ਭਾਰ ਮੁਤਾਬਕ ਰੇਤ ਅਤੇ ਸੀਮਿੰਟ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1702:
      return t(
        `A mechanic measures ${x} L of petrol and ${y} L of diesel in separate jars. What is the ratio of the volume of petrol to that of diesel?`,
        `दो अलग बर्तनों में ${x} लीटर पेट्रोल और ${y} लीटर डीज़ल है। पेट्रोल और डीज़ल की मात्रा का अनुपात निकालें।`,
        `ਦੋ ਵੱਖਰੇ ਭਾਂਡਿਆਂ ਵਿੱਚ ${x} ਲੀਟਰ ਪੈਟਰੋਲ ਅਤੇ ${y} ਲੀਟਰ ਡੀਜ਼ਲ ਹੈ। ਪੈਟਰੋਲ ਅਤੇ ਡੀਜ਼ਲ ਦੀ ਮਾਤਰਾ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ।`,
      );
    case 1802:
      return t(
        `A cotton strip measures ${x} m and a silk strip measures ${y} m. What is the ratio of their lengths in that order?`,
        `सूती कपड़े की पट्टी ${x} मीटर और रेशम की पट्टी ${y} मीटर लंबी है। इसी क्रम में लंबाइयों का अनुपात क्या है?`,
        `ਸੂਤੀ ਕੱਪੜੇ ਦੀ ਪੱਟੀ ${x} ਮੀਟਰ ਅਤੇ ਰੇਸ਼ਮ ਦੀ ਪੱਟੀ ${y} ਮੀਟਰ ਲੰਬੀ ਹੈ। ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
    case 1902:
      return t(
        `A baker uses ${x} kg of butter and ${y} kg of sugar for a batch of biscuits. In what ratio by weight are butter and sugar used?`,
        `बिस्कुट बनाने में ${x} किलो मक्खन और ${y} किलो चीनी लगी। मक्खन और चीनी के वजन का अनुपात क्या है?`,
        `ਬਿਸਕੁਟ ਬਣਾਉਣ ਲਈ ${x} ਕਿਲੋ ਮੱਖਣ ਅਤੇ ${y} ਕਿਲੋ ਖੰਡ ਲੱਗੀ। ਮੱਖਣ ਅਤੇ ਖੰਡ ਦੇ ਭਾਰ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
      );
  }
}
