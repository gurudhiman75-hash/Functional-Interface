import { advanced } from "./advanced-check";
import assert from "node:assert/strict";
import { supplements, cpTitles, capacities } from "./index";
import { grammar } from "./examples";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter, PUN_001_PACKAGE_V1 as pkg } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";
import { punKey } from "../../../../../question-studio/pun-selection";

import { CP016_FAMILIES } from "../CP016";
import { CP017_FAMILIES } from "../CP017";
import { CP018_FAMILIES } from "../CP018";
import { CP019_FAMILIES } from "../CP019";
import { CP020_FAMILIES } from "../CP020";

import { data } from "./cp021-data";
import { extraForms } from "./cp021";

const pattern = (w: string) => {
  const [a,b] = w.split("-");
  if (a === b) return "ਪੂਰੇ ਸ਼ਬਦ ਦਾ ਦੁਹਰਾਅ";
  if (extraForms.includes(w)) return "ਪਹਿਲੇ ਸ਼ਬਦ ਦੀ ਗੂੰਜ";
  if ("ਦਿਨ ਸੁੱਖ ਚੰਗਾ ਜਿੱਤ ਲਾਭ ਉੱਚਾ ਛੋਟਾ ਅੰਦਰ ਉੱਪਰ ਅੱਗੇ".split(" ").includes(a!)) return "ਵਿਰੋਧੀ ਅਰਥ";
  return "ਦੋ ਰਿਸ਼ਤੇ ਜਾਂ ਪਦਵੀਆਂ";
};
function check21(f: string, ids: number[], stem: string, options: string[]) {
  const no = Number(f.slice(1));
  const lookup = (w: string) => data.find((r) => r[0] === w)!;
  const quotes = Array.from(stem.matchAll(/‘([^’]+)’/gu), (m) => m[1]!);
  if (no === 19) return pattern(quotes[0]!);
  if (no === 20) {
    const valid = options.filter((w) => pattern(w) === pattern(quotes[0]!));
    assert.equal(valid.length, 1);
    return valid[0]!;
  }
  if (no === 21) {
    const label = stem.split(" — ")[1]!.slice(0,-1);
    const count = stem.split("।")[0]!.split(", ").filter((w) => pattern(w) === label).length;
    return ["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"][count]!;
  }
  const [word,cue,context,rule] = data[ids[0]!]!;
  switch ((no-1)%6) {
    case 0: assert.equal(quotes[0],cue); return word;
    case 1: assert.equal(stem,context); return word;
    case 2: return stem.split("\n").slice(0,2).map((line) => data.find((r) => r[1] === line.slice(3))![0]).join(" / ");
    case 3: return lookup(quotes[0]!)[1];
    case 4: {
      if (cue.includes(" + ")) {
        const [x,y,z] = rule.split(" ");
        return x+" + "+y+" → "+z;
      }
      const valid = options.filter((o) => {
        const [w,c] = o.split(" — ");
        return (lookup(w!)[1] === c) !== stem.includes("ਗ਼ਲਤ");
      });
      assert.equal(valid.length,1,stem);
      return valid[0]!;
    }
    default: {
      const a = lookup(quotes[0]!)[1] === quotes[1];
      const b = lookup(quotes[2]!)[1] === quotes[3];
      return a ? (b ? "ਦੋਵੇਂ ਸਹੀ" : "ਸਿਰਫ਼ ਪਹਿਲਾ ਸਹੀ") : b ? "ਸਿਰਫ਼ ਦੂਜਾ ਸਹੀ" : "ਦੋਵੇਂ ਗ਼ਲਤ";
    }
  }
}
assert.equal(new Set([...data.map((r) => r[0]), ...extraForms]).size,140);
assert.equal(new Set(data.map((r) => r[1])).size,120);

import { motion, events, ability, verbs } from "./cp022-data";

// Reconstruct keys from the source records and the material visible in the stem.
const voiceRecords = events.map(([agent,obj,g,v,part,mode],i)=>{
  const vs=verbs.find((row)=>row.some((form)=>form===v))!;
  const prefix=mode==="ask"?"ਕੀ ":"";
  const suffix=mode==="ask"?"?":"।";
  const body=[obj,part,mode==="negative"?"ਨਹੀਂ":""].filter(Boolean).join(" ")+" ";
  const tail=vs[g]+" "+[
    ["ਗਿਆ","ਜਾਂਦਾ ਹੈ","ਜਾਵੇਗਾ"],["ਗਈ","ਜਾਂਦੀ ਹੈ","ਜਾਵੇਗੀ"],
    ["ਗਏ","ਜਾਂਦੇ ਹਨ","ਜਾਣਗੇ"],["ਗਈਆਂ","ਜਾਂਦੀਆਂ ਹਨ","ਜਾਣਗੀਆਂ"],
  ][g]![Math.floor(i/40)]!;
  const active=prefix+agent+(i<40?" ਨੇ ":" ")+body+v+(i>=40&&i<80?" ਹੈ":"")+suffix;
  const passive=prefix+agent+" ਵੱਲੋਂ "+body+tail+suffix;
  const omitted=prefix+body+tail+suffix;
  return {active,passive,omitted,tail,gap:passive.replace(tail,"___"),
    ongoing:prefix+agent+" ਵੱਲੋਂ "+body+vs[g]+" ਜਾ "+["ਰਿਹਾ ਹੈ","ਰਹੀ ਹੈ","ਰਹੇ ਹਨ","ਰਹੀਆਂ ਹਨ"][g]+suffix};
});
const labels22=new Map<string,string>();
for (const r of voiceRecords) {
  labels22.set(r.active,"ਕਰਤਰੀ ਵਾਚ");
  labels22.set(r.passive,"ਕਰਮਣੀ ਵਾਚ");
  labels22.set(r.omitted,"ਕਰਮਣੀ ਵਾਚ");
}
for (const [w] of ability) labels22.set(w,"ਭਾਵ ਵਾਚ");
for (const w of motion) labels22.set(w,"ਕਰਤਰੀ ਵਾਚ");
function check22(f:string,id:number,stem:string) {
  const no=Number(f.slice(1));
  const texts=Array.from(stem.matchAll(/“([^”]+)”/gu),m=>m[1]!);
  const kind=texts.map((line)=>labels22.get(line));
  if (no===4) return kind.join(" / ");
  if ([6,12,18,20,22,24].includes(no)) {
    assert(kind.every(Boolean),stem);
    if (no===24) return ["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"][kind.filter(x=>x==="ਕਰਮਣੀ ਵਾਚ").length]!;
    const label=no===20?"ਭਾਵ ਵਾਚ":stem.includes("ਕਰਤਰੀ ਵਾਚ")?"ਕਰਤਰੀ ਵਾਚ":"ਕਰਮਣੀ ਵਾਚ";
    assert.equal(kind.filter(x=>x===label).length,1);
    return ["ਪਹਿਲਾ ਵਾਕ","ਦੂਜਾ ਵਾਕ","ਤੀਜਾ ਵਾਕ","ਚੌਥਾ ਵਾਕ"][kind.indexOf(label)]!;
  }
  if (no===21) return ability.find(([line])=>line===texts[0])![1];
  if (no===23) return voiceRecords[id-12]!.ongoing;
  if ([1,3,8,10,14,16].includes(no))
    return texts.map((line)=>voiceRecords.find((r)=>r.gap===line)!.tail).join(" / ");
  if ([2,9,15].includes(no)) return voiceRecords.find(r=>r.active===texts[0])!.passive;
  if ([5,11,17].includes(no)) return voiceRecords.find(r=>r.passive===texts[0])!.active;
  const [a,b]=texts.map((line)=>{
    const [active,passive]=line.split(" → ");
    return voiceRecords.find(r=>r.active===active)!.passive===passive;
  });
  return a?(b?"ਦੋਵੇਂ ਸਹੀ":"ਸਿਰਫ਼ ਪਹਿਲੀ ਸਹੀ"):b?"ਸਿਰਫ਼ ਦੂਜੀ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ";
}
assert.equal(new Set(voiceRecords.map(r=>r.active)).size,120);
assert.equal(new Set(ability.map(([s])=>s)).size,40);
for (let start=0;start<120;start+=40) {
  for(let g=0;g<4;g++) assert.equal(events.slice(start,start+40).filter(r=>r[2]===g).length,10);
}

const normalized = (stem:string)=>stem.normalize("NFC").toLowerCase().replace(/[^a-z0-9\u0900-\u097f\u0a00-\u0a7f]+/g," ").trim();
const existing = new Set<string>();
for(const f of [...CP016_FAMILIES,...CP017_FAMILIES,...CP018_FAMILIES,...CP019_FAMILIES]){
  for(let seed=1;seed<=f.semanticCapacity;seed++){
    existing.add(normalized(f.generate(seed,f.targetDifficulties[0]!).stem));
  }
}
for (const f of CP020_FAMILIES) {
  for(let seed=1;seed<=f.semanticCapacity;seed++){
    const stem=normalized(f.generate(seed,f.targetDifficulties[0]!).stem);
    assert.ok(!existing.has(stem),stem);
    existing.add(stem);
  }
}
const stems=new Set<string>(), ids=new Set<string>();
const request={packageId:"PUN-001",language:"pa" as const,seed:"grammar-audit",count:12};
assert.deepEqual(pkg.cpIds,Object.keys(cpTitles));
for(const cp of supplements){
  const n=Number(cp.cpId.slice(-3));
  const cpStems=new Set<string>();
  for(const f of cp.families){
    const difficulty=f.targetDifficulties[0]!;
    const count=capacities.get(cp.cpId+"-"+f.familyId)!;
    const input={...request,count,canonicalProblemId:cp.cpId+"-"+f.familyId,difficulty};
    const output={questions:[] as Record<string,unknown>[]};
    while(output.questions.length<count){
      const page={...input,count:Math.min(50,count-output.questions.length),
        punExcludedKeys:output.questions.map(q=>punKey(q.stem,q.options))};
      const sample=await adapter.generate(page);
      assert.equal(sample.questions.length,page.count);
      assert.deepEqual(sample,await adapter.generate(page));
      output.questions.push(...sample.questions);
    }
    const positions=[0,0,0,0];
    for(const q of output.questions){
      const stem=String(q.stem);
      const key=normalized(stem);
      assert.ok(!existing.has(key),stem);
      assert.ok(!stems.has(key),stem);
      stems.add(key);
      assert.ok(!ids.has(String(q.questionId)));
      ids.add(String(q.questionId));
      cpStems.add(stem);
      assert.equal(q.cpId,cp.cpId);
      assert.equal(q.familyId,f.familyId);
      assert.equal(q.difficulty,difficulty);
      assert.equal(q.manualApprovalRequired,true);
      assert.equal(q.publiclyPublishable,false);
      assert.equal(q.testEligible,false);
      const options=q.options as string[];
      assert.equal(options.length,4);
      assert.equal(new Set(options.map(v=>v.normalize("NFC").trim())).size,4,stem);
      assert.ok(!/[a-zA-Z]|undefined|NaN/.test([stem,q.explanation,...options].join("")),stem);
      assert.ok(String(q.explanation).length>=24);
      const idx=Number(q.correctIndex);
      assert.ok(idx>=0 && idx<4);
      positions[idx]=positions[idx]!+1;
      const [a,b]=(q.authorityIds as string[]).map(v=>Number(v.slice(-3))-1);
      let expected:string;
      if(n===21){
        expected=check21(f.familyId,[a!,b!],stem,options);
      }else if(n===22){
        const no=Number(f.familyId.slice(1));
        if([40,43,46].includes(no)){
          assert(options.every(x=>x.includes(" ਨਹੀਂ ")));
          assert.equal(new Set(options.map(x=>x.split("ਨਹੀਂ ")[1])).size,2);
        }
        if([41,44,47].includes(no)){
          const phrase=String(q.explanation).match(/ਇੱਥੇ ‘([^’]+)’/)?.[1];
          assert(phrase && stem.includes(phrase),stem);
        }
        expected=no<=24 ? check22(f.familyId,a!,stem) : advanced(no,(q.authorityIds as string[]).map(id=>Number(id.slice(-3))-1),stem);
        assert((q.authorityIds as string[]).every(id=>Number(id.slice(-3))>=1 && Number(id.slice(-3))<=632));
      }else{
        expected=grammar[cp.topic]![a!]![0]+(b===undefined?"":" / "+grammar[cp.topic]![b]![0]);
      }
      assert.equal(options[idx],expected,stem);
    }
    assert.deepEqual(positions,[count/4,count/4,count/4,count/4]);
    const used=output.questions.map(q=>punKey(q.stem,q.options));
    await assert.rejects(adapter.generate({...input,count:1,punExcludedKeys:used}),/No unused/);
  }
  if(n<19) continue;
  for(const difficulty of ["Easy","Medium","Hard","Mixed"]){
    const questions=(await adapter.generate({...request,canonicalProblemId:cp.cpId,difficulty,count:difficulty==="Mixed"?50:20})).questions;
    assert.equal(new Set(questions.map(q=>q.stem)).size,questions.length);
    assert.ok(questions.every(q=>cpStems.has(String(q.stem))));
  }
}
for (const cpId of pkg.cpIds.slice(15)) {
  const sample = {...request,canonicalProblemId:cpId,difficulty:"Mixed",count:50};
  const full = (await adapter.generate(sample)).questions;
  assert.equal(new Set(full.map(q=>punKey(q.stem,q.options))).size,50,cpId);
  const first = (await adapter.generate({...sample,count:9})).questions;
  const keys = first.map(q=>punKey(q.stem,q.options));
  const next = (await adapter.generate({...sample,count:9,punExcludedKeys:keys})).questions;
  assert.ok(next.every(q=>!keys.includes(punKey(q.stem,q.options))));
}
assert.equal(stems.size,3732);
console.log("Passed 3732 questions, 75 families and 3 new checkpoint rotations");

for(const [cpId,levelSize] of [["PUN-001-CP021",280],["PUN-001-CP022",320]] as const) {
for (const difficulty of ["Easy","Medium","Hard","Mixed"]) {
  for (let i=0; i<12; i++) {
    const input = {...request,canonicalProblemId:cpId,difficulty,count:50,seed:cpId+"-"+i};
    const { questions } = await adapter.generate(input);
    const targets = questions.map(q => (q.authorityIds as string[])[0]);
    assert.equal(new Set(targets).size,50,difficulty+" "+i);
  }
  const capacity = cpId.endsWith("022") ? (difficulty==="Mixed"?2832:difficulty==="Easy"?752:1040) :
    difficulty === "Mixed" ? levelSize*3 : levelSize;
  const history: string[] = [];
  while (history.length < capacity) {
    const count = Math.min(50, capacity-history.length);
    const { questions } = await adapter.generate({...request,canonicalProblemId:cpId,
      difficulty,count,punExcludedKeys:[...history]});
    assert.equal(questions.length,count);
    for (const q of questions) {
      if (difficulty !== "Mixed") assert.equal(q.difficulty,difficulty);
      history.push(punKey(q.stem,q.options));
    }
  }
  assert.equal(new Set(history).size,capacity);
  await assert.rejects(adapter.generate({...request,canonicalProblemId:cpId,
    difficulty,count:1,punExcludedKeys:history}),/No unused/);
}
console.log(cpId+" passed 48 fresh batches and exhaustive exclusion checks");
}
