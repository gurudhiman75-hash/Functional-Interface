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
];
export const estimates=approximations.map(([sentence,a,why],i)=>{
  const exact=["ਸੌ","ਇੱਕ ਹਜ਼ਾਰ","ਦਸ","ਵੀਹ","ਬਾਰਾਂ","ਪੰਜ"][i]!;
  const approximate=["ਕਈ ਸੌ","ਕਈ ਹਜ਼ਾਰ","ਲਗਭਗ ਦਸ","ਲਗਭਗ ਵੀਹ","ਕਈ ਦਰਜਨ","ਲਗਭਗ ਪੰਜ"][i]!;
  return row(`“${sentence}”\n‘${a}’ ਤੋਂ ਗਿਣਤੀ ਬਾਰੇ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?`,
    approximate,["ਠੀਕ "+exact,"ਵੱਧ ਤੋਂ ਵੱਧ "+exact,"ਲਗਭਗ "+["ਦਸ","ਸੌ","ਸੌ","ਦੋ ਸੌ","ਦੋ","ਪੰਜਾਹ"][i]!],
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
const weekdays=["ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨਿੱਚਰਵਾਰ","ਐਤਵਾਰ"];
export const dayOrder=weekdays.flatMap((day,i)=>[1,-1].map(step=>{
  const at=(n:number)=>weekdays[(i+7+n*step)%7]!;
  return row(`ਅੱਜ ${day} ਹੈ। ${step===1?"ਪਰਸੋਂ ਮੀਟਿੰਗ ਹੋਵੇਗੀ। ਮੀਟਿੰਗ ਕਿਸ ਦਿਨ ਹੋਵੇਗੀ?":"ਪਰਸੋਂ ਛੁੱਟੀ ਸੀ। ਛੁੱਟੀ ਕਿਸ ਦਿਨ ਸੀ?"}`,
    at(2),[at(1),at(-1),at(-2)],`${day} ਤੋਂ ਇੱਕ ਦਿਨ ${step===1?"ਬਾਅਦ":"ਪਹਿਲਾਂ"} ${at(1)} ਅਤੇ ਦੋ ਦਿਨ ${step===1?"ਬਾਅਦ":"ਪਹਿਲਾਂ"} ${at(2)} ਹੈ।`,
    "CP015-DAY-"+i);
}));
const truth=["ਕੇਵਲ ਪਹਿਲਾ ਕਥਨ","ਕੇਵਲ ਦੂਜਾ ਕਥਨ","ਦੋਵੇਂ ਕਥਨ","ਕੋਈ ਵੀ ਕਥਨ ਨਹੀਂ"];
export const calendar=Array.from({length:24},(_,i)=>{
  const k=i%12, j=(k+(i<12?3:7))%12, season=Math.floor(j/2);
  const mask=(i*3+1)%4, first=mask===0||mask===2, second=mask===1||mask===2;
  return row(`1. ${month(k)} ਤੋਂ ਠੀਕ ਬਾਅਦ ${month(k+(first?1:2))} ਆਉਂਦਾ ਹੈ।\n2. ${month(j)} ਦਾ ਸੰਬੰਧ ${SEASONS[(season+(second?0:1))%6]} ਰੁੱਤ ਨਾਲ ਹੈ।\nਰਵਾਇਤੀ ਛੇ ਰੁੱਤਾਂ ਦੀ ਵੰਡ ਅਨੁਸਾਰ ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?`,
    truth[mask]!,truth.filter((_,x)=>x!==mask),
    `${month(k)} ਤੋਂ ਅਗਲਾ ਮਹੀਨਾ ${month(k+1)} ਹੈ। ${month(season*2)} ਅਤੇ ${month(season*2+1)} ਦੋਵੇਂ ${SEASONS[season]} ਰੁੱਤ ਦੇ ਮਹੀਨੇ ਹਨ।`,
    "CP015-MON-"+(k+1),"CP015-SEA-"+(season+1));
});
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
