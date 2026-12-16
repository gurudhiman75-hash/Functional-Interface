// Review-only variants. The word, target, answer and distractors are built together.
const words: Record<number,string[]> = {
  75: ["APPLE","LETTER","PEPPER","BANANA","PUPIL","SCHOOL","TOMATO","RADAR","COFFEE","MIRROR"],
  76: ["BALLOON","SUCCESS","ADDRESS","DEGREE","BOOKKEEPER","COMMITTEE","BASEBALL","CABBAGE","CHEESE","BUBBLE"],
  77: ["MISSISSIPPI","MATHEMATICS","STATISTICS","ASSESSMENT","COMMISSION","TENNESSEE","ENGINEERING","POSSESSION","PARALLEL","TATTOO"],
  79: ["BALLOON","SCHOOL","LETTER","SUCCESS","PUPIL","BANANA","COFFEE","ADDRESS","CABBAGE","COMMITTEE"],
  80: ["BALLOON","BANANA","LETTER","TOMATO","SUCCESS","COFFEE","MISSISSIPPI","RADAR","PEPPER","TATTOO"],
  105: ["RAHUL","DELHI","PLANE","TRAIN","GRAPE","CHAIR","TIGER","RIVAL","MANGO","LOTUS"],
  106: ["AGAIN","LEVEL","APPLE","EAGLE","ROTOR","CIVIC","RADAR","SHEEP","MOTTO","TEETH"],
};
const fact = (n:number):number => n < 2 ? 1 : n*fact(n-1);
const repeats = (s:string) => [...new Set(s)].map(c => [c,s.split(c).length-1] as const).filter(([,n])=>n>1);
const count = (s:string) => fact(s.length)/repeats(s).reduce((p,[,n])=>p*fact(n),1);
const math = (s:string) => "\\("+s+"\\)";
function expression(s:string) {
  const d = repeats(s).map(([,n])=>n+"!").join(" \\times ");
  return d ? "\\frac{"+s.length+"!}{"+d+"}" : s.length+"!";
}
export function wordReview(id:number, lang:"en"|"hi"|"pa", index:number, correctIndex:number) {
  const pool=words[id];
  if (!pool) return null;
  const t=(en:string,hi:string,pa:string)=>lang==="en"?en:lang==="hi"?hi:pa;
  const word=pool[index%pool.length];
  const lines:string[]=[];
  let stem:string, value:number, wrong:number[];
  if (id>=105) {
    const target=id===105 ? word : word.slice(-1)+word.slice(0,-1).split("").sort().join("");
    stem=t(
      `All distinct arrangements of the letters of ${word} are listed in dictionary order, starting at 1. What is the rank of ${target}?`,
      `${word} के अक्षरों के सभी अलग-अलग क्रम शब्दकोश के अनुसार लिखे गए हैं। यदि पहला स्थान 1 है, तो ${target} का स्थान क्या है?`,
      `${word} ਦੇ ਅੱਖਰਾਂ ਦੇ ਸਾਰੇ ਵੱਖਰੇ ਕ੍ਰਮ ਸ਼ਬਦਕੋਸ਼ ਅਨੁਸਾਰ ਲਿਖੇ ਗਏ ਹਨ। ਜੇ ਪਹਿਲਾ ਸਥਾਨ 1 ਹੈ ਤਾਂ ${target} ਦਾ ਸਥਾਨ ਕੀ ਹੈ?`);
    lines.push(t("Read from left to right. At each place, count the arrangements with the same beginning and a smaller next letter.",
      "बाएँ से चलें। पहले के अक्षर वही रखकर देखें कि अगली जगह छोटा अक्षर रखने से कितने क्रम पहले आएँगे।",
      "ਖੱਬੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਪਹਿਲੇ ਅੱਖਰ ਉਹੀ ਰੱਖ ਕੇ ਵੇਖੋ ਕਿ ਅਗਲੀ ਥਾਂ ਛੋਟਾ ਅੱਖਰ ਰੱਖਣ ਨਾਲ ਕਿੰਨੇ ਕ੍ਰਮ ਪਹਿਲਾਂ ਆਉਣਗੇ।"));
    let left=word.split("").sort().join(""), prefix="";
    const terms:number[]=[];
    for (const letter of target) {
      for (const c of new Set(left)) {
        if (c>=letter) break;
        const rest=left.replace(c,"");
        terms.push(count(rest));
        lines.push(t("Starting with ","शुरुआत ","ਸ਼ੁਰੂਆਤ ")+prefix+c+" — "+math(expression(rest)+" = "+count(rest)));
      }
      left=left.replace(letter,"");
      prefix+=letter;
    }
    value=terms.reduce((a,b)=>a+b,1);
    lines.push(t("Include the requested arrangement itself.","दिए गए क्रम को भी गिनें।","ਦਿੱਤਾ ਕ੍ਰਮ ਵੀ ਗਿਣੋ।"),math([...terms,1].join(" + ")+" = "+value));
    wrong=[value-1,value+1,count(word)-value+1, count(word),value+2];
  } else {
    const first=id===79 ? [...word].find(c=>word.indexOf(c)===word.lastIndexOf(c)) : id===80 ? repeats(word)[0][0] : "";
    const rest=first?word.replace(first,""):word;
    stem=first?t(`How many distinct arrangements of all the letters of ${word} begin with ${first}?`,`${word} के सभी अक्षरों के कितने अलग-अलग क्रम ${first} से शुरू होते हैं?`,`${word} ਦੇ ਸਾਰੇ ਅੱਖਰਾਂ ਦੇ ਕਿੰਨੇ ਵੱਖਰੇ ਕ੍ਰਮ ${first} ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ?`)
      :t(`In how many distinct ways can all the letters of ${word} be arranged?`,`${word} के सभी अक्षर कितने अलग-अलग तरीकों से व्यवस्थित किए जा सकते हैं?`,`${word} ਦੇ ਸਾਰੇ ਅੱਖਰ ਕਿੰਨੇ ਵੱਖਰੇ ਤਰੀਕਿਆਂ ਨਾਲ ਲਿਖੇ ਜਾ ਸਕਦੇ ਹਨ?`);
    if (first) lines.push(t(`Fix ${first} at the start. The remaining letters are ${rest.split("").join(", ")}.`,`${first} को पहले रखें। बचे अक्षर हैं ${rest.split("").join(", ")}।`,`${first} ਪਹਿਲਾਂ ਰੱਖੋ। ਬਾਕੀ ਅੱਖਰ ਹਨ ${rest.split("").join(", ")}।`));
    const groups=repeats(rest);
    if (groups.length) {
      lines.push(t("Swapping identical letters gives the same arrangement. Divide by the factorial of each repeat count.","एक जैसे अक्षरों को आपस में बदलने से क्रम नहीं बदलता। इसलिए हर दोहराए गए अक्षर की संख्या के फैक्टोरियल से भाग दें।","ਇੱਕੋ ਜਿਹੇ ਅੱਖਰਾਂ ਨੂੰ ਆਪਸ ਵਿੱਚ ਬਦਲਣ ਨਾਲ ਕ੍ਰਮ ਨਹੀਂ ਬਦਲਦਾ। ਇਸ ਲਈ ਹਰ ਦੁਹਰਾਏ ਅੱਖਰ ਦੀ ਗਿਣਤੀ ਦੇ ਫੈਕਟੋਰੀਅਲ ਨਾਲ ਭਾਗ ਦਿਓ।"),groups.map(([c,n])=>c+" × "+n).join(", "));
    } else lines.push(t("All remaining letters are different.","सभी बचे अक्षर अलग हैं।","ਬਾਕੀ ਸਾਰੇ ਅੱਖਰ ਵੱਖਰੇ ਹਨ।"));
    value=count(rest);
    lines.push(math(expression(rest)+" = "+value));
    wrong=[fact(rest.length),count(word),value*(groups[0]?.[1]??2),value/rest.length,value/2,value*2,value*3];
  }
  const candidates=[...new Set(wrong)].filter(x=>Number.isInteger(x)&&x>0&&x!==value).slice(0,3);
  if (candidates.length!==3) throw Error("Missing word distractor: "+word);
  candidates.splice(correctIndex,0,value);
  return {stem,text:stem,options:candidates.map(String),answer:String(value),answerText:String(value),explanation:lines.join("\n\n")};
}
