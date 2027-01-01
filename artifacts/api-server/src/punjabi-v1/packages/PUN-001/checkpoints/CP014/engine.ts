import { related } from "../../../../core/related";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import {
  CP014_ADMIN_TERMS,
  type PassageQuestion,
  type ReadingPassageItem,
  type CP014AdministrativeAuthority,
} from "./CP014-authorities";
import { CP014_ALL_PASSAGES } from "./CP014-passages";
import { CP014_VOCABULARY_AUTHORITIES,CP014_SUPPORT_AUTHORITIES } from "./CP014-context-authorities";
import { CP014_TRANSLATION_AUTHORITIES,type CP014TranslationAuthority } from "./CP014-translation-authorities";
import { CP014_LOOKALIKES,CP014_WORDS } from "./CP014-word-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP014 ${id} does not support ${actual}`);}

function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP014:${input.familyId}:${input.seed}`);
 const correct=norm(input.correctAnswer);
 const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP014 ${input.familyId}: fewer than three unique distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds));
 const options=rng.shuffle([correct,...selected]);
 const fingerprint=`CP014-${semanticHash([input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")])}`;
 return {
  id:`PUN-001-CP014-${input.familyId}-${fingerprint}`,
  stem:norm(input.stem),
  options,
  correctIndex:options.indexOf(correct),
  explanation:norm(input.explanation),
  difficulty:input.difficulty,
  metadata:{
   engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP014",familyId:input.familyId,subtype:input.subtype,
   difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,
   generatorRevision:"1.2.0-blueprint-gap-closure",fingerprint,lifecycle:"REVIEW_ONLY"
  }
 };
}

type PassageAuthority={passage:ReadingPassageItem;q:PassageQuestion};
const FACTUAL:PassageAuthority[]=[],INFERENTIAL:PassageAuthority[]=[],TITLE_SUMMARY:PassageAuthority[]=[];
for(const passage of CP014_ALL_PASSAGES){
 for(const q of passage.questions){
  const item={passage,q};
  if(q.type==="factual")FACTUAL.push(item);
  else if(q.type==="inferential")INFERENTIAL.push(item);
  else TITLE_SUMMARY.push(item);
 }
}
function passageStem(item:PassageAuthority){
 return `ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ ਅਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।\n\n${item.passage.textPa}\n\n${item.q.questionStem}`;
}
function passageExplanation(item:PassageAuthority){return item.q.explanationPa;}
function passageById(id:string){
 const passage=CP014_ALL_PASSAGES.find(x=>x.id===id);
 if(!passage)throw new Error(`CP014 missing passage ${id}`);
 return passage;
}
function translationPeers(item:CP014TranslationAuthority){
 const peers=CP014_TRANSLATION_AUTHORITIES.filter(x=>x.group===item.group&&x.id!==item.id);
 if(peers.length<3)throw new Error(`CP014 ${item.id}: translation group requires three peers`);
 return peers;
}

function adminIndex(item:CP014AdministrativeAuthority){return CP014_ADMIN_TERMS.findIndex(x=>x.id===item.id);}
function adminPeers(item:CP014AdministrativeAuthority,count:number){
 const i=adminIndex(item),n=CP014_ADMIN_TERMS.length;
 const offsets=[7,19,37,61,89,113,149,181,211];
 const out:CP014AdministrativeAuthority[]=[];
 const seenPa=new Set([item.punjabiTerm]),seenEn=new Set([item.englishTerm.toLowerCase()]);
 for(const o of offsets){
  const p=CP014_ADMIN_TERMS[(i+o)%n]!;
  if(p.id===item.id||seenPa.has(p.punjabiTerm)||seenEn.has(p.englishTerm.toLowerCase()))continue;
  seenPa.add(p.punjabiTerm);seenEn.add(p.englishTerm.toLowerCase());out.push(p);
  if(out.length===count)break;
 }
 if(out.length<count)throw new Error(`CP014 ${item.id}: insufficient terminology peers`);
 return out;
}
function admin(seed:number){return CP014_ADMIN_TERMS[ord(seed,CP014_ADMIN_TERMS.length)]!;}
function wrongPunjabiFor(item:CP014AdministrativeAuthority,salt:number){
 const curated=uniq(item.distractors).filter(x=>x!==item.punjabiTerm);
 if(curated.length)return curated[ord(salt+1,curated.length)]!;
 return adminPeers(item,1)[0]!.punjabiTerm;
}
function reverseEnglishDistractors(item:CP014AdministrativeAuthority,count:number){
 const out:string[]=[];
 const seen=new Set([item.englishTerm.toLowerCase()]);
 for(const pa of item.distractors){
  const match=CP014_ADMIN_TERMS.find(x=>x.punjabiTerm===pa&&x.id!==item.id);
  if(match&&!seen.has(match.englishTerm.toLowerCase())){
   seen.add(match.englishTerm.toLowerCase());out.push(match.englishTerm);
  }
  if(out.length===count)return out;
 }
 for(const peer of adminPeers(item,count+3)){
  if(seen.has(peer.englishTerm.toLowerCase()))continue;
  seen.add(peer.englishTerm.toLowerCase());out.push(peer.englishTerm);
  if(out.length===count)break;
 }
 if(out.length<count)throw new Error(`CP014 ${item.id}: insufficient reverse terminology distractors`);
 return out;
}


export function generateCP014F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");
 const i=ord(seed,FACTUAL.length),item=FACTUAL[i]!;
 return assemble({
  seed,difficulty,familyId:"F01",subtype:"FACTUAL_PASSAGE_RETRIEVAL",
  stem:passageStem(item),correctAnswer:item.q.correctAnswer,distractors:item.q.distractors,
  explanation:passageExplanation(item),authorityIds:[item.passage.id,item.q.qId]
 });
}

export function generateCP014F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F02");
 const i=ord(seed,INFERENTIAL.length),item=INFERENTIAL[i]!;
 return assemble({
  seed,difficulty,familyId:"F02",subtype:"INFERENTIAL_COMPREHENSION",
  stem:passageStem(item),correctAnswer:item.q.correctAnswer,distractors:item.q.distractors,
  explanation:passageExplanation(item),authorityIds:[item.passage.id,item.q.qId]
 });
}

export function generateCP014F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F03");
 const i=ord(seed,TITLE_SUMMARY.length),item=TITLE_SUMMARY[i]!;
 return assemble({
  seed,difficulty,familyId:"F03",subtype:"TITLE_SUMMARY_SELECTION",
  stem:passageStem(item),correctAnswer:item.q.correctAnswer,distractors:item.q.distractors,
  explanation:passageExplanation(item),authorityIds:[item.passage.id,item.q.qId]
 });
}

export function generateCP014F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F04");
 const i=ord(seed,CP014_ADMIN_TERMS.length),item=CP014_ADMIN_TERMS[i]!,peers=adminPeers(item,4);
 return assemble({
  seed,difficulty,familyId:"F04",subtype:"ENGLISH_TO_PUNJABI_ADMIN_TERM",
  stem:pickVariant([
   `ਅੰਗਰੇਜ਼ੀ ਪ੍ਰਬੰਧਕੀ ਸ਼ਬਦ ‘${item.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
   `‘${item.englishTerm}’ ਲਈ ਢੁਕਵਾਂ ਪੰਜਾਬੀ ਪ੍ਰਬੰਧਕੀ ਪਦ ਚੁਣੋ।`,
   `ਦਫ਼ਤਰੀ ਵਰਤੋਂ ਵਿੱਚ ‘${item.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਬਰਾਬਰ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`
  ],i),
  correctAnswer:item.punjabiTerm,
  distractors:uniq([...item.distractors,...peers.map(x=>x.punjabiTerm)]),
  explanation:item.explanationPa,
  authorityIds:[item.id,...peers.map(x=>x.id)]
 });
}

export function generateCP014F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F05");
 const i=ord(seed,CP014_ADMIN_TERMS.length),item=CP014_ADMIN_TERMS[i]!,peers=adminPeers(item,4);
 return assemble({
  seed,difficulty,familyId:"F05",subtype:"PUNJABI_TO_ENGLISH_ADMIN_TERM",
  stem:pickVariant([
   `ਪੰਜਾਬੀ ਪ੍ਰਬੰਧਕੀ ਪਦ ‘${item.punjabiTerm}’ ਲਈ ਸਹੀ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,
   `‘${item.punjabiTerm}’ ਦਾ ਅੰਗਰੇਜ਼ੀ ਦਫ਼ਤਰੀ ਬਰਾਬਰ ਸ਼ਬਦ ਚੁਣੋ।`,
   `ਦਫ਼ਤਰੀ ਸ਼ਬਦਾਵਲੀ ਵਿੱਚ ‘${item.punjabiTerm}’ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਕੀ ਕਹਿੰਦੇ ਹਨ?`
  ],i),
  correctAnswer:item.englishTerm,distractors:reverseEnglishDistractors(item,3),
  explanation:`ਦਫ਼ਤਰੀ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ‘${item.punjabiTerm}’ ਲਈ ‘${item.englishTerm}’ ਵਰਤਦੇ ਹਨ।`,authorityIds:[item.id,...peers.map(x=>x.id)]
 });
}

function pair(a:CP014AdministrativeAuthority,b:CP014AdministrativeAuthority=a){return `${a.englishTerm} — ${b.punjabiTerm}`;}
export function generateCP014F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");
 const i=ord(seed,CP014_ADMIN_TERMS.length),item=CP014_ADMIN_TERMS[i]!,peers=adminPeers(item,8);
 return assemble({
  seed,difficulty,familyId:"F06",subtype:"CORRECT_ADMIN_TERMINOLOGY_PAIR",
  stem:pickVariant(["ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਪੰਜਾਬੀ ਪ੍ਰਬੰਧਕੀ ਸ਼ਬਦ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?", "ਕਿਸ ਅੰਗਰੇਜ਼ੀ ਪ੍ਰਬੰਧਕੀ ਸ਼ਬਦ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ਸਹੀ ਹੈ?", "ਪ੍ਰਬੰਧਕੀ ਸ਼ਬਦਾਂ ਦੇ ਦਿੱਤੇ ਅਨੁਵਾਦਾਂ ਵਿੱਚੋਂ ਸਹੀ ਜੋੜਾ ਚੁਣੋ।"],i),
  correctAnswer:pair(item),
  distractors:[
   `${peers[0]!.englishTerm} — ${wrongPunjabiFor(peers[0]!,seed)}`,
   `${peers[1]!.englishTerm} — ${wrongPunjabiFor(peers[1]!,seed+1)}`,
   `${peers[2]!.englishTerm} — ${wrongPunjabiFor(peers[2]!,seed+2)}`,
   `${peers[3]!.englishTerm} — ${wrongPunjabiFor(peers[3]!,seed+3)}`
  ],
  explanation:item.explanationPa,authorityIds:[item.id,...peers.slice(0,4).map(x=>x.id)]
 });
}

type PassagePair={passage:ReadingPassageItem;q1:PassageQuestion;q2:PassageQuestion};
const PASSAGE_PAIRS:PassagePair[]=[];
for(const passage of CP014_ALL_PASSAGES){
 for(const q1 of passage.questions)for(const q2 of passage.questions)if(q1.qId!==q2.qId)PASSAGE_PAIRS.push({passage,q1,q2});
}
export function generateCP014F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const i=ord(seed,PASSAGE_PAIRS.length),item=PASSAGE_PAIRS[i]!;
 const correct=`${item.q1.correctAnswer} — ${item.q2.correctAnswer}`;
 const wrong1=item.q1.distractors[0]!,wrong2=item.q2.distractors[0]!;
 const d1=`${wrong1} — ${item.q2.correctAnswer}`;
 const d2=`${item.q1.correctAnswer} — ${wrong2}`;
 const d3=`${wrong1} — ${wrong2}`;
 return assemble({
  seed,difficulty,familyId:"F07",subtype:"DUAL_PASSAGE_RESOLUTION",
  stem:`ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ:\n\n${item.passage.textPa}\n\n1. ${item.q1.questionStem}\n2. ${item.q2.questionStem}\nਦੋਵਾਂ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਸਹੀ ਉੱਤਰ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
  correctAnswer:correct,distractors:[d1,d2,d3],
  explanation:`1. ${item.q1.explanationPa}\n2. ${item.q2.explanationPa}`,
  authorityIds:[item.passage.id,item.q1.qId,item.q2.qId]
 });
}

const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
export function generateCP014F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const n=CP014_ADMIN_TERMS.length,cap=n*4,r=ord(seed,cap),pattern=r%4,firstIndex=Math.floor(r/4);
 const first=CP014_ADMIN_TERMS[firstIndex]!,second=CP014_ADMIN_TERMS[(firstIndex+97)%n]!;
 const firstWrong=wrongPunjabiFor(first,seed),secondWrong=wrongPunjabiFor(second,seed+1);
 const t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const claim1=`‘${first.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ‘${t1?first.punjabiTerm:firstWrong}’ ਹੈ।`;
 const claim2=`‘${second.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ‘${t2?second.punjabiTerm:secondWrong}’ ਹੈ।`;
 return assemble({
  seed,difficulty,familyId:"F08",subtype:"DUAL_TERMINOLOGY_VERIFICATION",
  stem:pickVariant([
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਪ੍ਰਬੰਧਕੀ ਸ਼ਬਦ-ਜੋੜਿਆਂ ਨੂੰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਅਨੁਵਾਦਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,
   `ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`
  ],r),
  correctAnswer:VERDICTS[pattern]!,distractors:VERDICTS,
  explanation:`‘${first.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ‘${first.punjabiTerm}’ ਅਤੇ ‘${second.englishTerm}’ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ‘${second.punjabiTerm}’ ਹੈ। ਇਸ ਲਈ ${VERDICTS[pattern]}।`,
  authorityIds:[first.id,second.id]
 });
}

export function generateCP014F09(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F09");
 const i=ord(seed,CP014_VOCABULARY_AUTHORITIES.length),a=CP014_VOCABULARY_AUTHORITIES[i]!,p=passageById(a.passageId);
 return assemble({
  seed,difficulty,familyId:"F09",subtype:"VOCABULARY_IN_CONTEXT",
  stem:`ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ:\n\n${p.textPa}\n\nਪੈਰੇ ਵਿੱਚ ‘${a.token}’ ਦਾ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਅਰਥ ਕਿਹੜਾ ਹੈ?`,
  correctAnswer:a.meaningPa,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[p.id,a.id]
 });
}

export function generateCP014F10(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F10");
 const i=ord(seed,CP014_SUPPORT_AUTHORITIES.length),a=CP014_SUPPORT_AUTHORITIES[i]!,p=passageById(a.passageId);
 return assemble({
  seed,difficulty,familyId:"F10",subtype:"PASSAGE_SUPPORTED_STATEMENT",
  stem:pickVariant([
   `ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ:\n\n${p.textPa}\n\nਪੈਰੇ ਵਿੱਚ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਅਨੁਸਾਰ ਸਹੀ ਕਥਨ ਚੁਣੋ।`,
   `ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ:\n\n${p.textPa}\n\nਪੈਰੇ ਅਨੁਸਾਰ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
   `ਹੇਠਾਂ ਦਿੱਤਾ ਪੈਰਾ ਪੜ੍ਹੋ:\n\n${p.textPa}\n\nਪੈਰੇ ਦੀ ਜਾਣਕਾਰੀ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਕਥਨ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.supportedStatement,distractors:a.distractors,explanation:a.explanationPa,authorityIds:[p.id,a.id]
 });
}

export function generateCP014F11(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F11");
 const i=ord(seed,CP014_TRANSLATION_AUTHORITIES.length),a=CP014_TRANSLATION_AUTHORITIES[i]!;
 return assemble({
  seed,difficulty,familyId:"F11",subtype:"CONTROLLED_ENGLISH_TO_PUNJABI_SENTENCE",
  stem:pickVariant([
   `“${a.english}”\nਇਸ ਵਾਕ ਦਾ ਭਾਵ ਸਹੀ ਰੱਖਣ ਵਾਲਾ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਚੁਣੋ।`,
   `“${a.english}”\nਇਸ ਵਾਕ ਦਾ ਸਹੀ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਕਿਹੜਾ ਹੈ?`,
   `“${a.english}”\nਮੂਲ ਅਰਥ ਬਦਲੇ ਬਿਨਾਂ ਇਸ ਵਾਕ ਦਾ ਸਹੀ ਪੰਜਾਬੀ ਰੂਪ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.punjabi,distractors:a.wrongPunjabi,explanation:a.explanationPa,authorityIds:[a.id]
 });
}

// Vary one meaning-bearing part of the English answer. Keep the rest fixed.
const contrasts:Readonly<Record<string,readonly [string,string,string,string]>>={
 "TRN-001": ["before Friday", "on Friday", "after Friday", "before Monday"],
 "TRN-002": ["extended by three days", "extended by two days", "brought forward by three days", "extended by three weeks"],
 "TRN-003": ["must be sent by email", "must be sent by post", "may be sent by email", "has been sent by email"],
 "TRN-004": ["two photographs", "one photograph", "three photographs", "two certificates"],
 "TRN-005": ["postponed until Monday", "postponed until Friday", "cancelled for Monday", "brought forward to Monday"],
 "TRN-006": ["remain closed tomorrow", "remain open tomorrow", "remain closed today", "close early tomorrow"],
 "TRN-007": ["was displayed", "will be displayed", "was not displayed", "must be displayed"],
 "TRN-008": ["is under review", "has been approved", "is awaiting review", "has been returned"],
 "TRN-009": ["must bring original documents", "must bring copies", "may bring original documents", "must send original documents"],
 "TRN-010": ["was rejected because it was incomplete", "was accepted despite being incomplete", "was rejected because it was late", "was returned for completion"],
 "TRN-011": ["must be signed by the applicant", "must be signed by the officer", "has been signed by the applicant", "may be signed by the applicant"],
 "TRN-012": ["No fee is required", "A fee is required", "A reduced fee is required", "A deposit is required"],
 "TRN-013": ["should read the instructions carefully", "should write the instructions carefully", "have read the instructions carefully", "should read the instructions aloud"],
 "TRN-014": ["opens at nine in the morning", "closes at nine in the morning", "opens at nine in the evening", "opens at ten in the morning"],
 "TRN-015": ["has changed the examination date", "has changed the examination venue", "will change the examination date", "has confirmed the examination date"],
 "TRN-016": ["compulsory for all trainees", "optional for all trainees", "compulsory for some trainees", "compulsory for all trainers"],
 "TRN-017": ["ten minutes late", "ten minutes early", "twenty minutes late", "ten hours late"],
 "TRN-018": ["leaves at six in the evening", "arrives at six in the evening", "leaves at six in the morning", "leaves at seven in the evening"],
 "TRN-019": ["is closed due to repair work", "is open despite repair work", "was closed due to repair work", "is closed due to flooding"],
 "TRN-020": ["was delivered yesterday", "was dispatched yesterday", "will be delivered tomorrow", "was delivered today"],
 "TRN-021": ["were advised to save water", "were ordered to save water", "were advised to save seeds", "were advised to use more water"],
 "TRN-022": ["planted fifty trees", "planted fifteen trees", "cut down fifty trees", "will plant fifty trees"],
 "TRN-023": ["completed the work on time", "started the work on time", "completed the work late", "will complete the work on time"],
 "TRN-024": ["will be announced next week", "were announced last week", "will be announced next month", "will be announced this week"],
 "TRN-025": ["has already been made", "has yet to be made", "has been cancelled", "will be made tomorrow"],
 "TRN-026": ["requested a refund", "received a refund", "requested a receipt", "refused a refund"],
 "TRN-027": ["has been updated", "has been closed", "will be updated", "has been opened"],
 "TRN-028": ["was resolved within two days", "was filed within two days", "was resolved after three days", "will be resolved within two days"],
 "TRN-029": ["do not share your password with anyone", "share your password with everyone", "do not share your username with anyone", "share your password only with colleagues"],
 "TRN-030": ["only for registered users", "for all users", "only for new users", "only for unregistered users"],
 "TRN-031": ["from next month", "from this month", "from next week", "from next year"],
 "TRN-032": ["will open after lunch", "will close after lunch", "will open before lunch", "opened after lunch"],
 "TRN-033": ["advised the patient to rest", "advised the patient to exercise", "ordered the patient to leave", "asked the patient to return"],
 "TRN-034": ["switched off before cleaning", "switched on before cleaning", "switched off after cleaning", "switched off before use"],
 "TRN-035": ["keep a copy of the receipt", "return a copy of the receipt", "keep the original receipt", "keep a copy of the invoice"],
 "TRN-036": ["approved the proposal unanimously", "rejected the proposal unanimously", "approved the proposal by a narrow majority", "postponed the vote on the proposal"],
 "TRN-037": ["closes at sunset", "opens at sunset", "closes before sunset", "closes at sunrise"],
 "TRN-038": ["before noon", "at noon", "after noon", "at midnight"],
 "TRN-039": ["will reopen next week", "will close next week", "reopened last week", "will reopen tomorrow"],
 "TRN-040": ["every Monday", "every Friday", "only this Monday", "every morning"],
 "TRN-041": ["must sign the register", "may sign the register", "must read the register", "must sign the form"],
 "TRN-042": ["may borrow two books", "must return two books", "may lend two books", "may borrow one book"],
 "TRN-043": ["Do not block the entrance", "Block the entrance", "Do not block the exit", "Close the gate"],
 "TRN-044": ["Only members can vote", "All visitors can vote", "Members cannot vote", "Only officials can vote"],
 "TRN-045": ["opposite the school", "behind the school", "inside the school", "beside the school"],
 "TRN-046": ["at the reception desk", "at the main gate", "in the storeroom", "at the post office"],
 "TRN-047": ["near the bridge", "on the bridge", "under the bridge", "beyond the bridge"],
 "TRN-048": ["in the top drawer", "in the bottom drawer", "on the desk", "under the desk"],
 "TRN-049": ["Both teams reached the final", "Neither team reached the final", "Only one team reached the final", "Both teams won the final"],
 "TRN-050": ["Several seats are still vacant", "All seats are vacant", "Only one seat is vacant", "No seats are vacant"],
 "TRN-051": ["Each child received a pencil", "Each child bought a pencil", "One child received a pencil", "Each child received a pen"],
 "TRN-052": ["Neither answer is correct", "Both answers are correct", "Only the first answer is correct", "Only the second answer is correct"],
};
function reverseChoices(item:CP014TranslationAuthority){
 const row=contrasts[item.id];
 if(!row||!item.english.includes(row[0]))throw new Error(`Missing translation contrast for ${item.id}`);
 return row.slice(1).map(text=>item.english.replace(row[0],text));
}

export function generateCP014F12(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F12");
 const i=ord(seed,CP014_TRANSLATION_AUTHORITIES.length),a=CP014_TRANSLATION_AUTHORITIES[i]!;
 return assemble({
  seed,difficulty,familyId:"F12",subtype:"CONTROLLED_PUNJABI_TO_ENGLISH_SENTENCE",
  stem:pickVariant([
   `“${a.punjabi}”\nਇਸ ਵਾਕ ਦਾ ਭਾਵ ਸਹੀ ਰੱਖਣ ਵਾਲਾ ਅੰਗਰੇਜ਼ੀ ਵਾਕ ਚੁਣੋ।`,
   `“${a.punjabi}”\nਇਸ ਵਾਕ ਦਾ ਸਹੀ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ ਕਿਹੜਾ ਹੈ?`,
   `“${a.punjabi}”\nਇਸ ਵਾਕ ਨਾਲ ਅਰਥ ਪੱਖੋਂ ਮੇਲ ਖਾਂਦਾ ਅੰਗਰੇਜ਼ੀ ਵਾਕ ਚੁਣੋ।`
  ],i),
  correctAnswer:a.english,distractors:reverseChoices(a),explanation:a.explanationPa+" ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਇਹ ਭਾਵ ‘"+contrasts[a.id]![0]+"’ ਨਾਲ ਪ੍ਰਗਟ ਹੁੰਦਾ ਹੈ।",authorityIds:[a.id]
 });
}

function translationPair(en:string,pa:string){return `${en} — ${pa}`;}
// Keep the error-detection pool restricted to the original comparison sets.
const errorSets=CP014_TRANSLATION_AUTHORITIES.filter(a=>Number(a.id.slice(4))<=36);
export function generateCP014F13(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F13");
 const n=errorSets.length,cap=n*3,r=ord(seed,cap),i=Math.floor(r/3),wrongIndex=r%3;
 const a=errorSets[i]!,peers=translationPeers(a);
 const wrong=a.wrongPunjabi[wrongIndex]!;
 return assemble({
  seed,difficulty,familyId:"F13",subtype:"MEANING_CHANGING_TRANSLATION_ERROR",
  stem:pickVariant([
   "ਹੇਠ ਲਿਖੇ ਅੰਗਰੇਜ਼ੀ–ਪੰਜਾਬੀ ਜੋੜਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਜੋੜੇ ਵਿੱਚ ਮੂਲ ਅਰਥ ਬਦਲ ਗਿਆ ਹੈ?",
   "ਕਿਹੜਾ ਅਨੁਵਾਦ-ਜੋੜਾ ਅਰਥ ਦੇ ਪੱਖੋਂ ਗ਼ਲਤ ਹੈ?",
   "ਉਹ ਜੋੜਾ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਅੰਗਰੇਜ਼ੀ ਵਾਕ ਦਾ ਭਾਵ ਸਹੀ ਨਹੀਂ ਰੱਖਦਾ।"
  ],r),
  correctAnswer:translationPair(a.english,wrong),
  distractors:peers.map(x=>translationPair(x.english,x.punjabi)),
  explanation:`“${wrong}” ਨਾਲ ਮੂਲ ਭਾਵ ਬਦਲ ਜਾਂਦਾ ਹੈ। “${a.english}” ਦਾ ਸਹੀ ਪੰਜਾਬੀ ਰੂਪ “${a.punjabi}” ਹੈ। ${a.explanationPa}`,
  authorityIds:[a.id,...peers.map(x=>x.id)]
 });
}

/** Three words of the same kind, walking the group so that repeats are spread out. */
function wordPeers(i:number){
 const word=CP014_WORDS[i]!,group=CP014_WORDS.filter(x=>x.group===word.group),at=group.indexOf(word);
 return [1,3,5,7].map(k=>group[(at+k)%group.length]!);
}
const wordNote=(en:string,pa:string,example?:string)=>`‘${en}’ ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ‘${pa}’ ਕਹਿੰਦੇ ਹਨ।`+(example?" ਜਿਵੇਂ, "+example:"");
export function generateCP014F15(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F15");
 const i=ord(seed,CP014_WORDS.length),a=CP014_WORDS[i]!;
 return assemble({
  seed,difficulty,familyId:"F15",subtype:"ENGLISH_WORD_TO_PUNJABI",
  stem:pickVariant([
   `ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ‘${a.english}’ ਦਾ ਸਹੀ ਪੰਜਾਬੀ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
   `‘${a.english}’ ਲਈ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
   `ਕਿਹੜਾ ਪੰਜਾਬੀ ਸ਼ਬਦ ‘${a.english}’ ਦਾ ਅਰਥ ਦਿੰਦਾ ਹੈ?`
  ],i),
  correctAnswer:a.punjabi,distractors:wordPeers(i).map(x=>x.punjabi),explanation:wordNote(a.english,a.punjabi,a.example),authorityIds:[a.id]
 });
}
export function generateCP014F16(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F16");
 const i=ord(seed,CP014_WORDS.length),a=CP014_WORDS[i]!;
 return assemble({
  seed,difficulty,familyId:"F16",subtype:"PUNJABI_WORD_TO_ENGLISH",
  stem:pickVariant([
   `‘${a.punjabi}’ ਲਈ ਅੰਗਰੇਜ਼ੀ ਦਾ ਕਿਹੜਾ ਸ਼ਬਦ ਢੁਕਵਾਂ ਹੈ?`,
   `‘${a.punjabi}’ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਕੀ ਕਹਿੰਦੇ ਹਨ?`
  ],i),
  correctAnswer:a.english,distractors:wordPeers(i).map(x=>x.english),explanation:`‘${a.punjabi}’ ਲਈ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ‘${a.english}’ ਹੈ।`+(a.example?"\n"+a.example:""),authorityIds:[a.id]
 });
}
export function generateCP014F17(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F17");
 const i=ord(seed,CP014_LOOKALIKES.length),a=CP014_LOOKALIKES[i]!;
 return assemble({
  seed,difficulty,familyId:"F17",subtype:"LOOKALIKE_ENGLISH_WORD",
  stem:pickVariant([
   `‘${a.punjabi}’ ਕਿਹੜੇ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ਹੈ?`,
   `‘${a.punjabi}’ ਲਈ ਸਹੀ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`
  ],i),
  correctAnswer:a.english,distractors:a.wrong,explanation:wordNote(a.english,a.punjabi),authorityIds:[a.id]
 });
}
/** Distinct questions per word family inside one batch. */
export const CP014_BATCH_LIMITS=new Map<string,number>([
 ["PUN-001-CP014-F15",CP014_WORDS.length],["PUN-001-CP014-F16",CP014_WORDS.length],["PUN-001-CP014-F17",CP014_LOOKALIKES.length],
]);

export const CP014_FAMILIES=[
 {familyId:"F01",subtype:"FACTUAL_PASSAGE_RETRIEVAL",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:FACTUAL.length,generate:generateCP014F01},
 {familyId:"F02",subtype:"INFERENTIAL_COMPREHENSION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:INFERENTIAL.length,generate:generateCP014F02},
 {familyId:"F03",subtype:"TITLE_SUMMARY_SELECTION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:TITLE_SUMMARY.length,generate:generateCP014F03},
 {familyId:"F04",subtype:"ENGLISH_TO_PUNJABI_ADMIN_TERM",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP014_ADMIN_TERMS.length,generate:generateCP014F04},
 {familyId:"F05",subtype:"PUNJABI_TO_ENGLISH_ADMIN_TERM",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_ADMIN_TERMS.length,generate:generateCP014F05},
 {familyId:"F06",subtype:"CORRECT_ADMIN_TERMINOLOGY_PAIR",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_ADMIN_TERMS.length,generate:generateCP014F06},
 {familyId:"F07",subtype:"DUAL_PASSAGE_RESOLUTION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:PASSAGE_PAIRS.length,generate:generateCP014F07},
 {familyId:"F08",subtype:"DUAL_TERMINOLOGY_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP014_ADMIN_TERMS.length*4,generate:generateCP014F08},
 {familyId:"F09",subtype:"VOCABULARY_IN_CONTEXT",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_VOCABULARY_AUTHORITIES.length,generate:generateCP014F09},
 {familyId:"F10",subtype:"PASSAGE_SUPPORTED_STATEMENT",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_SUPPORT_AUTHORITIES.length,generate:generateCP014F10},
 {familyId:"F11",subtype:"CONTROLLED_ENGLISH_TO_PUNJABI_SENTENCE",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP014_TRANSLATION_AUTHORITIES.length,generate:generateCP014F11},
 {familyId:"F12",subtype:"CONTROLLED_PUNJABI_TO_ENGLISH_SENTENCE",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_TRANSLATION_AUTHORITIES.length,generate:generateCP014F12},
 {familyId:"F13",subtype:"MEANING_CHANGING_TRANSLATION_ERROR",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:errorSets.length*3,generate:generateCP014F13},
 // F14 is the hand-written everyday translation family in ../expansion.
 {familyId:"F15",subtype:"ENGLISH_WORD_TO_PUNJABI",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP014_WORDS.length,generate:generateCP014F15},
 {familyId:"F16",subtype:"PUNJABI_WORD_TO_ENGLISH",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_WORDS.length,generate:generateCP014F16},
 {familyId:"F17",subtype:"LOOKALIKE_ENGLISH_WORD",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP014_LOOKALIKES.length,generate:generateCP014F17},
] as const;

export function generateCP014Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){
 const eligible=CP014_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));
 const family=requestedFamilyId?CP014_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];
 if(!family)throw new Error(`Unknown CP014 family ${requestedFamilyId}`);
 if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);
 return family.generate(seed,difficulty);
}

export function getCP014BreadthReport(){
 const capacities=Object.fromEntries(CP014_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));
 return {
  passageCount:CP014_ALL_PASSAGES.length,
  passageQuestionAuthorities:CP014_ALL_PASSAGES.reduce((n,p)=>n+p.questions.length,0),
  administrativeAuthorities:CP014_ADMIN_TERMS.length,
  vocabularyAuthorities:CP014_VOCABULARY_AUTHORITIES.length,
  supportedStatementAuthorities:CP014_SUPPORT_AUTHORITIES.length,
  wordAuthorities:CP014_WORDS.length+CP014_LOOKALIKES.length,
  sentenceTranslationAuthorities:CP014_TRANSLATION_AUTHORITIES.length,
  totalAtomicAuthorities:CP014_ALL_PASSAGES.reduce((n,p)=>n+p.questions.length,0)+CP014_ADMIN_TERMS.length+CP014_VOCABULARY_AUTHORITIES.length+CP014_SUPPORT_AUTHORITIES.length+CP014_TRANSLATION_AUTHORITIES.length+CP014_WORDS.length+CP014_LOOKALIKES.length,
  totalSemanticCapacity:CP014_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),
  capacities
 };
}
