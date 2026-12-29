import rawAdditions from "./geo-exam-additions-v1.json";

/**
 * Indian Geography exam additions (29 Dec 2026).
 *
 * Gaps found by comparing the topic packages with 2026 SSC, railway and Punjab papers. Each
 * question joins the package, checkpoint and QL it belongs to, after that package's frozen
 * questions, so no earlier ID or text changes. Facts are standard textbook facts written by
 * the editor, except Shekha Jheel, which was checked against the April 2026 announcement.
 */
type Surface = Readonly<{ stem: string; options: readonly string[]; explanation: string }>;
type Addition = Readonly<{
  questionId: string;
  packageId: string;
  cpId: string;
  qlId: string;
  qlName: string;
  difficulty: "Easy" | "Medium" | "Hard";
  correctIndex: number;
  locales: Readonly<Record<"en" | "hi" | "pa", Surface>>;
}>;

export const GEO_EXAM_ADDITION_SOURCE_ID_V1 = "GEO-EDITORIAL-EXAM-ADDITION-2026-12" as const;
export const GEO_EXAM_ADDITIONS_V1 = Object.freeze(rawAdditions as unknown as Addition[]);

const byId = new Map(GEO_EXAM_ADDITIONS_V1.map((addition) => [addition.questionId, addition]));

export function geoExamAdditionsV1(packageId: string) {
  return GEO_EXAM_ADDITIONS_V1.filter((addition) => addition.packageId === packageId).map((addition) => {
    const { stem, options, explanation } = addition.locales.en;
    return Object.freeze({
      questionId: addition.questionId,
      cpId: addition.cpId,
      qlId: addition.qlId,
      qlName: addition.qlName,
      difficulty: addition.difficulty,
      stem,
      options: Object.freeze([...options]) as readonly string[],
      correctIndex: addition.correctIndex,
      canonicalAnswer: options[addition.correctIndex]!,
      explanation,
      sourceIds: Object.freeze([GEO_EXAM_ADDITION_SOURCE_ID_V1]) as readonly string[],
      sourceFactIds: Object.freeze([addition.questionId.toLowerCase()]) as readonly string[],
      reviewOnly: true as const,
      runtimeRegistered: false as const,
    });
  });
}

/** Text of an exam addition in the asked language, or null for every other question. */
export function localizeGeoExamAdditionV1(questionId: string, language: "en" | "hi" | "pa") {
  const addition = byId.get(questionId);
  if (!addition) return null;
  const { stem, options, explanation } = addition.locales[language];
  return Object.freeze({
    stem,
    options: Object.freeze([...options]),
    canonicalAnswer: options[addition.correctIndex]!,
    explanation,
  });
}
