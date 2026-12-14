import { strict as assert } from "node:assert";
import { generateQuestion, listQuantV4Packages } from "../../../../generation-engine";
import { getQuestionLanguageIds as getRap001QuestionLanguageIds } from "./RAP-001/library";
import { RAP004_CP_IDS, RAP004_CP_QLS } from "./RAP-004/rap004-generator";
import { RAP_001_CP_IDS } from "./RAP-001/types";
import { getRap002QuestionLanguageIds } from "./RAP-002/library";
import { RAP_002_CP_IDS } from "./RAP-002/types";
import { getRap003ActiveCanonicalProblemIds, getRap003QuestionLanguageIds } from "./RAP-003/library";

const packages = [
  { packageId: "RAP-001", groups: RAP_001_CP_IDS.map(cp => [cp, getRap001QuestionLanguageIds(cp, "en")] as const) },
  { packageId: "RAP-002", groups: RAP_002_CP_IDS.map(cp => [cp, getRap002QuestionLanguageIds(cp)] as const) },
  { packageId: "RAP-003", groups: getRap003ActiveCanonicalProblemIds().map(cp => [cp, getRap003QuestionLanguageIds(cp)] as const) },
  { packageId: "RAP-004", groups: RAP004_CP_IDS.map(cp => [cp, RAP004_CP_QLS[cp]] as const) },
] as const;

const listed = listQuantV4Packages();
let generated = 0;
const languages = ["en", "hi", "pa"] as const;
for (const { packageId, groups } of packages) {
  const entry = listed.find(item => item.packageId === packageId);
  assert(entry, packageId + " must be listed");
  assert.deepEqual(entry.supportedLanguages, languages);
  if (packageId === "RAP-004") {
    assert.deepEqual(entry.canonicalProblems?.map(cp => cp.id), RAP004_CP_IDS);
  }
  for (const [canonicalProblemId, ids] of groups) {
    for (const questionLanguageId of ids) {
      const seed = [packageId, canonicalProblemId, questionLanguageId, "language-check"].join(":");
      let reference: unknown;
      for (const language of languages) {
        const result = await generateQuestion({ packageId, canonicalProblemId, questionLanguageId, language, seed, count: 1 });
        assert.equal(result.questions.length, 1);
        assert.equal(result.questionPackages.length, 1);
        const question = result.questions[0]!;
        const pkg = result.questionPackages[0]!;
        const label = seed + "/" + language;
        assert.equal(question.language, language, label);
        assert.equal(question.packageId, packageId, label);
        assert.equal(pkg.language, language, label);
        assert.equal(pkg.validation?.valid, true, label);
        assert.equal(pkg.questionLanguageId, questionLanguageId, label);
        assert.equal(pkg.canonicalProblemId, canonicalProblemId, label);
        assert.equal(new Set(question.options).size, 4, label);
        assert.ok(question.options[question.correctIndex], label);
        assert.doesNotMatch([question.text, question.explanation, ...question.options].join(" "), /MISSING_ENTITY|\b(?:undefined|NaN)\b/, label);
        if (language === "hi") assert.match(question.text, /[\u0900-\u097F]/, label);
        if (language === "pa") assert.match(question.text, /[\u0A00-\u0A7F]/, label);
        const values = [pkg.parameters.variables, pkg.answer, question.correctIndex];
        if (language === "en") reference = values;
        else assert.deepEqual(values, reference, label);
        generated++;
      }
    }
  }
}

console.log(JSON.stringify({ packages: packages.length, languages: languages.length, generated, status: "PASS" }, null, 2));
