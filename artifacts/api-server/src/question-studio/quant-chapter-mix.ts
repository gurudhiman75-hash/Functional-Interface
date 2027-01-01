import type { QuantExamProfilePlan, QuantGenerationAssignment, QuantProfileDifficulty } from "./quant-exam-profile";

type Slot = QuantProfileDifficulty;
type Assignment = Required<QuantGenerationAssignment>;

// Only recover from a source reporting no matching content. Integrity errors,
// invalid requests and infrastructure failures must still stop the whole run.
function unavailable(error: unknown) {
  if (!(error instanceof Error)) return false;
  return [
    /^No (?:PNL-001 canonical review entries match|CP-\d+ QLs match|permanent SRI QLs match|approved TRG-00[12] .*match)/,
    /^No (Easy|Medium|Hard) frozen TMW-001 QLs/,
    /^SAP-CP-\d+ (?:is not eligible for BANKING_|has no eligible Banking Speed Maths QLs)/,
    /^Unable to generate (Easy|Medium|Hard) SAP content/,
    /^(No (?:frozen .*match|active .*QLs match|PRB-\d+ entries|PNC questions match|PNC practice question matches)|GEO-001 has no .* QLs|DI-\d+ .*scoped to Banking|Only 0 PNC source candidates match)/i,
  ].some(pattern => pattern.test(error.message));
}

export async function prepareQuantChapterMix(
  plan: QuantExamProfilePlan,
  order: string[],
  generate: (assignment: Assignment, count: number) => Promise<unknown>,
  bands?: Readonly<Record<string, readonly Slot[]>>,
) {
  const slots = plan.assignments.flatMap(a => Array<Slot>(a.count).fill(a.difficulty));
  const pools = new Map<string, { result: unknown; capacity: number }>();
  const limits = new Map<string, number>();
  const reasons = new Map<string, string>();
  const key = (cp: string, band: Slot) => cp + ":" + band;
  const capacity = (cp: string, band: Slot) =>
    bands && !bands[cp]?.includes(band) ? 0 : limits.get(key(cp, band)) ?? Infinity;

  // Match distinct CPs to difficulty slots first. A flexible CP can move to
  // another band to make room for one with only a single eligible band.
  function allocate() {
    const owners: string[] = [];
    function place(cp: string, visited: Set<number>): boolean {
      for (const occupied of [false, true]) {
        for (const [i, band] of slots.entries()) {
          if (Boolean(owners[i]) !== occupied || visited.has(i) || !capacity(cp, band)) continue;
          visited.add(i);
          if (!owners[i] || place(owners[i]!, visited)) {
            owners[i] = cp;
            return true;
          }
        }
      }
      return false;
    }
    let assigned = 0;
    for (const cp of order) {
      if (place(cp, new Set()) && ++assigned === slots.length) break;
    }
    const totals: Record<string, number> = {};
    const groups = new Map<string, Assignment>();
    function add(cp: string, band: Slot) {
      const id = key(cp, band);
      const group = groups.get(id) ?? {
        cpId: cp, difficulty: band, count: 0, seed: plan.seed + ":" + plan.profile.id + ":" + id,
      };
      group.count++;
      groups.set(id, group);
      totals[cp] = (totals[cp] ?? 0) + 1;
    }
    owners.forEach((cp, i) => add(cp, slots[i]!));
    for (const [i, band] of slots.entries()) {
      if (owners[i]) continue;
      const next = order.filter(cp => capacity(cp, band) > (groups.get(key(cp, band))?.count ?? 0))
        .sort((a, b) => (totals[a] ?? 0) - (totals[b] ?? 0))[0];
      if (!next) throw Object.assign(new Error(
        "Insufficient eligible " + band + " questions for Chapter Mix. " + [...reasons.values()].join(" "),
      ), { statusCode: 422, code: "CHAPTER_MIX_INSUFFICIENT_CAPACITY" });
      add(next, band);
    }
    return { totals, groups };
  }

  // Each retry lowers at least one capacity. Reuse successful candidate
  // batches so the final ranking and native companions share source identity.
  for (;;) {
    const { totals, groups } = allocate();
    let retry = false;
    for (const [id, assignment] of groups) {
      const { cpId, count } = assignment;
      if ((pools.get(id)?.capacity ?? 0) >= count) continue;
      const requested = Math.min(50, count * 2, limits.get(id) ?? Infinity);
      try {
        const result = await generate(assignment, requested);
        const rows = (result as { questions?: { canonicalProblemId?: string }[] })?.questions;
        if (!Array.isArray(rows)) throw new Error("Missing Chapter Mix candidate array for " + cpId);
        // SAP can fall back to another CP when the requested band is absent.
        // Only count candidates actually belonging to the reserved checkpoint.
        if (cpId.startsWith("SAP-CP-")) {
          const scoped = rows.filter(q => q.canonicalProblemId === cpId);
          if (scoped.length !== rows.length) {
            limits.set(id, scoped.length);
            reasons.set(id, cpId + " has insufficient matching SAP candidates");
            pools.set(id, { result: { ...result as object, questions: scoped }, capacity: scoped.length });
            retry = true;
            continue;
          }
        }
        if (rows.some(q => q.canonicalProblemId !== cpId)) {
          throw new Error("Chapter Mix source returned a different checkpoint for " + cpId);
        }
        pools.set(id, { result, capacity: rows.length });
        if (rows.length >= count) continue;
        limits.set(id, rows.length);
        reasons.set(id, cpId + " returned only " + rows.length + " questions");
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        const finite = /^(?:Only|PNC could generate only|TSD audit has) (\d+) (?:PNC source candidates|unique questions|distinct PNC source candidates)/.exec(message);
        if (/^Unable to construct \d+ Mensuration questions/.test(message)) {
          // Narrow realism pools may only support the requested quota without oversampling.
          limits.set(id, Math.floor(requested / 2));
        } else if (/has too few distinct questions for this batch/.test(message)) {
          limits.set(id, requested - 1);
        } else if (finite && Number(finite[1]) < requested) limits.set(id, Number(finite[1]));
        else if (unavailable(error)) limits.set(id, 0);
        else throw error;
        reasons.set(id, message);
      }
      retry = true;
    }
    if (retry) continue;
    plan.assignments = [...groups.values()];
    plan.cpCounts = totals;
    plan.chapterMixOmissions = order.filter(cp => !totals[cp]).map(cpId => ({
      cpId,
      reason: slots.some(b => capacity(cpId, b)) ? "Batch size or difficulty distribution"
        : [...new Set(slots.map(b => reasons.get(key(cpId, b)) ?? "Unsupported difficulty"))].join(" / "),
    }));
    return new Map(plan.assignments.map(a => [a, pools.get(key(a.cpId!, a.difficulty))!.result]));
  }
}
