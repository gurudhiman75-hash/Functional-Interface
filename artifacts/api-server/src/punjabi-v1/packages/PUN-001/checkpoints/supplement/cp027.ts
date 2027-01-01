import { createRng } from "../../../../core/deterministic-rng";

// Subject NP, object NP and verbal group. Only overt, unmarked objects.
export const examples27 = [
 ["ਮੇਰੀ ਛੋਟੀ ਭੈਣ","ਰੰਗੀਨ ਤਸਵੀਰਾਂ","ਬਣਾ ਰਹੀ ਹੈ"],
 ["ਪਿੰਡ ਦੇ ਕਿਸਾਨ","ਕਣਕ ਦੀ ਫ਼ਸਲ","ਵੱਢ ਰਹੇ ਹਨ"],
 ["ਸਾਡੇ ਸਕੂਲ ਦੀ ਟੀਮ","ਪਹਿਲਾ ਮੈਚ","ਖੇਡ ਰਹੀ ਹੈ"],
 ["ਮੇਰੇ ਦਾਦਾ ਜੀ","ਪੁਰਾਣੀਆਂ ਕਹਾਣੀਆਂ","ਸੁਣਾਉਂਦੇ ਹਨ"],
 ["ਜਮਾਤ ਦੇ ਬੱਚੇ","ਨਵੀਂ ਕਵਿਤਾ","ਪੜ੍ਹ ਰਹੇ ਹਨ"],
 ["ਸਾਡੀ ਗੁਆਂਢਣ","ਊਨੀ ਕੋਟੀ","ਬੁਣ ਰਹੀ ਹੈ"],
 ["ਦੋ ਮਜ਼ਦੂਰ","ਇੱਟਾਂ ਦੀ ਕੰਧ","ਉਸਾਰ ਰਹੇ ਹਨ"],
 ["ਮੇਰੀ ਮਾਂ","ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ","ਬਣਾ ਰਹੀ ਹੈ"],
 ["ਪਿੰਡ ਦਾ ਡਾਕੀਆ","ਸਰਕਾਰੀ ਚਿੱਠੀਆਂ","ਵੰਡ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰਾ ਵੱਡਾ ਭਰਾ","ਪੰਜਾਬੀ ਅਖ਼ਬਾਰ","ਪੜ੍ਹਦਾ ਹੈ"],
 ["ਸਕੂਲ ਦਾ ਮਾਲੀ","ਗੁਲਾਬ ਦੇ ਬੂਟੇ","ਲਾ ਰਿਹਾ ਹੈ"],
 ["ਤਿੰਨ ਵਿਦਿਆਰਥਣਾਂ","ਵਿਗਿਆਨ ਦਾ ਮਾਡਲ","ਬਣਾ ਰਹੀਆਂ ਹਨ"],
 ["ਮੇਰਾ ਦੋਸਤ","ਲੋਕ ਗੀਤ","ਗਾਉਂਦਾ ਹੈ"],
 ["ਪਿੰਡ ਦੀ ਪੰਚਾਇਤ","ਨਵੀਂ ਸੜਕ","ਬਣਵਾ ਰਹੀ ਹੈ"],
 ["ਮੇਰੀ ਮਾਸੀ","ਨਿੰਬੂ ਦਾ ਅਚਾਰ","ਪਾਉਂਦੀ ਹੈ"],
 ["ਛੋਟੇ ਬੱਚੇ","ਕਾਗਜ਼ ਦੀਆਂ ਕਿਸ਼ਤੀਆਂ","ਬਣਾ ਰਹੇ ਹਨ"],
 ["ਬੱਸ ਦਾ ਕੰਡਕਟਰ","ਸਵਾਰੀਆਂ ਦੀਆਂ ਟਿਕਟਾਂ","ਕੱਟ ਰਿਹਾ ਹੈ"],
 ["ਸਾਡੇ ਘਰ ਦਾ ਕੁੱਤਾ","ਸੁੱਕੀ ਰੋਟੀ","ਖਾ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰੀ ਸਹੇਲੀ","ਪੰਜਾਬੀ ਨਾਵਲ","ਲਿਖ ਰਹੀ ਹੈ"],
 ["ਦੁਕਾਨ ਦਾ ਮਾਲਕ","ਪੁਰਾਣਾ ਹਿਸਾਬ","ਜਾਂਚ ਰਿਹਾ ਹੈ"],
 ["ਸੰਗੀਤ ਦੇ ਅਧਿਆਪਕ","ਨਵੀਂ ਧੁਨ","ਸਿਖਾ ਰਹੇ ਹਨ"],
 ["ਦੋ ਕੁੜੀਆਂ","ਲਾਲ ਪਤੰਗ","ਉਡਾ ਰਹੀਆਂ ਹਨ"],
 ["ਸਾਡਾ ਪਰਿਵਾਰ","ਨਵਾਂ ਘਰ","ਖ਼ਰੀਦ ਰਿਹਾ ਹੈ"],
 ["ਨਾਟਕ ਦੇ ਕਲਾਕਾਰ","ਆਪਣੇ ਸੰਵਾਦ","ਦੁਹਰਾ ਰਹੇ ਹਨ"],
 ["ਇੱਕ ਚਿੜੀ","ਘਾਹ ਦੇ ਤੀਲੇ","ਚੁਗ ਰਹੀ ਹੈ"],
 ["ਮੇਰੇ ਚਾਚਾ ਜੀ","ਗੰਨੇ ਦਾ ਰਸ","ਵੇਚਦੇ ਹਨ"],
 ["ਪਿੰਡ ਦੇ ਨੌਜਵਾਨ","ਮੈਦਾਨ ਦਾ ਕੂੜਾ","ਚੁੱਕ ਰਹੇ ਹਨ"],
 ["ਨਵਾਂ ਦਰਜ਼ੀ","ਸਕੂਲ ਦੀਆਂ ਵਰਦੀਆਂ","ਸਿਉਂ ਰਿਹਾ ਹੈ"],
 ["ਗਲੀ ਦੇ ਬੱਚੇ","ਰੇਤ ਦੇ ਘਰ","ਬਣਾ ਰਹੇ ਹਨ"],
 ["ਮੇਰੀ ਨਾਨੀ","ਪੁਰਾਣੀਆਂ ਫੁਲਕਾਰੀਆਂ","ਸੰਭਾਲ ਰਹੀ ਹੈ"],
 ["ਸਾਡੀ ਅਧਿਆਪਕਾ","ਗਣਿਤ ਦਾ ਸਵਾਲ","ਸਮਝਾ ਰਹੀ ਹੈ"],
 ["ਤਜਰਬੇਕਾਰ ਮਿਸਤਰੀ","ਲੱਕੜ ਦਾ ਦਰਵਾਜ਼ਾ","ਬਣਾ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰਾ ਭਤੀਜਾ","ਸਾਈਕਲ ਦੀ ਚੇਨ","ਚੜ੍ਹਾ ਰਿਹਾ ਹੈ"],
 ["ਪਿੰਡ ਦੀਆਂ ਔਰਤਾਂ","ਵਿਆਹ ਦੇ ਗੀਤ","ਗਾ ਰਹੀਆਂ ਹਨ"],
 ["ਇੱਕ ਕਿਸਾਨ","ਹਰਾ ਚਾਰਾ","ਕੱਟ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰੀ ਭਰਜਾਈ","ਮੱਕੀ ਦੀ ਰੋਟੀ","ਪਕਾ ਰਹੀ ਹੈ"],
 ["ਦੋ ਭਰਾ","ਫਲਾਂ ਦੀ ਦੁਕਾਨ","ਚਲਾਉਂਦੇ ਹਨ"],
 ["ਸਾਡੀ ਜਮਾਤ","ਨਵਾਂ ਨਾਟਕ","ਤਿਆਰ ਕਰ ਰਹੀ ਹੈ"],
 ["ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ","ਇਤਿਹਾਸ ਦੀਆਂ ਕਿਤਾਬਾਂ","ਖ਼ਰੀਦ ਰਹੇ ਹਨ"],
 ["ਮੇਰਾ ਮਿੱਤਰ","ਨਵਾਂ ਸਾਈਕਲ","ਚਲਾ ਰਿਹਾ ਹੈ"],
 ["ਹਲਵਾਈ ਦਾ ਪੁੱਤਰ","ਗਰਮ ਜਲੇਬੀਆਂ","ਤਲ ਰਿਹਾ ਹੈ"],
 ["ਸਾਡਾ ਗੁਆਂਢੀ","ਪੁਰਾਣਾ ਮਕਾਨ","ਢਾਹ ਰਿਹਾ ਹੈ"],
 ["ਦੋ ਚਿੱਤਰਕਾਰ","ਪੰਛੀਆਂ ਦੇ ਚਿੱਤਰ","ਬਣਾ ਰਹੇ ਹਨ"],
 ["ਮੇਰੀ ਧੀ","ਆਪਣਾ ਬਸਤਾ","ਚੁੱਕ ਰਹੀ ਹੈ"],
 ["ਦਫ਼ਤਰ ਦਾ ਕਲਰਕ","ਛੁੱਟੀ ਦੀਆਂ ਅਰਜ਼ੀਆਂ","ਪੜ੍ਹ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰੀ ਚਾਚੀ","ਤਾਜ਼ੀਆਂ ਸਬਜ਼ੀਆਂ","ਖ਼ਰੀਦ ਰਹੀ ਹੈ"],
 ["ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀ","ਭਾਰਤ ਦਾ ਨਕਸ਼ਾ","ਬਣਾ ਰਹੇ ਹਨ"],
 ["ਸਕੂਲ ਦਾ ਚੌਕੀਦਾਰ","ਮੁੱਖ ਦਰਵਾਜ਼ਾ","ਖੋਲ੍ਹ ਰਿਹਾ ਹੈ"],
 ["ਨਿੱਕਾ ਬੱਚਾ","ਰੰਗੀਨ ਗੁਬਾਰੇ","ਗਿਣ ਰਿਹਾ ਹੈ"],
 ["ਮੇਰੀ ਭੂਆ","ਕੱਪੜੇ ਦੇ ਥੈਲੇ","ਬਣਾਉਂਦੀ ਹੈ"],
 ["ਖੇਤ ਦਾ ਮਾਲਕ","ਝੋਨੇ ਦੀ ਪਨੀਰੀ","ਬੀਜ ਰਿਹਾ ਹੈ"],
 ["ਪਿੰਡ ਦੇ ਬਜ਼ੁਰਗ","ਪੁਰਾਣੇ ਕਿੱਸੇ","ਸੁਣਾ ਰਹੇ ਹਨ"],
 ["ਸ਼ਹਿਰ ਦੇ ਵਪਾਰੀ","ਸਰਦੀਆਂ ਦੇ ਕੱਪੜੇ","ਵੇਚ ਰਹੇ ਹਨ"],
 ["ਮੇਰੀ ਵੱਡੀ ਭੈਣ","ਸਕੂਲ ਦੀ ਫ਼ੀਸ","ਭਰ ਰਹੀ ਹੈ"],
 ["ਇੱਕ ਮੁੰਡਾ","ਮਿੱਟੀ ਦਾ ਘੜਾ","ਚੁੱਕ ਰਿਹਾ ਹੈ"],
 ["ਸਾਡਾ ਕਪਤਾਨ","ਖਿਡਾਰੀਆਂ ਦੀ ਸੂਚੀ","ਪੜ੍ਹ ਰਿਹਾ ਹੈ"],
 ["ਪਿੰਡ ਦੇ ਕਾਰੀਗਰ","ਬਾਂਸ ਦੀਆਂ ਟੋਕਰੀਆਂ","ਬਣਾਉਂਦੇ ਹਨ"],
 ["ਦੋ ਬੱਚੀਆਂ","ਫੁੱਲਾਂ ਦੇ ਹਾਰ","ਪਰੋ ਰਹੀਆਂ ਹਨ"],
 ["ਮੇਰੇ ਮਾਮਾ ਜੀ","ਪੰਜਾਬੀ ਕਹਾਣੀਆਂ","ਲਿਖਦੇ ਹਨ"],
 ["ਮੇਰੀ ਸਹਿਪਾਠਣ","ਨਵੀਆਂ ਕਾਪੀਆਂ","ਵੰਡ ਰਹੀ ਹੈ"],
] as const;

const modes=[
 ["ROLE","ਨਾਂਵ ਵਾਕੰਸ਼ ਦਾ ਕੰਮ","Easy"],
 ["VERBAL","ਪੂਰਾ ਕਿਰਿਆ ਵਾਕੰਸ਼","Easy"],
 ["OBJECT","ਕਰਮ ਵਜੋਂ ਵਰਤਿਆ ਨਾਂਵ ਵਾਕੰਸ਼","Medium"],
 ["BOUNDARIES","ਵਾਕੰਸ਼ਾਂ ਦੀ ਵੰਡ","Medium"],
 ["CLAIMS","ਦੋ ਕਥਨਾਂ ਦੀ ਪਰਖ","Hard"],
 ["CROSS","ਦੋ ਵਾਕਾਂ ਵਿੱਚੋਂ ਵਾਕੰਸ਼ ਚੁਣਨਾ","Hard"],
] as const;
const verdicts=["ਦੋਵੇਂ ਗ਼ਲਤ","ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ","ਕੇਵਲ ਦੂਜਾ ਸਹੀ","ਦੋਵੇਂ ਸਹੀ"];
const ranks=createRng("CP027-roles").shuffle(examples27.map((_,i)=>i));
const claims=createRng("CP027-claims").shuffle(examples27.map((_,i)=>i));
export const cp027=modes.map(([subtype,name,difficulty])=>({
 subtype,name,difficulty,
 rows:examples27.map(([s,o,v],i)=>{
   const rank=ranks[i]!, line="“"+[s,o,v].join(" ")+"।”\n";
   const head=o.split(" ").at(-1)!;
   const short=v.split(" ").slice(0,-1).join(" ");
   const why="“"+o+" ਕੌਣ "+v+"?” ਇਸ ਸਵਾਲ ਦਾ ਜਵਾਬ ਹੈ ‘"+s+"’।";
   const object="“"+s+" ਕੀ "+v+"?” ਜਵਾਬ ਹੈ ‘"+o+"’। ਇਹ ਪੂਰਾ ਨਾਂਵ ਵਾਕੰਸ਼ ਕਰਮ ਹੈ।";
   const item=(prompt:string,choices:string[],explanation:string)=>({stem:line+prompt,choices,explanation,sources:[i]});
   if(subtype==="ROLE"){
     const subject=rank%2===0;
     return item("ਇਸ ਵਾਕ ਵਿੱਚ ‘"+(subject?s:o)+"’ ਦਾ ਕੀ ਕੰਮ ਹੈ?",
       [subject?"ਕਰਤਾ":"ਕਰਮ",subject?"ਕਰਮ":"ਕਰਤਾ","ਸਮੇਂ ਦਾ ਵੇਰਵਾ","ਥਾਂ ਦਾ ਵੇਰਵਾ"],
       subject ? why+" ਇਸ ਲਈ ਇਹ ਪੂਰਾ ਵਾਕੰਸ਼ ਕਰਤਾ ਹੈ। ‘"+o+"’ ਕਰਮ ਹੈ।"
               : object+" ਇਸ ਵਾਕ ਦਾ ਕਰਤਾ ‘"+s+"’ ਹੈ।");
   }
   if(subtype==="VERBAL")return item("ਮੁੱਖ ਕਿਰਿਆ ਅਤੇ ਸਹਾਇਕ ਕਿਰਿਆ ਸਮੇਤ ਪੂਰਾ ਕਿਰਿਆ ਵਾਕੰਸ਼ ਚੁਣੋ।",
     [v,short,head+" "+v,o+" "+v],"‘"+short+"’ ਨਾਲ ‘"+v.split(" ").at(-1)+"’ ਜੋੜ ਕੇ ਪੂਰਾ ਕਿਰਿਆ ਵਾਕੰਸ਼ ‘"+v+"’ ਬਣਦਾ ਹੈ। ‘"+head+"’ ਤਾਂ ‘"+o+"’ ਦਾ ਹਿੱਸਾ ਹੈ।");
   if(subtype==="OBJECT")return item("ਕਿਹੜਾ ਪੂਰਾ ਨਾਂਵ ਵਾਕੰਸ਼ ਇਸ ਵਾਕ ਵਿੱਚ ਕਰਮ ਵਜੋਂ ਵਰਤਿਆ ਗਿਆ ਹੈ?",
     [o,head,s,o+" "+v],object+" ਸਿਰਫ਼ ‘"+head+"’ ਚੁਣਨ ਨਾਲ ਉਸ ਦਾ ਵੇਰਵਾ ਰਹਿ ਜਾਂਦਾ ਹੈ।");
   if(subtype==="BOUNDARIES"){
     const words=[s,o,v].join(" ").split(" ");
     const a=s.split(" ").length,b=a+o.split(" ").length;
     const split=(l:number,r:number)=>[words.slice(0,l),words.slice(l,r),words.slice(r)].map(w=>w.join(" ")).join(" / ");
     return item("ਕਰਤਾ, ਕਰਮ ਅਤੇ ਕਿਰਿਆ ਵਾਕੰਸ਼ ਦੀ ਸਹੀ ਵੰਡ ਚੁਣੋ।",
       [split(a,b),split(a-1,b),split(a,b-1),split(a-1,b-1)],"‘"+s+"’ ਕਰਤਾ ਹੈ ਤੇ ‘"+o+"’ ਕਰਮ ਹੈ। ਇਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ ‘"+v+"’ ਪੂਰਾ ਕਿਰਿਆ ਵਾਕੰਸ਼ ਹੈ।");
   }
   if(subtype==="CLAIMS"){
     const k=claims[i]!%4;
     return item("1. ‘"+(k&1?s:o)+"’ ਕਰਤਾ ਹੈ।\n2. ‘"+(k&2?v:short)+"’ ਪੂਰਾ ਕਿਰਿਆ ਵਾਕੰਸ਼ ਹੈ।\nਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?",
      [verdicts[k]!,...verdicts.filter((_,n)=>n!==k)],
      "ਪਹਿਲਾ ਕਥਨ "+(k&1?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+why+"\nਦੂਜਾ ਕਥਨ "+(k&2?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। ਪੂਰੀ ਕਿਰਿਆ ‘"+v+"’ ਹੈ।");
   }
   const j=(i+23)%examples27.length,[other,target,action]=examples27[j]!;
   const pair=(x:string,y:string)=>x+" / "+y;
   return {stem:"1. "+line+"2. “"+[other,target,action].join(" ")+"।”\nਪਹਿਲੇ ਵਾਕ ਦਾ ਕਰਮ ਅਤੇ ਦੂਜੇ ਵਾਕ ਦਾ ਕਰਤਾ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
     choices:[pair(o,other),pair(s,other),pair(o,target),pair(s,target)],
     explanation:"ਪਹਿਲਾ ਵਾਕ — "+object+"\nਦੂਜਾ ਵਾਕ — “"+target+" ਕੌਣ "+action+"?” ਜਵਾਬ ‘"+other+"’ ਹੈ। ਇਸ ਲਈ ਇਹ ਕਰਤਾ ਹੈ।",sources:[i,j]};
 }),
}));

import { scenes27, marked27 } from "./phraseContexts";

const moreModes=[
 ["QUALITY","ਗੁਣ ਤੇ ਉਸ ਦੀ ਮਾਤਰਾ","Easy"],
 ["MANNER","ਕੰਮ ਕਰਨ ਦਾ ਢੰਗ","Easy"],
 ["PLACE","ਥਾਂ ਦੱਸਦਾ ਸੰਬੰਧਕੀ ਵਾਕੰਸ਼","Easy"],
 ["INTERROGATIVE","ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ਸਹੀ ਰੂਪ","Easy"],
 ["REDUCE","ਉਪਵਾਕ ਤੋਂ ਵਾਕੰਸ਼","Medium"],
 ["MATCH","ਵਾਕੰਸ਼ ਤੇ ਕੰਮ ਦਾ ਮੇਲ","Medium"],
 ["ODD","ਵੱਖਰੇ ਕੰਮ ਵਾਲਾ ਵਾਕੰਸ਼","Medium"],
 ["REPAIR","ਨਾਂਵ ਵਾਕੰਸ਼ ਦੀ ਸੋਧ","Medium"],
 ["CHANGE","ਇੱਕੋ ਵਾਕੰਸ਼ ਦੇ ਵੱਖਰੇ ਕੰਮ","Hard"],
 ["COUNT","ਵਾਕੰਸ਼ ਤੇ ਉਪਵਾਕ ਦੀ ਗਿਣਤੀ","Hard"],
 ["EXPAND","ਵਾਕੰਸ਼ ਤੋਂ ਉਪਵਾਕ","Hard"],
 ["MARKED","ਕਰਮ ਦੀ ਪਛਾਣ ਤੇ ਸ਼ਬਦ ਕ੍ਰਮ","Hard"],
] as const;
const relations=["ਜਿਹੜਾ","ਜਿਹੜੀ","ਜਿਹੜੇ","ਜਿਹੜੀਆਂ"];
const interrogative=["ਕਿਹੜਾ","ਕਿਹੜੀ","ਕਿਹੜੇ","ਕਿਹੜੀਆਂ"];
const labels=["ਪੁਲਿੰਗ ਇਕਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਇਕਵਚਨ","ਪੁਲਿੰਗ ਬਹੁਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਬਹੁਵਚਨ"];
const ordered=(list:string[],i:number)=>[list[i]!,...list.filter((_,j)=>j!==i)];
const quote=(s:string)=>"“"+s+"।”";
const numbered=(list:string[])=>list.map((s,j)=>(j+1)+". "+s).join("\n");
const roles=["ਕਰਤਾ","ਕਰਮ"];
// Keep legacy source IDs and permutations stable when appending contexts.
const patterns=[...createRng("CP027-pairs").shuffle(Array.from({length:40},(_,i)=>i)),
  ...createRng("CP027-new").shuffle(Array.from({length:12},(_,i)=>i))];
const sceneId=(i:number)=>i<40 ? 60+i : 140+i-40;
const markedId=(i:number)=>i<40 ? 100+i : 152+i-40;
const nearby=(i:number,n:number)=>i<40 ? (i+n)%40 : 40+(i-40+n)%12;
export const extra27=moreModes.map(([subtype,name,difficulty],mode)=>({
 subtype,name,difficulty,
 rows:scenes27.map((record,i)=>{
   const [place,actor,manner,action,adj,noun,g,usage,state]=record as [string,string,string,string,string,string,string,string,string];
   const k=Number(g), cop=k<2?"ਹੈ":"ਹਨ", np=adj+" "+noun;
   const rel=(r:number)=>[relations[r],noun,adj,r<2?"ਹੈ":"ਹਨ"].join(" ");
   const obj=usage.replace("@",np), sub=np+" "+state;
   const sentence=[actor,place,manner,action].join(" ");
   const item=(text:string,prompt:string,choices:string[],explanation:string,sources=[sceneId(i)])=>({
     stem:text+"\n"+prompt,choices,explanation,sources});
   const degree=adj.split(" ")[0]!, quality=adj.split(" ")[1]!;
   const next=(offset:number)=>scenes27[nearby(i,offset)]!;
   const sequence=patterns[i]!%4;
   switch(mode){
    case 0:return item(quote(obj),"‘"+noun+"’ ਨਾਲ ਆਇਆ ਪੂਰਾ ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼ ਚੁਣੋ।",
      [adj,quality,np,quality+" "+noun],[
       "‘"+quality+"’ ਗੁਣ ਦੱਸਦਾ ਹੈ ਤੇ ‘"+degree+"’ ਉਸ ਦੀ ਮਾਤਰਾ। ‘"+noun+"’ ਨਾਂਵ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਕਰਦੇ।",
       "ਸਿਰਫ਼ ‘"+quality+"’ ਚੁਣਨ ਨਾਲ ‘"+degree+"’ ਰਹਿ ਜਾਂਦਾ ਹੈ। ਦੋਵੇਂ ਸ਼ਬਦ ਮਿਲ ਕੇ ‘"+noun+"’ ਦੀ ਵਿਸ਼ੇਸ਼ਤਾ ਦੱਸਦੇ ਹਨ।",
       "‘"+np+"’ ਪੂਰਾ ਨਾਂਵ ਵਾਕੰਸ਼ ਹੈ। ਇਸ ਵਿੱਚੋਂ ਨਾਂਵ ‘"+noun+"’ ਹਟਾ ਕੇ ਦੇਖੋ। ਬਾਕੀ ਦੋ ਸ਼ਬਦ ‘"+adj+"’ ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼ ਹਨ।"
      ][i%3]!);
    case 1:return item(quote(sentence),"ਕਿਹੜਾ ਕਿਰਿਆ ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼ ਕੰਮ ਕਰਨ ਦਾ ਢੰਗ ਦੱਸਦਾ ਹੈ?",
      [manner,place,action,actor],"“"+actor+" ਕਿਵੇਂ "+action+"?” ਜਵਾਬ ਹੈ ‘"+manner+"’। ‘"+place+"’ ਕੰਮ ਦੀ ਥਾਂ ਦੱਸਦਾ ਹੈ।");
    case 2:return item(quote([place,actor,manner,action].join(" ")),"ਥਾਂ ਦੱਸਣ ਵਾਲਾ ਪੂਰਾ ਸੰਬੰਧਕੀ ਵਾਕੰਸ਼ ਚੁਣੋ।",
      [place,place.split(" ").slice(0,-1).join(" "),place+" "+actor,manner],
      "“"+actor+" ਕਿੱਥੇ "+action+"?” ਪੂਰਾ ਜਵਾਬ ਹੈ ‘"+place+"’। ਇਸ ਵਿੱਚ ਅਖੀਰਲਾ ਸ਼ਬਦ ‘"+place.split(" ").at(-1)+"’ ਵੀ ਸ਼ਾਮਲ ਹੈ।");
    case 3:return item("“___ "+noun+" "+state+"?”","ਸਵਾਲ ਪੂਰਾ ਕਰਨ ਲਈ ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਆਵੇਗਾ?",
      ordered(interrogative,k),"ਇੱਥੇ ‘"+noun+"’ "+labels[k]+" ਹੈ। ਇਸ ਨਾਲ ‘"+interrogative[k]+"’ ਵਰਤਾਂਗੇ।\n“"+interrogative[k]+" "+noun+" "+state+"?”");
    case 4:return item("“"+rel(k)+"”","ਇਸ ਉਪਵਾਕ ਨੂੰ ਛੋਟਾ ਕਰਕੇ ਉਹ ਨਾਂਵ ਵਾਕੰਸ਼ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਪੂਰਾ ਅਰਥ ਬਣਿਆ ਰਹੇ।",
      [np,quality+" "+noun,"ਉਹ "+quality+" "+noun,(k<2?"ਇੱਕ ਹੋਰ ":"ਕੁਝ ਹੋਰ ")+quality+" "+noun],
      "ਗੱਲ ‘"+noun+"’ ਦੀ ਹੈ। ‘"+adj+"’ ਨੂੰ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਰੱਖਣ ਨਾਲ ‘"+np+"’ ਬਣਦਾ ਹੈ। ‘"+degree+"’ ਹਟਾਉਣ ਨਾਲ ਗੁਣ ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਰਹਿੰਦੀ।");
    case 5:{
      const units=createRng("match27"+i).shuffle([actor,place,manner]);
      const code=(xs:string[])=>xs.map(x=>units.indexOf(x)+1).join(" / ");
      return item(quote(sentence)+"\n"+numbered(units),"ਕਰਤਾ, ਥਾਂ ਅਤੇ ਢੰਗ ਲਈ ਸਹੀ ਨੰਬਰ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
       [[actor,place,manner],[place,actor,manner],[actor,manner,place],[manner,place,actor]].map(code),
       "ਕੌਣ ਜਾਂ ਕੀ? ‘"+actor+"’। ਕਿੱਥੇ? ‘"+place+"’। ਕਿਵੇਂ? ‘"+manner+"’। ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਨੰਬਰ "+code([actor,place,manner])+" ਹਨ।");
    }
    case 6:{
      const places=[place,next(3)[0]!,next(9)[0]!];
      const groups=createRng("odd27"+i).shuffle([manner,...places]);
      return item(numbered(groups),"ਤਿੰਨ ਵਾਕੰਸ਼ ਥਾਂ ਦੱਸਦੇ ਹਨ। ਕਿਹੜਾ ਵਾਕੰਸ਼ ਕੰਮ ਕਰਨ ਦਾ ਢੰਗ ਦੱਸਦਾ ਹੈ?",
        [manner,...places],"‘"+manner+"’ ਇਸ ਸਵਾਲ ਦਾ ਜਵਾਬ ਹੈ ਕਿ ਕੰਮ ਕਿਵੇਂ ਹੋਇਆ। ‘"+places.join("’, ‘")+"’ ਦੱਸਦੇ ਹਨ ਕਿ ਕੰਮ ਕਿੱਥੇ ਹੋਇਆ।",[sceneId(i),sceneId(nearby(i,3)),sceneId(nearby(i,9))]);
    }
    case 7:{
      const forms=["ਦੂਜਾ","ਦੂਜੀ","ਦੂਜੇ","ਦੂਜੀਆਂ"].map(p=>p+" "+noun);
      return item(quote(usage.replace("@",forms[(k+1+sequence%3)%4]!)),"ਵਾਕ ਵਿੱਚ ‘"+noun+"’ ਨਾਲ ਆਏ ਗ਼ਲਤ ਸ਼ਬਦ ਨੂੰ ਠੀਕ ਕਰਕੇ ਪੂਰਾ ਨਾਂਵ ਵਾਕੰਸ਼ ਚੁਣੋ।",
       ordered(forms,k),"ਇੱਥੇ ‘"+noun+"’ "+labels[k]+" ਹੈ। ਇਸ ਲਈ ‘"+forms[k]+"’ ਲਿਖਾਂਗੇ।\n"+quote(usage.replace("@",forms[k]!)));
    }
    case 8:{
      const first=sequence>>1,second=sequence%2;
      const a=first?obj:sub;
      const b=first!==second?(second?obj:sub):second?"ਕੀ ਤੁਸੀਂ "+np+" "+(noun==="ਸੁਝਾਅ"?"ਸੁਣੇ":["ਵੇਖਿਆ","ਵੇਖੀ","ਵੇਖੇ","ਵੇਖੀਆਂ"][k])+"?":np+" ਕਿੱਥੇ "+cop+"?";
      const both=roles.flatMap(x=>roles.map(y=>x+" / "+y));
      const clue=(r:number,line:string)=>r
        ?"‘"+line.split(np)[0]!.replace("ਕੀ ","").trim()+"’ ਤੋਂ ਕਰਤੇ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਕੀ "+line.split(np)[1]!.trim().replace(/[?]$/,"")+"? ਜਵਾਬ ‘"+np+"’ ਕਰਮ ਹੈ।"
        :"‘"+np+"’ ਬਾਰੇ "+(line.endsWith("?")?"ਪੁੱਛਿਆ ਗਿਆ ਹੈ ਕਿ ਇਹ ਕਿੱਥੇ "+cop:"‘"+state+"’ ਕਿਹਾ ਗਿਆ ਹੈ")+"। ਇਸ ਲਈ ਇਹ ਕਰਤਾ ਹੈ।";
      return item(numbered([quote(a),b.endsWith("?")?"“"+b+"”":quote(b)]),"ਦੋਹਾਂ ਵਾਕਾਂ ਵਿੱਚ ‘"+np+"’ ਦੀ ਭੂਮਿਕਾ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
       ordered(both,sequence),"ਪਹਿਲਾ ਵਾਕ — "+clue(first,a)+"\nਦੂਜਾ ਵਾਕ — "+clue(second,b));
    }
    case 9:{
      const lines=[rel(k),actor+" "+action,"ਜਦੋਂ "+sub,place,manner,np];
      const count=(patterns[nearby(i,11)]!+1)%4;
      const units=createRng("count27"+i).shuffle([...lines.slice(0,count),...createRng("parts"+i).shuffle(lines.slice(3)).slice(0,3-count)]);
      return item(numbered(units),"ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਸ਼ਬਦ ਸਮੂਹ ਉਪਵਾਕ ਹਨ?",
        ordered(["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"],count),
        (count?"‘"+rel(k)+"’ ਵਿੱਚ ‘"+cop+"’ ਕਿਰਿਆ ਹੈ। "+(count>1?"‘"+actor+" "+action+"’ ਵਿੱਚ ਵੀ ਕਰਤਾ ਤੇ ਕਿਰਿਆ ਦੋਵੇਂ ਹਨ। ":"")+(count===3?"‘ਜਦੋਂ’ ਨਾਲ ਸ਼ੁਰੂ ਹੋਇਆ ਸਮੂਹ ਵੀ ਉਪਵਾਕ ਹੈ।":count===1?"ਬਾਕੀ ਦੋਵਾਂ ਸਮੂਹਾਂ ਵਿੱਚ ਪੂਰੀ ਕਿਰਿਆ ਨਹੀਂ ਹੈ।":"ਬਾਕੀ ਰਹਿੰਦੇ ਸਮੂਹ ਵਿੱਚ ਪੂਰੀ ਕਿਰਿਆ ਨਹੀਂ ਹੈ।"):"‘"+units.join("’, ‘")+"’ ਵਿੱਚੋਂ ਕਿਸੇ ਦੀ ਆਪਣੀ ਪੂਰੀ ਕਿਰਿਆ ਨਹੀਂ ਹੈ। ਇਹ ਤਿੰਨੇ ਵਾਕੰਸ਼ ਹਨ।"));
    }
    case 10:{
      const finish=(part:string)=>part+", ਉਹ "+state+"।";
      return item(quote(sub),"‘"+np+"’ ਨੂੰ ਉਪਵਾਕ ਵਿੱਚ ਬਦਲ ਕੇ ਉਹ ਵਾਕ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਮੂਲ ਅਰਥ ਪੂਰਾ ਰਹੇ।",
        [rel(k),rel(k).replace(adj,quality),rel(k).replace(" "+cop," ਨਹੀਂ "+cop),rel(k).replace(adj+" "+cop,"ਪਹਿਲਾਂ "+adj+(k<2?" ਸੀ":" ਸਨ"))].map(finish),
        "‘"+relations[k]+"’ ਦਾ ਸੰਬੰਧ ‘"+noun+"’ ਨਾਲ ਹੈ। ‘"+degree+"’ ਛੱਡਣ ਨਾਲ ਮਾਤਰਾ ਬਦਲ ਜਾਂਦੀ ਹੈ। ਸਹੀ ਉਪਵਾਕ ਹੈ ‘"+rel(k)+"’।");
    }
    default:{
      const [time,location,agent,patient,verb]=marked27[i]! as [string,string,string,string,string];
      const order=[[time,location,agent,patient],[patient,agent,time,location],[location,time,agent,patient],[agent,time,location,patient]][patterns[nearby(i,7)]!%4]!;
      const shortPatient=patient.split(" ").slice(patient.endsWith(" ਜੀ ਨੂੰ")?-3:-2).join(" ");
      const adjacent=order.indexOf(patient);
      const wider=adjacent===0 ? patient+" "+agent : order[adjacent-1]+" "+patient;
      return item(quote([...order,verb].join(" ")),"ਇਸ ਵਾਕ ਵਿੱਚ ਕਰਮ ਵਜੋਂ ਵਰਤਿਆ ਪੂਰਾ ਵਾਕੰਸ਼ ਕਿਹੜਾ ਹੈ?",
       [patient,shortPatient,wider,time.endsWith(" ਨੂੰ")?time:agent],
       "“"+agent+" ਕਿਸ ਨੂੰ "+verb+"?” ਪੂਰਾ ਜਵਾਬ ਹੈ ‘"+patient+"’। ਸਿਰਫ਼ ‘"+shortPatient+"’ ਚੁਣਨ ਨਾਲ ਕਰਮ ਦਾ ਕੁਝ ਵੇਰਵਾ ਰਹਿ ਜਾਂਦਾ ਹੈ। ‘"+time+"’ ਸਮਾਂ ਦੱਸਦਾ ਹੈ।",[markedId(i)]);
    }
   }
 }),
}));
