import { buildGroupedTable } from "../grouped-data-v1";
import type { Di009ExamProfile, Di009Language, Di009Stimulus } from "./types";

export const INSTRUCTION_BY_LANGUAGE: Readonly<Record<Di009Language, string>> = {
  en: "Study the histogram and answer the questions that follow.",
  hi: "हिस्टोग्राम का अध्ययन कीजिए और नीचे दिए गए प्रश्नों के उत्तर दीजिए।",
  pa: "ਹਿਸਟੋਗ੍ਰਾਮ ਨੂੰ ਧਿਆਨ ਨਾਲ ਵੇਖੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

/**
 * The seed and profile fix the context, classes and frequencies. The language
 * only chooses the words, so every language shows the same histogram.
 */
export function buildDi009Stimulus(seed: string, profile: Di009ExamProfile, language: Di009Language = "en"): Di009Stimulus {
  const table = buildGroupedTable(seed, profile === "SSC_CGL_TIER_II" ? "TIER_II" : "TIER_I");
  const words = table.context.words[language];
  return {
    kind: "HISTOGRAM",
    contextId: table.context.id,
    language,
    title: words.title,
    description: words.description,
    instruction: INSTRUCTION_BY_LANGUAGE[language],
    bins: table.classes.map((item) => ({ ...item })),
    classWidth: table.classWidth,
    shape: table.shape,
    xAxisLabel: words.xAxisLabel,
    yAxisLabel: words.yAxisLabel,
    unit: words.unit,
  };
}
