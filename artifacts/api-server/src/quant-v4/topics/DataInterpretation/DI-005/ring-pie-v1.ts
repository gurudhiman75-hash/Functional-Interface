import { generateDi005FullyVisibleSet } from "./fully-visible-pie-v1";
import type { PieLang } from "./pie-language-v1";

export type Di005RingExamProfile = "BANKING_PRELIMS" | "BANKING_MAINS";

const RING_NOTE = {
  en: "Ring chart with five sectors; every sector shows its percentage.",
  hi: "पाँच भागों वाला वलय चार्ट; हर भाग पर उसका प्रतिशत लिखा है।",
  pa: "ਪੰਜ ਹਿੱਸਿਆਂ ਵਾਲਾ ਛੱਲਾ ਚਾਰਟ; ਹਰ ਹਿੱਸੇ ਉੱਤੇ ਉਸ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਲਿਖਿਆ ਹੈ।",
} as const;

export function generateDi005RingSet(input: { seed: string; examProfile?: Di005RingExamProfile; language?: PieLang }) {
  const examProfile = input.examProfile ?? "BANKING_MAINS";
  const language = input.language ?? "en";
  const base = generateDi005FullyVisibleSet({ seed: input.seed, examProfile: "BANKING_PRELIMS", language, description: RING_NOTE[language] });
  return {
    packageId: "DI-005" as const,
    mode: "RING_DONUT_V1" as const,
    seed: input.seed,
    examProfile,
    language,
    stimulus: base.stimulus,
    questions: base.questions,
  };
}
