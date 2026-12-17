import type { Rap003Parameters } from "./types";

type Words = [string, string, string];
const nouns: Record<string, Words> = {
  notes: ["notes", "नोट", "ਨੋਟ"], coins: ["coins", "सिक्के", "ਸਿੱਕੇ"],
  stamps: ["stamps", "डाक टिकट", "ਡਾਕ ਟਿਕਟਾਂ"], coupons: ["coupons", "कूपन", "ਕੂਪਨ"],
  tickets: ["tickets", "टिकट", "ਟਿਕਟਾਂ"],
};

// A group has the stated number of each item. Keep counts and rupee values separate.
export function moneyReview(p: Rap003Parameters) {
  const v=p.variables, id=Number(p.questionLanguageId.slice(7));
  if (id<1201 || id>1217 || p.canonicalProblemId!=="RAP-CP-018") return;
  const t=(...words: Words)=>words[p.language==="en" ? 0 : p.language==="hi" ? 1 : 2];
  const kind=String(v.itemName), [en,hi,pa]=nouns[kind]!;
  const keys=v.denominationD===undefined ? ["A","B","C"] : ["A","B","C","D"];
  const prices=keys.map(k=>Number(v["denomination"+k]));
  const parts=keys.map(k=>Number(v["ratio"+k] ?? 0));
  const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
  const values=prices.map((price,i)=>price*parts[i]!);
  const money=sum(values), size=sum(parts);
  const priceList=prices.slice(0,-1).map(x=>"₹"+x).join(", ")+t(" and "," और "," ਅਤੇ ")+"₹"+prices.at(-1);
  const ratio=id===1216 ? parts.slice(0,2).join(":")+":x" : parts.join(":");
  const paPlural=kind==="stamps"||kind==="tickets";
  const intro=id===1207 ? t(
    `A cashier sorts ${en} worth ${priceList} into three piles. The numbers in the piles are in the ratio ${ratio}, respectively.`,
    `एक कैशियर ने ${priceList} के ${hi} अलग-अलग रखे। तीनों ढेरों में इनकी संख्या का अनुपात इसी क्रम में ${ratio} है।`,
    `ਇੱਕ ਕੈਸ਼ੀਅਰ ਨੇ ${priceList} ਦੇ ${pa} ਵੱਖ-ਵੱਖ ਰੱਖੇ। ਤਿੰਨਾਂ ਢੇਰੀਆਂ ਵਿੱਚ ਇਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ${ratio} ਹੈ।`)
    : id===1213 ? t(
    `A bank teller counts ${priceList} notes. The numbers of notes are in the ratio ${ratio}, respectively.`,
    `बैंक में ${priceList} के नोटों की संख्या का अनुपात क्रमशः ${ratio} है।`,
    `ਬੈਂਕ ਵਿੱਚ ${priceList} ਦੇ ਨੋਟਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕ੍ਰਮਵਾਰ ${ratio} ਹੈ।`)
    : id===1208 ? t(
    `A cash box holds ₹10, ₹20 and ₹50 notes. Their counts are in the ratio ${ratio}, respectively.`,
    `एक गल्ले में ₹10, ₹20 और ₹50 के नोटों की संख्या का अनुपात क्रमशः ${ratio} है।`,
    `ਇੱਕ ਗੱਲੇ ਵਿੱਚ ₹10, ₹20 ਅਤੇ ₹50 ਦੇ ਨੋਟਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕ੍ਰਮਵਾਰ ${ratio} ਹੈ।`)
    : t(
    `There are ${en} worth ${priceList} each. Their counts are in the ratio ${ratio}, in that order.`,
    `${priceList} के ${kind==="coins"?"सिक्कों":hi+"ों"} की संख्याओं का अनुपात इसी क्रम में ${ratio} है।`,
    `${priceList} ਦੇ ${paPlural?pa:kind==="coins"?"ਸਿੱਕਿਆਂ":pa+"ਾਂ"} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ${ratio} ਹੈ।`);
  const lines:string[]=[];
  const step=(why:string,calc:string)=>lines.push(`${why}\n\n$$\\Rightarrow ${calc}$$`);
  const done=(ask:string)=>({stem:intro+" "+ask,lines});
  const unit=Number(v.commonUnit);
  const groups=t(`Each part represents ${unit} ${en}.`,`हर हिस्से में ${unit} ${hi} हैं।`,`ਹਰੇਕ ਹਿੱਸੇ ਵਿੱਚ ${unit} ${pa} ਹਨ।`);
  if (id===1216) {
    const known=values[0]!+values[1]!, per=Number(v.totalValue)/unit, last=prices[2]!;
    step(t("One group contains the numbers of coupons shown in the ratio. Divide the total value by the number of groups.",
      "एक समूह में अनुपात के अनुसार कूपन रखें। एक समूह का मूल्य निकालने के लिए कुल रकम को समूहों की संख्या से भाग दें।",
      "ਇੱਕ ਸਮੂਹ ਵਿੱਚ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਕੂਪਨ ਰੱਖੋ। ਇੱਕ ਸਮੂਹ ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਕੁੱਲ ਰਕਮ ਨੂੰ ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।"),
      `${v.totalValue}\\div ${unit}=${per}`);
    step(t("Subtract the value of the first two types of coupons.","पहले दो प्रकार के कूपनों का मूल्य घटाएँ।","ਪਹਿਲੀਆਂ ਦੋ ਕਿਸਮਾਂ ਦੇ ਕੂਪਨਾਂ ਦਾ ਮੁੱਲ ਘਟਾਓ।"),
      `${per}-(${parts[0]}\\times ${prices[0]}+${parts[1]}\\times ${prices[1]})=${per-known}`);
    step(t(`Divide the remaining amount by ₹${last} to find how many such coupons are in one group.`,
      `एक समूह में ₹${last} के कूपनों की संख्या निकालने के लिए बची रकम को ${last} से भाग दें।`,
      `ਇੱਕ ਸਮੂਹ ਵਿੱਚ ₹${last} ਦੇ ਕੂਪਨਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢਣ ਲਈ ਬਚੀ ਰਕਮ ਨੂੰ ${last} ਨਾਲ ਭਾਗ ਦਿਓ।`),
      `x=${per-known}\\div ${last}=${(per-known)/last}`);
    return done(groups+" "+t(`All the coupons together are worth ₹${v.totalValue}. Find x.`,
      `सभी कूपनों का कुल मूल्य ₹${v.totalValue} है। x का मान निकालें।`,`ਸਾਰੇ ਕੂਪਨਾਂ ਦਾ ਕੁੱਲ ਮੁੱਲ ₹${v.totalValue} ਹੈ। x ਦਾ ਮੁੱਲ ਕੱਢੋ।`));
  }
  const target=Number(v.targetDenomination);
  const countQuestion=t(`How many ₹${target} ${en} are there?`,`₹${target} के कितने ${hi} हैं?`,`₹${target} ਦੇ ${paPlural?"ਕਿੰਨੀਆਂ":"ਕਿੰਨੇ"} ${pa} ਹਨ?`);
  function countStep(scale:number){
    const part=parts[prices.indexOf(target)]!;
    step(t(`The ratio assigns ${part} ${en} worth ₹${target} each to one group. Multiply by the number of groups.`,
      `₹${target} के ${hi} के लिए ${part} हिस्से हैं। इसे हर हिस्से की संख्या से गुणा करें।`,
      `₹${target} ਦੇ ${pa} ਲਈ ${part} ਹਿੱਸੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਹਿੱਸੇ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
      `${part}\\times ${scale}=${part*scale}`);
  }
  if (p.taskKind==="denominationTargetCount") {
    const n=parts[prices.indexOf(target)]!;
    step(t(`The number ${n} in the ratio tells us how many parts represent the ₹${target} ${en}. Each part contains ${unit} ${en}.`,
      `अनुपात में ₹${target} के लिए ${n} हिस्से हैं। हर हिस्से में ${unit} ${hi} हैं।`,
      `ਅਨੁਪਾਤ ਵਿੱਚ ₹${target} ਲਈ ${n} ਹਿੱਸੇ ਹਨ। ਹਰੇਕ ਹਿੱਸੇ ਵਿੱਚ ${unit} ${pa} ਹਨ।`),
      `${n}\\times ${unit}=${n*unit}`);
    return done(groups+" "+countQuestion);
  }
  const products=parts.map((part,i)=>`${part}\\times ${prices[i]}`);
  if (id===1212) {
    step(t("Multiply each coin count by its face value. Compare the amounts in the same order.",
      "हर प्रकार के सिक्कों की संख्या को एक सिक्के के मूल्य से गुणा करें। रकमों का अनुपात उसी क्रम में लिखें।",
      "ਹਰ ਕਿਸਮ ਦੇ ਸਿੱਕਿਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਸਿੱਕੇ ਦੇ ਮੁੱਲ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।"),
      `(${products.join("):(")})=${values.join(":")}`);
    const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
    const d=values.reduce(gcd);
    if(d>1)step(t(`Divide all three amounts by ${d}.`,`तीनों रकमों को ${d} से भाग दें।`,`ਤਿੰਨੇ ਰਕਮਾਂ ਨੂੰ ${d} ਨਾਲ ਭਾਗ ਦਿਓ।`),
      `${values.join(":")}=${values.map(x=>x/d).join(":")}`);
    return done(t("What is the ratio of the total amounts contributed by the three types of coins?",
      "तीनों प्रकार के सिक्कों से बनी रकमों का अनुपात क्या है?","ਤਿੰਨਾਂ ਕਿਸਮਾਂ ਦੇ ਸਿੱਕਿਆਂ ਤੋਂ ਬਣੀਆਂ ਰਕਮਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?"));
  }
  const total=Number(v.totalValue);
  const scale=v.totalValue!==undefined ? total/money : id===1211 ? Number(v.totalCount)/size : unit;
  const fromValue=t(`Their total value is ₹${total}.`,`इनका कुल मूल्य ₹${total} है।`,`ਇਨ੍ਹਾਂ ਦਾ ਕੁੱਲ ਮੁੱਲ ₹${total} ਹੈ।`);
  const askValue=t("What is their total value?","इनका कुल मूल्य कितना है?","ਇਨ੍ਹਾਂ ਦਾ ਕੁੱਲ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?");
  step(t(`Take one group of ${en} in the given ratio. Multiply each count by the value of one item and add the amounts to find the value of one group.`,
    "दिए गए अनुपात के अनुसार एक समूह बनाएँ। हर प्रकार की संख्या को उसके मूल्य से गुणा करें और रकमों को जोड़ें।",
    "ਦਿੱਤੇ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਇੱਕ ਸਮੂਹ ਬਣਾਓ। ਹਰ ਕਿਸਮ ਦੀ ਗਿਣਤੀ ਨੂੰ ਉਸ ਦੇ ਮੁੱਲ ਨਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਰਕਮਾਂ ਜੋੜੋ।"),
    `${products.join("+")}=${money}`);
  if ([1210,1211,1214,1215].includes(id)) {
    step(t(`Add the counts to find the number of ${en} in one group.`,"एक समूह की कुल संख्या जानने के लिए सभी हिस्से जोड़ें।",
      "ਇੱਕ ਸਮੂਹ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਪਤਾ ਕਰਨ ਲਈ ਸਾਰੇ ਹਿੱਸੇ ਜੋੜੋ।"),`${parts.join("+")}=${size}`);
  }
  if (id===1214) {
    step(t("Divide the value of one group by the number of tickets in it.","एक समूह की रकम को उसमें टिकटों की संख्या से भाग दें।",
      "ਇੱਕ ਸਮੂਹ ਦੀ ਰਕਮ ਨੂੰ ਉਸ ਵਿਚਲੀਆਂ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।"),`${money}\\div ${size}=${money/size}`);
    return done(t("What is the average price of a ticket?","एक टिकट का औसत मूल्य कितना है?","ਇੱਕ ਟਿਕਟ ਦਾ ਔਸਤ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?"));
  }
  if (v.totalValue!==undefined) {
    step(t(`Each group is worth ₹${money}. Divide the total amount by ${money} to find how many groups there are.`,
      `एक समूह का मूल्य ₹${money} है। समूहों की संख्या निकालने के लिए कुल रकम को ${money} से भाग दें।`,
      `ਇੱਕ ਸਮੂਹ ਦਾ ਮੁੱਲ ₹${money} ਹੈ। ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢਣ ਲਈ ਕੁੱਲ ਰਕਮ ਨੂੰ ${money} ਨਾਲ ਭਾਗ ਦਿਓ।`),
      `${total}\\div ${money}=${scale}`);
    if (v.targetDenomination!==undefined) {
      countStep(scale);
      return done(fromValue+" "+countQuestion);
    }
    step(t(`Each group contains ${size} ${en}. Multiply by the number of groups.`,
      `एक समूह में ${size} ${hi} हैं। इसे समूहों की संख्या से गुणा करें।`,`ਇੱਕ ਸਮੂਹ ਵਿੱਚ ${size} ${pa} ਹਨ। ਇਸ ਨੂੰ ਸਮੂਹਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
      `${size}\\times ${scale}=${size*scale}`);
    return done(fromValue+" "+t(`How many ${en} are there in all?`,`कुल कितने ${hi} हैं?`,`ਕੁੱਲ ${paPlural?"ਕਿੰਨੀਆਂ":"ਕਿੰਨੇ"} ${pa} ਹਨ?`));
  }
  if (id===1211) step(t("Divide the total number of notes by the number in one group.","नोटों की कुल संख्या को एक समूह के नोटों की संख्या से भाग दें।",
    "ਨੋਟਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਸਮੂਹ ਦੇ ਨੋਟਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਭਾਗ ਦਿਓ।"),`${v.totalCount}\\div ${size}=${scale}`);
  const before=scale*money;
  step(t(`There are ${scale} groups. Multiply the value of one group by ${scale}.`,
    `कुल ${scale} समूह हैं। एक समूह की रकम को ${scale} से गुणा करें।`,`ਕੁੱਲ ${scale} ਸਮੂਹ ਹਨ। ਇੱਕ ਸਮੂਹ ਦੀ ਰਕਮ ਨੂੰ ${scale} ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
    `${money}\\times ${scale}=${before}`);
  if (v.swapCount!==undefined) {
    const from=Number(v.fromDenomination), to=Number(v.toDenomination), n=Number(v.swapCount);
    step(t("Each exchange changes the value by the difference in prices. Apply this change to all the exchanges.",
      "हर बार नए और पुराने मूल्य का अंतर जोड़ें। सभी बदलावों का कुल असर निकालें।",
      "ਹਰ ਵਾਰ ਨਵੇਂ ਅਤੇ ਪੁਰਾਣੇ ਮੁੱਲ ਦਾ ਫ਼ਰਕ ਜੋੜੋ। ਸਾਰੇ ਬਦਲਾਵਾਂ ਦਾ ਕੁੱਲ ਅਸਰ ਕੱਢੋ।"),
      `${before}+${n}\\times(${to}-${from})=${before+n*(to-from)}`);
    return done(groups+" "+t(`If ${n} of the ₹${from} ${en} are replaced by the same number of ₹${to} ${en}, what is the new total value?`,
      `₹${from} के ${n} ${hi} की जगह ₹${to} के उतने ही ${hi} रखे गए। अब कुल मूल्य कितना है?`,
      `₹${from} ਦੇ ${n} ${pa} ਦੀ ਥਾਂ ₹${to} ਦੇ ਓਨੇ ਹੀ ${pa} ਰੱਖੇ ਗਏ। ਹੁਣ ਕੁੱਲ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?`));
  }
  if(id===1211)return done(t(`There are ${v.totalCount} notes in all.`,`कुल ${v.totalCount} नोट हैं।`,`ਕੁੱਲ ${v.totalCount} ਨੋਟ ਹਨ।`)+" "+askValue);
  return done(groups+" "+(id===1217?t("How much money was collected from ticket sales?","टिकटों की बिक्री से कितनी रकम मिली?","ਟਿਕਟਾਂ ਵੇਚ ਕੇ ਕਿੰਨੀ ਰਕਮ ਮਿਲੀ?"):askValue));
}
