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
assert.throws(()=>generateGames({patternId:"GAM-QL-019"}));
assert.throws(()=>generateGames({canonicalProblemId:"GAM-CP-001",questionLanguageId:"GAM-QL-007"}));
assert.equal(new Set(generateGames({count:30}).questions.map(q=>q.qlId)).size,18);
console.log("GAM-001 checks passed");

// Solve from the printed scorecard, ignoring the generator's standings and labels.
function readScorecard(setup:string){
  const teams=Array.from("ABCDE");
  const scores=new Map(teams.map(team=>[team,new Map<string,number>()]));
  for(const [,a,x,y,b] of setup.matchAll(/([A-E]) (\d+)–(\d+) ([A-E])/g)){
    assert.notEqual(a,b);
    scores.get(a!)!.set(b!,Number(x));
    scores.get(b!)!.set(a!,Number(y));
  }
  const deduction=setup.match(/Team ([A-E]) loses 3/)?.[1];
  const win=Number(setup.match(/win earns (\d)/)![1]);
  const tally=teams.map(team=>{
    const goals=scores.get(team)!;
    assert.equal(goals.size,4);
    let points=team===deduction?-3:0, gf=0, gd=0;
    for(const [opponent,g] of goals){
      const margin=g-scores.get(opponent)!.get(team)!;
      gf+=g;
      gd+=margin;
      points+=margin===0?1:margin<0?0:win+Number(setup.includes("extra point") && margin>=2);
    }
    return {team,points,gf,gd};
  });
  const leaders=tally.filter(row=>row.points===Math.max(...tally.map(r=>r.points)));
  let winner=leaders[0]!.team;
  if(setup.includes("ranks higher") || setup.includes("goal difference")){
    assert.equal(leaders.length,2);
    const a=leaders[0]!,b=leaders[1]!;
    const difference=setup.includes("ranks higher")
      ? scores.get(a.team)!.get(b.team)!-scores.get(b.team)!.get(a.team)!
      : setup.includes("still tied")?a.gf-b.gf:a.gd-b.gd;
    if(setup.includes("still tied"))assert.equal(a.gd,b.gd);
    assert.notEqual(difference,0);
    winner=difference>0?a.team:b.team;
  } else assert.equal(leaders.length,1);
  return (ask:string)=>{
    if(ask.includes("first"))return winner;
    const team=tally.find(row=>ask.includes(" "+row.team+" "))!;
    return String(ask.includes("points")?team.points:team.gf);
  };
}

for(let id=13;id<=18;id++)for(const exam of ["SSC","IBPS PO"]){
  const request={patternId:"GAM-QL-0"+id,exam,count:250,seed:"linked-1"};
  const en=generateGames(request).questions;
  assert.deepEqual(generateGames(request).questions,en);
  assert.equal(new Set(en.map(q=>q.questionId)).size,250);
  assert.equal(new Set(en.map(q=>q.fingerprint)).size,250);
  assert.equal(new Set(en.map(q=>q.passageId)).size,84);
  for(let index=0;index<en.length;){
    const parent=en[index]!;
    const count=Number(parent.passageQuestionCount);
    assert.ok(count===2||count===3);
    const solveChild=readScorecard(String(parent.setupText));
    for(let i=0;i<count;i++){
      const q=en[index+i]!;
      assert.equal(q.passageQuestionNumber,i+1);
      assert.equal(q.passageQuestionCount,count);
      assert.equal(q.passageId,parent.passageId);
      assert.equal(q.setupText,parent.setupText);
      assert.equal(q.stem,q.setupText+"\n\n"+q.childStem);
      assert.equal(q.options![q.correctIndex!],solveChild(String(q.childStem)));
      assert.equal(new Set(q.options).size,exam==="SSC"?4:5);
      assert.equal(q.questionBankWritable,false);
    }
    index+=count;
  }
  for(const language of ["hi","pa"] as const){
    const native=generateGames({...request,language}).questions;
    native.forEach((q,i)=>{
      const ref=en[i]!;
      assert.equal(q.passageId,ref.passageId);
      assert.equal(q.passageQuestionNumber,ref.passageQuestionNumber);
      assert.deepEqual(q.options,ref.options);
      assert.equal(q.correctIndex,ref.correctIndex);
      assert.deepEqual(q.structuredPrompt,ref.structuredPrompt);
      assert.deepEqual(q.stem!.match(/\d+/g),ref.stem!.match(/\d+/g));
      assert.deepEqual(q.explanation!.match(/\d+/g),ref.explanation!.match(/\d+/g));
      assert.match(q.explanation!,language==="hi"?/\p{Script=Devanagari}/u:/\p{Script=Gurmukhi}/u);
    });
  }
}
for(const count of [1,2,3,4,5,6,7,8,10,11,50]){
  const rows=generateGames({count,canonicalProblemId:"GAM-CP-006"}).questions;
  assert.equal(rows.length,count);
  assert.ok(rows.every(q=>count===1||Number(q.passageQuestionCount)>=2));
}
console.log("Linked standings checks passed");
