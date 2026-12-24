import assert from "node:assert/strict";
import { GEO_SOI_001_CP003_REVIEW_BATCH_V1 } from "./soils/geo-soi-001-cp003-review-batch-v1";
import { auditIndianGeoLocalizationV1, localizeIndianGeoQuestionV1 } from "./indian-geo-localization-v1";
const slice=GEO_SOI_001_CP003_REVIEW_BATCH_V1.slice(0,54);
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
const q18=GEO_SOI_001_CP003_REVIEW_BATCH_V1[17]!;
assert.equal(q18.correctIndex,1);
assert.equal(localizeIndianGeoQuestionV1(q18,"hi","GEO-SOI-001").canonicalAnswer,"टाइटैनीफेरस मैग्नेटाइट");
assert.equal(localizeIndianGeoQuestionV1(q18,"pa","GEO-SOI-001").canonicalAnswer,"ਟਾਈਟੈਨੀਅਮ ਵਾਲਾ ਮੈਗਨੇਟਾਈਟ");

const q36=GEO_SOI_001_CP003_REVIEW_BATCH_V1[35]!;
assert.equal(q36.correctIndex,3);
assert.equal(localizeIndianGeoQuestionV1(q36,"hi","GEO-SOI-001").canonicalAnswer,"लोहे में जल मिलने पर यह पीली दिखती है।");
assert.equal(localizeIndianGeoQuestionV1(q36,"pa","GEO-SOI-001").canonicalAnswer,"ਲੋਹੇ ਨਾਲ ਪਾਣੀ ਮਿਲਣ ਉੱਤੇ ਇਹ ਪੀਲੀ ਦਿਸਦੀ ਹੈ।");

const q54=GEO_SOI_001_CP003_REVIEW_BATCH_V1[53]!;
assert.equal(q54.correctIndex,1);
assert.equal(localizeIndianGeoQuestionV1(q54,"hi","GEO-SOI-001").canonicalAnswer,"काली मिट्टी");
assert.equal(localizeIndianGeoQuestionV1(q54,"pa","GEO-SOI-001").canonicalAnswer,"ਕਾਲੀ ਮਿੱਟੀ");
