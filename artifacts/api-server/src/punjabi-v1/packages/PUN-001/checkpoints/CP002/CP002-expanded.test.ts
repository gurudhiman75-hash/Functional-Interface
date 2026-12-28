import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { CP002_ACTIVE_AUTHORITIES as words } from "./CP002-authority-pool";
import { CP002_FAMILIES,CP002_LIMITS } from "./generator";
import { addedFamilies } from "../expansion";
import { spellingContexts } from "../expansion/spelling";
import { punKey } from "../../../../../question-studio/pun-selection";
import { languageV1Pun001QuestionStudioAdapterV1 as adapter } from "../../../../../question-studio/engines/language-v1-pun001-adapter-v1";
import { practiceWords } from "../CP001/practice-words";
import { CP001_WORD_AUTHORITIES } from "../CP001/CP001-word-corpus";

const all=[...CP002_FAMILIES,...addedFamilies("CP002")];
const forms=new Set(words.map(w=>w.correct));
const wrongs=new Map(words.flatMap(w=>w.incorrect.map(x=>[x,w.correct] as const)));
const byId=new Map(words.map(w=>[w.id,w] as const));
const extra=new Map(spellingContexts.map(([id,,line])=>[id,line]));
const lines=words.map(w=>w.contextPa??extra.get(w.id)!);
const clean=new Set(lines);
const key=(q:Record<string,unknown>)=>punKey(q.stem,q.options,q.questionId,q.correctIndex);
const numbers=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"];
test("every target has a unique sentence and three exclusive distractors",()=>{
  assert.equal(all.length,20);
  assert(!byId.has("CP002-P8-7"));
  assert.equal(byId.get("CP002-R-001")?.correct,"ਪ੍ਰਮਾਣਿਕਤਾ");
  for(const line of lines) assert(!/ ਨੇ .* (ਜਾਣਦੇ ਹਾਂ|ਮਿਲੇ|ਗਏ)।$/u.test(line),line);
  assert.equal(clean.size,words.length);
  assert.equal(wrongs.size,words.length*3);
  const protectedForms=new Set([...forms,...practiceWords.map(x=>x.word),...CP001_WORD_AUTHORITIES.map(x=>x.word),
    ...lines.flatMap(s=>s.match(/[\u0a00-\u0a7f]+/gu)??[]),
    ..."ਬਾਨੀ ਲੰਗੜ ਗੁਰੁ ਭੋਜਣ ਪੱਤ੍ਰ ਗ੍ਰਿਹ ਮਹਾਤਮ ਸੁਰਤ ਗੰਧ ਕਾਗਜ਼ ਉਤਰ ਮਾਨ ਘਟਣਾ ਰਚਣਾ ਖ਼ਤ ਮਿਟੀ ਗੰਨਾਂ ਪੰਨਾਂ ਝੂਲਾਂ ਪੂਜਾਂ ਸਖੀ ਵਧੂ ਨੀਯਤ ਆਯਤ ਅਜਬ ਦਲੇਲ ਗੋਲਾਂ ਅਟਲ".split(" ")]);
  for(const w of wrongs.keys()){
    assert(!protectedForms.has(w),w);
    assert(!/[^\u0a00-\u0a7f]|[ਾਿੀੁੂੇੈੋੌ]{2}|਼਼|ੱ$/u.test(w),w);
  }
  words.forEach((w,i)=>{
    assert.equal(lines[i]!.split(w.correct).length,2,w.id);
    assert(lines[i]!.split(/[ ।,?!]/u).includes(w.correct),w.id);
  });
});
for(const family of all){
  const id=family.familyId;
  test(id+" answers, text, identity and deterministic replay",()=>{
    const total=CP002_LIMITS[id]!;
    const count=Math.min(50000,total);
    const ids=new Set<string>(),keys=new Set<string>();
    const slots=[0,0,0,0];
    for(let i=0;i<count;i++){
      const seed=1+Math.floor(i*(total-1)/(count-1));
      const q=family.generate(seed,family.targetDifficulties[0]!);
      const opts=q.options, answer=opts[q.correctIndex]!;
      assert.equal(new Set(opts).size,4);
      assert(q.explanation&&answer);
      const text=[q.stem,...opts,q.explanation].join(" ");
      assert.equal(text,text.normalize("NFC"));
      assert(!/undefined|NaN|‘’|[A-Za-z]|\uFFFD/.test(text),q.id);
      assert(/[?।]$/u.test(q.stem),q.stem);
      assert(!ids.has(q.id),q.id); ids.add(q.id);
      const identity=punKey(q.stem,opts,q.id,q.correctIndex);
      assert(!keys.has(identity),q.id); keys.add(identity);
      slots[q.correctIndex]=slots[q.correctIndex]!+1;
      assert.deepEqual(q,family.generate(seed,family.targetDifficulties[0]!));
      const items=q.metadata.authorityIds.map(x=>byId.get(x)).filter(x=>x!==undefined);
      const displayed=q.stem.split("\n").slice(0,-1).map(x=>x.replace(/^\d+\. /,""));
      const only=(check:(v:string)=>boolean)=>assert.deepEqual(opts.filter(check),[answer],q.id);
      switch(id){
        case "F01":case "F02":case "F03":case "F08":
          only(x=>forms.has(x)); assert.equal(answer,items[0]!.correct); break;
        case "F04":case "F05":case "F10":case "F18":case "F20":
          only(o=>o.split(/ — |, /u).every(x=>forms.has(x)));
          assert.deepEqual(answer.split(/ — |, /u),items.map(r=>r.correct));break;
        case "F06":case "F09":
          only(x=>wrongs.has(x));
          if(id==="F09")assert(clean.has(q.stem.split("”")[0]!.slice(1).replace(answer,wrongs.get(answer)!)));
          break;
        case "F07":{
          const state=Number(clean.has(displayed[0]!))+2*Number(clean.has(displayed[1]!));
          assert.equal(answer,["ਦੋਵੇਂ ਵਾਕ ਅਸ਼ੁੱਧ ਹਨ।","ਕੇਵਲ ਵਾਕ 1 ਸ਼ੁੱਧ ਹੈ।","ਕੇਵਲ ਵਾਕ 2 ਸ਼ੁੱਧ ਹੈ।","ਦੋਵੇਂ ਵਾਕ ਸ਼ੁੱਧ ਹਨ।"][state]);break;
        }
        case "F11":case "F12":
          only(v=>forms.has(displayed[numbers.indexOf(v)]!)===(id==="F11"));break;
        case "F13":assert.equal(Number(answer),q.stem.split("’")[0]!.slice(1).split(", ").filter(x=>wrongs.has(x)).length);break;
        case "F14":assert.equal(answer,displayed.flatMap((v,k)=>wrongs.has(v)?[k+1]:[]).join(" ਅਤੇ "));break;
        case "F15":case "F16":only(v=>(wrongs.get(v.split(" → ")[0]!)===v.split(" → ")[1])===(id==="F15"));break;
        case "F17":{
          const verdict=displayed.map(v=>wrongs.get(v.split(" → ")[0]!)===v.split(" → ")[1]);
          assert.equal(answer,["ਕੋਈ ਵੀ ਨਹੀਂ","ਕੇਵਲ ਪਹਿਲਾ","ਕੇਵਲ ਦੂਜਾ","ਦੋਵੇਂ"][Number(verdict[0])+2*Number(verdict[1])]);break;
        }
        case "F19":only(v=>clean.has(displayed[Number(v)-1]!));break;
        default:assert.fail(id);
      }
    }
    if(total===count)assert(Math.max(...slots)-Math.min(...slots)<=1,id);
  });
  test(id+" 50-question review and fresh history",async()=>{
    const req={packageId:"PUN-001",canonicalProblemId:"PUN-001-CP002-"+id,language:"pa" as const,
      difficulty:family.targetDifficulties[0]!,runtimeMode:"review-only",seed:"spelling-review",count:50};
    const batch=await adapter.generate(req);
    assert.deepEqual(batch,await adapter.generate(req));
    const history=batch.questions.map(key);
    const next=await adapter.generate({...req,punExcludedKeys:history});
    assert.equal(new Set([...history,...next.questions.map(key)]).size,100);
    assert(batch.questions.every(q=>q.familyId===id&&q.manualApprovalRequired&&!q.publiclyPublishable));
    if(id==="F06") assert(batch.questions.some(q=>Number(q.generationSeed)>4294967296));
  });
}
test("mixed CP002 draws reach every family before repeating",async()=>{
 const batch=await adapter.generate({packageId:"PUN-001",canonicalProblemId:"PUN-001-CP002",language:"pa",
   runtimeMode:"review-only",difficulty:"Mixed",count:40,seed:"mix",punExcludedKeys:[]});
 assert.equal(new Set(batch.questions.slice(0,20).map(q=>q.familyId)).size,20);
 assert.equal(new Set(batch.questions.map(key)).size,40);
});

test("CP002 cloze prompts remain distinct across F03 and F08",()=>{
  const blanks = lines.map((s,i)=>s.replace(words[i]!.correct,"____"));
  assert.equal(new Set(blanks).size,2000);
  assert.equal(wrongs.size,6000);
  for(const valid of ["ਪੁੱਲ","ਸਿਖਿਆ","ਸਹਯੋਗ","ਚੂਰੀ","ਕਿਰਿਆ","ਬਾਨੀ","ਮਲਿਕ","ਮਾਲਿਕ","ਸ਼ੁਕਰਵਾਰ","ਸਿਤੰਬਰ"])
    assert(!wrongs.has(valid.normalize("NFC")),valid);
});

test("review inventory links every new target to a lexical source",()=>{
  const inventory=readFileSync(new URL("./CP002-evidence.tsv",import.meta.url),"utf8")
    .trimEnd().split("\n").slice(1).map(line=>line.split("\t"));
  const seen = new Set<string>();
  const bands = new Map<string,number>();
  const newWords=new Set(words.filter(t=>t.id.startsWith("CP002-X-")).map(t=>t.correct));
  assert.equal(newWords.size,1545);
  for(const [word,band,refs,papers] of inventory){
    assert(word && band && !seen.has(word) && forms.has(word));
    seen.add(word);
    bands.set(band,(bands.get(band)??0)+1);
    assert(refs,word);
    assert(!refs.includes("usage"),word);
    for(const code of refs?.split(",").filter(Boolean)??[])
      assert(/^(du|de|g[0235]|weekday|year|right|pp|pc|sk)$/.test(code),word);
    for(const code of papers?.split(",").filter(Boolean)??[]) assert(/^p[1-6]$/.test(code),word);
  }
  assert.equal(seen.size,2000);
  assert.deepEqual(Object.fromEntries(bands),{Easy:500,Medium:900,Hard:600});
});

test("CP002 ranks retain precision beyond 32-bit seeds",()=>{
  const f=all.find(f=>f.familyId==="F06")!;
  const size=CP002_LIMITS.F06!;
  assert.equal(size,7_976_021_994_000);
  const tail = new Set(Array.from({length:100},(_,i)=>f.generate(size-i,"Medium").id));
  assert.equal(tail.size,100);
});
