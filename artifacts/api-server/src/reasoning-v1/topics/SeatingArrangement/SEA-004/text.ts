import type { Clue, Gender, Globals, Lang, Person } from "./engine";

const ORD_EN = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"];
const ORD_HI = ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें"];
const ORD_PA = ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ"];

export const pick3 = <T,>(l: Lang, en: T, hi: T, pa: T): T => (l === "en" ? en : l === "hi" ? hi : pa);

export function name(p: Person, l: Lang): string { return p[l]; }

/** "sits" verb with the right gender in hi/pa. */
function sits(g: Gender, l: Lang): string {
  if (l === "en") return "sits";
  if (l === "hi") return g === "F" ? "बैठी है" : "बैठा है";
  return g === "F" ? "ਬੈਠੀ ਹੈ" : "ਬੈਠਾ ਹੈ";
}

export function renderClue(c: Clue, people: readonly Person[], l: Lang): string {
  const P = (i: number) => name(people[i]!, l);
  const G = (i: number) => people[i]!.g;
  switch (c.t) {
    case "END_LEFT":
      return pick3(l, `${P(c.a)} sits at the left end of the row.`, `${P(c.a)} पंक्ति के बाएँ छोर पर ${sits(G(c.a), l)}।`, `${P(c.a)} ਕਤਾਰ ਦੇ ਖੱਬੇ ਸਿਰੇ 'ਤੇ ${sits(G(c.a), l)}।`);
    case "END_RIGHT":
      return pick3(l, `${P(c.a)} sits at the right end of the row.`, `${P(c.a)} पंक्ति के दाएँ छोर पर ${sits(G(c.a), l)}।`, `${P(c.a)} ਕਤਾਰ ਦੇ ਸੱਜੇ ਸਿਰੇ 'ਤੇ ${sits(G(c.a), l)}।`);
    case "FROM_LEFT":
      return pick3(l, `${P(c.a)} sits ${ORD_EN[c.k]} from the left end.`, `${P(c.a)} बाएँ छोर से ${ORD_HI[c.k]} स्थान पर ${sits(G(c.a), l)}।`, `${P(c.a)} ਖੱਬੇ ਸਿਰੇ ਤੋਂ ${ORD_PA[c.k]} ਸਥਾਨ 'ਤੇ ${sits(G(c.a), l)}।`);
    case "FROM_RIGHT":
      return pick3(l, `${P(c.a)} sits ${ORD_EN[c.k]} from the right end.`, `${P(c.a)} दाएँ छोर से ${ORD_HI[c.k]} स्थान पर ${sits(G(c.a), l)}।`, `${P(c.a)} ਸੱਜੇ ਸਿਰੇ ਤੋਂ ${ORD_PA[c.k]} ਸਥਾਨ 'ਤੇ ${sits(G(c.a), l)}।`);
    case "IMM_LEFT":
      return pick3(l, `${P(c.a)} sits immediately to the left of ${P(c.b)}.`, `${P(c.a)}, ${P(c.b)} के ठीक बाएँ ${sits(G(c.a), l)}।`, `${P(c.a)}, ${P(c.b)} ਦੇ ਬਿਲਕੁਲ ਖੱਬੇ ਪਾਸੇ ${sits(G(c.a), l)}।`);
    case "IMM_RIGHT":
      return pick3(l, `${P(c.a)} sits immediately to the right of ${P(c.b)}.`, `${P(c.a)}, ${P(c.b)} के ठीक दाएँ ${sits(G(c.a), l)}।`, `${P(c.a)}, ${P(c.b)} ਦੇ ਬਿਲਕੁਲ ਸੱਜੇ ਪਾਸੇ ${sits(G(c.a), l)}।`);
    case "NEXT":
      return pick3(l, `${P(c.a)} sits next to ${P(c.b)}.`, `${P(c.a)}, ${P(c.b)} के बगल में ${sits(G(c.a), l)}।`, `${P(c.a)}, ${P(c.b)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ${sits(G(c.a), l)}।`);
    case "NOT_NEXT":
      return pick3(l, `${P(c.a)} does not sit next to ${P(c.b)}.`,
        `${P(c.a)}, ${P(c.b)} के बगल में नहीं ${G(c.a) === "F" ? "बैठी है" : "बैठा है"}।`,
        `${P(c.a)}, ${P(c.b)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਨਹੀਂ ${G(c.a) === "F" ? "ਬੈਠੀ ਹੈ" : "ਬੈਠਾ ਹੈ"}।`);
    case "BETWEEN":
      return pick3(l, `Exactly ${c.k} ${c.k === 1 ? "person sits" : "persons sit"} between ${P(c.a)} and ${P(c.b)}.`,
        `${P(c.a)} और ${P(c.b)} के बीच ठीक ${c.k} व्यक्ति ${c.k === 1 ? "बैठा है" : "बैठे हैं"}।`,
        `${P(c.a)} ਅਤੇ ${P(c.b)} ਦੇ ਵਿਚਕਾਰ ਠੀਕ ${c.k} ਵਿਅਕਤੀ ${c.k === 1 ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ"}।`);
  }
}

export function renderGlobals(g: Globals, people: readonly Person[], l: Lang): string[] {
  const out: string[] = [];
  if (g.alternate) {
    out.push(pick3(l, "Men and women sit alternately.", "पुरुष और महिलाएँ बारी-बारी से बैठे हैं।", "ਮਰਦ ਅਤੇ ਔਰਤਾਂ ਵਾਰੀ-ਵਾਰੀ ਬੈਠੇ ਹਨ।"));
  }
  if (g.couples) {
    const list = g.couples.map(([a, b]) => `${name(people[a]!, l)} ${pick3(l, "and", "और", "ਅਤੇ")} ${name(people[b]!, l)}`).join(pick3(l, "; ", "; ", "; "));
    out.push(pick3(l, `The married couples are: ${list}. Each couple sits side by side.`, `विवाहित जोड़े हैं: ${list}। प्रत्येक जोड़ा अगल-बगल बैठा है।`, `ਵਿਆਹੇ ਜੋੜੇ ਹਨ: ${list}। ਹਰ ਜੋੜਾ ਨਾਲ-ਨਾਲ ਬੈਠਾ ਹੈ।`));
  }
  return out;
}

export function listNames(people: readonly Person[], l: Lang): string {
  return people.map((p) => name(p, l)).join(", ");
}

export function setupLine(n: number, people: readonly Person[], l: Lang, hint: string | null = null): string {
  const names = listNames(people, l);
  const base = pick3(l,
    `${n} persons—${names}—sit in a row facing north. They are not necessarily seated in this order.`,
    `${n} व्यक्ति (${names}) उत्तर की ओर मुख करके एक पंक्ति में बैठे हैं। वे ज़रूरी नहीं कि इसी क्रम में बैठे हों।`,
    `${n} ਵਿਅਕਤੀ (${names}) ਉੱਤਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ। ਉਹ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਬੈਠੇ ਹੋਣ।`);
  return hint ? `${base} ${hint}` : base;
}

export function rowText(order: readonly number[], people: readonly Person[], l: Lang): string {
  return order.map((i) => name(people[i]!, l)).join(" – ");
}
