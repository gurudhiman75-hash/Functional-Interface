/**
 * SEA-001 serves a frozen review pool whose stems hold only the final question
 * (for example "How many persons sit between D and F ...?"). The setup text and
 * clue sentences live on the source caselets and were never shown, so the
 * questions could not be solved. This wrapper rebuilds the same deterministic
 * caselets, then puts "setup + numbered clues + question" into the served stem
 * in en/hi/pa. Frozen files are untouched; options and answers never change.
 */
import { localizeSea001NativeNames } from "./localization-name-pack-v2.ts";
import { SEA_001_BLUEPRINTS } from "./manifest.ts";
import { generateSeaCp001Caselet } from "./generation/caselet-assembler.ts";
import { SEA_CP002_BLUEPRINTS, generateMixedFacingCaselet } from "./cp002/generator.ts";
import { SEA_CP003_BLUEPRINTS, generateCircularCaselet } from "./cp003/generator.ts";
import { SEA_CP004_BLUEPRINTS, generateOutwardCaselet } from "./cp004/generator.ts";
import { SEA_CP005_BLUEPRINTS, generateMixedCircleCaselet } from "./cp005/generator.ts";

type Lang = "en" | "hi" | "pa";
type CaseletText = { setupText: string; clueTexts: readonly string[]; solved: string };

let CACHE: Map<string, CaseletText> | null = null;

function caseletMap(): Map<string, CaseletText> {
  if (CACHE) return CACHE;
  const map = new Map<string, CaseletText>();
  const add = (c: any) => map.set(String(c.caseletId), {
    setupText: c.setupText,
    clueTexts: c.clueTexts,
    solved: String(typeof c.diagramText === "string" ? c.diagramText : c.diagram?.text ?? ""),
  });
  for (const b of SEA_001_BLUEPRINTS) for (let s = 0; s < 4; s++) add(generateSeaCp001Caselet({ blueprintId: b, seed: `SEA-ENG-REVIEW-CP1-${b}-${s}` }));
  for (const b of SEA_CP002_BLUEPRINTS) for (let s = 0; s < 4; s++) add(generateMixedFacingCaselet(`SEA-ENG-REVIEW-CP2-${b}-${s}`, b));
  for (const b of SEA_CP003_BLUEPRINTS) for (let s = 0; s < 4; s++) add(generateCircularCaselet(`SEA-ENG-REVIEW-CP3-${b}-${s}`, b));
  for (const b of SEA_CP004_BLUEPRINTS) for (let s = 0; s < 4; s++) add(generateOutwardCaselet(`SEA-ENG-REVIEW-CP4-${b}-${s}`, b));
  for (const b of SEA_CP005_BLUEPRINTS) for (let s = 0; s < 4; s++) add(generateMixedCircleCaselet(`SEA-ENG-REVIEW-CP5-${b}-${s}`, b));
  CACHE = map;
  return map;
}

export function sea001CaseletIdOfItem(canonicalItemId: string): string {
  return canonicalItemId.slice(0, canonicalItemId.lastIndexOf(":"));
}

const ORD_HI = ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें"];
const ORD_PA = ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ"];
const P = "([A-Za-z][A-Za-z0-9]*)";
const ORD = "(\\d+)(?:st|nd|rd|th)";

const DIR_HI: Record<string, string> = { north: "उत्तर", south: "दक्षिण" };
const DIR_PA: Record<string, string> = { north: "ਉੱਤਰ", south: "ਦੱਖਣ" };
const LM_HI: Record<string, string> = { entrance: "प्रवेश-द्वार", stage: "मंच", door: "दरवाज़े" };
const LM_PA: Record<string, string> = { entrance: "ਪ੍ਰਵੇਸ਼-ਦੁਆਰ", stage: "ਸਟੇਜ", door: "ਦਰਵਾਜ਼ੇ" };

function ordHi(n: string) { return ORD_HI[Number(n)] ?? `${n}वें`; }
function ordPa(n: string) { return ORD_PA[Number(n)] ?? `${n}ਵੇਂ`; }

type Rule = [RegExp, (m: RegExpMatchArray, l: "hi" | "pa") => string];
const t = (l: "hi" | "pa", hi: string, pa: string) => (l === "hi" ? hi : pa);

const RULES: Rule[] = [
  [new RegExp(`^${P} sits ${ORD} from the (left|right) end\\.$`), (m, l) =>
    t(l, `${m[1]} ${m[3] === "left" ? "बाएँ" : "दाएँ"} छोर से ${ordHi(m[2]!)} स्थान पर बैठा है।`, `${m[1]} ${m[3] === "left" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਸਿਰੇ ਤੋਂ ${ordPa(m[2]!)} ਸਥਾਨ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits at position (\\d+) from the left end\\.$`), (m, l) =>
    t(l, `${m[1]} बाएँ छोर से ${ordHi(m[2]!)} स्थान पर बैठा है।`, `${m[1]} ਖੱਬੇ ਸਿਰੇ ਤੋਂ ${ordPa(m[2]!)} ਸਥਾਨ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits at one of the (?:extreme )?ends\\.$`), (m, l) =>
    t(l, `${m[1]} किसी एक छोर पर बैठा है।`, `${m[1]} ਕਿਸੇ ਇੱਕ ਸਿਰੇ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits in a middle seat\\.$`), (m, l) =>
    t(l, `${m[1]} बीच की किसी सीट पर बैठा है।`, `${m[1]} ਵਿਚਕਾਰਲੀ ਕਿਸੇ ਸੀਟ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits immediately (left|right) of ${P}\\.$`), (m, l) => relImm(m, l)],
  [new RegExp(`^${P} sits immediately to the (left|right) of ${P}\\.$`), (m, l) => relImm(m, l)],
  [new RegExp(`^${P} sits ${ORD} to the (left|right) of ${P}\\.$`), (m, l) =>
    t(l, `${m[1]}, ${m[4]} के ${m[3] === "left" ? "बाईं" : "दाईं"} ओर ${ordHi(m[2]!)} स्थान पर बैठा है।`, `${m[1]}, ${m[4]} ਦੇ ${m[3] === "left" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਪਾਸੇ ${ordPa(m[2]!)} ਸਥਾਨ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits (?:next to|adjacent to) ${P}\\.$`), (m, l) =>
    t(l, `${m[1]}, ${m[2]} के बगल में बैठा है।`, `${m[1]}, ${m[2]} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} does not sit (?:next to|adjacent to) ${P}\\.$`), (m, l) =>
    t(l, `${m[1]}, ${m[2]} के बगल में नहीं बैठा है।`, `${m[1]}, ${m[2]} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਨਹੀਂ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} sits opposite ${P}\\.$`), (m, l) =>
    t(l, `${m[1]}, ${m[2]} के ठीक सामने बैठा है।`, `${m[1]}, ${m[2]} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^Exactly (\\d+) persons? sits? between ${P} and ${P}\\.$`), (m, l) => {
    const one = m[1] === "1";
    return t(l, `${m[2]} और ${m[3]} के बीच ठीक ${m[1]} व्यक्ति ${one ? "बैठा है" : "बैठे हैं"}।`, `${m[2]} ਅਤੇ ${m[3]} ਦੇ ਵਿਚਕਾਰ ਠੀਕ ${m[1]} ਵਿਅਕਤੀ ${one ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ"}।`);
  }],
  [new RegExp(`^Exactly (\\d+) persons? sits? between ${P} and ${P} when counted (clockwise|anticlockwise) from ${P}\\.$`), (m, l) => {
    const one = m[1] === "1";
    const cw = m[4] === "clockwise";
    return t(l, `${m[5]} से ${cw ? "घड़ी की दिशा में" : "घड़ी की विपरीत दिशा में"} गिनने पर ${m[2]} और ${m[3]} के बीच ठीक ${m[1]} व्यक्ति ${one ? "बैठा है" : "बैठे हैं"}।`,
      `${m[5]} ਤੋਂ ${cw ? "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ" : "ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ"} ਗਿਣਨ 'ਤੇ ${m[2]} ਅਤੇ ${m[3]} ਦੇ ਵਿਚਕਾਰ ਠੀਕ ${m[1]} ਵਿਅਕਤੀ ${one ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ"}।`);
  }],
  [new RegExp(`^${P} sits immediately (clockwise|anticlockwise) from ${P}\\.$`), (m, l) => {
    const cw = m[2] === "clockwise";
    return t(l, `${m[1]}, ${m[3]} से ${cw ? "घड़ी की दिशा में" : "घड़ी की विपरीत दिशा में"} ठीक अगले स्थान पर बैठा है।`,
      `${m[1]}, ${m[3]} ਤੋਂ ${cw ? "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ" : "ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ"} ਬਿਲਕੁਲ ਅਗਲੇ ਸਥਾਨ 'ਤੇ ਬੈਠਾ ਹੈ।`);
  }],
  [new RegExp(`^${P} sits ${ORD} (clockwise|anticlockwise) from ${P}\\.$`), (m, l) => {
    const cw = m[3] === "clockwise";
    return t(l, `${m[1]}, ${m[4]} से ${cw ? "घड़ी की दिशा में" : "घड़ी की विपरीत दिशा में"} ${ordHi(m[2]!)} स्थान पर बैठा है।`,
      `${m[1]}, ${m[4]} ਤੋਂ ${cw ? "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ" : "ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ"} ${ordPa(m[2]!)} ਸਥਾਨ 'ਤੇ ਬੈਠਾ ਹੈ।`);
  }],
  [new RegExp(`^${P} sits at the seat nearest the (entrance|stage|door)\\.$`), (m, l) =>
    t(l, `${m[1]}, ${LM_HI[m[2]!]} के सबसे पास वाली सीट पर बैठा है।`, `${m[1]}, ${LM_PA[m[2]!]} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਵਾਲੀ ਸੀਟ 'ਤੇ ਬੈਠਾ ਹੈ।`)],
  [new RegExp(`^${P} faces (north|south)\\.$`), (m, l) =>
    t(l, `${m[1]} का मुख ${DIR_HI[m[2]!]} की ओर है।`, `${m[1]} ਦਾ ਮੂੰਹ ${DIR_PA[m[2]!]} ਵੱਲ ਹੈ।`)],
  [new RegExp(`^${P} faces (the centre|outward)\\.$`), (m, l) => t(l, `${m[1]} का मुख ${m[2] === "outward" ? "बाहर" : "केंद्र"} की ओर है।`, `${m[1]} ਦਾ ਮੂੰਹ ${m[2] === "outward" ? "ਬਾਹਰ" : "ਕੇਂਦਰ"} ਵੱਲ ਹੈ।`)],
  [new RegExp(`^${P} and ${P} face the same direction\\.$`), (m, l) =>
    t(l, `${m[1]} और ${m[2]} का मुख एक ही दिशा में है।`, `${m[1]} ਅਤੇ ${m[2]} ਦਾ ਮੂੰਹ ਇੱਕੋ ਦਿਸ਼ਾ ਵੱਲ ਹੈ।`)],
  [new RegExp(`^${P} and ${P} face opposite directions\\.$`), (m, l) =>
    t(l, `${m[1]} और ${m[2]} का मुख विपरीत दिशाओं में है।`, `${m[1]} ਅਤੇ ${m[2]} ਦਾ ਮੂੰਹ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵੱਲ ਹੈ।`)],
  [new RegExp(`^If ${P} faces (the centre|outward), ${P} faces (the centre|outward); otherwise, ${P} faces (the centre|outward)\\.$`), (m, l) => {
    const d = (x: string) => t(l, x === "outward" ? "बाहर" : "केंद्र", x === "outward" ? "ਬਾਹਰ" : "ਕੇਂਦਰ");
    return t(l, `यदि ${m[1]} का मुख ${d(m[2]!)} की ओर है, तो ${m[3]} का मुख ${d(m[4]!)} की ओर है; अन्यथा ${m[5]} का मुख ${d(m[6]!)} की ओर है।`,
      `ਜੇ ${m[1]} ਦਾ ਮੂੰਹ ${d(m[2]!)} ਵੱਲ ਹੈ, ਤਾਂ ${m[3]} ਦਾ ਮੂੰਹ ${d(m[4]!)} ਵੱਲ ਹੈ; ਨਹੀਂ ਤਾਂ ${m[5]} ਦਾ ਮੂੰਹ ${d(m[6]!)} ਵੱਲ ਹੈ।`);
  }],
];

function relImm(m: RegExpMatchArray, l: "hi" | "pa"): string {
  const left = m[2] === "left";
  return t(l, `${m[1]}, ${m[3]} के ठीक ${left ? "बाईं" : "दाईं"} ओर बैठा है।`, `${m[1]}, ${m[3]} ਦੇ ਬਿਲਕੁਲ ${left ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਪਾਸੇ ਬੈਠਾ ਹੈ।`);
}

export function translateSea001Clue(rawClue: string, lang: "hi" | "pa"): string {
  const clue = rawClue.replace(/ second /, " 2nd ").replace(/ third /, " 3rd ");
  for (const [re, fn] of RULES) {
    const m = clue.match(re);
    if (m) return fn(m, lang);
  }
  throw new Error(`SEA-001 clue has no ${lang} template: ${clue}`);
}

const SETUP_RULES: Array<[RegExp, (m: RegExpMatchArray, l: "hi" | "pa") => string]> = [
  [/^(\d+) persons sit in a straight row, all facing (north|south)\. Their positions are determined by the following clues\.$/, (m, l) =>
    t(l, `${m[1]} व्यक्ति एक सीधी पंक्ति में बैठे हैं और सभी का मुख ${DIR_HI[m[2]!]} की ओर है। उनके स्थान नीचे दिए गए संकेतों से तय होते हैं।`,
      `${m[1]} ਵਿਅਕਤੀ ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ ਅਤੇ ਸਭ ਦਾ ਮੂੰਹ ${DIR_PA[m[2]!]} ਵੱਲ ਹੈ। ਉਨ੍ਹਾਂ ਦੇ ਸਥਾਨ ਹੇਠਾਂ ਦਿੱਤੇ ਸੰਕੇਤਾਂ ਤੋਂ ਤੈਅ ਹੁੰਦੇ ਹਨ।`)],
  [/^(\d+) persons—(.+)—are sitting in a straight row\. Some face north and the others face south\. They are not necessarily seated in alphabetical order\.$/, (m, l) =>
    t(l, `${m[1]} व्यक्ति (${m[2]}) एक सीधी पंक्ति में बैठे हैं। कुछ का मुख उत्तर की ओर और बाकी का मुख दक्षिण की ओर है। वे ज़रूरी नहीं कि वर्णमाला क्रम में बैठे हों।`,
      `${m[1]} ਵਿਅਕਤੀ (${m[2]}) ਇੱਕ ਸਿੱਧੀ ਕਤਾਰ ਵਿੱਚ ਬੈਠੇ ਹਨ। ਕੁਝ ਦਾ ਮੂੰਹ ਉੱਤਰ ਵੱਲ ਅਤੇ ਬਾਕੀਆਂ ਦਾ ਮੂੰਹ ਦੱਖਣ ਵੱਲ ਹੈ। ਉਹ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਵਰਣਮਾਲਾ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਬੈਠੇ ਹੋਣ।`)],
  [/^(\d+) persons—(.+)—are sitting around a circular table, facing (the centre|outward), but not necessarily in the same order\.(?: An? (entrance|stage|door) is shown at the top of the diagram\.)?$/, (m, l) => {
    const face = t(l, m[3] === "outward" ? "बाहर की ओर" : "केंद्र की ओर", m[3] === "outward" ? "ਬਾਹਰ ਵੱਲ" : "ਕੇਂਦਰ ਵੱਲ");
    const lm = m[4] ? t(l, ` मेज़ के ऊपरी भाग के पास ${LM_HI[m[4]]} स्थित है।`, ` ਮੇਜ਼ ਦੇ ਉੱਪਰਲੇ ਹਿੱਸੇ ਕੋਲ ${LM_PA[m[4]]} ਹੈ।`) : "";
    return t(l, `${m[1]} व्यक्ति (${m[2]}) एक गोल मेज़ के चारों ओर ${face} मुख करके बैठे हैं, पर ज़रूरी नहीं कि इसी क्रम में हों।${lm}`,
      `${m[1]} ਵਿਅਕਤੀ (${m[2]}) ਇੱਕ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ${face} ਮੂੰਹ ਕਰਕੇ ਬੈਠੇ ਹਨ, ਪਰ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਇਸੇ ਕ੍ਰਮ ਵਿੱਚ ਹੋਣ।${lm}`);
  }],
  [/^(\d+) persons—(.+)—are sitting around a circular table\. Some face the centre and the others face outward\. They are not necessarily seated in alphabetical order\.$/, (m, l) =>
    t(l, `${m[1]} व्यक्ति (${m[2]}) एक गोल मेज़ के चारों ओर बैठे हैं। कुछ का मुख केंद्र की ओर और बाकी का मुख बाहर की ओर है। वे ज़रूरी नहीं कि वर्णमाला क्रम में बैठे हों।`,
      `${m[1]} ਵਿਅਕਤੀ (${m[2]}) ਇੱਕ ਗੋਲ ਮੇਜ਼ ਦੁਆਲੇ ਬੈਠੇ ਹਨ। ਕੁਝ ਦਾ ਮੂੰਹ ਕੇਂਦਰ ਵੱਲ ਅਤੇ ਬਾਕੀਆਂ ਦਾ ਮੂੰਹ ਬਾਹਰ ਵੱਲ ਹੈ। ਉਹ ਜ਼ਰੂਰੀ ਨਹੀਂ ਕਿ ਵਰਣਮਾਲਾ ਦੇ ਕ੍ਰਮ ਵਿੱਚ ਬੈਠੇ ਹੋਣ।`)],
];

export function translateSea001Setup(setup: string, lang: "hi" | "pa"): string {
  for (const [re, fn] of SETUP_RULES) {
    const m = setup.match(re);
    if (m) return fn(m, lang);
  }
  throw new Error(`SEA-001 setup has no ${lang} template: ${setup}`);
}

/** English setup: the diagram is not served, so describe the landmark in words. */
function englishSetup(setup: string): string {
  return setup.replace(/ (An?) (entrance|stage|door) is shown at the top of the diagram\./, (_s, a, lm) => ` ${a} ${lm} is located near the top of the table.`);
}

export function sea001SetupAndClues(canonicalItemId: string, lang: Lang): string | null {
  const caselet = caseletMap().get(sea001CaseletIdOfItem(canonicalItemId));
  if (!caselet) return null;
  const setup = lang === "en" ? englishSetup(caselet.setupText) : translateSea001Setup(caselet.setupText, lang);
  const clues = caselet.clueTexts.map((c, i) => `${i + 1}. ${lang === "en" ? c : translateSea001Clue(c, lang)}`);
  const text = `${setup}\n\n${clues.join("\n")}`;
  return lang === "en" ? text : localizeSea001NativeNames(text, lang === "hi" ? "hi-IN" : "pa-IN");
}

const HEAD_HI = "हल की गई व्यवस्था:";
const HEAD_PA = "ਹੱਲ ਕੀਤੀ ਵਿਵਸਥਾ:";

function translateSolved(raw: string, lang: "hi" | "pa"): string {
  let text = raw;
  const arrows = /[↑↓]/.test(text);
  const diag = /[↗↘]/.test(text);
  text = text
    .replace(/^Seat:/m, t(lang, "स्थान:", "ਸਥਾਨ:"))
    .replace(/^Person:/m, t(lang, "व्यक्ति:", "ਵਿਅਕਤੀ:"))
    .replace(/^Facing:/m, t(lang, "मुख:", "ਮੂੰਹ:"))
    .replace(/^Clockwise from the seat nearest the (entrance|stage|door):/, (_m, lm) =>
      t(lang, `${LM_HI[lm]} के सबसे पास वाली सीट से घड़ी की दिशा में:`, `${LM_PA[lm]} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਵਾਲੀ ਸੀਟ ਤੋਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ:`))
    .replace(/^Clockwise from (\w+) \(chosen only as a rotation reference\):/, (_m, n) =>
      t(lang, `${n} से घड़ी की दिशा में (घुमाव के लिए केवल संदर्भ के रूप में चुना गया):`, `${n} ਤੋਂ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ (ਘੁਮਾਅ ਲਈ ਸਿਰਫ਼ ਹਵਾਲੇ ਵਜੋਂ ਚੁਣਿਆ ਗਿਆ):`))
    .replace(/ outward/g, t(lang, " बाहर", " ਬਾਹਰ"))
    .replace(/ centre/g, t(lang, " केंद्र", " ਕੇਂਦਰ"));
  if (arrows) text += "\n" + t(lang, "(↑ = उत्तर की ओर मुख, ↓ = दक्षिण की ओर मुख)", "(↑ = ਉੱਤਰ ਵੱਲ ਮੂੰਹ, ↓ = ਦੱਖਣ ਵੱਲ ਮੂੰਹ)");
  if (diag) text += "\n" + t(lang, "(↗ = बाहर की ओर मुख, ↘ = केंद्र की ओर मुख)", "(↗ = ਬਾਹਰ ਵੱਲ ਮੂੰਹ, ↘ = ਕੇਂਦਰ ਵੱਲ ਮੂੰਹ)");
  return localizeSea001NativeNames(text, lang === "hi" ? "hi-IN" : "pa-IN");
}

export function sea001SolvedArrangement(canonicalItemId: string, lang: Lang): string | null {
  const caselet = caseletMap().get(sea001CaseletIdOfItem(canonicalItemId));
  if (!caselet || !caselet.solved) return null;
  if (lang === "en") return `Solved arrangement:\n${caselet.solved}`;
  return `${lang === "hi" ? HEAD_HI : HEAD_PA}\n${translateSolved(caselet.solved, lang)}`;
}

export function withSea001SetupAndClues<T extends { questions?: any[] }>(batch: T): T {
  if (!batch || !Array.isArray(batch.questions)) return batch;
  return {
    ...batch,
    questions: batch.questions.map((q) => {
      if (!q || typeof q.stem !== "string" || q.stem.includes("\n\n1. ")) return q;
      const lang = (q.language ?? "en") as Lang;
      const solved = sea001SolvedArrangement(String(q.canonicalItemId ?? ""), lang);
      const explanation = solved && typeof q.explanation === "string" ? `${solved}\n\n${q.explanation}` : q.explanation;
      const head = sea001SetupAndClues(String(q.canonicalItemId ?? ""), lang);
      if (!head) return q;
      const stem = `${head}\n\n${q.stem}`;
      return { ...q, stem, displayStem: stem, questionOnlyStem: q.stem, explanation };
    }),
  };
}
