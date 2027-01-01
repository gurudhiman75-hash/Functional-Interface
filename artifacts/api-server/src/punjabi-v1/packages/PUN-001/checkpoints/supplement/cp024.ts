import { scenes } from "./speech-data";
import type { PunjabiDifficulty } from "../../../../core/types";
import { createRng } from "../../../../core/deterministic-rng";

const days = ["ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨੀਵਾਰ","ਐਤਵਾਰ"];
const labels = ["ਗੱਲ ਦੱਸੀ","ਸਵਾਲ ਪੁੱਛਿਆ","ਬੇਨਤੀ ਕੀਤੀ","ਮਨ੍ਹਾ ਕੀਤਾ"];
const errors = ["ਬੋਲਣ ਤੇ ਸੁਣਨ ਵਾਲੇ ਬਦਲ ਗਏ ਹਨ।","ਦਿਨ ਬਦਲ ਗਿਆ ਹੈ।","ਕੰਮ ਬਦਲ ਗਿਆ ਹੈ।","ਕਥਨ ਦਾ ਭਾਵ ਠੀਕ ਰੱਖਿਆ ਗਿਆ ਹੈ।"];
const verdicts = ["ਕੋਈ ਵੀ ਸਹੀ ਨਹੀਂ","ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ ਹੈ","ਕੇਵਲ ਦੂਜਾ ਸਹੀ ਹੈ","ਦੋਵੇਂ ਸਹੀ ਹਨ"];
const modes = [
  ["ROLE","ਬੁਲਾਰਾ ਅਤੇ ਭਾਵ","Easy"],
  ["DAY","ਸਮੇਂ ਦਾ ਹਵਾਲਾ","Easy"],
  ["REPORT","ਅਸਿੱਧਾ ਕਥਨ","Medium"],
  ["QUOTE","ਸਿੱਧਾ ਕਥਨ","Medium"],
  ["CHECK","ਕਥਨ ਦੀ ਪੜਤਾਲ","Hard"],
  ["PAIR","ਦੋ ਰਿਪੋਰਟਾਂ ਦਾ ਮੁਲਾਂਕਣ","Hard"],
] as const;

// Only the command forms in speech-data are used here.
function reportedAction(action:string) {
  const words=action.split(" ");
  const verb=words.pop()!;
  const irregular:Record<string,string>={"ਲਿਆ":"ਲਿਆਵੇ","ਦੇ":"ਦੇਵੇ","ਲੈ":"ਲਵੇ","ਧੋ":"ਧੋਵੇ","ਜਾ":"ਜਾਵੇ"};
  const form=irregular[verb] ?? (verb.endsWith("ਾ") ? verb+"ਵੇ" : verb+"ੇ");
  return [...words,form].join(" ");
}
export const cp024=modes.map(([id,name,level])=>{
  const difficulty:PunjabiDifficulty=level;
  const rows=scenes.map(([speaker,listener,action,alternative],i)=>{
    const kind=Math.floor(i/24);
    const past=kind<2;
    const base=(i*3+kind)%7;
    const day=days[base]!;
    const offset=i%2===0 ? 0 : past ? -1 : 1;
    const otherOffset=offset===0 ? (past?-1:1) : 0;
    const when=(delta:number)=>days[(base+delta+7)%7]!;
    const relative=(delta:number)=>delta===0?"ਅੱਜ":delta<0?"ਕੱਲ੍ਹ":"ਭਲਕੇ";
    const verb=labels[kind]!;
    const snapshot=(swap=false,delta=offset,task:string=action)=>{
      const [s,l]=swap?[listener,speaker]:[speaker,listener];
      const time=relative(delta);
      const date=when(delta);
      const quote=[
        s+" ਨੇ "+l+" ਨੂੰ ਕਿਹਾ, “ਮੈਂ "+time+" "+task+"।”",
        s+" ਨੇ "+l+" ਨੂੰ ਪੁੱਛਿਆ, “ਕੀ ਤੂੰ "+time+" "+task+"?”",
        s+" ਨੇ "+l+" ਨੂੰ ਕਿਹਾ, “ਕਿਰਪਾ ਕਰਕੇ "+time+" "+task+"।”",
        s+" ਨੇ "+l+" ਨੂੰ ਕਿਹਾ, “"+time+" "+task+"।”",
      ][kind]!;
      const report=[
        s+" ਨੇ "+l+" ਨੂੰ ਦੱਸਿਆ ਕਿ "+s+" ਨੇ "+date+" "+task+"।",
        s+" ਨੇ "+l+" ਨੂੰ ਪੁੱਛਿਆ ਕਿ ਕੀ "+l+" ਨੇ "+date+" "+task+"।",
        s+" ਨੇ "+l+" ਨੂੰ ਬੇਨਤੀ ਕੀਤੀ ਕਿ "+l+" "+date+" "+reportedAction(task)+"।",
        s+" ਨੇ "+l+" ਨੂੰ ਕਿਹਾ ਕਿ "+l+" "+date+" "+reportedAction(task)+"।",
      ][kind]!;
      return {quote,report};
    };
    const {quote,report}=snapshot();
    const variants=[snapshot(true),snapshot(false,otherOffset),snapshot(false,offset,alternative)];
    const timing=offset===0?"‘ਅੱਜ’ ਗੱਲਬਾਤ ਵਾਲਾ ਦਿਨ ਹੀ ਹੈ, ਯਾਨੀ "+day+"।":
      offset<0?"ਕੰਮ ਹੋ ਚੁੱਕਾ ਹੈ। ਇਸ ਲਈ ‘ਕੱਲ੍ਹ’ ਤੋਂ ਭਾਵ "+day+" ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਦਿਨ "+when(offset)+" ਹੈ।":
      "‘ਭਲਕੇ’ ਤੋਂ ਭਾਵ "+day+" ਤੋਂ ਅਗਲਾ ਦਿਨ "+when(offset)+" ਹੈ।";
    const reason=[
      "‘ਮੈਂ’ ਬੋਲਣ ਵਾਲੇ ਲਈ ਵਰਤਿਆ ਗਿਆ ਹੈ। "+speaker+" ਨੇ ਆਪਣੇ ਕੀਤੇ ਕੰਮ ਬਾਰੇ "+listener+" ਨੂੰ ਦੱਸਿਆ ਹੈ।",
      "‘ਤੂੰ’ ਇੱਥੇ "+listener+" ਲਈ ਹੈ। "+speaker+" ਨੇ ਸਵਾਲ ਪੁੱਛਿਆ ਹੈ। ਇਨ੍ਹਾਂ ਬੋਲਾਂ ਤੋਂ ਇਹ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ ਕਿ ਕੰਮ ਹੋਇਆ ਹੈ ਜਾਂ ਨਹੀਂ।",
      "‘ਕਿਰਪਾ ਕਰਕੇ’ ਤੋਂ ਬੇਨਤੀ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। "+speaker+" ਨੇ "+listener+" ਨੂੰ ਕੰਮ ਕਰਨ ਲਈ ਕਿਹਾ।",
      "‘ਨਾ’ ਰੋਕ ਦੱਸਦਾ ਹੈ। "+speaker+" ਨੇ "+listener+" ਨੂੰ ਇਹ ਕੰਮ ਕਰਨ ਤੋਂ ਮਨ੍ਹਾ ਕੀਤਾ।",
    ][kind]!;
    const context="ਹੇਠਲੀ ਗੱਲ "+day+" ਨੂੰ ਕਹੀ ਗਈ ਸੀ।\n";
    const item=(stem:string,choices:string[],explanation:string)=>({stem,choices,explanation,sources:[i]});
    if(id==="ROLE"){
      const contrast=labels[kind^1]!;
      const role=(person:string,intent:string)=>person+" ਨੇ "+intent+"।";
      return item("ਕਥਨ — "+quote+"\nਬੁਲਾਰਾ ਕੌਣ ਹੈ ਤੇ ਉਸ ਦੇ ਬੋਲਾਂ ਦਾ ਕੀ ਭਾਵ ਹੈ?",[role(speaker,verb),role(listener,verb),role(speaker,contrast),role(listener,contrast)],reason);
    }
    if(id==="DAY"){
      const target=kind===0?"ਕੰਮ ਕਿਸ ਦਿਨ ਹੋਇਆ?":kind===1?"ਸਵਾਲ ਕਿਸ ਦਿਨ ਦੇ ਕੰਮ ਬਾਰੇ ਹੈ?":kind===2?"ਬੇਨਤੀ ਅਨੁਸਾਰ ਕੰਮ ਕਿਹੜੇ ਦਿਨ ਕਰਨਾ ਹੈ?":"ਰੋਕ ਅਨੁਸਾਰ ਕਿਹੜੇ ਦਿਨ ਇਹ ਕੰਮ ਨਹੀਂ ਕਰਨਾ?";
      return item(context+quote+"\n"+target,[when(offset),when(otherOffset),when(past?1:-1),when(past?-2:2)],timing+" "+reason);
    }
    // Cross two contrasts at a time so no detail singles out the key by
    // appearing in three choices. Keep one-error variants for diagnosis.
    const contrast=i%3;
    const grid=contrast===0
      ? [snapshot(true),snapshot(false,otherOffset),snapshot(true,otherOffset)]
      : contrast===1
        ? [snapshot(true),snapshot(false,offset,alternative),snapshot(true,offset,alternative)]
        : [snapshot(false,otherOffset),snapshot(false,offset,alternative),snapshot(false,otherOffset,alternative)];
    if(id==="REPORT")return item(context+quote+"\nਦਿਨ ਤੇ ਮੂਲ ਭਾਵ ਕਾਇਮ ਰੱਖਣ ਵਾਲਾ ਅਸਿੱਧਾ ਕਥਨ ਚੁਣੋ।",[report,...grid.map(v=>v.report)],reason+" "+timing+" ਇਸ ਲਈ ਪੂਰਾ ਕਥਨ ਇਸ ਤਰ੍ਹਾਂ ਬਣਦਾ ਹੈ।\n"+report);
    if(id==="QUOTE")return item(context+report+"\nਕਿਹੜੇ ਮੂਲ ਬੋਲ ਇਸੇ ਗੱਲ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ?",[quote,...grid.map(v=>v.quote)],timing+" "+reason+" ਮੂਲ ਬੋਲ ਇਹ ਸਨ।\n"+quote);
    const rng=createRng("speech-"+id+"-"+Math.floor(i/4));
    const pattern=rng.shuffle([0,1,2,3])[i%4]!;
    const ordered=(options:string[])=>[options[pattern]!,...options.filter((_,n)=>n!==pattern)];
    const notes=[
      "ਮੂਲ ਬੋਲ "+speaker+" ਦੇ ਹਨ। ਬਦਲੇ ਕਥਨ ਵਿੱਚ "+listener+" ਨੂੰ ਬੁਲਾਰਾ ਬਣਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
      timing+" ਬਦਲੇ ਕਥਨ ਅਨੁਸਾਰ ਦਿਨ "+when(otherOffset)+" ਬਣਦਾ ਹੈ।",
      "ਮੂਲ ਬੋਲਾਂ ਵਿੱਚ ‘"+action+"’ ਹੈ। ਇਸ ਦੀ ਥਾਂ ‘"+alternative+"’ ਲਿਖਣ ਨਾਲ ਗੱਲ ਬਦਲ ਗਈ।",
      reason+" "+timing,
    ];
    if(id==="CHECK"){
      const test=pattern===3?report:variants[pattern]!.report;
      return item(context+quote+"\nਬਦਲਿਆ ਕਥਨ — "+test+"\nਕਿਹੜੀ ਟਿੱਪਣੀ ਸਹੀ ਹੈ?",ordered(errors),notes[pattern]!+(pattern===3?"":" ਸਹੀ ਕਥਨ ਇਸ ਤਰ੍ਹਾਂ ਹੈ।\n"+report));
    }
    // Two accounts use different wordings even when both are accurate.
    const [u,v]=rng.shuffle([0,1,2]);
    const first=pattern&1?3:u!,second=pattern&2?3:v!;
    const render=(n:number)=>n===3?report:variants[n]!.report;
    const secondText=render(second).replace(" "+when(second===1?otherOffset:offset)+" ", " "+((second===1?otherOffset:offset)===0?"ਉਸੇ ਦਿਨ":past?"ਪਿਛਲੇ ਦਿਨ":"ਅਗਲੇ ਦਿਨ")+" ");
    const shift=(s:string)=>s.replace(/^(\S+) ਨੇ (\S+) ਨੂੰ /u,"$2 ਨੂੰ $1 ਨੇ ");
    return item(context+quote+"\n1. "+render(first)+"\n2. "+shift(secondText)+"\nਮੂਲ ਗੱਲ ਕਿਸ ਕਥਨ ਵਿੱਚ ਕਾਇਮ ਹੈ?",ordered(verdicts),
      "ਪਹਿਲਾ "+(first===3?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+((first===3&&(second===1||second===3))?reason:notes[first])+"\nਦੂਜਾ "+(second===3?"ਸਹੀ":"ਗ਼ਲਤ")+" ਹੈ। "+(second===3?"ਸੁਣਨ ਵਾਲੇ ਦਾ ਨਾਂ ਪਹਿਲਾਂ ਹੈ ਪਰ ‘ਨੇ’ ਨਾਲ ਬੁਲਾਰੇ ਦਾ ਨਾਂ "+speaker+" ਹੀ ਹੈ। "+timing:notes[second]));
  });
  return {name,difficulty,subtype:"REPORTED_SPEECH_"+id,rows};
});
