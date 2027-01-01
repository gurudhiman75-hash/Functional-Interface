import { related } from "../../../../core/related";
import { carriedReferences, rootReferences } from "./replay";
import { senses } from "./meaning";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty,PunjabiGeneratedQuestion } from "../../../../core/types";
import {
 CP008_AFFIX_AUTHORITIES,CP008_DERIVATION_AUTHORITIES,CP008_PREFIX_AFFIXES,CP008_PREFIX_DERIVATIONS,
 CP008_PREFIX_WORDS,CP008_SUFFIX_AFFIXES,CP008_SUFFIX_DERIVATIONS,CP008_SUFFIX_WORDS,CP008_WORD_AUTHORITIES,
 type CP008AffixAuthority,type CP008DerivationAuthority,type CP008WordAuthority
} from "./CP008-authorities";

function norm(v:string){return v.normalize("NFC").trim();}
function ord(seed:number,cap:number){const n=Math.trunc(seed)-1;return ((n%cap)+cap)%cap;}
function uniq(v:readonly string[]){return [...new Set(v.map(norm).filter(Boolean))];}
function pickVariant(v:readonly string[],s:number){return v[ord(s+1,v.length)]!;}
function requireDiff(actual:PunjabiDifficulty,allowed:readonly PunjabiDifficulty[],id:string){if(!allowed.includes(actual))throw new Error(`CP008 ${id} does not support ${actual}`);}
function affixById(id:string){const a=CP008_AFFIX_AUTHORITIES.find(x=>x.id===id);if(!a)throw new Error(`Unknown CP008 affix ${id}`);return a;}
function assemble(input:{seed:number;difficulty:PunjabiDifficulty;familyId:string;subtype:string;stem:string;correctAnswer:string;distractors:readonly string[];explanation:string;authorityIds:readonly string[]}):PunjabiGeneratedQuestion{
 const rng=createRng(`CP008-RETROFIT:${input.familyId}:${input.seed}`);const correct=norm(input.correctAnswer);const ds=uniq(input.distractors).filter(x=>x!==correct);
 if(ds.length<3)throw new Error(`CP008 ${input.familyId}: fewer than three distractors`);
 const selected=related(correct, input.stem, rng.shuffle(ds)),options=rng.shuffle([correct,...selected]);
 // Only the historical identity uses the former distractor labels.
 const identityOptions=["F01","F02","F07"].includes(input.familyId)
  ? selected.map(x=>x.split(" — ").map(part=>part==="ਪੜ"?"ਹਰ":part==="ਆਵਟ"?"ਵਟ":part).join(" — "))
  : selected;
 const parts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...identityOptions].sort().join("|"),[...input.authorityIds].sort().join(",")];
 let fingerprint=`CP008-${semanticHash(parts)}${semanticHash(["SECONDARY",...parts].reverse())}`;
 const original=input.seed>=1&&input.seed<=63
  ? rootReferences.get(input.familyId+":"+input.authorityIds[1]) : undefined;
 const ref=original ?? carriedReferences.get(input.familyId+":"+input.seed+":"+input.authorityIds.join(", "));
 if(ref&&ref.answer===correct){
  fingerprint=ref.fingerprint;
  const at=options.indexOf(correct);
  options[at]=options[ref.index]!;
  options[ref.index]=correct;
 }
 return{id:`PUN-001-CP008-${input.familyId}-${fingerprint}`,stem:norm(input.stem),options,correctIndex:options.indexOf(correct),explanation:norm(input.explanation),difficulty:input.difficulty,metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId:"PUN-001-CP008",familyId:input.familyId,subtype:input.subtype,difficulty:input.difficulty,language:"pa-Guru",seed:input.seed,authorityIds:input.authorityIds,generatorRevision:"2.1.0-affix-review",fingerprint,lifecycle:"REVIEW_ONLY"}};
}
function affixDistractors(a:CP008AffixAuthority){return (a.type==="PREFIX"?CP008_PREFIX_AFFIXES:CP008_SUFFIX_AFFIXES).filter(x=>x.id!==a.id).map(x=>x.affix);}
// Do not offer a rival with the same visible boundary (e.g. ਦੁ / ਦੁਰ).
function matchesEdge(word:string,affix:string,prefix:boolean){
 return prefix ? word.startsWith(affix) : word.endsWith(affix);
}
// Keep the original choice pools for pre-expansion slots.
const initialWords=CP008_WORD_AUTHORITIES.slice(0,371);
const initialRoots=CP008_DERIVATION_AUTHORITIES.slice(0,126);
function rootPool(d:CP008DerivationAuthority){
 return initialRoots.includes(d)?initialRoots:CP008_DERIVATION_AUTHORITIES;
}
function wordDistractors(w:CP008WordAuthority){return (initialWords.includes(w)?initialWords:CP008_WORD_AUTHORITIES).filter(x=>x.type===w.type&&x.affixId!==w.affixId&&x.derived!==w.derived&&!matchesEdge(x.derived,w.affix,w.type==="PREFIX")).map(x=>x.derived);}
function rootDistractors(d:CP008DerivationAuthority){return rootPool(d).filter(x=>x.type===d.type&&x.id!==d.id).map(x=>x.root);}
function analysis(d:CP008DerivationAuthority){return d.type==="PREFIX"?`${d.affix} + ${d.root}`:`${d.root} + ${d.affix}`;}
function analysisDistractors(d:CP008DerivationAuthority){
 const pool=rootPool(d).filter(x=>x.type===d.type&&x.affix!==d.affix&&x.root!==d.root);
 const other=pool[CP008_DERIVATION_AUTHORITIES.indexOf(d)%pool.length]!;
 return [analysis({...d,root:other.root}),analysis({...d,affix:other.affix}),analysis(other)];
}
function explainRoot(d:CP008DerivationAuthority){
 const position=d.type==="PREFIX"?"ਪਹਿਲਾਂ":"ਪਿੱਛੋਂ";
 return `${analysis(d)} = ${d.derived}। ‘${d.root}’ ਤੋਂ ${position} ‘${d.affix}’ ਜੋੜਿਆ ਗਿਆ ਹੈ।`;
}
const noteCache=new Map<string,string>();
function affixNote(w:CP008WordAuthority,a:CP008AffixAuthority){
 const cached=noteCache.get(w.id);
 if(cached)return cached;
 const note=describeAffix(w,a);
 noteCache.set(w.id,note);
 return note;
}
function describeAffix(w:CP008WordAuthority,a:CP008AffixAuthority){
 const derivation=CP008_DERIVATION_AUTHORITIES.find(d=>d.derived===w.derived && d.affixId===a.id);
 if(derivation)return explainRoot(derivation);
 if(a.affix==="ਆਵਟ")return `‘${w.derived}’ ਦੇ ਅੰਤ ਵਿੱਚ ਕੰਨੇ ਨਾਲ ‘ਵਟ’ ਜੁੜਿਆ ਹੈ। ਇਸ ਪੂਰੇ ਪਿਛੇਤਰ ਨੂੰ ‘ਆਵਟ’ ਲਿਖਦੇ ਹਨ।`;
 const example=CP008_WORD_AUTHORITIES.find(x=>x.affixId===a.id&&x.derived!==w.derived);
 return example?`${w.explanationPa} ਇਹੀ ${a.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ"} ‘${example.derived}’ ਵਿੱਚ ਵੀ ਹੈ।`:w.explanationPa;
}

export function generateCP008F01(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F01");const i=ord(seed,CP008_PREFIX_WORDS.length),w=CP008_PREFIX_WORDS[i]!,a=affixById(w.affixId);
 return assemble({seed,difficulty,familyId:"F01",subtype:"PREFIX_IDENTIFICATION",stem:pickVariant([`‘${w.derived}’ ਸ਼ਬਦ ਵਿੱਚ ਅਗੇਤਰ ਕਿਹੜਾ ਹੈ?`,`ਸ਼ਬਦ ‘${w.derived}’ ਵਿੱਚ ਵਰਤਿਆ ਅਗੇਤਰ ਪਛਾਣੋ।`,`‘${w.derived}’ ਦੀ ਰਚਨਾ ਵਿੱਚ ਕਿਹੜਾ ਅਗੇਤਰ ਵਰਤਿਆ ਗਿਆ ਹੈ?`],i),correctAnswer:w.affix,distractors:affixDistractors(a),explanation:affixNote(w,a),authorityIds:[a.id,w.id]});
}
export function generateCP008F02(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F02");const i=ord(seed,CP008_SUFFIX_WORDS.length),w=CP008_SUFFIX_WORDS[i]!,a=affixById(w.affixId);
 return assemble({seed,difficulty,familyId:"F02",subtype:"SUFFIX_IDENTIFICATION",stem:pickVariant([`‘${w.derived}’ ਸ਼ਬਦ ਵਿੱਚ ਪਿਛੇਤਰ ਕਿਹੜਾ ਹੈ?`,`ਸ਼ਬਦ ‘${w.derived}’ ਵਿੱਚ ਵਰਤਿਆ ਪਿਛੇਤਰ ਪਛਾਣੋ।`,`‘${w.derived}’ ਦੀ ਰਚਨਾ ਵਿੱਚ ਕਿਹੜਾ ਪਿਛੇਤਰ ਵਰਤਿਆ ਗਿਆ ਹੈ?`],i),correctAnswer:w.affix,distractors:affixDistractors(a),explanation:affixNote(w,a),authorityIds:[a.id,w.id]});
}
export function generateCP008F03(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F03");const i=ord(seed,CP008_DERIVATION_AUTHORITIES.length),d=CP008_DERIVATION_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F03",subtype:"ROOT_RECOVERY",stem:pickVariant([`‘${d.derived}’ ਦਾ ਮੂਲ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,`‘${d.derived}’ ਵਿੱਚੋਂ ${d.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ"} ਵੱਖ ਕਰਨ ’ਤੇ ਮੂਲ ਸ਼ਬਦ ਕਿਹੜਾ ਮਿਲਦਾ ਹੈ?`,`ਸ਼ਬਦ-ਰਚਨਾ ਅਨੁਸਾਰ ‘${d.derived}’ ਦਾ ਮੂਲ ਅੰਗ ਚੁਣੋ।`],i),correctAnswer:d.root,distractors:rootDistractors(d),explanation:`‘${d.derived}’ ਵਿੱਚੋਂ ${d.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ"} ‘${d.affix}’ ਵੱਖ ਕਰਨ ਨਾਲ ਮੂਲ ਸ਼ਬਦ ‘${d.root}’ ਮਿਲਦਾ ਹੈ।`,authorityIds:[d.affixId,d.id]});
}
// Prefer grammatically comparable alternatives (people, properties, places,
// actions and so on). The indices below are one-based F04 seeds.
const meaningGroups=[
 [1,2,13,19,20,24,27,29,38,60,61,63,66,67,69],
 [3,9,10,17,25,26,31,33,35,36,39,40,42,43,44,45,46,51,55,59,64,68],
 [4,6,8,22,30,32,37,47,48,53,54,56,62],
 [5,7,12,18,23,28,34,52],
 [11,14,15,21,41,49,50,58,65],
 [16,23,57,7,26],
];
function meaningPeers(i:number){
 const group=meaningGroups.find(g=>g.includes(i+1))!;
 return group.filter(n=>n!==i+1).map(n=>senses[n-1]![1]);
}

export function generateCP008F04(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F04");const i=ord(seed,CP008_AFFIX_AUTHORITIES.length),a=CP008_AFFIX_AUTHORITIES[i]!;
 const [example,meaning]=senses[i]!;
 const word=CP008_WORD_AUTHORITIES.find(x=>x.affixId===a.id&&x.derived===example)!;
 const name=a.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ";
 const alternatives=meaningPeers(i);
 return assemble({seed,difficulty,familyId:"F04",subtype:"AFFIX_FUNCTION",
  stem:`‘${a.affix}’ ${name} ਨਾਲ ਬਣੇ ਸ਼ਬਦ ‘${example}’ ਦਾ ਕੀ ਅਰਥ ਹੈ?`,
  correctAnswer:meaning,distractors:alternatives,explanation:`‘${example}’ ਦਾ ਅਰਥ ਹੈ ‘${meaning}’। ${affixNote(word,a)}`,authorityIds:[a.id,word.id]});
}
export function generateCP008F05(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Easy"],"F05");
 const w=CP008_WORD_AUTHORITIES[ord(seed,CP008_WORD_AUTHORITIES.length)]!,a=affixById(w.affixId);
 const name=a.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ";
 // Use one direct question and a chain of comparisons. Never ask the same
 // comparison with the two words reversed.
 const group=CP008_WORD_AUTHORITIES.filter(x=>x.affixId===a.id);
 const prior=group[group.indexOf(w)-1];
 const stem=prior
  ? `‘${prior.derived}’ ਵਾਲਾ ${name} ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਵਿੱਚ ਵਰਤਿਆ ਗਿਆ ਹੈ?`
  : `‘${a.affix}’ ${name} ਨਾਲ ਬਣਿਆ ਸ਼ਬਦ ਚੁਣੋ।`;
 const clue=prior ? `‘${prior.derived}’ ਅਤੇ ‘${w.derived}’ ਦਾ ਸਾਂਝਾ ${name} ‘${a.affix}’ ਹੈ। ` : "";
 return assemble({seed,difficulty,familyId:"F05",subtype:"VALID_AFFIX_WORD",stem,
  correctAnswer:w.derived,distractors:wordDistractors(w),
  explanation:prior&&!CP008_DERIVATION_AUTHORITIES.some(d=>d.derived===w.derived) ? clue.trim() : clue+affixNote(w,a),authorityIds:[a.id,w.id,...(prior?[prior.id]:[])]});
}
export function generateCP008F06(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Medium"],"F06");const i=ord(seed,CP008_DERIVATION_AUTHORITIES.length),d=CP008_DERIVATION_AUTHORITIES[i]!;
 return assemble({seed,difficulty,familyId:"F06",subtype:"FORMATION_ANALYSIS",stem:pickVariant([`‘${d.derived}’ ਦਾ ਸਹੀ ਸ਼ਬਦ-ਨਿਖੇੜ ਕਿਹੜਾ ਹੈ?`,`‘${d.derived}’ ਦੀ ਬਣਤਰ ਨੂੰ ਸਹੀ ਤਰ੍ਹਾਂ ਵੱਖ ਕਰਕੇ ਦਰਸਾਉਣ ਵਾਲਾ ਵਿਕਲਪ ਚੁਣੋ।`,`‘${d.derived}’ ਵਿੱਚ ਮੂਲ ਸ਼ਬਦ ਅਤੇ ${d.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ"} ਦੀ ਸਹੀ ਵੰਡ ਕਿਹੜੀ ਹੈ?`],i),correctAnswer:analysis(d),distractors:analysisDistractors(d),explanation:explainRoot(d),authorityIds:[d.affixId,d.id]});
}
// The first 205 × 166 saved ranks must still select the same word slots.
// Append the two new rectangles after that block.
const legacyPairs=205*166;
const suffixGrowth=CP008_SUFFIX_WORDS.length-166;
const prefixStart=legacyPairs+205*suffixGrowth;
export function affixPairSeed(i:number,j:number){
 if(i>=205)return 1+prefixStart+(i-205)*CP008_SUFFIX_WORDS.length+j;
 if(j>=166)return 1+legacyPairs+i*suffixGrowth+j-166;
 return 1+i*166+j;
}
function pairAt(r:number){
 const [start,width,first,second]=r<legacyPairs?[0,166,0,0] as const:
  r<prefixStart?[legacyPairs,suffixGrowth,0,166] as const:
  [prefixStart,CP008_SUFFIX_WORDS.length,205,0] as const;
 return [CP008_PREFIX_WORDS[first+Math.floor((r-start)/width)]!,
  CP008_SUFFIX_WORDS[second+(r-start)%width]!] as const;
}
export function generateCP008F07(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F07");
 const r=ord(seed,CP008_PREFIX_WORDS.length*CP008_SUFFIX_WORDS.length);
 const [p,s]=pairAt(r);
 const prefixes=CP008_PREFIX_AFFIXES.filter(x=>x.affix!==p.affix);
 const suffixes=CP008_SUFFIX_AFFIXES.filter(x=>x.affix!==s.affix);
 const altP=prefixes[r%prefixes.length]!.affix,altS=suffixes[r%suffixes.length]!.affix;
 const combos=[`${altP} — ${s.affix}`,`${p.affix} — ${altS}`,`${altP} — ${altS}`];
 return assemble({seed,difficulty,familyId:"F07",subtype:"DUAL_AFFIX_DIAGNOSIS",
  stem:pickVariant([`‘${p.derived}’ ਦਾ ਅਗੇਤਰ ਅਤੇ ‘${s.derived}’ ਦਾ ਪਿਛੇਤਰ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
   `‘${p.derived}’ ਵਿੱਚ ਅਗੇਤਰ ਅਤੇ ‘${s.derived}’ ਵਿੱਚ ਪਿਛੇਤਰ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`],r),
  correctAnswer:`${p.affix} — ${s.affix}`,distractors:combos,
  explanation:`${affixNote(p,affixById(p.affixId))}\n${affixNote(s,affixById(s.affixId))}`,
  authorityIds:[p.affixId,p.id,s.affixId,s.id]});
}
const VERDICTS=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
function wrongAffix(a:CP008AffixAuthority,index:number){
 const pool=(a.type==="PREFIX"?CP008_PREFIX_AFFIXES:CP008_SUFFIX_AFFIXES).filter(x=>x.id!==a.id);
 return pool[index%pool.length]!.affix;
}
// Preserve the original 990 pair slots. One additional pass covers both
// new root lists without taking another Cartesian product.
const rootPairs: [CP008DerivationAuthority,CP008DerivationAuthority][]=[];
for(const p of CP008_PREFIX_DERIVATIONS.slice(0,33))
 for(const s of CP008_SUFFIX_DERIVATIONS.slice(0,30)) rootPairs.push([p,s]);
function appendPairs(p:readonly CP008DerivationAuthority[],s:readonly CP008DerivationAuthority[]){
 for(let i=0;i<Math.max(p.length,s.length);i++)rootPairs.push([p[i%p.length]!,s[i%s.length]!]);
}
appendPairs(CP008_PREFIX_DERIVATIONS.slice(33,66),CP008_SUFFIX_DERIVATIONS.slice(30,60));
appendPairs(CP008_PREFIX_DERIVATIONS.slice(66),CP008_SUFFIX_DERIVATIONS.slice(60));

export function generateCP008F08(seed:number,difficulty:PunjabiDifficulty){
 requireDiff(difficulty,["Hard"],"F08");
 const r=ord(seed,rootPairs.length*4),pattern=r%4,pair=Math.floor(r/4),[p,s]=rootPairs[pair]!;
 const pa=affixById(p.affixId),sa=affixById(s.affixId),t1=pattern===0||pattern===1,t2=pattern===0||pattern===2;
 const claim1=`‘${p.derived}’ = ‘${t1?p.affix:wrongAffix(pa,pair)}’ + ‘${p.root}’।`,claim2=`‘${s.derived}’ = ‘${s.root}’ + ‘${t2?s.affix:wrongAffix(sa,Math.floor(pair/30)+pair)}’।`,correct=VERDICTS[pattern]!;
 return assemble({seed,difficulty,familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",stem:pickVariant([`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਸ਼ਬਦ-ਨਿਖੇੜਾਂ ਨੂੰ ਪਰਖ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਕਥਨ 1: ${claim1}\nਕਥਨ 2: ${claim2}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਕਿਹੜਾ ਵਿਕਲਪ ਸਹੀ ਹੈ?`],r),correctAnswer:correct,distractors:VERDICTS,explanation:`ਕਥਨ 1 ${t1?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${analysis(p)} = ${p.derived}।\nਕਥਨ 2 ${t2?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${analysis(s)} = ${s.derived}।`,authorityIds:[p.affixId,p.id,s.affixId,s.id]});
}
export const CP008_FAMILIES=[
 {familyId:"F01",subtype:"PREFIX_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP008_PREFIX_WORDS.length,generate:generateCP008F01},
 {familyId:"F02",subtype:"SUFFIX_IDENTIFICATION",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP008_SUFFIX_WORDS.length,generate:generateCP008F02},
 {familyId:"F03",subtype:"ROOT_RECOVERY",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP008_DERIVATION_AUTHORITIES.length,generate:generateCP008F03},
 {familyId:"F04",subtype:"AFFIX_FUNCTION",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP008_AFFIX_AUTHORITIES.length,generate:generateCP008F04},
 {familyId:"F05",subtype:"VALID_AFFIX_WORD",targetDifficulties:["Easy"] as PunjabiDifficulty[],semanticCapacity:CP008_WORD_AUTHORITIES.length,generate:generateCP008F05},
 {familyId:"F06",subtype:"FORMATION_ANALYSIS",targetDifficulties:["Medium"] as PunjabiDifficulty[],semanticCapacity:CP008_DERIVATION_AUTHORITIES.length,generate:generateCP008F06},
 {familyId:"F07",subtype:"DUAL_AFFIX_DIAGNOSIS",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:CP008_PREFIX_WORDS.length*CP008_SUFFIX_WORDS.length,generate:generateCP008F07},
 {familyId:"F08",subtype:"DUAL_STATEMENT_VERIFICATION",targetDifficulties:["Hard"] as PunjabiDifficulty[],semanticCapacity:rootPairs.length*4,generate:generateCP008F08},
] as const;
export function generateCP008Question(seed:number,difficulty:PunjabiDifficulty="Medium",requestedFamilyId?:string){const eligible=CP008_FAMILIES.filter(f=>f.targetDifficulties.includes(difficulty));const family=requestedFamilyId?CP008_FAMILIES.find(f=>f.familyId===requestedFamilyId):eligible[ord(seed,eligible.length)];if(!family)throw new Error(`Unknown CP008 family ${requestedFamilyId}`);if(!family.targetDifficulties.includes(difficulty))throw new Error(`${family.familyId} does not support ${difficulty}`);return family.generate(seed,difficulty);}
export function getCP008BreadthReport(){const capacities=Object.fromEntries(CP008_FAMILIES.map(f=>[f.familyId,f.semanticCapacity]));return{affixConcepts:CP008_AFFIX_AUTHORITIES.length,wordMembershipAuthorities:CP008_WORD_AUTHORITIES.length,rootDerivationAuthorities:CP008_DERIVATION_AUTHORITIES.length,prefixWords:CP008_PREFIX_WORDS.length,suffixWords:CP008_SUFFIX_WORDS.length,prefixRoots:CP008_PREFIX_DERIVATIONS.length,suffixRoots:CP008_SUFFIX_DERIVATIONS.length,totalAtomicAuthorities:CP008_AFFIX_AUTHORITIES.length+CP008_WORD_AUTHORITIES.length+CP008_DERIVATION_AUTHORITIES.length,totalSemanticCapacity:CP008_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0),capacities};}

// Visit both sides of a pairing before reusing them. The steps are coprime
// to the respective capacities. F08 changes verdict only after a full pass.
export function affixRank(id:string,size:number,start:number,offset:number){
 if(id==="F07"){
  const width=CP008_SUFFIX_WORDS.length;
  const index=(start+offset*(width+1))%size;
  return affixPairSeed(Math.floor(index/width),index%width);
 }
 if(id==="F08"){
  const count=size/4, pass=Math.floor(offset/count), i=offset%count;
  const pair=(start+31*i)%count;
  return 1+4*pair+(i+pass+start)%4;
 }
 return 1+(start+offset*37)%size;
}
