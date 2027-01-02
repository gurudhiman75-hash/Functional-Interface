import { createRng } from "../../../../core/deterministic-rng";
import { relevance } from "../../../../core/related";
import { data } from "./cp021-data";
import { wrongSandhiSplits } from "./sandhi-splits";
import type { PunjabiDifficulty } from "../../../../core/types";

const kind = (i: number) => {
  const rule = data[i]![3];
  return rule === "pair" || rule === "relation" ? rule : "sandhi";
};
const indices = data.map((_, i) => i);
const baseIndices = indices.slice(0,120);
const groups = ["sandhi", "pair", "relation"].map((k) => baseIndices.filter((i) => kind(i) === k));
const word = (i: number) => data[i]![0];
const cue = (i: number) => data[i]![1];
const quote = (s: string) => "‘" + s + "’";
const pair = (a: string, b: string) => a + " / " + b;
const ruleText = (i: number) => {
  const [left, right, result] = data[i]![3].split(" ");
  return left + " + " + right + " → " + result;
};
function explain(i: number) {
  const [w, c] = data[i]!;
  if (kind(i) === "sandhi") {
    const [a,b] = c.split(" + ");
    const [left,right,result] = data[i]![3].split(" ");
    return quote(a!) + " ਦੇ ਅੰਤ ਦੀ " + left + " ਧੁਨੀ ਅਤੇ " + quote(b!) +
      " ਦੇ ਸ਼ੁਰੂ ਦੀ " + right + " ਧੁਨੀ ਮਿਲ ਕੇ " + result + " ਬਣਦੀਆਂ ਹਨ। ਇਸ ਤਰ੍ਹਾਂ " + quote(w) + " ਬਣਦਾ ਹੈ।";
  }
  if (kind(i) === "pair") {
    const [a,b] = w.split("-");
    return quote(w) + " ਦਾ ਭਾਵ ਹੈ " + c + "। ਇੱਥੇ " + quote(a!) + " ਤੇ " + quote(b!) +
      " ਦੋਵਾਂ ਨੂੰ ਜੋੜਨੀ ਨਾਲ ਇਕੱਠੇ ਲਿਖਿਆ ਹੈ।";
  }
  return quote(w) + " ਦਾ ਅਰਥ ਹੈ " + c + "। " + data[i]![4];
}
const verdicts = ["ਦੋਵੇਂ ਸਹੀ", "ਸਿਰਫ਼ ਪਹਿਲਾ ਸਹੀ", "ਸਿਰਫ਼ ਦੂਜਾ ਸਹੀ", "ਦੋਵੇਂ ਗ਼ਲਤ"];
const blocks = [
  [...indices.slice(0,40),...indices.slice(120,132)],
  [...indices.slice(40,80),...indices.slice(132,144)],
  [...indices.slice(80,120),...indices.slice(144)],
];
const skills = [
  ["ਪਛਾਣ", "Easy", "RECOGNITION"],
  ["ਪ੍ਰਸੰਗ", "Medium", "APPLICATION"],
  ["ਦੋਹਰਾ ਅਭਿਆਸ", "Hard", "PAIRED"],
  ["ਵਿਛੇਦ ਤੇ ਵਿਸਥਾਰ", "Easy", "EXPANSION"],
  ["ਧੁਨੀ ਅਤੇ ਅਰਥ ਦੀ ਪਰਖ", "Medium", "ANALYSIS"],
  ["ਕਥਨਾਂ ਦੀ ਜਾਂਚ", "Hard", "CLAIMS"],
] as const satisfies readonly (readonly [string, PunjabiDifficulty, string])[];

// Prefer the same constituent, vowel transformation or semantic group.
const themes = [
 "ਮਾਂ-ਪਿਉ ਭੈਣ-ਭਰਾ ਸੱਸ-ਸਹੁਰਾ ਦਾਦਾ-ਦਾਦੀ ਨਾਨਾ-ਨਾਨੀ ਚਾਚਾ-ਚਾਚੀ ਮਾਮਾ-ਮਾਮੀ ਧੀ-ਪੁੱਤ ਪਤੀ-ਪਤਨੀ ਤਾਇਆ-ਤਾਈ ਭੂਆ-ਫੁੱਫੜ ਮਾਸੀ-ਮਾਸੜ ਪੋਤਾ-ਪੋਤੀ ਦੋਹਤਾ-ਦੋਹਤੀ",
 "ਅੱਗੇ-ਪਿੱਛੇ ਅੰਦਰ-ਬਾਹਰ ਉੱਪਰ-ਹੇਠਾਂ ਸੱਜੇ-ਖੱਬੇ ਨੇੜੇ-ਦੂਰ ਉੱਚਾ-ਨੀਵਾਂ ਚੜ੍ਹਾਈ-ਉਤਰਾਈ",
 "ਖਾਣਾ-ਪੀਣਾ ਰੋਟੀ-ਕੱਪੜਾ ਚਾਹ-ਪਾਣੀ ਫਲ-ਸਬਜ਼ੀਆਂ ਦੁੱਧ-ਦਹੀਂ ਮਿਰਚ-ਮਸਾਲਾ ਲੂਣ-ਮਿਰਚ ਅੰਨ-ਜਲ",
 "ਪੁਸਤਕ-ਸੂਚੀ ਸ਼ਬਦਕੋਸ਼ ਸ਼ਬਦ-ਜੋੜ ਪਾਠ-ਪੁਸਤਕ ਪਾਠਕ੍ਰਮ ਪ੍ਰਸ਼ਨ-ਪੱਤਰ ਉੱਤਰ-ਪੱਤਰੀ ਸਮਾਂ-ਸਾਰਣੀ",
 "ਖੇਤ-ਖਲਿਹਾਣ ਗਲੀ-ਮੁਹੱਲਾ ਪਿੰਡ-ਸ਼ਹਿਰ ਬਾਗ਼-ਬਗੀਚੇ ਨਦੀ-ਨਾਲੇ ਰੁੱਖ-ਬੂਟੇ",
 "ਗੁਰੂ-ਚੇਲਾ ਅਧਿਆਪਕ-ਵਿਦਿਆਰਥੀ ਮਾਲਕ-ਨੌਕਰ ਰਾਜਾ-ਰਾਣੀ",
 "ਸੱਚ-ਝੂਠ ਭਲਾ-ਬੁਰਾ ਜਿੱਤ-ਹਾਰ ਜਨਮ-ਮਰਨ ਲਾਭ-ਹਾਨੀ ਸੁੱਖ-ਦੁੱਖ",
].map(line=>new Set(line.split(" ")));
function near(i:number,seed:number,exclude:number[]=[]){
 const theme=themes.find(t=>t.has(word(i)));
 const score=relevance(word(i),cue(i));
 const pool=indices.filter(j=>j!==i && kind(j)===kind(i) && !exclude.includes(j));
 return createRng("compound:"+seed+":"+i).shuffle(pool).map(j=>({
   j, weight:score(word(j))+(theme?.has(word(j))?3:0)+
     (kind(i)==="sandhi" && data[i]![3]===data[j]![3]?0.5:0),
 })).sort((a,b)=>b.weight-a.weight).slice(0,3).map(x=>x.j);
}
function build(skill: number, i: number, n: number) {
  const group = i >= 120 ? indices.slice(120) : groups.find((g) => g.includes(i))!;
  const pos = group.indexOf(i);
  const at = (offset: number) => group[(pos + offset) % group.length]!;
  const sandhi = kind(i) === "sandhi";
  const row = (stem: string, choices: string[], sources: number[], explanation: string) =>
    ({ stem, choices, sources, explanation });
  const w = word(i), c = cue(i);
  if (skill === 0) {
    const peers = near(i,skill);
    const choices = sandhi ? [w, ...data[i]![4].split(" ")] : [w, ...peers.map(word)];
    return row(sandhi ? quote(c) + " ਦੀ ਸੰਸਕ੍ਰਿਤ ਸਵਰ ਸੰਧੀ ਨਾਲ ਕਿਹੜਾ ਰੂਪ ਬਣਦਾ ਹੈ?" :
      quote(c) + " ਲਈ ਸਮਾਸੀ ਸ਼ਬਦ ਚੁਣੋ।", choices, sandhi ? [i] : [i,...peers], explain(i));
  }
  if (skill === 1) {
    const peers = near(i,skill);
    const contrast = sandhi
      ? quote(c) + " ਤੋਂ " + quote(w) + " ਬਣਦਾ ਹੈ। ਧੁਨੀ ਬਦਲਾਅ — " + ruleText(i) + "। " + quote(word(peers[0]!)) +
        " ਦਾ ਵਿਛੇਦ " + quote(cue(peers[0]!)) + " ਹੈ।"
      : explain(i) + " " + quote(word(peers[0]!)) + " ਦਾ ਭਾਵ ਹੈ " + cue(peers[0]!) + "।";
    return row(data[i]![2], [w, ...peers.map(word)], [i,...peers], contrast);
  }
  if (skill === 2) {
    const j = at(9), x = near(i,skill,[j])[0]!, y = near(j,skill,[i,x])[0]!;
    return row("1. " + c + "\n2. " + cue(j) + "\nਦੋਵਾਂ ਲਈ ਸਹੀ ਰੂਪ ਕ੍ਰਮ ਅਨੁਸਾਰ ਚੁਣੋ।",
      [pair(w,word(j)),pair(word(x),word(j)),pair(w,word(y)),pair(word(x),word(y))],
      [i,j,x,y], "1. " + explain(i) + "\n2. " + explain(j));
  }
  if (skill === 3) {
    const peers = near(i,skill);
    return row(quote(w) + (sandhi ? " ਦਾ ਸਹੀ ਸੰਧੀ-ਵਿਛੇਦ ਚੁਣੋ।" : " ਦਾ ਢੁੱਕਵਾਂ ਵਿਸਥਾਰ ਕਿਹੜਾ ਹੈ?"),
      [c,...(sandhi ? wrongSandhiSplits(w) : peers.map(cue))], sandhi ? [i] : [i,...peers], sandhi ? quote(w)+" ਦਾ ਵਿਛੇਦ "+quote(c)+" ਹੈ। "+ruleText(i)+"।" : quote(w)+" ਨੂੰ ਖੋਲ੍ਹ ਕੇ ਲਿਖੀਏ ਤਾਂ ਭਾਵ ਹੈ "+quote(c)+"।");
  }
  if (skill === 4 && sandhi) {
    const correct = ruleText(i);
    const distance=(rule:string)=>rule.split(" ").filter((part,n)=>part!==correct.split(" ")[n]).length;
    const others = [...new Set(group.map(ruleText))].filter((x) => x !== correct);
    return row(quote(w) + " ਬਣਦਿਆਂ ਕਿਹੜੀਆਂ ਸਵਰ ਧੁਨੀਆਂ ਮਿਲੀਆਂ ਤੇ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਕਿਹੜੀ ਧੁਨੀ ਆਈ?",
      [correct,...createRng("sandhi"+i).shuffle(others).sort((a,b)=>distance(a)-distance(b)).slice(0,3)], [i], quote(w)+" ਦੇ ਦੋ ਹਿੱਸੇ ਹਨ — "+c+"। ਧੁਨੀਆਂ ਦਾ ਬਦਲਾਅ ਇਸ ਤਰ੍ਹਾਂ ਹੁੰਦਾ ਹੈ।\n"+correct);
  }
  if (skill === 4) {
    const ids = [i,at(3),at(8),at(15)];
    const order = createRng("meaning"+i).shuffle([...ids]);
    const wrong = n % 2 === 1;
    const choices = ids.map((id,k) => {
      const match = (k === 0) !== wrong;
      const other = k === 0 ? at(2) : ids[1 + (k % 3)]!;
      return word(id) + " — " + cue(match ? id : other);
    });
    return row(order.map(word).join(", ") + " ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਅਰਥ " +
      (wrong ? "ਗ਼ਲਤ" : "ਸਹੀ") + " ਦਿੱਤਾ ਹੈ?", choices, wrong ? [...ids,at(2)] : ids,
      explain(i) + "\n" + ids.slice(1).map((j) => word(j) + " — " + cue(j)).join("। ") + "।");
  }
  const j = at(17);
  const verdictIndex = createRng("claims-" + Math.floor(n/4)).shuffle([0,1,2,3])[n%4]!;
  const x = verdictIndex < 2 ? i : at(1), y = verdictIndex%2 === 0 ? j : at(18);
  // A false sandhi claim splits the same word wrongly.
  const shown = (a: number,b: number) => a !== b && sandhi ? wrongSandhiSplits(word(a))[n%3]! : cue(b);
  const claim = (a: number,b: number) => quote(word(a)) + (sandhi ? " ਦਾ ਸੰਧੀ-ਵਿਛੇਦ " : " ਦਾ ਅਰਥ ") + quote(shown(a,b)) + " ਹੈ।";
  const verdict = verdicts[verdictIndex]!;
  return row("1. " + claim(i,x) + "\n2. " + claim(j,y) + "\nਕਿਹੜਾ ਨਿਰਣਾ ਸਹੀ ਹੈ?",
    [verdict,...verdicts.filter((s)=>s!==verdict)], [...new Set(sandhi ? [i,j] : [i,j,x,y])],
    "1. " + explain(i) + "\n2. " + explain(j) + "\nਨਿਰਣਾ — " + verdict + "।");
}

// F01–03 keep the original selector, difficulty and authority order.
export const cp021 = blocks.flatMap((block,part) => skills.map(([name,difficulty,tag],skill) => ({
  name: name + " · " + ["੧","੨","੩"][part],
  difficulty,
  subtype: "SANDHI_COMPOUND_" + tag + (part ? "_" + (part+1) : ""),
  rows: block.map((i,n) => {
    const result = build(skill,i,n);
    return {...result,sources:result.sources.map(sourceId)};
  }),
})));

// Two-part forms are a comparison exercise. Full repetition and echo
// formation are not assumed to be lexical compounds.
export const extraForms = [
  "ਹੌਲੀ-ਹੌਲੀ","ਵਾਰ-ਵਾਰ","ਘਰ-ਘਰ","ਰੋਜ਼-ਰੋਜ਼","ਕਦੇ-ਕਦੇ",
  "ਥਾਂ-ਥਾਂ","ਨਿੱਕੇ-ਨਿੱਕੇ","ਵੱਖ-ਵੱਖ","ਇੱਕ-ਇੱਕ","ਨਾਲ-ਨਾਲ",
  "ਪਾਣੀ-ਵਾਣੀ","ਚਾਹ-ਵਾਹ","ਰੋਟੀ-ਵੋਟੀ","ਕੰਮ-ਵੰਮ","ਕਿਤਾਬ-ਵਿਤਾਬ",
  "ਕੱਪੜੇ-ਵੱਪੜੇ","ਦੁੱਧ-ਵੁੱਧ","ਸਬਜ਼ੀ-ਵਬਜ਼ੀ","ਪੈਸੇ-ਵੈਸੇ","ਫਲ-ਵਲ",
];
extraForms.push("ਕਦਮ-ਕਦਮ","ਦੂਰ-ਦੂਰ","ਬੂੰਦ-ਬੂੰਦ","ਫੋਨ-ਵੋਨ","ਮੇਜ਼-ਵੇਜ਼","ਕੁਰਸੀ-ਵੁਰਸੀ");
const patterns = [
  ["ਮਾਂ-ਪਿਉ","ਭੈਣ-ਭਰਾ","ਸੱਸ-ਸਹੁਰਾ","ਦਾਦਾ-ਦਾਦੀ","ਨਾਨਾ-ਨਾਨੀ","ਚਾਚਾ-ਚਾਚੀ","ਮਾਮਾ-ਮਾਮੀ","ਧੀ-ਪੁੱਤ","ਪਤੀ-ਪਤਨੀ","ਰਾਜਾ-ਰਾਣੀ"],
  ["ਦਿਨ-ਰਾਤ","ਸੁੱਖ-ਦੁੱਖ","ਚੰਗਾ-ਮਾੜਾ","ਜਿੱਤ-ਹਾਰ","ਲਾਭ-ਹਾਨੀ","ਉੱਚਾ-ਨੀਵਾਂ","ਛੋਟਾ-ਵੱਡਾ","ਅੰਦਰ-ਬਾਹਰ","ਉੱਪਰ-ਹੇਠਾਂ","ਅੱਗੇ-ਪਿੱਛੇ"],
  extraForms.slice(0,10),extraForms.slice(10,20),
];
const labels = ["ਦੋ ਰਿਸ਼ਤੇ ਜਾਂ ਪਦਵੀਆਂ","ਵਿਰੋਧੀ ਅਰਥ","ਪੂਰੇ ਸ਼ਬਦ ਦਾ ਦੁਹਰਾਅ","ਪਹਿਲੇ ਸ਼ਬਦ ਦੀ ਗੂੰਜ"];
// Existing comparison forms own IDs 120–139.
function sourceId(i:number) { return i<120 ? i : i+20; }
const forms = [...data.slice(0,120).map(r=>r[0]), ...extraForms.slice(0,20),
  ...data.slice(120).map(r=>r[0]), ...extraForms.slice(20)];
const formsByType = patterns.map((group) => group.map((w) => {
  const id = forms.indexOf(w);
  if (id < 0) throw Error("Missing CP021 comparison form: " + w);
  return id;
}));
const typeOf = (id: number) => formsByType.findIndex((g) => g.includes(id));
function reason(id: number) {
  const [a,b] = forms[id]!.split("-");
  return [
    quote(a!) + " ਤੇ " + quote(b!) + " ਦੋ ਵੱਖਰੇ ਰਿਸ਼ਤੇ ਜਾਂ ਪਦਵੀਆਂ ਦੱਸਦੇ ਹਨ।",
    quote(a!) + " ਅਤੇ " + quote(b!) + " ਇੱਥੇ ਇੱਕ ਦੂਜੇ ਦੇ ਉਲਟ ਅਰਥ ਦਿੰਦੇ ਹਨ।",
    quote(a!) + " ਨੂੰ ਬਿਨਾਂ ਬਦਲੇ ਦੋ ਵਾਰ ਲਿਖਿਆ ਗਿਆ ਹੈ।",
    quote(b!) + " ਇੱਥੇ " + quote(a!) + " ਦੀ ਗੂੰਜ ਹੈ। ਇਹ ਕਿਸੇ ਵੱਖਰੀ ਚੀਜ਼ ਦਾ ਨਾਂ ਨਹੀਂ ਦੱਸਦਾ।",
  ][typeOf(id)]!;
}
const targets = createRng("CP021-types").shuffle(formsByType.flat());
const additions = [["ਤਾਇਆ-ਤਾਈ","ਮਾਸੀ-ਮਾਸੜ","ਪੋਤਾ-ਪੋਤੀ"],["ਸੱਚ-ਝੂਠ","ਕੱਚਾ-ਪੱਕਾ","ਨੇੜੇ-ਦੂਰ"],
  extraForms.slice(20,23),extraForms.slice(23)].flatMap((list,g)=>list.map(w=>{
    const id=forms.indexOf(w);
    formsByType[g]!.push(id);
    return id;
  }));
targets.push(...createRng("CP021-extra").shuffle(additions));
const countNames = ["ਕੋਈ ਨਹੀਂ","ਇੱਕ","ਦੋ","ਤਿੰਨ"];
for (const [stage, difficulty] of (["Easy","Medium","Hard"] as const).entries()) {
  const rows = targets.map((id, i) => {
    const g = typeOf(id);
    const pos = formsByType[g]!.indexOf(id);
    const get = (delta: number, offset: number) => formsByType[(g+delta)%4]![(pos+offset)%10]!;
    const wordAt = (x: number) => forms[x]!;
    const rng = createRng("CP021-patterns" + i);
    if (stage === 0) {
      const label = labels[g]!;
      return {stem: quote(wordAt(id)) + " ਦੇ ਦੋਵਾਂ ਹਿੱਸਿਆਂ ਦਾ ਆਪਸੀ ਸਬੰਧ ਕਿਹੜਾ ਹੈ?",
        choices:[label,...labels.filter((x)=>x!==label)], sources:[id],explanation:reason(id)};
    }
    if (stage === 1) {
      const options = [get(0,3),get(1,1),get(2,5),get(3,7)];
      return {stem: quote(wordAt(id)) + " ਵਾਂਗ ਕਿਹੜੇ ਜੋੜੇ ਦੇ ਦੋਵਾਂ ਹਿੱਸਿਆਂ ਵਿਚਕਾਰ ਉਹੀ ਸਬੰਧ ਹੈ?",
        choices:options.map(wordAt),sources:[id,...options],
        explanation:reason(id) + " " + reason(options[0]!)};
    }
    const count = createRng("counts-" + Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
    const tag = count === 0 ? (g+1)%4 : g;
    const ids = rng.shuffle([id,get(count>=2?0:2,2),get(count>=3?0:3,5)]);
    return {stem: ids.map(wordAt).join(", ") + "। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਜੋੜੇ ਇਸ ਵਰਗ ਵਿੱਚ ਆਉਂਦੇ ਹਨ — " + labels[tag] + "?",
      choices:[countNames[count]!,...countNames.filter((_,k)=>k!==count)],sources:[id,...ids.filter((x)=>x!==id)],
      explanation:ids.map((x)=>wordAt(x) + " — " + labels[typeOf(x)]).join("। ") + "।\n" + reason(id)};
  });
  cp021.push({difficulty,name:["ਜੋੜਿਆਂ ਦੀ ਪਛਾਣ","ਸਮਾਨ ਬਣਤਰ","ਵਰਗ ਅਨੁਸਾਰ ਗਿਣਤੀ"][stage]!,
    subtype:"SANDHI_COMPOUND_PATTERNS_" + stage, rows});
}
