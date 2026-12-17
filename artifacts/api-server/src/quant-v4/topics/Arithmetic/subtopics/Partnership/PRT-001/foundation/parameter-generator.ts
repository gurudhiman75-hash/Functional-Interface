import { drawPartners } from "./partner-draw";
import objectPoolsSource from "../object-pools.library.json" with { type: "json" };
import variableRangesSource from "../variable-ranges.library.json" with { type: "json" };
import { formatRatio, normalizeRatio, rational } from "./math";
import { createPrt001Random } from "./random";
import { solvePrt001State } from "./solver";
import type {
  PartnershipState,
  Prt001Language,
  Prt001PilotParameters,
  Prt001TaskRegistryEntry,
  Rational,
} from "./types";

interface Scenario {
  capitalA: number;
  durationA: number;
  capitalB: number;
  durationB: number;
}

interface VariableRanges {
  samePeriodRatios: [number, number][];
  capitalScaleRupees: number[];
  shareUnitRupees: number[];
  durationsMonths: number[];
  unequalDurationScenarios: Scenario[];
  unknownCapitalScenarios: Scenario[];
  unknownDurationScenarios: Scenario[];
}

interface ObjectPools {
  partnerPairs: [string, string][];
  businesses: string[];
}

const variableRanges = variableRangesSource as unknown as VariableRanges;
const objectPools = objectPoolsSource as unknown as ObjectPools;

function deterministicScenarioIndex(seed: string, size: number): number {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % size;
}

function formatIndianInteger(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const digits = (value < 0n ? -value : value).toString();
  if (digits.length <= 3) return `${sign}${digits}`;
  const lastThree = digits.slice(-3);
  const leading = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}${leading},${lastThree}`;
}

export function formatPrt001Money(value: Rational): string {
  if (value.denominator !== 1n) {
    return `₹${value.numerator}/${value.denominator}`;
  }
  return `₹${formatIndianInteger(value.numerator)}`;
}

export function formatPrt001Duration(
  value: Rational,
  language: Prt001Language = "en",
): string {
  const number =
    value.denominator === 1n
      ? value.numerator.toString()
      : `${value.numerator}/${value.denominator}`;
  if (language === "hi") return `${number} महीने`;
  if (language === "pa") return `${number} ਮਹੀਨੇ`;
  return `${number} ${value.numerator === value.denominator ? "month" : "months"}`;
}

export function localizePrt001Business(
  business: string,
  language: Prt001Language,
): string {
  if (language === "en") return business;
  const translations: Record<string, readonly [string, string]> = {
    "trading business": ["व्यापार", "ਵਪਾਰ"],
    "retail shop": ["खुदरा दुकान", "ਖੁਦਰਾ ਦੁਕਾਨ"],
    "small manufacturing unit": ["लघु निर्माण इकाई", "ਛੋਟੀ ਨਿਰਮਾਣ ਇਕਾਈ"],
    dealership: ["डीलरशिप", "ਡੀਲਰਸ਼ਿਪ"],
    "wholesale firm": ["थोक फर्म", "ਥੋਕ ਫਰਮ"],
    "logistics firm": ["लॉजिस्टिक्स फर्म", "ਲੋਜਿਸਟਿਕਸ ਫਰਮ"],
    "digital retail venture": ["डिजिटल खुदरा उद्यम", "ਡਿਜਿਟਲ ਖੁਦਰਾ ਕਾਰੋਬਾਰ"],
    "food processing unit": ["खाद्य प्रसंस्करण इकाई", "ਖਾਦ ਪ੍ਰੋਸੈਸਿੰਗ ਇਕਾਈ"],
    "construction supplies business": ["निर्माण सामग्री व्यवसाय", "ਨਿਰਮਾਣ ਸਮੱਗਰੀ ਕਾਰੋਬਾਰ"],
    "garment wholesaling business": ["परिधान थोक व्यवसाय", "ਕੱਪੜਾ ਥੋਕ ਕਾਰੋਬਾਰ"],
    "consumer electronics dealership": ["उपभोक्ता इलेक्ट्रॉनिक्स डीलरशिप", "ਖਪਤਕਾਰ ਇਲੈਕਟ੍ਰਾਨਿਕਸ ਡੀਲਰਸ਼ਿਪ"],
    "book distribution business": ["पुस्तक वितरण व्यवसाय", "ਕਿਤਾਬ ਵੰਡ ਕਾਰੋਬਾਰ"],
  };
  return translations[business]?.[language === "hi" ? 0 : 1] ?? business;
}

function stateFromScenario(
  partnerA: string,
  partnerB: string,
  scenario: Scenario,
  grossProfit: number,
): PartnershipState {
  const totalDuration = Math.max(scenario.durationA, scenario.durationB);
  return {
    totalDuration: rational(totalDuration),
    grossProfitOrLoss: rational(grossProfit),
    partners: [
      {
        partnerId: partnerA,
        role: "UNSPECIFIED",
        capitalSegments: [
          {
            start: rational(0),
            end: rational(scenario.durationA),
            capital: rational(scenario.capitalA),
          },
        ],
      },
      {
        partnerId: partnerB,
        role: "UNSPECIFIED",
        capitalSegments: [
          {
            start: rational(0),
            end: rational(scenario.durationB),
            capital: rational(scenario.capitalB),
          },
        ],
      },
    ],
    allocations: [],
    moneyUnit: "RUPEE",
    timeUnit: "MONTH",
  };
}

export function generatePrt001PilotParameters(input: {
  questionLanguageId: string;
  seed: string;
  legacy?: boolean;
  entry: Prt001TaskRegistryEntry;
  language?: Prt001Language;
}): Prt001PilotParameters {
  const language = input.language ?? "en";
  const random = createPrt001Random(input.seed);
  const pair = drawPartners(input, random.pick(objectPools.partnerPairs));
  const partnerA = pair[0]!, partnerB = pair[1]!;
  const business = random.pick(objectPools.businesses);
  let scenario: Scenario;
  if (input.entry.cpId === "PRT-CP-001") {
    const [ratioA, ratioB] = random.pick(variableRanges.samePeriodRatios);
    const scale = random.pick(variableRanges.capitalScaleRupees);
    scenario = {
      capitalA: ratioA * scale,
      durationA: 12,
      capitalB: ratioB * scale,
      durationB: 12,
    };
  } else if (
    input.entry.solveMode === "findProfitRatioFromCapitalAndDuration"
  ) {
    const scenarios: readonly Scenario[] = [
      { capitalA: 20_000, durationA: 12, capitalB: 30_000, durationB: 6 },
      { capitalA: 30_000, durationA: 8, capitalB: 20_000, durationB: 12 },
      { capitalA: 30_000, durationA: 10, capitalB: 40_000, durationB: 6 },
      { capitalA: 40_000, durationA: 6, capitalB: 30_000, durationB: 9 },
      { capitalA: 40_000, durationA: 12, capitalB: 50_000, durationB: 6 },
      { capitalA: 50_000, durationA: 9, capitalB: 40_000, durationB: 12 },
      { capitalA: 50_000, durationA: 7, capitalB: 70_000, durationB: 10 },
      { capitalA: 70_000, durationA: 11, capitalB: 50_000, durationB: 6 },
      { capitalA: 40_000, durationA: 5, capitalB: 70_000, durationB: 12 },
      { capitalA: 70_000, durationA: 12, capitalB: 40_000, durationB: 7 },
      { capitalA: 30_000, durationA: 8, capitalB: 50_000, durationB: 9 },
      { capitalA: 50_000, durationA: 10, capitalB: 30_000, durationB: 8 },
    ];
    scenario = scenarios[
      deterministicScenarioIndex(
        `${input.seed}:${input.entry.solveMode}:answer-diversity`,
        scenarios.length,
      )
    ]!;
  } else if (
    input.entry.solveMode === "findUnknownCapitalFromShareRatioAndDurations"
  ) {
    const scenarios: readonly Scenario[] = [
      { capitalA: 24_000, durationA: 6, capitalB: 36_000, durationB: 12 },
      { capitalA: 30_000, durationA: 8, capitalB: 40_000, durationB: 12 },
      { capitalA: 36_000, durationA: 9, capitalB: 48_000, durationB: 12 },
      { capitalA: 42_000, durationA: 10, capitalB: 35_000, durationB: 12 },
      { capitalA: 48_000, durationA: 12, capitalB: 36_000, durationB: 8 },
      { capitalA: 54_000, durationA: 12, capitalB: 45_000, durationB: 9 },
      { capitalA: 60_000, durationA: 15, capitalB: 75_000, durationB: 20 },
      { capitalA: 66_000, durationA: 18, capitalB: 72_000, durationB: 24 },
      { capitalA: 72_000, durationA: 20, capitalB: 90_000, durationB: 30 },
      { capitalA: 78_000, durationA: 24, capitalB: 72_000, durationB: 18 },
      { capitalA: 84_000, durationA: 16, capitalB: 96_000, durationB: 24 },
      { capitalA: 90_000, durationA: 18, capitalB: 75_000, durationB: 30 },
    ];
    scenario = scenarios[
      deterministicScenarioIndex(
        `${input.seed}:${input.entry.solveMode}:answer-diversity`,
        scenarios.length,
      )
    ]!;
  } else if (
    input.entry.solveMode === "findUnknownDurationFromShareRatioAndCapitals"
  ) {
    const numericStateRandom = createPrt001Random(
      `${input.seed}:numeric-state:${input.entry.solveMode}`,
    );
    const capitalRatio = numericStateRandom.pick([
      [2, 3],
      [3, 2],
      [3, 4],
      [4, 3],
      [4, 5],
      [5, 4],
      [3, 5],
      [5, 3],
      [5, 7],
      [7, 5],
    ] as const);
    const durationPair = numericStateRandom.pick([
      [6, 12],
      [8, 12],
      [9, 12],
      [10, 12],
      [12, 18],
      [15, 20],
      [16, 24],
      [18, 24],
      [20, 24],
      [12, 16],
      [14, 21],
      [18, 30],
    ] as const);
    const unit = numericStateRandom.pick([6_000, 8_000, 10_000, 12_000, 15_000]);
    scenario = {
      capitalA: capitalRatio[0] * unit,
      durationA: durationPair[0],
      capitalB: capitalRatio[1] * unit,
      durationB: durationPair[1],
    };
  } else {
    scenario = random.pick(variableRanges.unequalDurationScenarios);
  }

  const rawWeights = [
    rational(scenario.capitalA * scenario.durationA),
    rational(scenario.capitalB * scenario.durationB),
  ];
  const ratio = normalizeRatio(rawWeights);
  const shareUnit = random.pick(variableRanges.shareUnitRupees);
  const totalProfit = Number(ratio[0]! + ratio[1]!) * shareUnit;
  const state = stateFromScenario(partnerA, partnerB, scenario, totalProfit);
  const solution = solvePrt001State(state);
  const targetPartnerId = random.next() < 0.5 ? partnerA : partnerB;
  const knownShare = solution.distributedShares[targetPartnerId]!;
  const renderVariables: Record<string, string | number> = {
    partnerA,
    partnerB,
    business: localizePrt001Business(business, language),
    capitalA: formatPrt001Money(rational(scenario.capitalA)),
    capitalB: formatPrt001Money(rational(scenario.capitalB)),
    durationA: formatPrt001Duration(rational(scenario.durationA), language),
    durationB: formatPrt001Duration(rational(scenario.durationB), language),
    totalProfit: formatPrt001Money(rational(totalProfit)),
    targetPartner: targetPartnerId,
    knownShare: formatPrt001Money(knownShare),
    profitRatioA: ratio[0]!.toString(),
    profitRatioB: ratio[1]!.toString(),
    profitRatio: formatRatio(rawWeights),
  };
  return {
    questionLanguageId: input.questionLanguageId,
    seed: input.seed,
    language,
    entry: input.entry,
    state,
    partnerA,
    partnerB,
    targetPartnerId,
    ...(input.entry.solveMode === "findUnknownCapitalFromShareRatioAndDurations"
      ? { targetUnknown: "CAPITAL_A" as const }
      : {}),
    ...(input.entry.solveMode === "findUnknownDurationFromShareRatioAndCapitals"
      ? { targetUnknown: "DURATION_A" as const }
      : {}),
    renderVariables,
  };
}