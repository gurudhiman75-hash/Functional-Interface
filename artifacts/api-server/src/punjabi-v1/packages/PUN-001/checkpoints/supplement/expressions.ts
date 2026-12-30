import { createRng } from "../../../../core/deterministic-rng";
import { categories, examples } from "./expression-data";
import { scenes } from "./speech-data";
import { dialogueCount } from "./dialogues";
const start = scenes.length + dialogueCount;
const quote = (i:number) => scenes[i]![0]+" ਨੇ ਕਿਹਾ, “"+examples[i]![0]+"! "+examples[i]![1]+"।”";
const modes = [
  ["CONTEXT","ਵਿਸਮਕ ਦੀ ਕਿਸਮ","Easy"],
  ["QUOTE","ਸਿੱਧੇ ਕਥਨ ਦੇ ਚਿੰਨ੍ਹ","Medium"],
  ["PAIR","ਦੋ ਕਥਨਾਂ ਦਾ ਭਾਵ","Hard"],
] as const;

export const expressionFamilies = modes.map(([subtype,name,difficulty])=>({
  subtype:"SPEECH_"+subtype,name,difficulty,
  rows:examples.map(([word,line,cue],i)=>{
    const rng=createRng("CP024-"+subtype+"-"+i);
    const sources=[start+i];
    const a=Math.floor(i/8);
    const label=categories[a]!;
    const reason=explain(word,cue);
    if(subtype==="CONTEXT")return {
      stem:"ਕਥਨ — "+quote(i)+"\nਇਸ ਕਥਨ ਵਿੱਚ ‘"+word+"!’ ਕਿਸ ਕਿਸਮ ਦਾ ਵਿਸਮਕ ਹੈ?",
      choices:[label,...rng.shuffle(categories.filter((_,k)=>k!==a)).slice(0,3)],sources,
      explanation:reason+" ਇਸ ਲਈ ਇਹ "+label+" ਵਿਸਮਕ ਹੈ।",
    };
    if(subtype==="QUOTE"){
      const speaker=scenes[i]![0]+" ਨੇ ਕਿਹਾ";
      return {
        stem:"ਕਥਨ — "+speaker+" "+word+" "+line+"\nਮੂਲ ਬੋਲਾਂ ਨੂੰ ਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਰੱਖ ਕੇ ਵਿਸਮਕ ਪਿੱਛੇ ਠੀਕ ਚਿੰਨ੍ਹ ਲਾਓ।",
        choices:[quote(i),speaker+", “"+word+"? "+line+"।”",
          speaker+", "+word+"! “"+line+"।”",speaker+", "+word+"? “"+line+"।”"],sources,
        explanation:"‘"+word+"’ ਵੀ ਬੁਲਾਰੇ ਦੇ ਆਪਣੇ ਬੋਲਾਂ ਦਾ ਹਿੱਸਾ ਹੈ। ਪੁੱਠੇ ਕਾਮੇ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਖੁੱਲ੍ਹਦੇ ਹਨ। "+reason+" ਇਸ ਦੇ ਪਿੱਛੇ ਵਿਸਮਕ ਚਿੰਨ੍ਹ (!) ਲੱਗਦਾ ਹੈ।",
      };
    }
    const j=8*((a+1+i%8)%categories.length)+(i+1)%8;
    const b=Math.floor(j/8);
    const other=(k:number)=>rng.shuffle(categories.map((_,n)=>n).filter(n=>n!==k))[0]!;
    const c=other(a);
    const d=other(b);
    const pair=(x:number,y:number)=>categories[x]+" ਤੇ "+categories[y];
    return {
      stem:"ਕਥਨ — "+quote(i)+"\n"+quote(j)+"\nਦੋਵਾਂ ਵਿਸਮਕਾਂ ਦੀਆਂ ਕਿਸਮਾਂ ਬੋਲਣ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
      choices:[pair(a,b),pair(c,d),pair(a,d),pair(c,b)],sources:[start+i,start+j],
      explanation:"ਪਹਿਲਾ ਕਥਨ — "+reason+" ਦੂਜਾ ਕਥਨ — "+explain(examples[j]![0],examples[j]![2])+" ਇਸ ਲਈ ਸਹੀ ਕ੍ਰਮ "+pair(a,b)+" ਹੈ।",
    };
  }),
}));

function explain(word:string,cue:string){
  if(cue.endsWith(" ਹੈ"))return "‘"+word+"!’ ਕਹਿ ਕੇ "+cue+"। ਸਧਾਰਨ ਸੰਬੋਧਨ ਪਿੱਛੇ ਆਮ ਤੌਰ ’ਤੇ ਕਾਮਾ ਲੱਗਦਾ ਹੈ। ਇੱਥੇ ਭਾਵ ਜ਼ੋਰ ਨਾਲ ਪ੍ਰਗਟ ਹੋਣ ਕਰਕੇ ਵਿਸਮਕ ਚਿੰਨ੍ਹ ਲੱਗਦਾ ਹੈ।";
  const verb=/(ਦੁੱਖ|ਮਾਣ|ਆਦਰ|ਸਤਿਕਾਰ)$/.test(cue)?"ਝਲਕਦਾ":"ਝਲਕਦੀ";
  return "‘"+word+"!’ ਵਿੱਚੋਂ "+cue+" "+verb+" ਹੈ।";
}
