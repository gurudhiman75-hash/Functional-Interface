import { parts } from "./parts-data";
import { createRng } from "../../../../core/deterministic-rng";

const modes=[
 ["HEAD","ਉਦੇਸ਼ ਦਾ ਮੁੱਖ ਨਾਂਵ","Easy"],
 ["SUBJECT","ਪੂਰਾ ਉਦੇਸ਼","Easy"],
 ["PREDICATE","ਪੂਰਾ ਵਿਧੇਯ","Medium"],
 ["DIVIDE","ਵਾਕ ਦੀ ਵੰਡ","Medium"],
 ["CHECK","ਦੋ ਦਾਅਵਿਆਂ ਦੀ ਪਰਖ","Hard"],
 ["PAIR","ਦੋ ਵਾਕਾਂ ਦੀ ਤੁਲਨਾ","Hard"],
] as const;
const judgments=["ਦੋਵੇਂ ਗ਼ਲਤ","ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ","ਕੇਵਲ ਦੂਜਾ ਸਹੀ","ਦੋਵੇਂ ਸਹੀ"];
const patterns=createRng("CP025-claims").shuffle(parts.map((_,i)=>i%4));
export const cp025=modes.map(([subtype,name,difficulty])=>({
 subtype,name,difficulty,
 rows:parts.map(([m,h,x,v],i)=>{
   const s=m+" "+h,p=x+" "+v;
   const rng=createRng("boundary-"+i);
   const wrongSubject=rng.shuffle([h,s+" "+x])[0]!;
   const wrongPredicate=rng.shuffle([v,h+" "+p])[0]!;
   const line="“"+s+" "+p+"।”\n";
   const item=(task:string,choices:string[],explanation:string)=>({stem:line+task,choices,explanation,sources:[i]});
   const subject="ਗੱਲ ‘"+h+"’ ਬਾਰੇ ਹੈ। ‘"+m+"’ ਵੀ ਉਦੇਸ਼ ਦਾ ਹਿੱਸਾ ਹੈ। ਇਸ ਲਈ ਪੂਰਾ ਉਦੇਸ਼ ‘"+s+"’ ਹੈ।";
   const predicate="‘"+s+"’ ਬਾਰੇ ਜੋ ਕੁਝ ਕਿਹਾ ਗਿਆ ਹੈ, ਉਹ ਸਾਰਾ ਵਿਧੇਯ ਹੈ। ਇਸ ਵਿੱਚ ‘"+x+"’ ਅਤੇ ‘"+v+"’ ਦੋਵੇਂ ਆਉਂਦੇ ਹਨ।";
   const alternatives=(key:string,pool:string[])=>{
     const overlap=(span:string)=>span.split(" ").filter(w=>key.split(" ").includes(w)).length;
     return [key,...rng.shuffle([...new Set(pool)].filter(t=>t!==key))
     .sort((a,b)=>overlap(b)-overlap(a)).slice(0,3)];
   };
   const tokens=(m+" "+x+" "+v).split(" ");
   const lexical=tokens.filter(t=>!["ਨੇ","ਦੇ","ਦਾ","ਦੀ","ਦੀਆਂ","ਹੈ","ਹਨ","ਸੀ","ਸਨ","ਨੂੰ","ਵਿੱਚ","ਉੱਤੇ","ਤੋਂ","ਵੀ","ਨਾਲ","ਤੇ","ਲਈ"].includes(t));
   const wordsForHead=[...new Set([...rng.shuffle(lexical),...tokens])].filter(t=>t!==h);
   if(subtype==="HEAD")return item("ਉਦੇਸ਼ ਦਾ ਮੁੱਖ ਨਾਂਵ ਕਿਹੜਾ ਹੈ?",[h,...wordsForHead.slice(0,3)],"‘"+s+"’ ਵਿੱਚ ਮੁੱਖ ਨਾਂਵ ‘"+h+"’ ਹੈ। ‘"+m+"’ ਇਸ ਦੀ ਪਛਾਣ ਹੋਰ ਸਪਸ਼ਟ ਕਰਦਾ ਹੈ।");
   if(subtype==="SUBJECT")return item("ਪੂਰਾ ਉਦੇਸ਼ ਚੁਣੋ।",alternatives(s,[h,m,s+" "+x,h+" "+x,h+" "+p,p]),subject);
   if(subtype==="PREDICATE")return item("ਕਿਹੜੇ ਭਾਗ ਵਿੱਚ ਪੂਰਾ ਵਿਧੇਯ ਹੈ?",alternatives(p,[v,h+" "+p,x,h+" "+x,s+" "+x,s]),predicate);
   if(subtype==="DIVIDE"){
     const words=parts[i]!.join(" ").split(" ");
     const cuts=words.slice(1).map((_,k)=>k+1).filter(k=>k!==s.split(" ").length);
     const split=(k:number)=>words.slice(0,k).join(" ")+" / "+words.slice(k).join(" ");
     return item("ਉਦੇਸ਼ ਤੇ ਵਿਧੇਯ ਵਿਚਕਾਰ ਵੰਡ ਦਾ ਨਿਸ਼ਾਨ ਕਿੱਥੇ ਠੀਕ ਲੱਗਿਆ ਹੈ?",[s+" / "+p,...createRng("divide"+i).shuffle(cuts).sort((a,b)=>Math.abs(a-s.split(" ").length)-Math.abs(b-s.split(" ").length)).slice(0,3).map(split)],
       "‘"+m+"’ ਨੂੰ ‘"+h+"’ ਨਾਲ ਰੱਖੋ। ‘"+x+"’ ਵਿਧੇਯ ਦਾ ਹਿੱਸਾ ਹੈ। ਇਸ ਲਈ ਵੰਡ ‘"+h+"’ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਹੋਵੇਗੀ।");
   }
   if(subtype==="CHECK"){
     const flags=patterns[i]!;
     return item("1. ਪੂਰਾ ਉਦੇਸ਼ ‘"+(flags&1?s:wrongSubject)+"’ ਹੈ।\n2. ਪੂਰਾ ਵਿਧੇਯ ‘"+(flags&2?p:wrongPredicate)+"’ ਹੈ।\nਕਿਹੜਾ ਨਿਰਣਾ ਸਹੀ ਹੈ?",
       [judgments[flags]!,...judgments.filter((_,k)=>k!==flags)],
       "ਪਹਿਲਾ ਦਾਅਵਾ "+(flags&1?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+subject+"\nਦੂਜਾ ਦਾਅਵਾ "+(flags&2?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+predicate);
   }
   const j=(i+29)%parts.length;
   const [a,b,c,d]=parts[j]!;
   const wrongSecond=rng.shuffle([d,b+" "+c+" "+d])[0]!;
   const pair=(l:string,r:string)=>l+" / "+r;
   return {stem:"1. "+line+"2. “"+parts[j]!.join(" ")+"।”\nਪਹਿਲੇ ਵਾਕ ਦਾ ਪੂਰਾ ਉਦੇਸ਼ ਅਤੇ ਦੂਜੇ ਦਾ ਪੂਰਾ ਵਿਧੇਯ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
     choices:[pair(s,c+" "+d),pair(wrongSubject,wrongSecond),pair(wrongSubject,c+" "+d),pair(s,wrongSecond)],
     explanation:subject+" ਦੂਜੇ ਵਾਕ ਵਿੱਚ ‘"+a+" "+b+"’ ਉਦੇਸ਼ ਹੈ। ਇਸ ਬਾਰੇ ਪੂਰੀ ਗੱਲ ‘"+c+" "+d+"’ ਹੈ।",sources:[i,j]};
 }),
}));
