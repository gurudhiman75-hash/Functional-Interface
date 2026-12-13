/** Question Studio source for STC-001: the exam-v2 runtime. */

import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { vxStudioBatch, type VxStudioChapter } from "../../../../shared/verbal-exam-v2/question-studio.ts";
import { STC_V2_CHAPTER, STC_V2_CHECKPOINTS, STC_V2_FORMS, STC_V2_QL_IDS, STC_V2_QL_TITLES } from "./stc-v2-render.ts";

export const STC_001_EXAM_V2_AUTHORITY = "STC_001_EXAM_V2" as const;

/** Older exam-profile names still select the matching form. */
const PROFILE_FORMS: Record<string, { formId: string; profile: "SSC" | "BANKING" }> = {
  SSC_2X4: { formId: "STC_TWO_SSC", profile: "SSC" },
  PUNJAB_2X4: { formId: "STC_TWO_SSC", profile: "SSC" },
  SSC_3X4: { formId: "STC_THREE_SSC", profile: "SSC" },
  BANK_2X5: { formId: "STC_TWO_BANK", profile: "BANKING" },
  BANKING_2X5: { formId: "STC_TWO_BANK", profile: "BANKING" },
  BANK_3X5: { formId: "STC_THREE_BANK", profile: "BANKING" },
  BANKING_3X5: { formId: "STC_THREE_BANK", profile: "BANKING" },
};

export function stcExamV2Studio(packageId: string): VxStudioChapter {
  return {
    chapter: STC_V2_CHAPTER,
    packageId,
    subject: "Reasoning Ability",
    topic: "Reasoning",
    subtopic: "Statement & Conclusion",
    integrationAuthority: STC_001_EXAM_V2_AUTHORITY,
    cpTitles: STC_V2_QL_TITLES,
    resolveSelector(selector) {
      if (selector === packageId.toUpperCase() || selector === "STC-001") return "ALL";
      const group = STC_V2_CHECKPOINTS[selector];
      if (group) return group;
      return (STC_V2_QL_IDS as readonly string[]).includes(selector) ? selector : undefined;
    },
    resolveForm(selector) {
      const legacy = PROFILE_FORMS[selector.replace(/[\s-]+/gu, "_")];
      if (legacy) return legacy;
      const form = STC_V2_FORMS.find((entry) => entry.id === selector);
      return form ? { formId: form.id } : undefined;
    },
    itemFields: (built) => ({
      qlId: built.cp,
      chapterId: "STC-001",
      legacyCheckpointId: Object.entries(STC_V2_CHECKPOINTS).find(([, qls]) => (qls as readonly string[]).includes(built.cp))?.[0],
    }),
  };
}

export function generateStcExamV2Batch(packageId: string, request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  return vxStudioBatch(stcExamV2Studio(packageId), request);
}
