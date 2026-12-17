import { formatNumber, mathJaxBlock, roundTo, stableBucket } from "./math";

type Vars = Record<string, number | string>;
type Step = { en: string; hi: string; pa: string; math: string };
type Run = { value: number; steps: Step[]; evidence: Record<string, number | string> };
type Case = Record<string, number | string>;

export interface Pct007ExtraDefinition {
  mode: string;
  cpId: string;
  questionLanguageId: string;
  answerType: "PERCENT" | "AMOUNT" | "COUNT";
  difficulty: "Easy" | "Medium" | "Hard";
  scenarioFamily: string;
  requiredVariables: string[];
  cases: Case[];
  run: (v: Vars) => Run;
  templates: { en: string; hi: string; pa: string };
}

const n = (v: Vars, key: string) => Number(v[key]);
const f = (value: number) => formatNumber(value);
const pc = (value: number) => `${formatNumber(value)}\\%`;

function cross<T>(...lists: T[][]): T[][] {
  return lists.reduce<T[][]>((acc, list) => acc.flatMap((a) => list.map((b) => [...a, b])), [[]]);
}
const isNice = (value: number) => Number.isFinite(value) && Math.abs(value * 4 - Math.round(value * 4)) < 1e-9;

const savingsCases: Case[] = cross([60, 70, 75, 80, 85, 90], [10, 20, 25, 30, 40, 50], [5, 10, 15, 20, 25])
  .map(([s, r1, r2]) => ({ percentageRate: s!, rate1: r1!, rate2: r2! }))
  .filter((c) => {
    const old = 100 - n(c, "percentageRate");
    const next = 100 + n(c, "rate1") - (n(c, "percentageRate") * (100 + n(c, "rate2"))) / 100;
    const change = ((next - old) / old) * 100;
    return change > 0 && change < 400 && isNice(change) && isNice(next);
  });

const twoScenarioCases: Case[] = [];
for (const T of [100, 200, 300, 400, 500, 600]) {
  for (const a of [30, 35, 40, 45]) {
    for (const b of [50, 55, 60, 65]) {
      for (const P of [35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 150, 180, 200, 240]) {
        const x = P - (a * T) / 100;
        const y = (b * T) / 100 - P;
        if (x > 0 && y > 0 && Number.isInteger(x) && Number.isInteger(y) && x + y < T / 2) {
          twoScenarioCases.push({ rate1: a, rate2: b, value1: x, value2: y });
        }
      }
    }
  }
}

const negativeCases: Case[] = cross([100, 120, 160, 200], [60, 70, 75, 80, 90], [60, 70, 75, 80, 90])
  .map(([q, a, b]) => ({ totalValue: q!, rate1: a!, rate2: b! }))
  .filter((c) => {
    const att = (n(c, "totalValue") * n(c, "rate1")) / 100;
    const right = (att * n(c, "rate2")) / 100;
    return Number.isInteger(att) && Number.isInteger(right) && (att - right) % 4 === 0 && att > right;
  });

const populationFlowCases: Case[] = cross([10000, 20000, 25000, 50000, 80000], [3, 4, 5, 6, 8], [1, 2, 3, 4])
  .map(([p, b, d]) => ({ baseValue: p!, rate1: b!, rate2: d! }))
  .filter((c) => n(c, "rate1") > n(c, "rate2"));

const yearsAgoCases: Case[] = [
  [10, 12100], [10, 24200], [20, 14400], [20, 7200], [25, 15625], [25, 31250], [5, 11025], [5, 22050],
].map(([r, p]) => ({ rate1: r!, baseValue: p! }));

const neitherCases: Case[] = cross([40, 45, 50, 55, 60, 65, 70], [35, 40, 45, 50, 55, 60], [10, 15, 20, 25, 30])
  .map(([a, b, both]) => ({ rate1: a!, rate2: b!, rate3: both! }))
  .filter((c) => n(c, "rate1") + n(c, "rate2") - n(c, "rate3") < 95 && n(c, "rate3") < Math.min(n(c, "rate1"), n(c, "rate2")));

const breadthCases: Case[] = [20, 25, 40, 50, 60, 100].map((p) => ({ rate1: p }));
const radiusCases: Case[] = [10, 20, 30, 40, 50, 60].map((p) => ({ rate1: p }));
const edgeCases: Case[] = [10, 20, 30, 50, 100].map((p) => ({ rate1: p }));

const runsCases: Case[] = cross([60, 80, 90, 100, 120, 140, 150, 160, 180, 200], [20, 25, 30, 40, 50], [10, 15, 20, 25, 30])
  .map(([t, a, b]) => ({ baseValue: t!, rate1: a!, rate2: b! }))
  .filter(({ baseValue, rate1, rate2 }) =>
    (Number(baseValue) * Number(rate1)) % 400 === 0 &&
    (Number(baseValue) * Number(rate2)) % 600 === 0 &&
    Number(rate1) + Number(rate2) < 100);

const fractionCases: Case[] = [[3, 8], [5, 8], [7, 8], [7, 20], [9, 25], [3, 16], [11, 40], [13, 50], [17, 20], [5, 16]]
  .map(([a, b]) => ({ value1: a!, value2: b! }));

const FRACTIONAL_RATES: Record<string, { num: number; den: number; tex: string }> = {
  "16⅔": { num: 1, den: 6, tex: "\\frac{1}{6}" },
  "33⅓": { num: 1, den: 3, tex: "\\frac{1}{3}" },
  "66⅔": { num: 2, den: 3, tex: "\\frac{2}{3}" },
  "8⅓": { num: 1, den: 12, tex: "\\frac{1}{12}" },
  "12½": { num: 1, den: 8, tex: "\\frac{1}{8}" },
  "6¼": { num: 1, den: 16, tex: "\\frac{1}{16}" },
};
const fractionalRateBases: Record<string, number[]> = {
  "16⅔": [120, 180, 240, 600, 1200],
  "33⅓": [90, 150, 240, 360, 900],
  "66⅔": [90, 150, 240, 360, 900],
  "8⅓": [120, 240, 480, 960],
  "12½": [160, 240, 400, 800],
  "6¼": [80, 160, 400, 800],
};
const fractionalCases: Case[] = Object.entries(fractionalRateBases).flatMap(([rateText, bases]) =>
  bases.map((baseValue) => ({ rateText, baseValue })),
);

const percentOfPercentCases: Case[] = cross([200, 400, 500, 800, 1000, 2000], [10, 20, 25, 40, 50, 60, 75, 80], [10, 20, 25, 40, 50, 60, 75, 80])
  .map(([N, a, b]) => ({ baseValue: N!, rate1: a!, rate2: b! }))
  .filter((c) => Number.isInteger((n(c, "baseValue") * n(c, "rate1") * n(c, "rate2")) / 10000) && n(c, "rate1") !== n(c, "rate2"));

const sumCases: Case[] = [[25, 500], [50, 300], [20, 240], [60, 320], [75, 700], [80, 450], [40, 700], [30, 650]]
  .map(([x, s]) => ({ rate1: x!, value1: s! }));

const tag = (en: string, hi: string, pa: string, math: string): Step => ({ en, hi, pa, math });

export const PCT_007_EXTRA_DEFINITIONS: Pct007ExtraDefinition[] = [
  {
    mode: "findSavingsChangeFromRises", cpId: "PCT-CP-001", questionLanguageId: "PCT-QL-501", answerType: "PERCENT", difficulty: "Hard",
    scenarioFamily: "savings_change_after_rises", requiredVariables: ["percentageRate", "rate1", "rate2"], cases: savingsCases,
    templates: {
      en: "A household spends {percentageRate}% of its income and saves the rest. Its income rises by {rate1}% and its expenses rise by {rate2}%. By what percentage do its savings increase?",
      hi: "एक परिवार अपनी आय का {percentageRate}% खर्च करता है। यदि उसकी आय में {rate1}% और खर्च में {rate2}% की वृद्धि हो जाए, तो उसकी बचत में कितने प्रतिशत की वृद्धि होगी?",
      pa: "ਇੱਕ ਪਰਿਵਾਰ ਆਪਣੀ ਆਮਦਨ ਦਾ {percentageRate}% ਖਰਚ ਕਰਦਾ ਹੈ। ਜੇ ਉਸਦੀ ਆਮਦਨ ਵਿੱਚ {rate1}% ਅਤੇ ਖਰਚ ਵਿੱਚ {rate2}% ਦਾ ਵਾਧਾ ਹੋ ਜਾਵੇ, ਤਾਂ ਉਸਦੀ ਬਚਤ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਹੋਵੇਗਾ?",
    },
    run: (v) => {
      const s = n(v, "percentageRate"), r1 = n(v, "rate1"), r2 = n(v, "rate2");
      const oldSav = 100 - s, newInc = 100 + r1, newExp = (s * (100 + r2)) / 100, newSav = newInc - newExp;
      const value = roundTo(((newSav - oldSav) / oldSav) * 100, 4);
      return {
        value, evidence: { oldSavings: oldSav, newSavings: newSav },
        steps: [
          tag("Take the income as 100. Then the expenditure is " + f(s) + " and the savings are " + f(oldSav) + ".", "आय को 100 मानिए। तब खर्च " + f(s) + " और बचत " + f(oldSav) + " होगी।", "ਆਮਦਨ ਨੂੰ 100 ਮੰਨੋ। ਫਿਰ ਖਰਚ " + f(s) + " ਅਤੇ ਬਚਤ " + f(oldSav) + " ਹੋਵੇਗੀ।", `\\text{Savings}=100-${f(s)}=${f(oldSav)}`),
          tag("After the rise, the income becomes " + f(newInc) + " and the expenditure becomes " + f(newExp) + ".", "वृद्धि के बाद आय " + f(newInc) + " और खर्च " + f(newExp) + " हो जाता है।", "ਵਾਧੇ ਤੋਂ ਬਾਅਦ ਆਮਦਨ " + f(newInc) + " ਅਤੇ ਖਰਚ " + f(newExp) + " ਹੋ ਜਾਂਦਾ ਹੈ।", `${f(newInc)},\\;${f(s)}\\times\\frac{${f(100 + r2)}}{100}=${f(newExp)}`),
          tag("So the new savings are " + f(newSav) + ". Compare the increase with the old savings.", "इसलिए नई बचत " + f(newSav) + " है। बढ़ोतरी की तुलना पुरानी बचत से कीजिए।", "ਇਸ ਲਈ ਨਵੀਂ ਬਚਤ " + f(newSav) + " ਹੈ। ਵਾਧੇ ਦੀ ਤੁਲਨਾ ਪੁਰਾਣੀ ਬਚਤ ਨਾਲ ਕਰੋ।", `\\frac{${f(newSav)}-${f(oldSav)}}{${f(oldSav)}}\\times100=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findTotalFromTwoMarkScenarios", cpId: "PCT-CP-002", questionLanguageId: "PCT-QL-502", answerType: "AMOUNT", difficulty: "Hard",
    scenarioFamily: "two_scenario_pass_fail", requiredVariables: ["rate1", "rate2", "value1", "value2"], cases: twoScenarioCases,
    templates: {
      en: "In the same exam, one student scores {rate1}% and falls {value1} marks short of passing. Another scores {rate2}% and exceeds the pass mark by {value2} marks. How many marks is the exam worth?",
      hi: "एक परीक्षा में {rate1}% अंक पाने वाला विद्यार्थी {value1} अंक से अनुत्तीर्ण हो जाता है, जबकि {rate2}% अंक पाने वाला दूसरा विद्यार्थी {value2} अंक से उत्तीर्ण होता है। परीक्षा के कुल अंक ज्ञात कीजिए।",
      pa: "ਇੱਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ {rate1}% ਅੰਕ ਲੈਣ ਵਾਲਾ ਵਿਦਿਆਰਥੀ {value1} ਅੰਕਾਂ ਨਾਲ ਫੇਲ੍ਹ ਹੋ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ {rate2}% ਅੰਕ ਲੈਣ ਵਾਲਾ ਦੂਜਾ ਵਿਦਿਆਰਥੀ {value2} ਅੰਕਾਂ ਨਾਲ ਪਾਸ ਹੁੰਦਾ ਹੈ। ਪ੍ਰੀਖਿਆ ਦੇ ਕੁੱਲ ਅੰਕ ਪਤਾ ਕਰੋ।",
    },
    run: (v) => {
      const a = n(v, "rate1"), b = n(v, "rate2"), x = n(v, "value1"), y = n(v, "value2");
      const gap = x + y, value = roundTo((gap * 100) / (b - a), 4);
      return {
        value, evidence: { scoreGap: gap },
        steps: [
          tag("The pass mark is the same for both students, so the gap between their scores is the sum of the shortfall and the extra marks: " + f(x) + " + " + f(y) + ".", "उत्तीर्ण अंक दोनों विद्यार्थियों के लिए समान है, इसलिए उनके अंकों का अंतर कमी और अधिक अंकों के योग " + f(x) + " + " + f(y) + " के बराबर है।", "ਪਾਸ ਅੰਕ ਦੋਵਾਂ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਇੱਕੋ ਹੈ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਫ਼ਰਕ ਘਾਟ ਅਤੇ ਵਾਧੂ ਅੰਕਾਂ ਦੇ ਜੋੜ " + f(x) + " + " + f(y) + " ਦੇ ਬਰਾਬਰ ਹੈ।", `${f(b)}\\%-${f(a)}\\%=${f(b - a)}\\%,\\quad ${f(x)}+${f(y)}=${f(gap)}`),
          tag(f(b - a) + "% of the total is " + f(gap) + ", so find the whole.", "कुल अंकों का " + f(b - a) + "% भाग " + f(gap) + " अंक है। इससे कुल अंक निकालें।", "ਕੁੱਲ ਅੰਕਾਂ ਦਾ " + f(b - a) + "% ਹਿੱਸਾ " + f(gap) + " ਅੰਕ ਹੈ। ਇਸ ਤੋਂ ਕੁੱਲ ਅੰਕ ਕੱਢੋ।", `\\text{Total}=\\frac{${f(gap)}}{${f(b - a)}}\\times100=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findScoreWithNegativeMarking", cpId: "PCT-CP-002", questionLanguageId: "PCT-QL-503", answerType: "AMOUNT", difficulty: "Hard",
    scenarioFamily: "negative_marking_score", requiredVariables: ["totalValue", "rate1", "rate2"], cases: negativeCases,
    templates: {
      en: "A candidate attempts {rate1}% of the {totalValue} questions in a test and answers {rate2}% of those attempted correctly. Each correct answer earns 1 mark and each wrong answer costs 1/4 mark. Unattempted questions carry no penalty. What is the score?",
      hi: "एक परीक्षार्थी ने {totalValue} प्रश्नों में से {rate1}% हल किए। हल किए गए प्रश्नों में से {rate2}% के उत्तर सही थे। हर सही उत्तर पर 1 अंक मिलता है और हर गलत उत्तर पर 1/4 अंक कटता है। छोड़े गए प्रश्नों पर कोई अंक नहीं कटता। परीक्षार्थी को कितने अंक मिले?",
      pa: "ਇੱਕ ਪ੍ਰੀਖਿਆਰਥੀ ਨੇ {totalValue} ਪ੍ਰਸ਼ਨਾਂ ਵਿੱਚੋਂ {rate1}% ਹੱਲ ਕੀਤੇ। ਹੱਲ ਕੀਤੇ ਪ੍ਰਸ਼ਨਾਂ ਵਿੱਚੋਂ {rate2}% ਦੇ ਉੱਤਰ ਸਹੀ ਸਨ। ਹਰ ਸਹੀ ਉੱਤਰ ਲਈ 1 ਅੰਕ ਮਿਲਦਾ ਹੈ ਅਤੇ ਹਰ ਗ਼ਲਤ ਉੱਤਰ ਲਈ 1/4 ਅੰਕ ਕੱਟਿਆ ਜਾਂਦਾ ਹੈ। ਛੱਡੇ ਪ੍ਰਸ਼ਨਾਂ ਲਈ ਕੋਈ ਅੰਕ ਨਹੀਂ ਕੱਟਿਆ ਜਾਂਦਾ। ਪ੍ਰੀਖਿਆਰਥੀ ਨੂੰ ਕਿੰਨੇ ਅੰਕ ਮਿਲੇ?",
    },
    run: (v) => {
      const q = n(v, "totalValue"), att = (q * n(v, "rate1")) / 100, right = (att * n(v, "rate2")) / 100, wrong = att - right;
      const value = roundTo(right - wrong / 4, 4);
      return {
        value, evidence: { attempted: att, correct: right, wrong },
        steps: [
          tag("First find how many questions were attempted: " + f(att) + ".", "पहले हल किए गए प्रश्नों की संख्या निकालिए: " + f(att) + "।", "ਪਹਿਲਾਂ ਹੱਲ ਕੀਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ: " + f(att) + "।", `${f(q)}\\times\\frac{${f(n(v, "rate1"))}}{100}=${f(att)}`),
          tag("Out of these, " + f(right) + " are right and the other " + f(wrong) + " are wrong.", "इनमें " + f(right) + " सही हैं और बाकी " + f(wrong) + " गलत हैं।", "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ " + f(right) + " ਸਹੀ ਹਨ ਅਤੇ ਬਾਕੀ " + f(wrong) + " ਗਲਤ ਹਨ।", `${f(att)}\\times\\frac{${f(n(v, "rate2"))}}{100}=${f(right)},\\;${f(att)}-${f(right)}=${f(wrong)}`),
          tag("Each wrong answer costs 1/4 mark, so subtract one quarter of the wrong answers from the correct ones.", "हर गलत उत्तर पर 1/4 अंक कटता है, इसलिए सही उत्तरों में से गलत उत्तरों का चौथाई घटाइए।", "ਹਰ ਗਲਤ ਉੱਤਰ ਲਈ 1/4 ਅੰਕ ਕੱਟਦਾ ਹੈ, ਇਸ ਲਈ ਸਹੀ ਉੱਤਰਾਂ ਵਿੱਚੋਂ ਗਲਤ ਉੱਤਰਾਂ ਦਾ ਚੌਥਾ ਹਿੱਸਾ ਘਟਾਓ।", `${f(right)}-\\frac{${f(wrong)}}{4}=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findPopulationAfterBirthsAndDeaths", cpId: "PCT-CP-004", questionLanguageId: "PCT-QL-504", answerType: "COUNT", difficulty: "Medium",
    scenarioFamily: "population_births_deaths", requiredVariables: ["baseValue", "rate1", "rate2"], cases: populationFlowCases,
    templates: {
      en: "A town starts the year with {baseValue} residents. Births and deaths during the year amount to {rate1}% and {rate2}% of the starting population respectively. Assuming no migration, how many residents are there at year-end?",
      hi: "वर्ष के आरंभ में एक नगर की जनसंख्या {baseValue} थी। वर्ष के दौरान जन्म और मृत्यु की संख्या आरंभिक जनसंख्या की क्रमशः {rate1}% और {rate2}% थी। यदि कोई नगर में रहने नहीं आया और न ही नगर छोड़कर गया, तो वर्ष के अंत में जनसंख्या कितनी थी?",
      pa: "ਸਾਲ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਇੱਕ ਸ਼ਹਿਰ ਦੀ ਆਬਾਦੀ {baseValue} ਸੀ। ਸਾਲ ਦੌਰਾਨ ਜਨਮਾਂ ਅਤੇ ਮੌਤਾਂ ਦੀ ਗਿਣਤੀ ਸ਼ੁਰੂਆਤੀ ਆਬਾਦੀ ਦਾ ਕ੍ਰਮਵਾਰ {rate1}% ਅਤੇ {rate2}% ਸੀ। ਜੇ ਕੋਈ ਸ਼ਹਿਰ ਵਿੱਚ ਰਹਿਣ ਨਹੀਂ ਆਇਆ ਤੇ ਨਾ ਹੀ ਸ਼ਹਿਰ ਛੱਡ ਕੇ ਗਿਆ ਤਾਂ ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਆਬਾਦੀ ਕਿੰਨੀ ਸੀ?",
    },
    run: (v) => {
      const p = n(v, "baseValue"), b = n(v, "rate1"), d = n(v, "rate2"), net = b - d, value = roundTo((p * (100 + net)) / 100, 4);
      return {
        value, evidence: { netRate: net },
        steps: [
          tag("Births add to the population and deaths take away from it, so the net growth is " + f(b) + "% - " + f(d) + "% = " + f(net) + "%.", "जन्म से जनसंख्या बढ़ती है और मृत्यु से घटती है, इसलिए शुद्ध वृद्धि " + f(b) + "% - " + f(d) + "% = " + f(net) + "% है।", "ਜਨਮ ਨਾਲ ਆਬਾਦੀ ਵਧਦੀ ਹੈ ਅਤੇ ਮੌਤ ਨਾਲ ਘਟਦੀ ਹੈ, ਇਸ ਲਈ ਸ਼ੁੱਧ ਵਾਧਾ " + f(b) + "% - " + f(d) + "% = " + f(net) + "% ਹੈ।", `${f(b)}\\%-${f(d)}\\%=${f(net)}\\%`),
          tag("Increase the population by this net rate.", "इस शुद्ध दर से जनसंख्या बढ़ाइए।", "ਇਸ ਸ਼ੁੱਧ ਦਰ ਨਾਲ ਆਬਾਦੀ ਵਧਾਓ।", `${f(p)}\\times\\frac{${f(100 + net)}}{100}=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findPopulationTwoYearsAgo", cpId: "PCT-CP-004", questionLanguageId: "PCT-QL-505", answerType: "COUNT", difficulty: "Hard",
    scenarioFamily: "population_years_ago", requiredVariables: ["baseValue", "rate1"], cases: yearsAgoCases,
    templates: {
      en: "A town now has {baseValue} residents. Its population grew by {rate1}% in each of the past 2 years. What was the population at the start of that period?",
      hi: "एक कस्बे की वर्तमान जनसंख्या {baseValue} है। यदि जनसंख्या प्रति वर्ष {rate1}% बढ़ती है, तो 2 वर्ष पहले जनसंख्या कितनी थी?",
      pa: "ਇੱਕ ਕਸਬੇ ਦੀ ਮੌਜੂਦਾ ਆਬਾਦੀ {baseValue} ਹੈ। ਜੇ ਆਬਾਦੀ ਹਰ ਸਾਲ {rate1}% ਵਧਦੀ ਹੈ, ਤਾਂ 2 ਸਾਲ ਪਹਿਲਾਂ ਆਬਾਦੀ ਕਿੰਨੀ ਸੀ?",
    },
    run: (v) => {
      const p = n(v, "baseValue"), r = n(v, "rate1"), y1 = roundTo((p * 100) / (100 + r), 4), y2 = roundTo((y1 * 100) / (100 + r), 4);
      return {
        value: y2, evidence: { oneYearAgo: y1 },
        steps: [
          tag("Each year the population becomes " + f(100 + r) + "% of the previous year, so to go back one year, divide by " + f(100 + r) + " and multiply by 100.", "हर वर्ष जनसंख्या पिछले वर्ष की " + f(100 + r) + "% हो जाती है, इसलिए एक वर्ष पीछे जाने के लिए " + f(100 + r) + " से भाग देकर 100 से गुणा कीजिए।", "ਹਰ ਸਾਲ ਆਬਾਦੀ ਪਿਛਲੇ ਸਾਲ ਦੀ " + f(100 + r) + "% ਹੋ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਸਾਲ ਪਿੱਛੇ ਜਾਣ ਲਈ " + f(100 + r) + " ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।", `\\text{1 year ago}=${f(p)}\\times\\frac{100}{${f(100 + r)}}=${f(y1)}`),
          tag("Repeat the same step once more for the second year.", "दूसरे वर्ष के लिए यही क्रिया एक बार और दोहराइए।", "ਦੂਜੇ ਸਾਲ ਲਈ ਇਹੀ ਕਿਰਿਆ ਇੱਕ ਵਾਰ ਹੋਰ ਦੁਹਰਾਓ।", `\\text{2 years ago}=${f(y1)}\\times\\frac{100}{${f(100 + r)}}=${f(y2)}`),
        ],
      };
    },
  },
  {
    mode: "findNeitherFromTwoSets", cpId: "PCT-CP-010", questionLanguageId: "PCT-QL-506", answerType: "PERCENT", difficulty: "Medium",
    scenarioFamily: "neither_of_two_sets", requiredVariables: ["rate1", "rate2", "rate3"], cases: neitherCases,
    templates: {
      en: "Among those surveyed, {rate1}% like tea, {rate2}% like coffee and {rate3}% like both. What percentage like neither tea nor coffee?",
      hi: "एक सर्वेक्षण में {rate1}% लोगों को चाय पसंद है, {rate2}% को कॉफी पसंद है और {rate3}% को दोनों पसंद हैं। कितने प्रतिशत लोगों को दोनों में से कोई भी पसंद नहीं है?",
      pa: "ਇੱਕ ਸਰਵੇਖਣ ਵਿੱਚ {rate1}% ਲੋਕਾਂ ਨੂੰ ਚਾਹ ਪਸੰਦ ਹੈ, {rate2}% ਨੂੰ ਕੌਫ਼ੀ ਪਸੰਦ ਹੈ ਅਤੇ {rate3}% ਨੂੰ ਦੋਵੇਂ ਪਸੰਦ ਹਨ। ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਲੋਕਾਂ ਨੂੰ ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਪਸੰਦ ਨਹੀਂ?",
    },
    run: (v) => {
      const a = n(v, "rate1"), b = n(v, "rate2"), both = n(v, "rate3"), union = a + b - both, value = 100 - union;
      return {
        value, evidence: { atLeastOne: union },
        steps: [
          tag("The people who like both were counted twice, so subtract them once to get those who like at least one drink.", "दोनों पसंद करने वाले लोग दो बार गिने गए हैं, इसलिए उन्हें एक बार घटाने पर कम से कम एक पेय पसंद करने वाले लोग मिलते हैं।", "ਦੋਵੇਂ ਪਸੰਦ ਕਰਨ ਵਾਲੇ ਲੋਕ ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਉਣ ਨਾਲ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਪੀਣ ਵਾਲੀ ਚੀਜ਼ ਪਸੰਦ ਕਰਨ ਵਾਲੇ ਲੋਕ ਮਿਲਦੇ ਹਨ।", `${f(a)}\\%+${f(b)}\\%-${f(both)}\\%=${f(union)}\\%`),
          tag("The rest of the 100% like neither.", "बाकी लोग, यानी 100% में से शेष, किसी को भी पसंद नहीं करते।", "ਬਾਕੀ ਲੋਕ, ਯਾਨੀ 100% ਵਿੱਚੋਂ ਬਚੇ, ਕਿਸੇ ਨੂੰ ਵੀ ਪਸੰਦ ਨਹੀਂ ਕਰਦੇ।", `100\\%-${f(union)}\\%=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findBreadthDecreaseForSameArea", cpId: "PCT-CP-008", questionLanguageId: "PCT-QL-507", answerType: "PERCENT", difficulty: "Medium",
    scenarioFamily: "same_area_breadth_change", requiredVariables: ["rate1"], cases: breadthCases,
    templates: {
      en: "A rectangular plot is made {rate1}% longer without changing its area. By what percentage must its width decrease?",
      hi: "एक आयत की लंबाई में {rate1}% की वृद्धि की जाती है। क्षेत्रफल को अपरिवर्तित रखने के लिए उसकी चौड़ाई में कितने प्रतिशत की कमी करनी होगी?",
      pa: "ਇੱਕ ਆਇਤ ਦੀ ਲੰਬਾਈ ਵਿੱਚ {rate1}% ਦਾ ਵਾਧਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਖੇਤਰਫਲ ਨੂੰ ਬਦਲਿਆ ਬਿਨਾਂ ਰੱਖਣ ਲਈ ਉਸਦੀ ਚੌੜਾਈ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦੀ ਕਮੀ ਕਰਨੀ ਪਵੇਗੀ?",
    },
    run: (v) => {
      const p = n(v, "rate1"), breadth = roundTo((100 * 100) / (100 + p), 4), value = roundTo(100 - breadth, 4);
      return {
        value, evidence: { newBreadth: breadth },
        steps: [
          tag("Take both the length and the breadth as 100. The length becomes " + f(100 + p) + ", while the area must stay 10000.", "लंबाई और चौड़ाई दोनों को 100 मानिए। लंबाई " + f(100 + p) + " हो जाती है, जबकि क्षेत्रफल 10000 ही रहना चाहिए।", "ਲੰਬਾਈ ਅਤੇ ਚੌੜਾਈ ਦੋਵਾਂ ਨੂੰ 100 ਮੰਨੋ। ਲੰਬਾਈ " + f(100 + p) + " ਹੋ ਜਾਂਦੀ ਹੈ, ਜਦਕਿ ਖੇਤਰਫਲ 10000 ਹੀ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ।", `\\text{Old area}=100\\times100=10000`),
          tag("So the new breadth is the area divided by the new length.", "इसलिए नई चौड़ाई = क्षेत्रफल ÷ नई लंबाई।", "ਇਸ ਲਈ ਨਵੀਂ ਚੌੜਾਈ = ਖੇਤਰਫਲ ÷ ਨਵੀਂ ਲੰਬਾਈ।", `\\frac{10000}{${f(100 + p)}}=${f(breadth)}`),
          tag("The breadth falls from 100 to " + f(breadth) + ", so the decrease is " + f(value) + "%.", "चौड़ाई 100 से घटकर " + f(breadth) + " रह जाती है, इसलिए कमी " + f(value) + "% है।", "ਚੌੜਾਈ 100 ਤੋਂ ਘਟ ਕੇ " + f(breadth) + " ਰਹਿ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਕਮੀ " + f(value) + "% ਹੈ।", `100-${f(breadth)}=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findAreaIncreaseFromRadius", cpId: "PCT-CP-008", questionLanguageId: "PCT-QL-508", answerType: "PERCENT", difficulty: "Medium",
    scenarioFamily: "circle_radius_area_change", requiredVariables: ["rate1"], cases: radiusCases,
    templates: {
      en: "A circle's radius grows by {rate1}%. By what percentage does its area grow?",
      hi: "एक वृत्त की त्रिज्या में {rate1}% की वृद्धि की जाती है। उसके क्षेत्रफल में कितने प्रतिशत की वृद्धि होगी?",
      pa: "ਇੱਕ ਚੱਕਰ ਦੇ ਅਰਧ-ਵਿਆਸ ਵਿੱਚ {rate1}% ਦਾ ਵਾਧਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਉਸਦੇ ਖੇਤਰਫਲ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਹੋਵੇਗਾ?",
    },
    run: (v) => {
      const p = n(v, "rate1"), newArea = roundTo(((100 + p) * (100 + p)) / 100, 4), value = roundTo(newArea - 100, 4);
      return {
        value, evidence: { newAreaOutOf100: newArea },
        steps: [
          tag("Area depends on the square of the radius. Take the old radius as 100, so it becomes " + f(100 + p) + ". Compare the squares in units of 100 × 100.", "क्षेत्रफल त्रिज्या के वर्ग पर निर्भर करता है। पुरानी त्रिज्या 100 मानिए, तो वह " + f(100 + p) + " हो जाती है। 100 × 100 की इकाई में वर्गों की तुलना कीजिए।", "ਖੇਤਰਫਲ ਅਰਧ-ਵਿਆਸ ਦੇ ਵਰਗ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਪੁਰਾਣਾ ਅਰਧ-ਵਿਆਸ 100 ਮੰਨੋ, ਤਾਂ ਉਹ " + f(100 + p) + " ਹੋ ਜਾਂਦਾ ਹੈ। 100 × 100 ਦੀ ਇਕਾਈ ਵਿੱਚ ਵਰਗਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।", `\\frac{${f(100 + p)}^2}{100}=${f(newArea)}`),
          tag("The old area is 100 in the same units, so the increase is " + f(value) + "%.", "उन्हीं इकाइयों में पुराना क्षेत्रफल 100 है, इसलिए वृद्धि " + f(value) + "% है।", "ਇਨ੍ਹਾਂ ਹੀ ਇਕਾਈਆਂ ਵਿੱਚ ਪੁਰਾਣਾ ਖੇਤਰਫਲ 100 ਹੈ, ਇਸ ਲਈ ਵਾਧਾ " + f(value) + "% ਹੈ।", `${f(newArea)}-100=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findVolumeIncreaseFromEdge", cpId: "PCT-CP-008", questionLanguageId: "PCT-QL-509", answerType: "PERCENT", difficulty: "Medium",
    scenarioFamily: "cube_edge_volume_change", requiredVariables: ["rate1"], cases: edgeCases,
    templates: {
      en: "Each edge of a cube is lengthened by {rate1}%. By what percentage does its volume increase?",
      hi: "एक घन की भुजा में {rate1}% की वृद्धि की जाती है। उसके आयतन में कितने प्रतिशत की वृद्धि होगी?",
      pa: "ਇੱਕ ਘਣ ਦੀ ਭੁਜਾ ਵਿੱਚ {rate1}% ਦਾ ਵਾਧਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਉਸਦੇ ਆਇਤਨ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਦਾ ਵਾਧਾ ਹੋਵੇਗਾ?",
    },
    run: (v) => {
      const p = n(v, "rate1"), r = (100 + p) / 100, newVolume = roundTo(r * r * r * 100, 4), value = roundTo(newVolume - 100, 4);
      return {
        value, evidence: { newVolumeOutOf100: newVolume },
        steps: [
          tag("Volume depends on the cube of the edge. If the edge becomes " + f(r) + " times, the volume becomes " + f(r) + " × " + f(r) + " × " + f(r) + " times.", "आयतन भुजा के घन पर निर्भर करता है। यदि भुजा " + f(r) + " गुनी हो जाए, तो आयतन " + f(r) + " × " + f(r) + " × " + f(r) + " गुना हो जाता है।", "ਆਇਤਨ ਭੁਜਾ ਦੇ ਘਣ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਜੇ ਭੁਜਾ " + f(r) + " ਗੁਣਾ ਹੋ ਜਾਵੇ, ਤਾਂ ਆਇਤਨ " + f(r) + " × " + f(r) + " × " + f(r) + " ਗੁਣਾ ਹੋ ਜਾਂਦਾ ਹੈ।", `${f(r)}^3\\times100=${f(newVolume)}`),
          tag("Taking the old volume as 100, the increase is " + f(value) + "%.", "पुराना आयतन 100 मानने पर वृद्धि " + f(value) + "% है।", "ਪੁਰਾਣਾ ਆਇਤਨ 100 ਮੰਨਣ ਤੇ ਵਾਧਾ " + f(value) + "% ਹੈ।", `${f(newVolume)}-100=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findRunsByRunning", cpId: "PCT-CP-004", questionLanguageId: "PCT-QL-510", answerType: "COUNT", difficulty: "Easy",
    scenarioFamily: "cricket_runs_by_running", requiredVariables: ["baseValue", "rate1", "rate2"], cases: runsCases,
    templates: {
      en: "A batter scores {baseValue} runs in an innings. Fours account for {rate1}% of the runs and sixes for {rate2}%. If all other runs are scored by running between the wickets, how many runs is that?",
      hi: "एक बल्लेबाज़ ने एक पारी में {baseValue} रन बनाए। इनमें से {rate1}% रन चौकों से और {rate2}% छक्कों से बने। बाकी रन उसने विकेटों के बीच दौड़कर बनाए। उसने कितने रन दौड़कर बनाए?",
      pa: "ਇੱਕ ਬੱਲੇਬਾਜ਼ ਨੇ ਇੱਕ ਪਾਰੀ ਵਿੱਚ {baseValue} ਦੌੜਾਂ ਬਣਾਈਆਂ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ {rate1}% ਦੌੜਾਂ ਚੌਕਿਆਂ ਨਾਲ ਅਤੇ {rate2}% ਛੱਕਿਆਂ ਨਾਲ ਬਣੀਆਂ। ਬਾਕੀ ਦੌੜਾਂ ਉਸ ਨੇ ਵਿਕਟਾਂ ਵਿਚਕਾਰ ਦੌੜ ਕੇ ਬਣਾਈਆਂ। ਉਸ ਨੇ ਕਿੰਨੀਆਂ ਦੌੜਾਂ ਦੌੜ ਕੇ ਬਣਾਈਆਂ?",
    },
    run: (v) => {
      const t = n(v, "baseValue"), a = n(v, "rate1"), b = n(v, "rate2"), rest = 100 - a - b, value = roundTo((t * rest) / 100, 4);
      return {
        value, evidence: { runningShare: rest },
        steps: [
          tag("Boundaries account for " + f(a) + "% + " + f(b) + "% = " + f(a + b) + "% of the runs, so running gives the remaining " + f(rest) + "%.", "चौके और छक्के मिलाकर " + f(a) + "% + " + f(b) + "% = " + f(a + b) + "% रन देते हैं, इसलिए दौड़कर बाकी " + f(rest) + "% रन बने।", "ਚੌਕੇ ਅਤੇ ਛੱਕੇ ਮਿਲਾ ਕੇ " + f(a) + "% + " + f(b) + "% = " + f(a + b) + "% ਦੌੜਾਂ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਦੌੜ ਕੇ ਬਾਕੀ " + f(rest) + "% ਦੌੜਾਂ ਬਣੀਆਂ।", `100\\%-${f(a + b)}\\%=${f(rest)}\\%`),
          tag("Take " + f(rest) + "% of the total runs.", "कुल रनों का " + f(rest) + "% निकालिए।", "ਕੁੱਲ ਦੌੜਾਂ ਦਾ " + f(rest) + "% ਕੱਢੋ।", `${f(t)}\\times\\frac{${f(rest)}}{100}=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findPercentFromFraction", cpId: "PCT-CP-004", questionLanguageId: "PCT-QL-511", answerType: "PERCENT", difficulty: "Easy",
    scenarioFamily: "fraction_to_percent", requiredVariables: ["value1", "value2"], cases: fractionCases,
    templates: {
      en: "What percentage of {value2} is {value1}?",
      hi: "भिन्न {value1}/{value2} को प्रतिशत में व्यक्त कीजिए।",
      pa: "ਭਿੰਨ {value1}/{value2} ਨੂੰ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ ਪ੍ਰਗਟ ਕਰੋ।",
    },
    run: (v) => {
      const a = n(v, "value1"), b = n(v, "value2"), value = roundTo((a * 100) / b, 4);
      return {
        value, evidence: {},
        steps: [
          tag("A percentage is a fraction written out of 100, so multiply the fraction by 100.", "प्रतिशत 100 में से लिखी गई भिन्न है, इसलिए भिन्न को 100 से गुणा कीजिए।", "ਪ੍ਰਤੀਸ਼ਤ 100 ਵਿੱਚੋਂ ਲਿਖਿਆ ਭਿੰਨ ਹੈ, ਇਸ ਲਈ ਭਿੰਨ ਨੂੰ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।", `\\frac{${f(a)}}{${f(b)}}\\times100=${pc(value)}`),
        ],
      };
    },
  },
  {
    mode: "findValueFromFractionalRate", cpId: "PCT-CP-004", questionLanguageId: "PCT-QL-512", answerType: "AMOUNT", difficulty: "Easy",
    scenarioFamily: "fractional_rate_value", requiredVariables: ["baseValue", "rateText"], cases: fractionalCases,
    templates: {
      en: "What is the value of {rateText}% of {baseValue}?",
      hi: "{baseValue} का {rateText}% ज्ञात कीजिए।",
      pa: "{baseValue} ਦਾ {rateText}% ਪਤਾ ਕਰੋ।",
    },
    run: (v) => {
      const base = n(v, "baseValue"), key = String(v["rateText"]), fr = FRACTIONAL_RATES[key]!, value = roundTo((base * fr.num) / fr.den, 4);
      return {
        value, evidence: { fraction: `${fr.num}/${fr.den}` },
        steps: [
          tag(key + "% is the same as the fraction " + fr.num + "/" + fr.den + ". Using the exact fraction avoids rounding.", key + "% भिन्न " + fr.num + "/" + fr.den + " के बराबर है। सटीक भिन्न लेने से पूर्णांकन की गलती नहीं होती।", key + "% ਭਿੰਨ " + fr.num + "/" + fr.den + " ਦੇ ਬਰਾਬਰ ਹੈ। ਸਹੀ ਭਿੰਨ ਲੈਣ ਨਾਲ ਗੋਲ ਕਰਨ ਦੀ ਗਲਤੀ ਨਹੀਂ ਹੁੰਦੀ।", `${key}\\%=${fr.tex}`),
          tag("Now take that fraction of the number.", "अब संख्या का यही भिन्न निकालिए।", "ਹੁਣ ਸੰਖਿਆ ਦਾ ਇਹੀ ਭਿੰਨ ਕੱਢੋ।", `${f(base)}\\times${fr.tex}=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findPercentOfPercentValue", cpId: "PCT-CP-009", questionLanguageId: "PCT-QL-513", answerType: "AMOUNT", difficulty: "Easy",
    scenarioFamily: "percent_of_percent", requiredVariables: ["baseValue", "rate1", "rate2"], cases: percentOfPercentCases,
    templates: {
      en: "A quantity is {rate2}% of {baseValue}. What is {rate1}% of this quantity?",
      hi: "{baseValue} के {rate2}% का {rate1}% ज्ञात कीजिए।",
      pa: "{baseValue} ਦੇ {rate2}% ਦਾ {rate1}% ਪਤਾ ਕਰੋ।",
    },
    run: (v) => {
      const N = n(v, "baseValue"), a = n(v, "rate1"), b = n(v, "rate2"), inner = roundTo((N * b) / 100, 4), value = roundTo((inner * a) / 100, 4);
      return {
        value, evidence: { inner },
        steps: [
          tag("Work from the inside: first take " + f(b) + "% of " + f(N) + ".", "अंदर से शुरू कीजिए: पहले " + f(N) + " का " + f(b) + "% निकालिए।", "ਅੰਦਰੋਂ ਸ਼ੁਰੂ ਕਰੋ: ਪਹਿਲਾਂ " + f(N) + " ਦਾ " + f(b) + "% ਕੱਢੋ।", `${f(N)}\\times\\frac{${f(b)}}{100}=${f(inner)}`),
          tag("Then take " + f(a) + "% of that result.", "फिर उस परिणाम का " + f(a) + "% निकालिए।", "ਫਿਰ ਉਸ ਨਤੀਜੇ ਦਾ " + f(a) + "% ਕੱਢੋ।", `${f(inner)}\\times\\frac{${f(a)}}{100}=${f(value)}`),
        ],
      };
    },
  },
  {
    mode: "findSmallerNumberFromSum", cpId: "PCT-CP-010", questionLanguageId: "PCT-QL-514", answerType: "AMOUNT", difficulty: "Medium",
    scenarioFamily: "two_numbers_sum_percent", requiredVariables: ["rate1", "value1"], cases: sumCases,
    templates: {
      en: "Two positive numbers add up to {value1}. The smaller is {rate1}% of the larger. What is the smaller number?",
      hi: "दो संख्याओं का योग {value1} है। यदि एक संख्या दूसरी संख्या का {rate1}% है, तो छोटी संख्या ज्ञात कीजिए।",
      pa: "ਦੋ ਸੰਖਿਆਵਾਂ ਦਾ ਜੋੜ {value1} ਹੈ। ਜੇ ਇੱਕ ਸੰਖਿਆ ਦੂਜੀ ਸੰਖਿਆ ਦਾ {rate1}% ਹੈ, ਤਾਂ ਛੋਟੀ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।",
    },
    run: (v) => {
      const x = n(v, "rate1"), s = n(v, "value1"), value = roundTo((s * x) / (100 + x), 4), larger = roundTo(s - value, 4);
      return {
        value, evidence: { larger },
        steps: [
          tag("If the larger number is 100 parts, the smaller one is " + f(x) + " parts, so together they make " + f(100 + x) + " parts.", "यदि बड़ी संख्या 100 भाग है, तो छोटी संख्या " + f(x) + " भाग है, इसलिए दोनों मिलकर " + f(100 + x) + " भाग हुए।", "ਜੇ ਵੱਡੀ ਸੰਖਿਆ 100 ਹਿੱਸੇ ਹੈ, ਤਾਂ ਛੋਟੀ ਸੰਖਿਆ " + f(x) + " ਹਿੱਸੇ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਮਿਲ ਕੇ " + f(100 + x) + " ਹਿੱਸੇ ਹੋਏ।", `${f(x)}+100=${f(100 + x)}`),
          tag("The smaller number is " + f(x) + " of those " + f(100 + x) + " parts.", "छोटी संख्या इन " + f(100 + x) + " भागों में से " + f(x) + " भाग है।", "ਛੋਟੀ ਸੰਖਿਆ ਇਨ੍ਹਾਂ " + f(100 + x) + " ਹਿੱਸਿਆਂ ਵਿੱਚੋਂ " + f(x) + " ਹਿੱਸੇ ਹੈ।", `${f(s)}\\times\\frac{${f(x)}}{${f(100 + x)}}=${f(value)}`),
        ],
      };
    },
  },
];

const BY_MODE = new Map(PCT_007_EXTRA_DEFINITIONS.map((d) => [d.mode, d]));
export const PCT_007_EXTRA_QL_IDS = PCT_007_EXTRA_DEFINITIONS.map((d) => d.questionLanguageId);

export function getPct007Extra(mode: string) {
  return BY_MODE.get(mode);
}

export function pickPct007ExtraCase(mode: string, seed: string): Case {
  const def = BY_MODE.get(mode)!;
  return def.cases[stableBucket(seed, def.cases.length)]!;
}

export function renderPct007ExtraLines(mode: string, vars: Vars, language: "en" | "hi" | "pa", answer: string): string[] {
  const def = BY_MODE.get(mode)!;
  const { steps } = def.run(vars);
  const clean = answer.replaceAll("$$", "").trim();
  const closing: Step = {
    en: `So the required answer is ${clean}.`,
    hi: `इसलिए अभीष्ट उत्तर ${clean} है।`,
    pa: `ਇਸ ਲਈ ਲੋੜੀਂਦਾ ਉੱਤਰ ${clean} ਹੈ।`,
    math: `\\text{Answer}=${clean}`,
  };
  const localMath = (math: string) =>
    language === "en" ? math : math.replace(/\\text\{[^}]*\}\s*=\s*/g, "").replace(/\\text\{[^}]*\}/g, "");
  return [...steps, closing].flatMap((s) => [s[language], mathJaxBlock(localMath(s.math))]);
}
