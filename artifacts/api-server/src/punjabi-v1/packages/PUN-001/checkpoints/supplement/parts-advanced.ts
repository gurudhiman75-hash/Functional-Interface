import { createRng } from "../../../../core/deterministic-rng";
import { parts } from "./parts-data";
import { settings25 } from "./parts-scenes";

const names=["ਮੀਨਾ","ਰੂਪਾ","ਕਿਰਨ","ਸੀਮਾ","ਰਾਣੀ","ਜਸਲੀਨ","ਸਿਮਰਨ","ਨੀਤੂ","ਪੂਜਾ","ਸੋਨੀਆ","ਨਵਦੀਪ","ਰੀਤ","ਬਾਣੀ","ਮਨਪ੍ਰੀਤ","ਅਮਨਦੀਪ","ਗੁਰਲੀਨ"];
const modes=[
 ["JOINT","ਸਾਂਝਾ ਉਦੇਸ਼","Easy"],
 ["LISTENER","ਹੁਕਮੀ ਵਾਕ ਦਾ ਲੁਪਤ ਉਦੇਸ਼","Easy"],
 ["FRONT","ਬਦਲੇ ਹੋਏ ਸ਼ਬਦ-ਕ੍ਰਮ ਵਿੱਚ ਉਦੇਸ਼","Medium"],
 ["EXTEND","ਵਿਧੇਯ ਦਾ ਵਿਸਤਾਰ","Medium"],
 ["CLAUSES","ਮੁੱਖ ਤੇ ਅਧੀਨ ਉਪਵਾਕ","Hard"],
 ["CONTRAST","ਹਦਾਇਤ ਅਤੇ ਅਸਲ ਕੰਮ","Hard"],
] as const;
export const advancedParts=modes.map(([subtype,name,difficulty])=>{
 const order=createRng("CP025-"+subtype).shuffle(settings25.map((_,i)=>i));
 return {subtype,name,difficulty,rows:settings25.map(([place,x,v,cmd,y,w,cmd2],i)=>{
   const [a,b,c,d]=createRng("people25-"+i).shuffle(names.slice()) as [string,string,string,string];
   const flags=order[i]!;
   const left=!!(flags&1),right=!!(flags&2);
   const first=left?a:b,second=right?c:d;
   const pair=(l:string,r:string)=>l+" / "+r;
   const item=(text:string,task:string,choices:string[],explanation:string)=>({
     stem:"ਕਥਨ — "+text+"\n"+task,choices,explanation,sources:[parts.length+i]});
   const act=x+" "+v+" ਰਹੀ ਹੈ",other=y+" "+w+" ਰਹੀ ਹੈ";
   const ask=x+" "+cmd,ask2=y+" "+cmd2;
   if(subtype==="JOINT"){
     const join=(l:string,r:string)=>l+" ਤੇ "+r;
     const sentence=(flags&4?place+" ":"")+join(a,b)+" "+x+" "+v+" ਰਹੀਆਂ ਹਨ ਅਤੇ "+join(c,d)+" "+y+" "+w+" ਰਹੀਆਂ ਹਨ।";
     const target=left?x+" "+v:y+" "+w;
     const who=left?join(a,b):join(c,d);
     return item(sentence,"‘"+target+" ਰਹੀਆਂ ਹਨ’ ਵਾਲੇ ਉਪਵਾਕ ਦਾ ਪੂਰਾ ਉਦੇਸ਼ ਕਿਹੜਾ ਹੈ?",
       [who,left?join(c,d):join(a,b),join(a,d),join(c,b)],
       "ਕੌਣ "+target+" ਰਹੀਆਂ ਹਨ? ਜਵਾਬ ਹੈ ‘"+who+"’। ਇੱਥੇ ‘ਤੇ’ ਦੋ ਨਾਂ ਜੋੜਦਾ ਹੈ। ਦੋਵੇਂ ਨਾਂ ਮਿਲ ਕੇ ਇਸ ਉਪਵਾਕ ਦਾ ਉਦੇਸ਼ ਬਣਦੇ ਹਨ।");
   }
   if(subtype==="LISTENER"){
     const listener=left?b:d,speaker=left?a:c,command=left?ask:ask2;
     return item((flags&4?place+" ":"")+a+" ਨੇ "+b+" ਨੂੰ ਕਿਹਾ, “"+ask+"।” "+c+" ਨੇ "+d+" ਨੂੰ ਕਿਹਾ, “"+ask2+"।”",
       "‘"+command+"’ ਵਿੱਚ ‘ਤੁਸੀਂ’ ਲਿਖਿਆ ਨਹੀਂ ਗਿਆ। ਇਹ ਲੁਪਤ ਉਦੇਸ਼ ਕਿਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ?",[listener,...[a,b,c,d].filter(n=>n!==listener)],
       "‘"+command+"’ ਕਹਿਣ ਵਾਲੀ "+speaker+" ਹੈ। ਇਹ ਹਦਾਇਤ "+listener+" ਨੂੰ ਮਿਲੀ ਹੈ। ਇਸ ਲਈ ਲੁਪਤ ਉਦੇਸ਼ ‘ਤੁਸੀਂ’ ਤੋਂ ਭਾਵ "+listener+" ਹੈ।");
   }
   if(subtype==="FRONT"){
     const obj=left?x:y,verb=left?v:w;
     const form=(flags>>2)%4;
     if(form===1){
       const pronoun=right?"ਅਸੀਂ":"ਮੈਂ";
       const end=verb+(right?" ਰਹੇ ਹਾਂ":" ਰਹੀ ਹਾਂ");
       return item("ਅੱਜ "+pronoun+" "+place+" "+obj+" "+end+"।",
         "ਇਸ ਵਾਕ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਉਦੇਸ਼ ਹੈ?",[pronoun,"ਅੱਜ",obj,place],
         "‘ਅੱਜ’ ਸਮਾਂ ਦੱਸਦਾ ਹੈ ਤੇ ‘"+place+"’ ਥਾਂ। ਕੰਮ ਕਰਨ ਵਾਲੇ ਲਈ ‘"+pronoun+"’ ਪੜਨਾਂਵ ਵਰਤਿਆ ਗਿਆ ਹੈ। ਇਸ ਲਈ ‘"+pronoun+"’ ਉਦੇਸ਼ ਹੈ। ਇੱਥੇ ‘"+obj+"’ ਕਰਮ ਹੈ।");
     }
     if(form===2){
       const who=left?a:b;
       return item(x+" "+a+" "+v+" ਰਹੀ ਹੈ ਤੇ "+y+" "+b+" "+w+" ਰਹੀ ਹੈ।",
         "‘"+obj+"’ ਨਾਲ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ ਉਪਵਾਕ ਦਾ ਉਦੇਸ਼ ਚੁਣੋ।",[who,left?b:a,x,y],
         "ਇਸ ਉਪਵਾਕ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਕਰਮ ‘"+obj+"’ ਹੈ। ਆਮ ਸ਼ਬਦ-ਕ੍ਰਮ ਵਿੱਚ ਵਾਕ ਬਣਦਾ ਹੈ, “"+who+" "+obj+" "+verb+" ਰਹੀ ਹੈ।” ਕੰਮ "+who+" ਕਰ ਰਹੀ ਹੈ, ਇਸ ਲਈ ਉਦੇਸ਼ ‘"+who+"’ ਹੈ।");
     }
     const who=left?a:b,task=left?act:other;
     const start=form===3?"ਅੱਜ "+place:place;
     return item(start+" "+a+" "+act+" ਤੇ "+b+" "+other+"।",
       "‘"+task+"’ ਵਾਲੇ ਉਪਵਾਕ ਦਾ ਉਦੇਸ਼ ਕੀ ਹੈ?",[who,left?b:a,form===3?"ਅੱਜ":place,obj],
       "‘"+place+"’ ਥਾਂ ਦੱਸਦਾ ਹੈ। ਕੌਣ "+task+"? ਇਸ ਸਵਾਲ ਦਾ ਜਵਾਬ ‘"+who+"’ ਹੈ। ਇਹੀ ਇਸ ਉਪਵਾਕ ਦਾ ਉਦੇਸ਼ ਹੈ।");
   }
   if(subtype==="EXTEND"){
     const subject=a+" ਤੇ "+b;
     const action=left?x+" "+v:y+" "+w;
     const time=["ਇਸ ਵੇਲੇ","ਅੱਜ","ਹੁਣ","ਸਵੇਰ ਤੋਂ"][flags%4]!;
     const tail=action+" ਰਹੀਆਂ ਹਨ";
     const front=!!(flags&4);
     const full=(front?place+" "+time:time+" "+place)+" "+tail;
     return item(subject+" "+full+"।","ਇਸ ਵਾਕ ਦਾ ਪੂਰਾ ਵਿਧੇਯ ਕਿਹੜਾ ਹੈ?",
       [full,time+" "+tail,place+" "+tail,flags&8?b+" "+full:tail],
       "‘"+subject+"’ ਪੂਰਾ ਉਦੇਸ਼ ਹੈ। ਵਿਧੇਯ ਵਿੱਚ ‘"+time+"’ ਸਮਾਂ ਅਤੇ ‘"+place+"’ ਥਾਂ ਦੱਸਦੇ ਹਨ। ਸਮਾਂ, ਥਾਂ ਤੇ ਕੰਮ ਤਿੰਨੇ ਪੂਰੇ ਵਿਧੇਯ ‘"+full+"’ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।");
   }
   if(subtype==="CLAUSES"){
     const sub=first+" "+x+" "+v+" ਰਹੀ ਸੀ",main=second+" "+y+" "+w+" ਰਹੀ ਸੀ";
     const text=flags&4?main+" ਜਦੋਂ "+sub+"।":"ਜਦੋਂ "+sub+" ਤਾਂ "+main+"।";
     const target=!!(flags&8);
     const answer=target?main:sub;
     return item(text,(target?"ਮੁੱਖ":"ਸਮਾਂ ਦੱਸਣ ਵਾਲੇ ਅਧੀਨ")+" ਉਪਵਾਕ ਵਿੱਚੋਂ ‘ਜਦੋਂ’ ਤੇ ‘ਤਾਂ’ ਨੂੰ ਛੱਡ ਕੇ ਉਦੇਸ਼ ਤੇ ਵਿਧੇਯ ਚੁਣੋ।",
       [pair(target?second:first,answer.slice(answer.indexOf(" ")+1)),pair(target?first:second,(target?sub:main).split(" ").slice(1).join(" ")),pair(first,y+" "+w+" ਰਹੀ ਸੀ"),pair(second,x+" "+v+" ਰਹੀ ਸੀ")],
       "‘ਜਦੋਂ’ ਨਾਲ ਸ਼ੁਰੂ ਹੋਇਆ ਭਾਗ ਸਮਾਂ ਦੱਸਦਾ ਹੈ। ਮੁੱਖ ਗੱਲ ‘"+main+"’ ਹੈ। ਪੁੱਛੇ ਗਏ ਉਪਵਾਕ ਦਾ ਉਦੇਸ਼ ‘"+(target?second:first)+"’ ਹੈ ਤੇ ਵਿਧੇਯ ‘"+answer.slice(answer.indexOf(" ")+1)+"’ ਹੈ।");
   }
   const orderText=(left?b:a)+" ਨੇ "+first+" ਨੂੰ ਕਿਹਾ, “"+ask+"।”";
   const fact=second+" "+place+" "+other+"।";
   return item(flags&4?fact+" "+orderText:orderText+" "+fact,
     "‘"+ask+"’ ਵਿੱਚ ਲੁਪਤ ਉਦੇਸ਼ ਕਿਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ ਅਤੇ ‘"+other+"’ ਦਾ ਉਦੇਸ਼ ਕੌਣ ਹੈ?",
     [pair(first,second),pair(first,first),pair(left?b:a,second),pair(left?b:a,first)],
     (left?b:a)+" ਨੇ ਹਦਾਇਤ ਦਿੱਤੀ ਹੈ। ਹੁਕਮੀ ਵਾਕ ਵਿੱਚ ‘ਤੁਸੀਂ’ ਤੋਂ ਭਾਵ "+first+" ਹੈ। “"+fact+"” ਵਿੱਚ ਕੰਮ "+second+" ਕਰ ਰਹੀ ਹੈ, ਇਸ ਲਈ ਇਸ ਵਾਕ ਦਾ ਉਦੇਸ਼ ‘"+second+"’ ਹੈ।");
 })};
});
