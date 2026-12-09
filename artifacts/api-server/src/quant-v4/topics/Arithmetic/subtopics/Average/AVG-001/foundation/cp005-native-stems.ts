import { getAvg001QuestionEntry } from "./library";
import { groupIndian } from "./delivery-format";
import { toNumber } from "./math";
import type { Avg001Language, Avg001QuestionPackage, Rational } from "./types";

/**
 * Native en/hi/pa stems for AVG-CP-005 (data-entry corrections).
 *
 * The earlier English stems fell back to "During verification of a numerical data set …
 * recorded values" for four stories, and the hi/pa stems were word-swapped ("10 गोदाम में
 * दर्ज खेपों", "26 इकाइयाँ निकालते समय 40 इकाइयाँ लिया गया"). These templates are written
 * per language. Hindi/Punjabi verbs agree with the averaged quantity (form: m, f, mp, fp),
 * and mistaken entries use "C की जगह W दर्ज हो गया था", where the number is the subject,
 * so no other agreement is needed. Only the stem changes: numbers come from the package.
 */
type Form = "m" | "f" | "mp" | "fp";
interface Story {
  en: { members: string; avg: string; plural: boolean; item: string };
  hi: { members: string; membersNom: string; membersFem: boolean; avg: string; avgObl: string; form: Form; itemIn: string };
  pa: { members: string; membersNom: string; membersFem: boolean; avg: string; avgObl: string; form: Form; itemIn: string };
  units?: [string, string, string];
}

const STORIES: Record<string, Story> = {
  examMarksCorrection: {
    en: { members: "students", avg: "average marks", plural: true, item: "one student's marks" },
    hi: { members: "विद्यार्थियों", membersNom: "विद्यार्थी", membersFem: false, avg: "औसत अंक", avgObl: "औसत अंकों", form: "mp", itemIn: "एक विद्यार्थी के अंकों में" },
    pa: { members: "ਵਿਦਿਆਰਥੀਆਂ", membersNom: "ਵਿਦਿਆਰਥੀ", membersFem: false, avg: "ਔਸਤ ਅੰਕ", avgObl: "ਔਸਤ ਅੰਕਾਂ", form: "mp", itemIn: "ਇੱਕ ਵਿਦਿਆਰਥੀ ਦੇ ਅੰਕਾਂ ਵਿੱਚ" },
  },
  salaryRegisterCorrection: {
    en: { members: "employees", avg: "average monthly salary", plural: false, item: "one employee's salary" },
    hi: { members: "कर्मचारियों", membersNom: "कर्मचारी", membersFem: false, avg: "औसत मासिक वेतन", avgObl: "औसत मासिक वेतन", form: "m", itemIn: "एक कर्मचारी के वेतन में" },
    pa: { members: "ਕਰਮਚਾਰੀਆਂ", membersNom: "ਕਰਮਚਾਰੀ", membersFem: false, avg: "ਔਸਤ ਮਹੀਨਾਵਾਰ ਤਨਖਾਹ", avgObl: "ਔਸਤ ਮਹੀਨਾਵਾਰ ਤਨਖਾਹ", form: "f", itemIn: "ਇੱਕ ਕਰਮਚਾਰੀ ਦੀ ਤਨਖਾਹ ਵਿੱਚ" },
  },
  ageRegisterCorrection: {
    en: { members: "people", avg: "average age", plural: false, item: "one person's age" },
    hi: { members: "लोगों", membersNom: "लोग", membersFem: false, avg: "औसत आयु", avgObl: "औसत आयु", form: "f", itemIn: "एक व्यक्ति की आयु में" },
    pa: { members: "ਲੋਕਾਂ", membersNom: "ਲੋਕ", membersFem: false, avg: "ਔਸਤ ਉਮਰ", avgObl: "ਔਸਤ ਉਮਰ", form: "f", itemIn: "ਇੱਕ ਵਿਅਕਤੀ ਦੀ ਉਮਰ ਵਿੱਚ" },
  },
  factoryOutputCorrection: {
    en: { members: "machines", avg: "average daily output", plural: false, item: "one machine's output" },
    hi: { members: "मशीनों", membersNom: "मशीनें", membersFem: true, avg: "औसत दैनिक उत्पादन", avgObl: "औसत दैनिक उत्पादन", form: "m", itemIn: "एक मशीन के उत्पादन में" },
    pa: { members: "ਮਸ਼ੀਨਾਂ", membersNom: "ਮਸ਼ੀਨਾਂ", membersFem: true, avg: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਉਤਪਾਦਨ", avgObl: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਉਤਪਾਦਨ", form: "m", itemIn: "ਇੱਕ ਮਸ਼ੀਨ ਦੇ ਉਤਪਾਦਨ ਵਿੱਚ" },
    units: ["units", "इकाइयाँ", "ਇਕਾਈਆਂ"],
  },
  shopSalesCorrection: {
    en: { members: "shops", avg: "average daily sales", plural: true, item: "one shop's sales figure" },
    hi: { members: "दुकानों", membersNom: "दुकानें", membersFem: true, avg: "औसत दैनिक बिक्री", avgObl: "औसत दैनिक बिक्री", form: "f", itemIn: "एक दुकान की बिक्री में" },
    pa: { members: "ਦੁਕਾਨਾਂ", membersNom: "ਦੁਕਾਨਾਂ", membersFem: true, avg: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ", avgObl: "ਔਸਤ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ", form: "f", itemIn: "ਇੱਕ ਦੁਕਾਨ ਦੀ ਵਿਕਰੀ ਵਿੱਚ" },
  },
  inningsRunsCorrection: {
    en: { members: "innings", avg: "batting average", plural: false, item: "the score of one innings" },
    hi: { members: "पारियों", membersNom: "पारियाँ", membersFem: true, avg: "बल्लेबाज़ी औसत", avgObl: "बल्लेबाज़ी औसत", form: "m", itemIn: "एक पारी के रनों में" },
    pa: { members: "ਪਾਰੀਆਂ", membersNom: "ਪਾਰੀਆਂ", membersFem: true, avg: "ਬੱਲੇਬਾਜ਼ੀ ਔਸਤ", avgObl: "ਬੱਲੇਬਾਜ਼ੀ ਔਸਤ", form: "f", itemIn: "ਇੱਕ ਪਾਰੀ ਦੀਆਂ ਦੌੜਾਂ ਵਿੱਚ" },
  },
  parcelWeightCorrection: {
    en: { members: "parcels", avg: "average weight", plural: false, item: "one parcel's weight" },
    hi: { members: "पार्सलों", membersNom: "पार्सल", membersFem: false, avg: "औसत वजन", avgObl: "औसत वजन", form: "m", itemIn: "एक पार्सल के वजन में" },
    pa: { members: "ਪਾਰਸਲਾਂ", membersNom: "ਪਾਰਸਲ", membersFem: false, avg: "ਔਸਤ ਭਾਰ", avgObl: "ਔਸਤ ਭਾਰ", form: "m", itemIn: "ਇੱਕ ਪਾਰਸਲ ਦੇ ਭਾਰ ਵਿੱਚ" },
  },
  recordCountCorrection: {
    en: { members: "numbers", avg: "average", plural: false, item: "one number" },
    hi: { members: "संख्याओं", membersNom: "संख्याएँ", membersFem: true, avg: "औसत", avgObl: "औसत", form: "m", itemIn: "गणना में" },
    pa: { members: "ਸੰਖਿਆਵਾਂ", membersNom: "ਸੰਖਿਆਵਾਂ", membersFem: true, avg: "ਔਸਤ", avgObl: "ਔਸਤ", form: "f", itemIn: "ਹਿਸਾਬ ਵਿੱਚ" },
  },
  cropYieldCorrection: {
    en: { members: "farms", avg: "average yield", plural: false, item: "one farm's yield" },
    hi: { members: "खेतों", membersNom: "खेत", membersFem: false, avg: "औसत उपज", avgObl: "औसत उपज", form: "f", itemIn: "एक खेत की उपज में" },
    pa: { members: "ਖੇਤਾਂ", membersNom: "ਖੇਤ", membersFem: false, avg: "ਔਸਤ ਝਾੜ", avgObl: "ਔਸਤ ਝਾੜ", form: "m", itemIn: "ਇੱਕ ਖੇਤ ਦੇ ਝਾੜ ਵਿੱਚ" },
    units: ["quintals", "क्विंटल", "ਕੁਇੰਟਲ"],
  },
  warehouseStockCorrection: {
    en: { members: "consignments", avg: "average weight", plural: false, item: "one consignment's weight" },
    hi: { members: "खेपों", membersNom: "खेपें", membersFem: true, avg: "औसत वजन", avgObl: "औसत वजन", form: "m", itemIn: "एक खेप के वजन में" },
    pa: { members: "ਖੇਪਾਂ", membersNom: "ਖੇਪਾਂ", membersFem: true, avg: "ਔਸਤ ਭਾਰ", avgObl: "ਔਸਤ ਭਾਰ", form: "m", itemIn: "ਇੱਕ ਖੇਪ ਦੇ ਭਾਰ ਵਿੱਚ" },
  },
  hospitalAgeCorrection: {
    en: { members: "patients", avg: "average age", plural: false, item: "one patient's age" },
    hi: { members: "मरीज़ों", membersNom: "मरीज़", membersFem: false, avg: "औसत आयु", avgObl: "औसत आयु", form: "f", itemIn: "एक मरीज़ की आयु में" },
    pa: { members: "ਮਰੀਜ਼ਾਂ", membersNom: "ਮਰੀਜ਼", membersFem: false, avg: "ਔਸਤ ਉਮਰ", avgObl: "ਔਸਤ ਉਮਰ", form: "f", itemIn: "ਇੱਕ ਮਰੀਜ਼ ਦੀ ਉਮਰ ਵਿੱਚ" },
  },
  ticketCollectionCorrection: {
    en: { members: "trips", avg: "average fare collection", plural: false, item: "one trip's fare collection" },
    hi: { members: "यात्राओं", membersNom: "यात्राएँ", membersFem: true, avg: "औसत किराया संग्रह", avgObl: "औसत किराया संग्रह", form: "m", itemIn: "एक यात्रा के किराया संग्रह में" },
    pa: { members: "ਗੇੜਿਆਂ", membersNom: "ਗੇੜੇ", membersFem: false, avg: "ਔਸਤ ਕਿਰਾਇਆ ਵਸੂਲੀ", avgObl: "ਔਸਤ ਕਿਰਾਇਆ ਵਸੂਲੀ", form: "f", itemIn: "ਇੱਕ ਗੇੜੇ ਦੀ ਕਿਰਾਇਆ ਵਸੂਲੀ ਵਿੱਚ" },
  },
};

const HI_FORMS: Record<Form, { of: string; came: string; is: string; became: string }> = {
  m: { of: "का", came: "निकला", is: "है", became: "हो गया" },
  f: { of: "की", came: "निकली", is: "है", became: "हो गई" },
  mp: { of: "के", came: "निकले", is: "हैं", became: "हो गए" },
  fp: { of: "की", came: "निकलीं", is: "हैं", became: "हो गईं" },
};
const PA_FORMS: Record<Form, { of: string; came: string; is: string; became: string }> = {
  m: { of: "ਦਾ", came: "ਨਿਕਲਿਆ", is: "ਹੈ", became: "ਹੋ ਗਿਆ" },
  f: { of: "ਦੀ", came: "ਨਿਕਲੀ", is: "ਹੈ", became: "ਹੋ ਗਈ" },
  mp: { of: "ਦੇ", came: "ਨਿਕਲੇ", is: "ਹਨ", became: "ਹੋ ਗਏ" },
  fp: { of: "ਦੀਆਂ", came: "ਨਿਕਲੀਆਂ", is: "ਹਨ", became: "ਹੋ ਗਈਆਂ" },
};

export function avg001Cp005Story(pkg: Avg001QuestionPackage): Story | undefined {
  return STORIES[pkg.parameters.scenarioVariant.split("_")[0]!];
}

function numberOf(pkg: Avg001QuestionPackage, name: string): number | undefined {
  const rendered = pkg.parameters.renderVariables[name];
  if (rendered !== undefined && rendered !== "") {
    const parsed = Number(String(rendered).replace(/[₹,\s]/g, ""));
    if (Number.isFinite(parsed)) return parsed;
  }
  const value = pkg.parameters.values[name as keyof typeof pkg.parameters.values] as unknown;
  if (typeof value === "number") return value;
  if (value && typeof value === "object" && "numerator" in value) return toNumber(value as Rational);
  return undefined;
}

function digits(pkg: Avg001QuestionPackage, value: number) {
  const policy = pkg.parameters.displayPolicy;
  const text = policy === "EXACT_DECIMAL_1" ? value.toFixed(1) : policy === "EXACT_DECIMAL_2" ? value.toFixed(2) : policy === "EXACT_INTEGER" ? String(Math.round(value)) : String(Number(value.toFixed(3)));
  return groupIndian(text);
}

function measure(pkg: Avg001QuestionPackage, story: Story, value: number, language: Avg001Language) {
  const text = digits(pkg, value);
  const kind = getAvg001QuestionEntry(pkg.questionLanguageId).unitKind ?? "none";
  const li = language === "en" ? 0 : language === "hi" ? 1 : 2;
  const one = Math.abs(value) === 1;
  switch (kind) {
    case "currency": return `₹${text}`;
    case "marks": return `${text} ${["marks", "अंक", "ਅੰਕ"][li]}`.replace(/^(1) marks$/, "$1 mark");
    case "years": return `${text} ${[one ? "year" : "years", "वर्ष", "ਸਾਲ"][li]}`;
    case "runs": return `${text} ${[one ? "run" : "runs", "रन", "ਦੌੜਾਂ"][li]}`;
    case "kg": return `${text} ${["kg", "किग्रा", "ਕਿਲੋਗ੍ਰਾਮ"][li]}`;
    case "units": return story.units ? `${text} ${story.units[li]}` : text;
    default: return text;
  }
}

/** Returns the native stem for a CP-005 package, or undefined when the story or mode is not covered. */
export function renderAvg001Cp005Stem(pkg: Avg001QuestionPackage): string | undefined {
  const story = avg001Cp005Story(pkg);
  if (!story) return undefined;
  const language = pkg.language;
  const m = (name: string) => {
    const value = numberOf(pkg, name);
    return value === undefined ? undefined : measure(pkg, story, value, language);
  };
  const N = numberOf(pkg, "count");
  const R = m("reportedAverage"), K = m("correctedAverage"), W = m("incorrectValue"), C = m("correctValue");
  const W2 = m("incorrectValue2"), C2 = m("correctValue2"), D = m("averageChange");
  const need = (...items: Array<unknown>) => items.every((item) => item !== undefined);

  if (language === "en") {
    const e = story.en, is = e.plural ? "are" : "is";
    const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
    switch (pkg.solveMode) {
      case "findCorrectedAverageFromMistake":
        return need(N, R, W, C) ? `The ${e.avg} of ${N} ${e.members} came out as ${R}. Later it was found that ${e.item} had been recorded as ${W} instead of ${C}. Find the correct ${e.avg}.` : undefined;
      case "findReportedAverageBeforeCorrection":
        return need(N, K, W, C) ? `In a record of ${N} ${e.members}, ${e.item} was corrected from ${W} to ${C}. After the correction, the ${e.avg} ${is} ${K}. What was the ${e.avg} before the correction?` : undefined;
      case "findCorrectValueFromAverageShift":
        return need(N, R, K, W) ? `The ${e.avg} of ${N} ${e.members} came out as ${R} because ${e.item} had been entered as ${W} by mistake. After the entry was corrected, the ${e.avg} became ${K}. Find the correct value of that entry.` : undefined;
      case "findIncorrectValueFromCorrection":
        return need(N, R, K, C) ? `When ${e.item} was corrected to ${C}, the ${e.avg} of ${N} ${e.members} changed from ${R} to ${K}. What value had been entered by mistake?` : undefined;
      case "findEntryDifferenceFromAverageCorrection":
        return need(N, R, K) ? `Correcting ${e.item} changed the ${e.avg} of ${N} ${e.members} from ${R} to ${K}. By how much did the wrong entry differ from the correct one?` : undefined;
      case "findAverageChangeFromEntryCorrection":
        return need(N, W, C) ? `In a record of ${N} ${e.members}, ${e.item} was entered as ${W} instead of ${C}. By how much will the ${e.avg} change when this entry is corrected?` : undefined;
      case "findNumberOfItemsFromTotalCorrection":
        return need(W, C, D) ? `${cap(e.item)} in a record was corrected from ${W} to ${C}, and the ${e.avg} changed by ${D}. How many ${e.members} are there in the record?` : undefined;
      case "findCorrectedAverageFromMultipleMistakes":
        return need(N, R, W, C, W2, C2) ? `The ${e.avg} of ${N} ${e.members} came out as ${R}. Later it was found that two entries had been recorded as ${W} and ${W2} instead of ${C} and ${C2} respectively. Find the correct ${e.avg}.` : undefined;
      default: return undefined;
    }
  }
  if (language === "hi") {
    const h = story.hi, v = HI_FORMS[h.form];
    const before = { m: "का", f: "की", mp: "के", fp: "की" }[h.form];
    const how = h.membersFem ? "कितनी" : "कितने";
    switch (pkg.solveMode) {
      case "findCorrectedAverageFromMistake":
        return need(N, R, W, C) ? `${N} ${h.members} ${v.of} ${h.avg} ${R} ${v.came}। बाद में पता चला कि ${h.itemIn} ${C} की जगह ${W} दर्ज हो गया था। सही ${h.avg} ज्ञात कीजिए।` : undefined;
      case "findReportedAverageBeforeCorrection":
        return need(N, K, W, C) ? `${N} ${h.members} के रिकॉर्ड में ${h.itemIn} ${W} को सुधारकर ${C} किया गया। सुधार के बाद ${h.avg} ${K} ${v.is}। सुधार से पहले ${before} ${h.avg} ज्ञात कीजिए।` : undefined;
      case "findCorrectValueFromAverageShift":
        return need(N, R, K, W) ? `${N} ${h.members} ${v.of} ${h.avg} ${R} ${v.came}, क्योंकि ${h.itemIn} गलती से ${W} दर्ज हो गया था। प्रविष्टि सुधारने पर ${h.avg} ${K} ${v.became}। उस प्रविष्टि का सही मान ज्ञात कीजिए।` : undefined;
      case "findIncorrectValueFromCorrection":
        return need(N, R, K, C) ? `जब ${h.itemIn} सही मान ${C} लिखा गया, तो ${N} ${h.members} ${v.of} ${h.avg} ${R} से बदलकर ${K} ${v.became}। गलती से दर्ज हुआ मान ज्ञात कीजिए।` : undefined;
      case "findEntryDifferenceFromAverageCorrection":
        return need(N, R, K) ? `एक प्रविष्टि सुधारने पर ${N} ${h.members} ${v.of} ${h.avg} ${R} से बदलकर ${K} ${v.became}। गलत और सही प्रविष्टि में कितना अंतर था?` : undefined;
      case "findAverageChangeFromEntryCorrection":
        return need(N, W, C) ? `${N} ${h.members} के रिकॉर्ड में ${h.itemIn} ${C} की जगह ${W} दर्ज हो गया था। यह प्रविष्टि सुधारने पर ${h.avgObl} में कितना बदलाव होगा?` : undefined;
      case "findNumberOfItemsFromTotalCorrection":
        return need(W, C, D) ? `एक रिकॉर्ड में ${h.itemIn} ${W} को सुधारकर ${C} किया गया, जिससे ${h.avgObl} में ${D} का बदलाव हुआ। रिकॉर्ड में ${how} ${h.membersNom} हैं?` : undefined;
      case "findCorrectedAverageFromMultipleMistakes":
        return need(N, R, W, C, W2, C2) ? `${N} ${h.members} ${v.of} ${h.avg} ${R} ${v.came}। बाद में पता चला कि दो प्रविष्टियों में क्रमशः ${C} और ${C2} की जगह ${W} और ${W2} दर्ज हो गए थे। सही ${h.avg} ज्ञात कीजिए।` : undefined;
      default: return undefined;
    }
  }
  const p = story.pa, v = PA_FORMS[p.form];
  const how = p.membersFem ? "ਕਿੰਨੀਆਂ" : "ਕਿੰਨੇ";
  switch (pkg.solveMode) {
    case "findCorrectedAverageFromMistake":
      return need(N, R, W, C) ? `${N} ${p.members} ${v.of} ${p.avg} ${R} ${v.came}। ਬਾਅਦ ਵਿੱਚ ਪਤਾ ਲੱਗਿਆ ਕਿ ${p.itemIn} ${C} ਦੀ ਥਾਂ ${W} ਦਰਜ ਹੋ ਗਿਆ ਸੀ। ਸਹੀ ${p.avg} ਪਤਾ ਕਰੋ।` : undefined;
    case "findReportedAverageBeforeCorrection":
      return need(N, K, W, C) ? `${N} ${p.members} ਦੇ ਰਿਕਾਰਡ ਵਿੱਚ ${p.itemIn} ${W} ਨੂੰ ਠੀਕ ਕਰਕੇ ${C} ਕੀਤਾ ਗਿਆ। ਸੁਧਾਰ ਤੋਂ ਬਾਅਦ ${p.avg} ${K} ${v.is}। ਸੁਧਾਰ ਤੋਂ ਪਹਿਲਾਂ ${v.of} ${p.avg} ਪਤਾ ਕਰੋ।` : undefined;
    case "findCorrectValueFromAverageShift":
      return need(N, R, K, W) ? `${N} ${p.members} ${v.of} ${p.avg} ${R} ${v.came}, ਕਿਉਂਕਿ ${p.itemIn} ਗਲਤੀ ਨਾਲ ${W} ਦਰਜ ਹੋ ਗਿਆ ਸੀ। ਐਂਟਰੀ ਠੀਕ ਕਰਨ ਤੇ ${p.avg} ${K} ${v.became}। ਉਸ ਐਂਟਰੀ ਦਾ ਸਹੀ ਮੁੱਲ ਪਤਾ ਕਰੋ।` : undefined;
    case "findIncorrectValueFromCorrection":
      return need(N, R, K, C) ? `ਜਦੋਂ ${p.itemIn} ਸਹੀ ਮੁੱਲ ${C} ਲਿਖਿਆ ਗਿਆ, ਤਾਂ ${N} ${p.members} ${v.of} ${p.avg} ${R} ਤੋਂ ਬਦਲ ਕੇ ${K} ${v.became}। ਗਲਤੀ ਨਾਲ ਦਰਜ ਹੋਇਆ ਮੁੱਲ ਪਤਾ ਕਰੋ।` : undefined;
    case "findEntryDifferenceFromAverageCorrection":
      return need(N, R, K) ? `ਇੱਕ ਐਂਟਰੀ ਠੀਕ ਕਰਨ ਤੇ ${N} ${p.members} ${v.of} ${p.avg} ${R} ਤੋਂ ਬਦਲ ਕੇ ${K} ${v.became}। ਗਲਤ ਅਤੇ ਸਹੀ ਐਂਟਰੀ ਵਿੱਚ ਕਿੰਨਾ ਫਰਕ ਸੀ?` : undefined;
    case "findAverageChangeFromEntryCorrection":
      return need(N, W, C) ? `${N} ${p.members} ਦੇ ਰਿਕਾਰਡ ਵਿੱਚ ${p.itemIn} ${C} ਦੀ ਥਾਂ ${W} ਦਰਜ ਹੋ ਗਿਆ ਸੀ। ਇਹ ਐਂਟਰੀ ਠੀਕ ਕਰਨ ਤੇ ${p.avgObl} ਵਿੱਚ ਕਿੰਨਾ ਬਦਲਾਅ ਹੋਵੇਗਾ?` : undefined;
    case "findNumberOfItemsFromTotalCorrection":
      return need(W, C, D) ? `ਇੱਕ ਰਿਕਾਰਡ ਵਿੱਚ ${p.itemIn} ${W} ਨੂੰ ਠੀਕ ਕਰਕੇ ${C} ਕੀਤਾ ਗਿਆ, ਜਿਸ ਨਾਲ ${p.avgObl} ਵਿੱਚ ${D} ਦਾ ਬਦਲਾਅ ਹੋਇਆ। ਰਿਕਾਰਡ ਵਿੱਚ ${how} ${p.membersNom} ਹਨ?` : undefined;
    case "findCorrectedAverageFromMultipleMistakes":
      return need(N, R, W, C, W2, C2) ? `${N} ${p.members} ${v.of} ${p.avg} ${R} ${v.came}। ਬਾਅਦ ਵਿੱਚ ਪਤਾ ਲੱਗਿਆ ਕਿ ਦੋ ਐਂਟਰੀਆਂ ਵਿੱਚ ਕ੍ਰਮਵਾਰ ${C} ਅਤੇ ${C2} ਦੀ ਥਾਂ ${W} ਅਤੇ ${W2} ਦਰਜ ਹੋ ਗਏ ਸਨ। ਸਹੀ ${p.avg} ਪਤਾ ਕਰੋ।` : undefined;
    default: return undefined;
  }
}

/** Swap in the native CP-005 stem; other packages pass through unchanged. */
export function applyAvg001Cp005NativeStem(pkg: Avg001QuestionPackage): Avg001QuestionPackage {
  if (pkg.canonicalProblemId !== "AVG-CP-005") return pkg;
  const stem = renderAvg001Cp005Stem(pkg);
  return stem ? { ...pkg, stem, traceability: { ...pkg.traceability, cp005NativeStem: true } as typeof pkg.traceability } : pkg;
}
