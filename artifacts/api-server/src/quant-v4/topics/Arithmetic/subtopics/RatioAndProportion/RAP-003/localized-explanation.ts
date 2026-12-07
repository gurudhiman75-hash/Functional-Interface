import { translateRap003Sentence } from "./rap003-line-translations";
import type { Rap003Explanation, Rap003Parameters, Rap003SolverResult } from "./types";

type Language = "hi" | "pa";
type Domain = "partnership" | "age" | "income" | "mixture" | "replacement" | "denomination" | "rate" | "population" | "election" | "geometry";

function domain(cpId: string): Domain {
  const map: Record<string, Domain> = {
    "RAP-CP-013": "partnership", "RAP-CP-014": "age", "RAP-CP-015": "income",
    "RAP-CP-016": "mixture", "RAP-CP-017": "replacement", "RAP-CP-018": "denomination",
    "RAP-CP-019": "rate", "RAP-CP-020": "population", "RAP-CP-021": "election", "RAP-CP-022": "geometry",
  };
  return map[cpId] ?? "partnership";
}

const HI: Record<Domain, readonly [string, string]> = {
  partnership: ["निवेश और समय का गुणनफल निकालें।", "इसी प्रभावी अनुपात में लाभ या हानि बांटें।"],
  age: ["वर्तमान आयु को अनुपात के अनुसार मानें।", "सभी आयुओं में समान वर्ष जोड़कर या घटाकर समीकरण हल करें।"],
  income: ["आय, खर्च और बचत का संबंध लिखें।", "बचत = आय − खर्च का उपयोग करके पूछा गया मान निकालें।"],
  mixture: ["हर मिश्रण में मुख्य घटक की मात्रा निकालें।", "कुल घटक और कुल मिश्रण से नया अनुपात बनाएं।"],
  replacement: ["हर बार बची मूल मात्रा का भाग निकालें।", "सभी चरणों के बचे भागों को गुणा करके अंतिम मात्रा निकालें।"],
  denomination: ["हर प्रकार की संख्या को अनुपात के अनुसार मानें।", "संख्या × मूल्य करके कुल मूल्य का समीकरण हल करें।"],
  rate: ["दूरी = गति × समय या काम = दर × समय का संबंध लिखें।", "दिए गए अनुपात रखकर पूछा गया समय, दूरी या दर निकालें।"],
  population: ["कुल जनसंख्या को पहले मुख्य समूहों में बांटें।", "फिर चुने समूह को दिए दूसरे अनुपात में बांटें।"],
  election: ["कुल मतों से डाले गए और फिर वैध मत निकालें।", "वैध मतों को उम्मीदवारों के अनुपात में बांटें।"],
  geometry: ["संबंधित लंबाई का अनुपात लिखें।", "क्षेत्रफल के लिए अनुपात का वर्ग और आयतन के लिए घन लें।"],
};

const PA: Record<Domain, readonly [string, string]> = {
  partnership: ["ਨਿਵੇਸ਼ ਅਤੇ ਸਮੇਂ ਦਾ ਗੁਣਨਫਲ ਕੱਢੋ।", "ਇਸੇ ਪ੍ਰਭਾਵੀ ਅਨੁਪਾਤ ਵਿੱਚ ਲਾਭ ਜਾਂ ਘਾਟਾ ਵੰਡੋ।"],
  age: ["ਮੌਜੂਦਾ ਉਮਰਾਂ ਨੂੰ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਮੰਨੋ।", "ਸਭ ਉਮਰਾਂ ਵਿੱਚ ਇੱਕੋ ਸਾਲ ਜੋੜ ਕੇ ਜਾਂ ਘਟਾ ਕੇ ਸਮੀਕਰਨ ਹੱਲ ਕਰੋ।"],
  income: ["ਆਮਦਨ, ਖਰਚ ਅਤੇ ਬਚਤ ਦਾ ਸੰਬੰਧ ਲਿਖੋ।", "ਬਚਤ = ਆਮਦਨ − ਖਰਚ ਨਾਲ ਪੁੱਛਿਆ ਮੁੱਲ ਕੱਢੋ।"],
  mixture: ["ਹਰ ਮਿਸ਼ਰਣ ਵਿੱਚ ਮੁੱਖ ਘਟਕ ਦੀ ਮਾਤਰਾ ਕੱਢੋ।", "ਕੁੱਲ ਘਟਕ ਅਤੇ ਕੁੱਲ ਮਿਸ਼ਰਣ ਤੋਂ ਨਵਾਂ ਅਨੁਪਾਤ ਬਣਾਓ।"],
  replacement: ["ਹਰ ਵਾਰ ਬਚੀ ਮੂਲ ਮਾਤਰਾ ਦਾ ਭਾਗ ਕੱਢੋ।", "ਸਾਰੇ ਪੜਾਅ ਦੇ ਬਚੇ ਭਾਗ ਗੁਣਾ ਕਰਕੇ ਅੰਤਿਮ ਮਾਤਰਾ ਕੱਢੋ।"],
  denomination: ["ਹਰ ਕਿਸਮ ਦੀ ਗਿਣਤੀ ਨੂੰ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਮੰਨੋ।", "ਗਿਣਤੀ × ਮੁੱਲ ਨਾਲ ਕੁੱਲ ਮੁੱਲ ਦਾ ਸਮੀਕਰਨ ਹੱਲ ਕਰੋ।"],
  rate: ["ਦੂਰੀ = ਗਤੀ × ਸਮਾਂ ਜਾਂ ਕੰਮ = ਦਰ × ਸਮਾਂ ਦਾ ਸੰਬੰਧ ਲਿਖੋ।", "ਦਿੱਤੇ ਅਨੁਪਾਤ ਰੱਖ ਕੇ ਪੁੱਛਿਆ ਸਮਾਂ, ਦੂਰੀ ਜਾਂ ਦਰ ਕੱਢੋ।"],
  population: ["ਕੁੱਲ ਆਬਾਦੀ ਨੂੰ ਪਹਿਲਾਂ ਮੁੱਖ ਸਮੂਹਾਂ ਵਿੱਚ ਵੰਡੋ।", "ਫਿਰ ਚੁਣੇ ਸਮੂਹ ਨੂੰ ਦਿੱਤੇ ਦੂਜੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੋ।"],
  election: ["ਕੁੱਲ ਵੋਟਾਂ ਤੋਂ ਪਈਆਂ ਅਤੇ ਫਿਰ ਵੈਧ ਵੋਟਾਂ ਕੱਢੋ।", "ਵੈਧ ਵੋਟਾਂ ਨੂੰ ਉਮੀਦਵਾਰਾਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡੋ।"],
  geometry: ["ਸੰਬੰਧਿਤ ਲੰਬਾਈ ਦਾ ਅਨੁਪਾਤ ਲਿਖੋ।", "ਖੇਤਰਫਲ ਲਈ ਅਨੁਪਾਤ ਦਾ ਵਰਗ ਅਤੇ ਆਇਤਨ ਲਈ ਘਣ ਲਵੋ।"],
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function neutralizeEntities(math: string, parameters: Rap003Parameters) {
  let result = math;
  const entityKeys = ["personA", "personB", "personC", "personD", "targetPerson", "targetPartner"] as const;
  const assigned = new Map<string, string>();
  for (const [index, key] of entityKeys.slice(0, 4).entries()) {
    const raw = String(parameters.variables[key] ?? "").trim();
    if (raw) assigned.set(raw, String.fromCharCode(65 + index));
  }
  for (const [raw, replacement] of assigned) {
    result = result.replace(new RegExp(escapeRegExp(raw), "g"), replacement);
  }
  return result
    .replace(/\b(?:Partner|Group|Team|Car|Candidate|Company|Unit)\s+([A-D])\b/g, "$1")
    .replace(/\b([A-D])'s\b/g, "$1")
    .replace(/\\text\{[^}]*\}\s*=/g, "")
    .replace(/\\text\{[^}]*\}/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMath(line: string, parameters: Rap003Parameters) {
  const blocks = [...line.matchAll(/\$\$([\s\S]*?)\$\$/g)]
    .map((match) => neutralizeEntities(match[1] ?? "", parameters))
    .filter((content) => content.length > 0)
    .map((content) => `$$${content}$$`);
  return blocks;
}

function answer(solver: Rap003SolverResult) {
  return String(solver.answer)
    .replaceAll("$$", "")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\s*:\s*/g, ":")
    .trim();
}

function conclusion(parameters: Rap003Parameters, solver: Rap003SolverResult, language: Language) {
  const value = answer(solver);
  const d = domain(parameters.canonicalProblemId);
  const hi: Record<Domain, string> = {
    partnership: `इसलिए पूछा गया हिस्सा ${value} है।`, age: `इसलिए पूछी गई आयु ${value} है।`,
    income: `इसलिए पूछी गई राशि ${value} है।`, mixture: `इसलिए पूछा गया मिश्रण मान ${value} है।`,
    replacement: `इसलिए अंतिम मान ${value} है।`, denomination: `इसलिए पूछी गई संख्या या राशि ${value} है।`,
    rate: `इसलिए पूछा गया दर-समय मान ${value} है।`, population: `इसलिए पूछी गई जनसंख्या ${value} है।`,
    election: `इसलिए पूछे गए मत ${value} हैं।`, geometry: `इसलिए पूछा गया ज्यामितीय अनुपात ${value} है।`,
  };
  const pa: Record<Domain, string> = {
    partnership: `ਇਸ ਲਈ ਪੁੱਛਿਆ ਹਿੱਸਾ ${value} ਹੈ।`, age: `ਇਸ ਲਈ ਪੁੱਛੀ ਉਮਰ ${value} ਹੈ।`,
    income: `ਇਸ ਲਈ ਪੁੱਛੀ ਰਕਮ ${value} ਹੈ।`, mixture: `ਇਸ ਲਈ ਪੁੱਛਿਆ ਮਿਸ਼ਰਣ ਮੁੱਲ ${value} ਹੈ।`,
    replacement: `ਇਸ ਲਈ ਅੰਤਿਮ ਮੁੱਲ ${value} ਹੈ।`, denomination: `ਇਸ ਲਈ ਪੁੱਛੀ ਗਿਣਤੀ ਜਾਂ ਰਕਮ ${value} ਹੈ।`,
    rate: `ਇਸ ਲਈ ਪੁੱਛਿਆ ਦਰ-ਸਮਾਂ ਮੁੱਲ ${value} ਹੈ।`, population: `ਇਸ ਲਈ ਪੁੱਛੀ ਆਬਾਦੀ ${value} ਹੈ।`,
    election: `ਇਸ ਲਈ ਪੁੱਛੀਆਂ ਵੋਟਾਂ ${value} ਹਨ।`, geometry: `ਇਸ ਲਈ ਪੁੱਛਿਆ ਜਿਆਮਿਤੀ ਅਨੁਪਾਤ ${value} ਹੈ।`,
  };
  return (language === "hi" ? hi : pa)[d];
}

/**
 * Translates each English "sentence + calculation" line into the target language, keeping the calculation.
 * Returns null as soon as one sentence has no translation, so the caller can use the older wording for that question.
 */
function translateSpecificLines(parameters: Rap003Parameters, explanation: Rap003Explanation, language: Language) {
  const lines: string[] = [];
  for (const line of explanation.lines) {
    if (!line.trim()) { lines.push(""); continue; }
    const [first = "", ...rest] = line.split("\n\n");
    const hasProse = !first.trim().startsWith("$$");
    const prose = hasProse ? translateRap003Sentence(first, language, parameters) : "";
    if (prose === null) { return null; }
    const mathText = (hasProse ? rest : [first, ...rest]).join("\n\n");
    const math = extractMath(mathText, parameters).join("\n\n");
    lines.push([prose, math].filter(Boolean).join("\n\n"));
  }
  while (lines.length && !lines[lines.length - 1]) lines.pop();
  return lines;
}

export function renderLocalizedRap003Explanation(
  parameters: Rap003Parameters,
  solver: Rap003SolverResult,
  explanation: Rap003Explanation,
): Rap003Explanation {
  if (parameters.language === "en") return explanation;
  const language = parameters.language as Language;
  const specific = translateSpecificLines(parameters, explanation, language);
  if (specific) return { ...explanation, lines: specific };
  const narratives = (language === "hi" ? HI : PA)[domain(parameters.canonicalProblemId)];
  const math = [...new Set(explanation.lines.flatMap((line) => extractMath(line, parameters)))].slice(0, 5);
  const lines = [narratives[0], ...math.slice(0, 2), narratives[1], ...math.slice(2), conclusion(parameters, solver, language)];
  return { ...explanation, lines };
}
