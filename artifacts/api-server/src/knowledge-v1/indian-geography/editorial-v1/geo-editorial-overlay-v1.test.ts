import { describe, expect, it } from "vitest";
import { GEO_RIV_001_QUESTION_STUDIO_CORPUS_V1 as RIV } from "../../../question-studio/engines/knowledge-v1-geo-riv-001-adapter-v1";
import { GEO_WAT_001_QUESTION_STUDIO_CORPUS_V1 as WAT } from "../../../question-studio/engines/knowledge-v1-geo-wat-001-adapter-v1";
import { GEO_SOI_001_QUESTION_STUDIO_CORPUS_V1 as SOI } from "../../../question-studio/engines/knowledge-v1-geo-soi-001-adapter-v1";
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
type Language = "en" | "hi" | "pa";
const LANGUAGES = ["en", "hi", "pa"] as const;
const main = [...RIV, ...WAT, ...SOI, ...CLI] as Q[];
const reference = [...LAK, ...MTP] as Q[];
const serve = (q: Q, language: Language) =>
  reference.includes(q)
    ? localizeGeoReferenceQuestionV1(q, language as never)
    : localizeIndianGeoQuestionV1(q, language, String(q.questionId).slice(0, 11));
const find = (id: string) => [...main, ...reference].find((q) => q.questionId === id)!;
const answer = (id: string, language: Language) => serve(find(id), language).options[find(id).correctIndex];

describe("Geography editorial overlay", () => {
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

  it("asks the same black-soil question in every language", () => {
    expect(answer("GEO-SOI-001-CP003-Q037", "en")).toBe("Cotton");
    expect(answer("GEO-SOI-001-CP003-Q037", "hi")).toBe("कपास");
    expect(answer("GEO-SOI-001-CP003-Q037", "pa")).toBe("ਕਪਾਹ");
    expect(answer("GEO-SOI-001-CP003-Q029", "hi")).toBe("काली मिट्टी");
    expect(answer("GEO-SOI-001-CP003-Q036", "en")).toBe("I, II and III");
    expect(answer("GEO-SOI-001-CP003-Q036", "hi")).toBe("I, II और III");
    expect(answer("GEO-SOI-001-CP003-Q036", "pa")).toBe("I, II ਅਤੇ III");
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
    for (const q of [...RIV, ...WAT, ...reference] as Q[]) {
      const served = serve(q, "pa");
      const text = [served.stem, ...served.options, served.explanation].join(" | ").replaceAll("ਅਟਲ ਭੂਜਲ ਯੋਜਨਾ", ""); // scheme name
      expect(text, q.questionId).not.toMatch(old);
      expect(text, q.questionId).not.toMatch(/[A-Za-z]{4,}/);
    }
  });

  it("asks direct exam-style questions in the reviewed chapters", () => {
    const old = {
      en: /satisfies both|described by both|chain\b|combination|Which one is it|closely linked|associated with|^Select |parent river|[a-z]\. Which (lake|pass|peak|waterfall|dam|method|drainage pattern)\b/,
      hi: /विवरण लागू|का संबंध कौन|संबंध-शृंखला|शृंखला सही/,
      pa: /ਵੇਰਵੇ ਢੁੱਕਦੇ|ਸਬੰਧ-ਲੜੀ|ਦਾ ਸਰੋਤ ਹੇਠ|ਜੋੜੀ ਦਾ ਸੰਬੰਧ/,
    } as const;
    for (const q of [...RIV, ...WAT, ...reference] as Q[]) {
      for (const language of LANGUAGES) {
        expect(serve(q, language).stem, `${q.questionId}:${language}`).not.toMatch(old[language]);
      }
    }
  });

  it("ends every statement question with the question itself", () => {
    for (const q of [...RIV, ...WAT, ...reference] as Q[]) {
      expect(serve(q, "en").stem.trim(), q.questionId).toMatch(/[?)]$|\d\. [^\n]+\.$/);
    }
  });

  it("credits added topics to the editorial source only", () => {
    expect(GEO_ADDED_TOPIC_QUESTION_IDS_V1.size).toBe(169);
    const [added] = GEO_ADDED_TOPIC_QUESTION_IDS_V1;
    expect(resolveGeoSourceIdsV1(added!, ["OLD"])).toEqual([GEO_ADDED_TOPIC_SOURCE_ID_V1]);
    expect(resolveGeoSourceIdsV1("GEO-SOI-001-CP003-Q037", ["OLD"])).toEqual(["OLD"]);
  });
});
