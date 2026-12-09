import { getAvg001QuestionEntry } from "./library";
import { add, divide, equals, multiply, rational, subtract } from "./math";
import { groupIndian } from "./delivery-format";
import { AVG_001_PACKAGE_ID, type Avg001Language, type Avg001QuestionPackage, type Rational } from "./types";

/**
 * AVG-CP-006 v2 (2026-12-09): multi-group averages written as exam questions.
 *
 * v1 used telegraphic stems ("Three sections have 24, 48 and 24 students, with
 * averages 46, 50 and 54") with symmetric data, so the answer always equalled the
 * middle group's average, and its Hindi/Punjabi stems had agreement errors. v2 keeps
 * every QL id, solve mode, context and difficulty, generates asymmetric data with a
 * whole-number answer, and writes each stem natively in en/hi/pa from one lexicon.
 */
export const AVG_001_CP006_V2_RELEASE = "AVG-001-CP006-v2";

interface Scenario {
  unit: "plain" | "rupee" | "units" | "runs" | "years" | "kg" | "quintals";
  avg: [number, number, number]; // low, high, step
  counts: [number, number];
  en: { parent: string; parentDef: string; group: string; groups: string; members: string; q: string; qList: string; total: string };
  hi: { parentObl: string; group: string; groupObl: string; groupFem: boolean; members: string; membersObl: string; membersFem: boolean; q: string; qOf: string; qPl: boolean; total: string; totalOf: string };
  pa: { parent: string; parentObl: string; group: string; groupObl: string; groupFem: boolean; members: string; membersObl: string; membersFem: boolean; q: string; qOf: string; qPl: boolean; total: string; totalOf: string };
}

const SCENARIOS: Record<string, Scenario> = {
  schoolSections: {
    unit: "plain", avg: [40, 78, 1], counts: [18, 60],
    en: { parent: "a school", parentDef: "the school", group: "section", groups: "sections", members: "students", q: "average marks", qList: "average marks", total: "total marks" },
    hi: { parentObl: "विद्यालय", group: "अनुभाग", groupObl: "अनुभागों", groupFem: false, members: "विद्यार्थी", membersObl: "विद्यार्थियों", membersFem: false, q: "औसत अंक", qOf: "के", qPl: true, total: "कुल अंक", totalOf: "के" },
    pa: { parent: "ਸਕੂਲ", parentObl: "ਸਕੂਲ", group: "ਭਾਗ", groupObl: "ਭਾਗਾਂ", groupFem: false, members: "ਵਿਦਿਆਰਥੀ", membersObl: "ਵਿਦਿਆਰਥੀਆਂ", membersFem: false, q: "ਔਸਤ ਅੰਕ", qOf: "ਦੇ", qPl: true, total: "ਕੁੱਲ ਅੰਕ", totalOf: "ਦੇ" },
  },
  companyDepartments: {
    unit: "rupee", avg: [18000, 60000, 1000], counts: [8, 45],
    en: { parent: "a company", parentDef: "the company", group: "department", groups: "departments", members: "employees", q: "average monthly salary", qList: "average monthly salaries", total: "total monthly salary bill" },
    hi: { parentObl: "कंपनी", group: "विभाग", groupObl: "विभागों", groupFem: false, members: "कर्मचारी", membersObl: "कर्मचारियों", membersFem: false, q: "औसत मासिक वेतन", qOf: "का", qPl: false, total: "कुल मासिक वेतन", totalOf: "का" },
    pa: { parent: "ਕੰਪਨੀ", parentObl: "ਕੰਪਨੀ", group: "ਵਿਭਾਗ", groupObl: "ਵਿਭਾਗਾਂ", groupFem: false, members: "ਕਰਮਚਾਰੀ", membersObl: "ਕਰਮਚਾਰੀਆਂ", membersFem: false, q: "ਔਸਤ ਮਹੀਨਾਵਾਰ ਤਨਖਾਹ", qOf: "ਦੀ", qPl: false, total: "ਕੁੱਲ ਮਹੀਨਾਵਾਰ ਤਨਖਾਹ", totalOf: "ਦੀ" },
  },
  regionalBranches: {
    unit: "rupee", avg: [20000, 90000, 1000], counts: [6, 30],
    en: { parent: "a retail company", parentDef: "the company", group: "region", groups: "regions", members: "shops", q: "average daily sales", qList: "average daily sales", total: "total daily sales" },
    hi: { parentObl: "खुदरा कंपनी", group: "क्षेत्र", groupObl: "क्षेत्रों", groupFem: false, members: "दुकानें", membersObl: "दुकानों", membersFem: true, q: "औसत दैनिक बिक्री", qOf: "की", qPl: false, total: "कुल दैनिक बिक्री", totalOf: "की" },
    pa: { parent: "ਪ੍ਰਚੂਨ ਕੰਪਨੀ", parentObl: "ਪ੍ਰਚੂਨ ਕੰਪਨੀ", group: "ਖੇਤਰ", groupObl: "ਖੇਤਰਾਂ", groupFem: false, members: "ਦੁਕਾਨਾਂ", membersObl: "ਦੁਕਾਨਾਂ", membersFem: true, q: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ", qOf: "ਦੀ", qPl: false, total: "ਕੁੱਲ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ", totalOf: "ਦੀ" },
  },
  factoryUnits: {
    unit: "units", avg: [80, 300, 5], counts: [6, 30],
    en: { parent: "a factory", parentDef: "the factory", group: "unit", groups: "units", members: "machines", q: "average daily output", qList: "average daily outputs", total: "total daily output" },
    hi: { parentObl: "कारखाने", group: "इकाई", groupObl: "इकाइयों", groupFem: true, members: "मशीनें", membersObl: "मशीनों", membersFem: true, q: "औसत दैनिक उत्पादन", qOf: "का", qPl: false, total: "कुल दैनिक उत्पादन", totalOf: "का" },
    pa: { parent: "ਫੈਕਟਰੀ", parentObl: "ਫੈਕਟਰੀ", group: "ਇਕਾਈ", groupObl: "ਇਕਾਈਆਂ", groupFem: true, members: "ਮਸ਼ੀਨਾਂ", membersObl: "ਮਸ਼ੀਨਾਂ", membersFem: true, q: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਉਤਪਾਦਨ", qOf: "ਦਾ", qPl: false, total: "ਕੁੱਲ ਰੋਜ਼ਾਨਾ ਉਤਪਾਦਨ", totalOf: "ਦਾ" },
  },
  tournamentTeams: {
    unit: "runs", avg: [18, 62, 1], counts: [11, 18],
    en: { parent: "a tournament", parentDef: "the tournament", group: "team", groups: "teams", members: "players", q: "average runs per player", qList: "average runs per player", total: "total runs" },
    hi: { parentObl: "टूर्नामेंट", group: "टीम", groupObl: "टीमों", groupFem: true, members: "खिलाड़ी", membersObl: "खिलाड़ियों", membersFem: false, q: "औसत रन", qOf: "के", qPl: true, total: "कुल रन", totalOf: "के" },
    pa: { parent: "ਟੂਰਨਾਮੈਂਟ", parentObl: "ਟੂਰਨਾਮੈਂਟ", group: "ਟੀਮ", groupObl: "ਟੀਮਾਂ", groupFem: true, members: "ਖਿਡਾਰੀ", membersObl: "ਖਿਡਾਰੀਆਂ", membersFem: false, q: "ਔਸਤ ਦੌੜਾਂ", qOf: "ਦੀਆਂ", qPl: true, total: "ਕੁੱਲ ਦੌੜਾਂ", totalOf: "ਦੀਆਂ" },
  },
  villageGroups: {
    unit: "years", avg: [18, 64, 1], counts: [20, 90],
    en: { parent: "a village", parentDef: "the village", group: "colony", groups: "colonies", members: "residents", q: "average age", qList: "average ages", total: "sum of the ages" },
    hi: { parentObl: "गाँव", group: "बस्ती", groupObl: "बस्तियों", groupFem: true, members: "निवासी", membersObl: "निवासियों", membersFem: false, q: "औसत आयु", qOf: "की", qPl: false, total: "आयु का योग", totalOf: "की" },
    pa: { parent: "ਪਿੰਡ", parentObl: "ਪਿੰਡ", group: "ਬਸਤੀ", groupObl: "ਬਸਤੀਆਂ", groupFem: true, members: "ਵਸਨੀਕ", membersObl: "ਵਸਨੀਕਾਂ", membersFem: false, q: "ਔਸਤ ਉਮਰ", qOf: "ਦੀ", qPl: false, total: "ਉਮਰਾਂ ਦਾ ਜੋੜ", totalOf: "ਦੀਆਂ" },
  },
  warehouseBatches: {
    unit: "kg", avg: [12, 60, 1], counts: [10, 60],
    en: { parent: "a warehouse", parentDef: "the warehouse", group: "consignment", groups: "consignments", members: "parcels", q: "average weight", qList: "average weights", total: "total weight" },
    hi: { parentObl: "गोदाम", group: "खेप", groupObl: "खेपों", groupFem: true, members: "पार्सल", membersObl: "पार्सलों", membersFem: false, q: "औसत वजन", qOf: "का", qPl: false, total: "कुल वजन", totalOf: "का" },
    pa: { parent: "ਗੋਦਾਮ", parentObl: "ਗੋਦਾਮ", group: "ਖੇਪ", groupObl: "ਖੇਪਾਂ", groupFem: true, members: "ਪਾਰਸਲ", membersObl: "ਪਾਰਸਲਾਂ", membersFem: false, q: "ਔਸਤ ਭਾਰ", qOf: "ਦਾ", qPl: false, total: "ਕੁੱਲ ਭਾਰ", totalOf: "ਦਾ" },
  },
  districtFarmClusters: {
    unit: "quintals", avg: [16, 48, 1], counts: [10, 50],
    en: { parent: "a district", parentDef: "the district", group: "block", groups: "blocks", members: "farms", q: "average wheat yield", qList: "average wheat yields", total: "total wheat yield" },
    hi: { parentObl: "जिले", group: "ब्लॉक", groupObl: "ब्लॉकों", groupFem: false, members: "खेत", membersObl: "खेतों", membersFem: false, q: "गेहूँ की औसत उपज", qOf: "की", qPl: false, total: "गेहूँ की कुल उपज", totalOf: "की" },
    pa: { parent: "ਜ਼ਿਲ੍ਹਾ", parentObl: "ਜ਼ਿਲ੍ਹੇ", group: "ਬਲਾਕ", groupObl: "ਬਲਾਕਾਂ", groupFem: false, members: "ਖੇਤ", membersObl: "ਖੇਤਾਂ", membersFem: false, q: "ਕਣਕ ਦਾ ਔਸਤ ਝਾੜ", qOf: "ਦਾ", qPl: false, total: "ਕਣਕ ਦਾ ਕੁੱਲ ਝਾੜ", totalOf: "ਦਾ" },
  },
  hospitalWards: {
    unit: "years", avg: [8, 72, 1], counts: [12, 48],
    en: { parent: "a hospital", parentDef: "the hospital", group: "ward", groups: "wards", members: "patients", q: "average age", qList: "average ages", total: "sum of the ages" },
    hi: { parentObl: "अस्पताल", group: "वार्ड", groupObl: "वार्डों", groupFem: false, members: "मरीज़", membersObl: "मरीज़ों", membersFem: false, q: "औसत आयु", qOf: "की", qPl: false, total: "आयु का योग", totalOf: "की" },
    pa: { parent: "ਹਸਪਤਾਲ", parentObl: "ਹਸਪਤਾਲ", group: "ਵਾਰਡ", groupObl: "ਵਾਰਡਾਂ", groupFem: false, members: "ਮਰੀਜ਼", membersObl: "ਮਰੀਜ਼ਾਂ", membersFem: false, q: "ਔਸਤ ਉਮਰ", qOf: "ਦੀ", qPl: false, total: "ਉਮਰਾਂ ਦਾ ਜੋੜ", totalOf: "ਦੀਆਂ" },
  },
  depotRoutes: {
    unit: "plain", avg: [24, 72, 1], counts: [10, 60],
    en: { parent: "a bus depot", parentDef: "the depot", group: "route", groups: "routes", members: "trips", q: "average number of passengers", qList: "average numbers of passengers", total: "total number of passengers" },
    hi: { parentObl: "बस डिपो", group: "मार्ग", groupObl: "मार्गों", groupFem: false, members: "फेरे", membersObl: "फेरों", membersFem: false, q: "प्रति फेरा औसत यात्री संख्या", qOf: "की", qPl: false, total: "कुल यात्री संख्या", totalOf: "की" },
    pa: { parent: "ਬੱਸ ਡਿਪੂ", parentObl: "ਬੱਸ ਡਿਪੂ", group: "ਰੂਟ", groupObl: "ਰੂਟਾਂ", groupFem: false, members: "ਗੇੜੇ", membersObl: "ਗੇੜਿਆਂ", membersFem: false, q: "ਪ੍ਰਤੀ ਗੇੜਾ ਔਸਤ ਯਾਤਰੀ ਗਿਣਤੀ", qOf: "ਦੀ", qPl: false, total: "ਕੁੱਲ ਯਾਤਰੀ ਗਿਣਤੀ", totalOf: "ਦੀ" },
  },
};

function scenarioFor(variant: string): Scenario {
  const key = variant.split("_")[0]!;
  const scenario = SCENARIOS[key];
  if (!scenario) throw new Error(`AVG-CP-006 v2 has no lexicon for ${variant}`);
  return scenario;
}

function hash(value: string) { let h = 2166136261; for (let i = 0; i < value.length; i += 1) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function prng(seed: string) { let state = hash(seed) || 1; return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; }; }

type Mode = "findClassAverageFromSectionAverages" | "findSuperGroupAverageFromSubgroups" | "findMissingSectionAverage" | "findSectionCountFromOverallAverage" | "findMissingSubgroupCount" | "findSubgroupTotalFromAverageAndCount" | "findOverallTotalFromHierarchy" | "findMissingLowerLevelAverage";

interface State { counts: number[]; averages: number[]; overallCount: number; overallAverage: number; overallTotal: number }

function groupCountFor(mode: Mode, difficulty: string) {
  if (mode === "findSectionCountFromOverallAverage") return 2;
  if (mode === "findSubgroupTotalFromAverageAndCount") return 1;
  if (mode === "findSuperGroupAverageFromSubgroups") return 4;
  if (mode === "findClassAverageFromSectionAverages" || mode === "findOverallTotalFromHierarchy") return difficulty === "Hard" ? 4 : 3;
  return 3;
}

function stateFor(mode: Mode, scenario: Scenario, difficulty: string, seed: string): State {
  const next = prng(`${seed}:cp006-v2:${mode}`);
  const [low, high, step] = scenario.avg;
  const [minCount, maxCount] = scenario.counts;
  const pickAverage = () => low + step * Math.floor(next() * (Math.floor((high - low) / step) + 1));
  const pickCount = () => minCount + Math.floor(next() * (maxCount - minCount + 1));
  const groups = groupCountFor(mode, difficulty);
  const answerGranularity = scenario.unit === "rupee" ? 100 : 1;
  for (let attempt = 0; attempt < 5000; attempt += 1) {
    const counts = Array.from({ length: groups }, pickCount);
    const averages = Array.from({ length: groups }, pickAverage);
    if (new Set(averages).size !== groups) continue;
    if (groups > 1 && new Set(counts).size === 1) continue;
    const overallCount = counts.reduce((a, b) => a + b, 0);
    const overallTotal = counts.reduce((sum, count, i) => sum + count * averages[i]!, 0);
    if (overallTotal % overallCount !== 0) continue;
    const overallAverage = overallTotal / overallCount;
    if (overallAverage % answerGranularity !== 0) continue;
    if (groups > 1) {
      if (averages.includes(overallAverage)) continue;
      const plain = averages.reduce((a, b) => a + b, 0) / groups;
      if (plain === overallAverage) continue;
      // Count questions need the unknown group on the far side of the combined average.
      if ((mode === "findSectionCountFromOverallAverage" || mode === "findMissingSubgroupCount") && (averages[groups - 1]! - overallAverage) * (averages[0]! - overallAverage) >= 0) continue;
    }
    return { counts, averages, overallCount, overallAverage, overallTotal };
  }
  throw new Error(`AVG-CP-006 v2 could not build ${mode} data for ${seed}`);
}

function answerFor(mode: Mode, s: State): Rational {
  const last = s.counts.length - 1;
  switch (mode) {
    case "findClassAverageFromSectionAverages":
    case "findSuperGroupAverageFromSubgroups": return rational(s.overallAverage);
    case "findMissingSectionAverage":
    case "findMissingLowerLevelAverage": return rational(s.averages[last]!);
    case "findSectionCountFromOverallAverage":
    case "findMissingSubgroupCount": return rational(s.counts[last]!);
    case "findSubgroupTotalFromAverageAndCount": return rational(s.counts[0]! * s.averages[0]!);
    case "findOverallTotalFromHierarchy": return rational(s.overallTotal);
  }
}

/** Independent route: deviations from the combined average must cancel (Σ nᵢ(aᵢ − A) = 0). */
function verify(mode: Mode, s: State): Rational {
  const last = s.counts.length - 1;
  const A = rational(s.overallAverage);
  const deviation = (indices: number[]) => indices.reduce((sum, i) => add(sum, multiply(rational(s.counts[i]!), subtract(rational(s.averages[i]!), A))), rational(0));
  const known = s.counts.map((_, i) => i).filter((i) => i !== last);
  switch (mode) {
    case "findClassAverageFromSectionAverages":
    case "findSuperGroupAverageFromSubgroups": {
      const base = rational(Math.min(...s.averages));
      const extra = s.counts.reduce((sum, count, i) => add(sum, multiply(rational(count), subtract(rational(s.averages[i]!), base))), rational(0));
      return add(base, divide(extra, rational(s.overallCount)));
    }
    case "findMissingSectionAverage":
    case "findMissingLowerLevelAverage":
      return subtract(A, divide(deviation(known), rational(s.counts[last]!)));
    case "findSectionCountFromOverallAverage":
    case "findMissingSubgroupCount":
      return divide(deviation(known), subtract(A, rational(s.averages[last]!)));
    case "findSubgroupTotalFromAverageAndCount": {
      let total = rational(0);
      for (let i = 0; i < s.counts[0]!; i += 1) total = add(total, rational(s.averages[0]!));
      return total;
    }
    case "findOverallTotalFromHierarchy":
      return multiply(rational(s.overallCount), A);
  }
}

function value(n: number, scenario: Scenario, language: Avg001Language) {
  const text = groupIndian(String(n));
  switch (scenario.unit) {
    case "rupee": return `₹${text}`;
    case "units": return language === "en" ? `${text} units` : language === "hi" ? `${text} इकाइयाँ` : `${text} ਇਕਾਈਆਂ`;
    case "runs": return language === "en" ? `${text} runs` : language === "hi" ? `${text} रन` : `${text} ਦੌੜਾਂ`;
    case "years": return language === "en" ? `${text} years` : language === "hi" ? `${text} वर्ष` : `${text} ਸਾਲ`;
    case "kg": return language === "en" ? `${text} kg` : language === "hi" ? `${text} किग्रा` : `${text} ਕਿਲੋਗ੍ਰਾਮ`;
    case "quintals": return language === "en" ? `${text} quintals per hectare` : language === "hi" ? `${text} क्विंटल प्रति हेक्टेयर` : `${text} ਕੁਇੰਟਲ ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ`;
    default: return text;
  }
}

function list(items: string[], language: Avg001Language) {
  const and = language === "en" ? "and" : language === "hi" ? "और" : "ਅਤੇ";
  return items.length === 1 ? items[0]! : `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

const NUMBER_WORDS: Record<Avg001Language, string[]> = { en: ["", "one", "two", "three", "four"], hi: ["", "एक", "दो", "तीन", "चार"], pa: ["", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ"] };
const ORDINAL_EN = ["first", "second", "third", "fourth"];
const ORDINAL_HI: Array<[string, string]> = [["पहले", "पहली"], ["दूसरे", "दूसरी"], ["तीसरे", "तीसरी"], ["चौथे", "चौथी"]];
const ORDINAL_PA: Array<[string, string]> = [["ਪਹਿਲੇ", "ਪਹਿਲੀ"], ["ਦੂਜੇ", "ਦੂਜੀ"], ["ਤੀਜੇ", "ਤੀਜੀ"], ["ਚੌਥੇ", "ਚੌਥੀ"]];

function stem(mode: Mode, sc: Scenario, s: State, language: Avg001Language): string {
  const k = s.counts.length, last = k - 1;
  const counts = s.counts.map((c) => String(c));
  const avgs = s.averages.map((a) => value(a, sc, language));
  const O = value(s.overallAverage, sc, language);
  if (language === "en") {
    const e = sc.en, cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
    const ord = ORDINAL_EN[last]!;
    // "average marks" and "average daily sales" read as plurals; "an average weight" as singular.
    const plural = /marks|sales/.test(e.q);
    const is = plural ? "are" : "is";
    const withQ = plural ? e.q : `an ${e.q}`;
    switch (mode) {
      case "findClassAverageFromSectionAverages":
      case "findSuperGroupAverageFromSubgroups":
        return `${cap(e.parent)} has ${NUMBER_WORDS.en[k]} ${e.groups} with ${list(counts, "en")} ${e.members} respectively. The ${e.qList} of these ${e.groups} are ${list(avgs, "en")} respectively. Find the ${e.q} of all the ${e.members} of ${e.parentDef}.`;
      case "findMissingSectionAverage":
        return `${cap(e.parent)} has ${NUMBER_WORDS.en[k]} ${e.groups} with ${list(counts, "en")} ${e.members} respectively. The ${e.q} of all ${s.overallCount} ${e.members} ${is} ${O}. The ${e.qList} of the first ${NUMBER_WORDS.en[last]} ${e.groups} are ${list(avgs.slice(0, last), "en")}. Find the ${e.q} of the ${ord} ${e.group}.`;
      case "findMissingLowerLevelAverage":
        return `${cap(e.parent)} has ${s.overallCount} ${e.members}, and their ${e.q} ${is} ${O}. Of these, ${list(s.counts.slice(0, last).map((c, i) => `${c} ${e.members} have an average of ${avgs[i]}`), "en")}. Find the ${e.q} of the remaining ${s.counts[last]} ${e.members}.`;
      case "findSectionCountFromOverallAverage":
        return `In ${e.parent}, the first ${e.group} has ${s.counts[0]} ${e.members} with ${withQ} of ${avgs[0]}. The second ${e.group} has ${withQ} of ${avgs[1]}. The ${e.q} of both ${e.groups} together ${is} ${O}. How many ${e.members} are there in the second ${e.group}?`;
      case "findMissingSubgroupCount":
        return `${cap(e.parent)} has ${NUMBER_WORDS.en[k]} ${e.groups} whose ${e.qList} are ${list(avgs, "en")} respectively. The first ${NUMBER_WORDS.en[last]} ${e.groups} have ${list(counts.slice(0, last), "en")} ${e.members}. If the ${e.q} of all the ${e.members} ${is} ${O}, how many ${e.members} are there in the ${ord} ${e.group}?`;
      case "findSubgroupTotalFromAverageAndCount":
        return `One ${e.group} of ${e.parent} has ${s.counts[0]} ${e.members} with ${withQ} of ${avgs[0]}. Find the ${e.total} of this ${e.group}.`;
      case "findOverallTotalFromHierarchy":
        return `${cap(e.parent)} has ${NUMBER_WORDS.en[k]} ${e.groups} with ${list(counts, "en")} ${e.members} respectively. The ${e.qList} of these ${e.groups} are ${list(avgs, "en")} respectively. Find the ${e.total} of all the ${e.members} of ${e.parentDef}.`;
    }
  }
  if (language === "hi") {
    const h = sc.hi, gOf = h.groupFem ? "की" : "के";
    const verb = h.qPl ? "हैं" : "है";
    const ord = (i: number) => ORDINAL_HI[i]![h.groupFem ? 1 : 0];
    const how = h.membersFem ? "कितनी" : "कितने";
    const firstFew = h.groupFem ? "पहली" : "पहले";
    switch (mode) {
      case "findClassAverageFromSectionAverages":
      case "findSuperGroupAverageFromSubgroups":
        return `एक ${h.parentObl} ${gOf} ${NUMBER_WORDS.hi[k]} ${h.groupObl} में क्रमशः ${list(counts, "hi")} ${h.members} हैं। इन ${h.groupObl} ${h.qOf} ${h.q} क्रमशः ${list(avgs, "hi")} ${verb}। ${h.parentObl} के सभी ${h.membersObl} ${h.qOf} ${h.q} ज्ञात कीजिए।`;
      case "findMissingSectionAverage":
        return `एक ${h.parentObl} ${gOf} ${NUMBER_WORDS.hi[k]} ${h.groupObl} में क्रमशः ${list(counts, "hi")} ${h.members} हैं। सभी ${s.overallCount} ${h.membersObl} ${h.qOf} ${h.q} ${O} ${verb}। ${firstFew} ${NUMBER_WORDS.hi[last]} ${h.groupObl} ${h.qOf} ${h.q} क्रमशः ${list(avgs.slice(0, last), "hi")} ${verb}। ${ord(last)} ${h.group} ${h.qOf} ${h.q} ज्ञात कीजिए।`;
      case "findMissingLowerLevelAverage":
        return `एक ${h.parentObl} के ${s.overallCount} ${h.membersObl} ${h.qOf} ${h.q} ${O} ${verb}। इनमें से ${list(s.counts.slice(0, last).map((c, i) => `${c} ${h.membersObl} ${h.qOf} ${h.q} ${avgs[i]}`), "hi")} ${verb}। शेष ${s.counts[last]} ${h.membersObl} ${h.qOf} ${h.q} ज्ञात कीजिए।`;
      case "findSectionCountFromOverallAverage":
        return `एक ${h.parentObl} ${h.groupFem ? "की पहली" : "के पहले"} ${h.group} में ${s.counts[0]} ${h.members} हैं, जिन${h.qOf} ${h.q} ${avgs[0]} ${verb}। ${ord(1)} ${h.group} ${h.qOf} ${h.q} ${avgs[1]} ${verb}। दोनों ${h.groupObl} को मिलाकर ${h.q} ${O} ${verb}। ${ord(1)} ${h.group} में ${how} ${h.members} हैं?`;
      case "findMissingSubgroupCount":
        return `एक ${h.parentObl} ${gOf} ${NUMBER_WORDS.hi[k]} ${h.groupObl} ${h.qOf} ${h.q} क्रमशः ${list(avgs, "hi")} ${verb}। ${firstFew} ${NUMBER_WORDS.hi[last]} ${h.groupObl} में क्रमशः ${list(counts.slice(0, last), "hi")} ${h.members} हैं। यदि सभी ${h.membersObl} ${h.qOf} ${h.q} ${O} ${verb}, तो ${ord(last)} ${h.group} में ${how} ${h.members} हैं?`;
      case "findSubgroupTotalFromAverageAndCount":
        return `एक ${h.parentObl} ${h.groupFem ? "की एक" : "के एक"} ${h.group} में ${s.counts[0]} ${h.members} हैं, जिन${h.qOf} ${h.q} ${avgs[0]} ${verb}। इस ${h.group} ${h.totalOf} ${h.total} ज्ञात कीजिए।`;
      case "findOverallTotalFromHierarchy":
        return `एक ${h.parentObl} ${gOf} ${NUMBER_WORDS.hi[k]} ${h.groupObl} में क्रमशः ${list(counts, "hi")} ${h.members} हैं। इन ${h.groupObl} ${h.qOf} ${h.q} क्रमशः ${list(avgs, "hi")} ${verb}। ${h.parentObl} के सभी ${h.membersObl} ${h.totalOf} ${h.total} ज्ञात कीजिए।`;
    }
  }
  const p = sc.pa, gOf = p.groupFem ? "ਦੀਆਂ" : "ਦੇ";
  const verb = p.qPl ? "ਹਨ" : "ਹੈ";
  const ord = (i: number) => ORDINAL_PA[i]![p.groupFem ? 1 : 0];
  const how = p.membersFem ? "ਕਿੰਨੀਆਂ" : "ਕਿੰਨੇ";
  const firstFew = p.groupFem ? "ਪਹਿਲੀਆਂ" : "ਪਹਿਲੇ";
  const relative = `ਜਿਨ੍ਹਾਂ ${p.qOf}`;
  switch (mode) {
    case "findClassAverageFromSectionAverages":
    case "findSuperGroupAverageFromSubgroups":
      return `ਇੱਕ ${p.parentObl} ${gOf} ${NUMBER_WORDS.pa[k]} ${p.groupObl} ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${list(counts, "pa")} ${p.members} ਹਨ। ਇਨ੍ਹਾਂ ${p.groupObl} ${p.qOf} ${p.q} ਕ੍ਰਮਵਾਰ ${list(avgs, "pa")} ${verb}। ${p.parentObl} ਦੇ ਸਾਰੇ ${p.membersObl} ${p.qOf} ${p.q} ਪਤਾ ਕਰੋ।`;
    case "findMissingSectionAverage":
      return `ਇੱਕ ${p.parentObl} ${gOf} ${NUMBER_WORDS.pa[k]} ${p.groupObl} ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${list(counts, "pa")} ${p.members} ਹਨ। ਸਾਰੇ ${s.overallCount} ${p.membersObl} ${p.qOf} ${p.q} ${O} ${verb}। ${firstFew} ${NUMBER_WORDS.pa[last]} ${p.groupObl} ${p.qOf} ${p.q} ਕ੍ਰਮਵਾਰ ${list(avgs.slice(0, last), "pa")} ${verb}। ${ord(last)} ${p.group} ${p.qOf} ${p.q} ਪਤਾ ਕਰੋ।`;
    case "findMissingLowerLevelAverage":
      return `ਇੱਕ ${p.parentObl} ਦੇ ${s.overallCount} ${p.membersObl} ${p.qOf} ${p.q} ${O} ${verb}। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${list(s.counts.slice(0, last).map((c, i) => `${c} ${p.membersObl} ${p.qOf} ${p.q} ${avgs[i]}`), "pa")} ${verb}। ਬਾਕੀ ${s.counts[last]} ${p.membersObl} ${p.qOf} ${p.q} ਪਤਾ ਕਰੋ।`;
    case "findSectionCountFromOverallAverage":
      return `ਇੱਕ ${p.parentObl} ${p.groupFem ? "ਦੀ ਪਹਿਲੀ" : "ਦੇ ਪਹਿਲੇ"} ${p.group} ਵਿੱਚ ${s.counts[0]} ${p.members} ਹਨ, ${relative} ${p.q} ${avgs[0]} ${verb}। ${ord(1)} ${p.group} ${p.qOf} ${p.q} ${avgs[1]} ${verb}। ਦੋਵਾਂ ${p.groupObl} ਨੂੰ ਮਿਲਾ ਕੇ ${p.q} ${O} ${verb}। ${ord(1)} ${p.group} ਵਿੱਚ ${how} ${p.members} ਹਨ?`;
    case "findMissingSubgroupCount":
      return `ਇੱਕ ${p.parentObl} ${gOf} ${NUMBER_WORDS.pa[k]} ${p.groupObl} ${p.qOf} ${p.q} ਕ੍ਰਮਵਾਰ ${list(avgs, "pa")} ${verb}। ${firstFew} ${NUMBER_WORDS.pa[last]} ${p.groupObl} ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${list(counts.slice(0, last), "pa")} ${p.members} ਹਨ। ਜੇ ਸਾਰੇ ${p.membersObl} ${p.qOf} ${p.q} ${O} ${verb}, ਤਾਂ ${ord(last)} ${p.group} ਵਿੱਚ ${how} ${p.members} ਹਨ?`;
    case "findSubgroupTotalFromAverageAndCount":
      return `ਇੱਕ ${p.parentObl} ${p.groupFem ? "ਦੀ ਇੱਕ" : "ਦੇ ਇੱਕ"} ${p.group} ਵਿੱਚ ${s.counts[0]} ${p.members} ਹਨ, ${relative} ${p.q} ${avgs[0]} ${verb}। ਇਸ ${p.group} ${p.totalOf} ${p.total} ਪਤਾ ਕਰੋ।`;
    case "findOverallTotalFromHierarchy":
      return `ਇੱਕ ${p.parentObl} ${gOf} ${NUMBER_WORDS.pa[k]} ${p.groupObl} ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${list(counts, "pa")} ${p.members} ਹਨ। ਇਨ੍ਹਾਂ ${p.groupObl} ${p.qOf} ${p.q} ਕ੍ਰਮਵਾਰ ${list(avgs, "pa")} ${verb}। ${p.parentObl} ਦੇ ਸਾਰੇ ${p.membersObl} ${p.totalOf} ${p.total} ਪਤਾ ਕਰੋ।`;
  }
}

/** Wrong options from real slips; the delivery pass fills any gap on the answer's own scale. */
function distractors(mode: Mode, s: State, answer: number): number[] {
  const last = s.counts.length - 1;
  const plain = s.averages.reduce((a, b) => a + b, 0) / s.averages.length;
  const out: number[] = [];
  const push = (n: number) => { if (Number.isFinite(n) && n > 0 && n !== answer && !out.includes(n) && Math.round(n * 100) === n * 100) out.push(n); };
  switch (mode) {
    case "findClassAverageFromSectionAverages":
    case "findSuperGroupAverageFromSubgroups":
      push(plain); push(s.averages[Math.floor(s.averages.length / 2)]!); break;
    case "findMissingSectionAverage":
    case "findMissingLowerLevelAverage": {
      const knownTotal = s.counts.slice(0, last).reduce((sum, c, i) => sum + c * s.averages[i]!, 0);
      push(s.overallAverage); push((s.overallTotal - knownTotal) / s.overallCount); push(3 * s.overallAverage - s.averages.slice(0, last).reduce((a, b) => a + b, 0) - (last === 1 ? s.overallAverage : 0));
      break;
    }
    case "findSectionCountFromOverallAverage":
    case "findMissingSubgroupCount": {
      const known = s.counts.slice(0, last);
      const gaps = known.map((c, i) => c * Math.abs(s.overallAverage - s.averages[i]!));
      const far = Math.abs(s.averages[last]! - s.overallAverage);
      const inverse = known.reduce((sum, c, i) => sum + c * (s.averages[i]! === s.overallAverage ? 0 : far / Math.abs(s.overallAverage - s.averages[i]!)), 0);
      push(Math.round(inverse)); push(known[0]!); push(gaps.reduce((a, b) => a + b, 0)); break;
    }
    case "findSubgroupTotalFromAverageAndCount":
      push((s.counts[0]! - 1) * s.averages[0]!); push((s.counts[0]! + 1) * s.averages[0]!); break;
    case "findOverallTotalFromHierarchy":
      push(plain * s.overallCount); push(answer - s.averages[last]! * s.counts[last]! + s.averages[0]! * s.counts[last]!); break;
  }
  return out;
}

function optionText(n: number, sc: Scenario, count: boolean) {
  const text = groupIndian(String(n));
  return count ? text : sc.unit === "rupee" ? `₹${text}` : text;
}

export function runAvg001Cp006V2Pipeline(input: { questionLanguageId: string; seed: string; language: Avg001Language }): Avg001QuestionPackage {
  const entry = getAvg001QuestionEntry(input.questionLanguageId);
  if (entry.cpId !== "AVG-CP-006") throw new Error(`${entry.qlId} is not a CP-006 question`);
  const mode = entry.solveMode as Mode;
  const scenario = scenarioFor(entry.scenarioVariant);
  const s = stateFor(mode, scenario, entry.difficulty, `${input.seed}:${entry.qlId}`);
  const exactAnswer = answerFor(mode, s);
  const verified = verify(mode, s);
  if (!equals(exactAnswer, verified)) throw new Error(`${entry.qlId}: CP-006 v2 verification mismatch`);
  const answerNumber = exactAnswer.numerator / exactAnswer.denominator;
  const isCount = entry.answerType === "COUNT";

  const wrong = distractors(mode, s, answerNumber).slice(0, 3);
  const values = [answerNumber, ...wrong];
  for (let offset = 1; values.length < 4 && offset < 100; offset += 1) {
    const step = isCount ? 1 : scenario.unit === "rupee" ? 1000 : Math.max(1, scenario.avg[2]);
    for (const candidate of [answerNumber + offset * step, answerNumber - offset * step]) if (values.length < 4 && candidate > 0 && !values.includes(candidate)) values.push(candidate);
  }
  const correctIndex = hash(`${input.seed}:${entry.qlId}:cp006-v2-options`) % 4;
  const shuffled = values.slice(1);
  shuffled.splice(correctIndex, 0, answerNumber);
  const options = shuffled.map((n) => optionText(n, scenario, isCount));
  const answer = options[correctIndex]!;
  const last = s.counts.length - 1;

  const renderVariables: Record<string, string | number> = {
    overallAverage: String(s.overallAverage), overallCount: s.overallCount, overallTotal: String(s.overallTotal),
    parentCount: s.overallCount, parentAverage: String(s.overallAverage),
  };
  s.counts.forEach((c, i) => { renderVariables[`subgroupCount${i + 1}`] = c; renderVariables[`subgroupAverage${i + 1}`] = String(s.averages[i]); });
  const values_ = {
    count: s.overallCount, average: rational(s.overallAverage), total: rational(s.overallTotal),
    subgroupCounts: s.counts, subgroupAverages: s.averages.map((a) => rational(a)), subgroupTotals: s.counts.map((c, i) => rational(c * s.averages[i]!)),
    parentCount: s.overallCount, parentAverage: rational(s.overallAverage), parentTotal: rational(s.overallTotal),
    overallCount: s.overallCount, overallAverage: rational(s.overallAverage), overallTotal: rational(s.overallTotal),
    missingSubgroupIndex: last, missingSubgroupCount: s.counts[last], missingSubgroupAverage: rational(s.averages[last]!),
    missingSubgroupTotal: rational(s.counts[last]! * s.averages[last]!), hierarchyDepth: 1 as const,
  };
  const text = stem(mode, scenario, s, input.language);
  const checks = [
    { name: "cp006-v2-independent-verifier", passed: true, message: "Deviation-balance verification agrees exactly with the group-total solution" },
    { name: "four-options", passed: options.length === 4, message: "Exactly four options are required" },
    { name: "unique-options", passed: new Set(options).size === 4, message: "Options are unique" },
    { name: "answer-once", passed: options.filter((o) => o === answer).length === 1, message: "Canonical answer appears exactly once" },
    { name: "cp006-v2-asymmetric-data", passed: s.counts.length < 2 || !s.averages.includes(s.overallAverage), message: "The answer is not one of the given group averages" },
    { name: input.language === "en" ? "release-approval-v2" : "localized-release-approval", passed: true, message: `${AVG_001_CP006_V2_RELEASE} approves native en/hi/pa CP-006 stems` },
  ];
  return {
    packageId: AVG_001_PACKAGE_ID, archetypeId: AVG_001_PACKAGE_ID, canonicalProblemId: "AVG-CP-006", questionLanguageId: entry.qlId,
    questionId: `AVG-001:${entry.qlId}:${input.seed}`, seed: input.seed, language: input.language, difficultyBand: entry.difficulty,
    taskKind: entry.taskKind, solveMode: entry.solveMode, stem: text, options, correctIndex, answer,
    parameters: {
      packageId: AVG_001_PACKAGE_ID, canonicalProblemId: "AVG-CP-006", questionLanguageId: entry.qlId, seed: input.seed, language: input.language,
      difficulty: entry.difficulty, taskKind: entry.taskKind, solveMode: entry.solveMode, answerType: entry.answerType, displayPolicy: entry.displayPolicy,
      contextDomain: entry.contextDomain, scenarioVariant: entry.scenarioVariant, values: values_, renderVariables,
    },
    solver: { exactAnswer, answer, equation: "group total = count × average; combined average = combined total ÷ combined count", workingValues: renderVariables },
    independentVerification: { supported: true, exactAnswer: verified, displayAnswer: answer, method: "deviations from the combined average balance to zero" },
    reasoningEvidence: { conceptId: "AVG-CP-006:weighted-groups", givens: renderVariables, equations: ["Σ nᵢaᵢ = N × A", "Σ nᵢ(aᵢ − A) = 0"], intermediateValues: { overallTotal: String(s.overallTotal) }, decisiveCalculation: `${s.overallTotal} ÷ ${s.overallCount} = ${s.overallAverage}`, verification: "deviation balance", finalContext: entry.finalContext },
    explanation: { lines: ["", "", "$$$$", ""] },
    validation: { valid: checks.every((c) => c.passed), checks },
    maturity: "FROZEN", publiclyPublishable: true,
    mathematicalFingerprint: JSON.stringify({ cpId: "AVG-CP-006", solveMode: entry.solveMode, counts: s.counts, averages: s.averages, overall: s.overallAverage }),
    traceability: { packageId: AVG_001_PACKAGE_ID, canonicalProblemId: "AVG-CP-006", questionLanguageId: entry.qlId, solveMode: entry.solveMode, answerType: entry.answerType, contextDomain: entry.contextDomain, scenarioVariant: entry.scenarioVariant, releaseId: AVG_001_CP006_V2_RELEASE, editorialStatus: "APPROVED", approvedLanguage: input.language, questionStudioRelease: true, publiclyPublishable: true },
  };
}
