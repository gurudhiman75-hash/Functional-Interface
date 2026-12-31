import {separateInstruction} from "../presentation";
import { practice } from "./usage";
import { createRng } from "../../../../core/deterministic-rng";
import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  CP015_AUTHORITY_COUNT, DESI_MONTHS, NINES, NUMBER_WORDS, ORDINALS, SEASONS, SPELLINGS,
} from "./CP015-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP015 ${familyId}`);
      const i = ordinal(seed,semanticCapacity);
      const q = assembleQuestion("CP015", "2.0.0", {seed,difficulty,familyId,subtype,...build(i)});
      const correctIndex = createRng("CP015:"+familyId+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
      const options = [...q.options];
      [options[q.correctIndex],options[correctIndex]] = [options[correctIndex]!,options[q.correctIndex]!];
      return {...q,stem:separateInstruction(q.stem),options,correctIndex};
    },
  };
}

const word = (n: number) => NUMBER_WORDS[n]!;
const month = (i: number) => DESI_MONTHS[((i % 12) + 12) % 12]!;
const num = (n: number) => `CP015-NUM-${n}`;
const mon = (i: number) => `CP015-MON-${((i % 12) + 12) % 12 + 1}`;
const YEAR_NOTE = "ਦੇਸੀ ਸਾਲ ਚੇਤ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਫੱਗਣ ਨਾਲ ਮੁੱਕਦਾ ਹੈ।";

/** Numbers a student could mix up with n: neighbours, same unit digit, reversed digits. */
function confusable(n: number): number[] {
  if ((NINES as readonly number[]).includes(n)) return NINES.filter((x) => x !== n && Math.abs(x - n) <= 30);
  const reversed = (n % 10) * 10 + Math.floor(n / 10);
  const near = [...new Set([n - 10, n + 10, n - 1, n + 1, reversed])].filter((x) => x >= 11 && x <= 99 && x !== n);
  return near.length >= 3 ? near : [...near, n > 50 ? n - 2 : n + 2];
}

function numberNote(n: number): string {
  const tens = Math.floor(n / 10) * 10, unit = n % 10;
  if (unit === 0) return `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ।`;
  return unit === 9
    ? `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ। ਇਹ ${word(tens + 10)} ਤੋਂ ਇੱਕ ਘੱਟ ਹੈ।`
    : `${n} ਨੂੰ ‘${word(n)}’ ਲਿਖਦੇ ਹਾਂ। ਇਹ ${word(tens)} ਤੋਂ ${word(unit)} ਵੱਧ ਹੈ।`;
}

const PARTS = ["¼", "½", "¾"] as const;
/** ਸਵਾ, ਸਾਢੇ and ਪੌਣੇ with the special words ਡੇਢ and ਢਾਈ. */
export function fractionWord(whole: number, part: 0 | 1 | 2): string {
  if (part === 0) return `ਸਵਾ ${word(whole)}`;
  if (part === 2) return `ਪੌਣੇ ${word(whole + 1)}`;
  return whole === 1 ? "ਡੇਢ" : whole === 2 ? "ਢਾਈ" : `ਸਾਢੇ ${word(whole)}`;
}
const fraction = (i: number) => {
  const whole = Math.floor(i / 3) + 1, part = (i % 3) as 0 | 1 | 2;
  return { whole, part, text: `${whole}${PARTS[part]}`, words: fractionWord(whole, part) };
};
function fractionNote(f: ReturnType<typeof fraction>): string {
  if (f.words === "ਡੇਢ") return "ਇੱਕ ਤੇ ਅੱਧੇ ਨੂੰ ‘ਡੇਢ’ ਕਹਿੰਦੇ ਹਾਂ।";
  if (f.words === "ਢਾਈ") return "ਦੋ ਤੇ ਅੱਧੇ ਨੂੰ ‘ਢਾਈ’ ਕਹਿੰਦੇ ਹਾਂ।";
  return [
    `‘ਸਵਾ’ ਦਾ ਭਾਵ ਹੈ ਚੌਥਾ ਹਿੱਸਾ ਵੱਧ। ਇਸ ਲਈ ${f.text} ‘${f.words}’ ਹੈ।`,
    `‘ਸਾਢੇ’ ਦਾ ਭਾਵ ਹੈ ਅੱਧਾ ਵੱਧ। ਇਸ ਲਈ ${f.text} ‘${f.words}’ ਹੈ।`,
    `‘ਪੌਣੇ’ ਦਾ ਭਾਵ ਹੈ ਚੌਥਾ ਹਿੱਸਾ ਘੱਟ। ${f.text} ਵਿੱਚ ${word(f.whole + 1)} ਤੋਂ ਚੌਥਾ ਹਿੱਸਾ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਇਹ ‘${f.words}’ ਹੈ।`,
  ][f.part]!;
}

/** All 495 four-month selections, kept in desi-year order. */
const MONTH_SETS: number[][] = [];
for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++)
  for (let c = b + 1; c < 12; c++) for (let d = c + 1; d < 12; d++) MONTH_SETS.push([a, b, c, d]);
const numberSets = MONTH_SETS.filter(set=>set[3]!<NINES.length).map(set=>set.map(k=>NINES[k]!));

// Cycle through all 23 non-chronological permutations.
const orders:number[][]=[];
for(const a of [0,1,2,3]) for(const b of [0,1,2,3]) for(const c of [0,1,2,3]){
  if(new Set([a,b,c]).size===3 && !(a===0 && b===1 && c===2)) orders.push([a,b,c,6-a-b-c]);
}

export const CP015_FAMILIES = [
  family("F01", "NUMBER_TO_WORD", "Easy", 89, (i) => {
    const n = i + 11;
    return {
      stem: [`ਅੰਕ ${n} ਦਾ ਪੰਜਾਬੀ ਸ਼ਬਦ-ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
        `“ਸਕੂਲ ਵਿੱਚ ${n} ਬੂਟੇ ਲਾਏ ਗਏ।” ਅੰਕਾਂ ਦੀ ਥਾਂ ਕਿਹੜਾ ਸ਼ਬਦ ਲਿਖੋਗੇ?`,
        `ਹਾਜ਼ਰੀ ਰਜਿਸਟਰ ਵਿੱਚ ${n} ਦਰਜ ਹੈ। ਇਸ ਗਿਣਤੀ ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖੋਗੇ?`][i%3]!,
      correctAnswer: word(n), distractors: confusable(n).map(word),
      explanation: numberNote(n), authorityIds: [num(n)],
    };
  }),
  family("F02", "WORD_TO_NUMBER", "Easy", 89, (i) => {
    const n = i + 11;
    return {
      stem: [`‘${word(n)}’ ਕਿਹੜੀ ਗਿਣਤੀ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
        `“ਟੀਮ ਨੇ ${word(n)} ਦੌੜਾਂ ਬਣਾਈਆਂ।” ਸਕੋਰ ਅੰਕਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖੋਗੇ?`,
        `“ਬਕਸੇ ਵਿੱਚ ${word(n)} ਕਿਤਾਬਾਂ ਹਨ।” ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ ਅੰਕਾਂ ਵਿੱਚ ਚੁਣੋ।`][i%3]!,
      correctAnswer: String(n), distractors: confusable(n).map(String),
      explanation: `‘${word(n)}’ ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ ${n} ਲਿਖਦੇ ਹਾਂ। ਦਹਾਈ ਦਾ ਅੰਕ ${Math.floor(n/10)} ਹੈ ਤੇ ਇਕਾਈ ਦਾ ਅੰਕ ${n%10} ਹੈ।`, authorityIds: [num(n)],
    };
  }),
  family("F03", "DAY_MONTH_NUMBER_SPELLING", "Easy", SPELLINGS.length, (i) => {
    const a = SPELLINGS[i]!;
    return {
      stem: `${a.askPa} ਸ਼ੁੱਧ ਰੂਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: a.correct, distractors: a.incorrect,
      explanation: `${a.askPa} ਸਹੀ ਰੂਪ ‘${a.correct}’ ਹੈ। ‘${a.incorrect[0]}’ ਦੀ ਥਾਂ ‘${a.correct}’ ਲਿਖੋ।`, authorityIds: [a.id],
    };
  }),
  family("F04", "FRACTION_TO_WORD", "Medium", 60, (i) => {
    const f = fraction(i);
    const others = f.whole <= 2
      ? ["ਡੇਢ", "ਢਾਈ", "ਸਵਾ ਇੱਕ", "ਸਵਾ ਦੋ", "ਪੌਣੇ ਦੋ", "ਪੌਣੇ ਤਿੰਨ"]
      : [`ਸਵਾ ${word(f.whole)}`, `ਸਾਢੇ ${word(f.whole)}`, `ਪੌਣੇ ${word(f.whole)}`, `ਪੌਣੇ ${word(f.whole + 1)}`];
    return {
      stem: i%2 ? `ਦੁਕਾਨਦਾਰ ਨੇ ${f.text} ਕਿਲੋ ਦਾਲ ਤੋਲੀ। ਇਸ ਮਾਤਰਾ ਲਈ ‘ਕਿਲੋ’ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੇ ਸ਼ਬਦ ਲਿਖੋਗੇ?` : `${f.text} ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਿਆ ਜਾਵੇਗਾ?`,
      correctAnswer: f.words, distractors: others,
      explanation: fractionNote(f), authorityIds: [`CP015-FRC-${f.text}`],
    };
  }),
  family("F05", "WORD_TO_FRACTION", "Medium", 60, (i) => {
    const f = fraction(i);
    const near = f.part === 2
      ? [`${f.whole + 1}¾`, `${f.whole + 1}¼`, `${f.whole}¼`, `${f.whole}½`]
      : [`${f.whole}¾`, `${f.whole + 1}¾`, `${f.whole}${PARTS[1 - f.part]}`, `${f.whole + 1}${PARTS[f.part]}`];
    return {
      stem: i%2 ? `‘${f.words}’ ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ ਕਿਵੇਂ ਲਿਖਾਂਗੇ?` : `“ਦਰਜ਼ੀ ਨੇ ${f.words} ਮੀਟਰ ਕੱਪੜਾ ਲਿਆ।” ਮੀਟਰਾਂ ਦੀ ਗਿਣਤੀ ਅੰਕਾਂ ਵਿੱਚ ਚੁਣੋ।`,
      correctAnswer: f.text, distractors: near,
      explanation: `‘${f.words}’ ਨੂੰ ਅੰਕਾਂ ਵਿੱਚ ਇਉਂ ਲਿਖਾਂਗੇ।\n${f.whole} + ${PARTS[f.part]} = ${f.text}`, authorityIds: [`CP015-FRC-${f.text}`],
    };
  }),
  family("F06", "DESI_MONTH_SPAN", "Medium", 24, (i) => {
    const m = month(i), k = i % 12, near = [k - 2, k - 1, k + 1, k + 2].map(month);
    const span = (x: typeof m) => `ਅੱਧ ${x.from} ਤੋਂ ਅੱਧ ${x.to}`;
    const byName = i < 12;
    return {
      stem: byName ? `${span(m)} ਤੱਕ ਕਿਹੜਾ ਦੇਸੀ ਮਹੀਨਾ ਹੁੰਦਾ ਹੈ?` : `ਦੇਸੀ ਮਹੀਨਾ ‘${m.name}’ ਲਗਭਗ ਕਦੋਂ ਤੋਂ ਕਦੋਂ ਤੱਕ ਹੁੰਦਾ ਹੈ?`,
      correctAnswer: byName ? m.name : span(m), distractors: near.map((x) => byName ? x.name : span(x)),
      explanation: `‘${m.name}’ ਲਗਭਗ ${span(m)} ਤੱਕ ਹੁੰਦਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ${month(k+1).name} ਆਉਂਦਾ ਹੈ।`, authorityIds: [mon(k),mon(k+1)].filter((v,i,ids)=>ids.indexOf(v)===i),
    };
  }),
  family("F07", "DESI_MONTH_POSITION", "Medium", 36, (i) => {
    const k = i % 12, kind = Math.floor(i / 12), m = month(k);
    const answer = kind === 0 ? month(k - 1) : kind === 1 ? month(k + 1) : m;
    const at = DESI_MONTHS.indexOf(answer);
    return {
      stem: [
        `ਦੇਸੀ ਮਹੀਨੇ ‘${m.name}’ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਕਿਹੜਾ ਮਹੀਨਾ ਆਉਂਦਾ ਹੈ?`,
        `ਦੇਸੀ ਮਹੀਨੇ ‘${m.name}’ ਤੋਂ ਠੀਕ ਬਾਅਦ ਕਿਹੜਾ ਮਹੀਨਾ ਆਉਂਦਾ ਹੈ?`,
        `ਦੇਸੀ ਸਾਲ ਦਾ ${ORDINALS[k]} ਮਹੀਨਾ ਕਿਹੜਾ ਹੈ?`,
      ][kind]!,
      correctAnswer: answer.name,
      distractors: [at - 3, at - 2, at - 1, at + 1, at + 2, at + 3].map(month).filter((x) => x !== m || kind === 2).map((x) => x.name),
      explanation: kind === 0 ? `‘${answer.name}’ ਤੋਂ ਬਾਅਦ ‘${m.name}’ ਆਉਂਦਾ ਹੈ।`
        : kind === 1 ? `‘${m.name}’ ਤੋਂ ਬਾਅਦ ‘${answer.name}’ ਆਉਂਦਾ ਹੈ।`
        : `${YEAR_NOTE} ਇਸ ਕ੍ਰਮ ਵਿੱਚ ${ORDINALS[k]} ਮਹੀਨਾ ‘${m.name}’ ਹੈ।`,
      authorityIds: [mon(k),mon(at)].filter((v,i,ids)=>ids.indexOf(v)===i),
    };
  }),
  family("F08", "MONTHS_AND_SEASON", "Medium", 12, (i) => {
    const s = i % 6, pair = (x: number) => `${month(2 * x).name}-${month(2 * x + 1).name}`;
    const rest = SEASONS.map((_, x) => x).filter((x) => x !== s);
    return {
      stem: "ਰਵਾਇਤੀ ਛੇ ਰੁੱਤਾਂ ਦੀ ਵੰਡ ਅਨੁਸਾਰ "+(i < 6 ? `ਦੇਸੀ ਮਹੀਨੇ ${pair(s)} ਕਿਹੜੀ ਰੁੱਤ ਵਿੱਚ ਆਉਂਦੇ ਹਨ?` : `${SEASONS[s]} ਰੁੱਤ ਕਿਹੜੇ ਦੇਸੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ?`),
      correctAnswer: i < 6 ? SEASONS[s]! : pair(s), distractors: rest.map((x) => i < 6 ? SEASONS[x]! : pair(x)),
      explanation: `${pair(s)} ਵਿੱਚ ${SEASONS[s]} ਰੁੱਤ ਹੁੰਦੀ ਹੈ। ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਅਗਲੀ ਰੁੱਤ ${SEASONS[(s+1)%6]} ਹੈ, ਜੋ ${pair((s+1)%6)} ਵਿੱਚ ਆਉਂਦੀ ਹੈ।`,
      authorityIds: [`CP015-SEA-${s + 1}`,`CP015-SEA-${(s+1)%6+1}`],
    };
  }),
  family("F09","NUMBER_PAIR_AUDIT","Medium",32,(i)=>{
    const wrong=i%2===1;
    const values=createRng("pair"+i).shuffle(numberSets[(i*17)%numberSets.length]!);
    const [n,a,b,c]=values as [number,number,number,number];
    const mismatch=NINES.find(x=>!values.includes(x))!;
    const label=(x:number,y:number)=>x+" — "+word(y);
    return {
      stem:`${createRng("nine"+i).shuffle(values).join(", ")} ਵਿੱਚੋਂ ਕਿਹੜੀ ਸੰਖਿਆ ਦਾ ਸ਼ਬਦ-ਰੂਪ ${wrong?"ਗ਼ਲਤ":"ਸਹੀ"} ਦਿੱਤਾ ਗਿਆ ਹੈ?`,
      correctAnswer:label(n,wrong?mismatch:n),
      distractors:wrong?[label(a,a),label(b,b),label(c,c)]:[label(a,b),label(b,c),label(c,a)],
      explanation:wrong?`${n} ਦਾ ਸਹੀ ਰੂਪ ‘${word(n)}’ ਹੈ। ‘${word(mismatch)}’ ਤਾਂ ${mismatch} ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।`:
        `${numberNote(n)} ਬਾਕੀ ਜੋੜਿਆਂ ਦੇ ਸਹੀ ਰੂਪ ਹਨ — ${label(a,a)}, ${label(b,b)}, ${label(c,c)}।`,
      authorityIds:(wrong?[...values,mismatch]:values).map(num),
    };
  }),
  family("F10","DESI_MONTH_ORDER","Hard",48,(i)=>{
    const set=MONTH_SETS[(i*103+17)%MONTH_SETS.length]!;
    const names=set.map(k=>month(k).name);
    const show=(order:readonly number[])=>order.map(k=>names[k]!).join(", ");
    const printed=orders[i%orders.length]!;
    const wrong=[[1,0,2,3],[0,2,1,3],[0,1,3,2],[3,1,2,0],[1,0,3,2],[2,1,0,3]];
    return {
      stem:`${show(printed)} — ਚੇਤ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਦੇਸੀ ਸਾਲ ਅਨੁਸਾਰ ਇਨ੍ਹਾਂ ਮਹੀਨਿਆਂ ਦਾ ਸਹੀ ਕ੍ਰਮ ਚੁਣੋ।`,
      correctAnswer:names.join(", "),distractors:wrong.map(show),
      explanation:`ਦੇਸੀ ਸਾਲ ਵਿੱਚ ਇਨ੍ਹਾਂ ਮਹੀਨਿਆਂ ਦੇ ਸਥਾਨ ਹਨ — ${set.map(k=>month(k).name+" ("+ORDINALS[k]+")").join(", ")}।`,
      authorityIds:set.map(mon),
    };
  }),
  ...practice.map(([id,subtype,difficulty,rows])=>family(id,subtype,difficulty,rows.length,i=>rows[i]!)),
] as const;

export const CP015_CAPACITY = CP015_FAMILIES.reduce((n,f)=>n+f.semanticCapacity,0);
export const CP015_BATCH_LIMITS = new Map(CP015_FAMILIES.map(f=>[`PUN-001-CP015-${f.familyId}`,f.semanticCapacity] as const));
export { CP015_AUTHORITY_COUNT };
