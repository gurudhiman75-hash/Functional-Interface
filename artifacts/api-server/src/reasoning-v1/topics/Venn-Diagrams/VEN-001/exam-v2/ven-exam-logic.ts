// Exam-standard diagram questions for VEN-CP001 to VEN-CP004.
// CP001/CP002: choose the labelled diagram for two or three classes.
// CP003: the SSC form "Select the Venn diagram that best represents the relationship between the following classes",
//        and its reverse (which classes fit the given diagram).
// CP004: read a numbered part of a labelled diagram.
// Every option is checked against the drawing itself: the parts each diagram really has are found by sampling its circles.
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { getVennTopologyGeometry, renderVennTopologySvg, type VennTopologyId } from "../logical-venn-renderer.ts";
import { ven001QlForOperation } from "../ql-registry.ts";
import { PAIR_GROUPS, TRIPLE_GROUPS, nounObl, nounText, type ClassGroup, type Noun } from "./ven-exam-classes.ts";
import {
  LOCALE,
  REVIEW_FLAGS,
  capitalise,
  hash,
  joinList,
  letter,
  lifecycle,
  requestedDifficulty,
  requestSelectors,
  reviewCount,
  rng,
  stop,
  t,
  type Difficulty,
  type L,
} from "./ven-exam-common.ts";
import { bit, phrase, popcount, queryKey, queryMasks, type Query } from "./ven-exam-phrases.ts";
import { SCENARIOS, type Scenario } from "./ven-exam-scenarios.ts";

export const EXAM_LOGIC_CP_IDS = ["VEN-CP001", "VEN-CP002", "VEN-CP003", "VEN-CP004"] as const;
export type LogicCp = (typeof EXAM_LOGIC_CP_IDS)[number];
export type Cp003Form = "DIRECT" | "REVERSE";
const LOGIC_SELECTORS = new Set<string>([...EXAM_LOGIC_CP_IDS, "VEN-CP003-DIRECT", "VEN-CP003-REVERSE"]);
export const EXAM_LOGIC_DIFFICULTIES: Record<LogicCp, readonly Difficulty[]> = {
  "VEN-CP001": ["Easy"],
  "VEN-CP002": ["Easy", "Medium", "Hard"],
  "VEN-CP003": ["Easy", "Medium", "Hard"],
  "VEN-CP004": ["Easy", "Medium", "Hard"],
};

/** Circle labels. P, Q, R keep them apart from the option letters A to D. */
export const CIRCLE_LETTERS = ["P", "Q", "R"] as const;

const THREE_TOPOLOGIES: readonly VennTopologyId[] = [
  "THREE_NESTED",
  "THREE_TWO_DISJOINT_SUBSETS",
  "THREE_PARTIAL_OVERLAP_INSIDE_SUPERSET",
  "THREE_PAIRWISE_OVERLAP_WITH_TRIPLE",
  "THREE_PAIRWISE_OVERLAP_WITHOUT_TRIPLE",
  "THREE_TWO_OVERLAP_ONE_SEPARATE",
  "THREE_ONE_NESTED_PAIR_ONE_SEPARATE",
  "THREE_ALL_DISJOINT",
  "THREE_NESTED_PAIR_CROSSED_BY_THIRD",
  "THREE_TWO_DISJOINT_OVERLAP_THIRD",
  "THREE_NESTED_PAIR_OUTER_ONLY_OVERLAP",
];

const TOPOLOGY_DIFFICULTY: Partial<Record<VennTopologyId, Difficulty>> = {
  THREE_NESTED: "Easy",
  THREE_TWO_DISJOINT_SUBSETS: "Easy",
  THREE_ALL_DISJOINT: "Easy",
  THREE_ONE_NESTED_PAIR_ONE_SEPARATE: "Easy",
  THREE_PARTIAL_OVERLAP_INSIDE_SUPERSET: "Medium",
  THREE_PAIRWISE_OVERLAP_WITH_TRIPLE: "Medium",
  THREE_TWO_OVERLAP_ONE_SEPARATE: "Medium",
  THREE_NESTED_PAIR_CROSSED_BY_THIRD: "Hard",
  THREE_TWO_DISJOINT_OVERLAP_THIRD: "Hard",
  THREE_NESTED_PAIR_OUTER_ONLY_OVERLAP: "Hard",
};
export const topologyDifficulty = (id: VennTopologyId): Difficulty => TOPOLOGY_DIFFICULTY[id] ?? "Easy";

// ---------- Geometry: the parts each diagram really has ----------

const VIEW_W = 250;
const VIEW_H = 172;
type Sample = { count: number; best: { x: number; y: number; clearance: number } };
const sampleCache = new Map<VennTopologyId, Map<number, Sample>>();

/** For each membership mask (bit i = inside circle i), how many sample points and the point furthest from every edge. */
export function topologySamples(id: VennTopologyId): Map<number, Sample> {
  const hit = sampleCache.get(id);
  if (hit) return hit;
  const { circles } = getVennTopologyGeometry(id);
  const out = new Map<number, Sample>();
  for (let y = 0.5; y < VIEW_H; y += 1) {
    for (let x = 0.5; x < VIEW_W; x += 1) {
      let m = 0;
      let clearance = Math.min(x, VIEW_W - x, y, VIEW_H - y);
      circles.forEach((c, i) => {
        const d = Math.hypot(x - c.cx, y - c.cy);
        if (d < c.r) m |= bit(i);
        clearance = Math.min(clearance, Math.abs(d - c.r));
      });
      const s = out.get(m) ?? { count: 0, best: { x, y, clearance: -1 } };
      s.count++;
      if (clearance > s.best.clearance) s.best = { x, y, clearance };
      out.set(m, s);
    }
  }
  sampleCache.set(id, out);
  return out;
}

/** Non-empty parts inside at least one circle, by circle index. */
export function topologyAtoms(id: VennTopologyId): number[] {
  return [...topologySamples(id).entries()]
    .filter(([m, s]) => m !== 0 && s.count >= 20)
    .map(([m]) => m)
    .sort((a, b) => a - b);
}

const mapMask = (m: number, to: readonly number[]) => to.reduce((acc, dest, i) => (m & bit(i) ? acc | bit(dest) : acc), 0);
const atomKey = (atoms: readonly number[]) => [...atoms].sort((a, b) => a - b).join(",");
const PERMS3 = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
] as const;
const PERMS2 = [
  [0, 1],
  [1, 0],
] as const;
const permsFor = (k: number) => (k === 2 ? PERMS2 : PERMS3);

/** The same drawing up to which circle is which: used for unlabelled diagrams. */
export function shapeKey(atoms: readonly number[], k: number): string {
  return permsFor(k)
    .map((p) => atomKey(atoms.map((m) => mapMask(m, p))))
    .sort()[0]!;
}

/** Parts of a class group, by position of each class in the group. */
export const groupAtoms = (g: ClassGroup) => topologyAtoms(g.topology);

type Rel = { k: "IN"; inner: number; outer: number } | { k: "DISJ"; a: number; b: number } | { k: "OVER"; a: number; b: number };
export function relation(atoms: readonly number[], a: number, b: number): Rel {
  const both = atoms.some((m) => m & bit(a) && m & bit(b));
  const aOnly = atoms.some((m) => m & bit(a) && !(m & bit(b)));
  const bOnly = atoms.some((m) => m & bit(b) && !(m & bit(a)));
  if (!both) return { k: "DISJ", a, b };
  if (!aOnly) return { k: "IN", inner: a, outer: b };
  if (!bOnly) return { k: "IN", inner: b, outer: a };
  return { k: "OVER", a, b };
}

// ---------- Explanation lines from the true relations ----------

type Namer = { name: (c: number) => string; circle: (c: number) => string; pair: (a: number, b: number) => string };

function namer(classes: readonly Noun[], l: L, labelOf?: (c: number) => string): Namer {
  if (labelOf) {
    return {
      name: (c) => nounText(classes[c]!, l),
      circle: (c) => t(l, `circle ${labelOf(c)}`, `वृत्त ${labelOf(c)}`, `ਚੱਕਰ ${labelOf(c)}`),
      pair: (a, b) => t(l, `circles ${labelOf(a)} and ${labelOf(b)}`, `वृत्त ${labelOf(a)} और ${labelOf(b)}`, `ਚੱਕਰ ${labelOf(a)} ਅਤੇ ${labelOf(b)}`),
    };
  }
  const o = (c: number) => nounObl(classes[c]!, l);
  return {
    name: (c) => nounText(classes[c]!, l),
    circle: (c) => t(l, `the circle for ${o(c)}`, `${o(c)} वाला वृत्त`, `${o(c)} ਵਾਲਾ ਚੱਕਰ`),
    pair: (a, b) => t(l, `the circles for ${o(a)} and ${o(b)}`, `${o(a)} और ${o(b)} के वृत्त`, `${o(a)} ਅਤੇ ${o(b)} ਦੇ ਚੱਕਰ`),
  };
}

/** One sentence per relation a student must notice, in the group's own words. */
export function relationLines(g: ClassGroup, l: L, labelOf?: (c: number) => string, order?: readonly number[]): string[] {
  const atoms = groupAtoms(g);
  const k = g.classes.length;
  const N = namer(g.classes, l, labelOf);
  const all = (c: number) => (g.classes[c]!.paF ? "ਸਾਰੀਆਂ" : "ਸਾਰੇ");
  const first = order ? order[0]! : 0;
  const [second, third3] = (order ? order.slice(1) : [1, 2]) as [number, number];
  const idx = order ? [...order] : [...Array(k).keys()];
  const pairs: [number, number][] = [];
  for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) pairs.push([idx[a]!, idx[b]!]);
  const rel = new Map(pairs.map(([a, b]) => [`${Math.min(a, b)}${Math.max(a, b)}`, relation(atoms, a, b)]));
  const R = (a: number, b: number) => rel.get(a < b ? `${a}${b}` : `${b}${a}`)!;
  const inside = (a: number, b: number) => {
    const r = R(a, b);
    return r.k === "IN" && r.inner === a && r.outer === b;
  };
  const lines: string[] = [];

  if (k === 3 && pairs.every(([a, b]) => R(a, b).k === "DISJ")) {
    const names = joinList(idx.map(N.name), l);
    lines.push(
      t(
        l,
        `${capitalise(names)} are three separate classes with nothing in common, so the three circles do not meet.`,
        `${names} तीनों पूरी तरह अलग-अलग वर्ग हैं, इसलिए तीनों वृत्त एक-दूसरे को नहीं छूते।`,
        `${names} ਤਿੰਨੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਵੱਖਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ ਹਨ, ਇਸ ਲਈ ਤਿੰਨੇ ਚੱਕਰ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਨਹੀਂ ਛੂੰਹਦੇ।`,
      ),
    );
    return lines;
  }

  // A class that shares nothing with two overlapping classes gets one line of its own.
  let apart = -1;
  if (k === 3) {
    for (const c of idx) {
      const [a, b] = idx.filter((x) => x !== c) as [number, number];
      if (R(c, a).k === "DISJ" && R(c, b).k === "DISJ" && R(a, b).k === "OVER") apart = c;
    }
  }

  for (const [a, b] of pairs) {
    if (a === apart || b === apart) continue;
    const r = R(a, b);
    const third = idx.find((x) => x !== a && x !== b);
    if (third !== undefined) {
      // Skip what follows from the other lines.
      if (r.k === "IN" && inside(r.inner, third) && inside(third, r.outer)) continue;
      if (r.k === "DISJ" && ((inside(a, third) && R(third, b).k === "DISJ") || (inside(b, third) && R(third, a).k === "DISJ"))) continue;
    }
    if (r.k === "IN") {
      const p = N.name(r.inner);
      const q = N.name(r.outer);
      lines.push(
        t(
          l,
          `All ${p} are ${q}, so ${N.circle(r.inner)} lies inside ${N.circle(r.outer)}.`,
          `सभी ${p} ${q} हैं, इसलिए ${N.circle(r.inner)} ${labelOf ? N.circle(r.outer) : N.circle(r.outer).replace(/वाला वृत्त$/, "वाले वृत्त")} के अंदर है।`,
          `${all(r.inner)} ${p} ${q} ਹਨ, ਇਸ ਲਈ ${N.circle(r.inner)} ${labelOf ? N.circle(r.outer) : N.circle(r.outer).replace(/ਵਾਲਾ ਚੱਕਰ$/, "ਵਾਲੇ ਚੱਕਰ")} ਦੇ ਅੰਦਰ ਹੈ।`,
        ),
      );
    } else if (r.k === "DISJ") {
      const p = N.name(a);
      const q = N.name(b);
      lines.push(
        t(
          l,
          `No ${p} are ${q}, so ${N.pair(a, b)} do not meet.`,
          `${p} और ${q} पूरी तरह अलग-अलग वर्ग हैं, इसलिए ${N.pair(a, b)} एक-दूसरे को नहीं छूते।`,
          `${p} ਅਤੇ ${q} ਪੂਰੀ ਤਰ੍ਹਾਂ ਵੱਖਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ ਹਨ, ਇਸ ਲਈ ${N.pair(a, b)} ਇੱਕ-ਦੂਜੇ ਨੂੰ ਨਹੀਂ ਛੂੰਹਦੇ।`,
        ),
      );
    } else {
      const p = N.name(a);
      const q = N.name(b);
      lines.push(
        t(
          l,
          `Some ${p} are ${q} and some are not, so ${N.pair(a, b)} overlap.`,
          `कुछ ${p} ${q} हैं और कुछ नहीं, इसलिए ${N.pair(a, b)} एक-दूसरे को काटते हैं।`,
          `ਕੁਝ ${p} ${q} ਹਨ ਅਤੇ ਕੁਝ ਨਹੀਂ, ਇਸ ਲਈ ${N.pair(a, b)} ਇੱਕ-ਦੂਜੇ ਨੂੰ ਕੱਟਦੇ ਹਨ।`,
        ),
      );
    }
  }

  if (apart >= 0) {
    const [a, b] = idx.filter((x) => x !== apart) as [number, number];
    const own = labelOf
      ? t(l, `circle ${labelOf(apart)}`, `वृत्त ${labelOf(apart)}`, `ਚੱਕਰ ${labelOf(apart)}`)
      : N.circle(apart);
    lines.push(
      t(
        l,
        `${capitalise(N.name(apart))} are neither ${N.name(a)} nor ${N.name(b)}, so ${own} stands apart.`,
        `${N.name(apart)} न तो ${N.name(a)} हैं और न ही ${N.name(b)}, इसलिए ${own} अलग है।`,
        `${N.name(apart)} ਨਾ ਤਾਂ ${N.name(a)} ਹਨ ਅਤੇ ਨਾ ਹੀ ${N.name(b)}, ਇਸ ਲਈ ${own} ਵੱਖਰਾ ਹੈ।`,
      ),
    );
  }

  if (k === 3 && pairs.every(([a, b]) => R(a, b).k === "OVER") && atoms.includes(7)) {
    lines.push(
      t(
        l,
        `Some ${N.name(first)} are both ${N.name(second)} and ${N.name(third3)}, so all three circles share a middle part.`,
        `कुछ ${N.name(first)} ${N.name(second)} भी हैं और ${N.name(third3)} भी, इसलिए तीनों वृत्तों का एक साझा बीच का भाग है।`,
        `ਕੁਝ ${N.name(first)} ${N.name(second)} ਵੀ ਹਨ ਅਤੇ ${N.name(third3)} ਵੀ, ਇਸ ਲਈ ਤਿੰਨਾਂ ਚੱਕਰਾਂ ਦਾ ਇੱਕ ਸਾਂਝਾ ਵਿਚਕਾਰਲਾ ਹਿੱਸਾ ਹੈ।`,
      ),
    );
  }
  return lines;
}

// ---------- Diagram-choice questions (CP001, CP002, CP003) ----------

type DiagramOption = { topology: VennTopologyId; /** circle i shows the class with letter index assign[i] */ assign: readonly number[]; key: string };

function labelledOption(topology: VennTopologyId, assign: readonly number[]): DiagramOption {
  return { topology, assign, key: atomKey(topologyAtoms(topology).map((m) => mapMask(m, assign))) };
}

const symDiff = (a: string, b: string) => {
  const x = new Set(a.split(","));
  const y = new Set(b.split(","));
  return [...x].filter((m) => !y.has(m)).length + [...y].filter((m) => !x.has(m)).length;
};

/** Correct labelled diagram and three that each break at least one relation. */
function labelledOptions(g: ClassGroup, pos: readonly number[], r: ReturnType<typeof rng>): DiagramOption[] {
  const k = g.classes.length;
  const correct = labelledOption(g.topology, pos);
  if (k === 2) {
    const all = [
      labelledOption("TWO_DISJOINT", [0, 1]),
      labelledOption("TWO_PARTIAL_OVERLAP", [0, 1]),
      labelledOption("TWO_CONTAINMENT", [0, 1]),
      labelledOption("TWO_CONTAINMENT", [1, 0]),
    ];
    return [correct, ...all.filter((o) => o.key !== correct.key)];
  }
  const byKey = new Map<string, DiagramOption>();
  for (const topology of r.shuffle(THREE_TOPOLOGIES)) {
    for (const p of r.shuffle(PERMS3)) {
      const o = labelledOption(topology, p);
      if (o.key !== correct.key && !byKey.has(o.key)) byKey.set(o.key, o);
    }
  }
  const pool = [...byKey.values()];
  const chosen: DiagramOption[] = [];
  const sameShape = pool.filter((o) => o.topology === correct.topology);
  if (sameShape.length && r.next() < 0.7) chosen.push(r.pick(sameShape));
  const ranked = pool
    .filter((o) => !chosen.includes(o))
    .map((o) => ({ o, score: symDiff(o.key, correct.key) + r.next() * 2.5 }))
    .sort((a, b) => a.score - b.score)
    .map((x) => x.o);
  for (const o of ranked) {
    if (chosen.length === 3) break;
    if (chosen.some((c) => c.topology === o.topology)) continue;
    chosen.push(o);
  }
  return [correct, ...chosen];
}

/** Unlabelled diagrams: the right shape and three shapes that cannot be labelled to fit. */
function unlabelledOptions(g: ClassGroup, r: ReturnType<typeof rng>): VennTopologyId[] {
  const right = shapeKey(topologyAtoms(g.topology), 3);
  const others = THREE_TOPOLOGIES.filter((x) => shapeKey(topologyAtoms(x), 3) !== right);
  const ranked = others
    .map((o) => {
      const best = Math.min(...PERMS3.map((p) => symDiff(atomKey(topologyAtoms(o).map((m) => mapMask(m, p))), atomKey(topologyAtoms(g.topology)))));
      return { o, score: best + r.next() * 3 };
    })
    .sort((a, b) => a.score - b.score)
    .map((x) => x.o);
  return [g.topology, ...ranked.slice(0, 3)];
}

const diagramStemIntro = (classes: readonly Noun[], order: readonly number[], l: L) => {
  const parts = order.map((c, j) => ({ L: CIRCLE_LETTERS[j]!, en: nounText(classes[c]!, "en"), o: nounObl(classes[c]!, l) }));
  const en = joinList(
    parts.map((p, j) => (j === 0 ? `${p.L} stands for ${p.en}` : `${p.L} for ${p.en}`)),
    "en",
  );
  return t(
    l,
    `In the diagrams below, ${en}.`,
    `नीचे दिए गए आरेखों में ${joinList(parts.map((p) => `${p.L} ${p.o} को`), "hi")} दर्शाता है।`,
    `ਹੇਠਾਂ ਦਿੱਤੇ ਚਿੱਤਰਾਂ ਵਿੱਚ ${joinList(parts.map((p) => `${p.L} ${p.o} ਨੂੰ`), "pa")} ਦਰਸਾਉਂਦਾ ਹੈ।`,
  );
};

const finalDiagram = (L: string, l: L) => t(l, `So, diagram ${L} is correct.`, `इसलिए, आरेख ${L} सही है।`, `ਇਸ ਲਈ, ਚਿੱਤਰ ${L} ਸਹੀ ਹੈ।`);

type Built = {
  stem: string;
  options: string[];
  optionSvgs?: string[];
  stimulusSvgs?: string[];
  correctIndex: number;
  explanation: string[];
  operation: string;
  optionKeys: string[];
  meta: Record<string, unknown>;
  subtopic: string;
};

function buildLabelled(cp: "VEN-CP001" | "VEN-CP002", g: ClassGroup, seed: string, l: L): Built {
  const r = rng(`${seed}:labelled`);
  const k = g.classes.length;
  const order = r.shuffle([...Array(k).keys()]); // letter j names class order[j]
  const pos = order.map((_, c) => order.indexOf(c)); // class c has letter pos[c]
  const opts = r.shuffle(labelledOptions(g, pos, r));
  const correctIndex = opts.findIndex((o) => o.topology === g.topology && o.assign.every((x, i) => x === pos[i]));
  const svgs = opts.map((o) => renderVennTopologySvg(o.topology, o.assign.map((j) => CIRCLE_LETTERS[j]!)));
  const stem = [
    diagramStemIntro(g.classes, order, l),
    t(l, "Which diagram best represents the relationship between them?", "कौन-सा आरेख इनके बीच के संबंध को सबसे अच्छा दर्शाता है?", "ਕਿਹੜਾ ਚਿੱਤਰ ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਸੰਬੰਧ ਨੂੰ ਸਭ ਤੋਂ ਵਧੀਆ ਦਰਸਾਉਂਦਾ ਹੈ?"),
  ].join(" ");
  const explanation = [...relationLines(g, l, (c) => CIRCLE_LETTERS[pos[c]!]!, order), finalDiagram(letter(correctIndex), l)];
  return {
    stem,
    options: opts.map((_, i) => letter(i)),
    optionSvgs: svgs,
    correctIndex,
    explanation,
    operation: "RELATIONS_TO_DIAGRAM",
    optionKeys: opts.map((o) => o.key),
    subtopic: cp === "VEN-CP001" ? "Two-class relationship diagrams" : "Three-class relationship diagrams",
    meta: {
      classGroupId: g.id,
      topologyId: g.topology,
      circleLetters: order.map((c, j) => ({ letter: CIRCLE_LETTERS[j], class: g.classes[c]!.en })),
      correctAtoms: opts[correctIndex]!.key,
      optionTopologies: opts.map((o) => o.topology),
      optionAssignments: opts.map((o) => o.assign),
    },
  };
}

function buildDirect(g: ClassGroup, seed: string, l: L): Built {
  const r = rng(`${seed}:direct`);
  const shown = r.shuffle([0, 1, 2]);
  const opts = r.shuffle(unlabelledOptions(g, r));
  const correctIndex = opts.indexOf(g.topology);
  const names = shown.map((c) => nounText(g.classes[c]!, l));
  const list = (l === "en" ? names.map(capitalise) : names).join(", ");
  const stem = `${t(
    l,
    "Select the Venn diagram that best represents the relationship between the following classes.",
    "उस वेन आरेख का चयन करें जो निम्नलिखित वर्गों के बीच के संबंध को सबसे अच्छा निरूपित करता है।",
    "ਉਸ ਵੇਨ ਚਿੱਤਰ ਦੀ ਚੋਣ ਕਰੋ ਜੋ ਹੇਠ ਲਿਖੀਆਂ ਸ਼੍ਰੇਣੀਆਂ ਵਿਚਕਾਰ ਸੰਬੰਧ ਨੂੰ ਸਭ ਤੋਂ ਵਧੀਆ ਦਰਸਾਉਂਦਾ ਹੈ।",
  )}\n${list}`;
  return {
    stem,
    options: opts.map((_, i) => letter(i)),
    optionSvgs: opts.map((o) => renderVennTopologySvg(o, undefined, false)),
    correctIndex,
    explanation: [...relationLines(g, l, undefined, shown), finalDiagram(letter(correctIndex), l)],
    operation: "CATEGORIES_TO_DIAGRAM",
    optionKeys: opts.map((o) => shapeKey(topologyAtoms(o), 3)),
    subtopic: "Classes to Venn diagram",
    meta: { classGroupId: g.id, topologyId: g.topology, classOrder: shown.map((c) => g.classes[c]!.en), optionTopologies: opts },
  };
}

function buildReverse(g: ClassGroup, seed: string, l: L): Built {
  const r = rng(`${seed}:reverse`);
  const right = shapeKey(topologyAtoms(g.topology), 3);
  const text = (x: ClassGroup, rr: ReturnType<typeof rng>) => {
    const names = rr.shuffle(x.classes).map((c) => nounText(c, l));
    return (l === "en" ? names.map(capitalise) : names).join(", ");
  };
  const candidates = r.shuffle(TRIPLE_GROUPS.filter((x) => shapeKey(topologyAtoms(x.topology), 3) !== right));
  const picked: ClassGroup[] = [];
  for (const c of candidates) {
    if (picked.length === 3) break;
    if (picked.some((p) => p.topology === c.topology)) continue;
    picked.push(c);
  }
  const groups = r.shuffle([g, ...picked]);
  const correctIndex = groups.indexOf(g);
  const options = groups.map((x) => text(x, rng(`${seed}:order:${x.id}`)));
  const stem = t(
    l,
    "Which of the following sets of classes is best represented by the given Venn diagram?",
    "दिया गया वेन आरेख निम्नलिखित में से किन वर्गों के बीच के संबंध को सबसे अच्छा निरूपित करता है?",
    "ਦਿੱਤਾ ਗਿਆ ਵੇਨ ਚਿੱਤਰ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਨ੍ਹਾਂ ਸ਼੍ਰੇਣੀਆਂ ਵਿਚਕਾਰ ਸੰਬੰਧ ਨੂੰ ਸਭ ਤੋਂ ਵਧੀਆ ਦਰਸਾਉਂਦਾ ਹੈ?",
  );
  const end = t(
    l,
    `These relations match the given diagram, so the answer is option ${letter(correctIndex)}: ${options[correctIndex]}.`,
    `ये संबंध दिए गए आरेख से मेल खाते हैं, इसलिए उत्तर विकल्प ${letter(correctIndex)} है: ${options[correctIndex]}।`,
    `ਇਹ ਸੰਬੰਧ ਦਿੱਤੇ ਗਏ ਚਿੱਤਰ ਨਾਲ ਮੇਲ ਖਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਉੱਤਰ ਵਿਕਲਪ ${letter(correctIndex)} ਹੈ: ${options[correctIndex]}।`,
  );
  return {
    stem,
    options,
    stimulusSvgs: [renderVennTopologySvg(g.topology, undefined, false)],
    correctIndex,
    explanation: [...relationLines(g, l), end],
    operation: "DIAGRAM_TO_CATEGORIES",
    optionKeys: groups.map((x) => shapeKey(topologyAtoms(x.topology), 3)),
    subtopic: "Venn diagram to classes",
    meta: { classGroupId: g.id, topologyId: g.topology, optionGroups: groups.map((x) => x.id) },
  };
}

// ---------- Numbered-part questions (CP004) ----------

const NUMBER_BADGE = (x: number, y: number, n: number, m: number, highlight: boolean) =>
  `<g data-mask="${m}"><circle cx="${x}" cy="${y}" r="9" fill="${highlight ? "#ffd6d6" : "#fff2bb"}" stroke="${highlight ? "#b3261e" : "#9b6c00"}" stroke-width="1.2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="${highlight ? "#b3261e" : "#533700"}">${n}</text></g>`;

/** Labelled diagram with a number in every part (including outside all circles). */
export function numberedDiagramSvg(topology: VennTopologyId, numbers: ReadonlyMap<number, number>, highlight: readonly number[] = []): string {
  const samples = topologySamples(topology);
  const k = getVennTopologyGeometry(topology).circles.length;
  const badges = [...numbers.entries()]
    .map(([m, n]) => {
      const p = samples.get(m)!.best;
      return NUMBER_BADGE(Math.round(p.x), Math.round(p.y), n, m, highlight.includes(m));
    })
    .join("");
  return renderVennTopologySvg(topology, CIRCLE_LETTERS.slice(0, k)).replace(
    "</svg>",
    `<g aria-label="Numbered parts">${badges}</g></svg>`,
  );
}

const CP004_QUERIES: Record<Difficulty, (sets: 2 | 3) => Query[]> = {
  Easy: (sets) =>
    sets === 2
      ? [{ k: "only", i: 0 }, { k: "only", i: 1 }, { k: "both" }, { k: "none" }]
      : [{ k: "only", i: 0 }, { k: "only", i: 1 }, { k: "only", i: 2 }, { k: "all3" }, { k: "none" }],
  Medium: () => [
    { k: "pairNot", i: 0, j: 1 },
    { k: "pairNot", i: 0, j: 2 },
    { k: "pairNot", i: 1, j: 2 },
  ],
  Hard: () => [
    { k: "xNotY", i: 0, j: 1 },
    { k: "xNotY", i: 1, j: 2 },
    { k: "xNotY", i: 2, j: 0 },
    { k: "exactlyOne" },
    { k: "exactlyTwo" },
    { k: "atLeastTwo" },
  ],
};

const partWhere = (m: number, sets: 2 | 3, l: L) => {
  const ins = [...Array(sets).keys()].filter((p) => m & bit(p)).map((p) => CIRCLE_LETTERS[p]!);
  const outs = [...Array(sets).keys()].filter((p) => !(m & bit(p))).map((p) => CIRCLE_LETTERS[p]!);
  if (!ins.length) return t(l, "Outside all the circles", "सभी वृत्तों के बाहर", "ਸਾਰੇ ਚੱਕਰਾਂ ਤੋਂ ਬਾਹਰ");
  const i = joinList(ins, l);
  if (!outs.length) return t(l, `Inside ${i}`, `${i} के अंदर`, `${i} ਦੇ ਅੰਦਰ`);
  const o = joinList(outs, l);
  return t(l, `Inside ${i}, outside ${o}`, `${i} के अंदर, ${o} के बाहर`, `${i} ਦੇ ਅੰਦਰ, ${o} ਤੋਂ ਬਾਹਰ`);
};

const numberList = (ns: readonly number[], l: L) => joinList([...ns].sort((a, b) => a - b).map(String), l);

function buildRegion(difficulty: Difficulty, seed: string, l: L): Built {
  const r = rng(`${seed}:region`);
  const sets: 2 | 3 = difficulty === "Easy" && r.next() < 0.4 ? 2 : 3;
  const topology: VennTopologyId = sets === 2 ? "TWO_PARTIAL_OVERLAP" : "THREE_PAIRWISE_OVERLAP_WITH_TRIPLE";
  const s: Scenario = r.pick(SCENARIOS);
  const idx = r.shuffle([0, 1, 2]).slice(0, sets);
  const q = r.pick(CP004_QUERIES[difficulty](sets));
  const masks = [...Array(sets === 2 ? 4 : 8).keys()];
  const values = r.shuffle([...Array(sets === 2 ? 9 : 12).keys()].map((x) => x + 1)).slice(0, masks.length);
  const numbers = new Map(masks.map((m, i) => [m, values[i]!]));
  const want = queryMasks(q, sets);
  const correct = want.map((m) => numbers.get(m)!);
  const multi = want.length > 1;

  let options: string[];
  if (!multi) {
    const m = want[0]!;
    const near = r.shuffle([...new Set([m ^ 1, m ^ 2, ...(sets === 3 ? [m ^ 4] : []), ...masks])].filter((x) => x !== m && x < masks.length));
    options = [String(correct[0]), ...near.slice(0, 3).map((x) => String(numbers.get(x)))];
  } else {
    const wrong = new Set<string>();
    const right = numberList(correct, l);
    const tries = r.shuffle(masks);
    for (const add of tries) {
      if (wrong.size >= 3) break;
      for (const drop of r.shuffle(want)) {
        const swapped = add === drop || want.includes(add) ? want.filter((x) => x !== drop) : [...want.filter((x) => x !== drop), add];
        if (swapped.length < 2) continue;
        const text = numberList(swapped.map((x) => numbers.get(x)!), l);
        if (text !== right) wrong.add(text);
        if (wrong.size >= 3) break;
      }
    }
    options = [right, ...[...wrong].slice(0, 3)];
  }
  const shuffled = r.shuffle(options);
  const correctIndex = shuffled.indexOf(options[0]!);

  const items = idx.map((p) => s.items[p]![l]);
  const v = t(l, s.verb.en, s.verb.hi, s.verb.pa);
  const circles = CIRCLE_LETTERS.slice(0, sets);
  const mapping = t(
    l,
    `In the given diagram, circles ${joinList(circles, "en")} represent ${s.people.en} who ${v} ${joinList(items, "en")} respectively.`,
    `दिए गए आरेख में वृत्त ${joinList(circles, "hi")} क्रमशः उन ${s.peopleObl.hi} को दर्शाते हैं जो ${joinList(items, "hi")} ${v}।`,
    `ਦਿੱਤੇ ਗਏ ਚਿੱਤਰ ਵਿੱਚ ਚੱਕਰ ${joinList(circles, "pa")} ਕ੍ਰਮਵਾਰ ਉਨ੍ਹਾਂ ${s.peopleObl.pa} ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ ਜੋ ${joinList(items, "pa")} ${v}।`,
  );
  const ph = phrase(s, idx, sets, q, l);
  const marked = t(l, "Each part of the diagram is marked with a number.", "आरेख के हर भाग पर एक संख्या लिखी है।", "ਚਿੱਤਰ ਦੇ ਹਰ ਹਿੱਸੇ ਉੱਤੇ ਇੱਕ ਸੰਖਿਆ ਲਿਖੀ ਹੈ।");
  const ask = multi
    ? t(
        l,
        `Which numbers together represent the ${s.people.en} who ${ph}?`,
        `कौन-सी संख्याएँ मिलकर उन ${s.peopleObl.hi} को दर्शाती हैं जो ${ph}?`,
        `ਕਿਹੜੀਆਂ ਸੰਖਿਆਵਾਂ ਮਿਲ ਕੇ ਉਨ੍ਹਾਂ ${s.peopleObl.pa} ਨੂੰ ਦਰਸਾਉਂਦੀਆਂ ਹਨ ਜੋ ${ph}?`,
      )
    : t(
        l,
        `Which number represents the ${s.people.en} who ${ph}?`,
        `कौन-सी संख्या उन ${s.peopleObl.hi} को दर्शाती है जो ${ph}?`,
        `ਕਿਹੜੀ ਸੰਖਿਆ ਉਨ੍ਹਾਂ ${s.peopleObl.pa} ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ ਜੋ ${ph}?`,
      );
  const lead = multi
    ? t(l, `The ${s.people.en} who ${ph} are in these parts:`, `जो ${s.people.hi} ${ph}, वे इन भागों में हैं:`, `ਜੋ ${s.people.pa} ${ph}, ਉਹ ਇਨ੍ਹਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ ਹਨ:`)
    : t(l, `The ${s.people.en} who ${ph} are in this part:`, `जो ${s.people.hi} ${ph}, वे इस भाग में हैं:`, `ਜੋ ${s.people.pa} ${ph}, ਉਹ ਇਸ ਹਿੱਸੇ ਵਿੱਚ ਹਨ:`);
  const partLines = want.map((m) => `${partWhere(m, sets, l)}: ${numbers.get(m)}`);
  const answer = shuffled[correctIndex]!;
  const end = t(l, `So, the answer is ${answer}.`, `इसलिए, उत्तर ${answer} है।`, `ਇਸ ਲਈ, ਉੱਤਰ ${answer} ਹੈ।`);
  return {
    stem: [mapping, marked, ask].join(" "),
    options: shuffled,
    stimulusSvgs: [numberedDiagramSvg(topology, numbers)],
    correctIndex,
    explanation: [lead, ...partLines, end],
    operation: "REGION_IDENTIFICATION",
    optionKeys: shuffled,
    subtopic: "Reading numbered parts of a Venn diagram",
    meta: {
      scenarioId: s.id,
      topologyId: topology,
      sets,
      setIndexes: idx,
      queryKey: queryKey(q),
      query: q,
      regionNumbers: Object.fromEntries(numbers),
      selectedMasks: want,
      explanationSvg: numberedDiagramSvg(topology, numbers, want),
    },
  };
}

// ---------- Items and batches ----------

function pickGroup(pool: readonly ClassGroup[], difficulty: Difficulty, r: ReturnType<typeof rng>): ClassGroup {
  const fit = pool.filter((g) => g.classes.length === 2 || topologyDifficulty(g.topology) === difficulty);
  return r.pick(fit.length ? fit : pool);
}

export function buildExamLogicItem(cp: LogicCp, difficulty: Difficulty, seed: string, l: L, form?: Cp003Form) {
  const r = rng(`${seed}:pick`);
  let b: Built;
  if (cp === "VEN-CP001") b = buildLabelled(cp, r.pick(PAIR_GROUPS), seed, l);
  else if (cp === "VEN-CP002") b = buildLabelled(cp, pickGroup(TRIPLE_GROUPS, difficulty, r), seed, l);
  else if (cp === "VEN-CP003") {
    const g = pickGroup(TRIPLE_GROUPS, difficulty, r);
    b = (form ?? (r.next() < 0.5 ? "DIRECT" : "REVERSE")) === "DIRECT" ? buildDirect(g, seed, l) : buildReverse(g, seed, l);
  } else b = buildRegion(difficulty, seed, l);
  const op = b.operation;
  const { explanationSvg, ...meta } = b.meta as { explanationSvg?: string } & Record<string, unknown>;
  const id = `${cp}:${(meta.classGroupId ?? meta.scenarioId) as string}:${hash(seed)}:${l}`;
  return {
    ...lifecycle,
    id,
    questionId: id,
    packageId: "VEN-001",
    patternId: cp,
    cpId: cp,
    checkpointId: cp,
    subject: "Reasoning Ability",
    contentDomain: "Logical Venn diagrams",
    topic: "Venn Diagrams",
    subtopic: b.subtopic,
    language: l,
    locale: LOCALE[l],
    stem: b.stem,
    text: b.stem,
    options: b.options,
    optionLabels: ["A", "B", "C", "D"],
    ...(b.optionSvgs ? { optionSvgs: b.optionSvgs } : {}),
    ...(b.stimulusSvgs ? { stimulusSvgs: b.stimulusSvgs } : {}),
    ...(explanationSvg ? { explanationSvgs: [explanationSvg] } : {}),
    correctIndex: b.correctIndex,
    correct: b.correctIndex,
    answer: letter(b.correctIndex),
    canonicalAnswer: b.options[b.correctIndex]!,
    explanation: b.explanation.join("\n"),
    optionDetails: b.options.map((text, i) => ({
      label: letter(i),
      text,
      ...(b.optionSvgs ? { svg: b.optionSvgs[i] } : {}),
      isCorrect: i === b.correctIndex,
      semanticKey: b.optionKeys[i],
    })),
    difficulty,
    difficultyLabel: difficulty,
    difficultyAuthority: "EXAM_STANDARD_STEP_COUNT",
    questionOperation: op,
    qlId: ven001QlForOperation(op),
    permanentQlId: ven001QlForOperation(op),
    generationSeed: seed,
    ...REVIEW_FLAGS,
    semanticMetadata: { examStandard: "VEN_001_EXAM_V2", ...meta },
    validation: {
      exactlyOneCorrect: b.optionKeys.filter((k) => k === b.optionKeys[b.correctIndex]).length === 1,
      distinctOptions: new Set(b.options).size === 4 && new Set(b.optionKeys).size === 4,
      optionCount: b.options.length,
      localeParityPendingHumanReview: false,
    },
  };
}

export function isVen001ExamLogicRequest(r: QuestionStudioGenerationRequest): boolean {
  return r.packageId === "VEN-001" && requestSelectors(r).some((x) => LOGIC_SELECTORS.has(x));
}

export function generateVen001ExamLogicBatch(r: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  if (r.runtimeMode && r.runtimeMode !== "review-only") throw new Error("VEN-001 diagram questions are review-only");
  const lang = (r.language ?? "en") as L;
  if (!(lang === "en" || lang === "hi" || lang === "pa")) throw new Error(`Unsupported VEN-001 language: ${lang}`);
  const sel = requestSelectors(r).find((x) => LOGIC_SELECTORS.has(x))!;
  const cp = (sel.startsWith("VEN-CP003") ? "VEN-CP003" : sel) as LogicCp;
  const form: Cp003Form | undefined = sel === "VEN-CP003-DIRECT" ? "DIRECT" : sel === "VEN-CP003-REVERSE" ? "REVERSE" : undefined;
  const count = reviewCount(r);
  const seed = typeof r.seed === "string" && r.seed.trim() ? r.seed : `ven001-exam-${sel}`;
  const wanted = requestedDifficulty(r);
  const levels = EXAM_LOGIC_DIFFICULTIES[cp];
  if (wanted && !levels.includes(wanted)) throw new Error(`${cp} has no ${wanted} questions`);
  const questions = [];
  const seen = new Set<string>();
  for (let i = 0, attempt = 0; questions.length < count && attempt < count * 60; attempt++) {
    const difficulty = wanted ?? levels[(i + hash(seed)) % levels.length]!;
    const mixedForm = cp === "VEN-CP003" && !form ? (i % 2 === 0 ? "DIRECT" : "REVERSE") : form;
    const itemSeed = `${seed}:${sel}:${attempt}`;
    const q = buildExamLogicItem(cp, difficulty, itemSeed, lang, mixedForm);
    const en = lang === "en" ? q : buildExamLogicItem(cp, difficulty, itemSeed, "en", mixedForm);
    // Prefer new class groups; allow a repeat with a different answer position only when the pool runs short.
    const group = (en.semanticMetadata as { classGroupId?: string }).classGroupId ?? "";
    const key = attempt < count * 30 ? `${en.stem}|${group}` : `${en.stem}|${en.correctIndex}|${en.options.join("|")}`;
    if (seen.has(key) || !q.validation.exactlyOneCorrect || !q.validation.distinctOptions) continue;
    seen.add(key);
    questions.push(q);
    i++;
  }
  if (questions.length < count) throw new Error(`${cp} could not build ${count} distinct questions`);
  const op = questions[0]!.questionOperation;
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: "VEN-001",
      chapterId: "VEN-001",
      runtimeMode: "review-only",
      requestedOperation: op,
      requestedCheckpoint: cp,
      language: lang,
      seed,
      count,
      reviewOnly: true,
      questionBankWritable: false,
      productionReleaseAuthorized: false,
    },
  } as unknown as QuestionStudioGenerationResult;
}

export { stop, popcount };
