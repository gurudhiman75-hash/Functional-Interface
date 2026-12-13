// CAL-001 exam-v2 question types CAL-QL-001 to CAL-QL-016:
// weekday shifts, dated gaps, leap days, absolute dates and year-to-year moves.
import {
  addDays,
  date,
  dayOfYear,
  diffDays,
  fmtDate,
  fromSerial,
  isLeap,
  mod7,
  mon,
  monthLength,
  ordinal,
  randomDate,
  serial,
  t,
  wd,
  weekday,
  type D,
  type L,
  type R,
} from "./cal2-core.ts";
import {
  askOn,
  dateWeekdayLines,
  days,
  gapLines,
  knownOn,
  leapRule,
  moveLine,
  oddDayMethod,
  repeatRule,
  weeksLine,
  yearSpanLines,
  yearOddRule,
} from "./cal2-lines.ts";
import { wrongNumbers, wrongWeekdays, type Builder, type Plan } from "./cal2-plan.ts";

const nonZero7 = (R: R, lo: number, hi: number) => {
  let n = R.int(lo, hi);
  if (n % 7 === 0) n += R.pick([1, -1, 2, 3]);
  return n;
};
const LEAP_YEARS = [1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024] as const;
const pastYear = (R: R) => R.int(1996, 2025);
const ordinaryYear = (R: R) => {
  let y = pastYear(R);
  while (isLeap(y)) y = pastYear(R);
  return y;
};
/** A date in the stated months of year y, keeping the day valid. */
const dateIn = (R: R, y: number, m: number, lo = 1, hi = 31) => date(y, m, R.int(lo, Math.min(hi, monthLength(y, m))));

// ---------------------------------------------------------------- QL-001
export const ql001: Builder = (R, diff) => {
  const w = R.int(0, 6);
  if (diff === "Hard") {
    const n = nonZero7(R, 60, 400);
    const r = n % 7;
    const future = R.chance(0.5);
    const ans = mod7(future ? w - r : w + r);
    return {
      kind: "WEEKDAY",
      answer: ans,
      wrong: wrongWeekdays(ans, [mod7(future ? w + r : w - r), ans + 1, ans - 1, w]),
      stem: (l) =>
        future
          ? t(l, `${n} days from today will be a ${wd(l, w)}. What day of the week is it today?`, `आज से ${n} दिन बाद ${wd(l, w)} होगा। आज सप्ताह का कौन-सा दिन है?`, `ਅੱਜ ਤੋਂ ${n} ਦਿਨਾਂ ਬਾਅਦ ${wd(l, w)} ਹੋਵੇਗਾ। ਅੱਜ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਹੈ?`)
          : t(l, `${n} days ago it was a ${wd(l, w)}. What day of the week is it today?`, `${n} दिन पहले ${wd(l, w)} था। आज सप्ताह का कौन-सा दिन है?`, `${n} ਦਿਨ ਪਹਿਲਾਂ ${wd(l, w)} ਸੀ। ਅੱਜ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਹੈ?`),
      explain: (l) => [
        weeksLine(l, n),
        future
          ? t(l, `Today is ${days(l, r)} before ${wd(l, w)}, so count back.`, `आज, ${wd(l, w)} से ${r} दिन पहले है, इसलिए पीछे गिनें।`, `ਅੱਜ, ${wd(l, w)} ਤੋਂ ${r} ਦਿਨ ਪਹਿਲਾਂ ਹੈ, ਇਸ ਲਈ ਪਿੱਛੇ ਗਿਣੋ।`)
          : t(l, `Today is ${days(l, r)} after ${wd(l, w)}, so count forward.`, `आज, ${wd(l, w)} से ${r} दिन बाद है, इसलिए आगे गिनें।`, `ਅੱਜ, ${wd(l, w)} ਤੋਂ ${r} ਦਿਨ ਬਾਅਦ ਹੈ, ਇਸ ਲਈ ਅੱਗੇ ਗਿਣੋ।`),
        moveLine(l, w, r, future ? -1 : 1),
      ],
      facts: { type: "shift-recover", w, n, future, ans },
    };
  }
  const back = diff === "Medium" && R.chance(0.5);
  const n = diff === "Easy" ? nonZero7(R, 9, 30) : nonZero7(R, 40, 250);
  const r = n % 7;
  const ans = mod7(back ? w - r : w + r);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(back ? w + r : w - r), ans + 1, ans - 1, w]),
    stem: (l) =>
      back
        ? t(l, `Today is ${wd(l, w)}. What day of the week was it ${n} days ago?`, `आज ${wd(l, w)} है। ${n} दिन पहले सप्ताह का कौन-सा दिन था?`, `ਅੱਜ ${wd(l, w)} ਹੈ। ${n} ਦਿਨ ਪਹਿਲਾਂ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`)
        : t(l, `Today is ${wd(l, w)}. What day of the week will it be after ${n} days?`, `आज ${wd(l, w)} है। ${n} दिन बाद सप्ताह का कौन-सा दिन होगा?`, `ਅੱਜ ${wd(l, w)} ਹੈ। ${n} ਦਿਨਾਂ ਬਾਅਦ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਹੋਵੇਗਾ?`),
    explain: (l) => [repeatRule(l), weeksLine(l, n), moveLine(l, w, r, back ? -1 : 1)],
    facts: { type: "shift", w, n, back, ans },
  };
};

// ---------------------------------------------------------------- QL-002
export const ql002: Builder = (R, diff) => {
  const w = R.int(0, 6);
  const target = mod7(w + R.int(1, 6));
  const step = mod7(target - w); // 1..6
  if (diff === "Easy") {
    const ans = step;
    return {
      kind: "COUNT",
      answer: ans,
      wrong: wrongNumbers(ans, [7 - step, step + 1, step - 1, step + 7], 1),
      stem: (l) => t(l, `Today is ${wd(l, w)}. After how many days will it next be a ${wd(l, target)}?`, `आज ${wd(l, w)} है। कितने दिन बाद अगला ${wd(l, target)} आएगा?`, `ਅੱਜ ${wd(l, w)} ਹੈ। ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਅਗਲਾ ${wd(l, target)} ਆਵੇਗਾ?`),
      explain: (l) => [moveLine(l, w, step, 1), t(l, `That is ${days(l, step)}.`, `यानी ${step} दिन।`, `ਯਾਨੀ ${step} ਦਿਨ।`)],
      facts: { type: "next", w, target, ans },
    };
  }
  const k = diff === "Medium" ? R.int(20, 45) : R.int(90, 220);
  // least n > k with w + n ≡ target
  let ans = k + 1;
  while (mod7(w + ans) !== target) ans++;
  const kr = k % 7;
  const onK = mod7(w + k);
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [ans - 7, ans + 7, ans + 1, ans - 1, k], k - 7),
    stem: (l) =>
      t(
        l,
        `Today is ${wd(l, w)}. A camp starts on the first ${wd(l, target)} that comes more than ${k} days from today. After how many days from today does the camp start?`,
        `आज ${wd(l, w)} है। एक शिविर आज से ${k} दिन से अधिक समय बाद आने वाले पहले ${wd(l, target)} को शुरू होगा। शिविर आज से कितने दिन बाद शुरू होगा?`,
        `ਅੱਜ ${wd(l, w)} ਹੈ। ਇੱਕ ਕੈਂਪ ਅੱਜ ਤੋਂ ${k} ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਸਮੇਂ ਬਾਅਦ ਆਉਣ ਵਾਲੇ ਪਹਿਲੇ ${wd(l, target)} ਨੂੰ ਸ਼ੁਰੂ ਹੋਵੇਗਾ। ਕੈਂਪ ਅੱਜ ਤੋਂ ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਸ਼ੁਰੂ ਹੋਵੇਗਾ?`,
      ),
    explain: (l) => [
      weeksLine(l, k),
      t(l, `So the ${ordinal("en", k)} day from today is a ${wd(l, onK)}.`, `इसलिए आज से ${k}वाँ दिन ${wd(l, onK)} है।`, `ਇਸ ਲਈ ਅੱਜ ਤੋਂ ${k}ਵਾਂ ਦਿਨ ${wd(l, onK)} ਹੈ।`),
      moveLine(l, onK, ans - k, 1),
      t(l, `Days from today = ${k} + ${ans - k} = ${ans}.`, `आज से दिन = ${k} + ${ans - k} = ${ans}।`, `ਅੱਜ ਤੋਂ ਦਿਨ = ${k} + ${ans - k} = ${ans}।`),
    ],
    facts: { type: "least-after", w, target, k, ans, kr },
  };
};

// ---------------------------------------------------------------- QL-003
export const ql003: Builder = (R, diff) => {
  const y = ordinaryYear(R);
  let a: D;
  let b: D;
  do {
    if (diff === "Easy") {
      const m = R.int(3, 11);
      a = dateIn(R, y, m, 1, 25);
      b = R.chance(0.5) ? dateIn(R, y, m, a.d + 3, 31) : dateIn(R, y, m + 1, 1, 28);
    } else if (diff === "Medium") {
      const m = R.int(3, 9);
      a = dateIn(R, y, m);
      b = dateIn(R, y, m + R.int(2, 3));
    } else {
      const m = R.int(5, 12);
      a = dateIn(R, y, m);
      b = dateIn(R, y, m - R.int(2, 3));
    }
  } while (diffDays(a, b) % 7 === 0 || diffDays(a, b) === 0);
  const w = weekday(a);
  const ans = weekday(b);
  const n = diffDays(a, b);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(n > 0 ? ans + 1 : ans - 1), mod7(w - (n % 7)), ans - 1, w]),
    stem: (l) => `${knownOn(l, a, w)} ${askOn(l, b)}`,
    explain: (l) => dateWeekdayLines(l, a, w, b),
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-004
const GAP_CONTEXTS = ["plain", "passport", "vacation", "parcel"] as const;
export const ql004: Builder = (R, diff) => {
  let a: D;
  let b: D;
  if (diff === "Easy") {
    const y = ordinaryYear(R);
    const m = R.int(3, 11);
    a = dateIn(R, y, m, 5, 28);
    b = dateIn(R, y, m + 1, 2, 28);
  } else if (diff === "Medium") {
    const y = ordinaryYear(R);
    const m = R.int(3, 8);
    a = dateIn(R, y, m);
    b = dateIn(R, y, m + R.int(2, 4));
  } else {
    const y = R.int(1999, 2024);
    a = dateIn(R, y, R.int(11, 12));
    b = dateIn(R, y + 1, R.int(2, 3));
  }
  const n = diffDays(a, b);
  const ctx = R.pick(GAP_CONTEXTS);
  const crossesFeb = a.y !== b.y || (a.m <= 2 && b.m >= 3);
  return {
    kind: "COUNT",
    answer: n,
    wrong: wrongNumbers(n, [n + 1, n - 1, crossesFeb ? n + (isLeap(b.y) ? -1 : 1) : n + 2, n - 2], 1),
    stem: (l) => {
      const A = fmtDate(l, a);
      const B = fmtDate(l, b);
      switch (ctx) {
        case "passport":
          return t(l, `Meera applied for a passport on ${A} and received it on ${B}. How many days did it take? (Do not count the day of applying.)`, `मीरा ने ${A} को पासपोर्ट के लिए आवेदन किया और उसे ${B} को पासपोर्ट मिला। इसमें कितने दिन लगे? (आवेदन वाले दिन को न गिनें।)`, `ਮੀਰਾ ਨੇ ${A} ਨੂੰ ਪਾਸਪੋਰਟ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਅਤੇ ਉਸ ਨੂੰ ${B} ਨੂੰ ਪਾਸਪੋਰਟ ਮਿਲਿਆ। ਇਸ ਵਿੱਚ ਕਿੰਨੇ ਦਿਨ ਲੱਗੇ? (ਅਰਜ਼ੀ ਵਾਲੇ ਦਿਨ ਨੂੰ ਨਾ ਗਿਣੋ।)`);
        case "vacation":
          return t(l, `A school closed for vacation after classes on ${A} and reopened on ${B}. After how many days did it reopen? (Do not count ${A}.)`, `एक स्कूल ${A} को कक्षाओं के बाद छुट्टियों के लिए बंद हुआ और ${B} को फिर खुला। वह कितने दिन बाद खुला? (${A} को न गिनें।)`, `ਇੱਕ ਸਕੂਲ ${A} ਨੂੰ ਕਲਾਸਾਂ ਤੋਂ ਬਾਅਦ ਛੁੱਟੀਆਂ ਲਈ ਬੰਦ ਹੋਇਆ ਅਤੇ ${B} ਨੂੰ ਮੁੜ ਖੁੱਲ੍ਹਿਆ। ਉਹ ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਖੁੱਲ੍ਹਿਆ? (${A} ਨੂੰ ਨਾ ਗਿਣੋ।)`);
        case "parcel":
          return t(l, `A parcel was posted on ${A} and delivered on ${B}. How many days did the delivery take? (Do not count the day it was posted.)`, `एक पार्सल ${A} को भेजा गया और ${B} को पहुँचा। पहुँचने में कितने दिन लगे? (भेजने वाले दिन को न गिनें।)`, `ਇੱਕ ਪਾਰਸਲ ${A} ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਅਤੇ ${B} ਨੂੰ ਪਹੁੰਚਿਆ। ਪਹੁੰਚਣ ਵਿੱਚ ਕਿੰਨੇ ਦਿਨ ਲੱਗੇ? (ਭੇਜਣ ਵਾਲੇ ਦਿਨ ਨੂੰ ਨਾ ਗਿਣੋ।)`);
        default:
          return t(l, `How many days are there from ${A} to ${B}, counting ${B} but not ${A}?`, `${A} से ${B} तक कितने दिन हैं, यदि ${B} को गिना जाए पर ${A} को नहीं?`, `${A} ਤੋਂ ${B} ਤੱਕ ਕਿੰਨੇ ਦਿਨ ਹਨ, ਜੇ ${B} ਨੂੰ ਗਿਣਿਆ ਜਾਵੇ ਪਰ ${A} ਨੂੰ ਨਹੀਂ?`);
      }
    },
    explain: (l) => gapLines(l, a, b),
    facts: { type: "gap", a, b, ans: n },
  };
};

// ---------------------------------------------------------------- QL-005
export const ql005: Builder = (R, diff) => {
  const y = diff === "Hard" ? R.pick(LEAP_YEARS.filter((v) => v !== 2000)) : ordinaryYear(R);
  let a: D;
  let k: number;
  let back = false;
  if (diff === "Easy") {
    a = dateIn(R, y, R.int(3, 11), 5, 28);
    k = R.int(10, 25);
  } else if (diff === "Medium") {
    a = dateIn(R, y, R.int(1, 2));
    k = R.int(40, 90);
  } else {
    back = true;
    a = dateIn(R, y, R.int(4, 5));
    k = R.int(70, 110);
  }
  const b = addDays(a, back ? -k : k);
  const sb = serial(b);
  const febWrong = serial(addDays(a, back ? -(k - 1) : k + (isLeap(y) ? -1 : 1)));
  return {
    kind: "DATE",
    answer: sb,
    wrong: wrongNumbers(sb, [sb + 1, sb - 1, febWrong, sb + 2, sb - 2]),
    stem: (l) =>
      back
        ? t(l, `Which date was ${k} days before ${fmtDate(l, a)}?`, `${fmtDate(l, a)} से ${k} दिन पहले कौन-सी तिथि थी?`, `${fmtDate(l, a)} ਤੋਂ ${k} ਦਿਨ ਪਹਿਲਾਂ ਕਿਹੜੀ ਤਾਰੀਖ ਸੀ?`)
        : t(l, `Which date was ${k} days after ${fmtDate(l, a)}?`, `${fmtDate(l, a)} से ${k} दिन बाद कौन-सी तिथि थी?`, `${fmtDate(l, a)} ਤੋਂ ${k} ਦਿਨ ਬਾਅਦ ਕਿਹੜੀ ਤਾਰੀਖ ਸੀ?`),
    explain: (l) => addDaysLines(l, a, k, back),
    facts: { type: "add", a, k, back, ans: b },
  };
};

/** Walk month by month while adding or subtracting k days. */
function addDaysLines(l: L, a: D, k: number, back: boolean): string[] {
  const lines: string[] = [];
  let left = k;
  if (!back) {
    let cur = a;
    const rest = monthLength(cur.y, cur.m) - cur.d;
    if (left <= rest) return [t(l, `${a.d} + ${k} = ${a.d + k}, which is still in ${mon(l, a.m)}.`, `${a.d} + ${k} = ${a.d + k}, जो अभी भी ${mon(l, a.m)} में है।`, `${a.d} + ${k} = ${a.d + k}, ਜੋ ਅਜੇ ਵੀ ${mon(l, a.m)} ਵਿੱਚ ਹੈ।`)];
    lines.push(t(l, `Days left in ${mon(l, a.m)} after the ${ordinal("en", a.d)}: ${monthLength(a.y, a.m)} − ${a.d} = ${rest}; ${days(l, left - rest)} still to go.`, `${a.d} ${mon(l, a.m)} के बाद ${mon(l, a.m)} में बचे दिन: ${monthLength(a.y, a.m)} − ${a.d} = ${rest}; अभी ${left - rest} दिन और।`, `${a.d} ${mon(l, a.m)} ਤੋਂ ਬਾਅਦ ${mon(l, a.m)} ਵਿੱਚ ਬਚੇ ਦਿਨ: ${monthLength(a.y, a.m)} − ${a.d} = ${rest}; ਅਜੇ ${left - rest} ਦਿਨ ਹੋਰ।`));
    left -= rest;
    cur = date(a.m === 12 ? a.y + 1 : a.y, a.m === 12 ? 1 : a.m + 1, 1);
    while (left > monthLength(cur.y, cur.m)) {
      const len = monthLength(cur.y, cur.m);
      lines.push(t(l, `${mon(l, cur.m)} ${cur.y} has ${len} days; ${days(l, left - len)} still to go.`, `${mon(l, cur.m)} ${cur.y} में ${len} दिन हैं; अभी ${left - len} दिन और।`, `${mon(l, cur.m)} ${cur.y} ਵਿੱਚ ${len} ਦਿਨ ਹਨ; ਅਜੇ ${left - len} ਦਿਨ ਹੋਰ।`));
      left -= len;
      cur = date(cur.m === 12 ? cur.y + 1 : cur.y, cur.m === 12 ? 1 : cur.m + 1, 1);
    }
    const end = date(cur.y, cur.m, left);
    lines.push(t(l, `The remaining ${days(l, left)} take us to ${fmtDate(l, end)}.`, `बचे ${left} दिन हमें ${fmtDate(l, end)} तक ले जाते हैं।`, `ਬਾਕੀ ${left} ਦਿਨ ਸਾਨੂੰ ${fmtDate(l, end)} ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।`));
    return lines;
  }
  if (left < a.d) return [t(l, `${a.d} − ${k} = ${a.d - k}, which is still in ${mon(l, a.m)}.`, `${a.d} − ${k} = ${a.d - k}, जो अभी भी ${mon(l, a.m)} में है।`, `${a.d} − ${k} = ${a.d - k}, ਜੋ ਅਜੇ ਵੀ ${mon(l, a.m)} ਵਿੱਚ ਹੈ।`)];
  lines.push(t(l, `Going back ${a.d} days from ${fmtDate(l, a)} reaches the last day of the previous month; ${days(l, left - a.d)} still to go.`, `${fmtDate(l, a)} से ${a.d} दिन पीछे जाने पर पिछले महीने का अंतिम दिन आता है; अभी ${left - a.d} दिन और।`, `${fmtDate(l, a)} ਤੋਂ ${a.d} ਦਿਨ ਪਿੱਛੇ ਜਾਣ ਤੇ ਪਿਛਲੇ ਮਹੀਨੇ ਦਾ ਆਖਰੀ ਦਿਨ ਆਉਂਦਾ ਹੈ; ਅਜੇ ${left - a.d} ਦਿਨ ਹੋਰ।`));
  left -= a.d;
  let cur = date(a.m === 1 ? a.y - 1 : a.y, a.m === 1 ? 12 : a.m - 1, 1);
  while (left >= monthLength(cur.y, cur.m)) {
    const len = monthLength(cur.y, cur.m);
    lines.push(t(l, `${mon(l, cur.m)} ${cur.y} has ${len} days; ${days(l, left - len)} still to go.`, `${mon(l, cur.m)} ${cur.y} में ${len} दिन हैं; अभी ${left - len} दिन और।`, `${mon(l, cur.m)} ${cur.y} ਵਿੱਚ ${len} ਦਿਨ ਹਨ; ਅਜੇ ${left - len} ਦਿਨ ਹੋਰ।`));
    left -= len;
    cur = date(cur.m === 1 ? cur.y - 1 : cur.y, cur.m === 1 ? 12 : cur.m - 1, 1);
  }
  const len = monthLength(cur.y, cur.m);
  const end = date(cur.y, cur.m, len - left);
  lines.push(t(l, `From ${len} ${mon(l, cur.m)}, go back ${days(l, left)} more: ${len} − ${left} = ${len - left}, so the date is ${fmtDate(l, end)}.`, `${len} ${mon(l, cur.m)} से ${left} दिन और पीछे जाएँ: ${len} − ${left} = ${len - left}, इसलिए तिथि ${fmtDate(l, end)} है।`, `${len} ${mon(l, cur.m)} ਤੋਂ ${left} ਦਿਨ ਹੋਰ ਪਿੱਛੇ ਜਾਓ: ${len} − ${left} = ${len - left}, ਇਸ ਲਈ ਤਾਰੀਖ ${fmtDate(l, end)} ਹੈ।`));
  return lines;
}

// ---------------------------------------------------------------- QL-006
export const ql006: Builder = (R, diff) => {
  const y = R.pick(LEAP_YEARS);
  let a: D;
  let b: D;
  do {
    if (diff === "Easy") {
      a = date(y, 2, R.int(20, 27));
      b = date(y, 3, R.int(2, 8));
    } else if (diff === "Medium") {
      a = dateIn(R, y, R.int(1, 2), 1, 27);
      b = dateIn(R, y, R.int(3, 4));
    } else {
      a = dateIn(R, y, R.int(3, 5));
      b = dateIn(R, y, R.int(1, 2), 1, 28);
    }
  } while (diffDays(a, b) % 7 === 0);
  const w = weekday(a);
  const ans = weekday(b);
  const fwd = diffDays(a, b) > 0;
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(fwd ? ans - 1 : ans + 1), mod7(fwd ? ans + 1 : ans - 1), w]),
    stem: (l) => `${knownOn(l, a, w)} ${askOn(l, b)}`,
    explain: (l) => [t(l, `${y} is a leap year, so February ${y} has 29 days.`, `${y} लीप वर्ष है, इसलिए फ़रवरी ${y} में 29 दिन हैं।`, `${y} ਲੀਪ ਸਾਲ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ${y} ਵਿੱਚ 29 ਦਿਨ ਹਨ।`), ...dateWeekdayLines(l, a, w, b)],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-007
export const ql007: Builder = (R, diff) => {
  const y = R.pick(LEAP_YEARS);
  let a: D;
  let b: D;
  if (diff === "Easy") {
    a = date(y, 2, R.int(10, 26));
    b = date(y, 3, R.int(3, 20));
  } else if (diff === "Medium") {
    a = dateIn(R, y, 1);
    b = dateIn(R, y, R.int(3, 4));
  } else {
    a = dateIn(R, y - 1, R.int(10, 12));
    b = dateIn(R, y, R.int(3, 5));
  }
  const n = diffDays(a, b);
  return {
    kind: "COUNT",
    answer: n,
    wrong: wrongNumbers(n, [n - 1, n + 1, n - 2, n + 2], 1),
    stem: (l) => t(l, `How many days are there from ${fmtDate(l, a)} to ${fmtDate(l, b)}, counting ${fmtDate(l, b)} but not ${fmtDate(l, a)}?`, `${fmtDate(l, a)} से ${fmtDate(l, b)} तक कितने दिन हैं, यदि ${fmtDate(l, b)} को गिना जाए पर ${fmtDate(l, a)} को नहीं?`, `${fmtDate(l, a)} ਤੋਂ ${fmtDate(l, b)} ਤੱਕ ਕਿੰਨੇ ਦਿਨ ਹਨ, ਜੇ ${fmtDate(l, b)} ਨੂੰ ਗਿਣਿਆ ਜਾਵੇ ਪਰ ${fmtDate(l, a)} ਨੂੰ ਨਹੀਂ?`),
    explain: (l) => [t(l, `${y} is a leap year, so February ${y} has 29 days.`, `${y} लीप वर्ष है, इसलिए फ़रवरी ${y} में 29 दिन हैं।`, `${y} ਲੀਪ ਸਾਲ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ${y} ਵਿੱਚ 29 ਦਿਨ ਹਨ।`), ...gapLines(l, a, b)],
    facts: { type: "gap", a, b, ans: n },
  };
};

// ---------------------------------------------------------------- QL-008
export const ql008: Builder = (R, diff) => {
  const y = diff === "Easy" ? ordinaryYear(R) : R.chance(0.6) ? R.pick(LEAP_YEARS) : ordinaryYear(R);
  let a: D;
  let b: D;
  if (diff === "Easy") {
    const m = R.int(3, 12);
    a = dateIn(R, y, m, 1, 12);
    b = dateIn(R, y, m, a.d + 6, 31);
  } else {
    a = date(y, 2, R.int(10, 26));
    b = date(y, 3, R.int(2, 15));
  }
  const gap = diffDays(a, b);
  const mode = diff === "Hard" ? "strict" : "both";
  const ans = mode === "both" ? gap + 1 : gap - 1;
  const ctx = diff === "Hard" ? "plain" : R.pick(["fair", "camp", "plain"] as const);
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, mode === "both" ? [gap, gap + 2, isLeap(y) && a.m === 2 && b.m === 3 ? gap : gap + 1 + (isLeap(y) ? -1 : 1)] : [gap, gap + 1, gap - 2], 1),
    stem: (l) => {
      const A = fmtDate(l, a);
      const B = fmtDate(l, b);
      if (mode === "strict") return t(l, `How many days lie strictly between ${A} and ${B}, not counting either of these two dates?`, `${A} और ${B} के बीच कितने दिन हैं, यदि इन दोनों तिथियों को न गिना जाए?`, `${A} ਅਤੇ ${B} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਦਿਨ ਹਨ, ਜੇ ਇਨ੍ਹਾਂ ਦੋਵੇਂ ਤਾਰੀਖਾਂ ਨੂੰ ਨਾ ਗਿਣਿਆ ਜਾਵੇ?`);
      if (ctx === "fair") return t(l, `A book fair runs from ${A} to ${B}, both days included. For how many days does the fair run?`, `एक पुस्तक मेला ${A} से ${B} तक चलता है, दोनों दिन शामिल हैं। मेला कितने दिन चलता है?`, `ਇੱਕ ਕਿਤਾਬ ਮੇਲਾ ${A} ਤੋਂ ${B} ਤੱਕ ਚੱਲਦਾ ਹੈ, ਦੋਵੇਂ ਦਿਨ ਸ਼ਾਮਲ ਹਨ। ਮੇਲਾ ਕਿੰਨੇ ਦਿਨ ਚੱਲਦਾ ਹੈ?`);
      if (ctx === "camp") return t(l, `A training camp is held every day from ${A} to ${B}, both days included. On how many days is the camp held?`, `एक प्रशिक्षण शिविर ${A} से ${B} तक हर दिन लगता है, दोनों दिन शामिल हैं। शिविर कितने दिन लगता है?`, `ਇੱਕ ਸਿਖਲਾਈ ਕੈਂਪ ${A} ਤੋਂ ${B} ਤੱਕ ਹਰ ਦਿਨ ਲੱਗਦਾ ਹੈ, ਦੋਵੇਂ ਦਿਨ ਸ਼ਾਮਲ ਹਨ। ਕੈਂਪ ਕਿੰਨੇ ਦਿਨ ਲੱਗਦਾ ਹੈ?`);
      return t(l, `How many days are there from ${A} to ${B}, both dates included?`, `${A} से ${B} तक कितने दिन हैं, दोनों तिथियाँ शामिल करके?`, `${A} ਤੋਂ ${B} ਤੱਕ ਕਿੰਨੇ ਦਿਨ ਹਨ, ਦੋਵੇਂ ਤਾਰੀਖਾਂ ਸ਼ਾਮਲ ਕਰਕੇ?`);
    },
    explain: (l) => [
      ...(a.m === 2 ? [t(l, isLeap(y) ? `${y} is a leap year, so February has 29 days.` : `${y} is not a leap year, so February has 28 days.`, isLeap(y) ? `${y} लीप वर्ष है, इसलिए फ़रवरी में 29 दिन हैं।` : `${y} लीप वर्ष नहीं है, इसलिए फ़रवरी में 28 दिन हैं।`, isLeap(y) ? `${y} ਲੀਪ ਸਾਲ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 29 ਦਿਨ ਹਨ।` : `${y} ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 28 ਦਿਨ ਹਨ।`)] : []),
      ...gapLines(l, a, b),
      mode === "both"
        ? t(l, `This count leaves out the first day. Including both days: ${gap} + 1 = ${ans}.`, `इस गिनती में पहला दिन छूट जाता है। दोनों दिन शामिल करने पर: ${gap} + 1 = ${ans}।`, `ਇਸ ਗਿਣਤੀ ਵਿੱਚ ਪਹਿਲਾ ਦਿਨ ਛੁੱਟ ਜਾਂਦਾ ਹੈ। ਦੋਵੇਂ ਦਿਨ ਸ਼ਾਮਲ ਕਰਨ ਤੇ: ${gap} + 1 = ${ans}।`)
        : t(l, `This count includes the last date. Leaving it out too: ${gap} − 1 = ${ans}.`, `इस गिनती में अंतिम तिथि शामिल है। उसे भी हटाने पर: ${gap} − 1 = ${ans}।`, `ਇਸ ਗਿਣਤੀ ਵਿੱਚ ਆਖਰੀ ਤਾਰੀਖ ਸ਼ਾਮਲ ਹੈ। ਉਸ ਨੂੰ ਵੀ ਹਟਾਉਣ ਤੇ: ${gap} − 1 = ${ans}।`),
    ],
    facts: { type: "count-inclusive", a, b, mode, ans },
  };
};

// ---------------------------------------------------------------- QL-009
type Span = { a: D; b: D };
const spanHasLeapDay = (s: Span) => {
  for (let y = s.a.y; y <= s.b.y; y++) {
    if (!isLeap(y)) continue;
    const f = serial(date(y, 2, 29));
    if (f >= serial(s.a) && f <= serial(s.b)) return true;
  }
  return false;
};
export const ql009: Builder = (R, diff) => {
  const spans: Span[] = [];
  const key = (s: Span) => `${serial(s.a)}-${serial(s.b)}`;
  const mk = (y: number, m1: number, m2: number, y2 = y): Span => {
    const a = dateIn(R, y, m1, 1, 25);
    const b = dateIn(R, y2, m2, 1, 25);
    return { a, b };
  };
  const want = (s: Span, yes: boolean) => spanHasLeapDay(s) === yes && serial(s.b) > serial(s.a) && !spans.some((x) => key(x) === key(s));
  let answer: Span;
  if (diff === "Easy") {
    const y = R.pick([2008, 2012, 2016, 2020, 2024]);
    do answer = mk(y, 1, R.int(3, 5)); while (!want(answer, true));
    spans.push(answer);
    for (const yy of [y - 1, y + 1, y - 2, y + 2, y - 3]) {
      let s: Span;
      let guard = 0;
      do s = mk(yy, 1, R.int(3, 5)); while (!want(s, false) && ++guard < 50);
      if (want(s, false)) spans.push(s);
    }
  } else if (diff === "Medium") {
    const y = R.pick([2004, 2008, 2012, 2016, 2020]);
    do answer = mk(y - 1, R.int(9, 12), R.int(3, 4), y); while (!want(answer, true));
    spans.push(answer);
    const tries: Array<() => Span> = [
      () => mk(y, 3, R.int(6, 12)), // leap year but after 29 Feb
      () => mk(y, 1, 2), // ends before 29 Feb
      () => mk(y + 1, 1, R.int(3, 12)),
      () => mk(y - 2, R.int(9, 12), R.int(3, 4), y - 1),
      () => mk(y + 1, R.int(9, 12), R.int(3, 4), y + 2),
    ];
    for (const f of tries) {
      let s: Span;
      let guard = 0;
      do s = f(); while (!want(s, false) && ++guard < 50);
      if (want(s, false)) spans.push(s);
    }
  } else {
    const c = R.pick([1800, 1900, 2100]);
    // century year without 29 Feb, and a nearby leap year with it
    const leapY = c + 4;
    do answer = mk(leapY, 1, R.int(3, 6)); while (!want(answer, true));
    spans.push(answer);
    const tries: Array<() => Span> = [
      () => mk(c, 1, R.int(3, 12)),
      () => mk(c - 1, R.int(9, 12), R.int(3, 5), c),
      () => mk(c + 1, 1, R.int(3, 12)),
      () => mk(leapY, 3, R.int(6, 12)),
      () => mk(c + 2, 1, R.int(3, 12)),
    ];
    for (const f of tries) {
      let s: Span;
      let guard = 0;
      do s = f(); while (!want(s, false) && ++guard < 50);
      if (want(s, false)) spans.push(s);
    }
  }
  const showSpan = (l: L, s: Span) => t(l, `${fmtDate(l, s.a)} to ${fmtDate(l, s.b)}`, `${fmtDate(l, s.a)} से ${fmtDate(l, s.b)} तक`, `${fmtDate(l, s.a)} ਤੋਂ ${fmtDate(l, s.b)} ਤੱਕ`);
  const byKey = new Map(spans.map((s) => [key(s), s]));
  const centuryNote = diff === "Hard";
  return {
    kind: "TEXT",
    answer: key(answer),
    wrong: spans.slice(1).map(key),
    show: (l, v) => showSpan(l, byKey.get(String(v))!),
    stem: (l) => t(l, "Which of the following periods includes a 29 February?", "निम्नलिखित में से किस अवधि में 29 फ़रवरी आती है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਸਮੇਂ ਵਿੱਚ 29 ਫ਼ਰਵਰੀ ਆਉਂਦੀ ਹੈ?"),
    explain: (l, order) => [
      leapRule(l),
      ...(centuryNote ? [t(l, `So ${answer.a.y - 4} is not a leap year, but ${answer.a.y} is.`, `इसलिए ${answer.a.y - 4} लीप वर्ष नहीं है, पर ${answer.a.y} है।`, `ਇਸ ਲਈ ${answer.a.y - 4} ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ, ਪਰ ${answer.a.y} ਹੈ।`)] : []),
      t(l, `Only ${showSpan(l, answer)} contains 29 February ${leapYearIn(answer)}.`, `केवल ${showSpan(l, answer)} की अवधि में 29 फ़रवरी ${leapYearIn(answer)} आती है।`, `ਸਿਰਫ਼ ${showSpan(l, answer)} ਦੇ ਸਮੇਂ ਵਿੱਚ 29 ਫ਼ਰਵਰੀ ${leapYearIn(answer)} ਆਉਂਦੀ ਹੈ।`),
      t(l, "Each other period either falls in an ordinary year or does not cover the end of February of a leap year.", "बाकी हर अवधि या तो साधारण वर्ष में है या किसी लीप वर्ष के फ़रवरी के अंत को नहीं छूती।", "ਬਾਕੀ ਹਰ ਸਮਾਂ ਜਾਂ ਤਾਂ ਸਾਧਾਰਨ ਸਾਲ ਵਿੱਚ ਹੈ ਜਾਂ ਕਿਸੇ ਲੀਪ ਸਾਲ ਦੀ ਫ਼ਰਵਰੀ ਦੇ ਅੰਤ ਨੂੰ ਨਹੀਂ ਛੂੰਹਦਾ।"),
      ...(order.length ? [] : []),
    ],
    facts: { type: "span-leap", spans: spans.map((s) => ({ a: s.a, b: s.b })), answer: key(answer) },
  };
};
const leapYearIn = (s: Span) => {
  for (let y = s.a.y; y <= s.b.y; y++) if (isLeap(y) && serial(date(y, 2, 29)) >= serial(s.a) && serial(date(y, 2, 29)) <= serial(s.b)) return y;
  return 0;
};

// ---------------------------------------------------------------- QL-010
export const ql010: Builder = (R, diff) => {
  const y = diff === "Easy" ? R.int(2001, 2025) : diff === "Medium" ? R.int(1901, 1999) : R.pick([R.int(1701, 1799), R.int(1801, 1899), R.int(1601, 1699)]);
  const x = randomDate(R, y);
  const ans = weekday(x);
  const noCenturyRule = mod7(ans + (y > 1900 && y < 2000 ? 1 : 0) + (y > 1800 && y < 1900 ? 1 : 0) + (y > 1700 && y < 1800 ? 1 : 0));
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [noCenturyRule, ans + 1, ans - 1, ans + 2]),
    stem: (l) => askOn(l, x),
    explain: (l) => oddDayMethod(l, x).lines,
    facts: { type: "absolute", x, ans },
  };
};

// ---------------------------------------------------------------- QL-011
export const ql011: Builder = (R, diff) => {
  const y = diff === "Hard" ? R.pick(LEAP_YEARS) : ordinaryYear(R);
  const n = diff === "Easy" ? nonZero7(R, 20, 59) : nonZero7(R, 70, isLeap(y) ? 366 : 365);
  const first = date(y, 1, 1);
  const w = weekday(first);
  const day = addDays(first, n - 1);
  const ans = weekday(day);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [ans + 1, ans - 1, mod7(ans + (isLeap(y) && n > 59 ? -1 : 1))]),
    stem: (l) => t(l, `1 January ${y} was a ${wd(l, w)}. What day of the week was the ${ordinal("en", n)} day of ${y}?`, `1 जनवरी ${y} को ${wd(l, w)} था। ${y} का ${n}वाँ दिन सप्ताह का कौन-सा दिन था?`, `1 ਜਨਵਰੀ ${y} ਨੂੰ ${wd(l, w)} ਸੀ। ${y} ਦਾ ${n}ਵਾਂ ਦਿਨ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`),
    explain: (l) => [
      t(l, `The ${ordinal("en", n)} day is ${n} − 1 = ${n - 1} days after 1 January.`, `${n}वाँ दिन, 1 जनवरी से ${n} − 1 = ${n - 1} दिन बाद है।`, `${n}ਵਾਂ ਦਿਨ, 1 ਜਨਵਰੀ ਤੋਂ ${n} − 1 = ${n - 1} ਦਿਨ ਬਾਅਦ ਹੈ।`),
      weeksLine(l, n - 1),
      moveLine(l, w, (n - 1) % 7, 1),
    ],
    facts: { type: "nth-day", y, n, w, ans },
  };
};

// ---------------------------------------------------------------- QL-012
export const ql012: Builder = (R, diff) => {
  if (diff === "Hard") {
    const y = R.pick(LEAP_YEARS);
    const n = R.int(70, 300);
    const x = addDays(date(y, 1, 1), n - 1);
    const s = serial(x);
    return {
      kind: "DATE",
      answer: s,
      wrong: wrongNumbers(s, [s + 1, s - 1, s + 2, s - 2]),
      stem: (l) => t(l, `${y} was a leap year. Which date was the ${ordinal("en", n)} day of ${y}?`, `${y} एक लीप वर्ष था। ${y} का ${n}वाँ दिन कौन-सी तिथि थी?`, `${y} ਇੱਕ ਲੀਪ ਸਾਲ ਸੀ। ${y} ਦਾ ${n}ਵਾਂ ਦਿਨ ਕਿਹੜੀ ਤਾਰੀਖ ਸੀ?`),
      explain: (l) => dayOfYearLines(l, x, true),
      facts: { type: "nth-date", y, n, ans: x },
    };
  }
  const y = diff === "Easy" ? ordinaryYear(R) : R.pick(LEAP_YEARS);
  const x = dateIn(R, y, diff === "Easy" ? R.int(2, 5) : R.int(3, 10));
  const n = dayOfYear(x);
  return {
    kind: "COUNT",
    answer: n,
    wrong: wrongNumbers(n, [n - 1, n + 1, isLeap(y) ? n - 1 : n + 1, n + 2, n - 2], 1),
    stem: (l) => t(l, `Counting 1 January as the 1st day, which day of the year was ${fmtDate(l, x)}?`, `1 जनवरी को पहला दिन मानें, तो ${fmtDate(l, x)} वर्ष का कौन-सा दिन था?`, `1 ਜਨਵਰੀ ਨੂੰ ਪਹਿਲਾ ਦਿਨ ਮੰਨੋ, ਤਾਂ ${fmtDate(l, x)} ਸਾਲ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`),
    explain: (l) => dayOfYearLines(l, x, false),
    facts: { type: "day-of-year", x, ans: n },
  };
};
function dayOfYearLines(l: L, x: D, toDate: boolean): string[] {
  const parts: number[] = [];
  for (let m = 1; m < x.m; m++) parts.push(monthLength(x.y, m));
  const before = parts.reduce((s, v) => s + v, 0);
  const n = before + x.d;
  const lines = [
    t(l, `Days in the months before ${mon(l, x.m)}: ${parts.length > 1 ? `${parts.join(" + ")} = ` : ""}${before}${isLeap(x.y) && x.m > 2 ? " (February has 29 days)" : ""}.`, `${mon(l, x.m)} से पहले के महीनों के दिन: ${parts.length > 1 ? `${parts.join(" + ")} = ` : ""}${before}${isLeap(x.y) && x.m > 2 ? " (फ़रवरी में 29 दिन)" : ""}।`, `${mon(l, x.m)} ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮਹੀਨਿਆਂ ਦੇ ਦਿਨ: ${parts.length > 1 ? `${parts.join(" + ")} = ` : ""}${before}${isLeap(x.y) && x.m > 2 ? " (ਫ਼ਰਵਰੀ ਵਿੱਚ 29 ਦਿਨ)" : ""}।`),
  ];
  if (toDate) lines.push(t(l, `${n} − ${before} = ${x.d}, so it is the ${ordinal("en", x.d)} day of ${mon(l, x.m)}.`, `${n} − ${before} = ${x.d}, इसलिए यह ${mon(l, x.m)} का ${x.d}वाँ दिन है।`, `${n} − ${before} = ${x.d}, ਇਸ ਲਈ ਇਹ ${mon(l, x.m)} ਦਾ ${x.d}ਵਾਂ ਦਿਨ ਹੈ।`));
  else lines.push(t(l, `${before} + ${x.d} = ${n}.`, `${before} + ${x.d} = ${n}।`, `${before} + ${x.d} = ${n}।`));
  return lines;
}

// ---------------------------------------------------------------- QL-013
export const ql013: Builder = (R, diff) => {
  let a: D;
  let b: D;
  if (diff === "Easy") {
    let y = ordinaryYear(R);
    while (isLeap(y + 1)) y = ordinaryYear(R);
    a = randomDate(R, y, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    b = date(y + 1, a.m, a.d);
  } else if (diff === "Medium") {
    const ly = R.pick(LEAP_YEARS.filter((v) => v > 1996));
    // span contains 29 Feb ly: from a date after Feb in ly-1 or a date up to Feb in ly
    if (R.chance(0.5)) a = randomDate(R, ly - 1, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    else a = dateIn(R, ly, R.int(1, 2), 1, 28);
    b = date(a.y + 1, a.m, a.d);
  } else {
    const ly = R.pick(LEAP_YEARS.filter((v) => v > 1996));
    b = R.chance(0.5) ? randomDate(R, ly - 1, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) : dateIn(R, ly, R.int(1, 2), 1, 28);
    a = date(b.y + 1, b.m, b.d);
  }
  const w = weekday(a);
  const ans = weekday(b);
  const fwd = b.y > a.y;
  const leapIn = leapDaysCount(fwd ? a : b, fwd ? b : a);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(fwd ? w + (leapIn ? 1 : 2) : w - (leapIn ? 1 : 2)), mod7(fwd ? w - 1 : w + 1), w, ans + 1]),
    stem: (l) => `${knownOn(l, a, w)} ${askOn(l, b)}`,
    explain: (l) => yearSpanLines(l, a, b, w),
    facts: { type: "date-weekday", a, w, b, ans },
  };
};
const leapDaysCount = (a: D, b: D) => {
  let c = 0;
  for (let y = a.y; y <= b.y; y++) if (isLeap(y) && serial(date(y, 2, 29)) > serial(a) && serial(date(y, 2, 29)) <= serial(b)) c++;
  return c;
};

// ---------------------------------------------------------------- QL-014
export const ql014: Builder = (R, diff) => {
  const k = diff === "Easy" ? R.int(2, 4) : R.int(5, 12);
  const y0 = R.int(1995, 2025 - k);
  const x = randomDate(R, y0, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((m) => m !== 2));
  let a = x;
  let b = date(y0 + k, x.m, x.d);
  if (diff === "Hard") [a, b] = [b, a];
  const w = weekday(a);
  const ans = weekday(b);
  const fwd = b.y > a.y;
  const L = leapDaysCount(fwd ? a : b, fwd ? b : a);
  const allYears = mod7(fwd ? w + k : w - k);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [allYears, mod7(fwd ? w + k + L + 1 : w - k - L - 1), mod7(fwd ? w + k - L : w - k + L), ans + 1, ans - 1]),
    stem: (l) => `${knownOn(l, a, w)} ${askOn(l, b)}`,
    explain: (l) => yearSpanLines(l, a, b, w),
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-015
export const ql015: Builder = (R, diff) => {
  let y1: number;
  let y2: number;
  if (diff === "Easy") {
    y1 = R.int(2001, 2020);
    y2 = y1 + R.int(2, 4);
  } else if (diff === "Medium") {
    y1 = R.int(1995, 2012);
    y2 = y1 + R.int(6, 13);
  } else {
    const c = R.pick([1900, 2100, 1800]);
    y1 = c - R.int(2, 6);
    y2 = c + R.int(2, 7);
  }
  const back = diff !== "Easy" && R.chance(0.35);
  const a = date(back ? y2 : y1, 1, 1);
  const b = date(back ? y1 : y2, 1, 1);
  const w = weekday(a);
  const ans = weekday(b);
  const k = Math.abs(y2 - y1);
  const naiveLeaps = Math.floor((y2 - 1) / 4) - Math.floor((y1 - 1) / 4);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [mod7(back ? w - k - naiveLeaps : w + k + naiveLeaps), mod7(back ? w - k : w + k), ans + 1, ans - 1]),
    stem: (l) => `${knownOn(l, a, w)} ${askOn(l, b)}`,
    explain: (l) => [...(diff === "Hard" ? [leapRule(l)] : []), ...yearSpanLines(l, a, b, w)],
    facts: { type: "date-weekday", a, w, b, ans },
  };
};

// ---------------------------------------------------------------- QL-016
const nextSameWeekdayYear = (x: D) => {
  const w = weekday(x);
  for (let y = x.y + 1; y < x.y + 60; y++) {
    if (x.m === 2 && x.d === 29 && !isLeap(y)) continue;
    if (weekday(date(y, x.m, x.d)) === w) return y;
  }
  throw new Error("CAL-QL-016: no repeat within 60 years");
};
export const ql016: Builder = (R, diff) => {
  let x: D;
  if (diff === "Hard") x = date(R.pick([1996, 2004, 2008, 2012, 2016, 2020]), 2, 29);
  else {
    const y = R.int(1995, 2025);
    x = diff === "Easy" ? randomDate(R, isLeap(y) ? y + 1 : y, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) : randomDate(R, y);
    if (x.m === 2 && x.d === 29) x = date(x.y, 3, 1);
  }
  const w = weekday(x);
  const ans = nextSameWeekdayYear(x);
  const walk: Array<{ y: number; add: number; total: number }> = [];
  let total = 0;
  if (!(x.m === 2 && x.d === 29)) {
    for (let y = x.y + 1; y <= ans; y++) {
      const add = leapDaysCount(date(y - 1, x.m, x.d), date(y, x.m, x.d)) ? 2 : 1;
      total += add;
      walk.push({ y, add, total });
    }
  }
  return {
    kind: "YEAR",
    answer: ans,
    wrong: wrongNumbers(ans, x.m === 2 && x.d === 29 ? [x.y + 4, x.y + 24, x.y + 7, x.y + 12, x.y + 56] : [x.y + 7, x.y + 5, x.y + 6, x.y + 11, x.y + 28].filter((v) => v !== ans), x.y + 1),
    stem: (l) => t(l, `${fmtDate(l, x)} was a ${wd(l, w)}. In which year did ${fmtDate(l, x, false)} next fall on a ${wd(l, w)}?`, `${fmtDate(l, x)} को ${wd(l, w)} था। अगली बार ${fmtDate(l, x, false)} किस वर्ष ${wd(l, w)} को पड़ा?`, `${fmtDate(l, x)} ਨੂੰ ${wd(l, w)} ਸੀ। ਅਗਲੀ ਵਾਰ ${fmtDate(l, x, false)} ਕਿਸ ਸਾਲ ${wd(l, w)} ਨੂੰ ਆਇਆ?`),
    explain: (l) => {
      if (x.m === 2 && x.d === 29) {
        return [
          t(l, "29 February comes only in leap years, and from one 29 February to the next there are 4 years = 1461 days, which is 5 odd days.", "29 फ़रवरी केवल लीप वर्ष में आती है, और एक 29 फ़रवरी से अगली तक 4 वर्ष = 1461 दिन होते हैं, यानी 5 विषम दिन।", "29 ਫ਼ਰਵਰੀ ਸਿਰਫ਼ ਲੀਪ ਸਾਲ ਵਿੱਚ ਆਉਂਦੀ ਹੈ, ਅਤੇ ਇੱਕ 29 ਫ਼ਰਵਰੀ ਤੋਂ ਅਗਲੀ ਤੱਕ 4 ਸਾਲ = 1461 ਦਿਨ ਹੁੰਦੇ ਹਨ, ਯਾਨੀ 5 ਵਿਖਮ ਦਿਨ।"),
          t(l, "The odd days add up to 5, 10, 15, 20, 25, 30, 35; the first multiple of 7 is 35, after 7 leap years.", "विषम दिन 5, 10, 15, 20, 25, 30, 35 जुड़ते जाते हैं; 7 का पहला गुणज 35 है, यानी 7 लीप वर्षों बाद।", "ਵਿਖਮ ਦਿਨ 5, 10, 15, 20, 25, 30, 35 ਜੁੜਦੇ ਜਾਂਦੇ ਹਨ; 7 ਦਾ ਪਹਿਲਾ ਗੁਣਜ 35 ਹੈ, ਯਾਨੀ 7 ਲੀਪ ਸਾਲਾਂ ਬਾਅਦ।"),
          t(l, `7 × 4 = 28 years, so ${x.y} + 28 = ${ans}.`, `7 × 4 = 28 वर्ष, इसलिए ${x.y} + 28 = ${ans}।`, `7 × 4 = 28 ਸਾਲ, ਇਸ ਲਈ ${x.y} + 28 = ${ans}।`),
        ];
      }
      const steps = walk.map((s) => `${s.y}: +${s.add} → ${s.total}`).join(", ");
      return [
        t(l, `Each year moves the date forward by 1 day of the week, or by 2 if a 29 February comes in between. We need the running total to reach a multiple of 7.`, `हर वर्ष तिथि का दिन 1 आगे बढ़ता है, और बीच में 29 फ़रवरी आए तो 2। कुल योग 7 के गुणज तक पहुँचना चाहिए।`, `ਹਰ ਸਾਲ ਤਾਰੀਖ ਦਾ ਦਿਨ 1 ਅੱਗੇ ਵਧਦਾ ਹੈ, ਅਤੇ ਵਿਚਕਾਰ 29 ਫ਼ਰਵਰੀ ਆਵੇ ਤਾਂ 2। ਕੁੱਲ ਜੋੜ 7 ਦੇ ਗੁਣਜ ਤੱਕ ਪਹੁੰਚਣਾ ਚਾਹੀਦਾ ਹੈ।`),
        `${steps}.`.replace(/\.$/, l === "en" ? "." : "।"),
        t(l, `The total first becomes ${total}, a multiple of 7, in ${ans}.`, `कुल योग पहली बार ${ans} में ${total} होता है, जो 7 का गुणज है।`, `ਕੁੱਲ ਜੋੜ ਪਹਿਲੀ ਵਾਰ ${ans} ਵਿੱਚ ${total} ਹੁੰਦਾ ਹੈ, ਜੋ 7 ਦਾ ਗੁਣਜ ਹੈ।`),
      ];
    },
    facts: { type: "next-same-weekday-year", x, ans },
  };
};

export { fromSerial, yearOddRule };
export type { Plan };
