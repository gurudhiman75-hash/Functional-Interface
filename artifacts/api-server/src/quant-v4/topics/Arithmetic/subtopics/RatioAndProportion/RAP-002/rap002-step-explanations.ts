/**
 * RAP-002 step-by-step explanations in English, Hindi and Punjabi.
 *
 * Each explanation is built from the real numbers of the generated question, one idea per line,
 * in plain words. Every builder recomputes the final answer on its own; if it does not match the
 * solver the builder returns null and the older explanation is kept, so a wrong explanation can
 * never replace a right one.
 *
 * Text is kept per language (EN / HI / PA triples) so each language can be edited independently.
 */
import { formatNumber, gcd, gcdMany, lcm, simplifyRatio } from "./math";
import type { Rap002Parameters, Rap002SolverResult } from "./types";

type Lang = "en" | "hi" | "pa";
type Triple = readonly [string, string, string];

const IDX: Record<Lang, 0 | 1 | 2> = { en: 0, hi: 1, pa: 2 };
const pick = (lang: Lang, t: Triple) => t[IDX[lang]];
/** Math lines use bare letters (A, B, C), never "Group A", so the formula stays readable. */
const M = (math: string) =>
  `$$${math.replace(/\b(?:Group|Team|Partner|Car|Candidate|Company|Unit|Person|Machine|Train|Worker|Runner|Cyclist|Vehicle|Bus)\s+([A-D])\b/g, "$1")}$$`;
const fmt = formatNumber;
const ratio = (values: readonly number[]) => values.join(":");

class Ctx {
  constructor(readonly p: Rap002Parameters, readonly s: Rap002SolverResult, readonly lang: Lang) {}
  num(key: string): number {
    const value = this.p.variables[key];
    if (value === undefined) throw new Error(`missing ${key}`);
    return Number(value);
  }
  has(key: string) { return this.p.variables[key] !== undefined; }
  /** Name of A..D: English keeps the stem wording (Group A), Hindi and Punjabi use the bare letter. */
  name(letter: string): string {
    if (this.lang !== "en") return letter;
    return String(this.p.variables[`person${letter}`] ?? letter);
  }
  t(en: string, hi: string, pa: string) { return pick(this.lang, [en, hi, pa]); }
}

/* ---------- chain alignment ---------- */

interface ChainResult { lines: string[]; chain: number[] }

function threeChain(c: Ctx, a1: number, b1: number, b2: number, c2: number): ChainResult {
  const [A, B, C] = [c.name("A"), c.name("B"), c.name("C")];
  const common = lcm(b1, b2);
  const m1 = common / b1;
  const m2 = common / b2;
  const raw = [a1 * m1, common, c2 * m2];
  const g = gcdMany(raw);
  const chain = raw.map((x) => x / g);
  const same = b1 === b2;
  const intro = same
    ? c.t(
        `${B} is ${b1} in both ratios, ${A}:${B} = ${a1}:${b1} and ${B}:${C} = ${b2}:${c2}, so they can be joined directly.`,
        `${B} दोनों अनुपातों में ${b1} है: ${A}:${B} = ${a1}:${b1} और ${B}:${C} = ${b2}:${c2}, इसलिए इन्हें सीधे जोड़ सकते हैं।`,
        `${B} ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${b1} ਹੈ: ${A}:${B} = ${a1}:${b1} ਅਤੇ ${B}:${C} = ${b2}:${c2}, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਸਿੱਧਾ ਜੋੜ ਸਕਦੇ ਹਾਂ।`,
      )
    : c.t(
        `${B} appears in both ratios, ${A}:${B} = ${a1}:${b1} and ${B}:${C} = ${b2}:${c2}. To join them, make ${B} the same in both. The LCM of ${b1} and ${b2} is ${common}.`,
        `${B} दोनों अनुपातों में है: ${A}:${B} = ${a1}:${b1} और ${B}:${C} = ${b2}:${c2}। इन्हें जोड़ने के लिए ${B} को दोनों में बराबर करते हैं। ${b1} और ${b2} का ल.स. ${common} है।`,
        `${B} ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ਹੈ: ${A}:${B} = ${a1}:${b1} ਅਤੇ ${B}:${C} = ${b2}:${c2}। ਇਨ੍ਹਾਂ ਨੂੰ ਜੋੜਨ ਲਈ ${B} ਨੂੰ ਦੋਵਾਂ ਵਿੱਚ ਬਰਾਬਰ ਕਰਦੇ ਹਾਂ। ${b1} ਅਤੇ ${b2} ਦਾ ਲ.ਸ.ਵ. ${common} ਹੈ।`,
      );
  const lines = [intro];
  if (!same) {
    lines.push(m1 === 1
      ? M(`${A}:${B}=${a1}:${b1}`)
      : M(`${A}:${B}=${a1}:${b1}=${a1}\\times${m1}:${b1}\\times${m1}=${raw[0]}:${common}`));
    lines.push(m2 === 1
      ? M(`${B}:${C}=${b2}:${c2}`)
      : M(`${B}:${C}=${b2}:${c2}=${b2}\\times${m2}:${c2}\\times${m2}=${common}:${raw[2]}`));
  }
  lines.push(g === 1 ? M(`${A}:${B}:${C}=${ratio(raw)}`) : M(`${A}:${B}:${C}=${ratio(raw)}=${ratio(chain)}`));
  return { lines, chain };
}

function fourChain(c: Ctx): ChainResult {
  const a1 = c.num("ratioA1"), b1 = c.num("ratioB1"), b2 = c.num("ratioB2"), c2 = c.num("ratioC2");
  const c3 = c.num("ratioC3"), d3 = c.num("ratioD3");
  const first = threeChain(c, a1, b1, b2, c2);
  const [A, B, C, D] = [c.name("A"), c.name("B"), c.name("C"), c.name("D")];
  const f = first.chain;
  const common = lcm(f[2]!, c3);
  const k1 = common / f[2]!;
  const k2 = common / c3;
  const raw = [f[0]! * k1, f[1]! * k1, common, d3 * k2];
  const g = gcdMany(raw);
  const chain = raw.map((x) => x / g);
  const lines = [
    ...first.lines,
    c.t(
      `Now ${C} is common to ${A}:${B}:${C} = ${ratio(f)} and ${C}:${D} = ${c3}:${d3}. The LCM of ${f[2]} and ${c3} is ${common}.`,
      `अब ${C} दोनों में है: ${A}:${B}:${C} = ${ratio(f)} और ${C}:${D} = ${c3}:${d3}। ${f[2]} और ${c3} का ल.स. ${common} है।`,
      `ਹੁਣ ${C} ਦੋਵਾਂ ਵਿੱਚ ਹੈ: ${A}:${B}:${C} = ${ratio(f)} ਅਤੇ ${C}:${D} = ${c3}:${d3}। ${f[2]} ਅਤੇ ${c3} ਦਾ ਲ.ਸ.ਵ. ${common} ਹੈ।`,
    ),
    ...(k1 === 1 ? [] : [M(`${A}:${B}:${C}=${ratio(f)}=${f[0]}\\times${k1}:${f[1]}\\times${k1}:${common}`)]),
    ...(k2 === 1 ? [] : [M(`${C}:${D}=${c3}:${d3}=${c3}\\times${k2}:${d3}\\times${k2}=${common}:${d3 * k2}`)]),
    g === 1
      ? M(`${A}:${B}:${C}:${D}=${ratio(raw)}`)
      : M(`${A}:${B}:${C}:${D}=${ratio(raw)}=${ratio(chain)}`),
  ];
  return { lines, chain };
}

function chainFor(c: Ctx): ChainResult {
  if (c.has("ratioC3")) return fourChain(c);
  return threeChain(c, c.num("ratioA1"), c.num("ratioB1"), c.num("ratioB2"), c.num("ratioC2"));
}

const LETTERS = ["A", "B", "C", "D"];
/** "Group A > Group B" and "A > B" both become "A>B", so English labels and bare letters compare equal. */
const letterKey = (text: string) => text.split(">").map((part) => part.trim().slice(-1)).join(">");

/* ---------- builders by task ---------- */

function chainAlignment(c: Ctx): string[] | null {
  const { lines, chain } = chainFor(c);
  if (ratio(chain) !== String(c.s.answerValue)) return null;
  return [
    ...lines,
    c.t(`So the combined ratio is ${ratio(chain)}.`, `इसलिए संयुक्त अनुपात ${ratio(chain)} है।`, `ਇਸ ਲਈ ਸਾਂਝਾ ਅਨੁਪਾਤ ${ratio(chain)} ਹੈ।`),
  ];
}

function extendedChain(c: Ctx): string[] | null {
  const { lines, chain } = fourChain(c);
  const pair = String(c.p.variables.targetPair ?? "AD");
  const i = LETTERS.indexOf(pair[0]!), j = LETTERS.indexOf(pair[1]!);
  const x = chain[i]!, y = chain[j]!;
  const answer = ratio(simplifyRatio([x, y]));
  if (answer !== String(c.s.answerValue)) return null;
  const [P, Q] = [c.name(pair[0]!), c.name(pair[1]!)];
  const reduced = gcd(x, y) > 1;
  return [
    ...lines,
    c.t(
      `From this chain, ${P} = ${x} and ${Q} = ${y}.`,
      `इस श्रृंखला से ${P} = ${x} और ${Q} = ${y} है।`,
      `ਇਸ ਲੜੀ ਤੋਂ ${P} = ${x} ਅਤੇ ${Q} = ${y} ਹੈ।`,
    ),
    M(reduced ? `${P}:${Q}=${x}:${y}=${answer}` : `${P}:${Q}=${x}:${y}`),
    c.t(`So ${P}:${Q} = ${answer}.`, `इसलिए ${P}:${Q} = ${answer} है।`, `ਇਸ ਲਈ ${P}:${Q} = ${answer} ਹੈ।`),
  ];
}

function missingChain(c: Ctx): string[] | null {
  const { lines, chain } = chainFor(c);
  const [A, B, C] = [c.name("A"), c.name("B"), c.name("C")];
  const endA = c.num("endpointA"), endC = c.num("endpointC");
  const mine = simplifyRatio([chain[0]!, chain[2]!]);
  const given = simplifyRatio([endA, endC]);
  if (ratio(mine) !== ratio(given) || fmt(chain[1]!) !== String(c.s.answerValue)) return null;
  return [
    ...lines,
    c.t(
      `In this chain ${A}:${C} = ${chain[0]}:${chain[2]}${gcd(chain[0]!, chain[2]!) > 1 ? ` = ${ratio(mine)}` : ""}, which matches the given ${A}:${C} = ${endA}:${endC}. So the chain is correct.`,
      `इस श्रृंखला में ${A}:${C} = ${chain[0]}:${chain[2]}${gcd(chain[0]!, chain[2]!) > 1 ? ` = ${ratio(mine)}` : ""} है, जो दिए गए ${A}:${C} = ${endA}:${endC} से मेल खाता है। इसलिए श्रृंखला सही है।`,
      `ਇਸ ਲੜੀ ਵਿੱਚ ${A}:${C} = ${chain[0]}:${chain[2]}${gcd(chain[0]!, chain[2]!) > 1 ? ` = ${ratio(mine)}` : ""} ਹੈ, ਜੋ ਦਿੱਤੇ ${A}:${C} = ${endA}:${endC} ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ। ਇਸ ਲਈ ਲੜੀ ਸਹੀ ਹੈ।`,
    ),
    c.t(`The middle term of the chain is the value of ${B}.`, `श्रृंखला का बीच का पद ही ${B} का मान है।`, `ਲੜੀ ਦਾ ਵਿਚਲਾ ਪਦ ਹੀ ${B} ਦਾ ਮੁੱਲ ਹੈ।`),
    c.t(`So ${B} = ${chain[1]}.`, `इसलिए ${B} = ${chain[1]} है।`, `ਇਸ ਲਈ ${B} = ${chain[1]} ਹੈ।`),
  ];
}

function reverseChain(c: Ctx): string[] | null {
  const { lines, chain } = chainFor(c);
  const kind = c.p.taskKind;
  const [A, B, C] = [c.name("A"), c.name("B"), c.name("C")];
  let step: string[];
  let result: number;
  let askName: string;
  if (kind === "reverseMiddleFinding") {
    const hasA = c.has("valueA");
    const known = hasA ? c.num("valueA") : c.num("valueC");
    const part = hasA ? chain[0]! : chain[2]!;
    const knownName = hasA ? A : C;
    const scale = known / part;
    result = chain[1]! * scale;
    askName = B;
    step = [
      c.t(
        `${knownName} = ${part} parts = ${fmt(known)}, so one part = ${fmt(known)} ÷ ${part} = ${fmt(scale)}.`,
        `${knownName} = ${part} भाग = ${fmt(known)}, इसलिए 1 भाग = ${fmt(known)} ÷ ${part} = ${fmt(scale)}।`,
        `${knownName} = ${part} ਭਾਗ = ${fmt(known)}, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(known)} ÷ ${part} = ${fmt(scale)}।`,
      ),
      M(`${B}=${chain[1]}\\times${fmt(scale)}=${fmt(result)}`),
    ];
  } else if (kind === "reverseEndpointFinding") {
    const known = c.num("valueB");
    const scale = known / chain[1]!;
    const target = String(c.p.variables.targetEndpoint ?? "A");
    const part = target === "C" ? chain[2]! : chain[0]!;
    result = part * scale;
    askName = target === "C" ? C : A;
    step = [
      c.t(
        `${B} = ${chain[1]} parts = ${fmt(known)}, so one part = ${fmt(known)} ÷ ${chain[1]} = ${fmt(scale)}.`,
        `${B} = ${chain[1]} भाग = ${fmt(known)}, इसलिए 1 भाग = ${fmt(known)} ÷ ${chain[1]} = ${fmt(scale)}।`,
        `${B} = ${chain[1]} ਭਾਗ = ${fmt(known)}, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(known)} ÷ ${chain[1]} = ${fmt(scale)}।`,
      ),
      M(`${askName}=${part}\\times${fmt(scale)}=${fmt(result)}`),
    ];
  } else {
    const total = String(c.p.variables.constraintKind) === "total";
    const sum = chain[0]! + chain[1]! + chain[2]!;
    const diff = Math.abs(chain[2]! - chain[0]!);
    const known = total ? c.num("totalValue") : c.num("valueDifference");
    const scale = known / (total ? sum : diff);
    result = chain[1]! * scale;
    askName = B;
    step = total
      ? [
          c.t(
            `Total parts = ${chain.join(" + ")} = ${sum}. One part = ${fmt(known)} ÷ ${sum} = ${fmt(scale)}.`,
            `कुल भाग = ${chain.join(" + ")} = ${sum}। 1 भाग = ${fmt(known)} ÷ ${sum} = ${fmt(scale)}।`,
            `ਕੁੱਲ ਭਾਗ = ${chain.join(" + ")} = ${sum}। 1 ਭਾਗ = ${fmt(known)} ÷ ${sum} = ${fmt(scale)}।`,
          ),
          M(`${B}=${chain[1]}\\times${fmt(scale)}=${fmt(result)}`),
        ]
      : [
          c.t(
            `Difference of ${A} and ${C} = ${Math.max(chain[0]!, chain[2]!)} − ${Math.min(chain[0]!, chain[2]!)} = ${diff} parts = ${fmt(known)}. One part = ${fmt(known)} ÷ ${diff} = ${fmt(scale)}.`,
            `${A} और ${C} का अंतर = ${Math.max(chain[0]!, chain[2]!)} − ${Math.min(chain[0]!, chain[2]!)} = ${diff} भाग = ${fmt(known)}। 1 भाग = ${fmt(known)} ÷ ${diff} = ${fmt(scale)}।`,
            `${A} ਅਤੇ ${C} ਦਾ ਅੰਤਰ = ${Math.max(chain[0]!, chain[2]!)} − ${Math.min(chain[0]!, chain[2]!)} = ${diff} ਭਾਗ = ${fmt(known)}। 1 ਭਾਗ = ${fmt(known)} ÷ ${diff} = ${fmt(scale)}।`,
          ),
          M(`${B}=${chain[1]}\\times${fmt(scale)}=${fmt(result)}`),
        ];
  }
  if (fmt(result) !== String(c.s.answerValue)) return null;
  return [
    ...lines,
    ...step,
    c.t(`So ${askName} = ${fmt(result)}.`, `इसलिए ${askName} = ${fmt(result)} है।`, `ਇਸ ਲਈ ${askName} = ${fmt(result)} ਹੈ।`),
  ];
}

/* ---------- ratio changes ---------- */

function initialSplit(c: Ctx, a: number, b: number, total: number): { lines: string[]; x: number; y: number } {
  const [A, B] = [c.name("A"), c.name("B")];
  const sum = a + b;
  const unit = total / sum;
  const x = a * unit, y = b * unit;
  return {
    x, y,
    lines: [
      c.t(
        `Total parts = ${a} + ${b} = ${sum}. One part = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}.`,
        `कुल भाग = ${a} + ${b} = ${sum}। 1 भाग = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`,
        `ਕੁੱਲ ਭਾਗ = ${a} + ${b} = ${sum}। 1 ਭਾਗ = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`,
      ),
      M(`${A}=${a}\\times${fmt(unit)}=${fmt(x)},\\ \\ ${B}=${b}\\times${fmt(unit)}=${fmt(y)}`),
    ],
  };
}

function finalRatioLines(c: Ctx, fa: number, fb: number): { lines: string[]; answer: string } {
  const [A, B] = [c.name("A"), c.name("B")];
  const red = simplifyRatio([fa, fb]);
  const answer = ratio(red);
  const reduced = gcd(fa, fb) > 1;
  return {
    answer,
    lines: [
      M(reduced ? `${A}:${B}=${fmt(fa)}:${fmt(fb)}=${answer}` : `${A}:${B}=${fmt(fa)}:${fmt(fb)}`),
      c.t(`So the new ratio is ${answer}.`, `इसलिए नया अनुपात ${answer} है।`, `ਇਸ ਲਈ ਨਵਾਂ ਅਨੁਪਾਤ ${answer} ਹੈ।`),
    ],
  };
}

function successiveChange(c: Ctx): string[] | null {
  const [A, B] = [c.name("A"), c.name("B")];
  const split = initialSplit(c, c.num("ratioA"), c.num("ratioB"), c.num("totalValue"));
  const get = (k: string, alt?: string) => Number(c.p.variables[k] ?? (alt ? c.p.variables[alt] : 0) ?? 0);
  const addA = get("valueAddA", "commonAdd"), remA = get("valueRemoveA", "commonRemove");
  const addB = get("valueAddB", "commonAdd"), remB = get("valueRemoveB", "commonRemove");
  const fa = split.x + addA - remA, fb = split.y + addB - remB;
  const describe = (name: string, start: number, add: number, rem: number, end: number) => {
    if (add && rem) return M(`${name}=${fmt(start)}+${fmt(add)}-${fmt(rem)}=${fmt(end)}`);
    if (add) return M(`${name}=${fmt(start)}+${fmt(add)}=${fmt(end)}`);
    if (rem) return M(`${name}=${fmt(start)}-${fmt(rem)}=${fmt(end)}`);
    return M(`${name}=${fmt(end)}`);
  };
  const final = finalRatioLines(c, fa, fb);
  if (final.answer !== String(c.s.answerValue)) return null;
  return [
    ...split.lines,
    c.t(`Apply the change to each amount.`, `अब हर राशि में दिया गया बदलाव करें।`, `ਹੁਣ ਹਰ ਰਾਸ਼ੀ ਵਿੱਚ ਦਿੱਤੀ ਤਬਦੀਲੀ ਕਰੋ।`),
    describe(A, split.x, addA, remA, fa),
    describe(B, split.y, addB, remB, fb),
    ...final.lines,
  ];
}

function transfer(c: Ctx): string[] | null {
  const [A, B] = [c.name("A"), c.name("B")];
  const split = initialSplit(c, c.num("ratioA"), c.num("ratioB"), c.num("totalValue"));
  const t = c.num("transferValue");
  const toA = String(c.p.variables.transferDirection ?? "B_TO_A") === "B_TO_A";
  const fa = toA ? split.x + t : split.x - t;
  const fb = toA ? split.y - t : split.y + t;
  const final = finalRatioLines(c, fa, fb);
  if (final.answer !== String(c.s.answerValue)) return null;
  const [from, to] = toA ? [B, A] : [A, B];
  return [
    ...split.lines,
    c.t(
      `${fmt(t)} moves from ${from} to ${to}, so ${to} increases and ${from} decreases by ${fmt(t)}.`,
      `${from} से ${to} को ${fmt(t)} जाता है, इसलिए ${to} में ${fmt(t)} बढ़ता है और ${from} में ${fmt(t)} घटता है।`,
      `${from} ਤੋਂ ${to} ਕੋਲ ${fmt(t)} ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ${to} ਵਿੱਚ ${fmt(t)} ਵਧਦਾ ਹੈ ਅਤੇ ${from} ਵਿੱਚ ${fmt(t)} ਘਟਦਾ ਹੈ।`,
    ),
    M(toA ? `${A}=${fmt(split.x)}+${fmt(t)}=${fmt(fa)},\\ \\ ${B}=${fmt(split.y)}-${fmt(t)}=${fmt(fb)}` : `${A}=${fmt(split.x)}-${fmt(t)}=${fmt(fa)},\\ \\ ${B}=${fmt(split.y)}+${fmt(t)}=${fmt(fb)}`),
    ...final.lines,
  ];
}

function reconstruct(c: Ctx): string[] | null {
  const [A, B] = [c.name("A"), c.name("B")];
  const v = c.p.variables;
  const answer = String(c.s.answerValue);
  const reduceTail = (oa: number, ob: number): { lines: string[]; ans: string } => {
    const ans = ratio(simplifyRatio([oa, ob]));
    return {
      ans,
      lines: [
        M(gcd(oa, ob) > 1 ? `${A}:${B}=${fmt(oa)}:${fmt(ob)}=${ans}` : `${A}:${B}=${fmt(oa)}:${fmt(ob)}`),
        c.t(`So the original ratio is ${ans}.`, `इसलिए मूल अनुपात ${ans} है।`, `ਇਸ ਲਈ ਮੂਲ ਅਨੁਪਾਤ ${ans} ਹੈ।`),
      ],
    };
  };
  const splitFinal = (total: number) => {
    const fa = c.num("finalRatioA"), fb = c.num("finalRatioB");
    const sum = fa + fb;
    const unit = total / sum;
    return {
      fa: fa * unit, fb: fb * unit,
      lines: [
        c.t(
          `Final parts = ${fa} + ${fb} = ${sum}. One part = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}.`,
          `अंतिम भाग = ${fa} + ${fb} = ${sum}। 1 भाग = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`,
          `ਅੰਤਿਮ ਭਾਗ = ${fa} + ${fb} = ${sum}। 1 ਭਾਗ = ${fmt(total)} ÷ ${sum} = ${fmt(unit)}।`,
        ),
        M(`${A}=${fa}\\times${fmt(unit)}=${fmt(fa * unit)},\\ \\ ${B}=${fb}\\times${fmt(unit)}=${fmt(fb * unit)}`),
      ],
    };
  };

  // 1. final amount of A is given; find the original total
  if (v.finalValueA !== undefined && v.valueAddA !== undefined) {
    const fa = c.num("finalRatioA"), fb = c.num("finalRatioB");
    const finalA = c.num("finalValueA");
    const finalB = finalA * fb / fa;
    const add = c.num("valueAddA");
    const total = finalA - add + finalB;
    if (fmt(total) !== answer) return null;
    return [
      c.t(
        `${B} did not change, so it stays ${fmt(finalB)}. Final ${A}:${B} = ${fa}:${fb} and final ${A} = ${fmt(finalA)}, so ${B} = ${fmt(finalA)} × ${fb} ÷ ${fa} = ${fmt(finalB)}.`,
        `${B} नहीं बदला, इसलिए वह ${fmt(finalB)} ही रहेगा। अंतिम ${A}:${B} = ${fa}:${fb} और अंतिम ${A} = ${fmt(finalA)}, इसलिए ${B} = ${fmt(finalA)} × ${fb} ÷ ${fa} = ${fmt(finalB)}।`,
        `${B} ਨਹੀਂ ਬਦਲਿਆ, ਇਸ ਲਈ ਉਹ ${fmt(finalB)} ਹੀ ਰਹੇਗਾ। ਅੰਤਿਮ ${A}:${B} = ${fa}:${fb} ਅਤੇ ਅੰਤਿਮ ${A} = ${fmt(finalA)}, ਇਸ ਲਈ ${B} = ${fmt(finalA)} × ${fb} ÷ ${fa} = ${fmt(finalB)}।`,
      ),
      c.t(
        `${A} was increased by ${fmt(add)}, so the original ${A} = ${fmt(finalA)} − ${fmt(add)} = ${fmt(finalA - add)}.`,
        `${A} में ${fmt(add)} बढ़ाया गया था, इसलिए मूल ${A} = ${fmt(finalA)} − ${fmt(add)} = ${fmt(finalA - add)}।`,
        `${A} ਵਿੱਚ ${fmt(add)} ਵਧਾਇਆ ਗਿਆ ਸੀ, ਇਸ ਲਈ ਮੂਲ ${A} = ${fmt(finalA)} − ${fmt(add)} = ${fmt(finalA - add)}।`,
      ),
      M(`${fmt(finalA - add)}+${fmt(finalB)}=${fmt(total)}`),
      c.t(`So the original total is ${fmt(total)}.`, `इसलिए मूल कुल ${fmt(total)} है।`, `ਇਸ ਲਈ ਮੂਲ ਕੁੱਲ ${fmt(total)} ਹੈ।`),
    ];
  }

  // 2. the same number is added to both; find that number
  if (v.ratioA !== undefined && v.finalRatioA !== undefined && v.transferDirection === undefined) {
    const split = initialSplit(c, c.num("ratioA"), c.num("ratioB"), c.num("totalValue"));
    const fa = c.num("finalRatioA"), fb = c.num("finalRatioB");
    const diff = split.x - split.y;
    const parts = fa - fb;
    const unit = diff / parts;
    const addNo = fa * unit - split.x;
    if (fmt(addNo) !== answer || !Number.isFinite(addNo)) return null;
    return [
      ...split.lines,
      c.t(
        `Adding the same number to both does not change their difference, so the difference stays ${fmt(Math.abs(diff))}.`,
        `दोनों में समान संख्या जोड़ने से उनका अंतर नहीं बदलता, इसलिए अंतर ${fmt(Math.abs(diff))} ही रहेगा।`,
        `ਦੋਵਾਂ ਵਿੱਚ ਇੱਕੋ ਸੰਖਿਆ ਜੋੜਨ ਨਾਲ ਉਨ੍ਹਾਂ ਦਾ ਅੰਤਰ ਨਹੀਂ ਬਦਲਦਾ, ਇਸ ਲਈ ਅੰਤਰ ${fmt(Math.abs(diff))} ਹੀ ਰਹੇਗਾ।`,
      ),
      c.t(
        `In the final ratio ${fa}:${fb} the difference is ${Math.abs(parts)} parts, so one part = ${fmt(Math.abs(diff))} ÷ ${Math.abs(parts)} = ${fmt(Math.abs(unit))}.`,
        `अंतिम अनुपात ${fa}:${fb} में अंतर ${Math.abs(parts)} भाग है, इसलिए 1 भाग = ${fmt(Math.abs(diff))} ÷ ${Math.abs(parts)} = ${fmt(Math.abs(unit))}।`,
        `ਅੰਤਿਮ ਅਨੁਪਾਤ ${fa}:${fb} ਵਿੱਚ ਅੰਤਰ ${Math.abs(parts)} ਭਾਗ ਹੈ, ਇਸ ਲਈ 1 ਭਾਗ = ${fmt(Math.abs(diff))} ÷ ${Math.abs(parts)} = ${fmt(Math.abs(unit))}।`,
      ),
      M(`${A}=${fa}\\times${fmt(unit)}=${fmt(fa * unit)}`),
      M(`${fmt(fa * unit)}-${fmt(split.x)}=${fmt(addNo)}`),
      c.t(`So the number added is ${fmt(addNo)}.`, `इसलिए जोड़ी गई संख्या ${fmt(addNo)} है।`, `ਇਸ ਲਈ ਜੋੜੀ ਗਈ ਸੰਖਿਆ ${fmt(addNo)} ਹੈ।`),
    ];
  }

  // 3. the amount transferred is unknown
  if (v.ratioA !== undefined && v.transferDirection !== undefined && v.transferValue === undefined) {
    const split = initialSplit(c, c.num("ratioA"), c.num("ratioB"), c.num("totalValue"));
    const fa = c.num("finalRatioA"), fb = c.num("finalRatioB");
    const finalA = c.num("totalValue") * fa / (fa + fb);
    const aToB = String(v.transferDirection) === "A_TO_B";
    const moved = aToB ? split.x - finalA : finalA - split.x;
    if (fmt(moved) !== answer) return null;
    return [
      ...split.lines,
      c.t(
        `The total does not change in a transfer. Final ${A} = ${fmt(c.num("totalValue"))} × ${fa} ÷ ${fa + fb} = ${fmt(finalA)}.`,
        `स्थानांतरण में कुल नहीं बदलता। अंतिम ${A} = ${fmt(c.num("totalValue"))} × ${fa} ÷ ${fa + fb} = ${fmt(finalA)}।`,
        `ਤਬਦੀਲੀ ਵਿੱਚ ਕੁੱਲ ਨਹੀਂ ਬਦਲਦਾ। ਅੰਤਿਮ ${A} = ${fmt(c.num("totalValue"))} × ${fa} ÷ ${fa + fb} = ${fmt(finalA)}।`,
      ),
      M(aToB ? `${fmt(split.x)}-${fmt(finalA)}=${fmt(moved)}` : `${fmt(finalA)}-${fmt(split.x)}=${fmt(moved)}`),
      c.t(`So the amount transferred is ${fmt(moved)}.`, `इसलिए स्थानांतरित राशि ${fmt(moved)} है।`, `ਇਸ ਲਈ ਤਬਦੀਲ ਕੀਤੀ ਰਾਸ਼ੀ ${fmt(moved)} ਹੈ।`),
    ];
  }

  // 4. A was increased; find the original ratio
  if (v.valueAddA !== undefined && v.originalTotal !== undefined) {
    const add = c.num("valueAddA");
    const finalTotal = c.num("originalTotal") + add;
    const sp = splitFinal(finalTotal);
    const tail = reduceTail(sp.fa - add, sp.fb);
    if (tail.ans !== answer) return null;
    return [
      c.t(
        `${A} was increased by ${fmt(add)}, so the final total = ${fmt(c.num("originalTotal"))} + ${fmt(add)} = ${fmt(finalTotal)}.`,
        `${A} में ${fmt(add)} बढ़ाया गया, इसलिए अंतिम कुल = ${fmt(c.num("originalTotal"))} + ${fmt(add)} = ${fmt(finalTotal)}।`,
        `${A} ਵਿੱਚ ${fmt(add)} ਵਧਾਇਆ ਗਿਆ, ਇਸ ਲਈ ਅੰਤਿਮ ਕੁੱਲ = ${fmt(c.num("originalTotal"))} + ${fmt(add)} = ${fmt(finalTotal)}।`,
      ),
      ...sp.lines,
      c.t(
        `Take back the ${fmt(add)} from ${A}: original ${A} = ${fmt(sp.fa)} − ${fmt(add)} = ${fmt(sp.fa - add)}. ${B} is unchanged.`,
        `${A} से ${fmt(add)} वापस घटाएं: मूल ${A} = ${fmt(sp.fa)} − ${fmt(add)} = ${fmt(sp.fa - add)}। ${B} नहीं बदला।`,
        `${A} ਵਿੱਚੋਂ ${fmt(add)} ਵਾਪਸ ਘਟਾਓ: ਮੂਲ ${A} = ${fmt(sp.fa)} − ${fmt(add)} = ${fmt(sp.fa - add)}। ${B} ਨਹੀਂ ਬਦਲਿਆ।`,
      ),
      ...tail.lines,
    ];
  }

  // 5. B was reduced; find the original ratio
  if (v.valueRemoveB !== undefined) {
    const rem = c.num("valueRemoveB");
    const finalTotal = c.num("totalValue") - rem;
    const sp = splitFinal(finalTotal);
    const tail = reduceTail(sp.fa, sp.fb + rem);
    if (tail.ans !== answer) return null;
    return [
      c.t(
        `${fmt(rem)} was removed from ${B}, so the final total = ${fmt(c.num("totalValue"))} − ${fmt(rem)} = ${fmt(finalTotal)}.`,
        `${B} से ${fmt(rem)} घटाया गया, इसलिए अंतिम कुल = ${fmt(c.num("totalValue"))} − ${fmt(rem)} = ${fmt(finalTotal)}।`,
        `${B} ਵਿੱਚੋਂ ${fmt(rem)} ਘਟਾਇਆ ਗਿਆ, ਇਸ ਲਈ ਅੰਤਿਮ ਕੁੱਲ = ${fmt(c.num("totalValue"))} − ${fmt(rem)} = ${fmt(finalTotal)}।`,
      ),
      ...sp.lines,
      c.t(
        `Add back the ${fmt(rem)} to ${B}: original ${B} = ${fmt(sp.fb)} + ${fmt(rem)} = ${fmt(sp.fb + rem)}. ${A} is unchanged.`,
        `${B} में ${fmt(rem)} वापस जोड़ें: मूल ${B} = ${fmt(sp.fb)} + ${fmt(rem)} = ${fmt(sp.fb + rem)}। ${A} नहीं बदला।`,
        `${B} ਵਿੱਚ ${fmt(rem)} ਵਾਪਸ ਜੋੜੋ: ਮੂਲ ${B} = ${fmt(sp.fb)} + ${fmt(rem)} = ${fmt(sp.fb + rem)}। ${A} ਨਹੀਂ ਬਦਲਿਆ।`,
      ),
      ...tail.lines,
    ];
  }

  // 6. a transfer happened; the final ratio is known, undo it
  if (v.transferValue !== undefined && v.totalValue !== undefined) {
    const t = c.num("transferValue");
    const aToB = String(v.transferDirection ?? "A_TO_B") === "A_TO_B";
    const sp = splitFinal(c.num("totalValue"));
    const oa = aToB ? sp.fa + t : sp.fa - t;
    const ob = aToB ? sp.fb - t : sp.fb + t;
    const tail = reduceTail(oa, ob);
    if (tail.ans !== answer) return null;
    const [from, to] = aToB ? [A, B] : [B, A];
    return [
      c.t(`The total does not change in a transfer, so the final amounts are found from the total ${fmt(c.num("totalValue"))}.`, `स्थानांतरण में कुल नहीं बदलता, इसलिए अंतिम राशियां कुल ${fmt(c.num("totalValue"))} से निकालते हैं।`, `ਤਬਦੀਲੀ ਵਿੱਚ ਕੁੱਲ ਨਹੀਂ ਬਦਲਦਾ, ਇਸ ਲਈ ਅੰਤਿਮ ਰਾਸ਼ੀਆਂ ਕੁੱਲ ${fmt(c.num("totalValue"))} ਤੋਂ ਕੱਢਦੇ ਹਾਂ।`),
      ...sp.lines,
      c.t(
        `${fmt(t)} went from ${from} to ${to}, so take it back: ${from} gets ${fmt(t)} more and ${to} gets ${fmt(t)} less.`,
        `${from} से ${to} को ${fmt(t)} गया था, इसलिए वापस करें: ${from} में ${fmt(t)} जोड़ें और ${to} से ${fmt(t)} घटाएं।`,
        `${from} ਤੋਂ ${to} ਕੋਲ ${fmt(t)} ਗਿਆ ਸੀ, ਇਸ ਲਈ ਵਾਪਸ ਕਰੋ: ${from} ਵਿੱਚ ${fmt(t)} ਜੋੜੋ ਅਤੇ ${to} ਵਿੱਚੋਂ ${fmt(t)} ਘਟਾਓ।`,
      ),
      M(aToB ? `${A}=${fmt(sp.fa)}+${fmt(t)}=${fmt(oa)},\\ \\ ${B}=${fmt(sp.fb)}-${fmt(t)}=${fmt(ob)}` : `${A}=${fmt(sp.fa)}-${fmt(t)}=${fmt(oa)},\\ \\ ${B}=${fmt(sp.fb)}+${fmt(t)}=${fmt(ob)}`),
      ...tail.lines,
    ];
  }
  return null;
}

/* ---------- partitions ---------- */

function partition(c: Ctx): string[] | null {
  const [A, B, C, D] = [c.name("A"), c.name("B"), c.name("C"), c.name("D")];
  const a = c.num("ratioA"), b = c.num("ratioB"), sc = c.num("subRatioC"), sd = c.num("subRatioD");
  const total = c.num("totalValue");
  const unit = total / (a + b);
  const shareA = a * unit, shareB = b * unit;
  const branch = String(c.p.variables.branchPart ?? "A");
  const branchName = branch === "B" ? B : A;
  const branchShare = branch === "B" ? shareB : shareA;
  const u2 = branchShare / (sc + sd);
  const subC = sc * u2, subD = sd * u2;
  const kind = c.p.taskKind;
  const targetD = String(c.p.variables.targetSubPart ?? "C") === "D";
  const lines: string[] = [
    c.t(
      `Divide ${fmt(total)} in the ratio ${a}:${b}. Total parts = ${a + b}, one part = ${fmt(total)} ÷ ${a + b} = ${fmt(unit)}.`,
      `${fmt(total)} को ${a}:${b} में बांटें। कुल भाग = ${a + b}, 1 भाग = ${fmt(total)} ÷ ${a + b} = ${fmt(unit)}।`,
      `${fmt(total)} ਨੂੰ ${a}:${b} ਵਿੱਚ ਵੰਡੋ। ਕੁੱਲ ਭਾਗ = ${a + b}, 1 ਭਾਗ = ${fmt(total)} ÷ ${a + b} = ${fmt(unit)}।`,
    ),
    M(`${A}=${a}\\times${fmt(unit)}=${fmt(shareA)},\\ \\ ${B}=${b}\\times${fmt(unit)}=${fmt(shareB)}`),
  ];
  const qlNumber = Number(String(c.p.questionLanguageId).replace(/\D/g, ""));
  if (kind === "conditionalDistribution" && (qlNumber === 503 || qlNumber === 504) && c.has("thresholdValue")) {
    lines.push(c.t(
      `The share of ${branchName} is ${fmt(branchShare)}, which meets the condition about ${fmt(c.num("thresholdValue"))}, so it is divided further.`,
      `${branchName} का हिस्सा ${fmt(branchShare)} है, जो ${fmt(c.num("thresholdValue"))} वाली शर्त को पूरा करता है, इसलिए इसे आगे बांटा जाता है।`,
      `${branchName} ਦਾ ਹਿੱਸਾ ${fmt(branchShare)} ਹੈ, ਜੋ ${fmt(c.num("thresholdValue"))} ਵਾਲੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਇਸਨੂੰ ਅੱਗੇ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`,
    ));
  }
  lines.push(
    c.t(
      `Now divide the share of ${branchName}, ${fmt(branchShare)}, in the ratio ${sc}:${sd}. One part = ${fmt(branchShare)} ÷ ${sc + sd} = ${fmt(u2)}.`,
      `अब ${branchName} के हिस्से ${fmt(branchShare)} को ${sc}:${sd} में बांटें। 1 भाग = ${fmt(branchShare)} ÷ ${sc + sd} = ${fmt(u2)}।`,
      `ਹੁਣ ${branchName} ਦੇ ਹਿੱਸੇ ${fmt(branchShare)} ਨੂੰ ${sc}:${sd} ਵਿੱਚ ਵੰਡੋ। 1 ਭਾਗ = ${fmt(branchShare)} ÷ ${sc + sd} = ${fmt(u2)}।`,
    ),
    M(`${C}=${sc}\\times${fmt(u2)}=${fmt(subC)},\\ \\ ${D}=${sd}\\times${fmt(u2)}=${fmt(subD)}`),
  );
  if (kind === "weightedNestedPartition") {
    const wc = c.num("weightC"), wd = c.num("weightD");
    const result = subC * wc + subD * wd;
    if (fmt(result) !== String(c.s.answerValue)) return null;
    lines.push(
      c.t(`Multiply each share by its weight and add.`, `हर हिस्से को उसके भार से गुणा करके जोड़ें।`, `ਹਰ ਹਿੱਸੇ ਨੂੰ ਉਸਦੇ ਭਾਰ ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਜੋੜੋ।`),
      M(`${fmt(subC)}\\times${wc}+${fmt(subD)}\\times${wd}=${fmt(result)}`),
      c.t(`So the total weighted value is ${fmt(result)}.`, `इसलिए कुल भारित मान ${fmt(result)} है।`, `ਇਸ ਲਈ ਕੁੱਲ ਭਾਰਿਤ ਮੁੱਲ ${fmt(result)} ਹੈ।`),
    );
    return lines;
  }
  const result = targetD ? subD : subC;
  if (fmt(result) !== String(c.s.answerValue)) return null;
  lines.push(c.t(`So the share of ${targetD ? D : C} is ${fmt(result)}.`, `इसलिए ${targetD ? D : C} का हिस्सा ${fmt(result)} है।`, `ਇਸ ਲਈ ${targetD ? D : C} ਦਾ ਹਿੱਸਾ ${fmt(result)} ਹੈ।`));
  return lines;
}

/* ---------- inverse proportion ---------- */

function inverse(c: Ctx): string[] | null {
  const v = c.p.variables;
  const answer = String(c.s.answerValue);
  if (v.menA !== undefined) {
    const mA = c.num("menA"), dA = c.num("daysA"), mB = c.num("menB");
    const result = mA * dA / mB;
    if (fmt(result) !== answer) return null;
    return [
      c.t(`The work is fixed, so workers × days is the same. Work = ${mA} × ${dA} = ${mA * dA}.`, `काम तय है, इसलिए कामगार × दिन समान रहता है। काम = ${mA} × ${dA} = ${mA * dA}।`, `ਕੰਮ ਤੈਅ ਹੈ, ਇਸ ਲਈ ਮਜ਼ਦੂਰ × ਦਿਨ ਇੱਕੋ ਰਹਿੰਦਾ ਹੈ। ਕੰਮ = ${mA} × ${dA} = ${mA * dA}।`),
      c.t(`With ${mB} workers the days = ${mA * dA} ÷ ${mB}.`, `${mB} कामगारों के साथ दिन = ${mA * dA} ÷ ${mB}।`, `${mB} ਮਜ਼ਦੂਰਾਂ ਨਾਲ ਦਿਨ = ${mA * dA} ÷ ${mB}।`),
      M(`${mA * dA}\\div${mB}=${fmt(result)}`),
      c.t(`So it takes ${fmt(result)} days.`, `इसलिए ${fmt(result)} दिन लगेंगे।`, `ਇਸ ਲਈ ${fmt(result)} ਦਿਨ ਲੱਗਣਗੇ।`),
    ];
  }
  if (v.baseWorkers !== undefined) {
    const bw = c.num("baseWorkers"), bd = c.num("baseDays"), wn = c.num("workNumerator"), wdn = c.num("workDenominator"), td = c.num("targetDays");
    const whole = bw * bd;
    const part = whole * wn / wdn;
    const result = part / td;
    if (fmt(result) !== answer) return null;
    return [
      c.t(`Whole work = ${bw} × ${bd} = ${whole} worker-days.`, `पूरा काम = ${bw} × ${bd} = ${whole} कामगार-दिन।`, `ਪੂਰਾ ਕੰਮ = ${bw} × ${bd} = ${whole} ਮਜ਼ਦੂਰ-ਦਿਨ।`),
      c.t(`Work to be done = ${wn}/${wdn} of ${whole} = ${fmt(part)} worker-days.`, `करने वाला काम = ${whole} का ${wn}/${wdn} = ${fmt(part)} कामगार-दिन।`, `ਕਰਨ ਵਾਲਾ ਕੰਮ = ${whole} ਦਾ ${wn}/${wdn} = ${fmt(part)} ਮਜ਼ਦੂਰ-ਦਿਨ।`),
      c.t(`Workers needed = ${fmt(part)} ÷ ${td} days.`, `आवश्यक कामगार = ${fmt(part)} ÷ ${td} दिन।`, `ਲੋੜੀਂਦੇ ਮਜ਼ਦੂਰ = ${fmt(part)} ÷ ${td} ਦਿਨ।`),
      M(`${fmt(part)}\\div${td}=${fmt(result)}`),
      c.t(`So ${fmt(result)} workers are needed.`, `इसलिए ${fmt(result)} कामगार चाहिए।`, `ਇਸ ਲਈ ${fmt(result)} ਮਜ਼ਦੂਰ ਚਾਹੀਦੇ ਹਨ।`),
    ];
  }
  if (v.initialWorkers !== undefined) {
    const iw = c.num("initialWorkers"), od = c.num("originalDays"), dw = c.num("daysWorked");
    const active = String(v.workerChangeDirection) === "LEAVE" ? c.num("remainingWorkers") : iw + c.num("addedWorkers");
    const total = iw * od, done = iw * dw, left = total - done;
    const result = left / active;
    if (fmt(result) !== answer) return null;
    return [
      c.t(`Whole work = ${iw} × ${od} = ${total} worker-days.`, `पूरा काम = ${iw} × ${od} = ${total} कामगार-दिन।`, `ਪੂਰਾ ਕੰਮ = ${iw} × ${od} = ${total} ਮਜ਼ਦੂਰ-ਦਿਨ।`),
      c.t(`Work done in ${dw} days = ${iw} × ${dw} = ${done}. Work left = ${total} − ${done} = ${left}.`, `${dw} दिनों में हुआ काम = ${iw} × ${dw} = ${done}। बचा काम = ${total} − ${done} = ${left}।`, `${dw} ਦਿਨਾਂ ਵਿੱਚ ਹੋਇਆ ਕੰਮ = ${iw} × ${dw} = ${done}। ਬਚਿਆ ਕੰਮ = ${total} − ${done} = ${left}।`),
      c.t(`Now ${active} workers do the rest.`, `अब बाकी काम ${active} कामगार करते हैं।`, `ਹੁਣ ਬਾਕੀ ਕੰਮ ${active} ਮਜ਼ਦੂਰ ਕਰਦੇ ਹਨ।`),
      M(`${left}\\div${active}=${fmt(result)}`),
      c.t(`So ${fmt(result)} more days are needed.`, `इसलिए ${fmt(result)} दिन और लगेंगे।`, `ਇਸ ਲਈ ${fmt(result)} ਦਿਨ ਹੋਰ ਲੱਗਣਗੇ।`),
    ];
  }
  if (v.ratioA1 !== undefined) {
    const { lines, chain } = chainFor(c);
    const [A, C] = [c.name("A"), c.name("C")];
    const hasA = v.valueA !== undefined;
    const known = hasA ? c.num("valueA") : c.num("valueC");
    const kPart = hasA ? chain[0]! : chain[2]!;
    const tPart = hasA ? chain[2]! : chain[0]!;
    const kName = hasA ? A : C, tName = hasA ? C : A;
    const result = known * kPart / tPart;
    if (fmt(result) !== answer) return null;
    return [
      ...lines,
      c.t(
        `Time is in inverse ratio of the rate. So ${A}:${C} time = ${tPart === chain[2] ? `${chain[2]}:${chain[0]}` : `${chain[2]}:${chain[0]}`}. ${tName} takes ${kPart}/${tPart} times the time of ${kName}.`,
        `समय, दर के उल्टे अनुपात में होता है। ${kName} के ${kPart} भाग की दर पर समय ${known}, तो ${tName} (${tPart} भाग की दर) का समय ${kPart}/${tPart} गुना होगा।`,
        `ਸਮਾਂ, ਦਰ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ${kName} ਦੇ ${kPart} ਭਾਗ ਦੀ ਦਰ ਤੇ ਸਮਾਂ ${known}, ਤਾਂ ${tName} (${tPart} ਭਾਗ ਦੀ ਦਰ) ਦਾ ਸਮਾਂ ${kPart}/${tPart} ਗੁਣਾ ਹੋਵੇਗਾ।`,
      ),
      M(`${fmt(known)}\\times\\frac{${kPart}}{${tPart}}=${fmt(result)}`),
      c.t(`So the time for ${tName} is ${fmt(result)}.`, `इसलिए ${tName} का समय ${fmt(result)} है।`, `ਇਸ ਲਈ ${tName} ਦਾ ਸਮਾਂ ${fmt(result)} ਹੈ।`),
    ];
  }
  if (v.ratioA !== undefined && (v.valueA !== undefined || v.valueB !== undefined)) {
    const a = c.num("ratioA"), b = c.num("ratioB");
    const [A, B] = [c.name("A"), c.name("B")];
    const knownIsA = v.valueA !== undefined;
    const known = knownIsA ? c.num("valueA") : c.num("valueB");
    const kRate = knownIsA ? a : b, tRate = knownIsA ? b : a;
    const kName = knownIsA ? A : B, tName = knownIsA ? B : A;
    const result = known * kRate / tRate;
    if (fmt(result) !== answer) return null;
    return [
      c.t(
        `The rate ratio ${A}:${B} is ${a}:${b}. Time is in the inverse ratio, so the time ratio ${A}:${B} = ${b}:${a}.`,
        `दर का अनुपात ${A}:${B} = ${a}:${b} है। समय उल्टे अनुपात में होता है, इसलिए समय का अनुपात ${A}:${B} = ${b}:${a}।`,
        `ਦਰ ਦਾ ਅਨੁਪਾਤ ${A}:${B} = ${a}:${b} ਹੈ। ਸਮਾਂ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ${A}:${B} = ${b}:${a}।`,
      ),
      c.t(
        `${kName} takes ${fmt(known)}, so ${tName} takes ${fmt(known)} × ${kRate} ÷ ${tRate}.`,
        `${kName} का समय ${fmt(known)} है, इसलिए ${tName} का समय = ${fmt(known)} × ${kRate} ÷ ${tRate}।`,
        `${kName} ਦਾ ਸਮਾਂ ${fmt(known)} ਹੈ, ਇਸ ਲਈ ${tName} ਦਾ ਸਮਾਂ = ${fmt(known)} × ${kRate} ÷ ${tRate}।`,
      ),
      M(`${fmt(known)}\\times\\frac{${kRate}}{${tRate}}=${fmt(result)}`),
      c.t(`So the time for ${tName} is ${fmt(result)}.`, `इसलिए ${tName} का समय ${fmt(result)} है।`, `ਇਸ ਲਈ ${tName} ਦਾ ਸਮਾਂ ${fmt(result)} ਹੈ।`),
    ];
  }
  return null;
}

/* ---------- comparison on a chain ---------- */

/** "6:14 = 3:7", or a sentence when the ratio is already in lowest terms. */
function lowest(c: Ctx, x: number, y: number, reduced: readonly number[]): string {
  if (gcd(x, y) > 1) return M(`${x}:${y}=${ratio(reduced)}`);
  return c.t(`${x}:${y} is already in lowest terms.`, `${x}:${y} पहले से सबसे सरल रूप में है।`, `${x}:${y} ਪਹਿਲਾਂ ਹੀ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਹੈ।`);
}


function comparison(c: Ctx): string[] | null {
  const kind = c.p.taskKind;
  const v = c.p.variables;
  if (kind === "chainEquivalence" && v.equivalentA !== undefined) {
    const a = c.num("ratioA"), b = c.num("ratioB"), ea = c.num("equivalentA"), eb = c.num("equivalentB");
    const r1 = simplifyRatio([a, b]), r2 = simplifyRatio([ea, eb]);
    const same = ratio(r1) === ratio(r2);
    const word = (yes: boolean): Triple => yes
      ? ["equivalent", "समतुल्य", "ਸਮਤੁੱਲ"]
      : ["not equivalent", "समतुल्य नहीं", "ਸਮਤੁੱਲ ਨਹੀਂ"];
    const expected = same ? "Equivalent" : "Not equivalent";
    if (String(c.s.answerValue).toLowerCase() !== expected.toLowerCase()) return null;
    return [
      c.t(`Reduce both ratios to lowest terms and compare.`, `दोनों अनुपातों को सबसे सरल रूप में लिखकर तुलना करें।`, `ਦੋਵੇਂ ਅਨੁਪਾਤ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖ ਕੇ ਤੁਲਨਾ ਕਰੋ।`),
      lowest(c, a, b, r1),
      lowest(c, ea, eb, r2),
      c.t(`Check by cross-multiplying: ${a}×${eb} and ${b}×${ea}.`, `तिरछा गुणा करके जांचें: ${a}×${eb} और ${b}×${ea}।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰਕੇ ਜਾਂਚੋ: ${a}×${eb} ਅਤੇ ${b}×${ea}।`),
      M(`${a}\\times${eb}=${a * eb},\\ \\ ${b}\\times${ea}=${b * ea}`),
      c.t(`The two ratios are ${pick("en", word(same))}.`, `दोनों अनुपात ${pick("hi", word(same))} हैं।`, `ਦੋਵੇਂ ਅਨੁਪਾਤ ${pick("pa", word(same))} ਹਨ।`),
    ];
  }
  const { lines, chain } = kind === "chainEquivalence"
    ? threeChain(c, c.num("ratioA1"), c.num("ratioB1"), c.num("ratioB2"), c.num("ratioC2"))
    : chainFor(c);
  const names = LETTERS.slice(0, chain.length).map((l) => c.name(l));
  const tag = (i: number) => `${names[i]}=${chain[i]}`;
  const listed = chain.map((_, i) => tag(i)).join(",\\ ");
  if (kind === "chainOrdering") {
    const order = chain.map((value, i) => ({ i, value })).sort((x, y) => y.value - x.value).map((e) => names[e.i]).join(" > ");
    const solverOrder = String(c.s.answerValue);
    if (letterKey(order) !== letterKey(solverOrder)) return null;
    return [
      ...lines,
      M(listed),
      c.t(`Arrange from the largest to the smallest.`, `सबसे बड़े से सबसे छोटे के क्रम में लिखें।`, `ਸਭ ਤੋਂ ਵੱਡੇ ਤੋਂ ਸਭ ਤੋਂ ਛੋਟੇ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।`),
      c.t(`So the order is ${order}.`, `इसलिए क्रम ${order} है।`, `ਇਸ ਲਈ ਕ੍ਰਮ ${order} ਹੈ।`),
    ];
  }
  if (kind === "chainInequality") {
    const pair = String(v.comparisonPair ?? "AC");
    const i = LETTERS.indexOf(pair[0]!), j = LETTERS.indexOf(pair[1]!);
    const winner = chain[i]! >= chain[j]! ? i : j;
    if (chain[i] === chain[j]) return null;
    const winnerName = names[winner]!;
    if (letterKey(winnerName) !== letterKey(String(c.s.answerValue))) return null;
    return [
      ...lines,
      M(`${tag(i)},\\ ${tag(j)}`),
      c.t(
        `${chain[winner]} is more than ${chain[winner === i ? j : i]}, so ${winnerName} is greater.`,
        `${chain[winner]}, ${chain[winner === i ? j : i]} से बड़ा है, इसलिए ${winnerName} बड़ा है।`,
        `${chain[winner]}, ${chain[winner === i ? j : i]} ਤੋਂ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ${winnerName} ਵੱਡਾ ਹੈ।`,
      ),
    ];
  }
  if (kind === "chainEquivalence") {
    const ea = c.num("endpointA"), ec = c.num("endpointC");
    const A = c.name("A");
    const last = chain.length - 1;
    const mine = simplifyRatio([chain[0]!, chain[last]!]);
    const theirs = simplifyRatio([ea, ec]);
    const same = ratio(mine) === ratio(theirs);
    const expected = same ? "equivalent" : "not equivalent";
    if (String(c.s.answerValue).toLowerCase() !== expected) return null;
    const endName = names[last]!;
    return [
      ...lines,
      c.t(`From the chain, ${A}:${endName} = ${chain[0]}:${chain[last]} = ${ratio(mine)}.`, `श्रृंखला से ${A}:${endName} = ${chain[0]}:${chain[last]} = ${ratio(mine)}।`, `ਲੜੀ ਤੋਂ ${A}:${endName} = ${chain[0]}:${chain[last]} = ${ratio(mine)}।`),
      c.t(`The given ratio ${ea}:${ec} in lowest terms is ${ratio(theirs)}.`, `दिया गया अनुपात ${ea}:${ec} सरल रूप में ${ratio(theirs)} है।`, `ਦਿੱਤਾ ਅਨੁਪਾਤ ${ea}:${ec} ਸਰਲ ਰੂਪ ਵਿੱਚ ${ratio(theirs)} ਹੈ।`),
      same
        ? c.t(`Both are ${ratio(mine)}, so they are equivalent.`, `दोनों ${ratio(mine)} हैं, इसलिए समतुल्य हैं।`, `ਦੋਵੇਂ ${ratio(mine)} ਹਨ, ਇਸ ਲਈ ਸਮਤੁੱਲ ਹਨ।`)
        : c.t(`${ratio(mine)} and ${ratio(theirs)} are different, so they are not equivalent.`, `${ratio(mine)} और ${ratio(theirs)} अलग हैं, इसलिए समतुल्य नहीं हैं।`, `${ratio(mine)} ਅਤੇ ${ratio(theirs)} ਵੱਖਰੇ ਹਨ, ਇਸ ਲਈ ਸਮਤੁੱਲ ਨਹੀਂ ਹਨ।`),
    ];
  }
  return null;
}


/* ---------- formula style ratio questions (combined inverse chains, speed, distance, time) ---------- */

function formula(c: Ctx, why: Triple, left: readonly number[], right: readonly number[], answerLabel: Triple, result?: readonly number[]): string[] | null {
  const a = left.reduce((x, y) => x * y, 1), b = right.reduce((x, y) => x * y, 1);
  const red = result ?? simplifyRatio([a, b]);
  const answer = ratio(simplifyRatio(red));
  if (answer !== String(c.s.answerValue)) return null;
  const mul = (xs: readonly number[]) => xs.join("\\times");
  return [
    pick(c.lang, why),
    M(`${mul(left)}:${mul(right)}=${a}:${b}${gcd(a, b) > 1 ? `=${answer}` : ""}`),
    c.t(`So ${pick("en", answerLabel)} is ${answer}.`, `इसलिए ${pick("hi", answerLabel)} ${answer} है।`, `ਇਸ ਲਈ ${pick("pa", answerLabel)} ${answer} ਹੈ।`),
  ];
}

const R = (c: Ctx, a: string, b: string): [number, number] => [c.num(a), c.num(b)];

function combined(c: Ctx): string[] | null {
  const v = c.p.variables;
  if (v.efficiencyPartA !== undefined) {
    const oA = c.num("outputRatioA"), oB = c.num("outputRatioB"), wA = c.num("workerRatioA"), wB = c.num("workerRatioB");
    const hA = c.num("hoursRatioA"), hB = c.num("hoursRatioB"), eA = c.num("efficiencyPartA");
    const result = oB * wA * hA * eA / (oA * wB * hB);
    if (fmt(result) !== String(c.s.answerValue)) return null;
    return [
      c.t(
        `Output is proportional to workers × hours × efficiency. So efficiency of B = (output B ÷ output A) × (workers A ÷ workers B) × (hours A ÷ hours B) × efficiency of A.`,
        `उत्पादन ∝ कामगार × घंटे × कार्यक्षमता। इसलिए B की कार्यक्षमता = (B का उत्पादन ÷ A का उत्पादन) × (A के कामगार ÷ B के कामगार) × (A के घंटे ÷ B के घंटे) × A की कार्यक्षमता।`,
        `ਉਤਪਾਦਨ ∝ ਮਜ਼ਦੂਰ × ਘੰਟੇ × ਕਾਰਗੁਜ਼ਾਰੀ। ਇਸ ਲਈ B ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ = (B ਦਾ ਉਤਪਾਦਨ ÷ A ਦਾ ਉਤਪਾਦਨ) × (A ਦੇ ਮਜ਼ਦੂਰ ÷ B ਦੇ ਮਜ਼ਦੂਰ) × (A ਦੇ ਘੰਟੇ ÷ B ਦੇ ਘੰਟੇ) × A ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ।`,
      ),
      M(`\\frac{${oB}\\times${wA}\\times${hA}\\times${eA}}{${oA}\\times${wB}\\times${hB}}=${fmt(result)}`),
      c.t(`So the efficiency of B is ${fmt(result)}.`, `इसलिए B की कार्यक्षमता ${fmt(result)} है।`, `ਇਸ ਲਈ B ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ${fmt(result)} ਹੈ।`),
    ];
  }
  if (v.quantityRatioA !== undefined) {
    const [qA, qB] = R(c, "quantityRatioA", "quantityRatioB"), [tA, tB] = R(c, "timeRatioA", "timeRatioB");
    return formula(c, [
      `Rate = quantity ÷ time. So the rate ratio A:B = (${qA} ÷ ${tA}) : (${qB} ÷ ${tB}) = ${qA}×${tB} : ${qB}×${tA}.`,
      `दर = मात्रा ÷ समय। इसलिए दर का अनुपात A:B = (${qA} ÷ ${tA}) : (${qB} ÷ ${tB}) = ${qA}×${tB} : ${qB}×${tA}।`,
      `ਦਰ = ਮਾਤਰਾ ÷ ਸਮਾਂ। ਇਸ ਲਈ ਦਰ ਦਾ ਅਨੁਪਾਤ A:B = (${qA} ÷ ${tA}) : (${qB} ÷ ${tB}) = ${qA}×${tB} : ${qB}×${tA}।`,
    ], [qA, tB], [qB, tA], ["the rate ratio", "दर का अनुपात", "ਦਰ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.machineRatioA !== undefined) {
    const [oA, oB] = R(c, "outputRatioA", "outputRatioB"), [mA, mB] = R(c, "machineRatioA", "machineRatioB"), [hA, hB] = R(c, "hoursRatioA", "hoursRatioB");
    return formula(c, [
      `Efficiency = output ÷ (machines × hours). So the efficiency ratio A:B = ${oA}×${mB}×${hB} : ${oB}×${mA}×${hA}.`,
      `कार्यक्षमता = उत्पादन ÷ (मशीनें × घंटे)। इसलिए कार्यक्षमता का अनुपात A:B = ${oA}×${mB}×${hB} : ${oB}×${mA}×${hA}।`,
      `ਕਾਰਗੁਜ਼ਾਰੀ = ਉਤਪਾਦਨ ÷ (ਮਸ਼ੀਨਾਂ × ਘੰਟੇ)। ਇਸ ਲਈ ਕਾਰਗੁਜ਼ਾਰੀ ਦਾ ਅਨੁਪਾਤ A:B = ${oA}×${mB}×${hB} : ${oB}×${mA}×${hA}।`,
    ], [oA, mB, hB], [oB, mA, hA], ["the efficiency ratio", "कार्यक्षमता का अनुपात", "ਕਾਰਗੁਜ਼ਾਰੀ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.workerRatioA !== undefined && v.daysRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [dA, dB] = R(c, "daysRatioA", "daysRatioB");
    return formula(c, [
      `The work is the same, so efficiency is inverse to workers × days. Efficiency ratio A:B = ${wB}×${dB} : ${wA}×${dA}.`,
      `काम समान है, इसलिए कार्यक्षमता, कामगार × दिन के उल्टे अनुपात में होती है। कार्यक्षमता का अनुपात A:B = ${wB}×${dB} : ${wA}×${dA}।`,
      `ਕੰਮ ਇੱਕੋ ਜਿਹਾ ਹੈ, ਇਸ ਲਈ ਕਾਰਗੁਜ਼ਾਰੀ, ਮਜ਼ਦੂਰ × ਦਿਨ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੀ ਹੈ। ਕਾਰਗੁਜ਼ਾਰੀ ਦਾ ਅਨੁਪਾਤ A:B = ${wB}×${dB} : ${wA}×${dA}।`,
    ], [wB, dB], [wA, dA], ["the efficiency ratio", "कार्यक्षमता का अनुपात", "ਕਾਰਗੁਜ਼ਾਰੀ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.workerRatioA !== undefined && v.hoursRatioA !== undefined && v.efficiencyRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [hA, hB] = R(c, "hoursRatioA", "hoursRatioB"), [eA, eB] = R(c, "efficiencyRatioA", "efficiencyRatioB");
    return formula(c, [
      `Work done = workers × hours × efficiency. Work ratio A:B = ${wA}×${hA}×${eA} : ${wB}×${hB}×${eB}.`,
      `किया गया काम = कामगार × घंटे × कार्यक्षमता। काम का अनुपात A:B = ${wA}×${hA}×${eA} : ${wB}×${hB}×${eB}।`,
      `ਕੀਤਾ ਕੰਮ = ਮਜ਼ਦੂਰ × ਘੰਟੇ × ਕਾਰਗੁਜ਼ਾਰੀ। ਕੰਮ ਦਾ ਅਨੁਪਾਤ A:B = ${wA}×${hA}×${eA} : ${wB}×${hB}×${eB}।`,
    ], [wA, hA, eA], [wB, hB, eB], ["the work ratio", "काम का अनुपात", "ਕੰਮ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.workerRatioA !== undefined && v.efficiencyRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [eA, eB] = R(c, "efficiencyRatioA", "efficiencyRatioB");
    return formula(c, [
      `For the same work, time is inverse to workers × efficiency. Time ratio A:B = ${wB}×${eB} : ${wA}×${eA}.`,
      `समान काम के लिए समय, कामगार × कार्यक्षमता के उल्टे अनुपात में होता है। समय का अनुपात A:B = ${wB}×${eB} : ${wA}×${eA}।`,
      `ਇੱਕੋ ਕੰਮ ਲਈ ਸਮਾਂ, ਮਜ਼ਦੂਰ × ਕਾਰਗੁਜ਼ਾਰੀ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ A:B = ${wB}×${eB} : ${wA}×${eA}।`,
    ], [wB, eB], [wA, eA], ["the time ratio", "समय का अनुपात", "ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.efficiencyRatioA !== undefined) {
    const [eA, eB] = R(c, "efficiencyRatioA", "efficiencyRatioB"), [tA, tB] = R(c, "timeRatioA", "timeRatioB");
    return formula(c, [
      `Work done = efficiency × time. Work ratio A:B = ${eA}×${tA} : ${eB}×${tB}.`,
      `किया गया काम = कार्यक्षमता × समय। काम का अनुपात A:B = ${eA}×${tA} : ${eB}×${tB}।`,
      `ਕੀਤਾ ਕੰਮ = ਕਾਰਗੁਜ਼ਾਰੀ × ਸਮਾਂ। ਕੰਮ ਦਾ ਅਨੁਪਾਤ A:B = ${eA}×${tA} : ${eB}×${tB}।`,
    ], [eA, tA], [eB, tB], ["the work ratio", "काम का अनुपात", "ਕੰਮ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.ratioA !== undefined && v.timeRatioA !== undefined) {
    const [rA, rB] = R(c, "ratioA", "ratioB"), [tA, tB] = R(c, "timeRatioA", "timeRatioB");
    return formula(c, [
      `Work done = rate × time. Work ratio A:B = ${rA}×${tA} : ${rB}×${tB}.`,
      `किया गया काम = दर × समय। काम का अनुपात A:B = ${rA}×${tA} : ${rB}×${tB}।`,
      `ਕੀਤਾ ਕੰਮ = ਦਰ × ਸਮਾਂ। ਕੰਮ ਦਾ ਅਨੁਪਾਤ A:B = ${rA}×${tA} : ${rB}×${tB}।`,
    ], [rA, tA], [rB, tB], ["the work ratio", "काम का अनुपात", "ਕੰਮ ਦਾ ਅਨੁਪਾਤ"]);
  }
  return null;
}

function inverseExtra(c: Ctx): string[] | null {
  const v = c.p.variables;
  if (v.speedRatioC !== undefined) {
    const sp = [c.num("speedRatioA"), c.num("speedRatioB"), c.num("speedRatioC")];
    const names = ["A", "B", "C"].map((l) => c.name(l));
    const order = sp.map((value, i) => ({ i, value })).sort((x, y) => x.value - y.value).map((e) => names[e.i]).join(" > ");
    if (letterKey(order) !== letterKey(String(c.s.answerValue))) return null;
    return [
      c.t(`For the same distance, time is inverse to speed: the lower the speed, the more the time.`, `समान दूरी के लिए समय, चाल के उल्टे अनुपात में होता है: चाल जितनी कम, समय उतना ज्यादा।`, `ਇੱਕੋ ਦੂਰੀ ਲਈ ਸਮਾਂ, ਚਾਲ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ: ਚਾਲ ਜਿੰਨੀ ਘੱਟ, ਸਮਾਂ ਓਨਾ ਵੱਧ।`),
      M(`${names[0]}=${sp[0]},\\ ${names[1]}=${sp[1]},\\ ${names[2]}=${sp[2]}`),
      c.t(`Arranging from the lowest speed to the highest speed gives the time order from the most to the least: ${order}.`, `सबसे कम चाल से सबसे अधिक चाल के क्रम में रखने पर समय का क्रम (ज्यादा से कम) ${order} होता है।`, `ਸਭ ਤੋਂ ਘੱਟ ਚਾਲ ਤੋਂ ਸਭ ਤੋਂ ਵੱਧ ਚਾਲ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਣ ਨਾਲ ਸਮੇਂ ਦਾ ਕ੍ਰਮ (ਵੱਧ ਤੋਂ ਘੱਟ) ${order} ਬਣਦਾ ਹੈ।`),
    ];
  }
  if (v.speedRatioA !== undefined && v.speedRatioB !== undefined) {
    const a = c.num("speedRatioA"), b = c.num("speedRatioB");
    const fixedTime = String(v.fixedTimeMode) === "YES";
    const pair = fixedTime ? [a, b] : [b, a];
    const answer = ratio(simplifyRatio(pair));
    if (answer !== String(c.s.answerValue)) return null;
    return [
      fixedTime
        ? c.t(`The time is the same, so the distances are in the same ratio as the speeds: ${a}:${b}.`, `समय समान है, इसलिए दूरियों का अनुपात चालों के अनुपात जैसा ही ${a}:${b} है।`, `ਸਮਾਂ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ਚਾਲਾਂ ਦੇ ਅਨੁਪਾਤ ਵਾਂਗ ${a}:${b} ਹੈ।`)
        : c.t(`The distance is the same, so the times are in the inverse ratio of the speeds. Speed ${a}:${b} gives time ${b}:${a}.`, `दूरी समान है, इसलिए समय चालों के उल्टे अनुपात में होता है। चाल ${a}:${b} हो तो समय ${b}:${a} होगा।`, `ਦੂਰੀ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਸਮਾਂ ਚਾਲਾਂ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ਚਾਲ ${a}:${b} ਹੋਵੇ ਤਾਂ ਸਮਾਂ ${b}:${a} ਹੋਵੇਗਾ।`),
      M(gcd(pair[0]!, pair[1]!) > 1 ? `${pair[0]}:${pair[1]}=${answer}` : `${pair[0]}:${pair[1]}`),
      c.t(`So the ratio is ${answer}.`, `इसलिए अनुपात ${answer} है।`, `ਇਸ ਲਈ ਅਨੁਪਾਤ ${answer} ਹੈ।`),
    ];
  }
  if (v.workerRatioA !== undefined && v.efficiencyRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [eA, eB] = R(c, "efficiencyRatioA", "efficiencyRatioB");
    return formula(c, [
      `For the same work, days are inverse to workers × efficiency. Days ratio A:B = ${wB}×${eB} : ${wA}×${eA}.`,
      `समान काम के लिए दिन, कामगार × कार्यक्षमता के उल्टे अनुपात में होते हैं। दिनों का अनुपात A:B = ${wB}×${eB} : ${wA}×${eA}।`,
      `ਇੱਕੋ ਕੰਮ ਲਈ ਦਿਨ, ਮਜ਼ਦੂਰ × ਕਾਰਗੁਜ਼ਾਰੀ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ। ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ A:B = ${wB}×${eB} : ${wA}×${eA}।`,
    ], [wB, eB], [wA, eA], ["the days ratio", "दिनों का अनुपात", "ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.workerRatioA !== undefined && v.daysRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [dA, dB] = R(c, "daysRatioA", "daysRatioB");
    const effA = wB * dB, effB = wA * dA;
    const better = effA > effB ? c.name("A") : effB > effA ? c.name("B") : "";
    const expected = String(c.s.answerValue);
    if (better && letterKey(better) !== letterKey(expected.replace(/^.*?([A-D])$/, "$1"))) return null;
    return [
      c.t(`The work is the same, so efficiency is inverse to workers × days. Efficiency is compared as A:B.`, `काम समान है, इसलिए कार्यक्षमता, कामगार × दिन के उल्टे अनुपात में होती है। कार्यक्षमता की तुलना A:B से करें।`, `ਕੰਮ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਕਾਰਗੁਜ਼ਾਰੀ, ਮਜ਼ਦੂਰ × ਦਿਨ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੀ ਹੈ। ਕਾਰਗੁਜ਼ਾਰੀ ਦੀ ਤੁਲਨਾ A:B ਨਾਲ ਕਰੋ।`),
      M(`${wB}\\times${dB}:${wA}\\times${dA}=${effA}:${effB}`),
      better
        ? c.t(`${better} has the larger value, so ${better} is more efficient.`, `${better} का मान बड़ा है, इसलिए ${better} अधिक कुशल है।`, `${better} ਦਾ ਮੁੱਲ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ${better} ਵੱਧ ਕੁਸ਼ਲ ਹੈ।`)
        : c.t(`Both values are equal, so both are equally efficient.`, `दोनों मान बराबर हैं, इसलिए दोनों समान रूप से कुशल हैं।`, `ਦੋਵੇਂ ਮੁੱਲ ਬਰਾਬਰ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਇੱਕੋ ਜਿੰਨੇ ਕੁਸ਼ਲ ਹਨ।`),
    ];
  }
  if (v.ratioA !== undefined && v.ratioB !== undefined && c.p.answerType === "RATIO") {
    const a = c.num("ratioA"), b = c.num("ratioB");
    const answer = ratio(simplifyRatio([b, a]));
    if (answer !== String(c.s.answerValue)) return null;
    return [
      c.t(`Time is in the inverse ratio of the rate. Rate ${a}:${b} gives time ${b}:${a}.`, `समय, दर के उल्टे अनुपात में होता है। दर ${a}:${b} हो तो समय ${b}:${a} होगा।`, `ਸਮਾਂ, ਦਰ ਦੇ ਉਲਟ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦਾ ਹੈ। ਦਰ ${a}:${b} ਹੋਵੇ ਤਾਂ ਸਮਾਂ ${b}:${a} ਹੋਵੇਗਾ।`),
      M(gcd(a, b) > 1 ? `${b}:${a}=${answer}` : `${b}:${a}`),
      c.t(`So the time ratio is ${answer}.`, `इसलिए समय का अनुपात ${answer} है।`, `ਇਸ ਲਈ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ${answer} ਹੈ।`),
    ];
  }
  return null;
}

function inverseAll(c: Ctx): string[] | null {
  return inverse(c) ?? inverseExtra(c);
}

function sdt(c: Ctx): string[] | null {
  if (c.p.taskKind === "sdtTimeRatioFromSpeedDistance") {
    const [sA, sB] = R(c, "speedRatioA", "speedRatioB"), [dA, dB] = R(c, "distanceRatioA", "distanceRatioB");
    return formula(c, [
      `Time = distance ÷ speed. Time ratio A:B = (${dA} ÷ ${sA}) : (${dB} ÷ ${sB}) = ${dA}×${sB} : ${dB}×${sA}.`,
      `समय = दूरी ÷ चाल। समय का अनुपात A:B = (${dA} ÷ ${sA}) : (${dB} ÷ ${sB}) = ${dA}×${sB} : ${dB}×${sA}।`,
      `ਸਮਾਂ = ਦੂਰੀ ÷ ਚਾਲ। ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ A:B = (${dA} ÷ ${sA}) : (${dB} ÷ ${sB}) = ${dA}×${sB} : ${dB}×${sA}।`,
    ], [dA, sB], [dB, sA], ["the time ratio", "समय का अनुपात", "ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ"]);
  }
  return null;
}

/* ---------- entry point ---------- */

const BUILDERS: Partial<Record<string, (c: Ctx) => string[] | null>> = {
  chainAlignment,
  extendedChainAlignment: extendedChain,
  missingChainRatio: missingChain,
  reverseMiddleFinding: reverseChain,
  reverseEndpointFinding: reverseChain,
  constrainedReverseChain: reverseChain,
  successiveRatioChange: successiveChange,
  transferTracking: transfer,
  reconstructOriginalRatio: reconstruct,
  nestedPartition: partition,
  conditionalDistribution: partition,
  weightedNestedPartition: partition,
  inverseChainWork: inverseAll,
  inverseChainSpeed: inverseAll,
  combinedInverseChain: combined,
  sdtTimeRatioFromSpeedDistance: sdt,
  chainOrdering: comparison,
  chainInequality: comparison,
  chainEquivalence: comparison,
};

/** Returns step-by-step lines, or null when this question is not covered or the check fails. */
export function buildRap002StepExplanation(parameters: Rap002Parameters, solver: Rap002SolverResult): string[] | null {
  const builder = BUILDERS[parameters.taskKind];
  if (!builder) return null;
  try {
    const lines = builder(new Ctx(parameters, solver, parameters.language as Lang));
    return lines && lines.every((line) => line.trim().length > 0) ? lines : null;
  } catch {
    return null;
  }
}
