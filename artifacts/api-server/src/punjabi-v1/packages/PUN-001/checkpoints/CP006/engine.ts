import { related } from "../../../../core/related";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { CP006_ASPECT_AUTHORITIES, CP006_ASPECT_LABELS } from "./CP006-aspects";
import { CP006_COMPOUND_VERBS, CP006_TENSE_LABELS, CP006_TENSE_SHIFTS, CP006_TENSE_TRIPLETS, CP006_TRANSITIVITY_CONVERSIONS, CP006_VERB_AUTHORITIES, CP006_VERB_TYPE_LABELS } from "./CP006-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP006 ${id} does not support ${actual}`);}
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;identityStem?:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP006:${input.familyId}:${input.seed}`);const correct=norm(input.correctAnswer);const ds=uniq(input.distractors).filter(x=>x!==correct);if(ds.length<3)throw new Error(`CP006 ${input.familyId}: fewer than three distractors`);const selected=related(correct, input.stem, rng.shuffle(ds));const options=rng.shuffle([correct,...selected]);// Keep previously saved IDs for edits that only clarify wording or inflection.
 const identityChoices=selected.map(v=>input.authorityIds[0]==="VERB-R097" && v==="ਡਾਕੀਏ" ? "ਡਾਕੀਆ" : v);
 const semanticParts=[input.familyId,input.subtype,input.difficulty,norm(input.identityStem ?? input.stem),correct,identityChoices.sort().join("|"),[...input.authorityIds].sort().join(",")];const fingerprint=`CP006-${semanticHash(semanticParts)}${semanticHash(["SECONDARY",...semanticParts].reverse())}`;return{id:`PUN-001-CP006-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP006",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.1.0-verb-review",fingerprint,lifecycle:"REVIEW_ONLY"}};
}

export function generateCP006F01(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F01");const i=ord(seed,CP006_VERB_AUTHORITIES.length),a=CP006_VERB_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F01",subtype:"VERB_PHRASE_IDENTIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਕਿਹੜੀ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚੋਂ ਕਿਰਿਆ-ਭਾਗ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕੰਮ ਜਾਂ ਹਾਲਤ ਦੱਸਣ ਵਾਲਾ ਕਿਰਿਆ-ਰੂਪ ਚੁਣੋ।`],i),
 stem:`“${a.sentence}”\nਪੂਰਾ ਕਿਰਿਆ-ਭਾਗ ਚੁਣੋ।`,correctAnswer:a.verbPhrase,distractors:a.sentenceDistractors,explanation:a.id==="VERB-R001"
 ? "‘ਉਹ ਕੀ ਕਰਨਗੇ?’ ਦਾ ਉੱਤਰ ‘ਬੋਲਣਗੇ’ ਹੈ। ‘ਉੱਚੀ-ਉੱਚੀ’ ਬੋਲਣ ਦਾ ਢੰਗ ਦੱਸਦਾ ਹੈ।"
 : a.auxiliaryVerb ? `‘${a.mainVerb}’ ਨਾਲ ਸਹਾਇਕ ਕਿਰਿਆ ‘${a.auxiliaryVerb}’ ਵੀ ਜੋੜਨੀ ਹੈ। ਪੂਰਾ ਕਿਰਿਆ-ਭਾਗ ‘${a.verbPhrase}’ ਹੈ।`
 : a.directObject ? `‘${a.directObject}’ ਕਰਮ ਹੈ। ਉਸ ਨਾਲ ਸੰਬੰਧਿਤ ਕੰਮ ‘${a.verbPhrase}’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ।` : tenseNote(a),authorityIds:[a.id]});}

export function generateCP006F02(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F02");const i=ord(seed,CP006_VERB_AUTHORITIES.length),a=CP006_VERB_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F02",subtype:"TRANSITIVITY_CLASSIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.verbPhrase}’ ਕਿਸ ਕਿਸਮ ਦੀ ਕਿਰਿਆ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਦੀ ਕਿਰਿਆ ਦਾ ਭੇਦ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.verbPhrase}’ ਨੂੰ ਸਕਰਮਕ ਜਾਂ ਅਕਰਮਕ ਹੋਣ ਦੇ ਆਧਾਰ ’ਤੇ ਪਛਾਣੋ।`],i),
 stem:`“${a.sentence}”\nਕਰਮ ਦੀ ਲੋੜ ਦੇ ਆਧਾਰ ’ਤੇ ‘${a.verbPhrase}’ ਦਾ ਭੇਦ ਚੁਣੋ।`,correctAnswer:CP006_VERB_TYPE_LABELS[a.verbType],distractors:[a.verbType==="SAKARMAK"?"ਅਕਰਮਕ ਕਿਰਿਆ":"ਸਕਰਮਕ ਕਿਰਿਆ","ਸਹਾਇਕ ਕਿਰਿਆ","ਸੰਯੁਕਤ ਕਿਰਿਆ"],explanation:a.explanationPa,authorityIds:[a.id]});}

function tenseNote(a:(typeof CP006_VERB_AUTHORITIES)[number]) {
 const clue=a.tense==="BHAVIKHAT"?"ਕੰਮ ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਵਿੱਚ ਹੋਵੇਗਾ":a.tense==="BHOOT"?"ਗੱਲ ਬੀਤੇ ਸਮੇਂ ਦੀ ਹੈ":"ਗੱਲ ਵਰਤਮਾਨ ਸਮੇਂ ਦੀ ਹੈ";
 return `‘${a.verbPhrase}’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ${clue}। ਇਸ ਲਈ ਵਾਕ ${CP006_TENSE_LABELS[a.tense]} ਵਿੱਚ ਹੈ।`;
}
export function generateCP006F03(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Easy"],"F03");const i=ord(seed,CP006_VERB_AUTHORITIES.length),a=CP006_VERB_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F03",subtype:"TENSE_IDENTIFICATION",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਦਾ ਕਾਲ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.verbPhrase}’ ਕਿਹੜਾ ਕਾਲ ਦਰਸਾਉਂਦਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਦਾ ਕਾਲ ਦੱਸੋ।`],i),correctAnswer:CP006_TENSE_LABELS[a.tense],distractors:["ਵਰਤਮਾਨ ਕਾਲ","ਭੂਤਕਾਲ","ਭਵਿੱਖਤ ਕਾਲ","ਕਾਲ ਸਪਸ਼ਟ ਨਹੀਂ"],explanation:tenseNote(a),authorityIds:[a.id]});}

const AUX=CP006_VERB_AUTHORITIES.filter(x=>x.auxiliaryVerb);
export function generateCP006F04(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F04");const i=ord(seed,AUX.length),a=AUX[i]!;return assemble({seed,difficulty,familyId:"F04",subtype:"AUXILIARY_IDENTIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਸਹਾਇਕ ਕਿਰਿਆ ਕਿਹੜੀ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਦੇ ਕਿਰਿਆ-ਰੂਪ ‘${a.verbPhrase}’ ਵਿੱਚ ਸਹਾਇਕ ਕਿਰਿਆ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਮੁੱਖ ਕਿਰਿਆ ਨਾਲ ਆਇਆ ਸਹਾਇਕ ਰੂਪ ਚੁਣੋ।`],i),
 stem:`“${a.sentence}”\n‘${a.verbPhrase}’ ਵਿੱਚ ਕਾਲ ਦੱਸਣ ਵਾਲੀ ਸਹਾਇਕ ਕਿਰਿਆ ਚੁਣੋ।`,correctAnswer:a.auxiliaryVerb!,distractors:[a.mainVerb,...a.sentenceDistractors],explanation:`‘${a.verbPhrase}’ ਦੇ ਅੰਤ ਵਿੱਚ ‘${a.auxiliaryVerb}’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਗੱਲ ${a.tense==="BHOOT"?"ਬੀਤੇ":"ਮੌਜੂਦਾ"} ਸਮੇਂ ਦੀ ਹੈ। ‘${a.mainVerb}’ ਤੋਂ ਕੰਮ ਜਾਂ ਹਾਲਤ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।`,authorityIds:[a.id]});}

const OBJECTS=CP006_VERB_AUTHORITIES.filter(x=>x.directObject&&x.objectDistractors);
export function generateCP006F05(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F05");const i=ord(seed,OBJECTS.length),a=OBJECTS[i]!;return assemble({seed,difficulty,familyId:"F05",subtype:"DIRECT_OBJECT_IDENTIFICATION",identityStem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਦਾ ਕਰਮ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ‘${a.verbPhrase}’ ਦਾ ਕਰਮ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਦਾ ਅਸਰ ਕਿਸ ਸ਼ਬਦ ਉੱਤੇ ਪੈਂਦਾ ਹੈ?`],i),
 stem:`“${a.sentence}”\n‘${a.verbPhrase}’ ਦੇ ਕਰਮ ਦਾ ਮੁੱਖ ਨਾਂਵ ਚੁਣੋ।`,correctAnswer:a.directObject!,distractors:a.objectDistractors!,explanation:`‘${a.verbPhrase}’ ਨਾਲ ‘ਕੀ?’ ਜਾਂ ‘ਕਿਸ ਨੂੰ?’ ਪੁੱਛਣ ਉੱਤੇ ਜਵਾਬ ਵਿੱਚ ਮੁੱਖ ਨਾਂਵ ‘${a.directObject}’ ਆਉਂਦਾ ਹੈ। ਇਹ ਉਸ ਜੀਅ ਜਾਂ ਚੀਜ਼ ਦਾ ਨਾਂ ਹੈ ਜਿਸ ਉੱਤੇ ਕੰਮ ਦਾ ਅਸਰ ਪੈਂਦਾ ਹੈ।`,authorityIds:[a.id]});}

type K="present"|"past"|"future";const N:Record<K,string>={present:"ਵਰਤਮਾਨ ਕਾਲ",past:"ਭੂਤਕਾਲ",future:"ਭਵਿੱਖਤ ਕਾਲ"};const DIR:readonly [K,K][]=[["present","past"],["present","future"],["past","present"],["past","future"],["future","present"],["future","past"]];
function shiftPrompt(sentence:string,target:string,ongoing=false) {
 const clue=ongoing?"ਕੰਮ ਜਾਰੀ ਹੋਣ ਦਾ ਭਾਵ ਰੱਖਦਿਆਂ ":target==="ਭਵਿੱਖਤ ਕਾਲ"?"ਸਧਾਰਨ ":"ਆਦਤ ਜਾਂ ਨਿਯਮਿਤ ਕੰਮ ਦੱਸਣ ਲਈ ";
 return `“${sentence}”\n${clue}${target} ਵਾਲਾ ਰੂਪ ਚੁਣੋ।`;
}
export function generateCP006F06(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F06");const r=ord(seed,CP006_TENSE_TRIPLETS.length*DIR.length),t=CP006_TENSE_TRIPLETS[Math.floor(r/DIR.length)]!,[from,to]=DIR[r%DIR.length]!;return assemble({seed,difficulty,familyId:"F06",subtype:"TENSE_TRANSFORMATION",identityStem:pickVariant([`“${t[from]}”\nਇਸ ਵਾਕ ਨੂੰ ${N[to]} ਵਿੱਚ ਬਦਲੋ।`,`“${t[from]}”\nਅਰਥ ਕਾਇਮ ਰੱਖਦਿਆਂ ਇਸ ਵਾਕ ਦਾ ${N[to]} ਵਾਲਾ ਰੂਪ ਚੁਣੋ।`,`“${t[from]}”\n${N[from]} ਦੇ ਇਸ ਵਾਕ ਦਾ ${N[to]} ਰੂਪ ਕਿਹੜਾ ਹੈ?`],r),
 stem:shiftPrompt(t[from],N[to]),correctAnswer:t[to],distractors:[t.present,t.past,t.future,t.pastNearMiss,t.futureNearMiss],explanation:`ਮੂਲ ਵਾਕ (${N[from]}) — ${t[from]}\n${N[to]} — ${t[to]}\n`+(to==="present"
 ? `ਇੱਥੇ ਆਦਤ ਦੀ ਗੱਲ ਹੈ। ਇਸ ਵੇਲੇ ਚੱਲ ਰਹੇ ਕੰਮ ਲਈ ਵਾਕ ਇਉਂ ਹੋਵੇਗਾ।\n${t.pastNearMiss}`
 : (to==="future"?"ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਕੰਮ ਅਜੇ ਹੋਣਾ ਹੈ।":"ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਬੀਤੇ ਸਮੇਂ ਦੀ ਗੱਲ ਕੀਤੀ ਗਈ ਹੈ।")),authorityIds:[t.id]});}

const TT=["ਸਕਰਮਕ ਕਿਰਿਆ — ਵਰਤਮਾਨ ਕਾਲ","ਸਕਰਮਕ ਕਿਰਿਆ — ਭੂਤਕਾਲ","ਸਕਰਮਕ ਕਿਰਿਆ — ਭਵਿੱਖਤ ਕਾਲ","ਅਕਰਮਕ ਕਿਰਿਆ — ਵਰਤਮਾਨ ਕਾਲ","ਅਕਰਮਕ ਕਿਰਿਆ — ਭੂਤਕਾਲ","ਅਕਰਮਕ ਕਿਰਿਆ — ਭਵਿੱਖਤ ਕਾਲ"] as const;
export function generateCP006F07(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Hard"],"F07");const i=ord(seed,CP006_VERB_AUTHORITIES.length),a=CP006_VERB_AUTHORITIES[i]!,correct=`${CP006_VERB_TYPE_LABELS[a.verbType]} — ${CP006_TENSE_LABELS[a.tense]}`;return assemble({seed,difficulty,familyId:"F07",subtype:"TYPE_TENSE_DUAL_DIAGNOSIS",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਦੀ ਕਿਰਿਆ ਦਾ ਭੇਦ ਅਤੇ ਕਾਲ ਦੋਵੇਂ ਸਹੀ ਦੱਸਣ ਵਾਲਾ ਵਿਕਲਪ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.verbPhrase}’ ਲਈ ਕਿਰਿਆ-ਭੇਦ ਅਤੇ ਕਾਲ ਦਾ ਸਹੀ ਜੋੜਾ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਦੀ ਕਿਰਿਆ ਨੂੰ ਭੇਦ ਅਤੇ ਕਾਲ ਦੋਵਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਪਛਾਣੋ।`],i),correctAnswer:correct,distractors:TT,explanation:`${a.explanationPa} ${tenseNote(a)}`,authorityIds:[a.id]});}

function trueClaim(t:(typeof CP006_TENSE_TRIPLETS)[number],s:K,to:K){return `“${t[s]}” — ${N[to]} ਦਾ ਰੂਪ: “${t[to]}”`;}
function falseClaim(t:(typeof CP006_TENSE_TRIPLETS)[number],s:K,to:K){const wrong=(['present','past','future'] as K[]).find(x=>x!==to&&x!==s)!;return `“${t[s]}” — ${N[to]} ਦਾ ਰੂਪ: “${t[wrong]}”`;}
// Retain the original 132 ordered pairs in their persisted order. For each
// additional context use two partners, one with matching and one with different
// agreement. Avoid multiplying every new sentence by the entire catalogue.
const legacyWidth = 12;
const statementPairs: [number, number][] = [];
for (let slot=0; slot<legacyWidth-1; slot++) {
 for (let a=0; a<legacyWidth; a++) statementPairs.push([a, slot>=a ? slot+1 : slot]);
}
const extraWidth = CP006_TENSE_TRIPLETS.length - legacyWidth;
for (const offset of [5,16]) {
 for (let i=0; i<extraWidth; i++) {
  statementPairs.push([legacyWidth+i, legacyWidth+(i+offset)%extraWidth]);
 }
}

export function generateCP006F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const r=ord(seed,statementPairs.length*4), mode=r%4, p=Math.floor(r/4);
 const [ai,bi]=statementPairs[p]!;
 const a=CP006_TENSE_TRIPLETS[ai]!, b=CP006_TENSE_TRIPLETS[bi]!;
 const s1=mode===0||mode===1?trueClaim(a,"present","past"):falseClaim(a,"present","past"),s2=mode===0||mode===2?trueClaim(b,"past","future"):falseClaim(b,"past","future"),correct=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"][mode]!;return assemble({seed,difficulty,familyId:"F08",subtype:"TENSE_SHIFT_STATEMENT_ANALYSIS",stem:pickVariant([`ਕਥਨ 1: ${s1}\nਕਥਨ 2: ${s2}\nਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${s1}\nਕਥਨ 2: ${s2}\nਦੋਵਾਂ ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`],p),correctAnswer:correct,distractors:["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"],explanation:`ਪਹਿਲਾ ਕਥਨ ${mode===0||mode===1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ਭੂਤਕਾਲ ਵਿੱਚ ‘${a.past}’ ਬਣਦਾ ਹੈ। ਦੂਜਾ ਕਥਨ ${mode===0||mode===2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ਭਵਿੱਖਤ ਕਾਲ ਵਿੱਚ ‘${b.future}’ ਬਣਦਾ ਹੈ।`,authorityIds:[a.id,b.id]});}

export function generateCP006F09(seed:number,difficulty:PunjabiDifficulty){requireDiff(difficulty,["Medium"],"F09");const i=ord(seed,CP006_ASPECT_AUTHORITIES.length),a=CP006_ASPECT_AUTHORITIES[i]!;return assemble({seed,difficulty,familyId:"F09",subtype:"ASPECT_IDENTIFICATION",stem:pickVariant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਦਾ ਪੱਖ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.verbPhrase}’ ਕਿਹੜਾ ਕਿਰਿਆ-ਪੱਖ ਦਰਸਾਉਂਦਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ ਦੀ ਅਵਸਥਾ ਅਨੁਸਾਰ ਸਹੀ ਪੱਖ ਚੁਣੋ।`],i),correctAnswer:a.aspectPa,distractors:CP006_ASPECT_LABELS,explanation:a.explanationPa,authorityIds:[a.id]});}


function sentencePieces(sentence:string,forbidden:readonly string[]){
 const clean=sentence.replace(/[।,.!?;:“”‘’"'()]/g," ").split(/\s+/).map(norm).filter(Boolean);
 const forbiddenTokens=new Set(forbidden.flatMap(x=>x.replace(/[।,.!?;:“”‘’"'()]/g," ").split(/\s+/).map(norm).filter(Boolean)));
 const out:string[]=[];const add=(v:string)=>{v=norm(v);if(v&&!forbidden.includes(v)&&!out.includes(v))out.push(v);};
 for(const token of clean)if(!forbiddenTokens.has(token))add(token);
 for(let n=2;n<=3;n++)for(let i=0;i<=clean.length-n;i++){const chunk=clean.slice(i,i+n);if(chunk.some(t=>forbiddenTokens.has(t)))continue;add(chunk.join(" "));}
 return out;
}

export function generateCP006F10(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F10");const i=ord(seed,CP006_TENSE_SHIFTS.length),a=CP006_TENSE_SHIFTS[i]!;
 return assemble({seed,difficulty,familyId:"F10",subtype:"AUDITED_TENSE_SHIFT",identityStem:pickVariant([
  `“${a.baseSentence}”\nਇਸ ਵਾਕ ਦਾ ${a.targetTense} ਰੂਪ ਚੁਣੋ।`,
  `“${a.baseSentence}”\nਮੂਲ ਅਰਥ ਕਾਇਮ ਰੱਖਦੇ ਹੋਏ ਇਸ ਵਾਕ ਨੂੰ ${a.targetTense} ਵਿੱਚ ਬਦਲੋ।`,
  `“${a.baseSentence}”\nਇਸ ਵਾਕ ਦਾ ${a.targetTense} ਵਿੱਚ ਸਹੀ ਬਦਲਿਆ ਰੂਪ ਕਿਹੜਾ ਹੈ?`
 ],i),
 stem:shiftPrompt(a.baseSentence,a.targetTense,["SHIFT-R042","SHIFT-R043","SHIFT-R050"].includes(a.id)),correctAnswer:a.convertedSentence,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]});
}

const TRANSITIVITY_RELATIONS=[
 "ਪਹਿਲੀ ਅਕਰਮਕ ਕਿਰਿਆ ਹੈ ਅਤੇ ਦੂਜੀ ਉਸ ਦਾ ਸਕਰਮਕ ਰੂਪ ਹੈ",
 "ਪਹਿਲੀ ਸਕਰਮਕ ਕਿਰਿਆ ਹੈ ਅਤੇ ਦੂਜੀ ਉਸ ਦਾ ਅਕਰਮਕ ਰੂਪ ਹੈ",
 "ਦੋਵੇਂ ਅਕਰਮਕ ਕਿਰਿਆਵਾਂ ਹਨ",
 "ਦੋਵੇਂ ਸਕਰਮਕ ਕਿਰਿਆਵਾਂ ਹਨ",
] as const;
const changes=[
 [4,"ਕੱਚ ਦੀ ਪਲੇਟ ਟੁੱਟ ਗਈ।","ਗੇਂਦ ਨੇ ਕੱਚ ਦੀ ਪਲੇਟ ___।","ਤੋੜ ਦਿੱਤੀ","ਟੁੱਟ ਗਈ","ਪਲੇਟ"],
 [10,"ਰੁਮਾਲ ਸੁੱਕ ਗਿਆ।","ਮੈਂ ਰੁਮਾਲ ਧੁੱਪ ਵਿੱਚ ___।","ਸੁਕਾਇਆ","ਸੁੱਕਿਆ","ਰੁਮਾਲ"],
 [14,"ਟਾਹਣੀ ਹਿੱਲੀ।","ਬਾਂਦਰ ਨੇ ਟਾਹਣੀ ___।","ਹਿਲਾਈ","ਹਿੱਲੀ","ਟਾਹਣੀ"],
 [16,"ਪਾਣੀ ਵਿੱਚ ਖੰਡ ਘੁਲ ਗਈ।","ਰਾਣੀ ਨੇ ਪਾਣੀ ਵਿੱਚ ਖੰਡ ___।","ਘੋਲੀ","ਘੁਲੀ","ਖੰਡ"],
 [20,"ਖਿੜਕੀ ਖੁੱਲ੍ਹ ਗਈ।","ਚੌਕੀਦਾਰ ਨੇ ਖਿੜਕੀ ___।","ਖੋਲ੍ਹੀ","ਖੁੱਲ੍ਹੀ","ਖਿੜਕੀ"],
 [22,"ਬੱਸ ਰੁਕੀ।","ਡਰਾਈਵਰ ਨੇ ਬੱਸ ___।","ਰੋਕੀ","ਰੁਕੀ","ਬੱਸ"],
 [25,"ਮੋਮ ਪਿਘਲ ਗਈ।","ਕਾਰੀਗਰ ਨੇ ਮੋਮ ___।","ਪਿਘਲਾਈ","ਪਿਘਲੀ","ਮੋਮ"],
 [27,"ਚਾਦਰ ਫੈਲ ਗਈ।","ਬੱਚੀ ਨੇ ਚਾਦਰ ___।","ਫੈਲਾਈ","ਫੈਲੀ","ਚਾਦਰ"],
 [34,"ਬੱਚਾ ਜਾਗ ਪਿਆ।","ਦਾਦੀ ਨੇ ਬੱਚੇ ਨੂੰ ___।","ਜਗਾਇਆ","ਜਾਗਿਆ","ਬੱਚੇ ਨੂੰ"],
 [35,"ਪਹੀਆ ਘੁੰਮਿਆ।","ਮੁੰਡੇ ਨੇ ਪਹੀਆ ___।","ਘੁਮਾਇਆ","ਘੁੰਮਿਆ","ਪਹੀਆ"],
 [37,"ਬੱਸ ਦਾ ਕਿਰਾਇਆ ਵਧਿਆ।","ਕੰਪਨੀ ਨੇ ਬੱਸ ਦਾ ਕਿਰਾਇਆ ___।","ਵਧਾਇਆ","ਵਧਿਆ","ਕਿਰਾਇਆ"],
 [38,"ਟਿਕਟ ਦਾ ਮੁੱਲ ਘਟਿਆ।","ਪ੍ਰਬੰਧਕਾਂ ਨੇ ਟਿਕਟ ਦਾ ਮੁੱਲ ___।","ਘਟਾਇਆ","ਘਟਿਆ","ਮੁੱਲ"],
 [2,"ਤਾਰ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਜੁੜ ਗਏ।","ਮਿਸਤਰੀ ਨੇ ਤਾਰ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ___।","ਜੋੜੇ","ਜੁੜੇ","ਸਿਰੇ"],
] as const;
export function generateCP006F11(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F11");const base=CP006_TRANSITIVITY_CONVERSIONS.length;
 const i=ord(seed,base+changes.length);
 if(i>=base){
  const [index,example,gap,answer,trap,object]=changes[i-base]!;
  const ref=CP006_TRANSITIVITY_CONVERSIONS[index]!;
  return assemble({seed,difficulty,familyId:"F11",subtype:"TRANSITIVITY_CONVERSION_RELATION",
   stem:`“${example}”\n“${gap}”\nਪਹਿਲੇ ਵਾਕ ਦੀ ਕਿਰਿਆ ਦਾ ਸਕਰਮਕ ਰੂਪ ਵਰਤ ਕੇ ਦੂਜਾ ਵਾਕ ਪੂਰਾ ਕਰੋ।`,
   correctAnswer:answer,distractors:[trap,ref.intransitive,ref.transitive],
   explanation:`ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${ref.intransitive}’ ਅਕਰਮਕ ਹੈ। ਦੂਜੇ ਵਿੱਚ ‘${object}’ ਕਰਮ ਹੈ, ਇਸ ਲਈ ‘${ref.transitive}’ ਦਾ ਰੂਪ ‘${answer}’ ਵਰਤਾਂਗੇ।`,
   authorityIds:[ref.id]});
 }
 const a=CP006_TRANSITIVITY_CONVERSIONS[i]!;
 const reverse=(i*17)%CP006_TRANSITIVITY_CONVERSIONS.length<19;
 const [first,second]=reverse?[a.transitive,a.intransitive]:[a.intransitive,a.transitive];
 return assemble({seed,difficulty,familyId:"F11",subtype:"TRANSITIVITY_CONVERSION_RELATION",
  stem:pickVariant([`‘${first}’ ਅਤੇ ‘${second}’ ਦੇ ਕਿਰਿਆ-ਭੇਦ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
   `ਕਿਹੜਾ ਵਿਕਲਪ ‘${first}’ ਤੇ ‘${second}’ ਦਾ ਆਪਸੀ ਸੰਬੰਧ ਸਹੀ ਦੱਸਦਾ ਹੈ?`],i),
  correctAnswer:TRANSITIVITY_RELATIONS[reverse?1:0],distractors:TRANSITIVITY_RELATIONS,
  explanation:[first,second].map(word=>word===a.intransitive
   ? `‘${word}’ ਦਾ ਅਰਥ ਕਰਮ ਤੋਂ ਬਿਨਾਂ ਪੂਰਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਅਕਰਮਕ ਹੈ।`
   : `‘${word}’ ਵਿੱਚ ਕੰਮ ਦਾ ਅਸਰ ਕਿਸੇ ਜੀਅ ਜਾਂ ਚੀਜ਼ ਉੱਤੇ ਪੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਕਰਮਕ ਹੈ।`).join(" "),authorityIds:[a.id]});
}

export function generateCP006F12(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F12");const i=ord(seed,CP006_COMPOUND_VERBS.length),a=CP006_COMPOUND_VERBS[i]!;
 const ds=uniq([a.mainVerb,...sentencePieces(a.sentence,[a.compoundVerb,a.sanchalakVerb])]).filter(x=>x!==a.sanchalakVerb).slice(0,3);
 return assemble({seed,difficulty,familyId:"F12",subtype:"COMPOUND_VERB_OPERATOR",stem:pickVariant([
  `“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.compoundVerb}’ ਦੀ ਸੰਚਾਲਕ ਕਿਰਿਆ ਕਿਹੜੀ ਹੈ?`,
  `“${a.sentence}”\nਇਸ ਵਾਕ ਦੀ ਸੰਯੁਕਤ ਕਿਰਿਆ ‘${a.compoundVerb}’ ਵਿੱਚ ਮੁੱਖ ਕਿਰਿਆ ਨਾਲ ਜੁੜਿਆ ਸੰਚਾਲਕ ਰੂਪ ਚੁਣੋ।`,
  `“${a.sentence}”\nਇਸ ਵਾਕ ਦੀ ਸੰਯੁਕਤ ਕਿਰਿਆ ‘${a.compoundVerb}’ ਵਿੱਚ ਸੰਚਾਲਕ ਕਿਰਿਆ ਪਛਾਣੋ।`
 ],i),correctAnswer:a.sanchalakVerb,distractors:ds,
 explanation:a.explanationPa.length<38
  ? `‘${a.sentence.split(a.compoundVerb)[0]!.trim().split(" ").slice(-2).join(" ")} ${a.compoundVerb}’ ਵਿੱਚ ‘${a.mainVerb}’ ਮੁੱਖ ਕਿਰਿਆ ਹੈ। ਇਸ ਨਾਲ ਜੁੜੀ ‘${a.sanchalakVerb}’ ਸੰਚਾਲਕ ਕਿਰਿਆ ਹੈ।`
  :a.explanationPa,authorityIds:[a.id]});
}

export const CP006_FAMILIES:readonly PunjabiQuestionFamilyDefinition[]=[
 {familyId:"F01",subtype:"VERB_PHRASE_IDENTIFICATION",name:"Verb identification",targetDifficulties:["Easy"],generate:generateCP006F01},
 {familyId:"F02",subtype:"TRANSITIVITY_CLASSIFICATION",name:"Transitivity",targetDifficulties:["Easy"],generate:generateCP006F02},
 {familyId:"F03",subtype:"TENSE_IDENTIFICATION",name:"Tense identification",targetDifficulties:["Easy"],generate:generateCP006F03},
 {familyId:"F04",subtype:"AUXILIARY_IDENTIFICATION",name:"Auxiliary identification",targetDifficulties:["Medium"],generate:generateCP006F04},
 {familyId:"F05",subtype:"DIRECT_OBJECT_IDENTIFICATION",name:"Object identification",targetDifficulties:["Medium"],generate:generateCP006F05},
 {familyId:"F06",subtype:"TENSE_TRANSFORMATION",name:"Tense transformation",targetDifficulties:["Medium"],generate:generateCP006F06},
 {familyId:"F07",subtype:"TYPE_TENSE_DUAL_DIAGNOSIS",name:"Type and tense diagnosis",targetDifficulties:["Hard"],generate:generateCP006F07},
 {familyId:"F08",subtype:"TENSE_SHIFT_STATEMENT_ANALYSIS",name:"Tense statement analysis",targetDifficulties:["Hard"],generate:generateCP006F08},
 {familyId:"F09",subtype:"ASPECT_IDENTIFICATION",name:"Aspect identification",targetDifficulties:["Medium"],generate:generateCP006F09},
 {familyId:"F10",subtype:"AUDITED_TENSE_SHIFT",name:"Audited tense shift",targetDifficulties:["Medium"],generate:generateCP006F10},
 {familyId:"F11",subtype:"TRANSITIVITY_CONVERSION_RELATION",name:"Transitivity conversion",targetDifficulties:["Medium"],generate:generateCP006F11},
 {familyId:"F12",subtype:"COMPOUND_VERB_OPERATOR",name:"Compound verb operator",targetDifficulties:["Medium"],generate:generateCP006F12},
];
export function getCP006BreadthReport(){
 const capacities={
  F01:CP006_VERB_AUTHORITIES.length,
  F02:CP006_VERB_AUTHORITIES.length,
  F03:CP006_VERB_AUTHORITIES.length,
  F04:AUX.length,
  F05:OBJECTS.length,
  F06:CP006_TENSE_TRIPLETS.length*DIR.length,
  F07:CP006_VERB_AUTHORITIES.length,
  F08:statementPairs.length*4,
  F09:CP006_ASPECT_AUTHORITIES.length,
  F10:CP006_TENSE_SHIFTS.length,
  F11:CP006_TRANSITIVITY_CONVERSIONS.length+changes.length,
  F12:CP006_COMPOUND_VERBS.length,
 };
 return{
  verbAuthorityCount:CP006_VERB_AUTHORITIES.length,
  auxiliaryAuthorityCount:AUX.length,
  objectAuthorityCount:OBJECTS.length,
  tenseTripletCount:CP006_TENSE_TRIPLETS.length,
  tenseShiftCount:CP006_TENSE_SHIFTS.length,
  transitivityConversionCount:CP006_TRANSITIVITY_CONVERSIONS.length,
  compoundVerbCount:CP006_COMPOUND_VERBS.length,
  aspectAuthorityCount:CP006_ASPECT_AUTHORITIES.length,
  totalAtomicAuthorities:CP006_VERB_AUTHORITIES.length+CP006_TENSE_TRIPLETS.length+CP006_TENSE_SHIFTS.length+CP006_TRANSITIVITY_CONVERSIONS.length+CP006_COMPOUND_VERBS.length+CP006_ASPECT_AUTHORITIES.length,
  familyCount:CP006_FAMILIES.length,
  capacities,
  totalSemanticCapacity:Object.values(capacities).reduce((a,b)=>a+b,0),
 };
}
