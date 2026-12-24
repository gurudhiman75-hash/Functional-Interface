import assert from "node:assert/strict";
import { GEO_SOI_001_CP001_REVIEW_BATCH_V1 } from "./soils/geo-soi-001-cp001-review-batch-v1";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";

const slice=GEO_SOI_001_CP001_REVIEW_BATCH_V1.slice(0,54);
const audit=auditIndianGeoLocalizationV1(slice,"GEO-SOI-001");
assert.equal(slice.length,54);
assert.equal(audit.structuralValid,true);
assert.equal(audit.hindiStemResidueCount,0);
assert.equal(audit.punjabiStemResidueCount,0);
assert.equal(audit.hindiOptionResidueCount,0);
assert.equal(audit.punjabiOptionResidueCount,0);
assert.equal(audit.genericExplanationFallbackCount,0);
assert.equal(audit.mixedScriptCount,0);
assert.equal(audit.qualityReadyForFreeze,true);

const q2=GEO_SOI_001_CP001_REVIEW_BATCH_V1[1]!;
assert.equal(q2.correctIndex,1);
assert.equal(localizeIndianGeoQuestionV1(q2,"hi","GEO-SOI-001").canonicalAnswer,"केवल II");
assert.equal(localizeIndianGeoQuestionV1(q2,"pa","GEO-SOI-001").canonicalAnswer,"ਸਿਰਫ਼ II");
const q20=GEO_SOI_001_CP001_REVIEW_BATCH_V1[19]!;
assert.equal(q20.correctIndex,3);
assert.equal(localizeIndianGeoQuestionV1(q20,"hi","GEO-SOI-001").canonicalAnswer,"7");
assert.equal(localizeIndianGeoQuestionV1(q20,"pa","GEO-SOI-001").canonicalAnswer,"7");

const q54=GEO_SOI_001_CP001_REVIEW_BATCH_V1[53]!;
assert.equal(q54.correctIndex,1);
assert.equal(localizeIndianGeoQuestionV1(q54,"hi","GEO-SOI-001").canonicalAnswer,"केवल II");
assert.equal(localizeIndianGeoQuestionV1(q54,"pa","GEO-SOI-001").canonicalAnswer,"ਸਿਰਫ਼ II");
