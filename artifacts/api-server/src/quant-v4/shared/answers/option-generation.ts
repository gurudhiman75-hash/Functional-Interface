import {
  formatNumber,
  getComparableAnswerKey,
  normalizeQuantV4Answer,
  renderQuantV4Answer,
  type QuantV4AnswerLike,
  type QuantV4CanonicalAnswer,
} from "./answer-contract";

export interface QuantV4OptionGenerationInput {
  seed?: string;
  existingOptions?: readonly unknown[];
  optionCount?: number;
  context?: QuantV4OptionGenerationContext;
}

export interface QuantV4OptionGenerationContext {
  packageId?: string;
  archetypeId?: string;
  canonicalProblemId?: string;
  questionLanguageId?: string;
  taskKind?: string;
  answerType?: string;
  difficulty?: string;
  stem?: string;
  variables?: Record<string, unknown>;
  traceability?: unknown;
}

export interface QuantV4OptionGenerationResult {
  options: string[];
  correct: number;
  canonicalAnswer: QuantV4CanonicalAnswer;
}

function seededHash(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function shuffleDeterministically<T>(items: T[], seed: string) {
  const shuffled = [...items];
  let state = seededHash(seed) || 1;
  for (let index = shuffled.length - 1; index > 0; index--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    // Use the high bits: the low bits of this LCG cycle with a tiny period, which
    // used to put the correct answer in position A about a third of the time.
    const swapIndex = Math.floor((state / 4294967296) * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex]!,
      shuffled[index]!,
    ];
  }
  return shuffled;
}

function normalizeOptionIdentity(value: string) {
  return normalizeMathLiteral(value)
    .replace(/\\\\%/g, "%")
    .replace(/\\%/g, "%")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/[.]+$/g, "")
    .trim()
    .toLowerCase();
}

function sanitizeOptionText(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/([.!?])\1+$/g, "$1")
    .trim();
}

function addUnique(options: string[], value: string) {
  const trimmed = sanitizeOptionText(value);
  if (!trimmed) return;
  const key = normalizeOptionIdentity(trimmed);
  if (!options.some((existing) => normalizeOptionIdentity(existing) === key)) {
    options.push(trimmed);
  }
}

function unwrapMathDelimiters(value: string) {
  const trimmed = value.trim();
  if (/^\$\$[\s\S]*\$\$$/.test(trimmed)) {
    return trimmed.slice(2, -2).trim();
  }
  if (/^\\\([\s\S]*\\\)$/.test(trimmed)) {
    return trimmed.slice(2, -2).trim();
  }
  if (/^\\\[[\s\S]*\\\]$/.test(trimmed)) {
    return trimmed.slice(2, -2).trim();
  }
  return trimmed;
}

function normalizeMathLiteral(value: string) {
  return unwrapMathDelimiters(value)
    .replace(/\\%/g, "%")
    .replace(/\\\\%/g, "%")
    .replace(/\s+/g, " ")
    .trim();
}

function contextText(context?: QuantV4OptionGenerationContext) {
  // Percentage labels and stems are localized. Use the shared mathematical
  // task to classify options so every translation gets the same choices.
  if (context?.packageId?.startsWith("PCT-")) {
    const task = context.taskKind ?? "";
    const bounded = /^(percentageIncreaseInParts|componentWiseDecrease|percentageFromPartAndWhole|differenceBetweenPercentageParts|ratioToPercentage|complementaryPercentage|missingPercentage|alloyComplement|dilutedPercent)$/i.test(task);
    return [task, context.answerType, bounded ? "share" : ""].join(" ").toLowerCase();
  }
  return [
    context?.packageId,
    context?.archetypeId,
    context?.canonicalProblemId,
    context?.questionLanguageId,
    context?.taskKind,
    context?.answerType,
    context?.difficulty,
    context?.stem,
    ...Object.entries(context?.variables ?? {}).flatMap(([key, value]) => [
      key,
      typeof value === "string" || typeof value === "number"
        ? String(value)
        : "",
    ]),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function isReverseComparisonContext(context?: QuantV4OptionGenerationContext) {
  const text = contextText(context);
  return (
    /\b(moretoless|lesstomore|reverse|exceeds|cheaper|higher than|lower than)\b/i.test(text) ||
    /by what percent .* (more|less|above|below|higher|lower) than/i.test(text)
  );
}

function isBoundedPercentageContext(context?: QuantV4OptionGenerationContext) {
  const text = contextText(context);
  return /\b(ratiotopercentage|complementarypercentage|missingpercentage|share|component|solute|solvent|milk|water|sugar|distribution|remainder|vacant|booked|valid|invalid|passed|failed|remaining|used|recovered|not recovered|boys|girls|male|female|children|attendance percentage|polling percentage|approval rate|selection rate|success rate|defect percentage|percentage share|vote percentage|new percentage of|updated percentage of|revised percentage of|new share of|updated share of|revised share of|percentage of the whole|percentage of the total|as a percentage of the whole|as a percentage of the total|what percent of the total|share of the whole|share of the total|in the new total|revised percentage|revised share|rest are|remainder are)\b/i.test(text);
}

function isCountLikeContext(context?: QuantV4OptionGenerationContext) {
  const text = contextText(context);
  return /\b(people|students|passengers|voters|cartons|boxes|items|units|marks|votes|employees|applicants|accounts|bags|books|seats|patients|respondents|children|boys|girls|males|females)\b/i.test(text);
}

function percentValueFromOption(option: string) {
  const normalized = normalizeMathLiteral(option);
  const match = normalized.match(/^(-?[\d,]+(?:\.\d+)?)\s*%$/);
  if (!match) return null;
  const value = Number(match[1]!.replace(/,/g, ""));
  return Number.isFinite(value) ? value : null;
}

function numericValueFromOption(option: string) {
  const normalized = normalizeMathLiteral(option);
  const match = normalized.match(/^-?[\d,]+(?:\.\d+)?$/);
  if (!match) return null;
  const value = Number(normalized.replace(/,/g, ""));
  return Number.isFinite(value) ? value : null;
}

function inferOptionPrecision(value: string) {
  const decimal = value.match(/\.(\d+)/);
  return decimal ? decimal[1]!.length : 0;
}

function usesDisplayMath(answer: QuantV4CanonicalAnswer) {
  const rendered = answer.rendered?.trim() ?? "";
  return (
    /^\$\$[\s\S]*\$\$$/.test(rendered) ||
    /^\\\([\s\S]*\\\)$/.test(rendered) ||
    /^\\\[[\s\S]*\\\]$/.test(rendered)
  );
}

function wrapLikeReference(answer: QuantV4CanonicalAnswer, value: string) {
  if (!usesDisplayMath(answer)) {
    return value;
  }

  const escaped = value.replace(/%/g, "\\%");
  const rendered = answer.rendered?.trim() ?? "";
  if (/^\$\$[\s\S]*\$\$$/.test(rendered)) {
    return `$$${escaped}$$`;
  }
  if (/^\\\([\s\S]*\\\)$/.test(rendered)) {
    return `\\(${escaped}\\)`;
  }
  if (/^\\\[[\s\S]*\\\]$/.test(rendered)) {
    return `\\[${escaped}\\]`;
  }
  return value;
}

function inferSimpleCanonicalDistractorBase(answer: QuantV4CanonicalAnswer): QuantV4CanonicalAnswer | null {
  if (answer.kind !== "symbolic") {
    return answer;
  }

  const candidates = [
    answer.display,
    answer.value,
    answer.rendered,
  ]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .map(normalizeMathLiteral);

  for (const candidate of candidates) {
    const latexFraction = candidate.match(
      /^\\frac\{(-?[\d,]+(?:\.\d+)?)\}\{(-?[\d,]+(?:\.\d+)?)\}$/,
    );
    if (latexFraction) {
      return {
        kind: "fraction",
        numerator: Number(latexFraction[1]!.replace(/,/g, "")),
        denominator: Number(latexFraction[2]!.replace(/,/g, "")),
        display: `${latexFraction[1]}/${latexFraction[2]}`,
        rounding: "exact",
      };
    }

    const percent = candidate.match(/^(-?[\d,]+(?:\.\d+)?)%$/);
    if (percent) {
      const value = Number(percent[1]!.replace(/,/g, ""));
      if (Number.isFinite(value)) {
        return {
          kind: "percentage",
          value,
          precision: inferOptionPrecision(percent[1]!),
          display: `${formatNumber(value, inferOptionPrecision(percent[1]!))}%`,
          rounding: "exact",
        };
      }
    }

    const numeric = candidate.match(/^-?[\d,]+(?:\.\d+)?$/);
    if (numeric) {
      const value = Number(candidate.replace(/,/g, ""));
      if (Number.isFinite(value)) {
        return {
          kind: Number.isInteger(value) ? "integer" : "decimal",
          value,
          precision: inferOptionPrecision(candidate),
          display: formatNumber(value, inferOptionPrecision(candidate)),
          rounding: "exact",
        };
      }
    }
  }

  return null;
}

function formatFractionLikeReference(
  referenceAnswer: QuantV4CanonicalAnswer,
  numerator: number,
  denominator: number,
) {
  return wrapLikeReference(
    referenceAnswer,
    `\\frac{${formatNumber(numerator)}}{${formatNumber(denominator)}}`,
  );
}

function isWeakGeneratedOption(
  option: string,
  answer: QuantV4CanonicalAnswer,
  context?: QuantV4OptionGenerationContext,
) {
  const raw = option.trim();
  const normalized = normalizeMathLiteral(option);
  if (!normalized) return true;
  if (/(?:^|\s)[+-]\s*1$/.test(normalized)) return true;
  if (/\$\$[\s\S]*\$\$\s*[+-]?\s*\d+\s*$/.test(raw)) return true;
  if (/\\\)[\s]*[+-]?\s*\d+\s*$/.test(raw)) return true;
  if (/[=][\s]*\$\$/.test(raw)) return true;
  if (/\bundefined\b|\bnull\b|\bNaN\b/i.test(normalized)) return true;
  if (/[.!?]{2,}$/.test(raw)) return true;
  if (/[a-zA-Z]\s*[+\-*/]\s*\d/.test(normalized)) return true;

  const base = inferSimpleCanonicalDistractorBase(answer);
  if (
    base &&
    "value" in base &&
    typeof base.value === "number" &&
    base.value >= 0 &&
    normalized.startsWith("-")
  ) {
    return true;
  }

  const percentValue = percentValueFromOption(option);
  if (percentValue !== null) {
    if (!isReverseComparisonContext(context) && isBoundedPercentageContext(context)) {
      if (percentValue < 0 || percentValue > 100) return true;
    }

    if (!isReverseComparisonContext(context)) {
      const answerBase = inferSimpleCanonicalDistractorBase(answer);
      const answerPercent =
        answer.kind === "percentage"
          ? answer.value
          : answerBase?.kind === "percentage"
            ? answerBase.value
            : null;
      const absurdLimit =
        typeof answerPercent === "number" && Number.isFinite(answerPercent)
          ? Math.max(200, Math.abs(answerPercent) * 3 + 10)
          : 200;
      if (percentValue > absurdLimit || percentValue < -100) return true;
    }
  }

  const numericValue = numericValueFromOption(option);
  if (
    numericValue !== null &&
    numericValue < 0 &&
    !/\b(loss|decrease|change|difference|error)\b/i.test(contextText(context))
  ) {
    return true;
  }

  return false;
}

function numericOffsets(value: number) {
  const magnitude = Math.abs(value);
  if (magnitude >= 1000) return [100, -100, 50, -50, 10, -10];
  if (magnitude >= 100) return [10, -10, 20, -20, 5, -5];
  if (magnitude >= 10) return [1, -1, 2, -2, 5, -5];
  return [0.5, -0.5, 1, -1, 2, -2];
}

function formatLike(answer: QuantV4CanonicalAnswer, value: number) {
  switch (answer.kind) {
    case "integer":
    case "decimal":
      return formatNumber(value, answer.precision);
    case "percentage":
      return `${formatNumber(value, answer.precision)}%`;
    case "currency":
      return `${answer.currency}${formatNumber(value, answer.precision)}`;
    case "unit":
      return `${formatNumber(value, answer.precision)} ${answer.unit}`.trim();
    default:
      return formatNumber(value);
  }
}

function formatLikeReference(
  baseAnswer: QuantV4CanonicalAnswer,
  referenceAnswer: QuantV4CanonicalAnswer,
  value: number,
) {
  return wrapLikeReference(referenceAnswer, formatLike(baseAnswer, value));
}

function percentageDistractors(
  answer: Extract<QuantV4CanonicalAnswer, { kind: "percentage"; value: number }>,
  referenceAnswer: QuantV4CanonicalAnswer,
  context?: QuantV4OptionGenerationContext,
) {
  const precision = Math.max(0, answer.precision ?? 2);
  const round = (value: number) => Number(formatNumber(value, precision));
  if (context?.canonicalProblemId === "RAP-CP-006" || (context?.questionLanguageId !== "RAP-QL-1018" && /^RAP-CP-0(15|16|17|20|21)$/.test(context?.canonicalProblemId ?? "")) || (isBoundedPercentageContext(context) && !isReverseComparisonContext(context))) {
    const candidates = [
      100 - answer.value,
      answer.value + 1,
      answer.value - 1,
      answer.value + 5,
      answer.value - 5,
      Math.round(answer.value),
      Math.ceil(answer.value),
    ].map(round);

    return candidates
      .filter(
        (value) =>
          Number.isFinite(value) &&
          value >= 0 &&
          value <= 100 &&
          Math.abs(value - answer.value) > Number.EPSILON,
      )
      .map((value) => formatLikeReference(answer, referenceAnswer, value));
  }

  const candidates = [
    answer.value > 0 && answer.value < 100
      ? round((100 * answer.value) / (100 - answer.value))
      : NaN,
    answer.value > 0
      ? round((100 * answer.value) / (100 + answer.value))
      : NaN,
    round(Math.round(answer.value)),
    round(Math.ceil(answer.value)),
    round(answer.value + Math.max(1, precision > 0 ? 0.75 : 1)),
    round(Math.max(0, answer.value - Math.max(1, precision > 0 ? 0.75 : 1))),
  ];

  return candidates
    .filter((value) => Number.isFinite(value) && Math.abs(value - answer.value) > Number.EPSILON)
    .map((value) => formatLikeReference(answer, referenceAnswer, value));
}

// Pick other shares, missed parts and one-part errors before generic offsets.
function partitionDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const variables = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!variables) return [];
  const a = Number(variables.ratioA), b = Number(variables.ratioB), c = Number(variables.ratioC);
  const sum = a + b + c;
  let unit: number;
  let counts: number[];
  let limit = Number.POSITIVE_INFINITY;
  switch (context.taskKind) {
    case "salaryDistribution": {
      const expenses = Number(variables.ratioExp), savings = Number(variables.ratioSav);
      limit = Number(variables.totalSalary);
      unit = limit / (expenses + savings);
      counts = [expenses, 1, savings + 1, savings - 1, expenses + 1, expenses - 1];
      break;
    }
    case "reversePartition":
      unit = Number(variables.shareDifference) / (a - c);
      counts = [a + c, a + b, sum - 1, sum + 1, sum + b];
      break;
    case "shareDifference":
    case "basicPartition":
      limit = Number(variables.totalAmount);
      unit = limit / sum;
      counts = [a, c, b, 1, a + c, b + c, a + b];
      break;
    default:
      return [];
  }
  return counts.map(count => count * unit)
    .filter(value => Number.isSafeInteger(value) && value > 0 && value < limit && value !== answer);
}

// Common mistakes include using the final count or answering for the other group.
function changedRatioDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const a = Number(v.ratioA), b = Number(v.ratioB);
  const added = Number(v.addedCount), removed = Number(v.removedCount);
  switch (context.taskKind) {
    case "twoStateAddition": {
      const girls = answer * b / a;
      return [answer + added, girls, answer + girls, answer + girls + added];
    }
    case "twoStateSubtraction": {
      const boys = answer * a / (a + b);
      return [answer - removed, boys, answer - boys, boys - removed, answer + removed];
    }
    case "twoStateTransfer": {
      const change = Number(v.transferredCount), smaller = answer * a / b;
      return [answer + change, smaller, smaller + change, answer + smaller, answer - change];
    }
    case "multiStageTransformation": {
      const boys = answer * a / b;
      return [answer - removed, boys, boys + added, boys + answer, answer + removed];
    }
    case "incomeExpenditureSystem": {
      const other = answer * Number(v.incomeRatioB) / Number(v.incomeRatioA);
      const savings = Number(v.savingsAmount);
      return [other, answer - savings, other - savings, answer + savings, answer + other]
        .filter(value => value > savings);
    }
    default:
      return [];
  }
}

function proportionDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const a = Number(v.numA), b = Number(v.numB), c = Number(v.numC);
  const x = Number(v.varX1), y = Number(v.varY1), target = Number(v.varX2);
  switch (context.taskKind) {
    case "meanProportional":
      return [Math.round((a + b) / 2), answer - Math.sqrt(a), answer + Math.sqrt(b), Math.sqrt(a) + Math.sqrt(b)];
    case "thirdProportional":
      return [2 * b - a, a * b, b * b, answer + b, answer - b, a + b, a * a / b];
    case "fourthProportional":
      return [b + c - a, a * c / b, b * c, b + c, c / a];
    case "directVariation":
      return [x * y / target, y + target - x, answer + y / x, answer - y / x, y / x];
    case "inverseVariation":
      return [y * target / x, y + x - target, answer + x, answer - x, x * y];
    default:
      return [];
  }
}

function weightedDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  if (context.taskKind === "coinCounting" || context.taskKind === "multiDenominationMapping") {
    const fromValues = context.taskKind === "multiDenominationMapping";
    const keys = fromValues ? [1, 2, 3, 4] : [1, 2, 3];
    const target = Number(v.targetDenom);
    const terms = keys.map(i => fromValues
      ? Number(v[`valRatio${i}`]) / Number(v[`denom${i}`])
      : Number(v[`ratio${i}`]));
    const index = keys.findIndex(i => Number(v[`denom${i}`]) === target);
    if (index < 0) return [];
    const counts = terms.map(term => Math.round(term * answer / terms[index]!));
    const total = counts.reduce((sum, count) => sum + count, 0);
    // Other denominations, the value of the requested coins, or all other coins.
    return [...counts, target * answer, total - answer].filter(value => value < total);
  }
  if (context.taskKind === "weightedMapping") {
    const unit = answer / Number(v.ratioA);
    return [Number(v.ratioB) * unit, Number(v.ratioC) * unit, unit, Number(v.countA) * answer];
  }
  if (context.taskKind === "weightedMarks") {
    const unit = answer / Number(v.ratio1);
    return [Number(v.ratio2) * unit, Number(v.ratio3) * unit, Number(v.w1) * answer, unit];
  }
  return [];
}

function mixtureDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const a = Number(v.ratio1), b = Number(v.ratio2), added = Number(v.addedAmount);
  if (context.taskKind === "binaryMixture") {
    const first = answer * a / b;
    return [first, first + added, first + answer];
  }
  if (context.taskKind === "mixtureComponentFinding") {
    const unit = Number(v.totalVolume) / (a + b);
    return [b * unit + answer, b * unit, a * unit];
  }
  if (context.taskKind === "threeComponentMixture") {
    const unit = answer / (a + b + Number(v.ratio3));
    return [answer + added, (a + b) * unit, b * unit + added];
  }
  return [];
}

function reverseShareDistractors(context: QuantV4OptionGenerationContext, answer: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const a = Number(v.ratioA1), b = Number(v.ratioB1), c = Number(v.ratioB2), d = Number(v.ratioC2);
  if (context.taskKind === "constrainedReverseChain") {
    const first = answer * a / b, last = answer * d / c;
    // Reporting either outside share, or the two together, omits the middle share.
    return [first, last, first + last, Math.abs(first - last)];
  }
  const endpoint = context.taskKind === "reverseEndpointFinding";
  const useA = endpoint ? v.targetEndpoint === "A" : context.questionLanguageId === "RAP-QL-307" || v.valueC === undefined;
  const [known, wanted] = useA ? (endpoint ? [b, a] : [a, b]) : (endpoint ? [c, d] : [d, c]);
  const amount = endpoint ? Number(v.valueB) : Number(useA ? v.valueA : v.valueC);
  // Reversing the ratio, stopping at one part, or finding the sum or difference.
  return [amount * known! / wanted!, amount / known!, amount + answer, Math.abs(amount - answer)];
}

function requiresPositiveOptions(context?: QuantV4OptionGenerationContext) {
  return /^RAP-CP-0(?:0[4-9]|1[0-9]|2[0-2])$/.test(context?.canonicalProblemId ?? "");

}

function numericDistractors(
  answer: Extract<QuantV4CanonicalAnswer, { value: number }>,
  referenceAnswer: QuantV4CanonicalAnswer = answer,
  context?: QuantV4OptionGenerationContext,
) {
  if (answer.kind === "percentage") {
    return percentageDistractors(answer, referenceAnswer, context);
  }

  const values = numericOffsets(answer.value).map((offset) => {
    const candidate = answer.value + offset;
    return isCountLikeContext(context) || answer.kind === "integer"
      ? Math.round(candidate)
      : candidate;
  });
  if (context?.canonicalProblemId === "RAP-CP-010") {
    const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
    if (v) {
      const share = Number(v.totalValue) * Number(v.branchPart === "B" ? v.ratioB : v.ratioA) / (Number(v.ratioA) + Number(v.ratioB));
      const unit = share / (Number(v.subRatioC) + Number(v.subRatioD));
      const c = unit * Number(v.subRatioC), d = unit * Number(v.subRatioD);
      values.unshift(...(context.taskKind === "weightedNestedPartition"
        ? [c * Number(v.weightC), d * Number(v.weightD), share, c * Number(v.weightD) + d * Number(v.weightC)]
        : [c, d, unit, share]).filter(Number.isSafeInteger));
    }
  } else if (context?.canonicalProblemId === "RAP-CP-002") {
    values.unshift(...partitionDistractors(context, answer.value));
  } else if (context?.canonicalProblemId === "RAP-CP-006") {
    values.unshift(...mixtureDistractors(context, answer.value).filter(Number.isSafeInteger));
  } else if (context?.canonicalProblemId === "RAP-CP-009") {
    const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
    if (v?.finalValueA !== undefined) {
      const final = Number(v.finalValueA), add = Number(v.valueAddA);
      values.unshift(answer.value + add, final - add, answer.value - final + add);
    } else if (v?.finalRatioA !== undefined) {
      values.unshift(...[answer.value * 2, answer.value / 2].filter(Number.isSafeInteger));
    }
  } else if (context?.canonicalProblemId === "RAP-CP-008") {
    values.unshift(...reverseShareDistractors(context, answer.value).filter(Number.isSafeInteger));
  } else if (context?.canonicalProblemId === "RAP-CP-007") {
    const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
    const left = answer.value * Number(v?.ratioA1) / Number(v?.ratioB1);
    const right = answer.value * Number(v?.ratioC2) / Number(v?.ratioB2);
    values.unshift(...[left, right, left + right].filter(Number.isSafeInteger));
  } else if (context?.canonicalProblemId === "RAP-CP-005") {
    values.unshift(...weightedDistractors(context, answer.value).filter(Number.isSafeInteger));
  } else if (context?.canonicalProblemId === "RAP-CP-003" || context?.canonicalProblemId === "RAP-CP-004") {
    const alternatives = context.canonicalProblemId === "RAP-CP-003"
      ? changedRatioDistractors(context, answer.value)
      : proportionDistractors(context, answer.value);
    values.unshift(...alternatives.filter(value => Number.isSafeInteger(value) && value > 0));
  }
  return values
    .filter(
      (value) =>
        Number.isFinite(value) &&
        (!isCountLikeContext(context) || Number.isInteger(value)) &&
        (requiresPositiveOptions(context) ? value > 0 : value >= 0),
    )
    .map((value) => formatLikeReference(answer, referenceAnswer, value));
}

function fractionDistractors(
  answer: Extract<QuantV4CanonicalAnswer, { kind: "fraction" }>,
  referenceAnswer: QuantV4CanonicalAnswer = answer,
) {
  const numerator = answer.numerator;
  const denominator = answer.denominator;
  return [
    formatFractionLikeReference(referenceAnswer, numerator + 1, denominator),
    formatFractionLikeReference(referenceAnswer, Math.max(1, numerator - 1), denominator),
    formatFractionLikeReference(referenceAnswer, numerator, denominator + 1),
    formatFractionLikeReference(referenceAnswer, numerator, Math.max(1, denominator - 1)),
    formatFractionLikeReference(referenceAnswer, denominator, numerator || 1),
  ];
}

// A ratio and its multiples represent the same choice, even as distractors.
function simplestRatioOption(option: string) {
  const terms = option.split(":").map(Number);
  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const divisor = terms.reduce(gcd);
  return terms.map(term => term / divisor).join(":");
}

// Compare with the given ratio and the result of changing only one side.
function transformationDistractors(context: QuantV4OptionGenerationContext) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const undo = v.finalRatioA !== undefined;
  const a = Number(undo ? v.finalRatioA : v.ratioA), b = Number(undo ? v.finalRatioB : v.ratioB);
  const move = Number(v.transferValue ?? 0) * (v.transferDirection === "B_TO_A" ? 1 : -1);
  const da = Number(v.valueAddA ?? v.commonAdd ?? 0) - Number(v.valueRemoveA ?? v.commonRemove ?? 0) + move;
  const db = Number(v.valueAddB ?? v.commonAdd ?? 0) - Number(v.valueRemoveB ?? v.commonRemove ?? 0) - move;
  const unit = (Number(v.originalTotal ?? v.totalValue) + (undo ? da + db : 0)) / (a + b);
  const x = a * unit, y = b * unit, sign = undo ? -1 : 1;
  return [[a, b], [x + sign * da, y], [x, y + sign * db], [x - sign * da, y - sign * db]]
    .filter(pair => pair.every(n => Number.isSafeInteger(n) && n > 0))
    .map(pair => pair.join(":"));
}

// Reverse one given relationship at a time, then recompute the requested terms.
function linkedRatioDistractors(context: QuantV4OptionGenerationContext, size: number) {
  const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
  if (!v) return [];
  const links = [
    [Number(v.ratioA1), Number(v.ratioB1)],
    [Number(v.ratioB2), Number(v.ratioC2)],
    [Number(v.ratioC3), Number(v.ratioD3)],
  ];
  if (v.targetPair === "BD") links.shift();
  if (v.targetPair === "AC") links.pop();
  if (!links.flat().every(n => Number.isSafeInteger(n) && n > 0)) return [];
  return links.map((_, reversed) => {
    const parts = Array.from({ length: links.length + 1 }, (_, j) =>
      links.reduce((product, link, i) => product * link[(i < j) !== (i === reversed) ? 1 : 0]!, 1));
    return (size === 2 ? [parts[0], parts.at(-1)] : parts).join(":");
  });
}

function ratioDistractors(answer: Extract<QuantV4CanonicalAnswer, { kind: "ratio" }>) {
  const terms = [...answer.terms];
  const candidates: string[] = [];
  for (let index = 0; index < terms.length; index++) {
    const plus = [...terms];
    plus[index] = (plus[index] ?? 0) + 1;
    candidates.push(plus.join(":"));

    const minus = [...terms];
    minus[index] = Math.max(1, (minus[index] ?? 0) - 1);
    candidates.push(minus.join(":"));
  }
  candidates.push([...terms].reverse().join(":"));
  return candidates;
}

function percentagePointDistractors(value: string) {
  const match = value.match(
    /(?<points>-?[\d,]+(?:\.\d+)?)\s+percentage points(?:\s+and\s+(?<relative>-?[\d,]+(?:\.\d+)?)%)?/i,
  );
  if (!match?.groups) return [];

  const points = Number(match.groups.points.replace(/,/g, ""));
  const relative =
    typeof match.groups.relative === "string"
      ? Number(match.groups.relative.replace(/,/g, ""))
      : null;
  if (!Number.isFinite(points)) return [];

  const pointDelta = Math.max(1, Math.round(Math.abs(points) / 2) || 1);
  if (relative !== null && Number.isFinite(relative)) {
    return [
      `${formatNumber(points)} percentage points and ${formatNumber(Math.max(0, relative - 5))}%`,
      `${formatNumber(points + pointDelta)} percentage points and ${formatNumber(relative)}%`,
      `${formatNumber(relative)} percentage points and ${formatNumber(points)}%`,
      `${formatNumber(Math.max(0, points - pointDelta))} percentage points and ${formatNumber(relative + 5)}%`,
    ];
  }

  return [
    `${formatNumber(points + pointDelta)} percentage points`,
    `${formatNumber(Math.max(0, points - pointDelta))} percentage points`,
    `${formatNumber(points)}%`,
  ];
}

function numericTextDistractors(value: string) {
  const match = value.match(/(?<amount>-?\d[\d,]*(?:\.\d+)?)/);
  if (!match?.groups) return [];
  const amountText = match.groups.amount;
  const amount = Number(amountText.replace(/,/g, ""));
  if (!Number.isFinite(amount)) return [];
  const precision = inferOptionPrecision(amountText);
  const delta =
    Math.abs(amount) >= 1000
      ? 500
      : Math.abs(amount) >= 100
        ? 50
        : Math.abs(amount) >= 10
          ? 5
          : 1;

  return [amount + delta, Math.max(0, amount - delta), amount * 2]
    .filter((candidate) => Number.isFinite(candidate) && candidate !== amount)
    .map((candidate) =>
      value.replace(amountText, formatNumber(candidate, precision)),
    );
}

function symbolicDistractors(
  answer: Extract<QuantV4CanonicalAnswer, { kind: "symbolic" }>,
  context?: QuantV4OptionGenerationContext,
) {
  if (context?.canonicalProblemId === "RAP-CP-012" || context?.canonicalProblemId === "RAP-CP-011") {
    const label = (answer.display ?? answer.value).replace(/\$|\\text\{|\}/g, "").trim();
    const order = label.split(/\s*>\s*/);
    if (order.length >= 3) {
      const [first, second, ...rest] = order;
      return [[...order].reverse(), [second, first, ...rest], [...order.slice(1), first]].map(parts => parts.join(" > "));
    }
    if (/^(Not equivalent|Equivalent)$/.test(label)) {
      return [label === "Equivalent" ? "Not equivalent" : "Equivalent", "One denominator is zero", "Cannot be determined"];
    }
    if (/[A-D]$/.test(label)) {
      const pair = context.questionLanguageId === "RAP-QL-629" ? "AB" : context.questionLanguageId === "RAP-QL-704" ? "BD" : "AC";
      const other = label.endsWith(pair[0]!) ? pair[1]! : pair[0]!;
      return [label.slice(0, -1) + other, "Both are equal", "Cannot be determined"];
    }
  }
  const derived = inferSimpleCanonicalDistractorBase(answer);
  if (derived) {
    if (
      derived.kind === "integer" ||
      derived.kind === "decimal" ||
      derived.kind === "percentage" ||
      derived.kind === "currency" ||
      derived.kind === "unit"
    ) {
      return numericDistractors(derived, answer, context);
    }
    if (derived.kind === "fraction") {
      return fractionDistractors(derived, answer);
    }
  }

  const value = answer.display ?? answer.value;
  if (!value) return ["0", "1", "2"];

  // Preserve the order of the comparison distractors in all three languages.
  if (context?.packageId === "PCT-006" || context?.packageId === "PCT-007") {
    const points = value.match(/(प्रतिशत-बिंदु|ਪ੍ਰਤੀਸ਼ਤ-ਬਿੰਦੂ)/u);
    if (points && value.includes("%")) {
      const join = points[0] === "प्रतिशत-बिंदु" ? "और" : "ਅਤੇ";
      const english = value.replace(points[0], "percentage points").replace(join, "and");
      return percentagePointDistractors(english).map(choice =>
        choice.replace("percentage points", points[0]).replace("and", join));
    }
    const native = value.match(/(अधिक|कम|ਵੱਧ|ਘੱਟ) (?:है|ਹੈ)/u);
    const amount = value.match(/[\d,]+(?:\.\d+)?(?=%)|\d[\d,]*(?:\.\d+)?/u);
    if (native && amount && /अंतर|ਅੰਤਰ|%/u.test(value)) {
      const opposite: Record<string, string> = { अधिक: "कम", कम: "अधिक", ਵੱਧ: "ਘੱਟ", ਘੱਟ: "ਵੱਧ" };
      const number = Number(amount[0].replace(/,/g, ""));
      const step = !value.includes("%") && number >= 100 ? (number >= 1000 ? 500 : 50) : number >= 10 ? 5 : 1;
      const alternative = (n: number) => value.replace(amount[0], formatNumber(n, inferOptionPrecision(amount[0])));
      return [
        value.replace(native[1]!, opposite[native[1]!]!),
        alternative(number + step),
        alternative(Math.max(0, number - step)),
      ];
    }
  }
  const percentagePointOptions = percentagePointDistractors(value);
  if (percentagePointOptions.length) {
    return percentagePointOptions;
  }

  const quantitativeComparison = value.match(
    /^(?<subject>.+?) is (?<direction>greater|less) by (?<prefix>Rs\.\s*)?(?<amount>[\d,]+(?:\.\d+)?)(?<suffix>.*)$/i,
  );
  if (quantitativeComparison?.groups) {
    const amount = Number(
      quantitativeComparison.groups.amount.replace(/,/g, ""),
    );
    const precision = inferOptionPrecision(
      quantitativeComparison.groups.amount,
    );
    const delta =
      amount >= 1000
        ? 500
        : amount >= 100
          ? 50
          : amount >= 10
            ? 5
            : 1;
    const renderAmount = (candidate: number) =>
      `${quantitativeComparison.groups.prefix ?? ""}${formatNumber(candidate, precision)}${quantitativeComparison.groups.suffix}`;
    return [
      `${quantitativeComparison.groups.subject} is ${quantitativeComparison.groups.direction === "greater" ? "less" : "greater"} by ${renderAmount(amount)}`,
      `${quantitativeComparison.groups.subject} is ${quantitativeComparison.groups.direction} by ${renderAmount(amount + delta)}`,
      `${quantitativeComparison.groups.subject} is ${quantitativeComparison.groups.direction} by ${renderAmount(Math.max(0, amount - delta))}`,
    ];
  }

  const percentageComparison = value.match(
    /^(?<left>.+?) is (?<amount>[\d,]+(?:\.\d+)?)% (?<direction>more|less) than (?<right>.+?)(?<suffix>\.?)$/i,
  );
  if (percentageComparison?.groups) {
    const amount = Number(
      percentageComparison.groups.amount.replace(/,/g, ""),
    );
    const precision = inferOptionPrecision(
      percentageComparison.groups.amount,
    );
    const delta = amount >= 10 ? 5 : 1;
    const renderAmount = (candidate: number) =>
      `${formatNumber(candidate, precision)}%`;
    return [
      `${percentageComparison.groups.left} is ${renderAmount(amount)} ${percentageComparison.groups.direction === "more" ? "less" : "more"} than ${percentageComparison.groups.right}${percentageComparison.groups.suffix ?? ""}`,
      `${percentageComparison.groups.left} is ${renderAmount(amount + delta)} ${percentageComparison.groups.direction} than ${percentageComparison.groups.right}${percentageComparison.groups.suffix ?? ""}`,
      `${percentageComparison.groups.left} is ${renderAmount(Math.max(0, amount - delta))} ${percentageComparison.groups.direction} than ${percentageComparison.groups.right}${percentageComparison.groups.suffix ?? ""}`,
    ];
  }

  const equalityComparison = value.match(
    /^(?<left>.+?) and (?<right>.+?) are equal\.?$/i,
  );
  if (equalityComparison?.groups) {
    return [
      `${equalityComparison.groups.left} is 10% more than ${equalityComparison.groups.right}.`,
      `${equalityComparison.groups.left} is 10% less than ${equalityComparison.groups.right}.`,
      `${equalityComparison.groups.right} is greater than ${equalityComparison.groups.left}.`,
    ];
  }

  const numericTextOptions = numericTextDistractors(value);
  if (numericTextOptions.length) {
    return numericTextOptions;
  }

  return ["Cannot be determined", "Both are equal", "None of these"];
}

function distractorsFor(
  answer: QuantV4CanonicalAnswer,
  context?: QuantV4OptionGenerationContext,
) {
  if (context?.packageId === "PCT-006" || context?.packageId === "PCT-007") {
    const display = answer.display ?? renderQuantV4Answer(answer);
    const points = display.match(/^(\d+) (percentage points|प्रतिशत-बिंदु|ਪ੍ਰਤੀਸ਼ਤ-ਬਿੰਦੂ)$/u);
    if (points) {
      const current = Number(points[1]);
      return [current + 1, current - 1, current + 2].map(n => n + " " + points[2]);
    }
    // An equality answer must not compete with a translated "Both are equal".
    const equal = display.replace(/^(?:परिवर्तन के बाद |ਬਦਲਾਅ ਤੋਂ ਬਾਅਦ )/u, "").replace("are equal after the change.", "are equal.").match(/^(.+?) (and|और|ਅਤੇ) (.+?) (?:are equal\.|बराबर हैं।|ਬਰਾਬਰ ਹਨ।)$/u);
    if (equal) {
      const [, left, join, right] = equal;
      return [10, -10, 5].map(rate => {
        const n = Math.abs(rate);
        if (join === "और") return `${left}, ${right} से ${n}% ${rate > 0 ? "अधिक" : "कम"} है।`;
        if (join === "ਅਤੇ") return `${left}, ${right} ਨਾਲੋਂ ${n}% ${rate > 0 ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ।`;
        return `${left} is ${n}% ${rate > 0 ? "more" : "less"} than ${right}.`;
      });
    }
  }
  switch (answer.kind) {
    case "integer":
    case "decimal":
    case "percentage":
    case "currency":
    case "unit":
      return numericDistractors(answer, answer, context);
    case "fraction":
      return fractionDistractors(answer);
    case "ratio": {
      const candidates = ratioDistractors(answer);
      if (context?.canonicalProblemId === "RAP-CP-006") {
        const v = (context.variables?.variables ?? context.variables) as Record<string, unknown> | undefined;
        const total = Number(v?.initialVolume), first = Number(v?.removedVolume1);
        const removed = first + Number(v?.removedVolume2);
        // Treating both withdrawals as pure liquid, or stopping after the first.
        const mistakes = [removed, first].filter(n => n > 0 && n < total).map(n => [total - n, n].join(":"));
        return [...mistakes, [...answer.terms].reverse().join(":"), ...candidates].map(simplestRatioOption);
      }
      if (context?.canonicalProblemId === "RAP-CP-009") {
        return [...transformationDistractors(context), [...answer.terms].reverse().join(":"), ...candidates,
          [answer.terms[0]! + 2, ...answer.terms.slice(1)].join(":")].map(simplestRatioOption);
      }
      if (context?.canonicalProblemId === "RAP-CP-007") {
        return [
          ...linkedRatioDistractors(context, answer.terms.length),
          [...answer.terms].reverse().join(":"),
          ...candidates,
          [answer.terms[0]! + 2, ...answer.terms.slice(1)].join(":"),
        ].map(simplestRatioOption);
      }
      if (context?.canonicalProblemId !== "RAP-CP-001" && !/^RAP-CP-0(1[1-9]|2[0-2])$/.test(context?.canonicalProblemId ?? "")) return candidates;
      // Include reversed order, then vary a single term. Extra candidates
      // keep 1:1 and other small ratios from exhausting the distinct choices.
      return [
        [...answer.terms].reverse().join(":"),
        ...candidates,
        [answer.terms[0]! + 2, ...answer.terms.slice(1)].join(":"),
      ].map(simplestRatioOption);
    }
    case "symbolic":
      return symbolicDistractors(answer, context);
  }
}

function fallbackOptionsFor(
  answer: QuantV4CanonicalAnswer,
  offset: number,
  context?: QuantV4OptionGenerationContext,
) {
  if (
    answer.kind === "integer" ||
    answer.kind === "decimal" ||
    answer.kind === "percentage" ||
    answer.kind === "currency" ||
    answer.kind === "unit"
  ) {
    const signedOffsets = [offset, -offset, offset + 1, -(offset + 1)];
    return signedOffsets.map((candidateOffset) => {
      let fallbackValue = answer.value + candidateOffset;
      if (
        answer.kind === "percentage" &&
        isBoundedPercentageContext(context) &&
        !isReverseComparisonContext(context)
      ) {
        fallbackValue = Math.max(0, Math.min(100, fallbackValue));
      }
      if (isCountLikeContext(context) || answer.kind === "integer") {
        const minimum = requiresPositiveOptions(context) ? 1 : 0;
        fallbackValue = Math.max(minimum, Math.round(fallbackValue));
      }
      return formatLike(answer, fallbackValue);
    });
  }

  const rendered = renderQuantV4Answer(answer);
  const numericTextOptions = numericTextDistractors(rendered);
  if (numericTextOptions.length) {
    return numericTextOptions;
  }

  return [
    "Cannot be determined",
    "Both are equal",
    "None of these",
    "Insufficient information",
  ];
}

function correctIndexFromCanonical(options: readonly string[], canonicalAnswer: QuantV4CanonicalAnswer) {
  const canonicalKey = getComparableAnswerKey(canonicalAnswer);
  const rendered = renderQuantV4Answer(canonicalAnswer).trim();
  const display = (canonicalAnswer.display ?? rendered).trim();
  const exact = options.findIndex((option) => option.trim() === rendered || option.trim() === display);
  if (exact >= 0) return exact;

  return options.findIndex((option) => {
    try {
      return getComparableAnswerKey(option as QuantV4AnswerLike) === canonicalKey;
    } catch {
      return false;
    }
  });
}

export function buildQuantV4AnswerOptions(
  answer: QuantV4AnswerLike,
  input: QuantV4OptionGenerationInput = {},
): QuantV4OptionGenerationResult {
  const canonicalAnswer = normalizeQuantV4Answer(answer);
  const desiredCount = Math.max(2, Math.floor(input.optionCount ?? 4));
  const seed = input.seed ?? renderQuantV4Answer(canonicalAnswer) ?? "quant-v4";
  const existingOptions = Array.isArray(input.existingOptions)
    ? input.existingOptions.map((option) => String(option ?? "").trim()).filter(Boolean)
    : [];
  const filteredExistingOptions = existingOptions.filter(
    (option) => !isWeakGeneratedOption(option, canonicalAnswer, input.context),
  );

  if (filteredExistingOptions.length >= desiredCount) {
    const options: string[] = [];
    for (const option of filteredExistingOptions) addUnique(options, option);
    const deduped = options.slice(0, desiredCount);
    const existingCorrect = correctIndexFromCanonical(deduped, canonicalAnswer);
    // Existing choices may render the same canonical value in different
    // forms (for example ₹31000 and ₹31,000). Never return two correct options.
    if (existingCorrect >= 0 &&
        deduped.filter((option) => correctIndexFromCanonical([option], canonicalAnswer) === 0).length === 1) {
      return { options: deduped, correct: existingCorrect, canonicalAnswer };
    }
  }

  const generated: string[] = [];
  addUnique(generated, renderQuantV4Answer(canonicalAnswer));
  // A distractor must never be an alternative rendering of the correct answer.
  // Compare canonical answer identity before the existing display deduplication.
  const addWrongOption = (option: string) => {
    if (input.context?.packageId === "PCT-001" && input.context.taskKind === "percentToFraction") {
      const fraction = inferSimpleCanonicalDistractorBase(normalizeQuantV4Answer(option));
      if (fraction?.kind === "fraction" && generated.some(existing => {
        const previous = inferSimpleCanonicalDistractorBase(normalizeQuantV4Answer(existing));
        return previous?.kind === "fraction" &&
          previous.numerator * fraction.denominator === fraction.numerator * previous.denominator;
      })) return;
    }
    if (correctIndexFromCanonical([option], canonicalAnswer) !== 0) addUnique(generated, option);
  };
  for (const option of filteredExistingOptions) addWrongOption(option);
  for (const option of distractorsFor(canonicalAnswer, input.context)) {
    if (!isWeakGeneratedOption(option, canonicalAnswer, input.context)) {
      addWrongOption(option);
    }
  }

  let fallbackOffset = 1;
  let fallbackGuard = 0;
  while (generated.length < desiredCount && fallbackGuard < desiredCount * 24) {
    for (const option of fallbackOptionsFor(canonicalAnswer, fallbackOffset, input.context)) {
      if (!isWeakGeneratedOption(option, canonicalAnswer, input.context)) {
        addWrongOption(option);
      }
      if (generated.length >= desiredCount) break;
    }
    fallbackOffset++;
    fallbackGuard++;
  }

  // A zero net change already means that the starting and final values
  // are equal. Keep the remaining choices numeric for small signed changes.
  if (generated.length < desiredCount && /^PCT-00[15]$/.test(input.context?.packageId ?? "")) {
    const base = inferSimpleCanonicalDistractorBase(canonicalAnswer);
    if (base?.kind === "percentage") {
      for (const offset of [2, 3, 4, 5]) {
        if (generated.length >= desiredCount) break;
        const option = formatLike(base, base.value + offset);
        if (!isWeakGeneratedOption(option, canonicalAnswer, input.context)) addWrongOption(option);
      }
    }
  }

  for (const option of [
    "Cannot be determined",
    "Both are equal",
    "None of these",
    "Insufficient information",
  ]) {
    if (generated.length >= desiredCount) break;
    addWrongOption(option);
  }

  const shuffled = shuffleDeterministically(generated.slice(0, desiredCount), seed);
  const correct = correctIndexFromCanonical(shuffled, canonicalAnswer);
  if (correct < 0) {
    throw new Error(`Canonical answer was lost while building options: ${renderQuantV4Answer(canonicalAnswer)}`);
  }
  if (shuffled.filter((option) => correctIndexFromCanonical([option], canonicalAnswer) === 0).length !== 1) {
    throw new Error(`Canonical answer must appear exactly once in generated options: ${renderQuantV4Answer(canonicalAnswer)}`);
  }
  return { options: shuffled, correct, canonicalAnswer };
}

export { renderQuantV4Answer } from "./answer-contract";
