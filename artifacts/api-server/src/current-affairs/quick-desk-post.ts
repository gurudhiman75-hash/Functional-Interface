// The Quick Desk article: a hand-picked, ordered list of stories stored as the
// Markdown body of one learning resource, and read back from it for editing.
export type QuickDeskItem = { title: string; note: string; url: string; sourceName: string };

export const QUICK_DESK_MAX_ITEMS = 60;

// The student renderer treats these characters as formatting, so they are
// neutralised in typed or fetched text.
const clean = (value: unknown, max: number) => String(value ?? "")
  .replace(/\[/g, "(").replace(/\]/g, ")").replace(/[`*]/g, "")
  .replace(/\s+/g, " ").trim().replace(/^[#>\s]+/, "").slice(0, max).trim();

function cleanUrl(value: unknown) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  let url: URL;
  try { url = new URL(text); } catch { throw new Error("A story has an invalid source link"); }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Source links must be web addresses");
  return url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29");
}

export function normalizeQuickDeskItems(input: unknown): QuickDeskItem[] {
  if (!Array.isArray(input) || input.length === 0) throw new Error("Add at least one story before publishing");
  if (input.length > QUICK_DESK_MAX_ITEMS) throw new Error(`Publish at most ${QUICK_DESK_MAX_ITEMS} stories in one day`);
  return input.map((raw) => {
    const item = (raw ?? {}) as Record<string, unknown>;
    const title = clean(item.title, 300);
    if (!title) throw new Error("Every story needs a headline");
    const url = cleanUrl(item.url);
    return { title, note: clean(item.note, 1200), url, sourceName: url ? clean(item.sourceName, 120) || "Source" : "" };
  });
}

export function renderQuickDeskMarkdown(items: QuickDeskItem[]) {
  return items.map((item, index) => [
    `## ${index + 1}. ${item.title}`,
    item.note,
    item.url ? `[Source: ${item.sourceName}](${item.url})` : "",
  ].filter(Boolean).join("\n\n")).join("\n\n");
}

export function parseQuickDeskMarkdown(markdown: string): QuickDeskItem[] {
  const items: QuickDeskItem[] = [];
  for (const line of markdown.split("\n").map((value) => value.trim()).filter(Boolean)) {
    const heading = line.match(/^## \d+\. (.+)$/);
    if (heading) {
      items.push({ title: heading[1], note: "", url: "", sourceName: "" });
      continue;
    }
    const current = items.at(-1);
    if (!current) continue;
    const source = line.match(/^\[Source: (.+)\]\((https?:[^)]+)\)$/);
    if (source) {
      current.sourceName = source[1];
      current.url = source[2];
    } else {
      current.note = current.note ? `${current.note} ${line}` : line;
    }
  }
  return items;
}
