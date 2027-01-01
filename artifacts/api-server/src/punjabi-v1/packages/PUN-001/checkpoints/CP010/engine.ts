import { related, relevance } from "../../../../core/related";
import {cases} from "./application";
import {examples} from "./examples";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import { CP010_AUTHORITIES,CP010_DOMAINS,cp010ItemsInDomain,type CP010Authority } from "./CP010-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP010 ${id} does not support ${actual}`);}
// Related senses can both answer a broad prompt. Never mark either one false.
const overlaps = [["ਉਪਜਾਊ","ਜ਼ਰਖ਼ੇਜ਼"],["ਦੈਨਿਕ","ਰੋਜ਼ਾਨਾ"],["ਅਤੁੱਲ","ਬੇਮਿਸਾਲ"],
 ["ਕੁਆਰਾ","ਛੜਾ"],["ਵਿਸ਼ਵਾਸਪਾਤਰ","ਵਿਸ਼ਵਾਸਯੋਗ"],["ਅਮਰ","ਅਬਿਨਾਸੀ"],["ਅਟੱਲ","ਸਦੀਵੀ"]];
function distinct(a:CP010Authority,b:CP010Authority){
 return a.id!==b.id && !overlaps.some(pair=>pair.includes(a.wordPa)&&pair.includes(b.wordPa));
}
function peers(a:CP010Authority){return cp010ItemsInDomain(a.domain).filter(x=>distinct(x,a));}

const ORDERED_DOMAIN_PAIRS:{first:CP010Authority;second:CP010Authority}[]=[];
for(const domain of CP010_DOMAINS){
 const items=cp010ItemsInDomain(domain);
 for(const first of items)for(const second of items)if(first.id!==second.id)ORDERED_DOMAIN_PAIRS.push({first,second});
}

// Fill the four ambiguous ranks from the tail to retain all other saved ordinals.
for(let i=0;i<ORDERED_DOMAIN_PAIRS.length;i++){
 const {first,second}=ORDERED_DOMAIN_PAIRS[i]!;
 if(!distinct(first,second))ORDERED_DOMAIN_PAIRS[i]=ORDERED_DOMAIN_PAIRS.pop()!;
}

function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP010-RETROFIT:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP010 ${input.familyId}: fewer than three distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 const parts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];
 const extra=["F05","F06","F07"].includes(input.familyId)?semanticHash(["SECONDARY",...parts].reverse()):"";
 const fingerprint=`CP010-${semanticHash(parts)}${extra}`;
 return {id:`PUN-001-CP010-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP010",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.0.0-retrofit-exhaustive",fingerprint,lifecycle:"REVIEW_ONLY"}};
}

function closePeers(a:CP010Authority,seed:number){
 const score=relevance(a.wordPa+" "+a.phrasePa,a.phrasePa);
 return createRng("CP010:peer:"+seed).shuffle(peers(a))
   .map(x=>({x,weight:score(x.wordPa+" "+x.phrasePa)}))
   .sort((u,v)=>v.weight-u.weight).slice(0,3).map(v=>v.x);
}
function easyWordDistractors(a:CP010Authority,seed:number){return closePeers(a,seed).map(x=>x.wordPa);}
function easyPhraseDistractors(a:CP010Authority,seed:number){return closePeers(a,seed).map(x=>x.phrasePa);}
function mapping(a:CP010Authority,b:CP010Authority=a){return `${a.phrasePa} — ${b.wordPa}`;}

function meaning(a:CP010Authority){
 return "‘"+a.wordPa+"’ — "+a.phrasePa+"। "+examples[a.id];
}
export function generateCP010F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");
 const i=ord(seed,CP010_AUTHORITIES.length),a=CP010_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F01",subtype:"DIRECT_PHRASE_TO_WORD",stem:pickVariant([`‘${a.phrasePa}’ ਲਈ ਢੁਕਵਾਂ ਇੱਕ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ‘${a.phrasePa}’ ਦਾ ਭਾਵ ਦੱਸਦਾ ਹੈ?`,`‘${a.phrasePa}’ ਦੀ ਥਾਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`],i),correctAnswer:a.wordPa,distractors:easyWordDistractors(a,seed),explanation:meaning(a),authorityIds:[a.id]});
}

export function generateCP010F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");
 const i=ord(seed,CP010_AUTHORITIES.length),a=CP010_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F02",subtype:"DIRECT_WORD_TO_PHRASE",stem:pickVariant([`‘${a.wordPa}’ ਦਾ ਸਹੀ ਅਰਥ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਕੰਸ਼ ‘${a.wordPa}’ ਦਾ ਭਾਵ ਦੱਸਦਾ ਹੈ?`,`‘${a.wordPa}’ ਕਿਸ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`],i),correctAnswer:a.phrasePa,distractors:easyPhraseDistractors(a,seed),explanation:`${examples[a.id]}\nਇਸ ਮਿਸਾਲ ਵਿੱਚ ‘${a.wordPa}’ ਦਾ ਭਾਵ ਹੈ ‘${a.phrasePa}’।`,authorityIds:[a.id]});
}

export function generateCP010F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F03");
 const i=ord(seed,CP010_AUTHORITIES.length),a=CP010_AUTHORITIES[i]!,ps=peers(a);
 return assemble({seed,difficulty,familyId:"F03",subtype:"SAME_DOMAIN_PHRASE_PRECISION",stem:pickVariant([`‘${a.phrasePa}’ ਲਈ ਸਭ ਤੋਂ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`,`‘${a.phrasePa}’ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,`‘${a.phrasePa}’ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ ਚੁਣੋ।`],i),correctAnswer:a.wordPa,distractors:ps.map(x=>x.wordPa),explanation:`‘${a.phrasePa}’ ਲਈ ‘${a.wordPa}’ ਵਰਤਦੇ ਹਾਂ।\nਫ਼ਰਕ ਵੇਖੋ। ‘${ps[0]!.wordPa}’ ਦਾ ਭਾਵ ਹੈ ‘${ps[0]!.phrasePa}’।`,authorityIds:[a.id,...ps.map(x=>x.id)]});
}

export function generateCP010F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");
 const i=ord(seed,CP010_AUTHORITIES.length),a=CP010_AUTHORITIES[i]!,ps=peers(a);
 return assemble({seed,difficulty,familyId:"F04",subtype:"SAME_DOMAIN_DEFINITION_PRECISION",stem:pickVariant([`‘${a.wordPa}’ ਦੀ ਸਭ ਤੋਂ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਚੁਣੋ।`,`‘${a.wordPa}’ ਲਈ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਕਿਹੜੀ ਹੈ?`,`‘${a.wordPa}’ ਦਾ ਠੀਕ ਭਾਵ ਦਰਸਾਉਣ ਵਾਲਾ ਵਾਕੰਸ਼ ਚੁਣੋ।`],i),correctAnswer:a.phrasePa,distractors:ps.map(x=>x.phrasePa),explanation:`‘${a.wordPa}’ ਅਤੇ ‘${ps[0]!.wordPa}’ ਦੇ ਅਰਥਾਂ ਵਿੱਚ ਫ਼ਰਕ ਹੈ।\n‘${a.wordPa}’ — ${a.phrasePa}।\n‘${ps[0]!.wordPa}’ — ${ps[0]!.phrasePa}।`,authorityIds:[a.id,...ps.map(x=>x.id)]});
}

export function generateCP010F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");
 const i=ord(seed,ORDERED_DOMAIN_PAIRS.length),{first:target,second:wrong}=ORDERED_DOMAIN_PAIRS[i]!;
 const otherPeers=peers(target).filter(x=>x.id!==wrong.id);
 const valid=createRng(`CP010:contrast:${i}`).pickDistinct(otherPeers.length>=3?otherPeers:[...otherPeers,wrong],3);
 return assemble({seed,difficulty,familyId:"F05",subtype:"INCORRECT_MAPPING",stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਕੰਸ਼–ਸ਼ਬਦ ਮੇਲ ਗ਼ਲਤ ਹੈ?", "ਕਿਹੜੇ ਵਾਕੰਸ਼ ਨਾਲ ਗ਼ਲਤ ਸ਼ਬਦ ਲਿਖਿਆ ਹੈ?", "ਵਾਕੰਸ਼ ਦਾ ਭਾਵ ਵੇਖ ਕੇ ਗ਼ਲਤ ਜੋੜਾ ਚੁਣੋ।"],i),correctAnswer:mapping(target,wrong),distractors:valid.map(x=>mapping(x)),explanation:`‘${target.phrasePa}’ ਲਈ ‘${target.wordPa}’ ਵਰਤਦੇ ਹਾਂ। ‘${wrong.wordPa}’ ਦਾ ਅਰਥ ਹੈ ‘${wrong.phrasePa}’।`,authorityIds:[target.id,wrong.id,...valid.map(x=>x.id)]});
}

export function generateCP010F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,CP010_AUTHORITIES.length),target=CP010_AUTHORITIES[i]!,ps=peers(target);
 const rng=createRng(`CP010:match:${i}`);
 let chosen=rng.pickDistinct(ps,3);
 if(chosen.some((x,j)=>!distinct(x,chosen[(j+1)%3]!))){
  chosen=[];
  for(const x of ps)if(chosen.length<3&&chosen.every(y=>distinct(x,y)))chosen.push(x);
 }
 const falsePairs=chosen.map((p,j)=>mapping(p,chosen[(j+1)%chosen.length]!));
 return assemble({seed,difficulty,familyId:"F06",subtype:"CORRECT_MAPPING",stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਵਾਕੰਸ਼ ਅਤੇ ਇੱਕ ਸ਼ਬਦ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "ਕਿਹੜਾ ਸ਼ਬਦ ਆਪਣੇ ਨਾਲ ਦਿੱਤੇ ਵਾਕੰਸ਼ ਦਾ ਪੂਰਾ ਭਾਵ ਦੱਸਦਾ ਹੈ?", "ਵਾਕੰਸ਼ ਅਤੇ ਸ਼ਬਦ ਦਾ ਸਹੀ ਜੋੜਾ ਚੁਣੋ।"],i),correctAnswer:mapping(target),distractors:falsePairs,explanation:meaning(target),authorityIds:[target.id,...chosen.map(x=>x.id)]});
}

export function generateCP010F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const i=ord(seed,ORDERED_DOMAIN_PAIRS.length),{first,second}=ORDERED_DOMAIN_PAIRS[i]!,ps=peers(first).filter(x=>distinct(x,second));
 const [x,y]=createRng(`CP010:pair:${i}`).pickDistinct(ps,2);
 const correct=`${first.wordPa} — ${second.wordPa}`;
 const distractors=[`${x!.wordPa} — ${second.wordPa}`,`${first.wordPa} — ${y!.wordPa}`,`${x!.wordPa} — ${y!.wordPa}`];
 return assemble({seed,difficulty,familyId:"F07",subtype:"ORDERED_DUAL_MAPPING",stem:pickVariant([`ਹੇਠ ਲਿਖੇ ਵਾਕੰਸ਼ ਪੜ੍ਹੋ:\n1. ${first.phrasePa}\n2. ${second.phrasePa}\nਦੋਵਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`,`ਹੇਠ ਲਿਖੇ ਵਾਕੰਸ਼ ਪੜ੍ਹੋ:\n1. ${first.phrasePa}\n2. ${second.phrasePa}\nਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਵਾਕੰਸ਼ ਲਈ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਸ਼ਬਦ ਢੁਕਵੇਂ ਹਨ?`,`ਹੇਠ ਲਿਖੇ ਵਾਕੰਸ਼ ਪੜ੍ਹੋ:\n1. ${first.phrasePa}\n2. ${second.phrasePa}\nਇਹਨਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ-ਜੋੜਾ ਚੁਣੋ।`],i),correctAnswer:correct,distractors,explanation:`${meaning(first)}\n${meaning(second)}`,authorityIds:[first.id,second.id]});
}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
export function generateCP010F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const pairCap=ORDERED_DOMAIN_PAIRS.length,cap=pairCap*4,r=ord(seed,cap),pattern=r%4,pairIndex=Math.floor(r/4),{first,second}=ORDERED_DOMAIN_PAIRS[pairIndex]!;
 const pool=peers(first).filter(x=>distinct(x,second));
 // Preserve the original provenance (and fingerprint) on unchanged true claims.
 const firstWrong=pattern<2?pool[0]!:pool[pairIndex%pool.length]!;
 const secondWrong=pattern%2===0?pool[0]!:pool[(pairIndex+1)%pool.length]!;
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const claim1=`‘${first.phrasePa}’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘${t1?first.wordPa:firstWrong.wordPa}’ ਹੈ।`;
 const claim2=`‘${second.phrasePa}’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘${t2?second.wordPa:secondWrong.wordPa}’ ਹੈ।`;
 const correct=VERDICTS[pattern]!;
 return assemble({seed,difficulty,familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",stem:pickVariant([`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਮੇਲਾਂ ਨੂੰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`],r),correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${meaning(first)}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${meaning(second)}`,authorityIds:[first.id,second.id,firstWrong.id,secondWrong.id]});
}

const formats = [
 ["F10","CASE_TO_TERM","Medium"],
 ["F11","TERM_TO_CASE","Medium"],
 ["F12","ORDERED_TRIPLE","Hard"],
 ["F13","COUNT_VALID_LINKS","Hard"],
] as const;

const applied = formats.map(([familyId,subtype,level])=>({
 familyId,subtype,targetDifficulties:[level] as PunjabiDifficulty[],semanticCapacity:cases.length,
 generate(seed:number,difficulty:PunjabiDifficulty){
  requireDiff(difficulty,[level],familyId);
  const i=ord(seed,cases.length);
  const group=Array.from({length:4},(_,j)=>cases[i-i%4+(i+j)%4]!);
  const [item,...others]=group;
  const {word,scene,reason,definition}=item!;
  const base={seed,difficulty,familyId,subtype};
  const authorityIds=group.map(x=>x.id);
  const note="‘"+word+"’ ਦਾ ਅਰਥ ਹੈ ‘"+definition+"’। "+reason;
  if(familyId==="F10")return assemble({...base,authorityIds,
   stem:"“"+scene+"”\n"+item!.ask, correctAnswer:word,
   distractors:others.map(x=>x.word),explanation:note});
  if(familyId==="F11")return assemble({...base,authorityIds,
   stem:"ਕਿਹੜੀ ਮਿਸਾਲ ‘"+word+"’ ਦਾ ਭਾਵ ਸਭ ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਮਝਾਉਂਦੀ ਹੈ?",
   correctAnswer:scene,distractors:others.map(x=>x.scene),explanation:"“"+scene+"”\n"+reason});
  const three=group.slice(0,3);
  if(familyId==="F12"){
   const [a,b,c]=three.map(x=>x.word) as [string,string,string];
   const line=(...terms:string[])=>terms.join(" — ");
   return assemble({...base,authorityIds:authorityIds.slice(0,3),
    stem:three.map((x,j)=>(j+1)+". "+x.definition).join("\n")+"\nਇਨ੍ਹਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਢੁਕਵੇਂ ਸ਼ਬਦ ਚੁਣੋ।",
    correctAnswer:line(a,b,c),distractors:[line(a,c,b),line(b,a,c),line(c,b,a)],
    explanation:three.map((x,j)=>(j+1)+". "+x.word+" — "+x.definition+"।").join("\n")});
  }
  const count=(i+Math.floor(i/4))%4;
  const labels=["ਕੋਈ ਵੀ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨੇ"];
  const order=[0,1,2];
  const pivot=Math.floor(i/4)%3;
  if(count===0)order.push(order.shift()!);
  if(count===1){
   order[(pivot+1)%3]=(pivot+2)%3;
   order[(pivot+2)%3]=(pivot+1)%3;
  }
  if(count===2)order[pivot]=3;
  const rows=three.map((entry,j)=>({entry,shown:group[order[j]!]!.word}));
  return assemble({...base,authorityIds,
   stem:rows.map(({entry,shown},j)=>(j+1)+". "+entry.definition+" — "+shown).join("\n")+"\nਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਜੋੜੇ ਸਹੀ ਹਨ?",
   correctAnswer:labels[count]!,distractors:labels,
   explanation:rows.map(({entry,shown},j)=>(j+1)+". "+(entry.word===shown?"ਸਹੀ":"ਗ਼ਲਤ")+"। "+entry.definition+" — "+entry.word+"।").join("\n")+"\nਸਹੀ ਜੋੜਿਆਂ ਦੀ ਗਿਣਤੀ "+count+" ਹੈ।"});
 }
}));

export const CP010_FAMILIES=[
 {familyId:"F01",subtype:"DIRECT_PHRASE_TO_WORD",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP010_AUTHORITIES.length,generate:generateCP010F01},
 {familyId:"F02",subtype:"DIRECT_WORD_TO_PHRASE",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP010_AUTHORITIES.length,generate:generateCP010F02},
 {familyId:"F03",subtype:"SAME_DOMAIN_PHRASE_PRECISION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP010_AUTHORITIES.length,generate:generateCP010F03},
 {familyId:"F04",subtype:"SAME_DOMAIN_DEFINITION_PRECISION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP010_AUTHORITIES.length,generate:generateCP010F04},
 {familyId:"F05",subtype:"INCORRECT_MAPPING",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:ORDERED_DOMAIN_PAIRS.length,generate:generateCP010F05},
 {familyId:"F06",subtype:"CORRECT_MAPPING",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP010_AUTHORITIES.length,generate:generateCP010F06},
 {familyId:"F07",subtype:"ORDERED_DUAL_MAPPING",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:ORDERED_DOMAIN_PAIRS.length,generate:generateCP010F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:ORDERED_DOMAIN_PAIRS.length*4,generate:generateCP010F08},
 ...applied,
] as const;

export function generateCP010Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){
 const eligible=CP010_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));
 const family=requestedFamilyId?CP010_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];
 if(!family)throw new Error(`Unknown CP010 family ${requestedFamilyId}`);
 if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);
 return family.generate(seed,difficulty);
}

export function getCP010BreadthReport(){
 const capacities=Object.fromEntries(CP010_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));
 return {totalAtomicAuthorities:CP010_AUTHORITIES.length+cases.length,applicationCount:cases.length,totalDomains:CP010_DOMAINS.length,orderedSameDomainPairs:ORDERED_DOMAIN_PAIRS.length,totalSemanticCapacity:CP010_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};
}
