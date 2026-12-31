import { practice, practiceSources, sentences } from "./practice";
import { createRng } from "../../../../core/deterministic-rng";
import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  CP016_AUTHORITY_COUNT as baseSources, GAP_SENTENCES, HYPHENATED, MARK_USES, MARKS, NOT_HYPHENATED,
  OVERLAPPING, SHORT_FORMS, type MarkId, type MarkUse,
} from "./CP016-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP016 ${familyId}`);
      const index = ordinal(seed, semanticCapacity);
      // Keep distractors stable across seed cycles so exclusion keys exhaust at capacity.
      const q = assembleQuestion("CP016", "2.0.0", { seed:index+1, difficulty, familyId, subtype, ...build(index) });
      const options = [...q.options];
      const correctIndex = createRng("CP016:"+familyId+":"+Math.floor(index/4)).shuffle([0,1,2,3])[index%4]!;
      [options[q.correctIndex],options[correctIndex]]=[options[correctIndex]!,options[q.correctIndex]!];
      return {...q,options,correctIndex,metadata:{...q.metadata,seed}};
    },
  };
}

const mark = (id: MarkId) => MARKS.find((m) => m.id === id)!;
/** Name with its symbol, for example ਕਾਮਾ ( , ). The bracket already shows itself. */
const label = (id: MarkId) => id === "BRACKET" ? "ਬਰੈਕਟ ( )" : `${mark(id).name} ( ${mark(id).symbol} )`;
const clash = (a: MarkId, b: MarkId) => a === b
  || OVERLAPPING.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const otherMarks = (id: MarkId) => MARKS.filter((m) => !clash(id, m.id));
const otherUses = (id: MarkId) => MARK_USES.filter((u) => !clash(id, u.mark));

const VERDICTS = ["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ", "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ", "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ", "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;
const claim = (id: MarkId, use: MarkUse) => `‘${mark(id).name}’ ਦੀ ਵਰਤੋਂ ${use.usePa} ਹੁੰਦੀ ਹੈ।`;

const examples: Record<MarkId,string> = {
  DANDI:"ਅੱਜ ਛੁੱਟੀ ਹੈ।", QUESTION:"ਤੁਸੀਂ ਕਿੱਥੇ ਜਾ ਰਹੇ ਹੋ?", EXCLAMATION:"ਵਾਹ! ਕੀ ਗੱਲ ਹੈ।",
  COMMA:"ਅੰਬ, ਸੇਬ ਅਤੇ ਕੇਲੇ ਲਿਆਓ।", SEMICOLON:"ਚਾਨਣ ਹੋ ਗਿਆ; ਪੰਛੀ ਚਹਿਕਣ ਲੱਗੇ।",
  COLON:"ਇੱਕ ਗੱਲ ਯਾਦ ਰੱਖੋ: ਸਮਾਂ ਕੀਮਤੀ ਹੈ।", COLON_DASH:"ਲੋੜੀਂਦਾ ਸਾਮਾਨ:—\n1. ਕਾਗਜ਼\n2. ਸਿਆਹੀ",
  DASH:"ਜੇ ਉਹ ਆ ਜਾਂਦਾ ਤਾਂ — ਖ਼ੈਰ, ਹੁਣ ਚੱਲੀਏ।", QUOTES:"ਮਾਂ ਨੇ ਕਿਹਾ, “ਬੈਠੋ।”",
  BRACKET:"ਉਸ ਦਾ ਭਰਾ (ਗਗਨ) ਵੀ ਆਇਆ।", HYPHEN:"ਭੈਣ-ਭਰਾ", APOSTROPHE:"ਘਰ ’ਚ", DOT:"ਡਾ. ਅਮਨ",
};
const useExample=(u:MarkUse)=>u.id.endsWith("13")?"ਹੌਲੀ-ਹੌਲੀ":examples[u.mark];
const rule=(id:MarkId)=>MARK_USES.find(u=>u.mark===id)!;

export const CP016_FAMILIES = [
  family("F01", "SYMBOL_TO_NAME", "Easy", MARKS.length, (i) => {
    const m = MARKS[i]!;
    return {
      stem: `ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ( ${m.id === "BRACKET" ? "()" : m.symbol} ) ਦਾ ਨਾਂ ਕੀ ਹੈ?`,
      correctAnswer: m.name, distractors: MARKS.filter((x) => x !== m).map((x) => x.name),
      explanation: `${claim(m.id,rule(m.id))} ਉਦਾਹਰਨ — ${examples[m.id]}`, authorityIds: [`CP016-MRK-${m.id}`],
    };
  }),
  family("F02", "NAME_TO_SYMBOL", "Easy", MARKS.length, (i) => {
    const m = MARKS[i]!;
    return {
      stem: `‘${m.name}’ ਲਈ ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
      correctAnswer: m.symbol, distractors: MARKS.filter((x) => x !== m).map((x) => x.symbol),
      explanation: `${claim(m.id,rule(m.id))} ਉਦਾਹਰਨ — ${examples[m.id]}`, authorityIds: [`CP016-MRK-${m.id}`],
    };
  }),
  family("F03", "HYPHEN_WORD_PAIR", "Easy", HYPHENATED.length+20, (i) => {
    if(i>=HYPHENATED.length){
      const j=i-HYPHENATED.length;
      const both=j%2===0;
      const pool=both?HYPHENATED:NOT_HYPHENATED;
      const x=Math.floor(j/2), y=x+2;
      const a=pool[x]!,b=pool[y]!;
      const keys=["ਦੋਵਾਂ ਵਿੱਚ","ਕਿਸੇ ਵਿੱਚ ਵੀ ਨਹੀਂ"];
      return {
        stem:`‘${a}’ ਅਤੇ ‘${b}’ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸ਼ਬਦ-ਜੋੜੇ ਵਿੱਚ ਜੋੜਨੀ ਲੱਗੇਗੀ?`,
        correctAnswer:keys[both?0:1]!, distractors:[a,b,keys[both?1:0]!],
        explanation:both?`ਸਹੀ ਰੂਪ ‘${a.replace(" ","-")}’ ਅਤੇ ‘${b.replace(" ","-")}’ ਹਨ। ਦੋਵਾਂ ਵਿੱਚ ਜੁੜਵੇਂ ਜਾਂ ਦੁਹਰਾਏ ਸ਼ਬਦਾਂ ਵਿਚਕਾਰ ਜੋੜਨੀ ਲੱਗਦੀ ਹੈ।`:
          `‘${a}’ ਤੇ ‘${b}’ ਵਿੱਚ ਪਹਿਲਾ ਸ਼ਬਦ ਅਗਲੇ ਨਾਂਵ ਬਾਰੇ ਦੱਸਦਾ ਹੈ। ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਬਦ ਵੱਖਰੇ ਰਹਿਣਗੇ।`,
        authorityIds:[x,y].map(n=>"CP016-"+(both?"HYP":"PLAIN")+"-"+String(n+1).padStart(2,"0")),
      };
    }
    const words = HYPHENATED[i]!, joined = words.replace(" ", "-");
    const [a,b]=words.split(" ");
    const plain=NOT_HYPHENATED[(i*5)%NOT_HYPHENATED.length]!;
    const reverse=createRng("contrast"+i).next()<0.5;
    return {
      stem: `‘${reverse?plain:words}’ ਅਤੇ ‘${reverse?words:plain}’ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸ਼ਬਦ-ਜੋੜੇ ਵਿੱਚ ਜੋੜਨੀ ਲੱਗੇਗੀ?`,
      correctAnswer: words, distractors: [plain,"ਦੋਵਾਂ ਵਿੱਚ","ਕਿਸੇ ਵਿੱਚ ਵੀ ਨਹੀਂ"],
      explanation: `‘${joined}’ ਵਿੱਚ ${a===b?"ਇੱਕੋ ਸ਼ਬਦ ਦੁਹਰਾਇਆ ਹੈ":"ਦੋਵੇਂ ਸ਼ਬਦ ਮਿਲ ਕੇ ਇੱਕ ਇਕਾਈ ਬਣਦੇ ਹਨ"}। ‘${plain}’ ਦੇ ਸ਼ਬਦ ਵੱਖਰੇ ਲਿਖਦੇ ਹਾਂ।`,
      authorityIds: [`CP016-HYP-${String(i + 1).padStart(2, "0")}`, "CP016-PLAIN-"+String(NOT_HYPHENATED.indexOf(plain)+1).padStart(2,"0")],
    };
  }),
  family("F04", "USE_TO_MARK", "Medium", MARK_USES.length, (i) => {
    const u = MARK_USES[i]!;
    return {
      stem: `${u.usePa} ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`,
      correctAnswer: label(u.mark), distractors: otherMarks(u.mark).map((m) => label(m.id)),
      explanation: claim(u.mark,u)+" ਉਦਾਹਰਨ — "+useExample(u), authorityIds: [u.id],
    };
  }),
  family("F05", "MARK_TO_USE", "Medium", MARK_USES.length, (i) => {
    const u = MARK_USES[i]!;
    const second = MARK_USES.findIndex((x) => x.mark === u.mark) !== i;
    return {
      stem: second ? `ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ${label(u.mark)} ਕਿੱਥੇ ਜਾਂ ਕਿਸ ਲਈ ਲਾਇਆ ਜਾਂਦਾ ਹੈ?` : `${label(u.mark)} ਦੀ ਵਰਤੋਂ ਕਿੱਥੇ ਜਾਂ ਕਿਸ ਲਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ?`,
      correctAnswer: u.usePa, distractors: otherUses(u.mark).map((x) => x.usePa),
      explanation: claim(u.mark,u)+" ਉਦਾਹਰਨ — "+useExample(u), authorityIds: [u.id],
    };
  }),
  family("F06", "MARK_FOR_GAP", "Medium", GAP_SENTENCES.length, (i) => {
    const g = GAP_SENTENCES[i]!;
    return {
      stem: `“${g.textPa}”\n${g.mark==="DANDI"?"ਬਿਆਨ ਪੂਰਾ ਕਰਨ ਲਈ ":""}ਵਾਕ ਵਿੱਚ ▢ ਦੀ ਥਾਂ ਕਿਹੜਾ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਆਵੇਗਾ?`,
      correctAnswer: label(g.mark), distractors: g.wrong.map(label),
      explanation: `${g.whyPa}\n${g.textPa.replace("▢",mark(g.mark).symbol)}`, authorityIds: [g.id],
    };
  }),
  family("F07", "APOSTROPHE_SHORT_FORM", "Medium", SHORT_FORMS.length * 2, (i) => {
    const a = SHORT_FORMS[i % SHORT_FORMS.length]!, short = `’${a.short}`, toShort = i < SHORT_FORMS.length;
    const sentence = a.textPa.replace("{}", toShort ? a.full : short);
    const meanings = ["ਉੱਤੇ", "ਵਿੱਚ", "ਵਿੱਚੋਂ", "ਅਤੇ", "ਨੂੰ"].filter((x) => x !== a.full);
    return {
      stem: toShort
        ? `“${sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${a.full}’ ਦਾ ਸਹੀ ਛੋਟਾ ਰੂਪ ਕਿਹੜਾ ਹੈ?`
        : `“${sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ਛੁੱਟ-ਮਰੋੜੀ ਵਾਲਾ ਸ਼ਬਦ ਕਿਸ ਪੂਰੇ ਸ਼ਬਦ ਦੀ ਥਾਂ ਆਇਆ ਹੈ?`,
      correctAnswer: toShort ? short : a.full,
      distractors: toShort ? [`${a.short}’`, `-${a.short}`, `${a.short}.`, `,${a.short}`] : meanings,
      explanation: toShort ? `‘${a.full}’ ਦਾ ਛੋਟਾ ਰੂਪ ${short} ਹੈ। ਛੱਡਿਆ ਗਿਆ ਹਿੱਸਾ ਸ਼ੁਰੂ ਵਿੱਚ ਸੀ, ਇਸ ਲਈ ਛੁੱਟ-ਮਰੋੜੀ ‘${a.short}’ ਤੋਂ ਪਹਿਲਾਂ ਲੱਗਦੀ ਹੈ।` : `${short} ਦੀ ਥਾਂ ‘${a.full}’ ਲਿਖ ਕੇ ਵਾਕ ਪੜ੍ਹੋ।\n“${a.textPa.replace("{}",a.full)}”`,
      authorityIds: [a.id],
    };
  }),
  family("F08", "CORRECTLY_PUNCTUATED_SENTENCE", "Medium", sentences.length, (i) => {
    const s = sentences[i]!;
    const task=s.id.startsWith("CP016-NOTE-")
      ? "ਸ਼ੁਰੂ ਵਿੱਚ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਕਾਇਮ ਰੱਖਦਿਆਂ ਉਸ ਤੋਂ ਬਾਅਦ ਆਉਂਦਾ ਵਾਧੂ ਵੇਰਵਾ ਬਰੈਕਟਾਂ ਵਿੱਚ ਦਿਖਾਓ।"
      :s.id.startsWith("CP016-BREAK-")
        ? "ਬੋਲਣ ਵਾਲੇ ਨੇ ਪਹਿਲੀ ਗੱਲ ਅਧੂਰੀ ਛੱਡ ਕੇ ਦੂਜੀ ਗੱਲ ਸ਼ੁਰੂ ਕੀਤੀ ਹੈ। ਸਹੀ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਵਾਲਾ ਵਾਕ ਚੁਣੋ।"
        : "ਇਸ ਵਾਕ ਵਿੱਚ ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ ਸਹੀ ਥਾਂ ਲਾ ਕੇ ਲਿਖਿਆ ਰੂਪ ਚੁਣੋ।";
    return {
      stem: `“${s.correct.replace(/\p{P}/gu," ").replace(/\s+/g," ").trim()}”\n${task}`,
      correctAnswer: s.correct, distractors: s.wrong, explanation: s.whyPa, authorityIds: [s.id],
    };
  }),
  family("F09", "TWO_STATEMENT_MARK_USE", "Hard", MARK_USES.length * 4, (i) => {
    const at = Math.floor(i/4), step = i%4+1, pattern = (i+at)%4;
    const first = MARK_USES[at]!, second = MARK_USES[(at + step) % MARK_USES.length]!;
    const firstTrue = pattern === 0 || pattern === 1, secondTrue = pattern === 0 || pattern === 2;
    const wrongFor = (u: MarkUse, shift: number) => { const m = otherMarks(u.mark); return m[(at + step + shift) % m.length]!.id; };
    return {
      stem: `ਕਥਨ 1: ${claim(firstTrue ? first.mark : wrongFor(first, 0), first)}\nਕਥਨ 2: ${claim(secondTrue ? second.mark : wrongFor(second, 3), second)}\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: VERDICTS[pattern]!, distractors: VERDICTS,
      explanation: `1. ${firstTrue?"ਸਹੀ":"ਗ਼ਲਤ"} — ${claim(first.mark, first)}\n2. ${secondTrue?"ਸਹੀ":"ਗ਼ਲਤ"} — ${claim(second.mark, second)}`, authorityIds: [first.id, second.id],
    };
  }),
  ...practice.map(([id,subtype,difficulty,rows])=>family(id,subtype,difficulty,rows.length,i=>rows[i]!)),
] as const;

export const CP016_CAPACITY = CP016_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
/** Distinct questions per family inside one batch. */
export const CP016_BATCH_LIMITS = new Map(CP016_FAMILIES
  .map((f) => [`PUN-001-CP016-${f.familyId}`, f.semanticCapacity] as const));
export const CP016_AUTHORITY_COUNT = baseSources+practiceSources+NOT_HYPHENATED.length;
