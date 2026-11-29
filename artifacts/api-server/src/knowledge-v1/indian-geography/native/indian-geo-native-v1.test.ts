import assert from "node:assert/strict";
import { GEO_AGR_001_QUESTION_STUDIO_CORPUS_V1 } from "../../../question-studio/engines/knowledge-v1-geo-agr-001-adapter-v1";
import { GEO_CLI_001_QUESTION_STUDIO_CORPUS_V1 } from "../../../question-studio/engines/knowledge-v1-geo-cli-001-adapter-v1";
import { GEO_IND_001_QUESTION_STUDIO_CORPUS_V1 } from "../../../question-studio/engines/knowledge-v1-geo-ind-001-adapter-v1";
import { GEO_RIV_001_QUESTION_STUDIO_CORPUS_V1 } from "../../../question-studio/engines/knowledge-v1-geo-riv-001-adapter-v1";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "../indian-geo-localization-v1";
import { hasIndianGeoNativeRecordV1 } from "./indian-geo-native-v1";
import { indianGeoNativeResidueCountV1 } from "./native-record-v1";

const CORPORA = {
  "GEO-IND-001": GEO_IND_001_QUESTION_STUDIO_CORPUS_V1,
  "GEO-AGR-001": GEO_AGR_001_QUESTION_STUDIO_CORPUS_V1,
  "GEO-CLI-001": GEO_CLI_001_QUESTION_STUDIO_CORPUS_V1,
  "GEO-RIV-001": GEO_RIV_001_QUESTION_STUDIO_CORPUS_V1,
} as const;

const OTHER_SCRIPT = { hi: /[਀-੿]/u, pa: /[ऀ-ॣ०-ॿ]/u } as const;
const NATIVE_SCRIPT = { hi: /[ऀ-ॿ]/u, pa: /[਀-੿]/u } as const;
assert.equal(indianGeoNativeResidueCountV1("SAIL (RINL) I II III A B"), 0);
assert.equal(indianGeoNativeResidueCountV1("UPi सिंधुtry ਉਦਯੋਗA"), 3);

const COMPLETE_PACKAGES = ["GEO-IND-001", "GEO-AGR-001", "GEO-CLI-001"] as const;
let covered = 0;
for (const [packageId, corpus] of Object.entries(CORPORA)) {
  const nativeQuestions = corpus.filter((question) => hasIndianGeoNativeRecordV1(question.questionId));
  if (COMPLETE_PACKAGES.some((completePackageId) => completePackageId === packageId)) {
    assert.equal(nativeQuestions.length, corpus.length, `${packageId}: complete native coverage required`);
  }
  covered += nativeQuestions.length;
  for (const question of nativeQuestions) {
    for (const language of ["hi", "pa"] as const) {
      // Throws if the English changed since translation.
      const localized = localizeIndianGeoQuestionV1(question, language, packageId);
      const all = [localized.stem, ...localized.options, localized.explanation].join(" ");
      const where = `${question.questionId}:${language}`;
      assert.ok(NATIVE_SCRIPT[language].test(localized.stem), `${where} stem has no native script`);
      assert.ok(!OTHER_SCRIPT[language].test(all), `${where} contains the other Indic script`);
      assert.equal(indianGeoNativeResidueCountV1(all), 0, `${where} contains Latin residue`);
      assert.equal(new Set(localized.options).size, localized.options.length, `${where} duplicate options`);
      assert.equal(localized.canonicalAnswer, localized.options[question.correctIndex], `${where} answer`);
    }
  }
  const audit = auditIndianGeoLocalizationV1(nativeQuestions, packageId);
  assert.equal(audit.structuralValid, true, `${packageId} native subset audit: ${audit.issues.slice(0, 5).join(", ")}`);
  assert.equal(audit.mixedScriptCount, 0);
}

assert.ok(covered >= 2094, `expected at least 2094 native GEO questions, found ${covered}`);

for (const packageId of COMPLETE_PACKAGES) {
  const first = CORPORA[packageId][0]!;
  const missing = { ...first, questionId: first.questionId.replace(/-Q\d+$/, "-Q999") };
  for (const language of ["hi", "pa"] as const) {
    const error = { message: `${packageId} ${missing.questionId}: no native ${language} translation` };
    assert.throws(() => localizeIndianGeoQuestionV1(missing, language, packageId), error);
    assert.throws(() => localizeIndianGeoQuestionV1(missing, language), error);
  }
  assert.equal(localizeIndianGeoQuestionV1(missing, "en", packageId).stem, missing.stem);
}
console.log(`indian geography native HI/PA: ${covered} questions verified`);
