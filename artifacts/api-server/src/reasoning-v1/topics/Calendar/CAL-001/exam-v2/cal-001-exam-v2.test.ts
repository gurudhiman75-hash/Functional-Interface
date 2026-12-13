// Independent re-solve proof for the CAL-001 exam-v2 bank.
//
// Every generated question is solved again from its printed English stem and
// printed options only. The solver below does not import the generator's
// calendar helpers: weekdays come from the JavaScript Date object
// (proleptic Gregorian), leap years from whether 29 February exists, and day
// counts from millisecond differences. Each question must have exactly one
// option that this solver accepts, and it must be the option the generator
// marked as correct. Hindi and Punjabi renderings must carry the same numbers,
// the same weekdays and months, and the same correct option.
import { strict as assert } from "node:assert";

import {
  CAL_001_EXAM_CP_OF,
  CAL_001_EXAM_DIFFICULTIES,
  CAL_001_EXAM_QL_IDS,
  buildCal001ExamQuestion,
  cal001ExamQuestionId,
  generateCal001ExamBatch,
  isCal001ExamQuestionId,
  replayCal001ExamQuestion,
} from "./index.ts";

// ---------------------------------------------------------------- calendar facts (independent)
const DAY_MS = 86_400_000;
const EN_WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const EN_MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const HI_WD = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const PA_WD = ["ਐਤਵਾਰ", "ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ"];
const HI_MON = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const PA_MON = ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"];

type Day = { y: number; m: number; d: number };
const ms = (x: Day) => {
  const dt = new Date(0);
  dt.setUTCFullYear(x.y, x.m - 1, x.d);
  dt.setUTCHours(0, 0, 0, 0);
  return dt.getTime();
};
const exists = (x: Day) => {
  const dt = new Date(ms(x));
  return dt.getUTCFullYear() === x.y && dt.getUTCMonth() === x.m - 1 && dt.getUTCDate() === x.d;
};
const wdOf = (x: Day) => new Date(ms(x)).getUTCDay();
const leap = (y: number) => exists({ y, m: 2, d: 29 });
const between = (a: Day, b: Day) => Math.round((ms(b) - ms(a)) / DAY_MS);
const shift = (a: Day, k: number): Day => {
  const dt = new Date(ms(a) + k * DAY_MS);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
};
const monthLen = (y: number, m: number) => between({ y, m, d: 1 }, m === 12 ? { y: y + 1, m: 1, d: 1 } : { y, m: m + 1, d: 1 });
const yearLen = (y: number) => between({ y, m: 1, d: 1 }, { y: y + 1, m: 1, d: 1 });
const sameDay = (a: Day, b: Day) => a.y === b.y && a.m === b.m && a.d === b.d;
const sameYearCalendar = (a: number, b: number) => wdOf({ y: a, m: 1, d: 1 }) === wdOf({ y: b, m: 1, d: 1 }) && leap(a) === leap(b);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// ---------------------------------------------------------------- printed-text parsing
const WDP = `(${EN_WD.join("|")})`;
const MONP = `(${EN_MON.join("|")})`;
const DATEP = `(\\d{1,2}) ${MONP} (\\d{3,4})`;
const num = (s: string) => Number(s.replace(/,/g, ""));
const wdIx = (s: string) => {
  const i = EN_WD.indexOf(s.replace(/s$/, ""));
  assert.ok(i >= 0, `weekday ${s}`);
  return i;
};
const monIx = (s: string) => {
  const i = EN_MON.indexOf(s);
  assert.ok(i >= 0, `month ${s}`);
  return i + 1;
};
const dateAt = (m: RegExpMatchArray, i: number): Day => ({ d: num(m[i]!), m: monIx(m[i + 1]!), y: num(m[i + 2]!) });
const parseDate = (s: string): Day => {
  const m = s.match(new RegExp(`^${DATEP}$`));
  assert.ok(m, `date option ${s}`);
  return dateAt(m, 1);
};
const parseWdSet = (s: string): number[] => {
  if (/^No day/.test(s)) return [];
  return s.split(/, | and /).map(wdIx).sort((a, b) => a - b);
};
const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x, i) => x === b[i]);
const need = (stem: string, re: RegExp) => {
  const m = stem.match(re);
  assert.ok(m, `stem did not match ${re}: ${stem}`);
  return m;
};
/** A premise printed in the stem ("1 May 2014 was a Thursday") must be true. */
const premise = (stem: string) => {
  const m = stem.match(new RegExp(`^${DATEP} was a ${WDP}\\.`));
  if (!m) return;
  const x = dateAt(m, 1);
  assert.equal(wdOf(x), wdIx(m[4]!), `false premise: ${stem}`);
};
const ORD_WORD: Record<string, number> = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5 };
const REL: Record<string, number> = {
  "the day before yesterday": -2,
  yesterday: -1,
  today: 0,
  tomorrow: 1,
  "the day after tomorrow": 2,
  "three days after today": 3,
  "three days before today": -3,
};
const RELP = "(the day before yesterday|the day after tomorrow|yesterday|tomorrow|three days after today|three days before today)";

type Judge = (option: string) => boolean;
const byValue = <T,>(want: T, read: (o: string) => T): Judge => (o) => read(o) === want;

/** Returns, for the printed stem, a test that says whether a printed option is a correct answer. */
function judge(ql: string, stem: string): Judge {
  premise(stem);
  const asWd = (w: number) => byValue(((w % 7) + 7) % 7, wdIx);
  const asNum = (n: number) => byValue(n, num);
  const asDate = (x: Day) => (o: string) => sameDay(parseDate(o), x);
  let m: RegExpMatchArray | null;

  switch (ql) {
    case "CAL-QL-001": {
      if ((m = stem.match(new RegExp(`^Today is ${WDP}\\. What day of the week will it be after (\\d+) days\\?$`)))) return asWd(wdIx(m[1]!) + num(m[2]!));
      if ((m = stem.match(new RegExp(`^Today is ${WDP}\\. What day of the week was it (\\d+) days ago\\?$`)))) return asWd(wdIx(m[1]!) - num(m[2]!));
      if ((m = stem.match(new RegExp(`^(\\d+) days from today will be a ${WDP}\\. What day of the week is it today\\?$`)))) return asWd(wdIx(m[2]!) - num(m[1]!));
      m = need(stem, new RegExp(`^(\\d+) days ago it was a ${WDP}\\. What day of the week is it today\\?$`));
      return asWd(wdIx(m[2]!) + num(m[1]!));
    }
    case "CAL-QL-002": {
      const w = wdIx(need(stem, new RegExp(`^Today is ${WDP}\\.`))[1]!);
      if ((m = stem.match(new RegExp(`After how many days will it next be a ${WDP}\\?$`)))) {
        const target = wdIx(m[1]!);
        return asNum(range(1, 7).find((d) => (w + d) % 7 === target)!);
      }
      m = need(stem, new RegExp(`starts on the first ${WDP} that comes more than (\\d+) days from today\\.`));
      const target = wdIx(m[1]!);
      const k = num(m[2]!);
      return asNum(range(k + 1, k + 7).find((d) => (w + d) % 7 === target)!);
    }
    case "CAL-QL-003":
    case "CAL-QL-006":
    case "CAL-QL-013":
    case "CAL-QL-014":
    case "CAL-QL-015":
    case "CAL-QL-023":
    case "CAL-QL-028":
    case "CAL-QL-029": {
      m = need(stem, new RegExp(`^${DATEP} was a ${WDP}\\. What day of the week was ${DATEP}\\?$`));
      return asWd(wdOf(dateAt(m, 5)));
    }
    case "CAL-QL-004":
    case "CAL-QL-007": {
      m = need(stem, new RegExp(`${DATEP}.*? (?:to|and|on) ${DATEP}`));
      const a = dateAt(m, 1);
      const b = dateAt(m, 4);
      assert.ok(/not|Do not count/.test(stem));
      return asNum(between(a, b));
    }
    case "CAL-QL-005": {
      m = need(stem, new RegExp(`^Which date was (\\d+) days (after|before) ${DATEP}\\?$`));
      const k = num(m[1]!);
      return asDate(shift(dateAt(m, 3), m[2] === "after" ? k : -k));
    }
    case "CAL-QL-008": {
      m = need(stem, new RegExp(`${DATEP} (?:to|and) ${DATEP}`));
      const n = between(dateAt(m, 1), dateAt(m, 4));
      if (/strictly between/.test(stem)) return asNum(n - 1);
      assert.ok(/both (dates|days) included/.test(stem));
      return asNum(n + 1);
    }
    case "CAL-QL-009": {
      need(stem, /^Which of the following periods includes a 29 February\?$/);
      return (o) => {
        const r = o.match(new RegExp(`^${DATEP} to ${DATEP}$`));
        assert.ok(r, o);
        const a = dateAt(r, 1);
        const b = dateAt(r, 4);
        return range(a.y, b.y).some((y) => leap(y) && ms(a) <= ms({ y, m: 2, d: 29 }) && ms({ y, m: 2, d: 29 }) <= ms(b));
      };
    }
    case "CAL-QL-010":
    case "CAL-QL-040": {
      if ((m = stem.match(new RegExp(`^What day of the week (?:was|will) ${DATEP}(?: be)?\\?$`)))) return asWd(wdOf(dateAt(m, 1)));
      m = need(stem, /^The (first|last) day of a century cannot be which day of the week\?$/);
      // A century runs from year 1 of it to year 100 of it (e.g. 2001 to 2100); the Gregorian cycle repeats every 400 years.
      const seen = new Set(range(1, 4).map((c) => (m![1] === "last" ? wdOf({ y: 2000 + c * 100, m: 12, d: 31 }) : wdOf({ y: 1901 + c * 100, m: 1, d: 1 }))));
      return (o) => !seen.has(wdIx(o));
    }
    case "CAL-QL-011": {
      m = need(stem, new RegExp(`What day of the week was the (\\d+)(?:st|nd|rd|th) day of (\\d{4})\\?$`));
      return asWd(wdOf(shift({ y: num(m[2]!), m: 1, d: 1 }, num(m[1]!) - 1)));
    }
    case "CAL-QL-012": {
      if ((m = stem.match(new RegExp(`^Counting 1 January as the 1st day, which day of the year was ${DATEP}\\?$`)))) {
        const x = dateAt(m, 1);
        return asNum(between({ y: x.y, m: 1, d: 1 }, x) + 1);
      }
      m = need(stem, /^(\d{4}) was a leap year\. Which date was the (\d+)(?:st|nd|rd|th) day of (\d{4})\?$/);
      assert.ok(leap(num(m[1]!)), `false premise: ${stem}`);
      return asDate(shift({ y: num(m[3]!), m: 1, d: 1 }, num(m[2]!) - 1));
    }
    case "CAL-QL-016": {
      m = need(stem, new RegExp(`^${DATEP} was a ${WDP}\\. In which year did (\\d{1,2}) ${MONP} next fall on a ${WDP}\\?$`));
      const y0 = num(m[3]!);
      const d = num(m[5]!);
      const mo = monIx(m[6]!);
      const target = wdIx(m[7]!);
      let y = y0 + 1;
      while (!(exists({ y, m: mo, d }) && wdOf({ y, m: mo, d }) === target)) y++;
      return asNum(y);
    }
    case "CAL-QL-017": {
      const y = num(need(stem, /^Which statement about the year (\d{4}) is correct\?$/)[1]!);
      const century = y % 100 === 0;
      return (o) => {
        const saysLeap = /^It is a leap year/.test(o);
        if (saysLeap !== leap(y)) return false;
        if (/because it is a century year divisible by 400\./.test(o)) return century && y % 400 === 0;
        if (/because it is divisible by 4\./.test(o)) return y % 4 === 0;
        if (/because it is not divisible by 4\./.test(o)) return y % 4 !== 0;
        if (/because it is a century year not divisible by 400\./.test(o)) return century && y % 400 !== 0;
        if (/every century year is a leap year|no century year is a leap year/.test(o)) return false; // both rules are false
        assert.fail(`unknown statement ${o}`);
      };
    }
    case "CAL-QL-018": {
      if (/is NOT a leap year\?$/.test(stem)) return (o) => !leap(num(o));
      need(stem, /^Which of the following is a leap year\?$/);
      return (o) => leap(num(o));
    }
    case "CAL-QL-019": {
      m = need(stem, /^How many (leap|ordinary \(non-leap\)) years are there from (\d{4}) to (\d{4}), both years included\?$/);
      const ys = range(num(m[2]!), num(m[3]!));
      return asNum(ys.filter((y) => leap(y) === (m![1] === "leap")).length);
    }
    case "CAL-QL-020": {
      m = need(stem, new RegExp(`^How many times does 29 February occur from ${DATEP} to ${DATEP}, both dates included\\?$`));
      const a = dateAt(m, 1);
      const b = dateAt(m, 4);
      return asNum(range(a.y, b.y).filter((y) => leap(y) && ms(a) <= ms({ y, m: 2, d: 29 }) && ms({ y, m: 2, d: 29 }) <= ms(b)).length);
    }
    case "CAL-QL-021": {
      m = need(stem, /^How many odd days are there in the (\d+) complete years from (\d{4}) to (\d{4})\?$/);
      const ys = range(num(m[2]!), num(m[3]!));
      assert.equal(ys.length, num(m[1]!), stem);
      return asNum(ys.reduce((s, y) => s + yearLen(y), 0) % 7);
    }
    case "CAL-QL-022": {
      // N years counted from the start of the era, as in the standard odd-day method.
      const n = num(need(stem, /^How many odd days are there in (\d+) years\?$/)[1]!);
      return asNum(between({ y: 1, m: 1, d: 1 }, { y: n + 1, m: 1, d: 1 }) % 7);
    }
    case "CAL-QL-024": {
      if ((m = stem.match(/^Which was the last year before (\d{4}) whose calendar was exactly the same as that of (\d{4})\?$/))) {
        const y = num(m[1]!);
        let z = y - 1;
        while (!sameYearCalendar(y, z)) z--;
        return asNum(z);
      }
      m = need(stem, /^In which year after (\d{4}) will the calendar be exactly the same as the calendar of (\d{4})\?$/);
      const y = num(m[1]!);
      let z = y + 1;
      while (!sameYearCalendar(y, z)) z++;
      return asNum(z);
    }
    case "CAL-QL-025": {
      m = need(stem, /^Is the calendar of (\d{4}) exactly the same as the calendar of (\d{4})\? Choose the correct answer\.$/);
      const a = num(m[1]!);
      const b = num(m[2]!);
      const ss = wdOf({ y: a, m: 1, d: 1 }) === wdOf({ y: b, m: 1, d: 1 });
      const sl = leap(a) === leap(b);
      return (o) => {
        if (o.startsWith("Yes, because both years start on the same day of the week and both have the same number of days")) return ss && sl;
        if (o.startsWith("Yes, because it is enough")) return false;
        if (o.startsWith("No, because the two years start on different days")) return !ss;
        if (o.startsWith("No, because although both start on the same day, only one")) return ss && !sl;
        if (o.startsWith("No, because they start on different days and only one")) return !ss && !sl;
        if (o.startsWith("No, because a calendar repeats only after 28 years")) return false;
        assert.fail(`unknown verdict ${o}`);
      };
    }
    case "CAL-QL-026": {
      m = need(stem, new RegExp(`^In which year after (\\d{4}) will ${MONP} next have exactly the same calendar as ${MONP} (\\d{4})\\?$`));
      const y = num(m[4]!);
      const mo = monIx(m[3]!);
      let z = y + 1;
      while (!(wdOf({ y: z, m: mo, d: 1 }) === wdOf({ y, m: mo, d: 1 }) && monthLen(z, mo) === monthLen(y, mo))) z++;
      return asNum(z);
    }
    case "CAL-QL-027": {
      m = need(stem, /^Other than (\d{4}) itself, how many years from (\d{4}) to (\d{4}) \(both included\) have exactly the same calendar as (\d{4})\?$/);
      const y = num(m[1]!);
      return asNum(range(num(m[2]!), num(m[3]!)).filter((z) => z !== y && sameYearCalendar(y, z)).length);
    }
    case "CAL-QL-030": {
      m = need(stem, new RegExp(`^The (first|last) day of ${MONP} (\\d{4}) was a ${WDP}\\. What day of the week was ${DATEP}\\?$`));
      const y = num(m[3]!);
      const mo = monIx(m[2]!);
      const known = { y, m: mo, d: m[1] === "first" ? 1 : monthLen(y, mo) };
      assert.equal(wdOf(known), wdIx(m[4]!), `false premise: ${stem}`);
      return asWd(wdOf(dateAt(m, 5)));
    }
    case "CAL-QL-031": {
      m = need(stem, new RegExp(`How many ${WDP}s were there in ${MONP} (\\d{4})\\?$`));
      const y = num(m[3]!);
      const mo = monIx(m[2]!);
      return asNum(range(1, monthLen(y, mo)).filter((d) => wdOf({ y, m: mo, d }) === wdIx(m![1]!)).length);
    }
    case "CAL-QL-032": {
      m = need(stem, new RegExp(`Which day or days of the week occurred five times in ${MONP} (\\d{4})\\?$`));
      const y = num(m[2]!);
      const mo = monIx(m[1]!);
      const want = range(0, 6).filter((w) => range(1, monthLen(y, mo)).filter((d) => wdOf({ y, m: mo, d }) === w).length === 5);
      return (o) => sameSet(parseWdSet(o), want);
    }
    case "CAL-QL-033": {
      m = need(stem, new RegExp(`How many ${WDP}s were there in (\\d{4})\\?$`));
      const y = num(m[2]!);
      return asNum(range(0, yearLen(y) - 1).filter((k) => wdOf(shift({ y, m: 1, d: 1 }, k)) === wdIx(m![1]!)).length);
    }
    case "CAL-QL-034": {
      m = need(stem, /Which day or days of the week occurred (\d+) times in (\d{4})\?$/);
      const y = num(m[2]!);
      const times = num(m[1]!);
      const want = range(0, 6).filter((w) => range(0, yearLen(y) - 1).filter((k) => wdOf(shift({ y, m: 1, d: 1 }, k)) === w).length === times);
      return (o) => sameSet(parseWdSet(o), want);
    }
    case "CAL-QL-035": {
      m = need(stem, new RegExp(`How many ${WDP}s are there from ${DATEP} to ${DATEP}, both dates included\\?$`));
      const a = dateAt(m, 2);
      const b = dateAt(m, 5);
      return asNum(range(0, between(a, b)).filter((k) => wdOf(shift(a, k)) === wdIx(m![1]!)).length);
    }
    case "CAL-QL-036": {
      m = need(stem, new RegExp(`On which dates of ${MONP} (\\d{4}) did ${WDP}s? fall\\?$`));
      const y = num(m[2]!);
      const mo = monIx(m[1]!);
      const want = range(1, monthLen(y, mo)).filter((d) => wdOf({ y, m: mo, d }) === wdIx(m![3]!)).join(", ");
      return (o) => o === want;
    }
    case "CAL-QL-037": {
      if ((m = stem.match(new RegExp(`^If ${RELP} (?:was|will be) ${WDP}, what day of the week (?:was|will be) ${RELP}\\?$`)))) {
        return asWd(wdIx(m[2]!) - REL[m[1]!]! + REL[m[3]!]!);
      }
      m = need(stem, new RegExp(`^(\\d+) days (before|after) (the day before yesterday|the day after tomorrow|yesterday|tomorrow) (?:was|will be) ${WDP}\\. What day of the week (?:was|will be) ${RELP}\\?$`));
      const knownOffset = REL[m[3]!]! + (m[2] === "after" ? 1 : -1) * num(m[1]!);
      return asWd(wdIx(m[4]!) - knownOffset + REL[m[5]!]!);
    }
    case "CAL-QL-038": {
      const y = num(need(stem, /recall the date of .* in (\d{4})\./)[1]!);
      const clues = [...stem.matchAll(new RegExp(`it was after (\\d{1,2}) ${MONP} but before (\\d{1,2}) ${MONP}`, "g"))];
      assert.ok(clues.length >= 2, stem);
      const ok = (x: Day) => clues.every((c) => ms({ y, m: monIx(c[2]!), d: num(c[1]!) }) < ms(x) && ms(x) < ms({ y, m: monIx(c[4]!), d: num(c[3]!) }));
      const fits = range(0, yearLen(y) - 1).map((k) => shift({ y, m: 1, d: 1 }, k)).filter(ok);
      assert.equal(fits.length, 1, `clues do not pin one date: ${stem}`);
      return asDate(fits[0]!);
    }
    case "CAL-QL-039": {
      if ((m = stem.match(new RegExp(`^In (\\d{4}), which month began on the same day of the week as ${MONP}\\?$`)))) {
        const y = num(m[1]!);
        const base = monIx(m[2]!);
        return (o) => monIx(o) !== base && wdOf({ y, m: monIx(o), d: 1 }) === wdOf({ y, m: base, d: 1 });
      }
      m = need(stem, new RegExp(`^In (\\d{4}), which month had exactly the same calendar as ${MONP} (\\d{4})\\?$`));
      const y = num(m[1]!);
      const base = monIx(m[2]!);
      return (o) => monIx(o) !== base && wdOf({ y, m: monIx(o), d: 1 }) === wdOf({ y, m: base, d: 1 }) && monthLen(y, monIx(o)) === monthLen(y, base);
    }
    case "CAL-QL-041": {
      m = need(stem, new RegExp(`On which date was the (first|second|third|fourth|fifth|last) ${WDP} of ${MONP} (\\d{4})\\?$`));
      const y = num(m[4]!);
      const mo = monIx(m[3]!);
      const hits = range(1, monthLen(y, mo)).filter((d) => wdOf({ y, m: mo, d }) === wdIx(m![2]!));
      const d = m[1] === "last" ? hits[hits.length - 1]! : hits[ORD_WORD[m[1]!]! - 1]!;
      return asDate({ y, m: mo, d });
    }
    default:
      assert.fail(`no independent solver for ${ql}`);
  }
}

// ---------------------------------------------------------------- language checks
const numbersIn = (s: string) => (s.match(/\d[\d,]*/g) ?? []).map((x) => x.replace(/,/g, "")).sort();
const namesIn = (s: string, names: readonly string[]) => names.map((n) => s.split(n).length - 1);
const LATIN = /[A-Za-z]/;

function checkTranslation(lang: "hi" | "pa", en: { stem: string; options: string[]; correctIndex: number }, other: { stem: string; options: string[]; correctIndex: number; explanation: string }, label: string) {
  const WD = lang === "hi" ? HI_WD : PA_WD;
  const MON = lang === "hi" ? HI_MON : PA_MON;
  assert.equal(other.correctIndex, en.correctIndex, `${label}: correct option moved`);
  assert.equal(other.options.length, en.options.length, label);
  assert.ok(!LATIN.test(other.stem), `${label}: English letters in stem: ${other.stem}`);
  assert.ok(!LATIN.test(other.explanation.replace(/\([A-E]\)/g, "")), `${label}: English letters in explanation: ${other.explanation}`);
  // Small ordinals ("the 1st day", "the third Monday") may be written as words, so numbers up to 10 only have to be a subset.
  const big = (s: string) => numbersIn(s).filter((x) => Number(x) > 10);
  const small = (s: string) => numbersIn(s).filter((x) => Number(x) <= 10);
  assert.deepEqual(big(other.stem), big(en.stem), `${label}: numbers differ\n${en.stem}\n${other.stem}`);
  const enSmall = small(en.stem);
  for (const x of small(other.stem)) {
    const i = enSmall.indexOf(x);
    assert.ok(i >= 0, `${label}: extra number ${x}\n${en.stem}\n${other.stem}`);
    enSmall.splice(i, 1);
  }
  en.options.forEach((o, i) => {
    const p = other.options[i]!;
    assert.ok(!LATIN.test(p), `${label}: English letters in option ${p}`);
    assert.deepEqual(numbersIn(p), numbersIn(o), `${label}: option numbers differ ${o} / ${p}`);
    const enWd = EN_WD.map((n) => o.split(n).length - 1);
    assert.deepEqual(namesIn(p, WD), enWd, `${label}: option weekdays differ ${o} / ${p}`);
    const enMon = EN_MON.map((n) => o.split(n).length - 1);
    assert.deepEqual(namesIn(p, MON), enMon, `${label}: option months differ ${o} / ${p}`);
  });
  // Weekday names in the stem: same multiset (English plurals count once each).
  const enStemWd = EN_WD.map((n) => en.stem.split(n).length - 1);
  assert.deepEqual(namesIn(other.stem, WD), enStemWd, `${label}: stem weekdays differ\n${en.stem}\n${other.stem}`);
}

// ---------------------------------------------------------------- the sweep
const SEEDS = Number(process.env.CAL_EXAM_V2_SEEDS ?? 150);
let checked = 0;
const englishStems = new Map<string, Set<string>>();
for (const ql of CAL_001_EXAM_QL_IDS) {
  assert.ok(/^CAL-CP-0(0[1-9]|10)$/.test(CAL_001_EXAM_CP_OF[ql]), `${ql} has no CP`);
  const stems = new Set<string>();
  for (const diff of CAL_001_EXAM_DIFFICULTIES) {
    for (const optionCount of [4, 5] as const) {
      for (let s = 0; s < SEEDS; s++) {
        const seed = 1000 + s * 7919 + optionCount;
        const en = buildCal001ExamQuestion(ql, diff, optionCount, seed, "en");
        const label = `${ql} ${diff} ${optionCount} seed ${seed}`;
        assert.equal(en.options.length, optionCount, label);
        assert.equal(new Set(en.options).size, optionCount, `${label}: repeated option ${en.options}`);
        assert.ok(!/undefined|NaN|\[object/.test(en.stem + en.explanation + en.options.join("|")), `${label}: broken text`);
        assert.ok(!/\.\.|  /.test(en.stem + en.explanation), `${label}: double stop or space`);
        const accept = judge(ql, en.stem);
        const correct = en.options.map((o, i) => (accept(o) ? i : -1)).filter((i) => i >= 0);
        assert.deepEqual(correct, [en.correctIndex], `${label}: solver accepts options ${correct}, generator marked ${en.correctIndex}\n${en.stem}\n${en.options.join(" | ")}`);
        assert.ok(en.explanation.endsWith(`So, the answer is (${"ABCDE"[en.correctIndex]}) ${en.options[en.correctIndex]!.replace(/\.$/, "")}.`), `${label}: explanation does not end on the answer`);
        stems.add(`${en.stem}|${[...en.options].sort().join("|")}`);
        for (const lang of ["hi", "pa"] as const) {
          const other = buildCal001ExamQuestion(ql, diff, optionCount, seed, lang);
          checkTranslation(lang, en, other, `${label} ${lang}`);
        }
        // Replay from the stored id gives back the same printed question.
        const id = cal001ExamQuestionId(en);
        assert.ok(isCal001ExamQuestionId(id), id);
        for (const lang of ["en", "hi", "pa"] as const) {
          const again = replayCal001ExamQuestion(id, lang);
          const fresh = buildCal001ExamQuestion(ql, diff, optionCount, seed, lang);
          assert.deepEqual(again, { stem: fresh.stem, explanation: fresh.explanation, options: fresh.options, correctIndex: fresh.correctIndex }, `${label}: replay`);
        }
        checked++;
      }
    }
  }
  englishStems.set(ql, stems);
}

// Variety: each type must give many different questions (stem plus option set).
for (const [ql, stems] of englishStems) assert.ok(stems.size >= Math.min(30, SEEDS), `${ql}: only ${stems.size} different questions`);

// ---------------------------------------------------------------- batch API
const ssc = generateCal001ExamBatch({ packageId: "CAL-001", language: "en", count: 20, seed: 7, exam: "SSC CGL" } as never);
assert.equal(ssc.questions.length, 20);
for (const q of ssc.questions as Array<{ options: string[] }>) assert.equal(q.options.length, 4);
const bank = generateCal001ExamBatch({ packageId: "CAL-001", language: "hi", count: 12, seed: 9, exam: "IBPS PO" } as never);
assert.equal(bank.questions.length, 12);
for (const q of bank.questions as Array<{ options: string[] }>) assert.equal(q.options.length, 5);
const one = generateCal001ExamBatch({ packageId: "CAL-001", canonicalProblemId: "CAL-QL-032", language: "pa", count: 5, seed: 3, difficulty: "Hard" } as never);
assert.equal(one.questions.length, 5);
for (const q of one.questions as Array<{ canonicalProblemId: string; difficulty: string }>) {
  assert.equal(q.canonicalProblemId, "CAL-QL-032");
  assert.equal(q.difficulty, "Hard");
}
const byCp = generateCal001ExamBatch({ packageId: "CAL-001", canonicalProblemId: "CAL-CP-010", language: "en", count: 18, seed: 5 } as never);
assert.equal(byCp.questions.length, 18);
for (const q of byCp.questions as Array<{ cpId: string }>) assert.equal(q.cpId, "CAL-CP-010");
const all = generateCal001ExamBatch({ packageId: "CAL-001", language: "en", count: 50, seed: 11 } as never);
assert.equal(new Set((all.questions as Array<{ stem: string }>).map((q) => q.stem)).size, all.questions.length, "batch repeats a question");

console.log(JSON.stringify({ suite: "cal-001-exam-v2", questionTypes: CAL_001_EXAM_QL_IDS.length, questionsResolved: checked, languages: ["en", "hi", "pa"], optionCounts: [4, 5], result: "PASS" }));
