/** Sanitised inline images for generated spatial figures. */
function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

const SPATIAL_SVG_ALLOWED_TAGS = new Set([
  "svg",
  "g",
  "defs",
  "clippath",
  "marker",
  "rect",
  "line",
  "circle",
  "polygon",
  "polyline",
  "path",
  "text",
]);

function safeSpatialSvg(value: unknown, label: string): string {
  const svg = asText(value);
  if (!svg || svg.length > 100_000 || !/^<svg\b/i.test(svg) || !/<\/svg>$/i.test(svg)) {
    throw new Error(`${label} is not a bounded Spatial SVG document`);
  }
  if (
    /<\s*(?:script|foreignObject|iframe|object|embed|image|use|style|a)\b/i.test(svg) ||
    /\bon[a-z]+\s*=|\b(?:href|xlink:href)\s*=|javascript:|data:/i.test(svg)
  ) {
    throw new Error(`${label} contains disallowed active SVG content`);
  }
  for (const match of svg.matchAll(/<\/?\s*([a-zA-Z][a-zA-Z0-9:-]*)\b/g)) {
    const tag = String(match[1] ?? "").toLowerCase();
    if (!SPATIAL_SVG_ALLOWED_TAGS.has(tag)) {
      throw new Error(`${label} contains unsupported SVG element <${tag}>`);
    }
  }
  return svg;
}

function escapeHtmlAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function encodeGeneratedSpatialSvgImage(
  value: unknown,
  alt: string,
): string {
  const svg = safeSpatialSvg(value, alt);
  const encoded = Buffer.from(svg, "utf8").toString("base64");
  return `<img src="data:image/svg+xml;base64,${encoded}" alt="${escapeHtmlAttribute(alt)}" loading="lazy" />`;
}
