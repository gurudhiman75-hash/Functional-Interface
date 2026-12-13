import { buildGroupedTable, classMark, type GroupedLang } from "../grouped-data-v1";
import type { Di010ExamProfile, Di010Language, Di010Stimulus } from "./types";

export const DI010_INSTRUCTION_BY_LANGUAGE: Readonly<Record<Di010Language, string>> = {
  en: "Study the frequency polygon and answer the questions that follow.",
  hi: "आवृत्ति बहुभुज का अध्ययन कीजिए और नीचे दिए गए प्रश्नों के उत्तर दीजिए।",
  pa: "ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ ਨੂੰ ਧਿਆਨ ਨਾਲ ਵੇਖੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

/** One line under the title, written natively from the context's own words. */
export function di010Description(measure: string, language: GroupedLang) {
  if (language === "en") return `Frequency polygon of the ${measure}. Each point is plotted above the class mark of its class.`;
  if (language === "hi") return `${measure} का आवृत्ति बहुभुज। हर बिंदु अपने वर्ग के वर्ग-चिह्न के ऊपर अंकित है।`;
  return `${measure} ਦਾ ਬਾਰੰਬਾਰਤਾ ਬਹੁਭੁਜ। ਹਰ ਬਿੰਦੂ ਆਪਣੇ ਵਰਗ ਦੇ ਵਰਗ-ਚਿੰਨ੍ਹ ਦੇ ਉੱਤੇ ਅੰਕਿਤ ਹੈ।`;
}

/**
 * The seed and profile fix the context, classes and frequencies. The language
 * only chooses the words, so every language shows the same polygon. DI-010 uses
 * its own salt, so it does not repeat the histogram tables of DI-009.
 */
export function buildDi010Stimulus(seed: string, examProfile: Di010ExamProfile, language: Di010Language = "en"): Di010Stimulus {
  const table = buildGroupedTable(`${seed}:DI-010`, examProfile === "SSC_CGL_TIER_II" ? "TIER_II" : "TIER_I");
  const words = table.context.words[language];
  return {
    kind: "FREQUENCY_POLYGON",
    contextId: table.context.id,
    language,
    title: words.title,
    description: di010Description(words.measure, language),
    instruction: DI010_INSTRUCTION_BY_LANGUAGE[language],
    classes: table.classes.map((item) => ({ ...item, classMark: classMark(item) })),
    classWidth: table.classWidth,
    shape: table.shape,
    xAxisLabel: words.xAxisLabel,
    yAxisLabel: words.yAxisLabel,
    unit: words.unit,
  };
}
