import rawAdditions from "./pol-001-exam-additions-v1.json";
import type { PolLocaleV1, PolLocalizedQuestionV1 } from "./localization-v1/pol-localization-types-v1";

/**
 * POL-001 exam additions (29 Dec 2026).
 *
 * Questions added after comparing the chapter with 2026 SSC, railway and Punjab papers.
 * They are appended after the original 2,087 questions, so no earlier ID or text changes.
 * POL-CP-028 is a new checkpoint for the criminal laws in force since 1 July 2024
 * (QL-001 overview, QL-002 BNS, QL-003 BNSS, QL-004 BSA).
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;

export type PolExamAdditionV1 = Readonly<{
  questionId: string;
  cpId: string;
  qlId: string;
  difficulty: "Easy" | "Medium" | "Hard";
  correctIndex: number;
  sourceIds: readonly string[];
  en: Surface;
  hi: Surface;
  pa: Surface;
}>;

export const POL_001_EXAM_ADDITION_SOURCES_V1: Readonly<Record<string, string>> = {
  "LEGISLATIVE-DEPT-CONSTITUTION-2026": "Constitution of India, Legislative Department",
  "INDIACODE-BNS-2023": "Bharatiya Nyaya Sanhita, 2023 (Act 45 of 2023)",
  "INDIACODE-BNSS-2023": "Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)",
  "INDIACODE-BSA-2023": "Bharatiya Sakshya Adhiniyam, 2023 (Act 47 of 2023)",
  "DM-ACT-2005": "Disaster Management Act, 2005",
  "LAW-COMMISSION-OF-INDIA": "Law Commission of India",
  "NITI-AAYOG-RESOLUTION-2015": "Cabinet Secretariat resolution of 1 January 2015 on NITI Aayog",
};

export const POL_001_EXAM_ADDITIONS_V1 = Object.freeze(
  rawAdditions as unknown as PolExamAdditionV1[],
);

export function localizePolExamAdditionsV1(locale: PolLocaleV1): PolLocalizedQuestionV1[] {
  return POL_001_EXAM_ADDITIONS_V1.map((addition) => {
    const surface = addition[locale];
    return {
      questionId: locale === "en" ? addition.questionId : `${addition.questionId}-${locale.toUpperCase()}`,
      chapterId: "POL-001",
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlId,
      difficulty: addition.difficulty,
      stem: surface.stem,
      options: [...surface.options],
      correctIndex: addition.correctIndex,
      canonicalAnswer: surface.options[addition.correctIndex]!,
      explanation: surface.explanation,
      sourceIds: [...addition.sourceIds],
      sourceFactIds: [addition.questionId.toLowerCase()],
      reviewOnly: true,
      runtimeRegistered: false,
      locale,
      localizationV1: {
        version: "POL-LOCALIZATION-V1",
        englishQuestionId: addition.questionId,
        semanticInvariant: true,
        cpInvariant: true,
        qlInvariant: true,
        difficultyInvariant: true,
        sourceInvariant: true,
        optionOrderInvariant: true,
        correctIndexInvariant: true,
        reviewOnly: true,
      },
    };
  });
}
