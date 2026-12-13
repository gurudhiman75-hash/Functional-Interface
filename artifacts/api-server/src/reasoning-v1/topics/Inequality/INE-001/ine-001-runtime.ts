// INE-001 runtime (exam-standard rewrite, Dec 2026).
// Every instance is planned once from the seed (language independent), proved with the exhaustive
// order search, then written in English, Hindi and Punjabi with step-by-step explanations.
import type { IneCheckpointId, IneQlId } from "./ine-001-authority";
import { ine001AuthorityForQl } from "./ine-001-authority";
import {
  OrderSearch, derive, entails, flip, flipExpr, isEitherOr, judge, lettersOf, makeRng, pathBetween,
  pickLetters, possibleAtoms, proveJudgement, randomChain, randomCombined, randomSigns, renderChain,
  renderExpr, showRel, t,
  type Atom, type Chain, type Derived, type Expr, type Judgement, type Lang, type Rel, type Rng,
} from "./ine-001-core";
import {
  ROMAN, TWO_BOTH, TWO_EITHER, TWO_NEITHER, TWO_ONLY_I, TWO_ONLY_II,
  answerLine, cannotBeDetermined, chainList, codedDefinitionLine, codedIntro, conclusionParagraph,
  conclusionsBlock, eitherOrParagraph, noneOfThese, notEitherOrParagraph, optionCheckLine, patternKey,
  reasonText, ruleLine, statementsLine, threePatternLabel, twoConclusionOptions, whichConclusionsQuestion,
  type ThreePattern,
} from "./ine-001-text";

export type IneLanguage = Lang;
export type IneDifficulty = "Easy" | "Medium" | "Hard";

export interface GeneratedIne001Question {
  readonly qlId: IneQlId;
  readonly checkpointId: IneCheckpointId;
  readonly language: IneLanguage;
  readonly locale: "en-IN" | "hi-IN" | "pa-IN";
  readonly difficulty: IneDifficulty;
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly canonicalAnswer: string;
  readonly explanation: string;
  readonly explanationSteps: readonly string[];
  readonly proof: Readonly<{
    method: "path-solver+exhaustive-order-search";
    checkedRelations: number;
    letters: number;
    statements: number;
    eitherOr?: boolean;
  }>;
  readonly metadata: Readonly<{
    sourceBackedCore: true;
    deterministic: true;
    solverVerified: true;
    reviewOnly: true;
    contentVersion: typeof INE_001_CONTENT_VERSION;
  }>;
}

export const INE_001_CONTENT_VERSION = "INE-001-EXAM-STANDARD-20261213" as const;

interface Rendered {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly steps: readonly string[];
}

interface Plan {
  readonly difficulty: IneDifficulty;
  readonly answerKey: string;
  readonly chains: readonly Chain[];
  readonly checked: number;
  readonly eitherOr?: boolean;
  render(lang: Lang): Rendered;
}

type Builder = (rng: Rng, difficulty: IneDifficulty) => Plan;

class Retry extends Error {}

function localeFor(language: Lang): GeneratedIne001Question["locale"] {
  return language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN";
}

// ---------- proof helpers ----------

/** Judge with the learner's path method and prove the same answer by exhaustive search. */
class Prover {
  readonly search: OrderSearch;
  checked = 0;
  constructor(readonly chains: readonly Chain[]) {
    this.search = new OrderSearch(chains);
  }
  judge(expr: Expr): Judgement {
    const judgement = judge(this.chains, expr);
    proveJudgement(this.search, judgement);
    this.checked += 1;
    return judgement;
  }
  /** Either–or proved by search: neither definite, and every possible case satisfies exactly one. */
  eitherOr(a: Expr, b: Expr): boolean {
    const path = isEitherOr(this.chains, a, b);
    const bb = a.left === b.left ? b : flipExpr(b);
    const samePair = bb.left === a.left && bb.right === a.right;
    let searched = false;
    if (samePair) {
      const atoms = this.search.possible(a.left, a.right);
      const sat = atomOk;
      const neitherDefinite = !atoms.every((atom) => sat(atom, a.rel)) && !atoms.every((atom) => sat(atom, bb.rel));
      searched = neitherDefinite && atoms.every((atom) => sat(atom, a.rel) !== sat(atom, bb.rel));
    }
    if (path !== searched) throw new Error("INE-001 either–or proof mismatch.");
    this.checked += 1;
    return path;
  }
}

function atomOk(atom: Atom, rel: Rel): boolean {
  if (rel === ">") return atom === ">";
  if (rel === "<") return atom === "<";
  if (rel === "=") return atom === "=";
  if (rel === ">=") return atom !== "<";
  return atom !== ">";
}

// ---------- shared sampling ----------

function pairsWithPath(chains: readonly Chain[], minLength: number): [string, string][] {
  const letters = lettersOf(chains);
  const out: [string, string][] = [];
  for (const x of letters) for (const y of letters) {
    if (x === y) continue;
    const path = pathBetween(chains, x, y);
    if (path && path.signs.length >= minLength) out.push([x, y]);
  }
  return out;
}

const ALL_RELS: readonly Rel[] = [">", ">=", "=", "<=", "<"];

function trueRelFor(rng: Rng, derived: Derived): Rel | undefined {
  if (derived === "none") return undefined;
  if (derived === ">" && rng.chance(0.2)) return ">=";
  if (derived === "<" && rng.chance(0.2)) return "<=";
  if (derived === "=" && rng.chance(0.3)) return rng.pick([">=", "<="] as const);
  return derived;
}

/** A relation that does not follow; leans towards the traps exam setters use. */
function falseRelFor(rng: Rng, derived: Derived, hardTraps: boolean): Rel {
  const notEntailed = ALL_RELS.filter((rel) => !entails(derived, rel));
  if (derived === ">=" || derived === "<=") {
    const strictSame: Rel = derived === ">=" ? ">" : "<";
    if (rng.chance(hardTraps ? 0.65 : 0.45)) return strictSame;
    if (rng.chance(0.4)) return "=";
  }
  if (derived === "none") return rng.weighted([[">", 3], ["<", 3], [">=", 2], ["<=", 2], ["=", 1]] as const);
  return rng.pick(notEntailed);
}

interface Written { readonly expr: Expr; readonly text: string }

function write(rng: Rng, expr: Expr, flipChance = 0.3): Written {
  const shown = rng.chance(flipChance) ? flipExpr(expr) : expr;
  return { expr, text: renderExpr(shown) };
}

function pairKey(x: string, y: string): string {
  return [x, y].sort().join("");
}

interface SampleOptions {
  readonly minPath: number;
  readonly hardTraps: boolean;
  readonly usedPairs: Set<string>;
  readonly preferTurn?: boolean;
}

function sampleConclusion(rng: Rng, chains: readonly Chain[], wantTrue: boolean, options: SampleOptions): Expr {
  const pairs = pairsWithPath(chains, options.minPath).filter(([x, y]) => !options.usedPairs.has(pairKey(x, y)));
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (!pairs.length) break;
    const [x, y] = rng.pick(pairs);
    const { derived } = derive(chains, x, y);
    if (wantTrue) {
      const rel = trueRelFor(rng, derived);
      if (!rel) continue;
      options.usedPairs.add(pairKey(x, y));
      return { left: x, rel, right: y };
    }
    if (options.preferTurn && derived !== "none" && attempt < 25 && rng.chance(0.6)) continue;
    options.usedPairs.add(pairKey(x, y));
    return { left: x, rel: falseRelFor(rng, derived, options.hardTraps), right: y };
  }
  throw new Retry("no conclusion");
}

/** A complementary pair on one letter pair (either–or), or undefined when the pair is definite. */
function eitherOrPair(rng: Rng, chains: readonly Chain[], x: string, y: string): [Expr, Expr] | undefined {
  const { derived } = derive(chains, x, y);
  let pair: [Rel, Rel];
  if (derived === ">=") pair = [">", "="];
  else if (derived === "<=") pair = ["<", "="];
  else if (derived === "none") pair = rng.pick([[">", "<="], ["<", ">="]] as const) as [Rel, Rel];
  else return undefined;
  const ordered = rng.chance(0.5) ? pair : [pair[1], pair[0]];
  return [{ left: x, rel: ordered[0]!, right: y }, { left: x, rel: ordered[1]!, right: y }];
}

type TwoTarget = typeof TWO_ONLY_I | typeof TWO_ONLY_II | typeof TWO_EITHER | typeof TWO_NEITHER | typeof TWO_BOTH;

function classifyTwo(prover: Prover, a: Expr, b: Expr): { index: TwoTarget; ja: Judgement; jb: Judgement; either: boolean } {
  const ja = prover.judge(a);
  const jb = prover.judge(b);
  const ta = ja.verdict === "true";
  const tb = jb.verdict === "true";
  const either = !ta && !tb && prover.eitherOr(a, b);
  const index: TwoTarget = ta && tb ? TWO_BOTH : ta ? TWO_ONLY_I : tb ? TWO_ONLY_II : either ? TWO_EITHER : TWO_NEITHER;
  return { index, ja, jb, either };
}

const TWO_KEYS = ["ONLY_I", "ONLY_II", "EITHER_I_OR_II", "NEITHER", "BOTH"] as const;

function pickTwoTarget(rng: Rng, allowEither: boolean): TwoTarget {
  const entries: [TwoTarget, number][] = [
    [TWO_ONLY_I, 22], [TWO_ONLY_II, 22], [TWO_BOTH, 18], [TWO_NEITHER, 22],
  ];
  if (allowEither) entries.push([TWO_EITHER, 18]);
  return rng.weighted(entries);
}

/** Two conclusions whose answer is the target; conclusions on different letter pairs unless either–or. */
function planTwoConclusions(rng: Rng, chains: readonly Chain[], target: TwoTarget, opts: { minPath: number; hardTraps: boolean }): [Written, Written] {
  const usedPairs = new Set<string>();
  if (target === TWO_EITHER) {
    const pairs = rng.shuffle(pairsWithPath(chains, opts.minPath));
    for (const [x, y] of pairs) {
      const pair = eitherOrPair(rng, chains, x, y);
      if (!pair) continue;
      return [write(rng, pair[0], 0.2), write(rng, pair[1], 0.2)];
    }
    throw new Retry("no either pair");
  }
  const wantA = target === TWO_ONLY_I || target === TWO_BOTH;
  const wantB = target === TWO_ONLY_II || target === TWO_BOTH;
  const a = sampleConclusion(rng, chains, wantA, { ...opts, usedPairs, preferTurn: !wantA && opts.hardTraps });
  const b = sampleConclusion(rng, chains, wantB, { ...opts, usedPairs, preferTurn: !wantB && opts.hardTraps });
  return [write(rng, a), write(rng, b)];
}

function twoConclusionSteps(lang: Lang, written: readonly [Written, Written], result: ReturnType<typeof classifyTwo>, chains: readonly Chain[], preface: readonly string[] = []): string[] {
  const steps = [...preface, ruleLine(lang)];
  steps.push(conclusionParagraph(lang, 0, result.ja, written[0].text));
  steps.push(conclusionParagraph(lang, 1, result.jb, written[1].text));
  const a = written[0].expr;
  const b = written[1].expr;
  const sameLetters = pairKey(a.left, a.right) === pairKey(b.left, b.right);
  if (result.either) {
    const bb = b.left === a.left ? b : flipExpr(b);
    const { derived } = derive(chains, a.left, a.right);
    steps.push(eitherOrParagraph(lang, ["I", "II"], a, bb, derived));
  } else if (sameLetters && result.ja.verdict !== "true" && result.jb.verdict !== "true") {
    const bb = b.left === a.left ? b : flipExpr(b);
    const { derived } = derive(chains, a.left, a.right);
    const missing = possibleAtoms(derived).find((atom) => !atomOk(atom, a.rel) && !atomOk(atom, bb.rel));
    if (missing) steps.push(notEitherOrParagraph(lang, ["I", "II"], a.left, a.right, missing));
  }
  return steps;
}

function finish(steps: string[], lang: Lang, options: readonly string[], correctIndex: number): string[] {
  return [...steps, answerLine(lang, options[correctIndex]!)];
}

// ---------- QL-001: relation between two letters ----------

const RELATION_ORDER: readonly Rel[] = [">", ">=", "=", "<=", "<"];

const ql001: Builder = (rng, difficulty) => {
  const chains = difficulty === "Easy"
    ? [randomChain(rng, pickLetters(rng, rng.pick([4, 5])))]
    : rng.chance(0.5) ? [randomChain(rng, pickLetters(rng, 6))] : randomCombined(rng, [4, 3]);
  const wantClass = rng.weighted([["strict", 35], ["weak", 25], ["equal", 10], ["none", 30]] as const);
  const pairs = rng.shuffle(pairsWithPath(chains, 2));
  const fits = (d: Derived) => wantClass === "strict" ? d === ">" || d === "<"
    : wantClass === "weak" ? d === ">=" || d === "<=" : wantClass === "equal" ? d === "=" : d === "none";
  const found = pairs.find(([x, y]) => fits(derive(chains, x, y).derived));
  if (!found) throw new Retry("class not present");
  const [x, y] = found;
  const prover = new Prover(chains);
  const { derived } = derive(chains, x, y);
  const judgement = prover.judge({ left: x, rel: derived === "none" ? ">" : derived, right: y });
  // Options never offer a second relation that is also true (e.g. ≥ beside a definite >).
  const wrong = RELATION_ORDER.filter((rel) => rel !== derived && !entails(derived, rel));
  const chosen = derived === "none" ? rng.shuffle(wrong).slice(0, 3) : [derived as Rel, ...rng.shuffle(wrong).slice(0, 2)];
  const rels = RELATION_ORDER.filter((rel) => chosen.includes(rel));
  return {
    difficulty,
    chains,
    answerKey: derived === "none" ? "CANNOT_BE_DETERMINED" : `${x} ${showRel(derived)} ${y}`,
    checked: prover.checked,
    render(lang) {
      const options = [...rels.map((rel) => `${x} ${showRel(rel)} ${y}`), cannotBeDetermined(lang)];
      const correctIndex = derived === "none" ? options.length - 1 : rels.indexOf(derived as Rel);
      const stem = [
        statementsLine(lang, chains),
        t(lang,
          `Which of the following shows the correct relation between ${x} and ${y}?`,
          `${x} और ${y} के बीच सही संबंध कौन-सा है?`,
          `${x} ਅਤੇ ${y} ਵਿਚਕਾਰ ਸਹੀ ਸੰਬੰਧ ਕਿਹੜਾ ਹੈ?`),
      ].join("\n");
      const close = derived === "none"
        ? t(lang, `So the relation between ${x} and ${y} cannot be determined.`, `अतः ${x} और ${y} के बीच संबंध निर्धारित नहीं किया जा सकता।`, `ਇਸ ਲਈ ${x} ਅਤੇ ${y} ਵਿਚਕਾਰ ਸੰਬੰਧ ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`)
        : t(lang, `So the relation is ${x} ${showRel(derived)} ${y}.`, `अतः संबंध ${x} ${showRel(derived)} ${y} है।`, `ਇਸ ਲਈ ਸੰਬੰਧ ${x} ${showRel(derived)} ${y} ਹੈ।`);
      const steps = [ruleLine(lang), `${reasonText(lang, judgement)} ${close}`];
      return { stem, options, correctIndex, steps: finish(steps, lang, options, correctIndex) };
    },
  };
};

// ---------- QL-002 / QL-006: two conclusions (single or combined statements) ----------

function twoConclusionPlan(rng: Rng, difficulty: IneDifficulty, chains: readonly Chain[], allowEither: boolean, hardTraps: boolean, minPath: number): Plan {
  const target = pickTwoTarget(rng, allowEither);
  const written = planTwoConclusions(rng, chains, target, { minPath, hardTraps });
  const prover = new Prover(chains);
  const result = classifyTwo(prover, written[0].expr, written[1].expr);
  if (result.index !== target) throw new Retry("target missed");
  return {
    difficulty,
    chains,
    answerKey: TWO_KEYS[target],
    checked: prover.checked,
    eitherOr: result.either,
    render(lang) {
      const options = twoConclusionOptions(lang);
      const stem = [
        statementsLine(lang, chains),
        conclusionsBlock(lang, written.map((w) => w.text)),
        whichConclusionsQuestion(lang),
      ].join("\n");
      const steps = twoConclusionSteps(lang, written, result, chains);
      return { stem, options, correctIndex: target, steps: finish(steps, lang, options, target) };
    },
  };
}

const ql002: Builder = (rng, difficulty) => {
  const size = difficulty === "Easy" ? 5 : difficulty === "Medium" ? 6 : 7;
  const chains = [randomChain(rng, pickLetters(rng, size))];
  return twoConclusionPlan(rng, difficulty, chains, difficulty !== "Easy", difficulty === "Hard", difficulty === "Easy" ? 2 : 2);
};

const ql006: Builder = (rng, difficulty) => {
  const sizes = difficulty === "Hard" ? rng.pick([[4, 3, 3], [3, 4, 3]]) : rng.pick([[4, 3], [3, 4], [4, 4]]);
  const chains = randomCombined(rng, sizes);
  return twoConclusionPlan(rng, difficulty, chains, true, difficulty === "Hard", 2);
};

// ---------- QL-003: either–or ----------

const ql003: Builder = (rng, difficulty) => {
  const chains = difficulty === "Hard" ? randomCombined(rng, rng.pick([[4, 3], [3, 4]])) : [randomChain(rng, pickLetters(rng, rng.pick([5, 6])))];
  const pairs = rng.shuffle(pairsWithPath(chains, 2));
  const mode = rng.weighted([["either", 50], ["gap", 25], ["one", 25]] as const);
  let a: Expr | undefined;
  let b: Expr | undefined;
  for (const [x, y] of pairs) {
    const { derived } = derive(chains, x, y);
    if (mode === "either") {
      const pair = eitherOrPair(rng, chains, x, y);
      if (pair) { [a, b] = pair; break; }
    } else if (mode === "gap") {
      // Same letters, neither definite, but a case is left uncovered: answer is "neither".
      let rels: [Rel, Rel] | undefined;
      if (derived === "none") rels = rng.pick([[">", "<"], [">=", "="], ["<=", "="]] as const) as [Rel, Rel];
      else if (derived === ">=") rels = rng.pick([[">", "<"], ["=", "<"]] as const) as [Rel, Rel];
      else if (derived === "<=") rels = rng.pick([["<", ">"], ["=", ">"]] as const) as [Rel, Rel];
      if (rels) { a = { left: x, rel: rels[0], right: y }; b = { left: x, rel: rels[1], right: y }; break; }
    } else if (derived === ">=" || derived === "<=") {
      // One of the pair is definite (the ≥ itself), the other is the strict trap.
      const strictRel: Rel = derived === ">=" ? ">" : "<";
      [a, b] = rng.shuffle([{ left: x, rel: derived, right: y }, { left: x, rel: strictRel, right: y }]);
      break;
    }
  }
  if (!a || !b) throw new Retry("no pair for mode");
  if (rng.chance(0.5)) [a, b] = [b, a];
  const written: [Written, Written] = [write(rng, a, 0.2), write(rng, b, 0.2)];
  const prover = new Prover(chains);
  const result = classifyTwo(prover, a, b);
  const expected = mode === "either" ? TWO_EITHER : mode === "gap" ? TWO_NEITHER : undefined;
  if (expected !== undefined && result.index !== expected) throw new Retry("either mode missed");
  if (mode === "one" && result.index !== TWO_ONLY_I && result.index !== TWO_ONLY_II) throw new Retry("one mode missed");
  return {
    difficulty,
    chains,
    answerKey: TWO_KEYS[result.index],
    checked: prover.checked,
    eitherOr: result.either,
    render(lang) {
      const options = twoConclusionOptions(lang);
      const stem = [statementsLine(lang, chains), conclusionsBlock(lang, written.map((w) => w.text)), whichConclusionsQuestion(lang)].join("\n");
      const steps = twoConclusionSteps(lang, written, result, chains);
      return { stem, options, correctIndex: result.index, steps: finish(steps, lang, options, result.index) };
    },
  };
};

// ---------- QL-004: coded inequality ----------

const CODE_TOKENS = ["@", "#", "&", "%", "★", "©"] as const;

const ql004: Builder = (rng, difficulty) => {
  const exclude = ["P", "Q"]; // the definitions use P and Q
  const chains = difficulty === "Hard"
    ? randomCombined(rng, rng.pick([[4, 3], [3, 4]]), exclude)
    : [randomChain(rng, pickLetters(rng, 5, exclude))];
  const tokens = rng.shuffle(CODE_TOKENS).slice(0, 5);
  const rels = rng.shuffle(ALL_RELS);
  const tokenFor = new Map<Rel, string>(rels.map((rel, i) => [rel, tokens[i]!]));
  const definitionOrder = rng.shuffle(ALL_RELS);
  const target = pickTwoTarget(rng, true);
  const written = planTwoConclusions(rng, chains, target, { minPath: 2, hardTraps: difficulty === "Hard" });
  const prover = new Prover(chains);
  const result = classifyTwo(prover, written[0].expr, written[1].expr);
  if (result.index !== target) throw new Retry("coded target missed");
  const code = (text: string) => text.replace(/ (≥|≤|>|<|=) /g, (_, sign: string) => {
    const rel: Rel = sign === "≥" ? ">=" : sign === "≤" ? "<=" : (sign as Rel);
    return ` ${tokenFor.get(rel)} `;
  });
  const codedStatements = chains.flatMap((chain) => chain.signs.map((sign, i) => `${chain.letters[i]} ${tokenFor.get(sign)} ${chain.letters[i + 1]}`)).join(", ");
  const codedConclusions = written.map((w) => code(w.text));
  return {
    difficulty,
    chains,
    answerKey: TWO_KEYS[target],
    checked: prover.checked,
    eitherOr: result.either,
    render(lang) {
      const options = twoConclusionOptions(lang);
      const definitionLines = definitionOrder.map((rel) => codedDefinitionLine(lang, tokenFor.get(rel)!, rel));
      const stem = [
        codedIntro(lang, definitionOrder.map((rel) => tokenFor.get(rel)!)),
        ...definitionLines,
        t(lang, `Statements: ${codedStatements}`, `कथन: ${codedStatements}`, `ਕਥਨ: ${codedStatements}`),
        conclusionsBlock(lang, codedConclusions),
        whichConclusionsQuestion(lang),
      ].join("\n");
      const decodeList = definitionOrder.map((rel) => t(lang,
        `${tokenFor.get(rel)} stands for ${showRel(rel)}`,
        `${tokenFor.get(rel)} का अर्थ ${showRel(rel)}`,
        `${tokenFor.get(rel)} ਦਾ ਅਰਥ ${showRel(rel)}`)).join(", ");
      const decoded = chainList(chains);
      const preface = [
        t(lang, `First decode the symbols: ${decodeList}.`, `पहले चिह्नों को बदलें: ${decodeList}।`, `ਪਹਿਲਾਂ ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਬਦਲੋ: ${decodeList}।`),
        t(lang,
          `The statements become: ${decoded}. The conclusions become: I. ${written[0].text}  II. ${written[1].text}`,
          `कथन बनते हैं: ${decoded}। निष्कर्ष बनते हैं: I. ${written[0].text}  II. ${written[1].text}`,
          `ਕਥਨ ਬਣਦੇ ਹਨ: ${decoded}। ਸਿੱਟੇ ਬਣਦੇ ਹਨ: I. ${written[0].text}  II. ${written[1].text}`),
      ];
      const steps = twoConclusionSteps(lang, written, result, chains, preface);
      return { stem, options, correctIndex: target, steps: finish(steps, lang, options, target) };
    },
  };
};

// ---------- QL-005: which expression is definitely true / definitely false ----------

function exprKey(expr: Expr): string {
  return expr.left < expr.right ? `${expr.left}${expr.rel}${expr.right}` : `${expr.right}${flip(expr.rel)}${expr.left}`;
}

const ql005: Builder = (rng, difficulty) => {
  const chains = difficulty === "Easy"
    ? [randomChain(rng, pickLetters(rng, 5))]
    : rng.chance(0.5) ? [randomChain(rng, pickLetters(rng, rng.pick([6, 7])))] : randomCombined(rng, [4, 3]);
  const mode = rng.chance(0.7) ? "true" : "false";
  const answerNone = mode === "true" && rng.chance(0.15);
  const pairs = pairsWithPath(chains, 2);
  const prover = new Prover(chains);
  const picked: Judgement[] = [];
  const keys = new Set<string>();
  const add = (judgement: Judgement) => {
    const key = exprKey(judgement.expr);
    const pair = pairKey(judgement.expr.left, judgement.expr.right);
    if (keys.has(key) || picked.some((p) => pairKey(p.expr.left, p.expr.right) === pair)) return false;
    keys.add(key);
    picked.push(judgement);
    return true;
  };
  const wantCorrect = !answerNone;
  for (let attempt = 0; attempt < 200 && picked.length < 4; attempt += 1) {
    const [x, y] = rng.pick(pairs);
    const { derived } = derive(chains, x, y);
    const needCorrect = wantCorrect && picked.length === 0;
    let rel: Rel;
    if (mode === "true") {
      if (needCorrect) {
        const r = trueRelFor(rng, derived);
        if (!r) continue;
        rel = r;
      } else rel = falseRelFor(rng, derived, difficulty !== "Easy");
    } else {
      const contradicted = ALL_RELS.filter((r) => !entails(derived, r) && possibleAtoms(derived).every((atom) => !atomOk(atom, r)));
      if (needCorrect) {
        if (!contradicted.length) continue;
        rel = rng.pick(contradicted);
      } else {
        const others = ALL_RELS.filter((r) => !contradicted.includes(r));
        rel = rng.pick(others);
      }
    }
    const judgement = prover.judge(rng.chance(0.3) ? flipExpr({ left: x, rel, right: y }) : { left: x, rel, right: y });
    const isCorrect = mode === "true" ? judgement.verdict === "true" : judgement.verdict === "false";
    if (needCorrect !== isCorrect) continue;
    add(judgement);
  }
  if (picked.length < 4) throw new Retry("not enough options");
  const correctJudgement = answerNone ? undefined : picked[0];
  const order = rng.shuffle(picked);
  // Variety: at least one option must be a non-trivial trap (weak link or opposite signs).
  if (!order.some((j) => j.verdict === "unknown")) throw new Retry("no trap option");
  return {
    difficulty,
    chains,
    answerKey: correctJudgement ? renderExpr(correctJudgement.expr) : "NONE",
    checked: prover.checked,
    render(lang) {
      const options = [...order.map((j) => renderExpr(j.expr)), noneOfThese(lang)];
      const correctIndex = correctJudgement ? order.indexOf(correctJudgement) : 4;
      const quoted = chains.map((chain) => `'${renderChain(chain)}'`);
      const ifPart = quoted.length > 1
        ? t(lang, `If the expressions ${quoted.join(" and ")} are true`, `यदि व्यंजक ${quoted.join(" और ")} सत्य हैं`, `ਜੇ ਵਿਅੰਜਕ ${quoted.join(" ਅਤੇ ")} ਸਹੀ ਹਨ`)
        : t(lang, `If the expression ${quoted[0]} is true`, `यदि व्यंजक ${quoted[0]} सत्य है`, `ਜੇ ਵਿਅੰਜਕ ${quoted[0]} ਸਹੀ ਹੈ`);
      const stem = mode === "true"
        ? t(lang, `${ifPart}, which of the following is definitely true?`, `${ifPart}, तो निम्नलिखित में से कौन-सा निश्चित रूप से सत्य है?`, `${ifPart}, ਤਾਂ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ?`)
        : t(lang, `${ifPart}, which of the following is definitely false?`, `${ifPart}, तो निम्नलिखित में से कौन-सा निश्चित रूप से असत्य है?`, `${ifPart}, ਤਾਂ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਗ਼ਲਤ ਹੈ?`);
      const steps = [ruleLine(lang), t(lang, "Check each option:", "हर विकल्प जाँचें:", "ਹਰ ਵਿਕਲਪ ਜਾਂਚੋ:") + "\n" + order.map((j) => optionCheckLine(lang, j)).join("\n")];
      if (!correctJudgement) {
        steps.push(t(lang, "None of the four expressions is definitely true.", "चारों में से कोई भी व्यंजक निश्चित रूप से सत्य नहीं है।", "ਚਾਰਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਵਿਅੰਜਕ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਨਹੀਂ ਹੈ।"));
      }
      return { stem, options, correctIndex, steps: finish(steps, lang, options, correctIndex) };
    },
  };
};

// ---------- QL-007: which expression makes the given relation(s) definitely true ----------

function conditionText(lang: Lang, conditions: readonly Expr[]): string {
  const q = conditions.map((c) => `'${renderExpr(c)}'`);
  return q.length === 1 ? q[0]! : t(lang, `${q[0]} and ${q[1]}`, `${q[0]} और ${q[1]}`, `${q[0]} ਅਤੇ ${q[1]}`);
}

function worksLine(lang: Lang, works: boolean, plural: boolean): string {
  if (works) {
    return plural
      ? t(lang, "This meets both conditions.", "यह दोनों शर्तें पूरी करता है।", "ਇਹ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦਾ ਹੈ।")
      : t(lang, "This meets the condition.", "यह शर्त पूरी करता है।", "ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦਾ ਹੈ।");
  }
  return t(lang, "This does not meet the condition.", "यह शर्त पूरी नहीं करता।", "ਇਹ ਸ਼ਰਤ ਪੂਰੀ ਨਹੀਂ ਕਰਦਾ।");
}

interface Candidate {
  readonly chains: readonly Chain[];
  readonly judgements: readonly Judgement[];
  readonly works: boolean;
}

function evaluate(chains: readonly Chain[], conditions: readonly Expr[]): Candidate {
  const prover = new Prover(chains);
  const judgements = conditions.map((c) => prover.judge(c));
  return { chains, judgements, works: judgements.every((j) => j.verdict === "true") };
}

function candidateLines(lang: Lang, candidate: Candidate, plural: boolean): string {
  const failing = candidate.judgements.find((j) => j.verdict !== "true");
  const shown = candidate.works ? candidate.judgements : [failing!];
  return `${shown.map((j) => reasonText(lang, j)).join(" ")} ${worksLine(lang, candidate.works, plural)}`;
}

function conditionsFor(rng: Rng, letters: readonly string[], count: number): Expr[] {
  const pool = rng.shuffle(letters);
  const rels: readonly Rel[] = [">", "<", ">=", "<=", ">", "<"];
  const first: Expr = { left: pool[0]!, rel: rng.pick(rels), right: pool[1]! };
  if (count === 1) return [first];
  return [first, { left: pool[2]!, rel: rng.pick(rels), right: pool[3]! }];
}

function mutate(rng: Rng, chain: Chain): Chain {
  const letters = [...chain.letters];
  const signs = [...chain.signs];
  if (rng.chance(0.55)) {
    const i = rng.int(signs.length);
    signs[i] = rng.pick(ALL_RELS.filter((rel) => rel !== signs[i]));
  } else {
    const i = rng.int(letters.length);
    let j = rng.int(letters.length);
    if (j === i) j = (i + 1) % letters.length;
    [letters[i], letters[j]] = [letters[j]!, letters[i]!];
  }
  if (rng.chance(0.3)) {
    const i = rng.int(signs.length);
    signs[i] = rng.pick(ALL_RELS);
  }
  if (!signs.some((sign) => sign !== "=")) signs[0] = ">";
  return { letters, signs };
}

const ql007: Builder = (rng, difficulty) => {
  const size = difficulty === "Hard" ? 6 : 5;
  const letters = pickLetters(rng, size);
  const conditions = conditionsFor(rng, letters, difficulty === "Hard" ? 2 : 1);
  let good: Candidate | undefined;
  for (let attempt = 0; attempt < 400 && !good; attempt += 1) {
    const chain: Chain = { letters: rng.shuffle(letters), signs: randomSigns(rng, size - 1) };
    const paths = conditions.map((c) => pathBetween([chain], c.left, c.right)!);
    if (paths.some((p) => p.signs.length < 2)) continue;
    const candidate = evaluate([chain], conditions);
    if (candidate.works) good = candidate;
  }
  if (!good) throw new Retry("no good expression");
  const answerNone = rng.chance(0.15);
  const bad: Candidate[] = [];
  const seen = new Set([renderChain(good.chains[0]!)]);
  for (let attempt = 0; attempt < 400 && bad.length < (answerNone ? 4 : 3); attempt += 1) {
    const chain = mutate(rng, good.chains[0]!);
    const key = renderChain(chain);
    if (seen.has(key)) continue;
    const candidate = evaluate([chain], conditions);
    if (candidate.works) continue;
    seen.add(key);
    bad.push(candidate);
  }
  if (bad.length < (answerNone ? 4 : 3)) throw new Retry("not enough wrong expressions");
  const shown = rng.shuffle(answerNone ? bad : [good, ...bad]);
  const checked = shown.reduce((sum, c) => sum + c.judgements.length, 0);
  const plural = conditions.length > 1;
  return {
    difficulty,
    chains: good.chains,
    answerKey: answerNone ? "NONE" : renderChain(good.chains[0]!),
    checked,
    render(lang) {
      const options = [...shown.map((c) => renderChain(c.chains[0]!)), noneOfThese(lang)];
      const correctIndex = answerNone ? 4 : shown.indexOf(good!);
      const cond = conditionText(lang, conditions);
      const stem = plural
        ? t(lang, `In which of the following expressions are ${cond} both definitely true?`,
          `निम्नलिखित में से किस व्यंजक में ${cond} दोनों निश्चित रूप से सत्य हैं?`,
          `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਵਿਅੰਜਕ ਵਿੱਚ ${cond} ਦੋਵੇਂ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹਨ?`)
        : t(lang, `In which of the following expressions is ${cond} definitely true?`,
          `निम्नलिखित में से किस व्यंजक में ${cond} निश्चित रूप से सत्य है?`,
          `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਵਿਅੰਜਕ ਵਿੱਚ ${cond} ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ?`);
      const lines = shown.map((c) => `${t(lang, "Option", "विकल्प", "ਵਿਕਲਪ")} ${renderChain(c.chains[0]!)}: ${candidateLines(lang, c, plural)}`);
      const steps = [ruleLine(lang), lines.join("\n")];
      if (answerNone) {
        steps.push(t(lang, "None of the four expressions works.", "चारों में से कोई भी व्यंजक शर्त पूरी नहीं करता।", "ਚਾਰਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਵਿਅੰਜਕ ਸ਼ਰਤ ਪੂਰੀ ਨਹੀਂ ਕਰਦਾ।"));
      }
      return { stem, options, correctIndex, steps: finish(steps, lang, options, correctIndex) };
    },
  };
};

// ---------- QL-008: symbols for the blanks ----------

function allSignTuples(length: number): Rel[][] {
  let out: Rel[][] = [[]];
  for (let i = 0; i < length; i += 1) out = out.flatMap((tuple) => ALL_RELS.map((rel) => [...tuple, rel]));
  return out.filter((tuple) => !tuple.every((rel) => rel === "="));
}

function tupleText(tuple: readonly Rel[]): string {
  return tuple.map(showRel).join(", ");
}

const ql008: Builder = (rng, difficulty) => {
  const size = difficulty === "Hard" ? 5 : 4;
  const letters = pickLetters(rng, size);
  const conditions: Expr[] = [];
  const firstLeft = rng.pick([0, 1]);
  const firstRight = size - 1 - rng.pick([0, size > 4 ? 1 : 0]);
  const strictish: readonly Rel[] = [">", "<", ">=", "<="];
  conditions.push(rng.chance(0.5)
    ? { left: letters[firstLeft]!, rel: rng.pick(strictish), right: letters[firstRight]! }
    : { left: letters[firstRight]!, rel: rng.pick(strictish), right: letters[firstLeft]! });
  if (difficulty === "Hard") {
    const used = new Set([conditions[0]!.left, conditions[0]!.right]);
    const rest = letters.filter((letter) => !used.has(letter));
    const other = rng.pick(rest);
    const partner = rng.pick(letters.filter((letter) => letter !== other && Math.abs(letters.indexOf(letter) - letters.indexOf(other)) >= 2));
    conditions.push({ left: other, rel: rng.pick([...strictish, "="] as const), right: partner });
  }
  const tuples = allSignTuples(size - 1);
  const results = tuples.map((tuple) => ({ tuple, works: evaluateFast([{ letters, signs: tuple }], conditions) }));
  const working = results.filter((r) => r.works);
  if (!working.length || working.length > tuples.length * 0.35) throw new Retry("blanks too easy or impossible");
  const correct = rng.pick(working).tuple;
  const distance = (a: readonly Rel[], b: readonly Rel[]) => a.reduce((sum, rel, i) => sum + (rel === b[i] ? 0 : 1), 0);
  const near = rng.shuffle(results.filter((r) => !r.works && distance(r.tuple, correct) <= 2));
  const far = rng.shuffle(results.filter((r) => !r.works && distance(r.tuple, correct) > 2));
  const wrong = [...near.slice(0, 3), ...far].slice(0, 4).map((r) => r.tuple);
  if (wrong.length < 4) throw new Retry("not enough wrong tuples");
  const shown = rng.shuffle([correct, ...wrong]);
  const candidates = shown.map((tuple) => evaluate([{ letters, signs: tuple }], conditions));
  const plural = conditions.length > 1;
  return {
    difficulty,
    chains: [{ letters, signs: correct }],
    answerKey: tupleText(correct),
    checked: candidates.reduce((sum, c) => sum + c.judgements.length, 0),
    render(lang) {
      const options = shown.map(tupleText);
      const correctIndex = shown.indexOf(correct);
      const blanks = letters.join(" ___ ");
      const cond = conditionText(lang, conditions);
      const stem = [
        plural
          ? t(lang,
            `Which of the following sets of symbols should be placed in the blanks (in the same order from left to right) so that ${cond} are both definitely true?`,
            `निम्नलिखित में से चिह्नों का कौन-सा समूह रिक्त स्थानों में (बाएँ से दाएँ उसी क्रम में) रखा जाए, ताकि ${cond} दोनों निश्चित रूप से सत्य हों?`,
            `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਚਿੰਨ੍ਹਾਂ ਦਾ ਕਿਹੜਾ ਸਮੂਹ ਖਾਲੀ ਥਾਵਾਂ ਵਿੱਚ (ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ) ਰੱਖਿਆ ਜਾਵੇ, ਤਾਂ ਜੋ ${cond} ਦੋਵੇਂ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੋਣ?`)
          : t(lang,
            `Which of the following sets of symbols should be placed in the blanks (in the same order from left to right) so that ${cond} is definitely true?`,
            `निम्नलिखित में से चिह्नों का कौन-सा समूह रिक्त स्थानों में (बाएँ से दाएँ उसी क्रम में) रखा जाए, ताकि ${cond} निश्चित रूप से सत्य हो?`,
            `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਚਿੰਨ੍ਹਾਂ ਦਾ ਕਿਹੜਾ ਸਮੂਹ ਖਾਲੀ ਥਾਵਾਂ ਵਿੱਚ (ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ) ਰੱਖਿਆ ਜਾਵੇ, ਤਾਂ ਜੋ ${cond} ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੋਵੇ?`),
        blanks,
      ].join("\n");
      const lines = candidates.map((c, i) => `${options[i]} → ${renderChain(c.chains[0]!)}: ${candidateLines(lang, c, plural)}`);
      const steps = [ruleLine(lang), t(lang, "Put each set into the blanks and check:", "हर समूह को रिक्त स्थानों में रखकर जाँचें:", "ਹਰ ਸਮੂਹ ਨੂੰ ਖਾਲੀ ਥਾਵਾਂ ਵਿੱਚ ਰੱਖ ਕੇ ਜਾਂਚੋ:") + "\n" + lines.join("\n")];
      return { stem, options, correctIndex, steps: finish(steps, lang, options, correctIndex) };
    },
  };
};

/** Path-only check used while searching; every option actually shown is proved by evaluate(). */
function evaluateFast(chains: readonly Chain[], conditions: readonly Expr[]): boolean {
  return conditions.every((c) => judge(chains, c).verdict === "true");
}

// ---------- QL-009: the symbol that replaces "?" ----------

const ql009: Builder = (rng, difficulty) => {
  const size = difficulty === "Hard" ? 6 : 5;
  const letters = pickLetters(rng, size);
  const signs = randomSigns(rng, size - 1);
  const slot = 1 + rng.int(size - 3); // never the first or last link
  const withSymbol = (rel: Rel): Chain => ({ letters, signs: signs.map((s, i) => (i === slot ? rel : s)) });
  const left = letters.slice(0, slot + 1);
  const right = letters.slice(slot + 1);
  const candidates: Expr[] = [];
  for (const x of left) for (const y of right) {
    if (letters.indexOf(y) - letters.indexOf(x) < 2) continue;
    for (const rel of ALL_RELS) candidates.push(rng.chance(0.5) ? { left: x, rel, right: y } : { left: y, rel: flip(rel), right: x });
  }
  const truth = (expr: Expr) => ALL_RELS.map((rel) => judge([withSymbol(rel)], expr).verdict === "true");
  const table = candidates.map((expr) => ({ expr, truth: truth(expr) })).filter((c) => c.truth.some(Boolean));
  const pairs: [Expr, Expr, number][] = [];
  for (let i = 0; i < table.length; i += 1) for (let j = i + 1; j < table.length; j += 1) {
    const a = table[i]!;
    const b = table[j]!;
    if (pairKey(a.expr.left, a.expr.right) === pairKey(b.expr.left, b.expr.right)) continue;
    const both = ALL_RELS.map((_, k) => a.truth[k]! && b.truth[k]!);
    if (both.filter(Boolean).length === 1) pairs.push([a.expr, b.expr, both.indexOf(true)]);
  }
  if (!pairs.length) throw new Retry("no unique symbol");
  const [c1, c2, answer] = rng.pick(pairs);
  const conditions = [c1, c2];
  const options = RELATION_ORDER;
  const evaluated = options.map((rel) => evaluate([withSymbol(rel)], conditions));
  if (evaluated.filter((c) => c.works).length !== 1 || !evaluated[RELATION_ORDER.indexOf(ALL_RELS[answer]!)]!.works) {
    throw new Retry("symbol proof failed");
  }
  const correctRel = ALL_RELS[answer]!;
  const expression = letters.map((letter, i) => (i < signs.length ? `${letter} ${i === slot ? "?" : showRel(signs[i]!)}` : letter)).join(" ");
  return {
    difficulty,
    chains: [withSymbol(correctRel)],
    answerKey: showRel(correctRel),
    checked: evaluated.reduce((sum, c) => sum + c.judgements.length, 0),
    render(lang) {
      const shownOptions = options.map(showRel);
      const correctIndex = options.indexOf(correctRel);
      const cond = conditionText(lang, conditions);
      const stem = t(lang,
        `Which symbol should replace the question mark (?) in the expression '${expression}' so that ${cond} are both definitely true?`,
        `व्यंजक '${expression}' में प्रश्नचिह्न (?) के स्थान पर कौन-सा चिह्न आना चाहिए, ताकि ${cond} दोनों निश्चित रूप से सत्य हों?`,
        `ਵਿਅੰਜਕ '${expression}' ਵਿੱਚ ਪ੍ਰਸ਼ਨ ਚਿੰਨ੍ਹ (?) ਦੀ ਥਾਂ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਜੋ ${cond} ਦੋਵੇਂ ਯਕੀਨੀ ਤੌਰ 'ਤੇ ਸਹੀ ਹੋਣ?`);
      const lines = evaluated.map((c, i) => {
        const head = t(lang, `If ? is ${shownOptions[i]}`, `यदि ? के स्थान पर ${shownOptions[i]} हो`, `ਜੇ ? ਦੀ ਥਾਂ ${shownOptions[i]} ਹੋਵੇ`);
        return `${head}: ${renderChain(c.chains[0]!)}. ${candidateLines(lang, c, true)}`;
      });
      const steps = [ruleLine(lang), lines.join("\n")];
      return { stem, options: shownOptions, correctIndex, steps: finish(steps, lang, shownOptions, correctIndex) };
    },
  };
};

// ---------- QL-010: three conclusions ----------

const THREE_PATTERNS: readonly ThreePattern[] = (() => {
  const out: ThreePattern[] = [];
  const subsets = [[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
  for (const definite of subsets) out.push({ definite });
  const eitherPairs: [number, number][] = [[0, 1], [0, 2], [1, 2]];
  for (const pair of eitherPairs) {
    const rest = [0, 1, 2].find((i) => !pair.includes(i))!;
    out.push({ definite: [], either: pair });
    out.push({ definite: [rest], either: pair });
  }
  return out;
})();

function patternDistance(a: ThreePattern, b: ThreePattern): number {
  const state = (p: ThreePattern, i: number) => (p.definite.includes(i) ? "d" : p.either?.includes(i) ? "e" : "n");
  return [0, 1, 2].reduce((sum, i) => sum + (state(a, i) === state(b, i) ? 0 : 1), 0);
}

const ql010: Builder = (rng, difficulty) => {
  const chains = rng.chance(0.5) ? [randomChain(rng, pickLetters(rng, 7))] : randomCombined(rng, rng.pick([[4, 4], [5, 3], [4, 3, 3]]));
  const target = rng.weighted(THREE_PATTERNS.map((p) => [p, p.either ? 2 : p.definite.length === 3 || !p.definite.length ? 2 : 3] as const));
  const usedPairs = new Set<string>();
  const exprs: (Expr | undefined)[] = [undefined, undefined, undefined];
  if (target.either) {
    const pairs = rng.shuffle(pairsWithPath(chains, 2));
    for (const [x, y] of pairs) {
      const pair = eitherOrPair(rng, chains, x, y);
      if (!pair) continue;
      exprs[target.either[0]] = pair[0];
      exprs[target.either[1]] = pair[1];
      usedPairs.add(pairKey(x, y));
      break;
    }
    if (!exprs[target.either[0]]) throw new Retry("no either pair");
  }
  for (let i = 0; i < 3; i += 1) {
    if (exprs[i]) continue;
    exprs[i] = sampleConclusion(rng, chains, target.definite.includes(i), { minPath: 2, hardTraps: true, usedPairs });
  }
  const written = exprs.map((e) => write(rng, e!, 0.25));
  const prover = new Prover(chains);
  const judgements = written.map((w) => prover.judge(w.expr));
  const definite = judgements.flatMap((j, i) => (j.verdict === "true" ? [i] : []));
  let either: [number, number] | undefined;
  for (const [i, j] of [[0, 1], [0, 2], [1, 2]] as const) {
    if (definite.includes(i) || definite.includes(j)) continue;
    if (prover.eitherOr(written[i]!.expr, written[j]!.expr)) either = [i, j];
  }
  const actual: ThreePattern = { definite, either };
  if (patternKey(actual) !== patternKey(target)) throw new Retry("three target missed");
  const distractors = rng.shuffle(THREE_PATTERNS.filter((p) => patternKey(p) !== patternKey(target)))
    .sort((a, b) => patternDistance(a, target) - patternDistance(b, target))
    .slice(0, 4);
  const shown = THREE_PATTERNS.filter((p) => p === target || distractors.includes(p));
  return {
    difficulty,
    chains,
    answerKey: patternKey(target),
    checked: prover.checked,
    eitherOr: Boolean(either),
    render(lang) {
      const options = shown.map((p) => threePatternLabel(lang, p));
      const correctIndex = shown.indexOf(target);
      const stem = [statementsLine(lang, chains), conclusionsBlock(lang, written.map((w) => w.text)), whichConclusionsQuestion(lang)].join("\n");
      const steps = [ruleLine(lang), ...judgements.map((j, i) => conclusionParagraph(lang, i, j, written[i]!.text))];
      if (either) {
        const a = written[either[0]]!.expr;
        const b0 = written[either[1]]!.expr;
        const b = b0.left === a.left ? b0 : flipExpr(b0);
        steps.push(eitherOrParagraph(lang, [ROMAN[either[0]]!, ROMAN[either[1]]!], a, b, derive(chains, a.left, a.right).derived));
      }
      return { stem, options, correctIndex, steps: finish(steps, lang, options, correctIndex) };
    },
  };
};

// ---------- registry ----------

const BUILDERS: Readonly<Record<IneQlId, Builder>> = {
  "INE-QL-001": ql001,
  "INE-QL-002": ql002,
  "INE-QL-003": ql003,
  "INE-QL-004": ql004,
  "INE-QL-005": ql005,
  "INE-QL-006": ql006,
  "INE-QL-007": ql007,
  "INE-QL-008": ql008,
  "INE-QL-009": ql009,
  "INE-QL-010": ql010,
};

function planFor(qlId: IneQlId, seed: string, difficulty?: IneDifficulty): Plan {
  const authority = ine001AuthorityForQl(qlId);
  const supported = authority.supportedDifficulties as readonly IneDifficulty[];
  const chosen = difficulty && supported.includes(difficulty)
    ? difficulty
    : makeRng(`${seed}:${qlId}:difficulty`).pick(supported);
  if (difficulty && !supported.includes(difficulty)) {
    throw new Error(`${qlId} does not support ${difficulty}.`);
  }
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const rng = makeRng(`${seed}:${qlId}:${chosen}:${attempt}`);
    try {
      return BUILDERS[qlId](rng, chosen);
    } catch (error) {
      if (error instanceof Retry) continue;
      throw error;
    }
  }
  throw new Error(`INE-001 could not build ${qlId} (${chosen}) for seed ${seed}.`);
}

export function generateIne001Question(
  qlId: IneQlId,
  seed: string,
  language: IneLanguage = "en",
  difficulty?: IneDifficulty,
): GeneratedIne001Question {
  if (!seed.trim()) throw new Error("INE-001 seed must be non-empty.");
  if (!BUILDERS[qlId]) throw new Error("Unknown INE-001 QL: " + qlId);
  const plan = planFor(qlId, seed, difficulty);
  const rendered = plan.render(language);
  if (new Set(rendered.options).size !== rendered.options.length) throw new Error(`${qlId}: duplicate options.`);
  if (rendered.correctIndex < 0 || rendered.correctIndex >= rendered.options.length) throw new Error(`${qlId}: bad answer index.`);
  const steps = rendered.steps.map((step) => step.trim()).filter(Boolean);
  return Object.freeze({
    qlId,
    checkpointId: ine001AuthorityForQl(qlId).checkpointId,
    language,
    locale: localeFor(language),
    difficulty: plan.difficulty,
    stem: rendered.stem,
    options: Object.freeze([...rendered.options]),
    correctIndex: rendered.correctIndex,
    canonicalAnswer: plan.answerKey,
    explanation: steps.join("\n\n"),
    explanationSteps: Object.freeze(steps),
    proof: Object.freeze({
      method: "path-solver+exhaustive-order-search" as const,
      checkedRelations: plan.checked,
      letters: lettersOf(plan.chains).length,
      statements: plan.chains.length,
      ...(plan.eitherOr !== undefined ? { eitherOr: plan.eitherOr } : {}),
    }),
    metadata: Object.freeze({
      sourceBackedCore: true as const,
      deterministic: true as const,
      solverVerified: true as const,
      reviewOnly: true as const,
      contentVersion: INE_001_CONTENT_VERSION,
    }),
  });
}
