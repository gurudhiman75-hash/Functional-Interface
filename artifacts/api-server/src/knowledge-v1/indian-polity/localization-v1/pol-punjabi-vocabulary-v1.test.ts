import { describe, expect, it } from "vitest";
import { generatePolCp001Cp027LocalizedReviewV1 } from "./pol-localization-generator-v1";
import { applyPolPunjabiVocabularyV1, POL_PUNJABI_VOCABULARY_RETIRED_V1 } from "./pol-punjabi-vocabulary-v1";

describe("POL-001 Punjabi vocabulary V1", () => {
  const english = generatePolCp001Cp027LocalizedReviewV1("en");
  const punjabi = generatePolCp001Cp027LocalizedReviewV1("pa");

  it("leaves no retired word in any Punjabi question", () => {
    for (const q of punjabi) {
      for (const text of [q.stem, ...q.options, q.explanation]) {
        expect(applyPolPunjabiVocabularyV1(text), q.questionId).toBe(text);
      }
    }
    expect(POL_PUNJABI_VOCABULARY_RETIRED_V1).toContain("ਮਹਾਭਿਯੋਗ");
  });

  it("keeps four different options and the same correct answer position", () => {
    punjabi.forEach((q, index) => {
      expect(new Set(q.options).size, q.questionId).toBe(4);
      expect(q.correctIndex, q.questionId).toBe(english[index]!.correctIndex);
      expect(q.canonicalAnswer, q.questionId).toBe(q.options[q.correctIndex]);
    });
  });

  it("changes whole words only and keeps grammar in phrases", () => {
    expect(applyPolPunjabiVocabularyV1("ਵੱਡਾ ਦੰਡ ਲਾਇਆ ਜਾਂਦਾ ਹੈ")).toBe("ਵੱਡੀ ਸਜ਼ਾ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ");
    expect(applyPolPunjabiVocabularyV1("ਨੀਤੀ ਆਯੋਗ")).toBe("ਨੀਤੀ ਆਯੋਗ");
    expect(applyPolPunjabiVocabularyV1("ਵੈਧਤਾ")).toBe("ਵੈਧਤਾ");
  });
});
