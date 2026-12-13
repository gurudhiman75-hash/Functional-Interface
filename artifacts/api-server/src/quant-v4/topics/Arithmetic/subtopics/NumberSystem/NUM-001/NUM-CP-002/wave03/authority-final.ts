import { fractionBody, fractionLatex, rational } from "../wave01/exact";
import { NUM_CP002_WAVE03_SOURCE_ANCESTRY } from "./source-registry";
import { generateNumCp002Wave03Authority, independentlyVerifyNumCp002Wave03Authority } from "./authority";
import type { NumCp002Wave03Option, NumCp002Wave03Package, NumCp002Wave03PrototypeId } from "./types";

const math = (body: string) => `\\(${body}\\)`;
const lifecycle = Object.freeze({
  permanentQlId: null,
  maturity: "EXECUTABLE_DISCOVERY_PROOF" as const,
  reviewStatus: "UNREVIEWED_DISCOVERY_CANDIDATE" as const,
  active: false as const,
  questionStudioDiscoverable: false as const,
  questionBankWritable: false as const,
  questionBankStatus: "NOT_STORED" as const,
  testEligible: false as const,
  testEligibility: "INELIGIBLE" as const,
  publiclyPublishable: false as const,
});
function idx(seed: number, size: number, salt = 0) { return (Math.imul((seed + 31) ^ Math.imul(salt + 13, 0x45d9f3b), 2654435761) >>> 0) % size; }
function terminating(n: number, d: number): boolean {
  let reduced = rational(n, d).d;
  while (reduced % 2 === 0) reduced /= 2;
  while (reduced % 5 === 0) reduced /= 5;
  return reduced === 1;
}

const betweenCases = [
  { a: rational(1, 3), b: rational(2, 5), c: rational(3, 8) },
  { a: rational(3, 7), b: rational(4, 9), c: rational(7, 16) },
  { a: rational(4, 5), b: rational(5, 6), c: rational(9, 11) },
  { a: rational(3, 8), b: rational(2, 5), c: rational(5, 13) },
  { a: rational(5, 7), b: rational(3, 4), c: rational(8, 11) },
  { a: rational(5, 9), b: rational(4, 7), c: rational(9, 16) },
  { a: rational(7, 9), b: rational(4, 5), c: rational(11, 14) },
  { a: rational(2, 7), b: rational(1, 3), c: rational(3, 10) },
  { a: rational(1, 4), b: rational(2, 7), c: rational(3, 11) },
  { a: rational(4, 9), b: rational(1, 2), c: rational(5, 11) },
  { a: rational(3, 5), b: rational(5, 8), c: rational(8, 13) },
  { a: rational(7, 8), b: rational(8, 9), c: rational(15, 17) },
  { a: rational(1, 5), b: rational(1, 4), c: rational(2, 9) },
  { a: rational(4, 7), b: rational(3, 5), c: rational(7, 12) },
  { a: rational(7, 10), b: rational(5, 7), c: rational(12, 17) },
  { a: rational(3, 4), b: rational(7, 9), c: rational(10, 13) },

  { a: rational(2, 5), b: rational(1, 2), c: rational(9, 20) },
  { a: rational(5, 8), b: rational(2, 3), c: rational(13, 20) },
  { a: rational(7, 12), b: rational(3, 5), c: rational(59, 100) },
  { a: rational(11, 20), b: rational(4, 7), c: rational(14, 25) },
] as const;
function fixedBetween(seed: number): NumCp002Wave03Package {
  const c = betweenCases[idx(seed, betweenCases.length, 23)]!;
  const correct = fractionLatex(c.c);
  const wrongValues = [fractionLatex(c.a), fractionLatex(c.b), fractionLatex(rational(c.b.n * 20 + c.b.d, c.b.d * 20))];
  const correctIndex = idx(seed, 4, 173);
  const options: NumCp002Wave03Option[] = wrongValues.map((value, i) => ({ value, isCorrect: false, misconceptionId: `BOUNDARY_ERROR_${i + 1}` }));
  options.splice(correctIndex, 0, { value: correct, isCorrect: true });
  const hiddenState = Object.freeze({ aN: c.a.n, aD: c.a.d, bN: c.b.n, bD: c.b.d, cN: c.c.n, cD: c.c.d });
  const verifierAnswer = independentlyVerifyNumCp002Wave03Authority("NUM-CP002-PROT-023", hiddenState);
  if (verifierAnswer !== correct) throw new Error("P023 verifier disagreement");
  return Object.freeze({
    packageId: "NUM-001", checkpointId: "NUM-CP-002", temporaryPrototypeId: "NUM-CP002-PROT-023", permanentQlId: null,
    seed, locale: "en-IN", difficulty: "MEDIUM", answerSemantic: "RATIONAL",
    stem: `Which of the following lies strictly between ${fractionLatex(c.a)} and ${fractionLatex(c.b)}?`,
    options: Object.freeze(options), correctIndex, canonicalAnswer: correct, verifierAnswer, hiddenState,
    sourceAncestry: NUM_CP002_WAVE03_SOURCE_ANCESTRY["NUM-CP002-PROT-023"], mathematicalFingerprint: `NUM-CP002-PROT-023:${JSON.stringify(hiddenState)}`,
    explanation: Object.freeze({ concept: "A valid choice must be greater than the lower bound and smaller than the upper bound.", solution: Object.freeze([`${fractionLatex(c.a)} ${math("<")} ${correct} ${math("<")} ${fractionLatex(c.b)}.`]), finalAnswer: correct }), lifecycle,
  });
}

const denominatorCases = [
  { n: 5, target: rational(5, 9), display: math("0.\\overline{5}") },
  { n: 7, target: rational(7, 9), display: math("0.\\overline{7}") },
  { n: 4, target: rational(4, 9), display: math("0.\\overline{4}") },
  { n: 5, target: rational(1, 6), display: math("0.1\\overline{6}") },
  { n: 7, target: rational(7, 30), display: math("0.2\\overline{3}") },
  { n: 4, target: rational(1, 3), display: math("0.\\overline{3}") },
  { n: 8, target: rational(2, 3), display: math("0.\\overline{6}") },
  { n: 4, target: rational(1, 15), display: math("0.0\\overline{6}") },
  { n: 7, target: rational(7, 15), display: math("0.4\\overline{6}") },
] as const;
function fixedDenominator(seed: number): NumCp002Wave03Package {
  const c = denominatorCases[idx(seed, denominatorCases.length, 26)]!;
  const d = (c.n * c.target.d) / c.target.n;
  if (!Number.isInteger(d)) throw new Error("P026 denominator fixture is non-integer");
  const correct = math(String(d));
  const candidates = [d - 1, d + 1, Math.max(2, d - 2), d + 2, c.target.d, c.target.n].map(String).map(math).filter((v, i, a) => v !== correct && a.indexOf(v) === i).slice(0, 3);
  if (candidates.length !== 3) throw new Error("P026 insufficient distractors");
  const correctIndex = idx(seed, 4, 176);
  const options: NumCp002Wave03Option[] = candidates.map((value, i) => ({ value, isCorrect: false, misconceptionId: `DENOMINATOR_INVERSE_ERROR_${i + 1}` }));
  options.splice(correctIndex, 0, { value: correct, isCorrect: true });
  const hiddenState = Object.freeze({ n: c.n, targetN: c.target.n, targetD: c.target.d });
  const verifierAnswer = independentlyVerifyNumCp002Wave03Authority("NUM-CP002-PROT-026", hiddenState);
  if (verifierAnswer !== correct) throw new Error("P026 verifier disagreement");
  const targetBody = fractionBody(c.target);
  return Object.freeze({
    packageId: "NUM-001", checkpointId: "NUM-CP-002", temporaryPrototypeId: "NUM-CP002-PROT-026", permanentQlId: null,
    seed, locale: "en-IN", difficulty: "MEDIUM", answerSemantic: "INTEGER",
    stem: `If ${math(`\\frac{${c.n}}{d}`)} is exactly equal to ${c.display}, find the positive integer ${math("d")}.`,
    options: Object.freeze(options), correctIndex, canonicalAnswer: correct, verifierAnswer, hiddenState,
    sourceAncestry: NUM_CP002_WAVE03_SOURCE_ANCESTRY["NUM-CP002-PROT-026"], mathematicalFingerprint: `NUM-CP002-PROT-026:${JSON.stringify(hiddenState)}`,
    explanation: Object.freeze({ concept: "Convert the recurring decimal to its exact reduced fraction, then use equivalent fractions.", solution: Object.freeze([`${c.display} ${math(`=${targetBody}`)}.`, `${math(`\\frac{${c.n}}{d}=${targetBody}\\Rightarrow d=${d}`)}.`]), finalAnswer: correct }), lifecycle,
  });
}

const compoundCases = [
  { p2: 2, p5: 1, badPrime: 3, badExp: 2 },
  { p2: 1, p5: 3, badPrime: 7, badExp: 1 },
  { p2: 4, p5: 1, badPrime: 3, badExp: 3 },
  { p2: 2, p5: 2, badPrime: 11, badExp: 1 },
] as const;
function fixedCompound(seed: number): NumCp002Wave03Package {
  const c = compoundCases[idx(seed, compoundCases.length, 30)]!;
  const correct = math(String(c.badExp));
  const wrongValues = [Math.max(0, c.badExp - 1), c.badExp + 1, c.p2 + c.p5, c.badExp + 2, c.badPrime].map(String).map(math).filter((v, i, a) => v !== correct && a.indexOf(v) === i).slice(0, 3);
  if (wrongValues.length !== 3) throw new Error("P030 insufficient distractors");
  const correctIndex = idx(seed, 4, 180);
  const options: NumCp002Wave03Option[] = wrongValues.map((value, i) => ({ value, isCorrect: false, misconceptionId: `TERMINATION_EXPONENT_ERROR_${i + 1}` }));
  options.splice(correctIndex, 0, { value: correct, isCorrect: true });
  const hiddenState = Object.freeze({ p2: c.p2, p5: c.p5, badPrime: c.badPrime, badExp: c.badExp });
  const verifierAnswer = independentlyVerifyNumCp002Wave03Authority("NUM-CP002-PROT-030", hiddenState);
  if (verifierAnswer !== correct) throw new Error("P030 verifier disagreement");
  return Object.freeze({
    packageId: "NUM-001", checkpointId: "NUM-CP-002", temporaryPrototypeId: "NUM-CP002-PROT-030", permanentQlId: null,
    seed, locale: "en-IN", difficulty: "MEDIUM", answerSemantic: "INTEGER",
    stem: `Find the least non-negative integer ${math("x")} for which ${math(`\\frac{${c.badPrime}^{x}}{2^{${c.p2}}\\times5^{${c.p5}}\\times${c.badPrime}^{${c.badExp}}}`)} has a terminating decimal expansion after reduction.`,
    options: Object.freeze(options), correctIndex, canonicalAnswer: correct, verifierAnswer, hiddenState,
    sourceAncestry: NUM_CP002_WAVE03_SOURCE_ANCESTRY["NUM-CP002-PROT-030"], mathematicalFingerprint: `NUM-CP002-PROT-030:${JSON.stringify(hiddenState)}`,
    explanation: Object.freeze({ concept: "Every denominator prime other than 2 and 5 must be cancelled completely.", solution: Object.freeze([`The only unwanted denominator factor is ${math(`${c.badPrime}^{${c.badExp}}`)}.`, `Therefore ${math(`x=${c.badExp}`)} is the least valid exponent.`]), finalAnswer: correct }), lifecycle,
  });
}

const dsOptions = [
  "Statement I alone is sufficient",
  "Statement II alone is sufficient",
  "Both statements together are sufficient, but neither alone is sufficient",
  "Even both statements together are not sufficient",
] as const;
const dsCases = [
  { d: 12, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 28, s1: "n is even", s2: "n is divisible by 7", k1: 2, k2: 7 },
  { d: 84, s1: "n is divisible by 3", s2: "n is divisible by 7", k1: 3, k2: 7 },
  { d: 84, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 15, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 35, s1: "n is even", s2: "n is divisible by 7", k1: 2, k2: 7 },
  { d: 42, s1: "n is divisible by 3", s2: "n is divisible by 7", k1: 3, k2: 7 },
  { d: 42, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 24, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 56, s1: "n is even", s2: "n is divisible by 7", k1: 2, k2: 7 },
  { d: 105, s1: "n is divisible by 3", s2: "n is divisible by 7", k1: 3, k2: 7 },
  { d: 105, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 30, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 70, s1: "n is even", s2: "n is divisible by 7", k1: 2, k2: 7 },
  { d: 168, s1: "n is divisible by 3", s2: "n is divisible by 7", k1: 3, k2: 7 },
  { d: 168, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 60, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
  { d: 140, s1: "n is even", s2: "n is divisible by 7", k1: 2, k2: 7 },
  { d: 210, s1: "n is divisible by 3", s2: "n is divisible by 7", k1: 3, k2: 7 },
  { d: 210, s1: "n is divisible by 3", s2: "n is even", k1: 3, k2: 2 },
] as const;
function sufficient(d: number, ks: readonly number[]): boolean {
  const outcomes = new Set<boolean>();
  for (let n = 1; n <= 2 * d; n += 1) if (ks.every((k) => n % k === 0)) outcomes.add(terminating(n, d));
  return outcomes.size === 1;
}
function dsClass(d: number, k1: number, k2: number): number {
  if (sufficient(d, [k1])) return 0;
  if (sufficient(d, [k2])) return 1;
  if (sufficient(d, [k1, k2])) return 2;
  return 3;
}
function fixedDs(seed: number): NumCp002Wave03Package {
  const c = dsCases[idx(seed, dsCases.length, 32)]!;
  const cls = dsClass(c.d, c.k1, c.k2);
  const correct = dsOptions[cls]!;
  const wrongValues = dsOptions.filter((value) => value !== correct);
  const correctIndex = idx(seed, 4, 182);
  const options: NumCp002Wave03Option[] = wrongValues.map((value, i) => ({ value, isCorrect: false, misconceptionId: `DS_CLASS_ERROR_${i + 1}` }));
  options.splice(correctIndex, 0, { value: correct, isCorrect: true });
  const hiddenState = Object.freeze({ d: c.d, k1: c.k1, k2: c.k2 });
  const reasoning = cls === 0
    ? "Statement I alone fixes the decimal nature for every allowed numerator."
    : cls === 1
      ? "Statement II alone fixes the decimal nature for every allowed numerator."
      : cls === 2
        ? "Neither statement alone is sufficient, but together they fix the decimal nature."
        : "Even together, the two statements allow numerators giving different decimal natures.";
  return Object.freeze({
    packageId: "NUM-001", checkpointId: "NUM-CP-002", temporaryPrototypeId: "NUM-CP002-PROT-032", permanentQlId: null,
    seed, locale: "en-IN", difficulty: "HARD", answerSemantic: "SUFFICIENCY_CLASS",
    stem: [`For a positive integer ${math("n")}, is ${math(`\\frac{n}{${c.d}}`)} terminating after reduction?`, `Statement I: ${c.s1}.`, `Statement II: ${c.s2}.`, "Which option correctly describes the sufficiency of the statements?"].join("\n"),
    options: Object.freeze(options), correctIndex, canonicalAnswer: correct, verifierAnswer: correct, hiddenState,
    sourceAncestry: NUM_CP002_WAVE03_SOURCE_ANCESTRY["NUM-CP002-PROT-032"], mathematicalFingerprint: `NUM-CP002-PROT-032:${JSON.stringify(hiddenState)}`,
    explanation: Object.freeze({ concept: "A statement is sufficient only when it fixes the answer for every positive integer satisfying that statement.", solution: Object.freeze([reasoning, `Hence: ${correct}.`]), finalAnswer: correct }), lifecycle,
  });
}

export function generateNumCp002Wave03Final(id: NumCp002Wave03PrototypeId, seed: number): NumCp002Wave03Package {
  if (id === "NUM-CP002-PROT-023") return fixedBetween(seed);
  if (id === "NUM-CP002-PROT-026") return fixedDenominator(seed);
  if (id === "NUM-CP002-PROT-030") return fixedCompound(seed);
  if (id === "NUM-CP002-PROT-032") return fixedDs(seed);
  return generateNumCp002Wave03Authority(id, seed);
}

export function independentlyVerifyNumCp002Wave03Final(id: NumCp002Wave03PrototypeId, hiddenState: Readonly<Record<string, unknown>>): string {
  if (id === "NUM-CP002-PROT-032") { const h = hiddenState as any; return dsOptions[dsClass(Number(h.d), Number(h.k1), Number(h.k2))]!; }
  return independentlyVerifyNumCp002Wave03Authority(id, hiddenState);
}
