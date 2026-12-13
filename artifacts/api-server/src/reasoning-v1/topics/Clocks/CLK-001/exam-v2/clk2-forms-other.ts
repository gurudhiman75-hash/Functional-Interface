/**
 * CLK-001 exam-v2 forms for striking clocks, mirror images, clock diagrams and
 * exchanged hands: CLK-QL-018 to CLK-QL-023.
 */

import { count, deg, dialHour, dialTime, dialTimeSec, F, Frac, minutes, seconds, smallerAngle, tri, wall, type Tri, type Val } from "./clk2-core";
import { fill, L, type Built, type Form } from "./clk2-form";
import { Rng } from "./clk2-core";

const pad2 = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* CLK-QL-018 Striking clock: gaps between strokes                     */
/* ------------------------------------------------------------------ */

const GAP_RULE = L(
  "When a clock strikes n times there are n − 1 gaps between the strokes; the time is counted from the first stroke to the last.",
  "घड़ी n बार बजे तो घंटियों के बीच n − 1 अंतराल होते हैं; समय पहली घंटी से आखिरी घंटी तक गिना जाता है।",
  "ਘੜੀ n ਵਾਰ ਵੱਜੇ ਤਾਂ ਘੰਟੀਆਂ ਵਿਚਕਾਰ n − 1 ਵਿੱਥਾਂ ਹੁੰਦੀਆਂ ਹਨ; ਸਮਾਂ ਪਹਿਲੀ ਘੰਟੀ ਤੋਂ ਆਖ਼ਰੀ ਘੰਟੀ ਤੱਕ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।",
);

const secVal = (v: Frac) => seconds(v);

const f018Gap: Form = {
  id: "CLK2_STRIKE_GAP_TO_DURATION",
  ql: "CLK-QL-018",
  diff: "Easy",
  title: "Time to strike n when the gap between strokes is given",
  build(r) {
    const g = r.int(2, 6);
    const n = r.int(5, 12);
    const t = g * (n - 1);
    return {
      params: { gap: g, strikes: n },
      stem: fill(
        L(
          "A clock leaves a gap of {0} seconds between two strokes. How long does it take to strike {1}?",
          "एक घड़ी दो घंटियों के बीच {0} सेकंड का अंतर रखती है। {1} बजाने में इसे कितना समय लगेगा?",
          "ਇੱਕ ਘੜੀ ਦੋ ਘੰਟੀਆਂ ਵਿਚਕਾਰ {0} ਸਕਿੰਟ ਦੀ ਵਿੱਥ ਰੱਖਦੀ ਹੈ। {1} ਵਜਾਉਣ ਵਿੱਚ ਇਸ ਨੂੰ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?",
        ),
        g, n,
      ),
      answer: secVal(F(t)),
      wrongs: [secVal(F(g * n)), secVal(F(g * (n + 1))), secVal(F(g * (n - 2))), secVal(F(t + 1)), secVal(F(t - 1))],
      steps: [GAP_RULE, fill(L("{0} strokes have {1} gaps: {1} × {2} = {3} seconds.", "{0} घंटियों में {1} अंतराल: {1} × {2} = {3} सेकंड।", "{0} ਘੰਟੀਆਂ ਵਿੱਚ {1} ਵਿੱਥਾਂ: {1} × {2} = {3} ਸਕਿੰਟ।"), n, n - 1, g, t)],
    };
  },
};

const f018Transfer: Form = {
  id: "CLK2_STRIKE_TRANSFER",
  ql: "CLK-QL-018",
  diff: "Medium",
  title: "Time to strike b from the time taken to strike a",
  build(r) {
    const a = r.int(3, 8);
    const g = F(r.pick([1, 2, 3, 4, 5]));
    const t = g.mul(a - 1);
    const b = r.int(a + 2, 12);
    const ans = g.mul(b - 1);
    return {
      params: { a, seconds: t.key(), b },
      stem: fill(
        L(
          "A clock takes {0} seconds to strike {1}. How long will it take to strike {2}?",
          "एक घड़ी {1} बजाने में {0} सेकंड लेती है। {2} बजाने में यह कितना समय लेगी?",
          "ਇੱਕ ਘੜੀ {1} ਵਜਾਉਣ ਵਿੱਚ {0} ਸਕਿੰਟ ਲੈਂਦੀ ਹੈ। {2} ਵਜਾਉਣ ਵਿੱਚ ਇਹ ਕਿੰਨਾ ਸਮਾਂ ਲਵੇਗੀ?",
        ),
        t.mixed(), a, b,
      ),
      answer: secVal(ans),
      wrongs: [secVal(t.mul(b).div(a)), secVal(g.mul(b)), secVal(t.mul(b - 1).div(a)), secVal(ans.add(g)), secVal(ans.sub(1))],
      steps: [
        GAP_RULE,
        fill(L("{0} strokes have {1} gaps, so one gap = {2} ÷ {1} = {3} seconds.", "{0} घंटियों में {1} अंतराल हैं, इसलिए एक अंतराल = {2} ÷ {1} = {3} सेकंड।", "{0} ਘੰਟੀਆਂ ਵਿੱਚ {1} ਵਿੱਥਾਂ ਹਨ, ਇਸ ਲਈ ਇੱਕ ਵਿੱਥ = {2} ÷ {1} = {3} ਸਕਿੰਟ।"), a, a - 1, t.mixed(), g.mixed()),
        fill(L("{0} strokes have {1} gaps: {1} × {2} = {3} seconds.", "{0} घंटियों में {1} अंतराल: {1} × {2} = {3} सेकंड।", "{0} ਘੰਟੀਆਂ ਵਿੱਚ {1} ਵਿੱਥਾਂ: {1} × {2} = {3} ਸਕਿੰਟ।"), b, b - 1, g.mixed(), ans.mixed()),
      ],
    };
  },
};

const f018Fraction: Form = {
  id: "CLK2_STRIKE_TRANSFER_FRACTION",
  ql: "CLK-QL-018",
  diff: "Hard",
  title: "Time to strike b when one gap is a fraction of a second",
  build(r) {
    const a = r.int(4, 9);
    const t = r.int(3, 10);
    const g = F(t, a - 1);
    if (g.isInt()) return null;
    const b = r.int(a + 2, 12);
    const ans = g.mul(b - 1);
    return {
      params: { a, seconds: t, b },
      stem: fill(
        L(
          "A clock strikes {0} in {1} seconds. In how many seconds will it strike {2}?",
          "एक घड़ी {1} सेकंड में {0} बजाती है। यह {2} कितने सेकंड में बजाएगी?",
          "ਇੱਕ ਘੜੀ {1} ਸਕਿੰਟਾਂ ਵਿੱਚ {0} ਵਜਾਉਂਦੀ ਹੈ। ਇਹ {2} ਕਿੰਨੇ ਸਕਿੰਟਾਂ ਵਿੱਚ ਵਜਾਵੇਗੀ?",
        ),
        a, t, b,
      ),
      answer: secVal(ans),
      wrongs: [secVal(F(t * b, a)), secVal(g.mul(b)), secVal(F(t * (b - 1), a)), secVal(ans.add(g)), secVal(F(t * (b - 1), a - 2))],
      steps: [
        GAP_RULE,
        fill(L("One gap = {0} ÷ {1} = {2} seconds.", "एक अंतराल = {0} ÷ {1} = {2} सेकंड।", "ਇੱਕ ਵਿੱਥ = {0} ÷ {1} = {2} ਸਕਿੰਟ।"), t, a - 1, g.mixed()),
        fill(L("{0} strokes: {1} × {2} = {3} seconds.", "{0} घंटियाँ: {1} × {2} = {3} सेकंड।", "{0} ਘੰਟੀਆਂ: {1} × {2} = {3} ਸਕਿੰਟ।"), b, b - 1, g.mixed(), ans.mixed()),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-019 Total number of strokes                                  */
/* ------------------------------------------------------------------ */

const sum = (a: number, b: number) => ((a + b) * (b - a + 1)) / 2;
const STROKES = L("strokes", "बार", "ਵਾਰ");

const f019Day: Form = {
  id: "CLK2_STRIKES_IN_DAY",
  ql: "CLK-QL-019",
  diff: "Easy",
  title: "Total strokes in a day or in 12 hours",
  build(r) {
    const half = r.next() < 0.4;
    const ans = half ? 78 : 156;
    return {
      params: { hours: half ? 12 : 24 },
      stem: half
        ? L(
            "A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on up to 12 times at 12 o'clock. How many times does it strike in 12 hours?",
            "एक घड़ी 1 बजे एक बार, 2 बजे दो बार, और इसी तरह 12 बजे 12 बार बजती है। 12 घंटे में यह कुल कितनी बार बजती है?",
            "ਇੱਕ ਘੜੀ 1 ਵਜੇ ਇੱਕ ਵਾਰ, 2 ਵਜੇ ਦੋ ਵਾਰ, ਅਤੇ ਇਸੇ ਤਰ੍ਹਾਂ 12 ਵਜੇ 12 ਵਾਰ ਵੱਜਦੀ ਹੈ। 12 ਘੰਟਿਆਂ ਵਿੱਚ ਇਹ ਕੁੱਲ ਕਿੰਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ?",
          )
        : L(
            "A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on up to 12 times at 12 o'clock. How many times does it strike in a day (24 hours)?",
            "एक घड़ी 1 बजे एक बार, 2 बजे दो बार, और इसी तरह 12 बजे 12 बार बजती है। एक दिन (24 घंटे) में यह कुल कितनी बार बजती है?",
            "ਇੱਕ ਘੜੀ 1 ਵਜੇ ਇੱਕ ਵਾਰ, 2 ਵਜੇ ਦੋ ਵਾਰ, ਅਤੇ ਇਸੇ ਤਰ੍ਹਾਂ 12 ਵਜੇ 12 ਵਾਰ ਵੱਜਦੀ ਹੈ। ਇੱਕ ਦਿਨ (24 ਘੰਟਿਆਂ) ਵਿੱਚ ਇਹ ਕੁੱਲ ਕਿੰਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ?",
          ),
      answer: count(ans),
      wrongs: [count(half ? 156 : 78), count(half ? 66 : 300), count(half ? 144 : 288), count(half ? 90 : 180), count(half ? 77 : 155)],
      steps: [
        L("In 12 hours it strikes 1 + 2 + 3 + … + 12 = 12 × 13/2 = 78 times.", "12 घंटे में यह 1 + 2 + 3 + … + 12 = 12 × 13/2 = 78 बार बजती है।", "12 ਘੰਟਿਆਂ ਵਿੱਚ ਇਹ 1 + 2 + 3 + … + 12 = 12 × 13/2 = 78 ਵਾਰ ਵੱਜਦੀ ਹੈ।"),
        ...(half ? [] : [L("A day has two such 12-hour rounds: 2 × 78 = 156.", "एक दिन में ऐसे दो 12 घंटे होते हैं: 2 × 78 = 156।", "ਇੱਕ ਦਿਨ ਵਿੱਚ ਅਜਿਹੇ ਦੋ 12 ਘੰਟੇ ਹੁੰਦੇ ਹਨ: 2 × 78 = 156।")]),
      ],
    };
  },
};

const f019Range: Form = {
  id: "CLK2_STRIKES_IN_RANGE",
  ql: "CLK-QL-019",
  diff: "Medium",
  title: "Strokes from one hour to another, both included",
  build(r) {
    const a = r.int(1, 7);
    const b = r.int(a + 3, 12);
    const pm = r.next() < 0.5;
    const ans = sum(a, b);
    if (b === 12 && pm) return null;
    const A = wall((a + (pm ? 12 : 0)) * 3600);
    const B = wall(b === 12 ? 12 * 3600 : (b + (pm ? 12 : 0)) * 3600);
    return {
      params: { from: a, to: b },
      stem: fill(
        L(
          "A clock strikes as many times as the hour (once at 1 o'clock, twice at 2 o'clock, and so on). How many times does it strike from {0} to {1}, both included?",
          "एक घड़ी उतनी बार बजती है जितने बजे हों (1 बजे एक बार, 2 बजे दो बार, आदि)। {0} से {1} तक (दोनों सहित) यह कितनी बार बजती है?",
          "ਇੱਕ ਘੜੀ ਓਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ ਜਿੰਨੇ ਵਜੇ ਹੋਣ (1 ਵਜੇ ਇੱਕ ਵਾਰ, 2 ਵਜੇ ਦੋ ਵਾਰ, ਆਦਿ)। {0} ਤੋਂ {1} ਤੱਕ (ਦੋਵੇਂ ਸ਼ਾਮਲ) ਇਹ ਕਿੰਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ?",
        ),
        A.t, B.t,
      ),
      answer: count(ans),
      wrongs: [count(sum(a + 1, b)), count(sum(a, b - 1)), count(sum(a + 1, b - 1)), count(b - a + 1), count(ans + b)],
      steps: [
        fill(L("Add the strokes for each hour: {0}.", "हर घंटे की घंटियाँ जोड़ें: {0}।", "ਹਰ ਘੰਟੇ ਦੀਆਂ ਘੰਟੀਆਂ ਜੋੜੋ: {0}।"), Array.from({ length: b - a + 1 }, (_, i) => a + i).join(" + ")),
        fill(L("Total = {0}.", "कुल = {0}।", "ਕੁੱਲ = {0}।"), ans),
      ],
    };
  },
};

const f019Half: Form = {
  id: "CLK2_STRIKES_WITH_HALF_HOURS",
  ql: "CLK-QL-019",
  diff: "Hard",
  title: "Strokes when the clock also strikes once at every half hour",
  build(r) {
    const whole = r.next() < 0.4;
    if (whole) {
      return {
        params: { hours: 24, halfHours: true },
        stem: L(
          "A clock strikes the hour (once at 1 o'clock, twice at 2 o'clock, and so on) and strikes once at every half hour. How many times does it strike in a day (24 hours)?",
          "एक घड़ी हर घंटे पर उतनी बार बजती है जितने बजे हों (1 बजे एक बार, 2 बजे दो बार, आदि) और हर आधे घंटे पर एक बार बजती है। एक दिन (24 घंटे) में यह कुल कितनी बार बजती है?",
          "ਇੱਕ ਘੜੀ ਹਰ ਘੰਟੇ ਉੱਤੇ ਓਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ ਜਿੰਨੇ ਵਜੇ ਹੋਣ (1 ਵਜੇ ਇੱਕ ਵਾਰ, 2 ਵਜੇ ਦੋ ਵਾਰ, ਆਦਿ) ਅਤੇ ਹਰ ਅੱਧੇ ਘੰਟੇ ਉੱਤੇ ਇੱਕ ਵਾਰ ਵੱਜਦੀ ਹੈ। ਇੱਕ ਦਿਨ (24 ਘੰਟਿਆਂ) ਵਿੱਚ ਇਹ ਕੁੱਲ ਕਿੰਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ?",
        ),
        answer: count(180),
        wrongs: [count(156), count(90), count(168), count(204), count(179)],
        steps: [
          L("Hour strokes in 24 hours: 2 × (1 + 2 + … + 12) = 2 × 78 = 156.", "24 घंटे में घंटे वाली घंटियाँ: 2 × (1 + 2 + … + 12) = 2 × 78 = 156।", "24 ਘੰਟਿਆਂ ਵਿੱਚ ਘੰਟੇ ਵਾਲੀਆਂ ਘੰਟੀਆਂ: 2 × (1 + 2 + … + 12) = 2 × 78 = 156।"),
          L("Half-hour strokes: one in each of the 24 hours = 24.", "आधे घंटे वाली घंटियाँ: 24 घंटों में से हर एक में एक = 24।", "ਅੱਧੇ ਘੰਟੇ ਵਾਲੀਆਂ ਘੰਟੀਆਂ: 24 ਘੰਟਿਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਵਿੱਚ ਇੱਕ = 24।"),
          L("Total = 156 + 24 = 180.", "कुल = 156 + 24 = 180।", "ਕੁੱਲ = 156 + 24 = 180।"),
        ],
      };
    }
    const a = r.int(1, 6);
    const b = r.int(a + 3, 11);
    const pm = r.next() < 0.5;
    const hourStrokes = sum(a, b);
    const halves = b - a;
    const ans = hourStrokes + halves;
    const A = wall((a + (pm ? 12 : 0)) * 3600);
    const B = wall((b + (pm ? 12 : 0)) * 3600);
    return {
      params: { from: a, to: b, halfHours: true },
      stem: fill(
        L(
          "A clock strikes the hour (once at 1 o'clock, twice at 2 o'clock, and so on) and strikes once at every half hour. How many times does it strike from {0} to {1}, both included?",
          "एक घड़ी हर घंटे पर उतनी बार बजती है जितने बजे हों (1 बजे एक बार, 2 बजे दो बार, आदि) और हर आधे घंटे पर एक बार बजती है। {0} से {1} तक (दोनों सहित) यह कितनी बार बजती है?",
          "ਇੱਕ ਘੜੀ ਹਰ ਘੰਟੇ ਉੱਤੇ ਓਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ ਜਿੰਨੇ ਵਜੇ ਹੋਣ (1 ਵਜੇ ਇੱਕ ਵਾਰ, 2 ਵਜੇ ਦੋ ਵਾਰ, ਆਦਿ) ਅਤੇ ਹਰ ਅੱਧੇ ਘੰਟੇ ਉੱਤੇ ਇੱਕ ਵਾਰ ਵੱਜਦੀ ਹੈ। {0} ਤੋਂ {1} ਤੱਕ (ਦੋਵੇਂ ਸ਼ਾਮਲ) ਇਹ ਕਿੰਨੀ ਵਾਰ ਵੱਜਦੀ ਹੈ?",
        ),
        A.t, B.t,
      ),
      answer: count(ans),
      wrongs: [count(hourStrokes), count(hourStrokes + halves + 1), count(hourStrokes + halves - 1), count(sum(a + 1, b) + halves), count(hourStrokes + 2 * halves)],
      steps: [
        fill(L("Hour strokes: {0} = {1}.", "घंटे वाली घंटियाँ: {0} = {1}।", "ਘੰਟੇ ਵਾਲੀਆਂ ਘੰਟੀਆਂ: {0} = {1}।"), Array.from({ length: b - a + 1 }, (_, i) => a + i).join(" + "), hourStrokes),
        fill(
          L("Half-hour strokes come at {0}:30 up to {1}:30, which is {2} strokes.", "आधे घंटे वाली घंटियाँ {0}:30 से {1}:30 तक आती हैं, यानी {2}।", "ਅੱਧੇ ਘੰਟੇ ਵਾਲੀਆਂ ਘੰਟੀਆਂ {0}:30 ਤੋਂ {1}:30 ਤੱਕ ਆਉਂਦੀਆਂ ਹਨ, ਭਾਵ {2}।"),
          a, b - 1, halves,
        ),
        fill(L("Total = {0} + {1} = {2}.", "कुल = {0} + {1} = {2}।", "ਕੁੱਲ = {0} + {1} = {2}।"), hourStrokes, halves, ans),
      ],
    };
  },
};
void STROKES;

/* ------------------------------------------------------------------ */
/* CLK-QL-020 Mirror image of a clock                                  */
/* ------------------------------------------------------------------ */

const MIRROR_RULE = L(
  "For a mirror placed beside the clock (on its right or left), mirror time = 11:60 − actual time.",
  "घड़ी के दाएँ या बाएँ रखे दर्पण में, दर्पण का समय = 11:60 − वास्तविक समय।",
  "ਘੜੀ ਦੇ ਸੱਜੇ ਜਾਂ ਖੱਬੇ ਰੱਖੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ, ਸ਼ੀਸ਼ੇ ਦਾ ਸਮਾਂ = 11:60 − ਅਸਲ ਸਮਾਂ।",
);

function hm(totalMin: number): { h: number; m: number } {
  const t = ((totalMin % 720) + 720) % 720;
  return { h: dialHour(Math.floor(t / 60)), m: t % 60 };
}
const dt = (totalMin: number) => {
  const { h, m } = hm(totalMin);
  return dialTime(h, F(m));
};

/** Typical slips: an hour off either way, only the hour flipped, only the minutes flipped. */
function mirrorWrongs(h: number, m: number, right: number): Val[] {
  const wrap = (x: number) => dt(((x % 720) + 720) % 720);
  return [
    wrap(right + 60),
    wrap(right - 60),
    wrap(((12 - h) % 12) * 60 + m),
    wrap(((11 - h + 12) % 12) * 60 + m),
    wrap((h % 12) * 60 + (60 - m)),
  ];
}

function mirrorMinutes(r: Rng): Built | null {
  const h = r.int(1, 12);
  const m = r.int(1, 59);
  if (m === 30) return null;
  const actual = (h % 12) * 60 + m;
  const mirror = 720 - actual;
  return {
    params: { hour: h, minute: m },
    stem: fill(
      L(
        "A clock shows {0}. What time does its mirror image show? (The mirror stands beside the clock.)",
        "एक घड़ी {0} दिखा रही है। इसके दर्पण प्रतिबिंब में कौन-सा समय दिखेगा? (दर्पण घड़ी के बगल में रखा है।)",
        "ਇੱਕ ਘੜੀ {0} ਦਿਖਾ ਰਹੀ ਹੈ। ਇਸ ਦੇ ਸ਼ੀਸ਼ੇ ਵਿਚਲੇ ਅਕਸ ਵਿੱਚ ਕਿਹੜਾ ਸਮਾਂ ਦਿਸੇਗਾ? (ਸ਼ੀਸ਼ਾ ਘੜੀ ਦੇ ਨਾਲ ਪਾਸੇ ਰੱਖਿਆ ਹੈ।)",
      ),
      `${h}:${pad2(m)}`,
    ),
    answer: dt(mirror),
    wrongs: mirrorWrongs(h, m, mirror),
    steps: [
      MIRROR_RULE,
      fill(L("11:60 − {0} = {1}.", "11:60 − {0} = {1}।", "11:60 − {0} = {1}।"), `${h}:${pad2(m)}`, dt(mirror).t),
    ],
  };
}

const f020Mirror: Form = { id: "CLK2_MIRROR_TIME", ql: "CLK-QL-020", diff: "Easy", title: "Mirror image of a clock time", build: mirrorMinutes };

const f020Actual: Form = {
  id: "CLK2_ACTUAL_FROM_MIRROR",
  ql: "CLK-QL-020",
  diff: "Medium",
  title: "Actual time from the mirror image",
  build(r) {
    const h = r.int(1, 12);
    const m = r.int(1, 59);
    if (m === 30) return null;
    const seen = (h % 12) * 60 + m;
    const actual = 720 - seen;
    return {
      params: { hour: h, minute: m },
      stem: fill(
        L(
          "In a mirror placed beside a clock, the clock appears to show {0}. What is the actual time?",
          "घड़ी के बगल में रखे दर्पण में घड़ी {0} दिखाती प्रतीत होती है। वास्तविक समय क्या है?",
          "ਘੜੀ ਦੇ ਨਾਲ ਪਾਸੇ ਰੱਖੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਘੜੀ {0} ਦਿਖਾਉਂਦੀ ਲੱਗਦੀ ਹੈ। ਅਸਲ ਸਮਾਂ ਕੀ ਹੈ?",
        ),
        `${h}:${pad2(m)}`,
      ),
      answer: dt(actual),
      wrongs: mirrorWrongs(h, m, actual),
      steps: [
        MIRROR_RULE,
        L("The rule works both ways, so actual time = 11:60 − mirror time.", "यह नियम दोनों ओर काम करता है, इसलिए वास्तविक समय = 11:60 − दर्पण का समय।", "ਇਹ ਨਿਯਮ ਦੋਵੇਂ ਪਾਸੇ ਕੰਮ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਅਸਲ ਸਮਾਂ = 11:60 − ਸ਼ੀਸ਼ੇ ਦਾ ਸਮਾਂ।"),
        fill(L("11:60 − {0} = {1}.", "11:60 − {0} = {1}।", "11:60 − {0} = {1}।"), `${h}:${pad2(m)}`, dt(actual).t),
      ],
    };
  },
};

const f020Seconds: Form = {
  id: "CLK2_MIRROR_TIME_SECONDS",
  ql: "CLK-QL-020",
  diff: "Hard",
  title: "Mirror image of a time with seconds",
  build(r) {
    const h = r.int(1, 12);
    const m = r.int(1, 58);
    const s = r.int(1, 59);
    const actual = ((h % 12) * 60 + m) * 60 + s;
    const mirror = 43200 - actual;
    return {
      params: { hour: h, minute: m, second: s },
      stem: fill(
        L(
          "A clock with a second hand shows {0}. What time does its mirror image show? (The mirror stands beside the clock.)",
          "सेकंड की सुई वाली एक घड़ी {0} दिखा रही है। इसके दर्पण प्रतिबिंब में कौन-सा समय दिखेगा? (दर्पण घड़ी के बगल में रखा है।)",
          "ਸਕਿੰਟ ਵਾਲੀ ਸੂਈ ਵਾਲੀ ਇੱਕ ਘੜੀ {0} ਦਿਖਾ ਰਹੀ ਹੈ। ਇਸ ਦੇ ਸ਼ੀਸ਼ੇ ਵਿਚਲੇ ਅਕਸ ਵਿੱਚ ਕਿਹੜਾ ਸਮਾਂ ਦਿਸੇਗਾ? (ਸ਼ੀਸ਼ਾ ਘੜੀ ਦੇ ਨਾਲ ਪਾਸੇ ਰੱਖਿਆ ਹੈ।)",
        ),
        dialTimeSec(actual).t,
      ),
      answer: dialTimeSec(mirror),
      wrongs: [dialTimeSec(mirror + 60), dialTimeSec(mirror - 60), dialTimeSec(mirror + 3600), dialTimeSec((720 * 60 - (actual - s)) + s), dialTimeSec(mirror - 3600)],
      steps: [
        L("With seconds, mirror time = 11:59:60 − actual time.", "सेकंड के साथ, दर्पण का समय = 11:59:60 − वास्तविक समय।", "ਸਕਿੰਟਾਂ ਨਾਲ, ਸ਼ੀਸ਼ੇ ਦਾ ਸਮਾਂ = 11:59:60 − ਅਸਲ ਸਮਾਂ।"),
        fill(L("11:59:60 − {0} = {1}.", "11:59:60 − {0} = {1}।", "11:59:60 − {0} = {1}।"), dialTimeSec(actual).t, dialTimeSec(mirror).t),
      ],
    };
  },
};

/* ------------------------------------------------------------------ */
/* CLK-QL-021 Reading a clock diagram                                  */
/* ------------------------------------------------------------------ */

const LOOK = L("Look at the clock in the figure.", "चित्र में दी गई घड़ी को देखिए।", "ਚਿੱਤਰ ਵਿੱਚ ਦਿੱਤੀ ਘੜੀ ਨੂੰ ਵੇਖੋ।");

function readSteps(h: number, m: number): Tri[] {
  return [
    fill(
      L("The short hour hand is just past {0}, so the hour is {0}.", "छोटी घंटे की सुई {0} से थोड़ा आगे है, इसलिए घंटा {0} है।", "ਛੋਟੀ ਘੰਟੇ ਵਾਲੀ ਸੂਈ {0} ਤੋਂ ਥੋੜ੍ਹਾ ਅੱਗੇ ਹੈ, ਇਸ ਲਈ ਘੰਟਾ {0} ਹੈ।"),
      h,
    ),
    fill(
      L("The long minute hand is on mark {0} of the 60 minute marks, so the minutes are {0}.", "लंबी मिनट की सुई 60 मिनट-निशानों में से निशान {0} पर है, इसलिए मिनट {0} हैं।", "ਲੰਬੀ ਮਿੰਟ ਵਾਲੀ ਸੂਈ 60 ਮਿੰਟ-ਨਿਸ਼ਾਨਾਂ ਵਿੱਚੋਂ ਨਿਸ਼ਾਨ {0} ਉੱਤੇ ਹੈ, ਇਸ ਲਈ ਮਿੰਟ {0} ਹਨ।"),
      m,
    ),
  ];
}

function readDiagram(r: Rng, kind: "five" | "any" | "after"): Built | null {
  const h = r.int(1, 12);
  const m = kind === "five" ? 5 * r.int(1, 11) : r.int(1, 59);
  if (kind !== "five" && m % 5 === 0) return null;
  const now = (h % 12) * 60 + m;
  // Reading the hands the other way round: minute hand read as the hour.
  const swappedHour = Math.floor(m / 5) || 12;
  const swappedMin = 5 * (h % 12);
  const swapped = (swappedHour % 12) * 60 + swappedMin;
  if (kind === "after") {
    const add = 5 * r.int(5, 30);
    const later = now + add;
    return {
      params: { hour: h, minute: m, add },
      stem: fill(
        L(
          "{0} What time will it show {1} later?",
          "{0} यह {1} बाद क्या समय दिखाएगी?",
          "{0} ਇਹ {1} ਬਾਅਦ ਕੀ ਸਮਾਂ ਦਿਖਾਵੇਗੀ?",
        ),
        LOOK, minutesText(add),
      ),
      answer: dt(later),
      wrongs: [dt(later + 60), dt(later - 60), dt(now + add - 5), dt(swapped + add), dt(720 - later)],
      steps: [
        ...readSteps(h, m),
        fill(L("The clock shows {0}.", "घड़ी {0} दिखा रही है।", "ਘੜੀ {0} ਦਿਖਾ ਰਹੀ ਹੈ।"), dt(now).t),
        fill(L("{0} later it will show {1}.", "{0} बाद यह {1} दिखाएगी।", "{0} ਬਾਅਦ ਇਹ {1} ਦਿਖਾਵੇਗੀ।"), minutesText(add), dt(later).t),
      ],
      media: { hour: h, minute: m },
    };
  }
  return {
    params: { hour: h, minute: m },
    stem: fill(L("{0} What time does it show?", "{0} यह कौन-सा समय दिखा रही है?", "{0} ਇਹ ਕਿਹੜਾ ਸਮਾਂ ਦਿਖਾ ਰਹੀ ਹੈ?"), LOOK),
    answer: dt(now),
    wrongs: [dt(swapped), dt(now + 60), dt(now - 60), dt(720 - now), dt(now + 5), dt(now - 5)],
    steps: [...readSteps(h, m), fill(L("The time is {0}.", "समय {0} है।", "ਸਮਾਂ {0} ਹੈ।"), dt(now).t)],
    media: { hour: h, minute: m },
  };
}

function minutesText(total: number): Tri {
  const h = Math.floor(total / 60);
  const m = total % 60;
  const en = [h ? `${h} ${h === 1 ? "hour" : "hours"}` : "", m ? `${m} minutes` : ""].filter(Boolean).join(" ");
  const hi = [h ? `${h} ${h === 1 ? "घंटा" : "घंटे"}` : "", m ? `${m} मिनट` : ""].filter(Boolean).join(" ");
  const pa = [h ? `${h} ${h === 1 ? "ਘੰਟਾ" : "ਘੰਟੇ"}` : "", m ? `${m} ਮਿੰਟ` : ""].filter(Boolean).join(" ");
  return tri(en, hi, pa);
}

const f021Five: Form = { id: "CLK2_READ_DIAGRAM_FIVE", ql: "CLK-QL-021", diff: "Easy", title: "Read the time from a clock figure (5-minute marks)", build: (r) => readDiagram(r, "five") };
const f021Any: Form = { id: "CLK2_READ_DIAGRAM", ql: "CLK-QL-021", diff: "Medium", title: "Read the time from a clock figure", build: (r) => readDiagram(r, "any") };
const f021After: Form = { id: "CLK2_READ_DIAGRAM_LATER", ql: "CLK-QL-021", diff: "Hard", title: "Time shown by a clock figure after some minutes", build: (r) => readDiagram(r, "after") };

/* ------------------------------------------------------------------ */
/* CLK-QL-022 Angle in a clock diagram                                 */
/* ------------------------------------------------------------------ */

function diagramAngle(r: Rng, kind: "five" | "any" | "reflex"): Built | null {
  const h = r.int(1, 12);
  const m = kind === "five" ? 5 * r.int(1, 11) : r.int(1, 59);
  if (kind !== "five" && m % 5 === 0) return null;
  const small = smallerAngle(h, F(m));
  if (small.eq(0) || small.eq(180)) return null;
  const H = dialHour(h) % 12;
  const raw = F(30 * H).sub(F(11 * m, 2)).abs();
  const reflex = F(360).sub(small);
  const answer = kind === "reflex" ? reflex : small;
  const naive = F(Math.abs(30 * H - 6 * m));
  return {
    params: { hour: h, minute: m, reflex: kind === "reflex" },
    stem: fill(
      kind === "reflex"
        ? L("{0} What is the reflex (larger) angle between its hands?", "{0} इसकी सुइयों के बीच प्रतिवर्ती (बड़ा) कोण कितना है?", "{0} ਇਸ ਦੀਆਂ ਸੂਈਆਂ ਵਿਚਕਾਰ ਰਿਫ਼ਲੈਕਸ (ਵੱਡਾ) ਕੋਣ ਕਿੰਨਾ ਹੈ?")
        : L("{0} What is the smaller angle between its hands?", "{0} इसकी सुइयों के बीच छोटा कोण कितना है?", "{0} ਇਸ ਦੀਆਂ ਸੂਈਆਂ ਵਿਚਕਾਰ ਛੋਟਾ ਕੋਣ ਕਿੰਨਾ ਹੈ?"),
      LOOK,
    ),
    answer: deg(answer),
    wrongs: [
      deg(kind === "reflex" ? small : reflex),
      deg(naive.cmp(180) > 0 ? F(360).sub(naive) : naive),
      deg(answer.add(15)),
      deg(answer.sub(15)),
      deg(answer.add(F(m, 2)).cmp(360) < 0 ? answer.add(F(m, 2)) : answer.sub(30)),
    ],
    steps: [
      ...readSteps(h, m),
      fill(L("So the clock shows {0}.", "इसलिए घड़ी {0} दिखा रही है।", "ਇਸ ਲਈ ਘੜੀ {0} ਦਿਖਾ ਰਹੀ ਹੈ।"), `${dialHour(h)}:${pad2(m)}`),
      L("Angle = |30H − (11/2)M|.", "कोण = |30H − (11/2)M|।", "ਕੋਣ = |30H − (11/2)M|।"),
      ...(H === 0 ? [L("In the formula 12 o'clock counts as H = 0.", "सूत्र में 12 बजे को H = 0 लेते हैं।", "ਸੂਤਰ ਵਿੱਚ 12 ਵਜੇ ਨੂੰ H = 0 ਲੈਂਦੇ ਹਾਂ।")] : []),
      fill(L("|30 × {0} − (11/2) × {1}| = {2}°.", "|30 × {0} − (11/2) × {1}| = {2}°।", "|30 × {0} − (11/2) × {1}| = {2}°।"), H, m, raw.mixed()),
      ...(raw.cmp(180) > 0
        ? [fill(L("This is more than 180°, so the smaller angle is 360° − {0}° = {1}°.", "यह 180° से अधिक है, इसलिए छोटा कोण = 360° − {0}° = {1}°।", "ਇਹ 180° ਤੋਂ ਵੱਧ ਹੈ, ਇਸ ਲਈ ਛੋਟਾ ਕੋਣ = 360° − {0}° = {1}°।"), raw.mixed(), small.mixed())]
        : []),
      ...(kind === "reflex"
        ? [fill(L("Reflex angle = 360° − {0}° = {1}°.", "प्रतिवर्ती कोण = 360° − {0}° = {1}°।", "ਰਿਫ਼ਲੈਕਸ ਕੋਣ = 360° − {0}° = {1}°।"), small.mixed(), reflex.mixed())]
        : []),
    ],
    media: { hour: h, minute: m },
  };
}

const f022Five: Form = { id: "CLK2_DIAGRAM_ANGLE_FIVE", ql: "CLK-QL-022", diff: "Easy", title: "Angle between the hands in a clock figure (5-minute marks)", build: (r) => diagramAngle(r, "five") };
const f022Any: Form = { id: "CLK2_DIAGRAM_ANGLE", ql: "CLK-QL-022", diff: "Medium", title: "Angle between the hands in a clock figure", build: (r) => diagramAngle(r, "any") };
const f022Reflex: Form = { id: "CLK2_DIAGRAM_REFLEX_ANGLE", ql: "CLK-QL-022", diff: "Hard", title: "Reflex angle in a clock figure", build: (r) => diagramAngle(r, "reflex") };

/* ------------------------------------------------------------------ */
/* CLK-QL-023 Hour and minute hands exchange places                    */
/* ------------------------------------------------------------------ */

const AWAY = F(720, 13);

const SWAP_STORY = L(
  "A man went out between {0} and {1} o'clock and came back within an hour. When he came back, the hour hand and the minute hand had exchanged places.",
  "एक व्यक्ति {0} और {1} बजे के बीच बाहर गया और एक घंटे के अंदर लौट आया। लौटने पर उसने देखा कि घंटे की सुई और मिनट की सुई ने आपस में जगह बदल ली है।",
  "ਇੱਕ ਆਦਮੀ {0} ਅਤੇ {1} ਵਜੇ ਵਿਚਕਾਰ ਬਾਹਰ ਗਿਆ ਅਤੇ ਇੱਕ ਘੰਟੇ ਦੇ ਅੰਦਰ ਵਾਪਸ ਆ ਗਿਆ। ਵਾਪਸ ਆਉਣ ਉੱਤੇ ਉਸ ਨੇ ਵੇਖਿਆ ਕਿ ਘੰਟੇ ਵਾਲੀ ਸੂਈ ਅਤੇ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਨੇ ਆਪਸ ਵਿੱਚ ਥਾਂ ਬਦਲ ਲਈ ਹੈ।",
);

const SWAP_SUM = L(
  "Together the two hands have turned exactly one full round (360°). The minute hand turns 6° and the hour hand 1/2° each minute, 13/2° in all.",
  "दोनों सुइयों ने मिलकर ठीक एक पूरा चक्कर (360°) घूमा है। हर मिनट मिनट की सुई 6° और घंटे की सुई 1/2° घूमती है, कुल 13/2°।",
  "ਦੋਹਾਂ ਸੂਈਆਂ ਨੇ ਮਿਲ ਕੇ ਠੀਕ ਇੱਕ ਪੂਰਾ ਗੇੜਾ (360°) ਘੁੰਮਿਆ ਹੈ। ਹਰ ਮਿੰਟ ਮਿੰਟ ਵਾਲੀ ਸੂਈ 6° ਅਤੇ ਘੰਟੇ ਵਾਲੀ ਸੂਈ 1/2° ਘੁੰਮਦੀ ਹੈ, ਕੁੱਲ 13/2°।",
);

const SWAP_TIME = L("Time away = 360 ÷ 13/2 = 720/13 = 55 5/13 minutes.", "बाहर रहने का समय = 360 ÷ 13/2 = 720/13 = 55 5/13 मिनट।", "ਬਾਹਰ ਰਹਿਣ ਦਾ ਸਮਾਂ = 360 ÷ 13/2 = 720/13 = 55 5/13 ਮਿੰਟ।");

function leaveMinute(h: number): Frac {
  return F(780 * h + 720, 143);
}

const f023Away: Form = {
  id: "CLK2_EXCHANGE_TIME_AWAY",
  ql: "CLK-QL-023",
  diff: "Medium",
  title: "How long the man was away when the hands exchanged places",
  build(r) {
    const h = r.int(1, 10);
    return {
      params: { hour: h },
      stem: fill(
        L("{0} How long was he away?", "{0} वह कितनी देर बाहर रहा?", "{0} ਉਹ ਕਿੰਨੀ ਦੇਰ ਬਾਹਰ ਰਿਹਾ?"),
        fill(SWAP_STORY, h, h + 1),
      ),
      answer: minutes(AWAY),
      wrongs: [minutes(F(720, 11)), minutes(F(360, 13)), minutes(F(60)), minutes(F(55)), minutes(F(720, 12))],
      steps: [SWAP_SUM, SWAP_TIME],
    };
  },
};

function exchangeTime(r: Rng, which: "leave" | "return"): Built | null {
  const h = r.int(1, 10);
  const x = leaveMinute(h);
  const y = F(5 * h).add(x.div(12)); // minutes past h + 1 on return
  if (y.cmp(60) >= 0) return null;
  const naiveX = F(60 * h, 11); // minute hand on the hour hand's start
  const stem = which === "leave"
    ? L("{0} At what time did he go out?", "{0} वह किस समय बाहर गया?", "{0} ਉਹ ਕਿਸ ਸਮੇਂ ਬਾਹਰ ਗਿਆ?")
    : L("{0} At what time did he come back?", "{0} वह किस समय लौटा?", "{0} ਉਹ ਕਿਸ ਸਮੇਂ ਵਾਪਸ ਆਇਆ?");
  const answer = which === "leave" ? dialTime(h, x, true) : dialTime(h + 1, y, true);
  const wrongs = which === "leave"
    ? [dialTime(h + 1, y, true), dialTime(h, naiveX, true), dialTime(h, x.add(1), true), dialTime(h, x.sub(1), true), dialTime(h, F(5 * h + 5), true)]
    : [dialTime(h, x, true), dialTime(h + 1, y.add(1), true), dialTime(h + 1, y.sub(1), true), dialTime(h + 1, x.add(AWAY).sub(60).add(F(5, 13)), true), dialTime(h + 1, F(5 * h), true)];
  return {
    params: { hour: h, which },
    stem: fill(stem, fill(SWAP_STORY, h, h + 1)),
    answer,
    wrongs,
    steps: [
      SWAP_SUM,
      SWAP_TIME,
      fill(
        L(
          "Let him leave M minutes after {0}. In 720/13 minutes the hour hand moves 360/13°, from 30 × {0} + M/2 to the minute hand's old place 6M.",
          "मान लें वह {0} बजे के M मिनट बाद गया। 720/13 मिनट में घंटे की सुई 360/13° चलकर 30 × {0} + M/2 से मिनट की सुई की पुरानी जगह 6M तक पहुँचती है।",
          "ਮੰਨ ਲਓ ਉਹ {0} ਵਜੇ ਤੋਂ M ਮਿੰਟ ਬਾਅਦ ਗਿਆ। 720/13 ਮਿੰਟਾਂ ਵਿੱਚ ਘੰਟੇ ਵਾਲੀ ਸੂਈ 360/13° ਚੱਲ ਕੇ 30 × {0} + M/2 ਤੋਂ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਦੀ ਪੁਰਾਣੀ ਥਾਂ 6M ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।",
        ),
        h,
      ),
      fill(
        L("So 6M − ({0} + M/2) = 360/13, which gives M = {1}.", "इसलिए 6M − ({0} + M/2) = 360/13, जिससे M = {1}।", "ਇਸ ਲਈ 6M − ({0} + M/2) = 360/13, ਜਿਸ ਤੋਂ M = {1}।"),
        30 * h, x.mixed(),
      ),
      fill(L("He went out at {0}.", "वह {0} पर बाहर गया।", "ਉਹ {0} ਉੱਤੇ ਬਾਹਰ ਗਿਆ।"), dialTime(h, x, true).t),
      ...(which === "return"
        ? [fill(L("Adding 55 5/13 minutes, he came back at {0}.", "55 5/13 मिनट जोड़ने पर, वह {0} पर लौटा।", "55 5/13 ਮਿੰਟ ਜੋੜਨ ਉੱਤੇ, ਉਹ {0} ਉੱਤੇ ਵਾਪਸ ਆਇਆ।"), dialTime(h + 1, y, true).t)]
        : []),
    ],
  };
}

const f023Leave: Form = { id: "CLK2_EXCHANGE_LEAVE_TIME", ql: "CLK-QL-023", diff: "Hard", title: "When the man went out (hands exchanged places)", build: (r) => exchangeTime(r, "leave") };
const f023Return: Form = { id: "CLK2_EXCHANGE_RETURN_TIME", ql: "CLK-QL-023", diff: "Hard", title: "When the man came back (hands exchanged places)", build: (r) => exchangeTime(r, "return") };

export const OTHER_FORMS: Form[] = [
  f018Gap, f018Transfer, f018Fraction,
  f019Day, f019Range, f019Half,
  f020Mirror, f020Actual, f020Seconds,
  f021Five, f021Any, f021After,
  f022Five, f022Any, f022Reflex,
  f023Away, f023Leave, f023Return,
];
