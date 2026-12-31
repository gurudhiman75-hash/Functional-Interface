import { usage } from "./usage";
import { distinctions } from "./distinctions";
import { assembleQuestion, ordinal, requireDifficulty } from "../../../../core/assemble-question";
import { createRng } from "../../../../core/deterministic-rng";
import type { PunjabiDifficulty } from "../../../../core/types";
import { words, readings, contrasts } from "./words";

const id=(n:number)=>"PUN-001-CP019-CONFUSABLES-A"+String(n+1).padStart(3,"0");
// Retire A008 instead of reusing its identity for the revised interjection.
const wordId=(i:number)=>id(i===7?92:i<20?i:i+readings.length+(i>=80?1:0));
const readingId=(i:number)=>id(20+i);
const word=(i:number)=>words[i]![0];
const meaning=(i:number)=>words[i]![1];
const sentence=(i:number,column:2|3|4,choice=i)=>words[i]![column].replace("___",word(choice));
const note=(i:number)=>`‘${word(i)}’ ਦਾ ਅਰਥ ਹੈ ‘${meaning(i)}’।`;
const contrast=(i:number)=>contrasts[Math.floor(i/2)]!;
const pair=(a:string,b:string,x:string,y:string)=>[a+" / "+b,a+" / "+y,x+" / "+b,x+" / "+y];
const lines=(items:string[],task:string)=>items.map((s,i)=>`${i+1}. ${s}`).join("\n")+"\n"+task;
const item=(stem:string,choices:string[],explanation:string,...authorityIds:string[])=>({
  stem,correctAnswer:choices[0]!,distractors:choices.slice(1),explanation,authorityIds,
});
// Offer two complete contrast pairs so the only similar-looking pair never gives away the key.
const choices=(i:number)=>[i,i^1,(i+2)%words.length,((i+2)%words.length)^1];
const recognition=words.map(([,cue],i)=>item(
  `‘${cue}’ ਲਈ ਢੁਕਵਾਂ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?`,choices(i).map(word),
  `${sentence(i,2)} ${note(i^1)}`,wordId(i),wordId(i^1)));
const gaps=words.map((row,i)=>item(
  `“${row[2]}”\n`+["ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।","ਅਰਥ ਅਨੁਸਾਰ ਵਾਕ ਪੂਰਾ ਕਰੋ।","ਖ਼ਾਲੀ ਥਾਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਆਵੇਗਾ?"][i%3],
  choices(i).map(word),sentence(i,2)+"\n"+contrast(i),wordId(i),wordId(i^1)));
const definitions=words.map(([,cue],i)=>{
  const j=(i+7)%words.length;
  return item(lines([cue,meaning(j)],"ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।"),
    pair(word(i),word(j),word(i^1),word(j^1)),
    `1. ${sentence(i,2)}\n2. ${sentence(j,2)}`,wordId(i),wordId(j));
});
const twoReadings=readings.map(([w,s,t,a,b],i)=>item(
  lines([s,t],`ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ‘${w}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),
  pair(a,b,b,a),`ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${w}’ ਦਾ ਭਾਵ ‘${a}’ ਹੈ। ਦੂਜੇ ਵਾਕ ਵਿੱਚ ਇਸ ਦਾ ਭਾਵ ‘${b}’ ਹੈ।`,readingId(i)));
const groups=Array.from({length:words.length/2},(_,i)=>2*i);
const pairedGaps=groups.map((start,k)=>{
  const i=start+(k%2),j=i^1;
  return item(lines([words[i]![3],words[j]![3]],"ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਢੁਕਵੇਂ ਸ਼ਬਦ ਚੁਣੋ।"),
    pair(word(i),word(j),word(j),word(i)),"1. "+sentence(i,3)+"\n2. "+sentence(j,3)+"\n"+contrast(i),wordId(i),wordId(j));
});
const senses=words.map(([w],i)=>item(
  `“${sentence(i,4)}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${w}’ ਦਾ ਕੀ ਅਰਥ ਹੈ?`,
  choices(i).map(meaning),note(i)+" "+sentence(i,3),wordId(i)));
const verdicts=["ਦੋਵੇਂ ਵਾਕ","ਕੇਵਲ ਪਹਿਲਾ ਵਾਕ","ਕੇਵਲ ਦੂਜਾ ਵਾਕ","ਕੋਈ ਵੀ ਵਾਕ ਨਹੀਂ"];
const verdictOrder=createRng("CP019-verdict").shuffle(groups.map((_,i)=>i%4));
const verdict=groups.map((i,k)=>{
  const j=i+1,v=verdictOrder[k]!;
  const a=v<2?i:j,b=v%2===0?j:i;
  const reason=(n:number,m:number)=>n===m?`‘${word(n)}’ ਦੀ ਵਰਤੋਂ ਸਹੀ ਹੈ।`:`‘${word(m)}’ ਦੀ ਥਾਂ ‘${word(n)}’ ਚਾਹੀਦਾ ਹੈ।`;
  return item(lines([sentence(i,2,a),sentence(j,4,b)],
    `ਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ‘${word(i)}’ ਜਾਂ ‘${word(j)}’ ਦੀ ਵਰਤੋਂ ਸਹੀ ਹੈ?`),
    [verdicts[v]!,...verdicts.filter((_,n)=>n!==v)],
    `1. ${reason(i,a)} ${note(i)}\n2. ${reason(j,b)} ${note(j)}`,wordId(i),wordId(j));
});
const mismatch=groups.map((i,k)=>{
  const indices=[i+k%2,(i+6)%words.length,(i+19)%words.length,(i+35)%words.length];
  const options=indices.map((n,p)=>word(n)+" — "+meaning(p===0?n^1:n));
  return item(lines(createRng("list"+i).shuffle(options),"ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ਅਰਥ ਗ਼ਲਤ ਦਿੱਤਾ ਗਿਆ ਹੈ?"),
    options,contrast(indices[0]!),...indices.map(wordId));
});
const triples=groups.map((n,k)=>{
  const indices=[n+k%2,(n+13)%words.length,(n+32)%words.length];
  // Each spelling occurs twice at each position.
  const alternatives=[0,3,5,6].map(mask=>indices.map((i,j)=>word(i^((mask>>j)&1))).join(" / "));
  return item(lines(indices.map(i=>words[i]![4]),"ਤਿੰਨਾਂ ਵਾਕਾਂ ਦੀਆਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਸਹੀ ਕ੍ਰਮ ਚੁਣੋ।"),
    alternatives,indices.map((i,j)=>(j+1)+". "+note(i)).join("\n"),...indices.map(wordId));
});
// Use the paired vocabulary in new situations, with each alternate checked against its own context.
const extraContexts=[
  ["ਉਸ ਨੇ ਵਿਦੇਸ਼ ਵਿੱਚ ਪੂਰਾ ਇੱਕ ___ ਬਿਤਾਇਆ।","ਨਾਨੀ ਨੇ ਠੰਢ ਲੱਗਣ ਉੱਤੇ ___ ਲਪੇਟ ਲਈ।"],
  ["ਸਕੂਲ ਦੇ ਸਮਾਗਮ ਵਿੱਚ ਪੁਰਾਣੇ ਸਾਥੀਆਂ ਦਾ ___ ਹੋਇਆ।","ਬੁਰਸ਼ ਨਾਲ ਜੁੱਤੀ ਉੱਤੇ ਲੱਗੀ ___ ਹਟਾਓ।"],
  ["ਉਸ ਨੇ ਅਰਜ਼ੀ ਲਿਖਣ ਲਈ ___ ਪੰਨਾ ਕੱਢਿਆ।","ਬਿਨਾਂ ਖੰਡ ਤੋਂ ਕੌਫ਼ੀ ਦਾ ਸੁਆਦ ਮੈਨੂੰ ___ ਲੱਗਿਆ।"],
  ["ਗੱਡੀ ਨੂੰ ਧੱਕਾ ਲਾਉਣ ਲਈ ਸਾਰਿਆਂ ਨੇ ਰਲ ਕੇ ___ ਲਾਇਆ।","ਬੱਚੇ ਦੀ ਚਿੱਤਰਕਾਰੀ ਵੇਖ ਕੇ ਮਾਂ ਨੇ ਕਿਹਾ, ‘___ ਓਏ!’"],
] as const;
extraContexts.forEach(([x,y],k)=>{
  const a=2*k,b=a+1;
  const complete=(s:string,i:number)=>s.replace("___",word(i));
  pairedGaps.push(item(lines([y,x],"ਪਹਿਲੇ ਅਤੇ ਦੂਜੇ ਵਾਕ ਲਈ ਢੁਕਵੇਂ ਸ਼ਬਦ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।"),
    pair(word(b),word(a),word(a),word(b)),complete(y,b)+" "+complete(x,a)+" "+contrast(a),wordId(a),wordId(b)));
  const v=[2,0,3,1][k]!;
  verdict.push(item(lines([complete(x,v<2?a:b),complete(y,v%2===0?b:a)],"ਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ਸ਼ਬਦ ਦੀ ਚੋਣ ਪ੍ਰਸੰਗ ਅਨੁਸਾਰ ਸਹੀ ਹੈ?"),
    [verdicts[v]!,...verdicts.filter((_,i)=>i!==v)],"ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ "+note(a)+" ਦੂਜੇ ਵਿੱਚ "+note(b),wordId(a),wordId(b)));
  const ids=[a+1-k%2,a+10,a+17,a+24];
  const opts=ids.map((i,j)=>word(i)+" — "+meaning(j?i:i^1));
  mismatch.push(item(lines(createRng("extra-mismatch"+k).shuffle(opts),"ਕਿਹੜਾ ਸ਼ਬਦ ਆਪਣੇ ਸਹੀ ਅਰਥ ਨਾਲ ਨਹੀਂ ਮਿਲਦਾ?"),
    opts,note(ids[0]!)+" "+note(ids[0]!^1),...ids.map(wordId)));
  const third=(a+2)%8;
  const seq=[a,third,b];
  triples.push(item(lines([x,extraContexts[third/2]![0],y],"ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਸ਼ਬਦਾਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਚੁਣੋ।"),
    [0,3,5,6].map(mask=>seq.map((i,j)=>word(i^((mask>>j)&1))).join(" / ")),
    seq.map((i,j)=>(j+1)+". "+note(i)).join("\n"),...seq.map(wordId)));
});
const meanings=readings.flatMap(([w,s,t,a,b],i)=>[s,t].map((text,j)=>{
  const other=readings[(i+3)%readings.length]!;
  return item(`“${text}”\nਇੱਥੇ ‘${w}’ ਕਿਸ ਅਰਥ ਵਿੱਚ ਆਇਆ ਹੈ?`,
    [j?b:a,j?a:b,other[3],other[4]],`ਇੱਥੇ ‘${w}’ ਦਾ ਭਾਵ ‘${j?b:a}’ ਹੈ। ਦੂਜੀ ਮਿਸਾਲ ਵੇਖੋ।\n“${j?s:t}” ਇੱਥੇ ਇਸ ਦਾ ਭਾਵ ‘${j?a:b}’ ਹੈ।`,readingId(i));
}));
const comparisons=readings.flatMap((a,i)=>[1,4].map((step,k)=>{
  const j=(i+step)%readings.length,b=readings[j]!,x=(i+k)%2,y=(Math.floor(i/2)+k)%2;
  return item(lines([a[x+1]!,b[y+1]!],`‘${a[0]}’ ਤੇ ‘${b[0]}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),
    pair(a[3+x]!,b[3+y]!,a[4-x]!,b[4-y]!),
    `ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ‘${a[0]}’ ਦਾ ਭਾਵ ‘${a[3+x]}’ ਹੈ। ਦੂਜੇ ਵਾਕ ਵਿੱਚ ‘${b[0]}’ ਦਾ ਭਾਵ ‘${b[3+y]}’ ਹੈ।`,
    readingId(i),readingId(j));
}));


// New illustrations of the twelve recorded sense contrasts, in authority order.
const illustrations = [["ਮੈਂ ਕਈ ਚਿੱਠੀਆਂ ਭੇਜੀਆਂ ਪਰ ਇੱਕ ਦਾ ਵੀ ਉੱਤਰ ਨਹੀਂ ਆਇਆ।", "ਸਾਡੇ ਪਿੰਡ ਦੇ ਉੱਤਰ ਵੱਲ ਇੱਕ ਝੀਲ ਹੈ।", "ਚਿੱਠੀ ਦੇ ਜਵਾਬ ਦੀ ਉਡੀਕ ਸੀ", "ਝੀਲ ਕਿਹੜੇ ਪਾਸੇ ਹੈ, ਇਹ ਦੱਸਿਆ ਹੈ"],
  ["ਮਾਂ ਨੇ ਧਾਗੇ ਨੂੰ ਵੱਟ ਦਿੱਤਾ।", "ਬੱਚੇ ਖੇਤ ਦੀ ਵੱਟ ਉੱਤੇ ਤੁਰ ਰਹੇ ਸਨ।", "ਧਾਗੇ ਨੂੰ ਮਰੋੜਿਆ ਗਿਆ", "ਬੱਚੇ ਖੇਤ ਦੇ ਕੰਢੇ ਉੱਤੇ ਤੁਰ ਰਹੇ ਸਨ"],
  ["ਉਸ ਦੀ ਬਹਾਦਰੀ ਦੀ ਚਰਚਾ ਸਾਰੇ ਜੱਗ ਵਿੱਚ ਹੋਈ।", "ਮੇਜ਼ ਉੱਤੇ ਪਾਣੀ ਦਾ ਜੱਗ ਰੱਖ ਦਿਓ।", "ਚਰਚਾ ਦੂਰ ਤੱਕ ਫੈਲ ਗਈ", "ਪਾਣੀ ਰੱਖਣ ਲਈ ਭਾਂਡਾ ਚਾਹੀਦਾ ਹੈ"],
  ["ਵਿਆਹ ਵਾਲੇ ਦਿਨ ਵਰ ਨੀਲੀ ਪੱਗ ਬੰਨ੍ਹ ਕੇ ਆਇਆ।", "ਕਹਾਣੀ ਵਿੱਚ ਪਰੀ ਨੇ ਬੱਚੇ ਨੂੰ ਤਿੰਨ ਵਰ ਦਿੱਤੇ।", "ਗੱਲ ਵਿਆਹ ਕਰਵਾਉਣ ਆਏ ਨੌਜਵਾਨ ਦੀ ਹੈ", "ਪਰੀ ਨੇ ਇੱਛਾਵਾਂ ਪੂਰੀਆਂ ਕਰਨ ਦੀ ਦਾਤ ਦਿੱਤੀ"],
  ["ਪ੍ਰਧਾਨ ਨੇ ਮੀਟਿੰਗ ਦੇ ਅੰਤ ਵਿੱਚ ਪੂਰੀ ਚਰਚਾ ਦਾ ਸਾਰ ਦੱਸਿਆ।", "ਹੜ੍ਹ ਮਗਰੋਂ ਕੋਈ ਵੀ ਪਿੰਡ ਵਾਲਿਆਂ ਦੀ ਸਾਰ ਲੈਣ ਨਾ ਆਇਆ।", "ਪ੍ਰਧਾਨ ਨੇ ਚਰਚਾ ਦੀਆਂ ਮੁੱਖ ਗੱਲਾਂ ਦੁਹਰਾਈਆਂ", "ਹੜ੍ਹ ਪੀੜਤਾਂ ਦਾ ਹਾਲ ਪੁੱਛਣ ਦੀ ਗੱਲ ਹੈ"],
  ["ਪੁਲ ਉੱਤੇ ਜਾਮ ਲੱਗਣ ਕਾਰਨ ਬੱਸ ਦੇਰ ਨਾਲ ਪਹੁੰਚੀ।", "ਉਸ ਨੇ ਚਾਂਦੀ ਦਾ ਜਾਮ ਸ਼ਰਬਤ ਨਾਲ ਭਰਿਆ।", "ਸੜਕ ਉੱਤੇ ਵਾਹਨ ਰੁਕ ਗਏ ਸਨ", "ਸ਼ਰਬਤ ਇੱਕ ਭਾਂਡੇ ਵਿੱਚ ਪਾਇਆ ਗਿਆ"],
  ["ਅੱਜ ਅਸੀਂ ਭਾਗ ਕਰਨਾ ਸਿੱਖਿਆ।", "ਇਸ ਪੁਸਤਕ ਦੇ ਚਾਰ ਭਾਗ ਹਨ।", "ਗਣਿਤ ਦੀ ਇੱਕ ਕਿਰਿਆ ਸਿੱਖੀ ਗਈ", "ਪੁਸਤਕ ਨੂੰ ਚਾਰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਿਆ ਹੈ"],
  ["ਵੇਲਣੇ ਵਿੱਚੋਂ ਗੰਨੇ ਦਾ ਰਸ ਨਿਕਲਿਆ।", "ਮੈਨੂੰ ਲੋਕ ਗੀਤ ਸੁਣਨ ਵਿੱਚ ਬੜਾ ਰਸ ਆਉਂਦਾ ਹੈ।", "ਗੰਨਾ ਪੀੜ ਕੇ ਤਰਲ ਕੱਢਿਆ ਗਿਆ", "ਗੀਤ ਸੁਣ ਕੇ ਮਨ ਖ਼ੁਸ਼ ਹੁੰਦਾ ਹੈ"],
  ["ਮੋਚੀ ਦਾ ਤਿੱਖਾ ਸੂਆ ਮੇਰੀ ਉਂਗਲ ਵਿੱਚ ਚੁੱਭ ਗਿਆ।", "ਸੂਆ ਸੁੱਕ ਗਿਆ ਤਾਂ ਕਿਸਾਨਾਂ ਨੂੰ ਸਿੰਜਾਈ ਲਈ ਟਿਊਬਵੈੱਲ ਚਲਾਉਣੇ ਪਏ।", "ਉਂਗਲ ਵਿੱਚ ਸੰਦ ਦੀ ਨੋਕ ਚੁੱਭੀ", "ਸਿੰਜਾਈ ਲਈ ਪਾਣੀ ਦੇ ਵਸੀਲੇ ਦੀ ਗੱਲ ਹੈ"],
  ["ਜੱਜ ਨੇ ਦੋਵਾਂ ਧਿਰਾਂ ਦਾ ਪੱਖ ਸੁਣਿਆ।", "ਮੱਸਿਆ ਤੋਂ ਬਾਅਦ ਚਾਨਣਾ ਪੱਖ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।", "ਅਦਾਲਤ ਵਿੱਚ ਦੋਵਾਂ ਧਿਰਾਂ ਦੀਆਂ ਦਲੀਲਾਂ ਸੁਣੀਆਂ ਗਈਆਂ", "ਮੱਸਿਆ ਤੋਂ ਪੁੰਨਿਆ ਤੱਕ ਦੇ ਸਮੇਂ ਦੀ ਗੱਲ ਹੈ"],
  ["ਘਰ ਵਿੱਚ ਅਸੀਂ ਆਪਣੀ ਮਾਂ ਬੋਲੀ ਬੋਲਦੇ ਹਾਂ।", "ਬੋਲੀ ਘੱਟ ਹੋਣ ਕਰਕੇ ਮਾਲਕ ਨੇ ਜ਼ਮੀਨ ਵੇਚਣ ਤੋਂ ਨਾਂਹ ਕਰ ਦਿੱਤੀ।", "ਘਰ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰਨ ਦਾ ਜ਼ਿਕਰ ਹੈ", "ਜ਼ਮੀਨ ਲਈ ਪੇਸ਼ ਕੀਤੀ ਰਕਮ ਮਾਲਕ ਨੂੰ ਘੱਟ ਲੱਗੀ"],
  ["ਰੁਮਾਲ ਉੱਤੇ ਲਾਲ ਫੁੱਲ ਕੱਢੇ ਹੋਏ ਸਨ।", "ਬੁੱਢੀ ਮਾਂ ਵਿਦੇਸ਼ ਗਏ ਆਪਣੇ ਲਾਲ ਦੀ ਉਡੀਕ ਕਰਦੀ ਰਹੀ।", "ਫੁੱਲਾਂ ਦਾ ਰੰਗ ਦੱਸਿਆ ਗਿਆ", "ਮਾਂ ਆਪਣੇ ਪੁੱਤਰ ਦੇ ਪਰਤਣ ਦੀ ਉਡੀਕ ਕਰ ਰਹੀ ਸੀ"]] as const;
illustrations.forEach(([left,right,x,y],i)=>{
  const [w,,,a,b]=readings[i]!;
  const reverse=i%2===0;
  twoReadings.push(item(lines(reverse?[right,left]:[left,right],`ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ‘${w}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),
    reverse?pair(b,a,a,b):pair(a,b,b,a),reverse?y+"। "+x+"।":x+"। "+y+"।",readingId(i)));
  // Include both same-sense outcomes, so a changed sense cannot be assumed.
  for(const [s,t,answer,other,why] of [[readings[i]![1],left,a,b,x],[readings[i]![2],right,b,a,y]] as const){
    twoReadings.push(item(lines([s,t],`ਦੋਵਾਂ ਵਾਕਾਂ ਵਿੱਚ ‘${w}’ ਦਾ ਅਰਥ ਕ੍ਰਮਵਾਰ ਦੱਸੋ।`),
      pair(answer,answer,other,other),why+`। ਇੱਥੇ ਵੀ ਪਹਿਲੇ ਵਾਕ ਵਾਂਗ ‘${w}’ ਦਾ ਅਰਥ ‘${answer}’ ਹੈ।`,readingId(i)));
  }
  for(const n of [0,1]){
    const [text,why,answer,alt]=n?[right,y,b,a] as const:[left,x,a,b] as const;
    const other=readings[(i+5)%12]!;
    meanings.push(item(`“${text}”
ਇਸ ਵਾਕ ਵਿੱਚ ‘${w}’ ਦਾ ਕੀ ਅਰਥ ਹੈ?`,
      [answer,alt,other[3],other[4]],why+`। ਇੱਥੇ ‘${w}’ ਦਾ ਭਾਵ ‘${answer}’ ਹੈ।`,readingId(i)));
    const j=(i+(n?5:2))%12;
    const row=illustrations[j]!, target=readings[j]!, m=(i+n)%2;
    comparisons.push(item(lines([text,row[m]!],`‘${w}’ ਅਤੇ ‘${target[0]}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),
      pair(answer,target[3+m]!,alt,target[4-m]!),"1. "+why+"।\n2. "+row[m+2]+"।",readingId(i),readingId(j)));
  }
});

const additionalPairs=[
 [0,"ਯਾਤਰੀ ਨੇ ਉੱਤਰ ਵੱਲ ਪੈਂਦੀ ਸੜਕ ਫੜੀ।","ਮੇਰੇ ਸੁਨੇਹੇ ਦਾ ਉੱਤਰ ਹੁਣੇ ਆਇਆ।","ਸੜਕ ਦੀ ਦਿਸ਼ਾ ਦੱਸੀ ਹੈ","ਸੁਨੇਹੇ ਦਾ ਜਵਾਬ ਮਿਲਿਆ ਹੈ"],
 [2,"ਬੱਚੇ ਨੇ ਖ਼ਾਲੀ ਜੱਗ ਵਿੱਚ ਲੱਸੀ ਪਾਈ।","ਉਸ ਨੇ ਸਾਰੇ ਜੱਗ ਦੀ ਸੈਰ ਕਰਨ ਦਾ ਸੁਪਨਾ ਵੇਖਿਆ।","ਲੱਸੀ ਰੱਖਣ ਵਾਲਾ ਭਾਂਡਾ ਹੈ","ਸੈਰ ਪੂਰੀ ਦੁਨੀਆ ਦੀ ਕਰਨੀ ਹੈ"],
 [5,"ਮੇਜ਼ਬਾਨ ਨੇ ਮਹਿਮਾਨਾਂ ਲਈ ਕੱਚ ਦੇ ਜਾਮ ਮੰਗਵਾਏ।","ਟ੍ਰੈਫਿਕ ਜਾਮ ਕਾਰਨ ਅਸੀਂ ਪੈਦਲ ਤੁਰ ਪਏ।","ਮਹਿਮਾਨਾਂ ਲਈ ਪੀਣ ਵਾਲੇ ਭਾਂਡੇ ਚਾਹੀਦੇ ਹਨ","ਵਾਹਨ ਅੱਗੇ ਨਹੀਂ ਵਧ ਰਹੇ ਸਨ"],
 [7,"ਸਰੋਤਿਆਂ ਨੂੰ ਕਥਾ ਸੁਣ ਕੇ ਬਹੁਤ ਰਸ ਆਇਆ।","ਗੁੜ ਬਣਾਉਣ ਲਈ ਗੰਨੇ ਦਾ ਰਸ ਕੜਾਹੇ ਵਿੱਚ ਉਬਾਲਿਆ ਜਾਂਦਾ ਹੈ।","ਕਥਾ ਸੁਣ ਕੇ ਸਰੋਤੇ ਖ਼ੁਸ਼ ਹੋਏ","ਗੁੜ ਬਣਾਉਣ ਲਈ ਗੰਨੇ ਦਾ ਤਰਲ ਉਬਾਲਿਆ ਗਿਆ"],
] as const;
additionalPairs.forEach(([i,s,t,x,y])=>{
 const [w,,,a,b]=readings[i]!;
 twoReadings.push(item(lines([s,t],`ਦੋਵਾਂ ਮਿਸਾਲਾਂ ਵਿੱਚ ‘${w}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),pair(b,a,a,b),x+"। "+y+"।",readingId(i)));
 const other=readings[(i+3)%12]!;
 meanings.push(item(`“${s}”\nਇੱਥੇ ‘${w}’ ਦਾ ਕੀ ਭਾਵ ਹੈ?`,[b,a,other[3],other[4]],x+`। ਇਸ ਲਈ ‘${w}’ ਤੋਂ ਭਾਵ ‘${b}’ ਹੈ।`,readingId(i)));
 const j=(i+3)%readings.length,r=readings[j]!;
 const [,u,,z]=illustrations[j]!;
 comparisons.push(item(lines([t,u],`‘${w}’ ਅਤੇ ‘${r[0]}’ ਦੇ ਅਰਥ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`),pair(a,r[4],b,r[3]),y+"। "+z+"।",readingId(i),readingId(j)));
});

export const passages: readonly (readonly [string,string,string])[]=[
  ["ਡਾਕੀਏ ਨੇ ਘਰ ਦਾ ___ ਲੱਭਣ ਲਈ ਗੁਆਂਢੀਆਂ ਤੋਂ ਪੁੱਛਿਆ। ਆਖ਼ਰ ਉਸ ਨੇ ਦਾਦੀ ਨੂੰ ਪੁੱਤਰ ਦੀ ___ ਦੇ ਦਿੱਤੀ।","ਪਤਾ","ਚਿੱਠੀ"],
  ["ਦਾਦੀ ਨੇ ਮੇਰੇ ਜਨਮ ਦਿਨ ਲਈ ਆਪਣੇ ਹੱਥੀਂ ਊਨੀ ___ ਬੁਣੀ। ਇਸ ਨੂੰ ਬੁਣਨ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ___ ਹਫ਼ਤੇ ਲੱਗੇ।","ਸ਼ਾਲ","ਸੱਤ"],
  ["ਸਕੂਲ ਦੇ ਬੱਚੇ ਪੁਰਾਣਾ ___ ਵੇਖਣ ਗਏ। ਗਾਈਡ ਨੇ ਦੱਸਿਆ ਕਿ ਇੱਥੇ ਕਦੇ ਇੱਕ ਰਾਣੀ ਦਾ ___ ਸੀ।","ਕਿਲ੍ਹਾ","ਰਾਜ"],
  ["ਤੇਜ਼ ਹਵਾ ਨਾਲ ਖੇਤ ਦੀ ___ ਟੁੱਟ ਗਈ। ਰਾਤ ਨੂੰ ਜੰਗਲੀ ___ ਅੰਦਰ ਆ ਵੜਿਆ ਤੇ ਫ਼ਸਲ ਪੁੱਟ ਗਿਆ।","ਵਾੜ","ਸੂਰ"],
  ["ਪਿੰਡ ਵਿੱਚ ਵਿਸਾਖੀ ਦਾ ___ ਲੱਗਾ। ਭੰਗੜੇ ਦੀ ਟੋਲੀ ਨੂੰ ਵੇਖਦਿਆਂ ਹੀ ਢੋਲੀ ਨੇ ___ ਵਜਾਉਣਾ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ।","ਮੇਲਾ","ਢੋਲ"],
  ["ਮਾਲੀ ਨੇ ਸਕੂਲ ਦੇ ___ ਵਿੱਚ ਅੰਗੂਰਾਂ ਦੀ ___ ਲਾਈ। ਉਸ ਨੇ ਲੱਕੜ ਦੀਆਂ ਸੋਟੀਆਂ ਨਾਲ ਬੂਟੇ ਨੂੰ ਸਹਾਰਾ ਦਿੱਤਾ।","ਬਾਗ਼","ਵੇਲ"],
  ["ਸੰਗੀਤ ਦੇ ਅਧਿਆਪਕ ਨੇ ਕਿਹਾ, ‘ਪਹਿਲਾਂ ਤਾਨਪੁਰੇ ਦੀ ਆਵਾਜ਼ ਧਿਆਨ ਨਾਲ ___। ਫਿਰ ਉਸ ਨਾਲ ਆਪਣਾ ___ ਮਿਲਾ।’","ਸੁਣ","ਸੁਰ"],
  ["ਗੱਡੀ ਜਦੋਂ ਸੜਕ ਦੇ ਤਿੱਖੇ ___ ਉੱਤੇ ਪਹੁੰਚੀ ਤਾਂ ਡਰਾਈਵਰ ਨੇ ਬਰੇਕ ਲਾਈ। ਸਾਹਮਣੇ ਇੱਕ ___ ਪੈਲ ਪਾ ਰਿਹਾ ਸੀ।","ਮੋੜ","ਮੋਰ"],
  ["ਸੁਨਿਆਰੇ ਨੇ ਮੁੰਦਰੀ ਬਣਾਉਣ ਲਈ ___ ਪਿਘਲਾਇਆ। ਮੁੰਦਰੀ ਬਣਨ ਮਗਰੋਂ ਉਸ ਨੇ ਵਿਚਕਾਰ ਇੱਕ ਚਿੱਟਾ ___ ਜੜ ਦਿੱਤਾ।","ਸੋਨਾ","ਮੋਤੀ"],
  ["ਮਾਂ ਨੇ ਖਿਚੜੀ ਬਣਾਉਣ ਲਈ ਮੂੰਗੀ ਦੀ ___ ਧੋਤੀ। ਫਿਰ ਉਸ ਨੇ ਡੱਬੇ ਵਿੱਚੋਂ ___ ਕੱਢ ਕੇ ਭਿਉਂ ਦਿੱਤੇ।","ਦਾਲ","ਚੌਲ"],
  ["ਖੂਹ ਵਿੱਚੋਂ ਪਾਣੀ ਕੱਢਣ ਲਈ ਬੱਚੇ ਨੇ ਰੱਸੀ ਨਾਲ ___ ਬੰਨ੍ਹਿਆ। ਪਾਣੀ ਕੱਢ ਕੇ ਉਸ ਨੇ ਮਿੱਟੀ ਦਾ ___ ਭਰ ਲਿਆ।","ਡੋਲ","ਘੜਾ"],
  ["ਘਰ ਦੇ ___ ਉੱਤੇ ਖੜ੍ਹੀ ਮਾਂ ਨੇ ਇੱਕ ਆਦਮੀ ਨੂੰ ਦੂਰੋਂ ਤੁਰਿਆ ਆਉਂਦਾ ਵੇਖਿਆ। ਉਸ ਦੀ ___ ਤੋਂ ਮਾਂ ਨੇ ਪਛਾਣ ਲਿਆ ਕਿ ਇਹ ਸਾਡਾ ਪੁਰਾਣਾ ਗੁਆਂਢੀ ਹੈ।","ਦਰ","ਚਾਲ"],
  ["ਅਧਿਆਪਕ ਨੇ ਬੱਚਿਆਂ ਨੂੰ ਇੱਕ ___ ਕਾਗਜ਼ ਦਿੱਤਾ। ਉਸ ਉੱਤੇ ਉਨ੍ਹਾਂ ਨੇ ਕਾਂ ਦਾ ਚਿੱਤਰ ਬਣਾ ਕੇ ___ ਰੰਗ ਭਰਿਆ।","ਕੋਰਾ","ਕਾਲਾ"],
  ["ਗੇਂਦ ਚਿੱਕੜ ਵਿੱਚ ਡਿੱਗੀ ਤਾਂ ਉਸ ਨੂੰ ਚੁੱਕਦਿਆਂ ਮੇਰਾ ਕੁੜਤਾ ___ ਹੋ ਗਿਆ। ਸਾਬਣ ਨਾਲ ਧੋਣ ਉੱਤੇ ਸਾਰੀ ___ ਲਹਿ ਗਈ।","ਮੈਲਾ","ਮੈਲ"],
  ["ਖਿਡਾਰੀ ਨੇ ਸਾਰਾ ___ ਲਾ ਦਿੱਤਾ ਪਰ ਮੁਕਾਬਲਾ ਜਿੱਤ ਨਾ ਸਕਿਆ। ਉਸ ਨੇ ਆਪਣੀ ___ ਮੰਨੀ ਤੇ ਜੇਤੂ ਨੂੰ ਵਧਾਈ ਦਿੱਤੀ।","ਬਲ","ਹਾਰ"],
  ["ਬੱਚੇ ਨੇ ਗੁਲਾਬ ਦਾ ਇੱਕ ___ ਤੋੜਿਆ। ਉਸ ਨੇ ਹਰੀ ਟਾਹਣੀ ਤੋਂ ਇੱਕ ___ ਵੀ ਲਾਹ ਕੇ ਕਾਪੀ ਵਿੱਚ ਰੱਖ ਲਿਆ।","ਫੁੱਲ","ਪੱਤਾ"],
  ["ਦੁਕਾਨਦਾਰ ਨੇ ਆਟੇ ਦੀ ਬੋਰੀ ਦਾ ___ ਤੋਲਿਆ। ਫਿਰ ਉਸ ਨੇ ਵਹੀ ਵਿੱਚ ਸਾਰੀਆਂ ਰਕਮਾਂ ਦਾ ___ ਲਿਖਿਆ।","ਭਾਰ","ਜੋੜ"],
  ["ਪੁਲਿਸ ਨੇ ਪੁੱਛਿਆ ਕਿ ਤਾਲਾ ਕਿਸ ਨੇ ਤੋੜਿਆ। ਫੁਟੇਜ ਵੇਖ ਕੇ ਚੋਰੀ ਦਾ ___ ਖੁੱਲ੍ਹ ਗਿਆ ਤੇ ___ ਫੜਿਆ ਗਿਆ।","ਰਾਜ਼","ਚੋਰ"],
  ["ਯੋਧੇ ਨੇ ਖੱਬੇ ਹੱਥ ਵਿੱਚ ___ ਫੜੀ। ਫਿਰ ਉਹ ਤਬੇਲੇ ਵਿੱਚੋਂ ਆਪਣਾ ___ ਕੱਢ ਕੇ ਸਵਾਰ ਹੋ ਗਿਆ।","ਢਾਲ","ਘੋੜਾ"],
  ["ਬਰਫ਼ ਵਿੱਚ ਖੇਡਦਿਆਂ ਬੱਚੇ ਦੇ ਹੱਥ ___ ਹੋ ਗਏ। ਮਾਂ ਨੇ ਉਸ ਦੇ ___ ਵਿੱਚ ਗਰਮ ਮਫ਼ਲਰ ਪਾ ਦਿੱਤਾ।","ਸੁੰਨ","ਗਲ"],
];
const editing=passages.map(([text,a,b],k)=>{
  const i=words.findIndex(w=>w[0]===a),j=words.findIndex(w=>w[0]===b);
  return item(`“${text}”\nਪੈਰੇ ਦੀਆਂ ਦੋਵਾਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।`,
    pair(a,b,word(i^1),word(j^1)),note(i)+" "+note(j),wordId(i),wordId(j),"CP019-PASSAGE-"+(k+1));
});

function family(familyId:string,subtype:string,difficulty:PunjabiDifficulty,rows:ReturnType<typeof item>[]){
  const semanticCapacity=rows.length;
  return {familyId,subtype,semanticCapacity,targetDifficulties:[difficulty],
    generate(seed:number,requested:PunjabiDifficulty){
      requireDifficulty(requested,difficulty,"CP019 "+familyId);
      const i=ordinal(seed,semanticCapacity);
      const q=assembleQuestion("CP019","2.3.0",{familyId,subtype,difficulty,seed:i+1,...rows[i]!});
      // The two partial blocks use complementary positions across F13 and F14.
      const correctIndex=(familyId==="F13"||familyId==="F14") && i>=semanticCapacity-2
        ? createRng("CP019:lexical-tail").shuffle([0,1,2,3])[(familyId==="F13"?0:2)+(i%2)]!
        : createRng("CP019:"+familyId+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
      const options=[...q.options];
      [options[q.correctIndex],options[correctIndex]]=[options[correctIndex]!,options[q.correctIndex]!];
      return {...q,options,correctIndex,metadata:{...q.metadata,seed}};
    }};
}

// Each target is tested in both directions with different partners.
const lexicalId=(i:number)=>"PUN-001-CP019-LEX-"+String(i+1).padStart(3,"0");
const matched=distinctions.map(([a,x],i)=>{
  // Permute the terms within some pairs to vary the order of related forms.
  const k=(i+(i%2 ? 310 : 222))%distinctions.length;
  const j=k ^ (Math.floor(k/4)%2);
  const [b,y]=distinctions[j]!, [c,u]=distinctions[i^1]!, [d,v]=distinctions[j^1]!;
  const askWords=Math.floor(i/2)%2===0;
  const prompt=askWords
    ? lines([x,y],"ਦੋਵਾਂ ਅਰਥਾਂ ਲਈ ਢੁਕਵੇਂ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।")
    : lines([a,b],"ਦਿੱਤੇ ਸ਼ਬਦਾਂ ਦੇ ਸਹੀ ਅਰਥ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।");
  const explain=(w:string,g:string,o:string,h:string)=>
    i%3===0 ? "‘"+w+"’ — "+g+"। ‘"+o+"’ — "+h+"।" :
    i%3===1 ? "‘"+w+"’ ਤੋਂ ਭਾਵ ਹੈ ‘"+g+"’, ਜਦਕਿ ‘"+o+"’ ਦਾ ਅਰਥ ਹੈ ‘"+h+"’।" :
    askWords ? "‘"+g+"’ ਲਈ ‘"+w+"’ ਵਰਤਦੇ ਹਾਂ। ‘"+o+"’ ਦਾ ਅਰਥ ਹੈ ‘"+h+"’।"
      : "‘"+w+"’ ਦਾ ਭਾਵ ਹੈ ‘"+g+"’। ਇਸ ਨਾਲ ਮਿਲਦੇ ਸ਼ਬਦ ‘"+o+"’ ਦਾ ਅਰਥ ਹੈ ‘"+h+"’।";
  return item(prompt, askWords ? pair(a,b,c,d) : pair(x,y,u,v),
    "1. "+explain(a,x,c,u)+"\n2. "+explain(b,y,d,v),
    lexicalId(i),lexicalId(j),lexicalId(i^1),lexicalId(j^1));
});

const lookup=new Map<string,number>(distinctions.map(([w],i)=>[w.normalize("NFC"),i] as const));
const applied=usage.slice(0,32).map(([a,left],i)=>{
  const [b,right]=usage[32+((i*13+7)%32)]!;
  const x=lookup.get(a.normalize("NFC"))!, y=lookup.get(b.normalize("NFC"))!;
  const [c]=distinctions[x^1]!, [d]=distinctions[y^1]!;
  const explain=(w:string,n:number)=>"‘"+w+"’ ਦਾ ਅਰਥ ਹੈ ‘"+distinctions[n]![1]+"’।";
  return item(lines([left,right],"ਦੋਵਾਂ ਵਾਕਾਂ ਦੀਆਂ ਖ਼ਾਲੀ ਥਾਵਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।"),
    pair(a,b,c,d),"1. "+explain(a,x)+" "+explain(c,x^1)+"\n2. "+explain(b,y)+" "+explain(d,y^1),
    lexicalId(x),lexicalId(y),lexicalId(x^1),lexicalId(y^1));
});

export const CP019_FAMILIES=[
  family("F01","CONFUSABLES_RECOGNITION","Easy",recognition),
  family("F02","CONFUSABLES_APPLICATION","Medium",gaps),
  family("F03","CONFUSABLES_PAIRED","Hard",definitions),
  family("F04","CONFUSABLES_CONTRAST","Hard",twoReadings),
  family("F05","PAIRED_GAPS","Medium",pairedGaps),
  family("F06","MEANING_IN_CONTEXT","Easy",senses),
  family("F07","USAGE_VERDICT","Hard",verdict),
  family("F08","INCORRECT_MEANING","Medium",mismatch),
  family("F09","THREE_GAPS","Hard",triples),
  family("F10","SINGLE_READING","Medium",meanings),
  family("F11","TWO_READINGS","Hard",comparisons),
  family("F12","PASSAGE_GAPS","Hard",editing),
  family("F13","CONTRAST_TO_WORDS","Medium",matched.filter((_,i)=>i%4<2)),
  family("F14","CONTRAST_TO_MEANINGS","Hard",matched.filter((_,i)=>i%4>=2)),
  family("F15","LEXICAL_CONTEXTS","Medium",applied),
];
export const CP019_BATCH_LIMITS=new Map(CP019_FAMILIES.map(f=>["PUN-001-CP019-"+f.familyId,f.semanticCapacity] as const));
export const CP019_CAPACITY=CP019_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0);
export const CP019_AUTHORITY_COUNT=distinctions.length+words.length+readings.length+passages.length;
