import type { Rap003Parameters } from "./types";

export function wholeStock({ variables: v }: Rap003Parameters) {
  const total = Number(v.initialStock);
  let left = total;
  for (let i=0; i<Number(v.replacementCount); i++) {
    left = left * (total - Number(v.soldEachRound)) / total;
    if (!Number.isInteger(left)) return false;
  }
  return true;
}

const frac = (a:number,b:number) => `\\frac{${a}}{${b}}`;
function exact(a:number,b:number):string{
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  if(a%b===0)return String(a/b);
  const d=gcd(a,b);
  return frac(a/d,b/d);
}
const rounded = (n:number) => Number(n.toFixed(8));

export function replacementSteps(p:Rap003Parameters, answer:string) {
  const v=p.variables;
  const t=(en:string,hi:string,pa:string)=>p.language==="en"?en:p.language==="hi"?hi:pa;
  const lines:string[]=[];
  const step=(reason:string,math:string)=>lines.push(`${reason}\n\n$$\\Rightarrow ${math}$$`);
  const total=Number(v.initialVolume ?? v.initialStock ?? v.removedFractionDenominator);
  const removed=Number(v.removedVolume ?? v.soldEachRound ?? v.removedFractionNumerator ?? v.removedVolumeA);
  const n=Number(v.replacementCount ?? (v.removedVolumeA ? 2 : answer));
  const left=total-removed;
  const a=Number(v.finalRatioA), b=Number(v.finalRatioB);
  if (p.taskKind==="replacementRemovedVolumeFromFinalRatio") {
    step(t("Use the final ratio to find the fraction of the tank filled with milk.",
      "अंतिम अनुपात से पता करें कि टंकी का कितना भाग दूध है।","ਅੰਤਿਮ ਅਨੁਪਾਤ ਤੋਂ ਪਤਾ ਕਰੋ ਕਿ ਟੈਂਕੀ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਦੁੱਧ ਹੈ।"),
      `\\frac{${a}}{${a}+${b}}=${exact(a,a+b)}`);
    const keep=rounded((a/(a+b))**(1/n));
    step(t("The same fraction of milk remains each time. Find the number that gives this fraction when multiplied by itself.",
      "हर बार दूध का एक ही अंश बचता है। वह संख्या ढूँढें जिसे उसी से गुणा करने पर ऊपर वाला अंश मिलता है।",
      "ਹਰ ਵਾਰ ਦੁੱਧ ਦਾ ਓਨਾ ਹੀ ਹਿੱਸਾ ਬਚਦਾ ਹੈ। ਉਹ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਨੂੰ ਆਪਣੇ ਆਪ ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ਉੱਪਰ ਵਾਲਾ ਹਿੱਸਾ ਮਿਲਦਾ ਹੈ।"),
      `${keep}\\times ${keep}=${exact(a,a+b)}`);
    step(t("Subtract the fraction kept from 1 and multiply by the full volume.",
      "बचे हुए अंश को 1 से घटाकर कुल मात्रा से गुणा करें।","ਬਚੇ ਹਿੱਸੇ ਨੂੰ 1 ਵਿੱਚੋਂ ਘਟਾ ਕੇ ਕੁੱਲ ਮਾਤਰਾ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
      `${total}\\times(1-${keep})=${answer}`);
    return lines;
  }
  const stock=v.initialStock!==undefined;
  step(stock ? t("Each sale takes the same fraction from the old and the new stock. Find the fraction left after a sale.",
    "पुराने और नए माल का एक जैसा अंश बिकता है। एक बिक्री के बाद बचा अंश निकालें।",
    "ਪੁਰਾਣੇ ਤੇ ਨਵੇਂ ਮਾਲ ਦਾ ਇੱਕੋ ਜਿੰਨਾ ਹਿੱਸਾ ਵਿਕਦਾ ਹੈ। ਇੱਕ ਵਾਰ ਵੇਚਣ ਮਗਰੋਂ ਬਚਿਆ ਹਿੱਸਾ ਕੱਢੋ।")
    : t("Find the fraction left after the first withdrawal. Since the contents are mixed, the same fraction of each ingredient remains.",
    "पहली बार निकालने के बाद बचा अंश निकालें। मिश्रण अच्छी तरह मिला है, इसलिए हर पदार्थ का उतना ही अंश बचता है।",
    "ਪਹਿਲੀ ਵਾਰ ਕੱਢਣ ਮਗਰੋਂ ਬਚਿਆ ਹਿੱਸਾ ਲੱਭੋ। ਮਿਸ਼ਰਣ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਲਿਆ ਹੈ, ਇਸ ਲਈ ਹਰ ਪਦਾਰਥ ਦਾ ਓਨਾ ਹੀ ਹਿੱਸਾ ਬਚਦਾ ਹੈ।"),
    `\\frac{${total}-${removed}}{${total}}=${frac(left,total)}`);
  if (v.finalQuantity!==undefined) {
    step(t("Work backwards. Divide the final amount by the fraction kept once for each round.",
      "अंत में बचे दूध से शुरू करें। हर बार की पिछली मात्रा पाने के लिए बचे हुए अंश से भाग दें।",
      "ਅਖੀਰ ਵਿੱਚ ਬਚੇ ਦੁੱਧ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਹਰ ਵਾਰ ਦੀ ਪਹਿਲਾਂ ਵਾਲੀ ਮਾਤਰਾ ਲਈ ਬਚੇ ਹੋਏ ਹਿੱਸੇ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      `${v.finalQuantity}${("\\div "+frac(left,total)).repeat(n)}=${answer}`);
  } else if (v.initialPercent!==undefined) {
    let strength=Number(v.initialPercent);
    const refill=Number(v.addLiquidPercent);
    for(let i=1;i<=n;i++){
      const next=rounded((strength*left+refill*removed)/total);
      step(t(`Round ${i}. The remaining ${left} litres contain ${strength}% acid. The fresh ${removed} litres contain ${refill}%. Combine the two amounts and divide by the full volume.`,
        `चरण ${i}। बचे ${left} लीटर में ${strength}% अम्ल है और नए ${removed} लीटर में ${refill}%। दोनों के लिए मात्रा को प्रतिशत से गुणा करें, फिर योग को कुल मात्रा से भाग दें।`,
        `ਵਾਰ ${i}। ਬਚੇ ${left} ਲੀਟਰ ਵਿੱਚ ${strength}% ਤੇਜ਼ਾਬ ਹੈ ਤੇ ਨਵੇਂ ${removed} ਲੀਟਰ ਵਿੱਚ ${refill}%। ਦੋਵਾਂ ਦੀ ਮਾਤਰਾ ਨੂੰ ਉਨ੍ਹਾਂ ਦੀ ਫ਼ੀਸਦੀ ਨਾਲ ਗੁਣਾ ਕਰੋ ਤੇ ਜੋੜ ਨੂੰ ਕੁੱਲ ਮਾਤਰਾ ਨਾਲ ਭਾਗ ਦਿਓ।`),
        `\\frac{${left}\\times ${strength}+${removed}\\times ${refill}}{${total}}=${next}\\%${i===n && next!==Number(answer)?"\\approx "+answer+"\\%":""}`);
      strength=next;
    }
  } else if (v.finalRatioA!==undefined) {
    step(t("The first number in the final ratio counts the original liquid. Divide it by all the parts.",
      "अंतिम अनुपात में पहली संख्या मूल तरल के हिस्से बताती है। इसे कुल हिस्सों से भाग दें।",
      "ਅੰਤਿਮ ਅਨੁਪਾਤ ਵਿੱਚ ਪਹਿਲੀ ਸੰਖਿਆ ਪਹਿਲੇ ਤਰਲ ਦੇ ਹਿੱਸੇ ਦੱਸਦੀ ਹੈ। ਇਸ ਨੂੰ ਕੁੱਲ ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      `\\frac{${a}}{${a}+${b}}=${exact(a,a+b)}`);
    for(let i=1;i<=n;i++){
      step(t(`After round ${i}, multiply the previous fraction by the fraction kept.`,
        `चरण ${i} में पहले वाले अंश को एक बार में बचने वाले अंश से गुणा करें।`,
        `ਵਾਰ ${i} ਵਿੱਚ ਪਹਿਲਾਂ ਵਾਲੇ ਹਿੱਸੇ ਨੂੰ ਇੱਕ ਵਾਰ ਵਿੱਚ ਬਚਣ ਵਾਲੇ ਹਿੱਸੇ ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
        `${exact(left**(i-1),total**(i-1))}\\times ${frac(left,total)}=${exact(left**i,total**i)}`);
    }
    lines.push(t(`This matches the required fraction after ${answer} rounds.`,`दिया गया अंश ${answer} बार में मिलता है।`,`ਦਿੱਤਾ ਹੋਇਆ ਹਿੱਸਾ ${answer} ਵਾਰ ਵਿੱਚ ਮਿਲਦਾ ਹੈ।`));
  } else if (p.taskKind==="replacementFinalRatio" || p.taskKind==="replacementFinalAfterFractionRemoval") {
    const kept=left**n, all=total**n;
    step(t("Multiply the fraction kept once for each round to find the share of the original liquid.",
      "मूल तरल का बचा हिस्सा पाने के लिए हर बार के बचे अंशों को आपस में गुणा करें।",
      "ਪਹਿਲੇ ਤਰਲ ਦਾ ਬਚਿਆ ਹਿੱਸਾ ਲੱਭਣ ਲਈ ਹਰ ਵਾਰ ਦੇ ਬਚੇ ਹਿੱਸਿਆਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਗੁਣਾ ਕਰੋ।"),
      `${Array(n).fill(frac(left,total)).join("\\times ")}=${frac(kept,all)}`);
    step(t("The remaining parts are water. Write the original liquid first and simplify the ratio.",
      "बाकी हिस्से पानी के हैं। पहले मूल तरल के हिस्से लिखकर अनुपात सरल करें।",
      "ਬਾਕੀ ਹਿੱਸੇ ਪਾਣੀ ਦੇ ਹਨ। ਪਹਿਲਾਂ ਮੂਲ ਤਰਲ ਦੇ ਹਿੱਸੇ ਲਿਖ ਕੇ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ।"),
      `${kept}:(${all}-${kept})=${answer}`);
  } else {
    const percent=p.taskKind==="replacementOriginalPercentRemaining";
    const water=p.taskKind==="replacementAddedLiquidQuantity";
    let amount=percent?100:total, numerator=amount, denominator=1;
    for(let i=1;i<=n;i++){
      const keep=i===2 && v.removedVolumeB!==undefined ? total-Number(v.removedVolumeB) : left;
      const previous=exact(numerator,denominator);
      numerator*=keep;
      denominator*=total;
      const next=numerator/denominator;
      const final=i===n && !water;
      step(t(`Round ${i}. Multiply the original ${stock?"stock":"amount"} still present by the fraction kept this time.`,
        `चरण ${i}। अब तक बची मूल मात्रा को इस बार बचने वाले अंश से गुणा करें।`,
        `ਵਾਰ ${i}। ਹੁਣ ਤੱਕ ਬਚੀ ਪਹਿਲੀ ਮਾਤਰਾ ਨੂੰ ਇਸ ਵਾਰ ਬਚਣ ਵਾਲੇ ਹਿੱਸੇ ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
        `${previous}\\times ${frac(keep,total)}${final && next!==Number(answer)?"\\approx ":"="}${final?answer:exact(numerator,denominator)}${percent?"\\%":""}`);
      amount=next;
    }
    if (water) step(t("Subtract the milk left from the full volume to find the water.",
      "कुल मात्रा में से बचा दूध घटाकर पानी की मात्रा निकालें।","ਕੁੱਲ ਮਾਤਰਾ ਵਿੱਚੋਂ ਬਚਿਆ ਦੁੱਧ ਘਟਾ ਕੇ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਕੱਢੋ।"),`${total}-${amount}=${answer}`);
  }
  return lines;
}
