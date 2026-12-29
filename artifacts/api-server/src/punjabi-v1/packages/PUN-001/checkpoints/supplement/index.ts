import { cp022 } from "./cp022";
import { events, ability, motion } from "./cp022-data";
import { cp021, extraForms } from "./cp021";
import { data } from "./cp021-data";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { grammar } from "./examples";

const titles = [
  "ਗੁਰਮੁਖੀ ਲਿਪੀ, ਲਗਾਂ ਤੇ ਲਗਾਖਰ", "ਸ਼ੁੱਧ-ਅਸ਼ੁੱਧ", "ਨਾਂਵ ਤੇ ਪੜਨਾਂਵ", "ਲਿੰਗ ਤੇ ਵਚਨ",
  "ਵਿਸ਼ੇਸ਼ਣ ਤੇ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ", "ਕਿਰਿਆ ਤੇ ਕਾਲ", "ਕਾਰਕ, ਸੰਬੰਧਕ, ਯੋਜਕ ਤੇ ਵਿਸਮਿਕ", "ਅਗੇਤਰ, ਪਿਛੇਤਰ ਤੇ ਸ਼ਬਦ-ਰਚਨਾ",
  "ਸਮਾਨਾਰਥਕ ਤੇ ਵਿਰੋਧੀ ਸ਼ਬਦ", "ਬਹੁਤੇ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ", "ਮੁਹਾਵਰੇ", "ਅਖਾਣ",
  "ਵਾਕ-ਵਟਾਂਦਰਾ ਤੇ ਸ਼ੁੱਧੀ", "ਪਾਠ-ਬੋਧ, ਦਫ਼ਤਰੀ ਸ਼ਬਦਾਵਲੀ ਤੇ ਅਨੁਵਾਦ",
  "ਗਿਣਤੀ, ਭਿੰਨਾਂ ਤੇ ਦੇਸੀ ਮਹੀਨੇ", "ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ", "ਭਾਸ਼ਾ, ਉਪਭਾਸ਼ਾਵਾਂ ਤੇ ਧੁਨੀ ਵਿਗਿਆਨ", "ਗੁਰਬਾਣੀ ਤੇ ਵਿਆਕਰਨ", "ਸਮਰੂਪੀ ਭਿੰਨਾਰਥਕ ਸ਼ਬਦ", "ਤਤਸਮ, ਤਦਭਵ, ਦੇਸੀ ਤੇ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ",
  "ਸੰਧੀ ਤੇ ਸਮਾਸ", "ਵਾਚ ਤੇ ਵਾਚ ਬਦਲੀ", "ਬਹੁਅਰਥਕ ਸ਼ਬਦ",
];
const code = (n: number) => "PUN-001-CP" + String(n).padStart(3, "0");
export const cpTitles = Object.fromEntries(titles.map((title, i) => [code(i+1), title]));
const topics = [
  ["SANDHI_COMPOUND",21,1], ["VOICE",22,1], ["MULTIPLE_MEANINGS",23,1],
] as const;
type Topic = typeof topics[number][0];
const levels: PunjabiDifficulty[] = ["Easy","Medium","Hard"];
type Item = { stem: string; choices: string[]; explanation: string; sources: number[] };

function context(sentence:string, task:string) {
  return "“"+sentence+"”\n"+task;
}
function paired(left:string, right:string, task:string) {
  return "1. "+left+"\n2. "+right+"\n"+task;
}

function application(topic: Topic, i: number, example: string) {
  switch (topic) {
    case "MULTIPLE_MEANINGS": return context(example,["ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਇੱਕੋ ਸ਼ਬਦ ਚੁਣੋ।","ਕਿਹੜਾ ਸ਼ਬਦ ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ਵੱਖਰੇ ਅਰਥ ਦਿੰਦਾ ਹੈ?","ਇੱਕੋ ਸ਼ਬਦ ਨਾਲ ਦੋਵੇਂ ਵਾਕ ਪੂਰੇ ਕਰੋ।"][i%3]!);
    default: return example;
  }
}

function lexical(topic: Topic, i: number, level: number): Item {
  const rows = grammar[topic]!;
  const [,cue,example,why] = rows[i]!;
  const optionsAt = (id: number) => {
    const answer = rows[id]![0];
    const others = [...new Set(rows.map(row => row[0]))].filter(a => a !== answer);
    return [answer, ...createRng(topic + ":" + id).pickDistinct(others, 3)];
  };
  const options = optionsAt(i);
  if (level < 2) return {
    stem: level === 0 ? "‘"+cue+"’ ਲਈ ਕਿਹੜਾ ਇੱਕੋ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?" : application(topic,i,example),
    choices: options, explanation: why, sources: [i],
  };
  // Both halves must be resolved. No choice can be eliminated just by counting occurrences.
  const j = (i + 3) % rows.length;
  const other = rows[j]!;
  const [a,b] = options;
  const [c,d] = optionsAt(j);
  const left = cue;
  const right = other[1];
  const task = "ਹਰੇਕ ਲੜੀ ਵਿੱਚ ਦਿੱਤੇ ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਇੱਕ ਸ਼ਬਦ ਚੁਣੋ।";
  return {stem: paired(left,right,task),
    choices:[a+" / "+c, b+" / "+c, a+" / "+d, b+" / "+d],
    explanation: "1. "+why+"\n2. "+other[3], sources:[i,j]};
}

export const capacities = new Map<string,number>();
export const supplements = topics.map(([topic,cp,first])=>{
  const cpId = code(cp);
  const sets = cp===21 ? cp021 : cp===22 ? cp022 : undefined;
  const difficulties: PunjabiDifficulty[] = sets ? sets.map(set => set.difficulty) : levels;
  const families = difficulties.map((difficulty,level): PunjabiQuestionFamilyDefinition=>{
    const familyId = "F"+String(first+level).padStart(2,"0");
    const custom = sets?.[level];
    const subtype = custom?.subtype ?? topic+"_"+["RECOGNITION","APPLICATION","PAIRED","CONTRAST"][level];
    const length = custom?.rows.length ?? grammar[topic]!.length;
    const rows = custom?.rows ?? Array.from({length},(_,i)=>lexical(topic,i,level));
    capacities.set(cpId+"-"+familyId,length);
    const positions = Array.from({length:length/4},(_,block)=>createRng(cpId+familyId+block).shuffle([0,1,2,3])).flat();
    return {familyId, subtype, name:titles[cp-1]!+" · "+(custom?.name ?? ["ਪਛਾਣ","ਵਰਤੋਂ","ਦੋਹਰਾ ਅਭਿਆਸ","ਪ੍ਰਸੰਗ ਵਿੱਚ ਅੰਤਰ"][level]),
      targetDifficulties:[difficulty],
      generate(seed,requested){
        if (requested !== difficulty || (custom && (!Number.isSafeInteger(seed) || seed < 1))) throw new Error("Unsupported Punjabi difficulty");
        const i = (seed-1) % rows.length;
        const {stem,choices,explanation,sources} = rows[i]!;
        const options = createRng(cpId+familyId+i).shuffle(choices.slice(1));
        const correctIndex = positions[i]!;
        options.splice(correctIndex,0,choices[0]!);
        const fingerprint = semanticHash([cpId,familyId,stem,choices[0]!]);
        return {id:cpId+"-"+familyId+"-"+fingerprint,stem,options,correctIndex,explanation,difficulty,
          metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId,familyId,subtype,difficulty,language:"pa-Guru",
            seed,authorityIds:sources.map(n=>cpId+"-"+topic+"-A"+String(n+1).padStart(3,"0")),
            generatorRevision:cp===22 ? "2.1.0-voice" : custom ? "2.0.0-sandhi" : "1.1.0-grammar",fingerprint,lifecycle:"REVIEW_ONLY"}};
      }};
  });
  return {cpId,topic,families};
});

export const addedCapacity = [...capacities.values()].reduce((a,b)=>a+b,0);
export const addedSources = Object.values(grammar).reduce((sum,entries)=>sum+entries.length,0)
  + data.length + extraForms.length + events.length + ability.length + motion.length + 432;
