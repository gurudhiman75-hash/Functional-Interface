export type Lang = "en" | "hi" | "pa";
export type Q = { n: bigint; d: bigint };
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b));
export const q = (n: bigint, d: bigint = 1n): Q => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
export const add = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a: Q, b: Q) => q(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
export const div = (a: Q, b: Q) => q(a.n * b.d, a.d * b.n);
export const fmt = (a: Q): string => {
  if (a.d === 1n) return String(a.n);
  const whole = a.n / a.d; const rem = a.n % a.d;
  return whole === 0n ? `${a.n}/${a.d}` : `${whole} ${rem}/${a.d}`;
};
export const digits = (s: string) => (s.match(/\d+/gu) ?? []).join(",");
export const read = (v: unknown): Q | null => {
  const r = v as { numerator?: unknown; denominator?: unknown } | undefined;
  try { return r && r.numerator !== undefined ? q(BigInt(r.numerator as string), BigInt(r.denominator as string)) : null; } catch { return null; }
};

export const UNIT = {
  en: { m: "m", s: "s", v: "m/s" },
  hi: { m: "मीटर", s: "सेकंड", v: "मीटर/सेकंड" },
  pa: { m: "ਮੀਟਰ", s: "ਸਕਿੰਟ", v: "ਮੀਟਰ/ਸਕਿੰਟ" },
} as const;

/** Label table: [en, hi, pa]. */
const L = {
  winT: ["Winner's finish time", "विजेता का समय", "ਜੇਤੂ ਦਾ ਸਮਾਂ"],
  loseT: ["Loser's finish time", "हारने वाले का समय", "ਹਾਰਨ ਵਾਲੇ ਦਾ ਸਮਾਂ"],
  gap: ["Time gap", "समय का अंतर", "ਸਮੇਂ ਦਾ ਅੰਤਰ"],
  loseD: ["Loser's distance when the winner finishes", "विजेता के पहुँचने तक हारने वाले की दूरी", "ਜੇਤੂ ਦੇ ਪਹੁੰਚਣ ਤੱਕ ਹਾਰਨ ਵਾਲੇ ਦੀ ਦੂਰੀ"],
  lead: ["Winning distance", "जीत की दूरी", "ਜਿੱਤ ਦੀ ਦੂਰੀ"],
  fastT: ["Faster runner's time", "तेज़ धावक का समय", "ਤੇਜ਼ ਦੌੜਾਕ ਦਾ ਸਮਾਂ"],
  slowT: ["Slower runner's time", "धीमे धावक का समय", "ਹੌਲੀ ਦੌੜਾਕ ਦਾ ਸਮਾਂ"],
  slowD: ["Slower runner's distance in that time", "उतने समय में धीमे धावक की दूरी", "ਉਸ ਸਮੇਂ ਵਿੱਚ ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਦੂਰੀ"],
  headStart: ["Head start needed", "आवश्यक बढ़त", "ਲੋੜੀਂਦੀ ਅਗੇਤ"],
  delay: ["Delay for the faster runner", "तेज़ धावक की देरी", "ਤੇਜ਼ ਦੌੜਾਕ ਦੀ ਦੇਰੀ"],
  perM: ["Extra time per metre", "प्रति मीटर अतिरिक्त समय", "ਪ੍ਰਤੀ ਮੀਟਰ ਵਾਧੂ ਸਮਾਂ"],
  raceLen: ["Race length", "दौड़ की लंबाई", "ਦੌੜ ਦੀ ਲੰਬਾਈ"],
  coverFrac: ["Fraction the loser covers", "हारने वाले द्वारा तय अंश", "ਹਾਰਨ ਵਾਲੇ ਵੱਲੋਂ ਤੈਅ ਹਿੱਸਾ"],
  leadFrac: ["Fraction of the race that is the lead", "दौड़ का वह अंश जो बढ़त है", "ਦੌੜ ਦਾ ਉਹ ਹਿੱਸਾ ਜੋ ਅਗੇਤ ਹੈ"],
  ratio: ["Speed ratio (slower to faster)", "गति का अनुपात (धीमा : तेज़)", "ਗਤੀ ਦਾ ਅਨੁਪਾਤ (ਹੌਲੀ : ਤੇਜ਼)"],
  ratioFS: ["Speed ratio (faster to slower)", "गति का अनुपात (तेज़ : धीमा)", "ਗਤੀ ਦਾ ਅਨੁਪਾਤ (ਤੇਜ਼ : ਹੌਲੀ)"],
  slowLonger: ["Slower runner needs this many times the time", "धीमे धावक को इतने गुना समय लगता है", "ਹੌਲੀ ਦੌੜਾਕ ਨੂੰ ਇੰਨੇ ਗੁਣਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ"],
  extraFactor: ["Extra time as a multiple of the faster time", "तेज़ धावक के समय का अतिरिक्त गुना", "ਤੇਜ਼ ਦੌੜਾਕ ਦੇ ਸਮੇਂ ਦਾ ਵਾਧੂ ਗੁਣਾ"],
  fastSpeed: ["Faster runner's speed", "तेज़ धावक की गति", "ਤੇਜ਼ ਦੌੜਾਕ ਦੀ ਗਤੀ"],
  slowSpeed: ["Slower runner's speed", "धीमे धावक की गति", "ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਗਤੀ"],
  distLead: ["Distance lead", "दूरी की बढ़त", "ਦੂਰੀ ਦੀ ਬੜ੍ਹਤ"],
  timeLead: ["Time lead", "समय की बढ़त", "ਸਮੇਂ ਦੀ ਬੜ੍ਹਤ"],
  moving: ["Slower runner's running time", "धीमे धावक के दौड़ने का समय", "ਹੌਲੀ ਦੌੜਾਕ ਦੇ ਦੌੜਨ ਦਾ ਸਮਾਂ"],
  newT: ["Faster runner's new finish time", "तेज़ धावक का नया समय", "ਤੇਜ਼ ਦੌੜਾਕ ਦਾ ਨਵਾਂ ਸਮਾਂ"],
  bAtA: ["B's distance when A finishes", "A के पहुँचने तक B की दूरी", "A ਦੇ ਪਹੁੰਚਣ ਤੱਕ B ਦੀ ਦੂਰੀ"],
  cAtB: ["C's distance when B finishes", "B के पहुँचने तक C की दूरी", "B ਦੇ ਪਹੁੰਚਣ ਤੱਕ C ਦੀ ਦੂਰੀ"],
  cbRatio: ["C to B speed ratio", "C : B गति अनुपात", "C : B ਗਤੀ ਅਨੁਪਾਤ"],
  cAtA: ["C's distance when A finishes", "A के पहुँचने तक C की दूरी", "A ਦੇ ਪਹੁੰਚਣ ਤੱਕ C ਦੀ ਦੂਰੀ"],
  race1Slow: ["Slower runner's first-race distance", "पहली दौड़ में धीमे धावक की दूरी", "ਪਹਿਲੀ ਦੌੜ ਵਿੱਚ ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਦੂਰੀ"],
  race2Slow: ["Slower runner's second-race distance", "दूसरी दौड़ में धीमे धावक की दूरी", "ਦੂਜੀ ਦੌੜ ਵਿੱਚ ਹੌਲੀ ਦੌੜਾਕ ਦੀ ਦੂਰੀ"],
  withStart: ["Position including the head start", "बढ़त सहित स्थिति", "ਅਗੇਤ ਸਮੇਤ ਸਥਿਤੀ"],
  second: ["Second runner's distance", "दूसरे धावक की दूरी", "ਦੂਜੇ ਦੌੜਾਕ ਦੀ ਦੂਰੀ"],
  speedRatio: ["Speed ratio", "गति का अनुपात", "ਗਤੀ ਦਾ ਅਨੁਪਾਤ"],
  pctRace: ["Lead as a percent of the race", "बढ़त दौड़ का कितना प्रतिशत है", "ਬੜ੍ਹਤ ਦੌੜ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹੈ"],
  loserTime: ["Loser's time", "हारने वाले का समय", "ਹਾਰਨ ਵਾਲੇ ਦਾ ਸਮਾਂ"],
} as const;
type Key = keyof typeof L;
const IDX = { en: 0, hi: 1, pa: 2 } as const;

export function tsdCp010WorkedLines(args: { language: Lang; input: unknown; answer: string; flatExplanation: string }): string[] | null {
  const i = args.input as Record<string, unknown> | undefined;
  if (!i || typeof i.authorityKey !== "string") return null;
  const lang = args.language, u = UNIT[lang];
  const steps: string[] = [];
  const line = (key: Key, expr: string, value: Q, unit = "") => {
    steps.push(`${L[key][IDX[lang]]}: ${expr} = ${fmt(value)}${unit ? ` ${unit}` : ""}`);
    return value;
  };
  const f = (a: Q) => fmt(a);
  const g = (name: string) => read(i[name]);
  const one = q(1n);
  let result: Q | null = null;
  let ratioAnswer = false;
  try {
    switch (i.authorityKey) {
      case "finishTimeLeadState": {
        const D = g("raceDistance"), w = g("winnerSpeed"), l = g("loserSpeed"); if (!D || !w || !l) return null;
        const tw = line("winT", `${f(D)} ÷ ${f(w)}`, div(D, w), u.s);
        const tl = line("loseT", `${f(D)} ÷ ${f(l)}`, div(D, l), u.s);
        result = line("gap", `${f(tl)} − ${f(tw)}`, sub(tl, tw), u.s); break;
      }
      case "finishDistanceLeadState": {
        if (i.target !== "DISTANCE_LEAD" && i.target !== "PERCENT_OF_RACE") return null;
        const D = g("raceDistance"), w = g("winnerSpeed"), l = g("loserSpeed"); if (!D || !w || !l) return null;
        const tw = line("winT", `${f(D)} ÷ ${f(w)}`, div(D, w), u.s);
        const dl = line("loseD", `${f(l)} × ${f(tw)}`, mul(l, tw), u.m);
        const lead = line("lead", `${f(D)} − ${f(dl)}`, sub(D, dl), u.m);
        result = i.target === "PERCENT_OF_RACE" ? line("pctRace", `${f(lead)} ÷ ${f(D)} × 100`, mul(div(lead, D), q(100n)), "%") : lead;
        break;
      }
      case "deadHeatHandicapState": {
        const D = g("raceDistance"), fs = g("fasterSpeed"), ss = g("slowerSpeed"); if (!D || !fs || !ss) return null;
        const tf = line("fastT", `${f(D)} ÷ ${f(fs)}`, div(D, fs), u.s);
        if (i.mode === "DISTANCE_HANDICAP") {
          const d = line("slowD", `${f(ss)} × ${f(tf)}`, mul(ss, tf), u.m);
          result = line("headStart", `${f(D)} − ${f(d)}`, sub(D, d), u.m);
        } else {
          const ts = line("slowT", `${f(D)} ÷ ${f(ss)}`, div(D, ss), u.s);
          result = line("delay", `${f(ts)} − ${f(tf)}`, sub(ts, tf), u.s);
        }
        break;
      }
      case "raceLengthFromLeadEvidence": {
        const w = g("winnerSpeed"), l = g("loserSpeed"); if (!w || !l) return null;
        if (i.mode === "TIME_LEAD") {
          const T = g("timeLead"); if (!T) return null;
          const gapM = line("perM", `1 ÷ ${f(l)} − 1 ÷ ${f(w)}`, sub(div(one, l), div(one, w)), u.s);
          result = line("raceLen", `${f(T)} ÷ ${f(gapM)}`, div(T, gapM), u.m);
        } else {
          const Ld = g("distanceLead"); if (!Ld) return null;
          const cover = line("coverFrac", `${f(l)} ÷ ${f(w)}`, div(l, w));
          const leadFrac = line("leadFrac", `1 − ${f(cover)}`, sub(one, cover));
          result = line("raceLen", `${f(Ld)} ÷ ${f(leadFrac)}`, div(Ld, leadFrac), u.m);
        }
        break;
      }
      case "raceSpeedRatioState": {
        if (i.mode === "TIME_LEAD") {
          const W = g("winnerTime"), T = g("timeLead"); if (!W || !T) return null;
          const lt = line("loserTime", `${f(W)} + ${f(T)}`, add(W, T), u.s);
          result = line("ratioFS", `${f(lt)} ÷ ${f(W)}`, div(lt, W));
        } else {
          const D = g("raceDistance"), Ld = g("distanceLead"); if (!D || !Ld) return null;
          const sec = line("second", `${f(D)} − ${f(Ld)}`, sub(D, Ld), u.m);
          result = line("ratioFS", `${f(D)} ÷ ${f(sec)}`, div(D, sec));
        }
        ratioAnswer = true; break;
      }
      case "runnerStateFromTwoRaceOutcomes": {
        const D1 = g("firstRaceDistance"), L1 = g("firstRaceDistanceLead"), D2 = g("secondRaceDistance"), T = g("secondRaceTimeLead"); if (!D1 || !L1 || !D2 || !T) return null;
        const sd = line("race1Slow", `${f(D1)} − ${f(L1)}`, sub(D1, L1), u.m);
        const r = line("ratio", `${f(sd)} ÷ ${f(D1)}`, div(sd, D1));
        const k = line("slowLonger", `1 ÷ ${f(r)}`, div(one, r));
        const extra = line("extraFactor", `${f(k)} − 1`, sub(k, one));
        const tf = line("fastT", `${f(T)} ÷ ${f(extra)}`, div(T, extra), u.s);
        const fastV = line("fastSpeed", `${f(D2)} ÷ ${f(tf)}`, div(D2, tf), u.v);
        result = i.target === "SLOWER_SPEED" ? line("slowSpeed", `${f(r)} × ${f(fastV)}`, mul(r, fastV), u.v) : fastV;
        break;
      }
      case "leadConversionState": {
        const l = g("loserSpeed"); if (!l) return null;
        if (i.mode === "TIME_TO_DISTANCE") {
          const T = g("timeLead"); if (!T) return null;
          result = line("distLead", `${f(l)} × ${f(T)}`, mul(l, T), u.m);
        } else {
          const Ld = g("distanceLead"); if (!Ld) return null;
          result = line("timeLead", `${f(Ld)} ÷ ${f(l)}`, div(Ld, l), u.s);
        }
        break;
      }
      case "changedRaceOutcomeState": {
        const D = g("raceDistance"), fs = g("fasterSpeed"), ss = g("slowerSpeed"); if (!D || !fs || !ss) return null;
        if (i.mode === "FASTER_START_DELAY") {
          const dl = g("fasterStartDelay"); if (!dl) return null;
          const run = line("fastT", `${f(D)} ÷ ${f(fs)}`, div(D, fs), u.s);
          const tot = line("newT", `${f(run)} + ${f(dl)}`, add(run, dl), u.s);
          const d = line("slowD", `${f(ss)} × ${f(tot)}`, mul(ss, tot), u.m);
          result = line("lead", `${f(D)} − ${f(d)}`, sub(D, d), u.m);
        } else if (i.mode === "SLOWER_REST") {
          const rest = g("slowerRestTime"); if (!rest) return null;
          const tf = line("fastT", `${f(D)} ÷ ${f(fs)}`, div(D, fs), u.s);
          const mv = line("moving", `${f(tf)} − ${f(rest)}`, sub(tf, rest), u.s);
          const d = line("slowD", `${f(ss)} × ${f(mv)}`, mul(ss, mv), u.m);
          result = line("lead", `${f(D)} − ${f(d)}`, sub(D, d), u.m);
        } else if (i.mode === "FASTER_SPEED_CHANGE") {
          const cs = g("changedFasterSpeed"); if (!cs) return null;
          const tf = line("fastT", `${f(D)} ÷ ${f(cs)}`, div(D, cs), u.s);
          const d = line("slowD", `${f(ss)} × ${f(tf)}`, mul(ss, tf), u.m);
          result = line("lead", `${f(D)} − ${f(d)}`, sub(D, d), u.m);
        } else return null;
        break;
      }
      case "transitiveRaceComparison": {
        const D = g("raceDistance"), a = g("aBeatsBBy"), b = g("bBeatsCBy"); if (!D || !a || !b) return null;
        const bd = line("bAtA", `${f(D)} − ${f(a)}`, sub(D, a), u.m);
        const cd = line("cAtB", `${f(D)} − ${f(b)}`, sub(D, b), u.m);
        const cr = line("cbRatio", `${f(cd)} ÷ ${f(D)}`, div(cd, D));
        const ca = line("cAtA", `${f(bd)} × ${f(cr)}`, mul(bd, cr), u.m);
        result = line("lead", `${f(D)} − ${f(ca)}`, sub(D, ca), u.m); break;
      }
      case "multiOutcomeRaceComparison": {
        const D1 = g("firstRaceDistance"), L1 = g("firstRaceLead"), D2 = g("secondRaceDistance"), H = g("secondRaceHeadStartForLoser"); if (!D1 || !L1 || !D2 || !H) return null;
        const sd = line("race1Slow", `${f(D1)} − ${f(L1)}`, sub(D1, L1), u.m);
        const r = line("ratio", `${f(sd)} ÷ ${f(D1)}`, div(sd, D1));
        const t2 = line("race2Slow", `${f(r)} × ${f(D2)}`, mul(r, D2), u.m);
        const pos = line("withStart", `${f(t2)} + ${f(H)}`, add(t2, H), u.m);
        result = line("lead", `${f(D2)} − ${f(pos)}`, sub(D2, pos), u.m); break;
      }
      default: return null;
    }
  } catch { return null; }
  if (!result) return null;
  const expected = ratioAnswer ? `${result.n},${result.d}` : digits(fmt(result));
  if (digits(args.answer) !== expected) return null;
  const paragraphs = args.flatExplanation.split(/\n\n/u).filter((p) => p.trim());
  const isArith = (p: string) => /\d\s*[÷×−+]\s*\d/u.test(p);
  const guide = paragraphs.filter((p) => !isArith(p));
  const tail = guide.slice(-1);
  const head = guide.slice(0, 1);
  if (lang !== "en" && [...head, ...tail].some((p) => /[A-Za-z]{2,}/u.test(p))) return null;
  return [...head, ...steps, ...(tail.length && tail[0] !== head[0] ? tail : [])];
}
