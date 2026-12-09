import { createHash } from "node:crypto";

/**
 * TMW-CP-015 — Exam-gap question types (TMW-QL-229..235).
 *
 * Added under the standing exam-gap policy: Time & Work patterns that SSC and
 * banking papers ask often but that the frozen TMW-CP-001..014 (QL-001..228)
 * do not own. The frozen 228-QL authority is untouched; this checkpoint is
 * generated natively in en / hi / pa with short exam-style stems, exam-style
 * distractors and step-by-step explanations built from the question's numbers.
 * Answers are re-derived independently in tmw-cp015-exam-gaps.test.ts.
 */
export const TMW_CP015_CHECKPOINT_ID = "TMW-CP-015" as const;
export const TMW_CP015_QL_IDS = Object.freeze([
  "TMW-QL-229", // together + one alone → other alone
  "TMW-QL-230", // "extra days" over together → together = √(a×b)
  "TMW-QL-231", // each worker's fraction of the work → together time
  "TMW-QL-232", // % more efficient + together → one alone
  "TMW-QL-233", // together for k days, one leaves, other finishes → one alone
  "TMW-QL-234", // two staged scenarios → one alone
  "TMW-QL-235", // wages when a helper joins → helper's share
] as const);
export type TmwCp015QlId = typeof TMW_CP015_QL_IDS[number];
export type TmwCp015Language = "en" | "hi" | "pa";
export type TmwCp015Difficulty = "Easy" | "Medium" | "Hard";

export const TMW_CP015_DIFFICULTY: Readonly<Record<TmwCp015QlId, TmwCp015Difficulty>> = Object.freeze({
  "TMW-QL-229": "Easy",
  "TMW-QL-230": "Hard",
  "TMW-QL-231": "Medium",
  "TMW-QL-232": "Medium",
  "TMW-QL-233": "Medium",
  "TMW-QL-234": "Hard",
  "TMW-QL-235": "Medium",
});

export const TMW_CP015_SOLVE_MODES: Readonly<Record<TmwCp015QlId, string>> = Object.freeze({
  "TMW-QL-229": "findOtherAloneTimeFromTogetherAndOneAlone",
  "TMW-QL-230": "findTogetherTimeFromExtraDaysOverTogether",
  "TMW-QL-231": "findTogetherTimeFromPartialWorkRecords",
  "TMW-QL-232": "findAloneTimeFromPercentEfficiencyAndTogetherTime",
  "TMW-QL-233": "findAloneTimeAfterPartnerLeaves",
  "TMW-QL-234": "findAloneTimeFromTwoStagedScenarios",
  "TMW-QL-235": "findHelperWageShare",
});

/* ---------------------------------------------------------------- helpers */

const seedOf = (text: string) => createHash("sha256").update(text).digest().readUInt32BE(0);
function rngOf(seed: number) {
  let a = seed >>> 0;
  return {
    next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    int(lo: number, hi: number) { return lo + Math.floor(this.next() * (hi - lo + 1)); },
    pick<T>(xs: readonly T[]): T { return xs[Math.floor(this.next() * xs.length)]!; },
  };
}
type Rng = ReturnType<typeof rngOf>;

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => { const g = gcd(n, d) || 1; const s = d < 0 ? -1 : 1; return { n: (s * n) / g, d: (s * d) / g }; };
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

/** whole numbers plain; fractions as \(\frac{}{}\) / mixed numbers, the chapter's style */
function F(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  const r = Math.abs(a.n) - Math.abs(w) * a.d;
  return w === 0 ? `\\(\\frac{${a.n}}{${a.d}}\\)` : `\\(${w}\\frac{${r}}{${a.d}}\\)`;
}
const rupees = (a: Fr) => `₹${F(a)}`;

const DAYS = { en: "days", hi: "दिन", pa: "ਦਿਨ" } as const;
const DAYS_IN = { en: "days", hi: "दिनों", pa: "ਦਿਨਾਂ" } as const;
const ONE_DAY = { en: "day", hi: "दिन", pa: "ਦਿਨ" } as const;

interface Built {
  stem: string;
  answer: Fr;
  answerText: string;
  distractors: Fr[];
  format: (x: Fr) => string;
  /** spacing for fallback distractors (₹ amounts move in bigger steps than days) */
  step?: number;
  lines: string[];
  parameters: Record<string, unknown>;
}

/* ------------------------------------------------------------- generators */

function q229(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  // units per day for A and B; total work L divides evenly
  for (;;) {
    const L = rng.pick([24, 30, 36, 40, 48, 60, 72, 84, 90, 120]);
    const ra = rng.int(1, 9), rb = rng.int(1, 9);
    if (ra === rb || L % ra || L % rb || L % (ra + rb)) continue;
    const a = L / ra, b = L / rb, T = L / (ra + rb);
    const dur = (x: Fr) => `${F(x)} ${DAYS[l]}`;
    return {
      stem: t(`A and B together can finish a piece of work in ${T} days. A alone can finish it in ${a} days. In how many days can B alone finish it?`,
        `A और B मिलकर किसी काम को ${T} दिनों में पूरा कर सकते हैं। A अकेले उसे ${a} दिनों में पूरा कर सकता है। B अकेले उसे कितने दिनों में पूरा करेगा?`,
        `A ਅਤੇ B ਮਿਲ ਕੇ ਕੋਈ ਕੰਮ ${T} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ। A ਇਕੱਲਾ ਉਸਨੂੰ ${a} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦਾ ਹੈ। B ਇਕੱਲਾ ਉਸਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`),
      answer: fr(b),
      answerText: dur(fr(b)),
      distractors: [fr(Math.abs(a - T)), fr(a + T), fr(2 * T), fr(a * T, a + T)],
      format: dur,
      parameters: { together: T, aloneA: a, aloneB: b, totalUnits: L },
      lines: [
        t(`Let the total work = LCM of ${T} and ${a} = ${L} units.`,
          `कुल काम = ${T} और ${a} का ल.स.प. = ${L} इकाई मान लें।`,
          `ਕੁੱਲ ਕੰਮ = ${T} ਅਤੇ ${a} ਦਾ ਲ.ਸ.ਵ. = ${L} ਇਕਾਈਆਂ ਮੰਨ ਲਓ।`),
        t(`A + B do ${L} ÷ ${T} = ${ra + rb} units a day; A alone does ${L} ÷ ${a} = ${ra} units a day.`,
          `A + B प्रति दिन ${L} ÷ ${T} = ${ra + rb} इकाई करते हैं; A अकेले प्रति दिन ${L} ÷ ${a} = ${ra} इकाई करता है।`,
          `A + B ਪ੍ਰਤੀ ਦਿਨ ${L} ÷ ${T} = ${ra + rb} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ; A ਇਕੱਲਾ ਪ੍ਰਤੀ ਦਿਨ ${L} ÷ ${a} = ${ra} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ।`),
        t(`So B does ${ra + rb} − ${ra} = ${rb} units a day, and B alone takes ${L} ÷ ${rb} = ${b} days.`,
          `इसलिए B प्रति दिन ${ra + rb} − ${ra} = ${rb} इकाई करता है, और B अकेले ${L} ÷ ${rb} = ${b} दिन लेगा।`,
          `ਇਸ ਲਈ B ਪ੍ਰਤੀ ਦਿਨ ${ra + rb} − ${ra} = ${rb} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਅਤੇ B ਇਕੱਲਾ ${L} ÷ ${rb} = ${b} ਦਿਨ ਲਵੇਗਾ।`),
      ],
    };
  }
}

function q230(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const T = rng.pick([4, 6, 8, 9, 10, 12, 15, 18, 20, 24]);
    const sq = T * T;
    const pairs: [number, number][] = [];
    for (let x = 1; x < T; x += 1) if (sq % x === 0) pairs.push([x, sq / x]);
    if (!pairs.length) continue;
    const [x, y] = rng.pick(pairs);
    const [a, b] = rng.next() < 0.5 ? [x, y] : [y, x];
    const dur = (v: Fr) => `${F(v)} ${DAYS[l]}`;
    return {
      stem: t(`Working alone, A takes ${a} days more and B takes ${b} days more to finish a piece of work than both take working together. How many days do A and B take together?`,
        `किसी काम को अकेले करने में A को, A और B के मिलकर लगने वाले समय से ${a} दिन अधिक और B को ${b} दिन अधिक लगते हैं। A और B मिलकर काम कितने दिनों में पूरा करेंगे?`,
        `ਕਿਸੇ ਕੰਮ ਨੂੰ ਇਕੱਲਿਆਂ ਕਰਨ ਵਿੱਚ A ਨੂੰ, A ਅਤੇ B ਦੇ ਮਿਲ ਕੇ ਲੱਗਣ ਵਾਲੇ ਸਮੇਂ ਨਾਲੋਂ ${a} ਦਿਨ ਵੱਧ ਅਤੇ B ਨੂੰ ${b} ਦਿਨ ਵੱਧ ਲੱਗਦੇ ਹਨ। A ਅਤੇ B ਮਿਲ ਕੇ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਨਗੇ?`),
      answer: fr(T),
      answerText: dur(fr(T)),
      distractors: [fr(a + b, 2), fr(Math.abs(a - b)), fr(a + b), fr(T + 2)],
      format: dur,
      parameters: { extraA: a, extraB: b, together: T },
      lines: [
        t(`Let the together time be T days. Then A alone takes T + ${a} and B alone takes T + ${b} days.`,
          `मिलकर लगने वाला समय T दिन मानें। तब A अकेले T + ${a} और B अकेले T + ${b} दिन लेता है।`,
          `ਮਿਲ ਕੇ ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ T ਦਿਨ ਮੰਨੋ। ਤਦ A ਇਕੱਲਾ T + ${a} ਅਤੇ B ਇਕੱਲਾ T + ${b} ਦਿਨ ਲੈਂਦਾ ਹੈ।`),
        t(`From 1/(T + ${a}) + 1/(T + ${b}) = 1/T, the terms simplify to T² = ${a} × ${b}. (This is the standard shortcut: T = √(a × b).)`,
          `1/(T + ${a}) + 1/(T + ${b}) = 1/T को सरल करने पर T² = ${a} × ${b} मिलता है। (यही मानक छोटा तरीका है: T = √(a × b)।)`,
          `1/(T + ${a}) + 1/(T + ${b}) = 1/T ਨੂੰ ਸਰਲ ਕਰਨ ਨਾਲ T² = ${a} × ${b} ਮਿਲਦਾ ਹੈ। (ਇਹੀ ਮਿਆਰੀ ਛੋਟਾ ਤਰੀਕਾ ਹੈ: T = √(a × b)।)`),
        t(`T = √(${a} × ${b}) = √${sq} = ${T} days. Check: A takes ${T + a}, B takes ${T + b}, and 1/${T + a} + 1/${T + b} = 1/${T}.`,
          `T = √(${a} × ${b}) = √${sq} = ${T} दिन। जाँच: A को ${T + a}, B को ${T + b} दिन, और 1/${T + a} + 1/${T + b} = 1/${T}।`,
          `T = √(${a} × ${b}) = √${sq} = ${T} ਦਿਨ। ਜਾਂਚ: A ਨੂੰ ${T + a}, B ਨੂੰ ${T + b} ਦਿਨ, ਅਤੇ 1/${T + a} + 1/${T + b} = 1/${T}।`),
      ],
    };
  }
}

const FRACTIONS: readonly Fr[] = [fr(1, 2), fr(1, 3), fr(2, 3), fr(1, 4), fr(3, 4), fr(2, 5), fr(3, 5)];

function q231(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const a = rng.pick([10, 12, 15, 18, 20, 24, 30, 36, 40]), b = rng.pick([12, 15, 18, 20, 24, 30, 36, 45, 60]);
    if (a === b) continue;
    const fa = rng.pick(FRACTIONS), fb = rng.pick(FRACTIONS);
    const da = mul(fr(a), fa), db = mul(fr(b), fb);
    if (da.d !== 1 || db.d !== 1) continue;
    const goal = rng.pick([fr(1), fr(1), fr(1, 2), fr(3, 4), fr(2, 3)]);
    const T = div(mul(goal, fr(a * b)), fr(a + b));
    const L = lcm(a, b), ra = L / a, rb = L / b, need = mul(goal, fr(L));
    if (need.d !== 1) continue;
    const dur = (v: Fr) => `${F(v)} ${DAYS[l]}`;
    const goalWhole = eq(goal, fr(1));
    const goalEn = goalWhole ? "the whole work" : `${F(goal)} of the work`;
    const goalHi = goalWhole ? "पूरा काम" : `काम का ${F(goal)} भाग`;
    const goalPa = goalWhole ? "ਪੂਰਾ ਕੰਮ" : `ਕੰਮ ਦਾ ${F(goal)} ਹਿੱਸਾ`;
    return {
      stem: t(`A can do ${F(fa)} of a piece of work in ${F(da)} days, and B can do ${F(fb)} of it in ${F(db)} days. Working together, in how many days will they finish ${goalEn}?`,
        `A किसी काम का ${F(fa)} भाग ${F(da)} दिनों में और B उसका ${F(fb)} भाग ${F(db)} दिनों में कर सकता है। दोनों मिलकर ${goalHi} कितने दिनों में पूरा करेंगे?`,
        `A ਕਿਸੇ ਕੰਮ ਦਾ ${F(fa)} ਹਿੱਸਾ ${F(da)} ਦਿਨਾਂ ਵਿੱਚ ਅਤੇ B ਉਸਦਾ ${F(fb)} ਹਿੱਸਾ ${F(db)} ਦਿਨਾਂ ਵਿੱਚ ਕਰ ਸਕਦਾ ਹੈ। ਦੋਵੇਂ ਮਿਲ ਕੇ ${goalPa} ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਨਗੇ?`),
      answer: T,
      answerText: dur(T),
      distractors: [div(mul(da, db), add(da, db)), div(add(da, db), fr(2)), fr(a * b, a + b), mul(T, fr(2))].map((x) => (eq(x, T) ? add(T, fr(1)) : x)),
      format: dur,
      parameters: { fractionA: `${fa.n}/${fa.d}`, daysA: da.n, fractionB: `${fb.n}/${fb.d}`, daysB: db.n, goal: `${goal.n}/${goal.d}`, aloneA: a, aloneB: b },
      lines: [
        t(`Whole work by A alone = ${F(da)} ÷ ${F(fa)} = ${a} days; by B alone = ${F(db)} ÷ ${F(fb)} = ${b} days.`,
          `A अकेले पूरा काम = ${F(da)} ÷ ${F(fa)} = ${a} दिन; B अकेले = ${F(db)} ÷ ${F(fb)} = ${b} दिन।`,
          `A ਇਕੱਲਾ ਪੂਰਾ ਕੰਮ = ${F(da)} ÷ ${F(fa)} = ${a} ਦਿਨ; B ਇਕੱਲਾ = ${F(db)} ÷ ${F(fb)} = ${b} ਦਿਨ।`),
        t(`Let the total work = LCM of ${a} and ${b} = ${L} units. A does ${ra} and B does ${rb} units a day, together ${ra + rb}.`,
          `कुल काम = ${a} और ${b} का ल.स.प. = ${L} इकाई मानें। A प्रति दिन ${ra} और B ${rb} इकाई करता है, मिलकर ${ra + rb}।`,
          `ਕੁੱਲ ਕੰਮ = ${a} ਅਤੇ ${b} ਦਾ ਲ.ਸ.ਵ. = ${L} ਇਕਾਈਆਂ ਮੰਨੋ। A ਪ੍ਰਤੀ ਦਿਨ ${ra} ਅਤੇ B ${rb} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਮਿਲ ਕੇ ${ra + rb}।`),
        goalWhole
          ? t(`Time for the whole work = ${L} ÷ ${ra + rb} = ${dur(T)}.`,
            `पूरे काम का समय = ${L} ÷ ${ra + rb} = ${dur(T)}।`,
            `ਪੂਰੇ ਕੰਮ ਦਾ ਸਮਾਂ = ${L} ÷ ${ra + rb} = ${dur(T)}।`)
          : t(`${F(goal)} of the work = ${F(goal)} × ${L} = ${F(need)} units, which takes ${F(need)} ÷ ${ra + rb} = ${dur(T)}.`,
            `काम का ${F(goal)} भाग = ${F(goal)} × ${L} = ${F(need)} इकाई, जिसमें ${F(need)} ÷ ${ra + rb} = ${dur(T)} लगेंगे।`,
            `ਕੰਮ ਦਾ ${F(goal)} ਹਿੱਸਾ = ${F(goal)} × ${L} = ${F(need)} ਇਕਾਈਆਂ, ਜਿਸ ਵਿੱਚ ${F(need)} ÷ ${ra + rb} = ${dur(T)} ਲੱਗਣਗੇ।`),
      ],
    };
  }
}

function q232(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const p = rng.pick([20, 25, 40, 50, 60, 75, 100, 150, 200]);
    const k = fr(100 + p, 100), ua = k.n, ub = k.d;
    const T = rng.int(2, 9) * ub;
    const total = (ua + ub) * T;
    const askA = rng.next() < 0.5;
    const ans = fr(total, askA ? ua : ub);
    if (ans.d !== 1 && rng.next() < 0.7) continue;
    const who = askA ? "A" : "B";
    const dur = (v: Fr) => `${F(v)} ${DAYS[l]}`;
    return {
      stem: t(`A is ${p}% more efficient than B. Together they can finish a piece of work in ${T} days. In how many days can ${who} alone finish it?`,
        `A, B से ${p}% अधिक कार्यकुशल है। दोनों मिलकर किसी काम को ${T} दिनों में पूरा कर सकते हैं। ${who} अकेले उसे कितने दिनों में पूरा करेगा?`,
        `A, B ਨਾਲੋਂ ${p}% ਵੱਧ ਕਾਰਜਕੁਸ਼ਲ ਹੈ। ਦੋਵੇਂ ਮਿਲ ਕੇ ਕੋਈ ਕੰਮ ${T} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ। ${who} ਇਕੱਲਾ ਉਸਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`),
      answer: ans,
      answerText: dur(ans),
      distractors: [fr(total, askA ? ub : ua), fr(2 * T), mul(fr(T), add(fr(1), fr(p, 100))), fr(T * 2 + 1)],
      format: dur,
      parameters: { percentMore: p, together: T, asked: who },
      lines: [
        t(`A is ${p}% more efficient, so A : B = ${100 + p} : 100 = ${ua} : ${ub}. Let A do ${ua} units and B do ${ub} units a day.`,
          `A, ${p}% अधिक कुशल है, इसलिए A : B = ${100 + p} : 100 = ${ua} : ${ub}। A प्रति दिन ${ua} इकाई और B ${ub} इकाई करता है, ऐसा मानें।`,
          `A, ${p}% ਵੱਧ ਕੁਸ਼ਲ ਹੈ, ਇਸ ਲਈ A : B = ${100 + p} : 100 = ${ua} : ${ub}। A ਪ੍ਰਤੀ ਦਿਨ ${ua} ਇਕਾਈਆਂ ਅਤੇ B ${ub} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਇਹ ਮੰਨੋ।`),
        t(`Together they do ${ua + ub} units a day for ${T} days: total work = ${ua + ub} × ${T} = ${total} units.`,
          `मिलकर वे प्रति दिन ${ua + ub} इकाई करते हैं, ${T} दिनों तक: कुल काम = ${ua + ub} × ${T} = ${total} इकाई।`,
          `ਮਿਲ ਕੇ ਉਹ ਪ੍ਰਤੀ ਦਿਨ ${ua + ub} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ, ${T} ਦਿਨਾਂ ਤੱਕ: ਕੁੱਲ ਕੰਮ = ${ua + ub} × ${T} = ${total} ਇਕਾਈਆਂ।`),
        t(`${who} alone takes ${total} ÷ ${askA ? ua : ub} = ${dur(ans)}.`,
          `${who} अकेले ${total} ÷ ${askA ? ua : ub} = ${dur(ans)} लेगा।`,
          `${who} ਇਕੱਲਾ ${total} ÷ ${askA ? ua : ub} = ${dur(ans)} ਲਵੇਗਾ।`),
      ],
    };
  }
}

function q233(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const L = rng.pick([24, 30, 36, 40, 48, 60, 72, 90, 120]);
    const ra = rng.int(1, 6), rb = rng.int(1, 6);
    if (L % ra || L % rb || L % (ra + rb)) continue;
    const T = L / (ra + rb);
    if (T < 4) continue;
    const k = rng.int(1, T - 1);
    const rest = L - (ra + rb) * k;
    if (rest % rb) continue;
    const r = rest / rb, a = L / ra;
    const dur = (v: Fr) => `${F(v)} ${DAYS[l]}`;
    return {
      stem: t(`A and B together can finish a piece of work in ${T} days. They work together for ${k} days; then A leaves, and B finishes the remaining work in ${r} days. In how many days can A alone finish the work?`,
        `A और B मिलकर किसी काम को ${T} दिनों में पूरा कर सकते हैं। वे ${k} दिन साथ काम करते हैं; फिर A काम छोड़ देता है और B बचा हुआ काम ${r} दिनों में पूरा करता है। A अकेले यह काम कितने दिनों में पूरा करेगा?`,
        `A ਅਤੇ B ਮਿਲ ਕੇ ਕੋਈ ਕੰਮ ${T} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ। ਉਹ ${k} ਦਿਨ ਇਕੱਠੇ ਕੰਮ ਕਰਦੇ ਹਨ; ਫਿਰ A ਕੰਮ ਛੱਡ ਦਿੰਦਾ ਹੈ ਅਤੇ B ਬਾਕੀ ਕੰਮ ${r} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਦਾ ਹੈ। A ਇਕੱਲਾ ਇਹ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`),
      answer: fr(a),
      answerText: dur(fr(a)),
      distractors: [fr(L / rb), fr(T + r), fr(T * 2), fr(Math.abs(a - k))].map((x) => (eq(x, fr(a)) ? fr(a + T) : x)),
      format: dur,
      parameters: { together: T, togetherDays: k, bFinishes: r, aloneA: a, aloneB: L / rb },
      lines: [
        t(`In ${k} days together they finish ${F(fr(k, T))} of the work, so ${F(fr(T - k, T))} is left.`,
          `${k} दिनों में मिलकर वे काम का ${F(fr(k, T))} भाग पूरा करते हैं, इसलिए ${F(fr(T - k, T))} भाग बचता है।`,
          `${k} ਦਿਨਾਂ ਵਿੱਚ ਮਿਲ ਕੇ ਉਹ ਕੰਮ ਦਾ ${F(fr(k, T))} ਹਿੱਸਾ ਪੂਰਾ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ${F(fr(T - k, T))} ਹਿੱਸਾ ਬਚਦਾ ਹੈ।`),
        t(`Let the total work = ${L} units. Together they do ${L} ÷ ${T} = ${ra + rb} units a day; the work left = ${L} − ${ra + rb} × ${k} = ${rest} units.`,
          `कुल काम = ${L} इकाई मानें। मिलकर वे प्रति दिन ${L} ÷ ${T} = ${ra + rb} इकाई करते हैं; बचा काम = ${L} − ${ra + rb} × ${k} = ${rest} इकाई।`,
          `ਕੁੱਲ ਕੰਮ = ${L} ਇਕਾਈਆਂ ਮੰਨੋ। ਮਿਲ ਕੇ ਉਹ ਪ੍ਰਤੀ ਦਿਨ ${L} ÷ ${T} = ${ra + rb} ਇਕਾਈਆਂ ਕਰਦੇ ਹਨ; ਬਾਕੀ ਕੰਮ = ${L} − ${ra + rb} × ${k} = ${rest} ਇਕਾਈਆਂ।`),
        t(`B does those ${rest} units in ${r} days, so B does ${rest} ÷ ${r} = ${rb} units a day.`,
          `B ये ${rest} इकाई ${r} दिनों में करता है, इसलिए B प्रति दिन ${rest} ÷ ${r} = ${rb} इकाई करता है।`,
          `B ਇਹ ${rest} ਇਕਾਈਆਂ ${r} ਦਿਨਾਂ ਵਿੱਚ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ B ਪ੍ਰਤੀ ਦਿਨ ${rest} ÷ ${r} = ${rb} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ।`),
        t(`A does ${ra + rb} − ${rb} = ${ra} units a day, so A alone takes ${L} ÷ ${ra} = ${a} days.`,
          `A प्रति दिन ${ra + rb} − ${rb} = ${ra} इकाई करता है, इसलिए A अकेले ${L} ÷ ${ra} = ${a} दिन लेगा।`,
          `A ਪ੍ਰਤੀ ਦਿਨ ${ra + rb} − ${rb} = ${ra} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ A ਇਕੱਲਾ ${L} ÷ ${ra} = ${a} ਦਿਨ ਲਵੇਗਾ।`),
      ],
    };
  }
}

function q234(rng: Rng, l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const ra = rng.int(1, 6), rb = rng.int(1, 6);
    if (ra === rb) continue;
    const x1 = rng.int(2, 8), y1 = rng.int(2, 10), x2 = x1 + rng.int(1, 5);
    const num = ra * (x1 - x2) + rb * y1;
    if (num <= 0 || num % rb) continue;
    const y2 = num / rb;
    if (y2 === y1 || y2 < 1) continue;
    const L = ra * x1 + rb * y1;
    if (L % ra) continue;
    const a = L / ra;
    const dx = x2 - x1, dy = y1 - y2;
    const dur = (v: Fr) => `${F(v)} ${DAYS[l]}`;
    return {
      stem: t(`A piece of work is finished if A works for ${x1} days and B for ${y1} days. It is also finished if A works for ${x2} days and B for ${y2} days. In how many days can A alone finish it?`,
        `कोई काम पूरा हो जाता है यदि A ${x1} दिन और B ${y1} दिन काम करे। यही काम तब भी पूरा होता है जब A ${x2} दिन और B ${y2} दिन काम करे। A अकेले यह काम कितने दिनों में पूरा करेगा?`,
        `ਕੋਈ ਕੰਮ ਪੂਰਾ ਹੋ ਜਾਂਦਾ ਹੈ ਜੇ A ${x1} ਦਿਨ ਅਤੇ B ${y1} ਦਿਨ ਕੰਮ ਕਰੇ। ਇਹੀ ਕੰਮ ਤਦ ਵੀ ਪੂਰਾ ਹੁੰਦਾ ਹੈ ਜਦੋਂ A ${x2} ਦਿਨ ਅਤੇ B ${y2} ਦਿਨ ਕੰਮ ਕਰੇ। A ਇਕੱਲਾ ਇਹ ਕੰਮ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰੇਗਾ?`),
      answer: fr(a),
      answerText: dur(fr(a)),
      distractors: [fr(L, rb), fr(x1 + y1), fr(x2 + y2), fr(a + dx)].map((x) => (eq(x, fr(a)) ? fr(a + 2) : x)),
      format: dur,
      parameters: { x1, y1, x2, y2, aloneA: a, aloneB: fr(L, rb) },
      lines: [
        t(`Both plans finish the same work, so ${x1}A + ${y1}B = ${x2}A + ${y2}B (A, B = one day's work).`,
          `दोनों तरीकों से वही काम पूरा होता है, इसलिए ${x1}A + ${y1}B = ${x2}A + ${y2}B (A, B = एक दिन का काम)।`,
          `ਦੋਵੇਂ ਤਰੀਕਿਆਂ ਨਾਲ ਉਹੀ ਕੰਮ ਪੂਰਾ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ${x1}A + ${y1}B = ${x2}A + ${y2}B (A, B = ਇੱਕ ਦਿਨ ਦਾ ਕੰਮ)।`),
        t(`So ${dx}A = ${dy}B, which gives A : B = ${dy / gcd(dx, dy)} : ${dx / gcd(dx, dy)}. Take A = ${ra} and B = ${rb} units a day.`,
          `इसलिए ${dx}A = ${dy}B, जिससे A : B = ${dy / gcd(dx, dy)} : ${dx / gcd(dx, dy)}। A = ${ra} और B = ${rb} इकाई प्रति दिन मानें।`,
          `ਇਸ ਲਈ ${dx}A = ${dy}B, ਜਿਸ ਨਾਲ A : B = ${dy / gcd(dx, dy)} : ${dx / gcd(dx, dy)}। A = ${ra} ਅਤੇ B = ${rb} ਇਕਾਈਆਂ ਪ੍ਰਤੀ ਦਿਨ ਮੰਨੋ।`),
        t(`Total work = ${x1} × ${ra} + ${y1} × ${rb} = ${L} units, so A alone takes ${L} ÷ ${ra} = ${a} days.`,
          `कुल काम = ${x1} × ${ra} + ${y1} × ${rb} = ${L} इकाई, इसलिए A अकेले ${L} ÷ ${ra} = ${a} दिन लेगा।`,
          `ਕੁੱਲ ਕੰਮ = ${x1} × ${ra} + ${y1} × ${rb} = ${L} ਇਕਾਈਆਂ, ਇਸ ਲਈ A ਇਕੱਲਾ ${L} ÷ ${ra} = ${a} ਦਿਨ ਲਵੇਗਾ।`),
      ],
    };
  }
}

function q235(rng: Rng, _l: TmwCp015Language, t: Pick): Built {
  for (;;) {
    const L = rng.pick([24, 30, 36, 40, 48, 60, 72, 120]);
    const ra = rng.int(1, 6), rb = rng.int(1, 6), rc = rng.int(1, 6);
    if (ra === rb || L % ra || L % rb || L % (ra + rb + rc)) continue;
    const a = L / ra, b = L / rb, T = L / (ra + rb + rc);
    if (T < 2) continue;
    const unit = rng.pick([10, 20, 25, 30, 50]);
    const W = L * unit;
    const share = (r: number) => fr(W * r * T, L);
    const c = share(rc);
    if (c.d !== 1 || share(ra).d !== 1 || share(rb).d !== 1) continue;
    return {
      stem: t(`A and B can finish a piece of work in ${a} days and ${b} days respectively. With the help of C, they finish it in ${T} days, and ₹${W} is paid for the work. What is C's share?`,
        `A और B किसी काम को क्रमशः ${a} दिनों और ${b} दिनों में पूरा कर सकते हैं। C की सहायता से वे इसे ${T} दिनों में पूरा करते हैं और काम के लिए ₹${W} मिलते हैं। C का हिस्सा कितना है?`,
        `A ਅਤੇ B ਕੋਈ ਕੰਮ ਕ੍ਰਮਵਾਰ ${a} ਦਿਨਾਂ ਅਤੇ ${b} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹਨ। C ਦੀ ਮਦਦ ਨਾਲ ਉਹ ਇਸਨੂੰ ${T} ਦਿਨਾਂ ਵਿੱਚ ਪੂਰਾ ਕਰਦੇ ਹਨ ਅਤੇ ਕੰਮ ਲਈ ₹${W} ਮਿਲਦੇ ਹਨ। C ਦਾ ਹਿੱਸਾ ਕਿੰਨਾ ਹੈ?`),
      answer: c,
      answerText: rupees(c),
      distractors: [fr(W, 3), share(ra), share(rb), fr(W, 2), fr(W, 4), fr(W, 6)],
      format: rupees,
      step: unit * 2,
      parameters: { aloneA: a, aloneB: b, withC: T, wage: W },
      lines: [
        t(`Wages are shared in the ratio of work done. Let the total work = LCM of ${a}, ${b}, ${T} = ${L} units.`,
          `मजदूरी किए गए काम के अनुपात में बँटती है। कुल काम = ${a}, ${b}, ${T} का ल.स.प. = ${L} इकाई मानें।`,
          `ਮਜ਼ਦੂਰੀ ਕੀਤੇ ਕੰਮ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੀ ਜਾਂਦੀ ਹੈ। ਕੁੱਲ ਕੰਮ = ${a}, ${b}, ${T} ਦਾ ਲ.ਸ.ਵ. = ${L} ਇਕਾਈਆਂ ਮੰਨੋ।`),
        t(`In ${T} days A does ${ra} × ${T} = ${ra * T} units and B does ${rb} × ${T} = ${rb * T} units, so C does ${L} − ${ra * T} − ${rb * T} = ${rc * T} units.`,
          `${T} दिनों में A ${ra} × ${T} = ${ra * T} इकाई और B ${rb} × ${T} = ${rb * T} इकाई करता है, इसलिए C ने ${L} − ${ra * T} − ${rb * T} = ${rc * T} इकाई काम किया।`,
          `${T} ਦਿਨਾਂ ਵਿੱਚ A ${ra} × ${T} = ${ra * T} ਇਕਾਈਆਂ ਅਤੇ B ${rb} × ${T} = ${rb * T} ਇਕਾਈਆਂ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ C ਨੇ ${L} − ${ra * T} − ${rb * T} = ${rc * T} ਇਕਾਈਆਂ ਕੰਮ ਕੀਤਾ।`),
        t(`C's share = ₹${W} × ${rc * T}/${L} = ${rupees(c)}.`,
          `C का हिस्सा = ₹${W} × ${rc * T}/${L} = ${rupees(c)}।`,
          `C ਦਾ ਹਿੱਸਾ = ₹${W} × ${rc * T}/${L} = ${rupees(c)}।`),
      ],
    };
  }
}

type Pick = (en: string, hi: string, pa: string) => string;
const GENERATORS: Record<TmwCp015QlId, (rng: Rng, l: TmwCp015Language, t: Pick) => Built> = {
  "TMW-QL-229": q229, "TMW-QL-230": q230, "TMW-QL-231": q231, "TMW-QL-232": q232,
  "TMW-QL-233": q233, "TMW-QL-234": q234, "TMW-QL-235": q235,
};

/** four distinct options: the answer plus the first three usable distractors, in a seeded order */
function buildOptions(b: Built, rng: Rng): { options: string[]; correctIndex: number } {
  const seen = new Set([b.format(b.answer)]);
  const wrong: string[] = [];
  const step = b.step ?? 1;
  for (const d of [...b.distractors, add(b.answer, fr(step)), sub(b.answer, fr(step)), add(b.answer, fr(2 * step)), add(b.answer, fr(3 * step))]) {
    if (d.n <= 0) continue;
    if (b.answer.d === 1 && d.d !== 1) continue; // whole-number answer → whole-number distractors
    const text = b.format(d);
    if (seen.has(text)) continue;
    seen.add(text);
    wrong.push(text);
    if (wrong.length === 3) break;
  }
  const correctIndex = rng.int(0, 3);
  const options = [...wrong];
  options.splice(correctIndex, 0, b.format(b.answer));
  return { options, correctIndex };
}

export interface TmwCp015Options {
  questionLanguageId?: string;
  difficulty?: TmwCp015Difficulty;
  language?: TmwCp015Language;
  seed?: string;
}

export function isTmwCp015QlId(value: unknown): value is TmwCp015QlId {
  return TMW_CP015_QL_IDS.includes(String(value ?? "") as TmwCp015QlId);
}

/** Generates one CP-015 question in the same package shape as the frozen TMW adapter. */
export function runTmwCp015Pipeline(options: TmwCp015Options = {}) {
  const language = options.language ?? "en";
  if (!["en", "hi", "pa"].includes(language)) throw new Error(`TMW-CP-015 does not support language ${language}.`);
  if (options.questionLanguageId && !isTmwCp015QlId(options.questionLanguageId)) {
    throw new Error(`${String(options.questionLanguageId)} is not a TMW-CP-015 QL.`);
  }
  const pool = options.questionLanguageId
    ? [options.questionLanguageId as TmwCp015QlId]
    : TMW_CP015_QL_IDS.filter((id) => !options.difficulty || TMW_CP015_DIFFICULTY[id] === options.difficulty);
  if (!pool.length) throw new Error(`No ${options.difficulty} TMW-CP-015 QLs are registered.`);
  const baseSeed = options.seed?.trim() || `quant-v4:TMW-001:TMW-CP-015:${language}`;
  const qlId = pool[seedOf(`${baseSeed}:ql-offset`) % pool.length]!;
  const seed = `${baseSeed}:TMW-CP-015:${qlId}`;
  // the numbers depend only on the seed, so en / hi / pa of one seed are the same question
  const rng = rngOf(seedOf(seed));
  const t: Pick = (en, hi, pa) => (language === "hi" ? hi : language === "pa" ? pa : en);
  const built = GENERATORS[qlId](rng, language, t);
  const { options: opts, correctIndex } = buildOptions(built, rng);
  const close = t(`Answer: ${built.answerText}.`, `उत्तर: ${built.answerText}।`, `ਉੱਤਰ: ${built.answerText}।`);
  const lines = [...built.lines.map((line) => line
    .replace(/(?<![\d}])1 units\b/gu, "1 unit")
    .replace(/(?<![\d}])1 ਇਕਾਈਆਂ/gu, "1 ਇਕਾਈ")), close];
  const identity = createHash("sha256").update(JSON.stringify({ qlId, language, seed, stem: built.stem, opts })).digest("hex").slice(0, 20);
  const solveMode = TMW_CP015_SOLVE_MODES[qlId];
  return Object.freeze({
    packageId: "TMW-001" as const,
    canonicalProblemId: TMW_CP015_CHECKPOINT_ID,
    questionLanguageId: qlId,
    explanationId: `${qlId}-EXP-${language.toUpperCase()}`,
    questionId: `TMW-${qlId.slice(-3)}-${language.toUpperCase()}-${identity}`,
    stem: built.stem,
    options: Object.freeze(opts),
    correctIndex,
    answer: built.answerText,
    answerValue: built.answer,
    difficultyBand: TMW_CP015_DIFFICULTY[qlId],
    language,
    locale: language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN",
    runtimeMode: "QUESTION_STUDIO_ACTIVE" as const,
    reviewStatus: "EXAM_GAP_REVIEW_ONLY" as const,
    questionBankStatus: "NOT_STORED" as const,
    testEligibility: "INELIGIBLE" as const,
    publiclyPublishable: false as const,
    explanation: Object.freeze({ lines: Object.freeze(lines) }),
    learnerExplanation: Object.freeze({ method: lines[0], solution: Object.freeze(lines.slice(1, -1)), answer: close }),
    learnerExplanationVersion: "TMW_CP015_V1",
    parameters: built.parameters,
    solveMode,
    validation: Object.freeze({ ok: true, valid: true, errors: Object.freeze([] as string[]), source: { valid: true } }),
    traceability: Object.freeze({
      releaseId: "TMW-001-CP015-EXAM-GAP-V1",
      freezeStatus: "EXAM_GAP_REVIEW_ONLY",
      permanentQlId: qlId,
      checkpointId: TMW_CP015_CHECKPOINT_ID,
      frozenDifficulty: TMW_CP015_DIFFICULTY[qlId],
      solveMode,
      questionBankWritable: false,
      testEligible: false,
      publiclyPublishable: false,
    }),
  });
}
