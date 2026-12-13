// RNK-001 exam layer v1: CP-006 (comparisons where some people are equal).
import type { Built } from "./built";
import { Ctx, tieKindFromContext } from "./ctx";
import { cannotBeDetermined, namesIn, type Lang, type R } from "./lang";
import { Order, type Cmp } from "./order";

function readClue(text: string): Cmp {
  const [a, b] = namesIn(text);
  if (!a || !b) throw new Error(`CP-006: cannot read statement "${text}"`);
  if (/equal|same/.test(text)) return { a, b, rel: "EQ" };
  if (/shorter|fewer|took longer|junior|ranked below/.test(text)) return { a, b, rel: "LT" };
  return { a, b, rel: "GT" };
}

/** Sort the names inside every "=" group so two ways of writing one order compare equal. */
function normalizeOrder(text: string): string {
  return text
    .split(" > ")
    .map((grp) => grp.split(" = ").sort().join(" = "))
    .join(" > ");
}

/** Language-free meaning of a frozen CP-006 option label. */
export function cp006OptionKey(label: string): string {
  if (/cannot be determined/.test(label)) return "UND";
  if (/ > /.test(label)) return `ORDER:${normalizeOrder(label)}`;
  const names = namesIn(label);
  if (names.length === 1 && label.trim() === names[0]) return `NAME:${names[0]}`;
  if (names.length === 2 && /^(\w+) and (\w+) /.test(label)) return `EQ:${names[0]}:${names[1]}`;
  if (names.length === 2 && /taller|more marks|faster|senior|ranked above/.test(label)) return `ABOVE:${names[0]}:${names[1]}`;
  throw new Error(`CP-006: unknown option "${label}"`);
}

export function solveCp006(src: R, lang: Lang): Built {
  const st = src.state;
  const ents: string[] = st.entities;
  const cmps: Cmp[] = src.clues.map(readClue);
  const o = new Order(ents, cmps);
  const c = new Ctx(tieKindFromContext(src.context), lang);
  const l = c.l.bind(c);
  const n = c.n.bind(c);
  const dot = c.dot;
  const labels: string[] = src.options.map(String);
  const optionKeys = labels.map(cp006OptionKey);

  const groups = o.unique() ? o.fixedGroups() : null;
  const orderOf = (gs: string[][]) => gs.map((gr) => [...gr].sort().join(" = ")).join(" > ");
  const localOrder = (text: string) => text.replace(/[A-Z][a-z]+/g, (w) => n(w));
  const fullStep = (): string => {
    if (!groups) throw new Error("CP-006: the order is not fixed");
    const txt = localOrder(orderOf(groups));
    return l(`Joining the statements: ${txt}.`, `सभी कथनों को जोड़ने पर: ${txt}।`, `ਸਾਰੇ ਕਥਨਾਂ ਨੂੰ ਜੋੜਨ 'ਤੇ: ${txt}।`);
  };

  const render = (k: string): string => {
    const p = k.split(":");
    switch (p[0]) {
      case "UND":
        return cannotBeDetermined(lang);
      case "ORDER":
        return localOrder(k.slice("ORDER:".length));
      case "NAME":
        return n(p[1]);
      case "EQ":
        return c.equalShort(p[1], p[2]);
      case "ABOVE":
        return c.above(p[1], p[2]);
      default:
        throw new Error(`CP-006: cannot write option ${k}`);
    }
  };

  const steps: string[] = [c.signNote()];
  let question: string;
  let key: string;
  let extra = "";
  switch (src.sourceForm) {
    case "PAIR_RELATION_THROUGH_EQUALITY": {
      const [x, y] = namesIn(src.stem);
      question = l(`What can be concluded about ${n(x)} and ${n(y)}?`, `${n(x)} और ${n(y)} के बारे में क्या निष्कर्ष निकलता है?`, `${n(x)} ਅਤੇ ${n(y)} ਬਾਰੇ ਕੀ ਸਿੱਟਾ ਨਿਕਲਦਾ ਹੈ?`);
      if (o.equal(x, y)) {
        key = `EQ:${x}:${y}`;
        steps.push(l(`From the statements: ${c.chain(o.chain(x, y)!)}.`, `कथनों से: ${c.chain(o.chain(x, y)!)}।`, `ਕਥਨਾਂ ਤੋਂ: ${c.chain(o.chain(x, y)!)}।`), `${l("So ", "इसलिए ", "ਇਸ ਲਈ ")}${c.equalShort(x, y)}${dot}`);
      } else if (o.forcedAbove(x, y) || o.forcedAbove(y, x)) {
        const [hi, lo] = o.forcedAbove(x, y) ? [x, y] : [y, x];
        key = `ABOVE:${hi}:${lo}`;
        steps.push(l(`From the statements: ${c.chain(o.chain(hi, lo)!)}.`, `कथनों से: ${c.chain(o.chain(hi, lo)!)}।`, `ਕਥਨਾਂ ਤੋਂ: ${c.chain(o.chain(hi, lo)!)}।`), `${l("So ", "इसलिए ", "ਇਸ ਲਈ ")}${c.above(hi, lo)}${dot}`);
      } else {
        key = "UND";
        steps.push(
          l(
            `No chain of statements links ${n(x)} and ${n(y)}, so their comparison cannot be determined.`,
            `कोई भी कथन-श्रृंखला ${n(x)} और ${n(y)} को नहीं जोड़ती, इसलिए उनकी तुलना निर्धारित नहीं की जा सकती।`,
            `ਕੋਈ ਵੀ ਕਥਨ-ਲੜੀ ${n(x)} ਅਤੇ ${n(y)} ਨੂੰ ਨਹੀਂ ਜੋੜਦੀ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਤੁਲਨਾ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।`,
          ),
        );
      }
      break;
    }
    case "ENDPOINT_ENTITY_THROUGH_EQUALITY": {
      const top = src.mode === "ENDPOINT_HIGHEST";
      if (!groups) throw new Error("CP-006: the order is not fixed");
      const end = top ? groups[0] : groups[groups.length - 1];
      if (end.length !== 1) throw new Error("CP-006: more than one person at the end");
      key = `NAME:${end[0]}`;
      question = c.whoEnd(top);
      steps.push(fullStep(), `${c.isEnd(end[0], top)}${dot}`);
      break;
    }
    case "COMPLETE_WEAK_ORDER": {
      if (!groups) throw new Error("CP-006: the order is not fixed");
      key = `ORDER:${orderOf(groups)}`;
      question = c.fullOrderQ();
      extra = c.signMeaning();
      steps.push(fullStep());
      break;
    }
    default:
      throw new Error(`CP-006: unknown form ${src.sourceForm}`);
  }

  const stem = [c.intro(ents.length), "", ...cmps.map((x) => `- ${c.clue(x)}`), "", question, ...(extra ? [extra] : [])].join("\n");
  return { stem, options: optionKeys.map(render), optionKeys, key, steps };
}
