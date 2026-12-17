import {strict as assert} from "node:assert";
import {generatePermutationEngineBatch} from "./permutation-learner-polish";
import {pncPracticePackage} from "./pnc-practice";
import type {QuestionStudioGenerationRequest} from "./engine-types";

function expectAnswer(id:number,[a,b,c]:number[]):string {
  let result=0;
  if(id===303 || id===304){
    // Count pairs outside the repeated line, or enumerate all eligible four-point sets.
    for(let i=0;i<a;i++)for(let j=i+1;j<a;j++){
      if(id===303){ if(j>=b || (i===0 && j===1))result++; }
      else for(let k=j+1;k<a;k++)for(let l=k+1;l<a;l++)if(k>=b)result++;
    }
  }else if(id===305 || id===306){
    let counts=[1];
    for(let i=0;i<(id===305?a+b:a);i++){
      const choices=id===305 && i>=a?3:2;
      counts.push(0);
      for(let j=counts.length-1;j>0;j--) counts[j]+=choices*counts[j-1];
    }
    result=id===305?counts.slice(1).reduce((x,y)=>x+y,0):counts[b];
  }else if(id===307 || id===308){
    const visit=(pos:number,hits:number)=>{
      if(hits>c)return;
      if(pos===a){if(hits===c)result++;return;}
      for(let x=(id===307||pos===0?1:0);x<=b;x++)visit(pos+1,hits+Number(x===(id===307?1:0)));
    };
    visit(0,0);
  }else if(id===309 || id===310){
    for(let i=0;i<=a;i++)for(let j=0;j<=a;j++)for(let k=0;k<=a;k++)
      if(id===309?i+j+k===a+b:i+j+k>=3*a-b)result++;
  }else if(id===311){
    const sizes=new Set<number>();
    for(const z of c?[c]:[b+1,a+b,a+b+1]){
      const sums=new Set<number>();
      for(let mask=1;mask<=7;mask++)sums.add((mask&1?a:0)+(mask&2?b:0)+(mask&4?z:0));
      sizes.add(sums.size);
    }
    if(sizes.size>1)return "Cannot be determined";
    result=[...sizes][0];
  }else{
    const counts=new Set<number>();
    for(const common of c<0?[0,1]:[c]){
      const union=new Set([...Array(a).keys(),...Array.from({length:b},(_,j)=>a-common+j)]);
      let pairs=0;
      for(const x of union)for(const y of union)if(x<y)pairs++;
      counts.add(pairs);
    }
    if(counts.size>1)return "Cannot be determined";
    result=[...counts][0];
  }
  return String(result);
}

const def=pncPracticePackage();
assert.deepEqual(def.cpIds,["PNC-CP-014","PNC-CP-015","PNC-CP-016","PNC-CP-017","PNC-CP-018"]);
const expectedSizes=[75,65,53,63,66,66,66,66,126,108];
const generate=(request:QuestionStudioGenerationRequest)=>generatePermutationEngineBatch({packageId:"PNC-004",...request})!.questions;
// A standard package run needs neither a CP filter nor individual QL IDs.
assert.equal(def.enabled,true);
for(const language of ["en","hi","pa"] as const){
  const batch=generate({language,count:10,seed:"standard-package-run"});
  assert.deepEqual(batch.map(q=>q.qlId).sort(),Array.from({length:10},(_,i)=>"PNC-QL-"+(303+i)));
  assert.deepEqual([...new Set(batch.map(q=>q.canonicalProblemId))].sort(),def.cpIds);
  assert.ok(batch.every(q=>q.language===language && q.packageId===def.packageId));
}
const digits=(x:unknown)=>String(x).match(/\d+/g)?.sort()??[];
const owners=new Map<string,number>();
let checked=0;
for(let id=303;id<=312;id++){
  const visited=new Set<number>();
  const positions=new Set<number>();
  const answers=new Set<string>();
  const questionLanguageId="PNC-QL-"+id;
  for(let seed=0;seed<24;seed++){
    const batches=(["en","hi","pa"] as const).map(language=>generate({questionLanguageId,seed:"pnc-audit-"+seed,count:50,language}));
    for(const batch of batches)assert.equal(new Set(batch.map(q=>q.stem)).size,50);
    positions.add(batches[0][0].correctIndex!);
    answers.add(String(batches[0][0].answer));
    for(let j=0;j<50;j++){
      const en=batches[0][j];
      const meta=en.metadata as {practiceState:number;parameters:number[]};
      if(!visited.has(meta.practiceState)){
        visited.add(meta.practiceState);
        assert.equal(en.answer,expectAnswer(id,meta.parameters),questionLanguageId);
        checked++;
      }
      for(const batch of batches){
        const q=batch[j];
        assert.equal(q.qlId,questionLanguageId);
        assert.equal(q.canonicalProblemId,def.cpIds[Math.floor((id-303)/2)]);
        assert.equal(q.testEligible,false);
        assert.equal(q.publiclyPublishable,false);
        assert.equal(q.correctIndex,en.correctIndex);
        assert.equal(q.options![q.correctIndex!],q.answer);
        assert.equal(new Set(q.options).size,4);
        assert.deepEqual(q.options!.map(digits),en.options!.map(digits));
        assert.deepEqual(digits(q.stem),digits(en.stem));
        assert.deepEqual(digits(q.explanation),digits(en.explanation));
        assert.doesNotMatch(String(q.stem)+q.explanation,/NaN|undefined|\[object Object\]/);
        assert.equal(owners.get(q.stem!)??id,id);
        owners.set(q.stem!,id);
      }
    }
  }
  assert.equal(positions.size,4);
  assert.ok(answers.size>=3,questionLanguageId);
  assert.equal(visited.size,expectedSizes[id-303]);
}
for(const canonicalProblemId of def.cpIds) {
  const batch=generate({canonicalProblemId,count:50});
  assert.equal(new Set(batch.map(q=>q.qlId)).size,2);
  assert.ok(batch.every(q=>q.canonicalProblemId===canonicalProblemId));
}
for(const difficulty of ["Easy","Moderate","Hard"]){
  const req={difficulty,count:50,seed:"repeat"};
  const batch=generate(req);
  assert.deepEqual(batch,generate(req));
  assert.ok(batch.every(q=>q.difficulty===(difficulty==="Moderate"?"Medium":difficulty)));
}
assert.throws(()=>generate({questionLanguageId:"PNC-QL-303",canonicalProblemId:"PNC-CP-018"}));
assert.throws(()=>generate({count:51}));
assert.throws(()=>generate({count:0}));
console.log({checked,translations:checked*3});
