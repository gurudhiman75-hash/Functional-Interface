import {QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as standard} from "./standard-lifecycle";
import type {QuestionStudioGeneratedQuestion, QuestionStudioGenerationRequest, QuestionStudioGenerationResult, QuestionStudioPackageDefinition} from "./engine-types";

type Lang = "en" | "hi" | "pa";
type Band = "Easy" | "Medium" | "Hard";
type Triple = [number, number, number];
const packageId = "PNC-004";
const {questionBankAcceptanceMode: _mode, questionBankAcceptanceAuthority: _authority, ...lifecycle} = standard;
const patterns: [string, Band][] = [
  ["linesWithCollinearGroup", "Medium"], ["fourPointsNoCollinearTriple", "Hard"],
  ["attemptOrSkip", "Medium"], ["chooseQuestionsAndAlternatives", "Medium"],
  ["exactDigitInCode", "Easy"], ["exactZeroInNumber", "Medium"],
  ["boundedTotal", "Hard"], ["minimumTotal", "Hard"],
  ["distinctTokenSums", "Medium"], ["clubMembership", "Easy"],
];
const cp = (id:number) => "PNC-CP-0" + (14 + Math.floor((id-303)/2));
const ql = (id:number) => "PNC-QL-" + id;
const range = (a:number,b:number) => Array.from({length:b-a+1},(_,i)=>a+i);
const choose = (n:number,k:number) => {
  if(k<0 || k>n)return 0;
  let v=1;
  for(let i=1;i<=k;i++)v=v*(n-i+1)/i;
  return v;
};
const C=(n:number,k:number)=>"\\binom{"+n+"}{"+k+"}";
const M=(expr:string)=>"\\("+expr+"\\)";
const X=" \\times ";
function hash(key:string) {
  let h=2166136261;
  for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);
  h=Math.imul(h^(h>>>16),0x7feb352d);
  return (h^(h>>>15))>>>0;
}

// Exhaustible pools make a filtered 50-question review reproducible without retry loops.
function pool(id:number):Triple[] {
  const rows:Triple[]=[];
  const put=(a:number,b:number,c=0)=>rows.push([a,b,c]);
  switch(id){
    case 303: case 304:
      for(const n of range(8,17))for(const k of range(id===304?4:3,n-3))put(n,k);
      break;
    case 305:
      for(const a of range(1,11))for(const b of range(2,10))if(3**a*4**b<=5000000)put(a,b);
      break;
    case 306:
      for(const n of range(6,14))for(const r of range(2,n-2))put(n,r);
      break;
    case 307: case 308:
      for(const length of range(3,6))for(const m of range(3,8))
        for(const r of range(1,Math.min(length-1,3)))put(length,m,r);
      break;
    case 309: case 310:
      for(const cap of [5,8,10,12,15,20,25])for(const d of range(2,Math.min(14,cap-1)))put(cap,d);
      break;
    case 311:
      for(const a of range(2,8))for(const b of range(a+1,a+6)){
        put(a,b); put(a,b,a+b); put(a,b,a+b+1);
      }
      break;
    case 312:
      for(const a of range(10,18))for(const b of range(7,10)){
        put(a,b,-1); put(a,b,2); put(a,b,4);
      }
      break;
  }
  return rows;
}
const specs=patterns.map(([mode,band],i)=>({id:303+i,mode,band,states:pool(303+i)}));

export function pncPracticePackage():QuestionStudioPackageDefinition {
  return {engineId:"quant-v4", packageId, topic:"Arithmetic", subtopic:"Permutation & Combination",
    label:"Permutation & Combination — additional practice", enabled:true,
    cpIds:[...new Set(specs.map(s=>cp(s.id)))], supportedLanguages:["en","hi","pa"],
    supportedDifficulties:["Easy","Medium","Hard"],difficultyFilterSupported:true,
    runtimeMode:"PNC-PRACTICE-REVIEW",...lifecycle,lifecycleStage:"REVIEW_ONLY",
    metadata:{qlCount:specs.length,firstQuestionLanguageId:ql(303),chapterAuditClosed:false}
  } as QuestionStudioPackageDefinition;
}

function solve(id:number,[a,b,c]:Triple,lang:Lang) {
  const t=(en:string,hi:string,pa:string)=>lang==="en"?en:lang==="hi"?hi:pa;
  const unknown=t("Cannot be determined","निर्धारित नहीं किया जा सकता","ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ");
  let stem:string, value:number|string, wrong:(number|string)[];
  const steps:string[]=[];
  switch(id){
    case 303: case 304: {
      const given=t(`Of ${a} points in a plane, ${b} lie on one straight line. No other three points are collinear.`,
        `एक समतल में ${a} बिंदुओं में से ${b} एक ही सीधी रेखा पर हैं। इनके अलावा कोई भी तीन बिंदु एक सीधी रेखा पर नहीं हैं।`,
        `ਇੱਕ ਸਮਤਲ ਵਿੱਚ ${a} ਬਿੰਦੂਆਂ ਵਿੱਚੋਂ ${b} ਇੱਕੋ ਸਿੱਧੀ ਰੇਖਾ ਉੱਤੇ ਹਨ। ਇਨ੍ਹਾਂ ਤੋਂ ਬਿਨਾਂ ਹੋਰ ਕੋਈ ਤਿੰਨ ਬਿੰਦੂ ਇੱਕ ਸਿੱਧੀ ਰੇਖਾ ਉੱਤੇ ਨਹੀਂ ਹਨ।`);
      if(id===303){
        stem=given+" "+t("How many distinct straight lines pass through at least two of the points?",
          "कम-से-कम दो बिंदुओं से गुज़रने वाली कितनी अलग-अलग सीधी रेखाएँ हैं?",
          "ਘੱਟੋ-ਘੱਟ ਦੋ ਬਿੰਦੂਆਂ ਵਿੱਚੋਂ ਲੰਘਣ ਵਾਲੀਆਂ ਕਿੰਨੀਆਂ ਵੱਖਰੀਆਂ ਸਿੱਧੀਆਂ ਰੇਖਾਵਾਂ ਹਨ?");
        const all=choose(a,2),same=choose(b,2);
        value=all-same+1;
        steps.push(t("Each pair determines a line. All pairs on the given line count as just one line.",
          "हर जोड़े से एक रेखा बनती है। दी गई रेखा पर बने सभी जोड़ों की जगह केवल एक रेखा गिनें।",
          "ਹਰ ਜੋੜੇ ਤੋਂ ਇੱਕ ਰੇਖਾ ਬਣਦੀ ਹੈ। ਦਿੱਤੀ ਰੇਖਾ ਉੱਤੇ ਬਣੇ ਸਾਰੇ ਜੋੜਿਆਂ ਦੀ ਥਾਂ ਸਿਰਫ਼ ਇੱਕ ਰੇਖਾ ਗਿਣੋ।"),
          M(C(a,2)+" - "+C(b,2)+" + 1 = "+all+" - "+same+" + 1 = "+value));
        wrong=[all,all-same,all-b+1,all-b,all-same+2];
      }else{
        stem=given+" "+t("How many sets of four points can serve as the vertices of a quadrilateral?",
          "चार बिंदुओं के कितने समूह किसी चतुर्भुज के चार शीर्ष हो सकते हैं?",
          "ਚਾਰ ਬਿੰਦੂਆਂ ਦੇ ਕਿੰਨੇ ਸਮੂਹ ਕਿਸੇ ਚਤੁਰਭੁਜ ਦੇ ਚਾਰ ਸਿਖਰ ਹੋ ਸਕਦੇ ਹਨ?");
        const all=choose(a,4),three=choose(b,3)*(a-b),four=choose(b,4);
        value=all-three-four;
        steps.push(t("Start with all sets of four. Exclude sets with exactly three points on the line and those with all four on it.",
          "पहले चार बिंदुओं के सभी समूह गिनें। फिर वे समूह घटाएँ जिनके ठीक तीन या चारों बिंदु दी गई रेखा पर हैं।",
          "ਪਹਿਲਾਂ ਚਾਰ ਬਿੰਦੂਆਂ ਦੇ ਸਾਰੇ ਸਮੂਹ ਗਿਣੋ। ਫਿਰ ਉਹ ਸਮੂਹ ਘਟਾਓ ਜਿਨ੍ਹਾਂ ਦੇ ਠੀਕ ਤਿੰਨ ਜਾਂ ਚਾਰੇ ਬਿੰਦੂ ਦਿੱਤੀ ਰੇਖਾ ਉੱਤੇ ਹਨ।"),
          M(C(a,4)+" - "+C(b,3)+X+(a-b)+" - "+C(b,4)),
          M(all+" - "+three+" - "+four+" = "+value));
        wrong=[all,all-three,all-four,all-choose(b,3),all-three-4*four,all-choose(b,2)];
      }
      break;
    }
    case 305: {
      stem=t(`A paper has ${a} ${a===1?"question with two alternatives":"questions with two alternatives each"} and ${b} questions with three alternatives each. A candidate may skip a question or attempt one of its alternatives. In how many ways can at least one question be attempted?`,
        `एक प्रश्नपत्र में ${a} ${a===1?"प्रश्न के दो":"प्रश्नों के दो-दो"} और ${b} प्रश्नों के तीन-तीन विकल्प हैं। परीक्षार्थी हर प्रश्न छोड़ सकता है या उसका एक विकल्प हल कर सकता है। कम-से-कम एक प्रश्न हल करने के कितने तरीके हैं?`,
        `ਪ੍ਰਸ਼ਨ ਪੱਤਰ ਵਿੱਚ ${a} ${a===1?"ਪ੍ਰਸ਼ਨ ਦੇ ਦੋ":"ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਦੋ-ਦੋ"} ਤੇ ${b} ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਤਿੰਨ-ਤਿੰਨ ਵਿਕਲਪ ਹਨ। ਪ੍ਰੀਖਿਆਰਥੀ ਹਰ ਪ੍ਰਸ਼ਨ ਛੱਡ ਸਕਦਾ ਹੈ ਜਾਂ ਉਸ ਦਾ ਇੱਕ ਵਿਕਲਪ ਹੱਲ ਕਰ ਸਕਦਾ ਹੈ। ਘੱਟੋ-ਘੱਟ ਇੱਕ ਪ੍ਰਸ਼ਨ ਹੱਲ ਕਰਨ ਦੇ ਕਿੰਨੇ ਤਰੀਕੇ ਹਨ?`);
      const all=3**a*4**b;
      value=all-1;
      steps.push(t("Skipping gives one extra choice per question. There are 3 choices for each question of the first kind and 4 for each of the second. Remove the one way to skip them all.",
        "प्रश्न छोड़ना भी एक विकल्प है। इसलिए पहली तरह के हर प्रश्न के लिए 3 और दूसरी तरह के लिए 4 विकल्प हैं। सभी प्रश्न छोड़ने का एक तरीका घटाएँ।",
        "ਪ੍ਰਸ਼ਨ ਛੱਡਣਾ ਵੀ ਇੱਕ ਚੋਣ ਹੈ। ਇਸ ਲਈ ਪਹਿਲੀ ਕਿਸਮ ਦੇ ਹਰ ਪ੍ਰਸ਼ਨ ਲਈ 3 ਤੇ ਦੂਜੀ ਕਿਸਮ ਦੇ ਹਰ ਪ੍ਰਸ਼ਨ ਲਈ 4 ਚੋਣਾਂ ਹਨ। ਸਾਰੇ ਪ੍ਰਸ਼ਨ ਛੱਡਣ ਦਾ ਇੱਕ ਤਰੀਕਾ ਘਟਾਓ।"),
        M("3^{"+a+"}"+X+"4^{"+b+"} - 1 = "+all+" - 1 = "+value));
      wrong=[all,all+1,2**a*3**b,3**a+4**b-1,(3**a-1)*(4**b-1)];
      break;
    }
    case 306: {
      stem=t(`A candidate must attempt exactly ${b} of ${a} questions. Each question has two alternatives, of which only one may be attempted. How many different choices of questions and alternatives are possible?`,
        `एक परीक्षार्थी को ${a} प्रश्नों में से ठीक ${b} हल करने हैं। हर चुने हुए प्रश्न के दो विकल्पों में से एक हल करना है। प्रश्न और उनके विकल्प कितने तरीकों से चुन सकते हैं?`,
        `ਪ੍ਰੀਖਿਆਰਥੀ ਨੇ ${a} ਪ੍ਰਸ਼ਨਾਂ ਵਿੱਚੋਂ ਠੀਕ ${b} ਹੱਲ ਕਰਨੇ ਹਨ। ਹਰ ਚੁਣੇ ਪ੍ਰਸ਼ਨ ਦੇ ਦੋ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੱਲ ਕਰਨਾ ਹੈ। ਪ੍ਰਸ਼ਨ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਵਿਕਲਪ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਚੁਣ ਸਕਦੇ ਹੋ?`);
      const groups=choose(a,b);
      value=groups*2**b;
      steps.push(t("Choose the questions first. Each selected question then gives two choices.",
        "पहले प्रश्न चुनें। फिर हर चुने हुए प्रश्न के लिए दो विकल्प हैं।",
        "ਪਹਿਲਾਂ ਪ੍ਰਸ਼ਨ ਚੁਣੋ। ਫਿਰ ਹਰ ਚੁਣੇ ਪ੍ਰਸ਼ਨ ਲਈ ਦੋ ਚੋਣਾਂ ਹਨ।"),
        M(C(a,b)+X+"2^{"+b+"} = "+groups+X+2**b+" = "+value));
      wrong=[groups,groups*2,groups*2**(b-1),groups*2**(b+1)];
      break;
    }
    case 307: case 308: {
      const code=id===307;
      stem=code?t(`A lock accepts ${a}-digit codes made from the digits 1 to ${b}. Digits may repeat. How many codes contain the digit 1 exactly ${c} ${c===1?"time":"times"}?`,
        `एक ताले का कोड ${a} अंकों का है। इसमें 1 से ${b} तक के अंक दोहराए जा सकते हैं। कितने कोड में अंक 1 ठीक ${c} बार आता है?`,
        `ਇੱਕ ਤਾਲੇ ਦਾ ਕੋਡ ${a} ਅੰਕਾਂ ਦਾ ਹੈ। ਇਸ ਵਿੱਚ 1 ਤੋਂ ${b} ਤੱਕ ਦੇ ਅੰਕ ਦੁਹਰਾਏ ਜਾ ਸਕਦੇ ਹਨ। ਕਿੰਨੇ ਕੋਡਾਂ ਵਿੱਚ ਅੰਕ 1 ਠੀਕ ${c} ਵਾਰ ਆਉਂਦਾ ਹੈ?`)
        :t(`Using the digits 0 to ${b} with repetition allowed, how many ${a}-digit numbers contain exactly ${c} ${c===1?"zero":"zeros"}?`,
          `0 से ${b} तक के अंकों को दोहराने की अनुमति है। ${a} अंकों की कितनी संख्याओं में शून्य ठीक ${c} बार आएगा?`,
          `0 ਤੋਂ ${b} ਤੱਕ ਦੇ ਅੰਕ ਦੁਹਰਾਏ ਜਾ ਸਕਦੇ ਹਨ। ${a} ਅੰਕਾਂ ਦੀਆਂ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਸਿਫ਼ਰ ਠੀਕ ${c} ਵਾਰ ਆਵੇਗਾ?`);
      const slots=code?a:a-1, other=code?b-1:b;
      value=choose(slots,c)*other**(a-c);
      steps.push(code?t(`Choose ${c} positions for 1. Each remaining position has ${other} choices because another 1 would exceed the required count.`,
        `अंक 1 के लिए ${c} स्थान चुनें। अब 1 दोबारा नहीं रख सकते, इसलिए हर बचे स्थान पर ${other} विकल्प हैं।`,
        `ਅੰਕ 1 ਲਈ ${c} ਥਾਵਾਂ ਚੁਣੋ। ਹੁਣ 1 ਮੁੜ ਨਹੀਂ ਰੱਖ ਸਕਦੇ, ਇਸ ਲਈ ਹਰ ਬਚੀ ਥਾਂ ਲਈ ${other} ਚੋਣਾਂ ਹਨ।`)
        :t(`The first digit cannot be zero. Choose ${c} of the last ${slots} positions for zeros. Fill every other position with any of the ${b} nonzero digits.`,
          `पहला अंक शून्य नहीं हो सकता। अंतिम ${slots} स्थानों में से ${c} पर शून्य रखें। बाकी हर स्थान के लिए शून्य के अलावा ${b} अंक हैं।`,
          `ਪਹਿਲਾ ਅੰਕ ਸਿਫ਼ਰ ਨਹੀਂ ਹੋ ਸਕਦਾ। ਆਖ਼ਰੀ ${slots} ਥਾਵਾਂ ਵਿੱਚੋਂ ${c} ਉੱਤੇ ਸਿਫ਼ਰ ਰੱਖੋ। ਬਾਕੀ ਹਰ ਥਾਂ ਲਈ ਸਿਫ਼ਰ ਤੋਂ ਬਿਨਾਂ ${b} ਅੰਕ ਹਨ।`),
        M(C(slots,c)+X+other+"^{"+(a-c)+"} = "+choose(slots,c)+X+other**(a-c)+" = "+value));
      wrong=[choose(code?a-1:a,c)*other**(a-c),other**(a-c),choose(slots,c)*(other+1)**(a-c),choose(slots,c)*other**(a-c-1),choose(slots,c)*(other-1)**(a-c),choose(slots,c+1)*other**(a-c-1),choose(slots,c)*other**(a-c+1)];
      break;
    }
    case 309: case 310: {
      const exact=id===309, target=exact?a+b:3*a-b;
      stem=exact?t(`Each of three papers carries ${a} marks. Scores are whole numbers from 0 to ${a}. How many ordered triples of scores total exactly ${target}?`,
        `तीन प्रश्नपत्रों में से हर एक ${a} अंक का है। हर प्रश्नपत्र में 0 से ${a} तक पूर्णांक अंक मिलते हैं। कुल ठीक ${target} अंक कितने तरीकों से मिल सकते हैं? अलग-अलग प्रश्नपत्रों के अंक अलग गिनें।`,
        `ਤਿੰਨਾਂ ਪ੍ਰਸ਼ਨ ਪੱਤਰਾਂ ਵਿੱਚੋਂ ਹਰੇਕ ${a} ਅੰਕਾਂ ਦਾ ਹੈ। ਹਰੇਕ ਵਿੱਚ 0 ਤੋਂ ${a} ਤੱਕ ਪੂਰੇ ਅੰਕ ਮਿਲਦੇ ਹਨ। ਕੁੱਲ ਠੀਕ ${target} ਅੰਕ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਮਿਲ ਸਕਦੇ ਹਨ? ਹਰ ਪੇਪਰ ਦੇ ਅੰਕ ਵੱਖਰੇ ਗਿਣੋ।`)
        :t(`A test has three sections worth ${a} marks each. Each section score is an integer from 0 to ${a}. How many ordered triples of section scores give at least ${target} marks in total?`,
          `एक परीक्षा के तीन खंड हैं। हर खंड ${a} अंक का है और उसमें 0 से ${a} तक पूर्णांक अंक मिलते हैं। तीनों खंडों के अंक अलग-अलग गिनने पर कुल कम-से-कम ${target} अंक कितने तरीकों से मिल सकते हैं?`,
          `ਇੱਕ ਪ੍ਰੀਖਿਆ ਦੇ ਤਿੰਨ ਭਾਗ ਹਨ। ਹਰ ਭਾਗ ${a} ਅੰਕਾਂ ਦਾ ਹੈ ਤੇ ਇਸ ਵਿੱਚ 0 ਤੋਂ ${a} ਤੱਕ ਪੂਰੇ ਅੰਕ ਮਿਲਦੇ ਹਨ। ਤਿੰਨਾਂ ਭਾਗਾਂ ਦੇ ਅੰਕ ਵੱਖਰੇ ਗਿਣਦਿਆਂ ਕੁੱਲ ਘੱਟੋ-ਘੱਟ ${target} ਅੰਕ ਕਿੰਨੇ ਤਰੀਕਿਆਂ ਨਾਲ ਮਿਲ ਸਕਦੇ ਹਨ?`);
      if(exact){
        const all=choose(target+2,2),over=choose(b+1,2);
        value=all-3*over;
        steps.push(t(`Represent ${target} marks by dots. Two dividers split them into three scores, so choose the divider positions out of ${target+2}.`,
          `${target} अंकों के लिए उतने ही बिंदु बनाएँ। दो रेखाएँ इन्हें तीन हिस्सों में बाँटती हैं। इसलिए ${target+2} स्थानों में से दो रेखाओं के स्थान चुनें।`,
          `${target} ਅੰਕਾਂ ਲਈ ਓਨੇ ਹੀ ਬਿੰਦੂ ਬਣਾਓ। ਦੋ ਲਕੀਰਾਂ ਇਨ੍ਹਾਂ ਨੂੰ ਤਿੰਨ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਦੀਆਂ ਹਨ। ਇਸ ਲਈ ${target+2} ਥਾਵਾਂ ਵਿੱਚੋਂ ਦੋ ਲਕੀਰਾਂ ਦੀਆਂ ਥਾਵਾਂ ਚੁਣੋ।`),
          M(C(target+2,2)+" = "+all),
          t(`A paper exceeds the maximum at ${a+1} marks. Set those aside. The remaining ${b-1} marks can be split among all three papers.`,
            `किसी एक प्रश्नपत्र में ${a+1} अंक मान लें। अब बचे ${b-1} अंक तीनों प्रश्नपत्रों में बाँट सकते हैं। ये सभी तरीके अमान्य हैं।`,
            `ਕਿਸੇ ਇੱਕ ਪੇਪਰ ਵਿੱਚ ${a+1} ਅੰਕ ਮੰਨ ਲਓ। ਹੁਣ ਬਾਕੀ ${b-1} ਅੰਕ ਤਿੰਨਾਂ ਪੇਪਰਾਂ ਵਿੱਚ ਵੰਡ ਸਕਦੇ ਹੋ। ਇਹ ਸਾਰੇ ਤਰੀਕੇ ਗ਼ਲਤ ਹਨ।`),
          M(C(b+1,2)+" = "+over),
          t("Any one paper could exceed the maximum. The total is too small for two to exceed it, so subtract these cases for each paper.",
            "कुल अंक इतने नहीं हैं कि दो प्रश्नपत्रों में एक साथ तय अंक से अधिक मिलें। इसलिए हर प्रश्नपत्र के लिए ये तरीके एक बार घटाएँ।",
            "ਕੁੱਲ ਅੰਕ ਇੰਨੇ ਨਹੀਂ ਕਿ ਦੋ ਪੇਪਰਾਂ ਵਿੱਚ ਇੱਕੋ ਵੇਲੇ ਤੈਅ ਅੰਕਾਂ ਤੋਂ ਵੱਧ ਮਿਲਣ। ਇਸ ਲਈ ਹਰ ਪੇਪਰ ਲਈ ਇਹ ਤਰੀਕੇ ਇੱਕ ਵਾਰ ਘਟਾਓ।"),
          M(all+" - 3"+X+over+" = "+value));
        wrong=[all,all-3*choose(b+2,2),all-over,all-2*over,all-3*choose(b,2)];
      }else{
        value=choose(b+3,3);
        steps.push(t("Count the marks lost from a perfect score.","पहले देखें कि पूरे अंकों में से अधिक-से-अधिक कितने अंक कट सकते हैं।","ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਪੂਰੇ ਅੰਕਾਂ ਵਿੱਚੋਂ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਅੰਕ ਕੱਟੇ ਜਾ ਸਕਦੇ ਹਨ।"),
          M("3"+X+a+" - "+target+" = "+b),
          t(`Split ${b} marks among the three losses and one unused share. This counts every loss up to ${b} once. Choose three dividers among ${b+3} positions.`,
            `${b} अंकों को चार हिस्सों में बाँटें। पहले तीन हिस्से खंडों में कटे अंक हैं और चौथा बचा हिस्सा है। इससे ${b} तक की हर कटौती एक बार गिनी जाती है। ${b+3} स्थानों में तीन विभाजक चुनें।`,
            `${b} ਅੰਕ ਚਾਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡੋ। ਪਹਿਲੇ ਤਿੰਨ ਹਿੱਸੇ ਭਾਗਾਂ ਵਿੱਚ ਕੱਟੇ ਅੰਕ ਹਨ ਤੇ ਚੌਥਾ ਬਚਿਆ ਹਿੱਸਾ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ ${b} ਤੱਕ ਦੀ ਹਰ ਕਟੌਤੀ ਇੱਕ ਵਾਰ ਗਿਣੀ ਜਾਂਦੀ ਹੈ। ${b+3} ਥਾਵਾਂ ਵਿੱਚੋਂ ਤਿੰਨ ਨਿਸ਼ਾਨਾਂ ਦੀਆਂ ਥਾਵਾਂ ਚੁਣੋ।`),
          M(C(b+3,3)+" = "+value));
        wrong=[choose(b+2,2),choose(b+2,3),(b+1)**3,choose(b+4,3)];
      }
      break;
    }
    case 311: {
      const data=c?t(`Three tokens are worth ${a}, ${b} and ${c} points.`,`तीन टोकनों के मान ${a}, ${b} और ${c} अंक हैं।`,`ਤਿੰਨ ਟੋਕਨਾਂ ਦੇ ਮੁੱਲ ${a}, ${b} ਤੇ ${c} ਅੰਕ ਹਨ।`)
        :t(`Two tokens are worth ${a} and ${b} points. A third is worth more than ${b} points.`,`दो टोकनों के मान ${a} और ${b} अंक हैं। तीसरे का मान ${b} अंकों से अधिक है।`,`ਦੋ ਟੋਕਨਾਂ ਦੇ ਮੁੱਲ ${a} ਤੇ ${b} ਅੰਕ ਹਨ। ਤੀਜੇ ਦਾ ਮੁੱਲ ${b} ਅੰਕਾਂ ਤੋਂ ਵੱਧ ਹੈ।`);
      stem=data+" "+t("How many different totals can be obtained by choosing one or more tokens, using each at most once?",
        "एक या अधिक टोकन चुनने पर कितने अलग-अलग योग मिल सकते हैं? हर टोकन अधिक-से-अधिक एक बार ले सकते हैं।",
        "ਇੱਕ ਜਾਂ ਵੱਧ ਟੋਕਨ ਚੁਣ ਕੇ ਕਿੰਨੇ ਵੱਖਰੇ ਜੋੜ ਮਿਲ ਸਕਦੇ ਹਨ? ਹਰ ਟੋਕਨ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਵਾਰ ਲੈ ਸਕਦੇ ਹੋ।");
      value=c===0?unknown:c===a+b?6:7;
      const totals=(v:number)=>M([...new Set([a,b,v,a+b,a+v,b+v,a+b+v])].sort((x,y)=>x-y).join(",\\;"));
      if(c){
        steps.push(t("List the totals for single tokens, pairs and all three. Count each total only once.",
          "एक टोकन, दो टोकन और तीनों टोकनों के योग लिखें। हर अलग योग एक बार गिनें।",
          "ਇੱਕ ਟੋਕਨ, ਦੋ ਟੋਕਨਾਂ ਤੇ ਤਿੰਨਾਂ ਟੋਕਨਾਂ ਦੇ ਜੋੜ ਲਿਖੋ। ਹਰ ਵੱਖਰਾ ਜੋੜ ਇੱਕ ਵਾਰ ਗਿਣੋ।"),
          totals(c),t(`There are ${value} different totals.`,`कुल ${value} अलग योग हैं।`,`ਕੁੱਲ ${value} ਵੱਖਰੇ ਜੋੜ ਹਨ।`));
      }else{
        steps.push(t(`If the third token is worth ${a+b}, it matches the sum of the first two. There are 6 totals.`,
          `तीसरे का मान ${a+b} हो तो वह पहले दोनों के योग के बराबर है। तब 6 अलग योग हैं।`,
          `ਜੇ ਤੀਜੇ ਦਾ ਮੁੱਲ ${a+b} ਹੋਵੇ ਤਾਂ ਇਹ ਪਹਿਲੇ ਦੋਵਾਂ ਦੇ ਜੋੜ ਬਰਾਬਰ ਹੈ। ਫਿਰ 6 ਵੱਖਰੇ ਜੋੜ ਹਨ।`),
          totals(a+b),t(`If it is worth ${a+b+1}, there are 7 totals. Both values are possible, so the count is not fixed.`,
          `मान ${a+b+1} हो तो 7 अलग योग हैं। दोनों मान संभव हैं, इसलिए गिनती तय नहीं है।`,
          `ਜੇ ਮੁੱਲ ${a+b+1} ਹੋਵੇ ਤਾਂ 7 ਵੱਖਰੇ ਜੋੜ ਹਨ। ਦੋਵੇਂ ਮੁੱਲ ਸੰਭਵ ਹਨ, ਇਸ ਲਈ ਗਿਣਤੀ ਤੈਅ ਨਹੀਂ ਹੈ।`),totals(a+b+1));
      }
      wrong=[unknown,6,7,8];
      break;
    }
    case 312: {
      const info=c<0?"":t(` Exactly ${c} students belong to both clubs.`,` ठीक ${c} विद्यार्थी दोनों क्लबों में हैं।`,` ਠੀਕ ${c} ਵਿਦਿਆਰਥੀ ਦੋਵਾਂ ਕਲੱਬਾਂ ਵਿੱਚ ਹਨ।`);
      stem=t(`The chess club has ${a} students and the music club has ${b} students. A student may join both.`,
        `शतरंज क्लब में ${a} और संगीत क्लब में ${b} विद्यार्थी हैं। एक विद्यार्थी दोनों क्लबों में हो सकता है।`,
        `ਸ਼ਤਰੰਜ ਕਲੱਬ ਵਿੱਚ ${a} ਤੇ ਸੰਗੀਤ ਕਲੱਬ ਵਿੱਚ ${b} ਵਿਦਿਆਰਥੀ ਹਨ। ਇੱਕ ਵਿਦਿਆਰਥੀ ਦੋਵਾਂ ਕਲੱਬਾਂ ਵਿੱਚ ਹੋ ਸਕਦਾ ਹੈ।`)+info+" "+
        t("How many different pairs of students can be chosen from the combined membership?",
          "दोनों क्लबों की संयुक्त सूची से दो विद्यार्थियों के कितने अलग जोड़े चुने जा सकते हैं?",
          "ਦੋਵਾਂ ਕਲੱਬਾਂ ਦੀ ਸਾਂਝੀ ਸੂਚੀ ਵਿੱਚੋਂ ਦੋ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਕਿੰਨੇ ਵੱਖਰੇ ਜੋੜੇ ਚੁਣ ਸਕਦੇ ਹੋ?");
      if(c<0){
        value=unknown;
        steps.push(t("Compare two possible lists. The clubs might have no members in common, or they might share one student.",
          "दोनों क्लबों में कोई भी विद्यार्थी साझा न हो, या एक विद्यार्थी दोनों में हो सकता है। दोनों स्थितियों की गिनती देखें।",
          "ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਕੋਈ ਵੀ ਵਿਦਿਆਰਥੀ ਦੋਵਾਂ ਕਲੱਬਾਂ ਵਿੱਚ ਨਾ ਹੋਵੇ ਜਾਂ ਇੱਕ ਵਿਦਿਆਰਥੀ ਦੋਵਾਂ ਵਿੱਚ ਹੋਵੇ। ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਵੇਖੋ।"),
          M(C(a+b,2)+" = "+choose(a+b,2)+",\\quad "+C(a+b-1,2)+" = "+choose(a+b-1,2)),
          t("The counts differ. We need the number of common members.","दोनों गिनतियाँ अलग हैं। दोनों क्लबों में शामिल विद्यार्थियों की संख्या जानना ज़रूरी है।","ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਵੱਖਰੀਆਂ ਹਨ। ਦੋਵਾਂ ਕਲੱਬਾਂ ਵਿੱਚ ਸਾਂਝੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ ਚਾਹੀਦੀ ਹੈ।"));
      }else{
        value=choose(a+b-c,2);
        steps.push(t("Count each common member once, then choose a pair. The order of the two names does not matter.",
          "दोनों सूचियों में आने वाले नाम एक ही बार गिनें। फिर दो विद्यार्थी चुनें। जोड़ी में नामों का क्रम बदलने से नई जोड़ी नहीं बनती।",
          "ਦੋਵਾਂ ਸੂਚੀਆਂ ਵਿੱਚ ਆਉਂਦੇ ਨਾਂ ਇੱਕੋ ਵਾਰ ਗਿਣੋ। ਫਿਰ ਦੋ ਵਿਦਿਆਰਥੀ ਚੁਣੋ। ਨਾਂ ਅੱਗੇ-ਪਿੱਛੇ ਕਰਨ ਨਾਲ ਜੋੜੀ ਨਹੀਂ ਬਦਲਦੀ।"),
          M(a+" + "+b+" - "+c+" = "+(a+b-c)),M(C(a+b-c,2)+" = "+value));
      }
      wrong=[unknown,choose(a+b,2),a*b,choose(a+b-1,2),choose(a,2)+choose(b,2)];
      break;
    }
    default: throw Error("Unknown PNC practice template");
  }
  return {stem,steps,value,wrong};
}

export function generatePncPractice(request:QuestionStudioGenerationRequest):QuestionStudioGenerationResult|null {
  if(String(request.packageId??request.patternId??"").toUpperCase()!==packageId)return null;
  const language=(request.language??"en") as Lang, count=request.count??1, seed=String(request.seed??packageId);
  const band=String(request.difficulty??"mixed").toLowerCase().replace("moderate","medium");
  if(!["en","hi","pa"].includes(language)||!Number.isInteger(count)||count<1||count>50)throw Error("Invalid PNC practice request");
  const pool=specs.filter(s=>(!request.canonicalProblemId||cp(s.id)===request.canonicalProblemId)
      &&(!request.questionLanguageId||ql(s.id)===request.questionLanguageId)
      &&(band==="mixed"||s.band.toLowerCase()===band))
    .sort((x,y)=>hash(seed+":"+x.id)-hash(seed+":"+y.id)||x.id-y.id);
  if(!pool.length)throw Error("No PNC practice question matches these filters");
  const questions:QuestionStudioGeneratedQuestion[]=[];
  for(let j=0;j<count;j++){
    const {id,states,band:difficulty,mode}=pool[j%pool.length];
    const offset=Math.floor(j/pool.length);
    if(offset>=states.length)throw Error("PNC practice pool exhausted");
    const index=(hash(seed+"/state/"+id)+offset)%states.length;
    const params=states[index];
    const {stem,steps,value,wrong}=solve(id,params,language);
    const key=seed+"/"+id+"/"+index;
    const answer=String(value);
    const decoys=[...new Set(wrong.map(String))].filter(x=>x!==answer&&x!=="0"&&!x.startsWith("-"));
    if(decoys.length<3)throw Error("Insufficient PNC practice options "+id+" "+index);
    // Shuffle by index so localized answer text never affects the key.
    const options=decoys.map((x,i)=>({x,order:id===312 && i===0 && typeof value==="number"?-1:hash(key+"/option/"+i)})).sort((a,b)=>a.order-b.order).slice(0,3).map(r=>r.x);
    const shift=hash(key+"/rotate")%3;
    options.push(...options.splice(0,shift));
    const correctIndex=hash(key+"/answer")%4;
    options.splice(correctIndex,0,answer);
    questions.push({
      questionId:packageId+":"+ql(id)+":"+index+":"+hash(key)+":"+language,
      stem,text:stem,options,correctIndex,correct:correctIndex,answer,answerText:answer,
      explanation:steps.join("\n\n"),difficulty,difficultyLabel:difficulty,language,
      packageId,patternId:packageId,canonicalProblemId:cp(id),qlId:ql(id),questionLanguageId:ql(id),solveMode:mode,
      section:"Quant",topic:"Arithmetic",subtopic:"Permutation & Combination",generationBackend:"quant-v4",
      ...lifecycle,lifecycleStage:"REVIEW_ONLY",reviewOnly:true,questionStudioRegistrationStatus:"REGISTERED_REVIEW_ONLY",
      routeMounted:true,productionSelectorVisible:true,persistenceAllowed:false,publicReleaseAuthorized:false,
      metadata:{chapterAuditClosed:false,practiceState:index,parameters:[...params]},
    });
  }
  return {questions,generationContext:{engineId:"quant-v4",generationDomain:"quant-v4",packageId,seed,
    ...lifecycle,lifecycleStage:"REVIEW_ONLY",reviewOnly:true,publicReleaseAuthorized:false}};
}
