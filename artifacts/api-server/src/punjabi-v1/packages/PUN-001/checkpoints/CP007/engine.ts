import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion } from "../../../../core/types";
import { CP007_KARAK_AUTHORITIES,CP007_KARAK_LABELS,CP007_SAMBANDHAK_LABELS,CP007_VISMIK_AUTHORITIES,CP007_YOJAK_AUTHORITIES,CP007_YOJAK_LABELS,type CP007KarakKind,type CP007SambandhakKind,type CP007YojakKind } from "./CP007-authorities";
import { CP007_ALL_SAMBANDHAK_AUTHORITIES } from "./CP007-sambandhak";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP007 ${id} does not support ${actual}`);}
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP007:${input.familyId}:${input.seed}`);const correct=norm(input.correctAnswer);const ds=uniq(input.distractors).filter(x=>x!==correct);if(ds.length<3)throw new Error(`CP007 ${input.familyId}: fewer than three distractors`);const selected=rng.pickDistinct(ds,3);const options=rng.shuffle([correct,...selected]);const semanticParts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];const fingerprint=`CP007-${semanticHash(semanticParts)}${semanticHash(["SECONDARY",...semanticParts].reverse())}`;return{id:`PUN-001-CP007-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP007",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.1.0-sambandhak-breadth",fingerprint,lifecycle:"REVIEW_ONLY"}};
}
const MARKERS=uniq(CP007_KARAK_AUTHORITIES.map(x=>x.marker));
const KARAK_LABELS=Object.values(CP007_KARAK_LABELS);
function conjunctionChoices(sentence:string,token:string) {
 const parts=token.split(" ");
 const words=uniq(sentence.replace(/[।,?!]/gu," ").split(/\s+/u)).filter(w=>!parts.includes(w));
 if(parts.length===1)return words;
 const choices: Record<string,string[]>={
  "ਫਿਰ ਵੀ":["ਪੈ ਰਿਹਾ","ਰਿਹਾ ਸੀ","ਨਿਕਲ ਪਿਆ"],
  "ਤਾਂ ਕਿ":["ਮਿਹਨਤ ਕਰਦਾ","ਕਰਦਾ ਹੈ","ਹੋ ਸਕੇ"],
  "ਜੇ ਤਾਂ":["ਤੂੰ ਮਿਹਨਤ","ਮਿਹਨਤ ਕਰੇਂਗਾ","ਸਫਲ ਹੋਵੇਂਗਾ"],
  "ਜਦ ਤਦ":["ਮੀਂਹ ਰੁਕੇਗਾ","ਅਸੀਂ ਨਿਕਲਾਂਗੇ","ਰੁਕੇਗਾ ਅਸੀਂ"],
  "ਭਾਵੇਂ ਫਿਰ ਵੀ":["ਉਹ ਗ਼ਰੀਬ ਹੈ","ਗ਼ਰੀਬ ਹੈ ਇਮਾਨਦਾਰ","ਉਹ ਇਮਾਨਦਾਰ ਹੈ"],
  "ਜਿੱਥੇ ਉੱਥੇ":["ਉਹ ਗਿਆ","ਲੋਕ ਇਕੱਠੇ","ਹੋ ਗਏ"],
  "ਜੋ ਉਹ":["ਮਿਹਨਤ ਕਰਦਾ","ਕਰਦਾ ਹੈ","ਅੱਗੇ ਵਧਦਾ"],
  "ਇਸ ਲਈ":["ਟੁੱਟੀ ਹੋਈ","ਹੋਈ ਸੀ","ਹੌਲੀ ਚਲਾਈ"],
  "ਜੇਕਰ ਤਾਂ":["ਮਿਹਨਤ ਕਰੇਂਗਾ","ਪਾਸ ਹੋ","ਹੋ ਜਾਵੇਂਗਾ"],
  "ਤਾਂ ਜੋ":["ਸਵੇਰੇ ਜਲਦੀ","ਸਮੇਂ ਸਿਰ","ਪਹੁੰਚ ਸਕੋ"],
 };
 return choices[token] ?? words;
}

export function generateCP007F01(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F01");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F01",subtype:"KARAK_IDENTIFICATION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.target}’ ਕਿਹੜਾ ਕਾਰਕ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.target}’ ਦਾ ਕਾਰਕ-ਭੇਦ ਪਛਾਣੋ।`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.target}’ ਲਈ ਸਹੀ ਕਾਰਕ ਚੁਣੋ।`],i),correctAnswer:CP007_KARAK_LABELS[a.kind],distractors:KARAK_LABELS,explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F02(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F02");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F02",subtype:"KARAK_MARKER_IDENTIFICATION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਦੇ ਸ਼ਬਦ-ਸਮੂਹ ‘${a.target}’ ਵਿੱਚ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਕਿਹੜਾ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.target}’ ਦਾ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਚੁਣੋ।`,`ਵਾਕ “${a.sentence}” ਦੇ ਭਾਗ ‘${a.target}’ ਵਿੱਚੋਂ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਪਛਾਣੋ।`],i),correctAnswer:a.marker,distractors:MARKERS,explanation:`‘${a.target}’ ਵਿੱਚ ‘${a.marker}’ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਹੈ। ${a.explanationPa}`,authorityIds:[a.id]});}

export function generateCP007F03(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F03");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F03",subtype:"KARAK_PHRASE_FROM_CONTEXT",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਵਾਲਾ ਭਾਗ ਕਿਹੜਾ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਨੂੰ ਦਰਸਾਉਂਦਾ ਸ਼ਬਦ-ਸਮੂਹ ਚੁਣੋ।`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਦੀ ਮਿਸਾਲ ਪਛਾਣੋ।`],i),correctAnswer:a.target,distractors:a.sentenceDistractors,explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F04(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F04");const i=ord(seed,CP007_ALL_SAMBANDHAK_AUTHORITIES.length),a=CP007_ALL_SAMBANDHAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F04",subtype:"SAMBANDHAK_CLASSIFICATION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.expression}’ ਕਿਸ ਕਿਸਮ ਦਾ ਸੰਬੰਧਕ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ਆਏ ਸੰਬੰਧਕ ‘${a.expression}’ ਦਾ ਭੇਦ ਚੁਣੋ।`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ਵਰਤੇ ਸੰਬੰਧਕ ‘${a.expression}’ ਦੀ ਕਿਸਮ ਪਛਾਣੋ।`],i),correctAnswer:CP007_SAMBANDHAK_LABELS[a.kind],distractors:["ਪੂਰਨ ਸੰਬੰਧਕ","ਅਪੂਰਨ ਸੰਬੰਧਕ","ਦੁਬਾਜਰਾ ਸੰਬੰਧਕ","ਯੋਜਕ"],explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F05(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F05");const i=ord(seed,CP007_YOJAK_AUTHORITIES.length),a=CP007_YOJAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F05",subtype:"YOJAK_IDENTIFICATION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਵਿੱਚ ਯੋਜਕ ਕਿਹੜਾ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ਯੋਜਕ ਦਾ ਕੰਮ ਕਿਹੜਾ ਸ਼ਬਦ ਜਾਂ ਸ਼ਬਦ-ਸਮੂਹ ਕਰਦਾ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ਜੋੜਨ ਦਾ ਕੰਮ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਸ਼ਬਦ-ਜੋੜਾ ਪਛਾਣੋ।`],i),correctAnswer:a.token,distractors:conjunctionChoices(a.sentence,a.token),explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F06(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F06");const i=ord(seed,CP007_YOJAK_AUTHORITIES.length),a=CP007_YOJAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F06",subtype:"YOJAK_CLASSIFICATION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.token}’ ਦੀ ਵਿਆਕਰਨਕ ਪਛਾਣ ਕੀ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.token}’ ਕਿਸ ਵਿਆਕਰਨਕ ਸ਼੍ਰੇਣੀ ਦਾ ਸ਼ਬਦ ਹੈ?`,`ਵਾਕ “${a.sentence}” ਵਿੱਚ ‘${a.token}’ ਕਿਸ ਵਜੋਂ ਵਰਤਿਆ ਗਿਆ ਹੈ?`],i),correctAnswer:CP007_YOJAK_LABELS[a.kind],distractors:[a.kind==="SAMAN"?"ਅਧੀਨ ਯੋਜਕ":"ਸਮਾਨ ਯੋਜਕ","ਸੰਬੰਧਕ","ਵਿਸਮਿਕ"],explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F07(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F07");const i=ord(seed,CP007_VISMIK_AUTHORITIES.length),a=CP007_VISMIK_AUTHORITIES[i]!,blank=a.sentence.replace(a.token,"____");return assemble({seed,difficulty,familyId:"F07",subtype:"VISMIK_CONTEXTUAL_CHOICE",stem:pickVariant([`ਵਾਕ “${blank}” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਢੁਕਵਾਂ ਵਿਸਮਿਕ ਚੁਣੋ।`,`ਵਾਕ “${blank}” ਵਿੱਚ ${a.context} ਦਾ ਭਾਵ ਪ੍ਰਗਟ ਕਰਨ ਲਈ ਸਹੀ ਵਿਸਮਿਕ ਚੁਣੋ।`,`ਵਾਕ “${blank}” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਭਾਵ ਅਨੁਸਾਰ ਭਰੋ।`],i),correctAnswer:a.token,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]});}

const KARAK_KINDS=Object.keys(CP007_KARAK_LABELS) as CP007KarakKind[];
const YOJAK_KINDS=Object.keys(CP007_YOJAK_LABELS) as CP007YojakKind[];
export function generateCP007F08(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Hard"],"F08");const cap=CP007_KARAK_AUTHORITIES.length*CP007_YOJAK_AUTHORITIES.length,r=ord(seed,cap),ka=CP007_KARAK_AUTHORITIES[Math.floor(r/CP007_YOJAK_AUTHORITIES.length)]!,ya=CP007_YOJAK_AUTHORITIES[r%CP007_YOJAK_AUTHORITIES.length]!,correct=`${CP007_KARAK_LABELS[ka.kind]} — ${CP007_YOJAK_LABELS[ya.kind]}`;const otherK=KARAK_KINDS.filter(x=>x!==ka.kind);
 const wrongK=CP007_KARAK_LABELS[otherK[r%otherK.length]!],wrongYLabel=CP007_YOJAK_LABELS[wrongY(ya.kind)];
 const combos=[`${wrongK} — ${CP007_YOJAK_LABELS[ya.kind]}`,`${CP007_KARAK_LABELS[ka.kind]} — ${wrongYLabel}`,`${wrongK} — ${wrongYLabel}`];
 return assemble({seed,difficulty,familyId:"F08",subtype:"KARAK_YOJAK_DUAL_DIAGNOSIS",
  stem:`ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${ka.sentence}\n2. ${ya.sentence}\nਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${ka.target}’ ਦਾ ਕਾਰਕ ਤੇ ਦੂਜੇ ਵਿੱਚ ‘${ya.token}’ ਦੀ ਯੋਜਕ ਵਜੋਂ ਕਿਸਮ ਚੁਣੋ।`,
  correctAnswer:correct,distractors:combos,explanation:`${ka.explanationPa} ਇਸ ਲਈ ਇਹ ${CP007_KARAK_LABELS[ka.kind]} ਹੈ।\n${ya.explanationPa}`,authorityIds:[ka.id,ya.id]});}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
const SK=Object.keys(CP007_SAMBANDHAK_LABELS) as CP007SambandhakKind[];
function wrongS(k:CP007SambandhakKind){return SK.find(x=>x!==k)!;}
function wrongY(k:CP007YojakKind){return YOJAK_KINDS.find(x=>x!==k)!;}
export function generateCP007F09(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Hard"],"F09");const cap=CP007_ALL_SAMBANDHAK_AUTHORITIES.length*CP007_YOJAK_AUTHORITIES.length*4,r=ord(seed,cap),pattern=r%4,p=Math.floor(r/4),sa=CP007_ALL_SAMBANDHAK_AUTHORITIES[Math.floor(p/CP007_YOJAK_AUTHORITIES.length)]!,ya=CP007_YOJAK_AUTHORITIES[p%CP007_YOJAK_AUTHORITIES.length]!,t1=pattern===0||pattern===1,t2=pattern===0||pattern===2,claim1=`‘${sa.expression}’ ${CP007_SAMBANDHAK_LABELS[t1?sa.kind:wrongS(sa.kind)]} ਹੈ।`,claim2=`‘${ya.token}’ ${CP007_YOJAK_LABELS[t2?ya.kind:wrongY(ya.kind)]} ਹੈ।`,correct=VERDICTS[pattern]!;return assemble({seed,difficulty,familyId:"F09",subtype:"DUAL_STATEMENT_VERIFICATION",stem:`ਵਾਕ 1: ${sa.sentence}\nਕਥਨ 1: ${claim1}\nਵਾਕ 2: ${ya.sentence}\nਕਥਨ 2: ${claim2}\nਵਾਕਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
 correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${sa.explanationPa}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${ya.explanationPa}`,authorityIds:[sa.id,ya.id]});}

export const CP007_FAMILIES=[
 {familyId:"F01",subtype:"KARAK_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F01},
 {familyId:"F02",subtype:"KARAK_MARKER_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F02},
 {familyId:"F03",subtype:"KARAK_PHRASE_FROM_CONTEXT",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F03},
 {familyId:"F04",subtype:"SAMBANDHAK_CLASSIFICATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_ALL_SAMBANDHAK_AUTHORITIES.length,generate:generateCP007F04},
 {familyId:"F05",subtype:"YOJAK_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_YOJAK_AUTHORITIES.length,generate:generateCP007F05},
 {familyId:"F06",subtype:"YOJAK_CLASSIFICATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_YOJAK_AUTHORITIES.length,generate:generateCP007F06},
 {familyId:"F07",subtype:"VISMIK_CONTEXTUAL_CHOICE",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_VISMIK_AUTHORITIES.length,generate:generateCP007F07},
 {familyId:"F08",subtype:"KARAK_YOJAK_DUAL_DIAGNOSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length*CP007_YOJAK_AUTHORITIES.length,generate:generateCP007F08},
 {familyId:"F09",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP007_ALL_SAMBANDHAK_AUTHORITIES.length*CP007_YOJAK_AUTHORITIES.length*4,generate:generateCP007F09},
] as const;
export function generateCP007Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP007_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP007_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP007 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP007BreadthReport(){const capacities=Object.fromEntries(CP007_FAMILIES.map(f=>[f.familyId,f.semanticCapacity])) as Record<(typeof CP007_FAMILIES)[number]["familyId"],number>;return{totalAtomicAuthorities:CP007_KARAK_AUTHORITIES.length+CP007_ALL_SAMBANDHAK_AUTHORITIES.length+CP007_YOJAK_AUTHORITIES.length+CP007_VISMIK_AUTHORITIES.length,totalSemanticCapacity:CP007_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}
