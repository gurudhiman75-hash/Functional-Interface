import { related } from "../../../../core/related";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { CP005_ADJECTIVES, CP005_ADVERBS, CP005_TYPE_OPTIONS } from "./CP005-authorities";

function norm(value: string): string { return value.normalize("NFC").trim(); }
function ordinal(seed: number, capacity: number): number { const n = Math.trunc(seed) - 1; return ((n % capacity) + capacity) % capacity; }
function variant(values: readonly string[], selector: number): string { return values[ordinal(selector + 1, values.length)]!; }
function unique(values: readonly string[]): string[] { return [...new Set(values.map(norm).filter(Boolean))]; }
function mark(sentence: string, target: string): string { return sentence.replace(target, `‘${target}’`); }

type Modifier = (typeof CP005_ADJECTIVES)[number] | (typeof CP005_ADVERBS)[number];
function sentenceChoices(row: Modifier) {
  const sentence = " " + row.sentence.replace(/[।?,!]/gu," ") + " ";
  const target = " " + row.target + " ";
  if (!sentence.includes(target)) throw Error("Modifier must be a complete span of the sentence");
  return unique(sentence.replace(target," ").split(/\s+/u));
}

function assemble(input: { seed:number; difficulty:PunjabiDifficulty; familyId:string; subtype:string; stem:string; correctAnswer:string; distractors:readonly string[]; explanation:string; authorityIds:readonly string[] }): PunjabiGeneratedQuestion {
  const rng = createRng(`CP005:${input.familyId}:${input.seed}`);
  const correct = norm(input.correctAnswer);
  const distractors = unique(input.distractors).filter((x) => x !== correct);
  if (distractors.length < 3) throw new Error(`CP005 ${input.familyId}: fewer than three distractors`);
  const selected = related(correct, input.stem, rng.shuffle(distractors));
  const options = rng.shuffle([correct, ...selected]);
  const semanticParts=[input.familyId,input.subtype,input.difficulty,norm(input.stem),correct,[...selected].sort().join("|"),[...input.authorityIds].sort().join(",")];
  const fingerprint = `CP005-${semanticHash(semanticParts)}${semanticHash(["SECONDARY",...semanticParts].reverse())}`;
  return { id:`PUN-001-CP005-${input.familyId}-${fingerprint}`, stem:norm(input.stem), options, correctIndex:options.indexOf(correct), explanation:norm(input.explanation), difficulty:input.difficulty, metadata:{ engine:"punjabi-v1", packageId:"PUN-001", cpId:"PUN-001-CP005", familyId:input.familyId, subtype:input.subtype, difficulty:input.difficulty, language:"pa-Guru", seed:input.seed, authorityIds:input.authorityIds, generatorRevision:"3.0.0-context-review", fingerprint, lifecycle:"REVIEW_ONLY" } };
}

function requireDifficulty(actual: PunjabiDifficulty, allowed: readonly PunjabiDifficulty[], id: string) { if (!allowed.includes(actual)) throw new Error(`CP005 ${id} does not support ${actual}`); }

const ADJECTIVE_ROLE_EXPLANATIONS: Record<string,string> = {
  "ਗੁਣ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ": "ਗੁਣ, ਰੰਗ, ਆਕਾਰ, ਸੁਆਦ ਜਾਂ ਅਵਸਥਾ ਦੱਸਦਾ ਹੈ",
  "ਸੰਖਿਆ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ": "ਗਿਣਤੀ ਜਾਂ ਕ੍ਰਮ ਦੱਸਦਾ ਹੈ",
  "ਪਰਿਮਾਣ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ": "ਮਾਤਰਾ ਜਾਂ ਮਾਪ ਦੱਸਦਾ ਹੈ",
  "ਨਿਸ਼ਚੇ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ": "ਕਿਸੇ ਖ਼ਾਸ ਨਾਂਵ ਵੱਲ ਸੰਕੇਤ ਕਰਦਾ ਹੈ",
  "ਪੜਨਾਂਵੀ ਵਿਸ਼ੇਸ਼ਣ": "ਪੜਨਾਂਵ ਵਜੋਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ ਨਾਂਵ ਦੀ ਵਿਸ਼ੇਸ਼ਤਾ ਦੱਸਦਾ ਹੈ",
};

// Narrow the requested function where another modifier is also present.
const adjectivePrompts:Readonly<Record<string,string>>={
 "ADJ-R003":"ਅੰਬ ਦਾ ਸੁਆਦ ਕਿਹੜਾ ਸ਼ਬਦ ਦੱਸਦਾ ਹੈ?",
 "ADJ-R016":"ਕਿਤਾਬ ਵੱਲ ਇਸ਼ਾਰਾ ਕਿਹੜਾ ਸ਼ਬਦ ਕਰਦਾ ਹੈ?",
 "ADJ-R017":"ਮੁੰਡੇ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।",
 "ADJ-R019":"ਕਿਹੜਾ ਸ਼ਬਦ ਵਿਦਿਆਰਥੀ ਦੀ ਪਛਾਣ ਉੱਤੇ ਜ਼ੋਰ ਦਿੰਦਾ ਹੈ?",
 "ADJ-R025":"ਕਿਹੜਾ ਸ਼ਬਦ ਦੱਸਦਾ ਹੈ ਕਿ ‘ਘਰ’ ਕਿਸ ਦਾ ਹੈ?",
 "ADJ-R132":"ਰੁੱਖ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?",
 "ADJ-R137":"ਕਿਹੜਾ ਸ਼ਬਦ ਕਲਮ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ?",
 "ADJ-R142":"‘ਵਿਦਿਆਰਥੀ’ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਪੜਨਾਂਵੀ ਵਿਸ਼ੇਸ਼ਣ ਆਇਆ ਹੈ?",
 "ADJ-R145":"‘ਮਨੁੱਖ’ ਨਾਲ ਵਰਤਿਆ ਪੜਨਾਂਵੀ ਵਿਸ਼ੇਸ਼ਣ ਚੁਣੋ।",
 "ADJ-R151":"ਸ਼ਹਿਰ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛਣ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?",
};
const adverbPrompts:Readonly<Record<string,string>>={
 KAAL:"ਕਿਰਿਆ ਦਾ ਸਮਾਂ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਚੁਣੋ।",
 ASTHAN:"ਕਿਹੜਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਥਾਂ ਜਾਂ ਦਿਸ਼ਾ ਦੱਸਦਾ ਹੈ?",
 DHANG:"ਕੰਮ ਦਾ ਢੰਗ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਚੁਣੋ।",
 PARIMAN:"ਮਾਤਰਾ ਜਾਂ ਤੀਬਰਤਾ ਦੱਸਣ ਵਾਲਾ ਪੂਰਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਪਛਾਣੋ।",
 SANKHYA:"ਕਿਹੜਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਗਿਣਤੀ ਜਾਂ ਵਾਰੀ ਦੱਸਦਾ ਹੈ?",
};

export function generateCP005F01(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Easy"],"F01"); const i=ordinal(seed,CP005_ADJECTIVES.length); const a=CP005_ADJECTIVES[i]!;
  const peers=sentenceChoices(a);
  return assemble({seed,difficulty,familyId:"F01",subtype:"ADJECTIVE_IDENTIFICATION",stem:adjectivePrompts[a.id]?`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ${adjectivePrompts[a.id]}`:variant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਵਿਸ਼ੇਸ਼ਣ ਜਾਂ ਵਿਸ਼ੇਸ਼ਣੀ ਵਾਕੰਸ਼ ਕਿਹੜਾ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚੋਂ ਵਿਸ਼ੇਸ਼ਣ ਪਛਾਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਨਾਂਵ ਦੀ ਵਿਸ਼ੇਸ਼ਤਾ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ ਜਾਂ ਵਾਕੰਸ਼ ਚੁਣੋ।`],i),correctAnswer:a.target,distractors:peers,explanation:`‘${a.target}’ ਵਿਸ਼ੇਸ਼ਣ ਹੈ ਕਿਉਂਕਿ ਇਹ ${a.meaningPa}`,authorityIds:[a.id]});
}

export function generateCP005F02(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Easy"],"F02"); const i=ordinal(seed,CP005_ADJECTIVES.length); const a=CP005_ADJECTIVES[i]!;
  return assemble({seed,difficulty,familyId:"F02",subtype:"ADJECTIVE_TYPE",stem:variant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਕਿਸ ਕਿਸਮ ਦਾ ਵਿਸ਼ੇਸ਼ਣ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਆਏ ਵਿਸ਼ੇਸ਼ਣ ‘${a.target}’ ਦਾ ਭੇਦ ਦੱਸੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਵਿਸ਼ੇਸ਼ਣ ‘${a.target}’ ਦੀ ਕਿਸਮ ਚੁਣੋ।`],i),correctAnswer:a.typePa,distractors:CP005_TYPE_OPTIONS.adjective,explanation:`‘${a.target}’ ${a.typePa} ਹੈ। ਇਹ ${a.meaningPa}`,authorityIds:[a.id]});
}

export function generateCP005F03(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Medium"],"F03"); const i=ordinal(seed,CP005_ADJECTIVES.length); const a=CP005_ADJECTIVES[i]!;
  const correct=`${a.typePa} — ${ADJECTIVE_ROLE_EXPLANATIONS[a.typePa]}`;
  const distractors=CP005_TYPE_OPTIONS.adjective.filter((type)=>type!==a.typePa).map((type)=>`${type} — ${ADJECTIVE_ROLE_EXPLANATIONS[type]}`);
  return assemble({seed,difficulty,familyId:"F03",subtype:"ADJECTIVE_TYPE_AND_FUNCTION",stem:variant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਦੀ ਕਿਸਮ ਅਤੇ ਕੰਮ ਦਾ ਸਹੀ ਜੋੜਾ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਦੀ ਸਹੀ ਵਿਆਕਰਨਕ ਪਛਾਣ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਦਾ ਸਹੀ ਭੇਦ ਅਤੇ ਕੰਮ ਦੱਸਣ ਵਾਲਾ ਵਿਕਲਪ ਚੁਣੋ।`],i),correctAnswer:correct,distractors,explanation:`‘${a.target}’ ${a.typePa} ਹੈ, ਕਿਉਂਕਿ ਇਹ ${a.meaningPa}`,authorityIds:[a.id]});
}

export function generateCP005F04(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Easy"],"F04"); const i=ordinal(seed,CP005_ADVERBS.length); const a=CP005_ADVERBS[i]!;
  const peers=sentenceChoices(a);
  return assemble({seed,difficulty,familyId:"F04",subtype:"ADVERB_IDENTIFICATION",stem:`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ${adverbPrompts[a.type]}`,correctAnswer:a.target,distractors:peers,explanation:`‘${a.target}’ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ਹੈ ਕਿਉਂਕਿ ਇਹ ${a.meaningPa}`,authorityIds:[a.id]});
}

export function generateCP005F05(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Medium"],"F05"); const i=ordinal(seed,CP005_ADVERBS.length); const a=CP005_ADVERBS[i]!;
  return assemble({seed,difficulty,familyId:"F05",subtype:"ADVERB_TYPE",stem:variant([`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ਕਿਸ ਕਿਸਮ ਦਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ਹੈ?`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਆਏ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ‘${a.target}’ ਦਾ ਭੇਦ ਚੁਣੋ।`,`“${a.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ‘${a.target}’ ਦੀ ਕਿਸਮ ਪਛਾਣੋ।`],i),correctAnswer:a.typePa,distractors:CP005_TYPE_OPTIONS.adverb,explanation:`‘${a.target}’ ${a.typePa} ਹੈ। ਇਹ ${a.meaningPa}`,authorityIds:[a.id]});
}

function pairAuthorities(seed:number, capacity=CP005_ADJECTIVES.length*CP005_ADVERBS.length) {
  const rank=ordinal(seed,capacity); const ai=Math.floor(rank/CP005_ADVERBS.length); const vi=rank%CP005_ADVERBS.length;
  return { a:CP005_ADJECTIVES[ai]!, v:CP005_ADVERBS[vi]!, rank };
}

// Enumerate distinct pairs around a circle without ever pairing a row with itself.
function twoOf(rows: readonly Modifier[], i: number): [Modifier,Modifier] {
  const start = i % rows.length;
  const offset = 1 + Math.floor(i / rows.length);
  return [rows[start]!,rows[(start+offset)%rows.length]!];
}
function describe(row: Modifier) {
  return `‘${row.target}’ ${row.typePa} ਹੈ ਕਿਉਂਕਿ ਇਹ ${row.meaningPa}`;
}
function questionPair(first: Modifier, second: Modifier, instruction: string) {
  return `ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${mark(first.sentence,first.target)}\n2. ${mark(second.sentence,second.target)}\n${instruction}`;
}
export function generateCP005F06(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Medium"],"F06");
  const {rank}=pairAuthorities(seed);
  const i=Math.floor(rank/4);
  // A permutation within each block avoids tying the key to the stem wording.
  const kind=(rank + (i*17 + Math.floor(i/7)) % 4)%4;
  const a=CP005_ADJECTIVES[i%CP005_ADJECTIVES.length]!;
  const v=CP005_ADVERBS[i%CP005_ADVERBS.length]!;
  const [first,second] = kind===0 ? [a,v] as const : kind===1 ? [v,a] as const :
    kind===2 ? twoOf(CP005_ADJECTIVES,i) : twoOf(CP005_ADVERBS,i);
  const choices=["ਪਹਿਲਾ ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ","ਪਹਿਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ, ਦੂਜਾ ਵਿਸ਼ੇਸ਼ਣ","ਦੋਵੇਂ ਵਿਸ਼ੇਸ਼ਣ","ਦੋਵੇਂ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ"];
  return assemble({seed,difficulty,familyId:"F06",subtype:"ADJECTIVE_ADVERB_DISCRIMINATION",
    stem:questionPair(first,second,variant(["ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ਚਿੰਨ੍ਹਿਤ ਸ਼ਬਦਾਂ ਦੀ ਪਛਾਣ ਕਰੋ।","ਚਿੰਨ੍ਹਿਤ ਸ਼ਬਦ ਵਿਸ਼ੇਸ਼ਣ ਹਨ ਜਾਂ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ?"],i)),
    correctAnswer:choices[kind]!,distractors:choices,explanation:`${describe(first)}\n${describe(second)}`,authorityIds:[first.id,second.id]});
}

export function generateCP005F07(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Hard"],"F07"); const {a,v,rank}=pairAuthorities(seed);
  const wrongAdj=CP005_TYPE_OPTIONS.adjective.filter((x)=>x!==a.typePa)[ordinal(rank,4)]!;
  const wrongAdvOptions=CP005_TYPE_OPTIONS.adverb.filter((x)=>x!==v.typePa); const wrongAdv=wrongAdvOptions[ordinal(rank+1,wrongAdvOptions.length)]!;
  const reverse = createRng(`CP005:order:${rank}`).shuffle([true,false])[0];
  const first=reverse?v:a, second=reverse?a:v;
  const label=(adj:string,adv:string)=>reverse?`${adv} — ${adj}`: `${adj} — ${adv}`;
  return assemble({seed,difficulty,familyId:"F07",subtype:"DUAL_SUBTYPE_CLASSIFICATION",
    stem:questionPair(first,second,variant(["ਚਿੰਨ੍ਹਿਤ ਸ਼ਬਦਾਂ ਦੇ ਭੇਦ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।","ਪਹਿਲੇ ਤੇ ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਚਿੰਨ੍ਹਿਤ ਸ਼ਬਦ ਕਿਸ ਕਿਸਮ ਦੇ ਹਨ?"],rank)),
    correctAnswer:label(a.typePa,v.typePa),distractors:[label(wrongAdj,v.typePa),label(a.typePa,wrongAdv),label(wrongAdj,wrongAdv)],
    explanation:`${describe(first)}\n${describe(second)}`,authorityIds:[first.id,second.id]});
}

export function generateCP005F08(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
  requireDifficulty(difficulty,["Hard"],"F08");
  const rank=ordinal(seed,CP005_ADJECTIVES.length*CP005_ADVERBS.length*4); const pairRank=Math.floor(rank/4); const pattern=(rank+pairRank+Math.floor(pairRank/7))%4; const ai=Math.floor(pairRank/CP005_ADVERBS.length); const vi=pairRank%CP005_ADVERBS.length; const a=CP005_ADJECTIVES[ai]!; const v=CP005_ADVERBS[vi]!;
  const statement1True=pattern===0||pattern===1; const statement2True=pattern===0||pattern===2;
  const wrongAdj=CP005_TYPE_OPTIONS.adjective.filter((x)=>x!==a.typePa)[ordinal(pairRank,4)]!;
  const wrongAdvOptions=CP005_TYPE_OPTIONS.adverb.filter((x)=>x!==v.typePa); const wrongAdv=wrongAdvOptions[ordinal(pairRank+1,wrongAdvOptions.length)]!;
  const label1=statement1True?a.typePa:wrongAdj; const label2=statement2True?v.typePa:wrongAdv;
  const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
  const correctAnswer=verdicts[pattern]!;
  const stem=variant([`ਵਾਕ 1: ${mark(a.sentence,a.target)}\nਕਥਨ 1: ਇਸ ਵਾਕ ਵਿੱਚ ‘${a.target}’ ${label1} ਹੈ।\nਵਾਕ 2: ${mark(v.sentence,v.target)}\nਕਥਨ 2: ਇਸ ਵਾਕ ਵਿੱਚ ‘${v.target}’ ${label2} ਹੈ।\nਦੋਵੇਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`,`ਵਾਕ 1: ${mark(a.sentence,a.target)}\nਕਥਨ 1: ‘${a.target}’ ${label1} ਹੈ।\nਵਾਕ 2: ${mark(v.sentence,v.target)}\nਕਥਨ 2: ‘${v.target}’ ${label2} ਹੈ।\nਵਾਕਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰ ਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।`],pairRank);
  const explanation=`ਕਥਨ 1 ${statement1True?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${describe(a)}\nਕਥਨ 2 ${statement2True?"ਸਹੀ":"ਗ਼ਲਤ"} ਹੈ। ${describe(v)}`;
  return assemble({seed,difficulty,familyId:"F08",subtype:"CONTEXTUAL_STATEMENT_VERIFICATION",stem,correctAnswer,distractors:verdicts,explanation,authorityIds:[a.id,v.id]});
}

export const CP005_FAMILIES: readonly PunjabiQuestionFamilyDefinition[] = [
  {familyId:"F01",subtype:"ADJECTIVE_IDENTIFICATION",name:"Adjective identification",targetDifficulties:["Easy"],generate:generateCP005F01},
  {familyId:"F02",subtype:"ADJECTIVE_TYPE",name:"Adjective type",targetDifficulties:["Easy"],generate:generateCP005F02},
  {familyId:"F03",subtype:"ADJECTIVE_TYPE_AND_FUNCTION",name:"Adjective type and function",targetDifficulties:["Medium"],generate:generateCP005F03},
  {familyId:"F04",subtype:"ADVERB_IDENTIFICATION",name:"Adverb identification",targetDifficulties:["Easy"],generate:generateCP005F04},
  {familyId:"F05",subtype:"ADVERB_TYPE",name:"Adverb type",targetDifficulties:["Medium"],generate:generateCP005F05},
  {familyId:"F06",subtype:"ADJECTIVE_ADVERB_DISCRIMINATION",name:"Adjective/adverb discrimination",targetDifficulties:["Medium"],generate:generateCP005F06},
  {familyId:"F07",subtype:"DUAL_SUBTYPE_CLASSIFICATION",name:"Dual subtype classification",targetDifficulties:["Hard"],generate:generateCP005F07},
  {familyId:"F08",subtype:"CONTEXTUAL_STATEMENT_VERIFICATION",name:"Contextual statement verification",targetDifficulties:["Hard"],generate:generateCP005F08},
];

export function getCP005BreadthReport() { const a=CP005_ADJECTIVES.length,v=CP005_ADVERBS.length; const capacities={F01:a,F02:a,F03:a,F04:v,F05:v,F06:a*v,F07:a*v,F08:a*v*4}; return { adjectiveAuthorities:a, adverbAuthorities:v, totalAtomicAuthorities:a+v, familyCount:CP005_FAMILIES.length, capacities, totalSemanticCapacity:Object.values(capacities).reduce((sum,n)=>sum+n,0) }; }
