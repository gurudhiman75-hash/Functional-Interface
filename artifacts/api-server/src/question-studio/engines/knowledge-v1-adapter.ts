import { isWge001QuestionStudioRequestV1, knowledgeV1Wge001QuestionStudioAdapterV1 } from './knowledge-v1-wge001-adapter-v1';
import { isUpscLevelQuestionStudioRequestV1, knowledgeV1UpscLevelQuestionStudioAdapterV1 } from "./knowledge-v1-upsc-level-adapter-v1";
import { enrichQuestionStudioPackageCpTitles } from "../package-metadata";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
} from "../engine-types";
import { withComputerCuratedCorpusV1 } from "./knowledge-v1-computer-curated-adapter-v1";
import { knowledgeV1Com001QuestionStudioAdapter } from "./knowledge-v1-com001-adapter";
import { knowledgeV1Com002QuestionStudioAdapterV3 } from "./knowledge-v1-com002-adapter-v3";
import {
  isCom003QuestionStudioRequestV2,
  knowledgeV1Com003QuestionStudioAdapterV2,
} from "./knowledge-v1-com003-adapter-v2";
import {
  isCom003WordTabsQuestionStudioRequest,
  knowledgeV1Com003WordTabsQuestionStudioAdapterV1,
} from "./knowledge-v1-com003-word-tabs-adapter-v1";
import {
  isCom003OfficeTabsQuestionStudioRequest,
  knowledgeV1Com003OfficeTabsQuestionStudioAdapterV1,
} from "./knowledge-v1-com003-office-tabs-adapter-v1";
import {
  isCom005QuestionStudioRequestV1,
  knowledgeV1Com005QuestionStudioAdapterV1,
} from "./knowledge-v1-com005-adapter-v1";
import {
  isCom006QuestionStudioRequestV1,
  knowledgeV1Com006QuestionStudioAdapterV1,
} from "./knowledge-v1-com006-adapter-v1";
import {
  isCom004QuestionStudioRequestV1,
  knowledgeV1Com004QuestionStudioAdapterV1,
} from "./knowledge-v1-com004-adapter-v1";
import {
  isCom007QuestionStudioRequestV1,
  knowledgeV1Com007QuestionStudioAdapterV1,
} from "./knowledge-v1-com007-adapter-v1";
import {
  isCom008QuestionStudioRequestV1,
  knowledgeV1Com008QuestionStudioAdapterV1,
} from "./knowledge-v1-com008-adapter-v1";
import {
  isEnv001QuestionStudioRequestV1,
  knowledgeV1Env001QuestionStudioAdapterV1,
} from "./knowledge-v1-env001-adapter-v1";
import {
  isEco001QuestionStudioRequestV1,
  knowledgeV1Eco001QuestionStudioAdapterV1,
} from "./knowledge-v1-eco001-adapter-v1";
import {
  isGeoCli001QuestionStudioRequestV1,
  knowledgeV1GeoCli001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-cli-001-adapter-v1";
import {
  isGeoPhy001QuestionStudioRequestV1,
  knowledgeV1GeoPhy001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-phy-001-adapter-v1";
import {
  isGeoRiv001QuestionStudioRequestV1,
  knowledgeV1GeoRiv001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-riv-001-adapter-v1";
import {
  isGeoSoi001QuestionStudioRequestV1,
  knowledgeV1GeoSoi001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-soi-001-adapter-v1";
import {
  isGeoVeg001QuestionStudioRequestV1,
  knowledgeV1GeoVeg001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-veg-001-adapter-v1";
import {
  isGeoLoc001QuestionStudioRequestV1,
  knowledgeV1GeoLoc001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-loc-001-adapter-v1";
import {
  isGeoAgr001QuestionStudioRequestV1,
  knowledgeV1GeoAgr001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-agr-001-adapter-v1";
import {
  isGeoMin001QuestionStudioRequestV1,
  knowledgeV1GeoMin001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-min-001-adapter-v1";
import {
  isGeoInd001QuestionStudioRequestV1,
  knowledgeV1GeoInd001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-ind-001-adapter-v1";
import {
  isGeoTrn001QuestionStudioRequestV1,
  knowledgeV1GeoTrn001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-trn-001-adapter-v1";
import {
  isGeoPop001QuestionStudioRequestV1,
  knowledgeV1GeoPop001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-pop-001-adapter-v1";
import {
  isGeoWat001QuestionStudioRequestV1,
  knowledgeV1GeoWat001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-wat-001-adapter-v1";
import {
  isGeoHaz001QuestionStudioRequestV1,
  knowledgeV1GeoHaz001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-haz-001-adapter-v1";
import {
  isGeoLnd001QuestionStudioRequestV1,
  knowledgeV1GeoLnd001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-lnd-001-adapter-v1";
import {
  isGeoPln001QuestionStudioRequestV1,
  knowledgeV1GeoPln001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-pln-001-adapter-v1";
import {
  isGeoLak001QuestionStudioRequestV1,
  knowledgeV1GeoLak001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-lak-001-adapter-v1";
import {
  isGeoMtp001QuestionStudioRequestV1,
  knowledgeV1GeoMtp001QuestionStudioAdapterV1,
} from "./knowledge-v1-geo-mtp-001-adapter-v1";
import {
  isPgk001QuestionStudioRequestV1,
  knowledgeV1Pgk001QuestionStudioAdapterV1,
} from "./knowledge-v1-pgk001-adapter-v1";
import {
  isPgk001MatchFollowingQuestionStudioRequestV1,
  knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1,
} from "./knowledge-v1-pgk001-match-following-adapter-v1";
import {
  isHis001QuestionStudioRequestV1,
  knowledgeV1His001QuestionStudioAdapterV1,
} from "./knowledge-v1-his001-adapter-v1";
import { isWhi001QuestionStudioRequestV1, knowledgeV1Whi001QuestionStudioAdapterV1 } from "./knowledge-v1-whi001-adapter-v1";
import { isWhi011014QuestionStudioRequestV1, knowledgeV1Whi011014QuestionStudioAdapterV1 } from "./knowledge-v1-whi011-014-adapter-v1";
import { isWhi016QuestionStudioRequestV1, knowledgeV1Whi016QuestionStudioAdapterV1 } from "./knowledge-v1-whi016-adapter-v1";
import { isWhi002QuestionStudioRequestV1, knowledgeV1Whi002QuestionStudioAdapterV1 } from "./knowledge-v1-whi002-adapter-v1";
import { isWhi003004005QuestionStudioRequestV1, knowledgeV1Whi003004QuestionStudioAdapterV1 } from "./knowledge-v1-whi003-004-adapter-v1";
import {
  isPol001QuestionStudioRequestV1,
  knowledgeV1Pol001QuestionStudioAdapterV1,
} from "./knowledge-v1-pol001-adapter-v1";
import {
  isSci001QuestionStudioRequestV1,
  knowledgeV1Sci001QuestionStudioAdapterV1,
} from "./knowledge-v1-sci001-adapter-v1";

// Computer packages serve the curated corpus; the chapter adapters still own IDs, locks and request checks.
const com001Curated = withComputerCuratedCorpusV1(knowledgeV1Com001QuestionStudioAdapter);
const com002Curated = withComputerCuratedCorpusV1(knowledgeV1Com002QuestionStudioAdapterV3);
const com003Curated = withComputerCuratedCorpusV1(knowledgeV1Com003QuestionStudioAdapterV2);
const com003WordTabsCurated = withComputerCuratedCorpusV1(knowledgeV1Com003WordTabsQuestionStudioAdapterV1);
const com003OfficeTabsCurated = withComputerCuratedCorpusV1(knowledgeV1Com003OfficeTabsQuestionStudioAdapterV1);
const com004Curated = withComputerCuratedCorpusV1(knowledgeV1Com004QuestionStudioAdapterV1);
const com005Curated = withComputerCuratedCorpusV1(knowledgeV1Com005QuestionStudioAdapterV1);
const com006Curated = withComputerCuratedCorpusV1(knowledgeV1Com006QuestionStudioAdapterV1);
const com007Curated = withComputerCuratedCorpusV1(knowledgeV1Com007QuestionStudioAdapterV1);
const com008Curated = withComputerCuratedCorpusV1(knowledgeV1Com008QuestionStudioAdapterV1);

/**
 * Subject-family composite for knowledge-v1. Individual chapter adapters own
 * their content/freeze/lifecycle rules; this adapter only exposes them through
 * one engine ID across Static GK subject families.
 */
export const knowledgeV1QuestionStudioAdapter: QuestionStudioEngineAdapter = {
  engineId: "knowledge-v1",

  listPackages() {
    const packages = [
      ...knowledgeV1Wge001QuestionStudioAdapterV1.listPackages(),
      ...com001Curated.listPackages(),
      ...com002Curated.listPackages(),
      ...com003Curated.listPackages(),
      ...com003WordTabsCurated.listPackages(),
      ...com003OfficeTabsCurated.listPackages(),
      ...com004Curated.listPackages(),
      ...com005Curated.listPackages(),
      ...com006Curated.listPackages(),
      ...com007Curated.listPackages(),
      ...com008Curated.listPackages(),
      ...knowledgeV1Env001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Eco001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoCli001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoPhy001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoRiv001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoSoi001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoVeg001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoLoc001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoAgr001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoMin001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoInd001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoTrn001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoPop001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoWat001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoHaz001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoLnd001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoPln001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoLak001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1GeoMtp001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Pgk001QuestionStudioAdapterV1.listPackages(),
      // PGK-001 is a single package: match-the-following and syllabus-gap questions are drawn from it.
      // The legacy PGK-001-MTF-V1 id is still accepted for generation but is no longer listed.
      ...knowledgeV1His001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Whi001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Whi002QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Whi003004QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Whi011014QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Whi016QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Pol001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1Sci001QuestionStudioAdapterV1.listPackages(),
      ...knowledgeV1UpscLevelQuestionStudioAdapterV1.listPackages(),
    ];
    const ids = packages.map((pkg) => pkg.packageId);
    if (new Set(ids).size !== ids.length) {
      throw new Error("knowledge-v1 Question Studio package IDs must be unique");
    }
    return packages.map(enrichQuestionStudioPackageCpTitles);
  },

  async generate(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult> {
    if (isUpscLevelQuestionStudioRequestV1(request)) {
      return knowledgeV1UpscLevelQuestionStudioAdapterV1.generate(request);
    }
    if (isWge001QuestionStudioRequestV1(request)) {
      return knowledgeV1Wge001QuestionStudioAdapterV1.generate(request);
    }
    if (isSci001QuestionStudioRequestV1(request)) {
      return knowledgeV1Sci001QuestionStudioAdapterV1.generate(request);
    }
    if (isEnv001QuestionStudioRequestV1(request)) {
      return knowledgeV1Env001QuestionStudioAdapterV1.generate(request);
    }
    if (isEco001QuestionStudioRequestV1(request)) {
      return knowledgeV1Eco001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoCli001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoCli001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoPhy001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoPhy001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoRiv001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoRiv001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoSoi001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoSoi001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoVeg001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoVeg001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoLoc001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoLoc001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoAgr001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoAgr001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoMin001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoMin001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoInd001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoInd001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoTrn001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoTrn001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoPop001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoPop001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoWat001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoWat001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoHaz001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoHaz001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoLnd001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoLnd001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoPln001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoPln001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoLak001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoLak001QuestionStudioAdapterV1.generate(request);
    }
    if (isGeoMtp001QuestionStudioRequestV1(request)) {
      return knowledgeV1GeoMtp001QuestionStudioAdapterV1.generate(request);
    }
    if (isPgk001MatchFollowingQuestionStudioRequestV1(request)) {
      return knowledgeV1Pgk001MatchFollowingQuestionStudioAdapterV1.generate(request);
    }
    if (isPgk001QuestionStudioRequestV1(request)) {
      return knowledgeV1Pgk001QuestionStudioAdapterV1.generate(request);
    }
    if (isHis001QuestionStudioRequestV1(request)) {
      return knowledgeV1His001QuestionStudioAdapterV1.generate(request);
    }
    if (isWhi002QuestionStudioRequestV1(request)) {
      return knowledgeV1Whi002QuestionStudioAdapterV1.generate(request);
    }
    if (isWhi003004005QuestionStudioRequestV1(request)) {
      return knowledgeV1Whi003004QuestionStudioAdapterV1.generate(request);
    }
    if (isWhi011014QuestionStudioRequestV1(request)) {
      return knowledgeV1Whi011014QuestionStudioAdapterV1.generate(request);
    }
    if (isWhi016QuestionStudioRequestV1(request)) {
      return knowledgeV1Whi016QuestionStudioAdapterV1.generate(request);
    }
    if (isWhi001QuestionStudioRequestV1(request)) {
      return knowledgeV1Whi001QuestionStudioAdapterV1.generate(request);
    }
    if (isPol001QuestionStudioRequestV1(request)) {
      return knowledgeV1Pol001QuestionStudioAdapterV1.generate(request);
    }
    if (isCom004QuestionStudioRequestV1(request)) {
      return com004Curated.generate(request);
    }
    if (isCom003WordTabsQuestionStudioRequest(request)) {
      return com003WordTabsCurated.generate(request);
    }
    if (isCom003OfficeTabsQuestionStudioRequest(request)) {
      return com003OfficeTabsCurated.generate(request);
    }
    if (isCom003QuestionStudioRequestV2(request)) {
      return com003Curated.generate(request);
    }
    if (isCom005QuestionStudioRequestV1(request)) {
      return com005Curated.generate(request);
    }
    if (isCom006QuestionStudioRequestV1(request)) {
      return com006Curated.generate(request);
    }
    if (isCom007QuestionStudioRequestV1(request)) {
      return com007Curated.generate(request);
    }
    if (isCom008QuestionStudioRequestV1(request)) {
      return com008Curated.generate(request);
    }
    if (request.packageId === "COM-002") {
      return com002Curated.generate(request);
    }

    // Preserve the established knowledge-v1 default: requests that explicitly
    // target COM-001 or omit packageId continue through COM-001. Unknown package
    // IDs still fail closed in the owning adapter.
    return com001Curated.generate(request);
  },
};
