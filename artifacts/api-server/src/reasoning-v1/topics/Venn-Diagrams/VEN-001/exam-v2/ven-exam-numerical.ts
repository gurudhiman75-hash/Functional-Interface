// Exam-standard counting questions for VEN-CP005 to VEN-CP010 and the conditional caselet VEN-CP012.
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { ven001QlForOperation } from "../ql-registry.ts";
import {
  LOCALE,
  MINUS,
  REVIEW_FLAGS,
  arrangeOptions,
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
import { howMany, item, partName, phrase, queryKey, queryMasks, soCount, statement, type Query, type Stat } from "./ven-exam-phrases.ts";
import { SCENARIOS, vPos, vNeg, type Scenario } from "./ven-exam-scenarios.ts";
import {
  answerPlan,
  grand,
  masksOf,
  pairOf,
  pickDistractors,
  slipValues,
  solveLines,
  sumMasks,
  totalOf,
  type Ctx,
  type DataForm,
  type Sets,
  type State,
} from "./ven-exam-solve.ts";

export const EXAM_NUMERICAL_CP_IDS = ["VEN-CP005", "VEN-CP006", "VEN-CP007", "VEN-CP008", "VEN-CP009", "VEN-CP010", "VEN-CP012"] as const;
export type ExamNumericalCp = (typeof EXAM_NUMERICAL_CP_IDS)[number];

const OPERATION: Record<ExamNumericalCp, string> = {
  "VEN-CP005": "SET_COUNT",
  "VEN-CP006": "SET_COUNT",
  "VEN-CP007": "PERCENTAGE_RATIO",
  "VEN-CP008": "SOLVE_UNKNOWN",
  "VEN-CP009": "CASELET_COUNT",
  "VEN-CP010": "OVERLAP_BOUNDS",
  "VEN-CP012": "CONDITIONAL_CASELET",
};
const SUBTOPIC: Record<ExamNumericalCp, string> = {
  "VEN-CP005": "Two-group counts",
  "VEN-CP006": "Three-group counts",
  "VEN-CP007": "Percentages and ratios",
  "VEN-CP008": "Finding a missing count",
  "VEN-CP009": "Three-group caselet",
  "VEN-CP010": "Least and greatest possible overlap",
  "VEN-CP012": "Conditional caselet",
};
export const EXAM_NUMERICAL_DIFFICULTIES: Record<ExamNumericalCp, readonly Difficulty[]> = {
  "VEN-CP005": ["Easy", "Medium", "Hard"],
  "VEN-CP006": ["Easy", "Medium", "Hard"],
  "VEN-CP007": ["Easy", "Medium", "Hard"],
  "VEN-CP008": ["Easy", "Medium", "Hard"],
  "VEN-CP009": ["Medium", "Hard"],
  "VEN-CP010": ["Easy", "Medium", "Hard"],
  "VEN-CP012": ["Medium", "Hard"],
};

type R = ReturnType<typeof rng>;

// ---------- region states ----------
function state2(R: R): State {
  for (;;) {
    const r = [R.int(5, 40), R.int(12, 60), R.int(10, 55), R.int(5, 30)];
    if (r[1] !== r[2] && new Set(r).size >= 3) return r;
  }
}
function state3(R: R): State {
  for (;;) {
    const r = [R.int(4, 30), R.int(10, 45), R.int(10, 45), R.int(3, 18), R.int(10, 45), R.int(3, 18), R.int(3, 18), R.int(2, 12)];
    if (new Set(r).size >= 6) return r;
  }
}
/** Percentages that are multiples of 5 and add up to 100. */
function pct2(R: R): State {
  for (;;) {
    const r3 = 5 * R.int(2, 6);
    const r0 = 5 * R.int(1, 5);
    const r1 = 5 * R.int(2, 10);
    const r2 = 100 - r3 - r0 - r1;
    if (r2 >= 10 && r2 !== r1) return [r0, r1, r2, r3];
  }
}
function pct3(R: R): State {
  for (;;) {
    const r = [5 * R.int(1, 3), 0, 0, 5 * R.int(1, 2), 0, 5 * R.int(1, 2), 5 * R.int(1, 2), 5 * R.int(1, 2)];
    const rest = 100 - r.reduce((a, b) => a + b, 0);
    const a = 5 * R.int(2, 6);
    const b = 5 * R.int(2, 6);
    const c = rest - a - b;
    if (c >= 10 && new Set([a, b, c]).size >= 2) {
      r[1] = a;
      r[2] = b;
      r[4] = c;
      return r;
    }
  }
}
const N_CHOICES = [200, 300, 400, 500, 600, 800];

// ---------- plans ----------
type Base = { sc: Scenario; idx: number[]; sets: Sets };
type Plan =
  | (Base & { kind: "count"; form: DataForm; r: State; q: Query; caselet?: string })
  | (Base & { kind: "pct"; mode: "pct" | "count" | "total"; rp: State; N: number; q: Query })
  | (Base & { kind: "ratio"; form: DataForm; r: State; q1: Query; q2: Query })
  | (Base & { kind: "singles"; r: State; q: Query }) // all are in at least one; both unknown
  | (Base & { kind: "findTotal"; r: State }) // N, A total, both, none -> B total
  | (Base & { kind: "all3"; r: State }) // N, totals, pairs, none -> all three
  | (Base & { kind: "bound"; sub: "maxBoth" | "minBoth" | "maxNeither" | "minUnion" | "minAll3"; T: number[]; N: number; pct: boolean })
  | (Base & { kind: "ratioCond"; r: State; k: number; q: Query }) // only A = k * only B, all in at least one
  | (Base & { kind: "diffCond"; r: State; d: number; q: Query }) // only B = only A + d; A total, none, N given
  | (Base & { kind: "cond3"; r: State; k: number; d: number; q: Query }); // only B = k * only A, only C = only A + d

function scenarioFor(R: R, sets: Sets): Base {
  const sc = R.pick(SCENARIOS);
  const idx = sets === 2 ? R.shuffle([0, 1, 2]).slice(0, 2) : R.shuffle([0, 1, 2]);
  return { sc, idx, sets };
}

function plan(cp: ExamNumericalCp, d: Difficulty, R: R, caseletSeed?: string, caseletSlot?: number): Plan {
  if (cp === "VEN-CP005") {
    const b = scenarioFor(R, 2);
    const r = state2(R);
    if (d === "Easy") {
      const form: DataForm = R.pick(["REG2", "INC2"] as const);
      const q: Query = form === "REG2" ? R.pick<Query>([{ k: "atLeastOne" }, { k: "total", i: 0 }, { k: "total", i: 1 }, { k: "exactlyOne" }]) : { k: "only", i: R.int(0, 1) };
      return { ...b, kind: "count", form, r, q };
    }
    if (d === "Medium") return { ...b, kind: "count", form: "INC2", r, q: R.pick<Query>([{ k: "none" }, { k: "exactlyOne" }, { k: "atLeastOne" }]) };
    return { ...b, kind: "count", form: "INC2N", r, q: R.pick<Query>([{ k: "both" }, { k: "only", i: 0 }, { k: "only", i: 1 }, { k: "exactlyOne" }]) };
  }
  if (cp === "VEN-CP006" || cp === "VEN-CP009") {
    const caseR = caseletSeed ? rng(caseletSeed) : R;
    const b = scenarioFor(caseR, 3);
    const r = state3(caseR);
    if (cp === "VEN-CP009") {
      const pool: Query[] =
        d === "Hard"
          ? [{ k: "none" }, { k: "exactlyOne" }, { k: "exactlyTwo" }, { k: "atLeastTwo" }, { k: "atLeastOne" }]
          : [{ k: "only", i: 0 }, { k: "only", i: 1 }, { k: "only", i: 2 }, { k: "pairNot", i: 0, j: 1 }, { k: "pairNot", i: 1, j: 2 }, { k: "pairNot", i: 0, j: 2 }, { k: "notX", i: 2 }];
      const order = rng(`${caseletSeed}:${d}`).shuffle(pool);
      return { ...b, kind: "count", form: "INC3", r, q: order[(caseletSlot ?? 0) % order.length]!, caselet: caseletSeed };
    }
    if (d === "Easy")
      return {
        ...b,
        kind: "count",
        form: "REG3",
        r,
        q: R.pick<Query>([{ k: "exactlyTwo" }, { k: "exactlyOne" }, { k: "total", i: R.int(0, 2) }, { k: "xNotY", i: 0, j: 1 }, { k: "atLeastTwo" }]),
      };
    if (d === "Medium")
      return { ...b, kind: "count", form: "INC3", r, q: R.pick<Query>([{ k: "only", i: R.int(0, 2) }, { k: "pairNot", i: 0, j: 2 }, { k: "pairNot", i: 1, j: 2 }, { k: "pairNot", i: 0, j: 1 }]) };
    return { ...b, kind: "count", form: "INC3", r, q: R.pick<Query>([{ k: "none" }, { k: "exactlyOne" }, { k: "exactlyTwo" }, { k: "atLeastTwo" }]) };
  }
  if (cp === "VEN-CP007") {
    if (d === "Easy") {
      const b = scenarioFor(R, 2);
      return { ...b, kind: "pct", mode: "pct", rp: pct2(R), N: 100, q: R.pick<Query>([{ k: "only", i: 0 }, { k: "only", i: 1 }, { k: "atLeastOne" }]) };
    }
    if (d === "Medium") {
      if (R.next() < 0.5) {
        const b = scenarioFor(R, 2);
        return { ...b, kind: "pct", mode: "count", rp: pct2(R), N: R.pick(N_CHOICES), q: R.pick<Query>([{ k: "none" }, { k: "exactlyOne" }, { k: "only", i: R.int(0, 1) }]) };
      }
      const b = scenarioFor(R, 2);
      for (;;) {
        const r = state2(R);
        const pairs: [Query, Query][] = [
          [{ k: "only", i: 0 }, { k: "only", i: 1 }],
          [{ k: "only", i: 0 }, { k: "both" }],
          [{ k: "only", i: 1 }, { k: "both" }],
          [{ k: "both" }, { k: "none" }],
        ];
        const [q1, q2] = R.pick(pairs);
        const v1 = sumMasks(r, queryMasks(q1, 2));
        const v2 = sumMasks(r, queryMasks(q2, 2));
        if (v1 !== v2 && gcd(v1, v2) > 1) return { ...b, kind: "ratio", form: R.pick(["INC2", "REG2"] as const), r, q1, q2 };
      }
    }
    if (R.next() < 0.5) {
      const b = scenarioFor(R, 2);
      return { ...b, kind: "pct", mode: "total", rp: pct2(R), N: R.pick(N_CHOICES), q: R.pick<Query>([{ k: "none" }, { k: "both" }, { k: "exactlyOne" }]) };
    }
    const b = scenarioFor(R, 3);
    return { ...b, kind: "pct", mode: "pct", rp: pct3(R), N: 100, q: R.pick<Query>([{ k: "none" }, { k: "exactlyOne" }, { k: "exactlyTwo" }]) };
  }
  if (cp === "VEN-CP008") {
    if (d === "Easy") {
      const b = scenarioFor(R, 2);
      const r = state2(R);
      r[0] = 0;
      return { ...b, kind: "singles", r, q: { k: "both" } };
    }
    if (d === "Medium") {
      const b = scenarioFor(R, 2);
      return R.next() < 0.5 ? { ...b, kind: "count", form: "INC2N", r: state2(R), q: { k: "both" } } : { ...b, kind: "findTotal", r: state2(R) };
    }
    const b = scenarioFor(R, 3);
    return { ...b, kind: "all3", r: state3(R) };
  }
  if (cp === "VEN-CP010") {
    if (d === "Hard" && R.next() < 0.6) {
      const b = scenarioFor(R, 3);
      for (;;) {
        const T = [5 * R.int(12, 18), 5 * R.int(12, 18), 5 * R.int(12, 18)];
        if (T[0]! + T[1]! + T[2]! - 200 >= 5 && new Set(T).size === 3) return { ...b, kind: "bound", sub: "minAll3", T, N: 100, pct: true };
      }
    }
    const b = scenarioFor(R, 2);
    const N = R.pick([40, 50, 60, 80, 90, 100, 120]);
    for (;;) {
      const T = [R.int(Math.ceil(N * 0.35), N - 5), R.int(Math.ceil(N * 0.35), N - 5)];
      if (T[0] === T[1]) continue;
      const minBoth = T[0]! + T[1]! - N;
      const sub = d === "Easy" ? R.pick(["maxBoth", "minUnion"] as const) : d === "Medium" ? R.pick(["minBoth", "maxNeither"] as const) : "minBoth";
      if ((sub === "minBoth" && minBoth < 3) || (sub !== "minBoth" && minBoth > 0 && R.next() < 0.3)) continue;
      const pct = d === "Hard";
      return { ...b, kind: "bound", sub, T: pct ? [T[0]! * (100 / N), T[1]! * (100 / N)].map(Math.round) : T, N: pct ? 100 : N, pct };
    }
  }
  // VEN-CP012
  if (d === "Medium") {
    const b = scenarioFor(R, 2);
    const k = R.int(2, 4);
    const x = R.int(6, 25);
    const r = [0, k * x, x, R.int(5, 30)];
    return { ...b, kind: "ratioCond", r, k, q: R.pick<Query>([{ k: "only", i: 0 }, { k: "total", i: 0 }, { k: "total", i: 1 }, { k: "exactlyOne" }]) };
  }
  if (R.next() < 0.5) {
    const b = scenarioFor(R, 2);
    const x = R.int(10, 40);
    const d2 = R.int(3, 15);
    const r = [R.int(5, 30), x, x + d2, R.int(5, 30)];
    return { ...b, kind: "diffCond", r, d: d2, q: R.pick<Query>([{ k: "both" }, { k: "only", i: 1 }, { k: "total", i: 1 }]) };
  }
  const b = scenarioFor(R, 3);
  const k = R.int(2, 3);
  const x = R.int(8, 20);
  const d3 = R.int(3, 12) * (R.next() < 0.5 ? 1 : -1);
  if (x + d3 < 4) return plan(cp, d, R);
  const r = [R.int(5, 25), x, k * x, R.int(3, 15), x + d3, R.int(3, 15), R.int(3, 15), R.int(2, 10)];
  return { ...b, kind: "cond3", r, k, d: d3, q: R.pick<Query>([{ k: "only", i: 0 }, { k: "only", i: 1 }, { k: "only", i: 2 }, { k: "exactlyOne" }, { k: "total", i: 1 }]) };
}

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : Math.abs(a);
}

// ---------- rendering ----------
const opening = (p: Base, N: number, l: L) => p.sc.frame[l].replace("{N}", String(N));
const sentence = (s: string, l: L) => `${s}${stop(l)}`;
const pp = (p: Base, l: L) => p.sc.people[l];

function dataStats(form: DataForm, r: State, sets: Sets, unit = ""): Stat[][] {
  const n = (x: number) => `${x}${unit}`;
  const T = (p: number) => totalOf(r, sets, p);
  if (form === "INC2") return [[{ k: "total", i: 0, n: n(T(0)) }, { k: "total", i: 1, n: n(T(1)) }, { k: "both", n: n(r[3]!) }]];
  if (form === "INC2N") return [[{ k: "total", i: 0, n: n(T(0)) }, { k: "total", i: 1, n: n(T(1)) }, { k: "none", n: n(r[0]!) }]];
  if (form === "REG2") return [[{ k: "only", i: 0, n: n(r[1]!) }, { k: "only", i: 1, n: n(r[2]!) }, { k: "both", n: n(r[3]!) }]];
  if (form === "INC3")
    return [
      [0, 1, 2].map((p) => ({ k: "total" as const, i: p, n: n(T(p)) })),
      [[0, 1], [1, 2], [0, 2]].map(([a, b]) => ({ k: "pairIncl" as const, i: a!, j: b!, n: n(pairOf(r, 3, a!, b!)) })),
      [{ k: "all3", n: n(r[7]!) }],
    ];
  return [
    [0, 1, 2].map((p) => ({ k: "only" as const, i: p, n: n(r[1 << p]!) })),
    [[0, 1, 3], [1, 2, 6], [0, 2, 5]].map(([a, b, m]) => ({ k: "onlyPair" as const, i: a!, j: b!, n: n(r[m!]!) })),
    [{ k: "all3", n: n(r[7]!) }],
  ];
}

function dataText(p: Base, form: DataForm, r: State, l: L, lead: string, unit = "", firstWithPeople = false): string {
  const groups = dataStats(form, r, p.sets, unit);
  return groups
    .map((g, gi) => {
      const parts = g.map((st, si) => {
        const s = statement(p.sc, p.idx, p.sets, st, l);
        if (gi === 0 && si === 0 && firstWithPeople) {
          const [num, ...rest] = s.split(" ");
          return t(l, `${num} of the ${pp(p, l)} ${rest.join(" ")}`, `${num} ${pp(p, l)} ${rest.join(" ")}`, `${num} ${pp(p, l)} ${rest.join(" ")}`);
        }
        return s;
      });
      const body = joinList(parts, l);
      return sentence(gi === 0 ? `${lead}, ${body}` : body, l);
    })
    .join(" ");
}

function intro(p: Base, form: DataForm, r: State, l: L, unit = ""): string | undefined {
  const x = (i: number) => label(p, i, l);
  const v = vPos(p.sc, l);
  if (form === "INC2" || form === "INC2N")
    return t(
      l,
      `Those who ${v} both are counted in the ${x(0)} total and again in the ${x(1)} total.`,
      `जो दोनों ${v}, वे ${x(0)} की गिनती में भी हैं और ${x(1)} की गिनती में भी।`,
      `ਜੋ ਦੋਵੇਂ ${v}, ਉਹ ${x(0)} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਵੀ ਹਨ ਅਤੇ ${x(1)} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਵੀ।`,
    );
  if (form === "INC3")
    return t(
      l,
      `The counts for two at a time also include the ${r[7]}${unit} who ${v} all three, so start from the middle of the diagram.`,
      `दो-दो वाली गिनतियों में वे ${r[7]}${unit} भी शामिल हैं जो तीनों ${v}, इसलिए आरेख के बीच से शुरू करें।`,
      `ਦੋ-ਦੋ ਵਾਲੀਆਂ ਗਿਣਤੀਆਂ ਵਿੱਚ ਉਹ ${r[7]}${unit} ਵੀ ਸ਼ਾਮਲ ਹਨ ਜੋ ਤਿੰਨੇ ${v}, ਇਸ ਲਈ ਚਿੱਤਰ ਦੇ ਵਿਚਕਾਰੋਂ ਸ਼ੁਰੂ ਕਰੋ।`,
    );
  if (form === "REG3")
    return t(
      l,
      "Each number given is one separate part of the diagram, so add the parts asked for.",
      "दी गई हर संख्या आरेख का एक अलग भाग है, इसलिए पूछे गए भागों को जोड़ें।",
      "ਦਿੱਤੀ ਹਰ ਸੰਖਿਆ ਚਿੱਤਰ ਦਾ ਇੱਕ ਵੱਖਰਾ ਹਿੱਸਾ ਹੈ, ਇਸ ਲਈ ਪੁੱਛੇ ਹਿੱਸੇ ਜੋੜੋ।",
    );
  return undefined;
}

/** Lines that work out the asked value from the data, plus the answer line. */
function workLines(p: Base, form: DataForm, r: State, q: Query, l: L, unit = ""): { lines: string[]; value: number } {
  const c: Ctx = { s: p.sc, idx: p.idx, sets: p.sets, r, unit };
  const plan = answerPlan(c, form, q, l);
  const lines = solveLines(c, form, plan.keys, l);
  if (plan.line) lines.push(plan.line);
  const head = lines.length > 1 || form !== "REG2" ? intro(p, form, r, l, unit) : undefined;
  return { lines: head ? [head, ...lines] : lines, value: plan.value };
}

const label = (p: Base, i: number, l: L) => item(p.sc, p.idx, i, l).replace(/^the /, "");

function diagram(p: Base, r: State, l: L, unit = ""): string {
  const three = p.sets === 3;
  const circles = three
    ? '<circle cx="200" cy="150" r="130"/><circle cx="360" cy="150" r="130"/><circle cx="280" cy="280" r="130"/>'
    : '<circle cx="210" cy="220" r="130"/><circle cx="350" cy="220" r="130"/>';
  const points = three
    ? [[505, 425], [125, 125], [435, 125], [280, 85], [280, 365], [190, 265], [370, 265], [280, 205]]
    : [[505, 425], [135, 220], [425, 220], [280, 220]];
  const names = three ? [[110, 20], [450, 20], [280, 450]] : [[130, 70], [430, 70]];
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 460" role="img" aria-label="Solved Venn diagram"><rect x="5" y="2" width="550" height="456" rx="8" fill="white" stroke="#bbb"/><g fill="none" stroke="#17324d" stroke-width="2">${circles}</g><g font-family="sans-serif" font-size="18" text-anchor="middle" fill="#17324d">${names
    .map(([x, y], i) => `<text x="${x}" y="${y}" font-weight="600">${esc(label(p, i, l))}</text>`)
    .join("")}${points.map(([x, y], m) => `<text x="${x}" y="${y}" data-mask="${m}">${r[m]}${unit}</text>`).join("")}</g></svg>`;
}

type Rendered = {
  stem: string;
  correct: string;
  wrong: string[];
  explanation: string;
  svg?: string;
  queryKey: string;
  sharedStimulus?: string;
  meta: Record<string, unknown>;
};

const CASELET_LEAD = (l: L) =>
  t(
    l,
    "Study the following information carefully and answer the question given below.",
    "निम्नलिखित जानकारी को ध्यान से पढ़िए और नीचे दिए गए प्रश्न का उत्तर दीजिए।",
    "ਹੇਠ ਲਿਖੀ ਜਾਣਕਾਰੀ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।",
  );

const pctQuestion = (p: Base, ph: string, l: L) =>
  t(l, `What percentage of the ${pp(p, l)} ${ph}?`, `कितने प्रतिशत ${pp(p, l)} ${ph}?`, `ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${pp(p, l)} ${ph}?`);
const soPct = (p: Base, a: number, ph: string, l: L) =>
  t(l, `So, ${a}% of the ${pp(p, l)} ${ph}.`, `इसलिए, ${a}% ${pp(p, l)} ${ph}।`, `ਇਸ ਲਈ, ${a}% ${pp(p, l)} ${ph}।`);

function render(pl: Plan, l: L, R: R): Rendered {
  const ph = (q: Query) => phrase(pl.sc, pl.idx, pl.sets, q, l);
  const pick = (n: number) => R.int(0, n - 1);
  if (pl.kind === "count") {
    const N = grand(pl.r);
    const data = dataText(pl, pl.form, pl.r, l, opening(pl, N, l));
    const question = howMany(pl.sc, ph(pl.q), l);
    const { lines, value } = workLines(pl, pl.form, pl.r, pl.q, l);
    const wrong = pickDistractors(value, slipValues({ s: pl.sc, idx: pl.idx, sets: pl.sets, r: pl.r }, pl.form, pl.q), pick).map(String);
    const shared = pl.caselet ? `${CASELET_LEAD(l)}\n${data}` : undefined;
    return {
      stem: shared ? `${shared}\n${question}` : `${data} ${question}`,
      sharedStimulus: shared,
      correct: String(value),
      wrong,
      explanation: [...lines, soCount(pl.sc, value, ph(pl.q), l)].join("\n"),
      svg: diagram(pl, pl.r, l),
      queryKey: queryKey(pl.q),
      meta: { dataForm: pl.form, regions: pl.r, answerMasks: queryMasks(pl.q, pl.sets) },
    };
  }
  if (pl.kind === "pct") {
    const k = pl.N / 100;
    const counts = pl.rp.map((x) => x * k);
    const form: DataForm = pl.sets === 3 ? "INC3" : "INC2";
    const { lines, value } = workLines(pl, form, pl.rp, pl.q, l, "%");
    const name = pl.sets === 3 ? "" : "";
    void name;
    const slipsPct = slipValues({ s: pl.sc, idx: pl.idx, sets: pl.sets, r: pl.rp }, form, pl.q);
    const qName = lines.length ? lines[lines.length - 1]!.split(" = ")[0]! : "";
    if (pl.mode === "pct") {
      const data = dataText(pl, form, pl.rp, l, pl.sc.frameNoN[l], "%", true);
      const wrong = pickDistractors(value, slipsPct.filter((x) => x < 100), pick).map((x) => `${x}%`);
      return {
        stem: `${data} ${pctQuestion(pl, ph(pl.q), l)}`,
        correct: `${value}%`,
        wrong,
        explanation: [...lines, soPct(pl, value, ph(pl.q), l)].join("\n"),
        svg: diagram(pl, pl.rp, l, "%"),
        queryKey: queryKey(pl.q),
        meta: { dataForm: form, percentages: pl.rp, answerMasks: queryMasks(pl.q, pl.sets) },
      };
    }
    if (pl.mode === "count") {
      const data = dataText(pl, form, pl.rp, l, opening(pl, pl.N, l), "%");
      const count = value * k;
      const line = t(l, `${qName} = ${value}% of ${pl.N} = ${count}`, `${qName} = ${pl.N} का ${value}% = ${count}`, `${qName} = ${pl.N} ਦਾ ${value}% = ${count}`);
      const wrong = pickDistractors(count, slipsPct.map((x) => x * k), pick).map(String);
      return {
        stem: `${data} ${howMany(pl.sc, ph(pl.q), l)}`,
        correct: String(count),
        wrong,
        explanation: [...lines, line, soCount(pl.sc, count, ph(pl.q), l)].join("\n"),
        svg: diagram(pl, counts, l),
        queryKey: queryKey(pl.q),
        meta: { dataForm: form, percentages: pl.rp, total: pl.N, answerMasks: queryMasks(pl.q, pl.sets) },
      };
    }
    // total from a known count
    const data = dataText(pl, form, pl.rp, l, pl.sc.frameNoN[l], "%", true);
    const n = value * k;
    const q = t(l, `If ${n} ${pp(pl, l)} ${ph(pl.q)}, ${pl.sc.totalQ.en}`, `यदि ${n} ${pp(pl, l)} ${ph(pl.q)}, तो ${pl.sc.totalQ.hi}`, `ਜੇ ${n} ${pp(pl, l)} ${ph(pl.q)}, ਤਾਂ ${pl.sc.totalQ.pa}`);
    const scale = t(
      l,
      `${value}% of the ${pp(pl, l)} = ${n}, so 1% = ${n} ÷ ${value} = ${k} and 100% = ${pl.N}.`,
      `${value}% ${pp(pl, l)} = ${n}, इसलिए 1% = ${n} ÷ ${value} = ${k} और 100% = ${pl.N}।`,
      `${value}% ${pp(pl, l)} = ${n}, ਇਸ ਲਈ 1% = ${n} ÷ ${value} = ${k} ਅਤੇ 100% = ${pl.N}।`,
    );
    const fin = t(l, `So, there are ${pl.N} ${pp(pl, l)} in all.`, `इसलिए, कुल ${pl.N} ${pp(pl, l)} हैं।`, `ਇਸ ਲਈ, ਕੁੱਲ ${pl.N} ${pp(pl, l)} ਹਨ।`);
    const wrongPool = [...slipsPct.map((s) => (s > 0 ? (n * 100) / s : 0)), pl.N + 100, pl.N - 100, pl.N + 50, 2 * n].filter((x) => Number.isInteger(x));
    return {
      stem: `${data} ${q}`,
      correct: String(pl.N),
      wrong: pickDistractors(pl.N, wrongPool, pick).map(String),
      explanation: [...lines, scale, fin].join("\n"),
      svg: diagram(pl, counts, l),
      queryKey: `total-from-${queryKey(pl.q)}`,
      meta: { dataForm: form, percentages: pl.rp, total: pl.N, givenCount: n, givenMasks: queryMasks(pl.q, pl.sets) },
    };
  }
  if (pl.kind === "ratio") {
    const N = grand(pl.r);
    const data = dataText(pl, pl.form, pl.r, l, opening(pl, N, l));
    const a = workLines(pl, pl.form, pl.r, pl.q1, l);
    const b = workLines(pl, pl.form, pl.r, pl.q2, l);
    const lines = [...a.lines];
    for (const x of b.lines) if (!lines.includes(x)) lines.push(x);
    const g = gcd(a.value, b.value);
    const ans = `${a.value / g} : ${b.value / g}`;
    const ratioWord = t(l, "Ratio", "अनुपात", "ਅਨੁਪਾਤ");
    lines.push(`${ratioWord} = ${a.value} : ${b.value} = ${ans}`);
    const fin = t(l, `So, the ratio is ${ans}.`, `इसलिए, अनुपात ${ans} है।`, `ਇਸ ਲਈ, ਅਨੁਪਾਤ ${ans} ਹੈ।`);
    const q = t(
      l,
      `What is the ratio of the number of ${pp(pl, l)} who ${ph(pl.q1)} to the number who ${ph(pl.q2)}?`,
      `जो ${pp(pl, l)} ${ph(pl.q1)}, उनकी संख्या और जो ${ph(pl.q2)}, उनकी संख्या का अनुपात क्या है?`,
      `ਜੋ ${pp(pl, l)} ${ph(pl.q1)}, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਜੋ ${ph(pl.q2)}, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
    );
    const simp = (x: number, y: number) => {
      const h = gcd(x, y) || 1;
      return `${x / h} : ${y / h}`;
    };
    const c: Ctx = { s: pl.sc, idx: pl.idx, sets: 2, r: pl.r };
    const s1 = slipValues(c, pl.form, pl.q1);
    const s2 = slipValues(c, pl.form, pl.q2);
    const ok = (n: number) => n >= Math.min(a.value, b.value) / 2;
    const pool = [
      simp(b.value, a.value),
      ...s1.filter(ok).slice(0, 2).map((n) => simp(n, b.value)),
      ...s2.filter(ok).slice(0, 2).map((n) => simp(a.value, n)),
      simp(a.value + b.value, b.value),
      simp(a.value, a.value + b.value),
    ];
    const wrong: string[] = [];
    for (const w of pool) if (w !== ans && !wrong.includes(w) && !w.includes("-") && !/^0 |: 0$/.test(w) && wrong.length < 3) wrong.push(w);
    return {
      stem: `${data} ${q}`,
      correct: ans,
      wrong,
      explanation: [...lines, fin].join("\n"),
      svg: diagram(pl, pl.r, l),
      queryKey: `ratio-${queryKey(pl.q1)}-${queryKey(pl.q2)}`,
      meta: { dataForm: pl.form, regions: pl.r },
    };
  }
  if (pl.kind === "singles") {
    const N = grand(pl.r);
    const x = (i: number) => item(pl.sc, pl.idx, i, l);
    const v = vPos(pl.sc, l);
    const all = t(l, `all ${pp(pl, l)} ${v} at least one of ${x(0)} and ${x(1)}`, `सभी ${pp(pl, l)} ${x(0)} और ${x(1)} में से कम से कम एक ${v}`, `ਸਾਰੇ ${pp(pl, l)} ${x(0)} ਅਤੇ ${x(1)} ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ${v}`);
    const st = joinList([statement(pl.sc, pl.idx, 2, { k: "only", i: 0, n: String(pl.r[1]) }, l), statement(pl.sc, pl.idx, 2, { k: "only", i: 1, n: String(pl.r[2]) }, l)], l);
    const data = `${sentence(`${opening(pl, N, l)}, ${all}`, l)} ${sentence(st, l)}`;
    const both = partName(pl.sc, pl.idx, 2, 3, l);
    const lines = [
      t(l, `Everyone is in exactly one of three parts: only ${x(0)}, only ${x(1)} or both.`, `हर कोई इन तीन भागों में से ठीक एक में है: केवल ${x(0)}, केवल ${x(1)} या दोनों।`, `ਹਰ ਕੋਈ ਇਨ੍ਹਾਂ ਤਿੰਨ ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ਵਿੱਚ ਹੈ: ਸਿਰਫ਼ ${x(0)}, ਸਿਰਫ਼ ${x(1)} ਜਾਂ ਦੋਵੇਂ।`),
      `${both} = ${N} ${MINUS} ${pl.r[1]} ${MINUS} ${pl.r[2]} = ${pl.r[3]}`,
    ];
    const value = pl.r[3]!;
    return {
      stem: `${data} ${howMany(pl.sc, ph(pl.q), l)}`,
      correct: String(value),
      wrong: pickDistractors(value, [N - pl.r[1]!, N - pl.r[2]!, pl.r[1]! + pl.r[2]!, Math.abs(pl.r[1]! - pl.r[2]!)], pick).map(String),
      explanation: [...lines, soCount(pl.sc, value, ph(pl.q), l)].join("\n"),
      svg: diagram(pl, pl.r, l),
      queryKey: "both-from-singles",
      meta: { dataForm: "SINGLES2", regions: pl.r },
    };
  }
  if (pl.kind === "findTotal") {
    const r = pl.r;
    const N = grand(r);
    const T0 = r[1]! + r[3]!;
    const T1 = r[2]! + r[3]!;
    const parts = [
      statement(pl.sc, pl.idx, 2, { k: "total", i: 0, n: String(T0) }, l),
      `${r[3]} ${phrase(pl.sc, pl.idx, 2, { k: "both" }, l)}`,
      `${r[0]} ${phrase(pl.sc, pl.idx, 2, { k: "none" }, l)}`,
    ];
    const data = sentence(`${opening(pl, N, l)}, ${joinList(parts, l)}`, l);
    const q: Query = { k: "total", i: 1 };
    const U = N - r[0]!;
    const lines = [
      `${partName(pl.sc, pl.idx, 2, 0, l) === "" ? "" : ""}${t(l, "At least one of the two", "दोनों में से कम से कम एक", "ਦੋਵਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ")} = ${N} ${MINUS} ${r[0]} = ${U}`,
      `${partName(pl.sc, pl.idx, 2, 2, l)} = ${U} ${MINUS} ${T0} = ${r[2]}`,
      `${t(l, `All who ${vPos(pl.sc, l)} ${label(pl, 1, l)}`, `${label(pl, 1, l)} वाले सभी`, `${label(pl, 1, l)} ਵਾਲੇ ਸਾਰੇ`)} = ${r[2]} + ${r[3]} = ${T1}`,
    ];
    return {
      stem: `${data} ${howMany(pl.sc, ph(q), l)}`,
      correct: String(T1),
      wrong: pickDistractors(T1, [r[2]!, U - T0 - r[3]!, N - T0, U - r[3]!], pick).map(String),
      explanation: [...lines, soCount(pl.sc, T1, ph(q), l)].join("\n"),
      svg: diagram(pl, r, l),
      queryKey: "total-1-from-union",
      meta: { dataForm: "FIND_TOTAL2", regions: r },
    };
  }
  if (pl.kind === "all3") {
    const r = pl.r;
    const N = grand(r);
    const T = [0, 1, 2].map((p) => totalOf(r, 3, p));
    const P = [[0, 1], [1, 2], [0, 2]].map(([a, b]) => pairOf(r, 3, a!, b!));
    const st1 = joinList([0, 1, 2].map((p) => statement(pl.sc, pl.idx, 3, { k: "total", i: p, n: String(T[p]) }, l)), l);
    const st2 = joinList([[0, 1], [1, 2], [0, 2]].map(([a, b], i) => statement(pl.sc, pl.idx, 3, { k: "pairIncl", i: a!, j: b!, n: String(P[i]) }, l)), l);
    const st3 = statement(pl.sc, pl.idx, 3, { k: "none", n: String(r[0]) }, l);
    const data = `${sentence(`${opening(pl, N, l)}, ${st1}`, l)} ${sentence(st2, l)} ${sentence(st3, l)}`;
    const q: Query = { k: "all3" };
    const U = N - r[0]!;
    const S1 = T[0]! + T[1]! + T[2]!;
    const S2 = P[0]! + P[1]! + P[2]!;
    const all3 = partName(pl.sc, pl.idx, 3, 7, l);
    const union = t(l, "At least one of the three", "तीनों में से कम से कम एक", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ");
    const lines = [
      `${union} = ${N} ${MINUS} ${r[0]} = ${U}`,
      t(
        l,
        "For three groups: at least one = (sum of the three totals) − (sum of the three counts for two at a time) + all three.",
        "तीन समूहों के लिए: कम से कम एक = (तीनों कुल संख्याओं का योग) − (दो-दो वाली तीनों संख्याओं का योग) + तीनों।",
        "ਤਿੰਨ ਸਮੂਹਾਂ ਲਈ: ਘੱਟੋ-ਘੱਟ ਇੱਕ = (ਤਿੰਨਾਂ ਕੁੱਲ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ) − (ਦੋ-ਦੋ ਵਾਲੀਆਂ ਤਿੰਨਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ) + ਤਿੰਨੇ।",
      ),
      `${U} = (${T.join(" + ")}) ${MINUS} (${P.join(" + ")}) + ${all3}`,
      `${U} = ${S1} ${MINUS} ${S2} + ${all3}`,
      `${all3} = ${U} ${MINUS} ${S1 - S2} = ${r[7]}`,
    ];
    return {
      stem: `${data} ${howMany(pl.sc, ph(q), l)}`,
      correct: String(r[7]),
      wrong: pickDistractors(r[7]!, [S1 - S2 - U, N - (S1 - S2), U - S1 + S2 + r[0]!, r[7]! * 2, r[7]! + r[0]!], pick).map(String),
      explanation: [...lines, soCount(pl.sc, r[7]!, ph(q), l)].join("\n"),
      svg: diagram(pl, r, l),
      queryKey: "all3-from-totals",
      meta: { dataForm: "ALL3_UNKNOWN", regions: r },
    };
  }
  if (pl.kind === "bound") return renderBound(pl, l, pick);
  return renderCond(pl, l, pick);
}

function renderBound(pl: Extract<Plan, { kind: "bound" }>, l: L, pick: (n: number) => number): Rendered {
  const u = pl.pct ? "%" : "";
  const x = (i: number) => item(pl.sc, pl.idx, i, l);
  const v = vPos(pl.sc, l);
  const P = pl.sc.people[l];
  const Po = pl.sc.peopleObl[l];
  const lead = pl.pct ? pl.sc.frameNoN[l] : opening(pl, pl.N, l);
  const stats = pl.T.map((n, i) => statement(pl.sc, pl.idx, pl.sets, { k: "total", i, n: `${n}${u}` }, l));
  if (pl.pct) {
    const [num, ...rest] = stats[0]!.split(" ");
    stats[0] = t(l, `${num} of the ${P} ${rest.join(" ")}`, `${num} ${P} ${rest.join(" ")}`, `${num} ${P} ${rest.join(" ")}`);
  }
  const data = sentence(`${lead}, ${joinList(stats, l)}`, l);
  const isMax = pl.sub === "maxBoth" || pl.sub === "maxNeither";
  const q: Query = pl.sub === "maxNeither" ? { k: "none" } : pl.sub === "minUnion" ? { k: "atLeastOne" } : pl.sub === "minAll3" ? { k: "all3" } : { k: "both" };
  const ph = phrase(pl.sc, pl.idx, pl.sets, q, l);
  const word = isMax ? t(l, "maximum", "अधिकतम", "ਵੱਧ ਤੋਂ ਵੱਧ") : t(l, "minimum", "न्यूनतम", "ਘੱਟੋ-ਘੱਟ");
  const question = pl.pct
    ? t(l, `What is the ${word} possible percentage of ${P} who ${ph}?`, `ऐसे ${Po} का ${word} संभव प्रतिशत क्या है, जो ${ph}?`, `ਅਜਿਹੇ ${Po} ਦੀ ${word} ਸੰਭਵ ਪ੍ਰਤੀਸ਼ਤਤਾ ਕੀ ਹੈ, ਜੋ ${ph}?`)
    : t(l, `What is the ${word} possible number of ${P} who ${ph}?`, `ऐसे ${Po} की ${word} संभव संख्या क्या है, जो ${ph}?`, `ਅਜਿਹੇ ${Po} ਦੀ ${word} ਸੰਭਵ ਗਿਣਤੀ ਕੀ ਹੈ, ਜੋ ${ph}?`);
  const [a, b] = pl.T as [number, number, number?];
  const big = a >= b ? 0 : 1;
  const small = 1 - big;
  const N = pl.N;
  let ans = 0;
  let lines: string[] = [];
  let slips: number[] = [];
  if (pl.sub === "maxBoth") {
    ans = Math.min(a, b);
    lines = [
      t(
        l,
        `Those who ${v} both belong to the ${x(0)} group and to the ${x(1)} group, so they cannot be more than the smaller group, ${ans}${u}.`,
        `जो दोनों ${v}, वे ${x(0)} वाले समूह में भी हैं और ${x(1)} वाले समूह में भी, इसलिए उनकी संख्या छोटे समूह (${ans}${u}) से अधिक नहीं हो सकती।`,
        `ਜੋ ਦੋਵੇਂ ${v}, ਉਹ ${x(0)} ਵਾਲੇ ਸਮੂਹ ਵਿੱਚ ਵੀ ਹਨ ਅਤੇ ${x(1)} ਵਾਲੇ ਸਮੂਹ ਵਿੱਚ ਵੀ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਛੋਟੇ ਸਮੂਹ (${ans}${u}) ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦੀ।`,
      ),
      t(
        l,
        `It is exactly ${ans}${u} when all who ${v} ${x(small)} also ${v} ${x(big)}.`,
        `यह ठीक ${ans}${u} तब होगी जब ${x(small)} वाले सभी ${x(big)} भी ${v}।`,
        `ਇਹ ਠੀਕ ${ans}${u} ਤਦ ਹੋਵੇਗੀ ਜਦੋਂ ${x(small)} ਵਾਲੇ ਸਾਰੇ ${x(big)} ਵੀ ${v}।`,
      ),
    ];
    slips = [Math.max(a, b), a + b - N, N - Math.max(a, b), Math.abs(a - b)];
  } else if (pl.sub === "minBoth") {
    ans = a + b - N;
    lines = [
      t(
        l,
        `${capital(x(0))} and ${x(1)} together count ${a}${u} + ${b}${u} = ${a + b}${u}, but the whole group is only ${N}${u}.`,
        `${x(0)} और ${x(1)} की गिनती मिलाकर ${a}${u} + ${b}${u} = ${a + b}${u} है, लेकिन पूरा समूह केवल ${N}${u} है।`,
        `${x(0)} ਅਤੇ ${x(1)} ਦੀ ਗਿਣਤੀ ਮਿਲਾ ਕੇ ${a}${u} + ${b}${u} = ${a + b}${u} ਹੈ, ਪਰ ਪੂਰਾ ਸਮੂਹ ਸਿਰਫ਼ ${N}${u} ਹੈ।`,
      ),
      t(
        l,
        `So at least ${a + b}${u} ${MINUS} ${N}${u} = ${ans}${u} must be counted twice, which means they ${v} both.`,
        `इसलिए कम से कम ${a + b}${u} ${MINUS} ${N}${u} = ${ans}${u} दो बार गिने गए हैं, यानी वे दोनों ${v}।`,
        `ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ${a + b}${u} ${MINUS} ${N}${u} = ${ans}${u} ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ, ਯਾਨੀ ਉਹ ਦੋਵੇਂ ${v}।`,
      ),
    ];
    slips = [Math.min(a, b), N - Math.max(a, b), N - Math.min(a, b), Math.abs(a - b)];
  } else if (pl.sub === "maxNeither") {
    ans = N - Math.max(a, b);
    const none = partName(pl.sc, pl.idx, 2, 0, l);
    lines = [
      t(
        l,
        `The number outside both groups is largest when the ${x(small)} group lies completely inside the ${x(big)} group.`,
        `दोनों समूहों से बाहर वालों की संख्या तब सबसे अधिक होगी जब ${x(small)} वाला समूह पूरी तरह ${x(big)} वाले समूह के अंदर हो।`,
        `ਦੋਵਾਂ ਸਮੂਹਾਂ ਤੋਂ ਬਾਹਰ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਤਦ ਸਭ ਤੋਂ ਵੱਧ ਹੋਵੇਗੀ ਜਦੋਂ ${x(small)} ਵਾਲਾ ਸਮੂਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ${x(big)} ਵਾਲੇ ਸਮੂਹ ਦੇ ਅੰਦਰ ਹੋਵੇ।`,
      ),
      t(l, `Then at least one of the two = ${Math.max(a, b)}.`, `तब दोनों में से कम से कम एक = ${Math.max(a, b)}।`, `ਤਦ ਦੋਵਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ = ${Math.max(a, b)}।`),
      `${none} = ${N} ${MINUS} ${Math.max(a, b)} = ${ans}`,
    ];
    slips = [N - Math.min(a, b), N - (a + b) + Math.min(a, b) - 1, Math.max(0, N - a - b), Math.min(a, b)];
  } else if (pl.sub === "minUnion") {
    ans = Math.max(a, b);
    lines = [
      t(
        l,
        `At least one of the two is smallest when the ${x(small)} group lies completely inside the ${x(big)} group.`,
        `दोनों में से कम से कम एक वाली संख्या तब सबसे कम होगी जब ${x(small)} वाला समूह पूरी तरह ${x(big)} वाले समूह के अंदर हो।`,
        `ਦੋਵਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਾਲੀ ਗਿਣਤੀ ਤਦ ਸਭ ਤੋਂ ਘੱਟ ਹੋਵੇਗੀ ਜਦੋਂ ${x(small)} ਵਾਲਾ ਸਮੂਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ${x(big)} ਵਾਲੇ ਸਮੂਹ ਦੇ ਅੰਦਰ ਹੋਵੇ।`,
      ),
      t(l, `Then it equals the larger group, ${ans}.`, `तब यह बड़े समूह के बराबर, यानी ${ans} होगी।`, `ਤਦ ਇਹ ਵੱਡੇ ਸਮੂਹ ਦੇ ਬਰਾਬਰ, ਯਾਨੀ ${ans} ਹੋਵੇਗੀ।`),
    ];
    slips = [Math.min(a, b), Math.min(N, a + b), a + b - Math.min(a, b) + 2, N];
  } else {
    const c = pl.T[2]!;
    const miss = pl.T.map((p) => 100 - p);
    const Q = miss[0]! + miss[1]! + miss[2]!;
    ans = 100 - Q;
    const neg = vNeg(pl.sc, l);
    lines = [
      t(
        l,
        `Those who do not ${v} ${x(0)} are 100% ${MINUS} ${a}% = ${miss[0]}%. In the same way, ${miss[1]}% do not ${v} ${x(1)} and ${miss[2]}% do not ${v} ${x(2)}.`,
        `जो ${x(0)} ${neg}, वे 100% ${MINUS} ${a}% = ${miss[0]}% हैं। इसी तरह ${miss[1]}% ${x(1)} ${neg} और ${miss[2]}% ${x(2)} ${neg}।`,
        `ਜੋ ${x(0)} ${neg}, ਉਹ 100% ${MINUS} ${a}% = ${miss[0]}% ਹਨ। ਇਸੇ ਤਰ੍ਹਾਂ ${miss[1]}% ${x(1)} ${neg} ਅਤੇ ${miss[2]}% ${x(2)} ${neg}।`,
      ),
      t(
        l,
        `Even if these three groups do not overlap at all, they cover at most ${miss.join("% + ")}% = ${Q}%.`,
        `ये तीनों समूह आपस में बिल्कुल न मिलें, तब भी ये अधिकतम ${miss.join("% + ")}% = ${Q}% हैं।`,
        `ਇਹ ਤਿੰਨੇ ਸਮੂਹ ਆਪਸ ਵਿੱਚ ਬਿਲਕੁਲ ਨਾ ਮਿਲਣ, ਤਦ ਵੀ ਇਹ ਵੱਧ ਤੋਂ ਵੱਧ ${miss.join("% + ")}% = ${Q}% ਹਨ।`,
      ),
      t(
        l,
        `Everyone else ${v}s all three, so at least 100% ${MINUS} ${Q}% = ${ans}% ${v} all three.`,
        `बाकी सभी तीनों ${v}, इसलिए कम से कम 100% ${MINUS} ${Q}% = ${ans}% तीनों ${v}।`,
        `ਬਾਕੀ ਸਾਰੇ ਤਿੰਨੇ ${v}, ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ 100% ${MINUS} ${Q}% = ${ans}% ਤਿੰਨੇ ${v}।`,
      ),
    ];
    void c;
    slips = [Math.min(...pl.T), Q, ans + 10, ans + 5, a + b - 100];
  }
  lines[lines.length - 1] = lines[lines.length - 1]!;
  const fin = pl.pct
    ? t(l, `So, the ${word} possible percentage is ${ans}%.`, `इसलिए, ${word} संभव प्रतिशत ${ans}% है।`, `ਇਸ ਲਈ, ${word} ਸੰਭਵ ਪ੍ਰਤੀਸ਼ਤਤਾ ${ans}% ਹੈ।`)
    : t(l, `So, the ${word} possible number is ${ans}.`, `इसलिए, ${word} संभव संख्या ${ans} है।`, `ਇਸ ਲਈ, ${word} ਸੰਭਵ ਗਿਣਤੀ ${ans} ਹੈ।`);
  return {
    stem: `${data} ${question}`,
    correct: `${ans}${u}`,
    wrong: pickDistractors(ans, slips.filter((s) => !pl.pct || s < 100), pick).map((w) => `${w}${u}`),
    explanation: [...lines, fin].join("\n"),
    queryKey: `bound-${pl.sub}`,
    meta: { dataForm: pl.pct ? "BOUND_PERCENT" : "BOUND_COUNT", totals: pl.T, total: N, bound: pl.sub },
  };
}

const capital = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

const timesWord = (k: number, l: L) =>
  l === "en" ? (k === 2 ? "twice" : `${k === 3 ? "three" : "four"} times`) : l === "hi" ? (k === 2 ? "दोगुनी" : k === 3 ? "तिगुनी" : "चौगुनी") : k === 2 ? "ਦੁੱਗਣੀ" : k === 3 ? "ਤਿੱਗਣੀ" : "ਚੌਗੁਣੀ";

function relationTimes(pl: Base, i: Query, j: Query, k: number, l: L) {
  const P = pl.sc.people[l];
  const Po = pl.sc.peopleObl[l];
  const a = phrase(pl.sc, pl.idx, pl.sets, i, l);
  const b = phrase(pl.sc, pl.idx, pl.sets, j, l);
  return t(
    l,
    `The number of ${P} who ${a} is ${timesWord(k, l)} the number who ${b}.`,
    `जो ${P} ${a}, उनकी संख्या उन ${Po} की संख्या की ${timesWord(k, l)} है, जो ${b}।`,
    `ਜੋ ${P} ${a}, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਉਨ੍ਹਾਂ ${Po} ਦੀ ਗਿਣਤੀ ਤੋਂ ${timesWord(k, l)} ਹੈ, ਜੋ ${b}।`,
  );
}
function relationMore(pl: Base, i: Query, j: Query, d: number, l: L) {
  const P = pl.sc.people[l];
  const Po = pl.sc.peopleObl[l];
  const a = phrase(pl.sc, pl.idx, pl.sets, i, l);
  const b = phrase(pl.sc, pl.idx, pl.sets, j, l);
  const more = d > 0;
  const n = Math.abs(d);
  return t(
    l,
    `The number of ${P} who ${a} is ${n} ${more ? "more" : "less"} than the number who ${b}.`,
    `जो ${P} ${a}, उनकी संख्या उन ${Po} की संख्या से ${n} ${more ? "अधिक" : "कम"} है, जो ${b}।`,
    `ਜੋ ${P} ${a}, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਉਨ੍ਹਾਂ ${Po} ਦੀ ਗਿਣਤੀ ਤੋਂ ${n} ${more ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ, ਜੋ ${b}।`,
  );
}

function renderCond(pl: Extract<Plan, { kind: "ratioCond" | "diffCond" | "cond3" }>, l: L, pick: (n: number) => number): Rendered {
  const r = pl.r;
  const N = grand(r);
  const part = (m: number) => partName(pl.sc, pl.idx, pl.sets, m, l);
  const ph = (q: Query) => phrase(pl.sc, pl.idx, pl.sets, q, l);
  const v = vPos(pl.sc, l);
  const x = (i: number) => item(pl.sc, pl.idx, i, l);
  const sumLine = (q: Query): { line?: string; value: number } => {
    const masks = queryMasks(q, pl.sets);
    const value = sumMasks(r, masks);
    if (masks.length === 1) return { value };
    const c: Ctx = { s: pl.sc, idx: pl.idx, sets: pl.sets, r };
    const pln = answerPlan(c, pl.sets === 2 ? "REG2" : "REG3", q, l);
    return { line: pln.line ?? `${q.k === "total" ? (pl.sets === 2 ? "" : "") : ""}${totalLine(q, l)}`, value };
  };
  const totalLine = (q: Query, l2: L) => {
    const masks = queryMasks(q, pl.sets);
    const name = q.k === "total" ? t(l2, `All who ${v} ${label(pl, q.i, l2)}`, `${label(pl, q.i, l2)} वाले सभी`, `${label(pl, q.i, l2)} ਵਾਲੇ ਸਾਰੇ`) : t(l2, "At least one", "कम से कम एक", "ਘੱਟੋ-ਘੱਟ ਇੱਕ");
    return `${name} = ${masks.map((m) => r[m]).join(" + ")} = ${sumMasks(r, masks)}`;
  };
  const letX = (q: Query) =>
    t(l, `Let the number of ${pl.sc.people.en} who ${ph(q)} be x.`, `मान लीजिए जो ${pl.sc.people.hi} ${ph(q)}, उनकी संख्या x है।`, `ਮੰਨ ਲਓ ਜੋ ${pl.sc.people.pa} ${ph(q)}, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ x ਹੈ।`);
  let data = "";
  let lines: string[] = [];
  const value = sumMasks(r, queryMasks(pl.q, pl.sets));
  let xVal = 0;
  if (pl.kind === "ratioCond") {
    const k = pl.k;
    const all = t(l, `all ${pl.sc.people.en} ${v} at least one of ${x(0)} and ${x(1)}`, `सभी ${pl.sc.people.hi} ${x(0)} और ${x(1)} में से कम से कम एक ${v}`, `ਸਾਰੇ ${pl.sc.people.pa} ${x(0)} ਅਤੇ ${x(1)} ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ${v}`);
    data = [
      sentence(`${opening(pl, N, l)}, ${all}`, l),
      sentence(statement(pl.sc, pl.idx, 2, { k: "both", n: String(r[3]) }, l), l).replace(/^(\d+)/, "$1"),
      relationTimes(pl, { k: "only", i: 0 }, { k: "only", i: 1 }, k, l),
    ].join(" ");
    xVal = r[2]!;
    lines = [
      letX({ k: "only", i: 1 }),
      t(l, `Then ${part(1).toLowerCase()} = ${k}x.`, `तब ${part(1)} = ${k}x।`, `ਤਦ ${part(1)} = ${k}x।`),
      t(l, `All of them are in these three parts, so ${k}x + x + ${r[3]} = ${N}.`, `सभी इन तीन भागों में आते हैं, इसलिए ${k}x + x + ${r[3]} = ${N}।`, `ਸਾਰੇ ਇਨ੍ਹਾਂ ਤਿੰਨ ਹਿੱਸਿਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ, ਇਸ ਲਈ ${k}x + x + ${r[3]} = ${N}।`),
      t(l, `${k + 1}x = ${N - r[3]!}, so x = ${xVal}.`, `${k + 1}x = ${N - r[3]!}, इसलिए x = ${xVal}।`, `${k + 1}x = ${N - r[3]!}, ਇਸ ਲਈ x = ${xVal}।`),
      `${part(2)} = ${xVal}`,
      `${part(1)} = ${k} × ${xVal} = ${r[1]}`,
    ];
  } else if (pl.kind === "diffCond") {
    const T0 = r[1]! + r[3]!;
    data = [
      sentence(`${opening(pl, N, l)}, ${joinList([statement(pl.sc, pl.idx, 2, { k: "total", i: 0, n: String(T0) }, l), `${r[0]} ${phrase(pl.sc, pl.idx, 2, { k: "none" }, l)}`], l)}`, l),
      relationMore(pl, { k: "only", i: 1 }, { k: "only", i: 0 }, pl.d, l),
    ].join(" ");
    xVal = r[1]!;
    const rest = T0 + pl.d + r[0]!;
    lines = [
      letX({ k: "only", i: 0 }),
      t(l, `Then ${part(2).toLowerCase()} = x + ${pl.d} and ${part(3).toLowerCase()} = ${T0} ${MINUS} x.`, `तब ${part(2)} = x + ${pl.d} और ${part(3)} = ${T0} ${MINUS} x।`, `ਤਦ ${part(2)} = x + ${pl.d} ਅਤੇ ${part(3)} = ${T0} ${MINUS} x।`),
      t(
        l,
        `All four parts add up to ${N}: x + (${T0} ${MINUS} x) + (x + ${pl.d}) + ${r[0]} = ${N}.`,
        `चारों भागों का योग ${N} है: x + (${T0} ${MINUS} x) + (x + ${pl.d}) + ${r[0]} = ${N}।`,
        `ਚਾਰੇ ਹਿੱਸਿਆਂ ਦਾ ਜੋੜ ${N} ਹੈ: x + (${T0} ${MINUS} x) + (x + ${pl.d}) + ${r[0]} = ${N}।`,
      ),
      t(l, `x + ${rest} = ${N}, so x = ${xVal}.`, `x + ${rest} = ${N}, इसलिए x = ${xVal}।`, `x + ${rest} = ${N}, ਇਸ ਲਈ x = ${xVal}।`),
      `${part(3)} = ${T0} ${MINUS} ${xVal} = ${r[3]}`,
      `${part(2)} = ${xVal} + ${pl.d} = ${r[2]}`,
    ];
  } else {
    const st2 = joinList([[0, 1, 3], [1, 2, 6], [0, 2, 5]].map(([a, b, m]) => statement(pl.sc, pl.idx, 3, { k: "onlyPair", i: a!, j: b!, n: String(r[m!]) }, l)), l);
    const st3 = joinList([statement(pl.sc, pl.idx, 3, { k: "all3", n: String(r[7]) }, l), statement(pl.sc, pl.idx, 3, { k: "none", n: String(r[0]) }, l)], l);
    data = [
      sentence(`${opening(pl, N, l)}, ${st2}`, l),
      sentence(st3, l),
      relationTimes(pl, { k: "only", i: 1 }, { k: "only", i: 0 }, pl.k, l),
      relationMore(pl, { k: "only", i: 2 }, { k: "only", i: 0 }, pl.d, l),
    ].join(" ");
    xVal = r[1]!;
    const known = r[3]! + r[5]! + r[6]! + r[7]! + r[0]!;
    const dTxt = pl.d > 0 ? `x + ${pl.d}` : `x ${MINUS} ${-pl.d}`;
    const rhs = N - known - pl.d;
    lines = [
      letX({ k: "only", i: 0 }),
      t(l, `Then ${part(2).toLowerCase()} = ${pl.k}x and ${part(4).toLowerCase()} = ${dTxt}.`, `तब ${part(2)} = ${pl.k}x और ${part(4)} = ${dTxt}।`, `ਤਦ ${part(2)} = ${pl.k}x ਅਤੇ ${part(4)} = ${dTxt}।`),
      t(
        l,
        `The other parts add up to ${[r[3], r[5], r[6], r[7], r[0]].join(" + ")} = ${known}.`,
        `बाकी भागों का योग ${[r[3], r[5], r[6], r[7], r[0]].join(" + ")} = ${known} है।`,
        `ਬਾਕੀ ਹਿੱਸਿਆਂ ਦਾ ਜੋੜ ${[r[3], r[5], r[6], r[7], r[0]].join(" + ")} = ${known} ਹੈ।`,
      ),
      t(
        l,
        `So x + ${pl.k}x + (${dTxt}) + ${known} = ${N}, which gives ${pl.k + 2}x = ${rhs} and x = ${xVal}.`,
        `इसलिए x + ${pl.k}x + (${dTxt}) + ${known} = ${N}, यानी ${pl.k + 2}x = ${rhs} और x = ${xVal}।`,
        `ਇਸ ਲਈ x + ${pl.k}x + (${dTxt}) + ${known} = ${N}, ਯਾਨੀ ${pl.k + 2}x = ${rhs} ਅਤੇ x = ${xVal}।`,
      ),
      `${part(1)} = ${xVal}`,
      `${part(2)} = ${pl.k} × ${xVal} = ${r[2]}`,
      `${part(4)} = ${dTxt.replace("x", String(xVal))} = ${r[4]}`,
    ];
  }
  const extra = sumLine(pl.q);
  if (extra.line) lines.push(extra.line);
  const c: Ctx = { s: pl.sc, idx: pl.idx, sets: pl.sets, r };
  const slips = [xVal, ...slipValues(c, pl.sets === 2 ? "REG2" : "REG3", pl.q)];
  return {
    stem: `${data} ${howMany(pl.sc, ph(pl.q), l)}`,
    correct: String(value),
    wrong: pickDistractors(value, slips, pick).map(String),
    explanation: [...lines, soCount(pl.sc, value, ph(pl.q), l)].join("\n"),
    svg: diagram(pl, r, l),
    queryKey: `${pl.kind}-${queryKey(pl.q)}`,
    meta: { dataForm: pl.kind.toUpperCase(), regions: r },
  };
}

// ---------- batch ----------
export function isVen001ExamNumericalRequest(r: QuestionStudioGenerationRequest): boolean {
  return r.packageId === "VEN-001" && requestSelectors(r).some((s) => (EXAM_NUMERICAL_CP_IDS as readonly string[]).includes(s));
}

export function buildExamNumericalItem(cp: ExamNumericalCp, difficulty: Difficulty, seed: string, l: L, caselet?: { seed: string; slot: number }) {
  const R = rng(`${seed}:plan`);
  const pl = plan(cp, difficulty, R, caselet?.seed, caselet?.slot);
  const out = render(pl, l, rng(`${seed}:render`));
  const { options, correctIndex } = arrangeOptions(out.correct, out.wrong, seed);
  const op = OPERATION[cp];
  const id = `${cp}:${pl.sc.id}:${out.queryKey}:${hash(seed)}:${l}`;
  return {
    ...lifecycle,
    id,
    questionId: id,
    packageId: "VEN-001",
    patternId: cp,
    cpId: cp,
    checkpointId: cp,
    subject: "Reasoning Ability",
    contentDomain: "Quantitative set counting",
    topic: "Venn Diagrams",
    subtopic: SUBTOPIC[cp],
    language: l,
    locale: LOCALE[l],
    stem: out.stem,
    text: out.stem,
    options,
    optionLabels: ["A", "B", "C", "D"],
    correctIndex,
    correct: correctIndex,
    answer: letter(correctIndex),
    canonicalAnswer: out.correct,
    explanation: out.explanation,
    explanationSvgs: out.svg ? [out.svg] : [],
    optionDetails: options.map((text, i) => ({ label: letter(i), text, isCorrect: i === correctIndex })),
    difficulty,
    difficultyLabel: difficulty,
    difficultyAuthority: "EXAM_STANDARD_STEP_COUNT",
    questionOperation: op,
    qlId: ven001QlForOperation(op),
    permanentQlId: ven001QlForOperation(op),
    generationSeed: seed,
    ...REVIEW_FLAGS,
    ...(out.sharedStimulus ? { caseletId: `${cp}:${hash(caselet!.seed)}`, sharedStimulus: out.sharedStimulus } : {}),
    semanticMetadata: {
      examStandard: "VEN_001_EXAM_V2",
      scenarioId: pl.sc.id,
      setIndexes: pl.idx,
      sets: pl.sets,
      queryKey: out.queryKey,
      ...out.meta,
    },
    validation: {
      exactlyOneCorrect: options.filter((o) => o === out.correct).length === 1,
      distinctOptions: new Set(options).size === 4,
      optionCount: options.length,
      localeParityPendingHumanReview: false,
    },
  };
}

export function generateVen001ExamNumericalBatch(r: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  if (r.runtimeMode && r.runtimeMode !== "review-only") throw new Error("VEN-001 only supports review-only generation");
  const cp = requestSelectors(r).find((s) => (EXAM_NUMERICAL_CP_IDS as readonly string[]).includes(s)) as ExamNumericalCp | undefined;
  if (!cp) throw new Error("Select VEN-CP005 to VEN-CP010 or VEN-CP012");
  const lang = (r.language ?? "en") as L;
  const count = reviewCount(r);
  const seed = typeof r.seed === "string" && r.seed.trim() ? r.seed : `ven001-exam-${cp}`;
  const wanted = requestedDifficulty(r);
  const levels = EXAM_NUMERICAL_DIFFICULTIES[cp];
  if (wanted && !levels.includes(wanted)) throw new Error(`${cp} has no supported ${wanted} question batch`);
  const questions = [];
  const seen = new Set<string>();
  for (let i = 0, attempt = 0; questions.length < count && attempt < count * 40; attempt++) {
    const difficulty = wanted ?? levels[(i + hash(seed)) % levels.length]!;
    const itemSeed = `${seed}:${cp}:${attempt}`;
    const caselet = cp === "VEN-CP009" ? { seed: `${seed}:${cp}:caselet:${Math.floor(i / 5)}:${Math.floor(attempt / 50)}`, slot: attempt } : undefined;
    const q = buildExamNumericalItem(cp, difficulty, itemSeed, lang, caselet);
    const key = buildExamNumericalItem(cp, difficulty, itemSeed, "en", caselet).stem;
    if (seen.has(key) || !q.validation.exactlyOneCorrect || !q.validation.distinctOptions) continue;
    seen.add(key);
    questions.push(q);
    i++;
  }
  if (questions.length < count) throw new Error(`${cp} could not build ${count} distinct questions`);
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: "VEN-001",
      chapterId: "VEN-001",
      runtimeMode: "review-only",
      requestedOperation: OPERATION[cp],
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
