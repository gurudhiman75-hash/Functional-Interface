// RNK-001 exam layer v1: one entry point for every frozen question type (RNK-QL-001..042).
//
// The frozen runtimes still pick the numbers, names and answer. This layer reads the frozen
// instance, works the answer out again on its own, and writes the question, options and
// explanation in English, Hindi or Punjabi. It is used only when its own answer matches the
// frozen correct option; otherwise it throws and the caller tries another instance.
import type { Built } from "./built";
import { solveCp001To003 } from "./cp001-003";
import { solveCp004 } from "./cp004";
import { solveCp005 } from "./cp005";
import { solveCp006 } from "./cp006";
import { solveCp007 } from "./cp007";
import { Frame, detectFrame } from "./frames";
import { keyFromLabel, renderKey } from "./keys";
import { answerLine, type Lang, type R } from "./lang";

export type { Lang } from "./lang";

export interface RnkExamQuestion {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  /** Explanation steps; the last one is the answer line. */
  readonly steps: readonly string[];
  readonly explanation: string;
}

function labelOf(option: unknown): string {
  if (option && typeof option === "object") {
    const o = option as Record<string, unknown>;
    return String(o.label ?? o.text ?? o.value ?? "");
  }
  return String(option);
}

function frozenCorrectIndex(src: R, labels: readonly string[]): number {
  for (const k of ["correctIndex", "answerIndex"]) {
    const v = Number(src[k]);
    if (Number.isInteger(v) && v >= 0 && v < labels.length) return v;
  }
  const i = labels.indexOf(String(src.answer));
  if (i >= 0) return i;
  throw new Error("RNK exam layer: the frozen question has no correct option");
}

function build(qlNumber: number, src: R, lang: Lang): Built {
  if (qlNumber <= 26) {
    const labels = (src.options as unknown[]).map(labelOf);
    const frame = new Frame(detectFrame(String(src.stem)), lang);
    const optionKeys = labels.map(keyFromLabel);
    const solved = solveCp001To003(src, lang);
    return {
      stem: solved.stem,
      options: optionKeys.map((k) => renderKey(k, lang, frame)),
      optionKeys,
      key: solved.key,
      steps: solved.steps,
    };
  }
  if (qlNumber <= 35) return solveCp004(src, lang);
  if (qlNumber <= 38) return solveCp005(src, lang);
  if (qlNumber <= 41) return solveCp006(src, lang);
  if (qlNumber === 42) return solveCp007(src, lang);
  throw new Error(`RNK exam layer: no writer for question type ${qlNumber}`);
}

export function applyRnkExamV1(qlId: string, src: R, lang: Lang): RnkExamQuestion {
  const qlNumber = Number(qlId.slice("RNK-QL-".length));
  const labels = (src.options as unknown[]).map(labelOf);
  const frozen = frozenCorrectIndex(src, labels);
  const b = build(qlNumber, src, lang);
  if (b.options.length !== labels.length) throw new Error(`${qlId}: option count changed`);
  if (new Set(b.optionKeys).size !== b.optionKeys.length) throw new Error(`${qlId}: two options mean the same thing`);
  if (new Set(b.options).size !== b.options.length) throw new Error(`${qlId}: two options read the same`);
  const mine = b.optionKeys.indexOf(b.key);
  if (mine < 0) throw new Error(`${qlId}: the worked answer is not among the options`);
  if (mine !== frozen) throw new Error(`${qlId}: the worked answer differs from the frozen answer`);
  const steps = [...b.steps, answerLine(lang, b.options[mine]!)];
  return { stem: b.stem, options: b.options, correctIndex: mine, steps, explanation: steps.join("\n") };
}
