import { related } from "../../../../core/related";
import { phraseChoices } from "./conjunctions";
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
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;identityStem?:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP007:${input.familyId}:${input.seed}`);const correct=norm(input.correctAnswer);const ds=uniq(input.distractors).filter(x=>x!==correct);if(ds.length<3)throw new Error(`CP007 ${input.familyId}: fewer than three distractors`);const selected=related(correct, input.stem, rng.shuffle(ds));const options=rng.shuffle([correct,...selected]);const semanticParts=[input.familyId,input.subtype,input.difficulty,norm(input.identityStem ?? input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];const fingerprint=`CP007-${semanticHash(semanticParts)}${semanticHash(["SECONDARY",...semanticParts].reverse())}`;const paired=input.familyId==="F08"||input.familyId==="F09";
 const visible=paired?input.stem.replace(/‘([^’]+)’/gu,(_,word:string)=>"‘"+displayToken(word)+"’"):input.stem;
 return{id:`PUN-001-CP007-${input.familyId}-${fingerprint}`,stem:norm(visible),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP007",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.2.0-context-review",fingerprint,lifecycle:"REVIEW_ONLY"}};
}
const MARKERS=uniq(CP007_KARAK_AUTHORITIES.map(x=>x.marker));
const KARAK_LABELS=Object.values(CP007_KARAK_LABELS);
// Keep canonical answer tokens for saved questions. Show gaps in references
// to paired conjunctions, which are not contiguous in the source sentence.
function displayToken(token:string){
 return ({"ਇਸ ਲਈ ਕਿਉਂਕਿ":"ਇਸ ਲਈ … ਕਿਉਂਕਿ","ਜਿਹੜਾ ਉਹ":"ਜਿਹੜਾ … ਉਹ","ਜਿਵੇਂ ਤਿਵੇਂ":"ਜਿਵੇਂ … ਤਿਵੇਂ","ਜਿੰਨਾ ਉੱਨਾ":"ਜਿੰਨਾ … ਉੱਨਾ","ਜੋ ਸੋ":"ਜੋ … ਸੋ","ਭਾਵੇਂ ਤਾਂ ਵੀ":"ਭਾਵੇਂ … ਤਾਂ ਵੀ","ਜੇ ਤਾਂ":"ਜੇ … ਤਾਂ","ਜਦ ਤਦ":"ਜਦ … ਤਦ","ਭਾਵੇਂ ਫਿਰ ਵੀ":"ਭਾਵੇਂ … ਫਿਰ ਵੀ","ਜਿੱਥੇ ਉੱਥੇ":"ਜਿੱਥੇ … ਉੱਥੇ","ਜੋ ਉਹ":"ਜੋ … ਉਹ","ਜੇਕਰ ਤਾਂ":"ਜੇਕਰ … ਤਾਂ"} as Record<string,string>)[token] ?? token;
}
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
  "ਇਸ ਲਈ ਕਿਉਂਕਿ":["ਖਿੜਕੀਆਂ ਬੰਦ ਕੀਤੀਆਂ","ਬਾਹਰ ਧੂੜ ਉੱਡ","ਉੱਡ ਰਹੀ ਸੀ"],
  "ਜੇਕਰ ਤਾਂ":["ਮਿਹਨਤ ਕਰੇਂਗਾ","ਪਾਸ ਹੋ","ਹੋ ਜਾਵੇਂਗਾ"],
  "ਤਾਂ ਜੋ":["ਸਵੇਰੇ ਜਲਦੀ","ਸਮੇਂ ਸਿਰ","ਪਹੁੰਚ ਸਕੋ"],
 };
 return choices[token] ?? words;
}

export function generateCP007F01(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F01");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F01",subtype:"KARAK_IDENTIFICATION",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਕਿਹੜਾ ਕਾਰਕ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਦਾ ਕਾਰਕ-ਭੇਦ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਲਈ ਸਹੀ ਕਾਰਕ ਚੁਣੋ।`],i),correctAnswer:CP007_KARAK_LABELS[a.kind],distractors:KARAK_LABELS,explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F02(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F02");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F02",subtype:"KARAK_MARKER_IDENTIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਦੇ ਸ਼ਬਦ-ਸਮੂਹ ‘${a.target}’ ਵਿੱਚ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਦਾ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਦੇ ਭਾਗ ‘${a.target}’ ਵਿੱਚੋਂ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਪਛਾਣੋ।`],i),
 stem:`“${a.sentence}”\n‘${a.target}’ ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਦਾ ਚਿੰਨ੍ਹ ਕਿਹੜਾ ਹੈ?`,correctAnswer:a.marker,distractors:MARKERS,explanation:`‘${a.target}’ ਵਿੱਚ ‘${a.marker}’ ਕਾਰਕ-ਚਿੰਨ੍ਹ ਹੈ। ${a.explanationPa}`,authorityIds:[a.id]});}

export function generateCP007F03(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F03");const i=ord(seed,CP007_KARAK_AUTHORITIES.length),a=CP007_KARAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F03",subtype:"KARAK_PHRASE_FROM_CONTEXT",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਵਾਲਾ ਭਾਗ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਨੂੰ ਦਰਸਾਉਂਦਾ ਸ਼ਬਦ-ਸਮੂਹ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ${CP007_KARAK_LABELS[a.kind]} ਦੀ ਮਿਸਾਲ ਪਛਾਣੋ।`],i),correctAnswer:a.target,distractors:a.sentenceDistractors,explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F04(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F04");const i=ord(seed,CP007_ALL_SAMBANDHAK_AUTHORITIES.length),a=CP007_ALL_SAMBANDHAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F04",subtype:"SAMBANDHAK_CLASSIFICATION",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.expression}’ ਕਿਸ ਕਿਸਮ ਦਾ ਸੰਬੰਧਕ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਆਏ ਸੰਬੰਧਕ ‘${a.expression}’ ਦਾ ਭੇਦ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਵਰਤੇ ਸੰਬੰਧਕ ‘${a.expression}’ ਦੀ ਕਿਸਮ ਪਛਾਣੋ।`],i),correctAnswer:CP007_SAMBANDHAK_LABELS[a.kind],distractors:["ਪੂਰਨ ਸੰਬੰਧਕ","ਅਪੂਰਨ ਸੰਬੰਧਕ","ਦੁਬਾਜਰਾ ਸੰਬੰਧਕ","ਯੋਜਕ"],explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F05(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F05");const i=ord(seed,CP007_YOJAK_AUTHORITIES.length),a=CP007_YOJAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F05",subtype:"YOJAK_IDENTIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਯੋਜਕ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਯੋਜਕ ਦਾ ਕੰਮ ਕਿਹੜਾ ਸ਼ਬਦ ਜਾਂ ਸ਼ਬਦ-ਸਮੂਹ ਕਰਦਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਜੋੜਨ ਦਾ ਕੰਮ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਸ਼ਬਦ-ਜੋੜਾ ਪਛਾਣੋ।`],i),
 stem:`“${a.sentence}”\n${displayToken(a.token)!==a.token?"ਵੱਖ-ਵੱਖ ਥਾਵਾਂ ਉੱਤੇ ਆਏ ਜਿਹੜੇ ਸ਼ਬਦ ਮਿਲ ਕੇ ਉਪਵਾਕ ਜੋੜਦੇ ਹਨ, ਉਹ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।":"ਵਾਕ ਵਿੱਚ ਜੋੜਨ ਦਾ ਕੰਮ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਸ਼ਬਦ-ਸਮੂਹ ਚੁਣੋ।"}`,correctAnswer:a.token,distractors:phraseChoices.get(a.id) ?? conjunctionChoices(a.sentence,a.token),explanation:a.explanationPa,authorityIds:[a.id]});}

export function generateCP007F06(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F06");const i=ord(seed,CP007_YOJAK_AUTHORITIES.length),a=CP007_YOJAK_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F06",subtype:"YOJAK_CLASSIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.token}’ ਦੀ ਵਿਆਕਰਨਕ ਪਛਾਣ ਕੀ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.token}’ ਕਿਸ ਵਿਆਕਰਨਕ ਸ਼੍ਰੇਣੀ ਦਾ ਸ਼ਬਦ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.token}’ ਕਿਸ ਵਜੋਂ ਵਰਤਿਆ ਗਿਆ ਹੈ?`],i),
 stem:`“${a.sentence}”\nਵਾਕ ਦੇ ਭਾਗਾਂ ਨੂੰ ਜੋੜਨ ਲਈ ‘${displayToken(a.token)}’ ਕਿਸ ਤਰ੍ਹਾਂ ਵਰਤਿਆ ਗਿਆ ਹੈ?`,correctAnswer:CP007_YOJAK_LABELS[a.kind],distractors:[a.kind==="SAMAN"?"ਅਧੀਨ ਯੋਜਕ":"ਸਮਾਨ ਯੋਜਕ","ਸੰਬੰਧਕ","ਵਿਸਮਿਕ"],explanation:`‘${displayToken(a.token)}’ ਇੱਥੇ ${CP007_YOJAK_LABELS[a.kind]} ਹੈ। ${a.explanationPa}`,authorityIds:[a.id]});}

export function generateCP007F07(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F07");const i=ord(seed,CP007_VISMIK_AUTHORITIES.length),a=CP007_VISMIK_AUTHORITIES[i]!,blank=a.sentence.replace(a.token,"____");return assemble({seed,difficulty,familyId:"F07",subtype:"VISMIK_CONTEXTUAL_CHOICE",identityStem:pickVariant([`“${blank}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਢੁਕਵਾਂ ਵਿਸਮਿਕ ਚੁਣੋ।`,`“${blank}”\nਇਸ ਵਾਕ ਵਿੱਚ ${a.context} ਦਾ ਭਾਵ ਪ੍ਰਗਟ ਕਰਨ ਲਈ ਸਹੀ ਵਿਸਮਿਕ ਚੁਣੋ।`,`“${blank}”\nਖ਼ਾਲੀ ਥਾਂ ਭਾਵ ਅਨੁਸਾਰ ਭਰੋ।`],i),
 stem:`“${blank}”\n${a.context} ਦਾ ਭਾਵ ਪ੍ਰਗਟ ਕਰਨ ਲਈ ਢੁਕਵਾਂ ਵਿਸਮਿਕ ਚੁਣੋ।`,correctAnswer:a.token,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]});}

const KARAK_KINDS=Object.keys(CP007_KARAK_LABELS) as CP007KarakKind[];
const YOJAK_KINDS=Object.keys(CP007_YOJAK_LABELS) as CP007YojakKind[];
// Preserve the original row-major ranks. Append only a few partners per new
// context, spaced across the first source pool. Rotate in a different order
// for Studio so the first pass can visit every conjunction sentence.
function pairedSources(n: number, partners: number) {
 const pairs: [number,number][] = [];
 for (let left=0; left<n; left++)
  for (let y=0; y<23; y++) pairs.push([left,y]);
 for (let y=23; y<CP007_YOJAK_AUTHORITIES.length; y++)
  for (let k=0; k<partners; k++) pairs.push([(y+k*23)%n,y]);
 return pairs;
}
const casePairs = pairedSources(CP007_KARAK_AUTHORITIES.length,4);
// Keep existing F09 ranks stable. SR43 onward are classification prompts only.
const pairedRelationCount = 42;
const relationPairs = pairedSources(pairedRelationCount,2);

export function cp007PairRanks(id: "F08"|"F09", seed: number) {
 const statement = id==="F09";
 const n = statement ? pairedRelationCount : CP007_KARAK_AUTHORITIES.length;
 const partners = statement ? 2 : 4;
 const width = CP007_YOJAK_AUTHORITIES.length;
 const order: number[] = [];
 // 23 is coprime to both 95 and 42. Keep the first 50 together to
 // avoid wrapping the shorter pool early at the conjunction boundary.
 const start = seed % (width-49);
 for(let step=0; step<n; step++){
  const k=(step+seed%partners)%n;
  for(let j=0; j<width; j++){
   const index=(start+j)%width;
   const y=Math.floor(seed/width)%2 ? width-1-index : index;
   if(y<23) order.push(((y+k*23)%n)*23+y);
   else if(step<partners) order.push(n*23+(y-23)*partners+(step+seed)%partners);
  }
 }
 if(!statement) return order.map(p=>p+1);
 return [0,1,2,3].flatMap(cycle=>order.map((p,i)=>1+p*4+(seed+i+cycle)%4));
}

export function generateCP007F08(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Hard"],"F08");const r=ord(seed,casePairs.length),[left,right]=casePairs[r]!,ka=CP007_KARAK_AUTHORITIES[left]!,ya=CP007_YOJAK_AUTHORITIES[right]!,correct=`${CP007_KARAK_LABELS[ka.kind]} — ${CP007_YOJAK_LABELS[ya.kind]}`;const otherK=KARAK_KINDS.filter(x=>x!==ka.kind);
 const wrongK=CP007_KARAK_LABELS[otherK[r%otherK.length]!],wrongYLabel=CP007_YOJAK_LABELS[wrongY(ya.kind)];
 const combos=[`${wrongK} — ${CP007_YOJAK_LABELS[ya.kind]}`,`${CP007_KARAK_LABELS[ka.kind]} — ${wrongYLabel}`,`${wrongK} — ${wrongYLabel}`];
 return assemble({seed,difficulty,familyId:"F08",subtype:"KARAK_YOJAK_DUAL_DIAGNOSIS",
  stem:`ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${ka.sentence}\n2. ${ya.sentence}\nਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${ka.target}’ ਦਾ ਕਾਰਕ ਤੇ ਦੂਜੇ ਵਿੱਚ ‘${ya.token}’ ਦੀ ਯੋਜਕ ਵਜੋਂ ਕਿਸਮ ਚੁਣੋ।`,
  correctAnswer:correct,distractors:combos,explanation:`1. ${ka.explanationPa}\n2. ${ya.explanationPa}`,authorityIds:[ka.id,ya.id]});}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
const SK=Object.keys(CP007_SAMBANDHAK_LABELS) as CP007SambandhakKind[];
function wrongS(k:CP007SambandhakKind){return SK.find(x=>x!==k)!;}
function wrongY(k:CP007YojakKind){return YOJAK_KINDS.find(x=>x!==k)!;}
export function generateCP007F09(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Hard"],"F09");const r=ord(seed,relationPairs.length*4),pattern=r%4,[left,right]=relationPairs[Math.floor(r/4)]!,sa=CP007_ALL_SAMBANDHAK_AUTHORITIES[left]!,ya=CP007_YOJAK_AUTHORITIES[right]!,t1=pattern===0||pattern===1,t2=pattern===0||pattern===2,claim1=`‘${sa.expression}’ ${CP007_SAMBANDHAK_LABELS[t1?sa.kind:wrongS(sa.kind)]} ਹੈ।`,claim2=`‘${ya.token}’ ${CP007_YOJAK_LABELS[t2?ya.kind:wrongY(ya.kind)]} ਹੈ।`,correct=VERDICTS[pattern]!;return assemble({seed,difficulty,familyId:"F09",subtype:"DUAL_STATEMENT_VERIFICATION",stem:`ਵਾਕ 1: ${sa.sentence}\nਕਥਨ 1: ${claim1}\nਵਾਕ 2: ${ya.sentence}\nਕਥਨ 2: ${claim2}\nਵਾਕਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
 correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${sa.explanationPa}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${ya.explanationPa}`,authorityIds:[sa.id,ya.id]});}

export const CP007_FAMILIES=[
 {familyId:"F01",subtype:"KARAK_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F01},
 {familyId:"F02",subtype:"KARAK_MARKER_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F02},
 {familyId:"F03",subtype:"KARAK_PHRASE_FROM_CONTEXT",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_KARAK_AUTHORITIES.length,generate:generateCP007F03},
 {familyId:"F04",subtype:"SAMBANDHAK_CLASSIFICATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_ALL_SAMBANDHAK_AUTHORITIES.length,generate:generateCP007F04},
 {familyId:"F05",subtype:"YOJAK_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP007_YOJAK_AUTHORITIES.length,generate:generateCP007F05},
 {familyId:"F06",subtype:"YOJAK_CLASSIFICATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_YOJAK_AUTHORITIES.length,generate:generateCP007F06},
 {familyId:"F07",subtype:"VISMIK_CONTEXTUAL_CHOICE",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP007_VISMIK_AUTHORITIES.length,generate:generateCP007F07},
 {familyId:"F08",subtype:"KARAK_YOJAK_DUAL_DIAGNOSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:casePairs.length,generate:generateCP007F08},
 {familyId:"F09",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:relationPairs.length*4,generate:generateCP007F09},
] as const;
export function generateCP007Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP007_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP007_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP007 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP007BreadthReport(){const capacities=Object.fromEntries(CP007_FAMILIES.map(f=>[f.familyId,f.semanticCapacity])) as Record<(typeof CP007_FAMILIES)[number]["familyId"],number>;return{totalAtomicAuthorities:CP007_KARAK_AUTHORITIES.length+CP007_ALL_SAMBANDHAK_AUTHORITIES.length+CP007_YOJAK_AUTHORITIES.length+CP007_VISMIK_AUTHORITIES.length,totalSemanticCapacity:CP007_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}
