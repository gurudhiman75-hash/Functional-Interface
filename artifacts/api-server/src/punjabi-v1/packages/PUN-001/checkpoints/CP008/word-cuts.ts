// Exam papers test affixes by offering wrong cuts of the same word, e.g.
// ‘ਬਾਕਮਾਲ’: ਬਾ / ਬਾਕ / ਬਾਕਮ. These helpers produce such cuts at letter boundaries.
import {
 CP008_PREFIX_AFFIXES,CP008_SUFFIX_AFFIXES,
 type CP008DerivationAuthority,
} from "./CP008-authorities";

const cluster=/[\u0A05-\u0A39\u0A5C\u0A72-\u0A74]\u0A3C?(?:\u0A4D[\u0A15-\u0A39]\u0A3C?)*[\u0A3E-\u0A4C\u0A01-\u0A03\u0A70\u0A71]*/gu;
const marks=/[\u0A3E-\u0A4C\u0A01-\u0A03\u0A70\u0A71]+$/u;
const vowels:Record<string,string>={"ਾ":"ਆ","ਿ":"ਇ","ੀ":"ਈ","ੁ":"ਉ","ੂ":"ਊ","ੇ":"ਏ","ੈ":"ਐ","ੋ":"ਓ","ੌ":"ਔ"};
const nfc=(s:string)=>s.normalize("NFC");

export function letters(word:string):string[]{
 const parts=nfc(word).match(cluster)??[];
 if(parts.join("")!==nfc(word))throw Error("CP008 cannot segment "+word);
 return parts;
}
// A few shorter endings are treated as suffixes in their own right by some
// grammar books (ਵਟ, ਊ, ਈ), so they are never offered as wrong answers here.
const disputed:Record<string,readonly string[]>={
 "ਆਵਟ":["ਵਟ"],"ਆਲੂ":["ਊ"],"ਦਾਨੀ":["ਈ"],"ਸ਼ਾਲੀ":["ਈ"],"ਚੀ":["ਈ"],
};
const prefixes=CP008_PREFIX_AFFIXES.map(a=>nfc(a.affix));
const suffixes=CP008_SUFFIX_AFFIXES.map(a=>nfc(a.affix));

/** Wrong cuts nearest to the real affix first. May return fewer than three. */
export function affixCuts(word:string,affixText:string,type:"PREFIX"|"SUFFIX"):string[]{
 const affix=nfc(affixText);
 if(word.includes("-"))return [];
 const parts=letters(word), whole=parts.join("");
 const shorter:string[]=[], longer:string[]=[];
 const add=(piece:string)=>{
  if(!piece||piece===affix||piece===whole||(disputed[affixText]??[]).some(x=>nfc(x)===piece))return;
  // Two genuine affixes in a row (ਨਾ + ਹਮ, ਤਾ + ਪੂਰਵਕ) would be arguable.
  if(type==="PREFIX"&&prefixes.some(p=>piece===affix+p))return;
  if(type==="SUFFIX"&&suffixes.some(p=>piece===p+affix))return;
  const list=piece.length<affix.length?shorter:longer;
  if(!list.includes(piece))list.push(piece);
 };
 const single=letters(affix).length===1;
 if(type==="PREFIX"){
  let head="";
  for(const p of parts){
   const bare=head+p.replace(marks,"");
   // Dropping only the last vowel sign of a longer prefix is a spelling
   // variation, not a different cut.
   if(bare.length>affix.length||bare!==affix.replace(marks,"")||single)add(bare);
   head+=p;
   add(head);
  }
 }else{
  let tail="";
  for(const p of [...parts].reverse()){
   const sign=p.match(marks)?.[0]??"";
   if(vowels[sign[0]??""]&&(vowels[sign[0]!]+sign.slice(1)+tail).length<affix.length)
    add(vowels[sign[0]!]+sign.slice(1)+tail);
   tail=p+tail;
   add(tail);
  }
 }
 shorter.sort((a,b)=>b.length-a.length);
 longer.sort((a,b)=>a.length-b.length);
 const rest=type==="PREFIX"?whole.slice(affix.length):whole.slice(0,-affix.length).replace(marks,"");
 const other=/^[\u0A05-\u0A39\u0A5C]/u.test(rest)&&letters(rest).length>=1?[rest]:[];
 const far=longer.slice(2).filter(x=>letters(x).length<letters(whole).length-1||x.length<whole.length-2);
 return [...new Set([...shorter.slice(0,1),...longer.slice(0,2),...other,...shorter.slice(1),...far])].filter(x=>x!==affix);
}


/** Other ways of dividing the same word in two, nearest boundary first. */
export function wrongSplits(d:CP008DerivationAuthority):(readonly [string,string])[]{
 if(d.derived.includes("-"))return [];
 const parts=letters(d.derived);
 const first=letters(d.type==="PREFIX"?d.affix:d.root).length;
 const out:(readonly [string,string])[]=[];
 for(let step=1;step<parts.length;step++)for(const at of [first+step,first-step]){
  if(at<1||at>=parts.length)continue;
  const left=parts.slice(0,at).join(""),right=parts.slice(at).join("");
  // ਨਾਹਮ + ਵਾਰ would join two real prefixes.
  if(d.type==="PREFIX"&&prefixes.some(p=>left===nfc(d.affix)+p))continue;
  if(d.type==="SUFFIX"&&suffixes.some(p=>right===p+nfc(d.affix)))continue;
  out.push([left,right]);
 }
 // ‘ਇਤਿਹਾਸਕਾ + ਰ’ is easy to reject, so splits that strand one letter come last.
 return out.sort((a,b)=>Number(strands(a))-Number(strands(b)));
}
const strands=(pair:readonly [string,string])=>pair.some(x=>x.replace("\u0A3C","").length===1);
/** Splits believable enough to print as a claim. */
export function falseSplits(d:CP008DerivationAuthority){
 const all=wrongSplits(d),good=all.filter(x=>!strands(x));
 return good.length?good:all;
}
/** Wrong roots from the same word: the affix itself, and the root cut short or long. */
export function rootCuts(d:CP008DerivationAuthority,roots:ReadonlySet<string>):string[]{
 if(d.derived.includes("-"))return [];
 const out=[nfc(d.affix)];
 const splits=wrongSplits(d);
 const side=d.type==="PREFIX"?1:0;
 const pieces=splits.map(s=>s[side]);
 const longer=pieces.filter(p=>p.length>nfc(d.root).length);
 // Trimming the front of a prefixed root is safe. Trimming the end of a
 // suffixed root may expose an older root (ਆਪਣਾ, ਆਪ), so use the other half.
 const shorter=d.type==="PREFIX"?pieces.filter(p=>p.length<nfc(d.root).length):[];
 const spare=splits.map(s=>s[1-side]!);
 for(const p of [shorter[0],longer[0],...spare,...longer.slice(1),...shorter.slice(1)])
  if(p&&!out.includes(p)&&p!==nfc(d.root)&&!roots.has(p))out.push(p);
 return out;
}
export const atEdge=(word:string,affix:string,type:"PREFIX"|"SUFFIX")=>{
 const w=nfc(word),a=nfc(affix);
 if(type==="PREFIX")return w.startsWith(a);
 return w.endsWith(a)||(a.startsWith("ਆ")&&w.endsWith("ਾ"+a.slice(1)));
};

