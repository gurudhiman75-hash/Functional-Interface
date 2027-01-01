import { related } from "../../../../core/related";
import {senses} from "./senses";
import {usage,reverseUsage} from "./usage";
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
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 const parts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];
 // The expanded ordered-pair set collided with a statement item under a single hash.
 // Limit the ID migration to the two pair-based families (F08 is 43,120 items).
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
  "ਪ੍ਰਤੱਖ": "ਜੋ ਅੱਖੀਂ ਦਿਸੇ ਉਹ ਪ੍ਰਤੱਖ ਹੈ। ਜਿਸ ਦਾ ਪਤਾ ਕਿਸੇ ਹੋਰ ਸਾਧਨ ਰਾਹੀਂ ਲੱਗੇ ਉਹ ਅਪ੍ਰਤੱਖ ਹੈ।",
  "ਸੂਖਮ": "ਸੂਖਮ ਕਣ ਬਹੁਤ ਬਰੀਕ ਹੁੰਦੇ ਹਨ। ਆਕਾਰ ਵਿੱਚ ਮੋਟੀ ਜਾਂ ਵੱਡੀ ਚੀਜ਼ ਲਈ ਸਥੂਲ ਵਰਤਦੇ ਹਾਂ।",
  "ਅੰਮ੍ਰਿਤ": "ਕਥਾਵਾਂ ਵਿੱਚ ਅੰਮ੍ਰਿਤ ਜੀਵਨ ਦਿੰਦਾ ਹੈ ਤੇ ਜ਼ਹਿਰ ਜਾਨ ਲੈ ਸਕਦਾ ਹੈ।",
  "ਸੁਖ": "ਸੁਖ ਆਰਾਮ ਦਾ ਤੇ ਦੁਖ ਤਕਲੀਫ਼ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ।",
  "ਆਦਰ": "ਕਿਸੇ ਨੂੰ ਮਾਣ ਦੇਣਾ ਆਦਰ ਕਰਨਾ ਹੈ। ਉਸ ਦੀ ਬੇਇੱਜ਼ਤੀ ਕਰਨਾ ਨਿਰਾਦਰ ਹੈ।",
  "ਪੁੰਨ": "ਧਾਰਮਿਕ ਭਾਵ ਵਿੱਚ ਭਲਾਈ ਦਾ ਕੰਮ ਪੁੰਨ ਤੇ ਮਾੜਾ ਕਰਮ ਪਾਪ ਕਹਾਉਂਦਾ ਹੈ।",
  "ਆਸਤਿਕ": "ਆਸਤਿਕ ਰੱਬ ਦੀ ਹੋਂਦ ਨੂੰ ਮੰਨਦਾ ਹੈ ਤੇ ਨਾਸਤਿਕ ਨਹੀਂ ਮੰਨਦਾ।",
  "ਅੰਦਰਲਾ": "ਕੋਟ ਦਾ ਅੰਦਰਲਾ ਪਾਸਾ ਸਰੀਰ ਵੱਲ ਤੇ ਬਾਹਰਲਾ ਪਾਸਾ ਸਰੀਰ ਤੋਂ ਬਾਹਰ ਵੱਲ ਹੁੰਦਾ ਹੈ।",
  "ਕ੍ਰਿਤਘਣ": "ਕ੍ਰਿਤਘਣ ਕਿਸੇ ਦਾ ਕੀਤਾ ਉਪਕਾਰ ਭੁਲਾ ਦਿੰਦਾ ਹੈ। ਕ੍ਰਿਤੱਗ ਉਸ ਉਪਕਾਰ ਲਈ ਧੰਨਵਾਦੀ ਹੁੰਦਾ ਹੈ।",
  "ਈਮਾਨਦਾਰ": "ਈਮਾਨਦਾਰ ਦੁਕਾਨਦਾਰ ਪੂਰਾ ਤੋਲਦਾ ਹੈ। ਜਾਣ ਕੇ ਘੱਟ ਤੋਲਣ ਵਾਲਾ ਬੇਈਮਾਨ ਹੈ।",
  "ਉਧਾਰ": "ਉਧਾਰ ਖ਼ਰੀਦਣ ਵੇਲੇ ਪੈਸੇ ਬਾਅਦ ਵਿੱਚ ਦਿੰਦੇ ਹਾਂ। ਨਕਦ ਸੌਦੇ ਵਿੱਚ ਉਸੇ ਵੇਲੇ ਅਦਾਇਗੀ ਹੁੰਦੀ ਹੈ।",
  "ਉਜਾੜਨਾ": "ਲੋਕਾਂ ਦੇ ਘਰ ਢਾਹ ਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕੱਢਣਾ ਉਜਾੜਨਾ ਹੈ। ਉਨ੍ਹਾਂ ਨੂੰ ਮੁੜ ਰਹਿਣ ਦੀ ਥਾਂ ਦੇਣਾ ਵਸਾਉਣਾ ਹੈ।",
  "ਆਸ": "ਆਸ ਹੋਵੇ ਤਾਂ ਚੰਗੇ ਨਤੀਜੇ ਦੀ ਉਮੀਦ ਰਹਿੰਦੀ ਹੈ। ਉਮੀਦ ਟੁੱਟਣ ਨਾਲ ਨਿਰਾਸ਼ਾ ਹੁੰਦੀ ਹੈ।",
  "ਏਕਤਾ": "ਇਕੱਠੇ ਹੋ ਕੇ ਕੰਮ ਕਰਨਾ ਏਕਤਾ ਦੱਸਦਾ ਹੈ। ਆਪਸ ਵਿੱਚ ਧੜੇ ਬਣ ਜਾਣ ਤਾਂ ਫੁੱਟ ਪੈ ਜਾਂਦੀ ਹੈ।",
  "ਖਰਾ": "ਪਰਖ ਵਿੱਚ ਸ਼ੁੱਧ ਨਿਕਲਿਆ ਸੋਨਾ ਖਰਾ ਹੈ। ਮਿਲਾਵਟ ਵਾਲਾ ਸੋਨਾ ਖੋਟਾ ਹੈ।",
  "ਗੁਣ": "ਸੱਚ ਬੋਲਣਾ ਗੁਣ ਹੈ ਤੇ ਝੂਠ ਬੋਲਣਾ ਔਗੁਣ ਹੈ।",
  "ਚੇਤਨ": "ਮਨੁੱਖ ਨੂੰ ਆਪਣੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਸੂਝ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਉਹ ਚੇਤਨ ਹੈ। ਪੱਥਰ ਜੜ੍ਹ ਹੈ।",
  "ਜਨਮ": "ਜਨਮ ਨਾਲ ਜ਼ਿੰਦਗੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ ਤੇ ਮਰਨ ਨਾਲ ਮੁੱਕਦੀ ਹੈ।",
  "ਡਰਪੋਕ": "ਡਰਪੋਕ ਡਰ ਕੇ ਪਿੱਛੇ ਹਟਦਾ ਹੈ। ਨਿਡਰ ਖ਼ਤਰੇ ਦਾ ਸਾਹਮਣਾ ਕਰਦਾ ਹੈ।",
  "ਤਕੜਾ": "ਜਿਸ ਵਿੱਚ ਬਹੁਤ ਬਲ ਹੈ ਉਹ ਤਕੜਾ ਹੈ। ਬਲ ਦੀ ਘਾਟ ਹੋਵੇ ਤਾਂ ਕਮਜ਼ੋਰ ਕਹਿੰਦੇ ਹਾਂ।",
  "ਪਿਆਰ": "ਪਿਆਰ ਕਿਸੇ ਵੱਲ ਖਿੱਚਦਾ ਹੈ ਤੇ ਨਫ਼ਰਤ ਉਸ ਤੋਂ ਦੂਰ ਕਰਦੀ ਹੈ।",
  "ਸਵਦੇਸ਼": "ਆਪਣਾ ਦੇਸ਼ ਸਵਦੇਸ਼ ਹੈ। ਦੂਜਾ ਦੇਸ਼ ਵਿਦੇਸ਼ ਹੈ।",
  "ਭਲਾ": "ਭਲਾ ਕੰਮ ਕਿਸੇ ਦਾ ਫ਼ਾਇਦਾ ਕਰਦਾ ਹੈ ਤੇ ਬੁਰਾ ਕੰਮ ਨੁਕਸਾਨ ਕਰ ਸਕਦਾ ਹੈ।",
  "ਸਿਆਣਾ": "ਸਿਆਣਾ ਸੋਚ ਕੇ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ। ਬਿਨਾਂ ਸਮਝੇ ਕੰਮ ਕਰਨ ਵਾਲੇ ਨੂੰ ਮੂਰਖ ਕਹਿੰਦੇ ਹਨ।",
  "ਸੰਤੋਖੀ": "ਸੰਤੋਖੀ ਕੋਲ ਜੋ ਹੈ ਉਸ ਨਾਲ ਰਾਜ਼ੀ ਰਹਿੰਦਾ ਹੈ। ਲੋਭੀ ਨੂੰ ਹਮੇਸ਼ਾ ਹੋਰ ਚਾਹੀਦਾ ਹੈ।",
  "ਵਫ਼ਾਦਾਰ": "ਵਫ਼ਾਦਾਰ ਸਾਥ ਨਿਭਾਉਂਦਾ ਹੈ। ਗ਼ੱਦਾਰ ਭਰੋਸਾ ਤੋੜਦਾ ਹੈ।",
  "ਵਿਦਵਾਨ": "ਇੱਥੇ ਪੜ੍ਹਾਈ ਦਾ ਭਾਵ ਹੈ। ਵਿਦਵਾਨ ਨੇ ਡੂੰਘਾ ਅਧਿਐਨ ਕੀਤਾ ਹੁੰਦਾ ਹੈ ਤੇ ਅਨਪੜ੍ਹ ਨੇ ਪੜ੍ਹਨਾ ਨਹੀਂ ਸਿੱਖਿਆ ਹੁੰਦਾ।",
  "ਸੋਗ": "ਸੋਗ ਕਿਸੇ ਘਾਟੇ ਦਾ ਗ਼ਮ ਹੈ। ਹਰਖ ਖ਼ੁਸ਼ੀ ਦਾ ਭਾਵ ਹੈ।",
  "ਸਵਰਗ": "ਧਾਰਮਿਕ ਕਥਾਵਾਂ ਵਿੱਚ ਸਵਰਗ ਸੁਖ ਦੀ ਤੇ ਨਰਕ ਦੁੱਖ ਦੀ ਥਾਂ ਹੈ।",
  "ਜੰਗ": "ਜੰਗ ਵੇਲੇ ਹਥਿਆਰਾਂ ਨਾਲ ਲੜਾਈ ਹੁੰਦੀ ਹੈ। ਲੜਾਈ ਮੁੱਕਣ ਨਾਲ ਅਮਨ ਬਹਾਲ ਹੁੰਦਾ ਹੈ।",
  "ਹਨੇਰਾ": "ਦੀਵਾ ਬਾਲਦਿਆਂ ਹੀ ਕਮਰੇ ਦਾ ਹਨੇਰਾ ਦੂਰ ਹੋ ਗਿਆ ਤੇ ਚਾਨਣ ਹੋ ਗਿਆ।",
  "ਸੁਜਾਖਾ": "ਇਹ ਜੋੜਾ ਨਜ਼ਰ ਨਾਲ ਸਬੰਧਤ ਹੈ। ਸੁਜਾਖਾ ਦੇਖ ਸਕਦਾ ਹੈ ਤੇ ਅੰਨ੍ਹਾ ਨਹੀਂ ਦੇਖ ਸਕਦਾ।",
  "ਉਰਲਾ": "ਦਰਿਆ ਦਾ ਆਪਣੇ ਵੱਲ ਦਾ ਕੰਢਾ ਉਰਲਾ ਤੇ ਦੂਜੇ ਪਾਸੇ ਦਾ ਕੰਢਾ ਪਰਲਾ ਹੁੰਦਾ ਹੈ।",
  "ਅਗਲਾ": "ਬੱਸ ਦਾ ਇੱਕ ਦਰਵਾਜ਼ਾ ਅਗਲਾ ਹੈ ਤੇ ਦੂਜਾ ਪਿਛਲਾ ਹੈ।",
  "ਅਨੁਕੂਲ": "ਕੰਮ ਵਿੱਚ ਸਹਾਈ ਹਾਲਾਤ ਅਨੁਕੂਲ ਹਨ। ਰੁਕਾਵਟ ਪਾਉਣ ਵਾਲੇ ਹਾਲਾਤ ਪ੍ਰਤੀਕੂਲ ਹਨ।",
  "ਸਵਾਰਥੀ": "ਸਵਾਰਥੀ ਆਪਣਾ ਲਾਭ ਸੋਚਦਾ ਹੈ। ਪਰਉਪਕਾਰੀ ਦੂਜਿਆਂ ਦਾ ਭਲਾ ਕਰਦਾ ਹੈ।",
  "ਇਕੱਠ": "ਇੱਥੇ ਇਕੱਠ ਤੋਂ ਭਾਵ ਚੀਜ਼ਾਂ ਨੂੰ ਇੱਕ ਥਾਂ ਜੋੜਨਾ ਹੈ। ਵੰਡ ਨਾਲ ਉਹ ਵੱਖਰੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਚਲੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।",
  "ਉੱਦਮੀ": "ਉੱਦਮੀ ਕੰਮ ਕਰਨ ਲਈ ਅੱਗੇ ਆਉਂਦਾ ਹੈ। ਆਲਸੀ ਕੰਮ ਅੱਗੇ ਪਾਉਂਦਾ ਹੈ।",
  "ਉਜਾੜ": "ਜਿੱਥੇ ਕੋਈ ਨਾ ਵੱਸਦਾ ਹੋਵੇ ਉੱਥੇ ਉਜਾੜ ਹੈ। ਲੋਕ ਰਹਿਣ ਲੱਗਣ ਤਾਂ ਵੱਸੋਂ ਹੋ ਜਾਂਦੀ ਹੈ।",
  "ਸਜੀਵ": "ਪੌਦੇ ਵਿੱਚ ਜਾਨ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਉਹ ਸਜੀਵ ਹੈ। ਪੱਥਰ ਨਿਰਜੀਵ ਹੈ।",
  "ਸਦੀਵੀ": "ਸਦੀਵੀ ਉਹ ਹੈ ਜੋ ਸਦਾ ਰਹੇ। ਨਾਸ਼ਵਾਨ ਉਹ ਹੈ ਜੋ ਇੱਕ ਦਿਨ ਮੁੱਕ ਜਾਵੇ।",
  "ਸੁਚੱਜਾ": "ਸੁਚੱਜਾ ਕੰਮ ਸਲੀਕੇ ਨਾਲ ਹੁੰਦਾ ਹੈ। ਬਿਨਾਂ ਸਲੀਕੇ ਤੋਂ ਕੀਤਾ ਕੰਮ ਕੁਚੱਜਾ ਹੁੰਦਾ ਹੈ।",
  "ਸੁਗੰਧ": "ਮਨ ਨੂੰ ਚੰਗੀ ਲੱਗਣ ਵਾਲੀ ਮਹਿਕ ਸੁਗੰਧ ਹੈ। ਭੈੜੀ ਬੂ ਦੁਰਗੰਧ ਹੈ।",
  "ਹਾਨੀ": "ਖ਼ਰੀਦ ਮੁੱਲ ਤੋਂ ਘੱਟ ਉੱਤੇ ਵੇਚਣ ਨਾਲ ਹਾਨੀ ਤੇ ਵੱਧ ਉੱਤੇ ਵੇਚਣ ਨਾਲ ਲਾਭ ਹੁੰਦਾ ਹੈ।",
  "ਕੱਚਾ": "ਕੱਚਾ ਫਲ ਹਾਲੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਤਿਆਰ ਨਹੀਂ ਹੋਇਆ। ਪੱਕਾ ਫਲ ਖਾਣ ਲਈ ਤਿਆਰ ਹੈ।",
  "ਗੁਪਤ": "ਗੁਪਤ ਗੱਲ ਲੁਕੀ ਰਹਿੰਦੀ ਹੈ। ਪ੍ਰਗਟ ਹੋਣ ਉੱਤੇ ਉਸ ਦਾ ਭੇਤ ਖੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ।",
  "ਜੋੜਨਾ": "ਦੋ ਟੁਕੜੇ ਮਿਲਾ ਕੇ ਇੱਕ ਕਰਨਾ ਜੋੜਨਾ ਹੈ। ਇੱਕ ਚੀਜ਼ ਦੇ ਟੁਕੜੇ ਕਰਨਾ ਤੋੜਨਾ ਹੈ।",
  "ਠੰਢਾ": "ਬਰਫ਼ ਪਾਉਣ ਨਾਲ ਪਾਣੀ ਠੰਢਾ ਹੁੰਦਾ ਹੈ ਤੇ ਅੱਗ ਉੱਤੇ ਰੱਖਣ ਨਾਲ ਤੱਤਾ।",
  "ਢਿੱਲਾ": "ਇੱਥੇ ਕੰਮ ਦੀ ਫੁਰਤੀ ਦੀ ਗੱਲ ਹੈ। ਢਿੱਲਾ ਬੰਦਾ ਕੰਮ ਸੁਸਤੀ ਨਾਲ ਤੇ ਚੁਸਤ ਬੰਦਾ ਫੁਰਤੀ ਨਾਲ ਕਰਦਾ ਹੈ।",
  "ਤਾਰਨਾ": "ਪਾਣੀ ਵਿੱਚ ਕਿਸੇ ਨੂੰ ਉੱਪਰ ਰੱਖ ਕੇ ਪਾਰ ਲੰਘਾਉਣਾ ਤਾਰਨਾ ਹੈ। ਪਾਣੀ ਹੇਠਾਂ ਲੈ ਜਾਣਾ ਡੋਬਣਾ ਹੈ।",
  "ਦੂਰ": "ਦੂਰ ਜਾਣ ਨਾਲ ਫ਼ਾਸਲਾ ਵਧਦਾ ਹੈ ਤੇ ਨੇੜੇ ਆਉਣ ਨਾਲ ਘਟਦਾ ਹੈ।",
  "ਧਰਮੀ": "ਧਰਮੀ ਧਰਮ ਦੇ ਰਾਹ ਉੱਤੇ ਚੱਲਦਾ ਹੈ। ਅਧਰਮੀ ਉਸ ਦੇ ਉਲਟ ਚੱਲਦਾ ਹੈ।",
  "ਨਰਮ": "ਰੂੰ ਨਰਮ ਹੁੰਦੀ ਹੈ ਤੇ ਪੱਥਰ ਸਖ਼ਤ। ਫ਼ਰਕ ਦਬਾਉਣ ਨਾਲ ਪਤਾ ਲੱਗਦਾ ਹੈ।",
  "ਨਵੀਨ": "ਨਵੀਨ ਰਚਨਾ ਨਵੇਂ ਸਮੇਂ ਦੀ ਹੁੰਦੀ ਹੈ ਤੇ ਪੁਰਾਤਨ ਰਚਨਾ ਪੁਰਾਣੇ ਸਮੇਂ ਦੀ।",
  "ਨਿਰਮਲ": "ਨਿਰਮਲ ਪਾਣੀ ਵਿੱਚ ਮੈਲ ਨਹੀਂ ਹੁੰਦੀ। ਮੈਲ ਰਲਣ ਨਾਲ ਪਾਣੀ ਮਲੀਨ ਹੋ ਜਾਂਦਾ ਹੈ।",
  "ਨਿਆਂ": "ਹੱਕਦਾਰ ਨੂੰ ਉਸ ਦਾ ਹੱਕ ਦੇਣਾ ਨਿਆਂ ਹੈ। ਉਸ ਦਾ ਹੱਕ ਖੋਹਣਾ ਅਨਿਆਂ ਹੈ।",
  "ਪ੍ਰਸੰਨ": "ਚੰਗੀ ਖ਼ਬਰ ਸੁਣ ਕੇ ਮਨ ਪ੍ਰਸੰਨ ਹੁੰਦਾ ਹੈ ਤੇ ਮਾੜੀ ਸੁਣ ਕੇ ਉਦਾਸ।",
  "ਬਹਾਦਰ": "ਬਹਾਦਰ ਹਿੰਮਤ ਨਾਲ ਖ਼ਤਰੇ ਦਾ ਸਾਹਮਣਾ ਕਰਦਾ ਹੈ ਤੇ ਕਾਇਰ ਡਰ ਕੇ ਪਿੱਛੇ ਹਟਦਾ ਹੈ।",
  "ਭਾਰੀ": "ਪੂਰਾ ਭਰਿਆ ਥੈਲਾ ਭਾਰੀ ਹੁੰਦਾ ਹੈ। ਸਮਾਨ ਕੱਢਣ ਉੱਤੇ ਉਹ ਹੌਲਾ ਹੋ ਜਾਂਦਾ ਹੈ।",
  "ਮਿੱਤਰਤਾ": "ਮਿੱਤਰਤਾ ਵਿੱਚ ਆਪਸੀ ਪਿਆਰ ਹੁੰਦਾ ਹੈ ਤੇ ਦੁਸ਼ਮਣੀ ਵਿੱਚ ਵੈਰ।",
  "ਮੋਟਾ": "ਇੱਕੋ ਲੰਬਾਈ ਦੇ ਦੋ ਧਾਗਿਆਂ ਵਿੱਚੋਂ ਵੱਧ ਮੋਟਾਈ ਵਾਲਾ ਮੋਟਾ ਤੇ ਘੱਟ ਮੋਟਾਈ ਵਾਲਾ ਪਤਲਾ ਹੁੰਦਾ ਹੈ।",
  "ਯੋਗ": "ਜੋ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦਾ ਹੈ ਉਹ ਅਹੁਦੇ ਲਈ ਯੋਗ ਹੈ। ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਨਾ ਕਰਨ ਵਾਲਾ ਅਯੋਗ ਹੈ।",
  "ਰਾਜਾ": "ਇਸ ਰਵਾਇਤੀ ਜੋੜੇ ਵਿੱਚ ਰਾਜਾ ਧਨ ਤੇ ਰਾਜ ਦਾ ਮਾਲਕ ਹੈ ਤੇ ਰੰਕ ਬਹੁਤ ਗ਼ਰੀਬ ਮਨੁੱਖ ਹੈ।",
  "ਵਰਦਾਨ": "ਕਥਾਵਾਂ ਵਿੱਚ ਵਰਦਾਨ ਨਾਲ ਭਲਾ ਹੁੰਦਾ ਹੈ ਤੇ ਸਰਾਪ ਨਾਲ ਬੁਰਾ।",
  "ਸ਼ਾਂਤੀ": "ਸ਼ਾਂਤੀ ਵਿੱਚ ਮਨ ਨੂੰ ਚੈਨ ਹੁੰਦਾ ਹੈ। ਅਸ਼ਾਂਤੀ ਵਿੱਚ ਬੇਚੈਨੀ ਰਹਿੰਦੀ ਹੈ।",
  "ਕੋਮਲ": "ਫੁੱਲ ਦੀ ਪੰਖੜੀ ਕੋਮਲ ਹੈ ਤੇ ਪੱਥਰ ਕਠੋਰ। ਇੱਥੇ ਛੋਹ ਦੀ ਗੱਲ ਹੈ।",
  "ਆਦਿ": "ਕਹਾਣੀ ਦੇ ਮੁੱਢ ਨੂੰ ਆਦਿ ਤੇ ਸਮਾਪਤੀ ਨੂੰ ਅੰਤ ਕਹਿੰਦੇ ਹਨ।",
  "ਸਥਿਰ": "ਸਥਿਰ ਚੀਜ਼ ਟਿਕੀ ਰਹਿੰਦੀ ਹੈ। ਅਸਥਿਰ ਚੀਜ਼ ਇੱਕ ਹਾਲਤ ਵਿੱਚ ਨਹੀਂ ਟਿਕਦੀ।",
  "ਖ਼ਰੀਦਣਾ": "ਇੱਕੋ ਸੌਦੇ ਵਿੱਚ ਪੈਸੇ ਦੇ ਕੇ ਵਸਤੂ ਲੈਣਾ ਖ਼ਰੀਦਣਾ ਹੈ ਤੇ ਪੈਸੇ ਲੈ ਕੇ ਵਸਤੂ ਦੇਣਾ ਵੇਚਣਾ ਹੈ।",
  "ਚੜ੍ਹਾਈ": "ਉਸੇ ਪਹਾੜੀ ਰਾਹ ਉੱਤੇ ਉੱਪਰ ਜਾਂਦਿਆਂ ਚੜ੍ਹਾਈ ਹੈ ਤੇ ਹੇਠਾਂ ਆਉਂਦਿਆਂ ਉਤਰਾਈ।",
  "ਜਾਗਣਾ": "ਜਾਗਣਾ ਨੀਂਦ ਤੋਂ ਬਾਹਰ ਆਉਣਾ ਹੈ। ਸੌਣਾ ਨੀਂਦ ਵਿੱਚ ਜਾਣਾ ਹੈ।",
  "ਜੀਵਨ": "ਜੀਵਨ ਜਿਊਂਦੇ ਰਹਿਣ ਦੀ ਅਵਸਥਾ ਹੈ। ਮਰਨ ਨਾਲ ਇਹ ਅਵਸਥਾ ਮੁੱਕ ਜਾਂਦੀ ਹੈ।",
  "ਚੜ੍ਹਨਾ": "ਪੌੜੀਆਂ ਰਾਹੀਂ ਉੱਪਰ ਜਾਣਾ ਚੜ੍ਹਨਾ ਹੈ ਤੇ ਹੇਠਾਂ ਆਉਣਾ ਉਤਰਨਾ ਹੈ।",
  "ਤੇਜ਼": "ਤੇਜ਼ ਚੱਲਣ ਨਾਲ ਇੱਕੋ ਦੂਰੀ ਘੱਟ ਸਮੇਂ ਵਿੱਚ ਤੈਅ ਹੁੰਦੀ ਹੈ। ਹੌਲਾ ਚੱਲਣ ਨਾਲ ਵੱਧ ਸਮਾਂ ਲੱਗਦਾ ਹੈ।",
  "ਥੋੜ੍ਹਾ": "ਥੋੜ੍ਹਾ ਘੱਟ ਮਾਤਰਾ ਦੱਸਦਾ ਹੈ ਤੇ ਬਹੁਤਾ ਵੱਧ ਮਾਤਰਾ।",
  "ਦਲੇਰ": "ਦਲੇਰ ਡਰ ਦਾ ਸਾਹਮਣਾ ਕਰਦਾ ਹੈ। ਬੁਜ਼ਦਿਲ ਡਰ ਕੇ ਪਿੱਛੇ ਹਟਦਾ ਹੈ।",
  "ਪੁਰਾਣਾ": "ਜਿਹੜਾ ਕਾਫ਼ੀ ਸਮੇਂ ਤੋਂ ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਹੈ ਉਹ ਪੁਰਾਣਾ ਹੈ। ਹੁਣੇ ਬਣਿਆ ਨਵਾਂ ਹੈ।",
  "ਬੰਧਨ": "ਬੰਧਨ ਨਾਲ ਖੁੱਲ੍ਹ ਘਟਦੀ ਹੈ। ਬੰਧਨ ਟੁੱਟਣ ਨਾਲ ਮੁਕਤੀ ਮਿਲਦੀ ਹੈ।",
  "ਬਿਮਾਰ": "ਬਿਮਾਰ ਮਨੁੱਖ ਨੂੰ ਰੋਗ ਹੈ। ਤੰਦਰੁਸਤ ਮਨੁੱਖ ਦੀ ਸਿਹਤ ਚੰਗੀ ਹੈ।",
  "ਮਹਿੰਗਾ": "ਮਹਿੰਗਾ ਖ਼ਰੀਦਣ ਲਈ ਵੱਧ ਪੈਸੇ ਲੱਗਦੇ ਹਨ ਤੇ ਸਸਤਾ ਖ਼ਰੀਦਣ ਲਈ ਘੱਟ।",
  "ਮੁਨਾਫ਼ਾ": "ਵਿਕਰੀ ਤੋਂ ਖ਼ਰਚ ਨਾਲੋਂ ਵੱਧ ਮਿਲੇ ਤਾਂ ਮੁਨਾਫ਼ਾ ਹੈ ਤੇ ਘੱਟ ਮਿਲੇ ਤਾਂ ਨੁਕਸਾਨ।",
  "ਯਕੀਨ": "ਯਕੀਨ ਹੋਵੇ ਤਾਂ ਗੱਲ ਸੱਚੀ ਮੰਨਦੇ ਹਾਂ। ਸ਼ੱਕ ਹੋਵੇ ਤਾਂ ਮਨ ਵਿੱਚ ਦੁਬਿਧਾ ਰਹਿੰਦੀ ਹੈ।",
  "ਰੋਣਾ": "ਦੁੱਖ ਵਿੱਚ ਅੱਖਾਂ ਭਰ ਆਉਣ ਤੇ ਰੋਣਾ ਆ ਸਕਦਾ ਹੈ। ਖ਼ੁਸ਼ੀ ਵਿੱਚ ਹੱਸਣਾ ਆਮ ਹੈ।",
  "ਵੱਡਾ": "ਦੋ ਡੱਬਿਆਂ ਵਿੱਚੋਂ ਜਿਹੜਾ ਵੱਧ ਥਾਂ ਘੇਰਦਾ ਹੈ ਉਹ ਵੱਡਾ ਹੈ ਤੇ ਦੂਜਾ ਛੋਟਾ।",
  "ਸਫਲ": "ਟੀਚਾ ਪੂਰਾ ਹੋਇਆ ਤਾਂ ਜਤਨ ਸਫਲ ਰਿਹਾ। ਟੀਚਾ ਪੂਰਾ ਨਾ ਹੋਇਆ ਤਾਂ ਜਤਨ ਅਸਫਲ ਰਿਹਾ।",
  "ਸੁੱਕਾ": "ਸੁੱਕਾ ਕੱਪੜਾ ਪਾਣੀ ਵਿੱਚ ਪਾਉਣ ਨਾਲ ਗਿੱਲਾ ਹੋ ਜਾਂਦਾ ਹੈ।",
  "ਸਵੇਰ": "ਦਿਨ ਚੜ੍ਹਨ ਵੇਲੇ ਸਵੇਰ ਹੁੰਦੀ ਹੈ ਤੇ ਦਿਨ ਢਲਣ ਵੇਲੇ ਸ਼ਾਮ।",
  "ਅੱਗੇ": "ਕਤਾਰ ਵਿੱਚ ਮੇਰੇ ਅੱਗੇ ਖੜ੍ਹਾ ਬੰਦਾ ਪਹਿਲਾਂ ਆਵੇਗਾ ਤੇ ਪਿੱਛੇ ਖੜ੍ਹਾ ਬੰਦਾ ਬਾਅਦ ਵਿੱਚ।",
  "ਸਿੱਧਾ": "ਕੱਪੜੇ ਦਾ ਬਾਹਰ ਵੱਲ ਪਹਿਨਣ ਵਾਲਾ ਪਾਸਾ ਸਿੱਧਾ ਤੇ ਅੰਦਰਲਾ ਪਾਸਾ ਪੁੱਠਾ ਹੈ।",
  "ਸਵੱਛ": "ਸਵੱਛ ਥਾਂ ਸਾਫ਼ ਹੁੰਦੀ ਹੈ। ਗੰਦਗੀ ਨਾਲ ਉਹ ਮਲੀਨ ਹੋ ਜਾਂਦੀ ਹੈ।",
  "ਸੰਜੋਗ": "ਸੰਜੋਗ ਮਿਲਣ ਦਾ ਭਾਵ ਦਿੰਦਾ ਹੈ ਤੇ ਵਿਜੋਗ ਵਿਛੜਨ ਦਾ।",
  "ਸਮਰੱਥ": "ਸਮਰੱਥ ਵਿਅਕਤੀ ਕੋਲ ਕੰਮ ਕਰਨ ਦੀ ਯੋਗਤਾ ਹੈ। ਅਸਮਰੱਥ ਵਿਅਕਤੀ ਉਹ ਕੰਮ ਨਹੀਂ ਕਰ ਸਕਦਾ।",
  "ਸ਼ੁੱਧ": "ਸ਼ੁੱਧ ਲਿਖਤ ਵਿੱਚ ਗ਼ਲਤੀ ਨਹੀਂ ਹੁੰਦੀ। ਗ਼ਲਤੀ ਵਾਲਾ ਰੂਪ ਅਸ਼ੁੱਧ ਹੁੰਦਾ ਹੈ।",
  "ਸ਼ਾਂਤ": "ਸ਼ਾਂਤ ਮਨ ਟਿਕਿਆ ਰਹਿੰਦਾ ਹੈ। ਅਸ਼ਾਂਤ ਮਨ ਵਿੱਚ ਹਲਚਲ ਰਹਿੰਦੀ ਹੈ।",
  "ਸ਼ੁਕਰਗੁਜ਼ਾਰ": "ਸ਼ੁਕਰਗੁਜ਼ਾਰ ਮਦਦ ਲਈ ਧੰਨਵਾਦ ਮੰਨਦਾ ਹੈ। ਨਾਸ਼ੁਕਰਾ ਮਦਦ ਦੀ ਕਦਰ ਨਹੀਂ ਕਰਦਾ।",
  "ਖ਼ੁਸ਼ਕਿਸਮਤ": "ਚੰਗੇ ਭਾਗਾਂ ਵਾਲਾ ਖ਼ੁਸ਼ਕਿਸਮਤ ਤੇ ਮਾੜੇ ਭਾਗਾਂ ਵਾਲਾ ਬਦਕਿਸਮਤ ਕਹਾਉਂਦਾ ਹੈ।",
  "ਗ਼ੁਲਾਮ": "ਗ਼ੁਲਾਮ ਦੂਜੇ ਦੇ ਅਧੀਨ ਹੁੰਦਾ ਹੈ। ਆਜ਼ਾਦ ਆਪਣਾ ਫ਼ੈਸਲਾ ਆਪ ਕਰ ਸਕਦਾ ਹੈ।",
  "ਜਵਾਨੀ": "ਜਵਾਨੀ ਜੀਵਨ ਦਾ ਮੁੱਢਲਾ ਬਾਲਗ ਪੜਾਅ ਹੈ ਤੇ ਬੁਢਾਪਾ ਢਲਦੀ ਉਮਰ ਦਾ।"
};
function synonymNote(a:CP009SynonymAuthority,word:string){
 if(a.headword==="ਪਾਣੀ"&&word==="ਉਦਕ")return "ਪੁਰਾਣੀ ਸਾਹਿਤਕ ਵਰਤੋਂ ਵਿੱਚ ‘ਉਦਕ’ ਦਾ ਅਰਥ ਪਾਣੀ ਹੈ। ‘ਜਲ’ ਤੇ ‘ਨੀਰ’ ਵੀ ਇਸੇ ਅਰਥ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।";
 if(a.headword==="ਘਰ"&&word==="ਗ੍ਰਿਹ")return "ਰਹਿਣ ਦੀ ਥਾਂ ਲਈ ‘ਗ੍ਰਿਹ’ ਲਿਖਦੇ ਹਾਂ। ‘ਗ੍ਰਹਿ’ ਧਰਤੀ ਜਾਂ ਮੰਗਲ ਵਰਗੇ ਪੁਲਾੜੀ ਪਿੰਡ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।";
 if(a.headword==="ਵਿਰੋਧ")return word==="ਰੁਕਾਵਟ"?"ਕਿਸੇ ਕੰਮ ਨੂੰ ਅੱਗੇ ਵਧਣ ਤੋਂ ਰੋਕਣ ਦੇ ਭਾਵ ਵਿੱਚ ਵਿਰੋਧ ਦਾ ਅਰਥ ਰੁਕਾਵਟ ਹੈ।":"ਕਿਸੇ ਮਤੇ ਦੇ ਖ਼ਿਲਾਫ਼ ਬੋਲਣਾ ਉਸ ਦਾ ਵਿਰੋਧ ਜਾਂ ਮੁਖ਼ਾਲਫ਼ਤ ਕਰਨਾ ਹੈ।";
 if(a.headword==="ਮੂਰਖ"&&word==="ਬੇਅਕਲ")return "‘ਬੇਅਕਲ’ ਉਸ ਨੂੰ ਕਹਿੰਦੇ ਹਨ ਜੋ ਸਮਝ ਤੋਂ ਕੰਮ ਨਹੀਂ ਲੈਂਦਾ। ਇਸੇ ਭਾਵ ਵਿੱਚ ‘ਮੂਰਖ’ ਵਰਤਦੇ ਹਾਂ।";
 const meaning=senses[a.headword]!;
 return `‘${a.headword}’ ਦਾ ਭਾਵ ਹੈ ‘${meaning}’। ਇਸ ਅਰਥ ਵਿੱਚ ‘${word}’ ਵੀ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।`;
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
  explanation:examples[a.word]??a.explanationPa,
  authorityIds:[a.id]
 });
}

export function generateCP009F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");
 const i=ord(seed,CP009_ALL_CONTEXT_AUTHORITIES.length),a=CP009_ALL_CONTEXT_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F04",subtype:"CONTEXT_PRECISION",stem:pickVariant([`“${a.sentence}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਸ਼ਬਦ ਚੁਣੋ।`,`“${a.sentence}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਭਾਵ ਅਨੁਸਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`,`“${a.sentence}”\nਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਹੈ?`],i),correctAnswer:a.correctTerm,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]});
}

export function generateCP009F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");
 const i=ord(seed,OUTSIDER_CASES.length),{authority:a,outsider}=OUTSIDER_CASES[i]!;
 return assemble({seed,difficulty,familyId:"F05",subtype:"SYNONYM_OUTSIDER",stem:pickVariant([`ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ‘${a.headword}’ ਦਾ ਸਮਾਨਾਰਥਕ ਨਹੀਂ ਹੈ?`,`‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਵੱਖਰਾ ਸ਼ਬਦ ਚੁਣੋ।`,`ਕਿਹੜਾ ਵਿਕਲਪ ‘${a.headword}’ ਦੇ ਅਰਥ-ਸਮੂਹ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦਾ?`],i),correctAnswer:outsider,distractors:a.synonyms.slice(0,3),explanation:`‘${a.headword}’ ਦਾ ਭਾਵ ਹੈ ‘${senses[a.headword]}’। ‘${a.synonyms.slice(0,3).join("’, ‘")}’ ‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਹਨ, ਪਰ ‘${outsider}’ ਨਹੀਂ ਹੈ।`,authorityIds:[a.id]});
}

export function generateCP009F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,COMPLETION_CASES.length),{authority:a,correct}=COMPLETION_CASES[i]!;
 const others=a.synonyms.filter(v=>v!==correct);
 const shown=others.slice(0,2);
 if(shown.length<2)throw new Error(`CP009 ${a.id}: insufficient strong synonyms for completion`);
 return assemble({seed,difficulty,familyId:"F06",subtype:"SYNONYM_SET_COMPLETION",stem:pickVariant([`‘${a.headword}’ ਦੇ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦਾਂ ਦੀ ਲੜੀ “${shown[0]}, ${shown[1]}, ____” ਪੂਰੀ ਕਰੋ।`,`ਲੜੀ “${shown[0]}, ${shown[1]}, ____” ਦੀ ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ‘${a.headword}’ ਦਾ ਹੋਰ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦ ਭਰੋ।`,`‘${a.headword}’ ਦੇ ਅਰਥ-ਸਮੂਹ “${shown[0]}, ${shown[1]}, ____” ਨੂੰ ਪੂਰਾ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।`],i),correctAnswer:correct,distractors:a.outsiders,explanation:`‘${shown[0]}’ ਤੇ ‘${shown[1]}’ ਵਾਂਗ ‘${correct}’ ਵੀ ‘${a.headword}’ ਦਾ ਸਮਾਨਾਰਥਕ ਸ਼ਬਦ ਹੈ।`,authorityIds:[a.id]});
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

// Each new task has a fixed rank. A different ordering of choices is not a new task.
const same = usage.filter(row => row[0].startsWith("S"));
const opposite = usage.filter(row => row[0].startsWith("A"));
const formats = [
  ["F10","SYNONYM_IN_SENTENCE","Medium",[...same,...reverseUsage.filter(r=>r[0].startsWith("S"))]],
  ["F11","ANTONYM_IN_SENTENCE","Medium",[...opposite,...reverseUsage.filter(r=>r[0].startsWith("A"))]],
  ["F12","MATCH_MEANINGS","Hard",usage],
  ["F13","REPAIR_RELATION","Hard",usage],
] as const;

const applications = formats.map(([familyId,subtype,level,rows]) => ({
 familyId, subtype, targetDifficulties:[level] as PunjabiDifficulty[], semanticCapacity:rows.length,
 generate(seed:number,difficulty:PunjabiDifficulty){
  requireDiff(difficulty,[level],familyId);
  const i=ord(seed,rows.length);
  const [id,,word,answer,other,sentence,reason]=rows[i]!;
  const syn=id.startsWith("S");
  const relation=syn?"ਸਮਾਨਾਰਥਕ":"ਵਿਰੋਧੀ";
  const pool=syn?same:opposite;
  const entry=(offset:number)=>pool[(i+offset)%pool.length]!;
  const base={seed,difficulty,familyId,subtype};
  if(familyId==="F10"||familyId==="F11"){
   const ask=syn?"ਇਸ ਵਾਕ ਵਿੱਚ ‘"+word+"’ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਅਰਥ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?"
    :"ਇਸ ਵਾਕ ਵਿੱਚ ‘"+word+"’ ਜਿਸ ਅਰਥ ਵਿੱਚ ਵਰਤਿਆ ਗਿਆ ਹੈ, ਉਸ ਦਾ ਵਿਰੋਧੀ ਸ਼ਬਦ ਚੁਣੋ।";
   return assemble({...base,stem:"“"+sentence.replace("*","‘"+word+"’")+"”\n"+ask,
    correctAnswer:answer,distractors:other,authorityIds:[id],
    explanation:reason+" ‘"+word+"’ ਦਾ "+relation+" ਸ਼ਬਦ ‘"+answer+"’ ਹੈ।"});
  }
  if(familyId==="F12"){
   const trio=[entry(0),entry(9),entry(17)];
   const [a,b,c]=trio.map(x=>x[3]) as [string,string,string];
   const sequence=(...words:string[])=>words.join(" — ");
   return assemble({...base,authorityIds:trio.map(x=>x[0]),
    stem:trio.map((x,k)=>(k+1)+". "+x[2]).join("\n")+"\nਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਦੇ "+relation+" ਸ਼ਬਦ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਚੁਣੋ।",
    correctAnswer:sequence(a,b,c),distractors:[sequence(b,a,c),sequence(a,c,b),sequence(c,b,a)],
    explanation:trio.map((x,k)=>(k+1)+". "+x[2]+" — "+x[3]+"। "+x[6]).join("\n")});
  }
  const group=[entry(0),entry(5),entry(13),entry(21)];
  const wrong=other[i%other.length]!;
  return assemble({...base,authorityIds:group.map(x=>x[0]),
   stem:"ਹੇਠਾਂ ਦਿੱਤੇ ਜੋੜਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਜੋੜੇ ਦੇ ਸ਼ਬਦ "+relation+" ਨਹੀਂ ਹਨ?",
   correctAnswer:word+" — "+wrong,distractors:group.slice(1).map(x=>x[2]+" — "+x[3]),
   explanation:"‘"+word+"’ ਨਾਲ ‘"+wrong+"’ ਦੀ ਥਾਂ ‘"+answer+"’ ਲਿਖਣਾ ਚਾਹੀਦਾ ਹੈ। "+reason});
 }
}));

export const CP009_FAMILIES=[
 {familyId:"F01",subtype:"DIRECT_SYNONYM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:DIRECT_SYNONYM_CASES.length,generate:generateCP009F01},
 {familyId:"F02",subtype:"DIRECT_ANTONYM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP009_ANTONYM_AUTHORITIES.length,generate:generateCP009F02},
 {familyId:"F03",subtype:"MEANING_RELATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:DIRECT_SYNONYM_CASES.length+CP009_ANTONYM_AUTHORITIES.length,generate:generateCP009F03},
 {familyId:"F04",subtype:"CONTEXT_PRECISION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP009_ALL_CONTEXT_AUTHORITIES.length,generate:generateCP009F04},
 {familyId:"F05",subtype:"SYNONYM_OUTSIDER",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:OUTSIDER_CASES.length,generate:generateCP009F05},
 {familyId:"F06",subtype:"SYNONYM_SET_COMPLETION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:COMPLETION_CASES.length,generate:generateCP009F06},
 {familyId:"F07",subtype:"DUAL_RELATION_DIAGNOSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP009_SYNONYM_AUTHORITIES.length*CP009_ANTONYM_AUTHORITIES.length*2,generate:generateCP009F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP009_SYNONYM_AUTHORITIES.length*CP009_ANTONYM_AUTHORITIES.length*4,generate:generateCP009F08},
 ...applications,
] as const;
export function generateCP009Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP009_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP009_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP009 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP009BreadthReport(){const capacities=Object.fromEntries(CP009_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));return{synonymHeadwordAuthorities:CP009_SYNONYM_AUTHORITIES.length,synonymEdgeCount:DIRECT_SYNONYM_CASES.length,deepSynonymAuthorities:DEEP_SYNONYM_AUTHORITIES.length,antonymConceptAuthorities:CP009_ANTONYM_AUTHORITIES.length,contextAuthorities:CP009_ALL_CONTEXT_AUTHORITIES.length,usageAuthorities:usage.length,totalAtomicAuthorities:usage.length+CP009_SYNONYM_AUTHORITIES.length+CP009_ANTONYM_AUTHORITIES.length+CP009_ALL_CONTEXT_AUTHORITIES.length,totalSemanticCapacity:CP009_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}
