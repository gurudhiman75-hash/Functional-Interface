import { describe, expect, it } from "vitest";
import { GEO_RIV_001_QUESTION_STUDIO_CORPUS_V1 as RIV } from "../../../question-studio/engines/knowledge-v1-geo-riv-001-adapter-v1";
import { GEO_PHY_001_QUESTION_STUDIO_CORPUS_V1 as PHY } from "../../../question-studio/engines/knowledge-v1-geo-phy-001-adapter-v1";
import { GEO_LOC_001_QUESTION_STUDIO_CORPUS_V1 as LOC } from "../../../question-studio/engines/knowledge-v1-geo-loc-001-adapter-v1";
import { GEO_WAT_001_QUESTION_STUDIO_CORPUS_V1 as WAT } from "../../../question-studio/engines/knowledge-v1-geo-wat-001-adapter-v1";
import { GEO_SOI_001_QUESTION_STUDIO_CORPUS_V1 as SOI } from "../../../question-studio/engines/knowledge-v1-geo-soi-001-adapter-v1";
import { GEO_VEG_001_QUESTION_STUDIO_CORPUS_V1 as VEG } from "../../../question-studio/engines/knowledge-v1-geo-veg-001-adapter-v1";
import { GEO_AGR_001_QUESTION_STUDIO_CORPUS_V1 as AGR } from "../../../question-studio/engines/knowledge-v1-geo-agr-001-adapter-v1";
import { GEO_MIN_001_QUESTION_STUDIO_CORPUS_V1 as MIN } from "../../../question-studio/engines/knowledge-v1-geo-min-001-adapter-v1";
import { GEO_IND_001_QUESTION_STUDIO_CORPUS_V1 as IND } from "../../../question-studio/engines/knowledge-v1-geo-ind-001-adapter-v1";
import { GEO_TRN_001_QUESTION_STUDIO_CORPUS_V1 as TRN } from "../../../question-studio/engines/knowledge-v1-geo-trn-001-adapter-v1";
import { GEO_PLN_001_QUESTION_STUDIO_CORPUS_V1 as PLN } from "../../../question-studio/engines/knowledge-v1-geo-pln-001-adapter-v1";
import { GEO_LND_001_QUESTION_STUDIO_CORPUS_V1 as LND } from "../../../question-studio/engines/knowledge-v1-geo-lnd-001-adapter-v1";
import { GEO_HAZ_001_QUESTION_STUDIO_CORPUS_V1 as HAZ } from "../../../question-studio/engines/knowledge-v1-geo-haz-001-adapter-v1";
import { GEO_POP_001_QUESTION_STUDIO_CORPUS_V1 as POP } from "../../../question-studio/engines/knowledge-v1-geo-pop-001-adapter-v1";
import { GEO_CLI_001_QUESTION_STUDIO_CORPUS_V1 as CLI } from "../../../question-studio/engines/knowledge-v1-geo-cli-001-adapter-v1";
import { GEO_LAK_001_QUESTION_STUDIO_CORPUS_V1 as LAK } from "../../../question-studio/engines/knowledge-v1-geo-lak-001-adapter-v1";
import {
  GEO_MTP_001_QUESTION_STUDIO_CORPUS_V1 as MTP,
} from "../../../question-studio/engines/knowledge-v1-geo-mtp-001-adapter-v1";
import { localizeIndianGeoQuestionV1 } from "../indian-geo-localization-v1";
import { localizeGeoReferenceQuestionV1 } from "../geo-reference-localization-v1";
import { GEO_ADDED_TOPIC_QUESTION_IDS_V1, GEO_ADDED_TOPIC_SOURCE_ID_V1, resolveGeoSourceIdsV1 } from "./geo-added-topics-v1";
import { geoEditorialCorrectionIdsV1 } from "./geo-editorial-overlay-v1";

type Q = any;
const ACRONYMS = /\b(ITCZ|ENSO|INSAT|GSLV)\b/g; // written this way in every language
type Language = "en" | "hi" | "pa";
const LANGUAGES = ["en", "hi", "pa"] as const;
const main = [...RIV, ...WAT, ...PHY, ...LOC, ...SOI, ...CLI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN] as Q[];
const reference = [...LAK, ...MTP] as Q[];
const referenceIds = new Set(reference.map((q) => q.questionId));
const servedText = new Map<string, ReturnType<typeof localizeIndianGeoQuestionV1>>();
const serve = (q: Q, language: Language) => {
  const key = `${q.questionId}:${language}`;
  if (!servedText.has(key)) {
    servedText.set(
      key,
      referenceIds.has(q.questionId)
        ? localizeGeoReferenceQuestionV1(q, language as never)
        : localizeIndianGeoQuestionV1(q, language, String(q.questionId).slice(0, 11)),
    );
  }
  return servedText.get(key)!;
};
const find = (id: string) => [...main, ...reference].find((q) => q.questionId === id)!;
const answer = (id: string, language: Language) => serve(find(id), language).options[find(id).correctIndex];

describe("Geography editorial overlay", { timeout: 60_000 }, () => {
  it("only corrects questions that exist", () => {
    const ids = new Set([...main, ...reference].map((q) => q.questionId));
    expect(geoEditorialCorrectionIdsV1().filter((id) => !ids.has(id))).toEqual([]);
    expect([...GEO_ADDED_TOPIC_QUESTION_IDS_V1].filter((id) => !ids.has(id))).toEqual([]);
  });

  it("serves four different options and the right answer position in every language", () => {
    for (const q of [...main, ...reference]) {
      for (const language of LANGUAGES) {
        const served = serve(q, language);
        expect(served.options, q.questionId).toHaveLength(4);
        expect(new Set(served.options).size, `${q.questionId}:${language}`).toBe(4);
        expect(served.canonicalAnswer).toBe(served.options[q.correctIndex]);
      }
    }
  });

  it("marks the same answer in every language where the option order used to differ", () => {
    expect(answer("GEO-WAT-001-CP001-Q003", "en")).toBe("Most rain falls during the monsoon");
    expect(answer("GEO-WAT-001-CP001-Q003", "hi")).toContain("मानसून");
    expect(answer("GEO-WAT-001-CP001-Q003", "pa")).toContain("ਮਾਨਸੂਨ");
    expect(answer("GEO-WAT-001-CP001-Q008", "hi")).toBe("सिंचाई");
    expect(answer("GEO-WAT-001-CP001-Q008", "pa")).toBe("ਸਿੰਚਾਈ");
    expect(answer("GEO-CLI-001-CP009-Q021", "hi")).toContain("पूर्व की ओर");
    expect(answer("GEO-CLI-001-CP009-Q021", "pa")).toContain("ਪੂਰਬ ਵੱਲ");
  });

  it("asks the same soil question in every language", () => {
    expect(answer("GEO-SOI-001-CP003-Q013", "en")).toBe("Maharashtra");
    expect(answer("GEO-SOI-001-CP003-Q013", "hi")).toBe("महाराष्ट्र");
    expect(answer("GEO-SOI-001-CP003-Q013", "pa")).toBe("ਮਹਾਰਾਸ਼ਟਰ");
    expect(answer("GEO-SOI-001-CP003-Q033", "en")).toBe("Phosphorus");
    expect(answer("GEO-SOI-001-CP003-Q033", "hi")).toBe("फॉस्फोरस");
    expect(answer("GEO-SOI-001-CP003-Q033", "pa")).toBe("ਫ਼ਾਸਫ਼ੋਰਸ");
  });

  it("does not mark a textbook river source as a wrong pair", () => {
    for (const q of RIV as Q[]) {
      const served = serve(q, "en");
      const wrong = served.options[q.correctIndex]!;
      if (/(incorrectly|NOT correctly) matched/.test(served.stem)) {
        expect(wrong).not.toMatch(/Indus — near Mansarovar|Ravi — near Rohtang/);
      }
      expect(`${served.stem} ${served.explanation}`).not.toMatch(/(Mahi|Sabarmati) is not an estuary/);
    }
  });

  it("gives lakes and passes a real explanation in Hindi and Punjabi", () => {
    for (const q of reference) {
      expect(serve(q, "hi").explanation).not.toMatch(/संकेत|दिए गए तथ्य|दिया गया तथ्य/);
      expect(serve(q, "pa").explanation).not.toMatch(/ਸੰਕੇਤ|ਦਿੱਤੇ ਤੱਥ|ਦਿੱਤਾ ਤੱਥ/);
    }
  });

  it("keeps the reviewed Punjabi chapters free of the replaced words", () => {
    const old = /(?<![\u0A00-\u0A7F])(ਕੇਵਲ|ਭੂਜਲ|ਕੂਏਂ|ਦਰਰਾ|ਉਨ੍ਹਾਂ|ਤਟੀ|ਤਾਪੀ|ਪ੍ਰਾਜੈਕਟਵਾਂ)(?![\u0A00-\u0A7F])/;
    for (const q of [...RIV, ...WAT, ...PHY, ...LOC, ...CLI, ...SOI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN, ...reference] as Q[]) {
      const served = serve(q, "pa");
      const text = [served.stem, ...served.options, served.explanation].join(" | ").replaceAll("ਅਟਲ ਭੂਜਲ ਯੋਜਨਾ", ""); // scheme name
      expect(text, q.questionId).not.toMatch(old);
      expect(text.replace(ACRONYMS, ""), q.questionId).not.toMatch(/[A-Za-z]{4,}/);
    }
  });

  it("asks direct exam-style questions in the reviewed chapters", () => {
    const old = {
      en: /satisfies both|described by both|[Ww]hich ([a-z-]+ )?chain\b|combination|Which one is it|closely linked|associated with|^Select |parent river|[a-z]\. Which (lake|pass|peak|waterfall|dam|method|drainage pattern)\b/,
      hi: /विवरण लागू|का संबंध कौन|संबंध-शृंखला|शृंखला सही/,
      pa: /ਵੇਰਵੇ ਢੁੱਕਦੇ|ਸਬੰਧ-ਲੜੀ|ਦਾ ਸਰੋਤ ਹੇਠ|ਜੋੜੀ ਦਾ ਸੰਬੰਧ/,
    } as const;
    for (const q of [...RIV, ...WAT, ...PHY, ...LOC, ...CLI, ...SOI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN, ...reference] as Q[]) {
      for (const language of LANGUAGES) {
        expect(serve(q, language).stem, `${q.questionId}:${language}`).not.toMatch(old[language]);
      }
    }
  });

  it("ends every statement question with the question itself", () => {
    for (const q of [...RIV, ...WAT, ...PHY, ...LOC, ...CLI, ...SOI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN, ...reference] as Q[]) {
      expect(serve(q, "en").stem.trim(), q.questionId).toMatch(/[?):]$|\d\. [^\n]+\.$|^Match the /);
    }
  });

  it("does not ask the same reviewed question twice", () => {
    for (const language of LANGUAGES) {
      const seen = new Set<string>();
      for (const q of [...PHY, ...LOC, ...CLI, ...SOI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN] as Q[]) {
        const served = serve(q, language);
        const pair = /matched\?$/.test(serve(q, "en").stem);
        const key = `${pair ? "pair" : served.stem}|${served.canonicalAnswer}`;
        expect(seen.has(key), `${q.questionId}:${language}`).toBe(false);
        seen.add(key);
      }
    }
  });

  it("serves the reviewed chapters in one script per language", () => {
    for (const q of [...PHY, ...LOC, ...CLI, ...SOI, ...VEG, ...AGR, ...MIN, ...IND, ...TRN, ...POP, ...HAZ, ...LND, ...PLN] as Q[]) {
      const text = (language: Language) => {
        const served = serve(q, language);
        return [served.stem, ...served.options, served.explanation].join(" | ").replace(ACRONYMS, "");
      };
      expect(text("en"), q.questionId).not.toMatch(/[\u0900-\u0A7F]/);
      expect(text("hi"), q.questionId).not.toMatch(/[A-Za-z]{4,}|[\u0A00-\u0A7F]/);
      expect(text("pa"), q.questionId).not.toMatch(/[A-Za-z]{4,}|[\u0900-\u0963\u0966-\u097F]/);
    }
  });

  it("follows the option order the caller passes", () => {
    for (const id of geoEditorialCorrectionIdsV1()) {
      if (/^GEO-(RIV|CLI|AGR|IND)-/.test(id)) continue; // their native text rejects any change to the options
      const q = find(id);
      const reversed = { ...q, options: [...q.options].reverse(), correctIndex: 3 - q.correctIndex };
      for (const language of LANGUAGES) {
        const normal = serve(q, language);
        const turned = referenceIds.has(id)
          ? localizeGeoReferenceQuestionV1(reversed, language as never)
          : localizeIndianGeoQuestionV1(reversed, language, id.slice(0, 11));
        expect(turned.options, `${id}:${language}`).toEqual([...normal.options].reverse());
        expect(turned.canonicalAnswer).toBe(normal.canonicalAnswer);
      }
    }
  });

  it("credits added topics to the editorial source only", () => {
    expect(GEO_ADDED_TOPIC_QUESTION_IDS_V1.size).toBe(5154);
    const [added] = GEO_ADDED_TOPIC_QUESTION_IDS_V1;
    expect(resolveGeoSourceIdsV1(added!, ["OLD"])).toEqual([GEO_ADDED_TOPIC_SOURCE_ID_V1]);
    expect(resolveGeoSourceIdsV1("GEO-SOI-001-CP003-Q013", ["OLD"])).toEqual(["OLD"]);
  });
});
