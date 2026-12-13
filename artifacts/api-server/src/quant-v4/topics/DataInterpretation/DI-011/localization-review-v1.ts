/**
 * DI-011 localisation. Hindi and Punjabi text is authored separately inside each
 * layout module (pie-table, bar-line, bar-table, line-table, two-table); this
 * helper only swaps the language-specific text into the set. Numbers, option
 * order and the correct index are shared, so all three languages test the same thing.
 */
import type { Di011QuestionSet } from "./types";

export type Di011Locale = "hi-IN" | "pa-IN";

export function localizeDi011Set(set: Di011QuestionSet, locale: Di011Locale): Di011QuestionSet {
  const lang = locale === "hi-IN" ? "hi" : "pa";
  return {
    ...set,
    stimulus: set.stimuli[lang],
    questions: set.questions.map((question) => {
      const text = question.localized[lang];
      return { ...question, stem: text.stem, options: [...text.options], answer: text.answer, explanation: text.explanation };
    }),
  };
}
