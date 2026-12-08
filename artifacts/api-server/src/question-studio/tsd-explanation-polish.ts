/**
 * Text-only tidy-up for Time, Speed & Distance explanation lines. It never changes
 * a number or a formula: it removes decorative labels, repeated answer lines and
 * bare-answer closers, and fixes Hindi/Punjabi full stops and stray English units.
 */
type Lang = "en" | "hi" | "pa";

const DECOR = /^(?:📌|⚡|✅|⚠️)\s*(?:Main Rule|Exam Speed Trick)?:?\s*/u;
const ANSWER_LEAD: Record<Lang, RegExp> = {
  en: /^(?:Answer|Therefore, the required answer is)\b/u,
  hi: /^(?:उत्तर|अतः|इसलिए)/u,
  pa: /^(?:ਉੱਤਰ|ਜਵਾਬ|ਇਸ ਲਈ|ਇਸ ਕਰਕੇ)/u,
};
const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };
const HOUR: Record<Lang, string> = { en: "h", hi: "घंटे", pa: "ਘੰਟੇ" };

function normalizeAnswer(text: string): string {
  return text.replace(/[\s.।]+$/u, "").replace(/\s+/gu, " ").trim();
}

export function polishTsdExplanationLines(
  input: readonly string[],
  language: Lang,
  answerText: string,
): string[] {
  let lines = input.map((line) => line.replace(DECOR, "").trim()).filter(Boolean);

  if (language !== "en") {
    lines = lines.map((line) =>
      line
        .replace(/(\d)\s*h(?=[\s.,।]|$)/gu, `$1 ${HOUR[language]}`)
        .replace(/([^\d\s.।])\.\s*$/u, `$1${STOP[language]}`)
        .replace(/(\d)\.\s*$/u, `$1${STOP[language]}`),
    );
  }

  const answer = normalizeAnswer(answerText);
  const isBareAnswer = (line: string) => normalizeAnswer(line) === answer;
  const isAnswerLine = (line: string) => ANSWER_LEAD[language].test(line);

  // keep only the last answer-style sentence; drop bare-answer closers
  const lastAnswerIdx = lines.map(isAnswerLine).lastIndexOf(true);
  lines = lines.filter((line, index) => {
    if (isBareAnswer(line)) return false;
    if (isAnswerLine(line) && index !== lastAnswerIdx) return false;
    return true;
  });

  const seen = new Set<string>();
  lines = lines.filter((line) => (seen.has(line) ? false : (seen.add(line), true)));

  if (!lines.some((line) => line.includes(answer))) {
    const lead = language === "en" ? "Answer: " : language === "hi" ? "उत्तर: " : "ਉੱਤਰ: ";
    lines.push(`${lead}${answer}${STOP[language]}`);
  }
  return lines;
}
