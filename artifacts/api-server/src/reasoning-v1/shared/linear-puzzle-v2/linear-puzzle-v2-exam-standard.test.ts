// Exam-standard proof for the linear puzzle builder (floors, flats, boxes,
// days, months, dates and birth years).
//
// The check does not trust the builder. For every caselet it reads the
// printed English question (the setup paragraph and the numbered
// conditions), turns each sentence back into a rule from its wording alone,
// and searches every arrangement that the setup allows. It then asserts:
//   - exactly one arrangement satisfies all the printed conditions;
//   - that arrangement is the one the builder hid;
//   - the final table in the explanation shows that arrangement;
//   - for every question, exactly one option is true in that arrangement,
//     and it is the option marked correct;
//   - Hindi and Punjabi text uses no English words (only box and flat
//     letters, which are labels), and no text carries LaTeX or broken
//     placeholders.

import assert from "node:assert/strict";
import { generateCaselet, LAYOUTS, type Caselet, type LayoutKey } from "./index";
import { generateLpCaselet, LP_FAMILIES, type LpFamilyId } from "./lp-families";
import { groupOf, subOf, type Difficulty } from "./model";

// ---------------------------------------------------------------------------
// Words and numbers as printed

const NUM: Record<string, number> = {
  none: 0, no: 0, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
};
function num(word: string): number {
  const n = NUM[word.toLowerCase()];
  if (n === undefined) throw new Error(`unknown number word "${word}"`);
  return n;
}
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// Calendar lengths, written out here rather than taken from the builder.
const MONTH_LENGTH: Record<string, number> = {
  January: 31, February: 28, March: 31, April: 30, May: 31, June: 30, July: 31, August: 31, September: 30, October: 31, November: 30, December: 31,
};
function splitList(text: string): string[] {
  const parts = text.split(/, | and /).map((s) => s.trim()).filter(Boolean);
  return parts;
}

// ---------------------------------------------------------------------------
// The world described by the setup paragraph

type Kind = "FLOOR" | "FLAT" | "BOX" | "DAY" | "DAY_SLOT" | "MONTH" | "MONTH_DATE" | "YEAR";

interface Slot {
  readonly index: number; // time order, or bottom-to-top order
  readonly level: number; // floor number, box position, or index + 1
  readonly flat?: string;
  readonly day?: string;
  readonly dayIndex?: number;
  readonly session?: "morning" | "evening";
  readonly month?: string;
  readonly date?: number;
  readonly year?: number;
  readonly label: string; // as the final table writes it
}

interface Family {
  readonly verb: "likes" | "goes to" | "studies" | "plays" | "is";
  readonly values: readonly string[];
}

interface World {
  readonly kind: Kind;
  readonly names: readonly string[];
  readonly slots: readonly Slot[];
  readonly families: readonly Family[];
  readonly shared: boolean; // exactly one floor / flat holds two persons
  readonly vacantCount: number;
  readonly referenceYear?: number;
  readonly flats: readonly string[];
  readonly floors: number;
}

function parseSetup(setup: string): World {
  const head = /^[A-Z][a-z]+ (?:persons|boxes), (.+?), (?:live|are kept|each have|have their|were born)/.exec(setup);
  assert.ok(head, `cannot read names from: ${setup}`);
  const names = splitList(head[1]!);
  const families: Family[] = [];
  for (const m of setup.matchAll(/Each of them (likes|goes to|studies|plays) a different \w+: (.+?)\./g)) {
    families.push({ verb: m[1] as Family["verb"], values: splitList(m[2]!) });
  }
  const colourBox = /Each box is of a different colour: (.+?)\./.exec(setup);
  if (colourBox) families.push({ verb: "is", values: splitList(colourBox[1]!) });
  for (const f of families) assert.equal(f.values.length, names.length, "each family has one value per person");

  const slots: Slot[] = [];
  let kind: Kind;
  let shared = false;
  let vacantCount = 0;
  let referenceYear: number | undefined;
  let flats: string[] = [];
  let floors = 0;

  let m: RegExpExecArray | null;
  if ((m = /live in a building that has (\w+) floors\. The bottom floor is floor 1 and the top floor is floor (\d+)\./.exec(setup))) {
    kind = "FLOOR";
    floors = num(m[1]!);
    assert.equal(Number(m[2]), floors);
    for (let f = 1; f <= floors; f += 1) slots.push({ index: f - 1, level: f, label: String(f) });
    if (/Exactly one floor has two persons; every other floor has one person\./.test(setup)) shared = true;
    else {
      assert.match(setup, /Each person lives on a different floor/);
      const v = /and (\w+) floors? (?:is|are) vacant\./.exec(setup);
      vacantCount = v ? num(v[1]!) : 0;
    }
  } else if ((m = /live in a building with (\w+) floors\. The bottom floor is floor 1 and the top floor is floor (\d+)\. Each floor has (\w+) flats, (.+?), from west to east, so flat P is the westernmost\./.exec(setup))) {
    kind = "FLAT";
    floors = num(m[1]!);
    assert.equal(Number(m[2]), floors);
    flats = splitList(m[4]!);
    assert.equal(flats.length, num(m[3]!));
    for (let f = 1; f <= floors; f += 1) flats.forEach((fl) => slots.push({ index: slots.length, level: f, flat: fl, label: `${f}${fl}` }));
    if (/Exactly one flat has two persons; every other flat has one person\./.test(setup)) shared = true;
    else assert.match(setup, /Each person lives in a different flat, and no flat is vacant\./);
  } else if ((m = /are kept one above another in a single stack\. The bottom position is position 1 and the top position is position (\d+)\./.exec(setup))) {
    kind = "BOX";
    const n = Number(m[1]);
    for (let p = 1; p <= n; p += 1) slots.push({ index: p - 1, level: p, label: String(p) });
  } else if ((m = /on different days from (\w+) to (\w+)\. There is exactly one meeting on each of these days\./.exec(setup))) {
    kind = "DAY";
    const a = DAYS.indexOf(m[1]!), b = DAYS.indexOf(m[2]!);
    assert.ok(a >= 0 && b > a);
    for (let d = a; d <= b; d += 1) slots.push({ index: d - a, level: d - a + 1, day: DAYS[d]!, dayIndex: d, label: DAYS[d]! });
  } else if ((m = /from (\w+) to (\w+)\. Each of these days has two meetings, one in the morning and one in the evening, and no two persons share a meeting\./.exec(setup))) {
    kind = "DAY_SLOT";
    const a = DAYS.indexOf(m[1]!), b = DAYS.indexOf(m[2]!);
    assert.ok(a >= 0 && b > a);
    for (let d = a; d <= b; d += 1) {
      for (const session of ["morning", "evening"] as const) {
        slots.push({ index: slots.length, level: slots.length + 1, day: DAYS[d]!, dayIndex: d, session, label: `${DAYS[d]} ${session}` });
      }
    }
  } else if ((m = /one in each month from (\w+) to (\w+)\./.exec(setup))) {
    kind = "MONTH";
    const a = MONTHS.indexOf(m[1]!), b = MONTHS.indexOf(m[2]!);
    assert.ok(a >= 0 && b > a);
    for (let x = a; x <= b; x += 1) slots.push({ index: x - a, level: x - a + 1, month: MONTHS[x]!, label: MONTHS[x]! });
  } else if ((m = /Each birthday falls on either the (\d+)(?:st|nd|rd|th) or the (\d+)(?:st|nd|rd|th) of one of these months: (.+?)\. Every such date is the birthday of exactly one of them\./.exec(setup))) {
    kind = "MONTH_DATE";
    const d1 = Number(m[1]), d2 = Number(m[2]);
    assert.ok(d1 < d2);
    const months = splitList(m[3]!);
    let last = -1;
    for (const mon of months) {
      const mi = MONTHS.indexOf(mon);
      assert.ok(mi > last, "months are listed in calendar order");
      last = mi;
      for (const date of [d1, d2]) slots.push({ index: slots.length, level: slots.length + 1, month: mon, date, label: `${date} ${mon}` });
    }
  } else if ((m = /were born in different years: (.+?)\. Ages are counted in whole years as on 31 December (\d+)\./.exec(setup))) {
    kind = "YEAR";
    referenceYear = Number(m[2]);
    const years = splitList(m[1]!).map(Number).sort((a, b) => a - b);
    years.forEach((y, i) => slots.push({ index: i, level: i + 1, year: y, label: String(y) }));
  } else {
    throw new Error(`unknown setup: ${setup}`);
  }
  if (kind !== "FLOOR" && kind !== "FLAT") assert.equal(names.length, slots.length, "one person per position");
  if (shared) assert.equal(names.length, slots.length + 1, "shared layout has one extra person");
  if (kind === "FLOOR" && !shared) assert.equal(slots.length - names.length, vacantCount, "vacant floors match the count");
  if (kind === "FLAT" && !shared) assert.equal(names.length, slots.length);
  return { kind, names, slots, families, shared, vacantCount, referenceYear, flats, floors };
}

// ---------------------------------------------------------------------------
// Variables: one per person (or box) and one per attribute value. Every
// variable takes a slot. An attribute value sits on the slot of its owner.

type Var = string; // "P:Aman" or "A:Red"
type Assign = Map<Var, number>;

interface Ctx {
  readonly world: World;
  readonly slot: (v: Var) => Slot;
  /** persons on a slot; only called when every person is placed */
  readonly occupants: (slotIndex: number) => number;
}

interface Rule {
  readonly text: string;
  readonly vars: readonly Var[];
  readonly global: boolean;
  readonly test: (c: Ctx) => boolean;
}

const VERB_OF: Record<string, Family["verb"]> = { likes: "likes", "goes to": "goes to", studies: "studies", plays: "plays" };
const BASE_VERB: Record<string, Family["verb"]> = { like: "likes", "go to": "goes to", study: "studies", play: "plays" };

const NAME = "[A-Z][a-z]+";
const VALUE = "[A-Z][a-z]+";
const WHO = `(?:likes|goes to|studies|plays)`;
const REF = [
  `${NAME}'s (?:meeting|birthday)`,
  `the (?:meeting|birthday) of the person who ${WHO} ${VALUE}`,
  `the person who ${WHO} ${VALUE}`,
  `Box [A-Z]`,
  `the ${VALUE} box`,
  NAME,
].join("|");
const R = `(${REF})`;

function refVar(world: World, text: string): Var {
  let m: RegExpExecArray | null;
  const valueVar = (verb: string, value: string): Var => {
    const fam = world.families.find((f) => f.values.includes(value));
    assert.ok(fam, `unknown value ${value}`);
    assert.equal(fam.verb, VERB_OF[verb] ?? verb, `verb "${verb}" does not match the family of ${value}`);
    return `A:${value}`;
  };
  if ((m = new RegExp(`^(${NAME})'s (meeting|birthday)$`).exec(text))) {
    assert.ok(world.kind === "DAY" || world.kind === "DAY_SLOT" ? m[2] === "meeting" : m[2] === "birthday", `wrong event noun in "${text}"`);
    return personVar(world, m[1]!);
  }
  if ((m = new RegExp(`^the (meeting|birthday) of the person who (${WHO}) (${VALUE})$`).exec(text))) return valueVar(m[2]!, m[3]!);
  if ((m = new RegExp(`^the person who (${WHO}) (${VALUE})$`).exec(text))) return valueVar(m[1]!, m[2]!);
  if ((m = /^Box ([A-Z])$/.exec(text))) return personVar(world, m[1]!);
  if ((m = new RegExp(`^the (${VALUE}) box$`).exec(text))) return valueVar("is", m[1]!);
  return personVar(world, text);
}
function personVar(world: World, name: string): Var {
  assert.ok(world.names.includes(name), `unknown person or box "${name}"`);
  return `P:${name}`;
}
function personVars(world: World): Var[] {
  return world.names.map((n) => `P:${n}`);
}

/** Persons strictly between two slots in the order the sentence counts. */
function between(c: Ctx, a: Slot, b: Slot, key: (s: Slot) => number): number {
  const lo = Math.min(key(a), key(b)), hi = Math.max(key(a), key(b));
  let n = 0;
  for (const s of c.world.slots) if (key(s) > lo && key(s) < hi) n += c.occupants(s.index);
  return n;
}
function full(world: World): boolean {
  return !world.shared && world.names.length === world.slots.length;
}
function floorOf(s: Slot): number {
  return s.level;
}
function slotOrder(s: Slot): number {
  return s.index;
}

/** Turns one printed English sentence into a rule. Throws on unknown wording. */
function parseRule(world: World, raw: string): Rule {
  const text = raw.trim().replace(/^The /, "the ");
  const out = (vars: Var[], test: Rule["test"], global = false): Rule => ({ text: raw, vars, global, test });
  const v = (t: string) => refVar(world, t);
  const S = (c: Ctx, x: Var) => c.slot(x);
  const k = world.kind;
  const vertical = k === "FLOOR" || k === "FLAT" || k === "BOX";
  const eventKey = slotOrder;
  let m: RegExpExecArray | null;
  const re = (s: string) => new RegExp(`^${s}$`);

  // --- links
  if ((m = re(`(${NAME}) (likes|goes to|studies|plays) (${VALUE})\\.`).exec(text))) {
    const x = v(m[1]!), a = refVar(world, `the person who ${m[2]} ${m[3]}`);
    return out([x, a], (c) => S(c, x).index === S(c, a).index);
  }
  if ((m = re(`(${NAME}) does not (like|go to|study|play) (${VALUE})\\.`).exec(text))) {
    const x = v(m[1]!), a = refVar(world, `the person who ${BASE_VERB[m[2]!]} ${m[3]}`);
    return out([x, a], (c) => S(c, x).index !== S(c, a).index);
  }
  if (k === "BOX" && (m = re(`Box ([A-Z]) is (not )?(${VALUE})\\.`).exec(text))) {
    const x = v(`Box ${m[1]}`), a = v(`the ${m[3]} box`);
    const neg = Boolean(m[2]);
    return out([x, a], (c) => (S(c, x).index === S(c, a).index) !== neg);
  }

  // --- floors and flats
  if (k === "FLOOR" || k === "FLAT") {
    if ((m = re(`${R} (lives|does not live) on floor (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), f = Number(m[3]), neg = m[2] !== "lives";
      return out([x], (c) => (floorOf(S(c, x)) === f) !== neg);
    }
    if ((m = re(`${R} lives in flat ([PQR]) on floor (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), fl = m[2]!, f = Number(m[3]);
      return out([x], (c) => S(c, x).flat === fl && floorOf(S(c, x)) === f);
    }
    if ((m = re(`${R} (lives|does not live) in flat ([PQR])\\.`).exec(text))) {
      const x = v(m[1]!), fl = m[3]!, neg = m[2] !== "lives";
      return out([x], (c) => (S(c, x).flat === fl) !== neg);
    }
    if ((m = re(`${R} lives on an (even|odd)-numbered floor\\.`).exec(text))) {
      const x = v(m[1]!), even = m[2] === "even";
      return out([x], (c) => (floorOf(S(c, x)) % 2 === 0) === even);
    }
    if ((m = re(`${R} lives on an (even|odd)-numbered floor (above|below) floor (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), even = m[2] === "even", up = m[3] === "above", f = Number(m[4]);
      return out([x], (c) => (floorOf(S(c, x)) % 2 === 0) === even && (up ? floorOf(S(c, x)) > f : floorOf(S(c, x)) < f));
    }
    if ((m = re(`${R} lives on a floor (above|below) floor (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), up = m[2] === "above", f = Number(m[3]);
      return out([x], (c) => (up ? floorOf(S(c, x)) > f : floorOf(S(c, x)) < f));
    }
    if ((m = re(`${R} lives either on the bottom floor or on the top floor\\.`).exec(text))) {
      const x = v(m[1]!);
      return out([x], (c) => floorOf(S(c, x)) === 1 || floorOf(S(c, x)) === world.floors);
    }
    if ((m = re(`${R} lives (immediately|\\w+ floors?) above ${R}(, in the same type of flat|, but in a different type of flat)?\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[3]!), d = m[2] === "immediately" ? 1 : num(m[2]!.split(" ")[0]!);
      const tail = m[4];
      if (k === "FLAT") assert.ok(tail, `flat clue without flat type: ${raw}`);
      return out([x, y], (c) => {
        const a = S(c, x), b = S(c, y);
        if (floorOf(a) - floorOf(b) !== d) return false;
        if (tail === ", in the same type of flat") return a.flat === b.flat;
        if (tail === ", but in a different type of flat") return a.flat !== b.flat;
        return true;
      });
    }
    if ((m = re(`${R} lives on some floor above ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => floorOf(S(c, x)) > floorOf(S(c, y)));
    }
    if ((m = re(`${R} lives neither immediately above nor immediately below ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => Math.abs(floorOf(S(c, x)) - floorOf(S(c, y))) !== 1);
    }
    if ((m = re(`(\\w+) persons? lives? between ${R} and ${R}\\.`).exec(text))) {
      const n = num(m[1]!), x = v(m[2]!), y = v(m[3]!);
      assert.equal(k, "FLOOR");
      if (full(world)) return out([x, y], (c) => Math.abs(floorOf(S(c, x)) - floorOf(S(c, y))) - 1 === n);
      return out([x, y, ...personVars(world)], (c) => between(c, S(c, x), S(c, y), floorOf) === n, true);
    }
    if ((m = re(`There (?:is|are) (\\w+) floors? between the floors of ${R} and ${R}\\.`).exec(text))) {
      const n = num(m[1]!), x = v(m[2]!), y = v(m[3]!);
      return out([x, y], (c) => Math.abs(floorOf(S(c, x)) - floorOf(S(c, y))) - 1 === n);
    }
    if ((m = re(`As many persons live above ${R} as live below ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      assert.equal(k, "FLOOR");
      if (full(world)) return out([x, y], (c) => world.floors - floorOf(S(c, x)) === floorOf(S(c, y)) - 1);
      return out([x, y, ...personVars(world)], (c) => {
        let above = 0, below = 0;
        for (const s of world.slots) {
          if (s.level > floorOf(S(c, x))) above += c.occupants(s.index);
          if (s.level < floorOf(S(c, y))) below += c.occupants(s.index);
        }
        return above === below;
      }, true);
    }
    if ((m = re(`${R} and ${R} live on the same floor\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => floorOf(S(c, x)) === floorOf(S(c, y)));
    }
    if ((m = re(`${R} and ${R} live in the same type of flat\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => S(c, x).flat === S(c, y).flat);
    }
    if ((m = re(`${R} lives immediately to the east of ${R}, on the same floor\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => {
        const a = S(c, x), b = S(c, y);
        return floorOf(a) === floorOf(b) && world.flats.indexOf(a.flat!) === world.flats.indexOf(b.flat!) + 1;
      });
    }
    if ((m = re(`Floor (\\d+) is vacant\\.`).exec(text))) {
      const f = Number(m[1]);
      return out(personVars(world), (c) => world.slots.filter((s) => s.level === f).every((s) => c.occupants(s.index) === 0), true);
    }
    if ((m = re(`the floor immediately (above|below) ${R} is vacant\\.`).exec(text))) {
      const x = v(m[2]!), dir = m[1] === "above" ? 1 : -1;
      return out([x, ...personVars(world)], (c) => {
        const f = floorOf(S(c, x)) + dir;
        if (f < 1 || f > world.floors) return false;
        return world.slots.filter((s) => s.level === f).every((s) => c.occupants(s.index) === 0);
      }, true);
    }
  }

  // --- boxes
  if (k === "BOX") {
    const top = world.slots.length;
    if ((m = re(`${R} is (not )?kept at position (\\d+) from the bottom\\.`).exec(text))) {
      const x = v(m[1]!), neg = Boolean(m[2]), p = Number(m[3]);
      return out([x], (c) => (S(c, x).level === p) !== neg);
    }
    if ((m = re(`${R} is kept (immediately|\\w+ places) above ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[3]!), d = m[2] === "immediately" ? 1 : num(m[2]!.split(" ")[0]!);
      return out([x, y], (c) => S(c, x).level - S(c, y).level === d);
    }
    if ((m = re(`${R} is kept somewhere above ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => S(c, x).level > S(c, y).level);
    }
    if ((m = re(`${R} is kept at an (even|odd)-numbered position\\.`).exec(text))) {
      const x = v(m[1]!), even = m[2] === "even";
      return out([x], (c) => (S(c, x).level % 2 === 0) === even);
    }
    if ((m = re(`${R} is kept at an (even|odd)-numbered position (above|below) position (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), even = m[2] === "even", up = m[3] === "above", p = Number(m[4]);
      return out([x], (c) => (S(c, x).level % 2 === 0) === even && (up ? S(c, x).level > p : S(c, x).level < p));
    }
    if ((m = re(`${R} is kept (above|below) position (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), up = m[2] === "above", p = Number(m[3]);
      return out([x], (c) => (up ? S(c, x).level > p : S(c, x).level < p));
    }
    if ((m = re(`${R} is kept either at the bottom or at the top of the stack\\.`).exec(text))) {
      const x = v(m[1]!);
      return out([x], (c) => S(c, x).level === 1 || S(c, x).level === top);
    }
    if ((m = re(`(\\w+) box(?:es)? (?:is|are) kept between ${R} and ${R}\\.`).exec(text))) {
      const n = num(m[1]!), x = v(m[2]!), y = v(m[3]!);
      return out([x, y], (c) => Math.abs(S(c, x).level - S(c, y).level) - 1 === n);
    }
    if ((m = re(`As many boxes are kept above ${R} as are kept below ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => top - S(c, x).level === S(c, y).level - 1);
    }
    if ((m = re(`${R} is kept neither immediately above nor immediately below ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => Math.abs(S(c, x).level - S(c, y).level) !== 1);
    }
  }

  // --- meetings and birthdays (all of these frames fill every position)
  if (k === "DAY" || k === "DAY_SLOT" || k === "MONTH" || k === "MONTH_DATE") {
    const noun = k === "DAY" || k === "DAY_SLOT" ? "meeting" : "birthday";
    if ((m = re(`${R} is (not )?on (${DAYS.join("|")})(?: (morning|evening))?\\.`).exec(text))) {
      const x = v(m[1]!), neg = Boolean(m[2]), day = m[3]!, session = m[4];
      return out([x], (c) => (S(c, x).day === day && (!session || S(c, x).session === session)) !== neg);
    }
    if ((m = re(`${R} is either on (\\w+) or on (\\w+)\\.`).exec(text))) {
      const x = v(m[1]!), d1 = m[2]!, d2 = m[3]!;
      assert.equal(d1, world.slots[0]!.day, "either-or names the first day");
      assert.equal(d2, world.slots.at(-1)!.day, "either-or names the last day");
      return out([x], (c) => S(c, x).day === d1 || S(c, x).day === d2);
    }
    if ((m = re(`${R} is on some day (after|before) (\\w+)\\.`).exec(text))) {
      const x = v(m[1]!), after = m[2] === "after", d = DAYS.indexOf(m[3]!);
      return out([x], (c) => (after ? S(c, x).dayIndex! > d : S(c, x).dayIndex! < d));
    }
    if ((m = re(`${R} is in an? (morning|evening) slot\\.`).exec(text))) {
      const x = v(m[1]!), s = m[2];
      return out([x], (c) => S(c, x).session === s);
    }
    if ((m = re(`${R} is (not )?in (${MONTHS.join("|")})\\.`).exec(text))) {
      const x = v(m[1]!), neg = Boolean(m[2]), mon = m[3];
      return out([x], (c) => (S(c, x).month === mon) !== neg);
    }
    if ((m = re(`${R} is (not )?on (\\d+) (${MONTHS.join("|")})\\.`).exec(text))) {
      const x = v(m[1]!), neg = Boolean(m[2]), d = Number(m[3]), mon = m[4];
      return out([x], (c) => (S(c, x).month === mon && S(c, x).date === d) !== neg);
    }
    if ((m = re(`${R} is in a month that has (30|31) days\\.`).exec(text))) {
      const x = v(m[1]!), days = Number(m[2]);
      return out([x], (c) => MONTH_LENGTH[S(c, x).month!] === days);
    }
    if ((m = re(`${R} is on the (\\d+)(?:st|nd|rd|th) of some month\\.`).exec(text))) {
      const x = v(m[1]!), d = Number(m[2]);
      return out([x], (c) => S(c, x).date === d);
    }
    if ((m = re(`${R} is in some month (after|before) (\\w+)\\.`).exec(text))) {
      const x = v(m[1]!), after = m[2] === "after", mi = MONTHS.indexOf(m[3]!);
      return out([x], (c) => (after ? MONTHS.indexOf(S(c, x).month!) > mi : MONTHS.indexOf(S(c, x).month!) < mi));
    }
    if ((m = re(`${R} is immediately after ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => eventKey(S(c, x)) - eventKey(S(c, y)) === 1);
    }
    if ((m = re(`${R} is (\\w+) days after ${R}\\.`).exec(text))) {
      const x = v(m[1]!), n = num(m[2]!), y = v(m[3]!);
      return out([x, y], (c) => S(c, x).dayIndex! - S(c, y).dayIndex! === n);
    }
    if ((m = re(`${R} is sometime after ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => eventKey(S(c, x)) > eventKey(S(c, y)));
    }
    if ((m = re(`${R} is neither immediately before nor immediately after ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => Math.abs(eventKey(S(c, x)) - eventKey(S(c, y))) !== 1);
    }
    if ((m = re(`There (?:is|are) (\\w+) (?:meetings?|birthdays?) between ${R} and ${R}\\.`).exec(text))) {
      const n = num(m[1]!), x = v(m[2]!), y = v(m[3]!);
      assert.ok(text.includes(n === 1 ? `is one ${noun} ` : `${noun}s`), `noun and number agree: ${raw}`);
      return out([x, y], (c) => Math.abs(eventKey(S(c, x)) - eventKey(S(c, y))) - 1 === n);
    }
    if ((m = re(`There are as many meetings after ${R} as there are before ${R}\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => world.slots.length - 1 - eventKey(S(c, x)) === eventKey(S(c, y)));
    }
    if ((m = re(`${R} and ${R} are on the same day\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => S(c, x).day === S(c, y).day);
    }
    if ((m = re(`${R} and ${R} are in the same month\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => S(c, x).month === S(c, y).month);
    }
  }

  // --- birth years
  if (k === "YEAR") {
    const age = (s: Slot) => world.referenceYear! - s.year!;
    if ((m = re(`(${NAME}) was (not )?born in (\\d+)\\.`).exec(text))) {
      const x = v(m[1]!), neg = Boolean(m[2]), y = Number(m[3]);
      return out([x], (c) => (S(c, x).year === y) !== neg);
    }
    if ((m = re(`(${NAME}) is younger than (${NAME})\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!);
      return out([x, y], (c) => S(c, x).year! > S(c, y).year!);
    }
    if ((m = re(`(${NAME}) is (\\d+) years? younger than (${NAME})\\.`).exec(text))) {
      const x = v(m[1]!), d = Number(m[2]), y = v(m[3]!);
      return out([x, y], (c) => S(c, x).year! - S(c, y).year! === d);
    }
    if ((m = re(`Exactly (\\w+) persons? (?:was|were) born between (${NAME}) and (${NAME})\\.`).exec(text))) {
      const n = num(m[1]!), x = v(m[2]!), y = v(m[3]!);
      return out([x, y], (c) => Math.abs(S(c, x).index - S(c, y).index) - 1 === n);
    }
    if ((m = re(`the sum of the ages of (${NAME}) and (${NAME}) is (\\d+) years\\.`).exec(text))) {
      const x = v(m[1]!), y = v(m[2]!), s = Number(m[3]);
      return out([x, y], (c) => age(S(c, x)) + age(S(c, y)) === s);
    }
  }
  void vertical;
  throw new Error(`unknown sentence for ${k}: ${raw}`);
}

// ---------------------------------------------------------------------------
// Search every arrangement the setup allows

type Solution = Map<Var, number>;

function solve(world: World, rules: readonly Rule[], limit = 2): Solution[] {
  const persons = personVars(world);
  const attrVars = world.families.map((f) => f.values.map((x) => `A:${x}`));
  const all = [...persons, ...attrVars.flat()];
  // Order variables so that rules complete early.
  const order: Var[] = [];
  const left = new Set(all);
  while (left.size > 0) {
    let best: Var | undefined, bestScore = -1;
    for (const cand of left) {
      let score = 0;
      for (const r of rules) {
        if (r.global || !r.vars.includes(cand)) continue;
        const missing = r.vars.filter((x) => !order.includes(x) && x !== cand).length;
        score += missing === 0 ? 10 : 1 / (1 + missing);
      }
      if (cand.startsWith("P:")) score += 0.01;
      if (score > bestScore) { best = cand; bestScore = score; }
    }
    order.push(best!);
    left.delete(best!);
  }
  const at = new Map(order.map((x, i) => [x, i]));
  const triggerOf = (r: Rule) => Math.max(...r.vars.map((x) => at.get(x)!));
  const byTrigger: Rule[][] = order.map(() => []);
  for (const r of rules) byTrigger[triggerOf(r)]!.push(r);
  const familyOf = new Map<Var, number>();
  attrVars.forEach((vs, i) => vs.forEach((x) => familyOf.set(x, i)));

  const assign: Assign = new Map();
  const personCount = new Array<number>(world.slots.length).fill(0);
  const famUsed = attrVars.map(() => new Set<number>());
  let doubles = 0;
  const found: Solution[] = [];
  const ctx: Ctx = {
    world,
    slot: (x) => world.slots[assign.get(x)!]!,
    occupants: (i) => personCount[i]!,
  };

  const finalOk = (): boolean => {
    if (world.shared && personCount.some((n) => n === 0)) return false;
    // every attribute value sits on a slot that holds exactly one person
    for (const vs of attrVars) for (const x of vs) if (personCount[assign.get(x)!] !== 1) return false;
    return true;
  };

  const dfs = (i: number): void => {
    if (found.length >= limit) return;
    if (i === order.length) {
      if (finalOk()) found.push(new Map(assign));
      return;
    }
    const x = order[i]!;
    const isPerson = x.startsWith("P:");
    for (let s = 0; s < world.slots.length; s += 1) {
      if (isPerson) {
        const cap = world.shared ? 2 : 1;
        if (personCount[s]! >= cap) continue;
        if (world.shared && personCount[s] === 1 && doubles >= 1) continue;
      } else if (famUsed[familyOf.get(x)!]!.has(s)) continue;
      assign.set(x, s);
      if (isPerson) {
        if (personCount[s] === 1) doubles += 1;
        personCount[s] = personCount[s]! + 1;
      } else famUsed[familyOf.get(x)!]!.add(s);
      if (byTrigger[i]!.every((r) => r.test(ctx))) dfs(i + 1);
      if (isPerson) {
        personCount[s] = personCount[s]! - 1;
        if (personCount[s] === 1) doubles -= 1;
      } else famUsed[familyOf.get(x)!]!.delete(s);
      assign.delete(x);
    }
  };
  dfs(0);
  return found;
}

// ---------------------------------------------------------------------------
// Reading questions back

function evalSentence(world: World, sol: Solution, sentence: string): boolean {
  const rule = parseRule(world, sentence.endsWith(".") ? sentence : `${sentence}.`);
  const count = new Array<number>(world.slots.length).fill(0);
  for (const n of world.names) count[sol.get(`P:${n}`)!] += 1;
  return rule.test({ world, slot: (x) => world.slots[sol.get(x)!]!, occupants: (i) => count[i]! });
}

function posStatement(world: World, who: string, pos: string): string {
  let m: RegExpExecArray | null;
  switch (world.kind) {
    case "FLOOR":
      m = /^Floor (\d+)$/.exec(pos);
      assert.ok(m, `floor option ${pos}`);
      return `${who} lives on floor ${m[1]}.`;
    case "FLAT":
      m = /^Floor (\d+), flat ([PQR])$/.exec(pos);
      assert.ok(m, `flat option ${pos}`);
      return `${who} lives in flat ${m[2]} on floor ${m[1]}.`;
    case "BOX":
      m = /^Position (\d+)$/.exec(pos);
      assert.ok(m, `box option ${pos}`);
      return `Box ${who} is kept at position ${m[1]} from the bottom.`;
    case "DAY":
    case "DAY_SLOT":
      return `${who}'s meeting is on ${pos}.`;
    case "MONTH":
      return `${who}'s birthday is in ${pos}.`;
    case "MONTH_DATE":
      return `${who}'s birthday is on ${pos}.`;
    case "YEAR":
      assert.ok(world.slots.some((s) => String(s.year) === pos), `year option ${pos} is one of the listed years`);
      return `${who} was born in ${pos}.`;
  }
}

function optionTrue(world: World, sol: Solution, kind: string, stem: string, opt: string): boolean {
  const slotOf = (name: string) => world.slots[sol.get(`P:${name}`)!]!;
  let m: RegExpExecArray | null;
  switch (kind) {
    case "WHO_AT":
    case "NEIGHBOR":
    case "WHO_ATTR": {
      if ((m = /^Who (.+)\?$/.exec(stem))) return evalSentence(world, sol, `${opt} ${m[1]}.`);
      if ((m = /^Which box (.+)\?$/.exec(stem))) return evalSentence(world, sol, `Box ${opt} ${m[1]}.`);
      if ((m = /^Whose (meeting|birthday) (.+)\?$/.exec(stem))) return evalSentence(world, sol, `${opt}'s ${m[1]} ${m[2]}.`);
      break;
    }
    case "ATTR_OF": {
      if ((m = /^Which \w+ does (\w+) (like|go to|study|play)\?$/.exec(stem))) return evalSentence(world, sol, `${m[1]} ${BASE_VERB[m[2]!]} ${opt}.`);
      if ((m = /^What is the colour of Box ([A-Z])\?$/.exec(stem))) return evalSentence(world, sol, `Box ${m[1]} is ${opt}.`);
      break;
    }
    case "POS_OF": {
      m =
        /^On which floor does (\w+) live\?$/.exec(stem) ??
        /^In which flat does (\w+) live\?$/.exec(stem) ??
        /^At which position from the bottom is Box ([A-Z]) kept\?$/.exec(stem) ??
        /^On which day is (\w+)'s meeting\?$/.exec(stem) ??
        /^When is (\w+)'s meeting\?$/.exec(stem) ??
        /^In which month is (\w+)'s birthday\?$/.exec(stem) ??
        /^On which date is (\w+)'s birthday\?$/.exec(stem) ??
        /^In which year was (\w+) born\?$/.exec(stem);
      if (m) return evalSentence(world, sol, posStatement(world, m[1]!, opt));
      break;
    }
    case "BETWEEN_COUNT": {
      const n = num(opt);
      m =
        /^How many persons live between (\w+) and (\w+)\?$/.exec(stem) ??
        /^How many boxes are kept between Box ([A-Z]) and Box ([A-Z])\?$/.exec(stem) ??
        /^How many (?:meetings|birthdays) are there between (\w+)'s \w+ and (\w+)'s \w+\?$/.exec(stem) ??
        /^How many persons were born between (\w+) and (\w+)\?$/.exec(stem);
      if (m) {
        const a = slotOf(m[1]!), b = slotOf(m[2]!);
        const key = world.kind === "FLOOR" || world.kind === "BOX" ? floorOf : slotOrder;
        let c = 0;
        for (const name of world.names) {
          const s = slotOf(name);
          if (key(s) > Math.min(key(a), key(b)) && key(s) < Math.max(key(a), key(b))) c += 1;
        }
        return c === n;
      }
      break;
    }
    case "TRUE_STATEMENT":
      return evalSentence(world, sol, opt);
    case "VACANT_FLOOR":
      return evalSentence(world, sol, `${opt} is vacant.`);
    case "SHARED_PAIR": {
      m = /^(\w+) and (\w+)$/.exec(opt);
      assert.ok(m);
      const a = slotOf(m[1]!), b = slotOf(m[2]!);
      return a.index === b.index;
    }
    case "COMBINATION": {
      const parts = opt.split(" - ");
      const who = parts[0]!;
      const posOk = evalSentence(world, sol, posStatement(world, who, parts[1]!));
      if (parts.length === 2) return posOk;
      assert.equal(parts.length, 3);
      const fam = world.families.find((f) => f.values.includes(parts[2]!));
      assert.ok(fam, `unknown value in ${opt}`);
      const subject = world.kind === "BOX" ? `Box ${who}` : who;
      return posOk && evalSentence(world, sol, `${subject} ${fam.verb} ${parts[2]}.`);
    }
    case "RANK": {
      m = /^Who is the (second|third) (oldest|youngest) person\?$/.exec(stem);
      assert.ok(m, stem);
      const k = m[1] === "second" ? 1 : 2;
      const byYear = [...world.names].sort((a, b) => slotOf(a).year! - slotOf(b).year!);
      const list = m[2] === "oldest" ? byYear : byYear.reverse();
      return list[k] === opt;
    }
    case "AGE": {
      m = /^What is the age of (\w+)\?$/.exec(stem);
      const o = /^(\d+) years$/.exec(opt);
      assert.ok(m && o, `${stem} / ${opt}`);
      return world.referenceYear! - slotOf(m[1]!).year! === Number(o[1]);
    }
    case "ATTR_POS": {
      m = /^At which position from the bottom is the (\w+) box kept\?$/.exec(stem);
      const o = /^Position (\d+)$/.exec(opt);
      assert.ok(m && o, `${stem} / ${opt}`);
      return evalSentence(world, sol, `The ${m[1]} box is kept at position ${o[1]} from the bottom.`);
    }
    case "PAIR_MATCH": {
      m =
        /^On which floors do (\w+) and (\w+) live, respectively\?$/.exec(stem) ??
        /^In which flats do (\w+) and (\w+) live, respectively\?$/.exec(stem) ??
        /^At which positions from the bottom are Box ([A-Z]) and Box ([A-Z]) kept, respectively\?$/.exec(stem) ??
        /^On which days are the meetings of (\w+) and (\w+), respectively\?$/.exec(stem) ??
        /^When are the meetings of (\w+) and (\w+), respectively\?$/.exec(stem) ??
        /^In which months are the birthdays of (\w+) and (\w+), respectively\?$/.exec(stem) ??
        /^On which dates are the birthdays of (\w+) and (\w+), respectively\?$/.exec(stem) ??
        /^In which years were (\w+) and (\w+) born, respectively\?$/.exec(stem);
      assert.ok(m, stem);
      const parts = opt.split("; ");
      assert.equal(parts.length, 2, opt);
      return evalSentence(world, sol, posStatement(world, m[1]!, parts[0]!)) && evalSentence(world, sol, posStatement(world, m[2]!, parts[1]!));
    }
    case "TRIPLE_MATCH": {
      m = /^Which option correctly matches (.+), (.+) and (.+) with their [a-z ]+\?$/.exec(stem);
      assert.ok(m, stem);
      const names = [m[1]!, m[2]!, m[3]!].map((n) => n.replace(/^Box /, ""));
      const parts = opt.split("; ").map((part) => part.split(" - "));
      assert.deepEqual(parts.map((pt) => pt[0]), names, `${opt}: options name the asked persons in order`);
      return parts.every(([who, pos]) => evalSentence(world, sol, posStatement(world, who!, pos!)));
    }
    case "ODD_PAIR":
      return true; // judged as a set below
  }
  throw new Error(`cannot read ${kind} question: ${stem}`);
}

function oddPairIndex(world: World, sol: Solution, options: readonly string[]): number {
  const key = (name: string) => {
    const s = world.slots[sol.get(`P:${name}`)!]!;
    return world.kind === "FLOOR" || world.kind === "BOX" ? s.level : s.index;
  };
  const diffs = options.map((o) => {
    const [a, b] = o.split(", ");
    return key(b!) - key(a!);
  });
  const odd = diffs.map((d, i) => (diffs.filter((e) => e === d).length === 1 ? i : -1)).filter((i) => i >= 0);
  assert.equal(odd.length, 1, `exactly one pair differs: ${options.join(" / ")} -> ${diffs.join(",")}`);
  const rest = diffs.filter((_, i) => i !== odd[0]);
  assert.ok(rest.every((d) => d === rest[0] && d > 0), "the other three pairs share one rule");
  return odd[0]!;
}

// ---------------------------------------------------------------------------
// The final table in the explanation

function checkFinalTable(world: World, sol: Solution, explanation: string): void {
  const block = explanation.split("Final arrangement:\n")[1];
  assert.ok(block, "explanation ends with the final arrangement");
  const rows = block.split("\n").filter((l) => l.startsWith("| ")).slice(1).map((l) => l.slice(2, -2).split(" | "));
  const valueOwner = new Map<string, string>();
  for (const f of world.families) for (const x of f.values) {
    const s = sol.get(`A:${x}`)!;
    const owner = world.names.find((n) => sol.get(`P:${n}`) === s)!;
    valueOwner.set(x, owner);
  }
  const seen = new Set<string>();
  if (world.kind === "FLAT") {
    for (const r of rows) {
      const floor = Number(r[0]);
      r.slice(1).forEach((cell, i) => {
        const fl = world.flats[i]!;
        const slot = world.slots.find((s) => s.level === floor && s.flat === fl)!;
        for (const part of cell.split(", ")) {
          const pm = /^(\w+)(?: \((\w+)\))?$/.exec(part);
          assert.ok(pm, `cell ${cell}`);
          assert.equal(sol.get(`P:${pm[1]}`), slot.index, `${pm[1]} sits in flat ${fl} on floor ${floor} in the table`);
          if (pm[2]) assert.equal(valueOwner.get(pm[2]), pm[1]);
          seen.add(pm[1]!);
        }
      });
    }
  } else {
    for (const r of rows) {
      const slot = world.slots.find((s) => s.label === r[0]);
      assert.ok(slot, `table row label ${r[0]}`);
      const names = r[1] === "vacant" ? [] : r[1]!.split(", ");
      const expected = world.names.filter((n) => sol.get(`P:${n}`) === slot.index);
      assert.deepEqual([...names].sort(), [...expected].sort(), `row ${r[0]} of the final table`);
      for (const n of names) seen.add(n);
      for (const cell of r.slice(2)) assert.equal(valueOwner.get(cell), names[0], `table value ${cell}`);
    }
  }
  assert.equal(seen.size, world.names.length, "every person appears in the final table");
}

// Every step of the English explanation starts from a printed condition, and
// every place the explanation calls certain ("So, ..." and "... is left, so
// ...") is true in the one arrangement.
function checkSteps(world: World, sol: Solution, explanation: string, conditions: readonly string[]): number {
  const body = explanation.split("\nFinal arrangement:")[0]!;
  let checked = 0;
  for (const line of body.split("\n")) {
    if (!line || line.startsWith("|") || /^Case \d+:$/.test(line)) continue;
    const sentences = line.split(/(?<=\.) (?=[A-Z])/);
    const opener = sentences[0]!;
    const vacant = (sentence: string): boolean => {
      const vm = /^Floors? ((?:\d+, )*\d+(?: and \d+)?) (?:is|are) vacant\.$/.exec(sentence);
      if (!vm) return false;
      for (const f of splitList(vm[1]!)) assert.ok(evalSentence(world, sol, `Floor ${f} is vacant.`), `explanation says floor ${f} is vacant: ${line}`);
      checked += 1;
      return true;
    };
    assert.ok(
      conditions.includes(opener) || /^Only one \w+ is left, so /.test(opener) || vacant(opener),
      `explanation step does not start from a printed condition: ${line}`,
    );
    let certain = false;
    for (const sentence of sentences) {
      let claim: string | undefined;
      const left = /^Only one \w+ is left, so (.+)$/.exec(sentence);
      if (left) claim = left[1]!.replace(/^[a-z]/, (c) => c.toUpperCase());
      else if (sentence.startsWith("So, ")) {
        certain = true;
        claim = sentence.slice(4).replace(/^[a-z]/, (c) => c.toUpperCase());
      } else if (certain || (sentence !== opener && /^Only one/.test(opener))) claim = sentence;
      if (!claim || (sentence !== opener && vacant(claim))) continue;
      assert.ok(evalSentence(world, sol, claim.replace(/^the /, "The ")), `explanation claims something false: "${claim}" in: ${line}`);
      checked += 1;
    }
  }
  return checked;
}

// ---------------------------------------------------------------------------
// Language checks

const ALLOWED_LATIN = /^[A-Z]$/; // box letters and flat letters are labels
function checkScript(text: string, lang: "hi" | "pa", where: string): void {
  for (const token of text.match(/[A-Za-z]+/g) ?? []) {
    assert.ok(ALLOWED_LATIN.test(token), `${lang} ${where} has the English word "${token}": ${text.slice(0, 160)}`);
  }
  const native = lang === "hi" ? /[ऀ-ॿ]/ : /[਀-੿]/;
  assert.ok(native.test(text) || /^[\d\sA-Z,.;\-|]+$/.test(text), `${lang} ${where} is not written in its own script: ${text}`);
  const other = lang === "hi" ? /[\u0A00-\u0A7F]/ : /[\u0900-\u0963\u0966-\u097F]/; // the danda (U+0964) is shared
  assert.ok(!other.test(text), `${lang} ${where} mixes Hindi and Punjabi script`);
}
function checkClean(text: string, where: string): void {
  assert.ok(!/\$|\\\(|\\\[|\\frac|\\text|undefined|NaN|\[object|\{\{|\}\}/.test(text), `${where} carries LaTeX or a broken placeholder: ${text.slice(0, 160)}`);
  const prose = text.split("\n").filter((l) => !l.startsWith("|")).join("\n");
  assert.ok(!/ {2,}/.test(prose), `${where} has doubled spaces`);
}

// ---------------------------------------------------------------------------
// Run

const LAYOUT_KEYS = Object.keys(LAYOUTS) as LayoutKey[];
const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const SEEDS = Number(process.env.LINEAR_PUZZLE_SEEDS ?? 10);

let caselets = 0, questions = 0, claims = 0;
const kinds = new Map<string, number>();
const started = Date.now();

function check(c: Caselet, layout: LayoutKey, difficulty: Difficulty, seed: string): void {
  const tag = `${layout} ${difficulty} ${seed}`;
  const first = c.questions[0]!.text.en;
  const [setup, conditionsBlock] = first.split("\n\n");
  assert.ok(setup && conditionsBlock, `${tag}: printed question has a setup and conditions`);
  const lines = conditionsBlock.split("\n");
  assert.equal(lines[0], "Conditions:", `${tag}: conditions heading`);
  const sentences = lines.slice(1).map((l) => {
    assert.ok(l.startsWith("- "), `${tag}: condition line ${l}`);
    return l.slice(2);
  });
  assert.ok(sentences.length >= 3, `${tag}: enough conditions`);
  assert.equal(new Set(sentences).size, sentences.length, `${tag}: no repeated condition`);

  const world = parseSetup(setup);
  const rules = sentences.map((s) => parseRule(world, s));
  const sols = solve(world, rules);
  assert.equal(sols.length, 1, `${tag}: the printed conditions allow exactly one arrangement (found ${sols.length})`);
  const sol = sols[0]!;

  // the arrangement is the one the builder hid
  const puz = c.puzzle;
  puz.persons.forEach((id) => {
    const name = puz.labels.get(id)!.en;
    const p = puz.solution.get(id)!;
    const slot = world.slots[sol.get(`P:${name}`)!]!;
    if (world.kind === "FLAT") {
      assert.equal(slot.level, groupOf(puz.frame, p) + 1, `${tag}: floor of ${name}`);
      assert.equal(world.flats.indexOf(slot.flat!), subOf(puz.frame, p), `${tag}: flat of ${name}`);
    } else assert.equal(slot.index, p, `${tag}: position of ${name}`);
  });

  // every question
  assert.ok(c.questions.length >= 1);
  const stems = new Set<string>();
  for (const q of c.questions) {
    questions += 1;
    kinds.set(q.kind, (kinds.get(q.kind) ?? 0) + 1);
    assert.equal(q.text.en.split("\n\n").slice(0, 2).join("\n\n"), `${setup}\n\n${conditionsBlock}`, `${tag}: questions share one caselet`);
    assert.ok(!stems.has(q.question.en), `${tag}: repeated question`);
    stems.add(q.question.en);
    assert.equal(q.options.length, 4, `${tag}: four options`);
    for (const lang of ["en", "hi", "pa"] as const) {
      assert.equal(new Set(q.options.map((o) => o[lang])).size, 4, `${tag} ${lang}: options are distinct: ${q.options.map((o) => o[lang]).join(" / ")}`);
    }
    const opts = q.options.map((o) => o.en);
    let truth: boolean[];
    if (q.kind === "ODD_PAIR") {
      const odd = oddPairIndex(world, sol, opts);
      truth = opts.map((_, i) => i === odd);
    } else truth = opts.map((o) => optionTrue(world, sol, q.kind, q.question.en, o));
    assert.equal(truth.filter(Boolean).length, 1, `${tag} ${q.kind}: exactly one true option for "${q.question.en}" (${opts.join(" / ")}) -> ${truth.join(",")}`);
    assert.equal(truth.indexOf(true), q.correctIndex, `${tag} ${q.kind}: marked answer`);

    checkFinalTable(world, sol, q.explanation.en);
    if (q === c.questions[0]) claims += checkSteps(world, sol, q.explanation.en, sentences);
    assert.ok(q.explanation.en.endsWith(q.answerLine.en), `${tag}: explanation ends with the answer line`);
    for (const lang of ["en", "hi", "pa"] as const) {
      for (const [where, text] of [["question", q.text[lang]], ["explanation", q.explanation[lang]], ...q.options.map((o, i) => [`option ${i + 1}`, o[lang]] as const)] as const) {
        checkClean(text, `${tag} ${lang} ${where}`);
        if (lang !== "en") checkScript(text, lang, `${tag} ${where}`);
      }
    }
  }
}

for (const layout of LAYOUT_KEYS) {
  for (const difficulty of DIFFICULTIES) {
    for (let s = 0; s < SEEDS; s += 1) {
      const seed = `exam-${layout}-${difficulty}-${s}`;
      const c = generateCaselet(layout, difficulty, seed);
      check(c, layout, difficulty, seed);
      caselets += 1;
    }
  }
}

// The logic puzzle chapter's arrangement families: four questions per
// caselet, one for each QL, in QL order.
const lpLayouts = new Set<string>();
for (const family of Object.values(LP_FAMILIES)) {
  for (const difficulty of DIFFICULTIES) {
    for (let s = 0; s < SEEDS; s += 1) {
      const seed = `exam-${family.packageId}-${difficulty}-${s}`;
      const r = generateLpCaselet(family.packageId as LpFamilyId, difficulty, seed);
      const shape = family.layouts.find((l) => l.layout === r.layout)!;
      assert.deepEqual(r.caselet.questions.map((q) => q.kind), [...shape.kinds], `${family.packageId} ${seed}: one question for each QL`);
      lpLayouts.add(`${family.packageId}:${r.layout}`);
      check(r.caselet, r.layout, difficulty, seed);
      caselets += 1;
    }
  }
}
for (const family of Object.values(LP_FAMILIES)) {
  for (const { layout } of family.layouts) assert.ok(lpLayouts.has(`${family.packageId}:${layout}`), `${family.packageId} uses ${layout}`);
}

console.log(JSON.stringify({
  status: "PASS",
  suite: "linear-puzzle-v2-exam-standard",
  layouts: LAYOUT_KEYS.length,
  lpFamilies: Object.keys(LP_FAMILIES).length,
  caselets,
  questions,
  explanationClaimsChecked: claims,
  questionKinds: Object.fromEntries([...kinds].sort()),
  ms: Date.now() - started,
}));
