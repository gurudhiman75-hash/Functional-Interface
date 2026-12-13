/** Question Studio source for STA-001: the exam-v2 runtime. */

import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { vxStudioBatch, type VxStudioChapter } from "../../../../shared/verbal-exam-v2/question-studio.ts";
import { STA_V2_CHAPTER, STA_V2_CHECKPOINTS, STA_V2_FORMS, STA_V2_QL_IDS, STA_V2_QL_TITLES } from "./sta-v2-render.ts";

export const STA_001_EXAM_V2_AUTHORITY = "STA_001_EXAM_V2" as const;

/** Older exam-profile names still select the matching form. */
const PROFILE_FORMS: Record<string, { formId: string; profile: "SSC" | "BANKING" }> = {
  SSC_2X4: { formId: "STA_TWO_SSC", profile: "SSC" },
  PUNJAB_2X4: { formId: "STA_TWO_SSC", profile: "SSC" },
  SSC_3X4: { formId: "STA_THREE_SSC", profile: "SSC" },
  PUNJAB_3X4: { formId: "STA_THREE_SSC", profile: "SSC" },
  BANK_2X5: { formId: "STA_TWO_BANK", profile: "BANKING" },
  BANK_3X5: { formId: "STA_THREE_BANK", profile: "BANKING" },
  BANK_4X5: { formId: "STA_FOUR_BANK", profile: "BANKING" },
  BANK_5X5: { formId: "STA_FOUR_BANK", profile: "BANKING" },
  BANK_3X5_NEGATIVE: { formId: "STA_THREE_NOT_BANK", profile: "BANKING" },
};

export function staExamV2Studio(packageId: string): VxStudioChapter {
  return {
    chapter: STA_V2_CHAPTER,
    packageId,
    subject: "Reasoning Ability",
    topic: "Reasoning",
    subtopic: "Statement & Assumption",
    integrationAuthority: STA_001_EXAM_V2_AUTHORITY,
    cpTitles: STA_V2_QL_TITLES,
    resolveSelector(selector) {
      if (selector === packageId.toUpperCase() || selector === "STA-001") return "ALL";
      const group = STA_V2_CHECKPOINTS[selector];
      if (group) return group;
      return (STA_V2_QL_IDS as readonly string[]).includes(selector) ? selector : undefined;
    },
    resolveForm(selector) {
      const legacy = PROFILE_FORMS[selector.replace(/[\s-]+/gu, "_")];
      if (legacy) return legacy;
      const form = STA_V2_FORMS.find((entry) => entry.id === selector);
      return form ? { formId: form.id } : undefined;
    },
    itemFields: (built) => ({
      qlId: built.cp,
      chapterId: "STA-001",
      legacyCheckpointId: Object.entries(STA_V2_CHECKPOINTS).find(([, qls]) => (qls as readonly string[]).includes(built.cp))?.[0],
    }),
  };
}

export function generateStaExamV2Batch(packageId: string, request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  return vxStudioBatch(staExamV2Studio(packageId), request);
}
