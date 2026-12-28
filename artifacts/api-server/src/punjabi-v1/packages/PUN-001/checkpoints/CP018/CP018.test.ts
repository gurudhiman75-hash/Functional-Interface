import assert from "node:assert/strict";
import { objects, classes } from "./practice";
import { BANI_COUNTS } from "./CP018-authorities";
import { AUTHORS, BANIS, ENDINGS, GENDER_WORDS, KIND_GROUPS, LINES, PEOPLE, RAAG_COUNTS } from "./CP018-authorities";
import { CP018_CAPACITY, CP018_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(LINES.map((x) => x.textPa)).size, LINES.length);
assert.equal(new Set(LINES.map((x) => x.id)).size, LINES.length);
assert(!RAAG_COUNTS.some((r) => (r.guruPa as string) === AUTHORS.M4), "papers disagree on this count");
for (const k of KIND_GROUPS) for (const [o] of k.outsiders) assert(!k.kinds.includes(o), `${k.id}: ${o}`);
for (const w of GENDER_WORDS) assert(!w.wrong.includes(w.f), w.m);

const all = checkEveryQuestion("CP018", CP018_FAMILIES);
assert.equal(all.length, CP018_CAPACITY);
const prompts = new Set(all.map((q) => `${q.stem}|${q.options[q.correctIndex]}`));
assert.equal(prompts.size, all.length, "every question needs its own prompt");

const byText = new Map(LINES.map((x) => [`“${x.textPa}”`, x]));
const endingOf = (m: string) => ENDINGS.find((e) => e.pairs.some((p) => p[0] === m))!.id;
for (const q of all) {
  const answer = q.options[q.correctIndex]!, wrong = q.options.filter((o) => o !== answer), f = q.metadata.familyId;
  if (f === "F04") for (const o of q.options) assert((BANIS as readonly string[]).includes(o));
  if (f === "F05") {
    const lines=q.stem.split("\n").slice(0,4).map(s=>byText.get(s.slice(3))!);
    const authorOf=(o:string)=>AUTHORS[lines[Number(o.slice(-1))-1]!.author];
    const asked = authorOf(answer);
    assert(q.stem.includes(asked));
    for (const o of wrong) assert.notEqual(authorOf(o), asked, "a second right answer");
  }
  if (f === "F09") for (const o of wrong) assert.notEqual(endingOf(o), endingOf(answer));
  if (f === "F12") {
    const [subject, object] = answer.split(/ ਨੇ | ਨੂੰ /);
    assert(PEOPLE.some((p) => p.f === subject) && PEOPLE.some((p) => p.m === object));
  }
  if (f === "F13") {
    const asked = [...q.stem.matchAll(/\d\. (.+)/g)].map((m) => RAAG_COUNTS.find((r) => r.guruPa === m[1])!.count);
    assert.equal(answer, asked.join(", "));
  }
  if (f === "F14") {
    const line = LINES.find((x) => q.stem.includes(`“${x.textPa}”`))!;
    const first = q.stem.split("\n")[0]!.includes(AUTHORS[line.author]);
    const second = RAAG_COUNTS.some((r) => q.stem.includes(`ਕਥਨ 2: ${r.guruPa} ਦੀ ਬਾਣੀ ${r.count} `));
    assert.equal(answer, first ? (second ? "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ" : "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ") : second ? "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ" : "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ");
  }
}

assert.equal(CP018_CAPACITY,1163);
assert.equal(new Set(all.map(q=>q.stem.normalize("NFC").replace(/\s+/g," "))).size,all.length);
const expectedActions=[
  "ਬਣਾਇਆ ਬਣਾਏ","ਧੋਤਾ ਧੋਤੇ","ਲਹਿਰਾਇਆ ਲਹਿਰਾਏ","ਲਾਇਆ ਲਾਏ",
  "ਖੋਲ੍ਹਿਆ ਖੋਲ੍ਹੇ","ਚਲਾਇਆ ਚਲਾਏ","ਚੁੱਕਿਆ ਚੁੱਕੇ","ਲਾਇਆ ਲਾਏ",
  "ਧੋਤਾ ਧੋਤੇ","ਖ਼ਰੀਦਿਆ ਖ਼ਰੀਦੇ","ਵੇਖਿਆ ਵੇਖੇ","ਚੁੱਕਿਆ ਚੁੱਕੇ",
  "ਚੁੱਕਿਆ ਚੁੱਕੇ","ਧੋਤਾ ਧੋਤੇ","ਖੋਲ੍ਹਿਆ ਖੋਲ੍ਹੇ","ਬਦਲਿਆ ਬਦਲੇ",
  "ਪੜ੍ਹੀ ਪੜ੍ਹੀਆਂ","ਬਦਲੀ ਬਦਲੀਆਂ","ਖੋਲ੍ਹੀ ਖੋਲ੍ਹੀਆਂ","ਧੋਤੀ ਧੋਤੀਆਂ",
  "ਚੁੱਕੀ ਚੁੱਕੀਆਂ","ਵੇਖੀ ਵੇਖੀਆਂ","ਖ਼ਰੀਦੀ ਖ਼ਰੀਦੀਆਂ","ਵੇਖੀ ਵੇਖੀਆਂ",
  "ਵੇਖੀ ਵੇਖੀਆਂ","ਧੋਤੀ ਧੋਤੀਆਂ","ਧੋਤੀ ਧੋਤੀਆਂ","ਉਡਾਈ ਉਡਾਈਆਂ",
  "ਚਲਾਈ ਚਲਾਈਆਂ","ਪੜ੍ਹੀ ਪੜ੍ਹੀਆਂ","ਬਦਲੀ ਬਦਲੀਆਂ","ਚੁੱਕੀ ਚੁੱਕੀਆਂ",
].flatMap(s=>s.split(" "));
const nouns=objects.flatMap(([s,p])=>[s,p]);
const relation=(i:number)=>i<32?(i%2?"ਦੇ":"ਦਾ"):(i%2?"ਦੀਆਂ":"ਦੀ");
const adj=(i:number)=>objects[Math.floor(i/2)]![2]+relation(i).slice(1);
const forms=ENDINGS.flatMap(e=>e.pairs.map(([m,f])=>({m,f,rule:e.askPa})));
const kind=(s:string)=>classes.find(([, ,...examples])=>examples.some(e=>s.includes(e)))![0];
for(const f of CP018_FAMILIES){
  const rows=all.filter(q=>q.metadata.familyId===f.familyId);
  const seen=new Set<string>();
  const bins=[0,0,0,0];
  for(const [i,q] of rows.entries()){
    const a=q.options[q.correctIndex]!;
    bins[q.correctIndex]=bins[q.correctIndex]!+1;
    const again=f.generate(i+1+rows.length,q.difficulty);
    assert.equal(again.id,q.id);
    assert.deepEqual(again.options,q.options);
    const lines=q.stem.split("\n");
    const ids=q.metadata.authorityIds;
    if(["F19","F22","F23","F24","F25","F27"].includes(f.familyId)){
      const key=ids.slice().sort().join("|");
      assert(!seen.has(key),key);
      seen.add(key);
    }
    switch(f.familyId){
      case "F07":{
        const group=KIND_GROUPS.find(g=>g.id===ids[0])!;
        assert.deepEqual(q.options.filter(o=>!group.kinds.includes(o)),[a]);break;
      }
      case "F15":assert.equal(a,adj(i));break;
      case "F16":assert.equal(a,relation(i));break;
      case "F17":assert.equal(a,expectedActions[i]);break;
      case "F18":{
        const j=i%2?i-1:i+1;
        assert.equal(a,`${q.stem.slice(1).split(" ")[0]} ਨੇ ${adj(j)} ${nouns[j]} ${expectedActions[j]}।`);break;
      }
      case "F19":{
        const j=nouns.findIndex(w=>lines[1]!.includes(" "+w+" ___"));
        assert(j>=0);assert.equal(a,relation(i)+" / "+expectedActions[j]);break;
      }
      case "F20":assert.equal(a,kind(q.stem));break;
      case "F21":{
        const matches=lines.slice(0,4).filter(s=>lines[4]!.includes(" "+kind(s)+" ਵਜੋਂ"));
        assert.equal(matches.length,1);
        assert.equal(a,matches[0]!.split("‘")[1]!.split("’")[0]);break;
      }
      case "F22":assert.equal(a,lines.slice(0,2).map(kind).join(" / "));break;
      case "F23":case "F24":{
        const keys=lines.slice(0,2).map(s=>byText.get(s.slice(3))!);
        assert.equal(a,keys.map(x=>f.familyId==="F23"?AUTHORS[x.author]:x.bani).join(" / "));break;
      }
      case "F25":assert.equal(a,lines.slice(0,2).map(s=>BANI_COUNTS.find(x=>s.includes(x.askPa))!.answer).join(" / "));break;
      case "F26":assert.equal(a,forms[i]!.rule);break;
      case "F27":assert.equal(a,[...q.stem.matchAll(/‘([^’]+)’/gu)].map(m=>forms.find(x=>x.m===m[1])!.f).join(" / "));break;
    }
  }
  assert(Math.max(...bins)-Math.min(...bins)<=1);
}
console.log(`CP018 passed: ${all.length} questions in ${CP018_FAMILIES.length} families`);
