import { verbs } from "./cp022-data";
import { createRng } from "../../../../core/deterministic-rng";
import type { PunjabiDifficulty } from "../../../../core/types";

// Order follows the eight forms in cp022-data. The noun columns are MS, FS, MP and FP.
const roots = "ਲਿਖ ਲਾ ਬਣਾ ਜਿੱਤ ਕਰ ਪੜ੍ਹ ਵੰਡ ਗਾ ਜਾਂਚ ਤੋੜ ਬਣਵਾ ਕਰਵਾ ਉਸਾਰ ਭੇਜ ਮੰਨ ਖ਼ਰੀਦ ਖੋਲ੍ਹ ਰੱਖ ਚੁਣ ਪਕਾ ਛਾਪ ਸਜਾ ਚਲਾ ਬੀਜ ਧੋ ਕੱਟ ਸੁਣਾ ਸਿਖਾ ਚੁੱਕ ਵੇਚ ਦੇਖ ਖਿੱਚ ਭਰ ਬਦਲ ਲੱਭ ਮਾਪ".split(" ");
const objects = [
  ["ਲਿਖ","ਇੱਕ ਸੰਦੇਸ਼","ਇੱਕ ਅਰਜ਼ੀ","ਦੋ ਪੱਤਰ","ਤਿੰਨ ਪੰਗਤੀਆਂ","ਲਿਖੋ"],
  ["ਬਣਾ","ਇੱਕ ਮਾਡਲ","ਇੱਕ ਸੂਚੀ","ਚਾਰ ਖਿਡੌਣੇ","ਦੋ ਕੁਰਸੀਆਂ","ਬਣਾਓ"],
  ["ਪੜ੍ਹ","ਇੱਕ ਪਾਠ","ਇੱਕ ਜੀਵਨੀ","ਤਿੰਨ ਅਧਿਆਇ","ਚਾਰ ਕਹਾਣੀਆਂ","ਪੜ੍ਹੋ"],
  ["ਵੰਡ","ਇੱਕ ਇਨਾਮ","ਇੱਕ ਕਿੱਟ","ਸਾਰੇ ਕੰਬਲ","ਮਠਿਆਈਆਂ","ਵੰਡੋ"],
  ["ਜਾਂਚ","ਇੱਕ ਪਛਾਣ ਪੱਤਰ","ਇੱਕ ਫਾਈਲ","ਦੋ ਦਸਤਾਵੇਜ਼","ਉੱਤਰ-ਪੱਤਰੀਆਂ","ਜਾਂਚੋ"],
  ["ਭੇਜ","ਇੱਕ ਸੱਦਾ ਪੱਤਰ","ਇੱਕ ਤਸਵੀਰ","ਦੋ ਨਮੂਨੇ","ਨਵੀਆਂ ਹਦਾਇਤਾਂ","ਭੇਜੋ"],
  ["ਖ਼ਰੀਦ","ਇੱਕ ਕੰਪਿਊਟਰ","ਇੱਕ ਅਲਮਾਰੀ","ਦੋ ਪੱਖੇ","ਤਿੰਨ ਚਾਦਰਾਂ","ਖ਼ਰੀਦੋ"],
  ["ਖੋਲ੍ਹ","ਮੁੱਖ ਫਾਟਕ","ਇੱਕ ਪੇਟੀ","ਦੋ ਤਾਲੇ","ਸਾਰੀਆਂ ਖਿੜਕੀਆਂ","ਖੋਲ੍ਹੋ"],
  ["ਰੱਖ","ਨੀਲਾ ਬਸਤਾ","ਸਿਆਹੀ ਦੀ ਸ਼ੀਸ਼ੀ","ਦੋ ਗਮਲੇ","ਨਵੀਆਂ ਕਾਪੀਆਂ","ਰੱਖੋ"],
  ["ਚੁਣ","ਇੱਕ ਵਿਸ਼ਾ","ਇੱਕ ਕਵਿਤਾ","ਚਾਰ ਲੇਖ","ਤਿੰਨ ਟੀਮਾਂ","ਚੁਣੋ"],
  ["ਪਕਾ","ਇੱਕ ਪਰੌਂਠਾ","ਖੀਰ","ਦੋ ਪਰੌਂਠੇ","ਦੋ ਰੋਟੀਆਂ","ਪਕਾਓ"],
  ["ਛਾਪ","ਇੱਕ ਪਰਚਾ","ਇੱਕ ਪੁਸਤਿਕਾ","ਸੌ ਕਾਰਡ","ਦੋ ਸੂਚਨਾਵਾਂ","ਛਾਪੋ"],
  ["ਸਜਾ","ਪੰਡਾਲ","ਦੁਕਾਨ","ਦੋ ਕਮਰੇ","ਤਿੰਨ ਝਾਕੀਆਂ","ਸਜਾਓ"],
  ["ਧੋ","ਇੱਕ ਰੁਮਾਲ","ਇੱਕ ਚਾਦਰ","ਸਾਰੇ ਭਾਂਡੇ","ਦੋ ਵਰਦੀਆਂ","ਧੋਵੋ"],
  ["ਕੱਟ","ਇੱਕ ਕੇਕ","ਇੱਕ ਰੱਸੀ","ਚਾਰ ਨਿੰਬੂ","ਸਾਰੀਆਂ ਸਬਜ਼ੀਆਂ","ਕੱਟੋ"],
  ["ਸੁਣਾ","ਇੱਕ ਚੁਟਕਲਾ","ਇੱਕ ਲੋਕ-ਕਥਾ","ਦੋ ਪ੍ਰਸੰਗ","ਤਿੰਨ ਬੁਝਾਰਤਾਂ","ਸੁਣਾਓ"],
  ["ਚੁੱਕ","ਇੱਕ ਪੱਥਰ","ਇੱਕ ਟੋਕਰੀ","ਦੋ ਬਕਸੇ","ਸਾਰੀਆਂ ਬੋਰੀਆਂ","ਚੁੱਕੋ"],
  ["ਵੇਚ","ਇੱਕ ਟਰੈਕਟਰ","ਇੱਕ ਮੱਝ","ਤਿੰਨ ਘੜੇ","ਦੋ ਗੱਡੀਆਂ","ਵੇਚੋ"],
  ["ਖਿੱਚ","ਇੱਕ ਚਿੱਤਰ","ਇੱਕ ਲਕੀਰ","ਦੋ ਚਿੱਤਰ","ਚਾਰ ਲਾਈਨਾਂ","ਖਿੱਚੋ"],
  ["ਭਰ","ਇੱਕ ਘੜਾ","ਇੱਕ ਬੋਤਲ","ਦੋ ਫਾਰਮ","ਤਿੰਨ ਬਾਲਟੀਆਂ","ਭਰੋ"],
  ["ਬਦਲ","ਇੱਕ ਬਲਬ","ਪੁਰਾਣੀ ਤਾਰ","ਦੋ ਟਾਇਰ","ਖ਼ਰਾਬ ਟੂਟੀਆਂ","ਬਦਲੋ"],
  ["ਲੱਭ","ਇੱਕ ਪਤਾ","ਗੁਆਚੀ ਚਾਬੀ","ਦੋ ਸਬੂਤ","ਤਿੰਨ ਗ਼ਲਤੀਆਂ","ਲੱਭੋ"],
  ["ਮਾਪ","ਕਮਰੇ ਦਾ ਤਾਪਮਾਨ","ਸੜਕ ਦੀ ਲੰਬਾਈ","ਦੋ ਕੋਣ","ਦੋ ਕੰਧਾਂ ਦੀਆਂ ਉਚਾਈਆਂ","ਮਾਪੋ"],
  ["ਲਾ","ਇੱਕ ਬੂਟਾ","ਇੱਕ ਮੋਹਰ","ਚਾਰ ਪੋਸਟਰ","ਦੋ ਫੱਟੀਆਂ","ਲਾਓ"],
] as const;
const limits = [
  ["ਤੁਰਿਆ","ਤੁਰ","ਲੰਮੇ ਸਫ਼ਰ ਮਗਰੋਂ ਹੋਰ"],
  ["ਦੌੜਿਆ","ਦੌੜ","ਗਿੱਲੇ ਘਾਹ ਉੱਤੇ ਤੇਜ਼"],
  ["ਬੈਠਿਆ","ਬੈਠ","ਸਖ਼ਤ ਬੈਂਚ ਉੱਤੇ ਬਹੁਤੀ ਦੇਰ"],
  ["ਸੁੱਤਾ","ਸੌਂ","ਤੇਜ਼ ਸੰਗੀਤ ਵਿੱਚ"],
  ["ਖਲੋਤਾ","ਖਲੋ","ਧੁੱਪ ਵਿੱਚ ਲੰਮਾ ਸਮਾਂ"],
  ["ਰਿਹਾ","ਰਹਿ","ਪਰਿਵਾਰ ਤੋਂ ਦੂਰ"],
  ["ਹੱਸਿਆ","ਹੱਸ","ਦੰਦ ਦੇ ਦਰਦ ਕਾਰਨ"],
  ["ਠਹਿਰਿਆ","ਠਹਿਰ","ਇਸ ਠੰਢੇ ਕਮਰੇ ਵਿੱਚ"],
  ["ਚੱਲਿਆ","ਚੱਲ","ਬਿਨਾਂ ਸਹਾਰੇ"],
  ["ਵਧਿਆ","ਵਧ","ਧੁੰਦ ਵਿੱਚ ਅੱਗੇ"],
  ["ਖੇਡਿਆ","ਖੇਡ","ਗਰਮੀ ਵਿੱਚ ਬਾਹਰ"],
  ["ਤੈਰਿਆ","ਤੈਰ","ਡੂੰਘੇ ਪਾਣੀ ਵਿੱਚ"],
  ["ਉੱਠਿਆ","ਉੱਠ","ਬਿਨਾਂ ਸਹਾਰੇ ਕੁਰਸੀ ਤੋਂ"],
  ["ਜਾਗਿਆ","ਜਾਗ","ਅੱਧੀ ਰਾਤ ਤੱਕ"],
  ["ਨੱਚਿਆ","ਨੱਚ","ਭਾਰੀ ਜੁੱਤੀਆਂ ਪਾ ਕੇ"],
  ["ਟਿਕਿਆ","ਟਿਕ","ਭੀੜ ਵਿੱਚ ਬਹੁਤੀ ਦੇਰ"],
  ["ਰੁਕਿਆ","ਰੁਕ","ਇਸ ਸੁੰਨੀ ਥਾਂ ਉੱਤੇ"],
  ["ਮੁਸਕਰਾਇਆ","ਮੁਸਕਰਾ","ਚਿੰਤਾ ਕਾਰਨ"],
  ["ਝੁਕਿਆ","ਝੁਕ","ਕਮਰ ਦੀ ਸੱਟ ਕਾਰਨ ਅੱਗੇ"],
  ["ਕੁੱਦਿਆ","ਕੁੱਦ","ਇੰਨੀ ਉਚਾਈ ਤੋਂ"],
  ["ਬੋਲਿਆ","ਬੋਲ","ਸਭਾ ਵਿੱਚ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ"],
  ["ਚੜ੍ਹਿਆ","ਚੜ੍ਹ","ਇਸ ਢਲਾਣ ਉੱਤੇ"],
  ["ਉਤਰਿਆ","ਉਤਰ","ਇਨ੍ਹਾਂ ਤਿਲਕਣੀਆਂ ਪੌੜੀਆਂ ਤੋਂ"],
  ["ਬੈਠਿਆ","ਬੈਠ","ਬਿਨਾਂ ਢੋਅ ਦੇ"],
  ["ਤੁਰਿਆ","ਤੁਰ","ਨੰਗੇ ਪੈਰੀਂ ਰੇਤ ਉੱਤੇ"],
  ["ਦੌੜਿਆ","ਦੌੜ","ਇਸ ਪਥਰੀਲੇ ਰਾਹ ਉੱਤੇ"],
  ["ਸੁੱਤਾ","ਸੌਂ","ਤੇਜ਼ ਰੌਸ਼ਨੀ ਵਿੱਚ"],
  ["ਰਿਹਾ","ਰਹਿ","ਇਸ ਘਰ ਵਿੱਚ ਇਕੱਲਿਆਂ"],
  ["ਖਲੋਤਾ","ਖਲੋ","ਲੰਮੀ ਕਤਾਰ ਵਿੱਚ"],
  ["ਚੱਲਿਆ","ਚੱਲ","ਬਰਫ਼ ਉੱਤੇ ਤੇਜ਼"],
  ["ਵਧਿਆ","ਵਧ","ਤੂਫ਼ਾਨ ਵਿੱਚ ਅੱਗੇ"],
  ["ਨੱਚਿਆ","ਨੱਚ","ਗੋਡੇ ਦੀ ਸੱਟ ਕਾਰਨ"],
  ["ਤੈਰਿਆ","ਤੈਰ","ਲਹਿਰਾਂ ਦੇ ਉਲਟ"],
  ["ਜਾਗਿਆ","ਜਾਗ","ਲਗਾਤਾਰ ਦੋ ਰਾਤਾਂ"],
  ["ਰੁਕਿਆ","ਰੁਕ","ਸਟੇਸ਼ਨ ਉੱਤੇ ਹੋਰ"],
  ["ਬੋਲਿਆ","ਬੋਲ","ਮੰਚ ਉੱਤੇ ਬਿਨਾਂ ਝਿਜਕ"],
  ["ਝੁਕਿਆ","ਝੁਕ","ਇੰਨਾ ਹੇਠਾਂ"],
  ["ਖੇਡਿਆ","ਖੇਡ","ਧੂੜ ਭਰੇ ਮੈਦਾਨ ਵਿੱਚ"],
  ["ਠਹਿਰਿਆ","ਠਹਿਰ","ਇਸ ਸਰਾਂ ਵਿੱਚ ਰਾਤ ਭਰ"],
  ["ਉੱਠਿਆ","ਉੱਠ","ਤੜਕੇ ਚਾਰ ਵਜੇ"],
] as const;
const people = [
  ["ਮੈਂ","ਮੇਰੇ","ਰਿਹਾ","ਸੀ","ਹੋਵਾਂਗਾ","ਸਕਦਾ ਹਾਂ"],
  ["ਅਸੀਂ","ਸਾਡੇ","ਰਹੇ","ਸਾਂ","ਹੋਵਾਂਗੇ","ਸਕਦੇ ਹਾਂ"],
  ["ਤੁਸੀਂ","ਤੁਹਾਡੇ","ਰਹੇ","ਸੀ","ਹੋਵੋਗੇ","ਸਕਦੇ ਹੋ"],
  ["ਉਹ","ਉਸ","ਰਹੀ","ਸੀ","ਹੋਵੇਗੀ","ਸਕਦੀ ਹੈ"],
] as const;
const personPast = ["ਮੈਂ","ਅਸੀਂ","ਤੁਸੀਂ","ਉਸ ਨੇ"];
const perfect = [
  ["ਹੈ","ਹੈ","ਹਨ","ਹਨ"],["ਸੀ","ਸੀ","ਸਨ","ਸਨ"],
  ["ਹੋਵੇਗਾ","ਹੋਵੇਗੀ","ਹੋਣਗੇ","ਹੋਣਗੀਆਂ"],
];
const done = ["ਗਿਆ","ਗਈ","ਗਏ","ਗਈਆਂ"];
const going = ["ਰਿਹਾ","ਰਹੀ","ਰਹੇ","ਰਹੀਆਂ"];
const capable = ["ਸਕਦਾ ਹੈ","ਸਕਦੀ ਹੈ","ਸਕਦੇ ਹਨ","ਸਕਦੀਆਂ ਹਨ"];
const obligation = [
  ["ਚਾਹੀਦਾ ਹੈ","ਚਾਹੀਦੀ ਹੈ","ਚਾਹੀਦੇ ਹਨ","ਚਾਹੀਦੀਆਂ ਹਨ"],
  ["ਪਵੇਗਾ","ਪਵੇਗੀ","ਪੈਣਗੇ","ਪੈਣਗੀਆਂ"],
];
const genders = ["ਪੁਲਿੰਗ ਇੱਕਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਇੱਕਵਚਨ","ਪੁਲਿੰਗ ਬਹੁਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਬਹੁਵਚਨ"];
const modalNoun = ["ਜਾਣਾ","ਜਾਣੀ","ਜਾਣੇ","ਜਾਣੀਆਂ"];
const quote = (s:string) => "‘"+s+"’";
const prompt = (s:string,q:string) => "“"+s+"”\n"+q;
const join = (...xs:string[]) => xs.filter(Boolean).join(" ");
const frames = objects.flatMap(([root,m,f,mp,fp,order],r) =>
  [m,f,mp,fp].map((noun,g)=>({root,noun,g,order,r,forms:verbs[roots.indexOf(root)]!})));
export const extended = [0,1,2].flatMap((group) => frames.map(({root,noun,g,order,r,forms},i)=>{
  const id=200+group*96+i;
  const person=(r+g+group)%4;
  const [who,source,progress,was,will,can]=people[person]!;
  const t=(r+g)%3;
  const when=group===0?t:group===1?1+(r+g)%2:0;
  const question=group!==2 && (r+2*g)%5===1;
  const neg=group!==2 && !question && (r+g*2)%4===0;
  const end=question?"?":"।";
  const prefix=(question?"ਕੀ ":"")+(when===2?(group===0?"ਭਲਕੇ ਇਸ ਵੇਲੇ ਤੱਕ ":"ਭਲਕੇ ਇਸ ਵੇਲੇ "):"");
  const mark=neg?"ਨਹੀਂ":"";
  const time=group===2?["ਸਮਰੱਥਾ","ਸਲਾਹ","ਲਾਜ਼ਮੀ ਕੰਮ"][t]!:
    (group===0?["ਵਰਤਮਾਨ ਪੂਰਨ","ਭੂਤ ਪੂਰਨ","ਭਵਿੱਖ ਪੂਰਨ"]:["","ਭੂਤ ਚਾਲੂ","ਭਵਿੱਖ ਚਾਲੂ"])[when]!;
  const agent=group===0?personPast[person]!:who;
  const activeEnd=group===0?join(forms[g]!,perfect[when]![g]!):
    group===1?join(root,progress,when===1?was:will):join(root,can);
  const active=group===2 && t!==0 ? (t===1?"ਕਿਰਪਾ ਕਰਕੇ ":"")+noun+" "+order+"।":
    prefix+join(agent,noun,mark,activeEnd)+end;
  const by=group===2 ? "" : source+" ਵੱਲੋਂ";
  const tail=(n:number,alt=false)=>{
    const temp=alt?(when===1?2:1):when;
    if(group===0) return join(forms[n]!,done[n]!,perfect[temp]![n]!);
    if(group===1) return join(forms[n]!,"ਜਾ",going[n]!,perfect[temp]![n]!);
    const modal=alt?(t+1)%3:t;
    return modal===0?join(forms[n]!,"ਜਾ",capable[n]!):
      join(forms[n]!,modalNoun[n]!,obligation[modal-1]![n]!);
  };
  const render=(e:string)=>prefix+join(by,noun,mark,e)+end;
  const endings=[tail(g),tail(g^1),tail(g^2),tail(g,true)];
  const variants=endings.map(render);
  const rule=group===0 ? "ਪੂਰਨ ਕਾਲ ਦੇ ਕਰਮਣੀ ਰੂਪ ਵਿੱਚ "+quote(done[g]!)+" ਨਾਲ "+quote(perfect[when]![g]!)+" ਲੱਗਦਾ ਹੈ।":
    group===1 ? "ਕੰਮ ਜਾਰੀ ਹੋਣ ਦਾ ਭਾਵ "+quote("ਜਾ "+going[g])+" ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਸਮਾਂ ਦੱਸਣ ਲਈ ਅੰਤ ਵਿੱਚ "+quote(perfect[when]![g]!)+" ਲੱਗਦਾ ਹੈ।":
    ["ਇੱਥੇ ਕੰਮ ਹੋ ਸਕਣ ਦੀ ਗੱਲ ਹੈ।","ਇੱਥੇ ਕੰਮ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ।","ਇੱਥੇ ਕੰਮ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ।"][t]!;
  const why=quote(noun)+" "+genders[g]+" ਹੈ। "+(neg?"ਨਾਂਹ ਦਾ ਅਰਥ ਰੱਖਣ ਲਈ ‘ਨਹੀਂ’ ਕਾਇਮ ਰੱਖੋ। ":question?"ਸਵਾਲ ਦਾ ਰੂਪ ਰੱਖਣ ਲਈ ਸ਼ੁਰੂ ਵਿੱਚ ‘ਕੀ’ ਰਹੇਗਾ। ":"")+rule+" ਸਹੀ ਰੂਪ "+quote(endings[0]!)+" ਹੈ।";
  const task=group===2?["ਕੰਮ ਕਰਨ ਵਾਲੇ ਦਾ ਜ਼ਿਕਰ ਛੱਡ ਕੇ ਸਮਰੱਥਾ ਦਾ ਕਰਮਣੀ ਰੂਪ ਚੁਣੋ।","ਇਸ ਬੇਨਤੀ ਨੂੰ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਸਲਾਹ ਵਜੋਂ ਲਿਖੋ।","ਇਸ ਹਦਾਇਤ ਨੂੰ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਮਜਬੂਰੀ ਜਾਂ ਲੋੜ ਵਜੋਂ ਲਿਖੋ।"][t]!:
    "ਕਾਲ ਅਤੇ ਅਰਥ ਕਾਇਮ ਰੱਖ ਕੇ ਕਰਮਣੀ ਵਾਚ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।";
  return {id,group,noun,active,passive:variants[0]!,variants,endings,gap:render("___"),time,task,why,rule,g,by,agent,question,neg};
}));

type Item={stem:string;choices:string[];explanation:string;sources:number[]};
export const moreVoice:{name:string;difficulty:PunjabiDifficulty;subtype:string;rows:Item[]}[]=[];
const verdict=["ਤਿੰਨੇ ਸਹੀ","ਕੇਵਲ ਪਹਿਲਾ ਤੇ ਦੂਜਾ","ਕੇਵਲ ਪਹਿਲਾ ਤੇ ਤੀਜਾ","ਕੇਵਲ ਦੂਜਾ ਤੇ ਤੀਜਾ"];
const errors=["ਕਿਰਿਆ ਦਾ ਲਿੰਗ","ਕਿਰਿਆ ਦਾ ਵਚਨ","ਕਾਲ ਜਾਂ ਭਾਵ","ਕੰਮ ਕਰਨ ਵਾਲਾ"];
const first=(s:string,opts:string[])=>[s,...opts.filter(x=>x!==s)];
const labels=["ਪੂਰਨ ਕਾਲ","ਚਾਲੂ ਕਾਲ","ਸਮਰੱਥਾ ਤੇ ਲੋੜ"];
const names=["ਖ਼ਾਲੀ ਥਾਂ","ਵਾਚ ਬਦਲੀ","ਗ਼ਲਤੀ ਦੀ ਪਛਾਣ","ਤਿੰਨ ਕਥਨ","ਪ੍ਰਸੰਗ ਦੀ ਜਾਂਚ"];
for(let group=0;group<3;group++){
  const items=extended.slice(group*96,group*96+96);
  for(let k=0;k<5;k++){
    const rows=items.map((a,i):Item=>{
      const row=(stem:string,choices:string[],explanation:string,sources=[a.id])=>({stem,choices,explanation,sources});
      if(k===0)return row(prompt(a.gap,"ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ "+quote(a.time)+" ਅਨੁਸਾਰ ਖ਼ਾਲੀ ਥਾਂ ਭਰੋ।"),a.endings,a.why);
      if(k===1)return row(prompt(a.active,a.task),a.variants,a.passive+" "+a.why);
      if(k===2){
        const fault=createRng("fault"+group+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
        const wrong=fault===3 ? (a.by ? a.passive.replace(a.by,a.by==="ਸਾਡੇ ਵੱਲੋਂ"?"ਮੇਰੇ ਵੱਲੋਂ":"ਸਾਡੇ ਵੱਲੋਂ") :
          "ਕਮੇਟੀ ਵੱਲੋਂ "+a.passive) : a.variants[fault+1]!;
        const goal=a.by?"ਕਰਤਾ ਅਤੇ ਕਾਲ ਕਾਇਮ ਰੱਖੋ।":"ਕੰਮ ਕਰਨ ਵਾਲੇ ਦਾ ਜ਼ਿਕਰ ਨਾ ਕਰੋ।";
        const cause=["ਕਿਰਿਆ ਦਾ ਲਿੰਗ ਕਰਮ ਨਾਲ ਨਹੀਂ ਮਿਲਦਾ।","ਇੱਕਵਚਨ ਤੇ ਬਹੁਵਚਨ ਦਾ ਮੇਲ ਵਿਗੜਿਆ ਹੈ।","ਮੰਗਿਆ ਕਾਲ ਜਾਂ ਭਾਵ ਬਦਲ ਗਿਆ ਹੈ।","ਕਰਤਾ ਬਾਰੇ ਹਦਾਇਤ ਦੀ ਪਾਲਣਾ ਨਹੀਂ ਹੋਈ।"][fault]!;
        return row("1. ਮੂਲ ਵਾਕ — “"+a.active+"”\n2. ਸੁਝਾਇਆ ਰੂਪ — “"+wrong+"”\n"+goal+" ਲੋੜੀਂਦਾ ਰੂਪ "+quote(a.time)+" ਹੈ। ਕਿਹੜਾ ਪੱਖ ਸੁਧਾਰਨਾ ਪਵੇਗਾ?",first(errors[fault]!,errors),cause+" ਸਹੀ ਵਾਕ ਹੈ “"+a.passive+"” "+a.why);
      }
      if(k===3){
        const bad=createRng("three"+group+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
        const claims=[a,items[(i+17)%96]!,items[(i+39)%96]!];
        const lines=claims.map((x,j)=>(j+1)+". "+quote(x.time)+" — “"+x.variants[bad===3-j?1+(i+j)%3:0]+"”");
        return row(lines.join("\n")+"\nਕਿਹੜੇ ਵਾਕਾਂ ਵਿੱਚ ਦਿੱਤਾ ਕਾਲ ਜਾਂ ਭਾਵ ਅਤੇ ਕਿਰਿਆ ਦਾ ਮੇਲ ਦੋਵੇਂ ਸਹੀ ਹਨ?",
          first(verdict[bad]!,verdict),claims.map((x,j)=>(j+1)+". "+(bad===3-j?"ਗ਼ਲਤ। ":"ਸਹੀ। ")+x.why).join("\n"),claims.map(x=>x.id));
      }
      const b=items[(i+23)%96]!;
      const intro="1. “"+a.active+"”\n2. “"+b.active+"”";
      const task=group===2?"ਦੋਵਾਂ ਵਾਕਾਂ ਲਈ ਕ੍ਰਮਵਾਰ "+a.time+" ਅਤੇ "+b.time+" ਦਾ ਭਾਵ ਰੱਖੋ। ":"ਦੋਵਾਂ ਵਾਕਾਂ ਦਾ ਕਾਲ ਉਹੀ ਰੱਖੋ। ";
      const x=a.endings[1+i%3]!,y=b.endings[1+(i+1)%3]!;
      const pair=(m:string,n:string)=>m+" / "+n;
      return row(intro+"\n"+task+"ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਕਿਹੜੇ ਕਿਰਿਆ ਰੂਪ ਕ੍ਰਮਵਾਰ ਆਉਣਗੇ?",
        [pair(a.endings[0]!,b.endings[0]!),pair(x,b.endings[0]!),pair(a.endings[0]!,y),pair(x,y)],
        "1. "+a.passive+" "+a.why+"\n2. "+b.passive+" "+b.why,[a.id,b.id]);
    });
    moreVoice.push({name:labels[group]+" · "+names[k],difficulty:k===0?"Easy":k<3?"Medium":"Hard",subtype:"VOICE_EXT_"+group+"_"+k,rows});
  }
}

export const inability=[0,1,2].flatMap(t=>limits.map(([form,root,where],i)=>{
  const n=(i+t)%4;
  const subject=["ਮੈਂ","ਅਸੀਂ","ਉਹ","ਉਹ"][n]!;
  const oblique=["ਮੈਥੋਂ","ਸਾਥੋਂ","ਉਸ ਤੋਂ","ਉਨ੍ਹਾਂ ਤੋਂ"][n]!;
  const verb=[["ਸਕਦਾ","ਸਕਦੇ","ਸਕਦੀ","ਸਕਦੇ"],["ਸਕਿਆ","ਸਕੇ","ਸਕੀ","ਸਕੇ"],["ਸਕਾਂਗਾ","ਸਕਾਂਗੇ","ਸਕੇਗੀ","ਸਕਣਗੇ"]][t]![n]!;
  const finish=["ਜਾਂਦਾ","ਗਿਆ","ਜਾਵੇਗਾ"][t]!;
  const line=join(oblique,where,form,"ਨਹੀਂ",finish)+"।";
  const phrase=join(root,"ਨਹੀਂ",verb);
  const meaning=join(subject,where,phrase)+"।";
  return {id:488+t*40+i,root,line,meaning,phrase,where,finish,oblique,t,form};
}));
for(let t=0;t<3;t++){
  const batch=inability.slice(t*40,t*40+40);
  for(let k=0;k<3;k++){
    const rows=batch.map((a,i):Item=>{
      if(k===0){
        const other=batch[(i+1)%40]!.oblique;
        const later=["ਜਾਂਦਾ","ਗਿਆ","ਜਾਵੇਗਾ"][(t+1)%3]!;
        const swap=a.line.replace(a.oblique,other);
        const shift=(line:string)=>line.replace("ਨਹੀਂ "+a.finish+"।","ਨਹੀਂ "+later+"।");
        return {stem:prompt(a.meaning,"ਵਿਅਕਤੀ ਤੇ ਕਾਲ ਉਹੀ ਰੱਖਦਿਆਂ ਭਾਵ ਵਾਚ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।"),
          choices:[a.line,swap,shift(a.line),shift(swap)],sources:[a.id],
          explanation:quote(a.meaning.split(" ")[0]!)+" ਲਈ ਇੱਥੇ "+quote(a.oblique)+" ਵਰਤਦੇ ਹਾਂ। "+quote("ਨਹੀਂ "+a.finish)+" "+timeName(t)+" ਦੀ ਅਸਮਰੱਥਾ ਦੱਸਦਾ ਹੈ। ਇਸ ਲਈ ਸਹੀ ਵਾਕ ਹੈ “"+a.line+"”"};
      }
      const e=extended[t*96+i]!, f=extended[t*96+i+40]!;
      if(k===1){
        const pos=createRng("limit"+t+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
        const lines=[e.active,f.active,extended[t*96+(i+51)%96]!.active];
        lines.splice(pos,0,a.meaning);
        const nums=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"];
        return {stem:lines.map((l,j)=>(j+1)+". “"+l+"”").join("\n")+"\nਕਿਸ ਵਾਕ ਦੀ ਮੁੱਖ ਕਿਰਿਆ ਦਾ ਸਿੱਧਾ ਕਰਮ ਨਹੀਂ ਹੈ?",
          choices:first(nums[pos]!,nums),sources:[a.id,e.id,f.id,extended[t*96+(i+51)%96]!.id],explanation:nums[pos]+" ਵਾਕ ਸਹੀ ਚੋਣ ਹੈ। "+a.meaning+" ਇੱਥੇ "+quote(a.phrase)+" ਦਾ ਕੋਈ ਸਿੱਧਾ ਕਰਮ ਨਹੀਂ ਹੈ। ਬਾਕੀ ਵਾਕਾਂ ਵਿੱਚ "+[e,f,extended[t*96+(i+51)%96]!].map(x=>quote(x.noun)).join(", ")+" ਸਿੱਧੇ ਕਰਮ ਹਨ।"};
      }
      const b=batch[(i+11)%40]!;
      const lines=[a.line,e.passive,b.line,f.passive];
      const order=createRng("order"+a.id).shuffle([0,1,2,3]);
      const choices=["ਪਹਿਲਾ ਤੇ ਦੂਜਾ","ਪਹਿਲਾ ਤੇ ਤੀਜਾ","ਪਹਿਲਾ ਤੇ ਚੌਥਾ","ਦੂਜਾ ਤੇ ਤੀਜਾ","ਦੂਜਾ ਤੇ ਚੌਥਾ","ਤੀਜਾ ਤੇ ਚੌਥਾ"];
      const masks=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
      const correct=masks.findIndex(([x,y])=>order[x!]!%2===0&&order[y!]!%2===0);
      return {stem:order.map((x,j)=>(j+1)+". “"+lines[x]+"”").join("\n")+"\nਕਿਹੜੇ ਦੋ ਵਾਕ ਭਾਵ ਵਾਚ ਵਿੱਚ ਹਨ?",
        choices:[choices[correct]!,...createRng("pairs"+a.id).shuffle(choices.filter((_,j)=>j!==correct)).slice(0,3)],sources:[a.id,e.id,b.id,f.id],
        explanation:order.map((x,j)=>(j+1)+". "+["ਭਾਵ ਵਾਚ। "+quote(a.form+" ਨਹੀਂ "+a.finish)+" ਤੋਂ ਅਸਮਰੱਥਾ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਅਰਥ ਹੈ ਕਿ "+a.meaning,e.why+" ਕਰਮਣੀ ਵਾਚ।","ਭਾਵ ਵਾਚ। "+quote(b.form+" ਨਹੀਂ "+b.finish)+" ਅਸਮਰੱਥਾ ਦੱਸਦਾ ਹੈ।",f.why+" ਕਰਮਣੀ ਵਾਚ।"][x]).join("\n")};
    });
    moreVoice.push({name:timeName(t)+" · "+["ਭਾਵ ਵਾਚ","ਅਕਰਮਕ ਕਿਰਿਆ","ਵਾਚ ਦਾ ਅੰਤਰ"][k],difficulty:k===0?"Easy":k===1?"Medium":"Hard",subtype:"VOICE_LIMIT_"+t+"_"+k,rows});
  }
}
function timeName(t:number){return ["ਵਰਤਮਾਨ ਕਾਲ","ਭੂਤ ਕਾਲ","ਭਵਿੱਖ ਕਾਲ"][t]!}

// Keep the speaker separate from the agent of the quoted event.
export const reports = [
  ["ਪਿੰਡ ਵਿੱਚ ਪਾਣੀ ਦੀ ਘਾਟ ਸੀ।","ਪੰਚਾਇਤ","ਪਾਣੀ ਦੀ ਟੈਂਕੀ","ਬਣਵਾਈ","ਗਈ","ਸਰਪੰਚ","ਮਿਸਤਰੀ"],
  ["ਸਕੂਲ ਦਾ ਸਾਲਾਨਾ ਸਮਾਗਮ ਨੇੜੇ ਸੀ।","ਵਿਦਿਆਰਥੀਆਂ","ਸਟੇਜ","ਸਜਾਈ","ਗਈ","ਅਧਿਆਪਕਾਂ","ਮਾਪਿਆਂ"],
  ["ਪੁਰਾਣੇ ਰਿਕਾਰਡ ਵਿੱਚ ਕਈ ਨਾਂ ਗ਼ਲਤ ਸਨ।","ਕਲਰਕ","ਨਵੀਂ ਸੂਚੀ","ਬਣਾਈ","ਗਈ","ਅਫ਼ਸਰ","ਸਰਪੰਚ"],
  ["ਮੁਹੱਲੇ ਦੀ ਸਫ਼ਾਈ ਮੁਹਿੰਮ ਸ਼ੁਰੂ ਹੋਈ।","ਨੌਜਵਾਨਾਂ","ਸੁੱਕੇ ਪੱਤੇ","ਚੁੱਕੇ","ਗਏ","ਬੱਚਿਆਂ","ਦੁਕਾਨਦਾਰਾਂ"],
  ["ਸ਼ਹਿਰ ਵਿੱਚ ਪੁਸਤਕ ਮੇਲਾ ਲੱਗਿਆ।","ਲਾਇਬ੍ਰੇਰੀ","ਪੰਜ ਸ਼ਬਦਕੋਸ਼","ਖ਼ਰੀਦੇ","ਗਏ","ਸਕੂਲ","ਕਾਲਜ"],
  ["ਮੈਚ ਦਾ ਆਖ਼ਰੀ ਪਲ ਸੀ।","ਕਪਤਾਨ","ਜੇਤੂ ਗੋਲ","ਕੀਤਾ","ਗਿਆ","ਗੋਲਕੀਪਰ","ਖਿਡਾਰੀ"],
  ["ਕਣਕ ਦੀ ਵਾਢੀ ਮੁੱਕ ਗਈ।","ਕਿਸਾਨ","ਟਰੈਕਟਰ","ਧੋਤਾ","ਗਿਆ","ਡਰਾਈਵਰ","ਮਜ਼ਦੂਰ"],
  ["ਮੀਂਹ ਨਾਲ ਛੱਤ ਚੋਣ ਲੱਗੀ।","ਮਕਾਨ ਮਾਲਕ","ਛੱਤ","ਬਦਲਵਾਈ","ਗਈ","ਕਿਰਾਏਦਾਰ","ਗੁਆਂਢੀ"],
  ["ਬਾਗ਼ ਵਿੱਚ ਬਸੰਤ ਰੁੱਤ ਦੀ ਤਿਆਰੀ ਸੀ।","ਮਾਲੀ","ਗੁਲਾਬ ਦੀਆਂ ਕਲਮਾਂ","ਲਾਈਆਂ","ਗਈਆਂ","ਬੱਚਿਆਂ","ਅਧਿਆਪਕਾ"],
  ["ਜਮਾਤ ਵਿੱਚ ਕਹਾਣੀ ਮੁਕਾਬਲਾ ਹੋਇਆ।","ਜੱਜਾਂ","ਤਿੰਨ ਕਹਾਣੀਆਂ","ਚੁਣੀਆਂ","ਗਈਆਂ","ਮਾਪਿਆਂ","ਲੇਖਕਾਂ"],
  ["ਪ੍ਰੀਖਿਆ ਦਾ ਸਮਾਂ ਮੁੱਕ ਗਿਆ।","ਨਿਗਰਾਨ","ਉੱਤਰ-ਪੱਤਰੀਆਂ","ਇਕੱਠੀਆਂ ਕੀਤੀਆਂ","ਗਈਆਂ","ਪ੍ਰਿੰਸੀਪਲ","ਕਲਰਕ"],
  ["ਬੱਸ ਦਾ ਇੰਜਣ ਬੰਦ ਹੋ ਗਿਆ।","ਮਕੈਨਿਕ","ਦੋ ਤਾਰਾਂ","ਬਦਲੀਆਂ","ਗਈਆਂ","ਡਰਾਈਵਰ","ਕੰਡਕਟਰ"],
  ["ਪਿੰਡ ਤੋਂ ਸ਼ਹਿਰ ਦਾ ਰਸਤਾ ਲੰਮਾ ਸੀ।","ਸਰਕਾਰ","ਨਵਾਂ ਪੁਲ","ਬਣਵਾਇਆ","ਗਿਆ","ਪੰਚਾਇਤ","ਸਭਾ"],
  ["ਕਵਿਤਾ ਸਮਾਗਮ ਸ਼ੁਰੂ ਹੋਇਆ।","ਕਵੀ","ਇੱਕ ਗੀਤ","ਸੁਣਾਇਆ","ਗਿਆ","ਸੰਚਾਲਕ","ਮਹਿਮਾਨ"],
  ["ਇਮਾਰਤ ਦਾ ਕੰਮ ਮੁਕੰਮਲ ਹੋ ਗਿਆ।","ਇੰਜੀਨੀਅਰ","ਅੰਤਿਮ ਨਕਸ਼ਾ","ਜਾਂਚਿਆ","ਗਿਆ","ਠੇਕੇਦਾਰ","ਮਾਲਕ"],
  ["ਕਲਾ ਪ੍ਰਦਰਸ਼ਨੀ ਵਿੱਚ ਭੀੜ ਸੀ।","ਸੈਲਾਨੀਆਂ","ਤਿੰਨ ਚਿੱਤਰ","ਖ਼ਰੀਦੇ","ਗਏ","ਪ੍ਰਬੰਧਕਾਂ","ਕਲਾਕਾਰਾਂ"],
  ["ਲੰਗਰ ਦੀ ਤਿਆਰੀ ਚੱਲ ਰਹੀ ਸੀ।","ਸੇਵਾਦਾਰਾਂ","ਸਾਰੇ ਭਾਂਡੇ","ਧੋਤੇ","ਗਏ","ਬੱਚਿਆਂ","ਯਾਤਰੀਆਂ"],
  ["ਡਾਕਘਰ ਵਿੱਚ ਕੰਮ ਵਧ ਗਿਆ।","ਕਰਮਚਾਰੀਆਂ","ਸੌ ਲਿਫ਼ਾਫ਼ੇ","ਗਿਣੇ","ਗਏ","ਗਾਹਕਾਂ","ਅਧਿਕਾਰੀਆਂ"],
  ["ਸੜਕ ਉੱਤੇ ਆਵਾਜਾਈ ਰੁਕੀ ਹੋਈ ਸੀ।","ਪੁਲਿਸ","ਇੱਕ ਲੇਨ","ਖੋਲ੍ਹੀ","ਗਈ","ਪ੍ਰਸ਼ਾਸਨ","ਮਜ਼ਦੂਰਾਂ"],
  ["ਬੱਚੇ ਘਰ ਪਰਤ ਆਏ।","ਦਾਦੀ","ਪੁਰਾਣੀ ਬਾਤ","ਸੁਣਾਈ","ਗਈ","ਭੂਆ","ਮਾਂ"],
  ["ਮੀਂਹ ਤੋਂ ਬਾਅਦ ਧੁੱਪ ਨਿਕਲੀ।","ਮਾਂ","ਗਿੱਲੇ ਕੱਪੜੇ","ਸੁਕਾਏ","ਗਏ","ਭੈਣ","ਦਾਦੀ"],
  ["ਰੇਲਵੇ ਸਟੇਸ਼ਨ ਉੱਤੇ ਭੀੜ ਵਧ ਗਈ।","ਯਾਤਰੀਆਂ","ਟਿਕਟਾਂ","ਖ਼ਰੀਦੀਆਂ","ਗਈਆਂ","ਕਰਮਚਾਰੀਆਂ","ਦੁਕਾਨਦਾਰਾਂ"],
  ["ਮੰਡੀ ਵਿੱਚ ਫਲ ਆਏ।","ਵਪਾਰੀ","ਅੰਬਾਂ ਦੀਆਂ ਪੇਟੀਆਂ","ਵੇਚੀਆਂ","ਗਈਆਂ","ਕਿਸਾਨ","ਦੁਕਾਨਦਾਰ"],
  ["ਪਿੰਡ ਦਾ ਮੇਲਾ ਮੁੱਕ ਗਿਆ।","ਪ੍ਰਬੰਧਕਾਂ","ਖ਼ਰਚੇ ਦਾ ਹਿਸਾਬ","ਲਿਖਿਆ","ਗਿਆ","ਦੁਕਾਨਦਾਰਾਂ","ਕਮੇਟੀ"],
] as const;
// Only these passage nouns are inflected before ਨੇ and ਵੱਲੋਂ.
const standalone:Record<string,string>={
  "ਵਿਦਿਆਰਥੀਆਂ":"ਵਿਦਿਆਰਥੀ","ਅਧਿਆਪਕਾਂ":"ਅਧਿਆਪਕ","ਮਾਪਿਆਂ":"ਮਾਪੇ",
  "ਨੌਜਵਾਨਾਂ":"ਨੌਜਵਾਨ","ਬੱਚਿਆਂ":"ਬੱਚੇ","ਦੁਕਾਨਦਾਰਾਂ":"ਦੁਕਾਨਦਾਰ",
  "ਜੱਜਾਂ":"ਜੱਜ","ਲੇਖਕਾਂ":"ਲੇਖਕ","ਸੈਲਾਨੀਆਂ":"ਸੈਲਾਨੀ","ਪ੍ਰਬੰਧਕਾਂ":"ਪ੍ਰਬੰਧਕ",
  "ਕਲਾਕਾਰਾਂ":"ਕਲਾਕਾਰ","ਸੇਵਾਦਾਰਾਂ":"ਸੇਵਾਦਾਰ","ਯਾਤਰੀਆਂ":"ਯਾਤਰੀ",
  "ਕਰਮਚਾਰੀਆਂ":"ਕਰਮਚਾਰੀ","ਗਾਹਕਾਂ":"ਗਾਹਕ","ਅਧਿਕਾਰੀਆਂ":"ਅਧਿਕਾਰੀ","ਮਜ਼ਦੂਰਾਂ":"ਮਜ਼ਦੂਰ"
};
const role=["ਕੰਮ ਕਰਨ ਵਾਲਾ","ਕੰਮ ਦਾ ਸਮਾਂ","ਸਹਾਇਕ ਕਿਰਿਆ ਦਾ ਵਚਨ","ਵਾਕ ਦੀ ਨਾਂਹ"];
for(const k of [0,1,2]){
  const rows=reports.map(([intro,actor,noun,verb,aux,teller,other],i)=>{
    const active=actor+" ਨੇ "+noun+" "+verb+"।";
    const passive=actor+" ਵੱਲੋਂ "+noun+" "+verb+" "+aux+"।";
    const passage="ਹੇਠਲਾ ਪ੍ਰਸੰਗ ਪੜ੍ਹੋ। "+intro+" "+teller+" ਨੇ ਦੱਸਿਆ, “"+active+"”";
    const why=quote(teller)+" ਨੇ ਖ਼ਬਰ ਦਿੱਤੀ। "+quote(actor+" ਨੇ")+" ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਹਵਾਲੇ ਵਿਚਲੇ ਵਾਕ ਦਾ ਕਰਤਾ "+quote(standalone[actor]??actor)+" ਹੈ। ਇਸ ਲਈ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ "+quote(actor+" ਵੱਲੋਂ")+" ਲਿਖਣਾ ਠੀਕ ਹੈ।";
    const sources=[608+i];
    const next=["ਗਿਆ","ਗਈ","ਗਏ","ਗਈਆਂ"].indexOf(aux);
    const changes=[passive.replace(actor+" ਵੱਲੋਂ",other+" ਵੱਲੋਂ"),
      passive.replace(aux+"।",["ਜਾਵੇਗਾ","ਜਾਵੇਗੀ","ਜਾਣਗੇ","ਜਾਣਗੀਆਂ"][next]+"।"),
      passive.replace(aux+"।",["ਗਿਆ","ਗਈ","ਗਏ","ਗਈਆਂ"][next^2]+"।"),
      passive.replace(noun+" ",noun+" ਨਹੀਂ ")];
    if(k===0)return {stem:passage+"\nਹਵਾਲੇ ਵਿਚਲੇ ਵਾਕ ਦਾ ਕਰਤਾ ਕੌਣ ਹੈ?",
      choices:[standalone[actor]??actor,standalone[teller]??teller,standalone[other]??other,"ਕਰਤਾ ਦਾ ਜ਼ਿਕਰ ਨਹੀਂ ਹੋਇਆ"],explanation:why,sources};
    if(k===1)return {stem:passage+"\nਕਰਤਾ ਅਤੇ ਕਾਲ ਉਹੀ ਰੱਖਦਿਆਂ ਹਵਾਲੇ ਵਿਚਲੇ ਵਾਕ ਦਾ ਕਰਮਣੀ ਰੂਪ ਚੁਣੋ।",
      choices:[passive,changes[0]!,changes[1]!,changes[3]!],explanation:why+" "+passive,sources};
    const bad=createRng("passage"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
    const message=["ਕੰਮ ਕਿਸੇ ਹੋਰ ਦੇ ਨਾਂ ਲਾ ਦਿੱਤਾ ਹੈ।","ਬੀਤੇ ਕੰਮ ਨੂੰ ਭਵਿੱਖ ਦਾ ਕੰਮ ਬਣਾ ਦਿੱਤਾ ਹੈ।","ਸਹਾਇਕ ਕਿਰਿਆ ਦਾ ਵਚਨ ਕਰਮ ਨਾਲ ਨਹੀਂ ਮਿਲਦਾ।","‘ਨਹੀਂ’ ਜੋੜਨ ਨਾਲ ਗੱਲ ਦਾ ਅਰਥ ਉਲਟ ਗਿਆ ਹੈ।"][bad]!;
    return {stem:"1. "+passage+"\n2. ਬਦਲਿਆ ਵਾਕ — “"+changes[bad]+"”\nਹਵਾਲੇ ਦੀ ਵਾਚ ਬਦਲਣ ਵੇਲੇ ਕਿਹੜੀ ਗ਼ਲਤੀ ਹੋਈ?",
      choices:first(role[bad]!,role),explanation:message+" ਸਹੀ ਰੂਪ ਹੈ “"+passive+"”",sources};
  });
  moreVoice.push({name:"ਹਵਾਲਾ · "+["ਕਰਤਾ","ਰੂਪ ਬਦਲੀ","ਗ਼ਲਤੀ"][k],difficulty:k===0?"Easy":k===1?"Medium":"Hard",subtype:"VOICE_REPORT_"+k,rows});
}
