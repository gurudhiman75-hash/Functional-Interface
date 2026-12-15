import type { Rap003Parameters } from "./types";

// Corresponding lengths scale once, areas twice, and volumes three times.
export function scaleSteps(p: Rap003Parameters,answer:string) {
  const v=p.variables, t=(a:string,b:string,c:string)=>p.language==="en"?a:p.language==="hi"?b:c;
  const power=v.volumeRatioA!==undefined?3:v.surfaceAreaRatioA!==undefined||v.areaRatioA!==undefined?2:1;
  const key=["volume","surfaceArea","area","scale","radius","side"].find(k=>v[k+"RatioA"]!==undefined);
  if(!key)return;
  const a=Number(v[key+"RatioA"]),b=Number(v[key+"RatioB"]);
  const x=Math.round(a**(1/power)),y=Math.round(b**(1/power));
  if(x**power!==a||y**power!==b)return;
  const volume=["geometricVolumeRatioFromSide","geometricPowerMixedStatement","similarSolidSurfaceToVolume"].includes(p.taskKind);
  const exponent=volume?3:power===2?1:2;
  const m=x**exponent,n=y**exponent;
  const gcd=(u:number,w:number):number=>w?gcd(w,u%w):u;
  const d=gcd(m,n);
  if(`${m/d}:${n/d}`!==answer.replace(/\s/g,""))return;
  const lines:string[]=[];
  const step=(why:string,math:string)=>lines.push(`${why}\n\n$$\\Rightarrow ${math}$$`);
  if(power===3)step(t(
    "Volume changes in three dimensions. Take the cube root of each term to get the ratio of corresponding lengths.",
    "आयतन तीनों दिशाओं की लंबाइयों पर निर्भर करता है। लंबाइयों का अनुपात पाने के लिए दोनों पदों के घनमूल लें।",
    "ਆਇਤਨ ਤਿੰਨਾਂ ਦਿਸ਼ਾਵਾਂ ਦੀਆਂ ਲੰਬਾਈਆਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਲੱਭਣ ਲਈ ਦੋਵੇਂ ਪਦਾਂ ਦੇ ਘਣਮੂਲ ਲਓ।"),
    `\\sqrt[3]{${a}}:\\sqrt[3]{${b}}=${x}:${y}`);
  if(power===2)step(t(
    "The area ratio is the square of the length ratio. Take the square root of each term to recover the length ratio.",
    "क्षेत्रफल का अनुपात लंबाइयों के अनुपात का वर्ग है। लंबाइयों का अनुपात पाने के लिए दोनों पदों के वर्गमूल लें।",
    "ਖੇਤਰਫਲਾਂ ਦਾ ਅਨੁਪਾਤ ਲੰਬਾਈਆਂ ਦੇ ਅਨੁਪਾਤ ਦਾ ਵਰਗ ਹੈ। ਲੰਬਾਈਆਂ ਦਾ ਅਨੁਪਾਤ ਲੱਭਣ ਲਈ ਦੋਵੇਂ ਪਦਾਂ ਦੇ ਵਰਗਮੂਲ ਲਓ।"),
    `\\sqrt{${a}}:\\sqrt{${b}}=${x}:${y}`);
  if(exponent===2)step(t(
    "Both length and width change in the same ratio. Multiply each term by itself to compare the areas.",
    "लंबाई और चौड़ाई एक ही अनुपात में बदलती हैं। क्षेत्रफलों की तुलना करने के लिए हर पद को उसी से गुणा करें।",
    "ਲੰਬਾਈ ਅਤੇ ਚੌੜਾਈ ਇੱਕੋ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦੀਆਂ ਹਨ। ਖੇਤਰਫਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਲਈ ਹਰ ਪਦ ਨੂੰ ਉਸੇ ਨਾਲ ਗੁਣਾ ਕਰੋ।"),
    `(${x}\\times ${x}):(${y}\\times ${y})=${m}:${n}`);
  if(exponent===3)step(t(
    "Length, width and height all change in the same ratio. Use each term three times in the product for volume.",
    "लंबाई, चौड़ाई और ऊँचाई एक ही अनुपात में बदलती हैं। आयतनों की तुलना के लिए हर पद का घन निकालें।",
    "ਲੰਬਾਈ, ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਇੱਕੋ ਅਨੁਪਾਤ ਵਿੱਚ ਬਦਲਦੀਆਂ ਹਨ। ਆਇਤਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਲਈ ਹਰ ਪਦ ਦਾ ਘਣ ਕੱਢੋ।"),
    `(${x}\\times ${x}\\times ${x}):(${y}\\times ${y}\\times ${y})=${m}:${n}`);
  if(d>1)step(t(`Divide both terms by ${d} to simplify.`,`दोनों पदों को ${d} से भाग दें।`,`ਦੋਵੇਂ ਪਦਾਂ ਨੂੰ ${d} ਨਾਲ ਭਾਗ ਦਿਓ।`),
    `(${m}\\div ${d}):(${n}\\div ${d})=${answer}`);
  lines.push(t(`The required ratio is ${answer}.`,`इसलिए अनुपात ${answer} है।`,`ਲੋੜੀਂਦਾ ਅਨੁਪਾਤ ${answer} ਹੈ।`));
  return lines;
}
