// Explanation lines shared by the CAL-001 exam-v2 question types, written the
// way a teacher explains on the board, in English, Hindi and Punjabi.
import {
  diffDays,
  isLeap as isLeapYear,
  joinList as joinListOf,
  serial as serialOf,
  stop as stopOf,
  fmtDate,
  mod7,
  mon,
  monthLength,
  ordinal,
  t,
  wd,
  type D,
  type L,
} from "./cal2-core.ts";

export const days = (l: L, n: number) => t(l, `${n} day${n === 1 ? "" : "s"}`, `${n} दिन`, `${n} ਦਿਨ`);

export const answerLine = (l: L, raw: string) => {
  const s = raw.replace(/[.।]$/u, "");
  return t(l, `So, the answer is ${s}.`, `अतः सही उत्तर है: ${s}।`, `ਇਸ ਲਈ ਸਹੀ ਉੱਤਰ ਹੈ: ${s}।`);
};

export const repeatRule = (l: L) =>
  t(
    l,
    "The days of the week repeat every 7 days, so only the days left over after full weeks matter.",
    "सप्ताह के दिन हर 7 दिन बाद दोहराते हैं, इसलिए पूरे सप्ताहों के बाद बचे दिन ही देखने होते हैं।",
    "ਹਫ਼ਤੇ ਦੇ ਦਿਨ ਹਰ 7 ਦਿਨਾਂ ਬਾਅਦ ਦੁਹਰਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਪੂਰੇ ਹਫ਼ਤਿਆਂ ਤੋਂ ਬਾਅਦ ਬਚੇ ਦਿਨ ਹੀ ਵੇਖਣੇ ਹਨ।",
  );

/** "65 days = 9 weeks + 2 days." */
export function weeksLine(l: L, n: number): string {
  const q = Math.floor(n / 7);
  const r = n % 7;
  if (q === 0) return t(l, `${n} is less than 7, so all ${n} days are extra days.`, `${n}, 7 से कम है, इसलिए सभी ${n} दिन अतिरिक्त हैं।`, `${n}, 7 ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ਸਾਰੇ ${n} ਦਿਨ ਵਾਧੂ ਹਨ।`);
  const wk = t(l, `${q} week${q === 1 ? "" : "s"}`, `${q} सप्ताह`, `${q} ${q === 1 ? "ਹਫ਼ਤਾ" : "ਹਫ਼ਤੇ"}`);
  return t(l, `${n} days = ${wk} + ${days(l, r)}.`, `${n} दिन = ${wk} + ${r} दिन।`, `${n} ਦਿਨ = ${wk} + ${r} ਦਿਨ।`);
}

/** "65 ÷ 7 leaves remainder 2." */
export const remLine = (l: L, n: number) =>
  t(l, `${n} ÷ 7 leaves remainder ${n % 7}.`, `${n} ÷ 7 का शेषफल ${n % 7} है।`, `${n} ÷ 7 ਦਾ ਬਾਕੀ ${n % 7} ਹੈ।`);

/** Weekday chain "Tuesday → Wednesday → Thursday" for r steps. */
export function chain(l: L, from: number, r: number, dir: 1 | -1): string {
  const out = [wd(l, from)];
  for (let i = 1; i <= r; i++) out.push(wd(l, from + dir * i));
  return out.join(" → ");
}

/** Count r days forward (dir 1) or back (dir -1) from a weekday. */
export function moveLine(l: L, from: number, r: number, dir: 1 | -1): string {
  const to = mod7(from + dir * r);
  if (r === 0) {
    return t(
      l,
      `No days are left over, so the day stays ${wd(l, from)}.`,
      `कोई दिन नहीं बचता, इसलिए दिन वही रहेगा: ${wd(l, from)}।`,
      `ਕੋਈ ਦਿਨ ਨਹੀਂ ਬਚਦਾ, ਇਸ ਲਈ ਦਿਨ ਉਹੀ ਰਹੇਗਾ: ${wd(l, from)}।`,
    );
  }
  const c = chain(l, from, r, dir);
  if (dir === 1) {
    return t(l, `Count ${days(l, r)} forward from ${wd(l, from)}: ${c}.`, `${wd(l, from)} से ${r} दिन आगे गिनें: ${c}।`, `${wd(l, from)} ਤੋਂ ${r} ਦਿਨ ਅੱਗੇ ਗਿਣੋ: ${c}।`);
  }
  void to;
  return t(l, `Count ${days(l, r)} back from ${wd(l, from)}: ${c}.`, `${wd(l, from)} से ${r} दिन पीछे गिनें: ${c}।`, `${wd(l, from)} ਤੋਂ ${r} ਦਿਨ ਪਿੱਛੇ ਗਿਣੋ: ${c}।`);
}

/** Month-by-month count of the days from a (not counted) to b (counted), a before b. */
export function gapLines(l: L, a: D, b: D): string[] {
  const total = diffDays(a, b);
  if (a.y === b.y && a.m === b.m) {
    return [
      t(
        l,
        `Both dates are in ${mon(l, a.m)}, so the gap is ${b.d} ${"−"} ${a.d} = ${total} days.`,
        `दोनों तिथियाँ ${mon(l, a.m)} में हैं, इसलिए अंतर ${b.d} − ${a.d} = ${total} दिन है।`,
        `ਦੋਵੇਂ ਤਾਰੀਖਾਂ ${mon(l, a.m)} ਵਿੱਚ ਹਨ, ਇਸ ਲਈ ਅੰਤਰ ${b.d} − ${a.d} = ${total} ਦਿਨ ਹੈ।`,
      ),
    ];
  }
  const parts: number[] = [];
  const lines: string[] = [];
  const firstLen = monthLength(a.y, a.m);
  const left = firstLen - a.d;
  parts.push(left);
  const yearTag = (y: number) => (y !== a.y ? ` ${y}` : "");
  lines.push(
    t(
      l,
      `Days of ${mon(l, a.m)}${yearTag(a.y)} after the ${ordinal("en", a.d)}: ${firstLen} − ${a.d} = ${left}`,
      `${a.d} ${mon(l, a.m)} के बाद ${mon(l, a.m)} के शेष दिन: ${firstLen} − ${a.d} = ${left}`,
      `${a.d} ${mon(l, a.m)} ਤੋਂ ਬਾਅਦ ${mon(l, a.m)} ਦੇ ਬਾਕੀ ਦਿਨ: ${firstLen} − ${a.d} = ${left}`,
    ),
  );
  let y = a.y;
  let m = a.m + 1;
  if (m === 13) {
    m = 1;
    y++;
  }
  while (!(y === b.y && m === b.m)) {
    const len = monthLength(y, m);
    parts.push(len);
    const feb = m === 2 ? t(l, len === 29 ? " (leap year)" : " (not a leap year)", len === 29 ? " (लीप वर्ष)" : " (लीप वर्ष नहीं)", len === 29 ? " (ਲੀਪ ਸਾਲ)" : " (ਲੀਪ ਸਾਲ ਨਹੀਂ)") : "";
    lines.push(`${mon(l, m)}${y !== a.y ? ` ${y}` : ""}: ${len}${feb}`);
    m++;
    if (m === 13) {
      m = 1;
      y++;
    }
  }
  parts.push(b.d);
  lines.push(
    t(l, `Days of ${mon(l, b.m)}${yearTag(b.y)} up to the ${ordinal("en", b.d)}: ${b.d}`,
      `${b.d} ${mon(l, b.m)}${yearTag(b.y)} तक ${mon(l, b.m)} के दिन: ${b.d}`,
      `${b.d} ${mon(l, b.m)}${yearTag(b.y)} ਤੱਕ ${mon(l, b.m)} ਦੇ ਦਿਨ: ${b.d}`),
  );
  lines.push(t(l, `Total = ${parts.join(" + ")} = ${total} days.`, `कुल = ${parts.join(" + ")} = ${total} दिन।`, `ਕੁੱਲ = ${parts.join(" + ")} = ${total} ਦਿਨ।`));
  return lines;
}

/** Odd-day code reminder. */
export const codeLine = (l: L) =>
  t(
    l,
    "Odd-day code: 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday.",
    "विषम दिन का कोड: 0 = रविवार, 1 = सोमवार, 2 = मंगलवार, 3 = बुधवार, 4 = गुरुवार, 5 = शुक्रवार, 6 = शनिवार।",
    "ਵਿਖਮ ਦਿਨ ਦਾ ਕੋਡ: 0 = ਐਤਵਾਰ, 1 = ਸੋਮਵਾਰ, 2 = ਮੰਗਲਵਾਰ, 3 = ਬੁੱਧਵਾਰ, 4 = ਵੀਰਵਾਰ, 5 = ਸ਼ੁੱਕਰਵਾਰ, 6 = ਸ਼ਨੀਵਾਰ।",
  );

export const leapRule = (l: L) =>
  t(
    l,
    "A year is a leap year if it is divisible by 4; a century year (like 1900 or 2000) is a leap year only if it is divisible by 400.",
    "जो वर्ष 4 से विभाज्य हो वह लीप वर्ष होता है; पर शताब्दी वर्ष (जैसे 1900 या 2000) तभी लीप वर्ष होता है जब वह 400 से विभाज्य हो।",
    "ਜੋ ਸਾਲ 4 ਨਾਲ ਵੰਡਿਆ ਜਾਵੇ ਉਹ ਲੀਪ ਸਾਲ ਹੁੰਦਾ ਹੈ; ਪਰ ਸਦੀ ਵਾਲਾ ਸਾਲ (ਜਿਵੇਂ 1900 ਜਾਂ 2000) ਤਾਂ ਹੀ ਲੀਪ ਸਾਲ ਹੁੰਦਾ ਹੈ ਜੇ ਉਹ 400 ਨਾਲ ਵੰਡਿਆ ਜਾਵੇ।",
  );

export const yearOddRule = (l: L) =>
  t(
    l,
    "An ordinary year has 365 days = 52 weeks + 1 day, so it gives 1 odd day; a leap year has 366 days, so it gives 2 odd days.",
    "साधारण वर्ष में 365 दिन = 52 सप्ताह + 1 दिन होते हैं, इसलिए 1 विषम दिन; लीप वर्ष में 366 दिन होते हैं, इसलिए 2 विषम दिन।",
    "ਸਾਧਾਰਨ ਸਾਲ ਵਿੱਚ 365 ਦਿਨ = 52 ਹਫ਼ਤੇ + 1 ਦਿਨ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 1 ਵਿਖਮ ਦਿਨ; ਲੀਪ ਸਾਲ ਵਿੱਚ 366 ਦਿਨ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 2 ਵਿਖਮ ਦਿਨ।",
  );

export const fd = fmtDate;

// ---------- sentences used in stems ----------
/** "15 March 2023 was a Tuesday." */
export const knownOn = (l: L, x: D, w: number, withYear = true) =>
  t(
    l,
    `${fmtDate(l, x, withYear)} was a ${wd(l, w)}.`,
    `${fmtDate(l, x, withYear)} को ${wd(l, w)} था।`,
    `${fmtDate(l, x, withYear)} ਨੂੰ ${wd(l, w)} ਸੀ।`,
  );

/** "What day of the week was 9 May 2023?" */
export const askOn = (l: L, x: D, withYear = true) =>
  t(
    l,
    `What day of the week was ${fmtDate(l, x, withYear)}?`,
    `${fmtDate(l, x, withYear)} को सप्ताह का कौन-सा दिन था?`,
    `${fmtDate(l, x, withYear)} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਸੀ?`,
  );

/** Weekday of `target` from a known weekday on `known`, explained by counting the gap. */
export function dateWeekdayLines(l: L, known: D, w: number, target: D): string[] {
  const forward = diffDays(known, target) >= 0;
  const [a, b] = forward ? [known, target] : [target, known];
  const n = diffDays(a, b);
  const intro = forward
    ? t(l, `Count the days from ${fmtDate(l, known)} to ${fmtDate(l, target)}.`, `${fmtDate(l, known)} से ${fmtDate(l, target)} तक के दिन गिनें।`, `${fmtDate(l, known)} ਤੋਂ ${fmtDate(l, target)} ਤੱਕ ਦੇ ਦਿਨ ਗਿਣੋ।`)
    : t(l, `${fmtDate(l, target)} comes before ${fmtDate(l, known)}, so count the days between them and move back.`, `${fmtDate(l, target)}, ${fmtDate(l, known)} से पहले आता है, इसलिए बीच के दिन गिनकर पीछे चलें।`, `${fmtDate(l, target)}, ${fmtDate(l, known)} ਤੋਂ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਵਿਚਲੇ ਦਿਨ ਗਿਣ ਕੇ ਪਿੱਛੇ ਚੱਲੋ।`);
  return [intro, ...gapLines(l, a, b), weeksLine(l, n), moveLine(l, w, n % 7, forward ? 1 : -1)];
}

/** Years whose 29 February lies after a and on or before b. */
export function leapDaysIn(a: D, b: D): number[] {
  const out: number[] = [];
  for (let y = a.y; y <= b.y; y++) {
    if (!isLeapYear(y)) continue;
    const s = serialOf({ y, m: 2, d: 29 });
    if (s > serialOf(a) && s <= serialOf(b)) out.push(y);
  }
  return out;
}

/** Same date k years apart: k odd days plus one for every 29 February in between. */
export function yearSpanLines(l: L, a: D, b: D, w: number): string[] {
  const forward = diffDays(a, b) >= 0;
  const [p, q] = forward ? [a, b] : [b, a];
  const k = q.y - p.y;
  const leaps = leapDaysIn(p, q);
  const odd = k + leaps.length;
  const lines: string[] = [yearOddRule(l)];
  lines.push(
    t(
      l,
      `From ${fmtDate(l, p)} to ${fmtDate(l, q)} there ${k === 1 ? "is 1 year" : `are ${k} years`}.`,
      `${fmtDate(l, p)} से ${fmtDate(l, q)} तक ${k} वर्ष हैं।`,
      `${fmtDate(l, p)} ਤੋਂ ${fmtDate(l, q)} ਤੱਕ ${k} ${k === 1 ? "ਸਾਲ ਹੈ" : "ਸਾਲ ਹਨ"}।`,
    ),
  );
  if (leaps.length === 0) {
    lines.push(
      t(
        l,
        "No 29 February falls inside this period, so every year here gives 1 odd day.",
        "इस अवधि में कोई 29 फ़रवरी नहीं आती, इसलिए हर वर्ष 1 विषम दिन देता है।",
        "ਇਸ ਸਮੇਂ ਵਿੱਚ ਕੋਈ 29 ਫ਼ਰਵਰੀ ਨਹੀਂ ਆਉਂਦੀ, ਇਸ ਲਈ ਹਰ ਸਾਲ 1 ਵਿਖਮ ਦਿਨ ਦਿੰਦਾ ਹੈ।",
      ),
    );
  } else {
    const ys = joinListOf(leaps.map(String), l);
    lines.push(
      t(
        l,
        `29 February falls inside this period in ${ys}, which adds ${leaps.length} more day${leaps.length === 1 ? "" : "s"}.`,
        `इस अवधि में 29 फ़रवरी ${ys} में आती है, जिससे ${leaps.length} दिन और जुड़ते हैं।`,
        `ਇਸ ਸਮੇਂ ਵਿੱਚ 29 ਫ਼ਰਵਰੀ ${ys} ਵਿੱਚ ਆਉਂਦੀ ਹੈ, ਜਿਸ ਨਾਲ ${leaps.length} ਦਿਨ ਹੋਰ ਜੁੜਦੇ ਹਨ।`,
      ),
    );
  }
  lines.push(
    t(
      l,
      `Odd days = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, and ${odd} ÷ 7 leaves remainder ${odd % 7}` : ""}.`,
      `विषम दिन = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, और ${odd} ÷ 7 का शेषफल ${odd % 7} है` : ""}।`,
      `ਵਿਖਮ ਦਿਨ = ${leaps.length ? `${k} + ${leaps.length} = ` : ""}${odd}${odd >= 7 ? `, ਅਤੇ ${odd} ÷ 7 ਦਾ ਬਾਕੀ ${odd % 7} ਹੈ` : ""}।`,
    ),
  );
  lines.push(moveLine(l, w, odd % 7, forward ? 1 : -1));
  return lines;
}

const CENTURY_ODD = [0, 5, 3, 1] as const;

/** The odd-day method for an absolute date, step by step. Returns lines and the code. */
export function oddDayMethod(l: L, x: D): { lines: string[]; code: number } {
  const Y = x.y - 1;
  const b400 = Math.floor(Y / 400) * 400;
  const rest = Y - b400;
  const c = Math.floor(rest / 100);
  const r = rest % 100;
  const leaps = Math.floor(r / 4);
  const ord = r - leaps;
  const yrOdd = (2 * leaps + ord) % 7;
  const cOdd = CENTURY_ODD[c]!;
  const lines: string[] = [];
  const pieces = [b400 ? String(b400) : "", c ? String(c * 100) : "", r ? String(r) : ""].filter(Boolean);
  lines.push(
    t(
      l,
      `Complete years before ${x.y}: ${Y} = ${pieces.join(" + ")}.`,
      `${x.y} से पहले के पूरे वर्ष: ${Y} = ${pieces.join(" + ")}।`,
      `${x.y} ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਪੂਰੇ ਸਾਲ: ${Y} = ${pieces.join(" + ")}।`,
    ),
  );
  const cParts: string[] = [];
  if (b400) cParts.push(t(l, `${b400} years give 0 odd days`, `${b400} वर्षों में 0 विषम दिन`, `${b400} ਸਾਲਾਂ ਵਿੱਚ 0 ਵਿਖਮ ਦਿਨ`));
  if (c) cParts.push(t(l, `${c * 100} years give ${cOdd} odd day${cOdd === 1 ? "" : "s"}`, `${c * 100} वर्षों में ${cOdd} विषम दिन`, `${c * 100} ਸਾਲਾਂ ਵਿੱਚ ${cOdd} ਵਿਖਮ ਦਿਨ`));
  if (cParts.length) lines.push(cParts.join("; ") + stopOf(l));
  if (r) {
    lines.push(
      t(
        l,
        `The remaining ${r} years have ${leaps} leap and ${ord} ordinary years: ${leaps} × 2 + ${ord} = ${2 * leaps + ord}, remainder ${yrOdd} on dividing by 7.`,
        `बचे ${r} वर्षों में ${leaps} लीप और ${ord} साधारण वर्ष हैं: ${leaps} × 2 + ${ord} = ${2 * leaps + ord}, 7 से भाग देने पर शेषफल ${yrOdd}।`,
        `ਬਾਕੀ ${r} ਸਾਲਾਂ ਵਿੱਚ ${leaps} ਲੀਪ ਅਤੇ ${ord} ਸਾਧਾਰਨ ਸਾਲ ਹਨ: ${leaps} × 2 + ${ord} = ${2 * leaps + ord}, 7 ਨਾਲ ਵੰਡਣ ਤੇ ਬਾਕੀ ${yrOdd}।`,
      ),
    );
  }
  const monthParts: number[] = [];
  for (let m = 1; m < x.m; m++) monthParts.push(monthLength(x.y, m));
  monthParts.push(x.d);
  const inYear = monthParts.reduce((s, v) => s + v, 0);
  const inOdd = inYear % 7;
  lines.push(
    t(
      l,
      `Days of ${x.y} up to ${fmtDate(l, x, false)}: ${monthParts.join(" + ")} = ${inYear}, remainder ${inOdd}.`,
      `${x.y} में ${fmtDate(l, x, false)} तक के दिन: ${monthParts.join(" + ")} = ${inYear}, शेषफल ${inOdd}।`,
      `${x.y} ਵਿੱਚ ${fmtDate(l, x, false)} ਤੱਕ ਦੇ ਦਿਨ: ${monthParts.join(" + ")} = ${inYear}, ਬਾਕੀ ${inOdd}।`,
    ),
  );
  const terms = [c ? cOdd : -1, r ? yrOdd : -1, inOdd].filter((v) => v >= 0);
  const sum = terms.reduce((s, v) => s + v, 0);
  const code = sum % 7;
  lines.push(
    t(
      l,
      `Total odd days = ${terms.join(" + ")} = ${sum}${sum >= 7 ? `, remainder ${code}` : ""}.`,
      `कुल विषम दिन = ${terms.join(" + ")} = ${sum}${sum >= 7 ? `, शेषफल ${code}` : ""}।`,
      `ਕੁੱਲ ਵਿਖਮ ਦਿਨ = ${terms.join(" + ")} = ${sum}${sum >= 7 ? `, ਬਾਕੀ ${code}` : ""}।`,
    ),
  );
  lines.push(codeLine(l));
  lines.push(t(l, `Code ${code} is ${wd(l, code)}.`, `कोड ${code} का अर्थ ${wd(l, code)} है।`, `ਕੋਡ ${code} ਦਾ ਅਰਥ ${wd(l, code)} ਹੈ।`));
  return { lines, code };
}
