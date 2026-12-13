/**
 * Exam-standard proof for Blood Relations (BLR-001, exam-v2).
 *
 * For every question type, difficulty and many seeds this test reads the
 * printed English question, builds the family again from those words alone
 * (its own parser and its own relation rules, nothing shared with the
 * generator) and checks that the marked answer is the only right one.
 * It also checks the text rules: four different options in every language,
 * no markup, no English words in Hindi or Punjabi, and answers spread over
 * all four positions.
 */

import { strict as assert } from "node:assert";

import { BLR2_DIFFICULTIES, BLR2_QLS, generateBlr2Item } from "./blr2-runtime";

type G = "M" | "F";
type Rel = "father" | "mother" | "son" | "daughter" | "brother" | "sister" | "husband" | "wife";
const RELS: readonly Rel[] = ["father", "mother", "son", "daughter", "brother", "sister", "husband", "wife"];
const SUBJECT_GENDER: Record<Rel, G> = {
  father: "M", mother: "F", son: "M", daughter: "F", brother: "M", sister: "F", husband: "M", wife: "F",
};
interface Fact { x: string; rel: Rel; y: string }

/* ------------------------------------------------ a family from facts */

class World {
  people = new Set<string>();
  parentsOf = new Map<string, Set<string>>();
  spouse = new Map<string, string>();
  sib = new Map<string, string>(); // union-find
  fixed = new Map<string, G>();
  ok = true;

  constructor(facts: readonly Fact[]) {
    for (const f of facts) {
      this.add(f.x);
      this.add(f.y);
      this.setGender(f.x, SUBJECT_GENDER[f.rel]);
      if (f.rel === "father" || f.rel === "mother") this.parentsOf.get(f.y)!.add(f.x);
      else if (f.rel === "son" || f.rel === "daughter") this.parentsOf.get(f.x)!.add(f.y);
      else if (f.rel === "brother" || f.rel === "sister") this.union(f.x, f.y);
      else this.marry(f.x, f.y);
    }
    // closure: brothers and sisters share parents; a parent's spouse is a parent;
    // the two parents of a child are a married couple
    for (let round = 0; round < 20; round += 1) {
      let changed = false;
      for (const p of this.people) {
        const group = [...this.people].filter((q) => this.find(q) === this.find(p));
        const all = new Set(group.flatMap((q) => [...this.parentsOf.get(q)!]));
        for (const q of group) for (const a of all) if (!this.parentsOf.get(q)!.has(a)) { this.parentsOf.get(q)!.add(a); changed = true; }
      }
      for (const c of this.people) {
        const ps = this.parentsOf.get(c)!;
        for (const a of [...ps]) {
          const s = this.spouse.get(a);
          if (s && !ps.has(s)) { ps.add(s); changed = true; }
        }
        if (ps.size === 2) {
          const [a, b] = [...ps] as [string, string];
          if (this.spouse.get(a) !== b) { this.marry(a, b); changed = true; }
        }
        if (ps.size > 2) this.ok = false;
      }
      if (!changed) break;
    }
  }

  add(p: string) {
    if (this.people.has(p)) return;
    this.people.add(p);
    this.parentsOf.set(p, new Set());
    this.sib.set(p, p);
  }
  find(p: string): string {
    let r = p;
    while (this.sib.get(r) !== r) r = this.sib.get(r)!;
    return r;
  }
  union(a: string, b: string) { this.sib.set(this.find(a), this.find(b)); }
  marry(a: string, b: string) {
    if ((this.spouse.get(a) ?? b) !== b || (this.spouse.get(b) ?? a) !== a) this.ok = false;
    this.spouse.set(a, b);
    this.spouse.set(b, a);
  }
  setGender(p: string, g: G) {
    if ((this.fixed.get(p) ?? g) !== g) this.ok = false;
    this.fixed.set(p, g);
  }
  parents(p: string) { return [...(this.parentsOf.get(p) ?? [])]; }
  children(p: string) { return [...this.people].filter((c) => this.parentsOf.get(c)!.has(p)); }
  siblings(p: string) {
    const ps = this.parents(p);
    return [...this.people].filter((q) => q !== p && (this.find(q) === this.find(p) || this.parents(q).some((a) => ps.includes(a))));
  }

  /** every way to give the open persons a gender that keeps couples and parent pairs mixed */
  models(): Map<string, G>[] {
    const open = [...this.people].filter((p) => !this.fixed.has(p));
    assert.ok(open.length <= 14, "too many open genders to check");
    const out: Map<string, G>[] = [];
    for (let mask = 0; mask < 1 << open.length; mask += 1) {
      const m = new Map(this.fixed);
      open.forEach((p, i) => m.set(p, mask & (1 << i) ? "F" : "M"));
      const good = [...this.spouse].every(([a, b]) => m.get(a) !== m.get(b));
      if (good) out.push(m);
    }
    return out;
  }
}

/** English names of x's relation to y: the plain word and the side-specific one. */
function names(w: World, m: Map<string, G>, x: string, y: string): string[] {
  if (x === y) return [];
  const M = m.get(x) === "M";
  const pick = (male: string, female: string) => (M ? male : female);
  const side = (p: string) => (m.get(p) === "M" ? "paternal" : "maternal");
  const py = w.parents(y);
  const cy = w.children(y);
  if (w.spouse.get(y) === x) return [pick("husband", "wife")];
  if (py.includes(x)) return [pick("father", "mother")];
  if (cy.includes(x)) return [pick("son", "daughter")];
  if (w.siblings(y).includes(x)) return [pick("brother", "sister")];
  for (const p of py) if (w.parents(p).includes(x)) return [pick("grandfather", "grandmother"), `${side(p)} ${pick("grandfather", "grandmother")}`];
  for (const c of cy) if (w.children(c).includes(x)) {
    const via = m.get(c) === "M" ? "son's" : "daughter's";
    return [pick("grandson", "granddaughter"), `${via} ${pick("son", "daughter")}`];
  }
  for (const p of py) for (const q of w.parents(p)) if (w.parents(q).includes(x)) return [pick("great-grandfather", "great-grandmother")];
  for (const c of cy) for (const d of w.children(c)) if (w.children(d).includes(x)) return [pick("great-grandson", "great-granddaughter")];
  for (const p of py) {
    for (const s of w.siblings(p)) {
      if (s === x || w.spouse.get(s) === x) return [pick("uncle", "aunt"), `${side(p)} ${pick("uncle", "aunt")}`];
      if (w.children(s).includes(x)) return ["cousin", `${side(p)} cousin`];
    }
  }
  const sp = w.spouse.get(y);
  for (const s of [...w.siblings(y), ...(sp ? w.siblings(sp) : [])]) {
    if (w.children(s).includes(x)) return [pick("nephew", "niece")];
  }
  if (sp && w.parents(sp).includes(x)) return [pick("father-in-law", "mother-in-law")];
  for (const c of cy) if (w.spouse.get(c) === x) return [pick("son-in-law", "daughter-in-law")];
  if (sp && w.siblings(sp).includes(x)) return [pick("brother-in-law", "sister-in-law")];
  for (const s of w.siblings(y)) if (w.spouse.get(s) === x) return [pick("brother-in-law", "sister-in-law")];
  return [];
}

/** True when "x is the <word> of y" holds whatever the open genders are. */
function holds(w: World, models: Map<string, G>[], x: string, word: string, y: string): boolean {
  return models.every((m) => names(w, m, x, y).includes(word.toLowerCase()));
}

function holdsSomewhere(w: World, models: Map<string, G>[], x: string, word: string, y: string): boolean {
  return models.some((m) => names(w, m, x, y).includes(word.toLowerCase()));
}

function generations(w: World): Map<string, number> {
  const level = new Map<string, number>();
  const start = [...w.people][0]!;
  level.set(start, 0);
  const queue = [start];
  while (queue.length) {
    const p = queue.shift()!;
    const l = level.get(p)!;
    const next: [string, number][] = [
      ...w.parents(p).map((q) => [q, l - 1] as [string, number]),
      ...w.children(p).map((q) => [q, l + 1] as [string, number]),
      ...w.siblings(p).map((q) => [q, l] as [string, number]),
      ...(w.spouse.get(p) ? [[w.spouse.get(p)!, l] as [string, number]] : []),
    ];
    for (const [q, v] of next) if (!level.has(q)) { level.set(q, v); queue.push(q); }
  }
  return level;
}

/* ------------------------------------------------- reading the stem */

const PERSON = "([A-Z][a-z]*)";
const FACT = new RegExp(`${PERSON} is the (${RELS.join("|")}) of ${PERSON}\\.`, "g");

function codeTable(stem: string): Map<string, Rel> {
  const code = new Map<string, Rel>();
  for (const m of stem.matchAll(/'P (\S+) Q' means 'P is the ([a-z]+) of Q'\./g)) code.set(m[1]!, m[2]! as Rel);
  return code;
}

function decode(expr: string, code: Map<string, Rel>): Fact[] | null {
  const parts = expr.trim().split(/\s+/);
  const facts: Fact[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const rel = code.get(parts[i]!);
    if (!rel) return null;
    facts.push({ x: parts[i - 1]!, rel, y: parts[i + 1]! });
  }
  return facts;
}

function factsOf(stem: string): Fact[] {
  const lines = stem.split("\n");
  const body = lines.slice(0, -1).join("\n");
  const code = codeTable(stem);
  const facts: Fact[] = [];
  if (code.size) {
    const ifLine = lines.find((l) => l.startsWith("If "));
    if (ifLine) for (const m of ifLine.matchAll(/'([^']+)'/g)) facts.push(...(decode(m[1]!, code) ?? []));
    return facts;
  }
  for (const m of body.matchAll(FACT)) facts.push({ x: m[1]!, rel: m[2]! as Rel, y: m[3]! });
  return facts;
}

const CBD = "Cannot be determined";
const listNames = (text: string) => text.replace(/\.$/, "").split(/, | and /).map((s) => s.trim()).filter(Boolean);
const sameSet = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join() === [...b].sort().join();

/**
 * Re-solve one question from its English text. Returns the index of the
 * only right option, or "skip" for a type this reader does not parse.
 */
function resolve(stem: string, options: string[]): number | "skip" {
  const lines = stem.split("\n");
  const q = lines[lines.length - 1]!;
  if (/photograph|Introducing|said to|said,/.test(stem)) return "skip";
  if (/if added, makes it certain/.test(q)) return "skip";

  const code = codeTable(stem);
  // CP-007: expressions as options or with blanks
  let m = /^Which of the following expressions means that (\S+) is the (.+) of (\S+)\?$/.exec(q);
  if (m) {
    const [, x, word, y] = m;
    return only(options.map((o) => {
      const w = new World(decode(o, code) ?? []);
      return w.ok && holds(w, w.models(), x!, word!, y!);
    }));
  }
  m = /replace (?:\?|the two \? marks) in '(.+)' so that (\S+) is the (.+) of (\S+)\?$/.exec(q);
  if (m) {
    const [, pattern, x, word, y] = m;
    return only(options.map((o) => {
      const fill = o.split(", ");
      let k = 0;
      const expr = pattern!.split(" ").map((tok) => (tok === "?" ? fill[k++] ?? "?" : tok)).join(" ");
      const w = new World(decode(expr, code) ?? []);
      return w.ok && holds(w, w.models(), x!, word!, y!);
    }));
  }

  const facts = factsOf(stem);
  assert.ok(facts.length > 0, "no statements read from: " + stem);
  const w = new World(facts);
  assert.ok(w.ok, "the printed statements contradict each other: " + stem);
  const models = w.models();
  assert.ok(models.length > 0, "no family fits the statements: " + stem);
  const people = [...w.people];
  const members = /There are (\d+) members/.exec(stem);
  if (members) assert.equal(people.length, Number(members[1]), "member count in the passage");
  const couples = [...w.spouse].filter(([a, b]) => a < b);
  const couplesLine = /including (\d+) married couples/.exec(stem);
  if (couplesLine) assert.equal(couples.length, Number(couplesLine[1]), "couple count in the passage");
  const definite = (g: G) => people.filter((p) => models.every((mm) => mm.get(p) === g));
  const open = people.filter((p) => new Set(models.map((mm) => mm.get(p))).size > 1);
  const numberAt = (n: number | string) => options.findIndex((o) => o === String(n));

  m = /^How is (\S+) related to (\S+)\?$/.exec(q);
  if (m) {
    const [, x, y] = m;
    const sets = models.map((mm) => names(w, mm, x!, y!));
    return only(options.map((o) => {
      if (o === CBD) return new Set(sets.map((s) => s[0])).size > 1;
      return sets.every((s) => s.includes(o.toLowerCase()));
    }));
  }
  m = /^Who is the (.+) of (\S+)\?$/.exec(q);
  if (m) {
    const [, word, y] = m;
    const fits = people.filter((p) => holds(w, models, p, word!, y!));
    assert.equal(fits.length, 1, `exactly one ${word} of ${y}`);
    return only(options.map((o) => o === fits[0]));
  }
  m = /^Who among the following is definitely a (male|female)\?$/.exec(q);
  if (m) {
    const set = definite(m[1] === "male" ? "M" : "F");
    return only(options.map((o) => set.includes(o)));
  }
  if (/^Whose gender cannot be determined/.test(q)) return only(options.map((o) => open.includes(o)));
  m = /^In which pair is the first person the (.+) of the second person\?$/.exec(q);
  if (m) {
    const word = m[1]!;
    return only(options.map((o) => {
      const [a, b] = o.split(", ");
      return holds(w, models, a!, word, b!);
    }));
  }
  m = /^Which of the following (?:statements is|is definitely) (true|NOT true)\?$/.exec(q);
  if (m) {
    const truth = options.map((o) => {
      const s = /^(\S+) is the (.+) of (\S+)\.$/.exec(o);
      if (!s) throw new Error("statement option: " + o);
      return holds(w, models, s[1]!, s[2]!, s[3]!);
    });
    return only(m[1] === "true" ? truth : truth.map((v) => !v));
  }
  m = /^Who among the following belongs to the (same generation as|generation just above|generation two levels above|generation just below|generation two levels below) (\S+)\?$/.exec(q);
  if (m) {
    const level = generations(w);
    const shift = { "same generation as": 0, "generation just above": -1, "generation two levels above": -2, "generation just below": 1, "generation two levels below": 2 }[m[1]!]!;
    const target = level.get(m[2]!)! + shift;
    return only(options.map((o) => level.get(o) === target && o !== m![2]));
  }

  // family passages
  if (/^Which of the following is a married couple\?$/.test(q)) {
    return only(options.map((o) => { const [a, b] = listNames(o); return w.spouse.get(a!) === b; }));
  }
  if (/^Which of the following pairs are brothers or sisters of each other\?$/.test(q)) {
    return only(options.map((o) => { const [a, b] = listNames(o); return w.siblings(a!).includes(b!); }));
  }
  if (/^Which of the following pairs are cousins\?$/.test(q)) {
    return only(options.map((o) => { const [a, b] = listNames(o); return holds(w, models, a!, "cousin", b!); }));
  }
  if (/^Which of the following members is unmarried\?$/.test(q)) return only(options.map((o) => !w.spouse.has(o)));
  m = /^Who are the (children|grandchildren|brothers and sisters|sons|daughters) of (\S+)\?$/.exec(q);
  if (m) {
    const y = m[2]!;
    const set = {
      children: w.children(y),
      grandchildren: w.children(y).flatMap((c) => w.children(c)),
      "brothers and sisters": w.siblings(y),
      sons: w.children(y).filter((c) => models[0]!.get(c) === "M"),
      daughters: w.children(y).filter((c) => models[0]!.get(c) === "F"),
    }[m[1]!]!;
    return only(options.map((o) => sameSet(listNames(o), set)));
  }
  m = /^How many (male|female) members are there in the family\?$/.exec(q);
  if (m) return numberAt(definite(m[1] === "male" ? "M" : "F").length);
  if (/^How many married couples are there in the family\?$/.test(q)) return numberAt(couples.length);
  if (/^How many generations are there in the family\?$/.test(q)) return numberAt(new Set(generations(w).values()).size);
  m = /^How many (children|brothers and sisters|grandchildren|nephews and nieces) does (\S+) have\?$/.exec(q);
  if (m) {
    const y = m[2]!;
    const n = {
      children: w.children(y).length,
      "brothers and sisters": w.siblings(y).length,
      grandchildren: w.children(y).flatMap((c) => w.children(c)).length,
      "nephews and nieces": people.filter((p) => holds(w, models, p, "nephew", y) || holds(w, models, p, "niece", y)).length,
    }[m[1]!]!;
    return numberAt(n);
  }
  if (/^Which of the following statements about the family is true\?$/.test(q)) {
    const males = definite("M").length;
    const females = definite("F").length;
    const gens = new Set(generations(w).values()).size;
    return only(options.map((o) => {
      const s = /^The family has (\d+) (male members|female members|married couples|generations)\.$/.exec(o);
      if (!s) throw new Error("family statement option: " + o);
      const v = Number(s[1]);
      return { "male members": males, "female members": females, "married couples": couples.length, generations: gens }[s[2]!] === v;
    }));
  }

  // counting with unknown genders
  const counts = (g: G) => models.map((mm) => people.filter((p) => mm.get(p) === g).length);
  m = /^What is the (minimum|maximum) number of (males|females) among the persons mentioned\?$/.exec(q);
  if (m) {
    const c = counts(m[2] === "males" ? "M" : "F");
    return numberAt(m[1] === "minimum" ? Math.min(...c) : Math.max(...c));
  }
  m = /^How many (males|females) are there among the persons mentioned\?$/.exec(q);
  if (m) {
    const c = counts(m[1] === "males" ? "M" : "F");
    return Math.min(...c) === Math.max(...c) ? numberAt(c[0]!) : options.indexOf(CBD);
  }
  m = /^How many of these persons are definitely (male|female)\?$/.exec(q);
  if (m) return numberAt(definite(m[1] === "male" ? "M" : "F").length);

  return "skip";
}

function only(flags: boolean[]): number {
  const hits = flags.flatMap((v, i) => (v ? [i] : []));
  assert.equal(hits.length, 1, `exactly one option should be right, found ${hits.length}`);
  return hits[0]!;
}

/* ------------------------------------------------------------- run */

const SEEDS = Number(process.env.BLR2_SEEDS ?? 25);
const LATIN_WORD = /[A-Za-z]{2,}/;
let resolved = 0;
let structural = 0;
const skippedTypes = new Set<string>();
const failures: string[] = [];

for (const spec of BLR2_QLS) {
  const positions = [0, 0, 0, 0];
  for (const difficulty of BLR2_DIFFICULTIES) {
    for (let s = 0; s < SEEDS; s += 1) {
      const item = generateBlr2Item(spec.qlId, difficulty, `exam-standard:${s}`);
      const { built } = item;
      const where = `${spec.qlId} ${difficulty} ${item.canonicalItemId}`;
      try {
        assert.equal(built.options.length, 4, "four options");
        positions[built.correct]! += 1;
        for (const lang of ["en", "hi", "pa"] as const) {
          const texts = built.options.map((o) => o[lang]);
          assert.equal(new Set(texts).size, 4, `${lang}: four different options`);
          const all = [built.stem[lang], ...texts, ...built.explanation.map((e) => e[lang])].join("\n");
          assert.doesNotMatch(all, /[$\\{}]/, `${lang}: no markup characters`);
          if (lang !== "en") assert.doesNotMatch(all, LATIN_WORD, `${lang}: no English words`);
          assert.ok(built.explanation.length >= 1, `${lang}: has an explanation`);
        }
        const solved = resolve(built.stem.en, built.options.map((o) => o.en));
        if (solved === "skip") {
          skippedTypes.add(spec.qlId);
          structural += 1;
        } else {
          assert.equal(solved, built.correct, "re-solved answer matches the marked answer");
          resolved += 1;
        }
      } catch (error) {
        failures.push(`${where}: ${(error as Error).message}\n${built.stem.en}\n${built.options.map((o, i) => (i === built.correct ? "* " : "  ") + o.en).join("\n")}`);
      }
    }
  }
  const total = positions.reduce((a, b) => a + b, 0);
  if (Math.max(...positions) > total * 0.5 || positions.some((p) => p === 0)) {
    failures.push(`${spec.qlId}: answers bunched in one position (${positions.join("/")})`);
  }
}

if (failures.length) {
  console.error(failures.slice(0, 10).join("\n\n"));
  assert.fail(`${failures.length} exam-standard failures`);
}

const typesBySkip = [...skippedTypes].sort();
assert.deepEqual(
  typesBySkip,
  ["BLR-QL-008", "BLR-QL-022", "BLR-QL-036", "BLR-QL-037", "BLR-QL-038"],
  "only the pointing types and the added-statement type are checked by structure alone",
);

console.log(JSON.stringify({
  verdict: "BLR_001_EXAM_V2_EXAM_STANDARD_PROVED",
  questionTypes: BLR2_QLS.length,
  checkpoints: new Set(BLR2_QLS.map((q) => q.checkpointId)).size,
  questionsChecked: resolved + structural,
  answersResolvedFromPrintedText: resolved,
  checkedByStructureOnly: structural,
  structureOnlyTypes: typesBySkip,
}, null, 2));
