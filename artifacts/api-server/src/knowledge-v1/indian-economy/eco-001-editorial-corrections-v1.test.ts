import { applyEcoHindiWordingV1 } from "./localization-v1/eco-hindi-wording-v1";
import { describe, expect, it } from "vitest";
import {
  ECO_001_QUESTION_STUDIO_CORPUS_V1,
  knowledgeV1Eco001QuestionStudioAdapterV1,
} from "../../question-studio/engines/knowledge-v1-eco001-adapter-v1";
import { ECO_001_ADDED_TOPIC_SOURCE_IDS_V1 } from "./eco-001-added-topics-v1";
import { ECO_001_EXAM_ADDITIONS_V1 } from "./eco-001-exam-additions-v1";
import { ECO_001_EDITORIAL_CORRECTIONS_V1 } from "./eco-001-editorial-corrections-v1";
import { generateEcoCp001Cp028LocalizedReviewV1 } from "./localization-v1/eco-localization-generator-v1";
import { applyEcoPunjabiVocabularyV1 } from "./localization-v1/eco-punjabi-vocabulary-v1";

const correctedIds = Object.keys(ECO_001_EDITORIAL_CORRECTIONS_V1);
const english = new Map(ECO_001_QUESTION_STUDIO_CORPUS_V1.en.map((q) => [q.questionId, q]));

describe("ECO-001 exam additions V1", () => {
  for (const locale of ["en", "hi", "pa"] as const) {
    it(`appends well-formed additions in ${locale}`, () => {
      const rows = ECO_001_QUESTION_STUDIO_CORPUS_V1[locale].slice(1132);
      expect(rows).toHaveLength(ECO_001_EXAM_ADDITIONS_V1.length);
      const frozenQls = new Set(ECO_001_QUESTION_STUDIO_CORPUS_V1.en.slice(0, 1132).map((q) => `${q.cpId}:${q.qlId}`));
      rows.forEach((q, i) => {
        const id = ECO_001_EXAM_ADDITIONS_V1[i]!.questionId;
        expect(q.localizationV1.englishQuestionId).toBe(id);
        expect(frozenQls.has(`${q.cpId}:${q.qlId}`), id).toBe(true);
        expect(new Set(q.options).size, id).toBe(4);
        const text = [q.stem, ...q.options, q.explanation].join(" ");
        if (locale === "hi") expect(text, id).not.toMatch(/[\u0A00-\u0A7F]/);
        if (locale === "pa") expect(text, id).not.toMatch(/[\u0900-\u0963]/);
      });
    });
  }
});

describe("ECO-001 editorial corrections V1", () => {
  it("targets only existing questions and keeps the corpus size", () => {
    for (const id of correctedIds) expect(english.has(id), id).toBe(true);
    expect(Object.keys(ECO_001_ADDED_TOPIC_SOURCE_IDS_V1)).toHaveLength(490);
    for (const locale of ["en", "hi", "pa"] as const) expect(ECO_001_QUESTION_STUDIO_CORPUS_V1[locale]).toHaveLength(1132 + ECO_001_EXAM_ADDITIONS_V1.length);
  });

  for (const locale of ["en", "hi", "pa"] as const) {
    it(`serves the corrected text in ${locale}`, () => {
      const byId = new Map(
        generateEcoCp001Cp028LocalizedReviewV1(locale).map((q) => [q.localizationV1.englishQuestionId, q]),
      );
      const shown = (text: string) => (locale === "pa" ? applyEcoPunjabiVocabularyV1(text) : applyEcoHindiWordingV1(text));
      for (const id of correctedIds) {
        const q = byId.get(id)!;
        const correction = ECO_001_EDITORIAL_CORRECTIONS_V1[id]![locale];
        if (correction.options) expect(q.options, id).toEqual(correction.options.map(shown));
        if (correction.stem) expect(q.stem, id).toBe(shown(correction.stem));
        if (correction.explanation) expect(q.explanation, id).toBe(shown(correction.explanation));
        expect(new Set(q.options).size, id).toBe(4);
        expect(q.canonicalAnswer, id).toBe(q.options[q.correctIndex]);
      }
    });
  }

  it("keeps the answer right after the CP019 and CP020 rotation", () => {
    const answers: Readonly<Record<string, string>> = {
      "ECO-CP001-V2-005": "Adam Smith",
      "ECO-CP006-V1-036": "125 days",
      "ECO-CP-018-Q009": "Nine",
      "ECO-CP-018-Q010": "Iron ore",
      "ECO-CP-019-QL10-Q02": "30",
      "ECO-CP-020-Q036": "Tarapore Committee",
      "ECO-CP-020-Q039": "1949",
      "ECO-CP-028-Q15": "41%",
    };
    for (const [id, answer] of Object.entries(answers)) {
      expect(english.get(id)!.canonicalAnswer, id).toBe(answer);
      expect(english.get(id)!.sourceIds, id).toEqual(ECO_001_ADDED_TOPIC_SOURCE_IDS_V1[id]);
    }
    expect(english.get("ECO-CP-018-Q018")!.canonicalAnswer).toMatch(/electricity-gas and water supply/);
  });

  it("does not let answer length give the answer away", () => {
    // Names of ministries, Acts and institutions cannot be shortened, so a few remain.
    const giveaways = ECO_001_QUESTION_STUDIO_CORPUS_V1.en.filter((q) => {
      const answer = q.options[q.correctIndex]!.length;
      const longestWrong = Math.max(...q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length));
      return answer > 18 && answer >= 1.6 * longestWrong;
    });
    expect(giveaways.length).toBeLessThanOrEqual(20);
  });

  it("reaches the Question Studio surface in every language", async () => {
    const id = "ECO-CP-018-Q009";
    for (const [language, answer] of [["en", "Nine"], ["hi", "नौ"], ["pa", "ਨੌਂ"]] as const) {
      // The checkpoint holds more than the 50-question request limit, so step through fixed draws.
      type Drawn = { sourceQuestionId: string; options: string[]; correctIndex: number };
      let q: Drawn | undefined;
      for (let draw = 0; draw < 20 && !q; draw += 1) {
        const { questions } = await knowledgeV1Eco001QuestionStudioAdapterV1.generate({
          packageId: "ECO-001",
          patternId: "ECO-CP-018",
          language,
          count: 44,
          seed: `eco-001-editorial-corrections-${draw}`,
        });
        q = (questions as unknown as Drawn[]).find((item) => item.sourceQuestionId === id);
      }
      expect(q, `${id} was never drawn`).toBeDefined();
      expect(q!.options[q!.correctIndex]).toBe(answer);
    }
  });
});
