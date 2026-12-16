// Percentage distractors built from the numbers in the question itself, so wrong
// options look like real slips (wrong base, forgetting to subtract from 100,
// adding instead of multiplying) instead of the answer nudged by 1 or 2.

const NUMBER = /-?\d[\d,]*\.?\d*/;
const SIMPLE_ANSWER = /^(\$\$)?\s*(Rs\.\s*|₹)?-?\d[\d,]*(\.\d+)?\s*(\\?%)?\s*(\$\$)?$/u;

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function parseNumber(text: string) {
  return Number(text.replace(/,/g, ""));
}

function decimalsOf(text: string) {
  const match = text.match(/\.(\d+)/);
  return match ? match[1]!.length : 0;
}

function stemNumbers(stem: string): number[] {
  const found = (stem.match(/\d[\d,]*\.?\d*/g) ?? []).map(parseNumber).filter((n) => Number.isFinite(n) && n > 0);
  return [...new Set(found)].sort((a, b) => a - b).slice(0, 6);
}

export function isSimplePctAnswer(answer: string) {
  return SIMPLE_ANSWER.test(answer.trim());
}

export function buildPctMistakeOptions(answer: string, stem: string, seed: string, count = 3): string[] {
  if (!isSimplePctAnswer(answer)) return [];
  const token = answer.match(NUMBER)?.[0];
  if (!token) return [];
  const correct = parseNumber(token);
  if (!Number.isFinite(correct) || correct <= 0) return [];
  const places = Math.min(2, decimalsOf(token));
  const isPercent = /%/.test(answer);
  const grouped = token.includes(",");
  const numbers = stemNumbers(stem);

  const raw: number[] = [];
  if (isPercent && correct < 100) raw.push(100 - correct);
  for (const a of numbers) {
    for (const b of numbers) {
      // Adding or subtracting only makes sense between two percentages.
      if (a < 100 && b < 100) raw.push(a + b, Math.abs(a - b));
      raw.push((a * b) / 100, (a / b) * 100, (a * (100 + b)) / 100, (a * (100 - b)) / 100, (a * 100) / (100 + b), (a * 100) / (100 - b));
    }
    if (a >= 100) raw.push(a);
    else raw.push(100 - a, a / 2, a * 2);
  }
  raw.push(correct * 2, correct / 2, correct * 1.1, correct * 0.9, correct * 1.25, correct * 0.75);

  const seen = new Set<number>();
  const pool: number[] = [];
  for (const value of raw) {
    if (!Number.isFinite(value) || value <= 0) continue;
    const rounded = Number(value.toFixed(places));
    if (Math.abs(rounded - value) > 1e-9 && places === 0) continue; // integers only for whole-number answers
    if (isPercent && (correct < 100 ? rounded >= 100 : rounded > correct * 4)) continue;
    if (rounded > correct * 6 || rounded < correct / 6) continue;
    if (Math.abs(rounded - correct) < Math.max(2, correct * 0.06)) continue;
    if (seen.has(rounded)) continue;
    seen.add(rounded);
    pool.push(rounded);
  }
  if (pool.length === 0) return [];

  // Prefer values from the question's own numbers (listed first); choose
  // deterministically so reruns give the same question.
  const picks: number[] = [];
  let state = hash(seed) || 1;
  const candidates = [...pool];
  while (picks.length < count && candidates.length) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const index = Math.floor((state / 4294967296) * Math.min(candidates.length, 8));
    const [value] = candidates.splice(index, 1);
    if (picks.every((p) => Math.abs(p - value!) >= Math.max(2, correct * 0.04))) picks.push(value!);
  }

  return picks.map((value) => {
    const body = grouped ? value.toLocaleString("en-US", { maximumFractionDigits: places }) : String(value);
    return answer.replace(NUMBER, body);
  });
}
