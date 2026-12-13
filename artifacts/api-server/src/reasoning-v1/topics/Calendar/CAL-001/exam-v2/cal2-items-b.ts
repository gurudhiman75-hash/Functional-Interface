// CAL-001 exam-v2 question types CAL-QL-017 to CAL-QL-036:
// leap-year rules, odd days, centuries, repeating calendars, month and year
// boundaries, and counting weekdays.
import {
  addDays,
  date,
  diffDays,
  fmtDate,
  isLeap,
  joinList,
  mod7,
  mon,
  monthLength,
  nth,
  ordinal,
  t,
  wd,
  wdPlural,
  weekday,
  yearLength,
  type D,
  type L,
  type R,
} from "./cal2-core.ts";
import { days, knownOn, leapRule, moveLine, weeksLine, yearOddRule } from "./cal2-lines.ts";
import { wrongNumbers, wrongWeekdays, type Builder } from "./cal2-plan.ts";

const leapCount = (a: number, b: number) => {
  let c = 0;
  for (let y = a; y <= b; y++) if (isLeap(y)) c++;
  return c;
};
const leapList = (a: number, b: number) => {
  const out: number[] = [];
  for (let y = a; y <= b; y++) if (isLeap(y)) out.push(y);
  return out;
};
const div4List = (a: number, b: number) => {
  const out: number[] = [];
  for (let y = a; y <= b; y++) if (y % 4 === 0) out.push(y);
  return out;
};
const isCentury = (y: number) => y % 100 === 0;
const sameCalendar = (a: number, b: number) => isLeap(a) === isLeap(b) && weekday(date(a, 1, 1)) === weekday(date(b, 1, 1));
const nextSameCalendar = (y: number, dir: 1 | -1) => {
  for (let k = y + dir; Math.abs(k - y) < 60; k += dir) if (sameCalendar(y, k)) return k;
  throw new Error("CAL-001 exam-v2: no repeating calendar within 60 years");
};
const listShort = (l: L, ys: readonly number[]) => (ys.length > 10 ? `${ys.slice(0, 3).join(", ")}, …, ${ys[ys.length - 1]}` : joinList(ys.map(String), l));

// ---------------------------------------------------------------- QL-017
const STATEMENTS = {
  LEAP_DIV4: { en: "It is a leap year because it is divisible by 4.", hi: "यह लीप वर्ष है क्योंकि यह 4 से विभाज्य है।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਹੈ ਕਿਉਂਕਿ ਇਹ 4 ਨਾਲ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।" },
  LEAP_DIV400: { en: "It is a leap year because it is a century year divisible by 400.", hi: "यह लीप वर्ष है क्योंकि यह 400 से विभाज्य शताब्दी वर्ष है।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਹੈ ਕਿਉਂਕਿ ਇਹ 400 ਨਾਲ ਵੰਡਿਆ ਜਾਣ ਵਾਲਾ ਸਦੀ ਸਾਲ ਹੈ।" },
  ORD_NOT4: { en: "It is not a leap year because it is not divisible by 4.", hi: "यह लीप वर्ष नहीं है क्योंकि यह 4 से विभाज्य नहीं है।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ ਕਿਉਂਕਿ ਇਹ 4 ਨਾਲ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ।" },
  ORD_CENT: { en: "It is not a leap year because it is a century year not divisible by 400.", hi: "यह लीप वर्ष नहीं है क्योंकि यह ऐसा शताब्दी वर्ष है जो 400 से विभाज्य नहीं है।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ ਕਿਉਂਕਿ ਇਹ ਅਜਿਹਾ ਸਦੀ ਸਾਲ ਹੈ ਜੋ 400 ਨਾਲ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ।" },
  LEAP_EVERY_CENT: { en: "It is a leap year because every century year is a leap year.", hi: "यह लीप वर्ष है क्योंकि हर शताब्दी वर्ष लीप वर्ष होता है।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਹੈ ਕਿਉਂਕਿ ਹਰ ਸਦੀ ਸਾਲ ਲੀਪ ਸਾਲ ਹੁੰਦਾ ਹੈ।" },
  ORD_EVERY_CENT: { en: "It is not a leap year because no century year is a leap year.", hi: "यह लीप वर्ष नहीं है क्योंकि कोई भी शताब्दी वर्ष लीप वर्ष नहीं होता।", pa: "ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ ਕਿਉਂਕਿ ਕੋਈ ਵੀ ਸਦੀ ਸਾਲ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੁੰਦਾ।" },
} as const;
type StatementKey = keyof typeof STATEMENTS;
export const ql017: Builder = (R, diff) => {
  let y: number;
  if (diff === "Easy") y = R.int(1950, 2099);
  else if (diff === "Medium") y = R.pick([1700, 1800, 1900, 2100, 2200, 2300]);
  else y = R.pick([1600, 2000, 2400, 1800, 1900, 2100]);
  if (diff === "Easy" && isCentury(y)) y += 4;
  const cent = isCentury(y);
  const ans: StatementKey = cent ? (isLeap(y) ? "LEAP_DIV400" : "ORD_CENT") : isLeap(y) ? "LEAP_DIV4" : "ORD_NOT4";
  const wrong: StatementKey[] =
    ans === "LEAP_DIV400"
      ? ["ORD_EVERY_CENT", "ORD_CENT", "LEAP_EVERY_CENT", "ORD_NOT4"]
      : ans === "ORD_CENT"
        ? ["LEAP_DIV4", "LEAP_EVERY_CENT", "LEAP_DIV400", "ORD_NOT4"]
        : ans === "LEAP_DIV4"
          ? ["ORD_NOT4", "LEAP_DIV400", "ORD_CENT", "ORD_EVERY_CENT"]
          : ["LEAP_DIV4", "ORD_CENT", "LEAP_DIV400", "LEAP_EVERY_CENT"];
  return {
    kind: "TEXT",
    answer: ans,
    wrong,
    show: (l, v) => STATEMENTS[v as StatementKey][l],
    stem: (l) => t(l, `Which statement about the year ${y} is correct?`, `वर्ष ${y} के बारे में कौन-सा कथन सही है?`, `ਸਾਲ ${y} ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`),
    explain: (l) => [
      leapRule(l),
      cent
        ? isLeap(y)
          ? t(l, `${y} is a century year and ${y} ÷ 400 = ${y / 400} exactly, so it is a leap year.`, `${y} शताब्दी वर्ष है और ${y} ÷ 400 = ${y / 400} पूरा बँटता है, इसलिए यह लीप वर्ष है।`, `${y} ਸਦੀ ਸਾਲ ਹੈ ਅਤੇ ${y} ÷ 400 = ${y / 400} ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਲੀਪ ਸਾਲ ਹੈ।`)
          : t(l, `${y} is a century year, and 400 does not divide ${y}, so it is not a leap year even though 4 divides it.`, `${y} शताब्दी वर्ष है और 400 से पूरा नहीं बँटता, इसलिए 4 से बँटने पर भी यह लीप वर्ष नहीं है।`, `${y} ਸਦੀ ਸਾਲ ਹੈ ਅਤੇ 400 ਨਾਲ ਪੂਰਾ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ 4 ਨਾਲ ਵੰਡੇ ਜਾਣ ਤੇ ਵੀ ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ।`)
        : isLeap(y)
          ? t(l, `${y} is not a century year and ${y} ÷ 4 = ${y / 4} exactly, so it is a leap year.`, `${y} शताब्दी वर्ष नहीं है और ${y} ÷ 4 = ${y / 4} पूरा बँटता है, इसलिए यह लीप वर्ष है।`, `${y} ਸਦੀ ਸਾਲ ਨਹੀਂ ਹੈ ਅਤੇ ${y} ÷ 4 = ${y / 4} ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਲੀਪ ਸਾਲ ਹੈ।`)
          : t(l, `${y} ÷ 4 leaves remainder ${y % 4}, so it is not a leap year.`, `${y} ÷ 4 का शेषफल ${y % 4} है, इसलिए यह लीप वर्ष नहीं है।`, `${y} ÷ 4 ਦਾ ਬਾਕੀ ${y % 4} ਹੈ, ਇਸ ਲਈ ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ।`),
    ],
    facts: { type: "classify-year", y, ans },
    keepOrder: false,
  };
};

// ---------------------------------------------------------------- QL-018
export const ql018: Builder = (R, diff) => {
  const negative = diff === "Hard";
  let answer: number;
  const wrong: number[] = [];
  if (diff === "Easy") {
    answer = 4 * R.int(490, 520);
    while (wrong.length < 5) {
      const v = answer + R.pick([-3, -2, -1, 1, 2, 3, 5, 6, 7, -5, -6, -7, 9, 10, -9, -10]);
      if (!isLeap(v) && !wrong.includes(v)) wrong.push(v);
    }
  } else if (diff === "Medium") {
    answer = R.pick([1600, 2000, 2400]);
    for (const v of [1700, 1800, 1900, 2100, 2200, 2300, 2500, 1500].filter((x) => Math.abs(x - answer) <= 500)) if (wrong.length < 5) wrong.push(v);
    while (wrong.length < 5) wrong.push(answer + 2 * wrong.length + 1);
  } else {
    answer = R.pick([1700, 1800, 1900, 2100, 2200]);
    const pool = [answer - 4, answer + 4, answer - 96, answer + 96, answer - 100 + (isLeap(answer - 100) ? 0 : 4), 2000, 1600, answer + 8].filter((v) => isLeap(v) && v !== answer);
    for (const v of R.shuffle(pool)) if (!wrong.includes(v) && wrong.length < 5) wrong.push(v);
  }
  return {
    kind: "YEAR",
    answer,
    wrong,
    stem: (l) =>
      negative
        ? t(l, "Which of the following is NOT a leap year?", "निम्नलिखित में से कौन-सा लीप वर्ष नहीं है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ?")
        : t(l, "Which of the following is a leap year?", "निम्नलिखित में से कौन-सा लीप वर्ष है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਲੀਪ ਸਾਲ ਹੈ?"),
    explain: (l) => [
      leapRule(l),
      negative
        ? t(l, `${answer} is a century year and 400 does not divide it, so it is not a leap year. Each of the other years is a leap year.`, `${answer} शताब्दी वर्ष है और 400 से नहीं बँटता, इसलिए यह लीप वर्ष नहीं है। बाकी सभी वर्ष लीप वर्ष हैं।`, `${answer} ਸਦੀ ਸਾਲ ਹੈ ਅਤੇ 400 ਨਾਲ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ। ਬਾਕੀ ਸਾਰੇ ਸਾਲ ਲੀਪ ਸਾਲ ਹਨ।`)
        : isCentury(answer)
          ? t(l, `Of these century years, only ${answer} is divisible by 400, so only ${answer} is a leap year.`, `इन शताब्दी वर्षों में केवल ${answer} ही 400 से विभाज्य है, इसलिए केवल ${answer} लीप वर्ष है।`, `ਇਨ੍ਹਾਂ ਸਦੀ ਸਾਲਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ${answer} ਹੀ 400 ਨਾਲ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ${answer} ਲੀਪ ਸਾਲ ਹੈ।`)
          : t(l, `Only ${answer} is divisible by 4 (${answer} ÷ 4 = ${answer / 4}); each other year leaves a remainder.`, `केवल ${answer} ही 4 से विभाज्य है (${answer} ÷ 4 = ${answer / 4}); बाकी हर वर्ष में शेषफल बचता है।`, `ਸਿਰਫ਼ ${answer} ਹੀ 4 ਨਾਲ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ (${answer} ÷ 4 = ${answer / 4}); ਬਾਕੀ ਹਰ ਸਾਲ ਵਿੱਚ ਬਾਕੀ ਬਚਦਾ ਹੈ।`),
    ],
    facts: { type: "select-year", negative, answer },
  };
};

// ---------------------------------------------------------------- QL-019
export const ql019: Builder = (R, diff) => {
  let a: number;
  let b: number;
  let askOrdinary = false;
  if (diff === "Easy") {
    a = R.int(2001, 2030);
    b = a + R.int(12, 30);
  } else if (diff === "Medium") {
    const c = R.pick([1800, 1900, 2100]);
    a = c - R.int(10, 30);
    b = c + R.int(10, 30);
  } else {
    a = R.int(1880, 1899);
    b = R.int(2001, 2030);
    askOrdinary = R.chance(0.5);
  }
  const L = leapCount(a, b);
  const total = b - a + 1;
  const ans = askOrdinary ? total - L : L;
  const div4 = div4List(a, b);
  const centuries = div4.filter((y) => isCentury(y) && !isLeap(y));
  const naive = askOrdinary ? total - div4.length : div4.length;
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [naive, ans + 1, ans - 1, askOrdinary ? L : total - L], 0),
    stem: (l) =>
      askOrdinary
        ? t(l, `How many ordinary (non-leap) years are there from ${a} to ${b}, both years included?`, `${a} से ${b} तक (दोनों वर्ष शामिल) कितने साधारण वर्ष (लीप वर्ष नहीं) हैं?`, `${a} ਤੋਂ ${b} ਤੱਕ (ਦੋਵੇਂ ਸਾਲ ਸ਼ਾਮਲ) ਕਿੰਨੇ ਸਾਧਾਰਨ ਸਾਲ (ਲੀਪ ਸਾਲ ਨਹੀਂ) ਹਨ?`)
        : t(l, `How many leap years are there from ${a} to ${b}, both years included?`, `${a} से ${b} तक (दोनों वर्ष शामिल) कितने लीप वर्ष हैं?`, `${a} ਤੋਂ ${b} ਤੱਕ (ਦੋਵੇਂ ਸਾਲ ਸ਼ਾਮਲ) ਕਿੰਨੇ ਲੀਪ ਸਾਲ ਹਨ?`),
    explain: (l) => [
      leapRule(l),
      t(l, `Multiples of 4 from ${a} to ${b}: ${div4[0]}, ${div4[1]}, …, ${div4[div4.length - 1]}, that is (${div4[div4.length - 1]} − ${div4[0]}) ÷ 4 + 1 = ${div4.length} years.`, `${a} से ${b} तक 4 के गुणज: ${div4[0]}, ${div4[1]}, …, ${div4[div4.length - 1]}, यानी (${div4[div4.length - 1]} − ${div4[0]}) ÷ 4 + 1 = ${div4.length} वर्ष।`, `${a} ਤੋਂ ${b} ਤੱਕ 4 ਦੇ ਗੁਣਜ: ${div4[0]}, ${div4[1]}, …, ${div4[div4.length - 1]}, ਯਾਨੀ (${div4[div4.length - 1]} − ${div4[0]}) ÷ 4 + 1 = ${div4.length} ਸਾਲ।`),
      centuries.length
        ? t(l, `${joinList(centuries.map(String), l)} is a century year not divisible by 400, so remove it: ${div4.length} − ${centuries.length} = ${L} leap years.`, `${joinList(centuries.map(String), l)} ऐसा शताब्दी वर्ष है जो 400 से नहीं बँटता, इसलिए उसे हटाएँ: ${div4.length} − ${centuries.length} = ${L} लीप वर्ष।`, `${joinList(centuries.map(String), l)} ਅਜਿਹਾ ਸਦੀ ਸਾਲ ਹੈ ਜੋ 400 ਨਾਲ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਉਸ ਨੂੰ ਹਟਾਓ: ${div4.length} − ${centuries.length} = ${L} ਲੀਪ ਸਾਲ।`)
        : t(l, `No century year needs to be removed, so there are ${L} leap years.`, `किसी शताब्दी वर्ष को हटाने की ज़रूरत नहीं, इसलिए ${L} लीप वर्ष हैं।`, `ਕਿਸੇ ਸਦੀ ਸਾਲ ਨੂੰ ਹਟਾਉਣ ਦੀ ਲੋੜ ਨਹੀਂ, ਇਸ ਲਈ ${L} ਲੀਪ ਸਾਲ ਹਨ।`),
      ...(askOrdinary ? [t(l, `Total years = ${b} − ${a} + 1 = ${total}, so ordinary years = ${total} − ${L} = ${ans}.`, `कुल वर्ष = ${b} − ${a} + 1 = ${total}, इसलिए साधारण वर्ष = ${total} − ${L} = ${ans}।`, `ਕੁੱਲ ਸਾਲ = ${b} − ${a} + 1 = ${total}, ਇਸ ਲਈ ਸਾਧਾਰਨ ਸਾਲ = ${total} − ${L} = ${ans}।`)] : []),
    ],
    facts: { type: "count-years", a, b, askOrdinary, ans },
  };
};

// ---------------------------------------------------------------- QL-020
export const ql020: Builder = (R, diff) => {
  let a: D;
  let b: D;
  if (diff === "Easy") {
    const y = R.int(2001, 2020);
    a = date(y, 1, 1);
    b = date(y + R.int(10, 25), 12, 31);
  } else if (diff === "Medium") {
    const c = R.pick([1900, 2100]);
    a = date(c - R.int(5, 20), 1, 1);
    b = date(c + R.int(5, 20), 12, 31);
  } else {
    const y1 = 4 * R.int(497, 505);
    a = date(y1, R.int(3, 12), 1);
    b = date(4 * R.int(509, 515), 2, R.int(1, 29));
  }
  const years = leapList(a.y, b.y).filter((y) => {
    const f = date(y, 2, 29);
    return diffDays(a, f) >= 0 && diffDays(f, b) >= 0;
  });
  const ans = years.length;
  const all = leapCount(a.y, b.y);
  const naive = div4List(a.y, b.y).length;
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [all, naive, ans + 1, ans - 1, all + 1], 0),
    stem: (l) => t(l, `How many times does 29 February occur from ${fmtDate(l, a)} to ${fmtDate(l, b)}, both dates included?`, `${fmtDate(l, a)} से ${fmtDate(l, b)} तक (दोनों तिथियाँ शामिल) 29 फ़रवरी कितनी बार आती है?`, `${fmtDate(l, a)} ਤੋਂ ${fmtDate(l, b)} ਤੱਕ (ਦੋਵੇਂ ਤਾਰੀਖਾਂ ਸ਼ਾਮਲ) 29 ਫ਼ਰਵਰੀ ਕਿੰਨੀ ਵਾਰ ਆਉਂਦੀ ਹੈ?`),
    explain: (l) => {
      const lines = [leapRule(l)];
      const cents = div4List(a.y, b.y).filter((y) => isCentury(y) && !isLeap(y));
      if (cents.length) lines.push(t(l, `${joinList(cents.map(String), l)} is not a leap year, so it has no 29 February.`, `${joinList(cents.map(String), l)} लीप वर्ष नहीं है, इसलिए उसमें 29 फ़रवरी नहीं है।`, `${joinList(cents.map(String), l)} ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਉਸ ਵਿੱਚ 29 ਫ਼ਰਵਰੀ ਨਹੀਂ ਹੈ।`));
      if (isLeap(a.y) && a.m > 2) lines.push(t(l, `The period starts after 29 February ${a.y}, so ${a.y} does not count.`, `अवधि 29 फ़रवरी ${a.y} के बाद शुरू होती है, इसलिए ${a.y} नहीं गिना जाएगा।`, `ਸਮਾਂ 29 ਫ਼ਰਵਰੀ ${a.y} ਤੋਂ ਬਾਅਦ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${a.y} ਨਹੀਂ ਗਿਣਿਆ ਜਾਵੇਗਾ।`));
      if (isLeap(b.y) && b.m === 2 && b.d < 29) lines.push(t(l, `The period ends before 29 February ${b.y}, so ${b.y} does not count.`, `अवधि 29 फ़रवरी ${b.y} से पहले समाप्त होती है, इसलिए ${b.y} नहीं गिना जाएगा।`, `ਸਮਾਂ 29 ਫ਼ਰਵਰੀ ${b.y} ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${b.y} ਨਹੀਂ ਗਿਣਿਆ ਜਾਵੇਗਾ।`));
      if (isLeap(b.y) && b.m === 2 && b.d === 29) lines.push(t(l, `The period ends on 29 February ${b.y}, so ${b.y} counts.`, `अवधि 29 फ़रवरी ${b.y} को समाप्त होती है, इसलिए ${b.y} गिना जाएगा।`, `ਸਮਾਂ 29 ਫ਼ਰਵਰੀ ${b.y} ਨੂੰ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${b.y} ਗਿਣਿਆ ਜਾਵੇਗਾ।`));
      lines.push(t(l, `The 29 Februaries fall in ${listShort(l, years)}: ${ans} in all.`, `29 फ़रवरी इन वर्षों में आती है: ${listShort(l, years)}, कुल ${ans} बार।`, `29 ਫ਼ਰਵਰੀ ਇਨ੍ਹਾਂ ਸਾਲਾਂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ: ${listShort(l, years)}, ਕੁੱਲ ${ans} ਵਾਰ।`));
      return lines;
    },
    facts: { type: "count-leap-days", a, b, ans },
  };
};

// ---------------------------------------------------------------- QL-021
export const ql021: Builder = (R, diff) => {
  let a: number;
  let n: number;
  if (diff === "Easy") {
    n = R.int(5, 12);
    a = R.int(2001, 2030);
  } else if (diff === "Medium") {
    n = R.int(20, 60);
    a = R.int(1901, 2000 - n);
  } else {
    n = R.int(20, 60);
    a = R.pick([1900, 2100, 1800]) - R.int(5, n - 5);
  }
  const b = a + n - 1;
  const L = leapCount(a, b);
  const total = n + L;
  const ans = total % 7;
  const naive = (n + div4List(a, b).length) % 7;
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [naive, n % 7, (ans + 1) % 7, (ans + 6) % 7, (ans + 2) % 7, (ans + 5) % 7].filter((v) => v !== ans), 0).filter((v) => v <= 6),
    stem: (l) => t(l, `How many odd days are there in the ${n} complete years from ${a} to ${b}?`, `${a} से ${b} तक के ${n} पूरे वर्षों में कितने विषम दिन हैं?`, `${a} ਤੋਂ ${b} ਤੱਕ ਦੇ ${n} ਪੂਰੇ ਸਾਲਾਂ ਵਿੱਚ ਕਿੰਨੇ ਵਿਖਮ ਦਿਨ ਹਨ?`),
    explain: (l) => [
      yearOddRule(l),
      ...(div4List(a, b).some((y) => isCentury(y) && !isLeap(y)) ? [leapRule(l)] : []),
      t(l, `Leap years from ${a} to ${b}: ${listShort(l, leapList(a, b))}, that is ${L}.`, `${a} से ${b} तक के लीप वर्ष: ${listShort(l, leapList(a, b))}, यानी ${L}।`, `${a} ਤੋਂ ${b} ਤੱਕ ਦੇ ਲੀਪ ਸਾਲ: ${listShort(l, leapList(a, b))}, ਯਾਨੀ ${L}।`),
      t(l, `Odd days = ${n} − ${L} ordinary years × 1 + ${L} leap years × 2 = ${n - L} + ${2 * L} = ${total}.`, `विषम दिन = ${n - L} साधारण वर्ष × 1 + ${L} लीप वर्ष × 2 = ${n - L} + ${2 * L} = ${total}।`, `ਵਿਖਮ ਦਿਨ = ${n - L} ਸਾਧਾਰਨ ਸਾਲ × 1 + ${L} ਲੀਪ ਸਾਲ × 2 = ${n - L} + ${2 * L} = ${total}।`).replace(`${n} − ${L} ordinary`, `${n - L} ordinary`),
      t(l, `${total} ÷ 7 leaves remainder ${ans}, so there ${ans === 1 ? "is 1 odd day" : `are ${ans} odd days`}.`, `${total} ÷ 7 का शेषफल ${ans} है, इसलिए ${ans} विषम दिन हैं।`, `${total} ÷ 7 ਦਾ ਬਾਕੀ ${ans} ਹੈ, ਇਸ ਲਈ ${ans} ਵਿਖਮ ਦਿਨ ਹਨ।`),
    ],
    facts: { type: "odd-days-years", a, b, ans },
  };
};

// ---------------------------------------------------------------- QL-022
const CENT_ODD = [0, 5, 3, 1];
export const ql022: Builder = (R, diff) => {
  let N: number;
  if (diff === "Easy") N = 100 * R.int(1, 4);
  else if (diff === "Medium") N = 100 * R.pick([5, 6, 7, 9, 10, 11, 13, 14, 15]);
  else N = 100 * R.int(1, 19) + R.pick([20, 25, 30, 40, 48, 50, 60, 75, 80]);
  const c = Math.floor((N % 400) / 100);
  const r = N % 100;
  const leaps = Math.floor(r / 4);
  const rOdd = (r + leaps) % 7;
  const ans = (CENT_ODD[c]! + rOdd) % 7;
  const wrongPrefs = [(CENT_ODD[c]! + r) % 7, (c * 5) % 7, (ans + 1) % 7, (ans + 6) % 7, (ans + 2) % 7].filter((v) => v !== ans);
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, wrongPrefs, 0).filter((v) => v <= 6),
    stem: (l) => t(l, `How many odd days are there in ${N} years?`, `${N} वर्षों में कितने विषम दिन होते हैं?`, `${N} ਸਾਲਾਂ ਵਿੱਚ ਕਿੰਨੇ ਵਿਖਮ ਦਿਨ ਹੁੰਦੇ ਹਨ?`),
    explain: (l) => {
      const lines = [
        t(l, "100 years have 24 leap years and 76 ordinary years: 24 × 2 + 76 = 124 odd days, and 124 ÷ 7 leaves 5. So 100 years give 5 odd days, 200 years give 3, 300 years give 1, and 400 years give 0.", "100 वर्षों में 24 लीप और 76 साधारण वर्ष होते हैं: 24 × 2 + 76 = 124 विषम दिन, और 124 ÷ 7 का शेषफल 5 है। इसलिए 100 वर्षों में 5, 200 वर्षों में 3, 300 वर्षों में 1 और 400 वर्षों में 0 विषम दिन होते हैं।", "100 ਸਾਲਾਂ ਵਿੱਚ 24 ਲੀਪ ਅਤੇ 76 ਸਾਧਾਰਨ ਸਾਲ ਹੁੰਦੇ ਹਨ: 24 × 2 + 76 = 124 ਵਿਖਮ ਦਿਨ, ਅਤੇ 124 ÷ 7 ਦਾ ਬਾਕੀ 5 ਹੈ। ਇਸ ਲਈ 100 ਸਾਲਾਂ ਵਿੱਚ 5, 200 ਸਾਲਾਂ ਵਿੱਚ 3, 300 ਸਾਲਾਂ ਵਿੱਚ 1 ਅਤੇ 400 ਸਾਲਾਂ ਵਿੱਚ 0 ਵਿਖਮ ਦਿਨ ਹੁੰਦੇ ਹਨ।"),
      ];
      const q4 = Math.floor(N / 400) * 400;
      const parts = [q4 ? String(q4) : "", c ? String(c * 100) : "", r ? String(r) : ""].filter(Boolean);
      if (parts.length > 1) lines.push(t(l, `${N} = ${parts.join(" + ")}.`, `${N} = ${parts.join(" + ")}।`, `${N} = ${parts.join(" + ")}।`));
      if (q4) lines.push(t(l, `${q4} years are a multiple of 400 years, so they give 0 odd days.`, `${q4} वर्ष, 400 वर्षों का गुणज है, इसलिए 0 विषम दिन।`, `${q4} ਸਾਲ, 400 ਸਾਲਾਂ ਦਾ ਗੁਣਜ ਹੈ, ਇਸ ਲਈ 0 ਵਿਖਮ ਦਿਨ।`));
      if (c) lines.push(t(l, `${c * 100} years give ${CENT_ODD[c]} odd day${CENT_ODD[c] === 1 ? "" : "s"}.`, `${c * 100} वर्षों में ${CENT_ODD[c]} विषम दिन।`, `${c * 100} ਸਾਲਾਂ ਵਿੱਚ ${CENT_ODD[c]} ਵਿਖਮ ਦਿਨ।`));
      if (r) lines.push(t(l, `${r} years have ${leaps} leap years: ${leaps} × 2 + ${r - leaps} = ${r + leaps}, remainder ${rOdd}.`, `${r} वर्षों में ${leaps} लीप वर्ष: ${leaps} × 2 + ${r - leaps} = ${r + leaps}, शेषफल ${rOdd}।`, `${r} ਸਾਲਾਂ ਵਿੱਚ ${leaps} ਲੀਪ ਸਾਲ: ${leaps} × 2 + ${r - leaps} = ${r + leaps}, ਬਾਕੀ ${rOdd}।`));
      if (c && r) lines.push(t(l, `Total = ${CENT_ODD[c]} + ${rOdd} = ${CENT_ODD[c]! + rOdd}, remainder ${ans}.`, `कुल = ${CENT_ODD[c]} + ${rOdd} = ${CENT_ODD[c]! + rOdd}, शेषफल ${ans}।`, `ਕੁੱਲ = ${CENT_ODD[c]} + ${rOdd} = ${CENT_ODD[c]! + rOdd}, ਬਾਕੀ ${ans}।`));
      return lines;
    },
    facts: { type: "odd-days-n-years", N, ans },
  };
};

// ---------------------------------------------------------------- QL-023
export const ql023: Builder = (R, diff) => {
  const c = diff === "Hard" ? R.pick([2000, 1600]) : R.pick([1900, 1800, 1700]);
  let a: D;
  let b: D;
  if (diff === "Easy") {
    a = date(c, 1, 1);
    b = date(c + 1, 1, 1);
  } else {
    const before = R.int(1, 4);
    const after = R.int(1, 4);
    const m = R.int(1, 12);
    const d = R.int(1, 28);
    a = date(c - before, m, d);
    b = date(c + after, m, d);
  }
  const back = diff === "Hard" && R.chance(0.5);
  if (back) [a, b] = [b, a];
  const w = weekday(a);
  const ans = weekday(b);
  const fwd = b.y > a.y;
  const [p, q] = fwd ? [a, b] : [b, a];
  const leaps = leapList(p.y, q.y).filter((y) => diffDays(p, date(y, 2, 29)) > 0 && diffDays(date(y, 2, 29), q) >= 0);
  const k = q.y - p.y;
  const odd = k + leaps.length;
  const centuryIn = diffDays(p, date(c, 2, 28)) > 0 && diffDays(date(c, 3, 1), q) >= 0;
  const flip = centuryIn ? (isLeap(c) ? -1 : 1) : 0;
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(fwd ? ans + flip : ans - flip), ans + 1, ans - 1, w]),
    stem: (l) => `${knownOn(l, a, w)} ${t(l, `What day of the week was ${fmtDate(l, b)}?`, `${fmtDate(l, b)} को सप्ताह का कौन-सा दिन था?`, `${fmtDate(l, b)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`)}`,
    explain: (l) => [
      leapRule(l),
      isLeap(c)
        ? t(l, `${c} is divisible by 400, so it is a leap year with a 29 February.`, `${c}, 400 से विभाज्य है, इसलिए यह 29 फ़रवरी वाला लीप वर्ष है।`, `${c}, 400 ਨਾਲ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ 29 ਫ਼ਰਵਰੀ ਵਾਲਾ ਲੀਪ ਸਾਲ ਹੈ।`)
        : t(l, `${c} is not divisible by 400, so it is not a leap year and has no 29 February.`, `${c}, 400 से विभाज्य नहीं है, इसलिए यह लीप वर्ष नहीं है और इसमें 29 फ़रवरी नहीं है।`, `${c}, 400 ਨਾਲ ਨਹੀਂ ਵੰਡਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਇਹ ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ 29 ਫ਼ਰਵਰੀ ਨਹੀਂ ਹੈ।`),
      t(l, `From ${fmtDate(l, p)} to ${fmtDate(l, q)}: ${k} year${k === 1 ? "" : "s"}, with ${leaps.length ? `29 February in ${joinList(leaps.map(String), l)}` : "no 29 February"} inside.`, `${fmtDate(l, p)} से ${fmtDate(l, q)} तक: ${k} वर्ष, ${leaps.length ? `बीच में 29 फ़रवरी ${joinList(leaps.map(String), l)} में` : "बीच में कोई 29 फ़रवरी नहीं"}।`, `${fmtDate(l, p)} ਤੋਂ ${fmtDate(l, q)} ਤੱਕ: ${k} ਸਾਲ, ${leaps.length ? `ਵਿਚਕਾਰ 29 ਫ਼ਰਵਰੀ ${joinList(leaps.map(String), l)} ਵਿੱਚ` : "ਵਿਚਕਾਰ ਕੋਈ 29 ਫ਼ਰਵਰੀ ਨਹੀਂ"}।`),
      t(l, `Odd days = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, remainder ${odd % 7}` : ""}.`, `विषम दिन = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, शेषफल ${odd % 7}` : ""}।`, `ਵਿਖਮ ਦਿਨ = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, ਬਾਕੀ ${odd % 7}` : ""}।`),
      moveLine(l, w, odd % 7, fwd ? 1 : -1),
    ],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-024
const calendarExplain = (l: L, from: number, to: number): string[] => {
  const dir = to > from ? 1 : -1;
  const steps: string[] = [];
  let total = 0;
  for (let y = from; y !== to; y += dir) {
    const counted = dir === 1 ? y : y - 1; // the year whose length moves the start day
    const add = yearLength(counted) - 364;
    total += add;
    steps.push(`${counted}${isLeap(counted) ? t(l, " (leap)", " (लीप)", " (ਲੀਪ)") : ""} +${add} → ${total}`);
  }
  return [
    t(l, "Two years have the same calendar when they start on the same day of the week and are both leap years or both ordinary years.", "दो वर्षों का कैलेंडर तब एक जैसा होता है जब वे सप्ताह के एक ही दिन से शुरू हों और दोनों लीप या दोनों साधारण वर्ष हों।", "ਦੋ ਸਾਲਾਂ ਦਾ ਕੈਲੰਡਰ ਤਦ ਇੱਕੋ ਜਿਹਾ ਹੁੰਦਾ ਹੈ ਜਦ ਉਹ ਹਫ਼ਤੇ ਦੇ ਇੱਕੋ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਅਤੇ ਦੋਵੇਂ ਲੀਪ ਜਾਂ ਦੋਵੇਂ ਸਾਧਾਰਨ ਸਾਲ ਹੋਣ।"),
    t(l, "Add the odd days year by year (an ordinary year gives 1, a leap year gives 2):", "हर वर्ष के विषम दिन जोड़ें (साधारण वर्ष 1, लीप वर्ष 2):", "ਹਰ ਸਾਲ ਦੇ ਵਿਖਮ ਦਿਨ ਜੋੜੋ (ਸਾਧਾਰਨ ਸਾਲ 1, ਲੀਪ ਸਾਲ 2):"),
    steps.join(", ") + (l === "en" ? "." : "।"),
    t(l, `The total ${total} is a multiple of 7, and ${to} is ${isLeap(to) ? "a leap year" : "an ordinary year"} like ${from}, so ${to} has the same calendar as ${from}.`, `कुल ${total}, 7 का गुणज है और ${to} भी ${from} की तरह ${isLeap(to) ? "लीप वर्ष" : "साधारण वर्ष"} है, इसलिए ${to} का कैलेंडर ${from} जैसा ही है।`, `ਕੁੱਲ ${total}, 7 ਦਾ ਗੁਣਜ ਹੈ ਅਤੇ ${to} ਵੀ ${from} ਵਾਂਗ ${isLeap(to) ? "ਲੀਪ ਸਾਲ" : "ਸਾਧਾਰਨ ਸਾਲ"} ਹੈ, ਇਸ ਲਈ ${to} ਦਾ ਕੈਲੰਡਰ ${from} ਵਰਗਾ ਹੀ ਹੈ।`),
  ];
};
export const ql024: Builder = (R, diff) => {
  let y: number;
  let dir: 1 | -1 = 1;
  if (diff === "Easy") {
    do y = R.int(2001, 2030); while (isLeap(y));
  } else if (diff === "Medium") {
    y = R.chance(0.5) ? 4 * R.int(500, 508) : R.int(2001, 2035);
    dir = R.chance(0.5) ? 1 : -1;
  } else {
    y = R.pick([2090, 2091, 2093, 2094, 2095, 2096, 2097, 1893, 1894, 1895, 1896, 1897]);
  }
  const ans = nextSameCalendar(y, dir);
  return {
    kind: "YEAR",
    answer: ans,
    wrong: wrongNumbers(ans, [y + dir * 6, y + dir * 11, y + dir * 28, y + dir * 5, y + dir * 7, y + dir * 12].filter((v) => v !== ans), 1),
    stem: (l) =>
      dir === 1
        ? t(l, `In which year after ${y} will the calendar be exactly the same as the calendar of ${y}?`, `${y} के बाद किस वर्ष का कैलेंडर ${y} के कैलेंडर जैसा ही होगा?`, `${y} ਤੋਂ ਬਾਅਦ ਕਿਸ ਸਾਲ ਦਾ ਕੈਲੰਡਰ ${y} ਦੇ ਕੈਲੰਡਰ ਵਰਗਾ ਹੀ ਹੋਵੇਗਾ?`)
        : t(l, `Which was the last year before ${y} whose calendar was exactly the same as that of ${y}?`, `${y} से पहले का वह अंतिम वर्ष कौन-सा था जिसका कैलेंडर ${y} के कैलेंडर जैसा ही था?`, `${y} ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਉਹ ਆਖਰੀ ਸਾਲ ਕਿਹੜਾ ਸੀ ਜਿਸ ਦਾ ਕੈਲੰਡਰ ${y} ਦੇ ਕੈਲੰਡਰ ਵਰਗਾ ਹੀ ਸੀ?`),
    explain: (l) => (dir === 1 ? calendarExplain(l, y, ans) : calendarExplain(l, ans, y)),
    facts: { type: "same-calendar", y, dir, ans },
  };
};

// ---------------------------------------------------------------- QL-025
const VERDICTS = {
  YES: { en: "Yes, because both years start on the same day of the week and both have the same number of days.", hi: "हाँ, क्योंकि दोनों वर्ष सप्ताह के एक ही दिन से शुरू होते हैं और दोनों में दिनों की संख्या समान है।", pa: "ਹਾਂ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਸਾਲ ਹਫ਼ਤੇ ਦੇ ਇੱਕੋ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ ਅਤੇ ਦੋਵਾਂ ਵਿੱਚ ਦਿਨਾਂ ਦੀ ਗਿਣਤੀ ਬਰਾਬਰ ਹੈ।" },
  NO_START: { en: "No, because the two years start on different days of the week.", hi: "नहीं, क्योंकि दोनों वर्ष सप्ताह के अलग-अलग दिनों से शुरू होते हैं।", pa: "ਨਹੀਂ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਸਾਲ ਹਫ਼ਤੇ ਦੇ ਵੱਖ-ਵੱਖ ਦਿਨਾਂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।" },
  NO_LEAP: { en: "No, because although both start on the same day, only one of them is a leap year.", hi: "नहीं, क्योंकि दोनों एक ही दिन से शुरू होते हैं, पर उनमें से केवल एक लीप वर्ष है।", pa: "ਨਹੀਂ, ਕਿਉਂਕਿ ਦੋਵੇਂ ਇੱਕੋ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ, ਪਰ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਲੀਪ ਸਾਲ ਹੈ।" },
  NO_BOTH: { en: "No, because they start on different days and only one of them is a leap year.", hi: "नहीं, क्योंकि वे अलग-अलग दिनों से शुरू होते हैं और उनमें से केवल एक लीप वर्ष है।", pa: "ਨਹੀਂ, ਕਿਉਂਕਿ ਉਹ ਵੱਖ-ਵੱਖ ਦਿਨਾਂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਲੀਪ ਸਾਲ ਹੈ।" },
  YES_START_ONLY: { en: "Yes, because it is enough that both years start on the same day of the week.", hi: "हाँ, क्योंकि इतना काफ़ी है कि दोनों वर्ष सप्ताह के एक ही दिन से शुरू हों।", pa: "ਹਾਂ, ਕਿਉਂਕਿ ਇੰਨਾ ਕਾਫ਼ੀ ਹੈ ਕਿ ਦੋਵੇਂ ਸਾਲ ਹਫ਼ਤੇ ਦੇ ਇੱਕੋ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ।" },
  NO_28: { en: "No, because a calendar repeats only after 28 years.", hi: "नहीं, क्योंकि कैलेंडर केवल 28 वर्ष बाद ही दोहराता है।", pa: "ਨਹੀਂ, ਕਿਉਂਕਿ ਕੈਲੰਡਰ ਸਿਰਫ਼ 28 ਸਾਲਾਂ ਬਾਅਦ ਹੀ ਦੁਹਰਾਉਂਦਾ ਹੈ।" },
} as const;
type Verdict = keyof typeof VERDICTS;
export const ql025: Builder = (R, diff) => {
  const want: Verdict = diff === "Easy" ? R.pick(["YES", "NO_START"]) : diff === "Medium" ? R.pick(["YES", "NO_START", "NO_BOTH"]) : "NO_LEAP";
  let a = 0;
  let b = 0;
  for (let guard = 0; guard < 2000; guard++) {
    a = R.int(1990, 2030);
    b = a + R.int(4, 28);
    const ss = weekday(date(a, 1, 1)) === weekday(date(b, 1, 1));
    const sl = isLeap(a) === isLeap(b);
    const v: Verdict = ss && sl ? "YES" : !ss && sl ? "NO_START" : ss ? "NO_LEAP" : "NO_BOTH";
    if (v === want && b - a !== 28) break;
  }
  const wa = weekday(date(a, 1, 1));
  const wb = weekday(date(b, 1, 1));
  const order: Verdict[] = ["YES", "NO_START", "NO_LEAP", "NO_BOTH", "YES_START_ONLY", "NO_28"];
  // "Different start days" alone is also true when both facts differ, so it is never a distractor for NO_BOTH.
  const wrong = order.filter((v) => v !== want && !(want === "YES" && v === "YES_START_ONLY") && !(want === "NO_BOTH" && v === "NO_START"));
  if (want === "YES") wrong.push("YES_START_ONLY");
  return {
    kind: "TEXT",
    answer: want,
    wrong: want === "NO_LEAP" ? ["YES_START_ONLY", ...wrong.filter((v) => v !== "YES_START_ONLY")] : wrong,
    show: (l, v) => VERDICTS[v as Verdict][l],
    stem: (l) => t(l, `Is the calendar of ${a} exactly the same as the calendar of ${b}? Choose the correct answer.`, `क्या ${a} का कैलेंडर ${b} के कैलेंडर जैसा ही है? सही उत्तर चुनें।`, `ਕੀ ${a} ਦਾ ਕੈਲੰਡਰ ${b} ਦੇ ਕੈਲੰਡਰ ਵਰਗਾ ਹੀ ਹੈ? ਸਹੀ ਉੱਤਰ ਚੁਣੋ।`),
    explain: (l) => [
      t(l, "Two calendars match only when both years start on the same day of the week and both are leap years or both are ordinary years.", "दो कैलेंडर तभी मेल खाते हैं जब दोनों वर्ष सप्ताह के एक ही दिन से शुरू हों और दोनों लीप या दोनों साधारण वर्ष हों।", "ਦੋ ਕੈਲੰਡਰ ਤਾਂ ਹੀ ਮੇਲ ਖਾਂਦੇ ਹਨ ਜੇ ਦੋਵੇਂ ਸਾਲ ਹਫ਼ਤੇ ਦੇ ਇੱਕੋ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਅਤੇ ਦੋਵੇਂ ਲੀਪ ਜਾਂ ਦੋਵੇਂ ਸਾਧਾਰਨ ਸਾਲ ਹੋਣ।"),
      t(l, `1 January ${a} was a ${wd(l, wa)} and 1 January ${b} was a ${wd(l, wb)}.`, `1 जनवरी ${a} को ${wd(l, wa)} था और 1 जनवरी ${b} को ${wd(l, wb)} था।`, `1 ਜਨਵਰੀ ${a} ਨੂੰ ${wd(l, wa)} ਸੀ ਅਤੇ 1 ਜਨਵਰੀ ${b} ਨੂੰ ${wd(l, wb)} ਸੀ।`),
      t(l, `${a} is ${isLeap(a) ? "a leap year" : "an ordinary year"} and ${b} is ${isLeap(b) ? "a leap year" : "an ordinary year"}.`, `${a} ${isLeap(a) ? "लीप वर्ष" : "साधारण वर्ष"} है और ${b} ${isLeap(b) ? "लीप वर्ष" : "साधारण वर्ष"} है।`, `${a} ${isLeap(a) ? "ਲੀਪ ਸਾਲ" : "ਸਾਧਾਰਨ ਸਾਲ"} ਹੈ ਅਤੇ ${b} ${isLeap(b) ? "ਲੀਪ ਸਾਲ" : "ਸਾਧਾਰਨ ਸਾਲ"} ਹੈ।`),
    ],
    facts: { type: "calendar-verdict", a, b, ans: want },
  };
};

// ---------------------------------------------------------------- QL-026
export const ql026: Builder = (R, diff) => {
  let y: number;
  let m: number;
  if (diff === "Easy") {
    y = R.int(2001, 2025);
    m = R.int(3, 12);
  } else if (diff === "Medium") {
    do y = R.int(2001, 2025); while (isLeap(y));
    m = 2;
  } else {
    y = R.pick([2004, 2008, 2012, 2016, 2020, 2024]);
    m = 2;
  }
  const first = weekday(date(y, m, 1));
  let ans = y + 1;
  while (!(weekday(date(ans, m, 1)) === first && monthLength(ans, m) === monthLength(y, m))) ans++;
  const sameStartOnly = (() => {
    for (let k = y + 1; k < y + 40; k++) if (weekday(date(k, m, 1)) === first && k !== ans) return k;
    return y + 7;
  })();
  return {
    kind: "YEAR",
    answer: ans,
    wrong: wrongNumbers(ans, [sameStartOnly, y + 6, y + 11, y + 5, y + 7, y + 28].filter((v) => v !== ans), y + 1),
    stem: (l) => t(l, `In which year after ${y} will ${mon(l, m)} next have exactly the same calendar as ${mon(l, m)} ${y}?`, `${y} के बाद किस वर्ष में ${mon(l, m)} का कैलेंडर पहली बार ${mon(l, m)} ${y} जैसा ही होगा?`, `${y} ਤੋਂ ਬਾਅਦ ਕਿਸ ਸਾਲ ਵਿੱਚ ${mon(l, m)} ਦਾ ਕੈਲੰਡਰ ਪਹਿਲੀ ਵਾਰ ${mon(l, m)} ${y} ਵਰਗਾ ਹੀ ਹੋਵੇਗਾ?`),
    explain: (l) => {
      const steps: string[] = [];
      let total = 0;
      for (let k = y + 1; k <= ans; k++) {
        const add = (serialDiff(date(k - 1, m, 1), date(k, m, 1)) - 364) as number;
        total += add;
        steps.push(`${k}: +${add} → ${total}`);
      }
      return [
        t(l, `${mon(l, m)} must start on the same day of the week and have the same number of days (${monthLength(y, m)}).`, `${mon(l, m)} सप्ताह के उसी दिन से शुरू होना चाहिए और उसमें उतने ही दिन (${monthLength(y, m)}) होने चाहिए।`, `${mon(l, m)} ਹਫ਼ਤੇ ਦੇ ਉਸੇ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਉਸ ਵਿੱਚ ਉੰਨੇ ਹੀ ਦਿਨ (${monthLength(y, m)}) ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।`),
        t(l, `Each year moves 1 ${mon(l, m)} forward by 1 day, or by 2 when a 29 February comes in between:`, `हर वर्ष 1 ${mon(l, m)} का दिन 1 आगे बढ़ता है, और बीच में 29 फ़रवरी आए तो 2:`, `ਹਰ ਸਾਲ 1 ${mon(l, m)} ਦਾ ਦਿਨ 1 ਅੱਗੇ ਵਧਦਾ ਹੈ, ਅਤੇ ਵਿਚਕਾਰ 29 ਫ਼ਰਵਰੀ ਆਵੇ ਤਾਂ 2:`),
        steps.join(", ") + (l === "en" ? "." : "।"),
        t(l, `In ${ans} the total is ${total}, a multiple of 7, and ${mon(l, m)} ${ans} has ${monthLength(ans, m)} days.`, `${ans} में कुल ${total} है, जो 7 का गुणज है, और ${mon(l, m)} ${ans} में ${monthLength(ans, m)} दिन हैं।`, `${ans} ਵਿੱਚ ਕੁੱਲ ${total} ਹੈ, ਜੋ 7 ਦਾ ਗੁਣਜ ਹੈ, ਅਤੇ ${mon(l, m)} ${ans} ਵਿੱਚ ${monthLength(ans, m)} ਦਿਨ ਹਨ।`),
      ];
    },
    facts: { type: "same-month-calendar", y, m, ans },
  };
};
const serialDiff = (a: D, b: D) => diffDays(a, b);

// ---------------------------------------------------------------- QL-027
export const ql027: Builder = (R, diff) => {
  let y: number;
  let a: number;
  let b: number;
  if (diff === "Easy") {
    do y = R.int(2001, 2030); while (isLeap(y));
    a = y + 1;
    b = a + R.int(25, 40);
  } else if (diff === "Medium") {
    do y = R.int(2001, 2030); while (isLeap(y));
    a = 2001;
    b = 2100;
  } else {
    y = 4 * R.int(501, 507);
    a = 2001;
    b = 2100;
  }
  const matches: number[] = [];
  for (let k = a; k <= b; k++) if (k !== y && sameCalendar(y, k)) matches.push(k);
  const ans = matches.length;
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [ans + 1, ans - 1, Math.floor((b - a + 1) / 28), ans + 2], 0),
    stem: (l) => t(l, `Other than ${y} itself, how many years from ${a} to ${b} (both included) have exactly the same calendar as ${y}?`, `${y} को छोड़कर, ${a} से ${b} तक (दोनों शामिल) कितने वर्षों का कैलेंडर ${y} के कैलेंडर जैसा ही है?`, `${y} ਨੂੰ ਛੱਡ ਕੇ, ${a} ਤੋਂ ${b} ਤੱਕ (ਦੋਵੇਂ ਸ਼ਾਮਲ) ਕਿੰਨੇ ਸਾਲਾਂ ਦਾ ਕੈਲੰਡਰ ${y} ਦੇ ਕੈਲੰਡਰ ਵਰਗਾ ਹੀ ਹੈ?`),
    explain: (l) => [
      t(l, `A year has the same calendar as ${y} when it starts on the same day of the week (${wd(l, weekday(date(y, 1, 1)))}) and is ${isLeap(y) ? "also a leap year" : "also an ordinary year"}.`, `किसी वर्ष का कैलेंडर ${y} जैसा तब होगा जब वह सप्ताह के उसी दिन (${wd(l, weekday(date(y, 1, 1)))}) से शुरू हो और ${isLeap(y) ? "वह भी लीप वर्ष हो" : "वह भी साधारण वर्ष हो"}।`, `ਕਿਸੇ ਸਾਲ ਦਾ ਕੈਲੰਡਰ ${y} ਵਰਗਾ ਤਦ ਹੋਵੇਗਾ ਜਦ ਉਹ ਹਫ਼ਤੇ ਦੇ ਉਸੇ ਦਿਨ (${wd(l, weekday(date(y, 1, 1)))}) ਤੋਂ ਸ਼ੁਰੂ ਹੋਵੇ ਅਤੇ ${isLeap(y) ? "ਉਹ ਵੀ ਲੀਪ ਸਾਲ ਹੋਵੇ" : "ਉਹ ਵੀ ਸਾਧਾਰਨ ਸਾਲ ਹੋਵੇ"}।`),
      ...(isLeap(y) ? [t(l, "A leap-year calendar normally comes back after 28 years, but a century year that is not a leap year (like 2100) breaks the cycle.", "लीप वर्ष का कैलेंडर सामान्यतः 28 वर्ष बाद लौटता है, पर लीप न होने वाला शताब्दी वर्ष (जैसे 2100) इस क्रम को तोड़ देता है।", "ਲੀਪ ਸਾਲ ਦਾ ਕੈਲੰਡਰ ਆਮ ਤੌਰ ਤੇ 28 ਸਾਲਾਂ ਬਾਅਦ ਮੁੜਦਾ ਹੈ, ਪਰ ਲੀਪ ਨਾ ਹੋਣ ਵਾਲਾ ਸਦੀ ਸਾਲ (ਜਿਵੇਂ 2100) ਇਸ ਕ੍ਰਮ ਨੂੰ ਤੋੜ ਦਿੰਦਾ ਹੈ।")] : [t(l, "For an ordinary year the gaps between repeats are 6, 11 and 11 years in some order (they reset around a century year that is not a leap year).", "साधारण वर्ष के लिए दोहराव के बीच के अंतर किसी क्रम में 6, 11 और 11 वर्ष होते हैं (लीप न होने वाले शताब्दी वर्ष के पास यह क्रम बदल जाता है)।", "ਸਾਧਾਰਨ ਸਾਲ ਲਈ ਦੁਹਰਾਅ ਵਿਚਲੇ ਫ਼ਰਕ ਕਿਸੇ ਕ੍ਰਮ ਵਿੱਚ 6, 11 ਅਤੇ 11 ਸਾਲ ਹੁੰਦੇ ਹਨ (ਲੀਪ ਨਾ ਹੋਣ ਵਾਲੇ ਸਦੀ ਸਾਲ ਦੇ ਨੇੜੇ ਇਹ ਕ੍ਰਮ ਬਦਲ ਜਾਂਦਾ ਹੈ)।")]),
      matches.length
        ? t(l, `Matching years from ${a} to ${b}: ${joinList(matches.map(String), l)}. That is ${ans}.`, `${a} से ${b} तक मेल खाने वाले वर्ष: ${joinList(matches.map(String), l)}। यानी ${ans}।`, `${a} ਤੋਂ ${b} ਤੱਕ ਮੇਲ ਖਾਣ ਵਾਲੇ ਸਾਲ: ${joinList(matches.map(String), l)}। ਯਾਨੀ ${ans}।`)
        : t(l, `No year from ${a} to ${b} matches, so the answer is 0.`, `${a} से ${b} तक कोई वर्ष मेल नहीं खाता, इसलिए उत्तर 0 है।`, `${a} ਤੋਂ ${b} ਤੱਕ ਕੋਈ ਸਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ, ਇਸ ਲਈ ਉੱਤਰ 0 ਹੈ।`),
    ],
    facts: { type: "count-same-calendar", y, a, b, ans },
  };
};

// ---------------------------------------------------------------- QL-028
export const ql028: Builder = (R, diff) => {
  let y: number;
  do y = R.int(1996, 2025); while ((diff === "Easy" && isLeap(y)) || (diff !== "Easy" && !isLeap(y)));
  const back = diff === "Hard";
  const first = date(y, 1, 1);
  const last = date(y, 12, 31);
  const a = back ? last : first;
  const b = back ? first : last;
  const w = weekday(a);
  const ans = weekday(b);
  const n = yearLength(y) - 1;
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(back ? ans + 1 : ans - 1), mod7(back ? ans - 1 : ans + 1), ans + 2]),
    stem: (l) => `${knownOn(l, a, w)} ${t(l, `What day of the week was ${fmtDate(l, b)}?`, `${fmtDate(l, b)} को सप्ताह का कौन-सा दिन था?`, `${fmtDate(l, b)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`)}`,
    explain: (l) => [
      t(l, `${y} is ${isLeap(y) ? "a leap year with 366 days" : "an ordinary year with 365 days"}, so 31 December is ${n} days after 1 January.`, `${y}, ${isLeap(y) ? "366 दिनों वाला लीप वर्ष" : "365 दिनों वाला साधारण वर्ष"} है, इसलिए 31 दिसंबर, 1 जनवरी से ${n} दिन बाद है।`, `${y}, ${isLeap(y) ? "366 ਦਿਨਾਂ ਵਾਲਾ ਲੀਪ ਸਾਲ" : "365 ਦਿਨਾਂ ਵਾਲਾ ਸਾਧਾਰਨ ਸਾਲ"} ਹੈ, ਇਸ ਲਈ 31 ਦਸੰਬਰ, 1 ਜਨਵਰੀ ਤੋਂ ${n} ਦਿਨ ਬਾਅਦ ਹੈ।`),
      weeksLine(l, n),
      moveLine(l, w, n % 7, back ? -1 : 1),
    ],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-029
export const ql029: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Medium" ? 2 : R.pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const back = diff === "Hard";
  const len = monthLength(y, m);
  const first = date(y, m, 1);
  const last = date(y, m, len);
  const a = back ? last : first;
  const b = back ? first : last;
  const w = weekday(a);
  const ans = weekday(b);
  const n = len - 1;
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(back ? ans + 1 : ans - 1), mod7(back ? ans - 1 : ans + 1), w]),
    stem: (l) => `${knownOn(l, a, w)} ${t(l, `What day of the week was ${fmtDate(l, b)}?`, `${fmtDate(l, b)} को सप्ताह का कौन-सा दिन था?`, `${fmtDate(l, b)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`)}`,
    explain: (l) => [
      t(l, `${mon(l, m)} ${y} has ${len} days${m === 2 ? (isLeap(y) ? ` (${y} is a leap year)` : ` (${y} is not a leap year)`) : ""}, so the last day is ${n} days after the first.`, `${mon(l, m)} ${y} में ${len} दिन हैं${m === 2 ? (isLeap(y) ? ` (${y} लीप वर्ष है)` : ` (${y} लीप वर्ष नहीं है)`) : ""}, इसलिए अंतिम दिन पहले दिन से ${n} दिन बाद है।`, `${mon(l, m)} ${y} ਵਿੱਚ ${len} ਦਿਨ ਹਨ${m === 2 ? (isLeap(y) ? ` (${y} ਲੀਪ ਸਾਲ ਹੈ)` : ` (${y} ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ)`) : ""}, ਇਸ ਲਈ ਆਖਰੀ ਦਿਨ ਪਹਿਲੇ ਦਿਨ ਤੋਂ ${n} ਦਿਨ ਬਾਅਦ ਹੈ।`),
      weeksLine(l, n),
      moveLine(l, w, n % 7, back ? -1 : 1),
    ],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-030
export const ql030: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Hard" ? 2 : R.int(1, 12);
  const len = monthLength(y, m);
  const fromLast = diff !== "Easy";
  const a = fromLast ? date(y, m, len) : date(y, m, 1);
  let d: number;
  do d = R.int(fromLast ? 2 : 8, fromLast ? len - 3 : len); while (Math.abs(d - a.d) % 7 === 0);
  const b = date(y, m, d);
  const w = weekday(a);
  const ans = weekday(b);
  const n = Math.abs(d - a.d);
  const wrongLen = m === 2 ? mod7(ans + (isLeap(y) ? 1 : -1)) : mod7(ans + 1);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [wrongLen, mod7(fromLast ? w + (n % 7) : w - (n % 7)), ans - 1]),
    stem: (l) =>
      fromLast
        ? t(l, `The last day of ${mon(l, m)} ${y} was a ${wd(l, w)}. What day of the week was ${fmtDate(l, b)}?`, `${mon(l, m)} ${y} का अंतिम दिन ${wd(l, w)} था। ${fmtDate(l, b)} को सप्ताह का कौन-सा दिन था?`, `${mon(l, m)} ${y} ਦਾ ਆਖਰੀ ਦਿਨ ${wd(l, w)} ਸੀ। ${fmtDate(l, b)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`)
        : t(l, `The first day of ${mon(l, m)} ${y} was a ${wd(l, w)}. What day of the week was ${fmtDate(l, b)}?`, `${mon(l, m)} ${y} का पहला दिन ${wd(l, w)} था। ${fmtDate(l, b)} को सप्ताह का कौन-सा दिन था?`, `${mon(l, m)} ${y} ਦਾ ਪਹਿਲਾ ਦਿਨ ${wd(l, w)} ਸੀ। ${fmtDate(l, b)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`),
    explain: (l) => [
      ...(fromLast ? [t(l, `${mon(l, m)} ${y} has ${len} days, so its last day is ${fmtDate(l, a)}.`, `${mon(l, m)} ${y} में ${len} दिन हैं, इसलिए उसका अंतिम दिन ${fmtDate(l, a)} है।`, `${mon(l, m)} ${y} ਵਿੱਚ ${len} ਦਿਨ ਹਨ, ਇਸ ਲਈ ਉਸ ਦਾ ਆਖਰੀ ਦਿਨ ${fmtDate(l, a)} ਹੈ।`)] : []),
      t(l, `The gap between the ${ordinal("en", a.d)} and the ${ordinal("en", d)} is ${days(l, n)}.`, `${a.d} और ${d} तारीख के बीच ${n} दिन का अंतर है।`, `${a.d} ਅਤੇ ${d} ਤਾਰੀਖ ਦੇ ਵਿਚਕਾਰ ${n} ਦਿਨਾਂ ਦਾ ਫ਼ਰਕ ਹੈ।`),
      weeksLine(l, n),
      moveLine(l, w, n % 7, fromLast ? -1 : 1),
    ],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-031
export const ql031: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Medium" ? 2 : diff === "Easy" ? R.pick([1, 3, 5, 7, 8, 10, 12]) : R.int(1, 12);
  const len = monthLength(y, m);
  const target = R.int(0, 6);
  const anchor = diff === "Hard" ? date(y, m, R.int(10, 20)) : date(y, m, 1);
  const w = weekday(anchor);
  const first = weekday(date(y, m, 1));
  let count = 0;
  const dates: number[] = [];
  for (let d = 1; d <= len; d++) if (mod7(first + d - 1) === target) {
    count++;
    dates.push(d);
  }
  return {
    kind: "COUNT",
    answer: count,
    wrong: wrongNumbers(count, [count === 5 ? 4 : 5, count === 4 ? 3 : 6, 6, 3, 2], 1),
    stem: (l) => `${knownOn(l, anchor, w)} ${t(l, `How many ${wdPlural(l, target)} were there in ${mon(l, m)} ${y}?`, `${mon(l, m)} ${y} में कितने ${wd(l, target)} थे?`, `${mon(l, m)} ${y} ਵਿੱਚ ਕਿੰਨੇ ${wd(l, target)} ਸਨ?`)}`,
    explain: (l) => [
      ...(diff === "Hard" ? [t(l, `1 ${mon(l, m)} is ${anchor.d - 1} days before ${fmtDate(l, anchor, false)}.`, `1 ${mon(l, m)}, ${fmtDate(l, anchor, false)} से ${anchor.d - 1} दिन पहले है।`, `1 ${mon(l, m)}, ${fmtDate(l, anchor, false)} ਤੋਂ ${anchor.d - 1} ਦਿਨ ਪਹਿਲਾਂ ਹੈ।`), weeksLine(l, anchor.d - 1), moveLine(l, w, (anchor.d - 1) % 7, -1), t(l, `So 1 ${mon(l, m)} was a ${wd(l, first)}.`, `अतः 1 ${mon(l, m)} को ${wd(l, first)} था।`, `ਇਸ ਲਈ 1 ${mon(l, m)} ਨੂੰ ${wd(l, first)} ਸੀ।`)] : []),
      len === 28
        ? t(l, `${mon(l, m)} ${y} has 28 days = exactly 4 weeks, so every day of the week comes 4 times.`, `${mon(l, m)} ${y} में 28 दिन = ठीक 4 सप्ताह, इसलिए सप्ताह का हर दिन 4 बार आता है।`, `${mon(l, m)} ${y} ਵਿੱਚ 28 ਦਿਨ = ਠੀਕ 4 ਹਫ਼ਤੇ, ਇਸ ਲਈ ਹਫ਼ਤੇ ਦਾ ਹਰ ਦਿਨ 4 ਵਾਰ ਆਉਂਦਾ ਹੈ।`)
        : t(l, `${mon(l, m)} ${y} has ${len} days = 4 weeks + ${len - 28} day${len === 29 ? "" : "s"}, so every day of the week comes 4 times, and the first ${len - 28 === 1 ? "day" : `${len - 28} days`} of the month come${len === 29 ? "s" : ""} a 5th time.`, `${mon(l, m)} ${y} में ${len} दिन = 4 सप्ताह + ${len - 28} दिन, इसलिए हर दिन 4 बार आता है, और महीने के पहले ${len - 28} दिन पाँचवीं बार आते हैं।`, `${mon(l, m)} ${y} ਵਿੱਚ ${len} ਦਿਨ = 4 ਹਫ਼ਤੇ + ${len - 28} ਦਿਨ, ਇਸ ਲਈ ਹਰ ਦਿਨ 4 ਵਾਰ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ${len - 28} ਦਿਨ ਪੰਜਵੀਂ ਵਾਰ ਆਉਂਦੇ ਹਨ।`),
      t(l, `${wdPlural(l, target)} fall on ${joinList(dates.map(String), l)}: ${count} in all.`, `${wd(l, target)} इन तारीखों पर पड़ता है: ${joinList(dates.map(String), l)}, कुल ${count}।`, `${wd(l, target)} ਇਨ੍ਹਾਂ ਤਾਰੀਖਾਂ ਨੂੰ ਆਉਂਦਾ ਹੈ: ${joinList(dates.map(String), l)}, ਕੁੱਲ ${count}।`),
    ],
    facts: { type: "count-weekday-month", y, m, target, ans: count },
  };
};

// ---------------------------------------------------------------- QL-032 and QL-034 (weekday sets)
const setKey = (ws: readonly number[]) => [...ws].map(mod7).sort((p, q) => p - q).join(",");
const showSet = (l: L, key: string) => {
  if (key === "") return t(l, "No day occurs five times", "कोई भी दिन पाँच बार नहीं आता", "ਕੋਈ ਵੀ ਦਿਨ ਪੰਜ ਵਾਰ ਨਹੀਂ ਆਉਂਦਾ");
  const xs = key.split(",").map(Number);
  const start = xs.findIndex((v) => !xs.includes(mod7(v - 1)));
  const ordered = start > 0 ? [...xs.slice(start), ...xs.slice(0, start)] : xs;
  return joinList(ordered.map((v) => wd(l, v)), l);
};
const runFrom = (start: number, k: number) => Array.from({ length: k }, (_, i) => mod7(start + i));
export const ql032: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Easy" ? R.pick([1, 3, 5, 7, 8, 10, 12]) : diff === "Medium" ? R.pick([4, 6, 9, 11]) : 2;
  const yy = diff === "Hard" && !isLeap(y) && R.chance(0.7) ? R.pick([1996, 2004, 2008, 2012, 2016, 2020, 2024]) : y;
  const len = monthLength(yy, m);
  const first = weekday(date(yy, m, 1));
  const extra = len - 28;
  const ans = setKey(runFrom(first, extra));
  const candidates = [setKey(runFrom(first + 1, extra)), setKey(runFrom(first - 1, extra)), setKey(runFrom(first, extra + 1)), extra > 1 ? setKey(runFrom(first, extra - 1)) : setKey(runFrom(first + 2, 1)), setKey(runFrom(first + 2, extra || 1)), setKey(runFrom(first + 3, extra || 1)), "", setKey(runFrom(first, 1)), setKey(runFrom(first - 1, 1)), setKey(runFrom(first, 2))];
  const useLast = diff === "Hard";
  const anchor = useLast ? date(yy, m, len) : date(yy, m, 1);
  const w = weekday(anchor);
  return {
    kind: "TEXT",
    answer: ans,
    wrong: candidates.filter((v) => v !== ans),
    show: (l, v) => showSet(l, String(v)),
    stem: (l) => `${knownOn(l, anchor, w)} ${t(l, `Which day or days of the week occurred five times in ${mon(l, m)} ${yy}?`, `${mon(l, m)} ${yy} में सप्ताह का कौन-सा दिन या कौन-से दिन पाँच बार आए?`, `${mon(l, m)} ${yy} ਵਿੱਚ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਜਾਂ ਕਿਹੜੇ ਦਿਨ ਪੰਜ ਵਾਰ ਆਏ?`)}`,
    explain: (l) => [
      ...(useLast ? [t(l, `${mon(l, m)} ${yy} has ${len} days, so 1 ${mon(l, m)} is ${len - 1} days before the last day.`, `${mon(l, m)} ${yy} में ${len} दिन हैं, इसलिए 1 ${mon(l, m)} अंतिम दिन से ${len - 1} दिन पहले है।`, `${mon(l, m)} ${yy} ਵਿੱਚ ${len} ਦਿਨ ਹਨ, ਇਸ ਲਈ 1 ${mon(l, m)} ਆਖਰੀ ਦਿਨ ਤੋਂ ${len - 1} ਦਿਨ ਪਹਿਲਾਂ ਹੈ।`), weeksLine(l, len - 1), moveLine(l, w, (len - 1) % 7, -1)] : []),
      extra === 0
        ? t(l, `${len} days are exactly 4 weeks, so every day comes exactly 4 times.`, `${len} दिन ठीक 4 सप्ताह हैं, इसलिए हर दिन ठीक 4 बार आता है।`, `${len} ਦਿਨ ਠੀਕ 4 ਹਫ਼ਤੇ ਹਨ, ਇਸ ਲਈ ਹਰ ਦਿਨ ਠੀਕ 4 ਵਾਰ ਆਉਂਦਾ ਹੈ।`)
        : extra === 1
          ? t(l, `${useLast ? "" : `${mon(l, m)} ${yy} has `}${len} days = 4 weeks + 1 day. Every day comes 4 times, and the 1 extra day is the 1st of the month, a ${wd(l, first)}, which comes a 5th time.`, `${useLast ? "" : `${mon(l, m)} ${yy} में `}${len} दिन = 4 सप्ताह + 1 दिन। हर दिन 4 बार आता है, और 1 अतिरिक्त दिन महीने की 1 तारीख (${wd(l, first)}) है, जो पाँचवीं बार आता है।`, `${useLast ? "" : `${mon(l, m)} ${yy} ਵਿੱਚ `}${len} ਦਿਨ = 4 ਹਫ਼ਤੇ + 1 ਦਿਨ। ਹਰ ਦਿਨ 4 ਵਾਰ ਆਉਂਦਾ ਹੈ, ਅਤੇ 1 ਵਾਧੂ ਦਿਨ ਮਹੀਨੇ ਦੀ 1 ਤਾਰੀਖ (${wd(l, first)}) ਹੈ, ਜੋ ਪੰਜਵੀਂ ਵਾਰ ਆਉਂਦਾ ਹੈ।`)
          : t(l, `${useLast ? "" : `${mon(l, m)} ${yy} has `}${len} days = 4 weeks + ${extra} days. Every day comes 4 times, and the ${extra} extra days are the first ${extra} days of the month, ${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)}, which come a 5th time.`, `${useLast ? "" : `${mon(l, m)} ${yy} में `}${len} दिन = 4 सप्ताह + ${extra} दिन। हर दिन 4 बार आता है, और ${extra} अतिरिक्त दिन महीने के पहले ${extra} दिन (${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)}) हैं, जो पाँचवीं बार आते हैं।`, `${useLast ? "" : `${mon(l, m)} ${yy} ਵਿੱਚ `}${len} ਦਿਨ = 4 ਹਫ਼ਤੇ + ${extra} ਦਿਨ। ਹਰ ਦਿਨ 4 ਵਾਰ ਆਉਂਦਾ ਹੈ, ਅਤੇ ${extra} ਵਾਧੂ ਦਿਨ ਮਹੀਨੇ ਦੇ ਪਹਿਲੇ ${extra} ਦਿਨ (${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)}) ਹਨ, ਜੋ ਪੰਜਵੀਂ ਵਾਰ ਆਉਂਦੇ ਹਨ।`),
    ],
    facts: { type: "five-times", y: yy, m, ans },
  };
};
export const ql034: Builder = (R, diff) => {
  let y: number;
  do y = R.int(1996, 2025); while ((diff === "Easy" && isLeap(y)) || (diff !== "Easy" && !isLeap(y)));
  const useLast = diff === "Hard";
  const first = weekday(date(y, 1, 1));
  const extra = yearLength(y) - 364;
  const ans = setKey(runFrom(first, extra));
  const candidates = [setKey(runFrom(first, extra === 1 ? 2 : 1)), setKey(runFrom(first + 1, extra)), setKey(runFrom(first - 1, extra)), setKey(runFrom(first + 1, extra === 1 ? 2 : 1)), setKey(runFrom(first + 3, extra)), setKey(runFrom(first, 3))];
  const anchor = useLast ? date(y, 12, 31) : date(y, 1, 1);
  const w = weekday(anchor);
  return {
    kind: "TEXT",
    answer: ans,
    wrong: candidates.filter((v) => v !== ans),
    show: (l, v) => showSet(l, String(v)),
    stem: (l) => `${knownOn(l, anchor, w)} ${t(l, `Which day or days of the week occurred 53 times in ${y}?`, `${y} में सप्ताह का कौन-सा दिन या कौन-से दिन 53 बार आए?`, `${y} ਵਿੱਚ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਜਾਂ ਕਿਹੜੇ ਦਿਨ 53 ਵਾਰ ਆਏ?`)}`,
    explain: (l) => [
      t(l, `${y} has ${yearLength(y)} days = 52 weeks + ${days(l, extra)}.`, `${y} में ${yearLength(y)} दिन = 52 सप्ताह + ${extra} दिन।`, `${y} ਵਿੱਚ ${yearLength(y)} ਦਿਨ = 52 ਹਫ਼ਤੇ + ${extra} ਦਿਨ।`),
      ...(useLast ? [t(l, `So 1 January ${y} is ${yearLength(y) - 1} days before 31 December.`, `इसलिए 1 जनवरी ${y}, 31 दिसंबर से ${yearLength(y) - 1} दिन पहले है।`, `ਇਸ ਲਈ 1 ਜਨਵਰੀ ${y}, 31 ਦਸੰਬਰ ਤੋਂ ${yearLength(y) - 1} ਦਿਨ ਪਹਿਲਾਂ ਹੈ।`), weeksLine(l, yearLength(y) - 1), moveLine(l, w, (yearLength(y) - 1) % 7, -1)] : []),
      extra === 1
        ? t(l, `Every day comes 52 times. The 1 extra day is 1 January, a ${wd(l, first)}, so ${wd(l, first)} comes 53 times.`, `हर दिन 52 बार आता है। 1 अतिरिक्त दिन 1 जनवरी (${wd(l, first)}) है, इसलिए ${wd(l, first)} 53 बार आता है।`, `ਹਰ ਦਿਨ 52 ਵਾਰ ਆਉਂਦਾ ਹੈ। 1 ਵਾਧੂ ਦਿਨ 1 ਜਨਵਰੀ (${wd(l, first)}) ਹੈ, ਇਸ ਲਈ ${wd(l, first)} 53 ਵਾਰ ਆਉਂਦਾ ਹੈ।`)
        : t(l, `Every day comes 52 times. The 2 extra days are 1 and 2 January, ${joinList(runFrom(first, 2).map((v) => wd(l, v)), l)}, so these two days come 53 times.`, `हर दिन 52 बार आता है। 2 अतिरिक्त दिन 1 और 2 जनवरी (${joinList(runFrom(first, 2).map((v) => wd(l, v)), l)}) हैं, इसलिए ये दोनों दिन 53 बार आते हैं।`, `ਹਰ ਦਿਨ 52 ਵਾਰ ਆਉਂਦਾ ਹੈ। 2 ਵਾਧੂ ਦਿਨ 1 ਅਤੇ 2 ਜਨਵਰੀ (${joinList(runFrom(first, 2).map((v) => wd(l, v)), l)}) ਹਨ, ਇਸ ਲਈ ਇਹ ਦੋਵੇਂ ਦਿਨ 53 ਵਾਰ ਆਉਂਦੇ ਹਨ।`),
    ],
    facts: { type: "fifty-three", y, ans },
  };
};

// ---------------------------------------------------------------- QL-033
export const ql033: Builder = (R, diff) => {
  let y: number;
  do y = R.int(1996, 2025); while ((diff === "Easy" && isLeap(y)) || (diff !== "Easy" && !isLeap(y)));
  const first = weekday(date(y, 1, 1));
  const extra = yearLength(y) - 364;
  const target = diff === "Easy" ? first : diff === "Medium" ? mod7(first + R.int(0, 1)) : mod7(first + R.int(1, 6));
  const ans = runFrom(first, extra).includes(target) ? 53 : 52;
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [ans === 53 ? 52 : 53, 54, 51, 50], 48),
    stem: (l) => `${knownOn(l, date(y, 1, 1), first)} ${t(l, `How many ${wdPlural(l, target)} were there in ${y}?`, `${y} में कितने ${wd(l, target)} थे?`, `${y} ਵਿੱਚ ਕਿੰਨੇ ${wd(l, target)} ਸਨ?`)}`,
    explain: (l) => [
      t(l, `${y} has ${yearLength(y)} days = 52 weeks + ${days(l, extra)}, so every day of the week comes 52 times.`, `${y} में ${yearLength(y)} दिन = 52 सप्ताह + ${extra} दिन, इसलिए सप्ताह का हर दिन 52 बार आता है।`, `${y} ਵਿੱਚ ${yearLength(y)} ਦਿਨ = 52 ਹਫ਼ਤੇ + ${extra} ਦਿਨ, ਇਸ ਲਈ ਹਫ਼ਤੇ ਦਾ ਹਰ ਦਿਨ 52 ਵਾਰ ਆਉਂਦਾ ਹੈ।`),
      t(l, `The extra day${extra === 1 ? " is" : "s are"} ${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)}, ${ans === 53 ? `so ${wd(l, target)} comes once more: 53.` : `which ${extra === 1 ? "is not" : "do not include"} ${wd(l, target)}, so it stays at 52.`}`, `अतिरिक्त दिन ${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)} ${extra === 1 ? "है" : "हैं"}, ${ans === 53 ? `इसलिए ${wd(l, target)} एक बार और आता है: 53।` : `जिनमें ${wd(l, target)} नहीं है, इसलिए 52 ही रहेंगे।`}`, `ਵਾਧੂ ਦਿਨ ${joinList(runFrom(first, extra).map((v) => wd(l, v)), l)} ${extra === 1 ? "ਹੈ" : "ਹਨ"}, ${ans === 53 ? `ਇਸ ਲਈ ${wd(l, target)} ਇੱਕ ਵਾਰ ਹੋਰ ਆਉਂਦਾ ਹੈ: 53।` : `ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${wd(l, target)} ਨਹੀਂ ਹੈ, ਇਸ ਲਈ 52 ਹੀ ਰਹਿਣਗੇ।`}`),
    ],
    facts: { type: "count-weekday-year", y, target, ans },
  };
};

// ---------------------------------------------------------------- QL-035
export const ql035: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const a = date(y, R.int(1, 9), R.int(1, 28));
  const span = diff === "Easy" ? R.int(15, 30) : diff === "Medium" ? R.int(40, 90) : R.int(100, 200);
  const b = addDays(a, span);
  const w = weekday(a);
  const target = diff === "Easy" ? w : mod7(w + R.int(1, 6));
  const n = span + 1;
  const q = Math.floor(n / 7);
  const r = n % 7;
  const tail = runFrom(w, r);
  const ans = q + (tail.includes(target) ? 1 : 0);
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [tail.includes(target) ? q : q + 1, ans + 1, ans - 1, Math.floor(span / 7)], 1),
    stem: (l) => `${knownOn(l, a, w)} ${t(l, `How many ${wdPlural(l, target)} are there from ${fmtDate(l, a)} to ${fmtDate(l, b)}, both dates included?`, `${fmtDate(l, a)} से ${fmtDate(l, b)} तक (दोनों तिथियाँ शामिल) कितने ${wd(l, target)} हैं?`, `${fmtDate(l, a)} ਤੋਂ ${fmtDate(l, b)} ਤੱਕ (ਦੋਵੇਂ ਤਾਰੀਖਾਂ ਸ਼ਾਮਲ) ਕਿੰਨੇ ${wd(l, target)} ਹਨ?`)}`,
    explain: (l) => [
      t(l, `Counting both dates, the period has ${span} + 1 = ${n} days.`, `दोनों तिथियाँ गिनने पर अवधि में ${span} + 1 = ${n} दिन हैं।`, `ਦੋਵੇਂ ਤਾਰੀਖਾਂ ਗਿਣਨ ਤੇ ਸਮੇਂ ਵਿੱਚ ${span} + 1 = ${n} ਦਿਨ ਹਨ।`),
      weeksLine(l, n),
      t(l, `Each full week has one ${wd(l, target)}: ${q}.`, `हर पूरे सप्ताह में एक ${wd(l, target)}: ${q}।`, `ਹਰ ਪੂਰੇ ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ${wd(l, target)}: ${q}।`),
      r === 0
        ? t(l, `No days are left over, so the count stays ${q}.`, `कोई दिन नहीं बचता, इसलिए गिनती ${q} ही रहती है।`, `ਕੋਈ ਦਿਨ ਨਹੀਂ ਬਚਦਾ, ਇਸ ਲਈ ਗਿਣਤੀ ${q} ਹੀ ਰਹਿੰਦੀ ਹੈ।`)
        : t(l, `The ${r} leftover day${r === 1 ? " is" : "s are"} ${joinList(tail.map((v) => wd(l, v)), l)}${tail.includes(target) ? `, which includes ${wd(l, target)}: ${q} + 1 = ${ans}` : `, with no ${wd(l, target)}, so the count stays ${ans}`}.`, `बचे ${r} दिन ${joinList(tail.map((v) => wd(l, v)), l)} हैं${tail.includes(target) ? `, जिनमें ${wd(l, target)} है: ${q} + 1 = ${ans}` : `, जिनमें ${wd(l, target)} नहीं है, इसलिए गिनती ${ans} ही रहेगी`}।`, `ਬਚੇ ${r} ਦਿਨ ${joinList(tail.map((v) => wd(l, v)), l)} ਹਨ${tail.includes(target) ? `, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${wd(l, target)} ਹੈ: ${q} + 1 = ${ans}` : `, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${wd(l, target)} ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਗਿਣਤੀ ${ans} ਹੀ ਰਹੇਗੀ`}।`),
    ],
    facts: { type: "count-weekday-range", a, w, b, target, ans },
  };
};

// ---------------------------------------------------------------- QL-036
export const ql036: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Hard" ? 2 : R.int(1, 12);
  const len = monthLength(y, m);
  const target = R.int(0, 6);
  const anchor = diff === "Easy" ? date(y, m, 1) : date(y, m, R.int(8, 20));
  const w = weekday(anchor);
  const firstHit = ((target - weekday(date(y, m, 1)) + 7) % 7) + 1;
  const list = (start: number, limit: number) => {
    const out: number[] = [];
    for (let d = start; d <= limit; d += 7) if (d >= 1) out.push(d);
    return out.join(", ");
  };
  const ans = list(firstHit, len);
  const shifted = (k: number) => list(((firstHit - 1 + k + 7) % 7) + 1, len);
  const five = firstHit + 28 <= len;
  const cands = [shifted(1), shifted(-1), ...(five ? [list(firstHit, firstHit + 21), list(firstHit + 7, len)] : []), shifted(2), shifted(-2), shifted(3)];
  return {
    kind: "TEXT",
    answer: ans,
    wrong: cands.filter((v) => v !== ans),
    show: (_l, v) => String(v),
    stem: (l) => `${knownOn(l, anchor, w)} ${t(l, `On which dates of ${mon(l, m)} ${y} did ${wdPlural(l, target)} fall?`, `${mon(l, m)} ${y} में ${wd(l, target)} किन तारीखों को पड़ा?`, `${mon(l, m)} ${y} ਵਿੱਚ ${wd(l, target)} ਕਿਹੜੀਆਂ ਤਾਰੀਖਾਂ ਨੂੰ ਆਇਆ?`)}`,
    explain: (l) => {
      const lines: string[] = [];
      const near = anchor.d + mod7(target - w);
      const startD = ((near - 1) % 7) + 1;
      if (anchor.d === 1) lines.push(moveLine(l, w, mod7(target - w), 1), t(l, `So the first ${wd(l, target)} of ${mon(l, m)} was the ${ordinal("en", firstHit)}.`, `अतः ${mon(l, m)} का पहला ${wd(l, target)} ${firstHit} तारीख को था।`, `ਇਸ ਲਈ ${mon(l, m)} ਦਾ ਪਹਿਲਾ ${wd(l, target)} ${firstHit} ਤਾਰੀਖ ਨੂੰ ਸੀ।`));
      else lines.push(t(l, `From the ${ordinal("en", anchor.d)} (${wd(l, w)}), the next ${wd(l, target)} is the ${ordinal("en", near)}.`, `${anchor.d} तारीख (${wd(l, w)}) के बाद अगला ${wd(l, target)} ${near} तारीख को है।`, `${anchor.d} ਤਾਰੀਖ (${wd(l, w)}) ਤੋਂ ਬਾਅਦ ਅਗਲਾ ${wd(l, target)} ${near} ਤਾਰੀਖ ਨੂੰ ਹੈ।`));
      lines.push(t(l, `Going 7 days at a time in both directions within the ${len} days of ${mon(l, m)} gives ${ans}.`, `${mon(l, m)} के ${len} दिनों के भीतर दोनों ओर 7-7 दिन चलने पर तारीखें मिलती हैं: ${ans}।`, `${mon(l, m)} ਦੇ ${len} ਦਿਨਾਂ ਵਿੱਚ ਦੋਵੇਂ ਪਾਸੇ 7-7 ਦਿਨ ਚੱਲਣ ਤੇ ਤਾਰੀਖਾਂ ਮਿਲਦੀਆਂ ਹਨ: ${ans}।`));
      void startD;
      return lines;
    },
    facts: { type: "weekday-dates", y, m, target, ans },
  };
};

export { nth };
