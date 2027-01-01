import { moreVoice } from "./voice-practice";
import { createRng } from "../../../../core/deterministic-rng";
import type { PunjabiDifficulty } from "../../../../core/types";
import { ability, events, verbs, motion } from "./cp022-data";

type Row = { stem:string; choices:string[]; explanation:string; sources:number[] };
type Family = { name:string; difficulty:PunjabiDifficulty; subtype:string; rows:Row[] };
export const cp022: Family[] = [];
const add = (name:string, difficulty:PunjabiDifficulty, subtype:string, build:(i:number)=>Row) =>
  cp022.push({name, difficulty, subtype, rows:Array.from({length:52},(_,i)=>build(i))});
const quote = (s:string) => "‘" + s + "’";
const ask = (s:string,task:string) => "“" + s + "”\n" + task;
const pair = (a:string,b:string) => a + " / " + b;
const compare = (a:string,b:string,task:string) => "1. “" + a + "”\n2. “" + b + "”\n" + task;
const genders = ["ਪੁਲਿੰਗ ਇੱਕਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਇੱਕਵਚਨ","ਪੁਲਿੰਗ ਬਹੁਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਬਹੁਵਚਨ"];
const time = ["ਭੂਤ ਕਾਲ","ਵਰਤਮਾਨ ਕਾਲ","ਭਵਿੱਖ ਕਾਲ"];
const aux = [
  ["ਗਿਆ","ਗਈ","ਗਏ","ਗਈਆਂ"],
  ["ਜਾਂਦਾ ਹੈ","ਜਾਂਦੀ ਹੈ","ਜਾਂਦੇ ਹਨ","ਜਾਂਦੀਆਂ ਹਨ"],
  ["ਜਾਵੇਗਾ","ਜਾਵੇਗੀ","ਜਾਣਗੇ","ਜਾਣਗੀਆਂ"],
];
const activeLabel = "ਕਰਤਰੀ ਵਾਚ", passiveLabel = "ਕਰਮਣੀ ਵਾਚ", impersonalLabel = "ਭਾਵ ਵਾਚ";
const abilityId = (n:number) => n >= 40 ? 668+n-40 : n < 12 ? n+20 : n+120;
const eventId = (n:number) => n >= 120 ? 632+n-120 : n < 20 ? n : n+12;

// Append new examples after the original three 40-row tense groups.
const eventIndex = (t:number,i:number) => i<40 ? t*40+i : 120+t*12+(i-40)%12;
const motionId = (i:number) => i<40 ? 160+i : 680+i-40;
const examples = events.map(([agent,object,gender,v,complement,mode],index) => {
  const t = index<120 ? Math.floor(index/40) : Math.floor((index-120)/12);
  const forms = verbs.find((vs) => vs.some((s) => s === v))!;
  const participle = forms[gender];
  const finite = v + (t===1 ? " ਹੈ" : "");
  const ending = (g:number, tense=t) => forms[g] + " " + aux[tense]![g];
  const tail = ending(gender);
  const role = t===0 ? " ਨੇ " : " ";
  const sentence = (isPassive:boolean, end:string, negative=mode==="negative") =>
    (mode==="ask" ? "ਕੀ " : "") + agent + (isPassive ? " ਵੱਲੋਂ " : role) +
    object + " " + (complement ? complement+" " : "") + (negative ? "ਨਹੀਂ " : "") +
    end + (mode==="ask" ? "?" : "।");
  const active = sentence(false,finite), passive = sentence(true,tail);
  const gap = sentence(true,"___");
  const agreement = quote(object) + " " + genders[gender] + " ਹੈ। " +
    time[t] + " ਵਿੱਚ " + quote(participle) + " ਨਾਲ " + quote(aux[t]![gender]!) + " ਲਾ ਕੇ " + quote(tail) + " ਬਣਦਾ ਹੈ।";
  const focus = "ਇਸ ਵਾਕ ਦਾ ਕਰਤਾ " + quote(agent) + " ਹੈ ਅਤੇ ਕਰਮ " + quote(object) + " ਹੈ।";
  const note = mode==="negative" ? " ਨਾਂਹ ਦਾ ਅਰਥ ਕਾਇਮ ਰੱਖਣ ਲਈ ‘ਨਹੀਂ’ ਵੀ ਰਹੇਗਾ।" :
    mode==="ask" ? " ਸਵਾਲ ਦਾ ਰੂਪ ਕਾਇਮ ਰੱਖਣ ਲਈ ‘ਕੀ’ ਵੀ ਰਹੇਗਾ।" : "";
  const otherTense = (t+1)%3;
  const alternative = t===0 ? forms[gender^2] : t===1 ? forms[6 + (forms[5]===v ? 1 : 0)] : forms[4 + (forms[7]===v ? 1 : 0)] + " ਹੈ";
  return {id:eventId(index),active,passive,tail,gap,agreement,focus,note,object,agent,finite,
    // Hold tense fixed so all four choices test agreement.
    gapChoices:[tail,ending(gender^1),ending(gender^2),ending(gender^3)],
    toPassive:[passive, sentence(true,ending(gender^1)),sentence(true,ending(gender,otherTense)),
      sentence(true,tail,mode!=="negative")],
    toActive:[active,sentence(false,alternative),sentence(false,finite,mode!=="negative"),
      sentence(false,alternative,mode!=="negative")],
  };
});
const skill = ["VOICE_RECOGNITION","VOICE_APPLICATION","VOICE_PAIRED","VOICE_REVERSE","VOICE_SELECT","VOICE_JUDGMENT"];
const tasks = ["ਕਿਰਿਆ ਦਾ ਮੇਲ","ਕਰਮਣੀ ਰੂਪ","ਦੋ ਖ਼ਾਲੀ ਥਾਵਾਂ","ਕਰਤਰੀ ਰੂਪ","ਵਾਚ ਦੀ ਪਛਾਣ","ਵਾਚ ਬਦਲੀ ਦੀ ਪਰਖ"];
const levels: PunjabiDifficulty[] = ["Easy","Medium","Hard","Medium","Easy","Hard"];
const verdicts = ["ਦੋਵੇਂ ਸਹੀ","ਸਿਰਫ਼ ਪਹਿਲੀ ਸਹੀ","ਸਿਰਫ਼ ਦੂਜੀ ਸਹੀ","ਦੋਵੇਂ ਗ਼ਲਤ"];
function family(t:number,k:number) {

  const tense = time[t]!;
  add(tasks[k] + " · " + tense, levels[k]!, skill[k] + (t ? "_"+t : ""), (i) => {
    const at = (n:number) => examples[eventIndex(t,i<40 ? n%40 : n)]!;
    const a=at(i);
    const sources=[a.id];
    if (k===0) return {
      stem:ask(a.gap, "ਕਰਮਣੀ ਵਾਚ ਦਾ ਇਹ ਵਾਕ " + tense + " ਵਿੱਚ ਪੂਰਾ ਕਰੋ।"),
      choices:a.gapChoices, sources, explanation:a.agreement + a.note,
    };
    if (k===1) return {
      stem:ask(a.active,"ਕਾਲ ਤੇ ਅਰਥ ਬਦਲੇ ਬਿਨਾਂ ਕਰਮਣੀ ਵਾਚ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।"),
      choices:a.toPassive, sources,
      explanation:a.focus + " ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ " + quote(a.agent + " ਵੱਲੋਂ") + " ਲਿਖਦੇ ਹਾਂ। " + a.agreement + a.note,
    };
    if (k===2) {
      const b=at(i+7), x=a.gapChoices[1+i%2]!, y=b.gapChoices[2-i%2]!;
      return {stem:compare(a.gap,b.gap,"ਦੋਵੇਂ ਵਾਕ " + tense + " ਦੀ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਪੂਰੇ ਕਰਨ ਲਈ ਕਿਰਿਆਵਾਂ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।"),
        choices:[pair(a.tail,b.tail),pair(x,b.tail),pair(a.tail,y),pair(x,y)],
        sources:[a.id,b.id], explanation:"1. " + a.agreement + "\n2. " + b.agreement};
    }
    if (k===3) return {
      stem:ask(a.passive,"ਕਰਤਾ, ਕਾਲ ਅਤੇ ਅਰਥ ਉਹੀ ਰੱਖਦਿਆਂ ਕਰਤਰੀ ਵਾਚ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।"),
      choices:a.toActive,sources,explanation:a.focus + " " +
        (t===0 ? "ਇਸ ਵਾਕ ਵਿੱਚ ਕਰਤਾ ਨਾਲ ‘ਨੇ’ ਲੱਗਦਾ ਹੈ ਅਤੇ ਕਿਰਿਆ ਦਾ ਮੇਲ ਕਰਮ ਨਾਲ ਹੁੰਦਾ ਹੈ।" :
          "ਇਸ ਵਾਕ ਵਿੱਚ ‘ਵੱਲੋਂ’ ਹਟਾ ਕੇ ਕਿਰਿਆ ਦਾ ਮੇਲ ਕਰਤਾ ਨਾਲ ਕਰਦੇ ਹਾਂ।") +
        " ਸਹੀ ਕਿਰਿਆ ਰੂਪ " + quote(a.finite) + " ਹੈ।" + a.note,
    };
    if (k===4) {
      const active = i%2===0;
      const others = [at(i+3),at(i+9),at(i+19)];
      const list = [active?a.active:a.passive,...others.map((x)=>active?x.passive:x.active)];
      return {stem:chooseLine(list, (active?activeLabel:passiveLabel) + " ਵਾਲਾ ਵਾਕ ਕਿਹੜਾ ਹੈ?",i+t*40),
        choices:lineOptions(i+t*40),
        sources:[a.id,...others.map((x)=>x.id)],
        explanation:a.focus + (active ? " ਇੱਥੇ ਕਰਤਾ ਮੁੱਖ ਹੈ ਤੇ ਕਿਰਿਆ " + quote(a.finite) + " ਹੈ।" :
          " ਕਰਮ ਮੁੱਖ ਹੈ। " + quote(a.tail) + " ਕਰਮਣੀ ਵਾਚ ਦਾ ਰੂਪ ਹੈ।")};
    }
    const b=at(i+13);
    const verdict = createRng("voice"+t+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
    const conversion = (x:typeof a,ok:boolean,wrong:number) => x.active + " → " + x.toPassive[ok?0:wrong];
    const review = (x:typeof a,ok:boolean,wrong:number) => {
      if (ok) return "ਸਹੀ। " + x.agreement + x.note;
      const error = wrong===1 ? "ਕਿਰਿਆ ਦਾ ਲਿੰਗ ਕਰਮ ਨਾਲ ਨਹੀਂ ਮਿਲਦਾ।" :
        wrong===2 ? "ਵਾਚ ਬਦਲਦਿਆਂ ਕਾਲ ਵੀ ਬਦਲ ਗਿਆ ਹੈ।" :
        x.active.includes("ਨਹੀਂ") ? "‘ਨਹੀਂ’ ਹਟਾਉਣ ਨਾਲ ਅਰਥ ਉਲਟ ਗਿਆ ਹੈ।" : "‘ਨਹੀਂ’ ਜੋੜਨ ਨਾਲ ਅਰਥ ਉਲਟ ਗਿਆ ਹੈ।";
      return "ਗ਼ਲਤ। " + error + " ਸਹੀ ਵਾਕ ਹੈ “" + x.passive + "”";
    };
    return {stem:compare(conversion(a,verdict<2,1+i%3),conversion(b,verdict%2===0,1+(i+1)%3),
        "ਕਿਹੜੀ ਵਾਚ ਬਦਲੀ ਵਿੱਚ ਕਾਲ, ਅਰਥ ਅਤੇ ਕਿਰਿਆ ਦਾ ਮੇਲ ਸਹੀ ਹਨ?"),
      choices:[verdicts[verdict]!, ...verdicts.filter((_,j)=>j!==verdict)],sources:[a.id,b.id],
      explanation:"1. " + review(a,verdict<2,1+i%3) + "\n2. " + review(b,verdict%2===0,1+(i+1)%3)};
  });
}

const numbers = ["ਪਹਿਲਾ ਵਾਕ","ਦੂਜਾ ਵਾਕ","ਤੀਜਾ ਵਾਕ","ਚੌਥਾ ਵਾਕ"];
function slot(i:number) {
  return createRng("line:"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
}
function chooseLine(list:string[], task:string,i:number) {
  const lines = list.slice(1);
  lines.splice(slot(i),0,list[0]!);
  return lines.map((s,j)=>(j+1)+". “"+s+"”").join("\n") + "\n" + task;
}
function lineOptions(i:number) {
  return [numbers[slot(i)]!, ...numbers.filter((_,j)=>j!==slot(i))];
}
const whyAbility = (i:number) => {
  const [,meaning,verb] = ability[i]!;
  const timeClue = ability[i]![0].endsWith("ਗਿਆ।") ?
    "‘ਨਹੀਂ ਗਿਆ’ ਦੱਸਦਾ ਹੈ ਕਿ ਉਸ ਵੇਲੇ ਕੰਮ ਨਹੀਂ ਹੋ ਸਕਿਆ।" :
    "‘ਨਹੀਂ ਜਾਂਦਾ’ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਕੰਮ ਕਰਨਾ ਸੰਭਵ ਨਹੀਂ।";
  return "ਇੱਥੇ " + quote(verb) + " ਅਕਰਮਕ ਕਿਰਿਆ ਹੈ। " + timeClue + " ਇਸੇ ਲਈ ਇਹ ਭਾਵ ਵਾਚ ਹੈ। ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ, " + meaning;
};
for (const k of [0,1,2]) family(0,k);
add("ਭਾਵ ਵਾਚ ਨਾਲ ਤੁਲਨਾ","Hard","VOICE_CONTRAST",(i)=>{
  const first = ability[i]![0], second = examples[(i*17)%120]!;
  const isActive = i%2===0, flip = i%4>=2;
  const other = isActive ? second.active : second.passive;
  const label = isActive ? activeLabel : passiveLabel;
  const alt = isActive ? passiveLabel : activeLabel;
  const join = (a:string,b:string) => flip ? pair(b,a) : pair(a,b);
  return {stem:compare(flip?other:first,flip?first:other,"ਦੋਵਾਂ ਵਾਕਾਂ ਦੀ ਵਾਚ ਕ੍ਰਮ ਅਨੁਸਾਰ ਪਛਾਣੋ।"),
    choices:[join(impersonalLabel,label),join(label,impersonalLabel),join(impersonalLabel,alt),join(alt,label)],
    sources:[abilityId(i),second.id], explanation:whyAbility(i) + "\n" + second.focus + " " +
      quote(isActive ? second.finite : second.tail) + " ਇੱਥੇ " + label + " ਦਾ ਰੂਪ ਹੈ।"};
});
for (const k of [3,4,5]) family(0,k);
for (const t of [1,2]) for (let k=0;k<6;k++) family(t,k);
add("ਭਾਵ ਵਾਚ ਦੀ ਪਛਾਣ","Easy","VOICE_IMPERSONAL",(i)=>{
  const refs = [examples[eventIndex(0,i)]!,examples[40+(i+1)%40]!,examples[80+(i+2)%40]!];
  const lines=[ability[i]![0],refs[0]!.passive,refs[1]!.active,refs[2]!.passive];
  return {stem:chooseLine(lines,"ਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ਅਕਰਮਕ ਕਿਰਿਆ ਦਾ ਭਾਵ ਵਾਚ ਵਾਲਾ ਰੂਪ ਹੈ?",120+i),
    choices:lineOptions(120+i),sources:[abilityId(i),...refs.map((r)=>r.id)],explanation:ability[i]![0]+"\n"+whyAbility(i).split(" ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ")[0]!};
});
add("ਭਾਵ ਵਾਚ ਦਾ ਅਰਥ","Medium","VOICE_ABILITY",(i)=>{
  const [sentence,meaning]=ability[i]!;
  const alternate=ability[(i+9)%40]![1];
  const positive = (s:string) => s.replace(" ਨਹੀਂ "," ");
  return {stem:ask(sentence,"ਕਿਹੜਾ ਵਾਕ ਉਸੇ ਵਿਅਕਤੀ, ਸਮੇਂ ਅਤੇ ਸਮਰੱਥਾ ਬਾਰੇ ਉਹੀ ਗੱਲ ਕਹਿੰਦਾ ਹੈ?"),
    choices:[meaning,positive(meaning),alternate,positive(alternate)],
    sources:[abilityId(i),abilityId((i+9)%40)],explanation:whyAbility(i)};
});

const roots = "ਲਿਖ ਲਾ ਬਣਾ ਜਿੱਤ ਕਰ ਪੜ੍ਹ ਵੰਡ ਗਾ ਜਾਂਚ ਤੋੜ ਬਣਵਾ ਕਰਵਾ ਉਸਾਰ ਭੇਜ ਮੰਨ ਖ਼ਰੀਦ ਖੋਲ੍ਹ ਰੱਖ ਚੁਣ ਪਕਾ ਛਾਪ ਸਜਾ ਚਲਾ ਬੀਜ ਧੋ ਕੱਟ ਸੁਣਾ ਸਿਖਾ ਚੁੱਕ ਵੇਚ ਦੇਖ ਖਿੱਚ ਭਰ ਬਦਲ ਲੱਭ ਮਾਪ".split(" ");

// The finite form of ਜਾਣਾ alone cannot determine voice.
const ongoing = ["ਰਿਹਾ ਹੈ","ਰਹੀ ਹੈ","ਰਹੇ ਹਨ","ਰਹੀਆਂ ਹਨ"];
function omitted(i:number) {
  const a=examples[i]!;
  return a.passive.replace(a.agent+" ਵੱਲੋਂ ","");
}
add("ਜਾਣਾ ਅਤੇ ਕਰਮਣੀ ਵਾਚ","Easy","VOICE_MOTION",(i)=>{
  const a=examples[eventIndex(0,i)]!;
  const b=examples[40+(i+3)%40]!, c=examples[80+(i+5)%40]!;
  const lines=[omitted(eventIndex(0,i)),motion[i]!,b.active,c.active];
  return {stem:chooseLine(lines,"ਕਿਹੜਾ ਵਾਕ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਹੈ ਪਰ ਕੰਮ ਕਰਨ ਵਾਲੇ ਦਾ ਨਾਂ ਨਹੀਂ ਦੱਸਦਾ?",160+i),
    choices:lineOptions(160+i),sources:[a.id,motionId(i),b.id,c.id],
    explanation:"“"+omitted(eventIndex(0,i))+"” ਇੱਥੇ " + quote(a.tail) + " ਕਰਮਣੀ ਵਾਚ ਦਾ ਰੂਪ ਹੈ।\n“" + motion[i] +
      "” ਇੱਥੇ ‘ਜਾਣਾ’ ਇੱਕ ਥਾਂ ਤੋਂ ਦੂਜੀ ਥਾਂ ਜਾਣ ਦਾ ਕੰਮ ਦੱਸਦਾ ਹੈ।"};
});
add("ਚੱਲ ਰਹੀ ਕਿਰਿਆ","Medium","VOICE_PROGRESSIVE",(i)=>{
  const [agent,object,g,v,part,mode] = events[eventIndex(1,i)]!;
  const forms=verbs.find((vs)=>vs.some((s)=>s===v))!;
  const base = roots[verbs.indexOf(forms)]!;
  const start = (mode==="ask"?"ਕੀ ":"")+agent;
  const end = mode==="ask"?"?":"।";
  const material=object+" "+(part?part+" ":"");
  const active=start+" "+material+base+" "+ongoing[forms[5]===v?1:0]+end;
  const passive=(j:number)=>start+" ਵੱਲੋਂ "+material+forms[j]+" ਜਾ "+ongoing[j]+end;
  return {stem:ask(active,"ਇਸ ਵੇਲੇ ਚੱਲ ਰਹੇ ਕੰਮ ਦਾ ਭਾਵ ਕਾਇਮ ਰੱਖਦਿਆਂ ਕਰਮਣੀ ਵਾਚ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।"),
    choices:[passive(g),passive(g^1),passive(g^2),examples[eventIndex(1,i)]!.passive],sources:[eventId(eventIndex(1,i))],
    explanation:quote(object)+" "+genders[g]+" ਹੈ। ਚੱਲ ਰਹੇ ਕੰਮ ਲਈ "+quote(forms[g]+" ਜਾ "+ongoing[g])+
      " ਲਿਖਦੇ ਹਾਂ। "+quote(examples[eventIndex(1,i)]!.tail)+" ਆਮ ਤੌਰ ਉੱਤੇ ਹੁੰਦੇ ਕੰਮ ਲਈ ਵਰਤਦੇ ਹਾਂ।"};
});
add("ਕਰਮਣੀ ਵਾਕਾਂ ਦੀ ਗਿਣਤੀ","Hard","VOICE_COUNT",(i)=>{
  const n=createRng("voiceCount-"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
  const a=i<40?(i+11)%40:eventIndex(0,i), b=i<40?40+(i+7)%40:eventIndex(1,i+3), c=i<40?80+(i+17)%40:eventIndex(2,i+7);
  const ids=createRng("which-"+i).shuffle([a,b,c]);
  const lines=ids.map((id,j)=>j<n ? omitted(id) : examples[id]!.active);
  const ordered=createRng("mix-"+i).shuffle([...lines,motion[i]!]);
  const choices=["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"];
  const reasons=ordered.map((line,j)=>{
    const which=lines.indexOf(line);
    if (which===-1) return (j+1)+". ‘ਜਾਣਾ’ ਇੱਥੇ ਥਾਂ ਬਦਲਣ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ।";
    const e=examples[ids[which]!]!;
    return (j+1)+". "+quote(which<n?e.tail:e.finite)+" "+(which<n?passiveLabel:activeLabel)+" ਦਾ ਰੂਪ ਹੈ।";
  });
  return {stem:ordered.map((line,j)=>(j+1)+". “"+line+"”").join("\n")+"\nਕਿੰਨੇ ਵਾਕ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਹਨ?",
    choices:[choices[n]!,...choices.filter((_,j)=>j!==n)],sources:[motionId(i),...ids.map(eventId)],
    explanation:reasons.join("\n")+"\nਕਰਮਣੀ ਵਾਚ ਵਾਲੇ ਵਾਕ — "+choices[n]+"।"};
});
cp022.push(...moreVoice);
