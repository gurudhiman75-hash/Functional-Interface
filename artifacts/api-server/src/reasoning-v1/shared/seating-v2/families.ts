/**
 * The Seating Arrangement chapter mapped onto the shared builder.
 *
 * Every permanent QL (SEA-QL-001..009 and SEA-QL-021..060) keeps its id. A QL names the arrangement
 * (one or more layouts) and the question forms it is known for; a passage generated for it opens with
 * those forms and then asks the other questions a paper would set on the same arrangement.
 */
import { generateSeatingCaselet, examProfileOf, optionCountFor, type LayoutId, type QueryKind } from "./index";
import { generateUncertain, uncertainQueries, uClueSentence, uSetup, type UFocus } from "./uncertain";
import { L, Rng, type Difficulty, type L3, type Lang } from "./model";
import { cluesHeading } from "./text";

export type SeaPackageId = "SEA-001" | "SEA-002" | "SEA-003" | "SEA-004";

export interface SeaQlSpec {
  readonly qlId: string;
  readonly packageId: SeaPackageId;
  /** checkpoints the QL belongs to, with the layouts each one uses */
  readonly cps: Readonly<Record<string, readonly LayoutId[]>>;
  readonly focus: readonly QueryKind[];
  /** rows whose total is not given (SEA-CP-014) */
  readonly uncertain?: UFocus;
}

const ROW_SAME: readonly LayoutId[] = ["ROW_N", "ROW_S"];

function ql(qlId: string, packageId: SeaPackageId, cps: Record<string, readonly LayoutId[]>, focus: readonly QueryKind[], uncertain?: UFocus): SeaQlSpec {
  return { qlId, packageId, cps, focus, uncertain };
}

const CP1 = { "SEA-CP-001": ROW_SAME };
const CP2 = { "SEA-CP-002": ["ROW_MIXED"] as const };
const CP3 = { "SEA-CP-003": ["CIRCLE_IN"] as const };
const CP4 = { "SEA-CP-004": ["CIRCLE_OUT"] as const };
const CP5 = { "SEA-CP-005": ["CIRCLE_MIXED"] as const };

export const SEA_QLS: readonly SeaQlSpec[] = Object.freeze([
  // SEA-001: single row and circle
  ql("SEA-QL-001", "SEA-001", { ...CP1, ...CP2 }, ["ENDS", "POS_FROM_END"]),
  ql("SEA-QL-002", "SEA-001", { ...CP1, ...CP2, ...CP3, ...CP4, ...CP5 }, ["WHO_REL"]),
  ql("SEA-QL-003", "SEA-001", { ...CP1, ...CP2, ...CP3, ...CP4, ...CP5 }, ["REL_OF", "TRUE_STATEMENT"]),
  ql("SEA-QL-004", "SEA-001", { ...CP2, ...CP3, ...CP4, ...CP5 }, ["NEIGHBOURS"]),
  ql("SEA-QL-005", "SEA-001", { ...CP1, ...CP2 }, ["BETWEEN_COUNT"]),
  ql("SEA-QL-006", "SEA-001", { ...CP3, ...CP4 }, ["BETWEEN_COUNT"]),
  ql("SEA-QL-007", "SEA-001", { ...CP3, ...CP4, ...CP5 }, ["OPPOSITE"]),
  ql("SEA-QL-008", "SEA-001", { ...CP3, ...CP4 }, ["CHAIN"]),
  ql("SEA-QL-009", "SEA-001", { ...CP2, ...CP5 }, ["WHO_FACES", "SAME_FACE"]),
  // SEA-002: parallel rows, squares, rectangles, polygons, two circles
  ql("SEA-QL-021", "SEA-002", { "SEA-CP-006": ["PAR_FIXED"] }, ["OPPOSITE", "WHO_REL"]),
  ql("SEA-QL-022", "SEA-002", { "SEA-CP-006": ["PAR_FACE"] }, ["LINE_Q", "OPPOSITE"]),
  ql("SEA-QL-023", "SEA-002", { "SEA-CP-006": ["PAR_OPP_CHAIN"] }, ["CHAIN", "OPPOSITE"]),
  ql("SEA-QL-024", "SEA-002", { "SEA-CP-006": ["PAR_FACE"] }, ["DIAGONAL", "ENDS", "OPPOSITE"]),
  ql("SEA-QL-025", "SEA-002", { "SEA-CP-007": ["PAR_MIXED"] }, ["WHO_FACES"]),
  ql("SEA-QL-026", "SEA-002", { "SEA-CP-007": ["PAR_MIXED"] }, ["SAME_FACE"]),
  ql("SEA-QL-027", "SEA-002", { "SEA-CP-007": ["PAR_MIXED"] }, ["OPPOSITE", "WHO_REL"]),
  ql("SEA-QL-028", "SEA-002", { "SEA-CP-007": ["PAR_MIXED"] }, ["LINE_Q", "WHO_REL"]),
  ql("SEA-QL-029", "SEA-002", { "SEA-CP-008": ["SQ8_ROLE"] }, ["ROLE_Q", "WHO_REL"]),
  ql("SEA-QL-030", "SEA-002", { "SEA-CP-008": ["SQ_SIDES_IN"] }, ["WHO_REL", "OPPOSITE"]),
  ql("SEA-QL-031", "SEA-002", { "SEA-CP-008": ["SQ_SIDES_MIXED"] }, ["WHO_FACES", "WHO_REL"]),
  ql("SEA-QL-032", "SEA-002", { "SEA-CP-008": ["SQ8_IN"] }, ["ROLE_Q", "OPPOSITE"]),
  ql("SEA-QL-033", "SEA-002", { "SEA-CP-008": ["SQ8_MIXED"] }, ["WHO_FACES", "ROLE_Q"]),
  ql("SEA-QL-034", "SEA-002", { "SEA-CP-008": ["RECT6_IN"] }, ["ROLE_Q", "OPPOSITE"]),
  ql("SEA-QL-035", "SEA-002", { "SEA-CP-008": ["SQ12_IN"] }, ["ROLE_Q", "BETWEEN_COUNT"]),
  ql("SEA-QL-036", "SEA-002", { "SEA-CP-009": ["RECT8_IN"] }, ["ROLE_Q", "OPPOSITE"]),
  ql("SEA-QL-037", "SEA-002", { "SEA-CP-009": ["RECT8_ROLE"] }, ["ROLE_Q", "WHO_REL"]),
  ql("SEA-QL-038", "SEA-002", { "SEA-CP-009": ["HEX_IN"] }, ["OPPOSITE", "BETWEEN_COUNT"]),
  ql("SEA-QL-039", "SEA-002", { "SEA-CP-009": ["HEX_MIXED"] }, ["WHO_FACES", "SAME_FACE"]),
  ql("SEA-QL-040", "SEA-002", { "SEA-CP-010": ["RINGS_FIXED"] }, ["OPPOSITE", "WHO_REL"]),
  ql("SEA-QL-041", "SEA-002", { "SEA-CP-010": ["RINGS"] }, ["LINE_Q", "OPPOSITE"]),
  ql("SEA-QL-042", "SEA-002", { "SEA-CP-010": ["RINGS_MIXED"] }, ["WHO_FACES", "SAME_FACE"]),
  // SEA-003: attributes, vacant seats, conditions, unknown totals, interchange
  ql("SEA-QL-043", "SEA-003", { "SEA-CP-011": ["ROW_ATTR"] }, ["ATTR_REL", "WHO_REL_ATTR", "COMBINATION"]),
  ql("SEA-QL-044", "SEA-003", { "SEA-CP-011": ["CIRCLE_ATTR"] }, ["ATTR_REL", "COMBINATION"]),
  ql("SEA-QL-045", "SEA-003", { "SEA-CP-012": ["PAR_VACANT"] }, ["VACANT_BETWEEN", "OPPOSITE"]),
  ql("SEA-QL-046", "SEA-003", { "SEA-CP-012": ["ROW_VACANT"] }, ["VACANT_BETWEEN", "BETWEEN_COUNT"]),
  ql("SEA-QL-047", "SEA-003", { "SEA-CP-013": ["ROW_EITHER"] }, ["ENDS", "REL_OF"]),
  ql("SEA-QL-048", "SEA-003", { "SEA-CP-013": ["ROW_NEGATIVE", "CIRCLE_NEGATIVE"] }, ["TRUE_STATEMENT", "FALSE_STATEMENT"]),
  ql("SEA-QL-049", "SEA-003", { "SEA-CP-014": [] }, [], "TOTAL"),
  ql("SEA-QL-050", "SEA-003", { "SEA-CP-014": [] }, [], "MIDDLE"),
  ql("SEA-QL-051", "SEA-003", { "SEA-CP-015": ["ROW_N", "CIRCLE_IN"] }, ["INTERCHANGE"]),
  // SEA-004: rearrangement, counts, gender and couple rules, two attributes
  ql("SEA-QL-052", "SEA-004", { "SEA-CP-016": ["ROW_N", "CIRCLE_IN"] }, ["ALPHA"]),
  ql("SEA-QL-053", "SEA-004", { "SEA-CP-016": ["ROW_N", "ROW_S", "CIRCLE_IN"] }, ["INTERCHANGE"]),
  ql("SEA-QL-054", "SEA-004", { "SEA-CP-017": ["ROW_N", "ROW_S"] }, ["COUNT_SIDE"]),
  ql("SEA-QL-055", "SEA-004", { "SEA-CP-017": ["ROW_N"] }, ["MIDDLE"]),
  ql("SEA-QL-056", "SEA-004", { "SEA-CP-017": ["ROW_N", "ROW_S"] }, ["POS_FROM_END"]),
  ql("SEA-QL-057", "SEA-004", { "SEA-CP-018": ["ROW_GENDER", "CIRCLE_GENDER"] }, ["GENDER_BETWEEN"]),
  ql("SEA-QL-058", "SEA-004", { "SEA-CP-018": ["ROW_COUPLES", "CIRCLE_COUPLES"] }, ["NEIGHBOURS", "WHO_REL"]),
  ql("SEA-QL-059", "SEA-004", { "SEA-CP-019": ["ROW_TWO_ATTR"] }, ["COMBINATION", "ATTR_OF"]),
  ql("SEA-QL-060", "SEA-004", { "SEA-CP-019": ["CIRCLE_TWO_ATTR"] }, ["COMBINATION", "WHO_ATTR"]),
]);

export const SEA_PACKAGES: Readonly<Record<SeaPackageId, { readonly cps: readonly string[]; readonly qls: readonly string[] }>> = (() => {
  const out = {} as Record<SeaPackageId, { cps: string[]; qls: string[] }>;
  for (const q of SEA_QLS) {
    const p = (out[q.packageId] ??= { cps: [], qls: [] });
    p.qls.push(q.qlId);
    for (const cp of Object.keys(q.cps)) if (!p.cps.includes(cp)) p.cps.push(cp);
  }
  for (const p of Object.values(out)) p.cps.sort();
  return out;
})();

const BY_ID = new Map(SEA_QLS.map((q) => [q.qlId, q]));
export const seaQl = (id: string): SeaQlSpec | undefined => BY_ID.get(id);

/** QLs that serve a checkpoint, in id order. */
export function qlsForCp(cpId: string): readonly SeaQlSpec[] {
  return SEA_QLS.filter((q) => cpId in q.cps);
}

// ----------------------------------------------------------------------------------------- passages

export interface SeaPassageQuestion {
  readonly qlId: string;
  readonly kind: string;
  /** setup, numbered conditions and the question */
  readonly text: L3;
  readonly question: L3;
  readonly options: readonly L3[];
  readonly correctIndex: number;
  readonly explanation: L3;
  readonly answerLine: L3;
}

export interface SeaPassage {
  readonly qlId: string;
  readonly cpId: string;
  readonly layout: string;
  readonly difficulty: Difficulty;
  readonly setup: L3;
  readonly conditions: readonly L3[];
  /** person → seat description in English, for reviewers */
  readonly assignment: Readonly<Record<string, string | number>>;
  readonly questions: readonly SeaPassageQuestion[];
}

const each = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const answerWord = (lang: Lang) => L(lang, "Answer: ", "उत्तर: ", "ਉੱਤਰ: ");

/** Which QL a linked question belongs to: the passage's own QL for its forms, else a QL of the same checkpoint known for that form. */
function qlForKind(spec: SeaQlSpec, cpId: string, layout: LayoutId, kind: string): string {
  if ((spec.focus as readonly string[]).includes(kind)) return spec.qlId;
  const other = SEA_QLS.find((q) => q.packageId === spec.packageId && (q.cps[cpId] ?? []).includes(layout) && (q.focus as readonly string[]).includes(kind));
  return other?.qlId ?? spec.qlId;
}

export interface PassageRequest {
  readonly qlId: string;
  readonly cpId?: string;
  readonly difficulty: Difficulty;
  readonly seed: string;
  /** questions to ask on this passage; 3, 4 or 5 by difficulty when not given */
  readonly count?: number;
  /** "SSC", "IBPS PO" and so on; sets four or five options */
  readonly exam?: string;
}

export function generateSeaPassage(req: PassageRequest): SeaPassage {
  const spec = seaQl(req.qlId);
  if (!spec) throw new Error(`${req.qlId} is not a Seating Arrangement QL.`);
  const size = Math.max(1, Math.min(5, req.count ?? (req.difficulty === "Easy" ? 3 : req.difficulty === "Medium" ? 4 : 5)));
  for (let attempt = 0; attempt < 24; attempt++) {
    const seed = attempt === 0 ? req.seed : `${req.seed}:retry:${attempt}`;
    const passage = buildPassage({ ...req, seed }, spec, size);
    if (passage.questions.length === size) return passage;
  }
  throw new Error(`Unable to build ${size} linked questions for ${spec.qlId}.`);
}

function buildPassage(req: PassageRequest, spec: SeaQlSpec, count: number): SeaPassage {
  const cpIds = Object.keys(spec.cps);
  const cpId = req.cpId && cpIds.includes(req.cpId) ? req.cpId : cpIds[new Rng(`${req.seed}:cp`).int(cpIds.length)]!;
  const optionCount = optionCountFor(examProfileOf(req.exam, req.difficulty));
  if (spec.uncertain) {
    const p = generateUncertain(spec.uncertain, req.difficulty, req.seed);
    const setup = each((lang) => uSetup(p, lang));
    const conditions = p.clues.map((c) => each((lang) => uClueSentence(p, c, lang)));
    const head = each((lang) => `${setup[lang]}\n\n${cluesHeading(lang)}\n${conditions.map((c) => `- ${c[lang]}`).join("\n")}`);
    const qs = uncertainQueries(p, req.seed, count, optionCount);
    return {
      qlId: spec.qlId,
      cpId,
      layout: `ROW_UNKNOWN_${spec.uncertain}`,
      difficulty: req.difficulty,
      setup,
      conditions,
      assignment: { ...Object.fromEntries(p.names.map((n, i) => [n.en, p.pos[i]!])), total: p.total },
      questions: qs.map((q) => ({
        qlId: spec.qlId,
        kind: q.kind,
        text: each((lang) => `${head[lang]}\n\n${q.stem[lang]}`),
        question: q.stem,
        options: q.options,
        correctIndex: q.correctIndex,
        answerLine: q.options[q.correctIndex]!,
        explanation: each((lang) => `${p.steps[0]![lang]}\n\n${q.answer[lang]}\n\n${answerWord(lang)}${q.options[q.correctIndex]![lang]}`),
      })),
    };
  }

  const layouts = spec.cps[cpId]!;
  const layout = layouts[new Rng(`${req.seed}:layout`).int(layouts.length)]!;
  const c = generateSeatingCaselet(layout, req.difficulty, req.seed, { focus: spec.focus, count, optionCount });
  const assignment: Record<string, number> = {};
  const u = c.puzzle.universe;
  for (const i of u.persons) assignment[c.puzzle.labels.get(u.ids[i]!)?.en ?? u.ids[i]!] = c.puzzle.solution[i]!;
  return {
    qlId: spec.qlId,
    cpId,
    layout,
    difficulty: req.difficulty,
    setup: c.setup,
    conditions: c.conditions,
    assignment,
    questions: c.questions.map((q) => ({ ...q, kind: q.kind, qlId: qlForKind(spec, cpId, layout, q.kind) })),
  };
}
