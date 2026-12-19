import { expect, it } from "vitest";
import { csv, exportCsv, parseFile } from "./upload-file";
it("handles quoted delimiters, escaped quotes and line breaks", () => {
  expect(csv('a,"b,b","a ""quote"""\r\n"c\nd",ਪੰਜਾਬ,हिंदी')).toEqual([
    ["a", "b,b", 'a "quote"'],
    ["c\nd", "ਪੰਜਾਬ", "हिंदी"],
  ]);
});
it("protects report cells from spreadsheet formulas", () => {
  expect(exportCsv([[" =1", "@test", "-9", "+1"]])).toBe(
    '\uFEFF"\' =1","\'@test","\'-9","\'+1"',
  );
});
it("rejects ambiguous headers and malformed CSV", async () => {
  expect(() => csv('a,"open')).toThrow();
  await expect(
    parseFile(new File(["Answer,Correct answer\nA,B"], "x.csv")),
  ).rejects.toThrow();
});
it("keeps incomplete rows and multilingual references", async () => {
  const rows = await parseFile(
    new File(
      ["\uFEFFQuestion,Reference ID,Language,Answer\nQ,1,pa,C\n\n,1,hi,"],
      "x.csv",
    ),
  );
  expect(rows).toEqual([
    { rowNo: 2, question: "Q", ref: "1", language: "pa", answer: "C" },
    { rowNo: 4, question: "", ref: "1", language: "hi", answer: "" },
  ]);
});
