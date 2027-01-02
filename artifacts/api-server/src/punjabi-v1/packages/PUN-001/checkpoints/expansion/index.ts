import {theorySets} from "./theory";
import {links} from "./applications";
import {extend} from "./contexts";
import {separateInstruction} from "../presentation";
import {formSets} from "./grammar-forms";
import {affixSets} from "../CP008/application";
import {verbSets} from "../CP006/application";
import {nounPronounSets} from "../CP003/practice-sets";
import "./direct-sets";
import "./direct-sets-more";
import "./paper-sets";
import {directSets} from "./direct-helpers";
import {wordMeaningSets} from "../CP009/practice-sets";
import {modifierSets} from "../CP005/application";
import {createRng} from "../../../../core/deterministic-rng";
import {semanticHash} from "../../../../core/semantic-hash";
import type {PunjabiQuestionFamilyDefinition} from "../../../../core/types";
import {CP002_ACTIVE_AUTHORITIES} from "../CP002/CP002-authority-pool";
import {generateCP002F01} from "../CP002/generator";
import {authoredSets,type PracticeSet,type PracticeRow} from "./practice";
import {spellingContexts} from "./spelling";

import {relationSets} from "../CP007/application";

const targets=new Map(CP002_ACTIVE_AUTHORITIES.map((x,i)=>[x.id,{x,i}] as const));
const spelling:PracticeSet={
  cp:"CP002", familyId:"F08", name:"ਵਾਕ ਵਿੱਚ ਸ਼ੁੱਧ ਸ਼ਬਦ", subtype:"SPELLING_IN_NEW_CONTEXT", difficulty:"Medium",
  rows:spellingContexts.map(([id,word,sentence]):PracticeRow=>{
    const source=targets.get(id);
    if(!source||source.x.correct!==word||sentence.split(word).length!==2)
      throw new Error(`Invalid CP002 spelling context ${id}`);
    const [a,b,c]=source.x.incorrect;
    const blank=sentence.replace(word,"___");
    const stem=`“${blank}”\nਵਾਕ ਪੂਰਾ ਕਰਨ ਲਈ ਸ਼ੁੱਧ ਸ਼ਬਦ ਚੁਣੋ।`;
    const note=generateCP002F01(source.i+1,"Easy").explanation;
    return [`CP002-EX-${id}`,stem,word,a!,b!,c!,`${sentence} ${note}`];
  }),
};

export const practiceSets:readonly PracticeSet[]=[spelling,...theorySets,...authoredSets,...nounPronounSets,...modifierSets,...verbSets,...relationSets,...affixSets,...formSets,...wordMeaningSets,...directSets].map(extend);
export const extraCapacity=practiceSets.reduce((n,s)=>n+s.rows.length,0);
export const practiceSourceStatus="REVIEW_PENDING" as const;

function buildFamily(set:PracticeSet):PunjabiQuestionFamilyDefinition {
  const {cp,familyId,name,subtype,rows}=set;
  const cpId="PUN-001-"+cp;
  const order=Array.from({length:Math.ceil(rows.length/4)},(_,block)=>
    createRng(`${cpId}:${familyId}:${block}`).shuffle([0,1,2,3]));
  return {familyId,subtype,name,targetDifficulties:[set.difficulty],
    generate(seed,difficulty) {
      if(difficulty!==set.difficulty||!Number.isSafeInteger(seed))throw new Error(`Invalid ${cpId}-${familyId} request`);
      const i=((seed-1)%rows.length+rows.length)%rows.length;
      const [id,stem,answer,a,b,c,explanation]=rows[i]!;
      const options=createRng(`${id}:choices`).shuffle([a,b,c]);
      const correctIndex=order[Math.floor(i/4)]![i%4]!;
      options.splice(correctIndex,0,answer);
      const fingerprint=cp+"-EX-"+semanticHash([cpId,familyId,id,stem,answer,...options]);
      return {
        id:`${cpId}-${familyId}-${fingerprint}`,stem:separateInstruction(stem),options,correctIndex,explanation,difficulty,
        metadata:{engine:"punjabi-v1",packageId:"PUN-001",cpId,familyId,subtype,difficulty,
          language:"pa-Guru",seed,authorityIds:cp==="CP002"?[id,spellingContexts[i]![0]]:[id,...(links.get(id)??[])],
          generatorRevision:"3.0.0-practice",fingerprint,lifecycle:"REVIEW_ONLY"},
      };
    },
  };
}

const additions=new Map<string,PunjabiQuestionFamilyDefinition[]>();
for(const set of practiceSets){
  additions.set(set.cp,[...(additions.get(set.cp)??[]),buildFamily(set)]);
}
export function addedFamilies(cp:string):readonly PunjabiQuestionFamilyDefinition[]{
  const family=additions.get(cp);
  return family??[];
}
export const extraLimits=new Map(practiceSets.map(s=>[`PUN-001-${s.cp}-${s.familyId}`,s.rows.length] as const));
