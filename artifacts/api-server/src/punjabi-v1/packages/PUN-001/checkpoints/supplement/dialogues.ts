import { createRng } from "../../../../core/deterministic-rng";
import type { PunjabiDifficulty } from "../../../../core/types";
import { scenes } from "./speech-data";
import { alternatives, settings, venues } from "./dialogue-data";

const modes = [
  ["INTENT","ਬੋਲਾਂ ਦਾ ਭਾਵ","Easy"],
  ["PLACE","ਥਾਂ ਦਾ ਹਵਾਲਾ","Easy"],
  ["INDIRECT","ਸੰਵਾਦ ਤੋਂ ਅਸਿੱਧਾ ਕਥਨ","Medium"],
  ["DIRECT","ਰਿਪੋਰਟ ਤੋਂ ਮੂਲ ਬੋਲ","Medium"],
  ["REVIEW","ਰਿਪੋਰਟ ਵਿੱਚ ਤਬਦੀਲੀ","Hard"],
  ["LINK","ਬੁਲਾਰਾ, ਥਾਂ ਤੇ ਭਾਵ","Hard"],
] as const;
const intent = ["ਖ਼ੁਸ਼ੀ","ਅਫ਼ਸੋਸ","ਸ਼ੁਭ ਇੱਛਾ","ਹੁਕਮ","ਜਾਣਕਾਰੀ ਲਈ ਸਵਾਲ","ਸਾਂਝੇ ਕੰਮ ਦੀ ਸੂਚਨਾ"];
const findings = ["ਬੁਲਾਰਾ ਬਦਲਿਆ ਹੈ।","ਥਾਂ ਬਦਲੀ ਹੈ।","ਘਟਨਾ ਜਾਂ ਕੰਮ ਬਦਲਿਆ ਹੈ।","ਮੂਲ ਗੱਲ ਸਹੀ ਹੈ।"];
const judgments = ["ਦੋਵੇਂ ਗ਼ਲਤ","ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ","ਕੇਵਲ ਦੂਜਾ ਸਹੀ","ਦੋਵੇਂ ਸਹੀ"];
const keyed=(list:string[],k:number)=>[list[k]!,...list.filter((_,j)=>j!==k)];
const at=(n:number)=>settings[n%settings.length]!;
export const dialogueCount=settings.length*6;

export const dialogueFamilies=modes.map(([code,name,level])=>{
  const difficulty:PunjabiDifficulty=level;
  const rows=Array.from({length:dialogueCount},(_,i)=>{
    const kind=Math.floor(i/settings.length);
    const [a,b]=scenes[i]!;
    const friend=["ਜੀਵਨ","ਸੁਖਮਨ","ਨਿਮਰਤ","ਜੁਗਰਾਜ"][i%4]!;
    const rng=createRng("dialogue-"+i);
    const [speaker,listener]=rng.shuffle([a,b]) as [string,string];
    const topic=i%settings.length;
    const location=venues[kind]![topic]!;
    // Compare plausible locations for the same activity. Avoid overlapping
    // place names so a partial match cannot identify both speakers.
    const pool=venues.map(row=>row[topic]!).filter(v=>!v.includes(location)&&!location.includes(v));
    const other=rng.pickOne(pool);
    const [foilA,foilB]=rng.pickDistinct(venues[kind]!.filter(v=>v!==location && v!==other),2) as [string,string];
    const here=kind===5 || (kind!==3 && rng.shuffle([true,false])[0]);
    const pointer=here?"ਇੱਥੇ":"ਉੱਥੇ";
    const placeOf=(who:string)=>((who===speaker)===here?location:other);
    const opening=(who:string,frame:number)=>{
      const place=placeOf(who);
      const line=[
        "ਮੈਂ ਇਸ ਵੇਲੇ "+place+" ਹਾਂ।",
        "ਮੈਂ ਅੱਜ "+place+" ਹਾਂ।",
        "ਹੁਣ ਮੈਂ "+place+" ਹਾਂ।",
        "ਫ਼ੋਨ ਕੱਟਿਆ ਗਿਆ ਸੀ। ਮੈਂ "+place+" ਹਾਂ।",
        "ਅਜੇ ਤੱਕ ਮੈਂ "+place+" ਹੀ ਹਾਂ।",
        "ਮੈਂ ਤਾਂ "+place+" ਹਾਂ।",
        "ਇਸ ਵੇਲੇ ਮੇਰਾ ਟਿਕਾਣਾ "+place+" ਹੈ।",
        "ਮੈਂ "+place+" ਹਾਂ। ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸਾਫ਼ ਆ ਰਹੀ ਹੈ।",
      ][frame]!;
      const extra=kind===5&&who===speaker?" "+friend+" ਵੀ ਮੇਰੇ ਨਾਲ ਹੈ।":"";
      return who+" — “"+line+extra+"”";
    };
    const [one,two]=rng.pickDistinct([0,1,2,3,4,5,6,7],2);
    const intro="ਕਥਨ — ਫ਼ੋਨ ਉੱਤੇ ਗੱਲਬਾਤ\n"+opening(a,one!)+"\n"+opening(b,two!)+"\n";
    const delight=["ਵਾਹ!","ਕਿੰਨਾ ਚੰਗਾ ਲੱਗਿਆ!","ਬੜਾ ਚੰਗਾ ਹੋਇਆ!","ਵਾਹ ਜੀ ਵਾਹ!"][topic%4]!;
    const regretLead=["ਹਾਏ!","ਹਾਏ ਰੱਬਾ!","ਕਿੰਨੇ ਦੁੱਖ ਦੀ ਗੱਲ ਹੈ!","ਬੜਾ ਮਾੜਾ ਹੋਇਆ!"][topic%4]!;
    const wishLead=["ਰੱਬ ਕਰੇ","ਮੇਰੀ ਅਰਦਾਸ ਹੈ ਕਿ","ਮੇਰੀ ਇਹੋ ਦੁਆ ਹੈ ਕਿ","ਕਾਸ਼"][topic%4]!;
    const command=["ਮੇਰੀ ਹਦਾਇਤ ਹੈ,","ਬਿਨਾਂ ਦੇਰੀ ਕੀਤੇ","ਹਦਾਇਤ ਧਿਆਨ ਨਾਲ ਸੁਣੋ,","ਫ਼ੌਰਨ"][topic%4]!;
    const event=(n:number)=>n===i?at(i).slice(1):alternatives[topic]!;
    function words(place:string,n:number){
      const [joy,regret,wish,order,,query,done]=event(n);
      return [delight+" "+place+" "+joy+"।",regretLead+" "+place+" "+regret+"।",
        wishLead+" "+place+" "+wish+"!",command+" "+place+" "+order+"।",
        place+" "+query+"?","ਅਸੀਂ ਦੋਵਾਂ ਨੇ "+place+" "+done+"।"][kind]!;
    }
    function report(who:string,place:string,n:number){
      const [joy,regret,wish,,order,query,done]=event(n);
      const to=who===speaker?listener:speaker;
      return who+" ਨੇ "+[
        "ਖ਼ੁਸ਼ੀ ਪ੍ਰਗਟ ਕੀਤੀ ਕਿ "+place+" "+joy,
        "ਅਫ਼ਸੋਸ ਪ੍ਰਗਟ ਕੀਤਾ ਕਿ "+place+" "+regret,
        "ਇੱਛਾ ਪ੍ਰਗਟ ਕੀਤੀ ਕਿ "+place+" "+wish,
        to+" ਨੂੰ "+place+" "+order+" ਦਾ ਹੁਕਮ ਦਿੱਤਾ",
        to+" ਨੂੰ ਪੁੱਛਿਆ ਕਿ "+place+" "+query,
        "ਦੱਸਿਆ ਕਿ "+who+" ਤੇ "+friend+" ਨੇ "+place+" "+done,
      ][kind]+"।";
    }
    const quote=words(pointer,i);
    const full=intro+speaker+" — “"+quote+"”\n";
    const focus=["‘"+at(i)[1]+"’ ਚੰਗੀ ਖ਼ਬਰ ਹੈ। ਇਸ ਨੂੰ ਸੁਣਾਉਂਦਿਆਂ ਬੁਲਾਰੇ ਨੇ ‘"+delight+"’ ਕਹਿ ਕੇ ਖ਼ੁਸ਼ੀ ਪ੍ਰਗਟ ਕੀਤੀ ਹੈ।","‘"+regretLead+"’ ਤੋਂ ਅਫ਼ਸੋਸ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।",
      "‘"+wishLead+"’ ਵਿੱਚ ਇੱਛਾ ਹੈ, ਘਟਨਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ।","ਬੁਲਾਰਾ ਦੂਜੇ ਵਿਅਕਤੀ ਨੂੰ ਕੰਮ ਕਰਨ ਦਾ ਹੁਕਮ ਦੇ ਰਿਹਾ ਹੈ।",
      "ਬੁਲਾਰਾ ਜਵਾਬ ਜਾਣਨਾ ਚਾਹੁੰਦਾ ਹੈ। ਅਸਿੱਧੇ ਕਥਨ ਵਿੱਚ ਵੀ ਸਵਾਲ ਦਾ ਵਿਸ਼ਾ ਉਹੀ ਰਹਿੰਦਾ ਹੈ।",
      "‘ਅਸੀਂ ਦੋਵਾਂ’ ਵਿੱਚ "+speaker+" ਅਤੇ "+friend+" ਸ਼ਾਮਲ ਹਨ।"][kind]!;
    const anchor=speaker+" "+placeOf(speaker)+" ਹੈ ਤੇ "+listener+" "+placeOf(listener)+" ਹੈ।";
    const why=anchor+" ‘"+pointer+"’ "+(here?"ਬੋਲਣ":"ਸੁਣਨ")+" ਵਾਲੇ ਦੀ ਥਾਂ ਲਈ ਹੈ, ਯਾਨੀ "+location+"।";
    const right=report(speaker,location,i);
    const item=(stem:string,choices:string[],explanation:string)=>({stem,choices,explanation,sources:[scenes.length+i]});
    const alternate=dialogueCount+topic;
    const versions=[kind===5 ? right.replace("ਤੇ "+friend+" ਨੇ","ਤੇ "+listener+" ਨੇ") : report(listener,location,i),report(speaker,other,i),report(speaker,location,alternate),right];
    if(code==="INTENT")return item(full+"ਆਖ਼ਰੀ ਬੋਲਾਂ ਦਾ ਮੁੱਖ ਭਾਵ ਕੀ ਹੈ?",
      [intent[kind]!,...rng.pickDistinct(intent.filter((_,j)=>j!==kind),3)],speaker+" ਦੇ ਬੋਲ “"+quote+"” ਵੱਲ ਧਿਆਨ ਦਿਓ। "+focus);
    if(code==="PLACE")return item(full+"ਆਖ਼ਰੀ ਕਥਨ ਵਿੱਚ ‘"+pointer+"’ ਕਿਹੜੀ ਥਾਂ ਲਈ ਵਰਤਿਆ ਗਿਆ ਹੈ?",
      [location,other,foilA,foilB],why);
    if(code==="INDIRECT"){
      const wrongPerson=(where:string)=>kind===5
        ? report(speaker,where,i).replace("ਤੇ "+friend+" ਨੇ","ਤੇ "+listener+" ਨੇ")
        : report(listener,where,i);
      return item(full+"ਆਖ਼ਰੀ ਗੱਲ ਦਾ ਸਹੀ ਅਸਿੱਧਾ ਕਥਨ ਚੁਣੋ।",[right,wrongPerson(location),report(speaker,other,i),wrongPerson(other)],why+" "+focus+"\n"+right);
    }
    if(code==="DIRECT"){
      const opposite=here?"ਉੱਥੇ":"ਇੱਥੇ";
      return item(intro+"ਆਖ਼ਰੀ ਗੱਲ ਦੀ ਰਿਪੋਰਟ — "+right+"\n"+speaker+" ਦੇ ਮੂਲ ਬੋਲ ਕਿਹੜੇ ਸਨ?",
        [quote,words(opposite,i),words(pointer,alternate),words(opposite,alternate)],focus+" "+why+" ਇਸ ਲਈ ਮੂਲ ਬੋਲ ਸਨ, “"+quote+"”");
    }
    const p=createRng(code+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
    if(code==="REVIEW"){
      const note=[kind===5?focus:"ਆਖ਼ਰੀ ਵਾਕ "+speaker+" ਨੇ ਕਿਹਾ ਸੀ, "+listener+" ਨੇ ਨਹੀਂ।",why,
        "ਦੋਵੇਂ ਵਾਕਾਂ ਵਿੱਚ ਦੱਸੀ ਗੱਲ ਵੱਖਰੀ ਹੈ। ਮੂਲ ਬੋਲ ਸਨ, “"+quote+"”",focus+" "+why][p]!;
      return item(full+"ਰਿਪੋਰਟ — "+versions[p]+"\nਮੂਲ ਕਥਨ ਨਾਲ ਤੁਲਨਾ ਕਰਕੇ ਸਹੀ ਟਿੱਪਣੀ ਚੁਣੋ।",keyed(kind===5?["ਸਾਥੀ ਦਾ ਨਾਂ ਬਦਲਿਆ ਹੈ।",...findings.slice(1)]:findings,p),note+"\nਸਹੀ ਰਿਪੋਰਟ — "+right);
    }
    const first=p&1?speaker:listener;
    const claim=kind===5
      ? "‘ਅਸੀਂ’ ਵਿੱਚ "+speaker+" ਅਤੇ "+(p&1?friend:listener)+" ਸ਼ਾਮਲ ਹਨ।"
      : "ਆਖ਼ਰੀ ਕਥਨ "+first+" ਦਾ ਹੈ।";
    const second=p&2?location:other;
    return item(full+"1. "+claim+"\n2. ਉਸ ਕਥਨ ਵਿੱਚ ‘"+pointer+"’ ਦਾ ਭਾਵ ਹੈ ‘"+second+"’।\nਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?",
      keyed(judgments,p),"ਪਹਿਲਾ "+(p&1?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+(kind===5?focus:"ਆਖ਼ਰੀ ਬੋਲ "+speaker+" ਦੇ ਹਨ।")+"\nਦੂਜਾ "+(p&2?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+why);
  });
  return {name,difficulty,subtype:"DIALOGUE_"+code,rows};
});
