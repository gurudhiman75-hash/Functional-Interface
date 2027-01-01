import { related } from "../../../../core/related";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import {
  CP013_CLASSIFICATION_ITEMS,
  CP013_TRANSFORMATION_ITEMS,
  CP013_CORRECTION_ITEMS,
  type SentenceClassificationItem,
  type SentenceTransformationItem,
  type SentenceCorrectionItem,
} from "./CP013-authorities";

const STRUCTURES=["ਸਧਾਰਨ ਵਾਕ","ਸੰਯੁਕਤ ਵਾਕ","ਮਿਸ਼ਰਤ ਵਾਕ"] as const;
const FUNCTIONS=["ਹਾਂ-ਵਾਚਕ ਵਾਕ","ਨਾਂਹ-ਵਾਚਕ ਵਾਕ","ਪ੍ਰਸ਼ਨ-ਵਾਚਕ ਵਾਕ","ਹੁਕਮੀ ਵਾਕ","ਵਿਸਮਈ ਵਾਕ"] as const;

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP013 ${id} does not support ${actual}`);}

function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[];pairKey?:string}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP013:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP013 ${input.familyId}: fewer than three distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 // A short content hash can collide across the expanded pair products.
 // Include both record IDs and the truth pattern on new pairs only.
 const suffix=input.pairKey ? "-"+input.pairKey : "";
 const fingerprint=`CP013-${semanticHash([input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")])}${suffix}`;
 return {
  id:`PUN-001-CP013-${input.familyId}-${fingerprint}`,
  stem:norm(input.stem),
  options,
  correctIndex:options.indexOf(correct),
  explanation:norm(input.explanation),
  difficulty:input.difficulty,
  metadata:{
   engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP013",familyId:input.familyId,subtype:input.subtype,
   difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,
   generatorRevision:"1.2.0-sentence-audit",fingerprint,lifecycle:"REVIEW_ONLY"
  }
 };
}

function cls(seed:number){return CP013_CLASSIFICATION_ITEMS[ord(seed,CP013_CLASSIFICATION_ITEMS.length)]!;}
function trf(seed:number){return CP013_TRANSFORMATION_ITEMS[ord(seed,CP013_TRANSFORMATION_ITEMS.length)]!;}
function cor(seed:number){return CP013_CORRECTION_ITEMS[ord(seed,CP013_CORRECTION_ITEMS.length)]!;}

// Keep the first audited bank stable for saved review seeds. New rows are append-only.
const initial = { classes: 89, transformations: 63, corrections: 71 } as const;
function transformationPeers(item:SentenceTransformationItem,count:number,seed:number){
 // Do not offer a second formulation of the same idea in reverse lookup.
 const related=[[3,12,53],[19,46],[29,51],[31,54],[43,61],[15,38],[26,70],[33,55],[5,34,59],[32,72],[21,50],[22,48]];
 const cluster=related.find(group=>group.includes(Number(item.id.slice(4))));
 const bank=seed<=initial.transformations ? CP013_TRANSFORMATION_ITEMS.slice(0,initial.transformations) : CP013_TRANSFORMATION_ITEMS;
 const eligible=bank.filter(x=>!cluster?.includes(Number(x.id.slice(4))));
 const same=eligible.filter(x=>x.id!==item.id&&x.originalCategory===item.originalCategory&&x.targetCategory===item.targetCategory);
 const rest=eligible.filter(x=>x.id!==item.id&&!same.some(y=>y.id===x.id));
 const pool=[...createRng(`CP013:TRF-SAME:${seed}`).shuffle(same),...createRng(`CP013:TRF-REST:${seed}`).shuffle(rest)];
 const out:SentenceTransformationItem[]=[];
 const seenOriginal=new Set([norm(item.originalSentence)]);
 const seenCorrect=new Set([norm(item.correctSentence)]);
 for(const p of pool){
  if(seenOriginal.has(norm(p.originalSentence))||seenCorrect.has(norm(p.correctSentence)))continue;
  seenOriginal.add(norm(p.originalSentence));seenCorrect.add(norm(p.correctSentence));out.push(p);
  if(out.length===count)break;
 }
 if(out.length<count)throw new Error(`CP013 ${item.id}: insufficient transformation peers`);
 return out;
}

function correctionPrompt(a:SentenceCorrectionItem){
 return a.errorType==="ਇੱਕੋ ਭਾਵ ਦਾ ਦੁਹਰਾਅ"?"ਹੇਠਲੇ ਵਾਕ ਵਿੱਚ ਇੱਕੋ ਭਾਵ ਦੋ ਵਾਰ ਆਇਆ ਹੈ।\n":"ਹੇਠਲਾ ਵਾਕ ਪੜ੍ਹੋ।\n";
}
function errorTypes(item:SentenceCorrectionItem){
 // A specific agreement fault can also fit a broader label.
 const related=[
  ["ਕਿਰਿਆ ਦਾ ਕਰਤਾ ਨਾਲ ਮੇਲ","ਸਹਾਇਕ ਕਿਰਿਆ ਦੀ ਚੋਣ","ਸਤਿਕਾਰ ਲਈ ਬਹੁਵਚਨ ਦੀ ਵਰਤੋਂ","ਭਵਿੱਖ ਦੀ ਕਿਰਿਆ ਦਾ ਪੁਰਖ","ਚਾਹੀਦਾ ਦਾ ਲਿੰਗ ਤੇ ਵਚਨ","ਕਿਰਿਆ ਦਾ ਕਰਮ ਨਾਲ ਮੇਲ","ਨੇ ਤੇ ਨੂੰ ਨਾਲ ਕਿਰਿਆ ਦਾ ਰੂਪ","ਕਰਤਾ ਦਾ ਕਾਰਕੀ ਰੂਪ"],
  ["ਵਿਸ਼ੇਸ਼ਣ ਦਾ ਨਾਂਵ ਨਾਲ ਮੇਲ","ਸੰਬੰਧਕ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਬਦ ਦਾ ਰੂਪ","ਦਾ, ਦੀ, ਦੇ ਜਾਂ ਦੀਆਂ ਦੀ ਚੋਣ","‘ਆਪਣਾ’ ਦੇ ਰੂਪ ਦੀ ਚੋਣ","ਪੜਨਾਂਵ ਦਾ ਕਰਮ ਰੂਪ","ਕਰਤਾ ਦਾ ਕਾਰਕੀ ਰੂਪ","ਨੇ ਤੇ ਨੂੰ ਨਾਲ ਕਿਰਿਆ ਦਾ ਰੂਪ"],
 ];
 return uniq([...CP013_CORRECTION_ITEMS.map(x=>x.errorType),"ਵਿਰਾਮ ਚਿੰਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ","ਸ਼ਬਦਾਂ ਦੀ ਤਰਤੀਬ"]).filter(label=>label!==item.errorType&&
  !related.some(group=>group.includes(item.errorType)&&group.includes(label)));
}

interface CP013BlankSurface{
 readonly authorityId:string;
 readonly template:string;
 readonly correct:string;
 readonly distractors:readonly string[];
 readonly explanation:string;
}
function buildBlankSurface(item:SentenceCorrectionItem):CP013BlankSurface|null{
 // Only the three aligned alternatives belong in the cloze. A full-sentence
 // distractor may include an extra word. Keep final punctuation in the stem.
 const variants=[item.correctSentence,item.incorrectSentence,...item.distractors.slice(0,2)]
  .map(v=>norm(v).replace(/([।?!])$/u," $1").split(/\s+/));
 const length=variants[0]!.length;
 if(!variants.every(v=>v.length===length))return null;
 const changed:number[]=[];
 for(let i=0;i<length;i++)if(!variants.every(v=>v[i]===variants[0]![i]))changed.push(i);
 if(changed.length<1||changed.length>3)return null;
 for(let i=1;i<changed.length;i++)if(changed[i]!==changed[i-1]!+1)return null;
 const start=changed[0]!,end=changed[changed.length-1]!+1;
 const fills=variants.map(v=>v.slice(start,end).join(" ").trim());
 const correct=fills[0]!,distractors=uniq(fills.slice(1)).filter(v=>v!==correct);
 if(!correct||distractors.length<3||!item.explanationPa.includes(correct))return null;
 const base=variants[0]!;
 const template=[...base.slice(0,start),"____",...base.slice(end)].join(" ").replace(/\s+([।?!,:;])/gu,"$1");
 return {authorityId:item.id,template,correct,distractors,explanation:item.explanationPa};
}
export const CP013_BLANK_SURFACES=CP013_CORRECTION_ITEMS.map(buildBlankSurface).filter((x):x is CP013BlankSurface=>Boolean(x));

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
function wrongClassLabel(item:SentenceClassificationItem,seed:number){
 const correct=classLabel(item),candidates:string[]=[];
 for(const structure of STRUCTURES)for(const fn of FUNCTIONS){const v=`${structure} — ${fn}`;if(v!==correct)candidates.push(v);}
 return candidates[ord(seed,candidates.length)]!;
}

function classLabel(item:SentenceClassificationItem){return `${item.structureType} — ${item.functionType}`;}
function structureReason(item:SentenceClassificationItem){
 return item.explanationPa;
}
function functionReason(item:SentenceClassificationItem){
 return `ਕਾਰਜ ਪੱਖੋਂ ਇਹ ${item.functionType} ਹੈ। ${item.functionReasonPa}`;
}

export function generateCP013F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F01");
 const i=ord(seed,CP013_CLASSIFICATION_ITEMS.length),a=CP013_CLASSIFICATION_ITEMS[i]!,correct=classLabel(a);
 const structure=STRUCTURES.filter(x=>x!==a.structureType)[i%2]!;
 const fn=FUNCTIONS.filter(x=>x!==a.functionType)[i%4]!;
 const candidates=[`${structure} — ${a.functionType}`,`${a.structureType} — ${fn}`,`${structure} — ${fn}`];
 return assemble({
  seed,difficulty,familyId:"F01",subtype:"COMBINED_STRUCTURE_FUNCTION_CLASSIFICATION",
  stem:pickVariant([
   `“${a.sentencePa}”\nਇਸ ਵਾਕ ਦਾ ਬਣਤਰ ਅਤੇ ਕਾਰਜ ਪੱਖੋਂ ਸਹੀ ਵਰਗੀਕਰਨ ਕਿਹੜਾ ਹੈ?`,
   `“${a.sentencePa}”\nਇਸ ਵਾਕ ਨੂੰ ਬਣਤਰ ਅਤੇ ਕਾਰਜ ਦੋਵਾਂ ਪੱਖਾਂ ਤੋਂ ਪਛਾਣੋ।`,
   `“${a.sentencePa}”\nਇਸ ਵਾਕ ਦੀ ਬਣਤਰ ਅਤੇ ਕਾਰਜ ਪੱਖੋਂ ਸਹੀ ਕਿਸਮ ਚੁਣੋ।`
  ],i),
  correctAnswer:correct,distractors:candidates,explanation:structureReason(a)+" "+functionReason(a),authorityIds:[a.id]
 });
}

export function generateCP013F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");
 const i=ord(seed,CP013_CLASSIFICATION_ITEMS.length),a=CP013_CLASSIFICATION_ITEMS[i]!;
 return assemble({
  seed,difficulty,familyId:"F02",subtype:"FUNCTION_CLASSIFICATION",
  stem:pickVariant([
   `“${a.sentencePa}”\nਕਾਰਜ ਪੱਖੋਂ ਇਸ ਵਾਕ ਦੀ ਕਿਸਮ ਕਿਹੜੀ ਹੈ?`,
   `“${a.sentencePa}”\nਇਹ ਵਾਕ ਕਾਰਜ ਪੱਖੋਂ ਕਿਸ ਕਿਸਮ ਦਾ ਹੈ?`,
   `“${a.sentencePa}”\nਇਸ ਵਾਕ ਦੇ ਭਾਵ ਅਨੁਸਾਰ ਇਸ ਦੀ ਕਿਸਮ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.functionType,distractors:FUNCTIONS.filter(x=>x!==a.functionType),explanation:functionReason(a),authorityIds:[a.id]
 });
}

export function generateCP013F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F03");
 const i=ord(seed,CP013_TRANSFORMATION_ITEMS.length),a=CP013_TRANSFORMATION_ITEMS[i]!;
 return assemble({
  seed,difficulty,familyId:"F03",subtype:"FORWARD_MEANING_PRESERVING_TRANSFORMATION",
  stem:(a.originalCategory.includes("ਪ੍ਰਸ਼ਨ")?`ਹੇਠਲੇ ਵਾਕ ਨੂੰ ${a.originalCategory} ਮੰਨੋ।\n`:"")+pickVariant([
   `“${a.originalSentence}”\nਇਸ ਵਾਕ ਨੂੰ ਭਾਵ ਬਦਲੇ ਬਿਨਾਂ ‘${a.targetCategory}’ ਵਿੱਚ ਬਦਲੋ।`,
   `“${a.originalSentence}”\nਇਸ ਵਾਕ ਦਾ ਢੁਕਵਾਂ ‘${a.targetCategory}’ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
   `“${a.originalSentence}”\nਭਾਵ ਕਾਇਮ ਰੱਖਦਿਆਂ ਇਸ ਵਾਕ ਦਾ ‘${a.targetCategory}’ ਵਿੱਚ ਸਹੀ ਰੂਪਾਂਤਰਣ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.correctSentence,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]
 });
}

export function generateCP013F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");
 const i=ord(seed,CP013_TRANSFORMATION_ITEMS.length),a=CP013_TRANSFORMATION_ITEMS[i]!,peers=transformationPeers(a,3,i+1);
 return assemble({
  seed,difficulty,familyId:"F04",subtype:"REVERSE_TRANSFORMATION",
  stem:pickVariant([
   `“${a.correctSentence}”\nਇਸ ਵਾਕ ਦਾ ਮੂਲ ‘${a.originalCategory}’ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
   `“${a.correctSentence}”\nਇਹ ਕਿਸ ਮੂਲ ਵਾਕ ਦਾ ਭਾਵ-ਸਮਾਨ ਰੂਪ ਹੈ?`,
   `“${a.correctSentence}”\nਦਿੱਤੇ ਵਾਕ ਦਾ ਮੂਲ ਰੂਪ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.originalSentence,distractors:peers.map(x=>x.originalSentence),
  explanation:`ਮੂਲ ਵਾਕ — “${a.originalSentence}”\n${a.explanationPa}`,
  authorityIds:[a.id,...peers.map(x=>x.id)]
 });
}

export function generateCP013F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F05");
 const i=ord(seed,CP013_CORRECTION_ITEMS.length),a=CP013_CORRECTION_ITEMS[i]!;
 return assemble({
  seed,difficulty,familyId:"F05",subtype:"SENTENCE_CORRECTION",
  stem:correctionPrompt(a)+pickVariant([
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਦਾ ਸ਼ੁੱਧ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਨੂੰ ਠੀਕ ਕਰਕੇ ਸਹੀ ਵਾਕ ਚੁਣੋ।`,
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਨੂੰ ਸ਼ੁੱਧ ਕਰਨ ਉੱਤੇ ਕਿਹੜਾ ਵਾਕ ਬਣੇਗਾ?`
  ],i),
  correctAnswer:a.correctSentence,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[a.id]
 });
}

export function generateCP013F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,CP013_CORRECTION_ITEMS.length),a=CP013_CORRECTION_ITEMS[i]!;
 return assemble({
  seed,difficulty,familyId:"F06",subtype:"GRAMMATICAL_ERROR_DIAGNOSIS",
  stem:"ਹੇਠਲੇ ਵਾਕ ਨੂੰ ਮਿਆਰੀ ਤੇ ਸੰਖੇਪ ਲਿਖਤ ਦੇ ਪੱਖੋਂ ਪਰਖੋ।\n"+pickVariant([
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਮੁੱਖ ਵਿਆਕਰਨਕ ਗ਼ਲਤੀ ਕਿਸ ਕਿਸਮ ਦੀ ਹੈ?`,
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਅਸ਼ੁੱਧੀ ਦੀ ਕਿਸਮ ਪਛਾਣੋ।`,
   `“${a.incorrectSentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਹੜੀ ਵਿਆਕਰਨਕ ਅਸ਼ੁੱਧੀ ਹੈ?`
  ],i),
  correctAnswer:a.errorType,distractors:errorTypes(a),explanation:`“${a.correctSentence}” ${a.explanationPa}`,authorityIds:[a.id]
 });
}

export function generateCP013F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const i=ord(seed,CP013_TRANSFORMATION_ITEMS.length),a=CP013_TRANSFORMATION_ITEMS[i]!;
 const correct=`${a.originalSentence} → ${a.correctSentence}`;
 const wrong=a.distractors.map(x=>`${a.originalSentence} → ${x}`);
 return assemble({
  seed,difficulty,familyId:"F07",subtype:"VALID_TRANSFORMATION_PAIR",
  stem:`‘${a.originalCategory}’ ਤੋਂ ‘${a.targetCategory}’ ਵਿੱਚ ਵਟਾਂਦਰਾ ਕਰਨਾ ਹੈ। `+pickVariant([
   "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਕ-ਰੂਪਾਂਤਰਣ ਸਹੀ ਹੈ ਅਤੇ ਮੂਲ ਭਾਵ ਵੀ ਕਾਇਮ ਰੱਖਦਾ ਹੈ?",
   "ਮੂਲ ਭਾਵ ਕਾਇਮ ਰੱਖਣ ਵਾਲਾ ਸਹੀ ਵਾਕ-ਜੋੜਾ ਚੁਣੋ।",
   "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਵਾਕ ਦਾ ਰੂਪ ਬਦਲਿਆ ਹੈ ਪਰ ਭਾਵ ਨਹੀਂ?"
  ],i),
  correctAnswer:correct,distractors:wrong,
  explanation:`ਮੂਲ ਵਾਕ — ${a.originalSentence}\nਬਦਲਿਆ ਵਾਕ (${a.targetCategory}) — ${a.correctSentence}\n${a.explanationPa}`,
  authorityIds:[a.id]
 });
}

// Enumerate the original rectangle, then its new columns, then the new rows.
// F08 columns are offsets with the diagonal removed. F11 uses correction indexes.
function pairAt(rank:number, width:number, oldWidth:number):[number,number]{
 const rows=initial.classes;
 if(rank<rows*oldWidth)return [Math.floor(rank/oldWidth),rank%oldWidth];
 if(rank<rows*width){
  const extra=width-oldWidth, i=rank-rows*oldWidth;
  return [Math.floor(i/extra),oldWidth+i%extra];
 }
 return [Math.floor(rank/width),rank%width];
}

function orderedClassificationPair(seed:number){
 const n=CP013_CLASSIFICATION_ITEMS.length;
 const cap=n*(n-1),r=ord(seed,cap);
 const [firstIndex,offset]=pairAt(r,n-1,initial.classes-1);
 const secondIndex=offset>=firstIndex?offset+1:offset;
 return {r,first:CP013_CLASSIFICATION_ITEMS[firstIndex]!,second:CP013_CLASSIFICATION_ITEMS[secondIndex]!};
}

export function generateCP013F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const {r,first,second}=orderedClassificationPair(seed);
 const correct=`${classLabel(first)} | ${classLabel(second)}`;
 const left=wrongClassLabel(first,r+3),right=wrongClassLabel(second,r+11);
 const allLabels=[`${classLabel(first)} | ${right}`,`${left} | ${classLabel(second)}`,`${left} | ${right}`];
 return assemble({
  seed,difficulty,familyId:"F08",subtype:"DUAL_STRUCTURAL_ANALYSIS",
  stem:pickVariant([
   `ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${first.sentencePa}\n2. ${second.sentencePa}\nਦੋਵਾਂ ਵਾਕਾਂ ਦਾ ਬਣਤਰ ਅਤੇ ਕਾਰਜ ਪੱਖੋਂ ਕ੍ਰਮਵਾਰ ਸਹੀ ਵਰਗੀਕਰਨ ਚੁਣੋ।`,
   `ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${first.sentencePa}\n2. ${second.sentencePa}\nਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਵਾਕ ਲਈ ਸਹੀ ਬਣਤਰ–ਕਾਰਜ ਜੋੜੇ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,
   `ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${first.sentencePa}\n2. ${second.sentencePa}\nਬਣਤਰ ਅਤੇ ਕਾਰਜ ਪੱਖੋਂ ਇਹਨਾਂ ਵਾਕਾਂ ਦਾ ਕ੍ਰਮਵਾਰ ਵਰਗੀਕਰਨ ਕਰੋ।`
  ],r),
  correctAnswer:correct,distractors:allLabels,
  explanation:`1. ${structureReason(first)} ${functionReason(first)}\n2. ${structureReason(second)} ${functionReason(second)}`,
  authorityIds:[first.id,second.id],
  pairKey:r<initial.classes*(initial.classes-1) ? "" : first.id+"-"+second.id
 });
}

export function generateCP013F09(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F09");
 const i=ord(seed,CP013_CORRECTION_ITEMS.length),a=CP013_CORRECTION_ITEMS[i]!;
 // Use different sentences for the no-error task. Reserve stylistic
 // concision for explicit editing prompts, never a hidden grammar error.
 const width=i<initial.corrections ? initial.corrections : CP013_CORRECTION_ITEMS.length;
 const peers=[7,19,31,43,55,67].map(d=>CP013_CORRECTION_ITEMS[(i+d)%width]!)
  .filter(v=>v.errorType!=="ਇੱਕੋ ਭਾਵ ਦਾ ਦੁਹਰਾਅ").slice(0,3);
 return assemble({
  seed,difficulty,familyId:"F09",subtype:"NO_ERROR_SENTENCE_SELECTION",
  stem:"ਮਿਆਰੀ ਲਿਖਤੀ ਪੰਜਾਬੀ ਅਨੁਸਾਰ ਉੱਤਰ ਦਿਓ। "+pickVariant([
   "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਸ਼ੁੱਧ ਵਾਕ ਚੁਣੋ।",
   "ਕਿਹੜਾ ਵਾਕ ਵਿਆਕਰਨ ਪੱਖੋਂ ਸਹੀ ਹੈ?",
   "ਹੇਠ ਦਿੱਤੇ ਵਾਕਾਂ ਵਿੱਚੋਂ ਅਸ਼ੁੱਧੀ-ਰਹਿਤ ਵਾਕ ਕਿਹੜਾ ਹੈ?"
  ],i),
  correctAnswer:a.correctSentence,distractors:peers.map(x=>x.incorrectSentence),
  explanation:a.explanationPa,authorityIds:[a.id,...peers.map(x=>x.id)]
 });
}

export function generateCP013F10(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F10");
 const i=ord(seed,CP013_BLANK_SURFACES.length),a=CP013_BLANK_SURFACES[i]!;
 return assemble({
  seed,difficulty,familyId:"F10",subtype:"GRAMMATICAL_BLANK_COMPLETION",
  stem:pickVariant([
   `“${a.template}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਰੂਪ ਚੁਣੋ।`,
   `“${a.template}”\nਖ਼ਾਲੀ ਥਾਂ ਵਿਆਕਰਨ ਪੱਖੋਂ ਸ਼ੁੱਧ ਰੂਪ ਨਾਲ ਭਰੋ।`,
   `“${a.template}”\nਖ਼ਾਲੀ ਥਾਂ ਉੱਤੇ ਕਿਹੜਾ ਰੂਪ ਢੁਕਵਾਂ ਹੈ?`
  ],i),
  correctAnswer:a.correct,distractors:a.distractors,
  explanation:`ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ‘${a.correct}’ ਆਵੇਗਾ। ${a.explanation}\n${a.template.replace('____',a.correct)}`,authorityIds:[a.authorityId]
 });
}

export function generateCP013F11(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F11");
 const nC=CP013_CLASSIFICATION_ITEMS.length,nR=CP013_CORRECTION_ITEMS.length,cap=nC*nR*4;
 const r=ord(seed,cap),pattern=r%4,pairIndex=Math.floor(r/4);
 const [ci,ri]=pairAt(pairIndex,nR,initial.corrections);
 const first=CP013_CLASSIFICATION_ITEMS[ci]!;
 const second=CP013_CORRECTION_ITEMS[ri]!;
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const classClaim=t1?classLabel(first):wrongClassLabel(first,r+7);
 const correctionClaim=t2?second.correctSentence:second.distractors[ord(r+11,second.distractors.length)]!;
 const claim1=`“${first.sentencePa}” — ਵਰਗੀਕਰਨ: ‘${classClaim}’।`;
 const claim2=`“${second.incorrectSentence}” — ਸੁਝਾਈ ਸੋਧ: “${correctionClaim}”`;
 return assemble({
  seed,difficulty,familyId:"F11",subtype:"MIXED_RULE_VERIFICATION",
  stem:pickVariant([
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਨੂੰ ਵਿਆਕਰਨ ਅਨੁਸਾਰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਵਾਕ-ਵਰਗੀਕਰਨ ਅਤੇ ਵਾਕ-ਸ਼ੁੱਧੀ ਬਾਰੇ ਇਹਨਾਂ ਕਥਨਾਂ ਲਈ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`
  ],r),
  correctAnswer:VERDICTS[pattern]!,distractors:VERDICTS,
  explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${structureReason(first)} ${functionReason(first)}\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। “${second.correctSentence}” ${second.explanationPa}`,
  authorityIds:[first.id,second.id],
  pairKey:pairIndex<initial.classes*initial.corrections ? "" : first.id+"-"+second.id+"-"+pattern
 });
}

export const CP013_FAMILIES=[
 {familyId:"F01",subtype:"COMBINED_STRUCTURE_FUNCTION_CLASSIFICATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP013_CLASSIFICATION_ITEMS.length,generate:generateCP013F01},
 {familyId:"F02",subtype:"FUNCTION_CLASSIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP013_CLASSIFICATION_ITEMS.length,generate:generateCP013F02},
 {familyId:"F03",subtype:"FORWARD_MEANING_PRESERVING_TRANSFORMATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP013_TRANSFORMATION_ITEMS.length,generate:generateCP013F03},
 {familyId:"F04",subtype:"REVERSE_TRANSFORMATION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP013_TRANSFORMATION_ITEMS.length,generate:generateCP013F04},
 {familyId:"F05",subtype:"SENTENCE_CORRECTION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP013_CORRECTION_ITEMS.length,generate:generateCP013F05},
 {familyId:"F06",subtype:"GRAMMATICAL_ERROR_DIAGNOSIS",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP013_CORRECTION_ITEMS.length,generate:generateCP013F06},
 {familyId:"F07",subtype:"VALID_TRANSFORMATION_PAIR",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP013_TRANSFORMATION_ITEMS.length,generate:generateCP013F07},
 {familyId:"F08",subtype:"DUAL_STRUCTURAL_ANALYSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP013_CLASSIFICATION_ITEMS.length*(CP013_CLASSIFICATION_ITEMS.length-1),generate:generateCP013F08},
 {familyId:"F09",subtype:"NO_ERROR_SENTENCE_SELECTION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP013_CORRECTION_ITEMS.length,generate:generateCP013F09},
 {familyId:"F10",subtype:"GRAMMATICAL_BLANK_COMPLETION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP013_BLANK_SURFACES.length,generate:generateCP013F10},
 {familyId:"F11",subtype:"MIXED_RULE_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP013_CLASSIFICATION_ITEMS.length*CP013_CORRECTION_ITEMS.length*4,generate:generateCP013F11},
] as const;

export function generateCP013Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){
 const eligible=CP013_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));
 const family=requestedFamilyId?CP013_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];
 if(!family)throw new Error(`Unknown CP013 family ${requestedFamilyId}`);
 if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);
 return family.generate(seed,difficulty);
}

export function getCP013BreadthReport(){
 const capacities=Object.fromEntries(CP013_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));
 return {
  classificationAuthorities:CP013_CLASSIFICATION_ITEMS.length,
  transformationAuthorities:CP013_TRANSFORMATION_ITEMS.length,
  correctionAuthorities:CP013_CORRECTION_ITEMS.length,
  blankCompletionAuthorities:CP013_BLANK_SURFACES.length,
  totalAtomicAuthorities:CP013_CLASSIFICATION_ITEMS.length+CP013_TRANSFORMATION_ITEMS.length+CP013_CORRECTION_ITEMS.length,
  totalSemanticCapacity:CP013_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),
  capacities
 };
}
