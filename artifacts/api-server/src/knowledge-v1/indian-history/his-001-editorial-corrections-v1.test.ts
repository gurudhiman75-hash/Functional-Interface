import { describe, expect, it } from "vitest";
import {
  HIS_001_QUESTION_STUDIO_CORPUS_V1,
  knowledgeV1His001QuestionStudioAdapterV1,
} from "../../question-studio/engines/knowledge-v1-his001-adapter-v1";
import { HIS_001_ADDED_TOPIC_QUESTION_IDS_V1, HIS_001_ADDED_TOPIC_SOURCE_ID_V1 } from "./his-001-added-topics-v1";
import { HIS_001_EDITORIAL_CORRECTIONS_V1 } from "./his-001-editorial-corrections-v1";
import { HIS_001_EXAM_ADDITIONS_V1 } from "./his-001-exam-additions-v1";
import { HIS_001_FINAL_CP_GENERATORS_V1 } from "./localization-v1/his-001-final-multilingual-corpus-v1";
import { applyHisHindiWordingV1 } from "./localization-v1/his-hindi-wording-v1";
import { applyHisPunjabiVocabularyV1 } from "./localization-v1/his-punjabi-vocabulary-v1";

const LOCALES = ["en", "hi", "pa"] as const;
const POLISH = { en: (t: string) => t, hi: applyHisHindiWordingV1, pa: applyHisPunjabiVocabularyV1 };
const correctedIds = Object.keys(HIS_001_EDITORIAL_CORRECTIONS_V1);
const english = new Map(HIS_001_QUESTION_STUDIO_CORPUS_V1.en.map((q) => [q.questionId, q]));

describe("HIS-001 editorial corrections V1", () => {
  it("targets only existing questions", () => {
    for (const id of [...correctedIds, ...HIS_001_ADDED_TOPIC_QUESTION_IDS_V1]) expect(english.has(id), id).toBe(true);
    expect(new Set(HIS_001_ADDED_TOPIC_QUESTION_IDS_V1).size).toBe(479);
  });

  for (const locale of LOCALES) {
    it(`keeps IDs, QL, difficulty and answer position in ${locale}, and serves the corrected text`, () => {
      const frozen = HIS_001_FINAL_CP_GENERATORS_V1.flatMap(([, generate]) => generate(locale));
      const served = HIS_001_QUESTION_STUDIO_CORPUS_V1[locale];
      expect(served).toHaveLength(frozen.length + HIS_001_EXAM_ADDITIONS_V1.length);
      served.slice(0, frozen.length).forEach((q, i) => {
        const before = frozen[i]!;
        const id = q.localizationV1.englishQuestionId;
        expect([q.questionId, q.cpId, q.qlId, q.difficulty, q.correctIndex]).toEqual([
          before.questionId, before.cpId, before.qlId, before.difficulty, before.correctIndex,
        ]);
        expect(new Set(q.options).size, id).toBe(4);
        expect(q.canonicalAnswer, id).toBe(q.options[q.correctIndex]);
        const correction = HIS_001_EDITORIAL_CORRECTIONS_V1[id]?.[locale];
        if (correction?.options) expect(q.options, id).toEqual(correction.options.map(POLISH[locale]));
        if (correction?.stem) expect(q.stem, id).toBe(POLISH[locale](correction.stem));
        if (correction?.explanation) expect(q.explanation, id).toBe(POLISH[locale](correction.explanation));
      });
    });
  }

  it("does not cite the old lesson for a replaced question", () => {
    for (const id of HIS_001_ADDED_TOPIC_QUESTION_IDS_V1) {
      expect(english.get(id)!.sourceIds, id).toEqual([HIS_001_ADDED_TOPIC_SOURCE_ID_V1]);
      expect(english.get(id)!.sourceFactIds, id).toEqual([`${id}-ADDED-TOPIC`]);
    }
  });

  it("keeps the corrected facts right", () => {
    const answers: Readonly<Record<string, string>> = {
      "HIS-CP015-V1-003": "W. C. Bonnerjee",
      "HIS-CP015-V1-026": "Nawab Salimullah",
      "HIS-CP001-V1-015": "c. 2600–1900 BCE",
    };
    for (const [id, answer] of Object.entries(answers)) expect(english.get(id)!.canonicalAnswer, id).toBe(answer);
    expect([...english.values()].find((q) => q.stem.startsWith("Which Gurjara-Pratihara ruler made Kannauj"))!.canonicalAnswer).toBe("Nagabhata II");
    expect([...english.values()].some((q) => q.explanation.includes("1175 to 1192"))).toBe(false);
  });

  it("does not let answer length give the answer away", () => {
    // Names and terms cannot always be shortened, so a few remain.
    const giveaways = HIS_001_QUESTION_STUDIO_CORPUS_V1.en.filter((q) => {
      const answer = q.canonicalAnswer.length;
      const longestWrong = Math.max(...q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length));
      return answer > 18 && answer >= 1.6 * longestWrong;
    });
    expect(giveaways.length).toBeLessThanOrEqual(20);
  });

  it("uses one Punjabi and one Hindi spelling", () => {
    const text = (locale: "hi" | "pa") =>
      HIS_001_QUESTION_STUDIO_CORPUS_V1[locale].map((q) => [q.stem, ...q.options, q.explanation].join(" ")).join("\n");
    expect(text("pa")).not.toMatch(/ਕਨੂੰਨ|ਕੇਵਲ|ਅਧਿਵੇਸ਼ਨ|ਵੰਸ਼ਾਨੁਗਤ|ਔਪਨਿਵੇਸ਼ਿਕ|ਰਾਜਸਵ/u);
    expect(text("hi")).not.toMatch(/[कखगजफ]\u093C/u);
  });

  it("reaches the Question Studio surface in every language", async () => {
    for (const [language, answer] of [["en", "Mehrgarh"], ["hi", "मेहरगढ़"], ["pa", "ਮੇਹਰਗੜ੍ਹ"]] as const) {
      const { questions } = await knowledgeV1His001QuestionStudioAdapterV1.generate({
        packageId: "HIS-001",
        patternId: "HIS-CP-001",
        language,
        difficulty: "Easy",
        count: 18,
        seed: "his-001-editorial-corrections",
      });
      const q = (questions as Array<{ sourceQuestionId: string; options: string[]; correctIndex: number }>).find(
        (item) => item.sourceQuestionId === "HIS-CP001-V1-012",
      )!;
      expect(q.options[q.correctIndex]).toBe(answer);
    }
  });
});
