import { reverseGiven, reverseTarget, reverseText } from "./reverse-chain";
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
    if (this.lang !== "en" || this.p.canonicalProblemId === "RAP-CP-010" || ["RAP-QL-603", "RAP-QL-604", "RAP-QL-605", "RAP-QL-606"].includes(this.p.questionLanguageId)) return letter;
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
        `${B} has ${b1} parts in the first ratio and ${b2} in the second. Use ${common} parts for ${B} in both. Multiply each side of each ratio by the same number.`,
        `पहले अनुपात में ${B} के ${b1} भाग हैं और दूसरे में ${b2}। दोनों में ${B} के ${common} भाग बनाएँ। हर अनुपात के दोनों पदों को एक ही संख्या से गुणा करें।`,
        `ਪਹਿਲੇ ਅਨੁਪਾਤ ਵਿੱਚ ${B} ਦੇ ${b1} ਹਿੱਸੇ ਹਨ ਤੇ ਦੂਜੇ ਵਿੱਚ ${b2}। ਦੋਵਾਂ ਵਿੱਚ ${B} ਦੇ ${common} ਹਿੱਸੇ ਬਣਾਓ। ਹਰੇਕ ਅਨੁਪਾਤ ਦੇ ਦੋਵੇਂ ਪਦਾਂ ਨੂੰ ਇੱਕੋ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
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

// Use only the links shown in the question. Equal terms must represent
// equal amounts before the two ratios can share a single term.
function joinRatios(c: Ctx, links: [string, number, number][]) {
  const lines: string[] = [];
  if (links.some(([, x, y]) => gcd(x, y) > 1)) {
    lines.push(c.t("First divide both terms of each ratio by their greatest common factor.",
      "पहले हर अनुपात के दोनों पदों को उनके सबसे बड़े साझा गुणनखंड से भाग दें।",
      "ਪਹਿਲਾਂ ਹਰੇਕ ਅਨੁਪਾਤ ਦੇ ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਵੰਡੋ।"));
    for (const link of links) {
      const [label, x, y] = link, g = gcd(x, y);
      if (g === 1) continue;
      lines.push(M(`${label}=(${x}\\div ${g}):(${y}\\div ${g})=${x/g}:${y/g}`));
      link[1] /= g;
      link[2] /= g;
    }
  }
  const [label, a, b] = links[0]!;
  let names = label, values = [a, b];
  for (const [next, x, y] of links.slice(1)) {
    const shared = next[0]!, last = values.at(-1)!, common = lcm(last, x);
    lines.push(last === x
      ? c.t(`${shared} already has ${last} ${last===1?"part":"parts"} in both ratios. Write it only once when joining them.`,
          `दोनों अनुपातों में ${shared} के ${last} भाग हैं। इन्हें मिलाते समय ${shared} को एक ही बार लिखें।`,
          `ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${shared} ਦੇ ${last} ਹਿੱਸੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਮਿਲਾਉਣ ਵੇਲੇ ${shared} ਨੂੰ ਇੱਕੋ ਵਾਰ ਲਿਖੋ।`)
      : c.t(`${shared} has ${last} parts in the first ratio and ${x} in the next. Make both counts ${common} before joining the ratios.`,
          `पहले अनुपात में ${shared} के ${last} भाग हैं और अगले में ${x}। अनुपात मिलाने से पहले दोनों में ${shared} के ${common} भाग बनाएँ।`,
          `ਪਹਿਲੇ ਅਨੁਪਾਤ ਵਿੱਚ ${shared} ਦੇ ${last} ਹਿੱਸੇ ਹਨ ਤੇ ਅਗਲੇ ਵਿੱਚ ${x}। ਅਨੁਪਾਤ ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵਾਂ ਵਿੱਚ ${shared} ਦੇ ${common} ਹਿੱਸੇ ਬਣਾਓ।`));
    const scale = (key: string, terms: number[], factor: number) => {
      const scaled = terms.map(n => n * factor);
      if (factor > 1) lines.push(M(`${key}=${ratio(terms)}=${terms.map(n => n + "\\times " + factor).join(":")}=${ratio(scaled)}`));
      return scaled;
    };
    const left = scale(names, values, common / last);
    const right = scale(next, [x, y], common / x);
    if (last !== x) lines.push(c.t(`Both ratios now give ${shared} the same number of parts. Include ${shared} just once.`,
      `अब दोनों अनुपातों में ${shared} के भाग बराबर हैं। ${shared} को एक ही बार लिखें।`,
      `ਹੁਣ ਦੋਵਾਂ ਅਨੁਪਾਤਾਂ ਵਿੱਚ ${shared} ਦੇ ਹਿੱਸੇ ਬਰਾਬਰ ਹਨ। ${shared} ਨੂੰ ਇੱਕੋ ਵਾਰ ਲਿਖੋ।`));
    names += next.slice(1);
    values = [...left, right[1]!];
    lines.push(M(`${names}=${ratio(values)}`));
  }
  const g = gcdMany(values);
  if (g > 1) {
    lines.push(c.t(`Divide every term by ${g}.`, `हर पद को ${g} से भाग दें।`, `ਹਰੇਕ ਪਦ ਨੂੰ ${g} ਨਾਲ ਵੰਡੋ।`));
    values = simplifyRatio(values);
    lines.push(M(`${names}=${ratio(values)}`));
  }
  return { lines, names, values };
}

function linkedRatio(c: Ctx): string[] | null {
  const pair = String(c.p.variables.targetPair ?? "");
  const missing = c.p.taskKind === "missingChainRatio";
  const links: [string, number, number][] = [];
  if (pair !== "BD") links.push(["A:B", c.num("ratioA1"), c.num("ratioB1")]);
  links.push(["B:C", c.num("ratioB2"), c.num("ratioC2")]);
  if (!missing && pair !== "AC") links.push(["C:D", c.num("ratioC3"), c.num("ratioD3")]);

  const joined = joinRatios(c, links);
  const { lines } = joined;
  let { names, values } = joined;
  if (missing) {
    if (ratio(simplifyRatio([values[0]!, values[2]!])) !== ratio(simplifyRatio([c.num("endpointA"), c.num("endpointC")]))) return null;
    if (values[1] !== c.s.answerValue) return null;
    lines.push(c.t(`The three terms have no common factor greater than 1. The middle term B is ${values[1]}.`,
      `तीनों पदों को 1 से बड़ी किसी एक संख्या से पूरा नहीं बाँट सकते। इसलिए बीच का पद B = ${values[1]} है।`,
      `ਤਿੰਨੇ ਪਦ 1 ਤੋਂ ਵੱਡੀ ਕਿਸੇ ਇੱਕ ਗਿਣਤੀ ਨਾਲ ਪੂਰੇ ਨਹੀਂ ਵੰਡੇ ਜਾਂਦੇ। ਇਸ ਲਈ ਵਿਚਕਾਰਲਾ ਪਦ B = ${values[1]} ਹੈ।`));
    return lines;
  }
  if (pair) {
    const u = values[0]!, v = values.at(-1)!, divisor = gcd(u, v);
    names = pair.split("").join(":");
    lines.push(c.t(`For ${names}, take only the first and last terms, ${u} and ${v}.`,
      `${names} के लिए केवल पहला और आखिरी पद लें, यानी ${u} और ${v}।`,
      `${names} ਲਈ ਸਿਰਫ਼ ਪਹਿਲਾ ਅਤੇ ਆਖ਼ਰੀ ਪਦ ਲਓ, ਭਾਵ ${u} ਅਤੇ ${v}।`));
    values = simplifyRatio([u, v]);
    if (divisor > 1) lines.push(M(`${names}=${u}\\div ${divisor}:${v}\\div ${divisor}=${ratio(values)}`));
  }
  const answer = ratio(values);
  if (answer !== c.s.answerValue) return null;
  lines.push(c.t(`In lowest terms, ${names} = ${answer}.`, `सरलतम रूप में ${names} = ${answer} है।`, `ਸਰਲਤਮ ਰੂਪ ਵਿੱਚ ${names} = ${answer} ਹੈ।`));
  return lines;
}

function reverseChain(c: Ctx): string[] | null {
  const given = reverseGiven(c.p), target = reverseTarget(c.p);
  const lines: string[] = [];
  let known: number, parts: number, wanted: number;
  if (given === "total" || given === "difference") {
    const joined = joinRatios(c, [
      ["A:B", c.num("ratioA1"), c.num("ratioB1")],
      ["B:C", c.num("ratioB2"), c.num("ratioC2")],
    ]);
    lines.push(...joined.lines);
    const [a, b, d] = joined.values as [number, number, number];
    wanted = b;
    if (given === "total") {
      known = c.num("totalValue");
      parts = a + b + d;
      lines.push(c.t(`The total of ${known} covers A, B and C together. Add all three numbers of parts.`,
        `कुल ${known} में A, B और C तीनों के हिस्से शामिल हैं। इसलिए तीनों के भाग जोड़ें।`,
        `ਕੁੱਲ ${known} ਵਿੱਚ A, B ਅਤੇ C ਤਿੰਨਾਂ ਦੇ ਹਿੱਸੇ ਸ਼ਾਮਲ ਹਨ। ਇਸ ਲਈ ਤਿੰਨਾਂ ਦੇ ਹਿੱਸੇ ਜੋੜੋ।`),
        M(`${a}+${b}+${d}=${parts}`));
    } else {
      known = c.num("valueDifference");
      parts = Math.abs(a - d);
      lines.push(c.t(`The difference of ${known} is between A and C. Subtract the smaller number of parts from the larger one.`,
        `${known} का अंतर A और C के बीच है। इसलिए दोनों में से बड़े हिस्से के भागों में से छोटे हिस्से के भाग घटाएँ।`,
        `${known} ਦਾ ਫ਼ਰਕ A ਅਤੇ C ਵਿਚਕਾਰ ਹੈ। ਇਸ ਲਈ ਵੱਡੇ ਹਿੱਸੇ ਵਿੱਚੋਂ ਛੋਟਾ ਹਿੱਸਾ ਘਟਾਓ।`),
        M(`${Math.max(a, d)}-${Math.min(a, d)}=${parts}`));
    }
  } else {
    const first = given === "A" || target === "A";
    const left = first ? "A" : "B", right = first ? "B" : "C";
    const x = c.num(first ? "ratioA1" : "ratioB2"), y = c.num(first ? "ratioB1" : "ratioC2");
    const [u, v] = simplifyRatio([x, y]) as [number, number];
    if (u !== x) {
      lines.push(c.t(`Divide both terms by ${gcd(x, y)} to simplify the ratio.`,
        `अनुपात को सरल करने के लिए दोनों पदों को ${gcd(x, y)} से भाग दें।`,
        `ਅਨੁਪਾਤ ਨੂੰ ਸਰਲ ਕਰਨ ਲਈ ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ${gcd(x, y)} ਨਾਲ ਵੰਡੋ।`),
        M(`${left}:${right}=${x}:${y}=${u}:${v}`));
    }
    known = c.num("value" + given);
    parts = given === left ? u : v;
    wanted = given === left ? v : u;
    lines.push(c.t(`In the ratio ${left}:${right} = ${u}:${v}, the number for ${given} is ${parts} and the number for ${target} is ${wanted}.`,
      `${left}:${right} = ${u}:${v} में ${given} के लिए ${parts} और ${target} के लिए ${wanted} भाग हैं।`,
      `${left}:${right} = ${u}:${v} ਵਿੱਚ ${given} ਲਈ ${parts} ਅਤੇ ${target} ਲਈ ${wanted} ਹਿੱਸੇ ਹਨ।`));
  }
  const unit = known / parts, result = unit * wanted;
  if (!Number.isFinite(result) || fmt(result) !== String(c.s.answerValue)) return null;
  if (parts === 1) {
    lines.push(c.t(`One part is already worth ${known}.`, `एक भाग का मान ही ${known} है।`, `ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਹੀ ${known} ਹੈ।`));
  } else {
    lines.push(c.t(`The ${parts} parts together are worth ${known}. Divide by ${parts} to find one part.`,
      `${parts} भागों का मान ${known} है। एक भाग का मान जानने के लिए ${known} को ${parts} से भाग दें।`,
      `${parts} ਹਿੱਸਿਆਂ ਦਾ ਮੁੱਲ ${known} ਹੈ। ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ${known} ਨੂੰ ${parts} ਨਾਲ ਵੰਡੋ।`),
      M(`${known}\\div ${parts}=${fmt(unit)}`));
  }
  if (wanted === 1) {
    lines.push(c.t(`${target} has just one part.`, `${target} का एक ही भाग है।`, `${target} ਦਾ ਇੱਕੋ ਹਿੱਸਾ ਹੈ।`));
  } else {
    lines.push(c.t(`${target} has ${wanted} parts. Multiply the value of one part by ${wanted}.`,
      `${target} के ${wanted} भाग हैं। एक भाग के मान को ${wanted} से गुणा करें।`,
      `${target} ਦੇ ${wanted} ਹਿੱਸੇ ਹਨ। ਇੱਕ ਹਿੱਸੇ ਦੇ ਮੁੱਲ ਨੂੰ ${wanted} ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
      M(`${target}=${fmt(unit)}\\times ${wanted}=${fmt(result)}`));
  }
  lines.push(reverseText(c.p, result));
  return lines;
}

/* ---------- ratio changes ---------- */

function changeSplit(c: Ctx, total: number, final = false) {
  const a = c.num(final ? "finalRatioA" : "ratioA"), b = c.num(final ? "finalRatioB" : "ratioB");
  const unit = total / (a + b);
  const lines = [
    final ? c.t(`Use the new total of ${total} with the final ratio ${a}:${b} to find one part.`,
      `बदलाव के बाद कुल ${total} है। नए अनुपात ${a}:${b} से एक भाग का मान निकालें।`,
      `ਬਦਲਾਅ ਮਗਰੋਂ ਕੁੱਲ ${total} ਹੈ। ਨਵੇਂ ਅਨੁਪਾਤ ${a}:${b} ਤੋਂ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।`)
      : c.t(`Divide the starting total of ${total} by the sum of the ratio terms to find one part.`,
        `एक भाग का मान निकालने के लिए शुरुआती कुल ${total} को अनुपात के दोनों पदों के योग से भाग दें।`,
        `ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਸ਼ੁਰੂ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ${total} ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਦੋਵਾਂ ਪਦਾਂ ਦੇ ਜੋੜ ਨਾਲ ਵੰਡੋ।`),
    M(`${a}+${b}=${a+b},\\quad ${total}\\div ${a+b}=${unit}`),
    M(`A=${a}\\times ${unit}=${a * unit},\\quad B=${b}\\times ${unit}=${b * unit}`),
  ];
  if (c.p.questionLanguageId === "RAP-QL-424") lines.unshift(c.t("Let A stand for boys and B for girls.",
    "लड़कों की संख्या को A और लड़कियों की संख्या को B मानें।", "ਮੁੰਡਿਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ A ਅਤੇ ਕੁੜੀਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ B ਮੰਨੋ।"));
  return { lines, a: a * unit, b: b * unit };
}

function finishChange(c: Ctx, lines: string[], a: number, b: number, original = false) {
  const divisor = gcd(a, b), result = ratio(simplifyRatio([a, b]));
  if (result !== String(c.s.answerValue)) return null;
  if (divisor > 1) lines.push(c.t(`Divide both terms by ${divisor} to simplify the ratio.`,
    `अनुपात को सरल करने के लिए दोनों पदों को ${divisor} से भाग दें।`,
    `ਅਨੁਪਾਤ ਨੂੰ ਸਰਲ ਕਰਨ ਲਈ ਦੋਵਾਂ ਪਦਾਂ ਨੂੰ ${divisor} ਨਾਲ ਵੰਡੋ।`));
  lines.push(M(`A:B=${a}:${b}${divisor > 1 ? "=" + result : ""}`));
  lines.push(original ? c.t(`The original ratio was ${result}.`, `शुरू में अनुपात ${result} था।`, `ਸ਼ੁਰੂ ਵਿੱਚ ਅਨੁਪਾਤ ${result} ਸੀ।`)
    : c.t(`The new ratio is ${result}.`, `नया अनुपात ${result} है।`, `ਨਵਾਂ ਅਨੁਪਾਤ ${result} ਹੈ।`));
  return lines;
}

function changeLine(label: string, value: number, delta: number) {
  return M(`${label}=${value}${delta > 0 ? "+" : ""}${delta}=${value + delta}`);
}

function successiveChange(c: Ctx): string[] | null {
  const { lines, a, b } = changeSplit(c, c.num("totalValue"));
  const v = c.p.variables;
  const da = Number(v.valueAddA ?? v.commonAdd ?? 0) - Number(v.valueRemoveA ?? v.commonRemove ?? 0);
  const db = Number(v.valueAddB ?? v.commonAdd ?? 0) - Number(v.valueRemoveB ?? v.commonRemove ?? 0);
  if (!da || !db) {
    const fixed = da ? "B" : "A", changed = da ? "A" : "B";
    lines.push(c.t(`Only ${changed} changes. Keep ${fixed} at ${da ? b : a}.`,
      `केवल ${changed} का मान बदला है। ${fixed} का मान ${da ? b : a} ही रहेगा।`,
      `ਸਿਰਫ਼ ${changed} ਦਾ ਮੁੱਲ ਬਦਲਿਆ ਹੈ। ${fixed} ਦਾ ਮੁੱਲ ${da ? b : a} ਹੀ ਰਹੇਗਾ।`));
  } else if (da * db < 0) {
    const up = da > 0 ? "A" : "B", down = da > 0 ? "B" : "A";
    lines.push(c.t(`${up} increases and ${down} decreases. Add to ${up} and subtract from ${down}.`,
      `${up} का मान बढ़ा और ${down} का घटा। इसलिए ${up} में जोड़ें और ${down} में से घटाएँ।`,
      `${up} ਦਾ ਮੁੱਲ ਵਧਿਆ ਅਤੇ ${down} ਦਾ ਘਟਿਆ। ਇਸ ਲਈ ${up} ਵਿੱਚ ਜੋੜੋ ਅਤੇ ${down} ਵਿੱਚੋਂ ਘਟਾਓ।`));
  } else {
    lines.push(da > 0 ? c.t("Add each increase to its own starting value.", "दोनों के शुरुआती मानों में उनकी अपनी बढ़ोतरी जोड़ें।", "ਦੋਵਾਂ ਦੇ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲਾਂ ਵਿੱਚ ਆਪੋ-ਆਪਣਾ ਵਾਧਾ ਜੋੜੋ।")
      : c.t("Subtract each decrease from its own starting value.", "दोनों के शुरुआती मानों में से उनकी अपनी कमी घटाएँ।", "ਦੋਵਾਂ ਦੇ ਸ਼ੁਰੂਆਤੀ ਮੁੱਲਾਂ ਵਿੱਚੋਂ ਆਪੋ-ਆਪਣੀ ਕਮੀ ਘਟਾਓ।"));
  }
  if (da) lines.push(changeLine("A", a, da));
  if (db) lines.push(changeLine("B", b, db));
  return finishChange(c, lines, a + da, b + db);
}

function transfer(c: Ctx): string[] | null {
  const undo = c.p.taskKind === "reconstructOriginalRatio";
  const t = c.num("transferValue"), toA = c.p.variables.transferDirection === "B_TO_A";
  const [from, to] = toA ? ["B", "A"] : ["A", "B"];
  const { lines, a, b } = changeSplit(c, c.num("totalValue"), undo);
  const da = toA !== undo ? t : -t;
  if (undo) lines.unshift(c.t("A transfer leaves the total unchanged. First find the two amounts after the transfer.",
    "एक से दूसरे में जाने पर कुल नहीं बदलता। पहले बदलाव के बाद के दोनों मान निकालें।",
    "ਇੱਕ ਤੋਂ ਦੂਜੇ ਵਿੱਚ ਜਾਣ ਨਾਲ ਕੁੱਲ ਨਹੀਂ ਬਦਲਦਾ। ਪਹਿਲਾਂ ਬਦਲਾਅ ਮਗਰੋਂ ਦੋਵਾਂ ਦੇ ਮੁੱਲ ਕੱਢੋ।"));
  lines.push(undo
    ? c.t(`To undo the transfer, add ${t} back to ${from} and subtract ${t} from ${to}.`,
      `पहले के मान पाने के लिए ${from} में ${t} वापस जोड़ें और ${to} में से ${t} घटाएँ।`,
      `ਪਹਿਲਾਂ ਵਾਲੇ ਮੁੱਲ ਕੱਢਣ ਲਈ ${from} ਵਿੱਚ ${t} ਵਾਪਸ ਜੋੜੋ ਅਤੇ ${to} ਵਿੱਚੋਂ ${t} ਘਟਾਓ।`)
    : c.t(`Whatever leaves ${from} goes to ${to}. Subtract ${t} from ${from} and add it to ${to}.`,
      `${from} से जितना निकलता है, उतना ही ${to} में जाता है। इसलिए ${from} से ${t} घटाएँ और ${to} में जोड़ें।`,
      `${from} ਵਿੱਚੋਂ ਜਿੰਨਾ ਨਿਕਲਦਾ ਹੈ, ਓਨਾ ਹੀ ${to} ਵਿੱਚ ਜਾਂਦਾ ਹੈ। ਇਸ ਲਈ ${from} ਵਿੱਚੋਂ ${t} ਘਟਾਓ ਅਤੇ ${to} ਵਿੱਚ ਜੋੜੋ।`),
    changeLine("A", a, da), changeLine("B", b, -da));
  return finishChange(c, lines, a + da, b - da, undo);
}

function reconstruct(c: Ctx): string[] | null {
  if (c.has("transferValue")) return transfer(c);
  const x = c.num("finalRatioA"), y = c.num("finalRatioB");
  const matches = (value: number) => Number.isFinite(value) && String(value) === String(c.s.answerValue);
  if (c.has("finalValueA")) {
    const finalA = c.num("finalValueA"), add = c.num("valueAddA");
    const unit = finalA / x, b = unit * y, a = finalA - add;
    if (!matches(a + b)) return null;
    return [
      c.t(`After the deposit, ${x} parts of A are worth ₹${finalA}. Find one part.`,
        `जमा करने के बाद A के ${x} भागों का मान ₹${finalA} है। एक भाग का मान निकालें।`,
        `ਰਕਮ ਜਮ੍ਹਾਂ ਹੋਣ ਮਗਰੋਂ A ਦੇ ${x} ਹਿੱਸਿਆਂ ਦਾ ਮੁੱਲ ₹${finalA} ਹੈ। ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।`),
      M(`${finalA}\\div ${x}=${unit}`),
      c.t(`B has ${y} parts. Its balance did not change.`, `B के ${y} भाग हैं। इसकी राशि नहीं बदली।`, `B ਦੇ ${y} ਹਿੱਸੇ ਹਨ। ਇਸ ਦੀ ਰਕਮ ਨਹੀਂ ਬਦਲੀ।`),
      M(`B=${unit}\\times ${y}=${b}`),
      c.t(`Subtract the ₹${add} deposit from A, then add the original balances.`,
        `A में जमा किए गए ₹${add} घटाएँ। फिर दोनों खातों की शुरुआती राशियाँ जोड़ें।`,
        `A ਵਿੱਚ ਜਮ੍ਹਾਂ ਕੀਤੇ ₹${add} ਘਟਾਓ। ਫਿਰ ਦੋਵਾਂ ਖਾਤਿਆਂ ਦੀਆਂ ਸ਼ੁਰੂਆਤੀ ਰਕਮਾਂ ਜੋੜੋ।`),
      changeLine("A", finalA, -add), M(`${a}+${b}=${a + b}`),
      c.t(`The original total was ₹${a + b}.`, `शुरू में कुल ₹${a + b} थे।`, `ਸ਼ੁਰੂ ਵਿੱਚ ਕੁੱਲ ₹${a + b} ਸਨ।`),
    ];
  }
  if (c.has("ratioA")) {
    const total = c.num("totalValue");
    const { lines, a, b } = changeSplit(c, total);
    if (c.has("transferDirection")) {
      const finalA = total * x / (x + y), moved = a - finalA;
      if (!matches(moved)) return null;
      lines.push(c.t("The money moved between the accounts, so the total stayed the same. Use the new ratio to find A’s new balance.",
        "रुपये एक खाते से दूसरे में गए, इसलिए कुल राशि वही रही। नए अनुपात से A की नई राशि निकालें।",
        "ਰੁਪਏ ਇੱਕ ਖਾਤੇ ਤੋਂ ਦੂਜੇ ਵਿੱਚ ਗਏ, ਇਸ ਲਈ ਕੁੱਲ ਰਕਮ ਉਹੀ ਰਹੀ। ਨਵੇਂ ਅਨੁਪਾਤ ਤੋਂ A ਦੀ ਨਵੀਂ ਰਕਮ ਕੱਢੋ।"),
        M(`A=\\frac{${total}}{${x}+${y}}\\times ${x}=${finalA}`),
        c.t("The decrease in A is the amount sent to B.", "A की राशि में जितनी कमी आई, उतने ही रुपये B को भेजे गए।", "A ਦੀ ਰਕਮ ਜਿੰਨੀ ਘਟੀ, ਓਨੇ ਹੀ ਰੁਪਏ B ਨੂੰ ਭੇਜੇ ਗਏ।"),
        M(`${a}-${finalA}=${moved}`),
        c.t(`A transferred ₹${moved} to B.`, `A से B में ₹${moved} भेजे गए।`, `A ਤੋਂ B ਵਿੱਚ ₹${moved} ਭੇਜੇ ਗਏ।`));
    } else {
      const diff = Math.abs(a - b), gap = Math.abs(x - y), unit = diff / gap, bonus = x * unit - a;
      if (!matches(bonus)) return null;
      lines.push(c.t("Equal bonuses leave the difference unchanged. Find that difference in rupees.",
        "दोनों को बराबर बोनस मिला, इसलिए उनकी राशियों का अंतर नहीं बदला। पहले यह अंतर निकालें।",
        "ਦੋਵਾਂ ਨੂੰ ਬਰਾਬਰ ਬੋਨਸ ਮਿਲਿਆ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀਆਂ ਰਕਮਾਂ ਦਾ ਫ਼ਰਕ ਨਹੀਂ ਬਦਲਿਆ। ਪਹਿਲਾਂ ਇਹ ਫ਼ਰਕ ਕੱਢੋ।"),
        M(`${Math.max(a,b)}-${Math.min(a,b)}=${diff}`),
        c.t(`In the new ratio, the gap of ${gap} parts represents ₹${diff}. Find one new part.`,
          `नए अनुपात में ${gap} भागों का अंतर ₹${diff} के बराबर है। एक नए भाग का मान निकालें।`,
          `ਨਵੇਂ ਅਨੁਪਾਤ ਵਿੱਚ ${gap} ਹਿੱਸਿਆਂ ਦਾ ਫ਼ਰਕ ₹${diff} ਦੇ ਬਰਾਬਰ ਹੈ। ਇੱਕ ਨਵੇਂ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।`),
        M(`${diff}\\div(${Math.max(x,y)}-${Math.min(x,y)})=${unit}`),
        c.t("Find A’s new balance, then subtract the original balance to get the bonus.",
          "A की नई राशि में से पहले की राशि घटाने पर बोनस मिलेगा।", "A ਦੀ ਨਵੀਂ ਰਕਮ ਵਿੱਚੋਂ ਪਹਿਲਾਂ ਵਾਲੀ ਰਕਮ ਘਟਾਉਣ ਨਾਲ ਬੋਨਸ ਮਿਲੇਗਾ।"),
        M(`A=${x}\\times ${unit}=${x * unit}`), M(`${x * unit}-${a}=${bonus}`),
        c.t(`Each received ₹${bonus}.`, `प्रत्येक को ₹${bonus} का बोनस मिला।`, `ਹਰੇਕ ਨੂੰ ₹${bonus} ਬੋਨਸ ਮਿਲਿਆ।`));
    }
    return lines;
  }
  const added = c.has("valueAddA");
  const initial = c.num(added ? "originalTotal" : "totalValue");
  const delta = added ? c.num("valueAddA") : -c.num("valueRemoveB");
  const { lines, a, b } = changeSplit(c, initial + delta, true);
  lines.unshift(added
    ? c.t("Only A increased. Add that increase to the starting total.", "केवल A बढ़ा है। यह बढ़ोतरी शुरुआती कुल में जोड़ें।", "ਸਿਰਫ਼ A ਵਿੱਚ ਵਾਧਾ ਹੋਇਆ। ਇਹ ਵਾਧਾ ਸ਼ੁਰੂਆਤੀ ਕੁੱਲ ਵਿੱਚ ਜੋੜੋ।")
    : c.t("Only B decreased. Subtract the books removed from the starting total.", "केवल B से पुस्तकें निकलीं। उनकी संख्या शुरुआती कुल से घटाएँ।", "ਸਿਰਫ਼ B ਵਿੱਚੋਂ ਕਿਤਾਬਾਂ ਕੱਢੀਆਂ ਗਈਆਂ। ਇਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ ਸ਼ੁਰੂਆਤੀ ਕੁੱਲ ਵਿੱਚੋਂ ਘਟਾਓ।"),
    M(`${initial}${delta > 0 ? "+" : ""}${delta}=${initial + delta}`));
  lines.push(added
    ? c.t("Subtract the increase from A to recover its original value. B stayed the same.", "A का पुराना मान पाने के लिए बढ़ोतरी घटाएँ। B नहीं बदला।", "A ਦਾ ਪਹਿਲਾਂ ਵਾਲਾ ਮੁੱਲ ਕੱਢਣ ਲਈ ਵਾਧਾ ਘਟਾਓ। B ਦਾ ਮੁੱਲ ਉਹੀ ਰਿਹਾ।")
    : c.t("Add the removed books back to B. A stayed the same.", "निकाली गई पुस्तकें B में वापस जोड़ें। A नहीं बदला।", "ਕੱਢੀਆਂ ਗਈਆਂ ਕਿਤਾਬਾਂ B ਵਿੱਚ ਵਾਪਸ ਜੋੜੋ। A ਦੀ ਗਿਣਤੀ ਉਹੀ ਰਹੀ।"),
    changeLine(added ? "A" : "B", added ? a : b, -delta));
  return finishChange(c, lines, added ? a - delta : a, added ? b : b - delta, true);
}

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
    lines.push(M(`${branchShare}${qlNumber === 503 ? ">" : "\\ge "}${c.num("thresholdValue")}`));
    lines.push(c.t(
      `The grant for ${branchName} meets the condition, so divide it between C and D.`,
      `${branchName} को मिली राशि शर्त पूरी करती है। इसे C और D में बाँटें।`,
      `${branchName} ਨੂੰ ਮਿਲੀ ਰਕਮ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੀ ਹੈ। ਇਸ ਨੂੰ C ਅਤੇ D ਵਿੱਚ ਵੰਡੋ।`,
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
      c.t(`Multiply each box count by the weight of one box, then add the two weights.`, `हर प्रकार के डिब्बों की संख्या को एक डिब्बे के वज़न से गुणा करें। फिर दोनों वज़न जोड़ें।`, `ਹਰ ਕਿਸਮ ਦੇ ਡੱਬਿਆਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਡੱਬੇ ਦੇ ਭਾਰ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਫਿਰ ਦੋਵੇਂ ਭਾਰ ਜੋੜੋ।`),
      M(`${fmt(subC)}\\times${wc}+${fmt(subD)}\\times${wd}=${fmt(result)}`),
      c.t(`The boxes weigh ${fmt(result)} kg in all.`, `कुल वज़न ${fmt(result)} किलो है।`, `ਕੁੱਲ ਭਾਰ ${fmt(result)} ਕਿਲੋ ਹੈ।`),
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
  const hours = ["RAP-QL-603", "RAP-QL-604", "RAP-QL-612"].includes(c.p.questionLanguageId);
  const unit = hours ? c.t("hours", "घंटे", "ਘੰਟੇ") : c.t("days", "दिन", "ਦਿਨ");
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
      c.t(`Each worker can put in ${td} days. Divide the required worker-days by ${td}.`, `हर कामगार ${td} दिन काम करेगा। इसलिए कुल श्रम-दिवसों को ${td} से भाग दें।`, `ਹਰ ਮਜ਼ਦੂਰ ${td} ਦਿਨ ਕੰਮ ਕਰੇਗਾ। ਇਸ ਲਈ ਕੁੱਲ ਦਿਹਾੜੀਆਂ ਨੂੰ ${td} ਨਾਲ ਭਾਗ ਦਿਓ।`),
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
      c.t(`${tName} takes ${fmt(result)} ${unit}.`, `${tName} को ${fmt(result)} ${unit} लगेंगे।`, `${tName} ਨੂੰ ${fmt(result)} ${unit} ਲੱਗਣਗੇ।`),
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
        `The rate ratio ${A}:${B} is ${a}:${b}. For the same job, the faster team takes less time. Reverse the rate ratio to get the time ratio ${A}:${B} = ${b}:${a}.`,
        `दर का अनुपात ${A}:${B} = ${a}:${b} है। एक ही काम करने में तेज़ टीम कम समय लेती है। इसलिए दर का अनुपात उलटकर समय का अनुपात लिखें, ${A}:${B} = ${b}:${a}।`,
        `ਦਰ ਦਾ ਅਨੁਪਾਤ ${A}:${B} = ${a}:${b} ਹੈ। ਇੱਕੋ ਕੰਮ ਕਰਨ ਲਈ ਤੇਜ਼ ਟੀਮ ਘੱਟ ਸਮਾਂ ਲੈਂਦੀ ਹੈ। ਇਸ ਲਈ ਦਰ ਦਾ ਅਨੁਪਾਤ ਉਲਟਾ ਲਿਖ ਕੇ ਸਮੇਂ ਦਾ ਅਨੁਪਾਤ ਕੱਢੋ, ${A}:${B} = ${b}:${a}।`,
      ),
      c.t(
        `${kName} takes ${fmt(known)}, so ${tName} takes ${fmt(known)} × ${kRate} ÷ ${tRate}.`,
        `${kName} का समय ${fmt(known)} है, इसलिए ${tName} का समय = ${fmt(known)} × ${kRate} ÷ ${tRate}।`,
        `${kName} ਦਾ ਸਮਾਂ ${fmt(known)} ਹੈ, ਇਸ ਲਈ ${tName} ਦਾ ਸਮਾਂ = ${fmt(known)} × ${kRate} ÷ ${tRate}।`,
      ),
      M(`${fmt(known)}\\times\\frac{${kRate}}{${tRate}}=${fmt(result)}`),
      c.t(`${tName} takes ${fmt(result)} ${unit}.`, `${tName} को ${fmt(result)} ${unit} लगेंगे।`, `${tName} ਨੂੰ ${fmt(result)} ${unit} ਲੱਗਣਗੇ।`),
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
      c.t(`Simplify each ratio. If the two pairs of numbers match in the same order, the ratios are equal.`, `दोनों अनुपात सरल करें। यदि दोनों में संख्याएँ उसी क्रम में समान हैं, तो अनुपात बराबर हैं।`, `ਦੋਵੇਂ ਅਨੁਪਾਤ ਸਰਲ ਕਰੋ। ਜੇ ਦੋਵਾਂ ਵਿੱਚ ਸੰਖਿਆਵਾਂ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਇੱਕੋ ਹਨ, ਤਾਂ ਅਨੁਪਾਤ ਬਰਾਬਰ ਹਨ।`),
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
    M(`${mul(left)}:${mul(right)}=${a}:${b}`),
    ...(gcd(a, b) > 1 ? [
      c.t(`Divide both numbers by ${gcd(a, b)}.`, `दोनों संख्याओं को ${gcd(a, b)} से भाग दें।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${gcd(a, b)} ਨਾਲ ਵੰਡੋ।`),
      M(`${a}:${b}=${answer}`),
    ] : []),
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
        `Efficiency is the output of one worker in one hour. Divide each output by its workers and hours, then compare B with A.`,
        `कार्यक्षमता एक मज़दूर का एक घंटे का काम है। हर टीम के उत्पादन को उसके मज़दूरों और घंटों की संख्या से भाग दें। फिर B की तुलना A से करें।`,
        `ਕੁਸ਼ਲਤਾ ਇੱਕ ਮਜ਼ਦੂਰ ਦਾ ਇੱਕ ਘੰਟੇ ਦਾ ਕੰਮ ਹੈ। ਹਰੇਕ ਟੀਮ ਦੇ ਉਤਪਾਦਨ ਨੂੰ ਉਸ ਦੇ ਮਜ਼ਦੂਰਾਂ ਤੇ ਘੰਟਿਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਵੰਡੋ। ਫਿਰ B ਦੀ ਤੁਲਨਾ A ਨਾਲ ਕਰੋ।`,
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
      `Multiply workers by days for each team. The team that needs fewer worker-days for the same job does more per worker each day. Reverse the two products to compare A with B. The ratio is ${wB}×${dB} : ${wA}×${dA}.`,
      `हर टीम के मज़दूरों की संख्या को दिनों से गुणा करें। समान काम के लिए जिसका गुणनफल छोटा है, उसका हर मज़दूर रोज़ ज़्यादा काम करता है। इसलिए दोनों गुणनफल उल्टे क्रम में लिखें। A:B = ${wB}×${dB} : ${wA}×${dA}।`,
      `ਹਰ ਟੀਮ ਦੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਦਿਨਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਇੱਕੋ ਕੰਮ ਲਈ ਜਿਸ ਦਾ ਗੁਣਨਫਲ ਛੋਟਾ ਹੈ, ਉਸ ਦਾ ਹਰੇਕ ਮਜ਼ਦੂਰ ਰੋਜ਼ ਵੱਧ ਕੰਮ ਕਰਦਾ ਹੈ। ਇਸ ਲਈ ਦੋਵੇਂ ਗੁਣਨਫਲ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ। A:B = ${wB}×${dB} : ${wA}×${dA}।`,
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
      `Multiply each team's worker count by the work done by one worker. The teams' work rates are in the ratio ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB}. For the same job, the faster team takes less time, so reverse this ratio.`,
      `हर टीम के मज़दूरों की संख्या को एक मज़दूर के काम से गुणा करें। दोनों टीमों के काम की दरों का अनुपात ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB} है। बराबर काम करने में तेज़ टीम को कम समय लगेगा, इसलिए अनुपात उलट दें।`,
      `ਹਰੇਕ ਟੀਮ ਦੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਮਜ਼ਦੂਰ ਦੇ ਕੰਮ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਕੰਮ ਦੀਆਂ ਦਰਾਂ ਦਾ ਅਨੁਪਾਤ ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB} ਹੈ। ਬਰਾਬਰ ਕੰਮ ਕਰਨ ਲਈ ਤੇਜ਼ ਟੀਮ ਨੂੰ ਘੱਟ ਸਮਾਂ ਲੱਗੇਗਾ, ਇਸ ਲਈ ਅਨੁਪਾਤ ਉਲਟ ਦਿਓ।`,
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
    if (["RAP-QL-606", "RAP-QL-619"].includes(c.p.questionLanguageId)) {
      return formula(c, [
        "Distance equals speed multiplied by travel time. Multiply the matching terms for A and B.",
        "दूरी निकालने के लिए चाल को समय से गुणा करते हैं। A और B के लिए अलग-अलग गुणा करें।",
        "ਦੂਰੀ ਕੱਢਣ ਲਈ ਚਾਲ ਨੂੰ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰਦੇ ਹਾਂ। A ਅਤੇ B ਲਈ ਵੱਖ-ਵੱਖ ਗੁਣਾ ਕਰੋ।",
      ], [rA, tA], [rB, tB], ["the distance ratio", "दूरियों का अनुपात", "ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ"]);
    }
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
      c.t(`All three cover the same distance. Start with the lowest speed to find who takes the longest.`, `तीनों बराबर दूरी तय करते हैं। सबसे कम चाल वाले को सबसे ज़्यादा समय लगेगा।`, `ਤਿੰਨੇ ਬਰਾਬਰ ਦੂਰੀ ਤੈਅ ਕਰਦੇ ਹਨ। ਸਭ ਤੋਂ ਘੱਟ ਚਾਲ ਵਾਲੇ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਸਮਾਂ ਲੱਗੇਗਾ।`),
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
        ? c.t(`Distance equals speed times time. Both speeds are multiplied by the same time, so the distance ratio is ${a}:${b}.`, `दूरी = चाल × समय। दोनों चालों को बराबर समय से गुणा करते हैं, इसलिए दूरियों का अनुपात ${a}:${b} है।`, `ਦੂਰੀ = ਚਾਲ × ਸਮਾਂ। ਦੋਵਾਂ ਚਾਲਾਂ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਨਾਲ ਗੁਣਾ ਕਰਦੇ ਹਾਂ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਦਾ ਅਨੁਪਾਤ ${a}:${b} ਹੈ।`)
        : c.t(`Over the same distance, the faster traveller takes less time. Reverse the speed ratio. Speed ${a}:${b} gives time ${b}:${a}.`, `एक ही दूरी तय करने में तेज़ चलने वाले को कम समय लगता है। चालों का अनुपात उलटें। चाल ${a}:${b} हो तो समय ${b}:${a} होगा।`, `ਇੱਕੋ ਦੂਰੀ ਤੈਅ ਕਰਨ ਲਈ ਤੇਜ਼ ਚੱਲਣ ਵਾਲੇ ਨੂੰ ਘੱਟ ਸਮਾਂ ਲੱਗਦਾ ਹੈ। ਚਾਲਾਂ ਦਾ ਅਨੁਪਾਤ ਉਲਟਾਓ। ਚਾਲ ${a}:${b} ਹੋਵੇ ਤਾਂ ਸਮਾਂ ${b}:${a} ਹੋਵੇਗਾ।`),
      M(gcd(pair[0]!, pair[1]!) > 1 ? `${pair[0]}:${pair[1]}=${answer}` : `${pair[0]}:${pair[1]}`),
      c.t(`So the ratio is ${answer}.`, `इसलिए अनुपात ${answer} है।`, `ਇਸ ਲਈ ਅਨੁਪਾਤ ${answer} ਹੈ।`),
    ];
  }
  if (v.workerRatioA !== undefined && v.efficiencyRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [eA, eB] = R(c, "efficiencyRatioA", "efficiencyRatioB");
    return formula(c, [
      `Multiply each team's worker count by the work done by one worker. The teams' work rates are in the ratio ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB}. For the same job, the faster team takes less time, so reverse this ratio.`,
      `हर टीम के मज़दूरों की संख्या को एक मज़दूर के काम से गुणा करें। दोनों टीमों के काम की दरों का अनुपात ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB} है। बराबर काम करने में तेज़ टीम को कम समय लगेगा, इसलिए अनुपात उलट दें।`,
      `ਹਰੇਕ ਟੀਮ ਦੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਇੱਕ ਮਜ਼ਦੂਰ ਦੇ ਕੰਮ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਦੋਵਾਂ ਟੀਮਾਂ ਦੇ ਕੰਮ ਦੀਆਂ ਦਰਾਂ ਦਾ ਅਨੁਪਾਤ ${wA} × ${eA} : ${wB} × ${eB} = ${wA*eA}:${wB*eB} ਹੈ। ਬਰਾਬਰ ਕੰਮ ਕਰਨ ਲਈ ਤੇਜ਼ ਟੀਮ ਨੂੰ ਘੱਟ ਸਮਾਂ ਲੱਗੇਗਾ, ਇਸ ਲਈ ਅਨੁਪਾਤ ਉਲਟ ਦਿਓ।`,
    ], [wB, eB], [wA, eA], ["the days ratio", "दिनों का अनुपात", "ਦਿਨਾਂ ਦਾ ਅਨੁਪਾਤ"]);
  }
  if (v.workerRatioA !== undefined && v.daysRatioA !== undefined) {
    const [wA, wB] = R(c, "workerRatioA", "workerRatioB"), [dA, dB] = R(c, "daysRatioA", "daysRatioB");
    const effA = wB * dB, effB = wA * dA;
    const better = effA > effB ? c.name("A") : effB > effA ? c.name("B") : "";
    const expected = String(c.s.answerValue);
    if (better && letterKey(better) !== letterKey(expected.replace(/^.*?([A-D])$/, "$1"))) return null;
    return [
      M(`${wA}\\times ${dA}=${wA*dA},\\quad ${wB}\\times ${dB}=${wB*dB}`),
      c.t("Multiply the worker count by the number of days for each team. For the same job, a smaller product means each worker does more per day. Reverse the products to compare daily output per worker.",
        "हर टीम के मज़दूरों की संख्या को दिनों से गुणा करें। एक ही काम के लिए छोटा गुणनफल बताता है कि हर मज़दूर रोज़ ज़्यादा काम करता है। रोज़ के काम की तुलना के लिए गुणनफल उल्टे क्रम में लिखें।",
        "ਹਰ ਟੀਮ ਦੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ ਨੂੰ ਦਿਨਾਂ ਨਾਲ ਗੁਣਾ ਕਰੋ। ਇੱਕੋ ਕੰਮ ਲਈ ਛੋਟਾ ਗੁਣਨਫਲ ਦੱਸਦਾ ਹੈ ਕਿ ਹਰ ਮਜ਼ਦੂਰ ਰੋਜ਼ ਵੱਧ ਕੰਮ ਕਰਦਾ ਹੈ। ਰੋਜ਼ ਦੇ ਕੰਮ ਦੀ ਤੁਲਨਾ ਲਈ ਗੁਣਨਫਲ ਉਲਟੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।"),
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
      c.t(`For the same job, the faster team needs less time. Reverse the rate ratio. Rate ${a}:${b} gives time ${b}:${a}.`, `एक ही काम करने में तेज़ टीम कम समय लेती है। दर का अनुपात उलटें। दर ${a}:${b} हो तो समय ${b}:${a} होगा।`, `ਇੱਕੋ ਕੰਮ ਕਰਨ ਲਈ ਤੇਜ਼ ਟੀਮ ਘੱਟ ਸਮਾਂ ਲੈਂਦੀ ਹੈ। ਦਰ ਦਾ ਅਨੁਪਾਤ ਉਲਟਾਓ। ਦਰ ${a}:${b} ਹੋਵੇ ਤਾਂ ਸਮਾਂ ${b}:${a} ਹੋਵੇਗਾ।`),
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
  chainAlignment: linkedRatio,
  extendedChainAlignment: linkedRatio,
  missingChainRatio: linkedRatio,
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
