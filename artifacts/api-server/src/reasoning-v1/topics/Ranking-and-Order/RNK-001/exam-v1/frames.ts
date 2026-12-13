// RNK-001 exam layer v1: how a line of people is described in each language.
// A frame turns "position 8 counted from the START side" into natural wording for a
// queue, a row, a merit list or a race finishing order.
import { g, nm, ord, ordObl, t, type Lang, type Side } from "./lang";

export type FrameKind = "QUEUE" | "ROW" | "MERIT" | "RACE";

export function detectFrame(stem: string): FrameKind {
  if (/\brace\b|\brunners?\b/i.test(stem)) return "RACE";
  if (/merit list|candidates?|\btop\b|\bbottom\b/i.test(stem)) return "MERIT";
  if (/\bqueue\b|\bfront\b|\bback\b|\bahead\b|\bbehind\b/i.test(stem)) return "QUEUE";
  if (/\brow\b|\bleft\b|\bright\b/i.test(stem)) return "ROW";
  throw new Error(`RNK exam layer: cannot tell the setting of "${stem}"`);
}

export const other = (side: Side): Side => (side === "START" ? "END" : "START");

export class Frame {
  constructor(readonly kind: FrameKind, readonly lang: Lang) {}

  private l(en: string, hi: string, pa: string): string {
    return t(this.lang, en, hi, pa);
  }

  /** person / people, candidate(s), runner(s). */
  unit(n = 2): string {
    const one = n === 1;
    switch (this.kind) {
      case "MERIT": return this.l(one ? "candidate" : "candidates", "अभ्यर्थी", "ਉਮੀਦਵਾਰ");
      case "RACE": return this.l(one ? "runner" : "runners", "धावक", "ਦੌੜਾਕ");
      default: return this.l(one ? "person" : "people", "व्यक्ति", "ਵਿਅਕਤੀ");
    }
  }

  /** Plural oblique: "of 54 people" → "54 व्यक्तियों". */
  unitObl(): string {
    switch (this.kind) {
      case "MERIT": return this.l("candidates", "अभ्यर्थियों", "ਉਮੀਦਵਾਰਾਂ");
      case "RACE": return this.l("runners", "धावकों", "ਦੌੜਾਕਾਂ");
      default: return this.l("people", "व्यक्तियों", "ਵਿਅਕਤੀਆਂ");
    }
  }

  line(): string {
    switch (this.kind) {
      case "QUEUE": return this.l("queue", "कतार", "ਕਤਾਰ");
      case "ROW": return this.l("row", "पंक्ति", "ਪੰਕਤੀ");
      case "MERIT": return this.l("merit list", "योग्यता सूची", "ਯੋਗਤਾ ਸੂਚੀ");
      case "RACE": return this.l("race", "दौड़", "ਦੌੜ");
    }
  }

  /** "There are 54 people in a queue." */
  hasTotal(total: number): string {
    return this.l(
      `There are ${total} ${this.unit(total)} in a ${this.line()}.`,
      `एक ${this.line()} में ${total} ${this.unit()} हैं।`,
      `ਇੱਕ ${this.line()} ਵਿੱਚ ${total} ${this.unit()} ਹਨ।`,
    );
  }

  /** "in a queue of 54 people" as an opening phrase. */
  inLineOf(total: number): string {
    return this.l(
      `In a ${this.line()} of ${total} ${this.unit(total)},`,
      `${total} ${this.unitObl()} की एक ${this.line()} में`,
      `${total} ${this.unitObl()} ਦੀ ਇੱਕ ${this.line()} ਵਿੱਚ`,
    );
  }

  /** "from the front" / "आगे से" / "ਅੱਗੇ ਤੋਂ". */
  from(side: Side): string {
    const s = side === "START";
    switch (this.kind) {
      case "QUEUE": return this.l(s ? "from the front" : "from the back", s ? "आगे से" : "पीछे से", s ? "ਅੱਗੇ ਤੋਂ" : "ਪਿੱਛੇ ਤੋਂ");
      case "ROW": return this.l(s ? "from the left" : "from the right", s ? "बाएँ से" : "दाएँ से", s ? "ਖੱਬੇ ਤੋਂ" : "ਸੱਜੇ ਤੋਂ");
      case "MERIT": return this.l(s ? "from the top" : "from the bottom", s ? "ऊपर से" : "नीचे से", s ? "ਉੱਪਰ ਤੋਂ" : "ਹੇਠਾਂ ਤੋਂ");
      case "RACE": return this.l(s ? "from the first" : "from the last", s ? "शुरू से" : "अंत से", s ? "ਸ਼ੁਰੂ ਤੋਂ" : "ਅੰਤ ਤੋਂ");
    }
  }

  /** "Jaspreet is 8th from the back" (no full stop). */
  rankIs(name: string, rank: number, side: Side): string {
    const x = nm(this.lang, name);
    return this.l(
      `${x} is ${ord("en", rank)} ${this.from(side)}`,
      `${x} ${this.from(side)} ${ordObl("hi", rank)} स्थान पर है`,
      `${x} ${this.from(side)} ${ordObl("pa", rank)} ਸਥਾਨ 'ਤੇ ਹੈ`,
    );
  }

  /** Rank phrase without a subject: "8th from the back". */
  rankPhrase(rank: number, side: Side): string {
    return this.l(
      `${ord("en", rank)} ${this.from(side)}`,
      `${this.from(side)} ${ordObl("hi", rank)} स्थान`,
      `${this.from(side)} ${ordObl("pa", rank)} ਸਥਾਨ`,
    );
  }

  /** "What is Jaspreet's rank from the front?" */
  rankQ(name: string, side: Side, adjective: "" | "new" | "original" | "final" = ""): string {
    const x = nm(this.lang, name);
    const enAdj = adjective ? `${adjective} ` : "";
    const hiAdj = { "": "", new: "नया ", original: "मूल ", final: "अंतिम " }[adjective];
    const paAdj = { "": "", new: "ਨਵਾਂ ", original: "ਮੂਲ ", final: "ਅੰਤਿਮ " }[adjective];
    const tense = adjective === "original";
    return this.l(
      `What ${tense ? "was" : "is"} ${x}'s ${enAdj}rank ${this.from(side)}?`,
      `${this.from(side)} ${x} का ${hiAdj}स्थान क्या ${tense ? "था" : "है"}?`,
      `${this.from(side)} ${x} ਦਾ ${paAdj}ਸਥਾਨ ਕੀ ${tense ? "ਸੀ" : "ਹੈ"}?`,
    );
  }

  /** Where others stand relative to a person: "ahead of X" / "X के आगे". */
  rel(name: string, side: Side): string {
    const x = nm(this.lang, name);
    const s = side === "START";
    switch (this.kind) {
      case "QUEUE": return this.l(s ? `ahead of ${x}` : `behind ${x}`, s ? `${x} के आगे` : `${x} के पीछे`, s ? `${x} ਦੇ ਅੱਗੇ` : `${x} ਦੇ ਪਿੱਛੇ`);
      case "ROW": return this.l(s ? `to the left of ${x}` : `to the right of ${x}`, s ? `${x} के बाईं ओर` : `${x} के दाईं ओर`, s ? `${x} ਦੇ ਖੱਬੇ ਪਾਸੇ` : `${x} ਦੇ ਸੱਜੇ ਪਾਸੇ`);
      case "MERIT": return this.l(s ? `above ${x}` : `below ${x}`, s ? `${x} से ऊपर` : `${x} से नीचे`, s ? `${x} ਤੋਂ ਉੱਪਰ` : `${x} ਤੋਂ ਹੇਠਾਂ`);
      case "RACE": return this.l(s ? `ahead of ${x}` : `behind ${x}`, s ? `${x} से आगे` : `${x} से पीछे`, s ? `${x} ਤੋਂ ਅੱਗੇ` : `${x} ਤੋਂ ਪਿੱਛੇ`);
    }
  }

  private standing(): boolean {
    return this.kind === "QUEUE" || this.kind === "ROW";
  }

  private enVerb(n: number): string {
    if (this.kind === "MERIT") return n === 1 ? "is ranked" : "are ranked";
    if (this.kind === "RACE") return "finished";
    return n === 1 ? "is standing" : "are standing";
  }

  /** "15 people are standing ahead of X." / "No one is standing ahead of X." */
  countIs(n: number, name: string, side: Side): string {
    const rel = this.rel(name, side);
    if (this.lang === "en") {
      if (n === 0) return this.kind === "MERIT" ? `No candidate is ranked ${rel}.` : this.kind === "RACE" ? `No runner finished ${rel}.` : `No one is standing ${rel}.`;
      if (n === 1) return `One ${this.unit(1)} ${this.enVerb(1)} ${rel}.`;
      return `${n} ${this.unit(n)} ${this.enVerb(n)} ${rel}.`;
    }
    if (this.lang === "hi") {
      const st = this.standing();
      if (n === 0) return `${rel} कोई ${this.unit()} ${st ? "खड़ा " : ""}नहीं है।`;
      if (n === 1) return `${rel} 1 ${this.unit()} ${st ? "खड़ा " : ""}है।`;
      return `${rel} ${n} ${this.unit()} ${st ? "खड़े " : ""}हैं।`;
    }
    const st = this.standing();
    if (n === 0) return `${rel} ਕੋਈ ${this.unit()} ${st ? "ਖੜ੍ਹਾ " : ""}ਨਹੀਂ ਹੈ।`;
    if (n === 1) return `${rel} 1 ${this.unit()} ${st ? "ਖੜ੍ਹਾ " : ""}ਹੈ।`;
    return `${rel} ${n} ${this.unit()} ${st ? "ਖੜ੍ਹੇ " : ""}ਹਨ।`;
  }

  /** "How many people are standing ahead of X?" */
  countQ(name: string, side: Side): string {
    const rel = this.rel(name, side);
    const st = this.standing();
    return this.l(
      `How many ${this.unit()} ${this.enVerb(2)} ${rel}?`,
      `${rel} कितने ${this.unit()} ${st ? "खड़े " : ""}हैं?`,
      `${rel} ਕਿੰਨੇ ${this.unit()} ${st ? "ਖੜ੍ਹੇ " : ""}ਹਨ?`,
    );
  }

  /** "How many people are in the queue?" */
  totalQ(adjective: "" | "minimum" | "maximum" = ""): string {
    if (adjective) {
      return this.l(
        `What is the ${adjective} possible number of ${this.unit()} in the ${this.line()}?`,
        `${this.line()} में ${this.unitObl()} की ${adjective === "minimum" ? "न्यूनतम" : "अधिकतम"} संभव संख्या क्या है?`,
        `${this.line()} ਵਿੱਚ ${this.unitObl()} ਦੀ ${adjective === "minimum" ? "ਘੱਟੋ-ਘੱਟ" : "ਵੱਧ ਤੋਂ ਵੱਧ"} ਸੰਭਵ ਗਿਣਤੀ ਕੀ ਹੈ?`,
      );
    }
    return this.l(
      `How many ${this.unit()} are there in the ${this.line()}?`,
      `${this.line()} में कितने ${this.unit()} हैं?`,
      `${this.line()} ਵਿੱਚ ਕਿੰਨੇ ${this.unit()} ਹਨ?`,
    );
  }

  /** "people between X and Y" count question. */
  betweenQ(a: string, b: string): string {
    const x = nm(this.lang, a);
    const y = nm(this.lang, b);
    return this.l(
      `How many ${this.unit()} are there between ${x} and ${y}?`,
      `${x} और ${y} के बीच कितने ${this.unit()} हैं?`,
      `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ${this.unit()} ਹਨ?`,
    );
  }

  /** "with 15 people between them" / "with no one between them". */
  betweenClause(n: number): string {
    if (n === 0) return this.l("with no one between them", "दोनों के बीच कोई नहीं है", "ਦੋਹਾਂ ਦੇ ਵਿਚਕਾਰ ਕੋਈ ਨਹੀਂ ਹੈ");
    return this.l(
      `with ${n === 1 ? "one" : n} ${this.unit(n)} between them`,
      `दोनों के बीच ${n} ${this.unit()} ${n === 1 ? "है" : "हैं"}`,
      `ਦੋਹਾਂ ਦੇ ਵਿਚਕਾਰ ${n} ${this.unit()} ${n === 1 ? "ਹੈ" : "ਹਨ"}`,
    );
  }

  /** End of the line as a noun: "the front" / "आगे वाले सिरे" (oblique) / "ਅਗਲੇ ਸਿਰੇ". */
  endNoun(side: Side): string {
    const s = side === "START";
    switch (this.kind) {
      case "QUEUE": return this.l(s ? "the front" : "the back", s ? "आगे वाले सिरे" : "पीछे वाले सिरे", s ? "ਅਗਲੇ ਸਿਰੇ" : "ਪਿਛਲੇ ਸਿਰੇ");
      case "ROW": return this.l(s ? "the left end" : "the right end", s ? "बाएँ सिरे" : "दाएँ सिरे", s ? "ਖੱਬੇ ਸਿਰੇ" : "ਸੱਜੇ ਸਿਰੇ");
      case "MERIT": return this.l(s ? "the top" : "the bottom", s ? "सूची के ऊपरी सिरे" : "सूची के निचले सिरे", s ? "ਸੂਚੀ ਦੇ ਉੱਪਰਲੇ ਸਿਰੇ" : "ਸੂਚੀ ਦੇ ਹੇਠਲੇ ਸਿਰੇ");
      case "RACE": return this.l(s ? "the first place" : "the last place", s ? "पहले स्थान" : "अंतिम स्थान", s ? "ਪਹਿਲੇ ਸਥਾਨ" : "ਆਖ਼ਰੀ ਸਥਾਨ");
    }
  }

  nearerQ(side: Side): string {
    return this.l(
      `Who is nearer ${this.endNoun(side)}?`,
      `${this.endNoun(side)} के अधिक निकट कौन है?`,
      `${this.endNoun(side)} ਦੇ ਵੱਧ ਨੇੜੇ ਕੌਣ ਹੈ?`,
    );
  }

  nearerIs(name: string, side: Side): string {
    const x = nm(this.lang, name);
    return this.l(
      `${x} is nearer ${this.endNoun(side)}`,
      `${x} ${this.endNoun(side)} के अधिक निकट है`,
      `${x} ${this.endNoun(side)} ਦੇ ਵੱਧ ਨੇੜੇ ਹੈ`,
    );
  }

  /** A person moves d places toward one end: "X moves 3 places forward". Present tense, no full stop. */
  moves(name: string, toward: Side, d: number): string {
    const x = nm(this.lang, name);
    const s = toward === "START";
    const pl = d === 1 ? "place" : "places";
    switch (this.kind) {
      case "QUEUE": return this.l(
        `${x} moves ${d} ${pl} ${s ? "forward" : "back"}`,
        `${x} ${d} स्थान ${s ? "आगे" : "पीछे"} ${g(name, "खिसकता", "खिसकती")} है`,
        `${x} ${d} ਸਥਾਨ ${s ? "ਅੱਗੇ" : "ਪਿੱਛੇ"} ${g(name, "ਖਿਸਕਦਾ", "ਖਿਸਕਦੀ")} ਹੈ`);
      case "ROW": return this.l(
        `${x} moves ${d} ${pl} to the ${s ? "left" : "right"}`,
        `${x} ${d} स्थान ${s ? "बाईं" : "दाईं"} ओर ${g(name, "खिसकता", "खिसकती")} है`,
        `${x} ${d} ਸਥਾਨ ${s ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਪਾਸੇ ${g(name, "ਖਿਸਕਦਾ", "ਖਿਸਕਦੀ")} ਹੈ`);
      case "MERIT": return this.l(
        `${x} moves ${d} ${pl} ${s ? "up" : "down"}`,
        `${x} ${d} स्थान ${s ? "ऊपर" : "नीचे"} ${s ? g(name, "आता", "आती") : g(name, "जाता", "जाती")} है`,
        `${x} ${d} ਸਥਾਨ ${s ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ${s ? g(name, "ਆਉਂਦਾ", "ਆਉਂਦੀ") : g(name, "ਜਾਂਦਾ", "ਜਾਂਦੀ")} ਹੈ`);
      case "RACE": return this.l(
        s ? `${x} overtakes ${d} ${d === 1 ? "runner" : "runners"}` : `${x} falls back by ${d} ${pl}`,
        s ? `${x} ${d} ${d === 1 ? "धावक" : "धावकों"} से आगे ${g(name, "निकलता", "निकलती")} है` : `${x} ${d} स्थान पीछे ${g(name, "खिसकता", "खिसकती")} है`,
        s ? `${x} ${d} ${d === 1 ? "ਦੌੜਾਕ" : "ਦੌੜਾਕਾਂ"} ਤੋਂ ਅੱਗੇ ${g(name, "ਨਿਕਲਦਾ", "ਨਿਕਲਦੀ")} ਹੈ` : `${x} ${d} ਸਥਾਨ ਪਿੱਛੇ ${g(name, "ਖਿਸਕਦਾ", "ਖਿਸਕਦੀ")} ਹੈ`);
    }
  }

  /** Arithmetic of one move, counted from side W: a move toward W lowers the rank. */
  moveEffect(w: Side, toward: Side, d: number, from: number): string {
    const down = toward === w;
    const to = down ? from - d : from + d;
    return this.l(
      `Counted ${this.from(w)}, the rank changes from ${from} to ${from} ${down ? "−" : "+"} ${d} = ${to}.`,
      `${this.from(w)} गिनने पर स्थान ${from} से बदलकर ${from} ${down ? "−" : "+"} ${d} = ${to} हो जाता है।`,
      `${this.from(w)} ਗਿਣਨ 'ਤੇ ਸਥਾਨ ${from} ਤੋਂ ਬਦਲ ਕੇ ${from} ${down ? "−" : "+"} ${d} = ${to} ਹੋ ਜਾਂਦਾ ਹੈ।`,
    );
  }

  /** "Counted from the back, X is 54 − 47 + 1 = 8th." */
  convert(name: string, total: number, pos: number, toSide: Side, fromSide: Side): string {
    const x = nm(this.lang, name);
    const r = total - pos + 1;
    return this.l(
      `${x} is ${ord("en", pos)} ${this.from(fromSide)}, so ${this.from(toSide)} ${x} is ${total} − ${pos} + 1 = ${ord("en", r)}.`,
      `${x} ${this.from(fromSide)} ${ordObl("hi", pos)} स्थान पर है, इसलिए ${this.from(toSide)} ${x} का स्थान ${total} − ${pos} + 1 = ${r} है।`,
      `${x} ${this.from(fromSide)} ${ordObl("pa", pos)} ਸਥਾਨ 'ਤੇ ਹੈ, ਇਸ ਲਈ ${this.from(toSide)} ${x} ਦਾ ਸਥਾਨ ${total} − ${pos} + 1 = ${r} ਹੈ।`,
    );
  }

  /** Rule used for opposite-end conversions. */
  ruleBothEnds(): string {
    return this.l(
      `Rank ${this.from("START")} + rank ${this.from("END")} = total + 1, because the person is counted from both ends.`,
      `${this.from("START")} स्थान + ${this.from("END")} स्थान = कुल + 1, क्योंकि दोनों ओर से गिनने पर वह व्यक्ति दो बार गिना जाता है।`,
      `${this.from("START")} ਸਥਾਨ + ${this.from("END")} ਸਥਾਨ = ਕੁੱਲ + 1, ਕਿਉਂਕਿ ਦੋਹਾਂ ਪਾਸਿਆਂ ਤੋਂ ਗਿਣਨ 'ਤੇ ਉਹ ਵਿਅਕਤੀ ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।`,
    );
  }
}
