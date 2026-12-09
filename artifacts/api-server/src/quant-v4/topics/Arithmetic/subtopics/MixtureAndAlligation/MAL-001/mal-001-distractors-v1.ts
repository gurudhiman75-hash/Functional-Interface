/**
 * MAL-001 wrong-option repair (distractors v1).
 *
 * Many wrong options in this chapter only repeat a number printed in the
 * question (the target price, a given quantity, the capacity). A student can
 * reject those without solving anything, so they test nothing. This overlay
 * replaces them with answers that a real slip produces: weights or ratio used
 * the wrong way round, a plain average instead of a weighted one, the other
 * component changed, a part reported instead of the whole, and so on.
 *
 * Rules:
 * - Runs on the English question, before hi/pa localisation, so all three
 *   languages show the same numbers in the same positions.
 * - The correct option, its text and its index never change.
 * - A wrong option is replaced only when every number in it already appears
 *   in the question. At most one such "copied number" option is kept, and only
 *   when it is a classic trap listed for that question (for example "total
 *   left unchanged" in evaporation).
 * - A replacement must be a positive value in the same form as the answer
 *   (whole number for whole-number answers), must not equal the answer or any
 *   other option, must not itself be a copied number, and must stay within a
 *   sensible range of the answer. If no candidate qualifies the old option is
 *   kept.
 * - Each candidate is computed from the question's own state, and the
 *   overlay re-derives the correct answer from that state first; when the
 *   derived answer disagrees with the frozen answer the question is left as
 *   it is.
 */

interface Fr { readonly n: number; readonly d: number }
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fr = (n: number, d = 1): Fr => {
  if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) throw new Error("bad rational");
  if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("bad rational");
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const add = (a: Fr, b: Fr) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Fr, b: Fr) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Fr, b: Fr) => fr(a.n * b.n, a.d * b.d);
const div = (a: Fr, b: Fr) => {
  if (b.n === 0) throw new Error("divide by zero");
  return fr(a.n * b.d, a.d * b.n);
};
const absF = (a: Fr) => fr(Math.abs(a.n), a.d);
const eq = (a: Fr, b: Fr) => a.n === b.n && a.d === b.d;
const I = (n: number) => fr(n);
const num = (x: Fr) => x.n / x.d;

function parse(v: unknown): Fr {
  if (typeof v === "number") return fr(v);
  if (typeof v === "string" && /^-?\d+(\/\d+)?$/.test(v)) {
    const [n, d] = v.split("/");
    return fr(Number(n), Number(d ?? 1));
  }
  if (v && typeof v === "object") {
    const o = v as { numerator?: unknown; denominator?: unknown };
    if (o.numerator !== undefined) return fr(Number(o.numerator), Number(o.denominator ?? 1));
  }
  throw new Error("bad rational");
}

interface Candidate { readonly value: Fr; readonly misconceptionId: string }
interface Plan {
  /** Exact correct value re-derived from the question state. */
  readonly correct: Fr;
  /** Misconception answers, best first. */
  readonly candidates: readonly Candidate[];
  /** Copied-number traps worth keeping (at most one is kept). */
  readonly keepEcho?: readonly string[];
  /** Largest denominator allowed in a replacement (1 = whole numbers only). */
  readonly maxDenominator?: number;
  /** Price answers: doubling or halving a price is not a believable slip. */
  readonly priceAnswer?: boolean;
}

const c = (misconceptionId: string, f: () => Fr): Candidate | null => {
  try {
    return { value: f(), misconceptionId };
  } catch {
    return null;
  }
};
const list = (...xs: (Candidate | null)[]) => xs.filter((x): x is Candidate => x !== null);

type Planner = (p: any) => Plan | null;

// ---------- CP-001: weighted mean / alligation on prices ----------

function cp001UnknownValue(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "UNKNOWN_COMPONENT_VALUE" || r.knownComponents?.length !== 1) return null;
  const q1 = parse(r.knownComponents[0].quantity);
  const v1 = parse(r.knownComponents[0].value);
  const q2 = parse(r.unknownQuantity);
  const t = parse(r.targetValue);
  const gap = sub(t, v1);
  const correct = add(t, div(mul(gap, q1), q2));
  return {
    correct,
    priceAnswer: true,
    candidates: list(
      c("WEIGHTS_SWAPPED", () => add(t, div(mul(gap, q2), q1))),
      c("SIMPLE_AVERAGE_USED", () => sub(mul(I(2), t), v1)),
      c("DIVIDED_BY_TOTAL_QUANTITY", () => add(t, div(mul(gap, q1), add(q1, q2)))),
      c("GAP_ADDED_ON_WRONG_SIDE", () => sub(t, div(mul(gap, q1), q2))),
    ),
  };
}

function cp001ValueFromRatio(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "SOURCE_VALUE_FROM_RATIO") return null;
  const k = parse(r.knownValue);
  const t = parse(r.targetValue);
  const l = parse(r.lowerRatioPart);
  const h = parse(r.higherRatioPart);
  const [wk, wu] = r.knownSide === "LOWER" ? [l, h] : [h, l];
  const gap = sub(t, k);
  return {
    correct: add(t, div(mul(gap, wk), wu)),
    priceAnswer: true,
    candidates: list(
      c("RATIO_REVERSED", () => add(t, div(mul(gap, wu), wk))),
      c("SIMPLE_AVERAGE_USED", () => sub(mul(I(2), t), k)),
      c("DIVIDED_BY_TOTAL_PARTS", () => add(t, div(mul(gap, wk), add(l, h)))),
      c("GAP_ADDED_ON_WRONG_SIDE", () => sub(t, div(mul(gap, wk), wu))),
    ),
  };
}

function cp001UnknownQuantity(p: any): Plan | null {
  const r = p?.request;
  const addMode = r?.mode === "ADD_SOURCE_TO_REACH_TARGET";
  const knownList = addMode ? r.initialComponents : r?.knownComponents;
  if ((r?.mode !== "UNKNOWN_COMPONENT_QUANTITY" && !addMode) || !knownList?.length) return null;
  const known = knownList.map((x: any) => ({ q: parse(x.quantity), v: parse(x.value) }));
  const u = parse(addMode ? r.addedValue : r.unknownValue);
  const t = parse(r.targetValue);
  const balance = known.reduce((s: Fr, x: any) => add(s, mul(x.q, sub(t, x.v))), I(0));
  const correct = div(balance, sub(u, t));
  const knownTotal = known.reduce((s: Fr, x: any) => add(s, x.q), I(0));
  const first = known[0];
  return {
    correct,
    candidates: list(
      c("PRICE_DIFFERENCES_SWAPPED", () =>
        known.length === 1 ? div(mul(first.q, sub(u, t)), sub(t, first.v)) : (() => { throw 0; })(),
      ),
      c("FINAL_TOTAL_REPORTED", () => add(correct, knownTotal)),
      c("ONLY_FIRST_GRADE_BALANCED", () =>
        known.length > 1 ? div(mul(first.q, sub(t, first.v)), sub(u, t)) : (() => { throw 0; })(),
      ),
      c("HALF_OF_KNOWN_QUANTITY", () => div(knownTotal, I(2))),
      c("DOUBLE_THE_ANSWER", () => mul(correct, I(2))),
    ),
  };
}

function cp001ShareFromTarget(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "COMPONENT_SHARE_FROM_TARGET") return null;
  const L = parse(r.lowerValue);
  const H = parse(r.higherValue);
  const t = parse(r.targetValue);
  const T = parse(r.totalQuantity);
  const higher = r.requestedSide === "HIGHER";
  const mine = higher ? sub(t, L) : sub(H, t);
  const other = higher ? sub(H, t) : sub(t, L);
  const span = sub(H, L);
  return {
    correct: div(mul(T, mine), span),
    candidates: list(
      c("OTHER_COMPONENT_REPORTED", () => div(mul(T, other), span)),
      c("EQUAL_SPLIT_ASSUMED", () => div(T, I(2))),
      c("PRICE_GAP_USED_AS_QUANTITY", () => mine),
      c("DIVIDED_BY_SUM_OF_GAPS_WRONG_SIDE", () => div(mul(T, other), add(mine, other))),
    ),
  };
}

function cp001TwoStage(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "TWO_STAGE_BLEND_MEAN" || r.stageOneComponents?.length !== 2) return null;
  const [a, b] = r.stageOneComponents.map((x: any) => ({ q: parse(x.quantity), v: parse(x.value) }));
  const used = parse(r.stageOneQuantityUsed);
  const f = { q: parse(r.finalComponent.quantity), v: parse(r.finalComponent.value) };
  const stageQ = add(a.q, b.q);
  const m1 = div(add(mul(a.q, a.v), mul(b.q, b.v)), stageQ);
  const blend = (m: Fr, q: Fr) => div(add(mul(q, m), mul(f.q, f.v)), add(q, f.q));
  return {
    correct: blend(m1, used),
    priceAnswer: true,
    candidates: list(
      c("WHOLE_FIRST_MIXTURE_USED", () => blend(m1, stageQ)),
      c("FIRST_STAGE_SIMPLE_AVERAGE", () => blend(div(add(a.v, b.v), I(2)), used)),
      c("STAGE_PRICES_AVERAGED", () => div(add(m1, f.v), I(2))),
      c("FIRST_STAGE_MEAN_REPORTED", () => m1),
    ),
  };
}

// ---------- CP-002: ratio change by adding / removing / replacing ----------

function cp002AdjustmentFromState(
  A: Fr, B: Fr, changed: "A" | "B", a: Fr, b: Fr,
): { correct: Fr; candidates: Candidate[] } {
  // Keep the unchanged component, scale the changed one to the target ratio.
  const target = changed === "B" ? div(mul(A, b), a) : div(mul(B, a), b);
  const start = changed === "B" ? B : A;
  const correct = absF(sub(target, start));
  const reversed = changed === "B" ? div(mul(A, a), b) : div(mul(B, b), a);
  const otherTarget = changed === "B" ? div(mul(B, a), b) : div(mul(A, b), a);
  const otherStart = changed === "B" ? A : B;
  const total = add(A, B);
  const sameTotal = div(mul(total, changed === "B" ? b : a), add(a, b));
  return {
    correct,
    candidates: list(
      c("TARGET_RATIO_REVERSED", () => absF(sub(reversed, start))),
      c("OTHER_COMPONENT_CHANGED", () => absF(sub(otherTarget, otherStart))),
      c("TOTAL_KEPT_FIXED", () => absF(sub(sameTotal, start))),
      c("FINAL_AMOUNT_REPORTED", () => target),
      c("ONE_PART_REPORTED", () => (changed === "B" ? div(A, a) : div(B, b))),
      c("INITIAL_DIFFERENCE_REPORTED", () => absF(sub(A, B))),
      c("ONE_PART_ADDED_TO_ANSWER", () => add(correct, changed === "B" ? div(A, a) : div(B, b))),
    ),
  };
}

function cp002PureAdjustment(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "UNKNOWN_PURE_ADJUSTMENT_TO_TARGET") return null;
  return cp002AdjustmentFromState(
    parse(r.initialState.componentA),
    parse(r.initialState.componentB),
    r.changedComponent,
    parse(r.targetRatio.componentAPart),
    parse(r.targetRatio.componentBPart),
  );
}

function cp002AdjustmentFromTotal(p: any): Plan | null {
  if (!p?.initialTotal || !p?.initialRatio || !p?.targetRatio || !p?.changedComponent) return null;
  const T = parse(p.initialTotal);
  const ra = parse(p.initialRatio.componentAPart);
  const rb = parse(p.initialRatio.componentBPart);
  const A = div(mul(T, ra), add(ra, rb));
  const B = sub(T, A);
  const plan = cp002AdjustmentFromState(
    A, B, p.changedComponent,
    parse(p.targetRatio.componentAPart),
    parse(p.targetRatio.componentBPart),
  );
  return {
    ...plan,
    candidates: [
      ...plan.candidates,
      ...list(c("ONE_COMPONENT_REPORTED", () => (p.changedComponent === "A" ? A : B))),
    ],
  };
}

function cp002SingleReplacement(p: any): Plan | null {
  const r = p?.request;
  if (r?.mode !== "UNKNOWN_SINGLE_REPLACEMENT_TO_TARGET") return null;
  const A = parse(r.initialState.componentA);
  const B = parse(r.initialState.componentB);
  const a = parse(r.targetRatio.componentAPart);
  const b = parse(r.targetRatio.componentBPart);
  const T = add(A, B);
  const intoA = r.replacementComponent === "A";
  // The component that is not poured back only loses its share of the removed sample.
  const Y = intoA ? B : A;
  const X = intoA ? A : B;
  const y = intoA ? b : a;
  const x = intoA ? a : b;
  const Yfinal = div(mul(T, y), add(a, b));
  const correct = mul(T, sub(I(1), div(Yfinal, Y)));
  return {
    correct,
    candidates: list(
      c("ONLY_LOST_SHARE_COUNTED", () => sub(Y, Yfinal)),
      c("PURE_ADDITION_ASSUMED", () => sub(div(mul(Y, x), y), X)),
      c("RETAINED_PART_REPORTED", () => sub(T, correct)),
      c("REMOVED_SAMPLE_DOUBLED", () => mul(correct, I(2))),
    ),
  };
}

function cp002OriginalTotal(p: any): Plan | null {
  if (!p?.initialRatio || !p?.finalRatio || !p?.adjustmentQuantity || !p?.changedComponent) return null;
  const ra = parse(p.initialRatio.componentAPart);
  const rb = parse(p.initialRatio.componentBPart);
  const fa = parse(p.finalRatio.componentAPart);
  const fb = parse(p.finalRatio.componentBPart);
  const d = parse(p.adjustmentQuantity);
  const sign = p.adjustmentKind === "REMOVE" ? -1 : 1;
  // Unchanged part fixes the scale: A-changed => B = rb*k = fb*m.
  const changedA = p.changedComponent === "A";
  // initial A = ra*k, B = rb*k. Final changed = init ± d.
  // changedA: (ra*k + s*d)/(rb*k) = fa/fb  => k = s*d*fb / (fa*rb - ra*fb)
  const k = changedA
    ? div(mul(I(sign), mul(d, fb)), sub(mul(fa, rb), mul(ra, fb)))
    : div(mul(I(sign), mul(d, fa)), sub(mul(fb, ra), mul(rb, fa)));
  const A = mul(ra, k);
  const B = mul(rb, k);
  const total = add(A, B);
  return {
    correct: total,
    candidates: list(
      c("FINAL_TOTAL_REPORTED", () => add(total, mul(I(sign), d))),
      c("CHANGED_COMPONENT_REPORTED", () => (changedA ? A : B)),
      c("UNCHANGED_COMPONENT_REPORTED", () => (changedA ? B : A)),
      c("CHANGED_COMPONENT_AFTER_CHANGE", () => add(changedA ? A : B, mul(I(sign), d))),
    ),
  };
}

function cp002ThreeItem(p: any): Plan | null {
  const ir = p?.initialRatio;
  const fr_ = p?.finalRatio;
  if (!Array.isArray(ir) || !Array.isArray(fr_) || ir.length !== 3 || !p.additionA) return null;
  const [a, b, cc] = ir.map(parse);
  const [fa, , fc] = fr_.map(parse);
  const xa = parse(p.additionA);
  const xb = parse(p.additionB);
  // (a k + xa) / (c k) = fa / fc  =>  k = xa*fc / (fa*c - a*fc)
  const k = div(mul(xa, fc), sub(mul(fa, cc), mul(a, fc)));
  const C = mul(cc, k);
  const initialTotal = mul(add(add(a, b), cc), k);
  return {
    correct: C,
    candidates: list(
      c("FINAL_FIRST_ITEM_REPORTED", () => add(mul(a, k), xa)),
      c("FINAL_SECOND_ITEM_REPORTED", () => add(mul(b, k), xb)),
      c("INITIAL_TOTAL_REPORTED", () => initialTotal),
      c("FINAL_TOTAL_REPORTED", () => add(add(initialTotal, xa), xb)),
      c("ONE_PART_REPORTED", () => k),
    ),
    keepEcho: ["ADJUSTMENT_DIRECTION_REVERSED"],
  };
}

// ---------- CP-004: concentration (share, evaporation, drying) ----------

function cp004ComponentAmount(p: any): Plan | null {
  const s = p?.exactState;
  if (p?.contractId !== "MAL-CP004-EFF-COMPONENT-AMOUNT" || !s) return null;
  const T = parse(s.total);
  const rate = parse(s.trackedRate);
  const tracked = parse(s.trackedAmount);
  const other = parse(s.otherAmount);
  const wantOther = p.representationVariant === "OTHER_COMPONENT_AMOUNT";
  const pct = mul(rate, I(100));
  return {
    correct: wantOther ? other : tracked,
    candidates: list(
      c(wantOther ? "used_tracked_component" : "used_complementary_component", () =>
        wantOther ? tracked : other,
      ),
      c("subtracted_percentage_from_total", () => sub(T, wantOther ? pct : sub(I(100), pct))),
      c("rate_applied_to_wrong_amount", () => mul(wantOther ? other : tracked, wantOther ? rate : sub(I(1), rate))),
      c("half_of_total", () => div(T, I(2))),
    ),
    keepEcho: ["copied_percentage_as_litres", "copied_complement_percentage_as_litres"],
    maxDenominator: 4,
  };
}

function cp004Evaporation(p: any): Plan | null {
  const s = p?.exactState;
  if (p?.contractId !== "MAL-CP004-EFF-EVAPORATION-TARGET" || !s) return null;
  if (p.representationVariant !== "FINAL_TOTAL_AFTER_EVAPORATION") return null;
  const T = parse(s.initialTotal);
  const r0 = parse(s.initialRate);
  const r1 = parse(s.targetRate);
  const tracked = mul(T, r0);
  const correct = div(tracked, r1);
  return {
    correct,
    candidates: list(
      c("target_rate_applied_to_initial_total", () => mul(T, r1)),
      c("rate_rise_taken_off_total", () => mul(T, sub(I(1), sub(r1, r0)))),
      c("treated_concentration_rise_as_evaporation", () => mul(T, sub(r1, r0))),
      c("final_water_reported", () => sub(correct, tracked)),
    ),
    keepEcho: ["kept_total_unchanged"],
    maxDenominator: 4,
  };
}

function cp004MoistureInverse(p: any): Plan | null {
  const s = p?.exactState;
  if (p?.contractId !== "MAL-CP004-EFF-MOISTURE-INVERSE" || !s) return null;
  if (p.representationVariant !== "INITIAL_MASS") return null;
  const F = parse(s.finalMass);
  const m0 = parse(s.initialMoisture);
  const m1 = parse(s.finalMoisture);
  const dry = mul(F, sub(I(1), m1));
  const correct = div(dry, sub(I(1), m0));
  return {
    correct,
    candidates: list(
      c("moisture_drop_added_linearly", () => mul(F, add(I(1), sub(m0, m1)))),
      c("moisture_lost_reported", () => sub(correct, F)),
      c("reported_dry_matter", () => dry),
      c("final_mass_scaled_by_moisture_ratio", () => div(mul(F, m0), m1)),
    ),
    keepEcho: ["reported_final_mass"],
    maxDenominator: 4,
  };
}

const PLANNERS: Readonly<Record<string, Planner>> = {
  "MAL-QL-005": cp001UnknownValue,
  "MAL-QL-006": cp001ValueFromRatio,
  "MAL-QL-007": cp001UnknownQuantity,
  "MAL-QL-008": cp001UnknownQuantity,
  "MAL-QL-010": cp001ShareFromTarget,
  "MAL-QL-011": cp001TwoStage,
  "MAL-QL-012": cp002PureAdjustment,
  "MAL-QL-013": cp002PureAdjustment,
  "MAL-QL-019": cp002SingleReplacement,
  "MAL-QL-020": cp002AdjustmentFromTotal,
  "MAL-QL-021": cp002AdjustmentFromTotal,
  "MAL-QL-023": cp002OriginalTotal,
  "MAL-QL-024": cp002OriginalTotal,
  "MAL-QL-028": cp002ThreeItem,
  "MAL-QL-038": cp004ComponentAmount,
  "MAL-QL-043": cp004Evaporation,
  "MAL-QL-047": cp004MoistureInverse,
};

export const MAL_001_DISTRACTOR_V1_QLS = Object.keys(PLANNERS);

// ---------- text helpers ----------

const NUMBER_TOKEN = /\d+(?:\s\d+\/\d+)?|\d+\/\d+/g;

/** Numbers printed in a text, normalised ("27 7/9", "1,250" -> "1250"). */
export function malPrintedNumbers(text: string): string[] {
  const plain = text
    .replace(/\\frac\{(\d+)\}\{(\d+)\}/g, " $1/$2")
    .replace(/(\d),(?=\d{2,3}\b)/g, "$1")
    .replace(/\\,|\\text\{[^}]*\}|[()\\]/g, " ");
  return (plain.match(NUMBER_TOKEN) ?? []).map((x) => x.replace(/\s+/g, " ").trim());
}

/** True when every number in the option is copied from the question. */
export function isMalCopiedNumberOption(option: string, stem: string): boolean {
  const nums = malPrintedNumbers(option);
  if (!nums.length) return false;
  const inStem = new Set(malPrintedNumbers(stem));
  return nums.every((x) => inStem.has(x));
}

function formatValue(x: Fr): string {
  if (x.d === 1) return String(x.n);
  const whole = Math.floor(x.n / x.d);
  const rest = x.n - whole * x.d;
  return whole > 0 ? `${whole} ${rest}/${x.d}` : `${rest}/${x.d}`;
}

/** Answer text with its single number swapped; null when the answer has another shape. */
function withValue(answerText: string, value: Fr): string | null {
  const nums = answerText.match(NUMBER_TOKEN) ?? [];
  if (nums.length !== 1) return null;
  let out = answerText.replace(NUMBER_TOKEN, formatValue(value));
  const isOne = value.n === 1 && value.d === 1;
  out = isOne ? out.replace(/^1 litres\b/, "1 litre") : out.replace(/^(\d[\d /]*) litre\b/, "$1 litres");
  return out;
}

function valueOf(text: string): Fr | null {
  const m = malPrintedNumbers(text);
  if (m.length !== 1) return null;
  const t = m[0]!;
  const mixed = t.match(/^(\d+) (\d+)\/(\d+)$/);
  if (mixed) return fr(Number(mixed[1]) * Number(mixed[3]) + Number(mixed[2]), Number(mixed[3]));
  return parse(t);
}

// ---------- overlay ----------

export interface MalDistractorChange {
  readonly index: number;
  readonly from: string;
  readonly to: string;
  readonly misconceptionId: string;
}

export function planMal001Distractors(question: Record<string, any>): {
  options: string[];
  changes: MalDistractorChange[];
} | null {
  const planner = PLANNERS[String(question.questionLanguageId ?? question.permanentQlId ?? "")];
  const options: unknown = question.options;
  const ci = question.correctIndex;
  if (!planner || !Array.isArray(options) || typeof ci !== "number") return null;
  const answer = String(options[ci] ?? "");
  const stem = String(question.stem ?? "");
  let plan: Plan | null;
  try {
    plan = planner(question.parameters);
  } catch {
    return null;
  }
  if (!plan) return null;
  const frozen = valueOf(answer);
  // Self-check: the re-derived answer must match the frozen answer exactly.
  if (!frozen || !eq(frozen, plan.correct)) return null;

  const texts = options.map(String);
  const audit: any[] = Array.isArray(question.optionAudit) ? question.optionAudit : [];
  const echo = texts.map((t, i) => i !== ci && isMalCopiedNumberOption(t, stem));
  const keepSet = new Set(plan.keepEcho ?? []);
  const keepIndex = echo.findIndex(
    (e, i) => e && keepSet.has(String(audit[i]?.misconceptionId ?? "")),
  );
  const maxDen = plan.maxDenominator ?? 1;
  const ceiling = Math.max(num(plan.correct) * 5, 30);
  const floor = num(plan.correct) / 6;
  const used = new Set(texts.map((t) => valueOf(t)).filter(Boolean).map((v) => formatValue(v!)));
  const slips = (...ks: number[]) =>
    ks.map((k) => c("PLAUSIBLE_ARITHMETIC_SLIP", () => add(plan!.correct, I(k))));
  const scale = (...ks: Fr[]) =>
    ks.map((k) => c("PLAUSIBLE_SCALE_ERROR", () => mul(plan!.correct, k)));
  const pool = [
    ...plan.candidates,
    ...list(
      ...(plan.priceAnswer
        ? slips(2, -2, 4, -4, 6, -6)
        : [...scale(I(2), fr(1, 2), I(3), fr(3, 2), fr(2, 3)), ...slips(10, -10, 2)]),
    ),
  ];
  const changes: MalDistractorChange[] = [];
  for (let i = 0; i < texts.length; i++) {
    if (!echo[i] || i === keepIndex) continue;
    while (pool.length) {
      const cand = pool.shift()!;
      const v = cand.value;
      if (v.n <= 0 || v.d > maxDen || eq(v, plan.correct)) continue;
      if (num(v) > ceiling || num(v) < floor) continue;
      const key = formatValue(v);
      if (used.has(key)) continue;
      const text = withValue(answer, v);
      if (!text || isMalCopiedNumberOption(text, stem)) continue;
      used.add(key);
      changes.push({ index: i, from: texts[i]!, to: text, misconceptionId: cand.misconceptionId });
      texts[i] = text;
      break;
    }
  }
  return { options: texts, changes };
}

export function withMal001DistractorsV1<T>(question: T): T {
  const q = question as unknown as Record<string, any>;
  const planned = planMal001Distractors(q);
  if (!planned || !planned.changes.length) return question;
  const byIndex = new Map(planned.changes.map((x) => [x.index, x]));
  const optionAudit = Array.isArray(q.optionAudit)
    ? q.optionAudit.map((entry: any, i: number) => {
        const ch = byIndex.get(i);
        if (!ch) return entry;
        const v = valueOf(ch.to)!;
        const exact = { numerator: String(v.n), denominator: String(v.d) };
        const next: any = { ...entry, text: ch.to, misconceptionId: ch.misconceptionId };
        if (entry && "value" in entry) next.value = exact;
        if (entry?.result && typeof entry.result === "object" && "value" in entry.result) {
          next.result = { ...entry.result, value: exact };
        }
        return next;
      })
    : q.optionAudit;
  return {
    ...q,
    options: planned.options,
    optionAudit,
    traceability: {
      ...(q.traceability ?? {}),
      distractorRevision: "MAL-001-DISTRACTORS-V1",
      distractorReplacements: planned.changes.length,
    },
  } as unknown as T;
}
