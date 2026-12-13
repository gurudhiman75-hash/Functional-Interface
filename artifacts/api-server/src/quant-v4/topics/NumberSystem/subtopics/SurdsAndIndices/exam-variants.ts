import { rationalAnswer, integerAnswer } from "./discovery-answer-utils";
import { addRational, evaluateExactRationalPower, rationalExponent } from "../../../../shared/surds-indices";
import { createHash } from "node:crypto";
import { rational, surdSum, subtractSurdSums, multiplySurdSums } from "../../../../shared/surds-indices";
import { surdSumAnswer, surdSumDistractors } from "./SRI-002/surd-discovery-utils";
import { finalizeSriDiscoveryQuestion } from "./discovery-runtime";
import type { SriDiscoveryQuestion } from "./discovery-types";

// Keep the existing CP and solve mode. New operands have their own solver,
// independent verifier and choices, never an answer borrowed from another stem.
export function examVariant(q: SriDiscoveryQuestion): SriDiscoveryQuestion {
  const { candidateId, seed, packageId, checkpointId } = q;
  if (!["C002-E", "C010-F", "C008-B", "C008-E", "C008-G", "C011-C"].includes(candidateId)) return q;
  const bytes = createHash("sha256")
    .update(seed + ":exam-forms")
    .digest();
  if (bytes[0]! % 3 === 0) return q;
  const make = (
    variant: string,
    state: Record<string, number>,
    stem: string,
    working: string,
    answer: { text: string; canonicalKey: string },
    independentVerifierKey: string,
    distractors: { text: string; canonicalKey: string; misconceptionId: string }[],
  ) =>
    finalizeSriDiscoveryQuestion({
      candidateId,
      seed,
      packageId,
      checkpointId,
      state: { variant, ...state },
      stem,
      answer,
      canonicalSolverKey: answer.canonicalKey,
      independentVerifierKey,
      distractors,
      explanation: {
        given: stem,
        asked: q.explanation.asked,
        method: q.explanation.method,
        working: [working],
        answer: answer.text,
      },
    });
  if (candidateId === "C002-E") {
    const n = 2 + (bytes[1]! % 4),
      k = n ** 3;
    const expr = `${n * n}^{\\frac{3}{2}}+${n * n}^{-\\frac{3}{2}}`;
    const ans = rationalAnswer(rational(k * k + 1, k));
    const pos = evaluateExactRationalPower(rational(n * n), rationalExponent(3, 2));
    const neg = evaluateExactRationalPower(rational(n * n), rationalExponent(-3, 2));
    return make(
      "reciprocal-sum",
      { n },
      expr,
      `${n}^3+\\frac{1}{${n}^3}=${k}+\\frac{1}{${k}}`,
      ans,
      rationalAnswer(addRational(pos, neg)).canonicalKey,
      [rational(k * k - 1, k), rational(k, k * k + 1), rational(1)].map((x) => ({
        ...rationalAnswer(x),
        misconceptionId: "RECIPROCAL_SUM",
      })),
    );
  }
  if (candidateId === "C010-F") {
    const p = 3 + (bytes[1]! % 7),
      j = 1 + (bytes[2]! % 2),
      k = p * (p + j);
    const expr = `\\sqrt{${k}-${j === 1 ? "" : j}\\sqrt{${k}-${j === 1 ? "" : j}\\sqrt{${k}-\\cdots}}}`;
    const check = (Math.sqrt(j * j + 4 * k) - j) / 2;
    return make(
      "negative-tail",
      { p, j, k },
      expr,
      `x^2=${k}-${j === 1 ? "" : j}x,\\quad(x-${p})(x+${p + j})=0`,
      integerAnswer(p),
      integerAnswer(check).canonicalKey,
      [p + 1, p - 1, p + 2].map((x) => ({ ...integerAnswer(x), misconceptionId: "INCORRECT_FIXED_POINT" })),
    );
  }
  if (candidateId === "C011-C") {
    // The twelfth power removes all three roots. Verify independently by pairwise cross-powers.
    const a = 2 + (bytes[1]! % 4),
      b = 3 + (bytes[2]! % 5),
      c = 5 + (bytes[3]! % 8);
    const terms = [a, b, c];
    const powers = [a ** 6, b ** 4, c ** 3];
    if (new Set(powers).size < 3) return q;
    const orders = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"];
    const rank = (order: string) => ({
      text: order.split("").join("<"),
      canonicalKey: "T:ORDER:" + order.split("").join("<"),
    });
    const result = rank(
      [0, 1, 2]
        .sort((i, j) => powers[i]! - powers[j]!)
        .map((i) => "ABC"[i])
        .join(""),
    );
    const check = orders.find((order) =>
      [0, 1].every((pos) => {
        const i = "ABC".indexOf(order[pos]!),
          j = "ABC".indexOf(order[pos + 1]!);
        return terms[i]! ** (j + 2) < terms[j]! ** (i + 2);
      }),
    )!;
    const alternatives = orders.filter((x) => x !== check);
    const first = bytes[4]! % 5;
    return make(
      "order-roots",
      { a, b, c },
      `A=\\sqrt{${a}},\\;B=\\sqrt[3]{${b}},\\;C=\\sqrt[4]{${c}}`,
      `A^{12}=${powers[0]},\\;B^{12}=${powers[1]},\\;C^{12}=${powers[2]}`,
      result,
      rank(check).canonicalKey,
      [0, 1, 2].map((i) => ({ ...rank(alternatives[(first + i) % 5]!), misconceptionId: "ROOT_ORDER" })),
    );
  }
  const term = (coeff: number, r = 1) => ({ coefficient: rational(coeff), radicand: BigInt(r) });
  const square = (x: number, y: number, sign = 1) => {
    const z = surdSum([term(1, x), term(sign, y)]);
    return multiplySurdSums(z, z);
  };
  const finish = (
    variant: string,
    state: Record<string, number>,
    expr: string,
    work: string,
    solver: ReturnType<typeof surdSum>,
    verifier: ReturnType<typeof surdSum>,
  ) =>
    make(
      variant,
      state,
      expr,
      work,
      surdSumAnswer(solver),
      surdSumAnswer(verifier).canonicalKey,
      surdSumDistractors(solver),
    );
  const d = [2, 3, 5, 7][bytes[1]! % 4]!,
    p = 3 + (bytes[2]! % 5),
    j = 1 + (bytes[3]! % (p - 1));
  const x = p * p * d,
    y = j * j * d;
  if (candidateId === "C008-B") {
    const numerator = surdSum([term(1, x), term(-1, y)]);
    const check = multiplySurdSums(
      numerator,
      surdSum([{ coefficient: rational(1, d), radicand: BigInt(d) }]),
    );
    return finish(
      "divide-roots",
      { p, j, d },
      `\\frac{\\sqrt{${x}}-\\sqrt{${y}}}{\\sqrt{${d}}}`,
      `\\sqrt{${p * p}}-\\sqrt{${j * j}}=${p}-${j}`,
      surdSum([term(p - j)]),
      check,
    );
  }
  if (candidateId === "C008-E" && bytes[4]! % 2 === 0) {
    return finish(
      "like-square",
      { p, j, d },
      `\\sqrt{${x}}+\\sqrt{${y}}`,
      `x=(${p}+${j})\\sqrt{${d}},\\quad x^2=${p + j}^2\\times ${d}`,
      surdSum([term((p + j) ** 2 * d)]),
      square(x, y),
    );
  }
  const h = [2, 3, 5, 7, 11].filter((u) => u !== d)[bytes[5]! % 4]!;
  const plus = `(\\sqrt{${d}}+\\sqrt{${h}})^2`;
  if (candidateId === "C008-G")
    return finish(
      "square-difference",
      { d, h },
      plus + `-(\\sqrt{${d}}-\\sqrt{${h}})^2`,
      `4\\times\\sqrt{${d}}\\times\\sqrt{${h}}`,
      surdSum([term(4, d * h)]),
      subtractSurdSums(square(d, h), square(d, h, -1)),
    );
  if (bytes[6]! % 2 === 0)
    return finish(
      "remove-cross-term",
      { d, h },
      `\\sqrt{${d}}+\\sqrt{${h}}`,
      `x^2=${d}+${h}+2\\sqrt{${d * h}}`,
      surdSum([term(d + h)]),
      subtractSurdSums(square(d, h), surdSum([term(2, d * h)])),
    );
  return finish(
    "square-roots",
    { d, h },
    plus,
    `${d}+${h}+2\\sqrt{${d * h}}`,
    surdSum([term(d + h), term(2, d * h)]),
    square(d, h),
  );
}
