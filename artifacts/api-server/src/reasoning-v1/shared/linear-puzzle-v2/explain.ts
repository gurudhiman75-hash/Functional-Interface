import { groupCount, itemClass, isVertical, type ItemId, type Lang } from "./model.ts";
import type { Puzzle, Step } from "./puzzle.ts";
import type { Case } from "./solver.ts";
import {
  L3of as L,
  atSentence,
  caseWord,
  clueSentence,
  familyText,
  label,
  linkSentence,
  personHeader,
  posHeader,
  posName,
  soPrefix,
  vacantSentence,
  vacantWord,
} from "./text.ts";

// Explanations follow the order a student would use: a fixed clue first,
// cases drawn when a clue allows more than one place, cases ruled out by
// later clues, and the last places filled by elimination.

function idsAt(puz: Puzzle, c: Case, p: number): ItemId[] {
  const u = puz.universe;
  const out: ItemId[] = [];
  for (let i = 0; i < c.length; i += 1) if (c[i] === p) out.push(u.ids[i]!);
  return out;
}

function shortPos(puz: Puzzle, p: number, lang: Lang): string {
  const f = puz.frame;
  if (f.kind === "FLOOR" || f.kind === "BOX") return String(p + 1);
  return posName(puz, p, lang);
}

function cell(puz: Puzzle, c: Case, p: number, lang: Lang, withAttrs: boolean): string {
  const ids = idsAt(puz, c, p);
  if (ids.some((id) => id[0] === "V")) return vacantWord(lang);
  const persons = ids.filter((id) => itemClass(id) === "P").map((id) => label(puz, id, lang));
  if (!withAttrs) return persons.join(", ");
  const attrs = ids.filter((id) => itemClass(id) === "A" || itemClass(id) === "B").map((id) => label(puz, id, lang));
  if (attrs.length === 0) return persons.join(", ");
  return `${persons.join(", ")}${persons.length ? " " : ""}(${attrs.join(", ")})`.trim();
}

function rowOrder(puz: Puzzle): number[] {
  const n = puz.frame.size;
  const order = Array.from({ length: n }, (_, i) => i);
  return isVertical(puz.frame) ? order.reverse() : order;
}

function flatTable(puz: Puzzle, c: Case, lang: Lang, withAttrs: boolean): string {
  const f = puz.frame;
  const letters = f.subNames!.map((s) => s[lang]);
  const lines = [`| ${posHeader(puz, lang)} | ${letters.join(" | ")} |`, `|---|${letters.map(() => "---").join("|")}|`];
  for (let g = groupCount(f) - 1; g >= 0; g -= 1) {
    const cells = letters.map((_, s) => cell(puz, c, g * f.perGroup + s, lang, withAttrs));
    lines.push(`| ${g + 1} | ${cells.join(" | ")} |`);
  }
  return lines.join("\n");
}

/** Table of one or more open cases. */
export function casesTable(puz: Puzzle, cases: readonly Case[], lang: Lang): string {
  if (puz.frame.kind === "FLAT") {
    return cases.map((c, k) => (cases.length > 1 ? `${caseWord(lang)} ${k + 1}:\n` : "") + flatTable(puz, c, lang, true)).join("\n\n");
  }
  const head = `| ${posHeader(puz, lang)} | ${cases.map((_, k) => `${caseWord(lang)} ${k + 1}`).join(" | ")} |`;
  const sep = `|---|${cases.map(() => "---").join("|")}|`;
  const rows = rowOrder(puz).map((p) => `| ${shortPos(puz, p, lang)} | ${cases.map((c) => cell(puz, c, p, lang, true)).join(" | ")} |`);
  return [head, sep, ...rows].join("\n");
}

/** Final arrangement with one column per attribute family. */
export function finalTable(puz: Puzzle, lang: Lang): string {
  const c = finalCase(puz);
  if (puz.frame.kind === "FLAT") return flatTable(puz, c, lang, true);
  const fams = puz.attrs.map((fam) => familyText(puz, puz.family.get(fam[0]!)!).noun[lang]);
  const capWord = (s: string) => (lang === "en" ? s[0]!.toUpperCase() + s.slice(1) : s);
  const head = `| ${posHeader(puz, lang)} | ${personHeader(puz, lang)} |${fams.map((f) => ` ${capWord(f)} |`).join("")}`;
  const sep = `|---|---|${fams.map(() => "---|").join("")}`;
  const rows = rowOrder(puz).map((p) => {
    const ids = idsAt(puz, c, p);
    const vacant = ids.some((id) => id[0] === "V");
    const persons = vacant ? vacantWord(lang) : ids.filter((id) => itemClass(id) === "P").map((id) => label(puz, id, lang)).join(", ");
    const attrCells = puz.attrs.map((fam) => {
      const a = fam.find((id) => c[puz.universe.index.get(id)!] === p);
      return a ? label(puz, a, lang) : vacant ? "" : "";
    });
    return `| ${shortPos(puz, p, lang)} | ${persons} |${attrCells.map((x) => ` ${x} |`).join("")}`;
  });
  return [head, sep, ...rows].join("\n");
}

export function finalCase(puz: Puzzle): Case {
  const u = puz.universe;
  const c = u.empty();
  for (const [id, p] of puz.solution) c[u.index.get(id)!] = p;
  return c;
}

function extendsCase(a: Case, b: Case): boolean {
  for (let i = 0; i < b.length; i += 1) if (b[i]! >= 0 && a[i] !== b[i]) return false;
  return true;
}

function ruledOut(step: Step): number[] {
  const out: number[] = [];
  step.before.forEach((b, k) => {
    if (!step.after.some((a) => extendsCase(a, b))) out.push(k + 1);
  });
  return out;
}

function caseList(nums: readonly number[], lang: Lang): string {
  const w = caseWord(lang);
  if (nums.length === 1) return `${w} ${nums[0]}`;
  const and = L(lang, "and", "और", "ਅਤੇ");
  const plural = L(lang, "Cases", "स्थिति", "ਸਥਿਤੀ");
  return `${plural} ${nums.slice(0, -1).join(", ")} ${and} ${nums[nums.length - 1]}`;
}

function survivors(step: Step): number[] {
  const out: number[] = [];
  step.before.forEach((b, k) => {
    if (step.after.some((a) => extendsCase(a, b))) out.push(k + 1);
  });
  return out;
}

function ruledOutSentence(nums: readonly number[], lang: Lang, remaining: number): string {
  const list = caseList(nums, lang);
  const one = nums.length === 1;
  const base = L(
    lang,
    `This does not fit ${list}, so ${one ? "it is" : "they are"} ruled out.`,
    `यह ${list} में संभव नहीं है, इसलिए ${one ? "वह स्थिति" : "वे स्थितियाँ"} रद्द ${one ? "हो जाती है" : "हो जाती हैं"}।`,
    `ਇਹ ${list} ਵਿੱਚ ਸੰਭਵ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${one ? "ਉਹ ਸਥਿਤੀ ਰੱਦ ਹੋ ਜਾਂਦੀ ਹੈ" : "ਉਹ ਸਥਿਤੀਆਂ ਰੱਦ ਹੋ ਜਾਂਦੀਆਂ ਹਨ"}।`,
  );
  if (remaining === 1) return `${base} ${L(lang, "Only one case remains.", "अब केवल एक स्थिति बचती है।", "ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ਸਥਿਤੀ ਬਚਦੀ ਹੈ।")}`;
  return base;
}

function splitSentence(k: number, n: number, lang: Lang): string {
  const w = caseWord(lang);
  const num = L(lang, n === 2 ? "two" : "three", n === 2 ? "दो" : "तीन", n === 2 ? "ਦੋ" : "ਤਿੰਨ");
  return L(
    lang,
    `In ${w} ${k} this can happen in ${num} ways, so we now have ${num} cases.`,
    `${w} ${k} में यह ${num} तरह से हो सकता है, इसलिए अब ${num} स्थितियाँ बनती हैं।`,
    `${w} ${k} ਵਿੱਚ ਇਹ ${num} ਤਰ੍ਹਾਂ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਹੁਣ ${num} ਸਥਿਤੀਆਂ ਬਣਦੀਆਂ ਹਨ।`,
  );
}

function casesSentence(n: number, lang: Lang): string {
  return L(lang, `This gives ${n === 2 ? "two" : "three"} cases.`, `इससे ${n === 2 ? "दो" : "तीन"} स्थितियाँ बनती हैं।`, `ਇਸ ਨਾਲ ${n === 2 ? "ਦੋ" : "ਤਿੰਨ"} ਸਥਿਤੀਆਂ ਬਣਦੀਆਂ ਹਨ।`);
}

function fillSentence(n: number, lang: Lang, remaining = false): string {
  if (remaining)
    return L(
      lang,
      `Apply this in the ${n === 2 ? "two" : "three"} cases that remain.`,
      `बची हुई ${n === 2 ? "दोनों" : "तीनों"} स्थितियों में इसे लागू करें।`,
      `ਬਾਕੀ ${n === 2 ? "ਦੋਵਾਂ" : "ਤਿੰਨਾਂ"} ਸਥਿਤੀਆਂ ਵਿੱਚ ਇਸ ਨੂੰ ਲਾਗੂ ਕਰੋ।`,
    );
  return L(
    lang,
    `Apply this in ${n === 2 ? "both" : "all three"} cases.`,
    `इसे ${n === 2 ? "दोनों" : "तीनों"} स्थितियों में लागू करें।`,
    `ਇਸ ਨੂੰ ${n === 2 ? "ਦੋਵਾਂ" : "ਤਿੰਨਾਂ"} ਸਥਿਤੀਆਂ ਵਿੱਚ ਲਾਗੂ ਕਰੋ।`,
  );
}

/** Plain deductions for items placed in a step that leaves one case. */
function deductions(puz: Puzzle, items: readonly ItemId[], c: Case, lang: Lang, skip: ReadonlySet<string>): string[] {
  const u = puz.universe;
  const out: string[] = [];
  const posOf = (id: ItemId) => c[u.index.get(id)!]!;
  const placed = (id: ItemId) => posOf(id) >= 0;
  const vacants: number[] = [];
  const said = new Set<string>();
  const add = (s: string) => {
    if (!skip.has(s) && !said.has(s)) {
      said.add(s);
      out.push(s);
    }
  };
  for (const id of items) {
    const cls = itemClass(id);
    if (id[0] === "V") {
      vacants.push(posOf(id));
      continue;
    }
    const p = posOf(id);
    if (cls === "P") {
      add(atSentence(puz, id, p, lang));
      for (const fam of puz.attrs) for (const a of fam) if (placed(a) && posOf(a) === p && !items.includes(a)) add(linkSentence(puz, id, a, lang));
    } else {
      const owner = puz.persons.find((x) => placed(x) && posOf(x) === p && (puz.frame.capacity === 1));
      if (owner) add(linkSentence(puz, owner, id, lang));
      else add(atSentence(puz, id, p, lang));
    }
  }
  if (vacants.length) add(vacantSentence(puz, vacants.sort((a, b) => a - b), lang));
  return out;
}

function lowerFirst(s: string, lang: Lang): string {
  if (lang !== "en") return s;
  // keep names and "Box" capitalised; lower only "The"
  return s.startsWith("The ") ? "t" + s.slice(1) : s;
}

function placeLeft(puz: Puzzle, lang: Lang): string {
  const [en, hi, pa] = ((): [string, string, string] => {
    switch (puz.frame.kind) {
      case "FLOOR":
        return ["floor", "मंज़िल बची", "ਮੰਜ਼ਿਲ ਬਚੀ"];
      case "BOX":
        return ["position", "स्थान बचा", "ਸਥਾਨ ਬਚਿਆ"];
      case "FLAT":
        return ["flat", "घर बचा", "ਘਰ ਬਚਿਆ"];
      case "DAY":
        return ["day", "दिन बचा", "ਦਿਨ ਬਚਿਆ"];
      case "DAY_SLOT":
        return ["slot", "समय बचा", "ਸਮਾਂ ਬਚਿਆ"];
      case "MONTH":
        return ["month", "महीना बचा", "ਮਹੀਨਾ ਬਚਿਆ"];
      case "MONTH_DATE":
        return ["date", "तारीख़ बची", "ਤਾਰੀਖ਼ ਬਚੀ"];
      case "YEAR":
        return ["year", "वर्ष बचा", "ਸਾਲ ਬਚਿਆ"];
    }
  })();
  return L(lang, `Only one ${en} is left, so `, `अब केवल एक ${hi} है, इसलिए `, `ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ${pa} ਹੈ, ਇਸ ਲਈ `);
}

/** Items whose place became certain in this step (new items and items that differed between the old cases). */
function newlyFixed(puz: Puzzle, s: Step): ItemId[] {
  const u = puz.universe;
  const c = s.after[0]!;
  const out: ItemId[] = [];
  for (let i = 0; i < c.length; i += 1) {
    if (c[i]! < 0) continue;
    const id = u.ids[i]!;
    if (s.items.includes(id) || s.before.some((b) => b[i] !== c[i])) out.push(id);
  }
  // persons first, then attributes, each in order of position
  return out.sort((a, b) => (itemClass(a) === "P" ? 0 : 1) - (itemClass(b) === "P" ? 0 : 1) || c[u.index.get(a)!]! - c[u.index.get(b)!]!);
}

function restSentences(puz: Puzzle, step: Step, lang: Lang): string[] {
  const c = step.after[0]!;
  const u = puz.universe;
  const posOf = (id: ItemId) => c[u.index.get(id)!]!;
  const out: string[] = [];
  const persons = step.items.filter((id) => itemClass(id) === "P");
  for (const p of persons) {
    const place = placeLeft(puz, lang);
    out.push(place + lowerFirst(atSentence(puz, p, posOf(p), lang), lang));
  }
  for (const fam of puz.attrs) {
    const left = fam.filter((a) => step.items.includes(a));
    for (const a of left) {
      const ft = familyText(puz, puz.family.get(a)!);
      const owner = puz.persons.find((x) => posOf(x) === posOf(a))!;
      const noun = ft.noun[lang];
      const lead = L(lang, `Only one ${noun} is left, so `, `अब केवल एक ${noun} बचा है, इसलिए `, `ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ${noun} ${ft.paFem ? "ਬਚੀ" : "ਬਚਿਆ"} ਹੈ, ਇਸ ਲਈ `);
      out.push(lead + linkSentence(puz, owner, a, lang));
    }
  }
  // persons placed earlier whose attribute is now known
  for (const fam of puz.attrs) {
    for (const p of persons) {
      const a = fam.find((x) => posOf(x) === posOf(p) && !step.items.includes(x));
      if (a) out.push(linkSentence(puz, p, a, lang));
    }
  }
  const vac = step.items.filter((id) => id[0] === "V").map(posOf).sort((a, b) => a - b);
  if (vac.length) {
    out.push(vacantSentence(puz, vac, lang));
  }
  return out;
}

export function explanationLines(puz: Puzzle, lang: Lang): string[] {
  const lines: string[] = [];
  const steps = puz.steps;
  steps.forEach((s, i) => {
    const parts: string[] = [];
    if (s.kind === "REST") {
      if (s.before.length > 1) {
        const out = ruledOut(s);
        parts.push(
          L(
            lang,
            `The remaining persons fit only one case. ${caseList(out, lang)} cannot be completed, so it is ruled out.`,
            `बचे हुए व्यक्ति केवल एक ही स्थिति में ठीक बैठते हैं। ${caseList(out, "hi")} पूरी नहीं हो सकती, इसलिए वह रद्द हो जाती है।`,
            `ਬਾਕੀ ਵਿਅਕਤੀ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਸਥਿਤੀ ਵਿੱਚ ਠੀਕ ਬੈਠਦੇ ਹਨ। ${caseList(out, "pa")} ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਇਸ ਲਈ ਉਹ ਰੱਦ ਹੋ ਜਾਂਦੀ ਹੈ।`,
          ),
        );
      }
      parts.push(...restSentences(puz, s, lang));
      lines.push(parts.join(" "));
      return;
    }
    const text = clueSentence(puz, s.clue!, lang);
    parts.push(text);
    const out = ruledOut(s);
    const keep = survivors(s);
    if (s.before.length > 1 && out.length > 0) {
      if (keep.length === 1 && s.after.length > 1) {
        parts.push(ruledOutSentence(out, lang, 2));
        parts.push(splitSentence(keep[0]!, s.after.length, lang));
      } else parts.push(ruledOutSentence(out, lang, s.after.length));
    }
    if (s.kind === "PLACE") {
      if (s.after.length === 1) {
        const ds = deductions(puz, newlyFixed(puz, s), s.after[0]!, lang, new Set([text]));
        if (ds.length) parts.push(soPrefix(lang) + ds.map((d, k) => (k === 0 ? lowerFirst(d, lang) : d)).join(" "));
      } else if (s.before.length === 1) {
        parts.push(casesSentence(s.after.length, lang));
      } else if (!(keep.length === 1 && out.length > 0)) {
        if (s.after.length > keep.length) parts.push(casesSentence(s.after.length, lang));
        else parts.push(fillSentence(s.after.length, lang, out.length > 0));
      }
    }
    lines.push(parts.join(" "));
    const next = steps[i + 1];
    const changes = s.after.length !== s.before.length || out.length > 0;
    const nextChanges = next !== undefined && (next.after.length !== s.after.length || next.kind === "REST");
    if (s.after.length > 1 && (changes || nextChanges)) lines.push(casesTable(puz, s.after, lang));
  });
  lines.push(L(lang, "Final arrangement:", "अंतिम व्यवस्था:", "ਅੰਤਿਮ ਤਰਤੀਬ:"));
  lines.push(finalTable(puz, lang));
  return lines;
}
