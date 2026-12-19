import { webcrypto } from "node:crypto";
import { expect, it, vi, afterEach, beforeEach } from "vitest";
import type {
  QuestionStudioRun,
  QuestionStudioReviewPage,
  QuestionStudioReviewQuery,
  NativeEditorialState,
} from "./api";
import { exportReview, readReview, guidance } from "./review-exchange";
beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
});
afterEach(() => {
  vi.unstubAllGlobals();
});
function fixture(n = 1) {
  const runs = Array.from({ length: n }, (_, i) => {
    const id = "00000000-0000-4000-8000-" + String(i).padStart(12, "0");
    const q = {
      stem: "25% of 240?",
      options: ["-40", "50", "60", "80"],
      correctIndex: 2,
      explanation: "240 × 25/100 = 60",
    };
    const item = {
      id: "i" + i,
      generationRunId: id,
      itemNumber: 1,
      currentVersionNumber: 2,
      payload: { ...q, language: "en", difficultyLabel: "Medium" },
      reviewerUserId: "private-user",
      savedNativeReview: {
        version: 2,
        itemId: "i" + i,
        variants: [
          {
            ...q,
            language: "hi",
            status: "verified",
            stem: "240 का 25% कितना है?",
          },
          {
            ...q,
            language: "pa",
            status: "verified",
            stem: "240 ਦਾ 25% ਕਿੰਨਾ ਹੈ?",
          },
        ],
      },
    };
    return {
      id,
      publicCode: "R" + i,
      requestSnapshot: { subject: "Quant", internal: "private-parameter" },
      reviewSummary: { total: 1 },
      items: [item],
    } as unknown as QuestionStudioRun;
  });
  const page = async (query: QuestionStudioReviewQuery) =>
    ({
      runs: runs.filter((r) => query.runIds?.split(",").includes(r.id)),
    }) as QuestionStudioReviewPage;
  const readers = {
    page,
    supports: () => false,
    preview: async () => {
      throw Error("unexpected preview");
    },
  };
  const download = (selected?: string[], multi = true) =>
    exportReview(
      runs.map((r) => r.id),
      selected,
      readers,
      multi,
      guidance,
      () => {},
    );
  return { runs, page, readers, download };
}
it("round trips all languages, LaTeX and negative options without exporting reviewer details", async () => {
  const { download, page } = fixture();
  const { data } = await download();
  expect(data.includes("private-")).toBe(false);
  const doc = JSON.parse(data);
  doc.groups[0].versions[0].explanation = "Step 1\n$\\frac{240}{4}=60$";
  const rows = await readReview(JSON.stringify(doc), page);
  expect(rows.map((r) => r.language)).toEqual(["en", "hi", "pa"]);
  expect(rows.map((r) => r.answer)).toEqual(["C", "C", "C"]);
  expect(rows[0].a).toBe("-40");
  expect(rows[0].explanation).toBe(doc.groups[0].versions[0].explanation);
  expect(rows[2].question).toBe("240 ਦਾ 25% ਕਿੰਨਾ ਹੈ?");
  expect(new Set(rows.map((r) => r.ref)).size).toBe(1);
});
it("handles batches across request chunks and selected items only", async () => {
  const { download } = fixture(51);
  expect((await download()).count).toBe(51);
  expect((await download(["i50", "i2"], false)).rows).toBe(2);
});
it("keeps Punjabi-only sources independent", async () => {
  const { runs, page, download } = fixture();
  runs[0].items[0].payload!.language = "pa";
  expect(
    (await readReview((await download()).data, page)).map((r) => r.language),
  ).toEqual(["pa"]);
});
it("uses the latest saved editorial draft", async () => {
  const { runs, page, readers } = fixture();
  const editorial = async () =>
    ({
      itemId: "i0",
      version: 2,
      locales: [
        {
          language: "pa",
          stem: "ਸਵਾਲ",
          options: ["-40", "50", "60", "80"],
          correctIndex: 2,
          explanation: "ਹੱਲ",
        },
      ],
    }) as NativeEditorialState;
  const pack = await exportReview(
    [runs[0].id],
    undefined,
    { ...readers, editorial },
    true,
    guidance,
    () => {},
  );
  expect((await readReview(pack.data, page))[2].question).toBe("ਸਵਾਲ");
});
it("detects dropped translations, changed keys, repeated IDs and obsolete versions", async () => {
  const { runs, page, download } = fixture();
  const { data } = await download();
  for (const mutate of ["remove", "answer", "duplicate"]) {
    const doc = JSON.parse(data);
    if (mutate === "remove") doc.groups[0].versions.pop();
    if (mutate === "answer") doc.groups[0].versions[0].answer = "B";
    if (mutate === "duplicate") doc.groups.push(doc.groups[0]);
    await expect(readReview(JSON.stringify(doc), page)).rejects.toThrow();
  }
  runs[0].items[0].currentVersionNumber++;
  await expect(readReview(data, page)).rejects.toThrow();
});
it("holds flagged questions and swapped options for manual review", async () => {
  const { page, download } = fixture();
  const doc = JSON.parse((await download()).data);
  doc.groups[0].versions[1].reviewNote = "Check units";
  doc.groups[0].versions[0].options.reverse();
  const rows = await readReview(JSON.stringify(doc), page);
  expect(rows[0].explanation).toBe("");
  expect(rows[1].explanation).toBe("");
  expect(rows[1].reference.includes("Check units")).toBe(true);
});
it("warns rather than dropping diagrams silently", async () => {
  const { runs, download } = fixture(2);
  runs[0].items[0].payload!.stimulusSvgs = ["<svg/>"];
  const output = await download();
  expect(output.omitted).toBe(1);
  expect(output.warnings.length).toBe(1);
});
it("rejects stale native snapshots and incomplete pages", async () => {
  const { runs, download } = fixture();
  runs[0].items[0].savedNativeReview!.version = 1;
  await expect(download()).rejects.toThrow();
  runs[0].reviewSummary.total++;
  await expect(download()).rejects.toThrow();
});
it("holds a changed correct option even when the answer letter survives", async () => {
  const { page, download } = fixture();
  const doc = JSON.parse((await download()).data);
  doc.groups[0].versions[2].options[2] = "65";
  const rows = await readReview(JSON.stringify(doc), page);
  expect(rows[2].explanation).toBe("");
  expect(rows[2].reference.includes("Original answer: 60")).toBe(true);
});
