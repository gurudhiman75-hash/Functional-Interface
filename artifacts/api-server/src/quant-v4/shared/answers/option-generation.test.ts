import assert from "node:assert/strict";

import { buildQuantV4AnswerOptions } from "./option-generation";
import {getComparableAnswerKey} from "./answer-contract";

function normalizeOption(value: string) {
  return value
    .replace(/\$\$/g, "")
    .replace(/\\\\%/g, "%")
    .replace(/\\%/g, "%")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/[.]+$/g, "")
    .trim()
    .toLowerCase();
}

function percentValue(option: string) {
  const match = normalizeOption(option).match(/^(-?[\d,]+(?:\.\d+)?)\s*%$/);
  return match ? Number(match[1]!.replace(/,/g, "")) : null;
}

function assertHealthyOptions(options: readonly string[]) {
  assert.equal(options.length, 4);
  assert.equal(new Set(options.map(normalizeOption)).size, options.length);
  assert.ok(options.every((option) => option.trim().length > 0));
  assert.ok(options.every((option) => !/(?:^|\s)[+-]\s*1$/.test(normalizeOption(option))));
  assert.ok(options.every((option) => !/\$\$[\s\S]*\$\$\s*[+-]?\s*\d+\s*$/.test(option)));
  assert.ok(options.every((option) => !/\b(undefined|null|nan)\b/i.test(option)));
}

function assertExactlyOneCorrect(options: readonly string[], correct: number) {
  assert.ok(correct >= 0 && correct < options.length);
  const correctKey = normalizeOption(options[correct]!);
  assert.equal(options.filter((option) => normalizeOption(option) === correctKey).length, 1);
}

{
  const result = buildQuantV4AnswerOptions("$$75\\%$$", {
    context: {
      taskKind: "complementShare",
      stem: "If 25% of the votes are valid, find the percentage of invalid.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(
    result.options.every((option) => {
      const value = percentValue(option);
      return value === null || (value >= 0 && value <= 100);
    }),
  );
}

{
  const result = buildQuantV4AnswerOptions("$$41.6667\\%$$", {
    context: {
      taskKind: "newGroupShare",
      stem: "In a survey of 1000 respondents, 40% are yes responses. If the numbers of yes responses and no responses increase by 20% and 12% respectively, find the new percentage of yes responses.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(
    result.options.every((option) => {
      const value = percentValue(option);
      return value === null || (value >= 0 && value <= 100);
    }),
  );
}

{
  const result = buildQuantV4AnswerOptions("$$33.33\\%$$", {
    context: {
      taskKind: "ratioToPercentage",
      stem: "A wildlife reserve divides its recorded animals in the ratio 1:2. Find the percentage of the first part.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(
    result.options.every((option) => {
      const value = percentValue(option);
      return value === null || (value >= 0 && value <= 100);
    }),
  );
}

{
  const result = buildQuantV4AnswerOptions("$$300\\%$$", {
    context: {
      taskKind: "lessToMore",
      stem: "Town A is 75% less than Town B. By what percent is Town B more than Town A?",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(result.options.some((option) => (percentValue(option) ?? 0) > 100));
}

{
  const result = buildQuantV4AnswerOptions("10 percentage points and 25%", {
    context: {
      taskKind: "percentagePointComposite",
      stem: "State both the increase in percentage points and the relative percentage increase.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(result.options.every((option) => !/[+-]\s*1\b/.test(option)));
}

{
  const result = buildQuantV4AnswerOptions("Bharat is greater by Rs. 2000.", {
    context: {
      taskKind: "actualComparison",
      stem: "Who earns more in actual amount, and by how much?",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(result.options.some((option) => /less by/i.test(option)));
  assert.ok(result.options.every((option) => !/[.]{2,}$/.test(option)));
}

{
  const result = buildQuantV4AnswerOptions("$$10\\%$$", {
    existingOptions: ["$$10\\%$$ 1", "10\\% + 1", "-10\\%", "$$10\\%$$"],
    context: {
      taskKind: "boundedShare",
      stem: "If 90% of the seats are booked, find the percentage of vacant.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(result.options.every((option) => !/\$\$10\\%\$\$\s*1/.test(option)));
}

{
  const result = buildQuantV4AnswerOptions(800, {
    context: {
      taskKind: "countFromPercentage",
      stem: "Find the number of children in the population.",
    },
  });
  assertHealthyOptions(result.options);
  assertExactlyOneCorrect(result.options, result.correct);
  assert.ok(
    result.options.every((option) => {
      const value = Number(normalizeOption(option));
      return Number.isInteger(value) && value >= 0;
    }),
  );
}

// Formatting-equivalent money options must not create two correct answers.
// This reproduced the AVG-001 staging failure (₹31000 versus ₹31,000).
{
  const answer="₹31000";
  const result=buildQuantV4AnswerOptions(answer,{
    seed:"qs-coverage-AVG-001-20261016:canonical-money-alias",
    existingOptions:["₹31,000","₹31000","₹32,000","₹30,000"],
    context:{taskKind:"average",stem:"Find the corrected average salary."},
  });
  assertHealthyOptions(result.options);
  const canonicalKey=getComparableAnswerKey(result.canonicalAnswer);
  assert.equal(result.options.filter(option=>getComparableAnswerKey(option)===canonicalKey).length,1);
  assert.equal(getComparableAnswerKey(result.options[result.correct]!),canonicalKey);
}

console.info("quant-v4 option-generation smoke passed");

{
  const result: any = buildQuantV4AnswerOptions("Riya, Meera से 20% अधिक है।", { seed: "comma-guard" } as any);
  for (const option of result.options ?? []) assert.ok(!/Riya1/.test(option), option);
}

for (const answer of ["3:2", "1:1", "2:3"]) {
  const { options, correct } = buildQuantV4AnswerOptions(answer, {
    seed: "audit-2",
    context: { canonicalProblemId: "RAP-CP-001" },
  });
  assert.equal(options[correct], answer);
  const values = options.map(option => {
    const [left, right] = option.split(":").map(Number);
    assert.ok(left! > 0 && right! > 0);
    return left! / right!;
  });
  assert.equal(new Set(values).size, 4, "Equivalent ratios must not appear twice");
}

{
  const { options, correct } = buildQuantV4AnswerOptions(1, {
    seed: "audit-6",
    context: {
      canonicalProblemId: "RAP-CP-004",
      taskKind: "thirdProportional",
      variables: { numA: 1, numB: 1 },
    },
  });
  assert.equal(options[correct], "1");
  assert.equal(new Set(options).size, 4);
  assert.ok(options.every(option => Number(option) > 0));
}

{
  const context = { canonicalProblemId: "RAP-CP-006", taskKind: "acidConcentration" };
  for (const value of [50, 55.5556, 90]) {
    const { options, correct } = buildQuantV4AnswerOptions(String(value) + "%", {
      seed: "audit-2", context,
    });
    assertHealthyOptions(options);
    assert.equal(percentValue(options[correct]!), value);
    assert.ok(options.every(option => {
      const percent = percentValue(option);
      return percent !== null && percent > 0 && percent < 100;
    }));
  }
}

{
  const { options, correct } = buildQuantV4AnswerOptions(10, {
    seed: "equal-bonus",
    context: {
      canonicalProblemId: "RAP-CP-009",
      taskKind: "reconstructOriginalRatio",
      variables: { ratioA: 26, ratioB: 8, totalValue: 646, finalRatioA: 28, finalRatioB: 9 },
    },
  });
  assert.equal(options[correct], "10");
  assert.ok(options.includes("20"), "Include the combined bonus as a distractor");
  assertHealthyOptions(options);
}
