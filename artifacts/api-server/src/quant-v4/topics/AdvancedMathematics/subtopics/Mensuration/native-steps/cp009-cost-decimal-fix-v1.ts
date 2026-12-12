// MEN-002-QL-111 / QL-112 with π = 3.14: the frozen source keeps the cost as an exact fraction such as
// ₹8,478/25. A later display step turns every "a/b" into a decimal, and it reads only the digits after
// the thousands comma, so 8,478/25 (= ₹339.12) is shown as "₹8,19.12". The stored key is right; the
// shown amounts are wrong. This wrapper rebuilds the amounts from the stem and leaves frozen files alone.

const FACTOR: Record<string, number> = { "MEN-002-QL-111": 4, "MEN-002-QL-112": 2 };
const DISTRACTOR_FACTORS: Record<string, number[]> = { "MEN-002-QL-111": [2, 3, 8, 1], "MEN-002-QL-112": [4, 3, 1, 8] };

const fmt = (v: number) => {
  const cents = Math.round(v * 100);
  const whole = cents % 100 === 0;
  return `₹${(cents / 100).toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
};

export interface CostFixable {
  patternId: string;
  stem: string;
  options: string[];
  answer: string;
  correctIndex?: number;
  optionDetails?: Array<{ label: string; text: string; isCorrect: boolean; misconceptionId: string | null }>;
}

export function repairCp009DecimalCost<T extends CostFixable>(q: T, stemEn: string = q.stem): T {
  const factor = FACTOR[q.patternId];
  if (!factor || !/3\.14/.test(stemEn)) return q;
  const r = /radius (?:of )?(?:\$)?(\d+(?:\.\d+)?)/.exec(stemEn)?.[1];
  const rate = /₹\s*(\d+(?:\.\d+)?)/.exec(stemEn)?.[1];
  if (!r || !rate) return q;
  const base = 3.14 * Number(r) * Number(r) * Number(rate);
  const correct = fmt(factor * base);
  const wrong: string[] = [];
  for (const f of DISTRACTOR_FACTORS[q.patternId]!) {
    const t = fmt(f * base);
    if (t !== correct && !wrong.includes(t)) wrong.push(t);
    if (wrong.length === 3) break;
  }
  if (wrong.length < 3) return q;
  const at = typeof q.correctIndex === "number" && q.correctIndex >= 0 && q.correctIndex < 4 ? q.correctIndex : q.options.indexOf(q.answer);
  if (at < 0) return q;
  const options: string[] = [];
  let w = 0;
  for (let i = 0; i < 4; i++) options.push(i === at ? correct : wrong[w++]!);
  return {
    ...q,
    options,
    answer: correct,
    optionDetails: q.optionDetails?.map((d, i) => ({ ...d, text: options[i]!, isCorrect: i === at })),
  };
}
