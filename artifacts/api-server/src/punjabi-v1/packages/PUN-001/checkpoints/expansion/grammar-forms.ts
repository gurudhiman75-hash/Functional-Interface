import {CP001_LAGAAN} from "../CP001/CP001-authorities";
import type {PracticeRow,PracticeSet} from "./practice";
import {createRng} from "../../../../core/deterministic-rng";

// Direct forms only. Omit pairs whose singular and plural are identical.
export const paradigms = [
 ["ਮੁੰਡਾ","ਕੁੜੀ","ਮੁੰਡੇ","ਕੁੜੀਆਂ"],["ਬੱਚਾ","ਬੱਚੀ","ਬੱਚੇ","ਬੱਚੀਆਂ"],
 ["ਘੋੜਾ","ਘੋੜੀ","ਘੋੜੇ","ਘੋੜੀਆਂ"],["ਵੱਛਾ","ਵੱਛੀ","ਵੱਛੇ","ਵੱਛੀਆਂ"],
 ["ਚੂਹਾ","ਚੂਹੀ","ਚੂਹੇ","ਚੂਹੀਆਂ"],["ਬਿੱਲਾ","ਬਿੱਲੀ","ਬਿੱਲੇ","ਬਿੱਲੀਆਂ"],
 ["ਕੱਟਾ","ਕੱਟੀ","ਕੱਟੇ","ਕੱਟੀਆਂ"],["ਮਾਮਾ","ਮਾਮੀ","ਮਾਮੇ","ਮਾਮੀਆਂ"],
 ["ਚਾਚਾ","ਚਾਚੀ","ਚਾਚੇ","ਚਾਚੀਆਂ"],["ਤਾਇਆ","ਤਾਈ","ਤਾਏ","ਤਾਈਆਂ"],
 ["ਦਾਦਾ","ਦਾਦੀ","ਦਾਦੇ","ਦਾਦੀਆਂ"],["ਨਾਨਾ","ਨਾਨੀ","ਨਾਨੇ","ਨਾਨੀਆਂ"],
 ["ਰਾਜਾ","ਰਾਣੀ","ਰਾਜੇ","ਰਾਣੀਆਂ"],["ਪੋਤਾ","ਪੋਤੀ","ਪੋਤੇ","ਪੋਤੀਆਂ"],
 ["ਦੋਹਤਾ","ਦੋਹਤੀ","ਦੋਹਤੇ","ਦੋਹਤੀਆਂ"],["ਭਤੀਜਾ","ਭਤੀਜੀ","ਭਤੀਜੇ","ਭਤੀਜੀਆਂ"],
] as const;
const changes:PracticeRow[]=paradigms.flatMap((row,i)=>row.map((source,j):PracticeRow=>{
 const opposite=row[j^1]!,number=row[j^2]!,answer=row[j^3]!;
 return ["CP004-BOTH-"+i+"-"+j,"‘"+source+"’ ਦਾ ਲਿੰਗ ਤੇ ਵਚਨ ਦੋਵੇਂ ਬਦਲ ਕੇ ਸਹੀ ਰੂਪ ਚੁਣੋ।",
 answer,opposite,number,source,"ਲਿੰਗ ਬਦਲਣ ਨਾਲ ‘"+source+"’ ਤੋਂ ‘"+opposite+"’ ਬਣਦਾ ਹੈ। ਹੁਣ ਇਸ ਦਾ "+(j<2?"ਬਹੁਵਚਨ":"ਇਕਵਚਨ")+" ਬਣਾਈਏ ਤਾਂ ‘"+answer+"’ ਮਿਲਦਾ ਹੈ। ‘"+number+"’ ਵਿੱਚ ਸਿਰਫ਼ ਵਚਨ ਬਦਲਿਆ ਹੈ।"];
}));

// Use inanimate nouns. An agreeing verb or adjective makes the gender visible.
export const genderExamples=[
 ["ਘਰ","ਨਵਾਂ ਘਰ ਬਣ ਗਿਆ ਹੈ।"],["ਰੁੱਖ","ਹਰਾ ਰੁੱਖ ਝੂਲ ਰਿਹਾ ਹੈ।"],["ਦਰਵਾਜ਼ਾ","ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਾ ਹੈ।"],["ਕਮਰਾ","ਕਮਰਾ ਖ਼ਾਲੀ ਪਿਆ ਹੈ।"],
 ["ਬਸਤਾ","ਮੇਰਾ ਬਸਤਾ ਭਾਰੀ ਹੈ।"],["ਪੱਖਾ","ਪੱਖਾ ਚੱਲ ਰਿਹਾ ਹੈ।"],["ਦੁੱਧ","ਦੁੱਧ ਉਬਲ ਗਿਆ ਹੈ।"],["ਪਾਣੀ","ਪਾਣੀ ਠੰਢਾ ਹੈ।"],
 ["ਚੰਦ","ਚੰਦ ਚੜ੍ਹ ਗਿਆ ਹੈ।"],["ਸੂਰਜ","ਸੂਰਜ ਡੁੱਬ ਗਿਆ ਹੈ।"],["ਫੁੱਲ","ਫੁੱਲ ਖਿੜ ਗਿਆ ਹੈ।"],["ਪੱਤਾ","ਪੱਤਾ ਸੁੱਕ ਗਿਆ ਹੈ।"],
 ["ਕਾਗਜ਼","ਕਾਗਜ਼ ਫਟ ਗਿਆ ਹੈ।"],["ਰਾਹ","ਰਾਹ ਤੰਗ ਹੋ ਗਿਆ ਹੈ।"],["ਪੁਲ","ਪੁਲ ਪੁਰਾਣਾ ਹੈ।"],["ਖੂਹ","ਖੂਹ ਡੂੰਘਾ ਹੈ।"],
 ["ਕਿਤਾਬ","ਕਿਤਾਬ ਖੁੱਲ੍ਹੀ ਪਈ ਹੈ।"],["ਕਲਮ","ਮੇਰੀ ਕਲਮ ਗੁਆਚ ਗਈ ਹੈ।"],["ਕੰਧ","ਕੰਧ ਉੱਚੀ ਹੈ।"],["ਚਾਬੀ","ਚਾਬੀ ਮਿਲ ਗਈ ਹੈ।"],
 ["ਸੜਕ","ਸੜਕ ਚੌੜੀ ਹੈ।"],["ਰਾਤ","ਰਾਤ ਲੰਮੀ ਹੈ।"],["ਰੋਟੀ","ਰੋਟੀ ਪੱਕ ਗਈ ਹੈ।"],["ਚਾਹ","ਚਾਹ ਠੰਢੀ ਹੋ ਗਈ ਹੈ।"],
 ["ਧੁੱਪ","ਧੁੱਪ ਨਿਕਲ ਆਈ ਹੈ।"],["ਹਵਾ","ਹਵਾ ਚੱਲ ਰਹੀ ਹੈ।"],["ਪੌੜੀ","ਪੌੜੀ ਟੁੱਟ ਗਈ ਹੈ।"],["ਖਿੜਕੀ","ਖਿੜਕੀ ਖੁੱਲ੍ਹੀ ਹੈ।"],
 ["ਟਾਹਣੀ","ਟਾਹਣੀ ਝੁਕ ਗਈ ਹੈ।"],["ਜੁੱਤੀ","ਜੁੱਤੀ ਭਿੱਜ ਗਈ ਹੈ।"],["ਘੜੀ","ਘੜੀ ਰੁਕ ਗਈ ਹੈ।"],["ਚਿੱਠੀ","ਚਿੱਠੀ ਆ ਗਈ ਹੈ।"],
 ["ਤਾਲਾ","ਤਾਲਾ ਖੁੱਲ੍ਹ ਗਿਆ ਹੈ।"],["ਸ਼ੀਸ਼ਾ","ਸ਼ੀਸ਼ਾ ਟੁੱਟ ਗਿਆ ਹੈ।"],["ਦੀਵਾ","ਦੀਵਾ ਬੁਝ ਗਿਆ ਹੈ।"],["ਪਰਦਾ","ਪਰਦਾ ਹਟਾਇਆ ਗਿਆ ਹੈ।"],
 ["ਤਲਾਅ","ਤਲਾਅ ਸੁੱਕ ਗਿਆ ਹੈ।"],["ਰੱਸਾ","ਰੱਸਾ ਲੰਮਾ ਹੈ।"],["ਬੂਟਾ","ਬੂਟਾ ਵਧ ਰਿਹਾ ਹੈ।"],["ਤਾਰਾ","ਤਾਰਾ ਚਮਕ ਰਿਹਾ ਹੈ।"],
 ["ਕੁੜਤਾ","ਕੁੜਤਾ ਧੋਤਾ ਗਿਆ ਹੈ।"],["ਕੱਪੜਾ","ਕੱਪੜਾ ਸੁੱਕ ਰਿਹਾ ਹੈ।"],
 ["ਝੀਲ","ਝੀਲ ਡੂੰਘੀ ਹੈ।"],["ਗਲੀ","ਗਲੀ ਪੱਕੀ ਹੈ।"],["ਕਾਪੀ","ਕਾਪੀ ਭਰ ਗਈ ਹੈ।"],["ਪੱਗ","ਪੱਗ ਨੀਲੀ ਹੈ।"],
 ["ਘੰਟੀ","ਘੰਟੀ ਵੱਜ ਰਹੀ ਹੈ।"],["ਨਹਿਰ","ਨਹਿਰ ਸੁੱਕ ਗਈ ਹੈ।"],["ਦੁਕਾਨ","ਦੁਕਾਨ ਖੁੱਲ੍ਹ ਗਈ ਹੈ।"],["ਕੁਰਸੀ","ਕੁਰਸੀ ਟੁੱਟ ਗਈ ਹੈ।"],
 ["ਇੱਟ","ਇੱਟ ਡਿੱਗ ਪਈ ਹੈ।"],["ਸੂਈ","ਸੂਈ ਗੁਆਚ ਗਈ ਹੈ।"]
] as const;
const identify:PracticeRow[]=genderExamples.map(([word,example],i)=>{
 const masculine=i<16 || (i>=32 && i<42);
 const other=(j:number)=>genderExamples[(masculine?16:0)+(i+j)%16]!;
 const title=masculine?"ਪੁਲਿੰਗ":"ਇਸਤਰੀ ਲਿੰਗ";
 const peers=[other(1),other(6),other(11)];
 return ["CP004-CLASS-"+i,"“"+[word,...peers.map(x=>x[0])].sort().join(", ")+"”\nਇਨ੍ਹਾਂ ਵਿੱਚੋਂ "+title+" ਵਾਲਾ ਨਾਂਵ ਚੁਣੋ।",
 word,peers[0]![0],peers[1]![0],peers[2]![0],"“"+example+"” ਇਸ ਮਿਸਾਲ ਵਿੱਚ ‘"+word+"’ "+title+" ਹੈ। ਬਾਕੀ ਤਿੰਨੇ ਨਾਂਵ "+(masculine?"ਇਸਤਰੀ ਲਿੰਗ":"ਪੁਲਿੰਗ")+" ਹਨ।"];
});

// Group examples under the same five headings as CP005/generator.ts.
export const kinds=[
 ["ਗੁਣ-ਵਾਚਕ","ਮਿੱਠਾ ਅੰਬ","ਨੀਲੀ ਪੱਗ","ਉੱਚੀ ਕੰਧ","ਸਾਫ਼ ਕੱਪੜਾ","ਲੰਮਾ ਰਾਹ","ਕਾਲਾ ਘੋੜਾ","ਗਰਮ ਰੋਟੀ","ਚੌੜੀ ਗਲੀ","ਭਾਰੀ ਬਸਤਾ","ਸੋਹਣਾ ਫੁੱਲ","ਨਵੀਂ ਜੁੱਤੀ","ਠੰਢੀ ਹਵਾ","ਕੱਚਾ ਅੰਬ"],
 ["ਸੰਖਿਆ-ਵਾਚਕ","ਸੱਤ ਦਿਨ","ਦੋ ਕੁੜੀਆਂ","ਤਿੰਨ ਕਿਤਾਬਾਂ","ਪੰਜ ਰੁੱਖ","ਚਾਰ ਘਰ","ਛੇ ਖਿਡਾਰੀ","ਅੱਠ ਬੱਚੇ","ਨੌਂ ਪੰਛੀ","ਦਸ ਸਾਲ","ਗਿਆਰਾਂ ਬੂਟੇ","ਬਾਰਾਂ ਮਹੀਨੇ","ਵੀਹ ਸਫ਼ੇ","ਪੰਦਰਾਂ ਮਿੰਟ"],
 ["ਪਰਿਮਾਣ-ਵਾਚਕ","ਥੋੜ੍ਹਾ ਪਾਣੀ","ਬਹੁਤਾ ਦੁੱਧ","ਥੋੜ੍ਹੀ ਖੰਡ","ਬਹੁਤੀ ਚਾਹ","ਥੋੜ੍ਹਾ ਆਟਾ","ਥੋੜ੍ਹਾ ਤੇਲ","ਬਹੁਤਾ ਪਾਣੀ","ਥੋੜ੍ਹੀ ਦਾਲ","ਬਹੁਤਾ ਘਿਓ","ਥੋੜ੍ਹੀ ਲੱਸੀ","ਬਹੁਤੀ ਖੰਡ","ਥੋੜ੍ਹਾ ਲੂਣ","ਬਹੁਤਾ ਆਟਾ"],
 ["ਨਿਸ਼ਚੇ-ਵਾਚਕ","ਇਹ ਘਰ","ਉਹ ਕਲਮ","ਇਹ ਕਾਗਜ਼","ਉਹ ਸਕੂਲ","ਇਹ ਪਿੰਡ","ਇਹ ਜੁੱਤੀ","ਉਹ ਦਰੱਖਤ","ਇਹ ਤਲਾਅ","ਉਹ ਲੜਕੀ","ਇਹ ਮਕਾਨ","ਉਹ ਗੱਡੀ","ਇਹ ਕੁਰਸੀ","ਉਹ ਫੁੱਲ"],
 ["ਪੜਨਾਂਵੀ","ਮੇਰਾ ਬਸਤਾ","ਸਾਡਾ ਦੇਸ਼","ਤੁਹਾਡਾ ਖੇਤ","ਮੇਰੀ ਕਾਪੀ","ਸਾਡੀ ਟੀਮ","ਸਾਡਾ ਸਕੂਲ","ਤੇਰੀ ਕਿਤਾਬ","ਤੁਹਾਡੀ ਦੁਕਾਨ","ਮੇਰੀ ਘੜੀ","ਤੇਰਾ ਪਿੰਡ","ਸਾਡੀ ਜਮਾਤ","ਮੇਰੇ ਮਿੱਤਰ","ਤੁਹਾਡਾ ਘਰ"]
] as const;
const counts:PracticeRow[]=Array.from({length:52},(_,i)=>{
 const n=2+i%4;
 const rows=createRng("adj-classes"+i).shuffle(Array.from({length:5},(_,pos)=>{
   const category=kinds[(Math.floor(i/4)+pos%n)%5]!;
   const example=category[i<20 ? 1+(i+pos)%5 : 6+(i+pos+Math.floor(i/8))%8]!;
   return [example,category[0]] as const;
 }));
 const labels=["ਦੋ","ਤਿੰਨ","ਚਾਰ","ਪੰਜ"];
 const wrong=labels.filter((_,j)=>j!==n-2);
 return ["CP005-TYPES-"+i,rows.map(([s],j)=>(j+1)+". "+s).join("\n")+"\nਹਰੇਕ ਵਾਕੰਸ਼ ਦਾ ਪਹਿਲਾ ਸ਼ਬਦ ਵਿਸ਼ੇਸ਼ਣ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਵਿਸ਼ੇਸ਼ਣ ਦੇ ਕਿੰਨੇ ਵੱਖਰੇ ਭੇਦ ਹਨ?",
 labels[n-2]!,wrong[0]!,wrong[1]!,wrong[2]!,[...new Set(rows.map(x=>x[1]))].map(t=>rows.filter(x=>x[1]===t).map(x=>"‘"+x[0]+"’").join(", ")+" — "+t+" ਵਿਸ਼ੇਸ਼ਣ।").join("\n")+"\nਹਰੇਕ ਭੇਦ ਨੂੰ ਇੱਕ ਵਾਰ ਗਿਣਨ ਨਾਲ ਕੁੱਲ "+labels[n-2]+" ਭੇਦ ਬਣਦੇ ਹਨ।"];
});
const nounAndAdjectiveSets:PracticeSet[]=[
 {cp:"CP004",familyId:"F11",name:"ਲਿੰਗ ਅਤੇ ਵਚਨ ਦੋਵੇਂ ਬਦਲੋ",subtype:"DOUBLE_INFLECTION",difficulty:"Medium",rows:changes},
 {cp:"CP004",familyId:"F12",name:"ਨਾਂਵ ਦੇ ਲਿੰਗ ਦੀ ਪਛਾਣ",subtype:"NOUN_GENDER",difficulty:"Easy",rows:identify},
 {cp:"CP005",familyId:"F22",name:"ਵਿਸ਼ੇਸ਼ਣ ਦੇ ਵੱਖਰੇ ਭੇਦ ਗਿਣੋ",subtype:"COUNT_ADJECTIVE_TYPES",difficulty:"Medium",rows:counts}
];

// Limit the exclusion rule to independent vowels, not consonants in loanwords.
const visible=CP001_LAGAAN.filter(x=>x.symbol!=="∅");
const holders=["ੳ","ਅ","ੲ"];
const exclusions:PracticeRow[]=visible.map((target,i)=>{
 const allowed=visible.filter(x=>x.carrier===target.carrier);
 const other=holders[(holders.indexOf(target.carrier)+2)%3]!;
 const outsider=visible.filter(x=>x.carrier===other)[allowed.indexOf(target)]!;
 const show=(s:string)=>"‘"+s+"’";
 const offered=createRng("signs-"+i).shuffle([...allowed,outsider].map(x=>x.namePa));
 return ["CP001-SIGN-"+i,"“"+offered.join(", ")+"”\nਸੁਤੰਤਰ ਸਵਰ ਬਣਾਉਣ ਵੇਲੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਲਗ "+show(target.carrier)+" ਨਾਲ ਨਹੀਂ ਲੱਗਦੀ?",
 outsider.namePa,allowed[0]!.namePa,allowed[1]!.namePa,allowed[2]!.namePa,
 show(target.carrier)+" ਨਾਲ "+allowed.map(x=>x.namePa).join(", ")+" ਲਾ ਕੇ ਕ੍ਰਮਵਾਰ "+allowed.map(x=>x.independentVowel).join(", ")+" ਬਣਦੇ ਹਨ। "+outsider.namePa+" ਲਈ "+show(outsider.carrier)+" ਵਰਤਦੇ ਹਾਂ। ਇਸ ਤਰ੍ਹਾਂ "+show(outsider.independentVowel)+" ਬਣਦਾ ਹੈ।"];
});
holders.forEach((carrier,i)=>{
 const allowed=visible.filter(x=>x.carrier===carrier);
 const wrong=visible.find(x=>x.carrier===holders[(i+1)%3])!;
 const text=(x:typeof wrong)=>carrier+" + "+x.namePa;
 exclusions.push(["CP001-WRONG-"+i,"ਸੁਤੰਤਰ ਸਵਰ ਬਣਾਉਣ ਲਈ ‘"+carrier+"’ ਨਾਲ ਕਿਹੜੀ ਲਗ ਦਾ ਜੋੜ ਗ਼ਲਤ ਹੈ?",
 text(wrong),text(allowed[0]!),text(allowed[1]!),text(allowed[2]!),
 "‘"+wrong.independentVowel+"’ ਬਣਾਉਣ ਲਈ "+wrong.namePa+" ‘"+wrong.carrier+"’ ਨਾਲ ਲੱਗਦੀ ਹੈ। ‘"+carrier+"’ ਨਾਲ ਬਾਕੀ ਤਿੰਨ ਲਗਾਂ ਤੋਂ "+allowed.map(x=>x.independentVowel).join(", ")+" ਬਣਦੇ ਹਨ।"]);
});
export const formSets:PracticeSet[]=[...nounAndAdjectiveSets,{cp:"CP001",familyId:"F41",name:"ਸਵਰ-ਵਾਹਕ ਅਤੇ ਲਗ ਦੀ ਪਰਖ",subtype:"CARRIER_EXCLUSION",difficulty:"Medium",rows:exclusions}];
