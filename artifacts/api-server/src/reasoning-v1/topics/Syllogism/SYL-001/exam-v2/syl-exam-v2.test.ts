// Re-solves every generated Syllogism question from its printed text alone.
//
// The test reads the stem and options as a student would (in English, Hindi
// and Punjabi), solves them with its own Venn-region solver, and checks that
// exactly one option is defensible and that it is the keyed answer. It also
// checks that every question type generates at every difficulty and for both
// exam profiles, that option counts match SSC (4) and banking (5) papers, and
// that Hindi and Punjabi text carries no untranslated English.
import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../../question-studio/engines/reasoning-v1-adapter";
import { generateSylExamV2Batch, SYL_EXAM_CP_IDS, SYL_EXAM_QL_IDS, SYL_EXAM_QLS } from "./index";
import { NOUNS } from "./syl-text";

type L = "en" | "hi" | "pa";
type K = "A" | "E" | "I" | "O";
interface F { k: K; x: string; y: string }
interface Parsed { facts: F[]; poss?: F }

// ---------------------------------------------------------------- nouns
const FORMS: Record<L, Map<string, string>> = { en: new Map(), hi: new Map(), pa: new Map() };
for (const n of NOUNS) {
  for (const f of n.en) FORMS.en.set(f, n.id);
  for (const f of n.hi) FORMS.hi.set(f, n.id);
  for (const f of n.pa.slice(0, 2)) FORMS.pa.set(f, n.id);
}

function split(words: string, l: L): [string, string] {
  const parts = words.trim().split(/\s+/u);
  const found: [string, string][] = [];
  for (let i = 1; i < parts.length; i++) {
    const a = FORMS[l].get(parts.slice(0, i).join(" "));
    const b = FORMS[l].get(parts.slice(i).join(" "));
    if (a && b) found.push([a, b]);
  }
  assert.equal(found.length, 1, `cannot read two classes from "${words}" (${l})`);
  return found[0]!;
}
function noun(word: string, l: L): string {
  const id = FORMS[l].get(word.trim());
  assert.ok(id, `unknown noun "${word}" (${l})`);
  return id;
}

// ---------------------------------------------------------------- sentences
const ALL_PA = "(?:ਸਾਰੇ|ਸਾਰੀਆਂ)";
type Rule = [RegExp, (m: RegExpMatchArray, l: L) => Parsed];
const two = (m: RegExpMatchArray, l: L, i = 1) => (m[i + 1] !== undefined ? [noun(m[i]!, l), noun(m[i + 1]!, l)] : split(m[i]!, l)) as [string, string];
const plain = (k: K) => (m: RegExpMatchArray, l: L): Parsed => {
  const [x, y] = two(m, l);
  return { facts: [{ k, x, y }] };
};
const poss = (k: K) => (m: RegExpMatchArray, l: L): Parsed => {
  const [x, y] = two(m, l);
  return { facts: [], poss: { k, x, y } };
};
const only = (m: RegExpMatchArray, l: L): Parsed => {
  const [x, y] = two(m, l);
  return { facts: [{ k: "A", x: y, y: x }] };
};
const few = (m: RegExpMatchArray, l: L): Parsed => {
  const [x, y] = two(m, l);
  return { facts: [{ k: "I", x, y }, { k: "O", x, y }] };
};
const RULES: Record<L, Rule[]> = {
  en: [
    [/^All (\S+) being (\S+) is a possibility$/u, poss("A")],
    [/^Some (\S+) not being (\S+) is a possibility$/u, poss("O")],
    [/^Some (\S+) being (\S+) is a possibility$/u, poss("I")],
    [/^Only a few (\S+) are (\S+)$/u, few],
    [/^Only (\S+) are (\S+)$/u, only],
    [/^Not all (\S+) are (\S+)$/u, plain("O")],
    [/^All (\S+) are (\S+)$/u, plain("A")],
    [/^No (\S+) are (\S+)$/u, plain("E")],
    [/^Some (\S+) are not (\S+)$/u, plain("O")],
    [/^Some (\S+) are (\S+)$/u, plain("I")],
  ],
  hi: [
    [/^यह संभव है कि सभी (.+) हों$/u, poss("A")],
    [/^यह संभव है कि कुछ (.+) न हों$/u, poss("O")],
    [/^यह संभव है कि कुछ (.+) हों$/u, poss("I")],
    [/^केवल कुछ (.+) हैं$/u, few],
    [/^केवल (.+) ही (.+) हैं$/u, only],
    [/^सभी (.+) नहीं हैं$/u, plain("O")],
    [/^सभी (.+) हैं$/u, plain("A")],
    [/^कोई भी (.+) नहीं है$/u, plain("E")],
    [/^कुछ (.+) नहीं हैं$/u, plain("O")],
    [/^कुछ (.+) हैं$/u, plain("I")],
  ],
  pa: [
    [new RegExp(`^ਇਹ ਸੰਭਵ ਹੈ ਕਿ ${ALL_PA} (.+) ਹੋਣ$`, "u"), poss("A")],
    [/^ਇਹ ਸੰਭਵ ਹੈ ਕਿ ਕੁਝ (.+) ਨਾ ਹੋਣ$/u, poss("O")],
    [/^ਇਹ ਸੰਭਵ ਹੈ ਕਿ ਕੁਝ (.+) ਹੋਣ$/u, poss("I")],
    [/^ਸਿਰਫ਼ ਕੁਝ (.+) ਹਨ$/u, few],
    [/^ਸਿਰਫ਼ (.+) ਹੀ (.+) ਹਨ$/u, only],
    [new RegExp(`^${ALL_PA} (.+) ਨਹੀਂ ਹਨ$`, "u"), plain("O")],
    [new RegExp(`^${ALL_PA} (.+) ਹਨ$`, "u"), plain("A")],
    [/^ਕੋਈ ਵੀ (.+) ਨਹੀਂ ਹੈ$/u, plain("E")],
    [/^ਕੁਝ (.+) ਨਹੀਂ ਹਨ$/u, plain("O")],
    [/^ਕੁਝ (.+) ਹਨ$/u, plain("I")],
  ],
};

function parse(sentence: string, l: L): Parsed {
  const s = sentence.trim().replace(/[.।]$/u, "");
  for (const [re, f] of RULES[l]) {
    const m = s.match(re);
    if (m) return f(m, l);
  }
  throw new Error(`unreadable sentence "${sentence}" (${l})`);
}

// ---------------------------------------------------------------- solver
const NEG: Record<K, K> = { A: "O", O: "A", E: "I", I: "E" };
function consistent(facts: readonly F[]): boolean {
  const names = [...new Set(facts.flatMap((f) => [f.x, f.y]))];
  const bit = (c: string) => 1 << names.indexOf(c);
  const allowed: number[] = [];
  for (let r = 1; r < 1 << names.length; r++) {
    const bad = facts.some((f) => (f.k === "A" && r & bit(f.x) && !(r & bit(f.y))) || (f.k === "E" && r & bit(f.x) && r & bit(f.y)));
    if (!bad) allowed.push(r);
  }
  if (names.some((c) => !allowed.some((r) => r & bit(c)))) return false;
  return facts.every((f) =>
    f.k === "I" ? allowed.some((r) => r & bit(f.x) && r & bit(f.y)) : f.k === "O" ? allowed.some((r) => r & bit(f.x) && !(r & bit(f.y))) : true,
  );
}
const definite = (p: readonly F[], c: F) => !consistent([...p, { ...c, k: NEG[c.k] }]);
const possible = (p: readonly F[], c: F) => consistent([...p, c]);
const opposite = (a: F, b: F) =>
  (a.k === "A" && b.k === "O" && a.x === b.x && a.y === b.y) ||
  (a.k === "O" && b.k === "A" && a.x === b.x && a.y === b.y) ||
  (((a.k === "I" && b.k === "E") || (a.k === "E" && b.k === "I")) && ((a.x === b.x && a.y === b.y) || (a.x === b.y && a.y === b.x)));

/** "follows" for one printed conclusion; possibilities of a definite fact are refused. */
function verdict(p: readonly F[], c: Parsed): "FOLLOWS" | "NOT" | "OPEN" {
  if (c.poss) {
    assert.ok(!definite(p, c.poss), "a possibility conclusion was asked about a definite fact");
    return possible(p, c.poss) ? "FOLLOWS" : "NOT";
  }
  const f = c.facts[0]!;
  return definite(p, f) ? "FOLLOWS" : possible(p, f) ? "OPEN" : "NOT";
}
function outcomeKey(follow: number[], either?: [number, number]) {
  return `${[...follow].sort().join("")}|${either ? [...either].sort().join("") : ""}`;
}
function solveCombo(p: readonly F[], concs: Parsed[]): string {
  const v = concs.map((c) => verdict(p, c));
  const follow = v.flatMap((x, i) => (x === "FOLLOWS" ? [i] : []));
  const open = v.flatMap((x, i) => (x === "OPEN" && !concs[i]!.poss ? [i] : []));
  for (let a = 0; a < open.length; a++)
    for (let b = a + 1; b < open.length; b++)
      if (opposite(concs[open[a]!]!.facts[0]!, concs[open[b]!]!.facts[0]!)) return outcomeKey(follow, [open[a]!, open[b]!]);
  return outcomeKey(follow);
}

// ---------------------------------------------------------------- answer labels
const ROMAN: Record<string, number> = { I: 0, II: 1, III: 2 };
const WORDS: Record<L, { either: RegExp; none: RegExp; all: RegExp }> = {
  en: { either: /\bEither\b|\beither\b/u, none: /^Neither|^None/u, all: /^Both|^All the/u },
  hi: { either: /या तो/u, none: /^न तो|^कोई भी/u, all: /दोनों|^सभी निष्कर्ष/u },
  pa: { either: /ਜਾਂ ਤਾਂ/u, none: /^ਨਾ ਸਿੱਟਾ|^ਕੋਈ ਵੀ/u, all: /ਦੋਵੇਂ|^ਸਾਰੇ ਸਿੱਟੇ/u },
};
function labelKey(label: string, total: number, l: L): string {
  const romans = [...label.matchAll(/(?<![A-Za-z])(III|II|I)(?![A-Za-z])/gu)].map((m) => ROMAN[m[1]!]!);
  const w = WORDS[l];
  if (w.either.test(label)) {
    if (romans.length === 2) return outcomeKey([], [romans[0]!, romans[1]!]);
    assert.equal(romans.length, 3, label);
    return outcomeKey([romans[0]!], [romans[1]!, romans[2]!]);
  }
  if (w.none.test(label)) return outcomeKey([]);
  if (w.all.test(label)) return outcomeKey([...Array(total).keys()]);
  assert.ok(romans.length >= 1, `unreadable answer "${label}"`);
  return outcomeKey(romans);
}

// ---------------------------------------------------------------- stem
function readStem(stem: string, l: L) {
  const lines = stem.split("\n");
  const stmts: (Parsed | "BLANK")[] = [];
  const concs: Parsed[] = [];
  for (const line of lines) {
    const s = line.match(/^(\d+)\. (.+)$/u);
    if (s) stmts.push(/^_+$/u.test(s[2]!) ? "BLANK" : parse(s[2]!, l));
    const c = line.match(/^(I|II|III)\. (.+)$/u);
    if (c) concs.push(parse(c[2]!, l));
  }
  return { stmts, concs };
}
const factsOf = (xs: readonly (Parsed | "BLANK")[]) => xs.flatMap((x) => (x === "BLANK" ? [] : x.facts));
const sentencesOf = (option: string, l: L) => option.split(l === "en" ? /\.\s*/u : /।\s*/u).filter((s) => s.trim());
const bothFollow = (p: F[], concs: Parsed[]) => consistent(p) && concs.every((c) => verdict(p, c) === "FOLLOWS");

// ---------------------------------------------------------------- one item
const ENGLISH_WORD = /[a-z]{2,}/u;
let checked = 0;
function check(q: Record<string, any>, expectProfile?: "SSC" | "BANKING") {
  const l = q.language as L;
  const where = `${q.qlId} ${q.difficulty} ${q.examProfile} ${l} ${q.generationSeed}`;
  const options = q.options as string[];
  assert.equal(options.length, q.examProfile === "SSC" ? 4 : 5, where);
  if (expectProfile) assert.equal(q.examProfile, expectProfile, where);
  assert.equal(new Set(options).size, options.length, `${where}: repeated option`);
  assert.equal(q.correct, q.correctIndex, where);
  assert.ok(q.correctIndex >= 0 && q.correctIndex < options.length, where);
  assert.equal(q.answer, options[q.correctIndex], where);
  for (const text of [q.stem, q.explanation, ...options]) {
    assert.ok(!/undefined|NaN|\$\{|\[object/u.test(text), `${where}: broken text`);
    if (l !== "en") assert.ok(!ENGLISH_WORD.test(text), `${where}: English left in ${l} text: ${text.match(ENGLISH_WORD)}`);
  }
  assert.ok(q.explanationSteps.length >= 2, where);

  const { stmts, concs } = readStem(q.stem, l);
  const premises = factsOf(stmts);
  let good: number[] = [];
  if (q.format === "COMBO2" || q.format === "COMBO3") {
    assert.equal(concs.length, q.format === "COMBO2" ? 2 : 3, where);
    assert.ok(consistent(premises), `${where}: statements contradict each other`);
    const key = solveCombo(premises, concs);
    good = options.flatMap((o, i) => (labelKey(o, concs.length, l) === key ? [i] : []));
    if (l === "en") {
      const v = concs.map((c) => verdict(premises, c));
      v.forEach((x, i) => {
        const r = Object.keys(ROMAN)[i];
        const says = q.explanation.includes(`Conclusion ${r} follows.`);
        assert.equal(says, x === "FOLLOWS", `${where}: explanation verdict for conclusion ${r}`);
      });
    }
  } else if (q.format === "SINGLE") {
    assert.ok(consistent(premises), where);
    good = options.flatMap((o, i) => {
      if (i === options.length - 1 && q.examProfile === "BANKING") return [];
      return verdict(premises, parse(o, l)) === "FOLLOWS" ? [i] : [];
    });
    if (q.examProfile === "BANKING" && good.length === 0) good = [options.length - 1];
  } else if (q.format === "REVERSE") {
    assert.equal(stmts.length, 0, where);
    good = options.flatMap((o, i) => (bothFollow(sentencesOf(o, l).flatMap((s) => parse(s, l).facts), concs) ? [i] : []));
  } else if (q.format === "MISSING") {
    const blank = stmts.indexOf("BLANK");
    assert.ok(blank >= 0, where);
    good = options.flatMap((o, i) => (bothFollow([...premises, ...parse(o, l).facts], concs) ? [i] : []));
  } else assert.fail(`${where}: unknown format ${q.format}`);

  assert.deepEqual(good, [q.correctIndex], `${where}: defensible options ${JSON.stringify(good)}, keyed ${q.correctIndex}\n${q.stem}\n${options.join("\n")}`);
  checked++;
}

// ---------------------------------------------------------------- sweep
const LANGS: L[] = ["en", "hi", "pa"];
const formsSeen = new Set<string>();
const answersSeen: Record<string, Set<number>> = {};
for (const qlId of SYL_EXAM_QL_IDS)
  for (const difficulty of ["Easy", "Medium", "Hard"])
    for (const exam of [undefined, "SSC CGL", "IBPS PO"] as const)
      for (const language of LANGS) {
        const res = await generateSylExamV2Batch({ packageId: "SYL-001", questionLanguageId: qlId, difficulty, language, exam, count: 4, seed: `sweep-${qlId}-${difficulty}-${exam}` });
        assert.equal(res.questions.length, 4);
        for (const q of res.questions as Record<string, any>[]) {
          assert.equal(q.qlId, qlId);
          assert.equal(q.cpId, SYL_EXAM_QLS[qlId]!.cp);
          assert.equal(q.difficulty, difficulty);
          check(q, exam ? (exam.startsWith("SSC") ? "SSC" : "BANKING") : SYL_EXAM_QLS[qlId]!.profile);
          formsSeen.add(q.format);
          (answersSeen[qlId] ??= new Set()).add(q.correctIndex);
        }
      }
assert.deepEqual([...formsSeen].sort(), ["COMBO2", "COMBO3", "MISSING", "REVERSE", "SINGLE"]);
for (const [ql, set] of Object.entries(answersSeen)) assert.ok(set.size >= 3, `${ql}: the key sits on too few option positions (${[...set]})`);

// Same seed gives the same question in every language, worded natively.
const en = await generateSylExamV2Batch({ packageId: "SYL-001", count: 20, language: "en", seed: "parity" });
const hi = await generateSylExamV2Batch({ packageId: "SYL-001", count: 20, language: "hi", seed: "parity" });
en.questions.forEach((q, i) => {
  assert.equal(q.canonicalItemId, hi.questions[i]!.canonicalItemId);
  assert.equal(q.correctIndex, hi.questions[i]!.correctIndex);
});

// The studio route: default batch opens with the four canonical types; checkpoints stay within themselves.
const broad = await reasoningV1QuestionStudioAdapter.generate({ engineId: "reasoning-v1", packageId: "SYL-001", count: 4, language: "en", seed: "route" } as any);
assert.deepEqual(broad.questions.map((q) => q.qlId), ["SYL-QL-001", "SYL-QL-003", "SYL-QL-004", "SYL-QL-008"]);
for (const q of broad.questions) check(q as any);
for (const cp of SYL_EXAM_CP_IDS) {
  const res = await reasoningV1QuestionStudioAdapter.generate({ engineId: "reasoning-v1", canonicalProblemId: cp, count: 6, language: "pa", seed: cp } as any);
  for (const q of res.questions as Record<string, any>[]) {
    assert.equal(q.cpId, cp);
    check(q);
  }
}
await assert.rejects(generateSylExamV2Batch({ packageId: "SYL-001", count: 26 }));
await assert.rejects(generateSylExamV2Batch({ packageId: "SYL-001", questionLanguageId: "SYL-QL-099" }));

console.log(JSON.stringify({ status: "PASS_SYL_001_EXAM_V2", questionTypes: SYL_EXAM_QL_IDS.length, checkpoints: SYL_EXAM_CP_IDS.length, questionsResolved: checked }, null, 2));
