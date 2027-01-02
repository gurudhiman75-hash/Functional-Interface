// Exam papers test gender and number with wrong endings on the same word:
// ‘ਸੂਬੇਦਾਰ’: ਸੂਬੇਦਾਰੀ / ਸੂਬੇਦਾਰਾਣੀ / ਸੂਬੇਦਾਰਨੀ. These helpers build such endings.
import type {CP004GenderPair,CP004NumberPair} from "./CP004-authorities";
type Gender=Pick<CP004GenderPair,"masculine"|"feminine">;
type Num=Pick<CP004NumberPair,"singular"|"plural">;
const nfc=(s:string)=>s.normalize("NFC");
const words=(s:string)=>new Set(s.trim().split(/\s+/u).map(nfc));

// Forms also in use, or too close to one that is. They are never offered as wrong.
const accepted={
 feminine:words(`ਸੱਪਨੀ ਖੱਤਰਾਣੀ ਪੰਡਿਤਾਣੀ ਕੁੜਮਨੀ ਲੁਹਾਰਨੀ ਕੁਮ੍ਹਾਰਨੀ ਸੇਠਨੀ ਲੇਖਕਾ ਚੌਧਰਣ ਨੌਕਰਨੀ
  ਤਰਖਾਣਨੀ ਪੰਡਿਤਨੀ ਵਣਜਾਰੀ ਲੁਟੇਰੀ ਮਛੇਰੀ ਸਪੇਰੀ ਪਹਾੜੀ ਦੁਆਬੀ`),
 masculine:words("ਦਾਦੂ ਨਾਨੂ ਚਾਚੂ ਮਾਮੂ ਤਾਊ ਮੁਰਗ ਬੱਕਰ ਗੁਆਲ ਸ਼ਹਿਰੀਆ ਪਹਾੜੀ ਦੁਆਬੀ ਨਾਊ"),
 plural:words("ਗਾਈਆਂ ਅੱਖੀਆਂ ਬਾਂਹੀਆਂ ਦਵਾਵਾਂ ਉਂਗਲਾਂ ਧੁਨਾਂ ਡੋਰਾਂ"),
 singular:words("ਗਾਈ ਦਵਾ ਖਰਚ ਕਰਜ਼ ਉਂਗਲ ਧੁਨ ਡੋਰ ਸ਼ਾਖ ਭੁਜ ਰੇਖ ਮਾਲ"),
};
const independent:Record<string,string>={"ਾ":"ਆ","ੀ":"ਈ","ੂ":"ਊ","ੇ":"ਏ"};
// A vowel sign cannot follow another vowel: ਦੁ + ੇ is written ਦੁਏ.
const add=(base:string,end:string)=>
 independent[end[0]!]&&/[ਾ-ੌਅ-ਔ]$/u.test(base)?base+independent[end[0]!]+end.slice(1):base+end;
const ends=(base:string,...list:string[])=>list.map(e=>add(base,e));

function pick(kind:keyof typeof accepted,answer:string,source:string,forms:readonly string[]){
 const out:string[]=[];
 for(const f of forms.map(nfc))
  if(f!==nfc(answer)&&f!==nfc(source)&&!accepted[kind].has(f)&&!out.includes(f))out.push(f);
 if(out.length<3)throw Error("CP004 needs three wrong forms for "+source);
 return out.slice(0,3);
}
function genderStem(word:string){
 if(word.endsWith("ੀਆ"))return word.slice(0,-2);
 if(word.endsWith("ਾਈ"))return word.slice(0,-1)+"ਇ";
 return word.replace(/[ਾੀਆ]$/u,"");
}
const numberStem=(word:string)=>word.replace(/(ਿਆ|[ਾੀਆਈ])$/u,"");

export function wrongFeminines({masculine:m,feminine:f}:Gender){
 const b=genderStem(m);
 // ਣ and ਨ are spelling variants of one ending, so they never compete.
 const forms=b===m ? ends(m,"ੀ","ਾਣੀ","ਨੀ","ਾ","ੇ")
  : ends(b,...(/[ਣਨ]$/u.test(f)?[]:["ਣ"]),"ਾਣੀ","ਨੀ","ੀ","ੇ","ਾ");
 return pick("feminine",f,m,forms);
}
export function wrongMasculines({masculine:m,feminine:f}:Gender){
 const b=genderStem(m);
 const forms=m.endsWith("ਾਈ") ? [b+"ਆ",m.slice(0,-1)+"ਏ",b+"ਓ",b]
  : m.endsWith("ਾਇਆ") ? [m.slice(0,-2)+"ਏ",b+"ਓ",m.slice(0,-2)+"ਈਆ"]
  : b===m ? ends(m,"ਾ","ੀਆ","ੂ","ੇ") : [b,...ends(b,"ੂ","ੀਆ","ੇ","ਾ")];
 return pick("masculine",m,f,forms);
}
export function wrongPlurals({singular:s,plural:p}:Num){
 const b=numberStem(s);
 const forms=s.endsWith("ਾਂ") ? [s+"ਆਂ",s.slice(0,-1)+"ਈਆਂ",s.slice(0,-1)+"ਏ",s+"ਈਆਂ"]
  : p.endsWith("ਵਾਂ") ? [...ends(b,"ੇ","ੀਆਂ"),s+"ਈਆਂ"]
  : /[ਾਆ]$/u.test(s) ? ends(b,"ਾਂ","ੀਆਂ","ਾਵਾਂ")
  : s.endsWith("ਈ") ? [b+"ਏ",s+"ਵਾਂ",s+"ਏ"]
  : s.endsWith("ੀ") ? ends(b,"ੇ","ਾਂ","ਾਵਾਂ","ੂਆਂ")
  : ends(s,"ੇ","ੀਆਂ","ਾਵਾਂ","ੀ");
 return pick("plural",p,s,forms);
}
export function wrongSingulars({singular:s,plural:p}:Num){
 const b=numberStem(s);
 const forms=s.endsWith("ਾਂ") ? [s.slice(0,-1),s.slice(0,-1)+"ਵ",s.slice(0,-1)+"ਈ",s.slice(0,-1)+"ਵਾ"]
  : /[ੁੂਾ]$/u.test(b) ? ends(b,"ੇ","ੂ","ੀ","ੀਆ")
  : /[ਾਆ]$/u.test(s) ? [b,...ends(b,"ੀ","ੂ","ੀਆ")]
  : s.endsWith("ੀ") ? [b,...ends(b,"ਾ","ੇ","ੂ")]
  : ends(s,"ਾ","ੀ","ੇ");
 return pick("singular",s,p,forms);
}

// Pairs such as ਬਲਦ / ਗਾਂ change the word itself. Their traps are an ending added
// to the masculine, or the feminine of a close relation (ਫੁੱਫੜ — ਮਾਸੀ).
const irregular=new Map(`
ਊਠ|ਊਠੀ ਊਠਾਣੀ ਊਠਾ
ਝੋਟਾ|ਗਾਂ ਝੋਟਾਣੀ ਵੱਛੀ
ਬਲਦ|ਮੱਝ ਬਲਦੀ ਬਲਦਾਣੀ
ਨਰ|ਨਰੀ ਨਰਾਣੀ ਨਰਨੀ
ਪੁਰਖ|ਪੁਰਖੀ ਪੁਰਖਾਣੀ ਪੁਰਖਨੀ
ਮਰਦ|ਮਰਦੀ ਮਰਦਾਣੀ ਮਰਦਨੀ
ਮੁੰਡਾ|ਮੁੰਡੀ ਮੁੰਡਾਣੀ ਮੁੰਡਨੀ
ਰਾਜਾ|ਰਾਜੀ ਰਾਜਾਣੀ ਰਾਜਨੀ
ਸਹੁਰਾ|ਸਹੁਰੀ ਸਹੁਰਾਣੀ ਸਾਲੀ
ਪਤੀ|ਪਤਾਣੀ ਪਤਣ ਪਤੀਣੀ
ਪਿਤਾ|ਪਿਤਾਣੀ ਪਿਤੀ ਪਿਤਨੀ
ਪੁੱਤਰ|ਪੁੱਤਰਾਣੀ ਪੁੱਤਰਨੀ ਭੈਣ
ਫੁੱਫੜ|ਮਾਸੀ ਚਾਚੀ ਫੁੱਫੜਾਣੀ
ਭਰਾ|ਭਰਾਣੀ ਭਰੀ ਭਰਨੀ
ਮਾਸੜ|ਭੂਆ ਮਾਮੀ ਮਾਸੜਨੀ
ਕਵੀ|ਕਵਾਣੀ ਕਵਿਣ ਕਵੀਣੀ
ਗ਼ੁਲਾਮ|ਗ਼ੁਲਾਮੀ ਗ਼ੁਲਾਮਾਣੀ ਗ਼ੁਲਾਮਨੀ
ਨਵਾਬ|ਨਵਾਬੀ ਨਵਾਬਾਣੀ ਨਵਾਬਨੀ
ਬਾਦਸ਼ਾਹ|ਬਾਦਸ਼ਾਹੀ ਬਾਦਸ਼ਾਹਾਣੀ ਬਾਦਸ਼ਾਹਨੀ
ਗੱਭਰੂ|ਗੱਭਰੀ ਗੱਭਰਾਣੀ ਗੱਭਰਨੀ
ਮਿੱਤਰ|ਮਿੱਤਰੀ ਮਿੱਤਰਾਣੀ ਮਿੱਤਰੂ
ਸ਼੍ਰੀਮਾਨ|ਸ਼੍ਰੀਮਾਨੀ ਸ਼੍ਰੀਮਾਨਾਣੀ ਸ਼੍ਰੀਮਾਨਨੀ
`.normalize("NFC").trim().split("\n").map(l=>l.split("|")).map(([m,f])=>[m!,f!.split(" ")] as const));
export function wrongFeminineFor(pair:Gender&Pick<CP004GenderPair,"transformSafe">){
 if(pair.transformSafe)return wrongFeminines(pair);
 const found=irregular.get(nfc(pair.masculine));
 if(!found)throw Error("CP004 needs wrong feminines for "+pair.masculine);
 return found;
}
