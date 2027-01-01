import type { PracticeRow, PracticeSet } from "./practice";

// PSEB, Punjabi Vayakaran ate Lekh Rachna 6, sections on ਨਾਂਵ,
// ਪੜਨਾਂਵ, ਵਿਸ਼ੇਸ਼ਣ and ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ. Use the numbered lists,
// not the smaller inventory of examples in CP005.
// https://static.pseb.ac.in/media/1655273547_Punjabi-Vayakaran-ate-lekh-rachna-6.pdf
const lessons = [
  ["ਨਾਂਵ","ਜਾਤੀਵਾਚਕ ਨਿੱਜਵਾਚਕ ਵਸਤੂਵਾਚਕ ਇਕੱਠਵਾਚਕ ਭਾਵਵਾਚਕ","ਪੁਰਖਵਾਚਕ","ਕਿਸੇ ਗੁਣ ਜਾਂ ਮਨ ਦੀ ਅਵਸਥਾ ਦਾ ਨਾਂ ਦੱਸਣ ਵਾਲਾ","ਭਾਵਵਾਚਕ","ਖ਼ੁਸ਼ੀ","ਜਾਤੀਵਾਚਕ","ਕੁੜੀ","ਨਿੱਜਵਾਚਕ","ਪੰਜਾਬ","ਇਕੱਠਵਾਚਕ","ਝੁੰਡ"],
  ["ਪੜਨਾਂਵ","ਪੁਰਖਵਾਚਕ ਨਿਜਵਾਚਕ ਨਿਸ਼ਚੇਵਾਚਕ ਪ੍ਰਸ਼ਨਵਾਚਕ ਸੰਬੰਧਵਾਚਕ ਅਨਿਸ਼ਚੇਵਾਚਕ","ਭਾਵਵਾਚਕ","ਕਿਸੇ ਅਣਮਿੱਥੇ ਵਿਅਕਤੀ ਜਾਂ ਚੀਜ਼ ਵੱਲ ਸੰਕੇਤ ਕਰਨ ਵਾਲਾ","ਅਨਿਸ਼ਚੇਵਾਚਕ","ਕੋਈ ਆਇਆ ਹੈ।","ਪੁਰਖਵਾਚਕ","ਮੈਂ ਖੇਡਦਾ ਹਾਂ।","ਪ੍ਰਸ਼ਨਵਾਚਕ","ਕੌਣ ਆਇਆ ਹੈ?","ਨਿਜਵਾਚਕ","ਉਸ ਨੇ ਆਪ ਲਿਖਿਆ।"],
  ["ਵਿਸ਼ੇਸ਼ਣ","ਗੁਣਵਾਚਕ ਸੰਖਿਆਵਾਚਕ ਪਰਿਮਾਣਵਾਚਕ ਨਿਸ਼ਚੇਵਾਚਕ ਪੜਨਾਂਵੀਂ","ਸਥਾਨਵਾਚਕ","ਨਾਂਵ ਦੀ ਗਿਣਤੀ ਜਾਂ ਕ੍ਰਮ ਦੱਸਣ ਵਾਲਾ","ਸੰਖਿਆਵਾਚਕ","ਸੱਤ ਬੱਚੇ","ਗੁਣਵਾਚਕ","ਨੀਲੀ ਕਮੀਜ਼","ਪਰਿਮਾਣਵਾਚਕ","ਥੋੜ੍ਹਾ ਦੁੱਧ","ਪੜਨਾਂਵੀਂ","ਮੇਰਾ ਘਰ"],
  ["ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ","ਕਾਲਵਾਚਕ ਸਥਾਨਵਾਚਕ ਪ੍ਰਕਾਰਵਾਚਕ ਕਾਰਣਵਾਚਕ ਪਰਿਮਾਣਵਾਚਕ ਸੰਖਿਆਵਾਚਕ ਨਿਰਨਾਵਾਚਕ ਨਿਸ਼ੇਧਵਾਚਕ","ਭਾਵਵਾਚਕ","ਕੰਮ ਹੋਣ ਦਾ ਢੰਗ ਦੱਸਣ ਵਾਲਾ","ਪ੍ਰਕਾਰਵਾਚਕ","ਹੌਲੀ ਤੁਰਿਆ","ਸਥਾਨਵਾਚਕ","ਬਾਹਰ ਗਿਆ","ਕਾਲਵਾਚਕ","ਅੱਜ ਆਇਆ","ਸੰਖਿਆਵਾਚਕ","ਦੋ ਵਾਰ ਪੜ੍ਹਿਆ"],
] as const;
const scenes = [
 ["ਰੀਨਾ ਨੇ ਬਾਗ਼ ਵਿੱਚ ਫੁੱਲ ਤੋੜੇ।","ਰੀਨਾ, ਬਾਗ਼, ਫੁੱਲ","ਬਾਗ਼","ਰੀਨਾ","ਵਿੱਚ","ਤੋੜੇ","ਸਥਾਨ ਦਾ ਨਾਂ"],
 ["ਮੈਂ ਉਸ ਨੂੰ ਕਿਤਾਬ ਦਿੱਤੀ।","ਮੈਂ, ਉਸ","ਉਸ","ਮੈਂ","ਕਿਤਾਬ","ਦਿੱਤੀ","ਕਿਤਾਬ ਲੈਣ ਵਾਲੇ ਲਈ ਵਰਤਿਆ ਪੜਨਾਂਵ"],
 ["ਤਿੰਨ ਬੱਚੇ ਲਾਲ ਗੇਂਦ ਲਿਆਏ।","ਤਿੰਨ, ਲਾਲ","ਲਾਲ","ਤਿੰਨ","ਬੱਚੇ","ਗੇਂਦ","ਰੰਗ ਦੱਸਣ ਵਾਲਾ ਵਿਸ਼ੇਸ਼ਣ"],
 ["ਰਵੀ ਅੱਜ ਬਾਹਰ ਖੇਡਿਆ।","ਅੱਜ, ਬਾਹਰ","ਬਾਹਰ","ਅੱਜ","ਰਵੀ","ਖੇਡਿਆ","ਥਾਂ ਦੱਸਣ ਵਾਲਾ ਕਿਰਿਆ-ਵਿਸ਼ੇਸ਼ਣ"],
] as const;

function build(i:number):PracticeRow[] {
 const [topic,list,alien,definition,t,x,u,y,v,z,w,b]=lessons[i]!;
 const [sentence,found,key,a,c,d,clue]=scenes[i]!;
 const types=list.split(" "), n=types.length;
 const note=topic+" ਦੇ ਭੇਦ ਹਨ — "+types.join(", ")+"।";
 const numbers=(k:number):[string,string,string,string]=>[String(k),String(k-1),String(k+1),String(k+2)];
 const group=(j:number)=>types.map((label,index)=>index===j?alien:label).join(", ");
 const rows:PracticeRow[]=[];
 function add(stem:string,choices:[string,string,string,string],why:string){
   rows.push(["PSEB6-"+i+"-"+rows.length,stem,...choices,why]);
 }
 add("ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ ਦੀ ਛੇਵੀਂ ਜਮਾਤ ਦੀ ਵਿਆਕਰਨ ਅਨੁਸਾਰ "+topic+" ਦੀਆਂ ਕਿੰਨੀਆਂ ਕਿਸਮਾਂ ਹਨ?",numbers(n),note);
 add(definition+" "+topic+" ਕਿਹੜਾ ਹੈ?",[t,u,v,w],"‘"+x+"’ ਵਿੱਚ ਇਹ ਭਾਵ ਪ੍ਰਗਟ ਹੁੰਦਾ ਹੈ। ਇਸ ਲਈ ਸਹੀ ਭੇਦ "+t+" ਹੈ।");
 add("ਕਿਹੜਾ ਭੇਦ "+topic+" ਦੀਆਂ ਕਿਸਮਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ?",[alien,u,t,v],note);
 add(topic+" ਦੇ ਸਾਰੇ ਭੇਦਾਂ ਵਾਲਾ ਸਹੀ ਸਮੂਹ ਚੁਣੋ।",[group(-1),group(0),group(2),group(3)],note);
 const examples=i===1?["ਕੋਈ","ਮੈਂ","ਕੌਣ","ਆਪ"]:[x,y,z,b];
 const pair=(j:number,label:string)=>"‘"+examples[j]+"’ — "+label;
 add(topic+" ਦਾ ਕਿਹੜਾ ਭੇਦ ਗ਼ਲਤ ਦਰਸਾਇਆ ਗਿਆ ਹੈ?",[pair(0,types.find(label=>![t,u,v,w].some(value=>value===label))!),pair(1,u),pair(2,v),pair(3,w)],"‘"+examples[0]+"’ "+t+" ਹੈ। ਇਹ "+definition+" "+topic+" ਹੈ।");
 const explain="ਇਸ ਵਾਕ ਵਿੱਚ "+topic+" ਵਜੋਂ ਵਰਤੇ ਸ਼ਬਦ ਹਨ — "+found+"।";
 add("“"+sentence+"”\nਇਸ ਵਾਕ ਵਿੱਚ "+topic+" ਵਜੋਂ ਵਰਤੇ ਗਏ ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?",numbers(found.split(",").length),explain);
 add("“"+sentence+"”\nਇਸ ਵਾਕ ਵਿੱਚ "+clue+" ਕਿਹੜਾ ਹੈ?",[key,a,c,d],"‘"+key+"’ "+clue+" ਹੈ।");
 const truth=i%2===0, second=i<2;
 add("੧. "+pair(1,truth?u:v)+" "+topic+"।\n੨. "+pair(2,second?v:w)+" "+topic+"।\nਕਿਹੜੇ ਕਥਨ ਸਹੀ ਹਨ?",
   (():[string,string,string,string]=>{
     const answers=["ਕੋਈ ਵੀ ਨਹੀਂ","ਕੇਵਲ ਪਹਿਲਾ","ਕੇਵਲ ਦੂਜਾ","ਦੋਵੇਂ"];
     const [right]=answers.splice(Number(truth)+2*Number(second),1);
     return [right!,answers[0]!,answers[1]!,answers[2]!];
   })(),pair(1,u)+" "+topic+"। "+pair(2,v)+" "+topic+"।");
 return rows;
}
export const theorySets:PracticeSet[]=[0,2].flatMap(start=>{
 const rows=[build(start),build(start+1)];
 return [0,1].map((level):PracticeSet=>({
   cp:start===0?"CP003":"CP005",familyId:level?"F92":"F91",
   name:lessons[start]![0]+" ਅਤੇ "+lessons[start+1]![0]+(level?" — ਵਿਆਕਰਨਕ ਪਰਖ":" — ਪਰਿਭਾਸ਼ਾਵਾਂ ਤੇ ਭੇਦ"),
   subtype:level?"GRAMMAR_THEORY_APPLICATION":"GRAMMAR_THEORY_CLASSIFICATION",
   difficulty:level?"Medium":"Easy",rows:rows.flatMap(r=>r.slice(level*4,level*4+4)),
 }));
});
