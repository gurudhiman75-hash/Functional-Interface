import type { QuestionDraft } from "../../../../core/assemble-question";
import { GAP_SENTENCES, PAIR_CONTEXTS, MARKS, MARK_USES, PUNCTUATED_SENTENCES, type MarkId } from "./CP016-authorities";

type Item = Omit<QuestionDraft,"familyId"|"subtype"|"difficulty"|"seed">;
function item(stem:string, correctAnswer:string, distractors:string[], explanation:string,...authorityIds:string[]):Item{
  return {stem, correctAnswer, distractors, explanation, authorityIds};
}
const label=(id:MarkId)=>{
  const m=MARKS.find(x=>x.id===id)!;
  return id==="BRACKET"?"ਬਰੈਕਟ ( )":m.name+" ( "+m.symbol+" )";
};
const context=(s:string,task:string)=>"“"+s+"”\n"+task;
const pairs=(a:string,b:string,c:string,d:string)=>[a+" / "+d,b+" / "+c,b+" / "+d];
const lines=(a:string,b:string,task:string)=>`1. ${a}\n2. ${b}\n${task}`;
const speech:readonly (readonly [string,string,string])[]=[
  ["ਮਾਂ","ਦਵਾਈ ਕਦੋਂ ਲੈਣੀ ਹੈ","ਦਵਾਈ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਲੈਣੀ ਹੈ"],
  ["ਅਧਿਆਪਕ","ਕਿਸ ਨੇ ਕਵਿਤਾ ਲਿਖੀ ਹੈ","ਕਵਿਤਾ ਸੁਖਮਨ ਨੇ ਲਿਖੀ ਹੈ"],
  ["ਯਾਤਰੀ","ਗੱਡੀ ਕਿਹੜੇ ਪਲੇਟਫਾਰਮ ਉੱਤੇ ਆਵੇਗੀ","ਗੱਡੀ ਦੂਜੇ ਪਲੇਟਫਾਰਮ ਉੱਤੇ ਆਵੇਗੀ"],
  ["ਕੋਚ","ਅਭਿਆਸ ਕਿੰਨੇ ਵਜੇ ਸ਼ੁਰੂ ਹੋਵੇਗਾ","ਅਭਿਆਸ ਸਵੇਰੇ ਛੇ ਵਜੇ ਸ਼ੁਰੂ ਹੋਵੇਗਾ"],
  ["ਡਾਕਟਰ","ਦਰਦ ਕਿੱਥੇ ਹੁੰਦਾ ਹੈ","ਦਰਦ ਸੱਜੇ ਗੋਡੇ ਵਿੱਚ ਹੁੰਦਾ ਹੈ"],
  ["ਦੁਕਾਨਦਾਰ","ਕਿੰਨਾ ਕੱਪੜਾ ਚਾਹੀਦਾ ਹੈ","ਦੋ ਮੀਟਰ ਕੱਪੜਾ ਚਾਹੀਦਾ ਹੈ"],
  ["ਪਿਤਾ","ਨਤੀਜਾ ਕਦੋਂ ਆਵੇਗਾ","ਨਤੀਜਾ ਭਲਕੇ ਆਵੇਗਾ"],
  ["ਮਾਲੀ","ਨਵੇਂ ਬੂਟੇ ਕਿੱਥੇ ਲਾਉਣੇ ਹਨ","ਨਵੇਂ ਬੂਟੇ ਗੇਟ ਕੋਲ ਲਾਉਣੇ ਹਨ"],
  ["ਲਾਇਬ੍ਰੇਰੀਅਨ","ਕਿਹੜੀ ਕਿਤਾਬ ਚਾਹੀਦੀ ਹੈ","ਕਹਾਣੀਆਂ ਦੀ ਕਿਤਾਬ ਚਾਹੀਦੀ ਹੈ"],
  ["ਗਾਹਕ","ਇਹ ਥੈਲਾ ਕਿੰਨੇ ਦਾ ਹੈ","ਇਹ ਥੈਲਾ ਪੰਜਾਹ ਰੁਪਏ ਦਾ ਹੈ"],
  ["ਦਾਦੀ","ਚਿੱਠੀ ਕਿੱਥੋਂ ਆਈ ਹੈ","ਚਿੱਠੀ ਪਟਿਆਲੇ ਤੋਂ ਆਈ ਹੈ"],
  ["ਖਿਡਾਰੀ","ਮੈਚ ਕਿੱਥੇ ਹੋਵੇਗਾ","ਮੈਚ ਪਿੰਡ ਦੇ ਮੈਦਾਨ ਵਿੱਚ ਹੋਵੇਗਾ"],
  ["ਜਸਪ੍ਰੀਤ","ਬੱਸ ਕਿੱਥੇ ਰੁਕੇਗੀ","ਬੱਸ ਚੌਕ ਕੋਲ ਰੁਕੇਗੀ"],
  ["ਅਮਨ","ਇਹ ਚਾਬੀ ਕਿਸ ਦੀ ਹੈ","ਇਹ ਚਾਬੀ ਪਹਿਰੇਦਾਰ ਦੀ ਹੈ"],
  ["ਕਿਸਾਨ","ਮੰਡੀ ਕਿੰਨੀ ਦੂਰ ਹੈ","ਮੰਡੀ ਦੋ ਕਿਲੋਮੀਟਰ ਦੂਰ ਹੈ"],
  ["ਸੰਪਾਦਕ","ਲੇਖ ਕਦੋਂ ਛਪੇਗਾ","ਲੇਖ ਐਤਵਾਰ ਨੂੰ ਛਪੇਗਾ"],
];
const calls:readonly (readonly [string,string])[]=[
  ["ਯਾਤਰੀਓ","ਰਸਤਾ ਖੁੱਲ੍ਹਣ ਤੱਕ ਉਡੀਕ ਕਰੋ"],["ਬੱਚਿਓ","ਆਪਣੀਆਂ ਕਾਪੀਆਂ ਖੋਲ੍ਹੋ"],
  ["ਖਿਡਾਰੀਓ","ਹੁਣ ਖੇਡ ਬੰਦ ਕਰੋ"],["ਭਰਾ ਜੀ","ਬਜ਼ੁਰਗਾਂ ਲਈ ਥਾਂ ਛੱਡੋ"],
  ["ਸਾਥੀਓ","ਹੌਸਲੇ ਨਾਲ ਖੇਡੋ"],["ਮਾਤਾ ਜੀ","ਧੁੱਪ ਵਿੱਚ ਬੈਠੋ"],
  ["ਮਿੱਤਰੋ","ਬੱਚਿਆਂ ਦਾ ਹੌਸਲਾ ਵਧਾਓ"],["ਪੁੱਤਰ","ਖੇਤ ਵਿੱਚ ਬੀਜ ਲੈ ਜਾ"],
  ["ਸਿਮਰਨ","ਗੱਡੀ ਦਾ ਨਵਾਂ ਸਮਾਂ ਪੁੱਛੋ"],["ਰਵੀ","ਆਪਣੀਆਂ ਤਸਵੀਰਾਂ ਵਿਖਾਓ"],
  ["ਭੈਣ ਜੀ","ਪਿੰਡ ਵਾਲਾ ਰਸਤਾ ਦੱਸੋ"],["ਵੀਰ ਜੀ","ਦੀਵਾ ਖਿੜਕੀ ਤੋਂ ਦੂਰ ਰੱਖੋ"],
  ["ਜਸਲੀਨ","ਮੈਨੂੰ ਇੱਕ ਪੈੱਨ ਦੇ"],["ਵੀਰ ਜੀ","ਕਿਤਾਬ ਮੈਨੂੰ ਫੜਾਓ"],
  ["ਪਿਤਾ ਜੀ","ਅੱਜ ਛੇਤੀ ਘਰ ਆਉਣਾ"],["ਗੁਰਪ੍ਰੀਤ","ਬੱਤੀ ਜਗਾ ਦੇ"],
];
const lists:readonly (readonly [string,string,string,string])[]=[
  ["ਬਸਤੇ ਵਿੱਚ","ਕਾਪੀ","ਪੈਨਸਿਲ","ਕਿਤਾਬ"],["ਟੋਕਰੀ ਵਿੱਚ","ਸੇਬ","ਕੇਲੇ","ਅੰਗੂਰ"],
  ["ਮੇਜ਼ ਉੱਤੇ","ਗਲਾਸ","ਪਲੇਟ","ਚਮਚਾ"],["ਬਾਗ਼ ਵਿੱਚ","ਅੰਬ","ਅਮਰੂਦ","ਨਿੰਬੂ"],
  ["ਦੁਕਾਨ ਵਿੱਚ","ਚਾਹ","ਖੰਡ","ਦੁੱਧ"],["ਅਲਮਾਰੀ ਵਿੱਚ","ਕਮੀਜ਼","ਕੋਟ","ਪੱਗ"],
  ["ਡੱਬੇ ਵਿੱਚ","ਸੂਈ","ਧਾਗਾ","ਬਟਨ"],["ਮੈਦਾਨ ਵਿੱਚ","ਗੇਂਦ","ਬੱਲਾ","ਹੈਲਮਟ"],
  ["ਰਸੋਈ ਵਿੱਚ","ਲੂਣ","ਮਿਰਚ","ਹਲਦੀ"],["ਬਕਸੇ ਵਿੱਚ","ਤਾਲਾ","ਚਾਬੀ","ਰੱਸੀ"],
  ["ਝੋਲੇ ਵਿੱਚ","ਰੋਟੀ","ਅਚਾਰ","ਗੁੜ"],["ਥਾਲੀ ਵਿੱਚ","ਦਾਲ","ਚੌਲ","ਸਲਾਦ"],
];
const dialogue = speech.map(([who,q],i)=>{
  const intro=who+" ਨੇ ਪੁੱਛਿਆ";
  return {id:"CP016-SP-"+i,correct:`${intro}, “${q}?”`,
    wrong:[`${intro}? “${q}।”`,`${intro}, “${q}”?`,`${who} ਨੇ “ਪੁੱਛਿਆ, ${q}?”`],
    whyPa:`‘${intro}’ ਤੋਂ ਬਾਅਦ ਸਵਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਸਵਾਲ ਦਾ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਪੁੱਠੇ ਕਾਮੇ ਬੰਦ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਲੱਗਦਾ ਹੈ।`};
});
const listed=lists.map(([place,a,b,c],i)=>({
  id:"CP016-LIST-"+i,correct:`${place} ${a}, ${b} ਅਤੇ ${c} ਹਨ।`,
  wrong:[`${place}, ${a} ${b} ਅਤੇ ${c} ਹਨ।`,`${place} ${a} ${b} ਅਤੇ, ${c} ਹਨ।`,`${place} ${a} ${b} ਅਤੇ ${c}, ਹਨ।`],
  whyPa:`‘${a}’ ਅਤੇ ‘${b}’ ਸੂਚੀ ਦੇ ਪਹਿਲੇ ਦੋ ਨਾਂ ਹਨ। ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਕਾਮਾ ਲੱਗਦਾ ਹੈ। ਆਖ਼ਰੀ ਨਾਂ ‘${c}’ ਤੋਂ ਪਹਿਲਾਂ ‘ਅਤੇ’ ਹੈ।`,
}));
export const sentences=[...PUNCTUATED_SENTENCES,...dialogue,...listed];

const contexts=[
  ...PAIR_CONTEXTS.map(([mark,textPa,whyPa],i)=>({mark,textPa,whyPa,id:"PUN-001-CP016-PUNCTUATION-A"+String(i+1).padStart(3,"0")})),
  ...GAP_SENTENCES,
];
const paired=contexts.map((g,i)=>{
  const h=contexts[i<12?(i+3)%12:12+(i-12+13)%GAP_SENTENCES.length]!;
  const alternative=(m:MarkId)=>label(m==="QUESTION"?"DANDI":m==="DANDI"?"QUESTION":m==="COMMA"?"HYPHEN":m==="HYPHEN"?"COLON":m==="BRACKET"?"QUOTES":"QUESTION");
  const a=label(g.mark),b=label(h.mark);
  return item(lines(g.textPa,h.textPa,"ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ▢ ਦੀ ਥਾਂ ਕਿਹੜੇ ਚਿੰਨ੍ਹ ਕ੍ਰਮਵਾਰ ਲੱਗਣਗੇ?"),
    a+" / "+b,pairs(a,alternative(g.mark),b,alternative(h.mark)),`1. ${g.whyPa}\n2. ${h.whyPa}`,g.id,h.id);
});

const repair=GAP_SENTENCES.map((g,i)=>{
  const bad=g.wrong[i%3]!;
  const symbol=MARKS.find(x=>x.id===bad)!.symbol;
  const sample=g.textPa.replace("▢",symbol);
  const goal=g.mark==="DANDI"?"ਬਿਆਨ ਦਾ ਭਾਵ ਰੱਖਦਿਆਂ ":g.mark==="QUESTION"?"ਸਿੱਧਾ ਸਵਾਲ ਬਣਾਉਣ ਲਈ ":"";
  const wrong=g.wrong.filter(x=>x!==bad).map(label);
  return item(context(sample,`${goal}ਇਸ ਵਾਕ ਵਿੱਚ ${label(bad)} ਦੀ ਥਾਂ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਲਾਉਣਾ ਚਾਹੀਦਾ ਹੈ?`),
    label(g.mark),[...wrong,"ਚਿੰਨ੍ਹ ਬਦਲਣ ਦੀ ਲੋੜ ਨਹੀਂ"],g.whyPa,g.id);
});
const multi=lists.map(([place,a,b,c],i)=>{
  const [name,request]=calls[i]!;
  const layouts=[
    [`${place} ਤਿੰਨ ਚੀਜ਼ਾਂ ਹਨ▢ ${a}▢ ${b} ਅਤੇ ${c}▢`,"ਦੁਬਿੰਦੀ","ਕਾਮਾ","ਡੰਡੀ",
      `ਵੇਰਵਾ ਦੁਬਿੰਦੀ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ‘${a}’ ਤੇ ‘${b}’ ਵਿਚਕਾਰ ਕਾਮਾ ਅਤੇ ਬਿਆਨ ਦੇ ਅੰਤ ਵਿੱਚ ਡੰਡੀ ਲੱਗਦੀ ਹੈ।`],
    [`${name}▢ ਕੀ ${place} ${a}▢ ${b} ਅਤੇ ${c} ਹਨ▢`,"ਕਾਮਾ","ਕਾਮਾ","ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ",
      `ਪਹਿਲਾ ਕਾਮਾ ‘${name}’ ਨੂੰ ਸੰਬੋਧਨ ਵਜੋਂ ਵੱਖ ਕਰਦਾ ਹੈ। ਦੂਜਾ ਕਾਮਾ ਸੂਚੀ ਵਿੱਚ ਹੈ। ਅੰਤ ਵਿੱਚ ਸਵਾਲ ਪੁੱਛਿਆ ਹੈ।`],
    [`ਵਾਹ▢ ${place} ${a}▢ ${b} ਅਤੇ ${c} ਵੀ ਹਨ▢`,"ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ","ਕਾਮਾ","ਡੰਡੀ",
      `‘ਵਾਹ’ ਨਾਲ ਹੈਰਾਨੀ ਪ੍ਰਗਟ ਕੀਤੀ ਹੈ। ਸੂਚੀ ਵਿੱਚ ‘${a}’ ਪਿੱਛੇ ਕਾਮਾ ਅਤੇ ਬਿਆਨ ਪਿੱਛੇ ਡੰਡੀ ਆਵੇਗੀ।`],
    [`${name}▢ ${request}▢ ਕੀ ਤੁਸੀਂ ਮੇਰੀ ਗੱਲ ਸੁਣੀ▢`,"ਕਾਮਾ","ਡੰਡੀ","ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ",
      `‘${name}’ ਤੋਂ ਬਾਅਦ ਕਾਮਾ ਹੈ। ਬੇਨਤੀ ਡੰਡੀ ਨਾਲ ਮੁੱਕਦੀ ਹੈ ਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਸਿੱਧਾ ਸਵਾਲ ਹੈ।`],
  ] as const;
  const [sample,x,y,z,why]=layouts[(i+Math.floor(i/4))%4]!;
  const other=(v:string)=>v==="ਡੰਡੀ"?"ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ":v==="ਕਾਮਾ"?"ਡੰਡੀ":"ਕਾਮਾ";
  return item(context(sample,"ਤਿੰਨਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਚਿੰਨ੍ਹ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।"),
    [x,y,z].join(" / "),[[other(x),y,z],[x,other(y),z],[x,y,other(z)]].map(v=>v.join(" / ")),
    why,"CP016-LIST-"+i,"CP016-CALL-"+i);
});
const direct=speech.map(([who,q],i)=>{
  const a=`${who} ਨੇ ਪੁੱਛਿਆ, “${q}▢”`,b=`${who} ਨੇ ਪੁੱਛਿਆ ਕਿ ${q}▢`;
  const swap=[1,2,5,7,8,10,11,14].includes(i);
  const options=["ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ / ਡੰਡੀ","ਡੰਡੀ / ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ","ਡੰਡੀ / ਡੰਡੀ","ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ / ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ"];
  const key=options[Number(swap)]!;
  return item(lines(swap?b:a,swap?a:b,"ਸਿੱਧੇ ਤੇ ਅਸਿੱਧੇ ਸਵਾਲਾਂ ਦੇ ਅੰਤ ਲਈ ਚਿੰਨ੍ਹ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।"),
    key,options.filter(x=>x!==key),`‘${q}’ ਸਿੱਧਾ ਪੁੱਛਣ ਵੇਲੇ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ। ‘ਪੁੱਛਿਆ ਕਿ’ ਵਾਲਾ ਵਾਕ ਸਵਾਲ ਬਾਰੇ ਦੱਸਦਾ ਹੈ, ਇਸ ਲਈ ਡੰਡੀ ਨਾਲ ਮੁੱਕਦਾ ਹੈ।`,"CP016-SP-"+i);
});
const speechBounds=speech.map(([who,,answer],i)=>{
  const words=answer.split(" ");
  const intro=who+" ਨੇ ਕਿਹਾ";
  return item(context(intro+" "+answer+"।","ਬੋਲਣ ਵਾਲੇ ਦੇ ਹੂ-ਬ-ਹੂ ਸ਼ਬਦ ਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਲਿਖਣੇ ਹਨ। ਕਿਹੜਾ ਹਿੱਸਾ ਚੁਣੋਗੇ?"),
    answer,["ਕਿਹਾ "+answer,words.slice(1).join(" "),intro+" "+answer],
    `‘${intro}’ ਤੋਂ ਬੋਲਣ ਵਾਲੇ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਅਸਲ ਬੋਲ ‘${words[0]}’ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ। ਸਹੀ ਵਾਕ ਹੈ — ${intro}, “${answer}।”`,"CP016-SP-"+i);
});


// Each pair contains two independent clauses. The task explicitly specifies the pause.
const clauses:readonly (readonly [string,string])[]=[
  ["ਮੀਂਹ ਰੁਕ ਗਿਆ","ਰਸਤੇ ਅਜੇ ਵੀ ਬੰਦ ਸਨ"],["ਘੰਟੀ ਵੱਜ ਗਈ","ਜਮਾਤ ਸ਼ਾਂਤ ਰਹੀ"],
  ["ਸੂਰਜ ਡੁੱਬ ਗਿਆ","ਖਿਡਾਰੀ ਖੇਡਦੇ ਰਹੇ"],["ਸਾਰੀਆਂ ਸੀਟਾਂ ਭਰ ਗਈਆਂ","ਕਈ ਲੋਕ ਖੜ੍ਹੇ ਰਹੇ"],
  ["ਇੱਕ ਟੀਮ ਨੇ ਬੱਲੇਬਾਜ਼ੀ ਚੁਣੀ","ਦੂਜੀ ਨੇ ਗੇਂਦਬਾਜ਼ੀ ਸੰਭਾਲੀ"],["ਸਵੇਰੇ ਠੰਢ ਸੀ","ਦੁਪਹਿਰੇ ਧੁੱਪ ਨਿਕਲ ਆਈ"],
  ["ਕੁਝ ਬੱਚੇ ਗਾ ਰਹੇ ਸਨ","ਬਾਕੀ ਤਾੜੀਆਂ ਵਜਾ ਰਹੇ ਸਨ"],["ਕਿਸਾਨ ਨੇ ਬੀਜ ਖ਼ਰੀਦੇ","ਮਜ਼ਦੂਰਾਂ ਨੇ ਖੇਤ ਤਿਆਰ ਕੀਤਾ"],
  ["ਅਸੀਂ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੇ","ਗੱਡੀ ਦੇਰ ਨਾਲ ਆਈ"],["ਅਮਨ ਨੇ ਲੇਖ ਲਿਖਿਆ","ਰਵੀ ਨੇ ਤਸਵੀਰਾਂ ਬਣਾਈਆਂ"],
  ["ਇੱਕ ਰਸਤਾ ਪਿੰਡ ਵੱਲ ਜਾਂਦਾ ਹੈ","ਦੂਜਾ ਰਸਤਾ ਸ਼ਹਿਰ ਵੱਲ ਜਾਂਦਾ ਹੈ"],["ਬੱਤੀ ਚਲੀ ਗਈ","ਦੁਕਾਨਦਾਰ ਨੇ ਦੀਵਾ ਬਾਲ ਲਿਆ"],
];
const pauses=clauses.map(([a,b],i)=>{
  const [place,x,y,z]=lists[i]!;
  const short=`${place} ${x}▢ ${y} ਅਤੇ ${z} ਹਨ।`,long=`${a}▢ ${b}।`;
  const order=[true,false,false,true,false,true,true,false,true,false,false,true][i];
  const left=order?"ਕਾਮਾ":"ਬਿੰਦੀ-ਕਾਮਾ",right=order?"ਬਿੰਦੀ-ਕਾਮਾ":"ਕਾਮਾ";
  return item(lines(order?short:long,order?long:short,"ਸੂਚੀ ਵਿੱਚ ਛੋਟਾ ਠਹਿਰਾਅ ਅਤੇ ਦੋ ਪੂਰੇ ਖੰਡਾਂ ਵਿਚਕਾਰ ਡੰਡੀ ਤੋਂ ਘੱਟ ਪਰ ਕਾਮੇ ਤੋਂ ਵੱਧ ਠਹਿਰਾਅ ਦਿਖਾਓ। ਚਿੰਨ੍ਹ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।"),
    left+" / "+right,pairs(left,right,right,left),
    `‘${x}’ ਪਿੱਛੋਂ ਕਾਮਾ ਆਵੇਗਾ। ‘${a}’ ਅਤੇ ‘${b}’ ਪੂਰੇ ਖੰਡ ਹਨ। ਦਿੱਤੇ ਠਹਿਰਾਅ ਲਈ ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਬਿੰਦੀ-ਕਾਮਾ ਲੱਗੇਗਾ।`,"CP016-CLAUSE-"+i,"CP016-LIST-"+i);
});
const listLayout=lists.map(([place,x,y,z],i)=>{
  const text=`${place} ਤਿੰਨ ਚੀਜ਼ਾਂ ਹਨ`;
  const inline=`${text}▢ ${x}, ${y} ਅਤੇ ${z}।`;
  const block=`${text}▢\n1. ${x}\n2. ${y}\n3. ${z}`;
  const next=[0,2,3,7,9,11].includes(i);
  return item(context(next?block:inline,next?"ਅਗਲੀ ਸਤਰ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਸੂਚੀ ਲਈ ਕਿਹੜਾ ਸੰਯੁਕਤ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤੋਗੇ?":"ਇਸੇ ਸਤਰ ਵਿੱਚ ਵੇਰਵਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਢੁੱਕਵਾਂ ਚਿੰਨ੍ਹ ਚੁਣੋ।"),
    next?":—":":",next?["—:",":","—"]:[",",";","-"],
    next?`‘${text}’ ਪਿੱਛੋਂ ਪਹਿਲਾਂ ਦੁਬਿੰਦੀ ਤੇ ਫਿਰ ਡੈਸ਼ ਲਾ ਕੇ ਅਗਲੀ ਸਤਰ ਤੋਂ ਸੂਚੀ ਦਿੱਤੀ ਹੈ।`:
      `‘${x}’ ਤੋਂ ਚੀਜ਼ਾਂ ਦੇ ਨਾਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ। ਇਸੇ ਸਤਰ ਵਿੱਚ ਇਹ ਵੇਰਵਾ ਦੇਣ ਲਈ ਦੁਬਿੰਦੀ ਲਾ ਸਕਦੇ ਹਾਂ।`,"CP016-LIST-"+i);
});
const address=calls.map(([name,request],i)=>{
  const [first,...rest]=request.split(" ");
  return item(context(name+" "+request+"।","ਸੰਬੋਧਨ ਨੂੰ ਬੇਨਤੀ ਤੋਂ ਵੱਖ ਕਰਨ ਲਈ ਕਾਮਾ ਕਿੱਥੇ ਲੱਗੇਗਾ?"),
    `${name}, ${request}।`,[`${name} ${first}, ${rest.join(" ")}।`,`${name} ${request},`,`${name} ${request}।`],
    `‘${name}’ ਨੂੰ ਬੁਲਾਇਆ ਗਿਆ ਹੈ। ਕਾਮੇ ਤੋਂ ਬਾਅਦ ਬੇਨਤੀ ‘${request}’ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।`,"CP016-CALL-"+i);
});
// Identical words in each pair. Only the position of the comma changes.
const commands=[
  ["ਯਾਤਰੀਆਂ","ਜਾਣ"],["ਬੱਚਿਆਂ","ਲੰਘਣ"],["ਖਿਡਾਰੀਆਂ","ਖੇਡਣ"],["ਬੁਲਾਰੇ","ਬੋਲਣ"],
  ["ਵਿਦਿਆਰਥੀ","ਪੜ੍ਹਨ"],["ਮਹਿਮਾਨਾਂ","ਅੰਦਰ ਆਉਣ"],["ਕਲਾਕਾਰਾਂ","ਗਾਉਣ"],["ਸਾਥੀਆਂ","ਅੱਗੇ ਵਧਣ"],
] as const;
const meaning=commands.flatMap(([people,action],i)=>[true,false].map(allow=>{
  const yes=`${people} ਨੂੰ ਰੋਕੋ ਨਾ, ${action} ਦਿਓ।`,no=`${people} ਨੂੰ ਰੋਕੋ, ਨਾ ${action} ਦਿਓ।`;
  const permit=action+" ਦੀ ਇਜਾਜ਼ਤ ਹੈ।", refuse=action+" ਤੋਂ ਰੋਕਿਆ ਗਿਆ ਹੈ।";
  return item(context(allow?yes:no,`ਕਾਮੇ ਦੀ ਥਾਂ ਅਨੁਸਾਰ ${people} ਬਾਰੇ ਕੀ ਹਦਾਇਤ ਹੈ?`),
    allow?permit:refuse,[allow?refuse:permit,"ਫ਼ੈਸਲਾ ਉਨ੍ਹਾਂ ਉੱਤੇ ਛੱਡਿਆ ਹੈ।","ਪਹਿਲਾਂ ਇਜਾਜ਼ਤ ਲੈਣ ਲਈ ਕਿਹਾ ਹੈ।"],
    allow?`‘ਰੋਕੋ ਨਾ’ ਇੱਕੋ ਹਿੱਸਾ ਹੈ। ਕਾਮੇ ਮਗਰੋਂ ‘${action} ਦਿਓ’ ਕਹਿ ਕੇ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਹੈ।`:
      `‘ਰੋਕੋ’ ਤੋਂ ਬਾਅਦ ਕਾਮਾ ਹੈ। ਅਗਲੇ ਹਿੱਸੇ ‘ਨਾ ${action} ਦਿਓ’ ਵਿੱਚ ਮਨਾਹੀ ਕੀਤੀ ਹੈ।`,
    "CP016-ORDER-"+i);
}));
const titles:readonly (readonly [string,string,string])[]=[
  ["ਡਾਕਟਰ","ਡਾ","ਅਮਨਦੀਪ ਕੌਰ ਨੇ ਜਾਂਚ ਕੀਤੀ"],["ਪ੍ਰੋਫ਼ੈਸਰ","ਪ੍ਰੋ","ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ ਨੇ ਭਾਸ਼ਣ ਦਿੱਤਾ"],
  ["ਡਾਕਟਰ","ਡਾ","ਕਿਰਨ ਨੇ ਦਵਾਈ ਲਿਖੀ"],["ਪ੍ਰੋਫ਼ੈਸਰ","ਪ੍ਰੋ","ਹਰਪਾਲ ਨੇ ਲੇਖ ਪੜ੍ਹਿਆ"],
  ["ਡਾਕਟਰ","ਡਾ","ਇਕਬਾਲ ਸਿੰਘ ਨੇ ਅੱਖਾਂ ਦੀ ਜਾਂਚ ਕੀਤੀ"],["ਪ੍ਰੋਫ਼ੈਸਰ","ਪ੍ਰੋ","ਮਨਜੀਤ ਕੌਰ ਨੇ ਪੁਸਤਕ ਲਿਖੀ"],
  ["ਡਾਕਟਰ","ਡਾ","ਰਮਨ ਨੇ ਮਰੀਜ਼ ਨੂੰ ਆਰਾਮ ਦੀ ਸਲਾਹ ਦਿੱਤੀ"],["ਪ੍ਰੋਫ਼ੈਸਰ","ਪ੍ਰੋ","ਸੁਖਵੰਤ ਨੇ ਪਾਠ ਸਮਝਾਇਆ"],
];
const abbreviations=titles.map(([full,short,s],i)=>item(context(full+" "+s+"।","ਅਹੁਦੇ ਦਾ ਸੰਖੇਪ ਰੂਪ ਵਰਤ ਕੇ ਵਾਕ ਕਿਵੇਂ ਲਿਖੋਗੇ?"),
  short+". "+s+"।",[short+", "+s+"।",short+"’ "+s+"।",short+" "+s+"।"],
  `‘${full}’ ਨੂੰ ਛੋਟਾ ਕਰ ਕੇ ‘${short}.’ ਲਿਖਦੇ ਹਾਂ। ਬਿੰਦੀ ਸੰਖੇਪ ਰੂਪ ਦੇ ਤੁਰੰਤ ਪਿੱਛੇ ਲੱਗਦੀ ਹੈ।`,"CP016-TITLE-"+i));

const matching=MARK_USES.flatMap((a,i)=>[2,5].flatMap(step=>{
  const b=MARK_USES[(i+step)%MARK_USES.length]!;
  const c=MARK_USES[(i+step+6)%MARK_USES.length]!;
  const x=label(a.mark),y=label(b.mark),z=label(c.mark);
  if(new Set([x,y,z]).size<3)return [];
  const key=[x,y,z].join(" / ");
  return [item(`1. ${a.usePa}\n2. ${b.usePa}\n3. ${c.usePa}\nਇਨ੍ਹਾਂ ਵਰਤੋਂਵਾਂ ਲਈ ਚਿੰਨ੍ਹ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
    key,[[y,x,z],[z,y,x],[x,z,y]].map(v=>v.join(" / ")),
    `1. ${x} — ${a.usePa}।\n2. ${y} — ${b.usePa}।\n3. ${z} — ${c.usePa}।`,a.id,b.id,c.id)];
}));
const passages=speech.map(([who,q,a],i)=>{
  const first=`${who} ਨੇ ਪੁੱਛਿਆ, “${q}?”`,second=`ਜਵਾਬ ਮਿਲਿਆ, “${a}।”`;
  const badFirst=`${who} ਨੇ ਪੁੱਛਿਆ, “${q}।”`,badSecond=`ਜਵਾਬ ਮਿਲਿਆ, “${a}?”`;
  return item(lines(who+" ਨੇ ਪੁੱਛਿਆ "+q,"ਜਵਾਬ ਮਿਲਿਆ "+a,"ਪਹਿਲਾ ਵਾਕ ਸਿੱਧਾ ਸਵਾਲ ਹੈ ਅਤੇ ਦੂਜਾ ਉਸ ਦਾ ਜਵਾਬ। ਸਹੀ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹਾਂ ਵਾਲਾ ਪੈਰਾ ਚੁਣੋ।"),
    first+" "+second,[badFirst+" "+second,first+" "+badSecond,badFirst+" "+badSecond],
    `‘${q}’ ਸਵਾਲ ਹੈ, ਇਸ ਲਈ ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ ਲੱਗੇਗਾ। ‘${a}’ ਜਵਾਬ ਹੈ, ਇਸ ਲਈ ਡੰਡੀ ਲੱਗੇਗੀ। ਦੋਵੇਂ ਚਿੰਨ੍ਹ ਪੁੱਠੇ ਕਾਮਿਆਂ ਦੇ ਅੰਦਰ ਹਨ।`,"CP016-SP-"+i);
});
const paragraphEdits=clauses.map(([a,b],i)=>{
  const [name,request]=calls[i]!;
  const story=`${a}; ${b}।`, appeal=`${name}, ${request}।`;
  const badStory=`${a}, ${b}।`,badAppeal=`${name} ${request}।`;
  const join=(x:string,y:string)=>i%2?y+" "+x:x+" "+y;
  return item(lines(i%2?name+" "+request:a+" "+b,i%2?a+" "+b:name+" "+request,
    "ਬਿਆਨ ਦੇ ਦੋ ਜੁੜੇ ਖੰਡਾਂ ਵਿਚਕਾਰ ਕਾਮੇ ਤੋਂ ਵੱਧ ਪਰ ਡੰਡੀ ਤੋਂ ਘੱਟ ਠਹਿਰਾਅ ਚਾਹੀਦਾ ਹੈ। ਸੰਬੋਧਨ ਵੀ ਵੱਖਰਾ ਦਿਖਾਉਣਾ ਹੈ। ਸਹੀ ਸੰਪਾਦਨ ਚੁਣੋ।"),
    join(story,appeal),[join(badStory,appeal),join(story,badAppeal),join(badStory,badAppeal)],
    `‘${a}’ ਤੋਂ ਬਾਅਦ ਬਿੰਦੀ-ਕਾਮਾ ਦੋ ਪੂਰੇ ਖੰਡਾਂ ਨੂੰ ਵੱਖ ਕਰਦਾ ਹੈ। ‘${name}’ ਪਿੱਛੋਂ ਕਾਮਾ ਬੇਨਤੀ ਦੀ ਸ਼ੁਰੂਆਤ ਦੱਸਦਾ ਹੈ।`,"CP016-CLAUSE-"+i,"CP016-CALL-"+i);
});
const counts=[...sentences.map(s=>({correct:s.correct,ids:[s.id]})),...paragraphEdits.map(p=>({correct:p.correctAnswer,ids:p.authorityIds}))].map(s=>{
  const marks=s.correct.match(/[।,?!:;.’“”()-]/gu)??[];
  const n=marks.length;
  const choices=[1,2,3,4,5,6].filter(x=>x!==n).sort((a,b)=>Math.abs(a-n)-Math.abs(b-n)).slice(0,3);
  return item(`1. ${s.correct}\nਲੜੀ ਨੰਬਰ ਨੂੰ ਛੱਡ ਕੇ ਹਰ ਲਿਖਿਆ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵੱਖਰਾ ਗਿਣੋ। ਕੁੱਲ ਕਿੰਨੇ ਚਿੰਨ੍ਹ ਹਨ?`,
    String(n),choices.map(String),`ਵਾਕ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ਇਹ ਚਿੰਨ੍ਹ ਹਨ — ${marks.join("  ")}। ਇਨ੍ਹਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ${n} ਹੈ।`,...s.ids);
});
export const practice=[
  ["F10","PUNCTUATION_PAIRED","Hard",paired],
  ["F11","REPAIR_MARK","Medium",repair],
  ["F12","THREE_GAPS","Hard",multi],
  ["F13","DIRECT_INDIRECT","Medium",direct],
  ["F14","QUOTED_SPAN","Medium",speechBounds],
  ["F15","PAUSE_CONTRAST","Hard",pauses],
  ["F16","LIST_LAYOUT","Medium",listLayout],
  ["F17","ADDRESS","Easy",address],
  ["F18","SCOPE_OF_NEGATION","Hard",meaning],
  ["F19","ABBREVIATED_TITLE","Easy",abbreviations],
  ["F20","THREE_WAY_MATCH","Hard",matching],
  ["F21","EDIT_EXCHANGE","Hard",[...passages,...paragraphEdits]],
  ["F22","COUNT_WRITTEN_MARKS","Medium",counts],
] as const;
export const practiceSources=PAIR_CONTEXTS.length+speech.length+lists.length+clauses.length+calls.length+commands.length+titles.length;

