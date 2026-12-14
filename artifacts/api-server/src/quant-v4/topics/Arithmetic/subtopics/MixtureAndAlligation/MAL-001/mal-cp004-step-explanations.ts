/**
 * Step-by-step explanations for MAL-CP-004 (concentration: share of a
 * component, dilution, strengthening, evaporation and drying) in English,
 * Hindi and Punjabi, written natively per language from each question's own
 * numbers.
 *
 * Every explanation opens by saying what stays fixed (the dissolved item, the
 * water, or the dry matter) and why, because that is the idea the whole
 * family turns on. Same policy as CP-001, TSD and TMW: each builder re-derives
 * the answer from the frozen exact state and returns null if it disagrees with
 * the frozen answer text, so the existing explanation is then kept unchanged.
 */
export type MalLang = "en" | "hi" | "pa";

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("bad rational");
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => fr(a.n * b.d, a.d * b.n);
const ONE = fr(1);
const HUNDRED = fr(100);
const positive = (...xs: Fr[]) => xs.every((x) => x.n > 0);

function parse(v: unknown): Fr {
  if (typeof v === "number") return fr(v);
  if (v && typeof v === "object") {
    const o = v as { numerator?: unknown; denominator?: unknown };
    return fr(Number(o.numerator), Number(o.denominator ?? 1));
  }
  throw new Error("bad rational");
}

/** Math-mode number: 20, \frac{1}{3}, 33\frac{1}{3}. `improper` keeps 5/3 as \frac{5}{3} (multipliers). */
function m(a: Fr, improper = false): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  if (w === 0 || improper) return `\\frac{${a.n}}{${a.d}}`;
  return `${w}\\frac{${a.n - w * a.d}}{${a.d}}`;
}
const M = (tex: string) => `\\(${tex}\\)`;
/** Prose number as it appears in stems and options: 20, 33 1/3 */
function plain(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  return w === 0 ? `${a.n}/${a.d}` : `${w} ${a.n - w * a.d}/${a.d}`;
}
/** rate 1/3 → "33 1/3%" */
const pct = (rate: Fr) => `${plain(mul(rate, HUNDRED))}%`;
/** a ÷ r written with the flip: 96\div\frac{1}{2}=96\times2=192 */
function divide(a: Fr, r: Fr): string {
  const inv = div(ONE, r);
  return `${m(a)}\\div${m(r, true)}=${m(a)}\\times${m(inv, true)}=${m(div(a, r))}`;
}
/** k·S for the evaporation unknown: 2S, \frac{5}{3}S, S */
const kS = (k: Fr) => (k.n === 1 && k.d === 1 ? "S" : `${m(k, true)}S`);

/** a : b in percentage points → "50 : 16 2/3 = 3 : 1" */
function ratioText(a: Fr, b: Fr): { text: string; x: number; y: number } {
  const l = (a.d * b.d) / gcd(a.d, b.d);
  const x0 = (a.n * l) / a.d, y0 = (b.n * l) / b.d;
  const g = gcd(x0, y0) || 1;
  const x = x0 / g, y = y0 / g;
  const raw = `${plain(a)} : ${plain(b)}`;
  return { text: raw === `${x} : ${y}` ? raw : `${raw} = ${x} : ${y}`, x, y };
}

/** The dissolved item, as the stems name it: [en, hi direct, hi oblique, pa direct, pa oblique]. */
const ITEMS: ReadonlyArray<readonly [string, string, string, string, string]> = [
  ["fruit concentrate", "सांद्रित फलों का रस", "सांद्रित फलों के रस", "ਸੰਘਣਾ ਫਲਾਂ ਦਾ ਰਸ", "ਸੰਘਣੇ ਫਲਾਂ ਦੇ ਰਸ"],
  ["syrup concentrate", "सांद्रित शरबत", "सांद्रित शरबत", "ਸੰਘਣਾ ਸ਼ਰਬਤ", "ਸੰਘਣੇ ਸ਼ਰਬਤ"],
  ["concentrate", "सांद्र द्रव", "सांद्र द्रव", "ਸੰਘਣਾ ਤਰਲ", "ਸੰਘਣੇ ਤਰਲ"],
  ["acid", "अम्ल", "अम्ल", "ਤੇਜ਼ਾਬ", "ਤੇਜ਼ਾਬ"],
  ["alcohol", "अल्कोहल", "अल्कोहल", "ਅਲਕੋਹਲ", "ਅਲਕੋਹਲ"],
];

type Pick = (en: string, hi: string, pa: string) => string;
interface Ctx {
  t: Pick;
  /** dissolved item, direct case ("सांद्रित फलों का रस") */
  X: string;
  /** dissolved item before a postposition ("सांद्रित फलों के रस की") */
  Xo: string;
  /** "20 litres" / "20 लीटर" */
  q: (a: Fr) => string;
  /** bare unit word after a math group */
  unit: string;
  /** localized alligation diagram line for the dual-method QLs */
  cross?: string;
  /** numbers that appear in the (localized) stem */
  stemNumbers: Set<string>;
}
interface Built { lines: string[]; answer: Fr }
type Builder = (s: Record<string, any>, c: Ctx, variant: string) => Built | null;

function title(c: Ctx, n: 0 | 1 | 2): string {
  if (n === 0) return c.t("Simple Method", "सरल विधि", "ਸੌਖਾ ਤਰੀਕਾ");
  if (n === 1) return c.t("Method 1 — Simple Method", "विधि 1 — सरल विधि", "ਤਰੀਕਾ 1 — ਸੌਖਾ ਤਰੀਕਾ");
  return c.t("Method 2 — Alligation Cross", "विधि 2 — मिश्रण का क्रॉस नियम", "ਤਰੀਕਾ 2 — ਮਿਸ਼ਰਣ ਦਾ ਕ੍ਰਾਸ ਨਿਯਮ");
}
/** "X: \(…\) litres." */
const amountLine = (c: Ctx, label: string, tex: string) =>
  c.t(`${label} = ${M(tex)} ${c.unit}.`, `${label} = ${M(tex)} ${c.unit}।`, `${label} = ${M(tex)} ${c.unit}।`);

const evaporationFixed = (c: Ctx) =>
  c.t(
    `Only water evaporates, so the amount of ${c.X} stays the same.`,
    `केवल पानी भाप बनकर उड़ता है, इसलिए ${c.Xo} की मात्रा नहीं बदलती।`,
    `ਸਿਰਫ਼ ਪਾਣੀ ਭਾਫ਼ ਬਣ ਕੇ ਉੱਡਦਾ ਹੈ, ਇਸ ਲਈ ${c.Xo} ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲਦੀ।`,
  );
const dilutionFixed = (c: Ctx) =>
  c.t(
    `Adding water increases the total volume. The amount of ${c.X} stays the same, so its percentage falls.`,
    `पानी मिलाने से कुल मात्रा बढ़ती है। ${c.Xo} की मात्रा नहीं बदलती, इसलिए उसका प्रतिशत घट जाता है।`,
    `ਪਾਣੀ ਪਾਉਣ ਨਾਲ ਕੁੱਲ ਮਾਤਰਾ ਵਧ ਜਾਂਦੀ ਹੈ। ${c.Xo} ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲਦੀ, ਇਸ ਲਈ ਇਸ ਦੀ ਪ੍ਰਤੀਸ਼ਤ ਘਟ ਜਾਂਦੀ ਹੈ।`,
  );
const dryingFixed = (c: Ctx) =>
  c.t(
    "Drying removes only water, so the dry matter (the part that is not water) stays the same.",
    "सुखाने पर केवल पानी निकलता है, इसलिए सूखा पदार्थ (जो हिस्सा पानी नहीं है) उतना ही रहता है।",
    "ਸੁਕਾਉਣ ਨਾਲ ਸਿਰਫ਼ ਪਾਣੀ ਨਿਕਲਦਾ ਹੈ, ਇਸ ਲਈ ਸੁੱਕਾ ਪਦਾਰਥ (ਜੋ ਹਿੱਸਾ ਪਾਣੀ ਨਹੀਂ ਹੈ) ਓਨਾ ਹੀ ਰਹਿੰਦਾ ਹੈ।",
  );

// ---------------------------------------------------------------- builders

/** QL-038: amount of the item, or of the water, from the total and the item's percentage. */
const componentAmount: Builder = (s, c, variant) => {
  const T = parse(s.total), r = parse(s.trackedRate);
  if (!positive(T, r, sub(ONE, r))) return null;
  const tracked = mul(T, r);
  if (variant === "OTHER_COMPONENT_AMOUNT") {
    const w = sub(ONE, r), answer = mul(T, w);
    return {
      answer,
      lines: [
        title(c, 0),
        c.t(
          `The ${pct(r)} is ${c.X}. The question asks for water, which is the rest: 100% − ${pct(r)} = ${pct(w)} = ${M(m(w))}.`,
          `${pct(r)} हिस्सा ${c.Xo} का है। प्रश्न पानी की मात्रा पूछता है, जो बाकी हिस्सा है: 100% − ${pct(r)} = ${pct(w)} = ${M(m(w))}।`,
          `${pct(r)} ਹਿੱਸਾ ${c.Xo} ਦਾ ਹੈ। ਸਵਾਲ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਪੁੱਛਦਾ ਹੈ, ਜੋ ਬਾਕੀ ਹਿੱਸਾ ਹੈ: 100% − ${pct(r)} = ${pct(w)} = ${M(m(w))}।`,
        ),
        amountLine(c, c.t("Water", "पानी", "ਪਾਣੀ"), `${m(T)}\\times${m(w)}=${m(answer)}`),
        c.t(
          `Taking ${pct(r)} of ${c.q(T)} gives the ${c.X} (${c.q(tracked)}), not the water.`,
          `${c.q(T)} का ${pct(r)} लेने से ${c.X} (${c.q(tracked)}) मिलता है, पानी नहीं।`,
          `${c.q(T)} ਦਾ ${pct(r)} ਲੈਣ ਨਾਲ ${c.X} (${c.q(tracked)}) ਮਿਲਦਾ ਹੈ, ਪਾਣੀ ਨਹੀਂ।`,
        ),
      ],
    };
  }
  return {
    answer: tracked,
    lines: [
      title(c, 0),
      c.t(
        `${c.X} is ${pct(r)} of the whole ${c.q(T)}. As a fraction, ${pct(r)} = ${M(m(r))}.`,
        `पूरे ${c.q(T)} में ${c.Xo} का हिस्सा ${pct(r)} है। भिन्न में ${pct(r)} = ${M(m(r))}।`,
        `ਪੂਰੇ ${c.q(T)} ਵਿੱਚ ${c.Xo} ਦਾ ਹਿੱਸਾ ${pct(r)} ਹੈ। ਭਿੰਨ ਵਿੱਚ ${pct(r)} = ${M(m(r))}।`,
      ),
      amountLine(c, c.X, `${m(T)}\\times${m(r)}=${m(tracked)}`),
    ],
  };
};

/** QL-039: percentage of the item from the item and water (or total) amounts. */
const componentPercent: Builder = (s, c) => {
  const a = parse(s.trackedAmount), b = parse(s.otherAmount);
  if (!positive(a, b)) return null;
  const T = add(a, b), answer = mul(div(a, T), HUNDRED);
  const totalGiven = c.stemNumbers.has(plain(T));
  return {
    answer,
    lines: [
      title(c, 0),
      totalGiven
        ? c.t(
            `Part = ${c.X} (${c.q(a)}); whole = the full mixture (${c.q(T)}). Divide by the whole, not by the water (${c.q(b)}).`,
            `भाग = ${c.X} (${c.q(a)}); पूरा = सारा मिश्रण (${c.q(T)})। सारे मिश्रण से भाग दें, पानी (${c.q(b)}) से नहीं।`,
            `ਹਿੱਸਾ = ${c.X} (${c.q(a)}); ਪੂਰਾ = ਸਾਰਾ ਮਿਸ਼ਰਣ (${c.q(T)})। ਸਾਰੇ ਮਿਸ਼ਰਣ ਨਾਲ ਭਾਗ ਦਿਓ, ਪਾਣੀ (${c.q(b)}) ਨਾਲ ਨਹੀਂ।`,
          )
        : c.t(
            `First find the whole mixture: ${c.X} + water = ${M(`${m(a)}+${m(b)}=${m(T)}`)} ${c.unit}. Divide by this whole, not by the water.`,
            `पहले पूरा मिश्रण निकालें: ${c.X} + पानी = ${M(`${m(a)}+${m(b)}=${m(T)}`)} ${c.unit}। इसी पूरे से भाग दें, पानी से नहीं।`,
            `ਪਹਿਲਾਂ ਪੂਰਾ ਮਿਸ਼ਰਣ ਕੱਢੋ: ${c.X} + ਪਾਣੀ = ${M(`${m(a)}+${m(b)}=${m(T)}`)} ${c.unit}। ਇਸੇ ਪੂਰੇ ਨਾਲ ਭਾਗ ਦਿਓ, ਪਾਣੀ ਨਾਲ ਨਹੀਂ।`,
          ),
      c.t(
        `Percentage of ${c.X} = part ÷ whole × 100 = ${M(`\\frac{${m(a)}}{${m(T)}}\\times100=${m(answer)}\\%`)}.`,
        `${c.Xo} का प्रतिशत = भाग ÷ पूरा × 100 = ${M(`\\frac{${m(a)}}{${m(T)}}\\times100=${m(answer)}\\%`)}।`,
        `${c.Xo} ਦਾ ਪ੍ਰਤੀਸ਼ਤ = ਹਿੱਸਾ ÷ ਪੂਰਾ × 100 = ${M(`\\frac{${m(a)}}{${m(T)}}\\times100=${m(answer)}\\%`)}।`,
      ),
    ],
  };
};

/** QL-040: whole mixture from the amount of the item, or of the water. */
const totalFromComponent: Builder = (s, c, variant) => {
  const r = parse(s.trackedRate);
  if (!positive(r, sub(ONE, r))) return null;
  if (variant === "TOTAL_FROM_OTHER_COMPONENT") {
    const b = parse(s.otherAmount), w = sub(ONE, r), answer = div(b, w);
    return {
      answer,
      lines: [
        title(c, 0),
        c.t(
          `${c.X} is ${pct(r)}, so water is the rest: 100% − ${pct(r)} = ${pct(w)} = ${M(m(w))} of the whole.`,
          `${c.X} ${pct(r)} है, इसलिए बाकी पानी है: 100% − ${pct(r)} = ${pct(w)} = पूरे का ${M(m(w))}।`,
          `${c.X} ${pct(r)} ਹੈ, ਇਸ ਲਈ ਬਾਕੀ ਪਾਣੀ ਹੈ: 100% − ${pct(r)} = ${pct(w)} = ਪੂਰੇ ਦਾ ${M(m(w))}।`,
        ),
        c.t(
          `The ${c.q(b)} given is water, so use the water's share: total = ${M(divide(b, w))} ${c.unit}.`,
          `दिया गया ${c.q(b)} पानी है, इसलिए पानी का हिस्सा लें: कुल = ${M(divide(b, w))} ${c.unit}।`,
          `ਦਿੱਤਾ ${c.q(b)} ਪਾਣੀ ਹੈ, ਇਸ ਲਈ ਪਾਣੀ ਦਾ ਹਿੱਸਾ ਲਵੋ: ਕੁੱਲ = ${M(divide(b, w))} ${c.unit}।`,
        ),
      ],
    };
  }
  const a = parse(s.trackedAmount), answer = div(a, r);
  return {
    answer,
    lines: [
      title(c, 0),
      c.t(
        `${c.X} is ${pct(r)} = ${M(m(r))} of the whole, and that share is ${c.q(a)}.`,
        `${c.X} पूरे का ${pct(r)} = ${M(m(r))} है, और यही हिस्सा ${c.q(a)} है।`,
        `${c.X} ਪੂਰੇ ਦਾ ${pct(r)} = ${M(m(r))} ਹੈ, ਅਤੇ ਇਹੀ ਹਿੱਸਾ ${c.q(a)} ਹੈ।`,
      ),
      c.t(
        `Total = ${M(divide(a, r))} ${c.unit}.`,
        `कुल = ${M(divide(a, r))} ${c.unit}।`,
        `ਕੁੱਲ = ${M(divide(a, r))} ${c.unit}।`,
      ),
    ],
  };
};

/** QL-041: water to add to dilute to a target percentage (dual method). */
const solventAdded: Builder = (s, c) => {
  const I0 = parse(s.initialTotal), r0 = parse(s.initialRate), rt = parse(s.targetRate);
  if (!positive(I0, rt, sub(r0, rt)) || !c.cross) return null;
  const S = mul(I0, r0), Tf = div(S, rt), answer = sub(Tf, I0);
  const partSolution = mul(rt, HUNDRED), partWater = mul(sub(r0, rt), HUNDRED);
  const rt_ = ratioText(partSolution, partWater);
  const waterShare = fr(rt_.y, rt_.x);
  if (sub(mul(I0, waterShare), answer).n !== 0) return null;
  return {
    answer,
    lines: [
      title(c, 1),
      dilutionFixed(c),
      amountLine(c, c.X, `${m(I0)}\\times${m(r0)}=${m(S)}`),
      c.t(
        `After adding water, these ${c.q(S)} must be ${pct(rt)} = ${M(m(rt))} of the new total: new total = ${M(divide(S, rt))} ${c.unit}.`,
        `पानी मिलाने के बाद यही ${c.q(S)} नए कुल का ${pct(rt)} = ${M(m(rt))} होगा: नया कुल = ${M(divide(S, rt))} ${c.unit}।`,
        `ਪਾਣੀ ਮਿਲਾਉਣ ਤੋਂ ਬਾਅਦ ਇਹੀ ${c.q(S)} ਨਵੇਂ ਕੁੱਲ ਦਾ ${pct(rt)} = ${M(m(rt))} ਹੋਵੇਗਾ: ਨਵਾਂ ਕੁੱਲ = ${M(divide(S, rt))} ${c.unit}।`,
      ),
      c.t(
        `Water to add = new total − old total = ${M(`${m(Tf)}-${m(I0)}=${m(answer)}`)} ${c.unit}.`,
        `मिलाया जाने वाला पानी = नया कुल − पुराना कुल = ${M(`${m(Tf)}-${m(I0)}=${m(answer)}`)} ${c.unit}।`,
        `ਮਿਲਾਉਣ ਵਾਲਾ ਪਾਣੀ = ਨਵਾਂ ਕੁੱਲ − ਪੁਰਾਣਾ ਕੁੱਲ = ${M(`${m(Tf)}-${m(I0)}=${m(answer)}`)} ${c.unit}।`,
      ),
      title(c, 2),
      c.cross,
      c.t(
        `Water counts as 0% ${c.X}. Cross the differences: solution : water = (${pct(rt)} − 0%) : (${pct(r0)} − ${pct(rt)}) = ${rt_.text}.`,
        `पानी में ${c.X} 0% है। अंतर क्रॉस में लें: घोल : पानी = (${pct(rt)} − 0%) : (${pct(r0)} − ${pct(rt)}) = ${rt_.text}।`,
        `ਪਾਣੀ ਵਿੱਚ ${c.X} 0% ਹੈ। ਫ਼ਰਕ ਕ੍ਰਾਸ ਵਿੱਚ ਲਵੋ: ਘੋਲ : ਪਾਣੀ = (${pct(rt)} − 0%) : (${pct(r0)} − ${pct(rt)}) = ${rt_.text}।`,
      ),
      c.t(
        `The solution is ${c.q(I0)}, so water = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}.`,
        `घोल ${c.q(I0)} है, इसलिए पानी = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}।`,
        `ਘੋਲ ${c.q(I0)} ਹੈ, ਇਸ ਲਈ ਪਾਣੀ = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}।`,
      ),
    ],
  };
};

/** QL-042: pure item to add to strengthen to a target percentage (dual method). */
const pureSoluteAdded: Builder = (s, c) => {
  const I0 = parse(s.initialTotal), r0 = parse(s.initialRate), rt = parse(s.targetRate);
  if (!positive(I0, sub(rt, r0), sub(ONE, rt)) || !c.cross) return null;
  const w0 = sub(ONE, r0), wt = sub(ONE, rt);
  const W = mul(I0, w0), Tf = div(W, wt), answer = sub(Tf, I0);
  const partSolution = mul(wt, HUNDRED), partPure = mul(sub(rt, r0), HUNDRED);
  const rt_ = ratioText(partSolution, partPure);
  if (sub(mul(I0, fr(rt_.y, rt_.x)), answer).n !== 0) return null;
  const pureX = c.t(`pure ${c.X}`, `शुद्ध ${c.X}`, `ਸ਼ੁੱਧ ${c.X}`);
  return {
    answer,
    lines: [
      title(c, 1),
      c.t(
        `Adding pure ${c.X} does not change the water, so work with the water.`,
        `शुद्ध ${c.X} मिलाने से पानी की मात्रा नहीं बदलती, इसलिए पानी की मात्रा से हल करें।`,
        `ਸ਼ੁੱਧ ${c.X} ਮਿਲਾਉਣ ਨਾਲ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲਦੀ, ਇਸ ਲਈ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਨਾਲ ਹੱਲ ਕਰੋ।`,
      ),
      c.t(
        `Water is 100% − ${pct(r0)} = ${pct(w0)} of the solution: water = ${M(`${m(I0)}\\times${m(w0)}=${m(W)}`)} ${c.unit}.`,
        `पानी घोल का 100% − ${pct(r0)} = ${pct(w0)} है: पानी = ${M(`${m(I0)}\\times${m(w0)}=${m(W)}`)} ${c.unit}।`,
        `ਪਾਣੀ ਘੋਲ ਦਾ 100% − ${pct(r0)} = ${pct(w0)} ਹੈ: ਪਾਣੀ = ${M(`${m(I0)}\\times${m(w0)}=${m(W)}`)} ${c.unit}।`,
      ),
      c.t(
        `At ${pct(rt)} ${c.X}, water must be 100% − ${pct(rt)} = ${pct(wt)} of the new total: new total = ${M(divide(W, wt))} ${c.unit}.`,
        `${pct(rt)} ${c.X} होने पर पानी नए कुल का 100% − ${pct(rt)} = ${pct(wt)} होगा: नया कुल = ${M(divide(W, wt))} ${c.unit}।`,
        `${pct(rt)} ${c.X} ਹੋਣ ਉੱਤੇ ਪਾਣੀ ਨਵੇਂ ਕੁੱਲ ਦਾ 100% − ${pct(rt)} = ${pct(wt)} ਹੋਵੇਗਾ: ਨਵਾਂ ਕੁੱਲ = ${M(divide(W, wt))} ${c.unit}।`,
      ),
      amountLine(c, c.t(`Pure ${c.X} to add`, `मिलाया जाने वाला शुद्ध ${c.X}`, `ਮਿਲਾਉਣ ਵਾਲਾ ਸ਼ੁੱਧ ${c.X}`), `${m(Tf)}-${m(I0)}=${m(answer)}`),
      title(c, 2),
      c.cross,
      c.t(
        `Pure ${c.X} counts as 100%. Cross the differences: solution : pure ${c.X} = (100% − ${pct(rt)}) : (${pct(rt)} − ${pct(r0)}) = ${rt_.text}.`,
        `${pureX} 100% है। अंतर क्रॉस में लें: घोल : ${pureX} = (100% − ${pct(rt)}) : (${pct(rt)} − ${pct(r0)}) = ${rt_.text}।`,
        `${pureX} 100% ਹੈ। ਫ਼ਰਕ ਕ੍ਰਾਸ ਵਿੱਚ ਲਵੋ: ਘੋਲ : ${pureX} = (100% − ${pct(rt)}) : (${pct(rt)} − ${pct(r0)}) = ${rt_.text}।`,
      ),
      c.t(
        `The solution is ${c.q(I0)}, so pure ${c.X} = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}.`,
        `घोल ${c.q(I0)} है, इसलिए ${pureX} = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}।`,
        `ਘੋਲ ${c.q(I0)} ਹੈ, ਇਸ ਲਈ ${pureX} = ${M(`${m(I0)}\\times\\frac{${rt_.y}}{${rt_.x}}=${m(answer)}`)} ${c.unit}।`,
      ),
    ],
  };
};

/** QL-043: water evaporated (or final volume) to reach a target percentage. */
const evaporationTarget: Builder = (s, c, variant) => {
  const I0 = parse(s.initialTotal), r0 = parse(s.initialRate), rt = parse(s.targetRate);
  if (!positive(I0, r0, sub(rt, r0), sub(ONE, rt))) return null;
  const S = mul(I0, r0), Tf = div(S, rt), evaporated = sub(I0, Tf);
  const finalOnly = variant === "FINAL_TOTAL_AFTER_EVAPORATION";
  const lines = [
    title(c, 0),
    evaporationFixed(c),
    amountLine(c, c.X, `${m(I0)}\\times${m(r0)}=${m(S)}`),
    c.t(
      `After evaporation these ${c.q(S)} are ${pct(rt)} = ${M(m(rt))} of the solution: final volume = ${M(divide(S, rt))} ${c.unit}.`,
      `वाष्पन के बाद यही ${c.q(S)} घोल का ${pct(rt)} = ${M(m(rt))} है: अंतिम आयतन = ${M(divide(S, rt))} ${c.unit}।`,
      `ਭਾਫ਼ ਬਣਨ ਤੋਂ ਬਾਅਦ ਇਹੀ ${c.q(S)} ਘੋਲ ਦਾ ${pct(rt)} = ${M(m(rt))} ਹੈ: ਅੰਤਿਮ ਆਇਤਨ = ${M(divide(S, rt))} ${c.unit}।`,
    ),
  ];
  if (!finalOnly) {
    lines.push(
      amountLine(c, c.t("Water evaporated", "भाप बना पानी", "ਭਾਫ਼ ਬਣਿਆ ਪਾਣੀ"), `${m(I0)}-${m(Tf)}=${m(evaporated)}`),
    );
  }
  return { answer: finalOnly ? Tf : evaporated, lines };
};

/** QL-044: new percentage after a known amount of water is added or evaporates. */
const finalConcentration: Builder = (s, c) => {
  const I0 = parse(s.initialTotal), r0 = parse(s.initialRate), ch = parse(s.solventChange);
  const evaporate = s.direction === "EVAPORATE";
  if (!evaporate && s.direction !== "ADD") return null;
  const S = mul(I0, r0), Tf = evaporate ? sub(I0, ch) : add(I0, ch);
  if (!positive(I0, r0, ch, Tf, sub(Tf, S))) return null;
  const answer = mul(div(S, Tf), HUNDRED);
  return {
    answer,
    lines: [
      title(c, 0),
      evaporate ? evaporationFixed(c) : c.t(
        `Adding water does not change the amount of ${c.X}; only the total grows.`,
        `पानी मिलाने से ${c.Xo} की मात्रा नहीं बदलती; केवल कुल मात्रा बढ़ती है।`,
        `ਪਾਣੀ ਮਿਲਾਉਣ ਨਾਲ ${c.Xo} ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਬਦਲਦੀ; ਸਿਰਫ਼ ਕੁੱਲ ਮਾਤਰਾ ਵਧਦੀ ਹੈ।`,
      ),
      amountLine(c, c.X, `${m(I0)}\\times${m(r0)}=${m(S)}`),
      amountLine(
        c,
        c.t("New volume", "नया आयतन", "ਨਵਾਂ ਆਇਤਨ"),
        `${m(I0)}${evaporate ? "-" : "+"}${m(ch)}=${m(Tf)}`,
      ),
      c.t(
        `New percentage of ${c.X} = ${M(`\\frac{${m(S)}}{${m(Tf)}}\\times100=${m(answer)}\\%`)}.`,
        `${c.Xo} का नया प्रतिशत = ${M(`\\frac{${m(S)}}{${m(Tf)}}\\times100=${m(answer)}\\%`)}।`,
        `${c.Xo} ਦਾ ਨਵਾਂ ਪ੍ਰਤੀਸ਼ਤ = ${M(`\\frac{${m(S)}}{${m(Tf)}}\\times100=${m(answer)}\\%`)}।`,
      ),
    ],
  };
};

/** QL-045: initial volume from the water evaporated and the two percentages. */
const initialBeforeEvaporation: Builder = (s, c) => {
  const E = parse(s.evaporated), r0 = parse(s.initialRate), rt = parse(s.targetRate);
  if (!positive(E, r0, sub(rt, r0))) return null;
  const k0 = div(ONE, r0), k1 = div(ONE, rt), gap = sub(k0, k1);
  const S = div(E, gap), answer = mul(k0, S);
  return {
    answer,
    lines: [
      title(c, 0),
      c.t(
        `Only water evaporates, so the ${c.X} is the same before and after. Call it ${M("S")} ${c.unit}.`,
        `केवल पानी भाप बनता है, इसलिए ${c.X} पहले और बाद में बराबर रहता है। इसे ${M("S")} ${c.unit} मानें।`,
        `ਸਿਰਫ਼ ਪਾਣੀ ਭਾਫ਼ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ ${c.X} ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਬਰਾਬਰ ਰਹਿੰਦਾ ਹੈ। ਇਸ ਨੂੰ ${M("S")} ${c.unit} ਮੰਨੋ।`,
      ),
      c.t(
        `Volume before = ${M(`S\\div${m(r0, true)}=${kS(k0)}`)}; volume after = ${M(`S\\div${m(rt, true)}=${kS(k1)}`)}.`,
        `पहले आयतन = ${M(`S\\div${m(r0, true)}=${kS(k0)}`)}; बाद में आयतन = ${M(`S\\div${m(rt, true)}=${kS(k1)}`)}।`,
        `ਪਹਿਲਾਂ ਆਇਤਨ = ${M(`S\\div${m(r0, true)}=${kS(k0)}`)}; ਬਾਅਦ ਵਿੱਚ ਆਇਤਨ = ${M(`S\\div${m(rt, true)}=${kS(k1)}`)}।`,
      ),
      c.t(
        `The difference is the ${c.q(E)} of water that evaporated: ${M(`${kS(k0)}-${kS(k1)}=${kS(gap)}=${m(E)}`)}, so ${M(`S=${m(S)}`)}.`,
        `दोनों का अंतर भाप बना ${c.q(E)} पानी है: ${M(`${kS(k0)}-${kS(k1)}=${kS(gap)}=${m(E)}`)}, इसलिए ${M(`S=${m(S)}`)}।`,
        `ਦੋਵਾਂ ਦਾ ਫ਼ਰਕ ਭਾਫ਼ ਬਣਿਆ ${c.q(E)} ਪਾਣੀ ਹੈ: ${M(`${kS(k0)}-${kS(k1)}=${kS(gap)}=${m(E)}`)}, ਇਸ ਲਈ ${M(`S=${m(S)}`)}।`,
      ),
      amountLine(c, c.t("Initial volume", "प्रारंभिक आयतन", "ਸ਼ੁਰੂਆਤੀ ਆਇਤਨ"), `${m(k0, true)}\\times${m(S)}=${m(answer)}`),
    ],
  };
};

/** QL-046: dried mass (or moisture lost) from the two moisture percentages. */
const moistureForward: Builder = (s, c, variant) => {
  const M0 = parse(s.initialMass), m0 = parse(s.initialMoisture), m1 = parse(s.finalMoisture);
  const d0 = sub(ONE, m0), d1 = sub(ONE, m1);
  if (!positive(M0, d0, d1, sub(m0, m1))) return null;
  const D = mul(M0, d0), Mf = div(D, d1), lost = sub(M0, Mf);
  const lostAsked = variant === "MOISTURE_LOST";
  const lines = [
    title(c, 0),
    dryingFixed(c),
    c.t(
      `Before drying the dry part is 100% − ${pct(m0)} = ${pct(d0)}: dry matter = ${M(`${m(M0)}\\times${m(d0)}=${m(D)}`)} ${c.unit}.`,
      `सुखाने से पहले सूखा भाग 100% − ${pct(m0)} = ${pct(d0)} है: सूखा पदार्थ = ${M(`${m(M0)}\\times${m(d0)}=${m(D)}`)} ${c.unit}।`,
      `ਸੁਕਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸੁੱਕਾ ਹਿੱਸਾ 100% − ${pct(m0)} = ${pct(d0)} ਹੈ: ਸੁੱਕਾ ਪਦਾਰਥ = ${M(`${m(M0)}\\times${m(d0)}=${m(D)}`)} ${c.unit}।`,
    ),
    c.t(
      `After drying the moisture is ${pct(m1)}, so the same ${c.q(D)} is 100% − ${pct(m1)} = ${pct(d1)} of the new mass: new mass = ${M(divide(D, d1))} ${c.unit}.`,
      `सुखाने के बाद नमी ${pct(m1)} है, इसलिए यही ${c.q(D)} नए भार का 100% − ${pct(m1)} = ${pct(d1)} है: नया भार = ${M(divide(D, d1))} ${c.unit}।`,
      `ਸੁਕਾਉਣ ਤੋਂ ਬਾਅਦ ਨਮੀ ${pct(m1)} ਹੈ, ਇਸ ਲਈ ਇਹੀ ${c.q(D)} ਨਵੇਂ ਭਾਰ ਦਾ 100% − ${pct(m1)} = ${pct(d1)} ਹੈ: ਨਵਾਂ ਭਾਰ = ${M(divide(D, d1))} ${c.unit}।`,
    ),
  ];
  if (lostAsked) {
    lines.push(amountLine(c, c.t("Moisture lost", "घटी हुई नमी", "ਘਟੀ ਹੋਈ ਨਮੀ"), `${m(M0)}-${m(Mf)}=${m(lost)}`));
  }
  return { answer: lostAsked ? lost : Mf, lines };
};

/** QL-047: original mass from the dried mass and the two moisture percentages. */
const moistureInverse: Builder = (s, c) => {
  const Mf = parse(s.finalMass), m0 = parse(s.initialMoisture), m1 = parse(s.finalMoisture);
  const d0 = sub(ONE, m0), d1 = sub(ONE, m1);
  if (!positive(Mf, d0, d1, sub(m0, m1))) return null;
  const D = mul(Mf, d1), answer = div(D, d0);
  return {
    answer,
    lines: [
      title(c, 0),
      c.t(
        "Drying removes only water, so the dry matter is the same before and after drying. Start from the batch you know fully.",
        "सुखाने पर केवल पानी निकलता है, इसलिए सूखा पदार्थ पहले और बाद में बराबर रहता है। जिस बैच की पूरी जानकारी है, वहीं से शुरू करें।",
        "ਸੁਕਾਉਣ ਨਾਲ ਸਿਰਫ਼ ਪਾਣੀ ਨਿਕਲਦਾ ਹੈ, ਇਸ ਲਈ ਸੁੱਕਾ ਪਦਾਰਥ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਬਰਾਬਰ ਰਹਿੰਦਾ ਹੈ। ਜਿਸ ਬੈਚ ਦੀ ਪੂਰੀ ਜਾਣਕਾਰੀ ਹੈ, ਉੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ।",
      ),
      c.t(
        `Now the moisture is ${pct(m1)}, so the dry part is ${pct(d1)}: dry matter = ${M(`${m(Mf)}\\times${m(d1)}=${m(D)}`)} ${c.unit}.`,
        `अभी नमी ${pct(m1)} है, इसलिए सूखा भाग ${pct(d1)} है: सूखा पदार्थ = ${M(`${m(Mf)}\\times${m(d1)}=${m(D)}`)} ${c.unit}।`,
        `ਹੁਣ ਨਮੀ ${pct(m1)} ਹੈ, ਇਸ ਲਈ ਸੁੱਕਾ ਹਿੱਸਾ ${pct(d1)} ਹੈ: ਸੁੱਕਾ ਪਦਾਰਥ = ${M(`${m(Mf)}\\times${m(d1)}=${m(D)}`)} ${c.unit}।`,
      ),
      c.t(
        `Before drying the moisture was ${pct(m0)}, so these ${c.q(D)} were only ${pct(d0)} of the original mass: original mass = ${M(divide(D, d0))} ${c.unit}.`,
        `सुखाने से पहले नमी ${pct(m0)} थी, इसलिए यही ${c.q(D)} मूल भार का केवल ${pct(d0)} था: मूल भार = ${M(divide(D, d0))} ${c.unit}।`,
        `ਸੁਕਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਨਮੀ ${pct(m0)} ਸੀ, ਇਸ ਲਈ ਇਹੀ ${c.q(D)} ਮੂਲ ਭਾਰ ਦਾ ਸਿਰਫ਼ ${pct(d0)} ਸੀ: ਮੂਲ ਭਾਰ = ${M(divide(D, d0))} ${c.unit}।`,
      ),
    ],
  };
};

const BUILDERS: Record<string, Builder> = {
  "MAL-CP004-EFF-COMPONENT-AMOUNT": componentAmount,
  "MAL-CP004-EFF-CONCENTRATION": componentPercent,
  "MAL-CP004-EFF-TOTAL-FROM-COMPONENT-RATE": totalFromComponent,
  "MAL-CP004-EFF-SOLVENT-ADDITION-TARGET": solventAdded,
  "MAL-CP004-EFF-PURE-SOLUTE-ADDITION-TARGET": pureSoluteAdded,
  "MAL-CP004-EFF-EVAPORATION-TARGET": evaporationTarget,
  "MAL-CP004-EFF-FINAL-CONCENTRATION-AFTER-SOLVENT-CHANGE": finalConcentration,
  "MAL-CP004-EFF-INITIAL-TOTAL-FROM-EVAPORATION": initialBeforeEvaporation,
  "MAL-CP004-EFF-MOISTURE-FORWARD": moistureForward,
  "MAL-CP004-EFF-MOISTURE-INVERSE": moistureInverse,
};
const DRYING = new Set(["MAL-CP004-EFF-MOISTURE-FORWARD", "MAL-CP004-EFF-MOISTURE-INVERSE"]);
const DUAL = new Set(["MAL-CP004-EFF-SOLVENT-ADDITION-TARGET", "MAL-CP004-EFF-PURE-SOLUTE-ADDITION-TARGET"]);

export const MAL_CP004_STEP_EXPLANATION_CONTRACTS = Object.freeze(Object.keys(BUILDERS));
export const isMalCp004DualMethodContract = (contractId: unknown) => DUAL.has(String(contractId));

/** Numbers in an answer text: "37 1/2%" → 37,1,2; "20 litres" → 20. */
function answerTokens(text: string): string {
  return (text.replace(/(\d),(?=\d{2,3}\b)/gu, "$1").match(/\d+(?:\.\d+)?/gu) ?? []).join(",");
}
function numberTokens(x: Fr): string {
  if (x.d === 1) return String(x.n);
  const w = Math.trunc(x.n / x.d), rem = x.n - w * x.d;
  return [...(w ? [String(w)] : []), String(rem), String(x.d)].join(",");
}
/** "60 लीटर घोल में 33 1/3% …" → {"60", "33 1/3"} */
function stemNumbers(stem: string): Set<string> {
  return new Set(stem.match(/\d+(?: \d+\/\d+)?/gu) ?? []);
}
/** The dissolved item named in a stem, longest name first; null if none or ambiguous. */
function findItem(stem: string, language: MalLang): readonly [string, string, string, string, string] | null {
  const col = language === "en" ? 0 : language === "hi" ? 1 : 3;
  let rest = language === "en" ? stem.toLowerCase() : stem;
  const hits = new Set<number>();
  ITEMS.forEach((item, index) => {
    if (rest.includes(item[col])) {
      hits.add(index);
      rest = rest.split(item[col]).join("#");
    }
  });
  return hits.size === 1 ? ITEMS[[...hits][0]] : null;
}

/**
 * Build the step explanation for one CP-004 question.
 * @param parameters the English question's frozen parameters (contractId, exactState)
 * @param stem the stem in `language` (names the item and tells which numbers were given)
 * @param frozenAnswer the English answer text (correct option)
 * @param answerText the answer text in `language` (correct option)
 * @param cross the localized alligation diagram line, required for QL-041/042
 * Returns null when the contract is unknown, the item cannot be named, or the
 * re-derived answer disagrees with the frozen answer.
 */
export function buildMalCp004StepExplanation(
  parameters: Record<string, any> | undefined,
  language: MalLang,
  stem: string,
  frozenAnswer: string,
  answerText: string,
  cross?: string,
): string[] | null {
  try {
    const contractId = String(parameters?.contractId ?? "");
    const builder = BUILDERS[contractId];
    const state = parameters?.exactState;
    if (!builder || !state) return null;
    const t: Pick = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
    const kg = DRYING.has(contractId);
    const unitWord = (a: Fr) =>
      kg
        ? t("kg", "किग्रा", "ਕਿਲੋਗ੍ਰਾਮ")
        : t(a.n === a.d ? "litre" : "litres", "लीटर", "ਲੀਟਰ");
    let X = "", Xo = "";
    if (!kg) {
      const item = findItem(stem, language);
      if (!item) return null;
      [X, Xo] = language === "en" ? [item[0], item[0]] : language === "hi" ? [item[1], item[2]] : [item[3], item[4]];
    }
    const ctx: Ctx = {
      t,
      X,
      Xo,
      q: (a) => `${plain(a)} ${unitWord(a)}`,
      unit: unitWord(fr(2)),
      cross,
      stemNumbers: stemNumbers(stem),
    };
    const built = builder(state, ctx, String(parameters?.representationVariant ?? ""));
    if (!built) return null;
    if (numberTokens(built.answer) !== answerTokens(frozenAnswer)) return null;
    if (answerTokens(answerText) !== answerTokens(frozenAnswer)) return null;
    const lines = [...built.lines, t(`Answer: ${answerText}`, `उत्तर: ${answerText}`, `ਉੱਤਰ: ${answerText}`)];
    const out = language === "en"
      ? lines.map((l) => l.replace(/(^|\. )([a-z])(?=[a-z-]{1,})/gu, (_m, p: string, ch: string) => p + ch.toUpperCase()))
      : lines;
    if (new Set(out).size !== out.length) return null;
    if (out.some((l) => /NaN|undefined|Infinity|\[object/u.test(l))) return null;
    return out;
  } catch {
    return null;
  }
}

/**
 * Apply the CP-004 step explanation to a question: `base` is the English
 * question (frozen parameters and answer), `localized` the same question in
 * `language`. Both `lines` and `visibleLines` get the same text so every reader
 * shows one explanation. The question is returned unchanged whenever the
 * builder returns null.
 */
export function withMalCp004StepExplanation<T>(base: unknown, localized: T, language: MalLang): T {
  const english = base as Record<string, any>;
  const target = localized as unknown as Record<string, any>;
  const parameters = english?.parameters as Record<string, any> | undefined;
  let cross: string | undefined;
  if (isMalCp004DualMethodContract(parameters?.contractId)) {
    const directive = target?.explanation?.optionalHelp?.alternativeMethod?.visualDirective;
    if (typeof directive !== "string" || !directive.startsWith("[[EXAMTREE_ALLIGATION_SVG_V1:")) return localized;
    cross = directive;
  }
  const lines = buildMalCp004StepExplanation(
    parameters,
    language,
    String(target?.stem ?? ""),
    String(english?.options?.[english.correctIndex] ?? ""),
    String(target?.options?.[target.correctIndex] ?? ""),
    cross,
  );
  if (!lines) return localized;
  return {
    ...target,
    explanation: { ...(target.explanation ?? {}), lines, visibleLines: lines },
  } as unknown as T;
}
