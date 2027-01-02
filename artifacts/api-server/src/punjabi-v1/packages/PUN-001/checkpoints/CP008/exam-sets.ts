// Question types set in Punjab recruitment papers that the core families lack:
// the word without the affix, one affix for several roots, the correct pair,
// and whether a word has a prefix, a suffix or both.
import type {PracticeRow,PracticeSet} from "../expansion/practice";
import {createRng} from "../../../../core/deterministic-rng";
import {CP008_AFFIX_AUTHORITIES as affixes,CP008_DERIVATION_AUTHORITIES as roots,CP008_WORD_AUTHORITIES as words} from "./CP008-authorities";
import {lookalikes} from "./lookalikes";
import {atEdge} from "./word-cuts";

const nfc=(s:string)=>s.normalize("NFC");
const label=(type:string)=>type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ";
const quote=(list:readonly string[])=>list.map(w=>`‘${w}’`).join(", ").replace(/, ([^,]*)$/u," ਅਤੇ $1");
const row=(r:PracticeRow)=>r.map(nfc) as unknown as PracticeRow;

const traps=affixes.map(a=>({a,
 real:words.filter(w=>w.affixId===a.id&&!w.derived.includes("-")).map(w=>nfc(w.derived)),
 fake:(lookalikes.get(nfc(a.affix))??[]).filter(w=>atEdge(w,a.affix,a.type)),
}));

const without:PracticeRow[]=[], pairs:PracticeRow[]=[];
for(const {a,real,fake} of traps){
 const mix=createRng("CP008-F18:"+a.id), name=label(a.type);
 const good=mix.shuffle(real), bad=mix.shuffle(fake);
 const stems=[`ਉਹ ਸ਼ਬਦ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ‘${a.affix}’ ${name} ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਹੋਈ।`,
  `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਬਦ ‘${a.affix}’ ${name} ਨਾਲ ਨਹੀਂ ਬਣਿਆ?`];
 stems.forEach((stem,i)=>{
  const shown=good.slice(i*3,i*3+3), odd=bad[i];
  if(shown.length<3||!odd)return;
  without.push(row([`CP008-F18-${a.id}-${i+1}`,stem,odd,shown[0]!,shown[1]!,shown[2]!,
   `${quote(shown)} ਵਿੱਚ ‘${a.affix}’ ${name} ਹੈ। ‘${odd}’ ਵਿੱਚ ਇਹ ਅੱਖਰ ਸ਼ਬਦ ਦਾ ਆਪਣਾ ਹਿੱਸਾ ਹਨ, ${name} ਨਹੀਂ।`]));
 });
 if(good.length>=4&&bad.length>=3){
  const pair=(x:string,y:string)=>x+", "+y;
  const [g1,g2]=good.slice(-2) as [string,string];
  pairs.push(row([`CP008-F20-${a.id}`,`‘${a.affix}’ ${name} ਵਾਲੇ ਸ਼ਬਦਾਂ ਦਾ ਸਹੀ ਜੁੱਟ ਚੁਣੋ।`,
   pair(g1,g2),pair(g1,bad[0]!),pair(bad[1]!,g2),pair(bad[2]!,bad[0]!),
   `‘${g1}’ ਅਤੇ ‘${g2}’ ਦੋਵੇਂ ‘${a.affix}’ ${name} ਨਾਲ ਬਣੇ ਹਨ। ${quote(bad.slice(0,3))} ਵਿੱਚ ‘${a.affix}’ ${name} ਨਹੀਂ ਹੈ।`]));
 }
}

// Rivals are chosen by hand so that none can join every root in the group.
// Near-synonyms (ਬੇ/ਲਾ, ਹੀਣ/ਵਾਨ, ਪਣ/ਪੁਣਾ) and ‘ਵਾਲਾ’ are never set against each other.
const rivals:Record<string,string>={
 "ਅਣ":"ਉਪ ਸਵੈ ਬਦ","ਉਪ":"ਨਿਰ ਬਦ ਹਮ","ਨਿਰ":"ਉਪ ਹਮ ਸਵੈ","ਬੇ":"ਉਪ ਸਵੈ ਪ੍ਰਤਿ","ਹਮ":"ਉਪ ਨਿਰ ਕੁ",
 "ਸਵੈ":"ਅਧ ਬਦ ਕੁ","ਬਦ":"ਉਪ ਸਵੈ ਪ੍ਰਤਿ","ਖ਼ੁਸ਼":"ਉਪ ਕੁ ਪ੍ਰਤਿ","ਗ਼ੈਰ":"ਅਧ ਉਪ ਸੁ","ਨਾ":"ਉਪ ਸਵੈ ਕੁ",
 "ਕੁ":"ਉਪ ਗ਼ੈਰ ਹਮ","ਦੁਰ":"ਹਮ ਉਪ ਗ਼ੈਰ","ਅੰਤਰ":"ਬੇ ਹਮ ਕੁ","ਸਹਿ":"ਬੇ ਅਧ ਦੁਰ","ਪੜ":"ਉਪ ਨਾ ਬਦ",
 "ਕਾਰ":"ਪਣ ਮੰਦ ਨਾਕ","ਦਾਰ":"ਪਣ ਨਾਕ ਬਾਜ਼","ਮੰਦ":"ਕਾਰ ਪਣ ਬਾਜ਼","ਨਾਕ":"ਕਾਰ ਗਾਰ ਪਣ","ਤਾ":"ਦਾਰ ਮੰਦ ਨਾਕ",
 "ਪਣ":"ਦਾਰ ਮੰਦ ਕਾਰ","ਵਾਨ":"ਪਣ ਨਾਕ ਬਾਜ਼","ਹੀਣ":"ਪਣ ਗਾਰ ਬਾਜ਼","ਬਾਜ਼":"ਤਾ ਪਣ ਨਾਕ","ਖ਼ਾਨਾ":"ਪਣ ਮੰਦ ਤਾ",
};
const shared:PracticeRow[]=[];
for(const [affix,list] of Object.entries(rivals)){
 const members=createRng("CP008-F19:"+affix).shuffle(roots.filter(d=>nfc(d.affix)===nfc(affix)&&!d.derived.includes("-")));
 for(let i=0;i+3<=members.length;i+=3){
  const group=members.slice(i,i+3), prefix=group[0]!.type==="PREFIX", [x,y,z]=list.split(" ");
  shared.push(row([`CP008-F19-${group.map(d=>d.id).join("-")}`,
   `“${group.map(d=>d.root).join(", ")}”\nਇਹਨਾਂ ਸਾਰੇ ਸ਼ਬਦਾਂ ${prefix?"ਅੱਗੇ":"ਪਿੱਛੇ"} ਕਿਹੜਾ ${label(group[0]!.type)} ਲੱਗ ਕੇ ਨਵੇਂ ਸ਼ਬਦ ਬਣ ਸਕਦੇ ਹਨ?`,
   affix,x!,y!,z!,`‘${affix}’ ਲਾਉਣ ਨਾਲ ${quote(group.map(d=>d.derived))} ਬਣਦੇ ਹਨ।`]));
 }
}

const kinds=["ਸਿਰਫ਼ ਅਗੇਤਰ","ਸਿਰਫ਼ ਪਿਛੇਤਰ","ਅਗੇਤਰ ਅਤੇ ਪਿਛੇਤਰ ਦੋਵੇਂ","ਨਾ ਅਗੇਤਰ, ਨਾ ਪਿਛੇਤਰ"] as const;
const both="ਨਾ+ਸਮਝ+ਈ ਬੇ+ਈਮਾਨ+ਈ ਬੇ+ਰੁਜ਼ਗਾਰ+ਈ ਬੇ+ਇਨਸਾਫ਼+ਈ ਬਦ+ਨਾਮ+ਈ ਅ+ਸਮਾਨ+ਤਾ ਅ+ਸਫਲ+ਤਾ ਬੇ+ਸਬਰ+ਈ ਨਾ+ਕਾਮ+ਈ ਹਮ+ਦਰਦ+ਈ ਬਦ+ਕਿਸਮਤ+ਈ ਗ਼ੈਰ+ਹਾਜ਼ਰ+ਈ ਨਿਰ+ਪੱਖ+ਤਾ ਬਦ+ਚਲਣ+ਈ";
const signed=(root:string,end:string)=>end==="ਈ"?root+"ੀ":root+end;
const plain="ਹਮੇਸ਼ਾ ਬੇਰੀ ਕੁਰਸੀ ਪਿਤਾ ਦਰਪਣ ਜਵਾਨ ਕਮਰਾ ਨਾਟਕ ਮਲਾਈ ਸੁਪਨਾ";
const cases:[string,number,string][]=[
 ...both.split(" ").map((s):[string,number,string]=>{const [p,r,e]=s.split("+") as [string,string,string];
  return [p+signed(r,e),2,`${p} + ${r} + ${e} = ${p+signed(r,e)}। ‘${p}’ ਅਗੇਤਰ ਹੈ ਅਤੇ ‘${e}’ ਪਿਛੇਤਰ।`];}),
 ...["ਬੇਘਰ","ਨਾਸਮਝ","ਬਦਨਾਮ","ਨਿਰਦੋਸ਼","ਅਣਜਾਣ","ਹਮਵਤਨ","ਉਪਵਾਕ","ਕੁਕਰਮ","ਸਵੈਮਾਣ","ਦੁਰਬਲ",
  "ਅਕਲਮੰਦ","ਦੁਕਾਨਦਾਰ","ਧਨਵਾਨ","ਸੁੰਦਰਤਾ","ਭੋਲਾਪਣ","ਗੀਤਕਾਰ","ਬਲਹੀਣ","ਦਰਦਨਾਕ","ਮਦਦਗਾਰ","ਕਲਮਦਾਨ"].map((w):[string,number,string]=>{
  const d=roots.find(r=>nfc(r.derived)===nfc(w));
  if(!d)throw Error("CP008-F21 needs a recorded root for "+w);
  const prefix=d.type==="PREFIX";
  return [w,prefix?0:1,`${prefix?d.affix+" + "+d.root:d.root+" + "+d.affix} = ${w}। ਇੱਥੇ ਕੇਵਲ ‘${d.affix}’ ${label(d.type)} ਲੱਗਿਆ ਹੈ।`];}),
 ...plain.split(" ").map((w):[string,number,string]=>[w,3,`‘${w}’ ਮੂਲ ਸ਼ਬਦ ਹੈ। ਇਸ ਨੂੰ ਵਧੇਤਰ ਅਤੇ ਮੂਲ ਸ਼ਬਦ ਵਿੱਚ ਨਹੀਂ ਵੰਡਿਆ ਜਾ ਸਕਦਾ।`]),
];
const presence=createRng("CP008-F21").shuffle(cases).map(([word,kind,why]):PracticeRow=>{
 const [x,y,z]=kinds.filter((_,i)=>i!==kind);
 return row([`CP008-F21-${nfc(word)}`,`‘${word}’ ਸ਼ਬਦ ਵਿੱਚ ਕਿਸ ਦੀ ਵਰਤੋਂ ਹੋਈ ਹੈ?`,kinds[kind]!,x!,y!,z!,why]);
});

export const examSets:readonly PracticeSet[]=[
 {cp:"CP008",familyId:"F18",name:"ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ਵਧੇਤਰ ਨਹੀਂ",subtype:"AFFIX_ABSENT",difficulty:"Medium",rows:without},
 {cp:"CP008",familyId:"F19",name:"ਕਈ ਸ਼ਬਦਾਂ ਲਈ ਇੱਕ ਵਧੇਤਰ",subtype:"SHARED_AFFIX",difficulty:"Medium",rows:shared},
 {cp:"CP008",familyId:"F20",name:"ਵਧੇਤਰ ਵਾਲਾ ਸਹੀ ਜੁੱਟ",subtype:"AFFIX_WORD_PAIR",difficulty:"Medium",rows:pairs},
 {cp:"CP008",familyId:"F21",name:"ਅਗੇਤਰ, ਪਿਛੇਤਰ ਜਾਂ ਦੋਵੇਂ",subtype:"AFFIX_PRESENCE",difficulty:"Medium",rows:presence},
];
