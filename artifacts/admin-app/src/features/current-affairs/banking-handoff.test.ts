import { describe, expect, it } from "vitest";

import { buildPickRequest, type HandoffHeadline } from "./ai-handoff";
import { unpickedBankingHeadlines } from "./banking-handoff";

const nabard: HandoffHeadline = {
  id: "nabard", title: "NABARD and AIIB sign a $200 million climate loan agreement",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348691&lang=2&reg=48",
  sourceName: "PIB Mumbai", summary: "", bankingReview: "Major loan, credit or development financing",
  relatedUrls: ["https://www.aiib.org/en/projects/details/india-nabard.html"],
};
const adb: HandoffHeadline = {
  id: "adb", title: "India and ADB sign $366.1 million in loans including Sikkim district roads",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348278&lang=1&reg=3",
  sourceName: "PIB Delhi", summary: "", bankingReview: "Major loan, credit or development financing",
};

describe("Gemini banking coverage", () => {
  it("flags both missed releases and clears each when it is selected or already in the draft", () => {
    const items = [nabard, adb];
    expect(unpickedBankingHeadlines(items, new Set(), new Set()).map((item) => item.id)).toEqual(["nabard", "adb"]);
    expect(unpickedBankingHeadlines(items, new Set(nabard.relatedUrls), new Set(["adb"]))).toEqual([]);
    expect(unpickedBankingHeadlines(items, new Set(["https://pib.gov.in/PressReleasePage.aspx?PRID=2348691&lang=1"]), new Set()).map((item) => item.id)).toEqual(["adb"]);
  });

  it("keeps flagged releases inside the Gemini export even when the source list exceeds its cap", () => {
    const routine = Array.from({ length: 450 }, (_, i) => ({ id: "other-" + i, url: "https://example.com/" + i, title: "Another headline", sourceName: "Example", summary: "" }));
    const result = buildPickRequest("2026-12-12", [...routine, nabard, adb], 0);
    expect(result).toContain('"id":"nabard"');
    expect(result).toContain('"id":"adb"');
    expect(result).toContain('"bankingReview":');
    expect(result).not.toContain('"id":"other-449"');
    expect(buildPickRequest("2026-12-12", [nabard, adb], 0, new Set(nabard.relatedUrls))).not.toContain('"id":"nabard"');
  });
});
