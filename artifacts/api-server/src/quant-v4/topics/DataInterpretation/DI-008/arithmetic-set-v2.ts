import { hashSeed, pick, ratioDisplay, seededRandom, shuffle } from "../DI-001/exact";
import { SALES_CONTEXTS, joinNames, tableWords, type SalesContext, type SalesLang } from "./arithmetic-language-v2";
import type {
  Di008V2Difficulty,
  Di008V2ExamProfile,
  Di008V2Explanation,
  Di008V2Option,
  Di008V2Question,
  Di008V2QuestionSet,
  Di008V2Row,
  Di008V2Stimulus,
  Di008V2TaskKind,
  Di008V2ValidationCheck,
} from "./arithmetic-v2-types";

/*
 * DI-008 sales tables.
 * The table is built from round revenue shares, so every answer is exact: whole rupees, whole or half percentages,
 * and ratios with small terms. The seed alone fixes the table, the items asked about and the option order, so the
 * English, Hindi and Punjabi questions for one seed are the same question.
 */

const GROWTH_RATES = [10, 20, 25, 40, 50] as const;
const PROFIT_RATES = [10, 20, 25, 40, 50] as const;
const SHARE_SETS = [
  [12, 16, 20, 24, 28], [10, 15, 20, 25, 30], [8, 16, 20, 24, 32], [10, 14, 18, 26, 32],
  [12, 14, 20, 24, 30], [16, 18, 20, 22, 24], [8, 12, 20, 28, 32], [10, 16, 22, 24, 28],
] as const;
const YEAR_PAIRS = [[2022, 2023], [2023, 2024]] as const;
const MIN_UNITS = 150;
const MAX_UNITS = 900;
const MAX_DATA_ATTEMPTS = 400;

const EASY_TASKS: readonly Di008V2TaskKind[] = ["UNIT_INCREASE", "REVENUE_AMOUNT"];
const MEDIUM_ARITHMETIC_TASKS: readonly Di008V2TaskKind[] = ["PERCENT_CHANGE", "PROFIT_AMOUNT", "PROFIT_PERCENT"];
const MEDIUM_COMPARISON_TASKS: readonly Di008V2TaskKind[] = ["REVENUE_SHARE", "PROFIT_RATIO", "AVERAGE_PROFIT"];
const HARD_AGGREGATE_TASKS: readonly Di008V2TaskKind[] = ["COMBINED_PERCENT_CHANGE", "COMBINED_PROFIT_PERCENT"];
const HARD_WEIGHTED_TASKS: readonly Di008V2TaskKind[] = ["GROUP_REVENUE_RATIO", "WEIGHTED_AVERAGE_SELLING_PRICE"];

const DIFFICULTY_BY_TASK: Readonly<Record<Di008V2TaskKind, Di008V2Difficulty>> = {
  UNIT_INCREASE: "Easy",
  REVENUE_AMOUNT: "Easy",
  PERCENT_CHANGE: "Medium",
  PROFIT_AMOUNT: "Medium",
  PROFIT_PERCENT: "Medium",
  REVENUE_SHARE: "Medium",
  PROFIT_RATIO: "Medium",
  AVERAGE_PROFIT: "Medium",
  COMBINED_PERCENT_CHANGE: "Hard",
  COMBINED_PROFIT_PERCENT: "Hard",
  GROUP_REVENUE_RATIO: "Hard",
  WEIGHTED_AVERAGE_SELLING_PRICE: "Hard",
};

type Data = Readonly<{
  context: SalesContext;
  y1: number;
  y2: number;
  rows: readonly Di008V2Row[];
  shares: readonly number[];
}>;

type Pick = Readonly<{ primary: readonly number[]; secondary?: readonly number[] }>;
type Candidate = Readonly<{ text: string | null; misconceptionId: string; derivation: string }>;

/* ---------------- exact arithmetic ---------------- */

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/** Percentage text when n/d × 100 is a whole number or ends in .5; otherwise null. */
function cleanPercent(n: number, d: number): string | null {
  if (d <= 0 || n <= 0 || (n * 200) % d !== 0) return null;
  const halves = (n * 200) / d;
  return (halves % 2 === 0 ? String(halves / 2) : `${(halves - 1) / 2}.5`) + "%";
}

function exactPercent(n: number, d: number): string {
  const text = cleanPercent(n, d);
  if (!text) throw new Error(`DI-008 percentage ${n}/${d} is not exact.`);
  return text;
}

function cleanRatio(a: number, b: number, limit = 60): string | null {
  if (a <= 0 || b <= 0 || a === b) return null;
  const g = gcd(a, b);
  return a / g <= limit && b / g <= limit ? ratioDisplay(a, b) : null;
}

/** Indian digit grouping: 240000 → 2,40,000. */
export function indianNumber(value: number): string {
  const digits = String(Math.abs(value));
  const sign = value < 0 ? "−" : "";
  if (digits.length <= 3) return sign + digits;
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/gu, ",");
  return sign + rest + "," + last3;
}
const num = indianNumber;
const money = (value: number) => "₹" + num(value);
const cost = (row: Di008V2Row) => row.unitsCurrent * row.costPerUnit;
const revenue = (row: Di008V2Row) => row.unitsCurrent * row.sellingPricePerUnit;
const profit = (row: Di008V2Row) => revenue(row) - cost(row);
const sum = (rows: readonly Di008V2Row[], ix: readonly number[], f: (row: Di008V2Row) => number) => ix.reduce((s, i) => s + f(rows[i]!), 0);
const prev = (row: Di008V2Row) => row.unitsPrevious;
const curr = (row: Di008V2Row) => row.unitsCurrent;

function subsets(size: number): number[][] {
  const out: number[][] = [];
  const walk = (start: number, chosen: number[]) => {
    if (chosen.length === size) { out.push(chosen); return; }
    for (let i = start; i < 5; i += 1) walk(i + 1, [...chosen, i]);
  };
  walk(0, []);
  return out;
}

/* ---------------- table construction ---------------- */

function buildData(seed: string): Data | null {
  const random = seededRandom(seed);
  const context = pick(random, SALES_CONTEXTS);
  const [y1, y2] = pick(random, YEAR_PAIRS);
  const shares = shuffle(random, pick(random, SHARE_SETS));
  const total = pick(random, context.totalRevenues);
  const labels = shuffle(random, context.items.map((item) => item.en)).slice(0, 5);
  const rows: Di008V2Row[] = [];
  const usedGrowth = new Set<number>();
  const usedRate = new Set<number>();
  for (let index = 0; index < 5; index += 1) {
    const target = (total * shares[index]!) / 100;
    const options: Di008V2Row[] = [];
    for (const sellingPricePerUnit of context.sellingPrices) {
      if (target % sellingPricePerUnit !== 0) continue;
      const unitsCurrent = target / sellingPricePerUnit;
      if (unitsCurrent < MIN_UNITS || unitsCurrent > MAX_UNITS) continue;
      for (const growth of GROWTH_RATES) {
        const unitsPrevious = (unitsCurrent * 100) / (100 + growth);
        if (!Number.isInteger(unitsPrevious)) continue;
        for (const rate of PROFIT_RATES) {
          const costPerUnit = (sellingPricePerUnit * 100) / (100 + rate);
          if (!Number.isInteger(costPerUnit)) continue;
          options.push({ label: labels[index]!, unitsPrevious, unitsCurrent, costPerUnit, sellingPricePerUnit });
        }
      }
    }
    if (!options.length) return null;
    // Prefer a growth rate and a profit rate that no earlier row uses, so combined questions are not trivial.
    const growthOf = (row: Di008V2Row) => ((row.unitsCurrent - row.unitsPrevious) * 100) / row.unitsPrevious;
    const rateOf = (row: Di008V2Row) => ((row.sellingPricePerUnit - row.costPerUnit) * 100) / row.costPerUnit;
    const score = (row: Di008V2Row) => (usedGrowth.has(growthOf(row)) ? 1 : 0) + (usedRate.has(rateOf(row)) ? 1 : 0);
    const best = Math.min(...options.map(score));
    const chosen = pick(random, options.filter((row) => score(row) === best));
    usedGrowth.add(growthOf(chosen));
    usedRate.add(rateOf(chosen));
    rows.push(chosen);
  }
  return { context, y1, y2, rows, shares };
}

/* ---------------- which rows each task may ask about ---------------- */

function picksFor(kind: Di008V2TaskKind, profile: Di008V2ExamProfile, rows: readonly Di008V2Row[]): Pick[] {
  const prelims = profile === "BANKING_PRELIMS";
  const singles = subsets(1).map((primary) => ({ primary }));
  const pctUnits = (ix: number[]) => cleanPercent(sum(rows, ix, curr) - sum(rows, ix, prev), sum(rows, ix, prev)) !== null;
  const pctProfit = (ix: number[]) => cleanPercent(sum(rows, ix, profit), sum(rows, ix, cost)) !== null;
  const split = (size: number, other: number) => {
    const out: Pick[] = [];
    for (const left of subsets(size)) {
      for (const right of subsets(other)) {
        if (right.some((i) => left.includes(i))) continue;
        out.push({ primary: left, secondary: right });
      }
    }
    return out;
  };
  switch (kind) {
    case "UNIT_INCREASE":
    case "REVENUE_AMOUNT":
      return singles;
    case "PERCENT_CHANGE":
      return prelims ? singles : subsets(2).filter(pctUnits).map((primary) => ({ primary }));
    case "PROFIT_AMOUNT":
      return prelims ? singles : subsets(2).map((primary) => ({ primary }));
    case "PROFIT_PERCENT":
      return prelims ? singles : subsets(2).filter(pctProfit).map((primary) => ({ primary }));
    case "REVENUE_SHARE":
      return prelims ? singles : subsets(2).map((primary) => ({ primary }));
    case "PROFIT_RATIO":
      return (prelims ? split(1, 1) : split(2, 2)).filter((p) => cleanRatio(sum(rows, p.primary, profit), sum(rows, p.secondary!, profit), 50) !== null);
    case "AVERAGE_PROFIT": {
      const size = prelims ? 2 : 3;
      return subsets(size).filter((ix) => sum(rows, ix, profit) % size === 0).map((primary) => ({ primary }));
    }
    case "COMBINED_PERCENT_CHANGE":
      return subsets(prelims ? 2 : 3).filter(pctUnits).map((primary) => ({ primary }));
    case "COMBINED_PROFIT_PERCENT":
      return subsets(prelims ? 2 : 3).filter(pctProfit).map((primary) => ({ primary }));
    case "GROUP_REVENUE_RATIO":
      return (prelims ? split(2, 2) : split(2, 3)).filter((p) => cleanRatio(sum(rows, p.primary, revenue), sum(rows, p.secondary!, revenue), 50) !== null);
    case "WEIGHTED_AVERAGE_SELLING_PRICE":
      return subsets(prelims ? 2 : 3).filter((ix) => sum(rows, ix, revenue) % sum(rows, ix, curr) === 0).map((primary) => ({ primary }));
  }
}

function chooseTasks(seed: string): Di008V2TaskKind[] {
  const tasks: Di008V2TaskKind[] = [
    pick(seededRandom(seed + ":easy-task"), EASY_TASKS),
    pick(seededRandom(seed + ":medium-arithmetic-task"), MEDIUM_ARITHMETIC_TASKS),
    pick(seededRandom(seed + ":medium-comparison-task"), MEDIUM_COMPARISON_TASKS),
    pick(seededRandom(seed + ":hard-aggregate-task"), HARD_AGGREGATE_TASKS),
    pick(seededRandom(seed + ":hard-weighted-task"), HARD_WEIGHTED_TASKS),
  ];
  return shuffle(seededRandom(seed + ":question-order"), tasks);
}

/** The table depends on the seed only, so Prelims and Mains share it; it must suit the tasks of both. */
function buildSharedData(seed: string): Data {
  const prelimsTasks = chooseTasks(seed + ":BANKING_PRELIMS");
  const mainsTasks = chooseTasks(seed + ":BANKING_MAINS");
  for (let attempt = 0; attempt < MAX_DATA_ATTEMPTS; attempt += 1) {
    const data = buildData(`${seed}:data:${attempt}`);
    if (!data) continue;
    const ok = prelimsTasks.every((kind) => picksFor(kind, "BANKING_PRELIMS", data.rows).length > 0)
      && mainsTasks.every((kind) => picksFor(kind, "BANKING_MAINS", data.rows).length > 0);
    if (ok) return data;
  }
  throw new Error(`DI-008 could not build an exact sales table for ${seed}.`);
}

/* ---------------- wording ---------------- */

type W = Readonly<{
  lang: SalesLang;
  y1: number;
  y2: number;
  name: (index: number) => string;
  group: (ix: readonly number[]) => string;
  end: string;
}>;

function L(w: W, en: string, hi: string, pa: string) {
  return w.lang === "en" ? en : w.lang === "hi" ? hi : pa;
}

function groupBracket(w: W, ix: readonly number[]) {
  return ix.length > 1 ? `(${w.group(ix)})` : w.group(ix);
}

function stemFor(kind: Di008V2TaskKind, variant: 0 | 1 | 2, w: W, p: Pick): string {
  const G = w.group(p.primary);
  const n = p.primary.length;
  const R = p.secondary ? w.group(p.secondary) : "";
  const { y1, y2 } = w;
  const totEn = n > 1 ? "total " : "";
  const togEn = n > 1 ? " together" : "";
  const totHi = n > 1 ? "कुल " : "";
  const totPa = n > 1 ? "ਕੁੱਲ " : "";
  const pick3 = (en: readonly string[], hi: readonly string[], pa: readonly string[]) => L(w, en[variant]!, hi[variant]!, pa[variant]!);
  switch (kind) {
    case "UNIT_INCREASE":
      return pick3(
        [
          `How many more units of ${G} were sold in ${y2} than in ${y1}?`,
          `By how many units did the sale of ${G} increase from ${y1} to ${y2}?`,
          `What is the increase in the number of units of ${G} sold from ${y1} to ${y2}?`,
        ],
        [
          `${y2} में ${G} की इकाइयाँ ${y1} की तुलना में कितनी अधिक बिकीं?`,
          `${y1} से ${y2} तक ${G} की बिक्री कितनी इकाई बढ़ी?`,
          `${y1} से ${y2} तक ${G} की बिकी इकाइयों की संख्या में कितनी वृद्धि हुई?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਦੀਆਂ ਇਕਾਈਆਂ ${y1} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੀਆਂ ਵੱਧ ਵਿਕੀਆਂ?`,
          `${y1} ਤੋਂ ${y2} ਤੱਕ ${G} ਦੀ ਵਿਕਰੀ ਕਿੰਨੀਆਂ ਇਕਾਈਆਂ ਵਧੀ?`,
          `${y1} ਤੋਂ ${y2} ਤੱਕ ${G} ਦੀਆਂ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਵਾਧਾ ਹੋਇਆ?`,
        ],
      );
    case "REVENUE_AMOUNT":
      return pick3(
        [
          `What was the revenue from the sale of ${G} in ${y2}?`,
          `What amount was received from selling ${G} in ${y2}?`,
          `What were the total sales of ${G} in ${y2}, in rupees?`,
        ],
        [
          `${y2} में ${G} की बिक्री से कितनी आय हुई?`,
          `${y2} में ${G} बेचकर कितनी राशि प्राप्त हुई?`,
          `${y2} में ${G} का कुल बिक्री मूल्य कितना था?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਦੀ ਵਿਕਰੀ ਤੋਂ ਕਿੰਨੀ ਆਮਦਨ ਹੋਈ?`,
          `${y2} ਵਿੱਚ ${G} ਵੇਚ ਕੇ ਕਿੰਨੀ ਰਕਮ ਮਿਲੀ?`,
          `${y2} ਵਿੱਚ ${G} ਦਾ ਕੁੱਲ ਵਿਕਰੀ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?`,
        ],
      );
    case "PERCENT_CHANGE":
      return pick3(
        [
          `By what percentage did the ${totEn}number of units of ${G} sold increase from ${y1} to ${y2}?`,
          `What is the percentage increase in the ${totEn}units of ${G} sold in ${y2} over ${y1}?`,
          `From ${y1} to ${y2}, by what percentage did the ${totEn}units of ${G} sold go up?`,
        ],
        [
          `${y1} से ${y2} तक ${G} की ${totHi}बिकी इकाइयों में कितने प्रतिशत की वृद्धि हुई?`,
          `${y1} की तुलना में ${y2} में ${G} की ${totHi}बिकी इकाइयाँ कितने प्रतिशत अधिक थीं?`,
          `${G} की ${totHi}बिक्री (इकाइयों में) ${y1} से ${y2} तक कितने प्रतिशत बढ़ी?`,
        ],
        [
          `${y1} ਤੋਂ ${y2} ਤੱਕ ${G} ਦੀਆਂ ${totPa}ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਹੋਇਆ?`,
          `${y1} ਦੇ ਮੁਕਾਬਲੇ ${y2} ਵਿੱਚ ${G} ਦੀਆਂ ${totPa}ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸਨ?`,
          `${G} ਦੀ ${totPa}ਵਿਕਰੀ (ਇਕਾਈਆਂ ਵਿੱਚ) ${y1} ਤੋਂ ${y2} ਤੱਕ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ?`,
        ],
      );
    case "COMBINED_PERCENT_CHANGE":
      return pick3(
        [
          `What is the percentage increase in the total units of ${G} sold from ${y1} to ${y2}?`,
          `Taking ${G} together, by what percentage did the units sold rise from ${y1} to ${y2}?`,
          `By what percentage did the combined sale of ${G}, in units, grow from ${y1} to ${y2}?`,
        ],
        [
          `${G} को मिलाकर देखें तो ${y1} से ${y2} तक बिकी इकाइयों में कितने प्रतिशत की वृद्धि हुई?`,
          `${y1} से ${y2} तक ${G} की कुल बिक्री (इकाइयों में) कितने प्रतिशत बढ़ी?`,
          `${y1} की तुलना में ${y2} में ${G} की कुल बिकी इकाइयाँ कितने प्रतिशत अधिक थीं?`,
        ],
        [
          `${G} ਨੂੰ ਮਿਲਾ ਕੇ ਵੇਖੀਏ ਤਾਂ ${y1} ਤੋਂ ${y2} ਤੱਕ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ ਹੋਇਆ?`,
          `${y1} ਤੋਂ ${y2} ਤੱਕ ${G} ਦੀ ਕੁੱਲ ਵਿਕਰੀ (ਇਕਾਈਆਂ ਵਿੱਚ) ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵਧੀ?`,
          `${y1} ਦੇ ਮੁਕਾਬਲੇ ${y2} ਵਿੱਚ ${G} ਦੀਆਂ ਕੁੱਲ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸਨ?`,
        ],
      );
    case "PROFIT_AMOUNT":
      return pick3(
        [
          `What was the ${totEn}profit on ${G} in ${y2}?`,
          `How much profit was earned on ${G}${togEn} in ${y2}?`,
          `In ${y2}, how much profit did the sale of ${G} make${togEn}?`,
        ],
        [
          `${y2} में ${G} पर ${totHi}कितना लाभ हुआ?`,
          `${y2} में ${G} बेचकर ${totHi}कितना लाभ कमाया गया?`,
          `${y2} में ${G} की बिक्री से ${totHi}लाभ कितना था?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ${totPa}ਕਿੰਨਾ ਲਾਭ ਹੋਇਆ?`,
          `${y2} ਵਿੱਚ ${G} ਵੇਚ ਕੇ ${totPa}ਕਿੰਨਾ ਲਾਭ ਕਮਾਇਆ ਗਿਆ?`,
          `${y2} ਵਿੱਚ ${G} ਦੀ ਵਿਕਰੀ ਤੋਂ ${totPa}ਲਾਭ ਕਿੰਨਾ ਸੀ?`,
        ],
      );
    case "PROFIT_PERCENT":
      return pick3(
        [
          `What was the profit percentage on ${G}${togEn} in ${y2}?`,
          `In ${y2}, what percentage profit was made on ${G}${togEn}?`,
          `What was the profit on ${G}${togEn} in ${y2} as a percentage of cost?`,
        ],
        [
          `${y2} में ${G} पर ${totHi}लाभ प्रतिशत कितना था?`,
          `${y2} में ${G} पर ${totHi}कितने प्रतिशत लाभ हुआ?`,
          `${y2} में ${G} पर ${totHi}लाभ, लागत का कितना प्रतिशत था?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ${totPa}ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਸੀ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ${totPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਲਾਭ ਹੋਇਆ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ${totPa}ਲਾਭ, ਲਾਗਤ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
        ],
      );
    case "COMBINED_PROFIT_PERCENT":
      return pick3(
        [
          `Taking ${G} together, what was the profit percentage in ${y2}?`,
          `What was the overall profit percentage on ${G} in ${y2}?`,
          `In ${y2}, what percentage of their total cost was the total profit on ${G}?`,
        ],
        [
          `${G} को मिलाकर देखें तो ${y2} में लाभ प्रतिशत कितना था?`,
          `${y2} में ${G} पर कुल मिलाकर कितने प्रतिशत लाभ हुआ?`,
          `${y2} में ${G} पर कुल लाभ, उनकी कुल लागत का कितना प्रतिशत था?`,
        ],
        [
          `${G} ਨੂੰ ਮਿਲਾ ਕੇ ਵੇਖੀਏ ਤਾਂ ${y2} ਵਿੱਚ ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ ਕਿੰਨਾ ਸੀ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ਕੁੱਲ ਮਿਲਾ ਕੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਲਾਭ ਹੋਇਆ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ਕੁੱਲ ਲਾਭ, ਉਨ੍ਹਾਂ ਦੀ ਕੁੱਲ ਲਾਗਤ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
        ],
      );
    case "REVENUE_SHARE":
      return pick3(
        [
          `What percentage of the total revenue in ${y2} came from ${G}${togEn}?`,
          `In ${y2}, the revenue from ${G}${togEn} was what percentage of the revenue from all five items?`,
          `What percentage of the ${y2} revenue from all five items was earned by selling ${G}?`,
        ],
        [
          `${y2} में कुल आय का कितना प्रतिशत ${G} की बिक्री से आया?`,
          `${y2} में ${G} की बिक्री से ${totHi}आय, पाँचों वस्तुओं की कुल आय का कितना प्रतिशत थी?`,
          `${y2} में पाँचों वस्तुओं से हुई आय में ${G} का हिस्सा कितने प्रतिशत था?`,
        ],
        [
          `${y2} ਵਿੱਚ ਕੁੱਲ ਆਮਦਨ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${G} ਦੀ ਵਿਕਰੀ ਤੋਂ ਆਇਆ?`,
          `${y2} ਵਿੱਚ ${G} ਦੀ ਵਿਕਰੀ ਤੋਂ ${totPa}ਆਮਦਨ, ਪੰਜਾਂ ਵਸਤਾਂ ਦੀ ਕੁੱਲ ਆਮਦਨ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
          `${y2} ਵਿੱਚ ਪੰਜਾਂ ਵਸਤਾਂ ਤੋਂ ਹੋਈ ਆਮਦਨ ਵਿੱਚ ${G} ਦਾ ਹਿੱਸਾ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਸੀ?`,
        ],
      );
    case "PROFIT_RATIO": {
      const bl = groupBracket(w, p.primary);
      const br = groupBracket(w, p.secondary!);
      return pick3(
        [
          `What is the ratio of the ${totEn}profit on ${G} to that on ${R} in ${y2}?`,
          `In ${y2}, what was the ratio of the ${totEn}profit earned on ${G} to the ${totEn}profit earned on ${R}?`,
          `In ${y2}, what is the profit ratio ${bl} : ${br}?`,
        ],
        [
          `${y2} में ${G} पर ${totHi}लाभ और ${R} पर ${totHi}लाभ का अनुपात क्या है?`,
          `${y2} में ${G} पर हुए ${totHi}लाभ का ${R} पर हुए ${totHi}लाभ से अनुपात कितना है?`,
          `${y2} में लाभ का अनुपात ${bl} : ${br} कितना है?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ${totPa}ਲਾਭ ਅਤੇ ${R} ਉੱਤੇ ${totPa}ਲਾਭ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ਹੋਏ ${totPa}ਲਾਭ ਦਾ ${R} ਉੱਤੇ ਹੋਏ ${totPa}ਲਾਭ ਨਾਲ ਅਨੁਪਾਤ ਕਿੰਨਾ ਹੈ?`,
          `${y2} ਵਿੱਚ ਲਾਭ ਦਾ ਅਨੁਪਾਤ ${bl} : ${br} ਕਿੰਨਾ ਹੈ?`,
        ],
      );
    }
    case "AVERAGE_PROFIT":
      return pick3(
        [
          `What is the average profit earned on ${G} in ${y2}?`,
          `In ${y2}, what was the average of the profits on ${G}?`,
          `Taking the profit on each of ${G} in ${y2}, what is their average?`,
        ],
        [
          `${y2} में ${G} पर हुए लाभ का औसत कितना है?`,
          `${y2} में ${G} पर औसत लाभ कितना था?`,
          `${y2} में ${G} में से प्रत्येक पर हुए लाभ का औसत क्या है?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ਹੋਏ ਲਾਭ ਦੀ ਔਸਤ ਕਿੰਨੀ ਹੈ?`,
          `${y2} ਵਿੱਚ ${G} ਉੱਤੇ ਔਸਤ ਲਾਭ ਕਿੰਨਾ ਸੀ?`,
          `${y2} ਵਿੱਚ ${G} ਵਿੱਚੋਂ ਹਰੇਕ ਉੱਤੇ ਹੋਏ ਲਾਭ ਦੀ ਔਸਤ ਕੀ ਹੈ?`,
        ],
      );
    case "GROUP_REVENUE_RATIO": {
      const bl = groupBracket(w, p.primary);
      const br = groupBracket(w, p.secondary!);
      return pick3(
        [
          `What is the ratio of the total revenue from ${G} to that from ${R} in ${y2}?`,
          `What is the ratio of the ${y2} revenue from ${G} together to the ${y2} revenue from ${R} together?`,
          `What is the ratio, in ${y2}, of the combined revenue from ${G} to the combined revenue from ${R}?`,
        ],
        [
          `${y2} में ${G} की बिक्री से कुल आय और ${R} की बिक्री से कुल आय का अनुपात क्या है?`,
          `${y2} में आय का अनुपात ${bl} : ${br} कितना है?`,
          `${y2} में ${G} से मिलाकर हुई आय का ${R} से मिलाकर हुई आय से अनुपात क्या है?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਦੀ ਵਿਕਰੀ ਤੋਂ ਕੁੱਲ ਆਮਦਨ ਅਤੇ ${R} ਦੀ ਵਿਕਰੀ ਤੋਂ ਕੁੱਲ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
          `${y2} ਵਿੱਚ ਆਮਦਨ ਦਾ ਅਨੁਪਾਤ ${bl} : ${br} ਕਿੰਨਾ ਹੈ?`,
          `${y2} ਵਿੱਚ ${G} ਤੋਂ ਮਿਲਾ ਕੇ ਹੋਈ ਆਮਦਨ ਦਾ ${R} ਤੋਂ ਮਿਲਾ ਕੇ ਹੋਈ ਆਮਦਨ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`,
        ],
      );
    }
    case "WEIGHTED_AVERAGE_SELLING_PRICE":
      return pick3(
        [
          `What was the average selling price per unit of ${G} taken together in ${y2}?`,
          `In ${y2}, if all the units of ${G} sold are taken together, what was the average price received per unit?`,
          `What was the average amount received per unit sold of ${G} in ${y2}?`,
        ],
        [
          `${y2} में ${G} को मिलाकर प्रति इकाई औसत विक्रय मूल्य कितना था?`,
          `${y2} में ${G} की सभी बिकी इकाइयों को मिलाकर देखें तो प्रति इकाई औसतन कितनी राशि मिली?`,
          `${y2} में ${G} की प्रत्येक बिकी इकाई पर औसतन कितनी राशि प्राप्त हुई?`,
        ],
        [
          `${y2} ਵਿੱਚ ${G} ਨੂੰ ਮਿਲਾ ਕੇ ਪ੍ਰਤੀ ਇਕਾਈ ਔਸਤ ਵੇਚ ਮੁੱਲ ਕਿੰਨਾ ਸੀ?`,
          `${y2} ਵਿੱਚ ${G} ਦੀਆਂ ਸਾਰੀਆਂ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਨੂੰ ਮਿਲਾ ਕੇ ਵੇਖੀਏ ਤਾਂ ਪ੍ਰਤੀ ਇਕਾਈ ਔਸਤਨ ਕਿੰਨੀ ਰਕਮ ਮਿਲੀ?`,
          `${y2} ਵਿੱਚ ${G} ਦੀ ਹਰੇਕ ਵਿਕੀ ਇਕਾਈ ਉੱਤੇ ਔਸਤਨ ਕਿੰਨੀ ਰਕਮ ਮਿਲੀ?`,
        ],
      );
  }
}

function keyIdea(kind: Di008V2TaskKind, w: W, n: number): string {
  const { y1, y2 } = w;
  switch (kind) {
    case "UNIT_INCREASE":
      return L(w, `The increase is the number of units sold in ${y2} minus the number sold in ${y1}.`, `वृद्धि = ${y2} में बिकी इकाइयाँ − ${y1} में बिकी इकाइयाँ।`, `ਵਾਧਾ = ${y2} ਵਿੱਚ ਵਿਕੀਆਂ ਇਕਾਈਆਂ − ${y1} ਵਿੱਚ ਵਿਕੀਆਂ ਇਕਾਈਆਂ।`);
    case "REVENUE_AMOUNT":
      return L(w, "Revenue is the number of units sold multiplied by the selling price of one unit.", "बिक्री से आय = बिकी इकाइयाँ × एक इकाई का विक्रय मूल्य।", "ਵਿਕਰੀ ਤੋਂ ਆਮਦਨ = ਵਿਕੀਆਂ ਇਕਾਈਆਂ × ਇੱਕ ਇਕਾਈ ਦਾ ਵੇਚ ਮੁੱਲ।");
    case "PERCENT_CHANGE":
    case "COMBINED_PERCENT_CHANGE":
      return n > 1
        ? L(w, `Add the units of the named items for each year, then take the increase as a percentage of the ${y1} total. Averaging the separate growth rates gives a wrong answer.`, `बताई गई वस्तुओं की इकाइयाँ हर वर्ष के लिए अलग-अलग जोड़कर वृद्धि को ${y1} के योग का प्रतिशत लीजिए; अलग-अलग वृद्धि दरों का औसत लेना गलत है।`, `ਦੱਸੀਆਂ ਵਸਤਾਂ ਦੀਆਂ ਇਕਾਈਆਂ ਹਰ ਸਾਲ ਲਈ ਵੱਖ-ਵੱਖ ਜੋੜ ਕੇ ਵਾਧੇ ਨੂੰ ${y1} ਦੇ ਜੋੜ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਲਓ; ਵੱਖਰੀਆਂ ਵਾਧਾ ਦਰਾਂ ਦੀ ਔਸਤ ਲੈਣਾ ਗ਼ਲਤ ਹੈ।`)
        : L(w, `Percentage increase = increase ÷ units sold in ${y1} × 100. The base is always the earlier year.`, `प्रतिशत वृद्धि = वृद्धि ÷ ${y1} में बिकी इकाइयाँ × 100; आधार हमेशा पिछला वर्ष होता है।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ਵਾਧਾ ÷ ${y1} ਵਿੱਚ ਵਿਕੀਆਂ ਇਕਾਈਆਂ × 100; ਆਧਾਰ ਹਮੇਸ਼ਾ ਪਿਛਲਾ ਸਾਲ ਹੁੰਦਾ ਹੈ।`);
    case "PROFIT_AMOUNT":
      return L(w, "Profit on one unit is selling price minus cost price; multiply it by the units sold.", "एक इकाई पर लाभ = विक्रय मूल्य − क्रय मूल्य; इसे बिकी इकाइयों से गुणा कीजिए।", "ਇੱਕ ਇਕਾਈ ਉੱਤੇ ਲਾਭ = ਵੇਚ ਮੁੱਲ − ਖ਼ਰੀਦ ਮੁੱਲ; ਇਸ ਨੂੰ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਨਾਲ ਗੁਣਾ ਕਰੋ।");
    case "PROFIT_PERCENT":
    case "COMBINED_PROFIT_PERCENT":
      return n > 1
        ? L(w, "Add the costs and the profits of the named items separately, then divide total profit by total cost. Averaging the separate profit percentages gives a wrong answer.", "बताई गई वस्तुओं की लागत और लाभ अलग-अलग जोड़कर कुल लाभ ÷ कुल लागत × 100 लीजिए; अलग-अलग लाभ प्रतिशतों का औसत लेना गलत है।", "ਦੱਸੀਆਂ ਵਸਤਾਂ ਦੀ ਲਾਗਤ ਅਤੇ ਲਾਭ ਵੱਖ-ਵੱਖ ਜੋੜ ਕੇ ਕੁੱਲ ਲਾਭ ÷ ਕੁੱਲ ਲਾਗਤ × 100 ਲਓ; ਵੱਖਰੇ ਲਾਭ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦੀ ਔਸਤ ਲੈਣਾ ਗ਼ਲਤ ਹੈ।")
        : L(w, "Profit percentage = profit ÷ cost × 100. The base is always the cost.", "लाभ प्रतिशत = लाभ ÷ लागत × 100; आधार हमेशा लागत होती है।", "ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ = ਲਾਭ ÷ ਲਾਗਤ × 100; ਆਧਾਰ ਹਮੇਸ਼ਾ ਲਾਗਤ ਹੁੰਦੀ ਹੈ।");
    case "REVENUE_SHARE":
      return L(w, "Share = revenue from the named items ÷ revenue from all five items × 100.", "हिस्सा = बताई गई वस्तुओं की आय ÷ पाँचों वस्तुओं की कुल आय × 100।", "ਹਿੱਸਾ = ਦੱਸੀਆਂ ਵਸਤਾਂ ਦੀ ਆਮਦਨ ÷ ਪੰਜਾਂ ਵਸਤਾਂ ਦੀ ਕੁੱਲ ਆਮਦਨ × 100।");
    case "PROFIT_RATIO":
      return L(w, "Work out each profit in rupees, write them in the order asked and divide both by their HCF.", "दोनों लाभ रुपयों में पूछे गए क्रम में लिखिए और दोनों को उनके म.स.प. से भाग दीजिए।", "ਦੋਵੇਂ ਲਾਭ ਰੁਪਈਆਂ ਵਿੱਚ ਲੱਭ ਕੇ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ ਅਤੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਵੰਡੋ।");
    case "AVERAGE_PROFIT":
      return L(w, "Average profit = sum of the profits ÷ number of items.", "औसत लाभ = सभी लाभों का योग ÷ वस्तुओं की संख्या।", "ਔਸਤ ਲਾਭ = ਸਾਰੇ ਲਾਭਾਂ ਦਾ ਜੋੜ ÷ ਵਸਤਾਂ ਦੀ ਗਿਣਤੀ।");
    case "GROUP_REVENUE_RATIO":
      return L(w, "Add the revenues inside each group, then write the two group totals as a ratio in the order asked.", "हर समूह की आय जोड़कर दोनों योगों को पूछे गए क्रम में अनुपात के रूप में लिखिए।", "ਹਰ ਸਮੂਹ ਦੀ ਆਮਦਨ ਜੋੜ ਕੇ ਦੋਹਾਂ ਜੋੜਾਂ ਨੂੰ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਅਨੁਪਾਤ ਵਜੋਂ ਲਿਖੋ।");
    case "WEIGHTED_AVERAGE_SELLING_PRICE":
      return L(w, "Average selling price = total revenue ÷ total units sold. A simple average of the prices ignores how many units of each were sold.", "औसत विक्रय मूल्य = कुल आय ÷ कुल बिकी इकाइयाँ; कीमतों का साधारण औसत गलत है, क्योंकि हर वस्तु की बिकी इकाइयाँ अलग हैं।", "ਔਸਤ ਵੇਚ ਮੁੱਲ = ਕੁੱਲ ਆਮਦਨ ÷ ਕੁੱਲ ਵਿਕੀਆਂ ਇਕਾਈਆਂ; ਕੀਮਤਾਂ ਦੀ ਸਾਧਾਰਨ ਔਸਤ ਗ਼ਲਤ ਹੈ, ਕਿਉਂਕਿ ਹਰ ਵਸਤ ਦੀਆਂ ਵਿਕੀਆਂ ਇਕਾਈਆਂ ਵੱਖਰੀਆਂ ਹਨ।");
  }
}

/* explanation lines */

function unitsLine(w: W, i: number, row: Di008V2Row) {
  return L(w,
    `${w.name(i)}: ${row.unitsPrevious} units in ${w.y1} and ${row.unitsCurrent} units in ${w.y2}.`,
    `${w.name(i)}: ${w.y1} में ${row.unitsPrevious} इकाइयाँ और ${w.y2} में ${row.unitsCurrent} इकाइयाँ।`,
    `${w.name(i)}: ${w.y1} ਵਿੱਚ ${row.unitsPrevious} ਇਕਾਈਆਂ ਅਤੇ ${w.y2} ਵਿੱਚ ${row.unitsCurrent} ਇਕਾਈਆਂ।`);
}

function revenueLine(w: W, i: number, row: Di008V2Row) {
  const body = `${row.unitsCurrent} × ₹${row.sellingPricePerUnit} = ${money(revenue(row))}`;
  return L(w, `Revenue from ${w.name(i)} = ${body}.`, `${w.name(i)} की बिक्री से आय = ${body}।`, `${w.name(i)} ਦੀ ਵਿਕਰੀ ਤੋਂ ਆਮਦਨ = ${body}।`);
}

function profitLine(w: W, i: number, row: Di008V2Row) {
  const body = `${row.unitsCurrent} × (₹${row.sellingPricePerUnit} − ₹${row.costPerUnit}) = ${row.unitsCurrent} × ₹${row.sellingPricePerUnit - row.costPerUnit} = ${money(profit(row))}`;
  return L(w, `Profit on ${w.name(i)} = ${body}.`, `${w.name(i)} पर लाभ = ${body}।`, `${w.name(i)} ਉੱਤੇ ਲਾਭ = ${body}।`);
}

function costProfitLine(w: W, i: number, row: Di008V2Row) {
  const c = `${row.unitsCurrent} × ₹${row.costPerUnit} = ${money(cost(row))}`;
  const p = `${row.unitsCurrent} × ₹${row.sellingPricePerUnit - row.costPerUnit} = ${money(profit(row))}`;
  return L(w, `${w.name(i)}: cost = ${c}; profit = ${p}.`, `${w.name(i)}: लागत = ${c}; लाभ = ${p}।`, `${w.name(i)}: ਲਾਗਤ = ${c}; ਲਾਭ = ${p}।`);
}

function plus(values: readonly number[], rupee: boolean) {
  return values.map((value) => (rupee ? money(value) : String(value))).join(" + ");
}

function ratioLine(w: W, a: number, b: number) {
  const g = gcd(a, b);
  const answer = ratioDisplay(a, b);
  const note = g > 1 ? L(w, ` (dividing both by ${num(g)})`, ` (दोनों को ${num(g)} से भाग देकर)`, ` (ਦੋਹਾਂ ਨੂੰ ${num(g)} ਨਾਲ ਵੰਡ ਕੇ)`) : "";
  return L(w, `Required ratio = ${num(a)}:${num(b)} = ${answer}${note}.`, `अभीष्ट अनुपात = ${num(a)}:${num(b)} = ${answer}${note}।`, `ਲੋੜੀਂਦਾ ਅਨੁਪਾਤ = ${num(a)}:${num(b)} = ${answer}${note}।`);
}

/* ---------------- one question ---------------- */

type Draft = Readonly<{ answer: string; candidates: readonly Candidate[]; steps: readonly string[] }>;

function draftFor(kind: Di008V2TaskKind, w: W, rows: readonly Di008V2Row[], p: Pick): Draft {
  const ix = p.primary;
  const n = ix.length;
  const r = (i: number) => rows[i]!;
  switch (kind) {
    case "UNIT_INCREASE": {
      const row = r(ix[0]!);
      const d = row.unitsCurrent - row.unitsPrevious;
      return {
        answer: String(d),
        candidates: [
          { text: String(row.unitsCurrent), misconceptionId: "USE_CURRENT_UNITS", derivation: "Gives the later year's units instead of the increase." },
          { text: String(row.unitsPrevious), misconceptionId: "USE_PREVIOUS_UNITS", derivation: "Gives the earlier year's units instead of the increase." },
          { text: String(row.unitsCurrent + row.unitsPrevious), misconceptionId: "ADD_PERIODS", derivation: "Adds the two years instead of subtracting." },
          { text: (d * 100) % row.unitsPrevious === 0 ? String((d * 100) / row.unitsPrevious) : null, misconceptionId: "PERCENT_NOT_UNITS", derivation: "Works out the percentage increase although the question asks for units." },
        ],
        steps: [
          unitsLine(w, ix[0]!, row),
          L(w, `Increase = ${row.unitsCurrent} − ${row.unitsPrevious} = ${d} units.`, `वृद्धि = ${row.unitsCurrent} − ${row.unitsPrevious} = ${d} इकाइयाँ।`, `ਵਾਧਾ = ${row.unitsCurrent} − ${row.unitsPrevious} = ${d} ਇਕਾਈਆਂ।`),
        ],
      };
    }
    case "REVENUE_AMOUNT": {
      const i = ix[0]!;
      const row = r(i);
      return {
        answer: money(revenue(row)),
        candidates: [
          { text: money(cost(row)), misconceptionId: "USE_COST", derivation: "Uses the cost price instead of the selling price." },
          { text: money(profit(row)), misconceptionId: "USE_PROFIT", derivation: "Gives the profit instead of the revenue." },
          { text: money(row.unitsPrevious * row.sellingPricePerUnit), misconceptionId: "USE_PREVIOUS_UNITS", derivation: "Uses the earlier year's units." },
          { text: money((row.unitsCurrent - row.unitsPrevious) * row.sellingPricePerUnit), misconceptionId: "USE_INCREASE", derivation: "Uses only the increase in units." },
        ],
        steps: [
          L(w, `${w.name(i)}: ${row.unitsCurrent} units sold in ${w.y2} at ₹${row.sellingPricePerUnit} each.`, `${w.name(i)}: ${w.y2} में ${row.unitsCurrent} इकाइयाँ बिकीं, हर एक ₹${row.sellingPricePerUnit} में।`, `${w.name(i)}: ${w.y2} ਵਿੱਚ ${row.unitsCurrent} ਇਕਾਈਆਂ ਵਿਕੀਆਂ, ਹਰ ਇੱਕ ₹${row.sellingPricePerUnit} ਵਿੱਚ।`),
          revenueLine(w, i, row),
        ],
      };
    }
    case "PERCENT_CHANGE":
    case "COMBINED_PERCENT_CHANGE": {
      const a = sum(rows, ix, prev);
      const b = sum(rows, ix, curr);
      const d = b - a;
      const answer = exactPercent(d, a);
      const steps = ix.map((i) => unitsLine(w, i, r(i)));
      if (n > 1) {
        steps.push(L(w,
          `Units in ${w.y1}: ${plus(ix.map((i) => r(i).unitsPrevious), false)} = ${a}; units in ${w.y2}: ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${b}.`,
          `${w.y1} में इकाइयाँ: ${plus(ix.map((i) => r(i).unitsPrevious), false)} = ${a}; ${w.y2} में इकाइयाँ: ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${b}।`,
          `${w.y1} ਵਿੱਚ ਇਕਾਈਆਂ: ${plus(ix.map((i) => r(i).unitsPrevious), false)} = ${a}; ${w.y2} ਵਿੱਚ ਇਕਾਈਆਂ: ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${b}।`));
      }
      steps.push(L(w, `Increase = ${b} − ${a} = ${d} units.`, `वृद्धि = ${b} − ${a} = ${d} इकाइयाँ।`, `ਵਾਧਾ = ${b} − ${a} = ${d} ਇਕਾਈਆਂ।`));
      steps.push(L(w, `Percentage increase = ${d} ÷ ${a} × 100 = ${answer}.`, `प्रतिशत वृद्धि = ${d} ÷ ${a} × 100 = ${answer}।`, `ਪ੍ਰਤੀਸ਼ਤ ਵਾਧਾ = ${d} ÷ ${a} × 100 = ${answer}।`));
      const simpleAverageHalves = ix.reduce((s, i) => s + ((r(i).unitsCurrent - r(i).unitsPrevious) * 200) / r(i).unitsPrevious, 0);
      const avgText = Number.isInteger(simpleAverageHalves / n) ? cleanPercent(simpleAverageHalves / n, 200) : null;
      return {
        answer,
        candidates: [
          { text: cleanPercent(d, b), misconceptionId: "USE_LATER_YEAR_AS_BASE", derivation: "Takes the increase as a percentage of the later year." },
          { text: n > 1 ? avgText : null, misconceptionId: "AVERAGE_SEPARATE_GROWTH", derivation: "Averages the separate growth rates." },
          { text: cleanPercent(b, a), misconceptionId: "LATER_AS_PERCENT_OF_EARLIER", derivation: "Gives the later year as a percentage of the earlier year." },
          { text: cleanPercent(d, a + b), misconceptionId: "USE_BOTH_YEARS_AS_BASE", derivation: "Uses both years together as the base." },
        ],
        steps,
      };
    }
    case "PROFIT_AMOUNT": {
      const total = sum(rows, ix, profit);
      const steps = n === 1
        ? [L(w, `${w.name(ix[0]!)}: ${r(ix[0]!).unitsCurrent} units sold in ${w.y2}; cost price ₹${r(ix[0]!).costPerUnit} and selling price ₹${r(ix[0]!).sellingPricePerUnit} per unit.`, `${w.name(ix[0]!)}: ${w.y2} में ${r(ix[0]!).unitsCurrent} इकाइयाँ बिकीं; प्रति इकाई क्रय मूल्य ₹${r(ix[0]!).costPerUnit} और विक्रय मूल्य ₹${r(ix[0]!).sellingPricePerUnit}।`, `${w.name(ix[0]!)}: ${w.y2} ਵਿੱਚ ${r(ix[0]!).unitsCurrent} ਇਕਾਈਆਂ ਵਿਕੀਆਂ; ਪ੍ਰਤੀ ਇਕਾਈ ਖ਼ਰੀਦ ਮੁੱਲ ₹${r(ix[0]!).costPerUnit} ਅਤੇ ਵੇਚ ਮੁੱਲ ₹${r(ix[0]!).sellingPricePerUnit}।`), profitLine(w, ix[0]!, r(ix[0]!))]
        : ix.map((i) => profitLine(w, i, r(i)));
      if (n > 1) steps.push(L(w, `Total profit = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}.`, `कुल लाभ = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}।`, `ਕੁੱਲ ਲਾਭ = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}।`));
      return {
        answer: money(total),
        candidates: [
          { text: money(sum(rows, ix, revenue)), misconceptionId: "USE_REVENUE", derivation: "Gives the revenue instead of the profit." },
          { text: money(sum(rows, ix, cost)), misconceptionId: "USE_COST", derivation: "Gives the cost instead of the profit." },
          { text: money(ix.reduce((s, i) => s + r(i).unitsPrevious * (r(i).sellingPricePerUnit - r(i).costPerUnit), 0)), misconceptionId: "USE_PREVIOUS_UNITS", derivation: "Uses the earlier year's units." },
          { text: money(ix.reduce((s, i) => s + r(i).sellingPricePerUnit - r(i).costPerUnit, 0)), misconceptionId: "PROFIT_PER_UNIT_ONLY", derivation: "Stops at the profit on one unit." },
        ],
        steps,
      };
    }
    case "PROFIT_PERCENT":
    case "COMBINED_PROFIT_PERCENT": {
      const c = sum(rows, ix, cost);
      const pr = sum(rows, ix, profit);
      const rv = sum(rows, ix, revenue);
      const answer = exactPercent(pr, c);
      let steps: string[];
      if (n === 1) {
        const i = ix[0]!;
        const row = r(i);
        const d = row.sellingPricePerUnit - row.costPerUnit;
        steps = [
          L(w, `${w.name(i)}: cost price ₹${row.costPerUnit} and selling price ₹${row.sellingPricePerUnit}, so the profit on one unit is ₹${d}.`, `${w.name(i)}: क्रय मूल्य ₹${row.costPerUnit} और विक्रय मूल्य ₹${row.sellingPricePerUnit} है, इसलिए एक इकाई पर लाभ ₹${d} है।`, `${w.name(i)}: ਖ਼ਰੀਦ ਮੁੱਲ ₹${row.costPerUnit} ਅਤੇ ਵੇਚ ਮੁੱਲ ₹${row.sellingPricePerUnit} ਹੈ, ਇਸ ਲਈ ਇੱਕ ਇਕਾਈ ਉੱਤੇ ਲਾਭ ₹${d} ਹੈ।`),
          L(w, `Profit percentage = ${d} ÷ ${row.costPerUnit} × 100 = ${answer}.`, `लाभ प्रतिशत = ${d} ÷ ${row.costPerUnit} × 100 = ${answer}।`, `ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ = ${d} ÷ ${row.costPerUnit} × 100 = ${answer}।`),
        ];
      } else {
        steps = ix.map((i) => costProfitLine(w, i, r(i)));
        steps.push(L(w, `Total cost = ${money(c)}; total profit = ${money(pr)}.`, `कुल लागत = ${money(c)}; कुल लाभ = ${money(pr)}।`, `ਕੁੱਲ ਲਾਗਤ = ${money(c)}; ਕੁੱਲ ਲਾਭ = ${money(pr)}।`));
        steps.push(L(w, `Profit percentage = ${num(pr)} ÷ ${num(c)} × 100 = ${answer}.`, `लाभ प्रतिशत = ${num(pr)} ÷ ${num(c)} × 100 = ${answer}।`, `ਲਾਭ ਪ੍ਰਤੀਸ਼ਤ = ${num(pr)} ÷ ${num(c)} × 100 = ${answer}।`));
      }
      const avgHalves = ix.reduce((s, i) => s + (profit(r(i)) * 200) / cost(r(i)), 0);
      const avgText = n > 1 && Number.isInteger(avgHalves / n) ? cleanPercent(avgHalves / n, 200) : null;
      return {
        answer,
        candidates: [
          { text: cleanPercent(pr, rv), misconceptionId: "USE_REVENUE_BASE", derivation: "Divides the profit by the selling price instead of the cost." },
          { text: avgText, misconceptionId: "AVERAGE_ITEM_RATES", derivation: "Averages the separate profit percentages." },
          { text: cleanPercent(rv, c), misconceptionId: "REVENUE_ON_COST", derivation: "Gives selling price as a percentage of cost." },
          { text: cleanPercent(pr, c + rv), misconceptionId: "WRONG_BASE", derivation: "Uses cost and revenue together as the base." },
        ],
        steps,
      };
    }
    case "REVENUE_SHARE": {
      const all = [0, 1, 2, 3, 4];
      const total = sum(rows, all, revenue);
      const part = sum(rows, ix, revenue);
      const answer = exactPercent(part, total);
      const list = all.map((i) => `${w.name(i)} ${money(revenue(r(i)))}`).join("; ");
      const steps = [
        L(w, `Revenue of each item in ${w.y2} (units × selling price): ${list}.`, `${w.y2} में हर वस्तु की आय (इकाइयाँ × विक्रय मूल्य): ${list}।`, `${w.y2} ਵਿੱਚ ਹਰ ਵਸਤ ਦੀ ਆਮਦਨ (ਇਕਾਈਆਂ × ਵੇਚ ਮੁੱਲ): ${list}।`),
        L(w, `Revenue from all five items = ${money(total)}.`, `पाँचों वस्तुओं की कुल आय = ${money(total)}।`, `ਪੰਜਾਂ ਵਸਤਾਂ ਦੀ ਕੁੱਲ ਆਮਦਨ = ${money(total)}।`),
      ];
      if (n > 1) steps.push(L(w, `Revenue from ${w.group(ix)} = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(part)}.`, `${w.group(ix)} की आय = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(part)}।`, `${w.group(ix)} ਦੀ ਆਮਦਨ = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(part)}।`));
      steps.push(L(w, `Share = ${num(part)} ÷ ${num(total)} × 100 = ${answer}.`, `हिस्सा = ${num(part)} ÷ ${num(total)} × 100 = ${answer}।`, `ਹਿੱਸਾ = ${num(part)} ÷ ${num(total)} × 100 = ${answer}।`));
      const totalProfit = sum(rows, all, profit);
      return {
        answer,
        candidates: [
          { text: cleanPercent(sum(rows, ix, curr), sum(rows, all, curr)), misconceptionId: "USE_UNIT_SHARE", derivation: "Uses the share of units instead of revenue." },
          { text: cleanPercent(sum(rows, ix, profit), totalProfit), misconceptionId: "USE_PROFIT_SHARE", derivation: "Uses the share of profit instead of revenue." },
          { text: cleanPercent(total - part, total), misconceptionId: "COMPLEMENT", derivation: "Gives the share of the other items." },
          { text: cleanPercent(sum(rows, ix, cost), sum(rows, all, cost)), misconceptionId: "USE_COST_SHARE", derivation: "Uses the share of cost instead of revenue." },
        ],
        steps,
      };
    }
    case "PROFIT_RATIO": {
      const right = p.secondary!;
      const a = sum(rows, ix, profit);
      const b = sum(rows, right, profit);
      const steps = [...ix, ...right].map((i) => profitLine(w, i, r(i)));
      if (n > 1) {
        steps.push(L(w, `Profit on ${w.group(ix)} = ${money(a)}; profit on ${w.group(right)} = ${money(b)}.`, `${w.group(ix)} पर लाभ = ${money(a)}; ${w.group(right)} पर लाभ = ${money(b)}।`, `${w.group(ix)} ਉੱਤੇ ਲਾਭ = ${money(a)}; ${w.group(right)} ਉੱਤੇ ਲਾਭ = ${money(b)}।`));
      }
      steps.push(ratioLine(w, a, b));
      return {
        answer: ratioDisplay(a, b),
        candidates: [
          { text: cleanRatio(b, a), misconceptionId: "REVERSE_RATIO", derivation: "Writes the ratio in the wrong order." },
          { text: cleanRatio(sum(rows, ix, revenue), sum(rows, right, revenue)), misconceptionId: "USE_REVENUE_RATIO", derivation: "Compares revenues instead of profits." },
          { text: cleanRatio(sum(rows, ix, curr), sum(rows, right, curr)), misconceptionId: "USE_UNIT_RATIO", derivation: "Compares units sold instead of profits." },
          { text: cleanRatio(sum(rows, ix, cost), sum(rows, right, cost)), misconceptionId: "USE_COST_RATIO", derivation: "Compares costs instead of profits." },
        ],
        steps,
      };
    }
    case "AVERAGE_PROFIT": {
      const total = sum(rows, ix, profit);
      const avg = total / n;
      const steps = ix.map((i) => profitLine(w, i, r(i)));
      steps.push(L(w, `Sum of the profits = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}.`, `लाभों का योग = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}।`, `ਲਾਭਾਂ ਦਾ ਜੋੜ = ${plus(ix.map((i) => profit(r(i))), true)} = ${money(total)}।`));
      steps.push(L(w, `Average profit = ${money(total)} ÷ ${n} = ${money(avg)}.`, `औसत लाभ = ${money(total)} ÷ ${n} = ${money(avg)}।`, `ਔਸਤ ਲਾਭ = ${money(total)} ÷ ${n} = ${money(avg)}।`));
      const revAvg = sum(rows, ix, revenue) % n === 0 ? money(sum(rows, ix, revenue) / n) : null;
      return {
        answer: money(avg),
        candidates: [
          { text: money(total), misconceptionId: "TOTAL_NOT_AVERAGE", derivation: "Stops at the total profit." },
          { text: revAvg, misconceptionId: "AVERAGE_REVENUE", derivation: "Averages revenue instead of profit." },
          { text: total % (n + 1) === 0 ? money(total / (n + 1)) : null, misconceptionId: "WRONG_COUNT", derivation: "Divides by one item too many." },
          { text: total % (n - 1) === 0 ? money(total / (n - 1)) : null, misconceptionId: "WRONG_COUNT_LOW", derivation: "Divides by one item too few." },
        ],
        steps,
      };
    }
    case "GROUP_REVENUE_RATIO": {
      const right = p.secondary!;
      const a = sum(rows, ix, revenue);
      const b = sum(rows, right, revenue);
      const steps = [...ix, ...right].map((i) => revenueLine(w, i, r(i)));
      steps.push(L(w,
        `Revenue from ${w.group(ix)} = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(a)}; revenue from ${w.group(right)} = ${plus(right.map((i) => revenue(r(i))), true)} = ${money(b)}.`,
        `${w.group(ix)} की आय = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(a)}; ${w.group(right)} की आय = ${plus(right.map((i) => revenue(r(i))), true)} = ${money(b)}।`,
        `${w.group(ix)} ਦੀ ਆਮਦਨ = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(a)}; ${w.group(right)} ਦੀ ਆਮਦਨ = ${plus(right.map((i) => revenue(r(i))), true)} = ${money(b)}।`));
      steps.push(ratioLine(w, a, b));
      return {
        answer: ratioDisplay(a, b),
        candidates: [
          { text: cleanRatio(b, a), misconceptionId: "REVERSE_RATIO", derivation: "Writes the ratio in the wrong order." },
          { text: cleanRatio(sum(rows, ix, curr), sum(rows, right, curr)), misconceptionId: "USE_UNIT_RATIO", derivation: "Compares units sold instead of revenue." },
          { text: cleanRatio(sum(rows, ix, cost), sum(rows, right, cost)), misconceptionId: "USE_COST_RATIO", derivation: "Compares costs instead of revenue." },
          { text: cleanRatio(sum(rows, ix, profit), sum(rows, right, profit)), misconceptionId: "USE_PROFIT_RATIO", derivation: "Compares profits instead of revenue." },
        ],
        steps,
      };
    }
    case "WEIGHTED_AVERAGE_SELLING_PRICE": {
      const rv = sum(rows, ix, revenue);
      const units = sum(rows, ix, curr);
      const avg = rv / units;
      const steps = ix.map((i) => revenueLine(w, i, r(i)));
      steps.push(L(w,
        `Total revenue = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(rv)}; total units = ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${units}.`,
        `कुल आय = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(rv)}; कुल इकाइयाँ = ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${units}।`,
        `ਕੁੱਲ ਆਮਦਨ = ${plus(ix.map((i) => revenue(r(i))), true)} = ${money(rv)}; ਕੁੱਲ ਇਕਾਈਆਂ = ${plus(ix.map((i) => r(i).unitsCurrent), false)} = ${units}।`));
      steps.push(L(w, `Average selling price = ${money(rv)} ÷ ${num(units)} = ${money(avg)} per unit.`, `औसत विक्रय मूल्य = ${money(rv)} ÷ ${num(units)} = ${money(avg)} प्रति इकाई।`, `ਔਸਤ ਵੇਚ ਮੁੱਲ = ${money(rv)} ÷ ${num(units)} = ${money(avg)} ਪ੍ਰਤੀ ਇਕਾਈ।`));
      const simple = ix.reduce((s, i) => s + r(i).sellingPricePerUnit, 0);
      const c = sum(rows, ix, cost);
      return {
        answer: money(avg),
        candidates: [
          { text: simple % n === 0 ? money(simple / n) : null, misconceptionId: "SIMPLE_AVERAGE_SP", derivation: "Takes the simple average of the prices." },
          { text: c % units === 0 ? money(c / units) : null, misconceptionId: "AVERAGE_COST", derivation: "Works out the average cost price instead." },
          { text: sum(rows, ix, profit) % units === 0 ? money(sum(rows, ix, profit) / units) : null, misconceptionId: "AVERAGE_PROFIT_PER_UNIT", derivation: "Works out the average profit per unit." },
          { text: rv % sum(rows, ix, prev) === 0 ? money(rv / sum(rows, ix, prev)) : null, misconceptionId: "USE_PREVIOUS_UNITS", derivation: "Divides by the earlier year's units." },
        ],
        steps,
      };
    }
  }
}

/* ---------------- options ---------------- */

function buildOptions(seed: string, answer: string, candidates: readonly Candidate[]) {
  const retained: Di008V2Option[] = [];
  const seen = new Set<string>();
  const add = (text: string | null, misconceptionId: string, derivation: string) => {
    if (!text || seen.has(text)) return;
    seen.add(text);
    retained.push({ text, misconceptionId, derivation });
  };
  add(answer, "CORRECT", "Exact recomputation from the table.");
  for (const candidate of candidates) add(candidate.text, candidate.misconceptionId, candidate.derivation);

  const moneyMatch = /^₹([\d,]+)$/u.exec(answer);
  const pctMatch = /^(\d+(?:\.5)?)%$/u.exec(answer);
  const ratioMatch = /^(\d+):(\d+)$/u.exec(answer);
  const plain = /^\d+$/u.test(answer) ? Number(answer) : null;
  const steps = [1, -1, 2, -2, 3, -3, 4];
  if (moneyMatch) {
    const base = Number(moneyMatch[1]!.replace(/,/gu, ""));
    const unit = base >= 100000 ? 1000 : base >= 10000 ? 100 : base >= 1000 ? 10 : 1;
    const step = Math.max(unit, Math.round((base * 0.08) / unit) * unit);
    for (const k of steps) if (retained.length < 5 && base + k * step > 0) add(money(base + k * step), `NEARBY_MONEY_${k}`, "A nearby amount from a small slip.");
  } else if (pctMatch) {
    const base = Number(pctMatch[1]);
    for (const k of steps) if (retained.length < 5 && base + k * 5 > 0) add(`${base + k * 5}%`, `NEARBY_PERCENT_${k}`, "A nearby percentage from the wrong base or a small slip.");
  } else if (ratioMatch) {
    const a = Number(ratioMatch[1]);
    const b = Number(ratioMatch[2]);
    const near: [number, number][] = [];
    for (let da = -3; da <= 3; da += 1) for (let db = -3; db <= 3; db += 1) {
      const x = a + da;
      const y = b + db;
      if (x > 0 && y > 0 && x !== y && gcd(x, y) === 1 && (da || db)) near.push([x, y]);
    }
    near.sort((p, q) => Math.abs(p[0] - a) + Math.abs(p[1] - b) - (Math.abs(q[0] - a) + Math.abs(q[1] - b)) || p[0] - q[0] || p[1] - q[1]);
    for (const [x, y] of near) if (retained.length < 5) add(`${x}:${y}`, `NEARBY_RATIO_${x}_${y}`, "A nearby ratio from a slip in one term.");
  } else if (plain !== null) {
    const step = Math.max(2, Math.round(plain * 0.1));
    for (const k of steps) if (retained.length < 5 && plain + k * step > 0) add(String(plain + k * step), `NEARBY_NUMBER_${k}`, "A nearby count from a small slip.");
  }
  if (retained.length < 5) throw new Error(`DI-008 built only ${retained.length} options for ${answer}.`);
  const shuffled = shuffle(seededRandom(seed + ":options"), retained.slice(0, 5));
  const correctIndex = shuffled.findIndex((option) => option.misconceptionId === "CORRECT");
  return { options: shuffled.map((option) => option.text), optionMetadata: shuffled, correctIndex };
}

/* ---------------- set ---------------- */

const LATIN = /[A-Za-z]/u;

function validateSet(set: Omit<Di008V2QuestionSet, "validation">) {
  const checks: Di008V2ValidationCheck[] = [];
  const add = (id: string, passed: boolean, message: string) => checks.push({ id, passed, message });
  const counts = set.questions.reduce<Record<string, number>>((acc, q) => ({ ...acc, [q.difficulty]: (acc[q.difficulty] ?? 0) + 1 }), {});
  const learner = [set.stimulus.title, set.stimulus.instruction, ...set.stimulus.rows.map((row) => row.label), ...set.questions.flatMap((q) => [q.stem, q.explanation.keyIdea, ...q.explanation.steps])].join(" ");
  add("ARITHMETIC_KIND", set.stimulus.kind === "ARITHMETIC_TABLE", "DI-008 must remain a shared sales table.");
  add("FIVE_ROWS", set.stimulus.rows.length === 5, "DI-008 needs five items.");
  add("POSITIVE_INTEGRAL_STATE", set.stimulus.rows.every((row) => [row.unitsPrevious, row.unitsCurrent, row.costPerUnit, row.sellingPricePerUnit].every((v) => Number.isSafeInteger(v) && v > 0)), "Every table value must be a positive whole number.");
  add("GROWTH_AND_PROFIT", set.stimulus.rows.every((row) => row.unitsCurrent > row.unitsPrevious && row.sellingPricePerUnit > row.costPerUnit), "Sales grow and every item sells at a profit.");
  add("FIVE_LINKED_QUESTIONS", set.questions.length === 5, "Each set holds five linked questions.");
  add("DISTINCT_TASKS", new Set(set.questions.map((q) => q.kind)).size === 5, "No task repeats inside a set.");
  add("DIFFICULTY_MIX", counts.Easy === 1 && counts.Medium === 2 && counts.Hard === 2, "Each set has 1 Easy, 2 Medium and 2 Hard questions.");
  add("FIVE_UNIQUE_OPTIONS", set.questions.every((q) => q.options.length === 5 && new Set(q.options).size === 5), "Five different options per question.");
  add("ONE_CORRECT", set.questions.every((q) => q.optionMetadata.filter((o) => o.misconceptionId === "CORRECT").length === 1 && q.options[q.correctIndex] === q.answer), "Exactly one correct option, bound to the answer.");
  add("EXACT_ANSWERS", set.questions.every((q) => !/\d\.\d{2,}/u.test(q.answer) && !/\.(?!5%)\d/u.test(q.answer)), "Answers are whole numbers, whole rupees, ratios or percentages ending in .5 at most.");
  add("QUESTION_STEMS", set.questions.every((q) => q.stem.trim().endsWith("?")), "Every stem is a question.");
  add("ANSWER_IN_LAST_STEP", set.questions.every((q) => q.explanation.steps[q.explanation.steps.length - 1]!.includes(q.answer)), "The last step states the answer.");
  add("EXPLANATION_QUALITY", set.questions.every((q) => q.explanation.keyIdea.length >= 35 && q.explanation.steps.length >= 2), "Every question has a worked explanation.");
  add("NATIVE_SCRIPT", set.language === "en" || !LATIN.test(learner), "Hindi and Punjabi text contains no English letters.");
  add("LIFECYCLE_LOCK", !set.traceability.questionStudioDiscoverable && !set.traceability.questionBankWritable && !set.traceability.testEligible && !set.traceability.mockTestEligible && !set.traceability.publiclyPublishable && !set.traceability.automaticStudentPublication && !set.traceability.productionReleaseAuthorized, "The set stays review-only.");
  return { valid: checks.every((c) => c.passed), checks };
}

export function generateDi008V2ReviewSet(input: { seed?: string; examProfile?: Di008V2ExamProfile; language?: SalesLang } = {}): Di008V2QuestionSet {
  const seed = input.seed ?? "DI-008:ARITHMETIC:V2";
  const examProfile = input.examProfile ?? "BANKING_PRELIMS";
  const lang = input.language ?? "en";
  const data = buildSharedData(seed);
  const { context, y1, y2 } = data;
  const nameOf = (i: number) => {
    const item = context.items.find((entry) => entry.en === data.rows[i]!.label)!;
    return lang === "en" ? item.en : item[lang];
  };
  const w: W = {
    lang, y1, y2,
    name: nameOf,
    group: (ix) => joinNames(lang, ix.map(nameOf)),
    end: lang === "en" ? "." : "।",
  };
  const words = tableWords(lang, y1, y2);
  const stimulus: Di008V2Stimulus = {
    kind: "ARITHMETIC_TABLE",
    contextId: context.id,
    title: context.title[lang](y1, y2),
    instruction: words.instruction,
    rowLabel: words.rowHeader,
    rows: data.rows.map((row, i) => ({ ...row, label: nameOf(i) })),
    currency: "INR",
    years: { previous: y1, current: y2 },
    columnLabels: { unitsPrevious: words.unitsPrevious, unitsCurrent: words.unitsCurrent, costPerUnit: words.costPerUnit, sellingPricePerUnit: words.sellingPricePerUnit },
  };

  const tasks = chooseTasks(seed + ":" + examProfile);
  const setId = "DI-008-V2-SET-" + hashSeed(seed + ":" + examProfile).toString(36);
  const questions = tasks.map((kind, index): Di008V2Question => {
    const qSeed = seed + ":" + examProfile + ":" + kind;
    const picks = picksFor(kind, examProfile, data.rows);
    const chosen = picks[hashSeed(qSeed + ":pick") % picks.length]!;
    const variant = (hashSeed(qSeed + ":stem") % 3) as 0 | 1 | 2;
    const draft = draftFor(kind, w, data.rows, chosen);
    const optionPackage = buildOptions(qSeed, draft.answer, draft.candidates);
    return {
      questionId: setId + "-Q" + String(index + 1),
      setId,
      kind,
      difficulty: DIFFICULTY_BY_TASK[kind],
      stemVariant: variant,
      stem: stemFor(kind, variant, w, chosen),
      options: optionPackage.options,
      optionMetadata: optionPackage.optionMetadata,
      correctIndex: optionPackage.correctIndex,
      answer: draft.answer,
      explanation: { keyIdea: keyIdea(kind, w, chosen.primary.length), steps: draft.steps } satisfies Di008V2Explanation,
      evidence: { primaryIndices: [...chosen.primary], ...(chosen.secondary ? { secondaryIndices: [...chosen.secondary] } : {}) },
    };
  });

  const withoutValidation: Omit<Di008V2QuestionSet, "validation"> = {
    packageId: "DI-008",
    setId,
    seed,
    language: lang,
    examProfile,
    optionCount: 5,
    setDifficulty: "MIXED_ARITHMETIC_DI_V2",
    stimulus,
    questions,
    traceability: {
      packageId: "DI-008",
      representation: "ARITHMETIC_DI",
      sourceFoundation: "DI-008-PHASE7",
      setContractVersion: "DI-008-SET-CONTRACT-V2",
      arithmeticAuthority: "EXACT_INTEGER_RATIONAL",
      reviewStatus: "HUMAN_REVIEW_PENDING",
      questionStudioDiscoverable: false,
      questionBankStatus: "NOT_STORED",
      questionBankWritable: false,
      testEligibility: "INELIGIBLE",
      testEligible: false,
      mockTestEligible: false,
      publiclyPublishable: false,
      automaticStudentPublication: false,
      productionReleaseAuthorized: false,
    },
  };
  const validation = validateSet(withoutValidation);
  if (!validation.valid) {
    const failed = validation.checks.filter((c) => !c.passed).map((c) => c.id).join(", ");
    throw new Error(`DI-008 V2 set validation failed for ${seed} (${examProfile}, ${lang}): ${failed}`);
  }
  return { ...withoutValidation, validation };
}
