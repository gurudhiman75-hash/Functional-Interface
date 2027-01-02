import { scenes27, marked27 } from "./phraseContexts";
import { examples27 } from "./cp027";
import { checkClause } from "./clause-check";
import { checkParts } from "./parts-check";
import { parts } from "./parts-data";
import { checkSpeech } from "./speech-check";
import { advanced } from "./advanced-check";
import assert from "node:assert/strict";
import { supplements, cpTitles, capacities } from "./index";
import { practiceSets } from "../expansion";
import { separateInstruction } from "../presentation";
import { senses,third } from "./examples";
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
  if ("ਦਿਨ ਸੁੱਖ ਚੰਗਾ ਜਿੱਤ ਲਾਭ ਉੱਚਾ ਛੋਟਾ ਅੰਦਰ ਉੱਪਰ ਅੱਗੇ ਸੱਚ ਕੱਚਾ ਨੇੜੇ".split(" ").includes(a!)) return "ਵਿਰੋਧੀ ਅਰਥ";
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
  const [word,cue,context,rule] = data[ids[0]!>=140 ? ids[0]!-20 : ids[0]!]!;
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
assert.equal(new Set([...data.map((r) => r[0]), ...extraForms]).size,182);
assert.equal(new Set(data.map((r) => r[1])).size,156);

import { motion, events, ability, verbs } from "./cp022-data";

// Reconstruct keys from the source records and the material visible in the stem.
const voiceRecords = events.map(([agent,obj,g,v,part,mode],i)=>{
  const tense=i<120?Math.floor(i/40):Math.floor((i-120)/12);
  const vs=verbs.find((row)=>row.some((form)=>form===v))!;
  const prefix=mode==="ask"?"ਕੀ ":"";
  const suffix=mode==="ask"?"?":"।";
  const body=[obj,part,mode==="negative"?"ਨਹੀਂ":""].filter(Boolean).join(" ")+" ";
  const tail=vs[g]+" "+[
    ["ਗਿਆ","ਜਾਂਦਾ ਹੈ","ਜਾਵੇਗਾ"],["ਗਈ","ਜਾਂਦੀ ਹੈ","ਜਾਵੇਗੀ"],
    ["ਗਏ","ਜਾਂਦੇ ਹਨ","ਜਾਣਗੇ"],["ਗਈਆਂ","ਜਾਂਦੀਆਂ ਹਨ","ਜਾਣਗੀਆਂ"],
  ][g]![tense]!;
  const active=prefix+agent+(tense===0?" ਨੇ ":" ")+body+v+(tense===1?" ਹੈ":"")+suffix;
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
  if (no===23) return voiceRecords[id>=632?id-512:id-12]!.ongoing;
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
assert.equal(new Set(voiceRecords.map(r=>r.active)).size,156);
assert.equal(new Set(ability.map(([s])=>s)).size,52);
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
const notes27=new Set<string>(), sources27=new Set<string>();
const clauseSets=new Set<string>(), clauseNotes=new Set<string>(), clauseSources=new Set<string>();
const expressionPairs=new Set<string>();
for(const cp of supplements){
  const n=Number(cp.cpId.slice(-3));
  // Sets registered outside this folder have their own checks in expansion.test.ts.
  const cpStems=new Set<string>(practiceSets.filter(s=>cp.cpId.endsWith(s.cp)).flatMap(s=>s.rows.map(r=>separateInstruction(r[1]))));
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
      if(n===26){
        const note=normalized(String(q.explanation));
        assert(!clauseNotes.has(note),stem);
        clauseNotes.add(note);
        for(const id of q.authorityIds as string[])clauseSources.add(id);
        const group=Array.from(stem.matchAll(/“([^”]+)”/gu),m=>normalized(m[1]!));
        if(group.length>1){
          const signature=group.sort().join("|");
          assert(!clauseSets.has(signature),stem);
          clauseSets.add(signature);
        }
      }
      if(n===27){
        const note=normalized(String(q.explanation));
        assert(!notes27.has(note),stem);
        notes27.add(note);
        for(const id of q.authorityIds as string[]) sources27.add(id);
        assert(stem.includes("\n") && !/  |\n\n/.test(stem),stem);
      }
      if(n===27 && f.familyId>"F06"){
        const rec=scenes27[a!<140 ? (a!-60)%40 : 40+(a!-140)%12]!;
        const [place,actor,manner,,adj,noun,gender]=rec;
        const g=Number(gender), np=adj+" "+noun;
        const lines=stem.split("\n").slice(0,-1).map(s=>s.replace(/^\d+\. /,""));
        const relative=[["ਜਿਹੜਾ","ਜਿਹੜੀ","ਜਿਹੜੇ","ਜਿਹੜੀਆਂ"][g],noun,adj,g>=2?"ਹਨ":"ਹੈ"].join(" ");
        switch(f.familyId){
          case "F07":expected=adj!;break;
          case "F08":expected=manner!;break;
          case "F09":expected=place!;break;
          case "F10":expected=["ਕਿਹੜਾ","ਕਿਹੜੀ","ਕਿਹੜੇ","ਕਿਹੜੀਆਂ"][g]!;break;
          case "F11":assert(stem.includes(relative));expected=np;break;
          case "F12":expected=[actor,place,manner].map(x=>lines.indexOf(x!)).join(" / ");break;
          case "F13":expected=manner!;break;
          case "F14":expected=["ਦੂਜਾ","ਦੂਜੀ","ਦੂਜੇ","ਦੂਜੀਆਂ"][g]+" "+noun;assert(!stem.includes(expected));break;
          case "F15":expected=lines.map(l=>{assert(l.includes(np));return l.startsWith("“"+np+" ")?"ਕਰਤਾ":"ਕਰਮ"}).join(" / ");break;
          case "F16":expected=["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"][lines.filter(l=>/ (ਹੈ|ਹਨ)$/.test(l)||(l.startsWith("ਜਦੋਂ ")&&l.endsWith(rec[8]!))).length]!;break;
          case "F17":expected=relative+", ਉਹ "+rec[8]+"।";break;
          case "F18":
            expected=marked27[a!<140 ? a!-100 : a!-112]![3]!;
            assert(options.every(option=>lines[0]!.includes(option)),stem);
            assert(options.some(option=>option!==expected && expected.endsWith(" "+option) && option.endsWith(" ਨੂੰ")),stem);
            assert(options.some(option=>option!==expected && option.includes(expected)),stem);
            break;
          default:throw Error(f.familyId);
        }
      }else if(n===27){
        const [subject,object,verb]=examples27[a!]!;
        assert(stem.includes(examples27[a!]!.join(" ")+"।"));
        const lines=stem.split("\n");
        switch(f.familyId){
          case "F01": {
            const marked=lines[1]!.split("‘")[1]!.split("’")[0];
            assert(marked===subject||marked===object);
            expected=marked===subject?"ਕਰਤਾ":"ਕਰਮ";break;
          }
          case "F02":expected=verb;break;
          case "F03":expected=object;break;
          case "F04":expected=[subject,object,verb].join(" / ");break;
          case "F05":{
            const first=lines[1]!.includes("‘"+subject+"’"),second=lines[2]!.includes("‘"+verb+"’");
            expected=first?(second?"ਦੋਵੇਂ ਸਹੀ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ"):(second?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ");break;
          }
          case "F06":{
            const other=examples27[b!]!;
            assert(lines[1]!.includes(other.join(" ")));
            expected=object+" / "+other[0];break;
          }
          default:throw Error(f.familyId);
        }
      }else if(n===26&&f.familyId>="F04"){expected=checkClause(f.familyId,stem);}else if(n===26){
        const classify=(sentence:string)=>{
          if(sentence.includes(" ਕਿਉਂਕਿ "))return "ਕਾਰਨ ਦੱਸਣ ਵਾਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ਉਪਵਾਕ";
          if(sentence.includes(" ਕਿ "))return "ਨਾਂਵ ਉਪਵਾਕ";
          if(sentence.includes("ਜਦੋਂ ")&&!sentence.includes("ਉਹ ਦਿਨ"))return "ਸਮਾਂ ਦੱਸਣ ਵਾਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ ਉਪਵਾਕ";
          return "ਵਿਸ਼ੇਸ਼ਣ ਉਪਵਾਕ";
        };
        const lines=stem.split("\n");
        const first=lines[0]!.split("“")[1]!.split("।”")[0]!;
        if(f.familyId==="F02"){
          const marker=first.match(/(?:^| )(ਕਿ|ਜੋ|ਜਿਸ|ਜਿਨ੍ਹਾਂ|ਜਿੱਥੇ|ਜਦੋਂ|ਕਿਉਂਕਿ) /u);
          assert(marker);
          expected=first.slice(marker.index).trim().split(", ਤਾਂ ")[0]!;
        }else if(f.familyId==="F03"){
          expected=classify(first)+" / "+classify(lines[1]!);
        }else expected=classify(first);
      }else if(n===25&&a!>=parts.length){
        expected=checkParts(f.familyId,a!-parts.length,stem);
      }else if(n===25){
        const [m,h,x,v]=parts[a!]!;
        const s=m+" "+h,p=x+" "+v;
        assert(stem.includes("“"+s+" "+p+"।”"));
        const statements=stem.split("\n");
        switch(f.familyId){
          case "F01":assert(options.every(o=>!o.includes(" ")&&parts[a!]!.join(" ").split(" ").includes(o)));expected=h;break;
          case "F02":expected=s;break;
          case "F03":expected=p;break;
          case "F04":
            assert(options.every(o=>o.replace(" / "," ")===s+" "+p));
            expected=s+" / "+p;break;
          case "F05":{
            const first=statements[1]!.includes("‘"+s+"’"),second=statements[2]!.includes("‘"+p+"’");
            expected=first?(second?"ਦੋਵੇਂ ਸਹੀ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ"):(second?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ");break;
          }
          case "F06":{
            const other=parts[b!]!;
            assert(stem.includes(other.join(" ")));
            expected=s+" / "+other.slice(2).join(" ");break;
          }
          default:throw Error(f.familyId);
        }
      }else
      if(n===24){
        expected=checkSpeech(f.familyId,a!,stem,options,b);
        if(f.familyId==="F15"){
          assert.notEqual(expected.split(" ਤੇ ")[0],expected.split(" ਤੇ ")[1]);
          expressionPairs.add(expected);
        }
      }else if(n===21){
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
        assert((q.authorityIds as string[]).every(id=>Number(id.slice(-3))>=1 && Number(id.slice(-3))<=756));
      }else{
        if (["F04","F05","F13"].includes(f.familyId)) {
          assert.ok(String(q.explanation).startsWith(stem.split("\n")[0]!),stem);
        }
        const [word,x,y,left]=senses[a!]!;
        const other=senses[b??a!]!;
        if(["F01","F02","F10","F14"].includes(f.familyId)){
          const words=stem.normalize("NFC").split(/[^\p{L}\p{M}]+/u);
          assert(!words.includes(word.normalize("NFC")),stem);
        }
        const claims=stem.split("\n").slice(0,-1);
        const valid=claims.map(l=>senses.some(([w,m,n,r,t])=>
          [r,t].some((sentence,i)=>l.includes("“"+sentence.replace("___",w)+"”") && l.endsWith("‘"+(i===0?m:n)+"’"))));
        switch(f.familyId){
          case "F01":case "F02":expected=word;break;
          case "F03":expected=word+" / "+other[0];break;
          case "F04":expected=x;break;
          case "F05":expected=y;break;
          case "F06":expected=stem.startsWith("1. “"+left.replace("___",word)+"”")?x+" / "+y:y+" / "+x;break;
          case "F07":
            assert.equal(valid.filter(Boolean).length,3);
            expected=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"][valid.indexOf(false)]!;
            break;
          case "F08":expected=x+" / "+other[2];break;
          case "F09":expected=valid[0]?(valid[1]?"ਦੋਵੇਂ ਸਹੀ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ"):(valid[1]?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ");break;
          case "F10":expected=word;break;
          case "F14":{
            const extra=third.find(r=>r[0]===a)![1];
            assert.deepEqual(claims.map(l=>l.split("“")[1]!.split("”")[0]!.replace("___",word)),
              [left.replace("___",word),senses[a!]![4].replace("___",word),extra]);
            assert(claims.every(l=>l.includes("___")&&!/[\p{L}\p{M}]___|___[\p{L}\p{M}]/u.test(l)));
            expected=word;break;
          }
          case "F11":expected=word+" / "+other[1];break;
          case "F12":expected=["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"][valid.filter(Boolean).length]!;break;
          case "F13":expected=third.find(r=>r[0]===a)![2];break;
          case "F15":{
            const [,context,extra]=third.find(r=>r[0]===a)!;
            const meaning=new Map([[left.replace("___",word),x],[senses[a!]![4].replace("___",word),y],[context,extra]]);
            expected=claims.map(l=>meaning.get(l.split("“")[1]!.split("”")[0]!)).join(" / ");
            break;
          }
          case "F16":expected=({"ਗਰਮ": "ਗੁੱਸੇ ਵਾਲਾ", "ਕਲੀ": "ਅਣਖਿੜਿਆ ਫੁੱਲ", "ਤੇਜ਼": "ਵੱਧ ਰਫ਼ਤਾਰ ਵਾਲੀ", "ਡੂੰਘਾ": "ਗੰਭੀਰ", "ਕੱਚਾ": "ਤਜਰਬੇ ਤੋਂ ਬਿਨਾਂ", "ਪੱਕਾ": "ਭਰੋਸੇਯੋਗ", "ਡੰਡੀ": "ਤੱਕੜੀ ਦੀ ਲੇਟਵੀਂ ਛੜ", "ਖੁੱਲ੍ਹਾ": "ਬੰਦ ਨਾ ਹੋਇਆ", "ਸੁਰ": "ਸੰਗੀਤ ਦੀ ਧੁਨੀ", "ਦਮ": "ਸਾਹ", "ਦਾਣਾ": "ਮੁਹਾਸਾ", "ਦਾਗ਼": "ਬਦਨਾਮੀ", "ਦੰਦ": "ਨਿੱਕੀ ਨੋਕ", "ਦੌੜ": "ਭੱਜਣ ਦਾ ਮੁਕਾਬਲਾ", "ਜੰਗ": "ਲੋਹੇ ਉੱਤੇ ਬਣਦੀ ਲਾਲ ਭੂਰੀ ਪਰਤ", "ਮੋਹਰ": "ਛਾਪ","ਕੋਟ": "ਕਿਲ੍ਹਾ", "ਫਲ": "ਨਤੀਜਾ", "ਮੂਲ": "ਅਸਲ ਰਕਮ", "ਤਾਰ": "ਧਾਤ ਦੀ ਤੰਦ", "ਘੋੜੀ": "ਲਾੜੇ ਦੀ ਸਿਫ਼ਤ ਦਾ ਵਿਆਹ ਗੀਤ", "ਕੰਧ": "ਮੇਲ ਵਿੱਚ ਰੁਕਾਵਟ", "ਮੂੰਹ": "ਭਾਂਡੇ ਦਾ ਖੁੱਲ੍ਹਾ ਹਿੱਸਾ", "ਲੇਖ": "ਨਿਬੰਧ", "ਚਾਨਣ": "ਗਿਆਨ", "ਕਰ": "ਟੈਕਸ", "ਮਾਲ": "ਪਾਲਤੂ ਪਸ਼ੂ", "ਜਾਲ": "ਫਸਾਉਣ ਦੀ ਚਾਲ", "ਧਾਰ": "ਕੱਟਣ ਵਾਲਾ ਤਿੱਖਾ ਕਿਨਾਰਾ", "ਅੱਖ": "ਵੇਖਣ ਦਾ ਅੰਗ", "ਗੋਲੀ": "ਬੰਦੂਕ ਵਿੱਚੋਂ ਚੱਲਣ ਵਾਲਾ ਧਾਤ ਦਾ ਟੁਕੜਾ", "ਤਿਲ": "ਚਮੜੀ ਉੱਤੇ ਕੁਦਰਤੀ ਕਾਲਾ ਨਿਸ਼ਾਨ", "ਬੱਤੀ": "ਦੀਵੇ ਦੀ ਵੱਟੀ", "ਚੱਕਰ": "ਗੇੜਾ", "ਮਿੱਠਾ": "ਪਿਆਰ ਭਰਿਆ", "ਖੇਡ": "ਮਦਾਰੀ ਦਾ ਕਰਤਬ","ਹਾਰ":"ਮਾਲਾ","ਕੱਲ੍ਹ":"ਬੀਤਿਆ ਦਿਨ","ਚਾਲ":"ਖੇਡ ਵਿੱਚ ਇੱਕ ਵਾਰੀ","ਅੰਕ":"ਰਸਾਲੇ ਦੀ ਕਿਸ਼ਤ","ਪੱਤਾ":"ਤਾਸ਼ ਦੀ ਗੁੱਟੀ ਦਾ ਇੱਕ ਹਿੱਸਾ","ਅੱਡਾ":"ਸਵਾਰੀਆਂ ਲਈ ਗੱਡੀਆਂ ਰੁਕਣ ਦੀ ਥਾਂ","ਸੂਈ":"ਸਿਲਾਈ ਦਾ ਸੰਦ","ਗੱਲ":"ਵਾਅਦਾ","ਭਾਰ":"ਚਿੰਤਾ ਦਾ ਬੋਝ","ਜੋੜ":"ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਨਤੀਜਾ","ਲਹਿਰ":"ਸਮਾਜਿਕ ਅੰਦੋਲਨ","ਗੋਲ":"ਚੱਕਰ ਵਰਗਾ","ਕਲਮ":"ਲਾਉਣ ਲਈ ਕੱਟੀ ਟਾਹਣੀ","ਸੰਗ":"ਝਿਜਕ","ਗੇੜਾ":"ਫੇਰੀ","ਮੁਖ":"ਕਿਸੇ ਚੀਜ਼ ਦਾ ਖੁੱਲ੍ਹਾ ਸਿਰਾ"} as Record<string,string>)[word]!;break;
          default:throw Error(f.familyId);
        }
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
assert.equal(expressionPairs.size,72);
assert.equal(notes27.size,984);
assert.equal(sources27.size,164);
assert.equal(clauseNotes.size,784);
assert.equal(clauseSets.size,416);
assert.equal(clauseSources.size,156);
assert.equal(stems.size,11696);
console.log("Passed 11696 questions, 146 families and 7 new checkpoint rotations");

for(const [cpId,levelSize] of [["PUN-001-CP021",364],["PUN-001-CP022",320],["PUN-001-CP023",1112],["PUN-001-CP024",456],["PUN-001-CP025",256],["PUN-001-CP026",244],["PUN-001-CP027",328]] as const) {
for (const difficulty of ["Easy","Medium","Hard","Mixed"]) {
  for (let i=0; i<12; i++) {
    const input = {...request,canonicalProblemId:cpId,difficulty,count:50,seed:cpId+"-"+i};
    const { questions } = await adapter.generate(input);
    const targets = questions.map(q => (q.authorityIds as string[])[0]);
    assert.equal(new Set(targets).size,50,difficulty+" "+i);
  }
  const capacity = cpId.endsWith("024") && (difficulty==="Mixed"||difficulty==="Medium") ? (difficulty==="Mixed"?1378:466) : cpId.endsWith("026") ? (difficulty==="Mixed"?784:difficulty==="Hard"?296:244) : cpId.endsWith("022") ? (difficulty==="Mixed"?3340:difficulty==="Easy"?940:1200) :
    cpId.endsWith("023") ? (difficulty==="Mixed"?3388:difficulty==="Hard"?1164:1112) :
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

// Keep CP023 contextual clues intact when editing or adding readings.
for (const [word,a,b,left,right,nearA,nearB] of senses) {
  assert.equal(new Set([a,b,nearA,nearB].map(v=>v.normalize())).size,4,word);
  for (const sentence of [left,right]) {
    assert.match(sentence,/[।?]$/u);
    assert.equal(sentence.split("___").length,2,word);
  }
}
for (const [i,context,meaning] of third) {
  const [word,a,b,,,nearA]=senses[i]!;
  assert.match(context,/[।?]$/u);
  assert.equal(context.split(" ").filter(token=>token===word).length,1,context);
  assert.equal(new Set([a,b,meaning,nearA].map(v=>v.normalize())).size,4,word);
}
