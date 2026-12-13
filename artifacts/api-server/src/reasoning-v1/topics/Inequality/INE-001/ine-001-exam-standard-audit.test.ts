// INE-001 exam-standard audit.
// Re-solves every generated English question with an independent transitive-closure solver that
// reads only the printed stem and options, then checks the language rules for Hindi and Punjabi.
import assert from "node:assert/strict";

import { INE_001_PERMANENT_QL_IDS, ine001AuthorityForQl, type IneQlId } from "./ine-001-authority";
import { generateIne001Question, type IneDifficulty } from "./ine-001-runtime";

type Rel = ">" | ">=" | "=" | "<=" | "<";
type Strength = 0 | 1 | 2; // 0 nothing known, 1 at least ≥, 2 strictly >

const SIGN: Record<string, Rel> = { ">": ">", "≥": ">=", "=": "=", "≤": "<=", "<": "<" };

class Closure {
  readonly r = new Map<string, Map<string, Strength>>();
  constructor(statements: readonly string[]) {
    for (const statement of statements) {
      const tokens = statement.trim().split(/\s+/);
      for (let i = 0; i + 2 < tokens.length; i += 2) this.add(tokens[i]!, SIGN[tokens[i + 1]!]!, tokens[i + 2]!);
    }
    const letters = [...this.r.keys()];
    let changed = true;
    while (changed) {
      changed = false;
      for (const x of letters) for (const y of letters) for (const z of letters) {
        const a = this.get(x, y);
        const b = this.get(y, z);
        if (!a || !b) continue;
        const c = (a === 2 || b === 2 ? 2 : 1) as Strength;
        if (c > this.get(x, z)) { this.set(x, z, c); changed = true; }
      }
    }
    for (const x of letters) assert.notEqual(this.get(x, x), 2, "statements contradict themselves");
  }
  private set(x: string, y: string, s: Strength) {
    if (!this.r.has(x)) this.r.set(x, new Map());
    if (!this.r.has(y)) this.r.set(y, new Map());
    if (s > (this.r.get(x)!.get(y) ?? 0)) this.r.get(x)!.set(y, s);
  }
  private add(x: string, rel: Rel, y: string) {
    if (rel === ">") this.set(x, y, 2);
    else if (rel === ">=") this.set(x, y, 1);
    else if (rel === "<") this.set(y, x, 2);
    else if (rel === "<=") this.set(y, x, 1);
    else { this.set(x, y, 1); this.set(y, x, 1); }
  }
  get(x: string, y: string): Strength {
    return this.r.get(x)?.get(y) ?? 0;
  }
  possible(x: string, y: string): { gt: boolean; eq: boolean; lt: boolean } {
    return { gt: this.get(y, x) === 0, eq: this.get(x, y) < 2 && this.get(y, x) < 2, lt: this.get(x, y) === 0 };
  }
  cases(x: string, y: string): (">" | "=" | "<")[] {
    const p = this.possible(x, y);
    return [...(p.gt ? [">" as const] : []), ...(p.eq ? ["=" as const] : []), ...(p.lt ? ["<" as const] : [])];
  }
  satisfied(text: string): boolean[] {
    const [x, s, y] = text.trim().split(/\s+/);
    const rel = SIGN[s!]!;
    return this.cases(x!, y!).map((atom) => atomOk(atom, rel));
  }
  definitelyTrue(text: string): boolean { return this.satisfied(text).every(Boolean); }
  definitelyFalse(text: string): boolean { return this.satisfied(text).every((v) => !v); }
  eitherOr(a: string, b: string): boolean {
    const [ax, , ay] = a.split(/\s+/);
    const [bx, , by] = b.split(/\s+/);
    if ([ax, ay].sort().join() !== [bx, by].sort().join()) return false;
    if (this.definitelyTrue(a) || this.definitelyTrue(b)) return false;
    const bb = bx === ax ? b : flipText(b);
    const sa = this.satisfied(a);
    const sb = this.satisfied(bb);
    return sa.every((v, i) => v !== sb[i]);
  }
  relation(x: string, y: string): string {
    const cases = this.cases(x, y).join("");
    const map: Record<string, string> = { ">": ">", "<": "<", "=": "=", ">=": "≥", "=<": "≤" };
    return map[cases] ?? "none";
  }
}

function atomOk(atom: ">" | "=" | "<", rel: Rel): boolean {
  if (rel === ">") return atom === ">";
  if (rel === "<") return atom === "<";
  if (rel === "=") return atom === "=";
  if (rel === ">=") return atom !== "<";
  return atom !== ">";
}

function flipText(text: string): string {
  const [x, s, y] = text.split(/\s+/);
  const flipped: Record<string, string> = { ">": "<", "<": ">", "≥": "≤", "≤": "≥", "=": "=" };
  return `${y} ${flipped[s!]} ${x}`;
}

const TWO_LABELS = [
  "Only conclusion I is true",
  "Only conclusion II is true",
  "Either conclusion I or II is true",
  "Neither conclusion I nor II is true",
  "Both conclusions I and II are true",
];

function twoLabel(c: Closure, a: string, b: string): string {
  const ta = c.definitelyTrue(a);
  const tb = c.definitelyTrue(b);
  if (ta && tb) return TWO_LABELS[4]!;
  if (ta) return TWO_LABELS[0]!;
  if (tb) return TWO_LABELS[1]!;
  return c.eitherOr(a, b) ? TWO_LABELS[2]! : TWO_LABELS[3]!;
}

function threeLabel(c: Closure, cs: readonly string[]): string {
  const roman = ["I", "II", "III"];
  const definite = [0, 1, 2].filter((i) => c.definitelyTrue(cs[i]!));
  let either: number[] | undefined;
  for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
    if (!definite.includes(i!) && !definite.includes(j!) && c.eitherOr(cs[i!]!, cs[j!]!)) either = [i!, j!];
  }
  const names = definite.map((i) => roman[i]!);
  const join = (l: string[]) => (l.length === 1 ? l[0]! : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`);
  if (!either) {
    if (!names.length) return "None is true";
    if (names.length === 3) return "All are true";
    if (names.length === 1) return `Only ${names[0]} is true`;
    return `Only ${join(names)} are true`;
  }
  const e = `${roman[either[0]!]} or ${roman[either[1]!]}`;
  return names.length ? `Only ${join(names)} and either ${e} are true` : `Either ${e} is true`;
}

function statementsOf(stem: string): string[] {
  const line = stem.split("\n").find((l) => /^Statements?:/.test(l))!;
  return line.replace(/^Statements?:\s*/, "").split(";");
}

function conclusionsOf(stem: string): string[] {
  return stem.split("\n").filter((l) => /^(I|II|III)\. /.test(l)).map((l) => l.replace(/^(I|II|III)\.\s*/, ""));
}

function quoted(text: string): string[] {
  return [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]!);
}

function chainHolds(chain: string, conditions: readonly string[]): boolean {
  const c = new Closure([chain]);
  return conditions.every((cond) => c.definitelyTrue(cond));
}

const VERBAL: Record<string, string> = {
  "P is not smaller than Q": "≥",
  "P is not greater than Q": "≤",
  "P is neither smaller than nor equal to Q": ">",
  "P is neither greater than nor equal to Q": "<",
  "P is neither greater than nor smaller than Q": "=",
};

/** The answer an independent solver reaches from the English stem and options alone. */
function independentAnswer(qlId: IneQlId, stem: string, options: readonly string[]): string {
  if (qlId === "INE-QL-004") {
    const map = new Map<string, string>();
    for (const m of stem.matchAll(/'P (\S+) Q' means '([^']+)'\./g)) map.set(m[1]!, VERBAL[m[2]!]!);
    assert.equal(map.size, 5, "five coded definitions");
    const decode = (text: string) => text.trim().split(/\s+/).map((tok, i) => (i % 2 ? map.get(tok) ?? assert.fail("unknown code " + tok) : tok)).join(" ");
    const line = stem.split("\n").find((l) => l.startsWith("Statements:"))!;
    const statements = line.replace("Statements: ", "").split(",").map(decode);
    const c = new Closure(statements);
    const [a, b] = conclusionsOf(stem).map(decode);
    return twoLabel(c, a!, b!);
  }
  if (qlId === "INE-QL-002" || qlId === "INE-QL-003" || qlId === "INE-QL-006") {
    const c = new Closure(statementsOf(stem));
    const [a, b] = conclusionsOf(stem);
    return twoLabel(c, a!, b!);
  }
  if (qlId === "INE-QL-010") {
    const c = new Closure(statementsOf(stem));
    return threeLabel(c, conclusionsOf(stem));
  }
  if (qlId === "INE-QL-001") {
    const c = new Closure(statementsOf(stem));
    const m = stem.match(/relation between (\S+) and (\S+)\?/)!;
    const rel = c.relation(m[1]!, m[2]!);
    return rel === "none" ? "Cannot be determined" : `${m[1]} ${rel} ${m[2]}`;
  }
  if (qlId === "INE-QL-005") {
    const [, ...rest] = stem.split(", which");
    const c = new Closure(quoted(stem.split(", which")[0]!));
    const wantFalse = rest.join("").includes("definitely false");
    const hits = options.slice(0, 4).filter((o) => (wantFalse ? c.definitelyFalse(o) : c.definitelyTrue(o)));
    assert.ok(hits.length <= 1, "QL-005 has at most one qualifying expression");
    return hits[0] ?? "None of these";
  }
  if (qlId === "INE-QL-007") {
    const conditions = quoted(stem);
    const hits = options.slice(0, 4).filter((o) => chainHolds(o, conditions));
    assert.ok(hits.length <= 1, "QL-007 has at most one working expression");
    return hits[0] ?? "None of these";
  }
  if (qlId === "INE-QL-008") {
    const conditions = quoted(stem);
    const letters = stem.split("\n")[1]!.split(" ___ ");
    const hits = options.filter((o) => {
      const signs = o.split(", ");
      return chainHolds(letters.map((l, i) => (i < signs.length ? `${l} ${signs[i]}` : l)).join(" "), conditions);
    });
    assert.equal(hits.length, 1, "QL-008 has exactly one working set");
    return hits[0]!;
  }
  // QL-009
  const [expression, ...conditions] = quoted(stem);
  const hits = options.filter((o) => chainHolds(expression!.replace("?", o), conditions));
  assert.equal(hits.length, 1, "QL-009 has exactly one working symbol");
  return hits[0]!;
}

const LANGS = ["en", "hi", "pa"] as const;
const SEEDS = Array.from({ length: 40 }, (_, i) => `audit-${i}`);
const forbidden = /\$|\\\(|\\\[|\\frac|undefined|NaN|\[object|null/;
const latinWord = /[A-Za-z]{2,}/g;
const allowedLatin = new Set(["I", "II", "III"]);

let checked = 0;
const answerSpread = new Map<string, Map<number, number>>();
const difficulties = new Map<string, Set<string>>();

for (const qlId of INE_001_PERMANENT_QL_IDS) {
  const spread = new Map<number, number>();
  answerSpread.set(qlId, spread);
  const seen = new Set<string>();
  difficulties.set(qlId, seen);
  const supported = ine001AuthorityForQl(qlId).supportedDifficulties as readonly IneDifficulty[];
  for (const seed of SEEDS) {
    const difficulty = supported[SEEDS.indexOf(seed) % supported.length]!;
    const en = generateIne001Question(qlId, seed, "en", difficulty);
    assert.equal(en.difficulty, difficulty);
    seen.add(en.difficulty);
    spread.set(en.correctIndex, (spread.get(en.correctIndex) ?? 0) + 1);
    const expected = independentAnswer(qlId, en.stem, en.options);
    assert.equal(en.options[en.correctIndex], expected, `${qlId} ${seed}: independent solver disagrees\n${en.stem}\n${en.options.join(" | ")}`);
    for (const lang of LANGS) {
      const q = lang === "en" ? en : generateIne001Question(qlId, seed, lang, difficulty);
      assert.deepEqual(q, generateIne001Question(qlId, seed, lang, difficulty), "deterministic");
      assert.equal(q.correctIndex, en.correctIndex, `${qlId} ${seed} ${lang}: same answer in every language`);
      assert.equal(q.options.length, en.options.length);
      assert.equal(new Set(q.options).size, q.options.length, "unique options");
      const all = [q.stem, ...q.options, q.explanation].join("\n");
      assert.doesNotMatch(all, forbidden, `${qlId} ${lang}: forbidden token`);
      assert.ok(q.explanationSteps.length >= 2, "explanation has steps");
      const last = q.explanationSteps[q.explanationSteps.length - 1]!;
      assert.ok(last.includes(q.options[q.correctIndex]!), `${qlId} ${lang}: last step names the answer`);
      if (lang !== "en") {
        const words = (all.match(latinWord) ?? []).filter((w) => !allowedLatin.has(w));
        assert.deepEqual(words, [], `${qlId} ${lang}: English words in ${lang} text`);
      }
      // Letters are single capitals and never I, O or X (they look like numerals or symbols).
      for (const token of q.stem.match(/\b[A-Z]\b/g) ?? []) {
        assert.ok(!["O", "X"].includes(token), `${qlId}: confusing letter ${token}`);
      }
      checked += 1;
    }
  }
  for (const level of supported) assert.ok(seen.has(level), `${qlId} missing ${level}`);
}

// Answers must be spread out: no single option should win more than 60% of a QL's questions
// (QL-009's answer is a symbol, so its spread is checked too).
for (const [qlId, spread] of answerSpread) {
  const max = Math.max(...spread.values());
  assert.ok(max / SEEDS.length <= 0.6, `${qlId}: answers bunch on one option ${JSON.stringify([...spread])}`);
  assert.ok(spread.size >= 3, `${qlId}: answers use at least three options`);
}

console.log(JSON.stringify({
  status: "PASS_INE_001_EXAM_STANDARD_AUDIT",
  questionsChecked: checked,
  answerSpread: Object.fromEntries([...answerSpread].map(([k, v]) => [k, Object.fromEntries([...v].sort())])),
}, null, 2));
