// Rank only candidates already vetted by each family. Never manufacture spellings
// or import a possible second answer from another prompt.
const clean = (s:string) => s.normalize("NFC").trim().replace(/\s+/gu," ");
const words = (s:string) => clean(s).match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
const filler = new Set("ਨੂੰ ਦਾ ਦੀ ਦੇ ਹੈ ਹਨ ਸੀ ਲਈ ਨਾਲ ਤੇ ਤੋਂ ਅਤੇ ਜੋ ਕਿ ਇੱਕ ਵਿਚ ਵਿੱਚ".split(" "));
function grams(s:string) {
  return new Set(words(s).filter(w=>!filler.has(w)).flatMap(w=>
    Array.from(w,(_,i)=>w.slice(i,i+2)).filter(g=>g.length===2)));
}
export function relevance(answer:string, stem:string) {
  const target=grams(answer), context=new Set(words(stem));
  return (candidate:string) => {
    const tokens=words(candidate), bits=grams(candidate);
    const overlap=[...bits].filter(x=>target.has(x)).length;
    const grounded=tokens.filter(w=>context.has(w)&&!filler.has(w)).length;
    return grounded/Math.max(1,tokens.length) + 2*overlap/Math.max(1,target.size+bits.size);
  };
}
export function related(answer:string, stem:string, shuffled:readonly string[]) {
  const seen=new Set([clean(answer)]);
  const pool=shuffled.filter(x=>{
    const key=clean(x);
    if(!key||seen.has(key))return false;
    seen.add(key);
    return true;
  });
  if(pool.length<3)throw Error("Expected three distinct Punjabi distractors");
  if(pool.length===3)return pool;
  const score=relevance(answer,stem);
  return pool.map(x=>({x,value:score(x)})).sort((a,b)=>b.value-a.value).slice(0,3).map(v=>v.x);
}
