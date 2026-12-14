import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { teachingIssues } from "./shared/teaching-quality";
import type { ProbabilityQuestion } from "./shared/types";

export function auditTeachingQuality(
  packageId: string,
  questions: readonly ProbabilityQuestion[],
) {
  const failures: string[] = [];
  if (!questions.length) throw new Error("Empty question set");
  for (const q of questions) {
    const source = q.explanation.lines;
    const failed = q.validation.checks
      .filter((check) => check.blocker && !check.passed)
      .map((check) => check.name);
    const issues = teachingIssues(source, q.answer);
    if (
      !q.validation.valid ||
      !q.independentVerification.matched ||
      failed.length ||
      issues.length
    ) {
      failures.push(
        [
          q.questionLanguageId,
          "en",
          ...failed,
          ...issues,
          ...(!q.independentVerification.matched ? ["verification"] : []),
        ].join(" "),
      );
      continue;
    }
    for (const language of ["hi", "pa"] as const) {
      try {
        const view = renderProbabilityNativePreview(q, language).presentation;
        const problems = teachingIssues(
          view.explanation.lines,
          q.answer,
          language,
          source,
        );
        if (problems.length)
          failures.push(
            [q.questionLanguageId, language, ...problems].join(" "),
          );
      } catch (error) {
        failures.push(
          [q.questionLanguageId, language, String(error)].join(" "),
        );
      }
    }
  }
  if (failures.length) throw new Error(failures.join("\n"));
  return {
    packageId,
    questions: questions.length,
    languageViews: questions.length * 3,
    failures: 0,
  };
}
