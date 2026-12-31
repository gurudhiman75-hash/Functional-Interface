import {createRng} from "../../../../core/deterministic-rng";
import {semanticHash} from "../../../../core/semantic-hash";
import type {PunjabiDifficulty, PunjabiGeneratedQuestion} from "../../../../core/types";
import {reviewExercises} from "./review-exercises";

export const reviewCapacity = Object.values(reviewExercises).reduce((sum, rows)=>sum+rows.length,0);
export const reviewLimits = new Map(Object.keys(reviewExercises).map(id=>[id,52] as const));

type Family = {
  familyId: string;
  subtype: string;
  targetDifficulties: readonly PunjabiDifficulty[];
  generate(seed:number, difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion;
};

// Append slots in Studio only. Keep the original ordinals and question IDs.
export function withReviewExercises<T extends Family>(cpId:string, family:T):T {
  const {familyId,subtype}=family;
  const selector=cpId+"-"+familyId;
  const rows=reviewExercises[selector];
  const size=reviewLimits.get(selector);
  if(!rows || !size)return family;
  const original=size-rows.length;
  // Balance the full selector without moving any original answer.
  const remaining=[13,13,13,13];
  for(let i=1;i<=original;i++){
    const slot=family.generate(i,family.targetDifficulties[0]!).correctIndex;
    remaining[slot]=remaining[slot]!-1;
  }
  if(remaining.some(n=>n<0))throw new Error("Unbalanced source answers in "+selector);
  const positions=createRng(selector+":review").shuffle(
    remaining.flatMap((count,slot)=>Array<number>(count).fill(slot)));
  return {...family,generate(seed:number,difficulty:PunjabiDifficulty):PunjabiGeneratedQuestion {
    const rank=((seed-1)%size+size)%size;
    if(rank<original)return family.generate(rank+1,difficulty);
    const i=rank-original;
    const [stem,key,b,c,d,explanation]=rows[i]!;
    const ref=selector+"-REV-"+String(i+1).padStart(3,"0");
    const correctIndex=positions[i]!;
    const options=createRng(ref).shuffle([b,c,d]);
    options.splice(correctIndex,0,key);
    const fingerprint=semanticHash([ref,stem,...options,key]);
    return {id:ref+"-"+fingerprint,stem,options,correctIndex,explanation,difficulty,
      metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId,familyId,subtype,difficulty,
        language:"pa-Guru",seed,authorityIds:[ref],generatorRevision:"3.1.0-review",
        fingerprint,lifecycle:"REVIEW_ONLY"}};
  }};
}
