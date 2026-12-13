// RNK-001 exam layer v1: CP-005 (what must, could or cannot be true when the order is not fixed).
import type { Built } from "./built";
import { Ctx, strictKindFromContext } from "./ctx";
import { cannotBeDetermined, g, joinList, joinOr, namesIn, type Lang, type R } from "./lang";
import { Order, type Cmp } from "./order";

type Mode = "MUST" | "COULD" | "CANNOT" | "PAIR" | "BEST" | "WORST" | "EXACT";

function modeOf(prototypeId: string): Mode {
  switch (prototypeId) {
    case "DEFINITELY_TRUE_RELATION":
      return "MUST";
    case "POSSIBLE_RELATION":
      return "COULD";
    case "IMPOSSIBLE_RELATION":
      return "CANNOT";
    case "PAIR_RELATION_CANNOT_BE_DETERMINED":
      return "PAIR";
    case "MINIMUM_POSSIBLE_RANK":
      return "BEST";
    case "MAXIMUM_POSSIBLE_RANK":
      return "WORST";
    case "DEFINITE_RANK_OR_INDETERMINATE":
      return "EXACT";
    default:
      throw new Error(`CP-005: unknown form ${prototypeId}`);
  }
}

function readClue(text: string): Cmp {
  const [a, b] = namesIn(text);
  if (!a || !b) throw new Error(`CP-005: cannot read statement "${text}"`);
  return { a, b, rel: /finished after/.test(text) ? "LT" : "GT" };
}

/** Language-free meaning of a frozen CP-005 option label. */
export function cp005OptionKey(label: string): string {
  let m = /^(\w+) ranks above (\w+)\.$/.exec(label);
  if (m) return `ABOVE:${m[1]}:${m[2]}`;
  m = /^(\w+) must rank above (\w+)\.$/.exec(label);
  if (m) return `ABOVE:${m[1]}:${m[2]}`;
  if (/^Their relative ranks cannot be determined uniquely\.?$/.test(label)) return "UND";
  m = /^(\w+) and (\w+) must be consecutive in the ranking\.$/.exec(label);
  if (m) return `BETWEEN:0:${m[1]}:${m[2]}`;
  m = /^Exactly (\d+) (?:people|person) must be ranked between (\w+) and (\w+)\.$/.exec(label);
  if (m) return `BETWEEN:${m[1]}:${m[2]}:${m[3]}`;
  m = /^(\d+)(?:st|nd|rd|th)$/.exec(label);
  if (m) return `RANK:${m[1]}`;
  if (/^Cannot be determined uniquely\.?$/.test(label)) return "UND";
  throw new Error(`CP-005: unknown option "${label}"`);
}

export function solveCp005(src: R, lang: Lang): Built {
  const mode = modeOf(src.prototypeId);
  const cmps: Cmp[] = src.clues.map(readClue);
  const count = Number(/^(\d+)/.exec(src.instruction)?.[1]);
  const ents = [...new Set(cmps.flatMap((x) => [x.a, x.b]))];
  if (ents.length !== count) throw new Error("CP-005: some people are not in any statement");
  const o = new Order(ents, cmps);
  const c = new Ctx(strictKindFromContext(src.context), lang);
  const l = c.l.bind(c);
  const n = c.n.bind(c);
  const dot = c.dot;
  const labels: string[] = src.options.map((op: R) => String(op.label));
  const optionKeys = labels.map(cp005OptionKey);
  const exts = o.extensions();
  const gaps = (a: string, b: string) => new Set(exts.map((e) => Math.abs(o.placeIn(e, a) - o.placeIn(e, b)) - 1));
  const chainText = (parts: readonly string[]) => c.chain(parts);
  const orderText = (e: readonly number[]) => c.chain(e.flatMap((gi, i) => (i ? [">", o.groups[gi][0]] : [o.groups[gi][0]])));

  const render = (k: string): string => {
    const p = k.split(":");
    switch (p[0]) {
      case "ABOVE":
        return c.above(p[1], p[2]);
      case "UND":
        return cannotBeDetermined(lang);
      case "BETWEEN": {
        const [, num, a, b] = p;
        if (num === "0") return l(`${n(a)} and ${n(b)} are in consecutive places`, `${n(a)} और ${n(b)} लगातार स्थानों पर हैं`, `${n(a)} ਅਤੇ ${n(b)} ਲਗਾਤਾਰ ਸਥਾਨਾਂ 'ਤੇ ਹਨ`);
        return l(
          `Exactly ${num} ${num === "1" ? "person is" : "people are"} between ${n(a)} and ${n(b)}`,
          `${n(a)} और ${n(b)} के बीच ठीक ${num} व्यक्ति ${num === "1" ? "है" : "हैं"}`,
          `${n(a)} ਅਤੇ ${n(b)} ਦੇ ਵਿਚਕਾਰ ਬਿਲਕੁਲ ${num} ਵਿਅਕਤੀ ${num === "1" ? "ਹੈ" : "ਹਨ"}`,
        );
      }
      case "RANK":
        return c.ordinal(Number(p[1]));
      default:
        throw new Error(`CP-005: cannot write option ${k}`);
    }
  };

  // Truth of every option under this question, worked out from the list of possible orders.
  const target = namesIn(src.stem)[0];
  const best = target ? o.mustAbove(target).length + 1 : 0;
  const worst = target ? count - o.mustBelow(target).length : 0;
  const truth = (k: string): boolean => {
    const p = k.split(":");
    if (p[0] === "ABOVE") {
      const [a, b] = [p[1], p[2]];
      if (mode === "MUST" || mode === "PAIR") return o.forcedAbove(a, b);
      if (mode === "COULD") return !o.forcedAbove(b, a);
      if (mode === "CANNOT") return o.forcedAbove(b, a);
    }
    if (p[0] === "UND" && mode === "PAIR") {
      const [x, y] = namesIn(src.stem);
      return !o.forcedAbove(x, y) && !o.forcedAbove(y, x);
    }
    if (p[0] === "BETWEEN") {
      const s = gaps(p[2], p[3]);
      return s.size === 1 && s.has(Number(p[1]));
    }
    if (p[0] === "RANK") {
      const r = Number(p[1]);
      if (mode === "BEST") return r === best;
      if (mode === "WORST") return r === worst;
      if (mode === "EXACT") return best === worst && r === best;
    }
    if (p[0] === "UND" && mode === "EXACT") return best !== worst;
    throw new Error(`CP-005: option ${k} does not fit this question`);
  };
  const right = optionKeys.filter(truth);
  if (right.length !== 1) throw new Error(`CP-005: ${right.length} options are true`);
  const key = right[0];

  const steps: string[] = [c.signNote()];
  // How one statement "a is above b" stands: certain, never, or open.
  const status = (a: string, b: string): string => {
    const said = `"${c.above(a, b)}"`;
    if (o.forcedAbove(a, b)) {
      return l(`${said} must be true, because ${chainText(o.chain(a, b)!)}.`, `${said} निश्चित रूप से सही है, क्योंकि ${chainText(o.chain(a, b)!)}।`, `${said} ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ, ਕਿਉਂਕਿ ${chainText(o.chain(a, b)!)}।`);
    }
    if (o.forcedAbove(b, a)) {
      return l(`${said} can never be true, because ${chainText(o.chain(b, a)!)}.`, `${said} कभी सही नहीं हो सकता, क्योंकि ${chainText(o.chain(b, a)!)}।`, `${said} ਕਦੇ ਵੀ ਸਹੀ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਕਿਉਂਕਿ ${chainText(o.chain(b, a)!)}।`);
    }
    return l(
      `${said} may or may not be true, because no chain of statements links ${n(a)} and ${n(b)}.`,
      `${said} सही भी हो सकता है और गलत भी, क्योंकि कोई भी कथन-श्रृंखला ${n(a)} और ${n(b)} को नहीं जोड़ती।`,
      `${said} ਸਹੀ ਵੀ ਹੋ ਸਕਦਾ ਹੈ ਅਤੇ ਗਲਤ ਵੀ, ਕਿਉਂਕਿ ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(a)} ਅਤੇ ${n(b)} ਨੂੰ ਨਹੀਂ ਜੋੜਦੀ।`,
    );
  };
  let question: string;

  switch (mode) {
    case "MUST":
    case "COULD":
    case "CANNOT": {
      question =
        mode === "MUST"
          ? l("Which of the following must be true?", "निम्नलिखित में से कौन-सा कथन निश्चित रूप से सही है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਸਹੀ ਹੈ?")
          : mode === "COULD"
            ? l("Which of the following could be true?", "निम्नलिखित में से कौन-सा कथन सही हो सकता है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ?")
            : l("Which of the following can never be true?", "निम्नलिखित में से कौन-सा कथन कभी सही नहीं हो सकता?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਕਦੇ ਵੀ ਸਹੀ ਨਹੀਂ ਹੋ ਸਕਦਾ?");
      for (const k of optionKeys) {
        const [, a, b] = k.split(":");
        if (k === key && mode === "COULD" && !o.forcedAbove(a, b)) {
          const e = exts.find((x) => o.placeIn(x, a) < o.placeIn(x, b))!;
          const said = `"${c.above(a, b)}"`;
          steps.push(
            l(
              `${said} can be true, because no chain of statements puts ${n(b)} above ${n(a)}.`,
              `${said} सही हो सकता है, क्योंकि कोई भी कथन-श्रृंखला ${n(b)} को ${n(a)} से ऊपर नहीं रखती।`,
              `${said} ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ, ਕਿਉਂਕਿ ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(b)} ਨੂੰ ${n(a)} ਤੋਂ ਉੱਪਰ ਨਹੀਂ ਰੱਖਦੀ।`,
            ),
          );
          steps.push(l(`For example, this order fits every statement: ${orderText(e)}.`, `उदाहरण के लिए, यह क्रम सभी कथनों पर खरा उतरता है: ${orderText(e)}।`, `ਉਦਾਹਰਨ ਲਈ, ਇਹ ਕ੍ਰਮ ਸਾਰੇ ਕਥਨਾਂ 'ਤੇ ਪੂਰਾ ਉਤਰਦਾ ਹੈ: ${orderText(e)}।`));
        } else {
          steps.push(status(a, b));
        }
      }
      break;
    }
    case "PAIR": {
      const [x, y] = namesIn(src.stem);
      question = l(
        `What can be said for certain about ${n(x)} and ${n(y)}?`,
        `${n(x)} और ${n(y)} के बारे में निश्चित रूप से क्या कहा जा सकता है?`,
        `${n(x)} ਅਤੇ ${n(y)} ਬਾਰੇ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਕੀ ਕਿਹਾ ਜਾ ਸਕਦਾ ਹੈ?`,
      );
      const hi = o.forcedAbove(x, y) ? x : o.forcedAbove(y, x) ? y : null;
      if (hi) {
        const lo = hi === x ? y : x;
        steps.push(l(`From the statements: ${chainText(o.chain(hi, lo)!)}.`, `कथनों से: ${chainText(o.chain(hi, lo)!)}।`, `ਕਥਨਾਂ ਤੋਂ: ${chainText(o.chain(hi, lo)!)}।`));
        steps.push(`${l("So, in every possible order, ", "इसलिए हर संभव क्रम में ", "ਇਸ ਲਈ ਹਰ ਸੰਭਵ ਕ੍ਰਮ ਵਿੱਚ ")}${c.above(hi, lo)}${dot}`);
      } else {
        const e1 = exts.find((e) => o.placeIn(e, x) < o.placeIn(e, y))!;
        const e2 = exts.find((e) => o.placeIn(e, y) < o.placeIn(e, x))!;
        steps.push(
          l(
            `No chain of statements links ${n(x)} and ${n(y)}.`,
            `कोई भी कथन-श्रृंखला ${n(x)} और ${n(y)} को नहीं जोड़ती।`,
            `ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(x)} ਅਤੇ ${n(y)} ਨੂੰ ਨਹੀਂ ਜੋੜਦੀ।`,
          ),
          l(`Both of these orders fit every statement: ${orderText(e1)} and ${orderText(e2)}.`, `ये दोनों क्रम सभी कथनों पर खरे उतरते हैं: ${orderText(e1)} और ${orderText(e2)}।`, `ਇਹ ਦੋਵੇਂ ਕ੍ਰਮ ਸਾਰੇ ਕਥਨਾਂ 'ਤੇ ਪੂਰੇ ਉਤਰਦੇ ਹਨ: ${orderText(e1)} ਅਤੇ ${orderText(e2)}।`),
          l(`So which of them is higher cannot be determined.`, `इसलिए उनमें से कौन ऊपर है, यह निर्धारित नहीं किया जा सकता।`, `ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੌਣ ਉੱਪਰ ਹੈ, ਇਹ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`),
        );
      }
      const gapKey = optionKeys.find((k) => k.startsWith("BETWEEN:"));
      if (gapKey) {
        const s = [...gaps(x, y)].sort((p, q) => p - q);
        steps.push(
          s.length > 1
            ? l(
                `The number of people between them is not fixed: it can be ${joinOr(lang, s.map(String))}.`,
                `उनके बीच व्यक्तियों की संख्या तय नहीं है: यह ${joinOr(lang, s.map(String))} हो सकती है।`,
                `ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਵਿਅਕਤੀਆਂ ਦੀ ਗਿਣਤੀ ਤੈਅ ਨਹੀਂ ਹੈ: ਇਹ ${joinOr(lang, s.map(String))} ਹੋ ਸਕਦੀ ਹੈ।`,
              )
            : l(
                `Exactly ${s[0]} ${s[0] === 1 ? "person is" : "people are"} between them, so "${render(gapKey)}" is wrong.`,
                `उनके बीच ठीक ${s[0]} व्यक्ति ${s[0] === 1 ? "है" : "हैं"}, इसलिए "${render(gapKey)}" गलत है।`,
                `ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਬਿਲਕੁਲ ${s[0]} ਵਿਅਕਤੀ ${s[0] === 1 ? "ਹੈ" : "ਹਨ"}, ਇਸ ਲਈ "${render(gapKey)}" ਗਲਤ ਹੈ।`,
              ),
        );
      }
      break;
    }
    case "BEST":
    case "WORST":
    case "EXACT": {
      const x = target;
      const xn = n(x);
      const above = o.mustAbove(x);
      const below = o.mustBelow(x);
      const chainsUp = o.chainsInto(x).map(chainText);
      const chainsDown = o.chainsFrom(x).map(chainText);
      const upLine = above.length
        ? l(
            `${joinList(lang, chainsUp)}, so ${above.length} ${above.length === 1 ? "person" : "people"} must be above ${xn}.`,
            `${joinList(lang, chainsUp)}, इसलिए ${above.length} व्यक्ति निश्चित रूप से ${xn} से ऊपर हैं।`,
            `${joinList(lang, chainsUp)}, ਇਸ ਲਈ ${above.length} ਵਿਅਕਤੀ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ${xn} ਤੋਂ ਉੱਪਰ ਹਨ।`,
          )
        : l(`No statement puts anyone above ${xn}.`, `कोई भी कथन किसी को ${xn} से ऊपर नहीं रखता।`, `ਕੋਈ ਵੀ ਕਥਨ ਕਿਸੇ ਨੂੰ ${xn} ਤੋਂ ਉੱਪਰ ਨਹੀਂ ਰੱਖਦਾ।`);
      const downLine = below.length
        ? l(
            `${joinList(lang, chainsDown)}, so ${below.length} ${below.length === 1 ? "person" : "people"} must be below ${xn}.`,
            `${joinList(lang, chainsDown)}, इसलिए ${below.length} व्यक्ति निश्चित रूप से ${xn} से नीचे हैं।`,
            `${joinList(lang, chainsDown)}, ਇਸ ਲਈ ${below.length} ਵਿਅਕਤੀ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ${xn} ਤੋਂ ਹੇਠਾਂ ਹਨ।`,
          )
        : l(`No statement puts anyone below ${xn}.`, `कोई भी कथन किसी को ${xn} से नीचे नहीं रखता।`, `ਕੋਈ ਵੀ ਕਥਨ ਕਿਸੇ ਨੂੰ ${xn} ਤੋਂ ਹੇਠਾਂ ਨਹੀਂ ਰੱਖਦਾ।`);
      if (mode === "BEST") {
        question = l(`What is the highest possible place of ${xn}?`, `${xn} का सबसे ऊँचा संभव स्थान कौन-सा है?`, `${xn} ਦਾ ਸਭ ਤੋਂ ਉੱਚਾ ਸੰਭਵ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`);
        steps.push(
          upLine,
          l(
            `${xn} can come right after them, so the highest possible place is ${above.length} + 1 = ${best}.`,
            `${xn} ठीक उनके बाद आ ${g(x, "सकता", "सकती")} है, इसलिए सबसे ऊँचा संभव स्थान ${above.length} + 1 = ${best} है।`,
            `${xn} ਬਿਲਕੁਲ ਉਨ੍ਹਾਂ ਤੋਂ ਬਾਅਦ ਆ ${g(x, "ਸਕਦਾ", "ਸਕਦੀ")} ਹੈ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਉੱਚਾ ਸੰਭਵ ਸਥਾਨ ${above.length} + 1 = ${best} ਹੈ।`,
          ),
        );
      } else if (mode === "WORST") {
        question = l(`What is the lowest possible place of ${xn}?`, `${xn} का सबसे नीचा संभव स्थान कौन-सा है?`, `${xn} ਦਾ ਸਭ ਤੋਂ ਹੇਠਲਾ ਸੰਭਵ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`);
        steps.push(
          downLine,
          l(
            `${xn} can come right before them, so the lowest possible place is ${count} − ${below.length} = ${worst}.`,
            `${xn} ठीक उनसे पहले आ ${g(x, "सकता", "सकती")} है, इसलिए सबसे नीचा संभव स्थान ${count} − ${below.length} = ${worst} है।`,
            `${xn} ਬਿਲਕੁਲ ਉਨ੍ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਆ ${g(x, "ਸਕਦਾ", "ਸਕਦੀ")} ਹੈ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਹੇਠਲਾ ਸੰਭਵ ਸਥਾਨ ${count} − ${below.length} = ${worst} ਹੈ।`,
          ),
        );
      } else {
        question = c.placeOf(x);
        steps.push(upLine, downLine);
        if (best === worst) {
          steps.push(
            l(
              `${above.length} + ${below.length} + 1 = ${count}, so every place is accounted for, and ${xn} is always ${c.ordinal(best)}.`,
              `${above.length} + ${below.length} + 1 = ${count}, यानी सभी स्थान तय हैं, और ${xn} हमेशा ${c.place(best)} है।`,
              `${above.length} + ${below.length} + 1 = ${count}, ਭਾਵ ਸਾਰੇ ਸਥਾਨ ਤੈਅ ਹਨ, ਅਤੇ ${xn} ਹਮੇਸ਼ਾ ${c.place(best)} ਹੈ।`,
            ),
          );
        } else {
          steps.push(
            l(
              `${above.length} + ${below.length} + 1 = ${above.length + below.length + 1}, which is less than ${count}, so ${xn} can be anywhere from ${c.ordinal(best)} to ${c.ordinal(worst)}. The place cannot be determined.`,
              `${above.length} + ${below.length} + 1 = ${above.length + below.length + 1}, जो ${count} से कम है, इसलिए ${xn} ${c.ordinal(best)} से ${c.ordinal(worst)} स्थान तक कहीं भी हो ${g(x, "सकता", "सकती")} है। स्थान निर्धारित नहीं किया जा सकता।`,
              `${above.length} + ${below.length} + 1 = ${above.length + below.length + 1}, ਜੋ ${count} ਤੋਂ ਘੱਟ ਹੈ, ਇਸ ਲਈ ${xn} ${c.ordinal(best)} ਤੋਂ ${c.ordinal(worst)} ਸਥਾਨ ਤੱਕ ਕਿਤੇ ਵੀ ਹੋ ${g(x, "ਸਕਦਾ", "ਸਕਦੀ")} ਹੈ। ਸਥਾਨ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`,
            ),
          );
        }
      }
      break;
    }
  }

  const stem = [c.intro(count), "", ...cmps.map((x) => `- ${c.clue(x)}`), "", question].join("\n");
  return { stem, options: optionKeys.map(render), optionKeys, key, steps };
}
