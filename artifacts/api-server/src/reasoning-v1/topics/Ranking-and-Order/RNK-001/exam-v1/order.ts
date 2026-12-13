// RNK-001 exam layer v1: a small order solver used by CP-004..006.
// Every statement is a comparison "a above b" or "a equal to b". People joined by "="
// share one place; the solver lists every order of places that fits all statements.

export type Rel = "GT" | "LT" | "EQ";

/** A comparison as printed: "a is above b" (GT), "a is below b" (LT), "a equals b" (EQ). */
export interface Cmp {
  readonly a: string;
  readonly b: string;
  readonly rel: Rel;
}

export function higherLower(c: Cmp): [string, string] {
  return c.rel === "LT" ? [c.b, c.a] : [c.a, c.b];
}

export class Order {
  readonly groups: string[][] = [];
  private readonly groupOf = new Map<string, number>();
  private readonly down: Set<number>[] = [];
  private exts?: number[][];

  constructor(readonly entities: readonly string[], readonly cmps: readonly Cmp[]) {
    const parent = new Map<string, string>(entities.map((e) => [e, e]));
    const find = (x: string): string => {
      const p = parent.get(x);
      if (p === undefined) throw new Error(`RNK order: unknown person ${x}`);
      if (p === x) return x;
      const r = find(p);
      parent.set(x, r);
      return r;
    };
    for (const c of cmps) if (c.rel === "EQ") parent.set(find(c.a), find(c.b));
    const rootIndex = new Map<string, number>();
    for (const e of entities) {
      const r = find(e);
      if (!rootIndex.has(r)) {
        rootIndex.set(r, this.groups.length);
        this.groups.push([]);
        this.down.push(new Set());
      }
      const gi = rootIndex.get(r)!;
      this.groups[gi].push(e);
      this.groupOf.set(e, gi);
    }
    for (const c of cmps) {
      if (c.rel === "EQ") continue;
      const [h, l] = higherLower(c);
      const gh = this.g(h);
      const gl = this.g(l);
      if (gh === gl) throw new Error("RNK order: a person is compared with an equal person");
      this.down[gh].add(gl);
    }
  }

  g(name: string): number {
    const v = this.groupOf.get(name);
    if (v === undefined) throw new Error(`RNK order: unknown person ${name}`);
    return v;
  }

  /** Every order of places (top first) that fits all statements. */
  extensions(): number[][] {
    if (this.exts) return this.exts;
    const n = this.groups.length;
    const indeg = new Array<number>(n).fill(0);
    for (const s of this.down) for (const l of s) indeg[l] += 1;
    const out: number[][] = [];
    const cur: number[] = [];
    const used = new Array<boolean>(n).fill(false);
    const rec = (): void => {
      if (cur.length === n) {
        out.push([...cur]);
        return;
      }
      for (let i = 0; i < n; i += 1) {
        if (used[i] || indeg[i] !== 0) continue;
        used[i] = true;
        cur.push(i);
        for (const l of this.down[i]) indeg[l] -= 1;
        rec();
        for (const l of this.down[i]) indeg[l] += 1;
        cur.pop();
        used[i] = false;
      }
    };
    rec();
    if (out.length === 0) throw new Error("RNK order: the statements contradict each other");
    this.exts = out;
    return out;
  }

  unique(): boolean {
    return this.extensions().length === 1;
  }

  /** Place of a person (1 = top) in one order of places. */
  placeIn(ext: readonly number[], name: string): number {
    return ext.indexOf(this.g(name)) + 1;
  }

  /** The people in each place of the only possible order; throws if the order is not fixed. */
  fixedGroups(): string[][] {
    const ex = this.extensions();
    if (ex.length !== 1) throw new Error("RNK order: the order is not fixed");
    return ex[0].map((gi) => this.groups[gi]);
  }

  /** Is a above b in every possible order (a forced chain exists)? */
  forcedAbove(a: string, b: string): boolean {
    return this.reach(this.g(a)).has(this.g(b));
  }

  equal(a: string, b: string): boolean {
    return this.g(a) === this.g(b);
  }

  private reach(from: number): Set<number> {
    const seen = new Set<number>();
    const stack = [from];
    while (stack.length) {
      const x = stack.pop()!;
      for (const y of this.down[x]) if (!seen.has(y)) {
        seen.add(y);
        stack.push(y);
      }
    }
    return seen;
  }

  /** People who must be above / below a person. */
  mustAbove(name: string): string[] {
    const gi = this.g(name);
    return this.entities.filter((e) => this.g(e) !== gi && this.reach(this.g(e)).has(gi));
  }

  mustBelow(name: string): string[] {
    const r = this.reach(this.g(name));
    return this.entities.filter((e) => r.has(this.g(e)));
  }

  /**
   * A chain of printed statements from a down to b, as names with the sign between them,
   * e.g. ["Tanvi", ">", "Simran", "=", "Jaspreet", ">", "Ananya"]. Null when no chain exists.
   */
  chain(a: string, b: string): string[] | null {
    type Step = { to: string; sign: ">" | "=" };
    const adj = new Map<string, Step[]>(this.entities.map((e) => [e, []]));
    for (const c of this.cmps) {
      if (c.rel === "EQ") {
        adj.get(c.a)!.push({ to: c.b, sign: "=" });
        adj.get(c.b)!.push({ to: c.a, sign: "=" });
      } else {
        const [h, l] = higherLower(c);
        adj.get(h)!.push({ to: l, sign: ">" });
      }
    }
    // Breadth-first search over (person, has a strict step yet); prefer the shortest chain.
    const wantStrict = !this.equal(a, b);
    const key = (p: string, s: boolean) => `${p}|${s ? 1 : 0}`;
    const prev = new Map<string, { from: string; sign: string } | null>([[key(a, false), null]]);
    const queue: [string, boolean][] = [[a, false]];
    while (queue.length) {
      const [p, s] = queue.shift()!;
      if (p === b && s === wantStrict) {
        const out: string[] = [p];
        let k = key(p, s);
        let link = prev.get(k);
        while (link) {
          out.unshift(link.from.split("|")[0], link.sign);
          k = link.from;
          link = prev.get(k);
        }
        return out;
      }
      for (const st of adj.get(p)!) {
        const ns = s || st.sign === ">";
        if (!wantStrict && ns) continue;
        const k = key(st.to, ns);
        if (prev.has(k)) continue;
        prev.set(k, { from: key(p, s), sign: st.sign });
        queue.push([st.to, ns]);
      }
    }
    return null;
  }

  /** Chains (top first) that together show every person who must be above `name`. */
  chainsInto(name: string): string[][] {
    const need = new Set(this.mustAbove(name));
    const out: string[][] = [];
    while (need.size) {
      let best: string[] | null = null;
      for (const s of need) {
        const c = this.chain(s, name);
        if (!c) continue;
        const gain = c.filter((x, i) => i % 2 === 0 && need.has(x)).length;
        const bestGain = best ? best.filter((x, i) => i % 2 === 0 && need.has(x)).length : -1;
        if (gain > bestGain || (gain === bestGain && best && c.length > best.length)) best = c;
      }
      if (!best) break;
      for (let i = 0; i < best.length; i += 2) need.delete(best[i]);
      out.push(best);
    }
    return out;
  }

  /** Chains (top first) that together show every person who must be below `name`. */
  chainsFrom(name: string): string[][] {
    const need = new Set(this.mustBelow(name));
    const out: string[][] = [];
    while (need.size) {
      let best: string[] | null = null;
      for (const s of need) {
        const c = this.chain(name, s);
        if (!c) continue;
        const gain = c.filter((x, i) => i % 2 === 0 && need.has(x)).length;
        const bestGain = best ? best.filter((x, i) => i % 2 === 0 && need.has(x)).length : -1;
        if (gain > bestGain || (gain === bestGain && best && c.length > best.length)) best = c;
      }
      if (!best) break;
      for (let i = 0; i < best.length; i += 2) need.delete(best[i]);
      out.push(best);
    }
    return out;
  }

  /** Split the statements into separate chains (used when the order is two loose chains). */
  linearComponents(): string[][] | null {
    const n = this.groups.length;
    const up = new Array<number>(n).fill(0);
    for (const s of this.down) for (const l of s) up[l] += 1;
    if (this.down.some((s) => s.size > 1) || up.some((u) => u > 1)) return null;
    const out: string[][] = [];
    for (let i = 0; i < n; i += 1) {
      if (up[i] !== 0) continue;
      const comp: string[] = [];
      let x: number | undefined = i;
      while (x !== undefined) {
        if (this.groups[x].length !== 1) return null;
        comp.push(this.groups[x][0]);
        x = [...this.down[x]][0];
      }
      out.push(comp);
    }
    return out;
  }
}
