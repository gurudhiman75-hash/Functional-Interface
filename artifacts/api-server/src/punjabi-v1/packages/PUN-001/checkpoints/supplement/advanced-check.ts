import assert from "node:assert/strict";
import { verbs } from "./cp022-data";
import { extended, inability, reports } from "./voice-practice";

export function advanced(no:number, ids:number[], stem:string) {
  const id=ids[0]!;
  const material=Array.from(stem.matchAll(/“([^”]+)”/gu),m=>m[1]!);
  if(no>=49) {
    const [,actor,noun,v,aux]=reports[id<632?id-608:id-704]!;
    const correct=actor+" ਵੱਲੋਂ "+noun+" "+v+" "+aux+"।";
    if(no===49)return ["ਪੰਚਾਇਤ","ਵਿਦਿਆਰਥੀ","ਕਲਰਕ","ਨੌਜਵਾਨ","ਲਾਇਬ੍ਰੇਰੀ","ਕਪਤਾਨ","ਕਿਸਾਨ","ਮਕਾਨ ਮਾਲਕ","ਮਾਲੀ","ਜੱਜ","ਨਿਗਰਾਨ","ਮਕੈਨਿਕ","ਸਰਕਾਰ","ਕਵੀ","ਇੰਜੀਨੀਅਰ","ਸੈਲਾਨੀ","ਸੇਵਾਦਾਰ","ਕਰਮਚਾਰੀ","ਪੁਲਿਸ","ਦਾਦੀ","ਮਾਂ","ਯਾਤਰੀ","ਵਪਾਰੀ","ਪ੍ਰਬੰਧਕ"][id-608] ?? actor;
    if(no===50)return correct;
    const error=material[1]!;
    assert.notEqual(error,correct);
    if(!error.startsWith(actor+" ਵੱਲੋਂ"))return "ਕੰਮ ਕਰਨ ਵਾਲਾ";
    if(error.includes(" ਨਹੀਂ "))return "ਵਾਕ ਦੀ ਨਾਂਹ";
    return /ਜਾ(ਵੇਗ[ਾੀ]|ਣਗ[ੇੀ]ਆਂ|ਣਗੇ)।$/u.test(error)||error.endsWith("ਜਾਣਗੀਆਂ।")?"ਕੰਮ ਦਾ ਸਮਾਂ":"ਸਹਾਇਕ ਕਿਰਿਆ ਦਾ ਵਚਨ";
  }
  if(no>=40){
    const lines=new Set(inability.map(x=>x.line));
    const k=(no-40)%3;
    if(k===0)return inability.find(x=>x.meaning===material[0])!.line;
    const positions=["ਪਹਿਲਾ","ਦੂਜਾ","ਤੀਜਾ","ਚੌਥਾ"];
    if(k===1)return positions[material.findIndex(l=>inability.some(x=>x.meaning===l))]!;
    const matches=material.flatMap((l,i)=>lines.has(l)?[positions[i]]:[]);
    assert.equal(matches.length,2);
    return matches.join(" ਤੇ ");
  }
  const a=extended[id-200]!;
  switch ((no-25)%5) {
    case 0: assert.equal(material[0],a.gap);return a.passive.slice(a.gap.indexOf("___"),-1);
    case 1: assert.equal(material[0],a.active);return a.passive;
    case 2: {
      const wrong=material[1]!;
      if(!wrong.startsWith(a.passive.slice(0,a.gap.indexOf("___"))))return "ਕੰਮ ਕਰਨ ਵਾਲਾ";
      const ws=wrong.split(" "),rs=a.passive.split(" ");
      const j=ws.findIndex((x,i)=>x!==rs[i]);
      assert(j>=0);
      if(j!==a.gap.split(" ").length-1)return "ਕਾਲ ਜਾਂ ਭਾਵ";
      const forms=verbs.find(v=>v.slice(0,4).some(y=>y===rs[j]))!;
      const g=forms.findIndex(x=>x===ws[j]);
      assert(g>=0&&g<4);
      return g%2===a.g%2?"ਕਿਰਿਆ ਦਾ ਵਚਨ":"ਕਿਰਿਆ ਦਾ ਲਿੰਗ";
    }
    case 3: {
      const ok=material.map((m,i)=>m===extended[ids[i]!-200]!.passive);
      assert(ok.filter(Boolean).length>=2);
      return ["ਤਿੰਨੇ ਸਹੀ","ਕੇਵਲ ਦੂਜਾ ਤੇ ਤੀਜਾ","ਕੇਵਲ ਪਹਿਲਾ ਤੇ ਤੀਜਾ","ਕੇਵਲ ਪਹਿਲਾ ਤੇ ਦੂਜਾ"][1+ok.indexOf(false)]!;
    }
    default:return material.map((m,i)=>{
      const x=extended[ids[i]!-200]!;
      assert.equal(x.active,m);
      return x.passive.slice(x.gap.indexOf("___"),-1);
    }).join(" / ");
  }
}
