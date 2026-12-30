import { strict as assert } from "node:assert";

import {
  WHI_001_EDITORIAL_CORRECTIONS_V1,
  WHI_001_EDITORIAL_SOURCE_ID_V1,
} from "../../knowledge-v1/world-history/whi-001-editorial-corrections-v1";
import { WHI_001_EXAM_ADDITIONS_V1 } from "../../knowledge-v1/world-history/whi-001-exam-additions-v1";
import { applyWhiHindiWordingV1, applyWhiPunjabiWordingV1 } from "../../knowledge-v1/world-history/whi-001-localized-wording-v1";
import { knowledgeV1QuestionStudioAdapter } from "./knowledge-v1-adapter";

type Served = {
  questionId: string; sourceQuestionId: string; cpId: string; stem: string; options: string[];
  correctIndex: number; canonicalAnswer: string; explanation: string; difficulty: string; sourceIds: string[];
};
const languages = ["en", "hi", "pa"] as const;
const mix = [["Easy", 18], ["Medium", 30], ["Hard", 12]] as const;
const added = (cpId: string, difficulty: string) =>
  WHI_001_EXAM_ADDITIONS_V1.filter((q) => q.cpId === cpId && q.difficulty === difficulty).length;

async function run() {
  const packages = knowledgeV1QuestionStudioAdapter.listPackages().filter((pkg) => pkg.topic === "World History");
  const corrected = new Set(Object.keys(WHI_001_EDITORIAL_CORRECTIONS_V1));
  const found = new Set<string>();
  const stems = new Set<string>();
  for (const pkg of packages) {
    for (const [difficulty, frozenCount] of mix) {
      const count = frozenCount + added(pkg.cpIds[0]!, difficulty);
      const byLanguage = new Map<string, Map<string, Served>>();
      for (const language of languages) {
        const result = await knowledgeV1QuestionStudioAdapter.generate({ packageId: pkg.packageId, language, difficulty, count, seed: "all" });
        const rows = result.questions as unknown as Served[];
        assert.equal(rows.length, count);
        byLanguage.set(language, new Map(rows.map((q) => [q.sourceQuestionId, q])));
      }
      for (const [id, en] of byLanguage.get("en")!) {
        const correction = WHI_001_EDITORIAL_CORRECTIONS_V1[id];
        if (correction) {
          found.add(id);
          assert.deepEqual(en.options, correction.en.options, `${id}: served options`);
        }
        if (en.cpId !== "WHI-001-CP016") {
          assert.ok(!stems.has(`${en.stem}|${en.canonicalAnswer}`), `${id}: repeated question`);
          stems.add(`${en.stem}|${en.canonicalAnswer}`);
        }
        for (const language of languages) {
          const q = byLanguage.get(language)!.get(id)!;
          const text = [q.stem, ...q.options, q.explanation].join(" ");
          assert.equal(q.correctIndex, en.correctIndex, `${id} ${language}: answer position`);
          assert.equal(new Set(q.options).size, 4, `${id} ${language}: options`);
          assert.equal(q.options[q.correctIndex], q.canonicalAnswer);
          assert.doesNotMatch(text, /<br|\*|CP0\d\d/u, `${id} ${language}: markup`);
          if (correction) assert.deepEqual(q.sourceIds, [WHI_001_EDITORIAL_SOURCE_ID_V1]);
          if (language === "hi") assert.doesNotMatch(text, /[\u0A00-\u0A7F]/u, `${id}: Gurmukhi in Hindi`);
          if (language === "pa") {
            assert.doesNotMatch(text, /[\u0904-\u0939]/u, `${id}: Devanagari in Punjabi`);
            assert.doesNotMatch(
              text,
              /[’']ਤੇ|(?<![\u0A00-\u0A7F])(?:ਕੇਵਲ|ਕਨੂੰਨ|ਯੁੱਧ|ਹੱਤਿਆ|ਸਮਰਾਟ|ਅੰਤਰਰਾਸ਼ਟਰੀ|ਕਥਨ|ਕਥਨਾਂ|ਉਪਾਧੀ|ਕ੍ਰਾਂਤੀ|ਬ੍ਰਿਟਿਸ਼)(?![\u0A00-\u0A7F])/u,
              `${id}: Punjabi wording`,
            );
          }
          if (language !== "en") {
            assert.doesNotMatch(text, /[A-Z][a-z]{2,}/u, `${id} ${language}: name left in English`);
          }
        }
      }
    }
  }
  assert.equal(new Set(WHI_001_EXAM_ADDITIONS_V1.map((q) => q.questionId)).size, WHI_001_EXAM_ADDITIONS_V1.length);
  assert.deepEqual([...corrected].filter((id) => !found.has(id)), [], "every correction must be served");
  assert.equal(applyWhiPunjabiWordingV1("1955 ’ਚ ਸ਼ੀਤ ਯੁੱਧ ’ਤੇ"), "1955 ’ਚ ਠੰਢੀ ਜੰਗ ਉੱਤੇ");
  assert.equal(applyWhiHindiWordingV1("Luther का फ़रमान"), "लूथर का फरमान");
  console.log(`[WHI-001-EDITORIAL] PASS packages=${packages.length} replaced=${corrected.size}`);
}
void run();
