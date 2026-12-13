import type { Di010Class, Di010Question, Di010QuestionSet } from "./types";

/*
 * Recomputes every DI-010 answer from the plotted classes and the question's
 * evidence alone, without the question builders. All answers are exact.
 */

function gcd(left: number, right: number): number {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function ratio(left: number, right: number) {
  const divisor = gcd(left, right);
  return `${left / divisor}:${right / divisor}`;
}

function whole(numerator: number, denominator: number) {
  if (numerator % denominator !== 0) throw new Error("DI-010 answers must be exact whole numbers.");
  return String(numerator / denominator);
}

function interval(item: Di010Class) {
  return `${item.lower}–${item.upper}`;
}

function signed(value: number) {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function sumRange(classes: readonly Di010Class[], start: number, end: number) {
  let total = 0;
  for (let index = start; index <= end; index += 1) total += classes[index]!.frequency;
  return total;
}

const CLASS_MARK_ANSWER = {
  en: "Class mark (middle of the class)",
  hi: "वर्ग-चिह्न (वर्ग का मध्य-मान)",
  pa: "ਵਰਗ-ਚਿੰਨ੍ਹ (ਵਰਗ ਦਾ ਵਿਚਕਾਰਲਾ ਅੰਕ)",
} as const;

const AND = { en: "and", hi: "और", pa: "ਅਤੇ" } as const;

function expectedAnswer(set: Di010QuestionSet, question: Di010Question): string {
  const classes = set.stimulus.classes;
  const total = sumRange(classes, 0, classes.length - 1);
  const evidence = question.evidence;
  switch (question.kind) {
    case "CONSTRUCTION_PROPERTY":
      return CLASS_MARK_ANSWER[set.language];
    case "READ_CLASS_FREQUENCY_CONTEXT":
    case "HISTOGRAM_BAR_HEIGHT_FROM_POLYGON":
      return String(classes[Number(evidence.targetIndex)]!.frequency);
    case "MODAL_CLASS_FROM_POLYGON": {
      let modal = 0;
      for (let index = 1; index < classes.length; index += 1) if (classes[index]!.frequency > classes[modal]!.frequency) modal = index;
      return interval(classes[modal]!);
    }
    case "CLASS_INTERVAL_FROM_MARK": {
      const mark = classes[Number(evidence.targetIndex)]!.classMark;
      const half = set.stimulus.classWidth / 2;
      return `${mark - half}–${mark + half}`;
    }
    case "TOTAL_FREQUENCY_FROM_POLYGON":
      return String(total);
    case "CONSECUTIVE_RANGE_TOTAL_CONTEXT":
    case "BOUNDARY_TOTAL_FROM_POLYGON":
      return String(sumRange(classes, Number(evidence.startIndex), Number(evidence.endIndex)));
    case "FREQUENCY_DIFFERENCE_CONTEXT":
      return String(classes[Number(evidence.highIndex)]!.frequency - classes[Number(evidence.lowIndex)]!.frequency);
    case "CLASS_SHARE_OF_TOTAL":
      return `${whole(classes[Number(evidence.targetIndex)]!.frequency * 100, total)}%`;
    case "AVERAGE_FREQUENCY_PER_CLASS":
      return whole(total, classes.length);
    case "ZERO_CLOSING_ENDPOINTS": {
      const width = set.stimulus.classWidth;
      const left = classes[0]!.classMark - width;
      const right = classes.at(-1)!.classMark + width;
      return `(${signed(left)}, 0) ${AND[set.language]} (${signed(right)}, 0)`;
    }
    case "RANGE_RATIO_FROM_POLYGON":
      return ratio(
        sumRange(classes, Number(evidence.leftStart), Number(evidence.leftEnd)),
        sumRange(classes, Number(evidence.rightStart), Number(evidence.rightEnd)),
      );
    case "GROUPED_MEAN_FROM_POLYGON":
      return whole(classes.reduce((sum, item) => sum + item.classMark * item.frequency, 0), total);
    case "MEDIAN_CLASS_FROM_POLYGON": {
      let cumulative = 0;
      for (const item of classes) {
        cumulative += item.frequency;
        if (cumulative * 2 >= total) return interval(item);
      }
      throw new Error("DI-010 independent median verifier could not locate the median class.");
    }
  }
}

function evidenceIsConsistent(set: Di010QuestionSet, question: Di010Question) {
  const classes = set.stimulus.classes;
  const evidence = question.evidence;
  if (question.kind === "BOUNDARY_TOTAL_FROM_POLYGON") {
    const start = Number(evidence.startIndex);
    const end = Number(evidence.endIndex);
    const boundary = Number(evidence.boundary);
    if (evidence.direction === "below") return start === 0 && classes[end + 1]?.lower === boundary;
    if (evidence.direction === "atLeast") return end === classes.length - 1 && classes[start]?.lower === boundary;
    return false;
  }
  if (question.kind === "RANGE_RATIO_FROM_POLYGON") {
    const leftEnd = Number(evidence.leftEnd);
    const rightStart = Number(evidence.rightStart);
    return Number(evidence.leftStart) <= leftEnd && rightStart <= Number(evidence.rightEnd);
  }
  return true;
}

export function verifyDi010SetIndependently(set: Di010QuestionSet) {
  const failures: string[] = [];
  set.questions.forEach((question) => {
    const expected = expectedAnswer(set, question);
    if (expected !== question.answer) failures.push(`${question.questionId}: expected ${expected}, got ${question.answer}`);
    if (question.options[question.correctIndex] !== expected) failures.push(`${question.questionId}: correctIndex does not point to independently recomputed answer`);
    if (!evidenceIsConsistent(set, question)) failures.push(`${question.questionId}: evidence does not match the plotted classes`);
  });
  return { valid: failures.length === 0, failures } as const;
}
