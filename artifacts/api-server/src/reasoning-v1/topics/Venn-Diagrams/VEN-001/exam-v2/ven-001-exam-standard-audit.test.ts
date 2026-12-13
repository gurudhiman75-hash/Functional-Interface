// Exam-standard audit for VEN-001 (Venn diagrams).
// Every question is requested through the Question Studio adapter, then re-checked from what the
// learner actually sees: numbers in the stem, numbers drawn in the figure, and the circle geometry.
import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../../question-studio/engines/reasoning-v1-adapter.ts";
import { VEN_001_EXAM_CP_IDS, VEN_001_EXAM_DIFFICULTIES } from "./index.ts";
import { CIRCLE_LETTERS, topologyAtoms } from "./ven-exam-logic.ts";
import { PAIR_GROUPS, TRIPLE_GROUPS } from "./ven-exam-classes.ts";
import { queryMasks } from "./ven-exam-phrases.ts";
import { shapeQueryMasks } from "./ven-exam-shapes.ts";

const LANGS = ["en", "hi", "pa"] as const;
const SEEDS = Number(process.env.VEN_AUDIT_SEEDS ?? 6);
const problems: string[] = [];
const fail = (q: any, msg: string) => {
  if (problems.length < 25) problems.push(`${q.cpId} ${q.language} ${q.difficulty} ${q.questionId}: ${msg}\n  ${String(q.stem).replace(/\n/g, " / ")}\n  ${q.options?.join(" | ")}`);
  else problems.push(msg);
};

// ---------- shared checks ----------
function checkText(q: any) {
  const all = [q.stem, q.explanation, ...q.options].join("\n");
  if (/undefined|NaN|null|\[object|\$\{|\\frac|\$/.test(all)) fail(q, "junk or raw LaTeX in text");
  if (new Set(q.options).size !== 4) fail(q, "options are not four distinct values");
  if (q.options[q.correctIndex] !== q.canonicalAnswer) fail(q, "correctIndex does not point at the answer");
  const last = String(q.explanation).trim().split("\n").at(-1)!;
  if (!last.includes(String(q.canonicalAnswer)) && !last.includes(String.fromCharCode(65 + q.correctIndex))) fail(q, "last explanation line does not state the answer");
  if (q.language !== "en") {
    const latin = all.replace(/\b[PQRABCD]\b/g, "").match(/[A-Za-z]{2,}/g);
    if (latin) fail(q, `English words in ${q.language}: ${latin.slice(0, 4).join(",")}`);
    if (/[^\d]\.(\s|$)/.test(all)) fail(q, "ASCII full stop in Hindi or Punjabi text");
  }
  if (q.reviewOnly !== true || q.questionBankWritable !== false || q.publiclyPublishable !== false) fail(q, "release flags changed");
}

// ---------- numerical: recompute from the region counts, then tie every stem number to them ----------
const bit = (i: number) => 1 << i;
const pop = (m: number) => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);
type Ctx = { r: number[]; sets: 2 | 3 };
const masks = (c: Ctx) => (c.sets === 3 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3]);
const sum = (c: Ctx, f: (m: number) => boolean) => masks(c).filter(f).reduce((a, m) => a + c.r[m]!, 0);
function baseQuery(c: Ctx, tokens: string[]): number {
  const [k, a] = tokens;
  const full = (1 << c.sets) - 1;
  switch (k) {
    case "only": return c.r[bit(Number(a))]!;
    case "both": return c.sets === 2 ? c.r[3]! : NaN;
    case "none": return c.r[0]!;
    case "atLeastOne": return sum(c, (m) => m > 0);
    case "exactlyOne": return sum(c, (m) => pop(m) === 1);
    case "exactlyTwo": return sum(c, (m) => pop(m) === 2);
    case "atLeastTwo": return sum(c, (m) => pop(m) >= 2);
    case "all3": return c.r[7]!;
    case "total": return sum(c, (m) => (m & bit(Number(a))) > 0);
    case "notX": return sum(c, (m) => (m & bit(Number(a))) === 0);
    case "pairNot": return c.r[bit(Number(a![0])) | bit(Number(a![1]))]!;
    case "xNotY": return sum(c, (m) => (m & bit(Number(a![0]))) > 0 && (m & bit(Number(a![1]))) === 0);
    default: void full; return NaN;
  }
}
const TAKES_ARG = new Set(["only", "total", "notX", "pairNot", "xNotY"]);
function parseQueries(key: string): string[][] {
  const parts = key.split("-");
  const out: string[][] = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]!;
    out.push(TAKES_ARG.has(p) ? [p, parts[++i]!] : [p]);
  }
  return out;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
function statistics(c: Ctx): Set<number> {
  const s = new Set<number>(c.r);
  const all = masks(c);
  for (let sel = 1; sel < 1 << all.length; sel++) s.add(all.filter((_, i) => sel & (1 << i)).reduce((a, m) => a + c.r[m]!, 0));
  for (const x of c.r) for (const y of c.r) if (x > y) s.add(x - y);
  return s;
}
const stemNumbers = (stem: string) => (stem.match(/\d+/g) ?? []).map(Number);

function checkNumerical(q: any) {
  const m = q.semanticMetadata;
  const key: string = m.queryKey;
  const ans = String(q.canonicalAnswer);
  const nums = stemNumbers(q.stem);
  if (m.dataForm.startsWith("BOUND")) {
    const t: number[] = m.totals; const total: number = m.total;
    const [a, b, c3] = t as [number, number, number?];
    const want = ({
      minUnion: Math.max(...t), maxNeither: total - Math.max(...t), minBoth: Math.max(0, a + b - total),
      maxBoth: Math.min(a, b), minAll3: Math.max(0, a + b + (c3 ?? 0) - 2 * total),
    } as Record<string, number>)[m.bound];
    if (want === undefined || Number(ans.replace("%", "")) !== want) fail(q, `bound answer ${ans}, expected ${want}`);
    for (const n of nums) if (![...t, total].includes(n)) fail(q, `stem number ${n} is not a given total`);
    return;
  }
  if (m.percentages) {
    const c: Ctx = { r: m.percentages, sets: m.sets };
    const pctStats = statistics(c);
    if (key.startsWith("total-from-")) {
      const N = Number(ans);
      const given = baseQuery(c, parseQueries(key.slice("total-from-".length))[0]!) * N / 100;
      if (!nums.includes(given)) fail(q, `stem should give ${given} for the stated percentages and total ${N}`);
      return;
    }
    const pct = m.answerMasks.reduce((s: number, x: number) => s + c.r[x]!, 0);
    if (pct !== baseQuery(c, parseQueries(key)[0]!)) fail(q, "answer parts disagree with the question");
    if (ans.endsWith("%")) { if (Number(ans.slice(0, -1)) !== pct) fail(q, `answer ${ans}, expected ${pct}%`); }
    else if (!nums.some((N) => N * pct === Number(ans) * 100)) fail(q, `answer ${ans} is not ${pct}% of the stated total`);
    // A stem number is a percentage from the data, the group size, or a count worked out from both.
    const sizes = nums.filter((N) => N >= 100);
    for (const n of nums) {
      const ok = pctStats.has(n) || sizes.includes(n) || sizes.some((N) => [...pctStats].some((p) => p * N === n * 100));
      if (!ok) fail(q, `stem number ${n} does not follow from the data`);
    }
    return;
  }
  const c: Ctx = { r: m.regions, sets: m.sets };
  const stats = statistics(c);
  let want: string;
  const stripped = key.replace(/^(ratioCond|diffCond|cond3)-/, "");
  if (key.startsWith("ratio-")) {
    const [x, y] = parseQueries(key.slice(6)).map((t) => baseQuery(c, t)) as [number, number];
    const g = gcd(x, y); want = `${x / g} : ${y / g}`;
  } else if (/-from-/.test(stripped)) {
    want = String(baseQuery(c, parseQueries(stripped.split("-from-")[0]!)[0]!));
  } else {
    want = String(baseQuery(c, parseQueries(stripped)[0]!));
  }
  if (ans !== want) fail(q, `answer ${ans}, recomputed ${want}`);
  if (m.answerMasks && String(m.answerMasks.reduce((s: number, x: number) => s + c.r[x]!, 0)) !== ans) fail(q, "answer parts disagree");
  // m.regions[0] is 0 when the data form never mentions "neither"; a mentioned 0 would be odd but harmless.
  for (const n of nums) if (!stats.has(n) && !(n >= 2 && n <= 5 && /\d+ times/.test(q.stem))) fail(q, `stem number ${n} does not follow from the data`);
}

// ---------- shapes (SSC figure form): read the numbers drawn in the figure ----------
function checkShape(q: any) {
  const r: number[] = q.semanticMetadata.exclusiveRegions;
  const svg: string = q.stimulusSvgs[0];
  const shown = [...svg.matchAll(/data-mask="(\d)"[^>]*>(\d+)</g)].map((x) => [Number(x[1]), Number(x[2])] as const);
  if (shown.length !== 8 || shown.some(([mask, v]) => r[mask] !== v)) fail(q, "figure numbers disagree with the data");
  const want = shapeQueryMasks(q.semanticMetadata.query).reduce((a, mask) => a + r[mask]!, 0);
  if (String(want) !== q.canonicalAnswer) fail(q, `figure answer ${q.canonicalAnswer}, recomputed ${want}`);
}

// ---------- diagram questions: check against circle geometry ----------
const groups = new Map([...PAIR_GROUPS, ...TRIPLE_GROUPS].map((g) => [g.id, g]));
const perms = (k: number) => (k === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]);
const mapMask = (mask: number, to: readonly number[]) => to.reduce((a, d, i) => (mask & (1 << i) ? a | (1 << d) : a), 0);
const atomKey = (xs: number[]) => [...xs].sort((a, b) => a - b).join(",");
const sameShape = (t1: any, t2: any, k: number) => perms(k).some((p) => atomKey(topologyAtoms(t1).map((x) => mapMask(x, p))) === atomKey(topologyAtoms(t2)));

function checkLogic(q: any) {
  const m = q.semanticMetadata;
  if (q.cpId === "VEN-CP001" || q.cpId === "VEN-CP002") {
    const g = groups.get(m.classGroupId)!;
    const letterOf = (c: number) => m.circleLetters.findIndex((x: any) => x.class === g.classes[c]!.en);
    const truth = atomKey(topologyAtoms(g.topology).map((a) => mapMask(a, g.classes.map((_, c) => letterOf(c)))));
    const fits = m.optionTopologies.map((t: any, i: number) => atomKey(topologyAtoms(t).map((a: number) => mapMask(a, m.optionAssignments[i]))) === truth);
    if (fits.filter(Boolean).length !== 1 || !fits[q.correctIndex]) fail(q, "labelled diagrams: not exactly one correct");
    q.optionSvgs.forEach((svg: string, i: number) => {
      const labels = [...svg.matchAll(/>([PQR])<\/text>/g)].map((x) => x[1]).join("");
      if (labels !== m.optionAssignments[i].map((j: number) => CIRCLE_LETTERS[j]).join("")) fail(q, "drawn labels differ from the option");
    });
  } else if (q.questionOperation === "CATEGORIES_TO_DIAGRAM") {
    const g = groups.get(m.classGroupId)!;
    const fits = m.optionTopologies.map((t: any) => sameShape(t, g.topology, 3));
    if (fits.filter(Boolean).length !== 1 || !fits[q.correctIndex]) fail(q, "classes to diagram: not exactly one correct");
    if (q.optionSvgs.some((s: string) => /<text/.test(s))) fail(q, "SSC options should be unlabelled");
  } else if (q.questionOperation === "DIAGRAM_TO_CATEGORIES") {
    const fits = m.optionGroups.map((id: string) => sameShape(groups.get(id)!.topology, m.topologyId, 3));
    if (fits.filter(Boolean).length !== 1 || !fits[q.correctIndex]) fail(q, "diagram to classes: not exactly one correct");
  } else {
    const svg: string = q.stimulusSvgs[0];
    const nums = new Map([...svg.matchAll(/data-mask="(\d+)"[^]*?>(\d+)<\/text>/g)].map((x) => [Number(x[1]), Number(x[2])]));
    if (nums.size !== (m.sets === 2 ? 4 : 8) || new Set(nums.values()).size !== nums.size) fail(q, "region numbers missing or repeated");
    const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b).join();
    const want = sorted(queryMasks(m.query, m.sets).map((x) => nums.get(x)!));
    const asNums = (o: string) => sorted((o.match(/\d+/g) ?? []).map(Number));
    if (asNums(q.canonicalAnswer) !== want) fail(q, "region answer does not match the figure");
    if (q.options.filter((o: string) => asNums(o) === want).length !== 1) fail(q, "more than one option names the right parts");
  }
}

// ---------- run ----------
const LOGIC = new Set(["VEN-CP001", "VEN-CP002", "VEN-CP003", "VEN-CP004"]);
const selectors = [...VEN_001_EXAM_CP_IDS, "VEN-CP003-DIRECT", "VEN-CP003-REVERSE"];
const seen = new Map<string, number>();
let checked = 0;
for (const selector of selectors) {
  const cp = selector.startsWith("VEN-CP003") ? "VEN-CP003" : selector;
  for (const difficulty of VEN_001_EXAM_DIFFICULTIES[cp as keyof typeof VEN_001_EXAM_DIFFICULTIES]) {
    for (let s = 0; s < SEEDS; s++) {
      for (const language of LANGS) {
        const batch = await reasoningV1QuestionStudioAdapter.generate({
          packageId: "VEN-001", patternId: selector, difficulty, language, count: 10, seed: `exam-audit:${s}`,
        });
        assert.equal(batch.questions.length, 10);
        for (const q of batch.questions as any[]) {
          checked++;
          assert.equal(q.cpId, cp);
          assert.equal(q.difficulty, difficulty);
          checkText(q);
          if (cp === "VEN-CP011") checkShape(q);
          else if (LOGIC.has(cp)) checkLogic(q);
          else checkNumerical(q);
          seen.set(`${cp}:${q.questionOperation}`, (seen.get(`${cp}:${q.questionOperation}`) ?? 0) + 1);
        }
      }
    }
  }
}
for (const cp of VEN_001_EXAM_CP_IDS) assert.ok([...seen.keys()].some((k) => k.startsWith(cp + ":")), `${cp} produced no questions`);
assert.deepEqual(problems, [], `${problems.length} problems:\n${problems.join("\n")}`);
console.log(JSON.stringify({
  status: "PASS_VEN_001_EXAM_STANDARD_AUDIT",
  questionsChecked: checked,
  checkpoints: VEN_001_EXAM_CP_IDS.length,
  languages: LANGS,
  reviewOnly: true,
}, null, 2));
