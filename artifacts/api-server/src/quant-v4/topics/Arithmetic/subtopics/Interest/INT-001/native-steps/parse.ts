import { ONE, add, div, eq, fr, mul, parseDecimal, type Fr, type Unit } from "./core";

/**
 * Reads the numbers of an Interest stem (English, Hindi or Punjabi) in the order
 * they appear, tagged by kind. Modes pick their givens by kind and position and
 * are verified against the frozen answer, so a stem that reads differently from
 * what a mode expects simply falls back to the old explanation.
 */
export type DurPart = Readonly<{ n: Fr; unit: Unit }>;
export type Tok =
  | Readonly<{ kind: "money"; v: Fr; at: number }>
  | Readonly<{ kind: "pct"; v: Fr; at: number }>
  | Readonly<{ kind: "dur"; v: Fr; parts: readonly DurPart[]; at: number }>
  | Readonly<{ kind: "ratio"; a: Fr; b: Fr; at: number }>
  | Readonly<{ kind: "frac"; v: Fr; at: number }>
  | Readonly<{ kind: "num"; v: Fr; at: number }>;

const YEAR = "years?|वर्षों|वर्ष|साल|ਸਾਲਾਂ|ਸਾਲ";
const MONTH = "months?|महीनों|महीने|महीना|माह|ਮਹੀਨਿਆਂ|ਮਹੀਨੇ|ਮਹੀਨਾ";
const DAY = "days?|दिनों|दिन|ਦਿਨਾਂ|ਦਿਨ";
const NUM = String.raw`\d[\d,]*(?:\.\d+)?`;
const TOKEN = new RegExp([
  String.raw`₹\s*(?<mo>${NUM})(?:\s+(?<mn>\d+)\s*/\s*(?<md>\d+))?`,
  String.raw`(?:(?<pw>\d+)\s*)?\\frac\{(?<pn>\d+)\}\{(?<pd>\d+)\}\s*\\?%`,
  String.raw`(?<pc>${NUM})\s*\\?%`,
  String.raw`(?<ra>${NUM})\s*:\s*(?<rb>${NUM})`,
  String.raw`(?<dn>${NUM})\s*(?:-\s*)?(?<du>${YEAR}|${MONTH}|${DAY})(?![\p{L}])`,
  String.raw`(?:(?<fw>\d+)\s*)?\\frac\{(?<fn>\d+)\}\{(?<fd>\d+)\}`,
  String.raw`(?<or>\d+(?:st|nd|rd|th))`,
  String.raw`(?<pl>${NUM})`,
].join("|"), "gu");

function unitOf(word: string): Unit {
  if (new RegExp(`^(?:${YEAR})$`, "u").test(word)) return "y";
  if (new RegExp(`^(?:${MONTH})$`, "u").test(word)) return "m";
  return "d";
}
const toYears = (p: DurPart): Fr => (p.unit === "y" ? p.n : p.unit === "m" ? div(p.n, fr(12)) : div(p.n, fr(365)));

export function scan(raw: string): Tok[] {
  const text = raw.replace(/\\left|\\right/g, "").replace(/\\,/g, " ").replace(/(\d{3})\s*-\s*(?:day|दिन|ਦਿਨ)/gu, "$1 YD");
  const out: Tok[] = [];
  for (const mt of text.matchAll(TOKEN)) {
    const at = mt.index ?? 0;
    const g = mt.groups ?? {};
    if (g.mo !== undefined) {
      const base = parseDecimal(g.mo);
      out.push({ kind: "money", v: g.mn ? add(base, fr(BigInt(g.mn), BigInt(g.md!))) : base, at });
    } else if (g.pn !== undefined) {
      out.push({ kind: "pct", v: add(g.pw ? parseDecimal(g.pw) : fr(0), fr(BigInt(g.pn), BigInt(g.pd!))), at });
    } else if (g.pc !== undefined) out.push({ kind: "pct", v: parseDecimal(g.pc), at });
    else if (g.ra !== undefined) out.push({ kind: "ratio", a: parseDecimal(g.ra), b: parseDecimal(g.rb!), at });
    else if (g.dn !== undefined) {
      const part: DurPart = { n: parseDecimal(g.dn), unit: unitOf(g.du!) };
      out.push({ kind: "dur", v: toYears(part), parts: [part], at });
    } else if (g.fn !== undefined) {
      out.push({ kind: "frac", v: add(g.fw ? parseDecimal(g.fw) : fr(0), fr(BigInt(g.fn), BigInt(g.fd!))), at });
    } else if (g.or !== undefined) continue;
    else if (g.pl !== undefined) out.push({ kind: "num", v: parseDecimal(g.pl), at });
  }
  // "2 years 6 months", "4 years and 3 months", "2 वर्ष और 9 महीने": one duration.
  const merged: Tok[] = [];
  for (const t of out) {
    const prev = merged[merged.length - 1];
    if (t.kind === "dur" && prev?.kind === "dur") {
      if (/^[^\p{L}\d]*\s*(?:and|और|ਅਤੇ)?\s*$/u.test(gapBetween(text, prev, t)) && prev.parts.every((p) => p.unit === "y") && t.parts[0]!.unit === "m") {
        merged[merged.length - 1] = { kind: "dur", v: add(prev.v, t.v), parts: [...prev.parts, ...t.parts], at: prev.at };
        continue;
      }
    }
    merged.push(t);
  }
  return merged;
}

/** Text strictly between the end of the previous duration token and the start of the next one. */
function gapBetween(text: string, prev: Tok, next: Tok): string {
  const re = new RegExp(`${NUM}\\s*(?:-\\s*)?(?:${YEAR}|${MONTH}|${DAY})`, "uy");
  re.lastIndex = prev.at;
  const mt = re.exec(text);
  const end = mt ? prev.at + mt[0].length : prev.at;
  return text.slice(end, next.at);
}

export type Kinds = Readonly<{
  money: readonly Fr[];
  pct: readonly Fr[];
  dur: readonly (Extract<Tok, { kind: "dur" }>)[];
  ratio: readonly (Extract<Tok, { kind: "ratio" }>)[];
  frac: readonly Fr[];
  num: readonly Fr[];
  all: readonly Tok[];
}>;
export function kinds(text: string): Kinds {
  const all = scan(text);
  return {
    money: all.filter((t) => t.kind === "money").map((t) => (t as { v: Fr }).v),
    pct: all.filter((t) => t.kind === "pct").map((t) => (t as { v: Fr }).v),
    dur: all.filter((t): t is Extract<Tok, { kind: "dur" }> => t.kind === "dur"),
    ratio: all.filter((t): t is Extract<Tok, { kind: "ratio" }> => t.kind === "ratio"),
    frac: all.filter((t) => t.kind === "frac").map((t) => (t as { v: Fr }).v),
    num: all.filter((t) => t.kind === "num").map((t) => (t as { v: Fr }).v),
    all,
  };
}

/* ------------------------------------------------------------------ the frozen answer */
export type Answer =
  | Readonly<{ kind: "money" | "pct" | "years" | "mult"; v: Fr }>
  | Readonly<{ kind: "ratio"; a: Fr; b: Fr }>
  | Readonly<{ kind: "plan"; plan: "A" | "B" | "same" }>;

/** "Scheme B", "योजना A", "Both give the same amount": the answer to which-plan-is-better questions. */
function planAnswer(option: string): Answer | null {
  const named = /(?:Scheme|Plan|योजना|ਯੋਜਨਾ)\s*([AB])(?![\p{L}])/u.exec(option);
  if (named) return { kind: "plan", plan: named[1] as "A" | "B" };
  if (/same|equal|बराबर|समान|ਬਰਾਬਰ|ਇੱਕੋ/iu.test(option)) return { kind: "plan", plan: "same" };
  return null;
}

/** The value of the correct option, in the same unit a mode returns it in. */
export function parseAnswer(option: string): Answer | null {
  const toks = scan(option);
  if (!toks.length) return planAnswer(option);
  const first = toks[0]!;
  if (first.kind === "money") return { kind: "money", v: first.v };
  if (first.kind === "pct") return { kind: "pct", v: first.v };
  if (first.kind === "ratio") return { kind: "ratio", a: first.a, b: first.b };
  if (first.kind === "dur") return { kind: "years", v: first.v };
  if (first.kind === "frac") return { kind: "mult", v: first.v };
  if (first.kind === "num") return { kind: "mult", v: first.v };
  return null;
}

/** Does a mode's value agree with the frozen answer? Ratios are compared in lowest terms. */
export function sameAnswer(a: Answer, b: Answer): boolean {
  if (a.kind === "plan" || b.kind === "plan") return a.kind === "plan" && b.kind === "plan" && a.plan === b.plan;
  if (a.kind === "ratio" || b.kind === "ratio") {
    if (a.kind !== "ratio" || b.kind !== "ratio") return false;
    return eq(div(a.a, a.b), div(b.a, b.b));
  }
  if (a.kind !== b.kind) return false;
  return eq(a.v, b.v);
}
void ONE; void mul;
