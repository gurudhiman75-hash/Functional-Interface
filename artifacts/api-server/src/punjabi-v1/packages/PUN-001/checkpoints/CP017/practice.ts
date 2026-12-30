import type { QuestionDraft } from "../../../../core/assemble-question";
import { createRng } from "../../../../core/deterministic-rng";
import { DIALECTS, PLACE_NOTES, SOUND_KINDS, SOUND_ROWS, TERMS } from "./CP017-authorities";
import { features } from "./phonetics";

type Item=Omit<QuestionDraft,"familyId"|"subtype"|"seed"|"difficulty">;
const item=(stem:string,correctAnswer:string,distractors:readonly string[],explanation:string,...authorityIds:string[]):Item=>
  ({stem,correctAnswer,distractors,explanation,authorityIds});
const lines=(x:string,y:string,task:string)=>`1. ${x}\n2. ${y}\n${task}`;
const pair=(x:string,y:string)=>x+" / "+y;
function paired(stem:string,a:Item,b:Item){
  const x=a.correctAnswer,y=b.correctAnswer,u=a.distractors[0]!,v=b.distractors[0]!;
  return item(stem,pair(x,y),[pair(u,y),pair(x,v),pair(u,v)],`1. ${a.explanation}\n2. ${b.explanation}`,...a.authorityIds,...b.authorityIds);
}
const featureRows=features.map(([name,,sample,why],i)=>{
  const stem=/[?]|ਦੱਸੋ।|ਚੁਣੋ।/.test(sample)?sample:`“${sample}”\n`+
    (i<2||i===6||i===7?"ਉਚਾਰਨ ਦੀ ਵਿਧੀ ਅਨੁਸਾਰ ਪਹਿਲੀ ਧੁਨੀ ਦਾ ਵਰਗ ਚੁਣੋ।":"ਧੁਨੀ ਦਾ ਲੱਛਣ ਪਛਾਣੋ।");
  const pool=i<2||i===6||i===7?[0,1,6,7]:i<6?[2,3,4,5]:[8,9,10,11];
  return item(stem,name,[i^1,...pool.filter(n=>n!==i&&n!==(i^1))].map(n=>features[n]![0]),why,
    "PUN-001-CP017-PHONETICS-A"+String(i+1).padStart(3,"0"));
});
const featurePairs=features.flatMap(([,cue],i)=>[3,5].map(step=>{
  const j=(i+step)%features.length;
  return paired(lines(cue,features[j]![1],"ਦੋਵਾਂ ਵੇਰਵਿਆਂ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਸ਼ਬਦ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।"),featureRows[i]!,featureRows[j]!);
}));

// Examples describe usage in a particular context, not a speaker's identity.
const cases:readonly (readonly [string,string,string])[]=[
  ["MAT","ਅਮਨ ਨੇ ਘਰ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਪੰਜਾਬੀ ਸਿੱਖੀ।","ਬਚਪਨ ਵਿੱਚ ਘਰੋਂ ਸਿੱਖੀ ਪਹਿਲੀ ਭਾਸ਼ਾ ਉਸ ਦੀ ਮਾਤ ਭਾਸ਼ਾ ਹੈ।"],
  ["MAT","ਸਿਮਰਨ ਸਕੂਲ ਵਿੱਚ ਪੰਜਾਬੀ ਪੜ੍ਹਦੀ ਹੈ ਪਰ ਬਚਪਨ ਤੋਂ ਘਰ ਵਿੱਚ ਡੋਗਰੀ ਬੋਲਦੀ ਆਈ ਹੈ। ਇੱਥੇ ਡੋਗਰੀ ਦੀ ਗੱਲ ਹੈ।","ਸਿਮਰਨ ਨੇ ਡੋਗਰੀ ਘਰ ਵਿੱਚ ਪਹਿਲਾਂ ਸਿੱਖੀ। ਪੜ੍ਹਾਈ ਦੀ ਭਾਸ਼ਾ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ।"],
  ["CONTACT","ਵੱਖਰੀਆਂ ਮਾਤ ਭਾਸ਼ਾਵਾਂ ਵਾਲੇ ਦੋ ਯਾਤਰੀ ਆਪਸ ਵਿੱਚ ਗੱਲ ਕਰਨ ਲਈ ਪੰਜਾਬੀ ਵਰਤਦੇ ਹਨ।","ਦੋਵਾਂ ਨੂੰ ਪੰਜਾਬੀ ਆਉਂਦੀ ਹੈ ਤੇ ਉਹ ਇਸ ਰਾਹੀਂ ਇੱਕ ਦੂਜੇ ਦੀ ਗੱਲ ਸਮਝਦੇ ਹਨ।"],
  ["CONTACT","ਵੱਖਰੀਆਂ ਬੋਲੀਆਂ ਵਾਲੇ ਵਪਾਰੀ ਸੌਦਾ ਤੈਅ ਕਰਨ ਲਈ ਇੱਕ ਸਾਂਝੀ ਭਾਸ਼ਾ ਵਰਤਦੇ ਹਨ।","ਸਾਂਝੀ ਭਾਸ਼ਾ ਇੱਥੇ ਆਪਸੀ ਸੰਚਾਰ ਦਾ ਸਾਧਨ ਹੈ।"],
  ["OFFICIAL","ਕਿਸੇ ਰਾਜ ਨੇ ਸਰਕਾਰੀ ਪੱਤਰਾਂ ਅਤੇ ਹੁਕਮਾਂ ਲਈ ਇੱਕ ਭਾਸ਼ਾ ਨੂੰ ਮਾਨਤਾ ਦਿੱਤੀ ਹੈ।","ਸਰਕਾਰੀ ਕੰਮਕਾਜ ਲਈ ਰਾਜ ਵੱਲੋਂ ਦਿੱਤੀ ਮਾਨਤਾ ਇਸ ਦੀ ਭੂਮਿਕਾ ਦੱਸਦੀ ਹੈ।"],
  ["OFFICIAL","ਇੱਕ ਭਾਸ਼ਾ ਨੂੰ ਰਾਜ ਦੇ ਦਫ਼ਤਰੀ ਕੰਮ ਲਈ ਕਾਨੂੰਨੀ ਦਰਜਾ ਮਿਲਿਆ ਹੈ।","ਦਫ਼ਤਰੀ ਵਰਤੋਂ ਲਈ ਰਾਜ ਦੀ ਮਾਨਤਾ ਕਾਰਨ ਇਹ ਰਾਜ ਭਾਸ਼ਾ ਹੈ।"],
  ["TAKSALI","ਸੰਪਾਦਕ ਨੇ ਇਲਾਕਾਈ ਰੂਪਾਂ ਦੀ ਥਾਂ ਪਾਠ ਪੁਸਤਕ ਵਿੱਚ ਪ੍ਰਵਾਨਿਤ ਮਿਆਰੀ ਰੂਪ ਵਰਤਿਆ।","ਪਾਠ ਪੁਸਤਕ ਵਿੱਚ ਭਾਸ਼ਾ ਦਾ ਮਿਆਰੀ ਰੂਪ ਵਰਤਿਆ ਗਿਆ ਹੈ।"],
  ["TAKSALI","ਖ਼ਬਰਾਂ ਪੜ੍ਹਨ ਵੇਲੇ ਵੱਖਰੇ ਇਲਾਕਿਆਂ ਦੇ ਸਰੋਤਿਆਂ ਲਈ ਸਾਂਝਾ ਮਿਆਰੀ ਉਚਾਰਨ ਵਰਤਿਆ ਗਿਆ।","ਇੱਥੇ ਭਾਸ਼ਾ ਦੇ ਪ੍ਰਵਾਨਿਤ ਮਿਆਰੀ ਰੂਪ ਦੀ ਗੱਲ ਹੈ।"],
  ["UPBHASHA","ਇੱਕੋ ਭਾਸ਼ਾ ਦੇ ਦੋ ਖੇਤਰਾਂ ਵਿੱਚ ਸ਼ਬਦਾਵਲੀ ਤੇ ਉਚਾਰਨ ਵੱਖਰੇ ਹਨ। ਹਰੇਕ ਖੇਤਰੀ ਰੂਪ ਦਾ ਨਾਂ ਦੱਸਣਾ ਹੈ।","ਇੱਕੋ ਭਾਸ਼ਾ ਦੇ ਖੇਤਰੀ ਰੂਪ ਨੂੰ ਉਪਭਾਸ਼ਾ ਕਹਿੰਦੇ ਹਨ।"],
  ["UPBHASHA","ਸਰਵੇਖਣ ਵਿੱਚ ਪੰਜਾਬੀ ਦੇ ਮਾਝੀ ਅਤੇ ਦੁਆਬੀ ਰੂਪਾਂ ਨੂੰ ਇਲਾਕੇ ਅਨੁਸਾਰ ਦਰਜ ਕੀਤਾ ਗਿਆ।","ਮਾਝੀ ਤੇ ਦੁਆਬੀ ਪੰਜਾਬੀ ਦੇ ਖੇਤਰੀ ਰੂਪ ਹਨ।"],
  ["LIPI","ਬੱਚੇ ਨੇ ਸੁਣੇ ਹੋਏ ਬੋਲ ਲਿਖਣ ਲਈ ਗੁਰਮੁਖੀ ਦੇ ਚਿੰਨ੍ਹਾਂ ਦਾ ਪ੍ਰਬੰਧ ਵਰਤਿਆ।","ਧੁਨੀਆਂ ਨੂੰ ਲਿਖ ਕੇ ਦਰਸਾਉਣ ਵਾਲਾ ਚਿੰਨ੍ਹ ਪ੍ਰਬੰਧ ਲਿਪੀ ਹੈ।"],
  ["LIPI","ਉਹੀ ਪੰਜਾਬੀ ਕਵਿਤਾ ਗੁਰਮੁਖੀ ਤੋਂ ਸ਼ਾਹਮੁਖੀ ਵਿੱਚ ਲਿਖੀ ਗਈ। ਬਦਲੇ ਹੋਏ ਪ੍ਰਬੰਧ ਦੀ ਪਛਾਣ ਕਰਨੀ ਹੈ।","ਬੋਲੀ ਪੰਜਾਬੀ ਹੀ ਰਹੀ। ਲਿਖਣ ਲਈ ਵਰਤੇ ਚਿੰਨ੍ਹ ਬਦਲੇ ਹਨ।"],
];
const roles=cases.map(([id,s,why],i)=>{
  const target=TERMS.find(t=>t.id===id)!;
  return item(`“${s}”\nਇਸ ਪ੍ਰਸੰਗ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਢੁੱਕਦਾ ਹੈ?`,target.termPa,
    TERMS.filter(t=>cases.some(c=>t.id===c[0])&&t.id!==id).map(t=>t.termPa),why,"CP017-ROLE-"+i);
});

// Region index, short local phrase, standard equivalent and contrastive alternatives.
const local:readonly (readonly [number,string,string,string,string,string])[]=[
  [0,"ਮੈਂ ਮੇਲਾ ਡਿੱਠਾ।","ਵੇਖਿਆ","ਸੁਣਿਆ","ਲਾਇਆ","ਛੱਡਿਆ"],
  [0,"ਉਹ ਕੀ ਅਹਾਂਦਾ ਹੈ?","ਆਖਦਾ","ਕਰਦਾ","ਸੁਣਦਾ","ਲਿਖਦਾ"],
  [0,"ਭਾਉ, ਜ਼ਰਾ ਇੱਧਰ ਆ।","ਭਾਈ","ਪਿਤਾ","ਪੁੱਤਰ","ਮਿੱਤਰ"],
  [0,"ਕੱਪੜਾ ਧਿੱਪਾ ਹੈ।","ਭਿੱਜਿਆ","ਸੁੱਕਿਆ","ਫਟਿਆ","ਸਿਲਿਆ"],
  [1,"ਮੁੰਡਾ ਘਰ ਸੀਗਾ।","ਸੀ","ਹੈ","ਹੋਵੇਗਾ","ਹੁੰਦਾ ਹੈ"],
  [1,"ਕੁੜੀ ਸਕੂਲ ਸੀਗੀ।","ਸੀ","ਹੈ","ਹੋਵੇਗੀ","ਹੁੰਦੀ ਹੈ"],
  [1,"ਬੱਚੇ ਗਏ ਹੋਏ ਆ।","ਹਨ","ਸੀ","ਹੋਣਗੇ","ਸਨ"],
  [1,"ਤੁਸੀਂ ਆਏ ਦੇ ਨੀਂ।","ਹੀ ਨਹੀਂ","ਤਾਂ ਸਹੀ","ਜ਼ਰੂਰ","ਪਹਿਲਾਂ ਹੀ"],
  [2,"ਅਸੀਂ ਤੜਕੇ ਰਵਾਨਾ ਹੋਏ।","ਸਵੇਰੇ","ਦੁਪਹਿਰੇ","ਸ਼ਾਮ ਨੂੰ","ਅੱਧੀ ਰਾਤ ਨੂੰ"],
  [2,"ਆਥਣ ਨੂੰ ਘਰ ਮੁੜ ਆਈਂ।","ਸ਼ਾਮ","ਸਵੇਰ","ਦੁਪਹਿਰ","ਅੱਧੀ ਰਾਤ"],
  [2,"ਬਾਈ, ਮੇਰੀ ਗੱਲ ਸੁਣ।","ਭਾਈ","ਭੈਣ","ਅਧਿਆਪਕ","ਚਾਚਾ"],
  [2,"ਉਹ ਤੀਮੀਂ ਖੇਤ ਵਿੱਚ ਹੈ।","ਔਰਤ","ਬੱਚਾ","ਗਾਂ","ਆਦਮੀ"],
  [3,"ਇਬ ਚੱਲੀਏ।","ਹੁਣ","ਬਾਅਦ ਵਿੱਚ","ਭਲਕੇ","ਰਾਤ ਨੂੰ"],
  [3,"ਹਮਾਨੂੰ ਵੀ ਦੱਸੋ।","ਸਾਨੂੰ","ਤੁਹਾਨੂੰ","ਉਨ੍ਹਾਂ ਨੂੰ","ਉਸ ਨੂੰ"],
  [3,"ਉਹ ਕੱਲ੍ਹ ਆਇਆ ਤੀ।","ਆਇਆ ਸੀ","ਆਉਂਦਾ ਹੈ","ਆਵੇਗਾ","ਆ ਰਿਹਾ ਹੈ"],
  [3,"ਮੁੰਡਾ ਸਕੂਲ ਗਿਆ ਤੀ।","ਗਿਆ ਸੀ","ਜਾਂਦਾ ਹੈ","ਜਾਵੇਗਾ","ਜਾ ਰਿਹਾ ਹੈ"],
];
const focus=["ਡਿੱਠਾ","ਅਹਾਂਦਾ","ਭਾਉ","ਧਿੱਪਾ","ਸੀਗਾ","ਸੀਗੀ","ਆ","ਦੇ ਨੀਂ","ਤੜਕੇ","ਆਥਣ","ਬਾਈ","ਤੀਮੀਂ","ਇਬ","ਹਮਾਨੂੰ","ਆਇਆ ਤੀ","ਗਿਆ ਤੀ"];
const standard=local.map(([d,s,a,...others],i)=>item(
  `“${s}”\nਇਸ ${DIALECTS[d]!.namePa} ਉਦਾਹਰਨ ਵਿੱਚ ‘${focus[i]}’ ਦਾ ਮਿਆਰੀ ਪੰਜਾਬੀ ਵਿੱਚ ਕੀ ਭਾਵ ਹੈ?`,
  a,others,`ਇੱਥੇ ‘${focus[i]}’ ਦਾ ਭਾਵ ‘${a}’ ਹੈ। ਮਿਆਰੀ ਰੂਪ — ${s.replace(focus[i]!,a)}`,"CP017-LOCAL-"+i));
const regions=local.map(([d,s],i)=>{
  const region=DIALECTS[d]!,place=region.places[i%region.places.length]!;
  return item(`“${s}”\n${place} ਦੇ ਸੰਦਰਭ ਵਿੱਚ ਦਿੱਤਾ ਇਹ ਨਮੂਨਾ ਕਿਹੜੀ ਰਵਾਇਤੀ ਬੋਲੀ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ?`,
    region.namePa,DIALECTS.slice(0,4).filter(x=>x!==region).map(x=>x.namePa),
    `${place} ਦਾ ਰਵਾਇਤੀ ਸੰਬੰਧ ${region.namePa} ਨਾਲ ਹੈ। ਇਸ ਨਮੂਨੇ ਵਿੱਚ ‘${focus[i]}’ ਦਾ ਭਾਵ ‘${local[i]![2]}’ ਹੈ।`,
    "CP017-LOCAL-"+i,"CP017-PLC-"+place);
});
const changes=[
  ["ਕਾਲ","ਜਾਲ"],["ਦਾਲ","ਤਾਲ"],["ਨਾਲ","ਮਾਲ"],["ਚਾਲ","ਤਾਲ"],["ਹਾਰ","ਤਾਰ"],
  ["ਦਾਨ","ਮਾਨ"],["ਰਾਤ","ਬਾਤ"],["ਮੇਲ","ਤੇਲ"],["ਜਲ","ਬਲ"],["ਤਨ","ਮਨ"],
  ["ਕਰ","ਡਰ"],["ਕਲਮ","ਕਸਮ"],["ਹਾਲ","ਚਾਲ"],["ਸਾਲ","ਦਾਲ"],["ਬਲ","ਪਲ"],
  ["ਨਾਮ","ਦਾਮ"],["ਚਾਰ","ਪਾਰ"],["ਰੰਗ","ਜੰਗ"],["ਪਾਣੀ","ਰਾਣੀ"],["ਦਿਲ","ਤਿਲ"],
] as const;
const phonemes=changes.map(([a,b],i)=>{
  const at=[...a].findIndex((v,j)=>v!==[...b][j]);
  const x=[...a][at]!,y=[...b][at]!;
  return item(`‘${a}’ ਤੋਂ ‘${b}’ ਬਣਾਉਣ ਵੇਲੇ ਵਿਅੰਜਨ ਵਿੱਚ ਕਿਹੜੀ ਤਬਦੀਲੀ ਹੋਈ ਹੈ?`,x+" ਤੋਂ "+y,
    [y+" ਤੋਂ "+x,x+" ਤੋਂ "+(["ਸ","ਨ","ਕ"].find(z=>z!==x&&z!==y)!),"ਸਿਰਫ਼ ਸਵਰ ਬਦਲਿਆ ਹੈ"],
    `‘${a}’ ਵਿੱਚ ‘${x}’ ਦੀ ਥਾਂ ‘${y}’ ਨਾਲ ‘${b}’ ਬਣਿਆ। ਇੱਕ ਧੁਨੀ ਦੀ ਤਬਦੀਲੀ ਨਾਲ ਅਰਥ ਵੀ ਬਦਲਿਆ ਹੈ।`,"CP017-MIN-"+i);
});


const initials=[
  ["ਕਣਕ","ਖੇਤ","ਗਾਂ","ਘਰ"],["ਚਾਹ","ਛੱਤ","ਜਲ","ਝੰਡਾ"],
  ["ਟੋਕਰੀ","ਠੰਢ","ਡੱਬਾ","ਢੋਲ"],["ਤਾਰ","ਥਾਲ","ਦਾਲ","ਧਾਗਾ"],
  ["ਪਾਣੀ","ਫਲ","ਬਾਗ਼","ਭਰਾ"],
] as const;
// Each set follows the five traditional rows. Keep the existing set first.
const wordSets=[
  initials,
  [["ਕਾਗਜ਼","ਖੰਭ","ਗੱਡੀ","ਘੜੀ"],["ਚਮਚਾ","ਛਾਂ","ਜੰਗਲ","ਝੀਲ"],
   ["ਟਾਹਣੀ","ਠੰਢਾ","ਡਾਕ","ਢੱਕਣ"],["ਤੋਤਾ","ਥੈਲਾ","ਦੁੱਧ","ਧੁੱਪ"],["ਪੱਤਾ","ਫੁੱਲ","ਬੱਚਾ","ਭੈਣ"]],
  [["ਕੁੜੀ","ਖੂਹ","ਗੁੜ","ਘੋੜਾ"],["ਚੰਦ","ਛੜੀ","ਜੁੱਤੀ","ਝੂਲਾ"],
   ["ਟਮਾਟਰ","ਠੋਕਰ","ਡੋਰੀ","ਢਾਲ"],["ਤਿਤਲੀ","ਥਾਲੀ","ਦਿਨ","ਧਰਤੀ"],["ਪਿੰਡ","ਫੱਟੀ","ਬੱਦਲ","ਭਾਰ"]],
  [["ਕਿਤਾਬ","ਖੇਡ","ਗੇਂਦ","ਘਾਹ"],["ਚਿੜੀ","ਛਿਲਕਾ","ਜਹਾਜ਼","ਝਾੜੂ"],
   ["ਟੋਪੀ","ਠੇਲਾ","ਡੰਡਾ","ਢੇਰ"],["ਤਾਰਾ","ਥਾਂ","ਦੀਵਾ","ਧਨ"],["ਪਹਾੜ","ਫੁਲਕਾ","ਬੂਟਾ","ਭੋਜਨ"]],
  [["ਕੰਧ","ਖਿੜਕੀ","ਗੋਭੀ","ਘੜਾ"],["ਚਾਵਲ","ਛੋਲਾ","ਜਾਲ","ਝਰਨਾ"],
   ["ਟਾਪੂ","ਠਿਕਾਣਾ","ਡੱਡੂ","ਢਲਾਣ"],["ਤਸਵੀਰ","ਥਾਪ","ਦਰਿਆ","ਧੂੰਆਂ"],["ਪਤੰਗ","ਫੁਹਾਰ","ਬੱਕਰੀ","ਭੁੱਖ"]],
] as const;
const words=wordSets.flatMap((set,k)=>set.flatMap((row,r)=>row.map((w,c)=>({
  w,r,c,id:k===0?`CP017-WORD-${r}-${c}`:`CP017-WORD-${r}-${c}-${k}`,
}))));
const locations=words.map(({w,r,c,id})=>{
  const row=SOUND_ROWS[r]!;
  return item(`‘${w}’ ਦੀ ਪਹਿਲੀ ਧੁਨੀ ਬੋਲਣ ਵੇਲੇ ਉਚਾਰਨ ਅੰਗਾਂ ਦੀ ਕਿਹੜੀ ਹਰਕਤ ਹੁੰਦੀ ਹੈ?`,
    PLACE_NOTES[r]!,PLACE_NOTES.filter((_,j)=>r!==j),
    `‘${w}’ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ‘${row.letters[c]}’ ਹੈ। ਇਹ ${row.placePa} ਧੁਨੀ ਹੈ। ਇਸ ਦੇ ਉਚਾਰਨ ਵੇਲੇ ${PLACE_NOTES[r]}।`,
    id);
});
const diagnosis=words.filter(({c})=>c<3).map(({w,r,c,id})=>{
  const k=SOUND_KINDS[c]!;
  return item(`‘${w}’ ਸ਼ਬਦ ਦੇ ਪਹਿਲੇ ਵਿਅੰਜਨ ਨੂੰ ਘੋਸ਼ ਅਤੇ ਪ੍ਰਾਣ ਅਨੁਸਾਰ ਕਿਵੇਂ ਵੰਡੋਗੇ?`,
    k.namePa,[...SOUND_KINDS.slice(0,3).filter(x=>x!==k).map(x=>x.namePa),"ਸਵਰ"],
    `‘${w}’ ਦੀ ਪਹਿਲੀ ਧੁਨੀ ‘${SOUND_ROWS[r]!.letters[c]}’ ਹੈ। ${k.whyPa}। ਇਸ ਲਈ ਇਹ ${k.namePa} ਹੈ।`,
    id);
});
// Preserve the first 60 pairs. New sets contrast two different places per word.
const combined=locations.flatMap((a,i)=>(i<20?[1,5,9]:[5,9]).map(step=>{
  const j=i-i%20+(i+step)%20;
  const r=words[i]!.r,s=words[j]!.r;
  const b=locations[j]!;
  const key=SOUND_ROWS[r]!.placePa,other=SOUND_ROWS[s]!.placePa;
  const x=SOUND_ROWS[(r+1)%5]!.placePa,y=SOUND_ROWS[(s+2)%5]!.placePa;
  return item(`‘${words[i]!.w}’ ਅਤੇ ‘${words[j]!.w}’ ਦੀਆਂ ਪਹਿਲੀਆਂ ਧੁਨੀਆਂ ਦੇ ਉਚਾਰਨ ਸਥਾਨ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
    pair(key,other),[pair(x,other),pair(key,y),pair(x,y)],
    `1. ${a.explanation}\n2. ${b.explanation}`,...a.authorityIds,...b.authorityIds);
}));
// Compare each unordered pair once, including contrasts within the same place.
const sounds=SOUND_ROWS.flatMap((row,r)=>[0,1,2].map(c=>({row,r,c})));
const contrasts=sounds.flatMap(({row,r,c},i)=>
  sounds.slice(i+1).map(({row:other,r:j,c:d})=>{
    const left=row.letters[c]!,right=other.letters[d]!;
    const a=SOUND_KINDS[c]!,b=SOUND_KINDS[d]!;
    return item(`‘${left}’ ਅਤੇ ‘${right}’ ਲਈ ਘੋਸ਼ ਤੇ ਪ੍ਰਾਣ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?`,pair(a.namePa,b.namePa),
      [pair(SOUND_KINDS[(c+1)%3]!.namePa,b.namePa),pair(a.namePa,SOUND_KINDS[(d+2)%3]!.namePa),pair(SOUND_KINDS[(c+1)%3]!.namePa,SOUND_KINDS[(d+2)%3]!.namePa)],
      `‘${left}’ ${a.namePa} ਹੈ। ${a.whyPa}।\n‘${right}’ ${b.namePa} ਹੈ। ${b.whyPa}।`,
      `CP017-SND-${r+1}-${c+1}`,`CP017-SND-${j+1}-${d+1}`);
  }));
const examples=[
  ["ਮਾਂ","ਆ ਦੀ ਧੁਨੀ ਉਚਾਰਦਿਆਂ ਹਵਾ ਨੱਕ ਰਾਹੀਂ ਵੀ ਲੰਘਦੀ ਹੈ",8],
  ["ਗਾਂ","ਅੰਤਲੇ ਸਵਰ ਨੂੰ ਨੱਕ ਦੀ ਗੂੰਜ ਨਾਲ ਬੋਲਿਆ ਜਾਂਦਾ ਹੈ",8],
  ["ਹਾਂ","ਆ ਦੇ ਉਚਾਰਨ ਵਿੱਚ ਮੂੰਹ ਦੇ ਨਾਲ ਨੱਕ ਦੀ ਵੀ ਵਰਤੋਂ ਹੁੰਦੀ ਹੈ",8],
  ["ਮੀਂਹ","ਈ ਦੇ ਨਾਲ ਨੱਕ ਦੀ ਗੂੰਜ ਵੀ ਸੁਣਦੀ ਹੈ",8],
  ["ਸੱਪ","ਪ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਉਚਾਰੀ ਜਾਂਦੀ ਹੈ",9],
  ["ਅੱਖ","ਖ ਦਾ ਉਚਾਰਨ ਦੁੱਗਣਾ ਹੈ",9],
  ["ਸੱਚ","ਚ ਨੂੰ ਦੁੱਗਣਾ ਬੋਲਦੇ ਹਾਂ",9],
  ["ਪੱਕਾ","ਕ ਦਾ ਉਚਾਰਨ ਦੁੱਗਣਾ ਹੋਇਆ ਹੈ",9],
  ["ਸ਼ੇਰ","ਪਹਿਲੀ ਧੁਨੀ ਵੇਲੇ ਹਵਾ ਤੰਗ ਰਾਹ ਵਿੱਚੋਂ ਰਗੜ ਖਾਂਦੀ ਹੈ",6],
  ["ਸੇਬ","ਸ ਦੀ ਧੁਨੀ ਵਿੱਚ ਹਵਾ ਦਾ ਰਾਹ ਤੰਗ ਹੈ ਪਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ ਨਹੀਂ",6],
  ["ਕਮਲ","ਕ ਬੋਲਣ ਲਈ ਹਵਾ ਦਾ ਰਾਹ ਬੰਦ ਕਰ ਕੇ ਅਚਾਨਕ ਖੋਲ੍ਹਦੇ ਹਾਂ",7],
  ["ਪਲ","ਪ ਉਚਾਰਨ ਲਈ ਹੋਠ ਬੰਦ ਕਰ ਕੇ ਹਵਾ ਇਕਦਮ ਛੱਡਦੇ ਹਾਂ",7],
  ["ਘੋੜਾ","‘ਕੋੜਾ’ ਦੇ ਮੁਕਾਬਲੇ ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਘੱਟ ਹੁੰਦੀ ਹੈ",10],
  ["ਕੋੜਾ","‘ਘੋੜਾ’ ਨਾਲੋਂ ਪੱਧਰੀ ਆਵਾਜ਼ ਇਸ ਦੇ ਅਰਥ ਨੂੰ ਵੱਖ ਕਰਦੀ ਹੈ",10],
  ["ਕਿਤਾਬ","ਦੂਜੇ ਉਚਾਰਖੰਡ ਨੂੰ ਪਹਿਲੇ ਨਾਲੋਂ ਵੱਧ ਜ਼ੋਰ ਨਾਲ ਬੋਲਿਆ ਗਿਆ",11],
  ["ਪਾਣੀ","ਬੁਲਾਰੇ ਨੇ ਪਹਿਲੇ ਉਚਾਰਖੰਡ ਉੱਤੇ ਵੱਧ ਜ਼ੋਰ ਦਿੱਤਾ",11],
] as const;
const applied=examples.map(([w,cue,k],i)=>{
  const key=features[k]![0], pool=k<8?[0,1,6,7]:[8,9,10,11];
  const rules: Record<number,string>={
    6:"ਹਵਾ ਤੰਗ ਰਾਹ ਵਿੱਚੋਂ ਲੰਘੇ ਤਾਂ ਰਗੜ ਪੈਦਾ ਹੁੰਦੀ ਹੈ। ਇਹ ਰਗੜਵੇਂ ਵਿਅੰਜਨ ਦੀ ਪਛਾਣ ਹੈ।",
    7:"ਹਵਾ ਪਹਿਲਾਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੁਕਦੀ ਹੈ ਤੇ ਫਿਰ ਅਚਾਨਕ ਨਿਕਲਦੀ ਹੈ। ਇਹ ਡੱਕਵੇਂ ਵਿਅੰਜਨ ਦਾ ਲੱਛਣ ਹੈ।",
    8:"ਸਵਰ ਨੂੰ ਬੋਲਣ ਵੇਲੇ ਹਵਾ ਨੱਕ ਵਿੱਚੋਂ ਵੀ ਨਿਕਲੇ ਤਾਂ ਉਸ ਲੱਛਣ ਨੂੰ ਨਾਸਿਕਤਾ ਕਹਿੰਦੇ ਹਾਂ।",
    9:"ਅੱਧਕ ਅਗਲੇ ਵਿਅੰਜਨ ਦੇ ਦੁੱਗਣੇ ਉਚਾਰਨ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ। ਇਸ ਲੱਛਣ ਨੂੰ ਦੁੱਤਤਾ ਕਹਿੰਦੇ ਹਾਂ।",
    10:"ਇੱਥੇ ਅਰਥ ਦਾ ਫ਼ਰਕ ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਨਾਲ ਪੈਂਦਾ ਹੈ। ਇਸ ਨੂੰ ਸੁਰ ਕਹਿੰਦੇ ਹਾਂ।",
    11:"ਇੱਕ ਉਚਾਰਖੰਡ ਨੂੰ ਬਾਕੀਆਂ ਨਾਲੋਂ ਵਧੇਰੇ ਜ਼ੋਰ ਨਾਲ ਬੋਲਣ ਨੂੰ ਬਲ ਕਹਿੰਦੇ ਹਾਂ।",
  };
  return item(`‘${w}’ ਵਿੱਚ ${cue}। ਦਿੱਤੇ ਵੇਰਵੇ ਅਨੁਸਾਰ ਕਿਹੜਾ ਲੱਛਣ ਜਾਂ ਧੁਨੀ ਵਰਗ ਲਾਗੂ ਹੁੰਦਾ ਹੈ?`,
    key,pool.filter(x=>x!==k).map(x=>features[x]![0]),
    rules[k]!,"CP017-EX-"+i);
});
const bound=[
  ["ਦੁਕਾਨ","ਦੁਕਾਨਾਂ","ਆਂ"],["ਰਾਤ","ਰਾਤਾਂ","ਆਂ"],["ਗੱਲ","ਗੱਲਾਂ","ਆਂ"],
  ["ਕਿਤਾਬ","ਕਿਤਾਬਾਂ","ਆਂ"],["ਕਾਪੀ","ਕਾਪੀਆਂ","ਆਂ"],["ਕੁੜੀ","ਕੁੜੀਆਂ","ਆਂ"],
  ["ਸੜਕ","ਸੜਕਾਂ","ਆਂ"],["ਬੱਸ","ਬੱਸਾਂ","ਆਂ"],["ਨਦੀ","ਨਦੀਆਂ","ਆਂ"],
  ["ਖੇਡ","ਖੇਡਾਂ","ਆਂ"],["ਕੁਰਸੀ","ਕੁਰਸੀਆਂ","ਆਂ"],["ਚਿੱਠੀ","ਚਿੱਠੀਆਂ","ਆਂ"],
] as const;
const morphology=bound.map(([root,w,end],i)=>{
  const free=[0,2,3,6,9,11].includes(i);
  return item(`‘${root}’ ਤੋਂ ‘${w}’ ਬਣਿਆ। ਇਸ ਜੋੜੇ ਵਿੱਚ ${free?"ਇਕੱਲਾ ਵੀ ਵਰਤਿਆ ਜਾ ਸਕਣ ਵਾਲਾ":"ਬਹੁਵਚਨ ਦਾ ਭਾਵ ਦੇਣ ਵਾਲਾ ਬੰਧੇਜੀ"} ਭਾਵਾਂਸ਼ ਕਿਹੜਾ ਹੈ?`,
    free?root:"-"+end,[free?"-"+end:root,w,"-ਆ"],
    `‘${root}’ ਇਕੱਲਾ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ। ‘-${end}’ ਇਸ ਨਾਲ ਜੁੜ ਕੇ ਇੱਕ ਤੋਂ ਵੱਧ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ। ਇਸ ਲਈ ‘${root}’ ਸੁਤੰਤਰ ਤੇ ‘-${end}’ ਬੰਧੇਜੀ ਭਾਵਾਂਸ਼ ਹੈ।`,"CP017-MOR-"+i);
});
const scripts=[
  ["ਇੱਕ ਪੰਜਾਬੀ ਕਹਾਣੀ ਦੀਆਂ ਗੁਰਮੁਖੀ ਤੇ ਸ਼ਾਹਮੁਖੀ ਵਿੱਚ ਦੋ ਛਾਪਾਂ ਹਨ।","ਭਾਸ਼ਾ ਇੱਕ ਹੈ ਪਰ ਲਿਪੀਆਂ ਦੋ ਹਨ।"],
  ["ਇੱਕੋ ਪੰਜਾਬੀ ਗੀਤ ਦੇ ਬੋਲ ਪਹਿਲਾਂ ਸ਼ਾਹਮੁਖੀ ਤੇ ਫਿਰ ਗੁਰਮੁਖੀ ਵਿੱਚ ਲਿਖੇ ਹਨ।","ਭਾਸ਼ਾ ਇੱਕ ਹੈ ਪਰ ਲਿਪੀਆਂ ਦੋ ਹਨ।"],
  ["ਇੱਕ ਪੰਜਾਬੀ ਲੇਖ ਵਿੱਚ ‘ਮਾਂ’ ਦੀ ਥਾਂ ‘ਮਾਤਾ’ ਲਿਖਿਆ ਹੈ।","ਸ਼ਬਦ ਬਦਲਿਆ ਹੈ ਪਰ ਲਿਪੀ ਉਹੀ ਹੈ।"],
  ["ਪੰਜਾਬੀ ਦੇ ਇੱਕ ਵਾਕ ਵਿੱਚ ‘ਜਲ’ ਦੀ ਥਾਂ ‘ਪਾਣੀ’ ਲਿਖਿਆ ਹੈ।","ਸ਼ਬਦ ਬਦਲਿਆ ਹੈ ਪਰ ਲਿਪੀ ਉਹੀ ਹੈ।"],
  ["ਇੱਕੋ ਕਹਾਣੀ ਮਾਝੀ ਤੇ ਮਲਵਈ ਵਿੱਚ ਸੁਣਾਈ ਗਈ।","ਭਾਸ਼ਾ ਦੇ ਖੇਤਰੀ ਰੂਪ ਬਦਲੇ ਹਨ।"],
  ["ਇੱਕ ਗੱਲ ਪਹਿਲਾਂ ਦੁਆਬੀ ਤੇ ਫਿਰ ਪੁਆਧੀ ਵਿੱਚ ਕਹੀ ਗਈ।","ਭਾਸ਼ਾ ਦੇ ਖੇਤਰੀ ਰੂਪ ਬਦਲੇ ਹਨ।"],
  ["ਇੱਕ ਪੰਜਾਬੀ ਕਵਿਤਾ ਦਾ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕੀਤਾ ਗਿਆ।","ਭਾਸ਼ਾ ਬਦਲ ਕੇ ਅਰਥ ਪੇਸ਼ ਕੀਤੇ ਹਨ।"],
  ["ਪੰਜਾਬੀ ਭਾਸ਼ਣ ਦਾ ਹਿੰਦੀ ਵਿੱਚ ਅਨੁਵਾਦ ਸੁਣਾਇਆ ਗਿਆ।","ਭਾਸ਼ਾ ਬਦਲ ਕੇ ਅਰਥ ਪੇਸ਼ ਕੀਤੇ ਹਨ।"],
] as const;
const scriptUse=scripts.map(([s,a],i)=>item(`“${s}”\nਇੱਥੇ ਕਿਹੜੀ ਤਬਦੀਲੀ ਹੋਈ ਹੈ?`,a,
  [...new Set(scripts.map(x=>x[1]))].filter(x=>x!==a),
  [ "ਗੁਰਮੁਖੀ ਅਤੇ ਸ਼ਾਹਮੁਖੀ ਦੋਵੇਂ ਪੰਜਾਬੀ ਲਿਖਣ ਲਈ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।","ਦੋਵੇਂ ਸ਼ਬਦ ਗੁਰਮੁਖੀ ਵਿੱਚ ਹਨ। ਬਦਲਾਅ ਸ਼ਬਦ ਦੀ ਚੋਣ ਵਿੱਚ ਹੋਇਆ ਹੈ।",
    "ਇੱਥੇ ਪੰਜਾਬੀ ਦੀਆਂ ਦੋ ਉਪਭਾਸ਼ਾਵਾਂ ਦੀ ਵਰਤੋਂ ਕੀਤੀ ਗਈ ਹੈ।","ਅਨੁਵਾਦ ਵਿੱਚ ਮੂਲ ਗੱਲ ਦੂਜੀ ਭਾਸ਼ਾ ਵਿੱਚ ਦੱਸੀ ਜਾਂਦੀ ਹੈ।"][Math.floor(i/2)]!,
  "CP017-SCRIPT-"+i));


const main=DIALECTS.slice(0,4);
const allPlaces=main.flatMap((d,k)=>d.places.map(p=>({k,p})));
const mismatch=allPlaces.flatMap(({k,p},i)=>[1,2].map(step=>{
  const other=main[(k+step)%4]!;
  const label=(place:string,region:string)=>place+" — "+region;
  const correctPairs=main.filter((_,j)=>j!==k).map((d,j)=>[d.places[(i+j+step)%d.places.length]!,d.namePa] as const);
  const sample=createRng("location"+i+step).shuffle([p,...correctPairs.map(x=>x[0])]);
  return item(`${sample.join(", ")} ਲਈ ਦਿੱਤੇ ਇਲਾਕੇ ਅਤੇ ਰਵਾਇਤੀ ਬੋਲੀ ਦੇ ਜੋੜਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਜੋੜਾ ਗ਼ਲਤ ਹੈ?`,
    label(p,other.namePa),correctPairs.map(([place,region])=>label(place,region)),
    `${p} ਦਾ ਰਵਾਇਤੀ ਸੰਬੰਧ ${main[k]!.namePa} ਨਾਲ ਹੈ। ਇਸ ਲਈ ਇਸ ਨੂੰ ${other.namePa} ਨਾਲ ਜੋੜਨਾ ਠੀਕ ਨਹੀਂ।`,
    ...sample.map(place=>"CP017-PLC-"+place));
}));
const verdicts=["ਕੇਵਲ 1 ਅਤੇ 2","ਕੇਵਲ 1 ਅਤੇ 3","ਕੇਵਲ 2 ਅਤੇ 3","ਤਿੰਨੇ ਕਥਨ"];
const statements=SOUND_ROWS.flatMap((r,i)=>[0,1,2].flatMap(c=>[1,2].flatMap(step=>{
  const j=(i+step)%5,d=(c+step)%3;
  const x=r.letters[c]!,y=SOUND_ROWS[j]!.letters[d]!;
  const pattern=(3*i+c+step)%4;
  const first=pattern!==2,second=pattern!==1,third=pattern!==0;
  const one=first?r.placePa:SOUND_ROWS[j]!.placePa;
  const two=SOUND_KINDS[second?d:c]!.namePa;
  const aspirated=(c===1)===(d===1);
  const same=third?aspirated:!aspirated;
  return [item(`ਕਥਨ 1. ‘${x}’ ${one} ਧੁਨੀ ਹੈ।\nਕਥਨ 2. ‘${y}’ ${two} ਧੁਨੀ ਹੈ।\nਕਥਨ 3. ‘${x}’ ਤੇ ‘${y}’ ਪ੍ਰਾਣ ਅਨੁਸਾਰ ${same?"ਇੱਕੋ ਵਰਗ":"ਵੱਖਰੇ ਵਰਗਾਂ"} ਵਿੱਚ ਹਨ।\nਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?`,
    verdicts[pattern]!,verdicts.filter((_,k)=>k!==pattern),
    `‘${x}’ ${r.placePa} ਅਤੇ ${SOUND_KINDS[c]!.namePa} ਹੈ। ‘${y}’ ${SOUND_ROWS[j]!.placePa} ਅਤੇ ${SOUND_KINDS[d]!.namePa} ਹੈ। ${aspirated?"ਦੋਵੇਂ ਅਲਪ-ਪ੍ਰਾਣ ਹਨ।":"ਇੱਕ ਅਲਪ-ਪ੍ਰਾਣ ਅਤੇ ਦੂਜੀ ਮਹਾਂ-ਪ੍ਰਾਣ ਧੁਨੀ ਹੈ।"}`,
    `CP017-SND-${i+1}-${c+1}`,`CP017-SND-${j+1}-${d+1}`)];
})));
const readings=local.flatMap(([,s],i)=>[5,7].map(step=>{
  const j=(i+step)%local.length;
  return paired(lines(s,local[j]![1],`‘${focus[i]}’ ਤੇ ‘${focus[j]}’ ਦੇ ਮਿਆਰੀ ਪੰਜਾਬੀ ਰੂਪ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),standard[i]!,standard[j]!);
}));
// These are written descriptions, with no inference about a learner's accent.
const observations=[
  ["ਇੱਕੋ ਸ਼ਬਦ ਦੇ ਪਹਿਲੇ ਉਚਾਰਖੰਡ ਨੂੰ ਬਾਕੀਆਂ ਨਾਲੋਂ ਵੱਧ ਜ਼ੋਰ ਨਾਲ ਬੋਲਿਆ ਗਿਆ।",0],
  ["ਦੂਜੇ ਉਚਾਰਖੰਡ ਨੂੰ ਉਭਾਰਨਾ ਸੀ। ਬੁਲਾਰੇ ਨੇ ਉਸ ਹਿੱਸੇ ਉੱਤੇ ਵਧੇਰੇ ਜ਼ੋਰ ਦਿੱਤਾ।",0],
  ["ਦੋ ਉਚਾਰਖੰਡਾਂ ਦੀ ਲੰਬਾਈ ਇੱਕੋ ਹੈ ਪਰ ਪਹਿਲੇ ਉੱਤੇ ਜ਼ੋਰ ਵੱਧ ਹੈ।",0],
  ["ਸ਼ਬਦ ਦਾ ਆਖ਼ਰੀ ਉਚਾਰਖੰਡ ਵੱਧ ਜ਼ੋਰ ਨਾਲ ਸੁਣਾਈ ਦਿੰਦਾ ਹੈ।",0],
  ["‘ਘੋੜਾ’ ਅਤੇ ‘ਕੋੜਾ’ ਵਿੱਚ ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਦਾ ਫ਼ਰਕ ਅਰਥ ਬਦਲ ਦਿੰਦਾ ਹੈ।",1],
  ["ਉਚਾਰਨ ਵਿੱਚ ਨੀਵੀਂ, ਪੱਧਰੀ ਤੇ ਉੱਚੀ ਆਵਾਜ਼ ਨਾਲ ਸ਼ਬਦਾਂ ਦਾ ਨਿਖੇੜਾ ਕੀਤਾ ਗਿਆ।",1],
  ["ਦੋ ਸ਼ਬਦਾਂ ਦੀ ਪਛਾਣ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਪਿੱਚ ਦਾ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਸੁਣਿਆ ਗਿਆ।",1],
  ["‘ਕੋੜਾ’ ਦਾ ਪੱਧਰਾ ਅਤੇ ‘ਕੋਹੜਾ’ ਦਾ ਉੱਚਾ ਉਚਾਰਨ ਦੋ ਅਰਥਾਂ ਨੂੰ ਵੱਖ ਕਰਦਾ ਹੈ।",1],
  ["‘ਮਾਂ’ ਦੇ ਅੰਤਲੇ ਸਵਰ ਨੂੰ ਬੋਲਦਿਆਂ ਹਵਾ ਮੂੰਹ ਤੇ ਨੱਕ ਦੋਵਾਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ।",2],
  ["‘ਗਾਂ’ ਦੇ ਅੰਤ ਵਿੱਚ ਵੱਖਰਾ ਨ ਬੋਲਣ ਦੀ ਥਾਂ ਸਵਰ ਵਿੱਚ ਹੀ ਨੱਕ ਦੀ ਗੂੰਜ ਹੈ।",2],
  ["ਬੁਲਾਰੇ ਨੇ ‘ਹਾਂ’ ਦੇ ਆ ਨੂੰ ਨੱਕ ਦੀ ਗੂੰਜ ਨਾਲ ਉਚਾਰਿਆ।",2],
  ["ਸਵਰ ਦੀ ਲੰਬਾਈ ਤੇ ਪਿੱਚ ਉਹੀ ਰਹੀ ਪਰ ਹਵਾ ਦਾ ਕੁਝ ਹਿੱਸਾ ਨੱਕ ਰਾਹੀਂ ਨਿਕਲਿਆ।",2],
  ["‘ਪਤਾ’ ਤੋਂ ‘ਪੱਤਾ’ ਬਣਨ ਵੇਲੇ ਤ ਦਾ ਉਚਾਰਨ ਦੁੱਗਣਾ ਹੋਇਆ।",3],
  ["‘ਕੱਚਾ’ ਬੋਲਦਿਆਂ ਚ ਦੀ ਧੁਨੀ ਦੁੱਗਣੀ ਉਚਾਰੀ ਜਾਂਦੀ ਹੈ।",3],
  ["‘ਸੱਤ’ ਵਿੱਚ ਅੱਧਕ ਨੇ ਅਗਲੇ ਵਿਅੰਜਨ ਦੇ ਉਚਾਰਨ ਨੂੰ ਦੁੱਗਣਾ ਕੀਤਾ।",3],
  ["‘ਮਿੱਟੀ’ ਬੋਲਦਿਆਂ ਟ ਦੇ ਉਚਾਰਨ ਦੀ ਮਿਆਦ ਵਧਦੀ ਹੈ।",3],
] as const;
const properties=["ਬਲ","ਸੁਰ","ਨਾਸਿਕਤਾ","ਦੁੱਤਤਾ"];
const reasons=["ਉਚਾਰਖੰਡ ਉੱਤੇ ਪੈਣ ਵਾਲਾ ਜ਼ੋਰ ਬਲ ਹੈ।","ਆਵਾਜ਼ ਦੀ ਉਚਾਈ ਨਾਲ ਅਰਥ ਵੱਖ ਕਰਨ ਵਾਲਾ ਲੱਛਣ ਸੁਰ ਹੈ।","ਸਵਰ ਵਿੱਚ ਨੱਕ ਦੀ ਗੂੰਜ ਨੂੰ ਨਾਸਿਕਤਾ ਕਹਿੰਦੇ ਹਾਂ।","ਵਿਅੰਜਨ ਦੇ ਦੁੱਗਣੇ ਉਚਾਰਨ ਨੂੰ ਦੁੱਤਤਾ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।"];
const observed=observations.map(([s,k],i)=>item(`“${s}”\nਇਸ ਨਿਰੀਖਣ ਦੀ ਸਹੀ ਵਿਆਖਿਆ ਕਿਹੜੀ ਹੈ?`,
  reasons[k]!,reasons.filter((_,n)=>n!==k),`ਇੱਥੇ ਮੁੱਖ ਲੱਛਣ ‘${properties[k]}’ ਹੈ। ${reasons[k]}`,"CP017-OBS-"+i));
const observedPairs=observations.flatMap(([s],i)=>[3,7].map(step=>{
  const j=(i+step)%observations.length;
  const a=observed[i]!,b=observed[j]!;
  const k=observations[i]![1],l=observations[j]![1];
  const alt=[1,0,3,2];
  return paired(lines(s,observations[j]![0],"ਦੋਵਾਂ ਵੇਰਵਿਆਂ ਵਿੱਚ ਮੁੱਖ ਉਚਾਰਨ ਲੱਛਣ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।"),
    {...a,correctAnswer:properties[k]!,distractors:[properties[alt[k]!]!]},{...b,correctAnswer:properties[l]!,distractors:[properties[alt[l]!]!]});
}));


export const practice=[
  ["F15","PHONETICS_APPLICATION","Medium",featureRows],
  ["F16","PHONETICS_PAIRED","Hard",featurePairs],
  ["F17","LANGUAGE_ROLE","Easy",roles],
  ["F18","LOCAL_TO_STANDARD","Medium",standard],
  ["F19","SPEECH_IN_CONTEXT","Medium",regions],
  ["F20","CONTRASTIVE_CHANGE","Medium",phonemes],
  ["F21","ARTICULATOR_IN_WORD","Medium",locations],
  ["F22","INITIAL_FEATURES","Medium",diagnosis],
  ["F23","WORD_PAIR_PLACE","Hard",combined],
  ["F24","FEATURE_COMPARISON","Hard",contrasts],
  ["F25","FEATURE_IN_CONTEXT","Medium",applied],
  ["F26","MORPHEME_IN_WORD","Medium",morphology],
  ["F27","SCRIPT_OR_LANGUAGE","Easy",scriptUse],
  ["F28","INCORRECT_PAIR","Medium",mismatch],
  ["F29","THREE_CLAIMS","Hard",statements],
  ["F30","PAIRED_READINGS","Hard",readings],
  ["F31","SPEECH_OBSERVATION","Medium",observed],
  ["F32","PAIRED_OBSERVATIONS","Hard",observedPairs],
] as const;
export const practiceSources=features.length+cases.length+local.length+changes.length+locations.length+examples.length+bound.length+scripts.length+observations.length;

