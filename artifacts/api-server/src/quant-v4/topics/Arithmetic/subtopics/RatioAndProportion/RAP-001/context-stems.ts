import type { Rap001Parameters } from "./types";

type Phrase = [string, string, string];
// Keep both measurements in the same unit. The answer always follows the stated order.
const pairs: [Phrase, Phrase, Phrase][] = [
  [["a red ribbon","लाल फीता","ਲਾਲ ਰਿਬਨ"],["a blue ribbon","नीला फीता","ਨੀਲਾ ਰਿਬਨ"],["m","मीटर","ਮੀਟਰ"]],
  [["a bag of rice","चावल का थैला","ਚੌਲਾਂ ਦਾ ਥੈਲਾ"],["a bag of wheat","गेहूँ का थैला","ਕਣਕ ਦਾ ਥੈਲਾ"],["kg","किलोग्राम","ਕਿਲੋਗ੍ਰਾਮ"]],
  [["milk","दूध","ਦੁੱਧ"],["water","पानी","ਪਾਣੀ"],["L","लीटर","ਲੀਟਰ"]],
  [["a copper wire","ताँबे का तार","ਤਾਂਬੇ ਦੀ ਤਾਰ"],["a steel wire","स्टील का तार","ਸਟੀਲ ਦੀ ਤਾਰ"],["m","मीटर","ਮੀਟਰ"]],
  [["almonds","बादाम","ਬਦਾਮ"],["cashews","काजू","ਕਾਜੂ"],["kg","किलोग्राम","ਕਿਲੋਗ੍ਰਾਮ"]],
  [["reading","पढ़ना","ਪੜ੍ਹਨਾ"],["writing","लिखना","ਲਿਖਣਾ"],["hours","घंटे","ਘੰਟੇ"]],
  [["orange juice","संतरे का रस","ਸੰਤਰੇ ਦਾ ਰਸ"],["apple juice","सेब का रस","ਸੇਬ ਦਾ ਰਸ"],["L","लीटर","ਲੀਟਰ"]],
  [["a green rope","हरी रस्सी","ਹਰੀ ਰੱਸੀ"],["a yellow rope","पीली रस्सी","ਪੀਲੀ ਰੱਸੀ"],["m","मीटर","ਮੀਟਰ"]],
  [["a parcel of books","किताबों का पार्सल","ਕਿਤਾਬਾਂ ਦਾ ਪਾਰਸਲ"],["a parcel of toys","खिलौनों का पार्सल","ਖਿਡੌਣਿਆਂ ਦਾ ਪਾਰਸਲ"],["kg","किलोग्राम","ਕਿਲੋਗ੍ਰਾਮ"]],
  [["red paint","लाल रंग","ਲਾਲ ਰੰਗ"],["white paint","सफेद रंग","ਚਿੱਟਾ ਰੰਗ"],["L","लीटर","ਲੀਟਰ"]],
  [["cycling","साइकिल चलाना","ਸਾਈਕਲ ਚਲਾਉਣਾ"],["walking","पैदल चलना","ਪੈਦਲ ਤੁਰਨਾ"],["hours","घंटे","ਘੰਟੇ"]],
  [["sand","रेत","ਰੇਤ"],["cement","सीमेंट","ਸੀਮਿੰਟ"],["kg","किलोग्राम","ਕਿਲੋਗ੍ਰਾਮ"]],
  [["petrol","पेट्रोल","ਪੈਟਰੋਲ"],["diesel","डीज़ल","ਡੀਜ਼ਲ"],["L","लीटर","ਲੀਟਰ"]],
  [["a cotton strip","सूती पट्टी","ਸੂਤੀ ਪੱਟੀ"],["a silk strip","रेशमी पट्टी","ਰੇਸ਼ਮੀ ਪੱਟੀ"],["m","मीटर","ਮੀਟਰ"]],
  [["butter","मक्खन","ਮੱਖਣ"],["sugar","चीनी","ਖੰਡ"],["kg","किलोग्राम","ਕਿਲੋਗ੍ਰਾਮ"]],
];
const settings: Phrase[] = [
  ["a school","एक विद्यालय","ਇੱਕ ਸਕੂਲ"], ["a sports camp","एक खेल शिविर","ਇੱਕ ਖੇਡ ਕੈਂਪ"],
  ["a quiz competition","एक प्रश्नोत्तरी प्रतियोगिता","ਇੱਕ ਕੁਇਜ਼ ਮੁਕਾਬਲੇ"],
  ["a school choir","एक गायन समूह","ਇੱਕ ਗਾਇਨ ਸਮੂਹ"], ["a science fair","एक विज्ञान मेले","ਇੱਕ ਵਿਗਿਆਨ ਮੇਲੇ"],
];

export function contextStem(p: Rap001Parameters) {
  const i=Number(p.questionLanguageId.slice(7)), v=p.variables;
  const t=(en:string,hi:string,pa:string)=>p.language==="en"?en:p.language==="hi"?hi:pa;
  if(p.taskKind==="scalingByComponent"){
    const place=settings[(i-4)/100];
    if(!place)return;
    const ratio=`${v.ratioA}:${v.ratioB}`;
    return t(`In ${place[0]}, the ratio of boys to girls is ${ratio}. There are ${v.valueA} boys. How many girls are there?`,
      `${place[1]} में लड़कों और लड़कियों की संख्या का अनुपात ${ratio} है। यदि ${v.valueA} लड़के हैं, तो कितनी लड़कियाँ हैं?`,
      `${place[2]} ਵਿੱਚ ਮੁੰਡਿਆਂ ਅਤੇ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ${ratio} ਹੈ। ਜੇ ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ ${v.valueA} ਹੈ, ਤਾਂ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`);
  }
  if(p.taskKind!=="ratioNormalization")return;
  const context=pairs[(i-502)/100];
  if(!context)return;
  const [a,b,u]=context, x=`${v.numerator1}/${v.denominator1}`, y=`${v.numerator2}/${v.denominator2}`;
  const quantity=({m:"lengths",kg:"weights",L:"volumes",hours:"times"} as Record<string,string>)[u[0]];
  return t(`The ${quantity} recorded for ${a[0]} and ${b[0]} are ${x} ${u[0]} and ${y} ${u[0]}, respectively. Find the ratio of the first measurement to the second in simplest form.`,
    `दो माप दिए गए हैं। पहला (${a[1]}) ${x} ${u[1]} है और दूसरा (${b[1]}) ${y} ${u[1]} है। पहले और दूसरे माप का अनुपात सरलतम रूप में लिखें।`,
    `ਦੋ ਮਾਪ ਦਿੱਤੇ ਗਏ ਹਨ। ਪਹਿਲਾ (${a[2]}) ${x} ${u[2]} ਹੈ ਅਤੇ ਦੂਜਾ (${b[2]}) ${y} ${u[2]} ਹੈ। ਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਮਾਪ ਦਾ ਅਨੁਪਾਤ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।`);
}
