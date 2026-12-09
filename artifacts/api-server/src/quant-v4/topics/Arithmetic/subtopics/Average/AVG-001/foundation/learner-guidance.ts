import type { Avg001Language, Avg001QuestionPackage } from "./types";
import { detectAvg001UnitKind } from "./delivery-format";

/**
 * Words that tie an Average explanation to its own story: what is being averaged
 * ("marks", "salary", "age") and what the groups are ("boys", "the second branch").
 * Hindi/Punjabi entries carry the possessive that agrees with the noun
 * (का/के/की, ਦਾ/ਦੇ/ਦੀ/ਦੀਆਂ) so labels read naturally: "लड़कों के कुल अंक".
 */
type Lang3 = Record<Avg001Language, string>;
interface Quantity { en: string; hi: string; hiOf: string; pa: string; paOf: string }

const QUANTITIES = {
  marks: { en: "marks", hi: "अंक", hiOf: "के", pa: "ਅੰਕ", paOf: "ਦੇ" },
  runs: { en: "runs", hi: "रन", hiOf: "के", pa: "ਦੌੜਾਂ", paOf: "ਦੀਆਂ" },
  age: { en: "age", hi: "आयु", hiOf: "की", pa: "ਉਮਰ", paOf: "ਦੀ" },
  salary: { en: "salary", hi: "वेतन", hiOf: "का", pa: "ਤਨਖਾਹ", paOf: "ਦੀ" },
  sales: { en: "sales", hi: "बिक्री", hiOf: "की", pa: "ਵਿਕਰੀ", paOf: "ਦੀ" },
  revenue: { en: "revenue", hi: "आय", hiOf: "की", pa: "ਆਮਦਨ", paOf: "ਦੀ" },
  weight: { en: "weight", hi: "वजन", hiOf: "का", pa: "ਭਾਰ", paOf: "ਦਾ" },
  output: { en: "output", hi: "उत्पादन", hiOf: "का", pa: "ਉਤਪਾਦਨ", paOf: "ਦਾ" },
  passengers: { en: "passengers", hi: "यात्री", hiOf: "के", pa: "ਯਾਤਰੀ", paOf: "ਦੇ" },
  expense: { en: "expenditure", hi: "खर्च", hiOf: "का", pa: "ਖਰਚ", paOf: "ਦਾ" },
  yield: { en: "yield", hi: "उपज", hiOf: "की", pa: "ਝਾੜ", paOf: "ਦਾ" },
  distance: { en: "distance", hi: "दूरी", hiOf: "की", pa: "ਦੂਰੀ", paOf: "ਦੀ" },
  amount: { en: "amount", hi: "राशि", hiOf: "की", pa: "ਰਕਮ", paOf: "ਦੀ" },
} satisfies Record<string, Quantity>;

/** CP-006 v2 stories: scenario key → [what is averaged, what the groups are]. */
const CP006: Record<string, [keyof typeof QUANTITIES, string]> = {
  schoolSections: ["marks", "section"], companyDepartments: ["salary", "department"], regionalBranches: ["sales", "region"],
  factoryUnits: ["output", "unit"], tournamentTeams: ["runs", "team"], villageGroups: ["age", "colony"],
  warehouseBatches: ["weight", "consignment"], districtFarmClusters: ["yield", "block"], hospitalWards: ["age", "ward"],
  depotRoutes: ["passengers", "route"],
};
/** CP-006 members (plural oblique), for "the remaining 57 students"-style questions. */
const CP006_MEMBERS: Record<string, Lang3> = {
  schoolSections: { en: "students", hi: "विद्यार्थियों", pa: "ਵਿਦਿਆਰਥੀਆਂ" }, companyDepartments: { en: "employees", hi: "कर्मचारियों", pa: "ਕਰਮਚਾਰੀਆਂ" },
  regionalBranches: { en: "shops", hi: "दुकानों", pa: "ਦੁਕਾਨਾਂ" }, factoryUnits: { en: "machines", hi: "मशीनों", pa: "ਮਸ਼ੀਨਾਂ" },
  tournamentTeams: { en: "players", hi: "खिलाड़ियों", pa: "ਖਿਡਾਰੀਆਂ" }, villageGroups: { en: "residents", hi: "निवासियों", pa: "ਵਸਨੀਕਾਂ" },
  warehouseBatches: { en: "parcels", hi: "पार्सलों", pa: "ਪਾਰਸਲਾਂ" }, districtFarmClusters: { en: "farms", hi: "खेतों", pa: "ਖੇਤਾਂ" },
  hospitalWards: { en: "patients", hi: "मरीज़ों", pa: "ਮਰੀਜ਼ਾਂ" }, depotRoutes: { en: "trips", hi: "फेरों", pa: "ਗੇੜਿਆਂ" },
};
function cp006(pkg: Avg001QuestionPackage) {
  return pkg.canonicalProblemId === "AVG-CP-006" ? CP006[pkg.parameters.scenarioVariant.split("_")[0]!] : undefined;
}

export function avg001Quantity(pkg: Avg001QuestionPackage): Quantity | undefined {
  const story = cp006(pkg);
  if (story) return QUANTITIES[story[0]];
  const scenario = pkg.parameters.scenarioVariant;
  const domain = pkg.parameters.contextDomain;
  const unit = detectAvg001UnitKind(pkg.stem, pkg.language, "AVERAGE");
  if (/Marks|Scores|marks|Mark/.test(scenario)) return QUANTITIES.marks;
  if (/Runs|cricket|innings/i.test(scenario)) return QUANTITIES.runs;
  if (/Age|age/.test(scenario)) return QUANTITIES.age;
  if (/Salary|salary|payroll/i.test(scenario)) return QUANTITIES.salary;
  if (/Revenue/.test(scenario)) return QUANTITIES.revenue;
  if (/Sales|sales/.test(scenario)) return QUANTITIES.sales;
  if (/Weight|parcel|Parcel|warehouse|Warehouse/.test(scenario)) return QUANTITIES.weight;
  if (/Output|output|Units|factory/.test(scenario)) return QUANTITIES.output;
  if (/Passenger/.test(scenario)) return QUANTITIES.passengers;
  if (/Expense|expenditure/i.test(scenario)) return QUANTITIES.expense;
  if (/Yield|Farm/.test(scenario)) return QUANTITIES.yield;
  if (unit === "marks") return QUANTITIES.marks;
  if (unit === "runs") return QUANTITIES.runs;
  if (unit === "years") return QUANTITIES.age;
  if (unit === "kg") return QUANTITIES.weight;
  if (unit === "km") return QUANTITIES.distance;
  if (unit === "rupee") return domain === "Workplace" ? QUANTITIES.salary : domain === "Commerce" ? QUANTITIES.sales : /Family|Household/.test(domain) ? QUANTITIES.expense : QUANTITIES.amount;
  if (domain === "Classroom" || domain === "Education") return QUANTITIES.marks;
  if (domain === "Factory") return QUANTITIES.output;
  if (domain === "Healthcare" || domain === "Community") return QUANTITIES.age;
  return undefined;
}

interface GroupNoun { en: string; hi: string; hiFem: boolean; pa: string; paFem: boolean }
const NOUNS: Record<string, GroupNoun> = {
  section: { en: "section", hi: "अनुभाग", hiFem: false, pa: "ਭਾਗ", paFem: false },
  class: { en: "class", hi: "कक्षा", hiFem: true, pa: "ਜਮਾਤ", paFem: true },
  batch: { en: "batch", hi: "बैच", hiFem: false, pa: "ਬੈਚ", paFem: false },
  branch: { en: "branch", hi: "शाखा", hiFem: true, pa: "ਸ਼ਾਖਾ", paFem: true },
  department: { en: "department", hi: "विभाग", hiFem: false, pa: "ਵਿਭਾਗ", paFem: false },
  lot: { en: "lot", hi: "लॉट", hiFem: false, pa: "ਲਾਟ", paFem: false },
  team: { en: "team", hi: "टीम", hiFem: true, pa: "ਟੀਮ", paFem: true },
  village: { en: "village", hi: "गाँव", hiFem: false, pa: "ਪਿੰਡ", paFem: false },
  shift: { en: "shift", hi: "पाली", hiFem: true, pa: "ਸ਼ਿਫਟ", paFem: true },
  warehouse: { en: "warehouse", hi: "गोदाम", hiFem: false, pa: "ਗੋਦਾਮ", paFem: false },
  unit: { en: "unit", hi: "इकाई", hiFem: true, pa: "ਇਕਾਈ", paFem: true },
  ward: { en: "ward", hi: "वार्ड", hiFem: false, pa: "ਵਾਰਡ", paFem: false },
  route: { en: "route", hi: "मार्ग", hiFem: false, pa: "ਰੂਟ", paFem: false },
  region: { en: "region", hi: "क्षेत्र", hiFem: false, pa: "ਖੇਤਰ", paFem: false },
  colony: { en: "colony", hi: "बस्ती", hiFem: true, pa: "ਬਸਤੀ", paFem: true },
  consignment: { en: "consignment", hi: "खेप", hiFem: true, pa: "ਖੇਪ", paFem: true },
  block: { en: "block", hi: "ब्लॉक", hiFem: false, pa: "ਬਲਾਕ", paFem: false },
  group: { en: "group", hi: "समूह", hiFem: false, pa: "ਸਮੂਹ", paFem: false },
};
const PAIRS: Array<[RegExp, [Lang3, Lang3]]> = [
  [/boysGirls/, [{ en: "the boys", hi: "लड़कों", pa: "ਲੜਕਿਆਂ" }, { en: "the girls", hi: "लड़कियों", pa: "ਲੜਕੀਆਂ" }]],
  [/menWomen/, [{ en: "the men", hi: "पुरुषों", pa: "ਪੁਰਸ਼ਾਂ" }, { en: "the women", hi: "महिलाओं", pa: "ਔਰਤਾਂ" }]],
  [/morningEvening/, [{ en: "the morning shift", hi: "सुबह की पाली", pa: "ਸਵੇਰ ਦੀ ਸ਼ਿਫਟ" }, { en: "the evening shift", hi: "शाम की पाली", pa: "ਸ਼ਾਮ ਦੀ ਸ਼ਿਫਟ" }]],
  [/permanentContract/, [{ en: "the permanent staff", hi: "स्थायी कर्मचारियों", pa: "ਪੱਕੇ ਕਰਮਚਾਰੀਆਂ" }, { en: "the contract staff", hi: "अनुबंध कर्मचारियों", pa: "ਠੇਕਾ ਕਰਮਚਾਰੀਆਂ" }]],
  [/urbanRural/, [{ en: "the urban outlets", hi: "शहरी दुकानों", pa: "ਸ਼ਹਿਰੀ ਦੁਕਾਨਾਂ" }, { en: "the rural outlets", hi: "ग्रामीण दुकानों", pa: "ਪੇਂਡੂ ਦੁਕਾਨਾਂ" }]],
  [/dayNight/, [{ en: "the day trips", hi: "दिन की यात्राओं", pa: "ਦਿਨ ਦੇ ਗੇੜਿਆਂ" }, { en: "the night trips", hi: "रात की यात्राओं", pa: "ਰਾਤ ਦੇ ਗੇੜਿਆਂ" }]],
];
const ORDINALS_EN = ["first", "second", "third", "fourth"];
const ORDINALS_HI = [["पहले", "पहली"], ["दूसरे", "दूसरी"], ["तीसरे", "तीसरी"], ["चौथे", "चौथी"]];
const ORDINALS_PA = [["ਪਹਿਲੇ", "ਪਹਿਲੀ"], ["ਦੂਜੇ", "ਦੂਜੀ"], ["ਤੀਜੇ", "ਤੀਜੀ"], ["ਚੌਥੇ", "ਚੌਥੀ"]];

function groupNoun(scenario: string): GroupNoun {
  if (/[Ss]ection/.test(scenario)) return NOUNS.section!;
  if (/Classes/.test(scenario)) return NOUNS.class!;
  if (/[Bb]atch/.test(scenario)) return NOUNS.batch!;
  if (/[Bb]ranch/.test(scenario)) return NOUNS.branch!;
  if (/[Dd]epartment/.test(scenario)) return NOUNS.department!;
  if (/[Pp]arcel/.test(scenario)) return NOUNS.lot!;
  if (/[Tt]eam/.test(scenario)) return NOUNS.team!;
  if (/villages/.test(scenario)) return NOUNS.village!;
  if (/[Ss]hift/.test(scenario)) return NOUNS.shift!;
  if (/[Ww]arehouse/.test(scenario)) return NOUNS.warehouse!;
  if (/[Uu]nits/.test(scenario)) return NOUNS.unit!;
  if (/[Ww]ard/.test(scenario)) return NOUNS.ward!;
  if (/[Rr]oute/.test(scenario)) return NOUNS.route!;
  return NOUNS.group!;
}

/** The group's name as the possessor in a label, e.g. "the boys" / "लड़कों" / "दूसरी शाखा". */
export function avg001GroupName(pkg: Avg001QuestionPackage, index: number): Lang3 {
  const scenario = pkg.parameters.scenarioVariant;
  for (const [pattern, pair] of PAIRS) if (pattern.test(scenario) && index < 2) return pair[index]!;
  const story = cp006(pkg);
  const members = CP006_MEMBERS[scenario.split("_")[0]!];
  if (story && members && pkg.solveMode === "findMissingLowerLevelAverage") {
    const counts = pkg.parameters.values.subgroupCounts ?? [];
    const count = Number(counts[index]);
    const last = index === counts.length - 1;
    return last
      ? { en: `the remaining ${count} ${members.en}`, hi: `शेष ${count} ${members.hi}`, pa: `ਬਾਕੀ ${count} ${members.pa}` }
      : { en: `the ${count} ${members.en}`, hi: `${count} ${members.hi}`, pa: `${count} ${members.pa}` };
  }
  const noun = story ? NOUNS[story[1]]! : groupNoun(scenario);
  return {
    en: `the ${ORDINALS_EN[index] ?? `${index + 1}th`} ${noun.en}`,
    hi: `${ORDINALS_HI[index]?.[noun.hiFem ? 1 : 0] ?? ""} ${noun.hi}`.trim(),
    pa: `${ORDINALS_PA[index]?.[noun.paFem ? 1 : 0] ?? ""} ${noun.pa}`.trim(),
  };
}

/** "Total marks of the boys" / "लड़कों के कुल अंक" / "ਲੜਕਿਆਂ ਦੇ ਕੁੱਲ ਅੰਕ". */
export function avg001GroupTotalLabel(pkg: Avg001QuestionPackage, index: number): string {
  const q = avg001Quantity(pkg);
  const g = avg001GroupName(pkg, index);
  if (pkg.language === "hi") return q ? `${g.hi} ${q.hiOf} कुल ${q.hi}` : `${g.hi} का कुल`;
  if (pkg.language === "pa") return q ? `${g.pa} ${q.paOf} ਕੁੱਲ ${q.pa}` : `${g.pa} ਦਾ ਕੁੱਲ`;
  const name = g.en.charAt(0).toUpperCase() + g.en.slice(1);
  return q ? `Total ${q.en} of ${g.en}` : `${name}: total`;
}

/** "Total marks" / "कुल अंक" / "ਕੁੱਲ ਅੰਕ" with an optional before/after phrase. */
export function avg001TotalLabel(pkg: Avg001QuestionPackage, when?: "before" | "after"): string {
  const q = avg001Quantity(pkg);
  const noun: Lang3 = q ? { en: `Total ${q.en}`, hi: `कुल ${q.hi}`, pa: `ਕੁੱਲ ${q.pa}` } : { en: "Total", hi: "कुल", pa: "ਕੁੱਲ" };
  if (!when) return noun[pkg.language];
  if (pkg.language === "hi") return `बदलाव ${when === "before" ? "से पहले" : "के बाद"} ${noun.hi}`;
  if (pkg.language === "pa") return `ਬਦਲਾਅ ਤੋਂ ${when === "before" ? "ਪਹਿਲਾਂ" : "ਬਾਅਦ"} ${noun.pa}`;
  return `${noun.en} ${when === "before" ? "before" : "after"} the change`;
}

/** "Number of girls" / "लड़कियों की संख्या" / "ਲੜਕੀਆਂ ਦੀ ਗਿਣਤੀ". */
export function avg001GroupCountLabel(pkg: Avg001QuestionPackage, index: number): string {
  const g = avg001GroupName(pkg, index);
  if (pkg.language === "hi") return `${g.hi} की संख्या`;
  if (pkg.language === "pa") return `${g.pa} ਦੀ ਗਿਣਤੀ`;
  return g.en.startsWith("the ") && !/first|second|third|fourth/.test(g.en) ? `Number of ${g.en.slice(4)}` : `Size of ${g.en}`;
}
