// RNK-001 exam layer v1: CP-004 (one ranking built from pairwise comparisons).
import type { Built } from "./built";
import { Ctx, strictKindFromStem } from "./ctx";
import { cannotBeDetermined, g, namesIn, type Lang, type R } from "./lang";
import { Order, type Cmp } from "./order";

/** The printed statements, kept in the direction the frozen stem gave them. */
function readClues(src: R): Cmp[] {
  const lines = String(src.stem)
    .split("\n")
    .filter((s) => s.startsWith("- "));
  const clues: R[] = src.displayedEvidence.clues;
  return clues.map((c, i) => {
    const first = namesIn(lines[i] ?? "")[0];
    return first === c.lower ? { a: c.lower, b: c.higher, rel: "LT" } : { a: c.higher, b: c.lower, rel: "GT" };
  });
}

function lastLine(src: R): string {
  return String(src.stem).trim().split("\n").at(-1) ?? "";
}

export function solveCp004(src: R, lang: Lang): Built {
  const ev = src.displayedEvidence;
  const ents: string[] = ev.entities;
  const cmps = readClues(src);
  const o = new Order(ents, cmps);
  const c = new Ctx(strictKindFromStem(src.stem), lang);
  const l = c.l.bind(c);
  const dot = c.dot;
  const q = ev.query;
  const last = lastLine(src);
  const optionKeys: string[] = src.options.map((op: R) => String(op.answerKey));

  const head = [c.intro(ents.length), "", ...cmps.map((x) => `- ${c.clue(x)}`), ""].join("\n");
  const steps: string[] = [c.signNote()];
  const full = (): string[] => o.fixedGroups().map((gr) => gr[0]);
  const fullStep = (): string => {
    const order = full();
    const ch = order.flatMap((p, i) => (i ? [">", p] : [p]));
    if (c.raceLike) {
      return l(
        `Joining the statements gives one finishing order, first to last: ${c.chain(ch)}.`,
        `सभी कथनों को जोड़ने पर पहले से अंतिम तक एक ही क्रम बनता है: ${c.chain(ch)}।`,
        `ਸਾਰੇ ਕਥਨਾਂ ਨੂੰ ਜੋੜਨ 'ਤੇ ਪਹਿਲੇ ਤੋਂ ਆਖਰੀ ਤੱਕ ਇੱਕੋ ਕ੍ਰਮ ਬਣਦਾ ਹੈ: ${c.chain(ch)}।`,
      );
    }
    return l(
      `Joining the statements gives one order from the top: ${c.chain(ch)}.`,
      `सभी कथनों को जोड़ने पर ऊपर से एक ही क्रम बनता है: ${c.chain(ch)}।`,
      `ਸਾਰੇ ਕਥਨਾਂ ਨੂੰ ਜੋੜਨ 'ਤੇ ਉੱਪਰੋਂ ਇੱਕੋ ਕ੍ਰਮ ਬਣਦਾ ਹੈ: ${c.chain(ch)}।`,
    );
  };
  const n = c.n.bind(c);
  let question: string;
  let key: string;
  let render: (k: string) => string = (k) => n(k);

  switch (q.kind) {
    case "HIGHEST_ENTITY":
    case "LOWEST_ENTITY": {
      const top = q.kind === "HIGHEST_ENTITY";
      const order = full();
      key = top ? order[0] : order[order.length - 1];
      question = c.whoEnd(top);
      steps.push(fullStep(), `${c.isEnd(key, top)}${dot}`);
      break;
    }
    case "ENTITY_AT_EXACT_RANK": {
      const order = full();
      const m = /(\d+)(?:st|nd|rd|th)? from the bottom/.exec(last);
      const fromBottom = Boolean(m);
      const shown = m ? Number(m[1]) : Number(/(\d+)/.exec(last)?.[1]);
      const fromTop = fromBottom ? order.length + 1 - shown : shown;
      if (fromTop !== q.rankFromTop) throw new Error("CP-004: printed place does not match the query");
      key = order[fromTop - 1];
      question = c.whoAt(shown, fromBottom);
      steps.push(fullStep(), `${c.isAt(key, shown, fromBottom)}${dot}`);
      break;
    }
    case "MIDDLE_ENTITY": {
      const order = full();
      if (order.length % 2 === 0) throw new Error("CP-004: no single middle place");
      const mid = (order.length + 1) / 2;
      key = order[mid - 1];
      question = l("Who is exactly in the middle?", "ठीक बीच में कौन है?", "ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਕੌਣ ਹੈ?");
      steps.push(
        fullStep(),
        l(
          `With ${order.length} people, the middle place is (${order.length} + 1) ÷ 2 = ${mid}.`,
          `${order.length} व्यक्तियों में बीच का स्थान (${order.length} + 1) ÷ 2 = ${mid} है।`,
          `${order.length} ਵਿਅਕਤੀਆਂ ਵਿੱਚ ਵਿਚਕਾਰਲਾ ਸਥਾਨ (${order.length} + 1) ÷ 2 = ${mid} ਹੈ।`,
        ),
        `${c.isAt(key, mid)}${dot}`,
      );
      break;
    }
    case "RANK_OF_NAMED_ENTITY": {
      const order = full();
      const fromBottom = /from the bottom/.test(last);
      const top = order.indexOf(q.target) + 1;
      const r = fromBottom ? order.length + 1 - top : top;
      key = String(r);
      question = c.placeOf(q.target, fromBottom);
      render = (k) => c.ordinal(Number(k));
      if (fromBottom) {
        const x = n(q.target);
        const sideName = c.raceLike ? l("from the last", "अंत से", "ਅਖੀਰ ਤੋਂ") : l("from the bottom", "नीचे से", "ਹੇਠਾਂ ਤੋਂ");
        steps.push(
          fullStep(),
          l(
            `${c.isAt(q.target, top)}, so ${x}'s place ${sideName} = ${order.length} + 1 − ${top} = ${r}.`,
            `${c.isAt(q.target, top)}, इसलिए ${sideName} ${x} का स्थान = ${order.length} + 1 − ${top} = ${r}।`,
            `${c.isAt(q.target, top)}, ਇਸ ਲਈ ${sideName} ${x} ਦਾ ਸਥਾਨ = ${order.length} + 1 − ${top} = ${r}।`,
          ),
        );
      } else {
        steps.push(fullStep(), `${c.isAt(q.target, r)}${dot}`);
      }
      break;
    }
    case "COMPLETE_ORDER": {
      const order = full();
      const up = /lowest to highest/.test(last);
      const asked = up ? [...order].reverse() : order;
      key = asked.join("|");
      question = c.raceLike
        ? up
          ? l("Which option gives the finishing order from last to first?", "किस विकल्प में अंतिम से पहले तक का सही क्रम है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਆਖਰੀ ਤੋਂ ਪਹਿਲੇ ਤੱਕ ਦਾ ਸਹੀ ਕ੍ਰਮ ਹੈ?")
          : l("Which option gives the finishing order from first to last?", "किस विकल्प में पहले से अंतिम तक का सही क्रम है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਪਹਿਲੇ ਤੋਂ ਆਖਰੀ ਤੱਕ ਦਾ ਸਹੀ ਕ੍ਰਮ ਹੈ?")
        : up
          ? l("Which option gives the correct order from bottom to top?", "किस विकल्प में नीचे से ऊपर तक का सही क्रम है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਹੇਠਾਂ ਤੋਂ ਉੱਪਰ ਤੱਕ ਦਾ ਸਹੀ ਕ੍ਰਮ ਹੈ?")
          : l("Which option gives the correct order from top to bottom?", "किस विकल्प में ऊपर से नीचे तक का सही क्रम है?", "ਕਿਸ ਵਿਕਲਪ ਵਿੱਚ ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ ਤੱਕ ਦਾ ਸਹੀ ਕ੍ਰਮ ਹੈ?");
      render = (k) => k.split("|").map(n).join(", ");
      steps.push(fullStep());
      if (up) {
        steps.push(
          l(
            `Read it from the other end: ${asked.map(n).join(", ")}.`,
            `इसे दूसरे सिरे से पढ़ें: ${asked.map(n).join(", ")}।`,
            `ਇਸ ਨੂੰ ਦੂਜੇ ਸਿਰੇ ਤੋਂ ਪੜ੍ਹੋ: ${asked.map(n).join(", ")}।`,
          ),
        );
      }
      break;
    }
    case "RELATIVE_ORDER_OF_PAIR": {
      const { first: x, second: y } = q;
      const gapType = String(src.prototypeId).includes("EXACT-RANK-DIFFERENCE");
      const hi = o.forcedAbove(x, y) ? x : o.forcedAbove(y, x) ? y : null;
      const lo = hi === x ? y : x;
      if (!gapType) {
        key = hi ? `${hi}>${lo}` : `UNDETERMINED:${x}:${y}`;
        question = c.raceLike
          ? l(`Who finished ahead, ${n(x)} or ${n(y)}?`, `${n(x)} और ${n(y)} में से कौन आगे रहा?`, `${n(x)} ਅਤੇ ${n(y)} ਵਿੱਚੋਂ ਕੌਣ ਅੱਗੇ ਰਿਹਾ?`)
          : l(`Who is placed higher, ${n(x)} or ${n(y)}?`, `${n(x)} और ${n(y)} में से किसका स्थान ऊपर है?`, `${n(x)} ਅਤੇ ${n(y)} ਵਿੱਚੋਂ ਕਿਸ ਦਾ ਸਥਾਨ ਉੱਪਰ ਹੈ?`);
        render = (k) => {
          if (k.startsWith("SAME:")) return c.equalShort(x, y);
          if (k.startsWith("UNDETERMINED:")) return cannotBeDetermined(lang);
          const [a, b] = k.split(">");
          return c.above(a, b);
        };
        if (hi) {
          const ch = o.chain(hi, lo)!;
          steps.push(
            l(`From the statements: ${c.chain(ch)}.`, `कथनों से: ${c.chain(ch)}।`, `ਕਥਨਾਂ ਤੋਂ: ${c.chain(ch)}।`),
            `${l("So ", "इसलिए ", "ਇਸ ਲਈ ")}${c.above(hi, lo)}${dot}`,
          );
        } else {
          steps.push(
            l(
              `No chain of statements links ${n(x)} and ${n(y)}, so either could be higher.`,
              `कोई भी कथन-श्रृंखला ${n(x)} और ${n(y)} को नहीं जोड़ती, इसलिए दोनों में से कोई भी ऊपर हो सकता है।`,
              `ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(x)} ਅਤੇ ${n(y)} ਨੂੰ ਨਹੀਂ ਜੋੜਦੀ, ਇਸ ਲਈ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਉੱਪਰ ਹੋ ਸਕਦਾ ਹੈ।`,
            ),
          );
        }
        break;
      }
      if (!hi) throw new Error("CP-004: the pair is not ordered");
      const exts = o.extensions();
      const gaps = new Set(exts.map((e) => o.placeIn(e, lo) - o.placeIn(e, hi)));
      if (gaps.size !== 1) throw new Error("CP-004: the gap is not fixed");
      const d = [...gaps][0];
      const ph = o.placeIn(exts[0], hi);
      const pl = o.placeIn(exts[0], lo);
      key = `${hi}>${lo}`;
      const gapLabel = (a: string, b: string, k: number): string =>
        c.raceLike
          ? l(
              `${n(a)} finished ${k} ${k === 1 ? "place" : "places"} ahead of ${n(b)}`,
              `${n(a)}, ${n(b)} से ${k} स्थान आगे ${g(a, "रहा", "रही")}`,
              `${n(a)}, ${n(b)} ਤੋਂ ${k} ਸਥਾਨ ਅੱਗੇ ${g(a, "ਰਿਹਾ", "ਰਹੀ")}`,
            )
          : l(
              `${n(a)} is ${k} ${k === 1 ? "place" : "places"} above ${n(b)}`,
              `${n(a)}, ${n(b)} से ${k} स्थान ऊपर है`,
              `${n(a)}, ${n(b)} ਤੋਂ ${k} ਸਥਾਨ ਉੱਪਰ ਹੈ`,
            );
      render = (k) => {
        const m = /^(?:[A-Z]+:)?([A-Za-z]+)>([A-Za-z]+)(?::(\d+))?$/.exec(k);
        if (!m) throw new Error(`CP-004: unknown gap option ${k}`);
        return gapLabel(m[1], m[2], m[3] === undefined ? d : Number(m[3]));
      };
      question = c.raceLike
        ? l(
            `How many places apart did ${n(x)} and ${n(y)} finish, and who was ahead?`,
            `${n(x)} और ${n(y)} के स्थानों में कितना अंतर है, और कौन आगे रहा?`,
            `${n(x)} ਅਤੇ ${n(y)} ਦੇ ਸਥਾਨਾਂ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ, ਅਤੇ ਕੌਣ ਅੱਗੇ ਰਿਹਾ?`,
          )
        : l(
            `How many places apart are ${n(x)} and ${n(y)}, and who is higher?`,
            `${n(x)} और ${n(y)} के स्थानों में कितना अंतर है, और किसका स्थान ऊपर है?`,
            `${n(x)} ਅਤੇ ${n(y)} ਦੇ ਸਥਾਨਾਂ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ, ਅਤੇ ਕਿਸ ਦਾ ਸਥਾਨ ਉੱਪਰ ਹੈ?`,
          );
      if (o.unique()) steps.push(fullStep());
      steps.push(
        l(
          `${c.isAt(hi, ph)}, and ${c.isAt(lo, pl)}.`,
          `${c.isAt(hi, ph)} और ${c.isAt(lo, pl)}।`,
          `${c.isAt(hi, ph)} ਅਤੇ ${c.isAt(lo, pl)}।`,
        ),
        l(
          `So the gap is ${pl} − ${ph} = ${d}, and ${n(hi)} is higher.`,
          `इसलिए अंतर ${pl} − ${ph} = ${d} है, और ${n(hi)} ऊपर है।`,
          `ਇਸ ਲਈ ਫ਼ਰਕ ${pl} − ${ph} = ${d} ਹੈ, ਅਤੇ ${n(hi)} ਉੱਪਰ ਹੈ।`,
        ),
      );
      if (d > 1) {
        steps.push(
          l(
            `Careful: ${d - 1} ${d - 1 === 1 ? "person stands" : "people stand"} between them, but the gap in places is ${d}.`,
            `ध्यान दें: उनके बीच ${d - 1} व्यक्ति हैं, पर स्थानों का अंतर ${d} है।`,
            `ਧਿਆਨ ਦਿਓ: ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ${d - 1} ਵਿਅਕਤੀ ਹਨ, ਪਰ ਸਥਾਨਾਂ ਦਾ ਫ਼ਰਕ ${d} ਹੈ।`,
          ),
        );
      }
      break;
    }
    case "IMMEDIATE_NEIGHBOUR": {
      const order = full();
      const up = q.direction === "ABOVE";
      const i = order.indexOf(q.target) + (up ? -1 : 1);
      key = order[i];
      if (!key) throw new Error("CP-004: no neighbour on that side");
      const x = n(q.target);
      question = c.raceLike
        ? up
          ? l(`Who finished just ahead of ${x}?`, `${x} से ठीक आगे कौन रहा?`, `${x} ਤੋਂ ਬਿਲਕੁਲ ਅੱਗੇ ਕੌਣ ਰਿਹਾ?`)
          : l(`Who finished just behind ${x}?`, `${x} से ठीक पीछे कौन रहा?`, `${x} ਤੋਂ ਬਿਲਕੁਲ ਪਿੱਛੇ ਕੌਣ ਰਿਹਾ?`)
        : up
          ? l(`Who is just above ${x}?`, `${x} से ठीक ऊपर कौन है?`, `${x} ਤੋਂ ਬਿਲਕੁਲ ਉੱਪਰ ਕੌਣ ਹੈ?`)
          : l(`Who is just below ${x}?`, `${x} से ठीक नीचे कौन है?`, `${x} ਤੋਂ ਬਿਲਕੁਲ ਹੇਠਾਂ ਕੌਣ ਹੈ?`);
      const y = n(key);
      steps.push(
        fullStep(),
        up
          ? l(
              `In this order, ${y} comes just before ${x}.`,
              `इस क्रम में ${y}, ${x} से ठीक पहले ${g(key, "आता", "आती")} है।`,
              `ਇਸ ਕ੍ਰਮ ਵਿੱਚ ${y}, ${x} ਤੋਂ ਬਿਲਕੁਲ ਪਹਿਲਾਂ ${g(key, "ਆਉਂਦਾ", "ਆਉਂਦੀ")} ਹੈ।`,
            )
          : l(
              `In this order, ${y} comes just after ${x}.`,
              `इस क्रम में ${y}, ${x} के ठीक बाद ${g(key, "आता", "आती")} है।`,
              `ਇਸ ਕ੍ਰਮ ਵਿੱਚ ${y}, ${x} ਤੋਂ ਬਿਲਕੁਲ ਬਾਅਦ ${g(key, "ਆਉਂਦਾ", "ਆਉਂਦੀ")} ਹੈ।`,
            ),
      );
      break;
    }
    case "VALID_RANK_STATEMENT": {
      const cands: R[] = q.candidates;
      const sure = cands.filter((cd) => o.forcedAbove(cd.higher, cd.lower));
      if (sure.length !== 1) throw new Error("CP-004: not exactly one certain statement");
      key = `${sure[0].higher}>${sure[0].lower}`;
      question = l(
        "Which of the following must be true?",
        "निम्नलिखित में से कौन-सा कथन निश्चित रूप से सही है?",
        "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ?",
      );
      render = (k) => {
        const [a, b] = k.split(">");
        return c.above(a, b);
      };
      for (const k of optionKeys) {
        const [a, b] = k.split(">");
        const said = `"${c.above(a, b)}"`;
        if (k === key) {
          steps.push(l(`${said} is true, because ${c.chain(o.chain(a, b)!)}.`, `${said} सही है, क्योंकि ${c.chain(o.chain(a, b)!)}।`, `${said} ਸਹੀ ਹੈ, ਕਿਉਂਕਿ ${c.chain(o.chain(a, b)!)}।`));
        } else if (o.forcedAbove(b, a)) {
          steps.push(l(`${said} is false, because ${c.chain(o.chain(b, a)!)}.`, `${said} गलत है, क्योंकि ${c.chain(o.chain(b, a)!)}।`, `${said} ਗਲਤ ਹੈ, ਕਿਉਂਕਿ ${c.chain(o.chain(b, a)!)}।`));
        } else {
          steps.push(
            l(
              `${said} is not certain, because no chain of statements links ${n(a)} and ${n(b)}.`,
              `${said} निश्चित नहीं है, क्योंकि कोई भी कथन-श्रृंखला ${n(a)} और ${n(b)} को नहीं जोड़ती।`,
              `${said} ਨਿਸ਼ਚਿਤ ਨਹੀਂ ਹੈ, ਕਿਉਂਕਿ ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(a)} ਅਤੇ ${n(b)} ਨੂੰ ਨਹੀਂ ਜੋੜਦੀ।`,
            ),
          );
        }
      }
      break;
    }
    case "MISSING_COMPARISON": {
      const comps = o.linearComponents();
      if (!comps || comps.length !== 2) throw new Error("CP-004: statements are not two separate chains");
      const cands: R[] = q.candidates;
      const fixes = cands.filter((cd) => new Order(ents, [...cmps, { a: cd.higher, b: cd.lower, rel: "GT" }]).unique());
      if (fixes.length !== 1) throw new Error("CP-004: not exactly one statement fixes the order");
      const fx = fixes[0];
      key = `${fx.higher}>${fx.lower}`;
      question = l(
        "Which one extra statement would fix the complete order?",
        "कौन-सा एक अतिरिक्त कथन पूरा क्रम तय कर देगा?",
        "ਕਿਹੜਾ ਇੱਕ ਹੋਰ ਕਥਨ ਪੂਰਾ ਕ੍ਰਮ ਤੈਅ ਕਰ ਦੇਵੇਗਾ?",
      );
      render = (k) => {
        const [a, b] = k.split(">");
        return c.above(a, b);
      };
      const upper = comps.find((cp) => cp[cp.length - 1] === fx.higher)!;
      const lower = comps.find((cp) => cp[0] === fx.lower)!;
      const asChain = (cp: string[]) => c.chain(cp.flatMap((p, i) => (i ? [">", p] : [p])));
      steps.push(
        l(
          `The statements give two separate chains: ${asChain(comps[0])} and ${asChain(comps[1])}.`,
          `कथनों से दो अलग-अलग श्रृंखलाएँ बनती हैं: ${asChain(comps[0])} और ${asChain(comps[1])}।`,
          `ਕਥਨਾਂ ਤੋਂ ਦੋ ਵੱਖਰੀਆਂ ਲੜੀਆਂ ਬਣਦੀਆਂ ਹਨ: ${asChain(comps[0])} ਅਤੇ ${asChain(comps[1])}।`,
        ),
        l(
          "Nothing says how the two chains fit together, so many orders are still possible.",
          "दोनों श्रृंखलाएँ आपस में कैसे जुड़ती हैं, यह कोई कथन नहीं बताता, इसलिए अभी कई क्रम संभव हैं।",
          "ਦੋਵੇਂ ਲੜੀਆਂ ਆਪਸ ਵਿੱਚ ਕਿਵੇਂ ਜੁੜਦੀਆਂ ਹਨ, ਇਹ ਕੋਈ ਕਥਨ ਨਹੀਂ ਦੱਸਦਾ, ਇਸ ਲਈ ਅਜੇ ਕਈ ਕ੍ਰਮ ਸੰਭਵ ਹਨ।",
        ),
        l(
          `If ${c.above(fx.higher, fx.lower)}, the last of one chain is above the first of the other, so the order is fixed: ${asChain([...upper, ...lower])}.`,
          `यदि ${c.above(fx.higher, fx.lower)}, तो एक श्रृंखला का अंतिम व्यक्ति दूसरी के पहले व्यक्ति से ऊपर आता है, और क्रम तय हो जाता है: ${asChain([...upper, ...lower])}।`,
          `ਜੇ ${c.above(fx.higher, fx.lower)}, ਤਾਂ ਇੱਕ ਲੜੀ ਦਾ ਆਖਰੀ ਵਿਅਕਤੀ ਦੂਜੀ ਦੇ ਪਹਿਲੇ ਵਿਅਕਤੀ ਤੋਂ ਉੱਪਰ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਕ੍ਰਮ ਤੈਅ ਹੋ ਜਾਂਦਾ ਹੈ: ${asChain([...upper, ...lower])}।`,
        ),
        l(
          "Each of the other statements still leaves more than one possible order.",
          "बाकी हर कथन के बाद भी एक से अधिक क्रम संभव रहते हैं।",
          "ਬਾਕੀ ਹਰ ਕਥਨ ਤੋਂ ਬਾਅਦ ਵੀ ਇੱਕ ਤੋਂ ਵੱਧ ਕ੍ਰਮ ਸੰਭਵ ਰਹਿੰਦੇ ਹਨ।",
        ),
      );
      break;
    }
    default:
      throw new Error(`CP-004: unknown query ${q.kind}`);
  }

  return { stem: `${head}\n${question}`, options: optionKeys.map((k) => render(k)), optionKeys, key, steps };
}
