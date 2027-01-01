import { related } from "../../../../core/related";
import { situations } from "./situations";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import { CP011_AUTHORITIES,type CP011Authority } from "./CP011-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP011 ${id} does not support ${actual}`);}
function tokens(s:string){return new Set(norm(s).replace(/[‘’“”"'.,;:!?()\-–—/]/g," ").split(/\s+/).filter(x=>x.length>1));}
function similarity(a:string,b:string){const A=tokens(a),B=tokens(b);let shared=0;for(const x of A)if(B.has(x))shared++;return shared/(A.size+B.size-shared||1);}
const legacyNear=(a:CP011Authority,b:CP011Authority)=>Boolean(a.nearIds?.includes(b.id)||b.nearIds?.includes(a.id));
// Old glosses determine rank order only. Rewording one entry must not
// renumber unrelated pairs or shift all of their seeded distractors.
const rankGloss: Readonly<Record<string,string>> = {
  "IDM-R038": "ਡੂੰਘਾ ਪਛਤਾਵਾ ਜਾਂ ਅਫ਼ਸੋਸ ਪ੍ਰਗਟ ਕਰਨਾ",
  "IDM-R205": "ਘਬਰਾਹਟ ਵਿੱਚ ਹੋਸ਼ ਉੱਡ ਜਾਣਾ",
  "IDM-R206": "ਬਹੁਤ ਜ਼ਿਆਦਾ ਚਿੰਤਾ ਜਾਂ ਗੁੱਸਾ ਹੋਣਾ",
  "IDM-R207": "ਅਸੰਭਵ ਜਾਂ ਬਹੁਤ ਔਖਾ ਕੰਮ ਕਰਨਾ",
  "IDM-R208": "ਅਸਲੀਅਤ ਜਾਂ ਲੁਕਿਆ ਭੇਤ ਪ੍ਰਗਟ ਕਰ ਦੇਣਾ",
  "IDM-R117": "ਬੁਰੀ ਤਰ੍ਹਾਂ ਖੰਡਨ ਕਰਨਾ ਜਾਂ ਬੇਇੱਜ਼ਤ ਕਰਨਾ",
  "IDM-R210": "ਕਿਸੇ ਨੂੰ ਬਹੁਤ ਮੁਸ਼ਕਲ ਵਿੱਚ ਪਾ ਦੇਣਾ",
  "IDM-R148": "ਆਪਣੇ ਹੀ ਸਾਥੀਆਂ ਦਾ ਨੁਕਸਾਨ ਕਰਨਾ",
  "IDM-R211": "ਕੋਈ ਕਦਰ ਨਾ ਰਹਿਣਾ",
  "IDM-R213": "ਆਪਣੀ ਮਨਮਰਜ਼ੀ ਕਰਨ ਵਾਲਾ ਅਤੇ ਬੇਮੁਹਾਰਾ ਹੋਣਾ",
  "IDM-R214": "ਬਹਾਨੇ ਬਣਾਉਣਾ ਜਾਂ ਗੱਲ ਘੁਮਾਉਣਾ"
};
const rankText=(a:CP011Authority)=>rankGloss[a.id]??a.meaningPa;
const contrasts=new Map(CP011_AUTHORITIES.map(a=>[a.id,CP011_AUTHORITIES.filter(x=>x.id!==a.id&&!legacyNear(a,x)&&similarity(rankText(a),rankText(x))<=0.2)] as const));
// These idioms have overlapping readings even when the wording shares no tokens.
// Keep the old pools for seed stability. Replace only unsafe choices.
const alternatives = new Map<string,Set<string>>();
const clusters = [
 [1,12,168],[1,9],[7,196],[16,65,113,166,178],[17,39,92],
 [19,88],[21,22],[28,129,130],[31,79,112],[34,70,120,155],
 [37,43,85,86],[38,50,179],[42,105],[45,96],[205,53,76,78,108,137,158,159,201],
 [49,83],[55,72,140,143,170],[62,202],[206,65],[206,119,162],[66,163,200],
 [69,209],[71,123,212],[79,112,210],[80,117,182],[89,103],[98,152,191],
 [23,213],[126,199,210],[32,154,148],[25,148],[45,148],[96,148],[148,210],[126,148],[148,199],[207,105],[207,164],[206,59],[205,150],[214,184],[38,59],[133,211],[205,119],[114,190],[134,198],[145,146],[171,68],
];
for(const group of clusters){
 const ids=group.map(n=>"IDM-R"+String(n).padStart(3,"0"));
 for(const id of ids)alternatives.set(id,new Set([...(alternatives.get(id)??[]),...ids]));
}
// Check the live glosses once, including new overlaps introduced by the audit.
for (const a of CP011_AUTHORITIES) {
 for (const b of contrasts.get(a.id)!) {
  if ((rankGloss[a.id] || rankGloss[b.id]) && similarity(a.meaningPa,b.meaningPa)>0.2) {
   if (!alternatives.has(a.id)) alternatives.set(a.id,new Set());
   alternatives.get(a.id)!.add(b.id);
  }
 }
}
function conflicts(a:CP011Authority,b:CP011Authority){
 return alternatives.get(a.id)?.has(b.id)??false;
}
function safePeers(a:CP011Authority){return contrasts.get(a.id)!;}
const SAFE_ORDERED_PAIRS:{first:CP011Authority;second:CP011Authority}[]=[];
for(const first of CP011_AUTHORITIES)for(const second of safePeers(first))SAFE_ORDERED_PAIRS.push({first,second});
// Fill retired ordinals with valid pairs from the tail, leaving the rest in place.
for(let i=0;i<SAFE_ORDERED_PAIRS.length;i++){
 const pair=SAFE_ORDERED_PAIRS[i]!;
 if(!conflicts(pair.first,pair.second))continue;
 const last=SAFE_ORDERED_PAIRS.pop()!;
 if(i<SAFE_ORDERED_PAIRS.length)SAFE_ORDERED_PAIRS[i--]=last;
}

function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP011-RETROFIT:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP011 ${input.familyId}: fewer than three distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 const semanticParts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];
 const fingerprint=`CP011-${semanticHash(semanticParts)}${semanticHash(["SECONDARY",...semanticParts].reverse())}`;
 return {id:`PUN-001-CP011-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP011",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.0.0-retrofit-exhaustive",fingerprint,lifecycle:"REVIEW_ONLY"}};
}
function pickSafe(a:CP011Authority,count:number,seed:number){const p=safePeers(a);if(p.length<count)throw new Error(`CP011 ${a.id}: insufficient safe peers`);const picked=createRng(`CP011:SAFE:${a.id}:${seed}`).pickDistinct(p,count);
 if(!alternatives.has(a.id))return picked;
 for(const [i,x] of picked.entries())if(conflicts(a,x)){
  const replacement=p.find(y=>!conflicts(a,y)&&!picked.includes(y));
  if(!replacement)throw new Error("No distinct meaning for "+a.id);
  picked[i]=replacement;
 }
 return picked;
}
// Both halves of a false pair must differ in meaning from the target and from each other.
function pickFalsePairs(a:CP011Authority,seed:number){
 const pool=pickSafe(a,24,seed),pairs:[CP011Authority,CP011Authority][]=[];
 while(pairs.length<4&&pool.length>1){const x=pool.shift()!,k=pool.findIndex(y=>safePeers(x).includes(y)&&!conflicts(x,y));if(k>=0)pairs.push([x,pool.splice(k,1)[0]!]);}
 if(pairs.length<4)throw new Error(`CP011 ${a.id}: insufficient false pairs`);
 return pairs;
}
function mapping(a:CP011Authority,b:CP011Authority=a){return `${a.idiomPa} — ${b.meaningPa}`;}

export function generateCP011F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");const i=ord(seed,CP011_AUTHORITIES.length),a=CP011_AUTHORITIES[i]!,ps=pickSafe(a,4,seed);
 return assemble({seed,difficulty,familyId:"F01",subtype:"DIRECT_IDIOM_MEANING",stem:pickVariant([`ਮੁਹਾਵਰੇ ‘${a.idiomPa}’ ਦਾ ਸਹੀ ਅਰਥ ਕਿਹੜਾ ਹੈ?`,`‘${a.idiomPa}’ ਮੁਹਾਵਰਾ ਕਿਹੜਾ ਭਾਵ ਪ੍ਰਗਟ ਕਰਦਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ‘${a.idiomPa}’ ਦਾ ਢੁਕਵਾਂ ਅਰਥ ਚੁਣੋ।`],i),correctAnswer:a.meaningPa,distractors:ps.map(x=>x.meaningPa),explanation:explain(a),authorityIds:[a.id,...ps.map(x=>x.id)]});
}
export function generateCP011F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");const i=ord(seed,CP011_AUTHORITIES.length),a=CP011_AUTHORITIES[i]!,ps=pickSafe(a,4,seed+17);
 return assemble({seed,difficulty,familyId:"F02",subtype:"DIRECT_MEANING_TO_IDIOM",stem:pickVariant([`‘${a.meaningPa}’ ਭਾਵ ਲਈ ਢੁਕਵਾਂ ਮੁਹਾਵਰਾ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਮੁਹਾਵਰਾ ‘${a.meaningPa}’ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ?`,`ਦਿੱਤੇ ਭਾਵ ‘${a.meaningPa}’ ਨਾਲ ਕਿਹੜਾ ਮੁਹਾਵਰਾ ਮੇਲ ਖਾਂਦਾ ਹੈ?`],i),correctAnswer:a.idiomPa,distractors:ps.map(x=>x.idiomPa),explanation:`${situations[a.id]}\nਅਜਿਹੀ ਸਥਿਤੀ ਲਈ ‘${a.idiomPa}’ ਮੁਹਾਵਰਾ ਵਰਤਦੇ ਹਾਂ।`,authorityIds:[a.id,...ps.map(x=>x.id)]});
}
function explain(a:CP011Authority){
 return `‘${a.idiomPa}’ ਦਾ ਭਾਵ ਹੈ ‘${a.meaningPa}’। ਮਿਸਾਲ ਵਜੋਂ, ${situations[a.id]}`;
}
export function generateCP011F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F03");const i=ord(seed,CP011_AUTHORITIES.length),a=CP011_AUTHORITIES[i]!,ps=pickSafe(a,4,seed+29);
 return assemble({seed,difficulty,familyId:"F03",subtype:"AUTHORED_CONTEXT_TO_IDIOM",stem:`“${situations[a.id]}”\n${pickVariant(["ਇਸ ਸਥਿਤੀ ਲਈ ਕਿਹੜਾ ਮੁਹਾਵਰਾ ਢੁਕਵਾਂ ਹੈ?","ਇਸ ਪ੍ਰਸੰਗ ਦਾ ਭਾਵ ਪ੍ਰਗਟ ਕਰਨ ਵਾਲਾ ਮੁਹਾਵਰਾ ਚੁਣੋ।","ਇਸ ਗੱਲ ਨੂੰ ਮੁਹਾਵਰੇ ਵਿੱਚ ਕਿਵੇਂ ਕਹੋਗੇ?"],i)}`,correctAnswer:a.idiomPa,distractors:ps.map(x=>x.idiomPa),explanation:a.explanationPa,authorityIds:[a.id,...ps.map(x=>x.id)]});
}
export function generateCP011F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");const i=ord(seed,CP011_AUTHORITIES.length),a=CP011_AUTHORITIES[i]!,ps=pickSafe(a,3,seed+41);
 return assemble({seed,difficulty,familyId:"F04",subtype:"FIGURATIVE_PRECISION",stem:pickVariant([`‘${a.idiomPa}’ ਦਾ ਮੁਹਾਵਰੇਦਾਰ ਅਰਥ ਚੁਣੋ।`,`‘${a.idiomPa}’ ਦਾ ਲਾਖਣਿਕ ਅਰਥ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ‘${a.idiomPa}’ ਦਾ ਲਾਖਣਿਕ ਭਾਵ ਕਿਹੜਾ ਹੈ?`],i),correctAnswer:a.meaningPa,distractors:[a.literalTrapPa,ps[0]!.meaningPa,ps[1]!.meaningPa],explanation:`‘${a.literalTrapPa}’ ਸ਼ਾਬਦਿਕ ਅਰਥ ਹੈ। ‘${a.idiomPa}’ ਦਾ ਮੁਹਾਵਰੇ ਵਜੋਂ ਭਾਵ ਹੈ ‘${a.meaningPa}’।\n${situations[a.id]}`,authorityIds:[a.id,...ps.map(x=>x.id)]});
}
export function generateCP011F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");const i=ord(seed,CP011_AUTHORITIES.length),a=CP011_AUTHORITIES[i]!,falsePairs=pickFalsePairs(a,seed+53),ps=falsePairs.flat();
 return assemble({seed,difficulty,familyId:"F05",subtype:"CORRECT_IDIOM_MEANING_PAIR",stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਮੁਹਾਵਰੇ ਅਤੇ ਅਰਥ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "ਕਿਸ ਮੁਹਾਵਰੇ ਦਾ ਅਰਥ ਠੀਕ ਦਿੱਤਾ ਹੈ?", "ਮੁਹਾਵਰੇ ਨੂੰ ਉਸ ਦੇ ਭਾਵ ਨਾਲ ਮਿਲਾ ਕੇ ਸਹੀ ਜੋੜਾ ਚੁਣੋ।"],i),correctAnswer:mapping(a),distractors:falsePairs.map(([x,y])=>mapping(x,y)),explanation:explain(a),authorityIds:[a.id,...ps.map(x=>x.id)]});
}
export function generateCP011F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");const i=ord(seed,SAFE_ORDERED_PAIRS.length),{first,second}=SAFE_ORDERED_PAIRS[i]!,valid=pickSafe(first,4,seed+67).filter(x=>x.id!==second.id).slice(0,3);
 return assemble({seed,difficulty,familyId:"F06",subtype:"INCORRECT_IDIOM_MEANING_PAIR",stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਮੁਹਾਵਰੇ ਅਤੇ ਅਰਥ ਦਾ ਗ਼ਲਤ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "ਕਿਸ ਮੁਹਾਵਰੇ ਦਾ ਅਰਥ ਗ਼ਲਤ ਦਿੱਤਾ ਹੈ?", "ਉਹ ਜੋੜਾ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਮੁਹਾਵਰੇ ਦਾ ਭਾਵ ਬਦਲ ਗਿਆ ਹੈ।"],i),correctAnswer:mapping(first,second),distractors:valid.map(x=>mapping(x)),explanation:`‘${first.idiomPa}’ ਦਾ ਅਰਥ ‘${first.meaningPa}’ ਹੈ। ਦਿੱਤਾ ਅਰਥ ‘${second.meaningPa}’ ਮੁਹਾਵਰੇ ‘${second.idiomPa}’ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।`,authorityIds:[first.id,second.id,...valid.map(x=>x.id)]});
}
export function generateCP011F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");const i=ord(seed,SAFE_ORDERED_PAIRS.length),{first,second}=SAFE_ORDERED_PAIRS[i]!,ps=pickSafe(first,4,seed+79).filter(x=>x.id!==second.id);const alt=ps.length>=3?ps:pickSafe(first,6,seed+83).filter(x=>x.id!==second.id);
 const correct=`${first.idiomPa} — ${second.idiomPa}`;
 const y=pickSafe(second,4,seed+83).find(x=>x.id!==first.id&&x.id!==alt[0]!.id)!;
 const distractors=[`${first.idiomPa} — ${y.idiomPa}`,`${alt[0]!.idiomPa} — ${second.idiomPa}`,`${alt[0]!.idiomPa} — ${y.idiomPa}`];
 return assemble({seed,difficulty,familyId:"F07",subtype:"ORDERED_DUAL_MEANING_TO_IDIOM",stem:pickVariant([`ਹੇਠ ਲਿਖੇ ਅਰਥ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਮੁਹਾਵਰੇ ਚੁਣੋ।`,`ਹੇਠ ਲਿਖੇ ਅਰਥ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਅਰਥ ਲਈ ਸਹੀ ਮੁਹਾਵਰੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,`ਹੇਠ ਲਿਖੇ ਅਰਥ ਪੜ੍ਹੋ:\n1. ${first.meaningPa}\n2. ${second.meaningPa}\nਇਹਨਾਂ ਅਰਥਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਸਹੀ ਮੁਹਾਵਰਾ-ਜੋੜਾ ਚੁਣੋ।`],i),correctAnswer:correct,distractors,explanation:`1. ${first.explanationPa}\n2. ${second.explanationPa}`,authorityIds:[first.id,second.id,alt[0]!.id,y.id]});
}
const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
export function generateCP011F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");const pairCap=SAFE_ORDERED_PAIRS.length,cap=pairCap*4,r=ord(seed,cap),pattern=r%4,pairIndex=Math.floor(r/4),{first,second}=SAFE_ORDERED_PAIRS[pairIndex]!;
 let firstWrong=pickSafe(first,1,pairIndex+101)[0]!;
 let secondWrong=pickSafe(second,1,pairIndex+131)[0]!;
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 // Repeated meanings give away that the two claims cannot both be true.
 if(!t1&&t2&&firstWrong===second)firstWrong=pickSafe(first,3,pairIndex+101).find(x=>x!==second)!;
 const shown=t1?first:firstWrong;
 if(!t2&&secondWrong===shown)secondWrong=pickSafe(second,3,pairIndex+131).find(x=>x!==shown)!;
 const claim1=`‘${first.idiomPa}’ ਦਾ ਅਰਥ ‘${t1?first.meaningPa:firstWrong.meaningPa}’ ਹੈ।`,claim2=`‘${second.idiomPa}’ ਦਾ ਅਰਥ ‘${t2?second.meaningPa:secondWrong.meaningPa}’ ਹੈ।`,correct=VERDICTS[pattern]!;
 return assemble({seed,difficulty,familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",stem:pickVariant([`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਮੁਹਾਵਰਾ–ਅਰਥ ਕਥਨਾਂ ਨੂੰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`],r),correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${first.explanationPa}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${second.explanationPa}`,authorityIds:[first.id,second.id,firstWrong.id,secondWrong.id]});
}
export const CP011_FAMILIES=[
 {familyId:"F01",subtype:"DIRECT_IDIOM_MEANING",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP011_AUTHORITIES.length,generate:generateCP011F01},
 {familyId:"F02",subtype:"DIRECT_MEANING_TO_IDIOM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP011_AUTHORITIES.length,generate:generateCP011F02},
 {familyId:"F03",subtype:"AUTHORED_CONTEXT_TO_IDIOM",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP011_AUTHORITIES.length,generate:generateCP011F03},
 {familyId:"F04",subtype:"FIGURATIVE_PRECISION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP011_AUTHORITIES.length,generate:generateCP011F04},
 {familyId:"F05",subtype:"CORRECT_IDIOM_MEANING_PAIR",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP011_AUTHORITIES.length,generate:generateCP011F05},
 {familyId:"F06",subtype:"INCORRECT_IDIOM_MEANING_PAIR",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:SAFE_ORDERED_PAIRS.length,generate:generateCP011F06},
 {familyId:"F07",subtype:"ORDERED_DUAL_MEANING_TO_IDIOM",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:SAFE_ORDERED_PAIRS.length,generate:generateCP011F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:SAFE_ORDERED_PAIRS.length*4,generate:generateCP011F08},
] as const;
export function generateCP011Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP011_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP011_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP011 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP011BreadthReport(){const capacities=Object.fromEntries(CP011_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));return{totalAtomicAuthorities:CP011_AUTHORITIES.length,safeOrderedPairs:SAFE_ORDERED_PAIRS.length,totalSemanticCapacity:CP011_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}
