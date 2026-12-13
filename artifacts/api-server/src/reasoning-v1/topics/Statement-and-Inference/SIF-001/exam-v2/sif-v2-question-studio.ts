/** Question Studio source for SIF-001: the exam-v2 runtime. */

import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { vxStudioBatch, type VxStudioChapter } from "../../../../shared/verbal-exam-v2/question-studio.ts";
import { SIF_V2_CHAPTER, SIF_V2_CP_IDS, SIF_V2_CP_TITLES, SIF_V2_FORMS } from "./sif-v2-render.ts";

export const SIF_001_EXAM_V2_AUTHORITY = "SIF_001_EXAM_V2" as const;

/** The old banking three-inference profile now maps to the three-inference form. */
const SIF_BANKING_THREE_INFERENCE_SELECTOR = "SIF-BANKING-3I";

export function sifExamV2Studio(packageId: string): VxStudioChapter {
  return {
    chapter: SIF_V2_CHAPTER,
    packageId,
    subject: "Reasoning",
    topic: "Statement & Inference",
    subtopic: "Statement and Inference",
    integrationAuthority: SIF_001_EXAM_V2_AUTHORITY,
    cpTitles: SIF_V2_CP_TITLES,
    resolveSelector(selector) {
      if (selector === packageId.toUpperCase() || selector === "SIF-001") return "ALL";
      return (SIF_V2_CP_IDS as readonly string[]).includes(selector) ? selector : undefined;
    },
    resolveForm(selector) {
      if (selector === SIF_BANKING_THREE_INFERENCE_SELECTOR) return { formId: "SIF_THREE_BANK", profile: "BANKING" };
      const form = SIF_V2_FORMS.find((entry) => entry.id === selector);
      return form ? { formId: form.id } : undefined;
    },
  };
}

export function generateSifExamV2Batch(packageId: string, request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  return vxStudioBatch(sifExamV2Studio(packageId), request);
}
