import assert from "node:assert/strict";
import { PLACE_NOTES, DIALECT_FACTS, DIALECTS, LONG_VOWELS, SHORT_VOWELS, SOUND_ROWS, TERMS } from "./CP017-authorities";
import { CP017_AUTHORITY_COUNT, CP017_CAPACITY, CP017_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(SOUND_ROWS.flatMap((r) => r.letters)).size, 25);
assert.equal(SHORT_VOWELS.length + LONG_VOWELS.length, 10);
const places = DIALECTS.flatMap((d) => d.places);
assert.equal(new Set(places).size, places.length, "a place belongs to one dialect");
const mixed = ["ਪਟਿਆਲਾ", "ਸੰਗਰੂਰ", "ਲੁਧਿਆਣਾ"];
assert(!places.some((p) => mixed.includes(p)));
for (const t of TERMS) for (const n of t.near ?? []) assert(TERMS.some((x) => x.id === n), `${t.id}: ${n}`);

const all = checkEveryQuestion("CP017", CP017_FAMILIES);
assert.equal(all.length, CP017_CAPACITY);
const prompts = new Set(all.map((q) => `${q.stem}|${q.options[q.correctIndex]}`));
assert.equal(prompts.size, all.length, "every question needs its own prompt");

const placeOf = (letter: string) => SOUND_ROWS.find((r) => (r.letters as readonly string[]).includes(letter))!.placePa;
const speech = (place: string) => DIALECTS.find((d) => d.places.includes(place))!.namePa;
for (const q of all) {
  const answer = q.options[q.correctIndex]!, wrong = q.options.filter((o) => o !== answer), f = q.metadata.familyId;
  if (f === "F04") {
    const asked = q.stem.match(/ਧੁਨੀ (\S+) ਨਹੀਂ/)![1]!;
    assert.notEqual(placeOf(answer), asked);
    for (const o of wrong) assert.equal(placeOf(o), asked);
    for (const o of q.options) assert(q.stem.includes(o), q.stem);
  }
  if (f === "F05" || f === "F06") {
    const nasal = SOUND_ROWS.map((r) => r.letters[4]);
    if (f === "F05" && answer === "ਨਾਸਿਕੀ") assert(!q.options.includes("ਸਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ"), q.stem);
    if (f === "F06" && q.stem.includes("ਸਘੋਸ਼")) assert(!q.options.some((o) => nasal.includes(o)), q.stem);
  }
  if (f === "F14") assert(!/‘[ਙਞਣਨਮ]’ ਸਘੋਸ਼/u.test(q.stem), "a true statement was marked wrong");
  if (f === "F08") {
    const short = q.stem.includes("ਲਘੂ");
    for (const o of q.options) {
      assert.equal((SHORT_VOWELS as readonly string[]).includes(o) === short, o === answer, q.stem);
      assert(q.stem.includes(o), q.stem);
    }
  }
  if (f === "F11") {
    const kinds = (o: string) => new Set(o.split(", ").map(speech));
    assert.equal(kinds(answer).size, 1);
    for (const o of wrong) assert.equal(kinds(o).size, 2, `${q.id}: ${o}`);
  }
  if (f === "F12") {
    const fact = DIALECT_FACTS.find((x) => x.id === q.metadata.authorityIds[0])!;
    for (const id of fact.avoid ?? []) assert(!q.options.includes(DIALECTS.find((d) => d.id === id)!.namePa), fact.id);
  }
  if (f === "F13") {
    const asked = [...q.stem.matchAll(/\d\. (\S+)/g)].map((m) => speech(m[1]!));
    assert.equal(answer, asked.join(", "));
  }
}

assert.equal(CP017_FAMILIES.length,32);
assert.equal(CP017_CAPACITY,1437);
assert.equal(new Set(all.map(q=>q.stem.normalize("NFC").replace(/\s+/gu," "))).size,all.length);
const slots=[0,0,0,0], groups=new Set<string>(), orders=new Set<string>(), claims=new Set<string>();
const labels=["ਅਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ","ਅਘੋਸ਼ ਮਹਾਂ-ਪ੍ਰਾਣ","ਸਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ","ਸੁਰ","ਨਾਸਿਕੀ"];
const kind=(letter:string)=>{
  const row=SOUND_ROWS.find(r=>r.letters.some(c=>c===letter))!;
  return labels[row.letters.indexOf(letter)]!;
};
const meanings=["ਵੇਖਿਆ","ਆਖਦਾ","ਭਾਈ","ਭਿੱਜਿਆ","ਸੀ","ਸੀ","ਹਨ","ਹੀ ਨਹੀਂ","ਸਵੇਰੇ","ਸ਼ਾਮ","ਭਾਈ","ਔਰਤ","ਹੁਣ","ਸਾਨੂੰ","ਆਇਆ ਸੀ","ਗਿਆ ਸੀ"];
const verdicts=["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ","ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ","ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ","ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"];
for(const f of CP017_FAMILIES){
  const rows=all.filter(q=>q.metadata.familyId===f.familyId);
  const positions=[0,1,2,3].map(n=>rows.filter(q=>q.correctIndex===n).length);
  assert(Math.max(...positions)-Math.min(...positions)<=1,f.familyId);
  for(const [i,q] of rows.entries()){
    const next=f.generate(i+1+rows.length,q.difficulty);
    assert.deepEqual(q.options,next.options);
    assert.equal(q.id,next.id);
    assert.equal(next.metadata.seed,i+1+rows.length);
    const a=q.options[q.correctIndex]!;
    const words=Array.from(q.stem.matchAll(/‘([^’]+)’/gu),m=>m[1]!);
    const ids=q.metadata.authorityIds;
    const parts=q.stem.split("\n");
    switch(f.familyId){
      case "F04":{
        const pos=q.stem.split(" ਵਿੱਚੋਂ")[0]!.split(/, | ਅਤੇ /).indexOf(a);
        assert(pos>=0);slots[pos]=slots[pos]!+1;break;
      }
      case "F11":groups.add(a.split(", ").sort().join("|"));break;
      case "F13":orders.add(a);break;
      case "F14":{
        claims.add(ids.join("|"));
        const place=ids[1]!.replace("CP017-PLC-","");
        const yes=parts[0]!.includes("’ "+kind(words[0]!)+" ਧੁਨੀ");
        const ok=parts[1]!.includes(speech(place));
        assert.equal(a,verdicts[(yes?0:2)+(ok?0:1)],q.stem);break;
      }
      case "F17":assert.equal(a,["ਮਾਤ ਭਾਸ਼ਾ","ਸੰਪਰਕ ਭਾਸ਼ਾ","ਰਾਜ ਭਾਸ਼ਾ","ਟਕਸਾਲੀ ਭਾਸ਼ਾ","ਉਪਭਾਸ਼ਾ","ਲਿਪੀ"][Math.floor(i/2)]);break;
      case "F18":assert.equal(a,meanings[i]);break;
      case "F19":assert.equal(a,speech(ids[1]!.replace("CP017-PLC-","")));break;
      case "F20":{
        const [x,y]=a.split(" ਤੋਂ ");
        assert.equal(words[0]!.replace(x!,y!),words[1]);break;
      }
      case "F21":assert.equal(a,PLACE_NOTES[SOUND_ROWS.findIndex(r=>r.placePa===placeOf(words[0]![0]!))]);break;
      case "F22":assert.equal(a,kind(words[0]![0]!));break;
      case "F23":assert.equal(a,words.map(w=>placeOf(w[0]!)).join(" / "));break;
      case "F24":assert.equal(a,words.map(kind).join(" / "));break;
      case "F25":assert.equal(a,["ਨਾਸਿਕਤਾ","ਦੁੱਤਤਾ","ਰਗੜਵਾਂ ਵਿਅੰਜਨ","ਡੱਕਵਾਂ ਵਿਅੰਜਨ","ਸੁਰ","ਬਲ"][i<8?Math.floor(i/4):2+Math.floor((i-8)/2)]);break;
      case "F26":
        if(i>=12){
          const plural=words[i%2===0?1:0]!;
          const ending=plural.endsWith("ਵਾਂ")?"ਵਾਂ":"ਆਂ";
          const base=plural.slice(0,-ending.length);
          assert.equal(a,i%2===0?"-"+ending:base+" + "+ending);break;
        }
        assert.equal(a,q.stem.includes("ਸੁਤੰਤਰ")||q.stem.includes("ਇਕੱਲਾ")?words[0]:"-ਆਂ");break;
      case "F28":{
        const invalid=q.options.filter(o=>{const [place,d]=o.split(" — ");return speech(place!)!==d;});
        assert.deepEqual(invalid,[a]);break;
      }
      case "F29":{
        const first=parts[0]!.includes(placeOf(words[0]!));
        const second=parts[1]!.includes("’ "+kind(words[1]!)+" ਧੁਨੀ");
        const same=kind(words[0]!).includes("ਮਹਾਂ")===kind(words[1]!).includes("ਮਹਾਂ");
        const third=same===parts[2]!.includes("ਇੱਕੋ ਵਰਗ");
        assert.equal(a,!first?"ਕੇਵਲ 2 ਅਤੇ 3":!second?"ਕੇਵਲ 1 ਅਤੇ 3":!third?"ਕੇਵਲ 1 ਅਤੇ 2":"ਤਿੰਨੇ ਕਥਨ");break;
      }
      case "F30":assert.equal(a,ids.map(id=>meanings[Number(id.split("-").at(-1))]).join(" / "));break;
      case "F32":assert.equal(a,ids.map(id=>["ਬਲ","ਸੁਰ","ਨਾਸਿਕਤਾ","ਦੁੱਤਤਾ"][Math.floor(Number(id.split("-").at(-1))/4)]).join(" / "));break;
    }
  }
}
assert.deepEqual(slots,[25,25,25,25]);
assert.equal(groups.size,26);
assert.equal(orders.size,24);
assert.equal(claims.size,80);



// Independent school classification. A reversed pair is the same comparison.
const chart=["ਕਖਗਘ","ਚਛਜਝ","ਟਠਡਢ","ਤਥਦਧ","ਪਫਬਭ"];
const targets=chart.flatMap(row=>Array.from(row.slice(0,3)));
const pairs=new Set<string>(),wordPairs=new Set<string>(),counts=new Map<string,number>();
for(const q of all){
  const id=q.metadata.familyId;
  if(!["F21","F22","F23","F24"].includes(id))continue;
  const words=Array.from(q.stem.matchAll(/‘([^’]+)’/gu),m=>m[1]!);
  const answer=q.options[q.correctIndex]!;
  const places=words.map(w=>chart.findIndex(row=>row.includes(w[0]!)));
  assert(places.every(r=>r>=0));
  const kinds=words.map((w,i)=>chart[places[i]!]!.indexOf(w[0]!));
  if(id==="F21"){
    counts.set(words[0]![0]!,1+(counts.get(words[0]![0]!)??0));
    assert.equal(answer,PLACE_NOTES[places[0]!]);
  }else if(id==="F23"){
    wordPairs.add(words.sort().join("|"));
    assert.equal(answer,places.map(r=>["ਕੰਠੀ","ਤਾਲਵੀ","ਉਲਟ-ਜੀਭੀ","ਦੰਤੀ","ਹੋਠੀ"][r]).join(" / "));
  }else{
    assert(kinds.every(c=>c>=0&&c<3));
    assert.equal(answer,kinds.map(c=>labels[c]).join(" / "));
    if(id==="F24")pairs.add(words.sort().join("|"));
  }
}
for(const letter of chart.join(""))assert.equal(counts.get(letter),5);
assert.equal(wordPairs.size,220);
assert.equal(pairs.size,105);
for(const [i,a] of targets.entries())for(const b of targets.slice(i+1))
  assert(pairs.has([a,b].sort().join("|")));
assert.equal(CP017_AUTHORITY_COUNT,360);
assert.equal(new Set(all.flatMap(q=>q.metadata.authorityIds)).size,365);
console.log(`CP017 passed: ${all.length} questions in ${CP017_FAMILIES.length} families`);
