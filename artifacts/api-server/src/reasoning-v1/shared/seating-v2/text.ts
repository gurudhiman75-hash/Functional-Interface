import type { Clue, Dir } from "./clues";
import { L, cap, freeFacing, numWord, type AttributeDef, type Lang } from "./model";
import type { Puzzle } from "./puzzle";

// Clue and setup sentences written natively in English, Hindi and Punjabi.
// Hindi and Punjabi use the honorific plural verb for a person (बैठे हैं,
// ਬੈਠੇ ਹਨ), so no sentence depends on a person's gender.

export function name(puz: Puzzle, id: string, lang: Lang): string {
  return puz.labels.get(id)![lang];
}

const ORD: Record<Lang, readonly string[]> = {
  en: ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh"],
  hi: ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें", "ग्यारहवें"],
  pa: ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ", "ਗਿਆਰ੍ਹਵੇਂ"],
};
export function ord(k: number, lang: Lang): string {
  return ORD[lang][k] ?? String(k);
}

export function dirWord(d: Dir, lang: Lang): string {
  return d === "R" ? L(lang, "right", "दाईं", "ਸੱਜੇ") : L(lang, "left", "बाईं", "ਖੱਬੇ");
}

/** "second to the left of Y" (the place phrase only). */
export function relPhrase(y: string, k: number, d: Dir, lang: Lang): string {
  if (k === 1) return L(lang, `immediately to the ${dirWord(d, "en")} of ${y}`, `${y} के ठीक ${dirWord(d, "hi")} ओर`, `${y} ਦੇ ਬਿਲਕੁਲ ${dirWord(d, "pa")} ਪਾਸੇ`);
  return L(lang, `${ord(k, "en")} to the ${dirWord(d, "en")} of ${y}`, `${y} के ${dirWord(d, "hi")} ओर ${ord(k, "hi")} स्थान पर`, `${y} ਦੇ ${dirWord(d, "pa")} ਪਾਸੇ ${ord(k, "pa")} ਸਥਾਨ 'ਤੇ`);
}

/** Relative position as an option text: "Third to the left". */
export function relOption(k: number, d: Dir, lang: Lang): string {
  if (k === 1) return L(lang, `Immediately to the ${dirWord(d, "en")}`, `ठीक ${dirWord(d, "hi")} ओर`, `ਬਿਲਕੁਲ ${dirWord(d, "pa")} ਪਾਸੇ`);
  return L(lang, `${cap(ord(k, "en"))} to the ${dirWord(d, "en")}`, `${dirWord(d, "hi")} ओर ${ord(k, "hi")} स्थान पर`, `${dirWord(d, "pa")} ਪਾਸੇ ${ord(k, "pa")} ਸਥਾਨ 'ਤੇ`);
}

const sits = (lang: Lang, neg = false) => L(lang, neg ? "does not sit" : "sits", neg ? "नहीं बैठे हैं" : "बैठे हैं", neg ? "ਨਹੀਂ ਬੈਠੇ ਹਨ" : "ਬੈਠੇ ਹਨ");

export function isRow(puz: Puzzle): boolean {
  return !puz.ctx.g.cyclic;
}
const twoRows = (puz: Puzzle) => puz.ctx.g.kind === "PARALLEL";
const rings = (puz: Puzzle) => puz.ctx.g.kind === "RINGS";
const hasVacant = (puz: Puzzle) => puz.vacant.length > 0;

/** "faces" wording for persons at the same position in the two rows or circles. */
function facesEachOther(puz: Puzzle): boolean {
  return puz.ctx.mode === "FACE_TO_FACE" || puz.ctx.mode === "RINGS";
}

// ---------------------------------------------------------------------------
// Attribute families

interface FamilyText {
  /** "colour" */
  readonly noun: (lang: Lang) => string;
  /** "X likes Red." */
  readonly has: (x: string, v: string, lang: Lang, neg: boolean) => string;
  /** "the one who likes Red" (subject phrase) */
  readonly who: (v: string, lang: Lang) => string;
  /** setup sentence listing the values */
  readonly intro: (list: string, lang: Lang) => string;
  /** "Which colour does X like?" (X may be a phrase) */
  readonly askOf: (x: string, lang: Lang) => string;
}

export function familyText(def: AttributeDef): FamilyText {
  switch (def.key) {
    case "COLOUR":
      return {
        noun: (lang) => L(lang, "colour", "रंग", "ਰੰਗ"),
        has: (x, v, lang, neg) => L(lang, `${x} ${neg ? "does not like" : "likes"} ${v}.`, `${x} को ${v} रंग पसंद ${neg ? "नहीं " : ""}है।`, `${x} ਨੂੰ ${v} ਰੰਗ ਪਸੰਦ ${neg ? "ਨਹੀਂ " : ""}ਹੈ।`),
        who: (v, lang) => L(lang, `the one who likes ${v}`, `${v} रंग पसंद करने वाले व्यक्ति`, `${v} ਰੰਗ ਪਸੰਦ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀ`),
        askOf: (x, lang) => L(lang, `Which colour does ${x} like?`, `${x} को कौन-सा रंग पसंद है?`, `${x} ਨੂੰ ਕਿਹੜਾ ਰੰਗ ਪਸੰਦ ਹੈ?`),
        intro: (list, lang) => L(lang, `Each of them likes a different colour: ${list}.`, `हर व्यक्ति को अलग रंग पसंद है: ${list}।`, `ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਵੱਖਰਾ ਰੰਗ ਪਸੰਦ ਹੈ: ${list}।`),
      };
    case "CITY":
      return {
        noun: (lang) => L(lang, "city", "शहर", "ਸ਼ਹਿਰ"),
        has: (x, v, lang, neg) => L(lang, `${x} ${neg ? "is not" : "is"} from ${v}.`, `${x} ${v} से ${neg ? "नहीं " : ""}हैं।`, `${x} ${v} ਤੋਂ ${neg ? "ਨਹੀਂ " : ""}ਹਨ।`),
        who: (v, lang) => L(lang, `the one from ${v}`, `${v} वाले व्यक्ति`, `${v} ਵਾਲੇ ਵਿਅਕਤੀ`),
        askOf: (x, lang) => L(lang, `Which city is ${x} from?`, `${x} किस शहर से हैं?`, `${x} ਕਿਸ ਸ਼ਹਿਰ ਤੋਂ ਹਨ?`),
        intro: (list, lang) => L(lang, `Each of them is from a different city: ${list}.`, `हर व्यक्ति अलग शहर से है: ${list}।`, `ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੇ ਸ਼ਹਿਰ ਤੋਂ ਹੈ: ${list}।`),
      };
    case "SUBJECT":
      return {
        noun: (lang) => L(lang, "subject", "विषय", "ਵਿਸ਼ਾ"),
        has: (x, v, lang, neg) => L(lang, `${x} ${neg ? "does not like" : "likes"} ${v}.`, `${x} को ${v} विषय पसंद ${neg ? "नहीं " : ""}है।`, `${x} ਨੂੰ ${v} ਵਿਸ਼ਾ ਪਸੰਦ ${neg ? "ਨਹੀਂ " : ""}ਹੈ।`),
        who: (v, lang) => L(lang, `the one who likes ${v}`, `${v} पसंद करने वाले व्यक्ति`, `${v} ਪਸੰਦ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀ`),
        askOf: (x, lang) => L(lang, `Which subject does ${x} like?`, `${x} को कौन-सा विषय पसंद है?`, `${x} ਨੂੰ ਕਿਹੜਾ ਵਿਸ਼ਾ ਪਸੰਦ ਹੈ?`),
        intro: (list, lang) => L(lang, `Each of them likes a different subject: ${list}.`, `हर व्यक्ति को अलग विषय पसंद है: ${list}।`, `ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਵੱਖਰਾ ਵਿਸ਼ਾ ਪਸੰਦ ਹੈ: ${list}।`),
      };
    case "SPORT":
      return {
        noun: (lang) => L(lang, "game", "खेल", "ਖੇਡ"),
        has: (x, v, lang, neg) => L(lang, `${x} ${neg ? "does not play" : "plays"} ${v}.`, `${x} ${v} ${neg ? "नहीं " : ""}खेलते हैं।`, `${x} ${v} ${neg ? "ਨਹੀਂ " : ""}ਖੇਡਦੇ ਹਨ।`),
        who: (v, lang) => L(lang, `the one who plays ${v}`, `${v} खेलने वाले व्यक्ति`, `${v} ਖੇਡਣ ਵਾਲੇ ਵਿਅਕਤੀ`),
        askOf: (x, lang) => L(lang, `Which game does ${x} play?`, `${x} कौन-सा खेल खेलते हैं?`, `${x} ਕਿਹੜੀ ਖੇਡ ਖੇਡਦੇ ਹਨ?`),
        intro: (list, lang) => L(lang, `Each of them plays a different game: ${list}.`, `हर व्यक्ति अलग खेल खेलता है: ${list}।`, `ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੀ ਖੇਡ ਖੇਡਦਾ ਹੈ: ${list}।`),
      };
    default:
      return {
        noun: (lang) => L(lang, "profession", "पेशा", "ਕਿੱਤਾ"),
        has: (x, v, lang, neg) => {
          const a = /^[AEIOU]/.test(v) ? "an" : "a";
          return L(lang, `${x} ${neg ? "is not" : "is"} ${a} ${v}.`, `${x} ${v} ${neg ? "नहीं " : ""}हैं।`, `${x} ${v} ${neg ? "ਨਹੀਂ " : ""}ਹਨ।`);
        },
        who: (v, lang) => L(lang, `the ${v}`, v, v),
        askOf: (x, lang) => L(lang, `What is the profession of ${x}?`, `${x} का पेशा क्या है?`, `${x} ਦਾ ਕਿੱਤਾ ਕੀ ਹੈ?`),
        intro: (list, lang) => L(lang, `Each of them has a different profession: ${list}.`, `हर व्यक्ति का पेशा अलग है: ${list}।`, `ਹਰ ਵਿਅਕਤੀ ਦਾ ਕਿੱਤਾ ਵੱਖਰਾ ਹੈ: ${list}।`),
      };
  }
}

export function attrWho(puz: Puzzle, a: string, lang: Lang): string {
  return familyText(puz.family.get(a)!).who(name(puz, a, lang), lang);
}

/** Attribute value as a sentence subject. */
function whoSubject(puz: Puzzle, a: string, lang: Lang): string {
  const s = attrWho(puz, a, lang);
  return lang === "en" ? cap(s) : s;
}

// ---------------------------------------------------------------------------
// Facing words

export function facingWord(puz: Puzzle, f: number, lang: Lang): string {
  if (puz.ctx.g.cyclic) return f === 0 ? L(lang, "the centre", "केंद्र", "ਕੇਂਦਰ") : L(lang, "outside", "बाहर", "ਬਾਹਰ");
  return f === 0 ? L(lang, "north", "उत्तर", "ਉੱਤਰ") : L(lang, "south", "दक्षिण", "ਦੱਖਣ");
}

/** "X faces north." */
export function facesSentence(puz: Puzzle, x: string, f: number, lang: Lang, neg = false): string {
  const w = facingWord(puz, f, lang);
  return L(lang, `${x} ${neg ? "does not face" : "faces"} ${w}.`, `${x} का मुख ${w} की ओर ${neg ? "नहीं " : ""}है।`, `${x} ਦਾ ਮੂੰਹ ${w} ਵੱਲ ${neg ? "ਨਹੀਂ " : ""}ਹੈ।`);
}

export function lineName(puz: Puzzle, line: number, lang: Lang): string {
  if (rings(puz)) return line === 0 ? L(lang, "the inner circle", "भीतरी वृत्त", "ਅੰਦਰਲੇ ਘੇਰੇ") : L(lang, "the outer circle", "बाहरी वृत्त", "ਬਾਹਰਲੇ ਘੇਰੇ");
  return L(lang, `row ${line + 1}`, `पंक्ति ${line + 1}`, `ਕਤਾਰ ${line + 1}`);
}

function roleSentence(x: string, role: string, neg: boolean, lang: Lang): string {
  switch (role) {
    case "CORNER":
      return L(lang, `${x} ${neg ? "does not sit" : "sits"} at a corner.`, `${x} किसी कोने पर ${sits("hi", neg)}।`, `${x} ਕਿਸੇ ਕੋਨੇ 'ਤੇ ${sits("pa", neg)}।`);
    case "MIDDLE":
      return L(lang, `${x} ${neg ? "does not sit" : "sits"} at the middle of a side.`, `${x} किसी भुजा के बीच में ${sits("hi", neg)}।`, `${x} ਕਿਸੇ ਪਾਸੇ ਦੇ ਵਿਚਕਾਰ ${sits("pa", neg)}।`);
    case "LONG":
      return L(lang, `${x} ${neg ? "does not sit" : "sits"} on a longer side.`, `${x} मेज़ की लंबी भुजा पर ${sits("hi", neg)}।`, `${x} ਮੇਜ਼ ਦੇ ਲੰਮੇ ਪਾਸੇ 'ਤੇ ${sits("pa", neg)}।`);
    default:
      return L(lang, `${x} ${neg ? "does not sit" : "sits"} on a shorter side.`, `${x} मेज़ की छोटी भुजा पर ${sits("hi", neg)}।`, `${x} ਮੇਜ਼ ਦੇ ਛੋਟੇ ਪਾਸੇ 'ਤੇ ${sits("pa", neg)}।`);
  }
}

function endPlace(puz: Puzzle, lang: Lang): string {
  return twoRows(puz)
    ? L(lang, "one of the extreme ends of a row", "किसी पंक्ति के एक छोर पर", "ਕਿਸੇ ਕਤਾਰ ਦੇ ਇੱਕ ਸਿਰੇ 'ਤੇ")
    : L(lang, "one of the extreme ends of the row", "पंक्ति के किसी एक छोर पर", "ਕਤਾਰ ਦੇ ਕਿਸੇ ਇੱਕ ਸਿਰੇ 'ਤੇ");
}

function countPersons(m: number, lang: Lang, seats: boolean): string {
  if (seats) return L(lang, m === 1 ? "one seat" : `${numWord(m, "en")} seats`, m === 1 ? "एक सीट" : `${numWord(m, "hi")} सीटें`, m === 1 ? "ਇੱਕ ਸੀਟ" : `${numWord(m, "pa")} ਸੀਟਾਂ`);
  return L(lang, m === 1 ? "one person" : `${numWord(m, "en")} persons`, m === 1 ? "एक व्यक्ति" : `${numWord(m, "hi")} व्यक्ति`, m === 1 ? "ਇੱਕ ਵਿਅਕਤੀ" : `${numWord(m, "pa")} ਵਿਅਕਤੀ`);
}

/** "Only two persons sit between X and Y." */
export function betweenSentence(x: string, y: string, m: number, lang: Lang, seats: boolean): string {
  const c = countPersons(m, lang, seats);
  if (seats) return L(lang, `There ${m === 1 ? "is" : "are"} only ${c} between ${x} and ${y}.`, `${x} और ${y} के बीच केवल ${c} ${m === 1 ? "है" : "हैं"}।`, `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ${c} ${m === 1 ? "ਹੈ" : "ਹਨ"}।`);
  return L(lang, `Only ${c} ${m === 1 ? "sits" : "sit"} between ${x} and ${y}.`, `${x} और ${y} के बीच केवल ${c} ${m === 1 ? "बैठा है" : "बैठे हैं"}।`, `${x} ਅਤੇ ${y} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ${c} ${m === 1 ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ"}।`);
}

export function clueSentence(puz: Puzzle, c: Clue, lang: Lang): string {
  const n = (id: string) => name(puz, id, lang);
  switch (c.t) {
    case "END":
      return L(lang, `${n(c.x)} sits at ${endPlace(puz, "en")}.`, `${n(c.x)} ${endPlace(puz, "hi")} बैठे हैं।`, `${n(c.x)} ${endPlace(puz, "pa")} ਬੈਠੇ ਹਨ।`);
    case "END_LINE":
      return L(lang, `${n(c.x)} sits at an extreme end of ${lineName(puz, c.line, "en")}.`, `${n(c.x)} ${lineName(puz, c.line, "hi")} के किसी एक छोर पर बैठे हैं।`, `${n(c.x)} ${lineName(puz, c.line, "pa")} ਦੇ ਕਿਸੇ ਇੱਕ ਸਿਰੇ 'ਤੇ ਬੈਠੇ ਹਨ।`);
    case "NOT_END":
      return L(lang, `${n(c.x)} does not sit at an extreme end${twoRows(puz) ? " of a row" : ""}.`, `${n(c.x)} किसी भी छोर पर नहीं बैठे हैं।`, `${n(c.x)} ਕਿਸੇ ਵੀ ਸਿਰੇ 'ਤੇ ਨਹੀਂ ਬੈਠੇ ਹਨ।`);
    case "NEITHER_END":
      return L(lang, `Neither ${n(c.x)} nor ${n(c.y)} sits at an extreme end.`, `न तो ${n(c.x)} और न ही ${n(c.y)} किसी छोर पर बैठे हैं।`, `ਨਾ ਤਾਂ ${n(c.x)} ਅਤੇ ਨਾ ਹੀ ${n(c.y)} ਕਿਸੇ ਸਿਰੇ 'ਤੇ ਬੈਠੇ ਹਨ।`);
    case "EITHER_END":
      return L(lang, `Only one of ${n(c.x)} and ${n(c.y)} sits at an extreme end.`, `${n(c.x)} और ${n(c.y)} में से केवल एक व्यक्ति किसी छोर पर बैठा है।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਵਿਅਕਤੀ ਕਿਸੇ ਸਿਰੇ 'ਤੇ ਬੈਠਾ ਹੈ।`);
    case "FROM_END": {
      const side = dirWord(c.side, lang);
      const sideAdj = c.side === "R" ? L(lang, "right", "दाएँ", "ਸੱਜੇ") : L(lang, "left", "बाएँ", "ਖੱਬੇ");
      if (c.k === 1) return L(lang, `${n(c.x)} sits at the extreme ${side} end of the row.`, `${n(c.x)} पंक्ति के ${sideAdj} छोर पर बैठे हैं।`, `${n(c.x)} ਕਤਾਰ ਦੇ ${sideAdj} ਸਿਰੇ 'ਤੇ ਬੈਠੇ ਹਨ।`);
      return L(lang, `${n(c.x)} sits ${ord(c.k, "en")} from the ${side} end of the row.`, `${n(c.x)} पंक्ति के ${sideAdj} छोर से ${ord(c.k, "hi")} स्थान पर बैठे हैं।`, `${n(c.x)} ਕਤਾਰ ਦੇ ${sideAdj} ਸਿਰੇ ਤੋਂ ${ord(c.k, "pa")} ਸਥਾਨ 'ਤੇ ਬੈਠੇ ਹਨ।`);
    }
    case "MIDDLE":
      return L(lang, `${n(c.x)} sits exactly in the middle of the row.`, `${n(c.x)} पंक्ति के ठीक बीच में बैठे हैं।`, `${n(c.x)} ਕਤਾਰ ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਬੈਠੇ ਹਨ।`);
    case "REL":
      return L(lang, `${n(c.x)} sits ${relPhrase(n(c.y), c.k, c.dir, "en")}.`, `${n(c.x)}, ${relPhrase(n(c.y), c.k, c.dir, "hi")} बैठे हैं।`, `${n(c.x)}, ${relPhrase(n(c.y), c.k, c.dir, "pa")} ਬੈਠੇ ਹਨ।`);
    case "NBR":
      return L(lang, `${n(c.x)} is an immediate neighbour of ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ठीक बगल में बैठे हैं।`, `${n(c.x)}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਬੈਠੇ ਹਨ।`);
    case "NOT_NBR":
      return L(lang, `${n(c.x)} is not an immediate neighbour of ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ठीक बगल में नहीं बैठे हैं।`, `${n(c.x)}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਨਹੀਂ ਬੈਠੇ ਹਨ।`);
    case "BETWEEN":
      return betweenSentence(n(c.x), n(c.y), c.m, lang, hasVacant(puz));
    case "BETWEEN_DIR": {
      const cnt = countPersons(c.m, lang, false);
      return L(
        lang,
        `Only ${cnt} ${c.m === 1 ? "sits" : "sit"} between ${n(c.x)} and ${n(c.y)} when counted from the ${dirWord(c.dir, "en")} of ${n(c.x)}.`,
        `${n(c.x)} के ${dirWord(c.dir, "hi")} ओर से गिनने पर ${n(c.x)} और ${n(c.y)} के बीच केवल ${cnt} ${c.m === 1 ? "बैठा है" : "बैठे हैं"}।`,
        `${n(c.x)} ਦੇ ${dirWord(c.dir, "pa")} ਪਾਸਿਓਂ ਗਿਣਨ 'ਤੇ ${n(c.x)} ਅਤੇ ${n(c.y)} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ${cnt} ${c.m === 1 ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ"}।`,
      );
    }
    case "OPP":
    case "NOT_OPP": {
      const neg = c.t === "NOT_OPP";
      if (facesEachOther(puz))
        return L(lang, `${n(c.x)} ${neg ? "does not face" : "faces"} ${n(c.y)}.`, `${n(c.x)} का मुख ${n(c.y)} की ओर ${neg ? "नहीं " : ""}है।`, `${n(c.x)} ਦਾ ਮੂੰਹ ${n(c.y)} ਵੱਲ ${neg ? "ਨਹੀਂ " : ""}ਹੈ।`);
      return L(lang, `${n(c.x)} ${neg ? "does not sit" : "sits"} opposite ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ठीक सामने ${sits("hi", neg)}।`, `${n(c.x)}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ${sits("pa", neg)}।`);
    }
    case "FACE":
      return facesSentence(puz, n(c.x), c.f, lang);
    case "SAME_FACE":
      return L(lang, `${n(c.x)} and ${n(c.y)} face the same direction.`, `${n(c.x)} और ${n(c.y)} का मुख एक ही दिशा में है।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਦਾ ਮੂੰਹ ਇੱਕੋ ਦਿਸ਼ਾ ਵੱਲ ਹੈ।`);
    case "DIFF_FACE":
      return L(lang, `${n(c.x)} and ${n(c.y)} face opposite directions.`, `${n(c.x)} और ${n(c.y)} का मुख विपरीत दिशाओं में है।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਦਾ ਮੂੰਹ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵੱਲ ਹੈ।`);
    case "LINE":
      return L(lang, `${n(c.x)} sits in ${lineName(puz, c.line, "en")}.`, `${n(c.x)} ${lineName(puz, c.line, "hi")} में बैठे हैं।`, `${n(c.x)} ${lineName(puz, c.line, "pa")} ਵਿੱਚ ਬੈਠੇ ਹਨ।`);
    case "SAME_LINE":
      if (rings(puz))
        return c.same
          ? L(lang, `${n(c.x)} and ${n(c.y)} sit in the same circle.`, `${n(c.x)} और ${n(c.y)} एक ही वृत्त में बैठे हैं।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਇੱਕੋ ਘੇਰੇ ਵਿੱਚ ਬੈਠੇ ਹਨ।`)
          : L(lang, `${n(c.x)} and ${n(c.y)} sit in different circles.`, `${n(c.x)} और ${n(c.y)} अलग-अलग वृत्तों में बैठे हैं।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਵੱਖ-ਵੱਖ ਘੇਰਿਆਂ ਵਿੱਚ ਬੈਠੇ ਹਨ।`);
      return c.same
        ? L(lang, `${n(c.x)} and ${n(c.y)} sit in the same row.`, `${n(c.x)} और ${n(c.y)} एक ही पंक्ति में बैठे हैं।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਇੱਕੋ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ।`)
        : L(lang, `${n(c.x)} and ${n(c.y)} sit in different rows.`, `${n(c.x)} और ${n(c.y)} अलग-अलग पंक्तियों में बैठे हैं।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਵੱਖ-ਵੱਖ ਕਤਾਰਾਂ ਵਿੱਚ ਬੈਠੇ ਹਨ।`);
    case "ROLE":
      return roleSentence(n(c.x), c.role, c.neg, lang);
    case "SAME_SIDE":
      return L(lang, `${n(c.x)} and ${n(c.y)} sit on the same side of the table.`, `${n(c.x)} और ${n(c.y)} मेज़ की एक ही भुजा पर बैठे हैं।`, `${n(c.x)} ਅਤੇ ${n(c.y)} ਮੇਜ਼ ਦੇ ਇੱਕੋ ਪਾਸੇ ਬੈਠੇ ਹਨ।`);
    case "ATTR":
      return familyText(puz.family.get(c.a)!).has(n(c.x), n(c.a), lang, c.neg);
    case "AREL":
      return L(lang, `${whoSubject(puz, c.a, "en")} sits ${relPhrase(n(c.y), c.k, c.dir, "en")}.`, `${whoSubject(puz, c.a, "hi")}, ${relPhrase(n(c.y), c.k, c.dir, "hi")} बैठे हैं।`, `${whoSubject(puz, c.a, "pa")}, ${relPhrase(n(c.y), c.k, c.dir, "pa")} ਬੈਠੇ ਹਨ।`);
    case "ANBR":
      return L(lang, `${whoSubject(puz, c.a, "en")} is an immediate neighbour of ${n(c.y)}.`, `${whoSubject(puz, c.a, "hi")}, ${n(c.y)} के ठीक बगल में बैठे हैं।`, `${whoSubject(puz, c.a, "pa")}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਬੈਠੇ ਹਨ।`);
    case "AOPP":
      if (facesEachOther(puz)) return L(lang, `${whoSubject(puz, c.a, "en")} faces ${n(c.y)}.`, `${whoSubject(puz, c.a, "hi")} का मुख ${n(c.y)} की ओर है।`, `${whoSubject(puz, c.a, "pa")} ਦਾ ਮੂੰਹ ${n(c.y)} ਵੱਲ ਹੈ।`);
      return L(lang, `${whoSubject(puz, c.a, "en")} sits opposite ${n(c.y)}.`, `${whoSubject(puz, c.a, "hi")}, ${n(c.y)} के ठीक सामने बैठे हैं।`, `${whoSubject(puz, c.a, "pa")}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਬੈਠੇ ਹਨ।`);
    case "AEND":
      return L(lang, `${whoSubject(puz, c.a, "en")} sits at ${endPlace(puz, "en")}.`, `${whoSubject(puz, c.a, "hi")} ${endPlace(puz, "hi")} बैठे हैं।`, `${whoSubject(puz, c.a, "pa")} ${endPlace(puz, "pa")} ਬੈਠੇ ਹਨ।`);
    case "VAC_NEXT":
      return L(
        lang,
        `The seat immediately to the ${dirWord(c.dir, "en")} of ${n(c.x)} is vacant.`,
        `${n(c.x)} के ठीक ${dirWord(c.dir, "hi")} ओर वाली सीट खाली है।`,
        `${n(c.x)} ਦੇ ਬਿਲਕੁਲ ${dirWord(c.dir, "pa")} ਪਾਸੇ ਵਾਲੀ ਸੀਟ ਖਾਲੀ ਹੈ।`,
      );
    case "VAC_BETWEEN":
      return L(
        lang,
        `Exactly ${c.m === 1 ? "one vacant seat is" : `${numWord(c.m, "en")} vacant seats are`} between ${n(c.x)} and ${n(c.y)}.`,
        `${n(c.x)} और ${n(c.y)} के बीच ठीक ${c.m === 1 ? "एक सीट खाली है" : `${numWord(c.m, "hi")} सीटें खाली हैं`}।`,
        `${n(c.x)} ਅਤੇ ${n(c.y)} ਦੇ ਵਿਚਕਾਰ ਠੀਕ ${c.m === 1 ? "ਇੱਕ ਸੀਟ ਖਾਲੀ ਹੈ" : `${numWord(c.m, "pa")} ਸੀਟਾਂ ਖਾਲੀ ਹਨ`}।`,
      );
  }
}

// ---------------------------------------------------------------------------
// Setup

function list(items: readonly string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  const and = L(lang, "and", "और", "ਅਤੇ");
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

function and(a: string, b: string, lang: Lang): string {
  return `${a} ${L(lang, "and", "और", "ਅਤੇ")} ${b}`;
}

function countCap(n: number, lang: Lang): string {
  const w = numWord(n, lang);
  return lang === "en" ? cap(w) : w;
}

export function setupText(puz: Puzzle, lang: Lang): string {
  const g = puz.ctx.g;
  const mode = puz.ctx.mode;
  const N = puz.persons.length;
  const names = list(puz.persons.map((p) => name(puz, p, lang)), lang);
  const who = L(lang, `${countCap(N, "en")} persons, ${names},`, `${countCap(N, "hi")} व्यक्ति, ${names},`, `${countCap(N, "pa")} ਵਿਅਕਤੀ, ${names},`);
  const notOrder = L(lang, "They are not necessarily seated in the same order.", "यह आवश्यक नहीं कि वे इसी क्रम में बैठे हों।", "ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਉਹ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਬੈਠੇ ਹੋਣ।");
  const zero = puz.rules.facingZeroCount;
  const parts: string[] = [];
  const someFace = (zeroWord: string, oneWord: string) => {
    const z = zero ?? 0;
    return L(
      lang,
      `Some of them face ${zeroWord} and the others face ${oneWord}; exactly ${numWord(z, "en")} of them face ${zeroWord}.`,
      `इनमें से कुछ का मुख ${zeroWord} की ओर है और बाकी का ${oneWord} की ओर; ठीक ${numWord(z, "hi")} व्यक्तियों का मुख ${zeroWord} की ओर है।`,
      `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੁਝ ਦਾ ਮੂੰਹ ${zeroWord} ਵੱਲ ਹੈ ਅਤੇ ਬਾਕੀਆਂ ਦਾ ${oneWord} ਵੱਲ; ਠੀਕ ${numWord(z, "pa")} ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ${zeroWord} ਵੱਲ ਹੈ।`,
    );
  };
  switch (g.kind) {
    case "ROW": {
      if (puz.vacant.length) {
        const S = g.seats;
        const V = puz.vacant.length;
        const face = facingWord(puz, mode === "SOUTH" ? 1 : 0, lang);
        parts.push(
          L(
            lang,
            `${who} sit in a straight row of ${numWord(S, "en")} seats facing ${face}. ${cap(numWord(V, "en"))} of the seats ${V === 1 ? "is" : "are"} vacant.`,
            `${who} ${numWord(S, "hi")} सीटों की एक सीधी पंक्ति में ${face} की ओर मुख करके बैठे हैं। ${numWord(V, "hi")} ${V === 1 ? "सीट खाली है" : "सीटें खाली हैं"}।`,
            `${who} ${numWord(S, "pa")} ਸੀਟਾਂ ਦੀ ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ${face} ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਬੈਠੇ ਹਨ। ${numWord(V, "pa")} ${V === 1 ? "ਸੀਟ ਖਾਲੀ ਹੈ" : "ਸੀਟਾਂ ਖਾਲੀ ਹਨ"}।`,
          ),
        );
        parts.push(
          L(
            lang,
            "Places to the left or right are counted seat by seat, so a vacant seat is also counted.",
            "बाएँ या दाएँ स्थान सीट-दर-सीट गिने जाते हैं, इसलिए खाली सीट भी गिनी जाती है।",
            "ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਸਥਾਨ ਸੀਟ-ਦਰ-ਸੀਟ ਗਿਣੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਖਾਲੀ ਸੀਟ ਵੀ ਗਿਣੀ ਜਾਂਦੀ ਹੈ।",
          ),
        );
      } else if (mode === "ROW_MIXED") {
        parts.push(L(lang, `${who} sit in a straight row.`, `${who} एक सीधी पंक्ति में बैठे हैं।`, `${who} ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ।`));
        parts.push(someFace(facingWord(puz, 0, lang), facingWord(puz, 1, lang)));
      } else {
        const face = facingWord(puz, mode === "SOUTH" ? 1 : 0, lang);
        parts.push(L(lang, `${who} sit in a straight row facing ${face}.`, `${who} एक सीधी पंक्ति में ${face} की ओर मुख करके बैठे हैं।`, `${who} ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ${face} ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਬੈਠੇ ਹਨ।`));
      }
      break;
    }
    case "CIRCLE":
    case "HEX": {
      const table = g.kind === "HEX" ? L(lang, "a hexagonal table, one on each side", "एक षट्भुजाकार मेज़ के चारों ओर, हर भुजा पर एक-एक", "ਇੱਕ ਛੇ-ਭੁਜੀ ਮੇਜ਼ ਦੁਆਲੇ, ਹਰ ਪਾਸੇ ਇੱਕ-ਇੱਕ") : L(lang, "a circular table", "एक गोल मेज़ के चारों ओर", "ਇੱਕ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ");
      if (mode === "RING_MIXED") {
        parts.push(L(lang, `${who} sit around ${table}.`, `${who} ${table} बैठे हैं।`, `${who} ${table} ਬੈਠੇ ਹਨ।`));
        parts.push(someFace(facingWord(puz, 0, lang), facingWord(puz, 1, lang)));
      } else {
        const towards = mode === "IN" ? L(lang, "facing the centre", "केंद्र की ओर मुख करके", "ਕੇਂਦਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ") : L(lang, "facing outside", "बाहर की ओर मुख करके", "ਬਾਹਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ");
        parts.push(L(lang, `${who} sit around ${table}, ${towards}.`, `${who} ${table} ${towards} बैठे हैं।`, `${who} ${table} ${towards} ਬੈਠੇ ਹਨ।`));
      }
      break;
    }
    case "SQUARE8":
    case "SQUARE_SIDES":
    case "SQUARE12":
    case "RECT6":
    case "RECT8": {
      const shape =
        g.kind === "SQUARE8"
          ? L(lang, "a square table; four of them sit at the four corners and four sit at the middle of the four sides", "एक वर्गाकार मेज़ के चारों ओर बैठे हैं; चार व्यक्ति चारों कोनों पर और चार व्यक्ति चारों भुजाओं के बीच में बैठे हैं", "ਇੱਕ ਵਰਗਾਕਾਰ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ; ਚਾਰ ਵਿਅਕਤੀ ਚਾਰੇ ਕੋਨਿਆਂ 'ਤੇ ਅਤੇ ਚਾਰ ਵਿਅਕਤੀ ਚਾਰੇ ਪਾਸਿਆਂ ਦੇ ਵਿਚਕਾਰ ਬੈਠੇ ਹਨ")
          : g.kind === "SQUARE_SIDES"
            ? L(lang, "a square table, two on each side", "एक वर्गाकार मेज़ के चारों ओर बैठे हैं, हर भुजा पर दो-दो", "ਇੱਕ ਵਰਗਾਕਾਰ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ, ਹਰ ਪਾਸੇ ਦੋ-ਦੋ")
            : g.kind === "SQUARE12"
              ? L(lang, "a square table; one sits at each corner and two sit on each side between the corners", "एक वर्गाकार मेज़ के चारों ओर बैठे हैं; हर कोने पर एक व्यक्ति और कोनों के बीच हर भुजा पर दो व्यक्ति बैठे हैं", "ਇੱਕ ਵਰਗਾਕਾਰ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ; ਹਰ ਕੋਨੇ 'ਤੇ ਇੱਕ ਵਿਅਕਤੀ ਅਤੇ ਕੋਨਿਆਂ ਦੇ ਵਿਚਕਾਰ ਹਰ ਪਾਸੇ ਦੋ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ")
              : g.kind === "RECT6"
                ? L(lang, "a rectangular table; two sit on each longer side and one sits on each shorter side", "एक आयताकार मेज़ के चारों ओर बैठे हैं; हर लंबी भुजा पर दो और हर छोटी भुजा पर एक व्यक्ति बैठे हैं", "ਇੱਕ ਆਇਤਾਕਾਰ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ; ਹਰ ਲੰਮੇ ਪਾਸੇ ਦੋ ਅਤੇ ਹਰ ਛੋਟੇ ਪਾਸੇ ਇੱਕ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ")
                : L(lang, "a rectangular table; three sit on each longer side and one sits on each shorter side", "एक आयताकार मेज़ के चारों ओर बैठे हैं; हर लंबी भुजा पर तीन और हर छोटी भुजा पर एक व्यक्ति बैठे हैं", "ਇੱਕ ਆਇਤਾਕਾਰ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ; ਹਰ ਲੰਮੇ ਪਾਸੇ ਤਿੰਨ ਅਤੇ ਹਰ ਛੋਟੇ ਪਾਸੇ ਇੱਕ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ");
      parts.push(L(lang, `${who} sit around ${shape}.`, `${who} ${shape}।`, `${who} ${shape}।`));
      if (g.kind === "SQUARE12")
        parts.push(
          L(
            lang,
            "A person on a side sits opposite the person directly across the table, and persons at diagonally opposite corners sit opposite each other.",
            "किसी भुजा पर बैठा व्यक्ति मेज़ के ठीक सामने वाले व्यक्ति के विपरीत बैठा माना जाता है, और आमने-सामने के (विकर्ण) कोनों पर बैठे व्यक्ति एक-दूसरे के विपरीत बैठे हैं।",
            "ਕਿਸੇ ਪਾਸੇ ਬੈਠਾ ਵਿਅਕਤੀ ਮੇਜ਼ ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਵਾਲੇ ਵਿਅਕਤੀ ਦੇ ਉਲਟ ਬੈਠਾ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਤਿਰਛੇ ਆਮ੍ਹੋ-ਸਾਹਮਣੇ ਕੋਨਿਆਂ 'ਤੇ ਬੈਠੇ ਵਿਅਕਤੀ ਇੱਕ-ਦੂਜੇ ਦੇ ਉਲਟ ਬੈਠੇ ਹਨ।",
          ),
        );
      if (mode === "IN") parts.push(L(lang, "All of them face the centre.", "सभी का मुख केंद्र की ओर है।", "ਸਾਰਿਆਂ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਹੈ।"));
      else if (mode === "OUT") parts.push(L(lang, "All of them face outside.", "सभी का मुख बाहर की ओर है।", "ਸਾਰਿਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਹੈ।"));
      else if (mode === "ROLE")
        parts.push(
          g.kind.startsWith("RECT")
            ? L(lang, "Those on the shorter sides face the centre and those on the longer sides face outside.", "छोटी भुजाओं पर बैठे व्यक्तियों का मुख केंद्र की ओर है और लंबी भुजाओं पर बैठे व्यक्तियों का मुख बाहर की ओर है।", "ਛੋਟੇ ਪਾਸਿਆਂ 'ਤੇ ਬੈਠੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਹੈ ਅਤੇ ਲੰਮੇ ਪਾਸਿਆਂ 'ਤੇ ਬੈਠੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਹੈ।")
            : L(lang, "Those at the corners face the centre and those at the middle of the sides face outside.", "कोनों पर बैठे व्यक्तियों का मुख केंद्र की ओर है और भुजाओं के बीच में बैठे व्यक्तियों का मुख बाहर की ओर है।", "ਕੋਨਿਆਂ 'ਤੇ ਬੈਠੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਹੈ ਅਤੇ ਪਾਸਿਆਂ ਦੇ ਵਿਚਕਾਰ ਬੈਠੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਹੈ।"),
        );
      else parts.push(someFace(facingWord(puz, 0, lang), facingWord(puz, 1, lang)));
      break;
    }
    case "PARALLEL": {
      const k = g.lineLen;
      if (puz.vacant.length) {
        const V = puz.vacant.length;
        parts.push(
          L(
            lang,
            `${who} sit in two parallel rows of ${numWord(k, "en")} seats each. Row 1 is to the north of row 2, and the seats at the same position in the two rows are opposite each other. ${cap(numWord(V, "en"))} of the seats ${V === 1 ? "is" : "are"} vacant.`,
            `${who} ${numWord(k, "hi")}-${numWord(k, "hi")} सीटों की दो समानांतर पंक्तियों में बैठे हैं। पंक्ति 1, पंक्ति 2 के उत्तर में है, और दोनों पंक्तियों में एक ही स्थान की सीटें एक-दूसरे के ठीक सामने हैं। ${numWord(V, "hi")} ${V === 1 ? "सीट खाली है" : "सीटें खाली हैं"}।`,
            `${who} ${numWord(k, "pa")}-${numWord(k, "pa")} ਸੀਟਾਂ ਦੀਆਂ ਦੋ ਸਮਾਨਾਂਤਰ ਕਤਾਰਾਂ ਵਿੱਚ ਬੈਠੇ ਹਨ। ਕਤਾਰ 1, ਕਤਾਰ 2 ਦੇ ਉੱਤਰ ਵਿੱਚ ਹੈ, ਅਤੇ ਦੋਵਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਇੱਕੋ ਸਥਾਨ ਦੀਆਂ ਸੀਟਾਂ ਇੱਕ-ਦੂਜੇ ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਹਨ। ${numWord(V, "pa")} ${V === 1 ? "ਸੀਟ ਖਾਲੀ ਹੈ" : "ਸੀਟਾਂ ਖਾਲੀ ਹਨ"}।`,
          ),
        );
        parts.push(
          L(
            lang,
            "Places to the left or right are counted seat by seat, so a vacant seat is also counted.",
            "बाएँ या दाएँ स्थान सीट-दर-सीट गिने जाते हैं, इसलिए खाली सीट भी गिनी जाती है।",
            "ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਸਥਾਨ ਸੀਟ-ਦਰ-ਸੀਟ ਗਿਣੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਖਾਲੀ ਸੀਟ ਵੀ ਗਿਣੀ ਜਾਂਦੀ ਹੈ।",
          ),
        );
      } else
        parts.push(
          L(
            lang,
            `${who} sit in two parallel rows of ${numWord(k, "en")} persons each. Row 1 is to the north of row 2, and persons at the same position in the two rows sit opposite each other.`,
            `${who} ${numWord(k, "hi")}-${numWord(k, "hi")} व्यक्तियों की दो समानांतर पंक्तियों में बैठे हैं। पंक्ति 1, पंक्ति 2 के उत्तर में है, और दोनों पंक्तियों में एक ही स्थान पर बैठे व्यक्ति एक-दूसरे के ठीक सामने हैं।`,
            `${who} ${numWord(k, "pa")}-${numWord(k, "pa")} ਵਿਅਕਤੀਆਂ ਦੀਆਂ ਦੋ ਸਮਾਨਾਂਤਰ ਕਤਾਰਾਂ ਵਿੱਚ ਬੈਠੇ ਹਨ। ਕਤਾਰ 1, ਕਤਾਰ 2 ਦੇ ਉੱਤਰ ਵਿੱਚ ਹੈ, ਅਤੇ ਦੋਵਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਇੱਕੋ ਸਥਾਨ 'ਤੇ ਬੈਠੇ ਵਿਅਕਤੀ ਇੱਕ-ਦੂਜੇ ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਹਨ।`,
          ),
        );
      if (mode === "FACE_TO_FACE")
        parts.push(
          L(
            lang,
            puz.vacant.length ? "Persons in row 1 face south and persons in row 2 face north." : "Persons in row 1 face south and persons in row 2 face north, so each person faces the person opposite.",
            "पंक्ति 1 के व्यक्तियों का मुख दक्षिण की ओर और पंक्ति 2 के व्यक्तियों का मुख उत्तर की ओर है, इसलिए हर व्यक्ति का मुख अपने सामने वाले व्यक्ति की ओर है।",
            "ਕਤਾਰ 1 ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਦੱਖਣ ਵੱਲ ਅਤੇ ਕਤਾਰ 2 ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਉੱਤਰ ਵੱਲ ਹੈ, ਇਸ ਲਈ ਹਰ ਵਿਅਕਤੀ ਦਾ ਮੂੰਹ ਆਪਣੇ ਸਾਹਮਣੇ ਵਾਲੇ ਵਿਅਕਤੀ ਵੱਲ ਹੈ।",
          ),
        );
      else parts.push(someFace(facingWord(puz, 0, lang), facingWord(puz, 1, lang)));
      break;
    }
    case "RINGS": {
      const k = g.lineLen;
      parts.push(
        L(
          lang,
          `${who} sit in two concentric circles, ${numWord(k, "en")} in the inner circle and ${numWord(k, "en")} in the outer circle. Each person in the inner circle sits directly opposite one person in the outer circle.`,
          `${who} दो संकेंद्रित वृत्तों में बैठे हैं, ${numWord(k, "hi")} भीतरी वृत्त में और ${numWord(k, "hi")} बाहरी वृत्त में। भीतरी वृत्त का हर व्यक्ति बाहरी वृत्त के एक व्यक्ति के ठीक सामने बैठा है।`,
          `${who} ਦੋ ਇੱਕ-ਕੇਂਦਰੀ ਘੇਰਿਆਂ ਵਿੱਚ ਬੈਠੇ ਹਨ, ${numWord(k, "pa")} ਅੰਦਰਲੇ ਘੇਰੇ ਵਿੱਚ ਅਤੇ ${numWord(k, "pa")} ਬਾਹਰਲੇ ਘੇਰੇ ਵਿੱਚ। ਅੰਦਰਲੇ ਘੇਰੇ ਦਾ ਹਰ ਵਿਅਕਤੀ ਬਾਹਰਲੇ ਘੇਰੇ ਦੇ ਇੱਕ ਵਿਅਕਤੀ ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਬੈਠਾ ਹੈ।`,
        ),
      );
      if (mode === "RINGS")
        parts.push(
          L(
            lang,
            "Persons in the inner circle face outside and persons in the outer circle face the centre, so each person faces the person opposite.",
            "भीतरी वृत्त के व्यक्तियों का मुख बाहर की ओर और बाहरी वृत्त के व्यक्तियों का मुख केंद्र की ओर है, इसलिए हर व्यक्ति का मुख अपने सामने वाले व्यक्ति की ओर है।",
            "ਅੰਦਰਲੇ ਘੇਰੇ ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਅਤੇ ਬਾਹਰਲੇ ਘੇਰੇ ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਹੈ, ਇਸ ਲਈ ਹਰ ਵਿਅਕਤੀ ਦਾ ਮੂੰਹ ਆਪਣੇ ਸਾਹਮਣੇ ਵਾਲੇ ਵਿਅਕਤੀ ਵੱਲ ਹੈ।",
          ),
        );
      else
        parts.push(
          L(
            lang,
            "Persons in the inner circle face outside; in the outer circle some face the centre and the others face outside.",
            "भीतरी वृत्त के व्यक्तियों का मुख बाहर की ओर है; बाहरी वृत्त में कुछ का मुख केंद्र की ओर है और बाकी का बाहर की ओर।",
            "ਅੰਦਰਲੇ ਘੇਰੇ ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਹੈ; ਬਾਹਰਲੇ ਘੇਰੇ ਵਿੱਚ ਕੁਝ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਹੈ ਅਤੇ ਬਾਕੀਆਂ ਦਾ ਬਾਹਰ ਵੱਲ।",
          ),
        );
      break;
    }
  }
  if (puz.rules.alternate || puz.rules.noTwoWomen) {
    const men = puz.persons.filter((_, i) => puz.gender[i] === "M").map((p) => name(puz, p, lang));
    const women = puz.persons.filter((_, i) => puz.gender[i] === "F").map((p) => name(puz, p, lang));
    parts.push(L(lang, `${list(men, "en")} are men and ${list(women, "en")} are women.`, `${list(men, "hi")} पुरुष हैं और ${list(women, "hi")} महिलाएँ हैं।`, `${list(men, "pa")} ਪੁਰਸ਼ ਹਨ ਅਤੇ ${list(women, "pa")} ਔਰਤਾਂ ਹਨ।`));
    if (puz.rules.alternate) parts.push(L(lang, "Men and women sit alternately.", "पुरुष और महिलाएँ एक-एक करके बारी-बारी से बैठे हैं।", "ਪੁਰਸ਼ ਅਤੇ ਔਰਤਾਂ ਵਾਰੀ-ਵਾਰੀ ਬੈਠੇ ਹਨ।"));
    else parts.push(L(lang, "No two women sit next to each other.", "कोई भी दो महिलाएँ एक-दूसरे के बगल में नहीं बैठी हैं।", "ਕੋਈ ਵੀ ਦੋ ਔਰਤਾਂ ਇੱਕ-ਦੂਜੇ ਦੇ ਨਾਲ ਨਹੀਂ ਬੈਠੀਆਂ ਹਨ।"));
  }
  if (puz.rules.lineOfPerson) {
    const fixed = puz.rules.lineOfPerson;
    const members = (line: number) => list(puz.persons.filter((_, i) => fixed[i] === line).map((p) => name(puz, p, lang)), lang);
    parts.push(
      L(
        lang,
        `${members(0)} sit in ${lineName(puz, 0, "en")}, and ${members(1)} sit in ${lineName(puz, 1, "en")}.`,
        `${members(0)} ${lineName(puz, 0, "hi")} में बैठे हैं, और ${members(1)} ${lineName(puz, 1, "hi")} में बैठे हैं।`,
        `${members(0)} ${lineName(puz, 0, "pa")} ਵਿੱਚ ਬੈਠੇ ਹਨ, ਅਤੇ ${members(1)} ${lineName(puz, 1, "pa")} ਵਿੱਚ ਬੈਠੇ ਹਨ।`,
      ),
    );
  }
  if (puz.rules.couples) {
    const pairsText = puz.rules.couples.map(([m, f]) => and(name(puz, puz.persons[m]!, lang), name(puz, puz.persons[f]!, lang), lang));
    parts.push(
      L(
        lang,
        `There are ${numWord(pairsText.length, "en")} married couples among them: ${pairsText.join("; ")}. Each couple sits side by side.`,
        `इनमें ${numWord(pairsText.length, "hi")} विवाहित जोड़े हैं: ${pairsText.join("; ")}। हर जोड़ा अगल-बगल बैठा है।`,
        `ਇਨ੍ਹਾਂ ਵਿੱਚ ${numWord(pairsText.length, "pa")} ਵਿਆਹੇ ਜੋੜੇ ਹਨ: ${pairsText.join("; ")}। ਹਰ ਜੋੜਾ ਨਾਲ-ਨਾਲ ਬੈਠਾ ਹੈ।`,
      ),
    );
  }
  for (const fam of puz.attrs) {
    const def = puz.family.get(fam[0]!)!;
    parts.push(familyText(def).intro(list(fam.map((a) => name(puz, a, lang)), lang), lang));
  }
  parts.push(notOrder);
  void freeFacing;
  return parts.join(" ");
}

export function cluesHeading(lang: Lang): string {
  return L(lang, "Study the following information carefully and answer the question.", "निम्नलिखित जानकारी को ध्यान से पढ़कर प्रश्न का उत्तर दीजिए।", "ਹੇਠ ਲਿਖੀ ਜਾਣਕਾਰੀ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹ ਕੇ ਪ੍ਰਸ਼ਨ ਦਾ ਉੱਤਰ ਦਿਓ।");
}
