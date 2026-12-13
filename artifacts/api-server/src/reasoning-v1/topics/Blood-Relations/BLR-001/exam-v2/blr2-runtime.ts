/**
 * BLR-001 exam-v2 runtime: one generator for every Blood Relations question
 * type, in English, Hindi and Punjabi, from a single seed.
 *
 * The same seed gives the same question in every language, so a reviewer can
 * compare the three side by side. Every question is built from a family,
 * solved from the printed statements and checked before it is returned.
 */

import { Rng } from "./blr2-core";
import { type Lang } from "./blr2-lexicon";
import { type Built, type Diff, type TreeRecord, Reject, takeTree } from "./blr2-util";
import * as chain from "./blr2-chain";
import * as pointing from "./blr2-pointing";
import * as passage from "./blr2-passage";
import * as coded from "./blr2-coded";

export const BLR2_RECORD_AUTHORITY = "BLR_001_EXAM_V2";
export const BLR2_REVIEW_STATUS = "EXAM_V2_REVIEW_REQUIRED";
export const BLR2_LANGUAGES = ["en", "hi", "pa"] as const satisfies readonly Lang[];
export const BLR2_DIFFICULTIES = ["Easy", "Medium", "Hard"] as const satisfies readonly Diff[];

type Generator = (rng: Rng, diff: Diff) => Built;

export interface Blr2QlSpec {
  qlId: string;
  checkpointId: string;
  title: string;
  generate: Generator;
}

const ql = (n: number, checkpointId: string, title: string, generate: Generator): Blr2QlSpec => ({
  qlId: `BLR-QL-${String(n).padStart(3, "0")}`,
  checkpointId,
  title,
  generate,
});

export const BLR2_QLS: readonly Blr2QlSpec[] = [
  ql(1, "BLR-CP-001", "Relation from a chain of statements", (r, d) => chain.ql001(r, d)),
  ql(2, "BLR-CP-001", "Who is the given relative", (r, d) => chain.ql002(r, d)),
  ql(3, "BLR-CP-001", "Who is definitely male or female", (r, d) => chain.ql003(r, d)),
  ql(4, "BLR-CP-001", "Pair with the given relation", (r, d) => chain.ql004(r, d)),
  ql(5, "BLR-CP-001", "Which statement is true or not true", (r, d) => chain.ql005(r, d)),
  ql(6, "BLR-CP-001", "Same, older or younger generation", (r, d) => chain.ql006(r, d)),
  ql(7, "BLR-CP-001", "Paternal or maternal relative", (r, d) => chain.ql007(r, d)),
  ql(8, "BLR-CP-002", "Pointing to a photograph", pointing.ql008),
  ql(36, "BLR-CP-002", "Introducing a person", pointing.ql036),
  ql(37, "BLR-CP-002", "Self-reference through only son or only daughter", pointing.ql037),
  ql(38, "BLR-CP-002", "Relation from a conversation", pointing.ql038),
  ql(9, "BLR-CP-003", "Couple, siblings or cousins in a family", passage.ql009),
  ql(10, "BLR-CP-003", "Complete set of relatives", passage.ql010),
  ql(11, "BLR-CP-003", "Unmarried members", passage.ql011),
  ql(12, "BLR-CP-003", "Exact relative in a family", passage.ql012),
  ql(39, "BLR-CP-003", "Relation between two members of a family", passage.ql039),
  ql(13, "BLR-CP-004", "Count of male or female members", passage.ql013),
  ql(14, "BLR-CP-004", "Count of children, siblings or grandchildren", passage.ql014),
  ql(15, "BLR-CP-004", "Count of married couples", passage.ql015),
  ql(16, "BLR-CP-004", "Count of generations", passage.ql016),
  ql(17, "BLR-CP-004", "True statement about the family", passage.ql017),
  ql(18, "BLR-CP-005", "Relation that holds whatever the unknown gender", (r, d) => chain.ql018(r, d)),
  ql(19, "BLR-CP-005", "Relation that cannot be determined", (r, d) => chain.ql019(r, d)),
  ql(20, "BLR-CP-005", "Statement that is definitely true", (r, d) => chain.ql020(r, d)),
  ql(21, "BLR-CP-005", "Whose gender cannot be determined", (r, d) => chain.ql021(r, d)),
  ql(22, "BLR-CP-005", "Extra statement that settles the relation", (r, d) => chain.ql022(r, d)),
  ql(23, "BLR-CP-005", "Least number of males or females", (r, d) => chain.ql023(r, d)),
  ql(24, "BLR-CP-005", "Greatest number of males or females", (r, d) => chain.ql024(r, d)),
  ql(25, "BLR-CP-005", "Exact count, or cannot be determined", (r, d) => chain.ql025(r, d)),
  ql(26, "BLR-CP-006", "Coded relation", coded.ql026),
  ql(27, "BLR-CP-006", "Coded: who is the given relative", coded.ql027),
  ql(28, "BLR-CP-006", "Coded: whose gender cannot be determined", coded.ql028),
  ql(29, "BLR-CP-006", "Coded: pair with the given relation", coded.ql029),
  ql(30, "BLR-CP-006", "Two coded expressions sharing a person", coded.ql030),
  ql(40, "BLR-CP-006", "Coded: count of definitely male or female", coded.ql040),
  ql(31, "BLR-CP-007", "Which coded expression shows the relation", coded.ql031),
  ql(32, "BLR-CP-007", "Missing symbol", coded.ql032),
  ql(33, "BLR-CP-007", "Two missing symbols in order", coded.ql033),
  ql(34, "BLR-CP-007", "Coded: who is the relative, across two expressions", coded.ql034),
  ql(35, "BLR-CP-007", "Coded: which statement is true or not true", coded.ql035),
];

export function blr2QlIds(checkpointId: string): string[] {
  return BLR2_QLS.filter((q) => q.checkpointId === checkpointId)
    .map((q) => q.qlId)
    .sort();
}

function specOf(qlId: string): Blr2QlSpec {
  const spec = BLR2_QLS.find((q) => q.qlId === qlId);
  if (!spec) throw new Error(`${qlId} is not a Blood Relations question type.`);
  return spec;
}

/* ------------------------------------------------------------- checks */

const LATIN_WORD = /[A-Za-z]{2,}/;

/** Problems that would make the question unfit to print; empty when fine. */
export function blr2Problems(built: Built): string[] {
  const problems: string[] = [];
  if (built.options.length !== 4) problems.push("needs four options");
  if (!(built.correct >= 0 && built.correct < built.options.length)) problems.push("correct index out of range");
  for (const l of BLR2_LANGUAGES) {
    const texts = built.options.map((o) => o[l].trim());
    if (new Set(texts).size !== texts.length) problems.push(`${l}: repeated option`);
    if (texts.some((x) => !x)) problems.push(`${l}: empty option`);
    const all = [built.stem[l], ...texts, ...built.explanation.map((e) => e[l])];
    if (all.some((x) => x.includes("$"))) problems.push(`${l}: dollar sign`);
    if (all.some((x) => /\\[a-z]+|\{|\}/.test(x))) problems.push(`${l}: markup`);
    if (l !== "en" && all.some((x) => LATIN_WORD.test(x))) problems.push(`${l}: English word in text`);
    if (!built.explanation.length) problems.push(`${l}: no explanation`);
  }
  return problems;
}

/* -------------------------------------------------------- generation */

function hash32(text: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

const DIFF_CODE: Record<Diff, string> = { Easy: "E", Medium: "M", Hard: "H" };
const CODE_DIFF: Record<string, Diff> = { E: "Easy", M: "Medium", H: "Hard" };
const MAX_ATTEMPTS = 400;

export interface Blr2Item {
  spec: Blr2QlSpec;
  difficulty: Diff;
  token: string; // 8 hex digits
  attempt: number;
  canonicalItemId: string;
  built: Built;
  tree: TreeRecord | null;
}

function canonicalId(qlId: string, diff: Diff, token: string, attempt: number): string {
  return `BLR2-${qlId.replace("BLR-", "").replace("-", "")}-${DIFF_CODE[diff]}-${token}.${attempt}`;
}

function attemptOnce(spec: Blr2QlSpec, diff: Diff, token: string, attempt: number): { built: Built; tree: TreeRecord | null } | null {
  takeTree();
  try {
    const built = spec.generate(new Rng(`blr2:${spec.qlId}:${diff}:${token}#${attempt}`), diff);
    const tree = takeTree();
    if (blr2Problems(built).length) return null;
    return { built, tree };
  } catch (error) {
    if (error instanceof Reject) return null;
    throw error;
  }
}

/** Build one question; the same arguments always give the same question. */
export function generateBlr2Item(qlId: string, difficulty: Diff, seed: string): Blr2Item {
  const spec = specOf(qlId);
  const token = hash32(`${qlId}:${difficulty}:${seed}`).toString(16).padStart(8, "0");
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const made = attemptOnce(spec, difficulty, token, attempt);
    if (made) {
      return { spec, difficulty, token, attempt, canonicalItemId: canonicalId(qlId, difficulty, token, attempt), ...made };
    }
  }
  throw new Error(`Could not build ${qlId} (${difficulty}) for seed ${seed}.`);
}

/** Rebuild a question from its canonical id (or a language id ending in -en/-hi/-pa). */
export function rebuildBlr2Item(id: string): Blr2Item | null {
  const match = /^BLR2-QL(\d{3})-([EMH])-([0-9a-f]{8})\.(\d+)(?:-(en|hi|pa))?$/i.exec(id.trim());
  if (!match) return null;
  const qlId = `BLR-QL-${match[1]}`;
  const spec = BLR2_QLS.find((q) => q.qlId === qlId);
  const difficulty = CODE_DIFF[match[2]!.toUpperCase()]!;
  if (!spec) return null;
  const token = match[3]!.toLowerCase();
  const attempt = Number(match[4]);
  const made = attemptOnce(spec, difficulty, token, attempt);
  if (!made) return null;
  return { spec, difficulty, token, attempt, canonicalItemId: canonicalId(qlId, difficulty, token, attempt), ...made };
}

/* ---------------------------------------------------- source records */

function treeJson(tree: TreeRecord | null, language: Lang) {
  if (!tree) return null;
  const order = tree.fam.ids();
  const label = new Map(order.map((id, i) => [id, `P${i + 1}`]));
  const persons = order.map((id) => ({
    id: label.get(id)!,
    name: tree.names.get(id)?.[language] ?? null,
    gender: tree.known(id),
  }));
  const couples: [string, string][] = [];
  for (const [a, b] of tree.fam.spouse) if (order.indexOf(a) < order.indexOf(b)) couples.push([label.get(a)!, label.get(b)!]);
  const parentChild: { parent: string; child: string }[] = [];
  for (const id of order) {
    for (const parent of tree.fam.parents(id)) parentChild.push({ parent: label.get(parent)!, child: label.get(id)! });
  }
  return { persons, couples, parentChild };
}

export function blr2SourceRecord(item: Blr2Item, language: Lang) {
  const { built, spec, difficulty } = item;
  const options = built.options.map((o) => o[language]);
  const lines = built.explanation.map((e) => e[language]);
  const familyTree = treeJson(item.tree, language);
  const questionLanguageId = `${item.canonicalItemId}-${language}`;
  return {
    questionId: questionLanguageId,
    questionLanguageId,
    canonicalItemId: item.canonicalItemId,
    explanationId: `${questionLanguageId}-explanation`,
    qlId: spec.qlId,
    checkpointId: spec.checkpointId,
    questionType: spec.title,
    locale: language,
    language,
    difficultyBand: difficulty,
    stem: built.stem[language],
    sharedPrompt: "",
    options,
    correctIndex: built.correct,
    answer: options[built.correct]!,
    explanation: {
      steps: lines.length > 1 ? lines.slice(0, -1) : lines,
      conclusion: lines.length > 1 ? lines[lines.length - 1]! : "",
      familyTree,
    },
    parameters: {
      seed: `${item.token}.${item.attempt}`,
      recordAuthority: BLR2_RECORD_AUTHORITY,
      reviewStatus: BLR2_REVIEW_STATUS,
    },
    validation: { valid: true, checks: ["four options", "options differ in every language", "answer re-solved from the printed statements", "no markup", "no English words in Hindi or Punjabi"] },
    traceability: {
      recordAuthority: BLR2_RECORD_AUTHORITY,
      generator: "reasoning-v1/blood-relations/exam-v2",
      qlId: spec.qlId,
      checkpointId: spec.checkpointId,
      canonicalItemId: item.canonicalItemId,
      check: built.check,
    },
    renderer: { familyTreeAvailable: Boolean(familyTree), format: "plain-text" },
    reasoningGraph: familyTree,
    safety: { reviewOnly: true, questionBankWritable: false, publiclyPublishable: false },
  };
}

export interface Blr2PreviewRequest {
  checkpointId: string;
  language?: Lang;
  qlId?: string;
  difficulty?: Diff;
  seed?: string;
  count?: number;
  questionLanguageId?: string;
  canonicalItemId?: string;
}

/** A review batch for one checkpoint, in the shape the Question Studio standard integration reads. */
export function previewBlr2Checkpoint(request: Blr2PreviewRequest) {
  const language = request.language ?? "en";
  if (!(BLR2_LANGUAGES as readonly string[]).includes(language)) {
    throw new Error(`Blood Relations does not support language '${language}'.`);
  }
  const qlIds = blr2QlIds(request.checkpointId);
  if (!qlIds.length) throw new Error(`${request.checkpointId} has no question types.`);
  if (request.qlId && !qlIds.includes(request.qlId)) {
    throw new Error(`${request.qlId} does not belong to ${request.checkpointId}.`);
  }
  const seed = request.seed ?? `${request.checkpointId}:${request.qlId ?? "all"}:${request.difficulty ?? "all"}`;
  const wanted = request.canonicalItemId ?? request.questionLanguageId;
  let items: Blr2Item[];
  if (wanted) {
    const item = rebuildBlr2Item(wanted);
    if (!item || item.spec.checkpointId !== request.checkpointId) {
      throw new Error(`No ${request.checkpointId} question matches ${wanted}.`);
    }
    items = [item];
  } else {
    const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
    const start = hash32(seed);
    items = Array.from({ length: count }, (_, index) => {
      const qlId = request.qlId ?? qlIds[(start + index) % qlIds.length]!;
      const difficulty = request.difficulty ?? BLR2_DIFFICULTIES[(start + Math.floor(index / qlIds.length) + index) % 3]!;
      return generateBlr2Item(qlId, difficulty, `${seed}:${index}`);
    });
  }
  return {
    generationContext: {
      generationDomain: "reasoning-v1",
      checkpointId: request.checkpointId,
      seed,
      runtimeMode: "EXAM_V2_RUNTIME",
      integrationStatus: "QUESTION_STUDIO_GENERATION_READY",
      reviewStatus: BLR2_REVIEW_STATUS,
      questionBankStatus: "NOT_STORED",
      testEligibility: "INELIGIBLE",
      publiclyPublishable: false,
      persistenceAllowed: false,
    },
    questions: items.map((item) => blr2SourceRecord(item, language)),
  };
}
