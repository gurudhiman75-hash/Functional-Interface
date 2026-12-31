import { senses,third } from "./examples";
import type { PunjabiDifficulty } from "../../../../core/types";
import {createRng} from "../../../../core/deterministic-rng";
const data=senses.map(([word,a,b,x,y,nearA,nearB])=>({
  word,a,b,x,y,nearA,nearB,left:x.replace("___",word),right:y.replace("___",word),
}));
const q=(s:string)=>"‘"+s+"’";
const line=(s:string)=>"“"+s+"”";
const pair=(x:string,y:string)=>x+" / "+y;
const get=(i:number)=>data[i%data.length]!;
const four=(a:string,b:string,c:string,d:string)=>[pair(a,b),pair(c,b),pair(a,d),pair(c,d)];
const names=["ਦੋ ਅਰਥ","ਖ਼ਾਲੀ ਥਾਂ","ਸ਼ਬਦਾਂ ਦੀ ਜੋੜੀ","ਪਹਿਲਾ ਪ੍ਰਸੰਗ","ਦੂਜਾ ਪ੍ਰਸੰਗ","ਅਰਥਾਂ ਦਾ ਕ੍ਰਮ","ਗ਼ਲਤ ਵਿਆਖਿਆ","ਦੋ ਵੱਖਰੇ ਸ਼ਬਦ","ਕਥਨਾਂ ਦੀ ਪਰਖ","ਪ੍ਰਸੰਗ ਤੋਂ ਸ਼ਬਦ","ਸ਼ਬਦ ਅਤੇ ਅਰਥ","ਸਹੀ ਜੋੜਾਂ ਦੀ ਗਿਣਤੀ"];
const levels:PunjabiDifficulty[]=["Easy","Medium","Hard","Easy","Easy","Medium","Medium","Hard","Hard","Easy","Medium","Hard"];
// Give the clue before the definition where the contrast is easy to miss.
const clues: Record<string,readonly [string,string]> = {
  "ਹਾਰ": [
    "ਫੁੱਲਾਂ ਨੂੰ ਪਰੋ ਕੇ ਗਲ਼ ਵਿੱਚ ਪਾਇਆ ਜਾਂਦਾ ਹੈ।",
    "ਟੀਮ ਨੇ ਮੰਨਿਆ ਕਿ ਉਹ ਮੁਕਾਬਲਾ ਨਹੀਂ ਜਿੱਤੀ।"
  ],
  "ਕੱਲ੍ਹ": [
    "‘ਆਇਆ ਸੀ’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਘਟਨਾ ਬੀਤ ਚੁੱਕੀ ਹੈ।",
    "‘ਆਵੇਗਾ’ ਦੱਸਦਾ ਹੈ ਕਿ ਘਟਨਾ ਅਜੇ ਵਾਪਰਨੀ ਹੈ।"
  ],
  "ਕੋਟ": [
    "ਸਰਦੀ ਵਿੱਚ ਪਹਿਨਣ ਵਾਲੀ ਚੀਜ਼ ਦੀ ਗੱਲ ਹੈ।",
    "ਰਾਜੇ ਨੇ ਪਹਾੜੀ ਉੱਤੇ ਇੱਕ ਇਮਾਰਤ ਬਣਵਾਈ ਹੈ।"
  ],
  "ਮੂਲ": [
    "ਵਿਆਜ ਤੋਂ ਇਲਾਵਾ ਉਧਾਰ ਲਈ ਰਕਮ ਵੀ ਵਾਪਸ ਕੀਤੀ ਗਈ।",
    "ਗ਼ਲਤਫ਼ਹਿਮੀ ਕਰਕੇ ਝਗੜਾ ਸ਼ੁਰੂ ਹੋਇਆ।"
  ],
  "ਚਾਲ": [
    "ਤੁਰਦੇ ਵਿਅਕਤੀ ਨੂੰ ਉਸ ਦੇ ਕਦਮਾਂ ਤੋਂ ਪਛਾਣਿਆ ਗਿਆ।",
    "ਸ਼ਤਰੰਜ ਵਿੱਚ ਖਿਡਾਰੀ ਆਪਣੀ ਵਾਰੀ ਉੱਤੇ ਮੋਹਰਾ ਚੱਲਦਾ ਹੈ।"
  ],
  "ਘੋੜੀ": [
    "‘ਸਵਾਰ ਹੋਇਆ’ ਤੋਂ ਜਾਨਵਰ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।",
    "‘ਗਾਈ’ ਦੱਸਦਾ ਹੈ ਕਿ ਇੱਥੇ ਵਿਆਹ ਦੇ ਗੀਤ ਦੀ ਗੱਲ ਹੈ।"
  ],
  "ਬਾਗ": [
    "ਮਾਲੀ ਨੇ ਫਲਾਂ ਦੇ ਰੁੱਖ ਲਾਏ ਹਨ।",
    "ਰੇਸ਼ਮੀ ਧਾਗਿਆਂ ਨਾਲ ਕੱਪੜੇ ਉੱਤੇ ਕਢਾਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।"
  ],
  "ਖੰਭ": [
    "ਪੰਛੀ ਉੱਡਣ ਵੇਲੇ ਆਪਣੇ ਦੋਵੇਂ ਖੰਭ ਫੈਲਾਉਂਦਾ ਹੈ।",
    "ਮੋਰ ਦਾ ਝੜਿਆ ਹੋਇਆ ਇੱਕ ਪਰ ਕਿਤਾਬ ਵਿੱਚ ਰੱਖਿਆ ਜਾ ਸਕਦਾ ਹੈ।"
  ],
  "ਬੱਤੀ": [
    "ਰੂੰ ਵੱਟ ਕੇ ਦੀਵੇ ਵਿੱਚ ਪਾਈ ਜਾਂਦੀ ਹੈ।",
    "ਸਵਿੱਚ ਦੱਬਣ ਨਾਲ ਬਿਜਲੀ ਦਾ ਚਾਨਣ ਹੁੰਦਾ ਹੈ।"
  ],
  "ਗੱਲ": [
    "ਕੰਨ ਵਿੱਚ ਕੁਝ ਕਿਹਾ ਗਿਆ ਹੈ।",
    "‘ਪੁਗਾਈ’ ਦੱਸਦਾ ਹੈ ਕਿ ਉਸ ਨੇ ਆਪਣਾ ਬਚਨ ਨਿਭਾਇਆ।"
  ],
  "ਦਮ": [
    "ਧੂੰਏਂ ਕਾਰਨ ਸਾਹ ਲੈਣਾ ਔਖਾ ਹੋ ਗਿਆ।",
    "ਸਬੂਤ ਨੇ ਦਲੀਲ ਨੂੰ ਮਜ਼ਬੂਤ ਕੀਤਾ।"
  ],
  "ਦਾਗ਼": [
    "ਸਾਬਣ ਨਾਲ ਕੱਪੜੇ ਤੋਂ ਨਿਸ਼ਾਨ ਲਹਿ ਸਕਦਾ ਹੈ।",
    "ਬੇਈਮਾਨੀ ਨਾਲ ਇੱਜ਼ਤ ਨੂੰ ਠੇਸ ਪਹੁੰਚਦੀ ਹੈ।"
  ],
  "ਦੰਦ": [
    "ਬੱਚੇ ਦੇ ਮੂੰਹ ਵਿੱਚੋਂ ਦੁੱਧ ਦਾ ਦੰਦ ਟੁੱਟਿਆ ਹੈ।",
    "ਕੰਘੀ ਦੀਆਂ ਨੋਕਾਂ ਵਾਲ ਸੁਲਝਾਉਂਦੀਆਂ ਹਨ।"
  ],
  "ਜੰਗ": [
    "ਦੋ ਦੇਸ਼ ਆਪਸ ਵਿੱਚ ਲੜ ਰਹੇ ਹਨ।",
    "ਨਮੀ ਕਾਰਨ ਲੋਹੇ ਦੀ ਸਤ੍ਹਾ ਬਦਲ ਗਈ।"
  ],
  "ਕੱਪ": [
    "ਇਸ ਵਿੱਚ ਚਾਹ ਪਾਈ ਜਾਂਦੀ ਹੈ।",
    "ਟੀਮ ਨੂੰ ਜਿੱਤ ਦੀ ਨਿਸ਼ਾਨੀ ਮਿਲੀ ਹੈ।"
  ],
  "ਦੀਪ": [
    "‘ਜਗਾਇਆ’ ਸ਼ਬਦ ਚਾਨਣ ਕਰਨ ਵੱਲ ਸੰਕੇਤ ਕਰਦਾ ਹੈ।",
    "ਜ਼ਮੀਨ ਦੇ ਇਸ ਹਿੱਸੇ ਦੁਆਲੇ ਪਾਣੀ ਹੈ।"
  ],
  "ਬਾਤ": [
    "ਰਾਜੇ ਤੇ ਰਾਣੀ ਦੀ ਕਹਾਣੀ ਸੁਣਾਈ ਗਈ ਹੈ।",
    "‘ਬੁੱਝ ਲਈ’ ਦੱਸਦਾ ਹੈ ਕਿ ਬੱਚਿਆਂ ਨੇ ਜਵਾਬ ਲੱਭ ਲਿਆ।"
  ],
  "ਪਹਿਰਾ": [
    "ਸਿਪਾਹੀ ਫਾਟਕ ਕੋਲ ਹੀ ਖੜ੍ਹਾ ਰਿਹਾ।",
    "ਸਿਪਾਹੀ ਵੱਖਰੀਆਂ ਗਲੀਆਂ ਵਿੱਚ ਘੁੰਮ ਰਹੇ ਸਨ।"
  ],
  "ਪਾਸ": [
    "ਖਿਡਾਰੀ ਨੇ ਗੇਂਦ ਆਪਣੇ ਸਾਥੀ ਵੱਲ ਭੇਜੀ।",
    "ਵਿਦਿਆਰਥਣ ਨੇ ਲੋੜੀਂਦੇ ਅੰਕ ਪ੍ਰਾਪਤ ਕਰ ਲਏ।"
  ],
  "ਤਾਪ": [
    "ਸੂਰਜ ਦੀ ਗਰਮੀ ਨਾਲ ਬਰਫ਼ ਪਾਣੀ ਬਣ ਗਈ।",
    "ਡਾਕਟਰ ਬੱਚੇ ਦੇ ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ ਜਾਂਚ ਰਿਹਾ ਹੈ।"
  ],
  "ਸੱਟ": [
    "ਗੋਡੇ ਨੂੰ ਡਿੱਗਣ ਕਾਰਨ ਚੋਟ ਲੱਗੀ ਹੈ।",
    "ਕੌੜੇ ਬੋਲਾਂ ਨਾਲ ਮਨ ਦੁਖਿਆ ਹੈ।"
  ],
  "ਕਲਮ": [
    "ਸਿਆਹੀ ਲਿਖਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
    "ਮਾਲੀ ਟਾਹਣੀ ਤੋਂ ਨਵਾਂ ਬੂਟਾ ਤਿਆਰ ਕਰ ਰਿਹਾ ਹੈ।"
  ],
  "ਗੋਲ": [
    "ਮੇਜ਼ ਦੀ ਸ਼ਕਲ ਦਾ ਵਰਣਨ ਹੈ।",
    "ਖਿਡਾਰਨ ਨੇ ਆਪਣੀ ਟੀਮ ਲਈ ਅੰਕ ਹਾਸਲ ਕੀਤਾ।"
  ],
  "ਘਾਟ": [
    "ਲੋੜ ਮੁਤਾਬਕ ਦੁੱਧ ਨਹੀਂ ਮਿਲ ਰਿਹਾ।",
    "ਲੋਕ ਇਸ਼ਨਾਨ ਕਰਨ ਲਈ ਨਦੀ ਕੋਲ ਗਏ ਹਨ।"
  ],
  "ਛੁੱਟੀ": [
    "ਐਤਵਾਰ ਨੂੰ ਦਫ਼ਤਰ ਦਾ ਕੰਮ ਨਹੀਂ ਹੁੰਦਾ।",
    "ਡਾਕਟਰ ਨੇ ਮਰੀਜ਼ ਨੂੰ ਘਰ ਜਾਣ ਦੀ ਆਗਿਆ ਦਿੱਤੀ।"
  ],
  "ਧਾਰਾ": [
    "ਕਿਸ਼ਤੀ ਪਾਣੀ ਦੇ ਵਹਾਅ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ਜਾ ਰਹੀ ਹੈ।",
    "ਵਕੀਲ ਨੇ ਕਾਨੂੰਨ ਦਾ ਇੱਕ ਖ਼ਾਸ ਹਿੱਸਾ ਪੜ੍ਹਿਆ।"
  ],
  "ਮੁੱਲ": [
    "ਮੰਡੀ ਵਿੱਚ ਅਨਾਜ ਦੀ ਖ਼ਰੀਦ ਵੇਚ ਹੁੰਦੀ ਹੈ।",
    "ਮਿਹਨਤੀ ਵਿਅਕਤੀ ਸਮੇਂ ਨੂੰ ਕੀਮਤੀ ਮੰਨਦਾ ਹੈ।"
  ],
  "ਮੋਹਰ": [
    "ਚਿੱਠੀ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਇਆ ਗਿਆ।",
    "ਖ਼ਜ਼ਾਨੇ ਵਿੱਚੋਂ ਸੋਨੇ ਦੀ ਬਣੀ ਚੀਜ਼ ਮਿਲੀ ਹੈ।"
  ]
};
const why=(i:number,reverse=false)=>{
  const {left,right,a,b,word}=get(i);
  const detail=clues[word];
  const explain=(context:string,meaning:string,side:0|1)=>
    line(context)+" "+(detail?detail[side]+" ਇਸ ਲਈ ":"ਇੱਥੇ ")+q(word)+" ਦਾ ਅਰਥ "+q(meaning)+" ਹੈ।";
  const parts=[explain(left,a,0),explain(right,b,1)];
  return (reverse?parts.reverse():parts).join("\n");
};
export const cp023=names.map((name,k)=>({name,difficulty:levels[k]!,subtype:"MULTIPLE_MEANINGS_"+["RECOGNITION","APPLICATION","PAIRED","FIRST","SECOND","ORDER","ERROR","MATCH","CLAIMS","CLUE","BRIDGE","COUNT"][k],rows:data.map((v,i)=>{
  const j=(i+17)%data.length,u=get(j);
  const item=(stem:string,choices:string[],explanation=why(i),sources=[i])=>({stem,choices,explanation,sources});
  const {word,a,b,x,y,left,right}=v;
  const cue=(t:typeof v)=>q(t.a)+" ਅਤੇ "+q(t.b);
  const two=(m:string,n:string)=>"1. "+m+"\n2. "+n+"\n";
  const others=createRng("senses:"+i+":"+k).pickDistinct(data.filter(t=>t.word!==word&&t.word!==u.word),3);
  const words=[word,...others.map(t=>t.word)];
  if(k===0)return item(cue(v)+" ਦੋਵਾਂ ਲਈ ਕਿਹੜਾ ਇੱਕੋ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?",words);
  if(k===1)return item(two(line(x),line(y))+"ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਇੱਕੋ ਸ਼ਬਦ ਚੁਣੋ।",words,
    "1. "+line(left)+" — "+q(a)+"।\n2. "+line(right)+" — "+q(b)+"।\nਦੋਵਾਂ ਥਾਵਾਂ ਉੱਤੇ "+q(word)+" ਆਵੇਗਾ।");
  if(k===2)return item(two(cue(v),cue(u))+"ਦੋਵਾਂ ਲੜੀਆਂ ਲਈ ਢੁੱਕਵੇਂ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",four(word,u.word,others[0]!.word,others[1]!.word),why(i)+"\n"+why(j),[i,j]);
  if(k===3||k===4){
    const first=k===3;
    return item(line(first?left:right)+"\nਇਸ ਪ੍ਰਸੰਗ ਵਿੱਚ "+q(word)+" ਦਾ ਕੀ ਅਰਥ ਹੈ?",[first?a:b,first?b:a,v.nearA,v.nearB],why(i,!first).split("\n")[0]!+"\n"+q(first?b:a)+" ਵਾਲਾ ਅਰਥ ਇਸ ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਹੈ। "+line(first?right:left));
  }
  const flip=createRng("reverse"+i).shuffle([true,false])[0];
  if(k===5)return item(two(line(flip?right:left),line(flip?left:right))+"ਦੋਵਾਂ ਪ੍ਰਸੰਗਾਂ ਵਿੱਚ "+q(word)+" ਦੇ ਅਰਥ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",[pair(flip?b:a,flip?a:b),pair(flip?a:b,flip?b:a),pair(flip?b:a,flip?v.nearA:v.nearB),pair(flip?v.nearB:v.nearA,flip?a:b)],[flip?right:left,flip?left:right].map((text,index)=>(index+1)+". "+line(text)+" — "+q(word)+" ਦਾ ਭਾਵ "+q((index===0)!==!!flip?a:b)+" ਹੈ।").join("\n"));
  const pos=createRng("claims"+k+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
  const claim=(s:string,w:string,m:string)=>line(s)+" — "+q(w)+" ਦਾ ਅਰਥ "+q(m);
  const labels=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"];
  if(k===6){
    const parts=[u,get(i+31),get(i+47)]; parts.splice(pos,0,v);
    const lines=parts.map((t,n)=>{
      const first=(i+n)%2===0;
      return (n+1)+". "+claim(first?t.left:t.right,t.word,first !== (n===pos)?t.a:t.b);
    });
    const t=parts[pos]!;
    return item(lines.join("\n")+"\nਕਿਹੜਾ ਅਰਥ ਦਿੱਤੇ ਪ੍ਰਸੰਗ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ?",[labels[pos]!,...labels.filter((_,n)=>pos!==n)],labels[pos]+" ਅਰਥ ਗ਼ਲਤ ਹੈ। "+why(data.indexOf(t),(i+pos)%2!==0),[i,j,(i+31)%data.length,(i+47)%data.length]);
  }
  if(k===7)return item(two(line(left),line(u.right))+q(word)+" ਅਤੇ "+q(u.word)+" ਦੇ ਪ੍ਰਸੰਗ ਅਨੁਸਾਰ ਸਹੀ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।",four(a,u.b,b,u.a),"1. "+line(left)+" ਇੱਥੇ "+q(word)+" ਤੋਂ ਭਾਵ "+q(a)+" ਹੈ।\n2. "+line(u.right)+" ਇੱਥੇ "+q(u.word)+" ਦਾ ਅਰਥ "+q(u.b)+" ਹੈ।",[i,j]);
  if(k===9)return item(line(x)+"\nਉਹ ਸ਼ਬਦ ਚੁਣੋ ਜਿਸ ਦਾ ਇੱਕ ਹੋਰ "+(word==="ਅਰਥ"?"ਭਾਵ":"ਅਰਥ")+" "+q(b)+" ਵੀ ਹੈ।",words,line(left)+" ਇੱਥੇ "+q(word)+" ਦਾ ਭਾਵ "+q(a)+" ਹੈ।\nਦੂਜਾ ਅਰਥ "+q(b)+" ਇਸ ਮਿਸਾਲ ਤੋਂ ਸਪਸ਼ਟ ਹੁੰਦਾ ਹੈ। "+line(right));
  if(k===10)return item(two(line(y)+" (ਸੰਕੇਤ — "+b+")",line(u.left))+"ਪਹਿਲੀ ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸ਼ਬਦ ਅਤੇ ਦੂਜੇ ਪ੍ਰਸੰਗ ਵਿੱਚ "+q(u.word)+" ਦਾ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।",four(word,u.a,others[0]!.word,u.b),"ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ "+q(word)+" ਦਾ ਭਾਵ "+q(b)+" ਹੈ।\nਦੂਜੇ ਵਾਕ ਵਿੱਚ "+q(u.word)+" ਦਾ ਭਾਵ "+q(u.a)+" ਹੈ।",[i,j]);
  if(k===11){
    const group=[v,u,get(i+61)];
    const mask=createRng("number"+i).shuffle([0,1,2]).slice(0,pos);
    const lines=group.map((t,n)=>(n+1)+". "+claim(n===1?t.left:t.right,t.word,mask.includes(n)===(n===1)?t.a:t.b));
    const nums=["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"];
    return item(lines.join("\n")+"\nਕਿੰਨੇ ਪ੍ਰਸੰਗਾਂ ਵਿੱਚ ਅਰਥ ਸਹੀ ਦਿੱਤਾ ਗਿਆ ਹੈ?",[nums[pos]!,...nums.filter((_,n)=>n!==pos)],group.map((t,n)=>(n+1)+". "+(mask.includes(n)?"ਸਹੀ। ":"ਗ਼ਲਤ। ")+line(n===1?t.left:t.right)+" ਇੱਥੇ "+q(t.word)+" ਦਾ ਅਰਥ "+q(n===1?t.a:t.b)+" ਹੈ।").join("\n"),[i,j,(i+61)%data.length]);
  }
  const verdict=["ਦੋਵੇਂ ਸਹੀ","ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ","ਕੇਵਲ ਦੂਜਾ ਸਹੀ","ਦੋਵੇਂ ਗ਼ਲਤ"];
  return item(two(claim(right,word,pos<2?b:a),claim(u.left,u.word,pos%2===0?u.a:u.b))+"ਪ੍ਰਸੰਗ ਅਨੁਸਾਰ ਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?",[verdict[pos]!,...verdict.filter((_,n)=>n!==pos)],"1. "+(pos<2?"ਸਹੀ। ":"ਗ਼ਲਤ। ")+q(word)+" ਇੱਥੇ "+q(b)+" ਦੇ ਅਰਥ ਵਿੱਚ ਹੈ।\n2. "+(pos%2===0?"ਸਹੀ। ":"ਗ਼ਲਤ। ")+q(u.word)+" ਇੱਥੇ "+q(u.a)+" ਦੇ ਅਰਥ ਵਿੱਚ ਹੈ।",[i,j]);
})}));

for(const [k,name] of ["ਤੀਜਾ ਅਰਥ","ਤਿੰਨ ਪ੍ਰਸੰਗ","ਤਿੰਨ ਅਰਥਾਂ ਦਾ ਕ੍ਰਮ"].entries()){
  const difficulty:PunjabiDifficulty=k===0?"Easy":k===1?"Medium":"Hard";
  cp023.push({name,difficulty,subtype:"MEANING_TRIPLE_"+k,rows:third.map(([i,context,c],n)=>{
    const {word,a,b,left,right}=get(i);
    const extra=get(i+43);
    const explanation=line(context)+" ਇੱਥੇ "+q(word)+" ਦਾ ਭਾਵ "+q(c)+" ਹੈ।\nਇਸੇ ਸ਼ਬਦ ਦੇ ਦੋ ਹੋਰ ਅਰਥ ਹਨ — "+q(a)+" ਤੇ "+q(b)+"।";
    const sources=[i];
    if(k===0)return {stem:line(context)+"\nਇੱਥੇ "+q(word)+" ਦਾ ਕਿਹੜਾ ਅਰਥ ਢੁੱਕਦਾ ਹੈ?",choices:[c,a,b,get(i).nearA],explanation,sources};
    if(k===1)return {stem:[get(i).x,get(i).y,context.split(" ").map(token=>token===word?"___":token).join(" ")].map((l,j)=>(j+1)+". "+line(l)).join("\n")+"\nਤਿੰਨਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਕਿਹੜਾ ਇੱਕੋ ਸ਼ਬਦ ਢੁੱਕਦਾ ਹੈ?",choices:[word,extra.word,get(i+73).word,get(i+94).word],explanation:[left,right,context].map((text,j)=>(j+1)+". "+line(text)+" — "+q([a,b,c][j]!)).join("\n"),sources};
    const order=createRng("triple"+n).shuffle([0,1,2]);
    const lines=order.map((j,z)=>(z+1)+". "+line([left,right,context][j]!));
    const orderedWhy=order.map((j,h)=>(h+1)+". "+line([left,right,context][j]!)+" ਇੱਥੇ "+q(word)+" ਦਾ ਭਾਵ "+q([a,b,c][j]!)+" ਹੈ।").join("\n");
    const [x,y,z]=order.map(j=>[a,b,c][j]!);
    return {stem:lines.join("\n")+"\nਤਿੰਨਾਂ ਪ੍ਰਸੰਗਾਂ ਵਿੱਚ "+q(word)+" ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।",choices:[[x,y,z],[x,z,y],[z,y,x],[y,x,z]].map(r=>r.join(" / ")),explanation:orderedWhy,sources};
  })});
}

// Each passage contrasts two occurrences. Ask about the specified sentence.
export const passages:readonly (readonly [string,string,string,number])[]=[
 ["ਹਾਰ","ਟੀਮ ਨੇ ਹਾਰ ਮੰਨ ਲਈ। ਫਿਰ ਵੀ ਪਿੰਡ ਵਾਸੀਆਂ ਨੇ ਕਪਤਾਨ ਨੂੰ ਫੁੱਲਾਂ ਦਾ ਹਾਰ ਪਾਇਆ।","ਫੁੱਲ ਪਾਉਣ ਦੀ ਗੱਲ ਹੋ ਰਹੀ ਹੈ।",0],
 ["ਕੱਲ੍ਹ","ਕੱਲ੍ਹ ਮੀਂਹ ਪਿਆ ਸੀ। ਮਾਲੀ ਨੇ ਕਿਹਾ ਕਿ ਕੱਲ੍ਹ ਉਹ ਬੂਟੇ ਲਾਵੇਗਾ।","‘ਪਿਆ ਸੀ’ ਬੀਤੇ ਸਮੇਂ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ।",0],
 ["ਚਾਲ","ਬਜ਼ੁਰਗ ਦੀ ਚਾਲ ਹੌਲੀ ਸੀ। ਸ਼ਤਰੰਜ ਖੇਡਦਿਆਂ ਉਸ ਨੇ ਪਹਿਲੀ ਚਾਲ ਬੜੀ ਛੇਤੀ ਚੱਲੀ।","ਸ਼ਤਰੰਜ ਦੀ ਵਾਰੀ ਦਾ ਜ਼ਿਕਰ ਹੈ।",1],
 ["ਅੰਕ","ਸਕੂਲ ਦੇ ਰਸਾਲੇ ਦਾ ਨਵਾਂ ਅੰਕ ਆਇਆ। ਇਸ ਵਿੱਚ ਹਰ ਜੇਤੂ ਦੇ ਪ੍ਰੀਖਿਆ ਦੇ ਅੰਕ ਵੀ ਛਪੇ ਸਨ।","ਰਸਾਲੇ ਦੇ ਪ੍ਰਕਾਸ਼ਨ ਦੀ ਗੱਲ ਹੈ।",1],
 ["ਪੱਤਾ","ਖਿੜਕੀ ਰਾਹੀਂ ਰੁੱਖ ਦਾ ਪੱਤਾ ਅੰਦਰ ਆ ਡਿੱਗਿਆ। ਹਵਾ ਨਾਲ ਤਾਸ਼ ਦਾ ਪੱਤਾ ਵੀ ਉੱਡ ਗਿਆ।","ਤਾਸ਼ ਦੀ ਗੁੱਟੀ ਦਾ ਜ਼ਿਕਰ ਹੈ।",1],
 ["ਅੱਡਾ", "ਤਰਖਾਣ ਨੇ ਆਪਣਾ ਅੱਡਾ ਸਾਫ਼ ਕੀਤਾ। ਫਿਰ ਉਹ ਪੁੱਛਣ ਲੱਗਾ ਕਿ ਬੱਸਾਂ ਦਾ ਅੱਡਾ ਕਿੱਥੇ ਹੈ।", "ਤਰਖਾਣ ਉਸ ਥਾਂ ਦਾ ਪਤਾ ਪੁੱਛਦਾ ਹੈ ਜਿੱਥੋਂ ਬੱਸ ਮਿਲੇਗੀ।", 0],
 ["ਸੂਈ","ਮੈਂ ਘੜੀ ਦੀ ਸੂਈ ਵੱਲ ਵੇਖਿਆ। ਫਿਰ ਕਮੀਜ਼ ਦਾ ਬਟਨ ਲਾਉਣ ਲਈ ਸੂਈ ਚੁੱਕੀ।","ਬਟਨ ਲਾਉਣ ਲਈ ਸਿਲਾਈ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।",0],
 ["ਗੱਲ", "ਸਮੇਂ ਸਿਰ ਆ ਕੇ ਉਸ ਨੇ ਆਪਣੀ ਗੱਲ ਪੁਗਾਈ। ਫਿਰ ਉਸ ਨੇ ਮੇਰੇ ਕੰਨ ਵਿੱਚ ਇੱਕ ਗੱਲ ਕਹੀ।", "ਸਮੇਂ ਸਿਰ ਆ ਕੇ ਉਸ ਨੇ ਦਿੱਤਾ ਬਚਨ ਨਿਭਾਇਆ।", 1],
 ["ਭਾਰ","ਮੈਂ ਤੱਕੜੀ ਉੱਤੇ ਬੋਰੀ ਦਾ ਭਾਰ ਤੋਲਿਆ। ਕਰਜ਼ਾ ਲਾਹ ਕੇ ਮਨ ਦਾ ਭਾਰ ਵੀ ਲਹਿ ਗਿਆ।","ਕਰਜ਼ਾ ਮੁੱਕਣ ਨਾਲ ਚਿੰਤਾ ਦੂਰ ਹੋਈ।",1],
 ["ਜੋੜ","ਅਧਿਆਪਕ ਨੇ ਦੋ ਅੰਕਾਂ ਦਾ ਜੋੜ ਪੁੱਛਿਆ। ਫਿਰ ਉਸ ਨੇ ਚਿੱਤਰ ਵਿੱਚ ਗੋਡੇ ਦਾ ਜੋੜ ਦਿਖਾਇਆ।","ਅੰਕ ਜਮ੍ਹਾਂ ਕਰਨੇ ਹਨ।",0],
 ["ਲਹਿਰ","ਤੱਟ ਉੱਤੇ ਇੱਕ ਲਹਿਰ ਆ ਕੇ ਟੁੱਟੀ। ਨੇੜੇ ਹੀ ਲੋਕ ਸਫ਼ਾਈ ਦੀ ਲਹਿਰ ਚਲਾ ਰਹੇ ਸਨ।","ਲੋਕ ਮਿਲ ਕੇ ਸਫ਼ਾਈ ਮੁਹਿੰਮ ਚਲਾ ਰਹੇ ਹਨ।",1],
 ["ਗੋਲ","ਬੱਚੇ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਸਨ। ਉਹ ਕੱਲ੍ਹ ਦੇ ਮੈਚ ਵਿੱਚ ਹੋਏ ਆਖ਼ਰੀ ਗੋਲ ਦੀ ਗੱਲ ਕਰ ਰਹੇ ਸਨ।","ਮੇਜ਼ ਦੀ ਬਣਤਰ ਦੱਸੀ ਗਈ ਹੈ।",0],
 ["ਕਲਮ","ਮਾਲੀ ਨੇ ਕਲਮ ਨਾਲ ਗੁਲਾਬ ਦਾ ਨਾਂ ਲਿਖਿਆ। ਫਿਰ ਉਸ ਨੇ ਗੁਲਾਬ ਦੀ ਕਲਮ ਮਿੱਟੀ ਵਿੱਚ ਲਾਈ।","ਮਿੱਟੀ ਵਿੱਚ ਨਵਾਂ ਬੂਟਾ ਉਗਾਉਣਾ ਹੈ।",1],
 ["ਸੰਗ","ਉਸ ਨੂੰ ਸਭਾ ਵਿੱਚ ਬੋਲਦਿਆਂ ਸੰਗ ਆਉਂਦੀ ਸੀ। ਮਿੱਤਰਾਂ ਦੇ ਸੰਗ ਨੇ ਉਸ ਦਾ ਹੌਸਲਾ ਵਧਾਇਆ।","ਸਭਾ ਵਿੱਚ ਬੋਲਣ ਤੋਂ ਝਿਜਕ ਸੀ।",1],
 ["ਗੇੜਾ", "ਮੁਰੰਮਤ ਮਗਰੋਂ ਪੱਖੇ ਨੇ ਇੱਕ ਗੇੜਾ ਪੂਰਾ ਕੀਤਾ। ਮਿਸਤਰੀ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਭਲਕੇ ਫਿਰ ਗੇੜਾ ਮਾਰੇਗਾ।", "ਮਿਸਤਰੀ ਮੁੜ ਆਉਣ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ।", 0],
 ["ਮੁਖ", "ਗੁਫ਼ਾ ਦਾ ਮੁਖ ਪੱਥਰਾਂ ਨਾਲ ਬੰਦ ਸੀ। ਯਾਤਰੀ ਦੇ ਮੁਖ ਉੱਤੇ ਚਿੰਤਾ ਦਿਸ ਰਹੀ ਸੀ।", "ਪੱਥਰਾਂ ਨੇ ਗੁਫ਼ਾ ਦਾ ਰਸਤਾ ਰੋਕਿਆ ਹੋਇਆ ਸੀ।", 1],
];
cp023.push({name:"ਪੈਰੇ ਵਿੱਚ ਅਰਥ",difficulty:"Hard",subtype:"MEANING_PASSAGE",rows:passages.map(([word,text,why,target],n)=>{
  const i=data.findIndex(t=>t.word===word);
  if(i<0) throw Error("Missing passage headword "+word);
  const t=get(i),answer=target?t.b:t.a;
  return {stem:line(text)+"\n"+(n%2===0?"ਦੂਜੇ":"ਪਹਿਲੇ")+" ਵਾਕ ਵਿੱਚ "+q(word)+" ਦਾ ਅਰਥ ਚੁਣੋ।",choices:[answer,target?t.a:t.b,t.nearA,t.nearB],explanation:why+" ਇਸ ਲਈ "+q(word)+" ਦਾ ਅਰਥ "+q(answer)+" ਹੈ।",sources:[i]};
})});
