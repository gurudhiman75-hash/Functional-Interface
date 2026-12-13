import { fmt } from "./common";
import type { Di011Datum, Di011Display, Di011Stimulus } from "./types";

function esc(value: unknown): string {
  return String(value).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]!));
}
const FONT = `font-family="'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Gurmukhi', Arial, sans-serif"`;

function wrap(text: string, max = 50): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max && line) { lines.push(line); line = word; } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}
function title(text: string, x: number, y: number): { svg: string; height: number } {
  const lines = wrap(text);
  return { svg: lines.map((l, i) => `<text x="${x}" y="${y + 18 + i * 18}" font-size="14" font-weight="700">${esc(l)}</text>`).join(""), height: lines.length * 18 + 8 };
}
function rawValue(row: Di011Datum, display: Di011Display): string {
  if (display.field === "split") return `${row.b}:${row.c}`;
  return String(display.field === "a" ? row.a : row.b);
}
function shownValue(row: Di011Datum, display: Di011Display): string {
  if (display.field === "split") return `${row.b} : ${row.c}`;
  const v = display.field === "a" ? row.a : row.b;
  return `${fmt(v)}${display.suffix ?? ""}`;
}
function numeric(row: Di011Datum, display: Di011Display): number { return display.field === "a" ? row.a : row.b; }

function tablePanel(s: Di011Stimulus, d: Di011Display, side: "left" | "right", x: number, y: number, w: number): string {
  const t = title(d.title, x, y);
  const top = y + t.height + 4, rowH = 32;
  const out = [t.svg, `<rect x="${x}" y="${top}" width="${w}" height="${rowH * (s.rows.length + 1)}" fill="white" stroke="#777"/>`,
    `<rect x="${x}" y="${top}" width="${w}" height="${rowH}" fill="#f1f1f1" stroke="#777"/>`,
    `<text x="${x + 12}" y="${top + 21}" font-size="13" font-weight="700">${esc(s.categoryHeader)}</text>`,
    `<text x="${x + w - 16}" y="${top + 21}" font-size="13" font-weight="700" text-anchor="end">${esc(d.header)}</text>`];
  s.rows.forEach((row, i) => {
    const yy = top + rowH * (i + 1);
    out.push(`<line x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}" stroke="#ccc"/>`);
    out.push(`<text x="${x + 12}" y="${yy + 21}" font-size="13">${esc(row.category)}</text>`);
    out.push(`<text x="${x + w - 16}" y="${yy + 21}" font-size="13" text-anchor="end" data-${side}-value="${esc(rawValue(row, d))}">${esc(shownValue(row, d))}</text>`);
  });
  return out.join("");
}

function axisRange(values: number[]): [number, number] {
  const lo = Math.min(0, ...values), hi = Math.max(0, ...values);
  const span = hi - lo || 1;
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000].find((s) => span / s <= 6) ?? 10000;
  return [Math.floor(lo / step) * step, Math.ceil((hi * 1.08) / step) * step];
}
function gridAndAxis(x: number, top: number, w: number, h: number, lo: number, hi: number): string {
  const out: string[] = [];
  const steps = 5;
  for (let k = 0; k <= steps; k += 1) {
    const v = lo + ((hi - lo) * k) / steps;
    const yy = top + h - (h * (v - lo)) / (hi - lo);
    out.push(`<line x1="${x + 48}" y1="${yy}" x2="${x + w - 8}" y2="${yy}" stroke="${v === 0 ? "#555" : "#e4e4e4"}"/>`);
    out.push(`<text x="${x + 42}" y="${yy + 4}" font-size="11" text-anchor="end">${esc(fmt(v))}</text>`);
  }
  out.push(`<line x1="${x + 48}" y1="${top}" x2="${x + 48}" y2="${top + h}" stroke="#555"/>`);
  return out.join("");
}

function barPanel(s: Di011Stimulus, d: Di011Display, side: "left" | "right", x: number, y: number, w: number): string {
  const t = title(d.title, x, y);
  const top = y + t.height + 14, h = 250;
  const values = s.rows.map((r) => numeric(r, d));
  const [lo, hi] = axisRange(values);
  const slot = (w - 64) / values.length, bw = slot * 0.55;
  const zeroY = top + h - (h * (0 - lo)) / (hi - lo);
  const bars = values.map((v, i) => {
    const bx = x + 56 + i * slot + (slot - bw) / 2;
    const vy = top + h - (h * (v - lo)) / (hi - lo);
    const by = Math.min(vy, zeroY), bh = Math.abs(zeroY - vy);
    return `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#c9d6e8" stroke="#4a5d78"/>`
      + `<text x="${bx + bw / 2}" y="${by - 5}" text-anchor="middle" font-size="12" data-${side}-value="${v}">${esc(fmt(v))}${esc(d.suffix ?? "")}</text>`
      + `<text x="${bx + bw / 2}" y="${top + h + 18}" text-anchor="middle" font-size="11">${esc(s.rows[i]!.category)}</text>`;
  });
  return t.svg + gridAndAxis(x, top, w, h, lo, hi) + bars.join("");
}

function linePanel(s: Di011Stimulus, d: Di011Display, side: "left" | "right", x: number, y: number, w: number): string {
  const t = title(d.title, x, y);
  const top = y + t.height + 14, h = 250;
  const values = s.rows.map((r) => numeric(r, d));
  const [lo, hi] = axisRange(values);
  const slot = (w - 64) / values.length;
  const pts = values.map((v, i) => [x + 56 + i * slot + slot / 2, top + h - (h * (v - lo)) / (hi - lo), v] as const);
  const out = [t.svg, gridAndAxis(x, top, w, h, lo, hi), `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(" ")}" fill="none" stroke="#4a5d78" stroke-width="2"/>`];
  pts.forEach((p, i) => {
    const label = `${p[2] > 0 && d.suffix === "%" && values.some((v) => v < 0) ? "+" : ""}${fmt(p[2])}${d.suffix ?? ""}`;
    out.push(`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="white" stroke="#4a5d78" stroke-width="2"/>`);
    out.push(`<text x="${p[0]}" y="${p[1] - 9}" text-anchor="middle" font-size="12" data-${side}-value="${p[2]}">${esc(label)}</text>`);
    out.push(`<text x="${p[0]}" y="${top + h + 18}" text-anchor="middle" font-size="11">${esc(s.rows[i]!.category)}</text>`);
  });
  return out.join("");
}

function piePanel(s: Di011Stimulus, d: Di011Display, side: "left" | "right", x: number, y: number, w: number): string {
  const t = title(d.title, x, y);
  const cx = x + w / 2, cy = y + t.height + 150, r = 105;
  const shades = ["#c9d6e8", "#e8d9c9", "#d3e8c9", "#e8c9d6", "#dcd3ec"];
  let a = -Math.PI / 2;
  const out = [t.svg];
  s.rows.forEach((row, i) => {
    const v = numeric(row, d);
    const frac = v / 100, b = a + frac * Math.PI * 2;
    const x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a), x2 = cx + r * Math.cos(b), y2 = cy + r * Math.sin(b);
    const mid = (a + b) / 2;
    out.push(`<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${shades[i % shades.length]}" stroke="#555"/>`);
    out.push(`<text x="${cx + r * 0.62 * Math.cos(mid)}" y="${cy + r * 0.62 * Math.sin(mid) + 4}" text-anchor="middle" font-size="12" font-weight="700" data-${side}-value="${v}">${v}%</text>`);
    const lx = cx + (r + 16) * Math.cos(mid), ly = cy + (r + 16) * Math.sin(mid) + 4;
    out.push(`<text x="${lx}" y="${ly}" text-anchor="${Math.cos(mid) > 0.2 ? "start" : Math.cos(mid) < -0.2 ? "end" : "middle"}" font-size="11">${esc(row.category)}</text>`);
    a = b;
  });
  return out.join("");
}

function panel(s: Di011Stimulus, side: "left" | "right", x: number, y: number, w: number): string {
  const d = side === "left" ? s.left : s.right;
  if (d.kind === "pie") return piePanel(s, d, side, x, y, w);
  if (d.kind === "bar") return barPanel(s, d, side, x, y, w);
  if (d.kind === "line") return linePanel(s, d, side, x, y, w);
  return tablePanel(s, d, side, x, y, w);
}

export function renderDi011MixedSvg(s: Di011Stimulus): string {
  const width = 1000, height = 480, gap = 30, pw = (width - gap - 40) / 2;
  const head = [
    `<text x="20" y="28" font-size="18" font-weight="700">${esc(s.title)}</text>`,
    `<text x="20" y="50" font-size="13">${esc(s.instruction)}</text>`,
    s.note ? `<text x="20" y="72" font-size="13" font-weight="700" data-note="true">${esc(s.note)}</text>` : "",
  ].join("");
  const top = s.note ? 84 : 66;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(s.title)}" ${FONT} data-pair-kind="${s.pairKind}" data-language="${s.language}"><rect width="100%" height="100%" fill="white"/>${head}${panel(s, "left", 20, top, pw)}${panel(s, "right", 20 + pw + gap, top, pw)}</svg>`;
}
