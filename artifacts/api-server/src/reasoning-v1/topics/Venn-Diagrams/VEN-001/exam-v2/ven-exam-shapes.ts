// Exam-standard figure questions for VEN-CP011, in the SSC form:
// "In the given figure, the circle represents doctors, the rectangle represents singers and the triangle
// represents dancers. ... How many doctors are singers but not dancers?"
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { ven001QlForOperation } from "../ql-registry.ts";
import { LAYOUTS, pointsFor, shapeMarkup, type ShapeKind, type ShapeLayout } from "../ven-001-shape-regions.ts";
import {
  LOCALE,
  REVIEW_FLAGS,
  arrangeOptions,
  capitalise,
  hash,
  letter,
  lifecycle,
  requestedDifficulty,
  requestSelectors,
  reviewCount,
  rng,
  t,
  tx,
  type Difficulty,
  type L,
  type Text,
} from "./ven-exam-common.ts";
import { bit, popcount } from "./ven-exam-phrases.ts";
import { pickDistractors } from "./ven-exam-solve.ts";

export const EXAM_SHAPE_CP_ID = "VEN-CP011" as const;
export const EXAM_SHAPE_DIFFICULTIES: readonly Difficulty[] = ["Easy", "Medium", "Hard"];

/** A class of persons: plural, and the oblique plural used after "उन"/"ਉਨ੍ਹਾਂ". */
type Cls = { en: string; hi: string; hiObl: string; pa: string; paObl: string };
const cls = (en: string, hi: string, hiObl: string, pa: string, paObl: string): Cls => ({ en, hi, hiObl, pa, paObl });

export const SHAPE_CLASS_SETS: readonly { id: string; classes: readonly [Cls, Cls, Cls] }[] = [
  {
    id: "DOCTORS_SINGERS_DANCERS",
    classes: [cls("doctors", "डॉक्टर", "डॉक्टरों", "ਡਾਕਟਰ", "ਡਾਕਟਰਾਂ"), cls("singers", "गायक", "गायकों", "ਗਾਇਕ", "ਗਾਇਕਾਂ"), cls("dancers", "नर्तक", "नर्तकों", "ਨ੍ਰਿਤਕ", "ਨ੍ਰਿਤਕਾਂ")],
  },
  {
    id: "TEACHERS_WRITERS_PAINTERS",
    classes: [cls("teachers", "शिक्षक", "शिक्षकों", "ਅਧਿਆਪਕ", "ਅਧਿਆਪਕਾਂ"), cls("writers", "लेखक", "लेखकों", "ਲੇਖਕ", "ਲੇਖਕਾਂ"), cls("painters", "चित्रकार", "चित्रकारों", "ਚਿੱਤਰਕਾਰ", "ਚਿੱਤਰਕਾਰਾਂ")],
  },
  {
    id: "ENGINEERS_SWIMMERS_POETS",
    classes: [cls("engineers", "इंजीनियर", "इंजीनियरों", "ਇੰਜੀਨੀਅਰ", "ਇੰਜੀਨੀਅਰਾਂ"), cls("swimmers", "तैराक", "तैराकों", "ਤੈਰਾਕ", "ਤੈਰਾਕਾਂ"), cls("poets", "कवि", "कवियों", "ਕਵੀ", "ਕਵੀਆਂ")],
  },
  {
    id: "STUDENTS_PLAYERS_MUSICIANS",
    classes: [cls("students", "छात्र", "छात्रों", "ਵਿਦਿਆਰਥੀ", "ਵਿਦਿਆਰਥੀਆਂ"), cls("players", "खिलाड़ी", "खिलाड़ियों", "ਖਿਡਾਰੀ", "ਖਿਡਾਰੀਆਂ"), cls("musicians", "संगीतकार", "संगीतकारों", "ਸੰਗੀਤਕਾਰ", "ਸੰਗੀਤਕਾਰਾਂ")],
  },
  {
    id: "EMPLOYEES_GRADUATES_DRIVERS",
    classes: [cls("employees", "कर्मचारी", "कर्मचारियों", "ਕਰਮਚਾਰੀ", "ਕਰਮਚਾਰੀਆਂ"), cls("graduates", "स्नातक", "स्नातकों", "ਗ੍ਰੈਜੂਏਟ", "ਗ੍ਰੈਜੂਏਟਾਂ"), cls("drivers", "चालक", "चालकों", "ਡਰਾਈਵਰ", "ਡਰਾਈਵਰਾਂ")],
  },
];

/** Shape names. Every Hindi and Punjabi name here stays the same before a postposition. */
const SHAPE_NAMES: Record<ShapeKind, Text> = {
  circle: tx("circle", "वृत्त", "ਚੱਕਰ"),
  ellipse: tx("ellipse", "दीर्घवृत्त", "ਅੰਡਾਕਾਰ"),
  rectangle: tx("rectangle", "आयत", "ਆਇਤ"),
  square: tx("square", "वर्ग", "ਵਰਗ"),
  triangle: tx("triangle", "त्रिभुज", "ਤਿਕੋਣ"),
  "right-triangle": tx("right-angled triangle", "समकोण त्रिभुज", "ਸਮਕੋਣ ਤਿਕੋਣ"),
  diamond: tx("rhombus", "समचतुर्भुज", "ਸਮਚਤੁਰਭੁਜ"),
  trapezoid: tx("trapezium", "समलंब चतुर्भुज", "ਸਮਲੰਬ ਚਤੁਰਭੁਜ"),
  pentagon: tx("pentagon", "पंचभुज", "ਪੰਜਭੁਜ"),
};

export type ShapeQuery =
  | { k: "only"; i: number }
  | { k: "pairNot"; i: number; j: number }
  | { k: "all3"; i: number }
  | { k: "pairIncl"; i: number; j: number }
  | { k: "xNotY"; i: number; j: number }
  | { k: "total"; i: number }
  | { k: "none" }
  | { k: "exactlyOne" }
  | { k: "exactlyTwo" }
  | { k: "atLeastTwo" };

type Form = "COUNT" | "IDENTIFY";
const ALL = [0, 1, 2, 3, 4, 5, 6, 7];
const others = (...ps: number[]) => [0, 1, 2].filter((p) => !ps.includes(p));

export function shapeQueryMasks(q: ShapeQuery): number[] {
  switch (q.k) {
    case "only":
      return [bit(q.i)];
    case "pairNot":
      return [bit(q.i) | bit(q.j)];
    case "all3":
      return [7];
    case "pairIncl":
      return ALL.filter((m) => m & bit(q.i) && m & bit(q.j));
    case "xNotY":
      return ALL.filter((m) => m & bit(q.i) && !(m & bit(q.j)));
    case "total":
      return ALL.filter((m) => m & bit(q.i));
    case "none":
      return [0];
    case "exactlyOne":
      return ALL.filter((m) => popcount(m) === 1);
    case "exactlyTwo":
      return ALL.filter((m) => popcount(m) === 2);
    case "atLeastTwo":
      return ALL.filter((m) => popcount(m) >= 2);
  }
}

const shapeKey = (q: ShapeQuery) => ("j" in q ? `${q.k}-${q.i}${q.j}` : "i" in q ? `${q.k}-${q.i}` : q.k);

type Ctx = { classes: readonly [Cls, Cls, Cls]; layout: ShapeLayout; l: L };
const cl = (c: Ctx, p: number) => c.classes[p]![c.l === "hi" ? "hi" : c.l === "pa" ? "pa" : "en"];
const clObl = (c: Ctx, p: number) => (c.l === "hi" ? c.classes[p]!.hiObl : c.l === "pa" ? c.classes[p]!.paObl : c.classes[p]!.en);
const sh = (c: Ctx, p: number) => SHAPE_NAMES[c.layout.shapes[p]!][c.l];
const the = (c: Ctx, p: number) => (c.l === "en" ? `the ${sh(c, p)}` : sh(c, p));

/** Subject class and predicate: "doctors" + "are singers but not dancers". Null subject means "persons". */
function subjectAndPredicate(c: Ctx, q: ShapeQuery): { subj: number | null; pred: string } {
  const l = c.l;
  const x = (p: number) => cl(c, p);
  switch (q.k) {
    case "only": {
      const [j, k] = others(q.i);
      return { subj: q.i, pred: t(l, `are neither ${x(j!)} nor ${x(k!)}`, `न तो ${x(j!)} हैं और न ही ${x(k!)}`, `ਨਾ ਤਾਂ ${x(j!)} ਹਨ ਅਤੇ ਨਾ ਹੀ ${x(k!)}`) };
    }
    case "pairNot": {
      const k = others(q.i, q.j)[0]!;
      return { subj: q.i, pred: t(l, `are ${x(q.j)} but not ${x(k)}`, `${x(q.j)} हैं, लेकिन ${x(k)} नहीं हैं`, `${x(q.j)} ਹਨ, ਪਰ ${x(k)} ਨਹੀਂ ਹਨ`) };
    }
    case "all3": {
      const [j, k] = others(q.i);
      return { subj: q.i, pred: t(l, `are ${x(j!)} as well as ${x(k!)}`, `${x(j!)} भी हैं और ${x(k!)} भी`, `${x(j!)} ਵੀ ਹਨ ਅਤੇ ${x(k!)} ਵੀ`) };
    }
    case "pairIncl":
      return { subj: q.i, pred: t(l, `are also ${x(q.j)}`, `${x(q.j)} भी हैं`, `${x(q.j)} ਵੀ ਹਨ`) };
    case "xNotY":
      return { subj: q.i, pred: t(l, `are not ${x(q.j)}`, `${x(q.j)} नहीं हैं`, `${x(q.j)} ਨਹੀਂ ਹਨ`) };
    case "total":
      return { subj: q.i, pred: "" };
    case "none":
      return { subj: null, pred: t(l, "belong to none of the three groups", "तीनों में से किसी भी समूह में नहीं आते", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਸਮੂਹ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦੇ") };
    case "exactlyOne":
      return { subj: null, pred: t(l, "belong to exactly one of the three groups", "तीनों में से ठीक एक समूह में आते हैं", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ਸਮੂਹ ਵਿੱਚ ਆਉਂਦੇ ਹਨ") };
    case "exactlyTwo":
      return { subj: null, pred: t(l, "belong to exactly two of the three groups", "तीनों में से ठीक दो समूहों में आते हैं", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਠੀਕ ਦੋ ਸਮੂਹਾਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ") };
    case "atLeastTwo":
      return { subj: null, pred: t(l, "belong to at least two of the three groups", "तीनों में से कम से कम दो समूहों में आते हैं", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਦੋ ਸਮੂਹਾਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ") };
  }
}

const persons = (l: L) => t(l, "persons", "व्यक्ति", "ਵਿਅਕਤੀ");
const personsObl = (l: L) => t(l, "persons", "व्यक्तियों", "ਵਿਅਕਤੀਆਂ");

function countQuestion(c: Ctx, q: ShapeQuery): string {
  const l = c.l;
  if (q.k === "total") return t(l, `How many ${cl(c, q.i)} are there in all?`, `कुल कितने ${cl(c, q.i)} हैं?`, `ਕੁੱਲ ਕਿੰਨੇ ${cl(c, q.i)} ਹਨ?`);
  const { subj, pred } = subjectAndPredicate(c, q);
  const s = subj === null ? persons(l) : cl(c, subj);
  return t(l, `How many ${s} ${pred}?`, `कितने ${s} ${pred}?`, `ਕਿੰਨੇ ${s} ${pred}?`);
}

function countAnswer(c: Ctx, q: ShapeQuery, n: number): string {
  const l = c.l;
  if (q.k === "total") return t(l, `So, there are ${n} ${cl(c, q.i)} in all.`, `इसलिए, कुल ${n} ${cl(c, q.i)} हैं।`, `ਇਸ ਲਈ, ਕੁੱਲ ${n} ${cl(c, q.i)} ਹਨ।`);
  const { subj, pred } = subjectAndPredicate(c, q);
  const s = subj === null ? persons(l) : cl(c, subj);
  return t(l, `So, ${n} ${s} ${pred}.`, `इसलिए, ${n} ${s} ${pred}।`, `ਇਸ ਲਈ, ${n} ${s} ${pred}।`);
}

/** Object and clause: "doctors" + "who are singers but not dancers"; in Hindi "उन डॉक्टरों को" + "जो गायक हैं, ...". */
function relative(c: Ctx, q: ShapeQuery): { obj: string; clause: string } {
  const l = c.l;
  const { subj, pred } = subjectAndPredicate(c, q);
  const s = subj === null ? personsObl(l) : clObl(c, subj);
  return { obj: t(l, s, `उन ${s} को`, `ਉਨ੍ਹਾਂ ${s} ਨੂੰ`), clause: t(l, `who ${pred}`, `जो ${pred}`, `ਜੋ ${pred}`) };
}

const represents = (l: L, who: string, rel: { obj: string; clause: string }) =>
  t(l, `${who} represents ${rel.obj} ${rel.clause}`, `${who} ${rel.obj} दर्शाती है ${rel.clause}`, `${who} ${rel.obj} ਦਰਸਾਉਂਦੀ ਹੈ ${rel.clause}`);

/** Where the asked group sits, read from the shapes. */
function where(c: Ctx, q: ShapeQuery): string {
  const l = c.l;
  const a = (p: number) => the(c, p);
  switch (q.k) {
    case "only": {
      const [j, k] = others(q.i);
      return t(l, `inside ${a(q.i)} but outside ${a(j!)} and ${a(k!)}`, `${a(q.i)} के अंदर, लेकिन ${a(j!)} और ${a(k!)} के बाहर`, `${a(q.i)} ਦੇ ਅੰਦਰ, ਪਰ ${a(j!)} ਅਤੇ ${a(k!)} ਤੋਂ ਬਾਹਰ`);
    }
    case "pairNot": {
      const k = others(q.i, q.j)[0]!;
      return t(l, `inside ${a(q.i)} and ${a(q.j)} but outside ${a(k)}`, `${a(q.i)} और ${a(q.j)} के अंदर, लेकिन ${a(k)} के बाहर`, `${a(q.i)} ਅਤੇ ${a(q.j)} ਦੇ ਅੰਦਰ, ਪਰ ${a(k)} ਤੋਂ ਬਾਹਰ`);
    }
    case "all3":
      return t(l, "inside all three shapes", "तीनों आकृतियों के अंदर", "ਤਿੰਨਾਂ ਆਕਾਰਾਂ ਦੇ ਅੰਦਰ");
    case "pairIncl":
      return t(l, `inside both ${a(q.i)} and ${a(q.j)}`, `${a(q.i)} और ${a(q.j)} दोनों के अंदर`, `${a(q.i)} ਅਤੇ ${a(q.j)} ਦੋਵਾਂ ਦੇ ਅੰਦਰ`);
    case "xNotY":
      return t(l, `inside ${a(q.i)} but outside ${a(q.j)}`, `${a(q.i)} के अंदर, लेकिन ${a(q.j)} के बाहर`, `${a(q.i)} ਦੇ ਅੰਦਰ, ਪਰ ${a(q.j)} ਤੋਂ ਬਾਹਰ`);
    case "total":
      return t(l, `anywhere inside ${a(q.i)}`, `${a(q.i)} के अंदर कहीं भी`, `${a(q.i)} ਦੇ ਅੰਦਰ ਕਿਤੇ ਵੀ`);
    case "none":
      return t(l, "outside all three shapes", "तीनों आकृतियों के बाहर", "ਤਿੰਨਾਂ ਆਕਾਰਾਂ ਤੋਂ ਬਾਹਰ");
    case "exactlyOne":
      return t(l, "inside exactly one shape", "ठीक एक आकृति के अंदर", "ਠੀਕ ਇੱਕ ਆਕਾਰ ਦੇ ਅੰਦਰ");
    case "exactlyTwo":
      return t(l, "inside exactly two shapes", "ठीक दो आकृतियों के अंदर", "ਠੀਕ ਦੋ ਆਕਾਰਾਂ ਦੇ ਅੰਦਰ");
    case "atLeastTwo":
      return t(l, "inside two or all three shapes", "दो या तीनों आकृतियों के अंदर", "ਦੋ ਜਾਂ ਤਿੰਨਾਂ ਆਕਾਰਾਂ ਦੇ ਅੰਦਰ");
  }
}

/** Name of one part of the figure, for an explanation line. */
function partWhere(c: Ctx, m: number): string {
  const l = c.l;
  const ins = [0, 1, 2].filter((p) => m & bit(p)).map((p) => the(c, p));
  if (m === 0) return t(l, "Outside all three shapes", "तीनों आकृतियों के बाहर", "ਤਿੰਨਾਂ ਆਕਾਰਾਂ ਤੋਂ ਬਾਹਰ");
  if (m === 7) return t(l, "Inside all three shapes", "तीनों आकृतियों के अंदर", "ਤਿੰਨਾਂ ਆਕਾਰਾਂ ਦੇ ਅੰਦਰ");
  if (ins.length === 1) return t(l, `Inside ${ins[0]} only`, `केवल ${ins[0]} के अंदर`, `ਸਿਰਫ਼ ${ins[0]} ਦੇ ਅੰਦਰ`);
  return t(l, `Inside ${ins[0]} and ${ins[1]} only`, `केवल ${ins[0]} और ${ins[1]} के अंदर`, `ਸਿਰਫ਼ ${ins[0]} ਅਤੇ ${ins[1]} ਦੇ ਅੰਦਰ`);
}

function opening(c: Ctx, form: Form): string {
  const l = c.l;
  const map = [0, 1, 2];
  const intro =
    l === "en"
      ? `In the given figure, ${map.map((p) => `the ${sh(c, p)} represents ${cl(c, p)}`).slice(0, 2).join(", ")} and the ${sh(c, 2)} represents ${cl(c, 2)}.`
      : l === "hi"
        ? `दिए गए चित्र में ${sh(c, 0)} ${clObl(c, 0)} को, ${sh(c, 1)} ${clObl(c, 1)} को और ${sh(c, 2)} ${clObl(c, 2)} को दर्शाते हैं।`
        : `ਦਿੱਤੇ ਗਏ ਚਿੱਤਰ ਵਿੱਚ ${sh(c, 0)} ${clObl(c, 0)} ਨੂੰ, ${sh(c, 1)} ${clObl(c, 1)} ਨੂੰ ਅਤੇ ${sh(c, 2)} ${clObl(c, 2)} ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ।`;
  const numbers =
    form === "COUNT"
      ? t(l, "The numbers in the figure show how many persons are in each part.", "चित्र में दी गई संख्याएँ बताती हैं कि प्रत्येक भाग में कितने व्यक्ति हैं।", "ਚਿੱਤਰ ਵਿੱਚ ਦਿੱਤੀਆਂ ਸੰਖਿਆਵਾਂ ਦੱਸਦੀਆਂ ਹਨ ਕਿ ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਕਿੰਨੇ ਵਿਅਕਤੀ ਹਨ।")
      : t(l, "Each part of the figure is marked with a number.", "चित्र का हर भाग एक संख्या से अंकित है।", "ਚਿੱਤਰ ਦਾ ਹਰ ਹਿੱਸਾ ਇੱਕ ਸੰਖਿਆ ਨਾਲ ਅੰਕਿਤ ਹੈ।");
  return `${intro} ${numbers}`;
}

const COLORS = ["#25845f", "#7b4ab5", "#d28b21"];

export function shapeFigureSvg(layout: ShapeLayout, r: readonly number[], highlight: readonly number[] = []): string {
  const points = pointsFor(layout);
  const marks = layout.shapes.map((s, i) => shapeMarkup(s, COLORS[i]!)).join("");
  const nums = r
    .map((v, m) => {
      const on = highlight.includes(m);
      return `<text x="${points[m]![0]}" y="${points[m]![1]}" data-mask="${m}"${on ? ' fill="#c0262d" font-size="20"' : ""}>${v}</text>`;
    })
    .join("");
  const label = highlight.length ? "Figure with the counted parts marked in red" : "Three overlapping shapes with a number in each part";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 500" role="img" aria-label="${label}"><rect x="4" y="4" width="632" height="492" rx="10" fill="#fff" stroke="#b8c3cf"/>${marks}<g font-family="sans-serif" font-size="17" font-weight="600" text-anchor="middle" dominant-baseline="middle" fill="#152536">${nums}</g><metadata data-layout="${layout.id}"/></svg>`;
}

type Plan = { form: Form; q: ShapeQuery; classSet: (typeof SHAPE_CLASS_SETS)[number]; layout: ShapeLayout; r: number[] };

function pickQuery(difficulty: Difficulty, R: ReturnType<typeof rng>): { form: Form; q: ShapeQuery } {
  const [a, b, c3] = R.shuffle([0, 1, 2]) as [number, number, number];
  void c3;
  if (difficulty === "Easy") {
    const choice = R.int(0, 4);
    if (choice === 0) return { form: "IDENTIFY", q: { k: "only", i: a } };
    if (choice === 1) return { form: "IDENTIFY", q: { k: "pairNot", i: a, j: b } };
    if (choice === 2) return { form: "IDENTIFY", q: { k: "all3", i: a } };
    if (choice === 3) return { form: "COUNT", q: { k: "only", i: a } };
    return { form: "COUNT", q: { k: "all3", i: a } };
  }
  if (difficulty === "Medium") {
    const choice = R.int(0, 3);
    if (choice === 0) return { form: "COUNT", q: { k: "pairNot", i: a, j: b } };
    if (choice === 1) return { form: "COUNT", q: { k: "pairIncl", i: a, j: b } };
    if (choice === 2) return { form: "COUNT", q: { k: "total", i: a } };
    return { form: "COUNT", q: { k: "none" } };
  }
  const choice = R.int(0, 3);
  if (choice === 0) return { form: "COUNT", q: { k: "xNotY", i: a, j: b } };
  if (choice === 1) return { form: "COUNT", q: { k: "exactlyOne" } };
  if (choice === 2) return { form: "COUNT", q: { k: "exactlyTwo" } };
  return { form: "COUNT", q: { k: "atLeastTwo" } };
}

function plan(difficulty: Difficulty, R: ReturnType<typeof rng>): Plan {
  const { form, q } = pickQuery(difficulty, R);
  const classSet = R.pick(SHAPE_CLASS_SETS);
  const layout = R.pick(LAYOUTS);
  // Eight different numbers, so each part can be read off the figure without doubt.
  const r = R.shuffle(Array.from({ length: 34 }, (_, i) => i + 3)).slice(0, 8);
  return { form, q, classSet, layout, r };
}

/** Wrong answers from real slips: a neighbouring part, a missed part or an extra part. */
function shapeSlips(q: ShapeQuery, r: readonly number[]): number[] {
  const masks = shapeQueryMasks(q);
  const ans = masks.reduce((s, m) => s + r[m]!, 0);
  const sumOf = (ms: number[]) => ms.reduce((s, m) => s + r[m]!, 0);
  const out: number[] = [];
  switch (q.k) {
    case "only":
      out.push(sumOf(shapeQueryMasks({ k: "total", i: q.i })), ans + r[7]!);
      break;
    case "pairNot":
      out.push(ans + r[7]!, r[bit(q.i)]!, r[bit(q.j)]!);
      break;
    case "all3":
      out.push(r[3]!, r[5]!, r[6]!);
      break;
    case "pairIncl":
      out.push(r[bit(q.i) | bit(q.j)]!, r[7]!);
      break;
    case "total":
      out.push(r[bit(q.i)]!, ans - r[7]!);
      break;
    case "xNotY":
      out.push(sumOf(shapeQueryMasks({ k: "total", i: q.i })), r[bit(q.i)]!, ans + r[bit(q.i) | bit(q.j)]!);
      break;
    case "none":
      out.push(r[1]!, r[2]!, r[4]!);
      break;
    case "exactlyOne":
      out.push(sumOf(ALL.filter((m) => m !== 0)), ans + r[7]!);
      break;
    case "exactlyTwo":
      out.push(ans + r[7]!, ans - r[3]!);
      break;
    case "atLeastTwo":
      out.push(ans - r[7]!, ans + r[0]!);
      break;
  }
  for (const m of ALL) {
    if (masks.includes(m)) {
      if (masks.length > 1) out.push(ans - r[m]!);
    } else out.push(ans + r[m]!);
  }
  return out;
}

function render(p: Plan, l: L, seed: string) {
  const c: Ctx = { classes: p.classSet.classes, layout: p.layout, l };
  const masks = shapeQueryMasks(p.q);
  const value = masks.reduce((s, m) => s + p.r[m]!, 0);
  let question: string;
  let wrong: number[];
  const lines: string[] = [];
  const need = masks.length === 1
    ? t(l, `We need the part that is ${where(c, p.q)}.`, `हमें वह भाग चाहिए जो ${where(c, p.q)} है।`, `ਸਾਨੂੰ ਉਹ ਹਿੱਸਾ ਚਾਹੀਦਾ ਹੈ ਜੋ ${where(c, p.q)} ਹੈ।`)
    : t(l, `We need every part that is ${where(c, p.q)}.`, `हमें वे सभी भाग चाहिए जो ${where(c, p.q)} हैं।`, `ਸਾਨੂੰ ਉਹ ਸਾਰੇ ਹਿੱਸੇ ਚਾਹੀਦੇ ਹਨ ਜੋ ${where(c, p.q)} ਹਨ।`);
  lines.push(need);
  if (p.form === "IDENTIFY") {
    const m = masks[0]!;
    question = `${represents(l, t(l, "Which number", "कौन-सी संख्या", "ਕਿਹੜੀ ਸੰਖਿਆ"), relative(c, p.q))}?`;
    // Wrong options: the numbers in the parts next to the asked part (one shape added or left out).
    const near = R_near(m).map((x) => p.r[x]!);
    const far = ALL.filter((x) => x !== m && !R_near(m).includes(x)).map((x) => p.r[x]!);
    wrong = [...near, ...far].filter((x) => x !== value).slice(0, 3);
    lines.push(t(l, `That part is marked ${value}.`, `उस भाग पर ${value} लिखा है।`, `ਉਸ ਹਿੱਸੇ ਉੱਤੇ ${value} ਲਿਖਿਆ ਹੈ।`));
    lines.push(`${t(l, "So, ", "इसलिए, ", "ਇਸ ਲਈ, ")}${represents(l, t(l, `the number ${value}`, `संख्या ${value}`, `ਸੰਖਿਆ ${value}`), relative(c, p.q))}${l === "en" ? "." : "।"}`);
  } else {
    question = countQuestion(c, p.q);
    const R = rng(`${seed}:pads`);
    wrong = pickDistractors(value, shapeSlips(p.q, p.r), (n) => R.int(0, n - 1));
    if (masks.length === 1) {
      lines.push(t(l, `That part shows ${value}.`, `उस भाग में ${value} है।`, `ਉਸ ਹਿੱਸੇ ਵਿੱਚ ${value} ਹੈ।`));
    } else {
      for (const m of masks) lines.push(`${partWhere(c, m)} = ${p.r[m]}`);
      lines.push(`${masks.map((m) => p.r[m]).join(" + ")} = ${value}`);
    }
    lines.push(countAnswer(c, p.q, value));
  }
  return {
    stem: `${opening(c, p.form)} ${question}`,
    correct: String(value),
    wrong: wrong.map(String),
    explanation: lines.join("\n"),
    stimulus: shapeFigureSvg(p.layout, p.r),
    solved: shapeFigureSvg(p.layout, p.r, masks),
    queryKey: `${p.form.toLowerCase()}-${shapeKey(p.q)}`,
  };
}

/** Parts that differ from m by one shape. */
function R_near(m: number): number[] {
  return [m ^ 1, m ^ 2, m ^ 4];
}

export function isVen001ExamShapeRequest(r: QuestionStudioGenerationRequest): boolean {
  return r.packageId === "VEN-001" && requestSelectors(r).some((s) => s === EXAM_SHAPE_CP_ID || s === "VEN-001-SHAPE-REGIONS");
}

export function buildExamShapeItem(difficulty: Difficulty, seed: string, l: L) {
  const p = plan(difficulty, rng(`${seed}:plan`));
  const out = render(p, l, seed);
  const { options, correctIndex } = arrangeOptions(out.correct, out.wrong, seed);
  const op = "GEOMETRIC_REGION_COUNT";
  const id = `${EXAM_SHAPE_CP_ID}:${p.classSet.id}:${out.queryKey}:${hash(seed)}:${l}`;
  return {
    ...lifecycle,
    id,
    questionId: id,
    packageId: "VEN-001",
    patternId: EXAM_SHAPE_CP_ID,
    cpId: EXAM_SHAPE_CP_ID,
    checkpointId: EXAM_SHAPE_CP_ID,
    subject: "Reasoning Ability",
    contentDomain: "Geometric Venn diagram region reading",
    topic: "Venn Diagrams",
    subtopic: "Reading numbers in a figure of shapes",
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
    stimulusSvgs: [out.stimulus],
    explanationSvgs: [out.solved],
    optionDetails: options.map((text, i) => ({ label: letter(i), text, isCorrect: i === correctIndex })),
    difficulty,
    difficultyLabel: difficulty,
    difficultyAuthority: "EXAM_STANDARD_STEP_COUNT",
    questionOperation: op,
    qlId: ven001QlForOperation(op),
    permanentQlId: ven001QlForOperation(op),
    generationSeed: seed,
    ...REVIEW_FLAGS,
    semanticMetadata: {
      examStandard: "VEN_001_EXAM_V2",
      scenarioId: p.classSet.id,
      shapeLayoutId: p.layout.id,
      shapeTypes: p.layout.shapes,
      questionForm: p.form,
      queryKey: out.queryKey,
      query: p.q,
      exclusiveRegions: p.r,
      selectedMasks: shapeQueryMasks(p.q),
      classLabels: p.classSet.classes.map((x) => x.en),
    },
    validation: {
      exactlyOneCorrect: options.filter((o) => o === out.correct).length === 1,
      distinctOptions: new Set(options).size === 4,
      optionCount: options.length,
      distinctRegionNumbers: new Set(p.r).size === 8,
      localeParityPendingHumanReview: false,
    },
  };
}

export function generateVen001ExamShapeBatch(r: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  if (r.runtimeMode && r.runtimeMode !== "review-only") throw new Error("VEN-001 shape-region questions are review-only");
  const lang = (r.language ?? "en") as L;
  if (!(lang === "en" || lang === "hi" || lang === "pa")) throw new Error(`Unsupported VEN-001 language: ${lang}`);
  const count = reviewCount(r);
  const seed = typeof r.seed === "string" && r.seed.trim() ? r.seed : "ven001-exam-VEN-CP011";
  const wanted = requestedDifficulty(r);
  const questions = [];
  const seen = new Set<string>();
  for (let i = 0, attempt = 0; questions.length < count && attempt < count * 40; attempt++) {
    const difficulty = wanted ?? EXAM_SHAPE_DIFFICULTIES[(i + hash(seed)) % 3]!;
    const itemSeed = `${seed}:${EXAM_SHAPE_CP_ID}:${attempt}`;
    const q = buildExamShapeItem(difficulty, itemSeed, lang);
    const key = buildExamShapeItem(difficulty, itemSeed, "en").stem + (q.semanticMetadata.exclusiveRegions as number[]).join(",");
    if (seen.has(key) || !q.validation.exactlyOneCorrect || !q.validation.distinctOptions) continue;
    seen.add(key);
    questions.push(q);
    i++;
  }
  if (questions.length < count) throw new Error(`VEN-CP011 could not build ${count} distinct questions`);
  return {
    questions,
    generationContext: {
      ...lifecycle,
      engineId: "reasoning-v1",
      packageId: "VEN-001",
      chapterId: "VEN-001",
      runtimeMode: "review-only",
      requestedOperation: "GEOMETRIC_REGION_COUNT",
      requestedCheckpoint: EXAM_SHAPE_CP_ID,
      language: lang,
      seed,
      count,
      reviewOnly: true,
      questionBankWritable: false,
      productionReleaseAuthorized: false,
    },
  } as unknown as QuestionStudioGenerationResult;
}

export { capitalise };
