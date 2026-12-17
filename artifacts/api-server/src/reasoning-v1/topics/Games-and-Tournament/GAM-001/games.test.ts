import assert from "node:assert/strict";
import {gamesRules} from "./runtime";
import {generateGames} from "./studio";

// Recover the answer from the printed English problem, without generator metadata.
function solve(rule:number,stem:string):string {
  const nums=stem.match(/\d+/g)!.map(Number);
  const [a=0,b=0,c=0,d=0,e=0,f=0]=nums;
  if(rule<3){
    const legs=stem.includes("twice")?2:1;
    const games=(n:number)=>Array.from({length:n},(_,i)=>i*legs*a).reduce((x,y)=>x+y,0);
    if(rule===1){
      const candidates=Array.from({length:60},(_,i)=>i+1).filter(n=>games(n)===b);
      assert.equal(candidates.length,1);
      return String(candidates[0]);
    }
    return String(games(b)-c);
  }
  if(rule===3 || rule===4){
    let active=a, played=0;
    while(active>(b||1)){active--;played++;}
    return String(played);
  }
  if(rule===5){
    let bracket=1;
    while(bracket<a)bracket*=2;
    return String(bracket-a);
  }
  if(rule===6)return String(d*a+e);
  if(rule===7)return String(d-e*a);
  if(rule===8){
    const valid=Array.from({length:e-d+1},(_,w)=>w).filter(w=>a*w+(e-d-w)===f);
    assert.equal(valid.length,1);
    return String(valid[0]);
  }
  const [,results,ask]=stem.split("\n");
  const correction=ask!.match(/fact, (\w) beat (\w)/);
  const seen=new Set<string>();
  const table=new Map<string,number>();
  for(const line of results!.split(", ")){
    const [left,sign,right]=line.split(" ") as [string,string,string];
    assert.notEqual(left,right);
    const pair=[left,right].sort().join("");
    seen.add(pair);
    const reverse=correction && correction[1]===right && correction[2]===left;
    for(const team of [left,right]){
      const points=sign==="="?1:team===(reverse?right:left)?3:0;
      table.set(team,(table.get(team)??0)+points);
    }
  }
  assert.equal(seen.size,10);
  assert.equal(table.size,5);
  const winners=[...table].filter(([,score])=>[...table.values()].filter(v=>v>score).length===(rule===10?1:0));
  assert.equal(winners.length,1);
  return winners[0]![0];
}

for(const spec of gamesRules) for(const exam of ["SSC","IBPS PO"]){
  const req={packageId:"GAM-001",questionLanguageId:spec.qlId,exam,seed:"review",count:250};
  const batch=generateGames(req);
  assert.deepEqual(generateGames(req),batch);
  assert.equal(new Set(batch.questions.map(q=>q.stem)).size,250);
  for(const q of batch.questions){
    assert.equal(q.questionBankWritable,false);
    assert.equal(q.publiclyPublishable,false);
    assert.equal(new Set(q.options).size,exam==="SSC"?4:5);
    assert.equal(q.options![q.correctIndex!],solve(spec.rule,q.stem!));
    assert.equal(q.answer,q.options![q.correctIndex!]);
  }
  for(const language of ["hi","pa"] as const){
    generateGames({...req,language}).questions.forEach((q,i)=>{
      const en=batch.questions[i]!;
      assert.deepEqual(q.structuredPrompt,en.structuredPrompt);
      assert.deepEqual(q.options,en.options);
      assert.equal(q.correctIndex,en.correctIndex);
      assert.match(q.explanation!,language==="hi"?/\p{Script=Devanagari}/u:/\p{Script=Gurmukhi}/u);
      assert.deepEqual(q.explanation!.match(/\d+/g),en.explanation!.match(/\d+/g));
    });
  }
}
assert.throws(()=>generateGames({count:251}));
assert.throws(()=>generateGames({patternId:"GAM-QL-013"}));
assert.throws(()=>generateGames({canonicalProblemId:"GAM-CP-001",questionLanguageId:"GAM-QL-007"}));
assert.equal(new Set(generateGames({count:12}).questions.map(q=>q.qlId)).size,12);
console.log("GAM-001 checks passed");
