import { hashSeed, pick, ratioDisplay, seededRandom, shuffle } from "../DI-001/exact";
import { GROUPED_CONTEXTS, groupedContext, groupedExplanation, groupedStems } from "./grouped-bar-language-v3";
import type {
  Di003V2Difficulty,
  Di003V2ExamProfile,
  Di003V2Explanation,
  Di003V2Option,
  Di003V2Question,
  Di003V2QuestionSet,
  Di003V2Stimulus,
  Di003V2TaskKind,
  Di003V2ValidationCheck,
} from "./grouped-bar-v2-types";

export const DI003_V2_TASK_KINDS: readonly Di003V2TaskKind[] = [
  "DIRECT_BAR_VALUE",
  "HIGHEST_CATEGORY_FOR_SERIES",
  "LOWEST_CATEGORY_FOR_SERIES",
  "CROSS_SERIES_DIFFERENCE",
  "COMBINED_CATEGORY_TOTAL",
  "WITHIN_SERIES_DIFFERENCE",
  "CATEGORY_RATIO_WITHIN_SERIES",
  "SERIES_AVERAGE",
  "COMBINED_CATEGORY_RATIO",
  "PERCENT_CHANGE_WITHIN_SERIES",
  "CATEGORY_SHARE_OF_SERIES_TOTAL",
  "TOTAL_SERIES_PERCENT_EXCESS",
];

export const DI003_V2_DIFFICULTY: Readonly<Record<Di003V2TaskKind, Di003V2Difficulty>> = {
  DIRECT_BAR_VALUE: "Easy",
  HIGHEST_CATEGORY_FOR_SERIES: "Easy",
  LOWEST_CATEGORY_FOR_SERIES: "Easy",
  CROSS_SERIES_DIFFERENCE: "Medium",
  COMBINED_CATEGORY_TOTAL: "Medium",
  WITHIN_SERIES_DIFFERENCE: "Medium",
  CATEGORY_RATIO_WITHIN_SERIES: "Medium",
  SERIES_AVERAGE: "Medium",
  COMBINED_CATEGORY_RATIO: "Hard",
  PERCENT_CHANGE_WITHIN_SERIES: "Hard",
  CATEGORY_SHARE_OF_SERIES_TOTAL: "Hard",
  TOTAL_SERIES_PERCENT_EXCESS: "Hard",
};

const OPTION_COUNT: Readonly<Record<Di003V2ExamProfile, 4 | 5>> = {
  SSC_CGL_TIER_I: 4,
  BANKING_PRELIMS: 5,
};

const CONTEXT_IDS = GROUPED_CONTEXTS.map((context) => context.id);
const MAX_DATA_ATTEMPTS = 4000;

type Candidate = Readonly<{
  text: string;
  misconceptionId: string;
  derivation: string;
}>;

type Draft = Readonly<{
  kind: Di003V2TaskKind;
  difficulty: Di003V2Difficulty;
  stemSurfaceId: string;
  stem: string;
  answer: string;
  candidates: readonly Candidate[];
  explanation: Di003V2Explanation;
  evidence: Readonly<Record<string, string | number>>;
  normalize?: (value: string) => string;
}>;

function fmt(value: number) {
  return String(Math.round(value));
}

function formatPercent(numerator: number, denominator: number): string {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || numerator < 0 || denominator <= 0) {
    throw new Error("DI-003 V2 received an invalid percentage fraction.");
  }
  return `${Math.round((numerator * 100) / denominator)}%`;
}

function normalText(value: string) {
  return value.trim().replace(/\s+/gu, " ").toLowerCase();
}

function normalRatio(value: string) {
  const match = value.trim().match(/^(\d+)\s*:\s*(\d+)$/u);
  return match ? ratioDisplay(Number(match[1]), Number(match[2])) : normalText(value);
}

function surface(seed: string, values: readonly string[]) {
  const index = hashSeed(seed) % values.length;
  return { id: `S${index + 1}`, text: values[index]! };
}

function pair(seed: string, length: number): [number, number] {
  return shuffle(seededRandom(seed), Array.from({ length }, (_, index) => index)).slice(0, 2) as [number, number];
}

function fallbackCandidates(answer: string, numericStep: number): Candidate[] {
  const ratio = answer.match(/^(\d+)\s*:\s*(\d+)$/u);
  if (ratio) {
    const left = Number(ratio[1]);
    const right = Number(ratio[2]);
    return [
      { text: `${right}:${left}`, misconceptionId: "FALLBACK_REVERSED_RATIO", derivation: "Reverses the requested ratio order." },
      { text: ratioDisplay(left, left + right), misconceptionId: "FALLBACK_PART_TO_TOTAL", derivation: "Compares the first part with the combined total." },
      { text: ratioDisplay(left + right, right), misconceptionId: "FALLBACK_TOTAL_TO_PART", derivation: "Compares the combined total with the second part." },
      { text: `${left + 1}:${right}`, misconceptionId: "FALLBACK_NEARBY_RATIO_LEFT", derivation: "Uses a nearby first ratio term after a reading slip." },
      { text: `${left}:${right + 1}`, misconceptionId: "FALLBACK_NEARBY_RATIO_RIGHT", derivation: "Uses a nearby second ratio term after a reading slip." },
    ];
  }

  const percent = answer.match(/^(\d+(?:\.\d+)?)%$/u);
  if (percent) {
    const value = Number(percent[1]);
    return [-10, -5, 5, 10, 15]
      .map((delta, index) => ({
        text: `${fmt(value + delta)}%`,
        misconceptionId: `FALLBACK_PERCENT_${index}`,
        derivation: "Uses a nearby percentage produced by a small denominator or reading error.",
      }))
      .filter((candidate) => !candidate.text.startsWith("-"));
  }

  if (/^\d+(?:\.\d+)?$/u.test(answer)) {
    const value = Number(answer);
    return [-2, -1, 1, 2, 3]
      .map((multiple, index) => ({
        text: fmt(value + multiple * numericStep),
        misconceptionId: `FALLBACK_NEARBY_VALUE_${index}`,
        derivation: "Uses a nearby chart-scale value after a small reading or arithmetic error.",
      }))
      .filter((candidate) => !candidate.text.startsWith("-"));
  }

  return [];
}

function buildOptions(input: {
  seed: string;
  optionCount: 4 | 5;
  answer: string;
  candidates: readonly Candidate[];
  numericStep: number;
  normalize?: (value: string) => string;
}) {
  const normalize = input.normalize ?? normalText;
  const seen = new Set<string>();
  const retained: Di003V2Option[] = [];
  const add = (candidate: Candidate) => {
    const key = normalize(candidate.text);
    if (!candidate.text.trim() || seen.has(key)) return;
    seen.add(key);
    retained.push(candidate);
  };

  add({ text: input.answer, misconceptionId: "CORRECT", derivation: "Exact recomputation from the shared grouped-bar stimulus." });
  input.candidates.forEach(add);
  fallbackCandidates(input.answer, input.numericStep).forEach(add);
  if (retained.length < input.optionCount) {
    throw new Error(`DI-003 V2 ${input.seed} has only ${retained.length} unique options for ${input.answer}.`);
  }

  const shuffled = shuffle(seededRandom(`${input.seed}:options`), retained.slice(0, input.optionCount));
  const correctIndex = shuffled.findIndex((option) => option.misconceptionId === "CORRECT");
  if (correctIndex < 0) throw new Error("DI-003 V2 lost the correct option during shuffling.");
  return { options: shuffled.map((option) => option.text), optionMetadata: shuffled, correctIndex };
}

/**
 * Five categories, two named series. Every value is a multiple of the
 * context's scale step and at most ten steps high, so each figure sits on a
 * labelled grid line. Data is redrawn until both series averages are whole
 * numbers, the first series is larger overall and at least one whole-number
 * percent-more pair exists.
 */
function buildStimulus(seed: string): Di003V2Stimulus {
  const contextId = pick(seededRandom(`${seed}:context`), CONTEXT_IDS);
  const context = groupedContext(contextId);
  const step = context.step;
  let fallback: { a: number[]; b: number[] } | null = null;
  let chosen: { a: number[]; b: number[] } | null = null;
  for (let attempt = 0; attempt < MAX_DATA_ATTEMPTS && !chosen; attempt += 1) {
    const a = shuffle(seededRandom(`${seed}:series-a:${attempt}`), [3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5);
    const b = shuffle(seededRandom(`${seed}:series-b:${attempt}`), [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5);
    const sumA = a.reduce((sum, value) => sum + value, 0);
    const sumB = b.reduce((sum, value) => sum + value, 0);
    if (sumA <= sumB || sumA % 5 !== 0 || sumB % 5 !== 0) continue;
    if (a.every((value, index) => value === b[index])) continue;
    const values = { a: a.map((k) => k * step), b: b.map((k) => k * step) };
    const exactChange = values.a.some((low) => values.a.some((high) => high > low && ((high - low) * 100) % low === 0));
    if (!exactChange) continue;
    fallback ??= values;
    const totalA = sumA * step;
    const totalB = sumB * step;
    if (((totalA - totalB) * 100) % totalB === 0 || attempt > MAX_DATA_ATTEMPTS / 2) chosen = values;
  }
  const data = chosen ?? fallback;
  if (!data) throw new Error(`DI-003 grouped bar could not build data for ${seed}.`);
  const en = context.en;
  return {
    kind: "GROUPED_BAR",
    contextId,
    title: en.title,
    instruction: en.instruction,
    categories: en.categories,
    series: [
      { id: "SERIES_A", label: en.names[0] },
      { id: "SERIES_B", label: en.names[1] },
    ],
    points: en.categories.map((category, index) => ({ category, seriesA: data.a[index]!, seriesB: data.b[index]! })),
    yAxisLabel: en.yAxisLabel,
    unit: en.unit,
  };
}

function buildDrafts(seed: string, stimulus: Di003V2Stimulus): Draft[] {
  const points = stimulus.points;
  const aLabel = stimulus.series[0].label;
  const bLabel = stimulus.series[1].label;
  const totalA = points.reduce((sum, point) => sum + point.seriesA, 0);
  const totalB = points.reduce((sum, point) => sum + point.seriesB, 0);
  if (totalA <= totalB) throw new Error("DI-003 V2 state requires Series A total to exceed Series B total.");
  const valueAt = (seriesA: boolean, index: number) => (seriesA ? points[index]!.seriesA : points[index]!.seriesB);

  const write = (kind: Di003V2TaskKind, evidence: Readonly<Record<string, string | number>>, answer: string) => {
    const index = hashSeed(`${seed}:${kind}:stem`) % 3;
    return {
      stemSurfaceId: `S${index + 1}`,
      stem: groupedStems(kind, "en", stimulus.contextId, points, evidence)[index]!,
      explanation: groupedExplanation(kind, "en", stimulus.contextId, points, evidence, answer),
    };
  };

  const directSeriesA = hashSeed(`${seed}:direct-series`) % 2 === 0;
  const directIndex = hashSeed(`${seed}:direct-category`) % points.length;
  const directPoint = points[directIndex]!;
  const directValue = valueAt(directSeriesA, directIndex);
  const otherSeriesValue = valueAt(!directSeriesA, directIndex);

  const highestSeriesA = hashSeed(`${seed}:highest-series`) % 2 === 0;
  const highestIndex = points.reduce((best, _point, index) => (valueAt(highestSeriesA, index) > valueAt(highestSeriesA, best) ? index : best), 0);
  const lowestSeriesA = hashSeed(`${seed}:lowest-series`) % 2 === 0;
  const lowestIndex = points.reduce((best, _point, index) => (valueAt(lowestSeriesA, index) < valueAt(lowestSeriesA, best) ? index : best), 0);

  const differenceChoices = points.map((point, index) => ({ index, value: Math.abs(point.seriesA - point.seriesB) })).filter((entry) => entry.value > 0);
  const differenceEntry = pick(seededRandom(`${seed}:cross-difference`), differenceChoices);
  const differencePoint = points[differenceEntry.index]!;
  const crossDifference = differenceEntry.value;

  const combinedIndex = hashSeed(`${seed}:combined-total`) % points.length;
  const combinedPoint = points[combinedIndex]!;
  const combinedTotal = combinedPoint.seriesA + combinedPoint.seriesB;

  const withinSeriesA = hashSeed(`${seed}:within-series`) % 2 === 0;
  const [withinLeft, withinRight] = pair(`${seed}:within-pair`, points.length);
  const withinA = valueAt(withinSeriesA, withinLeft);
  const withinB = valueAt(withinSeriesA, withinRight);
  const withinDifference = Math.abs(withinA - withinB);

  const ratioSeriesA = hashSeed(`${seed}:ratio-series`) % 2 === 0;
  const [ratioLeft, ratioRight] = pair(`${seed}:ratio-pair`, points.length);
  const ratioA = valueAt(ratioSeriesA, ratioLeft);
  const ratioB = valueAt(ratioSeriesA, ratioRight);
  const categoryRatio = ratioDisplay(ratioA, ratioB);

  const averageSeriesA = hashSeed(`${seed}:average-series`) % 2 === 0;
  const averageValues = points.map((_point, index) => valueAt(averageSeriesA, index));
  const averageTotal = averageValues.reduce((sum, value) => sum + value, 0);
  const average = averageTotal / points.length;

  const combinedOf = (index: number) => points[index]!.seriesA + points[index]!.seriesB;
  const unequalCombinedPairs: Array<[number, number]> = [];
  for (let left = 0; left < points.length; left += 1) for (let right = 0; right < points.length; right += 1) {
    if (left !== right && combinedOf(left) !== combinedOf(right)) unequalCombinedPairs.push([left, right]);
  }
  const [firstIndex, secondIndex] = unequalCombinedPairs.length > 0
    ? pick(seededRandom(`${seed}:combined-ratio`), unequalCombinedPairs)
    : pair(`${seed}:combined-ratio`, points.length);
  const firstCombined = points[firstIndex]!.seriesA + points[firstIndex]!.seriesB;
  const secondCombined = points[secondIndex]!.seriesA + points[secondIndex]!.seriesB;
  const combinedRatio = ratioDisplay(firstCombined, secondCombined);

  // Percent more: prefer a pair whose answer is a whole number, as exams do.
  const changePairs: [number, number][] = [];
  for (let low = 0; low < points.length; low += 1) for (let high = 0; high < points.length; high += 1) {
    if (points[high]!.seriesA > points[low]!.seriesA) changePairs.push([low, high]);
  }
  const exactChangePairs = changePairs.filter(([low, high]) => ((points[high]!.seriesA - points[low]!.seriesA) * 100) % points[low]!.seriesA === 0);
  const [lowerIndex, higherIndex] = pick(seededRandom(`${seed}:percent-change`), exactChangePairs.length > 0 ? exactChangePairs : changePairs);
  const lowerValue = points[lowerIndex]!.seriesA;
  const higherValue = points[higherIndex]!.seriesA;
  const changeDifference = higherValue - lowerValue;
  const percentChange = formatPercent(changeDifference, lowerValue);

  const shareSeriesA = hashSeed(`${seed}:share-series`) % 2 === 0;
  const shareTotal = shareSeriesA ? totalA : totalB;
  const shareIndices = points.map((_point, index) => index);
  const exactShare = shareIndices.filter((index) => (valueAt(shareSeriesA, index) * 100) % shareTotal === 0);
  const shareIndex = pick(seededRandom(`${seed}:share-category`), exactShare.length > 0 ? exactShare : shareIndices);
  const shareValue = valueAt(shareSeriesA, shareIndex);
  const shareAnswer = formatPercent(shareValue, shareTotal);

  const totalDifference = totalA - totalB;
  const totalExcess = formatPercent(totalDifference, totalB);

  const categoryTextCandidates = (answerIndex: number): Candidate[] => points
    .filter((_point, index) => index !== answerIndex)
    .map((point, index) => ({
      text: point.category,
      misconceptionId: `OTHER_CATEGORY_${index}`,
      derivation: `Selects ${point.category} instead of the category containing the required extreme value.`,
    }));

  const otherCategoryValues = (seriesA: boolean, excludedIndex: number): Candidate[] => points
    .filter((_point, index) => index !== excludedIndex)
    .map((point, index) => ({
      text: String(seriesA ? point.seriesA : point.seriesB),
      misconceptionId: `OTHER_BAR_${index}`,
      derivation: `Reads a different ${seriesA ? aLabel : bLabel} figure from the chart.`,
    }));

  const draft = (kind: Di003V2TaskKind, evidence: Readonly<Record<string, string | number>>, answer: string, candidates: readonly Candidate[], normalize?: (value: string) => string): Draft => ({
    kind,
    difficulty: DI003_V2_DIFFICULTY[kind],
    ...write(kind, evidence, answer),
    answer,
    candidates,
    evidence,
    ...(normalize ? { normalize } : {}),
  });

  return [
    draft("DIRECT_BAR_VALUE", { categoryIndex: directIndex, seriesId: directSeriesA ? "SERIES_A" : "SERIES_B" }, String(directValue), [
      { text: String(otherSeriesValue), misconceptionId: "OTHER_SERIES_SAME_CATEGORY", derivation: "Reads the other series in the named category." },
      ...otherCategoryValues(directSeriesA, directIndex),
    ]),
    draft("HIGHEST_CATEGORY_FOR_SERIES", { seriesId: highestSeriesA ? "SERIES_A" : "SERIES_B", categoryIndex: highestIndex }, points[highestIndex]!.category, categoryTextCandidates(highestIndex)),
    draft("LOWEST_CATEGORY_FOR_SERIES", { seriesId: lowestSeriesA ? "SERIES_A" : "SERIES_B", categoryIndex: lowestIndex }, points[lowestIndex]!.category, categoryTextCandidates(lowestIndex)),
    draft("CROSS_SERIES_DIFFERENCE", { categoryIndex: differenceEntry.index }, String(crossDifference), [
      { text: String(differencePoint.seriesA + differencePoint.seriesB), misconceptionId: "ADD_INSTEAD_OF_SUBTRACT", derivation: "Adds the two figures instead of finding their difference." },
      { text: String(differencePoint.seriesA), misconceptionId: "READ_SERIES_A_ONLY", derivation: `Reports only the ${aLabel} figure in the named category.` },
      { text: String(differencePoint.seriesB), misconceptionId: "READ_SERIES_B_ONLY", derivation: `Reports only the ${bLabel} figure in the named category.` },
      { text: String(totalA - totalB), misconceptionId: "USE_SERIES_TOTAL_DIFFERENCE", derivation: "Uses the difference of the five-category totals." },
      { text: String(totalB), misconceptionId: "USE_SERIES_B_TOTAL", derivation: `Uses the full ${bLabel} total instead of the same-category difference.` },
    ]),
    draft("COMBINED_CATEGORY_TOTAL", { categoryIndex: combinedIndex }, String(combinedTotal), [
      { text: String(combinedPoint.seriesA), misconceptionId: "SERIES_A_ONLY", derivation: `Uses only the ${aLabel} figure.` },
      { text: String(combinedPoint.seriesB), misconceptionId: "SERIES_B_ONLY", derivation: `Uses only the ${bLabel} figure.` },
      { text: String(Math.abs(combinedPoint.seriesA - combinedPoint.seriesB)), misconceptionId: "SUBTRACT_INSTEAD_OF_ADD", derivation: "Subtracts the two figures instead of adding them." },
      { text: String(combinedTotal + (stepOf(stimulus))), misconceptionId: "ONE_GRID_STEP_OVER", derivation: "Misreads one figure by one grid step." },
      { text: String(combinedTotal - (stepOf(stimulus))), misconceptionId: "ONE_GRID_STEP_UNDER", derivation: "Misreads one figure by one grid step." },
    ]),
    draft("WITHIN_SERIES_DIFFERENCE", { seriesId: withinSeriesA ? "SERIES_A" : "SERIES_B", firstIndex: withinLeft, secondIndex: withinRight }, String(withinDifference), [
      { text: String(withinA + withinB), misconceptionId: "ADD_TWO_CATEGORIES", derivation: "Adds the two named figures instead of subtracting them." },
      { text: String(Math.abs(points[withinLeft]!.seriesA - points[withinLeft]!.seriesB)), misconceptionId: "CROSS_SERIES_FIRST_CATEGORY", derivation: "Compares the two series within the first category instead." },
      { text: String(Math.abs(points[withinRight]!.seriesA - points[withinRight]!.seriesB)), misconceptionId: "CROSS_SERIES_SECOND_CATEGORY", derivation: "Compares the two series within the second category instead." },
      { text: String(Math.abs(valueAt(!withinSeriesA, withinLeft) - valueAt(!withinSeriesA, withinRight))), misconceptionId: "OTHER_SERIES_DIFFERENCE", derivation: "Uses the other series for the same two categories." },
      { text: String(withinA), misconceptionId: "FIRST_CATEGORY_ONLY", derivation: "Reports the first named figure without comparison." },
    ]),
    draft("CATEGORY_RATIO_WITHIN_SERIES", { seriesId: ratioSeriesA ? "SERIES_A" : "SERIES_B", firstIndex: ratioLeft, secondIndex: ratioRight }, categoryRatio, [
      { text: ratioDisplay(ratioB, ratioA), misconceptionId: "REVERSE_RATIO", derivation: "Reverses the order of the two named categories." },
      { text: ratioDisplay(valueAt(!ratioSeriesA, ratioLeft), valueAt(!ratioSeriesA, ratioRight)), misconceptionId: "OTHER_SERIES_RATIO", derivation: "Uses the other series for the same two categories." },
      { text: ratioDisplay(ratioA, ratioA + ratioB), misconceptionId: "PART_TO_TWO_CATEGORY_TOTAL", derivation: "Compares the first value with the sum of both named values." },
      { text: ratioDisplay(ratioA + ratioB, ratioB), misconceptionId: "TWO_CATEGORY_TOTAL_TO_PART", derivation: "Compares the sum of both values with the second value." },
      { text: ratioDisplay(totalA, totalB), misconceptionId: "WHOLE_SERIES_RATIO", derivation: "Uses the overall two-series totals instead of the named categories." },
    ], normalRatio),
    draft("SERIES_AVERAGE", { seriesId: averageSeriesA ? "SERIES_A" : "SERIES_B", total: averageTotal }, fmt(average), [
      { text: fmt((averageSeriesA ? totalB : totalA) / points.length), misconceptionId: "OTHER_SERIES_AVERAGE", derivation: "Finds the average of the other series." },
      { text: fmt(averageTotal / 4), misconceptionId: "DIVIDE_BY_FOUR", derivation: "Divides the five-category total by 4." },
      { text: fmt((totalA + totalB) / points.length), misconceptionId: "BOTH_SERIES_TOTAL_OVER_FIVE", derivation: "Divides the combined total of both series by 5." },
      { text: fmt(average + stepOf(stimulus)), misconceptionId: "ONE_GRID_STEP_OVER", derivation: "Makes a one-step slip when adding the five figures." },
      { text: fmt(average - stepOf(stimulus)), misconceptionId: "ONE_GRID_STEP_UNDER", derivation: "Makes a one-step slip when adding the five figures." },
    ].filter((candidate) => Number.isInteger(Number(candidate.text)) && Number(candidate.text) > 0 && (averageTotal % 4 === 0 || candidate.misconceptionId !== "DIVIDE_BY_FOUR"))),
    draft("COMBINED_CATEGORY_RATIO", { firstIndex, secondIndex }, combinedRatio, [
      { text: ratioDisplay(secondCombined, firstCombined), misconceptionId: "REVERSE_COMBINED_RATIO", derivation: "Reverses the required category order." },
      { text: ratioDisplay(points[firstIndex]!.seriesA, points[secondIndex]!.seriesA), misconceptionId: "SERIES_A_ONLY", derivation: `Uses only ${aLabel} instead of combining both figures.` },
      { text: ratioDisplay(points[firstIndex]!.seriesB, points[secondIndex]!.seriesB), misconceptionId: "SERIES_B_ONLY", derivation: `Uses only ${bLabel} instead of combining both figures.` },
      { text: ratioDisplay(points[firstIndex]!.seriesA + points[secondIndex]!.seriesA, points[firstIndex]!.seriesB + points[secondIndex]!.seriesB), misconceptionId: "GROUP_BY_SERIES", derivation: "Groups the four figures by series instead of by category." },
      { text: ratioDisplay(firstCombined, points[secondIndex]!.seriesA), misconceptionId: "OMIT_SECOND_BAR", derivation: "Omits one figure from the second category total." },
    ], normalRatio),
    draft("PERCENT_CHANGE_WITHIN_SERIES", { lowerIndex, higherIndex }, percentChange, [
      { text: formatPercent(changeDifference, higherValue), misconceptionId: "HIGHER_AS_BASE", derivation: "Uses the higher value as the percentage base." },
      { text: formatPercent(higherValue, lowerValue), misconceptionId: "REPORT_HIGHER_AS_PERCENT", derivation: "Reports the higher value as a percent of the lower value, not the increase." },
      { text: `${changeDifference}%`, misconceptionId: "ABSOLUTE_CHANGE_AS_PERCENT", derivation: "Attaches a percent sign to the numerical difference." },
      { text: formatPercent(changeDifference, totalA), misconceptionId: "SERIES_TOTAL_AS_BASE", derivation: "Uses the five-category series total as the denominator." },
      { text: formatPercent(changeDifference, lowerValue + higherValue), misconceptionId: "PAIR_SUM_AS_BASE", derivation: "Uses the sum of the two figures as the denominator." },
    ]),
    draft("CATEGORY_SHARE_OF_SERIES_TOTAL", { seriesId: shareSeriesA ? "SERIES_A" : "SERIES_B", categoryIndex: shareIndex }, shareAnswer, [
      { text: formatPercent(shareValue, shareSeriesA ? totalB : totalA), misconceptionId: "OTHER_SERIES_TOTAL_DENOMINATOR", derivation: "Divides the correct figure by the other series total." },
      { text: formatPercent(shareValue, totalA + totalB), misconceptionId: "BOTH_SERIES_TOTAL_DENOMINATOR", derivation: "Uses the combined total of both series as the denominator." },
      { text: formatPercent(shareTotal, shareValue), misconceptionId: "REVERSE_PART_WHOLE", derivation: "Reverses the part-to-whole fraction." },
      { text: formatPercent(shareValue, shareTotal - shareValue), misconceptionId: "EXCLUDE_TARGET_FROM_TOTAL", derivation: "Excludes the named category from the series total." },
      { text: formatPercent(points[shareIndex]!.seriesA + points[shareIndex]!.seriesB, totalA + totalB), misconceptionId: "CATEGORY_SHARE_OF_ALL", derivation: "Finds the named category's share of both series combined." },
    ].filter((candidate) => candidate.misconceptionId === "REVERSE_PART_WHOLE" || Number(candidate.text.replace("%", "")) <= 100)),
    draft("TOTAL_SERIES_PERCENT_EXCESS", { totalA, totalB }, totalExcess, [
      { text: formatPercent(totalDifference, totalA), misconceptionId: "LARGER_TOTAL_AS_BASE", derivation: `Uses the larger ${aLabel} total as the percentage base.` },
      { text: formatPercent(totalA, totalB), misconceptionId: "REPORT_LARGER_AS_PERCENT", derivation: `Reports the ${aLabel} total as a percent of ${bLabel}, not the excess.` },
      { text: `${totalDifference}%`, misconceptionId: "ABSOLUTE_TOTAL_DIFFERENCE_AS_PERCENT", derivation: "Attaches a percent sign to the numerical total difference." },
      { text: formatPercent(totalDifference, totalA + totalB), misconceptionId: "COMBINED_TOTAL_AS_BASE", derivation: "Uses the combined total of both series as the denominator." },
      { text: formatPercent(totalB, totalA), misconceptionId: "REVERSE_TOTAL_SHARE", derivation: `Finds ${bLabel} as a percentage of ${aLabel} instead.` },
    ]),
  ];
}

function stepOf(stimulus: Di003V2Stimulus) {
  return groupedContext(stimulus.contextId).step;
}

function chooseMixedTasks(seed: string, drafts: readonly Draft[]) {
  const chooseDifficulty = (difficulty: Di003V2Difficulty, count: number) => shuffle(
    seededRandom(`${seed}:mix:${difficulty}`),
    drafts.filter((draft) => draft.difficulty === difficulty),
  ).slice(0, count);
  return shuffle(seededRandom(`${seed}:mix:order`), [
    ...chooseDifficulty("Easy", 1),
    ...chooseDifficulty("Medium", 2),
    ...chooseDifficulty("Hard", 2),
  ]);
}

function hasDecimalLearnerSurface(question: Di003V2Question) {
  const table = question.explanation.workingTable;
  return /\d+\.\d+/u.test([
    question.stem,
    ...question.options,
    question.answer,
    question.explanation.keyIdea,
    ...question.explanation.steps,
    ...(table?.headers ?? []),
    ...(table?.rows.flat() ?? []),
  ].join(" "));
}

function validate(base: Omit<Di003V2QuestionSet, "validation">) {
  const checks: Di003V2ValidationCheck[] = [];
  const add = (id: string, passed: boolean, message: string) => checks.push({ id, passed, message });
  add("FIVE_CATEGORIES", base.stimulus.points.length === 5, "Grouped-bar V2 requires five categories.");
  add("TWO_SERIES", base.stimulus.series.length === 2, "Grouped-bar V2 requires two visible series.");
  add("POSITIVE_BARS", base.stimulus.points.every((point) => point.seriesA > 0 && point.seriesB > 0), "All bars must be positive.");
  add("FIVE_DISTINCT_TASKS", base.questions.length === 5 && new Set(base.questions.map((question) => question.kind)).size === 5, "Each set requires five distinct tasks.");
  add("DIFFICULTY_MIX", base.questions.filter((question) => question.difficulty === "Easy").length === 1 && base.questions.filter((question) => question.difficulty === "Medium").length === 2 && base.questions.filter((question) => question.difficulty === "Hard").length === 2, "Each set requires 1 Easy, 2 Medium and 2 Hard questions.");
  add("DIFFICULTY_POLICY", base.questions.every((question) => question.difficulty === DI003_V2_DIFFICULTY[question.kind]), "A question drifted from its family difficulty.");
  add("OPTION_CONTRACT", base.questions.every((question) => question.options.length === base.optionCount && new Set(question.options).size === question.options.length), "Option count or uniqueness failed.");
  add("ANSWER_BINDING", base.questions.every((question) => question.options[question.correctIndex] === question.answer && question.optionMetadata[question.correctIndex]?.misconceptionId === "CORRECT"), "Answer binding failed.");
  add("NO_DECIMAL_LEARNER_SURFACE", base.questions.every((question) => !hasDecimalLearnerSurface(question)), "DI-003 learner-facing questions, options and explanations must contain no decimal values.");
  add("EXPLANATION", base.questions.every((question) => question.explanation.keyIdea.length >= 20 && question.explanation.steps.length >= 2), "Explanation is too thin.");
  add("LEARNER_LANGUAGE", base.questions.every((question) => !/associated|shortcut|common trap|\btrap\b/iu.test(`${question.stem} ${question.explanation.keyIdea} ${question.explanation.steps.join(" ")}`)), "Blocked learner wording found.");
  add("LIFECYCLE_LOCKS", !base.traceability.questionStudioDiscoverable && base.traceability.questionBankStatus === "NOT_STORED" && !base.traceability.questionBankWritable && base.traceability.testEligibility === "INELIGIBLE" && !base.traceability.testEligible && !base.traceability.mockTestEligible && !base.traceability.publiclyPublishable && !base.traceability.automaticStudentPublication && !base.traceability.productionReleaseAuthorized, "Review-only lifecycle widened.");
  return { valid: checks.every((check) => check.passed), checks } as const;
}

export function generateDi003GroupedBarV2Set(input: { seed: string; examProfile: Di003V2ExamProfile }): Di003V2QuestionSet {
  const seed = input.seed.trim();
  if (!seed) throw new Error("DI-003 V2 requires a non-empty seed.");
  const stimulus = buildStimulus(seed);
  const numericStep = stepOf(stimulus);
  const selected = chooseMixedTasks(seed, buildDrafts(seed, stimulus));
  const setId = `DI-003-V2-${input.examProfile}-${hashSeed(`${seed}:${input.examProfile}`).toString(16).padStart(8, "0")}`;
  const questions: Di003V2Question[] = selected.map((draft, index) => {
    const optionResult = buildOptions({
      seed: `${seed}:${input.examProfile}:${draft.kind}:${index}`,
      optionCount: OPTION_COUNT[input.examProfile],
      answer: draft.answer,
      candidates: draft.candidates,
      numericStep,
      normalize: draft.normalize,
    });
    return {
      questionId: `${setId}-Q${index + 1}-${draft.kind}`,
      setId,
      kind: draft.kind,
      difficulty: draft.difficulty,
      stemSurfaceId: draft.stemSurfaceId,
      stem: draft.stem,
      options: optionResult.options,
      optionMetadata: optionResult.optionMetadata,
      correctIndex: optionResult.correctIndex,
      answer: draft.answer,
      explanation: draft.explanation,
      evidence: draft.evidence,
    };
  });
  const base = {
    packageId: "DI-003" as const,
    reviewVersion: "V2" as const,
    setId,
    seed,
    language: "en" as const,
    examProfile: input.examProfile,
    optionCount: OPTION_COUNT[input.examProfile],
    setDifficulty: "GROUPED_BAR_MIXED_V2" as const,
    stimulus,
    questions,
    traceability: {
      packageId: "DI-003" as const,
      representation: "GROUPED_BAR" as const,
      parentFoundation: "DI-001" as const,
      setContractVersion: "DI-003-SET-CONTRACT-V2" as const,
      arithmeticAuthority: "EXACT_SOURCE_WITH_EXPLICIT_WHOLE_ROUNDING" as const,
      reviewStatus: "UNREVIEWED" as const,
      questionStudioDiscoverable: false as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
    },
  };
  const validation = validate(base);
  if (!validation.valid) throw new Error(`DI-003 V2 validation failed: ${validation.checks.filter((check) => !check.passed).map((check) => check.id).join(", ")}`);
  return { ...base, validation };
}

export function verifyDi003GroupedBarV2Set(set: Di003V2QuestionSet) {
  const { validation: _validation, ...base } = set;
  return validate(base).valid;
}
