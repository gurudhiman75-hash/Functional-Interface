/**
 * Seating DS: five people in a row facing north, or six around a round table facing the centre.
 * Worlds are all seatings; every clue is checked against each one.
 * Convention: facing the centre, a person's left is the clockwise side.
 */

import {
  classFits,
  clauseList,
  evaluateSubsets,
  maskList,
  statementsAreDistinct,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";

type Layout = "row" | "circle";
/** world[i] = person in seat i. Row: seats left to right. Circle: seats clockwise. */
type World = readonly string[];

export type SeatClue =
  | { kind: "side"; a: string; b: string; side: "L" | "R"; k: number }
  | { kind: "next"; a: string; b: string; yes: boolean }
  | { kind: "between"; a: string; b: string; n: number }
  | { kind: "end"; a: string; yes: boolean }
  | { kind: "edge"; a: string; side: "L" | "R" }
  | { kind: "opposite"; a: string; b: string };

export type SeatTarget =
  | { kind: "middle" }
  | { kind: "edge"; side: "L" | "R" }
  | { kind: "side"; x: string; side: "L" | "R"; k: number }
  | { kind: "opposite"; x: string };

function seatOf(world: World, person: string): number { return world.indexOf(person); }

/** Person k places to the given side of x, or undefined in a row when it runs past the end. */
function personAt(world: World, layout: Layout, x: string, side: "L" | "R", k: number): string | undefined {
  const n = world.length;
  const i = seatOf(world, x);
  if (layout === "row") {
    const j = side === "R" ? i + k : i - k;
    return j >= 0 && j < n ? world[j] : undefined;
  }
  const j = side === "L" ? (i + k) % n : (i - k + n * 4) % n;
  return world[j];
}

function gap(world: World, layout: Layout, a: string, b: string): number {
  const d = Math.abs(seatOf(world, a) - seatOf(world, b));
  return layout === "row" ? d : Math.min(d, world.length - d);
}

export function seatHolds(clue: SeatClue, world: World, layout: Layout): boolean {
  switch (clue.kind) {
    case "side": return personAt(world, layout, clue.b, clue.side, clue.k) === clue.a;
    case "next": return (gap(world, layout, clue.a, clue.b) === 1) === clue.yes;
    case "between": return gap(world, layout, clue.a, clue.b) === clue.n + 1;
    case "end": { const i = seatOf(world, clue.a); return (i === 0 || i === world.length - 1) === clue.yes; }
    case "edge": return seatOf(world, clue.a) === (clue.side === "L" ? 0 : world.length - 1);
    case "opposite": return gap(world, layout, clue.a, clue.b) === world.length / 2;
  }
}

export function seatTargetValue(target: SeatTarget, world: World, layout: Layout): string {
  switch (target.kind) {
    case "middle": return world[2]!;
    case "edge": return target.side === "L" ? world[0]! : world.at(-1)!;
    case "side": return personAt(world, layout, target.x, target.side, target.k) ?? "-";
    case "opposite": return personAt(world, layout, target.x, "L", world.length / 2)!;
  }
}

// ---------------------------------------------------------------- text

const KTH: Record<Lang, string[]> = {
  en: ["", "", "second", "third"],
  hi: ["", "", "दूसरे", "तीसरे"],
  pa: ["", "", "ਦੂਜੇ", "ਤੀਜੇ"],
};
const SIDE: Record<Lang, Record<"L" | "R", string>> = {
  en: { L: "left", R: "right" },
  hi: { L: "बाएँ", R: "दाएँ" },
  pa: { L: "ਖੱਬੇ", R: "ਸੱਜੇ" },
};
const NUM: Record<Lang, string[]> = { en: ["no", "one", "two", "three"], hi: ["कोई", "एक", "दो", "तीन"], pa: ["ਕੋਈ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ"] };

function sidePhrase(side: "L" | "R", k: number, of: string, lang: Lang): string {
  if (lang === "en") return k === 1 ? `to the immediate ${SIDE.en[side]} of ${of}` : `${KTH.en[k]} to the ${SIDE.en[side]} of ${of}`;
  if (lang === "hi") return k === 1 ? `${of} के ठीक ${SIDE.hi[side]}` : `${of} के ${SIDE.hi[side]} से ${KTH.hi[k]} स्थान पर`;
  return k === 1 ? `${of} ਦੇ ਠੀਕ ${SIDE.pa[side]}` : `${of} ਦੇ ${SIDE.pa[side]} ਤੋਂ ${KTH.pa[k]} ਸਥਾਨ 'ਤੇ`;
}

function clueText(clue: SeatClue, lang: Lang): string {
  const sits = lang === "en" ? "sits" : lang === "hi" ? "बैठा है" : "ਬੈਠਾ ਹੈ";
  switch (clue.kind) {
    case "side": return lang === "en" ? `${clue.a} sits ${sidePhrase(clue.side, clue.k, clue.b, lang)}` : `${clue.a}, ${sidePhrase(clue.side, clue.k, clue.b, lang)} ${sits}`;
    case "next":
      if (lang === "en") return clue.yes ? `${clue.a} sits next to ${clue.b}` : `${clue.a} does not sit next to ${clue.b}`;
      if (lang === "hi") return clue.yes ? `${clue.a}, ${clue.b} के ठीक बगल में बैठा है` : `${clue.a}, ${clue.b} के बगल में नहीं बैठा है`;
      return clue.yes ? `${clue.a}, ${clue.b} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਬੈਠਾ ਹੈ` : `${clue.a}, ${clue.b} ਦੇ ਨਾਲ ਨਹੀਂ ਬੈਠਾ ਹੈ`;
    case "between":
      if (lang === "en") return clue.n === 1 ? `only one person sits between ${clue.a} and ${clue.b}` : `only ${NUM.en[clue.n]} persons sit between ${clue.a} and ${clue.b}`;
      if (lang === "hi") return clue.n === 1 ? `${clue.a} और ${clue.b} के बीच केवल एक व्यक्ति बैठा है` : `${clue.a} और ${clue.b} के बीच केवल ${NUM.hi[clue.n]} व्यक्ति बैठे हैं`;
      return clue.n === 1 ? `${clue.a} ਅਤੇ ${clue.b} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ਇੱਕ ਵਿਅਕਤੀ ਬੈਠਾ ਹੈ` : `${clue.a} ਅਤੇ ${clue.b} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ${NUM.pa[clue.n]} ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ`;
    case "end":
      if (lang === "en") return clue.yes ? `${clue.a} sits at one of the extreme ends` : `${clue.a} does not sit at either end of the row`;
      if (lang === "hi") return clue.yes ? `${clue.a} किसी एक छोर पर बैठा है` : `${clue.a} पंक्ति के किसी भी छोर पर नहीं बैठा है`;
      return clue.yes ? `${clue.a} ਕਿਸੇ ਇੱਕ ਸਿਰੇ 'ਤੇ ਬੈਠਾ ਹੈ` : `${clue.a} ਕਤਾਰ ਦੇ ਕਿਸੇ ਵੀ ਸਿਰੇ 'ਤੇ ਨਹੀਂ ਬੈਠਾ ਹੈ`;
    case "edge":
      if (lang === "en") return `${clue.a} sits at the extreme ${SIDE.en[clue.side]} end`;
      if (lang === "hi") return `${clue.a} ${clue.side === "L" ? "बाएँ" : "दाएँ"} छोर पर बैठा है`;
      return `${clue.a} ${clue.side === "L" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਸਿਰੇ 'ਤੇ ਬੈਠਾ ਹੈ`;
    case "opposite":
      if (lang === "en") return `${clue.a} sits opposite ${clue.b}`;
      if (lang === "hi") return `${clue.a}, ${clue.b} के ठीक सामने बैठा है`;
      return `${clue.a}, ${clue.b} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਬੈਠਾ ਹੈ`;
  }
}

function questionText(target: SeatTarget, lang: Lang): string {
  switch (target.kind) {
    case "middle": return lang === "en" ? "Who sits in the middle of the row?" : lang === "hi" ? "पंक्ति के मध्य में कौन बैठा है?" : "ਕਤਾਰ ਦੇ ਵਿਚਕਾਰ ਕੌਣ ਬੈਠਾ ਹੈ?";
    case "edge":
      if (lang === "en") return `Who sits at the extreme ${SIDE.en[target.side]} end of the row?`;
      if (lang === "hi") return `पंक्ति के ${target.side === "L" ? "बाएँ" : "दाएँ"} छोर पर कौन बैठा है?`;
      return `ਕਤਾਰ ਦੇ ${target.side === "L" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਸਿਰੇ 'ਤੇ ਕੌਣ ਬੈਠਾ ਹੈ?`;
    case "side":
      if (lang === "en") return `Who sits ${sidePhrase(target.side, target.k, target.x, "en")}?`;
      return lang === "hi" ? `${sidePhrase(target.side, target.k, target.x, "hi")} कौन बैठा है?` : `${sidePhrase(target.side, target.k, target.x, "pa")} ਕੌਣ ਬੈਠਾ ਹੈ?`;
    case "opposite":
      return lang === "en" ? `Who sits opposite ${target.x}?` : lang === "hi" ? `${target.x} के ठीक सामने कौन बैठा है?` : `${target.x} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਕੌਣ ਬੈਠਾ ਹੈ?`;
  }
}

function answerClause(target: SeatTarget, value: string, lang: Lang): string {
  if (value === "-") {
    const where = target.kind === "side" ? sidePhrase(target.side, target.k, target.x, lang) : "";
    return lang === "en" ? `no one sits ${where}` : lang === "hi" ? `${where} कोई नहीं बैठा है` : `${where} ਕੋਈ ਨਹੀਂ ਬੈਠਾ ਹੈ`;
  }
  switch (target.kind) {
    case "middle": return lang === "en" ? `${value} sits in the middle` : lang === "hi" ? `${value} मध्य में बैठा है` : `${value} ਵਿਚਕਾਰ ਬੈਠਾ ਹੈ`;
    case "edge": return clueText({ kind: "edge", a: value, side: target.side }, lang);
    case "side": return clueText({ kind: "side", a: value, b: target.x, side: target.side, k: target.k }, lang);
    case "opposite": return clueText({ kind: "opposite", a: value, b: target.x }, lang);
  }
}

function arrangement(world: World, layout: Layout, anchor: string, lang: Lang): string {
  if (layout === "row") return world.join(", ");
  const start = seatOf(world, anchor);
  return [...world.slice(start), ...world.slice(0, start)].join(", ");
}

function frame(layout: Layout, anchor: string, lang: Lang): string {
  if (layout === "row") return lang === "en" ? "from left to right" : lang === "hi" ? "बाएँ से दाएँ" : "ਖੱਬੇ ਤੋਂ ਸੱਜੇ";
  return lang === "en" ? `going clockwise from ${anchor}` : lang === "hi" ? `${anchor} से घड़ी की दिशा में` : `${anchor} ਤੋਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ`;
}

function canonical(world: World, layout: Layout, anchor: string): string {
  return arrangement(world, layout, anchor, "en");
}

function reasonFor(
  worlds: readonly World[],
  answers: ReadonlyMap<string, readonly World[]>,
  truth: World,
  target: SeatTarget,
  layout: Layout,
  anchor: string,
): SubsetFinding {
  const build = (fn: (lang: Lang) => string) => tri(fn("en"), fn("hi"), fn("pa"));
  const distinct = [...new Map(worlds.map((world) => [canonical(world, layout, anchor), world])).values()];
  const truthKey = seatTargetValue(target, truth, layout);
  const truthCanon = canonical(truth, layout, anchor);
  if (answers.size === 1) {
    const value = truthKey;
    if (distinct.length === 1) {
      return {
        sufficient: true,
        reason: build((lang) => {
          const ans = answerClause(target, value, lang);
          if (lang === "en") return `Only one seating fits: ${frame(layout, anchor, lang)}, ${arrangement(truth, layout, anchor, lang)}. So ${ans}.`;
          if (lang === "hi") return `केवल एक ही बैठक व्यवस्था बनती है: ${frame(layout, anchor, lang)} ${arrangement(truth, layout, anchor, lang)}। इसलिए ${ans}।`;
          return `ਸਿਰਫ਼ ਇੱਕ ਹੀ ਬੈਠਣ ਦਾ ਕ੍ਰਮ ਬਣਦਾ ਹੈ: ${frame(layout, anchor, lang)} ${arrangement(truth, layout, anchor, lang)}। ਇਸ ਲਈ ${ans}।`;
        }),
      };
    }
    const other = distinct.find((world) => canonical(world, layout, anchor) !== truthCanon)!;
    return {
      sufficient: true,
      reason: build((lang) => {
        const ans = answerClause(target, value, lang);
        const a = arrangement(truth, layout, anchor, lang); const b = arrangement(other, layout, anchor, lang);
        if (lang === "en") return `More than one seating fits (${frame(layout, anchor, lang)}, for example ${a} or ${b}), but in every one of them ${ans}.`;
        if (lang === "hi") return `एक से अधिक बैठक व्यवस्थाएँ बनती हैं (${frame(layout, anchor, lang)}, जैसे ${a} या ${b}), पर हर व्यवस्था में ${ans}।`;
        return `ਇੱਕ ਤੋਂ ਵੱਧ ਬੈਠਣ ਦੇ ਕ੍ਰਮ ਬਣਦੇ ਹਨ (${frame(layout, anchor, lang)}, ਜਿਵੇਂ ${a} ਜਾਂ ${b}), ਪਰ ਹਰ ਕ੍ਰਮ ਵਿੱਚ ${ans}।`;
      }),
    };
  }
  const other = distinct.find((world) => seatTargetValue(target, world, layout) !== truthKey)!;
  const otherValue = seatTargetValue(target, other, layout);
  return {
    sufficient: false,
    reason: build((lang) => {
      const a = arrangement(truth, layout, anchor, lang); const b = arrangement(other, layout, anchor, lang);
      const ansA = answerClause(target, truthKey, lang); const ansB = answerClause(target, otherValue, lang);
      if (lang === "en") return `Both these seatings fit (${frame(layout, anchor, lang)}): ${a}, where ${ansA}, and ${b}, where ${ansB}.`;
      if (lang === "hi") return `ये दोनों बैठक व्यवस्थाएँ संभव हैं (${frame(layout, anchor, lang)}): ${a}, जिसमें ${ansA}, और ${b}, जिसमें ${ansB}।`;
      return `ਇਹ ਦੋਵੇਂ ਬੈਠਣ ਦੇ ਕ੍ਰਮ ਸੰਭਵ ਹਨ (${frame(layout, anchor, lang)}): ${a}, ਜਿਸ ਵਿੱਚ ${ansA}, ਅਤੇ ${b}, ਜਿਸ ਵਿੱਚ ${ansB}।`;
    }),
  };
}

// ---------------------------------------------------------------- generation

function permutations(items: readonly string[]): string[][] {
  if (items.length <= 1) return [[...items]];
  return items.flatMap((item, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [item, ...rest]));
}

const ROW_SETS = ["PQRST", "ABCDE", "JKLMN", "DFHKM", "UVWXY"];
const CIRCLE_SETS = ["ABCDEF", "PQRSTU", "JKLMNX", "DFHKMW"];

function cluePool(truth: World, layout: Layout): SeatClue[] {
  const people = [...truth];
  const clues: SeatClue[] = [];
  for (const a of people) for (const b of people) {
    if (a === b) continue;
    for (const side of ["L", "R"] as const) for (const k of [1, 2, 3]) {
      if (personAt(truth, layout, b, side, k) === a && (layout === "row" || k < truth.length / 2)) clues.push({ kind: "side", a, b, side, k });
    }
    if (a < b) {
      const d = gap(truth, layout, a, b);
      clues.push({ kind: "next", a, b, yes: d === 1 });
      if (layout === "row" && d > 1) clues.push({ kind: "between", a, b, n: d - 1 });
      if (layout === "circle" && d === truth.length / 2) clues.push({ kind: "opposite", a, b });
    }
  }
  if (layout === "row") {
    for (const a of people) {
      const i = seatOf(truth, a);
      clues.push({ kind: "end", a, yes: i === 0 || i === truth.length - 1 });
      if (i === 0) clues.push({ kind: "edge", a, side: "L" });
      if (i === truth.length - 1) clues.push({ kind: "edge", a, side: "R" });
    }
  }
  return clues;
}

function pickTarget(rng: Rng, layout: Layout, people: readonly string[]): SeatTarget {
  const x = rng.pick(people);
  if (layout === "row") {
    const roll = rng.int(0, 5);
    if (roll <= 1) return { kind: "middle" };
    if (roll === 2) return { kind: "edge", side: rng.chance(0.5) ? "L" : "R" };
    return { kind: "side", x, side: rng.chance(0.5) ? "L" : "R", k: rng.chance(0.7) ? 1 : 2 };
  }
  return rng.chance(0.45) ? { kind: "opposite", x } : { kind: "side", x, side: rng.chance(0.5) ? "L" : "R", k: rng.chance(0.6) ? 1 : 2 };
}

const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };
function sentence(parts: string[], lang: Lang): string {
  const text = clauseList(parts, lang);
  return text.charAt(0).toUpperCase() + text.slice(1) + STOP[lang];
}

export interface SeatModel {
  readonly layout: Layout;
  readonly people: readonly string[];
  readonly truth: World;
  readonly target: SeatTarget;
  readonly statements: readonly (readonly SeatClue[])[];
}

const WORLD_CACHE = new Map<string, string[][]>();

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const layout: Layout = rng.chance(0.55) ? "row" : "circle";
  const people = [...rng.pick(layout === "row" ? ROW_SETS : CIRCLE_SETS)];
  const key = people.join("");
  // Around a table, turning everyone together changes nothing, so circle seatings are kept with the
  // first person in seat 0 (120 seatings instead of 720).
  if (!WORLD_CACHE.has(key)) WORLD_CACHE.set(key, permutations(people).filter((world) => layout === "row" || world[0] === people[0]));
  const worlds = WORLD_CACHE.get(key)!;
  const shuffled = rng.shuffle(people);
  const turn = layout === "row" ? 0 : shuffled.indexOf(people[0]!);
  const truth = [...shuffled.slice(turn), ...shuffled.slice(0, turn)];
  const target = pickTarget(rng, layout, people);
  // "Who sits to the immediate left of M?" must have a person as its answer, never "no one".
  if (seatTargetValue(target, truth, layout) === "-") return undefined;
  const anchor = target.kind === "side" || target.kind === "opposite" ? target.x : people[0]!;
  const pool = cluePool(truth, layout).filter((clue) => {
    const answers = new Set(worlds.filter((world) => seatHolds(clue, world, layout)).map((world) => seatTargetValue(target, world, layout)));
    return answers.size > 1;
  });
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const statements: SeatClue[][] = [];
    for (let s = 0; s < count; s += 1) statements.push(rng.shuffle(pool).slice(0, rng.chance(0.65) ? 2 : 1));
    // A statement never repeats itself: no clue may follow from the other clue in the same statement.
    const repeats = statements.some((clues) => clues.length > 1 && clues.some((clue, i) => {
      const others = clues.filter((_, j) => j !== i);
      return worlds.every((world) => !others.every((other) => seatHolds(other, world, layout)) || seatHolds(clue, world, layout));
    }));
    if (repeats) continue;
    const preds = statements.map((clues) => (world: World) => clues.every((clue) => seatHolds(clue, world, layout)));
    if (!statementsAreDistinct(worlds, preds)) continue;
    const subsets = evaluateSubsets(worlds, preds, (world) => seatTargetValue(target, world, layout));
    // Decide the class and difficulty first; the worked reasons are only written for a case that is kept.
    const quick: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) quick[mask] = { sufficient: subsets[mask]!.answers.size === 1, reason: tri("", "", "") };
    if (!classFits(quick, count, request)) continue;
    const total = statements.reduce((sum, clues) => sum + clues.length, 0);
    const difficulty = total <= 2 ? "Easy" : total <= 4 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const findings: Record<number, SubsetFinding> = {};
    for (const mask of maskList(count)) {
      const subset = subsets[mask]!;
      findings[mask] = reasonFor(subset.worlds, subset.answers, truth, target, layout, anchor);
    }
    const names = (lang: Lang) => lang === "en" ? `${people.slice(0, -1).join(", ")} and ${people.at(-1)}`
      : lang === "hi" ? `${people.slice(0, -1).join(", ")} और ${people.at(-1)}` : `${people.slice(0, -1).join(", ")} ਅਤੇ ${people.at(-1)}`;
    const intro = layout === "row"
      ? tri(`Five persons ${names("en")} sit in a row facing north.`, `पाँच व्यक्ति ${names("hi")} उत्तर की ओर मुख करके एक पंक्ति में बैठे हैं।`, `ਪੰਜ ਵਿਅਕਤੀ ${names("pa")} ਉੱਤਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ।`)
      : tri(`Six friends ${names("en")} sit at equal distances around a circular table, facing the centre.`,
        `छह मित्र ${names("hi")} एक वृत्ताकार मेज़ के चारों ओर बराबर दूरी पर केंद्र की ओर मुख करके बैठे हैं।`,
        `ਛੇ ਦੋਸਤ ${names("pa")} ਇੱਕ ਗੋਲ ਮੇਜ਼ ਦੇ ਦੁਆਲੇ ਬਰਾਬਰ ਦੂਰੀ 'ਤੇ ਕੇਂਦਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਬੈਠੇ ਹਨ।`);
    const model: SeatModel = { layout, people, truth, target, statements };
    return {
      laneId: "DSF-QS-SEATING",
      familyId: `SEAT-${layout.toUpperCase()}-${target.kind.toUpperCase()}`,
      difficulty,
      intro,
      question: tri(questionText(target, "en"), questionText(target, "hi"), questionText(target, "pa")),
      statements: statements.map((clues) => tri(
        sentence(clues.map((c) => clueText(c, "en")), "en"),
        sentence(clues.map((c) => clueText(c, "hi")), "hi"),
        sentence(clues.map((c) => clueText(c, "pa")), "pa"),
      )),
      findings,
      model,
      signature: `SEAT:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

export const SEATING_LANE: DsxLane = {
  laneId: "DSF-QS-SEATING",
  label: "Seating arrangement",
  domainFamily: "REASONING",
  sourceChapter: "SEA-001",
  families: ["SEAT-ROW-MIDDLE", "SEAT-ROW-EDGE", "SEAT-ROW-SIDE", "SEAT-CIRCLE-SIDE", "SEAT-CIRCLE-OPPOSITE"],
  supportsThree: true,
  generate: build,
};
