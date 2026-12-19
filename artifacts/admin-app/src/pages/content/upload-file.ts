export const labels = {
  question: "Question",
  a: "Option A",
  b: "Option B",
  c: "Option C",
  d: "Option D",
  answer: "Answer",
  explanation: "Explanation",
  language: "Language",
  ref: "Reference ID",
  subject: "Subject",
  chapter: "Chapter",
  topic: "Topic",
  difficulty: "Difficulty",
  type: "Question type",
  source: "Source",
  exam: "Exam name",
  year: "Exam year",
  questionImage: "Question image",
  explanationImage: "Explanation image",
  hint: "Hint",
  tags: "Tags",
  reference: "Reference",
};
export type Row = Record<keyof typeof labels, string>;
export const keys = Object.keys(labels) as (keyof Row)[];
export function csv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    value = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"' && (quoted || value === "")) {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && [",", "\n", "\r"].includes(c)) {
      row.push(value);
      value = "";
      if (row.length > 256) throw Error("Too many columns");
      if (c !== ",") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        rows.push(row);
        row = [];
        if (rows.length > 2001)
          throw Error("Split files larger than 2,000 rows");
      }
    } else value += c;
  }
  if (quoted) throw Error("Unclosed CSV quote. Check row " + (rows.length + 1));
  if (value || row.length) rows.push([...row, value]);
  return rows;
}
export function exportCsv(rows: string[][]) {
  return (
    "\uFEFF" +
    rows
      .map((r) =>
        r
          .map(
            (s) =>
              '"' +
              (/^\s*[=+\-@]/.test(s) ? "'" : "") +
              s.replace(/"/g, '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n")
  );
}
const decoder = new TextDecoder("utf-8", { fatal: true });
// Read worksheet values only. Never follow external links or execute formulas.
async function excel(buf: ArrayBuffer) {
  const b = new DataView(buf),
    u16 = (i: number) => b.getUint16(i, true),
    u32 = (i: number) => b.getUint32(i, true);
  let end = b.byteLength - 22;
  while (end >= 0 && u32(end) !== 0x06054b50) end--;
  if (end < 0 || u16(end + 10) > 2048)
    throw Error("Invalid or oversized XLSX archive");
  const files = new Map<string, number>();
  let pos = u32(end + 16);
  for (let i = 0; i < u16(end + 10); i++) {
    if (u32(pos) !== 0x02014b50) throw Error("Invalid XLSX directory");
    const name = decoder.decode(buf.slice(pos + 46, pos + 46 + u16(pos + 28)));
    files.set(name, pos);
    pos += 46 + u16(pos + 28) + u16(pos + 30) + u16(pos + 32);
  }
  let remaining = 24 * 1024 * 1024;
  async function xml(name: string) {
    const i = files.get(name);
    if (i === undefined) throw Error("Missing worksheet component " + name);
    const header = u32(i + 42),
      start = header + 30 + u16(header + 26) + u16(header + 28);
    if (
      u32(header) !== 0x04034b50 ||
      u16(i + 8) & 1 ||
      ![0, 8].includes(u16(i + 10)) ||
      u32(i + 24) > remaining
    )
      throw Error("Unsupported, encrypted or oversized workbook");
    const input = new Blob([buf.slice(start, start + u32(i + 20))]).stream();
    const reader = (
      u16(i + 10) === 8
        ? input.pipeThrough(new DecompressionStream("deflate-raw"))
        : input
    ).getReader();
    const chunks: BlobPart[] = [];
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      remaining -= value.byteLength;
      if (remaining < 0) {
        await reader.cancel();
        throw Error("Workbook expands beyond 24 MB");
      }
      chunks.push(new Uint8Array(value));
    }
    const source = await new Blob(chunks).text();
    if (/<!DOCTYPE/i.test(source)) throw Error("Invalid workbook XML");
    const doc = new DOMParser().parseFromString(source, "application/xml");
    if (doc.querySelector("parsererror")) throw Error("Malformed workbook XML");
    return doc;
  }
  const elements = (node: Document | Element, key: string) =>
    Array.from(node.getElementsByTagNameNS("*", key));
  const rich = (node: Element) =>
    elements(node, "t")
      .map((t) => t.textContent)
      .join("");
  const strings = files.has("xl/sharedStrings.xml")
    ? elements(await xml("xl/sharedStrings.xml"), "si").map(rich)
    : [];
  const sheet = elements(await xml("xl/workbook.xml"), "sheet")[0];
  const rel = elements(
    await xml("xl/_rels/workbook.xml.rels"),
    "Relationship",
  ).find((r) => r.getAttribute("Id") === sheet?.getAttribute("r:id"));
  const target = rel?.getAttribute("Target") || "";
  const doc = await xml(
    target.startsWith("/") ? target.slice(1) : "xl/" + target,
  );
  const rows: string[][] = [];
  for (const r of elements(doc, "row")) {
    const row: string[] = [];
    for (const cell of elements(r, "c")) {
      const col =
        (cell.getAttribute("r")?.match(/^[A-Z]+/)?.[0] || "")
          .split("")
          .reduce((n, c) => 26 * n + c.charCodeAt(0) - 64, 0) - 1;
      if (col < 0 || col >= 256) continue;
      const t = cell.getAttribute("t"),
        v = elements(cell, "v")[0]?.textContent ?? "";
      row[col] =
        t === "e" || elements(cell, "f").length
          ? ""
          : t === "s"
            ? (strings[Number(v)] ?? "")
            : t === "inlineStr"
              ? rich(cell)
              : v;
    }
    if (row.some((v) => v.trim())) {
      const number = Number(r.getAttribute("r")) || rows.length + 1;
      if (number > 2001) throw Error("Move the data to the first 2,001 rows");
      rows[number - 1] = row;
    }
    if (rows.length > 2001) throw Error("Split files larger than 2,000 rows");
  }
  return rows;
}
export async function parseFile(file: File) {
  if (!/\.(csv|xlsx)$/i.test(file.name) || file.size > 8 * 1024 * 1024)
    throw Error("Choose a CSV or XLSX up to 8 MB");
  const buf =
    typeof file.arrayBuffer === "function"
      ? await file.arrayBuffer()
      : await new Promise<ArrayBuffer>((resolve, reject) => {
          const reader = new FileReader();
          reader.onerror = () => reject(reader.error);
          reader.onload = () => resolve(reader.result as ArrayBuffer);
          reader.readAsArrayBuffer(file);
        });
  const [header, ...rows] = /\.csv$/i.test(file.name)
    ? csv(decoder.decode(buf))
    : await excel(buf);
  const key = (s: string) => s.toLowerCase().replace(/[\s_-]/g, "");
  const names = new Map(keys.map((k) => [key(labels[k]), k]));
  names.set("correctanswer", "answer");
  names.set("refid", "ref");
  const cols = header?.map((h) => names.get(key(h))) ?? [];
  const known = cols.filter(Boolean);
  if (!known.length || new Set(known).size !== known.length)
    throw Error("Use the template headers once each in the first row");
  const result = rows.flatMap((r, index) =>
    r?.some((v) => v.trim())
      ? [
          {
            ...Object.fromEntries(
              cols.flatMap((k, i) => (k ? [[k, r[i] ?? ""]] : [])),
            ),
            rowNo: index + 2,
          },
        ]
      : [],
  );
  if (!result.length || result.length > 2000)
    throw Error("Choose a file containing 1–2,000 data rows");
  return result;
}
