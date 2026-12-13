import assert from "node:assert/strict";
import { generateDi014RadarPieSet, DI014_TASKS, DI014_CONTEXT_IDS } from "./radar-pie-set";
import { renderDi014RadarSvg } from "./radar-svg";
import { renderDiPieSvg } from "../visuals/pie-svg";

/*
 * Independent oracle: every answer is recomputed from what a candidate can see (radar labels,
 * pie percentages and the printed total), never from the generator's own working.
 */
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
const ratio=(a:number,b:number)=>{const g=gcd(a,b);return `${a/g}:${b/g}`;};
const tasks=new Set<string>(),contexts=new Set<string>();let questions=0;
for(let i=0;i<600;i++){
  const seed=`DI-014-STRESS-${i}`,set=generateDi014RadarPieSet({seed});
  assert.deepEqual(set,generateDi014RadarPieSet({seed}),`${seed}: replay drift`);
  assert.deepEqual(set.questions.map(q=>q.difficulty),["Easy","Medium","Medium","Hard","Hard"]);
  contexts.add(set.radar.contextId!);
  const radar=renderDi014RadarSvg(set.radar),pie=renderDiPieSvg(set.pie);
  assert(radar.includes('data-radar-pie-radar="true"'));
  const topValueLabel=radar.match(/<text data-application-value="0" x="([0-9.]+)" y="([0-9.]+)" text-anchor="([^"]+)"[^>]*>(\d+)<\/text>/u);
  const maxTick=Math.max(...set.radar.radialTicks);
  const topRadialLabel=radar.match(new RegExp(`<text data-radial-label="${maxTick}" x="([0-9.]+)" y="([0-9.]+)"[^>]*>${maxTick}</text>`,"u"));
  assert(topValueLabel&&topRadialLabel,`${seed}: top radar point/ring labels are missing`);
  assert.equal(topValueLabel[3],"end");
  assert(set.radar.radialTicks.length<=11,`${seed}: too many rings`);
  assert(Math.max(...set.radar.points.map(p=>p.applications))<maxTick);
  for(const p of set.radar.points){assert(radar.includes(p.category));assert(radar.includes(`data-value="${p.applications}"`));}
  for(const s of set.pie.slices){assert(pie.includes(s.category));assert(pie.includes(`>${s.percent}%</text>`));}
  assert.equal(set.pie.slices.reduce((x,s)=>x+s.percent,0),100);
  assert(pie.includes(String(set.pie.totalValue)));
  assert(!/\b(A|B|C|D|E)\b/u.test(set.radar.points.map(p=>p.category).join(" ")),`${seed}: letter labels`);
  const cats=set.radar.points.map(p=>p.category),app=set.radar.points.map(p=>p.applications);
  const apr=set.pie.slices.map(s=>set.pie.totalValue*s.percent/100);
  for(const v of apr)assert(Number.isInteger(v),`${seed}: approvals not whole`);
  const rate=apr.map((b,n)=>100*b/app[n]!);
  for(const q of set.questions){
    questions++;tasks.add(q.kind);
    assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.equal(q.options[q.correctIndex],q.answer);
    assert(q.stem.endsWith("?"));assert(!/\d+\.\d+/u.test(q.answer));
    assert(!/^read\b/iu.test(q.explanation.keyIdea),`${seed}: key idea starts with Read`);
    const last=q.explanation.steps[q.explanation.steps.length-1]!;
    assert(last.replace(/\s/gu,"").includes(q.answer.replace(/\s/gu,"")),`${seed}/${q.kind}: last step does not state the answer`);
    const [a,b]=q.evidence!.categories as number[];
    const named=cats.filter(c=>q.stem.includes(c));
    if(q.evidence!.categories.length<=2)assert.equal(named.length,q.evidence!.categories.length,`${seed}/${q.kind}: stem names the wrong places`);
    let want:string;
    switch(q.kind){
      case "DIRECT_APPLICATIONS":want=String(app[a!]);break;
      case "APPROVED_COUNT_FROM_PIE":want=String(apr[a!]);break;
      case "CATEGORY_GAP":want=String(app[a!]!-apr[a!]!);break;
      case "CATEGORY_APPROVAL_RATE":want=`${rate[a!]}%`;break;
      case "APPLICATION_TO_APPROVAL_RATIO":want=ratio(app[a!]!,apr[a!]!);break;
      case "TWO_CATEGORY_APPROVED_TOTAL":want=String(apr[a!]!+apr[b!]!);break;
      case "TWO_CATEGORY_APPLICATION_TOTAL":want=String(app[a!]!+app[b!]!);break;
      case "REJECTED_TO_APPROVED_RATIO":want=ratio(app[a!]!-apr[a!]!,apr[a!]!);break;
      case "TWO_CATEGORY_REJECTED_TOTAL":want=String(app[a!]!+app[b!]!-apr[a!]!-apr[b!]!);break;
      case "GROUP_APPLICATION_TO_APPROVAL_RATIO":want=ratio(app[a!]!+app[b!]!,apr[a!]!+apr[b!]!);break;
      case "TOTAL_APPLICATION_TO_APPROVAL_RATIO":want=ratio(app.reduce((x,y)=>x+y,0),set.pie.totalValue);break;
      case "CROSS_CATEGORY_APPLICATION_APPROVAL_RATIO":want=ratio(app[a!]!,apr[b!]!);break;
      case "APPROVAL_RATE_DIFFERENCE":assert(rate[a!]!>rate[b!]!);want=`${rate[a!]!-rate[b!]!} percentage points`;break;
      case "HIGHEST_APPROVAL_RATE":{const m=Math.max(...rate);assert.equal(rate.filter(x=>x===m).length,1);want=cats[rate.indexOf(m)]!;break;}
      default:throw new Error(`unexpected kind ${q.kind}`);
    }
    assert.equal(q.answer,want,`${seed}/${q.kind}: answer does not match the visible data`);
  }
}
assert.deepEqual([...tasks].sort(),[...DI014_TASKS].sort());
assert.deepEqual([...contexts].sort(),[...DI014_CONTEXT_IDS].sort());
console.log("PASS_DI_014_RADAR_PIE_NATIVE_V2",JSON.stringify({sets:600,questions,tasks:tasks.size,contexts:contexts.size}));
