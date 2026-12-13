// CAL-001 exam-v2 question types added for exam coverage, CAL-QL-037 to CAL-QL-041:
// yesterday/tomorrow chains, date clues, months that start alike, century
// boundary days, and the date of the nth weekday of a month.
import { date, fromSerial as fromSerialSafe, fmtDate, isLeap, mod7, mon, monthLength, nth, serial, t, wd, weekday, type D, type L } from "./cal2-core.ts";
import { codeLine, knownOn, moveLine, weeksLine } from "./cal2-lines.ts";
import { wrongNumbers, wrongWeekdays, type Builder } from "./cal2-plan.ts";

// ---------------------------------------------------------------- QL-037
/** Relative day phrases, offset from today. */
const REL: Record<number, { en: string; hi: string; pa: string }> = {
  [-3]: { en: "three days before today", hi: "आज से तीन दिन पहले", pa: "ਅੱਜ ਤੋਂ ਤਿੰਨ ਦਿਨ ਪਹਿਲਾਂ" },
  [-2]: { en: "the day before yesterday", hi: "बीते हुए कल से एक दिन पहले", pa: "ਬੀਤੇ ਕੱਲ੍ਹ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ" },
  [-1]: { en: "yesterday", hi: "बीता हुआ कल", pa: "ਬੀਤਿਆ ਕੱਲ੍ਹ" },
  [0]: { en: "today", hi: "आज", pa: "ਅੱਜ" },
  [1]: { en: "tomorrow", hi: "आने वाला कल", pa: "ਆਉਣ ਵਾਲਾ ਕੱਲ੍ਹ" },
  [2]: { en: "the day after tomorrow", hi: "आने वाले कल से अगला दिन", pa: "ਆਉਣ ਵਾਲੇ ਕੱਲ੍ਹ ਤੋਂ ਅਗਲਾ ਦਿਨ" },
  [3]: { en: "three days after today", hi: "आज से तीन दिन बाद", pa: "ਅੱਜ ਤੋਂ ਤਿੰਨ ਦਿਨ ਬਾਅਦ" },
};
/** The same phrases in the oblique form used before से/ਤੋਂ ("X के 3 दिन बाद"). */
const REL_OBL: Record<number, { hi: string; pa: string }> = {
  [-2]: { hi: "बीते हुए कल से एक दिन पहले वाले दिन", pa: "ਬੀਤੇ ਕੱਲ੍ਹ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ ਵਾਲੇ ਦਿਨ" },
  [-1]: { hi: "बीते हुए कल", pa: "ਬੀਤੇ ਕੱਲ੍ਹ" },
  [1]: { hi: "आने वाले कल", pa: "ਆਉਣ ਵਾਲੇ ਕੱਲ੍ਹ" },
  [2]: { hi: "आने वाले कल के अगले दिन", pa: "ਆਉਣ ਵਾਲੇ ਕੱਲ੍ਹ ਤੋਂ ਅਗਲੇ ਦਿਨ" },
};
const relObl = (l: L, k: number) => (l === "en" ? REL[k]!.en : REL_OBL[k]![l]);
const rel = (l: L, k: number) => REL[k]![l];
const relOffset = (l: L, k: number) =>
  k === 0 ? t(l, "today", "आज", "ਅੱਜ") : k > 0 ? t(l, `today + ${k}`, `आज + ${k}`, `ਅੱਜ + ${k}`) : t(l, `today − ${-k}`, `आज − ${-k}`, `ਅੱਜ − ${-k}`);
const isPast = (k: number) => k < 0;
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const verb = (l: L, k: number) => (k < 0 ? t(l, "was", "था", "ਸੀ") : k > 0 ? t(l, "will be", "होगा", "ਹੋਵੇਗਾ") : t(l, "is", "है", "ਹੈ"));

export const ql037: Builder = (R, diff) => {
  let known: number;
  let asked: number;
  let shift = 0; // Hard: "N days after <known phrase>"
  if (diff === "Easy") {
    known = R.pick([-1, 1, -2, 2]);
    asked = known > 0 ? R.pick([-1, -2]) : R.pick([1, 2]);
  } else if (diff === "Medium") {
    known = R.pick([-2, 2, -1, 1]);
    asked = R.pick([-3, 3].filter((v) => Math.sign(v) !== Math.sign(known)));
  } else {
    known = R.pick([-2, -1, 1, 2]);
    shift = R.pick([3, 4, 5]) * (known < 0 ? 1 : -1);
    asked = R.pick([-2, 2, -1, 1].filter((v) => v !== known));
  }
  const kw = R.int(0, 6);
  const todayW = mod7(kw - known - shift);
  const ans = mod7(todayW + asked);
  const wrongSign = mod7(todayW - asked);
  const s = Math.abs(shift);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: wrongWeekdays(ans, [wrongSign, mod7(kw + asked), ans + 1, ans - 1]),
    stem: (l) => {
      if (diff === "Hard") {
        const base = relObl(l, known);
        const clue = shift > 0
          ? t(l, `${s} days after ${base} ${verb(l, known + shift)} ${wd(l, kw)}.`, `${base} के ${s} दिन बाद ${wd(l, kw)} ${verb(l, known + shift)}।`, `${base} ਤੋਂ ${s} ਦਿਨ ਬਾਅਦ ${wd(l, kw)} ${verb(l, known + shift)}।`)
          : t(l, `${s} days before ${base} ${verb(l, known + shift)} ${wd(l, kw)}.`, `${base} से ${s} दिन पहले ${wd(l, kw)} ${verb(l, known + shift)}।`, `${base} ਤੋਂ ${s} ਦਿਨ ਪਹਿਲਾਂ ${wd(l, kw)} ${verb(l, known + shift)}।`);
        return `${clue} ${t(l, `What day of the week ${isPast(asked) ? "was" : "will be"} ${rel(l, asked)}?`, `${rel(l, asked)} सप्ताह का कौन-सा दिन ${verb(l, asked)}?`, `${rel(l, asked)} ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ${verb(l, asked)}?`)}`;
      }
      const first = t(l, `If ${rel(l, known)} ${verb(l, known)} ${wd(l, kw)},`, `यदि ${rel(l, known)} ${wd(l, kw)} ${verb(l, known)},`, `ਜੇ ${rel(l, known)} ${wd(l, kw)} ${verb(l, known)},`);
      return `${first} ${t(l, `what day of the week ${isPast(asked) ? "was" : "will be"} ${rel(l, asked)}?`, `तो ${rel(l, asked)} सप्ताह का कौन-सा दिन ${verb(l, asked)}?`, `ਤਾਂ ${rel(l, asked)} ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ${verb(l, asked)}?`)}`;
    },
    explain: (l) => {
      const knownOff = known + shift;
      const lines = [
        t(l, "Write every day as an offset from today: yesterday = today − 1, the day before yesterday = today − 2, tomorrow = today + 1, the day after tomorrow = today + 2.", "हर दिन को आज के सापेक्ष लिखें: बीता कल = आज − 1, बीता परसों = आज − 2, आने वाला कल = आज + 1, आने वाला परसों = आज + 2।", "ਹਰ ਦਿਨ ਨੂੰ ਅੱਜ ਦੇ ਹਿਸਾਬ ਨਾਲ ਲਿਖੋ: ਬੀਤਿਆ ਕੱਲ੍ਹ = ਅੱਜ − 1, ਬੀਤਿਆ ਪਰਸੋਂ = ਅੱਜ − 2, ਆਉਣ ਵਾਲਾ ਕੱਲ੍ਹ = ਅੱਜ + 1, ਆਉਣ ਵਾਲਾ ਪਰਸੋਂ = ਅੱਜ + 2।"),
      ];
      if (shift) lines.push(t(l, `The given day is ${relOffset(l, known)} ${shift > 0 ? "+" : "−"} ${s} = ${relOffset(l, knownOff)}.`, `दिया गया दिन ${relOffset(l, known)} ${shift > 0 ? "+" : "−"} ${s} = ${relOffset(l, knownOff)} है।`, `ਦਿੱਤਾ ਗਿਆ ਦਿਨ ${relOffset(l, known)} ${shift > 0 ? "+" : "−"} ${s} = ${relOffset(l, knownOff)} ਹੈ।`));
      lines.push(t(l, `${cap(relOffset(l, knownOff))} is ${wd(l, kw)}, and we need ${relOffset(l, asked)}, which is ${Math.abs(asked - knownOff)} day${Math.abs(asked - knownOff) === 1 ? "" : "s"} ${asked > knownOff ? "later" : "earlier"}.`, `${relOffset(l, knownOff)} = ${wd(l, kw)}, और हमें ${relOffset(l, asked)} चाहिए, जो ${Math.abs(asked - knownOff)} दिन ${asked > knownOff ? "बाद" : "पहले"} है।`, `${relOffset(l, knownOff)} = ${wd(l, kw)}, ਅਤੇ ਸਾਨੂੰ ${relOffset(l, asked)} ਚਾਹੀਦਾ ਹੈ, ਜੋ ${Math.abs(asked - knownOff)} ਦਿਨ ${asked > knownOff ? "ਬਾਅਦ" : "ਪਹਿਲਾਂ"} ਹੈ।`));
      lines.push(moveLine(l, kw, Math.abs(asked - knownOff), asked > knownOff ? 1 : -1));
      return lines;
    },
    facts: { type: "relative", known: known + shift, kw, asked, ans },
  };
};

// ---------------------------------------------------------------- QL-038
const PEOPLE = [
  { en: "Ravi", hi: "रवि", pa: "ਰਵੀ", f: false },
  { en: "Anita", hi: "अनीता", pa: "ਅਨੀਤਾ", f: true },
  { en: "Harpreet", hi: "हरप्रीत", pa: "ਹਰਪ੍ਰੀਤ", f: true },
  { en: "Kabir", hi: "कबीर", pa: "ਕਬੀਰ", f: false },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ", f: true },
] as const;
const EVENTS = [
  { en: "a friend's birthday party", hi: "एक मित्र की जन्मदिन पार्टी", pa: "ਇੱਕ ਦੋਸਤ ਦੀ ਜਨਮਦਿਨ ਪਾਰਟੀ" },
  { en: "their school's annual day", hi: "अपने स्कूल के वार्षिक दिवस", pa: "ਆਪਣੇ ਸਕੂਲ ਦੇ ਸਾਲਾਨਾ ਦਿਵਸ" },
  { en: "a relative's wedding", hi: "एक रिश्तेदार की शादी", pa: "ਇੱਕ ਰਿਸ਼ਤੇਦਾਰ ਦੇ ਵਿਆਹ" },
] as const;
const COUNT_WORD = { 2: { en: "Two", hi: "दो", pa: "ਦੋ" }, 3: { en: "Three", hi: "तीन", pa: "ਤਿੰਨ" } } as const;
type Clue = { after: D; before: D };
export const ql038: Builder = (R, diff) => {
  const y = R.int(2015, 2025);
  // answer date and clues "after X but before Y" (both exclusive)
  let ans: D;
  let clues: Clue[];
  const shift = (x: D, k: number) => fromSerialSafe(serial(x) + k);
  if (diff === "Medium") {
    const yy = R.chance(0.5) ? y : R.pick([2016, 2020, 2024]);
    ans = R.chance(0.5) ? date(yy, 3, R.int(1, 2)) : date(yy, 2, monthLength(yy, 2));
    clues = [
      { after: shift(ans, -R.int(2, 4)), before: shift(ans, 1) },
      { after: shift(ans, -1), before: shift(ans, R.int(2, 4)) },
    ];
  } else {
    const m = R.int(1, 12);
    // Day 7 or later keeps every clue date ("after ans - 6") inside the same year.
    ans = date(y, m, R.int(7, Math.min(24, monthLength(y, m) - 5)));
    clues =
      diff === "Easy"
        ? [
            { after: shift(ans, -R.int(2, 4)), before: shift(ans, 1) },
            { after: shift(ans, -1), before: shift(ans, R.int(2, 4)) },
          ]
        : [
            { after: shift(ans, -R.int(3, 5)), before: shift(ans, R.int(2, 3)) },
            { after: shift(ans, -1), before: shift(ans, R.int(3, 5)) },
            { after: shift(ans, -R.int(4, 6)), before: shift(ans, 1) },
          ];
  }
  // exactly one date satisfies every clue (checked by construction: last clue pairs pin it)
  const sa = serial(ans);
  const p = R.shuffle([...PEOPLE]).slice(0, clues.length);
  const ev = R.pick(EVENTS);
  return {
    kind: "DATE",
    answer: sa,
    wrong: wrongNumbers(sa, [sa + 1, sa - 1, sa + 2, sa - 2]),
    stem: (l) => {
      const cw = COUNT_WORD[clues.length as 2 | 3][l];
      const intro = t(l, `${cw} friends try to recall the date of ${ev[l]} in ${ans.y}.`, `${cw} मित्र ${ans.y} में ${ev[l]} की तिथि याद करने की कोशिश करते हैं।`, `${cw} ਦੋਸਤ ${ans.y} ਵਿੱਚ ${ev[l]} ਦੀ ਤਾਰੀਖ ਯਾਦ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਹਨ।`);
      const said = clues.map((c, i) => t(l, `${p[i]![l]} says it was after ${fmtDate(l, c.after, false)} but before ${fmtDate(l, c.before, false)}.`, `${p[i]![l]} ${p[i]!.f ? "कहती" : "कहता"} है कि यह ${fmtDate(l, c.after, false)} के बाद लेकिन ${fmtDate(l, c.before, false)} से पहले था।`, `${p[i]![l]} ${p[i]!.f ? "ਕਹਿੰਦੀ" : "ਕਹਿੰਦਾ"} ਹੈ ਕਿ ਇਹ ${fmtDate(l, c.after, false)} ਤੋਂ ਬਾਅਦ ਪਰ ${fmtDate(l, c.before, false)} ਤੋਂ ਪਹਿਲਾਂ ਸੀ।`));
      const q = clues.length === 2
        ? t(l, "If both of them are right, on which date was it?", "यदि दोनों सही हैं, तो यह किस तिथि को था?", "ਜੇ ਦੋਵੇਂ ਸਹੀ ਹਨ, ਤਾਂ ਇਹ ਕਿਸ ਤਾਰੀਖ ਨੂੰ ਸੀ?")
        : t(l, "If all three of them are right, on which date was it?", "यदि तीनों सही हैं, तो यह किस तिथि को था?", "ਜੇ ਤਿੰਨੇ ਸਹੀ ਹਨ, ਤਾਂ ਇਹ ਕਿਸ ਤਾਰੀਖ ਨੂੰ ਸੀ?");
      return [intro, ...said, q].join(" ");
    },
    explain: (l) => {
      const lines = clues.map((c, i) => {
        const from = shift(c.after, 1);
        const to = shift(c.before, -1);
        return t(l, `${p[i]![l]}: ${fmtDate(l, from, false)} to ${fmtDate(l, to, false)}.`, `${p[i]![l]}: ${fmtDate(l, from, false)} से ${fmtDate(l, to, false)} तक।`, `${p[i]![l]}: ${fmtDate(l, from, false)} ਤੋਂ ${fmtDate(l, to, false)} ਤੱਕ।`);
      });
      const touched = clues.flatMap((c) => [c.after, c.before]);
      if (touched.some((x) => x.m === 2) && touched.some((x) => x.m === 3)) lines.unshift(isLeap(ans.y) ? t(l, `${ans.y} is a leap year, so February has 29 days.`, `${ans.y} लीप वर्ष है, इसलिए फ़रवरी में 29 दिन हैं।`, `${ans.y} ਲੀਪ ਸਾਲ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 29 ਦਿਨ ਹਨ।`) : t(l, `${ans.y} is not a leap year, so February has 28 days.`, `${ans.y} लीप वर्ष नहीं है, इसलिए फ़रवरी में 28 दिन हैं।`, `${ans.y} ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 28 ਦਿਨ ਹਨ।`));
      lines.push(t(l, `The only date common to ${clues.length === 2 ? "both ranges" : "all three ranges"} is ${fmtDate(l, ans)}.`, `${clues.length === 2 ? "दोनों" : "तीनों"} सीमाओं में साझा एकमात्र तिथि ${fmtDate(l, ans)} है।`, `${clues.length === 2 ? "ਦੋਵਾਂ" : "ਤਿੰਨਾਂ"} ਹੱਦਾਂ ਵਿੱਚ ਸਾਂਝੀ ਇੱਕੋ ਤਾਰੀਖ ${fmtDate(l, ans)} ਹੈ।`));
      return lines;
    },
    facts: { type: "clues", y: ans.y, clues, ans },
  };
};

// ---------------------------------------------------------------- QL-039
const monthStartCode = (y: number, m: number) => mod7(serial(date(y, m, 1)) - serial(date(y, 1, 1)));
export const ql039: Builder = (R, diff) => {
  const y = diff === "Hard" ? R.int(1996, 2025) : R.int(1996, 2025);
  const strict = diff === "Hard";
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const match = (a: number, b: number) => monthStartCode(y, a) === monthStartCode(y, b) && (!strict || monthLength(y, a) === monthLength(y, b));
  // choose a base month that has at least one match
  const bases = months.filter((m) => months.some((k) => k !== m && match(m, k)));
  const base = diff === "Easy" ? R.pick(bases.filter((m) => m <= 6).length ? bases.filter((m) => m <= 6) : bases) : R.pick(bases);
  const goods = months.filter((k) => k !== base && match(base, k));
  const ans = R.pick(goods);
  const others = months.filter((k) => k !== base && !match(base, k));
  // prefer months that start one day off (tempting), then the rest
  const tempting = others.filter((k) => Math.abs(mod7(monthStartCode(y, k) - monthStartCode(y, base))) <= 1 || (strict && monthStartCode(y, k) === monthStartCode(y, base)));
  const wrong = [...R.shuffle(tempting), ...R.shuffle(others.filter((k) => !tempting.includes(k)))];
  const cum = (m: number) => {
    const parts: number[] = [];
    for (let k = 1; k < m; k++) parts.push(monthLength(y, k));
    return parts;
  };
  return {
    kind: "TEXT",
    answer: ans,
    wrong,
    show: (l, v) => mon(l, Number(v)),
    stem: (l) =>
      strict
        ? t(l, `In ${y}, which month had exactly the same calendar as ${mon(l, base)} ${y}?`, `${y} में किस महीने का कैलेंडर ${mon(l, base)} ${y} के कैलेंडर जैसा ही था?`, `${y} ਵਿੱਚ ਕਿਸ ਮਹੀਨੇ ਦਾ ਕੈਲੰਡਰ ${mon(l, base)} ${y} ਦੇ ਕੈਲੰਡਰ ਵਰਗਾ ਹੀ ਸੀ?`)
        : t(l, `In ${y}, which month began on the same day of the week as ${mon(l, base)}?`, `${y} में कौन-सा महीना ${mon(l, base)} के समान सप्ताह के उसी दिन से शुरू हुआ?`, `${y} ਵਿੱਚ ਕਿਹੜਾ ਮਹੀਨਾ ${mon(l, base)} ਵਾਂਗ ਹਫ਼ਤੇ ਦੇ ਉਸੇ ਦਿਨ ਤੋਂ ਸ਼ੁਰੂ ਹੋਇਆ?`),
    explain: (l) => {
      const [lo, hi] = base < ans ? [base, ans] : [ans, base];
      const parts: number[] = [];
      for (let k = lo; k < hi; k++) parts.push(monthLength(y, k));
      const sum = parts.reduce((s, v) => s + v, 0);
      void cum;
      return [
        t(l, `${y} is ${isLeap(y) ? "a leap year, so February has 29 days" : "not a leap year, so February has 28 days"}.`, `${y} ${isLeap(y) ? "लीप वर्ष है, इसलिए फ़रवरी में 29 दिन हैं" : "लीप वर्ष नहीं है, इसलिए फ़रवरी में 28 दिन हैं"}।`, `${y} ${isLeap(y) ? "ਲੀਪ ਸਾਲ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 29 ਦਿਨ ਹਨ" : "ਲੀਪ ਸਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਫ਼ਰਵਰੀ ਵਿੱਚ 28 ਦਿਨ ਹਨ"}।`),
        t(l, `Two months start on the same day of the week when the days from the 1st of one to the 1st of the other make a multiple of 7.`, `दो महीने सप्ताह के एक ही दिन से तब शुरू होते हैं जब एक की 1 तारीख से दूसरे की 1 तारीख तक के दिन 7 का गुणज हों।`, `ਦੋ ਮਹੀਨੇ ਹਫ਼ਤੇ ਦੇ ਇੱਕੋ ਦਿਨ ਤੋਂ ਤਦ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ ਜਦ ਇੱਕ ਦੀ 1 ਤਾਰੀਖ ਤੋਂ ਦੂਜੇ ਦੀ 1 ਤਾਰੀਖ ਤੱਕ ਦੇ ਦਿਨ 7 ਦਾ ਗੁਣਜ ਹੋਣ।`),
        t(l, `From 1 ${mon(l, lo)} to 1 ${mon(l, hi)}: ${parts.join(" + ")} = ${sum} = 7 × ${sum / 7}.`, `1 ${mon(l, lo)} से 1 ${mon(l, hi)} तक: ${parts.join(" + ")} = ${sum} = 7 × ${sum / 7}।`, `1 ${mon(l, lo)} ਤੋਂ 1 ${mon(l, hi)} ਤੱਕ: ${parts.join(" + ")} = ${sum} = 7 × ${sum / 7}।`),
        ...(strict ? [t(l, `Both months also have ${monthLength(y, base)} days, so their calendars are the same.`, `दोनों महीनों में ${monthLength(y, base)} दिन भी हैं, इसलिए उनके कैलेंडर एक जैसे हैं।`, `ਦੋਵਾਂ ਮਹੀਨਿਆਂ ਵਿੱਚ ${monthLength(y, base)} ਦਿਨ ਵੀ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਕੈਲੰਡਰ ਇੱਕੋ ਜਿਹੇ ਹਨ।`)] : []),
      ];
    },
    facts: { type: "month-match", y, base, strict, ans },
  };
};

// ---------------------------------------------------------------- QL-040
export const ql040: Builder = (R, diff) => {
  if (diff === "Hard") {
    const c = R.pick([1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400]);
    const x = date(c, 12, 31);
    const ans = weekday(x);
    const q = c % 400;
    const odd = [0, 5, 3, 1][q / 100]!;
    return {
      kind: "WEEKDAY",
      answer: ans,
      wrong: wrongWeekdays(ans, [mod7(ans + 1), mod7([5, 3, 1, 0][(q / 100 + 1) % 4]!), mod7(ans - 1), mod7(ans + 2)]),
      stem: (l) => t(l, c <= 2025 ? `What day of the week was 31 December ${c}?` : `What day of the week will 31 December ${c} be?`, `31 दिसंबर ${c} को सप्ताह का कौन-सा दिन ${c <= 2025 ? "था" : "होगा"}?`, `31 ਦਸੰਬਰ ${c} ਨੂੰ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ${c <= 2025 ? "ਸੀ" : "ਹੋਵੇਗਾ"}?`),
      explain: (l) => [
        t(l, `31 December ${c} ends ${c} complete years. ${c} = ${c - q}${q ? ` + ${q}` : ""}.`, `31 दिसंबर ${c} पर ${c} पूरे वर्ष समाप्त होते हैं। ${c} = ${c - q}${q ? ` + ${q}` : ""}।`, `31 ਦਸੰਬਰ ${c} ਨੂੰ ${c} ਪੂਰੇ ਸਾਲ ਖ਼ਤਮ ਹੁੰਦੇ ਹਨ। ${c} = ${c - q}${q ? ` + ${q}` : ""}।`),
        t(l, `${c - q} years give 0 odd days${q ? `, and ${q} years give ${odd}` : ""}, so there ${odd === 1 ? "is 1 odd day" : `are ${odd} odd days`} in all.`, `${c - q} वर्षों में 0 विषम दिन${q ? `, और ${q} वर्षों में ${odd}` : ""}, इसलिए कुल ${odd} विषम दिन।`, `${c - q} ਸਾਲਾਂ ਵਿੱਚ 0 ਵਿਖਮ ਦਿਨ${q ? `, ਅਤੇ ${q} ਸਾਲਾਂ ਵਿੱਚ ${odd}` : ""}, ਇਸ ਲਈ ਕੁੱਲ ${odd} ਵਿਖਮ ਦਿਨ।`),
        codeLine(l),
        t(l, `Code ${odd} is ${wd(l, odd)}.`, `कोड ${odd} का अर्थ ${wd(l, odd)} है।`, `ਕੋਡ ${odd} ਦਾ ਅਰਥ ${wd(l, odd)} ਹੈ।`),
      ],
      facts: { type: "absolute", x, ans },
    };
  }
  const lastDay = diff === "Easy";
  const cannot = lastDay ? [2, 4, 6] : [0, 3, 5];
  const can = lastDay ? [0, 1, 3, 5] : [1, 2, 4, 6];
  const ans = R.pick(cannot);
  return {
    kind: "WEEKDAY",
    answer: ans,
    wrong: R.shuffle(can),
    stem: (l) =>
      lastDay
        ? t(l, "The last day of a century cannot be which day of the week?", "किसी शताब्दी का अंतिम दिन सप्ताह का कौन-सा दिन नहीं हो सकता?", "ਕਿਸੇ ਸਦੀ ਦਾ ਆਖਰੀ ਦਿਨ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਨਹੀਂ ਹੋ ਸਕਦਾ?")
        : t(l, "The first day of a century cannot be which day of the week?", "किसी शताब्दी का पहला दिन सप्ताह का कौन-सा दिन नहीं हो सकता?", "ਕਿਸੇ ਸਦੀ ਦਾ ਪਹਿਲਾ ਦਿਨ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਦਿਨ ਨਹੀਂ ਹੋ ਸਕਦਾ?"),
    explain: (l) => [
      t(l, "100 years give 5 odd days, 200 years give 3, 300 years give 1 and 400 years give 0.", "100 वर्षों में 5, 200 वर्षों में 3, 300 वर्षों में 1 और 400 वर्षों में 0 विषम दिन होते हैं।", "100 ਸਾਲਾਂ ਵਿੱਚ 5, 200 ਸਾਲਾਂ ਵਿੱਚ 3, 300 ਸਾਲਾਂ ਵਿੱਚ 1 ਅਤੇ 400 ਸਾਲਾਂ ਵਿੱਚ 0 ਵਿਖਮ ਦਿਨ ਹੁੰਦੇ ਹਨ।"),
      t(l, "So the last day of a century can only be Friday (5), Wednesday (3), Monday (1) or Sunday (0).", "इसलिए शताब्दी का अंतिम दिन केवल शुक्रवार (5), बुधवार (3), सोमवार (1) या रविवार (0) हो सकता है।", "ਇਸ ਲਈ ਸਦੀ ਦਾ ਆਖਰੀ ਦਿਨ ਸਿਰਫ਼ ਸ਼ੁੱਕਰਵਾਰ (5), ਬੁੱਧਵਾਰ (3), ਸੋਮਵਾਰ (1) ਜਾਂ ਐਤਵਾਰ (0) ਹੋ ਸਕਦਾ ਹੈ।"),
      ...(lastDay
        ? [t(l, `It can never be Tuesday, Thursday or Saturday, so ${wd(l, ans)} is the answer.`, `यह कभी मंगलवार, गुरुवार या शनिवार नहीं हो सकता, इसलिए ${wd(l, ans)} उत्तर है।`, `ਇਹ ਕਦੇ ਮੰਗਲਵਾਰ, ਵੀਰਵਾਰ ਜਾਂ ਸ਼ਨੀਵਾਰ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ ${wd(l, ans)} ਉੱਤਰ ਹੈ।`)]
        : [
            t(l, "The first day of the next century is one day later: Saturday, Thursday, Tuesday or Monday.", "अगली शताब्दी का पहला दिन इसके एक दिन बाद होता है: शनिवार, गुरुवार, मंगलवार या सोमवार।", "ਅਗਲੀ ਸਦੀ ਦਾ ਪਹਿਲਾ ਦਿਨ ਇਸ ਤੋਂ ਇੱਕ ਦਿਨ ਬਾਅਦ ਹੁੰਦਾ ਹੈ: ਸ਼ਨੀਵਾਰ, ਵੀਰਵਾਰ, ਮੰਗਲਵਾਰ ਜਾਂ ਸੋਮਵਾਰ।"),
            t(l, `It can never be Sunday, Wednesday or Friday, so ${wd(l, ans)} is the answer.`, `यह कभी रविवार, बुधवार या शुक्रवार नहीं हो सकता, इसलिए ${wd(l, ans)} उत्तर है।`, `ਇਹ ਕਦੇ ਐਤਵਾਰ, ਬੁੱਧਵਾਰ ਜਾਂ ਸ਼ੁੱਕਰਵਾਰ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ ${wd(l, ans)} ਉੱਤਰ ਹੈ।`),
          ]),
    ],
    facts: { type: "century-day", lastDay, ans },
  };
};

// ---------------------------------------------------------------- QL-041
export const ql041: Builder = (R, diff) => {
  const y = R.int(1996, 2025);
  const m = diff === "Hard" ? R.int(1, 12) : R.int(1, 12);
  const len = monthLength(y, m);
  // Hard gives the last day of the month; never ask for that same weekday, or the answer would be in the stem.
  const target = diff === "Hard" ? mod7(weekday(date(y, m, len)) + R.int(1, 6)) : R.int(0, 6);
  const first = weekday(date(y, m, 1));
  const firstHit = mod7(target - first) + 1;
  let ans: number;
  let k = 0;
  let anchor: D;
  if (diff === "Hard") {
    anchor = date(y, m, len);
    ans = firstHit + 7 * Math.floor((len - firstHit) / 7);
  } else {
    k = diff === "Easy" ? R.int(2, 3) : R.int(2, 4);
    ans = firstHit + 7 * (k - 1);
    anchor = diff === "Easy" ? date(y, m, 1) : date(y, m, R.int(10, 25));
  }
  const w = weekday(anchor);
  return {
    kind: "COUNT",
    answer: ans,
    wrong: wrongNumbers(ans, [ans + 7, ans - 7, ans + 1, ans - 1, ans - 6, ans + 6].filter((v) => v >= 1 && v <= len), 1).filter((v) => v <= len),
    show: (l, v) => fmtDate(l, date(y, m, Number(v))),
    stem: (l) => {
      const ask = diff === "Hard"
        ? t(l, `On which date was the last ${wd(l, target)} of ${mon(l, m)} ${y}?`, `${mon(l, m)} ${y} का अंतिम ${wd(l, target)} किस तिथि को था?`, `${mon(l, m)} ${y} ਦਾ ਆਖਰੀ ${wd(l, target)} ਕਿਸ ਤਾਰੀਖ ਨੂੰ ਸੀ?`)
        : t(l, `On which date was the ${nth(l, k)} ${wd(l, target)} of ${mon(l, m)} ${y}?`, `${mon(l, m)} ${y} का ${nth(l, k)} ${wd(l, target)} किस तिथि को था?`, `${mon(l, m)} ${y} ਦਾ ${nth(l, k)} ${wd(l, target)} ਕਿਸ ਤਾਰੀਖ ਨੂੰ ਸੀ?`);
      return `${knownOn(l, anchor, w)} ${ask}`;
    },
    explain: (l) => {
      const lines: string[] = [];
      if (anchor.d !== 1) {
        const back = anchor.d - 1;
        lines.push(t(l, `1 ${mon(l, m)} is ${back} days before ${fmtDate(l, anchor, false)}.`, `1 ${mon(l, m)}, ${fmtDate(l, anchor, false)} से ${back} दिन पहले है।`, `1 ${mon(l, m)}, ${fmtDate(l, anchor, false)} ਤੋਂ ${back} ਦਿਨ ਪਹਿਲਾਂ ਹੈ।`), weeksLine(l, back), moveLine(l, w, back % 7, -1));
      }
      lines.push(t(l, `1 ${mon(l, m)} was a ${wd(l, first)}, so the first ${wd(l, target)} was on the ${firstHit}${l === "en" ? suffix(firstHit) : ""}.`, `1 ${mon(l, m)} को ${wd(l, first)} था, इसलिए पहला ${wd(l, target)} ${firstHit} तारीख को था।`, `1 ${mon(l, m)} ਨੂੰ ${wd(l, first)} ਸੀ, ਇਸ ਲਈ ਪਹਿਲਾ ${wd(l, target)} ${firstHit} ਤਾਰੀਖ ਨੂੰ ਸੀ।`));
      const seq: number[] = [];
      for (let d = firstHit; d <= len; d += 7) seq.push(d);
      lines.push(t(l, `Adding 7 each time: ${seq.join(", ")}.`, `हर बार 7 जोड़ने पर: ${seq.join(", ")}।`, `ਹਰ ਵਾਰ 7 ਜੋੜਨ ਤੇ: ${seq.join(", ")}।`));
      if (diff === "Hard") lines.push(t(l, `${mon(l, m)} ${y} has ${len} days, so the last one is the ${ans}${suffix(ans)}.`, `${mon(l, m)} ${y} में ${len} दिन हैं, इसलिए अंतिम ${ans} तारीख है।`, `${mon(l, m)} ${y} ਵਿੱਚ ${len} ਦਿਨ ਹਨ, ਇਸ ਲਈ ਆਖਰੀ ${ans} ਤਾਰੀਖ ਹੈ।`));
      return lines;
    },
    facts: { type: "nth-weekday-date", y, m, target, k: diff === "Hard" ? "last" : k, ans },
  };
};
const suffix = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th");
