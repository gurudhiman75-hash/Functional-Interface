import { examples, categories } from "./expression-data";
import { settings, venues } from "./dialogue-data";
import assert from "node:assert/strict";
import { scenes } from "./speech-data";

// Decode visible choices against the original dialogue, without using the
// generator's pattern RNG, option order or stored answer.
const forms = new Map(
  ("ਕਰ ਕਰੇ|ਕੱਟ ਕੱਟੇ|ਖ਼ਰੀਦ ਖ਼ਰੀਦੇ|ਖਿੱਚ ਖਿੱਚੇ|ਖੋਲ੍ਹ ਖੋਲ੍ਹੇ|ਗਿਣ ਗਿਣੇ|ਗੁੰਨ੍ਹ ਗੁੰਨ੍ਹੇ|ਚਲਾ ਚਲਾਵੇ|ਚੁੱਕ ਚੁੱਕੇ|ਛਾਣ ਛਾਣੇ|ਛਾਪ ਛਾਪੇ|ਜਗਾ ਜਗਾਵੇ|ਜਾ ਜਾਵੇ|ਡੋਲ੍ਹ ਡੋਲ੍ਹੇ|ਢਾਹ ਢਾਹੇ|ਤੋਲ ਤੋਲੇ|ਤੋੜ ਤੋੜੇ|ਦਿਖਾ ਦਿਖਾਵੇ|ਦੇ ਦੇਵੇ|ਧੋ ਧੋਵੇ|ਪਾ ਪਾਵੇ|ਪਾੜ ਪਾੜੇ|ਪੁੱਟ ਪੁੱਟੇ|ਪੜ੍ਹ ਪੜ੍ਹੇ|ਬਣਾ ਬਣਾਵੇ|ਬਦਲ ਬਦਲੇ|ਬੁਝਾ ਬੁਝਾਵੇ|ਬੰਨ੍ਹ ਬੰਨ੍ਹੇ|ਭਰ ਭਰੇ|ਭੇਜ ਭੇਜੇ|ਮਿਟਾ ਮਿਟਾਵੇ|ਮਿਲਾ ਮਿਲਾਵੇ|ਲੈ ਲਵੇ|ਲਾ ਲਾਵੇ|ਲਿਆ ਲਿਆਵੇ|ਲਿਖ ਲਿਖੇ|ਵਜਾ ਵਜਾਵੇ|ਵੇਖ ਵੇਖੇ|ਵੇਚ ਵੇਚੇ|ਵੰਡ ਵੰਡੇ|ਸਜਾ ਸਜਾਵੇ|ਸੁਕਾ ਸੁਕਾਵੇ|ਸੁਣਾ ਸੁਣਾਵੇ|ਸੁੱਟ ਸੁੱਟੇ|ਸੋਧ ਸੋਧੇ|ਸੰਭਾਲ ਸੰਭਾਲੇ|ਹਿਲਾ ਹਿਲਾਵੇ")
    .split("|").map(pair=>pair.split(" ") as [string,string])
);
export function checkSpeech(family:string,i:number,stem:string,options:string[],second?:number) {
  if(i>=192){
    const at=i-192;
    const [word,line]=examples[at]!;
    const text=scenes[at]![0]+" ਨੇ ਕਿਹਾ, “"+word+"! "+line+"।”";
    const first=categories[Math.floor(at/8)]!;
    if(family==="F14"){
      assert.equal(options.filter(v=>v===text).length,1);
      assert(stem.startsWith("ਕਥਨ — "+text.replace(/, “/," ").replace("!","").slice(0,-2)));
      return text;
    }
    assert.equal(stem.split("\n")[0],"ਕਥਨ — "+text);
    if(family==="F13")return first;
    assert.equal(family,"F15");
    const next=second!-192;
    const [w,l]=examples[next]!;
    assert.equal(stem.split("\n")[1],scenes[next]![0]+" ਨੇ ਕਿਹਾ, “"+w+"! "+l+"।”");
    return first+" ਤੇ "+categories[Math.floor(next/8)];
  }
  // In conversion grids a token in only one or three alternatives can
  // reveal the answer without the learner reading the source dialogue.
  if(["F03","F04","F09","F10"].includes(family)){
    const frequency=new Map<string,number>();
    for(const option of options){
      for(const token of new Set(option.normalize().split(/\s+/u))){
        frequency.set(token,(frequency.get(token)??0)+1);
      }
    }
    for(const [token,n] of frequency)assert.ok(n===2||n===4,stem+" / "+token);
  }
  if(i>=scenes.length)return checkConversation(family,i-scenes.length,stem,options);
  const [s,l,task,alternative]=scenes[i]!;
  const kind=Math.floor(i/24);
  const dayNames="ਸੋਮਵਾਰ ਮੰਗਲਵਾਰ ਬੁੱਧਵਾਰ ਵੀਰਵਾਰ ਸ਼ੁੱਕਰਵਾਰ ਸ਼ਨੀਵਾਰ ਐਤਵਾਰ".split(" ");
  const day=dayNames.indexOf(stem.split(" ")[2]!);
  const relative=i%2===0?"ਅੱਜ":kind<2?"ਕੱਲ੍ਹ":"ਭਲਕੇ";
  const date=dayNames[(day+(relative==="ਅੱਜ"?0:relative==="ਕੱਲ੍ਹ"?6:1))%7]!;
  const correct=(predicate:(x:string)=>boolean)=>{
    const hits=options.filter(predicate);
    assert.equal(hits.length,1,stem);
    return hits[0]!;
  };
  if(family==="F01")return s+" ਨੇ "+["ਗੱਲ ਦੱਸੀ।","ਸਵਾਲ ਪੁੱਛਿਆ।","ਬੇਨਤੀ ਕੀਤੀ।","ਮਨ੍ਹਾ ਕੀਤਾ।"][kind];
  assert.ok(day>=0,stem);
  if(family==="F02")return date;
  const quoted=(x:string)=>x.startsWith(s+" ਨੇ "+l+" ਨੂੰ ") && x.includes(relative+" "+task) &&
    x.includes(["“ਮੈਂ ","“ਕੀ ਤੂੰ ","“ਕਿਰਪਾ ਕਰਕੇ "," ਨਾ "][kind]!);
  if(family==="F04")return correct(quoted);
  assert.ok(quoted(stem.split("\n")[1]!),stem);
  const transform=(input:string)=>{
    if(kind<2)return input+"।";
    const tokens=input.split(" ");
    const verb=tokens.pop()!;
    const ending=forms.get(verb);
    assert.ok(ending,verb);
    return [...tokens,ending].join(" ")+"।";
  };
  const phrase=transform(task);
  const foil=transform(alternative);
  const mismatch=(x:string)=>{
    assert.ok(x.endsWith(" "+phrase)||x.endsWith(" "+foil),x);
    if(!x.includes(s+" ਨੇ ")||!x.includes(l+" ਨੂੰ "))return 0;
    const dayWord=relative==="ਅੱਜ"?"ਉਸੇ ਦਿਨ":relative==="ਕੱਲ੍ਹ"?"ਪਿਛਲੇ ਦਿਨ":"ਅਗਲੇ ਦਿਨ";
    if(!x.includes(" "+date+" ")&&!x.includes(" "+dayWord+" "))return 1;
    if(!x.endsWith(" "+phrase))return 2;
    assert.ok(x.includes(["ਦੱਸਿਆ ਕਿ "+s+" ਨੇ ","ਪੁੱਛਿਆ ਕਿ ਕੀ "+l+" ਨੇ ","ਬੇਨਤੀ ਕੀਤੀ ਕਿ "+l+" ","ਕਿਹਾ ਕਿ "+l+" "][kind]!),x);
    return 3;
  };
  if(family==="F03")return correct(x=>mismatch(x)===3);
  const lines=stem.split("\n");
  if(family==="F05")return correct(x=>x.startsWith(["ਬੋਲਣ","ਦਿਨ","ਕੰਮ","ਕਥਨ"][mismatch(lines[2]!)]!));
  assert.equal(family,"F06");
  const a=mismatch(lines[2]!)===3,b=mismatch(lines[3]!)===3;
  return a?(b?"ਦੋਵੇਂ ਸਹੀ ਹਨ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ ਹੈ"):(b?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ ਹੈ":"ਕੋਈ ਵੀ ਸਹੀ ਨਹੀਂ");
}

// Read the speakers and their locations from the printed dialogue. No
// dependency on the generator's choice order, RNG, or speaker assignment.
function checkConversation(family:string,slot:number,stem:string,options:string[]) {
  const lines=stem.split("\n");
  const locations=new Map<string,string>();
  let companion="";
  for(const line of lines.slice(1,3)){
    const names=venues.flat().filter(place=>line.includes(place));
    const longest=names.sort((x,y)=>y.length-x.length)[0];
    assert.ok(longest,line);
    locations.set(line.split(" — ")[0]!,longest);
    const match=line.match(/(\S+) ਵੀ ਮੇਰੇ ਨਾਲ ਹੈ।/u);
    if(match)companion=match[1]!;
  }
  assert.equal(locations.size,2);
  const turn=lines[3]!;
  const reverse=family==="F10";
  const who=reverse?lines[4]!.split(" ")[0]!:turn.split(" ")[0]!;
  assert.ok(locations.has(who));
  const other=[...locations.keys()].find(n=>n!==who)!;
  const address=reverse?([...locations.values()].find(x=>turn.includes(x))):
    locations.get(turn.includes("ਇੱਥੇ")?who:other);
  assert.ok(address);
  const here=locations.get(who)===address;
  const row=settings[slot%16]!;
  assert.equal(address,venues[Math.floor(slot/16)]![slot%16]);
  const category=Math.floor(slot/16);
  const direct=row[[1,2,3,4,6,7][category]!]!;
  const indirect=category===3?row[5]:direct;
  assert.ok(turn.includes(reverse?indirect:direct),turn);
  const intent=["ਖ਼ੁਸ਼ੀ","ਅਫ਼ਸੋਸ","ਸ਼ੁਭ ਇੱਛਾ","ਹੁਕਮ","ਜਾਣਕਾਰੀ ਲਈ ਸਵਾਲ","ਸਾਂਝੇ ਕੰਮ ਦੀ ਸੂਚਨਾ"][category]!;
  const marker=[/ਵਾਹ|ਚੰਗਾ ਲੱਗਿਆ|ਚੰਗਾ ਹੋਇਆ/,/ਹਾਏ|ਦੁੱਖ|ਅਫ਼ਸੋਸ|ਮਾੜਾ ਹੋਇਆ/,/ਰੱਬ ਕਰੇ|ਅਰਦਾਸ|ਦੁਆ|ਕਾਸ਼/,/ਫ਼ੌਰਨ|ਬਿਨਾਂ ਦੇਰੀ|ਹਦਾਇਤ/,/\?/,/ਅਸੀਂ/][category]!;
  if(!reverse)assert.ok(marker.test(turn),turn);
  if(category===5)assert.ok(companion && !locations.has(companion));
  const select=(match:(s:string)=>boolean)=>{
    const found=options.filter(match);
    assert.equal(found.length,1,stem);
    return found[0]!;
  };
  const mismatch=(s:string)=>{
    if(!s.startsWith(who+" ਨੇ ") || (companion&&!s.includes("ਤੇ "+companion+" ਨੇ")))return "person";
    if(!s.includes(address))return "place";
    if(!s.endsWith(indirect+(category===3?" ਦਾ ਹੁਕਮ ਦਿੱਤਾ।":"।")))return "event";
    const signal=["ਖ਼ੁਸ਼ੀ ਪ੍ਰਗਟ ਕੀਤੀ","ਅਫ਼ਸੋਸ ਪ੍ਰਗਟ ਕੀਤਾ","ਇੱਛਾ ਪ੍ਰਗਟ ਕੀਤੀ","ਦਾ ਹੁਕਮ ਦਿੱਤਾ","ਨੂੰ ਪੁੱਛਿਆ","ਨੇ ਦੱਸਿਆ"][category]!;
    assert.ok(s.includes(signal),s);
    return "ok";
  };
  switch(family){
    case "F07":return intent;
    case "F08":return address;
    case "F09":return select(s=>mismatch(s)==="ok");
    case "F10":
      assert.equal(mismatch(turn.split(" — ")[1]!),"ok");
      return select(s=>s.includes(here?"ਇੱਥੇ":"ਉੱਥੇ")&&s.includes(direct)&&marker.test(s));
    case "F11":{
      const error=mismatch(lines[4]!.split(" — ")[1]!);
      return select(x=>x.startsWith({person:companion?"ਸਾਥੀ":"ਬੁਲਾਰਾ",place:"ਥਾਂ",event:"ਘਟਨਾ",ok:"ਮੂਲ"}[error]));
    }
    case "F12":{
      const one=lines[4]!.includes(companion?"ਅਤੇ "+companion+" ":"ਕਥਨ "+who+" ਦਾ");
      const two=lines[5]!.includes("‘"+address+"’");
      return one?(two?"ਦੋਵੇਂ ਸਹੀ":"ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ"):(two?"ਕੇਵਲ ਦੂਜਾ ਸਹੀ":"ਦੋਵੇਂ ਗ਼ਲਤ");
    }
    default:throw Error(family);
  }
}
