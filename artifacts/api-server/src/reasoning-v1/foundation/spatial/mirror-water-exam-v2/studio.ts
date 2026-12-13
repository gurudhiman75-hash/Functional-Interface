// Puts a Mirror and Water Images exam item into the Spatial Question Studio
// question envelope. The envelope (QL name, lifecycle, release and
// localization authority) comes from the existing production layer, so only
// the learner content changes.
import { renderSpatialSceneToSvg } from "../svg-renderer";
import type { ExamLanguage } from "./text";
import type { MirrorWaterExamItem } from "./generator";

function hash32(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

const LETTERS = ["A", "B", "C", "D"] as const;

interface EnvelopeFields {
  qlId: string;
  language: string;
  generationSeed: string;
  mode: string;
  stem: string;
  stimulusSvgs: string[];
  optionSvgs: string[];
  correctIndex: 0 | 1 | 2 | 3;
  answer: "A" | "B" | "C" | "D";
  explanation: { observation: string; rule: string; application: string; check: string };
  questionId: string;
  canonicalItemId: string;
  questionLanguageId: string;
  contentFingerprint: string;
}

export function applyMirrorWaterExamItemV2<T extends EnvelopeFields>(envelope: T, item: MirrorWaterExamItem): T {
  const language = (envelope.language === "hi" || envelope.language === "pa" ? envelope.language : "en") as ExamLanguage;
  const stimulusSvgs = item.stimulusScenes.map(renderSpatialSceneToSvg);
  const optionSvgs = item.optionScenes.map(renderSpatialSceneToSvg);
  // Language-independent identity: the same picture and answer in every language.
  const fingerprint = `spa-${hash32(JSON.stringify({
    qlId: item.qlId,
    authority: "MIR-WAT-EXAM-V2",
    stem: item.text.en.stem,
    stimulusSvgs,
    optionSvgs,
    correctIndex: item.correctIndex,
  })).toString(16).padStart(8, "0")}`;
  const canonicalItemId = `${item.qlId}:${fingerprint}`;
  const text = item.text[language];
  return {
    ...envelope,
    generationSeed: item.generationSeed,
    mode: item.mode,
    stem: text.stem,
    stimulusSvgs,
    optionSvgs,
    correctIndex: item.correctIndex,
    answer: LETTERS[item.correctIndex],
    explanation: { ...text.explanation },
    questionId: language === "en" ? canonicalItemId : `${canonicalItemId}:${language}:question-studio`,
    canonicalItemId,
    questionLanguageId: language === "en" ? `${item.qlId}:EN:${fingerprint}` : `${canonicalItemId}:${language.toUpperCase()}`,
    contentFingerprint: fingerprint,
  };
}
