import {CP008_DERIVATION_AUTHORITIES as data} from "../CP008/CP008-authorities";
import {createRng} from "../../../../core/deterministic-rng";
import type {PracticeRow} from "./practice";

type Entry=typeof data[number];
const lookup=new Map(data.map(r=>[r.id,r]));
const type=(r:Entry)=>r.type==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ";
const split=(r:Entry,part=r.affix)=>r.type==="PREFIX"?part+" + "+r.root:r.root+" + "+part;
const proof=(r:Entry)=>`‘${r.derived}’ ਦਾ ਨਿਖੇੜ ${split(r)} ਹੈ।`;
export const formations=new Map<string,PracticeRow[]>();
export const references=new Map<string,string[]>();
function group(family:string,ids:string,make:(items:Entry[],i:number)=>[string,string[],string]){
 const key="CP008-"+family;
 const seen=new Set<string>();
 formations.set(key,ids.trim().split("\n").map((line,i):PracticeRow=>{
  const id=key+"-FORM-"+(i+1);
  const items=line.split(" ").map(ref=>{
   const r=lookup.get(ref);
   if(!r||seen.has(r.derived))throw Error("Invalid derivation "+ref);
   seen.add(r.derived);
   return r;
  });
  references.set(id,items.map(r=>r.id));
  const [stem,answers,why]=make(items,i);
  if(new Set(answers).size!==4)throw Error(stem);
  const [a,b,c,d]=answers.map(x=>x.normalize("NFC"));
  return [id,stem.normalize("NFC"),a!,b!,c!,d!,why.normalize("NFC")];
 }));
}
const types= `
DRV-R032 DRV-V148
DRV-V240 DRV-V360
DRV-V185 DRV-V276
DRV-R034 DRV-R017
DRV-V211 DRV-V234
DRV-V350 DRV-V242
DRV-V149 DRV-V307
DRV-R038 DRV-V193
DRV-V209 DRV-V232
DRV-V247 DRV-V336
DRV-E092 DRV-V361
DRV-V275 DRV-V150
DRV-V075 DRV-V192
DRV-V249 DRV-V337
DRV-R016 DRV-R048
DRV-V272 DRV-V142
DRV-V215 DRV-V144
DRV-V355 DRV-V243
DRV-V157 DRV-V302
DRV-V279 DRV-V130
DRV-V212 DRV-V230
DRV-R044 DRV-V363
DRV-E088 DRV-V301
DRV-V346 DRV-R027
DRV-V225 DRV-V188
DRV-E099 DRV-V347
DRV-R018 DRV-V299
DRV-R043 DRV-V140
DRV-V222 DRV-V235
DRV-E097 DRV-V341
DRV-E082 DRV-V305
DRV-E110 DRV-E086
DRV-V221 DRV-V197
DRV-V358 DRV-R060
DRV-V164 DRV-V246
DRV-E118 DRV-V189
DRV-V217 DRV-R025
DRV-E109 DRV-V241
DRV-E089 DRV-V344
DRV-V286 DRV-V156
`;
const errors= `
DRV-R032 DRV-V148 DRV-R017 DRV-V157
DRV-V240 DRV-V276 DRV-V336 DRV-V360
DRV-V211 DRV-V149 DRV-V234 DRV-V185
DRV-R038 DRV-V242 DRV-V350 DRV-R034
DRV-V209 DRV-V232 DRV-V193 DRV-E092
DRV-V247 DRV-V337 DRV-V275 DRV-V307
DRV-V075 DRV-V192 DRV-R016 DRV-R027
DRV-V249 DRV-V272 DRV-V361 DRV-V346
DRV-V215 DRV-V150 DRV-E082 DRV-V230
DRV-V243 DRV-R048 DRV-V347 DRV-V302
DRV-V212 DRV-V142 DRV-E088 DRV-R018
DRV-R044 DRV-V355 DRV-V341 DRV-V301
DRV-V225 DRV-V235 DRV-V188 DRV-V138
DRV-E099 DRV-V299 DRV-V363 DRV-V279
DRV-V222 DRV-V164 DRV-V144 DRV-V189
DRV-E097 DRV-R043 DRV-V358 DRV-E110
DRV-V221 DRV-V140 DRV-E086 DRV-V197
DRV-V246 DRV-E118 DRV-R060 DRV-V286
DRV-V217 DRV-R025 DRV-V130 DRV-V152
DRV-V241 DRV-V352 DRV-V344 DRV-V254
DRV-V219 DRV-E089 DRV-V199 DRV-E096
DRV-V305 DRV-V245 DRV-V295 DRV-V354
DRV-V210 DRV-V156 DRV-V181 DRV-V146
DRV-V252 DRV-V290 DRV-V345 DRV-R039
DRV-V214 DRV-V131 DRV-V186 DRV-V143
DRV-E109 DRV-R035 DRV-V238 DRV-V362
DRV-V218 DRV-E071 DRV-R013 DRV-V163
DRV-V251 DRV-V304 DRV-V278 DRV-R050
DRV-V216 DRV-V153 DRV-V158 DRV-V200
DRV-E098 DRV-V353 DRV-V271 DRV-V310
DRV-V220 DRV-V231 DRV-E081 DRV-V184
DRV-V292 DRV-E125 DRV-V280 DRV-V259
DRV-R029 DRV-E084 DRV-E079 DRV-V129
DRV-E100 DRV-V342 DRV-E101 DRV-V287
DRV-V137 DRV-V190 DRV-V223 DRV-V178
DRV-V320 DRV-V308 DRV-V338 DRV-V273
DRV-R019 DRV-V145 DRV-R005 DRV-V172
DRV-R042 DRV-V244 DRV-E119 DRV-V258
DRV-V201 DRV-V180 DRV-V213 DRV-V141
DRV-V339 DRV-R059 DRV-V293 DRV-V270
`;
const odd= `
DRV-R032 DRV-V211 DRV-V209 DRV-V185
DRV-V240 DRV-V242 DRV-V247 DRV-V360
DRV-V075 DRV-V215 DRV-V212 DRV-R017
DRV-V249 DRV-V243 DRV-R044 DRV-V350
DRV-V225 DRV-V222 DRV-V221 DRV-V148
DRV-V276 DRV-R038 DRV-V275 DRV-V361
DRV-V217 DRV-V219 DRV-V210 DRV-V234
DRV-R034 DRV-V307 DRV-V302 DRV-V336
DRV-V149 DRV-V150 DRV-V142 DRV-V232
DRV-E099 DRV-E097 DRV-V246 DRV-R048
DRV-V193 DRV-V192 DRV-E088 DRV-V157
DRV-V337 DRV-V346 DRV-V347 DRV-V355
DRV-R016 DRV-V230 DRV-R018 DRV-V214
DRV-V272 DRV-V279 DRV-E110 DRV-V341
DRV-V144 DRV-V140 DRV-V152 DRV-V130
DRV-V301 DRV-V299 DRV-V305 DRV-V241
DRV-V188 DRV-V189 DRV-E089 DRV-V146
DRV-V363 DRV-V358 DRV-V352 DRV-R043
DRV-E092 DRV-R027 DRV-V197 DRV-V235
DRV-V245 DRV-V252 DRV-V238 DRV-R060
DRV-V218 DRV-V216 DRV-V220 DRV-E082
DRV-V286 DRV-V295 DRV-V290 DRV-E118
DRV-V164 DRV-V163 DRV-V158 DRV-R029
DRV-R039 DRV-V304 DRV-V310 DRV-V254
DRV-E096 DRV-V231 DRV-R019 DRV-V131
DRV-E109 DRV-V278 DRV-V271 DRV-V251
DRV-V186 DRV-V184 DRV-V190 DRV-V153
DRV-V354 DRV-V362 DRV-R050 DRV-V280
DRV-R025 DRV-V199 DRV-V200 DRV-E084
DRV-V344 DRV-V345 DRV-V342 DRV-V308
DRV-E086 DRV-V181 DRV-V180 DRV-V156
DRV-R035 DRV-V292 DRV-V287 DRV-V338
DRV-V143 DRV-V145 DRV-V141 DRV-V168
DRV-E098 DRV-E100 DRV-V244 DRV-V353
DRV-V223 DRV-V213 DRV-R028 DRV-R013
DRV-R059 DRV-V311 DRV-V309 DRV-E125
DRV-V138 DRV-E071 DRV-V137 DRV-V172
DRV-V273 DRV-R042 DRV-V270 DRV-V259
DRV-V129 DRV-R005 DRV-V128 DRV-V173
DRV-E119 DRV-V339 DRV-V343 DRV-V293
`;
group("F09",types,([x,y])=>{
 const a=x!,b=y!;
 const choices=["ਅਗੇਤਰ","ਪਿਛੇਤਰ"].flatMap(s=>["ਅਗੇਤਰ","ਪਿਛੇਤਰ"].map(t=>s+" / "+t));
 const key=type(a)+" / "+type(b);
 const cue=(r:Entry)=>`‘${r.affix}’ ਮੂਲ ਸ਼ਬਦ ‘${r.root}’ ਦੇ ${r.type==="PREFIX"?"ਅੱਗੇ":"ਪਿੱਛੇ"} ਲੱਗਿਆ ਹੈ, ਇਸ ਲਈ ਇਹ ${type(r)} ਹੈ।`;
 return [`1. ${a.derived} — ‘${a.affix}’\n2. ${b.derived} — ‘${b.affix}’\nਦੋਵਾਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਚਿੰਨ੍ਹੇ ਵਧੇਤਰਾਂ ਦੇ ਭੇਦ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
  [key,...choices.filter(c=>c!==key)],"1. "+cue(a)+"\n2. "+cue(b)];
});
group("F13",errors,(items,i)=>{
 const a=items[0]!;
 const b=data.find(r=>r.type===a.type && !items.some(t=>t.affix===r.affix) &&
  r.affix!==a.root && r.affix.length===a.affix.length) ?? data.find(r=>r.type===a.type && !items.some(t=>t.affix===r.affix))!;
 const visible=createRng("error"+i).shuffle(items).map(t=>t.derived);
 const equation=(r:Entry,part:string)=>split(r,part)+" = "+r.derived;
 // The replacement is a recorded affix outside this set but cannot produce the stated word.
 return [`“${visible.join(", ")}”\nਕਿਹੜੇ ਨਿਖੇੜ ਵਿੱਚ ਮੂਲ ਸ਼ਬਦ ਨਾਲ ਗ਼ਲਤ ${type(a)} ਜੋੜਿਆ ਗਿਆ ਹੈ?`,
  items.map((r,j)=>equation(r,j?r.affix:b.affix)),proof(a)+` ‘${b.affix}’ ਤਾਂ ‘${b.derived}’ ਵਿੱਚ ਵਰਤਿਆ ਗਿਆ ਹੈ।`];
});
group("F17",odd,(items,i)=>{
 const a=items[0]!,out=items[3]!;
 if(items.slice(0,3).some(r=>r.affix!==a.affix)||a.affix===out.affix)throw Error(out.id);
 const names=createRng("odd"+i).shuffle(items).map(t=>t.derived);
 return [`‘${names.join(", ")}’ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ${type(a)} ਬਾਕੀ ਤਿੰਨਾਂ ਤੋਂ ਵੱਖਰਾ ਹੈ?`,
 [out.derived,...items.slice(0,3).map(t=>t.derived)],proof(out)+` ${items.slice(0,3).map(t=>t.derived).join(", ")} ਵਿੱਚ ਸਾਂਝਾ ${type(a)} ‘${a.affix}’ ਹੈ।`];
});

// A meaning cue for each target avoids treating the visual ending alone
// as proof of word formation. Each word occurs in just one matching pair.
import {senses} from "../CP008/meaning";
import {CP008_AFFIX_AUTHORITIES as affixes} from "../CP008/CP008-authorities";
const extraCues=[
 ["ਅਣਧੋਤਾ","ਜਿਸ ਨੂੰ ਧੋਇਆ ਨਾ ਗਿਆ ਹੋਵੇ"],["ਉਪਨਾਮ","ਅਸਲ ਨਾਂ ਤੋਂ ਇਲਾਵਾ ਵਰਤਿਆ ਨਾਂ"],
 ["ਬੇਰੁਜ਼ਗਾਰ","ਜਿਸ ਕੋਲ ਰੁਜ਼ਗਾਰ ਨਾ ਹੋਵੇ"],["ਹਮਵਤਨ","ਇੱਕੋ ਦੇਸ਼ ਦੇ ਵਸਨੀਕ"],
 ["ਅਕਲਮੰਦ","ਜਿਸ ਕੋਲ ਅਕਲ ਹੋਵੇ"],["ਸਵੈਮਾਣ","ਆਪਣੇ ਮਾਣ ਦਾ ਅਹਿਸਾਸ"],
 ["ਨਿਰਜਲ","ਜਿੱਥੇ ਪਾਣੀ ਨਾ ਹੋਵੇ"],["ਗੁਣਵਾਨ","ਜਿਸ ਵਿੱਚ ਗੁਣ ਹੋਣ"],
 ["ਸੰਗੀਤਕਾਰ","ਸੰਗੀਤ ਰਚਣ ਵਾਲਾ"],["ਅਨੁਭਵਹੀਣ","ਜਿਸ ਕੋਲ ਤਜਰਬਾ ਨਾ ਹੋਵੇ"],
 ["ਸ਼ਤਰੰਜਬਾਜ਼","ਸ਼ਤਰੰਜ ਖੇਡਣ ਵਾਲਾ"],
] as const;
const targets=[
 ...senses.map(([word,meaning],i)=>({word,meaning,ref:affixes[i]!.id,part:affixes[i]!.affix,type:affixes[i]!.type})),
 ...extraCues.map(([word,meaning])=>{
  const r=data.find(x=>x.derived.normalize()===word.normalize())!;
  return {word,meaning,ref:r.id,part:r.affix,type:r.type};
 }),
];
const matching:PracticeRow[]=[];
for(const kind of ["PREFIX","SUFFIX"]){
 const pool=targets.filter(x=>x.type===kind);
 if(pool.length%2)throw Error("Unpaired meaning "+kind+" "+pool.length);
 for(let i=0;i<pool.length/2;i++){
  const a=pool[i]!,b=pool[i+pool.length/2]!;
  const others=pool.filter(x=>x.part!==a.part&&x.part!==b.part);
  const x=others[i]!,y=others[i+1]!;
  const id="CP008-MEAN-"+(matching.length+1);
  const pair=(l:string,r:string)=>l+" — "+r;
  const prompt=`1. ${a.word} — ${a.meaning}\n2. ${b.word} — ${b.meaning}\nਦਿੱਤੇ ਅਰਥਾਂ ਵਾਲੇ ਸ਼ਬਦਾਂ ਦੇ ${kind==="PREFIX"?"ਅਗੇਤਰ":"ਪਿਛੇਤਰ"} ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`;
  references.set(id,[a.ref,b.ref]);
  matching.push([id,prompt.normalize(),pair(a.part,b.part),pair(a.part,y.part),pair(x.part,b.part),pair(x.part,y.part),
   `ਪਹਿਲੇ ਅਰਥ ਲਈ ‘${a.word}’ ਅਤੇ ਦੂਜੇ ਲਈ ‘${b.word}’ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ‘${a.part}’ ਅਤੇ ‘${b.part}’ ਵਧੇਤਰ ਹਨ।`.normalize()]);
 }
}
formations.set("CP008-F14",matching);
