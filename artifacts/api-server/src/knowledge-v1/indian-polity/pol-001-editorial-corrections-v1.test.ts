import { describe, expect, it } from "vitest";
import {
  POL_001_QUESTION_STUDIO_CORPUS_V1,
  knowledgeV1Pol001QuestionStudioAdapterV1,
} from "../../question-studio/engines/knowledge-v1-pol001-adapter-v1";
import { generatePolCp001Cp027LocalizedReviewV1 } from "./localization-v1/pol-localization-generator-v1";
import { POL_001_EDITORIAL_CORRECTIONS_V1 } from "./pol-001-editorial-corrections-v1";

const correctedIds = Object.keys(POL_001_EDITORIAL_CORRECTIONS_V1);
const english = new Map(POL_001_QUESTION_STUDIO_CORPUS_V1.map((q) => [q.questionId, q]));

/** Expected English answers for the questions that used to have more than one correct option. */
const singleAnswer: Readonly<Record<string, RegExp>> = {
  "POL-CP001-V1-007": /Governor-General of India/,
  "POL-CP004-V3-014": /^Citizens only$/,
  "POL-CP006-V3-011": /^Election of the President/,
  "POL-CP006-V3-012": /^Extent of executive power/,
  "POL-CP006-V3-013": /Supreme Court and High Court/,
  "POL-CP006-V3-014": /^Distribution of legislative powers/,
  "POL-CP007-V7-010": /nominated member of the Rajya Sabha/i,
  "POL-CP007-V7-027": /citizen of India/i,
  "POL-CP007-V7-051": /Court Martial/,
  "POL-CP007-V7-052": /^All cases/,
  "POL-CP007-V7-057": /^Respite$/,
  "POL-CP008-V7-028": /Elected and nominated members of both Houses/,
  "POL-CP008-V7-033": /^35 years$/,
  "POL-CP008-V7-034": /^Rajya Sabha$/,
  "POL-CP008-V7-035": /citizen of India/i,
};

describe("POL-001 editorial corrections V1", () => {
  it("targets only existing questions", () => {
    expect(correctedIds).toHaveLength(180);
    for (const id of correctedIds) expect(english.has(id), id).toBe(true);
  });

  it("keeps the intended answer at the unchanged correct index", () => {
    for (const [id, answer] of Object.entries(singleAnswer)) {
      const q = english.get(id)!;
      expect(q.options[q.correctIndex], id).toMatch(answer);
    }
    expect(english.get("POL-CP007-V7-057")!.explanation).toMatch(/^Respite/);
  });

  for (const locale of ["en", "hi", "pa"] as const) {
    it(`serves corrected, well-formed options in ${locale}`, () => {
      const byId = new Map(
        generatePolCp001Cp027LocalizedReviewV1(locale).map((q) => [q.localizationV1.englishQuestionId, q]),
      );
      for (const id of correctedIds) {
        const q = byId.get(id)!;
        const correction = POL_001_EDITORIAL_CORRECTIONS_V1[id]![locale];
        expect(q.options, id).toEqual(correction.options);
        expect(new Set(q.options).size, id).toBe(4);
        expect(q.correctIndex, id).toBe(english.get(id)!.correctIndex);
        expect(q.canonicalAnswer, id).toBe(q.options[q.correctIndex]);

        // An Article or Schedule answer must sit among options of the same kind.
        for (const kind of [/^(Article|अनुच्छेद|ਅਨੁਛੇਦ) \d+[A-Z]*(\(\d+\))?$/u, /(Schedule|अनुसूची|ਅਨੁਸੂਚੀ)$/u]) {
          const matches = q.options.filter((option) => kind.test(option)).length;
          expect([0, 4], `${id}: ${q.options.join(" | ")}`).toContain(matches);
        }
        // Yes/No answers need the opposite choice on offer.
        const yesNo = { en: ["Yes", "No"], hi: ["हाँ", "नहीं"], pa: ["ਹਾਂ", "ਨਹੀਂ"] }[locale];
        if (yesNo.includes(q.canonicalAnswer)) expect(q.options, id).toEqual(expect.arrayContaining(yesNo));
      }
    });
  }

  it("reaches the Question Studio and Learn surface in every language", async () => {
    for (const language of ["en", "hi", "pa"] as const) {
      const { questions } = await knowledgeV1Pol001QuestionStudioAdapterV1.generate({
        packageId: "POL-001",
        canonicalProblemId: "POL-CP-009",
        language,
        count: 50,
        seed: "pol-001-editorial-corrections",
      });
      const corrected = (questions as Array<{ sourceQuestionId: string; options: string[] }>).filter((q) =>
        correctedIds.includes(q.sourceQuestionId),
      );
      expect(corrected.length).toBeGreaterThan(0);
      for (const q of corrected) {
        expect(q.options).toEqual(POL_001_EDITORIAL_CORRECTIONS_V1[q.sourceQuestionId]![language].options);
      }
    }
  });
});
