import { add, div, digits, fmt, mul, q, read, sub, type Q } from "../../../../../../question-studio/tsd-cp010-worked-explanations";

/**
 * Worked English steps for the CP-001/CP-002 QLs whose frozen explanation skips an
 * intermediate result or leaves the algebra implicit. Each builder re-derives the
 * answer from the frozen input and returns null on any disagreement, in which case
 * the frozen text is kept (after the generic tidy below).
 */
const num = (value: unknown): Q | null => {
  if (typeof value === "number" && Number.isFinite(value)) {
    const text = String(value);
    const [whole, frac = ""] = text.split(".");
    const den = 10n ** BigInt(frac.length);
    return q(BigInt((whole ?? "0") + frac), den);
  }
  return read(value);
};
const one = q(1n);
/** Compare the frozen answer text (decimal, fraction or mixed number) with the derived value exactly. */
function sameValue(answerText: string, value: Q): boolean {
  if (digits(answerText) === digits(fmt(value))) return true;
  const m = /^\s*(-?\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+)|\/(\d+))?/u.exec(answerText);
  if (!m) return false;
  let parsed = num(Number(m[1]));
  if (!parsed) return false;
  if (m[2]) parsed = add(parsed, q(BigInt(m[2]), BigInt(m[3]!)));
  else if (m[4]) parsed = div(parsed, q(BigInt(m[4])));
  return parsed.n * value.d === value.n * parsed.d;
}
const f = fmt;

/** Plain-text clean-up that never changes a number: LaTeX-lite, capital letters, repeated lines. */
export function tidyCp12ExplanationLines(lines: readonly string[]): string[] {
  const plain = lines.map((line) => line
    .replace(/\\\(|\\\)/gu, "")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/gu, "$1/$2")
    .replace(/\\times/gu, "×").replace(/\\div/gu, "÷").replace(/\\cdot/gu, "×")
    .replace(/([\d)])×(?=[\d(])/gu, "$1 × ").replace(/([\d)])÷(?=[\d(])/gu, "$1 ÷ ")
    .replace(/(\d)\/(\d+)([a-z])\b/gu, "($1/$2)$3")
    .replace(/^([a-z])(?![\s=:'’])/u, (m) => m.toUpperCase())
    .trim());
  const seen = new Set<string>();
  return plain.filter((line) => Boolean(line) && (seen.has(line) ? false : (seen.add(line), true)));
}

export function cp12WorkedLines(solveMode: string, input: unknown, answerText: string): string[] | null {
  const i = input as Record<string, unknown> | undefined;
  if (!i) return null;
  const g = (key: string) => num(i[key]);
  const steps: string[] = [];
  let result: Q | null = null;
  try {
    switch (solveMode) {
      case "referenceTripDistanceAtChangedConditions": {
        const D = g("knownDistance"), T = g("knownTime"), t = g("targetTime"); if (!D || !T || !t) return null;
        const v = div(D, T), vt = g("targetSpeed") ?? v;
        result = mul(vt, t);
        steps.push(`Speed on the first trip = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h.`);
        steps.push(vt.n * v.d === v.n * vt.d
          ? `At the same speed, distance in ${f(t)} hours = ${f(v)} × ${f(t)} = ${f(result)} km.`
          : `The second journey is at ${f(vt)} km/h, not the first speed, so distance = ${f(vt)} × ${f(t)} = ${f(result)} km.`);
        break;
      }
      case "referenceTripTimeAtChangedConditions": {
        const D = g("knownDistance"), T = g("knownTime"); if (!D || !T) return null;
        const D2 = g("targetDistance") ?? D, v = div(D, T), vt = g("targetSpeed") ?? v;
        result = div(D2, vt);
        steps.push(`Speed on the first trip = ${f(D)} ÷ ${f(T)} = ${f(v)} km/h.`);
        steps.push(vt.n * v.d === v.n * vt.d
          ? `At the same speed, time for ${f(D2)} km = ${f(D2)} ÷ ${f(v)} = ${f(result)} hours.`
          : `The new journey is at ${f(vt)} km/h, so time for ${f(D2)} km = ${f(D2)} ÷ ${f(vt)} = ${f(result)} hours.`);
        break;
      }
      case "speedByProportion": {
        const v = g("knownSpeed"), T = g("knownTime"), t = g("targetTime"); if (!v || !T || !t) return null;
        const dist = mul(v, T); result = div(dist, t);
        steps.push(`The distance is the same for both journeys: ${f(v)} × ${f(T)} = ${f(dist)} km.`,
          `Speed needed to cover ${f(dist)} km in ${f(t)} hours = ${f(dist)} ÷ ${f(t)} = ${f(result)} km/h.`);
        break;
      }
      case "unknownSegmentDistanceFromAverage": {
        const d1 = g("knownDistanceKm"), s1 = g("knownSpeedKmph"), A = g("overallAverageKmph"), s2 = g("unknownSpeedKmph"); if (!d1 || !s1 || !A || !s2) return null;
        const t1 = div(d1, s1), c0 = mul(A, t1), cx = div(A, s2);
        const lhs = sub(one, cx), rhs = sub(c0, d1);
        if (lhs.n === 0n) return null;
        result = div(rhs, lhs);
        steps.push(`Time on the first part = ${f(d1)} ÷ ${f(s1)} = ${f(t1)} hours.`,
          `Let the second distance be x km. Total distance = ${f(d1)} + x, and total time = ${f(t1)} + x ÷ ${f(s2)}.`,
          `Average speed = total distance ÷ total time, so ${f(d1)} + x = ${f(A)} × (${f(t1)} + x ÷ ${f(s2)}).`,
          `Multiply out: ${f(d1)} + x = ${f(c0)} + ${f(cx)}x.`,
          `Bring the x terms together: x − ${f(cx)}x = ${f(c0)} − ${f(d1)}, so ${f(lhs)}x = ${f(rhs)}.`,
          `x = ${f(rhs)} ÷ ${f(lhs)} = ${f(result)} km.`);
        break;
      }
      case "unknownRoundTripLegSpeedFromAverage": {
        const s = g("knownLegSpeedKmph"), A = g("overallAverageKmph"); if (!s || !A) return null;
        const twoOverA = div(q(2n), A), invS = div(one, s), invX = sub(twoOverA, invS);
        if (invX.n <= 0n) return null;
        result = div(one, invX);
        const known = i.unknownLeg === "OUTWARD" ? "return" : "outward";
        steps.push(`Let the one-way distance be d km, so the whole trip is 2d km. The ${known} leg takes d ÷ ${f(s)} hours and the unknown leg takes d ÷ x hours.`,
          `Average speed = 2d ÷ (d ÷ ${f(s)} + d ÷ x) = ${f(A)}. The d cancels: 2 ÷ (1/${f(s)} + 1/x) = ${f(A)}.`,
          `So 1/${f(s)} + 1/x = 2 ÷ ${f(A)} = ${f(twoOverA)}.`,
          `1/x = ${f(twoOverA)} − ${f(invS)} = ${f(invX)}.`,
          `x = ${f(result)} km/h.`);
        break;
      }
      case "oneWayDistanceFromRoundTripData": {
        const o = g("outwardSpeedKmph"), r = g("returnSpeedKmph"), T = g("totalTimeHours"); if (!o || !r || !T) return null;
        const sum = add(div(one, o), div(one, r)); result = div(T, sum);
        steps.push(`Let the one-way distance be d km: outward time = d ÷ ${f(o)} and return time = d ÷ ${f(r)}.`,
          `Total time: d ÷ ${f(o)} + d ÷ ${f(r)} = ${f(T)}, so d × (1/${f(o)} + 1/${f(r)}) = ${f(T)}.`,
          `1/${f(o)} + 1/${f(r)} = ${f(sum)}, so d × ${f(sum)} = ${f(T)}.`,
          `d = ${f(T)} ÷ ${f(sum)} = ${f(result)} km.`);
        break;
      }
      case "distanceRatioFromAverageAndSpeeds": {
        const s1 = g("firstSpeedKmph"), s2 = g("secondSpeedKmph"), A = g("overallAverageKmph"); if (!s1 || !s2 || !A) return null;
        if (i.ratioKind === "TIME") {
          const a = sub(s2, A), b = sub(A, s1);
          if (a.n <= 0n || b.n <= 0n) return null;
          const r = div(a, b); result = r;
          steps.push(`Let the times at ${f(s1)} and ${f(s2)} km/h be t₁ and t₂. Average speed = (${f(s1)}t₁ + ${f(s2)}t₂) ÷ (t₁ + t₂) = ${f(A)}.`,
            `So ${f(s1)}t₁ + ${f(s2)}t₂ = ${f(A)}t₁ + ${f(A)}t₂, which gives t₁ × (${f(A)} − ${f(s1)}) = t₂ × (${f(s2)} − ${f(A)}).`,
            `${f(A)} − ${f(s1)} = ${f(b)} and ${f(s2)} − ${f(A)} = ${f(a)}, so t₁ : t₂ = ${f(a)} : ${f(b)} = ${r.n} : ${r.d}.`);
          return digits(answerText) === `${r.n},${r.d}` ? steps : null;
        }
        const a = sub(div(one, A), div(one, s2)), b = sub(div(one, s1), div(one, A));
        if (a.n <= 0n || b.n <= 0n) return null;
        const r = div(a, b); result = r;
        steps.push(`Let the distances at ${f(s1)} and ${f(s2)} km/h be d₁ and d₂. Total time = d₁ ÷ ${f(s1)} + d₂ ÷ ${f(s2)}, and it also equals (d₁ + d₂) ÷ ${f(A)}.`,
          `Collect the terms: d₁ × (1/${f(s1)} − 1/${f(A)}) = d₂ × (1/${f(A)} − 1/${f(s2)}).`,
          `1/${f(s1)} − 1/${f(A)} = ${f(b)} and 1/${f(A)} − 1/${f(s2)} = ${f(a)}, so d₁ : d₂ = ${f(a)} : ${f(b)} = ${r.n} : ${r.d}.`);
        return digits(answerText) === `${r.n},${r.d}` ? steps : null;
      }
      default:
        return null;
    }
  } catch { return null; }
  if (!result || !sameValue(answerText, result)) return null;
  return steps;
}
