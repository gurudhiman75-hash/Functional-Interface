// Readable text of a news or government article page, used for local drafting.
import { extractPrimaryPageText } from "./primary-fact-extraction";

const flatten = (html: string) => extractPrimaryPageText(`<body>${html}</body>`).replace(/\s+/g, " ").trim();

/** Structured article data that publishers embed in their pages. */
function structuredArticle(html: string): { body: string; paywalled: boolean } {
  let body = "";
  let paywalled = false;
  const visit = (node: unknown, depth: number) => {
    if (!node || typeof node !== "object" || depth > 6) return;
    const record = node as Record<string, unknown>;
    if (String(record.isAccessibleForFree).toLowerCase() === "false") paywalled = true;
    if (typeof record.articleBody === "string" && record.articleBody.length > body.length) body = record.articleBody;
    Object.values(record).forEach((value) => visit(value, depth + 1));
  };
  for (const match of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { visit(JSON.parse(match[1]!), 0); } catch { /* ignore malformed blocks */ }
  }
  return { body: body ? flatten(body) : "", paywalled };
}

export function hasHeadline(html: string, headline: string) {
  const words = [...new Set(headline.toLowerCase().match(/[\p{L}\p{M}\p{N}]{4,}/gu) ?? [])];
  const lower = html.toLowerCase();
  return words.length > 0 && words.filter((word) => lower.includes(word)).length / words.length >= 0.6;
}

export function articleText(html: string): { text: string; paywalled: boolean } {
  const structured = structuredArticle(html);
  // Subscriber-only articles are left alone, whatever the page happens to contain.
  if (structured.paywalled) return { text: "", paywalled: true };
  if (structured.body.length >= 400) return { text: structured.body, paywalled: false };
  const visible = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|nav|header|footer|aside)\b[\s\S]*?<\/\1>/gi, " ");
  // Menus and captions are short, so only paragraph-length blocks are kept.
  const paragraphs = [...visible.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => flatten(match[1]!)).filter((paragraph) => paragraph.length >= 60);
  return { text: [...new Set(paragraphs)].join("\n"), paywalled: false };
}
