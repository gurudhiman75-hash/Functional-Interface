/**
 * Exact Hindi and Punjabi copies for the verbal exam-v2 chapters
 * (Statement & Inference, Statement & Arguments, Cause & Effect,
 * Statement & Conclusion, Statement & Assumption).
 *
 * Their question ids (`SIF-001~unit~form~token`) fix the whole question, so
 * the review copy in another language is the same question rebuilt from the
 * id, never a translation.
 */

import { vxRebuild, type VxChapter } from "../reasoning-v1/shared/verbal-exam-v2/runtime.ts";
import { vxPrintedQuestion } from "../reasoning-v1/shared/verbal-exam-v2/question-studio.ts";
import { SIF_V2_CHAPTER } from "../reasoning-v1/topics/Statement-and-Inference/SIF-001/exam-v2/sif-v2-render.ts";
import { ARG_V2_CHAPTER } from "../reasoning-v1/topics/Statement-and-Arguments/ARG-001/exam-v2/arg-v2-render.ts";
import { CAE_V2_CHAPTER } from "../reasoning-v1/topics/Cause-and-Effect/CAE-001/exam-v2/cae-v2-render.ts";
import { STC_V2_CHAPTER } from "../reasoning-v1/topics/Statement-and-Conclusion/STC-001/exam-v2/stc-v2-render.ts";
import { STA_V2_CHAPTER } from "../reasoning-v1/topics/Statement-and-Assumption/STA-001/exam-v2/sta-v2-render.ts";

const CHAPTERS: readonly VxChapter[] = [SIF_V2_CHAPTER, ARG_V2_CHAPTER, CAE_V2_CHAPTER, STC_V2_CHAPTER, STA_V2_CHAPTER];

function chapterOf(itemId: string): VxChapter | undefined {
  return CHAPTERS.find((chapter) => itemId.startsWith(`${chapter.chapterId}~`));
}

export function isVerbalExamV2ItemId(itemId: string): boolean {
  return chapterOf(itemId.trim()) !== undefined;
}

/** The question in the requested language, or an error if the id does not rebuild. */
export function replayVerbalExamV2Question(itemId: string, cpId: string, language: "en" | "hi" | "pa") {
  const id = itemId.trim();
  const chapter = chapterOf(id);
  const rebuilt = chapter ? vxRebuild(chapter, id) : null;
  if (!rebuilt) throw new Error("NATIVE_LOCALIZATION_SOURCE_IDENTITY_MISSING");
  if (rebuilt.built.cp !== cpId) throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  const { stem, explanation, options, correctIndex } = vxPrintedQuestion(rebuilt.built, language);
  return { stem: stem.trim(), explanation: explanation.trim(), options: options.map((option) => option.trim()), correctIndex };
}
