/**
 * Step-by-step explanations for MAL-CP-005 (adulteration and profit) in
 * English, Hindi and Punjabi, written natively per language from each
 * question's own numbers.
 *
 * The free-water questions open with why water is profit (it costs nothing but
 * sells at the full price); the paid-blend questions say that both items cost
 * money. QL-055/058 show the full weighted-average working instead of "solving
 * this equation gives". Same policy as CP-001/CP-004: each builder re-derives
 * the answer from the frozen parameters and returns null if it disagrees with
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
/** Math-mode number: 20, \frac{1}{3}, 76\frac{4}{5} */
function m(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  return w === 0 ? `\\frac{${a.n}}{${a.d}}` : `${w}\\frac{${a.n - w * a.d}}{${a.d}}`;
}
const M = (tex: string) => `\\(${tex}\\)`;
/** Multiplier as an improper fraction: \frac{16}{15}, 2 */
const f = (a: Fr) => (a.d === 1 ? String(a.n) : `\\frac{${a.n}}{${a.d}}`);
/** Prose number as in stems and options: 20, 6 2/3 */
function plain(a: Fr): string {
  if (a.d === 1) return String(a.n);
  const w = Math.trunc(a.n / a.d);
  return w === 0 ? `${a.n}/${a.d}` : `${w} ${a.n - w * a.d}/${a.d}`;
}
/** a : b reduced to whole numbers */
function ratio(a: Fr, b: Fr): [number, number] {
  const l = (a.d * b.d) / gcd(a.d, b.d);
  const x = (a.n * l) / a.d, y = (b.n * l) / b.d;
  const g = gcd(x, y) || 1;
  return [x / g, y / g];
}
function ratioText(a: Fr, b: Fr): string {
  const [x, y] = ratio(a, b);
  const raw = `${plain(a)} : ${plain(b)}`;
  return raw === `${x} : ${y}` ? raw : `${raw} = ${x} : ${y}`;
}

/** Item names as the stems write them: en → hi spellings, pa spellings (first that appears in the stem wins). */
const ITEMS: ReadonlyArray<readonly [string, readonly string[], readonly string[]]> = [
  ["herbal drink concentrate", ["हर्बल पेय कंसन्ट्रेट"], ["ਹਰਬਲ ਪੇਅ ਕਨਸਨਟ੍ਰੇਟ"]],
  ["lemon concentrate", ["नींबू कंसन्ट्रेट"], ["ਨਿੰਬੂ ਕਨਸਨਟ੍ਰੇਟ"]],
  ["drink concentrate", ["पेय कंसन्ट्रेट"], ["ਪੇਅ ਕਨਸਨਟ੍ਰੇਟ"]],
  ["glucose syrup", ["ग्लूकोज़ शरबत"], ["ਗਲੂਕੋਜ਼ ਸ਼ਰਬਤ"]],
  ["sugar syrup", ["चीनी शरबत"], ["ਚੀਨੀ ਸ਼ਰਬਤ"]],
  ["rose syrup", ["गुलाब शरबत"], ["ਗੁਲਾਬ ਸ਼ਰਬਤ"]],
  ["orange juice", ["संतरा रस"], ["ਸੰਤਰਾ ਰਸ"]],
  ["fruit juice", ["फल रस", "फलों का रस"], ["ਫਲ ਰਸ", "ਫਲਾਂ ਦਾ ਰਸ"]],
  ["mango juice", ["आम रस"], ["ਅੰਬ ਰਸ"]],
  ["apple juice", ["सेब रस"], ["ਸੇਬ ਰਸ"]],
  ["milk", ["दूध"], ["ਦੁੱਧ"]],
  ["honey", ["शहद"], ["ਸ਼ਹਿਦ"]],
  ["premium tea", ["प्रीमियम चाय"], ["ਪ੍ਰੀਮੀਅਮ ਚਾਹ"]],
  ["lower-grade tea", ["निम्न-ग्रेड चाय"], ["ਹੇਠਲਾ-ਗ੍ਰੇਡ ਚਾਹ"]],
  ["ordinary tea", ["सामान्य चाय"], ["ਸਧਾਰਣ ਚਾਹ"]],
  ["Assam tea", ["असम चाय"], ["ਅਸਾਮ ਚਾਹ"]],
  ["premium coffee", ["प्रीमियम कॉफी"], ["ਪ੍ਰੀਮੀਅਮ ਕੌਫੀ"]],
  ["chicory", ["चिकोरी"], ["ਚਿਕੋਰੀ"]],
  ["mustard oil", ["सरसों का तेल"], ["ਸਰੋਂ ਦਾ ਤੇਲ", "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ"]],
  ["refined oil", ["परिष्कृत तेल"], ["ਸੁਧਾਰਿਆ ਤੇਲ"]],
  ["pure ghee", ["शुद्ध घी"], ["ਸ਼ੁੱਧ ਘਿਉ"]],
  ["vanaspati", ["वनस्पति"], ["ਵਨਸਪਤੀ"]],
  ["basmati rice", ["बासमती चावल"], ["ਬਾਸਮਤੀ ਚੌਲ"]],
  ["premium rice", ["प्रीमियम चावल"], ["ਪ੍ਰੀਮੀਅਮ ਚੌਲ"]],
  ["lower-grade rice", ["निम्न-ग्रेड चावल"], ["ਹੇਠਲਾ-ਗ੍ਰੇਡ ਚੌਲ"]],
  ["ordinary rice", ["सामान्य चावल"], ["ਸਧਾਰਣ ਚੌਲ"]],
  ["premium wheat", ["प्रीमियम गेहूँ"], ["ਪ੍ਰੀਮੀਅਮ ਕਣਕ"]],
  ["lower-grade wheat", ["निम्न-ग्रेड गेहूँ"], ["ਹੇਠਲਾ-ਗ੍ਰੇਡ ਕਣਕ"]],
  ["premium pulses", ["प्रीमियम दालें"], ["ਪ੍ਰੀਮੀਅਮ ਦਾਲਾਂ"]],
  ["lower-grade pulses", ["निम्न-ग्रेड दालें"], ["ਹੇਠਲਾ-ਗ੍ਰੇਡ ਦਾਲਾਂ"]],
  ["premium lentils", ["प्रीमियम दाल"], ["ਪ੍ਰੀਮੀਅਮ ਦਾਲ"]],
  ["ordinary lentils", ["सामान्य दाल"], ["ਸਧਾਰਣ ਦਾਲ"]],
];

type Pick = (en: string, hi: string, pa: string) => string;
interface Ctx {
  t: Pick;
  /** costly item (pure product) and the cheaper/free one */
  P: string;
  A: string;
  /** the same names before a postposition (hi/pa oblique case) */
  Po: string;
  Ao: string;
  /** "1 litre" / "3 litres" / "3 लीटर" */
  q: (a: Fr) => string;
  /** "kg" / "लीटर" */
  u: string;
  /** "per litre" / "प्रति लीटर" */
  per: string;
  svg?: string;
}
interface Built { lines: string[]; answer: Fr[] }
type Builder = (r: Record<string, any>, c: Ctx) => Built | null;

function title(c: Ctx, n: 0 | 1 | 2): string {
  if (n === 0) return c.t("Simple Method", "सरल विधि", "ਸੌਖਾ ਤਰੀਕਾ");
  if (n === 1) return c.t("Method 1 — Simple Method", "विधि 1 — सरल विधि", "ਤਰੀਕਾ 1 — ਸੌਖਾ ਤਰੀਕਾ");
  return c.t("Method 2 — Alligation Cross", "विधि 2 — मिश्रण का क्रॉस नियम", "ਤਰੀਕਾ 2 — ਮਿਸ਼ਰਣ ਦਾ ਕ੍ਰਾਸ ਨਿਯਮ");
}
const rs = (a: Fr) => `₹${plain(a)}`;
const rate = (c: Ctx, a: Fr) => `₹${plain(a)} ${c.per}`;
const pureP = (c: Ctx) => c.t(`pure ${c.P}`, `शुद्ध ${c.P}`, `ਸ਼ੁੱਧ ${c.P}`);

/** The idea behind every free-water question, said with this question's item. */
const waterIsProfit = (c: Ctx) =>
  c.t(
    `The seller pays only for the ${c.P} but charges the same price for the added water. The money received for that water is the profit.`,
    `विक्रेता ने केवल ${c.Po} के पैसे दिए। मिलाया हुआ पानी भी उसी भाव पर बिका, इसलिए पानी के बदले मिली रकम ही लाभ है।`,
    `ਦੁਕਾਨਦਾਰ ਨੇ ਸਿਰਫ਼ ${c.Po} ਦੇ ਪੈਸੇ ਦਿੱਤੇ। ਮਿਲਾਇਆ ਪਾਣੀ ਵੀ ਉਸੇ ਭਾਅ ਵਿਕਿਆ, ਇਸ ਲਈ ਪਾਣੀ ਬਦਲੇ ਮਿਲੀ ਰਕਮ ਹੀ ਮੁਨਾਫ਼ਾ ਹੈ।`,
  );
/** Profit % = water ÷ pure × 100, the rule the free-water questions turn on. */
const freeRule = (c: Ctx) =>
  c.t(
    `Profit % = water ÷ pure ${c.P} × 100 (profit is on the cost, and only the ${c.P} has a cost).`,
    `लाभ % = पानी ÷ शुद्ध ${c.P} × 100 (लाभ लागत पर निकलता है, और लागत केवल ${c.Po} की है)।`,
    `ਲਾਭ % = ਪਾਣੀ ÷ ਸ਼ੁੱਧ ${c.P} × 100 (ਲਾਭ ਲਾਗਤ ਉੱਤੇ ਨਿਕਲਦਾ ਹੈ, ਅਤੇ ਲਾਗਤ ਸਿਰਫ਼ ${c.Po} ਦੀ ਹੈ)।`,
  );
/** Cost price from a selling price and a profit %. */
function costFromSelling(c: Ctx, s: Fr, g: Fr, cost: Fr): string {
  const tex = `${m(s)}\\times${f(div(HUNDRED, add(HUNDRED, g)))}=${m(cost)}`;
  return c.t(
    `First find what the mixture must cost for ${plain(g)}% profit: cost = selling price × 100 ÷ (100 + ${plain(g)}) = ${M(tex)}, so ${rate(c, cost)}.`,
    `पहले देखें कि ${plain(g)}% लाभ के लिए मिश्रण की लागत कितनी होनी चाहिए: लागत = विक्रय मूल्य × 100 ÷ (100 + ${plain(g)}) = ${M(tex)}, यानी ${rate(c, cost)}।`,
    `ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ${plain(g)}% ਲਾਭ ਲਈ ਮਿਸ਼ਰਣ ਦੀ ਲਾਗਤ ਕਿੰਨੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ: ਲਾਗਤ = ਵਿਕਰੀ ਮੁੱਲ × 100 ÷ (100 + ${plain(g)}) = ${M(tex)}, ਭਾਵ ${rate(c, cost)}।`,
  );
}
/** Selling price from a cost and a profit %. */
function sellingFromCost(c: Ctx, cost: Fr, g: Fr, s: Fr): string {
  const tex = `${m(cost)}\\times${f(div(add(HUNDRED, g), HUNDRED))}=${m(s)}`;
  return c.t(
    `Add ${plain(g)}% profit to this cost: selling price = cost × (100 + ${plain(g)}) ÷ 100 = ${M(tex)}, so ${rate(c, s)}.`,
    `इस लागत पर ${plain(g)}% लाभ जोड़ें: विक्रय मूल्य = लागत × (100 + ${plain(g)}) ÷ 100 = ${M(tex)}, यानी ${rate(c, s)}।`,
    `ਇਸ ਲਾਗਤ ਉੱਤੇ ${plain(g)}% ਲਾਭ ਜੋੜੋ: ਵਿਕਰੀ ਮੁੱਲ = ਲਾਗਤ × (100 + ${plain(g)}) ÷ 100 = ${M(tex)}, ਭਾਵ ${rate(c, s)}।`,
  );
}
function profitPercentLine(c: Ctx, revenue: Fr, cost: Fr, answer: Fr): string {
  const tex = `\\frac{${m(revenue)}-${m(cost)}}{${m(cost)}}\\times100=${m(answer)}\\%`;
  return c.t(
    `Profit % = (selling price − cost) ÷ cost × 100 = ${M(tex)}.`,
    `लाभ % = (विक्रय मूल्य − लागत) ÷ लागत × 100 = ${M(tex)}।`,
    `ਲਾਭ % = (ਵਿਕਰੀ ਮੁੱਲ − ਲਾਗਤ) ÷ ਲਾਗਤ × 100 = ${M(tex)}।`,
  );
}

// ---------------------------------------------------------------- builders

/** QL-048: profit % from the pure and water quantities. */
const profitFromQuantities: Builder = (r, c) => {
  const p = parse(r.pureQuantity), w = parse(r.adulterantQuantity);
  if (!positive(p, w)) return null;
  const total = add(p, w), answer = mul(div(w, p), HUNDRED);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      c.t(
        `The seller pays for ${c.q(p)} of ${c.P} but sells ${c.q(total)}: the extra ${c.q(w)} is profit on a cost of ${c.q(p)}.`,
        `विक्रेता ${plain(p)} ${c.u} ${c.Po} का दाम देता है, पर ${plain(total)} ${c.u} बेचता है: अतिरिक्त ${plain(w)} ${c.u} ही ${plain(p)} ${c.u} की लागत पर लाभ है।`,
        `ਵਿਕਰੇਤਾ ${plain(p)} ${c.u} ${c.Po} ਦਾ ਮੁੱਲ ਦਿੰਦਾ ਹੈ, ਪਰ ${plain(total)} ${c.u} ਵੇਚਦਾ ਹੈ: ਵਾਧੂ ${plain(w)} ${c.u} ਹੀ ${plain(p)} ${c.u} ਦੀ ਲਾਗਤ ਉੱਤੇ ਲਾਭ ਹੈ।`,
      ),
      c.t(
        `Profit % = ${M(`\\frac{${m(w)}}{${m(p)}}\\times100=${m(answer)}\\%`)}. Divide by the ${c.q(p)} that cost money, not by the ${c.q(total)} sold.`,
        `लाभ % = ${M(`\\frac{${m(w)}}{${m(p)}}\\times100=${m(answer)}\\%`)}। लागत वाले ${plain(p)} ${c.u} से भाग दें, बेचे गए ${plain(total)} ${c.u} से नहीं।`,
        `ਲਾਭ % = ${M(`\\frac{${m(w)}}{${m(p)}}\\times100=${m(answer)}\\%`)}। ਲਾਗਤ ਵਾਲੇ ${plain(p)} ${c.u} ਨਾਲ ਭਾਗ ਦਿਓ, ਵੇਚੇ ${plain(total)} ${c.u} ਨਾਲ ਨਹੀਂ।`,
      ),
    ],
  };
};

/** QL-049: pure : water ratio for a target profit. */
const ratioFromProfit: Builder = (r, c) => {
  const g = parse(r.targetProfitPercent);
  if (!positive(g)) return null;
  const [x, y] = ratio(HUNDRED, g);
  return {
    answer: [fr(x), fr(y)],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      c.t(
        `For ${plain(g)}% profit, the water must be ${plain(g)}% of the pure ${c.P}: for every 100 parts of ${c.P}, add ${plain(g)} parts of water.`,
        `${plain(g)}% लाभ के लिए पानी शुद्ध ${c.Po} का ${plain(g)}% होना चाहिए: ${c.Po} के हर 100 भाग में ${plain(g)} भाग पानी मिलाएँ।`,
        `${plain(g)}% ਲਾਭ ਲਈ ਪਾਣੀ ਸ਼ੁੱਧ ${c.Po} ਦਾ ${plain(g)}% ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ: ${c.Po} ਦੇ ਹਰ 100 ਹਿੱਸਿਆਂ ਵਿੱਚ ${plain(g)} ਹਿੱਸੇ ਪਾਣੀ ਮਿਲਾਓ।`,
      ),
      c.t(
        `Pure ${c.P} : water = ${ratioText(HUNDRED, g)}.`,
        `शुद्ध ${c.P} : पानी = ${ratioText(HUNDRED, g)}।`,
        `ਸ਼ੁੱਧ ${c.P} : ਪਾਣੀ = ${ratioText(HUNDRED, g)}।`,
      ),
    ],
  };
};

/** QL-050: water to add to a known pure quantity for a target profit. */
const waterFromPure: Builder = (r, c) => {
  const p = parse(r.pureQuantity), g = parse(r.targetProfitPercent);
  if (!positive(p, g)) return null;
  const answer = div(mul(p, g), HUNDRED);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      freeRule(c),
      c.t(
        `So the water must be ${plain(g)}% = ${M(f(div(g, HUNDRED)))} of ${c.q(p)}: water = ${M(`${m(p)}\\times${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}.`,
        `इसलिए पानी ${plain(p)} ${c.u} का ${plain(g)}% = ${M(f(div(g, HUNDRED)))} होगा: पानी = ${M(`${m(p)}\\times${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}।`,
        `ਇਸ ਲਈ ਪਾਣੀ ${plain(p)} ${c.u} ਦਾ ${plain(g)}% = ${M(f(div(g, HUNDRED)))} ਹੋਵੇਗਾ: ਪਾਣੀ = ${M(`${m(p)}\\times${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}।`,
      ),
    ],
  };
};

/** QL-051: pure quantity from the water added and the profit. */
const pureFromWater: Builder = (r, c) => {
  const w = parse(r.adulterantQuantity), g = parse(r.targetProfitPercent);
  if (!positive(w, g)) return null;
  const answer = div(mul(w, HUNDRED), g);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      freeRule(c),
      c.t(
        `So the ${c.q(w)} of water is ${plain(g)}% = ${M(f(div(g, HUNDRED)))} of the pure ${c.P}: pure ${c.P} = ${M(`${m(w)}\\div${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}.`,
        `इसलिए ${plain(w)} ${c.u} पानी शुद्ध ${c.Po} का ${plain(g)}% = ${M(f(div(g, HUNDRED)))} है: शुद्ध ${c.P} = ${M(`${m(w)}\\div${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}।`,
        `ਇਸ ਲਈ ${plain(w)} ${c.u} ਪਾਣੀ ਸ਼ੁੱਧ ${c.Po} ਦਾ ${plain(g)}% = ${M(f(div(g, HUNDRED)))} ਹੈ: ਸ਼ੁੱਧ ${c.P} = ${M(`${m(w)}\\div${f(div(g, HUNDRED))}=${m(answer)}`)} ${c.u}।`,
      ),
    ],
  };
};

/** QL-052: water as a % of the mixture from the profit. */
const waterPercentFromProfit: Builder = (r, c) => {
  const g = parse(r.targetProfitPercent);
  if (!positive(g)) return null;
  const mix = add(HUNDRED, g), answer = mul(div(g, mix), HUNDRED);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      c.t(
        `${plain(g)}% profit means ${plain(g)} parts of water for every 100 parts of pure ${c.P}, so the mixture has 100 + ${plain(g)} = ${plain(mix)} parts.`,
        `${plain(g)}% लाभ का अर्थ है शुद्ध ${c.Po} के हर 100 भाग में ${plain(g)} भाग पानी, इसलिए मिश्रण 100 + ${plain(g)} = ${plain(mix)} भाग है।`,
        `${plain(g)}% ਲਾਭ ਦਾ ਅਰਥ ਹੈ ਸ਼ੁੱਧ ${c.Po} ਦੇ ਹਰ 100 ਹਿੱਸਿਆਂ ਵਿੱਚ ${plain(g)} ਹਿੱਸੇ ਪਾਣੀ, ਇਸ ਲਈ ਮਿਸ਼ਰਣ 100 + ${plain(g)} = ${plain(mix)} ਹਿੱਸੇ ਹੈ।`,
      ),
      c.t(
        `Water % of the mixture = ${M(`\\frac{${m(g)}}{${m(mix)}}\\times100=${m(answer)}\\%`)}. The ${plain(g)}% is water compared with the ${c.P}, not with the mixture.`,
        `मिश्रण में पानी % = ${M(`\\frac{${m(g)}}{${m(mix)}}\\times100=${m(answer)}\\%`)}। ${plain(g)}% पानी की तुलना ${c.Po} से है, मिश्रण से नहीं।`,
        `ਮਿਸ਼ਰਣ ਵਿੱਚ ਪਾਣੀ % = ${M(`\\frac{${m(g)}}{${m(mix)}}\\times100=${m(answer)}\\%`)}। ${plain(g)}% ਪਾਣੀ ਦੀ ਤੁਲਨਾ ${c.Po} ਨਾਲ ਹੈ, ਮਿਸ਼ਰਣ ਨਾਲ ਨਹੀਂ।`,
      ),
    ],
  };
};

/** QL-053: profit from the water % of the mixture. */
const profitFromWaterPercent: Builder = (r, c) => {
  const a = parse(r.adulterantPercentOfMixture);
  const paid = sub(HUNDRED, a);
  if (!positive(a, paid)) return null;
  const answer = mul(div(a, paid), HUNDRED);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      waterIsProfit(c),
      c.t(
        `Take 100 parts of mixture: ${plain(a)} parts are free water and ${plain(paid)} parts are ${c.P} that cost money.`,
        `100 भाग मिश्रण लें: ${plain(a)} भाग मुफ़्त पानी है और ${plain(paid)} भाग लागत वाला ${c.P} है।`,
        `100 ਹਿੱਸੇ ਮਿਸ਼ਰਣ ਲਵੋ: ${plain(a)} ਹਿੱਸੇ ਮੁਫ਼ਤ ਪਾਣੀ ਹੈ ਅਤੇ ${plain(paid)} ਹਿੱਸੇ ਲਾਗਤ ਵਾਲਾ ${c.P} ਹੈ।`,
      ),
      c.t(
        `Profit % = free ÷ paid × 100 = ${M(`\\frac{${m(a)}}{${m(paid)}}\\times100=${m(answer)}\\%`)}. Divide by the ${plain(paid)} paid parts, not by 100.`,
        `लाभ % = मुफ़्त ÷ लागत वाला × 100 = ${M(`\\frac{${m(a)}}{${m(paid)}}\\times100=${m(answer)}\\%`)}। लागत वाले ${plain(paid)} भाग से भाग दें, 100 से नहीं।`,
        `ਲਾਭ % = ਮੁਫ਼ਤ ÷ ਲਾਗਤ ਵਾਲਾ × 100 = ${M(`\\frac{${m(a)}}{${m(paid)}}\\times100=${m(answer)}\\%`)}। ਲਾਗਤ ਵਾਲੇ ${plain(paid)} ਹਿੱਸਿਆਂ ਨਾਲ ਭਾਗ ਦਿਓ, 100 ਨਾਲ ਨਹੀਂ।`,
      ),
    ],
  };
};

/** QL-054: profit % of a pure : water batch sold at a given rate. */
const freeBlendProfit: Builder = (r, c) => {
  const pq = parse(r.pureQuantity), aq = parse(r.adulterantQuantity), cost1 = parse(r.pureUnitCost), s = parse(r.sellingRate);
  if (!positive(pq, aq, cost1, s)) return null;
  const total = add(pq, aq), cost = mul(pq, cost1), revenue = mul(total, s);
  const answer = mul(div(sub(revenue, cost), cost), HUNDRED);
  if (answer.n <= 0) return null;
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      c.t(
        `Take one batch: ${c.q(pq)} of ${c.P} and ${c.q(aq)} of water. Only the ${c.P} costs money: cost = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, so ${rs(cost)}.`,
        `एक बैच लें: ${plain(pq)} ${c.u} ${c.P} और ${plain(aq)} ${c.u} पानी। लागत केवल ${c.Po} की है: लागत = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, यानी ${rs(cost)}।`,
        `ਇੱਕ ਬੈਚ ਲਵੋ: ${plain(pq)} ${c.u} ${c.P} ਅਤੇ ${plain(aq)} ${c.u} ਪਾਣੀ। ਲਾਗਤ ਸਿਰਫ਼ ${c.Po} ਦੀ ਹੈ: ਲਾਗਤ = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, ਭਾਵ ${rs(cost)}।`,
      ),
      c.t(
        `All ${c.q(total)} are sold at ${rate(c, s)}: selling price = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, so ${rs(revenue)}.`,
        `पूरे ${plain(total)} ${c.u} ${rate(c, s)} पर बिकते हैं: विक्रय मूल्य = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, यानी ${rs(revenue)}।`,
        `ਪੂਰੇ ${plain(total)} ${c.u} ${rate(c, s)} ਉੱਤੇ ਵਿਕਦੇ ਹਨ: ਵਿਕਰੀ ਮੁੱਲ = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, ਭਾਵ ${rs(revenue)}।`,
      ),
      profitPercentLine(c, revenue, cost, answer),
    ],
  };
};

/** QL-055 / QL-058: ratio for a target profit at a given selling rate (dual method). */
function blendRatio(r: Record<string, any>, c: Ctx, cheaperCost: Fr): Built | null {
  const high = parse(r.pureUnitCost), s = parse(r.sellingRate), g = parse(r.targetProfitPercent);
  if (!c.svg || !positive(high, s, g)) return null;
  const mean = div(mul(s, HUNDRED), add(HUNDRED, g));
  const dHigh = sub(high, mean), dLow = sub(mean, cheaperCost);
  if (!positive(dHigh, dLow)) return null;
  const [x, y] = ratio(dLow, dHigh);
  const free = cheaperCost.n === 0;
  const eq = `\\frac{${m(high)}x+${m(cheaperCost)}y}{x+y}=${m(mean)}`;
  const expand = `${m(high)}x+${m(cheaperCost)}y=${m(mean)}x+${m(mean)}y`;
  const solved = `${m(dHigh)}x=${m(dLow)}y`;
  return {
    answer: [fr(x), fr(y)],
    lines: [
      title(c, 1),
      costFromSelling(c, s, g, mean),
      c.t(
        `Weighted-average cost: let the mixture have x ${c.u} of ${c.P} (₹${plain(high)}) and y ${c.u} of ${c.A} (₹${plain(cheaperCost)}). Then ${M(eq)}.`,
        `भारित औसत लागत: मिश्रण में ${c.P} x ${c.u} (₹${plain(high)}) और ${c.A} y ${c.u} (₹${plain(cheaperCost)}) मानें। तब ${M(eq)}।`,
        `ਭਾਰਿਤ ਔਸਤ ਲਾਗਤ: ਮਿਸ਼ਰਣ ਵਿੱਚ ${c.P} x ${c.u} (₹${plain(high)}) ਅਤੇ ${c.A} y ${c.u} (₹${plain(cheaperCost)}) ਮੰਨੋ। ਤਦ ${M(eq)}।`,
      ),
      c.t(
        `Multiply out: ${M(expand)}, so ${M(solved)}.`,
        `गुणा करके: ${M(expand)}, इसलिए ${M(solved)}।`,
        `ਗੁਣਾ ਕਰਕੇ: ${M(expand)}, ਇਸ ਲਈ ${M(solved)}।`,
      ),
      c.t(
        `So x : y = ${ratioText(dLow, dHigh)}.`,
        `इसलिए x : y = ${ratioText(dLow, dHigh)}।`,
        `ਇਸ ਲਈ x : y = ${ratioText(dLow, dHigh)}।`,
      ),
      title(c, 2),
      c.svg,
      c.t(
        `Put the cost ₹${plain(mean)} in the middle, not the selling price. ${free ? `Water costs ₹0. ` : ""}${c.P} gets ${plain(mean)} − ${plain(cheaperCost)} = ${plain(dLow)} and ${c.A} gets ${plain(high)} − ${plain(mean)} = ${plain(dHigh)}, so ${c.P} : ${c.A} = ${ratioText(dLow, dHigh)}.`,
        `बीच में लागत ₹${plain(mean)} रखें, विक्रय मूल्य नहीं। ${free ? "पानी की लागत ₹0 है। " : ""}${c.Po} को ${plain(mean)} − ${plain(cheaperCost)} = ${plain(dLow)} और ${c.Ao} को ${plain(high)} − ${plain(mean)} = ${plain(dHigh)} मिलता है, इसलिए ${c.P} : ${c.A} = ${ratioText(dLow, dHigh)}।`,
        `ਵਿਚਕਾਰ ਲਾਗਤ ₹${plain(mean)} ਰੱਖੋ, ਵਿਕਰੀ ਮੁੱਲ ਨਹੀਂ। ${free ? "ਪਾਣੀ ਦੀ ਲਾਗਤ ₹0 ਹੈ। " : ""}${c.Po} ਨੂੰ ${plain(mean)} − ${plain(cheaperCost)} = ${plain(dLow)} ਅਤੇ ${c.Ao} ਨੂੰ ${plain(high)} − ${plain(mean)} = ${plain(dHigh)} ਮਿਲਦਾ ਹੈ, ਇਸ ਲਈ ${c.P} : ${c.A} = ${ratioText(dLow, dHigh)}।`,
      ),
    ],
  };
}

/** QL-056: selling rate for a pure : water batch and a target profit. */
const freeBlendSellingRate: Builder = (r, c) => {
  const pq = parse(r.pureQuantity), aq = parse(r.adulterantQuantity), cost1 = parse(r.pureUnitCost), g = parse(r.targetProfitPercent);
  if (!positive(pq, aq, cost1, g)) return null;
  const total = add(pq, aq), mean = div(mul(pq, cost1), total), answer = div(mul(mean, add(HUNDRED, g)), HUNDRED);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      c.t(
        `Only the ${c.P} costs money, but the cost is spread over the water too: cost of the mixture = ${M(`\\frac{${m(pq)}\\times${m(cost1)}}{${m(pq)}+${m(aq)}}=${m(mean)}`)}, so ${rate(c, mean)}.`,
        `लागत केवल ${c.Po} की है, पर वह पानी समेत पूरे मिश्रण पर बँटती है: मिश्रण की लागत = ${M(`\\frac{${m(pq)}\\times${m(cost1)}}{${m(pq)}+${m(aq)}}=${m(mean)}`)}, यानी ${rate(c, mean)}।`,
        `ਲਾਗਤ ਸਿਰਫ਼ ${c.Po} ਦੀ ਹੈ, ਪਰ ਉਹ ਪਾਣੀ ਸਮੇਤ ਪੂਰੇ ਮਿਸ਼ਰਣ ਉੱਤੇ ਵੰਡੀ ਜਾਂਦੀ ਹੈ: ਮਿਸ਼ਰਣ ਦੀ ਲਾਗਤ = ${M(`\\frac{${m(pq)}\\times${m(cost1)}}{${m(pq)}+${m(aq)}}=${m(mean)}`)}, ਭਾਵ ${rate(c, mean)}।`,
      ),
      sellingFromCost(c, mean, g, answer),
    ],
  };
};

/** QL-057: profit % when the cheaper ingredient is paid for. */
const cheaperBlendProfit: Builder = (r, c) => {
  const pq = parse(r.pureQuantity), aq = parse(r.adulterantQuantity), c1 = parse(r.pureUnitCost), c2 = parse(r.adulterantUnitCost), s = parse(r.sellingRate);
  if (!positive(pq, aq, c1, c2, s)) return null;
  const total = add(pq, aq), cost = add(mul(pq, c1), mul(aq, c2)), revenue = mul(total, s);
  const answer = mul(div(sub(revenue, cost), cost), HUNDRED);
  if (answer.n <= 0) return null;
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      c.t(
        `Both items cost money here, so add the ${c.A}'s cost too: cost = ${M(`${m(pq)}\\times${m(c1)}+${m(aq)}\\times${m(c2)}=${m(cost)}`)}, so ${rs(cost)}.`,
        `यहाँ दोनों चीज़ों की लागत है, इसलिए ${c.Ao} की लागत भी जोड़ें: लागत = ${M(`${m(pq)}\\times${m(c1)}+${m(aq)}\\times${m(c2)}=${m(cost)}`)}, यानी ${rs(cost)}।`,
        `ਇੱਥੇ ਦੋਵਾਂ ਚੀਜ਼ਾਂ ਦੀ ਲਾਗਤ ਹੈ, ਇਸ ਲਈ ${c.Ao} ਦੀ ਲਾਗਤ ਵੀ ਜੋੜੋ: ਲਾਗਤ = ${M(`${m(pq)}\\times${m(c1)}+${m(aq)}\\times${m(c2)}=${m(cost)}`)}, ਭਾਵ ${rs(cost)}।`,
      ),
      c.t(
        `All ${c.q(total)} are sold at ${rate(c, s)}: selling price = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, so ${rs(revenue)}.`,
        `पूरे ${plain(total)} ${c.u} ${rate(c, s)} पर बिकते हैं: विक्रय मूल्य = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, यानी ${rs(revenue)}।`,
        `ਪੂਰੇ ${plain(total)} ${c.u} ${rate(c, s)} ਉੱਤੇ ਵਿਕਦੇ ਹਨ: ਵਿਕਰੀ ਮੁੱਲ = ${M(`${m(total)}\\times${m(s)}=${m(revenue)}`)}, ਭਾਵ ${rs(revenue)}।`,
      ),
      profitPercentLine(c, revenue, cost, answer),
    ],
  };
};

/** QL-059: selling rate for a paid blend and a target profit. */
const cheaperBlendSellingRate: Builder = (r, c) => {
  const pq = parse(r.pureQuantity), aq = parse(r.adulterantQuantity), c1 = parse(r.pureUnitCost), c2 = parse(r.adulterantUnitCost), g = parse(r.targetProfitPercent);
  if (!positive(pq, aq, c1, c2, g)) return null;
  const mean = div(add(mul(pq, c1), mul(aq, c2)), add(pq, aq)), answer = div(mul(mean, add(HUNDRED, g)), HUNDRED);
  const tex = `\\frac{${m(pq)}\\times${m(c1)}+${m(aq)}\\times${m(c2)}}{${m(pq)}+${m(aq)}}=${m(mean)}`;
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      c.t(
        `Find the mixture's average cost first, then add the profit to it.`,
        `पहले मिश्रण की औसत लागत निकालें, फिर उस पर लाभ जोड़ें।`,
        `ਪਹਿਲਾਂ ਮਿਸ਼ਰਣ ਦੀ ਔਸਤ ਲਾਗਤ ਕੱਢੋ, ਫਿਰ ਉਸ ਉੱਤੇ ਲਾਭ ਜੋੜੋ।`,
      ),
      c.t(
        `Average cost (${c.P} : ${c.A} = ${plain(pq)} : ${plain(aq)}) = ${M(tex)}, so ${rate(c, mean)}.`,
        `औसत लागत (${c.P} : ${c.A} = ${plain(pq)} : ${plain(aq)}) = ${M(tex)}, यानी ${rate(c, mean)}।`,
        `ਔਸਤ ਲਾਗਤ (${c.P} : ${c.A} = ${plain(pq)} : ${plain(aq)}) = ${M(tex)}, ਭਾਵ ${rate(c, mean)}।`,
      ),
      sellingFromCost(c, mean, g, answer),
    ],
  };
};

/** QL-060: total profit after adding free water and raising the rate. */
const profitAfterWaterAndMarkup: Builder = (r, c) => {
  const pq = parse(r.pureQuantity), cost1 = parse(r.pureUnitCost), a = parse(r.adulterantPercentOfPureQuantity), inc = parse(r.sellingPriceIncreasePercent);
  if (!positive(pq, cost1, a, inc)) return null;
  const cost = mul(pq, cost1), water = div(mul(pq, a), HUNDRED), total = add(pq, water);
  const sRate = div(mul(cost1, add(HUNDRED, inc)), HUNDRED), revenue = mul(total, sRate), answer = sub(revenue, cost);
  return {
    answer: [answer],
    lines: [
      title(c, 0),
      c.t(
        `The water is free, so the cost is only the ${c.P}: cost = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, so ${rs(cost)}.`,
        `पानी मुफ़्त है, इसलिए लागत केवल ${c.Po} की है: लागत = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, यानी ${rs(cost)}।`,
        `ਪਾਣੀ ਮੁਫ਼ਤ ਹੈ, ਇਸ ਲਈ ਲਾਗਤ ਸਿਰਫ਼ ${c.Po} ਦੀ ਹੈ: ਲਾਗਤ = ${M(`${m(pq)}\\times${m(cost1)}=${m(cost)}`)}, ਭਾਵ ${rs(cost)}।`,
      ),
      c.t(
        `Water added = ${plain(a)}% of ${plain(pq)} = ${M(`${m(pq)}\\times${f(div(a, HUNDRED))}=${m(water)}`)} ${c.u}, so ${c.q(total)} are sold.`,
        `मिलाया गया पानी = ${plain(pq)} का ${plain(a)}% = ${M(`${m(pq)}\\times${f(div(a, HUNDRED))}=${m(water)}`)} ${c.u}, इसलिए कुल ${plain(total)} ${c.u} बिकता है।`,
        `ਮਿਲਾਇਆ ਪਾਣੀ = ${plain(pq)} ਦਾ ${plain(a)}% = ${M(`${m(pq)}\\times${f(div(a, HUNDRED))}=${m(water)}`)} ${c.u}, ਇਸ ਲਈ ${plain(total)} ${c.u} ਵਿਕਦਾ ਹੈ।`,
      ),
      c.t(
        `Selling rate = ${plain(inc)}% above cost = ${M(`${m(cost1)}\\times${f(div(add(HUNDRED, inc), HUNDRED))}=${m(sRate)}`)}, so selling price = ${M(`${m(total)}\\times${m(sRate)}=${m(revenue)}`)}, i.e. ${rs(revenue)}.`,
        `विक्रय दर = लागत से ${plain(inc)}% अधिक = ${M(`${m(cost1)}\\times${f(div(add(HUNDRED, inc), HUNDRED))}=${m(sRate)}`)}, इसलिए विक्रय मूल्य = ${M(`${m(total)}\\times${m(sRate)}=${m(revenue)}`)}, यानी ${rs(revenue)}।`,
        `ਵਿਕਰੀ ਦਰ = ਲਾਗਤ ਤੋਂ ${plain(inc)}% ਵੱਧ = ${M(`${m(cost1)}\\times${f(div(add(HUNDRED, inc), HUNDRED))}=${m(sRate)}`)}, ਇਸ ਲਈ ਵਿਕਰੀ ਮੁੱਲ = ${M(`${m(total)}\\times${m(sRate)}=${m(revenue)}`)}, ਭਾਵ ${rs(revenue)}।`,
      ),
      c.t(
        `Profit = ${M(`${m(revenue)}-${m(cost)}=${m(answer)}`)}, so ${rs(answer)}.`,
        `लाभ = ${M(`${m(revenue)}-${m(cost)}=${m(answer)}`)}, यानी ${rs(answer)}।`,
        `ਲਾਭ = ${M(`${m(revenue)}-${m(cost)}=${m(answer)}`)}, ਭਾਵ ${rs(answer)}।`,
      ),
    ],
  };
};

const BUILDERS: Record<string, Builder> = {
  FREE_ADULTERANT_PROFIT_FROM_QUANTITIES: profitFromQuantities,
  FREE_ADULTERANT_RATIO_FROM_TARGET_PROFIT: ratioFromProfit,
  FREE_ADULTERANT_QUANTITY_FROM_PURE_AND_TARGET: waterFromPure,
  PURE_QUANTITY_FROM_FREE_ADULTERANT_AND_TARGET: pureFromWater,
  ADULTERANT_PERCENT_FROM_TARGET_PROFIT: waterPercentFromProfit,
  TARGET_PROFIT_FROM_ADULTERANT_PERCENT: profitFromWaterPercent,
  FREE_BLEND_PROFIT_FROM_COST_AND_SELLING_RATE: freeBlendProfit,
  FREE_BLEND_RATIO_FROM_COST_SELLING_RATE_AND_TARGET_PROFIT: (r, c) => blendRatio(r, c, fr(0)),
  FREE_BLEND_SELLING_RATE_FROM_RATIO_AND_TARGET_PROFIT: freeBlendSellingRate,
  CHEAPER_BLEND_PROFIT_FROM_COSTS_QUANTITIES_AND_SELLING_RATE: cheaperBlendProfit,
  CHEAPER_BLEND_RATIO_FROM_COSTS_SELLING_RATE_AND_TARGET_PROFIT: (r, c) => blendRatio(r, c, parse(r.adulterantUnitCost)),
  CHEAPER_BLEND_SELLING_RATE_FROM_RATIO_AND_TARGET_PROFIT: cheaperBlendSellingRate,
  PRICE_INCREASE_AFTER_FREE_ADULTERATION: profitAfterWaterAndMarkup,
};
const PAID_BLEND = new Set([
  "CHEAPER_BLEND_PROFIT_FROM_COSTS_QUANTITIES_AND_SELLING_RATE",
  "CHEAPER_BLEND_RATIO_FROM_COSTS_SELLING_RATE_AND_TARGET_PROFIT",
  "CHEAPER_BLEND_SELLING_RATE_FROM_RATIO_AND_TARGET_PROFIT",
]);
const DUAL = new Set([
  "FREE_BLEND_RATIO_FROM_COST_SELLING_RATE_AND_TARGET_PROFIT",
  "CHEAPER_BLEND_RATIO_FROM_COSTS_SELLING_RATE_AND_TARGET_PROFIT",
]);

export const MAL_CP005_STEP_EXPLANATION_MODES = Object.freeze(Object.keys(BUILDERS));

/** QL-060's parameters carry no mode; it is the only CP-005 shape with a price increase. */
function modeOf(parameters: Record<string, any>): string {
  if (parameters.mode) return String(parameters.mode);
  return parameters.sellingPriceIncreasePercent ? "PRICE_INCREASE_AFTER_FREE_ADULTERATION" : "";
}

function answerTokens(text: string): string {
  return (text.replace(/(\d),(?=\d{2,3}\b)/gu, "$1").match(/\d+(?:\.\d+)?/gu) ?? []).join(",");
}
function numberTokens(xs: Fr[]): string {
  return xs
    .map((x) => {
      if (x.d === 1) return String(x.n);
      const w = Math.trunc(x.n / x.d), rem = x.n - w * x.d;
      return [...(w ? [String(w)] : []), String(rem), String(x.d)].join(",");
    })
    .join(",");
}

/** Items named in the English stem, in the order they appear there, longest names first. */
function itemsIn(stem: string): number[] {
  let rest = stem;
  const found: Array<[number, number]> = [];
  ITEMS.forEach((item, index) => {
    const at = rest.indexOf(item[0]);
    if (at >= 0) {
      found.push([at, index]);
      rest = rest.split(item[0]).join("#".repeat(item[0].length));
    }
  });
  return found.sort((a, b) => a[0] - b[0]).map(([, index]) => index);
}
/** Name before a postposition: सरसों का तेल → सरसों के तेल, ਸੁਧਾਰਿਆ ਤੇਲ → ਸੁਧਾਰੇ ਤੇਲ */
function oblique(name: string, language: MalLang): string {
  if (language === "hi") return name.replace(/ का (\S+)$/u, " के $1");
  if (language === "pa") return name.replace(/ ਦਾ (\S+)$/u, " ਦੇ $1").replace(/^ਸੁਧਾਰਿਆ /u, "ਸੁਧਾਰੇ ").replace(/^ਹੇਠਲਾ-/u, "ਹੇਠਲੇ-");
  return name;
}
function localName(index: number, language: MalLang, stem: string): string | null {
  const item = ITEMS[index];
  if (language === "en") return item[0];
  const options = language === "hi" ? item[1] : item[2];
  return options.find((name) => stem.includes(name)) ?? null;
}

/**
 * Build the step explanation for one CP-005 question.
 * @param parameters the English question's frozen parameters
 * @param englishStem the English stem (names the items)
 * @param stem the stem in `language` (the localized item names must appear in it)
 * @param frozenAnswer the English answer text (correct option)
 * @param answerText the answer text in `language`
 * @param svgLine the localized alligation diagram line, required for QL-055/058
 * Returns { visibleLines, answerLine } or null when the mode is unknown, an item
 * cannot be named, or the re-derived answer disagrees with the frozen answer.
 */
export function buildMalCp005StepExplanation(
  parameters: Record<string, any> | undefined,
  language: MalLang,
  englishStem: string,
  stem: string,
  frozenAnswer: string,
  answerText: string,
  svgLine?: string,
): { visibleLines: string[]; answerLine: string } | null {
  try {
    if (!parameters) return null;
    const mode = modeOf(parameters);
    const builder = BUILDERS[mode];
    if (!builder) return null;
    if (DUAL.has(mode) && !svgLine) return null;
    const t: Pick = (en, hi, pa) => (language === "en" ? en : language === "hi" ? hi : pa);
    const items = itemsIn(englishStem);
    const paid = PAID_BLEND.has(mode);
    if (items.length !== (paid ? 2 : 1)) return null;
    // Paid blends: the dearer item is the one whose cost is pureUnitCost; stems name it first.
    const P = localName(items[0], language, stem);
    const A = paid ? localName(items[1], language, stem) : t("water", "पानी", "ਪਾਣੀ");
    if (!P || !A) return null;
    if (paid) {
      // The dearer item (pureUnitCost) must be the one named first.
      const c1 = `₹${plain(parse(parameters.pureUnitCost))}`;
      const at = (x: string) => englishStem.indexOf(x);
      if (!(at(ITEMS[items[0]][0]) < at(c1) && at(c1) < at(ITEMS[items[1]][0]))) return null;
    }
    const kg = /\bkg\b/u.test(englishStem);
    const unitWord = kg ? t("kg", "किग्रा", "ਕਿਲੋਗ੍ਰਾਮ") : null;
    const ctx: Ctx = {
      t,
      P,
      A,
      Po: oblique(P, language),
      Ao: oblique(A, language),
      q: (a) => `${plain(a)} ${unitWord ?? t(a.n === a.d ? "litre" : "litres", "लीटर", "ਲੀਟਰ")}`,
      u: kg ? t("kg", "किग्रा", "ਕਿਲੋਗ੍ਰਾਮ") : t("litres", "लीटर", "ਲੀਟਰ"),
      per: kg ? t("per kg", "प्रति किग्रा", "ਪ੍ਰਤੀ ਕਿਲੋਗ੍ਰਾਮ") : t("per litre", "प्रति लीटर", "ਪ੍ਰਤੀ ਲੀਟਰ"),
      svg: svgLine,
    };
    const built = builder(parameters, ctx);
    if (!built) return null;
    if (numberTokens(built.answer) !== answerTokens(frozenAnswer)) return null;
    if (answerTokens(answerText) !== answerTokens(frozenAnswer)) return null;
    const lines = language === "en"
      ? built.lines.map((l) => l.replace(/(^|\. )([a-z])(?=[a-z-]{1,})/gu, (_m, p: string, ch: string) => p + ch.toUpperCase()))
      : built.lines;
    if (new Set(lines).size !== lines.length) return null;
    if (lines.some((l) => /NaN|undefined|Infinity|\[object/u.test(l))) return null;
    return { visibleLines: lines, answerLine: t(`Answer: ${answerText}`, `उत्तर: ${answerText}`, `ਉੱਤਰ: ${answerText}`) };
  } catch {
    return null;
  }
}

/**
 * Apply the CP-005 step explanation: `base` is the English question (frozen
 * parameters, stem and answer), `localized` the same question in `language`.
 * The explanation keeps its visibleLines + answerLine shape. The question is
 * returned unchanged whenever the builder returns null.
 */
export function withMalCp005StepExplanation<T>(base: unknown, localized: T, language: MalLang): T {
  const english = base as Record<string, any>;
  const target = localized as unknown as Record<string, any>;
  const old: unknown[] = Array.isArray(target?.explanation?.visibleLines) ? target.explanation.visibleLines : [];
  const svgLine = old.find(
    (line): line is string => typeof line === "string" && line.startsWith("[[EXAMTREE_ALLIGATION_SVG_V1:"),
  );
  const built = buildMalCp005StepExplanation(
    english?.parameters,
    language,
    String(english?.stem ?? ""),
    String(target?.stem ?? ""),
    String(english?.options?.[english.correctIndex] ?? ""),
    String(target?.options?.[target.correctIndex] ?? ""),
    svgLine,
  );
  if (!built) return localized;
  return {
    ...target,
    explanation: { ...(target.explanation ?? {}), visibleLines: built.visibleLines, answerLine: built.answerLine },
  } as unknown as T;
}
