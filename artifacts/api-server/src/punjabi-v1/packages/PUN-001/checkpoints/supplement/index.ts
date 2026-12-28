import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { grammar, voice, readings, impersonal, type Entry } from "./examples";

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
  ["PUNCTUATION",16,10], ["PHONETICS",17,15],
  ["CONFUSABLES",19,1], ["WORD_ORIGIN",20,1],
  ["SANDHI_COMPOUND",21,1], ["VOICE",22,1], ["MULTIPLE_MEANINGS",23,1],
] as const;
type Topic = typeof topics[number][0];
const levels: PunjabiDifficulty[] = ["Easy","Medium","Hard"];
type Item = { stem: string; choices: string[]; explanation: string; sources: number[] };

function recognition(topic: Topic, i: number, cue: string) {
  switch (topic) {
    case "MULTIPLE_MEANINGS": return "‘"+cue+"’ ਲਈ ਕਿਹੜਾ ਇੱਕੋ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?";
    case "CONFUSABLES": return "‘" + cue + "’ ਦੇ ਅਰਥਾਂ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।";
    case "WORD_ORIGIN": return cue + "। ਉਤਪਤੀ ਅਨੁਸਾਰ ਇਹ ਕਿਹੜੇ ਵਰਗ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?";
    case "SANDHI_COMPOUND": return i < 6 ? "‘" + cue + "’ ਦੀ ਸਵਰ ਸੰਧੀ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਬਣਦਾ ਹੈ?" :
      "‘" + cue + "’ ਲਈ ਸਮਾਸੀ ਸ਼ਬਦ ਚੁਣੋ।";
    default: throw new Error("Unsupported recognition topic");
  }
}

function context(sentence:string, task:string) {
  return "“"+sentence+"”\n"+task;
}
function paired(left:string, right:string, task:string) {
  return "1. "+left+"\n2. "+right+"\n"+task;
}

function application(topic: Topic, i: number, example: string) {
  switch (topic) {
    case "MULTIPLE_MEANINGS": return context(example,["ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਇੱਕੋ ਸ਼ਬਦ ਚੁਣੋ।","ਕਿਹੜਾ ਸ਼ਬਦ ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ਵੱਖਰੇ ਅਰਥ ਦਿੰਦਾ ਹੈ?","ਇੱਕੋ ਸ਼ਬਦ ਨਾਲ ਦੋਵੇਂ ਵਾਕ ਪੂਰੇ ਕਰੋ।"][i%3]!);
    case "CONFUSABLES": return context(example,["ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?","ਅਰਥ ਅਨੁਸਾਰ ਵਾਕ ਪੂਰਾ ਕਰੋ।","ਢੁੱਕਵਾਂ ਸ਼ਬਦ ਚੁਣ ਕੇ ਖ਼ਾਲੀ ਥਾਂ ਭਰੋ।"][i%3]!);
    case "WORD_ORIGIN": return /[?]|ਪਛਾਣੋ।|ਦੱਸੋ।/.test(example) ? example :
      example + " ਉਤਪਤੀ ਅਨੁਸਾਰ ਇਸ ਪੰਜਾਬੀ ਸ਼ਬਦ ਦਾ ਵਰਗ ਚੁਣੋ।";
    case "PHONETICS":
      if (/[?]|ਦੱਸੋ।|ਚੁਣੋ।/.test(example)) return example;
      return context(example,i<2 || i===6 || i===7 ? "ਉਚਾਰਨ ਦੀ ਵਿਧੀ ਅਨੁਸਾਰ ਪਹਿਲੀ ਧੁਨੀ ਦਾ ਵਰਗ ਚੁਣੋ।" : "ਧੁਨੀ ਦਾ ਲੱਛਣ ਪਛਾਣੋ।");
    default: return example;
  }
}

function choices(topic: Topic, i: number, entries: Entry[]) {
  const answer = entries[i]![0];
  let pool = entries;
  if (topic === "SANDHI_COMPOUND") {
    const near = [
      ["ਮਹਾਆਤਮਾ","ਮਹਿਤਮਾ","ਮਹਾਤਮ"], ["ਪਰਮਤਮਾ","ਪਰਮਆਤਮਾ","ਪਰਮੋਤਮਾ"],
      ["ਸੁਰੀਸ਼","ਸੁਰਈਸ਼","ਸੁਰੈਸ਼"], ["ਮਹਾਉਤਸਵ","ਮਹਾਤਸਵ","ਮਹੂਤਸਵ"],
      ["ਮਹਾਈਸ਼","ਮਹੀਸ਼","ਮਹੈਸ਼"], ["ਸਦਾਵ","ਸਦੇਵ","ਸਦਾਏਵ"],
      ["ਭੈਣ-ਭਰਾ","ਦਾਦਾ-ਦਾਦੀ","ਧੀ-ਪੁੱਤ"], ["ਸਵੇਰ-ਸ਼ਾਮ","ਦਿਨ-ਦਿਹਾੜੇ","ਰਾਤੋ-ਰਾਤ"],
      ["ਖ਼ਰੀਦ-ਵੇਚ","ਚਾਲ-ਚਲਣ","ਮਿਲਣ-ਜੁਲਣ"], ["ਦੁੱਖ-ਦਰਦ","ਖ਼ੁਸ਼ੀ-ਖੇੜਾ","ਵਾਧਾ-ਘਾਟਾ"],
      ["ਰਾਜਮਹਿਲ","ਰਾਜਦੂਤ","ਰਾਜਗੱਦੀ"], ["ਹੱਥਘੜੀ","ਹੱਥਕਰਘਾ","ਹੱਥਗੱਡੀ"],
    ];
    if (near[i]) return [answer,...near[i]!];
    pool = entries.slice(6);
  }
  const others = [...new Set(pool.map(row=>row[0]))].filter(a=>a!==answer);
  const rng = createRng(topic + ":" + i);
  // Always include the contrast in spelling and voicing questions.
  if (topic === "CONFUSABLES" || (topic === "PHONETICS" && i >= 2 && i <= 7)) {
    const contrast = entries[i ^ 1]![0];
    return [answer, contrast, ...rng.pickDistinct(others.filter(a=>a!==contrast),2)];
  }
  return [answer, ...rng.pickDistinct(others,3)];
}

function lexical(topic: Topic, i: number, level: number): Item {
  const rows = grammar[topic]!;
  const [,cue,example,why] = rows[i]!;
  const options = choices(topic,i,rows);
  if (level < 2) return {
    stem: level === 0 ? recognition(topic,i,cue) : application(topic,i,example),
    choices: options, explanation: why, sources: [i],
  };
  // Both halves must be resolved. No choice can be eliminated just by counting occurrences.
  const j = (i + (topic === "SANDHI_COMPOUND" ? 5 : 3)) % rows.length;
  const other = rows[j]!;
  const [a,b] = options;
  const [c,d] = choices(topic,j,rows);
  const left = topic === "PUNCTUATION" ? example : cue;
  const right = topic === "PUNCTUATION" ? other[2] : other[1];
  const task = topic === "PUNCTUATION" ? "ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ □ ਦੀ ਥਾਂ ਆਉਣ ਵਾਲੇ ਚਿੰਨ੍ਹ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।" :
    topic === "MULTIPLE_MEANINGS" ? "ਹਰੇਕ ਲੜੀ ਵਿੱਚ ਦਿੱਤੇ ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਇੱਕ ਸ਼ਬਦ ਚੁਣੋ।" :
    topic === "WORD_ORIGIN" ? "ਦੋਵਾਂ ਵੇਰਵਿਆਂ ਅਨੁਸਾਰ ਸ਼ਬਦਾਂ ਦੇ ਵਰਗ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।" :
    topic === "SANDHI_COMPOUND" ? "ਦੋਵਾਂ ਲਈ ਢੁੱਕਵੇਂ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।" :
    "ਦੋਵਾਂ ਵੇਰਵਿਆਂ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।";
  return {stem: paired(left,right,task),
    choices:[a+" / "+c, b+" / "+c, a+" / "+d, b+" / "+d],
    explanation: "1. "+why+"\n2. "+other[3], sources:[i,j]};
}

function voiceItem(i: number, level: number): Item {
  const [active,passive,verb,x,y,z,object,agreement] = voice[i]!;
  const why = "‘"+object+"’ "+agreement+" ਹੈ। ਇਸ ਲਈ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਭੂਤ ਕਾਲ ਦਾ ਰੂਪ ‘"+verb+"’ ਬਣਦਾ ਹੈ।";
  if (level === 0) return {
    stem:context(passive.replace(verb,"___"),"ਕਰਮਣੀ ਵਾਚ ਦਾ ਇਹ ਵਾਕ ਭੂਤ ਕਾਲ ਵਿੱਚ ਪੂਰਾ ਕਰੋ।"),
    choices:[verb,x,y,z], explanation:why, sources:[i],
  };
  if (level === 1) return {
    stem:context(active,"ਕਾਲ ਤੇ ਅਰਥ ਬਦਲੇ ਬਿਨਾਂ ਇਸ ਵਾਕ ਨੂੰ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਬਦਲੋ।"),
    choices:[verb,x,y,z].map(v=>passive.replace(verb,v)), explanation:why, sources:[i],
  };
  const j=(i+7)%voice.length;
  const [second,converted,,wrong,,,noun,form]=voice[j]!;
  const firstVerb = active.split(" ").at(-1)!.slice(0,-1);
  const secondVerb = second.split(" ").at(-1)!.slice(0,-1);
  return {
    stem:paired(passive,converted,"ਕਾਲ ਬਦਲੇ ਬਿਨਾਂ ਕਰਤਰੀ ਵਾਚ ਵਿੱਚ ਲਿਖਣ ਵੇਲੇ ਦੋਵਾਂ ਵਾਕਾਂ ਦੇ ਅੰਤ ਵਿੱਚ ਕਿਹੜੇ ਕਿਰਿਆ ਰੂਪ ਆਉਣਗੇ?"),
    choices:[firstVerb+" / "+secondVerb,x.split(" ")[0]+" / "+secondVerb,
      firstVerb+" / "+wrong.split(" ")[0],x.split(" ")[0]+" / "+wrong.split(" ")[0]],
    explanation:"ਕਰਤਰੀ ਵਾਚ ਵਿੱਚ ਦੋਵੇਂ ਵਾਕ ਇਸ ਤਰ੍ਹਾਂ ਬਣਦੇ ਹਨ।\n1. "+active+"\n2. "+second+
      "\n‘"+object+"’ "+agreement+" ਹੈ ਤੇ ‘"+noun+"’ "+form+" ਹੈ। ਕਿਰਿਆਵਾਂ ਇਨ੍ਹਾਂ ਦੇ ਲਿੰਗ ਤੇ ਵਚਨ ਅਨੁਸਾਰ ਬਦਲਦੀਆਂ ਹਨ।",
    sources:[i,j],
  };
}

function contrast(topic: Topic, i: number): Item {
  if (topic === "CONFUSABLES") {
    const [word,first,second,a,b] = readings[i]!;
    return { stem:paired(first,second,"‘"+word+"’ ਦੇ ਅਰਥ ਦੋਵਾਂ ਵਾਕਾਂ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।"),
      choices:[a+" / "+b,b+" / "+a,a+" / "+a,b+" / "+b],
      explanation:"ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘"+word+"’ ਦਾ ਭਾਵ ‘"+a+"’ ਹੈ। ਦੂਜੇ ਵਿੱਚ ਇਹ ‘"+b+"’ ਦੇ ਅਰਥ ਵਿੱਚ ਵਰਤਿਆ ਹੈ।",
      sources:[20+i] };
  }
  const [sentence,verb] = impersonal[i]!;
  const [active,passive] = voice[i]!;
  const comparison = i%2 ? passive : active;
  const form = i%2 ? "ਕਰਮਣੀ ਵਾਚ" : "ਕਰਤਰੀ ਵਾਚ";
  const alternative = i%2 ? "ਕਰਤਰੀ ਵਾਚ" : "ਕਰਮਣੀ ਵਾਚ";
  const flip = i%4 >= 2;
  const pair = (a:string,b:string)=>flip ? b+" / "+a : a+" / "+b;
  return { stem:paired(flip?comparison:sentence,flip?sentence:comparison,"ਦੋਵਾਂ ਵਾਕਾਂ ਦੀ ਵਾਚ ਕ੍ਰਮ ਅਨੁਸਾਰ ਪਛਾਣੋ।"),
    choices:[pair("ਭਾਵ ਵਾਚ",form),pair(form,"ਭਾਵ ਵਾਚ"),pair("ਭਾਵ ਵਾਚ",alternative),pair(alternative,form)],
    explanation:"‘"+verb+"’ ਵਾਲੇ ਵਾਕ ਵਿੱਚ ਕੰਮ ਕਰ ਸਕਣ ਜਾਂ ਨਾ ਕਰ ਸਕਣ ਦਾ ਭਾਵ ਮੁੱਖ ਹੈ। ਇਹ ਭਾਵ ਵਾਚ ਹੈ। "+
      (i%2 ? "‘"+passive+"’ ਵਿੱਚ ਕਰਮ ਨੂੰ ਮੁੱਖ ਰੱਖਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਰਮਣੀ ਵਾਚ ਹੈ।" :
        "‘"+active+"’ ਵਿੱਚ ਕੰਮ ਕਰਨ ਵਾਲਾ ਮੁੱਖ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਰਤਰੀ ਵਾਚ ਹੈ।"),
    sources:[i,20+i] };
}

export const capacities = new Map<string,number>();
export const supplements = topics.map(([topic,cp,first])=>{
  const cpId = code(cp);
  const difficulties: PunjabiDifficulty[] = cp===19 || cp===22 ? [...levels,"Hard"] : levels;
  // CP016 F04/F06 and CP017 F01 already test the simpler forms.
  const start = cp===16 ? 2 : cp===17 ? 1 : 0;
  const families = difficulties.slice(start).map((difficulty,index): PunjabiQuestionFamilyDefinition=>{
    const level = start+index;
    const familyId = "F"+String(first+index).padStart(2,"0");
    const subtype = topic+"_"+["RECOGNITION","APPLICATION","PAIRED","CONTRAST"][level];
    const length = level===3 ? (cp===22 ? impersonal.length : readings.length) : cp===22 ? voice.length : grammar[topic]!.length;
    const rows = Array.from({length},(_,i)=>level===3 ? contrast(topic,i) : cp===22 ? voiceItem(i,level) : lexical(topic,i,level));
    capacities.set(cpId+"-"+familyId,length);
    const positions = Array.from({length:length/4},(_,block)=>createRng(cpId+familyId+block).shuffle([0,1,2,3])).flat();
    return {familyId, subtype, name:titles[cp-1]!+" · "+["ਪਛਾਣ","ਵਰਤੋਂ","ਦੋਹਰਾ ਅਭਿਆਸ","ਪ੍ਰਸੰਗ ਵਿੱਚ ਅੰਤਰ"][level],
      targetDifficulties:[difficulty],
      generate(seed,requested){
        if (requested !== difficulty) throw new Error("Unsupported Punjabi difficulty");
        const i = (seed-1) % rows.length;
        const {stem,choices,explanation,sources} = rows[i]!;
        const options = createRng(cpId+familyId+i).shuffle(choices.slice(1));
        const correctIndex = positions[i]!;
        options.splice(correctIndex,0,choices[0]!);
        const fingerprint = semanticHash([cpId,familyId,stem,choices[0]!]);
        return {id:cpId+"-"+familyId+"-"+fingerprint,stem,options,correctIndex,explanation,difficulty,
          metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId,familyId,subtype,difficulty,language:"pa-Guru",
            seed,authorityIds:sources.map(n=>cpId+"-"+topic+"-A"+String(n+1).padStart(3,"0")),
            generatorRevision:"1.1.0-grammar",fingerprint,lifecycle:"REVIEW_ONLY"}};
      }};
  });
  return {cpId,topic,families};
});

export const addedCapacity = [...capacities.values()].reduce((a,b)=>a+b,0);
export const addedSources = Object.values(grammar).reduce((sum,entries)=>sum+entries.length,0)
  + voice.length + readings.length + impersonal.length;
