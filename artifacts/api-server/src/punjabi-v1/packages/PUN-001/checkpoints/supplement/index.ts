import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { grammar, voice, readings, impersonal, type Entry } from "./examples";

const titles = [
  "ਗੁਰਮੁਖੀ ਲਿਪੀ, ਲਗਾਂ ਤੇ ਲਗਾਖਰ", "ਸ਼ੁੱਧ-ਅਸ਼ੁੱਧ", "ਨਾਂਵ ਤੇ ਪੜਨਾਂਵ", "ਲਿੰਗ ਤੇ ਵਚਨ",
  "ਵਿਸ਼ੇਸ਼ਣ ਤੇ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ", "ਕਿਰਿਆ ਤੇ ਕਾਲ", "ਕਾਰਕ, ਸੰਬੰਧਕ, ਯੋਜਕ ਤੇ ਵਿਸਮਿਕ", "ਅਗੇਤਰ, ਪਿਛੇਤਰ ਤੇ ਸ਼ਬਦ-ਰਚਨਾ",
  "ਸਮਾਨਾਰਥਕ ਤੇ ਵਿਰੋਧੀ ਸ਼ਬਦ", "ਬਹੁਤੇ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ", "ਮੁਹਾਵਰੇ", "ਅਖਾਣ",
  "ਵਾਕ-ਵਟਾਂਦਰਾ ਤੇ ਸ਼ੁੱਧੀ", "ਪਾਠ-ਬੋਧ, ਦਫ਼ਤਰੀ ਸ਼ਬਦਾਵਲੀ ਤੇ ਅਨੁਵਾਦ",
  "ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ", "ਬਹੁਅਰਥਕ ਸ਼ਬਦ", "ਸਮਰੂਪੀ ਭਿੰਨਾਰਥਕ ਸ਼ਬਦ", "ਤਤਸਮ, ਤਦਭਵ, ਦੇਸੀ ਤੇ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ",
  "ਸੰਧੀ ਤੇ ਸਮਾਸ", "ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਤੇ ਉਪਭਾਸ਼ਾਵਾਂ", "ਧੁਨੀ ਵਿਗਿਆਨ", "ਵਾਚ ਤੇ ਵਾਚ ਬਦਲੀ",
];
const code = (n: number) => "PUN-001-CP" + String(n).padStart(3, "0");
export const cpTitles = Object.fromEntries(titles.map((title, i) => [code(i+1), title]));
const topics = ["PUNCTUATION","MULTIPLE_MEANINGS","CONFUSABLES","WORD_ORIGIN","SANDHI_COMPOUND","DIALECT","PHONETICS","VOICE"];
const levels: PunjabiDifficulty[] = ["Easy","Medium","Hard"];
type Item = { stem: string; choices: string[]; explanation: string; sources: number[] };

function recognition(cp: number, i: number, cue: string) {
  switch (cp) {
    case 15: return cue + " ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?";
    case 16: return "‘" + cue + "’ ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਕਿਹੜਾ ਇੱਕੋ ਸ਼ਬਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?";
    case 17: return "‘" + cue + "’ ਦੇ ਅਰਥਾਂ ਵਾਲਾ ਸ਼ਬਦ ਚੁਣੋ।";
    case 18: return "ਮੂਲ ਦੇ ਆਧਾਰ ਉੱਤੇ ਸਹੀ ਵਰਗ ਚੁਣੋ — " + cue + "।";
    case 19: return i < 6 ? "‘" + cue + "’ ਦੀ ਸਵਰ ਸੰਧੀ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਬਣਦਾ ਹੈ?" :
      "‘" + cue + "’ ਲਈ ਸਮਾਸੀ ਸ਼ਬਦ ਚੁਣੋ।";
    case 20: return i < 8 ? cue + " ਦੇ ਇਲਾਕੇ ਦੀ ਰਵਾਇਤੀ ਉਪਭਾਸ਼ਾ ਕਿਹੜੀ ਹੈ?" :
      "‘" + cue + "’ ਲਈ ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਦਾ ਢੁੱਕਵਾਂ ਸ਼ਬਦ ਚੁਣੋ।";
    default: return "ਧੁਨੀ ਵਿਗਿਆਨ ਵਿੱਚ ਇਸ ਲੱਛਣ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ? " + cue + "।";
  }
}

function application(cp: number, i: number, example: string) {
  switch (cp) {
    case 15: return "□ ਦੀ ਥਾਂ ਢੁੱਕਵਾਂ ਚਿੰਨ੍ਹ ਚੁਣੋ।\n" + example;
    case 16: return ["ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਇੱਕੋ ਸ਼ਬਦ ਚੁਣੋ।","ਕਿਹੜਾ ਸ਼ਬਦ ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ਵੱਖਰੇ ਅਰਥ ਦਿੰਦਾ ਹੈ?","ਇੱਕੋ ਸ਼ਬਦ ਨਾਲ ਦੋਵੇਂ ਵਾਕ ਪੂਰੇ ਕਰੋ।"][i%3]+"\n"+example;
    case 17: return ["ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?","ਅਰਥ ਅਨੁਸਾਰ ਵਾਕ ਪੂਰਾ ਕਰੋ।","ਢੁੱਕਵਾਂ ਸ਼ਬਦ ਚੁਣ ਕੇ ਖ਼ਾਲੀ ਥਾਂ ਭਰੋ।"][i%3]+"\n"+example;
    case 18: return "ਸ਼ਬਦ ਦੀ ਉਤਪਤੀ ਅਨੁਸਾਰ ਸਹੀ ਵਰਗ ਚੁਣੋ।\n" + example;
    case 20: return i < 8 ? example + [" ਇੱਥੇ ਕਿਹੜੀ ਉਪਭਾਸ਼ਾ ਪ੍ਰਚੱਲਤ ਹੈ?"," ਇਹ ਸਮੱਗਰੀ ਕਿਸ ਉਪਭਾਸ਼ਾ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ?"," ਇਸ ਖੇਤਰ ਦੀ ਰਵਾਇਤੀ ਬੋਲੀ ਪਛਾਣੋ।"][i%3] : example;
    case 21: return (i<2 || i===6 || i===7 ? "ਉਚਾਰਨ ਦੀ ਵਿਧੀ ਅਨੁਸਾਰ ਵਰਗ ਚੁਣੋ।" : i<4 ? "ਪ੍ਰਾਣ ਅਨੁਸਾਰ ਵਰਗ ਚੁਣੋ।" : i<6 ? "ਸੁਰ-ਤੰਦਾਂ ਦੀ ਕੰਬਣੀ ਅਨੁਸਾਰ ਵਰਗ ਚੁਣੋ।" : "ਧੁਨੀ ਦਾ ਲੱਛਣ ਪਛਾਣੋ।")+"\n"+example;
    default: return example;
  }
}

function choices(cp: number, i: number, entries: Entry[]) {
  const answer = entries[i]![0];
  let pool = entries;
  if (cp === 20) pool = i < 8 ? entries.slice(0,8) : entries.slice(8);
  if (cp === 19) {
    const near = [
      ["ਮਹਾਆਤਮਾ","ਮਹਿਤਮਾ","ਮਹਾਤਮ"], ["ਪਰਮਤਮਾ","ਪਰਮਆਤਮਾ","ਪਰਮੋਤਮਾ"],
      ["ਸੁਰੀਸ਼","ਸੁਰਈਸ਼","ਸੁਰੈਸ਼"], ["ਮਹਾਉਤਸਵ","ਮਹਾਤਸਵ","ਮਹੂਤਸਵ"],
      ["ਮਹਾਈਸ਼","ਮਹੀਸ਼","ਮਹੈਸ਼"], ["ਸਦਾਵ","ਸਦੇਵ","ਸਦਾਏਵ"],
      ["ਭੈਣ-ਭਰਾ","ਦਾਦਾ-ਦਾਦੀ","ਧੀ-ਪੁੱਤ"], ["ਸਵੇਰ-ਸ਼ਾਮ","ਦਿਨ-ਦਿਹਾੜੇ","ਰਾਤੋ-ਰਾਤ"],
      ["ਖ਼ਰੀਦ-ਵੇਚ","ਚਾਲ-ਚਲਣ","ਮਿਲਣ-ਜੁਲਣ"], ["ਦੁੱਖ-ਦਰਦ","ਖ਼ੁਸ਼ੀ-ਖੇੜਾ","ਵਾਧਾ-ਘਾਟਾ"],
      ["ਰਾਜਮਹਿਲ","ਰਾਜਦੂਤ","ਰਾਜਗੱਦੀ"], ["ਹੱਥਘੜੀ","ਹੱਥਕਰਘਾ","ਹੱਥਗੱਡੀ"],
    ];
    return [answer,...near[i]!];
  }
  const others = [...new Set(pool.map(row=>row[0]))].filter(a=>a!==answer);
  const rng = createRng(code(cp) + ":" + i);
  // Always include the contrast in spelling and voicing questions.
  if (cp === 17 || (cp === 21 && i >= 2 && i <= 7)) {
    const contrast = entries[i ^ 1]![0];
    return [answer, contrast, ...rng.pickDistinct(others.filter(a=>a!==contrast),2)];
  }
  return [answer, ...rng.pickDistinct(others,3)];
}

function lexical(cp: number, i: number, level: number): Item {
  const rows = grammar[cp]!;
  const [,cue,example,why] = rows[i]!;
  const options = choices(cp,i,rows);
  if (level < 2) return {
    stem: level === 0 ? recognition(cp,i,cue) : application(cp,i,example),
    choices: options, explanation: why, sources: [i],
  };
  // Both halves must be resolved. No choice can be eliminated just by counting occurrences.
  const j = (i + (cp === 19 ? 5 : cp === 20 ? 1 : 3)) % rows.length;
  const other = rows[j]!;
  const [a,b] = options;
  const [c,d] = choices(cp,j,rows);
  const left = cp === 15 ? example : cue;
  const right = cp === 15 ? other[2] : other[1];
  const task = cp === 15 ? "ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ □ ਦੀ ਥਾਂ ਆਉਣ ਵਾਲੇ ਚਿੰਨ੍ਹ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।" :
    cp === 16 ? "ਹਰੇਕ ਲੜੀ ਵਿੱਚ ਦਿੱਤੇ ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਇੱਕ ਸ਼ਬਦ ਚੁਣੋ।" :
    cp === 18 ? "ਦੋਵਾਂ ਵੇਰਵਿਆਂ ਅਨੁਸਾਰ ਸ਼ਬਦਾਂ ਦੇ ਵਰਗ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।" :
    cp === 19 ? "ਦੋਵਾਂ ਜੋੜਾਂ ਤੋਂ ਬਣਦੇ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।" :
    "ਦੋਵਾਂ ਸੰਕੇਤਾਂ ਲਈ ਢੁੱਕਵੇਂ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।";
  return {stem: task+"\n(ੳ) "+left+"\n(ਅ) "+right,
    choices:[a+" / "+c, b+" / "+c, a+" / "+d, b+" / "+d],
    explanation: "(ੳ) "+why+"\n(ਅ) "+other[3], sources:[i,j]};
}

function voiceItem(i: number, level: number): Item {
  const [active,passive,verb,x,y,z,object,agreement] = voice[i]!;
  const why = "‘"+object+"’ "+agreement+" ਹੈ। ਇਸ ਲਈ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਭੂਤ ਕਾਲ ਦਾ ਰੂਪ ‘"+verb+"’ ਬਣਦਾ ਹੈ।";
  if (level === 0) return {
    stem:"ਕਰਮਣੀ ਵਾਚ ਦਾ ਇਹ ਵਾਕ ਭੂਤ ਕਾਲ ਵਿੱਚ ਪੂਰਾ ਕਰੋ।\n"+passive.replace(verb,"___"),
    choices:[verb,x,y,z], explanation:why, sources:[i],
  };
  if (level === 1) return {
    stem:"ਕਾਲ ਤੇ ਅਰਥ ਬਦਲੇ ਬਿਨਾਂ ਕਰਮਣੀ ਵਾਚ ਵਿੱਚ ਬਦਲੋ।\n"+active,
    choices:[verb,x,y,z].map(v=>passive.replace(verb,v)), explanation:why, sources:[i],
  };
  const j=(i+5)%voice.length;
  const [second,converted,,wrong,,,noun,form]=voice[j]!;
  const firstVerb = active.split(" ").at(-1)!.slice(0,-1);
  const secondVerb = second.split(" ").at(-1)!.slice(0,-1);
  return {
    stem:"ਕਰਤਰੀ ਵਾਚ ਵਿੱਚ ਬਦਲਣ ਵੇਲੇ ਅੰਤ ਵਿੱਚ ਕਿਹੜੀਆਂ ਕਿਰਿਆਵਾਂ ਆਉਣਗੀਆਂ? ਕਾਲ ਉਹੀ ਰੱਖੋ।\n(ੳ) "+passive+"\n(ਅ) "+converted,
    choices:[firstVerb+" / "+secondVerb,x.split(" ")[0]+" / "+secondVerb,
      firstVerb+" / "+wrong.split(" ")[0],x.split(" ")[0]+" / "+wrong.split(" ")[0]],
    explanation:"ਕਰਤਰੀ ਵਾਚ ਵਿੱਚ ਦੋਵੇਂ ਵਾਕ ਇਸ ਤਰ੍ਹਾਂ ਬਣਦੇ ਹਨ।\n(ੳ) "+active+"\n(ਅ) "+second+
      "\n‘"+object+"’ "+agreement+" ਹੈ ਤੇ ‘"+noun+"’ "+form+" ਹੈ। ਕਿਰਿਆਵਾਂ ਇਨ੍ਹਾਂ ਦੇ ਲਿੰਗ ਤੇ ਵਚਨ ਅਨੁਸਾਰ ਬਦਲਦੀਆਂ ਹਨ।",
    sources:[i,j],
  };
}

function contrast(cp: number, i: number): Item {
  if (cp === 17) {
    const [word,first,second,a,b] = readings[i]!;
    return { stem:"‘"+word+"’ ਦੇ ਅਰਥ ਦੋਵਾਂ ਵਾਕਾਂ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।\n(ੳ) "+first+"\n(ਅ) "+second,
      choices:[a+" / "+b,b+" / "+a,a+" / "+a,b+" / "+b],
      explanation:"ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘"+word+"’ ਦਾ ਭਾਵ ‘"+a+"’ ਹੈ। ਦੂਜੇ ਵਿੱਚ ਇਹ ‘"+b+"’ ਦੇ ਅਰਥ ਵਿੱਚ ਵਰਤਿਆ ਹੈ।",
      sources:[12+i] };
  }
  const [sentence,verb] = impersonal[i]!;
  const [active,passive] = voice[i]!;
  const comparison = i%2 ? passive : active;
  const form = i%2 ? "ਕਰਮਣੀ ਵਾਚ" : "ਕਰਤਰੀ ਵਾਚ";
  const alternative = i%2 ? "ਕਰਤਰੀ ਵਾਚ" : "ਕਰਮਣੀ ਵਾਚ";
  const flip = i%4 >= 2;
  const pair = (a:string,b:string)=>flip ? b+" / "+a : a+" / "+b;
  return { stem:"ਦੋਵਾਂ ਵਾਕਾਂ ਦੀ ਵਾਚ ਕ੍ਰਮ ਅਨੁਸਾਰ ਪਛਾਣੋ।\n(ੳ) "+(flip?comparison:sentence)+"\n(ਅ) "+(flip?sentence:comparison),
    choices:[pair("ਭਾਵ ਵਾਚ",form),pair(form,"ਭਾਵ ਵਾਚ"),pair("ਭਾਵ ਵਾਚ",alternative),pair(alternative,form)],
    explanation:"‘"+verb+"’ ਵਾਲੇ ਵਾਕ ਵਿੱਚ ਕੰਮ ਕਰ ਸਕਣ ਜਾਂ ਨਾ ਕਰ ਸਕਣ ਦਾ ਭਾਵ ਮੁੱਖ ਹੈ। ਇਹ ਭਾਵ ਵਾਚ ਹੈ। "+
      (i%2 ? "‘"+passive+"’ ਵਿੱਚ ਕਰਮ ਨੂੰ ਮੁੱਖ ਰੱਖਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਰਮਣੀ ਵਾਚ ਹੈ।" :
        "‘"+active+"’ ਵਿੱਚ ਕੰਮ ਕਰਨ ਵਾਲਾ ਮੁੱਖ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਰਤਰੀ ਵਾਚ ਹੈ।"),
    sources:[i,12+i] };
}

export const supplements = topics.map((topic,index)=>{
  const cp = 15+index;
  const cpId = code(cp);
  const difficulties: PunjabiDifficulty[] = cp===17 || cp===22 ? [...levels,"Hard"] : levels;
  const families = difficulties.map((difficulty,level): PunjabiQuestionFamilyDefinition=>{
    const familyId = "F0"+(level+1);
    const subtype = topic+"_"+["RECOGNITION","APPLICATION","PAIRED","CONTRAST"][level];
    const rows = Array.from({length:12},(_,i)=>level===3 ? contrast(cp,i) : cp===22 ? voiceItem(i,level) : lexical(cp,i,level));
    const positions = Array.from({length:3},(_,block)=>createRng(cpId+familyId+block).shuffle([0,1,2,3])).flat();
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
            seed,authorityIds:sources.map(n=>cpId+"-A"+String(n+1).padStart(3,"0")),
            generatorRevision:"1.0.0-grammar",fingerprint,lifecycle:"REVIEW_ONLY"}};
      }};
  });
  return {cpId,families};
});
