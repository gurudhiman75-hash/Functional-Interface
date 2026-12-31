import type { QuestionDraft } from "../../../../core/assemble-question";
import { NUMBER_WORDS, ORDINALS, DESI_MONTHS, SEASONS } from "./CP015-authorities";

type Row = Omit<QuestionDraft,"seed"|"familyId"|"subtype"|"difficulty">;
const word = (n:number)=>NUMBER_WORDS[n]!;
const month = (i:number)=>DESI_MONTHS[(i+12)%12]!.name;
const digits = (n:number)=>String(n).replace(/\d/g,d=>"੦੧੨੩੪੫੬੭੮੯"[Number(d)]!);
const pair = (a:string,b:string)=>a+" / "+b;
function row(stem:string,correctAnswer:string,distractors:readonly string[],explanation:string,...authorityIds:string[]):Row {
  return {stem,correctAnswer,distractors,explanation,authorityIds};
}

// No disputed spelling is a distractor.
const proofs = [
  [11,"ਗਿਆਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [12,"ਬਾਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [13,"ਤੇਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [14,"ਚੌਦਾ","ਅੰਤ ਵਿੱਚ ‘ਦਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [15,"ਪੰਦਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [16,"ਸੋਲਾ","ਅੰਤ ਵਿੱਚ ‘ਲਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [17,"ਸਤਾਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [18,"ਅਠਾਰਾ","ਅੰਤ ਵਿੱਚ ‘ਰਾਂ’ ਉੱਤੇ ਬਿੰਦੀ ਹੈ"],
  [20,"ਵਿਹ","‘ਵ’ ਨਾਲ ਬਿਹਾਰੀ ਹੈ"],
  [22,"ਬਾਇ","ਅੰਤ ਵਿੱਚ ‘ਈ’ ਆਉਂਦੀ ਹੈ"],
  [30,"ਤਿਹ","‘ਤ’ ਨਾਲ ਬਿਹਾਰੀ ਹੈ"],
  [40,"ਚਾਲਿ","‘ਲ’ ਨਾਲ ਬਿਹਾਰੀ ਹੈ"],
] as const;

export const proofreading = proofs.map(([n,bad,rule],i)=>{
  const [m,other,why]=proofs[(i+5)%proofs.length]!;
  const a=word(n), b=word(m);
  return row(`${n} ਅਤੇ ${m} ਦੋਵਾਂ ਦੀ ਸ਼ੁੱਧ ਲਿਖਤ ਕਿਹੜੇ ਜੋੜੇ ਵਿੱਚ ਹੈ?`,pair(a,b),
    [pair(bad,b),pair(a,other),pair(bad,other)],
    `${n} ਲਈ ‘${a}’ ਲਿਖਦੇ ਹਾਂ ਕਿਉਂਕਿ ${rule}। ${m} ਲਈ ‘${b}’ ਵਿੱਚ ${why}।`,
    "CP015-NUM-"+n,"CP015-NUM-"+m);
});

// Keep the original 48 ordinals stable for saved Studio history.
// Contrast digit order without treating a spelling variant as an error.
const reverseDigits=(n:number)=>10*(n%10)+Math.floor(n/10);
const contrasts=Array.from({length:90},(_,i)=>i+10).filter(n=>n!==reverseDigits(n));
for(let i=0;i<80;i+=2){
  const n=contrasts[i]!,m=contrasts[i+1]!;
  const a=word(n),b=word(m),x=word(reverseDigits(n)),y=word(reverseDigits(m));
  proofreading.push(row(
    `${n} ਅਤੇ ${m} ਨੂੰ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਾਂਗੇ?`,
    pair(a,b),[pair(x,b),pair(a,y),pair(x,y)],
    `${n} ਨੂੰ ‘${a}’ ਅਤੇ ${m} ਨੂੰ ‘${b}’ ਪੜ੍ਹਦੇ ਹਾਂ। ਅੰਕਾਂ ਦੀ ਥਾਂ ਬਦਲਣ ਨਾਲ ‘${x}’ (${reverseDigits(n)}) ਅਤੇ ‘${y}’ (${reverseDigits(m)}) ਬਣ ਜਾਂਦੇ ਹਨ।`,
    "CP015-NUM-"+n,"CP015-NUM-"+m));
}

const original = new Set(Array.from({length:48},(_,i)=>
  (1+(i+6)%9)*100+11+(i*17+75)%88));
const universe = Array.from({length:900},(_,i)=>100+i);
const hundreds = (n:number)=>word(Math.floor(n/100))+" ਸੌ"+(n%100?" "+word(n%100):"");
export const numeralReading = [...original,...universe.filter(n=>!original.has(n))].map(n=>{
  const h=Math.floor(n/100), tail=n%100;
  const other=h===9?8:h+1, near=tail>88?tail-10:tail+10;
  const detail=tail===0?"ਦਹਾਈਆਂ ਤੇ ਇਕਾਈਆਂ ਦੋਵੇਂ ਸਿਫ਼ਰ ਹਨ।":
    tail<10?`ਦਹਾਈਆਂ ਦੀ ਥਾਂ ਸਿਫ਼ਰ ਹੈ ਤੇ ਇਕਾਈਆਂ ਦੀ ਥਾਂ ‘${digits(tail)}’ ਹੈ।`:
    `ਆਖ਼ਰੀ ਦੋ ਅੰਕਾਂ ‘${digits(tail)}’ ਨੂੰ ‘${word(tail)}’ ਪੜ੍ਹਦੇ ਹਾਂ।`;
  const value=digits(n);
  const prompts=[
    `ਗੁਰਮੁਖੀ ਅੰਕਾਂ ਵਿੱਚ ਲਿਖੀ ਸੰਖਿਆ ‘${value}’ ਦਾ ਸਹੀ ਸ਼ਬਦ-ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
    `ਰਸੀਦ ਉੱਤੇ ${value} ਰੁਪਏ ਲਿਖੇ ਹਨ। ਰਕਮ ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖਣ ਲਈ ‘ਰੁਪਏ’ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਲਿਖੋਗੇ?`,
    `“ਪੁਸਤਕਾਲੇ ਵਿੱਚ ${value} ਨਵੀਆਂ ਕਿਤਾਬਾਂ ਆਈਆਂ।” ਅੰਕਾਂ ਦੀ ਥਾਂ ਕਿਹੜੇ ਸ਼ਬਦ ਲਿਖੋਗੇ?`,
    `ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਕ੍ਰਮ ਅੰਕ ${value} ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਵੇਂ ਪੜ੍ਹੋਗੇ?`,
  ];
  return row(prompts[original.has(n)?0:n%4]!,hundreds(n),
    [hundreds(h*100+near),hundreds(other*100+tail),hundreds(other*100+near)],
    `‘${digits(h)}’ ਸੈਂਕੜਿਆਂ ਦੀ ਥਾਂ ਉੱਤੇ ਹੈ। ${detail} ਪੂਰੀ ਸੰਖਿਆ ‘${hundreds(n)}’ ਹੈ।`,
    "CP015-NUM-"+h,"CP015-NUM-"+tail,...(original.has(n)?[]:["CP015-NUM-100"]));
});

const hour = (h:number)=>(h+11)%12+1;
const time = (h:number,m:number)=>h+":"+m;
function spoken(h:number,m:number){
  if(m===45 && h===12) return "ਪੌਣਾ ਇੱਕ";
  if(m===45) return "ਪੌਣੇ "+word(hour(h+1));
  if(m===15) return "ਸਵਾ "+word(h);
  return h===1?"ਡੇਢ":h===2?"ਢਾਈ":"ਸਾਢੇ "+word(h);
}
function clock(i:number,reverse:boolean){
  const h=1+Math.floor(i/3), m=15*(1+i%3), next=hour(h+1);
  const show=reverse?time:spoken;
  const why=m===45?`${word(next)} ਵੱਜਣ ਵਿੱਚ ਪੰਦਰਾਂ ਮਿੰਟ ਬਾਕੀ ਹਨ`:
    `${word(h)} ਵਜੇ ਤੋਂ ${m===15?"ਪੰਦਰਾਂ":"ਤੀਹ"} ਮਿੰਟ ਲੰਘ ਚੁੱਕੇ ਹਨ`;
  return row(reverse?`“ਬੱਸ ${spoken(h,m)} ਵਜੇ ਚੱਲੇਗੀ।”\nਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਕਿਹੜਾ ਸਮਾਂ ਵੇਖੋਗੇ?`:
    `ਘੜੀ ਉੱਤੇ ${time(h,m)} ਵੱਜੇ ਹਨ। ਪੰਜਾਬੀ ਵਿੱਚ ਇਹ ਸਮਾਂ ਕਿਵੇਂ ਦੱਸੋਗੇ?`,
    show(h,m),[...([15,30,45].filter(v=>v!==m).map(v=>show(h,v))),show(m===45?hour(h-1):next,m)],
    `${why}। ਇਸ ਲਈ ${time(h,m)} ਨੂੰ ‘${spoken(h,m)} ਵਜੇ’ ਕਹਿੰਦੇ ਹਾਂ।`,"CP015-CLOCK-"+time(h,m));
}
export const timeToWords=Array.from({length:36},(_,i)=>clock(i,false));
export const wordsToTime=Array.from({length:36},(_,i)=>clock(i,true));

// Afternoon and evening departures use a 24-hour timetable.
for (let h=13;h<=20;h++) for (const m of [15,45]) {
  const display=time(h,m);
  const reading=spoken(h-12,m);
  const period=h<16?"ਦੁਪਹਿਰ":h<20?"ਸ਼ਾਮ":"ਰਾਤ";
  const label=period+" ਦੇ "+reading;
  const other=m===15?45:15;
  const id="CP015-CLOCK-"+display;
  const why=`ਚੌਵੀ ਘੰਟਿਆਂ ਵਾਲੀ ਘੜੀ ਦੇ ${h} ਘੰਟਿਆਂ ਵਿੱਚੋਂ ਬਾਰਾਂ ਘਟਾ ਕੇ ${word(h-12)} ਮਿਲਦਾ ਹੈ।`;
  timeToWords.push(row(`ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਗੱਡੀ ਦੇ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ ${display} ਹੈ। ਇਹ ਸਮਾਂ ਬੋਲਚਾਲ ਵਿੱਚ ਕਿਵੇਂ ਦੱਸੋਗੇ?`,
    label,[period+" ਦੇ "+spoken(h-12,other),"ਸਵੇਰ ਦੇ "+reading,"ਸਵੇਰ ਦੇ "+spoken(h-12,other)],
    why+" "+(m===15?"ਪੰਦਰਾਂ ਮਿੰਟ ਲੰਘ ਜਾਣ ਨੂੰ ‘ਸਵਾ’ ਕਹਿੰਦੇ ਹਾਂ।":"ਅਗਲਾ ਘੰਟਾ ਪੂਰਾ ਹੋਣ ਵਿੱਚ ਪੰਦਰਾਂ ਮਿੰਟ ਰਹਿੰਦੇ ਹਨ।")+" ਸਹੀ ਸਮਾਂ "+label+" ਵਜੇ ਹੈ।",id));
  wordsToTime.push(row(`“ਬੱਸ ${period} ${reading} ਵਜੇ ਚੱਲੇਗੀ।”\nਚੌਵੀ ਘੰਟਿਆਂ ਵਾਲੀ ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਕਿਹੜਾ ਸਮਾਂ ਵੇਖੋਗੇ?`,
    display,[time(h,other),time(h-12,m).padStart(5,"0"),time(h-12,other).padStart(5,"0")],
    `‘${reading}’ ਦਾ ਅਰਥ ਹੈ ${time(h-12,m)}। ਇਹ ਦੁਪਹਿਰ ਤੋਂ ਬਾਅਦ ਦਾ ਸਮਾਂ ਹੈ। ਘੰਟਿਆਂ ਵਿੱਚ ਬਾਰਾਂ ਜੋੜ ਕੇ ${display} ਬਣਦਾ ਹੈ।`,id));
}
export const ordinalUse=ORDINALS.map((masc,i)=>{
  const fem=masc.replace(/ਾਂ$/u,"ੀਂ").replace(/ਾ$/u,"ੀ"), alt=ORDINALS[(i+1)%12]!, altFem=alt.replace(/ਾਂ$/u,"ੀਂ").replace(/ਾ$/u,"ੀ");
  return row(`“ਸੂਚੀ ਵਿੱਚ ਰਵੀ ਦਾ ਨਾਂ ___ ਹੈ। ਜਮਾਤ ਵਿੱਚ ਸਿਮਰਨ ਦੀ ਥਾਂ ___ ਹੈ।”\nਦੋਵਾਂ ਦਾ ਸਥਾਨ ਨੰਬਰ ${i+1} ਹੈ। ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਸਹੀ ਰੂਪ ਚੁਣੋ।`,
    pair(masc,fem),[pair(fem,masc),pair(masc,masc),pair(alt,altFem)],
    `‘ਨਾਂ’ ਪੁਲਿੰਗ ਹੈ, ਇਸ ਲਈ ‘${masc}’ ਵਰਤਾਂਗੇ। ‘ਥਾਂ’ ਇਸਤਰੀ ਲਿੰਗ ਹੈ, ਇਸ ਲਈ ਉਸੇ ਕ੍ਰਮ ਲਈ ‘${fem}’ ਆਵੇਗਾ।`,
    "CP015-ORD-"+(i+1));
});

type Example = readonly [string,string,string];
const groups:Example[]=[
  ["ਦੋ ਟੀਮਾਂ ਖੇਡੀਆਂ। ___ ਟੀਮਾਂ ਨੂੰ ਇਨਾਮ ਮਿਲੇ।","ਦੋਵੇਂ","ਦੋ ਟੀਮਾਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਨੂੰ ਇਨਾਮ ਮਿਲਿਆ"],
  ["ਤਿੰਨ ਜੱਜ ਸਨ। ___ ਜੱਜਾਂ ਨੇ ਇੱਕੋ ਫ਼ੈਸਲਾ ਦਿੱਤਾ।","ਤਿੰਨੇ","ਸਾਰੇ ਤਿੰਨ ਜੱਜ ਸਹਿਮਤ ਸਨ"],
  ["ਚਾਰ ਖਿਡਾਰੀ ਚੁਣੇ ਗਏ। ___ ਖਿਡਾਰੀ ਪਿੰਡ ਦੇ ਸਨ।","ਚਾਰੇ","ਚੁਣੇ ਗਏ ਸਾਰੇ ਚਾਰ ਖਿਡਾਰੀ ਪਿੰਡ ਦੇ ਸਨ"],
  ["ਪੰਜ ਭੈਣਾਂ ਹਨ। ___ ਭੈਣਾਂ ਅਧਿਆਪਕਾਵਾਂ ਹਨ।","ਪੰਜੇ","ਸਾਰੀਆਂ ਪੰਜ ਭੈਣਾਂ ਬਾਰੇ ਗੱਲ ਹੋ ਰਹੀ ਹੈ"],
  ["ਕਮਰੇ ਦੇ ਦੋ ਬੂਹੇ ਹਨ। ___ ਬੂਹੇ ਬੰਦ ਹਨ।","ਦੋਵੇਂ","ਕੋਈ ਵੀ ਬੂਹਾ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ"],
  ["ਤਿੰਨ ਕਿਤਾਬਾਂ ਲਈਆਂ। ___ ਕਿਤਾਬਾਂ ਪੜ੍ਹ ਲਈਆਂ।","ਤਿੰਨੇ","ਸਾਰੀਆਂ ਤਿੰਨ ਕਿਤਾਬਾਂ ਪੜ੍ਹੀਆਂ ਗਈਆਂ"],
  ["ਮੇਜ਼ ਦੀਆਂ ਚਾਰ ਲੱਤਾਂ ਹਨ। ___ ਲੱਤਾਂ ਲੱਕੜ ਦੀਆਂ ਹਨ।","ਚਾਰੇ","ਹਰ ਲੱਤ ਲੱਕੜ ਦੀ ਹੈ"],
  ["ਟੀਮ ਨੇ ਪੰਜ ਮੈਚ ਖੇਡੇ। ___ ਮੈਚ ਜਿੱਤ ਲਏ।","ਪੰਜੇ","ਖੇਡੇ ਗਏ ਸਾਰੇ ਪੰਜ ਮੈਚ ਜਿੱਤੇ ਗਏ"],
  ["ਮੈਂ ਦੋ ਸਹੇਲੀਆਂ ਨੂੰ ਸੱਦਿਆ। ___ ਸਮੇਂ ਸਿਰ ਆ ਗਈਆਂ।","ਦੋਵੇਂ","ਸੱਦੀਆਂ ਗਈਆਂ ਦੋਹਾਂ ਸਹੇਲੀਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਪਿੱਛੇ ਨਹੀਂ ਰਹੀ"],
  ["ਬਾਗ਼ ਵਿੱਚ ਤਿੰਨ ਬੂਟੇ ਲਾਏ। ___ ਬੂਟੇ ਹਰੇ ਹੋ ਗਏ।","ਤਿੰਨੇ","ਲਾਏ ਗਏ ਤਿੰਨ ਬੂਟਿਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਨਹੀਂ ਸੁੱਕਿਆ"],
  ["ਚਾਰ ਬੱਸਾਂ ਅੱਡੇ ਉੱਤੇ ਖੜ੍ਹੀਆਂ ਸਨ। ___ ਬੱਸਾਂ ਭਰ ਗਈਆਂ।","ਚਾਰੇ","ਚਾਰਾਂ ਬੱਸਾਂ ਵਿੱਚ ਹੀ ਸਵਾਰੀਆਂ ਭਰ ਗਈਆਂ"],
  ["ਦਾਦੀ ਨੇ ਪੰਜ ਕਹਾਣੀਆਂ ਸੁਣਾਈਆਂ। ਮੈਨੂੰ ___ ਯਾਦ ਹਨ।","ਪੰਜੇ","ਪੰਜਾਂ ਵਿੱਚੋਂ ਇੱਕ ਵੀ ਕਹਾਣੀ ਨਹੀਂ ਭੁੱਲੀ"],
];
export const collective=groups.map(([s,a,why],i)=>row(`“${s}”\nਪੂਰੇ ਸਮੂਹ ਦਾ ਭਾਵ ਦੇਣ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।`,a,
  ["ਦੋਵੇਂ","ਤਿੰਨੇ","ਚਾਰੇ","ਪੰਜੇ"].filter(x=>x!==a),`${why}। ਇਸ ਲਈ ‘${a}’ ਢੁੱਕਦਾ ਹੈ।`,"CP015-GROUP-"+(i+1)));

const multipleRows = [
  ["ਲਾਭ","ਆਮਦਨ"],["ਭਾਰ","ਲੰਬਾਈ"],["ਖ਼ਰਚਾ","ਕਮਾਈ"],["ਕਿਰਾਇਆ","ਫ਼ੀਸ"],
] as const;
const multiples=["ਦੁੱਗਣਾ","ਤਿੱਗਣਾ","ਚੌਗੁਣਾ"];
export const multiplesInUse=multipleRows.flatMap(([masc,fem],j)=>multiples.map((a,k)=>{
  const b=a.slice(0,-1)+"ੀ", c=multiples[(k+1)%3]!;
  return row(`“${masc} ___ ਹੋ ਗਿਆ ਤੇ ${fem} ___ ਹੋ ਗਈ।”\nਦੋਵੇਂ ਪਹਿਲਾਂ ਦੇ ਮੁਕਾਬਲੇ ${word(k+2)} ਗੁਣਾ ਹੋਏ ਹਨ। ਕਿਹੜੇ ਰੂਪ ਢੁੱਕਦੇ ਹਨ?`,
    pair(a,b),[pair(b,a),pair(a,a),pair(c,c.slice(0,-1)+"ੀ")],
    `${word(k+2)} ਗੁਣਾ ਹੋਣ ਲਈ ਪੁਲਿੰਗ ‘${masc}’ ਨਾਲ ‘${a}’ ਅਤੇ ਇਸਤਰੀ ਲਿੰਗ ‘${fem}’ ਨਾਲ ‘${b}’ ਵਰਤਦੇ ਹਾਂ।`,
    "CP015-MULT-"+j+"-"+k);
}));
const approximations:Example[]=[
  ["ਮੇਲੇ ਵਿੱਚ ਸੈਂਕੜੇ ਲੋਕ ਆਏ।","ਸੈਂਕੜੇ","ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਸੈਂਕੜਿਆਂ ਵਿੱਚ ਸੀ"],
  ["ਹਜ਼ਾਰਾਂ ਲੋਕਾਂ ਨੇ ਅਰਜ਼ੀਆਂ ਦਿੱਤੀਆਂ।","ਹਜ਼ਾਰਾਂ","ਅਰਜ਼ੀ ਦੇਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਹਜ਼ਾਰਾਂ ਵਿੱਚ ਸੀ"],
  ["ਬੱਸ ਵਿੱਚ ਦਸ ਕੁ ਸਵਾਰੀਆਂ ਸਨ।","ਦਸ ਕੁ","‘ਕੁ’ ਕਰਕੇ ਗਿਣਤੀ ਦਸ ਦੇ ਨੇੜੇ ਹੈ"],
  ["ਖੇਤ ਵਿੱਚ ਵੀਹ ਕੁ ਰੁੱਖ ਹਨ।","ਵੀਹ ਕੁ","ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ ਵੀਹ ਦੇ ਨੇੜੇ ਹੈ"],
  ["ਦਰਜਨਾਂ ਪੰਛੀ ਉੱਡ ਗਏ।","ਦਰਜਨਾਂ","ਪੰਛੀ ਕਈ ਦਰਜਨ ਸਨ"],
  ["ਅਸੀਂ ਪੰਜ ਕੁ ਮਿੰਟ ਉਡੀਕ ਕੀਤੀ।","ਪੰਜ ਕੁ","ਉਡੀਕ ਲਗਭਗ ਪੰਜ ਮਿੰਟ ਸੀ"],
  ["ਉੱਥੇ ਤੀਹ ਕੁ ਬੱਚੇ ਸਨ।","ਤੀਹ ਕੁ","ਬੱਚਿਆਂ ਦੀ ਗਿਣਤੀ ਤੀਹ ਦੇ ਨੇੜੇ ਸੀ"],
  ["ਬੱਸ ਅੱਠ ਕੁ ਮਿੰਟਾਂ ਵਿੱਚ ਆ ਗਈ।","ਅੱਠ ਕੁ","ਉਡੀਕ ਦਾ ਸਮਾਂ ਤਕਰੀਬਨ ਅੱਠ ਮਿੰਟ ਸੀ"],
  ["ਅਸੀਂ ਪੰਦਰਾਂ ਕੁ ਕਿਲੋਮੀਟਰ ਸਫ਼ਰ ਕੀਤਾ।","ਪੰਦਰਾਂ ਕੁ","ਸਫ਼ਰ ਦੀ ਦੂਰੀ ਪੰਦਰਾਂ ਕਿਲੋਮੀਟਰ ਦੇ ਆਸਪਾਸ ਸੀ"],
  ["ਦੁਕਾਨ ਵਿੱਚ ਪੰਜਾਹ ਕੁ ਕਿਤਾਬਾਂ ਸਨ।","ਪੰਜਾਹ ਕੁ","ਇਹ ਕਿਤਾਬਾਂ ਦੀ ਅੰਦਾਜ਼ਨ ਗਿਣਤੀ ਹੈ"],
];
export const estimates=approximations.map(([sentence,a,why],i)=>{
  const exact=["ਸੌ","ਇੱਕ ਹਜ਼ਾਰ","ਦਸ","ਵੀਹ","ਬਾਰਾਂ","ਪੰਜ","ਤੀਹ","ਅੱਠ","ਪੰਦਰਾਂ","ਪੰਜਾਹ"][i]!;
  const approximate=["ਕਈ ਸੌ","ਕਈ ਹਜ਼ਾਰ","ਲਗਭਗ ਦਸ","ਲਗਭਗ ਵੀਹ","ਕਈ ਦਰਜਨ","ਲਗਭਗ ਪੰਜ","ਲਗਭਗ ਤੀਹ","ਲਗਭਗ ਅੱਠ","ਲਗਭਗ ਪੰਦਰਾਂ","ਲਗਭਗ ਪੰਜਾਹ"][i]!;
  return row(`“${sentence}”\n‘${a}’ ਤੋਂ ਗਿਣਤੀ ਬਾਰੇ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?`,
    approximate,["ਠੀਕ "+exact,"ਵੱਧ ਤੋਂ ਵੱਧ "+exact,"ਲਗਭਗ "+["ਦਸ","ਸੌ","ਸੌ","ਦੋ ਸੌ","ਦੋ","ਪੰਜਾਹ","ਤਿੰਨ","ਅੱਸੀ","ਪੰਜਾਹ","ਪੰਜ"][i]!],
    `${why}। ‘${a}’ ਤੋਂ ਪੱਕੀ ਗਿਣਤੀ ਪਤਾ ਨਹੀਂ ਲੱਗਦੀ।`,"CP015-EST-"+i);
});
const quantities:Example[]=[
  ["ਜੁੱਤੀਆਂ ਦਾ ਇੱਕ ਜੋੜਾ","ਦੋ","ਇੱਕ ਜੋੜੇ ਵਿੱਚ ਦੋ ਜੁੱਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ"],
  ["ਅੱਧਾ ਦਰਜਨ ਕੇਲੇ","ਛੇ","ਇੱਕ ਦਰਜਨ ਦਾ ਅੱਧ ਛੇ ਹੁੰਦਾ ਹੈ"],
  ["ਇੱਕ ਦਰਜਨ ਪੈਨ","ਬਾਰਾਂ","ਦਰਜਨ ਬਾਰਾਂ ਵਸਤਾਂ ਦੇ ਸਮੂਹ ਨੂੰ ਕਹਿੰਦੇ ਹਨ"],
  ["ਇੱਕ ਸੈਂਕੜਾ ਕਾਪੀਆਂ","ਸੌ","ਇੱਕ ਸੈਂਕੜੇ ਵਿੱਚ ਸੌ ਇਕਾਈਆਂ ਹੁੰਦੀਆਂ ਹਨ"],
];
export const units=quantities.map(([s,a,why],i)=>row(i===0?"ਜੁੱਤੀਆਂ ਦੇ ਇੱਕ ਜੋੜੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਜੁੱਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ?":`‘${s}’ ਵਿੱਚ ਵਸਤਾਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`,a,
  quantities.map(q=>q[1]).filter(x=>x!==a),why+"।","CP015-UNIT-"+i));
units.push(
  row("ਦੋ ਦਰਜਨ ਅੰਬਾਂ ਵਿੱਚ ਕਿੰਨੇ ਅੰਬ ਹੁੰਦੇ ਹਨ?","ਚੌਵੀ",["ਬਾਰਾਂ","ਅਠਾਰਾਂ","ਤੀਹ"],"ਇੱਕ ਦਰਜਨ ਵਿੱਚ ਬਾਰਾਂ ਅੰਬ ਹੁੰਦੇ ਹਨ। ਦੋ ਦਰਜਨਾਂ ਵਿੱਚ ਬਾਰਾਂ ਤੇ ਬਾਰਾਂ ਮਿਲਾ ਕੇ ਚੌਵੀ ਅੰਬ ਹੋਏ।","CP015-UNIT-2"),
  row("ਮੀਨਾ ਨੇ ਤਿੰਨ ਜੋੜੇ ਜੁਰਾਬਾਂ ਖ਼ਰੀਦੀਆਂ। ਉਸ ਨੇ ਕੁੱਲ ਕਿੰਨੀਆਂ ਜੁਰਾਬਾਂ ਖ਼ਰੀਦੀਆਂ?","ਛੇ",["ਤਿੰਨ","ਨੌਂ","ਬਾਰਾਂ"],"ਹਰ ਜੋੜੇ ਵਿੱਚ ਦੋ ਜੁਰਾਬਾਂ ਹਨ। ਤਿੰਨ ਜੋੜਿਆਂ ਵਿੱਚ ਕੁੱਲ ਛੇ ਜੁਰਾਬਾਂ ਹਨ।","CP015-UNIT-0"),
  row("ਸੌ ਕਾਪੀਆਂ ਵਿੱਚੋਂ ਅੱਧੀਆਂ ਵੰਡ ਦਿੱਤੀਆਂ ਗਈਆਂ। ਕਿੰਨੀਆਂ ਕਾਪੀਆਂ ਬਚੀਆਂ?","ਪੰਜਾਹ",["ਪੱਚੀ","ਚਾਲੀ","ਪੰਝੱਤਰ"],"ਸੌ ਦੇ ਦੋ ਬਰਾਬਰ ਹਿੱਸੇ ਕਰਨ ਨਾਲ ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਪੰਜਾਹ ਕਾਪੀਆਂ ਆਉਂਦੀਆਂ ਹਨ। ਇੱਕ ਹਿੱਸਾ ਵੰਡਣ ਮਗਰੋਂ ਪੰਜਾਹ ਕਾਪੀਆਂ ਬਚੀਆਂ।","CP015-UNIT-3"),
  row("ਇੱਕ ਟੋਕਰੀ ਵਿੱਚ ਡੇਢ ਦਰਜਨ ਸੰਤਰੇ ਹਨ। ਟੋਕਰੀ ਵਿੱਚ ਕਿੰਨੇ ਸੰਤਰੇ ਹਨ?","ਅਠਾਰਾਂ",["ਛੇ","ਬਾਰਾਂ","ਚੌਵੀ"],"ਡੇਢ ਦਰਜਨ ਭਾਵ ਇੱਕ ਦਰਜਨ ਤੇ ਅੱਧਾ ਦਰਜਨ। ਬਾਰਾਂ ਤੇ ਛੇ ਮਿਲਾ ਕੇ ਅਠਾਰਾਂ ਸੰਤਰੇ ਬਣਦੇ ਹਨ।","CP015-UNIT-1"),
  row("ਚੌਵੀ ਕੇਲਿਆਂ ਦੇ ਕਿੰਨੇ ਦਰਜਨ ਬਣਦੇ ਹਨ?","ਦੋ",["ਤਿੰਨ","ਚਾਰ","ਛੇ"],"ਬਾਰਾਂ ਕੇਲਿਆਂ ਦਾ ਇੱਕ ਦਰਜਨ ਬਣਦਾ ਹੈ। ਚੌਵੀ ਵਿੱਚ ਬਾਰਾਂ ਦੇ ਦੋ ਸਮੂਹ ਹਨ।","CP015-UNIT-2"),
  row("ਦਸ ਜੁਰਾਬਾਂ ਦੇ ਕਿੰਨੇ ਪੂਰੇ ਜੋੜੇ ਬਣਨਗੇ?","ਪੰਜ",["ਦੋ","ਚਾਰ","ਦਸ"],"ਇੱਕ ਜੋੜੇ ਲਈ ਦੋ ਜੁਰਾਬਾਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਦਸ ਜੁਰਾਬਾਂ ਨੂੰ ਦੋ ਦੋ ਕਰਕੇ ਰੱਖੀਏ ਤਾਂ ਪੰਜ ਜੋੜੇ ਬਣਦੇ ਹਨ।","CP015-UNIT-0"),
  row("ਦੋ ਸੈਂਕੜੇ ਅਤੇ ਪੰਜ ਇਕਾਈਆਂ ਮਿਲਾ ਕੇ ਕਿਹੜੀ ਗਿਣਤੀ ਬਣਦੀ ਹੈ?","ਦੋ ਸੌ ਪੰਜ",["ਦੋ ਸੌ ਪੰਜਾਹ","ਪੰਜ ਸੌ ਦੋ","ਪੱਚੀ"],"ਦੋ ਸੈਂਕੜੇ ਭਾਵ ਦੋ ਸੌ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਪੰਜ ਇਕਾਈਆਂ ਜੋੜ ਕੇ ਦੋ ਸੌ ਪੰਜ ਬਣਦੇ ਹਨ।","CP015-UNIT-3"),
  row("ਤਿੰਨ ਦਰਜਨ ਕਾਪੀਆਂ ਵਿੱਚੋਂ ਇੱਕ ਦਰਜਨ ਵੰਡ ਦਿੱਤੀਆਂ। ਕਿੰਨੀਆਂ ਕਾਪੀਆਂ ਬਚੀਆਂ?","ਚੌਵੀ",["ਬਾਰਾਂ","ਅਠਾਰਾਂ","ਛੱਤੀ"],"ਇੱਕ ਦਰਜਨ ਵੰਡਣ ਮਗਰੋਂ ਦੋ ਦਰਜਨ ਬਚੇ। ਦੋ ਦਰਜਨ ਕਾਪੀਆਂ ਦੀ ਗਿਣਤੀ ਚੌਵੀ ਹੈ।","CP015-UNIT-2"),
);
const weekdays=["ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨਿੱਚਰਵਾਰ","ਐਤਵਾਰ"];
export const dayOrder=weekdays.flatMap((day,i)=>[1,-1].map(step=>{
  const at=(n:number)=>weekdays[(i+7+n*step)%7]!;
  return row(`ਅੱਜ ${day} ਹੈ। ${step===1?"ਪਰਸੋਂ ਮੀਟਿੰਗ ਹੋਵੇਗੀ। ਮੀਟਿੰਗ ਕਿਸ ਦਿਨ ਹੋਵੇਗੀ?":"ਪਰਸੋਂ ਛੁੱਟੀ ਸੀ। ਛੁੱਟੀ ਕਿਸ ਦਿਨ ਸੀ?"}`,
    at(2),[at(1),at(-1),at(-2)],`${day} ਤੋਂ ਇੱਕ ਦਿਨ ${step===1?"ਬਾਅਦ":"ਪਹਿਲਾਂ"} ${at(1)} ਅਤੇ ਦੋ ਦਿਨ ${step===1?"ਬਾਅਦ":"ਪਹਿਲਾਂ"} ${at(2)} ਹੈ।`,
    "CP015-DAY-"+i);
}));
for(const [i,day] of weekdays.entries()){
  for(const delta of [3,-3,4,-4,5,-5]){
    const at=(n:number)=>weekdays[(i+7+n)%7]!;
    const n=Math.abs(delta),past=delta<0;
    const distance=word(n)+" ਦਿਨ "+(past?"ਪਹਿਲਾਂ":"ਬਾਅਦ");
    const event=["ਮੁਕਾਬਲਾ","ਸਮਾਗਮ","ਮੇਲਾ"][n-3]!;
    const sequence=Array.from({length:n},(_,j)=>at((j+1)*Math.sign(delta)));
    dayOrder.push(row(`ਅੱਜ ${day} ਹੈ। ਅੱਜ ਤੋਂ ${distance} ${event} ${past?"ਹੋਇਆ ਸੀ":"ਹੋਵੇਗਾ"}। ${event} ਕਿਸ ਦਿਨ ${past?"ਹੋਇਆ ਸੀ":"ਹੋਵੇਗਾ"}?`,
      at(delta),[at(delta-1),at(delta+1),at(0)],
      `${day} ਤੋਂ ${past?"ਪਿੱਛੇ":"ਅੱਗੇ"} ${word(n)} ਦਿਨ ਗਿਣੋ। ਕ੍ਰਮ ਹੈ ${sequence.join(", ")}। ਇਸ ਲਈ ${event} ${at(delta)} ਨੂੰ ${past?"ਹੋਇਆ ਸੀ":"ਹੋਵੇਗਾ"}।`,
      "CP015-DAY-"+i));
  }
}
const truth=["ਕੇਵਲ ਪਹਿਲਾ ਕਥਨ","ਕੇਵਲ ਦੂਜਾ ਕਥਨ","ਦੋਵੇਂ ਕਥਨ","ਕੋਈ ਵੀ ਕਥਨ ਨਹੀਂ"];
export const calendar=Array.from({length:24},(_,i)=>{
  const k=i%12, j=(k+(i<12?3:7))%12, season=Math.floor(j/2);
  const mask=(i*3+1)%4, first=mask===0||mask===2, second=mask===1||mask===2;
  return row(`1. ${month(k)} ਤੋਂ ਠੀਕ ਬਾਅਦ ${month(k+(first?1:2))} ਆਉਂਦਾ ਹੈ।\n2. ${month(j)} ਦਾ ਸੰਬੰਧ ${SEASONS[(season+(second?0:1))%6]} ਰੁੱਤ ਨਾਲ ਹੈ।\nਰਵਾਇਤੀ ਛੇ ਰੁੱਤਾਂ ਦੀ ਵੰਡ ਅਨੁਸਾਰ ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?`,
    truth[mask]!,truth.filter((_,x)=>x!==mask),
    `${month(k)} ਤੋਂ ਅਗਲਾ ਮਹੀਨਾ ${month(k+1)} ਹੈ। ${month(season*2)} ਅਤੇ ${month(season*2+1)} ਦੋਵੇਂ ${SEASONS[season]} ਰੁੱਤ ਦੇ ਮਹੀਨੇ ਹਨ।`,
    "CP015-MON-"+(k+1),"CP015-SEA-"+(season+1));
});
// Check an earlier month and a season boundary together.
for(let i=0;i<28;i++){
  const k=i%12, j=(k+[2,5,8][Math.floor(i/12)]!)%12;
  const season=Math.floor(j/2);
  const mask=[2,0,3,1][i%4]!, first=mask===0||mask===2,second=mask===1||mask===2;
  const pos=(j%2===0)===second?"ਪਹਿਲਾ":"ਦੂਜਾ";
  calendar.push(row(`1. ${month(k)} ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ${month(k-(first?1:2))} ਆਉਂਦਾ ਹੈ।\n2. ${month(j)} ${SEASONS[season]} ਰੁੱਤ ਦਾ ${pos} ਮਹੀਨਾ ਹੈ।\nਰਵਾਇਤੀ ਛੇ ਰੁੱਤਾਂ ਦੀ ਵੰਡ ਅਨੁਸਾਰ ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?`,
    truth[mask]!,truth.filter((_,x)=>x!==mask),
    `${month(k-1)} ਮੁੱਕਣ ਮਗਰੋਂ ${month(k)} ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ${SEASONS[season]} ਰੁੱਤ ਵਿੱਚ ਪਹਿਲਾਂ ${month(season*2)} ਤੇ ਫਿਰ ${month(season*2+1)} ਆਉਂਦਾ ਹੈ। ਇਸ ਲਈ ${month(j)} ਇਸ ਰੁੱਤ ਦਾ ${j%2?"ਦੂਜਾ":"ਪਹਿਲਾ"} ਮਹੀਨਾ ਹੈ।`,
    "CP015-MON-"+(k+1),"CP015-SEA-"+(season+1)));
}
const scales=["ਹਜ਼ਾਰ","ਲੱਖ","ਕਰੋੜ"];
const initial=[1,2,5,10,15,25,50,75];
const coefficients=Array.from({length:99},(_,i)=>i+1);
function byScale(values:number[]){
  return scales.flatMap((scale,i)=>values.map(n=>{
    const tail=[",000",",00,000",",00,00,000"][i]!;
    const alt=scales[(i+1)%3]!, other=word(n===1?10:n===10?1:n===99?98:n+1);
    const value=n+tail;
    const prompts=[
      `‘${value}’ ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਵੇਂ ਪੜ੍ਹੋਗੇ?`,
      `“ਪੁਲ ਦੀ ਮੁਰੰਮਤ ਲਈ ${value} ਰੁਪਏ ਮਨਜ਼ੂਰ ਹੋਏ।” ਅੰਕਾਂ ਦੀ ਥਾਂ ਕਿਹੜੇ ਸ਼ਬਦ ਲਿਖੋਗੇ?`,
      `ਇੱਕ ਰਿਪੋਰਟ ਵਿੱਚ ਆਬਾਦੀ ${value} ਦਰਜ ਹੈ। ਇਸ ਗਿਣਤੀ ਦਾ ਸਹੀ ਸ਼ਬਦ-ਰੂਪ ਚੁਣੋ।`,
    ];
    return row(prompts[initial.includes(n)?0:(n+i)%3]!,word(n)+" "+scale,
      [word(n)+" "+alt,other+" "+scale,other+" "+alt],
      `ਇੱਕ ${scale} ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ 1${tail} ਲਿਖਦੇ ਹਾਂ। ${value} ਵਿੱਚ ${n} ਵਾਰ 1${tail} ਹੈ। ਪੂਰੀ ਗਿਣਤੀ ‘${word(n)} ${scale}’ ਹੈ।`,
      "CP015-SCALE-"+i,"CP015-NUM-"+n);
  }));
}
export const largeNumbers=[...byScale(initial),...byScale(coefficients.filter(n=>!initial.includes(n)))];

export const festivals:Row[]=[
  row("ਲੋਹੜੀ ਦੀ ਰਾਤ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨੇ ਦੀ ਆਖ਼ਰੀ ਰਾਤ ਹੁੰਦੀ ਹੈ?","ਪੋਹ",["ਮਾਘ","ਮੱਘਰ","ਫੱਗਣ"],"ਲੋਹੜੀ ਪੋਹ ਦੀ ਆਖ਼ਰੀ ਰਾਤ ਨੂੰ ਮਨਾਈ ਜਾਂਦੀ ਹੈ। ਅਗਲੇ ਦਿਨ ਮਾਘ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।","CP015-FEST-2"),
  row("ਲੋਹੜੀ ਤੋਂ ਅਗਲੇ ਦਿਨ ਕਿਹੜਾ ਦੇਸੀ ਮਹੀਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ?","ਮਾਘ",["ਪੋਹ","ਮੱਘਰ","ਫੱਗਣ"],"ਪੋਹ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਲੋਹੜੀ ਆਉਂਦੀ ਹੈ। ਇਸ ਤੋਂ ਅਗਲਾ ਦਿਨ ਮਾਘ ਦੀ ਪਹਿਲੀ ਤਾਰੀਖ਼ ਹੁੰਦਾ ਹੈ।","CP015-FEST-2","CP015-MON-11"),
  row("ਵੈਸਾਖੀ ਵਾਲੇ ਦਿਨ ਕਿਹੜਾ ਦੇਸੀ ਮਹੀਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ?","ਵੈਸਾਖ",["ਚੇਤ","ਜੇਠ","ਹਾੜ"],"ਵੈਸਾਖੀ ਵੈਸਾਖ ਦੀ ਪਹਿਲੀ ਤਾਰੀਖ਼ ਨੂੰ ਮਨਾਈ ਜਾਂਦੀ ਹੈ।","CP015-FEST-1"),
  row("ਵੈਸਾਖੀ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ ਕਿਹੜਾ ਦੇਸੀ ਮਹੀਨਾ ਮੁੱਕਦਾ ਹੈ?","ਚੇਤ",["ਫੱਗਣ","ਵੈਸਾਖ","ਜੇਠ"],"ਵੈਸਾਖੀ ਨਾਲ ਵੈਸਾਖ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਚੇਤ ਦਾ ਆਖ਼ਰੀ ਦਿਨ ਹੁੰਦਾ ਹੈ।","CP015-FEST-1","CP015-MON-1"),
  row("ਅੱਜ ਲੋਹੜੀ ਹੈ। ਕੱਲ੍ਹ ਕਿਹੜੀ ਤਾਰੀਖ਼ ਹੋਵੇਗੀ?","ਪਹਿਲੀ ਮਾਘ",["ਪਹਿਲੀ ਪੋਹ","ਪਹਿਲੀ ਫੱਗਣ","ਪਹਿਲੀ ਮੱਘਰ"],"ਲੋਹੜੀ ਵਾਲੇ ਦਿਨ ਪੋਹ ਮੁੱਕਦਾ ਹੈ। ਇਸ ਲਈ ਅਗਲਾ ਦਿਨ ਪਹਿਲੀ ਮਾਘ ਹੁੰਦਾ ਹੈ।","CP015-FEST-2"),
  row("ਵੈਸਾਖੀ ਕਦੋਂ ਮਨਾਈ ਜਾਂਦੀ ਹੈ?","ਵੈਸਾਖ ਦੇ ਪਹਿਲੇ ਦਿਨ",["ਵੈਸਾਖ ਦੇ ਆਖ਼ਰੀ ਦਿਨ","ਚੇਤ ਦੇ ਪਹਿਲੇ ਦਿਨ","ਚੇਤ ਦੇ ਆਖ਼ਰੀ ਦਿਨ"],"ਚੇਤ ਮੁੱਕਣ ਮਗਰੋਂ ਵੈਸਾਖ ਚੜ੍ਹਦਾ ਹੈ। ਇਸੇ ਦਿਨ ਵੈਸਾਖੀ ਮਨਾਈ ਜਾਂਦੀ ਹੈ।","CP015-FEST-1"),
  row("ਲੋਹੜੀ ਤੇ ਵੈਸਾਖੀ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਆਉਂਦੀਆਂ ਹਨ?","ਪੋਹ ਤੇ ਵੈਸਾਖ",["ਮਾਘ ਤੇ ਚੇਤ","ਪੋਹ ਤੇ ਚੇਤ","ਮਾਘ ਤੇ ਵੈਸਾਖ"],"ਲੋਹੜੀ ਪੋਹ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਤੇ ਵੈਸਾਖੀ ਵੈਸਾਖ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।","CP015-FEST-2","CP015-FEST-1"),
  row("ਅੱਜ ਚੇਤ ਦਾ ਆਖ਼ਰੀ ਦਿਨ ਹੈ। ਭਲਕੇ ਕਿਹੜਾ ਤਿਉਹਾਰ ਹੈ?","ਵੈਸਾਖੀ",["ਲੋਹੜੀ","ਦੀਵਾਲੀ","ਹੋਲੀ"],"ਭਲਕੇ ਵੈਸਾਖ ਦਾ ਪਹਿਲਾ ਦਿਨ ਹੈ। ਵੈਸਾਖ ਦੇ ਪਹਿਲੇ ਦਿਨ ਵੈਸਾਖੀ ਮਨਾਈ ਜਾਂਦੀ ਹੈ।","CP015-FEST-1"),
  row("ਲੋਹੜੀ ਤੇ ਵੈਸਾਖੀ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ ਬਾਰੇ ਕਿਹੜਾ ਜੋੜਾ ਗ਼ਲਤ ਹੈ?","ਲੋਹੜੀ — ਮਾਘ ਦਾ ਪਹਿਲਾ ਦਿਨ",["ਲੋਹੜੀ — ਪੋਹ ਦਾ ਆਖ਼ਰੀ ਦਿਨ","ਵੈਸਾਖੀ — ਵੈਸਾਖ ਦਾ ਪਹਿਲਾ ਦਿਨ","ਵੈਸਾਖੀ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ — ਚੇਤ ਦਾ ਆਖ਼ਰੀ ਦਿਨ"],"ਮਾਘ ਲੋਹੜੀ ਤੋਂ ਅਗਲੇ ਦਿਨ ਚੜ੍ਹਦਾ ਹੈ। ਇਸ ਲਈ ਲੋਹੜੀ ਨੂੰ ਮਾਘ ਦਾ ਪਹਿਲਾ ਦਿਨ ਕਹਿਣਾ ਗ਼ਲਤ ਹੈ।","CP015-FEST-2","CP015-FEST-1"),
  row("ਵੈਸਾਖੀ ਤੋਂ ਅਗਲੇ ਦਿਨ ਵੈਸਾਖ ਦੀ ਕਿਹੜੀ ਤਾਰੀਖ਼ ਹੁੰਦੀ ਹੈ?","ਦੂਜੀ",["ਪਹਿਲੀ","ਤੀਜੀ","ਚੌਥੀ"],"ਵੈਸਾਖੀ ਪਹਿਲੀ ਵੈਸਾਖ ਨੂੰ ਹੁੰਦੀ ਹੈ। ਇੱਕ ਦਿਨ ਅੱਗੇ ਗਿਣਿਆਂ ਦੂਜੀ ਵੈਸਾਖ ਆਉਂਦੀ ਹੈ।","CP015-FEST-1"),
  row("ਅੱਜ ਮਾਘ ਦੀ ਦੂਜੀ ਤਾਰੀਖ਼ ਹੈ। ਲੋਹੜੀ ਕਿੰਨੇ ਦਿਨ ਪਹਿਲਾਂ ਸੀ?","ਦੋ ਦਿਨ",["ਇੱਕ ਦਿਨ","ਤਿੰਨ ਦਿਨ","ਚਾਰ ਦਿਨ"],"ਕੱਲ੍ਹ ਪਹਿਲੀ ਮਾਘ ਸੀ। ਉਸ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ ਪੋਹ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਨੂੰ ਲੋਹੜੀ ਸੀ।","CP015-FEST-2"),
  row("ਕਿਹੜੇ ਤਿਉਹਾਰ ਵਾਲੇ ਦਿਨ ਹੀ ਨਵਾਂ ਦੇਸੀ ਮਹੀਨਾ ਚੜ੍ਹਦਾ ਹੈ?","ਸਿਰਫ਼ ਵੈਸਾਖੀ",["ਸਿਰਫ਼ ਲੋਹੜੀ","ਲੋਹੜੀ ਤੇ ਵੈਸਾਖੀ ਦੋਵੇਂ","ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"],"ਵੈਸਾਖੀ ਵਾਲੇ ਦਿਨ ਵੈਸਾਖ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਲੋਹੜੀ ਵਾਲੇ ਦਿਨ ਪੋਹ ਮੁੱਕਦਾ ਹੈ।","CP015-FEST-1","CP015-FEST-2"),
];

export const practice = [
  ["F11","PROOFREAD_NUMBER_WORDS","Hard",proofreading],
  ["F12","GURMUKHI_NUMBER_READING","Medium",numeralReading],
  ["F13","CLOCK_TO_WORDS","Medium",timeToWords],
  ["F14","WORDS_TO_CLOCK","Medium",wordsToTime],
  ["F15","ORDINAL_AGREEMENT","Hard",ordinalUse],
  ["F16","WHOLE_GROUP","Easy",collective],
  ["F17","MULTIPLE_AGREEMENT","Hard",multiplesInUse],
  ["F18","APPROXIMATE_COUNT","Medium",estimates],
  ["F19","COUNTING_UNITS","Easy",units],
  ["F20","DAY_IN_CONTEXT","Medium",dayOrder],
  ["F21","CALENDAR_STATEMENTS","Hard",calendar],
  ["F22","LARGE_NUMBER_READING","Medium",largeNumbers],
  ["F23","FESTIVAL_MONTH","Easy",festivals],
] as const;
