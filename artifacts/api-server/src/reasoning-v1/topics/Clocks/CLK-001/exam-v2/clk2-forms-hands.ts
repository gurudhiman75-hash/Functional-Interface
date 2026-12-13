/**
 * CLK-001 exam-v2 forms for the hands of a correct clock: CLK-QL-001 to CLK-QL-009.
 * Hand speeds used everywhere: minute hand 6° per minute, hour hand 1/2° per minute,
 * so the minute hand gains 11/2° per minute on the hour hand. Angle at H:M = |30H − (11/2)M|.
 */

import {
  count, deg, dialHour, dialTime, F, Frac, hoursMinutes, minutes, ordTimes, plain, rawTheta, Rng,
  smallerAngle, tri, val, wall, type Tri, type Val,
} from "./clk2-core";
import { fill, L, type Built, type Form } from "./clk2-form";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Minutes m in [0, 60) after hour h when the smaller angle is theta (exact). */
export function rootsInHour(h: number, theta: number): Frac[] {
  const base = 30 * (dialHour(h) % 12);
  const shifts = [theta, -theta, theta - 360, 360 - theta, theta + 360, -theta - 360];
  const out: Frac[] = [];
  for (const s of shifts) {
    const m = F(2 * (base - s), 11);
    if (m.cmp(0) >= 0 && m.cmp(60) < 0 && !out.some((x) => x.eq(m))) out.push(m);
  }
  return out.sort((a, b) => a.cmp(b));
}

/** Minutes after 12:00 (within [from, to)) when the smaller angle is theta. */
export function eventTimes(theta: number, from: Frac, to: Frac): Frac[] {
  const out: Frac[] = [];
  for (let k = -2; k <= 26; k += 1) {
    for (const s of [theta, 360 - theta]) {
      const t = F(2 * (s + 360 * k), 11);
      if (t.cmp(from) >= 0 && t.cmp(to) < 0 && !out.some((x) => x.eq(t))) out.push(t);
    }
  }
  return out.sort((a, b) => a.cmp(b));
}

/** Splits minutes after 12:00 into a dial hour and the minutes past it. */
export function splitMinutes(t: Frac): { h: number; m: Frac } {
  const hours = t.div(60).floor();
  return { h: dialHour(hours), m: t.sub(60 * hours) };
}

export const EVENT: Record<"together" | "opposite" | "right" | "straight", { theta: number[]; name: Tri; be: Tri }> = {
  together: {
    theta: [0],
    name: tri("coincide", "एक साथ होना", "ਇਕੱਠੀਆਂ ਹੋਣਾ"),
    be: tri("together (one over the other)", "एक साथ (एक-दूसरे के ऊपर)", "ਇਕੱਠੀਆਂ (ਇੱਕ-ਦੂਜੀ ਉੱਤੇ)"),
  },
  opposite: {
    theta: [180],
    name: tri("opposite", "विपरीत", "ਉਲਟ"),
    be: tri("exactly opposite each other", "एक-दूसरे के ठीक विपरीत", "ਇੱਕ-ਦੂਜੀ ਦੇ ਬਿਲਕੁਲ ਉਲਟ"),
  },
  right: {
    theta: [90],
    name: tri("right angle", "समकोण", "ਸਮਕੋਣ"),
    be: tri("at right angles", "समकोण पर", "ਸਮਕੋਣ ਉੱਤੇ"),
  },
  straight: {
    theta: [0, 180],
    name: tri("straight line", "सीधी रेखा", "ਸਿੱਧੀ ਰੇਖਾ"),
    be: tri("in a straight line", "एक सीधी रेखा में", "ਇੱਕ ਸਿੱਧੀ ਰੇਖਾ ਵਿੱਚ"),
  },
};
type EventName = keyof typeof EVENT;

const FORMULA = L(
  "Use the clock formula: angle = |30H − (11/2)M|, where H is the hour and M the minutes.",
  "घड़ी का सूत्र: कोण = |30H − (11/2)M|, जहाँ H घंटा और M मिनट है।",
  "ਘੜੀ ਦਾ ਸੂਤਰ: ਕੋਣ = |30H − (11/2)M|, ਜਿੱਥੇ H ਘੰਟਾ ਅਤੇ M ਮਿੰਟ ਹੈ।",
);

const SPEEDS = L(
  "In 1 minute the minute hand turns 6° and the hour hand turns 1/2°, so the minute hand gains 11/2° on the hour hand every minute.",
  "1 मिनट में मिनट की सुई 6° और घंटे की सुई 1/2° घूमती है, इसलिए मिनट की सुई हर मिनट घंटे की सुई से 11/2° आगे निकलती है।",
  "1 ਮਿੰਟ ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ 6° ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ 1/2° ਘੁੰਮਦੀ ਹੈ, ਇਸ ਲਈ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਹਰ ਮਿੰਟ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ 11/2° ਅੱਗੇ ਨਿਕਲਦੀ ਹੈ।",
);

/** Working lines of the formula at H:M, ending with the smaller angle. */
function angleWorking(h: number, m: Frac): { steps: Tri[]; raw: Frac; small: Frac } {
  const H = dialHour(h) % 12 === 0 ? 0 : dialHour(h);
  const raw = rawTheta(h, m);
  const small = smallerAngle(h, m);
  const a = F(30 * H);
  const b = m.mul(F(11, 2));
  const hName = dialHour(h) === 12 ? L("At 12 o'clock take H = 0.", "12 बजे के लिए H = 0 लें।", "12 ਵਜੇ ਲਈ H = 0 ਲਓ।") : null;
  const steps: Tri[] = [FORMULA];
  if (hName) steps.push(hName);
  steps.push(
    fill(
      L("Here H = {0}, M = {1}: 30 × {0} = {2} and (11/2) × {1} = {3}.", "यहाँ H = {0}, M = {1}: 30 × {0} = {2} और (11/2) × {1} = {3}।", "ਇੱਥੇ H = {0}, M = {1}: 30 × {0} = {2} ਅਤੇ (11/2) × {1} = {3}।"),
      H, m.mixed(), a.mixed(), b.mixed(),
    ),
    fill(L("Angle = |{0} − {1}| = {2}°.", "कोण = |{0} − {1}| = {2}°।", "ਕੋਣ = |{0} − {1}| = {2}°।"), a.mixed(), b.mixed(), raw.mixed()),
  );
  if (raw.cmp(180) > 0) {
    steps.push(
      fill(
        L(
          "This is more than 180°, so the smaller angle is 360° − {0}° = {1}°.",
          "यह 180° से अधिक है, इसलिए छोटा कोण = 360° − {0}° = {1}°।",
          "ਇਹ 180° ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਛੋਟਾ ਕੋਣ = 360° − {0}° = {1}°।",
        ),
        raw.mixed(), small.mixed(),
      ),
    );
  }
  return { steps, raw, small };
}

function hmText(h: number, m: number): string {
  return `${dialHour(h)}:${pad2(m)}`;
}

/* ------------------------------------------------------------------ */
/* CLK-QL-001 Hand motion                                              */
/* ------------------------------------------------------------------ */

const HOUR_RATE = L(
  "The hour hand turns 30° in 1 hour, that is 1/2° in 1 minute.",
  "घंटे की सुई 1 घंटे में 30° घूमती है, यानी 1 मिनट में 1/2°।",
  "ਘੰਟੇ ਵਾਲੀ ਸੂਈ 1 ਘੰਟੇ ਵਿੱਚ 30° ਘੁੰਮਦੀ ਹੈ, ਭਾਵ 1 ਮਿੰਟ ਵਿੱਚ 1/2°।",
);

const f001HourInDuration: Form = {
  id: "CLK2_HOUR_TURN_IN_DURATION",
  ql: "CLK-QL-001",
  diff: "Easy",
  title: "Degrees turned by the hour hand in a given time",
  build(r) {
    const total = 10 * r.int(4, 54);
    const dur = hoursMinutes(F(total));
    const ans = F(total, 2);
    return {
      params: { minutes: total },
      stem: fill(
        L("Through how many degrees does the hour hand of a clock turn in {0}?", "{0} में घड़ी की घंटे की सुई कितने डिग्री घूमती है?", "{0} ਵਿੱਚ ਘੜੀ ਦੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਕਿੰਨੇ ਡਿਗਰੀ ਘੁੰਮਦੀ ਹੈ?"),
        dur.t,
      ),
      answer: deg(ans),
      wrongs: [deg(F(total)), deg(F(total * 6 % 360 || 360)), deg(ans.add(30)), deg(F(total, 4)), deg(ans.sub(15))],
      steps: [
        HOUR_RATE,
        fill(L("{0} = {1} minutes.", "{0} = {1} मिनट।", "{0} = {1} ਮਿੰਟ।"), dur.t, total),
        fill(L("Turn = {0} × 1/2° = {1}°.", "घूमना = {0} × 1/2° = {1}°।", "ਘੁੰਮਣਾ = {0} × 1/2° = {1}°।"), total, ans.mixed()),
      ],
    };
  },
};

const f001MinuteInDuration: Form = {
  id: "CLK2_MINUTE_TURN_IN_DURATION",
  ql: "CLK-QL-001",
  diff: "Easy",
  title: "Degrees turned by the minute hand in a given time",
  build(r) {
    const m = r.int(7, 58);
    if (m % 10 === 0) return null;
    const ans = F(6 * m);
    return {
      params: { minutes: m },
      stem: fill(
        L("Through how many degrees does the minute hand of a clock turn in {0} minutes?", "{0} मिनट में घड़ी की मिनट की सुई कितने डिग्री घूमती है?", "{0} ਮਿੰਟਾਂ ਵਿੱਚ ਘੜੀ ਦੀ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਕਿੰਨੇ ਡਿਗਰੀ ਘੁੰਮਦੀ ਹੈ?"),
        m,
      ),
      answer: deg(ans),
      wrongs: [deg(F(m, 2)), deg(F(5 * m)), deg(F(6 * (m + 1))), deg(F(360 - 6 * m)), deg(F(11 * m, 2))],
      steps: [
        L("The minute hand turns 360° in 60 minutes, that is 6° in 1 minute.", "मिनट की सुई 60 मिनट में 360° घूमती है, यानी 1 मिनट में 6°।", "ਮਿੰਟ ਵਾਲੀ ਸੂਈ 60 ਮਿੰਟਾਂ ਵਿੱਚ 360° ਘੁੰਮਦੀ ਹੈ, ਭਾਵ 1 ਮਿੰਟ ਵਿੱਚ 6°।"),
        fill(L("Turn = {0} × 6° = {1}°.", "घूमना = {0} × 6° = {1}°।", "ਘੁੰਮਣਾ = {0} × 6° = {1}°।"), m, ans.mixed()),
      ],
    };
  },
};

/** Hour-hand turn between two clock times of the same day. */
function hourTurnBetween(r: Rng, oddMinutes: boolean): Built | null {
  const startH = r.int(5, 12);
  const startM = oddMinutes ? r.int(1, 59) : 5 * r.int(0, 11);
  const span = oddMinutes ? r.int(150, 600) : 10 * r.int(15, 60);
  const s = startH * 60 + startM;
  const e = s + span;
  if (e >= 24 * 60 - 60) return null;
  if (oddMinutes && (startM % 5 === 0 || e % 5 === 0)) return null;
  const a = wall(s * 60);
  const b = wall(e * 60);
  const ans = F(span, 2);
  const wholeHours = Math.floor(e / 60) - Math.floor(s / 60);
  return {
    params: { startMinutes: s, endMinutes: e },
    stem: fill(
      L("Through how many degrees does the hour hand of a clock turn from {0} to {1}?", "{0} से {1} तक घड़ी की घंटे की सुई कितने डिग्री घूमती है?", "{0} ਤੋਂ {1} ਤੱਕ ਘੜੀ ਦੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਕਿੰਨੇ ਡਿਗਰੀ ਘੁੰਮਦੀ ਹੈ?"),
      a.t, b.t,
    ),
    answer: deg(ans),
    wrongs: [deg(F(30 * wholeHours)), deg(ans.add(30)), deg(ans.sub(30)), deg(F(span)), deg(ans.add(15))],
    steps: [
      HOUR_RATE,
      fill(L("Time from {0} to {1} = {2} = {3} minutes.", "{0} से {1} तक का समय = {2} = {3} मिनट।", "{0} ਤੋਂ {1} ਤੱਕ ਦਾ ਸਮਾਂ = {2} = {3} ਮਿੰਟ।"), a.t, b.t, hoursMinutes(F(span)).t, span),
      fill(L("Turn = {0} × 1/2° = {1}°.", "घूमना = {0} × 1/2° = {1}°।", "ਘੁੰਮਣਾ = {0} × 1/2° = {1}°।"), span, ans.mixed()),
    ],
  };
}

const f001HourBetween: Form = {
  id: "CLK2_HOUR_TURN_BETWEEN_TIMES",
  ql: "CLK-QL-001",
  diff: "Medium",
  title: "Hour-hand turn between two clock times",
  build: (r) => hourTurnBetween(r, false),
};

const f001HourBetweenOdd: Form = {
  id: "CLK2_HOUR_TURN_BETWEEN_TIMES_ODD",
  ql: "CLK-QL-001",
  diff: "Hard",
  title: "Hour-hand turn between two clock times with odd minutes",
  build: (r) => hourTurnBetween(r, true),
};

const CM = tri("cm", "सेमी", "ਸੈ.ਮੀ.");
const cmVal = (v: Frac) => val("cm:" + v.key(), fill(L("{0} cm", "{0} सेमी", "{0} ਸੈ.ਮੀ."), v.mixed()));

const f001TipDistance: Form = {
  id: "CLK2_HAND_TIP_DISTANCE",
  ql: "CLK-QL-001",
  diff: "Medium",
  title: "Distance moved by the tip of a hand (π = 22/7)",
  build(r) {
    const minuteHand = r.next() < 0.6;
    const k = r.int(1, 4);
    const len = 7 * k;
    if (minuteHand) {
      const m = r.pick([15, 30, 45, 20, 40]);
      const d = F(44 * len * m, 7 * 60);
      if (!d.isInt() && d.d > 3) return null;
      const full = F(44 * len, 7);
      return {
        params: { hand: "minute", length: len, minutes: m },
        stem: fill(
          L(
            "The minute hand of a clock is {0} cm long. How far does its tip move in {1} minutes? (Take π = 22/7)",
            "घड़ी की मिनट की सुई {0} सेमी लंबी है। {1} मिनट में इसकी नोक कितनी दूरी तय करती है? (π = 22/7 लें)",
            "ਘੜੀ ਦੀ ਮਿੰਟ ਵਾਲੀ ਸੂਈ {0} ਸੈ.ਮੀ. ਲੰਬੀ ਹੈ। {1} ਮਿੰਟਾਂ ਵਿੱਚ ਇਸ ਦੀ ਨੋਕ ਕਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ? (π = 22/7 ਲਓ)",
          ),
          len, m,
        ),
        answer: cmVal(d),
        wrongs: [cmVal(d.mul(2)), cmVal(d.div(2)), cmVal(full), cmVal(F(22 * len * len * m, 7 * 60)), cmVal(d.add(11))],
        steps: [
          fill(L("In 60 minutes the tip goes once round a circle of radius {0} cm.", "60 मिनट में नोक {0} सेमी त्रिज्या वाले वृत्त का एक पूरा चक्कर लगाती है।", "60 ਮਿੰਟਾਂ ਵਿੱਚ ਨੋਕ {0} ਸੈ.ਮੀ. ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਚੱਕਰ ਦਾ ਇੱਕ ਪੂਰਾ ਗੇੜਾ ਲਾਉਂਦੀ ਹੈ।"), len),
          fill(L("Full circle = 2πr = 2 × 22/7 × {0} = {1} cm.", "पूरा वृत्त = 2πr = 2 × 22/7 × {0} = {1} सेमी।", "ਪੂਰਾ ਚੱਕਰ = 2πr = 2 × 22/7 × {0} = {1} ਸੈ.ਮੀ.।"), len, full.mixed()),
          fill(L("In {0} minutes: {1} × {0}/60 = {2} cm.", "{0} मिनट में: {1} × {0}/60 = {2} सेमी।", "{0} ਮਿੰਟਾਂ ਵਿੱਚ: {1} × {0}/60 = {2} ਸੈ.ਮੀ.।"), m, full.mixed(), d.mixed()),
        ],
      };
    }
    const hrs = r.pick([3, 6, 9]);
    const d = F(44 * len * hrs, 7 * 12);
    const full = F(44 * len, 7);
    return {
      params: { hand: "hour", length: len, hours: hrs },
      stem: fill(
        L(
          "The hour hand of a clock is {0} cm long. How far does its tip move in {1} hours? (Take π = 22/7)",
          "घड़ी की घंटे की सुई {0} सेमी लंबी है। {1} घंटे में इसकी नोक कितनी दूरी तय करती है? (π = 22/7 लें)",
          "ਘੜੀ ਦੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ {0} ਸੈ.ਮੀ. ਲੰਬੀ ਹੈ। {1} ਘੰਟਿਆਂ ਵਿੱਚ ਇਸ ਦੀ ਨੋਕ ਕਿੰਨੀ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ? (π = 22/7 ਲਓ)",
        ),
        len, hrs,
      ),
      answer: cmVal(d),
      wrongs: [cmVal(d.mul(2)), cmVal(d.div(2)), cmVal(full), cmVal(F(44 * len * hrs, 7 * 24)), cmVal(d.add(11))],
      steps: [
        fill(L("In 12 hours the tip goes once round a circle of radius {0} cm.", "12 घंटे में नोक {0} सेमी त्रिज्या वाले वृत्त का एक पूरा चक्कर लगाती है।", "12 ਘੰਟਿਆਂ ਵਿੱਚ ਨੋਕ {0} ਸੈ.ਮੀ. ਅਰਧ-ਵਿਆਸ ਵਾਲੇ ਚੱਕਰ ਦਾ ਇੱਕ ਪੂਰਾ ਗੇੜਾ ਲਾਉਂਦੀ ਹੈ।"), len),
        fill(L("Full circle = 2πr = 2 × 22/7 × {0} = {1} cm.", "पूरा वृत्त = 2πr = 2 × 22/7 × {0} = {1} सेमी।", "ਪੂਰਾ ਚੱਕਰ = 2πr = 2 × 22/7 × {0} = {1} ਸੈ.ਮੀ.।"), len, full.mixed()),
        fill(L("In {0} hours: {1} × {0}/12 = {2} cm.", "{0} घंटे में: {1} × {0}/12 = {2} सेमी।", "{0} ਘੰਟਿਆਂ ਵਿੱਚ: {1} × {0}/12 = {2} ਸੈ.ਮੀ.।"), hrs, full.mixed(), d.mixed()),
      ],
    };
  },
};
void CM;

const f001TimeForTurn: Form = {
  id: "CLK2_TIME_FOR_HOUR_TURN",
  ql: "CLK-QL-001",
  diff: "Medium",
  title: "Time taken by the hour hand to turn through an angle",
  build(r) {
    const angle = 5 * r.int(5, 70);
    if (angle % 30 === 0) return null;
    const mins = F(2 * angle);
    return {
      params: { angle },
      stem: fill(
        L("In how much time does the hour hand of a clock turn through {0}°?", "घड़ी की घंटे की सुई {0}° घूमने में कितना समय लेती है?", "ਘੜੀ ਦੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ {0}° ਘੁੰਮਣ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੈਂਦੀ ਹੈ?"),
        angle,
      ),
      answer: hoursMinutes(mins),
      wrongs: [hoursMinutes(F(angle)), hoursMinutes(F(angle * 2 + 30)), hoursMinutes(F(angle, 6).isInt() ? F(angle, 6) : F(angle * 2 - 30)), hoursMinutes(F(angle * 2 - 20)), hoursMinutes(F(angle * 4))],
      steps: [
        HOUR_RATE,
        fill(L("Time = {0} ÷ 1/2 = {1} minutes = {2}.", "समय = {0} ÷ 1/2 = {1} मिनट = {2}।", "ਸਮਾਂ = {0} ÷ 1/2 = {1} ਮਿੰਟ = {2}।"), angle, mins.n, hoursMinutes(mins).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-002 Minute spaces                                            */
/* ------------------------------------------------------------------ */

const SPACE_RULE = L(
  "The dial has 60 minute spaces in 360°, so 1 minute space = 6°.",
  "डायल के 360° में 60 मिनट-खाने होते हैं, इसलिए 1 मिनट-खाना = 6°।",
  "ਡਾਇਲ ਦੇ 360° ਵਿੱਚ 60 ਮਿੰਟ-ਖਾਨੇ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 1 ਮਿੰਟ-ਖਾਨਾ = 6°।",
);

const spacesVal = (v: Frac) => val("sp:" + v.key(), same3(v.mixed()));
function same3(text: string): Tri {
  return tri(text, text, text);
}

const f002SpacesToDegrees: Form = {
  id: "CLK2_SPACES_TO_DEGREES",
  ql: "CLK-QL-002",
  diff: "Easy",
  title: "Angle for a number of minute spaces, or between two numerals",
  build(r) {
    if (r.next() < 0.5) {
      const n = r.int(3, 28);
      if (n % 5 === 0) return null;
      return {
        params: { kind: "spaces", spaces: n },
        stem: fill(
          L("What angle do {0} minute spaces on a clock dial make at the centre?", "घड़ी के डायल पर {0} मिनट-खाने केंद्र पर कितना कोण बनाते हैं?", "ਘੜੀ ਦੇ ਡਾਇਲ ਉੱਤੇ {0} ਮਿੰਟ-ਖਾਨੇ ਕੇਂਦਰ ਉੱਤੇ ਕਿੰਨਾ ਕੋਣ ਬਣਾਉਂਦੇ ਹਨ?"),
          n,
        ),
        answer: deg(F(6 * n)),
        wrongs: [deg(F(5 * n)), deg(F(30 * n % 360 || 30)), deg(F(n, 2)), deg(F(6 * n + 6)), deg(F(12 * n))],
        steps: [SPACE_RULE, fill(L("{0} minute spaces = {0} × 6° = {1}°.", "{0} मिनट-खाने = {0} × 6° = {1}°।", "{0} ਮਿੰਟ-ਖਾਨੇ = {0} × 6° = {1}°।"), n, 6 * n)],
      };
    }
    const a = r.int(1, 11);
    const b = r.int(a + 2, 12);
    const gap = b - a;
    const small = gap > 6 ? 12 - gap : gap;
    return {
      params: { kind: "numerals", from: a, to: b },
      stem: fill(
        L(
          "What is the smaller angle at the centre of a clock dial between the numerals {0} and {1}?",
          "घड़ी के डायल पर अंक {0} और {1} के बीच केंद्र पर बनने वाला छोटा कोण कितना है?",
          "ਘੜੀ ਦੇ ਡਾਇਲ ਉੱਤੇ ਅੰਕ {0} ਅਤੇ {1} ਵਿਚਕਾਰ ਕੇਂਦਰ ਉੱਤੇ ਬਣਨ ਵਾਲਾ ਛੋਟਾ ਕੋਣ ਕਿੰਨਾ ਹੈ?",
        ),
        a, b,
      ),
      answer: deg(F(30 * small)),
      wrongs: [deg(F(30 * (12 - small))), deg(F(6 * gap)), deg(F(30 * (small + 1))), deg(F(30 * (small - 1) || 15)), deg(F(36 * small))],
      steps: [
        L("Two neighbouring numerals are 360° ÷ 12 = 30° apart.", "दो पास-पास के अंकों के बीच 360° ÷ 12 = 30° होता है।", "ਦੋ ਨਾਲ-ਨਾਲ ਦੇ ਅੰਕਾਂ ਵਿਚਕਾਰ 360° ÷ 12 = 30° ਹੁੰਦਾ ਹੈ।"),
        fill(
          L("From {0} to {1} there are {2} gaps on the shorter side, so the angle = {2} × 30° = {3}°.", "{0} से {1} तक छोटी ओर {2} अंतराल हैं, इसलिए कोण = {2} × 30° = {3}°।", "{0} ਤੋਂ {1} ਤੱਕ ਛੋਟੇ ਪਾਸੇ {2} ਵਿੱਥਾਂ ਹਨ, ਇਸ ਲਈ ਕੋਣ = {2} × 30° = {3}°।"),
          a, b, small, 30 * small,
        ),
      ],
    };
  },
};

const f002SpacesAtTime: Form = {
  id: "CLK2_SPACES_APART_AT_TIME",
  ql: "CLK-QL-002",
  diff: "Medium",
  title: "Minute spaces between the hands at a given time",
  build(r) {
    const h = r.int(1, 11);
    const m = r.int(3, 57);
    if (m % 5 === 0) return null;
    const { steps, small } = angleWorking(h, F(m));
    const sp = small.div(6);
    if (sp.eq(0)) return null;
    const naive = Math.abs(m - 5 * h);
    return {
      params: { hour: h, minute: m },
      stem: fill(
        L("At {0}, how many minute spaces apart are the hour hand and the minute hand of a clock?", "{0} बजे घड़ी की घंटे और मिनट की सुई के बीच कितने मिनट-खाने हैं?", "{0} ਵਜੇ ਘੜੀ ਦੀ ਘੰਟੇ ਅਤੇ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਵਿਚਕਾਰ ਕਿੰਨੇ ਮਿੰਟ-ਖਾਨੇ ਹਨ?"),
        hmText(h, m),
      ),
      answer: spacesVal(sp),
      wrongs: [spacesVal(F(naive > 30 ? 60 - naive : naive)), spacesVal(small.div(5)), spacesVal(F(60).sub(sp)), spacesVal(sp.add(1)), spacesVal(sp.sub(1))],
      steps: [...steps, SPACE_RULE, fill(L("Minute spaces = {0} ÷ 6 = {1}.", "मिनट-खाने = {0} ÷ 6 = {1}।", "ਮਿੰਟ-ਖਾਨੇ = {0} ÷ 6 = {1}।"), small.mixed(), sp.mixed())],
    };
  },
};

const f002TimeForSpaces: Form = {
  id: "CLK2_TIME_FOR_SPACES_APART",
  ql: "CLK-QL-002",
  diff: "Hard",
  title: "Time between H and H+1 when the hands are a given number of minutes apart",
  build(r) {
    const h = r.int(1, 10);
    const n = r.int(2, 15);
    if (n % 5 === 0) return null;
    const roots = rootsInHour(h, 6 * n).filter((x) => x.cmp(0) > 0);
    if (roots.length !== 2) return null;
    const which = r.next() < 0.5 ? 0 : 1;
    const ans = roots[which]!;
    const other = roots[1 - which]!;
    const ord = ordTimes(which + 1);
    const base = 5 * h;
    return {
      params: { hour: h, spaces: n, which: which + 1 },
      stem: fill(
        L(
          "At what time between {0} and {1} o'clock will the hands of a clock be {2} minutes apart for the {3} time?",
          "{0} और {1} बजे के बीच किस समय घड़ी की सुइयाँ {3} बार {2} मिनट की दूरी पर होंगी?",
          "{0} ਅਤੇ {1} ਵਜੇ ਵਿਚਕਾਰ ਕਿਸ ਸਮੇਂ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ {3} ਵਾਰ {2} ਮਿੰਟਾਂ ਦੀ ਦੂਰੀ ਉੱਤੇ ਹੋਣਗੀਆਂ?",
        ),
        dialHour(h), dialHour(h + 1), n, ord,
      ),
      answer: dialTime(h, ans, true),
      wrongs: [dialTime(h, other, true), dialTime(h, F(which === 0 ? base - n : base + n), true), dialTime(h, ans.add(1), true), dialTime(h, ans.sub(1), true), dialTime(h, F(which === 0 ? base + n : base - n), true)],
      steps: [
        L("'n minutes apart' means n minute spaces, that is 6n degrees between the hands.", "'n मिनट की दूरी' का अर्थ है n मिनट-खाने, यानी सुइयों के बीच 6n डिग्री।", "'n ਮਿੰਟਾਂ ਦੀ ਦੂਰੀ' ਦਾ ਅਰਥ ਹੈ n ਮਿੰਟ-ਖਾਨੇ, ਭਾਵ ਸੂਈਆਂ ਵਿਚਕਾਰ 6n ਡਿਗਰੀ।"),
        fill(L("Here the angle is {0} × 6° = {1}°.", "यहाँ कोण = {0} × 6° = {1}°।", "ਇੱਥੇ ਕੋਣ = {0} × 6° = {1}°।"), n, 6 * n),
        FORMULA,
        fill(
          L("|{0} − (11/2)M| = {1} gives M = {2} or M = {3}.", "|{0} − (11/2)M| = {1} से M = {2} या M = {3}।", "|{0} − (11/2)M| = {1} ਤੋਂ M = {2} ਜਾਂ M = {3}।"),
          30 * h, 6 * n, roots[0]!.mixed(), roots[1]!.mixed(),
        ),
        fill(L("The {0} time is the {1} value: {2}.", "{0} बार वाला समय {1} मान है: {2}।", "{0} ਵਾਰ ਵਾਲਾ ਸਮਾਂ {1} ਮੁੱਲ ਹੈ: {2}।"), ord, which === 0 ? L("smaller", "छोटा", "ਛੋਟਾ") : L("larger", "बड़ा", "ਵੱਡਾ"), dialTime(h, ans, true).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-003 Angle at a given time                                    */
/* ------------------------------------------------------------------ */

function angleAtTime(r: Rng, kind: "round" | "plain" | "over180"): Built | null {
  const h = r.int(1, 12);
  const m = kind === "round" ? 5 * r.int(1, 11) : r.int(1, 59);
  if (kind !== "round" && m % 5 === 0) return null;
  const { steps, raw, small } = angleWorking(h, F(m));
  if (small.eq(0) || small.eq(180)) return null;
  if (kind === "over180" && raw.cmp(180) <= 0) return null;
  if (kind === "plain" && raw.cmp(180) > 0) return null;
  const naive = F(Math.abs(30 * (dialHour(h) % 12) - 6 * m));
  return {
    params: { hour: h, minute: m },
    stem: fill(
      L("What is the angle between the hour hand and the minute hand of a clock at {0}?", "{0} बजे घड़ी की घंटे की सुई और मिनट की सुई के बीच कितना कोण होता है?", "{0} ਵਜੇ ਘੜੀ ਦੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਅਤੇ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਵਿਚਕਾਰ ਕਿੰਨਾ ਕੋਣ ਹੁੰਦਾ ਹੈ?"),
      hmText(h, m),
    ),
    answer: deg(small),
    wrongs: [deg(raw.cmp(180) > 0 ? raw : F(360).sub(small)), deg(naive.cmp(180) > 0 ? F(360).sub(naive) : naive), deg(small.add(F(m, 2))), deg(small.sub(15)), deg(small.add(30))],
    steps,
  };
}

const f003Round: Form = { id: "CLK2_ANGLE_AT_TIME_ROUND", ql: "CLK-QL-003", diff: "Easy", title: "Angle between the hands at a 5-minute time", build: (r) => angleAtTime(r, "round") };
const f003Plain: Form = { id: "CLK2_ANGLE_AT_TIME", ql: "CLK-QL-003", diff: "Medium", title: "Angle between the hands at any time", build: (r) => angleAtTime(r, "plain") };
const f003Over: Form = { id: "CLK2_ANGLE_AT_TIME_OVER_180", ql: "CLK-QL-003", diff: "Hard", title: "Angle at a time where the formula gives more than 180°", build: (r) => angleAtTime(r, "over180") };

const f003Reflex: Form = {
  id: "CLK2_REFLEX_ANGLE_AT_TIME",
  ql: "CLK-QL-003",
  diff: "Medium",
  title: "Reflex angle between the hands",
  build(r) {
    const h = r.int(1, 12);
    const m = r.int(2, 58);
    if (m % 5 === 0 && r.next() < 0.5) return null;
    const { steps, small } = angleWorking(h, F(m));
    if (small.eq(0) || small.eq(180)) return null;
    const reflex = F(360).sub(small);
    return {
      params: { hour: h, minute: m },
      stem: fill(
        L("What is the reflex angle between the hands of a clock at {0}?", "{0} बजे घड़ी की सुइयों के बीच प्रतिवर्ती कोण (बड़ा कोण) कितना है?", "{0} ਵਜੇ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਵਿਚਕਾਰ ਰਿਫ਼ਲੈਕਸ ਕੋਣ (ਵੱਡਾ ਕੋਣ) ਕਿੰਨਾ ਹੈ?"),
        hmText(h, m),
      ),
      answer: deg(reflex),
      wrongs: [deg(small), deg(reflex.sub(30)), deg(F(180).add(small)), deg(reflex.add(15)), deg(F(270).sub(small).cmp(0) > 0 ? F(270).sub(small) : reflex.sub(15))],
      steps: [
        ...steps,
        fill(L("Reflex angle = 360° − {0}° = {1}°.", "प्रतिवर्ती कोण = 360° − {0}° = {1}°।", "ਰਿਫ਼ਲੈਕਸ ਕੋਣ = 360° − {0}° = {1}°।"), small.mixed(), reflex.mixed()),
      ],
    };
  },
};

const f003AfterShift: Form = {
  id: "CLK2_ANGLE_AFTER_SHIFT",
  ql: "CLK-QL-003",
  diff: "Medium",
  title: "Angle between the hands a given time after a stated time",
  build(r) {
    const h = r.int(1, 11);
    const m = 5 * r.int(0, 11);
    const add = 5 * r.int(5, 40);
    const total = h * 60 + m + add;
    const nh = Math.floor(total / 60);
    const nm = total % 60;
    const { steps, small } = angleWorking(nh, F(nm));
    if (small.eq(0) || small.eq(180)) return null;
    const naive = smallerAngle(h, F(m));
    return {
      params: { hour: h, minute: m, add },
      stem: fill(
        L(
          "What will be the angle between the hands of a clock {0} after {1}?",
          "{1} के {0} बाद घड़ी की सुइयों के बीच कितना कोण होगा?",
          "{1} ਤੋਂ {0} ਬਾਅਦ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਵਿਚਕਾਰ ਕਿੰਨਾ ਕੋਣ ਹੋਵੇਗਾ?",
        ),
        hoursMinutes(F(add)).t, hmText(h, m),
      ),
      answer: deg(small),
      wrongs: [deg(naive.eq(small) ? small.add(30) : naive), deg(F(360).sub(small)), deg(small.add(F(add % 60, 2))), deg(small.sub(F(add % 60 || 30, 2))), deg(small.add(15))],
      steps: [
        fill(L("{0} after {1} the time is {2}.", "{1} के {0} बाद समय {2} होगा।", "{1} ਤੋਂ {0} ਬਾਅਦ ਸਮਾਂ {2} ਹੋਵੇਗਾ।"), hoursMinutes(F(add)).t, hmText(h, m), hmText(nh, nm)),
        ...steps,
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-004 Which of the following times                             */
/* ------------------------------------------------------------------ */

function whichTime(r: Rng, kind: "whole" | "frac" | "straight"): Built | null {
  const type: EventName = kind === "straight" ? "straight" : r.pick(["together", "opposite", "right"] as const);
  const ev = EVENT[type];
  const isEvent = (h: number, m: Frac) => ev.theta.some((t) => smallerAngle(h, m).eq(t));
  let answer: Val;
  let ansH: number;
  let ansM: Frac;
  const wrongs: Val[] = [];
  if (kind === "whole") {
    const choices: [number, number][] = type === "together" ? [[12, 0]] : type === "opposite" ? [[6, 0]] : [[3, 0], [9, 0]];
    ansH = r.pick(choices)[0]!;
    ansM = F(0);
    answer = dialTime(ansH, ansM);
    const pool: [number, number][] = [[3, 30], [6, 30], [9, 15], [12, 30], [4, 20], [7, 20], [2, 40], [10, 10], [6, 15], [12, 15], [3, 45], [9, 30], [1, 5], [5, 25]];
    for (const [h, m] of r.shuffle(pool)) {
      if (!isEvent(h, F(m))) wrongs.push(dialTime(h, F(m)));
    }
  } else {
    let found: { h: number; m: Frac } | null = null;
    for (let tries = 0; tries < 20 && !found; tries += 1) {
      const h = r.int(1, 11);
      const roots = ev.theta.flatMap((t) => rootsInHour(h, t)).filter((x) => x.cmp(0) > 0 && !x.isInt());
      if (roots.length) found = { h, m: r.pick(roots) };
    }
    if (!found) return null;
    ansH = found.h;
    ansM = found.m;
    answer = dialTime(ansH, ansM, true);
    const near = [ansM.add(1), ansM.sub(1), ansM.add(F(1, 11)), ansM.sub(F(1, 11)), F(ansM.floor())];
    const others = [0, 90, 180, 60, 120].filter((t) => !ev.theta.includes(t)).flatMap((t) => rootsInHour(ansH, t)).filter((x) => x.cmp(0) > 0);
    for (const m of [...r.shuffle(others).slice(0, 2), ...r.shuffle(near)]) {
      if (m.cmp(0) > 0 && m.cmp(60) < 0 && !isEvent(ansH, m)) wrongs.push(dialTime(ansH, m, true));
    }
  }
  const { steps: ansSteps, small } = angleWorking(ansH, ansM);
  return {
    params: { event: type, hour: ansH, minute: ansM.key() },
    stem: fill(
      L(
        "At which of the following times are the hands of a clock {0}?",
        "निम्नलिखित में से किस समय घड़ी की सुइयाँ {0} होती हैं?",
        "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਸਮੇਂ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ {0} ਹੁੰਦੀਆਂ ਹਨ?",
      ),
      ev.be,
    ),
    answer,
    wrongs,
    steps: [
      fill(
        L("Check each option with the formula. For {0}:", "हर विकल्प को सूत्र से जाँचें। {0} के लिए:", "ਹਰ ਵਿਕਲਪ ਨੂੰ ਸੂਤਰ ਨਾਲ ਜਾਂਚੋ। {0} ਲਈ:"),
        answer.t,
      ),
      ...ansSteps.slice(1),
      fill(
        L("An angle of {0}° means the hands are {1}. The other options give different angles.", "{0}° कोण का अर्थ है कि सुइयाँ {1} हैं। बाकी विकल्पों पर कोण अलग आता है।", "{0}° ਕੋਣ ਦਾ ਅਰਥ ਹੈ ਕਿ ਸੂਈਆਂ {1} ਹਨ। ਬਾਕੀ ਵਿਕਲਪਾਂ ਉੱਤੇ ਕੋਣ ਵੱਖਰਾ ਆਉਂਦਾ ਹੈ।"),
        small.mixed(), ev.be,
      ),
    ],
  };
}

const f004Whole: Form = { id: "CLK2_WHICH_TIME_WHOLE", ql: "CLK-QL-004", diff: "Easy", title: "Which time shows the hands together, opposite or at right angles (whole times)", build: (r) => whichTime(r, "whole") };
const f004Frac: Form = { id: "CLK2_WHICH_TIME_EXACT", ql: "CLK-QL-004", diff: "Medium", title: "Which exact time shows the hands together, opposite or at right angles", build: (r) => whichTime(r, "frac") };
const f004Straight: Form = { id: "CLK2_WHICH_TIME_STRAIGHT", ql: "CLK-QL-004", diff: "Hard", title: "Which time shows the hands in a straight line", build: (r) => whichTime(r, "straight") };

/* ------------------------------------------------------------------ */
/* CLK-QL-005 Time for a given angle                                   */
/* ------------------------------------------------------------------ */

function timeForAngle(r: Rng, kind: "whole" | "first" | "second"): Built | null {
  const h = r.int(1, 11);
  let theta: number;
  if (kind === "whole") {
    const m = 2 * r.int(1, 29);
    const t = smallerAngle(h, F(m));
    if (!t.isInt() || t.n < 10 || t.n > 170 || t.n % 5 !== 0) return null;
    theta = t.n;
  } else {
    theta = 5 * r.int(2, 34);
  }
  const roots = rootsInHour(h, theta).filter((x) => x.cmp(0) > 0);
  if (roots.length !== 2) return null;
  const which = kind === "second" ? 1 : kind === "first" ? 0 : r.next() < 0.5 ? 0 : 1;
  const ans = roots[which]!;
  if (kind === "whole" && !ans.isInt()) return null;
  if (kind !== "whole" && ans.isInt()) return null;
  const ord = ordTimes(which + 1);
  return {
    params: { hour: h, angle: theta, which: which + 1 },
    stem: fill(
      L(
        "At what time between {0} and {1} o'clock will the angle between the hands of a clock be {2}° for the {3} time?",
        "{0} और {1} बजे के बीच किस समय घड़ी की सुइयों के बीच {3} बार {2}° का कोण बनेगा?",
        "{0} ਅਤੇ {1} ਵਜੇ ਵਿਚਕਾਰ ਕਿਸ ਸਮੇਂ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਵਿਚਕਾਰ {3} ਵਾਰ {2}° ਦਾ ਕੋਣ ਬਣੇਗਾ?",
      ),
      dialHour(h), dialHour(h + 1), theta, ord,
    ),
    answer: dialTime(h, ans, true),
    wrongs: [dialTime(h, roots[1 - which]!, true), dialTime(h, ans.add(1), true), dialTime(h, ans.sub(1), true), dialTime(h, F(Math.round((30 * h + (which ? theta : -theta)) / 6)), true), dialTime(h, ans.add(2), true)],
    steps: [
      FORMULA,
      fill(L("Put H = {0} and angle = {1}°: |{2} − (11/2)M| = {1}.", "H = {0} और कोण = {1}° रखें: |{2} − (11/2)M| = {1}।", "H = {0} ਅਤੇ ਕੋਣ = {1}° ਰੱਖੋ: |{2} − (11/2)M| = {1}।"), dialHour(h), theta, 30 * h),
      fill(L("So (11/2)M = {0} ∓ {1}, which gives M = {2} or M = {3}.", "इसलिए (11/2)M = {0} ∓ {1}, जिससे M = {2} या M = {3}।", "ਇਸ ਲਈ (11/2)M = {0} ∓ {1}, ਜਿਸ ਤੋਂ M = {2} ਜਾਂ M = {3}।"), 30 * h, theta, roots[0]!.mixed(), roots[1]!.mixed()),
      fill(L("The {0} time is {1}.", "{0} बार वाला समय {1} है।", "{0} ਵਾਰ ਵਾਲਾ ਸਮਾਂ {1} ਹੈ।"), ord, dialTime(h, ans, true).t),
    ],
  };
}

const f005Whole: Form = { id: "CLK2_TIME_FOR_ANGLE_WHOLE", ql: "CLK-QL-005", diff: "Easy", title: "Time for a given angle (whole-minute answer)", build: (r) => timeForAngle(r, "whole") };
const f005First: Form = { id: "CLK2_TIME_FOR_ANGLE_FIRST", ql: "CLK-QL-005", diff: "Medium", title: "First time between H and H+1 for a given angle", build: (r) => timeForAngle(r, "first") };
const f005Second: Form = { id: "CLK2_TIME_FOR_ANGLE_SECOND", ql: "CLK-QL-005", diff: "Hard", title: "Second time between H and H+1 for a given angle", build: (r) => timeForAngle(r, "second") };

/* ------------------------------------------------------------------ */
/* CLK-QL-006 Together, opposite, right angle in an hour               */
/* ------------------------------------------------------------------ */

function eventInHour(r: Rng, type: "together" | "opposite" | "right"): Built | null {
  const h = r.int(1, 11);
  const ev = EVENT[type];
  const all = rootsInHour(h, ev.theta[0]!);
  // At 3 or 9 o'clock (right angle) or 6 o'clock (opposite) the event is exactly on the hour,
  // and "between H and H+1" would have two readings, so those hours are left out.
  if (all.some((x) => x.eq(0))) return null;
  const roots = all.filter((x) => x.cmp(0) > 0);
  if (!roots.length) return null;
  const ans = roots[0]!;
  const ordWord = type === "right" ? L(" for the first time", " पहली बार", " ਪਹਿਲੀ ਵਾਰ") : L("", "", "");
  const other = (type === "together" ? rootsInHour(h, 180) : rootsInHour(h, 0)).filter((x) => x.cmp(0) > 0)[0];
  const shift = type === "together" ? 0 : type === "opposite" ? 30 : 15;
  return {
    params: { hour: h, event: type },
    stem: fill(
      L(
        "At what time between {0} and {1} o'clock will the hands of a clock be {2}{3}?",
        "{0} और {1} बजे के बीच किस समय घड़ी की सुइयाँ{3} {2} होंगी?",
        "{0} ਅਤੇ {1} ਵਜੇ ਵਿਚਕਾਰ ਕਿਸ ਸਮੇਂ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ{3} {2} ਹੋਣਗੀਆਂ?",
      ),
      dialHour(h), dialHour(h + 1), ev.be, ordWord,
    ),
    answer: dialTime(h, ans, true),
    wrongs: [
      dialTime(h, F(Math.min(59, 5 * h + (5 * h >= shift ? -shift : shift))), true),
      dialTime(h, ans.add(1), true),
      dialTime(h, ans.sub(1), true),
      ...(other ? [dialTime(h, other, true)] : []),
      dialTime(h, roots[1] ?? ans.add(2), true),
      dialTime(h, ans.add(F(1, 11)), true),
    ],
    steps: [
      SPEEDS,
      fill(
        L("At {0} o'clock the hour hand is {1}° ahead of the minute hand.", "{0} बजे घंटे की सुई मिनट की सुई से {1}° आगे होती है।", "{0} ਵਜੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਤੋਂ {1}° ਅੱਗੇ ਹੁੰਦੀ ਹੈ।"),
        dialHour(h), 30 * h,
      ),
      fill(
        L("The hands are {0} when the angle between them is {1}°: |{2} − (11/2)M| = {1}.", "सुइयाँ {0} तब होती हैं जब उनके बीच {1}° का कोण हो: |{2} − (11/2)M| = {1}।", "ਸੂਈਆਂ {0} ਉਦੋਂ ਹੁੰਦੀਆਂ ਹਨ ਜਦੋਂ ਉਹਨਾਂ ਵਿਚਕਾਰ {1}° ਦਾ ਕੋਣ ਹੋਵੇ: |{2} − (11/2)M| = {1}।"),
        ev.be, ev.theta[0]!, 30 * h,
      ),
      fill(L("The first value of M after {0} o'clock is {1}.", "{0} बजे के बाद M का पहला मान {1} है।", "{0} ਵਜੇ ਤੋਂ ਬਾਅਦ M ਦਾ ਪਹਿਲਾ ਮੁੱਲ {1} ਹੈ।"), dialHour(h), ans.mixed()),
    ],
  };
}

const f006Together: Form = { id: "CLK2_TOGETHER_IN_HOUR", ql: "CLK-QL-006", diff: "Easy", title: "Time between H and H+1 when the hands are together", build: (r) => eventInHour(r, "together") };
const f006Opposite: Form = { id: "CLK2_OPPOSITE_IN_HOUR", ql: "CLK-QL-006", diff: "Medium", title: "Time between H and H+1 when the hands are opposite", build: (r) => eventInHour(r, "opposite") };
const f006Right: Form = { id: "CLK2_RIGHT_ANGLE_IN_HOUR", ql: "CLK-QL-006", diff: "Hard", title: "First right angle between H and H+1", build: (r) => eventInHour(r, "right") };

/* ------------------------------------------------------------------ */
/* CLK-QL-007 How often events repeat                                  */
/* ------------------------------------------------------------------ */

const f007Repeat: Form = {
  id: "CLK2_EVENT_REPEAT_GAP",
  ql: "CLK-QL-007",
  diff: "Easy",
  title: "How often the hands are together, opposite or at right angles",
  build(r) {
    const type = r.pick(["together", "opposite", "right"] as const);
    const gap = type === "right" ? F(360, 11) : F(720, 11);
    const ev = EVENT[type];
    return {
      params: { event: type },
      stem: fill(
        L(
          "In a clock that keeps correct time, the hands are {0} once every how many minutes?",
          "सही समय दिखाने वाली घड़ी में सुइयाँ हर कितने मिनट बाद {0} होती हैं?",
          "ਸਹੀ ਸਮਾਂ ਦੱਸਣ ਵਾਲੀ ਘੜੀ ਵਿੱਚ ਸੂਈਆਂ ਹਰ ਕਿੰਨੇ ਮਿੰਟਾਂ ਬਾਅਦ {0} ਹੁੰਦੀਆਂ ਹਨ?",
        ),
        ev.be,
      ),
      answer: minutes(gap),
      wrongs: [minutes(F(type === "right" ? 30 : 60)), minutes(gap.mul(type === "right" ? 2 : F(1, 2))), minutes(F(type === "right" ? 32 : 65)), minutes(F(type === "right" ? 33 : 66)), minutes(gap.add(F(6, 11)))],
      steps: [
        SPEEDS,
        type === "right"
          ? L("From one right angle to the next, the minute hand gains 180° on the hour hand.", "एक समकोण से अगले समकोण तक मिनट की सुई घंटे की सुई से 180° आगे निकलती है।", "ਇੱਕ ਸਮਕੋਣ ਤੋਂ ਅਗਲੇ ਸਮਕੋਣ ਤੱਕ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ 180° ਅੱਗੇ ਨਿਕਲਦੀ ਹੈ।")
          : L("Between two such positions the minute hand gains a full 360° on the hour hand.", "ऐसी दो स्थितियों के बीच मिनट की सुई घंटे की सुई से पूरे 360° आगे निकलती है।", "ਅਜਿਹੀਆਂ ਦੋ ਸਥਿਤੀਆਂ ਵਿਚਕਾਰ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ ਪੂਰੇ 360° ਅੱਗੇ ਨਿਕਲਦੀ ਹੈ।"),
        fill(L("Time = {0} ÷ 11/2 = {1} minutes.", "समय = {0} ÷ 11/2 = {1} मिनट।", "ਸਮਾਂ = {0} ÷ 11/2 = {1} ਮਿੰਟ।"), type === "right" ? 180 : 360, gap.mixed()),
      ],
    };
  },
};

const f007FromTwelve: Form = {
  id: "CLK2_FIRST_EVENT_AFTER_TWELVE",
  ql: "CLK-QL-007",
  diff: "Medium",
  title: "Minutes after 12 o'clock until the hands first make an angle",
  build(r) {
    const theta = r.pick([30, 60, 90, 120, 150, 180, 45, 135]);
    const t = F(2 * theta, 11);
    const name = theta === 180 ? EVENT.opposite.be : theta === 90 ? EVENT.right.be : fill(L("at an angle of {0}°", "{0}° के कोण पर", "{0}° ਦੇ ਕੋਣ ਉੱਤੇ"), theta);
    return {
      params: { angle: theta },
      stem: fill(
        L(
          "The hands of a clock are together at 12 o'clock. After how many minutes will they first be {0}?",
          "12 बजे घड़ी की सुइयाँ एक साथ हैं। कितने मिनट बाद वे पहली बार {0} होंगी?",
          "12 ਵਜੇ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਇਕੱਠੀਆਂ ਹਨ। ਕਿੰਨੇ ਮਿੰਟਾਂ ਬਾਅਦ ਉਹ ਪਹਿਲੀ ਵਾਰ {0} ਹੋਣਗੀਆਂ?",
        ),
        name,
      ),
      answer: minutes(t),
      wrongs: [minutes(F(theta, 6)), minutes(F(theta, 6).add(F(theta, 66)).eq(t) ? t.add(1) : F(theta, 5)), minutes(t.mul(2)), minutes(t.add(1)), minutes(F(2 * (360 - theta), 11))],
      steps: [
        SPEEDS,
        fill(L("The minute hand must gain {0}° on the hour hand.", "मिनट की सुई को घंटे की सुई से {0}° आगे निकलना है।", "ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਨੂੰ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ {0}° ਅੱਗੇ ਨਿਕਲਣਾ ਹੈ।"), theta),
        fill(L("Time = {0} ÷ 11/2 = {1} minutes.", "समय = {0} ÷ 11/2 = {1} मिनट।", "ਸਮਾਂ = {0} ÷ 11/2 = {1} ਮਿੰਟ।"), theta, t.mixed()),
      ],
    };
  },
};

const f007FromHour: Form = {
  id: "CLK2_MINUTE_HAND_AHEAD_AFTER_HOUR",
  ql: "CLK-QL-007",
  diff: "Hard",
  title: "Minutes after H o'clock until the minute hand is a given angle ahead",
  build(r) {
    const h = r.int(1, 10);
    const theta = r.pick([30, 60, 90, 120, 150, 180, 45]);
    const t = F(2 * (30 * h + theta), 11);
    if (t.cmp(60) >= 0) return null;
    return {
      params: { hour: h, angle: theta },
      stem: fill(
        L(
          "It is {0} o'clock now. After how many minutes will the minute hand be {1}° ahead of the hour hand for the first time?",
          "अभी {0} बजे हैं। कितने मिनट बाद मिनट की सुई पहली बार घंटे की सुई से {1}° आगे होगी?",
          "ਹੁਣ {0} ਵਜੇ ਹਨ। ਕਿੰਨੇ ਮਿੰਟਾਂ ਬਾਅਦ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਪਹਿਲੀ ਵਾਰ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ {1}° ਅੱਗੇ ਹੋਵੇਗੀ?",
        ),
        dialHour(h), theta,
      ),
      answer: minutes(t),
      wrongs: [minutes(F(2 * Math.abs(30 * h - theta), 11)), minutes(F(30 * h + theta, 6)), minutes(F(2 * theta, 11)), minutes(t.add(1)), minutes(t.sub(1).cmp(0) > 0 ? t.sub(1) : t.add(2))],
      steps: [
        SPEEDS,
        fill(L("At {0} o'clock the minute hand is {1}° behind the hour hand.", "{0} बजे मिनट की सुई घंटे की सुई से {1}° पीछे होती है।", "{0} ਵਜੇ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ {1}° ਪਿੱਛੇ ਹੁੰਦੀ ਹੈ।"), dialHour(h), 30 * h),
        fill(L("To be {0}° ahead it must gain {1} + {0} = {2}°.", "{0}° आगे होने के लिए उसे {1} + {0} = {2}° आगे निकलना होगा।", "{0}° ਅੱਗੇ ਹੋਣ ਲਈ ਇਸ ਨੂੰ {1} + {0} = {2}° ਅੱਗੇ ਨਿਕਲਣਾ ਪਵੇਗਾ।"), theta, 30 * h, 30 * h + theta),
        fill(L("Time = {0} ÷ 11/2 = {1} minutes.", "समय = {0} ÷ 11/2 = {1} मिनट।", "ਸਮਾਂ = {0} ÷ 11/2 = {1} ਮਿੰਟ।"), 30 * h + theta, t.mixed()),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-008 How many times in a period                               */
/* ------------------------------------------------------------------ */

const DAY_COUNTS: Record<EventName, number> = { together: 22, opposite: 22, right: 44, straight: 44 };

const f008Day: Form = {
  id: "CLK2_COUNT_IN_DAY",
  ql: "CLK-QL-008",
  diff: "Easy",
  title: "How many times in a day (or 12 hours) the hands are together, opposite, at right angles or in a line",
  build(r) {
    const type = r.pick(["together", "opposite", "right", "straight"] as const);
    const half = r.next() < 0.3;
    const n = DAY_COUNTS[type] / (half ? 2 : 1);
    const period = half ? L("12 hours", "12 घंटे", "12 ਘੰਟਿਆਂ") : L("a day (24 hours)", "एक दिन (24 घंटे)", "ਇੱਕ ਦਿਨ (24 ਘੰਟਿਆਂ)");
    const per = type === "right" || type === "straight" ? 2 : 1;
    return {
      params: { event: type, hours: half ? 12 : 24 },
      stem: fill(
        L("How many times are the hands of a clock {0} in {1}?", "{1} में घड़ी की सुइयाँ कितनी बार {0} होती हैं?", "{1} ਵਿੱਚ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਕਿੰਨੀ ਵਾਰ {0} ਹੁੰਦੀਆਂ ਹਨ?"),
        EVENT[type].be, period,
      ),
      answer: count(n),
      wrongs: [count(half ? 12 * per : 24 * per), count(n === 22 || n === 11 ? n * 2 : n / 2), count(n + 1), count(n - 1), count(n + 2)],
      steps: [
        L("In 12 hours the minute hand goes round 12 times and the hour hand once, so the minute hand passes the hour hand 12 − 1 = 11 times.", "12 घंटे में मिनट की सुई 12 चक्कर और घंटे की सुई 1 चक्कर लगाती है, इसलिए मिनट की सुई घंटे की सुई से 12 − 1 = 11 बार आगे निकलती है।", "12 ਘੰਟਿਆਂ ਵਿੱਚ ਮਿੰਟ ਵਾਲੀ ਸੂਈ 12 ਗੇੜੇ ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ 1 ਗੇੜਾ ਲਾਉਂਦੀ ਹੈ, ਇਸ ਲਈ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਤੋਂ 12 − 1 = 11 ਵਾਰ ਅੱਗੇ ਨਿਕਲਦੀ ਹੈ।"),
        type === "together" || type === "opposite"
          ? fill(L("Each of these 11 rounds has one position where the hands are {0}.", "इन 11 चक्करों में हर एक में सुइयाँ एक बार {0} होती हैं।", "ਇਹਨਾਂ 11 ਗੇੜਿਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਵਿੱਚ ਸੂਈਆਂ ਇੱਕ ਵਾਰ {0} ਹੁੰਦੀਆਂ ਹਨ।"), EVENT[type].be)
          : fill(L("Each of these 11 rounds has two positions where the hands are {0}.", "इन 11 चक्करों में हर एक में सुइयाँ दो बार {0} होती हैं।", "ਇਹਨਾਂ 11 ਗੇੜਿਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਵਿੱਚ ਸੂਈਆਂ ਦੋ ਵਾਰ {0} ਹੁੰਦੀਆਂ ਹਨ।"), EVENT[type].be),
        fill(L("So in 12 hours: {0}; in 24 hours: {1}.", "इसलिए 12 घंटे में: {0}; 24 घंटे में: {1}।", "ਇਸ ਲਈ 12 ਘੰਟਿਆਂ ਵਿੱਚ: {0}; 24 ਘੰਟਿਆਂ ਵਿੱਚ: {1}।"), DAY_COUNTS[type] / 2, DAY_COUNTS[type]),
      ],
    };
  },
};

function countBetween(r: Rng, anyAngle: boolean): Built | null {
  const type: EventName | null = anyAngle ? null : r.pick(["together", "opposite", "right", "straight"] as const);
  const theta = anyAngle ? r.pick([30, 45, 60, 120, 135, 150]) : 0;
  const thetas = type ? EVENT[type].theta : [theta];
  const a = r.int(1, 10);
  const b = a + r.int(3, 6);
  // endpoints must not be events themselves
  for (const end of [a, b]) {
    if (thetas.some((t) => smallerAngle(end, F(0)).eq(t))) return null;
  }
  const from = F(a * 60);
  const to = F(b * 60);
  const times = thetas.flatMap((t) => eventTimes(t, from, to));
  const n = new Set(times.map((x) => x.key())).size;
  const hours = b - a;
  const per = type ? DAY_COUNTS[type] / 24 : 44 / 24;
  const what = type ? EVENT[type].be : fill(L("at an angle of {0}° to each other", "एक-दूसरे से {0}° के कोण पर", "ਇੱਕ-ਦੂਜੀ ਨਾਲ {0}° ਦੇ ਕੋਣ ਉੱਤੇ"), theta);
  const A = wall(a * 3600);
  const B = wall(b * 3600);
  const perRound = type === "together" || type === "opposite" ? 1 : 2;
  return {
    params: { event: type ?? "angle", angle: theta, fromHour: a, toHour: b },
    stem: fill(
      L("How many times are the hands of a clock {0} between {1} and {2}?", "{1} और {2} के बीच घड़ी की सुइयाँ कितनी बार {0} होती हैं?", "{1} ਅਤੇ {2} ਵਿਚਕਾਰ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ ਕਿੰਨੀ ਵਾਰ {0} ਹੁੰਦੀਆਂ ਹਨ?"),
      what, A.t, B.t,
    ),
    answer: count(n),
    wrongs: [count(hours * perRound), count(n + 1), count(n - 1 > 0 ? n - 1 : n + 2), count(Math.round(hours * per) === n ? n + 3 : Math.round(hours * per)), count(n + 2)],
    steps: [
      fill(
        L("In most hours the hands are {0} {1}, but in some hours one of these positions falls exactly on the hour or slips into the next hour.", "ज़्यादातर घंटों में सुइयाँ {1} {0} होती हैं, लेकिन कुछ घंटों में एक स्थिति ठीक घंटे पर या अगले घंटे में पड़ जाती है।", "ਬਹੁਤੇ ਘੰਟਿਆਂ ਵਿੱਚ ਸੂਈਆਂ {1} {0} ਹੁੰਦੀਆਂ ਹਨ, ਪਰ ਕੁਝ ਘੰਟਿਆਂ ਵਿੱਚ ਇੱਕ ਸਥਿਤੀ ਠੀਕ ਘੰਟੇ ਉੱਤੇ ਜਾਂ ਅਗਲੇ ਘੰਟੇ ਵਿੱਚ ਪੈ ਜਾਂਦੀ ਹੈ।"),
        what, perRound === 1 ? L("once", "एक बार", "ਇੱਕ ਵਾਰ") : L("twice", "दो बार", "ਦੋ ਵਾਰ"),
      ),
      L("So list the times hour by hour:", "इसलिए घंटे-दर-घंटे समय लिखें:", "ਇਸ ਲਈ ਘੰਟੇ-ਦਰ-ਘੰਟੇ ਸਮੇਂ ਲਿਖੋ:"),
      ...[...new Map(times.map((x) => [x.key(), x])).values()].sort((x, y) => x.cmp(y)).map((x, i) => {
        const { h, m } = splitMinutes(x);
        return fill(L("{0}. {1}", "{0}. {1}", "{0}. {1}"), i + 1, dialTime(h, m, true).t);
      }),
      fill(L("Count = {0}.", "गिनती = {0}।", "ਗਿਣਤੀ = {0}।"), n),
    ],
  };
}

const f008Between: Form = { id: "CLK2_COUNT_BETWEEN_TIMES", ql: "CLK-QL-008", diff: "Medium", title: "How many times between two times the hands are together, opposite, at right angles or in a line", build: (r) => countBetween(r, false) };
const f008Angle: Form = { id: "CLK2_COUNT_ANGLE_BETWEEN_TIMES", ql: "CLK-QL-008", diff: "Hard", title: "How many times between two times the hands make a given angle", build: (r) => countBetween(r, true) };

/* ------------------------------------------------------------------ */
/* CLK-QL-009 The n-th time                                            */
/* ------------------------------------------------------------------ */

function nthEvent(r: Rng, kind: "first" | "nth" | "nthFromHour"): Built | null {
  const type = r.pick(["together", "opposite", "right"] as const);
  const startH = kind === "nthFromHour" ? r.int(1, 10) : 12;
  const n = kind === "first" ? 1 : r.int(2, kind === "nth" ? 5 : 4);
  const from = F((startH % 12) * 60);
  const times = eventTimes(EVENT[type].theta[0]!, from, from.add(720)).filter((x) => x.cmp(from) > 0);
  const t = times[n - 1];
  if (!t) return null;
  const { h, m } = splitMinutes(t);
  if (m.isInt()) return null;
  const prev = times[n - 2] ?? times[n];
  const next = times[n];
  const ord = ordTimes(n);
  const gap = type === "right" ? F(360, 11) : F(720, 11);
  const startText = startH === 12 ? L("12 noon", "दोपहर 12 बजे", "ਦੁਪਹਿਰ 12 ਵਜੇ") : fill(L("{0} o'clock", "{0} बजे", "{0} ਵਜੇ"), startH);
  const firstLine =
    startH === 12
      ? fill(L("At 12 noon the hands are together.", "दोपहर 12 बजे सुइयाँ एक साथ होती हैं।", "ਦੁਪਹਿਰ 12 ਵਜੇ ਸੂਈਆਂ ਇਕੱਠੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।"))
      : fill(L("Start at {0} o'clock.", "{0} बजे से शुरू करें।", "{0} ਵਜੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।"), startH);
  return {
    params: { event: type, startHour: startH, n },
    stem: fill(
      L(
        "After {0}, at what time will the hands of a clock be {1} for the {2} time?",
        "{0} के बाद घड़ी की सुइयाँ {2} बार किस समय {1} होंगी?",
        "{0} ਤੋਂ ਬਾਅਦ ਘੜੀ ਦੀਆਂ ਸੂਈਆਂ {2} ਵਾਰ ਕਿਸ ਸਮੇਂ {1} ਹੋਣਗੀਆਂ?",
      ),
      startText, EVENT[type].be, ord,
    ),
    answer: dialTime(h, m, true),
    wrongs: [
      ...(prev ? [dialTime(splitMinutes(prev).h, splitMinutes(prev).m, true)] : []),
      ...(next ? [dialTime(splitMinutes(next).h, splitMinutes(next).m, true)] : []),
      dialTime(h, m.add(1), true),
      dialTime(h, m.sub(1).cmp(0) > 0 ? m.sub(1) : m.add(2), true),
      dialTime(h, F(m.floor()), true),
    ],
    steps: [
      firstLine,
      fill(
        L("The hands are {0} about once every {1} minutes. Work out each time with the formula, hour by hour, and list them in order:", "सुइयाँ लगभग हर {1} मिनट में एक बार {0} होती हैं। सूत्र से हर घंटे का समय निकालकर क्रम से लिखें:", "ਸੂਈਆਂ ਲਗਭਗ ਹਰ {1} ਮਿੰਟਾਂ ਵਿੱਚ ਇੱਕ ਵਾਰ {0} ਹੁੰਦੀਆਂ ਹਨ। ਸੂਤਰ ਨਾਲ ਹਰ ਘੰਟੇ ਦਾ ਸਮਾਂ ਕੱਢ ਕੇ ਕ੍ਰਮ ਨਾਲ ਲਿਖੋ:"),
        EVENT[type].be, gap.mixed(),
      ),
      ...times.slice(0, n).map((x, i) => {
        const s = splitMinutes(x);
        return fill(L("{0} time: {1}", "{0} बार: {1}", "{0} ਵਾਰ: {1}"), ordTimes(i + 1), dialTime(s.h, s.m, true).t);
      }),
    ],
  };
}

const f009First: Form = { id: "CLK2_FIRST_EVENT_AFTER_NOON", ql: "CLK-QL-009", diff: "Easy", title: "First time after 12 noon the hands are together, opposite or at right angles", build: (r) => nthEvent(r, "first") };
const f009Nth: Form = { id: "CLK2_NTH_EVENT_AFTER_NOON", ql: "CLK-QL-009", diff: "Medium", title: "n-th time after 12 noon", build: (r) => nthEvent(r, "nth") };
const f009NthHour: Form = { id: "CLK2_NTH_EVENT_AFTER_HOUR", ql: "CLK-QL-009", diff: "Hard", title: "n-th time after H o'clock", build: (r) => nthEvent(r, "nthFromHour") };

export const HAND_FORMS: Form[] = [
  f001HourInDuration, f001MinuteInDuration, f001HourBetween, f001TipDistance, f001TimeForTurn, f001HourBetweenOdd,
  f002SpacesToDegrees, f002SpacesAtTime, f002TimeForSpaces,
  f003Round, f003Plain, f003Reflex, f003AfterShift, f003Over,
  f004Whole, f004Frac, f004Straight,
  f005Whole, f005First, f005Second,
  f006Together, f006Opposite, f006Right,
  f007Repeat, f007FromTwelve, f007FromHour,
  f008Day, f008Between, f008Angle,
  f009First, f009Nth, f009NthHour,
];

void plain;
