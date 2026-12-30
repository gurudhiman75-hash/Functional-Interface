import upscEco001 from "./upsc-eco-001-v1.json";
import upscEnv001 from "./upsc-env-001-v1.json";
import upscSci001 from "./upsc-sci-001-v1.json";
import upscWhi001 from "./upsc-whi-001-v1.json";
import upscGeo001 from "./upsc-geo-001-v1.json";
import upscHis001 from "./upsc-his-001-v1.json";
import upscPol001 from "./upsc-pol-001-v1.json";
import upscWge001 from "./upsc-wge-001-v1.json";

/**
 * UPSC and State PCS level question packs.
 *
 * These sit beside the ordinary chapter banks, never inside them: the Learn page and SSC practice
 * draw mixed difficulty from the chapter packages, and must not pick up civil-services questions.
 * Formats follow the 2024-2026 UPSC prelims and December 2026 UP PCS papers: "how many are
 * correct", statement codes, pairs, ordering and Statement-I/Statement-II.
 */
export type UpscLocaleV1 = "en" | "hi" | "pa";
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type UpscQuestionV1 = Readonly<{
  questionId: string;
  cpId: string;
  format: "HOW_MANY" | "STATEMENT_CODES" | "PAIRS" | "ORDER" | "STATEMENT_RELATION";
  difficulty: "Hard";
  correctIndex: number;
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export type UpscPackV1 = Readonly<{
  packageId: string;
  topic: string;
  sourceId: string;
  cpTitles: Readonly<Record<string, string>>;
  questions: readonly UpscQuestionV1[];
}>;

export const UPSC_LEVEL_SUBTOPIC_V1 = "UPSC & State PCS Level" as const;
export const UPSC_EXAM_LEVEL_V1 = "UPSC_STATE_PCS" as const;

const POLITY_TITLES = [
  "Constitutional History", "Constituent Assembly", "Preamble and Citizenship", "Fundamental Rights",
  "Directive Principles and Duties", "Amendments and Basic Structure", "President", "Vice-President",
  "Prime Minister and Council of Ministers", "Parliament: Structure and Officers",
  "Parliament: Procedure and Finance", "Supreme Court", "High Courts and Writs", "Governor",
  "Chief Minister", "State Legislature", "Centre-State Relations", "Emergency Provisions",
  "Panchayati Raj", "Municipalities", "Elections and Anti-Defection", "Constitutional Bodies",
  "Statutory and Executive Bodies", "Languages and Scheduled Areas", "Union Territories",
  "Public Services and Tribunals", "Trade and Cooperative Societies",
];

const HISTORY_TITLES = [
  "Stone Age and Harappan Civilisation", "Vedic Age", "Mahajanapadas, Jainism and Buddhism", "Mauryan Empire",
  "Post-Mauryan and Sangam Age", "Gupta and Post-Gupta Period", "Early Medieval Kingdoms", "Delhi Sultanate",
  "Vijayanagara", "Mughal Empire", "Bhakti, Sufi and Medieval Literature", "Marathas, Sikhs and 18th-Century States",
  "Europeans and British Expansion", "British Economic Policy", "Uprisings and 1857", "Social Reform, Press and Education",
  "National Movement 1885-1919", "National Movement 1919-1934", "National Movement 1935-1947", "Art and Culture",
];

const INDIAN_GEOGRAPHY_TITLES = [
  "Location, States and Neighbours", "Himalayas and Northern Plains", "Peninsular Plateau, Coasts and Islands",
  "Rivers and Lakes", "Climate", "Soils and Forests", "Agriculture and Irrigation", "Minerals and Energy",
  "Industry and Transport", "Population and Tribes",
];

const WORLD_GEOGRAPHY_TITLES = [
  "Earth, Sun and Time", "Plates, Earthquakes and Volcanoes", "Rocks and Landforms", "Atmosphere and Temperature",
  "Winds", "Oceans", "Climate Regions", "Rivers, Lakes and Mountains", "Countries, Straits and Canals",
  "Resources and Economy",
];

const ECONOMY_TITLES = [
  "National Income and Growth", "Inflation and Employment", "Money and Monetary Policy", "Banks and Regulation",
  "Financial Markets", "Budget and Deficits", "Taxes and Finance Commission", "Exchange Rate and Balance of Payments",
  "Trade and the WTO", "Farm Prices and Food Subsidy", "Infrastructure and Industry", "Digital Finance",
  "Poverty, Welfare and Labour", "International Institutions",
];

const ENVIRONMENT_TITLES = [
  "Ecology Basics", "Species Relations and Adaptations", "Oceans, Peatlands and Reefs", "Animals of India",
  "Plants, Forests and Communities", "Protected Areas and Laws", "Air Pollution", "Water and Soil Pollution",
  "Waste and Circular Economy", "Climate Science", "Carbon Markets and Climate Funds", "Clean Fuels",
  "Global Agreements", "Disasters and Health",
];

const SCIENCE_TITLES = [
  "Motion, Fluids and Heat", "Light, Sound and Waves", "Nuclear Science and Energy", "Quantum and Particle Physics",
  "Materials and Electronics", "Chemistry in Use", "Batteries and Fuels", "Genes and Gene Technology",
  "Crops and Farm Biotechnology", "Vaccines and Immunity", "Microbes, Diseases and Medicines",
  "Human Body and Nutrition", "Stars and the Solar System", "Satellites and Rockets", "India's Space Programme",
  "Artificial Intelligence and Digital Technology", "Communication and Navigation", "Defence Technology",
  "Medical Tests and Treatments", "Plants and Animals",
];

const WORLD_HISTORY_TITLES = [
  "Ancient Civilisations", "Greece and Rome", "Medieval World", "Renaissance, Reformation and Voyages",
  "England and the Enlightenment", "American Revolution and Civil War", "French Revolution and Napoleon",
  "Industrial Revolution and Socialism", "Nationalism in Europe", "Imperialism in Asia and Africa",
  "First World War", "Russian Revolution", "World Between the Wars", "Second World War", "Cold War",
  "Decolonisation and the Modern World",
];

function pack(
  code: string, topic: string, titles: readonly string[], raw: unknown,
): UpscPackV1 {
  const questions = Object.freeze(raw as UpscQuestionV1[]);
  const used = new Set(questions.map((question) => question.cpId));
  const cpTitles: Record<string, string> = {};
  titles.forEach((title, index) => {
    const cpId = `UPSC-${code}-CP-${String(index + 1).padStart(3, "0")}`;
    if (used.has(cpId)) cpTitles[cpId] = title;
  });
  return Object.freeze({
    packageId: `UPSC-${code}-001`, topic, sourceId: `UPSC-${code}-EDITORIAL-2026-12`,
    cpTitles: Object.freeze(cpTitles), questions,
  });
}

export const UPSC_PACKS_V1: readonly UpscPackV1[] = Object.freeze([
  pack("POL", "Indian Polity", POLITY_TITLES, upscPol001),
  pack("HIS", "Indian History", HISTORY_TITLES, upscHis001),
  pack("GEO", "Indian Geography", INDIAN_GEOGRAPHY_TITLES, upscGeo001),
  pack("WGE", "World Geography", WORLD_GEOGRAPHY_TITLES, upscWge001),
  pack("ECO", "Indian Economy", ECONOMY_TITLES, upscEco001),
  pack("ENV", "Environment & Ecology", ENVIRONMENT_TITLES, upscEnv001),
  pack("SCI", "General Science", SCIENCE_TITLES, upscSci001),
  pack("WHI", "World History", WORLD_HISTORY_TITLES, upscWhi001),
]);
