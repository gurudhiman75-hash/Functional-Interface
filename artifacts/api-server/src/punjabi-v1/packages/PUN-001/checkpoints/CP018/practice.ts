import { AUTHORS, BANI_COUNTS, ENDINGS, LINES } from "./CP018-authorities";

// Each pair gives the direct singular and plural, an adjective stem,
// a perfective verb stem, and a plausible possessor.
export const objects = [
  ["ਕਮਰਾ","ਕਮਰੇ","ਵੱਡ","ਬਣਾਇ","ਸਕੂਲ"],
  ["ਪਰਦਾ","ਪਰਦੇ","ਨੀਲ","ਧੋਤ","ਕਮਰੇ"],
  ["ਝੰਡਾ","ਝੰਡੇ","ਹਰ","ਲਹਿਰਾਇ","ਟੀਮ"],
  ["ਬੂਟਾ","ਬੂਟੇ","ਛੋਟ","ਲਾਇ","ਬਾਗ਼"],
  ["ਦਰਵਾਜ਼ਾ","ਦਰਵਾਜ਼ੇ","ਪੁਰਾਣ","ਖੋਲ੍ਹਿ","ਘਰ"],
  ["ਪੱਖਾ","ਪੱਖੇ","ਚਿੱਟ","ਚਲਾਇ","ਦਫ਼ਤਰ"],
  ["ਡੱਬਾ","ਡੱਬੇ","ਹਲਕ","ਚੁੱਕਿ","ਦੁਕਾਨ"],
  ["ਝੂਲਾ","ਝੂਲੇ","ਵੱਡ","ਲਾਇ","ਪਾਰਕ"],
  ["ਕੱਪੜਾ","ਕੱਪੜੇ","ਮੈਲ","ਧੋਤ","ਬੱਚੇ"],
  ["ਗਮਲਾ","ਗਮਲੇ","ਪੀਲ","ਖ਼ਰੀਦਿ","ਬਗੀਚੇ"],
  ["ਨਕਸ਼ਾ","ਨਕਸ਼ੇ","ਅਧੂਰ","ਵੇਖਿ","ਸ਼ਹਿਰ"],
  ["ਖਿਡੌਣਾ","ਖਿਡੌਣੇ","ਛੋਟ","ਚੁੱਕਿ","ਬੱਚੇ"],
  ["ਬਸਤਾ","ਬਸਤੇ","ਕਾਲ","ਚੁੱਕਿ","ਵਿਦਿਆਰਥੀ"],
  ["ਕੁਰਤਾ","ਕੁਰਤੇ","ਲੰਮ","ਧੋਤ","ਮੁੰਡੇ"],
  ["ਤਾਲਾ","ਤਾਲੇ","ਛੋਟ","ਖੋਲ੍ਹਿ","ਗੇਟ"],
  ["ਪਹੀਆ","ਪਹੀਏ","ਵੱਡ","ਬਦਲਿ","ਗੱਡੀ"],
  ["ਕਿਤਾਬ","ਕਿਤਾਬਾਂ","ਪੁਰਾਣ","ਪੜ੍ਹਿ","ਲਾਇਬ੍ਰੇਰੀ"],
  ["ਕੁਰਸੀ","ਕੁਰਸੀਆਂ","ਪੁਰਾਣ","ਬਦਲਿ","ਦਫ਼ਤਰ"],
  ["ਖਿੜਕੀ","ਖਿੜਕੀਆਂ","ਛੋਟ","ਖੋਲ੍ਹਿ","ਕਮਰੇ"],
  ["ਚਾਦਰ","ਚਾਦਰਾਂ","ਚਿੱਟ","ਧੋਤ","ਮੰਜੇ"],
  ["ਗੇਂਦ","ਗੇਂਦਾਂ","ਪੀਲ","ਚੁੱਕਿ","ਟੀਮ"],
  ["ਤਸਵੀਰ","ਤਸਵੀਰਾਂ","ਸੋਹਣ","ਵੇਖਿ","ਪਰਿਵਾਰ"],
  ["ਗੱਡੀ","ਗੱਡੀਆਂ","ਨੀਲ","ਖ਼ਰੀਦਿ","ਕੰਪਨੀ"],
  ["ਕਾਪੀ","ਕਾਪੀਆਂ","ਮੋਟ","ਵੇਖਿ","ਵਿਦਿਆਰਥੀ"],
  ["ਗਲੀ","ਗਲੀਆਂ","ਲੰਮ","ਵੇਖਿ","ਪਿੰਡ"],
  ["ਟੋਪੀ","ਟੋਪੀਆਂ","ਹਰ","ਧੋਤ","ਖਿਡਾਰੀ"],
  ["ਥਾਲੀ","ਥਾਲੀਆਂ","ਛੋਟ","ਧੋਤ","ਰਸੋਈ"],
  ["ਪਤੰਗ","ਪਤੰਗਾਂ","ਕਾਲ","ਉਡਾਇ","ਮੁੰਡੇ"],
  ["ਕਿਸ਼ਤੀ","ਕਿਸ਼ਤੀਆਂ","ਵੱਡ","ਚਲਾਇ","ਮਲਾਹ"],
  ["ਚਿੱਠੀ","ਚਿੱਠੀਆਂ","ਲੰਮ","ਪੜ੍ਹਿ","ਭੈਣ"],
  ["ਘੜੀ","ਘੜੀਆਂ","ਪੁਰਾਣ","ਬਦਲਿ","ਦੁਕਾਨ"],
  ["ਬੋਤਲ","ਬੋਤਲਾਂ","ਨੀਲ","ਚੁੱਕਿ","ਖਿਡਾਰੀ"],
] as const;

const endings=["ਾ","ੇ","ੀ","ੀਆਂ"] as const;
const labels=["ਪੁਲਿੰਗ ਇਕਵਚਨ","ਪੁਲਿੰਗ ਬਹੁਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਇਕਵਚਨ","ਇਸਤਰੀ ਲਿੰਗ ਬਹੁਵਚਨ"];
const pronouns=["ਇਹ","ਉਹ"];
const subjects=["ਸਿਮਰਨ","ਮਨਦੀਪ","ਜਸਪ੍ਰੀਤ","ਅਮਨ"];
const forms=(root:string)=>endings.map(e=>root+e);
function verb(root:string){
  if(root.endsWith("ਿ"))return [root+"ਆ",root.slice(0,-1)+"ੇ",root.slice(0,-1)+"ੀ",root.slice(0,-1)+"ੀਆਂ"];
  if(root.endsWith("ਇ"))return [root+"ਆ",root.slice(0,-1)+"ਏ",root.slice(0,-1)+"ਈ",root.slice(0,-1)+"ਈਆਂ"];
  return forms(root);
}
const prompt=(stem:string,choices:readonly string[],key:number,explanation:string,...authorityIds:string[])=>({
  stem,correctAnswer:choices[key]!,distractors:choices,explanation,authorityIds,
});
const nounRows=objects.flatMap(([sing,pl,adj,v,owner],i)=>[0,1].map(n=>{
  const key=(i>=16?2:0)+n, noun=n?pl:sing, id="CP018-OBJ-"+i;
  const adjective=forms(adj), action=verb(v), link=forms("ਦ");
  const copula=n?"ਹਨ":"ਹੈ", subject=subjects[(i+n)%4]!;
  return {noun,key,adjective,action,link,owner,copula,subject,id,
    note:`‘${noun}’ ${labels[key]} ਹੈ।`,
    phrase:`${pronouns[i%2]} ${noun}`};
}));
const adjectiveRows=nounRows.map(({noun,adjective,key,note,phrase,copula,id})=>
  prompt(`“${phrase} ___ ${copula}।” ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਢੁਕਵਾਂ ਵਿਸ਼ੇਸ਼ਣ ਚੁਣੋ।`,adjective,key,
    `${note} ਇਸ ਲਈ ‘${adjective[key]} ${noun}’ ਕਹਾਂਗੇ।`,id));
const possessives=nounRows.map(({noun,owner,link,key,note,id})=>
  prompt(`‘${owner} ___ ${noun}’ ਵਿੱਚ ਸੰਬੰਧਕ ਦਾ ਕਿਹੜਾ ਰੂਪ ਆਵੇਗਾ?`,link,key,
    `${note} ‘ਦਾ’ ਦਾ ਰੂਪ ਅਗਲੇ ਨਾਂਵ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ। ਸਹੀ ਮੇਲ ਹੈ ‘${owner} ${link[key]} ${noun}’।`,id));
const verbs=nounRows.map(({subject,noun,action,key,note,id})=>
  prompt(`“${subject} ਨੇ ${noun} ___।” ਕਿਰਿਆ ਦਾ ਸਹੀ ਰੂਪ ਚੁਣੋ।`,action,key,
    `ਇੱਥੇ ਕਰਤਾ ਨਾਲ ‘ਨੇ’ ਲੱਗਿਆ ਹੈ ਤੇ ਕਰਮ ਨਾਲ ‘ਨੂੰ’ ਨਹੀਂ ਲੱਗਿਆ। ${note} ਇਸ ਲਈ ਕਿਰਿਆ ‘${action[key]}’ ਆਵੇਗੀ।`,id));
const changes=nounRows.map(({subject,noun,action,key,id,adjective},i)=>{
  const next=nounRows[i^1]!, k=next.key;
  const sentence=(a:number,b:number)=>`${subject} ਨੇ ${adjective[a]} ${next.noun} ${action[b]}।`;
  const alt=k^2;
  return prompt(`“${subject} ਨੇ ${adjective[key]} ${noun} ${action[key]}।” ‘${noun}’ ਦੀ ਥਾਂ ‘${next.noun}’ ਲਿਖਣ ਨਾਲ ਵਾਕ ਕਿਵੇਂ ਬਦਲੇਗਾ?`,
    [sentence(k,k),sentence(key,k),sentence(k,key),sentence(alt,alt)],0,
    `${next.note} ਵਿਸ਼ੇਸ਼ਣ ‘${adjective[k]}’ ਅਤੇ ਕਿਰਿਆ ‘${action[k]}’ ਦੋਵੇਂ ‘${next.noun}’ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਹਨ।`,id);
});
const paired=nounRows.map((a,i)=>{
  const b=nounRows[(i+(i%2?19:17))%nounRows.length]!;
  const choice=(x:number,y:number)=>a.link[x]+" / "+b.action[y];
  return prompt(`1. ${a.owner} ___ ${a.noun}\n2. ${b.subject} ਨੇ ${b.noun} ___।\nਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਰੂਪ ਚੁਣੋ।`,
    [choice(a.key,b.key),choice(a.key^1,b.key),choice(a.key,b.key^2),choice(a.key^2,b.key^1)],0,
    `ਪਹਿਲੇ ਮੇਲ ਵਿੱਚ ‘${a.noun}’ ਨਾਲ ‘${a.link[a.key]}’ ਆਉਂਦਾ ਹੈ। ਦੂਜੇ ਵਾਕ ਵਿੱਚ ‘${b.noun}’ ਅਨੁਸਾਰ ਕਿਰਿਆ ‘${b.action[b.key]}’ ਬਣਦੀ ਹੈ।`,a.id,b.id);
});

export const classes=[
  ["ਆਮ ਨਾਂਵ","ਇੱਕੋ ਜਾਤੀ ਦੇ ਕਿਸੇ ਵੀ ਜੀਵ ਜਾਂ ਵਸਤੂ ਦਾ ਨਾਂ",
    "‘ਬੱਚਾ’ ਵਿਹੜੇ ਵਿੱਚ ਖੇਡਦਾ ਹੈ।","‘ਪੰਛੀ’ ਟਾਹਣੀ ਉੱਤੇ ਬੈਠਾ ਹੈ।","‘ਅਧਿਆਪਕ’ ਨੇ ਸਵਾਲ ਪੁੱਛਿਆ।","‘ਕਿਸਾਨ’ ਖੇਤ ਵਿੱਚ ਗਿਆ।","‘ਮੱਛੀ’ ਪਾਣੀ ਵਿੱਚ ਤੈਰਦੀ ਹੈ।"],
  ["ਖ਼ਾਸ ਨਾਂਵ","ਕਿਸੇ ਖ਼ਾਸ ਵਿਅਕਤੀ ਜਾਂ ਥਾਂ ਦਾ ਨਾਂ",
    "‘ਅੰਮ੍ਰਿਤਸਰ’ ਵਿੱਚ ਅੱਜ ਮੀਂਹ ਪਿਆ।","‘ਸਤਲੁਜ’ ਪੰਜਾਬ ਦਾ ਇੱਕ ਦਰਿਆ ਹੈ।","‘ਹਰਲੀਨ’ ਨੇ ਮੁਕਾਬਲਾ ਜਿੱਤਿਆ।","‘ਪਟਿਆਲਾ’ ਮੇਰਾ ਜੱਦੀ ਸ਼ਹਿਰ ਹੈ।","‘ਚੰਡੀਗੜ੍ਹ’ ਵਿੱਚ ਇੱਕ ਝੀਲ ਹੈ।"],
  ["ਭਾਵ-ਵਾਚਕ ਨਾਂਵ","ਕਿਸੇ ਗੁਣ, ਭਾਵ ਜਾਂ ਅਵਸਥਾ ਦਾ ਨਾਂ",
    "‘ਇਮਾਨਦਾਰੀ’ ਨਾਲ ਕੰਮ ਕਰੋ।","ਉਸ ਦੇ ਚਿਹਰੇ ਉੱਤੇ ‘ਖ਼ੁਸ਼ੀ’ ਸੀ।","ਮੈਨੂੰ ਆਪਣਾ ‘ਬਚਪਨ’ ਯਾਦ ਆਇਆ।","ਸਭ ਨੇ ਉਸ ਦੀ ‘ਬਹਾਦਰੀ’ ਦੀ ਪ੍ਰਸ਼ੰਸਾ ਕੀਤੀ।","‘ਮਿਠਾਸ’ ਉਸ ਦੀ ਬੋਲੀ ਵਿੱਚ ਹੈ।"],
  ["ਇਕੱਠ-ਵਾਚਕ ਨਾਂਵ","ਕਈ ਜੀਆਂ ਦੇ ਸਮੂਹ ਦਾ ਨਾਂ",
    "ਭੇਡਾਂ ਦਾ ‘ਇੱਜੜ’ ਚਰ ਰਿਹਾ ਹੈ।","ਲੋਕਾਂ ਦੀ ‘ਭੀੜ’ ਇਕੱਠੀ ਹੋ ਗਈ।","ਪੰਛੀਆਂ ਦੀ ‘ਡਾਰ’ ਉੱਡ ਗਈ।","ਖਿਡਾਰੀਆਂ ਦੀ ‘ਟੀਮ’ ਮੈਦਾਨ ਵਿੱਚ ਆਈ।","ਸਿਪਾਹੀਆਂ ਦੀ ‘ਟੁਕੜੀ’ ਅੱਗੇ ਵਧੀ।"],
  ["ਵਸਤੂ-ਵਾਚਕ ਨਾਂਵ","ਕਿਸੇ ਪਦਾਰਥ ਦਾ ਨਾਂ",
    "ਮਾਂ ਨੇ ‘ਦੁੱਧ’ ਗਰਮ ਕੀਤਾ।","ਕਾਰੀਗਰ ਨੇ ‘ਸੋਨੇ’ ਦੀ ਮੁੰਦਰੀ ਬਣਾਈ।","ਉਸ ਨੇ ਗਲਾਸ ਵਿੱਚ ‘ਪਾਣੀ’ ਪਾਇਆ।","ਇਹ ਮੇਜ਼ ‘ਲੱਕੜ’ ਦਾ ਬਣਿਆ ਹੈ।","ਕਟੋਰੇ ਵਿੱਚ ‘ਘਿਓ’ ਹੈ।"],
  ["ਗੁਣ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ","ਨਾਂਵ ਦਾ ਗੁਣ ਜਾਂ ਹਾਲ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ",
    "ਉਸ ਨੇ ‘ਮਿੱਠਾ’ ਅੰਬ ਖਾਧਾ।","ਸੜਕ ਉੱਤੇ ‘ਲੰਮੀ’ ਕਤਾਰ ਸੀ।","ਉਹ ‘ਮਿਹਨਤੀ’ ਵਿਦਿਆਰਥੀ ਹੈ।","ਮੈਨੂੰ ‘ਠੰਢਾ’ ਪਾਣੀ ਦਿਓ।","ਬਾਗ਼ ਵਿੱਚ ‘ਸੋਹਣੇ’ ਫੁੱਲ ਖਿੜੇ ਹਨ।"],
  ["ਸੰਖਿਆ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ","ਗਿਣਤੀ ਜਾਂ ਕ੍ਰਮ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ",
    "ਉਸ ਨੇ ‘ਪੰਜ’ ਕਾਪੀਆਂ ਖ਼ਰੀਦੀਆਂ।","‘ਪਹਿਲੀ’ ਬੱਸ ਲੰਘ ਗਈ।","ਸਾਡੇ ਘਰ ‘ਦੋ’ ਮਹਿਮਾਨ ਆਏ।","ਮੈਂ ‘ਤੀਜਾ’ ਪਾਠ ਪੜ੍ਹਿਆ।","ਜਮਾਤ ਵਿੱਚ ‘ਤੀਹ’ ਬੱਚੇ ਹਨ।"],
  ["ਪਰਿਮਾਣ-ਵਾਚਕ ਵਿਸ਼ੇਸ਼ਣ","ਕਿਸੇ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ ਦੱਸਣ ਵਾਲਾ ਸ਼ਬਦ",
    "ਗਲਾਸ ਵਿੱਚ ‘ਥੋੜ੍ਹਾ’ ਪਾਣੀ ਹੈ।","ਚਾਹ ਵਿੱਚ ‘ਜ਼ਿਆਦਾ’ ਖੰਡ ਪੈ ਗਈ।","ਬਰਤਨ ਵਿੱਚ ‘ਘੱਟ’ ਦੁੱਧ ਹੈ।","ਦਾਲ ਵਿੱਚ ‘ਬਹੁਤਾ’ ਲੂਣ ਪੈ ਗਿਆ।","ਘੜੇ ਵਿੱਚ ‘ਥੋੜ੍ਹੀ’ ਲੱਸੀ ਹੈ।"],
] as const;
const cases:{text:string;word:string;label:string;k:number;j:number;id:string;note:string}[]=classes.flatMap(([label,reason,...items],k)=>items.map((text,j)=>{
  const word=text.split("‘")[1]!.split("’")[0]!;
  return {text,word,label,k,j,id:"CP018-USE-"+k+"-"+j,note:`‘${word}’ ਇੱਥੇ ${reason} ਹੈ, ਇਸ ਲਈ ਇਹ ${label} ਹੈ।`};
}));
const furtherCases = [
  ["‘ਮਲਾਹ’ ਬੇੜੀ ਚਲਾ ਰਿਹਾ ਹੈ।","‘ਦਰਜ਼ੀ’ ਕੱਪੜੇ ਸਿਉਂ ਰਿਹਾ ਹੈ।"],
  ["‘ਬਠਿੰਡਾ’ ਪੰਜਾਬ ਦਾ ਇੱਕ ਸ਼ਹਿਰ ਹੈ।","ਅੱਜ ‘ਜਸਲੀਨ’ ਨੇ ਕਵਿਤਾ ਸੁਣਾਈ।"],
  ["ਉਸ ਦੀ ‘ਨਿਮਰਤਾ’ ਨੇ ਸਭ ਦਾ ਦਿਲ ਜਿੱਤ ਲਿਆ।","‘ਹਿੰਮਤ’ ਨਾਲ ਔਖੇ ਕੰਮ ਵੀ ਹੋ ਜਾਂਦੇ ਹਨ।"],
  ["ਘੋੜਿਆਂ ਦਾ ‘ਝੁੰਡ’ ਦਰਿਆ ਵੱਲ ਦੌੜਿਆ।","ਗਾਇਕਾਂ ਦੀ ‘ਮੰਡਲੀ’ ਪਿੰਡ ਪਹੁੰਚੀ।"],
  ["ਕੜਾਹੀ ਵਿੱਚ ‘ਤੇਲ’ ਗਰਮ ਹੋ ਰਿਹਾ ਹੈ।","ਸਰਾਫ਼ ਨੇ ‘ਚਾਂਦੀ’ ਤੋਲੀ।"],
  ["ਸਾਡੀ ਗਲੀ ਵਿੱਚ ‘ਉੱਚਾ’ ਦਰੱਖਤ ਹੈ।","ਦਾਦੀ ਨੇ ‘ਗਰਮ’ ਰੋਟੀ ਪਰੋਸੀ।"],
  ["ਕਮਰੇ ਵਿੱਚ ‘ਸੱਤ’ ਕੁਰਸੀਆਂ ਹਨ।","ਅਮਨ ਨੇ ‘ਤੀਜਾ’ ਇਨਾਮ ਜਿੱਤਿਆ।"],
  ["ਕਟੋਰੇ ਵਿੱਚ ‘ਥੋੜ੍ਹੀ’ ਦਾਲ ਬਚੀ ਹੈ।","ਸਬਜ਼ੀ ਵਿੱਚ ‘ਬਹੁਤਾ’ ਲੂਣ ਪੈ ਗਿਆ।"],
];
const initialSize=cases.length;
furtherCases.forEach((lines,k)=>lines.forEach((text,pos)=>{
  const [label,reason]=classes[k]!;
  const word=text.split("‘")[1]!.split("’")[0]!;
  cases.push({text,word,label,k,j:pos+5,id:"CP018-USE-"+k+"-"+(pos+5),
    note:`‘${word}’ ਇੱਥੇ ${reason} ਹੈ, ਇਸ ਲਈ ਇਹ ${label} ਹੈ।`});
}));
export const caseCount=cases.length;
const identify=cases.map(a=>prompt(`${a.text} ਇਸ ਵਾਕ ਵਿੱਚ ‘${a.word}’ ਕਿਹੜੀ ਕਿਸਮ ਦਾ ਸ਼ਬਦ ਹੈ?`,
  classes.map(c=>c[0]),a.k,a.note,a.id));
const reverse=cases.map(a=>{
  const set=[a,...[1,2,3].map(n=>cases[((a.k+n)%8)*5+(a.j+n)%5]!)];
  const list=set.map(x=>x.text).sort().map((s,j)=>(j+1)+". "+s).join("\n");
  return prompt(`${list}\nਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਦਿੱਤਾ ਕਿਹੜਾ ਸ਼ਬਦ ${a.label} ਵਜੋਂ ਵਰਤਿਆ ਗਿਆ ਹੈ?`,
    set.map(x=>x.word),0,a.note+" ਬਾਕੀ ਸ਼ਬਦਾਂ ਦੇ ਭੇਦ ਇਸ ਤਰ੍ਹਾਂ ਹਨ।\n"+set.slice(1).map(x=>"‘"+x.word+"’ — "+x.label).join("। ")+"।",...set.map(x=>x.id));
});
const pair=(x:string,y:string,u:string,v:string)=>[x+" / "+y,u+" / "+y,x+" / "+v,u+" / "+v];
const classify=cases.map((a,i)=>{
  const b=cases[i<initialSize ? (i+13)%initialSize : ((a.k+3)%8)*5+a.j%5]!;
  return prompt(`1. ${a.text}\n2. ${b.text}\nਪੁੱਠੇ ਕਾਮਿਆਂ ਵਿੱਚ ਦਿੱਤੇ ਸ਼ਬਦਾਂ ਦੀਆਂ ਕਿਸਮਾਂ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
    [a.label+" / "+b.label,b.label+" / "+a.label,a.label+" / "+classes[(b.k+1)%8]![0],classes[(a.k+1)%8]![0]+" / "+b.label],0,a.note+" "+b.note,a.id,b.id);
});
// Keep the original order, then add distinct contrasts distributed across sources.
function contrasts<T>(rows:readonly T[], stride:number, accept:(a:T,b:T)=>boolean){
  const pairs=rows.map((a,i)=>[a,rows[(i+stride)%rows.length]!] as const);
  for(let d=1;d<rows.length/2 && pairs.length<52;d++){
    if(d===stride || d===rows.length-stride) continue;
    for(let i=0;i<rows.length && pairs.length<52;i++){
      const a=rows[i]!,b=rows[(i+d)%rows.length]!;
      if(accept(a,b))pairs.push([a,b]);
    }
  }
  return pairs;
}
const cue=(line:string)=>line.split(/\s+/u).slice(0,4).join(" ");
const byAuthor=contrasts(LINES,13,(a,b)=>a.author!==b.author).map(([a,b],i)=>{
  const x=AUTHORS[a.author],y=AUTHORS[b.author];
  const other=Object.values(AUTHORS).filter(n=>n!==x&&n!==y);
  return prompt(`1. “${a.textPa}”\n2. “${b.textPa}”\nਦੋਵਾਂ ਤੁਕਾਂ ਦੇ ਰਚਨਹਾਰ ਕ੍ਰਮਵਾਰ ਕੌਣ ਹਨ?`,
    [x+" / "+y,y+" / "+x,other[i%other.length]+" / "+y,x+" / "+other[(i+1)%other.length]],0,
    `‘${cue(a.textPa)}…’ ਵਾਲੀ ਤੁਕ ${x} ਦੀ ਹੈ${a.bani?" (‘"+a.bani+"’)":""}। ‘${cue(b.textPa)}…’ ਵਾਲੀ ਤੁਕ ${y} ਦੀ ਹੈ${b.bani?" (‘"+b.bani+"’)":""}।`,a.id,b.id);
});
const named=LINES.filter(a=>a.bani);
const byBani=contrasts(named,6,(a,b)=>a.bani!==b.bani).map(([a,b],i)=>{
  return prompt(`1. “${a.textPa}”\n2. “${b.textPa}”\nਇਹ ਤੁਕਾਂ ਕ੍ਰਮਵਾਰ ਕਿਹੜੀਆਂ ਬਾਣੀਆਂ ਵਿੱਚੋਂ ਹਨ?`,
    [a.bani+" / "+b.bani,b.bani+" / "+a.bani,a.bani+" / "+named.find(x=>x.bani!==a.bani&&x.bani!==b.bani)!.bani,named.find(x=>x.bani!==a.bani&&x.bani!==b.bani)!.bani+" / "+b.bani],0,
    `‘${cue(a.textPa)}…’ ਵਾਲੀ ਤੁਕ ‘${a.bani}’ (${AUTHORS[a.author]}) ਵਿੱਚੋਂ ਹੈ। ‘${cue(b.textPa)}…’ ਵਾਲੀ ਤੁਕ ‘${b.bani}’ (${AUTHORS[b.author]}) ਵਿੱਚੋਂ ਹੈ।`,a.id,b.id);
});
function countNote(fact:typeof BANI_COUNTS[number]){
  if(fact.id==="CP018-BC-11")return "ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ ਦੇ 57 ਸਲੋਕ ਹਨ। 59 ਉਨ੍ਹਾਂ ਦੇ ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਹੈ।";
  if(fact.id==="CP018-BC-12")return "ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ ਦੇ 59 ਸ਼ਬਦ ਹਨ। 57 ਉਨ੍ਹਾਂ ਦੇ ਸਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਹੈ।";
  return fact.notePa;
}
const counts=contrasts(BANI_COUNTS,3,(a,b)=>a.answer!==b.answer).map(([a,b],i)=>{
  return prompt(`1. ${a.askPa}\n2. ${b.askPa}\nਦੋਵਾਂ ਦੇ ਸਹੀ ਉੱਤਰ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`,
    pair(a.answer,b.answer,a.wrong[0],b.wrong[1]),0,countNote(a)+" "+countNote(b),a.id,b.id);
});
const endingsRows=ENDINGS.flatMap(e=>e.pairs.map(([m,f])=>({
  m,f,rule:e.askPa,id:`CP018-END-${e.id}-${m}`,
})));
const rules=endingsRows.map(a=>prompt(`‘${a.m}’ ਤੋਂ ‘${a.f}’ ਕਿਵੇਂ ਬਣਿਆ ਹੈ?`,
  ENDINGS.map(e=>e.askPa),ENDINGS.findIndex(e=>e.askPa===a.rule),
  `${a.rule} ‘${a.m}’ ਤੋਂ ‘${a.f}’ ਬਣਦਾ ਹੈ।`,a.id));
const combine=contrasts(endingsRows,7,(a,b)=>a.rule!==b.rule).map(([a,b],i)=>{
  return prompt(`‘${a.m}’ ਅਤੇ ‘${b.m}’ ਦੇ ਇਸਤਰੀ ਲਿੰਗ ਰੂਪ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਹਨ?`,
    pair(a.f,b.f,endingsRows[(endingsRows.indexOf(a)+1)%endingsRows.length]!.f,endingsRows[(endingsRows.indexOf(b)+1)%endingsRows.length]!.f),0,
    `‘${a.m}’ ਤੋਂ ‘${a.f}’ ਅਤੇ ‘${b.m}’ ਤੋਂ ‘${b.f}’ ਬਣਦਾ ਹੈ।`,a.id,b.id);
});
export const practice=[
  ["F15","ADJECTIVE_AGREEMENT","Easy",adjectiveRows],
  ["F16","POSSESSIVE_AGREEMENT","Easy",possessives],
  ["F17","PERFECTIVE_AGREEMENT","Medium",verbs],
  ["F18","NUMBER_RECAST","Hard",changes],
  ["F19","TWO_GAPS","Hard",paired],
  ["F20","CLASS_IN_CONTEXT","Medium",identify],
  ["F21","CLASS_EXAMPLE","Medium",reverse],
  ["F22","TWO_CLASSES","Hard",classify],
  ["F23","TWO_AUTHORS","Hard",byAuthor],
  ["F24","TWO_BANIS","Hard",byBani],
  ["F25","PAIRED_COUNTS","Hard",counts],
  ["F26","FEMININE_RULE","Medium",rules],
  ["F27","TWO_FEMININES","Medium",combine],
] as const;

