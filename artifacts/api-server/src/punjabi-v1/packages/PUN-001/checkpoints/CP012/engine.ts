import { related } from "../../../../core/related";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import { CP012_AUTHORITIES,type CP012Authority } from "./CP012-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP012 ${id} does not support ${actual}`);}
function meaningTokens(value:string){
 return new Set(norm(value).replace(/[‘’“”"'.,;:!?()\-–—/]/g," ").split(/\s+/).filter(t=>t.length>1));
}
function meaningSimilarity(a:string,b:string){
 const aa=meaningTokens(a),bb=meaningTokens(b);
 if(!aa.size||!bb.size)return 0;
 let shared=0; for(const t of aa)if(bb.has(t))shared++;
 return shared/Math.max(aa.size,bb.size);
}
const isNear=(a:CP012Authority,b:CP012Authority)=>Boolean(a.nearIds?.includes(b.id)||b.nearIds?.includes(a.id));
function rankedPeers(a:CP012Authority){
 const candidates=CP012_AUTHORITIES
  .filter(x=>x.id!==a.id&&!isNear(a,x))
  .map(x=>({x,score:meaningSimilarity(a.meaningPa,x.meaningPa)}))
  .filter(v=>v.score<0.6)
  .sort((p,q)=>q.score-p.score||p.x.id.localeCompare(q.x.id))
  .map(v=>v.x);
 if(candidates.length<8)throw new Error(`CP012 ${a.id}: fewer than eight safe semantic peers`);
 return candidates;
}

// Keep eight contrasts per target. Reserve a slot for any missing second
// authority by giving up a redundant appearance, never a safety exclusion.
function buildPeers(){
 const ranked=new Map(CP012_AUTHORITIES.map(a=>[a,rankedPeers(a)]));
 const rows=new Map([...ranked].map(([a,list])=>[a,list.slice(0,8)]));
 const counts=new Map(CP012_AUTHORITIES.map(a=>[a,0]));
 for(const row of rows.values())for(const b of row)counts.set(b,counts.get(b)!+1);
 for(const b of CP012_AUTHORITIES){
  if(counts.get(b))continue;
  const eligible=[...ranked].filter(([,list])=>list.includes(b))
   .sort(([,x],[,y])=>x.indexOf(b)-y.indexOf(b));
  for(const [a] of eligible){
   const row=rows.get(a)!;
   const old=[...row].reverse().find(x=>counts.get(x)!>1);
   if(!old)continue;
   row[row.indexOf(old)]=b;
   counts.set(old,counts.get(old)!-1);
   counts.set(b,1);
   break;
  }
  if(!counts.get(b))throw new Error("CP012 missing second authority "+b.id);
 }
 return rows;
}
let peers:ReturnType<typeof buildPeers>|undefined;
function contrastPeers(a:CP012Authority){
 peers??=buildPeers();
 return peers.get(a)!;
}
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[];optionSources?:ReadonlyMap<string,readonly string[]>}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP012:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP012 ${input.familyId}: fewer than three distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 const authorityIds=[...new Set([...input.authorityIds,...selected.flatMap(d=>input.optionSources?.get(d)??[])])];
 const fingerprint=`CP012-${semanticHash([input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...authorityIds].sort().join(",")])}`;
 return {id:`PUN-001-CP012-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP012",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds,generatorRevision:"1.1.0-reference-audit",fingerprint,lifecycle:"REVIEW_ONLY"}};
}

export function generateCP012F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");
 const i=ord(seed,CP012_AUTHORITIES.length),a=CP012_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F01",subtype:"DIRECT_PROVERB_MEANING",stem:pickVariant([`ਅਖਾਣ ‘${a.proverbPa}’ ਦਾ ਸਹੀ ਭਾਵ ਕੀ ਹੈ?`,`‘${a.proverbPa}’ ਕਿਹੜੀ ਗੱਲ ਦਰਸਾਉਂਦਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ‘${a.proverbPa}’ ਦਾ ਢੁਕਵਾਂ ਅਰਥ ਚੁਣੋ।`],i),correctAnswer:a.meaningPa,distractors:a.distractors,explanation:a.explanationPa+" "+a.situationPa,authorityIds:[a.id]});
}

export function generateCP012F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");
 const i=ord(seed,CP012_AUTHORITIES.length),a=CP012_AUTHORITIES[i]!,ps=contrastPeers(a);
 return assemble({seed,difficulty,familyId:"F02",subtype:"FORWARD_PROVERB_COMPLETION",stem:pickVariant([`ਅਖਾਣ ‘${a.firstPartPa} ____’ ਪੂਰਾ ਕਰੋ।`,`‘${a.firstPartPa}’ ਤੋਂ ਬਾਅਦ ਅਖਾਣ ਦਾ ਸਹੀ ਹਿੱਸਾ ਕਿਹੜਾ ਹੈ?`,`ਅਖਾਣ ‘${a.firstPartPa} ____’ ਦਾ ਅਗਲਾ ਹਿੱਸਾ ਚੁਣੋ।`],i),correctAnswer:a.secondPartPa,distractors:ps.map(x=>x.secondPartPa),explanation:`ਪੂਰਾ ਅਖਾਣ ‘${a.proverbPa}’ ਹੈ। ${a.situationPa}`,authorityIds:[a.id],optionSources:new Map(ps.map(x=>[x.secondPartPa,[x.id]]))});
}

export function generateCP012F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F03");
 const i=ord(seed,CP012_AUTHORITIES.length),a=CP012_AUTHORITIES[i]!,ps=contrastPeers(a);
 return assemble({seed,difficulty,familyId:"F03",subtype:"MEANING_TO_PROVERB",stem:pickVariant([`‘${a.meaningPa}’ ਵਾਲੇ ਭਾਵ ਨੂੰ ਦਰਸਾਉਣ ਲਈ ਕਿਹੜਾ ਅਖਾਣ ਢੁਕਵਾਂ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਅਖਾਣ ‘${a.meaningPa}’ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ?`,`‘${a.meaningPa}’ ਦੇ ਭਾਵ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਅਖਾਣ ਚੁਣੋ।`],i),correctAnswer:a.proverbPa,distractors:ps.map(x=>x.proverbPa),explanation:`${a.situationPa}\nਇਸ ਸਥਿਤੀ ਉੱਤੇ ‘${a.proverbPa}’ ਅਖਾਣ ਢੁਕਦਾ ਹੈ। ${a.explanationPa}`,authorityIds:[a.id],optionSources:new Map(ps.map(x=>[x.proverbPa,[x.id]]))});
}

export function generateCP012F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");
 const i=ord(seed,CP012_AUTHORITIES.length),a=CP012_AUTHORITIES[i]!,ps=contrastPeers(a);
 return assemble({seed,difficulty,familyId:"F04",subtype:"REVERSE_PROVERB_COMPLETION",stem:pickVariant([`ਅਖਾਣ ‘____ ${a.secondPartPa}’ ਦਾ ਪਹਿਲਾ ਹਿੱਸਾ ਚੁਣੋ।`,`‘${a.secondPartPa}’ ਨਾਲ ਪੂਰਾ ਹੋਣ ਵਾਲੇ ਅਖਾਣ ਦਾ ਪਹਿਲਾ ਹਿੱਸਾ ਕਿਹੜਾ ਹੈ?`,`ਅਖਾਣ ‘____ ${a.secondPartPa}’ ਪੂਰਾ ਕਰੋ।`],i),correctAnswer:a.firstPartPa,distractors:ps.map(x=>x.firstPartPa),explanation:`ਅਖਾਣ ਦਾ ਪਹਿਲਾ ਹਿੱਸਾ ‘${a.firstPartPa}’ ਹੈ।\n${a.explanationPa}`,authorityIds:[a.id],optionSources:new Map(ps.map(x=>[x.firstPartPa,[x.id]]))});
}

function situationStem(situation:string,i:number){
 return pickVariant([`“${situation}”\nਇਸ ਸਥਿਤੀ ਲਈ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਅਖਾਣ ਕਿਹੜਾ ਹੈ?`,`“${situation}”\nਇਸ ਪ੍ਰਸੰਗ ਨਾਲ ਕਿਹੜਾ ਅਖਾਣ ਸਭ ਤੋਂ ਵੱਧ ਮੇਲ ਖਾਂਦਾ ਹੈ?`,`“${situation}”\nਇਸ ਸਥਿਤੀ ਨੂੰ ਦਰਸਾਉਣ ਲਈ ਸਹੀ ਅਖਾਣ ਚੁਣੋ।`],i);
}

export function generateCP012F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");
 const i=ord(seed,CP012_AUTHORITIES.length),a=CP012_AUTHORITIES[i]!,ps=contrastPeers(a);
 return assemble({seed,difficulty,familyId:"F05",subtype:"AUTHORED_SITUATION_TO_PROVERB",stem:situationStem(a.situationPa,i),correctAnswer:a.proverbPa,distractors:ps.map(x=>x.proverbPa),explanation:a.explanationPa,authorityIds:[a.id],optionSources:new Map(ps.map(x=>[x.proverbPa,[x.id]]))});
}

function mapping(a:CP012Authority,b:CP012Authority=a){return `${a.proverbPa} — ${b.meaningPa}`;}
export function generateCP012F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,CP012_AUTHORITIES.length),target=CP012_AUTHORITIES[i]!,ps=contrastPeers(target);
 // The borrowed meaning must not also suit the proverb it is placed beside.
 const optionSources=new Map<string,string[]>();
 const usedMeanings=new Set([target.id]);
 const falsePairs=[0,2,4,6].map(k=>{
  const x=ps[k]!,safe=contrastPeers(x).filter(y=>!usedMeanings.has(y.id)),y=safe.find(v=>v.id===ps[k+1]!.id)??safe[0]!;
  usedMeanings.add(y.id);
  optionSources.set(mapping(x,y),[x.id,y.id]);
  return mapping(x,y);
 });
 return assemble({seed,difficulty,familyId:"F06",subtype:"CORRECT_PROVERB_MEANING_PAIR",stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਅਖਾਣ ਅਤੇ ਭਾਵ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "ਕਿਹੜੇ ਅਖਾਣ ਦਾ ਭਾਵ ਠੀਕ ਦਿੱਤਾ ਹੈ?", "ਅਖਾਣ ਤੇ ਉਸ ਦਾ ਅਰਥ ਮਿਲਾ ਕੇ ਸਹੀ ਜੋੜਾ ਚੁਣੋ।"],i),correctAnswer:mapping(target),distractors:falsePairs,explanation:target.explanationPa+" "+target.situationPa,authorityIds:[target.id],optionSources});
}

function orderedPair(seed:number){
 const cap=CP012_AUTHORITIES.length*8,r=ord(seed,cap),firstIndex=Math.floor(r/8),first=CP012_AUTHORITIES[firstIndex]!,ps=contrastPeers(first),second=ps[r%8]!;
 return {r,first,second,ps};
}
export function generateCP012F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const {r,first,second,ps}=orderedPair(seed),others=ps.filter(x=>x.id!==second.id);
 const correct=`${first.proverbPa} — ${second.proverbPa}`;
 const x=others[0]!,y=contrastPeers(second).find(a=>a.id!==first.id&&a.id!==x.id)!;
 const distractors=[`${first.proverbPa} — ${y.proverbPa}`,`${x.proverbPa} — ${second.proverbPa}`,`${x.proverbPa} — ${y.proverbPa}`];
 return assemble({seed,difficulty,familyId:"F07",subtype:"ORDERED_DUAL_MEANING_TO_PROVERB",stem:pickVariant([`ਹੇਠ ਲਿਖੇ ਭਾਵ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਦੋਵਾਂ ਭਾਵਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਅਖਾਣ ਚੁਣੋ।`,`ਹੇਠ ਲਿਖੇ ਭਾਵ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਭਾਵ ਲਈ ਸਹੀ ਅਖਾਣ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,`ਹੇਠ ਲਿਖੇ ਭਾਵ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਇਹਨਾਂ ਭਾਵਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਸਹੀ ਅਖਾਣ-ਜੋੜਾ ਚੁਣੋ।`],r),correctAnswer:correct,distractors,explanation:`1. ${first.proverbPa} — ${first.situationPa}\n2. ${second.proverbPa} — ${second.situationPa}`,authorityIds:[first.id,second.id,x.id,y.id]});
}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
export function generateCP012F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const pairCap=CP012_AUTHORITIES.length*8,cap=pairCap*4,r=ord(seed,cap),pattern=r%4,pairSeed=Math.floor(r/4)+1,{first,second,ps}=orderedPair(pairSeed);
 const otherForFirst=ps.find(x=>x.id!==second.id)!;
 const secondPeers=contrastPeers(second).filter(x=>x!==first&&x!==otherForFirst),otherForSecond=secondPeers[ord(pairSeed,secondPeers.length)]!;
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const claim1=`‘${first.proverbPa}’ ਦਾ ਭਾਵ ‘${t1?first.meaningPa:otherForFirst.meaningPa}’ ਹੈ।`;
 const claim2=`‘${second.proverbPa}’ ਦਾ ਭਾਵ ‘${t2?second.meaningPa:otherForSecond.meaningPa}’ ਹੈ।`;
 const correct=VERDICTS[pattern]!;
 return assemble({seed,difficulty,familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",stem:pickVariant([`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਅਖਾਣ–ਭਾਵ ਕਥਨਾਂ ਨੂੰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`],r),correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${first.explanationPa}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${second.explanationPa}`,authorityIds:[first.id,second.id,...(t1?[]:[otherForFirst.id]),...(t2?[]:[otherForSecond.id])]});
}

export const CP012_FAMILIES=[
 {familyId:"F01",subtype:"DIRECT_PROVERB_MEANING",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F01},
 {familyId:"F02",subtype:"FORWARD_PROVERB_COMPLETION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F02},
 {familyId:"F03",subtype:"MEANING_TO_PROVERB",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F03},
 {familyId:"F04",subtype:"REVERSE_PROVERB_COMPLETION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F04},
 {familyId:"F05",subtype:"AUTHORED_SITUATION_TO_PROVERB",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F05},
 {familyId:"F06",subtype:"CORRECT_PROVERB_MEANING_PAIR",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length,generate:generateCP012F06},
 {familyId:"F07",subtype:"ORDERED_DUAL_MEANING_TO_PROVERB",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length*8,generate:generateCP012F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP012_AUTHORITIES.length*8*4,generate:generateCP012F08},
] as const;

export function generateCP012Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){
 const eligible=CP012_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));
 const family=requestedFamilyId?CP012_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];
 if(!family)throw new Error(`Unknown CP012 family ${requestedFamilyId}`);
 if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);
 return family.generate(seed,difficulty);
}
export function getCP012BreadthReport(){
 const capacities=Object.fromEntries(CP012_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));
 return {totalAtomicAuthorities:CP012_AUTHORITIES.length,totalSemanticCapacity:CP012_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};
}
