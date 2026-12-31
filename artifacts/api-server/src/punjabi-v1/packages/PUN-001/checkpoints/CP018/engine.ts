import {separateInstruction} from "../presentation";
import { createRng } from "../../../../core/deterministic-rng";
import { practice, objects, caseCount } from "./practice";
import { assembleQuestion, ordinal, requireDifficulty, type QuestionDraft } from "../../../../core/assemble-question";
import type { PunjabiDifficulty } from "../../../../core/types";
import {
  AUTHORS, BANI_COUNTS, BANIS, CP018_AUTHORITY_COUNT as sourceCount, ENDINGS, GENDER_FACTS, GENDER_WORDS, KIND_COUNTS,
  KIND_GROUPS, LINES, PEOPLE, RAAG_COUNTS, type AuthorId, type CountFact, type GurbaniLine,
} from "./CP018-authorities";

type Build = (index: number) => Omit<QuestionDraft, "seed" | "difficulty" | "familyId" | "subtype">;

function family(familyId: string, subtype: string, difficulty: PunjabiDifficulty, semanticCapacity: number, build: Build) {
  return {
    familyId,
    subtype,
    targetDifficulties: [difficulty] as PunjabiDifficulty[],
    semanticCapacity,
    generate(seed: number, actual: PunjabiDifficulty) {
      requireDifficulty(actual, difficulty, `CP018 ${familyId}`);
      const i=ordinal(seed,semanticCapacity);
      // Repeated seeds for one ordinal must retain the same exclusion key.
      const q=assembleQuestion("CP018","2.0.0",{seed:i+1,difficulty,familyId,subtype,...build(i)});
      const correctIndex=createRng("CP018:"+familyId+":"+Math.floor(i/4)).shuffle([0,1,2,3])[i%4]!;
      const options=[...q.options];
      [options[q.correctIndex],options[correctIndex]]=[options[correctIndex]!,options[q.correctIndex]!];
      return {...q,stem:separateInstruction(q.stem),options,correctIndex,metadata:{...q.metadata,seed}};
    },
  };
}
const facts = (rows: readonly CountFact[]): Build => (i) => {
  const f = rows[i]!;
  return { stem: f.askPa, correctAnswer: f.answer, distractors: f.wrong, explanation: f.notePa, authorityIds: [f.id] };
};

const GURUS: readonly AuthorId[] = ["M1", "M2", "M3", "M4", "M5", "M9", "M10"];
const OTHER_WRITERS: readonly AuthorId[] = ["KABIR", "RAVIDAS", "NAMDEV", "FARID", "GURDAS"];
/** Wrong names come from the same side, so the answer does not stand out. */
const otherAuthors = (x: AuthorId) => (GURUS.includes(x) ? GURUS : OTHER_WRITERS).filter((a) => a !== x).map((a) => AUTHORS[a]);
const quote = (x: GurbaniLine) => `“${x.textPa}”`;
const credit = (x: GurbaniLine) => `${quote(x)} ${AUTHORS[x.author]} ਦੀ ਰਚਨਾ ਹੈ।` +
  (x.bani ? ` ਇਹ ਤੁਕ ‘${x.bani}’ ਵਿੱਚੋਂ ਹੈ।` : "");
const FROM_BANI = LINES.filter((x) => x.bani);
const GURU_LINES = LINES.filter((x) => GURUS.includes(x.author));
const raags = (n: number) => `${n} ਰਾਗਾਂ ਵਿੱਚ`;
const raagNote = (r: (typeof RAAG_COUNTS)[number]) => `${r.guruPa} ਦੀ ਬਾਣੀ ${raags(r.count)} ਹੈ।`;

const ORDERS = [[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1]] as const;
const SWAPS = [[1, 0, 2, 3], [0, 1, 3, 2], [3, 1, 2, 0], [0, 2, 1, 3]] as const;
const VERDICTS = ["ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ", "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ", "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ", "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ"] as const;

const ENDING_ROWS = ENDINGS.flatMap((group) => group.pairs.map((pair) => ({ group, pair })));

/** [masculine, feminine, feminine plural] ending of the sentence. */
const DOINGS = [
  ["ਕੱਲ੍ਹ ਸ਼ਹਿਰ ਗਿਆ ਸੀ", "ਕੱਲ੍ਹ ਸ਼ਹਿਰ ਗਈ ਸੀ", "ਕੱਲ੍ਹ ਸ਼ਹਿਰ ਗਈਆਂ ਸਨ"],
  ["ਵਿਹੜੇ ਵਿੱਚ ਬੈਠਾ ਹੈ", "ਵਿਹੜੇ ਵਿੱਚ ਬੈਠੀ ਹੈ", "ਵਿਹੜੇ ਵਿੱਚ ਬੈਠੀਆਂ ਹਨ"],
  ["ਅੱਜ ਜਲਦੀ ਘਰ ਜਾਵੇਗਾ", "ਅੱਜ ਜਲਦੀ ਘਰ ਜਾਵੇਗੀ", "ਅੱਜ ਜਲਦੀ ਘਰ ਜਾਣਗੀਆਂ"],
  ["ਰੋਜ਼ ਸਵੇਰੇ ਸੈਰ ਕਰਦਾ ਹੈ", "ਰੋਜ਼ ਸਵੇਰੇ ਸੈਰ ਕਰਦੀ ਹੈ", "ਰੋਜ਼ ਸਵੇਰੇ ਸੈਰ ਕਰਦੀਆਂ ਹਨ"],
] as const;
const ACTIONS = ["ਘਰ ਬੁਲਾਇਆ", "ਸਾਰੀ ਗੱਲ ਦੱਸੀ", "ਮੇਲੇ ਵਿੱਚ ਦੇਖਿਆ", "ਚਾਹ ਪਿਲਾਈ", "ਚਿੱਠੀ ਲਿਖੀ", "ਰਾਹ ਦੱਸਿਆ", "ਵਧਾਈ ਦਿੱਤੀ", "ਫ਼ੋਨ ਕੀਤਾ", "ਕਿਤਾਬ ਦਿੱਤੀ", "ਸੁਨੇਹਾ ਭੇਜਿਆ", "ਸਵਾਲ ਪੁੱਛਿਆ", "ਸਟੇਸ਼ਨ ਉੱਤੇ ਮਿਲਣ ਲਈ ਬੁਲਾਇਆ"] as const;
/** Every ordered pair of different people, where the second one is a woman in the question. */
const MEETINGS = PEOPLE.flatMap((a) => PEOPLE.filter((b) => b !== a).map((b) => ({ a, b })));
const ASK_CHANGE = ["ਵਾਕ ਦਾ ਲਿੰਗ ਬਦਲ ਕੇ ਬਣਨ ਵਾਲਾ ਸਹੀ ਵਾਕ ਕਿਹੜਾ ਹੈ?", "ਵਾਕ ਨੂੰ ਲਿੰਗ ਅਨੁਸਾਰ ਬਦਲੀਏ ਤਾਂ ਸਹੀ ਵਾਕ ਕਿਹੜਾ ਬਣੇਗਾ?"] as const;

function alternatives<T>(key:T,pool:readonly T[],seed:string){
  const rng=createRng("CP018-"+seed);
  return rng.shuffle([key,...rng.pickDistinct([...pool],3)]);
}
export const CP018_FAMILIES = [
  family("F01", "RAAG_COUNT", "Easy", RAAG_COUNTS.length * 2 + 2, (i) => {
    const r = RAAG_COUNTS[i % RAAG_COUNTS.length]!;
    if (i>=8) {
      const sorted=[...RAAG_COUNTS].sort((a,b)=>i===8?b.count-a.count:a.count-b.count);
      return {stem:`ਹੇਠ ਲਿਖੇ ਗੁਰੂ ਸਾਹਿਬਾਨ ਵਿੱਚੋਂ ਕਿਸ ਦੀ ਬਾਣੀ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਸਭ ਤੋਂ ${i===8?"ਵੱਧ":"ਘੱਟ"} ਰਾਗਾਂ ਵਿੱਚ ਦਰਜ ਹੈ?`,
        correctAnswer:sorted[0]!.guruPa,distractors:sorted.slice(1).map(x=>x.guruPa),
        explanation:sorted.map(x=>x.guruPa+" — "+x.count+" ਰਾਗ").join("। ")+"।",
        authorityIds:sorted.map(x=>x.id)};
    }
    if (i >= RAAG_COUNTS.length) return {
      stem: `ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਦੀ ਬਾਣੀ ${raags(r.count)} ਦਰਜ ਹੈ?`,
      correctAnswer: r.guruPa, distractors: RAAG_COUNTS.filter(x => x !== r).map(x => x.guruPa),
      explanation: `${raags(r.count)} ਦਰਜ ਬਾਣੀ ${r.guruPa} ਦੀ ਹੈ।`, authorityIds: [r.id],
    };
    return {
      stem: i % 2 ? `${r.guruPa} ਨੇ ਕਿੰਨੇ ਰਾਗਾਂ ਵਿੱਚ ਬਾਣੀ ਰਚੀ?` : `ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਵਿੱਚ ${r.guruPa} ਦੀ ਬਾਣੀ ਕਿੰਨੇ ਰਾਗਾਂ ਵਿੱਚ ਦਰਜ ਹੈ?`,
      correctAnswer: raags(r.count), distractors: RAAG_COUNTS.filter((x) => x !== r).map((x) => raags(x.count)),
      explanation: raagNote(r), authorityIds: [r.id],
    };
  }),
  family("F02", "BANI_COUNT", "Easy", BANI_COUNTS.length, facts(BANI_COUNTS)),
  family("F03", "LINE_TO_AUTHOR", "Medium", LINES.length, (i) => {
    const x = LINES[i]!;
    return {
      stem: [`${quote(x)} ਕਿਸ ਦੀ ਰਚਨਾ ਹੈ?`, `${quote(x)} ਤੁਕ ਕਿਸ ਨੇ ਉਚਾਰੀ ਹੈ?`, `${quote(x)} ਤੁਕ ਦੇ ਰਚਨਹਾਰ ਕੌਣ ਹਨ?`][i % 3]!,
      correctAnswer: AUTHORS[x.author], distractors: otherAuthors(x.author),
      explanation: credit(x), authorityIds: [x.id],
    };
  }),
  family("F04", "LINE_TO_BANI", "Medium", FROM_BANI.length, (i) => {
    const x = FROM_BANI[i]!;
    return {
      stem: i % 2 ? `${quote(x)} ਕਿਹੜੀ ਬਾਣੀ ਦੀ ਤੁਕ ਹੈ?` : `${quote(x)} ਤੁਕ ਕਿਸ ਬਾਣੀ ਵਿੱਚੋਂ ਹੈ?`,
      correctAnswer: x.bani!, distractors: BANIS.filter((b) => b !== x.bani),
      explanation: `${quote(x)}\nਇਹ ਤੁਕ ${AUTHORS[x.author]} ਦੀ ਰਚਨਾ ‘${x.bani}’ ਵਿੱਚੋਂ ਹੈ।`, authorityIds: [x.id],
    };
  }),
  family("F05", "AUTHOR_TO_LINE", "Medium", GURU_LINES.length, (i) => {
    const x = GURU_LINES[i]!;
    const lines=alternatives(x,GURU_LINES.filter(y=>y.author!==x.author),x.id);
    return {
      stem: `${lines.map((y,k)=>`${k+1}. ${quote(y)}`).join("\n")}\nਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਤੁਕ ${AUTHORS[x.author]} ਦੀ ਹੈ?`,
      correctAnswer: "ਤੁਕ "+(lines.indexOf(x)+1), distractors: lines.map((_,j)=>"ਤੁਕ "+(j+1)),
      explanation: `ਤੁਕ ${lines.indexOf(x)+1} — ${credit(x)}`, authorityIds: [x.id],
    };
  }),
  family("F06", "HOW_MANY_KINDS", "Easy", KIND_COUNTS.length, facts(KIND_COUNTS)),
  family("F07", "NOT_A_KIND", "Medium", KIND_GROUPS.length * 3, (i) => {
    const group = KIND_GROUPS[i % KIND_GROUPS.length]!, [answer, home] = group.outsiders[Math.floor(i / KIND_GROUPS.length)]!;
    const choices=alternatives(answer,group.kinds,"class"+i);
    return {
      stem: `${choices.join(", ")} — ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ${group.askPa} ਨਹੀਂ ਹੈ?`,
      correctAnswer: answer, distractors: choices,
      explanation: `‘${answer}’ ${home} ਦੀ ਕਿਸਮ ਹੈ।`, authorityIds: [group.id],
    };
  }),
  family("F08", "FEMININE_FORM", "Easy", GENDER_WORDS.length, (i) => {
    const w = GENDER_WORDS[i]!;
    return {
      stem: i % 2 ? `‘${w.m}’ ਸ਼ਬਦ ਦਾ ਲਿੰਗ ਬਦਲੋ।` : `‘${w.m}’ ਦਾ ਇਸਤਰੀ ਲਿੰਗ ਕੀ ਹੈ?`,
      correctAnswer: w.f, distractors: w.wrong, explanation: `‘${w.m}’ ਦਾ ਇਸਤਰੀ ਲਿੰਗ ‘${w.f}’ ਹੈ।`, authorityIds: [w.id],
    };
  }),
  family("F09", "WORD_BY_FEMININE_ENDING", "Medium", ENDING_ROWS.length, (i) => {
    const { group, pair: [m, f] } = ENDING_ROWS[i]!;
    const words=alternatives(m,ENDING_ROWS.filter(x=>x.group!==group).map(x=>x.pair[0]),"ending"+i);
    return {
      stem: `${words.join(", ")} — ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸ ਸ਼ਬਦ ਦਾ ਇਸਤਰੀ ਲਿੰਗ ${group.askPa} ਬਣਦਾ ਹੈ?`,
      correctAnswer: m, distractors: words,
      explanation: `${group.notePa} ‘${m}’ ਤੋਂ ‘${f}’ ਬਣਦਾ ਹੈ।`, authorityIds: [`CP018-END-${group.id}-${m}`],
    };
  }),
  family("F10", "GENDER_FACT", "Medium", GENDER_FACTS.length, facts(GENDER_FACTS)),
  family("F11", "SENTENCE_GENDER_CHANGE", "Medium", PEOPLE.length * DOINGS.length, (i) => {
    const p = PEOPLE[i % PEOPLE.length]!, [him, her, them] = DOINGS[Math.floor(i / PEOPLE.length)]!;
    return {
      stem: `“${p.m} ${him}।” ${ASK_CHANGE[i % 2]}`,
      correctAnswer: `${p.f} ${her}।`, distractors: [`${p.f} ${him}।`, `${p.m} ${her}।`, `${p.fPlural} ${them}।`],
      explanation: `‘${p.m}’ ਦਾ ਇਸਤਰੀ ਲਿੰਗ ‘${p.f}’ ਹੈ ਅਤੇ ਕਿਰਿਆ ਦਾ ਰੂਪ ‘${her}’ ਬਣਦਾ ਹੈ। ਵਚਨ ਇਕਵਚਨ ਹੀ ਰਹਿੰਦਾ ਹੈ।`,
      authorityIds: [`CP018-PPL-${p.m}`],
    };
  }),
  family("F12", "TWO_PERSON_GENDER_CHANGE", "Hard", MEETINGS.length * 3, (i) => {
    const { a, b } = MEETINGS[i % MEETINGS.length]!, action = ACTIONS[(i + 4 * Math.floor(i / MEETINGS.length)) % ACTIONS.length]!;
    const say = (x: string, y: string) => `${x} ਨੇ ${y} ਨੂੰ ${action}।`;
    return {
      stem: `“${say(a.m, b.f)}” ਨਾਂਵਾਂ ਦਾ ਕ੍ਰਮ ਉਹੀ ਰੱਖਦਿਆਂ ਦੋਵਾਂ ਵਿਅਕਤੀਆਂ ਦਾ ਲਿੰਗ ਬਦਲੋ।`,
      correctAnswer: say(a.f, b.m), distractors: [say(a.f, b.f), say(a.m, b.m), say(b.m, a.f)],
      explanation: `‘${a.m}’ ਦੀ ਥਾਂ ‘${a.f}’ ਅਤੇ ‘${b.f}’ ਦੀ ਥਾਂ ‘${b.m}’ ਆਵੇਗਾ। ਦੋਹਾਂ ਦਾ ਕ੍ਰਮ ਉਹੀ ਰੱਖੋ।\n“${say(a.f,b.m)}”`,
      authorityIds: [`CP018-PPL-${a.m}`, `CP018-PPL-${b.m}`],
    };
  }),
  family("F13", "MATCH_GURU_AND_RAAGS", "Hard", ORDERS.length+4, (i) => {
    if(i>=ORDERS.length){
      const k=i-ORDERS.length, target=RAAG_COUNTS[k]!;
      const shown=RAAG_COUNTS.map((r,j)=>r.guruPa+" — "+(j===k?RAAG_COUNTS[(j+1)%4]!.count:r.count));
      return {stem:shown.map((entry,j)=>(j+1)+". "+entry).join("\n")+"\nਰਾਗਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਕਿਹੜਾ ਮੇਲ ਗ਼ਲਤ ਹੈ?",
        correctAnswer:shown[k]!,distractors:shown.filter((_,j)=>j!==k),
        explanation:raagNote(target)+" ਬਾਕੀ ਤਿੰਨ ਮੇਲ ਸਹੀ ਹਨ।",authorityIds:RAAG_COUNTS.map(x=>x.id)};
    }
    const rows = ORDERS[i]!.map((k) => RAAG_COUNTS[k]!), counts = rows.map((r) => r.count);
    return {
      stem: `${rows.map((r, k) => `${k + 1}. ${r.guruPa}`).join("\n")}\nਇਹਨਾਂ ਦੀ ਬਾਣੀ ਦੇ ਰਾਗਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਸਹੀ ਕ੍ਰਮ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: counts.join(", "), distractors: SWAPS.map((s) => s.map((k) => counts[k]!).join(", ")),
      explanation: rows.map((r, k) => `${k + 1}. ${r.guruPa}: ${r.count} ਰਾਗ`).join("\n"), authorityIds: rows.map((r) => r.id),
    };
  }),
  family("F14", "TWO_STATEMENTS", "Hard", LINES.length * 4, (i) => {
    const pattern = i % 4, at = Math.floor(i / 4), x = LINES[at]!, r = RAAG_COUNTS[(at + pattern) % 4]!;
    const names = otherAuthors(x.author), wrongCount = RAAG_COUNTS.filter((y) => y !== r)[at % 3]!.count;
    const name = pattern < 2 ? AUTHORS[x.author] : names[at % names.length]!, count = pattern % 2 === 0 ? r.count : wrongCount;
    return {
      stem: `ਕਥਨ 1: ${quote(x)} ${name} ਦੀ ਰਚਨਾ ਹੈ।\nਕਥਨ 2: ${r.guruPa} ਦੀ ਬਾਣੀ ${raags(count)} ਹੈ।\nਦੋਵਾਂ ਕਥਨਾਂ ਬਾਰੇ ਸਹੀ ਵਿਕਲਪ ਕਿਹੜਾ ਹੈ?`,
      correctAnswer: VERDICTS[pattern]!, distractors: VERDICTS,
      explanation: `1. ${credit(x)}\n2. ${raagNote(r)}`, authorityIds: [x.id, r.id],
    };
  }),
  ...practice.map(([id,type,level,rows])=>family(id,type,level,rows.length,i=>rows[i]!)),
] as const;

export const CP018_CAPACITY = CP018_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
/** Distinct questions per family inside one batch. */
export const CP018_BATCH_LIMITS = new Map(CP018_FAMILIES
  .map((f) => [`PUN-001-CP018-${f.familyId}`, f.semanticCapacity] as const));
export const CP018_AUTHORITY_COUNT=sourceCount+objects.length+caseCount;
