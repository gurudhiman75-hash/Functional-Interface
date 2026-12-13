// RNK-001 exam layer v1: CP-001..003 (single line, position, count, between, change).
// Every question is rebuilt from the frozen instance's numbers, solved here, and
// written as an exam stem plus short steps in English, Hindi and Punjabi.
import { Frame, detectFrame, other } from "./frames";
import { g, namesIn, nm, ord, ordObl, t, type Lang, type R, type Side } from "./lang";
import type { Key } from "./keys";

export interface Solved {
  readonly stem: string;
  readonly steps: readonly string[];
  readonly key: Key;
}

const S: Side = "START";
const E: Side = "END";
const pos = (total: number, rank: number, side: Side): number => (side === S ? rank : total - rank + 1);
const dirSide = (d: unknown): Side => (d === "TOWARD_START" ? S : E);

class Writer {
  readonly f: Frame;
  constructor(readonly lang: Lang, frameKind: ReturnType<typeof detectFrame>) {
    this.f = new Frame(frameKind, lang);
  }
  l(en: string, hi: string, pa: string): string {
    return t(this.lang, en, hi, pa);
  }
  get dot(): string {
    return this.lang === "en" ? "." : "।";
  }
  n(name: string): string {
    return nm(this.lang, name);
  }
  sentence(s: string): string {
    return `${s}${this.dot}`;
  }
  twoRanks(a: string, ra: number, sa: Side, b: string, rb: number, sb: Side, prefix = false): string {
    const f = this.f;
    const lead = prefix ? this.l(`In a ${f.line()}, `, `एक ${f.line()} में `, `ਇੱਕ ${f.line()} ਵਿੱਚ `) : "";
    return this.l(
      `${lead}${f.rankIs(a, ra, sa)}, and ${f.rankIs(b, rb, sb)}.`,
      `${lead}${f.rankIs(a, ra, sa)} और ${f.rankIs(b, rb, sb)}।`,
      `${lead}${f.rankIs(a, ra, sa)} ਅਤੇ ${f.rankIs(b, rb, sb)}।`,
    );
  }
  rankEq(name: string, side: Side, expr: string, value: number): string {
    const x = this.n(name);
    const from = this.f.from(side);
    return this.l(
      `So ${x}'s rank ${from} = ${expr} = ${value}.`,
      `इसलिए ${from} ${x} का स्थान = ${expr} = ${value}।`,
      `ਇਸ ਲਈ ${from} ${x} ਦਾ ਸਥਾਨ = ${expr} = ${value}।`,
    );
  }
  totalEq(expr: string, value: number): string {
    return this.l(`Total = ${expr} = ${value}.`, `कुल = ${expr} = ${value}।`, `ਕੁੱਲ = ${expr} = ${value}।`);
  }
  standing(): boolean {
    return this.f.kind === "QUEUE" || this.f.kind === "ROW";
  }
  /** "Aman is standing to the left of Mehak" (no full stop). */
  isRel(b: string, a: string, dir: Side): string {
    const rel = this.f.rel(a, dir);
    const y = this.n(b);
    const st = this.standing();
    const enVerb = this.f.kind === "MERIT" ? "is ranked" : this.f.kind === "RACE" ? "finished" : "is standing";
    return this.l(
      `${y} ${enVerb} ${rel}`,
      `${y} ${rel} ${st ? `${g(b, "खड़ा", "खड़ी")} ` : ""}है`,
      `${y} ${rel} ${st ? `${g(b, "ਖੜ੍ਹਾ", "ਖੜ੍ਹੀ")} ` : ""}ਹੈ`,
    );
  }
  /** "Simran is 3 places behind Ishaan" (no full stop). */
  offsetRel(b: string, a: string, k: number, dir: Side): string {
    const x = this.n(a);
    const y = this.n(b);
    const s = dir === S;
    const pl = k === 1 ? "place" : "places";
    switch (this.f.kind) {
      case "ROW":
        return this.l(`${y} is ${k} ${pl} to the ${s ? "left" : "right"} of ${x}`, `${y}, ${x} से ${k} स्थान ${s ? "बाईं" : "दाईं"} ओर है`, `${y}, ${x} ਤੋਂ ${k} ਸਥਾਨ ${s ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਪਾਸੇ ਹੈ`);
      case "MERIT":
        return this.l(`${y} is ${k} ${pl} ${s ? "above" : "below"} ${x}`, `${y}, ${x} से ${k} स्थान ${s ? "ऊपर" : "नीचे"} है`, `${y}, ${x} ਤੋਂ ${k} ਸਥਾਨ ${s ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ਹੈ`);
      default:
        return this.l(`${y} is ${k} ${pl} ${s ? "ahead of" : "behind"} ${x}`, `${y}, ${x} से ${k} स्थान ${s ? "आगे" : "पीछे"} है`, `${y}, ${x} ਤੋਂ ${k} ਸਥਾਨ ${s ? "ਅੱਗੇ" : "ਪਿੱਛੇ"} ਹੈ`);
    }
  }
  /** "Counted from the front: Mehak = 56, Jaspreet = 55." */
  countedFrom(side: Side, parts: [string, number][]): string {
    const list = parts.map(([name, value]) => `${this.n(name)} = ${value}`).join(", ");
    return this.l(`Counted ${this.f.from(side)}: ${list}.`, `${this.f.from(side)} गिनने पर: ${list}।`, `${this.f.from(side)} ਗਿਣਨ 'ਤੇ: ${list}।`);
  }
  /** "Mehak is 56th from the left, so from the right Mehak is 56 − 56 + 1 = 1st." only when sides differ. */
  convertIf(name: string, total: number, rank: number, from: Side, to: Side, out: string[]): number {
    if (from === to) return rank;
    out.push(this.f.convert(name, total, rank, to, from));
    return total - rank + 1;
  }
  /** Convert an unnamed place: "That place is 9th from the left, which is 40 − 9 + 1 = 32nd from the right." */
  convertPlace(total: number, rank: number, from: Side, to: Side, out: string[], what: string): number {
    if (from === to) return rank;
    const r = total - rank + 1;
    out.push(this.l(
      `${what} is ${ord("en", rank)} ${this.f.from(from)}, which is ${total} − ${rank} + 1 = ${ord("en", r)} ${this.f.from(to)}.`,
      `${what} ${this.f.from(from)} ${ordObl("hi", rank)} स्थान पर है, यानी ${this.f.from(to)} ${total} − ${rank} + 1 = ${r}।`,
      `${what} ${this.f.from(from)} ${ordObl("pa", rank)} ਸਥਾਨ 'ਤੇ ਹੈ, ਯਾਨੀ ${this.f.from(to)} ${total} − ${rank} + 1 = ${r}।`,
    ));
    return r;
  }
}

function need(names: string[], count: number, stem: string): string[] {
  if (names.length < count) throw new Error(`RNK exam layer: expected ${count} names in "${stem}"`);
  return names;
}

export function solveCp001To003(source: R, lang: Lang): Solved {
  const ev = source.displayedEvidence as R | undefined;
  const srcStem = String(source.stem ?? "");
  if (!ev?.kind) throw new Error("RNK exam layer: CP-001..003 instance has no displayed evidence");
  const w = new Writer(lang, detectFrame(srcStem));
  const f = w.f;
  const names = namesIn(srcStem);
  const [A, B] = names as [string, string];
  const steps: string[] = [];
  const done = (stem: string, key: Key | number): Solved => ({ stem, steps, key: String(key) });

  switch (ev.kind) {
    case "OPPOSITE_END_RANK": {
      need(names, 1, srcStem);
      const { total, knownSide, knownRank } = ev as { total: number; knownSide: Side; knownRank: number };
      const ans = total + 1 - knownRank;
      steps.push(f.ruleBothEnds(), w.rankEq(A, other(knownSide), `${total} + 1 − ${knownRank}`, ans));
      return done(`${f.inLineOf(total)} ${w.sentence(f.rankIs(A, knownRank, knownSide))} ${f.rankQ(A, other(knownSide))}`, ans);
    }
    case "TOTAL_FROM_TWO_END_RANKS": {
      need(names, 1, srcStem);
      const a = ev.rankFromStart as number;
      const b = ev.rankFromEnd as number;
      const ans = a + b - 1;
      steps.push(f.ruleBothEnds(), w.totalEq(`${a} + ${b} − 1`, ans));
      const stem = w.l(
        `In a ${f.line()}, ${w.n(A)} is ${ord("en", a)} ${f.from(S)} and ${ord("en", b)} ${f.from(E)}.`,
        `एक ${f.line()} में ${w.n(A)} ${f.from(S)} ${ordObl("hi", a)} और ${f.from(E)} ${ordObl("hi", b)} स्थान पर है।`,
        `ਇੱਕ ${f.line()} ਵਿੱਚ ${w.n(A)} ${f.from(S)} ${ordObl("pa", a)} ਅਤੇ ${f.from(E)} ${ordObl("pa", b)} ਸਥਾਨ 'ਤੇ ਹੈ।`,
      );
      return done(`${stem} ${f.totalQ()}`, ans);
    }
    case "COUNT_BEFORE_FROM_RANK":
    case "COUNT_AFTER_FROM_END_RANK": {
      need(names, 1, srcStem);
      const side: Side = ev.kind === "COUNT_BEFORE_FROM_RANK" ? S : E;
      const r = (side === S ? ev.rankFromStart : ev.rankFromEnd) as number;
      const ans = r - 1;
      steps.push(w.l(
        `${w.n(A)}'s own place is not counted, so take 1 away from the rank: ${r} − 1 = ${ans}.`,
        `${w.n(A)} का अपना स्थान नहीं गिना जाता, इसलिए स्थान में से 1 घटाएँ: ${r} − 1 = ${ans}।`,
        `${w.n(A)} ਦਾ ਆਪਣਾ ਸਥਾਨ ਨਹੀਂ ਗਿਣਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਸਥਾਨ ਵਿੱਚੋਂ 1 ਘਟਾਓ: ${r} − 1 = ${ans}।`,
      ));
      return done(`${w.sentence(`${w.l(`In a ${f.line()}, `, `एक ${f.line()} में `, `ਇੱਕ ${f.line()} ਵਿੱਚ `)}${f.rankIs(A, r, side)}`)} ${f.countQ(A, side)}`, ans);
    }
    case "COUNT_AFTER_FROM_TOTAL_AND_RANK":
    case "COUNT_BEFORE_FROM_TOTAL_END_RANK": {
      need(names, 1, srcStem);
      const side: Side = ev.kind === "COUNT_AFTER_FROM_TOTAL_AND_RANK" ? S : E;
      const total = ev.total as number;
      const r = (side === S ? ev.rankFromStart : ev.rankFromEnd) as number;
      const ans = total - r;
      steps.push(w.l(
        `The first ${r} places ${f.from(side)} include ${w.n(A)}; everyone else is ${f.rel(A, other(side))}.`,
        `${f.from(side)} पहले ${r} स्थानों में ${w.n(A)} भी शामिल है; बाकी सब ${f.rel(A, other(side))} हैं।`,
        `${f.from(side)} ਪਹਿਲੇ ${r} ਸਥਾਨਾਂ ਵਿੱਚ ${w.n(A)} ਵੀ ਸ਼ਾਮਲ ਹੈ; ਬਾਕੀ ਸਾਰੇ ${f.rel(A, other(side))} ਹਨ।`,
      ));
      steps.push(w.l(`So their number = ${total} − ${r} = ${ans}.`, `इसलिए उनकी संख्या = ${total} − ${r} = ${ans}।`, `ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ = ${total} − ${r} = ${ans}।`));
      return done(`${f.hasTotal(total)} ${w.sentence(f.rankIs(A, r, side))} ${f.countQ(A, other(side))}`, ans);
    }
    case "RANK_FROM_COUNT_BEFORE":
    case "END_RANK_FROM_COUNT_AFTER": {
      need(names, 1, srcStem);
      const side: Side = ev.kind === "RANK_FROM_COUNT_BEFORE" ? S : E;
      const c = (side === S ? ev.beforeCount : ev.afterCount) as number;
      const ans = c + 1;
      steps.push(w.l(
        `Add 1 for ${w.n(A)}'s own place: ${c} + 1 = ${ans}.`,
        `${w.n(A)} के अपने स्थान के लिए 1 जोड़ें: ${c} + 1 = ${ans}।`,
        `${w.n(A)} ਦੇ ਆਪਣੇ ਸਥਾਨ ਲਈ 1 ਜੋੜੋ: ${c} + 1 = ${ans}।`,
      ));
      steps.push(w.sentence(f.rankIs(A, ans, side)));
      const lead = w.l(`${w.n(A)} is in a ${f.line()}.`, `${w.n(A)} एक ${f.line()} में है।`, `${w.n(A)} ਇੱਕ ${f.line()} ਵਿੱਚ ਹੈ।`);
      return done(`${lead} ${f.countIs(c, A, side)} ${f.rankQ(A, side)}`, ans);
    }
    case "RANK_FROM_COUNT_AFTER_AND_TOTAL":
    case "END_RANK_FROM_COUNT_BEFORE_AND_TOTAL": {
      need(names, 1, srcStem);
      const side: Side = ev.kind === "RANK_FROM_COUNT_AFTER_AND_TOTAL" ? S : E;
      const total = ev.total as number;
      const c = (side === S ? ev.afterCount : ev.beforeCount) as number;
      const ans = total - c;
      steps.push(c === 0
        ? w.l(
          `Counted ${f.from(side)}, ${w.n(A)} comes after everyone else.`,
          `${f.from(side)} गिनने पर ${w.n(A)} बाकी सबके बाद ${g(A, "आता", "आती")} है।`,
          `${f.from(side)} ਗਿਣਨ 'ਤੇ ${w.n(A)} ਬਾਕੀ ਸਭ ਤੋਂ ਬਾਅਦ ${g(A, "ਆਉਂਦਾ", "ਆਉਂਦੀ")} ਹੈ।`,
        )
        : w.l(
          `Counted ${f.from(side)}, ${w.n(A)} comes after everyone except the ${c} ${f.unit(c)} ${f.rel(A, other(side))}.`,
          `${f.from(side)} गिनने पर ${w.n(A)} उन ${c} ${c === 1 ? f.unit() : f.unitObl()} को छोड़कर बाकी सबके बाद ${g(A, "आता", "आती")} है, जो ${f.rel(A, other(side))} ${c === 1 ? "है" : "हैं"}।`,
          `${f.from(side)} ਗਿਣਨ 'ਤੇ ${w.n(A)} ਉਨ੍ਹਾਂ ${c} ${c === 1 ? f.unit() : f.unitObl()} ਨੂੰ ਛੱਡ ਕੇ ਬਾਕੀ ਸਭ ਤੋਂ ਬਾਅਦ ${g(A, "ਆਉਂਦਾ", "ਆਉਂਦੀ")} ਹੈ, ਜੋ ${f.rel(A, other(side))} ${c === 1 ? "ਹੈ" : "ਹਨ"}।`,
        ));
      steps.push(w.rankEq(A, side, `${total} − ${c}`, ans));
      return done(`${f.hasTotal(total)} ${f.countIs(c, A, other(side))} ${f.rankQ(A, side)}`, ans);
    }
    case "MIDDLE_RANK_FROM_TOTAL": {
      need(names, 1, srcStem);
      const total = ev.total as number;
      const ans = (total + 1) / 2;
      steps.push(w.l(
        `The same number of ${f.unit()} are on both sides of the middle place, so the middle rank is (${total} + 1) ÷ 2 = ${ans}.`,
        `बीच वाले स्थान के दोनों ओर बराबर ${f.unit()} होते हैं, इसलिए बीच का स्थान (${total} + 1) ÷ 2 = ${ans} है।`,
        `ਵਿਚਕਾਰਲੇ ਸਥਾਨ ਦੇ ਦੋਹਾਂ ਪਾਸੇ ਬਰਾਬਰ ${f.unit()} ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਵਿਚਕਾਰਲਾ ਸਥਾਨ (${total} + 1) ÷ 2 = ${ans} ਹੈ।`,
      ));
      const mid = w.l(`${w.n(A)} is exactly in the middle of the ${f.line()}.`, `${w.n(A)} ${f.line()} के ठीक बीच में है।`, `${w.n(A)} ${f.line()} ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਹੈ।`);
      return done(`${f.hasTotal(total)} ${mid} ${f.rankQ(A, S)}`, ans);
    }
    case "TOTAL_FROM_MIDDLE_RANK": {
      need(names, 1, srcStem);
      const m = ev.middleRank as number;
      const ans = 2 * m - 1;
      steps.push(w.l(
        `${m} − 1 = ${m - 1} ${f.unit(m - 1)} are on each side of ${w.n(A)}.`,
        `${w.n(A)} के दोनों ओर ${m} − 1 = ${m - 1} ${f.unit()} हैं।`,
        `${w.n(A)} ਦੇ ਦੋਹਾਂ ਪਾਸੇ ${m} − 1 = ${m - 1} ${f.unit()} ਹਨ।`,
      ));
      steps.push(w.totalEq(`${m - 1} + ${m - 1} + 1`, ans));
      const stem = w.l(
        `${w.n(A)} is exactly in the middle of a ${f.line()} and is ${ord("en", m)} ${f.from(S)}.`,
        `${w.n(A)} एक ${f.line()} के ठीक बीच में है और ${f.from(S)} ${ordObl("hi", m)} स्थान पर है।`,
        `${w.n(A)} ਇੱਕ ${f.line()} ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਹੈ ਅਤੇ ${f.from(S)} ${ordObl("pa", m)} ਸਥਾਨ 'ਤੇ ਹੈ।`,
      );
      return done(`${stem} ${f.totalQ()}`, ans);
    }
    case "TOTAL_FROM_BEFORE_AFTER_COUNTS": {
      need(names, 1, srcStem);
      const b = ev.beforeCount as number;
      const c = ev.afterCount as number;
      const ans = b + c + 1;
      steps.push(w.l(
        `Add the ${f.unit()} on both sides and ${w.n(A)}.`,
        `दोनों ओर के ${f.unit()} और स्वयं ${w.n(A)} को जोड़ें।`,
        `ਦੋਹਾਂ ਪਾਸਿਆਂ ਦੇ ${f.unit()} ਅਤੇ ਖ਼ੁਦ ${w.n(A)} ਨੂੰ ਜੋੜੋ।`,
      ));
      steps.push(w.totalEq(`${b} + ${c} + 1`, ans));
      const lead = w.l(`${w.n(A)} is in a ${f.line()}.`, `${w.n(A)} एक ${f.line()} में है।`, `${w.n(A)} ਇੱਕ ${f.line()} ਵਿੱਚ ਹੈ।`);
      return done(`${lead} ${f.countIs(b, A, S)} ${f.countIs(c, A, E)} ${f.totalQ()}`, ans);
    }
    case "BETWEEN_FROM_MIXED_END_RANKS":
    case "POSITION_GAP_MIXED_END": {
      need(names, 2, srcStem);
      const total = ev.total as number;
      const pa = ev.firstRankFromStart as number;
      const pb = w.convertIf(B, total, ev.secondRankFromEnd as number, E, S, steps);
      if (pa === pb) throw new Error("RNK exam layer: two people share one place");
      const [lo, hi] = [Math.min(pa, pb), Math.max(pa, pb)];
      const between = ev.kind === "BETWEEN_FROM_MIXED_END_RANKS";
      const ans = between ? hi - lo - 1 : hi - lo;
      steps.push(between ? betweenStep(w, lo, hi, ans) : gapStep(w, lo, hi, ans));
      const q = between ? f.betweenQ(A, B) : gapQ(w, A, B);
      return done(`${f.hasTotal(total)} ${w.twoRanks(A, pa, S, B, ev.secondRankFromEnd as number, E)} ${q}`, ans);
    }
    case "SAME_END_TWO_RANKS":
    case "OFFSET_FROM_SAME_END": {
      need(names, 2, srcStem);
      const side = ev.side as Side;
      const a = ev.firstRank as number;
      const b = ev.secondRank as number;
      if (a === b) throw new Error("RNK exam layer: two people share one place");
      const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
      const between = ev.kind === "SAME_END_TWO_RANKS" && ev.requested === "BETWEEN_COUNT";
      const ans = between ? hi - lo - 1 : hi - lo;
      steps.push(w.l(
        `Both ranks are counted ${f.from(side)}.`,
        `दोनों स्थान ${f.from(side)} गिने गए हैं।`,
        `ਦੋਵੇਂ ਸਥਾਨ ${f.from(side)} ਗਿਣੇ ਗਏ ਹਨ।`,
      ));
      steps.push(between ? betweenStep(w, lo, hi, ans, side) : gapStep(w, lo, hi, ans));
      const q = between ? f.betweenQ(A, B) : gapQ(w, A, B);
      return done(`${w.twoRanks(A, a, side, B, b, side, true)} ${q}`, ans);
    }
    case "TARGET_RANK_FROM_BETWEEN": {
      need(names, 2, srcStem);
      const side = ev.side as Side;
      const r = ev.referenceRank as number;
      const k = (ev.betweenCount as number) + 1;
      const dir = dirSide(ev.direction);
      const ans = dir === side ? r - k : r + k;
      steps.push(w.l(
        `Counted ${f.from(side)}, ${w.n(B)} is ${ev.betweenCount} + 1 = ${k} ${k === 1 ? "place" : "places"} ${dir === side ? "before" : "after"} ${w.n(A)}.`,
        `${f.from(side)} गिनने पर ${w.n(B)}, ${w.n(A)} से ${ev.betweenCount} + 1 = ${k} स्थान ${dir === side ? "पहले" : "बाद में"} है।`,
        `${f.from(side)} ਗਿਣਨ 'ਤੇ ${w.n(B)}, ${w.n(A)} ਤੋਂ ${ev.betweenCount} + 1 = ${k} ਸਥਾਨ ${dir === side ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ"} ਹੈ।`,
      ));
      steps.push(w.rankEq(B, side, `${r} ${dir === side ? "−" : "+"} ${k}`, ans));
      const rel = w.l(`${w.isRel(B, A, dir)}, ${f.betweenClause(ev.betweenCount)}.`, `${w.isRel(B, A, dir)} और ${f.betweenClause(ev.betweenCount)}।`, `${w.isRel(B, A, dir)} ਅਤੇ ${f.betweenClause(ev.betweenCount)}।`);
      return done(`${w.sentence(`${w.l(`In a ${f.line()}, `, `एक ${f.line()} में `, `ਇੱਕ ${f.line()} ਵਿੱਚ `)}${f.rankIs(A, r, side)}`)} ${rel} ${f.rankQ(B, side)}`, ans);
    }
    case "SECOND_RANK_FROM_RELATIVE_OFFSET": {
      need(names, 2, srcStem);
      const side = ev.side as Side;
      const r = ev.firstRank as number;
      const k = ev.offset as number;
      const dir = dirSide(ev.direction);
      const ans = dir === side ? r - k : r + k;
      steps.push(w.rankEq(B, side, `${r} ${dir === side ? "−" : "+"} ${k}`, ans));
      return done(`${w.sentence(`${w.l(`In a ${f.line()}, `, `एक ${f.line()} में `, `ਇੱਕ ${f.line()} ਵਿੱਚ `)}${f.rankIs(A, r, side)}`)} ${w.sentence(w.offsetRel(B, A, k, dir))} ${f.rankQ(B, side)}`, ans);
    }
    case "COMPARE_MIXED_END":
    case "COMPARE_SAME_END": {
      need(names, 2, srcStem);
      let stemLead: string;
      let pa: number;
      let pb: number;
      let side: Side;
      if (ev.kind === "COMPARE_MIXED_END") {
        const total = ev.total as number;
        side = S;
        pa = ev.firstRankFromStart as number;
        pb = w.convertIf(B, total, ev.secondRankFromEnd as number, E, S, steps);
        stemLead = `${f.hasTotal(total)} ${w.twoRanks(A, pa, S, B, ev.secondRankFromEnd as number, E)}`;
      } else {
        side = ev.side as Side;
        pa = ev.firstRank as number;
        pb = ev.secondRank as number;
        stemLead = w.twoRanks(A, pa, side, B, pb, side, true);
      }
      const end: Side = ev.requested === "TOWARD_START" ? S : ev.requested === "TOWARD_END" ? E : side;
      steps.push(w.countedFrom(side, [[A, pa], [B, pb]]));
      let key: Key;
      if (pa === pb) {
        key = "EQUAL";
      } else {
        const nearer = (end === side) === (pa < pb) ? A : B;
        steps.push(w.l(
          `The ${end === side ? "smaller" : "larger"} number is nearer ${f.endNoun(end)}.`,
          `${end === side ? "छोटी" : "बड़ी"} संख्या ${f.endNoun(end)} के अधिक निकट होती है।`,
          `${end === side ? "ਛੋਟੀ" : "ਵੱਡੀ"} ਗਿਣਤੀ ${f.endNoun(end)} ਦੇ ਵੱਧ ਨੇੜੇ ਹੁੰਦੀ ਹੈ।`,
        ));
        steps.push(w.sentence(f.nearerIs(nearer, end)));
        key = `NAME:${nearer}`;
      }
      return { stem: `${stemLead} ${f.nearerQ(end)}`, steps, key };
    }
    case "TOTAL_FROM_MIXED_END_RANKS_KNOWN_ORDER": {
      need(names, 2, srcStem);
      const a = ev.firstRankFromStart as number;
      const s = ev.secondRankFromEnd as number;
      const b = ev.betweenCount as number;
      const dir = dirSide(ev.direction);
      const pb = placeOfSecond(w, A, B, a, b, dir, steps);
      const ans = pb + s - 1;
      steps.push(w.l(
        `${w.n(B)} is ${ord("en", pb)} ${f.from(S)} and ${ord("en", s)} ${f.from(E)}, so total = ${pb} + ${s} − 1 = ${ans}.`,
        `${w.n(B)} ${f.from(S)} ${ordObl("hi", pb)} और ${f.from(E)} ${ordObl("hi", s)} स्थान पर है, इसलिए कुल = ${pb} + ${s} − 1 = ${ans}।`,
        `${w.n(B)} ${f.from(S)} ${ordObl("pa", pb)} ਅਤੇ ${f.from(E)} ${ordObl("pa", s)} ਸਥਾਨ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਕੁੱਲ = ${pb} + ${s} − 1 = ${ans}।`,
      ));
      const rel = w.l(`${w.isRel(B, A, dir)}, ${f.betweenClause(b)}.`, `${w.isRel(B, A, dir)} और ${f.betweenClause(b)}।`, `${w.isRel(B, A, dir)} ਅਤੇ ${f.betweenClause(b)}।`);
      return done(`${w.twoRanks(A, a, S, B, s, E, true)} ${rel} ${f.totalQ()}`, ans);
    }
    case "EXTREME_TOTAL_FROM_MIXED_END_RANKS_UNKNOWN_ORDER":
    case "EXACT_TOTAL_OR_INDETERMINATE":
    case "PROPOSED_TOTAL_ORDER_STATUS": {
      need(names, 2, srcStem);
      const a = ev.firstRankFromStart as number;
      const s = ev.secondRankFromEnd as number;
      const b = ev.betweenCount as number;
      const { high, low } = twoCases(w, A, B, a, s, b, steps);
      const lead = w.twoRanks(A, a, S, B, s, E, true);
      if (ev.kind === "PROPOSED_TOTAL_ORDER_STATUS") {
        const p = ev.proposedTotal as number;
        const fitsHigh = p === high;
        const fitsLow = low !== undefined && p === low;
        const key: Key = fitsHigh && fitsLow ? `EITHER:${A}:${B}` : fitsHigh ? `NEARER:${A}` : fitsLow ? `NEARER:${B}` : "IMPOSSIBLE";
        steps.push(fitsHigh || fitsLow
          ? w.l(
            `A total of ${p} matches only the case where ${w.n(fitsHigh ? A : B)} comes first ${f.from(S)}.`,
            `कुल ${p} केवल उसी स्थिति से मेल खाता है जिसमें ${f.from(S)} ${w.n(fitsHigh ? A : B)} पहले ${g(fitsHigh ? A : B, "आता", "आती")} है।`,
            `ਕੁੱਲ ${p} ਸਿਰਫ਼ ਉਸ ਸਥਿਤੀ ਨਾਲ ਮਿਲਦਾ ਹੈ ਜਿਸ ਵਿੱਚ ${f.from(S)} ${w.n(fitsHigh ? A : B)} ਪਹਿਲਾਂ ${g(fitsHigh ? A : B, "ਆਉਂਦਾ", "ਆਉਂਦੀ")} ਹੈ।`,
          )
          : w.l(
            `${p} matches neither case, so this total is not possible.`,
            `${p} किसी भी स्थिति से मेल नहीं खाता, इसलिए यह कुल संख्या संभव नहीं है।`,
            `${p} ਕਿਸੇ ਵੀ ਸਥਿਤੀ ਨਾਲ ਨਹੀਂ ਮਿਲਦਾ, ਇਸ ਲਈ ਇਹ ਕੁੱਲ ਗਿਣਤੀ ਸੰਭਵ ਨਹੀਂ ਹੈ।`,
          ));
        const q = w.l(
          `${lead.slice(0, -1)}, ${f.betweenClause(b)}. If the ${f.line()} has ${p} ${f.unit(p)}, which statement is correct?`,
          `${lead} ${f.betweenClause(b)}। यदि ${f.line()} में ${p} ${f.unit()} हैं, तो कौन-सा कथन सही है?`,
          `${lead} ${f.betweenClause(b)}। ਜੇ ${f.line()} ਵਿੱਚ ${p} ${f.unit()} ਹਨ, ਤਾਂ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
        );
        return { stem: q, steps, key };
      }
      const unknown = b === 0
        ? w.l("No one is between them, but their order is not given.", "दोनों के बीच कोई नहीं है, पर उनका क्रम नहीं दिया गया है।", "ਦੋਹਾਂ ਦੇ ਵਿਚਕਾਰ ਕੋਈ ਨਹੀਂ ਹੈ, ਪਰ ਉਨ੍ਹਾਂ ਦਾ ਕ੍ਰਮ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।")
        : w.l(
          `There ${b === 1 ? "is one" : `are ${b}`} ${f.unit(b)} between them, but their order is not given.`,
          `दोनों के बीच ${b} ${f.unit()} ${b === 1 ? "है" : "हैं"}, पर उनका क्रम नहीं दिया गया है।`,
          `ਦੋਹਾਂ ਦੇ ਵਿਚਕਾਰ ${b} ${f.unit()} ${b === 1 ? "ਹੈ" : "ਹਨ"}, ਪਰ ਉਨ੍ਹਾਂ ਦਾ ਕ੍ਰਮ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।`,
        );
      if (ev.kind === "EXACT_TOTAL_OR_INDETERMINATE") {
        const key: Key = low !== undefined && low !== high ? "CBD" : String(high);
        steps.push(key === "CBD"
          ? w.l("Both cases are possible, so the total cannot be determined.", "दोनों स्थितियाँ संभव हैं, इसलिए कुल संख्या निर्धारित नहीं की जा सकती।", "ਦੋਵੇਂ ਸਥਿਤੀਆਂ ਸੰਭਵ ਹਨ, ਇਸ ਲਈ ਕੁੱਲ ਗਿਣਤੀ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।")
          : w.l(`Only one case works, so the total is ${high}.`, `केवल एक स्थिति संभव है, इसलिए कुल संख्या ${high} है।`, `ਸਿਰਫ਼ ਇੱਕ ਸਥਿਤੀ ਸੰਭਵ ਹੈ, ਇਸ ਲਈ ਕੁੱਲ ਗਿਣਤੀ ${high} ਹੈ।`));
        return { stem: `${lead} ${unknown} ${f.totalQ()}`, steps, key };
      }
      const wantMin = ev.requestedExtreme === "MINIMUM";
      const ans = wantMin ? Math.min(high, low ?? high) : Math.max(high, low ?? high);
      steps.push(w.l(
        `So the ${wantMin ? "minimum" : "maximum"} possible total is ${ans}.`,
        `इसलिए ${wantMin ? "न्यूनतम" : "अधिकतम"} संभव कुल संख्या ${ans} है।`,
        `ਇਸ ਲਈ ${wantMin ? "ਘੱਟੋ-ਘੱਟ" : "ਵੱਧ ਤੋਂ ਵੱਧ"} ਸੰਭਵ ਕੁੱਲ ਗਿਣਤੀ ${ans} ਹੈ।`,
      ));
      return done(`${lead} ${unknown} ${f.totalQ(wantMin ? "minimum" : "maximum")}`, ans);
    }
    case "FINAL_RANKS_AFTER_INTERCHANGE":
    case "ORIGINAL_RANKS_FROM_FINAL_INTERCHANGE": {
      need(names, 2, srcStem);
      const total = ev.total as number;
      const final = ev.kind === "FINAL_RANKS_AFTER_INTERCHANGE";
      const ra = (final ? ev.firstOriginalRank : ev.firstFinalRank) as number;
      const sa = (final ? ev.firstOriginalSide : ev.firstFinalSide) as Side;
      const rb = (final ? ev.secondOriginalRank : ev.secondFinalRank) as number;
      const sb = (final ? ev.secondOriginalSide : ev.secondFinalSide) as Side;
      const qa = ev.firstRequestedSide as Side;
      const qb = ev.secondRequestedSide as Side;
      steps.push(final
        ? w.l(`${w.n(A)} takes ${w.n(B)}'s old place and ${w.n(B)} takes ${w.n(A)}'s old place.`, `${w.n(A)} को ${w.n(B)} का पुराना स्थान मिलता है और ${w.n(B)} को ${w.n(A)} का।`, `${w.n(A)} ਨੂੰ ${w.n(B)} ਦਾ ਪੁਰਾਣਾ ਸਥਾਨ ਮਿਲਦਾ ਹੈ ਅਤੇ ${w.n(B)} ਨੂੰ ${w.n(A)} ਦਾ।`)
        : w.l(`Before the swap, ${w.n(A)} was where ${w.n(B)} is now, and ${w.n(B)} was where ${w.n(A)} is now.`, `बदलाव से पहले ${w.n(A)} वहाँ ${g(A, "था", "थी")} जहाँ अब ${w.n(B)} है, और ${w.n(B)} वहाँ ${g(B, "था", "थी")} जहाँ अब ${w.n(A)} है।`, `ਬਦਲਾਅ ਤੋਂ ਪਹਿਲਾਂ ${w.n(A)} ਉੱਥੇ ਸੀ ਜਿੱਥੇ ਹੁਣ ${w.n(B)} ਹੈ, ਅਤੇ ${w.n(B)} ਉੱਥੇ ਸੀ ਜਿੱਥੇ ਹੁਣ ${w.n(A)} ਹੈ।`));
      const xa = swapPlace(w, total, A, B, rb, sb, qa, final, steps);
      const xb = swapPlace(w, total, B, A, ra, sa, qb, final, steps);
      const key = `PAIR:${A}=${xa};${B}=${xb}`;
      const ask = (name: string, side: Side) => w.l(
        `${w.n(name)}'s ${final ? "new" : "original"} rank ${f.from(side)}`,
        `${f.from(side)} ${w.n(name)} का ${final ? "नया" : "मूल"} स्थान`,
        `${f.from(side)} ${w.n(name)} ਦਾ ${final ? "ਨਵਾਂ" : "ਮੂਲ"} ਸਥਾਨ`,
      );
      const q = w.l(
        `What ${final ? "are" : "were"} ${ask(A, qa)} and ${ask(B, qb)}?`,
        `${ask(A, qa)} और ${ask(B, qb)} क्या ${final ? "है" : "था"}?`,
        `${ask(A, qa)} ਅਤੇ ${ask(B, qb)} ਕੀ ${final ? "ਹੈ" : "ਸੀ"}?`,
      );
      const swap = w.l(
        final ? "They interchange their places." : `${w.n(A)} and ${w.n(B)} interchange their places. After this,`,
        final ? "दोनों आपस में स्थान बदल लेते हैं।" : `${w.n(A)} और ${w.n(B)} आपस में स्थान बदल लेते हैं। इसके बाद`,
        final ? "ਦੋਵੇਂ ਆਪਸ ਵਿੱਚ ਸਥਾਨ ਬਦਲ ਲੈਂਦੇ ਹਨ।" : `${w.n(A)} ਅਤੇ ${w.n(B)} ਆਪਸ ਵਿੱਚ ਸਥਾਨ ਬਦਲ ਲੈਂਦੇ ਹਨ। ਇਸ ਤੋਂ ਬਾਅਦ`,
      );
      const ranks = w.twoRanks(A, ra, sa, B, rb, sb);
      const stem = final ? `${f.inLineOf(total)} ${ranks} ${swap} ${q}` : `${f.inLineOf(total)} ${swap} ${ranks} ${q}`;
      return { stem, steps, key };
    }
    case "TOTAL_FROM_INTERCHANGE_RANK_CHANGE": {
      need(names, 2, srcStem);
      const a = ev.firstOriginalRankFromStart as number;
      const b = ev.secondOriginalRankFromEnd as number;
      const c = ev.firstFinalRankFromStart as number;
      const ans = c + b - 1;
      steps.push(w.l(
        `${w.n(A)}'s new place is ${w.n(B)}'s old place, so that place is ${ord("en", c)} ${f.from(S)} and ${ord("en", b)} ${f.from(E)}.`,
        `${w.n(A)} का नया स्थान ${w.n(B)} का पुराना स्थान है, इसलिए वह स्थान ${f.from(S)} ${ord("hi", c)} और ${f.from(E)} ${ord("hi", b)} है।`,
        `${w.n(A)} ਦਾ ਨਵਾਂ ਸਥਾਨ ${w.n(B)} ਦਾ ਪੁਰਾਣਾ ਸਥਾਨ ਹੈ, ਇਸ ਲਈ ਉਹ ਸਥਾਨ ${f.from(S)} ${ord("pa", c)} ਅਤੇ ${f.from(E)} ${ord("pa", b)} ਹੈ।`,
      ));
      steps.push(w.totalEq(`${c} + ${b} − 1`, ans));
      const after = w.l(
        `After they interchange places, ${w.n(A)} is ${ord("en", c)} ${f.from(S)}.`,
        `स्थान बदलने के बाद ${w.n(A)} ${f.from(S)} ${ordObl("hi", c)} स्थान पर आ ${g(A, "जाता", "जाती")} है।`,
        `ਸਥਾਨ ਬਦਲਣ ਤੋਂ ਬਾਅਦ ${w.n(A)} ${f.from(S)} ${ordObl("pa", c)} ਸਥਾਨ 'ਤੇ ਆ ${g(A, "ਜਾਂਦਾ", "ਜਾਂਦੀ")} ਹੈ।`,
      );
      return done(`${w.twoRanks(A, a, S, B, b, E, true)} ${after} ${f.totalQ()}`, ans);
    }
    case "FINAL_RANK_AFTER_SINGLE_MOVEMENT":
    case "FINAL_RANK_AFTER_SEQUENTIAL_MOVES": {
      need(names, 1, srcStem);
      const total = ev.total as number;
      const want = ev.requestedSide as Side;
      const moves: [Side, number][] = ev.kind === "FINAL_RANK_AFTER_SINGLE_MOVEMENT"
        ? [[dirSide(ev.direction), ev.distance as number]]
        : [[dirSide(ev.firstDirection), ev.firstDistance as number], [dirSide(ev.secondDirection), ev.secondDistance as number]];
      let p = w.convertIf(A, total, ev.originalRank as number, ev.originalSide as Side, want, steps);
      for (const [dir, k] of moves) {
        steps.push(f.moveEffect(want, dir, k, p));
        p = dir === want ? p - k : p + k;
      }
      steps.push(w.sentence(f.rankIs(A, p, want)));
      const moveText = moves.length === 1
        ? w.sentence(f.moves(A, moves[0]![0], moves[0]![1]))
        : w.l(
          `First, ${f.moves(A, moves[0]![0], moves[0]![1])}; then ${f.moves(A, moves[1]![0], moves[1]![1])}.`,
          `पहले ${f.moves(A, moves[0]![0], moves[0]![1])}, फिर ${f.moves(A, moves[1]![0], moves[1]![1])}।`,
          `ਪਹਿਲਾਂ ${f.moves(A, moves[0]![0], moves[0]![1])}, ਫਿਰ ${f.moves(A, moves[1]![0], moves[1]![1])}।`,
        );
      return done(`${f.inLineOf(total)} ${w.sentence(f.rankIs(A, ev.originalRank as number, ev.originalSide as Side))} ${moveText} ${f.rankQ(A, want, moves.length === 1 ? "new" : "final")}`, p);
    }
    case "ORIGINAL_RANK_FROM_FINAL_AND_MOVEMENT": {
      need(names, 1, srcStem);
      const total = ev.total as number;
      const want = ev.requestedSide as Side;
      const dir = dirSide(ev.direction);
      const k = ev.distance as number;
      let p = w.convertIf(A, total, ev.finalRank as number, ev.finalSide as Side, want, steps);
      const before = dir === want ? p + k : p - k;
      steps.push(w.l(
        `Undo the move: counted ${f.from(want)}, the rank before the move was ${p} ${dir === want ? "+" : "−"} ${k} = ${before}.`,
        `बदलाव को उलटें: ${f.from(want)} गिनने पर पहले स्थान ${p} ${dir === want ? "+" : "−"} ${k} = ${before} था।`,
        `ਬਦਲਾਅ ਨੂੰ ਉਲਟਾਓ: ${f.from(want)} ਗਿਣਨ 'ਤੇ ਪਹਿਲਾਂ ਸਥਾਨ ${p} ${dir === want ? "+" : "−"} ${k} = ${before} ਸੀ।`,
      ));
      p = before;
      const after = w.l(`After the move, ${f.rankIs(A, ev.finalRank as number, ev.finalSide as Side)}.`, `इसके बाद ${f.rankIs(A, ev.finalRank as number, ev.finalSide as Side)}।`, `ਇਸ ਤੋਂ ਬਾਅਦ ${f.rankIs(A, ev.finalRank as number, ev.finalSide as Side)}।`);
      return done(`${f.inLineOf(total)} ${w.sentence(f.moves(A, dir, k))} ${after} ${f.rankQ(A, want, "original")}`, p);
    }
    case "PEOPLE_PASSED_FROM_RANK_CHANGE": {
      need(names, 1, srcStem);
      const total = ev.total as number;
      const p1 = w.convertIf(A, total, ev.originalRank as number, ev.originalSide as Side, S, []);
      const p2 = pos(total, ev.finalRank as number, ev.finalSide as Side);
      if (ev.originalSide !== S) steps.push(w.l(
        `Before: ${ord("en", ev.originalRank)} ${f.from(E)} = ${total} − ${ev.originalRank} + 1 = ${ord("en", p1)} ${f.from(S)}.`,
        `पहले: ${f.from(E)} ${ev.originalRank} = ${f.from(S)} ${total} − ${ev.originalRank} + 1 = ${p1}।`,
        `ਪਹਿਲਾਂ: ${f.from(E)} ${ev.originalRank} = ${f.from(S)} ${total} − ${ev.originalRank} + 1 = ${p1}।`,
      ));
      if (ev.finalSide !== S) steps.push(w.l(
        `Now: ${ord("en", ev.finalRank)} ${f.from(E)} = ${total} − ${ev.finalRank} + 1 = ${ord("en", p2)} ${f.from(S)}.`,
        `अब: ${f.from(E)} ${ev.finalRank} = ${f.from(S)} ${total} − ${ev.finalRank} + 1 = ${p2}।`,
        `ਹੁਣ: ${f.from(E)} ${ev.finalRank} = ${f.from(S)} ${total} − ${ev.finalRank} + 1 = ${p2}।`,
      ));
      if (p1 === p2) throw new Error("RNK exam layer: rank did not change");
      const ans = Math.abs(p1 - p2);
      const forward = p2 < p1;
      steps.push(w.l(
        `Counted ${f.from(S)}, the rank changed from ${p1} to ${p2}, a change of ${Math.max(p1, p2)} − ${Math.min(p1, p2)} = ${ans} places.`,
        `${f.from(S)} गिनने पर स्थान ${p1} से ${p2} हुआ, यानी ${Math.max(p1, p2)} − ${Math.min(p1, p2)} = ${ans} स्थानों का बदलाव।`,
        `${f.from(S)} ਗਿਣਨ 'ਤੇ ਸਥਾਨ ${p1} ਤੋਂ ${p2} ਹੋਇਆ, ਯਾਨੀ ${Math.max(p1, p2)} − ${Math.min(p1, p2)} = ${ans} ਸਥਾਨਾਂ ਦਾ ਬਦਲਾਅ।`,
      ));
      const was = w.l(
        `${w.n(A)} was ${ord("en", ev.originalRank)} ${f.from(ev.originalSide)}; now ${f.rankIs(A, ev.finalRank, ev.finalSide)}.`,
        `पहले ${w.n(A)} ${f.from(ev.originalSide)} ${ordObl("hi", ev.originalRank)} स्थान पर ${g(A, "था", "थी")}; अब ${f.rankIs(A, ev.finalRank, ev.finalSide)}।`,
        `ਪਹਿਲਾਂ ${w.n(A)} ${f.from(ev.originalSide)} ${ordObl("pa", ev.originalRank)} ਸਥਾਨ 'ਤੇ ਸੀ; ਹੁਣ ${f.rankIs(A, ev.finalRank, ev.finalSide)}।`,
      );
      let q: string;
      if (f.kind === "RACE") {
        q = forward
          ? w.l(`How many runners did ${w.n(A)} overtake?`, `${w.n(A)} ने कितने धावकों को पीछे छोड़ा?`, `${w.n(A)} ਨੇ ਕਿੰਨੇ ਦੌੜਾਕਾਂ ਨੂੰ ਪਿੱਛੇ ਛੱਡਿਆ?`)
          : w.l(`How many runners overtook ${w.n(A)}?`, `कितने धावक ${w.n(A)} से आगे निकल गए?`, `ਕਿੰਨੇ ਦੌੜਾਕ ${w.n(A)} ਤੋਂ ਅੱਗੇ ਨਿਕਲ ਗਏ?`);
      } else {
        q = w.l(`By how many places did ${w.n(A)}'s rank change?`, `${w.n(A)} का स्थान कितने स्थानों से बदला?`, `${w.n(A)} ਦਾ ਸਥਾਨ ਕਿੰਨੇ ਸਥਾਨਾਂ ਨਾਲ ਬਦਲਿਆ?`);
      }
      return done(`${f.inLineOf(total)} ${was} ${q}`, ans);
    }
    case "TARGET_RANK_AFTER_INSERTION":
    case "TARGET_RANK_AFTER_REMOVAL": {
      need(names, 1, srcStem);
      const insert = ev.kind === "TARGET_RANK_AFTER_INSERTION";
      const total = ev.totalBefore as number;
      const total2 = insert ? total + 1 : total - 1;
      const want = ev.requestedSide as Side;
      const p = w.convertIf(A, total, ev.targetOriginalRank as number, ev.targetOriginalSide as Side, want, steps);
      const otherRank = (insert ? ev.insertedFinalRank : ev.removedOriginalRank) as number;
      const otherSide = (insert ? ev.insertedFinalSide : ev.removedOriginalSide) as Side;
      const who = insert
        ? w.l(`The new ${f.unit(1)}`, `नया ${f.unit()}`, `ਨਵਾਂ ${f.unit()}`)
        : w.l(`The ${f.unit(1)} who left`, `जाने वाला ${f.unit()}`, `ਜਾਣ ਵਾਲਾ ${f.unit()}`);
      const q = w.convertPlace(insert ? total2 : total, otherRank, otherSide, want, steps, who);
      if (!insert && q === p) throw new Error("RNK exam layer: the person who left is the target");
      const shifted = insert ? q <= p : q < p;
      const np = shifted ? (insert ? p + 1 : p - 1) : p;
      steps.push(shifted
        ? w.l(
          `Counted ${f.from(want)}, ${who.toLowerCase()} ${insert ? "comes" : "was"} before ${w.n(A)}, so ${w.n(A)}'s rank becomes ${p} ${insert ? "+" : "−"} 1 = ${np}.`,
          `${f.from(want)} गिनने पर ${who} ${w.n(A)} से पहले ${insert ? "आता है" : "था"}, इसलिए ${w.n(A)} का स्थान ${p} ${insert ? "+" : "−"} 1 = ${np} हो जाता है।`,
          `${f.from(want)} ਗਿਣਨ 'ਤੇ ${who} ${w.n(A)} ਤੋਂ ਪਹਿਲਾਂ ${insert ? "ਆਉਂਦਾ ਹੈ" : "ਸੀ"}, ਇਸ ਲਈ ${w.n(A)} ਦਾ ਸਥਾਨ ${p} ${insert ? "+" : "−"} 1 = ${np} ਹੋ ਜਾਂਦਾ ਹੈ।`,
        )
        : w.l(
          `Counted ${f.from(want)}, ${who.toLowerCase()} ${insert ? "comes" : "was"} after ${w.n(A)}, so ${w.n(A)}'s rank stays ${p}.`,
          `${f.from(want)} गिनने पर ${who} ${w.n(A)} के बाद ${insert ? "आता है" : "था"}, इसलिए ${w.n(A)} का स्थान ${p} ही रहता है।`,
          `${f.from(want)} ਗਿਣਨ 'ਤੇ ${who} ${w.n(A)} ਤੋਂ ਬਾਅਦ ${insert ? "ਆਉਂਦਾ ਹੈ" : "ਸੀ"}, ਇਸ ਲਈ ${w.n(A)} ਦਾ ਸਥਾਨ ${p} ਹੀ ਰਹਿੰਦਾ ਹੈ।`,
        ));
      const change = insert
        ? w.l(
          `A new ${f.unit(1)} joins the ${f.line()} and becomes ${ord("en", otherRank)} ${f.from(otherSide)}.`,
          `एक नया ${f.unit()} ${f.line()} में जुड़ता है और ${f.from(otherSide)} ${ordObl("hi", otherRank)} स्थान पर आता है।`,
          `ਇੱਕ ਨਵਾਂ ${f.unit()} ${f.line()} ਵਿੱਚ ਜੁੜਦਾ ਹੈ ਅਤੇ ${f.from(otherSide)} ${ordObl("pa", otherRank)} ਸਥਾਨ 'ਤੇ ਆਉਂਦਾ ਹੈ।`,
        )
        : w.l(
          `The ${f.unit(1)} who is ${ord("en", otherRank)} ${f.from(otherSide)} leaves the ${f.line()}.`,
          `${f.from(otherSide)} ${ordObl("hi", otherRank)} स्थान वाला ${f.unit()} ${f.line()} से चला जाता है।`,
          `${f.from(otherSide)} ${ordObl("pa", otherRank)} ਸਥਾਨ ਵਾਲਾ ${f.unit()} ${f.line()} ਵਿੱਚੋਂ ਚਲਾ ਜਾਂਦਾ ਹੈ।`,
        );
      return done(`${f.hasTotal(total)} ${w.sentence(f.rankIs(A, ev.targetOriginalRank, ev.targetOriginalSide))} ${change} ${f.rankQ(A, want, "new")}`, np);
    }
    case "TARGET_RANK_AFTER_ANOTHER_PERSON_MOVES":
    case "ORIGINAL_TARGET_RANK_BEFORE_ANOTHER_PERSON_MOVED": {
      need(names, 2, srcStem);
      const forward = ev.kind === "TARGET_RANK_AFTER_ANOTHER_PERSON_MOVES";
      const target = forward ? A : B;
      const mover = forward ? B : A;
      const total = ev.total as number;
      const m1 = ev.moverOriginalRankFromStart as number;
      const m2 = ev.moverFinalRankFromStart as number;
      const want = ev.requestedSide as Side;
      const known = (forward ? ev.targetOriginalRank : ev.targetFinalRank) as number;
      const knownSide = (forward ? ev.targetOriginalSide : ev.targetFinalSide) as Side;
      const p = w.convertIf(target, total, known, knownSide, S, steps);
      // Before the move, places lo..hi shift by one; after it they sit at lo2..hi2.
      const down = m1 < m2; // mover goes toward END, others step toward START
      const [lo, hi] = down ? [m1 + 1, m2] : [m2, m1 - 1];
      const [lo2, hi2] = down ? [m1, m2 - 1] : [m2 + 1, m1];
      const range = (a: number, b: number, at = false) => w.l(
        a === b ? `place ${a}` : `places ${a} to ${b}`,
        a === b ? `स्थान ${a}${at ? " पर" : ""}` : `स्थान ${a} से ${b}${at ? " पर" : " तक"}`,
        a === b ? `ਸਥਾਨ ${a}${at ? " 'ਤੇ" : ""}` : `ਸਥਾਨ ${a} ਤੋਂ ${b}${at ? " 'ਤੇ" : " ਤੱਕ"}`,
      );
      steps.push(w.l(
        `${w.n(mover)} leaves place ${m1} and takes place ${m2} ${f.from(S)}, so those at ${range(lo, hi)} move one place toward ${f.endNoun(down ? S : E)}${forward ? "" : ` and end up at ${range(lo2, hi2)}`}.`,
        `${w.n(mover)} ${f.from(S)} स्थान ${m1} छोड़कर स्थान ${m2} पर ${g(mover, "जाता", "जाती")} है, इसलिए ${range(lo, hi)} वाले एक-एक स्थान ${f.endNoun(down ? S : E)} की ओर खिसक जाते हैं${forward ? "" : ` और ${range(lo2, hi2, true)} आ जाते हैं`}।`,
        `${w.n(mover)} ${f.from(S)} ਸਥਾਨ ${m1} ਛੱਡ ਕੇ ਸਥਾਨ ${m2} 'ਤੇ ${g(mover, "ਜਾਂਦਾ", "ਜਾਂਦੀ")} ਹੈ, ਇਸ ਲਈ ${range(lo, hi)} ਵਾਲੇ ਇੱਕ-ਇੱਕ ਸਥਾਨ ${f.endNoun(down ? S : E)} ਵੱਲ ਖਿਸਕ ਜਾਂਦੇ ਹਨ${forward ? "" : ` ਅਤੇ ${range(lo2, hi2, true)} ਆ ਜਾਂਦੇ ਹਨ`}।`,
      ));
      let np: number;
      if (forward) {
        const inside = p >= lo && p <= hi;
        np = inside ? (down ? p - 1 : p + 1) : p;
        steps.push(w.l(
          `${w.n(target)} is at place ${p}, ${inside ? "inside" : "outside"} that range, so ${w.n(target)} is now at place ${np} ${f.from(S)}.`,
          `${w.n(target)} स्थान ${p} पर है, जो इस दायरे ${inside ? "में" : "से बाहर"} है, इसलिए अब ${w.n(target)} ${f.from(S)} स्थान ${np} पर है।`,
          `${w.n(target)} ਸਥਾਨ ${p} 'ਤੇ ਹੈ, ਜੋ ਇਸ ਦਾਇਰੇ ${inside ? "ਵਿੱਚ" : "ਤੋਂ ਬਾਹਰ"} ਹੈ, ਇਸ ਲਈ ਹੁਣ ${w.n(target)} ${f.from(S)} ਸਥਾਨ ${np} 'ਤੇ ਹੈ।`,
        ));
      } else {
        const inside = p >= lo2 && p <= hi2;
        np = inside ? (down ? p + 1 : p - 1) : p;
        steps.push(w.l(
          `${w.n(target)} is now at place ${p}, ${inside ? "inside" : "outside"} that range, so ${w.n(target)} was originally at place ${np} ${f.from(S)}.`,
          `${w.n(target)} अब स्थान ${p} पर है, जो इस दायरे ${inside ? "में" : "से बाहर"} है, इसलिए पहले ${w.n(target)} ${f.from(S)} स्थान ${np} पर ${g(target, "था", "थी")}।`,
          `${w.n(target)} ਹੁਣ ਸਥਾਨ ${p} 'ਤੇ ਹੈ, ਜੋ ਇਸ ਦਾਇਰੇ ${inside ? "ਵਿੱਚ" : "ਤੋਂ ਬਾਹਰ"} ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾਂ ${w.n(target)} ${f.from(S)} ਸਥਾਨ ${np} 'ਤੇ ਸੀ।`,
        ));
      }
      const ans = w.convertIf(target, total, np, S, want, steps);
      const moverWho = (tense: "now" | "past") => w.l(
        `${w.n(mover)}, who ${tense === "now" ? "is" : "was"} ${ord("en", m1)} ${f.from(S)}, ${tense === "now" ? "moves" : "moved"} to the ${ord("en", m2)} place ${f.from(S)}.`,
        `${f.from(S)} ${ordObl("hi", m1)} स्थान ${g(mover, "वाला", "वाली")} ${w.n(mover)}, ${f.from(S)} ${ordObl("hi", m2)} स्थान पर ${tense === "now" ? `${g(mover, "चला जाता", "चली जाती")} है` : g(mover, "चला गया", "चली गई")}।`,
        `${f.from(S)} ${ordObl("pa", m1)} ਸਥਾਨ ${g(mover, "ਵਾਲਾ", "ਵਾਲੀ")} ${w.n(mover)}, ${f.from(S)} ${ordObl("pa", m2)} ਸਥਾਨ 'ਤੇ ${tense === "now" ? `${g(mover, "ਚਲਾ ਜਾਂਦਾ", "ਚਲੀ ਜਾਂਦੀ")} ਹੈ` : g(mover, "ਚਲਾ ਗਿਆ", "ਚਲੀ ਗਈ")}।`,
      );
      const stem = forward
        ? `${f.inLineOf(total)} ${w.sentence(f.rankIs(target, known, knownSide))} ${moverWho("now")} ${f.rankQ(target, want, "new")}`
        : `${f.inLineOf(total)} ${moverWho("past")} ${w.l(`After this, ${f.rankIs(target, known, knownSide)}.`, `इसके बाद ${f.rankIs(target, known, knownSide)}।`, `ਇਸ ਤੋਂ ਬਾਅਦ ${f.rankIs(target, known, knownSide)}।`)} ${f.rankQ(target, want, "original")}`;
      return done(stem, ans);
    }
    case "FINAL_RANK_AFTER_MOVEMENT_AND_MEMBERSHIP_CHANGE":
    case "ORIGINAL_RANK_FROM_FINAL_AFTER_MOVEMENT_AND_MEMBERSHIP_CHANGE":
      need(names, 1, srcStem);
      return membership(w, A, ev, steps);
    default:
      throw new Error(`RNK exam layer: no writer for evidence ${ev.kind}`);
  }
}

const num = (n: number): string => (n < 0 ? `−${-n}` : String(n));

function betweenStep(w: Writer, lo: number, hi: number, ans: number, side: Side = "START"): string {
  const f = w.f;
  return w.l(
    `Between places ${lo} and ${hi} ${f.from(side)} there are ${hi} − ${lo} − 1 = ${ans} ${f.unit(ans)}.`,
    `${f.from(side)} स्थान ${lo} और ${hi} के बीच ${hi} − ${lo} − 1 = ${ans} ${f.unit()} हैं।`,
    `${f.from(side)} ਸਥਾਨ ${lo} ਅਤੇ ${hi} ਦੇ ਵਿਚਕਾਰ ${hi} − ${lo} − 1 = ${ans} ${f.unit()} ਹਨ।`,
  );
}

function gapStep(w: Writer, lo: number, hi: number, ans: number): string {
  return w.l(`Difference = ${hi} − ${lo} = ${ans}.`, `अंतर = ${hi} − ${lo} = ${ans}।`, `ਅੰਤਰ = ${hi} − ${lo} = ${ans}।`);
}

function gapQ(w: Writer, a: string, b: string): string {
  return w.l(
    `What is the difference between the ranks of ${w.n(a)} and ${w.n(b)}?`,
    `${w.n(a)} और ${w.n(b)} के स्थानों में कितना अंतर है?`,
    `${w.n(a)} ਅਤੇ ${w.n(b)} ਦੇ ਸਥਾਨਾਂ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`,
  );
}

/** Second person's place from the start when the order is known. */
function placeOfSecond(w: Writer, A: string, B: string, a: number, b: number, dir: Side, steps: string[]): number {
  const f = w.f;
  const k = b + 1;
  const before = dir === "START";
  const pb = before ? a - k : a + k;
  steps.push(w.l(
    `Counted ${f.from("START")}, ${w.n(B)} is ${b} + 1 = ${k} ${k === 1 ? "place" : "places"} ${before ? "before" : "after"} ${w.n(A)}, so ${w.n(B)} is ${a} ${before ? "−" : "+"} ${k} = ${ord("en", pb)}.`,
    `${f.from("START")} गिनने पर ${w.n(B)}, ${w.n(A)} से ${b} + 1 = ${k} स्थान ${before ? "पहले" : "बाद में"} है, इसलिए ${w.n(B)} का स्थान ${a} ${before ? "−" : "+"} ${k} = ${pb} है।`,
    `${f.from("START")} ਗਿਣਨ 'ਤੇ ${w.n(B)}, ${w.n(A)} ਤੋਂ ${b} + 1 = ${k} ਸਥਾਨ ${before ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ"} ਹੈ, ਇਸ ਲਈ ${w.n(B)} ਦਾ ਸਥਾਨ ${a} ${before ? "−" : "+"} ${k} = ${pb} ਹੈ।`,
  ));
  return pb;
}

/** Work out both orders for "A is a-th from start, B is s-th from end, b between". */
function twoCases(w: Writer, A: string, B: string, a: number, s: number, b: number, steps: string[]): { high: number; low?: number } {
  const f = w.f;
  const k = b + 1;
  const high = a + k + s - 1;
  steps.push(w.l(
    `Case 1, ${w.n(B)} after ${w.n(A)} ${f.from("START")}: ${w.n(B)} is ${a} + ${k} = ${ord("en", a + k)}, so total = ${a + k} + ${s} − 1 = ${high}.`,
    `स्थिति 1, ${f.from("START")} ${w.n(B)}, ${w.n(A)} के बाद: ${w.n(B)} का स्थान ${a} + ${k} = ${a + k}, इसलिए कुल = ${a + k} + ${s} − 1 = ${high}।`,
    `ਸਥਿਤੀ 1, ${f.from("START")} ${w.n(B)}, ${w.n(A)} ਤੋਂ ਬਾਅਦ: ${w.n(B)} ਦਾ ਸਥਾਨ ${a} + ${k} = ${a + k}, ਇਸ ਲਈ ਕੁੱਲ = ${a + k} + ${s} − 1 = ${high}।`,
  ));
  const pb = a - k;
  if (pb < 1) {
    steps.push(w.l(
      `Case 2, ${w.n(B)} before ${w.n(A)}: ${w.n(B)} would be at place ${a} − ${k} = ${num(pb)}, which is not possible.`,
      `स्थिति 2, ${w.n(B)}, ${w.n(A)} से पहले: तब ${w.n(B)} का स्थान ${a} − ${k} = ${num(pb)} होगा, जो संभव नहीं है।`,
      `ਸਥਿਤੀ 2, ${w.n(B)}, ${w.n(A)} ਤੋਂ ਪਹਿਲਾਂ: ਤਦ ${w.n(B)} ਦਾ ਸਥਾਨ ${a} − ${k} = ${num(pb)} ਹੋਵੇਗਾ, ਜੋ ਸੰਭਵ ਨਹੀਂ ਹੈ।`,
    ));
    return { high };
  }
  const low = pb + s - 1;
  const aFromEnd = low - a + 1;
  if (aFromEnd < 1) {
    steps.push(w.l(
      `Case 2, ${w.n(B)} before ${w.n(A)}: the total would be ${pb} + ${s} − 1 = ${low}, but ${w.n(A)} is ${ord("en", a)} ${f.from("START")}, so this is not possible.`,
      `स्थिति 2, ${w.n(B)}, ${w.n(A)} से पहले: तब कुल ${pb} + ${s} − 1 = ${low} होगा, पर ${w.n(A)} ${f.from("START")} ${ordObl("hi", a)} स्थान पर है, इसलिए यह संभव नहीं है।`,
      `ਸਥਿਤੀ 2, ${w.n(B)}, ${w.n(A)} ਤੋਂ ਪਹਿਲਾਂ: ਤਦ ਕੁੱਲ ${pb} + ${s} − 1 = ${low} ਹੋਵੇਗਾ, ਪਰ ${w.n(A)} ${f.from("START")} ${ordObl("pa", a)} ਸਥਾਨ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਇਹ ਸੰਭਵ ਨਹੀਂ ਹੈ।`,
    ));
    return { high };
  }
  steps.push(w.l(
    `Case 2, ${w.n(B)} before ${w.n(A)}: ${w.n(B)} is ${a} − ${k} = ${ord("en", pb)}, so total = ${pb} + ${s} − 1 = ${low}.`,
    `स्थिति 2, ${w.n(B)}, ${w.n(A)} से पहले: ${w.n(B)} का स्थान ${a} − ${k} = ${pb}, इसलिए कुल = ${pb} + ${s} − 1 = ${low}।`,
    `ਸਥਿਤੀ 2, ${w.n(B)}, ${w.n(A)} ਤੋਂ ਪਹਿਲਾਂ: ${w.n(B)} ਦਾ ਸਥਾਨ ${a} − ${k} = ${pb}, ਇਸ ਲਈ ਕੁੱਲ = ${pb} + ${s} − 1 = ${low}।`,
  ));
  return { high, low };
}

/** One person's place after (or before) an interchange, in the requested side. */
function swapPlace(w: Writer, total: number, who: string, partner: string, partnerRank: number, partnerSide: Side, want: Side, final: boolean, steps: string[]): number {
  const f = w.f;
  const value = partnerSide === want ? partnerRank : total - partnerRank + 1;
  const conv = partnerSide === want ? "" : w.l(
    `, which is ${total} − ${partnerRank} + 1 = ${ord("en", value)} ${f.from(want)}`,
    `, यानी ${f.from(want)} ${total} − ${partnerRank} + 1 = ${value}`,
    `, ਯਾਨੀ ${f.from(want)} ${total} − ${partnerRank} + 1 = ${value}`,
  );
  steps.push(w.l(
    `${w.n(partner)} ${final ? "was" : "is now"} ${ord("en", partnerRank)} ${f.from(partnerSide)}${conv}. So ${w.n(who)}: ${value}.`,
    `${w.n(partner)} ${final ? "पहले" : "अब"} ${f.from(partnerSide)} ${ordObl("hi", partnerRank)} स्थान पर ${final ? g(partner, "था", "थी") : "है"}${conv}। इसलिए ${w.n(who)}: ${value}।`,
    `${w.n(partner)} ${final ? "ਪਹਿਲਾਂ" : "ਹੁਣ"} ${f.from(partnerSide)} ${ordObl("pa", partnerRank)} ਸਥਾਨ 'ਤੇ ${final ? "ਸੀ" : "ਹੈ"}${conv}। ਇਸ ਲਈ ${w.n(who)}: ${value}।`,
  ));
  return value;
}

function membership(w: Writer, A: string, ev: R, steps: string[]): Solved {
  const f = w.f;
  const forward = ev.kind === "FINAL_RANK_AFTER_MOVEMENT_AND_MEMBERSHIP_CHANGE";
  const T = ev.totalBefore as number;
  const c = ev.membershipCount as number;
  const insert = ev.membershipKind === "INSERT";
  const ms = ev.membershipSide as Side;
  const dir = dirSide(ev.movementDirection);
  const k = ev.movementDistance as number;
  const T2 = insert ? T + c : T - c;
  const want = ev.requestedSide as Side;
  const moveFirst = ev.operationOrder === "MOVE_THEN_CHANGE";

  const memberText = (): string => {
    const one = c === 1;
    if (insert) {
      return w.l(
        `${c} new ${f.unit(c)} ${one ? "joins" : "join"} at ${f.endNoun(ms)}`,
        `${f.endNoun(ms)} पर ${c} ${one ? "नया" : "नए"} ${f.unit()} ${one ? "जुड़ता है" : "जुड़ते हैं"}`,
        `${f.endNoun(ms)} 'ਤੇ ${c} ${one ? "ਨਵਾਂ" : "ਨਵੇਂ"} ${f.unit()} ${one ? "ਜੁੜਦਾ ਹੈ" : "ਜੁੜਦੇ ਹਨ"}`,
      );
    }
    return w.l(
      `${c} ${f.unit(c)} ${one ? "leaves" : "leave"} from ${f.endNoun(ms)}`,
      `${f.endNoun(ms)} से ${c} ${f.unit()} ${one ? "चला जाता है" : "चले जाते हैं"}`,
      `${f.endNoun(ms)} ਤੋਂ ${c} ${f.unit()} ${one ? "ਚਲਾ ਜਾਂਦਾ ਹੈ" : "ਚਲੇ ਜਾਂਦੇ ਹਨ"}`,
    );
  };
  const memberEffect = (p: number, undo: boolean): number => {
    // Work counted from START. Joining or leaving at START shifts everyone; at END it does not.
    const shift = ms === "START" ? (insert ? c : -c) : 0;
    const np = undo ? p - shift : p + shift;
    steps.push(ms === "START"
      ? w.l(
        `${undo ? "Undo the change at" : "The change at"} ${f.endNoun("START")}: counted ${f.from("START")}, the rank goes from ${p} to ${p} ${np > p ? "+" : "−"} ${c} = ${np}.`,
        `${f.endNoun("START")} पर हुए बदलाव ${undo ? "को उलटने पर" : "से"}: ${f.from("START")} गिनने पर स्थान ${p} से ${p} ${np > p ? "+" : "−"} ${c} = ${np} हो जाता है।`,
        `${f.endNoun("START")} 'ਤੇ ਹੋਏ ਬਦਲਾਅ ${undo ? "ਨੂੰ ਉਲਟਾਉਣ 'ਤੇ" : "ਨਾਲ"}: ${f.from("START")} ਗਿਣਨ 'ਤੇ ਸਥਾਨ ${p} ਤੋਂ ${p} ${np > p ? "+" : "−"} ${c} = ${np} ਹੋ ਜਾਂਦਾ ਹੈ।`,
      )
      : w.l(
        `The change at ${f.endNoun("END")} does not change the rank counted ${f.from("START")}: it stays ${p}.`,
        `${f.endNoun("END")} पर हुए बदलाव से ${f.from("START")} गिना गया स्थान नहीं बदलता: यह ${p} ही रहता है।`,
        `${f.endNoun("END")} 'ਤੇ ਹੋਏ ਬਦਲਾਅ ਨਾਲ ${f.from("START")} ਗਿਣਿਆ ਸਥਾਨ ਨਹੀਂ ਬਦਲਦਾ: ਇਹ ${p} ਹੀ ਰਹਿੰਦਾ ਹੈ।`,
      ));
    return np;
  };
  const moveEffect = (p: number, undo: boolean): number => {
    const delta = dir === "START" ? -k : k;
    const np = undo ? p - delta : p + delta;
    steps.push(undo
      ? w.l(
        `Undo the move: counted ${f.from("START")}, the rank goes from ${p} to ${p} ${np > p ? "+" : "−"} ${k} = ${np}.`,
        `बदलाव को उलटें: ${f.from("START")} गिनने पर स्थान ${p} से ${p} ${np > p ? "+" : "−"} ${k} = ${np} हो जाता है।`,
        `ਬਦਲਾਅ ਨੂੰ ਉਲਟਾਓ: ${f.from("START")} ਗਿਣਨ 'ਤੇ ਸਥਾਨ ${p} ਤੋਂ ${p} ${np > p ? "+" : "−"} ${k} = ${np} ਹੋ ਜਾਂਦਾ ਹੈ।`,
      )
      : f.moveEffect("START", dir, k, p));
    return np;
  };
  const totalLine = w.l(
    `The ${f.line()} now has ${T} ${insert ? "+" : "−"} ${c} = ${T2} ${f.unit(T2)}.`,
    `अब ${f.line()} में ${T} ${insert ? "+" : "−"} ${c} = ${T2} ${f.unit()} हैं।`,
    `ਹੁਣ ${f.line()} ਵਿੱਚ ${T} ${insert ? "+" : "−"} ${c} = ${T2} ${f.unit()} ਹਨ।`,
  );
  const order = moveFirst
    ? w.l(`First, ${f.moves(A, dir, k)}; then ${memberText()}.`, `पहले ${f.moves(A, dir, k)}, फिर ${memberText()}।`, `ਪਹਿਲਾਂ ${f.moves(A, dir, k)}, ਫਿਰ ${memberText()}।`)
    : w.l(`First, ${memberText()}; then ${f.moves(A, dir, k)}.`, `पहले ${memberText()}, फिर ${f.moves(A, dir, k)}।`, `ਪਹਿਲਾਂ ${memberText()}, ਫਿਰ ${f.moves(A, dir, k)}।`);
  const opening = w.l(
    `There are ${T} ${f.unit(T)} in a ${f.line()} at first.`,
    `शुरू में एक ${f.line()} में ${T} ${f.unit()} हैं।`,
    `ਸ਼ੁਰੂ ਵਿੱਚ ਇੱਕ ${f.line()} ਵਿੱਚ ${T} ${f.unit()} ਹਨ।`,
  );

  if (forward) {
    let p = w.convertIf(A, T, ev.originalRank as number, ev.originalSide as Side, "START", steps);
    if (moveFirst) { p = moveEffect(p, false); p = memberEffect(p, false); } else { p = memberEffect(p, false); p = moveEffect(p, false); }
    steps.push(totalLine);
    const ans = w.convertIf(A, T2, p, "START", want, steps);
    return {
      stem: `${opening} ${w.sentence(f.rankIs(A, ev.originalRank, ev.originalSide))} ${order} ${f.rankQ(A, want, "final")}`,
      steps,
      key: String(ans),
    };
  }
  steps.push(totalLine);
  let p = w.convertIf(A, T2, ev.finalRank as number, ev.finalSide as Side, "START", steps);
  if (moveFirst) { p = memberEffect(p, true); p = moveEffect(p, true); } else { p = moveEffect(p, true); p = memberEffect(p, true); }
  const ans = w.convertIf(A, T, p, "START", want, steps);
  const after = w.l(
    `After both changes, ${f.rankIs(A, ev.finalRank, ev.finalSide)}.`,
    `दोनों बदलावों के बाद ${f.rankIs(A, ev.finalRank, ev.finalSide)}।`,
    `ਦੋਵੇਂ ਬਦਲਾਵਾਂ ਤੋਂ ਬਾਅਦ ${f.rankIs(A, ev.finalRank, ev.finalSide)}।`,
  );
  return { stem: `${opening} ${order} ${after} ${f.rankQ(A, want, "original")}`, steps, key: String(ans) };
}
