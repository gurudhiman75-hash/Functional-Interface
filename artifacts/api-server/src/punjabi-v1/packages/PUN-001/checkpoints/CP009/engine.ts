import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import {
  CP009_ANTONYM_AUTHORITIES,
  CP009_SYNONYM_AUTHORITIES,
  type CP009AntonymAuthority,
  type CP009SynonymAuthority,
} from "./CP009-authorities";
import { CP009_ALL_CONTEXT_AUTHORITIES } from "./CP009-contexts";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP009 ${id} does not support ${actual}`);}
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP009-RETROFIT:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP009 ${input.familyId}: fewer than three distractors`);
 const selected=rng.pickDistinct(ds,3);
 const options=rng.shuffle([correct,...selected]);
 const parts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];
 // The expanded ordered-pair set collided with a statement item under a single hash.
 // Limit the ID migration to the two pair-based families (F08 is 86,240 items).
 const extra=input.familyId==="F07"||input.familyId==="F08"?semanticHash(["SECONDARY",...parts].reverse()):"";
 const fingerprint=`CP009-${semanticHash(parts)}${extra}`;
 return {id:`PUN-001-CP009-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP009",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.1.0-context-breadth",fingerprint,lifecycle:"REVIEW_ONLY"}};
}

type SynonymEdge={authority:CP009SynonymAuthority;synonym:string};
const DIRECT_SYNONYM_CASES:SynonymEdge[]=CP009_SYNONYM_AUTHORITIES.flatMap(authority=>authority.synonyms.map(synonym=>({authority,synonym})));
const DEEP_SYNONYM_AUTHORITIES=CP009_SYNONYM_AUTHORITIES.filter(a=>a.synonyms.length>=3&&a.outsiders.length>=3);
const OUTSIDER_CASES=DEEP_SYNONYM_AUTHORITIES.flatMap(authority=>authority.outsiders.map(outsider=>({authority,outsider})));
const COMPLETION_CASES=DEEP_SYNONYM_AUTHORITIES.flatMap(authority=>authority.synonyms.map(correct=>({authority,correct})));

const examples:Readonly<Record<string,string>>={
 "ਉਸਤਤ":"ਚੰਗੇ ਕੰਮ ਦੀ ਉਸਤਤ ਹੁੰਦੀ ਹੈ ਤੇ ਮਾੜੇ ਕੰਮ ਦੀ ਨਿੰਦਿਆ।",
 "ਆਮਦਨ":"ਤਨਖ਼ਾਹ ਆਮਦਨ ਹੈ ਤੇ ਕਿਰਾਇਆ ਦੇਣਾ ਖ਼ਰਚ ਹੈ।",
 "ਖ਼ੁਸ਼ਬੂ":"ਫੁੱਲਾਂ ਵਿੱਚੋਂ ਖ਼ੁਸ਼ਬੂ ਆਉਂਦੀ ਹੈ ਤੇ ਸੜੇ ਫਲਾਂ ਵਿੱਚੋਂ ਬਦਬੂ।",
 "ਨੇਕੀ":"ਨੇਕੀ ਦਾ ਅਰਥ ਭਲਾਈ ਹੈ ਤੇ ਬਦੀ ਦਾ ਅਰਥ ਬੁਰਾਈ ਹੈ।",
 "ਉੱਚਾ":"ਇੱਕ ਪਾਸੇ ਕੰਧ ਉੱਚੀ ਹੈ ਤੇ ਦੂਜੇ ਪਾਸੇ ਨੀਵੀਂ।",
 "ਸੱਚ":"ਜੋ ਹੋਇਆ ਉਹੀ ਦੱਸਣਾ ਸੱਚ ਹੈ। ਜਾਣਬੁੱਝ ਕੇ ਗ਼ਲਤ ਗੱਲ ਦੱਸਣਾ ਝੂਠ ਹੈ।",
 "ਅਸਲੀ":"ਅਸਲੀ ਨੋਟ ਦੀ ਨਕਲ ਕਰ ਕੇ ਬਣਾਇਆ ਨੋਟ ਨਕਲੀ ਹੁੰਦਾ ਹੈ।",
 "ਜਿੱਤ":"ਫ਼ੈਸਲਾਕੁਨ ਮੈਚ ਵਿੱਚ ਇੱਕ ਟੀਮ ਦੀ ਜਿੱਤ ਤੇ ਦੂਜੀ ਦੀ ਹਾਰ ਹੁੰਦੀ ਹੈ।",
 "ਆਰੰਭ":"ਕਹਾਣੀ ਦੀ ਸ਼ੁਰੂਆਤ ਨੂੰ ਆਰੰਭ ਤੇ ਸਮਾਪਤੀ ਨੂੰ ਅੰਤ ਕਹਿੰਦੇ ਹਨ।",
 "ਔਖਾ":"ਜਿਹੜਾ ਕੰਮ ਪਹਿਲਾਂ ਔਖਾ ਲੱਗਦਾ ਸੀ, ਅਭਿਆਸ ਨਾਲ ਸੌਖਾ ਹੋ ਗਿਆ।",
 "ਧੁੱਪ":"ਸੜਕ ਉੱਤੇ ਧੁੱਪ ਸੀ ਤੇ ਰੁੱਖ ਹੇਠਾਂ ਛਾਂ ਸੀ।",
 "ਮਿੱਠਾ":"ਸ਼ਹਿਦ ਮਿੱਠਾ ਹੁੰਦਾ ਹੈ ਤੇ ਕਰੇਲਾ ਕੌੜਾ।",
};
function synonymNote(a:CP009SynonymAuthority,word:string){
 const extra=a.synonyms.find(x=>x!==word);
 return extra?`‘${a.headword}’, ‘${word}’ ਤੇ ‘${extra}’ ਦੇ ਅਰਥ ਆਪਸ ਵਿੱਚ ਮਿਲਦੇ ਹਨ।`:a.explanationPa;
}
export function generateCP009F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");
 const i=ord(seed,DIRECT_SYNONYM_CASES.length),{authority:a,synonym}=DIRECT_SYNONYM_CASES[i]!;
 return assemble({seed,difficulty,familyId:"F01",subtype:"DIRECT_SYNONYM",stem:pickVariant([`‘${a.headword}’ ਦਾ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ‘${a.headword}’ ਦੇ ਸਮਾਨ ਅਰਥ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।`,`‘${a.headword}’ ਲਈ ਢੁਕਵਾਂ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦ ਚੁਣੋ।`],i),correctAnswer:synonym,distractors:a.outsiders,explanation:synonymNote(a,synonym),authorityIds:[a.id]});
}

export function generateCP009F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");
 const i=ord(seed,CP009_ANTONYM_AUTHORITIES.length),a=CP009_ANTONYM_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F02",subtype:"DIRECT_ANTONYM",stem:pickVariant([`‘${a.word}’ ਦਾ ਵਿਰੋਧੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ‘${a.word}’ ਦੇ ਉਲਟ ਅਰਥ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।`,`‘${a.word}’ ਦਾ ਸਹੀ ਵਿਰੋਧੀ ਸ਼ਬਦ ਦੱਸੋ।`],i),correctAnswer:a.antonym,distractors:a.sourceConfusables,explanation:examples[a.word]??a.explanationPa,authorityIds:[a.id]});
}

export function generateCP009F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F03");
 const cap=DIRECT_SYNONYM_CASES.length+CP009_ANTONYM_AUTHORITIES.length,i=ord(seed,cap);
 if(i<DIRECT_SYNONYM_CASES.length){
  const {authority:a,synonym}=DIRECT_SYNONYM_CASES[i]!;
  const correct=`${a.headword} — ${synonym}`;
  const distractors=a.outsiders.map(word=>`${a.headword} — ${word}`);
  return assemble({
   seed,difficulty,familyId:"F03",subtype:"MEANING_RELATION",
   stem:pickVariant([
    "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ-ਜੋੜਾ ਸਮਾਨਾਰਥਕ ਹੈ?",
    "ਸਮਾਨ ਅਰਥ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ-ਜੋੜਾ ਚੁਣੋ।",
    "ਕਿਹੜੇ ਸ਼ਬਦ-ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਸ਼ਬਦ ਇੱਕੋ ਜਾਂ ਨੇੜਲਾ ਅਰਥ ਦਿੰਦੇ ਹਨ?"
   ],i),
   correctAnswer:correct,distractors,
   explanation:synonymNote(a,synonym),
   authorityIds:[a.id]
  });
 }
 const a=CP009_ANTONYM_AUTHORITIES[i-DIRECT_SYNONYM_CASES.length]!;
 const correct=`${a.word} — ${a.antonym}`;
 const distractors=a.sourceConfusables.map(word=>`${a.word} — ${word}`);
 return assemble({
  seed,difficulty,familyId:"F03",subtype:"MEANING_RELATION",
  stem:pickVariant([
   "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ-ਜੋੜਾ ਵਿਰੋਧੀ ਹੈ?",
   "ਉਲਟ ਅਰਥ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ-ਜੋੜਾ ਚੁਣੋ।",
   "ਕਿਹੜੇ ਸ਼ਬਦ-ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਸ਼ਬਦ ਵਿਰੋਧੀ ਅਰਥ ਦਿੰਦੇ ਹਨ?"
  ],i),
  correctAnswer:correct,distractors,
  explanation:a.explanationPa,
  authorityIds:[a.id]
 });
}

export function generateCP009F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");
 const i=ord(seed,CP009_ALL_CONTEXT_AUTHORITIES.length),a=CP009_ALL_CONTEXT_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F04",subtype:"CONTEXT_PRECISION",stem:pickVariant([`ਵਾਕ “${a.sentence}” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਸ਼ਬਦ ਚੁਣੋ।`,`ਵਾਕ “${a.sentence}” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਭਾਵ ਅਨੁਸਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`,`ਵਾਕ “${a.sentence}” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਹੈ?`],i),correctAnswer:a.correctTerm,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]});
}

export function generateCP009F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");
 const i=ord(seed,OUTSIDER_CASES.length),{authority:a,outsider}=OUTSIDER_CASES[i]!;
 return assemble({seed,difficulty,familyId:"F05",subtype:"SYNONYM_OUTSIDER",stem:pickVariant([`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ‘${a.headword}’ ਦਾ ਸਮਾਨਾਰਥਕ ਨਹੀਂ ਹੈ?`,`‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਵੱਖਰਾ ਸ਼ਬਦ ਚੁਣੋ।`,`ਕਿਹੜਾ ਵਿਕਲਪ ‘${a.headword}’ ਦੇ ਅਰਥ-ਸਮੂਹ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦਾ?`],i),correctAnswer:outsider,distractors:a.synonyms.slice(0,3),explanation:`‘${a.synonyms.slice(0,3).join("’, ‘")}’ ‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਹਨ, ਪਰ ‘${outsider}’ ਨਹੀਂ ਹੈ।`,authorityIds:[a.id]});
}

export function generateCP009F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,COMPLETION_CASES.length),{authority:a,correct}=COMPLETION_CASES[i]!;
 const others=a.synonyms.filter(v=>v!==correct);
 const shown=others.slice(0,2);
 if(shown.length<2)throw new Error(`CP009 ${a.id}: insufficient strong synonyms for completion`);
 return assemble({seed,difficulty,familyId:"F06",subtype:"SYNONYM_SET_COMPLETION",stem:pickVariant([`‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦਾਂ ਦੀ ਲੜੀ “${shown[0]}, ${shown[1]}, ____” ਪੂਰੀ ਕਰੋ।`,`ਲੜੀ “${shown[0]}, ${shown[1]}, ____” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ‘${a.headword}’ ਦਾ ਹੋਰ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦ ਭਰੋ।`,`‘${a.headword}’ ਦੇ ਅਰਥ-ਸਮੂਹ “${shown[0]}, ${shown[1]}, ____” ਨੂੰ ਪੂਰਾ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।`],i),correctAnswer:correct,distractors:a.outsiders,explanation:synonymNote(a,correct),authorityIds:[a.id]});
}

const RELATION_COMBOS=["ਸਮਾਨਾਰਥਕ — ਸਮਾਨਾਰਥਕ","ਸਮਾਨਾਰਥਕ — ਵਿਰੋਧੀ","ਵਿਰੋਧੀ — ਸਮਾਨਾਰਥਕ","ਵਿਰੋਧੀ — ਵਿਰੋਧੀ"] as const;
function synPair(a:CP009SynonymAuthority){return `‘${a.headword} — ${a.synonyms[0]}’`;}
function antPair(a:CP009AntonymAuthority){return `‘${a.word} — ${a.antonym}’`;}
export function generateCP009F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const synonyms=CP009_SYNONYM_AUTHORITIES,antonyms=CP009_ANTONYM_AUTHORITIES;
 const r=ord(seed,synonyms.length*antonyms.length*2),i=Math.floor(r/4);
 const mode=(r+Math.floor(i/3)+i)%4;
 const si=i%synonyms.length,ai=i%antonyms.length;
 const s=synonyms[si]!,a=antonyms[ai]!;
 const otherS=synonyms[(si+1+Math.floor(i/synonyms.length))%synonyms.length]!;
 const otherA=antonyms[(ai+1+Math.floor(i/antonyms.length))%antonyms.length]!;
 const first=mode<2?s:a,second=mode===0?otherS:mode===1?a:mode===2?s:otherA;
 const pair=(x:typeof s|typeof a)=>"headword" in x?synPair(x):antPair(x);
 const note=(x:typeof s|typeof a)=>"headword" in x?synonymNote(x,x.synonyms[0]!):examples[x.word]??x.explanationPa;
 return assemble({seed,difficulty,familyId:"F07",subtype:"DUAL_RELATION_DIAGNOSIS",
  stem:`ਹੇਠ ਲਿਖੇ ਸ਼ਬਦ-ਜੋੜੇ ਪੜ੍ਹੋ:\n1. ${pair(first)}\n2. ${pair(second)}\nਦੋਵਾਂ ਜੋੜਿਆਂ ਦੇ ਸ਼ਬਦਾਂ ਦਾ ਆਪਸੀ ਸੰਬੰਧ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
  correctAnswer:RELATION_COMBOS[mode]!,distractors:RELATION_COMBOS,
  explanation:`1. ${note(first)}\n2. ${note(second)}`,authorityIds:[first.id,second.id]});
}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
export function generateCP009F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const cap=CP009_SYNONYM_AUTHORITIES.length*CP009_ANTONYM_AUTHORITIES.length*4,r=ord(seed,cap),pattern=r%4,p=Math.floor(r/4),s=CP009_SYNONYM_AUTHORITIES[Math.floor(p/CP009_ANTONYM_AUTHORITIES.length)]!,a=CP009_ANTONYM_AUTHORITIES[p%CP009_ANTONYM_AUTHORITIES.length]!;
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const claim1=`‘${s.headword}’ ਦਾ ਸਮਾਨਾਰਥਕ ‘${t1?s.synonyms[0]:s.outsiders[(p+pattern)%s.outsiders.length]}’ ਹੈ।`;
 const claim2=`‘${a.word}’ ਦਾ ਵਿਰੋਧੀ ‘${t2?a.antonym:a.sourceConfusables[(p+pattern)%a.sourceConfusables.length]}’ ਹੈ।`;
 const correct=VERDICTS[pattern]!;
 return assemble({seed,difficulty,familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",stem:pickVariant([`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਅਰਥ ਅਨੁਸਾਰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`],r),correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${synonymNote(s,s.synonyms[0]!)}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${examples[a.word]??a.explanationPa}`,authorityIds:[s.id,a.id]});
}

export const CP009_FAMILIES=[
 {familyId:"F01",subtype:"DIRECT_SYNONYM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:DIRECT_SYNONYM_CASES.length,generate:generateCP009F01},
 {familyId:"F02",subtype:"DIRECT_ANTONYM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP009_ANTONYM_AUTHORITIES.length,generate:generateCP009F02},
 {familyId:"F03",subtype:"MEANING_RELATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:DIRECT_SYNONYM_CASES.length+CP009_ANTONYM_AUTHORITIES.length,generate:generateCP009F03},
 {familyId:"F04",subtype:"CONTEXT_PRECISION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP009_ALL_CONTEXT_AUTHORITIES.length,generate:generateCP009F04},
 {familyId:"F05",subtype:"SYNONYM_OUTSIDER",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:OUTSIDER_CASES.length,generate:generateCP009F05},
 {familyId:"F06",subtype:"SYNONYM_SET_COMPLETION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:COMPLETION_CASES.length,generate:generateCP009F06},
 {familyId:"F07",subtype:"DUAL_RELATION_DIAGNOSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP009_SYNONYM_AUTHORITIES.length*CP009_ANTONYM_AUTHORITIES.length*2,generate:generateCP009F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP009_SYNONYM_AUTHORITIES.length*CP009_ANTONYM_AUTHORITIES.length*4,generate:generateCP009F08},
] as const;
export function generateCP009Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP009_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP009_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP009 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP009BreadthReport(){const capacities=Object.fromEntries(CP009_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));return{synonymHeadwordAuthorities:CP009_SYNONYM_AUTHORITIES.length,synonymEdgeCount:DIRECT_SYNONYM_CASES.length,deepSynonymAuthorities:DEEP_SYNONYM_AUTHORITIES.length,antonymConceptAuthorities:CP009_ANTONYM_AUTHORITIES.length,contextAuthorities:CP009_ALL_CONTEXT_AUTHORITIES.length,totalAtomicAuthorities:CP009_SYNONYM_AUTHORITIES.length+CP009_ANTONYM_AUTHORITIES.length+CP009_ALL_CONTEXT_AUTHORITIES.length,totalSemanticCapacity:CP009_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}
