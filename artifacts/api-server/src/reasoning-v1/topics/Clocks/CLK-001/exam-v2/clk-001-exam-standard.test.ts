// Exam-standard audit for CLK-001 (Clock), exam-v2.
// 1. Every question form is built for many seeds, in SSC (4 options) and banking (5 options) mode.
//    An independent solver works each question out again from its printed givens, by brute force on an
//    exact grid where it can (angle events, exchanged hands) and by step-by-step simulation elsewhere,
//    and the marked option must be the only option that solver accepts.
// 2. Every request through the Question Studio adapter is checked as a learner would see it in
//    English, Hindi and Punjabi.
import assert from "node:assert/strict";
import { reasoningV1QuestionStudioAdapter } from "../../../../../question-studio/engines/reasoning-v1-adapter.ts";
import { buildClk2Item, CLK2_FORMS, CLK2_QL_IDS } from "./index.ts";

const SEEDS = Number(process.env.CLK_AUDIT_SEEDS ?? 60);
const LANGS = ["en", "hi", "pa"] as const;
const problems: string[] = [];
const fail = (where: string, msg: string) => {
  if (problems.length < 40) problems.push(`${where}: ${msg}`);
  else if (problems.length === 40) problems.push("… more problems hidden");
};

/* ---------------- exact rationals ---------------- */
type Q = { n: number; d: number };
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const q = (n: number, d = 1): Q => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
};
const qeq = (a: Q, b: Q) => a.n * b.d === b.n * a.d;
const parseQ = (s: string): Q => {
  const [n, d] = s.split("/").map(Number);
  return q(n!, d ?? 1);
};
const fracParam = (v: unknown): Q => {
  if (typeof v === "number") return q(v);
  if (typeof v === "string") return parseQ(v);
  const o = v as { n: number; d: number };
  return q(o.n, o.d);
};

/* ---------------- expected answers ---------------- */
// An expectation is matched against an option key: either an exact key, a numeric kind with a value,
// or a predicate (used for "which of these times" questions).
type Expect = { exact: string } | { kind: string; value: Q } | { test: (key: string) => boolean };
const num = (kind: string, value: Q): Expect => ({ kind, value });
const dial = (h: number, m: Q): Expect => ({ exact: `dial:${((h % 12) + 12) % 12 || 12}:${m.n}/${m.d}` });
const dialOfMinutes = (total: Q): Expect => {
  // total minutes on a 12-hour dial
  const wrapped = q(((total.n % (720 * total.d)) + 720 * total.d) % (720 * total.d), total.d);
  const h = Math.floor(wrapped.n / wrapped.d / 60);
  return dial(h, q(wrapped.n - h * 60 * wrapped.d, wrapped.d));
};
const wallKey = (sec: number, wd?: number) => ({ exact: `wall:${sec}:${wd ?? "x"}` });

function matches(e: Expect, key: string): boolean {
  if ("exact" in e) return key === e.exact;
  if ("test" in e) return e.test(key);
  const i = key.indexOf(":");
  if (key.slice(0, i) !== e.kind) return false;
  return qeq(parseQ(key.slice(i + 1)), e.value);
}

/* ---------------- brute force on the dial ---------------- */
// Time t = j/11 minutes after 12:00. Minute hand 6t, hour hand t/2, so the minute hand is ahead of
// the hour hand by 11t/2 = j/2 degrees. Every angle event for a whole-degree angle lies on this grid.
const smallHalfDeg = (j: number) => {
  const d = ((j % 720) + 720) % 720;
  return Math.min(d, 720 - d);
};
const EVENT_ANGLES: Record<string, number[]> = { together: [0], opposite: [180], right: [90], straight: [0, 180] };
const isEvent = (j: number, angles: number[]) => angles.some((a) => smallHalfDeg(j) === 2 * a);
function eventGrid(fromMin: number, toMin: number, angles: number[], inclusive = false): number[] {
  const out: number[] = [];
  for (let j = fromMin * 11; j <= toMin * 11; j += 1) {
    if (!inclusive && (j === fromMin * 11 || j === toMin * 11)) continue;
    if (isEvent(j, angles)) out.push(j);
  }
  return out;
}
const smallAngleAt = (h: number, m: Q): Q => {
  // exact, independent of the grid: positions in degrees
  const total = q(((h % 12) * 60) * m.d + m.n, m.d);
  const minutePos = q((6 * total.n) % (360 * total.d), total.d);
  const hourPos = q(total.n, 2 * total.d);
  let diff = q(minutePos.n * hourPos.d - hourPos.n * minutePos.d, minutePos.d * hourPos.d);
  diff = q(((diff.n % (360 * diff.d)) + 360 * diff.d) % (360 * diff.d), diff.d);
  return diff.n * 2 > 360 * diff.d ? q(360 * diff.d - diff.n, diff.d) : diff;
};

/* ---------------- exchanged hands, by brute force ---------------- */
// Time j/143 minutes after 12:00; positions in units of 1/286 degree: hour hand j, minute hand 12j.
const FULL = 360 * 286;
const mod = (a: number, m: number) => ((a % m) + m) % m;
function exchange(h: number): { leave: Q; back: Q } | null {
  const found: { leave: Q; back: Q }[] = [];
  for (let j1 = h * 60 * 143; j1 < (h + 1) * 60 * 143; j1 += 1) {
    // new hour hand sits where the minute hand was: j2 ≡ 12·j1 (mod FULL)
    const base = mod(12 * j1, FULL);
    let j2 = base + Math.floor((j1 - base) / FULL) * FULL;
    while (j2 <= j1) j2 += FULL;
    if (j2 - j1 > 60 * 143) continue; // back within an hour
    if (mod(12 * j2, FULL) !== mod(j1, FULL)) continue; // new minute hand sits where the hour hand was
    found.push({ leave: q(j1, 143), back: q(j2, 143) });
  }
  return found.length === 1 ? found[0]! : null;
}

/* ---------------- faulty clocks, by simulation ---------------- */
// rate = clock minutes shown per correct minute, as a rational; shown(after T) = start + T·rate.
const shownAfter = (startSec: number, trueSec: number, gainPerTrueMin: Q, sign: number): number => {
  const v = q(trueSec * (gainPerTrueMin.d + sign * gainPerTrueMin.n), gainPerTrueMin.d);
  assert.equal(v.d, 1, "simulation produced a fraction of a second");
  return startSec + v.n;
};
const firstWholeHour = (limit: number, test: (hours: number) => boolean) => {
  for (let t = 1; t <= limit; t += 1) if (test(t)) return t;
  return -1;
};

function solve(formId: string, p: Record<string, any>, optionKeys: string[]): Expect | null {
  const sign = (g: boolean) => (g ? 1 : -1);
  switch (formId) {
    /* QL-001 */
    case "CLK2_HOUR_TURN_IN_DURATION": return num("deg", q(p.minutes, 2));
    case "CLK2_MINUTE_TURN_IN_DURATION": return num("deg", q(6 * p.minutes));
    case "CLK2_HOUR_TURN_BETWEEN_TIMES":
    case "CLK2_HOUR_TURN_BETWEEN_TIMES_ODD": return num("deg", q(p.endMinutes - p.startMinutes, 2));
    case "CLK2_HAND_TIP_DISTANCE": {
      const circle = q(2 * 22 * p.length, 7);
      return p.hand === "minute" ? num("cm", q(circle.n * p.minutes, circle.d * 60)) : num("cm", q(circle.n * p.hours, circle.d * 12));
    }
    case "CLK2_TIME_FOR_HOUR_TURN": return num("min", q(2 * p.angle));
    /* QL-002 */
    case "CLK2_SPACES_TO_DEGREES": {
      if (p.kind === "spaces") return num("deg", q(6 * p.spaces));
      const gaps = Math.abs(p.to - p.from) % 12;
      return num("deg", q(30 * Math.min(gaps, 12 - gaps)));
    }
    case "CLK2_SPACES_APART_AT_TIME": {
      const a = smallAngleAt(p.hour, q(p.minute));
      return num("sp", q(a.n, a.d * 6));
    }
    case "CLK2_TIME_FOR_SPACES_APART": {
      const hits = eventGrid(p.hour * 60, p.hour * 60 + 60, [6 * p.spaces]).filter((j) => j < (p.hour * 60 + 60) * 11);
      const j = hits[p.which - 1];
      return j === undefined ? null : dial(p.hour, q(j - p.hour * 660, 11));
    }
    /* QL-003 */
    case "CLK2_ANGLE_AT_TIME_ROUND":
    case "CLK2_ANGLE_AT_TIME":
    case "CLK2_ANGLE_AT_TIME_OVER_180": return num("deg", smallAngleAt(p.hour, q(p.minute)));
    case "CLK2_REFLEX_ANGLE_AT_TIME": {
      const a = smallAngleAt(p.hour, q(p.minute));
      return num("deg", q(360 * a.d - a.n, a.d));
    }
    case "CLK2_ANGLE_AFTER_SHIFT": {
      const total = p.hour * 60 + p.minute + p.add;
      return num("deg", smallAngleAt(Math.floor(total / 60), q(total % 60)));
    }
    /* QL-004: the marked time must be the only option where the event happens */
    case "CLK2_WHICH_TIME_WHOLE":
    case "CLK2_WHICH_TIME_EXACT":
    case "CLK2_WHICH_TIME_STRAIGHT": {
      const angles = EVENT_ANGLES[p.event]!;
      return {
        test: (key) => {
          const [, hs, ms] = key.split(":");
          if (hs === undefined || ms === undefined) return false;
          const a = smallAngleAt(Number(hs), parseQ(ms));
          return angles.some((x) => qeq(a, q(x)));
        },
      };
    }
    /* QL-005 */
    case "CLK2_TIME_FOR_ANGLE_WHOLE":
    case "CLK2_TIME_FOR_ANGLE_FIRST":
    case "CLK2_TIME_FOR_ANGLE_SECOND": {
      const hits = eventGrid(p.hour * 60, p.hour * 60 + 60, [p.angle], true).filter((j) => j < (p.hour * 60 + 60) * 11);
      const j = hits[p.which - 1];
      return j === undefined ? null : dial(p.hour, q(j - p.hour * 660, 11));
    }
    /* QL-006 */
    case "CLK2_TOGETHER_IN_HOUR":
    case "CLK2_OPPOSITE_IN_HOUR":
    case "CLK2_RIGHT_ANGLE_IN_HOUR": {
      const start = (p.hour % 12) * 60;
      const hits = eventGrid(start, start + 60, EVENT_ANGLES[p.event]!, true).filter((j) => j < (start + 60) * 11);
      const j = hits[0];
      return j === undefined ? null : dial(p.hour, q(j - start * 11, 11));
    }
    /* QL-007 */
    case "CLK2_EVENT_REPEAT_GAP": {
      const hits = eventGrid(0, 720, EVENT_ANGLES[p.event]!, true);
      return num("min", q(hits[1]! - hits[0]!, 11));
    }
    case "CLK2_FIRST_EVENT_AFTER_TWELVE": return num("min", q(eventGrid(0, 720, [p.angle])[0]!, 11));
    case "CLK2_MINUTE_HAND_AHEAD_AFTER_HOUR": {
      // minute hand ahead of hour hand by j/2 − 30h degrees, t = j/11 minutes after h o'clock
      for (let j = 1; j < 60 * 11; j += 1) if (mod(j - 60 * p.hour, 720) === 2 * p.angle) return num("min", q(j, 11));
      return null;
    }
    /* QL-008 */
    case "CLK2_COUNT_IN_DAY": {
      const hits = eventGrid(0, 720, EVENT_ANGLES[p.event]!, true).filter((j) => j < 720 * 11);
      return { exact: `n:${hits.length * (p.hours / 12)}` };
    }
    case "CLK2_COUNT_BETWEEN_TIMES":
    case "CLK2_COUNT_ANGLE_BETWEEN_TIMES": {
      const angles = p.event === "angle" ? [p.angle] : EVENT_ANGLES[p.event]!;
      if (isEvent(p.fromHour * 660, angles) || isEvent(p.toHour * 660, angles)) return null; // endpoints must be clear
      return { exact: `n:${eventGrid(p.fromHour * 60, p.toHour * 60, angles).length}` };
    }
    /* QL-009 */
    case "CLK2_FIRST_EVENT_AFTER_NOON":
    case "CLK2_NTH_EVENT_AFTER_NOON":
    case "CLK2_NTH_EVENT_AFTER_HOUR": {
      const start = (p.startHour % 12) * 60;
      const j = eventGrid(start, start + 720, EVENT_ANGLES[p.event]!)[p.n - 1];
      if (j === undefined) return null;
      const h = Math.floor(j / 660);
      return dial(h, q(j - h * 660, 11));
    }
    /* QL-010 */
    case "CLK2_GAIN_SHOWN_AT": return wallKey(shownAfter(p.start, p.hours * 3600, q(p.perHour, 60), sign(p.gain)));
    case "CLK2_ACTUAL_FROM_SHOWN": return wallKey(p.start + p.trueHours * 3600);
    case "CLK2_GAIN_SECONDS_IN_MINUTES": return { exact: `wall:${shownAfter(p.start, p.hours * 3600, q(p.seconds, 60 * p.everyMinutes), sign(p.gain))}:x` };
    /* QL-011 */
    case "CLK2_DAY_RATE_SCALED": return wallKey(shownAfter(p.start, p.hours * 3600, q(p.perDay, 1440), sign(p.gain)));
    case "CLK2_DAY_ERROR_FROM_RATE": return num("min", q(1440 * p.seconds, 60 * p.everyMinutes));
    case "CLK2_WHEN_FAST_OR_SLOW_BY": {
      const t = firstWholeHour(2000, (hrs) => qeq(q(p.perDay * hrs, 24), q(p.target)));
      return t < 0 ? null : wallKey(p.startHour * 3600 + t * 3600, p.weekday);
    }
    /* QL-012 */
    case "CLK2_FIXED_OFFSET": {
      const actual = p.shown - (p.fast ? 1 : -1) * p.offset * 60;
      return num("min", q((p.meeting - actual) / 60));
    }
    case "CLK2_SLOW_CLOCK_GAINS_CORRECT_WHEN": {
      // error closes by perHour minutes each hour; simulate minute by minute
      for (let mins = 1; mins <= 24 * 60; mins += 1) {
        if (qeq(q(p.perHour * mins, 60), q(p.offset))) return wallKey(p.start + mins * 60);
      }
      return null;
    }
    case "CLK2_OFFSET_AND_RATE_SHOWN_AT": {
      const err = (p.fastStart ? p.offset : -p.offset) + sign(p.gain) * p.perHour * p.hours;
      return wallKey(p.start + p.hours * 3600 + err * 60);
    }
    /* QL-013 */
    case "CLK2_RATE_FROM_ONE_READING": return num("min", q(p.perDay));
    case "CLK2_RATE_FROM_TWO_READINGS": return num("min", q(p.perHourSeconds, 60));
    case "CLK2_SLOW_THEN_FAST_WHEN_CORRECT": {
      // error in seconds goes from −60·slow to +fastSeconds in `hours` hours at a steady rate
      const total = 60 * p.slow + p.fastSeconds;
      const t = firstWholeHour(p.hours, (hrs) => 60 * p.slow * p.hours === total * hrs);
      return t < 0 ? null : wallKey(p.startHour * 3600 + t * 3600, p.weekday);
    }
    /* QL-014 */
    case "CLK2_MULTIDAY_SHOWN": return wallKey(shownAfter(p.start, p.days * 86400, q(p.perDay, 1440), sign(p.gain)));
    case "CLK2_MULTIDAY_TRUE_FROM_SHOWN": return wallKey(p.start + p.days * 86400, p.weekday);
    case "CLK2_MULTIDAY_SHOWN_HOURLY_RATE": return wallKey(shownAfter(p.start, p.hours * 3600, q(p.amount, 60 * p.everyHours), sign(p.gain)));
    /* QL-015: a 12-hour dial reads right again once the error is 720 minutes */
    case "CLK2_DAYS_TO_CORRECT_HOURLY": {
      const t = firstWholeHour(24 * 400, (hrs) => p.perHour * hrs === 720);
      return t < 0 || t % 24 ? null : { exact: `days:${t / 24}` };
    }
    case "CLK2_DAYS_TO_CORRECT_DAILY": {
      const d = firstWholeHour(400, (days) => p.perDay * days === 720);
      return d < 0 ? null : { exact: `days:${d}` };
    }
    case "CLK2_NEXT_CORRECT_WEEKDAY": {
      const d = firstWholeHour(400, (days) => p.perDay * days === 720);
      return d < 0 ? null : { exact: `wd:${(p.weekday + d) % 7}` };
    }
    /* QL-016 */
    case "CLK2_TWO_CLOCKS_APART": return num("min", q((p.gain + p.loss) * p.hours));
    case "CLK2_TWO_CLOCKS_HOUR_APART_WHEN": {
      const t = firstWholeHour(24 * 400, (hrs) => (p.gain + p.loss) * hrs === 60 * 24);
      return t < 0 ? null : wallKey(p.start + t * 3600, p.weekday);
    }
    case "CLK2_TWO_CLOCKS_SAME_AGAIN": {
      const rel = p.bothGain ? Math.abs(p.a - p.b) : p.a + p.b;
      const d = firstWholeHour(1000, (days) => rel * days === 720);
      return d < 0 ? null : { exact: `days:${d}` };
    }
    /* QL-017: a correct clock's hands meet every 720/11 min and are at right angles every 360/11 min */
    case "CLK2_MEET_GAP_FAST_OR_SLOW": {
      const c = p.meetEvery * 11 - 720;
      return { exact: c < 0 ? "fs:gain" : c > 0 ? "fs:lose" : "fs:ok" };
    }
    case "CLK2_MEET_GAP_RATE_PER_DAY":
    case "CLK2_RIGHT_ANGLE_GAP_RATE_PER_HOUR": {
      const hits = eventGrid(0, 720, p.right ? [90] : [0], true);
      const gap = q(hits[1]! - hits[0]!, 11);
      const period = p.right ? 60 : 1440;
      // in p.every correct minutes the clock shows `gap` minutes
      return num("gl", q(period * (gap.n - p.every * gap.d), p.every * gap.d));
    }
    /* QL-018: n strokes have n − 1 gaps */
    case "CLK2_STRIKE_GAP_TO_DURATION": return num("sec", q((p.strikes - 1) * p.gap));
    case "CLK2_STRIKE_TRANSFER":
    case "CLK2_STRIKE_TRANSFER_FRACTION": {
      const t = fracParam(p.seconds);
      return num("sec", q(t.n * (p.b - 1), t.d * (p.a - 1)));
    }
    /* QL-019 */
    case "CLK2_STRIKES_IN_DAY":
    case "CLK2_STRIKES_IN_RANGE":
    case "CLK2_STRIKES_WITH_HALF_HOURS": {
      let n = 0;
      if (p.hours) {
        for (let h = 1; h <= p.hours; h += 1) n += ((h - 1) % 12) + 1 + (p.halfHours ? 1 : 0);
      } else {
        for (let h = p.from; h <= p.to; h += 1) n += h;
        if (p.halfHours) n += p.to - p.from;
      }
      return { exact: `n:${n}` };
    }
    /* QL-020: reflect both hands across the 12–6 line and read the clock again */
    case "CLK2_MIRROR_TIME":
    case "CLK2_ACTUAL_FROM_MIRROR": {
      const t = (p.hour % 12) * 60 + p.minute;
      const minuteAngle = mod(-6 * (t % 60), 360);
      const hourAngle = q(mod(-t, 720), 2);
      const mirrorMinute = minuteAngle / 6;
      const mirrorHour = Math.floor(hourAngle.n / hourAngle.d / 30);
      assert.ok(qeq(hourAngle, q(30 * mirrorHour * 2 + mirrorMinute, 2)), "mirror hands disagree");
      return dial(mirrorHour, q(mirrorMinute));
    }
    case "CLK2_MIRROR_TIME_SECONDS": {
      const t = ((p.hour % 12) * 60 + p.minute) * 60 + p.second;
      return { exact: `dials:${mod(-t, 43200)}` };
    }
    /* QL-021/022 */
    case "CLK2_READ_DIAGRAM_FIVE":
    case "CLK2_READ_DIAGRAM": return dial(p.hour, q(p.minute));
    case "CLK2_READ_DIAGRAM_LATER": return dialOfMinutes(q((p.hour % 12) * 60 + p.minute + p.add));
    case "CLK2_DIAGRAM_ANGLE_FIVE":
    case "CLK2_DIAGRAM_ANGLE":
    case "CLK2_DIAGRAM_REFLEX_ANGLE": {
      const a = smallAngleAt(p.hour, q(p.minute));
      return num("deg", p.reflex ? q(360 * a.d - a.n, a.d) : a);
    }
    /* QL-023 */
    case "CLK2_EXCHANGE_TIME_AWAY": {
      const x = exchange(p.hour);
      return x ? num("min", q(x.back.n * x.leave.d - x.leave.n * x.back.d, x.back.d * x.leave.d)) : null;
    }
    case "CLK2_EXCHANGE_LEAVE_TIME":
    case "CLK2_EXCHANGE_RETURN_TIME": {
      const x = exchange(p.hour);
      if (!x) return null;
      return dialOfMinutes(p.which === "leave" ? x.leave : x.back);
    }
    default:
      void optionKeys;
      return null;
  }
}

/* ---------------- part 1: every form, many seeds ---------------- */
const formIds = new Set(CLK2_FORMS.map((f) => f.id));
const qlsCovered = new Set(CLK2_FORMS.map((f) => f.ql));
assert.equal(qlsCovered.size, 23, "every permanent QL needs at least one exam form");
for (const ql of CLK2_QL_IDS) assert.ok(qlsCovered.has(ql), `${ql} has no exam form`);

let solved = 0;
for (const form of CLK2_FORMS) {
  for (const banking of [false, true]) {
    for (let i = 0; i < SEEDS; i += 1) {
      const seed = `audit:${form.id}:${i}`;
      const where = `${form.id} ${banking ? "bank" : "ssc"} ${seed}`;
      let item;
      try {
        item = buildClk2Item(form, seed, banking);
      } catch (e) {
        fail(where, `did not build: ${(e as Error).message}`);
        continue;
      }
      const n = banking ? 5 : 4;
      if (item.options.length !== n) fail(where, `expected ${n} options, got ${item.options.length}`);
      if (new Set(item.optionKeys).size !== item.optionKeys.length) fail(where, "two options carry the same value");
      for (const lang of LANGS) {
        const texts = item.options.map((o) => o[lang]);
        if (new Set(texts).size !== texts.length) fail(where, `two ${lang} options read the same`);
      }
      if (item.optionKeys[item.correctIndex] !== item.answerKey) fail(where, "marked option is not the answer");
      const expect = solve(form.id, item.params as Record<string, any>, item.optionKeys);
      if (!expect) {
        fail(where, `independent solver found no unique answer for ${JSON.stringify(item.params)}`);
        continue;
      }
      const accepted = item.optionKeys.map((k, idx) => (matches(expect, k) ? idx : -1)).filter((idx) => idx >= 0);
      if (accepted.length !== 1 || accepted[0] !== item.correctIndex) {
        fail(where, `solver accepts options ${JSON.stringify(accepted)} but ${item.correctIndex} is marked; params ${JSON.stringify(item.params)} keys ${item.optionKeys.join(" | ")}`);
        continue;
      }
      solved += 1;
    }
  }
}
assert.ok(formIds.size >= 70, "exam-v2 should keep its full set of question forms");

/* ---------------- part 2: through the Question Studio adapter ---------------- */
function checkText(q: any, where: string) {
  const all = [q.stem, q.explanation, ...q.options].join("\n");
  if (/undefined|NaN|null|\[object|\$\{|\\frac|\$|CLK-|CLK2|QL-/.test(all)) fail(where, "junk, raw LaTeX or an internal id in learner text");
  if (/\b(a|p)\.m\.\./.test(all)) fail(where, "doubled full stop after a.m./p.m.");
  if (/(^|[^\d/])1 (minutes|seconds|hours|days)\b/.test(all)) fail(where, "plural unit after 1");
  if (q.options[q.correctIndex] !== q.answer || q.answer !== q.canonicalAnswer) fail(where, "correctIndex does not point at the answer");
  const last = String(q.explanation).trim().split("\n").at(-1)!;
  if (!last.endsWith(String(q.answer))) fail(where, "last explanation line does not state the answer");
  if (q.language !== "en") {
    const latin = all.replace(/πr|\b[HMnr]\b/g, "").match(/[A-Za-z]{2,}/g);
    if (latin) fail(where, `English words in ${q.language}: ${latin.slice(0, 4).join(",")}`);
    if (/[^\d]\.(\s|$)/.test(all.replace(/ਸੈ\.ਮੀ\./g, ""))) fail(where, "ASCII full stop in Hindi or Punjabi text");
    const script = q.language === "hi" ? /[ऀ-ॿ]/ : /[਀-੿]/;
    if (!script.test(q.stem)) fail(where, `stem is not written in ${q.language} script`);
  }
  if (q.reviewOnly !== true || q.readOnly !== true) fail(where, "release flags changed");
}

const adapter = reasoningV1QuestionStudioAdapter;
const studioSeen = new Set<string>();
let studioCount = 0;
for (const profile of [undefined, "IBPS PO"]) {
  for (const lang of LANGS) {
    for (const ql of CLK2_QL_IDS) {
      const result: any = await adapter.generate({ packageId: "CLK-001", canonicalProblemId: ql, language: lang, count: 4, seed: `studio:${ql}:${lang}`, examProfile: profile } as any);
      assert.equal(result.questions.length, 4);
      for (const question of result.questions) {
        const where = `${question.questionId} ${profile ?? "SSC"}`;
        studioCount += 1;
        studioSeen.add(question.examForm);
        if (question.qlId !== ql || question.packageId !== "CLK-001") fail(where, "wrong QL or package");
        if (question.options.length !== (profile ? 5 : 4)) fail(where, "wrong option count for the exam");
        if (new Set(question.options).size !== question.options.length) fail(where, "duplicate options");
        checkText(question, where);
        if (ql === "CLK-QL-021" || ql === "CLK-QL-022") {
          const svg = question.media?.prompt?.svg;
          if (typeof svg !== "string" || !svg.startsWith("<svg")) fail(where, "clock figure is missing");
          if (/\d{1,2}:\d{2}/.test(question.media?.prompt?.ariaLabel ?? "")) fail(where, "figure description gives the time away");
        }
      }
    }
  }
}
// difficulty filter and mixed batches
for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  const result: any = await adapter.generate({ packageId: "CLK-001", difficulty, language: "en", count: 20, seed: "mixed:" + difficulty } as any);
  const qls = new Set(result.questions.map((x: any) => x.qlId));
  if (qls.size < 15) fail(`mixed ${difficulty}`, `a mixed batch of 20 should spread over the chapter, got ${qls.size} QLs`);
  for (const x of result.questions) {
    if (x.qlId !== "CLK-QL-023" && x.difficulty !== difficulty) fail(`mixed ${difficulty}`, `${x.examForm} is ${x.difficulty}`);
  }
}
const legacyShape: any = await adapter.generate({ packageId: "CLK-001", canonicalProblemId: "CLK-QL-001", language: "pa", count: 1 } as any);
assert.equal(legacyShape.questions[0].qlId, "CLK-QL-001");
assert.equal(legacyShape.questions[0].packageId, "CLK-001");
assert.equal(legacyShape.generationContext.generator, "CLK-001-EXAM-V2");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`CLK-001 exam standard: ${solved} questions re-solved independently across ${formIds.size} forms; ${studioCount} studio questions checked (${studioSeen.size} forms seen).`);
