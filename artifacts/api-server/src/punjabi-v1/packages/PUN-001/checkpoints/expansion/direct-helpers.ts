// Shared builders for the plain one-line question sets.
import type {PracticeRow,PracticeSet} from "./practice";

export const lines=(s:string)=>s.normalize("NFC").trim().split("\n").map(l=>l.split("|"));
export const directSets:PracticeSet[]=[];
export function directFamily(cp:string,familyId:string,subtype:string,name:string,difficulty:PracticeSet["difficulty"]="Easy"){
  const rows:PracticeRow[]=[];
  directSets.push({cp,familyId,subtype,name,difficulty,rows});
  return (stem:string,answer:string,wrong:string[],note:string)=>{
    if(wrong.length!==3||new Set([answer,...wrong]).size!==4)throw Error(`${cp}-${familyId}: ${stem}`);
    rows.push([`${cp}-${familyId}-${rows.length+1}`,stem.normalize("NFC"),answer,wrong[0]!,wrong[1]!,wrong[2]!,note.normalize("NFC")]);
  };
}
// The four words are printed in the question. The answer takes each place in turn.
export function among(add:ReturnType<typeof directFamily>,kind:string,source:string,which="ਕਿਹੜਾ"){
  lines(source).forEach(([answer,rest,note],i)=>{
    const wrong=rest!.split(","),shown=[...wrong];
    shown.splice(i%4,0,answer!);
    add(`‘${shown.join(", ")}’ ਵਿੱਚੋਂ ${kind} ${which} ਹੈ?`,answer!,wrong,note!);
  });
}
