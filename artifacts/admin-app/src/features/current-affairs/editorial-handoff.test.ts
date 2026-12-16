import { describe, expect, it } from "vitest";

import { buildPickRequest, type HandoffHeadline } from "./ai-handoff";
import { editorialCoverage, readCoverageSkips, writeCoverageSkips } from "./editorial-handoff";

const award: HandoffHeadline = {
  id: "award-1", title: "President presents Shilp Guru and National Handicrafts Awards for the year 2025",
  url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2348282&lang=1&reg=3",
  sourceName: "PIB Delhi", summary: "", priorityReview: "Awards and honours",
};
const awardOther: HandoffHeadline = {
  ...award, id: "award-2", title: "Droupadi Murmu confers Shilp Guru and National Handicrafts Awards for the year 2025",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348461&lang=2&reg=48",
};
const scheme: HandoffHeadline = {
  id: "scheme", title: "UP CM launches Kamal Yojana portal", url: "https://newsonair.gov.in/up-cm-yogi-adityanath-launches-portal-for-cm-kamal-yojana/",
  sourceName: "Akashvani", summary: "", priorityReview: "State and Punjab schemes",
};

describe("priority coverage review before Gemini export", () => {
  it("groups the two official award releases and recognizes any picked URL", () => {
    const items = [award, awardOther, scheme];
    const groups = editorialCoverage(items, new Set(), new Set(), new Set());
    expect(groups.map((group) => group.status)).toEqual(["needs_review", "needs_review"]);
    expect(groups[0]?.headlines.map((item) => item.id)).toEqual(["award-1", "award-2"]);
    expect(editorialCoverage(items, new Set(), new Set(["award-2"]), new Set())[0]?.status).toBe("picked");
    expect(editorialCoverage(items, new Set(["https://pib.gov.in/PressReleasePage.aspx?PRID=2348461&lang=1"]), new Set(), new Set())[0]?.status).toBe("picked");
  });

  it("retains a deliberate choice on this edition only, and restores it to review", () => {
    const map = new Map<string, string>();
    const storage = { getItem: (key: string) => map.get(key) ?? null, setItem: (key: string, value: string) => void map.set(key, value) };
    const keys = editorialCoverage([award, awardOther], new Set(), new Set(), new Set())[0]!.keys;
    expect(writeCoverageSkips("2026-12-11", new Set(keys), storage)).toBe(true);
    expect(editorialCoverage([awardOther], new Set(), new Set(), readCoverageSkips("2026-12-11", storage))[0]?.status).toBe("skipped");
    expect(editorialCoverage([awardOther], new Set(), new Set(), readCoverageSkips("2026-12-12", storage))[0]?.status).toBe("needs_review");
    expect(writeCoverageSkips("2026-12-11", new Set(), storage)).toBe(true);
    expect(readCoverageSkips("2026-12-11", storage).size).toBe(0);
    expect(writeCoverageSkips("2026-12-11", new Set(keys), { setItem: () => { throw new Error("disabled"); } })).toBe(false);
  });

  it("includes official priority outside the old raw headline cap and imposes no editorial quota", () => {
    const routine = Array.from({ length: 420 }, (_, i) => ({ id: "other-" + i, url: "https://example.test/" + i, title: "Other headline", sourceName: "Other source", summary: "" }));
    const request = buildPickRequest("2026-12-11", [...routine, award], 0);
    expect(request).toContain('"id":"award-1"');
    expect(request).toContain("No category quotas.");
    expect(buildPickRequest("2026-12-11", [award, scheme], 0, new Set([award.url]))).not.toContain('"id":"award-1"');
  });
});
