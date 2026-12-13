/** Question Studio source for ARG-001: the exam-v2 runtime. */

import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "../../../../../question-studio/engine-types.ts";
import { vxStudioBatch, type VxStudioChapter } from "../../../../shared/verbal-exam-v2/question-studio.ts";
import { ARG_V2_CHAPTER, ARG_V2_FORMS, ARG_V2_QL_IDS, ARG_V2_QL_TITLES } from "./arg-v2-render.ts";

export const ARG_001_EXAM_V2_AUTHORITY = "ARG_001_EXAM_V2" as const;

/** Older exam-profile names still select the matching form. */
const PROFILE_FORMS: Record<string, { formId: string; profile: "SSC" | "BANKING" }> = {
  SSC_RECENT_2X4: { formId: "ARG_TWO_SSC", profile: "SSC" },
  BANKING_CLASSIC_2X5: { formId: "ARG_TWO_BANK", profile: "BANKING" },
  BANKING_COMBO_3X5: { formId: "ARG_THREE_BANK", profile: "BANKING" },
  BANKING_COMBO_4X5: { formId: "ARG_THREE_BANK", profile: "BANKING" },
};

export const ARG_EXAM_V2_STUDIO: VxStudioChapter = {
  chapter: ARG_V2_CHAPTER,
  packageId: "ARG-001",
  subject: "Reasoning",
  topic: "Statement & Arguments",
  subtopic: "Statement & Arguments",
  integrationAuthority: ARG_001_EXAM_V2_AUTHORITY,
  cpTitles: ARG_V2_QL_TITLES,
  resolveSelector(selector) {
    if (selector === "ARG-001" || selector.startsWith("ARG-CP-")) return "ALL";
    return (ARG_V2_QL_IDS as readonly string[]).includes(selector) ? selector : undefined;
  },
  resolveForm(selector) {
    const legacy = PROFILE_FORMS[selector.replace(/[\s-]+/gu, "_")];
    if (legacy) return legacy;
    const form = ARG_V2_FORMS.find((entry) => entry.id === selector);
    return form ? { formId: form.id } : undefined;
  },
  itemFields: (built) => ({ qlId: built.cp }),
};

export function generateArgExamV2Batch(request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  return vxStudioBatch(ARG_EXAM_V2_STUDIO, request);
}
