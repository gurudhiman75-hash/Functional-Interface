import assert from "node:assert/strict";
import { PAIR_CONTEXTS, SHORT_FORMS, GAP_SENTENCES, HYPHENATED, MARKS, MARK_USES, NOT_HYPHENATED, OVERLAPPING, PUNCTUATED_SENTENCES } from "./CP016-authorities";
import { CP016_AUTHORITY_COUNT, CP016_CAPACITY, CP016_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(MARKS.map((m) => m.symbol)).size, MARKS.length);
assert.equal(new Set(MARKS.map((m) => m.name)).size, MARKS.length);
for (const m of MARKS) assert(MARK_USES.some((u) => u.mark === m.id), `${m.id}: use required`);
for (const g of GAP_SENTENCES) {
  assert.equal(g.textPa.split("▢").length, 2, g.id);
  assert.equal(new Set([g.mark, ...g.wrong]).size, 4, g.id);
  for (const w of g.wrong) assert(!OVERLAPPING.some((p) => p.includes(g.mark) && p.includes(w)), `${g.id}: ${w} could also fit`);
}
const plain = (s: string) => s.replace(/[^\u0A00-\u0A7F]/g, "");
for (const s of PUNCTUATED_SENTENCES) for (const w of s.wrong) {
  assert.notEqual(w, s.correct);
  assert.equal(plain(w), plain(s.correct), `${s.id}: options may differ only in punctuation`);
}
assert(!NOT_HYPHENATED.some((x) => HYPHENATED.includes(x)));

const all = checkEveryQuestion("CP016", CP016_FAMILIES);
assert.equal(all.length, CP016_CAPACITY);
const verdicts = new Set(all.filter((q) => q.metadata.familyId === "F09").map((q) => q.options[q.correctIndex]));
assert.equal(verdicts.size, 4, "all four truth outcomes");

assert.equal(CP016_FAMILIES.length,22);
assert.equal(CP016_CAPACITY,1409);
assert.equal(CP016_AUTHORITY_COUNT,557);
assert.equal(new Set(all.flatMap(q=>q.metadata.authorityIds)).size,CP016_AUTHORITY_COUNT);
// Independent expected marks in source order, grouped by editorial rule.
const gapKeys=[
  "!".repeat(4),"?".repeat(4),"।".repeat(4),",".repeat(4),"-".repeat(5),"..’’",
  "????","।।।।",",,,,,,","::::","----",...Array.from("!?।,:-’.",c=>c.repeat(6)),
].join("");
assert.equal(gapKeys.length,GAP_SENTENCES.length);
GAP_SENTENCES.forEach((g,i)=>assert.equal(MARKS.find(m=>m.id===g.mark)!.symbol,gapKeys[i],g.id));
for(const source of SHORT_FORMS){
  const short=new Map([["ਉੱਤੇ","ਤੇ"],["ਵਿੱਚ","ਚ"],["ਵਿੱਚੋਂ","ਚੋਂ"]]).get(source.full);
  assert.equal(source.short,short,source.id);
}
assert.deepEqual(MARK_USES.map(u=>u.mark),[
  "DANDI","QUESTION","EXCLAMATION","COMMA","COMMA","SEMICOLON","COLON","COLON_DASH",
  "DASH","QUOTES","BRACKET","HYPHEN","HYPHEN","APOSTROPHE","DOT",
]);
assert.equal(new Set(all.map(q=>q.stem.normalize("NFC").replace(/\s+/g," "))).size,all.length);
assert.equal(new Set(CP016_FAMILIES.map(f=>f.familyId)).size,22);
const uses=new Map(MARK_USES.map(u=>[u.id,u]));
const names=new Map(MARKS.map(m=>[m.id,m.name]));
const keyFor=(id:string)=>{
  const g=GAP_SENTENCES.find(x=>x.id===id);
  if(g) return names.get(g.mark)!;
  const entry=PAIR_CONTEXTS[Number(id.slice(-3))-1]!;
  return names.get(entry[0])!;
};
for(const g of GAP_SENTENCES)assert(/[।▢?!]$/u.test(g.textPa),g.textPa);
for(const f of CP016_FAMILIES){
  const rows=all.filter(q=>q.metadata.familyId===f.familyId);
  const counts=[0,1,2,3].map(x=>rows.filter(q=>q.correctIndex===x).length);
  assert(Math.max(...counts)-Math.min(...counts)<=1,f.familyId);
  for(const [i,q] of rows.entries()){
    const answer=q.options[q.correctIndex]!;
    const ids=q.metadata.authorityIds;
    assert(ids.length && ids.every(x=>x.includes("CP016-")));
    assert(!q.explanation.includes("▢"));
    switch(f.familyId){
      case "F01":
        assert(q.stem.includes(MARKS[i]!.id==="BRACKET"?"()":MARKS[i]!.symbol));
        assert(q.stem.endsWith("?"),"instruction must follow the displayed symbol");
        assert.equal(answer,MARKS[i]!.name);break;
      case "F02":assert.equal(answer,MARKS[i]!.symbol);break;
      case "F03":{
        const words=Array.from(q.stem.matchAll(/‘([^’]+)’/gu),m=>m[1]!);
        const joined=words.filter(x=>HYPHENATED.includes(x));
        assert.equal(answer,joined.length===2?"ਦੋਵਾਂ ਵਿੱਚ":joined[0]??"ਕਿਸੇ ਵਿੱਚ ਵੀ ਨਹੀਂ");break;
      }
      case "F04":assert(answer.startsWith(names.get(MARK_USES[i]!.mark)!));break;
      case "F05":assert.equal(answer,MARK_USES[i]!.usePa);break;
      case "F06":case "F11":assert(answer.startsWith(keyFor(ids[0]!)));break;
      case "F07":{
        const source=SHORT_FORMS[i%SHORT_FORMS.length]!;
        assert.equal(answer,i<SHORT_FORMS.length?"’"+source.short:source.full);break;
      }
      case "F08":case "F17":case "F19":case "F21":
        if(f.familyId!=="F19") for(const option of q.options)assert.equal(plain(option),plain(answer));
        if(f.familyId==="F19")assert(answer.startsWith(q.stem.includes("ਡਾਕਟਰ")?"ਡਾ. ":"ਪ੍ਰੋ. "));
        if(f.familyId==="F08"){
          if(ids[0]!.includes("-NOTE-"))assert(/^[^()]+ \([^()]+\) [^()]+।$/u.test(answer));
          if(ids[0]!.includes("-BREAK-"))assert.equal(answer.split(" — ").length,2);
          if(ids[0]!.includes("-SP-"))assert(/ਨੇ ਪੁੱਛਿਆ, “.+\?”$/u.test(answer));
          if(ids[0]!.includes("-LIST-"))assert(/^[^,]+, [^,]+ ਅਤੇ [^,]+ ਹਨ।$/u.test(answer));
        }
        if(f.familyId==="F17")assert.equal(answer.split(",")[0],q.explanation.split("’")[0]!.slice(1));
        if(f.familyId==="F21")assert(answer.includes("?”")?answer.endsWith("।”"):answer.includes(";")&&answer.includes(","));
        break;
      case "F09":{
        ids.forEach((id,j)=>{
          const expected=uses.get(id)!.mark;
          const stated=MARKS.find(m=>q.stem.split("\n")[j]!.includes("‘"+m.name+"’"))!.id;
          if(stated!==expected)assert(!OVERLAPPING.some(pair=>pair.includes(expected)&&pair.includes(stated)),q.stem);
        });
        const truth=ids.map((id,j)=>q.stem.split("\n")[j]!.includes("‘"+names.get(uses.get(id)!.mark)+"’"));
        assert.equal(answer,truth[0]?(truth[1]?"ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ":"ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ"):(truth[1]?"ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ":"ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"));break;
      }
      case "F10":assert.deepEqual(answer.split(" / ").map(x=>x.split(" (")[0]),ids.map(keyFor));break;
      case "F12":{
        assert.equal(q.stem.split("▢").length,4);
        const expected=q.stem.startsWith("“ਵਾਹ")?"ਵਿਸਮਿਕ ਚਿੰਨ੍ਹ / ਕਾਮਾ / ਡੰਡੀ":
          q.stem.includes("ਤਿੰਨ ਚੀਜ਼ਾਂ")?"ਦੁਬਿੰਦੀ / ਕਾਮਾ / ਡੰਡੀ":
          q.stem.includes("ਮੇਰੀ ਗੱਲ")?"ਕਾਮਾ / ਡੰਡੀ / ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ":"ਕਾਮਾ / ਕਾਮਾ / ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ";
        assert.equal(answer,expected);
        break;
      }
      case "F13":assert.deepEqual(answer.split(" / "),q.stem.split("\n").slice(0,2).map(x=>x.includes("ਪੁੱਛਿਆ ਕਿ")?"ਡੰਡੀ":"ਪ੍ਰਸ਼ਨ-ਚਿੰਨ੍ਹ"));break;
      case "F14":assert(q.stem.includes("ਕਿਹਾ "+answer+"।"));break;
      case "F15":assert.equal(answer,q.stem.split("\n")[0]!.includes(" ਅਤੇ ")?"ਕਾਮਾ / ਬਿੰਦੀ-ਕਾਮਾ":"ਬਿੰਦੀ-ਕਾਮਾ / ਕਾਮਾ");break;
      case "F16":assert.equal(answer,q.stem.includes("1. ")?":—":":");break;
      case "F18":assert.equal(answer.endsWith("ਦੀ ਇਜਾਜ਼ਤ ਹੈ।"),q.stem.includes("ਰੋਕੋ ਨਾ,"));break;
      case "F20":assert.deepEqual(answer.split(" / ").map(x=>x.split(" (")[0]),ids.map(id=>names.get(uses.get(id)!.mark)));break;
      case "F22":{
        const text=q.stem.split("\n")[0]!.slice(3);
        assert.equal(Number(answer),Array.from(text).filter(c=>/\p{P}/u.test(c)).length,text);break;
      }
      default:assert.fail(f.familyId);
    }
  }
}

for(const f of CP016_FAMILIES){
  for(let seed=1;seed<=f.semanticCapacity;seed++){
    const first=f.generate(seed,f.targetDifficulties[0]!);
    const replay=f.generate(seed+f.semanticCapacity,f.targetDifficulties[0]!);
    assert.equal(first.id,replay.id);
    assert.deepEqual(first.options,replay.options);
    assert.equal(replay.metadata.seed,seed+f.semanticCapacity);
  }
}
console.log("CP016 passed",all.length,"questions in",CP016_FAMILIES.length,"families");
