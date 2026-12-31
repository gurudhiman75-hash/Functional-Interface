import assert from "node:assert/strict";
import { CP015_AUTHORITY_COUNT, DESI_MONTHS, NUMBER_WORDS, SPELLINGS, ORDINALS, SEASONS } from "./CP015-authorities";
import { CP015_CAPACITY, CP015_FAMILIES, fractionWord } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(NUMBER_WORDS.length, 101);
assert.equal(new Set(NUMBER_WORDS).size, 101, "number words must be distinct");
// Known answers from PSSSB papers.
for (const [n, w] of [[19, "ਉੱਨੀ"], [50, "ਪੰਜਾਹ"], [69, "ਉਣ੍ਹੱਤਰ"], [79, "ਉਣਾਸੀ"], [89, "ਉਣਾਨਵੇਂ"], [92, "ਬਾਨਵੇਂ"], [95, "ਪਚਾਨਵੇਂ"]] as const)
  assert.equal(NUMBER_WORDS[n], w.normalize("NFC"));
assert.equal(fractionWord(5, 2), "ਪੌਣੇ ਛੇ");
assert.equal(fractionWord(3, 0), "ਸਵਾ ਤਿੰਨ");
assert.equal(fractionWord(1, 1), "ਡੇਢ");
assert.equal(fractionWord(2, 1), "ਢਾਈ");
assert.equal(DESI_MONTHS[4]!.name, "ਸਾਉਣ");
DESI_MONTHS.forEach((m, i) => assert.equal(m.to, DESI_MONTHS[(i + 1) % 12]!.from));
for (const s of SPELLINGS) assert(!(s.incorrect as readonly string[]).includes(s.correct), s.id);

// Accepted alternatives must never be marked wrong.
const accepted = ["ਪੰਝੀ", "ਬਿਆਲੀ", "ਉਨਾਹਠ", "ਉਨਾਹਟ", "ਸ਼ਨੀਵਾਰ", "ਸਾਵਣ", "ਵਿਸਾਖ", "ਭਾਦਰੋਂ", "ਅਪ੍ਰੈਲ", "ਹਾੜ੍ਹ"].map((x) => x.normalize("NFC"));
const all = checkEveryQuestion("CP015", CP015_FAMILIES);
assert.equal(all.length, CP015_CAPACITY);
for (const q of all) q.options.forEach((o) => assert(!accepted.includes(o), `${q.id}: ${o}`));

// Independent answer checks.
const digits = (s: string) => Number(s.replace(/[੦-੯]/g, (d) => String("੦੧੨੩੪੫੬੭੮੯".indexOf(d))));
for (const q of all) {
  const a = q.options[q.correctIndex]!;
  if (q.metadata.familyId === "F10") {
    const at = a.split(", ").map((m) => DESI_MONTHS.findIndex((x) => x.name === m));
    assert(at.every((v, i) => i === 0 || v > at[i - 1]!), a);
  }
  if (q.metadata.familyId === "F09") {
    const right = q.options.filter((o) => { const [n, w] = o.split(" — "); return (NUMBER_WORDS[Number(n)] === w) !== q.stem.includes("ਗ਼ਲਤ"); });
    assert.deepEqual(right, [a]);
  }
}


assert.equal(CP015_FAMILIES.length,23);
assert.equal(all.length,2592);
assert.equal(new Set(all.flatMap(q=>q.metadata.authorityIds)).size,CP015_AUTHORITY_COUNT);
for(const variant of ["ਸਿਤੰਬਰ","ਦਿਸੰਬਰ","ਸ਼ੁਕਰਵਾਰ","ਬੁਧਵਾਰ","ਕਤਕ","ਮਘਰ","ਸੌਣ","ਅਸੂ","ਫਗਣ"]){
  assert(!SPELLINGS.some(s=>s.incorrect.some(x=>x.normalize()===variant.normalize())));
}
assert.equal(new Set(all.map(q=>q.stem.normalize("NFC").replace(/\s+/g," "))).size,all.length);
for(const [id,size] of [["F12",900],["F22",297]] as const){
  const values=all.filter(q=>q.metadata.familyId===id).map(q=>id==="F12"?digits(q.stem.match(/[੦-੯]+/)![0]):Number(q.stem.replace(/[^0-9]/g,"")));
  assert.equal(new Set(values).size,size);
  const target=id==="F12"?Array.from({length:900},(_,i)=>100+i):
    [1000,100000,10000000].flatMap(unit=>Array.from({length:99},(_,i)=>(i+1)*unit));
  assert.deepEqual(new Set(values),new Set(target));
}
const monthPatterns=new Set<string>();
const clockReadings=new Map<string,string>();
for(const f of CP015_FAMILIES){
  const rows=all.filter(q=>q.metadata.familyId===f.familyId);
  const counts=[0,1,2,3].map(n=>rows.filter(q=>q.correctIndex===n).length);
  assert(Math.max(...counts)-Math.min(...counts)<=1,f.familyId);
  for(const [i,q] of rows.entries()){
    const a=q.options[q.correctIndex]!;
    const numbers=q.stem.match(/\d+/g)?.map(Number)??[];
    const [first,second]=a.split(" / ");
    switch(f.familyId){
      case "F01":assert.equal(a,NUMBER_WORDS[numbers[0]!]);break;
      case "F02":assert(q.stem.includes(NUMBER_WORDS[Number(a)]!));break;
      case "F03":assert.equal(a,SPELLINGS[i]!.correct);break;
      case "F04":case "F05":{
        const k=Math.floor(i/3)+1;
        const text=["ਸਵਾ "+NUMBER_WORDS[k],k===1?"ਡੇਢ":k===2?"ਢਾਈ":"ਸਾਢੇ "+NUMBER_WORDS[k],"ਪੌਣੇ "+NUMBER_WORDS[k+1]][i%3];
        assert.equal(a,f.familyId==="F04"?text:String(k)+"¼½¾"[i%3]);break;
      }
      case "F06":{
        const m=DESI_MONTHS[i%12]!;
        const prev=DESI_MONTHS[(i+11)%12]!;
        assert.equal(a,i<12?m.name:i<24?"ਅੱਧ "+m.from+" ਤੋਂ ਅੱਧ "+m.to:
          i<36?prev.name:i<48?m.name:prev.name+" / "+m.name);break;
      }
      case "F07":assert.equal(a,DESI_MONTHS[(i+(i<12?11:i<24?1:i<36?0:i<48?2:10))%12]!.name);break;
      case "F08":{
        if(i>=12){
          const seen=q.stem.split(" ").flatMap(w=>DESI_MONTHS.flatMap((m,j)=>m.name===w?[SEASONS[j>>1]]:[]));
          assert.equal(seen.length,i<24?1:2);
          assert.equal(a,seen.join(" / "));break;
        }
        assert.equal(a,i<6?SEASONS[i]:DESI_MONTHS[2*(i-6)]!.name+"-"+DESI_MONTHS[2*(i-6)+1]!.name);break;
      }
      case "F10":{
        const order=q.stem.split(" — ")[0]!.split(", ").map(m=>a.split(", ").indexOf(m));
        assert(!order.includes(-1));monthPatterns.add(order.join(""));break;
      }
      case "F11":assert.equal(a,numbers.map(n=>NUMBER_WORDS[n]).join(" / "));break;
      case "F12":{
        const n=digits(q.stem.match(/[੦-੯]+/)![0]);
        const [high,low="ਸਿਫ਼ਰ"]=a.split(/ ਸੌ ?/).filter(Boolean);
        assert.equal(NUMBER_WORDS.indexOf(high!)*100+NUMBER_WORDS.indexOf(low!),n);break;
      }
      case "F13":{
        const time=q.stem.match(/\d+:\d+/)![0];
        const [hour,minute]=time.split(":").map(Number) as [number,number];
        if(hour>12) {
          const h=hour-12;
          const period=hour<16?"ਦੁਪਹਿਰ":hour<20?"ਸ਼ਾਮ":"ਰਾਤ";
          const expected=minute===15?"ਸਵਾ "+NUMBER_WORDS[h]:"ਪੌਣੇ "+NUMBER_WORDS[h+1];
          assert.equal(a,period+" ਦੇ "+expected);
          clockReadings.set(time,period+" "+expected);break;
        }
        const expected=minute===15?"ਸਵਾ "+NUMBER_WORDS[hour]:
          minute===30?(hour===1?"ਡੇਢ":hour===2?"ਢਾਈ":"ਸਾਢੇ "+NUMBER_WORDS[hour]):
          hour===12?"ਪੌਣਾ ਇੱਕ":"ਪੌਣੇ "+NUMBER_WORDS[hour+1];
        assert.equal(a,expected);
        clockReadings.set(time,a);break;
      }
      case "F14":assert(q.stem.includes("ਬੱਸ "+clockReadings.get(a)+" ਵਜੇ"));break;
      case "F15":
        assert.equal(first,ORDINALS[i]);
        assert.equal(second,["ਪਹਿਲੀ","ਦੂਜੀ","ਤੀਜੀ","ਚੌਥੀ","ਪੰਜਵੀਂ","ਛੇਵੀਂ","ਸੱਤਵੀਂ","ਅੱਠਵੀਂ","ਨੌਵੀਂ","ਦਸਵੀਂ","ਗਿਆਰ੍ਹਵੀਂ","ਬਾਰ੍ਹਵੀਂ"][i]);break;
      case "F16":assert.equal(a,["ਦੋਵੇਂ","ਤਿੰਨੇ","ਚਾਰੇ","ਪੰਜੇ"][i%4]);break;
      case "F17":assert.equal(a,["ਦੁੱਗਣਾ / ਦੁੱਗਣੀ","ਤਿੱਗਣਾ / ਤਿੱਗਣੀ","ਚੌਗੁਣਾ / ਚੌਗੁਣੀ"][i%3]);break;
      case "F18":assert.equal(a,["ਕਈ ਸੌ","ਕਈ ਹਜ਼ਾਰ","ਲਗਭਗ ਦਸ","ਲਗਭਗ ਵੀਹ","ਕਈ ਦਰਜਨ","ਲਗਭਗ ਪੰਜ","ਲਗਭਗ ਤੀਹ","ਲਗਭਗ ਅੱਠ","ਲਗਭਗ ਪੰਦਰਾਂ","ਲਗਭਗ ਪੰਜਾਹ"][i]);break;
      case "F19":assert.equal(a,["ਦੋ","ਛੇ","ਬਾਰਾਂ","ਸੌ","ਚੌਵੀ","ਛੇ","ਪੰਜਾਹ","ਅਠਾਰਾਂ","ਦੋ","ਪੰਜ","ਦੋ ਸੌ ਪੰਜ","ਚੌਵੀ"][i]);break;
      case "F20":{
        const days=["ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨਿੱਚਰਵਾਰ","ਐਤਵਾਰ"];
        const today=days.indexOf(q.stem.split(" ")[1]!);
        const gap=i<14?2:NUMBER_WORDS.indexOf(q.stem.split(" ")[5]!);
        assert(gap>=2&&gap<=5);
        assert.equal(a,days[(today+7+(q.stem.includes("ਸੀ।")?-gap:gap))%7]);break;
      }
      case "F21":{
        const months=DESI_MONTHS.map(m=>m.name);
        const lines=q.stem.split("\n");
        const [x,y,z]=q.stem.split(/\s+/).filter(v=>months.includes(v)).map(v=>months.indexOf(v));
        const t=(x!+(i<24?1:11))%12===y;
        const u=lines[1]!.includes(SEASONS[Math.floor(z!/2)]!) &&
          (i<24 || lines[1]!.includes(z!%2?"ਦੂਜਾ":"ਪਹਿਲਾ"));
        assert.equal(a,t?(u?"ਦੋਵੇਂ ਕਥਨ":"ਕੇਵਲ ਪਹਿਲਾ ਕਥਨ"):(u?"ਕੇਵਲ ਦੂਜਾ ਕਥਨ":"ਕੋਈ ਵੀ ਕਥਨ ਨਹੀਂ"));break;
      }
      case "F22":{
        const [w,unit]=a.split(" ");
        assert.equal(NUMBER_WORDS.indexOf(w!)*({"ਹਜ਼ਾਰ":1000,"ਲੱਖ":100000,"ਕਰੋੜ":10000000} as Record<string,number>)[unit!]!,Number(q.stem.replace(/[^0-9]/g,"")));break;
      }
      case "F23":assert.equal(a,["ਪੋਹ","ਮਾਘ","ਵੈਸਾਖ","ਚੇਤ","ਪਹਿਲੀ ਮਾਘ","ਵੈਸਾਖ ਦੇ ਪਹਿਲੇ ਦਿਨ","ਪੋਹ ਤੇ ਵੈਸਾਖ","ਵੈਸਾਖੀ","ਲੋਹੜੀ — ਮਾਘ ਦਾ ਪਹਿਲਾ ਦਿਨ","ਦੂਜੀ","ਦੋ ਦਿਨ","ਸਿਰਫ਼ ਵੈਸਾਖੀ"][i]);break;
    }
  }
}
for(const [family,total] of [["F09",70],["F10",495]] as const){
 const sets=all.filter(q=>q.metadata.familyId===family).map(q=>family==="F10"
   ? q.options[q.correctIndex] : q.options.map(x=>x.split(" ")[0]).sort().join(","));
 assert.equal(new Set(sets).size,total);
}
assert.equal(monthPatterns.size,23);
assert.equal(clockReadings.get("4:45"),"ਪੌਣੇ ਪੰਜ");
assert.equal(clockReadings.get("1:30"),"ਡੇਢ");
assert.equal(clockReadings.get("2:30"),"ਢਾਈ");
assert.equal(clockReadings.get("12:45"),"ਪੌਣਾ ਇੱਕ");

console.log(`CP015 passed: ${all.length} questions in ${CP015_FAMILIES.length} families`);
