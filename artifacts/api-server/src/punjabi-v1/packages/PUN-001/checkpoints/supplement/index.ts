import {separateInstruction} from "../presentation";
import { scenes27, marked27 } from "./phraseContexts";
import { cp027, extra27, examples27 } from "./cp027";
import { practice, contrast, newSources } from "./clause-practice";
import { clauses, cp026 } from "./cp026";
import { advancedParts } from "./parts-advanced";
import { settings25 } from "./parts-scenes";
import { cp025 } from "./cp025";
import { parts } from "./parts-data";
import { expressionFamilies } from "./expressions";
import { examples } from "./expression-data";
import { dialogueCount, dialogueFamilies } from "./dialogues";
import { cp024 } from "./cp024";
import { scenes } from "./speech-data";
import { cp022 } from "./cp022";
import { events, ability, motion } from "./cp022-data";
import { cp021, extraForms } from "./cp021";
import { data } from "./cp021-data";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { senses } from "./examples";
import { cp023 } from "./cp023";

const titles = [
  "ਗੁਰਮੁਖੀ ਲਿਪੀ, ਲਗਾਂ ਤੇ ਲਗਾਖਰ", "ਸ਼ੁੱਧ-ਅਸ਼ੁੱਧ", "ਨਾਂਵ ਤੇ ਪੜਨਾਂਵ", "ਲਿੰਗ ਤੇ ਵਚਨ",
  "ਵਿਸ਼ੇਸ਼ਣ ਤੇ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ", "ਕਿਰਿਆ ਤੇ ਕਾਲ", "ਕਾਰਕ, ਸੰਬੰਧਕ, ਯੋਜਕ ਤੇ ਵਿਸਮਿਕ", "ਅਗੇਤਰ, ਪਿਛੇਤਰ ਤੇ ਸ਼ਬਦ-ਰਚਨਾ",
  "ਸਮਾਨਾਰਥਕ ਤੇ ਵਿਰੋਧੀ ਸ਼ਬਦ", "ਬਹੁਤੇ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ", "ਮੁਹਾਵਰੇ", "ਅਖਾਣ",
  "ਵਾਕ-ਵਟਾਂਦਰਾ ਤੇ ਸ਼ੁੱਧੀ", "ਪਾਠ-ਬੋਧ, ਦਫ਼ਤਰੀ ਸ਼ਬਦਾਵਲੀ ਤੇ ਅਨੁਵਾਦ",
  "ਗਿਣਤੀ, ਭਿੰਨਾਂ ਤੇ ਦੇਸੀ ਮਹੀਨੇ", "ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ", "ਭਾਸ਼ਾ, ਉਪਭਾਸ਼ਾਵਾਂ ਤੇ ਧੁਨੀ ਵਿਗਿਆਨ", "ਗੁਰਬਾਣੀ ਤੇ ਵਿਆਕਰਨ", "ਸਮਰੂਪੀ ਭਿੰਨਾਰਥਕ ਸ਼ਬਦ", "ਤਤਸਮ, ਤਦਭਵ, ਦੇਸੀ ਤੇ ਵਿਦੇਸ਼ੀ ਸ਼ਬਦ",
  "ਸੰਧੀ ਤੇ ਸਮਾਸ", "ਵਾਚ ਤੇ ਵਾਚ ਬਦਲੀ", "ਬਹੁਅਰਥਕ ਸ਼ਬਦ", "ਸਿੱਧਾ ਤੇ ਅਸਿੱਧਾ ਕਥਨ", "ਵਾਕ ਦੇ ਅੰਗ — ਉਦੇਸ਼ ਤੇ ਵਿਧੇਯ", "ਅਧੀਨ ਉਪਵਾਕਾਂ ਦੇ ਭੇਦ", "ਵਾਕੰਸ਼ਾਂ ਦੀ ਪਛਾਣ ਤੇ ਵਰਤੋਂ",
];
const code = (n: number) => "PUN-001-CP" + String(n).padStart(3, "0");
export const cpTitles = Object.fromEntries(titles.map((title, i) => [code(i+1), title]));
const topics = [
  ["SANDHI_COMPOUND",21,1], ["VOICE",22,1], [ "MULTIPLE_MEANINGS",23,1], ["REPORTED_SPEECH",24,1], ["SENTENCE_PARTS",25,1], ["CLAUSE_FUNCTION",26,1], ["PHRASE_ROLES",27,1],
] as const;
export const capacities = new Map<string,number>();
export const supplements = topics.map(([topic,cp,first])=>{
  const cpId = code(cp);
  const sets = cp===27 ? [...cp027,...extra27] : cp===26 ? [...cp026,...practice,contrast] : cp===25 ? [...cp025,...advancedParts] : cp===21 ? cp021 : cp===22 ? cp022 : cp===23 ? cp023 : [...cp024,...dialogueFamilies,...expressionFamilies];
  const difficulties: PunjabiDifficulty[] = sets.map(set => set.difficulty);
  const families = difficulties.map((difficulty,level): PunjabiQuestionFamilyDefinition=>{
    const familyId = "F"+String(first+level).padStart(2,"0");
    const custom = sets[level]!;
    const {subtype,rows}=custom;
    const length=rows.length;
    capacities.set(cpId+"-"+familyId,length);
    const positions = Array.from({length:length/4},(_,block)=>createRng(cpId+familyId+block).shuffle([0,1,2,3])).flat();
    return {familyId, subtype, name:titles[cp-1]!+" · "+custom.name,
      targetDifficulties:[difficulty],
      generate(seed,requested){
        if (requested !== difficulty || (custom && (!Number.isSafeInteger(seed) || seed < 1))) throw new Error("Unsupported Punjabi difficulty");
        const i = (seed-1) % rows.length;
        const {stem,choices,explanation,sources} = rows[i]!;
        const options = createRng(cpId+familyId+i).shuffle(choices.slice(1));
        const correctIndex = positions[i]!;
        options.splice(correctIndex,0,choices[0]!);
        const fingerprint = semanticHash([cpId,familyId,stem,choices[0]!]);
        return {id:cpId+"-"+familyId+"-"+fingerprint,stem:separateInstruction(stem),options,correctIndex,explanation,difficulty,
          metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId,familyId,subtype,difficulty,language:"pa-Guru",
            seed,authorityIds:sources.map(n=>cpId+"-"+topic+"-A"+String(n+1).padStart(3,"0")),
            generatorRevision:cp===27 ? "1.2.0-phrases" : cp===26 ? "1.2.0-functions" : cp===25 ? (level<6?"1.0.0-parts":"1.2.0-clauses") : cp===24 ? (level<6?"1.2.0-speech":level<12?"1.2.0-dialogue":"1.3.0-expression") : cp===22 ? "2.1.0-voice" : cp===23 ? "2.0.0-meanings" : "2.0.0-sandhi",fingerprint,lifecycle:"REVIEW_ONLY"}};
      }};
  });
  return {cpId,topic,families};
});

export const addedCapacity = [...capacities.values()].reduce((a,b)=>a+b,0);
export const addedSources = scenes27.length + marked27.length + examples27.length + newSources + clauses.length + settings25.length + parts.length + examples.length + dialogueCount + scenes.length + senses.length
  + data.length + extraForms.length + events.length + ability.length + motion.length + 432 + 36 + 28;
