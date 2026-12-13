/**
 * CLK-001 exam-v2 forms for clocks that gain or lose time: CLK-QL-010 to CLK-QL-017.
 * Every moment is counted in whole seconds from midnight at the start of day 0, so
 * no answer is rounded.
 */

import {
  daysVal, F, Frac, hoursMinutes, minSec, minutes, Rng, tri, val, wall, WEEKDAYS, type Tri, type Val,
} from "./clk2-core";
import { fill, L, type Built, type Form } from "./clk2-form";

const HR = 3600;
const DAY = 86400;

const GAINS = L("gains", "आगे हो जाती है", "ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ");

/** "gains 32 8/11 minutes" / "loses ..." as an option. Positive = gains. */
function gainLossVal(v: Frac): Val {
  const m = v.abs();
  const sec = m.mul(60);
  const amount = sec.isInt() ? minSec(m).t : minutes(m).t;
  if (v.cmp(0) >= 0) {
    return val("gl:" + v.key(), fill(L("Gains {0}", "{0} आगे हो जाती है", "{0} ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ"), amount));
  }
  return val("gl:" + v.key(), fill(L("Loses {0}", "{0} पीछे रह जाती है", "{0} ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ"), amount));
}
void GAINS;

const verbGainLose = (gain: boolean): Tri =>
  gain ? L("gains", "आगे हो जाती है", "ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ") : L("loses", "पीछे रह जाती है", "ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ");

/** Stem fragment "gains 4 minutes every hour" in natural word order for each language. */
function rateText(gain: boolean, amount: Tri, per: Tri): Tri {
  return gain
    ? fill(L("gains {0} every {1}", "हर {1} में {0} आगे हो जाती है", "ਹਰ {1} ਵਿੱਚ {0} ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ"), amount, per)
    : fill(L("loses {0} every {1}", "हर {1} में {0} पीछे रह जाती है", "ਹਰ {1} ਵਿੱਚ {0} ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ"), amount, per);
}

const HOUR = L("hour", "घंटे", "ਘੰਟੇ");
const DAY24 = L("24 hours", "24 घंटे", "24 ਘੰਟਿਆਂ");
const SET_RIGHT = L("It is set right at {0}.", "इसे {0} सही समय से मिलाया जाता है।", "ਇਸ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ।");

function minsT(n: number | Frac): Tri {
  return minSec(Frac.of(n)).t;
}

/** Wall time for an option. Clock readings carry no weekday; correct times may. */
const W = (sec: number, weekday0?: number) => wall(sec, weekday0 === undefined ? {} : { weekday0 });

/* ------------------------------------------------------------------ */
/* CLK-QL-010 What the faulty clock shows                              */
/* ------------------------------------------------------------------ */

const f010Shown: Form = {
  id: "CLK2_GAIN_SHOWN_AT",
  ql: "CLK-QL-010",
  diff: "Easy",
  title: "Reading of a clock that gains or loses a fixed number of minutes each hour",
  build(r) {
    const gain = r.next() < 0.6;
    const g = r.int(2, 5);
    const start = r.int(6, 10) * HR;
    const h = r.int(3, 9);
    const sign = gain ? 1 : -1;
    const shown = start + h * HR + sign * g * h * 60;
    const trueT = start + h * HR;
    return {
      params: { gain, perHour: g, start, hours: h },
      stem: fill(
        L(
          "A clock {0}. {1} What time will it show at {2} the same day?",
          "एक घड़ी {0}। {1} उसी दिन {2} यह घड़ी क्या समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ {0}। {1} ਉਸੇ ਦਿਨ {2} ਇਹ ਘੜੀ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        rateText(gain, minsT(g), HOUR), fill(SET_RIGHT, W(start).t), W(trueT).t,
      ),
      answer: W(shown),
      wrongs: [W(trueT - sign * g * h * 60), W(shown + sign * g * 60), W(shown - sign * g * 60), W(trueT), W(shown + sign * g * 120)],
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start).t, W(trueT).t, h),
        fill(
          gain
            ? L("In {0} hours the clock gains {0} × {1} = {2} minutes, so it is {2} minutes ahead.", "{0} घंटे में घड़ी {0} × {1} = {2} मिनट आगे हो जाती है।", "{0} ਘੰਟਿਆਂ ਵਿੱਚ ਘੜੀ {0} × {1} = {2} ਮਿੰਟ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ।")
            : L("In {0} hours the clock loses {0} × {1} = {2} minutes, so it is {2} minutes behind.", "{0} घंटे में घड़ी {0} × {1} = {2} मिनट पीछे रह जाती है।", "{0} ਘੰਟਿਆਂ ਵਿੱਚ ਘੜੀ {0} × {1} = {2} ਮਿੰਟ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ।"),
          h, g, g * h,
        ),
        fill(L("It shows {0} {1} {2} minutes = {3}.", "घड़ी {0} {1} {2} मिनट = {3} दिखाएगी।", "ਘੜੀ {0} {1} {2} ਮਿੰਟ = {3} ਦਿਖਾਵੇਗੀ।"), W(trueT).t, gain ? "+" : "−", g * h, W(shown).t),
      ],
    };
  },
};

const f010Actual: Form = {
  id: "CLK2_ACTUAL_FROM_SHOWN",
  ql: "CLK-QL-010",
  diff: "Medium",
  title: "Correct time from the reading of a clock that gains or loses each hour",
  build(r) {
    const gain = r.next() < 0.6;
    const g = r.pick([2, 3, 4, 5, 6, 10]);
    const start = r.int(6, 10) * HR;
    const h = r.int(3, 9);
    const perShownHour = gain ? 60 + g : 60 - g;
    const shownElapsedMin = h * perShownHour;
    const shown = start + shownElapsedMin * 60;
    const trueT = start + h * HR;
    const sign = gain ? 1 : -1;
    // Naive: take g minutes off for every hour the clock shows.
    const naive = shown - sign * g * shownElapsedMin; // seconds: g min per 60 shown minutes = g s per shown minute
    return {
      params: { gain, perHour: g, start, trueHours: h },
      stem: fill(
        L(
          "A clock {0}. {1} When it shows {2} the same day, what is the correct time?",
          "एक घड़ी {0}। {1} जब उसी दिन यह {2} दिखाती है, तब सही समय क्या है?",
          "ਇੱਕ ਘੜੀ {0}। {1} ਜਦੋਂ ਉਸੇ ਦਿਨ ਇਹ {2} ਦਿਖਾਉਂਦੀ ਹੈ, ਤਾਂ ਸਹੀ ਸਮਾਂ ਕੀ ਹੈ?",
        ),
        rateText(gain, minsT(g), HOUR), fill(SET_RIGHT, W(start).t), W(shown).t,
      ),
      answer: W(trueT),
      wrongs: [W(Math.round(naive / 60) * 60), W(trueT + sign * g * 60), W(trueT - sign * g * 60), W(shown), W(trueT - sign * g * h * 60)],
      steps: [
        fill(
          L("In 1 correct hour the clock moves through {0} minutes.", "1 सही घंटे में घड़ी {0} मिनट आगे बढ़ती है।", "1 ਸਹੀ ਘੰਟੇ ਵਿੱਚ ਘੜੀ {0} ਮਿੰਟ ਅੱਗੇ ਵਧਦੀ ਹੈ।"),
          perShownHour,
        ),
        fill(L("From {0} to {1} the clock has moved {2} minutes.", "{0} से {1} तक घड़ी {2} मिनट आगे बढ़ी है।", "{0} ਤੋਂ {1} ਤੱਕ ਘੜੀ {2} ਮਿੰਟ ਅੱਗੇ ਵਧੀ ਹੈ।"), W(start).t, W(shown).t, shownElapsedMin),
        fill(L("Correct time passed = {0} ÷ {1} = {2} hours.", "बीता सही समय = {0} ÷ {1} = {2} घंटे।", "ਬੀਤਿਆ ਸਹੀ ਸਮਾਂ = {0} ÷ {1} = {2} ਘੰਟੇ।"), shownElapsedMin, perShownHour, h),
        fill(L("Correct time = {0} + {1} hours = {2}.", "सही समय = {0} + {1} घंटे = {2}।", "ਸਹੀ ਸਮਾਂ = {0} + {1} ਘੰਟੇ = {2}।"), W(start).t, h, W(trueT).t),
      ],
    };
  },
};

const f010Seconds: Form = {
  id: "CLK2_GAIN_SECONDS_IN_MINUTES",
  ql: "CLK-QL-010",
  diff: "Hard",
  title: "Reading of a watch that gains or loses some seconds every few minutes",
  build(r) {
    const gain = r.next() < 0.5;
    const [s, k] = r.pick([[5, 3], [3, 2], [4, 5], [6, 5], [2, 3], [5, 4]] as const);
    const start = r.int(6, 9) * HR;
    const h = r.int(5, 14);
    const errSec = (s * 60 * h) / k;
    if (!Number.isInteger(errSec)) return null;
    const sign = gain ? 1 : -1;
    const trueT = start + h * HR;
    const shown = trueT + sign * errSec;
    const per = fill(L("{0} minutes", "{0} मिनट", "{0} ਮਿੰਟ"), k);
    const amount = fill(L("{0} seconds", "{0} सेकंड", "{0} ਸਕਿੰਟ"), s);
    return {
      params: { gain, seconds: s, everyMinutes: k, start, hours: h },
      stem: fill(
        L(
          "A watch {0}. {1} What time will it show at {2} the same day?",
          "एक घड़ी {0}। {1} उसी दिन {2} यह घड़ी क्या समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ {0}। {1} ਉਸੇ ਦਿਨ {2} ਇਹ ਘੜੀ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        rateText(gain, amount, per), fill(SET_RIGHT, W(start).t), W(trueT).t,
      ),
      answer: wall(shown, { showSeconds: true }),
      wrongs: [
        wall(trueT - sign * errSec, { showSeconds: true }),
        wall(trueT + sign * Math.round(errSec / 2), { showSeconds: true }),
        wall(trueT + sign * errSec * 2, { showSeconds: true }),
        wall(trueT, { showSeconds: true }),
        wall(shown + sign * 60, { showSeconds: true }),
      ],
      steps: [
        fill(L("From {0} to {1} is {2} hours = {3} minutes.", "{0} से {1} तक {2} घंटे = {3} मिनट हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ = {3} ਮਿੰਟ ਹਨ।"), W(start).t, W(trueT).t, h, 60 * h),
        fill(
          L("Change = {0} × {1}/{2} = {3} seconds = {4}.", "बदलाव = {0} × {1}/{2} = {3} सेकंड = {4}।", "ਬਦਲਾਅ = {0} × {1}/{2} = {3} ਸਕਿੰਟ = {4}।"),
          60 * h, s, k, errSec, minSec(F(errSec, 60)).t,
        ),
        fill(L("The watch shows {0}.", "घड़ी {0} दिखाएगी।", "ਘੜੀ {0} ਦਿਖਾਵੇਗੀ।"), wall(shown, { showSeconds: true }).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-011 Gain or loss over a period                               */
/* ------------------------------------------------------------------ */

const f011Scaled: Form = {
  id: "CLK2_DAY_RATE_SCALED",
  ql: "CLK-QL-011",
  diff: "Easy",
  title: "Reading after part of a day for a clock with a daily gain or loss",
  build(r) {
    const gain = r.next() < 0.5;
    const L24 = r.pick([12, 16, 18, 20, 24, 30, 36, 48]);
    const start = r.int(5, 9) * HR;
    const h = r.pick([6, 8, 9, 12, 15]);
    const errSec = (L24 * 60 * h) / 24;
    if (!Number.isInteger(errSec) || errSec % 30 !== 0) return null;
    const sign = gain ? 1 : -1;
    const trueT = start + h * HR;
    const shown = trueT + sign * errSec;
    return {
      params: { gain, perDay: L24, start, hours: h },
      stem: fill(
        L(
          "A clock {0}. {1} What time will it show at {2} the same day?",
          "एक घड़ी {0}। {1} उसी दिन {2} यह घड़ी क्या समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ {0}। {1} ਉਸੇ ਦਿਨ {2} ਇਹ ਘੜੀ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        rateText(gain, minsT(L24), DAY24), fill(SET_RIGHT, W(start).t), W(trueT).t,
      ),
      answer: wall(shown),
      wrongs: [wall(trueT - sign * errSec), wall(trueT + sign * L24 * 60), wall(trueT + sign * errSec * 2), wall(trueT), wall(trueT + sign * (errSec + 60))],
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start).t, W(trueT).t, h),
        fill(L("Change in {0} hours = {1} × {0}/24 = {2}.", "{0} घंटे में बदलाव = {1} × {0}/24 = {2}।", "{0} ਘੰਟਿਆਂ ਵਿੱਚ ਬਦਲਾਅ = {1} × {0}/24 = {2}।"), h, L24, minsT(F(errSec, 60))),
        fill(L("The clock shows {0}.", "घड़ी {0} दिखाएगी।", "ਘੜੀ {0} ਦਿਖਾਵੇਗੀ।"), wall(shown).t),
      ],
    };
  },
};

const f011PerDay: Form = {
  id: "CLK2_DAY_ERROR_FROM_RATE",
  ql: "CLK-QL-011",
  diff: "Medium",
  title: "Gain or loss in a day from seconds lost every few minutes",
  build(r) {
    const gain = r.next() < 0.5;
    const [s, k] = r.pick([[5, 3], [3, 2], [4, 5], [6, 5], [2, 3], [5, 4], [3, 4], [1, 2]] as const);
    const perDay = F(s * 1440, k * 60); // minutes
    const sign = gain ? 1 : -1;
    return {
      params: { gain, seconds: s, everyMinutes: k },
      stem: fill(
        L(
          "A watch {0}. How much time will it {1} in a day (24 hours)?",
          "एक घड़ी {0}। एक दिन (24 घंटे) में यह कितनी {1}?",
          "ਇੱਕ ਘੜੀ {0}। ਇੱਕ ਦਿਨ (24 ਘੰਟਿਆਂ) ਵਿੱਚ ਇਹ ਕਿੰਨੀ {1}?",
        ),
        rateText(gain, fill(L("{0} seconds", "{0} सेकंड", "{0} ਸਕਿੰਟ"), s), fill(L("{0} minutes", "{0} मिनट", "{0} ਮਿੰਟ"), k)),
        gain ? L("gain", "आगे हो जाएगी", "ਅੱਗੇ ਹੋ ਜਾਵੇਗੀ") : L("lose", "पीछे रह जाएगी", "ਪਿੱਛੇ ਰਹਿ ਜਾਵੇਗੀ"),
      ),
      answer: minSec(perDay),
      wrongs: [minSec(perDay.div(2)), minSec(perDay.mul(2)), minSec(F(s * 60, k * 60)), minSec(perDay.add(4)), minSec(perDay.sub(4).cmp(0) > 0 ? perDay.sub(4) : perDay.add(8))],
      steps: [
        L("A day has 24 × 60 = 1440 minutes.", "एक दिन में 24 × 60 = 1440 मिनट होते हैं।", "ਇੱਕ ਦਿਨ ਵਿੱਚ 24 × 60 = 1440 ਮਿੰਟ ਹੁੰਦੇ ਹਨ।"),
        fill(
          L("Change in a day = 1440 × {0}/{1} = {2} seconds.", "एक दिन में बदलाव = 1440 × {0}/{1} = {2} सेकंड।", "ਇੱਕ ਦਿਨ ਵਿੱਚ ਬਦਲਾਅ = 1440 × {0}/{1} = {2} ਸਕਿੰਟ।"),
          s, k, perDay.mul(60).mixed(),
        ),
        fill(L("{0} seconds = {1}.", "{0} सेकंड = {1}।", "{0} ਸਕਿੰਟ = {1}।"), perDay.mul(60).mixed(), minSec(perDay).t),
      ],
      ...(sign ? {} : {}),
    };
  },
};

const f011FastBy: Form = {
  id: "CLK2_WHEN_FAST_OR_SLOW_BY",
  ql: "CLK-QL-011",
  diff: "Hard",
  title: "When a clock with a daily gain or loss will be a given amount fast or slow",
  build(r) {
    const gain = r.next() < 0.5;
    const g = r.pick([5, 6, 8, 10, 12, 15, 20]);
    const target = r.pick([30, 40, 45, 60]);
    const hours = F(24 * target, g);
    if (!hours.isInt() || hours.n < 30 || hours.n > 240) return null;
    const wd = r.int(0, 6);
    const startH = r.int(6, 10);
    const start = startH * HR;
    const end = start + hours.n * HR;
    const what = gain ? fill(L("{0} minutes fast", "{0} मिनट आगे", "{0} ਮਿੰਟ ਅੱਗੇ"), target) : fill(L("{0} minutes slow", "{0} मिनट पीछे", "{0} ਮਿੰਟ ਪਿੱਛੇ"), target);
    const sign = gain ? 1 : -1;
    return {
      params: { gain, perDay: g, target, weekday: wd, startHour: startH },
      stem: fill(
        L(
          "A clock is set right at {0}. It {1}. When will it be {2}?",
          "एक घड़ी को {0} सही समय से मिलाया जाता है। यह {1}। यह कब {2} होगी?",
          "ਇੱਕ ਘੜੀ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਹ {1}। ਇਹ ਕਦੋਂ {2} ਹੋਵੇਗੀ?",
        ),
        W(start, wd).t, rateText(gain, minsT(g), DAY24), what,
      ),
      answer: W(end, wd),
      wrongs: [W(end - DAY, wd), W(end + DAY, wd), W(end + sign * target * 60, wd), W(start + (hours.n / 2) * HR, wd), W(end - 12 * HR, wd)],
      steps: [
        fill(L("The clock changes by {0} minutes every 24 hours.", "घड़ी हर 24 घंटे में {0} मिनट बदलती है।", "ਘੜੀ ਹਰ 24 ਘੰਟਿਆਂ ਵਿੱਚ {0} ਮਿੰਟ ਬਦਲਦੀ ਹੈ।"), g),
        fill(L("To change by {0} minutes it needs 24 × {0}/{1} = {2} hours.", "{0} मिनट बदलने में 24 × {0}/{1} = {2} घंटे लगेंगे।", "{0} ਮਿੰਟ ਬਦਲਣ ਵਿੱਚ 24 × {0}/{1} = {2} ਘੰਟੇ ਲੱਗਣਗੇ।"), target, g, hours.n),
        fill(L("{0} hours after {1} is {2}.", "{1} के {0} घंटे बाद {2} होगा।", "{1} ਤੋਂ {0} ਘੰਟੇ ਬਾਅਦ {2} ਹੋਵੇਗਾ।"), hours.n, W(start, wd).t, W(end, wd).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-012 Clock that starts with an error                          */
/* ------------------------------------------------------------------ */

const f012Offset: Form = {
  id: "CLK2_FIXED_OFFSET",
  ql: "CLK-QL-012",
  diff: "Easy",
  title: "Clock that is a fixed number of minutes fast or slow",
  build(r) {
    const fast = r.next() < 0.5;
    const o = r.pick([5, 7, 8, 10, 12, 15, 20]);
    const shown = (r.int(8, 17) * 60 + 5 * r.int(0, 11)) * 60;
    const actual = shown - (fast ? o : -o) * 60;
    const meet = actual + 5 * r.int(4, 14) * 60;
    const left = (meet - actual) / 60;
    const naive = (meet - shown) / 60;
    if (naive <= 0) return null;
    return {
      params: { fast, offset: o, shown, meeting: meet },
      stem: fill(
        L(
          "A wall clock is {0} minutes {1}, but otherwise it keeps correct time. It now shows {2}. A train leaves at {3} (correct time). How many minutes are left before the train leaves?",
          "एक दीवार घड़ी {0} मिनट {1} है, बाकी वह सही चलती है। अभी वह {2} दिखा रही है। एक ट्रेन सही समय के अनुसार {3} छूटती है। ट्रेन छूटने में कितने मिनट बचे हैं?",
          "ਇੱਕ ਕੰਧ-ਘੜੀ {0} ਮਿੰਟ {1} ਹੈ, ਬਾਕੀ ਉਹ ਸਹੀ ਚੱਲਦੀ ਹੈ। ਹੁਣ ਉਹ {2} ਦਿਖਾ ਰਹੀ ਹੈ। ਇੱਕ ਰੇਲਗੱਡੀ ਸਹੀ ਸਮੇਂ ਅਨੁਸਾਰ {3} ਚੱਲਦੀ ਹੈ। ਰੇਲਗੱਡੀ ਚੱਲਣ ਵਿੱਚ ਕਿੰਨੇ ਮਿੰਟ ਬਾਕੀ ਹਨ?",
        ),
        o, fast ? L("fast", "आगे", "ਅੱਗੇ") : L("slow", "पीछे", "ਪਿੱਛੇ"), W(shown).t, W(meet).t,
      ),
      answer: minutes(F(left)),
      wrongs: [minutes(F(naive)), minutes(F(fast ? naive - o : naive + o)), minutes(F(left + o)), minutes(F(left - o > 0 ? left - o : left + 2 * o)), minutes(F(left + 5))],
      steps: [
        fill(
          fast
            ? L("The clock is {0} minutes fast, so the correct time is {1} − {0} minutes = {2}.", "घड़ी {0} मिनट आगे है, इसलिए सही समय = {1} − {0} मिनट = {2}।", "ਘੜੀ {0} ਮਿੰਟ ਅੱਗੇ ਹੈ, ਇਸ ਲਈ ਸਹੀ ਸਮਾਂ = {1} − {0} ਮਿੰਟ = {2}।")
            : L("The clock is {0} minutes slow, so the correct time is {1} + {0} minutes = {2}.", "घड़ी {0} मिनट पीछे है, इसलिए सही समय = {1} + {0} मिनट = {2}।", "ਘੜੀ {0} ਮਿੰਟ ਪਿੱਛੇ ਹੈ, ਇਸ ਲਈ ਸਹੀ ਸਮਾਂ = {1} + {0} ਮਿੰਟ = {2}।"),
          o, W(shown).t, W(actual).t,
        ),
        fill(L("From {0} to {1} there are {2} minutes.", "{0} से {1} तक {2} मिनट हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਮਿੰਟ ਹਨ।"), W(actual).t, W(meet).t, left),
      ],
    };
  },
};

const f012SlowGains: Form = {
  id: "CLK2_SLOW_CLOCK_GAINS_CORRECT_WHEN",
  ql: "CLK-QL-012",
  diff: "Medium",
  title: "When a slow clock that gains (or a fast clock that loses) shows the correct time",
  build(r) {
    const slow = r.next() < 0.5;
    const o = r.pick([4, 5, 6, 8, 9, 10, 12, 15]);
    const g = r.pick([1, 2, 3, 4, 5, 6]);
    const mins = F(o * 60, g);
    if (!mins.isInt() || mins.n < 60 || mins.n > 12 * 60) return null;
    const start = (r.int(6, 10) * 60 + 5 * r.int(0, 6)) * 60;
    const end = start + mins.n * 60;
    if (end >= DAY) return null;
    return {
      params: { slow, offset: o, perHour: g, start },
      stem: fill(
        L(
          "At {0} a clock is {1} minutes {2}. It {3}. At what time will it show the correct time?",
          "{0} एक घड़ी {1} मिनट {2} है। यह {3}। यह किस समय सही समय दिखाएगी?",
          "{0} ਇੱਕ ਘੜੀ {1} ਮਿੰਟ {2} ਹੈ। ਇਹ {3}। ਇਹ ਕਿਸ ਸਮੇਂ ਸਹੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        W(start).t, o, slow ? L("slow", "पीछे", "ਪਿੱਛੇ") : L("fast", "आगे", "ਅੱਗੇ"), rateText(slow, minsT(g), HOUR),
      ),
      answer: W(end),
      wrongs: [W(start + o * g * 60), W(end + HR), W(end - HR), W(start + mins.n * 30), W(end + o * 60)],
      steps: [
        fill(
          slow
            ? L("The clock is {0} minutes behind and catches up {1} minutes every hour.", "घड़ी {0} मिनट पीछे है और हर घंटे {1} मिनट की दूरी पूरी करती है।", "ਘੜੀ {0} ਮਿੰਟ ਪਿੱਛੇ ਹੈ ਅਤੇ ਹਰ ਘੰਟੇ {1} ਮਿੰਟ ਦੀ ਦੂਰੀ ਪੂਰੀ ਕਰਦੀ ਹੈ।")
            : L("The clock is {0} minutes ahead and falls back {1} minutes every hour.", "घड़ी {0} मिनट आगे है और हर घंटे {1} मिनट पीछे आती है।", "ਘੜੀ {0} ਮਿੰਟ ਅੱਗੇ ਹੈ ਅਤੇ ਹਰ ਘੰਟੇ {1} ਮਿੰਟ ਪਿੱਛੇ ਆਉਂਦੀ ਹੈ।"),
          o, g,
        ),
        fill(L("Time needed = {0} ÷ {1} hours = {2}.", "लगने वाला समय = {0} ÷ {1} घंटे = {2}।", "ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ = {0} ÷ {1} ਘੰਟੇ = {2}।"), o, g, hoursMinutes(mins).t),
        fill(L("{0} after {1} is {2}.", "{1} के {0} बाद {2} होगा।", "{1} ਤੋਂ {0} ਬਾਅਦ {2} ਹੋਵੇਗਾ।"), hoursMinutes(mins).t, W(start).t, W(end).t),
      ],
    };
  },
};

const f012FastLoses: Form = {
  id: "CLK2_OFFSET_AND_RATE_SHOWN_AT",
  ql: "CLK-QL-012",
  diff: "Hard",
  title: "Reading of a clock that starts fast or slow and also gains or loses",
  build(r) {
    const fastStart = r.next() < 0.5;
    const gain = r.next() < 0.5;
    const o = r.pick([3, 4, 5, 6, 8, 10]);
    const g = r.pick([1, 2, 3]);
    const h = r.int(3, 10);
    const start = r.int(6, 10) * HR;
    const trueT = start + h * HR;
    const err = (fastStart ? o : -o) + (gain ? g * h : -g * h);
    const shown = trueT + err * 60;
    const errText = (e: number): Tri =>
      e === 0
        ? L("exactly right", "बिल्कुल सही", "ਬਿਲਕੁਲ ਸਹੀ")
        : e > 0
          ? fill(L("{0} minutes fast", "{0} मिनट आगे", "{0} ਮਿੰਟ ਅੱਗੇ"), e)
          : fill(L("{0} minutes slow", "{0} मिनट पीछे", "{0} ਮਿੰਟ ਪਿੱਛੇ"), -e);
    const wrongErr = [(fastStart ? o : -o) - (gain ? g * h : -g * h), gain ? g * h : -g * h, fastStart ? o : -o, err + (gain ? g : -g), -err];
    return {
      params: { fastStart, offset: o, gain, perHour: g, start, hours: h },
      stem: fill(
        L(
          "At {0} a clock is {1} minutes {2}. It {3}. What time will it show at {4} the same day?",
          "{0} एक घड़ी {1} मिनट {2} है। यह {3}। उसी दिन {4} यह घड़ी क्या समय दिखाएगी?",
          "{0} ਇੱਕ ਘੜੀ {1} ਮਿੰਟ {2} ਹੈ। ਇਹ {3}। ਉਸੇ ਦਿਨ {4} ਇਹ ਘੜੀ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        W(start).t, o, fastStart ? L("fast", "आगे", "ਅੱਗੇ") : L("slow", "पीछे", "ਪਿੱਛੇ"), rateText(gain, minsT(g), HOUR), W(trueT).t,
      ),
      answer: W(shown),
      wrongs: wrongErr.map((e) => W(trueT + e * 60)),
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start).t, W(trueT).t, h),
        fill(
          L("In that time it {0} {1} × {2} = {3} minutes.", "इस समय में यह {1} × {2} = {3} मिनट {0}।", "ਇਸ ਸਮੇਂ ਵਿੱਚ ਇਹ {1} × {2} = {3} ਮਿੰਟ {0}।"),
          verbGainLose(gain), h, g, g * h,
        ),
        fill(
          L("Error at {0}: {1}{2} {3} = {4}.", "{0} पर त्रुटि: {1}{2} {3} = {4}।", "{0} ਉੱਤੇ ਗਲਤੀ: {1}{2} {3} = {4}।"),
          W(trueT).t, fastStart ? "+" : "−", o, gain ? `+ ${g * h}` : `− ${g * h}`, errText(err),
        ),
        fill(L("So the clock shows {0}.", "इसलिए घड़ी {0} दिखाएगी।", "ਇਸ ਲਈ ਘੜੀ {0} ਦਿਖਾਵੇਗੀ।"), W(shown).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-013 Finding the rate from readings                           */
/* ------------------------------------------------------------------ */

const f013PerDay: Form = {
  id: "CLK2_RATE_FROM_ONE_READING",
  ql: "CLK-QL-013",
  diff: "Easy",
  title: "Daily gain or loss from one later reading",
  build(r) {
    const gain = r.next() < 0.5;
    const days = r.int(2, 6);
    const perDay = r.pick([2, 3, 4, 5, 6, 8, 10]);
    const wd = r.int(0, 6);
    const startH = r.pick([8, 9, 10, 12]);
    const start = startH * HR;
    const trueT = start + days * DAY;
    const total = perDay * days;
    const shown = trueT + (gain ? total : -total) * 60;
    return {
      params: { gain, perDay, days, weekday: wd, startHour: startH },
      stem: fill(
        L(
          "A clock is set right at {0}. At {1} (correct time) it shows {2}. How many minutes does it {3} in a day?",
          "एक घड़ी को {0} सही समय से मिलाया गया। {1} (सही समय) पर यह {2} दिखाती है। यह एक दिन में कितने मिनट {3}?",
          "ਇੱਕ ਘੜੀ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। {1} (ਸਹੀ ਸਮਾਂ) ਉੱਤੇ ਇਹ {2} ਦਿਖਾਉਂਦੀ ਹੈ। ਇਹ ਇੱਕ ਦਿਨ ਵਿੱਚ ਕਿੰਨੇ ਮਿੰਟ {3}?",
        ),
        W(start, wd).t, W(trueT, wd).t, W(shown).t,
        gain ? L("gain", "आगे होती है", "ਅੱਗੇ ਹੁੰਦੀ ਹੈ") : L("lose", "पीछे रहती है", "ਪਿੱਛੇ ਰਹਿੰਦੀ ਹੈ"),
      ),
      answer: minutes(F(perDay)),
      wrongs: [minutes(F(total)), minutes(F(total, days + 1)), minutes(F(total, days - 1 || 1).eq(perDay) ? F(perDay + 1) : F(total, days - 1)), minutes(F(perDay * 2)), minutes(F(perDay + 1))],
      steps: [
        fill(L("From {0} to {1} is {2} days.", "{0} से {1} तक {2} दिन हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਦਿਨ ਹਨ।"), W(start, wd).t, W(trueT, wd).t, days),
        fill(L("In that time the clock is {0} minutes {1}.", "इतने समय में घड़ी {0} मिनट {1} हो गई।", "ਇੰਨੇ ਸਮੇਂ ਵਿੱਚ ਘੜੀ {0} ਮਿੰਟ {1} ਹੋ ਗਈ।"), total, gain ? L("fast", "आगे", "ਅੱਗੇ") : L("slow", "पीछे", "ਪਿੱਛੇ")),
        fill(L("Per day: {0} ÷ {1} = {2} minutes.", "प्रति दिन: {0} ÷ {1} = {2} मिनट।", "ਪ੍ਰਤੀ ਦਿਨ: {0} ÷ {1} = {2} ਮਿੰਟ।"), total, days, perDay),
      ],
    };
  },
};

const f013TwoReadings: Form = {
  id: "CLK2_RATE_FROM_TWO_READINGS",
  ql: "CLK-QL-013",
  diff: "Medium",
  title: "Hourly gain or loss from two readings of a slow (or fast) clock",
  build(r) {
    const gain = r.next() < 0.5;
    const e1 = r.int(1, 6);
    const h = r.int(3, 10);
    const perHourSec = r.pick([10, 12, 15, 20, 30, 40, 45, 60, 90]);
    const totalSec = perHourSec * h;
    if (totalSec % 60 !== 0 && totalSec % 30 !== 0) return null;
    const e2 = F(e1 * 60 + totalSec, 60); // minutes
    const start = r.int(6, 10) * HR;
    const end = start + h * HR;
    const state = gain ? L("fast", "आगे", "ਅੱਗੇ") : L("slow", "पीछे", "ਪਿੱਛੇ");
    return {
      params: { gain, first: e1, hours: h, perHourSeconds: perHourSec },
      stem: fill(
        L(
          "At {0} a clock is {1} {2}. At {3} the same day it is {4} {2}. How much does it {5} every hour?",
          "{0} एक घड़ी {1} {2} है। उसी दिन {3} यह {4} {2} है। यह हर घंटे कितनी {5}?",
          "{0} ਇੱਕ ਘੜੀ {1} {2} ਹੈ। ਉਸੇ ਦਿਨ {3} ਇਹ {4} {2} ਹੈ। ਇਹ ਹਰ ਘੰਟੇ ਕਿੰਨੀ {5}?",
        ),
        W(start).t, minsT(e1), state, W(end).t, minsT(e2),
        gain ? L("gain", "आगे होती है", "ਅੱਗੇ ਹੁੰਦੀ ਹੈ") : L("lose", "पीछे रहती है", "ਪਿੱਛੇ ਰਹਿੰਦੀ ਹੈ"),
      ),
      answer: minSec(F(perHourSec, 60)),
      wrongs: [minSec(F(totalSec, 60)), minSec(e2.div(h)), minSec(e2.add(e1).div(h)), minSec(F(totalSec, 60 * (h + 1))), minSec(F(perHourSec * 2, 60))],
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start).t, W(end).t, h),
        fill(L("The error grew from {0} to {1}, a change of {2}.", "त्रुटि {0} से बढ़कर {1} हो गई, यानी {2} का बदलाव।", "ਗਲਤੀ {0} ਤੋਂ ਵਧ ਕੇ {1} ਹੋ ਗਈ, ਭਾਵ {2} ਦਾ ਬਦਲਾਅ।"), minsT(e1), minsT(e2), minsT(F(totalSec, 60))),
        fill(L("Per hour: {0} ÷ {1} = {2}.", "प्रति घंटा: {0} ÷ {1} = {2}।", "ਪ੍ਰਤੀ ਘੰਟਾ: {0} ÷ {1} = {2}।"), minsT(F(totalSec, 60)), h, minsT(F(perHourSec, 60))),
      ],
    };
  },
};

const f013SlowThenFast: Form = {
  id: "CLK2_SLOW_THEN_FAST_WHEN_CORRECT",
  ql: "CLK-QL-013",
  diff: "Hard",
  title: "Clock slow at one reading and fast at a later one: when was it correct?",
  build(r) {
    const wd = r.int(0, 3);
    const startH = r.pick([8, 9, 10, 12]);
    const days = r.int(3, 7);
    const extra = r.pick([0, 2, 3, 4, 6]);
    const E = days * 24 + extra;
    const a = r.int(1, 5); // minutes slow at the start
    const c = r.int(10, E - 10); // hours until correct
    const bSec = (60 * a * (E - c)) / c;
    if (!Number.isInteger(bSec) || bSec < 60 || bSec > 600 || bSec % 6 !== 0) return null;
    const start = startH * HR;
    const end = start + E * HR;
    const correct = start + c * HR;
    const totalGainSec = 60 * a + bSec;
    const swapped = (bSec * E) / totalGainSec; // hours, using b instead of a
    const mid = Math.round(E / 2);
    return {
      params: { weekday: wd, startHour: startH, hours: E, slow: a, fastSeconds: bSec },
      stem: fill(
        L(
          "A clock is {0} slow at {1}. It is {2} fast at {3}. It gains at a steady rate. When did it show the correct time?",
          "{1} एक घड़ी {0} पीछे है। {3} यह {2} आगे है। यह एक समान दर से आगे होती है। इसने सही समय कब दिखाया?",
          "{1} ਇੱਕ ਘੜੀ {0} ਪਿੱਛੇ ਹੈ। {3} ਇਹ {2} ਅੱਗੇ ਹੈ। ਇਹ ਇੱਕੋ ਦਰ ਨਾਲ ਅੱਗੇ ਹੁੰਦੀ ਹੈ। ਇਸ ਨੇ ਸਹੀ ਸਮਾਂ ਕਦੋਂ ਦਿਖਾਇਆ?",
        ),
        minsT(a), W(start, wd).t, minsT(F(bSec, 60)), W(end, wd).t,
      ),
      answer: W(correct, wd),
      wrongs: [
        ...(Number.isInteger(swapped) ? [W(start + swapped * HR, wd)] : []),
        W(start + mid * HR, wd), W(correct + DAY, wd), W(correct - DAY, wd), W(correct + 2 * HR, wd), W(correct - 2 * HR, wd),
      ],
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start, wd).t, W(end, wd).t, E),
        fill(
          L("In that time it goes from {0} slow to {1} fast, a total gain of {2} = {3} seconds.", "इस समय में यह {0} पीछे से {1} आगे हो जाती है, कुल {2} = {3} सेकंड।", "ਇਸ ਸਮੇਂ ਵਿੱਚ ਇਹ {0} ਪਿੱਛੇ ਤੋਂ {1} ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ, ਕੁੱਲ {2} = {3} ਸਕਿੰਟ।"),
          minsT(a), minsT(F(bSec, 60)), minsT(F(totalGainSec, 60)), totalGainSec,
        ),
        fill(
          L("It is correct once it has gained its first {0} = {1} seconds: {2} × {1}/{3} = {4} hours.", "यह तब सही होगी जब पहले {0} = {1} सेकंड पूरे कर ले: {2} × {1}/{3} = {4} घंटे।", "ਇਹ ਉਦੋਂ ਸਹੀ ਹੋਵੇਗੀ ਜਦੋਂ ਪਹਿਲੇ {0} = {1} ਸਕਿੰਟ ਪੂਰੇ ਕਰ ਲਵੇ: {2} × {1}/{3} = {4} ਘੰਟੇ।"),
          minsT(a), 60 * a, E, totalGainSec, c,
        ),
        fill(L("{0} hours after {1} is {2}.", "{1} के {0} घंटे बाद {2} होगा।", "{1} ਤੋਂ {0} ਘੰਟੇ ਬਾਅਦ {2} ਹੋਵੇਗਾ।"), c, W(start, wd).t, W(correct, wd).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-014 Over several days                                        */
/* ------------------------------------------------------------------ */

const f014ShownLater: Form = {
  id: "CLK2_MULTIDAY_SHOWN",
  ql: "CLK-QL-014",
  diff: "Easy",
  title: "Reading of a clock with a daily gain or loss some days later",
  build(r) {
    const gain = r.next() < 0.5;
    const perDay = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
    const days = r.int(2, 5);
    const wd = r.int(0, 6);
    const start = r.pick([8, 9, 10, 12]) * HR;
    const trueT = start + days * DAY;
    const err = perDay * days * (gain ? 1 : -1);
    const shown = trueT + err * 60;
    return {
      params: { gain, perDay, days, weekday: wd, start },
      stem: fill(
        L(
          "A watch {0}. It was set right at {1}. What time will it show at {2}?",
          "एक घड़ी {0}। इसे {1} सही समय से मिलाया गया था। {2} यह क्या समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ {0}। ਇਸ ਨੂੰ {1} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ ਸੀ। {2} ਇਹ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        rateText(gain, minsT(perDay), DAY24), W(start, wd).t, W(trueT, wd).t,
      ),
      answer: W(shown),
      wrongs: [W(trueT - err * 60), W(trueT + (err + (gain ? perDay : -perDay)) * 60), W(trueT + (err - (gain ? perDay : -perDay)) * 60), W(trueT), W(trueT + err * 120)],
      steps: [
        fill(L("From {0} to {1} is {2} days.", "{0} से {1} तक {2} दिन हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਦਿਨ ਹਨ।"), W(start, wd).t, W(trueT, wd).t, days),
        fill(L("Change = {0} × {1} = {2} minutes.", "बदलाव = {0} × {1} = {2} मिनट।", "ਬਦਲਾਅ = {0} × {1} = {2} ਮਿੰਟ।"), days, perDay, perDay * days),
        fill(L("The watch shows {0}.", "घड़ी {0} दिखाएगी।", "ਘੜੀ {0} ਦਿਖਾਵੇਗੀ।"), W(shown).t),
      ],
    };
  },
};

const f014TrueFromShown: Form = {
  id: "CLK2_MULTIDAY_TRUE_FROM_SHOWN",
  ql: "CLK-QL-014",
  diff: "Medium",
  title: "Correct time when a clock with a daily gain or loss shows a reading days later",
  build(r) {
    const gain = r.next() < 0.5;
    const perDay = r.pick([3, 4, 5, 6, 8, 10, 12, 15]);
    const days = r.int(2, 6);
    const wd = r.int(0, 6);
    const start = r.pick([8, 9, 10, 12]) * HR;
    const trueT = start + days * DAY;
    const sign = gain ? 1 : -1;
    const shown = trueT + sign * perDay * days * 60;
    return {
      params: { gain, perDay, days, weekday: wd, start },
      stem: fill(
        L(
          "A clock {0}. It was set right at {1}. What is the correct time when it shows {2}?",
          "एक घड़ी {0}। इसे {1} सही समय से मिलाया गया था। जब यह {2} दिखाती है, तब सही समय क्या है?",
          "ਇੱਕ ਘੜੀ {0}। ਇਸ ਨੂੰ {1} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ ਸੀ। ਜਦੋਂ ਇਹ {2} ਦਿਖਾਉਂਦੀ ਹੈ, ਤਾਂ ਸਹੀ ਸਮਾਂ ਕੀ ਹੈ?",
        ),
        rateText(gain, minsT(perDay), DAY24), W(start, wd).t, W(shown, wd).t,
      ),
      answer: W(trueT, wd),
      wrongs: [W(shown - 2 * sign * perDay * days * 60, wd), W(shown, wd), W(trueT + sign * perDay * 60, wd), W(trueT - sign * perDay * 60, wd), W(trueT - DAY, wd)],
      steps: [
        fill(
          L("In 24 correct hours the clock moves through 24 hours {0} {1} minutes = {2} minutes.", "24 सही घंटों में घड़ी 24 घंटे {0} {1} मिनट = {2} मिनट चलती है।", "24 ਸਹੀ ਘੰਟਿਆਂ ਵਿੱਚ ਘੜੀ 24 ਘੰਟੇ {0} {1} ਮਿੰਟ = {2} ਮਿੰਟ ਚੱਲਦੀ ਹੈ।"),
          gain ? "+" : "−", perDay, 1440 + sign * perDay,
        ),
        fill(
          L("From {0} to {1} the clock has moved {2} minutes.", "{0} से {1} तक घड़ी {2} मिनट चली है।", "{0} ਤੋਂ {1} ਤੱਕ ਘੜੀ {2} ਮਿੰਟ ਚੱਲੀ ਹੈ।"),
          W(start, wd).t, W(shown, wd).t, days * (1440 + sign * perDay),
        ),
        fill(L("Correct time passed = {0} ÷ {1} = {2} days.", "बीता सही समय = {0} ÷ {1} = {2} दिन।", "ਬੀਤਿਆ ਸਹੀ ਸਮਾਂ = {0} ÷ {1} = {2} ਦਿਨ।"), days * (1440 + sign * perDay), 1440 + sign * perDay, days),
        fill(L("So the correct time is {0}.", "इसलिए सही समय {0} है।", "ਇਸ ਲਈ ਸਹੀ ਸਮਾਂ {0} ਹੈ।"), W(trueT, wd).t),
      ],
    };
  },
};

const f014PartDays: Form = {
  id: "CLK2_MULTIDAY_SHOWN_HOURLY_RATE",
  ql: "CLK-QL-014",
  diff: "Hard",
  title: "Reading days later for a clock that gains or loses a little every few hours",
  build(r) {
    const gain = r.next() < 0.5;
    const [amt, every] = r.pick([[2, 3], [1, 2], [3, 4], [5, 6], [1, 3], [3, 8]] as const);
    const wd = r.int(0, 6);
    const startH = r.int(6, 10);
    const start = startH * HR;
    const hours = r.int(2, 4) * 24 + r.pick([0, 3, 6, 9, 12]);
    const errSec = (amt * 60 * hours) / every;
    if (!Number.isInteger(errSec) || errSec % 30 !== 0) return null;
    const sign = gain ? 1 : -1;
    const trueT = start + hours * HR;
    const shown = trueT + sign * errSec;
    return {
      params: { gain, amount: amt, everyHours: every, weekday: wd, start, hours },
      stem: fill(
        L(
          "A clock {0}. It was set right at {1}. What time will it show at {2}?",
          "एक घड़ी {0}। इसे {1} सही समय से मिलाया गया था। {2} यह क्या समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ {0}। ਇਸ ਨੂੰ {1} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ ਸੀ। {2} ਇਹ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        rateText(gain, minsT(amt), fill(L("{0} hours", "{0} घंटे", "{0} ਘੰਟਿਆਂ"), every)), W(start, wd).t, W(trueT, wd).t,
      ),
      answer: W(shown),
      wrongs: [W(trueT - sign * errSec), W(trueT + sign * (errSec + amt * 60)), W(trueT + sign * Math.max(errSec - amt * 60, 30)), W(trueT), W(trueT + sign * ((amt * 60 * Math.floor(hours / 24) * 24) / every))],
      steps: [
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start, wd).t, W(trueT, wd).t, hours),
        fill(L("Change = {0} × {1}/{2} minutes = {3}.", "बदलाव = {0} × {1}/{2} मिनट = {3}।", "ਬਦਲਾਅ = {0} × {1}/{2} ਮਿੰਟ = {3}।"), hours, amt, every, minsT(F(errSec, 60))),
        fill(L("The clock shows {0}.", "घड़ी {0} दिखाएगी।", "ਘੜੀ {0} ਦਿਖਾਵੇਗੀ।"), W(shown).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-015 When a faulty clock is right again                       */
/* ------------------------------------------------------------------ */

const TWELVE_HOURS = L(
  "An ordinary clock dial repeats every 12 hours, so the clock shows the correct time again once its error reaches 12 hours = 720 minutes.",
  "घड़ी का डायल हर 12 घंटे में दोहराता है, इसलिए त्रुटि 12 घंटे = 720 मिनट होते ही घड़ी फिर सही समय दिखाती है।",
  "ਘੜੀ ਦਾ ਡਾਇਲ ਹਰ 12 ਘੰਟਿਆਂ ਵਿੱਚ ਦੁਹਰਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਗਲਤੀ 12 ਘੰਟੇ = 720 ਮਿੰਟ ਹੁੰਦਿਆਂ ਹੀ ਘੜੀ ਫਿਰ ਸਹੀ ਸਮਾਂ ਦਿਖਾਉਂਦੀ ਹੈ।",
);

const AGAIN_STEM = L(
  "A clock {0}. It is set right now. After how many days will it next show the correct time?",
  "एक घड़ी {0}। इसे अभी सही समय से मिलाया गया है। कितने दिन बाद यह फिर से सही समय दिखाएगी?",
  "ਇੱਕ ਘੜੀ {0}। ਇਸ ਨੂੰ ਹੁਣੇ ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ ਹੈ। ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਇਹ ਫਿਰ ਤੋਂ ਸਹੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
);

const f015Hourly: Form = {
  id: "CLK2_DAYS_TO_CORRECT_HOURLY",
  ql: "CLK-QL-015",
  diff: "Easy",
  title: "Days until a clock that gains or loses each hour is right again",
  build(r) {
    const gain = r.next() < 0.5;
    const g = r.pick([1, 2, 3, 5, 6, 10]);
    const days = 30 / g;
    return {
      params: { gain, perHour: g },
      stem: fill(AGAIN_STEM, rateText(gain, minsT(g), HOUR)),
      answer: daysVal(days),
      wrongs: [daysVal(2 * days), daysVal(days / 2 >= 1 && Number.isInteger(days / 2) ? days / 2 : days + 2), daysVal(days + 1), daysVal(days - 1 || days + 3), daysVal(720 / g)],
      steps: [
        TWELVE_HOURS,
        fill(L("Hours needed = 720 ÷ {0} = {1}.", "आवश्यक घंटे = 720 ÷ {0} = {1}।", "ਲੋੜੀਂਦੇ ਘੰਟੇ = 720 ÷ {0} = {1}।"), g, 720 / g),
        fill(L("{0} hours ÷ 24 = {1} days.", "{0} घंटे ÷ 24 = {1} दिन।", "{0} ਘੰਟੇ ÷ 24 = {1} ਦਿਨ।"), 720 / g, days),
      ],
    };
  },
};

const f015Daily: Form = {
  id: "CLK2_DAYS_TO_CORRECT_DAILY",
  ql: "CLK-QL-015",
  diff: "Medium",
  title: "Days until a clock with a daily gain or loss is right again",
  build(r) {
    const gain = r.next() < 0.5;
    const g = r.pick([5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 48]);
    const days = 720 / g;
    return {
      params: { gain, perDay: g },
      stem: fill(AGAIN_STEM, rateText(gain, minsT(g), DAY24)),
      answer: daysVal(days),
      wrongs: [daysVal(1440 / g), daysVal(Number.isInteger(360 / g) ? 360 / g : days + 2), daysVal(days + 1), daysVal(days - 1), daysVal(days * 24 > 400 ? days + 5 : days * 24)],
      steps: [TWELVE_HOURS, fill(L("Days needed = 720 ÷ {0} = {1}.", "आवश्यक दिन = 720 ÷ {0} = {1}।", "ਲੋੜੀਂਦੇ ਦਿਨ = 720 ÷ {0} = {1}।"), g, days)],
    };
  },
};

const weekdayVal = (i: number): Val => {
  const k = ((i % 7) + 7) % 7;
  return val("wd:" + k, tri(WEEKDAYS.en[k]!, WEEKDAYS.hi[k]!, WEEKDAYS.pa[k]!));
};

const f015Weekday: Form = {
  id: "CLK2_NEXT_CORRECT_WEEKDAY",
  ql: "CLK-QL-015",
  diff: "Hard",
  title: "Day of the week when a faulty clock is next right",
  build(r) {
    const gain = r.next() < 0.5;
    const g = r.pick([12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 48, 60]);
    const days = 720 / g;
    const wd = r.int(0, 6);
    const start = r.pick([8, 9, 10, 12]) * HR;
    const ans = wd + days;
    return {
      params: { gain, perDay: g, weekday: wd, start },
      stem: fill(
        L(
          "A clock is set right at {0}. It {1}. On which day of the week will it next show the correct time?",
          "एक घड़ी को {0} सही समय से मिलाया गया। यह {1}। सप्ताह के किस दिन यह फिर से सही समय दिखाएगी?",
          "ਇੱਕ ਘੜੀ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। ਇਹ {1}। ਹਫ਼ਤੇ ਦੇ ਕਿਸ ਦਿਨ ਇਹ ਫਿਰ ਤੋਂ ਸਹੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        W(start, wd).t, rateText(gain, minsT(g), DAY24),
      ),
      answer: weekdayVal(ans),
      wrongs: [weekdayVal(wd + 1440 / g), weekdayVal(ans + 1), weekdayVal(ans - 1), weekdayVal(wd + days - 7 * 0 + 2), weekdayVal(wd), weekdayVal(ans + 3)],
      steps: [
        TWELVE_HOURS,
        fill(L("Days needed = 720 ÷ {0} = {1}.", "आवश्यक दिन = 720 ÷ {0} = {1}।", "ਲੋੜੀਂਦੇ ਦਿਨ = 720 ÷ {0} = {1}।"), g, days),
        fill(L("{0} days = {1} weeks and {2} days.", "{0} दिन = {1} सप्ताह और {2} दिन।", "{0} ਦਿਨ = {1} ਹਫ਼ਤੇ ਅਤੇ {2} ਦਿਨ।"), days, Math.floor(days / 7), days % 7),
        fill(L("{0} days after {1} is {2}.", "{1} के {0} दिन बाद {2} होगा।", "{1} ਤੋਂ {0} ਦਿਨ ਬਾਅਦ {2} ਹੋਵੇਗਾ।"), days % 7, weekdayVal(wd).t, weekdayVal(ans).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-016 Two faulty clocks                                        */
/* ------------------------------------------------------------------ */

const f016Apart: Form = {
  id: "CLK2_TWO_CLOCKS_APART",
  ql: "CLK-QL-016",
  diff: "Easy",
  title: "How far apart two clocks are after some hours",
  build(r) {
    const a = r.int(1, 5);
    const b = r.int(1, 5);
    const h = r.int(3, 10);
    const start = r.int(6, 10) * HR;
    const end = start + h * HR;
    const gap = (a + b) * h;
    return {
      params: { gain: a, loss: b, hours: h, start },
      stem: fill(
        L(
          "Two clocks are set right at {0}. One gains {1} minutes every hour and the other loses {2} minutes every hour. How far apart will they be at {3} the same day?",
          "दो घड़ियों को {0} सही समय से मिलाया गया। एक घड़ी हर घंटे {1} मिनट आगे हो जाती है और दूसरी हर घंटे {2} मिनट पीछे रह जाती है। उसी दिन {3} दोनों घड़ियों में कितना अंतर होगा?",
          "ਦੋ ਘੜੀਆਂ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। ਇੱਕ ਘੜੀ ਹਰ ਘੰਟੇ {1} ਮਿੰਟ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ ਦੂਜੀ ਹਰ ਘੰਟੇ {2} ਮਿੰਟ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ। ਉਸੇ ਦਿਨ {3} ਦੋਹਾਂ ਘੜੀਆਂ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੋਵੇਗਾ?",
        ),
        W(start).t, a, b, W(end).t,
      ),
      answer: hoursMinutes(F(gap)),
      wrongs: [hoursMinutes(F(Math.abs(a - b) * h || (a + b) * (h + 2))), hoursMinutes(F(a * h)), hoursMinutes(F((a + b) * (h + 1))), hoursMinutes(F((a + b) * (h - 1))), hoursMinutes(F(b * h === a * h ? (a + b) * h * 2 : b * h))],
      steps: [
        fill(L("Every hour the gap grows by {0} + {1} = {2} minutes.", "हर घंटे अंतर {0} + {1} = {2} मिनट बढ़ता है।", "ਹਰ ਘੰਟੇ ਫ਼ਰਕ {0} + {1} = {2} ਮਿੰਟ ਵਧਦਾ ਹੈ।"), a, b, a + b),
        fill(L("From {0} to {1} is {2} hours.", "{0} से {1} तक {2} घंटे हैं।", "{0} ਤੋਂ {1} ਤੱਕ {2} ਘੰਟੇ ਹਨ।"), W(start).t, W(end).t, h),
        gap >= 60
          ? fill(L("Gap = {0} × {1} = {2} minutes = {3}.", "अंतर = {0} × {1} = {2} मिनट = {3}।", "ਫ਼ਰਕ = {0} × {1} = {2} ਮਿੰਟ = {3}।"), a + b, h, gap, hoursMinutes(F(gap)).t)
          : fill(L("Gap = {0} × {1} = {2} minutes.", "अंतर = {0} × {1} = {2} मिनट।", "ਫ਼ਰਕ = {0} × {1} = {2} ਮਿੰਟ।"), a + b, h, gap),
      ],
    };
  },
};

const f016HourApart: Form = {
  id: "CLK2_TWO_CLOCKS_HOUR_APART_WHEN",
  ql: "CLK-QL-016",
  diff: "Medium",
  title: "When two clocks with daily errors will be an hour apart",
  build(r) {
    const s = r.pick([6, 8, 10, 12, 15, 16, 18, 20, 24, 30]);
    const a = r.int(1, s - 1);
    const b = s - a;
    const hours = 1440 / s;
    const wd = r.int(0, 6);
    const start = r.pick([8, 9, 10, 12]) * HR;
    const end = start + hours * HR;
    const diffH = a !== b ? 1440 / Math.abs(a - b) : 0;
    return {
      params: { gain: a, loss: b, weekday: wd, start },
      stem: fill(
        L(
          "Two clocks are set right at {0}. One gains {1} minutes in 24 hours and the other loses {2} minutes in 24 hours. When will one be exactly 1 hour ahead of the other?",
          "दो घड़ियों को {0} सही समय से मिलाया गया। एक घड़ी 24 घंटे में {1} मिनट आगे हो जाती है और दूसरी 24 घंटे में {2} मिनट पीछे रह जाती है। कब एक घड़ी दूसरी से ठीक 1 घंटा आगे होगी?",
          "ਦੋ ਘੜੀਆਂ ਨੂੰ {0} ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। ਇੱਕ ਘੜੀ 24 ਘੰਟਿਆਂ ਵਿੱਚ {1} ਮਿੰਟ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ ਦੂਜੀ 24 ਘੰਟਿਆਂ ਵਿੱਚ {2} ਮਿੰਟ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ। ਕਦੋਂ ਇੱਕ ਘੜੀ ਦੂਜੀ ਤੋਂ ਠੀਕ 1 ਘੰਟਾ ਅੱਗੇ ਹੋਵੇਗੀ?",
        ),
        W(start, wd).t, a, b,
      ),
      answer: W(end, wd),
      wrongs: [
        ...(diffH && Number.isInteger(diffH) && diffH <= 400 ? [W(start + diffH * HR, wd)] : []),
        W(start + (hours / 2) * HR, wd), W(end + DAY, wd), W(end - DAY, wd), W(end + 12 * HR, wd),
      ],
      steps: [
        fill(L("In 24 hours the gap between them grows by {0} + {1} = {2} minutes.", "24 घंटे में उनके बीच का अंतर {0} + {1} = {2} मिनट बढ़ता है।", "24 ਘੰਟਿਆਂ ਵਿੱਚ ਉਹਨਾਂ ਵਿਚਕਾਰ ਫ਼ਰਕ {0} + {1} = {2} ਮਿੰਟ ਵਧਦਾ ਹੈ।"), a, b, s),
        fill(L("For a gap of 60 minutes: 24 × 60/{0} = {1} hours.", "60 मिनट के अंतर के लिए: 24 × 60/{0} = {1} घंटे।", "60 ਮਿੰਟ ਦੇ ਫ਼ਰਕ ਲਈ: 24 × 60/{0} = {1} ਘੰਟੇ।"), s, hours),
        fill(L("{0} hours after {1} is {2}.", "{1} के {0} घंटे बाद {2} होगा।", "{1} ਤੋਂ {0} ਘੰਟੇ ਬਾਅਦ {2} ਹੋਵੇਗਾ।"), hours, W(start, wd).t, W(end, wd).t),
      ],
    };
  },
};

const f016SameAgain: Form = {
  id: "CLK2_TWO_CLOCKS_SAME_AGAIN",
  ql: "CLK-QL-016",
  diff: "Hard",
  title: "Days until two faulty clocks show the same time again",
  build(r) {
    const bothGain = r.next() < 0.35;
    const a = r.int(2, 30);
    const b = r.int(1, 30);
    if (a === b) return null;
    const rel = bothGain ? Math.abs(a - b) : a + b;
    const days = 720 / rel;
    if (!Number.isInteger(days) || days < 8 || days > 150) return null;
    const other = bothGain ? 720 / (a + b) : 720 / Math.abs(a - b);
    return {
      params: { bothGain, a, b },
      stem: bothGain
        ? fill(
            L(
              "Two clocks are set right together. One gains {0} minutes a day and the other gains {1} minutes a day. After how many days will they next show the same time?",
              "दो घड़ियों को एक साथ सही समय से मिलाया गया। एक घड़ी हर दिन {0} मिनट और दूसरी हर दिन {1} मिनट आगे हो जाती है। कितने दिन बाद वे फिर से एक ही समय दिखाएँगी?",
              "ਦੋ ਘੜੀਆਂ ਨੂੰ ਇਕੱਠਿਆਂ ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। ਇੱਕ ਘੜੀ ਹਰ ਦਿਨ {0} ਮਿੰਟ ਅਤੇ ਦੂਜੀ ਹਰ ਦਿਨ {1} ਮਿੰਟ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ। ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਉਹ ਫਿਰ ਤੋਂ ਇੱਕੋ ਸਮਾਂ ਦਿਖਾਉਣਗੀਆਂ?",
            ),
            a, b,
          )
        : fill(
            L(
              "Two clocks are set right together. One gains {0} minutes a day and the other loses {1} minutes a day. After how many days will they next show the same time?",
              "दो घड़ियों को एक साथ सही समय से मिलाया गया। एक घड़ी हर दिन {0} मिनट आगे हो जाती है और दूसरी हर दिन {1} मिनट पीछे रह जाती है। कितने दिन बाद वे फिर से एक ही समय दिखाएँगी?",
              "ਦੋ ਘੜੀਆਂ ਨੂੰ ਇਕੱਠਿਆਂ ਸਹੀ ਸਮੇਂ ਨਾਲ ਮਿਲਾਇਆ ਗਿਆ। ਇੱਕ ਘੜੀ ਹਰ ਦਿਨ {0} ਮਿੰਟ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ ਦੂਜੀ ਹਰ ਦਿਨ {1} ਮਿੰਟ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ। ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਉਹ ਫਿਰ ਤੋਂ ਇੱਕੋ ਸਮਾਂ ਦਿਖਾਉਣਗੀਆਂ?",
            ),
            a, b,
          ),
      answer: daysVal(days),
      wrongs: [
        ...(Number.isInteger(other) ? [daysVal(other)] : []),
        daysVal(2 * days), ...(Number.isInteger(days / 2) ? [daysVal(days / 2)] : []), daysVal(days + 1), daysVal(days - 1), daysVal(days + 2),
      ],
      steps: [
        bothGain
          ? fill(L("Both move ahead, so each day the gap between them grows by {0} − {1} = {2} minutes.", "दोनों आगे बढ़ती हैं, इसलिए हर दिन उनके बीच का अंतर {0} − {1} = {2} मिनट बढ़ता है।", "ਦੋਵੇਂ ਅੱਗੇ ਵਧਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਹਰ ਦਿਨ ਉਹਨਾਂ ਵਿਚਕਾਰ ਫ਼ਰਕ {0} − {1} = {2} ਮਿੰਟ ਵਧਦਾ ਹੈ।"), Math.max(a, b), Math.min(a, b), rel)
          : fill(L("Each day the gap between them grows by {0} + {1} = {2} minutes.", "हर दिन उनके बीच का अंतर {0} + {1} = {2} मिनट बढ़ता है।", "ਹਰ ਦਿਨ ਉਹਨਾਂ ਵਿਚਕਾਰ ਫ਼ਰਕ {0} + {1} = {2} ਮਿੰਟ ਵਧਦਾ ਹੈ।"), a, b, rel),
        L("They show the same time again when the gap is 12 hours = 720 minutes.", "अंतर 12 घंटे = 720 मिनट होने पर वे फिर एक ही समय दिखाती हैं।", "ਫ਼ਰਕ 12 ਘੰਟੇ = 720 ਮਿੰਟ ਹੋਣ ਉੱਤੇ ਉਹ ਫਿਰ ਇੱਕੋ ਸਮਾਂ ਦਿਖਾਉਂਦੀਆਂ ਹਨ।"),
        fill(L("Days = 720 ÷ {0} = {1}.", "दिन = 720 ÷ {0} = {1}।", "ਦਿਨ = 720 ÷ {0} = {1}।"), rel, days),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-017 Gain or loss from how often the hands meet               */
/* ------------------------------------------------------------------ */

const TRUE_GAP = F(720, 11);

const f017FastSlow: Form = {
  id: "CLK2_MEET_GAP_FAST_OR_SLOW",
  ql: "CLK-QL-017",
  diff: "Easy",
  title: "Is the clock fast or slow, from how often its hands meet?",
  build(r) {
    const T = r.pick([60, 62, 63, 64, 65, 66, 67, 68, 70, 72]);
    const gains = F(T).cmp(TRUE_GAP) < 0;
    const fixed: Val[] = [
      val("fs:gain", L("It gains time", "यह आगे हो जाती है", "ਇਹ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ")),
      val("fs:lose", L("It loses time", "यह पीछे रह जाती है", "ਇਹ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ")),
      val("fs:ok", L("It keeps correct time", "यह सही समय दिखाती है", "ਇਹ ਸਹੀ ਸਮਾਂ ਦਿਖਾਉਂਦੀ ਹੈ")),
      val("fs:alt", L("It gains and loses by turns", "यह बारी-बारी से आगे-पीछे होती है", "ਇਹ ਵਾਰੀ-ਵਾਰੀ ਅੱਗੇ-ਪਿੱਛੇ ਹੁੰਦੀ ਹੈ")),
    ];
    return {
      params: { meetEvery: T },
      stem: fill(
        L(
          "The hands of a clock meet every {0} minutes of correct time. Does the clock gain or lose time?",
          "एक घड़ी की सुइयाँ सही समय के हर {0} मिनट में मिलती हैं। यह घड़ी आगे होती है या पीछे रहती है?",
          "ਇੱਕ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਸਹੀ ਸਮੇਂ ਦੇ ਹਰ {0} ਮਿੰਟਾਂ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ। ਇਹ ਘੜੀ ਅੱਗੇ ਹੁੰਦੀ ਹੈ ਜਾਂ ਪਿੱਛੇ ਰਹਿੰਦੀ ਹੈ?",
        ),
        T,
      ),
      answer: gains ? fixed[0]! : fixed[1]!,
      wrongs: [],
      fixedOptions: fixed,
      steps: [
        L("In a correct clock the hands meet every 720/11 = 65 5/11 minutes.", "सही घड़ी में सुइयाँ हर 720/11 = 65 5/11 मिनट में मिलती हैं।", "ਸਹੀ ਘੜੀ ਵਿੱਚ ਸੂਈਆਂ ਹਰ 720/11 = 65 5/11 ਮਿੰਟਾਂ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ।"),
        gains
          ? fill(L("Here they meet sooner, every {0} minutes, so the clock runs fast: it gains time.", "यहाँ वे जल्दी, हर {0} मिनट में मिलती हैं, इसलिए घड़ी तेज़ चलती है: यह आगे हो जाती है।", "ਇੱਥੇ ਉਹ ਜਲਦੀ, ਹਰ {0} ਮਿੰਟਾਂ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਘੜੀ ਤੇਜ਼ ਚੱਲਦੀ ਹੈ: ਇਹ ਅੱਗੇ ਹੋ ਜਾਂਦੀ ਹੈ।"), T)
          : fill(L("Here they meet later, every {0} minutes, so the clock runs slow: it loses time.", "यहाँ वे देर से, हर {0} मिनट में मिलती हैं, इसलिए घड़ी धीमी चलती है: यह पीछे रह जाती है।", "ਇੱਥੇ ਉਹ ਦੇਰ ਨਾਲ, ਹਰ {0} ਮਿੰਟਾਂ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਘੜੀ ਹੌਲੀ ਚੱਲਦੀ ਹੈ: ਇਹ ਪਿੱਛੇ ਰਹਿ ਜਾਂਦੀ ਹੈ।"), T),
      ],
    };
  },
};

function eventGapRate(r: Rng, right: boolean): Built | null {
  const trueGap = right ? F(360, 11) : TRUE_GAP;
  const T = right ? r.pick([30, 31, 32, 33, 34, 36]) : r.pick([60, 63, 64, 66, 70, 72]);
  const period = right ? 60 : 1440;
  // In T correct minutes the clock shows trueGap minutes.
  const change = F(period).mul(trueGap.sub(T)).div(T); // + gain, − loss, per period
  if (change.eq(0)) return null;
  const naive = F(period).mul(F(right ? 33 : 65).sub(T)).div(T);
  const whatEvent = right ? EVENT_RIGHT : EVENT_MEET;
  const per = right ? L("an hour", "एक घंटे", "ਇੱਕ ਘੰਟੇ") : L("a day", "एक दिन", "ਇੱਕ ਦਿਨ");
  return {
    params: { every: T, right },
    stem: fill(
      L(
        "In a faulty clock the hands {0} every {1} minutes of correct time. How much does the clock gain or lose in {2}?",
        "एक खराब घड़ी में सुइयाँ सही समय के हर {1} मिनट में {0}। {2} में यह घड़ी कितनी आगे या पीछे होती है?",
        "ਇੱਕ ਖ਼ਰਾਬ ਘੜੀ ਵਿੱਚ ਸੂਈਆਂ ਸਹੀ ਸਮੇਂ ਦੇ ਹਰ {1} ਮਿੰਟਾਂ ਵਿੱਚ {0}। {2} ਵਿੱਚ ਇਹ ਘੜੀ ਕਿੰਨੀ ਅੱਗੇ ਜਾਂ ਪਿੱਛੇ ਹੁੰਦੀ ਹੈ?",
      ),
      whatEvent, T, per,
    ),
    answer: gainLossVal(change),
    wrongs: [gainLossVal(change.mul(-1)), gainLossVal(naive.eq(change) ? change.mul(2) : naive), gainLossVal(trueGap.sub(T)), gainLossVal(change.mul(2)), gainLossVal(change.div(2))],
    steps: [
      right
        ? L("In a correct clock the hands are at right angles every 360/11 = 32 8/11 minutes.", "सही घड़ी में सुइयाँ हर 360/11 = 32 8/11 मिनट में समकोण पर होती हैं।", "ਸਹੀ ਘੜੀ ਵਿੱਚ ਸੂਈਆਂ ਹਰ 360/11 = 32 8/11 ਮਿੰਟਾਂ ਵਿੱਚ ਸਮਕੋਣ ਉੱਤੇ ਹੁੰਦੀਆਂ ਹਨ।")
        : L("In a correct clock the hands meet every 720/11 = 65 5/11 minutes.", "सही घड़ी में सुइयाँ हर 720/11 = 65 5/11 मिनट में मिलती हैं।", "ਸਹੀ ਘੜੀ ਵਿੱਚ ਸੂਈਆਂ ਹਰ 720/11 = 65 5/11 ਮਿੰਟਾਂ ਵਿੱਚ ਮਿਲਦੀਆਂ ਹਨ।"),
      fill(
        L("So in {0} correct minutes this clock moves through {1} minutes, a change of {2} minutes.", "इसलिए {0} सही मिनटों में यह घड़ी {1} मिनट चलती है, यानी {2} मिनट का बदलाव।", "ਇਸ ਲਈ {0} ਸਹੀ ਮਿੰਟਾਂ ਵਿੱਚ ਇਹ ਘੜੀ {1} ਮਿੰਟ ਚੱਲਦੀ ਹੈ, ਭਾਵ {2} ਮਿੰਟ ਦਾ ਬਦਲਾਅ।"),
        T, trueGap.mixed(), trueGap.sub(T).abs().mixed(),
      ),
      fill(
        L("In {0} ({1} minutes): {2} × {1}/{3} = {4} minutes.", "{0} ({1} मिनट) में: {2} × {1}/{3} = {4} मिनट।", "{0} ({1} ਮਿੰਟ) ਵਿੱਚ: {2} × {1}/{3} = {4} ਮਿੰਟ।"),
        per, period, trueGap.sub(T).abs().mixed(), T, change.abs().mixed(),
      ),
      fill(L("The clock {0} {1} minutes.", "घड़ी {1} मिनट {0}।", "ਘੜੀ {1} ਮਿੰਟ {0}।"), verbGainLose(change.cmp(0) > 0), change.abs().mixed()),
    ],
  };
}

const EVENT_MEET = L("meet", "मिलती हैं", "ਮਿਲਦੀਆਂ ਹਨ");
const EVENT_RIGHT = L("are at right angles", "समकोण पर होती हैं", "ਸਮਕੋਣ ਉੱਤੇ ਹੁੰਦੀਆਂ ਹਨ");

const f017Day: Form = { id: "CLK2_MEET_GAP_RATE_PER_DAY", ql: "CLK-QL-017", diff: "Medium", title: "Daily gain or loss from how often the hands meet", build: (r) => eventGapRate(r, false) };
const f017Hour: Form = { id: "CLK2_RIGHT_ANGLE_GAP_RATE_PER_HOUR", ql: "CLK-QL-017", diff: "Hard", title: "Hourly gain or loss from how often the hands are at right angles", build: (r) => eventGapRate(r, true) };

export const FAULTY_FORMS: Form[] = [
  f010Shown, f010Actual, f010Seconds,
  f011Scaled, f011PerDay, f011FastBy,
  f012Offset, f012SlowGains, f012FastLoses,
  f013PerDay, f013TwoReadings, f013SlowThenFast,
  f014ShownLater, f014TrueFromShown, f014PartDays,
  f015Hourly, f015Daily, f015Weekday,
  f016Apart, f016HourApart, f016SameAgain,
  f017FastSlow, f017Day, f017Hour,
];
